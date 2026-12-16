import { useState } from 'react';
import type { Term } from '@/types';
import { cn } from '@/lib/cn';
import { Measure, Playground, Segmented, Sketch, Stage } from '@/components/sketch';

export const LAYOUT_TERMS: Term[] = [
  {
    id: 'grid',
    category: 'layout',
    name: '栅格 / 列 / 槽',
    en: 'Grid / Column / Gutter',
    desc: '页面横向划分的参考线；列与列之间的空隙叫槽。',
    code: 'display: grid;\ngrid-template-columns: repeat(12, 1fr);\ngap: 24px;',
    features: ['布局', '多元素'],
    Demo: () => (
      <Stage>
        <Playground label="槽 gutter" min={0} max={20} initial={4}>
          {(gap) => (
            <div className="w-full max-w-[280px]">
              <div className="grid grid-cols-12" style={{ gap }}>
                {Array.from({ length: 12 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-14 rounded-[2px] border-[1.5px] border-ink bg-mist-blue/40"
                  />
                ))}
              </div>
              <div className="mt-1 flex justify-between text-[9px] text-ink-soft">
                <span>列 1</span>
                <span>12 列 · 槽 {gap}px</span>
                <span>列 12</span>
              </div>
            </div>
          )}
        </Playground>
      </Stage>
    ),
  },
  {
    id: 'container',
    category: 'layout',
    name: '容器',
    en: 'Container',
    desc: '内容实际可用的宽度范围，两侧留白，超过 max-width 就不再变宽。',
    code: 'max-width: 1200px;\nmargin: 0 auto;',
    features: ['容器', '尺寸'],
    Demo: () => (
      <Stage>
        <Playground label="内容宽度" min={120} max={280} initial={240}>
          {(w) => {
            const inner = Math.min(w, 180);

            return (
              <div className="relative h-[84px] w-[280px] rounded-[6px] border-[1.5px] border-dashed border-warm-gray">
                <div
                  className="absolute inset-y-3 left-1/2 -translate-x-1/2 rounded-[4px] border-[1.5px] border-ink bg-mint/40"
                  style={{ width: inner }}
                />
                <div className="absolute inset-y-3 left-1/2 w-px -translate-x-1/2 bg-accent/40" />
                <div className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[9px] text-accent">
                  实际 {inner}px（max-width 180）
                </div>
              </div>
            );
          }}
        </Playground>
      </Stage>
    ),
  },
  {
    id: 'breakpoint',
    category: 'layout',
    name: '断点',
    en: 'Breakpoint',
    desc: '视口宽度跨过某个值（如 768px），就换一套布局。',
    code: '@media (min-width: 768px) {\n  .layout { grid-template-columns: 1fr 1fr; }\n}',
    features: ['布局'],
    Demo: () => (
      <Stage>
        <Playground label="视口宽度" min={320} max={960} step={8} initial={640} unit="px">
          {(w) => {
            const wide = w >= 768;

            return (
              <div className="flex flex-col items-center gap-1">
                <div
                  className="relative rounded-[5px] border-[1.5px] border-dashed border-warm-gray p-2"
                  style={{ width: Math.round(w * 0.28) }}
                >
                  <div className={cn('grid gap-1', wide ? 'grid-cols-3' : 'grid-cols-1')}>
                    {[0, 1, 2].map((i) => (
                      <Sketch
                        key={i}
                        tone={(['mist', 'mint', 'apricot'] as const)[i]}
                        className={wide ? 'h-10' : 'h-6'}
                      />
                    ))}
                  </div>
                </div>
                <div className={cn('text-[9px]', wide ? 'text-ink' : 'text-accent')}>
                  {w}px · {wide ? '≥ 768 走多列' : '< 768 走单列'}
                </div>
              </div>
            );
          }}
        </Playground>
      </Stage>
    ),
  },
  {
    id: 'alignment',
    category: 'layout',
    name: '对齐',
    en: 'Alignment',
    desc: '元素在容器里的位置关系：靠起点、居中、两端、还是等距。',
    code: 'display: flex;\nalign-items: center;\njustify-content: space-between;',
    features: ['布局', '多元素'],
    Demo: () => {
      const [mode, setMode] = useState<'start' | 'center' | 'between' | 'around'>('between');

      return (
        <Stage hint="切换对齐方式，看三块怎么排">
          <div className="flex flex-col items-center gap-2">
            <div
              className={cn(
                'flex h-[76px] w-[240px] items-center rounded-[6px] border-[1.5px] border-dashed border-warm-gray p-3',
                mode === 'start' && 'justify-start',
                mode === 'center' && 'justify-center',
                mode === 'between' && 'justify-between',
                mode === 'around' && 'justify-around',
              )}
            >
              <Sketch tone="mist" className="h-8 w-8" />
              <Sketch tone="mint" className="h-8 w-8" />
              <Sketch tone="apricot" className="h-8 w-8" />
            </div>
            <Segmented
              value={mode}
              onChange={setMode}
              options={[
                { value: 'start', label: '起点' },
                { value: 'center', label: '居中' },
                { value: 'between', label: '两端' },
                { value: 'around', label: '等距' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'distribute',
    category: 'layout',
    name: '分布',
    en: 'Distribute',
    desc: '多个元素之间的间隔完全相等，而不是两端对齐。',
    code: 'justify-content: space-between;',
    features: ['布局', '多元素'],
    Demo: () => {
      const [mode, setMode] = useState<'between' | 'around'>('around');

      return (
        <Stage hint="注意看间隙：等距是「间隔相等」，两端是「首尾贴边」">
          <div className="flex flex-col items-center gap-2">
            <div
              className={cn(
                'flex w-[250px] items-center rounded-[6px] border-[1.5px] border-dashed border-warm-gray p-2',
                mode === 'between' ? 'justify-between' : 'justify-around',
              )}
            >
              {[0, 1, 2, 3].map((i) => (
                <Sketch key={i} tone="lotus" className="h-8 w-8" />
              ))}
            </div>
            <div className="flex w-[250px] justify-between px-4 text-[9px] text-accent">
              <span>↔</span>
              <span>↔</span>
              <span>↔</span>
            </div>
            <Segmented
              value={mode}
              onChange={setMode}
              options={[
                { value: 'around', label: '间隔相等' },
                { value: 'between', label: '两端对齐' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'fill-fixed-hug',
    category: 'layout',
    name: '撑满 / 固定 / 包裹',
    en: 'Fill / Fixed / Hug',
    desc: '宽度是吃掉剩余空间、定死一个数，还是包住内容；设计工具里叫 Fill / Fixed / Hug。',
    code: 'flex: 1;            /* 填充 */\nwidth: 200px;       /* 固定 */\nwidth: fit-content;  /* 收缩 */',
    features: ['尺寸', '布局'],
    Demo: () => (
      <Stage>
        <Playground label="容器宽度" min={160} max={300} initial={240}>
          {(w) => (
            <div className="w-full max-w-[300px] space-y-1.5" style={{ width: w }}>
              <div className="flex items-center gap-2">
                <div className="h-6 flex-1 rounded-[3px] border-[1.5px] border-ink bg-mist-blue/40" />
                <span className="w-8 shrink-0 text-[9px] text-ink-soft">填充</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-6 w-24 shrink-0 rounded-[3px] border-[1.5px] border-ink bg-mint/40" />
                <span className="w-8 shrink-0 text-[9px] text-ink-soft">固定</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-6 w-fit shrink-0 rounded-[3px] border-[1.5px] border-ink bg-apricot/40 px-3 text-[9px] leading-6">
                  收缩
                </div>
                <span className="w-8 shrink-0 text-[9px] text-ink-soft">收缩</span>
              </div>
            </div>
          )}
        </Playground>
      </Stage>
    ),
  },
  {
    id: 'main-cross-axis',
    category: 'layout',
    name: '主轴 / 交叉轴',
    en: 'Main / Cross Axis',
    desc: 'flex 的两个方向：主轴由 flex-direction 决定，交叉轴垂直于它。',
    code: 'flex-direction: row;    /* 主轴水平 */\nalign-items: center;      /* 交叉轴居中 */',
    features: ['布局'],
    Demo: () => {
      const [dir, setDir] = useState<'row' | 'col'>('row');

      return (
        <Stage hint="换方向，主轴跟着转，交叉轴始终垂直于它">
          <div className="flex flex-col items-center gap-2">
            <div className="relative h-[92px] w-[220px] rounded-[6px] border-[1.5px] border-dashed border-warm-gray p-4">
              <div className={cn('flex h-full gap-2', dir === 'row' ? 'flex-row items-center' : 'flex-col justify-center')}>
                <Sketch tone="mist" className={dir === 'row' ? 'h-6 w-10' : 'h-5 w-full'} />
                <Sketch tone="mint" className={dir === 'row' ? 'h-6 w-10' : 'h-5 w-full'} />
                <Sketch tone="apricot" className={dir === 'row' ? 'h-6 w-10' : 'h-5 w-full'} />
              </div>
              <div
                className={cn(
                  'absolute bg-accent/70',
                  dir === 'row' ? 'inset-x-4 top-1/2 h-px' : 'inset-y-4 left-1/2 w-px',
                )}
              />
              <span
                className={cn(
                  'absolute bg-paper px-0.5 text-[8px] text-accent',
                  dir === 'row' ? 'right-5 top-1/2 -translate-y-3' : 'left-1/2 top-5 -translate-x-6',
                )}
              >
                主轴
              </span>
              <span
                className={cn(
                  'absolute bg-paper px-0.5 text-[8px] text-ink-soft',
                  dir === 'row' ? 'left-1/2 top-2' : 'right-2 top-1/2',
                )}
              >
                交叉轴
              </span>
            </div>
            <Segmented
              value={dir}
              onChange={setDir}
              options={[
                { value: 'row', label: 'row 水平' },
                { value: 'col', label: 'column 垂直' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'fluid',
    category: 'layout',
    name: '流式 / 响应式',
    en: 'Fluid / Responsive',
    desc: '用百分比、弹性单位代替固定像素，跟着容器一起伸缩。',
    code: 'width: 100%;\nmax-width: 960px;',
    features: ['尺寸'],
    Demo: () => (
      <Stage>
        <Playground label="容器宽度" min={140} max={280} initial={240}>
          {(w) => (
            <div className="space-y-1.5" style={{ width: w }}>
              <div className="h-7 w-full rounded-[3px] border-[1.5px] border-ink bg-mint/40" />
              <div className="h-7 w-3/4 rounded-[3px] border-[1.5px] border-ink bg-mist-blue/40" />
              <div className="h-7 w-1/2 rounded-[3px] border-[1.5px] border-ink bg-apricot/40" />
              <div className="text-[9px] text-ink-soft">100% / 75% / 50%</div>
            </div>
          )}
        </Playground>
      </Stage>
    ),
  },
  {
    id: 'box-sizing',
    category: 'layout',
    name: '盒模型',
    en: 'Box-sizing',
    desc: 'width 是只算内容，还是把内边距和边框一起算进去。',
    code: '* { box-sizing: border-box; }',
    features: ['尺寸', '容器'],
    Demo: () => {
      const [mode, setMode] = useState<'content' | 'border'>('content');

      return (
        <Stage hint="两种模式下 width 都写 56px，实际占位不一样">
          <div className="flex flex-col items-center gap-2">
            <div
              className={cn(
                'h-14 w-14 border-[3px] border-ink bg-mist-blue/30 p-2',
                mode === 'content' ? 'box-content' : 'box-border',
              )}
            >
              <div className="h-full w-full border-[1.5px] border-dashed border-accent" />
            </div>
            <Measure value={mode === 'content' ? '占位 78' : '占位 56'} className="w-[92px]" />
            <Segmented
              value={mode}
              onChange={setMode}
              options={[
                { value: 'content', label: 'content-box' },
                { value: 'border', label: 'border-box' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'margin-collapse',
    category: 'layout',
    name: '外边距塌陷',
    en: 'Margin Collapse',
    desc: '相邻块的上下外边距会合并成一个，而不是相加。',
    code: '/* 两个 24px 的 margin 合并为 24px */\n/* 用 padding / gap / flex 规避 */',
    features: ['尺寸', '多元素'],
    Demo: () => {
      const [mode, setMode] = useState<'block' | 'flex'>('block');
      const gap = mode === 'block' ? 12 : 24;

      return (
        <Stage hint="块级布局会塌陷，flex 容器不会">
          <div className="flex flex-col items-center gap-2">
            <div
              className={cn(
                'w-[180px] rounded-[3px] border-[1.5px] border-dashed border-warm-gray p-2',
                mode === 'flex' && 'flex flex-col',
              )}
            >
              <div className="sketch bg-mist-blue/30 px-2 py-1 text-[10px]" style={{ margin: 12 }}>
                块一
              </div>
              <div className="sketch bg-mint/30 px-2 py-1 text-[10px]" style={{ margin: 12 }}>
                块二
              </div>
            </div>
            <div className="text-[9px] text-accent">实际间距 {gap}px（各写 12px）</div>
            <Segmented
              value={mode}
              onChange={setMode}
              options={[
                { value: 'block', label: '块级·塌陷' },
                { value: 'flex', label: 'flex·不塌陷' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'min-width-0',
    category: 'layout',
    name: '最小宽度 0',
    en: 'min-width: 0',
    desc: 'flex 子项默认不肯收缩，长文本会把容器撑破。',
    code: '.flex-item { min-width: 0; }',
    features: ['布局', '多行文字'],
    Demo: () => {
      const [fix, setFix] = useState(false);

      return (
        <Stage hint="切换后看长文本是撑出去，还是被正常截断">
          <div className="flex flex-col items-center gap-2">
            <div className="w-[200px] rounded-[3px] border-[1.5px] border-dashed border-warm-gray p-1.5">
              <div className="flex items-center gap-2">
                <div className="h-6 w-6 shrink-0 rounded-[2px] border-[1.5px] border-ink bg-warm-gray/40" />
                <div className={cn('text-[10px]', fix ? 'min-w-0 flex-1 truncate' : 'whitespace-nowrap')}>
                  很长的文字会把容器撑破
                </div>
              </div>
            </div>
            <Segmented
              value={fix ? 'fix' : 'raw'}
              onChange={(v) => setFix(v === 'fix')}
              options={[
                { value: 'raw', label: '不加 min-w-0' },
                { value: 'fix', label: '加 min-w-0' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
];