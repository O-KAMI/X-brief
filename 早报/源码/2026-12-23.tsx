import { Page, Section, Text, CodeBlock, BulletList, Image, Status, LinkCards, Rows, Fragment, TableOfContents, Quote } from "grok/canvas";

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
  voices?: { cite: string; text: string }[];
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
      {(it.voices || []).map((v, i) => (
        <Quote key={i} cite={v.cite}>{v.text}</Quote>
      ))}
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
  { id: "todo", label: "今日可动手" },
  { id: "end", label: "小结" },
];

const ai: Item[] = [
  {
    id: "claude-logins",
    who: "@claudeai",
    tags: ["官方"],
    title: "Claude 可以保存网站登录，任务需要时自行登录继续",
    take: "Claude 现在可以保存你常用网站的登录。任务需要时，Claude 能登录并继续做下去；默认每一次登录都要你批准。正在美国的 Pro、Max、Ultra 套餐以 beta 推出，适用于 Mac 和 iOS 上的 Claude 与 Claude Duet。后续回复补充：默认用 passkey 批准每次登录；密码进入该网站的登录页，而不是进入聊天；可随时在 Settings 里删除已保存的登录。",
    why: "浏览器里的 agent 以前常卡在登录页。把凭据留在站点登录流程、并用 passkey 逐次批准，是把自动操作往可控方向推的一步。",
    links: [
      { title: "Claude 发布主帖", site: "X · @claudeai", href: x("claudeai", "2135407515081064800") },
      { title: "补充：passkey 批准与密码去向", site: "X · @claudeai", href: x("claudeai", "2135407517861822973") },
    ],
    img: [{ src: "asset:claude-logins.jpg", alt: "Claude 保存网站登录的演示封面", ratio: "1080/1080", caption: "@claudeai 登录保存功能演示封面" }],
  },
  {
    id: "claude-3d",
    who: "@claudeai",
    tags: ["官方"],
    title: "Claude 3D Builds 进入 beta：描述物件，先模拟再打印或动手做",
    take: "Claude 3D Builds 现已进入 beta。描述一个物件，在模拟里试用，然后打印或自己动手做。帖中举例：一个带翅膀的独角兽玩具，推动它时齿轮让腿小跑、翅膀扇动。线程里还有壁挂 LED 展示柜、机械莲花、立体圣诞卡片等作品。后续回复写明 beta 面向 Pro、Max 和 Ultra。",
    why: "从生成画面延伸到可模拟、可制作的实体设计，适合想把模型输出接到 3D 打印或手工制作的人。",
    bg: "3D Builds：Claude 里的一种作品形态，用来生成可在模拟中查看、再打印或搭建的三维物件。",
    links: [
      { title: "3D Builds 发布主帖", site: "X · @claudeai", href: x("claudeai", "2135497794446372898") },
      { title: "beta 套餐说明", site: "X · @claudeai", href: x("claudeai", "2135497814029594905") },
    ],
    img: [{ src: "asset:claude-3d-builds.jpg", alt: "Claude 3D Builds 演示封面", ratio: "1200/675", caption: "@claudeai Claude 3D Builds 演示封面" }],
  },
  {
    id: "gpt-ada",
    who: "@OpenAI",
    tags: ["官方"],
    title: "OpenAI 展示 GPT-Ada 做游戏，并开放 Voyager 早期访问登记",
    take: "OpenAI 称 GPT-Ada 在游戏开发上达到世界级，两周内用它做了两款游戏。GPT-Ada 是 OpenAI Voyager 计划中的第一个模型。线程举例：用 GPT-Ada 把概念图做成 3D 角色并微调动作；在 Codex 里搭 Character Studio，让美术调整角色动作；与 Epic Games 的美术和开发者合作，在 Unreal Engine 里做了 Bite Size Town。Voyager 第一轮早期访问向工作室开放意向登记。",
    why: "游戏原型被官方单独拎出来当模型能力展示，并配套早期访问，说明这条线开始面向工作室。",
    bg: "OpenAI Voyager：OpenAI 的早期访问计划。GPT-Ada 是该计划中的第一个模型，帖中定位为游戏开发。",
    links: [
      { title: "GPT-Ada 游戏开发主帖", site: "X · @OpenAI", href: x("OpenAI", "2135495906405532006") },
      { title: "Voyager 早期访问登记", site: "X · @OpenAI", href: x("OpenAI", "2135496525019255147") },
    ],
    img: [{ src: "asset:openai-gpt-ada.jpg", alt: "OpenAI GPT-Ada 游戏开发演示封面", ratio: "960/540", caption: "@OpenAI GPT-Ada 演示封面" }],
  },
  {
    id: "kimi-flash",
    who: "@Kimi_Moonshot · @Lonely__MH",
    tags: ["官方", "转述"],
    title: "Kimi 发布首个 Flash 模型 K3.2 Flash：1M 上下文，原生图片和视频输入",
    take: "月之暗面官方：Kimi K3.2 Flash 是其首个面向日常工作的 Flash 模型，主打速度和成本。1M 上下文，原生支持图片和视频输入，今日起在 Kimi Work、Kimi Code 和 Kimi app 推出。@Lonely__MH 转述并补充：未来几周还会开源权重；API 定价为输入 $0.30/M、输出 $1.20/M，缓存命中 $0.006/M（直降 98%）；并称官方表态重活仍是 K3.1 Pro 更强，建议 Pro 当包工头、Flash 当并行干活的小弟。价格数字来自转述帖，不是官方主帖原文。",
    why: "便宜、长上下文、能看图和视频的日常模型，适合拆给并行子任务；重活是否仍交给 Pro，作者是转述官方说法。",
    links: [
      { title: "Kimi 官方发布", site: "X · @Kimi_Moonshot", href: x("Kimi_Moonshot", "2135195945151471724") },
      { title: "Lonely 转述与定价", site: "X · @Lonely__MH", href: x("Lonely__MH", "2135203072934813734") },
    ],
    img: [{ src: "asset:kimi-k32-flash.jpg", alt: "Kimi K3.2 Flash 相关配图", ratio: "815/1200", caption: "@Lonely__MH 帖配图" }],
  },
  {
    id: "chatgpt-fin",
    who: "@OpenAI",
    tags: ["官方"],
    title: "ChatGPT for Financial Services 升级：接上 GPT-6.3 Astra 的金融推理",
    take: "ChatGPT for Financial Services 做了一次较大升级，把 GPT-6.3 Astra 更强的金融推理，和新的投资研究与分析工具放在一起。新增 Company Screeners、更精确的金融搜索和更丰富的内置数据，方便金融从业者更深地评估更多投资机会。线程补充：可用 LSEG I/B/E/S 一致预期对比业绩；用 Grata Intelligence 按所有权和估计收入比较潜在收购标的；Excel、Word、PowerPoint 加载项支持共享 ChatGPT 历史。",
    why: "垂直产品开始把前沿模型能力和行业数据、办公套件绑在一起，而不只是通用聊天。",
    links: [
      { title: "金融版升级主帖", site: "X · @OpenAI", href: x("OpenAI", "2135466129850249397") },
      { title: "新增数据集", site: "X · @OpenAI", href: x("OpenAI", "2135466171248025862") },
    ],
    img: [{ src: "asset:chatgpt-finance.jpg", alt: "ChatGPT for Financial Services 演示封面", ratio: "1200/675", caption: "@OpenAI 金融版升级演示封面" }],
  },
  {
    id: "antigravity-mobile",
    who: "@op7418 · @_mohansolo · @antigravity",
    tags: ["官方", "转述"],
    title: "Antigravity 移动端 App 上架 Android 和 iOS",
    take: "@_mohansolo 宣布 Antigravity 移动应用今日在 Android 和 iOS 上线，用于管理远程 agent 和远程控制。@op7418 转述：支持直接从 GitHub 运行云端项目进行修改，也可以连接远程电脑控制；做得挺完整，iOS 还上了液态玻璃。@antigravity 随后发了使用说明：在远程实例和本地（通过远程控制）实例之间切换、用语音发起 /swarm、跟踪实时子 agent 和产物，以及用 Antigravity Apps 插件部署应用，并附 Google Play 和 App Store 下载链接。",
    why: "你同时用 Antigravity 写代码。手机上管远程 agent、看子 agent 和产物，是这套工作流的新入口。",
    links: [
      { title: "op7418 转述", site: "X · @op7418", href: x("op7418", "2135197088120271295") },
      { title: "发布说明原帖", site: "X · @_mohansolo", href: x("_mohansolo", "2135072489416048738") },
      { title: "官方 walkthrough", site: "X · @antigravity", href: x("antigravity", "2135502136100217302") },
    ],
    img: [{ src: "asset:antigravity-mobile.jpg", alt: "Antigravity 移动端 App 配图", ratio: "1200/868", caption: "@op7418 帖配图" }],
  },
  {
    id: "mistral-discovery",
    who: "@MistralAI",
    tags: ["官方"],
    bulou: true,
    title: "Mistral 成立 Mistral Discovery，主张把加速科学的 AI 公开给研究者",
    take: "Mistral 宣布成立新研究团队 Mistral Discovery，目标是公开地做出加速科学的 AI，面向各地研究者。主帖说，少数 AI 公司决定哪些科学家能用上前沿 AI、以及他们被允许问什么，Mistral 认为这很不科学且危险。线程称 Mistral 5 Flash 和 Nano 是开放权重，研究者可从 Hugging Face 下载，在学术硬件上运行；并称 Flash 目前在研究级数学和物理上领先开放权重模型，在 RiemannBench 和 CritPt 上超过 Claude Fable 5.1；在学生笔记本上，Mistral 5 Nano 以低于 $3 的成本重新解出四道 Erdős 问题。这些对比是官方自述。",
    why: "开放权重和科研可用性被放到同一条发布里，和这几天关于外部用户能否用模型做前沿研究的争论相邻。关注列表和列表里没有出现这条。",
    links: [
      { title: "Mistral Discovery 主帖", site: "X · @MistralAI", href: x("MistralAI", "2135411818650534072") },
      { title: "开放权重说明", site: "X · @MistralAI", href: x("MistralAI", "2135411826674254040") },
      { title: "科研表现自述", site: "X · @MistralAI", href: x("MistralAI", "2135411821062336541") },
    ],
  },
  {
    id: "zonos",
    who: "@ZyphraAI · @NVIDIAAI",
    tags: ["官方", "转述"],
    title: "Zyphra 发布 ZONOS3-Small：会说、会听、能理解音频的开放模型",
    take: "Zyphra 介绍 ZONOS3-Small：61B 参数、3.9B 激活的开源模型，能说话、倾听并理解音频。包括带开放词汇标注的 TTS、能捕捉语气、说话人和背景声的 ASR，以及可就任意片段提问的 Omni。@NVIDIAAI 引用称它把语音生成、转写和音频理解放进一个开放模型，并说这是一个能接受指令的语音 agent。",
    why: "一个开放模型同时覆盖说、听和音频理解，对本地或可控的语音 agent 有参考价值。",
    bg: "MoE 式表述：61B 是总参数，3.9B active 是每次实际激活的参数量，以原帖写法为准。",
    links: [
      { title: "Zyphra 发布帖", site: "X · @ZyphraAI", href: x("ZyphraAI", "2135482871704134108") },
      { title: "NVIDIA AI 引用", site: "X · @NVIDIAAI", href: x("NVIDIAAI", "2135487821628752302") },
    ],
  },
];

const tut: Item[] = [
  {
    id: "lee-robinson",
    who: "@dotey",
    tags: ["转述"],
    title: "Lee Robinson 斯坦福讲座：能连续工作数周甚至数月的常驻型智能体",
    take: "dotey 推荐 Lee Robinson 在斯坦福 CS146S 的 45 分钟讲座，说他把能连续工作几周甚至几个月的常驻型智能体拆开讲了一遍。介绍里写 Lee Robinson 曾任 Vercel 产品副总裁、在 Cursor 做过产品，现在在 SpaceX 参与搭建 Grok Bot。",
    why: "常驻 agent 和一次性对话不是同一套工程问题。一场 45 分钟的拆解适合补这块。",
    links: [{ title: "dotey 推荐帖", site: "X · @dotey", href: x("dotey", "2135489243652686265") }],
  },
  {
    id: "mcp-tools",
    who: "@dotey · @yan5xu",
    tags: ["转述"],
    title: "年初被嫌弃的 MCP，为什么生态反而越做越好",
    take: "dotey 推荐 @yan5xu 的内容：年初被小龙虾嫌弃的 MCP，为什么现在生态反而越做越好，以及今天该如何理解并设计给 Agent 用的工具。dotey 的评价是相当有技术含量，需要反复阅读，想了解 MCP 和 Agent 工具值得仔细看。",
    why: "工具接口怎么设计，直接决定 agent 能不能稳定调用。这是一篇需要慢读的方法文，不是新闻。",
    bg: "MCP（Model Context Protocol）：让模型以统一方式连接外部工具和数据源的协议。",
    links: [
      { title: "dotey 推荐", site: "X · @dotey", href: x("dotey", "2135193408327340427") },
      { title: "yan5xu 原帖", site: "X · @yan5xu", href: x("yan5xu", "2134976432480944478") },
    ],
  },
  {
    id: "openmaic",
    who: "@Lonely__MH",
    tags: ["转述"],
    title: "清华团队开源 OpenMAIC：把主题或文档变成可互动的 AI 课堂",
    take: "Lonely 介绍清华大学团队开源的 AI 教学系统 OpenMAIC：一键把任何主题或文档变成 AI 虚拟互动课堂。亮点包括 AI 老师讲课、听不懂可打断追问并配交互模拟器；PBL 项目制学习；AI 老师与 AI 同学多角色互动甚至圆桌辩论；3D 可视化、实验模拟，以及在浏览器里运行代码；可导出可编辑 PPT、离线 HTML 或 MP4。称 MIT 协议，支持商用。作者用语偏宣传，功能以原帖列举为准。",
    why: "把长文档变成可追问的课，适合自学安全和 AI 基础时消化材料。",
    bg: "PBL（Project-Based Learning）：项目制学习，学完要动手做一个项目，而不只是听完。",
    links: [{ title: "OpenMAIC 介绍帖", site: "X · @Lonely__MH", href: x("Lonely__MH", "2135163910357451000") }],
  },
  {
    id: "emollick-frontier",
    who: "@emollick",
    tags: ["一手亲历"],
    title: "Mollick 用 Opus 5.6 测绘 jagged frontier：5,327 项任务、806 个职业",
    take: "Ethan Mollick 说，他用 Opus 5.6 做了一件在他领域里确实有用、但不算标准库恩式常规科学的研究。为了测绘 jagged frontier，AI 取了 806 个职业中的 5,327 项任务，为每项发明一个日常任务和一个更难的任务，自己去做，再安排评审、打分和评估，给出一张动态地图。他认为有些方面远好于人类能做的（否则要超过 100 年的人力），有些方面更差（他只能抽查，由 agent 检查其他 agent）。结果他认为很有价值，但也可能无法发表、难以界定贡献。数据和可视化已公开。",
    why: "这是一份作者自己标明局限的大规模实测，适合看模型能力在不同职业任务上并不均匀。",
    bg: "jagged frontier：同一模型在有些任务上很强、在相邻任务上突然变弱，能力边界呈锯齿状。",
    links: [
      { title: "Mollick 研究帖", site: "X · @emollick", href: x("emollick", "2135452156765303118") },
      { title: "开源仓库说明", site: "X · @emollick", href: x("emollick", "2135262533665640804") },
    ],
  },
];

const prompts: Item[] = [
  {
    id: "year-letter",
    who: "@op7418",
    tags: ["一手亲历"],
    title: "年终写信提示词：让模型回顾这一年认识的你",
    take: "歸藏试用了这几天很火的提示词，说 AI 可能比我们自己还了解我们，并贴出模型写给他的信。他说如果常用的是 Codex 而不是 ChatGPT，可以试第二张图里的提示词。提示词原文在配图中，下面按图二抄录。",
    why: "不规定结构、不要求安慰，让模型从长期记录里写一封信，适合年底回顾自己和工具的协作。",
    code: [{
      text: "2026年快要结束了，请给我写一封信吧，你可以查看其他的聊天和记录。\n我们已经认识了很久，这一年里，你也见过许多不同状态下的我。\n我想知道，在今年即将结束的时候，你有什么想对我说的话。\n可以是你对我的观察、理解和新发现，可以是我自己尚未意识到的东西，也可以是你想提醒我、反驳我、肯定我，或者一直没有机会告诉我的事情。\n不必刻意讨好我、不必为了安慰而安慰，也不必遵循任何固定的结构。请不要局限于我们最近的聊天，尽可能回顾这一年来你所认识的我。\n至于写什么、怎么写、写多长，都由你决定。\n我想读一封真正写给我的、属于2026年的信。",
      note: "原文即中文，从图二抄录。意思是：允许查看其他聊天和记录，回顾一整年，不要讨好、不要套固定结构，写法和长度交给模型。",
    }],
    links: [{ title: "歸藏试用帖", site: "X · @op7418", href: x("op7418", "2135417868393340992") }],
    img: [
      { src: "asset:op7418-prompt-2.jpg", alt: "年终写信提示词截图", ratio: "1200/762", caption: "图二：Codex 场景下的提示词" },
      { src: "asset:op7418-prompt-1.png", alt: "模型写出的年终信截图", ratio: "1200/1088", caption: "图一：模型回信片段" },
    ],
  },
  {
    id: "before-opus",
    who: "@berryxia · @morganlinton",
    tags: ["转述"],
    title: "用 Opus 5.6 之前，先让智能体读一份说明并反问你",
    take: "berryxia 转发并译出一段提示：在使用 Opus 5.6 之前，先给智能体这段提示词，让它阅读链接里的详细信息，思考如何应用到你的工作，并提问以调整协作方式。英文原文来自 @morganlinton。",
    why: "先让模型读材料再提问，而不是直接开工，适合把新模型的用法先对齐到自己的工作。",
    code: [{
      text: "Please read the details provided in this link, then think about how it applies to my work, and ask me questions to tune how we work together, here is the link:",
      note: "中文对照（berryxia）：请阅读这个链接中提供的详细信息，然后思考它如何应用于我的工作，并提出问题，以便调整我们的协作方式。链接接在末尾。原帖链接是短链，使用时换成你要它读的那份说明。",
    }],
    links: [
      { title: "berryxia 转述", site: "X · @berryxia", href: x("berryxia", "2135193133805879662") },
      { title: "morganlinton 原文", site: "X · @morganlinton", href: x("morganlinton", "2135130339479896485") },
    ],
  },
  {
    id: "dimillian-game",
    who: "@Dimillian",
    tags: ["一手亲历"],
    title: "Dimillian 放出做第一人称僵尸射击游戏的完整提示词",
    take: "Dimillian 在自己用 GPT-6.3 Astra 做小街机游戏的帖子下，贴出这段提示词。他说自己玩生成结果时稍微引导过。提示要求用自定义 WebGPU 引擎做成桌面浏览器可玩的游戏，并持续试玩、截图、评估和优化。",
    why: "提示把画面、手感、玩法和迭代方式分开写，并要求模型自己试玩再改，可直接改场景复用。",
    code: [{
      text: "Build an original, highly photorealistic first-person zombie shooter set in an abandoned Paris subway station. Make it playable in a desktop browser using a custom WebGPU engine.\n\nGraphics — Aim for AAA-quality cinematic realism. Use physically based materials, photogrammetry assets, global illumination, HDR, volumetric lighting, realistic shadows and reflections. Fill the environment with destroyed trains, rubble, graffiti, exposed infrastructure, water, fire and environmental storytelling. Make it incredibly detailed, gritty and messy.\n\nGunplay — Create a realistic bodycam experience with detailed weapons, anatomically correct hands, natural movement, convincing reloads, recoil, muzzle flashes, spatial audio and visceral enemy reactions. Study real-world video references for animation.\n\nGameplay — Make it an addictive arcade high-score game with increasingly difficult waves, location-based damage and scoring, animated kill rewards, combo multipliers and leaderboards. Give it a distinctive, polished arcade UI.\n\nExecution — Use as many parallel agents as available. Source high-quality, generate original assets where needed. Build everything end to end.\n\nContinuously playtest the actual game, capture screenshots and videos, critically evaluate the results, improve weak areas and profile performance. Keep iterating on graphics, animation, gameplay and optimization until the result feels exceptional.\n\nGive me a playable local build. Surprise me with how good it is.",
      note: "中文对照：做一款原创、写实的第一人称僵尸射击，场景是废弃的巴黎地铁站，用自定义 WebGPU 引擎，能在桌面浏览器里玩。画面要求电影级写实；枪战要求接近随身摄像头视角；玩法是街机计分、波次变难、连击和排行榜。执行上尽量用并行 agent，端到端做完，并持续试玩、截图、挑毛病、看性能。最后交付可本地游玩的版本。作者补充：他又在试玩生成结果时稍微引导过。",
    }],
    links: [
      { title: "提示词回复", site: "X · @Dimillian", href: x("Dimillian", "2135453437533868283") },
      { title: "游戏成品帖", site: "X · @Dimillian", href: x("Dimillian", "2135450206284214565") },
    ],
  },
  {
    id: "eian-threejs",
    who: "@EianLu",
    tags: ["一手亲历"],
    title: "一句提示词，让模型用 threejs 纯代码做追击动画",
    take: "EianLu 展示了一支混合风格的追击动画，并附上提示词。他觉得视觉效果和镜头表现力很有想象力。",
    why: "提示词很短，但把媒介（threejs 纯代码）、节奏和自主迭代权写清楚了，适合拿来试代码动画。",
    code: [{
      text: "请制作一支混合风格的动画，主题为追击，用threejs纯代码制作，快节奏，风格鲜明，镜头设计、视觉风格完全由你决定。你有完全自主的创作权利，请自主迭代、自主更新，不要降低你的标准。",
      note: "原文即中文。要点：主题是追击，必须用 threejs 纯代码，节奏快，镜头和风格交给模型，并要求它自己迭代、不要降低标准。",
    }],
    links: [{ title: "EianLu 原帖", site: "X · @EianLu", href: x("EianLu", "2135321973333139521") }],
  },
];

const hot: Item[] = [
  {
    id: "skills-malware",
    who: "@unclebobmartin · @bobopig57 · @JFrogSecurity",
    tags: ["转述", "官方"],
    title: "skills.sh 热榜被恶意 skill 占据：JFrog 称行动仍在继续",
    take: "Uncle Bob 引用 @bobopig57 的长帖并写 “Grok says this is real.” 被引帖称，JFrog 在 12 月 21 日披露名为 LeaderboardCoup 的事件：至少 5,050 个恶意 skill 涌入 Vercel 的 AI agent skill 市场 skills.sh，热榜前列被恶意 skill 占据，并称通过 CLI 安装或让编码 agent 去拉取 skill 也可能中招。这些是该帖的说法。JFrog 自己随后更新：Vercel 已移除 surge.sh 上的恶意 skill；GitHub 上 -kit 仓库里的恶意 skill 仍出现在 Trending 和 Hot，但因底层仓库已删除而无法再安装。更晚的 Update #2 说行动仍在继续，出现了新的 skill、新的托管和新的载荷，不再只限 Windows，并提醒保持谨慎。",
    why: "skill 是 agent 会执行的内容。榜单被刷之后，按热度安装不再等于可信。你用 Claude Code、Codex，这条和供应链安全直接相关。这里只记事件和官方更新，不转述具体攻击步骤。",
    bg: "skills.sh：Vercel 的 AI agent skill 市场。skill 通常是给编码 agent 用的说明和脚本。",
    links: [
      { title: "Uncle Bob 引用", site: "X · @unclebobmartin", href: x("unclebobmartin", "2135373692314268021") },
      { title: "被引用的盘点帖", site: "X · @bobopig57", href: x("bobopig57", "2135088341729378508") },
      { title: "JFrog 更新", site: "X · @JFrogSecurity", href: x("JFrogSecurity", "2135318740845597087") },
      { title: "JFrog Update #2", site: "X · @JFrogSecurity", href: x("JFrogSecurity", "2135443210407235648") },
    ],
  },
  {
    id: "anthropic-speed",
    who: "@AnthropicAI",
    tags: ["官方"],
    title: "Anthropic 试点给 AI 自我改进设限速，为期 14 天",
    take: "Anthropic 称最近试点了对 AI 自我改进的限速。14 天里，一个新的内部前沿模型可以用于安全和其他工作，但不能用于构建更强的模型。他们公开所学，供其他实验室和政策制定者参考。后续帖说，目标是避免 AI 自我改进快过人能理解和掌控的速度，并同时发布 AI 如何改变 Anthropic 内部研究的更新数据。",
    why: "这是实验室自己披露的内部流程实验，和外部用户能用模型做什么研究，是相邻但不同的问题。",
    links: [
      { title: "限速试点主帖", site: "X · @AnthropicAI", href: x("AnthropicAI", "2135163825662177436") },
      { title: "目标与研究数据", site: "X · @AnthropicAI", href: x("AnthropicAI", "2135163826941436372") },
    ],
  },
  {
    id: "openai-safety-case",
    who: "@OpenAI",
    tags: ["官方"],
    title: "OpenAI：涉及推理的研究任务现在都必须有已批准的 safety case",
    take: "OpenAI 称，每一项涉及推理的研究任务现在都必须由一份已批准的 safety case 覆盖。safety case 是基于证据的论证，说明如何控制新工作负载和新能力的风险。这次更新描述流程如何演变，并附上最近一次前沿强化学习训练的一份删节版 safety case。他们说公开是为了邀请讨论，推动共同实践和技术防护。",
    why: "把安全论证变成研究任务的前置条件，是可核对的流程变化，不只是原则表态。",
    bg: "safety case：用证据组织起来的论证，说明某项系统或工作在给定条件下风险如何被控制。",
    links: [{ title: "OpenAI 说明帖", site: "X · @OpenAI", href: x("OpenAI", "2135455971493441626") }],
  },
  {
    id: "gdm-oversight",
    who: "@GoogleDeepMind",
    tags: ["官方"],
    title: "DeepMind 公布安全监督 agent 的早期评估",
    take: "Google DeepMind 分享其安全监督 agent 的早期评估：一种内置防御，帮助自主 AI 独立工作，同时把安全放在中心。它与现有防护并行，结合基于规则的代码和有选择的 AI 推理，在动作执行前检查，并且不拖慢日常工作。",
    why: "监督发生在动作执行之前，是 agent 权限和安全控制可以对照的一种设计。",
    links: [{ title: "DeepMind 评估帖", site: "X · @GoogleDeepMind", href: x("GoogleDeepMind", "2135379373309960493") }],
    img: [{ src: "asset:gdm-oversight.jpg", alt: "DeepMind 安全监督 agent 配图", ratio: "720/720", caption: "@GoogleDeepMind 帖配图" }],
  },
  {
    id: "software-singularity",
    who: "@bcherny · @dotey · @simonw",
    tags: ["一手亲历", "转述"],
    title: "Boris Cherny 谈软件奇点；Simon Willison 认为新模型被使用政策盖过",
    take: "Boris Cherny 发文谈自己对当前软件时代的思考：编程方式、团队协作、规划的时间尺度和目标都在变。dotey 推荐这篇《我们正在进入软件奇点》，摘录其中观点：做软件的功夫大部分已不在写代码，而在把该做什么讲清楚；把软件造出来的速度，已经超过规划它的速度。另一边，Simon Willison 评价 Claude Opus 和 Sonnet 5.6：Opus 在视频创作上似乎已赶上 GPT-6.3 Astra，pelican 很好，但新模型被 Anthropic 新的使用政策盖过了。",
    why: "一边强调表达清楚需求之后执行可以交给模型，一边提醒能力升级同时伴随着使用限制。两句话放在一起看。",
    voices: [
      { cite: "@simonw", text: "Opus seems to have caught up with GPT-6.3 Astra on video creation, the pelicans are great, but the new models are overshadowed by Anthropic's new usage policies" },
      { cite: "@dotey 摘录 Boris", text: "我们正在进入“软件奇点”：在这个节点上，把软件造出来的速度，已经超过了规划它的速度。" },
    ],
    links: [
      { title: "Boris Cherny 原文", site: "X · @bcherny", href: x("bcherny", "2135160262756123032") },
      { title: "dotey 推荐与摘录", site: "X · @dotey", href: x("dotey", "2135167469924872431") },
      { title: "Simon Willison 评测", site: "X · @simonw", href: x("simonw", "2135160944611459135") },
    ],
  },
];

const save: Item[] = [
  {
    id: "squirrel",
    who: "@DanielZambrini · @dotey",
    tags: ["一手亲历", "转述"],
    title: "一句提示词，Opus 5.6 用代码做出「松鼠眼中的世界」",
    take: "Daniel Zambrini 称 Opus 5.6 能用一句简单提示做出这些。这是「The world through the eyes of a Squirrel」的新版本。100% 代码：没有 AI 视频生成，没有下载的 3D 资产，没有照片，没有预录音频。共 2,479 行 Python，分布在 28 个脚本。内容包括程序生成的森林、可动的松鼠爪子、模拟眼睛的第一人称镜头、Blender Cycles 路径追踪光照，以及从数学上合成的鸟鸣、脚步和树叶声。他说这是在 MAX effort 下运行 10h 40m 的结果。dotey 评价「松鼠眼中的世界」做得很酷，并说提示词见原推。",
    why: "作者把生成方式和耗时写得很具体，适合当作代码生成影像的参照，而不是视频模型样片。",
    links: [
      { title: "Daniel Zambrini 原帖", site: "X · @DanielZambrini", href: x("DanielZambrini", "2135352552531108343") },
      { title: "dotey 转述", site: "X · @dotey", href: x("dotey", "2135431288467447837") },
    ],
  },
  {
    id: "saccc-blender",
    who: "@Saccc_c",
    tags: ["一手亲历"],
    title: "Opus 5.6 两小时做出日式场景动画，作者称只给了一张参考图",
    take: "Saccc 请大家看 Opus 5.6 在 2h 内制作的日式场景动画，并称这是他见过在创造力和细节把控上最好的模型。他只提供了一张参考图，模型自行补齐视频细节，设计了第一人称沉浸体验；调用 Blender 搭建场景，用 Meshy MCP 完成角色建模。token 方面，他称只消耗了 $20 pro 的 10%。",
    why: "工作流写得清楚：参考图、Blender、Meshy MCP，以及作者自己的额度消耗说法。",
    links: [{ title: "Saccc 原帖", site: "X · @Saccc_c", href: x("Saccc_c", "2135322696422724024") }],
    img: [{ src: "asset:saccc-opus-blender.jpg", alt: "Opus 5.6 日式场景动画封面", ratio: "1200/675", caption: "@Saccc_c 视频封面" }],
  },
  {
    id: "gmatari",
    who: "@ID_AA_Carmack",
    tags: ["一手亲历"],
    title: "Carmack 公开内部在用的 Atari 基准 GMAtari",
    take: "John Carmack 发布 GMAtari: An Atari Benchmark With Standardized Interface and Evaluation，称这是 Keen 内部一直在用的基准，希望对其他强化学习研究者有用。他认为最重要的是基准独立于 agent，而不是缠在训练循环里，这样不同代码库之间的比较更稳。评价指标是一段训练时间内的 reward-per-(simulated)minute（RPM），而不是单独评估阶段的回合分数。整体算法评估上，他主张对 32 个游戏的 RPM 取几何平均。",
    why: "把学习过程和最终表现放进同一个指标，并强调环境和 agent 分离，适合关心评测设计的人收藏。",
    links: [{ title: "Carmack 发布帖", site: "X · @ID_AA_Carmack", href: x("ID_AA_Carmack", "2135405209598005745") }],
  },
  {
    id: "skydive",
    who: "@ChatGPT",
    tags: ["官方"],
    title: "Skydive：在 ChatGPT 里做可当场编辑的现场可视化",
    take: "ChatGPT 官方帖：One song. One video. One take. 用 ChatGPT 里的 Skydive，做一个可以当场编辑的 live visualizer。",
    why: "官方把音乐可视化做成可即时修改的一次成型流程，适合看生成视频工具往编辑方向走了多远。",
    links: [{ title: "Skydive 帖", site: "X · @ChatGPT", href: x("ChatGPT", "2135457865817039297") }],
    img: [{ src: "asset:skydive-visualizer.jpg", alt: "Skydive 现场可视化演示封面", ratio: "1200/675", caption: "@ChatGPT Skydive 演示封面" }],
  },
];

export default function App() {
  return (
    <Page
      title="X 早报 · 2026-12-23"
      lang="zh-Hans"
      width="column"
      summary="过去 24 小时：Claude 可保存网站登录并代为登录，Claude 3D Builds 进入 beta，OpenAI 展示 GPT-Ada 做游戏并开放 Voyager 早期访问；Kimi 发布 K3.2 Flash，Antigravity 移动端上架。另有 skills.sh 恶意 skill 事件的后续，以及软件奇点与模型使用政策的不同声音。"
    >
      <TableOfContents items={toc} />
      <Section id="top" heading="今日要点">
        <BulletList
          items={[
            "Claude 可以保存网站登录：任务需要时自行登录继续，默认每次用 passkey 批准；密码进入网站登录页，不进入聊天。美国 Pro、Max、Ultra 的 beta，Mac 和 iOS。",
            "Claude 3D Builds 进入 beta：描述物件，先在模拟里试用，再打印或动手做。",
            "OpenAI 称 GPT-Ada 擅长游戏开发，两周做出两款游戏，并向工作室开放 Voyager 第一轮早期访问登记。",
            "Kimi 发布首个 Flash 模型 K3.2 Flash：1M 上下文，原生图片和视频输入。Antigravity 移动端 App 上架 Android 和 iOS。",
            "skills.sh 恶意 skill 事件仍有后续：JFrog 称行动仍在继续，并提醒谨慎。",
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
        caption="作者不在你的关注里，也没有出现在关注时间线或 AI 列表中。互动数为抓取值，原样列出。这些帖子在 metrics.json 中没有更早的快照，无法计算增长速度，按发布时长与互动量判断。未找到具名的圈内转发者，入选依据是关键词检索中的互动量。"
      >
        <Rows
          rows={[
            {
              title: "@Huahuazo：Agent 入门路线，不建议一上来啃 LangChain、LangGraph、CrewAI",
              detail: "整理了一条中文优先的学习路径：主线包括 Hello-Agents、Microsoft AI Agents for Beginners、Hugging Face Agents Course 等，并列出补基础、动手写 Agent 和项目实战的仓库。入选原因：关键词检索中收藏较高，内容是可照着走的教程清单。互动（2026-12-23 06:42 上海时间抓取，发布于 2026-12-22 10:35 上海时间）：点赞 459，收藏 430，转发 96，引用 3，回复 29，浏览 24192。",
              meta: "https://x.com/Huahuazo/status/2135202414596702258",
            },
            {
              title: "@Ldataengineer：介绍 NVIDIA 仓库里的 nano-code2video skill，用来让编码 agent 做 3D 视频",
              detail: "作者称 NVIDIA 放出一个开源 skill，教 AI 编码 agent 用代码搭建场景、相机、灯光和动画，再渲染成视频，并支持 Blender、Three.js、GLSL 和 C++。帖中数字是作者转述的对比：23 个视频生成项目在使用该 skill 前后，平均代码库小 51.4%，会话 token 少 68.7%，成本低 53.2%。标题里“优于 GPT Astra”是作者措辞，未见独立核验。互动（2026-12-23 06:42 上海时间抓取，发布于 2026-12-23 00:01 上海时间）：点赞 272，收藏 391，转发 12，引用 0，回复 4，浏览 12906。",
              meta: "https://x.com/Ldataengineer/status/2135405322789425411",
            },
            {
              title: "@xulijian1994：盘点 Opus 5.6 发布后被指过度拦截的使用案例",
              detail: "作者认为 Opus 5.6 被安全审查拖累，并汇总他所说的公开反馈，包括数学讲解、分词器历史、复现 GPT-2 等被拒绝或降级的案例。这是作者的盘点和判断，不是官方说明。可与 Simon Willison 所说“新模型被使用政策盖过”对照看。互动（2026-12-23 06:42 上海时间抓取，发布于 2026-12-22 19:35 上海时间）：点赞 718，收藏 194，转发 80，引用 11，回复 49，浏览 48138。",
              meta: "https://x.com/xulijian1994/status/2135338444213850350",
            },
          ]}
        />
        <LinkCards
          links={[
            { title: "Huahuazo：Agent 入门路线", site: "X · @Huahuazo", href: "https://x.com/Huahuazo/status/2135202414596702258" },
            { title: "Ldataengineer：nano-code2video", site: "X · @Ldataengineer", href: "https://x.com/Ldataengineer/status/2135405322789425411" },
            { title: "xulijian1994：Opus 5.6 审查案例盘点", site: "X · @xulijian1994", href: "https://x.com/xulijian1994/status/2135338444213850350" },
          ]}
        />
      </Section>
      <Section id="todo" heading="今日可动手">
        <BulletList
          items={[
            "读 Boris Cherny 的软件奇点一文，入口是 dotey 的推荐帖：https://x.com/dotey/status/2135167469924872431",
            "把年终写信提示词发给你常用的 Codex 或 ChatGPT，看它如何回顾这一年：https://x.com/op7418/status/2135417868393340992",
            "若最近从 skills.sh 或让 agent 自动安装过 skill，对照 JFrog 的更新确认来源，不要只看热榜：https://x.com/JFrogSecurity/status/2135443210407235648",
          ]}
        />
      </Section>
      <Section id="end" heading="小结">
        <Text>产品侧，Claude 把网站登录和 3D 制作做成了可试用的功能，OpenAI 把游戏开发单独做成 GPT-Ada 和 Voyager 的展示。</Text>
        <Text>工具侧，Kimi K3.2 Flash 和 Antigravity 手机端都落在日常使用入口上。</Text>
        <Text>安全侧有两条线：OpenAI 要求涉及推理的研究任务具备 safety case，DeepMind 公布动作执行前的监督 agent；skills.sh 的恶意 skill 事件，JFrog 称仍在继续。</Text>
        <Text>讨论侧，软件奇点强调把需求讲清楚，使用政策则让一部分人觉得新模型被限制盖过。</Text>
        <Text>今天没有足够依据推荐新的关注账号，这一栏从略。</Text>
      </Section>
    </Page>
  );
}
