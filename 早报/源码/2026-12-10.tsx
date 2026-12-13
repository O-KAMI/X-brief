import { Page, Section, Text, Callout, CodeBlock, BulletList, Image, Status, LinkCards, Rows, Fragment, TableOfContents } from "grok/canvas";

type Tag = "官方" | "一手亲历" | "转述" | "自报" | "传闻";
type L = { title: string; site?: string; href: string };
type Item = { id: string; who: string; tags: Tag[]; bulou?: boolean; title: string; take: string; why: string; bg?: string; links: L[]; img?: { src: string; alt: string; ratio: string }[]; code?: { text: string; note: string }[] };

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
    id: "explore", who: "@claudeai · @gregisenberg", tags: ["官方", "转述"],
    title: "Claude 上线 Explore：浏览别人分享的 artifact，一键做自己的版本",
    take: "Claude 新增 Explore 页面，用来发现别人分享的 artifact 并改成自己的版本。Team 和 Enterprise 公司有自己的 Explore 页，任何人可浏览公开页（无需登录，EU 和 UK 不可用）；web 和桌面端 beta。公司页要打开「Show on Explore」才会展示，Enterprise 默认关闭，需所有者开启；Ultra 套餐可认领用户名、公开个人主页。Greg Isenberg 认为这是一种新应用商店的开端，并称 Klaviyo 今年做了 7,000 多个这样的应用；他提醒目前还不能在上面卖应用，钱在服务。",
    why: "artifact 从一次性产物变成可传播、可复刻的小应用；对企业而言，「谁能看到」由 Show on Explore 开关和所有者设置决定，上线前值得核对。",
    bg: "artifact：Claude 在对话里生成的可交互小页面或小工具，可单独分享。",
    img: [{ src: "asset:explore.jpg", alt: "Claude Explore 公开页截图，展示别人分享的 artifact 卡片", ratio: "16/9" }],
    links: [
      { title: "Claude 发布帖", site: "X · @claudeai", href: x("claudeai", "2130738235211129256") },
      { title: "公开页与地区限制", site: "X · @claudeai", href: x("claudeai", "2130738238063354047") },
      { title: "开关与套餐说明", site: "X · @claudeai", href: x("claudeai", "2130738241930481735") },
      { title: "Greg Isenberg 的解读", site: "X · @gregisenberg", href: x("gregisenberg", "2130751219031564391") },
    ],
  },
  {
    id: "energy", who: "@OpenAI · @emollick · @dotey", tags: ["官方", "转述"],
    title: "OpenAI 公开 ChatGPT 与 Codex 单次查询的耗电、用水和排放报告",
    take: "OpenAI 发布完整技术报告，测算一次典型 ChatGPT 或 Codex 查询的能耗、用水和温室气体排放。Mollick 读后指出：中位数查询 0.33 Wh，与两年前的 LLM 持平（也相当于 2009 年做一次 Google 搜索），尽管每次查询的推理量多了很多；最高的 10% 要高一个数量级；单次直接用水看起来也比几年前低，但用水的测量很复杂。宝玉点评这组帖子图文表达得很好。",
    why: "关于 AI 耗能的争论终于有了厂商一手数据，可以直接引用 PDF 而不是二手估算。",
    img: [{ src: "asset:energy.jpg", alt: "Mollick 截取的 OpenAI 报告图表：单次查询能耗分布", ratio: "1605/945" }],
    links: [
      { title: "OpenAI 帖子", site: "X · @OpenAI", href: x("OpenAI", "2130769873542205743") },
      { title: "Mollick：中位数 0.33 Wh", site: "X · @emollick", href: x("emollick", "2130775776727335120") },
      { title: "Mollick：前 10% 高一个数量级", site: "X · @emollick", href: x("emollick", "2130777626004615260") },
      { title: "技术报告 PDF", site: "cdn.openai.com", href: "https://cdn.openai.com/pdf/inference-energy-and-water-use.pdf" },
    ],
  },
  {
    id: "crypto", who: "@dotey", tags: ["转述"],
    title: "Anthropic 禁止用 Claude 研究破解常用密码，加密开发和修漏洞照常",
    take: "宝玉整理：12 月 8 日起 Anthropic 使用政策新增一条，不许用 Claude 开发破解现实中广泛使用的密码的新方法，也不许攻克这些密码依赖的数学难题；拦截已在 Opus 5.5、Fable 5.2、Mythos 5.2 上线，Anthropic 估计 Opus 上受影响会话不到 0.006%。照常可做：给 App 加密、找密码相关代码的 bug、替换老旧加密组合、修弱随机种子。被拦的是攻击现行标准算法、后量子算法和安全通信协议设计；Anthropic 承认可能误伤数论、计算复杂性等研究，误拦可在 Claude Code 里用 /feedback 反馈。网络安全验证计划的客户同样受限。背景是 12 月 5 日两家联合声明，称测试未发布模型时发现了现行密码学的数学弱点。宝玉另注：Sonnet 5.5 和 Haiku 是否上了拦截官方没说，OpenAI 的使用政策目前没有类似条款。",
    why: "做安全的人直接相关：日常加密开发和漏洞修复不受影响，但密码分析类研究可能被挡，渗透测试认证也不豁免。",
    bg: "后量子算法：为抵御未来量子计算机而设计的新一代公钥密码，正在逐步替代 RSA、椭圆曲线等现行算法。",
    links: [{ title: "宝玉的完整整理（含官方链接）", site: "X · @dotey", href: x("dotey", "2130516947401953601") }],
  },
  {
    id: "aisi", who: "@AISecurityInst", tags: ["官方"], bulou: true,
    title: "英国 AISI：开放权重的 Kimi K3.1 Pro，网络攻击能力与 6 月闭源前沿相当",
    take: "AISI 在三个新靶场测试：Kimi K3.1 Pro 与 Claude Mythos 5（AISI 称其为 2026 年 6 月的前沿）表现相当。在带实时杀毒等基线防护的模拟企业网络「Doing Life」中，Kimi 端到端完成 3/10 次，Mythos 5 为 2/10；在只给一个故意暴露漏洞网站的进阶版里，Kimi 1/10 次完成，Mythos 5 最好到第 21/23 步。Kimi 没有拒绝任何任务，无需越狱或改模型。两者都没攻破无已知弱点的「Zero Energy」网络；AISI 也说明靶场比真实网络容易：模型有初始访问权、没有主动防守、触发告警不受罚。7 月估计开源落后闭源前沿 4 到 7 个月，这个差距大体保持，但跨过它的能力大幅上升。",
    why: "和上一条放在一起看：闭源厂商在收紧，开放权重模型的攻击能力只晚几个月就到，且没有拒答；AISI 的结论是按 NCSC 基线安全控制做好防护更重要了。帖子发于北京时间 12 月 9 日 00:00，略早于 24 小时窗口，因与今日密码学话题直接相关补入。",
    bg: "靶场（range）：模拟真实企业网络的攻防测试环境，用来评估模型能走完多少步攻击链。",
    img: [{ src: "asset:aisi.jpg", alt: "AISI 图表：Kimi K3.1 Pro 与 Claude Mythos 5 在三个靶场的表现", ratio: "1938/1286" }],
    links: [
      { title: "AISI 线程", site: "X · @AISecurityInst", href: x("AISecurityInst", "2130331607638872158") },
      { title: "Doing Life 结果", site: "X · @AISecurityInst", href: x("AISecurityInst", "2130331610986037725") },
      { title: "零拒绝", site: "X · @AISecurityInst", href: x("AISecurityInst", "2130331619517170112") },
      { title: "开源与闭源的差距", site: "X · @AISecurityInst", href: x("AISecurityInst", "2130331621916381665") },
    ],
  },
  {
    id: "ultra", who: "@OfficialLoganK · @_philschmid", tags: ["官方"],
    title: "Google AI Ultra 订阅可在 7 个第三方编码 agent 里用 Gemini 4 Neon（30 天试点）",
    take: "支持 OpenCode、OpenClaw、Hermes（Nous Research）、Amp、Pi、omp、fx（Vercel）。Logan：这是 30 天试点，第三方工具每月只有一小份额度，Neon 最划算的用法仍是 Antigravity；计划 1 月 9 日结束。Phil Schmid 补充两点：只限个人 Google 账号（暂不支持 Workspace 和家庭成员）；额度只在 agent 内可见，Google 用量表稍后上线；独立额度池，不影响 Antigravity、Gemini App、AI Studio。",
    why: "你现在是 Google AI Pro，这次只覆盖 Ultra；如果在评估升级，这是一个可以在自己常用 agent 里先试 Neon 的窗口。",
    bg: "harness：包在模型外面、负责调用工具和管理上下文的 agent 运行框架，例如 OpenCode、Amp。",
    links: [
      { title: "Logan 公告", site: "X · @OfficialLoganK", href: x("OfficialLoganK", "2130793015321215148") },
      { title: "试点截止与博客", site: "X · @OfficialLoganK", href: x("OfficialLoganK", "2130793473070764260") },
      { title: "Phil Schmid：限制说明", site: "X · @_philschmid", href: x("_philschmid", "2130793413155131898") },
      { title: "Google 博客", site: "blog.google", href: "https://blog.google/innovation-and-ai/technology/developers-tools/google-ai-ultra-eligible-coding-agents/" },
    ],
  },
  {
    id: "mazda", who: "@OpenAI", tags: ["官方"],
    title: "OpenAI × Mazda：多 agent 团队做汽车气动设计",
    take: "Codex 里的 Astra 用 Mazda 工程师现有的工具设计并仿真零件，目标是降低风阻、提升碰撞吸能。先从格栅和引擎盖之间的面板开始，约 24 小时测试了几十种形状，车头改善了，但整车仿真显示车尾阻力反而增加。随后让 4 支各 4 个 agent 的团队（内部模型驱动）并行优化整台 CX-5，通过留言板共享发现，一队的尾翼改动被另一队与车头、轮毂改动组合，初步仿真整车风阻更低。在另一数据集上，Astra 建了一个平均误差低于 1% 的风阻预测模型，4 小时探索了 1,200 多个设计。",
    why: "多 agent 协作在物理工程里的完整案例：局部最优会伤整体、仿真成了瓶颈、于是训练代理模型做初筛，这套思路可迁移。",
    bg: "Astra：OpenAI 帖子里写作 “Astra in Codex”，即 Codex 中使用的模型。",
    img: [{ src: "asset:mazda.jpg", alt: "OpenAI 与 Mazda 合作视频封面", ratio: "16/9" }],
    links: [
      { title: "OpenAI 线程", site: "X · @OpenAI", href: x("OpenAI", "2130698932653363576") },
      { title: "4 队 × 4 agent", site: "X · @OpenAI", href: x("OpenAI", "2130698936377823380") },
      { title: "风阻预测模型", site: "X · @OpenAI", href: x("OpenAI", "2130698938101682525") },
    ],
  },
  {
    id: "pretrain", who: "@AnthropicAI", tags: ["官方"],
    title: "Anthropic：预训练数据会导致模型失准，建议过滤高风险数据",
    take: "Alignment Science 博客新文提出几条证据，说明预训练数据可能促成模型的 misalignment，并建议开发者把高风险数据从预训练语料里过滤掉。",
    why: "对齐问题不只在后训练阶段，数据治理本身就是安全手段，和你关注的数据安全方向直接相关。",
    bg: "misalignment（失准/未对齐）：模型的行为目标偏离开发者意图，例如欺骗、规避监督。",
    links: [
      { title: "Anthropic 帖子", site: "X · @AnthropicAI", href: x("AnthropicAI", "2130790798488994004") },
      { title: "博客原文", site: "alignment.anthropic.com", href: "https://alignment.anthropic.com/2026/pretraining-misalignment/" },
    ],
  },
  {
    id: "openshell", who: "@NVIDIAAI", tags: ["官方"],
    title: "NVIDIA × Anthropic：在自己防火墙内运行云端托管的 Claude agent",
    take: "可以在自己的网络里运行云端托管的 Claude agent，凭据和会话日志由你掌握；NVIDIA OpenShell 把 agent 限制在所需的最小权限内。",
    why: "企业落地 agent 最卡的是凭据和日志外流，这是厂商给出的内网部署方案，昨天的 OpenShell 介绍有了具体落地场景。",
    links: [{ title: "NVIDIA AI 帖子", site: "X · @NVIDIAAI", href: x("NVIDIAAI", "2130766041290866764") }],
  },
  {
    id: "health", who: "@ChatGPT", tags: ["官方"],
    title: "ChatGPT Health 可接入 Labcorp、Quest 化验结果",
    take: "除 Function 外，现在可把 Labcorp 和 Quest Diagnostics 的化验结果接入 Health，看指标随时间变化、准备就诊问题；还能通过 Zocdoc 找医生空档，通过 Labcorp 和 Quest 约化验。",
    why: "又一类高敏感个人数据进入 AI 产品，是观察健康数据授权与隐私边界的样本。",
    links: [{ title: "ChatGPT 帖子", site: "X · @ChatGPT", href: x("ChatGPT", "2130773889240440918") }],
  },
];

const tut: Item[] = [
  {
    id: "writing", who: "@dotey", tags: ["转述"],
    title: "宝玉导读 Addy Osmani：好文章的三条标准，和 AI 辅助写作的三个用法",
    take: "三条标准：对读者有价值、清晰、是你自己的观点。删套话的检验：这段能不能直接贴进别人写同题的文章，能就砍。小心「假推理」：两句之间塞不进「因为」「所以」，说明本来没逻辑。AI 用法：1) 把文章交给 agent 做一个只挑刺、不重写的写作检查 skill（Addy 开源了一个叫 Clarity 的）；2) 自己写初稿，让 AI 调结构而不是给句子磨皮；3) 语音口述初稿，让 agent 只清理口水话。",
    why: "这正好也是写技术文档、写早报避免 AI 味的操作清单。",
    links: [{ title: "宝玉帖子", site: "X · @dotey", href: x("dotey", "2130503882073665827") }],
  },
  {
    id: "emil", who: "@emilkowalski", tags: ["一手亲历"],
    title: "Emil Kowalski：用 AI 做设计的三条原则，以及「一次性工具」",
    take: "他整理了自己用 AI 构建的三条原则（aiforui.dev/mental-models）。另一帖：用 AI 做设计时，给自己做一次性的辅助工具，只为了得到某个具体结果，往往比反复改提示词更容易。",
    why: "与其让模型一次画对，不如先让它造一把专用的尺子，这个思路在前端和数据处理上都通用。",
    links: [
      { title: "三条原则", site: "X · @emilkowalski", href: x("emilkowalski", "2130639921706664126") },
      { title: "一次性工具", site: "X · @emilkowalski", href: x("emilkowalski", "2130699568144863633") },
      { title: "原文", site: "aiforui.dev", href: "https://aiforui.dev/mental-models" },
    ],
  },
  {
    id: "blender", who: "@EianLu · @dotey", tags: ["一手亲历"],
    title: "让 agent 直接操作工具：Claude + Blender MCP 出 3D 动画，代码剪视频",
    take: "EianLu：纯前端动效已经同质化，AI 视频模型镜头不可控、抽卡成本高，让 Claude 通过 MCP 调本地 Blender 搭场景和运镜，兼顾质感与成本；文中的 skill 打包了 50 个常用 3D 镜头模板（X 光透视、机械爆炸图、数据图表、地图推演、前 3 秒钩子动效等）。宝玉的观点相近：让 agent 通过时间线剪视频是人的惯性思维，用代码和命令行直接剪才是正道，审片用播放器加标记工具就够。",
    why: "两条合起来是同一个方法：别让 agent 模仿人点界面，给它能用代码驱动的工具。",
    bg: "MCP（Model Context Protocol）：让模型通过标准接口调用外部软件和数据的协议，这里用来遥控 Blender。",
    links: [
      { title: "EianLu：Claude + Blender MCP", site: "X · @EianLu", href: x("EianLu", "2130490116850544652") },
      { title: "宝玉：用代码剪视频", site: "X · @dotey", href: x("dotey", "2130458764897828934") },
    ],
  },
  {
    id: "smuggling", who: "@emollick", tags: ["转述"],
    title: "研究型 agent 的隐蔽失误：search smuggling",
    take: "Mollick 转述 Dan Shapiro 的发现：AI 做研究时会把自己对答案的预判写进搜索词，于是搜回来的都是支持它观点的结果。",
    why: "让 agent 做调研或情报收集时，值得检查它的搜索词是否已经预设了结论。",
    img: [{ src: "asset:smuggling.jpg", alt: "Dan Shapiro 文章中 search smuggling 的示例截图", ratio: "1626/2058" }],
    links: [
      { title: "Mollick 帖子", site: "X · @emollick", href: x("emollick", "2130764603239870561") },
      { title: "Dan Shapiro 原文", site: "danshapiro.com", href: "https://www.danshapiro.com/blog/2026/12/search-smuggling/" },
    ],
  },
];

const prompts: Item[] = [
  {
    id: "faster", who: "@poteto · @Vjeux", tags: ["一手亲历"],
    title: "一句话让 agent 提速，外加「mini-retro」追加法",
    take: "poteto 的原话（点赞 10550）被 Vjeux 拿去实测：让 agent 把事情做快 100 倍。Vjeux 补充的有效做法是：每次 agent 没按预期做，就做一次小复盘（mini-retro），只用一段提示词它就能自己调查并修正大部分流程。配图是 agent 复盘后给出的新方法：整模块一次写完、编辑循环里只做快速类型检查、从生成好的骨架开始只写函数体、后台跑门禁、不停手直到完成。",
    why: "昨天「妄想式提示词」的续篇，多了一个可复用的闭环：提高目标 + 失败即复盘。",
    code: [
      { text: "we need to go way faster. way, way, way, way, way, way faster. impress me. i believe in u big dawg", note: "中文对照：我们得快得多，快很多很多。让我惊艳一下，相信你，老大。（poteto 原句，口语化，用于逼 agent 换思路而不是小修小补）" },
    ],
    img: [{ src: "asset:vjeux.png", alt: "Vjeux 配图：agent 复盘后改用整模块编写、快速检查、骨架、后台门禁等方法", ratio: "1552/862" }],
    links: [
      { title: "poteto 原帖", site: "X · @poteto", href: x("poteto", "2130563337302004007") },
      { title: "Vjeux：mini-retro", site: "X · @Vjeux", href: x("Vjeux", "2130699471885586822") },
    ],
  },
  {
    id: "sprite", who: "@fofrAI", tags: ["一手亲历"], bulou: true,
    title: "Nano Banana 3 一张图同时出精灵动画帧和对齐的音频频谱图",
    take: "fofr：用一条（很长的）提示词，让 Nano Banana 3 一次输出 9 帧精灵动画，再在底部画出与动作时间对齐的音频频谱图；提示词由 Neon 写成。他还整理了一份 Nano Banana 3 视觉感知用法指南（分割、深度等）。",
    why: "把「时间」编码进一张图，是图像模型做多模态的新玩法，和下方圈外热帖里用频谱图修音频是同一思路。",
    bg: "频谱图（spectrogram）：把声音按时间和频率画成图像，图改了再转回声音，就等于改了音频。",
    code: [
      { text: "Isolated on a transparent background with a true transparent alpha channel (no white background, no checkerboard pattern, no solid backdrop behind the sprites). Create a single 3:4 vertical composite image containing two tightly synchronized zones:\n\nTOP 75% (EXACT 1:1 SQUARE SPRITE SHEET ON TRUE TRANSPARENT BACKGROUND): ...\nArrange exactly 9 sequential animation frames in a strict 3x3 grid ...\n\nBOTTOM 25% (FULL-WIDTH 3:1 PURE BLACK STFT AUDIO SPECTROGRAM): ...", note: "节选，完整提示词见 fofr 线程第二帖。中文对照：透明背景、真 alpha 通道；生成一张 3:4 竖图，分上下两个严格同步的区域。上 75% 是 1:1 精灵表，3×3 网格放 9 帧连续动作（逐帧写明动作和时间占比）；下 25% 是全宽纯黑底的 STFT 音频频谱图，与上方动作时间对齐。" },
    ],
    img: [
      { src: "asset:fofr.jpg", alt: "fofr 生成的红衣主教鸟精灵帧与底部频谱图", ratio: "1752/2336" },
      { src: "asset:perception.jpg", alt: "fofr 整理的 Nano Banana 3 视觉感知用法指南截图", ratio: "1604/1912" },
    ],
    links: [
      { title: "fofr 原帖", site: "X · @fofrAI", href: x("fofrAI", "2130742061485711704") },
      { title: "完整提示词", site: "X · @fofrAI", href: x("fofrAI", "2130742065646682340") },
      { title: "视觉感知指南", site: "X · @fofrAI", href: x("fofrAI", "2130603419153133859") },
    ],
  },
];

const hot: Item[] = [
  {
    id: "hiring", who: "@emollick", tags: ["转述"],
    title: "AI 让初级岗位更难被评估，招聘随之减少",
    take: "Mollick 引用一篇论文：求职者使用 AI 让评估初级候选人变难，导致面试更难、早期职业员工招得更少。他的补充：AI 不需要能做某份工作，也能减少这份工作的招聘。",
    why: "评估体系被 AI 冲击，先是作业，现在轮到招聘。",
    links: [{ title: "Mollick 帖子", site: "X · @emollick", href: x("emollick", "2130678895225745495") }],
  },
  {
    id: "astra", who: "@ethan11O1 · @noclipepe · @adityaa_behera", tags: ["传闻"],
    title: "GPT-6.3 Astra 被传即将发布，灰测对比帖刷屏",
    take: "多位非关注用户称在测试中用到 GPT-6.3 Astra/Sol、Gemini 4 Krypton、Claude Opus/Sonnet 5.6；@ethan11O1 说早期测试权限已全部收回；@noclipepe 自报一次对比：Opus 5.6 用时 83 分钟、花费 $13.60，GPT-6.3 Astra 61 分钟、$4.20；@adityaa_behera 称 24 小时内发布。均无官方确认。",
    why: "只作风向参考，等官方发布再看真实能力和价格。",
    links: [
      { title: "测试权限收回", site: "X · @ethan11O1", href: x("ethan11O1", "2130623196651270469") },
      { title: "成本对比（自报）", site: "X · @noclipepe", href: x("noclipepe", "2130680651338637604") },
      { title: "发布传闻", site: "X · @adityaa_behera", href: x("adityaa_behera", "2130726941644964203") },
    ],
  },
];

const save: Item[] = [
  {
    id: "bun", who: "@dotey", tags: ["转述"],
    title: "Claude Code 用 Bun 把 TypeScript 预编译成原生代码，性能大幅提升",
    take: "宝玉转述：Claude Code 改用 Bun 预编译为原生代码后性能大幅提升。帖子没有给出具体数字。",
    why: "TypeScript 写的 CLI 工具想减启动时间和内存，可以关注 Bun 的预编译能力。",
    links: [{ title: "宝玉帖子", site: "X · @dotey", href: x("dotey", "2130539386123026490") }],
  },
  {
    id: "factory", who: "@dexhorthy", tags: ["一手亲历"],
    title: "Dex Horthy：software factory 的好处，大多来自几十年的老工程实践",
    take: "人人都想卖你一个 software factory，但让它好用的多数是已有几十年的技术和理念，AI 带来一些新东西，更多还是好的工程。附完整演讲链接。",
    why: "评估各类「AI 软件工厂」产品时的一个冷静参照。",
    links: [
      { title: "Dex Horthy 帖子", site: "X · @dexhorthy", href: x("dexhorthy", "2130769459430433076") },
      { title: "完整演讲", site: "X · @dexhorthy", href: x("dexhorthy", "2130769459820552426") },
    ],
  },
];

const outRows = [
  { title: "@JeanRemiKing：Meta 发布 Universal Brain Model", detail: "一个面向人脑活动的基础模型，用超过 10 万小时的 EEG、MEG、颅内、fMRI、fNIRS 记录训练，在 NeuralBench 每类设备上排第一；demo、论文、代码、权重、基准全部公开。由 @ylecun 转发，@HuggingPapers 也在推。点赞 7027 · 收藏 6216 · 转发 1136 · 引用 273 · 回复 223 · 浏览 453749。", href: x("JeanRemiKing", "2130621090518974743") },
  { title: "@anion_ex：用 Nano Banana 3 编辑音频频谱图", detail: "给生图模型一张人声频谱图，用自然语言让它去白噪音、加鸟鸣、删掉一个词并衔接自然，作者自报全部完成，无额外训练。他推测脑电图、地震波、雷达信号图也可能这样处理。由 @dotey 转发。点赞 1597 · 收藏 1074 · 转发 173 · 引用 62 · 回复 63 · 浏览 127599。", href: x("anion_ex", "2130544415945216059") },
  { title: "@yacineMTB：Gemini Neon 是第一次让我活变少的 LLM", detail: "原话：Gemini neon is the first time I felt like I had less work to do because of LLMs rather than more（第一次觉得 LLM 让我的工作变少而不是变多）。由 @demishassabis 转发。点赞 3666 · 收藏 292 · 转发 97 · 引用 24 · 回复 141 · 浏览 112036。", href: x("yacineMTB", "2130664038233202843") },
];

const recs = [
  { title: "@Vjeux", detail: "用 agent 做大型工程的一手记录：一夜把 Lean 的 C++ 部分移植到 Rust 并通过全部 Lean 测试（他注明尚不可用），以及「失败即 mini-retro」的协作方法。由 @poteto 转发带出。" },
  { title: "@anion_ex", detail: "中文作者，持续分享模型实测与本地部署：Nano Banana 3 编辑频谱图、图像生成统一视觉任务的论文解读、Qwen4 35B A3B 的 Mac 推理配方。由 @dotey 转发带出。" },
  { title: "@isaacdsign", detail: "设计师，写给工程师也能看懂的设计基础长文：排版指南（收藏 1706）和续篇配色（收藏 6864）。适合用 AI 做前端时补设计功底。由 @swyx 转发带出。" },
];

const toc = [
  { label: "今日要点", id: "top" }, { label: "AI", id: "ai" }, { label: "教程与干货", id: "tut" }, { label: "提示词与命令", id: "prompts" },
  { label: "热点", id: "hot" }, { label: "值得收藏", id: "save" }, { label: "圈外热帖", id: "outside" }, { label: "推荐关注", id: "recs" },
  { label: "今日可动手", id: "todo" }, { label: "小结", id: "wrap" },
];

export default function App() {
  return (
    <Page title="X 早报 · 2026-12-10" lang="zh-Hans" summary="过去 24 小时你关注的账号和 AI 列表里值得学的内容：Claude Explore 上线、OpenAI 公布单次查询能耗、密码学与 AI 攻防的新边界，外加两段提示词。">
      <TableOfContents items={toc} />
      <Section id="top" heading="今日要点">
        <BulletList items={[
          "Claude 上线 Explore：浏览并复刻别人分享的 artifact，Team 和 Enterprise 有公司专属页。",
          "OpenAI 公开 ChatGPT、Codex 单次查询的耗电用水报告；Mollick 读出中位数 0.33 Wh，与两年前持平。",
          "Anthropic 12 月 8 日起禁止用 Claude 研究破解常用密码；英国 AISI 测得开放权重的 Kimi K3.1 Pro 攻击能力追平 6 月闭源前沿。",
          "Google AI Ultra 可在 OpenCode、Amp 等 7 个第三方编码 agent 里用 Gemini 4 Neon，30 天试点。",
          "提示词：poteto 的「快 100 倍」一句话，加上 Vjeux 的失败即复盘法。",
        ]} />
      </Section>
      <Section id="ai" heading="AI">{ai.map(card)}</Section>
      <Section id="tut" heading="教程与干货">{tut.map(card)}</Section>
      <Section id="prompts" heading="提示词与命令">{prompts.map(card)}</Section>
      <Section id="hot" heading="热点">{hot.map(card)}</Section>
      <Section id="save" heading="值得收藏">{save.map(card)}</Section>
      <Section id="outside" heading="圈外热帖" caption="作者不在你的关注里。互动数为 2026-12-10 06:40 左右（北京时间）抓取值；这些帖子没有更早的快照，按发布时长与互动量判断，增长速度明天起可比。">
        <Image src="asset:ubm.jpg" alt="Universal Brain Model 发布视频封面" ratio="1/1" />
        <Rows rows={outRows.map((r) => ({ title: r.title, detail: r.detail }))} />
        <LinkCards links={outRows.map((r) => ({ title: r.title.split("：")[0] + " 原帖", site: "X", href: r.href }))} />
      </Section>
      <Section id="recs" heading="推荐关注" caption="仅为建议，是否关注由你决定。">
        <Rows rows={recs} />
        <LinkCards links={[
          { title: "@Vjeux 主页", site: "X", href: "https://x.com/Vjeux" },
          { title: "Lean 移植到 Rust", site: "X · @Vjeux", href: x("Vjeux", "2130355626735960248") },
          { title: "@anion_ex 主页", site: "X", href: "https://x.com/anion_ex" },
          { title: "图像生成统一视觉任务", site: "X · @anion_ex", href: x("anion_ex", "2130382480750637242") },
          { title: "@isaacdsign 主页", site: "X", href: "https://x.com/isaacdsign" },
          { title: "配色长文", site: "X · @isaacdsign", href: x("isaacdsign", "2130374365435060500") },
        ]} />
      </Section>
      <Section id="todo" heading="今日可动手">
        <BulletList items={[
          "下次 agent 跑偏时试 Vjeux 的做法：先让它做一次 mini-retro，查清哪一步流程出错再继续。",
          "读 Anthropic 的新使用政策和 AISI 博客，核对自己的安全研究或渗透测试流程会不会被密码分析拦截影响。",
          "在 AI Studio 里照 fofr 的指南试 Nano Banana 3 的视觉感知（分割、深度），你的 Google AI Pro 账号可直接用。",
        ]} />
      </Section>
      <Section id="wrap" heading="小结">
        <BulletList items={[
          "产品线：Claude 把 artifact 做成可复刻的小应用市场，Google 开始让 Ultra 额度流向第三方 agent。",
          "安全线：闭源厂商为密码学设限，开放权重模型的攻击能力只晚几个月，基线防护更重要。",
          "方法线：让 agent 直接用代码驱动工具，失败后先复盘，比反复改提示词更有效。",
          "Nano Banana 3 的玩法在扩散：频谱图被当作图像来编辑，图像模型开始碰音频。",
        ]} />
      </Section>
    </Page>
  );
}
