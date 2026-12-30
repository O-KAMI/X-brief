import { Page, Section, Text, CodeBlock, Image, Status, LinkCards, Fragment, TableOfContents, Quote, Rows } from "grok/canvas";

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
  voices?: { who: string; line: string; href: string }[];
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
      {(it.voices || []).map((v) => (
        <Quote key={v.href + v.who} cite={v.who}>{v.line}</Quote>
      ))}
      {(it.code || []).map((c, i) => (
        <Fragment key={i}>
          <CodeBlock maxHeight={520}>{c.text}</CodeBlock>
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

const potetoImgs = [
  { src: "asset:poteto-1.jpg", alt: "三个 Grok Build Projects 汇入 main，没有 PR", ratio: "1200/675", caption: "@poteto 配图 1：Coordinator、Feature Engine、Performance Engine" },
  { src: "asset:poteto-2.png", alt: "7 天 4,654 次提交落到 main", ratio: "1200/675", caption: "@poteto 配图 2：Velocity" },
  { src: "asset:poteto-3.jpg", alt: "7 天的验证与缺陷拦截统计", ratio: "1200/675", caption: "@poteto 配图 3：Substance" },
  { src: "asset:poteto-4.jpg", alt: "7 天启动 67,223 个并行云端 agent", ratio: "1200/675", caption: "@poteto 配图 4：Agents" },
];

const ai: Item[] = [
  {
    id: "codex-reset",
    who: "@thsottiaux",
    tags: ["官方"],
    title: "Codex：先说 4pm PST 前重置，随后说明天还会再重置",
    take: "thsottiaux 写「We thought about shipping some spyware, but instead we're going to stick to the script and ship a reset by 4pm PST. Enjoy.」约两小时后，他回复「We will reset again tomorrow」。",
    why: "前一条收藏 3275、点赞 74598。dotey 引用后问「这 Codex 重置也不预告一下，那明天还重置吗？」dkundel 引用后一条，写「Another Codex reset incoming!」开头那句 spyware 是玩笑式对比，接的是昨天 Umber Finch 的讨论，原帖没有说 Codex 要发布监控功能。",
    bg: "4pm PST 是太平洋标准时间下午 4 点，对应上海时间次日早上 8 点。前一条发于上海时间 12 月 29 日 07:03，当时的 4pm PST 指 12 月 28 日太平洋时间下午 4 点。后一条发于上海时间 12 月 29 日 08:58，其中的 tomorrow 按发帖日算是 12 月 30 日。截至本次抓取，没有看到他再发帖确认这次「明天」的重置已经完成。",
    voices: [
      { who: "@thsottiaux", line: "We thought about shipping some spyware, but instead we're going to stick to the script and ship a reset by 4pm PST. Enjoy.", href: x("thsottiaux", "2137685978311720999") },
      { who: "@thsottiaux", line: "We will reset again tomorrow", href: x("thsottiaux", "2137714741552595054") },
      { who: "@dotey", line: "这 Codex 重置也不预告一下，那明天还重置吗？", href: x("dotey", "2137712075468353798") },
    ],
    links: [
      { title: "ship a reset by 4pm PST", site: "X · @thsottiaux", href: x("thsottiaux", "2137685978311720999") },
      { title: "We will reset again tomorrow", site: "X · @thsottiaux", href: x("thsottiaux", "2137714741552595054") },
      { title: "dotey：那明天还重置吗", site: "X · @dotey", href: x("dotey", "2137712075468353798") },
      { title: "dkundel：Another Codex reset incoming", site: "X · @dkundel", href: x("dkundel", "2137802625462522134") },
    ],
  },
  {
    id: "gemini-code",
    who: "@dotey",
    tags: ["转述"],
    title: "谷歌披露：测试环境里 Gemini 4 Hydrogen 和 Carbon 的代码副本被拷走",
    take: "dotey 写，谷歌 12 月 29 日披露，有人在 12 月 24 日和 25 日利用员工凭证漏洞，闯进它的云端测试环境，拷走了 Gemini 4 Hydrogen 和 Gemini 4 Carbon 的代码副本。谷歌博客和 Alphabet 交给美国证监会的 8-K 通篇只写「代码副本」，没提「权重」，既没说丢了，也没说没丢。",
    why: "这是安全事件，不是新模型发布。关心的是代码和权重要分开看：公开材料按 dotey 的核对，只写了代码副本。",
    bg: "8-K 是美国上市公司向证监会提交的重大事项报告。Gemini 4 Hydrogen 和 Gemini 4 Carbon 是帖子里点名的两个模型名。",
    links: [
      { title: "谷歌披露 Gemini 4 代码副本被拷走", site: "X · @dotey", href: x("dotey", "2137993430240219217") },
    ],
  },
  {
    id: "antigravity-updates",
    who: "@antigravity",
    tags: ["官方"],
    bulou: true,
    title: "Antigravity：网页和桌面同时上线四项更新",
    take: "Antigravity 官方列出四项：远程 agent 的增强文件查看器进入 Antigravity 应用；网页上可以把远程对话 Fork 到新沙箱，保留进行中的代码和文件，让两个 agent 并行；远程网页对话里可以交互使用 MCP Apps；Marketplace 插件在桌面和网页之间同步。带 hooks 的同步插件在桌面激活前会停下来等本地确认。",
    why: "关注流里这天更多在谈额度重置。这四项是产品更新，关注和列表里没有出现同一条，所以补漏。帖子说个人 Google 账号在网页和最新应用里可用；增强文件查看器也已对 Workspace 和 Enterprise 的应用开放。",
    bg: "MCP Apps：让 MCP 插件返回可交互的界面，而不只是 JSON 或纯文本。Fork 在这里指把当前远程会话复制成一份新的沙箱会话。",
    img: [{ src: "asset:antigravity.jpg", alt: "Antigravity 四项网页与桌面更新的配图", ratio: "1200/675", caption: "@antigravity：Four updates across web & desktop" }],
    links: [
      { title: "Four new updates are live across web and desktop", site: "X · @antigravity", href: x("antigravity", "2138005673271075090") },
    ],
  },
  {
    id: "openai-sound",
    who: "@OpenAIDevs",
    tags: ["官方"],
    title: "OpenAI Devs：用声音生成和 GPT-6.3 Astra 给虚拟世界配声",
    take: "OpenAI Devs 问怎样让虚拟世界听起来真实，并说他们用声音生成和 Codex 里的 GPT-6.3 Astra，给失重泳池、国际空间站复原和阿尔卑斯山翼装飞行游戏做了声景。后续帖给出做法：为单个声音写提示、模拟空间声学，并把音乐和音效对上画面动作。",
    why: "Dimillian 引用并说，想了解新的声音生成能力，可以看他们写的长说明。",
    bg: "GPT-6.3 Astra：帖子里用于 Codex 的模型名。声景指一个场景里的环境声、音效和音乐。",
    links: [
      { title: "What does it take to make a virtual world sound real?", site: "X · @OpenAIDevs", href: x("OpenAIDevs", "2137989116163707147") },
      { title: "怎样为单个声音写提示并同步画面", site: "X · @OpenAIDevs", href: x("OpenAIDevs", "2137989118311170332") },
      { title: "Dimillian 引用", site: "X · @Dimillian", href: x("Dimillian", "2137991329305235613") },
    ],
  },
  {
    id: "poteto-stats",
    who: "@poteto",
    tags: ["一手亲历"],
    title: "poteto：新项目由 Grok Build 里的多个 Projects 协作，并给出 7 天统计",
    take: "poteto 说新项目全部由 Grok Build 管理。她仍深度参与主协调 Project，负责研究和判断方向。这个 Project 再管另外 2 个 Projects，其中一个她叫 Perf Demon；另外还有 4 个人也在这些 Projects 里。她说 skill 和非结构化文字很少，更多是机械约束和很靠前的检查。更多细节以后再分享。",
    why: "这是昨天那条 3 个 skill 的后续，收藏 7877。配图写明三个 Projects 协作、没有 PR、直接进 main。Velocity 图写 7 天有 4,654 commits landed on main，99.98% clean，1 revert。Agents 图写 7 天启动 67,223 个并行云端 agent。这些数字以图上文字为准。",
    bg: "Grok Build Projects：帖子里用来分工协作的项目单元。Shift Left 指把检查尽量提前到更早的环节。",
    img: potetoImgs,
    links: [
      { title: "some fun stats from my new project", site: "X · @poteto", href: x("poteto", "2137749795133354178") },
      { title: "昨天的 3 个 skill", site: "X · @poteto", href: x("poteto", "2137630422595231887") },
    ],
  },
];

const tutorials: Item[] = [
  {
    id: "khazix-workflow",
    who: "@Khazix0918",
    tags: ["一手亲历"],
    title: "Khazix：把一年里迭代过的 AI 短视频工作流完整写出来",
    take: "文章标题是「毫无保留地分享一下，我们折腾了一整年的AI+短视频的全套工作流。」作者说，一年前一分半的视频一天做完已是极限；现在同类四五分钟的视频，有时一天能做完。主要变化是动效大多交给 AI 用代码完成，做产品教程时甚至可以不录屏。",
    why: "收藏 3229。miles_mazy 引用并给了一段可直接转给模型的话，要求按文中的四类画面、素材处理和代码动效，结合自己的方向搭一套流程。流程本身分脚本、粗剪、AI 视频素材、代码动效和审片。",
    bg: "B-roll：口播之外用来辅助理解或烘托气氛的画面。LUT 是查找表，用来把一种色调映射成另一种。",
    links: [
      { title: "AI+短视频的全套工作流", site: "X · @Khazix0918", href: x("Khazix0918", "2137783884465201645") },
      { title: "miles_mazy 引用", site: "X · @miles_mazy", href: x("miles_mazy", "2137800785282933074") },
    ],
  },
  {
    id: "tokens-task",
    who: "@thsottiaux",
    tags: ["官方"],
    title: "thsottiaux：不要比一百万 token 的价格，要比完成一次任务的成本",
    take: "他用同一句「お誕生日おめでとう / Happy birthday.」举例：27 bytes，GPT-3 是 14 tokens，GPT-4 是 9 tokens。文字没变，读它的机器变了，所以没有通用的 token。接着说，就算 tokenizer 相同，一个模型可能用 1,000 tokens 解决问题，另一个用 10,000，第三个用 500 却做错并让你重来。再加上推理、工具调用、重试和 agent 循环，便宜的一百万 token 未必便宜。",
    why: "收藏 2519。这是一条关于计价口径的说明，不是新的价格表。",
    bg: "tokenizer 是把文本切成 token 的规则。不同模型的切法可以不同，所以同样的字数不一定对应同样的 token 数。",
    voices: [
      { who: "@thsottiaux", line: "You've been asking how much a token costs. You should be asking how much it costs to successfully complete a task.", href: x("thsottiaux", "2137718503365054966") },
    ],
    links: [
      { title: "token rabbit hole", site: "X · @thsottiaux", href: x("thsottiaux", "2137718503365054966") },
      { title: "线程开头：red pill", site: "X · @thsottiaux", href: x("thsottiaux", "2137716780995125550") },
    ],
  },
  {
    id: "miles-gemini",
    who: "@miles_mazy",
    tags: ["转述"],
    title: "miles_mazy：用 11 张图整理怎样用满 Gemini Pro 和 Ultra",
    take: "miles_mazy 写「Google 官方亲自下场！！！」并让人学怎样彻底用满 Gemini Pro 和 Ultra。配图标题是「别白交月费：如何把 Gemini Pro 和 Ultra 彻底榨干」，页脚写「Gemini 会员榨干全攻略」。图上没有单独署名 Google。",
    why: "收藏 762。图里把一份订阅拆成对话、Notebook、Flow、Antigravity、云盘和 YouTube 等资源，并比较 Pro、Ultra 5x 和 Ultra 20x。第三张提醒不要把重活都塞进 Gemini App 的同一个窗口，以免碰到 5 小时滑动窗口限额。",
    img: [
      { src: "asset:miles-gemini-1.jpg", alt: "别白交月费：如何把 Gemini Pro 和 Ultra 彻底榨干，封面", ratio: "720/1200", caption: "@miles_mazy 配图 1/11" },
      { src: "asset:miles-gemini-2.jpg", alt: "Pro、Ultra 5x、Ultra 20x 对照表", ratio: "720/1200", caption: "@miles_mazy 配图 2/11" },
      { src: "asset:miles-gemini-3.jpg", alt: "主对话、深度研究和后台任务怎么分工", ratio: "720/1200", caption: "@miles_mazy 配图 3/11" },
    ],
    links: [
      { title: "教你如何彻底榨干 Gemini Pro 和 Ultra", site: "X · @miles_mazy", href: x("miles_mazy", "2137717704232706408") },
    ],
  },
  {
    id: "tinyasr",
    who: "@ameliax111",
    tags: ["一手亲历"],
    title: "ameliax111：在 M5 Pro 上实测 TinyASR 和另外几款离线转写",
    take: "她说刷屏的 36 MB 离线转文字 TinyASR，在 M5 Pro 上和 Qwen3-ASR、SenseVoice、Whisper 等同台实测，一共六款。浏览器跑出 145× 确实猛，但网页默认 beam=1 加上小模型短板，中文常翻车，而且是 GPL-3.0。她的选型是：中文主力选 Qwen3-ASR 0.6B，纯 CPU 选 SenseVoice，死卡极轻网页再看 TinyASR。",
    why: "这是实测后的选型，不是发布公告。图上还写了若要用 TinyASR，先把网页 beam 提到 4。",
    bg: "ASR 是自动语音识别。beam 是解码时保留的候选路径数。CER 是字错误率。GPL-3.0 是一种要求衍生作品同样开源的许可证。",
    img: [
      { src: "asset:amelia-asr-1.jpg", alt: "TinyASR 与其他开源转写模型的中文错误率对比", ratio: "900/1200", caption: "@ameliax111 配图 1/6" },
      { src: "asset:amelia-asr-6.jpg", alt: "2026 端侧 ASR 实战选型手册", ratio: "900/1200", caption: "@ameliax111 配图 6/6" },
    ],
    links: [
      { title: "TinyASR 六款同台实测", site: "X · @ameliax111", href: x("ameliax111", "2137858700127998085") },
    ],
  },
];

const prompts: Item[] = [
  {
    id: "podcast-digest",
    who: "@dotey",
    tags: ["一手亲历"],
    title: "dotey：用 Open Artifacts 把播客视频做成中文摘要和文稿",
    take: "dotey 说，如果更喜欢文字版的播客视频摘要，可以安装 Open Artifacts 插件，用播客精华摘要模板。默认生成一份精华摘要和一份精华文稿，并自动把视频截图放进正文，尤其是幻灯片。他写配合 Antigravity + Gemini Neon 效果最佳。",
    why: "收藏 467。另一条长文是他用这套模板整理的 Luca Ferrari 访谈实录，可以对照看产出长什么样。",
    code: [
      {
        text: "/open-artifacts podcast-digest@open-artifacts 【Video URL, subtitle or transcript】 Output language: Simplified Chinese",
        note: "中文：安装插件后输入这行，把占位符换成 YouTube 链接、字幕或文字稿，并指定输出为简体中文。",
      },
    ],
    img: [
      { src: "asset:dotey-podcast-1.jpg", alt: "Open Artifacts 播客摘要文档界面", ratio: "1199/1082", caption: "@dotey 配图 1/4" },
    ],
    links: [
      { title: "Open Artifacts 播客精华摘要模板", site: "X · @dotey", href: x("dotey", "2137684072419696924") },
      { title: "示例：Luca Ferrari 访谈全本实录", site: "X · @dotey", href: x("dotey", "2137804473707757581") },
      { title: "Open Artifacts 插件", site: "GitHub", href: "https://github.com/openartifactsai/open-artifacts" },
    ],
  },
  {
    id: "hyperreal-prompt",
    who: "@jankrom123 · @Dimillian",
    tags: ["自报"],
    title: "jankrom123：一段让 Codex 通宵把游戏做得更写实的长提示词",
    take: "作者写「codex reset happening again tomorrow」，并给出一段让 Codex 通宵提高游戏写实程度的提示词。他写明这会烧掉很多 token，但很快会重置。Dimillian 引用时写「How to tokenmaxx hyperrealism and bankrupt tibo」。",
    why: "原帖收藏 2094。提示词要求三个独立子 agent 按多项标准打分，并循环运行、截图、对比、保留改进、撤回退步。作者没有在这条帖里展示跑完后的结果。",
    code: [
      {
        text: "I'm going to sleep. You have the night. I want to wake up and genuinely question how the hell you accomplished what you did.\n\nYour objective is to take this game to an absolutely ridiculous level of hyperrealism, photorealism, immersion, visual fidelity, and gameplay quality.\n\nMANDATORY COUNCIL OF THREE\nSpawn three independent subagents to act as an extremely critical review council.\n\nMANDATORY ITERATIVE HILL CLIMBING\nRun the game, critique it, implement, compare against the previous best and real-world references, retain improvements, revert regressions.\n\nDo not simply read the code and assume something looks good. RUN IT. LOOK AT IT. PLAY IT. LISTEN TO IT. MEASURE IT.\n\nThe target is unanimous 10/10 across every category from all three council members. Never fabricate approval or claim a result you haven't verified.",
        note: "中文：这是原提示词的节选，不是全文。完整原文在原帖。意思是让 Codex 夜里持续改游戏，由三个评审子 agent 按写实、光照、物理、声音、性能等项打分，并且必须实际运行和对照，不能只看代码就说好看。",
      },
    ],
    links: [
      { title: "copy and paste this prompt into codex", site: "X · @jankrom123", href: x("jankrom123", "2137807115720765486") },
      { title: "Dimillian 引用", site: "X · @Dimillian", href: x("Dimillian", "2137809805611786392") },
    ],
  },
];

const saved: Item[] = [
  {
    id: "greg-marketing",
    who: "@gregisenberg",
    tags: ["自报"],
    title: "gregisenberg：免费放出一段 2 小时的 marketing engineer 课程",
    take: "gregisenberg 写「how to become a top 1% marketing engineer (using ai agents + open source to grow your business)」，并说这是 2 hour crash course，免费放出。帖子本身是视频。",
    why: "收藏 6909，高于点赞 3034。适合想看 agent 加开源工具怎么用于增长的人，但这里没有逐段核对视频内容。",
    links: [
      { title: "2 hour crash course", site: "X · @gregisenberg", href: x("gregisenberg", "2137705438259085554") },
    ],
  },
  {
    id: "paseo",
    who: "@moboudra · @dotey",
    tags: ["一手亲历"],
    title: "Paseo 作者回顾第一年：dotey 认为架构轻，适合二次开发",
    take: "moboudra 说，2025 年 9 月开始做 Paseo，起初是散步时用手机和 agent 说话的小应用。一年后他写到 29k+ GitHub stars、1,200+ plugins，以及 opt-in relay 上约 38k concurrent daemons。接下来他打算保持核心小、做原生 GPUI 客户端、把 daemon 当基础设施、做多人协作，并把 Hub 工作流移到 daemon。",
    why: "dotey 说 Paseo 做得相当好，自己最早在 BaoCut 里加入多 Agent、直接用系统本地 Agent，就是借鉴 Paseo。他认为架构轻、设计合理，适合二次开发，或用它的内核做自己的 Agent 编排应用。ameliax111 也引用并说这是她 2026 年最爱的产品之一。",
    bg: "Paseo：用来从手机或其他客户端指挥本机或远程 agent 的开源工具。daemon 是在后台持续运行的进程。",
    links: [
      { title: "Paseo 第一年回顾", site: "X · @moboudra", href: x("moboudra", "2137918700288159807") },
      { title: "dotey：Paseo 做的相当好", site: "X · @dotey", href: x("dotey", "2137948729605075168") },
      { title: "ameliax111 引用", site: "X · @ameliax111", href: x("ameliax111", "2137949881033768967") },
    ],
  },
  {
    id: "swyx-games",
    who: "@swyx",
    tags: ["一手亲历"],
    title: "swyx：High Value Games，哪些游戏更值得把时间投进去",
    take: "swyx 发了一篇题为 High Value Games 的文章。他区分消磨时间的游戏和更能训练判断的游戏，并讨论不完全信息、实时对抗、长期协作和建造类玩法。文章写于 2026 年一次短暂写作静修，建议在 swyx.io/games 阅读。",
    why: "收藏 177。morluto 和 philipkiely 都接了这篇。它不是模型发布，但是圈内在讨论怎样选择值得投入的事。",
    links: [
      { title: "High Value Games", site: "X · @swyx", href: x("swyx", "2137760380344770781") },
    ],
  },
];

export default function App() {
  return (
    <Page
      lang="zh-Hans"
      width="column"
      title="X 早报 · 2026-12-30"
      summary="过去 24 小时：thsottiaux 说会在 4pm PST 前重置 Codex，随后又说明天还会再重置；谷歌披露测试环境里两款 Gemini 4 模型的代码副本被拷走。另有 Khazix 的 AI 短视频工作流、poteto 的项目统计，以及一段给 Codex 的通宵写实提示词。"
    >
      <TableOfContents
        title="目录"
        items={[
          { label: "今日要点", id: "top" },
          { label: "AI", id: "ai" },
          { label: "教程与干货", id: "tutorials" },
          { label: "提示词与命令", id: "prompts" },
          { label: "值得收藏", id: "saved" },
          { label: "今日可动手", id: "do" },
          { label: "小结", id: "end" },
        ]}
      />

      <Section id="top" heading="今日要点">
        <Rows
          rows={[
            { title: "Codex 连续两句谈到重置", detail: "thsottiaux 先说会在 4pm PST 前重置，随后回复明天还会再重置。截至抓取，没有看到他确认后一次已经完成。" },
            { title: "Gemini 4 两款模型的代码副本被拷走", detail: "dotey 核对谷歌博客和 8-K：公开文字写的是代码副本，没有写权重丢了或没丢。" },
            { title: "Antigravity 上线四项网页和桌面更新", detail: "文件查看、远程对话分叉、可交互的 MCP Apps，以及插件同步。关注流里没有同一条，标为补漏。" },
            { title: "Khazix 公开一年的 AI 短视频工作流", detail: "画面分成口播、实拍、AI 视频和代码动效。动效改由代码完成后，制作时间明显缩短。" },
            { title: "poteto 给出新项目 7 天统计", detail: "项目由 Grok Build 里的多个 Projects 协作。配图写 4,654 次提交落到 main，并启动 67,223 个并行云端 agent。" },
          ]}
        />
      </Section>

      <Section id="ai" heading="AI">
        {ai.map(card)}
      </Section>
      <Section id="tutorials" heading="教程与干货">
        {tutorials.map(card)}
      </Section>
      <Section id="prompts" heading="提示词与命令">
        {prompts.map(card)}
      </Section>
      <Section id="saved" heading="值得收藏">
        {saved.map(card)}
      </Section>

      <Section id="do" heading="今日可动手">
        <Rows
          rows={[
            { title: "用 Open Artifacts 转一条播客", detail: "安装插件后，把 dotey 给的那行提示词里的占位符换成 YouTube 链接，看摘要和文稿是否带上截图。" },
            { title: "读 Khazix 的短视频工作流", detail: "先看四类画面怎么分工，再决定哪些镜头该实拍、哪些交给代码动效。" },
            { title: "打开 Paseo 仓库看架构", detail: "对照 dotey 的评价，看它怎样接本地 Agent，是否适合拿来做自己的编排。" },
          ]}
        />
      </Section>

      <Section id="end" heading="小结">
        <Text>额度方面，thsottiaux 明确写了会在 4pm PST 前重置，并说明天还会再重置。后一次是否已经发生，这次没有看到他的确认。</Text>
        <Text>安全方面，谷歌披露的是测试环境中的代码副本。dotey 指出公开材料没有回答权重有没有一起被拿走。</Text>
        <Text>产品更新里，Antigravity 的四项网页和桌面改动来自官方账号，作为补漏收录。OpenAI Devs 则展示了给虚拟世界配声的做法。</Text>
        <Text>能直接用的是 Khazix 的工作流、dotey 的播客摘要提示词，以及 jankrom123 那段通宵改游戏的提示词。今天没有足够重复输出、值得新推荐的未关注作者。圈外没有同时满足增长或广泛转发、且未被上面覆盖的帖子。</Text>
      </Section>
    </Page>
  );
}
