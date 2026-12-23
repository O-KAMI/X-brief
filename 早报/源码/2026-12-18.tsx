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
    id: "claude-conjectures", who: "@AnthropicAI", tags: ["官方"],
    title: "Anthropic 公开首批数百条「Claude Conjectures」分子生物学候选发现，并提供最高 1 亿美元资助供科学家验证",
    take: "Anthropic 说，他们与 Claude 合作产出了数万个分子生物学候选发现，现在公开其中的首批数百条，称为 Claude Conjectures，并提供最高 1 亿美元的资助，让科学家去验证。官方说明这些猜想有来自原始 DNA 数据和科学文献的有力证据支持，但尚未经实验确认，有些不会成立。线程举例：有的猜想涉及 DNA「用四个字母（AGCT）书写、每次读三个字母」这一规则的新例外，Claude 可能找到了使用新 DNA 字母、以及每次读 4、8 甚至 16 个字母的病毒；有的提示某些细菌能用类似碱基编辑的方式天然编辑 DNA；还有一组在鲨鱼鼻子中表达、此前被忽视的基因，可能是一类新的嗅觉受体。Anthropic 已在自己的实验室开始验证部分猜想，例如一族新的切割 DNA 的酶，以及动物体内可能存在的「自剪接」蛋白。符合条件的学术和非营利研究人员可申请 12 万美元资助和 10 万美元 Claude 额度。",
    why: "这是把前沿模型用于提出科学假设、再交给实验检验的一次大规模公开尝试；结论目前都是待验证的猜想，不要当成已证实的发现。",
    links: [
      { title: "Anthropic 原帖", site: "X · @AnthropicAI", href: x("AnthropicAI", "2133613460378243115") },
      { title: "线程：尚未经实验确认", site: "X · @AnthropicAI", href: x("AnthropicAI", "2133613462404436075") },
      { title: "线程：资助与额度", site: "X · @AnthropicAI", href: x("AnthropicAI", "2133613476178256299") },
      { title: "线程：已开始在实验室验证", site: "X · @AnthropicAI", href: x("AnthropicAI", "2133613472479064284") },
      { title: "Claude Conjectures 目录", site: "anthropic.com", href: "https://www.anthropic.com/conjectures" },
    ],
    img: [{ src: "asset:anthropic-claude-conjectures-thumb.jpg", alt: "Claude Conjectures 视频封面", ratio: "1200/675", caption: "@AnthropicAI 视频封面" }],
  },
  {
    id: "claude-voice", who: "@claudeai", tags: ["官方"],
    title: "Claude 桌面版推出 quick write：按住快捷键说话即可在几乎任何应用里输入；手机端上线实时口译测试版",
    take: "Claude 宣布 quick write：在电脑上几乎任何应用里，可以说话而不是打字。按住一个快捷键说话，或让 Claude 替你起草回复；在 Claude 桌面应用中开启，Free、Pro、Max、Ultra 均处于测试版。同一线程还宣布：把手机递给说另一种语言的人时，Claude 可以在你们之间进行口头翻译，实时翻译在 iPhone 和 Android 上测试，面向 Pro、Max 和 Ultra；另外可以用 60 种语言向 Claude 口述，语音模式支持 50 种语言，英语以外的语言处于测试版。",
    why: "语音输入和口述正在进入桌面端日常写作场景；和下面 Meta 的实时语音模型一起看，语音正成为各家的重点方向。",
    links: [
      { title: "quick write 原帖", site: "X · @claudeai", href: x("claudeai", "2133624240683589660") },
      { title: "实时翻译", site: "X · @claudeai", href: x("claudeai", "2133624242889687348") },
      { title: "口述与语音模式语言", site: "X · @claudeai", href: x("claudeai", "2133624245741580689") },
    ],
    img: [
      { src: "asset:claude-voice-pair.jpg", alt: "左：quick write 输入框「Say what to write...」；右：Claude 实时翻译配图", ratio: "3224/900", caption: "左：@claudeai quick write 视频封面；右：@claudeai 实时翻译帖配图" },
    ],
  },
  {
    id: "mistral-nemochonks", who: "@MistralAI · @nvidia · @NVIDIAAI", tags: ["官方"],
    title: "Mistral 发布开源权重模型 Mistral 5 Nano 与 Flash（NemoChonks），与 NVIDIA 联合预训练",
    take: "Mistral 发布 Mistral 5 Nano 和 Flash，合称 NemoChonks。Nano 为 95B 总参数、7B 激活参数，官方称体积约为普通前沿模型的十分之一；Flash 为 422B 总参数、24B 激活参数，官方称性能与 DeepSeek、GLM、Qwen 的最新模型相当，体积小约 33%。两者与 NVIDIA 在 Nemotron Coalition 下联合预训练。线程称两个模型在 Artificial Analysis 智能指数的开源权重模型中占据前五名中的两席，Flash 得分 40.4，Nano 为 36。权重可在 Hugging Face 下载，也可通过 Mistral API 或 OpenRouter 使用。Mistral 在发布前约 3 小时先发出了两个模型的磁力链接。NVIDIA 转发介绍。",
    why: "开源权重阵营的新选择，且正值开源模型政策争论期间；性能和成本说法来自 Mistral 自己。",
    bg: "MoE（混合专家）：模型总参数很大，但每次推理只激活其中一部分参数，以降低计算量。这里的「95B / 7B Active」即总参数 / 激活参数。",
    links: [
      { title: "Mistral 发布帖", site: "X · @MistralAI", href: x("MistralAI", "2133629913743663493") },
      { title: "线程：基准成绩", site: "X · @MistralAI", href: x("MistralAI", "2133629915870245139") },
      { title: "线程：下载与使用入口", site: "X · @MistralAI", href: x("MistralAI", "2133629919112392824") },
      { title: "Mistral 提前发出的磁力链接", site: "X · @MistralAI", href: x("MistralAI", "2133584867233268201") },
      { title: "NVIDIA 介绍", site: "X · @nvidia", href: x("nvidia", "2133634176046014569") },
    ],
    img: [
      { src: "asset:mistral-nemochonks-pair.jpg", alt: "左：NemoChonks 发布视频封面；右：开源模型智能指数与成本对比图", ratio: "2770/900", caption: "左：@MistralAI 视频封面；右：@MistralAI 线程配图，开源模型的智能指数与运行成本" },
    ],
  },
  {
    id: "muse-realtime-voice", who: "@AIatMeta · @alexandr_wang", tags: ["官方"], bulou: true,
    title: "Meta 通过 Meta Model API 向开发者开放 Muse Realtime Voice 语音到语音模型",
    take: "Meta AI 宣布，为 Muse 提供语音能力的语音到语音系统 Muse Realtime Voice，现已通过 Meta Model API 向开发者开放。它把一个对话语音模型与一个负责推理和 agent 任务的文本后端结合：请求需要工具或更强智能时，交给 Muse 模型或开发者自己的 agent 处理，同时继续对话，任务在后台运行。官方称与其他实时语音模型相比，它在 agent 类语音任务上以低得多的成本达到一流表现。演示中，语音模型一边与来电者交谈，另一个 agent 在后台查航班和票价规则，结果在两轮对话之间返回。Artificial Analysis 的帖子（Meta AI 转发了它）称，Muse Realtime Voice 在 Artificial Analysis 语音到语音指数中排名第 5，得分 86.6，成本不到前 7 名中其他任何模型的一半。",
    why: "实时语音 agent 的一种架构：前台对话不中断，后台交给推理模型处理工具调用。你关注的账号和列表里没有出现这条。",
    bg: "语音到语音（speech-to-speech）：直接接收语音并输出语音的模型，不经过单独的转文字和文字转语音步骤。",
    links: [
      { title: "Meta AI 发布帖", site: "X · @AIatMeta", href: x("AIatMeta", "2133626130967965841") },
      { title: "演示说明", site: "X · @AIatMeta", href: x("AIatMeta", "2133626133568528513") },
      { title: "Alexandr Wang 发布帖", site: "X · @alexandr_wang", href: x("alexandr_wang", "2133624759003001014") },
    ],
    img: [{ src: "asset:aiatmeta-muse-realtime-voice.jpg", alt: "Muse Realtime Voice 配图", ratio: "2160/2160", caption: "@AIatMeta 帖子配图" }],
  },
  {
    id: "embeddinggemma-biomed", who: "@GoogleDeepMind", tags: ["官方"],
    title: "Google DeepMind 发布基于 Gemma 4 的开放模型 EmbeddingGemma for Biomedicine",
    take: "Google DeepMind 发布 EmbeddingGemma for Biomedicine，基于 Gemma 4 构建的新开放模型。它帮助医疗应用在一个地方检索 X 光片、临床记录和指南，让医护团队看到更完整的患者情况，同时敏感数据保留在安全网络内。开发者可以把它与 MedGemma 2 搭配，做出基于本地记录回答问题、并为医护人员提供可核实来源的工具。权重可在 Hugging Face、Kaggle 和 Gemini 平台下载。",
    why: "面向医疗检索的开放嵌入模型，可本地部署，适合对数据不出域有要求的场景。",
    bg: "嵌入模型（embedding model）：把文本、图像等转成向量，用于语义检索和相似度比较。",
    links: [
      { title: "发布帖", site: "X · @GoogleDeepMind", href: x("GoogleDeepMind", "2133608262620561906") },
      { title: "线程：搭配 MedGemma 2", site: "X · @GoogleDeepMind", href: x("GoogleDeepMind", "2133608264688345258") },
    ],
    img: [{ src: "asset:googledeepmind-embeddinggemma-biomed-thumb.jpg", alt: "EmbeddingGemma for Biomedicine 动图封面", ratio: "1200/675", caption: "@GoogleDeepMind 动图封面" }],
  },
  {
    id: "openai-managed-auth", who: "@thsottiaux · @DaniyalMohaa", tags: ["官方"],
    title: "OpenAI 为 ChatGPT、dots 和 Codex 的插件推出托管授权，管理员可自动为团队接入 20 多个插件",
    take: "OpenAI 的 Daniyal Mohaa 宣布，为 ChatGPT、dots 和 Codex 中受支持的插件推出托管授权。管理员现在可以让团队自动连接 20 多个插件，包括 Slack、Notion 和 Figma，使用 OpenAI 签发的身份、Okta Cross App Access，并即将支持 Microsoft Entra Agent ID。无需额外设置，无需额外登录，权限不变。Tibo 引用并写道「Send this to your admin」。",
    why: "团队统一接入插件时，省去每个人单独授权的步骤，也便于管理员集中管控。",
    links: [
      { title: "发布帖", site: "X · @DaniyalMohaa", href: x("DaniyalMohaa", "2133637258947235851") },
      { title: "Tibo 引用", site: "X · @thsottiaux", href: x("thsottiaux", "2133642033437065443") },
    ],
    img: [{ src: "asset:openai-managed-authorization-thumb.jpg", alt: "托管授权演示视频封面", ratio: "1200/675", caption: "@DaniyalMohaa 视频封面" }],
  },
  {
    id: "claude-zdr", who: "@claudeai", tags: ["官方"],
    title: "Claude Platform 上的公司可向符合条件的客户提供零数据保留（ZDR），进入公开测试",
    take: "Claude 宣布，在 Claude Platform 上构建产品的公司，现在可以通过 Enterprise Frontier Safeguards 向符合条件的客户提供零数据保留（ZDR），当天进入公开测试。",
    why: "对在 Claude 之上做产品、又需要满足客户数据不留存要求的团队有用。",
    bg: "零数据保留（ZDR）：服务方不保存请求和响应内容的数据处理方式。",
    links: [
      { title: "原帖", site: "X · @claudeai", href: x("claudeai", "2133640163351777650") },
      { title: "说明文章", site: "claude.com", href: "https://claude.com/resources/articles/offer-zero-data-retention-with-enterprise-frontier-safeguards" },
    ],
  },
  {
    id: "smolswarm", who: "@ben_burtenshaw · @huggingface", tags: ["一手亲历"], bulou: true,
    title: "Hugging Face 发布 SmolSwarm-9B：训练用于协作的小模型",
    take: "Hugging Face 的 Ben Burtenshaw 宣布发布 SmolSwarm-9B，一个训练用于协作的小模型。它以 agent 团队的形式，在 Pi 中的共享看板上协作解决问题，比模型单独工作或投票更快、更好、更高效。Hugging Face 转发了这条。",
    why: "多智能体协作的小模型实验，适合关注 agent 团队协作方式的人。",
    links: [
      { title: "发布帖", site: "X · @ben_burtenshaw", href: x("ben_burtenshaw", "2133593698151923881") },
      { title: "Hugging Face 转发", site: "X · @huggingface", href: x("huggingface", "2133632717703037077") },
      { title: "模型页", site: "huggingface.co", href: "https://huggingface.co/HuggingFaceSwarms/SmolSwarm-9B" },
    ],
    img: [{ src: "asset:benburtenshaw-smolswarm-thumb.jpg", alt: "SmolSwarm-9B 视频封面", ratio: "960/1200", caption: "@ben_burtenshaw 视频封面" }],
  },
  {
    id: "sabi-noema", who: "@sabi · @LinusEkenstam", tags: ["官方", "转述"],
    title: "Sabi 发布开源权重模型 Sabi Noema-1.5，称其为 30B 参数以下最强的开源权重模型",
    take: "Sabi 宣布发布 Sabi Noema-1.5，称它是 30B 参数以下最强的开源权重模型；另一条发布帖（@rahulchhabra07）称它是支持 Sabi 的 BrainLLM 的开源权重模型。Linus 引用说自己读完了随发布附带的博客文章，认为 Sabi 团队很专注。",
    why: "小尺寸开源权重模型的新选项；「最强」是发布方自己的说法。",
    links: [
      { title: "Sabi 发布帖", site: "X · @sabi", href: x("sabi", "2133358778930385115") },
      { title: "另一条发布帖", site: "X · @rahulchhabra07", href: x("rahulchhabra07", "2133371025475924110") },
      { title: "Linus 引用", site: "X · @LinusEkenstam", href: x("LinusEkenstam", "2133454922892910837") },
    ],
    img: [{ src: "asset:sabi-raycast-pair.jpg", alt: "左：Sabi Noema-1.5 配图；右：歸藏试用 Raycast Agents 截图", ratio: "2180/900", caption: "左：@sabi 帖子配图（本条）；右：@op7418 帖子配图（下一条 Raycast Agents）" }],
  },
  {
    id: "raycast-agents", who: "@raycast · @op7418 · @LinusEkenstam", tags: ["官方", "一手亲历"],
    title: "Raycast 发布 Raycast Agents；歸藏试用后认为没有非用不可的理由",
    take: "Raycast 发布新应用 Raycast Agents，称这是「为新时代打造的新应用」，可免费下载。歸藏试用后说：界面漂亮，该有的都有，但没有特别独特的地方，能连接 Raycast 本身算一个；可以使用 ChatGPT 和 Claude 的额度（如果买了订阅），能做一些 agent 编排，并支持手机远程控制。Linus 则称赞这是一款出色的产品。",
    why: "桌面 agent 应用又多了一个；两边评价不同，可参考歸藏列出的具体功能再决定是否试。",
    links: [
      { title: "Raycast 发布帖", site: "X · @raycast", href: x("raycast", "2133579155639849332") },
      { title: "歸藏试用", site: "X · @op7418", href: x("op7418", "2133605827869397421") },
      { title: "Linus 评价", site: "X · @LinusEkenstam", href: x("LinusEkenstam", "2133639813928804774") },
    ],
    img: [{ src: "asset:sabi-raycast-pair.jpg", alt: "左：Sabi Noema-1.5 配图；右：歸藏试用 Raycast Agents 截图", ratio: "2180/900", caption: "右：@op7418 帖子配图（本条）；左：@sabi 帖子配图（上一条 Sabi Noema-1.5）" }],
  },
];

const tut: Item[] = [
  {
    id: "socratic-tutor", who: "@dotey · @deedydas", tags: ["转述", "一手亲历"],
    title: "Jane Street 开源 socratic-tutor 技能：用苏格拉底式追问带你学，而不是直接给答案",
    take: "宝玉介绍，华尔街量化机构简街资本（Jane Street）开源了一个叫 socratic-tutor 的 AI 技能插件，针对看视频教学时「一看就会、一做就废」的问题。它背后是不停追问的「苏格拉底教学法」。宝玉说，和苏格拉底式提示词相比，做成 Skill 方便重用，也能避免模型在聊天中被带偏、忘记教学任务。教学节奏分三步：先摸底画进度条，把主题拆成 4 到 10 个子技能，出 3 到 5 道题摸底，画出 0 到 5 级的进度条；每次只问一句，答错就换更具体的小问题，连续两三次答错才告诉答案，答对了偶尔也会反问「你确定吗？」；再通过突击抽查防止死记硬背，要在两次以上独立测试中答出来才加分，全部达标后再通过一轮综合大考才算毕业。此前 Deedy 称它是用 AI 学习的最佳方式，自己每周用 4 小时。",
    why: "把 AI 当老师而不是答案机的现成工具，适合系统学习一个新领域。",
    links: [
      { title: "宝玉介绍", site: "X · @dotey", href: x("dotey", "2133399528870986168") },
      { title: "Deedy 原帖", site: "X · @deedydas", href: x("deedydas", "2133234052027342865") },
      { title: "Skill 地址", site: "github.com/janestreet", href: "https://github.com/janestreet/agent_skills" },
    ],
    img: [{ src: "asset:deedydas-socratic-tutor.jpg", alt: "socratic-tutor 演示截图", ratio: "1120/2048", caption: "@deedydas 帖子配图" }],
  },
  {
    id: "skill-carryover", who: "@dotey · @verysmallwoods", tags: ["一手亲历"],
    title: "宝玉：把长会话里积累的经验沉淀成 Skill，带到新会话里",
    take: "有人问：在一个长会话里反复迭代后产出很满意，一换新会话，只靠 Skill 提供的工具和文档，效果又回到一般水平，长会话里的经验怎么带过去？宝玉给出四步：一是从长会话中沉淀出 Skill，让模型根据做视频的经验写一个视频制作 Skill；二是积累基准，把之前做过的视频的输入和输出整理下来方便校验；三是开新会话用相同输入测试，并和基准对比，持续调优；四是如果差别大，把长会话的链接或名称发给新会话参考。评论区里 @verysmallwoods 补充了自己的做法：定期回看多个会话，把反复纠正过的写法、提过的要求整理成一份写作偏好文件，先由自己审核，新会话开始前让 Agent 先读；他强调在 AGENTS.md 中直接引用这个偏好文件，比整理成 Skill 再靠模型智能加载效果更好。宝玉回复说，不一定要 Skill，沉淀成文档也是一样的。",
    why: "解决长会话效果好、新会话效果差的常见问题，做法可以直接照搬到你自己的项目。",
    links: [
      { title: "宝玉原帖", site: "X · @dotey", href: x("dotey", "2133377437467554103") },
      { title: "verysmallwoods 补充", site: "X · @verysmallwoods", href: x("verysmallwoods", "2133516921219711296") },
      { title: "宝玉回复", site: "X · @dotey", href: x("dotey", "2133595549634859275") },
    ],
  },
  {
    id: "ui-research", who: "@emilkowalski", tags: ["一手亲历"],
    title: "emilkowalski 发布新技能 /ui-research：先研究该做什么，再动手实现",
    take: "Emil Kowalski 发布新技能 /ui-research。他说，随着模型越来越擅长实现，该处理更难的问题了：一开始到底该做什么。这个技能会替你研究一个问题领域，查看现有的模式，帮助你做出有根据的决定。",
    why: "把 agent 用在实现之前的决策阶段，适合做产品或界面设计的人。",
    links: [
      { title: "原帖", site: "X · @emilkowalski", href: x("emilkowalski", "2133541558259515411") },
      { title: "技能页面", site: "aiforui.dev", href: "https://aiforui.dev/skills/ui-research" },
    ],
  },
  {
    id: "gemini-live-tips", who: "@_philschmid", tags: ["一手亲历"],
    title: "Philipp Schmid 给出接入 Gemini Live API 的五条开发建议",
    take: "昨天发布的 Gemini Live Duplex 1 和 Gemini Live 1 之后，Google 的 Philipp Schmid 说明：Gemini Live API 在 Interactions 上重建，把面向浏览器和移动应用的原生 WebRTC 与面向后端的 WebSockets 统一到一个 API。后端创建 Interaction 并签发限定范围的 auth_token，让 API key 不出现在客户端；浏览器通过 HTTPS 发送一个 SDP offer，然后直接向 Gemini 传输流，无需后端转发媒体。他给出五条建议：客户端应用用 WebRTC 并开启 echoCancellation，防止播放声音触发误打断；在 WebSockets 上使用 Duplex 1 时，每 100 到 500 ms 发送一次零值 PCM 静音，并把播放缓冲保持在 250 ms 左右；把转写显示为按 transcript_id 区分的滚动字幕，并读取来源（「user」或「model」）；通话结束时调用 .complete()，付费档的 Duplex 1 按秒计费；需要 70 多种语言、会话中途插入文字、手动 VAD 或配合合作伙伴 SDK 时用 gemini-live-1，需要重叠对话和实时视觉时用 gemini-live-duplex-1（针对英语调优）。",
    why: "接手昨天的实时语音发布，给出了接入时容易踩坑的具体参数。",
    bg: "全双工（full-duplex）：双方可以同时说话、同时听，不必等对方说完。WebRTC：浏览器和移动端常用的实时音视频传输技术。",
    links: [{ title: "原帖", site: "X · @_philschmid", href: x("_philschmid", "2133367314980782579") }],
    img: [{ src: "asset:philschmid-gemini-live-thumb.jpg", alt: "Gemini Live 演示视频封面", ratio: "1200/675", caption: "@_philschmid 视频封面" }],
  },
  {
    id: "gemini-decisions", who: "@_philschmid", tags: ["一手亲历"],
    title: "Gemini Decisions API 回顾：一次处理 1,000 个问题，输出 token 为 0",
    take: "Philipp Schmid 提醒，两天前发布的 Gemini Decisions API 支持文本、图像、视频、音频和 PDF；noul 用于是/否判断，choice 用于 2 到 255 个固定选项，score 用于有序评分标准（建议 2 到 10 级）；一次可以处理 1,000 个问题，输出 token 为 0。指南里有 9 个多模态示例，并且对 agent 友好（在网址后加 .md 即可）。",
    why: "适合批量分类、审核和打分这类结构化判断任务。",
    links: [{ title: "原帖", site: "X · @_philschmid", href: x("_philschmid", "2133468323325325703") }],
  },
  {
    id: "zhangtao-pku", who: "@dotey", tags: ["转述"],
    title: "宝玉推荐张涛在北大的演讲《AI 时代的产品创新》，并整理了文字版",
    take: "宝玉推荐张涛在北大的演讲《AI 时代的产品创新：Manus 诞生的幕后、四大法则与新一代创业指南》，称值得做 AI 产品的人反复观看。原始视频有 2 个多小时，看文字稿也可以，但不建议去看网上的总结。宝玉整理了文字版，并在回复中附上 5 分 15 秒的现场原声高光合集。",
    why: "关于 AI 产品创新的一手分享，有文字版可以先浏览。",
    links: [
      { title: "宝玉推荐", site: "X · @dotey", href: x("dotey", "2133664125670875445") },
      { title: "高光合集", site: "X · @dotey", href: x("dotey", "2133691041236844953") },
      { title: "宝玉整理的文字版", site: "openartifacts.net", href: "https://openartifacts.net/a/4xogouj0nrwkjvf971bq" },
      { title: "YouTube 视频", site: "youtube.com", href: "https://www.youtube.com/watch?v=mfWsUDV12IM" },
    ],
    img: [{ src: "asset:dotey-zhangtao-pku.jpg", alt: "张涛北大演讲截图", ratio: "1740/1544", caption: "@dotey 帖子配图" }],
  },
];

const prompts: Item[] = [
  {
    id: "skill-extract-prompt", who: "@dotey", tags: ["一手亲历"],
    title: "从长会话中沉淀 Skill 的提示词",
    take: "宝玉在上面那条回答里给出的提示词，用于在做出满意结果后，让模型把长会话中的经验写成 Skill。原文如下。",
    why: "宝玉特别指出最后一句要求最关键：有了它，模型会自己补上那些「在这个会话里不用说也懂」的隐含信息。",
    code: [{
      text: "回顾这个会话里做视频的全过程，尤其是刚才这个满意的视频，把经验整理成一个视频制作 Skill。重点写清楚这几部分：\n\n- 完整的制作流程和关键步骤\n- 反复试错后定下来的参数、边界和偏好\n- 遇到不同情况时怎么判断、怎么处理，最好附上本次的具体例子\n- 失败过的做法和我纠正过的方向，以及为什么不行\n- 这个项目特有的约定和规则\n\n要求：一个没看过这个会话的新会话，只读这个 Skill，用同样的输入也能做出同样质量的视频。",
      note: "原文为中文。用于代码做视频的场景，换成你自己的任务类型（例如「写代码」「写文档」）即可套用。",
    }],
    links: [{ title: "原帖", site: "X · @dotey", href: x("dotey", "2133377437467554103") }],
  },
  {
    id: "muse-video2-face", who: "@Lonely__MH", tags: ["一手亲历"],
    title: "Muse Video 2 参考图锁脸提示词：一张参考图定人物，10 秒一镜到底",
    take: "Lonely 说 Muse 锁不住脸的问题用 Muse Video 2 解决了，并在评论区放出了使用的提示词。提示词要求长相、发型、妆容、服装全部照参考图来，全程画面里有且只有一个人物。",
    why: "做人物视频时保持人物一致是常见难点，这段提示词把参考图约束和负面词写得很细。",
    code: [{
      text: "一张参考图定人：长相、发型、妆容、服装全部照参考图来，不额外添加妆容细节，不换脸、不改脸型。场景：海边木栈道，日落前金色逆光，海面波光、栏杆与远处灯塔虚化成背景。10 秒一镜到底、绝不切镜：0–2s 低角度仰拍，沿栈道边走边摆；2–3s 卡在音乐重拍上甩手机 360° 旋转转场，带强运动模糊且不许推迟——旋转的只是镜头和背景，人物始终是同一个人、同一个身体连续转过去；3–5s 侧面跟拍与低角度仰拍交替；5–10s 转前置自拍，微笑拨头发，最后看向镜头收尾。全程手持轻微晃动、真实手机抓拍感、浅景深；皮肤保留毛孔与自然油光、不磨皮，海风吹动发丝和衣摆。全程画面里有且只有一个人物。卡点音乐，甩镜瞬间卡重拍。9:16、30fps。负面词：复制人、双人、重影、换脸、服装变化、甩镜推迟、手指错乱、硬切、水印、字幕。",
      note: "原文为中文。结构可拆为：参考图约束、场景、按秒分段的镜头、画质与风格、人物数量、画幅帧率、负面词。",
    }],
    links: [
      { title: "提示词（评论区）", site: "X · @Lonely__MH", href: x("Lonely__MH", "2133468467932381640") },
      { title: "演示帖", site: "X · @Lonely__MH", href: x("Lonely__MH", "2133468463574528289") },
    ],
    img: [{ src: "asset:lonely-muse-video2-thumb.jpg", alt: "Muse Video 2 演示视频封面", ratio: "675/1200", caption: "@Lonely__MH 视频封面" }],
  },
  {
    id: "codex-thread-names", who: "@ajambrosino", tags: ["一手亲历"],
    title: "Codex 小技巧：在自定义指令里规定线程如何命名、多久改名一次",
    take: "OpenAI 的 ajambrosino 分享：在自定义指令里，可以告诉 Codex 如何给你的线程命名，以及多久重命名一次。这条被 Dimillian 引用、dkundel 转发。",
    why: "线程多了以后，统一的命名规则能让侧栏更容易检索。",
    links: [{ title: "原帖", site: "X · @ajambrosino", href: x("ajambrosino", "2133586074102612196") }],
  },
];

const hot: Item[] = [
  {
    id: "astra-keyboard-free", who: "@localghost · @tdinh_me · @thsottiaux · @op7418 · @sama", tags: ["一手亲历"],
    title: "Astra 6.3「无键盘打字」演示引发讨论：有人先说是假的，自己复现后又改口",
    take: "localghost 发了一段演示：Astra 6.3 即使没有键盘、即使按错键、手指放错位置，也知道他想打什么，并问是否很快会看到新的电脑输入方式。原帖发布于窗口开始前（北京时间 12-17 04:19），但在过去 24 小时内被广泛传播：Tibo 转发，歸藏引用说「牛逼！即使没有键盘，在桌子上虚空打字，6.3 Astra 也可以还原他打的字」，Linus 称正在实时见证新人机交互的诞生。tdinh_me 起初说「I'd call this BS.」，表示要自己试，大约一小时后汇报；这条被 sama 转发。随后他连续更新：第一次测试「没用上 1 小时就能解码」；第二次测试后写道「Fuck, this is AGI」；一次更难的测试（他没有输入英文，也没有告诉模型，而且按错了很多键）之后写道「100% ACCURACY」。他接着提醒：如果你曾在公共场所、咖啡店或共享办公空间这类可能有摄像头的地方输入过密码，是时候改密码了。",
    why: "从「看手指动作还原输入」到安全提醒：如果这类能力属实，在摄像头前输入密码的风险会变大。演示来自个人帖子，复现也来自个人实测，没有官方说明。",
    voices: [
      { side: "起初质疑（tdinh_me）", quote: "I'd call this BS.", cite: "@tdinh_me" },
      { side: "复现之后（tdinh_me）", quote: "Fuck, this is AGI", cite: "@tdinh_me" },
    ],
    links: [
      { title: "localghost 演示原帖", site: "X · @localghost", href: x("localghost", "2133295916090261980") },
      { title: "tdinh_me：起初质疑", site: "X · @tdinh_me", href: x("tdinh_me", "2133394138439819530") },
      { title: "tdinh_me：第一次测试", site: "X · @tdinh_me", href: x("tdinh_me", "2133403769119621541") },
      { title: "tdinh_me：第二次测试", site: "X · @tdinh_me", href: x("tdinh_me", "2133427420808319032") },
      { title: "tdinh_me：更难的测试", site: "X · @tdinh_me", href: x("tdinh_me", "2133458888548925917") },
      { title: "tdinh_me：改密码提醒", site: "X · @tdinh_me", href: x("tdinh_me", "2133460434158333972") },
      { title: "Tibo 转发", site: "X · @thsottiaux", href: x("thsottiaux", "2133436434996760604") },
      { title: "歸藏引用", site: "X · @op7418", href: x("op7418", "2133437563050541433") },
      { title: "sama 转发质疑帖", site: "X · @sama", href: x("sama", "2133585824549941633") },
    ],
    img: [
      { src: "asset:tdinh-keyboard-pair.jpg", alt: "左：tdinh_me 复现测试视频封面；右：tdinh_me 更难测试视频封面", ratio: "3224/900", caption: "左：@tdinh_me 测试视频封面；右：@tdinh_me 后续测试视频封面" },
    ],
  },
  {
    id: "defer-to-future", who: "@bcherny · @dotey", tags: ["一手亲历", "转述"],
    title: "Boris Cherny：模型变强后，团队里有人把工作推迟到未来，等新模型更容易完成",
    take: "Claude Code 负责人 bcherny 说，随着模型变聪明，他注意到团队里有人把工作推迟到未来，那时更新的模型能更轻松地完成这些工作；与其今天做一个功能，不如推迟一两个月，等更强的模型出现。宝玉引用并称之为「传说中的『大睡理论』，大睡一觉，模型进步了很多活就不用自己干了」。",
    why: "对排期和投入的判断有影响：哪些工作值得现在做，哪些可以等模型进步。",
    links: [
      { title: "bcherny 原帖", site: "X · @bcherny", href: x("bcherny", "2133385146942529738") },
      { title: "宝玉引用", site: "X · @dotey", href: x("dotey", "2133389276293345319") },
    ],
  },
  {
    id: "anthropic-bans", who: "@op7418 · @lydiahallie", tags: ["官方", "转述"],
    title: "Anthropic 解释近期封号：打击滥用导致误封，建议被误封者申诉而不是注册新账号",
    take: "歸藏说，随着 Anthropic 风控政策越来越严格，开始波及一些海外用户；Anthropic 前一天专门发帖解释，让被误封的人申诉，包括较大的推特大 V 也被封了；他看到评论里被封的海外用户非常多，很多海外用户诟病封号不退钱。Anthropic 的 Lydia Hallie 在解释帖中说，一些正常账号也被卷了进去；封号变多，是因为他们加大力度阻止 Claude 上的滥用，例如转卖访问权限的账号农场（这也会让其用户的数据面临风险）、大规模蒸馏和网络攻击；他们也在封禁更多从不支持的国家使用 Claude 的账号，以及为绕过封禁而创建的账号。如果认为封禁是误封，请申诉而不是注册新账号：登录被封的账号并前往申诉页面。被封用户 @synthwavedd 说自己是 Ultra 订阅者，从 Claude 只能通过 Slack 使用时就在用，不知道被封原因。",
    why: "账号风控直接影响能否继续使用；官方给出的处理方式是申诉。",
    links: [
      { title: "歸藏转述", site: "X · @op7418", href: x("op7418", "2133484705920192951") },
      { title: "Anthropic 员工解释帖", site: "X · @lydiahallie", href: x("lydiahallie", "2133283399297298466") },
      { title: "被封用户的帖子", site: "X · @synthwavedd", href: x("synthwavedd", "2133234949780394325") },
    ],
  },
  {
    id: "trace-act", who: "@ns123abc · @ylecun", tags: ["转述"],
    title: "TRACE 法案引发开源权重模型阵营反对，LeCun 转发",
    take: "ns123abc 称，美国国会提出了两党支持的众议院法案 TRACE Act（H.R. 11301），将要求下载外国开源权重模型以及由其衍生的任何美国微调模型时进行 KYC（身份核验）；即使通过命令行和 API 下载，也要记录姓名、所属机构、已验证邮箱、电话和 IP，上传则需要政府证件；平台每次违规罚款 5 万美元，提供虚假用户信息罚款 1 万美元。帖子称 OpenAI 和 Anthropic 完全沉默，而开源生态在反击，并引用「We must not surrender those freedoms in the name of protecting them.」。LeCun 转发了这条。",
    why: "如果法案推进，会影响开源权重模型的获取方式。具体条款以上述帖子的说法为准，未核对法案原文。",
    links: [
      { title: "ns123abc 原帖", site: "X · @ns123abc", href: x("ns123abc", "2133235678435484051") },
      { title: "LeCun 转发", site: "X · @ylecun", href: x("ylecun", "2133406997001191808") },
    ],
    img: [{ src: "asset:ns123abc-trace-act.jpg", alt: "TRACE 法案相关配图", ratio: "500/700", caption: "@ns123abc 帖子配图" }],
  },
  {
    id: "sergey-brin", who: "@swyx · @techfund1", tags: ["转述"],
    title: "FT 报道：Sergey Brin 成为 Google AI 战略的关键人物",
    take: "techfund1 汇总 FT 的报道：Sergey Brin 已成为 Google AI 战略的关键人物，哪些项目获得芯片的决定越来越多地经过他；Noam Shazeer 在一次由 Brin 主导、削弱了部分 Gemini 重点研究项目的算力重新分配后几天内离开 Google 加入 OpenAI；Brin 认为谁先掌握递归式自我改进（RSI）谁就能主导 AI，并称这场竞赛对 Google 是生死攸关的威胁；他单方面的决策有时让 CEO Sundar Pichai 被蒙在鼓里；AlphaFold 团队在 7 月被悄悄解散，多数成员被调往 Gemini 项目。swyx 引用并评论：「holy shit, sergey went insane founder mode on GDM」。",
    why: "Google 内部资源分配的变化，可能影响 Gemini 研究方向。内容来自媒体报道的转述。",
    bg: "递归式自我改进（RSI）：AI 参与改进自身或下一代模型的过程。",
    links: [
      { title: "swyx 引用", site: "X · @swyx", href: x("swyx", "2133601461502419140") },
      { title: "techfund1 汇总", site: "X · @techfund1", href: x("techfund1", "2133525821448978840") },
    ],
    img: [
      { src: "asset:swyx-sergey-brin-pair.jpg", alt: "左：FT 报道截图一；右：FT 报道截图二", ratio: "1887/900", caption: "@swyx 帖子配图（左：截图一；右：截图二）" },
    ],
  },
];

const save: Item[] = [
  {
    id: "counting-prs", who: "@poteto · @jmwind", tags: ["一手亲历"],
    title: "poteto：统计 PR 和提交数不是为了多发 PR，而是给工程负责人一个发现异常值的信号",
    take: "poteto 说，很多人嘲笑统计 PR 和提交数，但没抓住重点：目标不是发出大量 PR，而是一个有用的信息性代理指标，让工程负责人可以围绕异常值展开对话。如果有人在 PR 数量和完成的项目上都超过所有人，且质量和打磨程度很高，这就是一个有用的信号，可以去问为什么，以及如何在组织里推广。她还提到能力的一面：即使你不一定想发上千个 PR，能高质量、有信心地做到这一点，也能解锁原本不会考虑的宏大项目，比如一名工程师独自把整个应用重写成另一种语言。她引用的 jmwind 图表中，橙色是 Shopify 工程团队的 PR 速度，蓝色是每 1 万个 PR 的事故数。",
    why: "关于 AI 编程时代如何衡量工程产出的讨论，适合带团队的人参考。",
    links: [
      { title: "poteto 原帖", site: "X · @poteto", href: x("poteto", "2133398629218210138") },
      { title: "jmwind 图表", site: "X · @jmwind", href: x("jmwind", "2133007274528379291") },
    ],
    img: [{ src: "asset:shopify-mollick-pair.jpg", alt: "左：Shopify PR 速度与事故率图表；右：AI 代码问题随时间变化的分析图", ratio: "3186/900", caption: "左：@jmwind 帖子配图（本条）；右：@emollick 帖子配图（下一条 Mollick）" }],
  },
  {
    id: "vibe-coding-paper", who: "@emollick", tags: ["一手亲历"],
    title: "Mollick 用论文的复现数据分析：AI 代码引入问题的概率几个月内下降 23%",
    take: "Mollick 先称赞论文作者附上了复现数据集，并说介绍论文的那条帖子的 AI 总结得并不好。他好奇论文没有讨论的一点，借助 Astra 分析：AI 代码是否随时间变好？答案是肯定的。即使控制了项目、AI 编程助手和代码改动的规模，引入问题的概率在短短几个月内仍下降了 23%。他补充，数据截止到 2026 年 2 月中旬，而按 agent 编程的时间尺度，那已经是很久以前了。",
    why: "对「AI 写的代码质量差」这类结论，提供了一个随时间变化的补充视角。",
    links: [
      { title: "Mollick 原帖", site: "X · @emollick", href: x("emollick", "2133439824182857758") },
      { title: "被引用的论文介绍帖", site: "X · @HowToPrompt__", href: x("HowToPrompt__", "2133232837600162188") },
    ],
    img: [{ src: "asset:shopify-mollick-pair.jpg", alt: "左：Shopify PR 速度与事故率图表；右：AI 代码问题随时间变化的分析图", ratio: "3186/900", caption: "右：@emollick 帖子配图（本条）；左：@jmwind 帖子配图（上一条 poteto / Shopify）" }],
  },
  {
    id: "idea-clusters", who: "@emollick", tags: ["一手亲历"],
    title: "新论文：AI 生成的想法会聚集在相似的想法周围，组合不同聚类的模型有帮助",
    take: "Mollick 介绍其实验室一位 PI、Meincke 博士的新论文：AI 生成的各类想法会聚集在相似的想法周围。GPT 家族和 Gemini 家族各自形成不同的区域，而开源权重 AI 的想法与 Claude 相似。组合来自不同聚类的模型会有帮助。",
    why: "如果你用 AI 做头脑风暴，混用不同家族的模型可能得到更多样的想法。",
    links: [
      { title: "原帖", site: "X · @emollick", href: x("emollick", "2133641926641668201") },
      { title: "论文", site: "papers.ssrn.com", href: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7829959" },
    ],
    img: [{ src: "asset:emollick-idea-clusters-1.png", alt: "AI 想法聚类图", ratio: "694/532", caption: "@emollick 帖子配图" }],
  },
  {
    id: "rea-720", who: "@morluto", tags: ["一手亲历"],
    title: "逆向工程工具 rea 发布 v7.2.0",
    take: "morluto 宣布 rea v7.2.0 上线，称有 152 位贡献者、1300 个已合并的 PR。更新包括更深入的 ARM 与 MIPS Ghidra 分析；可以查看 React Native / Hermes 应用、.NET NuGet 包、CarPlay 等；新增对 Python wheels、Amiga Hunk、Linux romfs 等格式的支持；agent 预算更紧，错误恢复更好，整体逆向流程更顺畅。",
    why: "如果你做逆向分析或让 agent 辅助分析二进制，可以看看新增格式和预算控制。",
    links: [
      { title: "原帖", site: "X · @morluto", href: x("morluto", "2133421138084802800") },
      { title: "发布页", site: "github.com/morluto", href: "https://github.com/morluto/rea/releases/tag/rea-agents-7.2.0" },
    ],
  },
  {
    id: "comfy-tatami", who: "@TimSweeneyEpic · @alexisrolland", tags: ["官方", "转述"],
    title: "Comfy 发布开源权重材质生成模型 Comfy Tatami，可商用",
    take: "Epic Games 的 Tim Sweeney 介绍，这是一个用 Quixel MegaScans 素材库训练的新开源权重材质生成模型，Epic 上个月开放了该素材库用于生成式 AI 训练。作者 Alexis Rolland 说，Comfy Tatami 是 Comfy 完全在内部微调的第一个开源权重模型，可免费商用；给它一张纹理图，它会返回一组 PBR 贴图：基础色、法线、高度、环境光遮蔽和粗糙度。它是在 Qwen-Image-Edit-2509 上对 Marigold V2 LoRA 做的一组微调，训练数据为 Megascans 和 MatSynth 材质。",
    why: "3D 和游戏美术可以从单张图片快速得到 PBR 贴图，且可商用。",
    bg: "PBR（基于物理的渲染）：用一组贴图描述材质的颜色、凹凸、粗糙度等属性，供渲染引擎使用。",
    links: [
      { title: "Tim Sweeney 介绍", site: "X · @TimSweeneyEpic", href: x("TimSweeneyEpic", "2133582474831909148") },
      { title: "作者发布帖", site: "X · @alexisrolland", href: x("alexisrolland", "2133307244985147838") },
    ],
  },
  {
    id: "ai-native-sdlc", who: "@addyosmani", tags: ["转述"],
    title: "Addy Osmani 分享：走向 AI 原生软件开发生命周期，从哪里开始",
    take: "Addy Osmani 分享文章《The path to an AI-native SDLC: where and how to start》。文章称，从 6 月到 9 月，合并到 Claude Code 代码库的 PR 增加了一倍多，需要回滚的比例下降了 40% 以上，并介绍团队如何开始朝这个方向转变。",
    why: "给想在团队中系统引入 AI 编程的人一个起点。",
    links: [
      { title: "原帖", site: "X · @addyosmani", href: x("addyosmani", "2133626124265816114") },
      { title: "文章", site: "claude.com", href: "https://claude.com/resources/articles/the-path-to-an-ai-native-sdlc-where-and-how-to-start" },
    ],
  },
  {
    id: "key-3dprint", who: "@dotey", tags: ["转述"],
    title: "GPT 6.3 Astra 案例：根据照片配钥匙，先用 Blender 建模再 3D 打印",
    take: "宝玉转发一个 GPT 6.3 Astra 案例：根据照片配钥匙，先用 Blender 建模，然后 3D 打印。他说应该还需要尺寸才对得上，但以后在网上发照片还是要注意别把钥匙照片也发上去。",
    why: "展示了从图片到实物的流程，也提醒了钥匙照片外泄的风险。",
    links: [
      { title: "宝玉帖子", site: "X · @dotey", href: x("dotey", "2133631736068108639") },
      { title: "案例原帖", site: "X · @skalskip92", href: x("skalskip92", "2133621869232160816") },
    ],
    img: [{ src: "asset:dotey-key-3dprint-thumb.jpg", alt: "照片配钥匙 3D 打印视频封面", ratio: "960/1200", caption: "@dotey 转发的视频封面" }],
  },
  {
    id: "zara-tutorial", who: "@zarazhangrui", tags: ["一手亲历"],
    title: "Zara Zhang 发布 8 分钟分步教程，讲解她之前的一个作品是怎么做的",
    take: "Zara Zhang 说，她做了一个 8 分钟的分步教程，讲解她是如何做出之前那个作品的，YouTube 链接在下方。",
    why: "作者亲手做的分步教程，适合想复现类似效果的人。",
    links: [{ title: "原帖", site: "X · @zarazhangrui", href: x("zarazhangrui", "2133355046574461414") }],
    img: [{ src: "asset:zara-aarti-pair.jpg", alt: "左：Zara Zhang 教程视频封面；右：6.3 astra 人体模型视频封面", ratio: "3224/900", caption: "左：@zarazhangrui 视频封面（本条）；右：@aarti_bagul 视频封面（圈外热帖）" }],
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
    <Page title="X 早报 · 2026-12-18" lang="zh-Hans" width="column" summary={"过去 24 小时你关注的账号和 AI 列表里值得看的内容：Anthropic 公开首批「Claude Conjectures」分子生物学候选发现并提供最高 1 亿美元资助验证，Claude 桌面版推出语音输入 quick write，Mistral 发布开源权重模型 Mistral 5 Nano 与 Flash，Meta 向开发者开放 Muse Realtime Voice；另有把长会话经验沉淀成 Skill 的做法和提示词、Jane Street 的苏格拉底式学习技能、Gemini Live API 接入建议，以及 Astra 6.3 无键盘打字演示引发的讨论。"}>
      <TableOfContents items={toc} />
      <Section id="top" heading="今日要点">
        <BulletList items={[
          "Anthropic 公开首批数百条「Claude Conjectures」分子生物学候选发现，并提供最高 1 亿美元资助供科学家验证；官方说明这些猜想尚未经实验确认。",
          "Claude 桌面版推出 quick write：按住快捷键说话即可在几乎任何应用里输入，或让 Claude 起草回复；手机端同时上线实时口译测试版。",
          "Mistral 发布开源权重模型 Mistral 5 Nano（95B / 7B 激活）与 Flash（422B / 24B 激活），与 NVIDIA 联合预训练；官方称两者在 Artificial Analysis 智能指数的开源权重模型中进入前五。",
          "补漏：Meta 通过 Meta Model API 向开发者开放语音到语音模型 Muse Realtime Voice。",
          "热点：Astra 6.3 无键盘打字演示引发讨论，tdinh_me 先质疑、自己复现后改口，并提醒在摄像头前输入密码的风险。",
        ]} />
      </Section>
      <Section id="ai" heading="AI">{ai.map(card)}</Section>
      <Section id="tut" heading="教程与干货">{tut.map(card)}</Section>
      <Section id="prompts" heading="提示词与命令">{prompts.map(card)}</Section>
      <Section id="hot" heading="热点">{hot.map(card)}</Section>
      <Section id="save" heading="值得收藏">{save.map(card)}</Section>
      <Section id="outside" heading="圈外热帖" caption="作者不在你的关注里。互动数为抓取值，原样列出；这些帖子在 metrics.json 中没有更早的快照，无法计算增长速度，按发布时长与互动量判断。">
        <Rows rows={[
          { title: "@BullMooseLink：花哨的 vibecoding 界面可能骗过公众", detail: "作者说，人们已经对 AI 的快速进步麻木，这带来一个意外后果：只要有一个看起来很酷、带数字的 vibecoding 界面，基本就能让公众相信你做出了任何离谱的软件。入选原因：观察列表账号 @fofrAI 引用，并建议做这类东西时要有验证正确性的流程、公开这个流程。互动（2026-12-18 06:43 北京时间抓取，发布约 20.9 小时）：点赞 21041，收藏 668，转发 1161，引用 23，回复 95，浏览 214961。" },
          { title: "@aarti_bagul：用 6.3 astra 做的整个人体模型", detail: "作者展示「The entire human body, by 6.3 astra」，附项目链接 the-human-atlas.openai.chatgpt.site。入选原因：@Dimillian 转发；发布约 6.5 小时已有 1221 次收藏。互动（2026-12-18 06:43 北京时间抓取，发布约 6.5 小时）：点赞 2046，收藏 1221，转发 263，引用 44，回复 73，浏览 96329。" },
          { title: "@covacut：让 Skydive 通过摄像头教自己照着截图画画", detail: "作者把摄像头对准一块空白画布，请 Skydive 教自己如何画出一张截图。入选原因：被两位独立的 AI 开发者推荐，@Dimillian 引用称「Actually the best Skydive demo!」，@dkundel 先转发、后引用称喜欢这种教育用途。互动（2026-12-18 06:43 北京时间抓取，发布约 20.7 小时）：点赞 1245，收藏 516，转发 82，引用 24，回复 51，浏览 156599。" },
        ]} />
        <Image src="asset:zara-aarti-pair.jpg" alt="左：Zara Zhang 教程视频封面；右：6.3 astra 人体模型视频封面" ratio="3224/900" caption="右：@aarti_bagul 视频封面（本条）；左：@zarazhangrui 视频封面（值得收藏）" />
        <Image src="asset:covacut-skydive-painting-thumb.jpg" alt="Skydive 教画画视频封面" ratio="1200/776" caption="@covacut 视频封面" />
        <LinkCards links={[
          { title: "@BullMooseLink 原帖", site: "X", href: x("BullMooseLink", "2133378893507961114") },
          { title: "@fofrAI 引用", site: "X", href: x("fofrAI", "2133538759564288240") },
          { title: "@aarti_bagul 原帖", site: "X", href: x("aarti_bagul", "2133596927119986726") },
          { title: "@Dimillian 转发", site: "X", href: x("Dimillian", "2133601406393458868") },
          { title: "@covacut 原帖", site: "X", href: x("covacut", "2133382277115900379") },
          { title: "@Dimillian 引用", site: "X", href: x("Dimillian", "2133453183611551754") },
          { title: "@dkundel 引用", site: "X", href: x("dkundel", "2133475644382355720") },
          { title: "@dkundel 转发", site: "X", href: x("dkundel", "2133416642055188624") },
        ]} />
      </Section>
      <Section id="recs" heading="推荐关注" caption="仅为建议，是否关注由你决定。">
        <Rows rows={[
          { title: "@FreThoAI", detail: "持续发布自己做的软件：为 Linux / Omarchy 做的邮件客户端 Sealwax、文本与代码编辑器 Stet；最近受 @Dimillian 的 Afterlife 启发，用 GPT-6.3 Astra 在浏览器里重建威尔士的 Kinmel Hall，并在往 WebGPU 迁移。由 @Dimillian 引用带出。" },
          { title: "@verysmallwoods", detail: "分享实用的 agent 工作流经验，例如把多次会话中反复纠正的写法整理成写作偏好文件、在 AGENTS.md 中直接引用，并写成 Skill learn-writing-taste；也连续记录用 GPT-6.3 + Blender 重现历史场景的过程。由 @dotey 引用带出。注意：近期帖子互动量不高。" },
        ]} />
        <LinkCards links={[
          { title: "@FreThoAI 主页", site: "X", href: "https://x.com/FreThoAI" },
          { title: "FreThoAI：Kinmel Hall 浏览器重建", site: "X · @FreThoAI", href: x("FreThoAI", "2133321693116703125") },
          { title: "FreThoAI：Kinmel 迁移到 WebGPU", site: "X · @FreThoAI", href: x("FreThoAI", "2133674487862460753") },
          { title: "@verysmallwoods 主页", site: "X", href: "https://x.com/verysmallwoods" },
          { title: "verysmallwoods：写作偏好文件", site: "X · @verysmallwoods", href: x("verysmallwoods", "2133516921219711296") },
        ]} />
      </Section>
      <Section id="todo" heading="今日可动手">
        <BulletList items={[
          "找一个效果满意的长会话，用宝玉的提示词让模型把经验整理成 Skill 或文档，再开新会话用相同输入对比结果。",
          "用 Jane Street 的 socratic-tutor 技能学一个你想补的主题，看看追问式学习是否适合你。",
          "如果你用 Claude 桌面版，在设置里打开 quick write 试试语音输入（测试版）。",
        ]} />
      </Section>
      <Section id="wrap" heading="小结">
        <BulletList items={[
          "今天的重点在模型与语音：Anthropic 的 Claude Conjectures、Claude 的语音输入与实时口译、Mistral 的开源权重 NemoChonks、Meta 面向开发者的 Muse Realtime Voice。",
          "开源权重模型继续是焦点：Mistral 新模型、Sabi Noema-1.5、Comfy Tatami，以及围绕 TRACE 法案的争论。",
          "干货集中在把经验固化下来：从长会话沉淀 Skill、写作偏好文件、/ui-research 技能。",
          "Astra 6.3 的无键盘打字演示从质疑到复现，引出了公共场所输入密码的安全提醒。",
        ]} />
      </Section>
    </Page>
  );
}
