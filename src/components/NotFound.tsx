import { useEffect } from 'react';
import { PAGES } from '../docs/registry';
import { SITE_TITLE, docHref, skipToMain } from '../lib/router';
import { Nav } from './Nav';

const POPULAR = ['introduction', 'install', 'cli', 'benchmarks'];

export function NotFoundBody({ path }: { path: string }) {
  const popular = PAGES.filter((p) => POPULAR.includes(p.slug));
  return (
    <div className="panel-ink panel-glow relative overflow-hidden border border-seam p-6 sm:p-8 md:p-10">
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4 border-b border-seam pb-5">
        <div className="min-w-0">
          <p className="num flex items-center gap-2 text-[11px] tracking-[0.14em] text-molten uppercase">
            <i className="status-led" aria-hidden="true" />
            Error 404 / Route not found
          </p>
          <p className="num mt-2 text-xs break-all text-ash">{path}</p>
        </div>
        <p className="stat-figure text-6xl leading-none text-seam2 sm:text-7xl" aria-hidden="true">
          404
        </p>
      </div>

      <div className="mt-6 grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,290px)] md:gap-10">
        <div>
          <h1 className="h2" tabIndex={-1}>
            这一页不存在。
          </h1>
          <p className="lead-pretty mt-3 max-w-lg text-[15px] leading-relaxed text-ash">
            地址可能拼错了，或者这份文档尚未收录。回到文档首页，或直接跳到常读的几页。
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="btn-fire" href={docHref(PAGES[0].slug)}>
              回到文档首页
            </a>
            <a className="btn-ghost" href="#/">
              返回首页
            </a>
          </div>
        </div>

        <div className="border-t border-seam pt-5 md:border-t-0 md:border-l md:pt-0 md:pl-6">
          <p className="num mb-3 text-[11px] tracking-[0.14em] text-ash uppercase">常读文档</p>
          <ul className="divide-y divide-seam border-y border-seam">
            {popular.map((p, i) => (
              <li key={p.slug}>
                <a
                  href={docHref(p.slug)}
                  className="group flex items-baseline justify-between gap-4 py-2.5 text-sm font-semibold text-fog transition-colors hover:text-flare"
                >
                  <span className="min-w-0">{p.title}</span>
                  <span
                    aria-hidden="true"
                    className="num text-[10px] tracking-[0.12em] text-ash transition-colors group-hover:text-flare"
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function NotFoundPage({ route }: { route: string }) {
  useEffect(() => {
    document.title = `未找到页面 · tsrs`;
    return () => {
      document.title = SITE_TITLE;
    };
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link visually-hidden" onClick={skipToMain}>
        跳到主要内容
      </a>
      <Nav />
      <main
        id="main-content"
        tabIndex={-1}
        className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28"
      >
        <div className="blueprint pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-4xl px-5 md:px-8">
          <NotFoundBody path={`/${route}`} />
        </div>
      </main>
    </>
  );
}
