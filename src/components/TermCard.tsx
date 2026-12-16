import type { MouseEvent } from 'react';
import type { Term } from '@/types';
import { cn } from '@/lib/cn';
import { goTerm } from '@/lib/route';
import { Highlight } from './Highlight';
import { LazyDemo } from './LazyDemo';

interface Props {
  term: Term;
  tags: string[];
  query: string;
  reason: string;
  compared: boolean;
  onToggleCompare: (id: string) => void;
}

export function TermCard({ term, tags, query, reason, compared, onToggleCompare }: Props) {
  const onCardClick = (event: MouseEvent<HTMLElement>) => {
    const target = event.target as HTMLElement;
    // 卡片里的滑块、按钮要能自己用，点这些地方不跳详情
    if (target.closest('a, button, input, select, textarea, label, pre')) return;
    goTerm(term.id);
  };

  return (
    <article
      className="sketch group flex cursor-pointer flex-col bg-surface/50 p-3 transition-colors hover:border-accent"
      onClick={onCardClick}
    >
      <div onClick={(event) => event.stopPropagation()}>
        <LazyDemo Component={term.Demo} />
      </div>

      <div className="mt-3 flex flex-wrap items-baseline gap-x-2">
        <h3 className="text-[14px] font-medium leading-5">
          <a
            href={`#/t/${term.id}`}
            onClick={(event) => event.stopPropagation()}
            className="hover:text-accent hover:underline"
          >
            <Highlight text={term.name} query={query} />
          </a>
        </h3>
        <span className="text-[11px] leading-4 text-ink-soft">
          <Highlight text={term.en} query={query} />
        </span>
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onToggleCompare(term.id);
          }}
          aria-pressed={compared}
          className={cn(
            'ml-auto rounded-full border-[1.5px] px-2 py-[1px] text-[10px] leading-4 transition-colors',
            compared
              ? 'border-accent bg-lotus/30 text-accent'
              : 'border-transparent text-ink-soft hover:border-warm-gray hover:text-ink',
          )}
        >
          {compared ? '已加入对比' : '对比'}
        </button>
      </div>

      <p className="mt-1 text-[12px] leading-5 text-ink-soft">
        <Highlight text={term.desc} query={query} />
      </p>

      {reason ? <span className="mt-1 text-[10px] leading-4 text-accent">命中：{reason}</span> : null}

      <div className="mt-2 flex flex-wrap gap-1">
        {tags.slice(0, 4).map((tag) => (
          <span key={tag} className="rounded-full border border-warm-gray px-1.5 text-[10px] leading-4 text-ink-soft">
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
