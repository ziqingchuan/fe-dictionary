import { useState } from 'react';
import type { Term } from '@/types';
import { cn } from '@/lib/cn';
import { Playground, Pointer, Segmented, Stage } from '@/components/sketch';

export const STROKE_TERMS: Term[] = [
  {
    id: 'border',
    category: 'stroke',
    name: '描边 / 边框',
    en: 'Stroke / Border',
    desc: '元素外圈的那条线，由宽度、样式、颜色三部分组成。',
    code: 'border: 1.5px solid rgb(var(--c-ink));   /* 用描边色 token */',
    features: ['边框'],
    Demo: () => (
      <Stage hint="拖滑块看这条线变粗变细">
        <Playground label="border" min={0} max={4} step={0.5} initial={1.5}>
          {(w) => (
            <div
              className="relative h-[70px] w-[132px] rounded-[4px] border-ink bg-surface/50"
              style={{ borderWidth: w }}
            >
              <Pointer className="left-1/2 top-0" />
            </div>
          )}
        </Playground>
      </Stage>
    ),
  },
  {
    id: 'stroke-align',
    category: 'stroke',
    name: '描边对齐',
    en: 'Stroke Align',
    desc: '线画在内侧、外侧，还是骑在边界上；Figma 的外描边会把画框撑大，CSS 没有完全等价的写法。',
    code: '/* Figma：Stroke → Inside / Center / Outside */\n/* CSS：border 在内侧；outline / box-shadow 不占位 */',
    features: ['边框'],
    Demo: () => (
      <Stage hint="三种画法的线，落点不一样">
        <div className="flex items-end gap-5">
          <div className="flex flex-col items-center gap-1">
            <div className="h-12 w-12 rounded-[4px] border-[3px] border-ink bg-mist-blue/40" />
            <span className="text-[9px] text-ink-soft">内侧</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <div
              className="h-12 w-12 rounded-[4px] bg-mint/40"
              style={{ boxShadow: '0 0 0 3px #3A3733' }}
            />
            <span className="text-[9px] text-ink-soft">外侧</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="h-12 w-12 rounded-[4px] border-[3px] border-ink bg-apricot/40" />
            <span className="text-[9px] text-ink-soft">居中</span>
          </div>
        </div>
      </Stage>
    ),
  },
  {
    id: 'line-style',
    category: 'stroke',
    name: '实线 / 虚线 / 点线',
    en: 'Solid / Dashed / Dotted',
    desc: '线的样式；虚线常表示「次要 / 可选 / 预览」。',
    code: 'border-style: dashed;\nborder-style: dotted;',
    features: ['边框'],
    Demo: () => {
      const [style, setStyle] = useState<'solid' | 'dashed' | 'dotted'>('solid');

      return (
        <Stage>
          <div className="flex flex-col items-center gap-2">
            <div
              className={cn(
                'h-[68px] w-[200px] rounded-[4px] border-[1.5px] border-ink bg-surface/40',
                style === 'solid' && 'border-solid',
                style === 'dashed' && 'border-dashed',
                style === 'dotted' && 'border-dotted',
              )}
            />
            <Segmented
              value={style}
              onChange={setStyle}
              options={[
                { value: 'solid', label: '实线' },
                { value: 'dashed', label: '虚线' },
                { value: 'dotted', label: '点线' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'radius',
    category: 'stroke',
    name: '圆角',
    en: 'Border Radius',
    desc: '四角的弧度；四角可以统一，也可以各不相同。',
    code: 'border-radius: 8px;   /* 取设计规范里的圆角档位 */\n/* 四角不同 */\nborder-radius: 12px 4px 12px 4px;',
    features: ['边框'],
    Demo: () => (
      <Stage>
        <div className="flex flex-col items-center gap-3">
          <Playground label="border-radius" min={0} max={30} initial={10}>
            {(r) => (
              <div
                className="h-[62px] w-[132px] border-[1.5px] border-ink bg-mist-blue/40"
                style={{ borderRadius: r }}
              />
            )}
          </Playground>
          <div className="flex items-end gap-2">
            <div className="h-9 w-9 rounded-[2px] border-[1.5px] border-ink bg-mint/40" />
            <div className="h-9 w-9 rounded-[9px] border-[1.5px] border-ink bg-apricot/40" />
            <div className="h-9 w-9 rounded-[12px_4px_12px_4px] border-[1.5px] border-ink bg-lotus/40" />
            <span className="mb-1 text-[9px] text-ink-soft">四角不同</span>
          </div>
        </div>
      </Stage>
    ),
  },
  {
    id: 'shadow',
    category: 'stroke',
    name: '阴影',
    en: 'Box Shadow',
    desc: '投影：水平偏移、垂直偏移、模糊、扩散、颜色。',
    code: 'box-shadow: 0 4px 8px rgb(var(--c-ink) / 0.12);   /* 阴影慎用，扁平风格里通常不加 */',
    features: ['阴影'],
    Demo: () => (
      <Stage>
        <Playground label="模糊" min={0} max={24} initial={8}>
          {(blur) => (
            <div
              className="h-[62px] w-[132px] rounded-[6px] border-[1.5px] border-ink bg-surface/70"
              style={{ boxShadow: `4px 6px ${blur}px rgba(58, 55, 51, 0.18)` }}
            />
          )}
        </Playground>
      </Stage>
    ),
  },
  {
    id: 'inner-shadow',
    category: 'stroke',
    name: '内阴影',
    en: 'Inner Shadow',
    desc: '阴影画在内侧，做出凹陷、按下去的感觉。',
    code: 'box-shadow: inset 0 2px 4px rgb(var(--c-ink) / 0.15);',
    features: ['阴影'],
    Demo: () => (
      <Stage>
        <Playground label="模糊" min={0} max={16} initial={6}>
          {(blur) => (
            <div
              className="h-[62px] w-[132px] rounded-[6px] border-[1.5px] border-ink bg-warm-gray/40"
              style={{ boxShadow: `inset 0 3px ${blur}px rgba(58, 55, 51, 0.28)` }}
            />
          )}
        </Playground>
      </Stage>
    ),
  },
  {
    id: 'backdrop-blur',
    category: 'stroke',
    name: '背景模糊',
    en: 'Backdrop Blur',
    desc: '毛玻璃：模糊的是元素背后的内容，不是元素本身。',
    code: 'backdrop-filter: blur(8px);',
    features: ['阴影'],
    Demo: () => (
      <Stage>
        <Playground label="blur" min={0} max={10} initial={3}>
          {(blur) => (
            <div className="relative h-[68px] w-[200px] overflow-hidden rounded-[6px] border-[1.5px] border-ink bg-apricot">
              <div className="absolute inset-0 flex items-center justify-around text-[13px] text-ink/60">
                <span>后</span>
                <span>面</span>
                <span>的</span>
                <span>图</span>
              </div>
              <div
                className="absolute inset-y-0 left-12 w-24 border-[1.5px] border-ink bg-surface/40"
                style={{ backdropFilter: `blur(${blur}px)` }}
              />
            </div>
          )}
        </Playground>
      </Stage>
    ),
  },
  {
    id: 'divider',
    category: 'stroke',
    name: '分隔线',
    en: 'Divider',
    desc: '区块之间的细线，通常比正文浅一档。',
    code: 'border-bottom: 1px solid rgb(var(--c-warm-gray));   /* 用分隔线色 token */',
    features: ['边框', '多元素'],
    Demo: () => {
      const [show, setShow] = useState(true);

      return (
        <Stage>
          <div className="flex flex-col items-center gap-2">
            <div className="w-[200px] rounded-[4px] border-[1.5px] border-ink bg-surface/50">
              <div className="px-3 py-2 text-[10px]">区块一</div>
              <div className={cn('mx-3 border-t-[1.5px] border-warm-gray', !show && 'invisible')} />
              <div className="px-3 py-2 text-[10px]">区块二</div>
            </div>
            <Segmented
              value={show ? 'on' : 'off'}
              onChange={(v) => setShow(v === 'on')}
              options={[
                { value: 'on', label: '有分隔线' },
                { value: 'off', label: '无分隔线' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'multi-shadow',
    category: 'stroke',
    name: '多层阴影',
    en: 'Multiple Shadows',
    desc: '用逗号叠几层阴影：一层贴边、一层大范围散开，更接近真实悬浮。',
    code: 'box-shadow:\n  0 1px 2px rgb(var(--c-ink) / 0.08),\n  0 8px 24px rgb(var(--c-ink) / 0.10);',
    features: ['阴影'],
    Demo: () => {
      const [multi, setMulti] = useState(true);

      return (
        <Stage>
          <div className="flex flex-col items-center gap-2">
            <div
              className="h-[62px] w-[132px] rounded-[6px] border-[1.5px] border-ink bg-surface/70"
              style={{
                boxShadow: multi
                  ? '0 1px 2px rgba(58,55,51,0.12), 0 8px 24px rgba(58,55,51,0.16)'
                  : '0 8px 24px rgba(58,55,51,0.16)',
              }}
            />
            <Segmented
              value={multi ? 'multi' : 'single'}
              onChange={(v) => setMulti(v === 'multi')}
              options={[
                { value: 'single', label: '单层' },
                { value: 'multi', label: '多层' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'outline-vs-border',
    category: 'stroke',
    name: '轮廓 vs 边框',
    en: 'Outline vs Border',
    desc: 'outline 不占布局、不撑大元素；border 会把元素撑大。',
    code: 'outline: 2px solid rgb(var(--c-accent));\noutline-offset: 2px;   /* 不是 offset */',
    features: ['边框', '状态'],
    Demo: () => {
      const [mode, setMode] = useState<'border' | 'outline'>('outline');

      return (
        <Stage hint="切换后看外框有没有把元素撑大">
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-end gap-3">
              <div className="flex flex-col items-center gap-1">
                <div className="h-12 w-12 rounded-[4px] border-[1.5px] border-ink bg-mist-blue/30" />
                <span className="text-[9px] text-ink-soft">无</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <div
                  className={cn(
                    'h-12 w-12 rounded-[4px] bg-mint/30',
                    mode === 'border' && 'border-[2px] border-accent',
                    mode === 'outline' && 'outline outline-2 outline-offset-2 outline-accent',
                  )}
                />
                <span className="text-[9px] text-ink-soft">{mode}</span>
              </div>
            </div>
            <Segmented
              value={mode}
              onChange={setMode}
              options={[
                { value: 'border', label: '用 border' },
                { value: 'outline', label: '用 outline' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'radius-clip',
    category: 'stroke',
    name: '圆角裁剪',
    en: 'Radius Clipping',
    desc: '子元素要跟着父级圆角走，父级必须 overflow: hidden。',
    code: 'overflow: hidden;\nborder-radius: 12px;',
    features: ['边框', '图片'],
    Demo: () => {
      const [clip, setClip] = useState(true);

      return (
        <Stage hint="关掉裁剪，子元素会从圆角里探出来">
          <div className="flex flex-col items-center gap-2">
            <div
              className={cn(
                'h-[62px] w-[62px] rounded-[14px] border-[1.5px] border-ink',
                clip && 'overflow-hidden',
              )}
            >
              <div className="h-full w-full bg-mint/50" />
            </div>
            <Segmented
              value={clip ? 'on' : 'off'}
              onChange={(v) => setClip(v === 'on')}
              options={[
                { value: 'on', label: 'overflow-hidden' },
                { value: 'off', label: '不裁剪' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
];