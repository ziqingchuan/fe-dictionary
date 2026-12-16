import { useEffect, useState } from 'react';
import type { Term } from '@/types';
import { cn } from '@/lib/cn';
import { Segmented, Stage } from '@/components/sketch';

const SURFACES = [
  { key: 'desktop', label: '桌面', note: 'Chrome / Safari，能力最全，有 hover。' },
  { key: 'mobile', label: '移动', note: '没有 hover，视口会随地址栏变化。' },
  { key: 'webview', label: 'WebView', note: '内嵌在系统 App 里，剪贴板等能力可能受限。' },
  { key: 'sidebar', label: '侧边栏', note: '内嵌 WebView 容器，能力由宿主决定，自定义滚动条常不生效。' },
] as const;

export const PLATFORM_TERMS: Term[] = [
  {
    id: 'platform',
    category: 'platform',
    name: '端 / 设备',
    en: 'Platform',
    desc: '桌面、移动、WebView、侧边栏，运行环境不同，能力和渲染都可能不同。',
    code: '/* 端判断集中在一处，不要在组件里各写一份 UA 正则 */\nconst { isMobile, isIOS, isSafari } = detectPlatform(navigator);',
    features: ['布局', '可交互'],
    Demo: () => {
      const [active, setActive] = useState<(typeof SURFACES)[number]['key']>('desktop');
      const current = SURFACES.find((surface) => surface.key === active)!;

      return (
        <Stage hint="点一个端，下面写它要注意什么">
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-end gap-3">
              {SURFACES.map((surface) => (
                <button
                  key={surface.key}
                  type="button"
                  onClick={() => setActive(surface.key)}
                  className="flex flex-col items-center gap-1"
                >
                  <div
                    className={cn(
                      'rounded-[4px] border-[1.5px]',
                      active === surface.key ? 'border-accent bg-lotus/30' : 'border-ink bg-mist-blue/25',
                      surface.key === 'desktop' && 'h-8 w-12',
                      surface.key === 'mobile' && 'h-10 w-6',
                      surface.key === 'webview' && 'h-10 w-8',
                      surface.key === 'sidebar' && 'h-10 w-4',
                    )}
                  />
                  <span className={cn('text-[9px]', active === surface.key ? 'text-accent' : 'text-ink-soft')}>
                    {surface.label}
                  </span>
                </button>
              ))}
            </div>
            <div className="w-[220px] text-center text-[9px] leading-4 text-ink-soft">{current.note}</div>
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'host',
    category: 'platform',
    name: '宿主 / 容器',
    en: 'Host / WebView',
    desc: '同一份页面塞进 App 内嵌 WebView 后，剪贴板、下载、滚动条这些能力可能被宿主收走。',
    code: '/* 能力探测优先于 UA 判断 */\nconst hasHostBridge = typeof window.hostBridge !== "undefined";',
    features: ['布局', '可交互'],
    Demo: () => {
      const [surface, setSurface] = useState<'web' | 'embedded'>('web');
      const capabilities = [
        { name: '异步剪贴板', web: true, embedded: false },
        { name: '自定义滚动条', web: true, embedded: false },
        { name: '浏览器原生下载', web: true, embedded: false },
        { name: '宿主桥接能力（如选人、发消息）', web: false, embedded: true },
      ];

      return (
        <Stage hint="切换运行环境，看哪项能力被收走">
          <div className="flex flex-col items-center gap-2">
            <Segmented
              value={surface}
              onChange={setSurface}
              options={[
                { value: 'web', label: '浏览器' },
                { value: 'embedded', label: '内嵌 WebView' },
              ]}
            />
            <div className="w-[240px] space-y-1">
              {capabilities.map((capability) => {
                const available = surface === 'web' ? capability.web : capability.embedded;
                return (
                  <div key={capability.name} className="flex items-center justify-between text-[9px] leading-4">
                    <span className="text-ink-soft">{capability.name}</span>
                    <span className={available ? 'text-ink' : 'text-accent'}>{available ? '可用' : '受限'}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'viewport',
    category: 'platform',
    name: '视口',
    en: 'Viewport / 100vh',
    desc: '移动端地址栏收起会改变视口高度，100vh 会跳；用 100dvh 跟随。',
    code: 'height: 100dvh;   /* 动态视口 */',
    features: ['尺寸'],
    Demo: () => {
      const [bar, setBar] = useState(true);

      return (
        <Stage hint="切换地址栏，看两个框的高度差">
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-end gap-4">
              <div className="flex flex-col items-center gap-1">
                <div className="relative h-[80px] w-12 overflow-hidden rounded-[6px] border-[1.5px] border-ink bg-surface/50">
                  {bar ? <div className="absolute inset-x-0 top-0 h-3 bg-warm-gray/60" /> : null}
                  <div className="absolute inset-x-0 bottom-0 bg-mist-blue/30" style={{ top: bar ? 12 : 0 }} />
                </div>
                <span className="text-[9px] text-ink-soft">100vh</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <div className="relative h-[80px] w-12 overflow-hidden rounded-[6px] border-[1.5px] border-ink bg-surface/50">
                  {bar ? <div className="absolute inset-x-0 top-0 h-3 bg-warm-gray/60" /> : null}
                  <div
                    className="absolute inset-x-0 bottom-0 bg-mint/40"
                    style={{ top: bar ? 12 : 0 }}
                  />
                </div>
                <span className="text-[9px] text-ink-soft">100dvh</span>
              </div>
            </div>
            <Segmented
              value={bar ? 'show' : 'hide'}
              onChange={(v) => setBar(v === 'show')}
              options={[
                { value: 'show', label: '地址栏展开' },
                { value: 'hide', label: '地址栏收起' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'safe-area',
    category: 'platform',
    name: '安全区',
    en: 'Safe Area Inset',
    desc: '刘海、圆角、底部手势条占用的区域，内容要躲开。',
    code: 'padding: env(safe-area-inset-top)\n         env(safe-area-inset-right)\n         env(safe-area-inset-bottom)\n         env(safe-area-inset-left);',
    features: ['尺寸'],
    Demo: () => {
      const [show, setShow] = useState(true);

      return (
        <Stage hint="关掉安全区，内容会顶到刘海下面">
          <div className="flex flex-col items-center gap-2">
            <div className="relative h-[104px] w-[60px] overflow-hidden rounded-[14px] border-[1.5px] border-ink bg-surface/50">
              <div className="absolute left-1/2 top-1 h-1.5 w-5 -translate-x-1/2 rounded-full bg-ink/70" />
              <div
                className={cn(
                  'absolute inset-x-1 rounded-[8px] border-[1.5px] border-dashed border-accent',
                  show ? 'bottom-2 top-4' : 'bottom-0 top-0',
                )}
              />
              <div className="absolute bottom-1 left-1/2 h-0.5 w-6 -translate-x-1/2 rounded-full bg-ink/50" />
            </div>
            <Segmented
              value={show ? 'on' : 'off'}
              onChange={(v) => setShow(v === 'on')}
              options={[
                { value: 'on', label: '避开安全区' },
                { value: 'off', label: '顶满' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'font-rendering',
    category: 'platform',
    name: '字体渲染差异',
    en: 'Font Rendering',
    desc: '同一段中文，Safari 用 hhea 度量、Chrome 用 OS/2 度量，字形位置会差几个像素。',
    code: 'text-box: trim-both ideographic;   /* Safari 18.2+ / Chrome 133+ */',
    features: ['文字'],
    Demo: () => {
      const [shift, setShift] = useState(false);

      return (
        <Stage hint="切换后看第二行有没有往下偏">
          <div className="flex flex-col items-center gap-2">
            <div className="w-[212px] space-y-1.5">
              <div className="rounded-[3px] border-[1.5px] border-dashed border-warm-gray px-2 py-1">
                <span className="block text-[12px] leading-[22px]">Chrome 渲染</span>
                <span className="mt-0.5 block border-t border-dashed border-accent" />
              </div>
              <div className="rounded-[3px] border-[1.5px] border-dashed border-warm-gray px-2 py-1">
                <span
                  className={cn('block text-[12px] leading-[22px] transition-transform', shift && 'translate-y-[3px]')}
                >
                  Safari 渲染
                </span>
                <span className="mt-0.5 block border-t border-dashed border-accent" />
              </div>
            </div>
            <Segmented
              value={shift ? 'shift' : 'raw'}
              onChange={(v) => setShift(v === 'shift')}
              options={[
                { value: 'raw', label: '未修正' },
                { value: 'shift', label: '偏 3px' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'composite-layer',
    category: 'platform',
    name: '合成层',
    en: 'Composite Layer',
    desc: 'transform 祖先会把子树提升为合成层；层内显隐用 visibility，别用 opacity 过渡。',
    code: 'will-change: transform;\n/* 合成层内用 visibility，不用 opacity 过渡 */',
    features: ['动效'],
    Demo: () => {
      const [mode, setMode] = useState<'opacity' | 'visibility'>('visibility');

      return (
        <Stage hint="切换后把鼠标移上去，再移开对比">
          <div className="flex flex-col items-center gap-2">
            <div
              className="group relative w-[212px] rounded-[4px] border-[1.5px] border-dashed border-warm-gray p-3"
              style={{ transform: 'translateZ(0)' }}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px]">合成层子树</span>
                <span
                  className={cn(
                    'rounded-[3px] border-[1.5px] border-accent px-1.5 text-[9px] text-accent',
                    mode === 'opacity'
                      ? 'opacity-0 transition-opacity duration-200 group-hover:opacity-100'
                      : 'invisible group-hover:visible',
                  )}
                >
                  操作
                </span>
              </div>
              <span className="pointer-events-none absolute inset-0 -z-10 rounded-[4px] bg-mist-blue/10" />
            </div>
            <Segmented
              value={mode}
              onChange={setMode}
              options={[
                { value: 'opacity', label: 'opacity 过渡' },
                { value: 'visibility', label: 'visibility' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'keyboard',
    category: 'platform',
    name: '输入法 / 键盘弹起',
    en: 'Virtual Keyboard',
    desc: '移动端键盘弹起会压缩可视区域，输入框可能被挡住。',
    code: 'window.visualViewport.addEventListener(\n  "resize", fixLayout\n);',
    features: ['表单控件'],
    Demo: () => {
      const [up, setUp] = useState(false);

      return (
        <Stage hint="切换键盘，看输入框有没有被挡住">
          <div className="flex flex-col items-center gap-2">
            <div className="relative h-[104px] w-[200px] overflow-hidden rounded-[4px] border-[1.5px] border-dashed border-warm-gray">
              <div
                className={cn(
                  'sketch absolute inset-x-2 bg-surface/60 px-2 py-1 text-[9px] transition-all duration-200',
                  up ? 'top-8' : 'top-2',
                )}
              >
                输入框
              </div>
              <div
                className={cn(
                  'absolute inset-x-0 bottom-0 h-10 border-t-[1.5px] border-ink bg-warm-gray/40 transition-transform duration-200',
                  up ? 'translate-y-0' : 'translate-y-full',
                )}
              >
                <div className="flex h-full items-center justify-around text-[9px] text-ink-soft">
                  <span>键</span>
                  <span>盘</span>
                  <span>弹</span>
                  <span>起</span>
                </div>
              </div>
            </div>
            <Segmented
              value={up ? 'up' : 'down'}
              onChange={(v) => setUp(v === 'up')}
              options={[
                { value: 'down', label: '键盘收起' },
                { value: 'up', label: '键盘弹起' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'clipboard',
    category: 'platform',
    name: '剪贴板 / 文件选择',
    en: 'Clipboard / File Picker',
    desc: '宿主可能不开放异步剪贴板，要准备 execCommand 兜底。',
    code: '/* 封装一个带兜底的复制函数，统一出口 */\nawait copyTextWithFallback(text);\n/* 内嵌 WebView 常不开放 Clipboard API，函数内部会退到 execCommand */',
    features: ['表单控件'],
    Demo: () => {
      const [status, setStatus] = useState('还没试');

      const copy = async () => {
        try {
          await navigator.clipboard.writeText('视觉还原术语图鉴');
          setStatus('navigator.clipboard 成功');
        } catch (error: unknown) {
          setStatus(`navigator.clipboard 失败（${error instanceof Error ? error.name : '未知'}），该走兜底`);
        }
      };

      return (
        <Stage hint="点「复制」，看走的是哪条路">
          <div className="flex flex-col items-center gap-2">
            <button
              type="button"
              onClick={copy}
              className="sketch bg-surface/60 px-3 py-1 text-[11px] leading-5"
            >
              复制
            </button>
            <span className="w-[220px] text-center text-[9px] leading-4 text-accent">{status}</span>
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'retina-1px',
    category: 'platform',
    name: '1px 细线',
    en: 'Retina 1px',
    desc: '高清屏上 1px 边框会被放大成 2 物理像素，看起来变粗。',
    code: 'transform: scaleY(0.5);\ntransform-origin: top;',
    features: ['边框'],
    Demo: () => {
      const [thin, setThin] = useState(false);

      return (
        <Stage hint="切换后看第二根线是不是更细">
          <div className="flex flex-col items-center gap-2">
            <div className="w-[200px] space-y-3">
              <div className="h-8 rounded-[3px] border-[1.5px] border-ink" />
              <div
                className="h-8 origin-top rounded-[3px] border-[1.5px] border-ink transition-transform"
                style={{ transform: thin ? 'scaleY(0.5)' : undefined }}
              />
            </div>
            <Segmented
              value={thin ? 'thin' : 'raw'}
              onChange={(v) => setThin(v === 'thin')}
              options={[
                { value: 'raw', label: '1px' },
                { value: 'thin', label: 'scaleY(0.5)' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'font-flash',
    category: 'platform',
    name: '字体闪烁',
    en: 'FOIT / FOUT',
    desc: '自定义字体没加载完时，文字先隐身（FOIT）或先用兜底字体（FOUT）。',
    code: '@font-face { font-display: swap; }',
    features: ['文字'],
    Demo: () => {
      const [step, setStep] = useState(0);

      useEffect(() => {
        if (step >= 2) return;
        const timer = setTimeout(() => setStep((s) => s + 1), step === 0 ? 500 : 700);
        return () => clearTimeout(timer);
      }, [step]);

      return (
        <Stage replay hint="点「重播」看三个阶段">
          <div className="flex flex-col items-center gap-2">
            <div className="w-[212px] rounded-[3px] border-[1.5px] border-dashed border-accent px-2 py-1.5 text-center text-[12px]">
              {step === 0 ? (
                <span className="text-warm-gray">加载中（隐身）</span>
              ) : step === 1 ? (
                <span className="font-sans">兜底字体</span>
              ) : (
                <span className="font-hand">最终字体</span>
              )}
            </div>
            <div className="flex gap-1">
              {['FOIT 隐身', 'FOUT 兜底', '最终'].map((label, i) => (
                <span
                  key={label}
                  className={cn(
                    'rounded-full border-[1.5px] px-1.5 text-[8px] leading-4',
                    step === i ? 'border-accent text-accent' : 'border-warm-gray text-ink-soft',
                  )}
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
        </Stage>
      );
    },
  },
];