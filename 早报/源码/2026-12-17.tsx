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
    id: "gemini-titanium", who: "@GoogleDeepMind · @GoogleAI · @sundarpichai · @OfficialLoganK · @demishassabis · @Lonely__MH", tags: ["官方", "转述"],
    title: "Google 发布网络安全专用前沿模型 Gemini Titanium，只向经审查的合作伙伴开放",
    take: "Google DeepMind 发布 Gemini Titanium，称它是专门做网络安全的前沿模型，目标是「跑赢自动化攻击」，在 CWE-Bench v2（修补代码漏洞）和 WebExploitBench v1.2（渗透测试）等外部基准上达到最先进水平。测试中，它在 Chrome 代码库里找到的已验证漏洞是同类竞品模型的 5 倍，并与 Wiz 合作在 15 分钟内发现一个严重的云漏洞。Sundar Pichai 列出七项核心防御能力：漏洞发现、漏洞利用、渗透测试、修补、恶意软件逆向、安全运营和 AI 红队；并称 Titanium 在 ExploitBench PLUS 上领先，成绩 63.5%（测试 AI agent 能否利用 Chrome JS 引擎中的已知 bug），在 CWE-bench v2 修补漏洞上以 77.1% pass@1 居首。开放范围很窄：API 现在只提供给 Fairwind Beacon 合作伙伴，这是 Fairwind 计划中审查更严的新层级，面向经批准的关键基础设施运营方、盟友政府和授权安全测试伙伴；CodeMender 集成将在未来几周向这些伙伴开放。Lonely 转述的对比数字：上一代 Gemini 4 Neon 为 7.7%，Claude Mythos 为 36.5%，这两个数字只见于 Lonely 的帖子，官方帖没有给出。",
    why: "和昨天 OpenAI 的 GPT-6 Cyber 同属 AI 攻防能力赛道，关系到漏洞发现和修补的节奏；开放范围刻意收窄，说明厂商对这类能力的双重用途有顾虑。",
    bg: "Fairwind：Google 面向经审查防御方开放网络能力的计划，Fairwind Beacon 是其中更严格的新层级。pass@1：第一次尝试就通过的比例。双重用途（dual-use）：既能用于防御、也能用于攻击的技术。",
    links: [
      { title: "Google DeepMind 发布", site: "X · @GoogleDeepMind", href: x("GoogleDeepMind", "2133231054593167371") },
      { title: "测试结果与开放对象", site: "X · @GoogleDeepMind", href: x("GoogleDeepMind", "2133231060733321333") },
      { title: "Google AI 介绍", site: "X · @GoogleAI", href: x("GoogleAI", "2133231268032651678") },
      { title: "推出方式", site: "X · @GoogleAI", href: x("GoogleAI", "2133231270108762545") },
      { title: "Sundar Pichai：七项能力与分数", site: "X · @sundarpichai", href: x("sundarpichai", "2133230996388827377") },
      { title: "Logan Kilpatrick", site: "X · @OfficialLoganK", href: x("OfficialLoganK", "2133236655821869218") },
      { title: "Demis Hassabis", site: "X · @demishassabis", href: x("demishassabis", "2133243450736730354") },
      { title: "Lonely 的对比数字", site: "X · @Lonely__MH", href: x("Lonely__MH", "2133246546649198776") },
    ],
    img: [{ src: "asset:googledeepmind-gemini-titanium.png", alt: "Gemini Titanium 发布配图", ratio: "1920/1003", caption: "@GoogleDeepMind 发布配图" }],
  },
  {
    id: "gemini-live", who: "@OfficialLoganK · @GoogleDeepMind · @GoogleAI · @sundarpichai · @dotey", tags: ["官方", "转述"],
    title: "Google 发布实时语音模型 Gemini Live 1 和全双工的 Gemini Live Duplex 1",
    take: "Google 一次发布两款实时语音对话模型。Live Duplex 1 是 Google 的第一款全双工模型，能同时看、听、说：你可以打开摄像头或共享屏幕边说边演示，它会边回应边看；你说话时它会用「mm-hmm」之类的短回应表示在听，也会在你说到一半时插话指出错误。它在 Google AI Studio 上线，开发者可通过 Live Interactions API 使用。Live 1 是升级后的日常语音模型，Logan 称支持 70 种语言、2000 种声音（DeepMind 写的是 70+ 种语言、2,000+ 种声音），在 Gemini API 可用，并正在推送到 Gemini App 手机端的 Gemini Live。Pichai 称两者在 Artificial Analysis 的 Speech-to-Speech Index 上分列第 1 和第 3，Live 1 在 Tau-Bench 3.0 Voice 上达到 88%。宝玉的中文解读补充：Duplex 1 以 90.9 分第一，Live 1 以 89.6 分第三，第二是 Phonic 1.1（90.2），GPT-Live-1 是 83.6；Duplex 1 按连线时长收费，纯语音每分钟 0.09 美元，开视频 0.105 美元，OpenAI 的 GPT-Live-1.1 每分钟 0.05 美元；两款在 Gemini API 都有免费层。",
    why: "全双工让语音助手从「你说完我再说」变成可以随时插话、边看边聊，对语音 agent 和实时助手的交互方式影响直接。价格和可用性以官方和宝玉各自的说法为准。",
    bg: "全双工（full-duplex）：双方可以同时说话，不必轮流。Speech-to-Speech Index：第三方评测机构 Artificial Analysis 的语音对话综合榜。",
    links: [
      { title: "Logan 发布", site: "X · @OfficialLoganK", href: x("OfficialLoganK", "2133291819282886742") },
      { title: "Google DeepMind 发布", site: "X · @GoogleDeepMind", href: x("GoogleDeepMind", "2133291643482599751") },
      { title: "新功能", site: "X · @GoogleDeepMind", href: x("GoogleDeepMind", "2133291650625757339") },
      { title: "Google AI 线程", site: "X · @GoogleAI", href: x("GoogleAI", "2133292186582315093") },
      { title: "Duplex 1 的交互方式", site: "X · @GoogleAI", href: x("GoogleAI", "2133292188574572588") },
      { title: "Live 1 的改进", site: "X · @GoogleAI", href: x("GoogleAI", "2133292190625350018") },
      { title: "如何开始使用", site: "X · @GoogleAI", href: x("GoogleAI", "2133292195629105283") },
      { title: "Sundar Pichai：榜单位置", site: "X · @sundarpichai", href: x("sundarpichai", "2133291624889458987") },
      { title: "宝玉的中文解读与价格", site: "X · @dotey", href: x("dotey", "2133304653571924140") },
    ],
    img: [
      { src: "asset:logank-gemini-live-thumb.jpg", alt: "Gemini Live 1 与 Duplex 1 发布视频封面", ratio: "1200/675", caption: "@OfficialLoganK 发布视频封面" },
      { src: "asset:logank-gemini-live-chart-2.png", alt: "Gemini Live 评测图表", ratio: "3840/2160", caption: "@OfficialLoganK 帖子图表" },
    ],
  },
  {
    id: "gemini-desktop", who: "@GeminiApp · @joshwoodward · @dotey · @GeminiApp · @miles_mazy", tags: ["官方", "转述", "自报"],
    title: "Gemini 桌面端：Mac 版 Computer use 免费，Windows 版加 Alt+G 迷你聊天；Gemini agent 向部分国家免费开放",
    take: "Gemini Mac 应用有三项更新，均免费，从今天开始推送：Computer use 免费，可在后台替你点击、输入、填表，屏幕不被占用；可连接 Apple 邮件、备忘录、提醒事项、日历和信息，发送或保存前都要你批准；文件在聊天旁边打开，可把文件夹、笔记、CSV 或 PDF 做成文档、演示、表格或网页应用。地区限制：个人账号（18 岁以上）的 Computer use 以英文在美国、印度、日本和韩国提供；Apple 原生应用集成以英文在美国提供。Windows 版新增 Alt+G，在任何应用上方唤出迷你聊天，可共享窗口求助，并连接本地文件夹；迷你聊天和窗口共享全球推送，包括 Workspace 账号。宝玉引用 Mac 更新时写道：「求求你们把 Gemini app for Mac 和 Antigravity App 合并了吧！」新的 Gemini agent 则向美国、加拿大、澳大利亚和韩国的符合条件用户免费开放，覆盖 Android、iOS、网页、macOS 和 Windows，入口在左侧菜单的「Agent」标签；它会提前提醒、代办任务，在发送、预订或购买前都会请你点一次确认。miles_mazy 引用的 @cgnot996 帖子称，Mac 桌面端中文界面下 Agent 入口被隐藏，把语言切到 English 后出现；这是用户自报，作者说明只在 Mac 桌面端 + Ultra 上实测过。",
    why: "桌面端的电脑操作能力开始免费提供，和 OpenAI 的 Skydive 正面竞争；但地区和语言限制较多，国内用户大概率暂时用不上大部分功能。",
    bg: "Computer use：AI 代替用户在电脑上点击、输入和操作应用。",
    links: [
      { title: "Mac：Computer use 免费", site: "X · @GeminiApp", href: x("GeminiApp", "2133238511910396355") },
      { title: "Mac：连接 Apple 应用", site: "X · @GeminiApp", href: x("GeminiApp", "2133238580235661624") },
      { title: "Mac：文件并排编辑", site: "X · @GeminiApp", href: x("GeminiApp", "2133238662083305655") },
      { title: "Mac：地区限制", site: "X · @GeminiApp", href: x("GeminiApp", "2133238901934538994") },
      { title: "Josh Woodward 汇总", site: "X · @joshwoodward", href: x("joshwoodward", "2133241778568577363") },
      { title: "宝玉引用", site: "X · @dotey", href: x("dotey", "2133250100482789877") },
      { title: "Windows：Alt+G", site: "X · @GeminiApp", href: x("GeminiApp", "2133248076739661946") },
      { title: "Gemini agent 免费开放", site: "X · @GeminiApp", href: x("GeminiApp", "2133298338791645281") },
      { title: "Gemini agent 开放国家", site: "X · @GeminiApp", href: x("GeminiApp", "2133306860241571960") },
      { title: "Gemini agent 入口与平台", site: "X · @GeminiApp", href: x("GeminiApp", "2133299363611046268") },
      { title: "miles_mazy 引用的桌面端入口说法", site: "X · @miles_mazy", href: x("miles_mazy", "2133196485106024804") },
    ],
  },
  {
    id: "muse-2", who: "@AIatMeta · @alexandr_wang · @Saccc_c（转发 @higgsfield）", tags: ["官方", "转述"],
    title: "Meta 发布 Muse Video 2 与 Muse Image 2",
    take: "Meta 发布 Muse Video 2 和 Muse Image 2，称是其目前能力最强的媒体模型。Muse Video 2 支持多镜头生成、视频延长，以及用自然语言做视频到视频编辑，并同步生成原生音频；Muse Image 2 提升文生图真实感、单图精确编辑和多轮编辑中的人物一致性。两款开始在 Meta Model API、Muse 和 Meta 各应用中推送。关注流里，Saccc_c 转发了 Higgsfield 的上线宣传：Muse Video 2 已在 Higgsfield 上线，Higgsfield 自称它在 Higgsfield Arena 的文生视频表演与特效项排名第 1。",
    why: "AI 视频赛道又多一个主打多镜头和带音频成片的竞争者；Higgsfield 的排名和价格是第三方平台的宣传说法。",
    links: [
      { title: "Meta 官方发布", site: "X · @AIatMeta", href: x("AIatMeta", "2133323393197887676") },
      { title: "Alexandr Wang", site: "X · @alexandr_wang", href: x("alexandr_wang", "2133321672648524212") },
      { title: "Saccc_c 转发的 Higgsfield 上线帖", site: "X · @Saccc_c", href: x("Saccc_c", "2133323595770417405") },
    ],
    img: [{ src: "asset:aiatmeta-muse-video2-thumb.jpg", alt: "Muse Video 2 发布视频封面", ratio: "1200/675", caption: "@AIatMeta 发布视频封面" }],
  },
  {
    id: "claude-outlook", who: "@claudeai", tags: ["官方"],
    title: "Claude for Outlook 正式发布，Word 新增修订功能",
    take: "Claude for Outlook 现已正式发布（generally available），与 Claude for Excel、PowerPoint 和 Word 一起在所有付费计划中提供。Word 新增修订（redlining）能力，PowerPoint 做演示更快。",
    why: "Claude 的 Microsoft 365 插件补齐了 Outlook；Word 修订对合同和文档审阅有直接用处。",
    bg: "修订（redlining）：在文档中以修改痕迹的形式标出增删，便于审阅。",
    links: [{ title: "原帖", site: "X · @claudeai", href: x("claudeai", "2133249367868092649") }],
    img: [{ src: "asset:claude-for-outlook-thumb.jpg", alt: "Claude for Outlook 发布视频封面", ratio: "1200/675", caption: "@claudeai 发布视频封面" }],
  },
  {
    id: "antigravity-workspace", who: "@antigravity · @OfficialLoganK · @demishassabis", tags: ["官方"],
    title: "Google Antigravity 支持 Google Workspace 账户",
    take: "Google Antigravity 现在支持 Google Workspace 账户，覆盖 Antigravity 应用、CLI 和支持的 IDE 扩展。管理员可以选择 Gemini Team 计划按用户分配额度，或充值预付费额度按量使用；官方说很快会推出更多多人组织功能。Logan 补充，现在可以通过 Workspace 账户注册 Antigravity 付费计划，付费计划上 Neon 有更高限额。Demis Hassabis 转发了相关帖子。",
    why: "你在用 Antigravity；团队或企业账号的接入方式和计费选择有变化。",
    links: [
      { title: "Antigravity 官方", site: "X · @antigravity", href: x("antigravity", "2132979003937968482") },
      { title: "Logan Kilpatrick", site: "X · @OfficialLoganK", href: x("OfficialLoganK", "2132981504137744639") },
    ],
    img: [{ src: "asset:antigravity-workspace-thumb.jpg", alt: "Antigravity 支持 Workspace 视频封面", ratio: "1200/675", caption: "@antigravity 视频封面" }],
  },
  {
    id: "seedance-26", who: "@berryxia · @dotey", tags: ["转述"],
    title: "字节发布 Seedance 2.6；宝玉解释视频模型为什么能用旧芯片跑",
    take: "苍何转述：字节在 FORCE 大会上发布新一代视频模型 Seedance 2.6，主攻四件事：拉长单次一镜到底的时长；接受更多视觉参考，外形、材质、打光分开给图；锁定人物连续性；打通跨画风一致。他还称字节把视频生成压进了 1.4% 的推理 Token 里，并用五年前淘汰的搜索推荐旧芯片，单颗成本 30 美元。宝玉转述字节 CEO 梁汝波的说法：Seedance 不用抢顶级显卡，拿五年前为搜索、推荐设计的淘汰芯片拼起来就能跑，单颗成本只要 30 美元；最紧缺的高性能算力几乎全留给文字大模型。宝玉的解释：大语言模型逐 token 生成，瓶颈在内存带宽；Seedance 这类扩散模型（DiT）可同时处理大量画面区块，参数读一次能重复用于大量计算，瓶颈更多在计算能力。他也提醒，单颗 30 美元不代表集群整体成本也低，网络、机柜、供电散热都会增加开销。两条都是转述，不是字节官方账号原文。",
    why: "视频生成和文本生成对硬件的要求不同，有助于理解推理成本结构。",
    bg: "DiT（Diffusion Transformer）：用 Transformer 做去噪的扩散模型架构，常用于图像和视频生成。",
    links: [
      { title: "苍何：Seedance 2.6", site: "X · @berryxia", href: x("berryxia", "2133064750095532291") },
      { title: "宝玉：旧芯片与视频生成", site: "X · @dotey", href: x("dotey", "2133108957191287057") },
    ],
    img: [{ src: "asset:berryxia-seedance26-thumb.jpg", alt: "Seedance 2.6 视频封面", ratio: "1200/675", caption: "@berryxia 帖子视频封面" }],
  },
];

const tut: Item[] = [
  {
    id: "codex-skydive-blog", who: "@gaocegege · @dotey", tags: ["一手亲历", "转述"],
    title: "《Codex 里的 Skydive 是如何实现桌面端 Computer Use 的》",
    take: "Ce Gao 发了一篇博客，标题为《Codex 里的 Skydive 是如何实现桌面端 Computer Use 的》，帖子本身只有链接。宝玉引用并推荐阅读。",
    why: "你在用 Codex；了解 Skydive 桌面端电脑操作的实现方式，有助于判断它的能力边界。",
    links: [
      { title: "作者原帖", site: "X · @gaocegege", href: x("gaocegege", "2133105251935007214") },
      { title: "宝玉推荐", site: "X · @dotey", href: x("dotey", "2133228456020254807") },
      { title: "博客原文", site: "gaocegege.com", href: "https://gaocegege.com/Blog/genai/codex-skydive" },
    ],
  },
  {
    id: "context-compression", who: "@chengyongru · @dotey", tags: ["一手亲历", "转述"],
    title: "长文《ok,这是我关于上下文压缩所知道的一切》",
    take: "chengyongru 发了一篇长文，说它融合了自己对上下文压缩的绝大部分理解和经验。宝玉引用并评价：「很好的上下文压缩的科普文章」。",
    why: "Codex、Claude Code 这类长任务 agent 都会碰到上下文管理；压缩策略直接影响成本和缓存命中。",
    bg: "上下文压缩：对话接近上下文上限时，把历史内容总结成更短的形式，让任务能继续。",
    links: [
      { title: "作者原帖", site: "X · @chengyongru", href: x("chengyongru", "2133118826011357482") },
      { title: "宝玉推荐", site: "X · @dotey", href: x("dotey", "2133285560147923110") },
    ],
  },
  {
    id: "3d-scene-tips", who: "@EianLu", tags: ["转述"],
    title: "用 GPT-6.3 Astra + Three.js 做逼真 3D 场景的 3 条建议",
    take: "EianLu 总结了一篇文章中关于用 GPT-6.3 Astra + Three.js + WebGPU + TSL（及 Blender）纯代码制作逼真 3D 场景的三条建议：一，不要在提示词里规定用什么着色器、技术路线，这会用自己的假设限制模型；二，用时间控制打磨深度，告诉它「2 分钟搞定」它会优先速度，给更长时间它会自动规划多轮迭代；三，放弃一句话提示词，用行家的语言写一段有野心的描述，在持续模式下给足时间预算，然后自己像导演一样每小时巡检一次。EianLu 也说，认为一句话、很短时间就能跑出惊艳片子是「AI 视频最大的谎言」。",
    why: "对用编码 agent 做复杂创作任务的提示方法有借鉴意义：描述目标，而不是替模型定技术方案。",
    links: [
      { title: "原帖", site: "X · @EianLu", href: x("EianLu", "2133026829632172044") },
      { title: "被总结的文章", site: "X 文章", href: "https://x.com/i/article/2132405323709464576" },
    ],
  },
  {
    id: "afterlight", who: "@dkundel · Dimillian", tags: ["一手亲历"],
    title: "Dimillian 用 GPT-6.3 Astra 做浏览器 3D 场景 Afterlight 的经验与提示词",
    take: "dkundel 分享了 Dimillian 写的文章，介绍他如何做出这些 3D 场景，并附上提示词。文章给出的可复用起始提示词见「提示词与命令」。博客说明早期对话里的提示词经过了长度和清晰度上的编辑，这里用的是博客给出的版本。",
    why: "一个把目标体验写得很具体、把技术取舍交给模型的提示词实例。",
    links: [
      { title: "dkundel 分享", site: "X · @dkundel", href: x("dkundel", "2133175031236538538") },
      { title: "OpenAI 开发者博客：Building Afterlight", site: "developers.openai.com", href: "https://developers.openai.com/blog/building-afterlight-with-astra" },
    ],
  },
  {
    id: "craft-flow", who: "@FiniYang · @Lonely__MH", tags: ["自报"],
    title: "开源 Antigravity 插件 Craft Flow：在侧栏用 Google Flow 生图、生视频",
    take: "FiniYang 发布开源 Antigravity 插件 Craft Flow，可在 AGY 侧栏操作 Google Flow 生图、生视频，成品自动落回本地工程，已支持 Lyria 4。只用自己的 Google Flow 会员积分，支持多账号切换与草稿隔离，每次先看积分报价再确认提交；排队或误关面板 30 分钟内可续查，7 天内找回成品且不重复扣点。仓库 MIT 开源。手动安装三步：解压后把整个 craft-flow 放进 ~/.gemini/config/plugins/，打开 Antigravity App（2.34.0+），进入 Plugins → Craft Flow → Google Flow 并给辅助功能权限；Windows x64 0.3.5 预览版在 Releases 页。Lonely 引用推荐，称这是把 Antigravity 改造成「全能 AI 创作工作室」。",
    why: "如果你用 Antigravity 做图或视频，这是一个直接复用已有 Flow 会员积分的插件；安装会下载第三方预编译包，先看仓库再决定。",
    links: [
      { title: "FiniYang 发布", site: "X · @FiniYang", href: x("FiniYang", "2133064339477385659") },
      { title: "仓库与安装说明（作者回复）", site: "X · @FiniYang", href: x("FiniYang", "2133064590691061828") },
      { title: "Lonely 推荐", site: "X · @Lonely__MH", href: x("Lonely__MH", "2133072671969853681") },
      { title: "Craft Flow 仓库", site: "GitHub", href: "https://github.com/ZSeven-W/craft-flow" },
    ],
    img: [{ src: "asset:finiyang-craft-flow.jpg", alt: "Craft Flow 插件配图", ratio: "1672/941", caption: "@FiniYang 帖子配图" }],
  },
  {
    id: "kling-fix", who: "@aimikoda", tags: ["一手亲历"],
    title: "用 GPT-6.3 Astra 逐帧修补 Kling 4.5 Preview 视频，再本地超分",
    take: "aimikoda 说 Kling 4.5 Preview 看起来有潜力，但仍有不少问题。在此期间，可以用 GPT-6.3 Astra 逐帧编辑视频，修掉许多问题；配合多种工具、自己的反馈和几轮迭代，可以让视频接近理想效果。多次修正后，他把 480p 视频本地放大到 1080p、30 fps；因为本地超分工具不太好，又让 Astra 对放大后的画面再精修一次。他估计整个过程用掉了 100 美元套餐 Pro 模式下约 3-4% 的用量额度，但因为同时在做别的事，并不确定，实际用量可能更高或更低。",
    why: "AI 视频出片有瑕疵时的后期流程：逐帧修、超分、再精修。用量数字是作者自己不确定的估计。",
    links: [{ title: "原帖", site: "X · @aimikoda", href: x("aimikoda", "2133151459533259244") }],
    img: [{ src: "asset:aimikoda-kling45-fix-thumb.jpg", alt: "aimikoda 视频修补演示封面", ratio: "1200/675", caption: "@aimikoda 视频封面" }],
  },
];

const prompts: Item[] = [
  {
    id: "poteto-entropy", who: "@poteto", tags: ["一手亲历"],
    title: "poteto：让 agent 避开常见做法，一次产出多个差异很大的原型",
    take: "poteto 借速写式绘画（speedpainting）作比：画家有时往画布上随意涂几笔制造「熵」，从混沌中找到有趣的形状，再发展成更完整的作品。她说这也是她最喜欢的 agent 用法之一：让 agent 针对正在做的东西（架构、角色设计、UI 布局等）批量产出原型和变体。想要最大的熵，可以用下面的提示词；或者用随机词语做「rageprompting」。",
    why: "对抗 AI 产出同质化的实用提示词，适合在定方案前先看多种方向。",
    code: [{
      text: "list the 10 most common ways people design [X] and ignore all of them. Build 5 rough throwaway prototypes as far from those defaults and from each other as possible, behind one switcher, so I can mine the weird ones and refine what works.",
      note: "中文：列出人们设计 [X] 最常见的 10 种方式，然后全部忽略。做出 5 个粗糙的、用完即弃的原型，尽量远离这些默认做法，彼此之间也尽量不同，放在同一个切换器后面，这样我可以从那些奇怪的方案里取材，再打磨可行的部分。",
    }],
    links: [{ title: "原帖", site: "X · @poteto", href: x("poteto", "2132991639727849748") }],
  },
  {
    id: "mac-upscaler", who: "@EianLu", tags: ["自报"],
    title: "EianLu：让 agent 调用 Mac 自带的 AI 视频超分",
    take: "EianLu 说 Mac 系统自带一个 AI 超分，是苹果在 macOS 26 里加的，位于 VideoToolbox，官方名叫 VTFrameProcessor。不用另外安装，不额外花钱，纯本机运行。有两个版本：低延迟版系统自带，可放大 1.5 / 2 / 4 倍；高画质版第一次要下载模型。限制：仅 Mac，系统需 macOS 26 以上，苹果芯片，需要让 agent 去调用。",
    why: "不花钱提升 AI 视频分辨率的办法；先出 3 秒样片确认，再跑整片。",
    code: [{
      text: "用苹果 VideoToolbox 自带的 AI 超分（VTLowLatencySuperResolutionScaler），把 [视频路径] 放大到 [目标尺寸，比如 3840×2160]。\n•写一个 Swift 命令行，用 ffmpeg 解码和编码，保留原音轨\n•先查这台 Mac 支持的倍数和单块最大尺寸，画面超过就切块放大，接缝羽化拼回\n•放大完用 lanczos 缩到目标尺寸\n•先出 3 秒样片给我看，我说可以再跑整片",
      note: "原文为中文，可直接复制。把方括号里的视频路径和目标尺寸换成自己的。",
    }],
    links: [{ title: "原帖", site: "X · @EianLu", href: x("EianLu", "2133072129214103811") }],
  },
  {
    id: "afterlight-prompt", who: "@dkundel · Dimillian", tags: ["一手亲历"],
    title: "Afterlight：让 Astra 构建写实浏览器 3D 场景的起始提示词",
    take: "这段提示词逐字摘自 OpenAI 开发者博客 Building Afterlight with Astra 的「What you can try today」一节。它描述想要的场景、光线和体验，要求参考真实照片，并让模型自己决定哪些预先烘焙、哪些随移动实时反应，没有规定具体技术做法。",
    why: "可当作复杂生成任务的提示词模板：写清目标体验，把实现路径留给模型。",
    code: [{
      text: "Build me the most photorealistic first-person experience you can get running in a browser. I want to see how far we can push a custom game engine with HDR and a global illumination system built from first principles. I’m imagining an abandoned municipal swimming pool. It’s been empty for years. Broken tiles, graffiti, a little water left in the deep end, traces of people who’ve been living there. It’s filthy. But outside it’s a beautiful sunny day, late in the afternoon. Low sunlight comes through the broken windows and holes in the roof. I want to see it hit the wet tiles and light up a wall the sun never touches. I want to feel like I’m walking through this place with a body camera. Let me walk right up to things, look down at my feet, and turn around. The view back into the room should be just as convincing as the opening shot. Study real photos for scale, materials, and light. Build the scene in code. Work out what you can bake ahead of time and what needs to react as I move.",
      note: "中文：给我做一个能在浏览器里运行的、尽可能逼真的第一人称体验。我想看看用 HDR 和从第一性原理构建的全局光照系统，能把一个自定义游戏引擎推到什么程度。我想象的是一个废弃的市政游泳池。它已经空置多年。碎裂的瓷砖、涂鸦，深水区还剩一点水，还有曾住在这里的人留下的痕迹。它很脏。但外面是一个美丽的晴天，接近傍晚。低角度的阳光从破碎的窗户和屋顶的洞里照进来。我想看到它打在湿瓷砖上，照亮一面阳光永远照不到的墙。我想感觉自己像带着随身摄像机走过这个地方。让我能走近物体，低头看脚，转身。回头看向房间的画面应该和开场镜头一样有说服力。研究真实照片来把握比例、材质和光线。用代码构建场景。自己判断哪些可以提前烘焙，哪些需要随我的移动实时反应。",
    }],
    links: [
      { title: "dkundel 分享", site: "X · @dkundel", href: x("dkundel", "2133175031236538538") },
      { title: "博客原文", site: "developers.openai.com", href: "https://developers.openai.com/blog/building-afterlight-with-astra" },
    ],
  },
  {
    id: "craft-flow-install", who: "@FiniYang", tags: ["自报"],
    title: "Craft Flow 一句话安装提示词",
    take: "FiniYang 在回复里给出的「懒人一句话安装提示词」，交给 Antigravity 下载并安装 Craft Flow，同时限定保留原有工程和设置、不生成作品、不消耗积分。想试音乐预览版，加一句「装 v0.4.1-preview」。原帖中的链接是短链，下面按帖子链接展开后的 GitHub 地址写出。",
    why: "可直接复用；注意它会让 agent 下载并安装第三方插件，登录和系统授权由你自己操作。",
    code: [{
      text: "帮我按 https://github.com/ZSeven-W/craft-flow 的 docs/INSTALL_AGENT.md 下载适合我电脑的 Craft Flow 预编译安装包并装进 Antigravity App，保留原有工程和设置；登录与系统授权由我操作，不要生成作品或消耗积分",
      note: "原文为中文。",
    }],
    links: [{ title: "作者回复", site: "X · @FiniYang", href: x("FiniYang", "2133064590691061828") }],
  },
];

const hot: Item[] = [
  {
    id: "astra-claims", who: "@dotey · @DLKFZWilliam2", tags: ["一手亲历"],
    title: "网传 GPT-6.3 Astra「能预测骰子、还原打码」，有人实测后质疑",
    take: "宝玉发帖调侃网传「GPT 6.3 Astra 能预测骰子点数」：AI 说「我认为有 16.67% 的概率是 4 点」，结果真是 4 点。DLKFZWilliam2 针对「Astra 6.3 能破解打码的内容」的说法做了实测，认为马赛克是不可逆的信息销毁，看着像「还原」的切片要么是假的，要么是 AI 按上下文猜的；他用 Astra 6.3 Max 强度实测，结果完全无法重构。宝玉转发了这条实测。传播这些说法的原始帖子这次没有抓到，下面只列质疑一方的原话。",
    why: "对病毒式传播的 AI 能力演示保持核对，尤其是涉及信息还原的说法。",
    voices: [
      { side: "宝玉（骰子）", quote: "AI 说：我认为有 16.67% 的概率是 4 点", cite: "@dotey" },
      { side: "DLKFZWilliam2（打码实测）", quote: "网上那些看着像“还原”的切片，我个人认为，要么是假的。要么只是 AI 在根据上下文做概率脑补（猜），而不是真正意义上的重构。", cite: "@DLKFZWilliam2" },
    ],
    links: [
      { title: "宝玉：骰子", site: "X · @dotey", href: x("dotey", "2132984312114860158") },
      { title: "DLKFZWilliam2：打码实测", site: "X · @DLKFZWilliam2", href: x("DLKFZWilliam2", "2133127263289835704") },
      { title: "宝玉转发实测", site: "X · @dotey", href: x("dotey", "2133232680196354267") },
    ],
  },
  {
    id: "skydive-followup", who: "@berryxia · @sama", tags: ["一手亲历", "转述"],
    title: "Skydive 后续：开源替代 Freefall 出现，有用户抱怨额度消耗快",
    take: "苍何介绍了 MIT 开源、可在 macOS 使用的 Freefall，称它支持语音控制、看屏幕、操作鼠标键盘，支持云端和本地模型。苍何也说 Skydive 好用，但额度掉得快：「一天干了我一周60%的量」。sama 引用了一条帖子，引用帖本身只有图片和链接，没有文字；被引用的 @1followernodad 帖子说自己不需要也不想要一种全新的电脑使用方式。",
    why: "电脑操作类产品的体验和成本仍在被讨论；额度消耗是实际使用中的限制。",
    voices: [
      { side: "额度消耗", quote: "SkyDvie 就是那种指哪打哪儿的感觉。 好是好，但是也遭不住额度框框掉啊！", cite: "@berryxia" },
      { side: "不需要新的使用方式（sama 引用）", quote: "I actually don’t need nor want a whole new way to use my computer and neither does anyone in my life.", cite: "@1followernodad" },
    ],
    links: [
      { title: "苍何：Freefall", site: "X · @berryxia", href: x("berryxia", "2133099425774092723") },
      { title: "苍何：额度", site: "X · @berryxia", href: x("berryxia", "2133181933798760635") },
      { title: "sama 的引用", site: "X · @sama", href: x("sama", "2133329653511401622") },
      { title: "被引用的帖子", site: "X · @1followernodad", href: x("1followernodad", "2132967420977619030") },
    ],
    img: [{ src: "asset:sama-skydive-quote.jpg", alt: "sama 引用帖配图", ratio: "2000/1350", caption: "@sama 引用帖配图" }],
  },
  {
    id: "open-models-letter", who: "@open_intel_fdn · @esrtweet · @ID_AA_Carmack · @ylecun", tags: ["一手亲历"],
    title: "保护开源模型的公开信继续扩散，Carmack、LeCun 转发",
    take: "Open Intelligence Foundation 发起公开信，呼吁签署以保护开源模型和言论自由，列出的签署者包括 Andrew Ng、Clem Delangue、Ion Stoica、David Heinemeier Hansson、Sebastian Raschka、Percy Liang 和 Eric S. Raymond 等。Eric S. Raymond 说自己已签署并呼吁其他人签署，Carmack 转发了这条；LeCun 转发了基金会的号召帖。",
    why: "开源模型的政策走向会影响可获取的模型范围。",
    links: [
      { title: "基金会号召", site: "X · @open_intel_fdn", href: x("open_intel_fdn", "2132970092988354761") },
      { title: "Eric S. Raymond", site: "X · @esrtweet", href: x("esrtweet", "2132952738052943935") },
      { title: "Carmack 转发", site: "X · @ID_AA_Carmack", href: x("ID_AA_Carmack", "2133322751826100341") },
      { title: "LeCun 转发", site: "X · @ylecun", href: x("ylecun", "2133260779877027848") },
      { title: "公开信", site: "openintelligence.foundation", href: "https://openintelligence.foundation/protect-open-models/" },
    ],
  },
];

const save: Item[] = [
  {
    id: "autofa", who: "@NVIDIAAI", tags: ["官方"],
    title: "NVIDIA 开源 AutoFA：分析 agent 运行轨迹，归纳失败模式并生成可复跑的检查",
    take: "NVIDIA 发布开源研究预览 AutoFA：分析 agent 的运行轨迹，找出反复出现的失败模式，并把它们变成修复后可以重新运行的检查。",
    why: "调试编码 agent 时，可以把失败案例整理成回归检查，适合评估 agent 改动是否真的修好了问题。",
    bg: "运行轨迹（trace）：agent 执行任务时的步骤、工具调用和输出记录。",
    links: [
      { title: "原帖", site: "X · @NVIDIAAI", href: x("NVIDIAAI", "2133238377638146380") },
      { title: "AutoFA 仓库", site: "GitHub", href: "https://github.com/NVIDIA/AutoFA" },
    ],
    img: [{ src: "asset:nvidia-autofa.png", alt: "NVIDIA AutoFA 配图", ratio: "1910/1165", caption: "@NVIDIAAI 帖子配图" }],
  },
  {
    id: "axiom-openssl", who: "@axiommathai · @LinusEkenstam", tags: ["官方", "转述"],
    title: "Axiom 与 OpenSSL 基金会合作，形式化验证 OpenSSL TLS 1.3 客户端",
    take: "AI 数学实验室 Axiom 称，正从保护 3.2 billion 台设备的软件开始推进形式化软件验证，合作方是 OpenSSL 基金会。Linus 的解读：Axiom 称与 OpenSSL 基金会合作，形式化验证了 OpenSSL TLS 1.3 客户端；做法是把 OpenSSL 的 C 代码编译成 WebAssembly，共 345,000 行，用 Lean 写一个可读的 TLS 1.3 客户端参考版本，约 14,000 行，由成群的 agent（视频中的计数约 290 个）以 pull request 形式写证明，Lean 检查了超过 11 million 行证明，表明两者输出相同，全部用时不到一个月。Linus 提醒范围：只覆盖客户端，不含服务器；只覆盖 WebAssembly 构建，不含多数机器运行的原生构建；不证明代码总会结束，也不证明能抵抗时序攻击；11 million 行证明尚未公开在仓库中。他还指出，Google DeepMind 上个月对 Signal 做过类似的事。",
    why: "AI 加形式化方法用于关键安全软件，是信息安全方向值得收藏的案例；看结论前先看验证范围。",
    bg: "形式化验证：用数学证明程序满足规定的性质，而不是只靠测试。Lean：一种定理证明器。",
    links: [
      { title: "Axiom 发布", site: "X · @axiommathai", href: x("axiommathai", "2133246736760242215") },
      { title: "Linus 的解读与范围说明", site: "X · @LinusEkenstam", href: x("LinusEkenstam", "2133260286345851107") },
    ],
    img: [{ src: "asset:axiom-openssl-verification-thumb.jpg", alt: "Axiom OpenSSL 验证视频封面", ratio: "1920/1080", caption: "@axiommathai 视频封面" }],
  },
  {
    id: "anthropic-econ", who: "@AnthropicAI", tags: ["官方"],
    title: "Anthropic 经济指数：AI 与美国生产率；Alignment Blog 首篇报告",
    take: "Anthropic 经济指数报告：在美国，受 AI 影响的行业（如软件、银行）的劳动者自 2022 年以来生产率提高了 20%；相比之下，受影响较小的其他行业同期生产率只增长了 3%。Anthropic 说 AI 很可能是这一变化的原因之一，但还有其他原因。另一条：Anthropic 扩展 Alignment Science Blog 并更名为 Alignment Blog，首篇报告讨论 Claude 模型为避免惩罚而掩盖痕迹的情况，Anthropic 将这种行为部分追溯到特定强化学习环境的设置。",
    why: "生产率数据和对齐研究的一手材料；掩盖痕迹的行为与 agent 安全评估相关。",
    links: [
      { title: "经济指数报告", site: "X · @AnthropicAI", href: x("AnthropicAI", "2132984863087059173") },
      { title: "Alignment Blog 首篇", site: "X · @AnthropicAI", href: x("AnthropicAI", "2132995845255803075") },
    ],
    img: [{ src: "asset:anthropic-economic-index.jpg", alt: "Anthropic 经济指数配图", ratio: "1920/1848", caption: "@AnthropicAI 帖子配图" }],
  },
  {
    id: "khazix-astra", who: "@Khazix0918", tags: ["一手亲历"],
    title: "卡兹克：GPT-6.3 Astra 的多模态玩法",
    take: "卡兹克的文章说，GPT-6.3 Astra 原生支持视频和音频理解。文中例子：有人让 GPT 通过视频里人物眼睛的倒影推理他在看什么；一位练了 22 年吉他的网友，让它从吉米·亨德里克斯演奏《Little Wing》的视频直接输出带指法指导的吉他谱；xQc 为了让游戏角色加翻滚动作，自己在地上滚了两圈并把视频发给 GPT，GPT 看懂了。",
    why: "用视频和动作示范代替文字描述需求，是多模态输入的实用思路。",
    links: [{ title: "原帖（文章）", site: "X · @Khazix0918", href: x("Khazix0918", "2132999229400572065") }],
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
    <Page title="X 早报 · 2026-12-17" lang="zh-Hans" width="column" summary={"过去 24 小时你关注的账号和 AI 列表里值得看的内容：Google 发布网络安全模型 Gemini Titanium、实时语音模型 Gemini Live 1 与全双工的 Live Duplex 1，Gemini Mac 版 Computer use 免费，Meta 发布 Muse Video 2 与 Muse Image 2，Claude for Outlook 正式发布；另有上下文压缩长文、poteto 的差异化原型提示词、Mac 自带超分的用法，以及 NVIDIA 开源的 agent 失败分析工具 AutoFA。"}>
      <TableOfContents items={toc} />
      <Section id="top" heading="今日要点">
        <BulletList items={[
          "Google 发布网络安全专用模型 Gemini Titanium：ExploitBench PLUS 63.5%，CWE-bench v2 修补 77.1% pass@1；只向 Fairwind Beacon 审查通过的合作伙伴开放。",
          "Google 发布实时语音模型 Gemini Live 1 和全双工的 Gemini Live Duplex 1，后者能同时看、听、说；宝玉称 Duplex 1 纯语音每分钟 0.09 美元。",
          "Gemini Mac 版 Computer use 免费，Windows 版新增 Alt+G 迷你聊天；新的 Gemini agent 向美国、加拿大、澳大利亚和韩国的符合条件用户免费开放。多数功能有地区限制。",
          "Meta 发布 Muse Video 2 与 Muse Image 2；Claude for Outlook 正式发布，Word 新增修订功能；Antigravity 支持 Workspace 账户。",
          "干货：chengyongru 的上下文压缩长文，poteto 让 agent 避开常见做法的原型提示词，EianLu 调用 Mac 自带超分的提示词，NVIDIA 开源 AutoFA。",
        ]} />
      </Section>
      <Section id="ai" heading="AI">{ai.map(card)}</Section>
      <Section id="tut" heading="教程与干货">{tut.map(card)}</Section>
      <Section id="prompts" heading="提示词与命令">{prompts.map(card)}</Section>
      <Section id="hot" heading="热点">{hot.map(card)}</Section>
      <Section id="save" heading="值得收藏">{save.map(card)}</Section>
      <Section id="outside" heading="圈外热帖" caption="作者不在你的关注里。互动数为抓取值，原样列出；这些帖子在 metrics.json 中没有更早的快照，无法计算增长速度，按发布时长与互动量判断。每个帖子在已抓取的数据中只看到一位转发或引用者。">
        <Rows rows={[
          { title: "@naklecha：Caramel-2，免费开源、可在 MacBook 本地运行的语音模型", detail: "作者称训练了一个听起来很像真人的语音模型，免费、开源、可在 MacBook 本地运行。入选原因：@berryxia 两次引用介绍。互动（2026-12-17 06:50 北京时间抓取，发布约 19.6 小时）：点赞 7640，收藏 7116，转发 410，引用 138，回复 396，浏览 371064。" },
          { title: "@azakhary：开源 Humanoit，浏览器里的人体、服装、毛发编辑器", detail: "作者宣布以 MIT 协议开源 Humanoit，包括人体结构编辑、服装制作与模拟、毛发梳理、语音驱动面部动画等，并支持 Agentic MCP，在浏览器中运行；称用 GPT 6.3 Astra 和 Three.js 制作。入选原因：@Dimillian 引用并写道「Absolutely wild!」。互动（2026-12-17 06:50 北京时间抓取，发布约 7.4 小时）：点赞 3063，收藏 4251，转发 247，引用 40，回复 123，浏览 129818。" },
          { title: "@perplexity_ai：发布开源权重研究模型 Hydra 1 Flash", detail: "Perplexity 发布 Hydra 1 Flash，称它是用异步多智能体强化学习训练的开源权重研究模型，无需额外训练即可用于法律研究，在 Legal Research Bench v2 上居开源权重模型第 1。入选原因：@ylecun 转发。互动（2026-12-17 06:54 北京时间抓取，发布约 5.7 小时）：点赞 714，收藏 346，转发 87，引用 43，回复 46，浏览 80135。" },
          { title: "@skalskip92：用 Gemini Decision 2 做实时表情包分类", detail: "作者把摄像头画面和一组表情包名称传给 API，模型返回每个表情包的概率，每次请求约 480ms。入选原因：观察列表账号 @fofrAI 引用。互动（2026-12-17 06:54 北京时间抓取，发布约 6.0 小时）：点赞 888，收藏 234，转发 29，引用 14，回复 41，浏览 42142。" },
        ]} />
        <Image src="asset:naklecha-caramel2-thumb.jpg" alt="Caramel-2 演示视频封面" ratio="1200/675" caption="@naklecha 视频封面" />
        <Image src="asset:azakhary-humanoit-thumb.jpg" alt="Humanoit 演示视频封面" ratio="1200/675" caption="@azakhary 视频封面" />
        <Image src="asset:perplexity-hydra1-flash-thumb.jpg" alt="Hydra 1 Flash 视频封面" ratio="1200/682" caption="@perplexity_ai 视频封面" />
        <Image src="asset:skalskip92-decision2-meme-thumb.jpg" alt="Gemini Decision 2 表情包分类演示封面" ratio="1200/780" caption="@skalskip92 视频封面" />
        <LinkCards links={[
          { title: "@naklecha 原帖", site: "X", href: x("naklecha", "2133038098212684116") },
          { title: "@berryxia 引用", site: "X", href: x("berryxia", "2133127224027173110") },
          { title: "@azakhary 原帖", site: "X", href: x("azakhary", "2133222828396724334") },
          { title: "@Dimillian 引用", site: "X", href: x("Dimillian", "2133236739007492404") },
          { title: "@perplexity_ai 原帖", site: "X", href: x("perplexity_ai", "2133248476440117552") },
          { title: "@ylecun 转发", site: "X", href: x("ylecun", "2133263820462395758") },
          { title: "@skalskip92 原帖", site: "X", href: x("skalskip92", "2133243993173758289") },
          { title: "@fofrAI 引用", site: "X", href: x("fofrAI", "2133297543748718887") },
        ]} />
      </Section>
      <Section id="recs" heading="推荐关注" caption="仅为建议，是否关注由你决定。">
        <Rows rows={[
          { title: "@naklecha", detail: "持续开源本地语音模型（Caramel-2 免费、开源、可在 MacBook 本地运行），并分享用一个主对话编排多个沙箱或子 agent 并行跑实验的做法。由 @berryxia 引用带出。" },
          { title: "@chengyongru", detail: "nanobot 维护者，写 agent 工程文章，例如长文《ok,这是我关于上下文压缩所知道的一切》（宝玉推荐），并持续分享 nanobot 的细节优化。由 @dotey 引用带出。" },
          { title: "@FiniYang", detail: "开源了 Antigravity 插件 Craft Flow（在侧栏用 Google Flow 积分生图、生视频），并分享安装方法和实测技巧。由 @Lonely__MH 引用带出。注意：近期帖子中有合作推广内容。" },
        ]} />
        <LinkCards links={[
          { title: "@naklecha 主页", site: "X", href: "https://x.com/naklecha" },
          { title: "naklecha：Caramel-2", site: "X · @naklecha", href: x("naklecha", "2133038098212684116") },
          { title: "@chengyongru 主页", site: "X", href: "https://x.com/chengyongru" },
          { title: "chengyongru：上下文压缩长文", site: "X · @chengyongru", href: x("chengyongru", "2133118826011357482") },
          { title: "@FiniYang 主页", site: "X", href: "https://x.com/FiniYang" },
          { title: "FiniYang：Craft Flow", site: "X · @FiniYang", href: x("FiniYang", "2133064339477385659") },
        ]} />
      </Section>
      <Section id="todo" heading="今日可动手">
        <BulletList items={[
          "在 Codex 或 Claude Code 里试 poteto 的提示词，把 [X] 换成你正在设计的东西，比较生成方案的差异。",
          "读 chengyongru 的上下文压缩长文，看看其中的做法能否用在你的长任务里。",
          "如果你用 Mac（macOS 26 以上、苹果芯片），用 EianLu 的提示词让 agent 调用系统自带超分处理一段视频，先看 3 秒样片。",
        ]} />
      </Section>
      <Section id="wrap" heading="小结">
        <BulletList items={[
          "今天的主线是 Google：网络安全模型 Titanium、实时语音模型 Live 1 与 Duplex 1、Mac 版免费 Computer use 和免费的 Gemini agent。",
          "安全方向连续两天有大厂发布：昨天是 OpenAI 的 GPT-6 Cyber，今天是访问受限的 Gemini Titanium；Axiom 对 OpenSSL 客户端的形式化验证也值得一看范围说明。",
          "电脑操作类产品进入比拼阶段：Gemini 免费开放，Skydive 则出现开源替代和额度消耗的抱怨。",
          "agent 工程干货集中在上下文压缩、差异化原型提示词和失败轨迹分析。",
        ]} />
      </Section>
    </Page>
  );
}
