import { useState, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

const TONE = {
  paper: 'bg-paper',
  mist: 'bg-mist-blue/40',
  mint: 'bg-mint/40',
  apricot: 'bg-apricot/40',
  lotus: 'bg-lotus/40',
  gray: 'bg-warm-gray/40',
} as const;

export type Tone = keyof typeof TONE;

/**
 * 示意图的画布：米白纸感 + 暖灰虚线框，代表「设计稿/画板」。
 * replay 打开后右下角出现「重播」，点一下整张子图重新挂载，用来重放动画。
 * hint 是左上角的一句操作提示，交互类示意图靠它告诉人「该点哪里」。
 */
export function Stage({
  children,
  className,
  replay,
  hint,
}: {
  children: ReactNode;
  className?: string;
  replay?: boolean;
  hint?: string;
}) {
  const [round, setRound] = useState(0);

  return (
    <div
      className={cn(
        'relative flex min-h-[140px] w-full items-center justify-center rounded-[10px] border-[1.5px] border-dashed border-warm-gray bg-paper p-5',
        className,
      )}
    >
      {hint ? <span className="absolute left-2 top-1 text-[10px] leading-3 text-ink-soft">{hint}</span> : null}
      <div key={round} className="flex w-full items-center justify-center">
        {children}
      </div>
      {replay ? (
        <button
          type="button"
          onClick={() => setRound((n) => n + 1)}
          className="absolute bottom-1 right-1.5 rounded-full border-[1.5px] border-warm-gray px-2 text-[10px] leading-4 text-ink-soft transition-colors hover:border-ink hover:text-ink"
        >
          重播
        </button>
      ) : null}
    </div>
  );
}

/** 手绘风色块：细马克笔线稿 + 淡彩平涂 */
export function Sketch({
  children,
  tone = 'paper',
  className,
}: {
  children?: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return <div className={cn('sketch px-3 py-2', TONE[tone], className)}>{children}</div>;
}

/**
 * 手绘鼠标箭头：尖端即所指位置。
 * 只在「一张图里有好几块、需要指明是哪一块」时才用；
 * 图里只有一个对象时不要用，箭头反而碍事。
 */
export function Pointer({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 26"
      className={cn('pointer-events-none absolute z-10 h-[22px] w-[17px] text-accent', className)}
      fill="none"
      aria-hidden
    >
      <path
        d="M2 1.6 17.4 11.2l-6.6 1.5-3.2 6.6L2 1.6Z"
        fill="rgb(var(--c-paper))"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** 手绘箭头（SVG），带轻微抖动 */
export function Arrow({
  className,
  dir = 'right',
}: {
  className?: string;
  dir?: 'right' | 'left' | 'down' | 'up';
}) {
  const rotate = { right: 0, down: 90, left: 180, up: 270 }[dir];
  return (
    <svg
      viewBox="0 0 40 16"
      className={cn('h-4 w-10 text-ink', className)}
      style={{ transform: `rotate(${rotate}deg)` }}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M2 8.4c6-.7 12 .5 18-.2 5-.6 10 .4 16-.3" />
      <path d="M29 3.6 36.4 8 29.4 12.6" />
    </svg>
  );
}

/** 示意图下方的小字说明 */
export function Note({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('mt-2 text-center text-[11px] leading-4 text-ink-soft', className)}>{children}</div>;
}

/** 尺寸标注线：两端带刻度、中间写数值，用来标「这一段多宽/多高」 */
export function Measure({
  value,
  dir = 'h',
  className,
}: {
  value: string;
  dir?: 'h' | 'v';
  className?: string;
}) {
  if (dir === 'v') {
    return (
      <div className={cn('flex flex-col items-center gap-0.5 text-accent', className)}>
        <span className="h-px w-2 bg-current" />
        <span className="w-px flex-1 bg-current" />
        <span className="text-[9px] leading-none">{value}</span>
        <span className="w-px flex-1 bg-current" />
        <span className="h-px w-2 bg-current" />
      </div>
    );
  }
  return (
    <div className={cn('flex items-center gap-1 text-accent', className)}>
      <span className="h-2 w-px bg-current" />
      <span className="h-px flex-1 bg-current" />
      <span className="text-[9px] leading-none">{value}</span>
      <span className="h-px flex-1 bg-current" />
      <span className="h-2 w-px bg-current" />
    </div>
  );
}

/** 手绘风分段控件：在几个互斥项之间切换 */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
  className,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}) {
  return (
    <div className={cn('inline-flex rounded-[6px] border-[1.5px] border-ink bg-surface/60 p-0.5', className)}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onChange(option.value)}
          className={cn(
            'rounded-[4px] px-2 py-[1px] text-[10px] leading-4 transition-colors',
            value === option.value ? 'bg-mist-blue/60 text-ink' : 'text-ink-soft hover:text-ink',
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

/**
 * 滑块 + 预览：把「某个数值」做成可以拖的，用来讲清一个数值到底控制什么。
 * children 是拿到当前数值后渲染的预览。
 */
export function Playground({
  label,
  min,
  max,
  step = 1,
  initial,
  unit = 'px',
  children,
}: {
  label: string;
  min: number;
  max: number;
  step?: number;
  initial: number;
  unit?: string;
  children: (value: number) => ReactNode;
}) {
  const [value, setValue] = useState(initial);

  return (
    <div className="w-full">
      <div className="mb-2 flex items-center gap-2">
        <span className="shrink-0 text-[10px] text-ink-soft">{label}</span>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(event) => setValue(Number(event.target.value))}
          className="sketch-range h-1.5 flex-1"
          aria-label={label}
        />
        <span className="w-12 shrink-0 text-right font-mono text-[10px] text-accent">
          {value}
          {unit}
        </span>
      </div>
      {children(value)}
    </div>
  );
}