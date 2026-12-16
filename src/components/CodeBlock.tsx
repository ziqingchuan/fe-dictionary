import { useState } from 'react';
import { cn } from '@/lib/cn';
import { copyText } from '@/lib/clipboard';

export function CodeBlock({ code, label = '代码' }: { code: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    const ok = await copyText(code);
    if (!ok) return;
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="relative mt-2">
      <pre className="code-block" aria-label={label}>
        {code}
      </pre>
      <button
        type="button"
        onClick={onCopy}
        aria-label={`复制${label}`}
        className={cn(
          'absolute right-1 top-1 rounded-[4px] border-[1.5px] px-1.5 py-[1px] text-[10px] leading-4 transition-colors',
          copied ? 'border-ink bg-mint/50 text-ink' : 'border-warm-gray bg-paper text-ink-soft hover:border-ink hover:text-ink',
        )}
      >
        {copied ? '已复制' : '复制'}
      </button>
      <span aria-live="polite" className="sr-only">
        {copied ? `${label}已复制` : ''}
      </span>
    </div>
  );
}
