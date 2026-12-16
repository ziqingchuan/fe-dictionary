import { useEffect, useRef, useState } from 'react';
import type { Term } from '@/types';
import { cn } from '@/lib/cn';
import { Playground, Segmented, Stage } from '@/components/sketch';

/** 一张内置的测试图：左半薄荷绿、右半雾蓝、右下角一个浅杏圆，用来观察裁剪 */
const PHOTO = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#A9C0D6"/><rect width="60" height="80" fill="#B4D2C2"/><circle cx="92" cy="42" r="17" fill="#F3D9BE"/></svg>',
)}`;

export const ICON_TERMS: Term[] = [
  {
    id: 'icon-type',
    category: 'icon',
    name: '图标类型',
    en: 'Outline / Filled / Duotone',
    desc: '线性、面性、双色三种画法；同一套图标里不要混用。',
    code: '<svg fill="none" stroke="currentColor" stroke-width="1.5">\n  <circle cx="8" cy="8" r="6" />\n</svg>',
    features: ['图标'],
    Demo: () => (
      <Stage>
        <div className="flex items-end gap-6">
          <div className="flex flex-col items-center gap-1">
            <svg viewBox="0 0 16 16" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={1.5}>
              <circle cx="8" cy="8" r="6" />
            </svg>
            <span className="text-[9px] text-ink-soft">线性</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <svg viewBox="0 0 16 16" className="h-7 w-7" fill="currentColor">
              <circle cx="8" cy="8" r="6" />
            </svg>
            <span className="text-[9px] text-ink-soft">面性</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <svg viewBox="0 0 16 16" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={1.5}>
              <circle cx="8" cy="8" r="6" fill="rgb(var(--c-mist-blue))" />
            </svg>
            <span className="text-[9px] text-ink-soft">双色</span>
          </div>
        </div>
      </Stage>
    ),
  },
  {
    id: 'optical-alignment',
    category: 'icon',
    name: '视觉对齐',
    en: 'Optical Alignment',
    desc: '看起来居中，而不是数学上居中；图标常要往下挪 1px。',
    code: 'position: relative;\ntop: 1px;',
    features: ['图标', '文字'],
    Demo: () => {
      const [fix, setFix] = useState(false);

      return (
        <Stage hint="切换后看圆点跟文字是不是一条线">
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-1.5 rounded-[3px] border-[1.5px] border-dashed border-warm-gray px-2 py-1 text-[11px]">
              <span
                className={cn(
                  'inline-block h-4 w-4 rounded-full border-[1.5px] border-ink',
                  fix && 'relative top-[1px]',
                )}
              />
              <span>视觉对齐</span>
            </div>
            <Segmented
              value={fix ? 'fix' : 'raw'}
              onChange={(v) => setFix(v === 'fix')}
              options={[
                { value: 'raw', label: '未修正' },
                { value: 'fix', label: 'top: 1px' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'icon-text-gap',
    category: 'icon',
    name: '图标与文字间距',
    en: 'Icon-Text Gap',
    desc: '图标和标签之间的距离，一般 4px 就够。',
    code: 'display: flex;\nalign-items: center;\ngap: 4px;',
    features: ['图标', '文字', '尺寸'],
    Demo: () => (
      <Stage>
        <Playground label="gap" min={0} max={20} initial={4}>
          {(gap) => (
            <div className="flex items-center rounded-[3px] border-[1.5px] border-dashed border-warm-gray px-2 py-1" style={{ gap }}>
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.5}>
                <circle cx="8" cy="8" r="6" />
              </svg>
              <span className="text-[11px]">间距 {gap}</span>
            </div>
          )}
        </Playground>
      </Stage>
    ),
  },
  {
    id: 'object-fit',
    category: 'icon',
    name: '图片裁切模式',
    en: 'Object-fit',
    desc: 'cover 裁剪填满、contain 完整显示、fill 拉伸变形；图片容器通常还要 overflow: hidden。',
    code: 'object-fit: cover;   /* 裁剪填满 */\nobject-fit: contain;  /* 完整显示 */',
    features: ['图片'],
    Demo: () => {
      const [mode, setMode] = useState<'cover' | 'contain' | 'fill'>('cover');

      return (
        <Stage hint="注意图片有没有被裁掉、有没有变形">
          <div className="flex flex-col items-center gap-2">
            <div className="h-14 w-[132px] overflow-hidden rounded-[4px] border-[1.5px] border-ink bg-warm-gray/30">
              <img src={PHOTO} alt="" className="h-full w-full" style={{ objectFit: mode }} />
            </div>
            <Segmented
              value={mode}
              onChange={setMode}
              options={[
                { value: 'cover', label: 'cover' },
                { value: 'contain', label: 'contain' },
                { value: 'fill', label: 'fill' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'crop-focus',
    category: 'icon',
    name: '裁剪与焦点',
    en: 'Crop / Focus',
    desc: '同一张图裁哪一块，由焦点位置（object-position）决定。',
    code: 'object-fit: cover;\nobject-position: center top;',
    features: ['图片'],
    Demo: () => {
      const [pos, setPos] = useState<'top' | 'center' | 'bottom'>('center');

      return (
        <Stage hint="切换焦点，看保留的是图的哪一段">
          <div className="flex flex-col items-center gap-2">
            <div className="h-14 w-[132px] overflow-hidden rounded-[4px] border-[1.5px] border-ink bg-warm-gray/30">
              <img
                src={PHOTO}
                alt=""
                className="h-full w-full"
                style={{ objectFit: 'cover', objectPosition: `center ${pos}` }}
              />
            </div>
            <Segmented
              value={pos}
              onChange={setPos}
              options={[
                { value: 'top', label: 'center top' },
                { value: 'center', label: 'center' },
                { value: 'bottom', label: 'center bottom' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'aspect-ratio',
    category: 'icon',
    name: '宽高比',
    en: 'Aspect Ratio',
    desc: '图片或视频固定的宽高比例，宽度变了高度跟着变。',
    code: 'aspect-ratio: 16 / 9;',
    features: ['图片', '尺寸'],
    Demo: () => {
      const [ratio, setRatio] = useState<'1 / 1' | '16 / 9' | '3 / 4'>('16 / 9');
      const width = ratio === '1 / 1' ? 84 : ratio === '16 / 9' ? 132 : 66;

      return (
        <Stage>
          <div className="flex flex-col items-center gap-2">
            <div
              className="rounded-[4px] border-[1.5px] border-ink bg-mist-blue/40"
              style={{ width, aspectRatio: ratio }}
            />
            <span className="text-[9px] text-ink-soft">宽 {width}px · 比例 {ratio}</span>
            <Segmented
              value={ratio}
              onChange={setRatio}
              options={[
                { value: '1 / 1', label: '1:1' },
                { value: '16 / 9', label: '16:9' },
                { value: '3 / 4', label: '3:4' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'rounded-image',
    category: 'icon',
    name: '圆角图片',
    en: 'Rounded Image',
    desc: '图片自身的圆角，需要容器裁切才生效。',
    code: 'border-radius: 8px;\noverflow: hidden;',
    features: ['图片', '边框'],
    Demo: () => {
      const [mode, setMode] = useState<'none' | 'rounded' | 'full'>('rounded');

      return (
        <Stage>
          <div className="flex flex-col items-center gap-2">
            <div
              className={cn(
                'h-14 w-14 overflow-hidden border-[1.5px] border-ink',
                mode === 'none' && 'rounded-[2px]',
                mode === 'rounded' && 'rounded-[14px]',
                mode === 'full' && 'rounded-full',
              )}
            >
              <img src={PHOTO} alt="" className="h-full w-full object-cover" />
            </div>
            <Segmented
              value={mode}
              onChange={setMode}
              options={[
                { value: 'none', label: '无圆角' },
                { value: 'rounded', label: '8px' },
                { value: 'full', label: '圆形' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'image-placeholder',
    category: 'icon',
    name: '图片占位 / 加载失败',
    en: 'Image Fallback',
    desc: '图片没加载出来时显示什么；失败和加载中要能区分。',
    code: 'onError={() => setFailed(true)}\n/* 失败时渲染占位块 */',
    features: ['图片', '状态'],
    Demo: () => {
      const [mode, setMode] = useState<'loading' | 'error' | 'ok'>('loading');

      return (
        <Stage>
          <div className="flex flex-col items-center gap-2">
            <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-[4px] border-[1.5px] border-dashed border-warm-gray bg-warm-gray/20">
              {mode === 'ok' ? (
                <img src={PHOTO} alt="" className="h-full w-full object-cover" />
              ) : mode === 'loading' ? (
                <div className="h-5 w-5 animate-spin rounded-full border-[1.5px] border-ink border-t-transparent" />
              ) : (
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 text-warm-gray"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <rect x="3" y="4" width="18" height="16" rx="2" />
                  <path d="M3 16l5-5 4 4 3-3 6 6" />
                </svg>
              )}
            </div>
            <Segmented
              value={mode}
              onChange={setMode}
              options={[
                { value: 'loading', label: '加载中' },
                { value: 'error', label: '失败' },
                { value: 'ok', label: '成功' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'svg-lottie',
    category: 'icon',
    name: 'SVG / Lottie',
    en: 'SVG / Lottie',
    desc: 'SVG 是矢量图，Lottie 是矢量动画；都能无损缩放。',
    code: '<svg viewBox="0 0 24 24">…</svg>\n<lottie-player src="anim.json" />',
    features: ['图标', '动效'],
    Demo: () => (
      <Stage replay hint="左边 SVG 动起来了，右边是 Lottie 占位">
        <div className="flex items-end gap-6">
          <div className="flex flex-col items-center gap-1">
            <svg
              viewBox="0 0 24 24"
              className="h-9 w-9 animate-bounce"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
            >
              <path d="M4 12c3-6 5 6 8 0s5 6 8 0" />
            </svg>
            <span className="text-[9px] text-ink-soft">SVG</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="flex h-9 w-9 items-center justify-center rounded-[4px] border-[1.5px] border-dashed border-accent text-[8px] text-accent">
              Lottie
            </div>
            <span className="text-[9px] text-ink-soft">动画 JSON</span>
          </div>
        </div>
      </Stage>
    ),
  },
  {
    id: 'icon-font',
    category: 'icon',
    name: '图标字体',
    en: 'Icon Font（存量）',
    desc: '用字体文件当图标，改字号、改颜色跟文字一样方便；属于存量做法，新代码优先用 SVG。',
    code: '<i class="iconfont icon-search"></i>',
    features: ['图标', '文字'],
    Demo: () => (
      <Stage>
        <Playground label="font-size" min={12} max={28} initial={18}>
          {(size) => (
            <div className="flex items-end gap-4" style={{ fontSize: size }}>
              <span className="leading-none">⌕</span>
              <span className="leading-none text-accent">⌂</span>
              <span className="leading-none text-ink-soft">⚙</span>
            </div>
          )}
        </Playground>
      </Stage>
    ),
  },
  {
    id: 'responsive-image',
    category: 'icon',
    name: '响应式图片',
    en: 'Responsive Image',
    desc: '按屏幕宽度自动挑合适倍率的图，避免大图小屏浪费流量。',
    code: '<img\n  srcset="a-480w 480w, a-960w 960w"\n  sizes="(max-width: 768px) 100vw, 50vw"\n/>',
    features: ['图片'],
    Demo: () => (
      <Stage>
        <Playground label="视口宽度" min={320} max={1440} step={8} initial={960} unit="px">
          {(w) => {
            const candidates = [480, 960, 1440];
            const picked = candidates.find((c) => c >= w) ?? 1440;

            return (
              <div className="flex flex-col items-center gap-1">
                <div className="h-12 w-[200px] rounded-[4px] border-[1.5px] border-ink bg-mist-blue/30" />
                <div className="flex w-[200px] justify-between text-[9px] text-ink-soft">
                  {candidates.map((c) => (
                    <span key={c} className={cn(picked === c && 'text-accent')}>
                      {c}w
                    </span>
                  ))}
                </div>
                <span className="text-[9px] text-accent">实际取 {picked}w</span>
              </div>
            );
          }}
        </Playground>
      </Stage>
    ),
  },
  {
    id: 'lazy-image',
    category: 'icon',
    name: '懒加载',
    en: 'Lazy Loading',
    desc: '图片滚到可视区才真正加载，首屏更快。',
    code: '<img loading="lazy" />',
    features: ['图片', '滚动'],
    Demo: () => {
      const [visible, setVisible] = useState<number[]>([]);

      return (
        <Stage hint="在框里往下滚，图片进入可视区才变成图">
          <div className="h-[104px] w-[200px] overflow-y-auto rounded-[4px] border-[1.5px] border-dashed border-warm-gray p-1.5">
            {[0, 1, 2, 3].map((i) => (
              <LazyRow key={i} index={i} onVisible={() => setVisible((prev) => [...prev, i])} loaded={visible.includes(i)} />
            ))}
          </div>
        </Stage>
      );
    },
  },
];

/** 单行占位：进入可视区后由外部把 loaded 置为 true */
function LazyRow({ index, loaded, onVisible }: { index: number; loaded: boolean; onVisible: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || loaded) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          onVisible();
          observer.disconnect();
        }
      },
      { root: node.parentElement, threshold: 0.1 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [loaded, onVisible]);

  return (
    <div
      ref={ref}
      className={cn(
        'mb-1 flex h-8 items-center justify-center rounded-[3px] border-[1.5px] text-[9px]',
        loaded ? 'border-ink bg-mint/30' : 'border-dashed border-warm-gray bg-warm-gray/20 text-warm-gray',
      )}
    >
      {loaded ? `图片 ${index + 1}` : '占位'}
    </div>
  );
}