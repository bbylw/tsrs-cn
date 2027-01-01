import { H2, Callout, Ext } from '../bits';
import { Cmd } from '../../components/ui';

export function Introduction() {
  return (
    <>
      <H2 id="intro-what">什么是 tsrs</H2>
      <p>
        <code>tsrs</code> 是用 Rust 编写的 <strong>TypeScript 7 编译器与语言服务器的直替</strong>
        （drop-in replacement）。它逐函数移植自 microsoft/TypeScript 中的 Go 实现（
        <code>tsc/internal</code>），保持函数名、结构与控制流， 目标有三条：
        <strong>100% 一致性</strong>、<strong>更低的内存占用</strong>、
        <strong>更快的类型检查</strong>。 Cloudflare 的公告解释了这项工作的背景：
        <Ext href="https://blog.cloudflare.com/typescript-rust-port/">
          TypeScript 的 Rust 移植公告
        </Ext>
        。
      </p>
      <Cmd text="pnpm add -D tsrs" />
      <p>
        安装后用 <code>tsrs</code> 取代 <code>tsc</code> 即可，命令行参数不变；已有的{' '}
        <code>tsconfig.json</code> 决定编译行为。
      </p>

      <H2 id="intro-status">当前状态</H2>
      <p>
        截至同步日期（2027-01-01），最新发布为 <code>7.1.2</code>（2027-01-01）。这是
        <code>7.1.1</code> 之后的 tsrs 补丁发布：重叠 tsconfig 上的增量 lint 提速 3–11 倍，
        <code>--fast</code> 的 checker 数改为按可用核心数封顶，Linux 大构建默认启用 2 MiB
        大页堆，并带入一批 checker、并行预加载与 watch 内存修复。TypeScript 兼容基线仍是{' '}
        <code>7.1.2</code>，源码钉在 <code>microsoft/TypeScript@715a8bf8d11b</code>。
      </p>

      <H2 id="intro-defaults">默认模式与 --fast</H2>
      <p>
        默认模式下 tsrs 沿用被钉住的 TypeScript 编译器的 checker 行为：<strong>4 个 checker</strong>
        （按文件数封顶）、 Go 的文件分配与 checker 历史、eager
        成员实例化。性能优化不是默认行为，而是可选预设 <code>--fast</code>（等价于{' '}
        <code>TSRS_FAST=1</code>），自 0.20.0 起可用。7.1.1 起，默认模式也启用只跳过无效工作的
        union-front 与 inference-walk 缓存，以及一个保持实例化计数的 exact <code>keyof</code> 缓存；
        fast 预设则在此基础上开启 indexed-access 缓存与更多稳态缓存。详见{' '}
        <a href="#/docs/fast">fast 模式</a>与 <a href="#/docs/cli">CLI 用法</a>。
      </p>

      <H2 id="intro-conformance">一致性目标与已知边界</H2>
      <p>
        参考默认值下，与钉住的 Go 编译器在诊断内容、顺序、文本或退出码上的任何差异都被视为 tsrs 的
        bug，即使 tsrs 的输出看起来更合理。TypeScript 自身的诊断在某些情况下会随 checker
        数量或文件顺序变化，默认模式刻意保留这一敏感性；fast
        预设改动了调度、历史与惰性实例化，在已知案例中可能增减诊断或改变退出码。支持范围与已知缺口见{' '}
        <Ext href="https://github.com/oxc-project/tsrs/blob/main/docs/COMPATIBILITY.md">
          COMPATIBILITY
        </Ext>
        ， 与钉住版本的逐项差异见{' '}
        <Ext href="https://github.com/oxc-project/tsrs/blob/main/docs/DEFAULTS.md">DEFAULTS</Ext>。
      </p>

      <H2 id="intro-versioning">版本号语义简述</H2>
      <p>
        自 <code>7.1.0-rc.1</code>（#1258）起，tsrs 采用与 TypeScript 主次版本（major.minor）对齐、
        补丁号归 tsrs 自行递增的规则：在 TypeScript beta 或 RC 阶段追加数字计数（如{' '}
        <code>7.1.0-rc.5</code>）；待对应 TypeScript 次版本稳定后，首个发布为 <code>7.1.0</code>
        ，后续无论是 tsrs 修复还是跟进 TypeScript 补丁都递增补丁号。这取代了早先的{' '}
        <code>7.1.0-beta.tsrsN</code> 格式（<code>tsrs10</code> 按文本排序会排在 <code>tsrs9</code>{' '}
        之前）。完整对照表见 <a href="#/docs/status">状态与版本</a>。
      </p>

      <H2 id="intro-license">许可证与归属</H2>
      <Callout kind="info">
        <p>
          tsrs 以 <strong>Apache-2.0</strong> 许可发布，是 TypeScript（Copyright Microsoft
          Corporation）的衍生作品， 打包的 <code>lib.*.d.ts</code> 来自
          TypeScript，归属信息见项目中的 NOTICE。项目与 Microsoft 无隶属关系， 也未获其背书。
        </p>
      </Callout>
    </>
  );
}
