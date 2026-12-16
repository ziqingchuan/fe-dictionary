import { useEffect, useRef, useState } from 'react';
import type { ComponentType } from 'react';
import { cn } from '@/lib/cn';

/**
 * 示意图懒挂载：进入视口附近才渲染 Demo。
 * 175 个 Demo 全量挂载会同时播放动画、跑计时器，列表滚动会明显掉帧。
 */
export function LazyDemo({ Component, className }: { Component: ComponentType; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || visible) return;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '240px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <div ref={ref} className={cn('min-h-[140px]', className)}>
      {visible ? (
        <Component />
      ) : (
        <div
          aria-hidden
          className="flex min-h-[140px] w-full items-center justify-center rounded-[10px] border-[1.5px] border-dashed border-warm-gray bg-paper text-[10px] text-ink-soft"
        >
          示意图加载中…
        </div>
      )}
    </div>
  );
}
