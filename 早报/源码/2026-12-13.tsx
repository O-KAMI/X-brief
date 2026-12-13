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
    id: "astra-adopt", who: "@thsottiaux · @sama", tags: ["官方"],
    title: "GPT-6.3 Astra 发布次日：采用增速前所未见，订阅端一度变慢后恢复",
    take: "Tibo（@thsottiaux）说，他们从未见过一个模型的采用增长这么快，通常流量到峰值就会回落，这次却还在涨。同一条帖子里他承认，订阅套餐上 GPT-6.3 Astra 的默认速度和 fast 速度都略有下降，团队正在快速调配算力修复，API 没有问题。约 3.5 小时后他更新：「Speeds are back within target. Go wild.」（速度已回到目标范围。）他还提到，6.3 对基于时间的约束反应很好。Sam Altman 则列了一串 6.3 能做的事：构建复杂软件系统、发现新数学、自动化大量琐碎工作、控制机器人，「it can even order you a lobster salad」（甚至能帮你点一份龙虾沙拉）。",
    why: "如果你在订阅端用 6.3，昨天有一段时间的变慢是官方确认过的，现已恢复。时间约束是一条可以直接用的控制手段，见下方「提示词与命令」。",
    links: [
      { title: "Tibo：采用增速与速度下降", site: "X · @thsottiaux", href: x("thsottiaux", "2131814510151516209") },
      { title: "Tibo：速度回到目标范围", site: "X · @thsottiaux", href: x("thsottiaux", "2131869234397696476") },
      { title: "Sam Altman：6.3 亮点", site: "X · @sama", href: x("sama", "2131870791688175710") },
    ],
  },
  {
    id: "math-repo", who: "@danintheory · @sama · @gdb · @j_dekoninck", tags: ["官方", "转述"],
    title: "OpenAI math 仓库新增十二篇稿件：Schanuel 猜想、abc 猜想，以及 Dedekind zeta 的扩展黎曼猜想",
    take: "OpenAI 研究员 danintheory 发帖：「We made a transcendent update to our math repo.」（我们的数学仓库做了一次「超越」级更新。）链接指向仓库 history.md 的 12 月 12 日条目，原文写明共新增十二篇稿件：八篇属于超越数理论，包括 Schanuel 猜想、奇数 zeta 值的代数无关性；三篇属于丢番图问题，包括 abc 猜想的显式界；另有一篇题为《The extended Riemann hypothesis for Dedekind zeta functions》，称对每个数域，其 Dedekind zeta 函数的非平凡零点都在临界线上，取有理数的情形即黎曼猜想。条目还注明，12 月 7 日 Levent Alpöge 曾宣布他和同事用 Claude 在其中部分问题上得到结果，OpenAI 想分享自己的思路。sama 引用并写「enjoy!」，gdb 引用并写「we are in a discovery renaissance」（我们正处在发现的复兴期）。另外，j_dekoninck 称 GPT-6.3 Astra 在 MathArena 的预期表现为 97.7%，比第二名 GPT-6.2 Astra 的 86.4% 高 10% 以上；Tibo 引用该帖并写「Math is everwhere」。",
    why: "这是 AI 直接产出数学成果的一次集中发布，而且涉及黎曼猜想级别的命题。这些是仓库里的稿件，是否成立要等数学界审阅，目前不能当作已被证明。",
    bg: "黎曼猜想：关于黎曼 zeta 函数零点位置的著名未解难题。扩展黎曼猜想把同一结论推广到数域上的 Dedekind zeta 函数。",
    img: [{ src: "asset:jdekoninck-matharena-0.jpg", alt: "j_dekoninck 帖子中的 MathArena 成绩图", ratio: "1813/705", caption: "j_dekoninck 帖子配图：MathArena 成绩" }],
    links: [
      { title: "danintheory 原帖", site: "X · @danintheory", href: x("danintheory", "2131803672946630736") },
      { title: "sama 引用", site: "X · @sama", href: x("sama", "2131815797458923800") },
      { title: "gdb 引用", site: "X · @gdb", href: x("gdb", "2131833816721612879") },
      { title: "仓库 history.md（12 月 12 日条目）", site: "GitHub · openai/math", href: "https://github.com/openai/math/blob/main/history.md#december-12-2026" },
      { title: "Tibo 引用 MathArena 成绩", site: "X · @thsottiaux", href: x("thsottiaux", "2131845506997629286") },
      { title: "j_dekoninck 的 MathArena 帖", site: "X · @j_dekoninck", href: x("j_dekoninck", "2131713423331443025") },
    ],
  },
  {
    id: "arena", who: "@arena · @ArtificialAnlys", tags: ["转述"], bulou: true,
    title: "第三方评测：6.3 Astra 在 Agent Arena 首秀第 2，AA-Robotics 得 96 分",
    take: "Arena 称，GPT-6.3 Astra（Max）在 Agent Arena Index 首秀排第 2，与榜首 Claude Fable 5.2 的差距从 200 分缩小到 46 分。它在 3.4K 次真实 agent 会话中得 1,385 分，比 GPT-6.2 Astra 高 154 分（从第 13 升到第 2），超过 Claude Opus 5.5（1,361）和 Gemini 4 Neon（1,318）。分项：Agent Arena 总榜、Coding、Work、Multimodal 均为第 2，Chat 第 5；每个任务中位成本 $4.00，落在性价比帕累托前沿上。Artificial Analysis 称，GPT-6.3 Astra 在 AA-Robotics v0.1 得 96 分，是他们在零样本研究预览任务上测到的最高分，比 GPT-6.2 Astra（79）高 17 分；GPT-6 Astra 发布后的 14 周里，Astra 系列在该榜上涨了 +27，单任务耗时从 32 分钟降到 22 分钟。",
    why: "关注圈里昨天多是演示视频，这两条给出了真实会话和机器人任务上的第三方分数，可以和演示对照着看。",
    bg: "Agent Arena：用真实用户会话比较模型完成 agent 任务能力的排行榜。帕累托前沿：在成本与效果之间，没有别的选项能同时更便宜又更好。",
    img: [{ src: "asset:arena-agent-0.png", alt: "Arena 发布的 Agent Arena Index 排名图", ratio: "1/1", caption: "Arena 帖子配图" }],
    links: [
      { title: "Arena 原帖", site: "X · @arena", href: x("arena", "2131844160198148415") },
      { title: "Artificial Analysis 原帖", site: "X · @ArtificialAnlys", href: x("ArtificialAnlys", "2131542968603668871") },
    ],
  },
  {
    id: "inkling", who: "@thinkymachines", tags: ["官方"], bulou: true,
    title: "Thinking Machines 发布 Inkling 2 Mini Base，供研究训练如何塑造模型性格与对齐",
    take: "Thinking Machines 宣布发布 Inkling 2 Mini Base，目的是让外界能公开研究模型的性格（character）和对齐如何被训练过程塑造。可在 Tinker 和 Hugging Face 上获取。",
    why: "基础模型（Base）保留了后训练之前的状态，适合拿来研究对齐训练前后的差异。这条只在观察名单的转发里出现，你的关注和列表里没有。",
    bg: "Base 模型：只经过预训练、尚未做指令微调和对齐的版本。",
    links: [
      { title: "Thinking Machines 原帖", site: "X · @thinkymachines", href: x("thinkymachines", "2131512385060155713") },
      { title: "发布说明", site: "thinkingmachines.ai", href: "https://thinkingmachines.ai/news/inkling-2-mini-base/" },
    ],
  },
  {
    id: "nim", who: "@NVIDIAAI", tags: ["官方"],
    title: "Perplexity 的决策模型 pplx-decider 上架 NVIDIA NIM",
    take: "NVIDIA AI 宣布 Perplexity 首个上架 NVIDIA NIM 的模型 pplx-decider，称其为 Perplexity 的决策模型（decision model）。两种用法：试用免费托管端点，或下载 NIM 在自己的基础设施上运行。",
    why: "需要在自有环境里部署一个做决策或路由的模型时，多了一个可以本地跑的选项。",
    bg: "NVIDIA NIM：NVIDIA 打包好的模型推理容器，可部署在自己的 GPU 上。",
    img: [{ src: "asset:nvidia-pplx-thumb.jpg", alt: "NVIDIA 介绍 pplx-decider 上架 NIM 的视频封面", ratio: "16/9", caption: "视频封面" }],
    links: [{ title: "NVIDIA AI 原帖", site: "X · @NVIDIAAI", href: x("NVIDIAAI", "2131531993108344877") }],
  },
];

const tut: Item[] = [
  {
    id: "audio", who: "@op7418 · @dotey · @EianLu", tags: ["一手亲历", "转述"],
    title: "6.3 原生音视频理解的实际用法：分轨、乐谱分离、练琴反馈",
    take: "歸藏（@op7418）实测，GPT-6.3 Astra 能把一段大家疯狂插话、抢话的录音分成 4 条独立音轨，还能给音频美化、降噪，制作对应的空间立体声，并分析每个人的情绪。宝玉（@dotey）转贴的案例包括：把四重奏的乐谱分离出来；因为能理解动作和声音，可以用来解说体育比赛视频；情感和动作分析效果不错。他还试了用 6.3「测谎」，提示词要求从面部表情、肢体语言、声音分析对方在说谎还是说真话，并直接在视频上加上实时分析仪表。EianLu 转述一位专业音乐人的文章，列出的用法有：当练琴或唱歌私教，直接听录音指出跑调和音色问题；用手机拍弹钢琴的视频，连听带看，再用 Blender 还原双手骨骼和指法；听完 500 首老歌自动挑错。",
    why: "音视频理解不只是「能看能听」，分轨和乐谱分离这类原本要专门工具的活，现在可以用一句话交代。测谎类用法没有可靠依据，适合当演示看，不宜当真。",
    links: [
      { title: "歸藏：抢话录音分成 4 条音轨", site: "X · @op7418", href: x("op7418", "2131659779194180060") },
      { title: "宝玉：四重奏乐谱分离", site: "X · @dotey", href: x("dotey", "2131527651336785981") },
      { title: "宝玉：解说体育比赛视频", site: "X · @dotey", href: x("dotey", "2131530769374052836") },
      { title: "宝玉：情感与动作分析", site: "X · @dotey", href: x("dotey", "2131587705012429126") },
      { title: "宝玉：测谎尝试与提示词", site: "X · @dotey", href: x("dotey", "2131604945707397377") },
      { title: "EianLu 转述音乐人用法", site: "X · @EianLu", href: x("EianLu", "2131741955621265533") },
      { title: "sound4movement 原文：gpt-6.3 astra for professional musicians", site: "X · @sound4movement", href: x("sound4movement", "2131466762399162531") },
    ],
  },
  {
    id: "layerfs", who: "@yifanxu_ephai（由 @tianyi 转发）", tags: ["官方"],
    title: "LayerFS 2.0：给多个 agent 共用的文件系统，每次工具调用记成一次提交",
    take: "LayerFS 2.0 正式发布，作者称这是预发布版本（pre-release），MIT 开源。要点：用 PostgreSQL Store 时，不同电脑上的 agent 可以在同一个项目里工作、共享同一份历史；每个 agent 的每次工具调用都会成为一次 Commit，同一 Branch 上的 agent 能立刻看到彼此的提交；冲突在工具调用提交时就被发现，对不应冲突的文件可用 last-writer-wins 规则（.lww）。运行环境方面，1.0 只有 Docker，2.0 增加 Apple container 和 Lima 虚拟机，也能在 macOS 和 Linux 上原生运行 Workspace，不用虚拟机。SQLite Store 可备份到 MinIO 或 Cloudflare R2；2.0 还会压缩，保留全部有效历史并回收没有 Branch 能访问到的数据。安装方式是把一段提示词交给你的编程 agent。",
    why: "你同时用 Codex、Claude Code 和 Antigravity，有时在同一个项目上干活。多 agent 共享历史、在工具调用时发现冲突，正对着这种场景。注意它还是预发布。",
    bg: "Commit / Branch：沿用 git 的说法，提交是一次改动记录，分支是一条独立的改动线。",
    links: [
      { title: "LayerFS 2.0 发布帖", site: "X · @yifanxu_ephai", href: x("yifanxu_ephai", "2131705629085499741") },
      { title: "tianyi 的转发", site: "X · @tianyi", href: x("tianyi", "2131716455179973052") },
    ],
  },
  {
    id: "kickoff", who: "@EianLu", tags: ["一手亲历"],
    title: "视频开工单：开工前让 AI 先把所有事项写清楚",
    take: "EianLu 分享自己做视频攒出来的流程：每支视频正式开工前，AI 先写一张开工单，写清楚做什么片、用途、时长、画幅、风格、故事、分镜、画面文字、是否配音、配乐和必备音效、预算（超了就停下询问或申请追加）、哪些事 AI 可以定、哪些必须问人、怎么交付、字幕怎么做、成片放哪。开工后照单执行，花费有上限；做完拿成片和开工单逐条核对，看有没有漏掉或做错。他说这样自己只需花 10 分钟和 AI 聊想法，之后直接看成片预览。",
    why: "把「一步一问」改成开工前一次确认、完工后逐条验收，这个做法也能搬到写代码或做文档的长任务上。",
    links: [{ title: "EianLu 原帖", site: "X · @EianLu", href: x("EianLu", "2131577279755211093") }],
  },
];

const prompts: Item[] = [
  {
    id: "rules-audit", who: "@EianLu（@miles_mazy 引用推荐）", tags: ["一手亲历"],
    title: "给旧模型写的规则做体检：一段发给 Codex 的迁移提示词",
    take: "EianLu 认为，之前攒下的 AGENTS.md、规则、Skills 和记忆很多是为旧模型写的，换到更强的模型上会拖慢它，于是给出一段完整提示词，让 Codex 盘点、诊断并迁移这些规则。流程是：第一步只读盘点；第二步逐条判断规则是在补旧模型的短板，还是在表达真实需求；第三步列出必须保留的内容，包括安全与权限边界；第四步先出报告，等你回复「执行」后再备份并修改。该帖收藏 5970、点赞 4039（抓取时）。",
    why: "你同时用 Codex、Claude Code 和 Antigravity，规则文件可能分散在 AGENTS.md、CLAUDE.md 等处。这段提示词要求先只读、先备份、拿不准的先问，风险可控，适合换模型后跑一遍。",
    code: [{
      text: "【GPT-6.3 Astra 规则体检与迁移】\n\n你现在运行在 GPT-6.3 Astra 上。我积累的全局规则、skills 和记忆里，有很多是为了弥补旧模型的短板写的。放到更强的模型上，它们反而会拖慢你、限制你。请帮我做一次完整的体检和迁移。\n\n第一步：盘点（这一步只读，不改动任何东西）\n找出所有会影响你行为的东西，列出路径或位置：\n- 规则文件：全局和各项目的 AGENTS.md / AGENTS.override.md，以及 CLAUDE.md、.cursorrules 等同类文件\n- Skills：所有 skills 目录下的 SKILL.md 和它们引用的子文档\n- 配置：写死的模型 ID、reasoning / mode、service_tier 等参数\n- 自定义指令、记忆、项目说明（你改不了的也要列出来）\n- 其他：MCP 和工具配置、提示词模板、hooks、自动化脚本里的 prompt\n\n第二步：逐条诊断\n对每条规则都问一句：它是在补旧模型的短板，还是在表达我真实的需求？重点找这几类：\n1. 过时的强制步骤：比如\"每次修改前先读完 A/B/C 文档\"\"每次都要跑全部测试\"。改成按情境引用，比如\"改 schema 时看 database.md\"\n2. 过度刹车：比如\"任何操作都先问我\"\"第一版写完就停下等我审核\"。这会让新模型过早停工。改成写清楚\"做到什么程度算完成\"\n3. 一步步的操作菜谱：删掉，只留下目标、约束和完成标准\n4. 模糊的 skill 触发：比如\"处理数据库相关工作\"，改成明确的时机，比如\"新增或修改 migration 时使用\"。SKILL.md 主文件只做路由，细节放进子文档按需读取\n5. 6.3 已经原生具备的能力：比如\"视频先截帧、音频先转录再分析\"这类绕路规则\n6. 冲突和重复：互相矛盾、重复叠加、优先级不清的规则要合并。并明确写上\"我当前的指令优先于 skill 里的指令\"\n7. 过期配置：模型 ID 还指向 gpt-6.2-astra；6.3 不支持的 Pro mode；\"ultrafast\" 档位（改成 \"fast\" 或删掉）\n8. 情绪化写法：全大写、\"绝对不要\"\"否则后果严重\"这类恐吓式措辞，改成平静、说明原因的表述\n\n第三步：这些必须保留\n- 安全和权限边界：密钥和凭证、删除、付款、对外发布、不可逆操作前的确认\n- 业务硬约束：输出格式、命名规范、设计规范、品牌风格、下游系统依赖的约定\n- 我明确表达过的个人偏好（语言、语气、篇幅等）\n- 拿不准的标记出来问我，不要自己删\n\n第四步：输出与执行\n1. 先给我一份报告：每个文件标出「保留 / 精简 / 改写 / 删除」，各附一句理由；改写的部分给出 diff\n2. 等我回复\"执行\"后，先把原文件备份（命名为 *.bak-6.2 或放进 _backup 目录），再动手修改\n3. 你没法直接修改的（如 ChatGPT 自定义指令、记忆），给我一份可以直接粘贴的新版本\n4. 删减风格类规则时尽量分批，方便我在同样的任务上对比效果\n5. 最后汇总：改了哪些文件、删了多少条规则、哪些地方还需要我人工确认\n\n完成标准：所有规则来源都已审过，每处改动都有备份，我能一眼看懂每处改动的原因。",
      note: "原文为中文，照录提示词正文。如果你用的不是 GPT-6.3 Astra，把开头的模型名换成你实际在用的模型再发。",
    }],
    links: [
      { title: "EianLu 原帖", site: "X · @EianLu", href: x("EianLu", "2131627484479438968") },
      { title: "miles_mazy 的引用推荐", site: "X · @miles_mazy", href: x("miles_mazy", "2131683989115068455") },
    ],
  },
  {
    id: "time-limit", who: "@thsottiaux", tags: ["官方"],
    title: "用时间约束控制 6.3 的投入程度",
    take: "Tibo 说 GPT-6.3 Astra 对基于时间的约束反应很好，并给出两种说法。该帖收藏 2511、点赞 20015（抓取时）。",
    why: "一句话就能告诉模型这次要快还是要精，不用每次重新描述质量要求。",
    code: [
      { text: "Quick, I need this in 2 mins", note: "「快点，我 2 分钟内就要。」用于要快、可以粗一点的场合。" },
      { text: "You can take 20 mins on this, no problem it's not urgent and I prefer it to be very polished", note: "「这个你可以花 20 分钟，不急，我希望它非常精致。」用于不赶时间、要打磨的场合。" },
    ],
    links: [{ title: "Tibo 原帖", site: "X · @thsottiaux", href: x("thsottiaux", "2131634402371518654") }],
  },
  {
    id: "qmsht", who: "@dotey（转贴 @Khazix0918 的提示词）", tags: ["一手亲历"],
    title: "《清明上河图》Blender 重建提示词：真实三维空间、无人物但有生活痕迹、持续模式多子 Agent 迭代",
    take: "卡兹克（@Khazix0918）说自己的 GPT-6.3 Astra 花了 3 小时做出《清明上河图》世界。宝玉转贴并推荐了这段提示词，称其值得学习；@cnyzgkc 回复说照着用，GPT 6.3 Astra 一次就出了结果。",
    why: "写法上有几处可借鉴：明确要求真实三维空间而非单镜头假透视，用不出现的人物反衬「生活痕迹」，指定交付物，并让多个子 Agent 从不同角度挑毛病。",
    bg: "持续模式（Persistent mode）：让 agent 长时间连续工作、自主迭代的模式。",
    code: [{
      text: "使用 Blender，以照片级真实的质量，将张择端的《清明上河图》重建为一个完整、可信、可从不同机位拍摄的三维世界。深入研究原画全部细节，以及北宋时期的建筑、城市规划、桥梁、船舶、商铺、道路、水系、器物、材料与市井环境，尽可能精确地还原虹桥、汴河、两岸街市、船只和整体城市空间结构。场景中不需要出现任何人物，但必须保留强烈的生活痕迹与刚刚有人活动过的证据，例如开着门的店铺、摆放好的货物、停靠和轻微晃动的船只、被风吹动的旗帜与布料、使用过的器物、灯光、烟火痕迹以及丰富的环境细节。制作一段 60 秒的 4K 电影级漫游视频，充分追求建筑建模、材质、水面、木材、石材、瓦片、布料、自然光、空气透视、反射、折射、环境动态和镜头语言的真实感。整个场景必须建立在真实三维空间之上，不要依赖只服务于单一镜头的假透视或二维拼接。请充分利用持续模式与多个子 Agent，自主研究、建模、渲染、审查、比较、修改并反复迭代，让不同子 Agent 从历史还原、建筑结构、材质、光照、环境动态、镜头语言和整体真实感等角度批评当前结果，找出所有暴露 CG 感的破绽，并持续改进，直到最终效果仿佛真的有人带着现代电影摄影机穿越回了北宋拍下这段影像。最终交付完整的 Blender 工程、最终视频，以及每轮迭代的关键改进记录。",
      note: "原文为中文，照录。",
    }],
    links: [
      { title: "宝玉转贴的提示词", site: "X · @dotey", href: x("dotey", "2131605797725495331") },
      { title: "卡兹克的成果视频", site: "X · @Khazix0918", href: x("Khazix0918", "2131535183144996911") },
    ],
  },
  {
    id: "speed100", who: "@Khazix0918", tags: ["一手亲历"],
    title: "「100 倍」优化提示词：让模型质疑整套协同架构来提速",
    take: "卡兹克建议，用 6.3 玩 Blender 时，可以先用「100 倍」的提示词让它优化建模和渲染速度。他说自己目前用 M5 Max+128G 的 Mac Studio 和 AMD R9+5080 的 Windows 并行建模和渲染，用这句话得到了很多优化。",
    why: "把目标写成夸张的倍数，并明确允许质疑架构、技术选型和「这件事是否还有必要」，比单纯说「优化一下」更容易逼出结构性改动。",
    code: [{
      text: "我现在感觉我们用blender建模和渲染速度太慢了，我们是本机跟另一台5080的电脑一起协同的。有没有办法在保证质量的前提下，把我们的建模速度、渲染速度提升100倍，我们渲染最终的质量提升100倍，成本降低100倍。允许质疑所有现有的协同架构、技术选型和实现方式，甚至可以思考某些工作本身是否还有存在的必要。基于真实的代码和最近的运行数据，寻找这个系统真正的性能极限。",
      note: "原文为中文，照录。其中的硬件描述按你自己的环境替换。",
    }],
    img: [{ src: "asset:khazix-speed-0.png", alt: "卡兹克帖子配图", ratio: "840/804" }],
    links: [{ title: "卡兹克原帖", site: "X · @Khazix0918", href: x("Khazix0918", "2131732895127794016") }],
  },
  {
    id: "rage", who: "@poteto", tags: ["一手亲历"],
    title: "poteto 的游戏开发「rageprompt」：并行多版本、机器人集群找 bug、把 bug 变成性质测试",
    take: "poteto 发了一段语气夸张的游戏开发提示，内容其实是一套 agent 集群工作法：并行做 5 个版本留最好的；派大量无头机器人把地图玩坏，找穿模、刷物品和崩溃；让机器人找出无聊的退化策略并修掉；找出隐含不变式并证明或给出反例；把每个 bug 变成永久的性质测试；压测性能后在不破坏功能的前提下精简代码；不接受「能跑」的口头结论，要实际启动游戏验证。末尾附了一串游戏设计术语，用来给集群下指令。该帖点赞 7969、收藏 4084（抓取时）。",
    why: "去掉语气，这是一份可迁移的清单：多版本择优、自动化压力测试、回归用性质测试锁住、要求实证验证。术语清单也能帮你叫出「手感」问题的名字。",
    bg: "性质测试（property test）：描述程序应始终满足的性质，由测试框架自动生成大量输入去找反例。coyote time：角色离开平台边缘后仍可短暂起跳的宽容时间。",
    code: [{
      text: "rageprompt like a super overlord\n\n• spawn a fuckton of agents to megacook 5 different versions of the game in parallel. keep the best and delete the others\n• mass swarm 10,000 headless bots to grief the map until they clip through walls, dupe loot, or crash the server. save every crash as a replay seed and don't stop until all 10,000 pass\n• swarm it hard: have bots play 1,000 matches like the most disgusting rats imaginable. find every degenerate strategy and patch out the boring ones\n• effort max. find every implicit invariant in the loot and extraction loop (no dupes, no softlocks, no clipping out of bounds). prove them or hand me a counterexample. make no mistakes\n• turn every scuffed bug into a permanent property test so the next swarm can never reintroduce it\n• spawn 200 exploding cars downtown, profile until it holds 120fps, then delete half the codebase without breaking anything\n• stop telling me \"it works.\" i buy tokens for you to know what the problem is. boot the game, verify it empirically, and get everybody back to work before i get really mad\n\nsome words to yell at the swarm:\n\n• favor the shooter\n• bullet magnetism\n• hit confirmation\n• sound occlusion\n• audio prioritization\n• silhouette readability\n• air strafing\n• momentum preservation\n• coyote time\n• input buffering\n• the 40 second rule (for open world games)\n• visual weenies\n• sightlines\n• weight transfer\n• drift forgiveness\n• active ragdolls\n• systemic interactions\n• diegetic UI\n• audio ducking\n• loot gradient\n• variable ratio rewards\n• pity timer\n• economy sink\n• encumbrance\n• rubber banding\n• oneshot protection\n• AI director\n• invisible tutorial",
      note: "中文对照：并行生成 5 个版本，留最好的；派 10,000 个无头机器人捣乱地图，直到穿墙、刷物品或让服务器崩溃，每次崩溃存成回放种子，直到全部通过；让机器人打 1,000 局找出所有退化策略并修掉无聊的那些；找出战利品与撤离循环里的隐含不变式（不重复、不死锁、不出界），证明或给出反例；把每个 bug 变成永久性质测试；生成 200 辆爆炸汽车做性能分析，稳定 120fps 后在不破坏功能的前提下删掉一半代码；不要只说「能跑」，要启动游戏实证验证。下方术语包括：子弹吸附、命中反馈、声音遮挡、剪影可读性、土狼时间、输入缓冲、视线、重量转移、漂移宽容、叙事内 UI、音频闪避、保底机制、经济回收、负重、橡皮筋、防秒杀、AI 导演、隐形教程等。",
    }],
    links: [{ title: "poteto 原帖", site: "X · @poteto", href: x("poteto", "2131783153215766591") }],
  },
];

const hot: Item[] = [
  {
    id: "voices-taste", who: "@op7418 · @miles_mazy · @emilkowalski · @shadcn", tags: ["一手亲历"],
    title: "圈内声音：6.3 的沟通与审美",
    take: "多数关注者在晒 6.3 的 3D 和视频成果，也有人指出老问题仍在。",
    why: "演示很亮眼，但沟通方式和审美上的分歧说明，产出好看不等于协作顺手。",
    voices: [
      { side: "批评（歸藏）", quote: "「3D 这块确实拉满了，其他老问题，比如说防御性编程、不说人话等，有改善，但是依然存在」", cite: "@op7418" },
      { side: "批评（miles_mazy）", quote: "「沟通依然费劲，不讲人话…… 审美一如既往的差！」", cite: "@miles_mazy" },
      { side: "折中（emilkowalski）", quote: "“Designers will still say Astra 6.3 designs are slop, and they can be, but the fact that someone with no design background at all can get results this good is pretty crazy.”（设计师仍会说 Astra 6.3 的设计是 slop，有时确实是；但完全没有设计背景的人也能做出这么好的结果，这很惊人。）", cite: "@emilkowalski" },
      { side: "提醒（shadcn）", quote: "“But not every website needs to be a showcase of what’s possible.”（但不是每个网站都需要成为「能做到什么」的展示橱窗。）", cite: "@shadcn" },
    ],
    links: [
      { title: "歸藏", site: "X · @op7418", href: x("op7418", "2131597480441876961") },
      { title: "miles_mazy", site: "X · @miles_mazy", href: x("miles_mazy", "2131663847106764849") },
      { title: "emilkowalski", site: "X · @emilkowalski", href: x("emilkowalski", "2131532906489385158") },
      { title: "shadcn", site: "X · @shadcn", href: x("shadcn", "2131779314433814707") },
    ],
  },
  {
    id: "voices-video", who: "@levelsio · @Dimillian · @hq4ai", tags: ["一手亲历", "转述"],
    title: "圈内声音：Astra 的视频是怎么做出来的",
    take: "levelsio（你未关注）公开质疑 6.3 做视频是不是用了视频模型；Dimillian 回答说不是，它是用 Blender 等建模工具或引擎构建真实资产，再组装成视频。hq4ai 进一步判断，说明类、科普类、插图动画类这类非叙事影像需求，6.3 基本已经吃掉；宝玉转发，歸藏回复「同意」。",
    why: "弄清视频是「生成」还是「建模后渲染」，决定了它能否修改、复用和精确控制。",
    voices: [
      { side: "疑问（levelsio）", quote: "“Am I being trolled or how is Astra 6.3 producing videos? Is it generating with video models?”（我是被恶搞了吗，Astra 6.3 是怎么做出视频的？是用视频模型生成的吗？）", cite: "@levelsio" },
      { side: "回答（Dimillian）", quote: "“No it’s building real assets using blender or whatever modeling tools or engine needed for the task and then assemble a video from it.”（不是，它用 Blender 或任务所需的建模工具、引擎构建真实资产，再由此组装成视频。）", cite: "@Dimillian" },
    ],
    links: [
      { title: "levelsio 的疑问", site: "X · @levelsio", href: x("levelsio", "2131642097451282885") },
      { title: "Dimillian 的回答", site: "X · @Dimillian", href: x("Dimillian", "2131671966494916705") },
      { title: "hq4ai：视频模型面临大模型冲击", site: "X · @hq4ai", href: x("hq4ai", "2131680464155075032") },
    ],
  },
];

const save: Item[] = [
  {
    id: "afterlight", who: "@Dimillian", tags: ["一手亲历"],
    title: "Afterlight：6.3 在浏览器里做出的自定义 3D 引擎，含多次反弹全局光照",
    take: "Dimillian 展示了用 GPT-6.3 Astra 做的、可直接在浏览器里体验的 Afterlight 场景。他说最初目标只是让它实现一个净室版全局光照，结果做得更多。线程说明：这是自定义引擎，three.js 只用于相机和 GPU 缓冲等基础组件，多次反弹的漫反射全局光照用 C++，材质着色和 BRDF 用 GLSL，另有自定义 HDR 和自定义体积光；纹理是它自己用 imagen 生成贴图，再在代码里加磨损和噪点，其余 3D 模型和资产全部由代码生成，没用 Blender 或其他建模工具；整个过程是一次约 3 小时的 persistent 任务，中间有一些引导以增加细节。该帖点赞 8290、收藏 6628（抓取时）。",
    why: "这是目前看到的、把渲染管线本身交给模型从零实现的代表案例，线程里有技术清单，适合收藏后细看。",
    bg: "全局光照（GI）：模拟光线在物体间多次反射，让阴影和颜色更自然。净室实现：不看现有实现，独立重新写出。",
    img: [
      { src: "asset:dimillian-afterlight-0.jpg", alt: "Afterlight 场景截图", ratio: "2048/1152" },
      { src: "asset:dimillian-afterlight-tech-0.png", alt: "Afterlight 所用技术清单", ratio: "1658/920", caption: "线程中的技术清单" },
    ],
    links: [
      { title: "Afterlight 主帖", site: "X · @Dimillian", href: x("Dimillian", "2131676819099361417") },
      { title: "引擎构成说明", site: "X · @Dimillian", href: x("Dimillian", "2131676822584844724") },
      { title: "资产与纹理说明", site: "X · @Dimillian", href: x("Dimillian", "2131676835276878004") },
      { title: "技术清单", site: "X · @Dimillian", href: x("Dimillian", "2131676841048240493") },
    ],
  },
  {
    id: "cpp3d", who: "@dotey（引用 @petergostev）", tags: ["转述"],
    title: "C++ 3D 动画样式开源：630 种动画风格可浏览、可改造",
    take: "宝玉引用 petergostev 的 C++ 视频，说「这也太酷了，完全可以做 3D 动画电影了」，同时指出「人物有待加强」，并说明作者用的样式已经开源。仓库描述为：浏览 630 种动画风格，找到想要的效果，再把可用的 C++ 改造成新场景。",
    why: "样式库开源，意味着别人可以直接复用这些视觉风格，而不只是看演示。",
    links: [
      { title: "宝玉的推荐", site: "X · @dotey", href: x("dotey", "2131570334755377239") },
      { title: "petergpt/cpp-3d-styles", site: "GitHub", href: "https://github.com/petergpt/cpp-3d-styles" },
      { title: "C++ 3D Styles 网站", site: "petergostev", href: "https://cpp-3d-styles.petergostev.chatgpt.site" },
    ],
  },
  {
    id: "code-art", who: "@chunxiangai · @op7418", tags: ["一手亲历"],
    title: "不用生图模型：上百张插图全由代码画出的个人网站，以及纯代码 3D 梦核场景",
    take: "赵纯想（@chunxiangai）发布新个人网站，说里面上百张插图全程禁止使用生图模型，都是 Astra 6.3 用代码画出来的。歸藏展示了 6.3 生成的纯代码 3D 中式梦核场景，每个元素都可以交互；另一条是 6.3 做的 SVG 矢量动画科普视频，所有画面都由 SVG 绘制，可以无限放大。",
    why: "代码绘制的图可以精确修改、体积小、可缩放，适合需要风格统一的网站插图。",
    img: [{ src: "asset:chunxiang-site-0.jpg", alt: "赵纯想新个人网站截图，插图由代码绘制", ratio: "2048/1341" }],
    links: [
      { title: "赵纯想：代码插画个人网站", site: "X · @chunxiangai", href: x("chunxiangai", "2131718059291504988") },
      { title: "歸藏：纯代码 3D 梦核场景", site: "X · @op7418", href: x("op7418", "2131590027503436112") },
      { title: "歸藏：SVG 矢量动画科普视频", site: "X · @op7418", href: x("op7418", "2131667425284505865") },
    ],
  },
];

const outRows = [
  { title: "@xikhar：GPT 6.3 Astra，12 小时的工作，Unreal × fal × Blender", detail: "一段用 Unreal、fal 和 Blender 做的影像，作者写「Something ends. Something begins.」。入选原因：你关注的 @LinusEkenstam 引用了它。互动数（2026-12-13 06:51 北京时间）：点赞 29437 · 收藏 11793 · 转发 1707 · 引用 830 · 回复 1120 · 浏览 4993787。没有更早的快照，按发布约 11.6 小时后的互动判断。", href: x("xikhar", "2131710174582960467") },
  { title: "@aimikoda：试着把 GPT-6.3 Astra 变成测谎仪", detail: "作者原文「Tried turning GPT-6.3 Astra into a lie detector.」。入选原因：你关注的 @dotey 引用了它，并附上了自己的测谎提示词。互动数（2026-12-13 06:51 北京时间）：点赞 10580 · 收藏 4033 · 转发 1054 · 引用 294 · 回复 501 · 浏览 1235684。没有更早的快照，按发布约 21.4 小时后的互动判断。", href: x("aimikoda", "2131560823101546625") },
  { title: "@TokenGremlin：1 小时 11 分钟做出浏览器里运行的整个 3D 世界", detail: "作者称整个 3D 世界直接在浏览器中运行，装在一个小于 15 MB 的单个 HTML 文件里，没有外部资产。这是作者自述。入选原因：你关注的 @LinusEkenstam 在汇总线程里引用了它。互动数（2026-12-13 06:51 北京时间）：点赞 8378 · 收藏 3757 · 转发 519 · 引用 210 · 回复 427 · 浏览 949666。没有更早的快照，按发布约 21.9 小时后的互动判断。", href: x("TokenGremlin", "2131553197080576035") },
];

const recs = [
  { title: "@dkundel", detail: "连续分享用 GPT-6.3 Astra 做影像的完整过程：一篇长文讲他如何让 6.3 制作它自己的发布视频，几乎全部出自一个 Codex 线程，用 Python 做界面动画、用 Blender 做 3D 镜头；另一条公开了一段单条提示词，让 6.3 在 Persistent 模式下用 6 小时预算，从零用 C++ 或 Rust 写渲染器，渲染一段车内视角穿过森林的 40 秒片段。由你关注的 @Dimillian 转发其长文、引用其森林渲染帖带出。" },
  { title: "@aimikoda", detail: "多次分享可直接复用的图像和视频提示词，例如 HappyWan 的角色盔甲组装长镜头提示词，以及把 GPT-6.3 Astra 当测谎仪的尝试。由你关注的 @dotey 引用其测谎帖带出。" },
];

const toc = [
  { label: "今日要点", id: "top" }, { label: "AI", id: "ai" }, { label: "教程与干货", id: "tut" }, { label: "提示词与命令", id: "prompts" },
  { label: "热点", id: "hot" }, { label: "值得收藏", id: "save" }, { label: "圈外热帖", id: "outside" }, { label: "推荐关注", id: "recs" },
  { label: "今日可动手", id: "todo" }, { label: "小结", id: "wrap" },
];

export default function App() {
  return (
    <Page title="X 早报 · 2026-12-13" lang="zh-Hans" width="column" summary="过去 24 小时你关注的账号和 AI 列表里值得学的内容：GPT-6.3 Astra 发布次日的采用与评测、OpenAI 数学仓库的十二篇新稿、规则体检与 3D 重建提示词，以及 Afterlight 自定义引擎。">
      <TableOfContents items={toc} />
      <Section id="top" heading="今日要点">
        <BulletList items={[
          "GPT-6.3 Astra 发布次日：Tibo 称采用增速前所未见；订阅端默认和 fast 速度曾略降，约 3.5 小时后称已回到目标，API 无影响。",
          "OpenAI math 仓库新增十二篇稿件，涉及 Schanuel 猜想、abc 猜想，以及一篇关于 Dedekind zeta 函数扩展黎曼猜想的稿件；尚待数学界审阅。",
          "第三方评测（补漏）：Agent Arena 首秀第 2，1,385 分；AA-Robotics v0.1 得 96 分。",
          "提示词：EianLu 的规则体检与迁移提示词（收藏 5970），以及《清明上河图》Blender 重建提示词。",
          "值得收藏：Dimillian 的 Afterlight，6.3 从零实现的浏览器自定义引擎，含多次反弹全局光照。",
        ]} />
      </Section>
      <Section id="ai" heading="AI">{ai.map(card)}</Section>
      <Section id="tut" heading="教程与干货">{tut.map(card)}</Section>
      <Section id="prompts" heading="提示词与命令">{prompts.map(card)}</Section>
      <Section id="hot" heading="热点">{hot.map(card)}</Section>
      <Section id="save" heading="值得收藏">{save.map(card)}</Section>
      <Section id="outside" heading="圈外热帖" caption="作者不在你的关注里。互动数为 2026-12-13 06:51（北京时间）抓取值；这些帖子没有更早的快照，按发布时长与互动量判断。">
        <Rows rows={outRows.map((r) => ({ title: r.title, detail: r.detail }))} />
        <Image src="asset:xikhar-thumb.jpg" alt="xikhar 的 Unreal × fal × Blender 视频封面" ratio="16/9" caption="@xikhar 视频封面" />
        <Image src="asset:tokengremlin-thumb.jpg" alt="TokenGremlin 的浏览器 3D 世界视频封面" ratio="16/9" caption="@TokenGremlin 视频封面" />
        <LinkCards links={outRows.map((r) => ({ title: r.title.split("：")[0] + " 原帖", site: "X", href: r.href }))} />
      </Section>
      <Section id="recs" heading="推荐关注" caption="仅为建议，是否关注由你决定。">
        <Rows rows={recs} />
        <LinkCards links={[
          { title: "@dkundel 主页", site: "X", href: "https://x.com/dkundel" },
          { title: "dkundel：用 6.3 制作发布视频的长文", site: "X · @dkundel", href: x("dkundel", "2131522632688291959") },
          { title: "dkundel：单条提示词的森林驾车渲染", site: "X · @dkundel", href: x("dkundel", "2131537806073684464") },
          { title: "@aimikoda 主页", site: "X", href: "https://x.com/aimikoda" },
          { title: "aimikoda：HappyWan Prompt Share", site: "X · @aimikoda", href: x("aimikoda", "2131835172991443284") },
        ]} />
      </Section>
      <Section id="todo" heading="今日可动手">
        <BulletList items={[
          "把 EianLu 的规则体检提示词发给 Codex，先只看报告，不回复「执行」，确认哪些旧规则可以删。",
          "给 6.3 一个不急的任务时，试一句「You can take 20 mins on this」，对比默认输出。",
          "打开 Afterlight 线程里的技术清单，或去 petergpt/cpp-3d-styles 仓库看看 630 种样式。",
        ]} />
      </Section>
      <Section id="wrap" heading="小结">
        <BulletList items={[
          "6.3 的第二天，讨论从「发布了什么」转向「大家拿它做出了什么」，3D 和视频是主战场。",
          "数学仓库的十二篇稿件是今天分量最重的一条，但稿件不等于已被验证的证明。",
          "第三方分数和演示方向一致：agent 和机器人任务上比 6.2 明显提升。",
          "实用收获集中在提示词：规则体检、时间约束、夸张倍数优化，都可以直接试。",
          "分歧仍在沟通和审美，也有人提醒不是每个网站都需要炫技。",
        ]} />
      </Section>
    </Page>
  );
}
