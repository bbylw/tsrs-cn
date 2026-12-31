import { useCountUp, useInView } from '../lib/hooks';
import { Reveal } from './ui';

function CountMetric({
  target,
  decimals,
  unit,
  start,
}: {
  target: number;
  decimals: number;
  unit: string;
  start: boolean;
}) {
  const value = useCountUp(target, start, decimals);
  return (
    <>
      {value}
      <span className="ml-1 font-mono text-xl font-medium tracking-normal md:text-2xl">{unit}</span>
    </>
  );
}

const COMPACT_STATS = [
  {
    n: 4.17,
    decimals: 2,
    unit: '×',
    tone: 'text-bone',
    label: '默认模式最大加速',
    detail: 't3code-server，7.20 s 压到 1.73 s，保持默认检查器历史。',
  },
  {
    n: 2.75,
    decimals: 2,
    unit: '×',
    tone: 'text-bone',
    label: '最大内存优势',
    detail: 'vscode，峰值 RSS 从 5.46 GiB 降至 1.99 GiB（--fast）。',
  },
  {
    n: 59,
    decimals: 0,
    unit: ' ms',
    tone: 'text-tsgo',
    label: '增量编辑响应',
    detail: 'vscode watch 重复修改注释，tsgo 耗时 1.49 s（M3 Max）。',
  },
  {
    n: 61,
    decimals: 0,
    unit: '×',
    tone: 'text-ember',
    label: 'lint + 类型检查',
    detail: 'VS Code 一次运行 4.8 s，对比 ESLint + tsc 的 293 s（8 核）。',
  },
];

export function Stats() {
  const { ref, inView } = useInView<HTMLDivElement>('0px 0px -15% 0px');

  return (
    <section className="band-paper deferred-section relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="mb-10 grid gap-6 md:mb-14 md:grid-cols-[1.5fr_1fr] md:items-end">
          <div>
            <p className="tag mb-5">01 / 直接读数</p>
            <h2 className="h2">
              同一条命令，
              <br />
              <span className="text-ember">三份时间。</span>
            </h2>
          </div>
          <p className="lead-pretty max-w-sm text-sm leading-relaxed text-ash md:justify-self-end">
            前四项来自公开基准（2026-10-28，Apple M3 Max 14 核 / 36 GB，19 个项目）；watch 与 lint
            数据各自在对应区块标注环境。
          </p>
        </Reveal>

        <div ref={ref}>
          <div className="grid grid-cols-1 gap-px border border-seam2 bg-seam2 lg:grid-cols-12">
            <Reveal className="relative flex flex-col justify-between bg-soot p-6 md:p-8 lg:col-span-7">
              <span
                className="num absolute top-5 right-5 text-[10px] tracking-[0.12em] text-ash"
                aria-hidden="true"
              >
                A.01
              </span>
              <div className="flex flex-wrap items-center justify-between gap-2 pr-10">
                <span className="num text-[11px] font-medium tracking-[0.04em] text-ember">
                  最大单项目加速 / tsrs --fast
                </span>
                <span className="chip">mikro-orm</span>
              </div>
              <div className="my-7 flex flex-wrap items-center justify-between gap-x-8 gap-y-6">
                <p className="stat-figure text-[4.6rem] md:text-[7.5rem]">
                  <CountMetric target={6.62} decimals={2} unit="×" start={inView} />
                </p>
                <div className="min-w-[210px] flex-1 space-y-2.5 sm:max-w-[320px]">
                  <div className="num flex items-center justify-between text-[11px] text-tsgo">
                    <span>TypeScript 7.1 beta</span>
                    <span>4.63 s</span>
                  </div>
                  <div className="lane h-2.5">
                    <div className="lane-fill go" style={{ width: '100%' }} />
                  </div>
                  <div className="num flex items-center justify-between text-[11px] text-molten">
                    <span>tsrs --fast</span>
                    <span>0.70 s</span>
                  </div>
                  <div className="lane h-2.5">
                    <div className="lane-fill fast" style={{ width: '15.1%' }} />
                  </div>
                </div>
              </div>
              <p className="lead-pretty max-w-lg text-sm leading-relaxed text-ash">
                同一份 tsconfig 与全量诊断校验，从 4.63 s 缩短至 0.70 s。
              </p>
            </Reveal>

            <Reveal
              delay={80}
              className="relative flex flex-col justify-between bg-soot p-6 md:p-8 lg:col-span-5"
            >
              <span
                className="num absolute top-5 right-5 text-[10px] tracking-[0.12em] text-ash"
                aria-hidden="true"
              >
                A.02
              </span>
              <div className="flex flex-wrap items-center justify-between gap-2 pr-10">
                <span className="num text-[11px] font-medium tracking-[0.04em] text-acid">
                  诊断一致性通过率
                </span>
                <span className="chip">TypeScript = tsrs</span>
              </div>
              <div className="my-7">
                <p className="stat-figure text-[4.6rem] text-acid md:text-[7.5rem]">
                  <CountMetric target={19} decimals={0} unit="/19" start={inView} />
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5" aria-hidden="true">
                  {Array.from({ length: 19 }, (_, idx) => (
                    <span key={idx} className="h-3 w-3 border border-acid/50 bg-acid/25" />
                  ))}
                </div>
              </div>
              <p className="lead-pretty text-sm leading-relaxed text-ash">
                全部 19 个大型测试项目中，文件路径、行列位置与错误码逐项完全一致。
              </p>
            </Reveal>
          </div>

          <Reveal
            delay={140}
            className="grid grid-cols-1 gap-px border-x border-b border-seam2 bg-seam2 sm:grid-cols-2 lg:grid-cols-4"
          >
            {COMPACT_STATS.map((s, i) => (
              <div
                key={s.label}
                className="relative flex flex-col justify-between bg-soot p-5 md:p-6"
              >
                <span
                  className="num absolute top-4 right-4 text-[10px] tracking-[0.1em] text-ash/75"
                  aria-hidden="true"
                >
                  B.0{i + 1}
                </span>
                <div>
                  <p className={`stat-figure text-4xl md:text-[3.35rem] ${s.tone}`}>
                    <CountMetric target={s.n} decimals={s.decimals} unit={s.unit} start={inView} />
                  </p>
                  <p className="mt-3 text-sm font-bold text-bone">{s.label}</p>
                </div>
                <p className="lead-pretty mt-4 border-t border-seam pt-3 text-xs leading-relaxed text-ash">
                  {s.detail}
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
