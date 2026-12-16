import { useEffect, useState } from 'react';
import type { Term } from '@/types';
import { cn } from '@/lib/cn';
import { Playground, Segmented, Sketch, Stage } from '@/components/sketch';

const SEARCH_ITEMS = ['苹果', '香蕉', '橘子', '西瓜', '葡萄'];

export const COMPONENT_TERMS: Term[] = [
  {
    id: 'button',
    category: 'components',
    name: '按钮',
    en: 'Button',
    desc: '触发一个动作；按重要程度分主按钮、次按钮、文字按钮、图标按钮。',
    code: '<button class="h-9 rounded-md border-[1.5px] px-4 text-[13px]">\n  确定\n</button>',
    features: ['表单控件', '状态'],
    Demo: () => {
      const [clicked, setClicked] = useState('');

      return (
        <Stage hint="四个都点一下">
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setClicked('主按钮')}
                className="sketch bg-mist-blue/50 px-3 py-1 text-[11px] leading-5 transition-colors hover:bg-mist-blue/70"
              >
                主按钮
              </button>
              <button
                type="button"
                onClick={() => setClicked('次按钮')}
                className="sketch bg-surface/60 px-3 py-1 text-[11px] leading-5 transition-colors hover:bg-warm-gray/30"
              >
                次按钮
              </button>
              <button
                type="button"
                onClick={() => setClicked('文字按钮')}
                className="px-1 text-[11px] leading-5 text-ink-soft underline transition-colors hover:text-ink"
              >
                文字按钮
              </button>
              <button
                type="button"
                aria-label="更多操作"
                onClick={() => setClicked('图标按钮')}
                className="sketch flex h-7 w-7 items-center justify-center bg-surface/60 text-[12px] leading-none transition-colors hover:bg-warm-gray/30"
              >
                ⋯
              </button>
            </div>
            <span className="text-[9px] text-accent">{clicked ? `点了「${clicked}」` : '还没点'}</span>
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'input',
    category: 'components',
    name: '输入框',
    en: 'Input / Textarea',
    desc: '单行输入用 input，多行用 textarea；聚焦时要有明显反馈。',
    code: '<input class="h-9 rounded-md border-[1.5px] px-3" />\n<textarea class="rounded-md border-[1.5px] p-3" />',
    features: ['表单控件'],
    Demo: () => (
      <Stage hint="两个都能直接打字">
        <div className="w-[220px] space-y-2">
          <input
            placeholder="单行输入"
            className="sketch h-8 w-full bg-surface/60 px-2 text-[11px] outline-none placeholder:text-warm-gray focus:border-accent"
          />
          <textarea
            placeholder="多行输入"
            rows={2}
            className="sketch w-full resize-none bg-surface/60 px-2 py-1 text-[11px] outline-none placeholder:text-warm-gray focus:border-accent"
          />
        </div>
      </Stage>
    ),
  },
  {
    id: 'search',
    category: 'components',
    name: '搜索框',
    en: 'Search',
    desc: '带搜索图标的输入框，输入时实时过滤下面列表。',
    code: '<div class="relative">\n  <Search class="absolute left-2 top-2 h-4 w-4" />\n  <input class="h-9 w-full pl-8" />\n</div>',
    features: ['表单控件', '图标'],
    Demo: () => {
      const [q, setQ] = useState('');
      const list = SEARCH_ITEMS.filter((item) => item.includes(q.trim()));

      return (
        <Stage hint="输入「西」试试">
          <div className="w-[210px]">
            <div className="sketch flex h-8 items-center gap-1.5 bg-surface/60 px-2">
              <svg
                viewBox="0 0 16 16"
                className="h-3.5 w-3.5 shrink-0 text-ink-soft"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <circle cx="7" cy="7" r="4.5" />
                <path d="M10.5 10.5 14 14" strokeLinecap="round" />
              </svg>
              <input
                value={q}
                onChange={(event) => setQ(event.target.value)}
                placeholder="搜索"
                className="w-full bg-transparent text-[11px] outline-none placeholder:text-warm-gray"
              />
            </div>
            <div className="mt-1 space-y-0.5">
              {list.length === 0 ? (
                <div className="text-[9px] text-ink-soft">没有匹配项</div>
              ) : (
                list.map((item) => (
                  <div key={item} className="rounded-[3px] px-2 py-[1px] text-[10px] hover:bg-mist-blue/30">
                    {item}
                  </div>
                ))
              )}
            </div>
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'select',
    category: 'components',
    name: '下拉选择',
    en: 'Select / Dropdown',
    desc: '点开一个浮层，从里面选一个值；选项多的时候要能搜索。',
    code: '<select class="h-9 rounded-md border-[1.5px] px-3">\n  <option>选项一</option>\n</select>',
    features: ['表单控件', '浮层'],
    Demo: () => {
      const [value, setValue] = useState('选项一');

      return (
        <Stage hint="点开选一个">
          <div className="flex flex-col items-center gap-2">
            <select
              value={value}
              onChange={(event) => setValue(event.target.value)}
              className="sketch h-8 w-[190px] bg-surface/60 px-2 text-[11px] outline-none focus:border-accent"
            >
              <option>选项一</option>
              <option>选项二</option>
              <option>选项三</option>
            </select>
            <span className="text-[9px] text-ink-soft">当前选中：{value}</span>
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'menu',
    category: 'components',
    name: '菜单',
    en: 'Menu',
    desc: '一组操作项，通常从「更多」按钮唤出；危险操作放最后并标红。',
    code: '<div role="menu">\n  <button role="menuitem">重命名</button>\n  <button role="menuitem">删除</button>\n</div>',
    features: ['浮层', '多元素'],
    Demo: () => {
      const [open, setOpen] = useState(false);
      const [done, setDone] = useState('');

      return (
        <Stage hint="点「更多」展开菜单">
          <div className="flex flex-col items-center gap-2">
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className="sketch bg-surface/60 px-2.5 py-1 text-[11px] leading-5"
              >
                更多
              </button>
              {open ? (
                <div className="sketch absolute left-0 top-8 z-10 w-[124px] bg-paper px-1 py-1 text-[10px]">
                  {['重命名', '复制', '删除'].map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        setDone(item);
                        setOpen(false);
                      }}
                      className={cn(
                        'block w-full rounded-[3px] px-1.5 py-[2px] text-left hover:bg-warm-gray/30',
                        item === '删除' && 'text-accent',
                      )}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
            <span className="text-[9px] text-accent">{done ? `执行了「${done}」` : '菜单未展开'}</span>
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'checkbox-radio',
    category: 'components',
    name: '复选框 / 单选',
    en: 'Checkbox / Radio',
    desc: '复选框可以多选；单选一组里只能选一个。',
    code: '<input type="checkbox" />\n<input type="radio" name="a" />',
    features: ['表单控件'],
    Demo: () => {
      const [checked, setChecked] = useState<string[]>(['邮件']);
      const [plan, setPlan] = useState('月');

      const toggle = (item: string) =>
        setChecked((prev) => (prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]));

      return (
        <Stage hint="复选框可多选，单选只能选一个">
          <div className="w-[210px] space-y-2 text-[10px]">
            <div className="flex flex-wrap gap-2">
              {['邮件', '短信', '电话'].map((item) => (
                <label key={item} className="flex items-center gap-1">
                  <input
                    type="checkbox"
                    checked={checked.includes(item)}
                    onChange={() => toggle(item)}
                    className="h-3.5 w-3.5 accent-accent"
                  />
                  {item}
                </label>
              ))}
            </div>
            <div className="flex gap-2">
              {['月', '季', '年'].map((item) => (
                <label key={item} className="flex items-center gap-1">
                  <input
                    type="radio"
                    name="plan"
                    checked={plan === item}
                    onChange={() => setPlan(item)}
                    className="h-3.5 w-3.5 accent-accent"
                  />
                  {item}付
                </label>
              ))}
            </div>
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'switch',
    category: 'components',
    name: '开关',
    en: 'Switch',
    desc: '二元状态，一点就生效；要有可访问名，不能只画一个圆点。',
    code: '<button role="switch" aria-checked={on} aria-label="自动保存">…</button>',
    features: ['表单控件', '状态'],
    Demo: () => {
      const [on, setOn] = useState(true);

      return (
        <Stage hint="点开关，状态立刻切换">
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-ink-soft">自动保存</span>
            <button
              type="button"
              role="switch"
              aria-checked={on}
              aria-label="自动保存"
              onClick={() => setOn((value) => !value)}
              className={cn(
                'sketch flex h-5 w-9 items-center px-0.5 transition-colors',
                on ? 'bg-mint/60' : 'bg-warm-gray/40',
              )}
            >
              <span
                className={cn(
                  'h-4 w-4 rounded-full border-[1.5px] border-ink bg-paper transition-transform',
                  on ? 'translate-x-4' : 'translate-x-0',
                )}
              />
            </button>
            <span className="text-[9px] text-ink-soft">{on ? '开' : '关'}</span>
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'segmented',
    category: 'components',
    name: '分段控制器',
    en: 'Segmented Control',
    desc: '几个互斥选项里选一个；它是「多选一」，不是标签页。',
    code: '<div role="group" aria-label="统计周期">\n  <button aria-pressed={active === "周"}>周</button>\n</div>',
    features: ['表单控件', '状态'],
    Demo: () => {
      const [tab, setTab] = useState<'日' | '周' | '月'>('周');

      return (
        <Stage hint="切换周期，同一块数据换口径">
          <div className="flex flex-col items-center gap-2">
            <Segmented
              value={tab}
              onChange={setTab}
              options={[
                { value: '日', label: '日' },
                { value: '周', label: '周' },
                { value: '月', label: '月' },
              ]}
            />
            <span className="text-[10px] text-ink-soft">按「{tab}」统计</span>
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'tag',
    category: 'components',
    name: '标签',
    en: 'Tag',
    desc: '给内容打一个分类或状态标记；标签本身不可删除，可删除的叫 chip。',
    code: '<span class="rounded-full border-[1.5px] px-2 text-[11px]">\n  标签\n</span>',
    features: ['容器', '颜色'],
    Demo: () => (
      <Stage hint="标签只做分类，点它不删除">
        <div className="flex max-w-[220px] flex-wrap justify-center gap-1.5">
          <Sketch tone="mist" className="rounded-full px-2 py-[1px] text-[10px] leading-4">
            设计
          </Sketch>
          <Sketch tone="mint" className="rounded-full px-2 py-[1px] text-[10px] leading-4">
            前端
          </Sketch>
          <Sketch tone="apricot" className="rounded-full px-2 py-[1px] text-[10px] leading-4">
            待评审
          </Sketch>
        </div>
      </Stage>
    ),
  },
  {
    id: 'chip',
    category: 'components',
    name: '可删除标签',
    en: 'Chip',
    desc: '可以删掉的标记，常见于输入框里已选的筛选项；删除按钮要有可访问名。',
    code: '<span class="inline-flex items-center gap-1">\n  标签\n  <button aria-label="删除 标签">×</button>\n</span>',
    features: ['表单控件', '可交互'],
    Demo: () => {
      const [tags, setTags] = useState(['设计', '前端', '还原', '走查']);

      return (
        <Stage hint="点标签上的 × 可以删掉">
          <div className="flex max-w-[220px] flex-wrap justify-center gap-1.5">
            {tags.length === 0 ? (
              <span className="text-[10px] text-ink-soft">标签都删光了</span>
            ) : (
              tags.map((tag) => (
                <span
                  key={tag}
                  className="sketch flex items-center gap-1 rounded-full bg-mint/30 px-2 py-[1px] text-[10px] leading-4"
                >
                  {tag}
                  <button
                    type="button"
                    aria-label={`删除 ${tag}`}
                    onClick={() => setTags((previous) => previous.filter((item) => item !== tag))}
                    className="text-ink-soft hover:text-accent"
                  >
                    ×
                  </button>
                </span>
              ))
            )}
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'badge',
    category: 'components',
    name: '角标',
    en: 'Badge',
    desc: '挂在图标或头像上的数字 / 圆点，表示数量或状态；超过 99 通常显示 99+。',
    code: '<span class="absolute -right-1.5 -top-1.5 rounded-full px-1">\n  {count > 99 ? "99+" : count}\n</span>',
    features: ['状态', '图标'],
    Demo: () => {
      const [count, setCount] = useState(8);

      return (
        <Stage hint="点「来一条」，看数字和 99+ 的切换">
          <div className="flex flex-col items-center gap-2">
            <div className="relative">
              <div className="sketch flex h-9 w-9 items-center justify-center bg-mist-blue/30 text-[13px]">🔔</div>
              {count > 0 ? (
                <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full border-[1.5px] border-ink bg-accent px-1 text-[8px] leading-none text-paper">
                  {count > 99 ? '99+' : count}
                </span>
              ) : null}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCount((value) => value + 1)}
                className="rounded-full border-[1.5px] border-ink px-2 text-[9px] leading-4"
              >
                来一条
              </button>
              <button
                type="button"
                onClick={() => setCount(0)}
                className="rounded-full border-[1.5px] border-warm-gray px-2 text-[9px] leading-4 text-ink-soft"
              >
                全部已读
              </button>
            </div>
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'card',
    category: 'components',
    name: '卡片',
    en: 'Card',
    desc: '把一组相关信息装在一个容器里，靠留白和分隔建立层次。',
    code: '<div class="rounded-lg border-[1.5px] p-4">\n  <h3 class="text-[14px]">标题</h3>\n  <p class="text-[12px]">描述</p>\n</div>',
    features: ['容器', '边框'],
    Demo: () => (
      <Stage hint="鼠标移到卡片上，描边和底色会变深">
        <div className="sketch w-[200px] bg-surface/60 p-3 transition-colors duration-200 ease-out hover:border-accent hover:bg-mist-blue/10">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-medium leading-5">卡片标题</span>
            <span className="rounded-full bg-apricot/50 px-1.5 text-[9px] leading-4">进行中</span>
          </div>
          <p className="mt-1 text-[10px] leading-4 text-ink-soft">卡片里放一组相关的信息，标题 + 描述 + 一个状态。</p>
        </div>
      </Stage>
    ),
  },
  {
    id: 'list-table',
    category: 'components',
    name: '列表 / 表格',
    en: 'List / Table',
    desc: '结构化地展示多条数据；表头区分列，行与行之间用细线分隔。',
    code: '<ul>\n  <li>项目一</li>\n</ul>\n\n<table>\n  <tr><td>单元格</td></tr>\n</table>',
    features: ['多元素'],
    Demo: () => (
      <Stage hint="鼠标移到某一行，整行会高亮">
        <div className="w-[214px] overflow-hidden rounded-[4px] border-[1.5px] border-ink">
          <div className="flex bg-warm-gray/40 px-2 py-1 text-[9px] text-ink-soft">
            <span className="flex-1">名称</span>
            <span className="w-14">状态</span>
          </div>
          {[
            ['登录模块', '已完成'],
            ['列表分页', '进行中'],
            ['空态设计', '待开始'],
          ].map(([name, status]) => (
            <div
              key={name}
              className="flex border-t-[1.5px] border-warm-gray px-2 py-1 text-[10px] transition-colors hover:bg-mist-blue/25"
            >
              <span className="flex-1">{name}</span>
              <span className="w-14 text-ink-soft">{status}</span>
            </div>
          ))}
        </div>
      </Stage>
    ),
  },
  {
    id: 'tabs',
    category: 'components',
    name: '标签页',
    en: 'Tabs',
    desc: '同一层级的内容，一次只看一个；切换时下面内容跟着换。',
    code: '<div role="tablist">\n  <button role="tab" aria-selected="true">标签一</button>\n</div>',
    features: ['多元素', '状态'],
    Demo: () => {
      const [tab, setTab] = useState(0);
      const content = ['标签一的内容：画板与图层。', '标签二的内容：布局与栅格。', '标签三的内容：颜色与填充。'];

      return (
        <Stage hint="点标签切换">
          <div className="w-[214px]">
            <div className="flex gap-3 border-b-[1.5px] border-ink text-[10px]">
              {['标签一', '标签二', '标签三'].map((name, i) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setTab(i)}
                  className={cn(
                    '-mb-[1.5px] border-b-[1.5px] pb-1 transition-colors',
                    tab === i ? 'border-accent text-accent' : 'border-transparent text-ink-soft hover:text-ink',
                  )}
                >
                  {name}
                </button>
              ))}
            </div>
            <div key={tab} className="anim-fade-in pt-2 text-[10px] leading-4 text-ink-soft">
              {content[tab]}
            </div>
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'accordion',
    category: 'components',
    name: '折叠面板',
    en: 'Accordion / Collapse',
    desc: '点开才显示细节，收起后不占空间；通常一次只展开一个。',
    code: '<details>\n  <summary>标题</summary>\n  <p>内容</p>\n</details>',
    features: ['多元素', '状态'],
    Demo: () => {
      const [open, setOpen] = useState(0);
      const items = ['画板与图层', '布局与栅格', '颜色与填充'];

      return (
        <Stage hint="点标题展开">
          <div className="w-[210px] space-y-1">
            {items.map((title, i) => (
              <div key={title} className="sketch overflow-hidden bg-surface/60">
                <button
                  type="button"
                  onClick={() => setOpen(open === i ? -1 : i)}
                  className="flex w-full items-center justify-between px-2 py-1 text-[10px]"
                >
                  <span>{title}</span>
                  <span className="text-[8px] text-ink-soft">{open === i ? '▲' : '▼'}</span>
                </button>
                {open === i ? (
                  <div className="anim-fade-in border-t-[1.5px] border-warm-gray bg-mist-blue/20 px-2 py-1 text-[9px] leading-4 text-ink-soft">
                    这里是「{title}」的细节内容。
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'dialog',
    category: 'components',
    name: '对话框',
    en: 'Dialog / Modal',
    desc: '打断当前操作，要求用户确认；背后要有遮罩，且必须显式关闭。',
    code: '<dialog id="confirm">…</dialog>\n<script>\n  document.getElementById("confirm").showModal();\n</script>\n/* 只加 open 属性不等于模态：没有遮罩和焦点陷阱 */',
    features: ['浮层', '状态'],
    Demo: () => {
      const [open, setOpen] = useState(false);

      return (
        <Stage hint="点「删除」唤出对话框">
          <div className="relative flex h-[104px] w-[214px] items-center justify-center rounded-[4px] bg-warm-gray/25">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="sketch bg-lotus/30 px-3 py-1 text-[11px] leading-5"
            >
              删除
            </button>
            {open ? (
              <div className="absolute inset-0 flex items-center justify-center rounded-[4px] bg-ink/25">
                <div className="sketch anim-pop w-[150px] bg-paper p-2">
                  <div className="text-[10px] font-medium leading-4">确认删除？</div>
                  <div className="mt-0.5 text-[9px] leading-4 text-ink-soft">删除后不可恢复。</div>
                  <div className="mt-2 flex justify-end gap-1 text-[9px]">
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      className="rounded-[3px] px-1.5 py-[1px] hover:bg-warm-gray/30"
                    >
                      取消
                    </button>
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      className="rounded-[3px] bg-lotus/50 px-1.5 py-[1px]"
                    >
                      确定
                    </button>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'drawer',
    category: 'components',
    name: '抽屉',
    en: 'Drawer',
    desc: '从屏幕边缘滑出的面板，常用于详情、筛选；同样要带遮罩。',
    code: 'position: fixed;\ninset-block: 0;\ninset-inline-start: 0;\nwidth: 320px;\ntransform: translateX(-100%);',
    features: ['浮层'],
    Demo: () => {
      const [open, setOpen] = useState(false);

      return (
        <Stage hint="点「打开抽屉」">
          <div className="relative h-[104px] w-[214px] overflow-hidden rounded-[4px] border-[1.5px] border-dashed border-warm-gray">
            <div className="absolute inset-0 flex items-center justify-center">
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="sketch bg-surface/60 px-3 py-1 text-[11px] leading-5"
              >
                打开抽屉
              </button>
            </div>
            {open ? (
              <>
                <div className="absolute inset-0 bg-ink/20" onClick={() => setOpen(false)} />
                <div className="sketch anim-slide-left absolute inset-y-0 left-0 w-[104px] bg-paper px-2 py-1.5 text-[9px] leading-4">
                  <div className="mb-1 font-medium">筛选</div>
                  <div className="text-ink-soft">状态 · 全部</div>
                  <div className="text-ink-soft">时间 · 近一周</div>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="mt-2 rounded-[3px] border-[1.5px] border-ink px-1.5 py-[1px]"
                  >
                    关闭
                  </button>
                </div>
              </>
            ) : null}
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'tooltip',
    category: 'components',
    name: '文字提示',
    en: 'Tooltip',
    desc: '悬停或聚焦时出现的一句纯文字说明；不能放按钮，也不能承载必读信息。',
    code: '<button aria-describedby="tip-1">\n  保存\n</button>\n<span id="tip-1" role="tooltip">保存草稿</span>',
    features: ['浮层', '文字'],
    Demo: () => (
      <Stage hint="把鼠标移到按钮上，或按 Tab 聚焦它">
        <div className="relative flex flex-col items-center">
          <div className="h-[52px]" />
          <button
            type="button"
            aria-describedby="tooltip-demo"
            className="sketch group relative bg-surface/60 px-2.5 py-1 text-[11px] leading-5"
          >
            触发元素
            <span
              id="tooltip-demo"
              role="tooltip"
              className="sketch pointer-events-none invisible absolute bottom-full left-1/2 mb-1 -translate-x-1/2 whitespace-nowrap bg-paper px-1.5 py-[1px] text-[9px] leading-4 group-hover:visible group-focus-visible:visible"
            >
              这是一条纯文字提示
            </span>
          </button>
        </div>
      </Stage>
    ),
  },
  {
    id: 'popover',
    category: 'components',
    name: '气泡卡片',
    en: 'Popover',
    desc: '点击展开的浮层，里面可以有按钮和表单；因此需要焦点管理和关闭方式。',
    code: '<button aria-expanded={open}>筛选</button>\n{open && <div role="dialog" aria-label="筛选">…</div>}',
    features: ['浮层', '可交互'],
    Demo: () => {
      const [open, setOpen] = useState(false);
      const [scope, setScope] = useState<'全部' | '近一周'>('近一周');

      return (
        <Stage hint="点「筛选」展开，里面能直接操作">
          <div className="flex flex-col items-center">
            <div className="relative">
              <button
                type="button"
                aria-expanded={open}
                onClick={() => setOpen((value) => !value)}
                className="sketch bg-surface/60 px-2.5 py-1 text-[11px] leading-5"
              >
                筛选
              </button>
              {open ? (
                <div
                  role="dialog"
                  aria-label="筛选条件"
                  className="sketch anim-pop absolute left-1/2 top-9 z-10 w-[150px] -translate-x-1/2 bg-paper p-2"
                >
                  <div className="text-[9px] text-ink-soft">范围</div>
                  <div className="mt-1 flex gap-1">
                    {(['全部', '近一周'] as const).map((item) => (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={scope === item}
                        onClick={() => setScope(item)}
                        className={cn(
                          'rounded-[3px] border-[1.5px] px-1.5 py-[1px] text-[9px] leading-4',
                          scope === item ? 'border-ink bg-mint/40' : 'border-warm-gray text-ink-soft',
                        )}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="mt-2 w-full rounded-[3px] border-[1.5px] border-ink bg-mist-blue/40 py-[1px] text-[9px] leading-4"
                  >
                    应用 · {scope}
                  </button>
                </div>
              ) : null}
            </div>
            <span className="mt-[86px] text-[9px] text-ink-soft">当前范围：{scope}</span>
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'toast',
    category: 'components',
    name: '轻提示',
    en: 'Toast',
    desc: '一闪而过的结果反馈，不打断操作；几秒后自己消失。',
    code: 'position: fixed;\nbottom: 24px;\ntransition: opacity 200ms ease-out;',
    features: ['浮层', '状态', '动效'],
    Demo: () => {
      const [round, setRound] = useState(0);
      const [visible, setVisible] = useState(false);

      useEffect(() => {
        if (round === 0) return;
        setVisible(true);
        const timer = setTimeout(() => setVisible(false), 2400);
        return () => clearTimeout(timer);
      }, [round]);

      return (
        <Stage hint="点「保存」，右下角会冒出提示">
          <div className="relative flex h-[92px] w-[214px] items-end justify-center rounded-[4px] border-[1.5px] border-dashed border-warm-gray pb-2">
            <button
              type="button"
              onClick={() => setRound((n) => n + 1)}
              className="sketch bg-surface/60 px-3 py-1 text-[11px] leading-5"
            >
              保存
            </button>
            {visible ? (
              <div
                key={round}
                className="anim-toast absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-[4px] border-[1.5px] border-ink bg-ink px-2.5 py-1 text-[10px] text-paper"
              >
                已保存
              </div>
            ) : null}
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'avatar',
    category: 'components',
    name: '头像',
    en: 'Avatar',
    desc: '代表用户或群的圆形小图；没有图时用首字母或占位色。',
    code: '<img class="h-8 w-8 rounded-full object-cover" alt="用户名" />',
    features: ['图片'],
    Demo: () => (
      <Stage>
        <div className="flex items-end gap-3">
          <div className="h-8 w-8 rounded-full border-[1.5px] border-ink bg-mist-blue/50" />
          <div className="h-10 w-10 rounded-full border-[1.5px] border-ink bg-mint/50" />
          <div className="relative">
            <div className="h-12 w-12 rounded-full border-[1.5px] border-ink bg-apricot/50" />
            <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-[1.5px] border-ink bg-mint" />
          </div>
          <div className="flex -space-x-2">
            <div className="h-8 w-8 rounded-full border-[1.5px] border-ink bg-lotus/50" />
            <div className="h-8 w-8 rounded-full border-[1.5px] border-ink bg-warm-gray/50" />
          </div>
        </div>
      </Stage>
    ),
  },
  {
    id: 'progress',
    category: 'components',
    name: '进度条',
    en: 'Progress',
    desc: '已经知道完成百分比时用它；不知道进度就换骨架屏或转圈。',
    code: '<div role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>…</div>',
    features: ['状态', '尺寸'],
    Demo: () => (
      <Stage>
        <Playground label="进度" min={0} max={100} initial={60} unit="%">
          {(value) => (
            <div className="w-[214px]">
              <div
                role="progressbar"
                aria-valuenow={value}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="上传进度"
                className="h-2 overflow-hidden rounded-full border-[1.5px] border-ink"
              >
                <div
                  className="h-full bg-mist-blue transition-[width] duration-150 ease-out"
                  style={{ width: `${value}%` }}
                />
              </div>
              <div className="mt-1 flex justify-between text-[9px] text-ink-soft">
                <span>正在上传设计稿</span>
                <span>{value}%</span>
              </div>
            </div>
          )}
        </Playground>
      </Stage>
    ),
  },
  {
    id: 'skeleton',
    category: 'components',
    name: '骨架屏',
    en: 'Skeleton',
    desc: '结构已知、内容没到：先把版式占住，比转圈更安静，也不会引起布局跳动。',
    code: '<div class="h-3 w-2/3 animate-pulse rounded bg-warm-gray/60" />',
    features: ['状态', '动效', '多元素'],
    Demo: () => {
      const [loading, setLoading] = useState(true);

      return (
        <Stage hint="切换加载态，注意版式有没有跳">
          <div className="flex flex-col items-center gap-2">
            <div className="w-[214px] space-y-2">
              {[0, 1, 2].map((index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className={cn('h-6 w-6 rounded-[3px]', loading ? 'animate-pulse bg-warm-gray/60' : 'bg-mist-blue/50')} />
                  <div className="flex-1 space-y-1">
                    <div
                      className={cn('h-2.5 rounded-[2px]', loading ? 'w-2/3 animate-pulse bg-warm-gray/60' : 'w-2/3 bg-warm-gray/50')}
                    />
                    <div
                      className={cn('h-2 rounded-[2px]', loading ? 'w-full animate-pulse bg-warm-gray/40' : 'w-full bg-warm-gray/30')}
                    />
                  </div>
                </div>
              ))}
            </div>
            <Segmented
              value={loading ? 'loading' : 'ready'}
              onChange={(value) => setLoading(value === 'loading')}
              options={[
                { value: 'loading', label: '加载中' },
                { value: 'ready', label: '加载完' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'spinner',
    category: 'components',
    name: '加载圈',
    en: 'Spinner',
    desc: '不知道要多久、也没有固定版式时的兜底反馈；小于 300ms 的等待不要出。',
    code: 'aria-busy="true"\n<span class="animate-spin rounded-full border-2 border-t-transparent" />',
    features: ['状态', '动效'],
    Demo: () => {
      const [loading, setLoading] = useState(false);

      return (
        <Stage hint="点「提交」，按钮内转圈且不能重复点">
          <button
            type="button"
            aria-busy={loading}
            onClick={() => {
              setLoading(true);
              window.setTimeout(() => setLoading(false), 1400);
            }}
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
    id: 'breadcrumb',
    category: 'components',
    name: '面包屑',
    en: 'Breadcrumb',
    desc: '回答「我在哪」；最后一项是当前页，不该再是链接。',
    code: '<nav aria-label="面包屑">\n  <a href="/list">列表</a>\n  <span aria-current="page">详情</span>\n</nav>',
    features: ['多元素', '文字'],
    Demo: () => {
      const [clickableLast, setClickableLast] = useState(false);

      return (
        <Stage hint="最后一项是当前页，不该有链接样式">
          <div className="flex flex-col items-center gap-2">
            <nav aria-label="面包屑" className="flex items-center gap-1 text-[10px]">
              <a href="#/t/breadcrumb" onClick={(event) => event.preventDefault()} className="text-ink-soft hover:text-accent hover:underline">
                首页
              </a>
              <span className="text-warm-gray">/</span>
              <a href="#/t/breadcrumb" onClick={(event) => event.preventDefault()} className="text-ink-soft hover:text-accent hover:underline">
                列表
              </a>
              <span className="text-warm-gray">/</span>
              {clickableLast ? (
                <a href="#/t/breadcrumb" onClick={(event) => event.preventDefault()} className="text-accent underline">
                  详情
                </a>
              ) : (
                <span aria-current="page" className="text-ink">
                  详情
                </span>
              )}
            </nav>
            <Segmented
              value={clickableLast ? 'wrong' : 'right'}
              onChange={(value) => setClickableLast(value === 'wrong')}
              options={[
                { value: 'right', label: '末项是当前页' },
                { value: 'wrong', label: '末项做成链接' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'pagination',
    category: 'components',
    name: '分页',
    en: 'Pagination',
    desc: '数据分了几页、现在在第几页；页码最好进 URL，刷新和分享都能回到同一页。',
    code: '<nav aria-label="分页">\n  <button aria-current="page">1</button>\n</nav>',
    features: ['多元素', '可交互'],
    Demo: () => {
      const [page, setPage] = useState(1);

      return (
        <Stage hint="点页码翻页，第一页/最后一页会禁用箭头">
          <div className="w-[214px] space-y-2 text-[10px]">
            <div className="flex items-center justify-center gap-1">
              <button
                type="button"
                onClick={() => setPage((current) => Math.max(1, current - 1))}
                className="px-1 text-ink-soft disabled:opacity-40"
                disabled={page === 1}
                aria-label="上一页"
              >
                ‹
              </button>
              {[1, 2, 3].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setPage(item)}
                  aria-current={page === item ? 'page' : undefined}
                  className={cn(
                    'min-w-5 rounded-[3px] border-[1.5px] px-1',
                    page === item ? 'border-ink bg-mist-blue/40' : 'border-transparent text-ink-soft',
                  )}
                >
                  {item}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setPage((current) => Math.min(3, current + 1))}
                className="px-1 text-ink-soft disabled:opacity-40"
                disabled={page === 3}
                aria-label="下一页"
              >
                ›
              </button>
            </div>
            <div className="text-center text-[9px] text-ink-soft">第 {page} 页 · 共 3 页 · 每页 20 条</div>
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'empty-state',
    category: 'components',
    name: '空状态',
    en: 'Empty State',
    desc: '没有数据时显示什么：一个图标 + 一句说明 + 一个动作。',
    code: '<div class="flex flex-col items-center gap-2">\n  <EmptyIcon />\n  <p>暂无数据</p>\n  <button>新建</button>\n</div>',
    features: ['状态', '图标'],
    Demo: () => {
      const [empty, setEmpty] = useState(true);

      return (
        <Stage hint="切换有无数据">
          <div className="flex flex-col items-center gap-2">
            {empty ? (
              <div className="anim-fade-in flex flex-col items-center gap-1">
                <svg
                  viewBox="0 0 24 24"
                  className="h-7 w-7 text-warm-gray"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3 10h18" />
                </svg>
                <div className="text-[10px] text-ink-soft">暂无数据</div>
                <button
                  type="button"
                  onClick={() => setEmpty(false)}
                  className="sketch bg-surface/60 px-2 py-[1px] text-[9px] leading-4"
                >
                  新建
                </button>
              </div>
            ) : (
              <div className="anim-fade-in w-[200px] space-y-1">
                <Sketch tone="mist" className="h-6" />
                <Sketch tone="mint" className="h-6" />
                <button
                  type="button"
                  onClick={() => setEmpty(true)}
                  className="text-[9px] text-accent underline"
                >
                  清空数据
                </button>
              </div>
            )}
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'button-group',
    category: 'components',
    name: '按钮组',
    en: 'Button Group',
    desc: '一组相关按钮并排放，共享一条外框，中间用竖线分隔。',
    code: '<div class="inline-flex rounded-md border-[1.5px]">\n  <button class="px-3">上一页</button>\n  <button class="border-l-[1.5px] px-3">下一页</button>\n</div>',
    features: ['表单控件', '多元素'],
    Demo: () => {
      const [page, setPage] = useState(1);

      return (
        <Stage hint="到头了按钮会禁用">
          <div className="flex flex-col items-center gap-2">
            <div className="flex overflow-hidden rounded-[5px] border-[1.5px] border-ink">
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="bg-surface/60 px-3 py-1 text-[10px] leading-5 transition-colors hover:bg-warm-gray/30 disabled:text-warm-gray disabled:hover:bg-surface/60"
              >
                上一页
              </button>
              <button
                type="button"
                onClick={() => setPage((p) => Math.min(3, p + 1))}
                disabled={page === 3}
                className="border-l-[1.5px] border-ink bg-surface/60 px-3 py-1 text-[10px] leading-5 transition-colors hover:bg-warm-gray/30 disabled:text-warm-gray disabled:hover:bg-surface/60"
              >
                下一页
              </button>
            </div>
            <span className="text-[9px] text-ink-soft">第 {page} / 3 页</span>
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'icon-button',
    category: 'components',
    name: '图标按钮',
    en: 'Icon Button',
    desc: '只有图标没有文字的按钮，必须带 aria-label，最好有 hover 提示。',
    code: '<button aria-label="更多">\n  <MoreIcon />\n</button>',
    features: ['表单控件', '图标'],
    Demo: () => {
      const [done, setDone] = useState('');

      return (
        <Stage hint="点图标，看下面显示了什么">
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-end gap-2">
              {[
                ['更多', '⋯'],
                ['刷新', '⟳'],
                ['删除', '🗑'],
              ].map(([label, glyph]) => (
                <button
                  key={label}
                  type="button"
                  aria-label={label}
                  onClick={() => setDone(label)}
                  className="sketch flex h-8 w-8 items-center justify-center bg-surface/60 text-[12px] leading-none transition-colors hover:bg-warm-gray/30"
                >
                  {glyph}
                </button>
              ))}
            </div>
            <span className="text-[9px] text-accent">{done ? `点了「${done}」` : '还没点'}</span>
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'context-menu',
    category: 'components',
    name: '右键菜单',
    en: 'Context Menu',
    desc: '鼠标右键唤出的操作菜单，位置跟着鼠标走。',
    code: 'onContextMenu={(e) => {\n  e.preventDefault();\n  openMenu(e.clientX, e.clientY);\n}}',
    features: ['浮层', '多元素'],
    Demo: () => {
      const [at, setAt] = useState<{ x: number; y: number } | null>(null);

      return (
        <Stage hint="在框里点右键">
          <div
            className="relative h-[92px] w-[210px] rounded-[4px] border-[1.5px] border-dashed border-warm-gray"
            onContextMenu={(event) => {
              event.preventDefault();
              const box = event.currentTarget.getBoundingClientRect();
              setAt({ x: event.clientX - box.left, y: event.clientY - box.top });
            }}
            onClick={() => setAt(null)}
          >
            <span className="absolute left-2 top-2 text-[9px] text-ink-soft">右键这里</span>
            {at ? (
              <div
                className="sketch absolute z-10 w-[104px] bg-paper px-1 py-1 text-[9px]"
                style={{
                  left: Math.min(at.x, 100),
                  top: Math.min(at.y, 44),
                }}
              >
                {['打开', '重命名', '删除'].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      setAt(null);
                    }}
                    className={cn(
                      'block w-full rounded-[3px] px-1.5 py-[1px] text-left hover:bg-warm-gray/30',
                      item === '删除' && 'text-accent',
                    )}
                  >
                    {item}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'tree',
    category: 'components',
    name: '树形控件',
    en: 'Tree',
    desc: '按层级展开的目录结构，靠缩进表达父子关系。',
    code: '<ul role="tree">\n  <li role="treeitem" aria-expanded="true">…</li>\n</ul>',
    features: ['多元素', '状态'],
    Demo: () => {
      const [open, setOpen] = useState<string[]>(['设计稿']);

      const toggle = (key: string) =>
        setOpen((prev) => (prev.includes(key) ? prev.filter((x) => x !== key) : [...prev, key]));

      return (
        <Stage hint="点带三角的节点可以展开收起">
          <div className="w-[190px] space-y-0.5 text-[9px]">
            {[
              { key: '设计稿', label: '设计稿', depth: 0, children: true },
              { key: '画板', label: '画板', depth: 1, children: true },
              { key: '首页', label: '首页', depth: 2, children: false },
              { key: '列表页', label: '列表页', depth: 2, children: false },
              { key: '组件库', label: '组件库', depth: 1, children: false },
            ].map((node) => {
              const expanded = open.includes(node.key);

              return (
                <div key={node.key}>
                  <button
                    type="button"
                    onClick={() => node.children && toggle(node.key)}
                    className="flex w-full items-center gap-1 rounded-[3px] px-1 py-[1px] text-left hover:bg-mist-blue/25"
                    style={{ paddingLeft: node.depth * 10 + 2 }}
                  >
                    <span className="w-2 text-[7px] text-ink-soft">
                      {node.children ? (expanded ? '▼' : '▶') : ''}
                    </span>
                    {node.label}
                  </button>
                  {node.children && expanded ? (
                    <div className="anim-fade-in text-[8px] text-ink-soft" style={{ paddingLeft: node.depth * 10 + 22 }}>
                      {node.key === '设计稿' ? '2 个子项' : '3 个画板'}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'slider',
    category: 'components',
    name: '滑块',
    en: 'Slider',
    desc: '拖动圆点在区间内取值，适合调一个连续数值。',
    code: '<input type="range" min="0" max="100" />',
    features: ['表单控件'],
    Demo: () => {
      const [value, setValue] = useState(60);

      return (
        <Stage hint="拖一下圆点">
          <div className="w-[210px]">
            <input
              type="range"
              min={0}
              max={100}
              value={value}
              onChange={(event) => setValue(Number(event.target.value))}
              className="sketch-range h-1.5 w-full"
              aria-label="数值"
            />
            <div className="mt-1 flex justify-between text-[9px] text-ink-soft">
              <span>0</span>
              <span className="text-accent">{value}</span>
              <span>100</span>
            </div>
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'rating',
    category: 'components',
    name: '评分',
    en: 'Rating',
    desc: '用星星或图标表达打分；要能 hover 预览、点击定分。',
    code: 'role="radiogroup" aria-label="评分"',
    features: ['表单控件', '图标'],
    Demo: () => {
      const [value, setValue] = useState(3);
      const [hover, setHover] = useState(0);
      const shown = hover || value;

      return (
        <Stage hint="点星星打分">
          <div className="flex flex-col items-center gap-1">
            <div className="flex items-end gap-1" onMouseLeave={() => setHover(0)}>
              {[1, 2, 3, 4, 5].map((i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`${i} 星`}
                  onMouseEnter={() => setHover(i)}
                  onClick={() => setValue(i)}
                  className={cn(
                    'text-[18px] leading-none transition-colors',
                    i <= shown ? 'text-accent' : 'text-warm-gray',
                  )}
                >
                  ★
                </button>
              ))}
            </div>
            <span className="text-[9px] text-ink-soft">{shown} 分</span>
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'date-picker',
    category: 'components',
    name: '日期选择',
    en: 'Date Picker',
    desc: '选一个日期或一段区间；今天要能一眼认出来。',
    code: '<input type="date" />',
    features: ['表单控件', '浮层'],
    Demo: () => {
      const [day, setDay] = useState(1);

      return (
        <Stage hint="点日期选中">
          <div className="w-[196px]">
            <div className="sketch flex h-7 items-center justify-between bg-surface/60 px-2 text-[9px]">
              <span>2026 年 12 月</span>
              <span className="text-ink-soft">‹ ›</span>
            </div>
            <div className="mt-1 grid grid-cols-7 gap-0.5 text-center text-[8px]">
              {['一', '二', '三', '四', '五', '六', '日'].map((d) => (
                <span key={d} className="text-ink-soft">
                  {d}
                </span>
              ))}
              {Array.from({ length: 30 }).map((_, i) => {
                const d = i + 1;

                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDay(d)}
                    className={cn(
                      'rounded-[2px] py-[1px]',
                      day === d ? 'bg-mist-blue/60 text-ink' : 'text-ink-soft hover:bg-warm-gray/30',
                    )}
                  >
                    {d}
                  </button>
                );
              })}
            </div>
            <div className="mt-1 text-center text-[8px] text-accent">选中 12 月 {day} 日</div>
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'upload',
    category: 'components',
    name: '上传',
    en: 'Upload',
    desc: '拖拽或点击把文件传上来；传完要能看到文件列表和进度。',
    code: '<input type="file" />\n/* 或监听 drop 事件 */',
    features: ['表单控件'],
    Demo: () => {
      const [files, setFiles] = useState<string[]>([]);

      return (
        <Stage hint="点一下上传区，会模拟选中一个文件">
          <div className="w-[210px]">
            <button
              type="button"
              onClick={() => setFiles((prev) => [...prev, `design-${prev.length + 1}.png`])}
              className="w-full rounded-[6px] border-[1.5px] border-dashed border-ink bg-surface/40 px-2 py-3 text-center transition-colors hover:bg-mist-blue/20"
            >
              <svg
                viewBox="0 0 24 24"
                className="mx-auto h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
              >
                <path d="M12 16V4M8 8l4-4 4 4" />
                <path d="M4 16v3h16v-3" />
              </svg>
              <span className="mt-1 block text-[9px] text-ink-soft">点击或拖拽上传</span>
            </button>
            <div className="mt-1 space-y-0.5">
              {files.map((file) => (
                <div
                  key={file}
                  className="anim-fade-in flex items-center justify-between rounded-[3px] bg-mint/20 px-1.5 py-[1px] text-[9px]"
                >
                  <span>{file}</span>
                  <button
                    type="button"
                    aria-label={`移除 ${file}`}
                    onClick={() => setFiles((prev) => prev.filter((x) => x !== file))}
                    className="text-ink-soft hover:text-accent"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'form-label',
    category: 'components',
    name: '表单标签',
    en: 'Form Label',
    desc: '输入框上方的说明文字；点标签应该能聚焦到对应输入框。',
    code: '<label for="name">名称</label>\n<input id="name" />',
    features: ['表单控件', '文字'],
    Demo: () => (
      <Stage hint="点「名称」两个字，输入框会聚焦">
        <div className="w-[200px]">
          <label htmlFor="demo-name" className="mb-1 block text-[9px] text-ink-soft">
            名称
          </label>
          <input
            id="demo-name"
            placeholder="请输入"
            className="sketch h-8 w-full bg-surface/60 px-2 text-[10px] outline-none placeholder:text-warm-gray focus:border-accent"
          />
        </div>
      </Stage>
    ),
  },
  {
    id: 'required-mark',
    category: 'components',
    name: '必填标记',
    en: 'Required Mark',
    desc: '标签旁的星号表示必填；不填就提交要拦下来。',
    code: '<label>名称<span aria-hidden>*</span></label>\n<input required />',
    features: ['表单控件', '文字'],
    Demo: () => {
      const [value, setValue] = useState('');
      const [touched, setTouched] = useState(false);

      return (
        <Stage hint="不填直接提交会被拦下">
          <div className="w-[200px]">
            <label htmlFor="demo-required" className="mb-1 block text-[9px]">
              名称 <span className="text-accent">*</span>
            </label>
            <input
              id="demo-required"
              value={value}
              onChange={(event) => setValue(event.target.value)}
              onBlur={() => setTouched(true)}
              placeholder="必填"
              className={cn(
                'sketch h-8 w-full bg-surface/60 px-2 text-[10px] outline-none placeholder:text-warm-gray',
                touched && !value.trim() ? 'border-accent' : 'focus:border-accent',
              )}
            />
            <div className="mt-1 flex items-center justify-between">
              <span className={cn('text-[8px]', touched && !value.trim() ? 'text-accent' : 'text-transparent')}>
                这一项必填
              </span>
              <button
                type="button"
                onClick={() => setTouched(true)}
                className="rounded-[3px] border-[1.5px] border-ink px-2 text-[9px] leading-5"
              >
                提交
              </button>
            </div>
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'validation-hint',
    category: 'components',
    name: '校验提示',
    en: 'Validation Hint',
    desc: '输入框下方说明哪里不对、应该怎么填；别只标红不说原因。',
    code: '<p role="alert" class="text-accent text-[11px]">\n  请输入 6 位验证码\n</p>',
    features: ['表单控件', '文字', '状态'],
    Demo: () => {
      const [value, setValue] = useState('');
      const invalid = value.length > 0 && value.length !== 6;

      return (
        <Stage hint="输入不是 6 位数字看看">
          <div className="w-[200px]">
            <input
              value={value}
              onChange={(event) => setValue(event.target.value.replace(/\D/g, '').slice(0, 8))}
              placeholder="6 位验证码"
              className={cn(
                'sketch h-8 w-full bg-surface/60 px-2 text-[10px] outline-none placeholder:text-warm-gray',
                invalid ? 'border-accent bg-lotus/10' : 'focus:border-accent',
              )}
            />
            <div
              className={cn(
                'mt-1 text-[8px]',
                invalid ? 'text-accent' : value.length === 6 ? 'text-ink-soft' : 'text-transparent',
              )}
            >
              {invalid ? `还差 ${6 - value.length} 位` : '验证码为 6 位数字'}
            </div>
          </div>
        </Stage>
      );
    },
  },
];