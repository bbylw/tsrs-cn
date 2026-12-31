import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { useReveal } from '../lib/hooks';

export function Reveal({
  children,
  className = '',
  delay = 0,
  as: Tag = 'div',
  id,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'section' | 'article' | 'li' | 'figure';
  id?: string;
}) {
  const ref = useReveal<HTMLElement>();
  return (
    <Tag
      id={id}
      ref={ref as never}
      className={`reveal ${className}`}
      style={{ '--rd': `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

let lastCopyAnnouncement = '';

function legacyCopy(text: string): boolean {
  const field = Object.assign(document.createElement('textarea'), { value: text });
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    field.remove();
  }
}

export function CopyButton({
  text,
  label = '复制',
  targetLabel,
}: {
  text: string;
  label?: string;
  targetLabel?: string;
}) {
  const [status, setStatus] = useState<'idle' | 'done' | 'failed'>('idle');
  const [announcement, setAnnouncement] = useState('');
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const report = (ok: boolean) => {
    window.clearTimeout(timer.current);
    setStatus(ok ? 'done' : 'failed');
    let msg = ok ? '已复制到剪贴板' : '复制失败';
    if (msg === lastCopyAnnouncement) msg += '\u00A0';
    lastCopyAnnouncement = msg;
    setAnnouncement('');
    requestAnimationFrame(() => setAnnouncement(msg));

    timer.current = window.setTimeout(() => {
      setStatus('idle');
      setAnnouncement('');
    }, 1800);
  };

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        report(true);
        return;
      }
      report(legacyCopy(text));
    } catch {
      report(legacyCopy(text));
    }
  };

  return (
    <span className="inline-flex shrink-0 items-center">
      <button
        type="button"
        aria-label={`${label}：${targetLabel ?? text}`}
        className={`copy-btn num shrink-0 cursor-pointer ${
          status === 'done' ? 'is-done' : status === 'failed' ? 'is-failed' : ''
        }`}
        onClick={handleCopy}
      >
        {status === 'done' ? (
          <>
            <span aria-hidden="true">✓ </span>已复制
          </>
        ) : status === 'failed' ? (
          <>
            <span aria-hidden="true">× </span>复制失败
          </>
        ) : (
          label
        )}
      </button>
      <span className="visually-hidden" role="status">
        {announcement}
      </span>
    </span>
  );
}

const wrapUnits = (text: string) =>
  text.includes('<(') ? text.split(/\s+(?=<\()/) : text.split(' ');

export function Cmd({
  text,
  compact = false,
  wrap = false,
}: {
  text: string;
  compact?: boolean;
  wrap?: boolean;
}) {
  return (
    <div className={`cmd-bar ${compact ? 'px-3 py-2' : 'px-3.5 py-2.5'}`}>
      <span className="num select-none font-semibold text-ember" aria-hidden="true">
        $
      </span>
      <code
        className={`num min-w-0 flex-1 text-bone ${
          wrap ? 'leading-relaxed whitespace-normal' : 'overflow-x-auto whitespace-nowrap'
        } ${compact ? 'text-[12px]' : 'text-[13px]'}`}
      >
        {wrap
          ? wrapUnits(text).map((word, i) => (
              <span key={`${word}-${i}`}>
                {i > 0 ? ' ' : ''}
                <span className="whitespace-nowrap">{word}</span>
              </span>
            ))
          : text}
      </code>
      <CopyButton text={text} />
    </div>
  );
}

export function SectionHead({
  tag,
  title,
  lead,
  headingLevel = 'h2',
}: {
  tag: string;
  title: ReactNode;
  lead?: ReactNode;
  headingLevel?: 'h1' | 'h2';
}) {
  const Heading = headingLevel;
  return (
    <Reveal className="mb-10 md:mb-14">
      <div className="mb-5 flex items-center gap-3">
        <p className="tag min-w-0">{tag}</p>
        <span className="h-px min-w-6 flex-1 bg-bone/15" aria-hidden="true" />
      </div>
      <Heading className="h2 max-w-[760px]" tabIndex={headingLevel === 'h1' ? -1 : undefined}>
        {title}
      </Heading>
      {lead && (
        <p className="lead-pretty mt-5 max-w-[66ch] text-sm leading-relaxed text-ash md:text-base">
          {lead}
        </p>
      )}
    </Reveal>
  );
}

export function Legend() {
  return (
    <p className="num flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-ash">
      <span className="flex items-center gap-2">
        <i className="legend-swatch legend-ts" aria-hidden="true" />
        TypeScript 7.1 beta
      </span>
      <span className="flex items-center gap-2">
        <i className="legend-swatch legend-rs" aria-hidden="true" />
        tsrs
      </span>
      <span className="flex items-center gap-2">
        <i className="legend-swatch legend-fast" aria-hidden="true" />
        tsrs --fast
      </span>
    </p>
  );
}
