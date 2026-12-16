import { useMemo, useSyncExternalStore } from 'react';
import { CATEGORIES } from '@/data/categories';
import type { CategoryId } from '@/types';

export interface ListRoute {
  kind: 'list';
  q: string;
  category: CategoryId | 'all';
  tags: string[];
}

export type Route = ListRoute | { kind: 'term'; id: string } | { kind: 'compare'; ids: string[] };

const CATEGORY_IDS = new Set<string>(CATEGORIES.map((category) => category.id));
const NAVIGATE_EVENT = 'atlas:navigate';

/** 从详情返回时回到上一次的列表状态（分类、搜索词、标签） */
let lastListHash = '#/';

export function listHash(route: ListRoute): string {
  const params = new URLSearchParams();
  if (route.q) params.set('q', route.q);
  if (route.category !== 'all') params.set('c', route.category);
  if (route.tags.length > 0) params.set('f', route.tags.map((tag) => encodeURIComponent(tag)).join(','));
  const qs = params.toString();
  return `#/${qs ? `?${qs}` : ''}`;
}

export function parseRoute(hash: string): Route {
  const raw = hash.replace(/^#/, '');
  const [path, qs] = raw.split('?');
  const params = new URLSearchParams(qs ?? '');

  if (path.startsWith('/t/')) {
    const id = decodeURIComponent(path.slice(3));
    return id ? { kind: 'term', id } : { kind: 'list', q: '', category: 'all', tags: [] };
  }

  if (path === '/compare') {
    const ids = (params.get('ids') ?? '')
      .split(',')
      .map((id) => decodeURIComponent(id))
      .filter(Boolean);
    return { kind: 'compare', ids };
  }

  const rawCategory = params.get('c');
  const category = rawCategory && CATEGORY_IDS.has(rawCategory) ? (rawCategory as CategoryId) : 'all';
  const tags = (params.get('f') ?? '')
    .split(',')
    .map((tag) => decodeURIComponent(tag))
    .filter(Boolean);

  return { kind: 'list', q: params.get('q') ?? '', category, tags };
}

function subscribe(onStoreChange: () => void): () => void {
  window.addEventListener('hashchange', onStoreChange);
  window.addEventListener(NAVIGATE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener('hashchange', onStoreChange);
    window.removeEventListener(NAVIGATE_EVENT, onStoreChange);
  };
}

export function useRoute(): Route {
  const hash = useSyncExternalStore(
    subscribe,
    () => window.location.hash || '#/',
    () => '#/',
  );

  return useMemo(() => parseRoute(hash), [hash]);
}

function navigate(hash: string, replace: boolean): void {
  if (window.location.hash === hash) return;
  if (replace) {
    window.history.replaceState(null, '', hash);
    window.dispatchEvent(new Event(NAVIGATE_EVENT));
    return;
  }
  window.location.hash = hash;
}

export function currentListRoute(): ListRoute {
  const route = parseRoute(window.location.hash || '#/');
  if (route.kind === 'list') return route;
  // 在详情/对比页上发起搜索时，沿用上一次列表的分类和标签，不要把他们清掉
  return parseRoute(lastListHash) as ListRoute;
}

export function rememberList(route: ListRoute): void {
  lastListHash = listHash(route);
}

export function updateList(patch: Partial<Omit<ListRoute, 'kind'>>, replace = true): void {
  const onList = parseRoute(window.location.hash || '#/').kind === 'list';
  const next: ListRoute = { ...currentListRoute(), ...patch };
  lastListHash = listHash(next);
  // 从详情页发起搜索时压一条历史，用户还能返回刚才那一条术语
  navigate(lastListHash, replace && onList);
}

export function goList(): void {
  navigate(lastListHash, false);
}

export function goTerm(id: string): void {
  const route = parseRoute(window.location.hash || '#/');
  if (route.kind === 'list') lastListHash = listHash(route);
  navigate(`#/t/${encodeURIComponent(id)}`, false);
}

export function goCompare(ids: string[]): void {
  navigate(`#/compare?ids=${ids.map((id) => encodeURIComponent(id)).join(',')}`, false);
}
