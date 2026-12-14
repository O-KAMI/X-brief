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
    id: "usage3x", who: "@thsottiaux · @dotey · @op7418 · @arena（@dkundel 转发）", tags: ["官方", "转述"],
    title: "6.3 Astra 的 3 倍用量确认永久；Arena 估算订阅能跑多少任务",
    take: "Tibo 回复网友：「The 3X is permanent on GPT-6.3 Astra.」（6.3 Astra 上的 3 倍用量是永久的。）被回复的网友原话是「Really hoping we get to keep the generous limits on 6.3 Astra.」（真希望能保留 6.3 Astra 这么大方的额度。）宝玉转述说，3 倍用量与推理强度无关，可以放心用 Ultra 高强度推理；歸藏也转述了这条。Arena 进一步估算：按真实的 Agent Arena 数据和 SemiAnalysis 对 API 等价用量的估计，200 美元的 ChatGPT Pro 订阅每月可跑 2,650 个任务，GPT-6.2 Astra 时为 982 个。同帖还说，6.3 在 Agent Arena Index 排第 2（6.2 为第 13）；每任务 API 成本中位数上升 11%，从 $3.60 到 $4.00；OpenAI 把包含的用量提高到三倍，使订阅的每任务实际成本下降 63%。另一帖称，在 Agent Arena 的性价比帕累托前沿上，6.3 Astra（Max）只落后 Claude Fable 5.2（Max）46 分，每任务成本低 2.7 倍（$4.00 对 $10.99），并以一半成本超过 Claude Opus 5.5（Max）。",
    why: "用量是否长期有效，直接关系到要不要把 6.3 当主力。Arena 的订阅任务数是估算值，它自己注明用了 SemiAnalysis 的估计。昨天已报首秀第 2，这里是后续的成本分析。",
    bg: "帕累托前沿：在成本与效果之间，没有别的选项能同时更便宜又更好。",
    links: [
      { title: "Tibo：3 倍用量是永久的", site: "X · @thsottiaux", href: "https://x.com/thsottiaux/status/2131981965352116608" },
      { title: "宝玉转述", site: "X · @dotey", href: "https://x.com/dotey/status/2132234695421137274" },
      { title: "歸藏转述", site: "X · @op7418", href: "https://x.com/op7418/status/2132064284654153919" },
      { title: "Arena：订阅任务数估算", site: "X · @arena", href: "https://x.com/arena/status/2131883829619290542" },
      { title: "Arena：成本对比", site: "X · @arena", href: "https://x.com/arena/status/2131885144026108002" },
      { title: "dkundel 转发 Arena 成本帖", site: "X · @dkundel", href: "https://x.com/dkundel/status/2131901985716916735" },
    ],
  },
  {
    id: "feedback", who: "@ericmitchellai（@sama、@Dimillian 转发；@gdb 引用）", tags: ["官方"],
    title: "OpenAI 征集 6.3「没听懂你意思」的案例",
    take: "OpenAI 负责 posttraining 与模型行为的 ericmitchellai 发帖：「We are making GPT superhuman at commonsense and getting what you mean」（我们正在让 GPT 在常识和理解你的意思上达到超人水平），请大家发来截图、反馈、thread ID 或对话链接，说明 Astra 在哪些地方让你恼火：没听懂你的意思、缺乏常识，或理解错了任务。sama 和 Dimillian 转发，gdb 引用并写「Astra is great but please send us feedback of instances where it’s not!」（Astra 很棒，但也请把不好用的情况反馈给我们！）",
    why: "官方在主动收集 6.3 的沟通问题。昨天早报里歸藏和 miles_mazy 都提到 6.3「不说人话」的老问题仍在，这类反馈正对这一点。",
    links: [
      { title: "ericmitchellai 原帖", site: "X · @ericmitchellai", href: "https://x.com/ericmitchellai/status/2132165892125638881" },
      { title: "sama 转发", site: "X · @sama", href: "https://x.com/sama/status/2132222635287425367" },
      { title: "gdb 引用", site: "X · @gdb", href: "https://x.com/gdb/status/2132187122912354581" },
      { title: "Dimillian 转发", site: "X · @Dimillian", href: "https://x.com/Dimillian/status/2132175172614672402" },
    ],
  },
  {
    id: "codesign", who: "@ahatamiz1", tags: ["一手亲历"],
    title: "ahatamiz1：预训练到 SFT 本质是同一种损失，提议「协同设计的训练」",
    take: "NVIDIA 的 Ali Hatamizadeh 提出「co-designed training」（协同设计的训练）。他认为预训练、midtraining 和 SFT 都是 next-token 预测，区别只在数据和逐 token 掩码，却由不同团队分开做；后训练有相当一部分花在教聊天格式和工具调用上，而这些本可以更早、几乎免费地学会。他主张把从第一个预训练 token 到最后一个 RL episode 的数据安排当作一个整体来规划，并让两边团队都按最终模型考核；甚至可以把 SFT 数据和普通数据混在一起训练。他认为这对 agent 任务尤其重要：像 SWE-bench 这样的长程任务，步骤和工具调用远超预训练大部分阶段约 8k token 的上下文。他明确说自己不是提出新的训练算法。另一条长帖里他说，harness 层面没有真正的学习：记忆文件、压缩和 skills 只是让提示更好，学习者仍是同一个冻结的模型；解法是模型能不用文字写入的记忆，最简单的形式就是 delta-rule 线性注意力层。结尾一句：「the harness can remember. But only the model can learn.」（harness 能记住，但只有模型能学会。）",
    why: "两篇都在讨论 agent 能力该在哪里获得：训练阶段的整体规划，还是架构层面的记忆。适合当作理解训练流程的背景阅读。",
    bg: "SFT（监督微调）：用「提示—回答」对继续训练模型。Midtraining（中段训练）：在预训练末尾混入更干净、更像指令的数据。Harness：包在模型外面、负责组织提示、工具和记忆的运行框架。",
    links: [
      { title: "协同设计的训练", site: "X · @ahatamiz1", href: "https://x.com/ahatamiz1/status/2132159852273451143" },
      { title: "harness 与学习", site: "X · @ahatamiz1", href: "https://x.com/ahatamiz1/status/2131887501241393355" },
    ],
  },
];

const tut: Item[] = [
  {
    id: "dim-thread", who: "@Dimillian", tags: ["一手亲历"],
    title: "Dimillian：用 6.3 Astra 在自定义引擎里做写实项目的起步线程",
    take: "Dimillian 发线程：「Here is how I get started with GPT-6.3 Astra on photorealism projects in a custom engine」（我是这样用 GPT-6.3 Astra 在自定义引擎里开始写实项目的），附上废弃泳池场景的截图。线程给出初始提示词（见「提示词与命令」），并强调自己一直待在环里：persistent 线程运行时可以随时提问、纠偏，所以他经常要过程截图和测试链接，尽早反馈，避免在错误方向上走太深、浪费 token。",
    why: "收藏 679。重点不只是提示词，而是工作方式：长任务运行中尽早看中间结果，而不是等最后交付。",
    img: [
      { src: "asset:dimillian-photo-thread-0.jpg", alt: "Dimillian 线程配图：废弃泳池写实场景", ratio: "2048/1152" },
    ],
    links: [
      { title: "线程首帖", site: "X · @Dimillian", href: "https://x.com/Dimillian/status/2132153148768985162" },
      { title: "初始提示词", site: "X · @Dimillian", href: "https://x.com/Dimillian/status/2132153155500626256" },
      { title: "保持在环", site: "X · @Dimillian", href: "https://x.com/Dimillian/status/2132153157753127059" },
    ],
  },
  {
    id: "guizang-article", who: "@op7418", tags: ["一手亲历"],
    title: "歸藏：《藏师傅的 6.3 Astra 玩法和提示词大全》",
    take: "歸藏把前一天的 6.3 案例和对应提示词、工作流整理成一篇 X 文章。纯代码 3D 中式梦核网页：先用 Midjourney V9 生成设定图，再让 6.3 用 Three.js、GLSL 等做成可交互场景；他说 6.3 的美学有一定问题，给它氛围好的参考就做得好，从零开始则每个地方都差一点；整个网页大概只有 549 KB。官网案例里他允许 6.3 调用本地的即梦 CLI、Tripo3D CLI 等工具，并总结「发现哪儿不对」这个能力变得越来越重要。3D 像素风场景：在 Neon 多次调整的版本基础上，6.3 第一次就做出海底龙宫场景。SVG 动画科普视频他认为已经完全可用。音频方面，多人抢话时的分音轨、按座位还原立体声、压低插话者音量、降噪和逐句情绪标注都做得好。修音方面，唱得太离谱修不过来，唱得还可以时加和声、混响、合唱没有问题。",
    why: "按领域列出玩法和可直接复用的提示词（SVG 提示词见「提示词与命令」），并附上他对 6.3 审美的判断。收藏 444。",
    links: [
      { title: "文章帖", site: "X · @op7418", href: "https://x.com/op7418/status/2132042011633144070" },
      { title: "歸藏的说明帖", site: "X · @op7418", href: "https://x.com/op7418/status/2132042779513798883" },
    ],
  },
  {
    id: "digital-human", who: "@leaf_sanren（@Lonely__MH 引用）", tags: ["一手亲历"],
    title: "leaf_sanren：GPT 6.3 + Google Flow + Colab，零成本做数字人",
    take: "叶师傅写长文拆解：由 GPT-6.3 调度，用 Google AI Pro 会员里的 Flow 和 Colab 做自己的数字人，「除了会员费，一分钱没多花」。前提是有 Google AI Pro 会员，再加一个能跑 Agent 的订阅；准备一张自己的照片和一段 10 秒原声。只说英文时只用 Flow；要说中文并用自己的声音，再到 Colab 克隆声音、对口型。文章按步骤写了额度、定妆照、出片、克隆声音、对口型，并记录了 5 种翻车情况。作者说这套流程不挑 Agent，换成 Antigravity（Gemini 4 Neon）也跑得通，自评「没那么真，但不差」。",
    why: "完整的保姆级流程，适合有 Google AI Pro 会员的人照着试。收藏 962。",
    bg: "Google Flow：Google 的 AI 视频工具。Colab：Google 的云端笔记本，可以借用云端显卡跑开源模型。",
    links: [
      { title: "原帖（长文）", site: "X · @leaf_sanren", href: "https://x.com/leaf_sanren/status/2132104281272861177" },
      { title: "Lonely 引用", site: "X · @Lonely__MH", href: "https://x.com/Lonely__MH/status/2132106144231657707" },
    ],
  },
  {
    id: "nuance", who: "@charlierguo（@dkundel 转发）", tags: ["官方"],
    title: "charlierguo 的「6.3 Astra NUANCE」线程：视频是代码做的，Persistent 与 /goal 的区别",
    take: "OpenAI 的 charlierguo 说要澄清关于 6.3 的一些误解，梳理发布细节。视频：这不是 Sora 那样的视频模型，OpenAI 的「made with Astra」视频都是用代码做的，用 Blender、WebGPU，有时是自定义渲染引擎。音频理解是模型的原生输入模态；视频理解是一个工具，在 Codex 里作为插件预装，第三方 harness 需要在 API 中启用 video_read 工具。Persistent 模式与 /goal 的区别：/goal 基本是反复催 Codex 继续，6.3 已经好到不需要不断催，也更能接受大量中途纠偏而不跑偏。API 里可以用 Persistent 模式（实验性）：给模型一个截止时间（目前 24 小时），并给它一个 clock 工具查看时间。他自述 Persistent 通常比 Max 用更多 token、比 Ultra 少，但因人而异。API 速度：这次没有推出 Ultrafast 档，但 Standard 和 Fast 都快了 25%。",
    why: "几条直接关系到怎么用：视频从哪来、视频理解怎么开、Persistent 模式在 API 里怎么用。",
    bg: "Persistent 模式：给模型一段时间窗口持续完成任务的模式。",
    links: [
      { title: "线程首帖", site: "X · @charlierguo", href: "https://x.com/charlierguo/status/2131872357224681683" },
      { title: "视频由代码制作", site: "X · @charlierguo", href: "https://x.com/charlierguo/status/2131872358478815379" },
      { title: "Persistent 与 /goal", site: "X · @charlierguo", href: "https://x.com/charlierguo/status/2131872365437145594" },
      { title: "API 中的 Persistent", site: "X · @charlierguo", href: "https://x.com/charlierguo/status/2131872367056216456" },
      { title: "dkundel 转发", site: "X · @dkundel", href: "https://x.com/dkundel/status/2131900336273322057" },
    ],
  },
];

const prompts: Item[] = [
  {
    id: "dim-prompts", who: "@Dimillian", tags: ["一手亲历"],
    title: "Dimillian 的写实引擎提示词：初始提示、HDR 对比、纠偏、bodycam",
    take: "线程里公开了初始提示词和三条后续指令。初始提示词交代了场景、光线目标、参考真实照片和交付节奏；后续指令展示了怎么用短句精确纠偏。",
    why: "可以对照看：先给足场景与目标，再用一两条具体指令调整，而不是笼统地说「再真实一点」。",
    code: [
      { text: "Build me the most photorealistic first-person experience you can get running in a browser. I want to see how far we can push a custom global illumination system with HDR in a custom made engine that run in the browser. \n\nI’m imagining an abandoned municipal swimming pool. It’s been empty for years. Broken tiles, graffiti, a little water left in the deep end, traces of people who’ve been living there. It’s filthy. But outside it’s a beautiful sunny day, late in the afternoon. Low sunlight comes through the broken windows and holes in the roof. I want to see it hit the wet tiles and light up a wall the sun never touches.\n\nI want to feel like I’m walking through this place with a body camera. Let me walk right up to things, look down at my feet and turn around. The view back into the room should be just as convincing as the opening shot.\n\nStudy real photos for scale, materials and light. Build the scene in code. Work out what you can bake ahead of time and what needs to react as I move.\n\nStart with one room. Give me a local link as soon as I can walk around.", note: "初始提示词（Persistent 模式）。中文对照：做一个能在浏览器里运行、尽可能照片级真实的第一人称体验，看自定义引擎里的 HDR 全局光照能推到什么程度。场景是废弃多年的公共泳池：碎瓷砖、涂鸦、深水区残留的水、有人住过的痕迹。室外是晴朗的傍晚，低角度阳光穿过破窗和屋顶的洞，照在湿瓷砖上，并照亮一面太阳照不到的墙。要像戴着 body camera 走进去，能走近物体、低头看脚、转身，回望房间的画面要和开场一样可信。研究真实照片来确定比例、材质和光线；用代码搭建场景；判断哪些可以提前烘焙、哪些要随移动实时反应。先做一个房间，能走动时尽快给出本地链接。" },
      { text: "Is there a way to improve the contrast even more with hdr, like I look in the light and then I see darker in the dark for a bit, see what I mean?", note: "中文对照：能不能用 HDR 把对比再加强一些，比如我看向亮处之后，再看暗处会有一小会儿更暗，明白我的意思吗？" },
      { text: "Keep the camera and exposure fixed. Change the sunlit floor from blue to red and recompute the bounced light. Show me the shaded wall with the floor out of frame.", note: "纠偏示例。中文对照：保持相机和曝光不变。把阳光照到的地面从蓝色改成红色，重新计算反弹光。给我看阴影中的墙，地面不入画。" },
      { text: "Can we make it feel more visceral, like I’m actually wearing a body cam? Give the lens a slight curve at the edges, with slightly colder, more exaggerated colors. Do you see what I mean?", note: "bodycam 效果。中文对照：能不能让它更有临场感，像我真的戴着 body cam？让镜头边缘略微弯曲，颜色稍冷、更夸张一些。明白我的意思吗？" },
    ],
    links: [
      { title: "初始提示词", site: "X · @Dimillian", href: "https://x.com/Dimillian/status/2132153155500626256" },
      { title: "HDR 对比", site: "X · @Dimillian", href: "https://x.com/Dimillian/status/2132153161859416371" },
      { title: "纠偏", site: "X · @Dimillian", href: "https://x.com/Dimillian/status/2132153159678111885" },
      { title: "bodycam", site: "X · @Dimillian", href: "https://x.com/Dimillian/status/2132153163817914630" },
    ],
  },
  {
    id: "eian-delegate", who: "@EianLu", tags: ["一手亲历"],
    title: "EianLu：不会写提示词就完全放权给模型（代码短片）",
    take: "Eian 说 GPT 6.3 Astra 出视频的能力得到巨大提升，想做惊艳的视频又不太会写提示词时，最好的办法是完全放权给模型。",
    why: "用「先想 3 个方向、交付前找最弱的 3 处、再问自己还能改什么」逼模型自我打磨，并写明完成标准。",
    code: [
      { text: "以【主题】为题，创作一支约 【时长】秒,16:9画幅的代码短片。完全按你自己的审美来：风格、配色、镜头语言、节奏、叙事结构都由你来决定。\n\n注意！我不想要四平八稳的作品，我想看你真心觉得好看的东西。请把它当成你的代表作来做，并且拿出你的全部水平，用心打磨。\n\n创作过程：\n1. 先构思 3 个风格完全不同的方向，各用一两句话描述，选出你最想做的那个，说明为什么\n2. 做出初版后不要急着交付。完整播放一遍，找出最弱的 3 个地方（比如平淡的段落、廉价的效果、生硬的转场），然后改好。\n3. 再问自己一句：\"如果再给我一天时间，我还会改什么？\"得出结论后立马就改掉。\n\n技术要求：\n- 输出单个 HTML 文件，浏览器直接打开就能播放，Canvas / WebGL / Three.js 都可以。\n- 要有段落和起承转合，不要从头到尾只循环一个效果。\n完成标准：最终版本你自己完整播放过，没有卡顿、穿帮、文字溢出和节奏拖沓，而且是你愿意署名的作品。\n最后用几句话讲讲你的创作思路，再说说你在打磨过程中改掉了什么。", note: "原文为中文，照录。" },
    ],
    links: [
      { title: "原帖", site: "X · @EianLu", href: "https://x.com/EianLu/status/2131977421910168034" },
    ],
  },
  {
    id: "svg-prompt", who: "@op7418", tags: ["一手亲历"],
    title: "歸藏：SVG 矢量科普动画提示词",
    take: "歸藏让 6.3 总结了一段矢量科普动画提示词，说可以直接取用。他说明这只保证画面 OK，节奏和内容可以自己定义，节奏有问题可以让它改。",
    why: "把参考风格、构图层次、曲线要求和自检步骤写在一段里；把「【换成你想问的问题】」换成自己的题目即可。",
    code: [
      { text: "帮我做一条几十秒的矢量科普动画，讲清楚「【换成你想问的问题】」。可以参考 Kurzgesagt 讲故事的方式，结合 Yukai Du 的插画质感和 Ordinary Folk 的动效。具体怎么画、怎么讲，你根据题材来发挥。从一个让人好奇的情境开场，讲完原理再回到这一刻，让观众亲眼看到它改变了什么。最精彩的一幕要能当封面。前景从画边错落探入，中景留足空间让主角和环境互动，远景用两三层明暗拉开距离。镜头横移时近快远慢。自然轮廓用三次贝塞尔曲线勾勒，平滑接点保持相切。重复细节沿曲线按弧长排布，大小和间距随透视变化。纹理贴着形体走，颗粒随明暗有疏密。最难讲的那段，关掉字幕看一遍，从原理到结果，能不能一路看清它是怎么变的？中间有跳步，就把它接起来。先挑几个精彩镜头连成小样。放大两倍慢放，检查曲线接缝、细节错位和动作衔接。咱们看完一起调，再做整片。", note: "原文为中文，照录。" },
    ],
    links: [
      { title: "文章帖", site: "X · @op7418", href: "https://x.com/op7418/status/2132042011633144070" },
    ],
  },
  {
    id: "happywan", who: "@aimikoda", tags: ["一手亲历"],
    title: "aimikoda：HappyWan / Seedance 2.5 角色展示长镜头提示词",
    take: "aimikoda 分享一段用于 HappyWan / Seedance 2.5 的角色展示提示词：45 秒一镜到底，镜头高速环绕角色。",
    why: "写法上把角色一致性、镜头轨迹、与动作同步、结尾构图和禁止项分开写，适合改成自己的角色。",
    code: [
      { text: "Use @[character ref] as the exact and only appearance reference for the character. Preserve the face, hairstyle, body proportions, outfit, accessories, materials, colors and overall visual style exactly.\n\nCreate an extremely kinetic and cinematic character showcase in a seamless, minimal three-dimensional space. The character is fully formed from the beginning.\n\nThe character performs a continuous, evolving choreography of distinctive and visually striking poses. Sharp body turns, fluid weight shifts, expressive arm movements, deliberate hand gestures, dynamic footwork, shoulder rotations, head tilts and changes in gaze. Every pose flows naturally into the next. Adapt the choreography to the character's personality, appearance and existing accessories. Hair and clothing react dynamically to physical momentum.\n\nBegin immediately with a high-speed ground-level camera sweep past the character's feet, spiraling upward around the body into a dramatic full-body composition. As the character shifts weight and changes pose, the camera abruptly redirects into an extreme Dutch-angle counter-orbit, rapidly closing the distance toward the face before sweeping past the shoulder.\n\nContinuously alternate between explosive acceleration, precise reframing, momentary compositional emphasis and immediate redirection. Combine high-speed orbital sweeps, worm's-eye rises, overhead dives, tight corkscrew trajectories, aggressive push-ins, rapid pullbacks, lateral fly-bys and dramatic perspective shifts.\n\nSynchronize camera trajectories with the character's movements. Counter-orbit against body rotations, accelerate along extended limbs, sweep beneath expressive gestures and reverse direction as the character changes orientation. Use opposing movements to generate intense parallax and exaggerated spatial depth.\n\nExplore the character from constantly evolving perspectives. Rapidly transition between full-body silhouettes, extreme low-angle portraits, overhead compositions, profile views, intimate facial close-ups and macro details of the eyes, hands, hair, clothing and accessories. Approach surfaces at high speed, skim past intricate details and immediately pull away into expansive compositions.\n\nThe character actively interacts with the moving camera, following it with their eyes, turning toward it, looking away and reconnecting through unexpected angles. Alternate between elegant, powerful, playful, mysterious and confident poses as appropriate to the character's personality. Maintain expressive facial animation and natural physical transitions.\n\nUse brief moments of compositional clarity to emphasize particularly striking poses, followed by sudden bursts of camera acceleration. Never linger unnecessarily. Camera speed remains exceptionally high, with controlled deceleration only when needed to establish a strong composition.\n\nContinuously reinvent the spatial relationship between the character and the camera. Vary orbital radius, rotational direction, elevation, proximity, camera roll and movement intensity. Avoid predictable circular paths and repeated compositions. Every movement reveals a new aspect of the character's design or personality.\n\nGradually escalate the complexity and intensity of the choreography. Combine rapid character turns with opposing camera spirals, sweeping gestures with extreme perspective changes and expressive poses with dramatic close-range fly-bys. Maintain relentless visual variety throughout the entire 45 seconds.\n\nFinish with an explosive low-to-high counter-orbit, a rapid close-up sweep across the character's face and a dramatic pullback into a powerful full-body hero composition. The character strikes a distinctive signature pose and establishes direct eye contact with the camera at peak momentum.\n\nOne continuous, uninterrupted shot. Extremely fast camera choreography, expressive character animation, seamless spatial transitions, powerful parallax and precise composition. Preserve exact character identity and anatomical consistency from every angle.\n\nNo cuts, no slow motion, no repetitive turntable rotation, no prolonged static poses, no passive mannequin behavior, no random camera shake, no teleportation, no morphing, no duplicated limbs, no extra props, no character redesign, no text, no logos and no background music.", note: "中文对照：以角色参考图作为唯一外观依据，严格保持脸、发型、体型、服装和配色；在简洁的三维空间里做一段极具动感的角色展示，角色连续变换姿态；镜头从贴地高速掠过开始，螺旋上升，不断在环绕、俯冲、推拉、侧向飞掠之间切换，并与角色动作反向配合制造视差；逐步加强编排强度，持续 45 秒；以低到高的反向环绕、面部快速扫过和拉远到全身英雄构图收尾；全程一镜到底；禁止剪切、慢动作、转盘式旋转、变形、多余肢体、文字、logo 和背景音乐等。" },
    ],
    img: [
      { src: "asset:aimikoda-happywan-2.jpg", alt: "aimikoda 帖子配图", ratio: "768/1536" },
    ],
    links: [
      { title: "原帖", site: "X · @aimikoda", href: "https://x.com/aimikoda/status/2132052401653711352" },
    ],
  },
  {
    id: "lie-prompt", who: "@aimikoda", tags: ["一手亲历"],
    title: "aimikoda：「测谎仪」视频提示词（在 ChatGPT 里生成视频）",
    take: "aimikoda 补充说，之前的「测谎仪」不是一个 app，而是在 ChatGPT 里生成的视频：GPT-6.3 Astra 逐帧分析画面，追踪面部动作、头部位置、音高、说话节奏、重复和停顿。他公开了提示词，说自己只用自然语言描述需求，迭代几次得到结果。",
    why: "展示了用 6.3 做「分析界面 + 视频」的写法，其中要求绝不编造测量值或欺骗概率，证据不足时显示「Inconclusive」。",
    code: [
      { text: "Turn the attached interview into a cinematic AI-powered lie detector video. Analyze the actual footage frame by frame using computer vision, facial tracking, optical flow and acoustic signal processing.\n\nTrack facial expressions, eye movements, head position, mouth movements, vocal pitch, intensity, speech rhythm, hesitations and repetitions. Establish the speaker’s baseline and calculate measurable percentage deviations.\n\nCreate a sophisticated forensic analysis interface with the original interview occupying roughly 70% of the screen, a live analysis panel on the right and a synchronized audio waveform with numbered event markers along the bottom. Include facial tracking markers, magnified eye and mouth regions, animated gauges, live measurements and English subtitles.\n\nWhenever you detect a significant behavioral change, interrupt the interview with a 4-second analytical replay. Zoom into the relevant area, replay it in slow motion and freeze the frame. Highlight the exact movement, display the corresponding quote, measured values, a synchronized graph and possible psychological explanations. Automatically resume the interview with a visible countdown.\n\nEnd with a dedicated FINAL VERDICT screen featuring the speaker’s portrait, key statements, strongest observations and an evidence-based deception assessment. Never fabricate measurements or deception probabilities. Display “Inconclusive” when the evidence is insufficient.\n\nTrim unnecessary opening footage, keep the speaker prominent and preserve the original dialogue. Add subtle cinematic interface sounds.\n\nBuild everything programmatically and render the finished video directly as a 1920×1080 H.264 MP4 with an English interface.", note: "中文对照：把附带的访谈做成电影感的 AI 测谎视频，逐帧用计算机视觉、面部追踪、光流和声学分析处理；追踪表情、眼神、头部和嘴部动作、音高、强度、语速、犹豫和重复，建立说话人基线并计算偏差百分比；界面约 70% 放原片，右侧实时分析面板，底部同步波形和事件标记；出现明显行为变化时插入 4 秒慢放回放；结尾给出 FINAL VERDICT 画面，证据不足时显示「Inconclusive」；最后直接渲染为 1920×1080 H.264 MP4。" },
    ],
    links: [
      { title: "原帖", site: "X · @aimikoda", href: "https://x.com/aimikoda/status/2132230451372679647" },
      { title: "昨天的测谎仪原帖", site: "X · @aimikoda", href: "https://x.com/aimikoda/status/2131560823101546625" },
    ],
  },
];

const hot: Item[] = [
  {
    id: "typing", who: "@op7418", tags: ["一手亲历"],
    title: "歸藏的「凭打字声还原文字」实验：几经反转",
    take: "歸藏先发帖说「GPT-6.3 Astra 真能根据打字的声音判断正在打什么字！」。随后有朋友怀疑它读取了电脑上的内容，他把音频发给另一个朋友，两个朋友都无法复现，于是说 6.3 在这个任务上有可能作弊。之后他把详细日志发给 Gemini 审查，Gemini 说 6.3 Astra 没作弊，是通过立体声定位、波形相关性聚类和汉语拼音替换密码破译做出来的。他公开了 Gemini 总结的算法提示词，两位朋友用了以后都猜中了一些内容，Fable 猜中的比较多，6.3 Astra 猜中了一些。最后他写道：「我问了一下当时那个现成的模型，他说他没有读我的信息，但是参考了 6.3 test 这个文件夹名字，所以补了一些信息，达到了这么高的准确率」。他还提醒，录音效果也影响准确性，比如经微信压缩、立体声被去掉。同一串测试里，他试了读唇语：完全没有声音的视频，90 个字里猜出 40 个字，他说成功率是 44%。",
    why: "这是一次少见的、作者自己公开复盘的能力测试，提醒看到「惊艳演示」时要看复现条件。",
    img: [
      { src: "asset:op7418-typing-thumb.jpg", alt: "歸藏打字声实验视频封面", ratio: "16/9" },
    ],
    links: [
      { title: "原帖", site: "X · @op7418", href: "https://x.com/op7418/status/2132000510773432730" },
      { title: "怀疑作弊", site: "X · @op7418", href: "https://x.com/op7418/status/2132026916198871121" },
      { title: "Gemini 审查", site: "X · @op7418", href: "https://x.com/op7418/status/2132045288743567767" },
      { title: "算法提示词", site: "X · @op7418", href: "https://x.com/op7418/status/2132049095938502717" },
      { title: "朋友试用结果", site: "X · @op7418", href: "https://x.com/op7418/status/2132057296339616066" },
      { title: "文件夹名说明", site: "X · @op7418", href: "https://x.com/op7418/status/2132059144991764873" },
      { title: "读唇语", site: "X · @op7418", href: "https://x.com/op7418/status/2132013465883787667" },
    ],
  },
  {
    id: "handwriting", who: "@dotey（引用 @saad_im5）· @momoai_daily · @EianLu", tags: ["一手亲历", "转述"],
    title: "从书写视频还原笔迹：多人复现，Fable 5.2 也能做",
    take: "saad_im5 称给 Astra 6.3 一段自己写字的视频，画面里没有纸、笔尖和任何字，它靠手部动作和笔划纸的声音还原了写下的内容，连大小写都对了。宝玉引用并说这个案例不错。momoai_daily 复现：第一次没录进书写声音，Astra 只能认出「X」和「牛逼」两个字；第二次在安静处录制，「它直接把我的笔迹还原了 80%」。EianLu 拿没有原生音视频理解的 Claude Fable 5.2 做同样的实验：它逐帧追踪笔杆尾端和笔身运动，反推被挡住的笔尖位置，算出俯角约37度；靠写代码分析声音频谱，用笔划纸的沙沙声区分落笔和抬笔；从发视频到交回结果 30 分钟，答案完全正确。宝玉还由这个案例联想到 lamphone attack：通过灯泡表面随声音产生的振动被动还原语音。",
    why: "同一类能力被多人复现，说明不只是个例；Fable 的做法说明这类任务不一定需要原生听觉。",
    links: [
      { title: "saad_im5 原帖", site: "X · @saad_im5", href: "https://x.com/saad_im5/status/2131861614479769869" },
      { title: "宝玉引用", site: "X · @dotey", href: "https://x.com/dotey/status/2131960812033995249" },
      { title: "momoai_daily 复现", site: "X · @momoai_daily", href: "https://x.com/momoai_daily/status/2132025236170408013" },
      { title: "EianLu 的 Fable 5.2 实验", site: "X · @EianLu", href: "https://x.com/EianLu/status/2132068262695571967" },
    ],
  },
  {
    id: "voices", who: "@dotey · @emilkowalski · @a1pha1nthefog（@dotey 转发）· @OfficialLoganK", tags: ["一手亲历"],
    title: "圈内声音：6.3 到底强在哪、值不值得兴奋",
    take: "有人把 6.3 换成主力，也有人觉得 Opus 5.5 用起来更聪明；有人批评大量演示空洞，也有人提醒别把 AI 用来堆 slop。",
    why: "演示刷屏之后，评价开始分化，分歧集中在「印象深刻」和「真正好用、有创意」之间。",
    voices: [
      { side: "换成主力（宝玉）", quote: "「GPT-6.3 Astra 和 Opus 5.5 差不多的价格（ChatGPT Pro 订阅的 3 倍用量），但是有 Fable 5.2 差不多的智能，我已经把它代替 Opus 5.5 换成了目前主力模型。」", cite: "@dotey" },
      { side: "保留意见（emilkowalski）", quote: "“Opus 5.5 still feels more clever to me, I can't describe it but the feeling of using it is just better.”（Opus 5.5 对我来说仍然感觉更聪明，说不清，但用起来的感觉就是更好。）", cite: "@emilkowalski" },
      { side: "批评演示（a1pha1nthefog，宝玉转发）", quote: "「怎么会有这么多空洞无趣的案例，要么是复刻了某某，要么是重制了某某。光是 FPS 就看了不下 10 个，而且都是老模式。」", cite: "@a1pha1nthefog" },
      { side: "提醒（OfficialLoganK）", quote: "“One of the biggest traps using AI is that you end up shipping more slop instead of 10xing the quality + craft of your work.”（用 AI 最大的陷阱之一，是你最终交付了更多 slop，而不是把作品的质量和工艺提升 10 倍。）", cite: "@OfficialLoganK" },
    ],
    links: [
      { title: "宝玉", site: "X · @dotey", href: "https://x.com/dotey/status/2131954777752027375" },
      { title: "emilkowalski", site: "X · @emilkowalski", href: "https://x.com/emilkowalski/status/2132112274055627240" },
      { title: "a1pha1nthefog", site: "X · @a1pha1nthefog", href: "https://x.com/a1pha1nthefog/status/2132145163577197029" },
      { title: "宝玉转发", site: "X · @dotey", href: "https://x.com/dotey/status/2132203280403210446" },
      { title: "OfficialLoganK", site: "X · @OfficialLoganK", href: "https://x.com/OfficialLoganK/status/2132190247186489765" },
    ],
  },
];

const save: Item[] = [
  {
    id: "spritekit", who: "@twostraws（@Dimillian 转发）", tags: ["一手亲历"],
    title: "twostraws：让 6.3 用 24 小时从零复刻 SpriteKit，花费约 $40",
    take: "Hacking with Swift 的 Paul Hudson 一时兴起，让 GPT 6.3 Astra 从零复刻整个 SpriteKit 框架，底层用 Metal。他的要求很苛刻：像素级一致，与 SpriteKit 零像素差异；功能（含物理）全部对齐；数万个测试；支持 iOS、iPadOS、macOS、tvOS 和 visionOS。24 小时后完成。他说自己没有打断，也基本没有引导，只是设定他认为「absurdly precise」（苛刻到离谱）的目标，开 persistent 模式，让它在 SpriteKit 里写大量测试作为对照，然后放着跑 24 小时。今天他试了十几个自己的旧 SpriteKit 游戏，「they all worked first time」（全部首次运行成功）；总花费是他 GPT 6.3 每周额度的 80%，约 $40。这些都是作者自述。",
    why: "写清了长任务的做法：目标定得极精确、用测试做对照、交给 persistent 模式长时间跑，适合收藏参考。",
    bg: "SpriteKit：Apple 的 2D 游戏框架。Metal：Apple 的底层图形 API。",
    links: [
      { title: "原帖", site: "X · @twostraws", href: "https://x.com/twostraws/status/2132117798201475167" },
      { title: "Dimillian 转发", site: "X · @Dimillian", href: "https://x.com/Dimillian/status/2132157817133928835" },
    ],
  },
  {
    id: "taohuayuan", who: "@dotey", tags: ["一手亲历"],
    title: "宝玉用 6.3 重做《桃花源记》，公开在线地址和源码",
    take: "宝玉用 GPT 6.3 Astra 重做了《桃花源记》，说效果好的不是一点点，当然消耗的算力也更多，来来回回改了很多次，加了很多细节，比如落英缤纷、游鱼、鸡犬、耕牛、牧童、凉亭等等。在线地址和项目源码都已公开。",
    why: "可以对照他之前用 Opus 5.5 做的版本看差别，源码可直接参考。收藏 613。",
    img: [
      { src: "asset:dotey-taohuayuan-thumb.jpg", alt: "宝玉《桃花源记》视频封面", ratio: "16/9" },
    ],
    links: [
      { title: "原帖", site: "X · @dotey", href: "https://x.com/dotey/status/2131909617349480880" },
      { title: "在线地址", site: "jimliu.github.io", href: "https://jimliu.github.io/taohuayuan/" },
      { title: "项目源码", site: "GitHub · JimLiu/taohuayuan", href: "https://github.com/JimLiu/taohuayuan" },
    ],
  },
  {
    id: "yuanmingyuan", who: "@Khazix0918", tags: ["一手亲历"],
    title: "卡兹克：用 6.3 重建圆明园的过程截图，以及渲染带来的硬件压力",
    take: "卡兹克晒出用 GPT-6.3 Astra 重建圆明园影片的「冰山一角」：图 1 左边是渲染静帧，右边是实拍；图 2 是海晏堂十二铜首。他还说，为了给 6.3 做 3D 和渲染已经配了很多卡，渲染勉强跟得上，但又卡在存储上，被迫又买了 4T 的固态；很多人问为什么不用渲染农场，因为根本没法用，6.3 用渲染的节点太碎。",
    why: "除了效果，也给出了这类重度 3D 工作对本地硬件的实际要求。",
    img: [
      { src: "asset:khazix-yuanmingyuan-0.jpg", alt: "圆明园渲染静帧与实拍对比", ratio: "1480/431" },
      { src: "asset:khazix-yuanmingyuan-1.jpg", alt: "海晏堂十二铜首", ratio: "980/574" },
    ],
    links: [
      { title: "圆明园截图", site: "X · @Khazix0918", href: "https://x.com/Khazix0918/status/2132052702209425580" },
      { title: "硬件压力", site: "X · @Khazix0918", href: "https://x.com/Khazix0918/status/2132033090902229031" },
    ],
  },
  {
    id: "atlas", who: "@emollick", tags: ["一手亲历"],
    title: "emollick：让 6.3 遍历 1,012 个 NAICS 行业，设想 AI 如何改变它们",
    take: "Ethan Mollick 说，很多创业者在向各行业卖 AI 产品，但真正用 AI 改造行业本身的人更少。他让 GPT-6.3 Astra 遍历 1,012 个 NAICS 行业，设想它们如何被 AI 改变，做成了一个可浏览的「An Industrial Atlas」。他说并非每个设想都好，但可以启发思考。",
    why: "一个把模型用于行业研究头脑风暴的现成例子，网站可直接浏览。收藏 402。",
    bg: "NAICS：北美行业分类体系。",
    img: [
      { src: "asset:emollick-industries-0.jpg", alt: "An Industrial Atlas 网站截图", ratio: "2048/1346" },
    ],
    links: [
      { title: "原帖", site: "X · @emollick", href: "https://x.com/emollick/status/2132220571727618099" },
      { title: "An Industrial Atlas", site: "industrial-atlas.netlify.app", href: "https://industrial-atlas.netlify.app/" },
    ],
  },
];

const outRows = [
  { title: "@_mnat_：用 6.3 Astra 物理模拟《Beat It》吉他独奏，浏览器里实时运行", detail: "作者称 Astra 逆向还原了吉他音色，并近似还原了录音室演奏的指法，泛音、推弦和摇把都表现得很好，提供在线试玩。入选原因：OpenAI 开发者账号 @OpenAIDevs 转发了它。互动数（2026-12-14 06:45 北京时间）：点赞 5020 · 收藏 2805 · 转发 514 · 引用 182 · 回复 223 · 浏览 487384。没有更早的快照，按发布约 18.9 小时后的互动判断。", href: "https://x.com/_mnat_/status/2131961432640258138" },
  { title: "@rileybrown：测试 6.3 Astra 的视觉理解，再让它解释自己是怎么做到的", detail: "作者说 02:22 开始的解释部分最精彩。入选原因：你关注的 @dkundel 转发了它，@OpenAIDevs 也转发了它。互动数（2026-12-14 06:45 北京时间）：点赞 1590 · 收藏 1089 · 转发 115 · 引用 55 · 回复 101 · 浏览 103592。没有更早的快照，按发布约 8.6 小时后的互动判断。", href: "https://x.com/rileybrown/status/2132117315500249128" },
  { title: "@morriszdweck：发布 Minico M2，可在笔记本上运行的 1.7B 推理模型", detail: "作者介绍：三档推理强度 low、high（默认）、max；Q4_K_M GGUF 1.10 GB，在无风扇 MacBook Air M5 上用 llama-bench 测得约 99 tokens/s；可在浏览器运行，另有 594 MB 的 Flash 版本；开放权重。入选原因：关键词搜索找到的发布帖，关注和列表里没有出现。互动数（2026-12-14 06:45 北京时间）：点赞 1228 · 收藏 1209 · 转发 81 · 引用 12 · 回复 47 · 浏览 64444。没有更早的快照，按发布约 19.7 小时后的互动判断。", href: "https://x.com/morriszdweck/status/2131948617267302502" },
];

const recs = [
  { title: "@leaf_sanren", detail: "连续分享可照做的 AI 视频与数字人教程：长文《GPT 6.3 + Google Flow + Colab 零成本做数字人》给出完整步骤和翻车记录；另一条整理了 10 个适合喂给 6.3 做视频的 GitHub 仓库 skill，以及他针对老 Intel Mac 的 4 条低成本 3D 渲染方案。由你关注的 @Lonely__MH 引用其数字人长文、@dotey 转发其《花少2》逐帧拆解帖带出。" },
];

const toc = [
  { label: "今日要点", id: "top" }, { label: "AI", id: "ai" }, { label: "教程与干货", id: "tut" }, { label: "提示词与命令", id: "prompts" },
  { label: "热点", id: "hot" }, { label: "值得收藏", id: "save" }, { label: "圈外热帖", id: "outside" }, { label: "推荐关注", id: "recs" },
  { label: "今日可动手", id: "todo" }, { label: "小结", id: "wrap" },
];


export default function App() {
  return (
    <Page title="X 早报 · 2026-12-14" lang="zh-Hans" width="column" summary={"过去 24 小时你关注的账号和 AI 列表里值得学的内容：6.3 Astra 的 3 倍用量确认永久、OpenAI 征集常识反馈，Dimillian 的写实引擎起步线程、歸藏的提示词大全与打字声实验的反复，以及 twostraws 用 6.3 复刻 SpriteKit。"}>
      <TableOfContents items={toc} />
      <Section id="top" heading="今日要点">
        <BulletList items={[
          "6.3 Astra 的 3 倍用量被 Tibo 确认为永久；Arena 估算，200 美元的 ChatGPT Pro 每月可跑 2,650 个 Agent Arena 任务，6.2 时为 982 个。",
          "OpenAI 的 @ericmitchellai 征集 6.3 没听懂意思、缺乏常识的案例，sama 和 Dimillian 转发，gdb 引用。",
          "Dimillian 公开写实引擎项目的起步线程：初始提示词、过程中保持在环、几种纠偏说法（收藏 679）。",
          "歸藏发布《藏师傅的 6.3 Astra 玩法和提示词大全》（收藏 444）；他的「凭打字声还原文字」实验几经反转，最后模型称参考了文件夹名「6.3 test」。",
          "twostraws 让 6.3 在 persistent 模式下跑 24 小时，从零复刻 SpriteKit，称十几个旧游戏首次运行全部通过，花费约 $40。",
        ]} />
      </Section>
      <Section id="ai" heading="AI">{ai.map(card)}</Section>
      <Section id="tut" heading="教程与干货">{tut.map(card)}</Section>
      <Section id="prompts" heading="提示词与命令">{prompts.map(card)}</Section>
      <Section id="hot" heading="热点">{hot.map(card)}</Section>
      <Section id="save" heading="值得收藏">{save.map(card)}</Section>
      <Section id="outside" heading="圈外热帖" caption="作者不在你的关注里。互动数为 2026-12-14 06:45（北京时间）抓取值；这些帖子没有更早的快照，按发布时长与互动量判断。">
        <Rows rows={outRows.map((r) => ({ title: r.title, detail: r.detail }))} />
        <Image src="asset:mnat-beatit-thumb.jpg" alt="_mnat_ 的《Beat It》吉他独奏模拟视频封面" ratio="1200/1011" caption="@_mnat_ 视频封面" />
        <Image src="asset:rileybrown-visual-thumb.jpg" alt="rileybrown 的视觉理解测试视频封面" ratio="16/9" caption="@rileybrown 视频封面" />
        <Image src="asset:minico-m2-thumb.jpg" alt="Minico M2 发布视频封面" ratio="16/9" caption="@morriszdweck 视频封面" />
        <LinkCards links={outRows.map((r) => ({ title: r.title.split("：")[0] + " 原帖", site: "X", href: r.href }))} />
      </Section>
      <Section id="recs" heading="推荐关注" caption="仅为建议，是否关注由你决定。">
        <Rows rows={recs} />
        <LinkCards links={[
          { title: "@leaf_sanren 主页", site: "X", href: "https://x.com/leaf_sanren" },
          { title: "leaf_sanren：零成本做数字人长文", site: "X · @leaf_sanren", href: "https://x.com/leaf_sanren/status/2132104281272861177" },
          { title: "leaf_sanren：10 个 GitHub 仓库 skill", site: "X · @leaf_sanren", href: "https://x.com/leaf_sanren/status/2132002579710132302" },
        ]} />
      </Section>
      <Section id="todo" heading="今日可动手">
        <BulletList items={[
          "照 Dimillian 的写法，给 6.3 一个写实场景任务：先用一段写清场景、光线和交付节奏的初始提示词，运行中尽早要截图纠偏。",
          "试 Eian 的「完全放权」代码短片提示词，替换【主题】和【时长】，看模型自选方向和自我打磨的效果。",
          "打开 emollick 的 An Industrial Atlas，找你所在的行业，看 6.3 设想了哪些改变。",
        ]} />
      </Section>
      <Section id="wrap" heading="小结">
        <BulletList items={[
          "6.3 的讨论进入「怎么用好」阶段：用量确认为永久，官方开始征集常识和理解上的问题。",
          "实用内容集中在工作流和提示词：Dimillian 的起步线程、歸藏的提示词大全、Eian 的放权提示词。",
          "歸藏的打字声实验说明，惊艳演示需要看复现条件；模型自己称参考了文件夹名。",
          "twostraws 的 SpriteKit 复刻和宝玉的《桃花源记》都公开了做法或源码，适合对照学习。",
          "评价开始分化：有人换 6.3 当主力，也有人觉得 Opus 5.5 更聪明，或批评演示空洞。",
        ]} />
      </Section>
    </Page>
  );
}
