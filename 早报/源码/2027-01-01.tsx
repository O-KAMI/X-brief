import { Page, Section, Text, CodeBlock, Image, Status, LinkCards, Fragment, Quote, BulletList } from "grok/canvas";

type Tag = "官方" | "一手亲历" | "转述" | "自报" | "传闻" | "补漏";
type L = { title: string; site?: string; href: string };
type Item = {
  id: string;
  who: string;
  tags: Tag[];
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

const ai: Item[] = [
  {
    id: "grok-5",
    who: "@SpaceXSI · @elonmusk · @poteto",
    tags: ["官方", "一手亲历"],
    title: "Grok 5 进入封闭测试：官方称工程基准超过其他已公开前沿模型",
    take: "SpaceXSI 写道：Grok 5 在真实的 SpaceX 与 Tesla 工程基准上超过其他前沿模型，Artificial Analysis 得分 60，并称这让 SpaceX 进入前三的 Super Intelligence 公司。更早一条来自 elonmusk：新模型在部分真实 Tesla/SpaceX 工程基准上超过所有已公开发布的前沿模型，因此叫 Grok 5；beta 已向少数用户开放，用来收集仍需打磨的问题。",
    why: "poteto 引用官方帖，写自己从去年起几乎一直把 Claude 当日常主力，几个月前第一次换成 Neon；Grok 5 是她第一次把日常主力和 swarm 都换到 Grok。她同时写：不想过度吹，这是基于自己项目上的私人评测，并请大家等团队把服务做稳。她随后展示用 Grok 5 做的 3D 场景：实时 60 fps 或更高、0 依赖，每个场景由模型写自己的引擎，全部用代码完成。SpaceX 转了官方发布帖。",
    bg: "Artificial Analysis：第三方模型评测机构。帖中的 60 是该机构分数，按官方原话记录。封闭测试：目前不是所有人都能用。",
    img: [{ src: "asset:poteto-grok5.jpg", alt: "poteto 用 Grok 5 做的 3D 场景视频截图", ratio: "1200/675", caption: "@poteto 的 Grok 5 三维场景，视频截图" }],
    links: [
      { title: "SpaceXSI：Grok 5 工程基准与得分 60", site: "X · @SpaceXSI", href: x("SpaceXSI", "2138737888007487986") },
      { title: "elonmusk：开放少数用户测试 Grok 5 beta", site: "X · @elonmusk", href: x("elonmusk", "2138440381725319215") },
      { title: "poteto：第一次把日常主力换成 Grok", site: "X · @poteto", href: x("poteto", "2138741377047372157") },
      { title: "poteto：Grok 5 做的实时 3D 场景", site: "X · @poteto", href: x("poteto", "2138743424945881331") },
    ],
  },
  {
    id: "codex",
    who: "@thsottiaux",
    tags: ["官方"],
    title: "Codex：道歉、预告再一次额度重置，并说明关掉分析后仍上传过 Git diff",
    take: "thsottiaux 道歉：十二月连续发布 GPT-6.3 Astra、原生音视频理解、Codex Persistent mode、Skydive、GPT-Live-1.2 和 GPT-Ada，透明度不够。他写曾给 Astra 3X 用量，后来发现这个数字随使用下降，并多次介入。额度是否重置由人决定，这次是他。日志显示限额在他关掉之前按设计工作。宣布“今年最后一次重置”时，他已经安排了另一次。随后一条只写「5pm PST」。",
    why: "dotey 和 op7418 都引用了道歉帖。dotey 写“明天 Codex 有一次额度重置”。op7418 写 Tibo 在宣布最后一次重置时已经安排好另一次，时间落在美国时间 31 号白天或零点，也就是上海这边明天下午前。另一条官方说明：如果在 Codex 里关掉训练，服务器不会用你的数据训练，这次也确认遵守了。但六月 Codex 应用有一个 bug：即使关掉 analytics，一轮结束后仍会把本地代码改动发到服务器。处理 Git diff 的路径和其余 analytics 不同，漏掉了检查。数据到达服务器后没有被使用。该功能已关闭，服务器会丢弃这些事件，并在重构设置，避免单项功能绕过开关。之后会审计是否还有遗漏，并公布打开设置时本应收集的 analytics 清单。",
    bg: "5pm PST 是太平洋标准时间下午 5 点，对应上海时间 1 月 1 日上午 9 点。这条本身没有写 reset，回复里多人在等重置，所以只把它当作时间提示，不写成已经完成。",
    links: [
      { title: "thsottiaux：道歉并说明已安排另一次重置", site: "X · @thsottiaux", href: x("thsottiaux", "2138488687654748540") },
      { title: "thsottiaux：5pm PST", site: "X · @thsottiaux", href: x("thsottiaux", "2138759663550452084") },
      { title: "thsottiaux：Git diff 与 analytics 设置", site: "X · @thsottiaux", href: x("thsottiaux", "2138705110570336332") },
      { title: "dotey：明天 Codex 有一次额度重置", site: "X · @dotey", href: x("dotey", "2138491208376729678") },
      { title: "op7418：另一次重置的时间判断", site: "X · @op7418", href: x("op7418", "2138489756262756372") },
    ],
  },
  {
    id: "qwen-audio",
    who: "@Alibaba_Qwen",
    tags: ["官方", "补漏"],
    title: "Qwen-Audio-4：实时语音、识别和合成拆成三个模型",
    take: "阿里发布 Qwen-Audio-4 系列。Live 是原生全双工模型，边听边说，对话和执行任务并行。ASR 支持 153 种语言的多模态上下文识别，带实时说话人分离、视觉上下文和可控文本润色。TTS 支持 138 种语言，可分别控制音色和说话风格。",
    why: "关注列表和 AI 列表里没有出现这条，按补漏收入。官方随后分别写：ASR 在 AA-WER 语音转文字榜排第 1，词错误率 1.58%；TTS 在两个 Speech Arena 英文榜都排第 1；Live 在 Artificial Analysis 语音到语音指数排第 5，在 τ-Voice 2.0 排第 1。这些名次是官方自述。",
    bg: "全双工：双方可以同时说话，不必等对方说完。AA-WER：词错误率评测，越低越好。",
    links: [
      { title: "Alibaba_Qwen：发布 Qwen-Audio-4 系列", site: "X · @Alibaba_Qwen", href: x("Alibaba_Qwen", "2138470285439598687") },
      { title: "Alibaba_Qwen：ASR 词错误率 1.58%", site: "X · @Alibaba_Qwen", href: x("Alibaba_Qwen", "2138511056800755952") },
      { title: "Alibaba_Qwen：TTS 英文榜第 1", site: "X · @Alibaba_Qwen", href: x("Alibaba_Qwen", "2138474505819578682") },
    ],
  },
  {
    id: "river",
    who: "@river_ai_inc · @NVIDIAAI",
    tags: ["官方"],
    title: "River-1-Base：2.66T 参数的开放权重基座模型",
    take: "River AI 发布 River-1-Base：2.66T 参数，其中 52.8B 激活，上下文 1M，从零预训练。官方称它超过他们测过的其他开放模型。训练用了 2,304 张 NVIDIA GB300，路由专家稀疏度 96:1，MFU 57%。项目由公司里 4 人从零做了 60 天。",
    why: "NVIDIAAI 引用并祝贺 River AI，写它是在 NVIDIA GB300 上从零预训练的。这是开放权重，不是对话成品；官方说这只是热身，后面还有模型结果。",
    bg: "开放权重：模型参数可下载，不等于一定有可直接聊天的版本。MFU：模型算力利用率，衡量训练时硬件被用满的程度。激活参数：每次推理实际用到的参数量。",
    links: [
      { title: "River AI：发布 River-1-Base", site: "X · @river_ai_inc", href: x("river_ai_inc", "2138699333369495631") },
      { title: "NVIDIAAI 的引用", site: "X · @NVIDIAAI", href: x("NVIDIAAI", "2138703305237041183") },
    ],
  },
  {
    id: "optimus",
    who: "@dotey",
    tags: ["转述"],
    title: "Optimus Gen 3：两台机器人自主踢足球的首段视频",
    take: "dotey 转述：特斯拉 12 月 31 日放出 Optimus Gen 3 的首段视频，两分半钟，两台机器人在草地上一对一踢足球，会跑动、带球、防守，还会穿裆过人。特斯拉强调画面里全是机器人自主完成，没有人遥控，只靠机身摄像头和自带 AI 芯片。",
    why: "除了踢球，两台机器人还合力抬起一张三人沙发，放下，绕过去互换位置，再抬起来。另一段里工程师把红色小球放到地上，机器人第一次没抓住，挪了挪脚，第二次才捡起来。特斯拉把这次失手留在片子里。更接近实际工作的是理货：从货架拿水果、果汁盒，放进蓝色筐。工程师承认还有提升空间。",
    links: [
      { title: "dotey：Optimus Gen 3 足球视频说明", site: "X · @dotey", href: x("dotey", "2138734557658513498") },
      { title: "TheHumanoidHub：被引用的原帖", site: "X · @TheHumanoidHub", href: x("TheHumanoidHub", "2138704190499324111") },
    ],
    img: [{ src: "asset:optimus.jpg", alt: "Optimus Gen 3 视频截图", ratio: "1200/675", caption: "@dotey 引用的 Optimus 视频截图" }],
  },
  {
    id: "unsloth",
    who: "@berryxia",
    tags: ["转述"],
    title: "Unsloth Creative Studio：图片、视频和音频生成放进同一个本地桌面应用",
    take: "berryxia 介绍 Unsloth 发布的免费开源 Creative Studio，把图片、视频和音频生成放进同一个桌面应用，Mac、Windows、Linux 都能用。她写它能让 12GB 显存跑一个约 53GB 的本地视频模型，代价是显卡装不下的部分靠系统内存补上。",
    why: "她列出的能力包括：用 FLUX.3、Qwen-Image 等模型生成和编辑图片；用 MiniMax-H3 或 LTX-2.5 把图片变成带声音的视频；用 Kokoro、PocketTTS 生成语音。她转述官方文档：一块显存限制为 12GB 的 RTX 5060 Ti，用 Fast FP8 生成一段 5.2 秒、864×480 的 MiniMax-H3 视频，约需 2.7 分钟，并注明这是特定配置下的数据。官方建议在 Linux 下使用 12GB～16GB 显存的 Fast FP8 配置时，准备约 40GB 可用内存，整机推荐 64GB。",
    img: [{ src: "asset:unsloth.jpg", alt: "Unsloth Creative Studio 演示视频截图", ratio: "1200/675", caption: "@berryxia 帖中的演示视频截图" }],
    links: [
      { title: "berryxia：Unsloth Creative Studio", site: "X · @berryxia", href: x("berryxia", "2138427790752202964") },
      { title: "berryxia：产品、仓库和测试数据链接", site: "X · @berryxia", href: x("berryxia", "2138427794669642036") },
    ],
  },
];

const tutorials: Item[] = [
  {
    id: "remy",
    who: "@dotey",
    tags: ["转述"],
    title: "Remy Gaskell 对谈实录：搭建个人 AI 操作系统",
    take: "dotey 发了一篇 X 文章，整理 Open Residency 上 Remy Gaskell 的对谈：非技术背景的人如何走出聊天框，搭一套能全天运转的个人 AI 操作系统。",
    why: "文章概括的主线是：不必自己造智能体，也不必追逐单一最强模型；拉开日常效率差距的，是像给新员工入职一样配齐上下文、工具和技能。文中提到用本地 Markdown（CLAUDE.md、context/ 和 memory）保存业务记忆，以及 MCP、技能手册和目录结构。收藏 604，适合想把 agent 从聊天变成固定工作台的人。",
    bg: "MCP：让模型连接外部工具和数据的协议。",
    links: [
      { title: "dotey：Remy Gaskell 对谈实录", site: "X · @dotey", href: x("dotey", "2138570246747234407") },
    ],
  },
  {
    id: "nedo",
    who: "@EianLu",
    tags: ["一手亲历"],
    title: "NeDO：开源布料运动计算，和 Blender 自带布料对比",
    take: "EianLu 深度体验了大连理工大学和英伟达开源的 NeDO，用来计算布料运动，并和 Blender 自带布料做了对比。同样条件下，他写 NeDO 0 穿模，褶子又多又细，更接近大衣被风吹动的状态。",
    why: "后续补充：同一件大衣、同一阵风，NeDO 零穿模，Blender 在 8 秒穿模 2967 处。这个数字是他让 Claude 写脚本逐帧数出来的。他还写 NeDO 整个也就 11 万参数。回复里给出论文、官方代码、网页试玩和社区 Blender 插件。",
    img: [{ src: "asset:nedo.jpg", alt: "NeDO 与 Blender 布料对比视频截图", ratio: "960/540", caption: "@EianLu 的布料对比视频截图" }],
    links: [
      { title: "EianLu：NeDO 体验", site: "X · @EianLu", href: x("EianLu", "2138520031260791103") },
      { title: "EianLu：穿模计数补充", site: "X · @EianLu", href: x("EianLu", "2138582450460872716") },
      { title: "论文、代码和插件", site: "X · @EianLu", href: x("EianLu", "2138582509017612312") },
    ],
  },
  {
    id: "voicedive",
    who: "@KinGao476942 · @miles_mazy",
    tags: ["自报"],
    title: "VoiceDive：平替 SkyDive 的语音操控 Mac 工具开源",
    take: "KinGao476942 在 2026 年最后一天把平替版 SkyDive 开源，项目名 VoiceDive。作者写：不必开 500 美金的 ChatGPT Pro，没有每周时长限制，接上 OpenRouter API 就能用；实测一小时只需要几毛钱，不到一元人民币。安装包约 2 MB，支持 mac。",
    why: "miles_mazy 引用并写“太强了，这下不用 Tokens 额度焦虑了”。作者列出：按一次 Q + Space 用语音操作 Mac；本机语音回复，不消耗 token；窗口四周亮起蓝光表示正在操作哪个软件；本地记忆文档记住口头别名。作者也写目前综合聪明度大概做到官方六成。",
    bg: "SkyDive：OpenAI 的语音操作电脑功能，昨天的早报里 simonw 用它指挥过建模打印。",
    links: [
      { title: "KinGao476942：VoiceDive 开源", site: "X · @KinGao476942", href: x("KinGao476942", "2138541102932328810") },
      { title: "miles_mazy 的引用", site: "X · @miles_mazy", href: x("miles_mazy", "2138594013053862052") },
      { title: "VoiceDive 仓库", site: "GitHub", href: "https://github.com/KinGao294/voicedive" },
    ],
  },
  {
    id: "textbook",
    who: "@ameliax111",
    tags: ["一手亲历"],
    title: "把长文做成可打印风格教材的 skill",
    take: "ameliax111 做了一个给自己和 Manus 用的 skill，把长文整理成干净、偏印刷风格的教材。可以走 Tufte 式排版，也可以上传一张照片或卡通头像，让自己的火柴人在页边批注。",
    why: "她写这是她承诺分享的内容，也是 100 天挑战的第 1 天。仓库在 GitHub。",
    links: [
      { title: "ameliax111：长文转教材 skill", site: "X · @ameliax111", href: x("ameliax111", "2138530395620823461") },
      { title: "textbook-cards 仓库", site: "GitHub", href: "https://github.com/howoneai/textbook-cards" },
    ],
  },
];

const prompts: Item[] = [
  {
    id: "conviction",
    who: "@poteto",
    tags: ["一手亲历"],
    title: "一条用来追问建议把握的提示词",
    take: "poteto 分享她正在试的一条提示词，用来追问模型对自己建议有没有足够把握。",
    why: "截至抓取，这条点赞 17074、收藏 9363。Lonely__MH 把它译成：「你对自己的建议有十足的把握吗？你愿意为这些决定冒生命危险吗？」poteto 在回复里写，这也是可以拿去问队友的问题。",
    code: [{ text: "do you have high conviction in your recommendations? would you be willing to risk your life for these decisions?", note: "中文：你对自己的建议有十足的把握吗？你愿意为这些决定冒生命危险吗？" }],
    links: [
      { title: "poteto：new prompt i'm trying", site: "X · @poteto", href: x("poteto", "2138460115108057535") },
      { title: "Lonely__MH 的中文转述", site: "X · @Lonely__MH", href: x("Lonely__MH", "2138526427146584480") },
    ],
  },
  {
    id: "year-end-prompts",
    who: "@ameliax111",
    tags: ["一手亲历"],
    title: "Manus 同事在用的年终复盘提示词",
    take: "ameliax111 收集了 Manus 队友实际在用的 10 条年终复盘提示词，外加 5 个自动团队回顾流程。",
    why: "她举例：有人让模型用中文脏话把自己骂一顿；有人要一张“我怎么对待你、不要粉饰”的图；有人干脆把电脑交给 agent；也有人审计未读任务和额度记录，或做带四个 2027 预算情景的 12 章业务复盘。团队流程包括凌晨跑两遍的端到端测试、早上同步 Slack/GitHub、过滤噪音的决策卡片。她写中英文都有，可复制或一键运行。",
    links: [
      { title: "ameliax111：年终复盘提示词", site: "X · @ameliax111", href: x("ameliax111", "2138614477528670230") },
      { title: "提示词页面", site: "manusteamyearend.manus.space", href: "https://manusteamyearend.manus.space" },
    ],
  },
];

const hot: Item[] = [
  {
    id: "flashlight",
    who: "@jankrom123",
    tags: ["一手亲历"],
    title: "手电筒照到哪里，时间才在哪里流动",
    take: "jankrom123 做了一个游戏：只有手电筒照到的地方，时间才会流动。他写这是用 Astra 6.3 做的，模型从零用 C++ 写了游戏引擎和物理引擎。",
    why: "Dimillian 引用并只写了 “wow”。LinusEkenstam 和 op7418 也提到这个游戏。op7418 写：只有在角色手电筒照到的地方才会运动，物理效果相当顶。作者列出程序化水面粒子、最多 10 million 个水粒子的 GPU 流体、超过一百万个格子的体积火、刚体、植被、沙地变形，以及带硬件光线追踪的渲染管线。局部时间每秒计算 120 次，按到达各处的光量决定那里的时间快慢。截至再次抓取，原帖点赞 57182、收藏 19926。",
    links: [
      { title: "jankrom123：手电筒时间游戏", site: "X · @jankrom123", href: x("jankrom123", "2138474705061310571") },
      { title: "Dimillian 的引用", site: "X · @Dimillian", href: x("Dimillian", "2138512286163849529") },
      { title: "op7418 的评论", site: "X · @op7418", href: x("op7418", "2138581224855834645") },
    ],
  },
  {
    id: "khazix",
    who: "@Khazix0918",
    tags: ["一手亲历"],
    title: "2027，欢迎来到 AI 时代的乱纪元",
    take: "数字生命卡兹克在 2026 年最后一天发长文，题目是「2027，欢迎来到AI时代的乱纪元。」他写本来想做年终总结并展望 2027，推翻了无数次，因为站在今天完全不知道 2027 会怎样。",
    why: "文章按时间回顾 2026：OpenClaw、Seedance 2.0、GPT Image 2、AI 推翻埃尔德什单位距离问题中的猜想、GPT-6 Astra、Meta Muse、Claude Opus 5.5，以及 12 月 OpenAI 和 Anthropic 的联合声明等。收藏 651。适合当作一份中文圈对这一年的回顾，而不是预测清单。",
    links: [
      { title: "Khazix0918：2027，欢迎来到AI时代的乱纪元", site: "X · @Khazix0918", href: x("Khazix0918", "2138483403771240897") },
    ],
  },
  {
    id: "dankoe",
    who: "@thedankoe",
    tags: ["一手亲历"],
    title: "内向的人如何做个人品牌",
    take: "Dan Koe 发文章《How to build a personal brand as an introvert》。开篇写：如果不做个人品牌就会被落下，至少社交媒体上做个人品牌的人都在这么喊，他自己有时也这样。",
    why: "收藏 15747，是这一天关注列表里收藏最高的一条。Lonely__MH 给了一个用法：把文章交给 Hermes Agent、Grok bot、muse 或 Codex，整理成个人品牌技能，再建自己的资料库。",
    links: [
      { title: "thedankoe：How to build a personal brand as an introvert", site: "X · @thedankoe", href: x("thedankoe", "2138661934849540135") },
      { title: "Lonely__MH：把长文做成个人品牌技能", site: "X · @Lonely__MH", href: x("Lonely__MH", "2138680265140748345") },
    ],
  },
];

const saved: Item[] = [
  {
    id: "heuristics",
    who: "@xleaps",
    tags: ["一手亲历"],
    title: "启发式的胜利，是归纳偏置的胜利",
    take: "xleaps 写：最近很多人在展示用 coding agent 写启发式程序。他做过启发式搜索，也做过深度学习，认为这里看到的不是启发式的胜利，而是归纳偏置的胜利。那些超过神经网络的代码，只是装载归纳偏置的容器。",
    why: "dotey 转发了这篇。昨天的早报写过翁家翌的启发式学习，这篇是同一讨论里的另一种看法：短代码厉害，是因为它装进了针对问题的假设，而不是因为启发式本身取代了学习。",
    bg: "归纳偏置：学习系统事先带上的假设，决定它更容易学到哪一类规律。",
    links: [
      { title: "xleaps：启发式的胜利，是归纳偏置的胜利", site: "X · @xleaps", href: x("xleaps", "2138473442848411762") },
    ],
  },
  {
    id: "overnight",
    who: "@emollick",
    tags: ["一手亲历"],
    title: "半夜想到的点子，醒来前让 AI 做出来",
    take: "emollick 写：以前半夜有想法会先记下来，希望以后再做；现在他直接让 AI 在他醒来前做出来。例子是一张按最新研究画出的、贯穿整个深时的人类分布图。他写：I dreamed it, Claude made it。",
    why: "这是一个很具体的用法：把还没来得及做的想法，交给能产出成品的模型过夜完成。收藏 315。",
    img: [{ src: "asset:emollick.jpg", alt: "emollick 展示的深时人类分布图视频截图", ratio: "1200/675", caption: "@emollick 帖中的视频截图" }],
    links: [
      { title: "emollick：醒来前让 AI 做出来", site: "X · @emollick", href: x("emollick", "2138565028135735790") },
    ],
  },
];

export default function App() {
  return (
    <Page
      title="X 早报 · 2027-01-01"
      summary="过去 24 小时：Grok 5 进入封闭测试；Codex 道歉并预告再一次额度重置；Qwen 发布 Qwen-Audio-4。另有 River-1-Base、手电筒时间游戏，以及 poteto 的一条追问提示词。"
      width="column"
    >
      <Section id="yaodian" heading="今日要点">
        <BulletList
          items={[
            "Grok 5 封闭测试：SpaceXSI 称它在真实 SpaceX 与 Tesla 工程基准上超过其他前沿模型，Artificial Analysis 得分 60。poteto 写这是她第一次把日常主力换成 Grok。",
            "Codex 道歉与重置：thsottiaux 为十二月发布节奏和额度说明道歉，并写宣布最后一次重置时已安排另一次。随后一条只写 5pm PST。他还说明关掉 analytics 后，Git diff 仍曾被上传。",
            "Qwen-Audio-4：补漏。Live、ASR、TTS 三个模型，分别做实时全双工语音、153 种语言识别和 138 种语言合成。",
            "River-1-Base：River AI 发布 2.66T 参数开放权重基座，52.8B 激活，1M 上下文。NVIDIAAI 引用祝贺。",
            "手电筒游戏：jankrom123 用 Astra 6.3 做了一个只有光照到才让时间流动的游戏。Dimillian、LinusEkenstam、op7418 都提到它。",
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
      <Section id="hot" heading="热点">
        {hot.map(card)}
      </Section>
      <Section id="saved" heading="值得收藏">
        {saved.map(card)}
      </Section>

      <Section id="outside" heading="圈外热帖">
        <Section id="audit-science" heading="Audit Science：扫描超过 200 万篇论文">
          <Text>@MarcusBuffett · 由 @ylecun 转发</Text>
          <Text><Status tone="neutral">一手亲历</Status></Text>
          <Text>作者写 Audit Science 扫描了超过 2 million 篇论文，发现旋转的显微图像、被设定的随机数、由公式生成的表格，以及不可能的统计结果。</Text>
          <Text>为什么入选：关注列表里的 ylecun 转发了它。没有更早的指标快照，所以按帖龄和互动判断。再次抓取时点赞 5760、收藏 1850、转发 939、引用 251。原帖时间 2026-12-31 09:34（上海时间）。</Text>
          <LinkCards links={[{ title: "MarcusBuffett：Audit Science", site: "X · @MarcusBuffett", href: x("MarcusBuffett", "2138448637042532678") }]} />
        </Section>
        <Section id="openworld" heading="OpenWorld：浏览器里的实时地球">
          <Text>@thekitze · 由 @Dimillian 转发</Text>
          <Text><Status tone="accent">自报</Status></Text>
          <Text>作者介绍 OpenWorld：整个真实地球，实时且开源，包含实时天气、季节、航班、火车、电车和雷暴，全部在浏览器里运行。</Text>
          <Text>为什么入选：Dimillian 转发。没有更早快照，按帖龄和互动判断。再次抓取时点赞 688、收藏 610、转发 31、引用 9。</Text>
          <LinkCards links={[{ title: "thekitze：OpenWorld", site: "X · @thekitze", href: x("thekitze", "2138681999766254037") }]} />
        </Section>
      </Section>

      <Section id="hands" heading="今日可动手">
        <BulletList
          items={[
            "试 poteto 的追问提示词：把 do you have high conviction in your recommendations? would you be willing to risk your life for these decisions? 接到一次模型给出的方案后面，看它会不会改口或补证据。",
            "读 dotey 整理的个人 AI 操作系统对谈：文章题为「Remy Gaskell 对谈实录：搭建个人 AI 操作系统完整实战课」。",
            "看 VoiceDive 仓库：作者自报支持 mac，并写聪明度大约是官方 SkyDive 的六成。仓库：https://github.com/KinGao294/voicedive",
          ]}
        />
      </Section>

      <Section id="summary" heading="小结">
        <Text>今天最集中的是 Grok 5：官方给了工程基准和 Artificial Analysis 得分 60，beta 仍只对少数用户开放。poteto 的评价是自己的私人评测，她也提醒不要过度吹。</Text>
        <Text>Codex 这边，道歉帖把额度重置说成由人决定，并承认宣布最后一次时已经安排了下一次。5pm PST 这条没有写明已经重置。</Text>
        <Text>Qwen-Audio-4 没有出现在关注和列表里，作为补漏收入。River-1-Base 是开放权重基座，官方强调还不是完整的后续模型结果。</Text>
        <Text>方法和工具上，值得留的是手电筒时间游戏、NeDO 布料对比、VoiceDive，以及 poteto 那条追问把握的提示词。</Text>
      </Section>
    </Page>
  );
}
