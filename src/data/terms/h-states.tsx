import { useEffect, useState } from 'react';
import type { Term } from '@/types';
import { cn } from '@/lib/cn';
import { Stage } from '@/components/sketch';

export const STATE_TERMS: Term[] = [
  {
    id: 'default',
    category: 'states',
    name: '默认',
    en: 'Default',
    desc: '没人碰它时的样子，是其它所有状态的地基。',
    code: '/* 无伪类 */\n.button { background: rgb(var(--c-paper)); }   /* 用中性色 token */',
    features: ['状态'],
    Demo: () => (
      <Stage hint="这是还没被碰过的样子">
        <button type="button" className="sketch bg-surface/60 px-3 py-1 text-[11px] leading-5">
          默认态
        </button>
      </Stage>
    ),
  },
  {
    id: 'hover',
    category: 'states',
    name: '悬停',
    en: 'Hover',
    desc: '鼠标移到元素上方时的反馈，只改颜色/描边，不改布局。',
    code: '.button:hover { background: rgb(var(--c-mist-blue) / 0.4); }   /* hover 提一档 */',
    features: ['状态'],
    Demo: () => (
      <Stage hint="把鼠标移到按钮上">
        <div className="flex items-end gap-3">
          <button type="button" className="sketch bg-surface/60 px-3 py-1 text-[11px] leading-5">
            默认
          </button>
          <button
            type="button"
            className="sketch bg-surface/60 px-3 py-1 text-[11px] leading-5 transition-colors hover:border-accent hover:bg-mist-blue/40"
          >
            悬停我
          </button>
        </div>
      </Stage>
    ),
  },
  {
    id: 'focus',
    category: 'states',
    name: '聚焦 / 焦点环',
    en: 'Focus / Focus Ring',
    desc: '键盘 Tab 到元素上时的焦点标记；只能用 :focus-visible 触发。',
    code: '.button:focus-visible {\n  outline: 2px solid rgb(var(--c-accent));\n  outline-offset: 2px;\n}',
    features: ['状态'],
    Demo: () => (
      <Stage hint="按 Tab 键，或点一下按钮">
        <button
          type="button"
          className="sketch bg-surface/60 px-3 py-1 text-[11px] leading-5 outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          聚焦我
        </button>
      </Stage>
    ),
  },
  {
    id: 'active',
    category: 'states',
    name: '按下',
    en: 'Active / Pressed',
    desc: '鼠标按下还没松开的那一瞬间，颜色再深一档。',
    code: '.button:active { background: rgb(var(--c-mist-blue) / 0.7); }   /* 比 hover 再深一档 */',
    features: ['状态'],
    Demo: () => (
      <Stage hint="按住按钮不要松开">
        <button
          type="button"
          className="sketch bg-surface/60 px-3 py-1 text-[11px] leading-5 transition-colors hover:bg-mist-blue/30 active:bg-mist-blue/70"
        >
          按住我
        </button>
      </Stage>
    ),
  },
  {
    id: 'selected',
    category: 'states',
    name: '选中',
    en: 'Selected',
    desc: '被选中，和「鼠标经过」不是一回事；选中要能持久保留。',
    code: 'aria-selected="true"',
    features: ['状态'],
    Demo: () => {
      const [selected, setSelected] = useState('列表项二');

      return (
        <Stage hint="点一下，选中会留在那儿">
          <div className="w-[200px] space-y-1">
            {['列表项一', '列表项二', '列表项三'].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setSelected(item)}
                className={cn(
                  'block w-full rounded-[3px] border-[1.5px] px-2 py-1 text-left text-[10px] transition-colors',
                  selected === item
                    ? 'border-accent bg-mint/40'
                    : 'border-transparent hover:border-warm-gray',
                )}
              >
                {item}
              </button>
            ))}
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'disabled',
    category: 'states',
    name: '禁用',
    en: 'Disabled',
    desc: '不可操作也不响应点击；要看得出来「现在不能用」。',
    code: ':disabled { opacity: 0.5; cursor: not-allowed; }',
    features: ['状态'],
    Demo: () => (
      <Stage hint="禁用那个点不动">
        <div className="flex items-end gap-3">
          <button type="button" className="sketch bg-surface/60 px-3 py-1 text-[11px] leading-5">
            可用
          </button>
          <button
            type="button"
            disabled
            className="sketch cursor-not-allowed border-dashed bg-warm-gray/25 px-3 py-1 text-[11px] leading-5 text-warm-gray"
          >
            禁用
          </button>
        </div>
      </Stage>
    ),
  },
  {
    id: 'readonly',
    category: 'states',
    name: '只读',
    en: 'Readonly',
    desc: '看得见但不能改；和禁用不同，只读仍可选中、可复制。',
    code: 'readonly\n/* 或 */\naria-readonly="true"',
    features: ['状态', '表单控件'],
    Demo: () => (
      <Stage hint="只读框能选中文本，但改不了">
        <input
          readOnly
          value="只读内容"
          className="sketch h-8 w-[200px] bg-warm-gray/20 px-2 text-[10px] text-ink-soft outline-none"
        />
      </Stage>
    ),
  },
  {
    id: 'loading',
    category: 'states',
    name: '加载',
    en: 'Loading',
    desc: '数据还在路上；按钮要禁用，避免重复提交。',
    code: 'aria-busy="true"',
    features: ['状态', '动效'],
    Demo: () => {
      const [loading, setLoading] = useState(false);

      useEffect(() => {
        if (!loading) return;
        const timer = setTimeout(() => setLoading(false), 1400);
        return () => clearTimeout(timer);
      }, [loading]);

      return (
        <Stage hint="点「提交」，按钮会转 1.4 秒">
          <button
            type="button"
            onClick={() => setLoading(true)}
            disabled={loading}
            className="sketch flex h-8 min-w-[92px] items-center justify-center gap-1.5 bg-surface/60 px-3 text-[11px] leading-5 disabled:text-ink-soft"
          >
            {loading ? (
              <>
                <span className="h-3.5 w-3.5 animate-spin rounded-full border-[1.5px] border-ink border-t-transparent" />
                提交中
              </>
            ) : (
              '提交'
            )}
          </button>
        </Stage>
      );
    },
  },
  {
    id: 'error',
    category: 'states',
    name: '错误',
    en: 'Error',
    desc: '出错了或校验没通过；要说明原因，不能只标红。',
    code: 'aria-invalid="true"\n.error-text { color: rgb(var(--c-accent)); }',
    features: ['状态', '表单控件'],
    Demo: () => (
      <Stage>
        <div className="w-[200px]">
          <div className="sketch border-accent bg-lotus/20 px-2 py-1 text-[10px]">输入有误</div>
          <div className="mt-1 text-[9px] text-accent">该项不能为空</div>
        </div>
      </Stage>
    ),
  },
  {
    id: 'focus-order',
    category: 'states',
    name: '焦点顺序',
    en: 'Focus Order',
    desc: '按 Tab 时焦点依次落在哪些元素上；顺序由 DOM 顺序决定。',
    code: '/* 顺序由 DOM 顺序决定 */\n/* 不要滥用 tabindex 正数 */',
    features: ['状态'],
    Demo: () => (
      <Stage hint="按 Tab 键，焦点会依次往后走">
        <div className="flex items-center gap-2">
          {['一', '二', '三'].map((label) => (
            <button
              key={label}
              type="button"
              className="sketch bg-surface/60 px-2.5 py-1 text-[10px] leading-5 outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {label}
            </button>
          ))}
        </div>
      </Stage>
    ),
  },
  {
    id: 'unread-badge',
    category: 'states',
    name: '未读角标',
    en: 'Unread Badge',
    desc: '数字或红点，提示还有多少条没看；超过 99 显示 99+。',
    code: '<span class="badge">{count > 99 ? "99+" : count}</span>',
    features: ['状态', '容器'],
    Demo: () => {
      const [count, setCount] = useState(3);

      return (
        <Stage hint="点图标，未读数会加一">
          <div className="flex flex-col items-center gap-2">
            <div className="relative">
              <div className="sketch flex h-9 w-9 items-center justify-center bg-mist-blue/30 text-[13px]">🔔</div>
              {count > 0 ? (
                <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full border-[1.5px] border-ink bg-accent px-1 text-[8px] leading-none text-paper">
                  {count > 99 ? '99+' : count}
                </span>
              ) : null}
            </div>
            <button
              type="button"
              onClick={() => setCount((c) => c + 1)}
              className="rounded-full border-[1.5px] border-ink px-2 text-[9px] leading-4"
            >
              来一条
            </button>
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'selected-row',
    category: 'states',
    name: '选中行',
    en: 'Selected Row',
    desc: '表格里被勾选或当前定位的那一行，整行都要有反馈。',
    code: 'tr[aria-selected="true"] { background: rgb(var(--c-mist-blue) / 0.35); }',
    features: ['状态', '多元素'],
    Demo: () => {
      const [selected, setSelected] = useState(1);
      const rows = ['未选中', '已选中', '未选中'];

      return (
        <Stage hint="点某一行">
          <div className="w-[210px] overflow-hidden rounded-[4px] border-[1.5px] border-ink">
            <div className="flex bg-warm-gray/30 px-2 py-1 text-[9px] text-ink-soft">
              <span className="w-4" />
              <span className="flex-1">名称</span>
            </div>
            {rows.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setSelected(i)}
                className={cn(
                  'flex w-full items-center px-2 py-1 text-left text-[10px] transition-colors',
                  i > 0 && 'border-t-[1.5px] border-warm-gray',
                  selected === i ? 'bg-mist-blue/30' : 'hover:bg-warm-gray/20',
                )}
              >
                <span className="w-4">{selected === i ? '✓' : '·'}</span>
                <span className="flex-1">{rows[i]}</span>
              </button>
            ))}
          </div>
        </Stage>
      );
    },
  },
];