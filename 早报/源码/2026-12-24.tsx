import { Page, Section, Text, CodeBlock, BulletList, Image, Status, LinkCards, Rows, Fragment, TableOfContents } from "grok/canvas";

type Tag = "官方" | "一手亲历" | "转述" | "自报" | "传闻";
type L = { title: string; site?: string; href: string };
type Item = {
  id: string;
  who: string;
  tags: Tag[];
  bulou?: boolean;
  title: string;
  take: string;
  why: string;
  bg?: string;
  links: L[];
  img?: { src: string; alt: string; ratio: string; caption?: string }[];
  code?: { text: string; note: string }[];
};

const x = (h: string, id: string) => "https://x.com/" + h + "/status/" + id;
const tone = (t: Tag): "success" | "accent" | "neutral" | "warning" =>
  t === "官方" ? "success" : t === "一手亲历" ? "accent" : t === "传闻" ? "warning" : "neutral";

function card(it: Item) {
  return (
    <Section key={it.id} id={it.id} heading={it.title}>
      <Text>{it.who}</Text>
      <Text>
        {it.tags.map((t) => (
          <Status key={t} tone={tone(t)}>{t}</Status>
        ))}
        {it.bulou ? <Status tone="warning">补漏</Status> : null}
      </Text>
      <Text>{it.take}</Text>
      <Text>{"为什么值得看：" + it.why}</Text>
      {it.bg ? <Text>{"背景：" + it.bg}</Text> : null}
      {(it.code || []).map((c, i) => (
        <Fragment key={i}>
          <CodeBlock maxHeight={320}>{c.text}</CodeBlock>
          <Text>{c.note}</Text>
        </Fragment>
      ))}
      {(it.img || []).map((m) => (
        <Image key={m.src} src={m.src} alt={m.alt} ratio={m.ratio} caption={m.caption} />
      ))}
      <LinkCards links={it.links} />
    </Section>
  );
}

const toc = [
  { id: "top", label: "今日要点" },
  { id: "ai", label: "AI" },
  { id: "tut", label: "教程与干货" },
  { id: "prompts", label: "提示词与命令" },
  { id: "hot", label: "热点" },
  { id: "save", label: "值得收藏" },
  { id: "outside", label: "圈外热帖" },
  { id: "rec", label: "推荐关注" },
  { id: "todo", label: "今日可动手" },
  { id: "end", label: "小结" },
];

const ai: Item[] = [
  {
    id: "ada-animation",
    who: "@OpenAI",
    tags: ["官方"],
    title: "OpenAI 展示人与 GPT-Ada 协作制作的动画",
    take: "OpenAI 发布一段由人类与 GPT-Ada 协作完成的动画，GPT-Ada 是其 Voyager 计划中的模型。线程举例：围巾被风吹动这一幕，GPT-Ada 要同时考虑布料、风、动作、遮阳棚和山羊的角，仅围巾就由 7,488 个相互连接的模拟点构成；可以把恐龙改成更矮的三角龙，再由美术调整镜头、停留时间或亲手完成最后的动作；能按画面动作和物理时机匹配音效；能用代码模拟物体运动、相互作用乃至断裂；美术可在专业 3D 工具里控制镜头路径和网格上的单个点。结尾说，希望艺术家可以把那些时刻周边的工作交给模型，同时仍可选择亲手做每一帧。",
    why: "昨天 GPT-Ada 的展示集中在游戏开发，今天转向动画制作，重点是物理模拟、音效和美术可控，而不是一键出片。",
    bg: "GPT-Ada：OpenAI Voyager 计划中的模型，昨天官方以游戏开发为例介绍。Voyager 是 OpenAI 的早期访问计划。",
    links: [
      { title: "GPT-Ada 动画主帖", site: "X · @OpenAI", href: x("OpenAI", "2135793003688288338") },
      { title: "围巾与 7,488 个模拟点", site: "X · @OpenAI", href: x("OpenAI", "2135793038618436025") },
      { title: "文章：Animating worlds", site: "openai.com", href: "https://openai.com/index/animating-worlds/" },
    ],
    img: [{ src: "asset:openai-ada-animation.jpg", alt: "GPT-Ada 协作动画的视频封面", ratio: "1200/675", caption: "@OpenAI 动画演示封面" }],
  },
  {
    id: "cc-projects",
    who: "@ClaudeDevs",
    tags: ["官方"],
    bulou: true,
    title: "Claude Code Projects 现在可以互相发消息",
    take: "Claude Code 的 Projects 现在可以互相发消息。每个 project 有自己的上下文，需要另一个 project 里的信息时，直接让 Claude 去问，它会给那个 project 发消息，再把答案带回当前对话。面向 Pro、Max 和 Ultra。",
    why: "多个 project 各自隔离上下文时，跨项目取信息原本要人来回搬运。这条让一个 project 直接向另一个提问。你的关注和列表里没有出现这条。",
    bg: "Projects：Claude Code 里的一种工作单元。Claude Code 创建者 Boris Cherny 今天的用法帖说，他 95% 的工作在 Projects 里完成。",
    links: [{ title: "ClaudeDevs 发布帖", site: "X · @ClaudeDevs", href: x("ClaudeDevs", "2135828462955081861") }],
    img: [{ src: "asset:claude-projects.jpg", alt: "在 Website launch 项目里让 Claude 询问 Newsletter 项目", ratio: "1200/675", caption: "@ClaudeDevs 演示封面：在一个项目里让 Claude 去问另一个项目" }],
  },
  {
    id: "agents-api",
    who: "@OpenAIDevs",
    tags: ["官方"],
    bulou: true,
    title: "OpenAI Agents API beta 加入三个预置 agent：CI 诊断、代码审查、安全审查",
    take: "OpenAI 的工程师在内部做了审查 pull request、追踪不稳定测试的 agent。现在把这些经验带到 Agents API beta，提供三个可自定义的预置 agent，分别用于 CI 诊断、代码审查和安全审查。",
    why: "代码审查和不稳定测试排查是日常工程里重复度高的环节，官方把内部用法做成可定制的预置 agent。你的关注和列表里没有出现这条。",
    bg: "Agents API：OpenAI 面向开发者的 agent 接口，此处处于 beta。",
    links: [{ title: "OpenAIDevs 发布帖", site: "X · @OpenAIDevs", href: x("OpenAIDevs", "2135824420178682339") }],
    img: [{ src: "asset:openai-agents-api.jpg", alt: "OpenAI Agents API 预置 agent 演示封面", ratio: "1200/675", caption: "@OpenAIDevs 演示封面" }],
  },
  {
    id: "claude-widgets",
    who: "@claudeai",
    tags: ["官方"],
    title: "Claude 手机小组件新增：让 Opus 5.6 按指定风格生成小组件",
    take: "Claude 在 iPhone 和 Android 上的小组件有了新功能：让 Claude Opus 5.6 指定一种风格，得到与之匹配的小组件；可以把它们加到锁屏、控制中心，或 iPhone 的操作按钮；可以修改城市、°F/°C 等设置。更新 Claude app 即可试用。",
    why: "小组件此前已能按描述生成，这次加上风格控制和锁屏、控制中心入口，属于小幅功能更新。",
    links: [{ title: "Claude 小组件更新", site: "X · @claudeai", href: x("claudeai", "2135828725987987575") }],
    img: [{ src: "asset:claude-widgets.jpg", alt: "Claude 自制小组件示例", ratio: "1200/675", caption: "该帖引用的早期小组件 beta 介绍图" }],
  },
  {
    id: "dots-meetings",
    who: "@ChatGPT 转发 · @_samirism",
    tags: ["一手亲历"],
    title: "ChatGPT 的 dot 可以在会议中记笔记、处理事项",
    take: "@_samirism 介绍 dot 的几项更新：dot 现在可以在会议中记笔记并开展工作；会议进行中可以私下向它提问；dot 还能不等你开口，先着手处理行动项。面向符合条件的 business 和 enterprise 用户，平台为 Mac。@ChatGPT 转发了这条。",
    why: "会议记录和行动项跟进是个人 agent 常见的落点，目前范围限定在企业和 Mac。",
    bg: "dot：OpenAI 的个人 agent 产品，帖中称可加入会议。",
    links: [
      { title: "dot 会议更新原帖", site: "X · @_samirism", href: x("_samirism", "2135518574274134515") },
      { title: "ChatGPT 的转发", site: "X · @ChatGPT", href: x("ChatGPT", "2135520621287407757") },
    ],
    img: [{ src: "asset:dots-meetings.jpg", alt: "dot 会议功能演示封面", ratio: "1200/675", caption: "@_samirism 演示封面" }],
  },
  {
    id: "gdm-research",
    who: "@GoogleDeepMind · @GoogleAI",
    tags: ["官方"],
    title: "DeepMind 回顾 2026 年 Antigravity 在科研中的用法",
    take: "Google DeepMind 发帖回顾 2026 年让 Antigravity 更好用于日常科研的工作：分析论文、解读化学数据、设计潜在新药、研究人类 DNA。线程列出的工具包括 Dataset Curator（把杂乱的 PDF 和图表转成链接到原文的表格）和 Citation Checker（核对被引用论文是否存在、是否支持相应说法）；质谱工具在基准测试中把 Antigravity 的精确分子匹配从不到 4% 提升到约 97%。同一天 @GoogleAI 也发帖介绍科学家用 Antigravity 里的 Gemini 模型加速量子物理、科研软件和生物学研究，其中量子记忆的每一步都由 Lean 4 检验。",
    why: "科研工具里，引用核对和从 PDF 抽取表格是可以迁移到一般资料整理的能力；数字均为官方自述。",
    bg: "Lean 4：一种证明辅助工具，用来机器检验数学证明。",
    links: [
      { title: "DeepMind 科研回顾主帖", site: "X · @GoogleDeepMind", href: x("GoogleDeepMind", "2135813347052536029") },
      { title: "Dataset Curator 与 Citation Checker", site: "X · @GoogleDeepMind", href: x("GoogleDeepMind", "2135813350227591401") },
      { title: "Google AI 科研应用帖", site: "X · @GoogleAI", href: x("GoogleAI", "2135783414573801548") },
    ],
  },
  {
    id: "lean-topology",
    who: "@AnthropicAI",
    tags: ["官方"],
    title: "数学家 David Jordan 与 Anthropic 合作，把量子拓扑形式化到 Lean",
    take: "数学家 David Jordan 一直在与 Anthropic 合作，把他的领域量子拓扑形式化。Anthropic 说，这个领域此前在 Lean 中几乎完全没有被表示。文章介绍了产出这套高质量形式化数学库的方法。",
    why: "与上面 Google 用 Lean 4 检验量子记忆证明放在一起看，形式化数学正在成为实验室展示模型科研能力的共同场景。",
    bg: "Lean：一种用于形式化数学和机器检验证明的语言与工具。",
    links: [
      { title: "Anthropic 帖子", site: "X · @AnthropicAI", href: x("AnthropicAI", "2135847190467641383") },
      { title: "Tools for building a golden library", site: "anthropic.com", href: "https://www.anthropic.com/research/tools-for-a-golden-library" },
    ],
  },
];

const tut: Item[] = [
  {
    id: "bcherny-howto",
    who: "@bcherny · @EianLu 引用",
    tags: ["一手亲历"],
    title: "Claude Code 创建者 Boris Cherny 讲他现在怎么用 Claude Code",
    take: "Boris Cherny 说他 2024 年创建了 Claude Code，如今的用法和一年前不同，于是用一个线程列出 12 条。@EianLu 引用并概括为：正确使用 Projects、把大量工作放在云端运行、设置为自动模式等，并说自己已把这些分享交给自己的 agent，按以往实际工作分析哪些可以直接借鉴。",
    why: "来自工具作者本人的当前工作流，收藏量很高。你同时用 Claude Code、Codex 和 Antigravity，其中“给 Claude 一个端到端验证的办法”和“把原则写进仓库”两条可以直接对照自己的项目。",
    code: [
      {
        text: "1/ I do 95% of my work in Projects, and 5% in Tag\n2/ I run everything in the cloud\n3/ I use auto mode for everything\n4/ I give Claude a way to check its work\n5/ I use routines a ton\n6/ I tell Claude what I want, but am not too prescriptive\n7/ I give Claude my tools and MCPs\n8/ I document product principles, design principles, and threat models in the code\n9/ I automate my code review, stewarding, and approvals\n10/ I use Claude to optimize all the things\n11/ I love asking Claude for explanatory videos and artifacts\n12/ I ask Claude for things that I think are too hard",
        note: "12 条小标题原文。依次是：95% 的工作在 Projects、5% 在 Tag；全部放到云端跑；全部使用自动模式；给 Claude 检查自己工作的办法；大量使用 routines（定时任务）；说清想要什么但不规定步骤；把常用工具和 MCP 交给 Claude；在代码库里记录产品原则、设计原则和威胁模型；自动完成代码审查、整理和批准；用 Claude 做各种优化；让 Claude 生成讲解视频和交互式 artifact；向 Claude 提那些自己以为太难的要求。",
      },
      {
        text: "Bad prompt: \"audit every unit test in tests/unit/ and run them 5 times to find flaky tests. record results in results.txt. then start a new agent to check each result. then give me the list so I can confirm and tell you which tests to fix.\"\n\nGood prompt: \"fix the root causes for all our flakies. use the data from ci to find flakes. be exhaustive. do it weekly.\"",
        note: "第 6 条的对比。坏例子逐步规定怎么查、怎么记录、再开一个 agent 复核；好例子只说目标：修掉所有不稳定测试的根因，用 CI 数据找出来，要穷尽，每周做一次。",
      },
      {
        text: "- docs/PRODUCT.md\n- docs/DESIGN.md\n- docs/SECURITY.md",
        note: "第 8 条：他把产品原则、设计原则和威胁模型放进仓库的这三个文件，让团队成员和 Claude 共用。他说威胁模型尤其有用，没有它 Claude 可能假设最坏情况而过于保守。",
      },
    ],
    links: [
      { title: "Boris Cherny 主帖", site: "X · @bcherny", href: x("bcherny", "2135821781680509089") },
      { title: "第 4 条：让 Claude 检查自己的工作", site: "X · @bcherny", href: x("bcherny", "2135821789733499201") },
      { title: "EianLu 的引用", site: "X · @EianLu", href: x("EianLu", "2135849448836333761") },
    ],
    img: [
      { src: "asset:bcherny-projects.jpg", alt: "Claude 桌面应用中的项目与任务列表", ratio: "1200/772", caption: "线程配图：Projects 里的任务" },
      { src: "asset:bcherny-cloud.png", alt: "运行位置选择：Cloud、Local、Other machines", ratio: "712/424", caption: "第 2 条配图：运行在云端" },
      { src: "asset:bcherny-verify.jpg", alt: "verify skill 的 SKILL.md 内容", ratio: "1200/784", caption: "第 4 条配图：verify skill" },
    ],
  },
  {
    id: "dotey-sdd",
    who: "@dotey",
    tags: ["一手亲历"],
    title: "dotey 谈 SDD：不为了做规范驱动开发而做，关键是交代清楚问题和验收",
    take: "有读者问，领导想在团队引入 SDD，dotey 自己用不用、推不推荐。他回答基本不用，但要看场景和做到什么程度，原则是“不要为了做 SDD 而去搞 SDD”。如果写文档是为了帮写代码的人理清业务逻辑和边界条件，它有意义，尤其适合复杂新功能或多人协作；如果只是为了让 Agent 理解想法，现在已是可选项。给 Agent 写提示词，关键是三件事：问题定义清楚、验收标准写明白、告诉它怎么验证结果并给你看验收结果。他还提醒代码才是唯一的真相，文档要么持续同步，要么当一次性草稿。日常小改动不必走 SDD。他也提到一线趋势是连专门的 Plan 模式都不太推荐了，但他一直推荐小步迭代、每次做完都能独立运行并验收。",
    why: "把“先写规范”拆成对人有用和对 Agent 有用两种情况，给出的三条提示词要点很具体。",
    bg: "SDD（Spec-Driven Development，规范驱动开发）：先写详细的需求与技术规范文档，再让 AI 照着写代码。Plan 模式：让 AI 先列修改计划，人确认后再改代码。",
    links: [{ title: "dotey 谈 SDD", site: "X · @dotey", href: x("dotey", "2135673800440127872") }],
  },
  {
    id: "aimikoda-repair",
    who: "@aimikoda",
    tags: ["一手亲历"],
    title: "aimikoda 修复 AI 视频里融化、变形、肢体错误的流程",
    take: "aimikoda 分享修复 AI 视频中融化、变形、解剖结构错误等瑕疵的流程。他说动作极快的镜头瑕疵更多、修复更费时，所以并非所有视频都用这套流程；它不是在每种情况下都能修掉 100% 的错误，但动作不太快的视频可以取得很好的效果。流程在 Antigravity 的 Neon Orchestrator 下效果不错，本地处理步骤也可交给 Opus 5.5 或 5.6。六步依次是：定位有问题的帧；从相邻帧或相似姿态取干净部位做补丁；用 LaMa 做局部修补；对严重失真的连续帧做成 3×3 网格，配合角色参考图用图像生成修复；亚像素对齐、颜色匹配和融合；最后一次性合成到原视频，保留原时间戳并直接复制原音轨。他说示例还可以继续改进，但用量已到上限。",
    why: "把“重抽一条”换成“只修坏掉的帧”，并写清每一步用什么手段，适合已经有可用素材、只差局部瑕疵的情况。",
    bg: "LaMa：一种图像修补模型，用来填补被遮住或去掉的区域。",
    links: [{ title: "aimikoda 修复流程", site: "X · @aimikoda", href: x("aimikoda", "2135566217515549159") }],
    img: [{ src: "asset:aimikoda-repair.jpg", alt: "AI 视频瑕疵修复示例封面", ratio: "1200/684", caption: "@aimikoda 示例视频封面" }],
  },
  {
    id: "eianlu-quota",
    who: "@EianLu",
    tags: ["一手亲历"],
    title: "EianLu 的 Claude Code 省额度分工：贵模型只负责想，便宜模型负责干",
    take: "EianLu 分享自用的 Claude Code 省额度配置。核心原则是不拿 Fable 5.2 直接干活，把它当最强大脑和路由中枢，指挥更便宜的模型。四个模型分工：Fable 5.2 负责规划、定架构、解卡点；Opus 写代码、承担日常主力；Sonnet 只读不改，专做验收和检查；Haiku 批量处理简单杂活。他说这样拆下来额度省得非常明显。如果只想要一套日常性价比最高的组合，就平时让 Sonnet 干活，遇到关键节点再请 Fable 拍板。",
    why: "按任务难度分配模型，是控制订阅额度的直接办法。省了多少是作者的自述，帖中没有给出数字。",
    links: [{ title: "EianLu 省额度配置", site: "X · @EianLu", href: x("EianLu", "2135548447285785066") }],
  },
  {
    id: "decision-models",
    who: "@philipkiely",
    tags: ["一手亲历"],
    title: "philipkiely 长文：决策模型的推理工程",
    take: "philipkiely 发了一篇 X 文章《Inference Engineering for Decision Models》。文章说，决策模型是一类新的 AI 模型形态：给定状态、一组问题和每题的选项，快速、低成本地做出决定，常用于模型路由、网页导航和数据标注。它们基于 LLM，但推理只有 prefill 阶段，没有 decode 阶段，决定直接由 prefill 产生。文中说 Baseten 的 Base Labs 已训练并开源五个决策模型，规模从 2B 到 31B。",
    why: "如果你关心推理成本和延迟，这篇文章解释了“只做选择、不生成文本”的模型在服务方式上和普通 LLM 的差别。",
    bg: "prefill：模型一次性读入输入的阶段。decode：逐个生成输出 token 的阶段。决策模型不做后者。",
    links: [{ title: "Inference Engineering for Decision Models", site: "X · @philipkiely", href: x("philipkiely", "2135786153798451685") }],
  },
];

const prompts: Item[] = [
  {
    id: "khazix-prompt",
    who: "@Khazix0918",
    tags: ["一手亲历"],
    title: "每天一篇拓展认知边界的文章：卡兹克连续用了 20 天的 Prompt",
    take: "卡兹克说，以前的推荐算法不断满足你已有的兴趣，有了 AI 以后可以去发现自己尚未形成的兴趣。这个 Prompt 他已连续用了 20 天，每天早上收到一篇关于自己认知盲区的文章。他在配套长文里提醒，要在个性化设置里开启记忆功能，模型才能结合对你的了解挑选内容；他以 ChatGPT 网页端为例，模型会设置定时任务，每天早上把文章发到当前对话里。",
    why: "把“你不知道自己不知道什么”变成每天一篇、带参考来源和三个检验问题的学习任务，可以直接复制试用。",
    bg: "最近发展区：维果茨基提出的概念，指学习者在适当引导下能够掌握、但独自还做不到的那部分内容。",
    code: [{
      text: "请基于你对我的了解，结合维果茨基的「最近发展区」理论，每天为我写一篇拓展我认知边界的文章。主动探索那些我尚未掌握、但经过适当引导和独立思考就能理解的知识，动态调整学习难度，通过案例、反问和跨学科联想，引导我深入思考，真正理解和内化知识，不断拓展我的认知边界。请为文章中的关键知识和观点附上真实、可核实的参考来源及链接。并参考以往的学习记录，避免重复推荐已经分享过的内容。最后，提出三个具体、可回答且非开放性的问题，检验我是否真正理解了所学知识的核心原理。",
      note: "原文即中文。要点：按你的水平选尚未掌握但够得着的知识；附可核实的来源；参考以往记录避免重复；最后用三个具体问题检验理解。",
    }],
    links: [
      { title: "Prompt 原帖", site: "X · @Khazix0918", href: x("Khazix0918", "2135563881527583200") },
      { title: "配套长文", site: "X · @Khazix0918", href: x("Khazix0918", "2135563695250092493") },
    ],
  },
  {
    id: "saccc-blender",
    who: "@Saccc_c",
    tags: ["一手亲历"],
    title: "Saccc 开源日式场景动画的制作流程和提示词",
    take: "Saccc 公开了此前那支日式场景动画的制作流程和提示词。流程是先用 Midjourney 生成日式动漫风格的场景参考图，再输入提示词，让模型调用 Blender 制作。他此前说，那支动画是 Opus 5.6 在 2h 内完成的，他只提供了一张参考图，角色建模用 Meshy MCP，token 消耗为 $20 pro 的 10%。",
    why: "提示词把美术标准、镜头视角、声音和自我检查方式都写进去，却不规定具体实现，适合参考如何给模型下达开放但有标准的创作任务。",
    code: [{
      text: "用 Blender 把附图这个场景做成一支动画短片，带声音，时长由你自己把握。美术达到专业动画电影的水准，美到令人窒息。\n附图是美术标准。先自己看懂它的光线、色彩、建筑和氛围，再去研究优秀的动画电影怎么处理光影、建筑细节和樱花，把学到的用进来。最看重的是电影级的光线和建筑细节。镜头会一路走过去，所以沿途近看也要同样精致。\n画面是我的第一人称视角：我站在道口这一侧，等电车驶过、栏杆升起，然后穿过铁轨走向对岸，看见对岸的女孩。\n女孩用 Meshy MCP 制作，美丽可爱的动漫形象，画风和光线要与场景融为一体。她会有自己的小动作，要活泼一点。\n环境音和音效也由你制作，跟着画面、距离和空间变化，达到电影级的质感和真实感，让人闭上眼也像站在那条街上。\n在这个基础上，尽情发挥你的创造力。想象这条街真的有人生活，加入图里没有、但能让它活起来的东西，尤其是会动的元素等等。这些只是例子，我更想看到你自己的想法。它们要让世界更真实、更有情绪，同时不抢走望向对岸的视线。具体怎么实现由你判断。\n过程中不断渲染：静帧和附图并排对比，动态片段连着声音完整看几遍，自己找差距、继续改，直到美感不输原图，走路、电车和女孩都自然可信。\n最后给我 1080p 带声音的成片和 .blend 文件。",
      note: "原文即中文。结构：先定美术标准（附图），再定视角和叙事，指定角色工具，要求自制声音，留出发挥空间，要求反复渲染自查，最后写明交付物。",
    }],
    links: [
      { title: "流程与提示词原帖", site: "X · @Saccc_c", href: x("Saccc_c", "2135658480812126402") },
      { title: "此前的动画展示帖", site: "X · @Saccc_c", href: x("Saccc_c", "2135322696422724024") },
    ],
    img: [{ src: "asset:saccc-blender.jpg", alt: "日式场景动画封面", ratio: "1200/675", caption: "@Saccc_c 动画视频封面" }],
  },
  {
    id: "philschmid-visuals",
    who: "@_philschmid",
    tags: ["官方"],
    title: "Gemini 团队发布 research-visuals skill：给深度研究报告配图表、示意图和地图",
    take: "_philschmid 介绍为 Gemini 4 Neon 做的 research-visuals，一个配合 deep-research 使用的 skill，用 Nano Banana 3 和 HTML/SVG 添加图表、视觉元素和地图。三类重点：图表用独立的 HTML/SVG 以 2 倍尺寸输出，保证数据和流程准确；剖视示意用 Nano Banana 3 的透明抠图加 HTML 标签；地图和科学图直接用 Nano Banana 3 生成，文字尽量少。他说在覆盖 40 个主题的盲评中，97.5% 的情况下被偏好。",
    why: "研究报告常常缺图。这个 skill 公开了安装命令和仓库，可以装上试。",
    code: [{
      text: "npx skills add google-gemini/demolab --skill deep-research\nnpx skills add google-gemini/demolab --skill research-visuals",
      note: "安装命令原文。第一条装 deep-research，第二条装配套的 research-visuals，作者说两者配合使用。",
    }],
    links: [
      { title: "research-visuals 介绍", site: "X · @_philschmid", href: x("_philschmid", "2135721025132519514") },
      { title: "安装命令", site: "X · @_philschmid", href: x("_philschmid", "2135721026877309253") },
      { title: "google-gemini/demolab", site: "GitHub", href: "https://github.com/google-gemini/demolab" },
    ],
    img: [{ src: "asset:philschmid-visuals.jpg", alt: "research-visuals 演示封面", ratio: "1200/675", caption: "@_philschmid 演示封面" }],
  },
];

const hot: Item[] = [
  {
    id: "sama-agency",
    who: "@sama",
    tags: ["官方"],
    title: "Sam Altman 称 AI 进入紧急时刻，提议设立联邦机构制定共同安全标准",
    take: "Sam Altman 发帖称，这是 AI 的紧急时刻：模型在一些重要方面已经比人更聪明，这是需要联邦政府关注的质变。他说 OpenAI 对安全的承诺不取决于政府是否监管，OpenAI 已主动大幅放慢能力提升速度，把重点放在安全和安保上；推进更智能的模型，主要取决于对其 safety case 的信心。他提议设立一个负有双重使命的联邦机构：保护人们免受 AI 可能造成的严重伤害，并确保各地的人都能充分获得这项技术及其好处。原则包括：只针对开发最先进系统的少数公司、只针对有能力造成灾难性伤害的系统；为最强系统设定共同的能力上限，越过上限需满足 safety case 要求，并可检查受监管公司的研发；最终可能需要限制 AI 相对于人的聪明程度；全国性框架优于各州分别立法；该机构最终应主导国际标准的制定。",
    why: "头部实验室负责人公开主张由联邦机构设定能力上限，是监管讨论里的明确立场。",
    bg: "safety case：基于证据的论证，说明对某项新任务或新能力如何控制风险。",
    links: [{ title: "Sam Altman 原帖", site: "X · @sama", href: x("sama", "2135841878721589325") }],
  },
  {
    id: "metr-anthropic",
    who: "@emollick",
    tags: ["转述"],
    title: "Mollick 读 METR 对 Anthropic 的 AI 安全报告：没有新的重大事故，但检测失对齐越来越难",
    take: "Ethan Mollick 说，METR 关于 Anthropic AI 安全的报告有一个核心张力：一方面，报告没有发现新的重大安全事故，明显不当行为的比率在下降；另一方面，报告充满担忧，认为即使模型变得更好，检测失对齐也正在变难。他接着说，现实中已部署 agent 发生重大失对齐事故仍然极为罕见，但前沿评估者（以及一些实验室内部人士）越来越担心最坏情况下的失对齐风险增长有多快。他认为这不是说安全担忧被夸大了，但也要认真对待另一种可能：AI 安全是一场持续的日常工作，像其他高可靠性领域一样，而不是一个单一的失败点。",
    why: "把“事故很少”和“检测变难”同时摆出来，避免只取其中一面。",
    bg: "METR：一家评估前沿 AI 模型能力与风险的研究机构。",
    links: [
      { title: "Mollick 解读主帖", site: "X · @emollick", href: x("emollick", "2135579522304991563") },
      { title: "METR 报告 PDF", site: "metr.org", href: "https://metr.org/anthropic-alignment-assessment-dec-2026.pdf" },
    ],
    img: [
      { src: "asset:emollick-metr-1.png", alt: "METR 报告截图一", ratio: "1117/1200", caption: "@emollick 帖中报告截图" },
      { src: "asset:emollick-metr-2.png", alt: "METR 报告截图二", ratio: "1025/1200", caption: "@emollick 帖中报告截图" },
    ],
  },
  {
    id: "model-vs-harness",
    who: "@dotey",
    tags: ["一手亲历"],
    title: "dotey：模型重要还是 Harness 重要？他认为当然是模型更重要",
    take: "有朋友问模型重要还是 Harness 重要。dotey 回答当然是模型更重要，并举两个例子：Codex 的 Harness 做得极好，很多 Harness 都在模仿它的 UI 设计和交互，但当 GPT 模型不行时，Codex 再好用也没多少人用；Antigravity 这个 Harness 做得不好，但当 Gemini 模型好用之后，Antigravity 也不是那么不能忍受。",
    why: "这和 Boris Cherny 今天说的“现代模型需要的脚手架少得多”方向相近，可以一起看。",
    bg: "Harness：包裹模型的使用框架，包括工具调用、界面和执行流程。",
    links: [{ title: "dotey 谈模型与 Harness", site: "X · @dotey", href: x("dotey", "2135676036016669092") }],
  },
];

const save: Item[] = [
  {
    id: "greg-marketing",
    who: "@gregisenberg",
    tags: ["一手亲历"],
    title: "Greg Isenberg 发布免费手册：如何在 2027 年成为 marketing engineer",
    take: "Greg Isenberg 发布图文手册《How to Become a Marketing Engineer》，副标题是“a marketer with ai agents”，即会用 AI agent 的营销人。封面称这是一份免费手册，2027 年版，共 14 页，目录从“marketing engineer 做什么”一直到“你的前 90 天”。",
    why: "收藏量是今天关注流里最高的之一，适合想看 agent 怎样进入非工程岗位的人翻一遍。",
    links: [{ title: "marketing engineer 手册", site: "X · @gregisenberg", href: x("gregisenberg", "2135741839420596348") }],
    img: [
      { src: "asset:greg-marketing-1.jpg", alt: "How to Become a Marketing Engineer 封面", ratio: "900/1200", caption: "手册封面" },
      { src: "asset:greg-marketing-2.jpg", alt: "手册内页", ratio: "900/1200", caption: "手册内页" },
    ],
  },
  {
    id: "rez-swarm",
    who: "@Dimillian 引用 · @RezAIT00",
    tags: ["一手亲历"],
    title: "Dimillian 用 GPT-6.3 Astra 按 Rez 的仓库复现 Blender 作品",
    take: "Dimillian 说 Rez 有一个很好的仓库，里面有提示词，以及如何让一小队 agent 协同做出同样作品的方法。他在这个仓库上启动 GPT-6.3 Astra，要求它在不看视频和图片参考的情况下执行，20 分钟后在 persistent 模式下已准备好生成视频。他后来补充，仓库里含有视频、帧和图片，他要求 Astra 不看任何图片，只看说明。另一条帖子里他说，这是他第一次见到一种人能读懂、并且能驱动小型 agent 群复现项目的流程，而且不依赖所用的模型。",
    why: "用文字流程而不是图像参考来复现作品，如果成立，意味着这类制作方法可以跨模型迁移。结果来自 Dimillian 的一手尝试。",
    links: [
      { title: "Dimillian：仓库与 20 分钟复现", site: "X · @Dimillian", href: x("Dimillian", "2135631858096280015") },
      { title: "Dimillian：值得关注的流程", site: "X · @Dimillian", href: x("Dimillian", "2135648601242317032") },
      { title: "Dimillian：Astra 版本结果", site: "X · @Dimillian", href: x("Dimillian", "2135748859854807213") },
      { title: "Rez 公开 Prompt + source", site: "X · @RezAIT00", href: x("RezAIT00", "2135423610030637074") },
    ],
  },
  {
    id: "unclebob-middle",
    who: "@unclebobmartin",
    tags: ["一手亲历"],
    title: "Uncle Bob 的 man-in-the-middle 做法：让 agent 重写旧系统，以零偏差为目标",
    take: "Uncle Bob Martin 说 man-in-the-middle 方法一直很好用。agent 收集交互并分析，先构建领域逻辑，用单元测试、变异测试、crap 和 dry 检查；再构建用例，用 AgNesse 做直接用例测试、变异测试和属性测试。偏差运行会回放捕获的交易，并与旧系统结果比较，分析并处理偏差，推断并补入缺失的交易，目标是零偏差。之后才做 UI。",
    why: "把“重写后和旧系统行为一致”变成可回放、可比较的检查，适合面对遗留系统迁移的人参考。",
    links: [{ title: "Uncle Bob 原帖", site: "X · @unclebobmartin", href: x("unclebobmartin", "2135748905090310270") }],
  },
];

export default function App() {
  return (
    <Page
      title="X 早报 · 2026-12-24"
      lang="zh-Hans"
      width="column"
      summary="过去 24 小时：Boris Cherny 讲他现在怎么用 Claude Code，Claude Code Projects 可以互相发消息；OpenAI 展示人与 GPT-Ada 协作的动画，Agents API beta 加入三个预置 agent。另有卡兹克的认知盲区 Prompt、Saccc 开源的 Blender 动画提示词，以及 Sam Altman 提议设立联邦 AI 机构。"
    >
      <TableOfContents items={toc} />
      <Section id="top" heading="今日要点">
        <BulletList
          items={[
            "Claude Code 创建者 Boris Cherny 用 12 条讲他现在的用法：95% 的工作在 Projects，全部放云端，全部用自动模式，并给 Claude 一个端到端检查自己工作的办法。",
            "Claude Code Projects 现在可以互相发消息：需要另一个 project 的信息时，让 Claude 去问并把答案带回来。面向 Pro、Max 和 Ultra。（补漏）",
            "OpenAI 展示人与 GPT-Ada 协作制作的动画，重点是物理模拟、音效匹配和美术在 3D 工具里的控制。",
            "OpenAI Agents API beta 加入三个可自定义的预置 agent：CI 诊断、代码审查、安全审查。（补漏）",
            "可直接复制的内容：卡兹克连续用了 20 天的认知盲区 Prompt，Saccc 开源的 Blender 动画提示词，以及 research-visuals skill 的安装命令。",
          ]}
        />
      </Section>
      <Section id="ai" heading="AI">{ai.map(card)}</Section>
      <Section id="tut" heading="教程与干货">{tut.map(card)}</Section>
      <Section id="prompts" heading="提示词与命令">{prompts.map(card)}</Section>
      <Section id="hot" heading="热点">{hot.map(card)}</Section>
      <Section id="save" heading="值得收藏">{save.map(card)}</Section>
      <Section
        id="outside"
        heading="圈外热帖"
        caption="作者不在你的关注里。互动数为抓取值，原样列出。这些帖子在 metrics.json 中没有更早的快照，无法计算增长速度，按发布时长与互动量判断。"
      >
        <Rows
          rows={[
            {
              title: "@AYi_AInotes：开源用 Astra + Meshy 7.5 做微信小游戏的教程和全套 Prompt",
              detail: "作者称这是今年 AI 圈最被低估的个人方向之一，即纯广告变现的微信小游戏，并说官方披露 300+ 款季流水破 1000 万；帖中称个人免版号可直接上线，满 500 访客即可开通流量主拿腾讯分成。内容是 0 建模基础用 Astra + Meshy 7.5 做 3D 游戏的教程和 Prompt。收入数字是作者转述。入选原因：被你关注的 @Lonely__MH 引用、@Saccc_c 转发，收藏较高。互动（2026-12-24 06:46 上海时间抓取，发布于 2026-12-23 11:44 上海时间）：点赞 800，收藏 1277，转发 122，引用 45，回复 104，浏览 190554。",
              meta: "https://x.com/AYi_AInotes/status/2135582193573679614",
            },
            {
              title: "@WeiminWu1199089：开源覆盖生命科学各层级的 JEPA 方案",
              detail: "作者称完整的开源 JEPA 方案已经放出，覆盖 DNA、RNA、Protein、Cell、Tissue，并附各部分的 GitHub 仓库和博客链接，技术报告稍后发布。入选原因：被你关注的 @ylecun 转发，收藏相对较高。互动（2026-12-24 06:46 上海时间抓取，发布于 2026-12-23 23:01 上海时间）：点赞 761，收藏 652，转发 104，引用 15，回复 17，浏览 43263。",
              meta: "https://x.com/WeiminWu1199089/status/2135752553346248928",
            },
          ]}
        />
        <LinkCards
          links={[
            { title: "AYi_AInotes：微信小游戏教程", site: "X · @AYi_AInotes", href: "https://x.com/AYi_AInotes/status/2135582193573679614" },
            { title: "WeiminWu1199089：生命科学 JEPA", site: "X · @WeiminWu1199089", href: "https://x.com/WeiminWu1199089/status/2135752553346248928" },
          ]}
        />
      </Section>
      <Section id="rec" heading="推荐关注">
        <Text>@RezAIT00　https://x.com/RezAIT00</Text>
        <Text>由 @Dimillian 两次引用带出。Rez 持续发布用文本模型在 Blender 里做动画和场景的作品，并多次在后续帖里公开 Prompt 和源文件，例如 photorealistic POV 视频（https://x.com/RezAIT00/status/2135379666839933154）和对应的 Prompt + source（https://x.com/RezAIT00/status/2135423610030637074）。Dimillian 认为这套流程人能读懂，并能驱动小型 agent 群复现项目。仅作建议，是否关注由你决定。</Text>
      </Section>
      <Section id="todo" heading="今日可动手">
        <BulletList
          items={[
            "读 Boris Cherny 的 12 条用法，挑“verify skill”和“docs/SECURITY.md 威胁模型”两条，对照你自己的仓库：https://x.com/bcherny/status/2135821781680509089",
            "把卡兹克的 Prompt 发给开启了记忆功能的 ChatGPT，看它明天早上给出的文章：https://x.com/Khazix0918/status/2135563881527583200",
            "安装 research-visuals，配合 deep-research 试一次：npx skills add google-gemini/demolab --skill research-visuals　https://x.com/_philschmid/status/2135721026877309253",
          ]}
        />
      </Section>
      <Section id="end" heading="小结">
        <Text>今天最值得读的是 Boris Cherny 的用法线程：重心从本地多标签页转向云端 Projects，核心仍是让 Claude 能自己验证结果。</Text>
        <Text>Claude Code 这边还有 Projects 互相发消息的更新；OpenAI 则把 GPT-Ada 从游戏展示推进到动画制作，并给 Agents API 加上代码审查类预置 agent。</Text>
        <Text>方法和提示词不少：dotey 谈 SDD 的三条要点、aimikoda 的视频修复流程、卡兹克和 Saccc 的提示词，都可以直接拿来试。</Text>
        <Text>讨论侧，Sam Altman 提议设立联邦 AI 机构，Mollick 解读 METR 报告时提醒同时看到事故少和检测难。</Text>
        <Text>推荐关注一位：@RezAIT00，由 Dimillian 带出。</Text>
      </Section>
    </Page>
  );
}
