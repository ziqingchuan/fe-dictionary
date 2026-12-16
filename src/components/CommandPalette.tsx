import { useEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { ANNOTATIONS } from '@/data/annotations';
import { TERMS } from '@/data/terms';
import type { Term } from '@/types';
import { cn } from '@/lib/cn';
import { goTerm } from '@/lib/route';
import { searchTerms } from '@/lib/search';
import { Highlight } from './Highlight';

const QUICK_IDS = [
  'line-height',
  'padding',
  'gap',
  'radius',
  'fill',
  'button',
  'tooltip',
  'empty-state',
];

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActive(0);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 0);

    const body = document.body;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const previousOverflow = body.style.overflow;
    const previousPaddingRight = body.style.paddingRight;

    // 锁滚动会让纵向滚动条消失、视口变宽，整页内容会横向抖一下。
    // 先把滚动条占的宽度补成 padding，再隐藏 overflow，内容宽度保持不变。
    if (scrollbarWidth > 0) {
      const currentPadding = Number.parseFloat(window.getComputedStyle(body).paddingRight) || 0;
      body.style.paddingRight = `${currentPadding + scrollbarWidth}px`;
    }
    body.style.overflow = 'hidden';

    return () => {
      window.clearTimeout(timer);
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPaddingRight;
    };
  }, [open]);

  const hits = useMemo(() => {
    if (!query.trim()) {
      return QUICK_IDS.map((id) => TERMS.find((term) => term.id === id))
        .filter((term): term is Term => Boolean(term))
        .map((term) => ({ term, score: 0, reason: '' }));
    }
    return searchTerms(query, TERMS, ANNOTATIONS).slice(0, 8);
  }, [query]);

  if (!open) return null;

  const choose = (index: number) => {
    const hit = hits[index];
    if (!hit) return;
    goTerm(hit.term.id);
    onClose();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') {
      onClose();
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (hits.length === 0) return;
      setActive((current) => Math.min(current + 1, hits.length - 1));
      return;
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((current) => Math.max(current - 1, 0));
      return;
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      choose(active);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-ink/30 px-4 pt-[12vh]"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="快速搜索术语"
        className="sketch-lg w-full max-w-[560px] bg-paper p-3"
        onClick={(event) => event.stopPropagation()}
      >
        <input
          ref={inputRef}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
          role="combobox"
          aria-expanded="true"
          aria-controls="command-palette-list"
          aria-activedescendant={hits[active] ? `command-palette-${hits[active].term.id}` : undefined}
          aria-label="搜索术语"
          placeholder="搜中文、英文、别名，或描述你看到的东西…"
          className="sketch h-9 w-full bg-surface/60 px-3 text-[12px] outline-none placeholder:text-warm-gray focus:border-accent"
        />

        <div id="command-palette-list" role="listbox" aria-label="搜索结果" className="mt-2 max-h-[46vh] overflow-y-auto">
          {hits.length === 0 ? (
            <p className="px-2 py-6 text-center text-[11px] text-ink-soft">
              没找到。试试口语说法（比如「胶囊」「两个按钮之间的距离」），或直接按分类翻。
            </p>
          ) : (
            hits.map((hit, index) => (
              <button
                key={hit.term.id}
                id={`command-palette-${hit.term.id}`}
                type="button"
                role="option"
                aria-selected={index === active}
                onMouseEnter={() => setActive(index)}
                onClick={() => choose(index)}
                className={cn(
                  'flex w-full items-baseline gap-2 rounded-[4px] px-2 py-1.5 text-left',
                  index === active ? 'bg-mist-blue/30' : 'hover:bg-warm-gray/20',
                )}
              >
                <span className="text-[12px] leading-5">
                  <Highlight text={hit.term.name} query={query} />
                </span>
                <span className="text-[10px] text-ink-soft">
                  <Highlight text={hit.term.en} query={query} />
                </span>
                {hit.reason ? <span className="ml-auto text-[10px] text-accent">{hit.reason}</span> : null}
              </button>
            ))
          )}
        </div>

        <div className="mt-2 flex items-center justify-between border-t-[1.5px] border-dashed border-warm-gray pt-2 text-[10px] text-ink-soft">
          <span>↑↓ 选择 · Enter 打开 · Esc 关闭</span>
          <span>共 {TERMS.length} 条</span>
        </div>
      </div>
    </div>
  );
}
