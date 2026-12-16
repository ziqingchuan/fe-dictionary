import { cn } from '@/lib/cn';

export interface FeatureGroupView {
  id: string;
  name: string;
  hint: string;
  tags: { tag: string; count: number }[];
}

interface Props {
  groups: FeatureGroupView[];
  selected: string[];
  onToggle: (tag: string) => void;
  onClear: () => void;
}

export function FeatureFilter({ groups, selected, onToggle, onClear }: Props) {
  const visibleGroups = groups.filter((group) => group.tags.length > 0);
  if (visibleGroups.length === 0) return null;

  return (
    <section aria-label="看图反查" className="mb-4">
      <div className="mb-1.5 flex items-center gap-2">
        <span className="text-[11px] text-ink-soft">看图反查</span>
        <span className="text-[10px] text-ink-soft">（选多个是「同时满足」）</span>
        {selected.length > 0 ? (
          <button type="button" onClick={onClear} className="ml-auto text-[11px] text-accent underline">
            清空
          </button>
        ) : null}
      </div>

      <div className="space-y-1.5">
        {visibleGroups.map((group) => (
          <div key={group.id} className="flex flex-wrap items-start gap-x-2 gap-y-1.5">
            <span className="mt-[3px] w-[52px] shrink-0 text-[10px] leading-4 text-ink-soft">
              {group.name}
            </span>
            {group.tags.map(({ tag, count }) => {
              const active = selected.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onToggle(tag)}
                  className={cn(
                    'rounded-full border-[1.5px] px-2 py-[1px] text-[11px] leading-4 transition-colors',
                    active
                      ? 'border-accent bg-lotus/30 text-accent'
                      : 'border-warm-gray text-ink-soft hover:border-ink hover:text-ink',
                  )}
                >
                  {tag}
                  <span className="ml-1 text-[10px] opacity-60">{count}</span>
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
