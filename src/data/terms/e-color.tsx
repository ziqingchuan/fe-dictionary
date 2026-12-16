import { useState } from 'react';
import type { Term } from '@/types';
import { cn } from '@/lib/cn';
import { Playground, Segmented, Sketch, Stage } from '@/components/sketch';

/** hsl 转 hex，用来在「颜色格式」里同步显示三种写法 */
function hslToHex(h: number, s: number, l: number) {
  const a = (s * Math.min(l, 1 - l)) / 100;
  const channel = (n: number) => {
    const k = (n + h / 30) % 12;
    const value = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * value)
      .toString(16)
      .padStart(2, '0');
  };

  return `#${channel(0)}${channel(8)}${channel(4)}`;
}

const SCALE = ['#E3EAF2', '#CBD9E6', '#A9C0D6', '#8AA3BC', '#6B849E', '#4A5A6B'];
const SCALE_STEP = [100, 200, 500, 600, 700, 900];

export const COLOR_TERMS: Term[] = [
  {
    id: 'fill',
    category: 'color',
    name: '颜色填充',
    en: 'Fill',
    desc: '元素内部的背景色；跟描边是两回事，各管各的。',
    code: '/* 颜色走设计 token，不写死色值 */\nbackground-color: rgb(var(--c-mist-blue));',
    features: ['颜色'],
    Demo: () => (
      <Stage>
        <div className="h-[74px] w-[132px] rounded-[4px] border-[1.5px] border-ink bg-mist-blue" />
      </Stage>
    ),
  },
  {
    id: 'solid',
    category: 'color',
    name: '纯色',
    en: 'Solid',
    desc: '单一颜色，没有过渡，是最基础的填充。',
    code: 'background: rgb(var(--c-mint));   /* 色板里的颜色 */',
    features: ['颜色'],
    Demo: () => (
      <Stage>
        <div className="flex gap-2">
          {[
            ['#B4D2C2', '薄荷绿'],
            ['#F3D9BE', '浅杏'],
            ['#EAC7CB', '藕粉'],
          ].map(([hex, name]) => (
            <div key={hex} className="flex flex-col items-center gap-1">
              <div
                className="h-14 w-14 rounded-[4px] border-[1.5px] border-ink"
                style={{ background: hex }}
              />
              <span className="text-[9px] text-ink-soft">{name}</span>
            </div>
          ))}
        </div>
      </Stage>
    ),
  },
  {
    id: 'gradient',
    category: 'color',
    name: '渐变',
    en: 'Gradient',
    desc: '多个颜色平滑过渡；色标决定每种颜色出现在哪个位置。',
    code: '/* 渐变会抢主体，慎用 */\nbackground: linear-gradient(90deg, rgb(var(--c-mist-blue)), rgb(var(--c-mint)));',
    features: ['颜色'],
    Demo: () => (
      <Stage>
        <Playground label="中间色标" min={0} max={100} initial={55} unit="%">
          {(stop) => (
            <div className="flex flex-col items-center gap-1">
              <div
                className="h-[68px] w-[220px] rounded-[4px] border-[1.5px] border-ink"
                style={{
                  background: `linear-gradient(90deg, #A9C0D6 0%, #B4D2C2 ${stop}%, #F3D9BE 100%)`,
                }}
              />
              <div className="flex w-[220px] justify-between text-[9px] text-ink-soft">
                <span>0%</span>
                <span className="text-accent">{stop}%</span>
                <span>100%</span>
              </div>
            </div>
          )}
        </Playground>
      </Stage>
    ),
  },
  {
    id: 'opacity',
    category: 'color',
    name: '不透明度',
    en: 'Opacity',
    desc: '元素整体的透明度，0 全透明、1 全不透明；连边框一起变淡。',
    code: 'opacity: 0.6;',
    features: ['颜色', '状态'],
    Demo: () => (
      <Stage>
        <Playground label="opacity" min={0} max={1} step={0.05} initial={1} unit="">
          {(o) => (
            <div className="relative h-[74px] w-[132px]">
              <div className="absolute inset-0 rounded-[4px] border-[1.5px] border-dashed border-warm-gray" />
              <div
                className="absolute inset-0 rounded-[4px] border-[1.5px] border-ink bg-mist-blue"
                style={{ opacity: o }}
              />
            </div>
          )}
        </Playground>
      </Stage>
    ),
  },
  {
    id: 'blend-mode',
    category: 'color',
    name: '混合模式',
    en: 'Blend Mode',
    desc: '元素颜色与下层颜色怎么混合：正片叠底变深、滤色变浅。',
    code: 'mix-blend-mode: multiply;',
    features: ['颜色'],
    Demo: () => {
      const [mode, setMode] = useState<'normal' | 'multiply' | 'screen'>('multiply');

      return (
        <Stage>
          <div className="flex flex-col items-center gap-2">
            <div className="relative h-[74px] w-[150px] overflow-hidden rounded-[4px] border-[1.5px] border-ink bg-apricot">
              <div
                className={cn(
                  'absolute left-8 top-3 h-11 w-11 rounded-full bg-mist-blue',
                  mode === 'multiply' && 'mix-blend-multiply',
                  mode === 'screen' && 'mix-blend-screen',
                )}
              />
            </div>
            <Segmented
              value={mode}
              onChange={setMode}
              options={[
                { value: 'normal', label: '正常' },
                { value: 'multiply', label: '正片叠底' },
                { value: 'screen', label: '滤色' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'palette-scale',
    category: 'color',
    name: '色板 / 色阶',
    en: 'Palette / Scale',
    desc: '一套从浅到深的颜色梯度，用编号区分深浅。',
    code: '/* token 定义处才有色值，业务代码只写 token 名 */\n--color-primary-100: #E3EAF2;\n--color-primary-500: #A9C0D6;\n--color-primary-900: #4A5A6B;',
    features: ['颜色'],
    Demo: () => {
      const [active, setActive] = useState(2);

      return (
        <Stage hint="点色块，看它对应的 token 编号和色值">
          <div className="w-[240px]">
            <div className="flex overflow-hidden rounded-[4px] border-[1.5px] border-ink">
              {SCALE.map((hex, i) => (
                <button
                  key={hex}
                  type="button"
                  onClick={() => setActive(i)}
                  className={cn('h-11 flex-1 transition-transform', active === i && 'scale-y-110')}
                  style={{ background: hex }}
                  aria-label={`primary-${SCALE_STEP[i]}`}
                />
              ))}
            </div>
            <div className="mt-1 flex justify-between text-[9px] text-ink-soft">
              <span>100</span>
              <span className="text-accent">primary-{SCALE_STEP[active]}</span>
              <span>900</span>
            </div>
            <div className="mt-0.5 text-center font-mono text-[9px] text-ink-soft">{SCALE[active]}</div>
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'semantic-token',
    category: 'color',
    name: '语义色',
    en: 'Semantic Token',
    desc: '用「用途」命名颜色（成功/警告/错误），而不是用颜色本身命名。',
    code: '/* token 定义处：语义名对应到色阶，不直接写颜色本身 */\n--color-success: #7FA98C;\n--color-warning: #D9A96B;\n--color-danger: #C4553F;',
    features: ['颜色', '状态'],
    Demo: () => (
      <Stage>
        <div className="flex flex-wrap justify-center gap-2">
          <Sketch tone="mint" className="px-2 py-1 text-[10px]">
            成功
          </Sketch>
          <Sketch tone="apricot" className="px-2 py-1 text-[10px]">
            警告
          </Sketch>
          <Sketch tone="lotus" className="px-2 py-1 text-[10px]">
            错误
          </Sketch>
          <Sketch tone="mist" className="px-2 py-1 text-[10px]">
            信息
          </Sketch>
        </div>
      </Stage>
    ),
  },
  {
    id: 'contrast-ratio',
    category: 'color',
    name: '对比度',
    en: 'Contrast Ratio',
    desc: '文字与背景的明暗差异，正文建议 ≥ 4.5:1，否则看不清。',
    code: '/* 正文对比度 ≥ 4.5:1（示例色值，业务代码用 token） */\ncolor: #3A3733;\nbackground: #FAF7F1;',
    features: ['颜色', '文字'],
    Demo: () => {
      const [ok, setOk] = useState(true);

      return (
        <Stage hint="切换文字颜色，看还认不认得出来">
          <div className="flex flex-col items-center gap-2">
            <div
              className={cn(
                'w-[212px] rounded-[3px] border-[1.5px] border-ink bg-paper px-2 py-1.5 text-[11px]',
                ok ? 'text-ink' : 'text-warm-gray',
              )}
            >
              对比度足够 4.5:1
            </div>
            <span className={cn('text-[9px]', ok ? 'text-ink-soft' : 'text-accent')}>
              {ok ? '正文对比度 ≈ 9:1，达标' : '对比度 ≈ 1.5:1，远不达标'}
            </span>
            <Segmented
              value={ok ? 'ok' : 'bad'}
              onChange={(v) => setOk(v === 'ok')}
              options={[
                { value: 'ok', label: '达标' },
                { value: 'bad', label: '不达标' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'color-format',
    category: 'color',
    name: '颜色格式',
    en: 'HEX / RGB / HSL',
    desc: '同一个颜色的三种写法；HSL 更方便调深浅和饱和度。',
    code: 'color: #A9C0D6;\ncolor: rgb(169 192 214);\ncolor: hsl(210 32% 75%);',
    features: ['颜色'],
    Demo: () => (
      <Stage>
        <Playground label="色相 hue" min={0} max={360} initial={210} unit="°">
          {(hue) => {
            const hex = hslToHex(hue, 32, 75);

            return (
              <div className="flex flex-col items-center gap-1.5">
                <div
                  className="h-14 w-[132px] rounded-[4px] border-[1.5px] border-ink"
                  style={{ background: hex }}
                />
                <div className="w-[190px] space-y-0.5 font-mono text-[9px] text-ink-soft">
                  <div>HEX {hex}</div>
                  <div>RGB {hslToRgbString(hue)}</div>
                  <div>HSL hsl({hue} 32% 75%)</div>
                </div>
              </div>
            );
          }}
        </Playground>
      </Stage>
    ),
  },
];

/** 把 hsl(色相, 32%, 75%) 换算成 rgb 字符串，仅用于展示 */
function hslToRgbString(h: number) {
  const hex = hslToHex(h, 32, 75);
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);

  return `rgb(${r} ${g} ${b})`;
}