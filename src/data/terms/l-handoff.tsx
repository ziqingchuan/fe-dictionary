import { useState } from 'react';
import type { Term } from '@/types';
import { cn } from '@/lib/cn';
import { Playground, Segmented, Stage } from '@/components/sketch';

const VERSIONS = [
  { v: 'v3', date: '12-01', note: '按钮主色改为品牌橙，圆角统一 12px', changed: true },
  { v: 'v2', date: '11-28', note: '卡片间距 16 → 24', changed: true },
  { v: 'v1', date: '11-25', note: '初版设计稿', changed: false },
];

export const HANDOFF_TERMS: Term[] = [
  {
    id: 'annotation',
    category: 'handoff',
    name: '标注',
    en: 'Annotation',
    desc: '设计稿上标出的尺寸、颜色、间距；要点开才看得到，别硬记。',
    code: '/* 标注：12px / #C4553F / 间距 16 */\n/* 以标注为准，不以肉眼为准 */',
    features: ['交付'],
    Demo: () => {
      const [open, setOpen] = useState<string | null>('w');

      return (
        <Stage hint="点虚线框上的任一标注点">
          <div className="flex flex-col items-center gap-2">
            <div className="relative w-[180px] rounded-[6px] border-[1.5px] border-ink bg-surface/50 p-3">
              <div className="mb-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setOpen(open === 'w' ? null : 'w')}
                  className="rounded-[3px] border-[1.5px] border-dashed border-accent px-2 text-[9px] leading-5 text-accent"
                >
                  W 180
                </button>
              </div>
              <div className="h-8 rounded-[4px] bg-mist-blue/40" />
              <div className="mt-1 flex justify-start">
                <button
                  type="button"
                  onClick={() => setOpen(open === 'gap' ? null : 'gap')}
                  className="rounded-[3px] border-[1.5px] border-dashed border-accent px-2 text-[9px] leading-5 text-accent"
                >
                  gap 4
                </button>
              </div>
            </div>
            <div className="w-[220px] text-center text-[9px] leading-4 text-ink-soft">
              {open === 'w' ? '宽 180px，水平内边距 12px' : null}
              {open === 'gap' ? '块间距 4px，不是 8px' : null}
              {!open ? '点开上面的标注看看' : null}
            </div>
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'export',
    category: 'handoff',
    name: '切图',
    en: 'Export @1x @2x @3x',
    desc: '按倍率导出图片；标 @2x 的图别当 @1x 用，否则发虚。',
    code: "import icon from './icons/search.svg';\n<img src={icon} width={16} height={16} alt=\"\" />\n/* 多倍位图才需要 srcset + sizes */",
    features: ['交付', '图片'],
    Demo: () => {
      const [scale, setScale] = useState<'1x' | '2x' | '3x'>('2x');
      const px = scale === '1x' ? 16 : scale === '2x' ? 32 : 48;

      return (
        <Stage hint="切换倍率，看文件像素和显示尺寸的关系">
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-end gap-4">
              <div className="flex flex-col items-center gap-1">
                <div className="flex h-6 w-6 items-center justify-center rounded-[3px] border-[1.5px] border-dashed border-warm-gray text-[7px] text-ink-soft">
                  显示
                </div>
                <span className="text-[9px] text-ink-soft">16×16</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <div
                  className="flex items-center justify-center rounded-[3px] border-[1.5px] border-ink bg-mist-blue/30 text-[8px]"
                  style={{ width: px / 2 + 12, height: px / 2 + 12 }}
                >
                  {px}px
                </div>
                <span className="text-[9px] text-ink-soft">文件 {px}×{px}</span>
              </div>
            </div>
            <Segmented
              value={scale}
              onChange={setScale}
              options={[
                { value: '1x', label: '@1x' },
                { value: '2x', label: '@2x' },
                { value: '3x', label: '@3x' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'design-token',
    category: 'handoff',
    name: '设计规范 / Design Token',
    en: 'Design Token',
    desc: '颜色、间距、圆角这些最小单位；用 token 名，别写死色值。',
    code: '/* token 定义：颜色 / 间距 / 圆角统一来源 */\n--color-primary-500: rgb(169 192 214);\n--space-2: 8px;\n--radius-md: 12px;\n\n/* 组件里只用 token 名，不写色值 */\nbackground: rgb(var(--color-primary-500));',
    features: ['交付', '颜色', '尺寸'],
    Demo: () => {
      const tokens = [
        { name: '--color-primary', value: '#C4553F', swatch: 'bg-accent' },
        { name: '--color-mist', value: '#A9C0D6', swatch: 'bg-mist-blue' },
        { name: '--space-2', value: '8px', swatch: 'bg-mint' },
        { name: '--radius-md', value: '12px', swatch: 'bg-apricot' },
      ];
      const [picked, setPicked] = useState(0);

      return (
        <Stage hint="点一个 token，下面显示它的值">
          <div className="flex flex-col items-center gap-2">
            <div className="flex gap-2">
              {tokens.map((t, i) => (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => setPicked(i)}
                  className={cn(
                    'h-8 w-8 rounded-[4px] border-[1.5px] transition-transform',
                    t.swatch,
                    picked === i ? 'scale-110 border-accent' : 'border-ink',
                  )}
                  aria-label={t.name}
                />
              ))}
            </div>
            <div className="text-center font-mono text-[9px] leading-4">
              <div className="text-ink">{tokens[picked].name}</div>
              <div className="text-accent">{tokens[picked].value}</div>
            </div>
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'version',
    category: 'handoff',
    name: '版本与变更记录',
    en: 'Version / Changelog',
    desc: '设计稿改过几版、改了什么；对不上版本是还原最大的坑。',
    code: '/* 交付物：设计稿 v3 + 变更记录 */\n/* 以最新版本的变更记录为准 */',
    features: ['交付'],
    Demo: () => {
      const [diff, setDiff] = useState(true);

      return (
        <Stage hint="关掉高亮，只看变更文字">
          <div className="flex flex-col items-center gap-2">
            <div className="w-[210px] space-y-1">
              {VERSIONS.map((item, i) => (
                <div
                  key={item.v}
                  className={cn(
                    'rounded-[3px] border-[1.5px] px-2 py-1 text-[9px] leading-4 transition-colors',
                    i === 0 ? 'border-ink bg-surface/60' : 'border-dashed border-warm-gray',
                    diff && item.changed && 'border-accent bg-lotus/20',
                  )}
                >
                  <div className="flex justify-between">
                    <span className="font-medium">{item.v}</span>
                    <span className="text-ink-soft">{item.date}</span>
                  </div>
                  <div className="text-ink-soft">{item.note}</div>
                </div>
              ))}
            </div>
            <Segmented
              value={diff ? 'diff' : 'plain'}
              onChange={(v) => setDiff(v === 'diff')}
              options={[
                { value: 'diff', label: '高亮变更' },
                { value: 'plain', label: '只看文字' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'default-state-trap',
    category: 'handoff',
    name: '「默认态」陷阱',
    en: 'Default State Trap',
    desc: '设计稿只给了默认态，hover、禁用、空、错误全靠猜。',
    code: '/* 交付时要问清：hover / 禁用 / 空 / 错误 */\n/* 缺哪个补哪个，别自己发明 */',
    features: ['交付', '状态'],
    Demo: () => {
      const [full, setFull] = useState(false);
      const states = full
        ? ['默认', 'hover', '按下', '禁用', '加载', '错误']
        : ['默认', 'hover', '按下', '禁用'];

      return (
        <Stage hint="切换后看少了哪几个状态">
          <div className="flex flex-col items-center gap-2">
            <div className="flex flex-wrap justify-center gap-1.5" style={{ width: 200 }}>
              {states.map((s) => (
                <span
                  key={s}
                  className={cn(
                    'rounded-[3px] border-[1.5px] px-1.5 text-[9px] leading-5',
                    s === '默认' ? 'border-ink bg-surface/60' : 'border-dashed border-warm-gray text-ink-soft',
                  )}
                >
                  {s}
                </span>
              ))}
              {full
                ? null
                : ['加载', '错误'].map((s) => (
                    <span
                      key={s}
                      className="rounded-[3px] border-[1.5px] border-dashed border-accent px-1.5 text-[9px] leading-5 text-accent"
                    >
                      ?{s}
                    </span>
                  ))}
            </div>
            <Segmented
              value={full ? 'full' : 'partial'}
              onChange={(v) => setFull(v === 'full')}
              options={[
                { value: 'partial', label: '只给默认态' },
                { value: 'full', label: '状态齐全' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'watermark',
    category: 'handoff',
    name: '水印',
    en: 'Watermark',
    desc: '叠加在内容上防搬运的标识；不能影响阅读和点击。',
    code: 'position: absolute;\nopacity: 0.12;\npointer-events: none;',
    features: ['交付', '颜色'],
    Demo: () => (
      <Stage hint="拖滑块调透明度，注意别盖住内容">
        <Playground label="opacity" min={0} max={0.6} step={0.02} initial={0.14} unit="">
          {(v) => (
            <div className="relative w-[200px] overflow-hidden rounded-[4px] border-[1.5px] border-dashed border-warm-gray p-2">
              <div className="space-y-1">
                <div className="h-2.5 w-3/4 rounded-[2px] bg-warm-gray/50" />
                <div className="h-2.5 w-full rounded-[2px] bg-warm-gray/50" />
                <div className="h-2.5 w-2/3 rounded-[2px] bg-warm-gray/50" />
              </div>
              <div
                className="pointer-events-none absolute inset-0 flex items-center justify-center text-[13px] text-ink"
                style={{ opacity: v }}
              >
                仅供内部使用
              </div>
            </div>
          )}
        </Playground>
      </Stage>
    ),
  },
];