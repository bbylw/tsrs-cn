import { useState, type CSSProperties } from 'react';
import { PROJECTS } from '../data/bench';
import { EngineCore } from './EngineCore';
import { Cmd } from './ui';

export function Hero() {
  const marqueeNames = PROJECTS.map((p) => p.name);
  const [paused, setPaused] = useState(false);

  return (
    <section id="top" className="relative overflow-hidden pt-24 pb-12 md:pt-28 md:pb-16">
      <div className="blueprint pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="hero-status stage-in flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2.5 font-mono text-[10px] tracking-[0.12em] text-ash uppercase">
          <span className="flex items-center gap-2 text-ember">
            <i className="status-led" aria-hidden="true" />
            TSRS 7.1.2 / Release
          </span>
          <span className="hidden md:inline">Rust Engine for TypeScript 7</span>
          <span>2027-01-01 / Apache-2.0</span>
        </div>
      </div>

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 pt-10 md:px-8 md:pt-14 lg:grid-cols-[minmax(0,11fr)_minmax(0,9fr)] lg:gap-12">
        <div className="min-w-0 max-w-[700px]">
          <p className="tag stage-in mb-5" style={{ '--sd': '0ms' } as CSSProperties}>
            TypeScript 7 / Rust 直替 / Drop-in
          </p>
          <h1
            id="hero-heading"
            tabIndex={-1}
            className="hero-h stage-in"
            style={{ '--sd': '60ms' } as CSSProperties}
          >
            语义不变，
            <br />
            <span className="fire-text">速度重写。</span>
          </h1>
          <p
            className="lead-pretty stage-in mt-6 max-w-[56ch] text-base leading-[1.8] text-fog md:text-[17px]"
            style={{ '--sd': '140ms' } as CSSProperties}
          >
            tsrs 7.1.2 是 TypeScript 7 编译器与语言服务器的 Rust
            直替。默认模式与官方行为逐项对齐；开启{' '}
            <code className="num nw border border-seam bg-slab px-1.5 py-0.5 text-sm text-bone">
              --fast
            </code>{' '}
            后在 19 个大型项目上提速{' '}
            <span className="num nw font-semibold text-bone">1.71×–6.62×</span>，峰值内存降低{' '}
            <span className="num nw font-semibold text-bone">1.70×–2.75×</span>。
          </p>

          <div
            className="stage-in mt-8 flex flex-wrap items-center gap-3"
            style={{ '--sd': '220ms' } as CSSProperties}
          >
            <a className="btn-fire text-base" href="#start">
              三步跑通
            </a>
            <a
              className="btn-ghost"
              href="https://tsrs-playground.void.app"
              rel="noreferrer"
              target="_blank"
            >
              浏览器 playground
            </a>
          </div>

          <div className="stage-in mt-7 max-w-md" style={{ '--sd': '300ms' } as CSSProperties}>
            <Cmd compact text="pnpm add -D tsrs" />
          </div>

          <p
            className="stage-in num mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] tracking-[0.03em] text-ash sm:text-[11px]"
            style={{ '--sd': '380ms' } as CSSProperties}
          >
            <span>7.1.2</span>
            <span className="text-seam2" aria-hidden="true">
              /
            </span>
            <span>Apache-2.0</span>
            <span className="text-seam2" aria-hidden="true">
              /
            </span>
            <span>目标 TypeScript 7.1.2</span>
            <span className="text-seam2" aria-hidden="true">
              /
            </span>
            <span>19/19 基准零差异</span>
          </p>
        </div>

        <div className="stage-in min-w-0" style={{ '--sd': '180ms' } as CSSProperties}>
          <EngineCore />
        </div>
      </div>

      <div className="relative mx-auto mt-14 max-w-7xl px-5 md:mt-16 md:px-8">
        <div className="flex border-y border-seam">
          <div className="hidden shrink-0 items-center gap-2 border-r border-seam bg-ember px-4 font-mono text-[10px] font-bold tracking-[0.12em] text-[#10110e] uppercase sm:flex">
            Scope / 19 项目
          </div>
          <div className="min-w-0 flex-1 py-3">
            <div
              className="marquee"
              data-paused={paused ? 'true' : undefined}
              aria-label="受检的 19 个项目"
            >
              <div className="marquee-track num text-[12px] text-fog">
                {marqueeNames.map((n, i) => (
                  <span key={n} className="flex items-baseline gap-2 whitespace-nowrap">
                    <span className="text-[9px] text-ember" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {n}
                  </span>
                ))}
                <span className="marquee-dupe" aria-hidden="true">
                  {marqueeNames.map((n, i) => (
                    <span key={`dup-${n}`} className="flex items-baseline gap-2 whitespace-nowrap">
                      <span className="text-[9px] text-ember">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {n}
                    </span>
                  ))}
                </span>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="shrink-0 cursor-pointer border-l border-seam px-4 font-mono text-[10px] text-ash transition-colors hover:bg-slab hover:text-bone"
          >
            {paused ? '继续滚动' : '暂停滚动'}
          </button>
        </div>
      </div>
    </section>
  );
}
