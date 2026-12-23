import { Page, Section, Text, CodeBlock, BulletList, Image, Status, LinkCards, Rows, Fragment, TableOfContents } from "grok/canvas";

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
  { id: "recs", label: "推荐关注" },
  { id: "todo", label: "今日可动手" },
  { id: "end", label: "小结" },
];

const ai: Item[] = [
  {
    id: "gpt-live-12",
    who: "@OpenAI · @thsottiaux",
    tags: ["官方"],
    title: "OpenAI 发布 GPT-Live-1.2：全双工实时视频、手机屏幕共享与 15 种新语音",
    take: "OpenAI 发布全双工音视频模型 GPT-Live-1.2，将原有的实时语音架构扩展到视频：模型可同时听、说、看并自主判断何时插话，复杂推理可委托给前沿模型处理。功能涵盖实时摄像头对话、手机屏幕共享、更强的口头指令遵循（含详略控制与发言时机），以及 15 种新语音和更自然的跨语言口音。Plus、Pro、Business、Enterprise 用户已在 ChatGPT 和 Codex 中将其设为默认语音模型，并用于 dot 语音通话；iOS 与 Android 端同步开放实时视频和屏幕共享；Free 与 Go 用户获得 GPT-Live-1.2 Quip；开发者现可通过 OpenAI API 调用含全双工视频的能力。",
    why: "实时多模态从演示进入日常默认配置，且直接接入 Codex 语音与 API，对需要边看边问或构建实时语音/视频助手的场景影响直接。",
    bg: "全双工（full-duplex）：模型在输出语音的同时持续接收用户的语音与视频流，不必等一方说完再切换轮次。",
    links: [
      { title: "OpenAI 发布主帖", site: "X · @OpenAI", href: x("OpenAI", "2133960979360985268") },
      { title: "线程：全双工视频架构", site: "X · @OpenAI", href: x("OpenAI", "2133960980988342624") },
      { title: "线程：覆盖套餐与 API", site: "X · @OpenAI", href: x("OpenAI", "2133960987606991335") },
      { title: "Thibault Sottiaux 转发确认", site: "X · @thsottiaux", href: x("thsottiaux", "2134009075126161575") },
    ],
    img: [
      { src: "asset:openai-gpt-live-12-thumb.jpg", alt: "OpenAI GPT-Live-1.2 演示视频封面", ratio: "1200/675", caption: "@OpenAI GPT-Live-1.2 发布视频封面" },
    ],
  },
  {
    id: "gemini-helium",
    who: "@GoogleDeepMind · @OfficialLoganK · @demishassabis · @_philschmid · @ArtificialAnlys · @antigravity",
    tags: ["官方"],
    title: "Google DeepMind 发布 Gemini Helium：同价接替 Hydrogen，智能指数追平 Claude Opus 5.5",
    take: "Google DeepMind 发布 Gemini Helium，接替一个多月前的 Gemini 4 Hydrogen，主打高吞吐、并行子智能体与日常编程工作流。定价与 Hydrogen 一致，为每百万 token 输入 $1.50、输出 $7.50（缓存输入享 95% 折扣至 $0.075；Logan 首发帖笔误写成 $7 后单独发帖更正为 $7.5）。支持 1M 上下文与五档思考深度（minimal / low / medium / high / xhigh，默认 high），现已在 Gemini API、AI Studio、Google Antigravity 与 Gemini App 全量上线。独立评测机构 Artificial Analysis 给出实测：Helium (xhigh) 在 Intelligence Index v5.1 得 55 分，领先 Hydrogen (xhigh, 50) 5 分、与 Claude Opus 5.5 (max, 55) 持平，但单任务成本仅 $3.80（约为 Opus $11.99 的 32%）；Terminal-Bench 4.1 达 62%（Hydrogen 为 55%）。但需注意回退点：AA-Omniscience 幻觉率从 Hydrogen 的 8% 升至 18%（low 档 30%，minimal 档 59%），换取了准确率从 50% 升至 56%。Antigravity 官方补充称其 High 档输出 token 减少逾 40%，内部编码测试 Extra High 档快至 2 倍。",
    why: "性价比档位直接摸到旗舰智能水平且已接入你日常使用的 Antigravity，适合作为并行子智能体与高频编码主力，但幻觉率上升意味着事实敏感任务仍需校验。",
    bg: "AA-Omniscience：Artificial Analysis 用于衡量模型在知识问答中「答对率 vs 编造率（幻觉率）」的基准测试。",
    links: [
      { title: "Google DeepMind 发布帖", site: "X · @GoogleDeepMind", href: x("GoogleDeepMind", "2133963958016999919") },
      { title: "Logan Kilpatrick 介绍与价格更正", site: "X · @OfficialLoganK", href: x("OfficialLoganK", "2133965684229243238") },
      { title: "Artificial Analysis 完整评测", site: "X · @ArtificialAnlys", href: x("ArtificialAnlys", "2133972228161327373") },
      { title: "Google Antigravity 上线说明", site: "X · @antigravity", href: x("antigravity", "2133990061561553301") },
    ],
    img: [
      { src: "asset:google-gemini-helium.png", alt: "Google DeepMind Gemini Helium 发布配图", ratio: "1199/664", caption: "@GoogleDeepMind Gemini Helium 官方图" },
      { src: "asset:aa-gemini-helium-chart.jpg", alt: "Artificial Analysis Gemini Helium 智能指数与单任务成本对比图", ratio: "1137/1200", caption: "@ArtificialAnlys 智能指数与成本对比图" },
    ],
  },
  {
    id: "muse-glimmer-15",
    who: "@AIatMeta",
    tags: ["官方"],
    bulou: true,
    title: "Meta 以 Apache 2.0 开源 30B 本地模型 Muse Glimmer 1.5 与推理包 muse-inference",
    take: "Meta 发布 30B 开源权重模型 Muse Glimmer 1.5，基于 Muse Glimmer 1.0 架构全量重训，官方称其在智能体与编程能力上达到此前需数千亿参数才能触及的水准，推理更高效、工具调用次数更少，可在受支持的 Mac 或配备单张消费级 GPU 的 PC 上本地运行。模型与专为本地优化的开源推理包 muse-inference 一并以 Apache 2.0 协议发布。",
    why: "30B 级别+Apache 2.0+单卡/Mac 可跑，对需要离线或数据不出本地的开发与安全场景极具实用价值；具体基准仍待社区独立复现。",
    links: [
      { title: "Meta AI 发布帖", site: "X · @AIatMeta", href: x("AIatMeta", "2134035004175028414") },
    ],
    img: [
      { src: "asset:meta-muse-glimmer-15.jpg", alt: "Meta Muse Glimmer 1.5 发布配图", ratio: "1200/1200", caption: "@AIatMeta Muse Glimmer 1.5 官方图" },
    ],
  },
  {
    id: "antigravity-remote",
    who: "@antigravity",
    tags: ["官方"],
    bulou: true,
    title: "Google Antigravity 推出 5 项远程体验更新（侧边栏远程会话、语音、/btw 等）",
    take: "Google Antigravity 宣布面向桌面端、网页端和 CLI 推出 5 项远程协作更新：侧边栏 Remote Control 会话管理、语音听写（Voice dictation）、网页端 Live Voice、增强版网页文件查看器，以及不打断主线的 /btw 旁路提问命令。",
    why: "你日常并行使用 Antigravity、Codex 和 Claude Code，这批远程控制与 /btw 旁路提问能直接减少多任务切换时的上下文打断。",
    links: [
      { title: "Antigravity 更新说明", site: "X · @antigravity", href: x("antigravity", "2133725794681725145") },
    ],
    img: [
      { src: "asset:antigravity-remote-thumb.jpg", alt: "Google Antigravity 5 项远程更新演示封面", ratio: "1200/675", caption: "@antigravity 更新演示视频封面" },
    ],
  },
  {
    id: "chatgpt-dots-skydive",
    who: "@ChatGPT",
    tags: ["官方"],
    title: "ChatGPT 生态两项更新：dots 登 Apple Watch/iPhone 应用；Skydive 登 Windows 并限时免费",
    take: "ChatGPT 宣布两波客户端更新：其一，dots 正在推送至 Apple Watch，可在手表上收发消息与语音通话；iPhone 端支持连接提醒事项、家庭、通讯录和闹钟；Mac 端可把 dot 固定到菜单栏。其二，Skydive 正式登陆 Windows 版 ChatGPT 桌面端，并开启假日福利：截至 1 月 2 日，Windows 与 Mac 上的 Plus 和 Business Standard 用户每周可免费体验最多 1 小时 Skydive（含用量）。",
    why: "系统级入口与跨平台桌面覆盖都在加速，Plus 用户可趁 1 月 2 日前零成本实测 Skydive 工作流。",
    links: [
      { title: "dots 更新总览线程", site: "X · @ChatGPT", href: x("ChatGPT", "2133750211990425714") },
      { title: "iPhone 系统应用联动", site: "X · @ChatGPT", href: x("ChatGPT", "2133750214498587071") },
      { title: "Skydive 登陆 Windows 与限时免费", site: "X · @ChatGPT", href: x("ChatGPT", "2134029835479499198") },
    ],
    img: [
      { src: "asset:chatgpt-dots-iphone.jpg", alt: "ChatGPT dots 连接 iPhone 提醒事项与闹钟演示", ratio: "1200/1200", caption: "@ChatGPT dots 连接 iPhone 应用演示封面" },
      { src: "asset:chatgpt-skydive-win-thumb.jpg", alt: "ChatGPT Skydive 登陆 Windows 视频封面", ratio: "1080/1080", caption: "@ChatGPT Skydive Windows 发布视频封面" },
    ],
  },
  {
    id: "anthropic-flashprove-rattle",
    who: "@AnthropicAI · @dotey",
    tags: ["官方", "转述"],
    title: "Anthropic 更新可验证推理原型 FlashProve，并开源形式化验证语言 Rattle（研究预览）",
    take: "Anthropic 宣布更新可验证推理原型 FlashProve，用于核验模型服务商是否真的在运行其宣称的模型：新版效率提升最高 30 倍，可证明安全护栏已被启用，同时保持模型架构私密。另据 @dotey 整理，Anthropic 同日在 GitHub 以 Apache 2.0 开源了类似 Rust 的研究预览语言 Rattle，函数可声明输入输出契约，借助自研证明器 AnTT 将正确性一路证明至 x86 机器码；仓库附带面向 AI 编程工具的 2 个 Skill，演示包含已验证的 zlib（初步测试整文件解压约是 libdeflate 的 1.5 倍）与光线追踪器，但 README 明确标注不维护、未做安全审计、不可用于生产，仅支持 x86-64 Linux 且跑测试需 32GB 内存与 100GB 硬盘。",
    why: "两条线都紧扣 AI 安全与可信验证：FlashProve 解决推理黑盒信任问题，Rattle 瞄准未来大模型写代码时的形式化安全兜底。",
    bg: "可验证推理（Provable Inference）：利用密码学或证明协议，让调用方在不拿到模型权重的前提下验证服务端确实运行了指定模型与护栏。",
    links: [
      { title: "Anthropic FlashProve 更新", site: "X · @AnthropicAI", href: x("AnthropicAI", "2133985631860846733") },
      { title: "Anthropic 研究博客", site: "anthropic.com", href: "https://anthropic.com/research/progress-on-flashprove" },
      { title: "宝玉整理：Rattle 语言拆解与边界说明", site: "X · @dotey", href: x("dotey", "2133981150892728435") },
    ],
  },
  {
    id: "openai-etched-kernel",
    who: "@OpenAI",
    tags: ["官方"],
    title: "OpenAI × Etched：AI 模型 28 小时为未见过的定制芯片写出 97% 性能上限的 MLA 内核",
    take: "OpenAI 宣布与定制芯片公司 Etched 合作，让自家模型在训练数据未曾覆盖的 Etched 芯片架构上，从零编写 Kimi-K3 的 MLA（多头潜在注意力）内核，并在 28 小时内将其优化至预估性能上限的 97%。",
    why: "新硬件最难跨越的往往是底层算子生态，模型能在 28 小时内逼近陌生芯片的硬件天花板，意味着 AI 反向加速 AI 基础设施迭代开始落地。",
    bg: "MLA（Multi-head Latent Attention）：将注意力机制的键值缓存低秩压缩的架构，可显著降低长上下文推理显存占用。",
    links: [
      { title: "OpenAI 发布帖", site: "X · @OpenAI", href: x("OpenAI", "2134053666172940345") },
    ],
  },
  {
    id: "deepseek-harness",
    who: "@tianyi",
    tags: ["官方"],
    title: "DeepSeek 团队解释 V4.1 Flash 1214 为何用 Claude Code 跑分：强调跨 Harness 泛化",
    take: "DeepSeek 团队成员 @tianyi 回应外界疑问：V4.1 Flash 1214 发布报告之所以用 Claude Code 而非自家 DeepSeek Harness 跑 benchmark，是因为两者分数并无本质差别，团队想刻意展示模型在不同 Agent Harness 上的泛化能力，强调 DeepSeek 坚持做适配所有主流 Harness 的通用模型。同日他还转发了 PixVerse 为 DeepSeek Harness 开发的视频生成插件。",
    why: "当下不少模型在自家脚手架里分数漂亮、换工具就掉链子，这一表态直接点了「跨 Harness 泛化」的评估维度。",
    links: [
      { title: "@tianyi 回应跑分与泛化", site: "X · @tianyi", href: x("tianyi", "2133951673626144982") },
      { title: "DeepSeek Harness 视频插件", site: "X · @tianyi", href: x("tianyi", "2133915917084213272") },
    ],
    img: [
      { src: "asset:tianyi-deepseek-harness.jpg", alt: "DeepSeek V4.1 Flash 1214 基准对比图", ratio: "1080/464", caption: "@tianyi 附带的评测对比图" },
    ],
  },
  {
    id: "nvidia-supersonic",
    who: "@DrJimFan",
    tags: ["官方"],
    bulou: true,
    title: "NVIDIA Jim Fan 预告全开源人形机器人基础模型 SuperSonic",
    take: "NVIDIA 具身智能负责人 Jim Fan 介绍通用人形机器人基础模型 SuperSonic，称其可在真实户外环境开箱即用、零样本泛化，并宣布将全面开源全部代码与配方，展示如何把 System 2（如 Astra 等前沿大模型）与高频 System 0 全身控制衔接起来。",
    why: "人形机器人大模型从封闭演示走向全开源配方，值得关注其 System 2 与高频底层控制的分层设计。",
    links: [
      { title: "Jim Fan 预告帖", site: "X · @DrJimFan", href: x("DrJimFan", "2134010475092566277") },
    ],
  },
];

const tut: Item[] = [
  {
    id: "elyx-design",
    who: "@op7418",
    tags: ["一手亲历"],
    title: "AI 设计工具 ELYX 与纯文本 .elyx 格式：让 Codex / Claude 同时改设计稿和 React 代码",
    take: "@op7418 实测了新的 AI 设计软件 ELYX，其核心是开放的纯文本 UI 描述语言 .elyx（Design DSL），支持本地存储与 Git 版本管理。自带四套组件：Render（让 AI 看见自己画的效果）、CLI（操作设计稿）、Skill（给 AI 的说明书）和 Diagnostics（自查并修复设计错误）。支持直接把真实 React 组件放到画布上渲染，日常主要在 Codex / Claude 中驱动，编辑器、格式与 CLI 均免费，Pro 版侧重多智能体协作、分享评论与 worktree。作者实测称设计效果与 AI 操作都很顺滑。",
    why: "把设计稿变成可 Git 管理的纯文本 DSL 并与 React 组件打通，正好补齐前端 AI 编程里「改代码容易、改设计难同步」的缺口。",
    links: [
      { title: "@op7418 实测长帖", site: "X · @op7418", href: x("op7418", "2133771919849893918") },
    ],
    img: [
      { src: "asset:op7418-elyx.jpg", alt: "ELYX AI 设计工具界面截图", ratio: "1200/892", caption: "@op7418 实测截图" },
    ],
  },
  {
    id: "agent-reports",
    who: "@xiaohuiyuan",
    tags: ["转述"],
    title: "拆解 Anthropic 与 OpenAI 同日企业报告：5300 人指挥 4.3 万个 Agent 的真实分布",
    take: "@xiaohuiyuan 对比拆解了 Anthropic 与 OpenAI 同日发布的企业 AI 报告核心图表：其中一份数据显示 5300 名员工共指挥 4.3 万个 Agent，排在前 10% 的重度使用者每人同时管理 50 多个 Agent；视频围绕 AI 原生团队如何分配任务、Agent 数量是否越多越好以及前沿企业与普通企业的差距给出拆解。",
    why: "两家头部实验室同日拿出企业级 Agent 使用数据，适合用来校准自己和团队对多 Agent 并行规模的认知。",
    links: [
      { title: "@xiaohuiyuan 视频拆解", site: "X · @xiaohuiyuan", href: x("xiaohuiyuan", "2133711658703036740") },
    ],
    img: [
      { src: "asset:xiaohuiyuan-agent-report-thumb.jpg", alt: "Anthropic 与 OpenAI 企业报告拆解视频封面", ratio: "675/1200", caption: "@xiaohuiyuan 报告拆解视频封面" },
    ],
  },
  {
    id: "dimillian-ue-webgpu",
    who: "@Dimillian",
    tags: ["一手亲历"],
    title: "GPT-6.3 Astra 跨引擎实战：先通宵移植 UE 5.9，再反哺 WebGPU 把 5K 帧率从 35 提到 70 FPS",
    take: "开发者 @Dimillian 分享了一套巧妙的「跨引擎借力」工程打法：先让 GPT-6.3 Astra 通宵把自研 WebGPU 游戏 Afterlight 移植到 Unreal Engine 5.9，并在相同 4K/5K 视角下做画质与性能对比研究；再让 Astra 读取 UE 5.9 工程（只读参考）与 61 个视角的实测截图，重构 WebGPU 的光照系统（含烘焙 GI、动态 GI、水面等），结果画质明显提升，部分场景在 5K 下从 35 FPS 翻倍到 70 FPS。",
    why: "把成熟引擎当成「只读参考实现」交给模型做迁移与反哺优化，这种工程思路可直接复用到其他跨栈重构项目。",
    links: [
      { title: "通宵移植 UE 5.9 对比", site: "X · @Dimillian", href: x("Dimillian", "2133817413502464013") },
      { title: "重构 WebGPU 光照系统实测", site: "X · @Dimillian", href: x("Dimillian", "2133922956111921472") },
    ],
    img: [
      { src: "asset:dimillian-webgpu-lighting-thumb.jpg", alt: "Afterlight WebGPU 光照重构效果封面", ratio: "1200/660", caption: "@Dimillian 重构后的 WebGPU 画面封面" },
    ],
  },
  {
    id: "anyapi-growth",
    who: "@yihui_indie",
    tags: ["转述"],
    title: "独立开发增长案例 AnyAPI：CS 在校生 1 人零广告，靠 26 个免登录小工具做到 30 天 $5.2 万",
    take: "@yihui_indie 整理了 BizPeel 上的独立开发案例 AnyAPI：一名美国西北大学 CS 在读学生单人负责产品、代码与增长，今年 6 月上线，未投广告、个人号仅 921 粉丝，营收从 6 月的 $17 增长至近 30 天 $5.2 万，累计 645 个付费客户、月访问约 2.2 万。核心获客打法是不发硬广，直接用自家 API 做免费找 Reddit 客户的小工具（单帖跑出 8.7 万浏览），并在官网铺了 26 个免登录小工具与 MCP。",
    why: "把 API 能力包装成「免登录小工具 + MCP」换取精准自然流量，是极简独立开发团队高转化获客的清晰范本。",
    links: [
      { title: "@yihui_indie 案例复盘", site: "X · @yihui_indie", href: x("yihui_indie", "2133800960808178172") },
    ],
  },
];

const prompts: Item[] = [
  {
    id: "berryxia-ink-skill",
    who: "@berryxia",
    tags: ["一手亲历"],
    title: "开源「万物入画」传统工艺微距动画 Skill（实测 7 个视频模型、耗费 25,379 积分沉淀）",
    take: "@berryxia 开源了中国传统工艺微距动画 Skill「万物入画」（Ink in Motion）。作者实测了 7 个视频模型、耗费 25,379 积分后，综合效果、成本与角色一致性选定 HappyWan 720P 为默认方案、可灵 4.5 1080P 为精品方案，把生图选型、故事设计、材质转场、预算控制与避坑经验全部写进 Skill，并附 20 支完整案例、分镜、关键帧与提示词（建议搭配 Renoise MCP 使用）。",
    why: "把反复试错烧钱换来的多模型选型与分镜流程封装成可直接喂给 Agent 的 Skill，拿来即可复用或改造成自己的视频工作流。",
    code: [
      {
        text: "做一只虾，片尾题字一跃生花。",
        note: "安装 Skill 后的一句话触发示例：把任务交给 Agent，由 Skill 自动展开生图模型选择、材质转场设计与分镜提示词。",
      },
    ],
    links: [
      { title: "@berryxia 发布帖", site: "X · @berryxia", href: x("berryxia", "2133922674095304709") },
      { title: "GitHub 开源仓库 ink-in-motion", site: "GitHub", href: "https://github.com/andyhuo520/ink-in-motion" },
    ],
    img: [
      { src: "asset:berryxia-ink-in-motion-thumb.jpg", alt: "万物入画传统工艺微距动画演示封面", ratio: "1200/675", caption: "@berryxia 「万物入画」演示视频封面" },
    ],
  },
  {
    id: "dimillian-port-prompt",
    who: "@Dimillian",
    tags: ["一手亲历"],
    title: "中英对照：让模型读「参考工程 + 性能基线表」反哺主工程的结构化重构提示词",
    take: "@Dimillian 公开了让 GPT-6.3 Astra 自己起草、再喂给 Astra 执行的 WebGPU 渲染重构提示词。这套结构非常值得抄作业：先明确「工作目录」与「只读参考目录」，再给出精确的硬件目标与量化性能基线表，最后分模块列出排查清单与约束边界（保留既有视觉特征与正确性）。",
    why: "比空泛的「帮我优化性能」有效得多：给出只读参考实现、精确目标硬件和基线表格，能把长周期代码重构拉回可控轨道。",
    code: [
      {
        text: "I want you to undertake a major rendering engine upgrade for Afterlight, our custom WebGPU game.\n\nPROJECTS\nWebGPU game (your working project): ...\nUnreal Engine 5.9 remaster (read-only reference): ...\nExisting visual comparisons and performance measurements: ...\n\nStudy the Unreal implementation, its shaders, lighting systems,\nexporters, materials and existing screenshots before making changes.\nThere are matched comparisons across 61 viewpoints and native 5K\ncaptures of the three most important environments.\n\nTARGET HARDWARE\nApple M5 Max, 128 GB unified memory, native 5120 × 2880 display.\nOptimize for WebGPU running over Metal in Chromium.\n\nOur existing native 5K offscreen measurements are:\n                     WebGPU    UE5 Lumen    UE5 Native Fast\nPiscine des Ormes    42.9      30.9         47.8 FPS\nBassin des Iris      26.0      24.4         41.1 FPS\nLes Marées           23.5      18.1         31.9 FPS\n\nYour aspirational target is native 5K at 45–60 FPS while substantially\nimproving visual quality and preserving the game's artistic identity.\n\nPART 1 — RENDERING ARCHITECTURE AND PERFORMANCE\n1. Reduce redundant scene rendering\nAudit every render pass, particularly planar reflections, wet floor\nreflections, water refraction, shadow maps and secondary cameras.\nExplore:\n- Reusing existing depth and colour buffers.\n- Depth-aware screen-space reconstruction.\n- Static scene caching and temporal reprojection.\n- Tighter visibility and reflection camera culling.\nPreserve correct reflections, underwater visibility, parallax,\nocclusion and moving objects.",
        note: "中文要点对照：① PROJECTS 明确区分「工作项目」与「只读参考项目」，并要求先通读参考实现与对比截图再动手；② TARGET HARDWARE 锁定目标硬件与运行栈（M5 Max + Chromium WebGPU over Metal），给出 3 个核心场景的原生 5K 实测帧率表与 45–60 FPS 目标；③ PART 1 按「先审计冗余通道 → 给出候选优化方向 → 明确不可破坏的视觉底线」三段式约束模型。",
      },
    ],
    links: [
      { title: "@Dimillian 线程开篇", site: "X · @Dimillian", href: x("Dimillian", "2133924355809976440") },
      { title: "完整提示词原帖", site: "X · @Dimillian", href: x("Dimillian", "2133924360415014982") },
    ],
  },
  {
    id: "gregisenberg-aeo-skill",
    who: "@gregisenberg",
    tags: ["转述"],
    title: "免费开源 AEO Skill（面向 Claude Code / Codex，1278 次收藏）",
    take: "@gregisenberg 分享了一个面向 Claude Code、Codex 等 AI 编程工具的免费 GitHub AEO Skill（视频帖内演示用法），单帖收获 1278 次收藏，远高于点赞数 718。",
    why: "随着用户越来越多通过 AI 对话找产品与文档，AEO 正成为独立产品与内容站的新流量入口；做成 Skill 后可直接让编码代理审计页面结构。",
    bg: "AEO（Answer Engine Optimization，答案引擎优化）：针对 ChatGPT、Perplexity、Gemini 等 AI 检索/问答引擎优化网站内容与结构，使其更容易被引用。",
    links: [
      { title: "@gregisenberg 分享帖（含演示视频）", site: "X · @gregisenberg", href: x("gregisenberg", "2133750027042406746") },
    ],
  },
];

const hot: Item[] = [
  {
    id: "four-states-lawsuit",
    who: "@rowancheung",
    tags: ["转述"],
    title: "48 小时政策与监管动态：美国四州起诉多家 AI 实验室、商务部长预告芯片远程锁死规则",
    take: "@rowancheung 汇总过去 48 小时 AI 圈监管大事件：美国 4 个州联合起诉 OpenAI、Anthropic、Google、Meta、SpaceX 及 4 家中国 AI 实验室，援引各实验室自己的安全警告要求冻结「高风险 AI」研发；美国商务部长 Howard Lutnick 称约一个月内将出台新规，要求 NVIDIA 远程锁死任何流入中国的受限芯片。",
    why: "诉讼直接用实验室自己的安全声明作证据，加上硬件侧的远程锁死规则，合规与算力供应链的变量正在同步升级。注：本条为媒体人转述汇总，具体诉状与规则文本待官方文件进一步核实。",
    links: [
      { title: "@rowancheung 48 小时速览", site: "X · @rowancheung", href: x("rowancheung", "2133963505602855414") },
    ],
  },
];

const save: Item[] = [
  {
    id: "thinky-inkling",
    who: "@swyx · @thinkymachines",
    tags: ["官方", "转述"],
    title: "Thinking Machines 发布 Inkling Interaction：持续感知、适时介入的交互模型 API",
    take: "Mira Murati 与 Soumith Chintala 等创立的新锐实验室 Thinking Machines 发布 Inkling Interaction，定位为能够持续感知环境、克制沟通并在必要时主动采取行动的协作模型 API。@swyx 评价其为当下最令人兴奋的美国新锐实验室，称其紧随 Gemini Live Duplex 与 OpenAI Skydive 之后，成为唯一一家推出交互模型 API 的新锐团队。",
    why: "实时交互模型不再只是巨头专属，新锐实验室也已切入「持续感知 + 主动介入」这一层 API 赛道，值得长期追踪。",
    links: [
      { title: "Thinking Machines 发布帖", site: "X · @thinkymachines", href: x("thinkymachines", "2133649998873292857") },
      { title: "官方文章 Inkling Interaction", site: "thinkingmachines.ai", href: "https://thinkingmachines.ai/news/inkling-interaction/" },
      { title: "@swyx 点评", site: "X · @swyx", href: x("swyx", "2133743419722019090") },
    ],
    img: [
      { src: "asset:thinky-inkling-thumb.jpg", alt: "Thinking Machines Inkling Interaction 演示视频封面", ratio: "1200/675", caption: "@thinkymachines Inkling Interaction 视频封面" },
    ],
  },
  {
    id: "claude-einder",
    who: "@claudeai",
    tags: ["官方"],
    title: "艺术家 Boris Acket 用 Claude Code 制作 3D 织物物理模拟，用于装置作品《EINDER》",
    take: "Claude 官方展示了艺术家 Boris Acket 的持续创作系列《EINDER》：在织物实体悬挂之前，他用 Claude Code 编写了一套 3D 物理模拟程序，用来预览并推演布料在空间中的运动形态。",
    why: "非软件工程师用编码代理快速搭建物理仿真原型，很好地展示了 AI 编程向创意与实体装置设计外溢的用法。",
    links: [
      { title: "@claudeai 展示帖", site: "X · @claudeai", href: x("claudeai", "2133949120301912506") },
    ],
    img: [
      { src: "asset:claudeai-einder-thumb.jpg", alt: "Boris Acket 使用 Claude Code 制作的 3D 织物模拟画面", ratio: "1200/824", caption: "@claudeai 《EINDER》3D 模拟视频封面" },
    ],
  },
];

export default function App() {
  return (
    <Page
      title="X 早报 · 2026-12-19"
      lang="zh-Hans"
      width="column"
      summary="过去 24 小时 AI 圈高密度发布：OpenAI 推出全双工音视频模型 GPT-Live-1.2，Google DeepMind 发布同价提质、智能指数追平 Claude Opus 5.5 的 Gemini Helium，Meta 以 Apache 2.0 开源 30B 本地模型 Muse Glimmer 1.5；另有 Anthropic FlashProve / Rattle、Google Antigravity 5 项远程更新、ELYX 纯文本设计工具、跨引擎重构提示词模板，以及 Google 可解释性负责人 Neel Nanda 辞职引发的行业震动。"
    >
      <TableOfContents items={toc} />
      <Section id="top" heading="今日要点">
        <BulletList
          items={[
            "OpenAI 发布 GPT-Live-1.2：支持实时摄像头视频对话、手机屏幕共享与 15 种新语音，付费套餐已在 ChatGPT 和 Codex 默认启用，API 同步开放。",
            "Google DeepMind 发布 Gemini Helium 接替 Hydrogen：定价不变（$1.50 / $7.50 每百万 token），Artificial Analysis 实测 xhigh 档智能指数 55 分追平 Claude Opus 5.5、单任务成本约三分之一，但幻觉率从 8% 升至 18%。",
            "补漏：Meta 以 Apache 2.0 开源 30B 本地模型 Muse Glimmer 1.5（单消费级 GPU / Mac 可跑）；Google Antigravity 推出 5 项远程开发更新并全量上线 Gemini Helium。",
            "Anthropic 更新可验证推理原型 FlashProve（效率最高提速 30 倍）并开源形式化验证研究预览语言 Rattle；OpenAI × Etched 让模型 28 小时为陌生定制芯片写出 97% 理论上限的 Kimi-K3 MLA 内核。",
            "圈外热帖：Google 可解释性负责人 Neel Nanda 宣布辞职呼吁放慢 AI 发展（约 3.1 小时 15409 赞）；Anthropic 研究员 @__alpoge__ 长文谈 Claude 密码学护栏与黎曼猜想 Lean 证明波折。",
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
        caption="作者不在你的关注里。互动数为抓取值，原样列出；这些帖子在 metrics.json 中没有更早的快照，无法计算增长速度，按发布时长与互动量及圈内转发判断。"
      >
        <Rows
          rows={[
            {
              title: "@NeelNanda5：Google 可解释性团队负责人宣布辞职，呼吁放慢 AI 发展",
              detail: "Neel Nanda 表示自己领导 Google 可解释性团队 3 年后于今日辞职，认为该领域来不及按时解决 AI 安全或可解释性问题，AI 发展过快，亟需放慢开发、加速安全研究，自己将转向「为我们争取时间」。入选原因：@swyx 转发/引用带出，且发布仅约 3.1 小时即出现极高爆发速度。互动（2026-12-19 06:49 北京时间抓取，发布约 3.1 小时）：点赞 15409，收藏 4417，转发 2506，引用 647。",
            },
            {
              title: "@elonmusk：剧透 Grok 4.8（下周）、Grok 4.9（3–4 周）与平安夜开训的 Grok 3.6T",
              detail: "Elon Musk 披露 xAI 模型产线进度：Grok 1.7T 正在强化学习，下周作为 Grok 4.8 发布（较 4.7 大幅提升，但尚非领先模型）；采用 Looped 架构、数据大幅改进的 Grok 1.8T 下周完成预训练，约 3–4 周后以 Grok 4.9 发布；Grok 3.6T（Looped）将于平安夜开始训练。入选原因：@op7418 转发/引用带出，且为第一方路线图披露。互动（2026-12-19 06:49 北京时间抓取，发布约 20.8 小时）：点赞 37260，收藏 3064，转发 2778，引用 1401。",
            },
            {
              title: "@__alpoge__：Anthropic 研究员长文解释 Claude 密码学/数学护栏与黎曼猜想 Lean 证明波折",
              detail: "Anthropic 研究员 Levent Alpoge 发长文说明：Claude 数周前已在密码学及相关数学领域部署了强力的内外安全护栏，近几天的事件印证了其重要性；同时解释自己过去一个月围绕黎曼猜想 Lean 形式化清理时遇到的摩擦（清理阶段模型因内置规则频繁中止）。入选原因：@LinusEkenstam 转发/引用带出，发布约 1.6 小时收藏率极高。互动（2026-12-19 06:49 北京时间抓取，发布约 1.6 小时）：点赞 3669，收藏 1441，转发 311，引用 147，回复 254，浏览 159097。",
            },
            {
              title: "@bot：Grok Bot 现已支持 Apple CarPlay",
              detail: "官方账号宣布 Grok Bot 现已接入 Apple CarPlay，配合 @poteto 引用补充说明现已覆盖 Windows、Mac、Linux、iOS、Android、Apple Watch、Tesla 及 CarPlay。入选原因：@poteto 引用带出。互动（2026-12-19 06:49 北京时间抓取，发布约 5.5 小时）：点赞 7319，收藏 813，转发 400，引用 310。",
            },
          ]}
        />
        <Image src="asset:elonmusk-grok48.jpg" alt="Elon Musk Grok 路线图帖配图" ratio="1200/645" caption="@elonmusk Grok 4.8 / 4.9 / 3.6T 帖配图" />
        <Image src="asset:bot-carplay-thumb.jpg" alt="Grok Bot 支持 Apple CarPlay 视频封面" ratio="1200/675" caption="@bot Apple CarPlay 演示视频封面" />
        <LinkCards
          links={[
            { title: "@NeelNanda5 辞职原帖", site: "X", href: x("NeelNanda5", "2134011578966216936") },
            { title: "@elonmusk Grok 路线图", site: "X", href: x("elonmusk", "2133743338071212488") },
            { title: "@__alpoge__ 密码学护栏长文", site: "X", href: x("__alpoge__", "2134034224642773475") },
            { title: "@bot CarPlay 原帖", site: "X", href: x("bot", "2133975379274551591") },
            { title: "@poteto 引用补充", site: "X", href: x("poteto", "2133977929516569068") },
          ]}
        />
      </Section>
      <Section id="recs" heading="推荐关注" caption="仅为建议，是否关注由你决定。">
        <Rows
          rows={[
            {
              title: "@ArtificialAnlys",
              detail: "独立 AI 模型评测机构，在新模型发布数小时内即可给出智能指数、单任务成本、终端能力与幻觉率对照（例如刚发的 Gemini Helium vs Claude Opus 5.5 实测，以及与 Thinking Machines 联合推出的微调评测 TinkerBench-AA）。由 @demishassabis 引用带出。",
            },
            {
              title: "@thinkymachines",
              detail: "Mira Murati 与 Soumith Chintala 等创立的新锐实验室 Thinking Machines，连续放出高含金量技术发布：持续感知交互模型 Inkling Interaction，以及衡量 Agent 微调模型能力的 TinkerBench（10 项任务已在 Hugging Face 公开）。由 @dotey、@swyx 引用带出。",
            },
            {
              title: "@__alpoge__",
              detail: "Anthropic 数学与 AI 安全研究员 Levent Alpoge，持续分享使用 Claude 做前沿数学 Lean 形式化证明的一手记录，以及密码学与数学安全护栏的一线视角。由 @LinusEkenstam 引用带出。",
            },
          ]}
        />
        <LinkCards
          links={[
            { title: "@ArtificialAnlys 主页", site: "X", href: "https://x.com/ArtificialAnlys" },
            { title: "ArtificialAnlys：Gemini Helium 实测", site: "X · @ArtificialAnlys", href: x("ArtificialAnlys", "2133972228161327373") },
            { title: "ArtificialAnlys：TinkerBench-AA 结果", site: "X · @ArtificialAnlys", href: x("ArtificialAnlys", "2134054217681903785") },
            { title: "@thinkymachines 主页", site: "X", href: "https://x.com/thinkymachines" },
            { title: "thinkymachines：Inkling Interaction", site: "X · @thinkymachines", href: x("thinkymachines", "2133649998873292857") },
            { title: "thinkymachines：TinkerBench 发布", site: "X · @thinkymachines", href: x("thinkymachines", "2134054258844795086") },
            { title: "@__alpoge__ 主页", site: "X", href: "https://x.com/__alpoge__" },
            { title: "__alpoge__：Claude 密码学护栏长文", site: "X · @__alpoge__", href: x("__alpoge__", "2134034224642773475") },
            { title: "__alpoge__：Claude 数学探索记录", site: "X · @__alpoge__", href: x("__alpoge__", "2130080183470411888") },
          ]}
        />
      </Section>
      <Section id="todo" heading="今日可动手">
        <BulletList
          items={[
            "在 Google Antigravity 或 AI Studio 里切换试用 Gemini Helium，结合新上的 /btw 旁路提问与 /swarm 测一遍手头高频编程任务。",
            "Star 并浏览开源 Skill「万物入画」（github.com/andyhuo520/ink-in-motion），或试一下 ELYX 的 .elyx 纯文本设计稿工作流。",
            "如持有 ChatGPT Plus，趁 1 月 2 日前免费额度在 Windows / Mac 桌面端体验每周 1 小时的 Skydive。",
          ]}
        />
      </Section>
      <Section id="end" heading="小结">
        <Text>今天是 12 月以来发布密度最高的一天：实时多模态走向默认（GPT-Live-1.2、Inkling Interaction），中档价位模型在智能指数上追平旗舰（Gemini Helium），开源本地 30B（Muse Glimmer 1.5）也补上了消费级硬件的最后一块拼图。</Text>
        <Text>与此同时，另一条暗线同样清晰——从 Anthropic 的 FlashProve 与 Rattle，到 Neel Nanda 辞职和 @__alpoge__ 披露的密码学护栏，行业正在为「AI 写代码、做科研、跑推理」补上可验证与安全边界。对开发者而言，今天最值得上手的组合是 Antigravity 里的 Gemini Helium，以及把「只读参考工程 + 性能基线表」写进重构提示词的做法。</Text>
      </Section>
    </Page>
  );
}
