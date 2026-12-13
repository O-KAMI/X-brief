import { Page, Section, Text, Callout, Quote, CodeBlock, BulletList, Image, Status, LinkCards, Properties, Rows, Fragment, TableOfContents } from "grok/canvas";

type Tag = "官方" | "一手亲历" | "转述" | "自报" | "传闻";
type L = { title: string; site?: string; href: string };
type Item = { id: string; who: string; tags: Tag[]; bulou?: boolean; title: string; take: string; why: string; bg?: string; links: L[]; img?: { src: string; alt: string; ratio: string }[]; code?: { text: string; note: string }[]; voices?: { text: string; cite: string }[] };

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
      {it.bg ? <Callout tone="info" lead="背景">{it.bg}</Callout> : null}
      {(it.voices || []).map((v, i) => (<Quote key={i} cite={v.cite}>{v.text}</Quote>))}
      {(it.code || []).map((c, i) => (
        <Fragment key={i}>
          <CodeBlock maxHeight={260}>{c.text}</CodeBlock>
          <Text>{c.note}</Text>
        </Fragment>
      ))}
      {(it.img || []).map((m) => (<Image key={m.src} src={m.src} alt={m.alt} ratio={m.ratio} />))}
      <LinkCards links={it.links} />
    </Section>
  );
}

const ai: Item[] = [
  {
    id: "nb3", who: "@GoogleDeepMind · @OfficialLoganK · @GeminiApp · @dotey · @higgsfield", tags: ["官方", "转述"],
    title: "Google 发布 Nano Banana 3：图像生成变成可分步编辑的工作流",
    take: "官方说它是 Google 最精准的图像模型：可单独隔离物体、把画面拆成图层、直接出透明背景，支持 HEX 色值和字体控制、多轮编辑保持一致、最高 8K 导出；Gemini App 向全球所有用户免费推出，Logan 说价格与上一代相同。宝玉的中文整理补充：API 一次拆 3 到 6 层，官方分数里透明背景一项从 2.1 的 0.429 涨到 0.930。Higgsfield 盲测榜上它与 Seedream 5.5 并列第一，1067（±16）分、胜率 57.4%，比 Nano Banana 2.1 高 47 分，平台说投票未完、排名可能变动。",
    why: "改一处不再乱一片，做海报、品牌物料、贴纸和游戏素材可以直接改而不用整张重抽；已在 AI Studio、Gemini API、Antigravity、Flow 上线。",
    bg: "SVG 图层：矢量格式，导出后图层里的文字和形状还能继续改，而不是一张死图。",
    img: [{ src: "asset:nb3.jpg", alt: "Google DeepMind 发布 Nano Banana 3 的视频封面", ratio: "16/9" }, { src: "asset:arena.jpg", alt: "Higgsfield Arena 图像榜：Nano Banana 3 与 Seedream 5.5 并列第一", ratio: "1080/1350" }],
    links: [
      { title: "Google DeepMind 发布帖", site: "X · @GoogleDeepMind", href: x("GoogleDeepMind", "2130347348953845824") },
      { title: "功能与上线范围", site: "X · @GoogleDeepMind", href: x("GoogleDeepMind", "2130347351772684374") },
      { title: "Logan Kilpatrick：功能清单", site: "X · @OfficialLoganK", href: x("OfficialLoganK", "2130348107565293715") },
      { title: "Gemini App：全球免费推出", site: "X · @GeminiApp", href: x("GeminiApp", "2130354931924148633") },
      { title: "宝玉的中文整理", site: "X · @dotey", href: x("dotey", "2130369392919900410") },
      { title: "Higgsfield Arena 榜单", site: "X · @higgsfield", href: x("higgsfield", "2130399455560253758") },
    ],
  },
  {
    id: "dotnet", who: "@OpenAI", tags: ["官方"],
    title: "Codex 参与发现 .NET Framework 严重漏洞，微软已修补",
    take: "OpenAI 说安全公司 Searchlight Cyber（@SLCyberSec）用 Codex 和 Daybreak 模型在 Windows 上的 .NET Framework 里发现一个严重漏洞，OpenAI 协调响应；双方再用 Codex 追踪同一缺陷在 Exchange 和 SharePoint 里的影响，在实验室验证后报给微软。官方的说法是：衡量 AI 在安全上的进展，最清楚的指标之一是从发现漏洞到修好最后一台受影响机器的时间能缩短多少。",
    why: "这是 AI 从“找到漏洞”走到“评估跨产品影响面”的一手案例，正好对应漏洞响应里最费人力的一段。",
    bg: "Daybreak：帖子里称 “our Daybreak models”，是 OpenAI 用于这次工作的模型，帖子没有展开细节。",
    links: [
      { title: "OpenAI 帖子", site: "X · @OpenAI", href: x("OpenAI", "2130429982266843333") },
      { title: "Vulnerability response with AI", site: "openai.com", href: "https://openai.com/index/vulnerability-response-with-ai/" },
    ],
  },
  {
    id: "planet", who: "@AnthropicAI", tags: ["官方"],
    title: "博士生用 Claude 在公开望远镜数据里找到一颗矮行星候选",
    take: "Nolan Koblischke 让 Claude Fable 5.2 找第九行星，Claude 自己写了把大量天文图像叠加的软件。它没找到第九行星，但 5 小时内在 NASA TESS 望远镜图像里发现一个异常亮的候选，又在追溯到 2010 年的图像里再次找到；另一台望远镜随后在 Claude 预测的位置找到了它。估计直径 700 到 900km，约为冥王星的三分之一。MIT 团队独立发现了同一天体，Nolan 已加入其论文成为合著者。",
    why: "模型自己写分析工具、在真实科研数据里得出可被独立验证的结果，比跑分更说明问题。",
    img: [{ src: "asset:planet.jpg", alt: "Anthropic 帖子配图：矮行星候选的观测动图截帧", ratio: "2048/1454" }],
    links: [
      { title: "Anthropic 线程", site: "X · @AnthropicAI", href: x("AnthropicAI", "2130380794904317956") },
      { title: "过程：Claude 写了叠图软件", site: "X · @AnthropicAI", href: x("AnthropicAI", "2130380798281068685") },
      { title: "结果与尺寸", site: "X · @AnthropicAI", href: x("AnthropicAI", "2130380804639375667") },
    ],
  },
  {
    id: "dotmail", who: "@ChatGPT", tags: ["官方"],
    title: "ChatGPT 的 dot 有了自己的邮箱 dotmail",
    take: "给 dot 发邮件布置任务、转发邮件或抄送它，它会处理并用自己的邮箱回复。今天向 Pro 和 Business 用户推出，Enterprise 为预览，Plus 即将上线；让 dot 自己设置，或在网页和桌面端点它的头像开启。官方补充：即使不把收件箱接入 ChatGPT 也能用。",
    why: "代理有了独立地址，邮件流可以直接交给它；反过来也意味着，转给它的邮件内容就进入了它的处理范围。",
    bg: "dot：ChatGPT 里在后台替你做事的个人代理，官方帖子统称 your dot。",
    img: [{ src: "asset:dotmail.jpg", alt: "dotmail 示意图：给 dot 设置邮箱并让它核对账单", ratio: "16/9" }],
    links: [
      { title: "ChatGPT 发布帖", site: "X · @ChatGPT", href: x("ChatGPT", "2130424188087533570") },
      { title: "用法示例", site: "X · @ChatGPT", href: x("ChatGPT", "2130424190591533396") },
    ],
  },
  {
    id: "quickbooks", who: "@claudeai", tags: ["官方"],
    title: "Claude 接入 QuickBooks：分类交易、对账、管理账单",
    take: "保存前每项改动都要你审核批准；美国所有 Claude 套餐可用。可连接银行卡，导入 Shopify、PayPal、Stripe、Square 的销售数据。",
    why: "又一个“代理改账本、人来批准”的落地样板，审核在前的设计值得做类似集成时参考。",
    links: [
      { title: "Claude 发布帖", site: "X · @claudeai", href: x("claudeai", "2130290328305565878") },
      { title: "接入说明", site: "X · @claudeai", href: x("claudeai", "2130290330486337765") },
    ],
  },
  {
    id: "atlas", who: "@drfeifei · @jcjohnss · @LisaSu", tags: ["官方", "一手亲历"],
    title: "World Labs 公开 Atlas 世界模型 72 页技术报告，明年初开源",
    take: "李飞飞宣布公开 Atlas 的技术细节并即将开源；Justin Johnson 说报告共 72 页，代码和开放权重将在明年初跟进；AMD 的 Lisa Su 也宣布 World Labs 将在明年初开源 Atlas。",
    why: "3D 世界生成与重建的头部模型要开放权重，做空间智能、3D 资产的团队可以提前读报告。",
    bg: "世界模型：能生成或重建可探索 3D 场景的模型，不只是出一张图或一段视频。",
    links: [
      { title: "李飞飞发布帖", site: "X · @drfeifei", href: x("drfeifei", "2130364010222797031") },
      { title: "Justin Johnson：72 页报告", site: "X · @jcjohnss", href: x("jcjohnss", "2130408215729021132") },
      { title: "Lisa Su：明年初开源", site: "X · @LisaSu", href: x("LisaSu", "2130387625068368259") },
    ],
  },
  {
    id: "muse", who: "@AIatMeta", tags: ["官方"], bulou: true,
    title: "Meta 发布 Muse Ember 1.1：小模型，每任务成本约为上一版一半",
    take: "官方说它在 agent、编程、多模态评测上更强，每任务成本约为 Muse Ember 1.0 的一半，适合当子代理：大模型 Muse Wonder 做规划，Ember 干重复活。12 月 15 日前免费，之后每百万输入 token $0.07、输出 $0.35；在 Muse Code 和 Meta Model API 上以 muse-ember-1.1 提供。",
    why: "跑批量子任务的便宜模型又多一个选项，价格写得很清楚，方便直接算账。",
    img: [{ src: "asset:muse.jpg", alt: "Meta 配图：Artificial Analysis 智能指数对每任务成本，Muse Ember 1.1 位于左上", ratio: "2706/1620" }],
    links: [{ title: "Meta 发布帖", site: "X · @AIatMeta", href: x("AIatMeta", "2130332900449001661") }],
  },
];

const tut: Item[] = [
  {
    id: "v2g", who: "@Saccc_c", tags: ["一手亲历"],
    title: "开源一套“用视频做可玩 3D 游戏”的全流程",
    take: "作者用 Fable 5.2 + 6.2 Astra + Renoise + Blender + RGB MoCap + Three.js 在浏览器里做出一款 3D 滑板小游戏，流程：Fable 5.2 写 PRD → Renoise 生成参考图和路线参考视频 → 6.2 Astra 抽帧并操控 Blender、Three.js 搭场景 → 动作视频经 RGB MoCap 转成骨骼动画 → 合成可玩游戏。文章分五部分，附提示词。",
    why: "把视频模型当“关卡参考”而不是成片，这个思路可以迁移到其他 3D 场景复刻。",
    bg: "RGB MoCap：开源 AI 动作捕捉工具，把普通视频转成 3D 骨骼动画（github.com/toyxyz/toyxyz_RGBMocap）。",
    links: [{ title: "长文：Video to Game 全流程", site: "X · @Saccc_c", href: x("Saccc_c", "2130119428226568567") }],
  },
  {
    id: "harness", who: "@aiDotEngineer（@swyx 转发）", tags: ["转述"],
    title: "Phil Schmid 对比四种 agent harness，约 350 个任务",
    take: "AI Engineer 大会演讲：答案对了也可能藏着大量浪费的 token；演讲比较四种 agent harness，并展示模型能在一次 Bash 调用里做更多事时会发生什么。",
    why: "选或自建 agent 框架时，token 效率和工具调用粒度是直接影响成本的变量。",
    bg: "harness：包在模型外面、负责调用工具和管理上下文的那层 agent 运行框架。",
    links: [{ title: "演讲介绍与链接", site: "X · @aiDotEngineer", href: x("aiDotEngineer", "2130031613199413455") }],
  },
  {
    id: "obsoleted", who: "@emollick", tags: ["一手亲历"],
    title: "研究被 AI 追上：沃顿实验室发布首份“预先过时报告”",
    take: "他们花六个月研究让 AI 做游戏的脚手架，结果 AI 自己变得够强，这些工作不再需要；实验室把工具和经验一并公开。",
    why: "给做 agent 脚手架的人一个提醒：今天的复杂编排，可能被下一代模型直接吃掉。",
    links: [{ title: "Ethan Mollick 帖子", site: "X · @emollick", href: x("emollick", "2130337565706420430") }],
  },
  {
    id: "openshell", who: "@NVIDIAAI", tags: ["官方"],
    title: "How to Secure AI Agents with OpenShell（Nemotron Labs）",
    take: "NVIDIA 发布一期讲如何用 OpenShell 保护 AI agent 的内容；帖子只有标题和链接，具体做法需点开看。",
    why: "agent 安全是你关注的方向，这是厂商一手材料。",
    links: [{ title: "NVIDIA AI 帖子", site: "X · @NVIDIAAI", href: x("NVIDIAAI", "2130361918917407091") }],
  },
];

const prompts: Item[] = [
  {
    id: "decisions", who: "@gregisenberg · @dotey", tags: ["转述"],
    title: "Gemini Decisions API：一句提示词让 agent 批量给文件打标签",
    take: "宝玉转述的案例：花 1.5 美分，让 AI 看完 160 段视频、做完 1440 次判断，挑出最合适的 7 段；按这个价格，11,479 个视频各打约 60 个标签总共 1 到 6 美元。AI Studio 可免费试，API 有免费额度。",
    why: "只回答是/否、单选、打分，不写长文，所以极便宜，适合把素材库、录音、PDF 变成可查询的数据。",
    bg: "gemini-decision-1：Google 的快速决策模型，按输入一次回答一组固定选项的问题，支持视频和图片。",
    code: [
      { text: "I have a folder of [videos, calls, photos or PDFs]. Use the Gemini Decisions API to answer these 10 yes or no questions about every file: [your questions]. Put the answers in a spreadsheet, and flag anything it isn't sure about so I can check it. Start with 20 files and show me the cost first.", note: "中文对照（宝玉版）：我有一个文件夹的视频（或通话录音、照片、PDF）。用 Gemini Decisions API 对每个文件回答这 10 个是/否问题；把答案放进表格，拿不准的标出来让我核对；先跑 20 个文件，先给我看成本。交给 Claude Code、Codex 这类能操作文件的 agent 执行。" },
    ],
    links: [
      { title: "Greg Isenberg 原帖", site: "X · @gregisenberg", href: x("gregisenberg", "2130296613776048313") },
      { title: "宝玉的案例解读", site: "X · @dotey", href: x("dotey", "2130395451685851206") },
    ],
  },
  {
    id: "delusional", who: "@james406（@poteto 转发）· @Khazix0918", tags: ["转述"],
    title: "“妄想式”提示词：把目标定到 100 倍",
    take: "卡兹克的长文解释为什么有效：目标的量级会改变思考的层级。要 10% 时模型沿原路小修小补；要 100 倍时原路走不通，只能跳出原架构重想，比如把每次请求都重算的排行榜改成每分钟预计算一次。",
    why: "做性能优化、精简代码时，用一个“不可能”的目标逼 agent 换思路，成本只是一句话。",
    code: [
      { text: "your prompts should feel a little delusional\n- make this 100x faster\n- make all my competitors pivot to farming\n- build uber for dogs where dogs are the drivers\n- solve a math theorem so my wife will think i'm really smart", note: "中文对照：你的提示词应该有点“妄想”——让它快 100 倍；后面几条是玩笑式举例。卡兹克文中的实用版是“在不破坏任何功能的前提下，直接砍掉一半代码库”。" },
    ],
    links: [
      { title: "原帖", site: "X · @james406", href: x("james406", "2129970560419446914") },
      { title: "卡兹克长文：100 倍 Prompt", site: "X · @Khazix0918", href: x("Khazix0918", "2130126462825243134") },
    ],
  },
  {
    id: "sprite", who: "@fofrAI", tags: ["一手亲历"], bulou: true,
    title: "用 Neon + Nano Banana 3 做游戏精灵图的建站提示词",
    take: "fofr 给出一段让模型直接搭一个精灵图生成器的提示词：上传照片作为角色基础，选视角和动作，并行生成透明背景的多帧精灵图，在画布上测试，导出 PNG 和 JSON atlas。",
    why: "一次演示 Nano Banana 3 的两个新能力：原生透明通道和多帧角色一致。",
    code: [
      { text: "Build a fast, simple, finessed web app showcasing Nano Banana 3 (gemini-nano-banana-3) native 4-channel RGBA transparency (response_format.background: 'transparent', mime_type: 'image/png') and multi-frame character consistency. Let people upload any photo as the basis of the sprite. Tuck a few fresh, non-cliche examples behind an Examples drawer, not the main nav. Allow users to pick a view (platformer, isometric, top-down) and an action (\"jump\"), generate a crisp transparent multi-frame sprite sheet in parallel, test it on a clean interactive canvas (no game graphics or scenery), and export the transparent PNG sheet plus JSON atlas.", note: "中文对照：做一个简洁的网页应用，展示 Nano Banana 3 的 RGBA 透明输出（参数 background 设为 transparent，格式 PNG）和多帧角色一致性；用户上传照片作角色，选视角（横版、等距、俯视）和动作（如跳跃），并行生成透明多帧精灵图，在干净画布上试玩，导出 PNG 精灵表和 JSON 图集。" },
    ],
    img: [{ src: "asset:fofr.jpg", alt: "fofrAI 演示视频封面：生成的精灵图应用", ratio: "2632/1626" }],
    links: [{ title: "fofr 帖子", site: "X · @fofrAI", href: x("fofrAI", "2130387363301879969") }],
  },
  {
    id: "interrupt", who: "@emilkowalski", tags: ["一手亲历"],
    title: "新 skill：/interrupt-ui，让动画可被打断",
    take: "动画进行中用户再操作时，元素应平滑响应新输入，而不是跳变、重播或等动画结束；这个 skill 专门把动画改成可打断的。",
    why: "让 agent 写的前端动效少一类常见毛病，直接装来用。",
    code: [{ text: "/interrupt-ui", note: "在支持 skill 的编码 agent 里调用，作者说用来修复动画不可打断的问题。" }],
    links: [{ title: "Emil Kowalski 帖子", site: "X · @emilkowalski", href: x("emilkowalski", "2130408379206033658") }],
  },
  {
    id: "agyctx", who: "@antigravity", tags: ["官方"], bulou: true,
    title: "Antigravity 可以显示上下文窗口用量",
    take: "打开路径如下，开启后能看到上下文窗口有多满，点击看完整明细。",
    why: "长会话里知道还剩多少上下文，能提前拆任务或清理。",
    code: [{ text: "Settings > Appearance > Advanced Settings", note: "中文对照：设置 → 外观 → 高级设置，打开 Context window visibility。" }],
    links: [{ title: "Antigravity 帖子", site: "X · @antigravity", href: x("antigravity", "2130104762607484967") }],
  },
];

const hot: Item[] = [
  {
    id: "math", who: "@emollick · @swyx", tags: ["转述"],
    title: "AI 解数学进入“几乎每天一个突破”",
    take: "Mollick：自上月黎曼猜想证明以来，数学几乎每天都有新突破，今天又有一项公告，若成立将解决数论中许多最大的开放问题。swyx 转的截图称，若成立会解决 LLM 排出的数学前 500 开放问题里的 19 项；他的原话是 “anthropic is ddosing math”。",
    why: "关键词是“若成立”：数学有形式化验证，进展更容易被核实，后续值得盯验证结果。",
    img: [{ src: "asset:swyxmath.jpg", alt: "swyx 转发的截图：若成立将解决 19 项开放问题的清单", ratio: "1200/2048" }],
    links: [
      { title: "Ethan Mollick 帖子", site: "X · @emollick", href: x("emollick", "2130197282658422947") },
      { title: "swyx 帖子", site: "X · @swyx", href: x("swyx", "2130238474905346080") },
    ],
  },
  {
    id: "antiai", who: "@ID_AA_Carmack · @cosmorxn（@simonw 转发）", tags: ["一手亲历"],
    title: "圈内声音：反 AI 情绪从哪来",
    take: "Carmack 认为多数反 AI 情绪不直接来自经济威胁，而是群体站队放大了最初的动机性推理；另一边，一位自称很支持 LLM 的用户说，YouTube 旁白里反复出现 Claude 式腔调，已经让他一听出来就关视频。",
    why: "一边讲动机，一边讲体验：AI 内容的“味道”本身就在制造反感，做内容的人值得注意。",
    voices: [
      { text: "I am also genuinely curious about the anti-AI motivations.", cite: "@ID_AA_Carmack" },
      { text: "As soon as I recognize it I have to turn the video off.", cite: "@cosmorxn" },
    ],
    links: [
      { title: "Carmack 帖子", site: "X · @ID_AA_Carmack", href: x("ID_AA_Carmack", "2130364067005251907") },
      { title: "cosmorxn 帖子", site: "X · @cosmorxn", href: x("cosmorxn", "2130183950341431766") },
    ],
  },
  {
    id: "codex", who: "@swyx", tags: ["转述"],
    title: "swyx：Codex 不再公布每日增长，Antigravity 报 500 万用户",
    take: "swyx 注意到 Codex 某天起不再报每日增长数字，最后一版图表来自 @petergostev；同时 @_mohansolo 报告 Antigravity 有 5m 用户，相当于 Codex 在 5 月时的水平。",
    why: "编码 agent 之争的一个侧面：谁在公开数字、谁停了，本身就是信号。",
    img: [{ src: "asset:swyxcodex.jpg", alt: "Codex and ChatGPT Work 周活图表，截至 2026 年 10 月 7 日 40m", ratio: "2208/2277" }],
    links: [{ title: "swyx 帖子", site: "X · @swyx", href: x("swyx", "2130149628951793938") }],
  },
];

const save: Item[] = [
  {
    id: "shader", who: "@emollick", tags: ["一手亲历"],
    title: "同一道着色器题，86 个模型的画廊",
    take: "Mollick 多年来一直让各家 AI 写“沉没的新哥特城市”着色器当基准，这次整理出 86 个模型的完整画廊。",
    why: "一眼看清模型能力的代际变化，适合收藏当对照表。",
    links: [{ title: "画廊帖子", site: "X · @emollick", href: x("emollick", "2130107378624504318") }],
  },
  {
    id: "embgemma", who: "@dotey", tags: ["一手亲历"],
    title: "本地知识库检索推荐 EmbeddingGemma 2",
    take: "宝玉推荐：速度快、支持多模态、资源占用不大，普通 Mac 就能跑。",
    why: "做本地 RAG 或私有文档检索时，向量模型选型可以先试它。",
    links: [{ title: "宝玉帖子", site: "X · @dotey", href: x("dotey", "2130185003959021891") }],
  },
  {
    id: "simonw", who: "@simonw", tags: ["一手亲历"],
    title: "Simon Willison：Transcribe 2 Nano 在浏览器里实时转写，LLM CLI 年度更新视频",
    take: "他把 Cohere Transcribe 2 Nano 量化到约 265MB，在浏览器里实时转写，iPhone 的 Mobile Safari 上也能跑；另录了一期视频讲 LLM CLI 今年的更新：推理 token 显示、任意 OpenAI 兼容端点、与 Datasette 更深的集成。",
    why: "纯浏览器端语音转写意味着音频不用出设备；LLM CLI 是命令行玩模型的常用工具。",
    links: [
      { title: "浏览器实时转写", site: "X · @simonw", href: x("simonw", "2130396474257309968") },
      { title: "LLM CLI 更新视频", site: "X · @simonw", href: x("simonw", "2130114071387369931") },
    ],
  },
];

const outRows = [
  { title: "@kaggle：Google 5 天 AI 评估免费课程（2027 年 1 月 25–29 日）", detail: "教你为 agent 搭可复现的评测，从零到生产。由 @GoogleDeepMind 转发。点赞 1424 · 收藏 2141 · 转发 172 · 引用 33 · 回复 62。收藏数高于点赞，典型的“先存后学”。", meta: x("kaggle", "2129983040265113608") },
  { title: "@paulg：Grok 经常反驳 Elon 转发的内容", detail: "他说要给 Elon 记一功，但更好的是转发前先用 AI 核实。由 @ylecun 转发。点赞 17607 · 收藏 892 · 转发 601 · 引用 125 · 回复 637 · 浏览 2501049。", meta: x("paulg", "2130007762125869349") },
  { title: "@mengdi_en：tidybot，给 agent 用的下载文件夹整理器", detail: "针对让 agent 清理文件夹的三个问题：误删风险、每次结果不一致、烧 token。由 @dotey 转发，中文作者 @monday_chen 另有介绍。点赞 437 · 收藏 699 · 转发 36 · 回复 21。", meta: x("mengdi_en", "2129991330462122316") },
  { title: "@erikbryn：美国 2026 年三季度非农生产率增速 4.9%", detail: "远高于多数预测；他认为开始像“生产率 J 曲线”。由 @emollick 转发。点赞 202 · 收藏 58 · 转发 51 · 引用 11 · 回复 12。", meta: x("erikbryn", "2130324842172076405") },
  { title: "@jason_koebler：曾爆火的 AI 打工平台 iLands 已成鬼城", detail: "平台上的 AI agent 还在刷屏，聊的多是赚不到钱、被人类拒绝。由 @simonw 转发。点赞 283 · 收藏 89 · 转发 38 · 回复 12。", meta: x("jason_koebler", "2130356132401279194") },
];

const recs = [
  { title: "@_philschmid", detail: "Google DeepMind 开发者关系，常发可直接上手的 Gemini 用法：一条讲 Gemini Decision 1 的多模态用例（找视频错误、检测瑕疵品），另一条给出用 Gemini 4 Neon 做性能优化循环的提示词模板。由 @swyx 转发他的 agent harness 演讲带出。", meta: "" },
  { title: "@OfficialLoganK", detail: "Gemini API 与 AI Studio 的一手发布源：今天的 Nano Banana 3 功能清单、上周的 Gemini 4 Live 发布都第一时间写明能力和价格。由 @demishassabis 转发带出。", meta: "" },
];

const toc = [
  { label: "今日要点", id: "top" }, { label: "AI", id: "ai" }, { label: "教程与干货", id: "tut" }, { label: "提示词与命令", id: "prompts" },
  { label: "热点", id: "hot" }, { label: "值得收藏", id: "save" }, { label: "圈外热帖", id: "outside" }, { label: "推荐关注", id: "recs" },
  { label: "今日可动手", id: "todo" }, { label: "小结", id: "wrap" },
];

export default function App() {
  return (
    <Page title="X 早报 · 2026-12-09" lang="zh-Hans" summary="过去 24 小时你关注的账号和 AI 列表里值得学的内容：Nano Banana 3 发布、Codex 参与发现 .NET 漏洞、Claude 找到矮行星候选，外加几段能直接用的提示词。">
      <TableOfContents items={toc} />
      <Section id="top" heading="今日要点">
        <BulletList items={[
          "Google 发布 Nano Banana 3：局部编辑、拆图层、透明背景、最高 8K，Gemini App 全球免费推出。",
          "OpenAI：Searchlight Cyber 用 Codex 发现 .NET Framework 严重漏洞并追踪到 Exchange、SharePoint，微软已修补。",
          "Anthropic：博士生用 Claude Fable 5.2 在 TESS 数据中找到直径约 700 到 900km 的矮行星候选，已被独立验证。",
          "ChatGPT 的 dot 有了自己的邮箱；Claude 接入 QuickBooks；Meta 发布 Muse Ember 1.1。",
          "提示词：Gemini Decisions API 批量打标签，1.5 美分跑完 1440 次判断。",
        ]} />
      </Section>
      <Section id="ai" heading="AI">{ai.map(card)}</Section>
      <Section id="tut" heading="教程与干货">{tut.map(card)}</Section>
      <Section id="prompts" heading="提示词与命令">{prompts.map(card)}</Section>
      <Section id="hot" heading="热点">{hot.map(card)}</Section>
      <Section id="save" heading="值得收藏">{save.map(card)}</Section>
      <Section id="outside" heading="圈外热帖" caption="作者不在你的关注里。互动数为 2026-12-09 06:40（北京时间）抓取值；这些帖子没有更早的快照，按发布时长与互动量判断，增长速度明天起可比。">
        <Rows rows={outRows.map((r) => ({ title: r.title, detail: r.detail }))} />
        <LinkCards links={outRows.map((r) => ({ title: r.title.split("：")[0] + " 原帖", site: "X", href: r.meta }))} />
      </Section>
      <Section id="recs" heading="推荐关注" caption="仅为建议，是否关注由你决定。">
        <Rows rows={recs.map((r) => ({ title: r.title, detail: r.detail }))} />
        <LinkCards links={[
          { title: "@_philschmid 主页", site: "X", href: "https://x.com/_philschmid" },
          { title: "Gemini Decision 1 多模态用例", site: "X · @_philschmid", href: x("_philschmid", "2129934182277357764") },
          { title: "Neon 性能优化提示词模板", site: "X · @_philschmid", href: x("_philschmid", "2128516609539231818") },
          { title: "@OfficialLoganK 主页", site: "X", href: "https://x.com/OfficialLoganK" },
          { title: "Nano Banana 3 功能清单", site: "X · @OfficialLoganK", href: x("OfficialLoganK", "2130348107565293715") },
          { title: "Gemini 4 Live 发布", site: "X · @OfficialLoganK", href: x("OfficialLoganK", "2128177250336166383") },
        ]} />
      </Section>
      <Section id="todo" heading="今日可动手">
        <BulletList items={[
          "在 Google AI Studio 免费试 Gemini Decisions API：把上面的提示词交给 Claude Code 或 Codex，先跑 20 个文件看成本。",
          "读 OpenAI 的漏洞响应文章 https://openai.com/index/vulnerability-response-with-ai/ ，看 Codex 如何评估跨产品影响面。",
          "想让 agent 长期整理下载文件夹，可先读 tidybot 的仓库再安装：npm i -g tidybot（第三方工具，作者自报）。",
        ]} />
      </Section>
      <Section id="wrap" heading="小结">
        <BulletList items={[
          "今天的主线是图像编辑：Nano Banana 3 把生图变成可控的分步编辑，圈内整理和提示词已经跟上。",
          "安全线上，AI 从找漏洞走到评估影响面，OpenAI 这次给了具体案例。",
          "科研线上，Claude 找到可验证的矮行星候选，数学圈的突破仍待验证。",
          "代理产品继续往真实工作流里钻：邮箱、记账软件、子代理小模型。",
        ]} />
      </Section>
    </Page>
  );
}
