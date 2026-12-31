import { useEffect, useId, useRef, useState } from 'react';
import { WATCH, WATCH_EXTRA, WATCH_META } from '../data/bench';
import { useRace } from '../lib/hooks';
import { Reveal, SectionHead } from './ui';

const EDIT_SNIPPETS: Record<string, { file: string; before: string; after: string }> = {
  build: {
    file: 'src/ · 9.4k 个文件',
    before: '// 冷启动：整个 src/ 从头检查',
    after: '// 9.4k 个文件，全部过一遍',
  },
  first: {
    file: 'src/vs/workbench/browser/parts/editor.ts',
    before: 'const visible = editors.length > 0;',
    after: 'const visible = editors.length > 0; // 改这行注释',
  },
  repeat: {
    file: 'src/vs/workbench/browser/parts/editor.ts',
    before: 'const visible = editors.length > 0; // 改这行注释',
    after: 'const visible = editors.length > 0; // 再改一次',
  },
  hub: {
    file: 'src/vs/editor/common/editorCommon.ts · 枢纽文件',
    before: 'export { createEditor } from "./editor";',
    after: 'export { createModel } from "./model"; // 新增导出',
  },
  error: {
    file: 'src/vs/base/common/strings.ts · 叶子文件',
    before: 'const n: number = count;',
    after: 'const n: number = "count";',
  },
};

export function WatchLab({ docPage = false }: { docPage?: boolean }) {
  const [idx, setIdx] = useState(2);
  const tableCaptionId = useId();
  const row = WATCH[idx];
  const race = useRace([row.tsgo ?? 1, row.tsrs ?? 1], 3.2);
  const [edited, setEdited] = useState(false);
  const replayRef = useRef(race.replay);
  replayRef.current = race.replay;
  const editTimer = useRef(0);

  useEffect(() => () => window.clearTimeout(editTimer.current), []);

  const trigger = (nextIdx = idx) => {
    setIdx(nextIdx);
    setEdited(false);
    race.reset();
    window.clearTimeout(editTimer.current);
    editTimer.current = window.setTimeout(() => {
      setEdited(true);
      replayRef.current();
    }, 260);
  };

  const snippet = EDIT_SNIPPETS[row.id];
  const ratio = row.tsgo && row.tsrs ? Math.round(row.tsgo / row.tsrs) : null;

  return (
    <section
      id="watch"
      tabIndex={-1}
      className={`${docPage ? '' : 'band-paper deferred-section '}relative ${
        docPage ? 'py-8 md:py-10' : 'py-20 md:py-28'
      }`}
    >
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <SectionHead
          tag="No. 05 — 增量编辑"
          headingLevel={docPage ? 'h1' : 'h2'}
          title={
            <>
              改一行，<span className="fire-text">等 59 毫秒。</span>
            </>
          }
          lead={
            <>
              vscode 的 9.4k 个源文件，一次注释编辑动不到别人。选一个场景触发模拟编辑，对比 tsrs 与
              tsgo 的响应耗时。Linux（inotify）、macOS（FSEvents / kqueue）与
              Windows（ReadDirectoryChangesW，7.1.1 新增）均已支持。
            </>
          }
        />

        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <Reveal className="panel-ink panel-glow overflow-hidden">
            <div className="flex flex-wrap items-center gap-2.5 border-b border-seam bg-coal px-4 py-3">
              <span className="num text-xs tracking-[0.08em] text-ash uppercase">场景</span>
              <div className="seg flex-wrap" role="group" aria-label="watch 场景">
                {WATCH.map((w, i) => (
                  <button
                    key={w.id}
                    type="button"
                    aria-pressed={idx === i}
                    onClick={() => trigger(i)}
                  >
                    {w.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="px-4 py-5 md:px-6">
              <div className="mb-5">
                <div className="mb-1.5 flex items-center justify-between gap-2 px-0.5">
                  <span className="num truncate text-[11px] text-ash">{snippet.file}</span>
                  <span className="num flex shrink-0 items-center gap-1.5 text-[11px] text-ash">
                    <i
                      className={`inline-block h-1.5 w-1.5 ${edited ? 'bg-ember' : 'bg-seam2'}`}
                      aria-hidden="true"
                    />
                    保存即触发
                  </span>
                </div>
                <p
                  className={`term-line overflow-x-auto text-[13px] whitespace-nowrap transition-colors ${
                    row.id === 'error' && edited ? 'border-danger/50 !bg-danger/10' : ''
                  }`}
                >
                  <span
                    className="mr-1 shrink-0 border-r border-seam2 pr-2.5 select-none text-seam2"
                    aria-hidden="true"
                  >
                    42
                  </span>
                  <span className={edited ? 'text-bone' : 'text-ash'}>
                    {edited ? snippet.after : snippet.before}
                  </span>
                  {edited && <span className="caret" aria-hidden="true" />}
                  {row.id === 'error' && edited && (
                    <span className="num ml-3 shrink-0 border border-danger/50 bg-danger/15 px-1.5 py-0.5 text-[11px] font-semibold text-danger">
                      TS2322
                    </span>
                  )}
                </p>
              </div>

              <div className="space-y-4">
                {(
                  [
                    {
                      name: 'tsgo',
                      cls: 'go',
                      pct: race.pct[0],
                      done: race.done[0],
                      label: row.tsgoLabel,
                      color: 'text-tsgo',
                    },
                    {
                      name: 'tsrs',
                      cls: 'rs',
                      pct: race.pct[1],
                      done: race.done[1],
                      label: row.tsrsLabel,
                      color: 'text-flare',
                    },
                  ] as const
                ).map((lane) => (
                  <div key={lane.name}>
                    <div className="num mb-1.5 flex items-baseline justify-between gap-3 text-sm">
                      <span className={`font-semibold ${lane.color}`}>{lane.name}</span>
                      <span
                        className={
                          lane.done ? (lane.cls === 'rs' ? 'text-acid' : 'text-fog') : 'text-ash'
                        }
                      >
                        {lane.done
                          ? `本轮完成 · ${lane.label}`
                          : race.running
                            ? '检查中…'
                            : '等待编辑'}
                      </span>
                    </div>
                    <div className="lane h-3.5">
                      <div
                        className={`lane-fill ${lane.cls} ${!lane.done && race.running ? 'live' : ''}`}
                        style={{ width: `${lane.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-seam pt-4">
                <p className="lead-pretty max-w-md text-[13px] leading-relaxed text-ash">
                  {row.how}
                </p>
                <div className="flex w-full items-center justify-end gap-3 sm:w-auto">
                  <span className="num inline-flex min-w-14 justify-end text-xl font-bold">
                    {race.done[1] && ratio ? <span className="text-molten">{ratio}×</span> : null}
                  </span>
                  <button
                    type="button"
                    className="btn-fire !px-4 !py-2 text-sm"
                    onClick={() => trigger()}
                  >
                    {race.running ? '再改一行' : '触发一次编辑'}
                  </button>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="space-y-4">
            <Reveal delay={80} className="panel p-5">
              <p className="num mb-3 text-[11px] tracking-wider text-ash uppercase">
                同一次会话的常驻内存（RSS）
              </p>
              <div className="num grid grid-cols-1 gap-2 text-[13px] sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <span className="border border-tsgo/30 bg-tsgo/10 px-3 py-2 text-tsgo">
                  tsgo {WATCH_EXTRA.rss.tsgo}
                </span>
                <span className="border border-ember/30 bg-ember/10 px-3 py-2 text-flare">
                  tsrs {WATCH_EXTRA.rss.tsrs}
                </span>
              </div>
              <p className="lead-pretty mt-3 text-xs leading-relaxed text-ash">
                -b --watch 增量构建：tsrs {WATCH_EXTRA.rss.buildTsrs} · tsgo{' '}
                {WATCH_EXTRA.rss.buildTsgo}。分支往返 8 轮（4,037 个文件改写）后，泄漏修复把 RSS
                增长从每轮 +1.85 GB 压到约 0.5 GB。
              </p>
            </Reveal>

            <Reveal delay={140} className="panel p-5">
              <p className="num mb-3 text-[11px] tracking-wider text-ash uppercase">
                全部读数 · --watch 与 -b --watch
              </p>
              <div
                tabIndex={0}
                role="region"
                aria-labelledby={tableCaptionId}
                className="doc-scroll"
              >
                <table className="num w-full text-[11px]">
                  <caption id={tableCaptionId} className="visually-hidden">
                    --watch 与 -b --watch 五类编辑场景延迟对照表
                  </caption>
                  <thead>
                    <tr className="text-left text-[10.5px] text-ash">
                      <th scope="col" className="sticky-col py-2 pr-1.5 pl-2 font-normal">
                        场景
                      </th>
                      <th scope="col" className="px-1.5 py-2 text-right font-normal">
                        tsrs
                      </th>
                      <th scope="col" className="px-1.5 py-2 text-right font-normal">
                        tsgo
                      </th>
                      <th scope="col" className="px-1.5 py-2 text-right font-normal">
                        -b tsrs
                      </th>
                      <th scope="col" className="py-2 pr-2 pl-1.5 text-right font-normal">
                        -b tsgo
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {WATCH.map((w) => (
                      <tr key={w.id}>
                        <th
                          scope="row"
                          className="sticky-col border-t border-seam/50 py-2 pr-1.5 pl-2 text-left font-normal text-fog"
                        >
                          {w.label}
                        </th>
                        <td className="border-t border-seam/50 px-1.5 py-2 text-right whitespace-nowrap text-flare">
                          {w.tsrsLabel.split(' · ')[0]}
                        </td>
                        <td className="border-t border-seam/50 px-1.5 py-2 text-right whitespace-nowrap text-tsgo">
                          {w.tsgoLabel.split(' · ')[0]}
                        </td>
                        <td className="border-t border-seam/50 px-1.5 py-2 text-right whitespace-nowrap text-flare/80">
                          {w.buildTsrs}
                        </td>
                        <td className="border-t border-seam/50 py-2 pr-2 pl-1.5 text-right whitespace-nowrap text-tsgo/80">
                          {w.buildTsgo}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="num mt-2 text-[10.5px] text-ash sm:hidden">左右滑动表格查看全部列</p>
              <p className="num mt-3 text-[11px] leading-relaxed text-ash">
                {WATCH_META.machine} · {WATCH_META.project}
              </p>
            </Reveal>

            <Reveal delay={200} className="panel p-5">
              <p className="num mb-3 text-[11px] tracking-wider text-ash uppercase">会话细节</p>
              <ul className="space-y-2 text-[13px] leading-relaxed text-ash">
                <li>
                  <span className="font-semibold text-bone">空闲零开销：</span>
                  {WATCH_EXTRA.idle}
                </li>
                <li>
                  <span className="font-semibold text-bone">退出干脆：</span>
                  {WATCH_EXTRA.ctrlc}
                </li>
                <li>
                  <span className="font-semibold text-bone">场景基线：</span>
                  {WATCH_EXTRA.suites}
                </li>
                <li>
                  <span className="font-semibold text-bone">改动检测：</span>
                  tsrs {WATCH_EXTRA.detected.tsrs} · tsgo {WATCH_EXTRA.detected.tsgo}（macOS
                  FSEvents；可用 TSRS_WATCH_BACKEND 切 kqueue）。
                </li>
              </ul>
              <p className="num mt-3 border-t border-seam pt-3 text-[11px] leading-relaxed text-ash">
                对照为 {WATCH_META.reference}。来源：
                <a className="link-u" href={WATCH_META.source} rel="noreferrer" target="_blank">
                  notes/watch-macos.md
                </a>
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
