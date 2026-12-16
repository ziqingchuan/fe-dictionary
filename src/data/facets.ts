/**
 * 看图反查的标签按维度分组。
 * **新增标签必须登记在这里**，否则 scripts/check-content.mjs 会报错，
 * 避免各条目各写各的标签、最后搜"边框"只出来两条。
 */
export interface FeatureGroup {
  id: string;
  name: string;
  hint: string;
  tags: string[];
}

export const FEATURE_GROUPS: FeatureGroup[] = [
  {
    id: 'content',
    name: '内容形态',
    hint: '里面装的是什么',
    tags: ['文字', '多行文字', '图片', '图标', '图表', '多元素', '表单控件'],
  },
  {
    id: 'look',
    name: '看起来像',
    hint: '外圈、底色、形状',
    tags: ['边框', '阴影', '圆角', '胶囊', '分隔线', '颜色', '浮层', '容器', '布局', '框架'],
  },
  {
    id: 'behavior',
    name: '会不会变',
    hint: '有没有状态、动不动、要不要滚',
    tags: ['状态', '动效', '滚动', '可交互'],
  },
  {
    id: 'where',
    name: '在哪 / 多大',
    hint: '放在哪、占多大、什么时候交付',
    tags: ['尺寸', '交付'],
  },
];

export const FEATURE_TAGS = new Set(FEATURE_GROUPS.flatMap((group) => group.tags));

export const FEATURE_GROUP_OF = new Map<string, FeatureGroup>(
  FEATURE_GROUPS.flatMap((group) => group.tags.map((tag) => [tag, group] as const)),
);
