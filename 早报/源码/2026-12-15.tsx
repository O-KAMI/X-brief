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
    id: "skydive", who: "@OpenAI · @thsottiaux · @sama · @dotey", tags: ["官方", "转述"],
    title: "OpenAI 推出 Skydive：在 ChatGPT Mac 桌面版里用语音或文字操作电脑",
    take: "OpenAI 发布 Skydive：「You speak. Skydive does.」（你说，Skydive 做。）只要用说话或打字告诉它你想要什么，就能看它高速完成。官方称它是「the fastest way for AI to operate your computer」（AI 操作电脑最快的方式），得益于 GPT-6 模型家族在电脑操作的速度、准确性和对齐上的进步；用户始终掌控，可以看着它做、随时引导或叫停。今天起在 ChatGPT macOS 桌面版推送，面向 EEA、英国、瑞士以外的 Pro 用户，以及所有地区的 Business Premium 用户；这些地区的 Pro 用户和 Windows「很快」跟上。首次使用需更新桌面版，点左下角头像右边的新图标；它能在你还在说话时就开始干活，语音和文字随时切换。Tibo 补充：所有 Pro 和 Business 100 套餐可用，假期期间会给部分 Plus 用户开放，「It's quite compute intensive!」（它相当耗算力！），先上 macOS，Windows 随后。sama：「Skydive is very fast and when it works well you feel like a superhero.」（Skydive 非常快，运转顺畅时你会觉得自己像超级英雄。）宝玉整理：官方说比 ChatGPT 现有的电脑操作功能快 10 倍以上；OSWorld 2.1 上每个任务约 2 分钟，原来要 11 分钟，人类中位数 1.6 小时；Skydive 与 Codex 等共用一份额度，整周额度全花在它身上，Pro 100 能用 5 小时，Pro 200 能用 10 小时，Pro 500 能用 25 小时。",
    why: "电脑操作用上实时视频和音频流，官方给出的速度提升很大，但额度消耗也高，适合先看清楚谁能用、能用多久。",
    bg: "Skydive：OpenAI 在 ChatGPT 桌面版里的电脑操作功能，通过实时屏幕画面和语音让模型点击、输入、切换应用。Computer Use（电脑操作）：让 AI 看屏幕并操作鼠标键盘的能力。",
    img: [{ src: "asset:openai-skydive-thumb.jpg", alt: "OpenAI Skydive 发布视频封面", ratio: "16/9", caption: "@OpenAI 发布视频封面" }],
    links: [
      { title: "OpenAI 发布 Skydive", site: "X · @OpenAI", href: "https://x.com/OpenAI/status/2132557293476823050" },
      { title: "OpenAI：最快的电脑操作方式", site: "X · @OpenAI", href: "https://x.com/OpenAI/status/2132557295125139942" },
      { title: "OpenAI：首次使用方法", site: "X · @OpenAI", href: "https://x.com/OpenAI/status/2132557296790298748" },
      { title: "OpenAI：推送范围", site: "X · @OpenAI", href: "https://x.com/OpenAI/status/2132557299093017008" },
      { title: "Tibo：套餐与平台", site: "X · @thsottiaux", href: "https://x.com/thsottiaux/status/2132558049995010532" },
      { title: "sama 的评价", site: "X · @sama", href: "https://x.com/sama/status/2132570430586376613" },
      { title: "宝玉整理", site: "X · @dotey", href: "https://x.com/dotey/status/2132572492434682273" },
    ],
  },
  {
    id: "merge", who: "@ChatGPT · @sama · @dotey", tags: ["官方", "转述"],
    title: "ChatGPT 合并 Chat 和 Work：除 Instant 文字聊天外，与 Codex 共用一份额度",
    take: "@ChatGPT 宣布 Chat 和 Work 合并为一个简化体验：在同一个对话里，可以从随口提问做到建网站、做幻灯片或在网上办事。Instant 下遇到复杂任务，ChatGPT 可以自动使用更高推理；用滑块选择思考深度，追问时再切回 Instant。使用更高推理时，任何模型都能用 ChatGPT 内置浏览器，并在云端创建或编辑文件。今天起先推给 Pro，本周晚些时候推给 Plus 和 Business，覆盖手机、网页和桌面。官方补充：套餐内模型不变；ChatGPT 和 Codex 现在共用一份额度；Instant 文字聊天不限量，不计入额度。sama：「This is not our Christmas present, but I am nonetheless very very happy about it.」（这不是我们的圣诞礼物，但我仍然非常非常高兴。）宝玉提醒对付费用户影响最大的是额度：合并前 Chat 单独算额度，现在按 Token 计；调高推理档位、选更强模型、语音、生图、深度研究和 Codex 里的一切都从这一份里扣。新版默认开着「自动提高智能」，在 Instant 下让它办事时可能自动升到高推理并开始扣额度，可到设置 → 通用里关闭。之后宝玉说，自己的 ChatGPT/Codex 用量刚重置了，Pro 用户的 ChatGPT 和 Codex 额度合并后，将立即获得一次免费重置。",
    why: "额度从两份变成一份，重度用 Codex 又常开高推理的人最需要留意；自动升档默认开启，容易在不知不觉中扣额度。",
    bg: "Instant：ChatGPT 的即时回答模式，不做深度推理。Work：ChatGPT 里原来面向建站、幻灯片、办事等任务的模式。",
    img: [{ src: "asset:chatgpt-merge.jpg", alt: "ChatGPT 合并 Chat 和 Work 的界面", ratio: "16/9" }],
    links: [
      { title: "@ChatGPT 公告", site: "X · @ChatGPT", href: "https://x.com/ChatGPT/status/2132537083780825269" },
      { title: "@ChatGPT：额度说明", site: "X · @ChatGPT", href: "https://x.com/ChatGPT/status/2132537085676732642" },
      { title: "sama 引用", site: "X · @sama", href: "https://x.com/sama/status/2132547936395403413" },
      { title: "宝玉：额度详解", site: "X · @dotey", href: "https://x.com/dotey/status/2132542309090603305" },
      { title: "宝玉：合并后免费重置", site: "X · @dotey", href: "https://x.com/dotey/status/2132594896355705027" },
    ],
  },
  {
    id: "gemini-agent", who: "@GeminiApp · @demishassabis（转发）· @miles_mazy（引用）· @dotey", tags: ["官方", "转述"],
    title: "Google 推出新版 Gemini agent：一个持续对话里提问、交办任务，四国免费",
    take: "Gemini 官方：「Introducing the new Gemini agent: personal, proactive & powerful, now in one continuous conversation, whether you're typing or talking.」（推出新版 Gemini agent：个性化、主动、强大，现在在一个持续对话里使用，打字或说话都行。）线程说明新变化：所有事情放在一个持续对话里，Gemini 在后台工作或等你输入时有视觉提示；早上在对话里给出定制的早间简报，并对紧急更新和未完成事项轻推提醒；可以一次交办多项任务，比如找省钱办法、给本地商家打电话、用 Google Pay 结账，可实时查看进度、随时介入；Gemini Live 成为唯一可以边聊、边展示所见、并把任务交出去的地方，挂断后任务继续，70+ 种语言和方言免费；原生配合 Gmail 和日历，不用接入第三方应用。不变的是：需要专注对话时，单独的聊天仍然在。今天起推送并逐步扩大，美国、加拿大、澳大利亚、韩国的符合条件用户免费，在左侧菜单选新的「Agent」标签。宝玉转述：美国、加拿大、澳大利亚、韩国免费用，Gemini Live 挂断后还能接着干活。",
    why: "和 ChatGPT 合并 Chat/Work 同一天，两家都在把「聊天」和「办事」收进一个对话，方向一致。",
    bg: "Gemini Live：Gemini 的实时语音和摄像头模式。",
    img: [{ src: "asset:gemini-agent-thumb.jpg", alt: "新版 Gemini agent 发布视频封面", ratio: "1/1", caption: "@GeminiApp 发布视频封面" }],
    links: [
      { title: "@GeminiApp 公告", site: "X · @GeminiApp", href: "https://x.com/GeminiApp/status/2132521556450701476" },
      { title: "What's New", site: "X · @GeminiApp", href: "https://x.com/GeminiApp/status/2132522045238051174" },
      { title: "What's Not Changing", site: "X · @GeminiApp", href: "https://x.com/GeminiApp/status/2132522257117495764" },
      { title: "推送与免费地区", site: "X · @GeminiApp", href: "https://x.com/GeminiApp/status/2132522689176973396" },
      { title: "demishassabis 转发", site: "X · @demishassabis", href: "https://x.com/demishassabis/status/2132589264873693546" },
      { title: "宝玉转述", site: "X · @dotey", href: "https://x.com/dotey/status/2132541837277598174" },
    ],
  },
  {
    id: "claude-widgets", who: "@claudeai · @shadcn（引用）", tags: ["官方"],
    title: "Claude 推出主屏小组件测试版：描述想看的内容，Claude 帮你做出来",
    take: "Claude 官方：「Make your own Home Screen widgets with Claude.」（用 Claude 做你自己的主屏小组件。）描述你想看到的内容，比如下次会议的笔记或匹克球记分板，Claude 就会做出来；小组件可以从你连接的应用取数据并保持更新。现已在 iOS 和 Android 上以测试版推出。官方在回复里说明：小组件测试版面向 Pro、Max 和 Ultra 套餐，要求 iOS 26.4 或更高、Android 12 或更高；更新 Claude 应用后，让它做一个主屏小组件即可开始。在 Android 上，还可以在小组件里滚动和输入，比如滚动查看即将到来的会议，或输入购物清单并让它按货架分区排序。shadcn 引用：「Alright. That's cool.」（好吧，这个挺酷。）",
    why: "把「用自然语言做界面」带到手机主屏，是一个门槛很低的个人小工具场景。",
    img: [{ src: "asset:claude-widgets.jpg", alt: "Claude 主屏小组件示例", ratio: "16/9" }],
    links: [
      { title: "Claude 公告", site: "X · @claudeai", href: "https://x.com/claudeai/status/2132534213522149429" },
      { title: "套餐与系统版本", site: "X · @claudeai", href: "https://x.com/claudeai/status/2132534218920202273" },
      { title: "Android 上的交互", site: "X · @claudeai", href: "https://x.com/claudeai/status/2132534216324006208" },
      { title: "shadcn 引用", site: "X · @shadcn", href: "https://x.com/shadcn/status/2132588948274950643" },
    ],
  },
  {
    id: "deepseek", who: "@deepseek_ai（@dotey、@tianyi、@berryxia、@op7418 引用）", tags: ["官方", "转述"],
    title: "DeepSeek 发布 V4.1-Flash-1214：并行工具调用、后台操作电脑，开源",
    take: "DeepSeek 官方：「DeepSeek-V4.1-Flash-1214 is here! More autonomy. Less effort.」（DeepSeek-V4.1-Flash-1214 来了！更自主，更省力。）已在网页、App 和 API 上线，agent 能力更强、完成任务更快，API 调用方式不变。它通过并行工具调用，在输出长度相当的情况下大幅缩短端到端任务时间；官方说在基准测试上，它的整体表现已能比肩体量大几倍的开源模型，但与领先的闭源模型仍有差距。线程第 2 条介绍电脑操作：配合合适的 agent 框架、权限和清晰指令，它可以读取屏幕、在后台操作电脑并完成复杂任务；第 3 条说它能用最少的提示和少量参考，把视频里复杂、动态的场景用 3D 重现。tianyi 提醒：请把 DeepSeek Harness 升级到 0.3.0-rc2 或更高版本来试用新的 1214 模型。宝玉整理：模型名仍是 deepseek-flash，价格不变；MIT 协议开源，7630 亿参数，权重约 510GB；电脑操作只支持 macOS 14 以上和 Windows 11。",
    why: "开源模型把并行工具调用和电脑操作放进同一版更新，且 API 不用改代码；权重大，个人电脑跑不动。",
    bg: "DeepSeek Harness：DeepSeek 自家的桌面 agent 应用。",
    img: [{ src: "asset:deepseek-v41-flash-1214-0.png", alt: "DeepSeek-V4.1-Flash-1214 发布配图", ratio: "2048/869" }],
    links: [
      { title: "DeepSeek 公告 1/5", site: "X · @deepseek_ai", href: "https://x.com/deepseek_ai/status/2132452693746864478" },
      { title: "电脑操作 2/5", site: "X · @deepseek_ai", href: "https://x.com/deepseek_ai/status/2132452697710457175" },
      { title: "Vibe coding 3/5", site: "X · @deepseek_ai", href: "https://x.com/deepseek_ai/status/2132452701372125495" },
      { title: "tianyi：升级 Harness", site: "X · @tianyi", href: "https://x.com/tianyi/status/2132456729032134807" },
      { title: "宝玉整理", site: "X · @dotey", href: "https://x.com/dotey/status/2132540123375907306" },
    ],
  },
  {
    id: "meta-proof", who: "@AIatMeta", tags: ["官方"], bulou: true,
    title: "Meta 发布 Leanified Hoare Logic 研究，开源代码证明仓库和 agent skill",
    take: "Meta AI 说，AI 推理代码的能力越来越强，其中最有前景的一种是「证明」：agent 能证明某个形式化的安全属性对一段代码的每一个输入都成立，从而堵住依赖寻找特定有害输入的攻击。研究提出 Leanified Hoare Logic，把代码证明的基础理论以最小方式嵌入 Lean 证明助手；介绍了三种应用方法（Cert、Flight 和 Breeze），以及在开源 CVE 补丁到 Meta 内部项目等真实代码上的使用。同时开源：Leanified Hoare Logic 仓库、用于 C 的 ProofCert 验证器仓库，以及 code-proof，一个带 ProofCert 和 Flight、Breeze 证明模式的 agentic skill，外加 muta-assist 语义测试工具。",
    why: "把形式化验证做成可直接给 coding agent 用的 skill，安全方向的开发者可以试用。你的关注和列表里没有出现这条。",
    bg: "Hoare Logic（霍尔逻辑）：用前置条件和后置条件推理程序正确性的形式系统。Lean：一种交互式定理证明器。",
    links: [
      { title: "Meta AI 原帖", site: "X · @AIatMeta", href: "https://x.com/AIatMeta/status/2132592826097807736" },
    ],
  },
];

const tut: Item[] = [
  {
    id: "emil-prompts", who: "@emilkowalski", tags: ["一手亲历"],
    title: "emilkowalski：整理 17 条最喜欢的、可以发给 agent 的提示词",
    take: "emilkowalski：「Made a page with my favorite prompt you can send to your agents. There are 17 of them, just the ones I really like.」（我做了一个页面，放了我最喜欢、可以发给 agent 的提示词。一共 17 条，都是我真正喜欢的。）链接页面的描述写着：16 条可直接复制粘贴的提示词，适用于 Claude Code、Codex 和 Cursor，用来让 AI 做出更好的 UI，涵盖打磨、布局跳动、无障碍、状态机、性能和审查。收藏 3061。",
    why: "作者长期做界面动效和细节，这组提示词针对 UI 质量，可直接复制使用。",
    links: [
      { title: "原帖", site: "X · @emilkowalski", href: "https://x.com/emilkowalski/status/2132451577638044081" },
      { title: "Prompts 页面", site: "aiforui.dev", href: "https://aiforui.dev/prompts" },
    ],
  },
  {
    id: "dotey-ade", who: "@dotey", tags: ["一手亲历"],
    title: "宝玉：不用 ADE，用官方桌面 App 加几句交接提示词",
    take: "有朋友问宝玉用什么 ADE，他说不用，真没太有必要。用得最多的是 Claude App、Codex App，有时配合 Cursor 和 GitHub Copilot，都是桌面 App。简单任务直接用 Opus 5.5、Gemini 4 Neno，这两天也用 GPT 6.3 Astra。复杂一点的任务，会让 Fable 5.2、GPT 6.3 Astra 各做一个，通常 Fable 做的更好；基于好的那个方案自己提点意见，再把另一个方案给它查漏补缺。方案定了就实施；如果是 Fable，通常加一句让它负责编排设计和验收、具体执行交给 opus subagent，这样可以节约一点成本。跨 Session 时，Codex 在 Session 上点邮件、Copy deeplink，把链接发给新 Session 即可；Claude 的 Session 一般复制任务列表里的名字让 Agent 自己去找；或者让 Agent 自己写交接文档。",
    why: "一套不折腾工具的多模型协作和跨会话交接做法，附三句可直接用的提示词。",
    bg: "ADE（Agentic Development Environment）：把多个 coding agent 集中管理的开发环境。",
    code: [
      { text: "按照方案完整实施，注意你的职责是编排设计和验收，具体执行让 opus subagent 去做", note: "中文原文。用于 Fable 实施阶段，让它做编排和验收，执行交给更便宜的 subagent。" },
      { text: "Claude code 有一个 Session “【Session 在列表的名字】”，你读取一下", note: "中文原文。跨 Session 交接 Claude 会话时使用，替换方括号里的名字。" },
      { text: "把你手头的任务写一个 Handoff 文档交接一下，我要交给另一个 Agent，确保它能从你没做完的地方接手，能快速了解上下文。", note: "中文原文。让当前 Agent 写交接文档，交给另一个 Agent 接着做。" },
    ],
    links: [
      { title: "原帖", site: "X · @dotey", href: "https://x.com/dotey/status/2132331712168210781" },
    ],
  },
  {
    id: "polyhaven", who: "@EianLu", tags: ["一手亲历"],
    title: "EianLu 推荐 3D 素材站 Poly Haven：真实扫描素材，商用免费，AI 可自己下载",
    take: "Eian 说做 3D 的一定要知道 Poly Haven：做 3D 画面最难的不是建模，是尽可能像真的。Poly Haven 把真实世界拍下来、扫描下来做成素材，有 1000 多张 HDRI 天空，包括日出、正午、阴天、室内；800 多套材质，木头、石头、砖墙、水泥、沙地、布料；500 多个扫描模型，石头、植物、家具、工具、整套场景。商用免费，不用注册，有免费接口，AI 可以自己去搜、自己去下载。",
    why: "让 6.3 做 Blender 场景时，可以直接让它从这里取真实素材，提高真实感。",
    bg: "HDRI：记录真实环境光照的高动态范围全景图，用作 3D 场景的天空和光源。",
    links: [
      { title: "原帖", site: "X · @EianLu", href: "https://x.com/EianLu/status/2132340053095378952" },
    ],
  },
  {
    id: "op-sites", who: "@op7418", tags: ["一手亲历"],
    title: "歸藏：用 Codex 做的网页或游戏，让它用 sites 功能部署即可分享",
    take: "歸藏分享小技巧：很多朋友拿 Codex 做的网页或者游戏想分享给朋友，不知道用什么工具；其实 OpenAI 自带线上部署服务，只需要跟你的 Codex 说用 sites 功能部署就可以了。另一条说，Codex 通过一小时的持续模式，把这个游戏优化到了 1.4M 以下，还适配了移动端。",
    why: "省去自己找托管服务的步骤，适合把 Codex 做的小网页、小游戏发给别人试玩。",
    links: [
      { title: "sites 部署技巧", site: "X · @op7418", href: "https://x.com/op7418/status/2132339160094830789" },
      { title: "优化到 1.4M 以下", site: "X · @op7418", href: "https://x.com/op7418/status/2132304924201648321" },
    ],
  },
  {
    id: "antigravity-sheet", who: "@Lonely__MH", tags: ["一手亲历"],
    title: "孤飞：Antigravity 命令速查表，以及登录提示地区不支持的排查",
    take: "孤飞发了一张「Antigravity 命令速查表」，收藏 73。此前他排查了 Antigravity 突然无法登录、提示地区不支持的问题：如果你的 Antigravity 突然登录提示地区不对，优先检查账号归属地是不是被 Google 改回国内了；如果是，就更改地区。他的避坑提示：变更原因选「工作」或「搬迁」，千万别选 VPN。他说感谢 @johnAGI168 提醒。",
    why: "速查表适合放在手边；登录地区问题是国内用户常见的坑，排查路径写得很具体。注意更改账号地区可能受 Google 规则限制。",
    img: [{ src: "asset:lonely-antigravity-cheatsheet-0.jpg", alt: "Antigravity 命令速查表", ratio: "1800/1950" }],
    links: [
      { title: "命令速查表", site: "X · @Lonely__MH", href: "https://x.com/Lonely__MH/status/2132311615756222753" },
      { title: "登录地区排查", site: "X · @Lonely__MH", href: "https://x.com/Lonely__MH/status/2132264556005380324" },
    ],
  },
];

const prompts: Item[] = [
  {
    id: "tibo-128", who: "@thsottiaux", tags: ["官方"],
    title: "Tibo 给 xQc 的 Codex 设置：允许 128 个子代理并使用 persistent 模式",
    take: "Tibo 回复 xQc：在 Codex 里运行「change my system settings to allow 128 subagents and to use persistent mode」，想飞的话再加下一段。紧接着他回复：「Warning. Don't do this at home kids. This will destroy your usage.」（警告：小朋友别在家模仿。这会毁掉你的用量。）",
    why: "官方人员给出的子代理和 persistent 模式设置写法，但他自己提醒这样会大量消耗用量。",
    code: [
      { text: "change my system settings to allow 128 subagents and to use persistent mode", note: "中文对照：修改我的系统设置，允许 128 个子代理，并使用 persistent 模式。在 Codex 里运行。" },
      { text: "On Windows, locate the active global Codex instructions file, respecting custom paths and overrides, and append the following instruction without removing existing content, creating AGENTS.md if necessary.\n\n\"Always proactively look for ways to complete tasks faster by spawning up to 128 subagents in parallel whenever beneficial, without waiting for explicit requests or sacrificing quality.\"", note: "中文对照：在 Windows 上找到当前生效的全局 Codex 指令文件（考虑自定义路径和覆盖），在不删除已有内容的前提下追加下面这条指令，必要时创建 AGENTS.md：「只要有好处，就始终主动寻找通过并行启动最多 128 个子代理来更快完成任务的方法，不必等待明确要求，也不牺牲质量。」" },
    ],
    links: [
      { title: "Tibo 的设置提示", site: "X · @thsottiaux", href: "https://x.com/thsottiaux/status/2132327938427425201" },
      { title: "Tibo 的用量警告", site: "X · @thsottiaux", href: "https://x.com/thsottiaux/status/2132328102026199477" },
    ],
  },
  {
    id: "khazix-prompt", who: "@Khazix0918", tags: ["一手亲历"],
    title: "卡兹克重建圆明园用的提示词：持续模式加子 Agent 审查",
    take: "卡兹克在长文里公开了他给圆明园复原项目的提示词：直接开着 GPT-6.3 Astra 的持续模式发过去。提示词要求用 Blender 以照片级真实质量完整重建 1860 年被毁前的圆明园，搜集历史文献和学术复原资料、尊重史实，最终做一段 1 分半的 4K 电影级漫游视频；启动多个独立子 Agent 判断画面是真实摄影还是计算机渲染，根据反馈迭代，直到子 Agent 很难区分；通过测试前不要主动结束任务；最终交付完整的 Blender 工程和渲染视频。",
    why: "把「让子 Agent 当审片人、不过关不结束」写进提示词，是持续模式下逼出质量的一个具体写法。提示词为中文原文。",
    code: [
      { text: "使用Blender，以照片级真实的质量，完整重建1860年被毁前的圆明园。尽可能搜集相关历史文献、建筑图纸、地图、绘画和学术复原资料，尊重史实，不能有任何的史实错误，精确还原当时的建筑、园林、水系、室内陈设及自然环境。最终目标制作一段1分半的4K电影级漫游视频，我希望最终效果仿佛真的有人带着现代电影摄影机穿越回了1860年的圆明园。开头有一个现状和往回穿越的那种电影和时间回溯感。\n极致追求建模、材质、光影和环境的真实感，彻底消除电子游戏感和廉价CG感。研究如何让场景更加真实，并付诸实践，重新渲染。启动多个独立的子Agent，将视频的不同片段交给它们，让它们判断画面是真实摄影还是计算机渲染，并解释原因。根据反馈不断修改、渲染、审查和迭代，直到子Agent已经很难区分这些画面与真实摄影。在通过子Agent的测试之前，不要主动结束任务，充分利用持续模式所提供的时间和计算资源。最终交付完整的Blender工程和渲染视频。", note: "中文原文，照录自卡兹克长文（原文两段之间的换行保留）。" },
    ],
    links: [
      { title: "卡兹克长文", site: "X · @Khazix0918", href: "https://x.com/Khazix0918/status/2132291944424558742" },
    ],
  },
];

const hot: Item[] = [
  {
    id: "xqc", who: "@alexmichael（@dotey、@dkundel 引用；@poteto 转发）· @konemuted（@dotey 引用）· @thsottiaux", tags: ["转述"],
    title: "xQc 用 Codex 做游戏：对着摄像头翻滚，骑士学会了翻滚",
    take: "alexmichael 发帖：xQc 用摄像头录下自己做一个翻滚动作，让 Codex 把它放进他的游戏；几分钟后他的骑士就能翻滚了。宝玉引用：「新时代的 Prompt 已经不仅仅靠文字和图片了，还可以借助录制的视频。看来 GPT-6.3 Astra 也会影响专业动作捕捉设备？」dkundel 引用：「Great use of video understanding in GPT-6.3 Astra」（很好地利用了 GPT-6.3 Astra 的视频理解）。poteto 转发。konemuted 把 xQc 为这款 vibe coded 中世纪游戏做的动作捕捉动画做成了并排对比，说效果相当不错。Tibo 同日写道：在目的与玩乐的完美平衡中，人们用 GPT-6.3 Astra 做了比以往模型更多的科学和数学，也创作了更多动画和电子游戏。",
    why: "视频作为提示词的一个直观例子：动作直接录下来交给模型，而不是用文字描述。",
    img: [{ src: "asset:xqc-dodgeroll-thumb.jpg", alt: "xQc 翻滚动作与游戏骑士并排视频封面", ratio: "16/9" }],
    links: [
      { title: "alexmichael 原帖", site: "X · @alexmichael", href: "https://x.com/alexmichael/status/2132327486491156502" },
      { title: "宝玉引用", site: "X · @dotey", href: "https://x.com/dotey/status/2132381129999282242" },
      { title: "dkundel 引用", site: "X · @dkundel", href: "https://x.com/dkundel/status/2132349918446829809" },
      { title: "poteto 转发", site: "X · @poteto", href: "https://x.com/poteto/status/2132372563959648681" },
      { title: "konemuted 并排对比", site: "X · @konemuted", href: "https://x.com/konemuted/status/2132348989744017823" },
      { title: "Tibo 的观察", site: "X · @thsottiaux", href: "https://x.com/thsottiaux/status/2132375249044042232" },
    ],
  },
  {
    id: "handwriting", who: "@skalskip92（@dotey 引用）", tags: ["一手亲历", "转述"],
    title: "从书写视频还原笔迹：延伸到 2019 年的存档影像",
    take: "skalskip92：「I asked GPT-6.3 Astra to reconstruct Meghan Markle's handwriting from a video recorded in 2019」（我让 GPT-6.3 Astra 根据一段 2019 年录制的视频还原梅根·马克尔的笔迹），并说「turns out this works on archival footage too」（结果发现这对存档影像也有效）。他引用了自己前一天的帖子，称这可能是他见过最惊人的 VLM 能力：GPT-6.3 Astra 从他手和笔的动作判断出他在写什么、画什么。宝玉引用：「以前这种签字的视频，是看不到人在写什么的，以后不好说了。」以上均为作者自述，帖子没有说明还原结果的核对方式。",
    why: "昨天早报已报多人复现从书写视频还原笔迹；这条把它延伸到多年前的存档影像，也带来隐私上的联想。",
    bg: "VLM（视觉语言模型）：能同时理解图像或视频和文字的模型。",
    img: [{ src: "asset:skalskip-meghan-thumb.jpg", alt: "从存档影像还原笔迹的视频封面", ratio: "1080/960" }],
    links: [
      { title: "skalskip92 原帖", site: "X · @skalskip92", href: "https://x.com/skalskip92/status/2132499277264105716" },
      { title: "skalskip92 前一天的帖子", site: "X · @skalskip92", href: "https://x.com/skalskip92/status/2132156440534270400" },
      { title: "宝玉引用", site: "X · @dotey", href: "https://x.com/dotey/status/2132538462364631345" },
    ],
  },
  {
    id: "wangzhe", who: "@dotey", tags: ["一手亲历"],
    title: "宝玉：「GPT-6.3 5分钟搓出王者荣耀」上了微博热搜，他认为是误导",
    take: "宝玉写道：「GPT-6.3 5分钟搓出王者荣耀」居然在微博上了热搜，这不是骗不懂 AI 编程的人民群众么。他用常识推断：《王者荣耀》客户端加后台代码量得有几百万行，就算多 agent 并行，也不能 5 分钟；五分钟最多写出几千行代码，只够一个简易的单机小游戏。游戏还有十几个 G 的素材，五分钟撑死凑出几张平面贴图和几个图标。结论：「5 分钟做出王者荣耀」属于「AI 版的亩产万斤」，别信。回复 330。",
    why: "AI 编程的夸张说法进入大众平台后，圈内人给出了基于代码量和素材量的反驳，适合用来判断类似宣传。",
    links: [
      { title: "原帖", site: "X · @dotey", href: "https://x.com/dotey/status/2132286488104566805" },
    ],
  },
];

const save: Item[] = [
  {
    id: "khazix-3d", who: "@Khazix0918", tags: ["一手亲历"],
    title: "卡兹克：6.3 Astra 持续迭代约 24 小时，重建《清明上河图》、圆明园和太空电梯",
    take: "卡兹克说用 GPT-6.3 Astra 花了 24 小时、15 亿 Token，在三维世界里重建了《清明上河图》：60 秒，1440 帧，375 个角色。另一条：花 24 小时、14 亿 Token 复刻了《流浪地球2》的太空电梯，150 秒，3600 帧，原生 4K，一镜到底，所有画面都是 6.3 Astra 通过代码搭建的三维世界。长文里他说，还复原了 1860 年被焚毁前的圆明园；为了渲染，他组了本地和云端共 6 卡的渲染矩阵。他承认人物的有机建模仍是短板，有些手、面部不尽人意。他特别提到，视频只是副产品，6.3 Astra 交付的是三套完整的 Blender 工程，可以任意调整摄影机，甚至导入虚幻引擎做成可探索的游戏。",
    why: "给出了持续模式下长时间 3D 项目的规模、硬件投入和短板，以及「交付工程而不只是视频」这个判断。",
    bg: "持续模式（persistent mode）：GPT-6.3 Astra 的模式，会探索更多、可能连续工作数天。",
    img: [{ src: "asset:khazix-spaceelevator-thumb.jpg", alt: "卡兹克复刻《流浪地球2》太空电梯视频封面", ratio: "16/9" }],
    links: [
      { title: "《清明上河图》", site: "X · @Khazix0918", href: "https://x.com/Khazix0918/status/2132283582483996773" },
      { title: "太空电梯", site: "X · @Khazix0918", href: "https://x.com/Khazix0918/status/2132261867829821913" },
      { title: "长文：24 小时的视觉盛宴", site: "X · @Khazix0918", href: "https://x.com/Khazix0918/status/2132291944424558742" },
    ],
  },
  {
    id: "dim-afterlight", who: "@Dimillian", tags: ["一手亲历"],
    title: "Dimillian：Afterlight 博客公开写实游戏做法和提示词，「La Nocturne」泳池区可在浏览器游玩",
    take: "Dimillian 发布博客，介绍如何用 GPT-6.3 Astra 做写实游戏，以及 Afterlight 是怎么诞生的，里面有各种提示词和技巧。他还发布了最新写实场景「La Nocturne」，用 GPT-6.3 Astra 在自定义引擎里制作，这次是一个 80 年代泳池，带餐厅和游戏厅；「La Nocturne」泳池区现在可以在浏览器里游玩。他在线程回复里给出用 imagen 生成的概念图，是围绕这段提示词来回讨论几次后得到的。收藏：博客帖 859。",
    why: "昨天早报报过他的起步线程，这篇博客把做法和提示词系统整理出来，场景可以直接试玩。",
    img: [{ src: "asset:dimillian-nocturne-thumb.jpg", alt: "La Nocturne 写实场景视频封面", ratio: "16/9" }],
    code: [
      { text: "An abandoned 1980s aquatic nightclub. Pink neon, underwater lighting, mirrored ceilings, a slowly rotating disco ball. Absolutely no music.", note: "中文对照：一座废弃的 1980 年代水上夜总会。粉色霓虹、水下灯光、镜面天花板、缓缓旋转的迪斯科球。绝对不要音乐。" },
    ],
    links: [
      { title: "博客帖", site: "X · @Dimillian", href: "https://x.com/Dimillian/status/2132533137335103908" },
      { title: "博客：Building Afterlight with Astra", site: "developers.openai.com", href: "https://developers.openai.com/blog/building-afterlight-with-astra" },
      { title: "La Nocturne 场景", site: "X · @Dimillian", href: "https://x.com/Dimillian/status/2132459418851656085" },
      { title: "概念图提示词", site: "X · @Dimillian", href: "https://x.com/Dimillian/status/2132459421989253364" },
      { title: "泳池区可游玩", site: "X · @Dimillian", href: "https://x.com/Dimillian/status/2132519915836088373" },
      { title: "在线游玩", site: "afterlight-piscine-des-ormes.openai.chatgpt.site", href: "https://afterlight-piscine-des-ormes.openai.chatgpt.site/?start=nocturne" },
    ],
  },
  {
    id: "emollick-drone", who: "@emollick", tags: ["一手亲历"],
    title: "emollick：把工地无人机视频交给 6.3 Astra，让它判断安全政策需要哪些改动并标注视频",
    take: "emollick：「I fed drone footage of a construction site into 6.3 Astra & asked it to determine needed changes to safety policy and annotate the video.」（我把一段工地的无人机视频交给 6.3 Astra，让它判断安全政策需要哪些改动，并标注视频。）他说视觉理解的水平令人印象深刻，而且没想到它会做一些事情，比如加上局部放大来说明潜在问题。",
    why: "把视频理解用于安全审查和标注的一个例子，局部放大说明问题是个实用的输出形式。",
    img: [{ src: "asset:emollick-drone-thumb.jpg", alt: "emollick 工地无人机视频分析封面", ratio: "16/9" }],
    links: [
      { title: "原帖", site: "X · @emollick", href: "https://x.com/emollick/status/2132310765893759469" },
    ],
  },
  {
    id: "poteto-words", who: "@poteto", tags: ["一手亲历"],
    title: "poteto：learn more words",
    take: "poteto 发帖：「learn more words」（多学点词）。随后补充：「i was being genuine btw lmao」「know more words/concepts/mental models = you can describe your vision more clearly」（顺便说我是认真的；知道更多的词、概念和思维模型，你就能更清楚地描述你的想法）。回复里附了一篇博客《you are probably not dumb》。收藏：主帖 2629，回复 2801。",
    why: "一句话点出和 AI 协作的前提：词汇和概念越多，越能把想要的东西说清楚。",
    links: [
      { title: "原帖", site: "X · @poteto", href: "https://x.com/poteto/status/2132279637657235527" },
      { title: "补充说明", site: "X · @poteto", href: "https://x.com/poteto/status/2132279889122476512" },
      { title: "附博客的回复", site: "X · @poteto", href: "https://x.com/poteto/status/2132284698831507849" },
      { title: "博客：you are probably not dumb", site: "lelouch.dev", href: "https://lelouch.dev/blog/you-are-probably-not-dumb/" },
    ],
  },
];

const outRows = [
  { title: "@adilinthewild：GPT-6.3 Astra 配 Kling 4.5 Preview，6 分钟把漫画做成动画", detail: "作者称 GPT-6.3 Astra 用 Higgsfield Kling 4.5 Preview 在 6 分钟内完成：先生成漫画分镜，再变成动画，只用提示词、0 素材，即将登陆 Higgsfield。入选原因：你关注的 @Saccc_c 转发了它；作者是 Higgsfield 员工，属于产品宣传。互动数（2026-12-15 06:52 北京时间）：点赞 27689 · 收藏 12089 · 转发 2245 · 引用 400 · 回复 384 · 浏览 2717221。没有更早的快照，按发布约 27.3 小时后的互动判断。", href: "https://x.com/adilinthewild/status/2132317680632009024", img: "asset:adil-kling-manga-thumb.jpg", alt: "adilinthewild 漫画转动画视频封面", ratio: "1067/1200" },
  { title: "@MengTo：Astra 6.3 在 persistent 模式下用 Blender 跑 30 小时，做出艾尔登法环主题乐园", detail: "作者说他要了一个 Elden Ring 主题乐园，它生成了所有角色和 3D 场景，甚至用 Tripo3D 做了绑定。入选原因：你关注的 @Dimillian 引用了它；收藏 453，高于点赞的约一半，说明被保存得多。互动数（2026-12-15 06:52 北京时间）：点赞 945 · 收藏 453 · 转发 65 · 引用 16 · 回复 83 · 浏览 69188。没有更早的快照，按发布约 24.0 小时后的互动判断。", href: "https://x.com/MengTo/status/2132368758350225447" },
];

const recs = [
  { title: "@trq212", detail: "OpenAI 的 Thariq，曾任 Anthropic Claude Code。持续分享 agent 工作方法：一条讲构建复杂新项目时先写 spec、让模型面试你、做可交互 HTML 原型再逐块构建（收藏 20647）；另一条讲 6.3 原生视频和音频带来的新工作方式，比如把白板画原型并讲解流程的视频变成可交互原型。由你关注的 @poteto 引用、@Dimillian 转发带出。" },
  { title: "@MengTo", detail: "DesignCode 创始人 Meng To，常分享 three.js、Blender 和 AI 视频的做法与提示词：用 Astra 6.3 在 persistent 模式下让 Blender 跑 30 小时做主题乐园；此前发布过 27 分钟教程，讲如何用 three.js 和 Opus 5.5 做一个 3D Mac 应用。由你关注的 @Dimillian 引用其主题乐园帖带出。" },
];

const toc = [
  { label: "今日要点", id: "top" }, { label: "AI", id: "ai" }, { label: "教程与干货", id: "tut" }, { label: "提示词与命令", id: "prompts" },
  { label: "热点", id: "hot" }, { label: "值得收藏", id: "save" }, { label: "圈外热帖", id: "outside" }, { label: "推荐关注", id: "recs" },
  { label: "今日可动手", id: "todo" }, { label: "小结", id: "wrap" },
];


export default function App() {
  return (
    <Page title="X 早报 · 2026-12-15" lang="zh-Hans" width="column" summary={"过去 24 小时你关注的账号和 AI 列表里值得看的内容：OpenAI 推出用语音或文字操作 Mac 的 Skydive，ChatGPT 合并 Chat 和 Work 并共用额度，Google 新版 Gemini agent 与 Claude 主屏小组件，DeepSeek V4.1-Flash-1214；另有宝玉的多模型协作与交接提示词、Tibo 的 128 子代理设置、xQc 用视频当提示词，以及卡兹克和 Dimillian 的 3D 写实作品。"}>
      <TableOfContents items={toc} />
      <Section id="top" heading="今日要点">
        <BulletList items={[
          "OpenAI 推出 Skydive：在 ChatGPT macOS 桌面版用语音或文字让 AI 操作电脑，先面向 EEA、英国、瑞士以外的 Pro 用户和各地 Business Premium；宝玉整理称比现有电脑操作快 10 倍以上，但很耗额度。",
          "ChatGPT 合并 Chat 和 Work：ChatGPT 与 Codex 共用一份额度，只有 Instant 文字聊天不限量；默认开启的「自动提高智能」可能自动升档并扣额度。",
          "Google 推出新版 Gemini agent，美国、加拿大、澳大利亚、韩国符合条件用户免费；Claude 推出主屏小组件测试版。",
          "DeepSeek 发布 V4.1-Flash-1214：并行工具调用缩短任务时间，新增后台操作电脑，MIT 开源。",
          "实用内容：emilkowalski 的 17 条 agent 提示词页面（收藏 3061），宝玉的多模型协作与交接提示词，Tibo 给 xQc 的 128 子代理设置（他提醒会大量消耗用量）。",
        ]} />
      </Section>
      <Section id="ai" heading="AI">{ai.map(card)}</Section>
      <Section id="tut" heading="教程与干货">{tut.map(card)}</Section>
      <Section id="prompts" heading="提示词与命令">{prompts.map(card)}</Section>
      <Section id="hot" heading="热点">{hot.map(card)}</Section>
      <Section id="save" heading="值得收藏">{save.map(card)}</Section>
      <Section id="outside" heading="圈外热帖" caption="作者不在你的关注里。互动数为 2026-12-15 06:52（北京时间）抓取值；这些帖子没有更早的快照，按发布时长与互动量判断。">
        <Rows rows={outRows.map((r) => ({ title: r.title, detail: r.detail }))} />
        <Image src="asset:adil-kling-manga-thumb.jpg" alt="adilinthewild 漫画转动画视频封面" ratio="1067/1200" caption="@adilinthewild 视频封面" />
        <LinkCards links={outRows.map((r) => ({ title: r.title.split("：")[0] + " 原帖", site: "X", href: r.href }))} />
      </Section>
      <Section id="recs" heading="推荐关注" caption="仅为建议，是否关注由你决定。">
        <Rows rows={recs} />
        <LinkCards links={[
          { title: "@trq212 主页", site: "X", href: "https://x.com/trq212" },
          { title: "trq212：构建复杂新项目的做法", site: "X · @trq212", href: "https://x.com/trq212/status/2132202069406994826" },
          { title: "trq212：6.3 的原生视频与音频", site: "X · @trq212", href: "https://x.com/trq212/status/2131482656366121032" },
          { title: "@MengTo 主页", site: "X", href: "https://x.com/MengTo" },
          { title: "MengTo：Blender 30 小时主题乐园", site: "X · @MengTo", href: "https://x.com/MengTo/status/2132368758350225447" },
          { title: "MengTo：three.js 3D Mac 应用教程", site: "X · @MengTo", href: "https://x.com/MengTo/status/2130548559766593564" },
        ]} />
      </Section>
      <Section id="todo" heading="今日可动手">
        <BulletList items={[
          "如果你用 ChatGPT：到设置 → 通用查看「Automatic Higher intelligence」是否开启，并到设置 → 用量看合并后的剩余额度。",
          "打开 emilkowalski 的提示词页面，挑一两句 UI 相关的提示词，用在你正在做的界面上。",
          "下次要把任务交给另一个 Agent 时，试宝玉的交接提示词，让当前 Agent 写一份 Handoff 文档。",
        ]} />
      </Section>
      <Section id="wrap" heading="小结">
        <BulletList items={[
          "今天的主线是「让 AI 替你操作」：OpenAI 的 Skydive、DeepSeek 的后台电脑操作，都把电脑操作推向实用。",
          "ChatGPT 和 Gemini 同一天都把聊天和办事收进一个对话；ChatGPT 的额度合并值得先看清楚。",
          "视频正在变成提示词：xQc 录动作让骑士翻滚，从书写视频还原笔迹延伸到存档影像。",
          "长任务做法继续积累：卡兹克的子 Agent 审查提示词、Dimillian 的 Afterlight 博客、宝玉的交接写法。",
        ]} />
      </Section>
    </Page>
  );
}
