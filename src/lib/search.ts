import { CATEGORY_MAP } from '@/data/categories';
import type { AnnotationMap, Term, TermAnnotation } from '@/types';

export interface SearchHit {
  term: Term;
  score: number;
  /** 命中的是别名 / 英文 / 分类时，告诉用户为什么出来这条 */
  reason: string;
}

interface Field {
  value: string;
  score: number;
  reason: string;
}

function buildFields(term: Term, annotation?: TermAnnotation): Field[] {
  const category = CATEGORY_MAP.get(term.category);
  const fields: Field[] = [
    { value: term.name.toLowerCase(), score: 100, reason: '' },
    { value: term.en.toLowerCase(), score: 90, reason: `英文 ${term.en}` },
    { value: term.id, score: 80, reason: '术语 id' },
    { value: term.desc.toLowerCase(), score: 45, reason: '说明' },
    { value: term.code.toLowerCase(), score: 35, reason: '代码片段' },
    { value: (category?.name ?? '').toLowerCase(), score: 25, reason: `分类「${category?.name ?? ''}」` },
    { value: (category?.question ?? '').toLowerCase(), score: 15, reason: '分类说明' },
  ];

  if (!annotation) return fields;

  for (const alias of annotation.aliases ?? []) {
    fields.push({ value: alias.toLowerCase(), score: 95, reason: `别名「${alias}」` });
  }
  if (annotation.figma) fields.push({ value: annotation.figma.toLowerCase(), score: 30, reason: 'Figma 里的位置' });
  if (annotation.analogy) fields.push({ value: annotation.analogy.toLowerCase(), score: 30, reason: '后端类比' });
  for (const mistake of annotation.mistakes ?? []) {
    fields.push({
      value: `${mistake.wrong} ${mistake.right} ${mistake.symptom}`.toLowerCase(),
      score: 25,
      reason: '常见错误',
    });
  }

  return fields;
}

/**
 * 多关键词搜索：每个词都要命中某个字段，命中的字段越「像名字」分越高。
 * 搜索范围包含别名、Figma 位置和后端类比——新人通常打不出正式术语名。
 */
export function searchTerms(query: string, terms: Term[], annotations: AnnotationMap): SearchHit[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return terms.map((term) => ({ term, score: 0, reason: '' }));

  const tokens = normalized.split(/\s+/).filter(Boolean);
  const hits: SearchHit[] = [];

  for (const term of terms) {
    const fields = buildFields(term, annotations[term.id]);
    let score = 0;
    let reason = '';
    let matchedAll = true;

    for (const token of tokens) {
      let best: Field | null = null;

      for (const field of fields) {
        if (!field.value.includes(token)) continue;
        if (!best || field.score > best.score) best = field;
      }

      if (!best) {
        matchedAll = false;
        break;
      }

      score += best.score;
      if (!reason && best.reason) reason = best.reason;
    }

    if (matchedAll) hits.push({ term, score, reason });
  }

  return hits.sort((a, b) => b.score - a.score);
}

/** 把命中的词拆成可高亮片段，组件里用 <mark> 包住 hit 部分 */
export function splitHighlight(text: string, query: string): { text: string; hit: boolean }[] {
  const tokens = query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  if (tokens.length === 0) return [{ text, hit: false }];

  const escaped = tokens
    .map((token) => token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .filter(Boolean)
    .sort((a, b) => b.length - a.length);

  const parts = text.split(new RegExp(`(${escaped.join('|')})`, 'gi'));
  // split 带捕获组时，奇数下标一定是命中片段；先按原始下标判命中，再丢掉空串
  return parts
    .map((part, index) => ({ text: part, hit: index % 2 === 1 }))
    .filter((part) => part.text.length > 0);
}
