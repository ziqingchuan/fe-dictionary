import type { ComponentType } from 'react';

export type CategoryId =
  | 'canvas'
  | 'layout'
  | 'typography'
  | 'spacing'
  | 'color'
  | 'stroke'
  | 'components'
  | 'states'
  | 'icon'
  | 'motion'
  | 'platform'
  | 'handoff'
  | 'positioning'
  | 'dataviz'
  | 'shell';

export interface Category {
  id: CategoryId;
  index: string;
  name: string;
  en: string;
  question: string;
}

export interface Term {
  id: string;
  category: CategoryId;
  name: string;
  en: string;
  desc: string;
  code: string;
  features: string[];
  Demo: ComponentType;
}

/** 一条「写错 → 写对 → 会看到什么」的错误对照，给刚写前端的同学看 */
export interface TermMistake {
  wrong: string;
  right: string;
  symptom: string;
}

/**
 * 条目的补充信息。和条目本身分开放：
 * 条目正文在 terms/*，这里只放面向新人的解释、Figma 位置和常见错误，
 * 一条术语没有补充也能正常展示。
 */
export interface TermAnnotation {
  /** 口头说法、别名，用来补搜索（用户往往不知道正式术语名） */
  aliases?: string[];
  /** 设计工具右侧/左侧面板里的位置 */
  figma?: string;
  /** 用后端熟悉的概念类比 */
  analogy?: string;
  mistakes?: TermMistake[];
  /** 容易混的术语 id */
  related?: string[];
  /** 补充反查标签，必须登记在 data/facets.ts 的分组里 */
  extraFeatures?: string[];
}

export type AnnotationMap = Record<string, TermAnnotation>;
