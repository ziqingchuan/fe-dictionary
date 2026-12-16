import type { Category } from '@/types';

export const CATEGORIES: Category[] = [
  { id: 'canvas', index: 'A', name: '画布与图层', en: 'Canvas & Layers', question: '设计稿这个「框」是什么' },
  { id: 'layout', index: 'B', name: '布局与栅格', en: 'Layout & Grid', question: '元素之间怎么排' },
  { id: 'typography', index: 'C', name: '文字与排版', en: 'Typography', question: '字长什么样' },
  { id: 'spacing', index: 'D', name: '间距与尺寸', en: 'Spacing & Sizing', question: '距离和大小' },
  { id: 'color', index: 'E', name: '颜色与填充', en: 'Color & Fill', question: '什么颜色、怎么上色' },
  { id: 'stroke', index: 'F', name: '描边·圆角·阴影', en: 'Stroke / Radius / Shadow', question: '边框、圆角、投影' },
  { id: 'components', index: 'G', name: '组件与控件', en: 'Components', question: '这个控件叫什么' },
  { id: 'states', index: 'H', name: '状态与反馈', en: 'States & Feedback', question: '各种状态怎么表达' },
  { id: 'icon', index: 'I', name: '图标与图像', en: 'Icon & Image', question: '图标、图片怎么处理' },
  { id: 'motion', index: 'J', name: '动效与滚动', en: 'Motion & Scroll', question: '动起来、滚起来' },
  { id: 'platform', index: 'K', name: '端与容器差异', en: 'Platform & Surface', question: '为什么 web 正常、宿主不正常' },
  { id: 'handoff', index: 'L', name: '交付物与标注', en: 'Handoff', question: '设计稿上的标注、切图' },
  { id: 'positioning', index: 'M', name: '定位与层叠', en: 'Positioning & Stacking', question: '元素钉在哪、谁盖住谁' },
  { id: 'dataviz', index: 'N', name: '数据可视化', en: 'Data Visualization', question: '图表上的零件叫什么' },
  { id: 'shell', index: 'O', name: '页面框架与导航', en: 'Page Shell & Navigation', question: '整页的骨架怎么搭' },
];

export const CATEGORY_MAP = new Map(CATEGORIES.map((c) => [c.id, c]));