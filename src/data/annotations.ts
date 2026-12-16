import type { AnnotationMap } from '@/types';

/**
 * 术语的补充信息：别名、Figma 面板位置、后端类比、常见错误。
 *
 * 只写「读代码看不出来」的东西：设计工具里去哪找、用后端概念怎么类比、新人最容易怎么错。
 * 一条术语没有补充也能正常展示，所以这里的条目按价值补，不追求全覆盖。
 */
export const ANNOTATIONS: AnnotationMap = {
  // ─── A. 画布与图层 ───────────────────────────────────────────────
  artboard: {
    aliases: ['画布', 'Frame', 'Artboard', '画板尺寸'],
    figma: 'Figma 画布 → 顶层 Frame（左侧图层面板最外层）；Sketch 里叫 Artboard，两者不是一回事',
    analogy: '一个页面组件的最外层容器：Frame 相当于带约束的 section，Artboard 相当于一整屏',
    mistakes: [
      { wrong: 'width: 1440px', right: 'max-w-[1440px] mx-auto', symptom: '窄屏出现横向滚动，整页可以左右拖' },
    ],
    related: ['container', 'grid'],
  },
  layer: {
    aliases: ['图层面板', '图层顺序', '谁在上面'],
    figma: '左侧图层面板；面板里的上下顺序就是 CSS 的默认绘制顺序',
    analogy: '一个 DOM 节点就是一个图层；后写的盖住先写的',
    related: ['layer-order', 'z-index', 'stacking-context'],
  },
  group: {
    aliases: ['分组', 'Group'],
    figma: '选中多个图层后 Ctrl/Cmd + G',
    analogy: 'git 里的目录：只负责组织，不改变文件内容',
    related: ['auto-layout', 'layer'],
  },
  'component-instance': {
    aliases: ['主组件', '实例', '复用组件'],
    figma: '主组件图标是紫色四菱形；实例被改过会显示「已覆盖」',
    analogy: '类和实例：主组件是类，实例是 new 出来的对象',
    mistakes: [
      { wrong: '把同一个按钮复制三份再分别改', right: '抽成组件，用 props 控制差异', symptom: '改一处漏两处，样式慢慢漂移' },
    ],
    related: ['variant', 'button'],
  },
  variant: {
    aliases: ['组件变体', '变体属性'],
    figma: '右侧面板 → Variant 下拉；主组件上可以加 size / state 等属性',
    analogy: '函数重载或枚举入参：variant、size 就是参数',
    mistakes: [
      { wrong: '一个 Button 里堆十几个 if 改 className', right: 'cva 定义 variant / size 两组变体', symptom: '样式组合爆炸，没人敢改' },
    ],
    related: ['component-instance', 'button'],
  },
  'auto-layout': {
    aliases: ['自动排版', 'Auto Layout', '自动布局'],
    figma: '右侧面板 → Auto layout（Shift + A）；方向、间距、内边距、对齐都在这里',
    analogy: '就是 flex 容器：direction / gap / padding / align 四个旋钮',
    mistakes: [
      { wrong: '用 margin-left 摆一排按钮', right: '父级 flex + gap', symptom: '文案一变长就错位' },
    ],
    related: ['fill-fixed-hug', 'gap', 'alignment'],
  },
  constraint: {
    aliases: ['约束', 'Constraints', '钉边'],
    figma: '右侧面板 → Constraints（左/右/上/下/居中/缩放）',
    analogy: '相对父容器的锚点，不是相对浏览器视口',
    related: ['absolute', 'fixed'],
  },
  'z-index': {
    aliases: ['层级', '谁盖住谁', 'z-index 不生效'],
    figma: 'Figma 里没有 z-index，只有图层面板顺序',
    analogy: '只在同一个「作用域」里比大小——作用域就是层叠上下文',
    mistakes: [
      { wrong: 'z-index: 9999', right: '同一层叠上下文内用 10/20/30 这样的常量', symptom: '数字越加越大还是被盖住' },
    ],
    related: ['layer-order', 'stacking-context'],
  },
  'layer-order': {
    aliases: ['图层顺序', 'DOM 顺序', '绘制顺序'],
    figma: '左侧图层面板从上到下 = 从后到前',
    analogy: '同一层里，谁后写谁盖住谁，跟 z-index 无关',
    related: ['layer', 'z-index', 'stacking-context'],
  },
  hidden: {
    aliases: ['显示隐藏', '占位', 'visibility', 'display none'],
    figma: '图层面板里的小眼睛：隐藏后不占位；锁定只影响编辑，不影响预览',
    analogy: 'visibility 是「隐身但仍占座」，display: none 是「离场」',
    related: ['loading', 'empty-state'],
  },

  // ─── B. 布局与栅格 ───────────────────────────────────────────────
  grid: {
    aliases: ['栅格', '列', '槽', 'gutter', '网格'],
    figma: '右侧面板 → Layout grid；列、槽、边距三个数',
    related: ['container', 'gap'],
  },
  container: {
    aliases: ['内容宽度', '最大宽度'],
    related: ['grid', 'fluid'],
  },
  breakpoint: {
    aliases: ['断点', '媒体查询', '响应式断点'],
    figma: '设计稿通常按 375 / 768 / 1440 三档给',
    mistakes: [
      { wrong: '@media (min-width: 900px) 自造断点', right: '用设计规范里已有的断点档位', symptom: '和规范里其它断点不一致，维护时到处是魔法数字' },
    ],
    related: ['fluid', 'container'],
  },
  alignment: {
    aliases: ['对齐方式', '居中', '两端对齐'],
    analogy: 'justify-content 管主轴，align-items 管交叉轴',
    related: ['distribute', 'main-cross-axis'],
  },
  distribute: {
    aliases: ['等距', 'space-between', '分布'],
    mistakes: [
      { wrong: '给每个子项 margin-right 再清最后一个', right: '父级 gap', symptom: '换行后右边多出一个间隙' },
    ],
    related: ['alignment', 'gap'],
  },
  'fill-fixed-hug': {
    aliases: ['Fill', 'Fixed', 'Hug', '撑满', '包裹', '自适应宽度'],
    figma: '右侧面板 → 宽度模式：Fill container / Fixed width / Hug contents',
    analogy: 'Fill = 吃掉剩余空间（flex:1）；Fixed = 写死；Hug = 包住内容',
    related: ['fluid', 'min-max'],
  },
  'main-cross-axis': {
    aliases: ['主轴', '交叉轴', 'flex 方向'],
    related: ['alignment', 'auto-layout'],
  },
  fluid: {
    aliases: ['流式', '自适应宽度', '百分比布局'],
    related: ['container', 'min-max', 'breakpoint'],
  },
  'box-sizing': {
    aliases: ['盒模型', 'content-box', 'border-box'],
    related: ['padding', 'border'],
  },
  'margin-collapse': {
    aliases: ['外边距塌陷', 'margin 合并', '间距变小'],
    mistakes: [
      { wrong: '上下两块各写 margin-bottom: 12px，期望 24px', right: '父级 flex flex-col gap-6', symptom: '实际只有 12px' },
    ],
    related: ['margin', 'gap'],
  },
  'min-width-0': {
    aliases: ['min-w-0', 'flex 撑破', '文字不省略'],
    mistakes: [
      { wrong: '只给文本加 truncate', right: '父级 flex 子项加 min-w-0', symptom: '长英文或 URL 把整个容器撑破' },
    ],
    related: ['single-line-ellipsis', 'overflow'],
  },

  // ─── C. 文字与排版 ───────────────────────────────────────────────
  'font-family': {
    aliases: ['字体', '字族', 'font family'],
    related: ['font-size', 'font-rendering'],
  },
  'font-size': {
    aliases: ['字号', '字体大小', 'text-sm'],
    mistakes: [
      { wrong: 'text-[13px]', right: '用设计规范里的字号档位', symptom: '评审会指出硬编码，字号不随规范统一调整' },
    ],
    related: ['line-height', 'font-weight'],
  },
  'font-weight': {
    aliases: ['字重', '粗细', 'font-medium'],
    related: ['font-size'],
  },
  'line-height': {
    aliases: ['行高', '行距', 'leading', 'line height'],
    figma: '右侧面板 → Typography → Line height（可以是倍数，也可以是固定像素）',
    mistakes: [
      { wrong: 'line-height: 1.5 注释成 leading-6', right: 'leading-6 是固定 24px；要倍数写 leading-[1.5]', symptom: '14px 文字的行高比设计稿高出 4px' },
    ],
    related: ['font-size', 'paragraph-spacing', 'row-height'],
  },
  'letter-spacing': {
    aliases: ['字符间距', '字距', 'tracking', 'kerning'],
    figma: '右侧面板 → Typography → Letter spacing',
    mistakes: [
      { wrong: '给正文全局加 letter-spacing', right: '只对标题局部加', symptom: '中文排版被拉松，长文很难读' },
    ],
    related: ['font-size', 'mixed-text'],
  },
  'paragraph-spacing': {
    aliases: ['段间距', '段落间距'],
    mistakes: [
      { wrong: 'p { margin-bottom: 12px }', right: '父级 space-y-3', symptom: '和 margin 塌陷打架，间距忽大忽小' },
    ],
    related: ['line-height', 'margin-collapse', 'gap'],
  },
  'text-align': {
    aliases: ['文本对齐', '居中', '右对齐'],
    related: ['alignment'],
  },
  'single-line-ellipsis': {
    aliases: ['单行省略', '省略号', 'truncate', 'text-overflow'],
    mistakes: [
      { wrong: '用 JS 截字符串加 ...', right: 'CSS truncate', symptom: '窗口一宽就会出现多余的省略号' },
    ],
    related: ['multi-line-clamp', 'min-width-0', 'text-overflow-position'],
  },
  'multi-line-clamp': {
    aliases: ['多行省略', 'line-clamp', '两行截断'],
    related: ['single-line-ellipsis'],
  },
  'word-break': {
    aliases: ['断词', '换行', '长单词', 'break-all'],
    mistakes: [
      { wrong: '全局 word-break: break-all', right: '局部 overflow-wrap: anywhere', symptom: '中文正常换行被打断，标点跑到行首' },
    ],
    related: ['min-width-0', 'overflow'],
  },
  baseline: {
    aliases: ['基线', '文字对齐'],
    mistakes: [
      { wrong: '给 img 加 vertical-align: top 凑', right: 'img 设 display: block', symptom: '图片下方莫名多出 4px 缝隙' },
    ],
    related: ['image-baseline-gap', 'alignment'],
  },
  placeholder: {
    aliases: ['占位符', 'placeholder 颜色'],
    related: ['input', 'empty-state'],
  },
  'tabular-nums': {
    aliases: ['等宽数字', '数字对齐', 'tabular'],
    related: ['font-size'],
  },
  'text-overflow-position': {
    aliases: ['省略位置', '中间省略', '开头省略'],
    related: ['single-line-ellipsis'],
  },
  'text-shadow': {
    aliases: ['文字阴影'],
    related: ['shadow'],
  },
  'first-line-indent': {
    aliases: ['首行缩进', 'text-indent'],
  },
  'list-style': {
    aliases: ['列表符号', 'ul', 'list-style'],
  },
  'mixed-text': {
    aliases: ['中英文混排', '中英文间距'],
    mistakes: [
      { wrong: 'font-feature-settings: "halt"', right: 'text-autospace / 手动空格', symptom: '中英文之间的间距没有任何变化' },
    ],
    related: ['letter-spacing', 'word-break'],
  },
  'image-baseline-gap': {
    aliases: ['图片底部间隙', '图片下方空白'],
    related: ['baseline', 'rounded-image'],
  },

  // ─── D. 间距与尺寸 ───────────────────────────────────────────────
  padding: {
    aliases: ['内边距', 'p-4'],
    related: ['margin', 'box-sizing', 'spacing-scale'],
  },
  margin: {
    aliases: ['外边距', 'm-4'],
    related: ['padding', 'gap', 'margin-collapse'],
  },
  gap: {
    aliases: ['间距', '元素间距', 'gap-2'],
    related: ['margin', 'alignment', 'spacing-scale'],
  },
  'spacing-scale': {
    aliases: ['间距基数', '8px 栅格', '4px 栅格'],
    mistakes: [
      { wrong: 'p-[13px] 随手写', right: '回到 4/8 档位', symptom: '整页节奏不齐，看着就是歪的' },
    ],
    related: ['padding', 'gap'],
  },
  'width-height': {
    aliases: ['宽高', '尺寸'],
    related: ['min-max', 'fill-fixed-hug'],
  },
  'min-max': {
    aliases: ['最小宽度', '最大宽度', 'min-width', 'max-width'],
    related: ['fluid', 'fill-fixed-hug'],
  },
  'row-height': {
    aliases: ['列表项高度', '行高', 'row height'],
    related: ['line-height', 'list-table'],
  },

  // ─── E. 颜色与填充 ───────────────────────────────────────────────
  fill: {
    aliases: ['填充色', '背景色', 'background'],
    figma: '右侧面板 → Fill',
    mistakes: [
      { wrong: 'bg-blue-500 / bg-[#3b82f6]', right: '用设计色板里已有的颜色 token', symptom: '评审会指出硬编码，换主题时颜色不跟着变' },
    ],
    related: ['palette-scale', 'semantic-token', 'solid'],
  },
  solid: {
    aliases: ['纯色', '单色'],
    related: ['fill', 'gradient'],
  },
  gradient: {
    aliases: ['渐变', 'linear-gradient'],
    related: ['fill', 'solid'],
  },
  opacity: {
    aliases: ['透明度', '不透明度', 'opacity'],
    mistakes: [
      { wrong: '用 opacity: 0.6 让次要文字变浅', right: '用中性色阶里浅一档的颜色', symptom: '文字里的图标、下划线一起变淡' },
    ],
    related: ['fill', 'contrast-ratio'],
  },
  'blend-mode': {
    aliases: ['混合模式', '正片叠底', 'multiply'],
    related: ['opacity', 'fill'],
  },
  'palette-scale': {
    aliases: ['色板', '色阶', '色板编号'],
    figma: '设计规范里通常用 100…900 编号表示深浅，数字越大越深',
    related: ['fill', 'semantic-token'],
  },
  'semantic-token': {
    aliases: ['语义色', 'success', 'warning', 'danger'],
    mistakes: [
      { wrong: '成功提示直接写绿色 hex', right: '用语义色 token', symptom: '暗色模式下绿得刺眼或看不清' },
    ],
    related: ['palette-scale', 'contrast-ratio'],
  },
  'contrast-ratio': {
    aliases: ['对比度', '可读性', '4.5:1'],
    related: ['semantic-token', 'opacity'],
  },
  'color-format': {
    aliases: ['颜色格式', 'HEX', 'RGB', 'HSL'],
    related: ['fill', 'palette-scale'],
  },

  // ─── F. 描边·圆角·阴影 ───────────────────────────────────────────
  border: {
    aliases: ['边框', '描边', 'stroke'],
    figma: '右侧面板 → Stroke（粗细、颜色、对齐）',
    related: ['stroke-align', 'radius', 'outline-vs-border'],
  },
  'stroke-align': {
    aliases: ['描边对齐', '内描边', '外描边'],
    figma: '右侧面板 → Stroke → Inside / Center / Outside',
    analogy: 'Figma 的外描边会把画框撑大；CSS 的 border 算在盒子内，box-shadow 只是视觉模拟',
    mistakes: [
      { wrong: '以为 box-shadow 就是 Figma 的外描边', right: '外描边会撑大画框，box-shadow 不占位，需要单独补尺寸', symptom: '严格按标注写，视觉上总差 1.5px' },
    ],
    related: ['border', 'outline-vs-border'],
  },
  'line-style': {
    aliases: ['虚线', '点线', 'border-style'],
    related: ['border', 'divider'],
  },
  radius: {
    aliases: ['圆角', 'border-radius', '圆角大小'],
    figma: '右侧面板 → Corner radius（四角可单独设）',
    mistakes: [
      { wrong: 'rounded-[13px]', right: '用设计规范里的圆角档位', symptom: '评审会指出圆角不统一，同类元素大小不一' },
    ],
    related: ['radius-clip', 'border'],
    extraFeatures: ['圆角'],
  },
  shadow: {
    aliases: ['投影', 'box-shadow', '阴影参数'],
    figma: '右侧面板 → Effects → Drop shadow（X / Y / Blur / Spread）',
    related: ['inner-shadow', 'multi-shadow'],
  },
  'inner-shadow': {
    aliases: ['内阴影', 'inset'],
    related: ['shadow', 'multi-shadow'],
  },
  'backdrop-blur': {
    aliases: ['毛玻璃', '背景模糊', 'backdrop-filter'],
    related: ['shadow', 'opacity'],
  },
  divider: {
    aliases: ['分隔线', '分割线', 'border-bottom'],
    related: ['border', 'line-style'],
    extraFeatures: ['分隔线'],
  },
  'multi-shadow': {
    aliases: ['多层阴影', '叠阴影'],
    related: ['shadow'],
  },
  'outline-vs-border': {
    aliases: ['轮廓', '焦点环', 'outline'],
    mistakes: [
      { wrong: 'offset: 2px', right: 'outline-offset: 2px', symptom: '焦点环样式完全不生效' },
    ],
    related: ['border', 'focus', 'stroke-align'],
  },
  'radius-clip': {
    aliases: ['圆角裁剪', 'overflow hidden', '图片圆角'],
    related: ['radius', 'rounded-image', 'overflow'],
  },

  // ─── G. 组件与控件 ───────────────────────────────────────────────
  button: {
    aliases: ['主按钮', '次按钮', '文字按钮', 'btn'],
    figma: '右侧面板 → Variant：类型（主/次/文字/图标）+ 尺寸 + 状态',
    analogy: '带默认参数的函数：variant、size 就是入参',
    mistakes: [
      { wrong: '手写 bg-blue-500 的 button', right: '统一 Button 组件的默认变体', symptom: '评审打回；hover / disabled 状态还缺失' },
    ],
    related: ['button-group', 'icon-button', 'variant'],
  },
  input: {
    aliases: ['输入框', '文本框', 'textarea'],
    figma: '右侧面板 → Variant：单行/多行 + 状态（默认 / hover / focus / error / disabled）',
    related: ['form-label', 'validation-hint', 'placeholder'],
  },
  search: {
    aliases: ['搜索框', '查询框'],
    related: ['input', 'icon-text-gap'],
  },
  select: {
    aliases: ['下拉选择', '下拉框', 'dropdown'],
    related: ['menu', 'popover'],
  },
  menu: {
    aliases: ['菜单', '操作菜单', 'dropdown menu'],
    related: ['context-menu', 'select'],
  },
  'checkbox-radio': {
    aliases: ['复选框', '单选框', '勾选'],
    related: ['switch', 'form-label'],
  },
  switch: {
    aliases: ['开关', 'toggle', 'switch'],
    figma: '右侧面板 → 组件状态：on / off / disabled',
    mistakes: [
      { wrong: '<button role="switch" aria-checked="true"> 没有文字也没 aria-label', right: '补 aria-label="自动保存"', symptom: '读屏软件念不出这个开关是干什么的' },
    ],
    related: ['segmented', 'checkbox-radio'],
  },
  segmented: {
    aliases: ['分段控制器', '分段选择', 'segmented control'],
    figma: '右侧面板 → 组件状态：选中项 + 未选中项',
    related: ['switch', 'tabs'],
  },
  tag: {
    aliases: ['标签', '分类标记', 'label'],
    related: ['chip', 'badge'],
    extraFeatures: ['胶囊'],
  },
  chip: {
    aliases: ['可删除标签', '标记', 'chip', 'token'],
    figma: '右侧面板 → 组件状态：默认 / hover（出现 ×）',
    related: ['tag', 'badge'],
    extraFeatures: ['胶囊'],
  },
  badge: {
    aliases: ['角标', '徽标', 'badge', '红点'],
    related: ['unread-badge', 'tag'],
  },
  card: {
    aliases: ['卡片', '信息卡'],
    related: ['container', 'shadow'],
  },
  'list-table': {
    aliases: ['列表', '表格', 'table'],
    related: ['row-height', 'selected-row'],
    extraFeatures: ['分隔线'],
  },
  tabs: {
    aliases: ['标签页', 'tab', '页签'],
    related: ['tab-nav', 'segmented'],
  },
  accordion: {
    aliases: ['折叠面板', '手风琴', 'collapse'],
    related: ['tabs', 'drawer'],
  },
  dialog: {
    aliases: ['对话框', '弹窗', 'modal'],
    figma: '通常不给：弹窗的遮罩、间距、宽度要自己按规范补',
    mistakes: [
      { wrong: '<dialog open> 当模态用', right: 'dialog.showModal() 或成熟 Dialog 组件', symptom: '没有遮罩、焦点能跑到背后页面' },
    ],
    related: ['drawer', 'overlay-mask', 'scroll-lock'],
  },
  drawer: {
    aliases: ['抽屉', '侧滑面板', 'drawer'],
    mistakes: [
      { wrong: 'position: fixed; inset-block: 0; transform: translateX(-100%)', right: '补 inset-inline-start: 0 并给宽度', symptom: '抽屉宽度塌成 0，什么都看不见' },
    ],
    related: ['dialog', 'overlay-mask'],
  },
  tooltip: {
    aliases: ['文字提示', '悬浮提示', 'tooltip'],
    figma: '通常不给：悬停提示的触发区域和文案要自己补',
    mistakes: [
      { wrong: '给图标按钮加 title="删除"', right: 'Tooltip 组件 + aria-label', symptom: '提示样式不可控，触屏上根本不出现' },
    ],
    related: ['popover', 'icon-button'],
  },
  popover: {
    aliases: ['气泡卡片', '浮层', 'popover'],
    related: ['tooltip', 'menu'],
  },
  toast: {
    aliases: ['轻提示', '消息提示', 'toast'],
    related: ['dialog', 'loading'],
  },
  avatar: {
    aliases: ['头像', '用户头像'],
    related: ['rounded-image', 'badge'],
  },
  progress: {
    aliases: ['进度条', 'progress'],
    related: ['skeleton', 'spinner', 'loading'],
  },
  skeleton: {
    aliases: ['骨架屏', '占位骨架', 'skeleton'],
    related: ['progress', 'spinner', 'loading'],
  },
  spinner: {
    aliases: ['加载圈', '转圈', 'loading spinner'],
    related: ['progress', 'skeleton', 'loading'],
  },
  breadcrumb: {
    aliases: ['面包屑', '路径导航'],
    related: ['pagination', 'top-nav'],
  },
  pagination: {
    aliases: ['分页', '页码', '翻页'],
    related: ['breadcrumb', 'list-table'],
  },
  'empty-state': {
    aliases: ['空状态', '空页面', '没有数据'],
    related: ['error', 'skeleton', 'image-placeholder'],
  },
  'button-group': {
    aliases: ['按钮组', '按钮组合'],
    related: ['button', 'segmented'],
  },
  'icon-button': {
    aliases: ['图标按钮', '纯图标按钮'],
    related: ['button', 'tooltip', 'icon-text-gap'],
  },
  'context-menu': {
    aliases: ['右键菜单', '上下文菜单'],
    related: ['menu', 'popover'],
  },
  tree: {
    aliases: ['树形控件', '树', 'tree'],
    related: ['list-table', 'accordion'],
  },
  slider: {
    aliases: ['滑块', '拖动条', 'range'],
    related: ['progress', 'rating'],
  },
  rating: {
    aliases: ['评分', '星级', 'stars'],
    related: ['slider'],
  },
  'date-picker': {
    aliases: ['日期选择', '日历', 'date picker'],
    related: ['popover', 'select'],
  },
  upload: {
    aliases: ['上传', '文件上传', '拖拽上传'],
    related: ['button', 'progress'],
  },
  'form-label': {
    aliases: ['表单标签', 'label'],
    related: ['input', 'required-mark'],
  },
  'required-mark': {
    aliases: ['必填标记', '星号', 'required'],
    related: ['form-label', 'validation-hint'],
  },
  'validation-hint': {
    aliases: ['校验提示', '错误提示', '表单报错'],
    related: ['error', 'required-mark'],
  },

  // ─── H. 状态与反馈 ───────────────────────────────────────────────
  default: {
    aliases: ['默认态'],
    related: ['hover', 'disabled'],
  },
  hover: {
    aliases: ['悬停', '鼠标经过', 'hover 态'],
    mistakes: [
      { wrong: 'hover 时加粗边框（1.5px → 2px）', right: '只换颜色，或预留同等宽度的描边', symptom: '鼠标扫过时旁边元素抖一下' },
    ],
    related: ['active', 'focus'],
  },
  focus: {
    aliases: ['聚焦', '焦点环', 'focus ring'],
    related: ['focus-order', 'outline-vs-border'],
  },
  active: {
    aliases: ['按下', '点击态', 'pressed'],
    related: ['hover', 'selected'],
  },
  selected: {
    aliases: ['选中态', '已选'],
    related: ['selected-row', 'active'],
  },
  disabled: {
    aliases: ['禁用', '不可用'],
    mistakes: [
      { wrong: '只加 opacity 假装禁用', right: 'disabled + cursor-not-allowed', symptom: '用户点了还有反应，报错还弹出来' },
    ],
    related: ['readonly', 'loading'],
  },
  readonly: {
    aliases: ['只读'],
    related: ['disabled'],
  },
  loading: {
    aliases: ['加载中', 'loading 状态'],
    related: ['spinner', 'skeleton', 'progress'],
  },
  error: {
    aliases: ['错误态', '报错'],
    related: ['validation-hint', 'empty-state'],
  },
  'focus-order': {
    aliases: ['焦点顺序', 'Tab 顺序'],
    related: ['focus'],
  },
  'unread-badge': {
    aliases: ['未读角标', '红点', '未读数'],
    related: ['badge'],
  },
  'selected-row': {
    aliases: ['选中行', '表格选中'],
    related: ['selected', 'list-table'],
  },

  // ─── I. 图标与图像 ───────────────────────────────────────────────
  'icon-type': {
    aliases: ['图标类型', '线性图标', '面性图标'],
    related: ['icon-font', 'svg-lottie'],
  },
  'optical-alignment': {
    aliases: ['视觉对齐', '图标偏了'],
    related: ['icon-text-gap', 'alignment'],
  },
  'icon-text-gap': {
    aliases: ['图标文字间距', 'icon gap'],
    related: ['optical-alignment', 'gap'],
  },
  'object-fit': {
    aliases: ['图片填充模式', 'object-fit', 'cover', 'contain'],
    related: ['crop-focus', 'rounded-image'],
  },
  'crop-focus': {
    aliases: ['裁剪焦点', 'object-position'],
    related: ['object-fit'],
  },
  'aspect-ratio': {
    aliases: ['宽高比', '比例', 'aspect-ratio'],
    related: ['object-fit', 'skeleton'],
  },
  'rounded-image': {
    aliases: ['圆角图片', '头像圆角'],
    related: ['radius-clip', 'avatar'],
    extraFeatures: ['圆角'],
  },
  'image-placeholder': {
    aliases: ['图片占位', '加载失败', '图片兜底'],
    related: ['skeleton', 'empty-state'],
  },
  'svg-lottie': {
    aliases: ['SVG', 'Lottie', '矢量动画'],
    related: ['icon-type', 'lazy-image'],
  },
  'icon-font': {
    aliases: ['图标字体', 'iconfont'],
    related: ['icon-type'],
  },
  'responsive-image': {
    aliases: ['响应式图片', 'srcset', '多倍图'],
    related: ['lazy-image', 'object-fit'],
  },
  'lazy-image': {
    aliases: ['懒加载', 'loading=lazy'],
    related: ['skeleton', 'responsive-image'],
  },

  // ─── J. 动效与滚动 ───────────────────────────────────────────────
  transition: {
    aliases: ['过渡', 'transition'],
    related: ['animation-vs-transition', 'duration-delay', 'easing'],
  },
  easing: {
    aliases: ['缓动', 'ease', 'cubic-bezier'],
    related: ['transition', 'duration-delay'],
  },
  'duration-delay': {
    aliases: ['时长', '延迟', 'duration'],
    related: ['transition', 'easing'],
  },
  'enter-exit': {
    aliases: ['进入动画', '退场动画'],
    related: ['fade-slide-scale', 'transition'],
  },
  'fade-slide-scale': {
    aliases: ['淡入', '位移', '缩放'],
    related: ['enter-exit', 'easing'],
  },
  'scroll-container': {
    aliases: ['滚动容器', 'overflow auto'],
    related: ['overflow', 'scrollbar'],
  },
  scrollbar: {
    aliases: ['滚动条', '隐藏滚动条'],
    mistakes: [
      { wrong: '用 ::-webkit-scrollbar 改内嵌 WebView 的滚动条颜色', right: '用 JS 浮层滚动条组件', symptom: '桌面 Chrome 好看，内嵌 WebView 里恢复系统默认' },
    ],
    related: ['scroll-container', 'platform'],
  },
  'scroll-snap': {
    aliases: ['滚动吸附', 'snap'],
    related: ['scroll-container', 'infinite-scroll'],
  },
  'infinite-scroll': {
    aliases: ['无限滚动', '加载更多'],
    related: ['spinner', 'scroll-container'],
  },
  'animation-vs-transition': {
    aliases: ['动画', 'animation', 'transition 区别'],
    mistakes: [
      { wrong: 'transition: all 200ms', right: '只列 background-color / transform', symptom: '宽度、位置一起动，滚动时卡顿' },
    ],
    related: ['transition', 'reduced-motion'],
  },
  'reduced-motion': {
    aliases: ['减少动效', 'prefers-reduced-motion'],
    related: ['animation-vs-transition'],
  },
  'scroll-through': {
    aliases: ['滚动穿透', 'overscroll'],
    related: ['scroll-lock', 'drawer'],
  },

  // ─── K. 端与容器差异 ─────────────────────────────────────────────
  platform: {
    aliases: ['端', '设备', '桌面移动'],
    mistakes: [
      { wrong: '在每个组件里各写一份 /iPhone|Android/ 判断', right: '端判断收敛到一个工具函数', symptom: '改一处漏两处，iPad 一会算移动一会算桌面' },
    ],
    related: ['host', 'viewport'],
  },
  host: {
    aliases: ['宿主', '容器', 'WebView', '侧边栏'],
    analogy: '运行环境：同一份代码跑在浏览器和内嵌 WebView 里，能力清单不一样',
    related: ['platform', 'clipboard', 'composite-layer'],
  },
  viewport: {
    aliases: ['视口', '100vh', 'dvh'],
    mistakes: [
      { wrong: 'height: 100vh', right: 'height: 100dvh', symptom: '地址栏收起时底部内容被截掉一截' },
    ],
    related: ['platform', 'keyboard'],
  },
  'safe-area': {
    aliases: ['安全区', '刘海', 'safe-area-inset'],
    related: ['viewport', 'fixed'],
  },
  'font-rendering': {
    aliases: ['字体渲染差异', 'Safari 字体'],
    related: ['font-family', 'platform'],
  },
  'composite-layer': {
    aliases: ['合成层', 'transform 祖先', '像素残留'],
    mistakes: [
      { wrong: '合成层里用 opacity 过渡做 hover 显隐', right: 'invisible / visible', symptom: '按钮出现后再也不消失，桌面浏览器正常、内嵌 WebView 异常' },
    ],
    related: ['host', 'hover'],
  },
  keyboard: {
    aliases: ['键盘弹起', '输入法', 'visualViewport'],
    related: ['viewport', 'scroll-lock'],
  },
  clipboard: {
    aliases: ['剪贴板', '复制失败', 'clipboard'],
    mistakes: [
      { wrong: 'await navigator.clipboard.writeText(text)', right: '封装一个带 execCommand 兜底的复制函数', symptom: '内嵌 WebView 不开放异步剪贴板，复制恒失败' },
    ],
    related: ['host'],
  },
  'retina-1px': {
    aliases: ['1px 细线', '高清屏细线', '0.5px'],
    related: ['border', 'divider'],
  },
  'font-flash': {
    aliases: ['字体闪烁', 'font-display', 'FOUT'],
    related: ['font-family', 'platform'],
  },

  // ─── L. 交付物与标注 ─────────────────────────────────────────────
  annotation: {
    aliases: ['标注', '尺寸标注', 'Dev Mode'],
    figma: 'Figma Dev Mode（Shift + D）可以直接看到间距、字号、颜色',
    related: ['design-token', 'spacing-scale'],
  },
  export: {
    aliases: ['切图', '导出', '2x'],
    figma: '右侧面板 → Export（1x / 2x / 3x）',
    related: ['aspect-ratio', 'object-fit'],
  },
  'design-token': {
    aliases: ['设计规范', 'token', 'Design Token'],
    mistakes: [
      { wrong: '在页面里写死 --color-primary: #C4553F', right: '用已有的色阶 token', symptom: '换主题时这一块不跟着变' },
    ],
    related: ['palette-scale', 'radius', 'spacing-scale'],
  },
  version: {
    aliases: ['版本', '变更记录', 'changelog'],
    related: ['annotation'],
  },
  'default-state-trap': {
    aliases: ['默认态陷阱', '状态不全'],
    related: ['hover', 'disabled', 'empty-state', 'error', 'loading'],
  },
  watermark: {
    aliases: ['水印'],
    related: ['opacity', 'overlay-mask'],
  },

  // ─── M. 定位与层叠 ───────────────────────────────────────────────
  absolute: {
    aliases: ['绝对定位', 'position absolute'],
    related: ['fixed', 'constraint'],
  },
  fixed: {
    aliases: ['固定定位', 'position fixed'],
    mistakes: [
      { wrong: '把 fixed 浮层放进带 transform 的抽屉里', right: '浮层挂到 body 或去掉 transform 祖先', symptom: '浮层只盖住抽屉那一小块' },
    ],
    related: ['absolute', 'stacking-context', 'composite-layer'],
  },
  sticky: {
    aliases: ['粘性定位', '吸顶'],
    related: ['fixed', 'scroll-container'],
  },
  'stacking-context': {
    aliases: ['层叠上下文', 'z-index 无效'],
    related: ['z-index', 'layer-order', 'fixed'],
  },
  overflow: {
    aliases: ['溢出', '裁剪', 'overflow'],
    related: ['radius-clip', 'scroll-container'],
  },
  'overlay-mask': {
    aliases: ['遮罩', '蒙层', 'overlay'],
    related: ['dialog', 'drawer'],
  },
  'scroll-lock': {
    aliases: ['滚动锁定', '背景不滚'],
    mistakes: [
      {
        wrong: '只设置 body.style.overflow = "hidden"',
        right: '同时把滚动条宽度补成 body 的 padding-right',
        symptom: '弹层一打开，整页内容横向抖一下（滚动条消失、视口变宽）',
      },
    ],
    related: ['scroll-through', 'dialog'],
  },
  'back-to-top': {
    aliases: ['回到顶部', '悬浮按钮'],
    related: ['sticky', 'scroll-container'],
  },

  // ─── N. 数据可视化 ───────────────────────────────────────────────
  axis: {
    aliases: ['坐标轴', 'axis'],
    related: ['gridline', 'bar-chart'],
  },
  gridline: {
    aliases: ['网格线', 'gridline'],
    related: ['axis'],
  },
  legend: {
    aliases: ['图例', 'legend'],
    related: ['chart-tooltip', 'bar-chart'],
  },
  'data-label': {
    aliases: ['数据标签', '数值标签'],
    related: ['chart-tooltip'],
  },
  'chart-tooltip': {
    aliases: ['图表提示', 'tooltip'],
    related: ['tooltip', 'legend'],
  },
  'bar-chart': {
    aliases: ['柱状图', '条形图'],
    related: ['line-chart', 'axis'],
  },
  'line-chart': {
    aliases: ['折线图', '趋势图'],
    related: ['bar-chart', 'axis'],
  },
  'donut-chart': {
    aliases: ['环形图', '饼图', 'donut'],
    related: ['legend'],
  },

  // ─── O. 页面框架与导航 ───────────────────────────────────────────
  'top-nav': {
    aliases: ['顶部导航', '主导航'],
    related: ['side-nav', 'tab-nav'],
  },
  'side-nav': {
    aliases: ['侧边导航', '侧栏'],
    related: ['top-nav', 'tooltip'],
  },
  'page-header': {
    aliases: ['页头', '标题区'],
    related: ['breadcrumb', 'page-footer'],
  },
  'page-footer': {
    aliases: ['页脚', '底部'],
    related: ['page-header'],
  },
  'tab-nav': {
    aliases: ['标签导航', '页签导航'],
    related: ['tabs', 'top-nav'],
  },
  'page-transition': {
    aliases: ['页面切换', '路由过渡'],
    related: ['transition', 'fade-slide-scale'],
  },
};
