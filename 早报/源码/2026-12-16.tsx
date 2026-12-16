import { Page, Section, Text, CodeBlock, BulletList, Image, Status, LinkCards, Rows, Quote, Fragment, TableOfContents } from "grok/canvas";

type Tag = "官方" | "一手亲历" | "转述" | "自报" | "传闻";
type L = { title: string; site?: string; href: string };
type Item = { id: string; who: string; tags: Tag[]; bulou?: boolean; title: string; take: string; why: string; bg?: string; links: L[]; img?: { src: string; alt: string; ratio: string; caption?: string }[]; code?: { text: string; note: string }[]; voices?: { side: string; quote: string; cite: string }[] };

const x = (h: string, id: string) => "https://x.com/" + h + "/status/" + id;
const tone = (t: Tag): "success" | "accent" | "neutral" | "warning" => (t === "官方" ? "success" : t === "一手亲历" ? "accent" : t === "传闻" ? "warning" : "neutral");

function card(it: Item) {
  return (
    <Section key={it.id} id={it.id} heading={it.title}>
      <Text>{it.who}</Text>
      <Text>
        {it.tags.map((t) => (<Status key={t} tone={tone(t)}>{t}</Status>))}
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
      {(it.voices || []).map((v, i) => (
        <Quote key={i} cite={v.cite}>{v.side + "：" + v.quote}</Quote>
      ))}
      {(it.img || []).map((m) => (<Image key={m.src} src={m.src} alt={m.alt} ratio={m.ratio} caption={m.caption} />))}
      <LinkCards links={it.links} />
    </Section>
  );
}


const ai: Item[] = [
  {
    id: "gpt6-cyber", who: "@OpenAI", tags: ["官方"],
    title: "OpenAI：GPT-6 Cyber 在高负载的 NGINX 测试服务器上稳定拿到代码执行，靠的是运行中调整利用方式",
    take: "OpenAI 称，GPT-6 Cyber 在高负载下的 NGINX 测试服务器上稳定实现了代码执行，它在运行过程中不断调整利用方式；原来的脚本在同样条件下失败了。OpenAI 把这种新技术称为 dynamic weird machine programming（动态奇异机器编程）：模型一边评估运行中目标的状态，一边为这个在线目标定制利用方式，攻击者可能不再需要写出一个能适配所有配置的利用程序。OpenAI 用一个粗略公式估算影响：利用成功率 × 暴露的系统数量 × 这些系统的重要性。如果 AI 让利用方式调整得更快，攻击者可能更快触及更多系统；防守方也可以用同样的能力测试哪些系统暴露在外，并排定修复优先级。",
    why: "这是关于 AI 辅助漏洞利用能力的官方披露，直接关系到补丁优先级和暴露面评估；适合关注信息安全的人读原文。",
    bg: "NGINX：广泛使用的开源 Web 服务器和反向代理。代码执行（code execution）：攻击者能在目标服务器上运行自己的代码，通常意味着服务器已被攻破。",
    links: [
      { title: "原帖", site: "X · @OpenAI", href: x("OpenAI", "2132963443158511930") },
    ],
    img: [{ src: "asset:openai-gpt6-cyber.jpg", alt: "OpenAI GPT-6 Cyber 帖子配图", ratio: "1200/787", caption: "@OpenAI 帖子配图" }],
  },
  {
    id: "decision-models", who: "@OfficialLoganK · @_philschmid · @NVIDIAAI", tags: ["官方"],
    title: "决策模型同一天两边更新：Google 推出 Gemini Decision 2，NVIDIA 开源 Nemotron 3.5 Decision",
    take: "Logan Kilpatrick 发布 Gemini Decision 2，称它是 Google 新的 SOTA 决策模型，原生支持图片、音频、视频、PDF 和文本；每 100 万输入 token 0.10 美元，输出 token 0 美元，有免费层；端到端延迟 120-170 ms，上下文窗口 256K。他补充，自上个月首次发布 Decision 以来，API 已处理超过 300 亿次决策。_philschmid 补充：AA Decision Index 得分 79，比 Decision 1 高 +13；已在 Google AI Studio、Gemini API 上线，也在 Google Cloud 的 Gemini for business（原 Vertex）上线。NVIDIA 则发布开源 8B 模型 Nemotron 3.5 Decision，用于 agent 内部的决策：路由请求、检查动作、给工单排优先级，一次前向就给出所提供选项的概率。线程举例：给它一张支持工单，问「Is this urgent?」（这紧急吗？），并提供「yes」「no」两个选项，它不生成文本，直接返回每个选项的概率；同样的方式可用于选工具或判断检索到的段落是否相关。权重已放到 Hugging Face，可用 NeMo AutoModel 和 PyTorch 的开放后训练配方调优。",
    why: "「决策模型」不写长文，只对给定选项打概率，适合 agent 里大量、低延迟的判断步骤。一个闭源、一个开源，同日出现，值得对比。",
    bg: "决策模型（decision model）：输入内容和候选选项，输出每个选项的概率，用于分类、路由、校验，而不是生成文本。SOTA：当前最佳水平。",
    links: [
      { title: "Logan：Gemini Decision 2", site: "X · @OfficialLoganK", href: x("OfficialLoganK", "2132955991616741488") },
      { title: "Logan：300 亿次决策", site: "X · @OfficialLoganK", href: x("OfficialLoganK", "2132956441120309701") },
      { title: "_philschmid：上线范围与分数", site: "X · @_philschmid", href: x("_philschmid", "2132956254595322110") },
      { title: "NVIDIA：Nemotron 3.5 Decision 线程", site: "X · @NVIDIAAI", href: x("NVIDIAAI", "2132869189526512018") },
      { title: "权重", site: "Hugging Face", href: "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-NVFP4" },
    ],
    img: [
      { src: "asset:gemini-decision2.png", alt: "Gemini Decision 2 发布配图", ratio: "1199/675", caption: "@OfficialLoganK 发布配图" },
      { src: "asset:nemotron-decision-thumb.jpg", alt: "Nemotron 3.5 Decision 发布视频封面", ratio: "737/1200", caption: "@NVIDIAAI 发布视频封面" },
    ],
  },
  {
    id: "lyria4", who: "@GoogleDeepMind · @demishassabis · @dotey", tags: ["官方", "转述"],
    title: "Google DeepMind 发布音乐模型 Lyria 4：可用自己的录音起稿，生成后只改一段",
    take: "Google DeepMind 发布 Lyria 4，称它是面向创作者和音乐人的最新音乐模型：能用你自己的录音规划一首歌，因此可以重做某一段、换曲风或改分轨，而不用从头再来。线程列出的新功能：先规划再演奏，为最长 5 分钟的曲子列出速度、风格和歌词大纲；音频参考，可在片段上叠加层次，或把哼唱的旋律变成乐器；定向编辑，替换段落或切换曲风而不重新生成整首歌；跨语言翻译，换语言但保留原有音色和感觉。每个输出都带有察觉不到的 SynthID 水印。已在 Flow Music、Google AI Studio 里的 Gemini API 推出，Gemini App 中面向 Google AI Ultra 订阅者提供预览。Demis Hassabis 补充：更丰富的 48kHz 音轨，最长 5 分钟，人声更有表现力。宝玉整理：API 每次请求 0.1 美元，不管歌多长，每改一次也算一次；API 目前只收纯器乐录音，检测到唱歌、说话或哼唱会直接拒绝；歌词翻译官方列出的语言没有中文；Lyria 4 不能看图配乐，上一代 Lyria 3.5 可以。",
    why: "音乐生成从「一次生成」走向「分段可改」，对做视频配乐的人有用；API 的计费和输入限制要先看清楚。",
    bg: "SynthID：Google DeepMind 的 AI 生成内容水印技术。分轨（stem）：把一首歌拆成鼓、人声、乐器等单独音轨。",
    links: [
      { title: "Google DeepMind 发布", site: "X · @GoogleDeepMind", href: x("GoogleDeepMind", "2132898781733761348") },
      { title: "功能线程", site: "X · @GoogleDeepMind", href: x("GoogleDeepMind", "2132898784363618376") },
      { title: "Demis 的介绍", site: "X · @demishassabis", href: x("demishassabis", "2132914804335772129") },
      { title: "宝玉整理", site: "X · @dotey", href: x("dotey", "2132966147548983793") },
      { title: "官方博客", site: "blog.google", href: "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/" },
    ],
    img: [{ src: "asset:lyria4-thumb.jpg", alt: "Lyria 4 发布视频封面", ratio: "1200/675", caption: "@GoogleDeepMind 发布视频封面" }],
  },
  {
    id: "anthropic-agents-research", who: "@AnthropicAI · @emollick", tags: ["官方", "转述"],
    title: "Anthropic Institute：自 2025 年底以来，Anthropic 内部 AI agent 的工作时长增长约 500 倍",
    take: "Anthropic 发布 Anthropic Institute 的新报告，讲 agent 团队如何改变 Anthropic 内部的研究方式。自 2025 年底以来，Anthropic 内部 AI agent 的工作时长增长了 around 500-fold（约 500 倍）；中位数研究员同时与最多 10 个 agent 协作；38% 的 agent 在 100 个或更多的团队中工作。99% 的公开内部消息现在是写给 agent 或由 agent 写出的；通过增加同时处理一个任务的 agent 数量，常常能在困难的研究任务上取得进展。报告还首次展示 agent 团队可能如何以类似方式改变科学发现，以及这类团队带来的安全与安保问题。emollick 转述报告中的图表：过去要一个月的工作现在一个下午就能完成，并说并非所有任务都已如此，但很快会有更多任务变成这样。",
    why: "一线实验室公开自己内部 agent 协作的规模数据，可作为判断多 agent 工作方式走向的参考。",
    links: [
      { title: "Anthropic 原帖", site: "X · @AnthropicAI", href: x("AnthropicAI", "2132907661876142081") },
      { title: "emollick 的图表解读", site: "X · @emollick", href: x("emollick", "2132866483365835141") },
    ],
    img: [{ src: "asset:emollick-anthropic-chart.jpg", alt: "emollick 引用的 Anthropic 报告图表", ratio: "1200/685", caption: "@emollick 帖子中的报告图表" }],
  },
  {
    id: "openai-security", who: "@AnthropicAI · @OpenAI", tags: ["官方"],
    title: "安全相关：Anthropic、OpenAI、Meta 联合披露一起招募行动；OpenAI 谈人类理解的边界",
    take: "Anthropic 称，Anthropic、OpenAI 和 Meta 已打击与一起欺骗性招募外国公民支持俄罗斯对乌克兰战争的行动相关的活动，三家一起说明这次行动如何使用各自的服务。OpenAI 发布关于「人类理解」的思考：保持人类理解对于让人掌控技术至关重要；文中包括让模型的工作更易理解和评估、维持人类问责、让研究处于人类指导之下的步骤，也提出如何衡量理解上的差距、这些差距何时需要放慢或暂停开发等仍待解决的问题。",
    why: "两家实验室同一天谈 AI 服务被滥用和人类监督，和信息安全、AI 治理相关。",
    links: [
      { title: "Anthropic：联合披露", site: "X · @AnthropicAI", href: x("AnthropicAI", "2132933588140392879") },
      { title: "OpenAI：人类理解", site: "X · @OpenAI", href: x("OpenAI", "2132612939320553826") },
    ],
  },
  {
    id: "product-updates", who: "@ChatGPT · @claudeai · @Lonely__MH", tags: ["官方", "自报"],
    title: "产品小更新：ChatGPT dot 邮箱开放给 Plus；Claude 的 Salesforce 集成正式可用；Antigravity v2.40.1 修复硬盘 I/O 问题",
    take: "ChatGPT：Plus 用户可以给自己的 dot 申请专属邮箱；Plus、Pro 和 Business 用户现在可以让 dot 代为给别人发邮件。dot 也能接收别人的邮件，但只会在你许可或按你事先的指示时行动或回复；dot 总会自我介绍，除非你另有要求，默认把你放在抄送里。Claude：Salesforce in Claude 正式可用，在 Sales 之外新增 Marketing、Revenue Cloud 和 B2B Commerce 技能，面向 Team 和 Enterprise 套餐；Claude Science 的访问正在并入 Claude，独立应用的访问明天起对 Pro、Max、Ultra 和 Team 套餐结束（Enterprise 为 1 月 8 日），项目、对话、文件和项目记忆随时可以迁入。Lonely 称 Google Antigravity 更新了 v2.40.1，紧急修复了后台狂吃硬盘 I/O、疯狂重写日志的问题（这是他的说法，帖中未附官方说明）。",
    why: "agent 代发邮件涉及权限和抄送默认值；用 Antigravity 的话，硬盘 I/O 问题值得确认是否已升级。",
    bg: "dot：ChatGPT 里的个人 agent。I/O：磁盘读写。",
    links: [
      { title: "ChatGPT：dot 邮箱", site: "X · @ChatGPT", href: x("ChatGPT", "2132955232338424057") },
      { title: "ChatGPT：用途示例", site: "X · @ChatGPT", href: x("ChatGPT", "2132955234834272260") },
      { title: "Claude：Salesforce 正式可用", site: "X · @claudeai", href: x("claudeai", "2132962348159676551") },
      { title: "Claude：Claude Science 并入", site: "X · @claudeai", href: x("claudeai", "2132915468659052919") },
      { title: "Lonely：Antigravity v2.40.1", site: "X · @Lonely__MH", href: x("Lonely__MH", "2132638863810261275") },
    ],
    img: [{ src: "asset:lonely-antigravity.jpg", alt: "Lonely 关于 Antigravity v2.40.1 的配图", ratio: "1200/609", caption: "@Lonely__MH 配图" }],
  },
  {
    id: "sakana-code", who: "@SakanaAILabs", tags: ["官方"], bulou: true,
    title: "补漏：Sakana AI 发布开源编程 agent Sakana Code 和编排模型 Fugu Max v2",
    take: "Sakana AI 官方账号（日文帖）发布：开源（Apache 2.0）的编程 agent「Sakana Code」，以及主打成本效率的最新编排模型「Fugu Max v2」。Sakana Code 提供 macOS 桌面应用和面向 macOS、Linux 的 CLI：根据提示词分析代码或文件并提出改动，在你批准后执行命令；除编程外，还能从资料、电子表格和单独选定的 Google Drive 文件（无需授予整个云盘的权限）生成带出处的报告和图表；核心引擎和 CLI 在 GitHub 以 Apache 2.0 公开。Fugu Max v2 是默认搭载的模型，也通过 API 提供：把多种开源、闭源和自有模型组合起来，把请求分配给合适的模型，出现故障时即使在回复中途也会自动切换到别的模型。官方称它在 Terminal-Bench 4.0、DeepSWE、SWE-Atlas-QnA 等测试上取得了超过 GPT-6.2 Astra、Gemini 4 Neon、Claude Fable 5.2 的分数，成本最多低一个数量级。你关注的账号和 AI 列表里没有出现这条消息，由关键词搜索补上。",
    why: "又一个开源编程 agent，可作为 Claude Code、Codex 之外的对照。",
    bg: "编排模型（orchestration model）：负责把任务拆分并调度给其他模型或工具的模型。",
    links: [
      { title: "Sakana AI 官方发布（日文）", site: "X · @SakanaAILabs", href: "https://x.com/SakanaAILabs/status/2132653434994331760" },
      { title: "Sakana AI 英文发布", site: "X · @SakanaAILabs", href: "https://x.com/SakanaAILabs/status/2132652765755359386" },
      { title: "Sakana Code", site: "sakana.ai", href: "https://sakana.ai/code/" },
    ],
    img: [{ src: "asset:sakana-code.jpg", alt: "Sakana Code 发布配图", ratio: "1200/630", caption: "@SakanaAILabs 发布配图" }],
  },
];

const tut: Item[] = [
  {
    id: "dotey-perf", who: "@dotey", tags: ["一手亲历"],
    title: "宝玉修性能 Bug 的四步：先复现，再找根因，自己验证，最后补测试防止复发",
    take: "有朋友反馈 Open Artifacts 的 Design ArtBoard 一多就很卡，但不方便把文件发给宝玉。宝玉说可以「PUA 模型」让它自己删掉一半代码，也许就搞定了；他的做法是第一步先让模型重现问题：按朋友所说的规模，大约 10 页、每页大约 45 个 Artboard，创建测试项目。模型回报：已复现，无扩展的 Chrome 里，5% 缩放时每生成一张预览，主线程就会连续阻塞约 400 毫秒，45 张全部显示约需 22 秒。第二步分析根因并给方案，根因是一次性加载内容太多；GPT 6.3 Astra 给了两个方案：CSS 预览方案（推荐），把画板变成轻量图片；分批加载画板，最多保留 20 个活动预览。宝玉问为什么不两个都做，最终两者结合：从导航到全部 45 块显示用了 4.08 秒。第三步让它打开项目，他自己在浏览器里测试，感觉已经不卡顿。第四步举一反三：看看其他 Artifact 类型有没有类似问题；为避免再犯，添加 e2e 测试覆盖。同一天他还讲了给评论加批注功能的做法：和 Fable 一起写技术方案，让 Fable 指挥 Opus 实施、Fable 负责验收，过程中让它提供截图，随时调整，最后手工测试。",
    why: "一套可以直接照搬的排错流程：没有用户文件也能按描述造测试数据复现，用测量数据而不是感觉判断修好没有。",
    bg: "Artboard（画板）：设计工具里的一块画布。e2e 测试：端到端测试，模拟真实用户操作整个流程。",
    links: [
      { title: "宝玉：性能 Bug", site: "X · @dotey", href: x("dotey", "2132709062257025529") },
      { title: "宝玉：评论批注功能的做法", site: "X · @dotey", href: x("dotey", "2132702740862148776") },
    ],
    img: [{ src: "asset:dotey-perf-bug.jpg", alt: "宝玉性能 Bug 帖子配图", ratio: "1200/1063", caption: "@dotey 配图" }],
  },
  {
    id: "addy-claude-code", who: "@addyosmani（由 @miles_mazy 引用）", tags: ["一手亲历"],
    title: "Addy Osmani：我如何用 Claude Code 做应用，核心是给 Claude 一种自我验证的办法",
    take: "Anthropic 的 Claude Code 团队成员 Addy Osmani 发长文，以他用 Claude Code 做的圣诞滑雪游戏 Shred The Halls 为例，给出 10 条建议。摘要：要有野心，挑一个你觉得对 Claude 来说太大的任务，把整件事都交给它；然后给 Claude 一种验证自己工作的办法，比如让它运行应用并试用；Claude 卡住时，问它缺了什么并补上，下次它就能在没有你的情况下走得更远。他特别强调：如果只记一条，就记「把应用做成 Claude 能用的样子」。这个游戏有固定随机种子、可单步推进的时钟和自动驾驶，Claude 可以把任意角色放到山上任意位置、在任意一帧暂停；它还能在不渲染画面的情况下游玩，10 秒内完成 36 次下山，约等于一小时的滑雪，并发现四个角色中有两个只要一直按上方向键就能赢得比赛。他建议为启动应用建一个名为 verify 的 skill，放在 .claude/skills/ 下；并提醒不要让 Claude 改动测试本身。miles_mazy 推荐这篇时说：别被标题骗了，这不是做 APP 的教程，讲的是设置 loop 之后怎么自行验证、子 agent 之间怎么互相纠偏。",
    why: "对用 Claude Code、Codex 写代码的人都适用：让 agent 能自己跑、自己测，才能减少人工来回。",
    bg: "验证循环（verification loop）：让模型运行或测试自己的产出，再根据结果修正。git worktree：同一仓库的多个独立工作目录。",
    links: [
      { title: "Addy 的长文", site: "X · @addyosmani", href: x("addyosmani", "2132737146096353512") },
      { title: "miles_mazy 的推荐", site: "X · @miles_mazy", href: x("miles_mazy", "2132746729594212854") },
    ],
  },
  {
    id: "lonely-orca", who: "@Lonely__MH", tags: ["一手亲历"],
    title: "Lonely：多 Bot 并发的 3 条省额度经验",
    take: "Lonely 说自从用上 Orca 这种 ADE 之后，额度根本不够用，Token 如流水，于是总结 3 条避坑经验。1. 模型按需混搭：复杂架构和核心代码交给 Claude；读全库代码、啃长文档这种吃上下文的活全丢给 Gemini；写单测、改样式、跑脚本交给 Codex 或免费额度模型，别拿高配模型干杂活。2. 独立上下文隔离：一个 Bot 只盯一个模块，别在一个长对话里反复改需求，上下文一膨胀 Token 消耗直接翻倍。3. 善用本地文件挂载：直接让 Bot 索引本地目录，少往对话框里硬贴大段代码，既准又省额度。",
    why: "同时开多个 agent 时，额度和上下文膨胀是常见问题，这三条都能直接试。",
    bg: "ADE：agent 开发环境，用来同时调度多个编程 agent 的工作台。",
    links: [
      { title: "原帖", site: "X · @Lonely__MH", href: x("Lonely__MH", "2132702711493910741") },
    ],
  },
  {
    id: "dimillian-reference", who: "@Dimillian", tags: ["一手亲历"],
    title: "Dimillian：让 GPT-6.3 Astra 看参考视频，学习行走、奔跑、跳跃和游泳动画",
    take: "Dimillian 说他让 GPT-6.3 Astra 借助视频理解能力，拿任意参考去研究行走、奔跑、跳跃和游泳动画，「It delivered.」（它做到了。）它还研究了水下摄影，用来实现正确的水下着色器。另一条里他说，如果你不是领域专家，大多数时候最简单的做法，是问模型「what tech should we implement to make it even better」（我们该实现什么技术让它更好）。",
    why: "把参考视频当作动画和渲染的「教材」，是视频理解能力的一种实用用法。",
    links: [
      { title: "参考视频学动画", site: "X · @Dimillian", href: x("Dimillian", "2132850781275505054") },
      { title: "问模型该用什么技术", site: "X · @Dimillian", href: x("Dimillian", "2132721194067435730") },
    ],
    img: [{ src: "asset:dimillian-study-anim-thumb.jpg", alt: "Dimillian 动画演示视频封面", ratio: "1200/660", caption: "@Dimillian 视频封面" }],
  },
  {
    id: "lonely-duo-skill", who: "@Lonely__MH", tags: ["自报"],
    title: "Lonely：适配 iPhone Duo 时，一条命令导出苹果官方 AI Skill",
    take: "Lonely 说适配 iPhone Duo 时发现苹果连官方 AI Skill 都准备好了：一条 xcrun agent skills export，直接导出五个专项适配模块，AI 接管动态尺寸改造。帖中附了苹果开发者页面链接。",
    why: "平台方开始直接提供给编程 agent 用的官方 skill，值得留意这种分发方式。",
    code: [{ text: "xcrun agent skills export", note: "Lonely 帖中给出的命令：导出苹果为 iPhone Duo 适配准备的五个专项模块。" }],
    links: [
      { title: "原帖", site: "X · @Lonely__MH", href: x("Lonely__MH", "2132763532651556912") },
      { title: "苹果开发者：准备 iPhone Duo", site: "developer.apple.com", href: "https://developer.apple.com/cn/iphone-duo/prepare/" },
    ],
    img: [{ src: "asset:lonely-iphone-duo-skill.jpg", alt: "Lonely 关于 iPhone Duo 官方 Skill 的配图", ratio: "1200/1079", caption: "@Lonely__MH 配图" }],
  },
  {
    id: "eianlu-mecha", who: "@EianLu", tags: ["一手亲历"],
    title: "EianLu：机甲风卡点混剪视频的完整流程，八成质感来自图片",
    take: "EianLu 拆解抖音上常见的机甲风视频做法。1. 这种视频属于音乐卡点混剪，80% 的质感来自生成的图片；他用 MJ 出图，发抖音时把图片比例改成 9:16。提示词开头和结尾两句固定不改，中间补人物、机甲、场景和光的描写。2. 图片做好后用图生视频变成视频，他推荐 Seedance 2.5。3. 视频提示词重点写运镜和风，并给出几句运镜写法。最后做卡点剪辑，每次切镜头都落在音乐鼓点上，这一步可以直接交给 AI。",
    why: "一条从出图到剪辑的完整流水线，附可复用的提示词写法。",
    code: [
      { text: "开头：日系游戏过场动画CG画面，半写实3D角色建模，竖构图。\n结尾：发丝和皮肤的细节锐利清晰，CG渲染质感，不是真人照片。", note: "出图提示词的固定开头和结尾，作者说一个字都别改。" },
      { text: "镜头贴着地面向前冲，从她身边擦过，同时向上仰\n镜头顺时针旋转约 15 度，同时向前推近她的眼睛\n镜头逆时针旋转约 15 度，同时向后拉远\n镜头快速推近她的脸，前快后慢", note: "图生视频提示词里的运镜写法示例。" },
    ],
    links: [
      { title: "原帖", site: "X · @EianLu", href: x("EianLu", "2132815440275747089") },
    ],
    img: [{ src: "asset:eianlu-mecha-thumb.jpg", alt: "EianLu 机甲风视频封面", ratio: "1199/514", caption: "@EianLu 视频封面" }],
  },
];

const prompts: Item[] = [
  {
    id: "lonely-muse", who: "@Lonely__MH", tags: ["一手亲历"],
    title: "Lonely：让 AI 数字人更像真人的 5 条提示词配方",
    take: "Lonely 说折腾两周后整理了 muse 的真人感提示词配方：皮肤写瑕疵，光影写反射，眼神写弧线，相机加瑕疵，声音用真录。总结一句：「真人感不是把人做完美，是把不完美做对」。",
    why: "针对 AI 视频和数字人「一眼假」的问题，五条都能直接写进提示词。",
    code: [{ text: "1. 皮肤写瑕疵：毛孔、鼻头油光、雀斑、碎发贴脸。写“白皙细腻”必假，瑕疵才是真人感\n2. 光影写反射：浅景深虚化 + 单一侧光，光写成鼻尖高光、发丝透光、眼神光，光太均匀必假\n3. 眼神写弧线：垂眼 → 抬眼聚焦 → 眨眼变柔 → 极淡笑意。眼球先动眼皮慢半拍，不露齿大笑\n4. 相机加瑕疵：对焦呼吸、轻微失焦、动态拖影、手持晃动。画面太干净太锐就是 CG 感\n5. 声音用真录：别用 AI 合成环境音，一听就假，直接垫真实底噪录音或淡淡 BGM", note: "中文原文，按皮肤、光影、眼神、相机、声音五个方面写「不完美」。" }],
    links: [
      { title: "原帖", site: "X · @Lonely__MH", href: x("Lonely__MH", "2132839493111844867") },
    ],
    img: [{ src: "asset:lonely-muse-realism-thumb.jpg", alt: "Lonely 真人感视频封面", ratio: "677/1200", caption: "@Lonely__MH 视频封面" }],
  },
  {
    id: "eianlu-year", who: "@EianLu", tags: ["一手亲历"],
    title: "EianLu：让你最常用的 Agent 做一份「2026 年度报告」的提示词",
    take: "EianLu 建议把这段提示词发给你用得最多的 Agent，让它针对这一年你们的所有对话和协作做全面总结。提示词要求把这一年当成一部电影，分七场：制片数据、我的台词本、你的台词本、年度颁奖、原话精选、合作者评语、下一部的开工单；并规定只用真实数据和事、不写隐私、最后做成网页或长图。",
    why: "年底适合跑一次，看看 agent 记录里关于你的工作方式和习惯。",
    code: [{ text: "把我们今年所有的聊天记录、你记得的关于我的一切、你能看到的文件，都翻一遍，给我做一份「2026 年度报告」：把我这一年当成一部电影，我是导演，你是一起干活的人。\n\n先说清楚你能看到哪段时间的记录。\n\n一共七场：\n1. 制片数据：用真数字说我今年干了多少事（做成了几件、聊了多少条、最忙的是哪天、连续多少天、几点最活跃）。\n2. 我的台词本：我最常说的 5 个词或口头禅，带次数，然后总结一下在你眼中我是一个什么样子的人。\n3. 你的台词本：你说了多少次「你说得对」、认了多少次错、被我打断多少次。\n4. 年度颁奖：8 个奖项，得主必须是真事，每个配一句颁奖词。\n5. 原话精选：我说过的 8 句最有个性的话，或者你觉得最能代表我的话，一字不改，带日期。\n6. 合作者评语：给我起一个外号，说我 3 个优点、3 个缺点、3个你觉得我应该掌握但是目前我还没有掌握的点，要像朋友一样说真话，不拍马屁。\n7. 下一部的开工单：给我 5 条明年的建议，每条都要写出依据（今年的哪个数字或哪件事），还有具体怎么做\n\n规矩：\n- 只用真实的数据和事，不要编造，数据不准就写「约」。\n- 不写收入、账号、密码、地址这类隐私。\n- 短句、大白话，读起来要有趣。\n- 最后做成一个好看方便阅读的网页或长图。", note: "中文原文。先让 agent 说明能看到哪段时间的记录，再用七个部分回顾一年。" }],
    links: [
      { title: "原帖", site: "X · @EianLu", href: x("EianLu", "2132702192356266434") },
    ],
  },
  {
    id: "emil-skills", who: "@emilkowalski", tags: ["一手亲历"],
    title: "emilkowalski 分享课程专属 skills：上线前检查、作品视频、阴影、交互细节、排版、产品思考",
    take: "emilkowalski 分享了他课程专属的几个 skills，希望启发大家做自己的：/prep-for-prod 为上线准备应用或分支，涉及性能、无障碍、触屏设备、空状态、OG 图片等；/package-my-work 把做好的 UI 变成合适比例和分辨率的视频；/surfaces 添加合适深度的阴影；/interaction-details 处理好让界面令人记住的细节；/typography 按字体和字号设置合适的行高和字距；/product-thinking 围绕产品或功能想法对你提问，依据他欣赏的人提出的二十条原则，类似 /grill-me，但提问更有倾向。",
    why: "一组面向界面质量的 skill 名称和用途，可以参考着给自己的 agent 写同类 skill。",
    bg: "skill：给编程 agent 用的一组说明文件，按需调用，用来固定某类任务的做法。",
    links: [
      { title: "原帖", site: "X · @emilkowalski", href: x("emilkowalski", "2132807054905495966") },
    ],
  },
];

const hot: Item[] = [
  {
    id: "skydive-followup", who: "@ChatGPT · @xiaohuiyuan · @dotey · @ameliax111 · @op7418 · @thsottiaux", tags: ["官方", "一手亲历"],
    title: "Skydive 发布后的一天：官方给出速度倍数，实测者说好用但贵，也有人嫌它还在抢鼠标",
    take: "ChatGPT 宣布 Skydive 已在 macOS 版 ChatGPT 桌面应用中，向 EEA、英国和瑞士以外的所有 Pro 用户，以及全球所有 Business Premium 用户开放；有 Skydive 权限的用户都能用 Default 模型速度，ChatGPT Pro 500 用户还能用更快但更贵的 Fastest。官方称，与 ChatGPT 电脑操作相比，Skydive 的响应时间在 Default 档快 17×，在 Fastest 档快 26×。Tibo 发帖「Skydive + GPT-6.3 Astra in persistent mode」（Skydive 加 GPT-6.3 Astra 持续模式），回复 952。晓辉博士体验 1 小时后说超出预期：安排行程订票、给 GitHub 官方发求助邮件、下载并体验 Blender、推进视频修改剪辑、记录待办排日程；需要填验证码时，它坚持要他自己填。他的 100 美金账号只能用 5 个小时。后来的实测视频里他说，中间有很顺的时候，也有卡住不动的时候，「感觉还需要特定场景才有独特价值，不然太贵了」。ameliax111 让 Skydive 帮她打了一把王者荣耀并赢了，但这条帖子也是 Skydive 帮她发的；她还提到一个实际问题：Skydive 还是跟人抢鼠标和键盘，一旦你在用，AI 就会停下来等你做完。歸藏让 Skydive 帮他玩游戏，「有点抽象，给我整的血压高了」。",
    why: "Skydive 是昨天的头条，今天的实测补充了速度、额度和使用限制，能看出它适合什么场景。",
    voices: [
      { side: "宝玉", quote: "我不觉得 Skydive 是为了卷效率，目标更像是 AI 助理。", cite: "@dotey" },
      { side: "晓辉博士", quote: "感觉还需要特定场景才有独特价值，不然太贵了。", cite: "@xiaohuiyuan" },
    ],
    links: [
      { title: "ChatGPT：开放范围与速度", site: "X · @ChatGPT", href: x("ChatGPT", "2132636472658596060") },
      { title: "Tibo：persistent mode", site: "X · @thsottiaux", href: x("thsottiaux", "2132943121143239029") },
      { title: "晓辉博士：1 小时体验", site: "X · @xiaohuiyuan", href: x("xiaohuiyuan", "2132689288680845613") },
      { title: "晓辉博士：实测视频", site: "X · @xiaohuiyuan", href: x("xiaohuiyuan", "2132799766807355847") },
      { title: "宝玉的看法", site: "X · @dotey", href: x("dotey", "2132872613022044549") },
      { title: "ameliax111：王者荣耀", site: "X · @ameliax111", href: x("ameliax111", "2132744948785234236") },
      { title: "ameliax111：抢鼠标键盘", site: "X · @ameliax111", href: x("ameliax111", "2132791366522708098") },
      { title: "歸藏：玩游戏", site: "X · @op7418", href: x("op7418", "2132701294515425760") },
    ],
    img: [
      { src: "asset:chatgpt-skydive-speed-thumb.jpg", alt: "ChatGPT Skydive 视频封面", ratio: "1200/675", caption: "@ChatGPT 视频封面" },
      { src: "asset:xiaohui-skydive-thumb.jpg", alt: "晓辉博士 Skydive 实测视频封面", ratio: "675/1200", caption: "@xiaohuiyuan 实测视频封面" },
    ],
  },
  {
    id: "shredded", who: "@thijs（由 @dotey 引用）", tags: ["一手亲历", "转述"],
    title: "GPT 6.3 Astra 根据碎纸片的俯拍扫描，重建被碎纸机粉碎的文件",
    take: "thijs 称，6.3 astra 只凭碎纸片的一次俯拍扫描，就能重建被粉碎的文件。他用 cross cut（secure）碎纸机（交叉切割的安全碎纸机）粉碎了四份文件，20 分钟内被完美恢复；模型事先不知道文件内容，甚至不知道有几份。宝玉转述：「以后碎纸机也靠不住了」。这是作者自述的演示，帖中没有第三方复核。",
    why: "对数据安全有直接含义：物理销毁纸质文件的安全性，可能被视觉模型削弱。",
    links: [
      { title: "thijs 原帖", site: "X · @thijs", href: x("thijs", "2132926162313920640") },
      { title: "宝玉转述", site: "X · @dotey", href: x("dotey", "2132939876123525275") },
    ],
    img: [{ src: "asset:thijs-shredded-thumb.jpg", alt: "碎纸片重建演示视频封面", ratio: "1200/675", caption: "@thijs 视频封面" }],
  },
  {
    id: "starglade", who: "@dotey", tags: ["转述"],
    title: "宝玉转 GPT-6.3 Astra 做的类王者荣耀网页游戏，并追问「20 分钟能开发出来吗」",
    take: "宝玉转发一个由 GPT 6.3 Astra 开发、类似王者荣耀的网页游戏，附项目地址和在线试玩地址，并提出两个问题：这个游戏 20 分钟能开发出来吗？你愿意玩这游戏吗？原作者的介绍是「GPT-6.3 Astra + three.js + fal」，可在桌面和手机浏览器里玩的战斗竞技场游戏。另一位用户翻了 GitHub 仓库后回复宝玉：能玩，但说「开源」不太准，仓库里放的是打包好的网页文件，没有项目自己的许可证文件；宝玉回复「谢谢补充」。",
    why: "延续昨天「5 分钟搓出王者荣耀」的讨论：AI 做游戏的演示里，「开源」和开发时长的说法需要核对。",
    links: [
      { title: "宝玉的帖子", site: "X · @dotey", href: x("dotey", "2132683442626142254") },
      { title: "宝玉回复补充", site: "X · @dotey", href: x("dotey", "2132728127982031196") },
      { title: "项目仓库", site: "GitHub", href: "https://github.com/kevintngo/starglade-astra" },
    ],
  },
];

const save: Item[] = [
  {
    id: "khazix-astra", who: "@Khazix0918", tags: ["一手亲历"],
    title: "卡兹克长文：聊聊为何我如此喜欢 GPT-6.3 Astra",
    take: "卡兹克说这可能是他这近 4 年里最兴奋的一次，并靠作品拿下微博热搜第一。他认为这次最有意思的，除了 3D 渲染，是极强的视频推理能力；当 3D 空间理解、视频理解和 Coding 能力同时跨过可用的临界点，再配合长时间自主迭代，就解锁了过去无法投入实际创作的新能力。他也谈到 AI Slop：令人厌恶的地方之一，是把廉价的生产变成昂贵的公共注意力消耗；文化生产能力变得丰裕之后，稀缺性可能转移到文化的发现上。他说自己已经开始研究下一个地方：盛唐的长安。",
    why: "一篇从创作者角度讲模型新能力和内容生态的长文，适合收藏慢慢读。",
    bg: "AI Slop：指低质量、粗制滥造的 AI 生成内容。",
    links: [
      { title: "卡兹克长文", site: "X · @Khazix0918", href: x("Khazix0918", "2132687416939204944") },
    ],
  },
  {
    id: "feifei-open", who: "@drfeifei", tags: ["一手亲历"],
    title: "李飞飞长文：Could You Patent the Sun? 为什么 AI 必须保持开放科学",
    take: "李飞飞发长文，标题借用 1955 年 Jonas Salk 被问到脊髓灰质炎疫苗专利归谁时的回答「Could you patent the sun?」（你能给太阳申请专利吗？）。文章开头写道：「AI is too important to science to be owned by a few. An open ecosystem of models is how we share it.」（AI 对科学太重要，不能被少数人拥有。开放的模型生态是我们共享它的方式。）",
    why: "关于开源模型和开放科学的代表性观点，和开放权重之争相关。",
    links: [
      { title: "李飞飞长文", site: "X · @drfeifei", href: x("drfeifei", "2132898744165392806") },
    ],
  },
  {
    id: "emollick-expertise", who: "@emollick", tags: ["一手亲历"],
    title: "emollick：过去很重要的 AI 使用难题，随着新模型和新 harness 变得不那么重要了",
    take: "emollick 列出曾经很重要、如今随最新模型和 harness 而变得不那么重要的 AI 问题：管理上下文窗口、RAG、管理记忆、幻觉、知识截止、结构化输出等。他说：「Much of AI expertise was us compensating for weaker models.」（很多 AI 专业能力，其实是我们在弥补较弱的模型。）",
    why: "提醒重新审视自己的 AI 工作流：有些技巧可能已经不再必要。",
    bg: "harness：包在模型外面、负责调用工具、管理上下文和执行流程的程序框架。RAG：检索增强生成。",
    links: [
      { title: "原帖", site: "X · @emollick", href: x("emollick", "2132612411911979127") },
    ],
  },
];

const outRows = [
  { title: "@kunchenguid：开源 REAV skill，逆向参考视频并做出类似的视频", detail: "作者说他真的做成了：REAV skill（Reverse Engineer Any Video），下面是一条一次性提示词的结果：「/reav look at the apple iphone 18 pro launch video on youtube and make a similar one to announce yourself」（看 YouTube 上苹果 iPhone 18 Pro 的发布视频，做一个类似的来介绍你自己）。线程里说这个 skill 拆解了苹果视频、提取核心艺术选择，并用 Blender 创建 3D 场景、用图像和语音模型生成素材再组合起来；skill 已开源。入选原因：你关注的 @morluto 转发了它；收藏 1164 高于点赞 813。互动数（2026-12-16 06:49 北京时间，单独抓取）：点赞 813 · 收藏 1164 · 转发 52 · 引用 5 · 回复 36 · 浏览 31537。没有更早的快照，按发布约 5.9 小时后的互动判断。", href: "https://x.com/kunchenguid/status/2132881795163336759" },
  { title: "@SeanPinnock：发布 Talos Engine，一个为用 AI 做游戏而设计的 Rust 游戏引擎", detail: "作者发布 Talos Engine，称它是专为 vibe coding 游戏而用 Rust 构建的游戏引擎。他称在对比测试中，使用 Talos 的 AI agent 完成同样任务快 2–3×，所用 token 约为原来的一半到三分之一；引擎模拟是确定性的，可以在 CPU 上并行运行多个不渲染画面的游戏实例。入选原因：你关注的 @poteto 引用了它；收藏 5080，接近点赞数。互动数（2026-12-16 06:48 北京时间）：点赞 5811 · 收藏 5080 · 转发 275 · 引用 45 · 回复 291 · 浏览 241320。没有更早的快照，按发布约 5.5 小时后的互动判断。", href: "https://x.com/SeanPinnock/status/2132888284900606079" },
  { title: "@0xaneri：poteto 4.5 小时 agent 直播的 20 条经验", detail: "作者整理了 poteto 前一晚 4.5 小时直播中关于用 agent 构建的经验，共 20 条，包括给 agent 起名并分配职责、把工作交给专职 agent、让它复述你的话、不要什么都用 max mode、把 swarm 留给可并行的工作、一天结束时写交接说明等。入选原因：你关注的 @poteto 转发了它；收藏 2977 高于点赞 1981。互动数（2026-12-16 06:48 北京时间）：点赞 1981 · 收藏 2977 · 转发 97 · 引用 7 · 回复 42 · 浏览 87613。没有更早的快照，按发布约 4.9 小时后的互动判断。", href: "https://x.com/0xaneri/status/2132897573266772327" },
];

const recs = [
  { title: "@addyosmani", detail: "Anthropic Claude Code 团队成员，持续写 Claude Code 的工程化用法：长文「How I use Claude Code to build apps」讲如何让 Claude 自我验证（收藏 7183）；另一条讲 evals 和 hill climbing，以及用 /claude-api build-eval 等命令构建评测（收藏 689）。由你关注的 @miles_mazy 引用其长文带出。" },
  { title: "@kunchenguid", detail: "Infinitary 的作者，分享 agent 工程实践：开源了 REAV skill（Reverse Engineer Any Video），用一条提示词拆解参考视频的艺术选择并做出类似视频（收藏 1164）；另一条视频讲他近几个月变化很大的 agentic engineering 工作方式（收藏 1983）。由你关注的 @morluto 转发其 REAV 帖带出。" },
];

const toc = [
  { label: "今日要点", id: "top" }, { label: "AI", id: "ai" }, { label: "教程与干货", id: "tut" }, { label: "提示词与命令", id: "prompts" },
  { label: "热点", id: "hot" }, { label: "值得收藏", id: "save" }, { label: "圈外热帖", id: "outside" }, { label: "推荐关注", id: "recs" },
  { label: "今日可动手", id: "todo" }, { label: "小结", id: "wrap" },
];


export default function App() {
  return (
    <Page title="X 早报 · 2026-12-16" lang="zh-Hans" width="column" summary={"过去 24 小时你关注的账号和 AI 列表里值得看的内容：OpenAI 披露 GPT-6 Cyber 在运行中调整利用方式攻破 NGINX 测试服务器，Google 与 NVIDIA 同日更新决策模型，Google 发布可分段编辑的音乐模型 Lyria 4，Anthropic 报告内部 agent 工作时长增长约 500 倍；另有宝玉的性能 Bug 排查流程、Addy Osmani 的 Claude Code 自我验证方法、Lonely 的真人感提示词，以及 Skydive 发布后的实测反馈。"}>
      <TableOfContents items={toc} />
      <Section id="top" heading="今日要点">
        <BulletList items={[
          "OpenAI：GPT-6 Cyber 在高负载的 NGINX 测试服务器上稳定拿到代码执行，靠在运行中调整利用方式；OpenAI 称之为 dynamic weird machine programming。",
          "决策模型同日两边更新：Google 推出 Gemini Decision 2，原生支持图片、音频、视频、PDF，每 100 万输入 token 0.10 美元；NVIDIA 开源 8B 的 Nemotron 3.5 Decision。",
          "Google DeepMind 发布音乐模型 Lyria 4：可用自己的录音起稿，生成后只改一段、换曲风或改分轨；宝玉整理称 API 每次请求 0.1 美元。",
          "Anthropic 报告：自 2025 年底以来，内部 AI agent 工作时长增长约 500 倍，38% 的 agent 在 100 个或更多的团队中工作。",
          "实用内容：宝玉的性能 Bug 排查四步，Addy Osmani 让 Claude Code 自我验证的做法（经 miles_mazy 推荐），Lonely 的真人感提示词配方。",
        ]} />
      </Section>
      <Section id="ai" heading="AI">{ai.map(card)}</Section>
      <Section id="tut" heading="教程与干货">{tut.map(card)}</Section>
      <Section id="prompts" heading="提示词与命令">{prompts.map(card)}</Section>
      <Section id="hot" heading="热点">{hot.map(card)}</Section>
      <Section id="save" heading="值得收藏">{save.map(card)}</Section>
      <Section id="outside" heading="圈外热帖" caption="作者不在你的关注里。互动数为 2026-12-16 06:48（北京时间）抓取值；这些帖子没有更早的快照，按发布时长与互动量判断。">
        <Rows rows={outRows.map((r) => ({ title: r.title, detail: r.detail }))} />
                <Image src="asset:talos-thumb.jpg" alt="Talos Engine 发布视频封面" ratio="1200/675" caption="@SeanPinnock 视频封面" />
        <Image src="asset:aneri-poteto-stream-thumb.jpg" alt="poteto 直播回顾视频封面" ratio="1200/675" caption="@0xaneri 视频封面" />
        <LinkCards links={outRows.map((r) => ({ title: r.title.split("：")[0] + " 原帖", site: "X", href: r.href }))} />
      </Section>
      <Section id="recs" heading="推荐关注" caption="仅为建议，是否关注由你决定。">
        <Rows rows={recs} />
        <LinkCards links={[
          { title: "@addyosmani 主页", site: "X", href: "https://x.com/addyosmani" },
          { title: "addyosmani：How I use Claude Code to build apps", site: "X · @addyosmani", href: "https://x.com/addyosmani/status/2132737146096353512" },
          { title: "addyosmani：evals 与 hill climbing", site: "X · @addyosmani", href: "https://x.com/addyosmani/status/2132929517748642068" },
          { title: "@kunchenguid 主页", site: "X", href: "https://x.com/kunchenguid" },
          { title: "kunchenguid：REAV skill", site: "X · @kunchenguid", href: "https://x.com/kunchenguid/status/2132881795163336759" },
          { title: "kunchenguid：agentic engineering 工作方式", site: "X · @kunchenguid", href: "https://x.com/kunchenguid/status/2131960149325783486" },
        ]} />
      </Section>
      <Section id="todo" heading="今日可动手">
        <BulletList items={[
          "如果你用 Antigravity，按 Lonely 的说法检查是否已升级到 v2.40.1，确认后台硬盘 I/O 问题是否修复。",
          "读 Addy Osmani 的长文，挑一个项目给 agent 加一个 verify skill，让它能自己运行和检查。",
          "下次遇到性能问题时，照宝玉的四步：先让模型按描述造数据复现，再找根因，自己验证，最后补 e2e 测试。",
        ]} />
      </Section>
      <Section id="wrap" heading="小结">
        <BulletList items={[
          "安全是今天的一条主线：OpenAI 披露 GPT-6 Cyber 的自适应利用能力，thijs 演示用模型重建碎纸文件，都和防守方的风险评估有关。",
          "决策模型成为独立品类：Google 和 NVIDIA 同日更新，一个闭源、一个开源 8B。",
          "Skydive 进入实测阶段：官方给出 17× 和 26× 的速度提升，实测者认可体验，但对价格、额度和抢占鼠标键盘有保留。",
          "工程方法继续积累：让 agent 自己验证、先复现再修、多 Bot 分工省额度。",
        ]} />
      </Section>
    </Page>
  );
}
