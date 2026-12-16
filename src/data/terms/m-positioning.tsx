import { useEffect, useRef, useState } from 'react';
import type { Term } from '@/types';
import { cn } from '@/lib/cn';
import { Segmented, Stage } from '@/components/sketch';

const PAGE_ROWS = [0, 1, 2, 3, 4, 5, 6, 7];

export const POSITIONING_TERMS: Term[] = [
  {
    id: 'absolute',
    category: 'positioning',
    name: '绝对定位',
    en: 'Absolute',
    desc: '相对最近的「已定位祖先」摆放，脱离文档流，不占位置。',
    code: 'position: relative;   /* 父级先定位 */\n.child { position: absolute; inset: 0; }',
    features: ['布局'],
    Demo: () => {
      const [pos, setPos] = useState({ x: 52, y: 30 });

      return (
        <Stage hint="在框里点一下，方块会挪过去">
          <div className="flex flex-col items-center gap-2">
            <div
              className="relative h-[92px] w-[184px] rounded-[4px] border-[1.5px] border-dashed border-warm-gray"
              onClick={(event) => {
                const rect = event.currentTarget.getBoundingClientRect();
                setPos({
                  x: Math.min(Math.max(event.clientX - rect.left - 12, 2), rect.width - 28),
                  y: Math.min(Math.max(event.clientY - rect.top - 12, 2), rect.height - 28),
                });
              }}
            >
              <div
                className="absolute h-6 w-6 rounded-[3px] border-[1.5px] border-ink bg-mist-blue/50 transition-all duration-150"
                style={{ left: pos.x, top: pos.y }}
              />
            </div>
            <span className="font-mono text-[9px] text-ink-soft">
              left {Math.round(pos.x)} · top {Math.round(pos.y)}
            </span>
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'fixed',
    category: 'positioning',
    name: '固定定位',
    en: 'Fixed',
    desc: '相对视口固定，滚动时不动；有 transform 祖先时会变成相对它。',
    code: 'position: fixed;\nbottom: 0; right: 0;',
    features: ['布局'],
    Demo: () => {
      const [scrolled, setScrolled] = useState(0);

      return (
        <Stage hint="在框里滚动，注意底部那条不动">
          <div className="flex flex-col items-center gap-2">
            <div className="relative h-[100px] w-[184px] overflow-hidden rounded-[4px] border-[1.5px] border-ink">
              <div
                className="h-full overflow-y-auto p-1.5"
                onScroll={(event) => setScrolled(event.currentTarget.scrollTop)}
              >
                {PAGE_ROWS.map((i) => (
                  <div
                    key={i}
                    className="mb-1 h-7 rounded-[3px] border-[1.5px] border-dashed border-warm-gray px-2 text-[9px] leading-[26px]"
                  >
                    内容 {i + 1}
                  </div>
                ))}
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 border-t-[1.5px] border-ink bg-mint/50 py-0.5 text-center text-[9px]">
                固定条
              </div>
            </div>
            <span className="text-[9px] text-ink-soft">已滚动 {Math.round(scrolled)}px，固定条没动</span>
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'sticky',
    category: 'positioning',
    name: '粘性定位',
    en: 'Sticky',
    desc: '滚动到阈值前是普通流，之后粘在容器顶部；必须有滚动祖先。',
    code: 'position: sticky;\ntop: 0;',
    features: ['布局', '滚动'],
    Demo: () => (
      <Stage hint="往下滚，标题会粘在顶部">
        <div className="h-[112px] w-[184px] overflow-y-auto rounded-[4px] border-[1.5px] border-ink">
          <div className="sticky top-0 z-10 border-b-[1.5px] border-ink bg-mist-blue/60 px-2 py-1 text-[10px]">
            粘性标题
          </div>
          {PAGE_ROWS.map((i) => (
            <div
              key={i}
              className="border-b-[1.5px] border-dashed border-warm-gray px-2 py-1.5 text-[9px]"
            >
              内容 {i + 1}
            </div>
          ))}
        </div>
      </Stage>
    ),
  },
  {
    id: 'stacking-context',
    category: 'positioning',
    name: '层叠上下文',
    en: 'Stacking Context',
    desc: 'z-index 只在同一层叠上下文里比较；父级被压住，子级再高也没用。',
    code: 'position: relative;\nz-index: 10;',
    features: ['布局'],
    Demo: () => {
      const [raised, setRaised] = useState(false);

      return (
        <Stage hint="点「抬高层级」，看方块能不能盖住右边那块">
          <div className="flex flex-col items-center gap-2">
            <div className="relative h-[88px] w-[184px] rounded-[4px] border-[1.5px] border-dashed border-warm-gray">
              <div
                className={cn(
                  'absolute left-2 top-2 h-14 w-14 rounded-[4px] border-[1.5px] border-ink bg-mist-blue/50 transition-all',
                  raised ? 'z-20' : 'z-0',
                )}
              />
              <div className="absolute bottom-2 right-2 h-14 w-14 rounded-[4px] border-[1.5px] border-ink bg-apricot/50" />
            </div>
            <button
              type="button"
              onClick={() => setRaised((v) => !v)}
              className="rounded-full border-[1.5px] border-ink px-2.5 text-[10px] leading-5"
            >
              {raised ? 'z-index 20' : '抬高层级'}
            </button>
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'overflow',
    category: 'positioning',
    name: '溢出裁剪',
    en: 'Overflow',
    desc: '内容超出容器时怎么处理：露出、裁掉、还是出现滚动条。',
    code: 'overflow: hidden;   /* 裁掉 */\noverflow: auto;    /* 超出才出滚动条 */',
    features: ['布局', '滚动'],
    Demo: () => {
      const [mode, setMode] = useState<'visible' | 'hidden' | 'auto'>('hidden');

      return (
        <Stage hint="切换后看超出的那截还在不在">
          <div className="flex flex-col items-center gap-2">
            <div className="flex h-[80px] w-[120px] items-center justify-center rounded-[4px] border-[1.5px] border-ink bg-warm-gray/20">
              <div
                className="h-[80px] w-[180px] shrink-0 rounded-[4px] border-[1.5px] border-dashed border-accent bg-lotus/25"
                style={{ overflow: mode === 'visible' ? 'visible' : mode === 'auto' ? 'auto' : 'hidden' }}
              >
                <div className="p-2 text-[9px] leading-4 text-accent">这行文字在框外面</div>
              </div>
            </div>
            <Segmented
              value={mode}
              onChange={setMode}
              options={[
                { value: 'visible', label: 'visible 露出' },
                { value: 'hidden', label: 'hidden 裁掉' },
                { value: 'auto', label: 'auto 滚动' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'overlay-mask',
    category: 'positioning',
    name: '遮罩',
    en: 'Overlay / Mask',
    desc: '弹层背后压暗的那层，点它可以关闭；要盖住整屏。',
    code: 'background: rgb(var(--c-ink) / 0.45);\nposition: fixed;\ninset: 0;   /* 深灰半透明，不加描边 */',
    features: ['浮层'],
    Demo: () => {
      const [mode, setMode] = useState<'none' | 'soft' | 'full'>('soft');
      const mask = mode === 'none' ? 'bg-transparent' : mode === 'soft' ? 'bg-ink/30' : 'bg-ink/60';

      return (
        <Stage hint="切换遮罩深浅，看底层还看不看得清">
          <div className="flex flex-col items-center gap-2">
            <div className="relative h-[92px] w-[184px] overflow-hidden rounded-[4px] border-[1.5px] border-ink">
              <div className="space-y-1.5 p-2">
                <div className="h-2.5 w-3/4 rounded-[2px] bg-warm-gray/60" />
                <div className="h-2.5 w-full rounded-[2px] bg-warm-gray/60" />
                <div className="h-2.5 w-1/2 rounded-[2px] bg-warm-gray/60" />
              </div>
              <div className={cn('absolute inset-0 transition-colors', mask)} />
              <div className="anim-pop absolute inset-x-6 top-1/2 -translate-y-1/2 rounded-[4px] border-[1.5px] border-ink bg-paper px-2 py-1.5 text-center text-[9px]">
                弹层
              </div>
            </div>
            <Segmented
              value={mode}
              onChange={setMode}
              options={[
                { value: 'none', label: '无遮罩' },
                { value: 'soft', label: '半透明' },
                { value: 'full', label: '压暗' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'scroll-lock',
    category: 'positioning',
    name: '滚动锁定',
    en: 'Scroll Lock',
    desc: '弹层打开时锁住背景滚动；关掉要恢复原位置，不能跳。',
    code: 'const gap = window.innerWidth - document.documentElement.clientWidth;\n/* 滚动条消失会让视口变宽，先补 padding 再锁 */\ndocument.body.style.paddingRight = `${gap}px`;\ndocument.body.style.overflow = "hidden";\n/* 关闭时还原 padding 和 overflow */',
    features: ['浮层', '滚动'],
    Demo: () => {
      const [locked, setLocked] = useState(false);

      return (
        <Stage hint="打开弹层再滚背景，看锁没锁住">
          <div className="flex flex-col items-center gap-2">
            <div className="relative h-[92px] w-[184px] overflow-hidden rounded-[4px] border-[1.5px] border-ink">
              <div
                className={cn('h-full p-1.5', locked ? 'overflow-hidden' : 'overflow-y-auto')}
              >
                {PAGE_ROWS.map((i) => (
                  <div
                    key={i}
                    className="mb-1 h-6 rounded-[3px] border-[1.5px] border-dashed border-warm-gray px-2 text-[9px] leading-[22px]"
                  >
                    背景 {i + 1}
                  </div>
                ))}
              </div>
              {locked ? (
                <>
                  <div className="absolute inset-0 bg-ink/30" />
                  <div className="anim-pop absolute inset-x-8 top-1/2 -translate-y-1/2 rounded-[4px] border-[1.5px] border-ink bg-paper py-2 text-center text-[9px]">
                    弹层打开
                  </div>
                </>
              ) : null}
            </div>
            <Segmented
              value={locked ? 'lock' : 'free'}
              onChange={(v) => setLocked(v === 'lock')}
              options={[
                { value: 'free', label: '未锁定' },
                { value: 'lock', label: '弹层打开' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'back-to-top',
    category: 'positioning',
    name: '回到顶部',
    en: 'Back to Top',
    desc: '滚过一屏后出现的浮动按钮，点击平滑滚回顶部。',
    code: 'window.scrollTo({ top: 0, behavior: "smooth" });',
    features: ['浮层', '滚动'],
    Demo: () => {
      const ref = useRef<HTMLDivElement>(null);
      const [show, setShow] = useState(false);

      useEffect(() => {
        const node = ref.current;
        if (!node) return;
        node.scrollTop = 90;
      }, []);

      return (
        <Stage hint="往下滚，右下角会出现按钮">
          <div className="relative h-[104px] w-[184px] overflow-hidden rounded-[4px] border-[1.5px] border-ink">
            <div
              ref={ref}
              className="h-full overflow-y-auto p-1.5"
              onScroll={(event) => setShow(event.currentTarget.scrollTop > 40)}
            >
              {PAGE_ROWS.map((i) => (
                <div
                  key={i}
                  className="mb-1 h-7 rounded-[3px] border-[1.5px] border-dashed border-warm-gray px-2 text-[9px] leading-[26px]"
                >
                  内容 {i + 1}
                </div>
              ))}
            </div>
            {show ? (
              <button
                type="button"
                onClick={() => ref.current?.scrollTo({ top: 0, behavior: 'smooth' })}
                className="anim-pop absolute bottom-1.5 right-1.5 flex h-6 w-6 items-center justify-center rounded-full border-[1.5px] border-ink bg-paper text-[9px]"
                aria-label="回到顶部"
              >
                ↑
              </button>
            ) : null}
          </div>
        </Stage>
      );
    },
  },
];