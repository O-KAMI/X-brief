import { Page, Section, Text, CodeBlock, Image, Status, LinkCards, Fragment, TableOfContents, Quote, Rows } from "grok/canvas";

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
        {it.bulou ? <Status tone="warning">补漏</Status> : null}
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

const gregImgs = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => ({
  src: "asset:greg-job-" + n + ".png",
  alt: "gregisenberg：在公司之前用 agent 自动化自己的工作，第 " + n + " 张",
  ratio: "1440/1800",
  caption: "@gregisenberg 配图 " + n + "/10",
}));

const ai: Item[] = [
  {
    id: "codex-iphone",
    who: "@OpenAIDevs",
    tags: ["官方"],
    title: "Codex Cloud：可以在 iPhone 上构建并预览 iPhone 应用",
    take: "OpenAI Devs 说，现在可以在 iPhone 上构建并预览 iPhone 应用。在桌面或手机上，用 Codex Cloud 描述想做的 iOS 应用，在对话旁边看实时预览，边做边改。帖子写明不需要配置 Xcode。",
    why: "thsottiaux 转发了这条。dkundel 引用说第一次看到时很震惊，Dimillian 只写了 Insane。watch list 上的 gdb 说自己写了将近 20 年代码，但从没真正做过 iOS 应用，今天从手机上做出了第一个。",
    bg: "Codex Cloud：OpenAI 的云端编程 agent。Xcode 是 Apple 做 iOS 应用的官方开发工具。",
    img: [{ src: "asset:codex-iphone.jpg", alt: "Codex Cloud 在 iPhone 上构建并预览应用的演示画面", ratio: "2048/1152", caption: "@OpenAIDevs 演示视频封面" }],
    links: [
      { title: "You can now build and preview iPhone apps from your iPhone", site: "X · @OpenAIDevs", href: x("OpenAIDevs", "2137619257206976604") },
      { title: "dkundel 引用", site: "X · @dkundel", href: x("dkundel", "2137633336323424725") },
      { title: "Dimillian 引用", site: "X · @Dimillian", href: x("Dimillian", "2137626514414047283") },
      { title: "gdb：从手机做出第一个 iOS 应用", site: "X · @gdb", href: x("gdb", "2137635018843603293") },
    ],
  },
  {
    id: "codex-reset",
    who: "@thsottiaux",
    tags: ["一手亲历"],
    title: "Codex：thsottiaux 写「4pm PST today, something was pressed」",
    take: "thsottiaux 写「At 4pm PST today, something was pressed. It takes 10-15 minutes for the world to notice.」这条发于上海时间 12 月 28 日 08:04，也就是太平洋标准时间 12 月 27 日 16:04。原帖没有出现 reset 这个词。",
    why: "昨天早报记的是 Plus 重置卡住后已完成，并预告下一次在 4pm PST。dotey 引用这条后写「Codex 已经重置了，不过没说明天是否重置」，op7418 写「果然又重置了」。圈内把它读成一次重置，但原帖本身没这么写。",
    bg: "4pm PST 是太平洋标准时间下午 4 点。这里的 today 按发帖时的太平洋时间，是 12 月 27 日。",
    voices: [
      { who: "@thsottiaux", line: "At 4pm PST today, something was pressed. It takes 10-15 minutes for the world to notice.", href: x("thsottiaux", "2137338978378641753") },
      { who: "@dotey", line: "Codex 已经重置了，不过没说明天是否重置，期待继续重置", href: x("dotey", "2137347475476185477") },
    ],
    links: [
      { title: "At 4pm PST today, something was pressed", site: "X · @thsottiaux", href: x("thsottiaux", "2137338978378641753") },
      { title: "Codex 已经重置了", site: "X · @dotey", href: x("dotey", "2137347475476185477") },
      { title: "果然又重置了", site: "X · @op7418", href: x("op7418", "2137366336552718404") },
    ],
  },
  {
    id: "antigravity-quota",
    who: "@_mohansolo",
    tags: ["官方"],
    title: "Antigravity：再次重置所有用户的 Gemini 额度，不改每周刷新时间",
    take: "Varun Mohan 写「Resetting Gemini quota again for all Antigravity users without changing weekly refresh time!」并说这是年底再用 Neon 和 Helium 推一把。他的简介写着 building @antigravity @GoogleDeepMind。",
    why: "dotey 引用并写「Antigravity 重置了，这次没用完有点亏」。这是额度重置，不是新模型发布。",
    bg: "Neon 和 Helium 是帖子里点名的两个名字，原帖没有解释它们是什么。",
    links: [
      { title: "Resetting Gemini quota again for all Antigravity users", site: "X · @_mohansolo", href: x("_mohansolo", "2137657618319728735") },
      { title: "Antigravity 重置了", site: "X · @dotey", href: x("dotey", "2137663394484515049") },
    ],
  },
  {
    id: "claude-desktop",
    who: "@addyosmani · @WildVariable01 · @superalesha",
    tags: ["官方", "转述"],
    title: "Claude Desktop 的 Umber Finch：一方称测试已关闭，另一方称为恶意模块",
    take: "Addy Osmani 的简介写着 Claude Code @anthropicai。他说，这是在部分 Claude Desktop 账号上做的测试，用来抓账号农场和转卖 Claude 访问权限的人，这违反他们的政策。他写明测试没有读取聊天，并且已经关闭；如果决定把它做成滥用防护的一部分，会再说明怎么运作。",
    why: "dotey 引用 WildVariable01 的长帖，写「这可能就是 Anthropic 封号能那么准的原因之一」。Lonely__MH 引用 Addy 的说明，连写三遍「卸载 Claude Desktop」。morluto 引用 superalesha，说逆向工程应当对所有人保持可及。两边对同一件事的定性不同。",
    bg: "Umber Finch：公开讨论里给 Claude Desktop 内置设备检查模块起的名字。WildVariable01 称，Windows 版离线测试中该模块执行了 153 次系统查询，生成了包含 136 个字段的报告。",
    voices: [
      { who: "@addyosmani", line: "This was a test on some Claude Desktop accounts to help us catch account farms and people who resell access to Claude, which is against our policy. It didn’t read your chats and we’ve turned off the test.", href: x("addyosmani", "2137276318526148657") },
      { who: "@superalesha", line: "Anthropic put MALWARE in Claude Desktop and is only now admitting it AFTER reverse engineers decrypted it with their 32-byte server key", href: x("superalesha", "2137440222581592116") },
    ],
    links: [
      { title: "Addy Osmani：测试已关闭", site: "X · @addyosmani", href: x("addyosmani", "2137276318526148657") },
      { title: "WildVariable01 列出检查项", site: "X · @WildVariable01", href: x("WildVariable01", "2137028909870858703") },
      { title: "superalesha 称为 malware", site: "X · @superalesha", href: x("superalesha", "2137440222581592116") },
      { title: "dotey 引用", site: "X · @dotey", href: x("dotey", "2137425104686489671") },
      { title: "Lonely__MH 引用", site: "X · @Lonely__MH", href: x("Lonely__MH", "2137557007981023458") },
      { title: "morluto 引用", site: "X · @morluto", href: x("morluto", "2137646841638600713") },
    ],
  },
  {
    id: "magi2",
    who: "@higgsfield",
    tags: ["官方"],
    title: "Higgsfield 称 MAGI-2 已完整开源，480B 视频模型",
    take: "Higgsfield 写「MAGI-2 is fully open-sourced, and MAGI-2.5 is live exclusively on Higgsfield.」权重可在 open.higgsfield.ai 下载。帖子说 MAGI-2 在他们的 Video Arena 经 71,000+ 次盲投排第 4，是 480B 参数的开源视频模型，并引导到租用的 GPU 上运行和继续训练。",
    why: "Saccc_c 转发了官方帖，也转发了一批强调要租 GPU、并写着 50% off 的帖子。官方自己也在推折扣 GPU。把它当模型权重发布来看，不要把周边转发都当成独立评测。",
    bg: "480B：官方写的参数规模。Video Arena 是 Higgsfield 自己的视频模型盲投排名，不是第三方榜单。",
    links: [
      { title: "MAGI-2 is fully open-sourced", site: "X · @higgsfield", href: x("higgsfield", "2137579325780271563") },
      { title: "Saccc_c 转发官方帖", site: "X · @Saccc_c", href: x("Saccc_c", "2137580746265231841") },
    ],
  },
  {
    id: "dsh-linux",
    who: "@tianyi",
    tags: ["一手亲历"],
    title: "DeepSeek Harness 放出官方 Linux AppImage",
    take: "tianyi 请大家看 @DeepSeekHarness 的官方 Linux AppImage，地址是 download.deepseek.com/desktop/dsh-latest-linux-x64.AppImage，并欢迎反馈。",
    why: "昨天早报写过 miles_mazy 的 DeepSeek Harness 用法。这条是新的官方 Linux 安装包，不是同一篇教程。",
    bg: "AppImage：Linux 上一种不用传统安装步骤、下载后即可运行的打包格式。DeepSeek Harness：DeepSeek 的桌面端工具。",
    links: [
      { title: "official Linux AppImage package", site: "X · @tianyi", href: x("tianyi", "2137539406747816359") },
      { title: "dsh-latest-linux-x64.AppImage", site: "DeepSeek", href: "https://download.deepseek.com/desktop/dsh-latest-linux-x64.AppImage" },
    ],
  },
  {
    id: "transformers-js",
    who: "@nicodotdev",
    tags: ["官方"],
    bulou: true,
    title: "Transformers.js 4.4：推理、回答和工具调用分开返回",
    take: "nicodotdev 写「We just released Transformers.js 4.4」。三条更新：把 reasoning、answers 和 tool calls 放进分开的字段；让模型在强制 JSON schema 之前先思考；给每个 pipeline 各自的 host 和 token。huggingface 转发了这条。关注流和列表里没有出现同一条发布。",
    why: "补漏。这是库的版本更新，不是新模型。原帖互动不高：抓取时点赞 30，收藏 10。",
    bg: "Transformers.js：在浏览器或 JavaScript 环境里运行 Transformer 模型的库。",
    links: [
      { title: "We just released Transformers.js 4.4", site: "X · @nicodotdev", href: x("nicodotdev", "2137611175978467524") },
    ],
  },
];

const tutorials: Item[] = [
  {
    id: "poteto-skills",
    who: "@poteto",
    tags: ["一手亲历"],
    title: "poteto：新项目里在用的 3 个 skill",
    take: "poteto 列出三个 skill：/design-principles，用来做决定的长期原则；/project-goals，整个项目和各子系统怎样衡量成功；/empirical-research，对照这些原则和 skill 去研究新需求，并且用实证检查。他认为 2027 年大概只需要这 3 个基础 skill，agent 就能更自主地工作。开头仍要自己参与，把原则和目标写清楚；攒够并做过评估之后，模型会很擅长替你做决定。",
    why: "这是作者自己项目里的用法，不是发布说明。收藏数明显高于同日多数教程帖。",
    links: [
      { title: "these 3 skills in my new project", site: "X · @poteto", href: x("poteto", "2137630422595231887") },
    ],
  },
  {
    id: "greg-job",
    who: "@gregisenberg",
    tags: ["一手亲历"],
    title: "gregisenberg：在公司动手之前，先用 agent 自动化自己的工作",
    take: "10 张图，8 步。先按 15 分钟一块记下这一周做了什么，再让 AI 把任务分成三堆：agent 能单独做、agent 起草你来检查、只有你能做。示例周是 40 小时，三堆分别是 11、14、15 小时，图上写明这是例子。然后从第一堆里挑重复最多的任务，让 agent 先采访你，再写 job.md；给三个例子；加一个 judge，只有 4 或 5 分才给你看；并排跑一周，把错误写成规则放进 lessons.md。",
    why: "12 月 27 日早报写过「先让 agent 采访你，再让它写 job.md」。这一组把那一步放进完整流程，并补上分堆、示例、打分和 lessons.md。最后一张写：示例的 40 小时之后，只剩 15 小时只有你能做。",
    img: gregImgs,
    code: [
      {
        text: "Here is my work log for the week.\n\nSort every task into three piles:\n1. an agent could do this alone\n2. an agent could draft it, and I check\n3. only I can do this\n\nFor each task, tell me how many hours\nit took and why you put it there.\nBe honest. Do not flatter me.",
        note: "第 2 步的提示词：把一周工作记录分成三堆，并说明每项花了多少小时、为什么放在那一堆。要求诚实，不要奉承。",
      },
      {
        text: "I want to hand off my weekly report.\nInterview me first. Ask one question\nat a time, 10 at most.\n\nThen write job.md with: the mission,\nthe steps, what you read, what you are\nnot allowed to do, and what needs my ok.",
        note: "第 5 步：先采访，一次一个问题，最多 10 个。然后写 job.md，包含任务、步骤、要读什么、不许做什么、什么需要你点头。",
      },
    ],
    links: [
      { title: "how to automate your own job with ai agents", site: "X · @gregisenberg", href: x("gregisenberg", "2137555778240499999") },
    ],
  },
  {
    id: "dotey-mcp",
    who: "@dotey",
    tags: ["一手亲历"],
    title: "dotey：让 Agent 用 MCP 操作 AE 和 Blender，绕一圈仍是代码",
    take: "影视飓风 Tim 说公司用 MCP 自动化操作 AE 和 Blender 做动效。dotey 认为这比人操作更高效，但仍是旧路径依赖，加速的主要是人操作软件的那部分。他的判断是：这些 GUI 是给人用的；MCP 比 Computer Use 好一些，但 Agent 最习惯的是命令行和代码。以 Blender 为例，官方文档说能用按钮改的设置都可以用 Python 改。第三方 Blender MCP 里有 execute_blender_code，把 Agent 写好的 Python 发到开着的 Blender 里执行。",
    why: "他把结论落到以后的视频编辑：人说清楚想要什么，Agent 写代码、渲染，自己先抽几帧检查，人只看结果再提修改。这是观点，不是产品发布。",
    bg: "MCP：让模型调用外部工具的协议。Computer Use：让模型看着屏幕去点界面。AE 指 Adobe After Effects。",
    links: [
      { title: "用 MCP 操作 AE 和 Blender", site: "X · @dotey", href: x("dotey", "2137618016510570693") },
    ],
  },
  {
    id: "edit-director",
    who: "@Lonely__MH",
    tags: ["自报"],
    title: "Lonely__MH 开源「AI 剪辑导演」Skill",
    take: "作者把四条剪辑判断写成 skill：不要只说「高级、有网感」，要定义时间、位置和停顿；直接给参考视频；框选具体画面再改；交片前按清单查单帧黑屏、结尾爆音、字幕挡脸。他说 skill 包含 10 种开场结构、停顿和动效时长基准、字幕安全区，以及一份交片自查清单。帖子后半是 Flova Koda 的首发推广。",
    why: "可直接安装的命令在帖子里。推广部分和 skill 本身分开看。",
    code: [
      {
        text: "npx skills add lonely-dance-lab/ai-video-guide --skill ai-edit-director",
        note: "作者给出的一行安装命令。",
      },
    ],
    img: [{ src: "asset:lonely-edit.jpg", alt: "AI 剪辑导演 Skill 演示视频封面", ratio: "1200/675", caption: "@Lonely__MH 演示视频封面" }],
    links: [
      { title: "开源！AI 剪辑导演 Skill", site: "X · @Lonely__MH", href: x("Lonely__MH", "2137481182623506742") },
    ],
  },
];

const prompts: Item[] = [
  {
    id: "xiaoer-ppt",
    who: "@xiaoerzhan",
    tags: ["一手亲历"],
    title: "xiaoerzhan：三段给 Astra 的 3D 动态 PPT 提示词",
    take: "作者用 Astra 做了一套翻页时镜头穿过花心的 3D 动态演示，并说模板已开源，叫「小耳九瓣花 3D」。方法是三步：不要从零盲画，先喂已有设计源文件；视觉做减法，给出具体审美坐标；把元素拆成零件，给空间视角，并放慢转场。三段可直接抄的提示词在线程第 2 条，【】里换成自己的素材。",
    why: "提示词把风格来源、减法和镜头运动写死了，比只说「做好看一点」具体。",
    bg: "Astra：帖子里用来做这套演示的模型名称，作者没有另作解释。",
    code: [
      {
        text: "【第一步 · 调用已有风格】\n不要用公版 PPT 模板。直接调用我提供的【马蒂斯剪纸风 SVG】源文件，沿用里面的视觉语言、配色和主体造型，做成一套能在浏览器里放映的 3D 动态 HTML 演示文稿。\n\n【第二步 · 做减法，锚定审美坐标】\n视觉上做减法：去掉塑料感，精简配色，整套页面只留 1 到 2 个经典的主视觉符号，重心全放在【这朵花】上。造型保留【马蒂斯剪纸】的经典风格，细节和质感做到【爱马仕丝巾】那种奢侈品级的精致感；增强主元素的 3D 立体层次，不要做成平的。\n\n【第三步 · 拆成零件 + 空间视角 + 放慢转场】\n不要做普通的平面翻页，把这当作带着观众进入的 3D 虚幻空间。把画面里的核心元素拆分成独立零件，在三维空间里做前后纵深排布。镜头采用隧道感、深入其中和微观视角，翻页时穿过主体中心进入下一页。转场节奏刻意放慢，中间留一点悬停感，让人感觉到很神奇。",
        note: "原文是中文。把【】里的素材换成自己的。",
      },
    ],
    links: [
      { title: "3D 动态 PPT，开源了", site: "X · @xiaoerzhan", href: x("xiaoerzhan", "2137405206354903404") },
      { title: "三段可以直接抄的提示词", site: "X · @xiaoerzhan", href: x("xiaoerzhan", "2137405308901470530") },
    ],
  },
];

const saved: Item[] = [
  {
    id: "emollick-hype",
    who: "@emollick",
    tags: ["一手亲历"],
    title: "emollick：让 Astra 核对 Gartner 的 AI Hype Cycle",
    take: "emollick 说 Gartner 放出一张很奇怪的 AI Hype Cycle。他让 Astra 检查这套曲线是否成立。Astra 找出 32 张 Gartner 图，共 1,061 个点，并和 Hacker News 讨论、英国招聘广告比较，规律很少。在 32 个 Hype Cycle 里，它找不到一个完整周期。",
    why: "这是作者让模型做的一次核对，结论按他的表述写，不是 Gartner 的回应。",
    bg: "Hype Cycle：Gartner 用来描述技术从炒作高峰到落地的曲线。Astra：帖子里被用来做这次核对的模型。",
    img: [
      { src: "asset:emollick-hype-1.jpg", alt: "emollick 帖中的 Gartner AI Hype Cycle 相关图，第 1 张", ratio: "1160/1098", caption: "@emollick 配图 1/2" },
      { src: "asset:emollick-hype-2.jpg", alt: "emollick 帖中的 Gartner AI Hype Cycle 相关图，第 2 张", ratio: "1653/2048", caption: "@emollick 配图 2/2" },
    ],
    links: [
      { title: "Gartner put out this very weird Hype Cycle for AI", site: "X · @emollick", href: x("emollick", "2137568257704165653") },
    ],
  },
  {
    id: "dotey-bret",
    who: "@dotey",
    tags: ["转述"],
    title: "dotey：Bret Taylor 谈 AI 时代靠什么竞争",
    take: "dotey 发了一篇 X Article，标题是「对话 Sierra CEO Bret Taylor：AI 时代的竞争与取胜之道（精编文稿）」。原文是 David Senra 与 Bret Taylor 的 69 分钟对谈，发布于 2026-12-27。文稿按章节整理，并写明基于官方实录与字幕改写成中文。",
    why: "适合当作一篇长访谈的中文整理来读。数字和判断以文稿为准，不是 dotey 自己的产品发布。",
    links: [
      { title: "对话 Sierra CEO Bret Taylor", site: "X · @dotey", href: x("dotey", "2137449297092243533") },
    ],
  },
];

const outside: Item[] = [
  {
    id: "rea",
    who: "@reatools",
    tags: ["自报"],
    title: "reatools：称 REA 成为 GitHub 史上第三大项目",
    take: "reatools 写「We are now the third largest project on Github all time」。morluto 转发了这条。vincent_koc 的相关帖把 REA 写成 Reverse Engineer Anything。这里只记录这条排名说法，不展开项目用法。",
    why: "入选原因：你关注的 @morluto 转发了它。作者不在你的关注列表。没有更早的互动快照，所以按帖龄和当前互动判断，而不是按增长。抓取时间 2026-12-29 06:41 上海时间：收藏 2701，点赞 5225，转发 327，引用 14，回复 41。原帖发于上海时间 12 月 28 日 08:54。",
    links: [
      { title: "third largest project on Github all time", site: "X · @reatools", href: x("reatools", "2137351495058428077") },
      { title: "morluto 转发", site: "X · @morluto", href: x("morluto", "2137351556471423014") },
    ],
  },
  {
    id: "gemini-notebook",
    who: "@ai_edisonZ",
    tags: ["自报"],
    title: "ai_edisonZ：把 Gemini 和 Notebook 搭成知识库",
    take: "作者称 Gemini + Notebook 是 Google 生态里被低估最狠的一套组合，资料丢进去后可以出汇报、PPT、信息图和解说视频，并说从上手到现成指令都整理好了。miles_mazy 引用并称这是王炸。",
    why: "入选原因：你关注的 @miles_mazy 引用了它。作者不在你的关注列表。没有更早的互动快照，按帖龄和当前互动判断。抓取时间 2026-12-29 06:41 上海时间：收藏 1691，点赞 774，转发 135，引用 31，回复 113。原帖发于上海时间 12 月 28 日 10:02。收藏高于点赞。",
    links: [
      { title: "Gemini + Notebook", site: "X · @ai_edisonZ", href: x("ai_edisonZ", "2137368657462526389") },
      { title: "miles_mazy 引用", site: "X · @miles_mazy", href: x("miles_mazy", "2137371507613667399") },
    ],
  },
  {
    id: "fini-poster",
    who: "@FiniYang",
    tags: ["自报"],
    title: "FiniYang：拆开品牌海报里的 5 种创意手法",
    take: "FiniYang 写「做图没灵感？创意这东西，真能练」，并说把 OP Studio 品牌海报里的 5 种创意手法全拆了，附交互练习和可编辑设计源稿。Lonely__MH 引用时列出这 5 种：移花接木、尺度反差、反常视角、身份错位、遮挡留白。",
    why: "入选原因：你关注的 @Lonely__MH 引用了它。作者不在你的关注列表。没有更早的互动快照，按帖龄和当前互动判断。抓取时间 2026-12-29 06:41 上海时间：收藏 347，点赞 179，转发 22，引用 15，回复 64。原帖发于上海时间 12 月 28 日 18:06。",
    links: [
      { title: "5 种创意手法", site: "X · @FiniYang", href: x("FiniYang", "2137490295231295510") },
      { title: "Lonely__MH 引用", site: "X · @Lonely__MH", href: x("Lonely__MH", "2137502047364931988") },
    ],
  },
];

export default function App() {
  return (
    <Page
      lang="zh-Hans"
      width="column"
      title="X 早报 · 2026-12-29"
      summary="过去 24 小时：Codex Cloud 可以在 iPhone 上构建并预览 iPhone 应用；Antigravity 再次重置 Gemini 额度；Claude Desktop 的 Umber Finch 出现两种说法。另有 poteto 的 3 个 skill，以及 gregisenberg 用 10 张图讲怎样先自动化自己的工作。"
    >
      <TableOfContents
        title="目录"
        items={[
          { label: "今日要点", id: "top" },
          { label: "AI", id: "ai" },
          { label: "教程与干货", id: "tutorials" },
          { label: "提示词与命令", id: "prompts" },
          { label: "值得收藏", id: "saved" },
          { label: "圈外热帖", id: "outside" },
          { label: "今日可动手", id: "do" },
          { label: "小结", id: "end" },
        ]}
      />

      <Section id="top" heading="今日要点">
        <Rows
          rows={[
            { title: "Codex Cloud 可以在 iPhone 上做 iPhone 应用", detail: "OpenAI Devs 说桌面或手机都能描述应用、看实时预览，并且不需要配置 Xcode。thsottiaux 转发了这条。" },
            { title: "Antigravity 再次重置 Gemini 额度", detail: "Varun Mohan 说面向所有 Antigravity 用户，并且不改每周刷新时间。" },
            { title: "Claude Desktop 的 Umber Finch 有两种说法", detail: "Addy Osmani 说这是抓账号农场的测试，没有读聊天，已经关闭。superalesha 称之为 malware。" },
            { title: "poteto 列出新项目里的 3 个 skill", detail: "design-principles、project-goals、empirical-research。他认为原则和目标写清楚并评估之后，模型更擅长替你做决定。" },
            { title: "gregisenberg 用 10 张图讲怎样自动化自己的一周", detail: "先记下工作，再分成三堆，然后采访、写 job.md、给例子、加 judge，并把错误写成规则。" },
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
      <Section id="saved" heading="值得收藏">
        {saved.map(card)}
      </Section>
      <Section id="outside" heading="圈外热帖">
        {outside.map(card)}
      </Section>

      <Section id="do" heading="今日可动手">
        <Rows
          rows={[
            { title: "装一次 AI 剪辑导演 Skill", detail: "运行 npx skills add lonely-dance-lab/ai-video-guide --skill ai-edit-director，看它的交片清单是否适合你的剪辑流程。" },
            { title: "用 gregisenberg 第 2 步的提示词分一次自己的一周", detail: "先按 15 分钟记下任务，再让模型分成三堆，并要求它说明为什么这样分。" },
            { title: "把 xiaoerzhan 的三段提示词换成自己的素材", detail: "先给已有的设计源文件，再写审美坐标和镜头运动，不要只说做好看一点。" },
          ]}
        />
      </Section>

      <Section id="end" heading="小结">
        <Text>产品侧最清楚的一条是 Codex Cloud：可以在 iPhone 上构建并预览 iPhone 应用，官方写明不用配置 Xcode。</Text>
        <Text>额度方面，Antigravity 再次重置 Gemini 额度。Codex 这边，thsottiaux 只写了 something was pressed，是 dotey 和 op7418 把它读成重置。</Text>
        <Text>Claude Desktop 的设备检查仍是争议：一方称测试已关闭且没读聊天，另一方称之为恶意模块。</Text>
        <Text>能直接动手的是 poteto 的 3 个 skill、gregisenberg 的一周分堆，以及 xiaoerzhan 的三段提示词。今天没有足够重复输出、值得新推荐的未关注作者。</Text>
      </Section>
    </Page>
  );
}
