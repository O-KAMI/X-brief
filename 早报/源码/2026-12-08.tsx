import { Page, Section, Text, Callout, Quote, CodeBlock, BulletList, NumberedList, Image, Status, Properties } from "grok/canvas";

type Tag = "官方" | "一手亲历" | "转述" | "自报" | "传闻";
type Item = { who: string; tags: Tag[]; bulou?: boolean; title: string; take: string; why: string; bg?: string; links: { label: string; url: string }[]; img?: { src: string; alt: string }[] };

const x = (h: string, id: string) => "https://x.com/" + h + "/status/" + id;
const tone = (t: Tag): "success" | "accent" | "neutral" | "warning" => (t === "官方" ? "success" : t === "一手亲历" ? "accent" : t === "传闻" ? "warning" : "neutral");

function Card({ it }: { it: Item }) {
  return (
    <Section heading={it.title}>
      <Text>
        {it.who}{"  "}
        {it.tags.map((t) => (<Status key={t} tone={tone(t)}>{t}</Status>))}
        {it.bulou ? <Status tone="warning">补漏</Status> : null}
      </Text>
      <Text>{it.take}</Text>
      <Text>为什么值得看：{it.why}</Text>
      {it.bg ? <Callout tone="info" lead="背景：">{it.bg}</Callout> : null}
      {(it.img || []).map((m) => (<Image key={m.src} src={m.src} alt={m.alt} />))}
      <Text>{it.links.map((l, i) => (<a key={i} href={l.url} style={{ marginRight: 12 }}>{l.label} ↗</a>))}</Text>
    </Section>
  );
}

const ai: Item[] = [
  {
    who: "@MiniMax_AI · @op7418",
    tags: ["官方", "转述"],
    title: "MiniMax 开源 MFlashKV：把 KV Cache 搬到 SSD 上",
    take: "官方说 M4 的大部分 KV Cache 卸到 SSD，提前两层算出要哪些块、边算边取；在一次 M4 回放中，输出吞吐比全放 HBM 高 39%，并已开源 MFlashKV。歸藏的转述版说法是存 KV Cache 的成本降低 160 倍、用全国产 SSD 可降 99.4% 成本、已适配昇腾 950DT（这几个数字官方帖里没有）。",
    why: "长时间跑的 Agent 会攒下很长的历史，显存是瓶颈；这条路线意味着同样的 GPU 加 SSD 就能多扛会话。",
    bg: "KV Cache：模型推理时缓存的注意力中间结果，上下文越长越大。HBM：GPU 上又快又贵的显存。",
    links: [
      { label: "MiniMax 官方", url: x("MiniMax_AI", "2129781908368441380") },
      { label: "歸藏 转述", url: x("op7418", "2129974520618561947") },
      { label: "官方引用的分析帖", url: "https://x.com/i/status/2129754315351052398" },
    ],
    img: [{ src: "asset:mflashkv-0.jpg", alt: "op7418 帖子配图：MFlashKV" }],
  },
  {
    who: "@cohere · @simonw",
    tags: ["官方", "一手亲历"],
    title: "Cohere 发布开源语音识别 Transcribe 2.0（Apache 2.0），Simon Willison 已在 Mac 上跑通",
    take: "Cohere 称它是「最好的开源语音识别模型」，另有 Nano 版。Simon 说两款新的开放权重语音模型他都在 Mac 上跑过，还让 Claude 做了一个带实时转写模式的 UI，细节写在博客里。",
    why: "本地可跑、许可宽松的语音模型，做转写、会议纪要、语音输入都能直接用。",
    links: [
      { label: "Cohere 官方", url: x("cohere", "2129946885452615697") },
      { label: "simonw 实测", url: x("simonw", "2130056958887780487") },
    ],
  },
  {
    who: "@ViduAI_official · @berryxia",
    tags: ["官方", "转述"],
    title: "Vidu S3 开源：实时数字人 + 实时视频编辑，代码和权重都给了",
    take: "据 berryxia 整理：S3-Avatar 132.8B MoE（激活 23.6B）、S3-Editing 125B MoE（激活 15.8B），另有 19.2B、12.8B 两个 Mini 稠密版和 W4A8 / INT8 量化权重；导演层、H.264 推流引擎、浏览器工作台一并开源。门槛也写明了：实时跑 Studio 默认要 8 张 32GB 以上显存的 NVIDIA 卡，离线 CLI 要 4 张卡，磁盘 70 到 150GB。",
    why: "实时视频生成第一次有完整开源产线，但个人电脑基本跑不动，适合团队评估。",
    bg: "MoE（混合专家）：模型很大，但每次只激活一部分参数，所以会写「总参数 / 激活参数」两个数。",
    links: [
      { label: "Vidu 官方", url: x("ViduAI_official", "2129940341440786600") },
      { label: "berryxia 整理", url: x("berryxia", "2129952911065276837") },
    ],
  },
  {
    who: "@renoiseai · @berryxia · @op7418",
    tags: ["官方", "转述"],
    title: "视频模型 HappyWan（内测代号 Black Falcon）正式亮相，单次最长 45 秒",
    take: "Renoise 官方：最长 45s、70 个输入、帧连续编辑，并确认 Black Falcon 就是它。berryxia 和歸藏都说它是阿里的模型，歸藏发现即梦也上线了；但 @Saccc_c 转发的几条帖子把它叫作「Higgsfield Happy Wan」，按 $0.05 每秒计价。归属说法不一，以官方后续公告为准。",
    why: "国产视频模型又多一个可选项；berryxia 用它和 MAGI-2、Seedance 2.5 连发了对比短片，可直接看效果。",
    links: [
      { label: "Renoise 官方", url: x("renoiseai", "2129969860444828130") },
      { label: "berryxia", url: x("berryxia", "2129971517476012520") },
      { label: "歸藏：即梦上线", url: x("op7418", "2129976238332875052") },
      { label: "@Saccc_c 转发的 Higgsfield 说法", url: x("Saccc_c", "2130031668010598587") },
    ],
  },
  {
    who: "@NVIDIAAI · @ahatamiz1",
    tags: ["官方"],
    title: "Gated DeltaNet-2：线性注意力把「忘什么」和「存什么」拆成两个门",
    take: "原作者说 Qwen4-Max、Kimi-K3.1-Pro 的线性注意力层用一个门同时决定擦多少、写多少；GDN-2 各给一个门，在不增大记忆状态的前提下提升检索。swyx 的 NeurIPS 笔记也点了它和 Nemotron-Cascade（获最佳论文）。",
    why: "长上下文便宜化的主线之一，看懂它有助于判断下一代开源模型架构。",
    bg: "线性注意力：用固定大小的「记忆」代替不断变长的 KV Cache，上下文再长成本也不涨，代价是容易记不住。",
    links: [
      { label: "NVIDIA AI", url: x("NVIDIAAI", "2130062717402898628") },
      { label: "作者原帖", url: x("ahatamiz1", "2127471560059764805") },
    ],
  },
  {
    who: "@MistralAI",
    tags: ["官方"],
    bulou: true,
    title: "Mistral 发布多模态向量模型 Clipstral，用文字描述搜图",
    take: "演示：用一句话描述番茄晚疫病症状，在 75 张照片里前 3 张都是晚疫病，第一张健康番茄排在第 27 位。官方说 Forged 系列是在 Mistral Forge 上做的领域专用模型，在特定任务上以低得多的成本超过前沿模型（自述）。",
    why: "图文检索做垂直领域（农业、质检）的现成样例。",
    bg: "Embedding（向量模型）：把图片或文字变成一串数字，用来做相似度搜索。",
    links: [{ label: "Mistral 官方", url: x("MistralAI", "2129962768455389488") }],
  },
  {
    who: "@gdb · @jxmnop",
    tags: ["自报"],
    bulou: true,
    title: "让 GPT 6.2 Astra 直接手写向量，结果超过此前最好的 embedding 模型",
    take: "jxmnop 说让 Astra 读文档、反复调向量直到满意，结果超过了之前的 SOTA embedding 模型，包括他自己的 CDE；Greg Brockman 转引一句「Astra for embeddings」。回复里有人指出 Astra 其实是写代码生成的向量，也有人要求换数据复现。",
    why: "「模型直接产出中间产物」可能替代一部分训练，但目前只是单人结果，等复现。",
    links: [
      { label: "jxmnop 原帖", url: x("jxmnop", "2129696948122943677") },
      { label: "gdb 转引", url: x("gdb", "2129711927203098814") },
    ],
    img: [{ src: "asset:jxm-0.jpg", alt: "jxmnop 帖子里的对比表" }],
  },
];

const tut: Item[] = [
  {
    who: "@AndrewYNg",
    tags: ["官方"],
    title: "吴恩达上线短课《Agent Harness Engineering》",
    take: "讲搭 agent harness 的基础；新意是带一个练习环境：你指挥编码 Agent 去搭 harness，旁边另一个 AI 导师看着你做、给建议。",
    why: "harness 是现在 Agent 工程的核心词，这门课是最省事的系统入门。帖子 1816 收藏（抓取时）。",
    bg: "Agent harness：包在模型外面的那层程序，负责工具调用、上下文、循环和检查。",
    links: [{ label: "原帖", url: x("AndrewYNg", "2130005290460541181") }],
    img: [{ src: "asset:ng-0.jpg", alt: "课程练习环境截图" }],
  },
  {
    who: "@poteto",
    tags: ["一手亲历"],
    title: "别再说「software factory」，这是一份能直接让 Agent 去研究的技术清单",
    take: "他从 AIE 演讲里整理出一张大清单，核心思路是把 Agent 的判断推成确定性检查：类型系统和「让非法状态无法表示」、codemod、自定义 lint 和依赖边界检查、集成 / 快照 / 属性测试和变异测试、TLA+ 和 Lean、确定性仿真测试等。只有少量需要判断的规则和 skill，要用 eval 证明有效。",
    why: "这条 3438 收藏（抓取时），可以当成给自己代码库补「自动护栏」的路线图。",
    links: [{ label: "原帖（长文）", url: x("poteto", "2130046873268334977") }],
  },
  {
    who: "@swyx",
    tags: ["一手亲历"],
    title: "swyx：AI 工程需要「系统工程」，以及 NeurIPS 悉尼现场笔记",
    take: "演讲《The Case for AI Systems Engineering》批评「软件已解决」「品味才是瓶颈」这类口号不严肃，主张像 ML 工程那样建立系统方法。现场笔记里：投稿比 2025 年多 42%；被 Pangram 标为 P(AI)>90% 的论文占 20-30%；热点从 RL 回到架构、预训练和可解释性。",
    why: "一篇看方法论，一篇看研究风向，都短。",
    links: [
      { label: "演讲", url: x("swyx", "2129719320594812968") },
      { label: "NeurIPS 笔记", url: x("swyx", "2130021565748429019") },
    ],
    img: [{ src: "asset:swyx-notes-0.jpg", alt: "swyx 笔记配图 1" }],
  },
  {
    who: "@dotey · @miles_mazy",
    tags: ["一手亲历"],
    title: "AI 时代少做提前抽象：设计模式、工具封装都可能拖后腿",
    take: "宝玉：在模块内部套太多设计模式，会给 AI 添乱，等变化真来了再重构；他另一条讲 Artifacts（所见即所得、批注式协作、本地优先），这就是他在做的 Open Artifacts。miles_mazy 复盘：半年前花十几万封装的 Tool / MCP 层成了模型能力的天花板，现在只守权限、回滚、校验这些底线，其余交给 Coding Agent 写代码。",
    why: "两个人从不同方向得出同一结论：确定性代码守底线，中间放给模型。和 poteto 的清单是一套思路。",
    links: [
      { label: "宝玉：设计模式", url: x("dotey", "2130010175675179317") },
      { label: "宝玉：Artifacts", url: x("dotey", "2129962742786277793") },
      { label: "miles_mazy 复盘", url: x("miles_mazy", "2129803191944413488") },
    ],
  },
  {
    who: "@EianLu",
    tags: ["一手亲历"],
    title: "做代码视频：Blender 和 Three.js 怎么选",
    take: "写实光影、材质特写、电影感运镜用 Blender（慢、吃显卡）；粒子、数据可视化、UI 演示和卡点视频用 Three.js（浏览器秒出）。高阶做法是在 Blender 建模烘焙，再导进 Three.js 用代码控镜头。",
    why: "做 AI 讲解视频前先选对工具，省一轮返工。",
    links: [{ label: "原帖", url: x("EianLu", "2129788238735061454") }],
  },
];

const hot: Item[] = [
  {
    who: "@simonw · @GergelyOrosz",
    tags: ["一手亲历"],
    title: "Claude 以版权为由拒绝转写和直接引用，惹恼了两位重度用户",
    take: "Gergely 让 Claude 转写一份 1989 年的扫描 PDF，被以侵犯版权为由拒绝（他后来说那是一篇讲 software factory 的论文）。Simon 跟进：Claude 常拒绝原文引用，而直接引用恰恰是防幻觉的最好手段。",
    why: "做研究、读文档的人会频繁撞上这类拒绝；要原文引用时可能得换模型或换流程。",
    links: [
      { label: "Gergely 原帖", url: x("GergelyOrosz", "2129991534615404559") },
      { label: "simonw", url: x("simonw", "2130008832923570687") },
    ],
  },
  {
    who: "@Saccc_c 转发 @business",
    tags: ["转述"],
    title: "AI 视频公司 Higgsfield 新融资估值 150 亿美元",
    take: "Bloomberg 报道标题：AI video startup Higgsfield raises new money at a $15 billion valuation。",
    why: "和上面 HappyWan 的归属讨论有关，视频赛道的钱还在往头部涌。",
    links: [{ label: "转发帖", url: x("Saccc_c", "2130056857347834176") }],
  },
  {
    who: "@emollick",
    tags: ["一手亲历"],
    title: "Ethan Mollick 连发：科学的组织方式要按「人 + AI」重建",
    take: "他认为科学的制度和思想结构是围绕人类智能的长短处搭的；数学已经开始面对 AI 擅长核心工作的问题，科学哲学和科学社会学可能很快变成实用学科。",
    why: "长线议题，适合周末读完整串。",
    links: [{ label: "主帖", url: x("emollick", "2129770232898281959") }],
  },
];

const save: Item[] = [
  {
    who: "@cnyzgkc",
    tags: ["转述"],
    title: "10 个提升网页审美的 GitHub Skill（可喂给 Antigravity 等 Agent）",
    take: "按「审美质感 / 界面和设计系统 / 页面和演示 / 图表和架构」分组，括号里是帖子给的 star 数，如 Taste Skill（124.3K）、UI/UX Pro Max（157.1K）、Frontend Slides（33.4K）、Diagram Design（77.2K）。",
    why: "做出来的页面有「AI 味」时，按清单挑一两个试。",
    links: [{ label: "原帖（含 10 个链接）", url: x("cnyzgkc", "2129949987245326399") }],
    img: [{ src: "asset:skills10-0.jpg", alt: "10 个 Skill 配图" }],
  },
  {
    who: "@xiaoerzhan",
    tags: ["转述"],
    title: "小耳工具箱：Firecrawl、Forma、Borel 字体",
    take: "Firecrawl 把网页正文抓成干净 Markdown，可整站抓；Forma 是 Rust 写的轻量 3D 建模引擎，AI 可通过接口和命令行批量建模；Borel 是 Google Fonts 里的手写英文字体。",
    why: "第一个做知识库、喂资料马上用得上。",
    links: [{ label: "原帖", url: x("xiaoerzhan", "2129803891214803165") }],
  },
  {
    who: "@emilkowalski",
    tags: ["官方"],
    title: "Emil Kowalski 的课程「AI for UI」今天开放",
    take: "他为这次发布录了一批用 Agent 做 UI 的视频（帖子发于 12 月 7 日，说「明天开放」）。",
    why: "做前端动效和交互细节的高质量课程。",
    links: [{ label: "原帖", url: x("emilkowalski", "2129902428245962969") }],
  },
];

export default function App() {
  return (
    <Page title="X 早报 · 2026-12-08（周二）" summary="来源：关注时间线、AI 列表、官方补漏与圈外搜索，覆盖 12 月 7 日 06:40 至 12 月 8 日 06:40（北京时间）。数字均为原帖所写或抓取时的值。" width="column" lang="zh-Hans">
      <Section heading="今日要点">
        <NumberedList items={[
          "MiniMax 开源 MFlashKV：KV Cache 卸到 SSD，官方称 M4 回放输出吞吐 +39%。",
          "吴恩达上线《Agent Harness Engineering》短课，自带 AI 陪练环境。",
          "poteto 给出一份「把 Agent 判断变成确定性检查」的技术清单，和「software factory」一词正面交锋。",
          "开源语音 Cohere Transcribe 2.0（Apache 2.0）发布，simonw 已在 Mac 本地跑通。",
          "视频模型 HappyWan（原 Black Falcon）亮相，最长 45 秒；归属说法不一（阿里 / Higgsfield）。",
        ]} />
      </Section>

      <Section heading="AI">{ai.map((it) => <Card key={it.title} it={it} />)}</Section>

      <Section heading="教程与干货">
        {tut.map((it) => <Card key={it.title} it={it} />)}
        <Section heading="圈内声音：software factory 还要不要说">
          <Quote cite="@poteto（一手）">i really hope that this term dies off soon. it was perhaps useful a couple of months ago, but these days i think it's worth being more concrete</Quote>
          <Text>我真心希望这个词赶紧消失。几个月前也许有用，现在更值得谈具体做法。<a href={x("poteto", "2130046873268334977")}>原帖 ↗</a></Text>
          <Quote cite="@dexhorthy（一手）">more software factories advice - give agents everything you can to hill climb towards and outcome</Quote>
          <Text>继续给 software factory 支招：把一切能让 Agent 朝结果爬坡的东西都给它（帮它测试自己的工作、用确定性工具对抗 slop、用金丝雀和功能开关追业务结果）。<a href={x("dexhorthy", "2130044688296214741")}>原帖 ↗</a></Text>
        </Section>
      </Section>

      <Section heading="提示词与命令">
        <Section heading="给 Agent 立记忆文件和第一个 skill（@gregisenberg）">
          <Text>先把他引用的那篇指南发给你的 AI，再发下面这句。帖子 7642 收藏（抓取时）。</Text>
          <CodeBlock>{"Read this guide. Ask me 25 questions, build my 7 memory files, my first skill & an eval with 10 test cases. Go 1 step at a time & wait for my answer"}</CodeBlock>
          <Text>中文：读这份指南。问我 25 个问题，建好我的 7 个记忆文件、第一个 skill，以及一个带 10 个测试用例的 eval。一步一步来，等我回答。<a href={x("gregisenberg", "2129944612173398437")}>原帖 ↗</a></Text>
        </Section>
        <Section heading="产品界面「电影感」循环短片提示词（@op7418，方法来自 Rex 设计师 @almonk）">
          <Text>思路：HTML 像素级复刻界面那一块 → 无头 Chrome 3 倍像素逐帧截图（24fps）→ WebGL2 合成玻璃屏和焦外 → 编码 AV1 10-bit 主版本加 H.264 兼容版，12 秒循环。下面是开头，全文见原帖。</Text>
          <CodeBlock>{"# 任务：为 [产品名] 做一段产品界面特写的循环短片\n目标画面：暗色界面的斜拍特写，镜头贴得很近；只有一条清楚的对焦带，前后都虚；\n字发亮，黑色很深；带细颗粒和一圈暖光；画面里只有一个强调色。\n...\n1. HTML twin：……所有状态由一个纯函数 renderAt(t) 决定\n2. 逐帧截图：用无头 Chrome（CDP）以 3 倍设备像素比截图，24fps\n3. 离线合成：一个 WebGL2 页面把每帧当作纹理……\n4. 编码：AV1 10-bit（libsvtav1，crf≈40，开 film-grain）……12 秒循环"}</CodeBlock>
          <Text><a href={x("op7418", "2129777851583070332")}>提示词全文 ↗</a>  <a href={x("op7418", "2129777767105618183")}>成片演示 ↗</a></Text>
        </Section>
        <Section heading="Seedance 首尾帧：微缩模型长成真实风景（@EianLu）">
          <Text>做法：生成两张图，首帧是移轴微缩模型，尾帧是同一场景的真实尺度版本，用 Seedance 首尾帧模式加一段按秒分镜的提示词。关键句：</Text>
          <CodeBlock>{"一个连续镜头，不剪切。……木屋、松树、码头和划艇从头到尾都是同样的东西，设计一样，朝向也一样。\n镜头：一个平稳的动作。……不环绕，不晃动，不跳变焦。\n限制：不要文字，不要标志，不要水印，不要字幕。"}</CodeBlock>
          <Text>要点是锁住「同一物体同一朝向」和单一运镜，避免中途变形。<a href={x("EianLu", "2129928160615801086")}>原帖 ↗</a></Text>
        </Section>
      </Section>

      <Section heading="热点">
        {hot.map((it) => <Card key={it.title} it={it} />)}
        <Section heading="圈内声音：开放权重模型的安全怎么管">
          <Quote cite="@emollick">there really are known risks associated with high-ability abliterated models that need mitigation.</Quote>
          <Text>能力很强、被去除安全限制的模型确实有已知风险，需要缓解措施。<a href={x("emollick", "2130040018874085800")}>原帖 ↗</a></Text>
          <Quote cite="@JacobRobinsonJD（经 @ylecun 转发）">It would KILL open weight models.</Quote>
          <Text>（指 108 页的 SAFE AI Act）它会扼杀开放权重模型：相当于发布模型要先拿联邦机构许可。<a href={x("JacobRobinsonJD", "2129760529937846775")}>原帖 ↗</a></Text>
        </Section>
      </Section>

      <Section heading="值得收藏">{save.map((it) => <Card key={it.title} it={it} />)}</Section>

      <Section heading="圈外热帖">
        <Section heading="Color：「高情商 AI 守护天使」开放使用，宣布融资 1250 万美元">
          <Text>@colorkevin <Status tone="neutral">自报</Status></Text>
          <Text>创始人介绍：有脸和表情、会主动替你办事（散步时口述想法，回家已变成计划；替代闹钟，叫醒时活已做完），没有免费版、不卖数据，融资由 NFX 领投。</Text>
          <Text>入选原因：你关注的 @LinusEkenstam 试用后转引，称「这是个人 Agent 的未来」。抓取时（12 月 8 日 06:42，北京时间）原帖 3209 赞、1765 收藏、432 转发、82 引用、278 回复、1564754 次浏览；这是首次记录，没有更早快照，按发帖不到 14 小时的互动量判断。</Text>
          <Text><a href={x("colorkevin", "2129984295922229529")}>原帖 ↗</a>  <a href={x("LinusEkenstam", "2129992138574241799")}>Linus 的试用感受 ↗</a></Text>
        </Section>
      </Section>

      <Section heading="推荐关注">
        <BulletList items={[
          { text: <span><a href="https://x.com/almonk">@almonk</a>：Rex 的设计师，连续分享产品 UI 视频怎么做、网站细节怎么打磨，歸藏今天的提示词就源自他的<a href={x("almonk", "2128782424326738428")}>制作说明</a>。由 @op7418 带出。</span> },
          { text: <span><a href="https://x.com/ahatamiz1">@ahatamiz1</a>：NVIDIA 研究员，Gated DeltaNet-2 作者，常发线性注意力 / 循环 Transformer 的拆解长帖（如 <a href={x("ahatamiz1", "2124249919078977789")}>To Loop or Not</a>）。由 @NVIDIAAI 带出。</span> },
        ]} />
      </Section>

      <Section heading="今日可动手">
        <NumberedList items={[
          { text: <span>把 gregisenberg 那句提示词连同指南发给你常用的 Agent，跑一遍记忆文件和第一个 eval（<a href={x("gregisenberg", "2129944612173398437")}>原帖</a>）。</span> },
          { text: <span>从 poteto 清单里挑一项（比如自定义 lint 或 import 边界检查）加进自己的仓库（<a href={x("poteto", "2130046873268334977")}>清单</a>）。</span> },
          { text: <span>照 simonw 的博客在本地试 Transcribe 2.0（<a href={x("simonw", "2130056958887780487")}>入口</a>）。</span> },
        ]} />
      </Section>

      <Section heading="小结">
        <BulletList items={[
          "推理侧在拼「省显存」：MFlashKV 把 KV Cache 放 SSD，Gated DeltaNet-2 压缩记忆，方向一致。",
          "工程圈的共识在收敛：少做提前抽象，用类型、lint、测试这些确定性手段给 Agent 设护栏。",
          "视频模型继续密集上新（HappyWan、Vidu S3），归属和成本信息要等官方说清。",
          "Claude 的版权拒绝和开放权重立法是今天两条争议线，值得持续看。",
        ]} />
      </Section>
    </Page>
  );
}
