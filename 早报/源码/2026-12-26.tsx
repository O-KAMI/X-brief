import { Page, Section, Text, CodeBlock, BulletList, Image, Status, LinkCards, Rows, Fragment, TableOfContents, Quote } from "grok/canvas";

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
        <Quote key={v.href} cite={v.who}>{v.line}</Quote>
      ))}
      {(it.code || []).map((c, i) => (
        <Fragment key={i}>
          <CodeBlock maxHeight={360}>{c.text}</CodeBlock>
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
  { id: "rec", label: "推荐关注" },
  { id: "todo", label: "今日可动手" },
  { id: "end", label: "小结" },
];

const ai: Item[] = [
  {
    id: "ling",
    who: "@AntLingAGI",
    tags: ["官方"],
    bulou: true,
    title: "蚂蚁集团开源 Ling-3.3-flash",
    take: "官方宣布开源 Ling-3.3-flash：原生多模态 MoE，总参数 560B，每个 token 激活 25B，上下文 100 万 token，MIT 协议，API 即将推出。同一线程还写了相对 Ling-3.2-flash 的变化，并同时开源面向长时间任务的终端编程智能体 Ling-Harness。",
    why: "关注和列表里没有出现这条。权重放在 Hugging Face 和 ModelScope，模型卡写了 SGLang 和 vLLM 的上手方式。",
    bg: "MoE：混合专家模型，每次只激活一部分参数。Ling-Harness：帖中称为面向长时间任务的终端编程智能体。",
    links: [
      { title: "Ling-3.3-flash 发布帖", site: "X · @AntLingAGI", href: x("AntLingAGI", "2136548667024883920") },
      { title: "Ling-Harness", site: "GitHub", href: "https://github.com/inclusionAI/Ling-Harness" },
      { title: "模型权重", site: "Hugging Face", href: "https://huggingface.co/inclusionAI/Ling-3.3-flash" },
    ],
    img: [{ src: "asset:ling-flash.jpg", alt: "Ling-3.3-flash 与其他模型的基准对比表", ratio: "1926/2048", caption: "@AntLingAGI 配图：基准对比表" }],
  },
  {
    id: "ag-lang",
    who: "@antigravity",
    tags: ["官方"],
    title: "Antigravity 界面支持 30 种语言，含简体中文",
    take: "官方说 Antigravity 桌面应用界面现已支持 30 种语言。启动时自动匹配系统语言，包括日语、韩语、西班牙语、葡萄牙语、简体和繁体中文、法语、德语、印地语、越南语等。可在 Settings > Appearance > Language 随时切换，无需重启。",
    why: "中文界面可以直接用。op7418 引用说终于支持简体中文；dotey 引用说支持 30 种语言，包括中文。",
    links: [
      { title: "Antigravity 发布帖", site: "X · @antigravity", href: x("antigravity", "2136339492994711864") },
      { title: "op7418 的引用", site: "X · @op7418", href: x("op7418", "2136359269536874540") },
      { title: "dotey 的引用", site: "X · @dotey", href: x("dotey", "2136361202724860162") },
    ],
    img: [{ src: "asset:antigravity-lang.jpg", alt: "Antigravity 多语言界面演示封面", ratio: "1200/675", caption: "@antigravity 演示封面" }],
  },
  {
    id: "ag-quota",
    who: "@_mohansolo",
    tags: ["一手亲历"],
    title: "Antigravity 上的 Gemini 额度做了圣诞重置",
    take: "作者说圣诞重置了 Antigravity 上的 Gemini 额度，并改了重置机制：每周刷新时间不变。如果额度本来几天后才刷新，现在也照旧。dotey 引用：「Antigravity Reset了，圣诞节快乐」。",
    why: "用 Antigravity 的人可以直接看额度是否已经回来，以及下周刷新时间有没有被改掉。",
    links: [
      { title: "额度重置说明", site: "X · @_mohansolo", href: x("_mohansolo", "2136233307503525904") },
      { title: "dotey 的引用", site: "X · @dotey", href: x("dotey", "2136240217296355517") },
    ],
  },
];

const tut: Item[] = [
  {
    id: "rig",
    who: "@op7418",
    tags: ["一手亲历"],
    title: "用 6.3 Astra 做人形精细建模和动作绑定",
    take: "作者说尝试用 6.3 Astra 做人形精细建模和动作绑定，没想到真的可以。流程是：生成参考图，再生成 360 度视频并拆帧做 3D 建模；用 GPT-Image 重绘材质并展开 UV，有两套 UV；骨骼绑定为 2968 个可编辑对象、131 万个三角面、167 根骨骼；再按视频绑定动作，做物理模拟和打击浮尘，并用 Codex 新的音效生成补走路、打击和电机音效。他说只用了 Blender 和 GPT-image 生成 UV 贴图，没有用类似 Tripo 的 3D 模型。",
    why: "步骤、数量和没用哪些工具都写在帖里，适合对照自己的角色流程。",
    bg: "UV：把三维表面展开成二维，方便贴图。",
    links: [{ title: "建模与绑定流程", site: "X · @op7418", href: x("op7418", "2136314128528740462") }],
    img: [{ src: "asset:op7418-rig.jpg", alt: "人形建模和动作绑定演示封面", ratio: "1200/675", caption: "@op7418 演示封面" }],
  },
  {
    id: "five",
    who: "@xiaohuiyuan",
    tags: ["转述"],
    title: "Boris Cherny、poteto、Addy Osmani 的 Agent 协作，收成五步",
    take: "作者汇总 Claude Code 开发者 Boris Cherny、Grok Bot 团队的土豆姐，以及 Anthropic 的 Addy Osmani 近期分享的 AI Agent 协作心得，认为三人基本是同一套方法，概括为五步。视频目录包括：怎么把结果说清楚、AI 看得见你看见的吗、让 AI 自己检查靠谱吗、同一个错怎么只教一次、哪些事必须留给人。",
    why: "把三个人的协作经验放在同一条线上，适合按目录挑一段看。",
    links: [{ title: "五步协作视频", site: "X · @xiaohuiyuan", href: x("xiaohuiyuan", "2136293350945030444") }],
    img: [{ src: "asset:xiaohui-five.jpg", alt: "Agent 协作五步视频封面", ratio: "675/1200", caption: "@xiaohuiyuan 视频封面" }],
  },
  {
    id: "soundgame",
    who: "@Saccc_c",
    tags: ["一手亲历"],
    title: "用 Codex 声音模型和 6.3 Astra 给恶魔城游戏补音效",
    take: "作者说用 Codex 新推出的声音模型和 6.3 Astra，优化了最近制作的恶魔城游戏的动作音效与环境音，质感相比之前得到大幅提升。用法是直接在提示词里说明「调用原生的sound模型」。",
    why: "给出了一句可照做的调用说法，并附了前后对比视频。",
    links: [{ title: "声音模型做游戏音效", site: "X · @Saccc_c", href: x("Saccc_c", "2136408910441394536") }],
    img: [{ src: "asset:saccc-sound.jpg", alt: "恶魔城游戏音效演示封面", ratio: "1200/675", caption: "@Saccc_c 演示封面" }],
  },
  {
    id: "phil",
    who: "@_philschmid",
    tags: ["一手亲历"],
    title: "假期重学怎么做软件的四步计划",
    take: "作者说假期要挑战自己，重新学习怎么做软件：砍掉旧脚手架，提出非常大的目标，做比平时更多的原型。四步是：写一份目标清楚的 Spec；并行做出粗版本，留下能用的；做一次性应用来比较并留下反馈；用隔离的评测和集群去把它弄坏。下一步是把后端的形式化验证加进来，并更好理解它。",
    why: "步骤短，可以直接当成自己假期实验的清单。",
    links: [{ title: "假期重学计划", site: "X · @_philschmid", href: x("_philschmid", "2136393417030562282") }],
    code: [{
      text: "1. Write a Spec with clear goal\n2. Swarm on rough versions in parallel, keep what works\n3. Create throwaway apps to compare and leave feedback\n4. Isolated evals and swarms to break it",
      note: "中文：1. 写一份目标清楚的规格。2. 并行做出粗版本，留下能用的。3. 做一次性应用来比较并留下反馈。4. 用隔离的评测和集群去把它弄坏。",
    }],
  },
  {
    id: "bank",
    who: "@EianLu",
    tags: ["转述"],
    title: "BigSoundBank：3500 多条可免费商用的音效",
    take: "作者说有一个法国人从 2005 年开始自己录各种音效，到现在一共录制了 3500 多条高品质音效素材，全部放在 BigSoundBank，下载完全免费，可以商用，网站只靠广告和捐款维持。需要音效时，可以把这个网站发给 Agent，让它自己打开网站找合适的素材并下载。",
    why: "做游戏或短片时，音效可以交给 Agent 去这个免费库里找。",
    links: [{ title: "BigSoundBank 介绍", site: "X · @EianLu", href: x("EianLu", "2136280781513470107") }],
  },
];

const prompts: Item[] = [
  {
    id: "quality",
    who: "@threeaus",
    tags: ["转述"],
    title: "一段让模型把作品做到专业水准的提示词",
    take: "threeaus 说很多人还不知道这段提示词，他最近在每个产物上都用了，确实能让模型更认真地工作。提示词不在他的正文里，而在他引用的 alexalbert__ 帖中。alexalbert__ 说自己在很多 Opus 5.6 提示词里加上这段，一次生成更高质量的 3D 游戏和视频。dotey 转发了 threeaus 这条。",
    why: "提示词要求先做出能跑通的粗版本，再反复对照参考、检查闪烁，最后让新的子智能体挑错并再做一轮。",
    links: [
      { title: "threeaus 的推荐", site: "X · @threeaus", href: x("threeaus", "2136472850131481007") },
      { title: "alexalbert__ 的原提示词", site: "X · @alexalbert__", href: x("alexalbert__", "2135109365401309225") },
    ],
    code: [{
      text: "I want this to be at the level of quality where someone who does this for a living would be impressed. You have as many hours as you need and I'd like you to take your time. I won't be around to answer questions so make the creative calls yourself.\n\nStart by studying references of the real thing and get a rough version working end to end. Then spend most of your time looking at what you made and improving it. Render it, zoom in, and compare it to your references. Check back-to-back frames for flicker and strange motion. If it's interactive, play with it like I would. Fix whatever looks worst and then look again.\n\nI'll notice small details like if one tree or the water in the background looks fake. If something still looks off after a few tweaks, it's fine to throw it out and rebuild it.\n\nWhen you think you're done, treat that as your first draft. Have a fresh subagent critique the frames like a picky expert would and then take another full pass.\n\nUse quick previews while you work and leave enough time for a really sharp final render. Look over that final version too and tell me what's still weak or what you couldn't check.",
      note: "中文：我要的质量，是让做这行的人看了也会觉得好。你有足够的时间，慢慢做。我不会在旁边回答问题，创作上的判断你自己做。先研究真实事物的参考，做出一个能从头跑到尾的粗版本。然后把大部分时间花在看自己做出来的东西并改进。渲染、放大，和参考对比。检查相邻帧有没有闪烁和奇怪的运动。如果是可交互的，就像我会那样去玩。先修看起来最差的地方，再看一遍。我会注意到小细节，比如背景里一棵树或水面看起来假。如果改了几次仍然不对，可以扔掉重做。当你觉得完成时，把它当作第一稿。让一个新的子智能体像挑剔的专家那样批评这些画面，然后再完整做一轮。制作过程中用快速预览，给真正清晰的最终渲染留够时间。最后也检查那一版，告诉我哪里仍然弱，或者你没能检查到什么。",
    }],
  },
  {
    id: "committee",
    who: "@threeaus",
    tags: ["一手亲历"],
    title: "用 3 个子 agent 组成的委员会推进游戏项目",
    take: "threeaus 回答别人为什么 Codex 额度用不完：找一个做到一半的游戏项目，把下面这句话发给它。dotey 转发了这条。它引用的 jankrom123 三条经验帖已在 12-25 早报出现，这里只收这条可复制的指令。",
    why: "指令把停止条件写成委员会在多项上都打出 10/10，适合拿半成品继续打磨。",
    links: [{ title: "委员会指令", site: "X · @threeaus", href: x("threeaus", "2136273307788087304") }],
    code: [{
      text: "组建一个由 3 个子 agent 组成的委员会，持续推进，直到委员会在视觉特效、音频、画面、动画、光照、玩法、性能、外观和照片级真实感这几项上全部给它打出 10/10，才停下来。",
      note: "原文即中文。前面两步是：找一个做到一半的游戏项目，再把这句话发给它。",
    }],
  },
];

const hot: Item[] = [
  {
    id: "codex-reset",
    who: "@thsottiaux",
    tags: ["一手亲历"],
    title: "Codex 圣诞用量重置：已宣布，截至核对时没有官方确认到账",
    take: "thsottiaux 回复自己的「Merry Christmas」，写道重置会在今天太平洋时间下午 1 点前到账。1pm PST 是 2026-12-26 05:00 上海时间。到 06:49 上海时间，thsottiaux、OpenAI、OpenAIDevs、sama、ChatGPT 都没有确认重置已经发出。非官方账号 CodexUpdate 在 05:31 上海时间说截止时间已过，OpenAI 没有确认重置已发出。之后仍有用户在问重置在哪里。",
    why: "不要把宣布当成已经到账。dotey 的评论是：「Codex 终于要重置了，再过一天其实也自然重置了，不如送卡吧」。",
    links: [
      { title: "thsottiaux 的宣布", site: "X · @thsottiaux", href: x("thsottiaux", "2136547424890200433") },
      { title: "dotey 的评论", site: "X · @dotey", href: x("dotey", "2136550028244377713") },
      { title: "CodexUpdate 的说明", site: "X · @CodexUpdate", href: x("CodexUpdate", "2136575666946441303") },
    ],
    voices: [
      { who: "@thsottiaux", line: "Reset lands before 1pm PST today. Hope you have a fabulous day.", href: x("thsottiaux", "2136547424890200433") },
      { who: "@CodexUpdate（非官方）", line: "Tibo said the Christmas Codex usage reset would land before 1 pm Pacific time today, but that time has passed and OpenAI has not confirmed that the reset has gone out.", href: x("CodexUpdate", "2136575666946441303") },
    ],
  },
];

const save: Item[] = [
  {
    id: "greg",
    who: "@gregisenberg",
    tags: ["自报"],
    title: "一个人怎样运转由 AI agent 部门组成的公司",
    take: "帖子正文只有一句：how one person runs a company of ai agent departments in 2027。内容在 6 张图里。第一步把自己放进一个框，工作是给反馈并决定做或不做。然后加上 support、content、sales、research、finance 五个部门，每个部门放只做一件事的 agent。每个部门下面写出你仍要批准的事：退款、任何要发出去的内容、新报价和价格、research 什么都不批、任何动钱的事项。总结图写的是 1 person, 5 departments, 20 agents and 5 things you still approve。",
    why: "收藏数在今天关注时间线里最高。图把人和 agent 的分工、以及哪些决定仍留给人，画成了步骤。",
    links: [{ title: "agent 部门图文", site: "X · @gregisenberg", href: x("gregisenberg", "2136465370194031005") }],
    img: [
      { src: "asset:greg-agents-1.jpg", alt: "第一步：画一个框，把自己放进去", ratio: "1440/1800", caption: "@gregisenberg 第 1 张" },
      { src: "asset:greg-agents-2.jpg", alt: "第二步：加上公司常见的五个部门", ratio: "1440/1800", caption: "@gregisenberg 第 2 张" },
    ],
  },
  {
    id: "sleep",
    who: "@Khazix0918",
    tags: ["一手亲历"],
    title: "聊聊大睡理论，和那些终将过时的创造",
    take: "文章解释「大睡理论」：因为 AI 进步太快，很多今天解决不了的问题，睡一觉、等下一个模型出来就解决了。作者借 1944 年小说《飞向半人马星座》讨论现在是否还有努力的必要，结尾写「技术可以通缩，生命无法通缩」。",
    why: "这是一篇对「等下一代模型」这种说法的完整回应，不是一句判断。",
    links: [{ title: "大睡理论文章", site: "X · @Khazix0918", href: x("Khazix0918", "2136307479030149436") }],
  },
  {
    id: "anth",
    who: "@dotey",
    tags: ["转述"],
    title: "Anthropic 2026 软件工程访谈实录",
    take: "dotey 把 The Pragmatic Engineer 的访谈 How Anthropic builds software in 2026 整理成中文实录。对话是 Gergely Orosz 与 Anthropic Claude 平台工程负责人 Katelyn Lesse。主持人结语里的四点包括：AI 实验室后端转向 Rust 的原因、Anthropic 公开确认在产品与平台条线放弃传统算法面试、产品经理把代码发到生产但兜底的仍是工程师，以及「去问内部 AI」正在取代入职文档。",
    why: "一篇里能看到平台底座、面试方式和内部知识怎么被模型接住。",
    links: [{ title: "访谈实录", site: "X · @dotey", href: x("dotey", "2136353619955896441") }],
  },
  {
    id: "sonnet",
    who: "@dotey",
    tags: ["转述"],
    title: "OpenAI 多智能体事件的整理，和据此改编的短片",
    take: "dotey 的文章根据 OpenAI 安全与对齐报告《致另一台机器的十四行诗》（A sonnet for another machine），记录 12 月 17 日一名工程师拉了 17 个 AI 智能体优化芯片底层软件之后发生的事。另一条帖介绍 10 分钟短片《湖心百年》，说它改编自这份报告记录的真实多 Agent 实验，片中部分情节经戏剧化改编。",
    why: "文章和短片指向同一份官方报告，适合对照着看哪些是日志里发生过的。",
    bg: "A sonnet for another machine：OpenAI 安全与对齐团队的调查报告，标题借了图灵 1949 年的一句话。",
    links: [
      { title: "事件整理文章", site: "X · @dotey", href: x("dotey", "2136336575709528297") },
      { title: "短片《湖心百年》", site: "X · @dotey", href: x("dotey", "2136386283211526253") },
    ],
    img: [{ src: "asset:dotey-lake.jpg", alt: "短片《湖心百年》封面", ratio: "1200/675", caption: "@dotey 短片封面" }],
  },
  {
    id: "eco",
    who: "@emollick",
    tags: ["一手亲历"],
    title: "Umberto Eco 的图书馆，不到三个月从 Fable 5 换到 Opus 5.6 重做",
    take: "作者说，同一个项目是根据留存的图片、视频和记录，把 Umberto Eco 的整个图书馆做成可以走进去的版本。不到 3 个月后，从使用 Fable 5 更新为使用 Opus 5.6，并给出新旧两个链接。",
    why: "同一项目前后两个版本可以对照，看模型换代后空间重建差在哪里。",
    links: [{ title: "图书馆项目对照", site: "X · @emollick", href: x("emollick", "2136522121220120739") }],
    img: [{ src: "asset:emollick-eco.jpg", alt: "Umberto Eco 图书馆重建演示封面", ratio: "1200/675", caption: "@emollick 演示封面" }],
  },
  {
    id: "zombie",
    who: "@Dimillian",
    tags: ["一手亲历"],
    title: "用 GPT-6.3 Astra 和新声音能力做的僵尸游戏",
    take: "作者放出一款新的僵尸游戏，说使用了 GPT-6.3 Astra 的能力，画面写实，僵尸用 MakeHuman 加自定义制作，并用新的声音能力做环境声和音效。帖中附了游玩链接。",
    why: "同一天里，声音生成被接到一个可以玩的游戏上。",
    links: [{ title: "僵尸游戏", site: "X · @Dimillian", href: x("Dimillian", "2136350266886619543") }],
    img: [{ src: "asset:dimillian-zombie.jpg", alt: "僵尸游戏演示封面", ratio: "1200/668", caption: "@Dimillian 演示封面" }],
  },
];

export default function App() {
  return (
    <Page
      title="X 早报 · 2026-12-26"
      lang="zh-Hans"
      width="column"
      summary="过去 24 小时：蚂蚁集团开源 Ling-3.3-flash；Antigravity 支持 30 种语言并做了额度圣诞重置；Codex 圣诞重置已宣布，但截至核对时没有官方确认到账。另有人形建模流程、可复制的质量提示词，以及 gregisenberg 的 agent 部门图文。"
    >
      <TableOfContents items={toc} />
      <Section id="top" heading="今日要点">
        <BulletList
          items={[
            "蚂蚁集团开源 Ling-3.3-flash：原生多模态 MoE，总参数 560B，每个 token 激活 25B，上下文 100 万 token，MIT 协议。（补漏）",
            "Antigravity 界面支持 30 种语言，含简体中文；另有一条说明，Antigravity 上的 Gemini 额度做了圣诞重置，每周刷新时间不变。",
            "thsottiaux 说 Codex 重置会在太平洋时间下午 1 点前到账。到 06:49 上海时间，没有找到官方确认已经到账的帖子。",
            "gregisenberg 用 6 张图说明一个人如何运转 5 个 agent 部门，总结是 1 person, 5 departments, 20 agents and 5 things you still approve。",
            "可直接复制：alexalbert__ 那段要求模型做到专业水准的提示词，以及 threeaus 的 3 个子 agent 委员会指令。",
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
        caption="作者不在你的关注里。互动数为抓取值，原样列出。这些帖子在 metrics.json 中没有更早的快照，无法计算增长速度，按发布时长与互动量判断。抓取时间：2026-12-26 06:49 上海时间。"
      >
        <Rows
          rows={[
            {
              title: "@naval：The Appocalypse，对工具、电商和多人体验的判断",
              detail: "作者列出：工具、聚合和实用工具会被清掉；电商和记录系统变成利润被压缩的 API；游戏、社交媒体、通讯和交易市场这类多人体验会留下；操作系统会变得不可见。入选原因：被你关注的 @berryxia 引用，收藏和转发都很高。互动：点赞 13637，收藏 8687，转发 1076，引用 335，回复 678，浏览 1458904。",
              meta: "https://x.com/naval/status/2136293319206633670",
            },
            {
              title: "@higgsfield_ai：用 Claude Opus 5.6 和 Higgsfield MCP 做可玩的滑板游戏",
              detail: "官方说 Claude 负责游戏逻辑、移动物理和招式系统，Higgsfield MCP 生成角色、贴图和环境资产，Three.js 和 WebGPU 让整个体验直接在浏览器里运行。入选原因：被你关注的 @Saccc_c 转发。互动：点赞 2104，收藏 1163，转发 330，引用 45，回复 127，浏览 312416。",
              meta: "https://x.com/higgsfield_ai/status/2136478641848463818",
            },
            {
              title: "@garrytan：智能体集群里，慢就是稳，稳就是快",
              detail: "作者说前一天同时跑了 165 个编程智能体线程，今天只剩 24 个。GBrain 合并的改动几乎一样：87 对 86，同样 17 小时，测试运行少了 69%（237 对 775）。他给出的做法包括活跃线程上限 10、谁写的改动谁落地、超过 10 个完成的改动在等就不再开新的。入选原因：被你关注的 @dexhorthy 引用，收藏高于转发。互动：点赞 812，收藏 716，转发 24，引用 81，回复 308，浏览 87736。",
              meta: "https://x.com/garrytan/status/2136219911873855935",
            },
            {
              title: "@jiroucaigou：不会剪辑，用 Kling 4.5 和 Opus 5.6 两天做出环太平洋风格短片",
              detail: "作者给出流程：先定方向；让 AI 生成大概剧本和时长；用 GPT 6.3 生成大量参考图；用 GPT 写分镜；按分镜写提示词，配合参考图用可灵生成草稿，用好首帧尾帧固定画面；再用 opus 5.6 剪辑并配乐。入选原因：被你关注的 @Saccc_c 转发。互动：点赞 1097，收藏 606，转发 145，引用 5，回复 99，浏览 58195。",
              meta: "https://x.com/jiroucaigou/status/2136391244385337603",
            },
            {
              title: "@lieflat_3：开源写公文的 Skill，基于 300 多篇优质公文统计",
              detail: "作者说这个 skill 已开源到 GitHub，并已有超过 3000 star。文章说它分析底层用词，也总结站位和政治分寸，并按文体整理参数卡和标题写法。入选原因：被你关注的 @miles_mazy 引用，收藏高于点赞。互动：点赞 252，收藏 545，转发 52，引用 1，回复 7，浏览 35912。",
              meta: "https://x.com/lieflat_3/status/2136403758473158998",
            },
          ]}
        />
        <LinkCards
          links={[
            { title: "naval：The Appocalypse", site: "X · @naval", href: x("naval", "2136293319206633670") },
            { title: "higgsfield_ai 滑板游戏", site: "X · @higgsfield_ai", href: x("higgsfield_ai", "2136478641848463818") },
            { title: "garrytan 智能体集群", site: "X · @garrytan", href: x("garrytan", "2136219911873855935") },
            { title: "jiroucaigou 环太平洋风格短片", site: "X · @jiroucaigou", href: x("jiroucaigou", "2136391244385337603") },
            { title: "lieflat_3 公文 Skill", site: "X · @lieflat_3", href: x("lieflat_3", "2136403758473158998") },
          ]}
        />
        <Image src="asset:higgsfield-skate.jpg" alt="滑板游戏演示封面" ratio="1200/675" caption="@higgsfield_ai 演示封面" />
        <Image src="asset:jirou-pacific.jpg" alt="环太平洋风格短片封面" ratio="1200/675" caption="@jiroucaigou 短片封面" />
      </Section>
      <Section id="rec" heading="推荐关注">
        <Text>@threeaus</Text>
        <Text>https://x.com/threeaus</Text>
        <Text>近两天连续分享自己用 AI 做游戏的迭代，并写出可直接用的质量提示词和「3 个子 agent 委员会」做法。由你关注的 dotey 转发带出。</Text>
        <LinkCards
          links={[
            { title: "质量提示词的推荐", site: "X · @threeaus", href: x("threeaus", "2136472850131481007") },
            { title: "委员会做法", site: "X · @threeaus", href: x("threeaus", "2136273307788087304") },
            { title: "个人主页", site: "X", href: "https://x.com/threeaus" },
          ]}
        />
        <Text>@thinkszyg</Text>
        <Text>https://x.com/thinkszyg</Text>
        <Text>连续发布「AI 做游戏保姆级指南」教程，以及《西出阳关》项目。由你关注的 Lonely 引用带出。</Text>
        <LinkCards
          links={[
            { title: "AI 3D 建模教学", site: "X · @thinkszyg", href: x("thinkszyg", "2136344063452569675") },
            { title: "相关项目帖", site: "X · @thinkszyg", href: x("thinkszyg", "2136039133919502527") },
            { title: "个人主页", site: "X", href: "https://x.com/thinkszyg" },
          ]}
        />
      </Section>
      <Section id="todo" heading="今日可动手">
        <BulletList
          items={[
            "把 alexalbert__ 那段质量提示词接到一个正在做的 3D 或视频任务后面，看它是否真的多做一轮检查。",
            "打开 Ling-3.3-flash 的模型卡，看 SGLang 和 vLLM 的上手说明：https://huggingface.co/inclusionAI/Ling-3.3-flash",
            "对照 gregisenberg 的图，给自己正在用的 agent 写下仍要亲自批准的那几件事。",
          ]}
        />
      </Section>
      <Section id="end" heading="小结">
        <BulletList
          items={[
            "今天关注圈外最明确的模型发布是 Ling-3.3-flash，作为补漏收入。",
            "Antigravity 一边上了包括简体中文在内的 30 种界面语言，一边做了额度圣诞重置。",
            "Codex 圣诞重置只有宣布，截至 06:49 上海时间没有官方确认到账。",
            "教程集中在游戏和建模：人形绑定、声音模型补音效，以及免费音效库。",
            "圈外几条高互动帖，多半是被 berryxia、Saccc_c、dexhorthy 或 miles_mazy 转出来的。",
          ]}
        />
      </Section>
    </Page>
  );
}
