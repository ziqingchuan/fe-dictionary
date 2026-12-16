import { ANNOTATIONS } from '@/data/annotations';
import { TERMS } from '@/data/terms';
import type { Term } from '@/types';
import { cn } from '@/lib/cn';
import { goList, goTerm } from '@/lib/route';
import { CodeBlock } from './CodeBlock';
import { LazyDemo } from './LazyDemo';

export function CompareView({ ids }: { ids: string[] }) {
  const terms = ids
    .map((id) => TERMS.find((term) => term.id === id))
    .filter((term): term is Term => Boolean(term));

  return (
    <div>
      <button type="button" onClick={goList} className="text-[11px] text-ink-soft hover:text-ink">
        ← 返回图鉴
      </button>

      <div className="mt-2 flex flex-wrap items-baseline gap-2">
        <h1 className="text-[20px] font-medium leading-7">并排对比</h1>
        <span className="text-[11px] text-ink-soft">看三件事：属性名、数值档位、交互状态</span>
      </div>

      {terms.length < 2 ? (
        <div className="sketch mt-4 bg-surface/50 px-4 py-8 text-center text-[12px] leading-6 text-ink-soft">
          至少选两条才能对比。回到图鉴，点条目右上角的「对比」加入。
        </div>
      ) : (
        <div className={cn('mt-4 grid gap-3', terms.length <= 2 ? 'md:grid-cols-2' : 'md:grid-cols-2 xl:grid-cols-4')}>
          {terms.map((term) => {
            const annotation = ANNOTATIONS[term.id] ?? {};
            return (
              <article key={term.id} className="sketch flex flex-col bg-surface/50 p-3">
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <h2 className="text-[14px] font-medium leading-5">
                    <a
                      href={`#/t/${term.id}`}
                      onClick={(event) => {
                        event.preventDefault();
                        goTerm(term.id);
                      }}
                      className="hover:text-accent hover:underline"
                    >
                      {term.name}
                    </a>
                  </h2>
                  <span className="text-[11px] leading-4 text-ink-soft">{term.en}</span>
                </div>
                <p className="mt-1 text-[11px] leading-5 text-ink-soft">{term.desc}</p>

                <div className="mt-2">
                  <LazyDemo Component={term.Demo} />
                </div>

                <CodeBlock code={term.code} label={`${term.name} 的代码`} />

                {annotation.related?.length ? (
                  <p className="mt-1 text-[10px] leading-4 text-ink-soft">
                    还容易混：{annotation.related.map((id) => TERMS.find((item) => item.id === id)?.name ?? id).join('、')}
                  </p>
                ) : null}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
