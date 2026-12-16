import { useEffect, useMemo, useState } from 'react';
import { ANNOTATIONS } from '@/data/annotations';
import { CATEGORIES, CATEGORY_MAP } from '@/data/categories';
import { FEATURE_GROUPS } from '@/data/facets';
import { TERMS } from '@/data/terms';
import type { Term } from '@/types';
import { cn } from '@/lib/cn';
import { goCompare, rememberList, updateList, useRoute } from '@/lib/route';
import { searchTerms } from '@/lib/search';
import { CommandPalette } from '@/components/CommandPalette';
import { CompareView } from '@/components/CompareView';
import { FeatureFilter, type FeatureGroupView } from '@/components/FeatureFilter';
import { TermCard } from '@/components/TermCard';
import { TermDetail } from '@/components/TermDetail';
import { ThemeToggle } from '@/components/ThemeToggle';

const EMPTY_TAGS: string[] = [];
const MAX_COMPARE = 4;

/** 每条术语的全部反查标签（条目自带 + 补充标注），预先算一次 */
const TERM_TAGS = new Map<string, Set<string>>(
  TERMS.map((term) => [term.id, new Set([...term.features, ...(ANNOTATIONS[term.id]?.extraFeatures ?? [])])]),
);

const TERM_BY_ID = new Map<string, Term>(TERMS.map((term) => [term.id, term]));

function readCompare(): string[] {
  try {
    const saved = sessionStorage.getItem('atlas-compare');
    if (!saved) return [];
    const parsed: unknown = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string').slice(0, MAX_COMPARE) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const route = useRoute();
  const list = route.kind === 'list' ? route : null;

  const query = list?.q ?? '';
  const category = list?.category ?? 'all';
  const tags = list?.tags ?? EMPTY_TAGS;

  const [draft, setDraft] = useState(query);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [compareIds, setCompareIds] = useState<string[]>(readCompare);
  const [compareNote, setCompareNote] = useState('');

  // 地址栏里的 q 变了（返回、深链）时，输入框跟着变
  useEffect(() => {
    setDraft(query);
  }, [query]);

  // 输入停顿 220ms 再写回地址栏，避免每个按键都压一条历史
  useEffect(() => {
    if (draft === query) return;
    const timer = window.setTimeout(() => updateList({ q: draft }, true), 220);
    return () => window.clearTimeout(timer);
  }, [draft, query]);

  useEffect(() => {
    if (list) rememberList(list);
  }, [list]);

  useEffect(() => {
    try {
      sessionStorage.setItem('atlas-compare', JSON.stringify(compareIds));
    } catch {
      /* 隐私模式下写入失败就只保存在内存里 */
    }
  }, [compareIds]);

  const routeKey =
    route.kind === 'term' ? `term:${route.id}` : route.kind === 'compare' ? `compare:${route.ids.join(',')}` : 'list';

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [routeKey]);

  useEffect(() => {
    document.title = route.kind === 'term' ? `${TERM_BY_ID.get(route.id)?.name ?? '未找到'} · 视觉还原术语图鉴` : '视觉还原术语图鉴';
  }, [route]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const allHits = useMemo(() => searchTerms(query, TERMS, ANNOTATIONS), [query]);

  const categoryHits = useMemo(
    () => allHits.filter((hit) => category === 'all' || hit.term.category === category),
    [allHits, category],
  );

  const visible = useMemo(
    () => categoryHits.filter((hit) => tags.every((tag) => TERM_TAGS.get(hit.term.id)?.has(tag))),
    [categoryHits, tags],
  );

  const featureGroups = useMemo<FeatureGroupView[]>(() => {
    const counts = new Map<string, number>();
    for (const hit of categoryHits) {
      for (const tag of TERM_TAGS.get(hit.term.id) ?? []) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }

    return FEATURE_GROUPS.map((group) => ({
      id: group.id,
      name: group.name,
      hint: group.hint,
      tags: group.tags
        .filter((tag) => (counts.get(tag) ?? 0) > 0 || tags.includes(tag))
        .map((tag) => ({ tag, count: counts.get(tag) ?? 0 })),
    }));
  }, [categoryHits, tags]);

  // 筛空了就告诉用户去掉哪个条件能出多少条，别只留一句「没有匹配」
  const relaxHints = useMemo(() => {
    if (visible.length > 0 || tags.length === 0) return [];
    return tags
      .map((tag) => {
        const rest = tags.filter((item) => item !== tag);
        const count = categoryHits.filter((hit) => rest.every((item) => TERM_TAGS.get(hit.term.id)?.has(item))).length;
        return { tag, count };
      })
      .filter((hint) => hint.count > 0);
  }, [visible.length, tags, categoryHits]);

  const currentCategory = category === 'all' ? undefined : CATEGORY_MAP.get(category);

  const toggleCompare = (id: string) => {
    setCompareIds((previous) => {
      if (previous.includes(id)) return previous.filter((item) => item !== id);
      if (previous.length >= MAX_COMPARE) {
        setCompareNote(`最多同时对比 ${MAX_COMPARE} 条`);
        window.setTimeout(() => setCompareNote(''), 1800);
        return previous;
      }
      return [...previous, id];
    });
  };

  const toggleFeature = (tag: string) => {
    updateList({ tags: tags.includes(tag) ? tags.filter((item) => item !== tag) : [...tags, tag] }, true);
  };

  const selectCategory = (next: typeof category) => {
    updateList({ category: next }, true);
  };

  return (
    <div className="flex min-h-full flex-col">
      <header className="sticky top-0 z-20 border-b-[1.5px] border-ink bg-paper">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="mr-auto">
            <a href="#/" className="font-hand text-[19px] leading-6 hover:text-accent">
              视觉还原术语图鉴
            </a>
            <p className="text-[11px] leading-4 text-ink-soft">
              设计稿上的东西叫什么、代码怎么写 · 共 {TERMS.length} 条
            </p>
          </div>
          <ThemeToggle />
          <div className="relative w-full sm:w-80">
            <input
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Escape') setDraft('');
              }}
              aria-label="搜索术语"
              placeholder="搜中文 / 英文 / 别名 / 口语说法"
              className="sketch h-9 w-full bg-surface/60 px-3 pr-14 text-[12px] outline-none placeholder:text-ink-soft focus:border-accent"
            />
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="打开快速搜索"
              className="absolute right-1 top-1 rounded-[8px] border-[1.5px] border-warm-gray px-1.5 text-[10px] leading-6 text-ink-soft transition-colors hover:border-ink hover:text-ink"
            >
              ⌘K
            </button>
          </div>
        </div>
      </header>

      {list ? (
        <div className="border-b-[1.5px] border-dashed border-warm-gray bg-paper lg:hidden">
          <div className="no-scrollbar flex gap-1 overflow-x-auto px-4 py-2">
            <button
              type="button"
              onClick={() => selectCategory('all')}
              aria-pressed={category === 'all'}
              className={cn(
                'shrink-0 rounded-full border-[1.5px] px-2.5 py-[1px] text-[11px] leading-5',
                category === 'all' ? 'border-ink bg-mist-blue/40' : 'border-transparent text-ink-soft',
              )}
            >
              全部 {TERMS.length}
            </button>
            {CATEGORIES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => selectCategory(item.id)}
                aria-pressed={category === item.id}
                className={cn(
                  'shrink-0 rounded-full border-[1.5px] px-2.5 py-[1px] text-[11px] leading-5',
                  category === item.id ? 'border-ink bg-mist-blue/40' : 'border-transparent text-ink-soft',
                )}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      <div className="mx-auto flex w-full max-w-[1400px] flex-1 gap-4 px-4 py-4 sm:px-6 lg:px-8">
        {list ? (
          <aside className="hidden w-52 shrink-0 lg:block">
            <nav aria-label="按分类浏览" className="sticky top-[76px] max-h-[calc(100vh-96px)] overflow-y-auto pr-1">
              <button
                type="button"
                onClick={() => selectCategory('all')}
                aria-current={category === 'all' ? 'true' : undefined}
                className={cn(
                  'mb-1 flex w-full items-center justify-between rounded-[6px] border-[1.5px] px-2 py-1.5 text-left text-[12px]',
                  category === 'all' ? 'border-ink bg-mist-blue/40' : 'border-transparent hover:border-warm-gray',
                )}
              >
                <span>全部</span>
                <span className="text-[10px] text-ink-soft">{TERMS.length}</span>
              </button>

              {CATEGORIES.map((item) => {
                const count = TERMS.filter((term) => term.category === item.id).length;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectCategory(item.id)}
                    aria-current={category === item.id ? 'true' : undefined}
                    className={cn(
                      'mb-1 flex w-full items-center justify-between rounded-[6px] border-[1.5px] px-2 py-1.5 text-left text-[12px]',
                      category === item.id ? 'border-ink bg-mist-blue/40' : 'border-transparent hover:border-warm-gray',
                    )}
                  >
                    <span className="flex items-center gap-1.5">
                      <span className="text-[10px] text-ink-soft">{item.index}</span>
                      <span>{item.name}</span>
                    </span>
                    <span className="text-[10px] text-ink-soft">{count}</span>
                  </button>
                );
              })}
            </nav>
          </aside>
        ) : null}

        <main className="min-w-0 flex-1">
          {list ? (
            <>
              <div className="mb-3 flex flex-wrap items-baseline gap-x-2">
                <h1 className="text-[16px] font-medium leading-6">
                  {currentCategory ? `${currentCategory.index} · ${currentCategory.name}` : '全部条目'}
                </h1>
                <span className="text-[11px] text-ink-soft">
                  {query ? `搜索「${query}」` : (currentCategory?.question ?? '按分类浏览，或直接搜索 / ⌘K')}
                </span>
                <span className="ml-auto text-[11px] text-ink-soft" aria-live="polite">
                  {visible.length} 条
                </span>
              </div>

              <FeatureFilter
                groups={featureGroups}
                selected={tags}
                onToggle={toggleFeature}
                onClear={() => updateList({ tags: [] }, true)}
              />

              {visible.length === 0 ? (
                <div className="sketch bg-surface/50 px-4 py-10 text-center text-[12px] leading-6 text-ink-soft">
                  <p>没有同时满足条件的条目。</p>
                  {relaxHints.length > 0 ? (
                    <p className="mt-1">
                      {relaxHints.map((hint) => `去掉「${hint.tag}」还有 ${hint.count} 条`).join('；')}
                    </p>
                  ) : (
                    <p className="mt-1">换个关键词，或清掉筛选条件。</p>
                  )}
                  <button
                    type="button"
                    onClick={() => updateList({ q: '', tags: [], category: 'all' }, true)}
                    className="mt-3 text-[12px] text-accent underline"
                  >
                    清空搜索和筛选
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2 2xl:grid-cols-3">
                  {visible.map((hit) => (
                    <TermCard
                      key={hit.term.id}
                      term={hit.term}
                      tags={[...(TERM_TAGS.get(hit.term.id) ?? [])]}
                      query={query}
                      reason={hit.reason}
                      compared={compareIds.includes(hit.term.id)}
                      onToggleCompare={toggleCompare}
                    />
                  ))}
                </div>
              )}
            </>
          ) : null}

          {route.kind === 'term' ? <TermDetail id={route.id} /> : null}
          {route.kind === 'compare' ? <CompareView ids={route.ids} /> : null}

          <footer className="mt-8 border-t-[1.5px] border-dashed border-warm-gray pt-3 text-[11px] leading-5 text-ink-soft">
            示意图只用来指「是哪一块」，精确数值以代码块为准；颜色和尺寸请以你所在项目的设计规范为准。
            快捷键：⌘K 快速搜索。
          </footer>
        </main>
      </div>

      {route.kind !== 'compare' && compareIds.length > 0 ? (
        <div className="fixed bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full border-[1.5px] border-ink bg-paper px-3 py-1.5">
          <span className="text-[11px] leading-5">已选 {compareIds.length} / {MAX_COMPARE}</span>
          {compareNote ? <span className="text-[10px] text-accent">{compareNote}</span> : null}
          <button
            type="button"
            disabled={compareIds.length < 2}
            onClick={() => goCompare(compareIds)}
            className="rounded-full border-[1.5px] border-ink bg-mint/50 px-2.5 py-[1px] text-[11px] leading-5 transition-colors disabled:cursor-not-allowed disabled:border-warm-gray disabled:bg-transparent disabled:text-warm-gray"
          >
            开始对比
          </button>
          <button
            type="button"
            onClick={() => setCompareIds([])}
            className="text-[11px] leading-5 text-ink-soft underline"
          >
            清空
          </button>
        </div>
      ) : null}

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  );
}
