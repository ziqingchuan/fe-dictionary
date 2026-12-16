import { useEffect, useState } from 'react';
import type { Term } from '@/types';
import { cn } from '@/lib/cn';
import { Playground, Segmented, Stage } from '@/components/sketch';

export const TYPOGRAPHY_TERMS: Term[] = [
  {
    id: 'font-family',
    category: 'typography',
    name: '字体',
    en: 'Font Family',
    desc: '用哪个字体；中文一般靠系统字体，标题可以换手写体。',
    code: 'font-family: -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif;',
    features: ['文字'],
    Demo: () => {
      const [font, setFont] = useState<'sans' | 'hand' | 'mono'>('sans');

      return (
        <Stage hint="切换字体，同一行字换一副骨架">
          <div className="flex flex-col items-center gap-3">
            <div
              className={cn(
                'text-[15px] leading-6',
                font === 'sans' && 'font-sans',
                font === 'hand' && 'font-hand',
                font === 'mono' && 'font-mono',
              )}
            >
              视觉还原 Aa 123
            </div>
            <Segmented
              value={font}
              onChange={setFont}
              options={[
                { value: 'sans', label: '系统无衬线' },
                { value: 'hand', label: '手写体' },
                { value: 'mono', label: '等宽' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'font-size',
    category: 'typography',
    name: '字号',
    en: 'Font Size',
    desc: '字多大；同一屏里字号最好只取 12 / 14 / 16 / 20 这几档。',
    code: 'font-size: 14px;      /* Tailwind: text-sm（14px / 20px） */\nline-height: 20px;',
    features: ['文字', '尺寸'],
    Demo: () => (
      <Stage>
        <Playground label="font-size" min={11} max={30} initial={16}>
          {(size) => (
            <div className="flex flex-col items-center gap-1">
              <div className="leading-none" style={{ fontSize: size }}>
                字 号 Aa
              </div>
              <div className="text-[9px] text-ink-soft">内容高度跟着变</div>
            </div>
          )}
        </Playground>
      </Stage>
    ),
  },
  {
    id: 'font-weight',
    category: 'typography',
    name: '字重',
    en: 'Font Weight',
    desc: '字的粗细；正文 400、强调 500 就够，再粗会糊。',
    code: 'font-weight: 500;   /* Tailwind: font-medium */',
    features: ['文字'],
    Demo: () => {
      const [weight, setWeight] = useState<'400' | '500' | '700'>('400');

      return (
        <Stage>
          <div className="flex flex-col items-center gap-3">
            <div
              className={cn(
                'text-[15px] leading-6',
                weight === '400' && 'font-normal',
                weight === '500' && 'font-medium',
                weight === '700' && 'font-bold',
              )}
            >
              字重粗细 500
            </div>
            <Segmented
              value={weight}
              onChange={setWeight}
              options={[
                { value: '400', label: '400 常规' },
                { value: '500', label: '500 中等' },
                { value: '700', label: '700 加粗' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'line-height',
    category: 'typography',
    name: '行高',
    en: 'Line-height',
    desc: '一行文字占的垂直空间，不是段间距；行距太小字会叠在一起。',
    code: 'line-height: 1.5;   /* 对 16px 字才是 24px */\n/* Tailwind: leading-6 是固定 24px，不是 1.5 倍 */',
    features: ['文字', '多行文字'],
    Demo: () => (
      <Stage>
        <Playground label="line-height" min={1} max={2.4} step={0.1} initial={1.5} unit="">
          {(lh) => (
            <div className="w-[210px] rounded-[3px] border-[1.5px] border-dashed border-warm-gray px-2 py-1">
              <div style={{ lineHeight: lh }}>
                第一行文字
                <br />
                第二行文字
                <br />
                第三行文字
              </div>
            </div>
          )}
        </Playground>
      </Stage>
    ),
  },
  {
    id: 'letter-spacing',
    category: 'typography',
    name: '字符间距',
    en: 'Letter-spacing / Tracking',
    desc: '字与字之间额外加的距离；中文正文一般不加，大写英文标题可以加一点。',
    code: 'letter-spacing: 0.02em;   /* Tailwind: tracking-wide */',
    features: ['文字'],
    Demo: () => (
      <Stage>
        <Playground label="letter-spacing" min={0} max={0.4} step={0.02} initial={0} unit="em">
          {(ls) => (
            <div className="rounded-[3px] border-[1.5px] border-dashed border-warm-gray px-3 py-1.5 text-[13px] leading-6" style={{ letterSpacing: `${ls}em` }}>
              字间距示例
            </div>
          )}
        </Playground>
      </Stage>
    ),
  },
  {
    id: 'paragraph-spacing',
    category: 'typography',
    name: '段落间距',
    en: 'Paragraph Spacing',
    desc: '段与段之间的距离，用 margin 控制，跟行高是两回事。',
    code: '/* 父级统一管段间距，避免 margin 塌陷 */\n.article { display: flex; flex-direction: column; gap: 12px; }',
    features: ['文字', '多行文字'],
    Demo: () => (
      <Stage>
        <Playground label="段间距" min={0} max={28} initial={12}>
          {(mb) => (
            <div className="w-[210px] rounded-[3px] border-[1.5px] border-dashed border-warm-gray p-2 text-[11px] leading-5">
              <p style={{ marginBottom: mb }}>第一段文字，讲一件事。</p>
              <p style={{ marginBottom: mb }}>第二段文字，讲另一件事。</p>
              <p>第三段文字。</p>
            </div>
          )}
        </Playground>
      </Stage>
    ),
  },
  {
    id: 'text-align',
    category: 'typography',
    name: '文本对齐',
    en: 'Text-align',
    desc: '文字在容器里的水平对齐方式。',
    code: 'text-align: center;',
    features: ['文字'],
    Demo: () => {
      const [mode, setMode] = useState<'left' | 'center' | 'right' | 'justify'>('left');

      return (
        <Stage>
          <div className="flex flex-col items-center gap-2">
            <div
              className={cn(
                'w-[220px] rounded-[3px] border-[1.5px] border-dashed border-warm-gray p-2 text-[11px] leading-5',
                mode === 'left' && 'text-left',
                mode === 'center' && 'text-center',
                mode === 'right' && 'text-right',
                mode === 'justify' && 'text-justify',
              )}
            >
              对齐方式示例文字
            </div>
            <Segmented
              value={mode}
              onChange={setMode}
              options={[
                { value: 'left', label: '左' },
                { value: 'center', label: '居中' },
                { value: 'right', label: '右' },
                { value: 'justify', label: '两端' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'single-line-ellipsis',
    category: 'typography',
    name: '单行截断',
    en: 'Single-line Ellipsis',
    desc: '文字超出一行宽度时，末尾显示 …。',
    code: 'overflow: hidden;\ntext-overflow: ellipsis;\nwhite-space: nowrap;   /* Tailwind: truncate */',
    features: ['文字'],
    Demo: () => {
      const [cut, setCut] = useState(true);

      return (
        <Stage hint="关掉截断，文字会顶出边框">
          <div className="flex flex-col items-center gap-2">
            <div className="w-[200px] rounded-[3px] border-[1.5px] border-dashed border-warm-gray p-2">
              <div className={cn('text-[11px]', cut ? 'truncate' : 'whitespace-nowrap')}>
                这是一段很长很长的文字会被截断
              </div>
            </div>
            <Segmented
              value={cut ? 'cut' : 'raw'}
              onChange={(v) => setCut(v === 'cut')}
              options={[
                { value: 'cut', label: 'truncate' },
                { value: 'raw', label: '不截断' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'multi-line-clamp',
    category: 'typography',
    name: '多行截断',
    en: 'Multi-line Clamp',
    desc: '文字超过 N 行时，第 N 行末尾显示 …。',
    code: 'display: -webkit-box;\n-webkit-line-clamp: 2;\n-webkit-box-orient: vertical;\noverflow: hidden;   /* Tailwind: line-clamp-2 */',
    features: ['文字', '多行文字'],
    Demo: () => (
      <Stage>
        <Playground label="行数" min={1} max={4} initial={2} unit=" 行">
          {(lines) => (
            <div className="w-[200px] rounded-[3px] border-[1.5px] border-dashed border-warm-gray p-2">
              <div
                className="text-[11px] leading-5"
                style={{
                  display: '-webkit-box',
                  WebkitLineClamp: lines,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                }}
              >
                这是一段非常非常长的文字，超过设定行数之后就会被截断，末尾出现省略号，用来表示后面还有内容没有显示出来。
              </div>
            </div>
          )}
        </Playground>
      </Stage>
    ),
  },
  {
    id: 'word-break',
    category: 'typography',
    name: '换行 / 断词',
    en: 'Wrap / Word-break',
    desc: '长单词、URL 超出宽度时从哪里断开。',
    code: 'word-break: break-all;\n/* 或 */\noverflow-wrap: anywhere;',
    features: ['文字', '多行文字'],
    Demo: () => {
      const [mode, setMode] = useState<'normal' | 'all' | 'anywhere'>('normal');

      return (
        <Stage hint="默认不断词，URL 会直接顶出去">
          <div className="flex flex-col items-center gap-2">
            <div
              className={cn(
                'w-[200px] rounded-[3px] border-[1.5px] border-dashed border-warm-gray p-2 text-[11px] leading-5',
                mode === 'all' && 'break-all',
                mode === 'anywhere' && '[overflow-wrap:anywhere]',
              )}
            >
              https://example.com/very/long/path
            </div>
            <Segmented
              value={mode}
              onChange={setMode}
              options={[
                { value: 'normal', label: '默认' },
                { value: 'all', label: 'break-all' },
                { value: 'anywhere', label: 'anywhere' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'baseline',
    category: 'typography',
    name: '基线',
    en: 'Baseline',
    desc: '文字坐在哪条线上；图标跟文字并排时最容易对不齐。',
    code: 'vertical-align: baseline;',
    features: ['文字', '图标'],
    Demo: () => {
      const [mode, setMode] = useState<'baseline' | 'middle'>('baseline');

      return (
        <Stage hint="切换对齐方式，看图标相对文字是偏高还是居中">
          <div className="flex flex-col items-center gap-2">
            <div className="relative w-[200px] rounded-[3px] border-[1.5px] border-dashed border-warm-gray px-2 py-2">
              <div className="flex items-baseline gap-2 text-[13px]">
                <span>文字</span>
                <svg
                  viewBox="0 0 16 16"
                  className={cn('h-4 w-4', mode === 'middle' && 'self-center')}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <circle cx="8" cy="8" r="6" />
                </svg>
                <span>文字</span>
              </div>
              <div className="absolute inset-x-2 bottom-[7px] border-t-[1.5px] border-dashed border-accent" />
              <span className="absolute bottom-[9px] right-2 bg-paper px-0.5 text-[8px] text-accent">基线</span>
            </div>
            <Segmented
              value={mode}
              onChange={setMode}
              options={[
                { value: 'baseline', label: 'baseline' },
                { value: 'middle', label: 'middle' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'placeholder',
    category: 'typography',
    name: '占位符',
    en: 'Placeholder',
    desc: '输入框里还没输入内容时的灰色提示文字，输入后就消失。',
    code: 'input::placeholder {\n  color: rgb(var(--c-ink-soft) / 0.75);\n}',
    features: ['文字', '表单控件'],
    Demo: () => (
      <Stage hint="点一下输入框，打点字试试">
        <input
          placeholder="请输入内容"
          className="sketch h-9 w-[210px] bg-surface/60 px-3 text-[12px] outline-none placeholder:text-warm-gray focus:border-accent"
        />
      </Stage>
    ),
  },
  {
    id: 'tabular-nums',
    category: 'typography',
    name: '等宽数字',
    en: 'Tabular-nums',
    desc: '数字等宽，金额、倒计时变化时不左右跳动。',
    code: 'font-variant-numeric: tabular-nums;',
    features: ['文字'],
    Demo: () => {
      const [n, setN] = useState(111);
      const [running, setRunning] = useState(false);

      useEffect(() => {
        if (!running) return;
        const timer = setInterval(() => setN((v) => v + 1), 110);
        return () => clearInterval(timer);
      }, [running]);

      return (
        <Stage hint="点开始，看上下两行数字谁在抖">
          <div className="flex flex-col items-center gap-2">
            <div className="w-[200px] space-y-1 rounded-[3px] border-[1.5px] border-dashed border-warm-gray p-2 text-[11px]">
              <div className="flex items-center justify-between">
                <span className="text-ink-soft">普通</span>
                <span className="inline-block w-[86px] text-right">{n}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-ink-soft">等宽</span>
                <span className="inline-block w-[86px] text-right tabular-nums">{n}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setRunning((v) => !v)}
              className="rounded-full border-[1.5px] border-ink px-2.5 text-[10px] leading-5 transition-colors hover:bg-mist-blue/30"
            >
              {running ? '暂停' : '开始计数'}
            </button>
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'text-overflow-position',
    category: 'typography',
    name: '溢出位置',
    en: 'Text Overflow Position',
    desc: '省略号出现在结尾、开头还是中间。',
    code: '/* 结尾 */ text-overflow: ellipsis;\n/* 开头/中间需 JS 或 direction: rtl 技巧 */',
    features: ['文字'],
    Demo: () => (
      <Stage hint="结尾和开头 CSS 能做，中间要靠 JS 截断">
        <div className="w-[212px] space-y-1.5">
          <div className="rounded-[3px] border-[1.5px] border-dashed border-warm-gray px-2 py-1 text-[10px]">
            <span className="block truncate">结尾省略：这是一段很长的文字</span>
          </div>
          <div className="rounded-[3px] border-[1.5px] border-dashed border-warm-gray px-2 py-1 text-[10px]">
            <span className="block truncate" style={{ direction: 'rtl' }}>
              开头省略：这是一段很长的文字
            </span>
          </div>
          <div className="rounded-[3px] border-[1.5px] border-dashed border-accent px-2 py-1 text-[10px]">
            <span className="block truncate">中间省略：这是一段很长的文字</span>
          </div>
        </div>
      </Stage>
    ),
  },
  {
    id: 'text-shadow',
    category: 'typography',
    name: '文本阴影',
    en: 'Text-shadow',
    desc: '文字下方的投影：偏移 + 模糊 + 颜色。',
    code: 'text-shadow: 0 1px 0 rgb(0 0 0 / 0.15);',
    features: ['文字', '阴影'],
    Demo: () => (
      <Stage>
        <Playground label="模糊" min={0} max={12} initial={2}>
          {(blur) => (
            <div
              className="text-center text-[16px] leading-6"
              style={{ textShadow: `0 2px ${blur}px rgba(58, 55, 51, 0.28)` }}
            >
              有文本阴影
            </div>
          )}
        </Playground>
      </Stage>
    ),
  },
  {
    id: 'first-line-indent',
    category: 'typography',
    name: '首行缩进',
    en: 'First-line Indent',
    desc: '段落第一行往里缩两格，中文排版常用。',
    code: 'text-indent: 2em;',
    features: ['文字', '多行文字'],
    Demo: () => (
      <Stage>
        <Playground label="text-indent" min={0} max={4} step={0.5} initial={2} unit="em">
          {(indent) => (
            <div
              className="w-[212px] rounded-[3px] border-[1.5px] border-dashed border-warm-gray p-2 text-[11px] leading-5"
              style={{ textIndent: `${indent}em` }}
            >
              首行缩进两格，其余行顶格，中文段落常用这种排法。
            </div>
          )}
        </Playground>
      </Stage>
    ),
  },
  {
    id: 'list-style',
    category: 'typography',
    name: '列表符号',
    en: 'List-style',
    desc: '项目符号的形状：圆点、方块、数字。',
    code: 'list-style-type: disc;   /* 圆点 */\nlist-style-type: decimal; /* 数字 */',
    features: ['文字', '多元素'],
    Demo: () => {
      const [mode, setMode] = useState<'disc' | 'square' | 'decimal'>('disc');

      return (
        <Stage>
          <div className="flex flex-col items-center gap-2">
            <ul
              className={cn(
                'w-[190px] space-y-0.5 pl-4 text-[11px]',
                mode === 'disc' && 'list-disc',
                mode === 'square' && 'list-[square]',
                mode === 'decimal' && 'list-decimal',
              )}
            >
              <li>第一项</li>
              <li>第二项</li>
              <li>第三项</li>
            </ul>
            <Segmented
              value={mode}
              onChange={setMode}
              options={[
                { value: 'disc', label: '圆点' },
                { value: 'square', label: '方块' },
                { value: 'decimal', label: '数字' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'mixed-text',
    category: 'typography',
    name: '中英文混排',
    en: 'Mixed CJK / Latin',
    desc: '中文与英文、数字之间视觉上要留一点空隙。',
    code: '/* 中英文之间自动留白（新特性，按需降级） */\ntext-autospace: normal;',
    features: ['文字'],
    Demo: () => {
      const [spaced, setSpaced] = useState(false);

      return (
        <Stage hint="切换后看「中文」和「English」之间有没有缝">
          <div className="flex flex-col items-center gap-2">
            <div className="w-[212px] rounded-[3px] border-[1.5px] border-dashed border-warm-gray p-2 text-[11px] leading-5">
              {spaced ? '中文 English 混排 123 有空隙' : '中文English混排123没有空隙'}
            </div>
            <Segmented
              value={spaced ? 'yes' : 'no'}
              onChange={(v) => setSpaced(v === 'yes')}
              options={[
                { value: 'no', label: '不加空格' },
                { value: 'yes', label: '手动加空格' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'image-baseline-gap',
    category: 'typography',
    name: '图片底部间隙',
    en: 'Inline Image Gap',
    desc: '行内图片底部会多出几像素，因为要坐在基线上。',
    code: 'img { display: block; }   /* 或 vertical-align: middle */',
    features: ['图片', '文字'],
    Demo: () => {
      const [fix, setFix] = useState(false);

      return (
        <Stage hint="看图片下面那条缝有没有了">
          <div className="flex flex-col items-center gap-2">
            <div className="w-[212px] rounded-[3px] border-[1.5px] border-dashed border-warm-gray p-1.5">
              <div className="border-b-[1.5px] border-accent">
                <div
                  className={cn(
                    'inline-block h-8 w-8 border-[1.5px] border-ink bg-mist-blue/40',
                    fix ? 'align-middle' : 'align-baseline',
                  )}
                />
                <span className="ml-1 text-[10px]">行内</span>
              </div>
            </div>
            <Segmented
              value={fix ? 'fix' : 'raw'}
              onChange={(v) => setFix(v === 'fix')}
              options={[
                { value: 'raw', label: '行内图片' },
                { value: 'fix', label: 'display:block' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
];