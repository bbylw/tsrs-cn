import { H2, Callout, DocTable, Ext } from '../bits';

export function Status() {
  return (
    <>
      <H2 id="status-now">当前状态</H2>
      <p>
        最新发布是 <strong>7.1.2</strong>（2027-01-01），为 <code>7.1.1</code> 之后的 tsrs
        补丁发布，TypeScript 兼容基线仍为 <code>7.1.2</code>。npm 的 <code>latest</code> 标签自{' '}
        <strong>7.1.0-beta.tsrs3</strong>（2026-11-18）起直接指向 TypeScript 对齐版本， 取代{' '}
        <code>0.25.0-ts7.1.0-beta</code> 成为默认安装；更早的 tsrs1 只到达 crates.io，tsrs2 是首个
        TypeScript 对齐版本的 npm 发布（当时仍在 <code>next</code> 通道）。 Cargo crate 与十个 npm
        包（主包、八个原生平台包、WebAssembly）共享同一版本号。
      </p>
      <DocTable
        head={['npm 标签', '当前指向', '说明']}
        rows={[
          ['latest', '7.1.2', 'TypeScript 对齐版本，裸装默认得到；tsrs3 起直接发布到这里'],
          ['next', '不再发布', '旧通道，主包最后指向 7.1.0-beta.tsrs2，tsrs3 起不再维护'],
        ]}
      />
      <Callout kind="info">
        <p>
          <code>ci(release): publish npm packages to latest (#1014)</code> 于 2026-11-17
          落地，随后发布的 tsrs3 直接进入 <code>latest</code>
          ，tsrs4–tsrs9、7.1.0-rc.1–rc.5、7.1.0、7.1.1 与 7.1.2 跟进。需要确定版本时仍建议写精确
          版本号，不要把标签走向写进脚本或文档断言里。
        </p>
      </Callout>
      <p>
        TypeScript 对齐版本的构建把 <code>tsrs -p . --fast</code> 也纳入 PGO 与 Linux BOLT 训练，
        快路径的代码不再被排布为冷代码；发布二进制用 Rust 1.100.1 构建，已发布的 crates 也把最低
        Rust 版本提到 1.100（#990）。
      </p>

      <H2 id="status-versioning">版本号规则</H2>
      <p>
        自 <code>7.1.0-rc.1</code>（#1258）起，tsrs 采用与 TypeScript 主次版本（major.minor）对齐、
        补丁号（patch）归 tsrs 自行递增的新规则：在 TypeScript beta 或 RC 阶段追加数字计数（如{' '}
        <code>7.1.0-rc.1</code>、<code>7.1.0-rc.2</code>）；待对应 TypeScript
        次版本稳定后，首个版本为 <code>7.1.0</code>，后续无论是 tsrs 修复还是跟进 TypeScript
        补丁版本都递增补丁号。由于 TypeScript 将 RC 编为 <code>X.Y.1-rc</code>、首个稳定版编为{' '}
        <code>X.Y.2</code>，两者的补丁号会有所不同：
      </p>
      <DocTable
        head={['事件', 'TypeScript 参考版本', 'tsrs 发布版本']}
        rows={[
          ['旧格式最后一个版本', '7.1.0-beta', '7.1.0-beta.tsrs9'],
          ['TypeScript 7.1 RC', '7.1.1-rc', '7.1.0-rc.1'],
          ['tsrs 修复', '7.1.1-rc', '7.1.0-rc.2'],
          ['TypeScript 7.1 稳定版', '7.1.2', '7.1.0'],
          ['tsrs 修复', '7.1.2', '7.1.1'],
          ['tsrs 修复', '7.1.2', '7.1.2'],
          ['跟进 TypeScript 补丁', '7.1.3', '7.1.3'],
          ['TypeScript 7.2 beta', '7.2.0-beta', '7.2.0-beta.1'],
          ['TypeScript 7.2 RC', '7.2.1-rc', '7.2.0-rc.1'],
          ['TypeScript 7.2 稳定版', '7.2.2', '7.2.0'],
        ]}
      />
      <p>
        新规则取代了早先的 <code>7.1.0-beta.tsrsN</code> 格式（因 SemVer 将 <code>tsrsN</code>{' '}
        按文本比较，<code>tsrs10</code> 会排在 <code>tsrs9</code> 之前）。精确的 TypeScript
        兼容版本与源码提交仍可通过 <code>tsrs --version</code> 与 npm 元数据查看。
      </p>

      <H2 id="status-timeline">近期发布时间线</H2>
      <DocTable
        head={['版本', '日期', '要点']}
        rows={[
          [
            '0.20.0',
            '2026-10 下旬',
            '默认值翻回 TypeScript（4 checker、Go 分配与历史、eager 成员），新增可选 --fast 预设；Intel macOS 与 Windows x64 进入平台集',
          ],
          [
            '0.21.0',
            '2026-11-03',
            '为 Oxlint 提供 type-aware linter：tsrs --lint 与 npm tsrs-lint 命令',
          ],
          [
            '0.22.0',
            '2026-11-05',
            'fast 预设下一次运行同时完成 type-aware lint 与类型检查；content mapper 进入 LSP、Node API 与 linter',
          ],
          [
            '0.23.0',
            '2026-11-07',
            'oxlint --type-aware --type-check 在默认与 fast 两种模式下都检查整个 tsconfig program',
          ],
          [
            '0.24.0',
            '2026-11-10',
            '语言服务器在保留 import 的编辑后复用 program；lint 侧减少每程序驻留数据并复用解析工作',
          ],
          [
            '0.25.0',
            '2026-11-12',
            'Windows ARM64 原生包 @tsrs/win32-arm64；headless lint 并发检查多个 tsconfig program',
          ],
          ['7.1.0-beta.tsrs1', '2026-11-16', '新 scheme 的首个版本，仅发布到 crates.io'],
          [
            '7.1.0-beta.tsrs2',
            '2026-11-16',
            '首个 TypeScript 对齐版本的 npm 发布；linter 默认启用 fast；--type-check 只报告被 lint 的文件',
          ],
          [
            '7.1.0-beta.tsrs3',
            '2026-11-18',
            '首个发布到 npm latest 的 TypeScript 对齐版本；suggestion 不再让 --type-check 失败；lint 类型错误带消息链；六个编译器修复对齐 tsgo',
          ],
          [
            '7.1.0-beta.tsrs4',
            '2026-11-20',
            '支持 --showConfig（21 个 showConfig 场景基线逐字节一致）；--type-check 恢复报告全局与声明诊断；模块解析、增量与构建/watch 的一批 panic 与路径修复',
          ],
          [
            '7.1.0-beta.tsrs5',
            '2026-11-23',
            '新增 no-unsafe-class-instance-assignment 规则（共 62 条 type-aware 规则）；修复一批 API/CLI/build/LSP 路径解析与 source map mapRoot 问题；修复两条 lint 规则边界行为',
          ],
          [
            '7.1.0-beta.tsrs6',
            '2026-11-29',
            '多小项目冷 -b 提速 26%、type-fest 检查提速 29%、webpack 声明映射生成提速 44% 且峰值内存降 65%、--fast 深层依赖文件调度优化；升级 Rust 1.100.1；tsrs-lint 支持 wasm32-wasip1 并透传类型检查诊断类别；修复一批路径、LSP 内存与 Windows 控制台窗口问题',
          ],
          [
            '7.1.0-beta.tsrs7',
            '2026-12-01',
            '类型检查器通过就地联合交叉将 lobehub 检查耗时降低 49–66%；基准测试目录新增 opencode-core、lobehub 与 sentry；集中修复 30 余项 tsrs-lint 规则边界问题；完善 Linux PGO 发布保护并改为维护者审批分阶段发布',
          ],
          [
            '7.1.0-beta.tsrs8',
            '2026-12-02',
            '多项目 lint 提速（480-tsconfig monorepo 提速 5.6 倍，t3code-server 降耗 29%）；优化 export * 解析与不等枚举成员比较；修复 Linux arm64 39-bit 地址空间内核启动与 tsrs-wasm 内存模式 -b 增量编辑检测；集中修复 20 余项 tsrs-lint 规则边界问题',
          ],
          [
            '7.1.0-beta.tsrs9',
            '2026-12-03',
            '按机器核心数与项目规模自适应调整 -b --fast 的 builder 与 checker 数量；停止向 type-only export * 映射复制名称（type-only barrel CPU 降 5%、峰值 RSS 降 9%）；在同一次 lint 请求的多个 program 间共享模块解析缓存（1,160-tsconfig monorepo CPU 降 19%、wall 提速 1.13 倍）',
          ],
          [
            '7.1.0-rc.1',
            '2026-12-05',
            '启用新版本号规则（与 TypeScript 主次版本对齐，补丁号归 tsrs），对齐推进至 TypeScript 7.1.1-rc（microsoft/TypeScript@752806420946，同步 200+ TypeScript 提交）；多项类型检查器性能优化（lobehub 联合/交叉 -10.9%、模板字面量 -5.8%，sentry 已知属性查找 -7.4%，export * 缓存 -8.6% CPU，菱形接口链 48s → 0.1s）；Linux 下 lint 模式启用大页内存；默认匹配 tsgo 实例化计数与 TS2589，并不再跨 tsrs 构建复用 .tsbuildinfo',
          ],
          [
            '7.1.0-rc.2',
            '2026-12-08',
            '--fast 模式大幅提速：分布式条件类型按字面量标签索引联合、一次性多 checker 编译共享未注解顶层变量类型结果（TSRS_SHARED_RESULTS），16 核 arm64 下 t3code-server 提速约 1.7x、opencode 提速约 1.2x；默认模式在全部 22 个基准目录项目上匹配 tsgo 实例化计数；修复孤立代理字符崩溃、-b --watch 同时间戳 .d.ts 漏检与 createModuleResolver 路径选项，macOS kqueue 32k 目录移除 1.5s → 0.5s，SymbolLinkStore 使用窄 ID 与无帧快路径',
          ],
          [
            '7.1.0-rc.3',
            '2026-12-10',
            '类型检查与语言服务多处提速：深层类链按槽位读取继承成员（stablyai/orca 8 核快 26%）、交叉类型保留基约束（eslint-plugin-svelte 快 25–27%）、多项目 API/LSP 加载快 1–14% 且 CPU 降 6–38%、多项目 monorepo 打开文件快 12–23%；行为变更：resolveModuleName 解析失败时省略 resolvedModule 而非返回 null（与 tsgo 一致）；tsrs-lint 遇到 EAGAIN 重试 stdout 写入并同步 6 条 tsgolint 规则修复；Go tsc/tsbuild 场景回放成为 CI 门禁，Fourslash 门限提升至 4,215 / 4,623；Linux glibc 启用 BOLT lite 模式缩小二进制约 13 MB',
          ],
          [
            '7.1.0-rc.4',
            '2026-12-12',
            '默认模式与冷增量 --noEmit 同样释放已完成叶子文件（vscode 峰值降 14–15%、t3code-server 降约 5%），模块解析结果与纳入原因瘦身（vscode 再省 31 MiB）且 --watch checker 区域复用释放块（t3code-server watch 降 8%）；默认模式启用推理遍历缓存（8 核下 solid 快 25%、directus 快 13%、vscode 快 6%）并直接应用条件类型 mapper，--fast 新增 keyof/重映射稳态缓存（mikro-orm 16 核快 1.6 倍）与 10 万步无进展返回类型推断上限（elysia 8.5s → 0.2s），vitest expect() CPU 降 9%，修复不可达 finally 指数级耗时；多项目 API 快照构建快 16% 且可一次打开 kibana 全部 1,610 个项目，content mapper 超时增至 10 秒，修复 LSP OwnerCache panic、非配对代理字符、--watch 首次双重建、-b --watch 同 mtime 漏检与 tsrs-lint no-base-to-string 递归元组 OOM；一致性测试改按字节比对并以 testdata/known-differences.txt 登记已知差异',
          ],
          [
            '7.1.0-rc.5',
            '2026-12-15',
            '--fast 跨 checker 复用顶层函数、类方法与 getter 的推断返回类型（#1365），并修复复用缓存结果时偶发遗漏跨文件错误或误报未用 @ts-expect-error 的问题（#1371）；tsrs-lint 与 tsrs --lint 在规则运行完成后释放未引用叶子文件语法树（vscode 峰值内存降 11.73–12.75%，16 线程以上默认关闭，#1411），并为仅通过 compilerOptions.types 引入的 .d.ts 文件改用项目 tsconfig 以消除排除 DOM 时的误报 TS2403（#1401）',
          ],
          [
            '7.1.0',
            '2026-12-18',
            '首个 TypeScript 7.1 稳定对齐版本：源码钉升至 TypeScript 7.1.2（microsoft/TypeScript@715a8bf8d11b，同步 13 项 TypeScript 提交，#1426）；温增量运行同样释放已完成叶子文件（hub 编辑后峰值内存再降最高 14%，#1424），tsbuildinfo 引用集改存文件 ID 列表（温运行峰值内存降最高 9%，#1423），binder 压缩单声明切片（#1407）；lint 外部诊断 ID 改用 diagnostic.source() 前缀（#1413）；Fourslash 门槛提升至 4,243 / 4,651，Node API SDK 1,254 / 1,254 通过（协议 212 方法）',
          ],
          [
            '7.1.1',
            '2026-12-31',
            'tsrs 补丁发布：新增 tsrs-lint headless --incremental 增量 lint（#1591）、content-mapped 文件 lint 与 Ignore 范围处理（#1257、#1259）；移植 Windows 的 --watch / -b --watch 后端（#1584）；noEmitOnError 下并行 emit 让冷构建最多省 38% 时间（#1586），--noCheck JS emit 快 34%（#1592），paths 查找缓存让 mui-docs 声明 emit 快 24%（#1583），LSP Find Implementations 最多快 13 倍（#1573）且每请求只建一次 import map（#1571）；Linux arm64 支持 ARMv8.0（#1460），musl 构建启用 PGO+BOLT 使 Alpine 检查快 13–16%（#1545）；glibc 要求下调至 2.34（#1499），Node.js 钉到 26.15.1；lint 规则同步 tsgolint 7.1.2000 并修复一批 checker、scanner、emit、watch 与 LSP 边界问题',
          ],
          [
            '7.1.2',
            '2027-01-01',
            'tsrs 补丁发布（TypeScript 基线仍为 7.1.2）：重叠 tsconfig 上的 --incremental lint 提速 3–11 倍并裁剪缓存（#1626）；--fast 默认 checker 数改按可用核心数封顶，1 核机器只用 1 个、容器 CPU 配额计入核心数（#1633）；Linux 一次性大构建在 256 MiB 后默认把 mimalloc 堆切到 2 MiB 大页（TSRS_HUGE_HEAP_PAGES=0 可关闭，#1634）；并行预加载扩展到 helper、lib、@types 与引用项目文件（#1638），Linux arm64 改用零基址压缩指针使 ulimit -v 下少占 2–4 GiB 地址空间（#1639），CLI 构建跳过仅编辑器需要的 suggestion 检查与未使用符号跟踪（#1637），checker 直接按 mapper 列表实例化类型参数并复用单成员交叉类型属性（#1632、#1635、#1636、#1640）；watch 修复被替换的 config 与构建任务 program、symlink 缓存、引用项目 extends 配置等内存驻留，签名作业复用文件系统缓存，共享引用集只反转一次（#1609、#1611–#1615）；修复 exports/imports 前后缀重叠的包模式与畸形 tsconfig 空 files 列表（#1654、#1655，钉住的 tsgo 在这两种输入上会 panic）；WASM 的 WASI 时钟保留纳秒精度（#1610）',
          ],
        ]}
      />

      <H2 id="status-evidence">一致性与证据</H2>
      <p>
        目标是对 TypeScript 7.1 稳定版做到 100% 一致：以 <code>715a8bf8d11b</code>（TypeScript
        7.1.2）的 Go 实现为规格，诊断内容、顺序、文本或退出码的差异都算 bug。7.1.2 一致性运行在两种
        checker 历史下各对比 <strong>15,854</strong> 个变体且零意外差异、零崩溃与零超时。 类型检查（
        <code>--noEmit</code>）在 Go 历史下匹配 <strong>14,133</strong> 条错误基线、
        <code>.types</code> 与 <code>.symbols</code> 各 <strong>13,380</strong> 条，fast
        预设下分别为 <strong>14,122</strong> 与 <strong>13,369</strong>；JavaScript emit 匹配{' '}
        <strong>14,057</strong> 条 <code>.js</code> 基线（fast 预设 <strong>14,046</strong> 条），
        source map 为 <strong>153</strong> 条 <code>.js.map</code> 与 <strong>160</strong> 条{' '}
        <code>.sourcemap.txt</code>。Fourslash 门限要求至少 4,243 个被执行的分组且不接受任何失败分组
        （4,243 / 4,651，其余 408 组被 TypeScript 自身跳过）；Node API SDK 套件{' '}
        <strong>1,254 / 1,254</strong> 通过；<code>--build</code> 通过 <strong>297 / 300</strong> 个{' '}
        <code>tsbuild</code> 与 <strong>342 / 365</strong> 个 <code>tsc</code> 场景；{' '}
        <code>--watch</code> / <code>-b --watch</code> 在 Linux、macOS 与 Windows 上通过{' '}
        <strong>40 / 42</strong> 个 <code>tscWatch</code> 与全部 <strong>65</strong> 个{' '}
        <code>tsbuildWatch</code> 场景。确定性对比覆盖 19 个基准项目的 456 组比较；质量门还包含
        1,000 个热门代码库的对照运行。自 <code>7.1.0-rc.4</code> 起，<code>tsrs-test</code>{' '}
        改按字节逐一比对参考基线，并将已登记的已知差异（含{' '}
        <code>regexInvalidUtf8WithUnicodeFlag</code> 及两项 fast 模式 work-stealing
        检查顺序敏感案例）收录在 <code>testdata/known-differences.txt</code>。
      </p>

      <H2 id="status-gaps">已知限制入口</H2>
      <ul>
        <li>
          不支持的命令：<code>--init</code>（报错并以状态码 5 退出）；<code>--locale</code>{' '}
          被接受但消息始终为英文；<code>--generateTrace</code> 只警告后照常检查。
        </li>
        <li>
          语言服务器未移植自动类型获取、性能/项目遥测与 profiling 请求；Linux 的 fanotify
          后端未移植，改用 inotify（macOS 的 FSEvents/kqueue 与 Windows 的{' '}
          <code>ReadDirectoryChangesW</code> 可用）。
        </li>
        <li>
          fast 预设在已知历史/深度上限案例中可能改变诊断与退出码；<code>--lsp</code> /{' '}
          <code>--api</code> 与 linter 读取 <code>TSRS_FAST</code> 的方式不同。
        </li>
        <li>
          旧版 glibc Linux 需改用 musl 静态包并通过 <code>TSRS_BINARY</code> 指向它；详见
          <a href="#/docs/install">安装页</a>。
        </li>
        <li>
          逐项支持状态见{' '}
          <Ext href="https://github.com/oxc-project/tsrs/blob/main/docs/COMPATIBILITY.md">
            COMPATIBILITY
          </Ext>
          ， 与钉住 TypeScript 的默认值差异见{' '}
          <Ext href="https://github.com/oxc-project/tsrs/blob/main/docs/DEFAULTS.md">DEFAULTS</Ext>
          ， 发布流程与 nightly 排序见{' '}
          <Ext href="https://github.com/oxc-project/tsrs/blob/main/docs/RELEASING_CRATES.md">
            RELEASING_CRATES
          </Ext>
          。
        </li>
      </ul>
      <p>
        完整发布说明按版本收录在{' '}
        <Ext href="https://github.com/oxc-project/tsrs/tree/main/docs/releases">docs/releases</Ext>
        （最新为{' '}
        <Ext href="https://github.com/oxc-project/tsrs/blob/main/docs/releases/7.1.2.md">7.1.2</Ext>
        ），<a href="#/docs/install">安装</a> 页给出各版本的安装命令。
      </p>
    </>
  );
}
