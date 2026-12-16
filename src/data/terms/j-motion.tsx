import { useEffect, useState } from 'react';
import type { Term } from '@/types';
import { cn } from '@/lib/cn';
import { Playground, Segmented, Stage } from '@/components/sketch';

export const MOTION_TERMS: Term[] = [
  {
    id: 'transition',
    category: 'motion',
    name: '过渡',
    en: 'Transition',
    desc: '状态变化时中间那一段连续的过程，而不是瞬间跳变。',
    code: 'transition: background-color 200ms ease-out;',
    features: ['动效', '状态'],
    Demo: () => {
      const [on, setOn] = useState(true);

      return (
        <Stage hint="把鼠标移到右边按钮上，再切换开关对比">
          <div className="flex flex-col items-center gap-2">
            <button
              type="button"
              className={cn(
                'sketch bg-surface/60 px-3 py-1 text-[11px] leading-5 hover:bg-mist-blue/40',
                on && 'transition-colors duration-200 ease-out',
              )}
            >
              悬停我
            </button>
            <Segmented
              value={on ? 'on' : 'off'}
              onChange={(v) => setOn(v === 'on')}
              options={[
                { value: 'on', label: '有过渡 200ms' },
                { value: 'off', label: '无过渡' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'easing',
    category: 'motion',
    name: '缓动',
    en: 'Easing',
    desc: '运动的快慢曲线：起步慢、收尾快，或者反过来。',
    code: 'transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);',
    features: ['动效'],
    Demo: () => {
      const [mode, setMode] = useState<'linear' | 'ease-in' | 'ease-out' | 'ease-in-out'>('ease-out');

      return (
        <Stage replay hint="点「重播」再看一次">
          <div className="flex flex-col items-center gap-2">
            <div className="relative h-6 w-[164px] rounded-full border-[1.5px] border-dashed border-warm-gray">
              <div
                className="anim-slide-right absolute left-1 top-1 h-3.5 w-3.5 rounded-full border-[1.5px] border-ink bg-mist-blue"
                style={{ animationTimingFunction: mode }}
              />
            </div>
            <Segmented
              value={mode}
              onChange={setMode}
              options={[
                { value: 'linear', label: 'linear' },
                { value: 'ease-in', label: 'ease-in' },
                { value: 'ease-out', label: 'ease-out' },
                { value: 'ease-in-out', label: 'in-out' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'duration-delay',
    category: 'motion',
    name: '时长 / 延迟',
    en: 'Duration / Delay',
    desc: '动多久，以及等多久才开始动。',
    code: 'transition-duration: 200ms;\ntransition-delay: 100ms;',
    features: ['动效'],
    Demo: () => (
      <Stage replay>
        <Playground label="duration" min={100} max={1200} step={50} initial={400} unit="ms">
          {(ms) => (
            <div className="flex flex-col items-center gap-1.5">
              <div className="relative h-6 w-[164px] rounded-full border-[1.5px] border-dashed border-warm-gray">
                <div
                  className="anim-slide-right absolute left-1 top-1 h-3.5 w-3.5 rounded-full border-[1.5px] border-ink bg-mint"
                  style={{ animationDuration: `${ms}ms`, animationDelay: '150ms' }}
                />
              </div>
              <span className="text-[9px] text-ink-soft">先等 150ms，再走 {ms}ms</span>
            </div>
          )}
        </Playground>
      </Stage>
    ),
  },
  {
    id: 'enter-exit',
    category: 'motion',
    name: '进入 / 退场',
    en: 'Enter / Exit',
    desc: '元素出现和消失时的动画；消失比出现要快一点。',
    code: '@keyframes enter { from { opacity: 0; } }\n@keyframes exit  { to   { opacity: 0; } }',
    features: ['动效'],
    Demo: () => {
      const [show, setShow] = useState(true);

      return (
        <Stage hint="点按钮显示/隐藏">
          <div className="flex flex-col items-center gap-2">
            <div className="flex h-12 w-12 items-center justify-center">
              {show ? (
                <div className="anim-pop sketch h-10 w-10 bg-mint/40" />
              ) : (
                <div className="h-10 w-10 rounded-[4px] border-[1.5px] border-dashed border-warm-gray" />
              )}
            </div>
            <button
              type="button"
              onClick={() => setShow((v) => !v)}
              className="rounded-full border-[1.5px] border-ink px-2.5 text-[10px] leading-5"
            >
              {show ? '隐藏' : '显示'}
            </button>
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'fade-slide-scale',
    category: 'motion',
    name: '淡入 / 位移 / 缩放',
    en: 'Fade / Slide / Scale',
    desc: '三种最基础的动效，通常组合使用。',
    code: 'opacity: 0 → 1;\ntransform: translateY(8px) → 0;\ntransform: scale(0.96) → 1;',
    features: ['动效'],
    Demo: () => (
      <Stage replay>
        <div className="flex items-end gap-5">
          <div className="flex flex-col items-center gap-1">
            <div className="anim-fade-in h-10 w-10 rounded-[4px] border-[1.5px] border-ink bg-mist-blue/40" />
            <span className="text-[9px] text-ink-soft">fade</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="anim-rise h-10 w-10 rounded-[4px] border-[1.5px] border-ink bg-mint/50" />
            <span className="text-[9px] text-ink-soft">slide</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="anim-pop h-10 w-10 rounded-[4px] border-[1.5px] border-ink bg-apricot/60" />
            <span className="text-[9px] text-ink-soft">scale</span>
          </div>
        </div>
      </Stage>
    ),
  },
  {
    id: 'scroll-container',
    category: 'motion',
    name: '滚动容器',
    en: 'Scroll Container',
    desc: '内容超出时，真正在滚的那个元素；外面那层不滚。',
    code: 'overflow-y: auto;\nmax-height: 200px;',
    features: ['滚动'],
    Demo: () => (
      <Stage hint="在框里滚一下">
        <div className="w-[200px] overflow-hidden rounded-[4px] border-[1.5px] border-ink">
          <div className="h-[92px] overflow-y-auto p-1.5">
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="mb-1 rounded-[3px] border-[1.5px] border-dashed border-warm-gray px-2 py-1 text-[9px]"
              >
                内容 {i + 1}
              </div>
            ))}
          </div>
        </div>
      </Stage>
    ),
  },
  {
    id: 'scrollbar',
    category: 'motion',
    name: '滚动条',
    en: 'Scrollbar',
    desc: '滚动条是否显示、是否占据宽度；隐藏后内容会变宽。',
    code: 'scrollbar-width: none;\n/* 或 */\n::-webkit-scrollbar { width: 0; }',
    features: ['滚动'],
    Demo: () => {
      const [hide, setHide] = useState(false);

      return (
        <Stage hint="切换后看右边那条竖线还在不在">
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-end gap-3">
              {[0, 1].map((i) => (
                <div key={i} className="h-[68px] w-14 overflow-hidden rounded-[4px] border-[1.5px] border-ink">
                  <div
                    className={cn('h-full overflow-y-auto p-1')}
                    style={hide && i === 1 ? { scrollbarWidth: 'none' } : undefined}
                  >
                    <div className="h-10 rounded-[2px] bg-warm-gray/40" />
                    <div className="mt-1 h-10 rounded-[2px] bg-warm-gray/40" />
                  </div>
                </div>
              ))}
            </div>
            <Segmented
              value={hide ? 'hide' : 'show'}
              onChange={(v) => setHide(v === 'hide')}
              options={[
                { value: 'show', label: '显示' },
                { value: 'hide', label: '隐藏' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'scroll-snap',
    category: 'motion',
    name: '滚动吸附',
    en: 'Scroll Snap',
    desc: '滚动停止时自动对齐到最近的卡片，不会停在半张卡上。',
    code: 'scroll-snap-type: x mandatory;\n.scroll-item { scroll-snap-align: start; }',
    features: ['滚动', '多元素'],
    Demo: () => (
      <Stage hint="横向滚一下，松手会自动对齐">
        <div className="w-[220px]">
          <div className="flex snap-x snap-mandatory gap-2 overflow-x-auto rounded-[4px] border-[1.5px] border-dashed border-warm-gray p-2">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="flex h-12 w-16 shrink-0 snap-start items-center justify-center rounded-[3px] border-[1.5px] border-ink bg-mist-blue/30 text-[9px]"
              >
                卡 {i + 1}
              </div>
            ))}
          </div>
          <div className="mt-1 text-center text-[9px] text-ink-soft">一次一张</div>
        </div>
      </Stage>
    ),
  },
  {
    id: 'infinite-scroll',
    category: 'motion',
    name: '无限滚动',
    en: 'Infinite Scroll',
    desc: '快到底时自动加载下一页；要有加载中和「没有更多了」。',
    code: 'new IntersectionObserver(\n  ([e]) => e.isIntersecting && loadMore()\n);',
    features: ['滚动', '状态'],
    Demo: () => {
      const [items, setItems] = useState([1, 2, 3]);
      const [loading, setLoading] = useState(false);

      useEffect(() => {
        if (!loading) return;
        const timer = setTimeout(() => {
          setItems((prev) => [...prev, prev.length + 1]);
          setLoading(false);
        }, 700);
        return () => clearTimeout(timer);
      }, [loading]);

      return (
        <Stage hint="往下滚到底会自动追加">
          <div className="h-[104px] w-[200px] overflow-y-auto rounded-[4px] border-[1.5px] border-dashed border-warm-gray p-1.5">
            {items.map((i) => (
              <div key={i} className="mb-1 rounded-[3px] border-[1.5px] border-dashed border-warm-gray px-2 py-1 text-[9px]">
                数据 {i}
              </div>
            ))}
            <div
              className="flex items-center justify-center gap-1 py-1 text-[9px] text-accent"
              onMouseEnter={() => !loading && setLoading(true)}
            >
              {loading ? (
                <>
                  <span className="h-3 w-3 animate-spin rounded-full border-[1.5px] border-accent border-t-transparent" />
                  加载中
                </>
              ) : (
                '滚到这里加载更多'
              )}
            </div>
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'animation-vs-transition',
    category: 'motion',
    name: '动画 vs 过渡',
    en: 'Animation vs Transition',
    desc: 'transition 要状态变化才触发；animation 可以自己循环播。',
    code: 'transition: background-color 200ms;   /* 需要状态变化 */\nanimation: spin 1s linear infinite;        /* 自动播放 */',
    features: ['动效'],
    Demo: () => (
      <Stage hint="左边要 hover，右边自己在转">
        <div className="flex items-end gap-6">
          <div className="flex flex-col items-center gap-1">
            <div className="h-10 w-10 rounded-[4px] border-[1.5px] border-ink bg-mist-blue/30 transition-transform duration-200 hover:rotate-12" />
            <span className="text-[9px] text-ink-soft">transition</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="h-10 w-10 animate-spin rounded-full border-[1.5px] border-ink border-t-transparent" />
            <span className="text-[9px] text-ink-soft">animation</span>
          </div>
        </div>
      </Stage>
    ),
  },
  {
    id: 'reduced-motion',
    category: 'motion',
    name: '减少动效',
    en: 'prefers-reduced-motion',
    desc: '系统开了「减少动态效果」时，要关掉非必要动画。',
    code: '@media (prefers-reduced-motion: reduce) {\n  * { animation: none; transition: none; }\n}',
    features: ['动效'],
    Demo: () => {
      const [reduce, setReduce] = useState(false);

      return (
        <Stage replay hint="切换后点「重播」对比">
          <div className="flex flex-col items-center gap-2">
            <div className="relative h-6 w-[164px] rounded-full border-[1.5px] border-dashed border-warm-gray">
              <div
                className={cn(
                  'absolute left-1 top-1 h-3.5 w-3.5 rounded-full border-[1.5px] border-ink bg-lotus',
                  !reduce && 'anim-slide-right',
                )}
              />
            </div>
            <Segmented
              value={reduce ? 'reduce' : 'full'}
              onChange={(v) => setReduce(v === 'reduce')}
              options={[
                { value: 'full', label: '常规动效' },
                { value: 'reduce', label: '减少动效' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'scroll-through',
    category: 'motion',
    name: '滚动穿透',
    en: 'Scroll Chaining',
    desc: '弹层滚到底后，背景页面跟着滚；overscroll-behavior 可以拦住。',
    code: 'overscroll-behavior: contain;',
    features: ['滚动', '浮层'],
    Demo: () => {
      const [contain, setContain] = useState(false);

      return (
        <Stage hint="在右边框里往下滚，看左边会不会跟着动">
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-end gap-3">
              <div className="h-[68px] w-14 overflow-y-auto rounded-[4px] border-[1.5px] border-dashed border-warm-gray p-1">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="mb-1 h-6 rounded-[2px] bg-warm-gray/40" />
                ))}
              </div>
              <div className="h-[68px] w-14 overflow-y-auto rounded-[4px] border-[1.5px] border-ink p-1">
                <div className="h-[120px]" style={{ overscrollBehavior: contain ? 'contain' : 'auto' }}>
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} className="mb-1 h-6 rounded-[2px] bg-mist-blue/40" />
                  ))}
                </div>
              </div>
            </div>
            <Segmented
              value={contain ? 'contain' : 'auto'}
              onChange={(v) => setContain(v === 'contain')}
              options={[
                { value: 'auto', label: '会穿透' },
                { value: 'contain', label: 'contain 拦住' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
];