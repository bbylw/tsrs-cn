import { H2, Callout, CodeBlock, DocTable } from '../bits';

export function FastMode() {
  return (
    <>
      <H2 id="fast-what">--fast 是什么</H2>
      <p>
        <code>--fast</code> 是 tsrs 的<strong>性能预设</strong>，自 <strong>0.20.0</strong>{' '}
        起可用，与 <code>TSRS_FAST=1</code> 完全等价。它不改变 <code>strict</code>、
        <code>skipLibCheck</code>、<code>noCheck</code> 等检查选项，只替换 checker
        数量、调度、历史、缓存与内存策略这五类默认值；默认模式则刻意保持与被钉住的 TypeScript 一致。
      </p>
      <CodeBlock
        lang="sh"
        code={`pnpm exec tsrs --noEmit --fast
# 或用环境变量启用同一预设：
TSRS_FAST=1 pnpm exec tsrs --noEmit
# 显式值优先于环境：
TSRS_FAST=1 pnpm exec tsrs -p . --fast false`}
      />

      <H2 id="fast-checkers">自适应 checker 数量</H2>
      <p>
        默认模式固定 4 个 checker（按文件数封顶）。fast 模式下按<strong>可用核心数</strong>
        自适应：16 核以内每核一个（1 核机器上只用 1 个；容器的 CPU 配额也算核，Linux cgroup v2
        向上取整、v1 向下取整），之后取 16 与核数一半的较大值，上限 <strong>32</strong>；超过 4
        个时，若平均每个 checker 分到的待检查文件少于 32 个，数量会递减，最少 4，
        且永远不会超过文件数。<code>--build</code> 默认仍是每个项目 4 个；
        <code>--build --fast</code> 则按每 32 个待检查文件分配 1 个 checker，至少为每 8 核 1
        个（1–4），上限与普通 fast 模式相同。两种编译器最终都把数量夹在 1–256 与文件数之间。
      </p>

      <H2 id="fast-scheduling">目录局部性与 work stealing</H2>
      <p>
        默认沿用 Go 的文件分配与访问顺序；fast 模式改用<strong>目录子树分组</strong>
        （相关的工作放在一起）， 加上 <strong>work stealing</strong>
        ，并在条件满足时启用文件拆分与模块亲和。同时把 checker 历史换成对选定历史依赖案例的{' '}
        <strong>规范化处理</strong>。显式指定 <code>--checkerAssignment go</code> 或{' '}
        <code>locality</code> 会覆盖预设并关闭 work stealing。
      </p>

      <H2 id="fast-caches">额外缓存与跨 checker 共享</H2>
      <DocTable
        head={['特性', '默认', 'fast']}
        rows={[
          ['union-front 缓存', '开启（只跳过不创建类型、不产生实例化的遍历，行为不变）', '开启'],
          ['indexed-access 缓存', '关闭', '开启'],
          [
            'inference-walk 缓存（TSRS_INFER_MEMO）',
            '开启（仅跳过不创建类型/无副作用的遍历，行为不变）',
            '开启',
          ],
          ['exact keyof 缓存', '开启（保留实例化计数）', '开启'],
          [
            'keyof 与重映射稳态缓存',
            '关闭',
            '开启（缓存映射/联合类型 keyof、重映射泛型检查与成员解析顶层别名实例化；mikro-orm 16 核提速 1.6 倍）',
          ],
          [
            '联合成员遍历顺序',
            '按 Go 顺序逐个检查',
            '联合同时含 indexed access 与条件类型时，若检查失败即可停止则先试条件类型，可避免递归实例化并改变 TS2589 是否触发；会报错的检查、按位置匹配联合成员或使用 --checkerAssignment go 时仍按 Go 顺序',
          ],
          [
            '联合标签索引与快速路径',
            '逐成员求值，对齐 tsgo 实例化计数',
            '分布式条件类型仅求值字面量标签可匹配的联合成员，并跳过无类型变量的上下文类型 const 检查等实例化',
          ],
          [
            '返回类型推断上限（TSRS_DEAD_RETURN_INFERENCE）',
            '沿用 Go 完整遍历',
            '从调用的上下文类型遍历到未引用任何调用类型参数的声明返回类型时无法推断出候选，100,000 步后停止并报告 TS2589（elysia 上 --fast 提速 42 倍）；TSRS_DEAD_RETURN_INFERENCE=0 可关闭',
          ],
          [
            '跨 checker 共享结果（TSRS_SHARED_RESULTS）',
            '关闭',
            '一次性多 checker 编译（批量或增量，不含 watch、--build、LSP、API 与 lint）下共享未注解顶层变量的计算结果；TSRS_SHARED_RESULTS=0 可关闭',
          ],
        ]}
      />

      <H2 id="fast-memory">内存优化</H2>
      <ul>
        <li>
          <strong>惰性类型成员</strong>
          ：默认模式使用参考实现的成员布局（类、接口与元组按需实例化）；<code>--fast</code>{' '}
          进一步开启惰性 <code>keyof</code> 映射成员，以及条件/inference mapper
          与元组字面量索引快捷路径， <code>--noLazyMembers</code> 或{' '}
          <code>TSRS_LAZY_MEMBERS=0</code> 可在 fast 模式下单独关掉。
        </li>
        <li>
          <strong>
            惰性 <code>.d.ts</code> 成员解析
          </strong>
          ：仅适用于批量/增量编译以及跳过声明检查的非 watch 构建， 因此需要{' '}
          <code>skipLibCheck</code> 或 <code>noCheck</code>；<code>--build</code>{' '}
          时每个被构建的项目都要满足条件。 由 <code>TSRS_LAZY_DTS=1</code> / <code>0</code>{' '}
          单独控制，watch、LSP 与 API 模式不可用。
        </li>
        <li>
          <strong>释放已完成的叶子文件</strong>：两种模式都会对符合条件的非增量一次性{' '}
          <code>--noEmit</code> 运行启用——需要带压缩指针的 Unix 构建、不输出声明、未加{' '}
          <code>--explainFiles</code>，且加载文件前算出的 checker 上界不超过
          16（之后因项目小而降计数并不启用它；
          <code>TSRS_FREE_LEAVES=1</code> 只绕过这个数量上限，<code>TSRS_FREE_LEAVES=0</code>{' '}
          可关闭）。<strong>默认模式</strong>
          还会在符合条件的增量检查中释放干净的叶子文件（冷、热运行均可）。
        </li>
        <li>
          <strong>Linux 大页堆</strong>：自 <code>7.1.2</code> 起，Linux 上的一次性 CLI 构建在 256
          MiB 之后默认把后续 mimalloc 堆切换到 2 MiB 透明大页（短命令、小型与中型构建、
          <code>--watch</code>、<code>--lsp</code> 与 <code>--api</code> 仍停留在 4 KiB
          堆页）。大构建峰值内存最多增加约 6%，同时跑多个构建最多约 10%；若升级后因内存被杀，设{' '}
          <code>TSRS_HUGE_HEAP_PAGES=0</code> 可恢复 4 KiB 堆并保留 arena THP，
          <code>TSRS_HUGE_HEAP_PAGES=1</code> 则从一开始就启用；lint 运行默认全程使用大页。
        </li>
        <li>
          另有显式内存目标 <code>--fast --maxMemory &lt;size&gt;</code>：超过后用一个新 checker
          替换最大的 checker，以 CPU 换内存， 诊断不变。
        </li>
      </ul>

      <H2 id="fast-bench">基准收益</H2>
      <p>
        公开的发布对比测于 2026-10-28，机器为 Apple M3 Max（14 核、36 GB、Darwin arm64），二进制为
        tsrs <code>0.20.1-ts7.1.0-beta</code> 与 TypeScript 7.1.0-beta，命令为{' '}
        <code>-p &lt;project&gt; --noEmit --incremental false --pretty false</code>（fast 列另加{' '}
        <code>--fast</code>）， 取交错运行的中位数（tsrs 10 次、TypeScript 5 次，Hyperfine 2.0.0）：
      </p>
      <DocTable
        head={['项目', 'TypeScript 7.1 beta', 'tsrs', 'tsrs --fast', 'fast 相对 TypeScript']}
        rows={[
          ['mikro-orm 检查耗时', '4.63 s', '1.38 s', '0.70 s', '6.62x faster'],
          ['vscode 检查耗时', '5.27 s', '2.01 s', '0.91 s', '5.80x faster'],
          ['vscode 峰值内存', '5.46 GiB', '2.36 GiB', '1.99 GiB', '2.75x less'],
          ['t3code-server 峰值内存', '4.36 GiB', '1.82 GiB', '1.95 GiB', '2.24x less'],
        ]}
      />
      <p>
        19 个项目中 <code>--fast</code> 的最好墙钟收益是 6.62×（mikro-orm），默认模式为
        1.77×–4.17×； 内存最好 2.75×
        less（vscode）。三种配置报告的诊断（文件、位置与错误码）在全部项目上一致。 方法与更多数据见{' '}
        <a href="#/docs/benchmarks">基准</a> 页。
      </p>

      <H2 id="fast-side-effects">副作用</H2>
      <Callout kind="warn">
        <p>
          fast 模式改动调度、checker 历史、惰性实例化与跨 checker
          共享结果，在已知的检查顺序、递归类型与实例化上限案例中可能增减诊断、
          改变其位置或消息文本（例如因类型创建顺序变化影响联合打印顺序或深层嵌套递归截断），并改变退出码；更多
          checker 线程与缓存也可能抵消内存收益。可通过 <code>TSRS_SHARED_RESULTS=0</code> 单独关闭跨
          checker 共享。 切换历史或惰性成员设置会让不兼容的 <code>.tsbuildinfo</code>{' '}
          缓存失效，下一次增量编译或构建可能需要全新检查。
          需要与参考编译器逐字节对齐时请留在默认模式，或用 <code>--fast false</code>{' '}
          并清除单项覆盖。
        </p>
      </Callout>
      <p>
        单项开关、优先级与作用域见 <a href="#/docs/cli">CLI</a> 页；<code>--lsp</code>、
        <code>--api</code> 与 linter 对 <code>TSRS_FAST</code> 的读取方式也列在那里。
      </p>
    </>
  );
}
