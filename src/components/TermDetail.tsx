import { useState } from 'react';
import { CATEGORY_MAP } from '@/data/categories';
import { ANNOTATIONS } from '@/data/annotations';
import { TERMS } from '@/data/terms';
import type { Term } from '@/types';
import { cn } from '@/lib/cn';
import { copyText } from '@/lib/clipboard';
import { goList, goTerm } from '@/lib/route';
import { CodeBlock } from './CodeBlock';

export function TermDetail({ id }: { id: string }) {
  const term = TERMS.find((item) => item.id === id);
  const [shared, setShared] = useState(false);

  if (!term) {
    return (
      <div className="sketch bg-surface/50 px-4 py-10 text-center">
        <p className="text-[12px] text-ink-soft">没有找到这个术语，可能链接里的 id 写错了。</p>
        <button type="button" onClick={goList} className="mt-3 text-[12px] text-accent underline">
          回到图鉴
        </button>
      </div>
    );
  }

  const annotation = ANNOTATIONS[term.id] ?? {};
  const category = CATEGORY_MAP.get(term.category);
  const related =
    annotation.related
      ?.map((relatedId) => TERMS.find((item) => item.id === relatedId))
      .filter((item): item is Term => Boolean(item)) ??
    TERMS.filter((item) => item.category === term.category && item.id !== term.id).slice(0, 6);

  // 别名里常包含英文名本身（比如「画板」的别名里有 Artboard / Frame），展示时去掉，避免标题下面重复一遍
  const aliasChips = (annotation.aliases ?? []).filter((alias) => {
    const lower = alias.toLowerCase();
    return lower !== term.name.toLowerCase() && !term.en.toLowerCase().includes(lower);
  });

  const share = async () => {
    const ok = await copyText(window.location.href);
    if (!ok) return;
    setShared(true);
    window.setTimeout(() => setShared(false), 1600);
  };

  return (
    <div className="max-w-[820px]">
      <div className="flex flex-wrap items-center gap-x-2 text-[11px] leading-4 text-ink-soft">
        <button type="button" onClick={goList} className="hover:text-ink">
          ← 返回图鉴
        </button>
        {category ? (
          <>
            <span className="text-warm-gray">/</span>
            <span>
              {category.index} · {category.name}
            </span>
          </>
        ) : null}
      </div>

      <div className="mt-3 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-[24px] font-medium leading-8">{term.name}</h1>
          <p className="mt-1 text-[14px] leading-5 text-ink-soft">{term.en}</p>
        </div>
        <button
          type="button"
          onClick={share}
          aria-label="复制这条术语的链接"
          className={cn(
            'sketch flex h-8 shrink-0 items-center gap-1 bg-surface/60 px-2.5 text-[11px] leading-5 transition-colors',
            shared ? 'border-accent bg-mint/40 text-accent' : 'hover:border-accent hover:text-accent',
          )}
        >
          {shared ? (
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8.5 6.5 12 13 4.5" />
            </svg>
          ) : (
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round">
              <path d="M6.5 9.5 9.5 6.5" />
              <path d="M7.5 4.5 9 3a3 3 0 0 1 4 4l-1.5 1.5" />
              <path d="M8.5 11.5 7 13a3 3 0 0 1-4-4l1.5-1.5" />
            </svg>
          )}
          {shared ? '链接已复制' : '分享'}
        </button>
        <span aria-live="polite" className="sr-only">
          {shared ? '链接已复制' : ''}
        </span>
      </div>

      <p className="mt-4 max-w-[62ch] text-[14px] leading-6 text-ink-soft">{term.desc}</p>

      {aliasChips.length > 0 || term.features.length > 0 ? (
        <div className="mt-4 space-y-2">
          {aliasChips.length > 0 ? (
            <div className="flex flex-wrap items-start gap-x-2 gap-y-1">
              <span className="w-8 shrink-0 pt-[2px] text-[11px] leading-4 text-ink-soft">也叫</span>
              {aliasChips.map((alias) => (
                <span
                  key={alias}
                  className="rounded-full border border-warm-gray px-2 py-[1px] text-[11px] leading-4 text-ink-soft"
                >
                  {alias}
                </span>
              ))}
            </div>
          ) : null}
          {term.features.length > 0 ? (
            <div className="flex flex-wrap items-start gap-x-2 gap-y-1">
              <span className="w-8 shrink-0 pt-[2px] text-[11px] leading-4 text-ink-soft">特征</span>
              {term.features.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-mist-blue/30 px-2 py-[1px] text-[11px] leading-4 text-ink"
                >
                  {tag}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}

      <div className="sketch-lg mt-6 bg-surface/40 p-4">
        <term.Demo />
      </div>

      <section className="mt-5">
        <h2 className="text-[14px] font-medium leading-5">代码</h2>
        <CodeBlock code={term.code} />
      </section>

      {annotation.figma || annotation.analogy ? (
        <section className="mt-5 grid gap-3 sm:grid-cols-2">
          {annotation.figma ? (
            <div className="sketch bg-mist-blue/20 p-3">
              <h3 className="text-[11px] font-medium leading-4">在设计工具里在哪</h3>
              <p className="mt-1 text-[11px] leading-5 text-ink-soft">{annotation.figma}</p>
            </div>
          ) : null}
          {annotation.analogy ? (
            <div className="sketch bg-apricot/25 p-3">
              <h3 className="text-[11px] font-medium leading-4">用后端的话说</h3>
              <p className="mt-1 text-[11px] leading-5 text-ink-soft">{annotation.analogy}</p>
            </div>
          ) : null}
        </section>
      ) : null}

      {annotation.mistakes?.length ? (
        <section className="mt-5">
          <h2 className="text-[14px] font-medium leading-5">常见错误</h2>
          <div className="mt-2 space-y-2">
            {annotation.mistakes.map((mistake) => (
              <div key={`${mistake.wrong}-${mistake.right}`} className="sketch bg-lotus/10 p-3">
                <p className="font-mono text-[11px] leading-5">
                  <span className="text-accent">✗ </span>
                  {mistake.wrong}
                </p>
                <p className="font-mono text-[11px] leading-5">
                  <span className="text-ink">✓ </span>
                  {mistake.right}
                </p>
                <p className="mt-1 text-[11px] leading-5 text-ink-soft">会看到：{mistake.symptom}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <section className="mt-5">
        <h2 className="text-[14px] font-medium leading-5">容易混的术语</h2>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {related.map((item) => (
            <a
              key={item.id}
              href={`#/t/${item.id}`}
              onClick={(event) => {
                event.preventDefault();
                goTerm(item.id);
              }}
              className="sketch bg-surface/60 px-2 py-[1px] text-[11px] leading-5 hover:border-accent hover:text-accent"
            >
              {item.name}
              <span className="ml-1 text-[10px] text-ink-soft">{item.en}</span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
