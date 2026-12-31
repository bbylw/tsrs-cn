import { useEffect, useId, useRef, useState } from 'react';
import { PROJECTS, fmtRatio, fmtTime } from '../data/bench';
import { useInView, useRace } from '../lib/hooks';

const RACE_IDS = [
  'mikro-orm',
  't3code-server',
  'vscode',
  'next-packages-next',
  'mui-docs',
  'webpack',
];
const RACE_PROJECTS = RACE_IDS.map((id) => PROJECTS.find((p) => p.id === id)!);
const LANE_COLORS = ['#8f8d7d', '#ff5a1f', '#f0b14b'];

/** 三台引擎在同一份文件网格上的检查进度映射：每一列是一份文件，每一行是一台引擎。 */
function ProgressMap({ pct }: { pct: number[] }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pctRef = useRef(pct);
  pctRef.current = pct;
  const drawRef = useRef<() => void>(() => {});

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(1, rect.width);
      const h = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const pixelW = Math.round(w * dpr);
      const pixelH = Math.round(h * dpr);
      if (canvas.width !== pixelW || canvas.height !== pixelH) {
        canvas.width = pixelW;
        canvas.height = pixelH;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const cols = 44;
      const gap = 2;
      const bandGap = 9;
      const top = 2;
      const bottom = 2;
      const bandH = (h - top - bottom - bandGap * 2) / 3;
      const cellW = (w - gap * (cols - 1)) / cols;

      for (let b = 0; b < 3; b++) {
        const y = top + b * (bandH + bandGap);
        const frac = Math.max(0, Math.min(1, (pctRef.current[b] ?? 0) / 100));
        for (let c = 0; c < cols; c++) {
          const x = c * (cellW + gap);
          const start = c / cols;
          const end = (c + 1) / cols;
          const filled = frac >= end - 0.0001;
          const partial = !filled && frac > start;

          if (filled) {
            ctx.globalAlpha = 0.92;
            ctx.fillStyle = LANE_COLORS[b];
            ctx.fillRect(x, y, cellW, bandH);
            ctx.globalAlpha = 1;
          } else {
            ctx.fillStyle = 'rgba(243,240,228,0.035)';
            ctx.fillRect(x, y, cellW, bandH);
            ctx.strokeStyle = 'rgba(243,240,228,0.085)';
            ctx.lineWidth = 1;
            ctx.strokeRect(x + 0.5, y + 0.5, Math.max(0, cellW - 1), Math.max(0, bandH - 1));
            if (partial) {
              const part = (frac - start) / (end - start);
              ctx.globalAlpha = 0.35 + 0.55 * part;
              ctx.fillStyle = LANE_COLORS[b];
              ctx.fillRect(x, y, cellW * part, bandH);
              ctx.globalAlpha = 1;
            }
          }
        }
      }
    };

    drawRef.current = draw;
    draw();

    const ro = new ResizeObserver(draw);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    drawRef.current();
  }, [pct]);

  return <canvas ref={canvasRef} className="core-canvas" aria-hidden="true" />;
}

export function EngineCore() {
  const [projIdx, setProjIdx] = useState(0);
  const selectId = useId();
  const project = RACE_PROJECTS[projIdx];
  const race = useRace([project.ts.t, project.rs.t, project.fast.t], 4.2);
  const { ref, inView } = useInView<HTMLDivElement>();
  const started = useRef(false);
  const replayRef = useRef(race.replay);
  replayRef.current = race.replay;

  useEffect(() => {
    if (inView && !started.current) {
      started.current = true;
      replayRef.current();
    }
  }, [inView]);

  const change = (idx: number) => {
    setProjIdx(idx);
    requestAnimationFrame(() => replayRef.current());
  };

  const lanes = [
    { name: 'TypeScript 7.1 beta', cls: 'go', t: project.ts.t, color: 'text-tsgo', i: 0 },
    { name: 'tsrs', cls: 'rs', t: project.rs.t, color: 'text-ember', i: 1 },
    { name: 'tsrs --fast', cls: 'fast', t: project.fast.t, color: 'text-molten', i: 2 },
  ];
  const statusLabel = race.allDone ? '19/19 MATCH' : race.running ? 'RUNNING' : 'STANDBY';

  return (
    <div ref={ref} className="core-panel overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-seam bg-coal/60 px-4 py-2.5">
        <span className="flex items-center gap-2 font-mono text-[10px] font-medium tracking-[0.12em] text-ash uppercase">
          <i className="status-led" aria-hidden="true" />
          Engine Core / Live Bench
        </span>
        <button type="button" onClick={() => race.replay()} className="btn-reset">
          重跑
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-seam/80 px-4 py-2.5">
        <div className="num flex items-center gap-2 text-[11px] text-ash">
          <label htmlFor={selectId} className="tracking-[0.1em] uppercase">
            项目
          </label>
          <select
            id={selectId}
            className="brand-select"
            value={projIdx}
            onChange={(e) => change(Number(e.target.value))}
          >
            {RACE_PROJECTS.map((p, i) => (
              <option key={p.id} value={i}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
        <span className="num text-[10px] text-ash">Apple M3 Max / 14 核</span>
      </div>

      <div className="px-4 pt-3.5">
        <p className="term-line num overflow-x-auto text-[11.5px] whitespace-nowrap">
          <span className="font-semibold text-ember" aria-hidden="true">
            $
          </span>
          <span>tsrs --noEmit --fast -p {project.name}</span>
          {!race.allDone && <span className="caret" aria-hidden="true" />}
        </p>
      </div>

      <div className="px-4 pt-3">
        <div className="core-monitor">
          <div className="flex items-center justify-between gap-3 px-3 pt-2.5 font-mono text-[9.5px] tracking-[0.12em] text-ash uppercase">
            <span>Checker Pipeline / Progress Map</span>
            <span className={race.allDone ? 'text-acid' : race.running ? 'text-ember' : 'text-ash'}>
              {statusLabel}
            </span>
          </div>
          <div className="px-2.5 pt-1.5 pb-2">
            <ProgressMap pct={race.pct} />
          </div>
        </div>
      </div>

      <div className="space-y-3 px-4 py-4 md:px-5">
        {lanes.map((lane) => {
          const done = race.done[lane.i];
          const shown = Math.min(race.elapsed, lane.t);
          return (
            <div key={lane.name}>
              <div className="mb-1.5 flex items-baseline justify-between gap-2 font-mono text-[11.5px]">
                <span className={`flex items-center gap-2 font-semibold ${lane.color}`}>
                  <span className="text-[9px] text-ash" aria-hidden="true">
                    0{lane.i + 1}
                  </span>
                  {lane.name}
                </span>
                <span
                  className={done ? (lane.cls === 'go' ? 'text-fog' : 'text-acid') : 'text-ash'}
                >
                  {done ? (
                    <>
                      <span aria-hidden="true">✓ </span>
                      {fmtTime(lane.t)}
                    </>
                  ) : (
                    `${fmtTime(shown)} …`
                  )}
                </span>
              </div>
              <div className="lane h-2.5">
                <div
                  className={`lane-fill ${lane.cls} ${!done && race.running ? 'live' : ''}`}
                  style={{ width: `${race.pct[lane.i]}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-seam px-4 py-3 md:px-5">
        <p className="num text-[11px] text-ash">
          <span className="font-semibold text-fog">{project.errors}</span> 条错误 / 诊断逐项相同
        </p>
        <p
          className={`core-ratio transition-opacity duration-500 ${
            race.done[2] ? 'opacity-100' : 'opacity-35'
          }`}
        >
          <span>--fast</span>
          <strong>{fmtRatio(project.rtf)}</strong>
        </p>
      </div>
    </div>
  );
}
