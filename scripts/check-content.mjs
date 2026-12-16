#!/usr/bin/env node
/**
 * 内容守卫：术语是数据文件，靠人工 review 抓不出 id 重复、分类写错、related 悬空。
 * 在 pnpm build 里跑，失败即中断构建。
 *
 * 只做静态文本检查，不引入额外依赖：条目格式固定（id/category/name/en/desc/code/features 连续出现）。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const warnings = [];

function read(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), 'utf8');
}

function quotedList(source) {
  return [...source.matchAll(/'([^']*)'/g)].map((match) => match[1]);
}

// 1. 分类
const categoriesSource = read('src/data/categories.ts');
const categoryIds = new Set(
  [...categoriesSource.matchAll(/^  \{ id: '([^']+)'/gm)].map((match) => match[1]),
);
if (categoryIds.size === 0) errors.push('categories.ts：没有解析到任何分类，检查格式是否被改过');

// 2. 反查标签白名单
const facetsSource = read('src/data/facets.ts');
const facetGroups = [...facetsSource.matchAll(/tags: \[([^\]]*)\]/g)].map((match) => quotedList(match[1]));
const facetTags = new Set(facetGroups.flat());
if (facetTags.size === 0) errors.push('facets.ts：没有解析到任何标签，检查格式是否被改过');

const seenTag = new Map();
facetGroups.forEach((tags, index) => {
  for (const tag of tags) {
    if (seenTag.has(tag)) {
      errors.push(`facets.ts：标签「${tag}」同时出现在第 ${seenTag.get(tag) + 1} 组和第 ${index + 1} 组`);
    }
    seenTag.set(tag, index);
  }
});

// 3. 术语
const termsDir = path.join(root, 'src/data/terms');
const termFiles = fs.readdirSync(termsDir).filter((file) => file.endsWith('.tsx'));
const terms = [];

const TERM_RE = new RegExp(
  [
    "id: '([^']+)',\\s*\\n\\s*category: '([^']+)',\\s*\\n\\s*",
    "name: '((?:[^'\\\\]|\\\\.)*)',\\s*\\n\\s*",
    "en: '((?:[^'\\\\]|\\\\.)*)',\\s*\\n\\s*",
    "desc: '((?:[^'\\\\]|\\\\.)*)',\\s*\\n\\s*",
    'code: (?:"((?:[^"\\\\]|\\\\.)*)"|\'((?:[^\'\\\\]|\\\\.)*)\'),\\s*\\n\\s*',
    'features: \\[([^\\]]*)\\],',
  ].join(''),
  'g',
);

for (const file of termFiles) {
  const source = read(path.join('src/data/terms', file));
  const declared = (source.match(/^    id: '/gm) ?? []).length;
  const matches = [...source.matchAll(TERM_RE)];

  if (matches.length !== declared) {
    errors.push(`${file}：解析到 ${matches.length} 条，但文件里有 ${declared} 个 id，可能是某个条目格式被改坏了`);
  }

  for (const match of matches) {
    const [, id, category, name, en, desc, doubleCode, singleCode, features] = match;
    const code = doubleCode ?? singleCode ?? '';
    const term = { id, category, name, en, desc, code, features: quotedList(features), file };
    terms.push(term);

    if (!categoryIds.has(category)) errors.push(`${file} · ${id}：category「${category}」不在 categories.ts 里`);
    if (!name.trim()) errors.push(`${file} · ${id}：name 为空`);
    if (!en.trim()) errors.push(`${file} · ${id}：en 为空`);
    if (!desc.trim()) errors.push(`${file} · ${id}：desc 为空`);
    if (!code.trim()) errors.push(`${file} · ${id}：code 为空`);
    if (term.features.length === 0) errors.push(`${file} · ${id}：features 为空，看图反查会漏掉这条`);

    for (const feature of term.features) {
      if (!facetTags.has(feature)) {
        errors.push(`${file} · ${id}：标签「${feature}」没在 facets.ts 登记`);
      }
    }
  }
}

const termIds = new Set();
for (const term of terms) {
  if (termIds.has(term.id)) errors.push(`${term.file} · ${term.id}：id 重复`);
  termIds.add(term.id);
}

if (terms.length === 0) errors.push('terms/：一条术语都没解析到');

// 4. 补充标注
const annotationsSource = read('src/data/annotations.ts');
const annotationKeys = [
  ...annotationsSource.matchAll(/^  (?:'([a-z0-9-]+)'|([a-z][a-z0-9]*)):\s*\{/gm),
].map((match) => match[1] ?? match[2]);

for (const key of annotationKeys) {
  if (!termIds.has(key)) errors.push(`annotations.ts：标注的「${key}」没有对应术语`);
}

const relatedIds = [
  ...annotationsSource.matchAll(/related: \[([^\]]*)\]/g),
].flatMap((match) => quotedList(match[1]));

for (const id of relatedIds) {
  if (!termIds.has(id)) errors.push(`annotations.ts：related 指向不存在的术语「${id}」`);
}

const extraFeatures = [
  ...annotationsSource.matchAll(/extraFeatures: \[([^\]]*)\]/g),
].flatMap((match) => quotedList(match[1]));

for (const tag of extraFeatures) {
  if (!facetTags.has(tag)) errors.push(`annotations.ts：补充标签「${tag}」没在 facets.ts 登记`);
}

// 5. README 计数和实际条目数保持一致
const readme = read('README.md');
const readmeCounts = [...readme.matchAll(/(?:共|条目数：)\s*(\d+)\s*条/g)].map((match) => Number(match[1]));
for (const count of readmeCounts) {
  if (count !== terms.length) errors.push(`README.md：写的是 ${count} 条，实际解析到 ${terms.length} 条`);
}

// 6. 提示：标签没被用到、条目没有补充信息（只是提示，不阻断）
const usedTags = new Set(terms.flatMap((term) => term.features).concat(extraFeatures));
for (const tag of facetTags) {
  if (!usedTags.has(tag)) warnings.push(`facets.ts：标签「${tag}」当前没有任何条目在用`);
}

const annotated = terms.filter((term) => annotationKeys.includes(term.id)).length;

// 输出
if (warnings.length > 0) {
  console.log(`\n提示 ${warnings.length} 条：`);
  for (const warning of warnings) console.log(`  - ${warning}`);
}

if (errors.length > 0) {
  console.error(`\n内容检查失败，${errors.length} 个问题：`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}

console.log(
  `\n内容检查通过：${terms.length} 条术语 / ${categoryIds.size} 个分类 / ${facetTags.size} 个反查标签 / ${annotationKeys.length} 条补充标注（覆盖 ${annotated} 条）。`,
);
