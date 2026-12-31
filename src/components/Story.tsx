import { Reveal, SectionHead } from './ui';

const MODULES = [
  {
    no: '01',
    name: 'PARSER',
    desc: '把源码解析成语法树，保留位置与增量复用所需的节点信息。',
    meta: 'TypeScript syntax',
  },
  {
    no: '02',
    name: 'BINDER',
    desc: '建立符号、作用域与文件间的引用关系，为类型检查准备同一张图。',
    meta: 'Symbols & scope',
  },
  {
    no: '03',
    name: 'CHECKER',
    desc: '默认沿着 pinned TypeScript 的 4 个 checker 与分配顺序；--fast 自适配 4–32 个 checker 与惰性成员。',
    meta: 'Default 4 / --fast 4–32',
  },
  {
    no: '04',
    name: 'EMIT + LSP',
    desc: '输出结果并接入编辑器协议；--watch 在三平台监听改动并增量重算。',
    meta: 'Emit / language server',
  },
];

export function Story() {
  return (
    <section
      id="port"
      tabIndex={-1}
      className="section-dark deferred-section relative py-20 md:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="lg:sticky lg:top-24">
            <SectionHead
              tag="No. 08 — Architecture / Port map"
              title={
                <>
                  换的是引擎，
                  <br />
                  <span className="fire-text">不是语义。</span>
                </>
              }
            />
            <Reveal delay={80}>
              <p className="lead-pretty max-w-[60ch] text-base leading-relaxed text-fog">
                移植不是重写。tsrs 把 TypeScript 的实现逐条搬进
                Rust，再用同一批诊断去校对：哪一行输出的字符不一样，就是哪里还没搬完。
              </p>
              <div className="note-block mt-6 max-w-[58ch]">
                <p className="num mb-2 text-[10px] tracking-[0.14em] text-ember uppercase">
                  Attribution
                </p>
                <p className="lead-pretty text-sm leading-relaxed text-ash">
                  整体移植由 Max Schwenk 完成；@walkerdb 与 @JiangWeixian 之后做了改进，其中
                  @JiangWeixian 转让了 tsrs 这个 npm 包名。TypeScript 团队提供了全程支持。
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={80} className="panel panel-glow overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-seam bg-coal px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <i className="status-led green" aria-hidden="true" />
                <span className="num text-[11px] tracking-[0.12em] text-fog uppercase">
                  Port map / TSRS 7.1.1
                </span>
              </div>
              <span className="chip">Rust workspace</span>
            </div>

            <div className="p-5 md:p-6">
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-dashed border-seam2 pb-4">
                <span className="num text-[10px] tracking-[0.14em] text-ash uppercase">
                  Reference spec
                </span>
                <span className="num text-xs text-fog">
                  TypeScript 7.1.2 ·{' '}
                  <span className="text-ash">microsoft/TypeScript@715a8bf8d11b</span>
                </span>
              </div>

              <ol className="grid grid-cols-1 gap-px bg-seam2 sm:grid-cols-2">
                {MODULES.map((m) => (
                  <li key={m.no} className="port-node flex flex-col justify-between gap-3">
                    <div className="flex items-start justify-between gap-3">
                      <span className="num text-[10px] tracking-[0.12em] text-ember">{m.no}</span>
                      <span className="num text-[9.5px] tracking-[0.08em] text-ash uppercase">
                        {m.meta}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-mono text-[15px] font-bold tracking-[0.04em] text-bone">
                        {m.name}
                      </h3>
                      <p className="lead-pretty mt-1.5 text-[12.5px] leading-relaxed text-ash">
                        {m.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-1 grid grid-cols-1 gap-px bg-seam2 sm:grid-cols-3">
                <div className="port-stat">
                  <p className="stat-figure text-3xl text-bone">14,133</p>
                  <p className="num mt-1.5 text-[10px] tracking-[0.08em] text-ash uppercase">
                    错误基线
                  </p>
                </div>
                <div className="port-stat">
                  <p className="stat-figure text-3xl text-acid">19/19</p>
                  <p className="num mt-1.5 text-[10px] tracking-[0.08em] text-ash uppercase">
                    诊断零差异
                  </p>
                </div>
                <div className="port-stat">
                  <p className="stat-figure text-3xl text-ember">0</p>
                  <p className="num mt-1.5 text-[10px] tracking-[0.08em] text-ash uppercase">
                    字节 diff
                  </p>
                </div>
              </div>

              <p className="num mt-5 border-t border-seam pt-4 text-[11px] leading-relaxed text-ash">
                默认模式保留 checker 数量、文件分配与历史的可复现性；--fast
                才放开自适应调度。两条路径报出的诊断都在同一轮基准里逐项核对。
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
