import { useState } from 'react';
import type { Term } from '@/types';
import { cn } from '@/lib/cn';
import { Arrow, Measure, Playground, Segmented, Sketch, Stage } from '@/components/sketch';

export const CANVAS_TERMS: Term[] = [
  {
    id: 'artboard',
    category: 'canvas',
    name: '画板',
    en: 'Artboard / Frame',
    desc: '设计稿上一屏的范围，对应一个页面或一个容器。',
    code: 'width: 1440px;\nheight: 900px;',
    features: ['容器', '尺寸'],
    Demo: () => (
      <Stage>
        <div className="flex flex-col items-center gap-1">
          <Measure value="1440" className="w-[196px]" />
          <div className="flex items-center gap-1">
            <Measure dir="v" value="900" className="h-[88px]" />
            <div className="relative h-[88px] w-[196px] rounded-[4px] border-[1.5px] border-ink bg-surface/50">
              <div className="absolute left-3 top-3 rounded-[2px] border-[1.5px] border-dashed border-warm-gray px-1 text-[9px] leading-4 text-ink-soft">
                内容区
              </div>
              <div className="absolute inset-x-3 bottom-3 h-6 rounded-[2px] bg-mist-blue/30" />
            </div>
          </div>
        </div>
      </Stage>
    ),
  },
  {
    id: 'layer',
    category: 'canvas',
    name: '图层',
    en: 'Layer',
    desc: '设计稿里每一个可见元素都是一个图层，右侧面板里一层一条。',
    code: '// 一个元素 = 一个图层\n<div class="sketch">内容</div>',
    features: ['容器'],
    Demo: () => {
      const [active, setActive] = useState(2);
      const layers = ['背景', '卡片', '文字'];

      return (
        <Stage hint="点右侧图层，画布上对应那一块会高亮">
          <div className="flex items-center gap-4">
            <div className="relative h-[86px] w-[124px]">
              {layers.map((name, i) => (
                <div
                  key={name}
                  className={cn(
                    'absolute h-[44px] w-[84px] rounded-[3px] border-[1.5px]',
                    active === i ? 'border-accent bg-lotus/30' : 'border-ink bg-mist-blue/25',
                  )}
                  style={{ left: i * 13, top: i * 13 }}
                />
              ))}
            </div>
            <div className="w-[92px] space-y-0.5">
              {layers.map((name, i) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setActive(i)}
                  className={cn(
                    'flex w-full items-center gap-1 rounded-[3px] border-[1.5px] px-1 py-[1px] text-left text-[9px] leading-4',
                    active === i
                      ? 'border-accent bg-lotus/20 text-accent'
                      : 'border-transparent text-ink-soft hover:border-warm-gray',
                  )}
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full border border-current" />
                  {name}
                </button>
              ))}
            </div>
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'group',
    category: 'canvas',
    name: '编组',
    en: 'Group',
    desc: '只把图层打包在一起方便管理，本身不产生任何布局关系。',
    code: '<!-- 无样式包裹，仅逻辑分组 -->\n<div>\n  <div class="sketch">A</div>\n  <div class="sketch">B</div>\n</div>',
    features: ['容器'],
    Demo: () => (
      <Stage hint="编组只改图层面板结构，画布上的位置一点不变">
        <div className="flex items-center gap-5">
          <div className="relative rounded-[6px] border-[1.5px] border-dashed border-ink-soft p-2.5">
            <span className="absolute -top-[7px] left-2 bg-paper px-1 text-[9px] leading-3 text-ink-soft">编组</span>
            <div className="flex gap-2">
              <Sketch tone="mist" className="h-9 w-9" />
              <Sketch tone="mint" className="h-9 w-9" />
              <Sketch tone="lotus" className="h-9 w-9" />
            </div>
          </div>
          <div className="w-[96px] text-[9px] leading-4 text-ink-soft">
            <div className="flex items-center gap-1 text-ink">
              <span className="text-[8px]">▾</span> 编组
            </div>
            <div className="ml-2 flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full border border-current" />
              图层 A
            </div>
            <div className="ml-2 flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full border border-current" />
              图层 B
            </div>
            <div className="ml-2 flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full border border-current" />
              图层 C
            </div>
          </div>
        </div>
      </Stage>
    ),
  },
  {
    id: 'component-instance',
    category: 'canvas',
    name: '组件 / 实例',
    en: 'Component / Instance',
    desc: '可复用控件；改主组件，所有实例一起变。',
    code: '<Button />\n<Button />\n<Button />',
    features: ['容器'],
    Demo: () => {
      const [primary, setPrimary] = useState(false);

      return (
        <Stage hint="点「改主组件」，三个实例会一起变">
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-2">
              <div className="flex flex-col items-center gap-0.5">
                <div
                  className={cn(
                    'sketch px-2.5 py-1 text-[10px] leading-4',
                    primary ? 'bg-mist-blue/60' : 'bg-apricot/50',
                  )}
                >
                  组件
                </div>
                <span className="text-[9px] text-ink-soft">主组件</span>
              </div>
              <Arrow />
              <div className="flex gap-1.5">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className={cn(
                      'sketch px-2.5 py-1 text-[10px] leading-4',
                      primary ? 'bg-mist-blue/60' : 'bg-apricot/50',
                    )}
                  >
                    实例
                  </div>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setPrimary((v) => !v)}
              className="rounded-full border-[1.5px] border-ink px-2.5 text-[10px] leading-5 transition-colors hover:bg-mist-blue/30"
            >
              {primary ? '改回默认' : '改主组件'}
            </button>
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'variant',
    category: 'canvas',
    name: '变体',
    en: 'Variant',
    desc: '同一组件的不同形态（尺寸、状态、类型），用属性区分。',
    code: '<Button variant="primary" />\n<Button variant="ghost" />\n<Button size="sm" />',
    features: ['容器'],
    Demo: () => {
      const [variant, setVariant] = useState<'default' | 'primary' | 'small'>('default');

      return (
        <Stage hint="切换变体，同一个组件换一副样子">
          <div className="flex flex-col items-center gap-3">
            <div
              className={cn(
                'sketch text-[11px] leading-5',
                variant === 'primary' && 'bg-mist-blue/60 px-4 py-1',
                variant === 'default' && 'bg-surface/60 px-4 py-1',
                variant === 'small' && 'bg-surface/60 px-2 py-0 text-[9px]',
              )}
            >
              按钮
            </div>
            <Segmented
              value={variant}
              onChange={setVariant}
              options={[
                { value: 'default', label: '默认' },
                { value: 'primary', label: '主按钮' },
                { value: 'small', label: '小尺寸' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'auto-layout',
    category: 'canvas',
    name: '自动布局',
    en: 'Auto Layout',
    desc: '让元素按规则自动排列，对应 CSS 的 flex；方向和间距都能调。',
    code: 'display: flex;\nflex-direction: column;\ngap: 8px;',
    features: ['布局', '多元素'],
    Demo: () => {
      const [dir, setDir] = useState<'col' | 'row'>('col');

      return (
        <Stage>
          <div className="flex w-full flex-col items-center gap-2">
            <Segmented
              value={dir}
              onChange={setDir}
              options={[
                { value: 'col', label: '纵向' },
                { value: 'row', label: '横向' },
              ]}
            />
            <Playground label="gap" min={0} max={24} initial={8}>
              {(gap) => (
                <div className={cn('flex', dir === 'col' ? 'flex-col' : 'flex-row')} style={{ gap }}>
                  <Sketch tone="mist" className={dir === 'col' ? 'h-6 w-[104px]' : 'h-10 w-14'} />
                  <Sketch tone="mint" className={dir === 'col' ? 'h-6 w-[104px]' : 'h-10 w-14'} />
                  <Sketch tone="apricot" className={dir === 'col' ? 'h-6 w-[104px]' : 'h-10 w-14'} />
                </div>
              )}
            </Playground>
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'constraint',
    category: 'canvas',
    name: '约束',
    en: 'Constraint',
    desc: '元素相对画板边缘的固定关系：钉左边、钉右边，还是居中。',
    code: 'position: absolute;\nleft: 0;\nright: 0;',
    features: ['布局'],
    Demo: () => {
      const [mode, setMode] = useState<'left' | 'center' | 'right'>('left');

      return (
        <Stage hint="切换约束，看色块贴着哪条边">
          <div className="flex flex-col items-center gap-2">
            <div className="relative h-[84px] w-[220px] rounded-[6px] border-[1.5px] border-dashed border-warm-gray">
              <div
                className={cn(
                  'absolute top-1/2 h-8 -translate-y-1/2 rounded-[4px] border-[1.5px] border-ink bg-mint/40',
                  mode === 'left' && 'left-3 w-[88px]',
                  mode === 'center' && 'left-1/2 w-[88px] -translate-x-1/2',
                  mode === 'right' && 'right-3 w-[88px]',
                )}
              />
              {mode !== 'right' ? (
                <div className="absolute left-3 top-1/2 h-px w-2.5 -translate-y-1/2 bg-accent" />
              ) : null}
              {mode !== 'left' ? (
                <div className="absolute right-3 top-1/2 h-px w-2.5 -translate-y-1/2 bg-accent" />
              ) : null}
            </div>
            <Segmented
              value={mode}
              onChange={setMode}
              options={[
                { value: 'left', label: '钉左' },
                { value: 'center', label: '居中' },
                { value: 'right', label: '钉右' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'layer-order',
    category: 'canvas',
    name: '图层顺序',
    en: 'Layer Order',
    desc: '没有 z-index 时，谁后写进 DOM 谁盖住谁；改遮挡关系先改顺序。',
    code: '<!-- 后面的元素画在上面，与 z-index 无关 -->\n<div>底层</div>\n<div>上层</div>',
    features: ['容器', '布局'],
    Demo: () => {
      const [order, setOrder] = useState([0, 1, 2]);
      const tones = ['bg-mist-blue/40', 'bg-mint/40', 'bg-apricot/40'];

      const raise = (id: number) => setOrder((previous) => [...previous.filter((x) => x !== id), id]);

      return (
        <Stage hint="点任意一块，它会被挪到 DOM 最后，也就是画在最上层">
          <div className="relative h-[92px] w-[150px]">
            {order.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => raise(id)}
                className={cn(
                  'absolute h-[52px] w-[92px] rounded-[3px] border-[1.5px] border-ink text-[9px] text-ink-soft',
                  tones[id],
                )}
                style={{ left: id * 22, top: id * 16 }}
              >
                图层 {id + 1}
              </button>
            ))}
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'z-index',
    category: 'canvas',
    name: '层级',
    en: 'Z-index',
    desc: '给已定位元素显式指定上下关系；只在同一个层叠上下文里比大小。',
    code: 'position: relative;\nz-index: 10;',
    features: ['容器', '布局'],
    Demo: () => {
      const [raised, setRaised] = useState(false);

      return (
        <Stage hint="DOM 顺序不变，只改 z-index，看谁盖住谁">
          <div className="flex flex-col items-center gap-2">
            <div className="relative h-[92px] w-[150px]">
              <div
                className={cn(
                  'absolute left-0 top-2 h-[52px] w-[92px] rounded-[3px] border-[1.5px] border-ink bg-mist-blue/50 text-[9px] text-ink-soft transition-colors',
                  raised ? 'z-20' : 'z-0',
                )}
              >
                图层 A（先写）
              </div>
              <div className="absolute left-[46px] top-[30px] h-[52px] w-[92px] rounded-[3px] border-[1.5px] border-ink bg-apricot/50 text-[9px] text-ink-soft">
                图层 B（后写）
              </div>
            </div>
            <button
              type="button"
              onClick={() => setRaised((value) => !value)}
              className="rounded-full border-[1.5px] border-ink px-2.5 text-[10px] leading-5"
            >
              {raised ? 'A：z-index 20' : '抬高层级'}
            </button>
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'hidden',
    category: 'canvas',
    name: '显示 / 隐藏',
    en: 'Visibility / Display',
    desc: '隐藏仍占位（visibility），删除不占位（display:none）；设计工具里的「锁定」在 CSS 里没有对应物。',
    code: 'visibility: hidden;  /* 占位 */\ndisplay: none;       /* 不占位 */',
    features: ['状态'],
    Demo: () => {
      const [mode, setMode] = useState<'show' | 'hidden' | 'none'>('show');

      return (
        <Stage hint="切换处理方式，注意后面那块有没有跟着挪位">
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-2">
              <Sketch tone="mist" className="h-10 w-14" />
              <div
                className={cn(
                  'h-10 w-14 rounded-[4px] border-[1.5px] border-dashed border-warm-gray',
                  mode === 'hidden' && 'invisible',
                  mode === 'none' && 'hidden',
                )}
              />
              <Sketch tone="mint" className="h-10 w-14" />
            </div>
            <Segmented
              value={mode}
              onChange={setMode}
              options={[
                { value: 'show', label: '显示' },
                { value: 'hidden', label: '隐藏·占位' },
                { value: 'none', label: '删除·不占位' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
];