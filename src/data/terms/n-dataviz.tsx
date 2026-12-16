import { useState } from 'react';
import type { Term } from '@/types';
import { cn } from '@/lib/cn';
import { Segmented, Stage } from '@/components/sketch';

const MONTHS = ['1月', '2月', '3月', '4月', '5月', '6月'];
const VALUES = [42, 68, 51, 86, 63, 94];
const SERIES_B = [28, 44, 36, 58, 40, 66];
const MAX = 100;

export const DATAVIZ_TERMS: Term[] = [
  {
    id: 'axis',
    category: 'dataviz',
    name: '坐标轴',
    en: 'Axis',
    desc: '横轴放类别、纵轴放数值；刻度要均匀，别只画线不标数。',
    code: '<line class="axis" x1="0" y1="0" x2="0" y2="200" />\n<text class="tick">0 / 50 / 100</text>',
    features: ['图表'],
    Demo: () => {
      const [show, setShow] = useState(true);

      return (
        <Stage hint="关掉坐标轴，看还读不读得出数值">
          <div className="flex flex-col items-center gap-2">
            <div className="flex h-[88px] items-end gap-2">
              <div className="flex h-full flex-col justify-between pb-4 text-[7px] text-ink-soft">
                {show ? (
                  <>
                    <span>100</span>
                    <span>50</span>
                    <span>0</span>
                  </>
                ) : (
                  <>
                    <span />
                    <span />
                    <span />
                  </>
                )}
              </div>
              <div
                className={cn(
                  'flex h-full items-end gap-1.5 border-b-[1.5px] pl-1.5',
                  show ? 'border-ink' : 'border-transparent',
                )}
              >
                {VALUES.map((v, i) => (
                  <div
                    key={MONTHS[i]}
                    className="w-4 rounded-t-[2px] border-[1.5px] border-b-0 border-ink bg-mist-blue/50"
                    style={{ height: `${(v / MAX) * 68}px` }}
                  />
                ))}
              </div>
            </div>
            <div className="flex gap-1.5 pl-9">
              {MONTHS.map((m) => (
                <span key={m} className="w-4 text-center text-[7px] text-ink-soft">
                  {show ? m : '·'}
                </span>
              ))}
            </div>
            <Segmented
              value={show ? 'on' : 'off'}
              onChange={(v) => setShow(v === 'on')}
              options={[
                { value: 'on', label: '显示坐标轴' },
                { value: 'off', label: '隐藏' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'gridline',
    category: 'dataviz',
    name: '网格线',
    en: 'Gridline',
    desc: '帮眼睛对齐数值的参考线；要淡，不能比数据还抢眼。',
    code: 'stroke: rgb(var(--c-warm-gray));\nstroke-dasharray: 4 4;',
    features: ['图表'],
    Demo: () => {
      const [show, setShow] = useState(true);

      return (
        <Stage hint="切换后看线是不是比柱子还重">
          <div className="flex flex-col items-center gap-2">
            <div className="relative flex h-[88px] items-end gap-1.5 border-b-[1.5px] border-ink pb-0 pl-1.5">
              {show
                ? [0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="absolute inset-x-0 border-t-[1.5px] border-dashed border-warm-gray"
                      style={{ bottom: `${i * 28 + 4}px` }}
                    />
                  ))
                : null}
              {VALUES.map((v, i) => (
                <div
                  key={MONTHS[i]}
                  className="relative w-4 rounded-t-[2px] border-[1.5px] border-b-0 border-ink bg-mint/50"
                  style={{ height: `${(v / MAX) * 68}px` }}
                />
              ))}
            </div>
            <Segmented
              value={show ? 'on' : 'off'}
              onChange={(v) => setShow(v === 'on')}
              options={[
                { value: 'on', label: '有网格线' },
                { value: 'off', label: '无网格线' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'legend',
    category: 'dataviz',
    name: '图例',
    en: 'Legend',
    desc: '说明每种颜色代表什么；点图例通常能切换该系列的显隐。',
    code: '{/* 图例可点击，控制系列显隐 */}\n<button aria-pressed={visible}>系列 A</button>',
    features: ['图表', '颜色'],
    Demo: () => {
      const [a, setA] = useState(true);
      const [b, setB] = useState(true);

      return (
        <Stage hint="点图例，对应的柱子会消失">
          <div className="flex flex-col items-center gap-2">
            <div className="flex h-[76px] items-end gap-2">
              {VALUES.map((v, i) => (
                <div key={MONTHS[i]} className="flex items-end gap-0.5">
                  <div
                    className={cn(
                      'w-3 rounded-t-[2px] border-[1.5px] border-b-0 border-ink bg-mist-blue/60 transition-all',
                      !a && 'w-0 border-0',
                    )}
                    style={{ height: a ? `${(v / MAX) * 60}px` : 0 }}
                  />
                  <div
                    className={cn(
                      'w-3 rounded-t-[2px] border-[1.5px] border-b-0 border-ink bg-apricot/60 transition-all',
                      !b && 'w-0 border-0',
                    )}
                    style={{ height: b ? `${(SERIES_B[i] / MAX) * 60}px` : 0 }}
                  />
                </div>
              ))}
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setA((v) => !v)}
                aria-pressed={a}
                className={cn('flex items-center gap-1 text-[9px]', !a && 'opacity-40')}
              >
                <span className="h-2.5 w-2.5 rounded-[1px] border-[1.5px] border-ink bg-mist-blue/60" />
                系列 A
              </button>
              <button
                type="button"
                onClick={() => setB((v) => !v)}
                aria-pressed={b}
                className={cn('flex items-center gap-1 text-[9px]', !b && 'opacity-40')}
              >
                <span className="h-2.5 w-2.5 rounded-[1px] border-[1.5px] border-ink bg-apricot/60" />
                系列 B
              </button>
            </div>
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'data-label',
    category: 'dataviz',
    name: '数据标签',
    en: 'Data Label',
    desc: '直接标在图形上的数值；多了会挤，通常只在重点处标。',
    code: '<text x={x} y={y - 4}>{value}</text>',
    features: ['图表', '文字'],
    Demo: () => {
      const [show, setShow] = useState(true);

      return (
        <Stage hint="切换后看标了值会不会太挤">
          <div className="flex flex-col items-center gap-2">
            <div className="flex h-[88px] items-end gap-2 border-b-[1.5px] border-ink">
              {VALUES.map((v, i) => (
                <div key={MONTHS[i]} className="flex w-5 flex-col items-center justify-end">
                  {show ? <span className="mb-0.5 text-[7px] text-accent">{v}</span> : null}
                  <div
                    className="w-4 rounded-t-[2px] border-[1.5px] border-b-0 border-ink bg-lotus/40"
                    style={{ height: `${(v / MAX) * 60}px` }}
                  />
                </div>
              ))}
            </div>
            <Segmented
              value={show ? 'on' : 'off'}
              onChange={(v) => setShow(v === 'on')}
              options={[
                { value: 'on', label: '标数值' },
                { value: 'off', label: '不标' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'chart-tooltip',
    category: 'dataviz',
    name: '图表提示框',
    en: 'Chart Tooltip',
    desc: '悬停某个数据点时浮出的详情；要跟着点走，别挡住旁边。',
    code: 'onMouseEnter={(e) => showTip(e, datum)}',
    features: ['图表', '浮层'],
    Demo: () => {
      const [active, setActive] = useState<number | null>(2);

      return (
        <Stage hint="把鼠标移到柱子上">
          <div className="flex h-[92px] items-end gap-2 border-b-[1.5px] border-ink">
            {VALUES.map((v, i) => (
              <div key={MONTHS[i]} className="relative flex w-6 justify-center">
                {active === i ? (
                  <div className="anim-pop absolute -top-1 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-[3px] border-[1.5px] border-ink bg-paper px-1.5 py-0.5 text-[8px] leading-3">
                    {MONTHS[i]} · {v}
                  </div>
                ) : null}
                <div
                  onMouseEnter={() => setActive(i)}
                  className={cn(
                    'w-4 cursor-pointer rounded-t-[2px] border-[1.5px] border-b-0 border-ink transition-colors',
                    active === i ? 'bg-accent/50' : 'bg-mist-blue/50',
                  )}
                  style={{ height: `${(v / MAX) * 64}px` }}
                />
              </div>
            ))}
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'bar-chart',
    category: 'dataviz',
    name: '柱状图',
    en: 'Bar Chart',
    desc: '用长度比较大小；柱子从零基线起，间距要一致。',
    code: 'rect.height = (value / max) * chartHeight;',
    features: ['图表'],
    Demo: () => (
      <Stage replay hint="点「重播」看柱子从下往上长">
        <div className="flex h-[96px] items-end gap-2.5 border-b-[1.5px] border-ink">
          {VALUES.map((v, i) => (
            <div
              key={MONTHS[i]}
              className="anim-grow w-5 rounded-t-[3px] border-[1.5px] border-b-0 border-ink bg-mist-blue/50"
              style={{ height: `${(v / MAX) * 72}px`, animationDelay: `${i * 60}ms` }}
            />
          ))}
        </div>
      </Stage>
    ),
  },
  {
    id: 'line-chart',
    category: 'dataviz',
    name: '折线图',
    en: 'Line Chart',
    desc: '看趋势用；点要落在横轴刻度上，线别拐得太随意。',
    code: '<polyline points={points} fill="none"\n  stroke="rgb(var(--c-accent))" strokeWidth="1.5" />',
    features: ['图表'],
    Demo: () => {
      const [active, setActive] = useState<number | null>(null);
      const points = VALUES.map((v, i) => `${12 + i * 32},${80 - (v / MAX) * 64}`).join(' ');

      return (
        <Stage replay hint="线会自己画出来，鼠标停在点上读数">
          <div className="relative">
            <svg viewBox="0 0 184 88" className="h-[88px] w-[184px]" fill="none">
              <line x1="8" y1="80" x2="176" y2="80" stroke="rgb(var(--c-warm-gray))" strokeWidth={1.5} />
              <polyline
                points={points}
                stroke="rgb(var(--c-accent))"
                strokeWidth={1.5}
                strokeLinejoin="round"
                className="anim-draw"
              />
              {VALUES.map((v, i) => (
                <circle
                  key={MONTHS[i]}
                  cx={12 + i * 32}
                  cy={80 - (v / MAX) * 64}
                  r={active === i ? 3.5 : 2.5}
                  fill="rgb(var(--c-paper))"
                  stroke="rgb(var(--c-accent))"
                  strokeWidth={1.5}
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                />
              ))}
            </svg>
            {active !== null ? (
              <div className="absolute -top-1 left-1/2 -translate-x-1/2 rounded-[3px] border-[1.5px] border-ink bg-paper px-1.5 text-[8px] leading-4">
                {MONTHS[active]} · {VALUES[active]}
              </div>
            ) : null}
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'donut-chart',
    category: 'dataviz',
    name: '环形图',
    en: 'Donut Chart',
    desc: '看占比用；只适合少量类别，中间留白放总数。',
    code: 'stroke-dasharray={`${part} ${circumference}`}\nstroke-dashoffset={offset}',
    features: ['图表', '颜色'],
    Demo: () => {
      const parts = [
        { label: '直接访问', value: 46, tone: 'rgb(var(--c-mist-blue))' },
        { label: '搜索', value: 30, tone: 'rgb(var(--c-mint))' },
        { label: '社交', value: 24, tone: 'rgb(var(--c-apricot))' },
      ];
      const [active, setActive] = useState<number | null>(null);
      const circumference = 2 * Math.PI * 30;
      let offset = 0;

      return (
        <Stage hint="鼠标移到某一段，中间显示它的占比">
          <div className="flex items-center gap-4">
            <div className="relative">
              <svg viewBox="0 0 80 80" className="h-20 w-20 -rotate-90">
                {parts.map((p, i) => {
                  const length = (p.value / 100) * circumference;
                  const dash = `${length} ${circumference - length}`;
                  const current = offset;
                  offset += length;
                  return (
                    <circle
                      key={p.label}
                      cx="40"
                      cy="40"
                      r="30"
                      fill="none"
                      stroke={p.tone}
                      strokeWidth={active === i ? 14 : 11}
                      strokeDasharray={dash}
                      strokeDashoffset={-current}
                      onMouseEnter={() => setActive(i)}
                      onMouseLeave={() => setActive(null)}
                      className="cursor-pointer transition-all"
                    />
                  );
                })}
              </svg>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-[13px] leading-4">{active === null ? '100%' : `${parts[active].value}%`}</span>
                <span className="text-[7px] text-ink-soft">{active === null ? '总量' : parts[active].label}</span>
              </div>
            </div>
            <div className="space-y-1">
              {parts.map((p, i) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => setActive(active === i ? null : i)}
                  className={cn('flex items-center gap-1.5 text-[9px]', active === i && 'text-accent')}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-[1px] border-[1.5px] border-ink"
                    style={{ background: p.tone }}
                  />
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </Stage>
      );
    },
  },
];