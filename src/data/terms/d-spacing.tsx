import { useState } from 'react';
import type { Term } from '@/types';
import { cn } from '@/lib/cn';
import { Measure, Playground, Sketch, Stage } from '@/components/sketch';

export const SPACING_TERMS: Term[] = [
  {
    id: 'padding',
    category: 'spacing',
    name: '内边距',
    en: 'Padding',
    desc: '内容与边框之间的距离，在框里面，会把框撑大。',
    code: 'padding: 16px;   /* Tailwind: p-4 */',
    features: ['尺寸', '容器'],
    Demo: () => (
      <Stage>
        <Playground label="padding" min={0} max={32} initial={16}>
          {(p) => (
            <div className="sketch bg-mist-blue/25" style={{ padding: p }}>
              <div className="rounded-[3px] border-[1.5px] border-dashed border-accent px-2 py-1 text-[10px]">
                内容
              </div>
            </div>
          )}
        </Playground>
      </Stage>
    ),
  },
  {
    id: 'margin',
    category: 'spacing',
    name: '外边距',
    en: 'Margin',
    desc: '元素与外部之间的距离，在框外面，不撑大自己。',
    code: 'margin: 16px;   /* Tailwind: m-4 */',
    features: ['尺寸'],
    Demo: () => (
      <Stage>
        <Playground label="margin" min={0} max={32} initial={16}>
          {(m) => (
            <div className="rounded-[4px] border-[1.5px] border-dashed border-warm-gray p-1">
              <div className="sketch bg-mint/30 px-2 py-1 text-[10px]" style={{ margin: m }}>
                内容
              </div>
            </div>
          )}
        </Playground>
      </Stage>
    ),
  },
  {
    id: 'gap',
    category: 'spacing',
    name: '间距',
    en: 'Gap',
    desc: '相邻元素之间的距离，只管元素之间，不管边框到内容。',
    code: 'gap: 8px;   /* Tailwind: gap-2 */',
    features: ['尺寸', '多元素'],
    Demo: () => (
      <Stage>
        <Playground label="gap" min={0} max={28} initial={12}>
          {(gap) => (
            <div className="flex" style={{ gap }}>
              <Sketch tone="mist" className="h-11 w-11" />
              <Sketch tone="mint" className="h-11 w-11" />
              <Sketch tone="apricot" className="h-11 w-11" />
            </div>
          )}
        </Playground>
      </Stage>
    ),
  },
  {
    id: 'spacing-scale',
    category: 'spacing',
    name: '间距基数',
    en: 'Spacing Scale',
    desc: '所有间距取 4 或 8 的倍数，整页节奏才一致。',
    code: '4px / 8px / 16px / 24px / 32px',
    features: ['尺寸'],
    Demo: () => {
      const [active, setActive] = useState(16);

      return (
        <Stage hint="点一档，看它到底有多高">
          <div className="flex items-end gap-4">
            {[4, 8, 16, 24, 32].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setActive(n)}
                className="flex flex-col items-center gap-1"
              >
                <div
                  className={cn(
                    'w-6 rounded-[2px] border-[1.5px]',
                    active === n ? 'border-accent bg-lotus/50' : 'border-ink bg-lotus/25',
                  )}
                  style={{ height: n }}
                />
                <span className={cn('text-[9px]', active === n ? 'text-accent' : 'text-ink-soft')}>{n}</span>
              </button>
            ))}
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'width-height',
    category: 'spacing',
    name: '宽高',
    en: 'Width / Height',
    desc: '元素的尺寸，宽和高分别控制。',
    code: 'width: 100%;\nheight: 40px;',
    features: ['尺寸'],
    Demo: () => (
      <Stage>
        <Playground label="width" min={80} max={240} initial={180}>
          {(w) => (
            <Playground label="height" min={24} max={80} initial={44}>
              {(h) => (
                <div className="flex flex-col items-center gap-1">
                  <div
                    className="rounded-[3px] border-[1.5px] border-ink bg-apricot/40"
                    style={{ width: w, height: h }}
                  />
                  <Measure value={`${w} × ${h}`} className="w-[120px]" />
                </div>
              )}
            </Playground>
          )}
        </Playground>
      </Stage>
    ),
  },
  {
    id: 'min-max',
    category: 'spacing',
    name: '最小 / 最大宽高',
    en: 'Min / Max Width',
    desc: '内容的弹性边界：不小于 min，也不超过 max。',
    code: 'min-width: 320px;\nmax-width: 640px;',
    features: ['尺寸'],
    Demo: () => (
      <Stage>
        <Playground label="内容宽度" min={60} max={260} initial={200}>
          {(w) => {
            const inner = Math.min(Math.max(w, 110), 170);

            return (
              <div className="relative h-[76px] w-[240px]">
                <div
                  className="absolute inset-y-0 left-1/2 -translate-x-1/2 rounded-[3px] border-[1.5px] border-ink bg-mint/40"
                  style={{ width: inner }}
                />
                <div className="absolute inset-y-0 left-1/2 w-px -translate-x-[55px] bg-accent/50" />
                <div className="absolute inset-y-0 left-1/2 w-px translate-x-[55px] bg-accent/50" />
                <span className="absolute bottom-0 left-1/2 -translate-x-[86px] text-[8px] text-accent">min</span>
                <span className="absolute bottom-0 left-1/2 translate-x-[62px] text-[8px] text-accent">max</span>
                <span className="absolute -top-1 left-1/2 -translate-x-1/2 bg-paper px-1 text-[9px] text-ink-soft">
                  {inner}px
                </span>
              </div>
            );
          }}
        </Playground>
      </Stage>
    ),
  },
  {
    id: 'row-height',
    category: 'spacing',
    name: '列表项高度',
    en: 'Row Height',
    desc: '列表项整体的高度，跟文字的「行高」不是一回事；两个 term 别混。',
    code: 'height: 60px;   /* 整行 */\nline-height: 20px;  /* 文字行框 */',
    features: ['尺寸', '多元素'],
    Demo: () => (
      <Stage>
        <Playground label="行高" min={24} max={64} initial={40}>
          {(h) => (
            <div className="w-[210px] overflow-hidden rounded-[4px] border-[1.5px] border-ink">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="flex items-center border-b-[1.5px] border-warm-gray px-2 text-[10px] last:border-b-0"
                  style={{ height: h }}
                >
                  列表项 {i + 1}
                </div>
              ))}
            </div>
          )}
        </Playground>
      </Stage>
    ),
  },
];