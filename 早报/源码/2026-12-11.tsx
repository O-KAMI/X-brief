import { Page, Section, Text, Callout, CodeBlock, BulletList, Image, Status, LinkCards, Rows, Fragment, TableOfContents } from "grok/canvas";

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
        <Text key={i}>{v.side + "：" + v.quote}</Text>
      ))}
      {(it.img || []).map((m) => (<Image key={m.src} src={m.src} alt={m.alt} ratio={m.ratio} />))}
      <LinkCards links={it.links} />
    </Section>
  );
}

const ai: Item[] = [
  {
    id: "duet", who: "@claudeai · @bcherny", tags: ["官方", "一手亲历", "转述"],
    title: "Claude Duet 结束研究预览：会自己查邮件和日历、主动接活的工作 agent",
    take: "Claude 宣布 Duet 结束研究预览。它是面向工作的主动 agent，会检查已连接的邮件、日历等工具，不等你开口就接手任务；在 150 多个国家面向 Pro、Max、Ultra、Team 套餐开放，没有候补名单。线程补充：它不再只给你一串步骤，而是用自己的电脑完成更多步骤，再交回给你审阅，你随时可以接管它的浏览器；在开始邮件、日历和文档类工作前，询问次数少了约三分之一，也可以一次性告诉它哪些步骤不用问；付款、删除等高风险操作仍会先征求同意。可以从 Duet 里启动 Project 或 Claude Code 会话，并选择它能读什么、能做什么。覆盖 iOS、Android、Mac 和网页；Enterprise 可通过销售申请 private beta，EEA、英国、瑞士随后开放。Boris Cherny（@bcherny，观察名单，你未关注）说他散步时和 Duet 口述待办，回来时 Claude 往往已经有一个能跑的 PR，或代码已经合入。",
    why: "个人 agent 从「你问它答」转到「它先做、你审」。对安全和数据权限敏感的一点：它会主动读邮件和日历，能做哪些步骤要你事先划定，付款和删除仍需确认。",
    bg: "研究预览（research preview）：正式开放前的受限试用。Claude Code：Anthropic 的编程 agent，可在本地或会话里改代码、提 PR。",
    img: [{ src: "asset:duet.jpg", alt: "Claude Duet 宣传图：Work has a new rhythm", ratio: "16/9" }],
    links: [
      { title: "Claude Duet 发布帖", site: "X · @claudeai", href: x("claudeai", "2131090969177334183") },
      { title: "自己完成更多步骤，再交回审阅", site: "X · @claudeai", href: x("claudeai", "2131090972218196100") },
      { title: "询问次数少了约三分之一", site: "X · @claudeai", href: x("claudeai", "2131090975585914994") },
      { title: "平台与 Enterprise", site: "X · @claudeai", href: x("claudeai", "2131090980371575010") },
      { title: "Boris Cherny 的使用感受", site: "X · @bcherny", href: x("bcherny", "2131105499487887415") },
    ],
  },
  {
    id: "transcribe", who: "@OfficialLoganK · @GoogleDeepMind · @dotey", tags: ["官方", "转述"],
    title: "Gemini Transcribe 1 与 Live 1：录音单次最长 8 小时，实时转写另出一款",
    take: "Google 发布两款语音转文字模型。Logan Kilpatrick：Gemini Transcribe 单次最长支持 8 小时音频、最多 1000 个自定义关键词、8 个说话人。宝玉整理：Transcribe 1 转写录音文件，Live 1 做实时转写，面向电话客服和语音助手；两款接替 8 月的 Gemini 3.5 Transcribe，今天可在 Gemini API 和 Google AI Studio 使用。按 Google 文档折算，Transcribe 1 每小时约 0.19 美元，Live 1 约 0.38 美元，比上一代便宜约 36% 和 29%；有免费层，但免费层数据会用于改进 Google 产品。YouTube 所有视频（含 Shorts）的自动字幕今天起由它生成。区分说话人最多 8 人，但只限 15 分钟内的录音，上一代是 30 分钟。宝玉转引 Artificial Analysis：Live 1 实时转写错词率 2.6%，55 个模型里排第 3；Transcribe 1 为 2.2%，77 个模型里排第 8。两款都支持普通话和粤语，但 Google 公布的测试里普通话每 100 个字错约 7 个，英语不到 3 个。",
    why: "长录音、字幕和自定义词表一次能开；但中文错字明显高于英文，说话人分离还有 15 分钟上限，做中文会议纪要前要自己抽查。",
    bg: "错词率（WER）：转写结果与原文相比，错、漏、多的词所占比例，越低越好。Artificial Analysis 是第三方模型评测站。",
    links: [
      { title: "Logan Kilpatrick 发布帖", site: "X · @OfficialLoganK", href: x("OfficialLoganK", "2131076177406406705") },
      { title: "Google DeepMind", site: "X · @GoogleDeepMind", href: x("GoogleDeepMind", "2131074195765227562") },
      { title: "宝玉的中文整理（价格与榜单）", site: "X · @dotey", href: x("dotey", "2131092015886524915") },
    ],
  },
  {
    id: "qwen-svg", who: "@Alibaba_Qwen", tags: ["官方"], bulou: true,
    title: "Qwen-SVG：用纯代码统一图像、视频和声音的生成",
    take: "Qwen 发布 Qwen-SVG，称这是第一次尝试用纯代码统一视觉、语言和音频生成。理由是多模态对齐难：像素和波形是隐式的，不好读。于是形状写成 path，文字写成 text，运动写成 transform；声音写成 cosine 系数，直接在浏览器里解码。官方说新的一点是图像、视频和语音共用一种表示，可读、可编辑、可执行。你关注的账号和 AI 列表在 24 小时内没有提到它，因此作为补漏收录。",
    why: "如果生成结果本身是代码，人可以直接改路径、改文字、改变换，而不是只能重新抽一张图。适合关心可控生成、以及用代码表达多媒体的人。",
    bg: "SVG：用 XML 描述矢量图形的格式，图形由路径、文字和变换组成，放大不失真。cosine 系数：用余弦函数的系数表示声音波形的一种写法。",
    img: [{ src: "asset:qwen.jpg", alt: "Qwen-SVG 宣传图：Everything in Pure Code，覆盖视觉、语言和音频", ratio: "16/9" }],
    links: [
      { title: "Qwen-SVG 发布帖", site: "X · @Alibaba_Qwen", href: x("Alibaba_Qwen", "2130971078004724007") },
      { title: "博客", site: "qwen.ai", href: "https://qwen.ai/blog?id=qwen-svg" },
      { title: "GitHub 与技术报告", site: "GitHub · QwenLM", href: "https://github.com/QwenLM/Qwen-SVG" },
    ],
  },
  {
    id: "kinome", who: "@GoogleDeepMind · @demishassabis", tags: ["官方"],
    title: "AlphaFold Kinome：预测细胞里的信号由哪个激酶传递，150M+ 预测公开",
    take: "DeepMind 说 AlphaFold 此前画出了 200M+ 蛋白质的三维结构，现在用 AlphaFold Kinome 预测细胞如何处理信号。细胞内蛋白质上的分子开关由激酶拨动，控制生长、DNA 修复和分裂；对超过 95% 的这些位点，科学家不知道是哪个激酶负责。模型对全长蛋白做三维建模，官方称优于肽段实验，并把激酶搜索范围缩小了将近 3 倍。在零酵母训练数据的情况下，它跨越超过十亿年的演化，标出新的酵母靶点，并由 Crick 研究所 Sir Paul Nurse 实验室在活细胞中确认。与 EMBL-EBI 一起，在 AlphaFold Database 发布 6 个物种的预测，并为 Antigravity 提供新工具。Demis Hassabis：全部 150M+ 预测免费公开。",
    why: "从「蛋白质长什么样」推进到「它们怎么互相传信号」。数据公开，做生物信息或科研工具的人可以直接用。",
    bg: "激酶（kinase）：给其他蛋白加上磷酸基团、从而打开或关闭其功能的酶。AlphaFold：DeepMind 预测蛋白质三维结构的模型。",
    img: [{ src: "asset:kinome.jpg", alt: "AlphaFold Kinome 标题图", ratio: "1/1" }],
    links: [
      { title: "DeepMind 线程", site: "X · @GoogleDeepMind", href: x("GoogleDeepMind", "2131026645905551768") },
      { title: "超过 95% 的位点未知对应激酶", site: "X · @GoogleDeepMind", href: x("GoogleDeepMind", "2131026649286156715") },
      { title: "Hassabis：150M+ 预测公开", site: "X · @demishassabis", href: x("demishassabis", "2131052223035810213") },
    ],
  },
  {
    id: "astra-cryo", who: "@OpenAI", tags: ["官方"],
    title: "GPT-6.2 Astra 自己写软件，几小时把冷冻电镜原始图做成蛋白质三维图",
    take: "OpenAI 称 GPT-6.2 Astra 自己写了软件，把冷冻电镜原始图像分析成蛋白质的三维图，用时数小时；这类分析通常要几周。这些图能捕捉有助于理解药物如何结合蛋白质的细节。OpenAI 与 Ligo Biosciences 共建 CryoAnalysisBench，衡量 AI 帮助科学家把显微镜数据变成分子结构的能力，覆盖 100 个任务，从重建三维图到构建显示单个原子位置的模型。配图对比 20S 蛋白酶体：图注写的是「2.03 Å Astra half-map · 2.1 Å deposited」。",
    why: "模型不只回答问题，而是自己写分析软件去跑一条科研流水线。和上面的 Kinome 放在一起，今天科研侧的共同点是：把原本以周计的结构分析压缩到小时级，并配了可复测的基准。",
    bg: "冷冻电镜（cryo-EM）：把生物样品冷冻后用电子显微镜拍摄，再从大量二维图像重建三维结构。Å（埃）是长度单位，这里用来表示结构图的分辨率。",
    img: [{ src: "asset:astra.jpg", alt: "20S 蛋白酶体对照：Astra 重建图与已存档结构，图注 2.03 Å Astra half-map · 2.1 Å deposited", ratio: "16/9" }],
    links: [
      { title: "OpenAI 发布帖", site: "X · @OpenAI", href: x("OpenAI", "2131129311134650805") },
    ],
  },
  {
    id: "image-models", who: "@op7418 · @berryxia", tags: ["转述"],
    title: "图像模型：Midjourney V9 补美学，Ideogram 4.6 Dev 开放权重",
    take: "归藏实测后说 Midjourney V9 图像细节更丰富，美学也更好；他另写，昨天发布的 Nano Banana 3 虽然也很厉害，但美学相较于上一代又退步了。Berry Xia 整理：V9 换了全新底座，把生成、4K 超分和编辑拆成三套独立系统；边打字边出实时预览；新增 Thinking Mode，输入窗口扩到约 1,024 tokens；独立 4K 超分器；新的编辑模型配合文字排版。代价是依然没有公开 API、不开放权重；按发布前估算，标准出图 GPU 消耗可能贵约 20%，开思考模式起步 2 倍，高档位最高可达 10 倍。同一作者另一条：Ideogram 开放 Ideogram 4.6 Dev 权重，年营收 100 万美元以下免费商用；代码 Apache-2.0，权重在 Hugging Face；9.3B flow-matching，文本编码器 Qwen3-VL-8B-Instruct，12 步且无需 CFG，最高 4096×4096；fp8 21 GB、nf4 14 GB，连同编码器、VAE 和 Magic Prompt 可放进单张 24 GB GPU。榜单第一的 1818 分测的是带额外系统的托管版，本地 Dev 会有差异；协议不允许直接对外提供 API 或托管服务。两条官方发布都略早于本次 24 小时窗口，窗口内的是这两位的实测和整理。",
    why: "一边是闭源、更贵、押画面控制；一边是可本地跑的开放权重。选图像工具时，美学、自动化接入和许可证是三件分开的事。",
    bg: "开放权重：模型参数文件可下载到本地运行，不等于可以随意商用或再提供服务，仍受许可证约束。",
    img: [{ src: "asset:mj.jpg", alt: "归藏的 Midjourney V9 测试图", ratio: "1533/2048" }],
    links: [
      { title: "归藏：V9 细节与美学更好", site: "X · @op7418", href: x("op7418", "2130863372761764304") },
      { title: "归藏：Nano Banana 3 美学退步", site: "X · @op7418", href: x("op7418", "2130865586305695858") },
      { title: "Berry Xia：V9 拆成三套系统", site: "X · @berryxia", href: x("berryxia", "2130820089234809329") },
      { title: "Berry Xia：Ideogram 4.6 Dev 权重", site: "X · @berryxia", href: x("berryxia", "2130815870150856779") },
    ],
  },
];

const tut: Item[] = [
  {
    id: "agent-cast", who: "@Khazix0918", tags: ["一手亲历"],
    title: "Agent Cast：在现有的 Claude、Codex、Gemini 里互相派活",
    take: "卡兹克开源了一个 MIT 协议的 skill，名字叫 Agent Cast。他不想让人为了多模型协同再学一套编排软件，所以只做薄薄一层，依附在已有的 Claude Code、Codex、Antigravity 等客户端上。装好后，对话里说一句「这个方案也让 Gemini 出一份」「让 GPT 审一下刚才的改动」，当前 agent 就会去调用电脑上对应的 agent，等对方做完再核实、验收、汇总。谁是主 agent 没有限制。他把日常多模型协作归纳成 5 种：各出一份方案（强调独立，不把自己的方案泄露给对方）、帮我看方案（顾问负责核实事实）、派活、审改动（问题分级，默认最多两轮）、随便问。除御三家外，作者称 DeepSeek Harness、Qwen Code、Kimi Code、Hermes、OpenClaw、pi 等也可通过 ACP 或各自命令行接入。",
    why: "多 agent 协同的难点往往不是模型，而是「什么时候让另一个模型介入、怎么派活」。这套把经验写成规则，并限制审查轮次，避免审到没完。",
    bg: "Skill：给 agent 的一份说明和配套脚本，规定在特定场景下怎么做。ACP：作者所说的一套与 agent 沟通的标准协议。",
    code: [{ text: "帮我安装这个 skill：https://github.com/KKKKhazix/khazix-skills/tree/main/agent-cast", note: "作者给的安装方式：把这句话发给你主控的 agent，让它安装。装好后它会扫描本机已安装的 agent 产品。" }],
    links: [
      { title: "Agent Cast 长文", site: "X · @Khazix0918", href: x("Khazix0918", "2130869392066126206") },
      { title: "开源仓库", site: "GitHub", href: "https://github.com/KKKKhazix/khazix-skills/tree/main/agent-cast" },
    ],
  },
  {
    id: "doctor", who: "@emilkowalski", tags: ["一手亲历"],
    title: "用 Claude 的 /doctor 给 skill 做提示词体检：新模型需要的叮嘱更少",
    take: "Emil Kowalski 读了 Anthropic 关于 agent harness 的文章后，对自己所有 skill 跑了 Claude 的 /doctor 提示词审计。他的结论：新模型需要的手把手指导更少（他写 expected），因此可以把 UI 相关的 skill 写短。他建议也对自己的 skill 跑一遍这个 doctor。",
    why: "skill 和系统提示词容易越写越长。如果新模型确实不需要那么多约束，删掉过时的叮嘱能减少干扰。",
    bg: "agent harness：包在模型外面的运行框架，负责上下文、工具调用和流程约束。/doctor：Claude 里用于检查提示词或配置的命令，具体检查项以产品为准。",
    links: [
      { title: "Emil Kowalski 的帖子", site: "X · @emilkowalski", href: x("emilkowalski", "2130796150353506634") },
    ],
  },
  {
    id: "prs", who: "@ClaudeDevs", tags: ["官方"], bulou: true,
    title: "Claude 团队：6 月到 10 月合并的改动多了 7 倍，回滚率降到三分之一",
    take: "Claude 开发者账号：从 6 月到 10 月，Claude Code 和各应用合并的改动是原来的 7 倍，同时回滚率下降了三分之二（fell by two thirds）。他们写了如何决定哪些 PR 仍需要人工审查，以及如何用一年的真实事故和回滚来检验这个判断。由观察名单上的 Boris Cherny 转发；你关注的时间线里没有同一篇，作为补漏。",
    why: "agent 写代码之后，瓶颈变成「哪些改动能自动合、哪些必须人看」。这篇讲的是用历史事故来校准这条线，而不是凭感觉放开。",
    links: [
      { title: "ClaudeDevs 帖子", site: "X · @ClaudeDevs", href: x("ClaudeDevs", "2130803209757458886") },
      { title: "博客：our PRs doubled every 45 days", site: "claude.dev", href: "https://claude.dev/blog/our-prs-doubled-every-45-days/" },
    ],
  },
];

const prompts: Item[] = [
  {
    id: "guides", who: "@EianLu", tags: ["转述"],
    title: "主流模型的官方提示词指南汇总",
    take: "EianLu 建议玩转一个模型时，先以官方提示词指南为第一参考，并汇总了 LLM、生图和视频生成模型的官方指南：Claude 提示词工程、Gemini 提示词设计策略、Midjourney 的 Prompt Basics 与 Art of Prompting、可灵图像与视频提示词、Seedance 2.5、Veo、MiniMax。",
    why: "各家对长指令、运镜、文字排版的写法不一样。对照官方指南，比套用一份通用提示词稳。",
    links: [
      { title: "指南汇总帖", site: "X · @EianLu", href: x("EianLu", "2130945614985003180") },
      { title: "Claude 提示词最佳实践", site: "Anthropic Docs", href: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/claude-4-best-practices" },
      { title: "Gemini 提示词策略", site: "Google AI Studio", href: "https://aistudio.google.com/docs/prompting-strategies" },
    ],
  },
  {
    id: "session-name", who: "@ameliax111", tags: ["自报"],
    title: "给会话起名：用「核心任务/最终产出 + 关键对象」，不用输入动作词",
    take: "一条会话命名规则：按「核心任务/最终产出 + 关键对象」概括，约 10-20 字；不用「识别图片内容」「分析 Notion 页面」这类输入动作词作标题。新会话的真实目标或最终产出明确时，触发一次重命名；若已手动指定标题则不覆盖；任务中途明显转向新产出也触发改名，但要先确认。",
    why: "会话一多，按动作命名的标题几乎无法检索。按产出命名，回头找记录更快。互动不高（点赞 13、收藏 9），但是一条可直接粘贴的规则。",
    code: [{ text: "会话命名按「核心任务/最终产出 + 关键对象」概括（约 10-20 字），不用「识别图片内容」「分析 Notion 页面」「讲解页面内容」等输入动作词作标题。当新会话的真实任务目标或最终产出明确时，触发一次重命名当前会话。若我已手动指定标题，则不覆盖。如果任务中途明显转向新产出也触发改名，但是需要先向我确认。", note: "中文原文，可直接作为给 agent 的命名规则。" }],
    links: [{ title: "原帖", site: "X · @ameliax111", href: x("ameliax111", "2131023010601836917") }],
  },
  {
    id: "hidden-text", who: "@fofrAI", tags: ["一手亲历"],
    title: "Nano Banana 3 把词藏进建筑和场景里",
    take: "fofr（观察名单，你未关注）展示 Nano Banana 3 擅长把文字藏进场景：先看是一张建筑或立面照片，认出隐藏的词之后就很难再看不见。他给出的提示词模板如下。这条由你关注的 Demis Hassabis 转发进入时间线，因此不算补漏。",
    why: "图像模型开始能做「藏字」这种需要构图控制的效果，提示词本身很短，换字体和建筑风格就能变体。",
    code: [{ text: "make a photo with a hidden word embedded into it, make the word hard to see until you spot it, then you can't unsee it. use the word \"nano banana\", use [font], set it in [architecture style]", note: "英文原提示词。中文：做一张嵌入隐藏单词的照片，让这个词很难被看见，但一旦发现就再也无法忽视；使用单词 \"nano banana\"，指定字体，并放进某种建筑风格里。" }],
    img: [{ src: "asset:fofr0.jpg", alt: "fofr 展示的藏字建筑照片之一", ratio: "4/3" }],
    links: [{ title: "fofr 原帖", site: "X · @fofrAI", href: x("fofrAI", "2131027783585239199") }],
  },
];

const hot: Item[] = [
  {
    id: "personal-agents", who: "@emollick", tags: ["转述"],
    title: "Mollick：Dot、Duet 这类个人 agent，预示组织里接下来会发生什么",
    take: "Mollick 写道：像 Dot 和 Duet 这样的个人 agent，是组织里即将到来的事物的信号。组成部分相同：聪明的模型 + 上下文 + 电脑操作 = 会主动替你行动的 AI。模型越好，能处理的上下文和动作越复杂。后续一条点名 Dot、Duet、Muse 和 Grokbot：它们都能连接大量非结构化数据（主要是邮件），在很少额外指示的情况下判断该做什么。OpenAI 同日发了「Meet your dot in ChatGPT」，更像一次产品曝光；12 月 9 日早报已经写过 dot 有自己的邮箱，这里不重复展开产品细节。",
    why: "今天的产品新闻可以收成一个判断：主动 agent 的前提是能碰到邮件这类非结构化数据，以及一台可以操作的电脑。权限边界会跟着变成组织问题。",
    links: [
      { title: "Mollick：个人 agent 是组织的前兆", site: "X · @emollick", href: x("emollick", "2131116446688153966") },
      { title: "Mollick：连接邮件等非结构化数据", site: "X · @emollick", href: x("emollick", "2131117039586562182") },
    ],
  },
  {
    id: "swarm", who: "@emollick", tags: ["一手亲历"],
    title: "25,000 个 agent 的群体：问题存在，但自组织程度更意外",
    take: "Mollick 引用 Anthropic 相关研究后说，他在自己的 25,000 个 agent 群体里发现了同样的问题，最后不得不派一个「AI agent 管理咨询组」去整顿。同时他认为，agent 能自我组织的程度，比它们的问题更令人意外。被引用的研究帖发布于北京时间 12 月 10 日凌晨，略早于本次窗口；窗口内的是 Mollick 这条。",
    why: "多 agent 不是把单个 agent 复制很多份就结束。协调、规则和「谁来管」会成为单独的一层。",
    links: [
      { title: "Mollick 的帖子", site: "X · @emollick", href: x("emollick", "2131012656551407722") },
    ],
  },
];

const save: Item[] = [
  {
    id: "poteto", who: "@poteto", tags: ["一手亲历"],
    title: "poteto：你选的编程语言，本身就是一种 agent harness",
    take: "poteto 说自己在尝试一种新的框架，描述软件工程师这份工作正在怎样变化，并问是否有共鸣。这也是她在做一门新编程语言的原因：你选择的语言，是一种 agent harness。配图把语言设计者、库维护者、框架作者放在上层，产品工程师和有品味的消费者往上合并，并写着软件工程师需要往上走，才有更多杠杆和影响。",
    why: "如果语言和框架决定了 agent 能稳定做出什么，工程师的位置就从写每一行，移到设计约束和表达方式。收藏 4543。",
    bg: "agent harness：包在模型外面、决定它如何调用工具、受什么约束的那一层。这里被用来比喻编程语言本身。",
    img: [{ src: "asset:poteto.jpg", alt: "poteto 的手绘分层：语言设计者、库维护者、框架作者在上，产品工程师与有品味的消费者向上合并", ratio: "1780/1184" }],
    links: [{ title: "poteto 原帖", site: "X · @poteto", href: x("poteto", "2130810986537885779") }],
  },
  {
    id: "mal-issue", who: "@dotey", tags: ["一手亲历"],
    title: "GitHub Issue 评论里的恶意脚本：用字符串拼接藏起下载地址",
    take: "宝玉提醒：处理 Issue 时看到一条评论，命令用字符串拼接藏起了 syscore[.]sbs。irm（Invoke-RestMethod）尝试请求该地址；如果请求成功且响应是有效的 PowerShell 代码，iex（Invoke-Expression）就会以当前用户的权限直接执行它。截图里能看到这种拼接写法。",
    why: "看起来像普通排错建议的 Issue 评论，可能是让你在本机执行远程脚本。看不懂的一行命令，不要直接复制到终端。",
    bg: "PowerShell 的 irm 下载远程内容，iex 把字符串当代码执行。两者连用是常见的「下载即执行」写法。",
    img: [{ src: "asset:dotey-mal.jpg", alt: "GitHub Issue 评论截图，命令用字符串拼接隐藏域名", ratio: "1898/646" }],
    links: [{ title: "宝玉的提醒", site: "X · @dotey", href: x("dotey", "2130854891497329014") }],
  },
  {
    id: "gdb-cyber", who: "@gdb", tags: ["一手亲历"], bulou: true,
    title: "Greg Brockman：用 GPT-6.2 Cyber 无线找出并修补旅行路由器的漏洞",
    take: "Greg Brockman（观察名单，你未关注）说周末用 GPT-6.2 Cyber 无线找出并修复了自己旅行路由器的一个安全漏洞：识别漏洞、开发并测试固件补丁、安装并验证修复。应他要求，还在主屏幕加了一句「secured by GPT」。他强调这些网络安全模型里一项已经变得很好的关键能力是二进制分析，并称 Dell 已用他们的模型改进二进制扫描，Cisco 在看如何检查网络设备上的编译软件，NVIDIA 在探索识别其交付的编译代码中的潜在漏洞。他们也在为合作伙伴扩大二进制扫描，并招募设计合作伙伴。",
    why: "和上面的恶意脚本是同一类问题的两端：一端是诱导执行，一端是对已编译固件做漏洞分析。对关注信息安全的人，二进制分析正在变成模型能力的一部分。",
    bg: "二进制分析：不看源代码，直接分析编译后的程序，寻找漏洞或理解行为。",
    links: [{ title: "gdb 原帖", site: "X · @gdb", href: x("gdb", "2130834282784636951") }],
  },
];

const outRows = [
  { title: "@ashabrawy201：StepJEPA，在潜空间里想象下一步推理", detail: "作者提出 StepJEPA，称 LLM 可以在潜空间而不是 token 空间里想象下一个逻辑步骤。自报：很小的 19M 模型在证明题上达到 98.6%（CoT 约 50%）；1B 模型在未见过的数学题上比 CoT 高 25 分。由你关注的 @ylecun 转发。互动数（2026-12-11 06:48 北京时间）：点赞 1062 · 收藏 1035 · 转发 96 · 引用 17 · 回复 21 · 浏览 60654。没有更早的快照，按发布后约 8 小时的互动判断。", href: x("ashabrawy201", "2131033941901779447") },
  { title: "@xikhar：用 Nano Banana 3 把草图变成 3D 地形", detail: "用深度和法线做高度场，再按坡度、高度和侵蚀上材质，在浏览器里运行。作者称这是使用图像模型的一种有意思的方式。互动数（2026-12-11 06:48 北京时间）：点赞 965 · 收藏 917 · 转发 88 · 引用 18 · 回复 42 · 浏览 49869。没有更早的快照。你关注的 @dotey 今天转发的是同一作者的 papercraft，不是这一条；这一条作为圈外作品收录。", href: x("xikhar", "2130848466171744501") },
];

const recs = [
  { title: "@xikhar", detail: "fal 的创意工程师。连续几条都是可动手的视觉项目：用 Nano Banana 3 做图像转 3D、草图转 3D 地形（点赞 965、收藏 917），以及开源 agent skill papercraft，用代码做卡纸风格的互动页和小游戏，不依赖生图或视频模型。由 @dotey 转发 papercraft 带出。" },
];

const toc = [
  { label: "今日要点", id: "top" }, { label: "AI", id: "ai" }, { label: "教程与干货", id: "tut" }, { label: "提示词与命令", id: "prompts" },
  { label: "热点", id: "hot" }, { label: "值得收藏", id: "save" }, { label: "圈外热帖", id: "outside" }, { label: "推荐关注", id: "recs" },
  { label: "今日可动手", id: "todo" }, { label: "小结", id: "wrap" },
];

export default function App() {
  return (
    <Page title="X 早报 · 2026-12-11" lang="zh-Hans" width="column" summary="过去 24 小时你关注的账号和 AI 列表里值得学的内容：Claude Duet 结束研究预览、Gemini 两款转写模型、Qwen-SVG 用代码统一多模态，以及科研侧的 AlphaFold Kinome 和 Astra 冷冻电镜。">
      <TableOfContents items={toc} />
      <Section id="top" heading="今日要点">
        <BulletList items={[
          "Claude Duet 结束研究预览：主动查邮件和日历、自己动手再交回审阅。150 多个国家，Pro、Max、Ultra、Team，没有候补名单。",
          "Gemini Transcribe 1 与 Live 1：录音单次最长 8 小时。宝玉按文档折算，Transcribe 1 每小时约 0.19 美元；普通话错字明显高于英文。",
          "Qwen-SVG（补漏）：用纯代码统一图像、视频和声音，形状、文字、运动和声音都写成代码。",
          "科研：AlphaFold Kinome 公开 150M+ 信号预测；GPT-6.2 Astra 几小时完成通常要几周的冷冻电镜三维重建。",
          "安全：GitHub Issue 评论用字符串拼接藏起远程 PowerShell；gdb 用 GPT-6.2 Cyber 修补旅行路由器（补漏）。",
        ]} />
      </Section>
      <Section id="ai" heading="AI">{ai.map(card)}</Section>
      <Section id="tut" heading="教程与干货">{tut.map(card)}</Section>
      <Section id="prompts" heading="提示词与命令">{prompts.map(card)}</Section>
      <Section id="hot" heading="热点">{hot.map(card)}</Section>
      <Section id="save" heading="值得收藏">{save.map(card)}</Section>
      <Section id="outside" heading="圈外热帖" caption="作者不在你的关注里。互动数为 2026-12-11 06:48 左右（北京时间）抓取值；这些帖子没有更早的快照，按发布时长与互动量判断。">
        <Rows rows={outRows.map((r) => ({ title: r.title, detail: r.detail }))} />
        <LinkCards links={outRows.map((r) => ({ title: r.title.split("：")[0] + " 原帖", site: "X", href: r.href }))} />
      </Section>
      <Section id="recs" heading="推荐关注" caption="仅为建议，是否关注由你决定。">
        <Rows rows={recs} />
        <LinkCards links={[
          { title: "@xikhar 主页", site: "X", href: "https://x.com/xikhar" },
          { title: "草图转 3D 地形", site: "X · @xikhar", href: x("xikhar", "2130848466171744501") },
          { title: "papercraft", site: "GitHub", href: "https://github.com/xikhar/papercraft" },
        ]} />
      </Section>
      <Section id="todo" heading="今日可动手">
        <BulletList items={[
          "把 Agent Cast 的安装句发给你主控的 agent，装好后试一次「让另一个模型独立出一份方案」。",
          "对自己常用的 skill 跑一遍 Claude 的 /doctor 提示词审计，看哪些叮嘱已经可以删短。",
          "处理 GitHub Issue 时，遇到 irm 接 iex、或用字符串拼接域名的评论，先不要在本机执行。",
        ]} />
      </Section>
      <Section id="wrap" heading="小结">
        <BulletList items={[
          "产品：主动工作 agent 同时出现在 Claude Duet 和 ChatGPT 的 dot 上，差别在于它会不会先动手、再交你审。",
          "语音：转写从 1 小时放到 8 小时，价格下降，但中文错误率仍明显高于英文。",
          "表示方式：Qwen-SVG 把图像、视频和声音都写成代码，方便人直接改。",
          "科研：Kinome 和 Astra 都在缩短从数据到结构、从结构到信号的时间。",
          "安全：一条是 Issue 里的诱导执行，一条是模型做固件二进制分析；两边都值得记。",
        ]} />
      </Section>
    </Page>
  );
}
