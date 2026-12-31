import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../lib/hooks';

const SEGMENTS: { text: string; accent?: boolean; br?: boolean }[] = [
  { text: '同一套 ' },
  { text: 'TypeScript 语义，' },
  { text: '零改配置直替。', br: true },
  { text: '14,133 条编译基线与千仓验证，' },
  { text: '把分钟级全量检查，', accent: true },
  { text: '压进毫秒与秒级响应。', accent: true },
];

/**
 * Scroll-driven tagline reveal: segments illuminate in reading order as the band crosses the viewport.
 */
export function TaglineReveal() {
  const ref = useRef<HTMLElement | null>(null);
  const [litCount, setLitCount] = useState(() => (prefersReducedMotion() ? SEGMENTS.length : 1));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      setLitCount(SEGMENTS.length);
      return;
    }

    const ac = new AbortController();
    let raf = 0;

    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const progress = Math.min(Math.max((vh * 0.82 - rect.top) / (vh * 0.46), 0), 1);
      const next = Math.max(1, Math.ceil(progress * SEGMENTS.length));
      setLitCount((prev) => (prev === next ? prev : next));
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) schedule();
      },
      { threshold: [0, 0.2, 0.5, 0.8, 1] },
    );
    io.observe(el);

    window.addEventListener('scroll', schedule, { passive: true, signal: ac.signal });
    update();

    return () => {
      io.disconnect();
      ac.abort();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={ref} className="tagline-band deferred-section relative py-24 md:py-36">
      <span className="tagline-ghost" aria-hidden="true">
        ZERO DIFF
      </span>
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-8 flex items-center gap-3">
          <p className="tag min-w-0">02 / 契约</p>
          <span className="h-px min-w-6 flex-1 bg-bone/15" aria-hidden="true" />
          <span className="num hidden text-[10px] tracking-[0.14em] text-ash sm:inline">
            SAME TSCONFIG / SAME DIAGNOSTICS
          </span>
        </div>
        <p className="max-w-[1040px] text-3xl leading-[1.3] font-black tracking-[-0.03em] text-balance md:text-[3.1rem] md:leading-[1.24]">
          {SEGMENTS.map((seg, i) => (
            <span key={seg.text}>
              <span
                className={`tagline-word ${i < litCount ? 'lit' : ''} ${seg.accent ? 'accent' : ''}`}
              >
                {seg.text}
              </span>
              {seg.br && <br className="hidden sm:inline" />}
            </span>
          ))}
        </p>
        <p className="num mt-9 text-[10px] tracking-[0.14em] text-ash uppercase">
          19/19 projects / 14,133 error baselines / 0 config changes
        </p>
      </div>
    </section>
  );
}
