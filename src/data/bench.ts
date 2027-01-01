// Every figure on this page comes from these tables.
// Source: oxc-project/tsrs · bench/RESULTS.md (measured 2026-10-28, npm release binaries:
// TypeScript 7.1.0-beta + tsrs 0.20.1-ts7.1.0-beta, Apple M3 Max 14 cores / 36 GB / Darwin arm64,
// Hyperfine 2.0.0, medians of 10 interleaved runs — 5 for TypeScript; 0 of 475 runs contended).
// Times are wall-clock seconds; memory is peak RSS in GiB (MiB values converted /1024).
// Ratios are the published ones, computed upstream from unrounded measurements.

export type Cell = {
  /** wall time, seconds */
  t: number;
  /** peak RSS, GiB */
  m: number;
};

export type Project = {
  id: string;
  name: string;
  /** TypeScript 7.1 beta (the Go compiler, npm @typescript/typescript-*) */
  ts: Cell;
  /** tsrs, default mode: pinned TypeScript's 4 checkers, Go assignment/history, eager members */
  rs: Cell;
  /** tsrs --fast: adaptive checkers, locality + work stealing, caches, lazy members */
  fast: Cell;
  /** published ratios vs TypeScript: time (rs / fast) and memory (rs / fast) */
  rt: number;
  rtf: number;
  rm: number;
  rmf: number;
  /** error count — identical across all three compilers */
  errors: number;
};

export const BENCH_META = {
  date: '2026-10-28',
  machine: 'Apple M3 Max · 14 核 · 36 GB · Darwin arm64',
  versions: 'TypeScript 7.1.0-beta · tsrs 0.20.1-ts7.1.0-beta（npm 发布二进制）',
  method: 'Hyperfine 2.0.0 · 10 次交错取中位（TypeScript 5 次）· 475 次运行 0 次争用',
  cmd: '-p <project> --noEmit --incremental false --pretty false',
  source: 'https://github.com/oxc-project/tsrs/blob/main/bench/RESULTS.md',
};

export const PROJECTS: Project[] = [
  {
    id: 't3code-server',
    name: 't3code-server',
    ts: { t: 7.2, m: 4.36 },
    rs: { t: 1.73, m: 1.82 },
    fast: { t: 1.19, m: 1.95 },
    rt: 4.17,
    rtf: 6.05,
    rm: 2.4,
    rmf: 2.24,
    errors: 6,
  },
  {
    id: 'vscode',
    name: 'vscode',
    ts: { t: 5.27, m: 5.46 },
    rs: { t: 2.01, m: 2.36 },
    fast: { t: 0.91, m: 1.99 },
    rt: 2.63,
    rtf: 5.8,
    rm: 2.32,
    rmf: 2.75,
    errors: 371,
  },
  {
    id: 'mikro-orm',
    name: 'mikro-orm',
    ts: { t: 4.63, m: 4.2 },
    rs: { t: 1.38, m: 1.59 },
    fast: { t: 0.7, m: 1.81 },
    rt: 3.36,
    rtf: 6.62,
    rm: 2.64,
    rmf: 2.33,
    errors: 11,
  },
  {
    id: 'mui-docs',
    name: 'mui-docs',
    ts: { t: 4.06, m: 3.26 },
    rs: { t: 1.45, m: 1.28 },
    fast: { t: 1.09, m: 1.47 },
    rt: 2.8,
    rtf: 3.71,
    rm: 2.54,
    rmf: 2.22,
    errors: 0,
  },
  {
    id: 'supabase-studio',
    name: 'supabase-studio',
    ts: { t: 4.01, m: 3.2 },
    rs: { t: 1.47, m: 1.37 },
    fast: { t: 0.79, m: 1.54 },
    rt: 2.72,
    rtf: 5.05,
    rm: 2.33,
    rmf: 2.08,
    errors: 9,
  },
  {
    id: 'formbricks-web',
    name: 'formbricks-web',
    ts: { t: 3.34, m: 4.11 },
    rs: { t: 1.19, m: 1.92 },
    fast: { t: 0.72, m: 1.82 },
    rt: 2.8,
    rtf: 4.64,
    rm: 2.14,
    rmf: 2.26,
    errors: 0,
  },
  {
    id: 'cal-diy',
    name: 'cal-diy',
    ts: { t: 2.84, m: 3.1 },
    rs: { t: 1.03, m: 1.31 },
    fast: { t: 0.73, m: 1.71 },
    rt: 2.76,
    rtf: 3.89,
    rm: 2.37,
    rmf: 1.81,
    errors: 136,
  },
  {
    id: 'next-packages-next',
    name: 'next-packages-next',
    ts: { t: 1.47, m: 1.36 },
    rs: { t: 0.53, m: 0.6074 },
    fast: { t: 0.25, m: 0.6201 },
    rt: 2.8,
    rtf: 5.98,
    rm: 2.24,
    rmf: 2.2,
    errors: 3,
  },
  {
    id: 'next-root',
    name: 'next-root',
    ts: { t: 1.24, m: 1.05 },
    rs: { t: 0.55, m: 0.4932 },
    fast: { t: 0.4, m: 0.4805 },
    rt: 2.26,
    rtf: 3.11,
    rm: 2.13,
    rmf: 2.18,
    errors: 4,
  },
  {
    id: 'webpack',
    name: 'webpack',
    ts: { t: 0.74, m: 0.8242 },
    rs: { t: 0.28, m: 0.3955 },
    fast: { t: 0.16, m: 0.4668 },
    rt: 2.6,
    rtf: 4.69,
    rm: 2.08,
    rmf: 1.77,
    errors: 840,
  },
  {
    id: 'storybook',
    name: 'storybook',
    ts: { t: 0.72, m: 0.9033 },
    rs: { t: 0.29, m: 0.4355 },
    fast: { t: 0.2, m: 0.458 },
    rt: 2.51,
    rtf: 3.62,
    rm: 2.08,
    rmf: 1.97,
    errors: 94,
  },
  {
    id: 'nuxt',
    name: 'nuxt',
    ts: { t: 0.71, m: 0.9189 },
    rs: { t: 0.31, m: 0.4141 },
    fast: { t: 0.24, m: 0.4746 },
    rt: 2.28,
    rtf: 3.0,
    rm: 2.22,
    rmf: 1.94,
    errors: 1,
  },
  {
    id: 'drizzle-orm',
    name: 'drizzle-orm',
    ts: { t: 0.71, m: 0.875 },
    rs: { t: 0.25, m: 0.4053 },
    fast: { t: 0.17, m: 0.5127 },
    rt: 2.87,
    rtf: 4.1,
    rm: 2.16,
    rmf: 1.7,
    errors: 32,
  },
  {
    id: 'playwright',
    name: 'playwright',
    ts: { t: 0.61, m: 0.7402 },
    rs: { t: 0.24, m: 0.3525 },
    fast: { t: 0.15, m: 0.4365 },
    rt: 2.57,
    rtf: 4.03,
    rm: 2.1,
    rmf: 1.7,
    errors: 0,
  },
  {
    id: 'typeorm',
    name: 'typeorm',
    ts: { t: 0.48, m: 0.4531 },
    rs: { t: 0.25, m: 0.2275 },
    fast: { t: 0.19, m: 0.2402 },
    rt: 1.92,
    rtf: 2.48,
    rm: 1.99,
    rmf: 1.88,
    errors: 31,
  },
  {
    id: 'xstate-main',
    name: 'xstate-main',
    ts: { t: 0.46, m: 0.5488 },
    rs: { t: 0.19, m: 0.2588 },
    fast: { t: 0.14, m: 0.2402 },
    rt: 2.38,
    rtf: 3.22,
    rm: 2.12,
    rmf: 2.29,
    errors: 0,
  },
  {
    id: 'date-fns',
    name: 'date-fns',
    ts: { t: 0.32, m: 0.377 },
    rs: { t: 0.17, m: 0.1719 },
    fast: { t: 0.14, m: 0.1787 },
    rt: 1.87,
    rtf: 2.23,
    rm: 2.19,
    rmf: 2.12,
    errors: 0,
  },
  {
    id: 'compiler-unions',
    name: 'Compiler-Unions',
    ts: { t: 0.29, m: 0.1523 },
    rs: { t: 0.12, m: 0.0791 },
    fast: { t: 0.12, m: 0.0791 },
    rt: 2.44,
    rtf: 2.41,
    rm: 1.93,
    rmf: 1.93,
    errors: 41,
  },
  {
    id: 'compiler',
    name: 'Compiler',
    ts: { t: 0.16, m: 0.1357 },
    rs: { t: 0.09, m: 0.0752 },
    fast: { t: 0.09, m: 0.0732 },
    rt: 1.77,
    rtf: 1.71,
    rm: 1.81,
    rmf: 1.85,
    errors: 43,
  },
];

/**
 * Watch mode, vscode (9.4k files under src/), Apple M3 Max 14 cores / 96 GB, macOS 26.6.2.
 * Comparison: tsgo nightly 7.0.0-dev.20260707.2 (@typescript/native-preview), not a pinned build.
 * Source: notes/watch-macos.md. Edit latency measured from write to the reported cycle.
 */
export const WATCH_META = {
  machine: 'Apple M3 Max · 14 核 · 96 GB · macOS 26.6.2',
  project: 'vscode @ 9cf0128b · src/ 下 9.4k 文件',
  reference: 'tsgo nightly 7.0.0-dev.20260707.2（非 pinned 构建）',
  source: 'https://github.com/oxc-project/tsrs/blob/main/notes/watch-macos.md',
};

export type WatchRow = {
  id: string;
  label: string;
  /** seconds; null for non-latency rows */
  tsrs: number | null;
  tsgo: number | null;
  tsrsLabel: string;
  tsgoLabel: string;
  buildTsrs: string;
  buildTsgo: string;
  how: string;
};

export const WATCH: WatchRow[] = [
  {
    id: 'build',
    label: '首次构建',
    tsrs: 2.0,
    tsgo: 9.8,
    tsrsLabel: '2.0 s',
    tsgoLabel: '9.8 s',
    buildTsrs: '3.2 s',
    buildTsgo: '8.9 s',
    how: '整个 src/ 从头检查一遍。-b --watch 走增量构建路径。',
  },
  {
    id: 'first',
    label: '首次改注释',
    tsrs: 0.048,
    tsgo: 13.5,
    tsrsLabel: '48 ms · 1 个周期',
    tsgoLabel: '13.5 s · 1 个周期',
    buildTsrs: '3.2 s',
    buildTsgo: '13.4 s',
    how: '改动落在叶子上，受影响的只有它自己。tsgo 这里重查了整个程序。',
  },
  {
    id: 'repeat',
    label: '重复改注释',
    tsrs: 0.059,
    tsgo: 1.49,
    tsrsLabel: '59 ms',
    tsgoLabel: '1.49 s',
    buildTsrs: '264 ms',
    buildTsgo: '1.48 s',
    how: 'tsrs 取 8 次中位，tsgo 取 4 次。同一会话里越改越快。',
  },
  {
    id: 'hub',
    label: '枢纽文件加一个导出',
    tsrs: 1.3,
    tsgo: 11.7,
    tsrsLabel: '1.3 s',
    tsgoLabel: '11.7 s',
    buildTsrs: '2.8 s',
    buildTsgo: '11.6 s',
    how: '最重的编辑：签名变了，下游都要重查。仍然快一个量级。',
  },
  {
    id: 'error',
    label: '叶子文件里造一个类型错误',
    tsrs: 0.046,
    tsgo: 13.1,
    tsrsLabel: '46 ms',
    tsgoLabel: '13.1 s',
    buildTsrs: '3.2 s',
    buildTsgo: '13.1 s',
    how: '错误要沿 import 链报上去，tsrs 仍然只要 46 毫秒。',
  },
];

export const WATCH_EXTRA = {
  detected: { tsrs: '13–16 ms', tsgo: '14 ms', buildTsrs: '12–16 ms', buildTsgo: '108–137 ms' },
  rss: {
    tsrs: '2.1–3.3 GB',
    tsgo: '10.4–14.8 GB',
    buildTsrs: '2.3–3.4 GB',
    buildTsgo: '10.6–17.3 GB',
  },
  idle: '签名作业完成后，30 秒内 0 次中断唤醒、0 ms CPU。',
  ctrlc: 'Ctrl-C 空闲时 88 ms 退出，周期中 23 ms。',
  suites: 'tscWatch 40/42 · tsbuildWatch 65/65 场景基线通过（Linux、macOS 与 Windows）。',
  memoryFix:
    '分支往返（4,037 个文件改写）8 轮后 RSS：修复前 2.5→16.6 GB（+1.85 GB/轮），修复后 2.5→6.2 GB（约 0.5 GB/轮）；-b --watch 4 轮 2.3→6.9 GB 降到 2.4→3.8 GB。',
};

/**
 * Type-aware lint + type check, Outline's 7 rules, 8 cores.
 * AWS m8g.4xlarge (16 Graviton4 vCPUs, 64 GiB), Ubuntu 24.04, Node 24; tsrs 0.24.0, oxlint 1.93.0.
 * Caveat printed upstream: releases after 0.25 type-check only the files Oxlint lints.
 * Source: bench/lint-typecheck/RESULTS.md.
 */
export const LINT_META = {
  machine: 'AWS m8g.4xlarge · 16 Graviton4 vCPU · 64 GiB · Ubuntu 24.04 · Node 24',
  versions: 'tsrs 0.24.0 · oxlint 1.93.0 · oxlint-tsgolint 7.0.2006 · typescript-eslint 8.72.2',
  caveat: '此表测于 0.24.0（--type-check 当时检查整个 program）；0.25 之后只检查被 lint 的文件。',
  source: 'https://github.com/oxc-project/tsrs/blob/main/bench/lint-typecheck/RESULTS.md',
};

export type LintRow = {
  project: string;
  /** wall seconds: tsrs one run / tsgolint+tsgo / ESLint+tsc */
  one: number;
  go: number;
  eslint: number;
  /** peak memory GiB, all processes */
  oneMem: number;
  goMem: number;
  eslintMem: number;
};

export const LINT_ROWS: LintRow[] = [
  {
    project: 'VS Code',
    one: 4.8,
    go: 21.3,
    eslint: 293,
    oneMem: 3.6,
    goMem: 16.3,
    eslintMem: 28.7,
  },
  { project: 'Outline', one: 2.3, go: 9.4, eslint: 53.6, oneMem: 1.2, goMem: 4.9, eslintMem: 8.3 },
  {
    project: 'Vue core',
    one: 0.36,
    go: 1.4,
    eslint: 12.1,
    oneMem: 0.3965,
    goMem: 1.1,
    eslintMem: 2.7,
  },
];

/** Conformance evidence, docs/COMPATIBILITY.md + tasks/determinism + tools/repo-conformance. */
export const CONFORMANCE = [
  {
    id: 'baselines',
    label: '编译器基线',
    big: '14,133',
    unit: '条错误基线全匹配',
    detail:
      'fast 预设匹配 14,122 条；另有 13,380 条 .types 与 .symbols 基线（fast 13,369）、14,057 条 JS 基线（fast 14,046）、153 条 JS map 与 160 条 source-map 记录。',
  },
  {
    id: 'fourslash',
    label: 'Fourslash',
    big: '4,243',
    unit: '/ 4,651 组通过 · 0 失败',
    detail:
      '语言服务交互测试门槛：至少 4,243 个被执行的组（其余 408 组被 TypeScript 自身跳过），且拒绝任何失败组。',
  },
  {
    id: 'nodeapi',
    label: 'Node API',
    big: '1,254',
    unit: '/ 1,254 测试通过',
    detail:
      'SDK 套件在两个编译器上全过；协议共 212 个方法，其中 205 个成功响应，15 个 malformed checker 请求为已知差异。',
  },
  {
    id: 'buildwatch',
    label: '构建与监听',
    big: '65 / 65',
    unit: 'tsbuildWatch 场景通过',
    detail:
      '--build 通过 297/300 tsbuild 与 342/365 tsc 场景；--watch 通过 40/42 tscWatch，三项平台为 Linux、macOS 与 Windows（7.1.1 补齐 Windows 后端）。',
  },
  {
    id: 'determinism',
    label: '确定性',
    big: '456',
    unit: '项跨配置对照全过',
    detail:
      '19 个项目，4/12 checker、优化与种子随机调度下与 npm tsgo --singleThreaded 快照逐项一致；另有 48 个 fixture 的 912 次回归调用。',
  },
  {
    id: 'repos',
    label: '千仓对照',
    big: '1,000',
    unit: '个热门 TS 代码库',
    detail:
      'qualifying 变更合入 main 后，与 pinned tsgo 对照诊断（默认与严格 --checkers 4 两种模式）；报告含 diff 与覆盖率。通过率在 workflow 报告里，项目未提交汇总数字。',
  },
  {
    id: 'wasm',
    label: 'WASM',
    big: '2,000',
    unit: '例样本字节级一致',
    detail: '@tsrs/wasm 与原生 --singleThreaded 在 2,000 例一致性样本上输出字节相同。',
  },
  {
    id: 'platforms',
    label: '预编译平台',
    big: '8',
    unit: '个原生平台包',
    detail:
      'macOS arm64/x64、Linux x64/arm64（glibc 与 musl）、Windows x64/arm64，另有 @tsrs/wasm；7.1.1 起 Linux arm64 兼容 ARMv8.0，musl 默认 PGO+BOLT，glibc 要求降至 2.34。',
  },
];

/** Recent releases (GitHub releases API, fetched 2027-01-01). */
export const RELEASES = [
  {
    v: '7.1.2',
    date: '2027-01-01',
    note: 'tsrs 补丁发布（TypeScript 基线仍为 7.1.2）：重叠 tsconfig 上的 --incremental lint 提速 3–11 倍并裁剪缓存（#1626）；--fast 默认 checker 数改按可用核心数封顶，1 核机器只用 1 个、容器 CPU 配额计入核心数（#1633）；Linux 一次性大构建在 256 MiB 后默认把 mimalloc 堆切到 2 MiB 大页（TSRS_HUGE_HEAP_PAGES=0 可关闭，#1634）；并行预加载扩展到 helper、lib、@types 与引用项目文件（#1638），Linux arm64 改用零基址压缩指针使 ulimit -v 下少占 2–4 GiB 地址空间（#1639），CLI 构建跳过仅编辑器需要的 suggestion 检查与未使用符号跟踪（#1637），checker 直接按 mapper 列表实例化类型参数并复用单成员交叉类型属性（#1632、#1635、#1636、#1640）；watch 修复被替换的 config 与构建任务 program、symlink 缓存、引用项目 extends 配置等内存驻留，签名作业复用文件系统缓存，共享引用集只反转一次（#1609、#1611–#1615）；修复 exports/imports 前后缀重叠的包模式与畸形 tsconfig 空 files 列表（#1654、#1655，钉住的 tsgo 在这两种输入上会 panic）；WASM 的 WASI 时钟保留纳秒精度（#1610）。',
  },
  {
    v: '7.1.1',
    date: '2026-12-31',
    note: 'tsrs 补丁发布：新增 tsrs-lint headless --incremental 增量 lint（#1591）、content-mapped 文件 lint 与 Ignore 范围处理（#1257、#1259）；移植 Windows 的 --watch / -b --watch 后端（#1584）；noEmitOnError 下并行 emit 让冷构建最多省 38% 时间（#1586），--noCheck JS emit 快 34%（#1592），paths 查找缓存让 mui-docs 声明 emit 快 24%（#1583），LSP Find Implementations 最多快 13 倍（#1573）且每请求只建一次 import map（#1571）；Linux arm64 支持 ARMv8.0（#1460），musl 构建启用 PGO+BOLT 使 Alpine 检查快 13–16%（#1545）；glibc 要求下调至 2.34（#1499），Node.js 钉到 26.15.1；lint 规则同步 tsgolint 7.1.2000，并修复一批 checker、scanner、emit、watch 与 LSP 边界问题。',
  },
  {
    v: '7.1.0',
    date: '2026-12-18',
    note: '首个 TypeScript 7.1 稳定对齐版本：源码钉升至 TypeScript 7.1.2（microsoft/TypeScript@715a8bf8d11b，同步 13 项 TypeScript 提交，#1426）；温增量运行同样释放已完成叶子文件（hub 编辑后峰值内存再降最高 14%，#1424），tsbuildinfo 引用集改存文件 ID 列表（温运行峰值内存降最高 9%，#1423），binder 压缩单声明切片（#1407）；lint 外部诊断 ID 改用 diagnostic.source() 前缀（#1413）；Fourslash 门槛提升至 4,243 / 4,651，Node API SDK 1,254 / 1,254 通过（协议 212 方法）。',
  },
  {
    v: '7.1.0-rc.5',
    date: '2026-12-15',
    note: '--fast 跨 checker 复用推断返回类型（顶层函数、类方法与 getter）并修复复用缓存结果时偶发遗漏跨文件错误或误报未用 @ts-expect-error 的问题（#1365、#1371）；tsrs-lint / tsrs --lint 在规则运行完成后释放未引用叶子文件语法树（vscode 峰值内存降 11.73–12.75%，16 线程以上默认关闭，#1411），并为仅通过 compilerOptions.types 引入的 .d.ts 文件改用项目 tsconfig 以消除排除 DOM 时的误报 TS2403（#1401）。',
  },
  {
    v: '7.1.0-rc.4',
    date: '2026-12-12',
    note: '默认模式与冷增量 --noEmit 同样释放已完成叶子文件（vscode 峰值内存降 14–15%、t3code-server 降约 5%），模块解析结构瘦身与 watch checker 区域复用再降峰值内存（t3code-server watch 降 8%）；默认模式启用推理遍历缓存（TSRS_INFER_MEMO，8 核下 solid 快 25%、directus 快 13%、vscode 快 6%）并直接应用条件类型 mapper，--fast 新增 keyof/重映射稳态缓存（mikro-orm 提速 1.6 倍）与 10 万步无进展返回类型推断上限（elysia 8.5s → 0.2s），vitest expect() CPU 降 9%，修复不可达 finally 指数级耗时；多项目 API 快照构建快 16% 且可一次打开 kibana 全部 1,610 个项目，修复 LSP OwnerCache panic、非配对代理字符、--watch 首次双重建与 -b --watch 同时间戳漏检，tsrs-lint 修复 no-base-to-string 递归元组 OOM 并遵守 tsconfig checkers 上限；一致性测试改按字节比对并以 testdata/known-differences.txt 登记已知差异。',
  },
  {
    v: '7.1.0-rc.3',
    date: '2026-12-10',
    note: '类型检查与语言服务多处提速：深层类链按槽位读取继承成员（stablyai/orca 8 核快 26%）、交叉类型保留基约束（eslint-plugin-svelte 快 25–27%）、多项目 API/LSP 加载快 1–14% 且 CPU 降 6–38%、多项目 monorepo 打开文件快 12–23%；行为变更：resolveModuleName 解析失败时省略 resolvedModule 而非返回 null（与 tsgo 一致）；tsrs-lint 遇到 EAGAIN 重试 stdout 写入并同步 6 条 tsgolint 规则修复；Linux glibc 启用 BOLT lite 模式缩小二进制约 13 MB。',
  },
  {
    v: '7.1.0-rc.2',
    date: '2026-12-08',
    note: '--fast 模式大幅提速：分布式条件类型按字面量标签索引联合、一次性多 checker 编译共享未注解顶层变量类型结果（TSRS_SHARED_RESULTS），16 核 arm64 下 t3code-server 提速约 1.7 倍、opencode 提速约 1.2 倍；默认模式在全部 22 个基准目录项目上匹配 tsgo 实例化计数；修复孤立代理字符崩溃、-b --watch 同时间戳 .d.ts 漏检与 createModuleResolver 路径选项，macOS kqueue 32k 目录移除由 1.5s 降至 0.5s，SymbolLinkStore 使用窄 ID 与无帧快路径。',
  },
  {
    v: '7.1.0-rc.1',
    date: '2026-12-05',
    note: '启用新版本号规则（与 TypeScript 主次版本对齐，补丁号归 tsrs），对齐推进至 TypeScript 7.1.1-rc（microsoft/TypeScript@752806420946，同步 200+ TypeScript 提交）；多项类型检查器性能优化（lobehub 联合/交叉构建降 10.9%、模板字面量降 5.8%，sentry 已知属性查找降 7.4%，export * 缓存降 8.6% CPU，菱形接口链 48s → 0.1s）；Linux 下 lint 模式启用大页内存；默认匹配 tsgo 实例化计数与 TS2589，并不再跨 tsrs 构建复用 .tsbuildinfo。',
  },
  {
    v: '7.1.0-beta.tsrs9',
    date: '2026-12-03',
    note: '按机器核心数与项目规模自适应调整 -b --fast 的 builder 与 checker 数量；停止向 type-only export * 映射复制名称（type-only barrel CPU 降 5%、峰值 RSS 降 9%）；在同一次 lint 请求的多个 program 间共享模块解析缓存（1,160-tsconfig monorepo CPU 降 19%、wall 提速 1.13 倍）。',
  },
  {
    v: '7.1.0-beta.tsrs8',
    date: '2026-12-02',
    note: '多项目 lint 提速（480-tsconfig monorepo 提速 5.6 倍，t3code-server 降耗 29%）；优化 export * 解析（嵌套 barrel 指令数降 66%）并跳过不等枚举成员的可比性检查；修复 Linux arm64 39-bit 地址空间内核启动问题与 tsrs-wasm 内存模式 -b 增量编辑检测；集中修复 20 余项 tsrs-lint 规则边界问题（涵盖 no-deprecated、no-duplicate-type-constituents、no-base-to-string、consistent-return 等）。',
  },
  {
    v: '7.1.0-beta.tsrs7',
    date: '2026-12-01',
    note: '类型检查器通过就地联合交叉（in-place union intersection）将 lobehub 检查耗时降低 49–66%；基准测试目录新增 opencode-core、lobehub 与 sentry；集中修复 30 余项 tsrs-lint 规则边界问题（涵盖 prefer-optional-chain、no-unnecessary-condition、no-unnecessary-type-assertion、await-thenable、dot-notation、unbound-method 等）；完善 Linux PGO 发布保护并改为维护者审批分阶段发布。',
  },
  {
    v: '7.1.0-beta.tsrs6',
    date: '2026-11-29',
    note: '多项性能大幅提升（多小项目冷 -b 提速 26%、type-fest 检查提速 29%、webpack 声明映射生成提速 44% 且峰值内存降 65%、--fast 深层依赖文件调度优化）；升级 Rust 1.100.1；tsrs-lint 支持 wasm32-wasip1 并透传类型检查诊断类别；修复一批路径、LSP 内存与 Windows 控制台窗口问题。',
  },
  {
    v: '7.1.0-beta.tsrs5',
    date: '2026-11-23',
    note: '新增 no-unsafe-class-instance-assignment 规则（共 62 条 type-aware 规则）；修复一批 API/CLI/build/LSP 路径解析与 source map mapRoot 问题；修复两条 lint 规则边界行为。',
  },
  {
    v: '7.1.0-beta.tsrs4',
    date: '2026-11-20',
    note: '支持 --showConfig（21 个 tsc/showConfig 场景基线逐字节一致）；--type-check 恢复报告全局与声明诊断；模块解析、增量与构建/watch 的一批 panic 与路径修复。',
  },
  {
    v: '7.1.0-beta.tsrs3',
    date: '2026-11-18',
    note: '首个发布到 npm latest 的 TypeScript 对齐版本（默认安装取代 0.25.0）；--type-check 不再报告 suggestion 诊断；类型错误带消息链；六个编译器修复对齐 tsgo。',
  },
  {
    v: '7.1.0-beta.tsrs2',
    date: '2026-11-16',
    note: '首个 TypeScript 对齐版本的 npm 发布；十个 npm 包同版本号；linter 默认开 fast（TSRS_FAST=0 退出）；--type-check 只查被 lint 的文件；Rust 1.100。',
  },
  {
    v: '0.25.0',
    date: '2026-11-12',
    note: 'Windows ARM64 原生包 @tsrs/win32-arm64；headless lint 并发处理多 tsconfig（约 40 个 tsconfig 的代码库墙钟时间省约三分之一）。',
  },
  {
    v: '0.24.0',
    date: '2026-11-10',
    note: 'LSP 编辑提速：保留 imports 的编辑复用 program（含 importHelpers / jsx: react-jsx）；lint 内存与解析共享。',
  },
  {
    v: '0.23.0',
    date: '2026-11-07',
    note: 'oxlint --type-aware --type-check 两种模式都检查整个 tsconfig program（后于 tsrs2 回调为只查被 lint 的文件）。',
  },
  {
    v: '0.22.0',
    date: '2026-11-05',
    note: 'fast 预设下一次运行同时完成 type-aware lint 与类型检查；LSP/Node API/linter 支持 .vue / .svelte / .astro 内容映射。',
  },
  {
    v: '0.21.0',
    date: '2026-11-03',
    note: 'Oxlint 的 type-aware linter：实现 tsgolint headless 协议与全部 61 条规则（v7.0.2005），随 tsrs 包发布 tsrs-lint。',
  },
];

export const fmtTime = (s: number) => (s < 1 ? `${Math.round(s * 1000)} ms` : `${s.toFixed(2)} s`);
export const fmtMem = (gib: number) =>
  gib >= 1 ? `${gib.toFixed(2)} GiB` : `${Math.round(gib * 1024)} MiB`;
export const fmtRatio = (n: number) => `${n.toFixed(2)}×`;
