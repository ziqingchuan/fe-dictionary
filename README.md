# 视觉还原术语图鉴

设计稿上的每个视觉元素，用前端代码画出来 + 标上名字 + 给出实现代码，并且尽量回答三个问题：

1. 这东西叫什么（搜索 / 看图反查 / Figma 面板位置）
2. 怎么写（通用 CSS + 设计 token 的用法）
3. 我写得对不对（常见错误对照、交互示意）

- 条目数：179 条，15 个分类
- 纯前端静态项目，无后端、无数据库
- UI 风格：清新简约手绘风（规范见 `docs/2026-12-01-视觉还原术语图鉴-分类梳理与方案.md` 第二节）
- 支持暗色模式（护眼），右上角切换，状态本地保存

## 怎么用

- **找不到名字**：右上角搜索支持中文、英文、别名和口语说法（如「胶囊」「两个按钮之间的距离」），也搜 Figma 位置和后端类比；`⌘K` / `Ctrl+K` 打开快速搜索。
- **看到一个东西不知道是什么**：左侧分类，或「看图反查」按内容形态 / 看起来像 / 会不会变 / 在哪几个维度同时筛。
- **要照着写**：点开条目看详情，里面有代码、Figma 面板位置、用后端概念做的类比、常见错误对照。
- **容易混**：条目右上角点「对比」，最多选 4 条并排看。
- **发给同事**：详情页有独立地址（`#/t/<id>`），复制链接即可。

## 开发

```bash
pnpm install
pnpm dev            # http://localhost:5173
pnpm build          # 类型检查 + 内容检查 + 生产构建
pnpm typecheck
pnpm check:content  # 校验 id 唯一、分类/标签白名单、related 悬空、README 条数
```

## 目录

```
src/
├── data/
│   ├── categories.ts        15 个分类
│   ├── facets.ts            看图反查的标签分组（新增标签必须登记）
│   ├── annotations.ts       别名 / Figma 位置 / 后端类比 / 常见错误 / 相关术语
│   └── terms/               按分类拆分的条目（a-canvas … o-shell）
├── components/
│   ├── sketch.tsx           Stage / Sketch / Pointer / Arrow 等手绘风基元
│   ├── TermCard.tsx         列表卡片（示意图懒挂载）
│   ├── TermDetail.tsx       详情页
│   ├── CompareView.tsx      并排对比
│   ├── CommandPalette.tsx   ⌘K 快速搜索
│   ├── FeatureFilter.tsx    看图反查
│   ├── LazyDemo.tsx         进入视口才挂载示意图
│   ├── CodeBlock.tsx        代码块 + 复制
│   └── ThemeToggle.tsx      明暗切换
├── lib/
│   ├── route.ts             hash 路由（#/、#/t/:id、#/compare）与列表状态
│   ├── search.ts            多关键词搜索 + 高亮
│   ├── clipboard.ts         复制兜底（WebView 可能不开放 Clipboard API）
│   ├── cn.ts
│   └── theme.ts             主题读写与预设
├── App.tsx                  布局、分类、搜索、筛选、对比栏
└── types.ts                 Term / TermAnnotation / Category 类型
```

## 加一个条目

1. 在对应分类文件（如 `src/data/terms/c-typography.tsx`）里加一条 `Term`；
2. `Demo` 用 `Stage` + `Sketch` + `Pointer` 画示意图，一张图只讲一个术语；
   - 示意图要能指出「是哪一块」时，优先让目标块 hover 高亮，确实需要标注再用 `Pointer`，箭头尖端落在目标块上；图上不放文字胶囊；
   - 能用滑块（`Playground`）、分段切换（`Segmented`）、hover / 点击、重播（`Stage replay`）讲清楚的，不要画成静态图；
3. `features` 从 `src/data/facets.ts` 已登记的标签里选 1~3 个，用于「看图反查」；
4. 到 `src/data/annotations.ts` 补 `aliases`（口语说法）、`figma`（设计工具面板位置）、`analogy`（后端类比）、`mistakes`（写错 → 写对 → 会看到什么）、`related`（容易混的术语 id）。没有补充也行，但新人最需要的往往就是这几行；
5. 跑 `pnpm check:content`，再跑 `pnpm build`。

## 约定

- 示意图只用来指「是哪一块」，精确数值以 `code` 字段为准；
- 颜色统一走 `src/index.css` 的 CSS 变量（RGB 通道），亮暗两套值；组件里不写 `dark:` 变体，也不写死色值；
- `code` 字段给通用写法，不同项目的 token 和组件差异请按所在项目的设计规范替换，不要直接把示例色值抄进业务代码；
- 动画遵守 `prefers-reduced-motion`（`src/index.css` 已统一处理）。
