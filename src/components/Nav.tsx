import { useEffect, useId, useRef, useState } from 'react';
import {
  closeDialogWithMotion,
  prefersReducedMotion,
  trapDialogTab,
  useScrollSpy,
} from '../lib/hooks';

const LINKS = [
  { id: 'bench', label: '基准' },
  { id: 'consistency', label: '一致性' },
  { id: 'watch', label: '增量编辑' },
  { id: 'fast', label: '快速模式' },
  { id: 'start', label: '上手' },
];
const IDS = LINKS.map((l) => l.id);
const NO_IDS: string[] = [];

export function Nav({ docs = false }: { docs?: boolean }) {
  const { active, isNative } = useScrollSpy(docs ? NO_IDS : IDS, !docs);
  const [open, setOpen] = useState(false);
  const drawerId = useId();
  const drawerRef = useRef<HTMLDialogElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);

  // Fallback for browsers without CSS Scroll-Driven Animations (`animation-timeline: scroll()`)
  useEffect(() => {
    const bar = progressRef.current;
    if (!bar) return;
    const supportsNative =
      typeof CSS !== 'undefined' && CSS.supports('animation-timeline', 'scroll()');
    if (supportsNative || prefersReducedMotion()) {
      bar.style.transform = supportsNative ? '' : 'scaleX(0)';
      return;
    }

    const ac = new AbortController();
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true, signal: ac.signal });
    window.addEventListener('resize', onScroll, { passive: true, signal: ac.signal });
    return () => {
      ac.abort();
      cancelAnimationFrame(raf);
    };
  }, []);

  // Close mobile drawer automatically if viewport grows to desktop width
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const ac = new AbortController();
    const onChange = () => {
      if (mq.matches && drawerRef.current?.open) {
        drawerRef.current.removeAttribute('data-closing');
        drawerRef.current.close();
      }
    };
    mq.addEventListener('change', onChange, { signal: ac.signal });
    return () => ac.abort();
  }, []);

  const openDrawer = () => {
    const dlg = drawerRef.current;
    if (!dlg || dlg.open) return;
    dlg.removeAttribute('data-closing');
    dlg.showModal();
    setOpen(true);
  };

  const closeDrawer = () => {
    const dlg = drawerRef.current;
    if (!dlg || !dlg.open) return;
    void closeDialogWithMotion(dlg);
  };

  return (
    <header className="site-masthead fixed inset-x-0 top-0 z-50">
      <div
        ref={progressRef}
        className="scroll-progress absolute inset-x-0 top-0 h-[2px] bg-ember"
        style={{ transform: 'scaleX(0)' }}
        aria-hidden="true"
      />
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-5 px-5 md:px-8">
        <a
          href={docs ? '#/' : '#top'}
          className="flex shrink-0 items-center gap-2.5"
          onClick={() => closeDrawer()}
          aria-label="tsrs"
        >
          <span className="wordmark">
            ts<span className="wordmark-rs">rs</span>
          </span>
          <span className="num hidden text-[10px] tracking-[0.08em] text-ash sm:inline">
            v7.1.2
          </span>
        </a>

        <div className="ml-auto flex items-center gap-3">
          <span className="hidden items-center gap-2 font-mono text-[9.5px] tracking-[0.12em] text-ash uppercase xl:flex">
            <i className="status-led green" aria-hidden="true" />
            19/19 exact
          </span>

          <nav
            className={`hidden items-center gap-0.5 md:flex ${docs ? '' : 'nav-spy'}`}
            aria-label="页面"
          >
            {docs ? (
              <>
                <a href="#/" className="nav-link">
                  首页
                </a>
                <a href="#/docs" aria-current="page" className="nav-link">
                  文档
                </a>
                <a
                  href="https://github.com/oxc-project/tsrs"
                  rel="noreferrer"
                  target="_blank"
                  className="nav-link"
                >
                  GitHub
                </a>
              </>
            ) : (
              <>
                {LINKS.map((l, i) => {
                  const isActive = active === l.id;
                  return (
                    <a
                      key={l.id}
                      href={`#${l.id}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={`nav-link ${!isNative && isActive ? 'target-current' : ''}`}
                    >
                      <span className="nav-num hidden 2xl:inline" aria-hidden="true">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {l.label}
                    </a>
                  );
                })}
                <a href="#/docs" className="nav-link">
                  文档
                </a>
              </>
            )}
            <a
              className="btn-fire ml-2 !min-h-9 !px-3.5 !py-1.5 text-sm"
              href="https://www.npmjs.com/package/tsrs"
              rel="noreferrer"
              target="_blank"
            >
              安装 tsrs
            </a>
          </nav>

          <button
            type="button"
            className="flex h-10 w-10 cursor-pointer flex-col items-center justify-center gap-[5px] border border-seam2 bg-soot/70 md:hidden"
            aria-expanded={open}
            aria-controls={drawerId}
            aria-label={open ? '关闭菜单' : '打开菜单'}
            onClick={() => (open ? closeDrawer() : openDrawer())}
          >
            <span
              aria-hidden="true"
              className={`h-[2px] w-4 bg-bone transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? 'translate-y-[7px] rotate-45' : ''}`}
            />
            <span
              aria-hidden="true"
              className={`h-[2px] w-4 bg-bone transition-opacity duration-200 ${open ? 'opacity-0' : ''}`}
            />
            <span
              aria-hidden="true"
              className={`h-[2px] w-4 bg-bone transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? '-translate-y-[7px] -rotate-45' : ''}`}
            />
          </button>
        </div>
      </div>

      <dialog
        ref={drawerRef}
        id={drawerId}
        className="nav-drawer md:hidden"
        aria-label="页面导航（移动端）"
        onClose={() => {
          drawerRef.current?.removeAttribute('data-closing');
          setOpen(false);
        }}
        onCancel={(e) => {
          if (e.cancelable) {
            e.preventDefault();
            closeDrawer();
          }
        }}
        onClick={(e) => {
          if (e.target === drawerRef.current) closeDrawer();
        }}
        onKeyDown={trapDialogTab}
      >
        <div className="mb-6 flex items-center justify-between border-b border-seam pb-4">
          <span className="wordmark">
            ts<span className="wordmark-rs">rs</span>
          </span>
          <button
            type="button"
            autoFocus
            onClick={closeDrawer}
            aria-label="关闭菜单"
            className="num inline-flex h-11 min-w-11 cursor-pointer items-center justify-center border border-seam2 px-3 text-[11px] font-semibold tracking-[0.08em] text-fog uppercase transition-colors hover:border-ember hover:text-ember"
          >
            关闭{' '}
            <span aria-hidden="true" className="ml-1.5 text-base leading-none">
              ×
            </span>
          </button>
        </div>

        <nav aria-label="页面（移动端）">
          <ul>
            {docs && (
              <li>
                <a href="#/" className="drawer-link" onClick={closeDrawer}>
                  <span className="nav-num" aria-hidden="true">
                    00
                  </span>
                  首页
                </a>
              </li>
            )}
            {!docs &&
              LINKS.map((l, i) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    aria-current={active === l.id ? 'true' : undefined}
                    className="drawer-link"
                    onClick={closeDrawer}
                  >
                    <span className="nav-num" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {l.label}
                  </a>
                </li>
              ))}
            <li>
              <a
                href="#/docs"
                aria-current={docs ? 'page' : undefined}
                className="drawer-link"
                onClick={closeDrawer}
              >
                <span className="nav-num" aria-hidden="true">
                  {docs ? '01' : '06'}
                </span>
                文档
              </a>
            </li>
          </ul>
          <a
            className="btn-fire mt-6 flex w-full justify-center text-base"
            href="https://www.npmjs.com/package/tsrs"
            rel="noreferrer"
            target="_blank"
          >
            安装 tsrs
          </a>
        </nav>

        <p className="num mt-8 border-t border-seam pt-4 text-[10px] leading-relaxed tracking-[0.06em] text-ash">
          7.1.2 / Apache-2.0
          <br />
          19/19 基准诊断逐项相同
        </p>
      </dialog>
    </header>
  );
}
