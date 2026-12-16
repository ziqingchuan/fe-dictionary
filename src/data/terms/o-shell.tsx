import { useState } from 'react';
import type { Term } from '@/types';
import { cn } from '@/lib/cn';
import { Segmented, Stage } from '@/components/sketch';

const NAV_ITEMS = ['概览', '明细', '设置'];
const SIDE_ITEMS = ['工作台', '项目', '成员', '设置'];

export const SHELL_TERMS: Term[] = [
  {
    id: 'top-nav',
    category: 'shell',
    name: '顶部导航',
    en: 'Top Navigation',
    desc: '页面最上方的一级导航；当前项要有明确选中态。',
    code: '<nav aria-label="主导航">\n  <a aria-current="page">概览</a>\n</nav>',
    features: ['框架'],
    Demo: () => {
      const [active, setActive] = useState(0);

      return (
        <Stage hint="点导航，下面内容跟着换">
          <div className="w-[216px] overflow-hidden rounded-[4px] border-[1.5px] border-ink">
            <div className="flex border-b-[1.5px] border-ink bg-warm-gray/25">
              {NAV_ITEMS.map((item, i) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-current={active === i ? 'page' : undefined}
                  className={cn(
                    'flex-1 py-1 text-[10px] transition-colors',
                    active === i ? 'bg-paper font-medium text-accent' : 'text-ink-soft hover:text-ink',
                  )}
                >
                  {item}
                </button>
              ))}
            </div>
            <div key={active} className="anim-fade-in px-2 py-2 text-[9px] text-ink-soft">
              {['这是概览页的内容区', '这是明细页的内容区', '这是设置页的内容区'][active]}
            </div>
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'side-nav',
    category: 'shell',
    name: '侧边导航',
    en: 'Side Navigation',
    desc: '左侧竖向导航；可以收起成图标条，收起后要有 tooltip。',
    code: 'width: 200px;\n/* 收起态 */\nwidth: 56px;',
    features: ['框架'],
    Demo: () => {
      const [active, setActive] = useState(0);
      const [collapsed, setCollapsed] = useState(false);

      return (
        <Stage hint="点导航切换，也可以把它收起来">
          <div className="flex flex-col items-center gap-2">
            <div className="flex overflow-hidden rounded-[4px] border-[1.5px] border-ink">
              <div
                className={cn(
                  'space-y-0.5 border-r-[1.5px] border-ink bg-warm-gray/25 p-1 transition-all duration-200',
                  collapsed ? 'w-7' : 'w-[76px]',
                )}
              >
                {SIDE_ITEMS.map((item, i) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setActive(i)}
                    className={cn(
                      'flex w-full items-center gap-1 rounded-[3px] px-1 py-1 text-left text-[9px] transition-colors',
                      active === i ? 'bg-mist-blue/50 text-ink' : 'text-ink-soft hover:bg-paper/60',
                    )}
                  >
                    <span className="h-2.5 w-2.5 shrink-0 rounded-[1px] border-[1.5px] border-current" />
                    {collapsed ? null : <span className="truncate">{item}</span>}
                  </button>
                ))}
              </div>
              <div className="flex w-[104px] items-center justify-center px-2 text-[9px] text-ink-soft">
                {SIDE_ITEMS[active]}内容
              </div>
            </div>
            <Segmented
              value={collapsed ? 'collapsed' : 'full'}
              onChange={(v) => setCollapsed(v === 'collapsed')}
              options={[
                { value: 'full', label: '展开' },
                { value: 'collapsed', label: '收起' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'page-header',
    category: 'shell',
    name: '页头',
    en: 'Page Header',
    desc: '页面标题 + 描述 + 主操作；标题下面是内容，不要跟内容混在一起。',
    code: '<header>\n  <h1>页面标题</h1>\n  <p>一句话说明</p>\n  <Button>新建</Button>\n</header>',
    features: ['框架'],
    Demo: () => {
      const [mode, setMode] = useState<'full' | 'no-crumb' | 'no-action'>('full');
      const crumb = mode !== 'no-crumb';
      const action = mode !== 'no-action';

      return (
        <Stage hint="切换看页头由哪几块组成">
          <div className="flex flex-col items-center gap-2">
            <div className="w-[216px] rounded-[4px] border-[1.5px] border-ink bg-surface/50">
              {crumb ? (
                <div className="border-b-[1.5px] border-dashed border-warm-gray px-2 py-1 text-[8px] text-ink-soft">
                  首页 / 项目 / 详情
                </div>
              ) : null}
              <div className="flex items-start justify-between gap-2 px-2 py-1.5">
                <div>
                  <div className="text-[11px] font-medium leading-4">页面标题</div>
                  <div className="text-[8px] leading-3 text-ink-soft">一句话说明这个页面是干什么的</div>
                </div>
                {action ? (
                  <button
                    type="button"
                    className="shrink-0 rounded-[3px] border-[1.5px] border-ink bg-mint/40 px-1.5 text-[8px] leading-4"
                  >
                    新建
                  </button>
                ) : null}
              </div>
            </div>
            <Segmented
              value={mode}
              onChange={setMode}
              options={[
                { value: 'full', label: '完整' },
                { value: 'no-crumb', label: '无面包屑' },
                { value: 'no-action', label: '无操作' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'page-footer',
    category: 'shell',
    name: '页脚',
    en: 'Page Footer',
    desc: '页面底部的版权、备案、辅助链接；信息密度低，别抢视线。',
    code: '<footer>\n  <span>© 2026 某某公司</span>\n  <a>隐私政策</a>\n</footer>',
    features: ['框架'],
    Demo: () => {
      const [record, setRecord] = useState(true);

      return (
        <Stage hint="切换看备案号那一行">
          <div className="flex flex-col items-center gap-2">
            <div className="w-[216px] rounded-[4px] border-[1.5px] border-dashed border-warm-gray px-2 py-2 text-center text-[8px] leading-4 text-ink-soft">
              <div>© 2026 某某公司 · 保留所有权利</div>
              <div className="mt-0.5 flex justify-center gap-2">
                <span className="underline decoration-dotted">隐私政策</span>
                <span className="underline decoration-dotted">服务条款</span>
              </div>
              {record ? <div className="mt-0.5">京ICP备 00000000 号</div> : null}
            </div>
            <Segmented
              value={record ? 'on' : 'off'}
              onChange={(v) => setRecord(v === 'on')}
              options={[
                { value: 'on', label: '有备案号' },
                { value: 'off', label: '无备案号' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'tab-nav',
    category: 'shell',
    name: '标签导航',
    en: 'Tab Navigation',
    desc: '同一页面内切换视图；选中项用下划线或底色标出，只保留一个。',
    code: 'role="tablist"\n<button role="tab" aria-selected={active}>',
    features: ['框架', '状态'],
    Demo: () => {
      const [active, setActive] = useState(0);

      return (
        <Stage hint="点标签，下划线会滑过去">
          <div className="w-[216px]">
            <div className="relative flex border-b-[1.5px] border-warm-gray">
              {['全部', '待办', '已完成'].map((item, i) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setActive(i)}
                  role="tab"
                  aria-selected={active === i}
                  className={cn(
                    'flex-1 pb-1 text-[10px] transition-colors',
                    active === i ? 'text-accent' : 'text-ink-soft',
                  )}
                >
                  {item}
                </button>
              ))}
              <span
                className="absolute -bottom-[1.5px] h-[1.5px] bg-accent transition-all duration-200"
                style={{ left: `${active * (100 / 3)}%`, width: `${100 / 3}%` }}
              />
            </div>
            <div key={active} className="anim-fade-in px-1 py-2 text-[9px] text-ink-soft">
              {['共 12 条', '还有 3 条待办', '已完成 9 条'][active]}
            </div>
          </div>
        </Stage>
      );
    },
  },
  {
    id: 'page-transition',
    category: 'shell',
    name: '页面切换',
    en: 'Page Transition',
    desc: '路由切换时的过渡；要快，别让人等，也别做太花。',
    code: '/* 路由切换时给内容加过渡 */\n<div key={pathname} className="anim-fade-in">',
    features: ['框架', '动效'],
    Demo: () => {
      const [mode, setMode] = useState<'none' | 'fade' | 'slide'>('fade');
      const [page, setPage] = useState(0);
      const anim = mode === 'fade' ? 'anim-fade-in' : mode === 'slide' ? 'anim-rise' : '';

      return (
        <Stage hint="切页面看过渡效果，再换过渡方式对比">
          <div className="flex flex-col items-center gap-2">
            <div className="w-[216px] overflow-hidden rounded-[4px] border-[1.5px] border-ink">
              <div className="flex border-b-[1.5px] border-ink bg-warm-gray/25">
                {['列表页', '详情页'].map((item, i) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setPage(i)}
                    className={cn(
                      'flex-1 py-1 text-[10px]',
                      page === i ? 'bg-paper font-medium text-accent' : 'text-ink-soft',
                    )}
                  >
                    {item}
                  </button>
                ))}
              </div>
              <div key={`${page}-${mode}`} className={cn('px-2 py-3 text-[9px] text-ink-soft', anim)}>
                {page === 0 ? '这是列表页的内容' : '这是详情页的内容'}
              </div>
            </div>
            <Segmented
              value={mode}
              onChange={setMode}
              options={[
                { value: 'none', label: '无过渡' },
                { value: 'fade', label: '淡入' },
                { value: 'slide', label: '位移' },
              ]}
            />
          </div>
        </Stage>
      );
    },
  },
];