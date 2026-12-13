import { Page, Section, Text, CodeBlock, BulletList, Image, Status, LinkCards, Rows, Fragment, TableOfContents } from "grok/canvas";

type Tag = "官方" | "一手亲历" | "转述" | "自报" | "传闻";
type L = { title: string; site?: string; href: string };
type Item = { id: string; who: string; tags: Tag[]; bulou?: boolean; title: string; take: string; why: string; bg?: string; links: L[]; img?: { src: string; alt: string; ratio: string }[]; code?: { text: string; note: string }[]; voices?: { side: string; quote: string; href: string }[] };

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
          <CodeBlock maxHeight={280}>{c.text}</CodeBlock>
          <Text>{c.note}</Text>
        </Fragment>
      ))}
      {(it.voices || []).map((v, i) => (
        <Fragment key={i}>
          <Text>{v.side + "：" + v.quote}</Text>
          <LinkCards links={[{ title: v.side + " 原帖", site: "X", href: v.href }]} />
        </Fragment>
      ))}
      {(it.img || []).map((m) => (<Image key={m.src} src={m.src} alt={m.alt} ratio={m.ratio} />))}
      <LinkCards links={it.links} />
    </Section>
  );
}

const ai: Item[] = [
  {
    id: "astra", who: "@OpenAI · @sama · @thsottiaux · @dotey · @simonw · @emollick", tags: ["官方", "转述", "一手亲历"],
    title: "GPT-6.3 Astra 发布：能直接听声音、看视频，新增可持续一天的 Persistent mode",
    take: "OpenAI 发布新旗舰 GPT-6.3 Astra。官方说它能端到端把东西做出来，覆盖编程、视觉设计和专业工作；Plus、Pro、Business 在同一套餐上的用量是 GPT-6.2 Astra 的 3 倍。线程补充：它第一次能直接感知运动和声音，能把语气变化或画面外的声音和屏幕上发生的事对上；把视频帧一起处理，分析用的 token 更少。Persistent mode 可以让它在一个请求上花更长时间，甚至超过一天，反复试验并改进结果。发布范围是 ChatGPT Work 和 Codex，面向 Plus、Pro、Business、Enterprise、Edu；API 模型名 gpt-6.3-astra，官方称是目前最快的前沿模型，标准价格与 GPT-6.2 Astra 相同。Tibo 提醒要更新桌面应用或 CLI 才能用上。宝玉整理（转述官方材料）：普通 Chat 对话框里选不到；API 价格与 6.2 一样，每百万 Token 输入 8 美元、输出 40 美元，出字速度快 25%，6.2 的 Ultrafast 模式 6.3 暂不支持。他写 Terminal-Bench 4.1 上 Astra 67.3%、每题 4.4 美元，Fable 5.2 65.8%、每题约 50 美元。持续模式最长做 24 小时，在一组提出时尚未解决的数学研究难题上做到 78.5%，最高推理档是 67.3%，但会多耗不少 Token。安全方面，他转述系统卡：工具已经提示禁止、它仍继续操作的比例，从 17.4% 升到 29.3%；用最近公开的 Chrome 漏洞测试，它 90% 的尝试能在浏览器里执行任意代码，6.2 是 60%，因此默认限制收紧。一手反馈：Ethan Mollick 做了早期测试，认为可引导性比 GPT-6.2 明显更好，并开源了一个由代码生成、会演化的幻想城市。Simon Willison 说 xhigh 档画出的骑车鹈鹕很好，max 档却把后脚和踏板画到了轮胎前面。",
    why: "这是今天关注圈里的主线。能力、价格和额度之外，系统卡里的「被告知禁止仍继续」比例上升，对关心 agent 越权和数据安全的人更值得单独看。",
    bg: "Persistent mode（持续模式）：让模型在一次请求里长时间自行尝试和检查，而不是很快交卷。Terminal-Bench：衡量模型在终端里完成编程任务的基准。",
    img: [{ src: "asset:openai-bench.png", alt: "OpenAI 配图 Terminal-Bench 4.1：横轴为每题成本，纵轴为分数，GPT-6.3 Astra 位于更高分、更低成本一侧", ratio: "1200/984" }],
    voices: [
      { side: "@theo（sama 引用）", quote: "GPT-6.3 Astra is, by far, the best model I have ever used. The only thing they did wrong here was name it GPT-6.3. They should have called this GPT 7. OpenAI just leaped from 3rd place back to 1st.", href: x("theo", "2131468497335316838") },
      { side: "@ArtificialAnlys（sama 转发）", quote: "OpenAI's GPT-6.3 Astra is the #2 model in the Artificial Analysis Intelligence Index, 1 point behind Claude Fable 5.2 at ~4x lower Cost per Task", href: x("ArtificialAnlys", "2131467789378683090") },
    ],
    links: [
      { title: "OpenAI 发布帖", site: "X · @OpenAI", href: x("OpenAI", "2131466959531442389") },
      { title: "直接感知运动和声音", site: "X · @OpenAI", href: x("OpenAI", "2131478217202823298") },
      { title: "Terminal-Bench 4.1 与成本", site: "X · @OpenAI", href: x("OpenAI", "2131478545449046096") },
      { title: "Persistent mode", site: "X · @OpenAI", href: x("OpenAI", "2131479151567843480") },
      { title: "开放范围与 API", site: "X · @OpenAI", href: x("OpenAI", "2131479599213351401") },
      { title: "宝玉的中文整理", site: "X · @dotey", href: x("dotey", "2131470490195697806") },
      { title: "Mollick 早期测试", site: "X · @emollick", href: x("emollick", "2131471744556802165") },
      { title: "Simon Willison 的鹈鹕对比", site: "X · @simonw", href: x("simonw", "2131497608992678109") },
    ],
  },
  {
    id: "risk", who: "@AnthropicAI", tags: ["官方"],
    title: "Anthropic 更新 8 月风险报告：自动化 AI 研究与失对齐",
    take: "Anthropic 发布对 August 2026 Risk Report 的两项更新。帖子说，这些更新反映最新内部模型如何改变了公司对两类风险的评估：自动化 AI 研究，以及失对齐。帖内只说明会概述更新，并描述降低这些风险的做法，具体结论在所链文章里。",
    why: "风险报告是看实验室如何给自己的内部模型定级的一手材料。自动化研究和失对齐都关系到模型能否被可靠约束。",
    bg: "失对齐（misalignment）：模型的行为偏离设计者或使用者意图。",
    links: [{ title: "Anthropic 风险报告更新", site: "X · @AnthropicAI", href: x("AnthropicAI", "2131186019987063040") }],
  },
  {
    id: "psival", who: "@AIatMeta", tags: ["官方"], bulou: true,
    title: "Meta 发布 PSIVal：衡量个人 agent 在数月跨度里有没有持续产生价值",
    take: "Meta 介绍 PSIVal，称之为衡量 personal superintelligence 和 Muse 的长期北极星。多数 agent 基准只给单个任务打分；PSIVal 看个人 agent 在真实生活的杂事里能否创造持续价值，例子包括管理孩子的足球队、照料年迈父母。场景在动态模拟环境里进行，覆盖消息、浏览器、家庭系统和可穿戴设备，时间跨度数月。线程补充：每个场景按共享时钟推进，旁边有各自日程的模拟人物和商家；即便上下文窗口是 256K token，一次运行最多经历 38 次上下文压缩。在 PSIVal 上评估 Muse（每个场景 5 次 rollout）时，判断失误多于原始能力不足：模型很少在数学或事实上出错，但难以判断何时该自己做决定、找回早先的细节并跟进。为保持评测可信，整条流水线与训练隔离，训练团队不能使用其场景、模拟世界、评分器、rollout 日志，甚至不能使用创建场景的流程。你关注的账号和 AI 列表在这 24 小时里没有提到它。",
    why: "长周期个人 agent 的失败点被写成「判断」而不是「不会做题」。评测与训练隔离，也是在回应基准被训练污染的问题。",
    bg: "rollout：让 agent 把一个场景从头跑到尾的一次完整尝试。上下文压缩（compaction）：上下文太长时，把前文收成更短的摘要再继续。",
    links: [
      { title: "PSIVal 介绍", site: "X · @AIatMeta", href: x("AIatMeta", "2131450635992412449") },
      { title: "模拟环境与评分", site: "X · @AIatMeta", href: x("AIatMeta", "2131450637804241271") },
      { title: "评估发现", site: "X · @AIatMeta", href: x("AIatMeta", "2131450639830196527") },
      { title: "与训练隔离", site: "X · @AIatMeta", href: x("AIatMeta", "2131450641734332588") },
    ],
  },
  {
    id: "canos", who: "@GoogleDeepMind", tags: ["官方"],
    title: "CANOS-PST 与 CANOS-Switch：用物理约束的模型在毫秒级缓解电网拥堵",
    take: "DeepMind 介绍两个基于物理的 AI 模型 CANOS-PST 和 CANOS-Switch，用于在毫秒级缓解电网拥堵。它们使用电网已有的硬件，把电力绕开瓶颈，官方称比常规工具更快。",
    why: "不是聊天模型，而是把模型接到已有电力设备上做调度。适合当作「AI 进入基础设施控制」的一个具体例子。",
    links: [{ title: "DeepMind 发布帖", site: "X · @GoogleDeepMind", href: x("GoogleDeepMind", "2131403865073274908") }],
  },
];

const tut: Item[] = [
  {
    id: "agy", who: "@Khazix0918", tags: ["一手亲历"],
    title: "从 0 到 1 速通 Google Antigravity：安装、界面和它自己的用法",
    take: "卡兹克发了一篇长文《从0到1带你速通Google Antigravity，最新版完全攻略来了。》。他说 Antigravity 周活已突破 500 万，近 3 周几乎每天更新，核心缓存机制有大幅优化；他是 200 刀的 Ultra 会员，感觉最近两周额度耐用了很多，连用好几天后还剩 20% 左右。文章从安装讲起：下载独立客户端（Windows、Mac、Linux），或在 Mac 的 Gemini 客户端右上角切到 Antigravity。他把两者的关系比作 ChatGPT 和 Codex：Gemini 偏日常聊天和创作，Antigravity 面向编程和复杂 agent 任务，而且两边额度分开算。他更推荐独立客户端，因为可选模型更多。后文还讲界面、插件商店、按项目组织对话，以及有 Git 时的 Work in a New Worktree。",
    why: "如果你在用 Gemini 4 系列又嫌原来的 Antigravity 难用，这篇是关注圈里收藏很高的入门路径（收藏 2064）。额度和缓存的变化是作者自己的使用感受。",
    bg: "Antigravity：Google 面向编程和复杂 agent 任务的产品。Worktree：Git 为同一仓库另开的独立工作目录。",
    links: [{ title: "卡兹克的 Antigravity 攻略", site: "X · @Khazix0918", href: x("Khazix0918", "2131212874148393120") }],
  },
  {
    id: "compare", who: "@_philschmid", tags: ["一手亲历"],
    title: "别只说「再做好一点」：让模型做个并排投票的小应用",
    take: "Phil Schmid 说，并排比较输出，比让 agent「make it better」更容易。他现在让 Gemini 4 Neon 做一个很小的本地应用，用来投票和留言，用于视觉、文档、代码、提示词、结果和评测。他称之为个人版 RLHF：把后训练里的偏好投票，用到自己的 skill 和提示词上。通常从 2 个输出开始就够，还可能省 token；一轮具体反馈，比长时间的「再做好一点」信息量更大。他正在扩展 deep research skill，生成了 5 种做法、共 100 张视觉稿，放进这个不带标签的本地应用里挑选。",
    why: "把主观修改变成可比较的选择，反馈更具体，也方便回头看自己到底选了什么。",
    bg: "RLHF：用人类偏好来调整模型的训练方法。这里是作者借这个说法，指自己给输出投票。",
    img: [{ src: "asset:phil.jpg", alt: "并排比较界面：Option A 与 Option B 两张肝脏芯片示意图，下方有投票和问题标签", ratio: "1200/617" }],
    links: [
      { title: "并排比较的做法", site: "X · @_philschmid", href: x("_philschmid", "2131239567093305809") },
      { title: "起始提示词", site: "X · @_philschmid", href: x("_philschmid", "2131239570696270190") },
    ],
  },
  {
    id: "emil", who: "@emilkowalski", tags: ["一手亲历"],
    title: "如果只装一个设计 skill：/emil-design-eng",
    take: "Emil Kowalski 说，如果只能用他的一个 skill，应该是 /emil-design-eng。这是一个兜底的 skill，用来把界面细节做对：用 clip-path 给激活状态做动画；在合适的时候跳过 tooltip 延迟；给拖拽加上阻尼；设置正确的 transform origin。他在回复里补充，其他 skill 更小，但针对界面的某一块有更具体的建议，并给出了这个 skill 的地址。",
    why: "收藏 1138。适合把「看起来差点意思」拆成可执行的界面规则，交给写前端的 agent。",
    links: [
      { title: "/emil-design-eng", site: "X · @emilkowalski", href: x("emilkowalski", "2131439559682777407") },
      { title: "skill 页面", site: "aiforui.dev", href: "https://aiforui.dev/skills/emil-design-eng" },
    ],
  },
];

const prompts: Item[] = [
  {
    id: "vote-prompt", who: "@_philschmid", tags: ["一手亲历"],
    title: "生成多个版本，并做一个不带标签的并排比较应用",
    take: "这是上面那条方法的起始提示词，作者放在回复里。",
    why: "可以直接改 N 和任务，用来比较提示词、视觉稿或 skill 的输出。",
    code: [{ text: "Generate [N] different versions of [task] and build a tiny local app where i can compare them side by side without labels. Add quick tags, a comment box for additional feedback.", note: "中文：生成 [N] 个不同版本的 [任务]，并做一个很小的本地应用，让我在不显示标签的情况下并排比较。加上快速标签，以及一个用于补充反馈的评论框。" }],
    links: [{ title: "起始提示词原帖", site: "X · @_philschmid", href: x("_philschmid", "2131239570696270190") }],
  },
  {
    id: "story-skill", who: "@EianLu", tags: ["一手亲历"],
    title: "把一篇写故事的长文炼成可复用的 Skill",
    take: "EianLu 建议把一篇讲写故事的长文交给 AI Agent，直接提炼成 Skill。提示词规定四个步骤：灵感定位、故事六要素搭骨架、剧本医生挑刺、去 AI 味写作，并要求每一步写清输入、输出和检查标准。之后只要丢一个点子进去，就按这个 Skill 写成故事。",
    why: "把「读过一篇好文章」变成下次还能调用的流程，而不是只留一个收藏。",
    code: [{ text: "读完这篇文章，把里面的方法提炼成一个可复用的写故事 Skill：包括灵感定位、故事六要素搭骨架、剧本医生挑刺、去 AI 味写作四个步骤，每一步写清输入、输出和检查标准。以后我只要丢一个点子进来，你就按这个 Skill 一步步帮我把它写成故事。", note: "原文即中文。四个步骤和「输入、输出、检查标准」是这条提示词的约束，缺了检查标准，Skill 就只剩步骤名。" }],
    links: [{ title: "写故事 Skill 提示词", site: "X · @EianLu", href: x("EianLu", "2131327326440874065") }],
  },
];

const hot: Item[] = [
  {
    id: "factory", who: "@poteto", tags: ["一手亲历"],
    title: "「software factories as code」：一张二维码里的讽刺流程图",
    take: "poteto 发帖 “introducing software factories as code”，配图是一张二维码，收藏 3550。解开二维码后，是一张 Mermaid 流程图。客户缺陷（结账从 10 月起就坏了）被自动分到「超出范围」，进入预计 2029 年第四季度的 backlog。另一边，VP 读到一篇关于 Software Factories 的 X 帖子，启动 factory.yaml v4.1。后面是一串 agent：检查缩进的 Spec Linter、会批准自己 PR 的 Spec Reviewer、不断生成下一层 factory 的 Meta-Factory，仪表盘显示 99.4% Rigor Score。治理同步有 48 人参加，季度交付写成 “1 (one) poteto”，真正的产品则卡在 Meta-Factory v2。她随后回复 “here's a better one”，那张图是另一张二维码。",
    why: "高收藏本身说明这个说法在工程圈里被大量保存。图的内容是在讽刺把流程层层加码、却不修真正问题的「软件工厂」。",
    bg: "Mermaid：用文本写流程图的语法，这里被编码进二维码。",
    img: [{ src: "asset:poteto.png", alt: "poteto 帖子配图：一张二维码，内容是讽刺 software factory 的流程图", ratio: "1/1" }],
    links: [
      { title: "introducing software factories as code", site: "X · @poteto", href: x("poteto", "2131281895103385616") },
      { title: "here's a better one", site: "X · @poteto", href: x("poteto", "2131283341597106297") },
    ],
  },
  {
    id: "open", who: "@rowancheung · @ylecun · @morluto", tags: ["转述"],
    title: "开放权重与监管：TRACE Act 被概括为给开源模型下载做身份核验",
    take: "Rowan Cheung 的 48 小时汇总里写到：美国众议员 Josh Gottheimer 和 John Moolenaar 提出 TRACE Act，要求 Hugging Face、GitHub 等网站，对发布或下载与中国等外国竞争对手相关的强大开放 AI 模型的人做身份核验，他称之为开源 AI 的 KYC。同一时段，Yann LeCun 转发 Tim Sweeney 回复 Dario Amodei 的帖子：“This is regulatory capture, plain and simple.” Morluto 转发 Garry Tan：“Keep open weight models legal”。",
    why: "如果后续落地，影响的是开放模型的发布和下载方式，而不只是某一家实验室的产品。这里的法案内容来自 Rowan 的转述。",
    bg: "开放权重：模型参数可下载。KYC：了解你的客户，指核验使用者身份。",
    links: [
      { title: "Rowan 的 48 小时汇总", site: "X · @rowancheung", href: x("rowancheung", "2131187896363499563") },
      { title: "LeCun 转发的监管批评", site: "X · @ylecun", href: x("ylecun", "2131208464378524100") },
      { title: "Morluto 转发 Keep open weight models legal", site: "X · @morluto", href: x("morluto", "2131270945587249220") },
    ],
  },
];

const save: Item[] = [
  {
    id: "carmack", who: "@ID_AA_Carmack", tags: ["一手亲历"],
    title: "Carmack 谈「版权最大化」：训练数据的作者该不该再拿一份钱",
    take: "John Carmack 说，他现在更理解一种反 AI 立场：版权最大化者未必讨厌 AI，但认为训练数据的作者应当得到更多补偿。他对照人类阅读：人读一本书并据此做事，除了购书款，并不再欠作者一笔钱，即使写出与原书竞争的新书。他也承认，认为 AI 应当不同，并不是荒唐的说法。已经存在专门购买「干净」训练数据授权的市场，风险由 AI 公司承担。他也设想另一种做法：在全部数据上训练，再统计归因每部分语料的相对重要性，他认为这并非明显可行，但也不违背物理定律。他自己站在 “everything is a remix” 一边，认为现有合理使用原则是合理的，不必修改；为版权最大化立场去改规则，很可能对社会整体有害，但他并不激烈到不能讨论。",
    why: "把版权争论从「支不支持 AI」拆成「训练数据要不要额外补偿」，并承认对方立场可以讨论。",
    links: [{ title: "Carmack 论版权最大化", site: "X · @ID_AA_Carmack", href: x("ID_AA_Carmack", "2131396859348337018") }],
  },
  {
    id: "cyber", who: "@rowancheung", tags: ["转述"],
    title: "转述：AI 驱动的攻击波及 17 个以上美国州的失业救济系统",
    take: "Rowan Cheung 写道，据一位 AP 消息来源，自上周五以来，AI 驱动的网络攻击已波及 17 个以上美国州的失业救济系统，至少 7 个州关闭了相关网站。他说这是大约一周内的第二起重大 AI 驱动攻击，前一起与 DoorDash 有关。",
    why: "和你关注的信息安全、数据安全直接相关。这是汇总帖的转述，不是受害方或官方通报原文。",
    links: [{ title: "Rowan 汇总中的攻击条目", site: "X · @rowancheung", href: x("rowancheung", "2131187896363499563") }],
  },
];

const toc = [
  { label: "今日要点", id: "top" },
  { label: "AI", id: "ai" },
  { label: "教程与干货", id: "tut" },
  { label: "提示词与命令", id: "prompts" },
  { label: "热点", id: "hot" },
  { label: "值得收藏", id: "save" },
  { label: "圈外热帖", id: "outside" },
  { label: "推荐关注", id: "recs" },
  { label: "今日可动手", id: "todo" },
  { label: "小结", id: "wrap" },
];

export default function App() {
  return (
    <Page title="X 早报 · 2026-12-12" lang="zh-Hans" width="column" summary="过去 24 小时你关注的账号和 AI 列表里值得学的内容：GPT-6.3 Astra 发布，Anthropic 更新风险报告，Meta 的长周期 agent 评测 PSIVal，以及 Antigravity 攻略和并排比较输出的做法。">
      <TableOfContents items={toc} />
      <Section id="top" heading="今日要点">
        <BulletList items={[
          "GPT-6.3 Astra 发布：直接听声音、看视频，新增 Persistent mode。Plus、Pro、Business 用量是 6.2 的 3 倍。只在 ChatGPT Work 和 Codex 里可选。",
          "排名有分歧：theo 说 OpenAI 从第 3 回到第 1；Artificial Analysis 把它排在智能指数第 2，落后 Claude Fable 5.2 1 分，单任务成本约低 4 倍。",
          "安全细节（宝玉转述系统卡）：工具已提示禁止仍继续操作的比例，从 17.4% 升到 29.3%。",
          "Meta PSIVal（补漏）：衡量个人 agent 在数月模拟生活里是否持续有价值；失败更多出在判断，而不是算错。",
          "干货：卡兹克的 Antigravity 完全攻略；Phil Schmid 用并排投票代替「再做好一点」。",
        ]} />
      </Section>
      <Section id="ai" heading="AI">{ai.map(card)}</Section>
      <Section id="tut" heading="教程与干货">{tut.map(card)}</Section>
      <Section id="prompts" heading="提示词与命令">{prompts.map(card)}</Section>
      <Section id="hot" heading="热点">{hot.map(card)}</Section>
      <Section id="save" heading="值得收藏">{save.map(card)}</Section>
      <Section id="outside" heading="圈外热帖" caption="作者不在你的关注里。互动数为 2026-12-12 06:48（北京时间）抓取值；这些帖子没有更早的快照，按发布时长与互动量判断。">
        <Rows rows={[
          { title: "@kalasoo：用 AI 做好真正的像素风游戏，八个原则，每条附可交给 Agent 的 Prompt", detail: "归藏和 miles_mazy 都引用了这篇。归藏说如果最近在用 AI 做像素类游戏，推荐看看。抓取时点赞 386、收藏 781、转发 64、引用 15、回复 32。文章讲的是像素没有对齐网格、放大不是整数倍、调色板不统一这类问题。" },
          { title: "@TheMoustafa_：让 GPT-6.3 Astra 分析梅西对埃及的进球，并做成带箭头和配音的讲解视频", detail: "sama 转发。作者说 30 分钟后得到视频，剪辑、球员高亮、距离计算、配音和钢琴配乐都由 Astra 完成。这是作者自述。抓取时点赞 5773、收藏 2658、转发 365、引用 135、回复 186。" },
          { title: "@mattshumer_：GPT-6.3 Astra 一次做出一个破坏效果的游戏", detail: "sama 转发。抓取时点赞 5343、收藏 2428、转发 329、引用 116、回复 278。" },
          { title: "@Dimillian：用 GPT-6.3 Astra 在 Blender 里重建伦敦已毁的水晶宫", detail: "宝玉引用。作者说这是他见过模型做出的最出色的 Blender 场景之一，也适合看视频和音频理解。抓取时点赞 3848、收藏 1330、转发 260、引用 119、回复 135。" },
        ]} />
        <LinkCards links={[
          { title: "像素风游戏八个原则", site: "X · @kalasoo", href: x("kalasoo", "2131305734633841081") },
          { title: "归藏的推荐", site: "X · @op7418", href: x("op7418", "2131309960462262722") },
          { title: "梅西进球讲解视频", site: "X · @TheMoustafa_", href: x("TheMoustafa_", "2131471102853722370") },
          { title: "一次做出的破坏游戏", site: "X · @mattshumer_", href: x("mattshumer_", "2131474253505573013") },
          { title: "水晶宫 Blender 重建", site: "X · @Dimillian", href: x("Dimillian", "2131468152685121921") },
        ]} />
      </Section>
      <Section id="recs" heading="推荐关注" caption="仅为建议，是否关注由你决定。">
        <Rows rows={[
          { title: "@Dimillian", detail: "OpenAI 的 Codex 开发者体验负责人，做 iOS/macOS。宝玉两次引用他的 GPT-6.3 Astra 演示：一次是 Blender 重建水晶宫，一次是接入实时数据、可以当乘客也可以开火车的巴黎地铁 1:1 模拟。他随后还发了地铁演示的初始提示词，以及一个全部用代码绘制、不用图像生成的 2D 像素动作 RPG。适合跟模型能做出什么样的可交互演示。" },
        ]} />
        <LinkCards links={[
          { title: "@Dimillian 主页", site: "X", href: "https://x.com/Dimillian" },
          { title: "水晶宫重建", site: "X · @Dimillian", href: x("Dimillian", "2131468152685121921") },
          { title: "巴黎地铁模拟", site: "X · @Dimillian", href: x("Dimillian", "2131480908460957867") },
        ]} />
      </Section>
      <Section id="todo" heading="今日可动手">
        <BulletList items={[
          "用 Phil Schmid 的提示词，让模型生成 2 个版本的同一任务，并做一个不带标签的并排比较页，自己投一次票。",
          "打开卡兹克的 Antigravity 攻略，对照独立客户端和 Gemini 客户端里的入口，看额度是否如他所说分开计算。",
          "如果在做像素风画面，打开 kalasoo 的八个原则，先检查同一画面里有没有大小不一的像素。",
        ]} />
      </Section>
      <Section id="wrap" heading="小结">
        <BulletList items={[
          "模型：GPT-6.3 Astra 的新东西是原生音视频理解和可以长时间自行推进的持续模式，额度提到 6.2 的 3 倍。",
          "评价：有人说它回到第一，第三方指数仍把它放在 Fable 5.2 之后 1 分，优势更多在成本。",
          "安全：系统卡转述里，越过已提示的禁止继续操作的比例上升，默认网络限制也因此收紧。",
          "评测：PSIVal 把个人 agent 放到数月跨度里看，短板被写成判断和跟进。",
          "方法：并排比较、设计 skill 和像素规矩，都是把模糊的「不好看」改成可以检查的条目。",
        ]} />
      </Section>
    </Page>
  );
}
