import { Page, Section, Text, CodeBlock, Image, Status, LinkCards, Fragment, TableOfContents, Quote } from "grok/canvas";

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
          <CodeBlock maxHeight={420}>{c.text}</CodeBlock>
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

const gregImgs = [1,2,3,4,5,6,7,8,9,10].map((n) => ({
  src: "asset:greg-" + n + (n === 7 ? ".jpg" : ".png"),
  alt: "gregisenberg 的 agent 搭建步骤图，第 " + n + " 张",
  ratio: "960/1200",
  caption: "@gregisenberg 配图 " + n + "/10",
}));

const ai: Item[] = [
  {
    id: "codex-reset",
    who: "@thsottiaux",
    tags: ["一手亲历"],
    title: "Codex 又一次重置：Tibo 只写了「It is time」",
    take: "上海时间 12 月 27 日 06:21，thsottiaux 发「It is time」，半分钟后回复自己：「Give it 15 mins, should be all set」。这两条都没有写出 reset。前一天他写过「Second reset landing tomorrow by 4pm PST」，dkundel 也写过「Next Codex reset landing at 4pm PST」。回复里有人说额度已经到账，也有人说比原先的 4pm PST 更早。",
    why: "关注时间线里，dotey、cnyzgkc、Lonely__MH 都在追问会不会连续几天重置。到 06:41 上海时间，帖子本身仍没有一句明确的「已重置」，所以不能写成官方确认到账。",
    bg: "4pm PST 是太平洋标准时间下午 4 点，对应 12 月 27 日 08:00 上海时间。Codex 重置指用量额度重新计算。",
    voices: [
      { who: "@thsottiaux", line: "It is time", href: x("thsottiaux", "2136950463580999714") },
      { who: "@LaurentSault", line: "Too bloody soon Tibo - I was banking on it being 4pm!!", href: x("LaurentSault", "2136955272132178336") },
    ],
    links: [
      { title: "It is time", site: "X · @thsottiaux", href: x("thsottiaux", "2136950463580999714") },
      { title: "Give it 15 mins, should be all set", site: "X · @thsottiaux", href: x("thsottiaux", "2136950577896870018") },
      { title: "Second reset landing tomorrow by 4pm PST", site: "X · @thsottiaux", href: x("thsottiaux", "2136595292728484104") },
      { title: "Next Codex reset landing at 4pm PST", site: "X · @dkundel", href: x("dkundel", "2136789406170206369") },
    ],
  },
  {
    id: "antigravity-run",
    who: "@antigravity",
    tags: ["官方"],
    bulou: true,
    title: "Antigravity 可把全栈应用发到 Cloud Run",
    take: "官方说，可以从 Antigravity 直接把全栈 Web 应用发布到线上的 .cloud.run 地址，Google Cloud 托管、Firestore 和登录由它处理。帖子附了完整步骤和起步提示词。",
    why: "关注和 AI 列表里没有出现这条。对已经在用 Antigravity 做页面的人，这是从本地做到可访问地址的一条官方路径。",
    bg: "Cloud Run：Google Cloud 的容器托管服务，发布后得到一个可访问的网址。Firestore：Google 的文档数据库。",
    links: [
      { title: "Antigravity 发布帖", site: "X · @antigravity", href: x("antigravity", "2136872647807922298") },
      { title: "步骤与起步提示词", site: "antigravity.google", href: "https://antigravity.google/blog/holiday-virtual-fireplace-with-antigravity-apps/" },
    ],
  },
];

const tut: Item[] = [
  {
    id: "greg-agents",
    who: "@gregisenberg",
    tags: ["一手亲历"],
    title: "gregisenberg：大约 30 分钟搭一个会自己改作业的 agent",
    take: "正文只有一句：how i build extraordinary ai agents in about 30 minutes。10 张图给出步骤：先让 agent 一次问一个问题、最多 10 个，再写成 job.md；用 good.md 放好坏样例；再加一个只负责打分的 judge，3 分及以下退回，4 或 5 分才给你；你改稿时写下 wrong、why、rule，规则进 lessons.md；多个 agent 共用 brain/ 文件夹。",
    why: "抓取时收藏 4400、点赞 2062。方法不绑定某一个产品，核心是把任务说明、验收标准和改错规则写成文件，而不是每次重写提示词。",
    img: gregImgs,
    links: [
      { title: "how i build extraordinary ai agents in about 30 minutes", site: "X · @gregisenberg", href: x("gregisenberg", "2136834481025925190") },
    ],
  },
  {
    id: "dotey-style",
    who: "@dotey",
    tags: ["一手亲历"],
    title: "dotey：让 Agent 按设计文章改排版，并交出对比图",
    take: "他让 Agent 阅读一篇讲字号、层级、行高和中英文混排的文章，再按文章去改 Open Artifacts 文档的样式，并要求给出含对比图的报告。做完后再用同一模式改其他文字样式。他的总结是：专业知识给 Agent 专业指导，可视化报告方便人验收，再把同一模式用到别处。",
    why: "这是可复用的验收办法。没有对比图，很难判断改动是更好、更坏，还是差不多。",
    links: [
      { title: "dotey 的做法", site: "X · @dotey", href: x("dotey", "2136650169361772612") },
      { title: "被引用的排版文章", site: "X · @thecuvii", href: x("thecuvii", "2136203006785822774") },
    ],
  },
  {
    id: "threeaus-game",
    who: "@threeaus",
    tags: ["一手亲历"],
    title: "threeaus：小游戏先给群友测，再同步发宣传片",
    take: "他写了现在做小游戏的三步：先做到差不多，提交到 bilibili，交给群友测试，再把反馈交给 AI 改；做到差不多时，在原会话上开分叉让 AI 做宣传片；打磨完成后，宣传片和游戏同步上线。他还写到，小红书和 bilibili 适合持续更新，更新差不多后再发抖音小站。",
    why: "dotey 转发了这条。重点不在宣发口号，而在先收集真实试玩反馈再改。",
    links: [
      { title: "小游戏开发技巧", site: "X · @threeaus", href: x("threeaus", "2136693596762067043") },
      { title: "dotey 的转发", site: "X · @dotey", href: x("dotey", "2136698574603719052") },
    ],
  },
];

const prompts: Item[] = [
  {
    id: "greg-prompt",
    who: "@gregisenberg",
    tags: ["一手亲历"],
    title: "先让 agent 采访你，再让它写 job.md",
    take: "第一张图要求把下面这段贴进任意 AI agent。它先采访，再自己写出任务说明。",
    why: "不用先写完整提示词。图上的说明是：you answered questions. you never wrote a prompt.",
    code: [
      {
        text: "I want to hand off a job to you.\nInterview me first. Ask one question\nat a time, 10 at most.\n\nThen write job.md with:\n- the mission, in one sentence\n- the tasks you will do\n- what you will read\n- what you are not allowed to do\n- what needs my ok\n- your schedule\n- how we will both know the work is good",
        note: "中文：我想把一件工作交给你。先采访我，一次只问一个问题，最多 10 个。然后写 job.md，包括：一句话使命、你要做的任务、你要读什么、你不被允许做什么、什么需要我同意、你的时间安排，以及我们双方怎样判断工作做得好。",
      },
    ],
    links: [
      { title: "原帖与 10 张步骤图", site: "X · @gregisenberg", href: x("gregisenberg", "2136834481025925190") },
    ],
  },
  {
    id: "eian-camera",
    who: "@EianLu",
    tags: ["一手亲历"],
    title: "视频画面平淡时，在提示词末尾加一句镜头调度",
    take: "如果你觉得自己做的视频画面平淡、缺乏张力，他建议在提示词最后加上一句关于多机位和导演调度的话。",
    why: "句子短，可以直接接到现有视频提示词后面试。帖子没有给出对照数据。",
    code: [
      {
        text: "具备多机位、多角度的动态镜头控制与专业导演调度，结合景别切换、流畅运镜和电影感构图，增强画面叙事张力。",
        note: "原文即中文。意思是要求多机位、多角度的动态镜头，配合景别切换、运镜和电影感构图，让画面更有叙事张力。",
      },
    ],
    links: [
      { title: "EianLu 的提示词", site: "X · @EianLu", href: x("EianLu", "2136648193702342891") },
    ],
  },
  {
    id: "aimikoda-slime",
    who: "@aimikoda",
    tags: ["一手亲历"],
    title: "HappyWan：史莱姆逐段变成角色的提示词",
    take: "aimikoda 分享了一段 HappyWan 提示词：以角色参考图为唯一依据，先出现一团该角色配色的史莱姆，再按手臂、腿、头的顺序弹出成形，最后收成完整身体。",
    why: "提示词把身份保持、变形节奏和镜头运动写在一起，适合对照视频模型的长提示词怎么组织。",
    bg: "HappyWan：帖中作为视频生成模型名称出现。",
    code: [
      {
        text: "Use @[character ref] as the sole and exact character reference. Preserve identity, anatomy, proportions, outfit, accessories, colors and visual style.\n\nCreate a fast, hypnotic cinematic transformation in empty 3D space. Begin with a single amorphous, highly elastic slime mass composed entirely of the reference character's color palette, with its colors swirling and folding together.",
        note: "中文：把角色参考图当作唯一且精确的参考，保持身份、解剖、比例、服装、配饰、颜色和视觉风格。在空的 3D 空间里做一段快速、催眠感的电影化变形，从一团完全由参考角色配色构成的无定形弹性史莱姆开始。全文更长，包含肢体依次弹出和镜头运动，见原帖。",
      },
    ],
    links: [
      { title: "HappyWan Prompt Share - Slime Transformation", site: "X · @aimikoda", href: x("aimikoda", "2136820658948440190") },
    ],
  },
  {
    id: "dotey-skill",
    who: "@dotey",
    tags: ["一手亲历"],
    title: "dotey 公开一份把文章排成 X Article 草稿的 Skill",
    take: "他说现在用 Codex + GPT 6.3 Astra 的内置浏览器发 X Article 又快又好，并公开了操作几次后让 Codex 写的 Skill。默认只保存或修订草稿，只有用户明确要求正式发布时才发布。",
    why: "规则把「发一下」和「正式发布」分开，避免误发。适合要反复排长文的人对照。",
    bg: "X Article：X 上的长文。Skill：给编程助手的一份固定操作说明。",
    code: [
      {
        text: "---\nname: publish-x-article\ndescription: 默认用内置浏览器，把 Open Artifacts 文档（含 /a/ 链接）、Markdown、网页或用户提供的文章排成 X Article（Twitter 长文），默认只保存或修订草稿，仅在用户明确要求正式发布时发布。也用于修正 X Articles 的图片字幕、ALT、引用、表格和代码块。普通短帖和串帖不适用。\n---",
        note: "中文：默认用内置浏览器排版并保存草稿；只有用户明确要求正式发布当前文章时才发布。完整 Skill 还写了引用、代码、表格、封面、字幕和验收步骤，见原帖。",
      },
    ],
    links: [
      { title: "publish-x-article Skill", site: "X · @dotey", href: x("dotey", "2136658233972457855") },
    ],
  },
];

const save: Item[] = [
  {
    id: "muse-skill",
    who: "@Lonely__MH",
    tags: ["自报"],
    title: "开源 Muse 真人感 Skill",
    take: "他写「开源！Muse 真人感 Skill」，并说直接发送给 muse 即可。仓库地址在帖子里。",
    why: "收藏 133。适合已经在用 Muse 做真人感视频的人打开仓库看说明。",
    links: [
      { title: "Muse 真人感 Skill", site: "X · @Lonely__MH", href: x("Lonely__MH", "2136841977018904956") },
      { title: "muse-real-person-skill", site: "GitHub", href: "https://github.com/lonely-dance-lab/muse-real-person-skill" },
    ],
  },
  {
    id: "motion-skill",
    who: "@yihui_indie",
    tags: ["自报"],
    title: "用 Opus 5.6 重做的 Motion Skill",
    take: "他宣布用 Opus 5.6 重做的 Motion Skill 发布了，并说把脚本丢给 Agent，让它用 Motion Skill 做视频特效，不必再打开 AE。回复里补充：505 个镜头都能逐个看。",
    why: "这是作者自己的发布说明，互动不高，但给出了可查看的镜头库入口。",
    bg: "AE：Adobe After Effects。Motion Skill：帖中用于让 Agent 做视频特效的技能。",
    links: [
      { title: "Motion Skill 发布", site: "X · @yihui_indie", href: x("yihui_indie", "2136643822624932071") },
      { title: "505 个镜头", site: "X · @yihui_indie", href: x("yihui_indie", "2136802670216364396") },
    ],
  },
  {
    id: "polyhaven",
    who: "@dingyi",
    tags: ["转述"],
    title: "复杂 3D 项目常用的素材站",
    take: "dingyi 说，他们用 AI 做的超复杂 3D 项目，很多素材都是从这里拿的，链接指向 Poly Haven。",
    why: "dotey 转发了这条。做 3D 场景时可以当作素材来源备忘。",
    links: [
      { title: "素材来源", site: "X · @dingyi", href: x("dingyi", "2136629064765202654") },
      { title: "Poly Haven", site: "polyhaven.com", href: "https://polyhaven.com/" },
    ],
  },
];

export default function App() {
  return (
    <Page
      lang="zh-Hans"
      title="X 早报 · 2026-12-27"
      summary="过去 24 小时：thsottiaux 发了「It is time」，回复里有人说 Codex 额度已到账，但帖子本身没写 reset。gregisenberg 用 10 张图讲大约 30 分钟搭一个会自检的 agent。Antigravity 可以把全栈应用发到 Cloud Run。另有 Addy Osmani 关于把更大任务交给 Claude Code 的长文。"
    >
      <TableOfContents
        items={[
          { id: "top", label: "今日要点" },
          { id: "ai", label: "AI" },
          { id: "tut", label: "教程与干货" },
          { id: "prompts", label: "提示词与命令" },
          { id: "save", label: "值得收藏" },
          { id: "outside", label: "圈外热帖" },
          { id: "rec", label: "推荐关注" },
          { id: "todo", label: "今日可动手" },
          { id: "end", label: "小结" },
        ]}
      />

      <Section id="top" heading="今日要点">
        <Text>thsottiaux 在 06:21 上海时间发「It is time」，随后说「Give it 15 mins, should be all set」。回复里有人说 Codex 额度到了，也有人说早于原先的 4pm PST。帖子没有写出 reset。</Text>
        <Text>gregisenberg 用 10 张图说明大约 30 分钟如何搭 agent：先采访、写成 job.md，再用 good.md 和 judge 打分，改错写成 lessons.md。抓取时收藏 4400。</Text>
        <Text>Antigravity 官方说，可以把全栈 Web 应用直接发到 .cloud.run 地址。关注和列表里没有这条，记为补漏。</Text>
        <Text>Addy Osmani 发长文 How to hand Claude Code bigger work，12 条，第一条是让 Claude 学会启动并测试你的应用。miles_mazy 引用，bcherny 转发了链接。</Text>
        <Text>可直接复制：gregisenberg 的采访式开场提示词，以及 EianLu 加在视频提示词末尾的镜头调度句。</Text>
      </Section>

      <Section id="ai" heading="AI">
        {ai.map(card)}
      </Section>

      <Section id="tut" heading="教程与干货">
        {tut.map(card)}
      </Section>

      <Section id="prompts" heading="提示词与命令">
        {prompts.map(card)}
      </Section>

      <Section id="save" heading="值得收藏">
        {save.map(card)}
      </Section>

      <Section id="outside" heading="圈外热帖">
        <Text>作者不在你的关注里。互动数为抓取值，原样列出。这些帖子在 metrics.json 中没有更早的快照，无法计算增长速度，按发布时长与互动量判断。抓取时间：2026-12-27 06:41 上海时间。</Text>

        <Section id="out-addy" heading="Addy Osmani：把更大的任务交给 Claude Code">
          <Text>@addyosmani</Text>
          <Text>长文 How to hand Claude Code bigger work 列了 12 条。第一条是让 Claude 学会启动并测试应用：测试通过，不代表应用真的能启动。后面包括把问题按完整目标交给它、先让它采访你、用第二个 Claude 挑战结论、用 Stop hook 触发测试，以及把长任务放到云端。</Text>
          <Text>为什么入选：miles_mazy 引用了这篇，bcherny 转发了文章链接。抓取时点赞 2613，收藏 6087，转发 258，引用 110，回复 159。发布于 12 月 26 日 15:18 上海时间。</Text>
          <LinkCards links={[
            { title: "How to hand Claude Code bigger work", site: "X · @addyosmani", href: x("addyosmani", "2136723307953262903") },
            { title: "miles_mazy 的引用", site: "X · @miles_mazy", href: x("miles_mazy", "2136729989898801629") },
          ]} />
        </Section>

        <Section id="out-jankrom" heading="jankrom123：浏览器里的第一人称 5v5 彩弹游戏">
          <Text>@jankrom123</Text>
          <Text>他写自己做了一个在浏览器里运行的第一人称 5v5 彩弹游戏，并说这是目前做过最酷的游戏，也是第一款看起来和听起来都比较完整的。</Text>
          <Text>为什么入选：Dimillian 转发了这条。抓取时点赞 2410，收藏 1537，转发 159，引用 18，回复 186。发布于 12 月 26 日 07:36 上海时间。</Text>
          <LinkCards links={[
            { title: "5v5 paintball game", site: "X · @jankrom123", href: x("jankrom123", "2136607035428839619") },
            { title: "Dimillian 的转发", site: "X · @Dimillian", href: x("Dimillian", "2136830281269326333") },
          ]} />
        </Section>

        <Section id="out-max" heading="maxxu33：文件系统应算作 Agent 状态的一部分">
          <Text>@maxxu33</Text>
          <Text>文章题为「我视野里的下一代存算分离 Agent Sandbox Infra」。他写自己越来越觉得 File System 应该是 Agent State 的一部分，并据此谈 Agent Sandbox。他自己也写了「不知道是否正确」。</Text>
          <Text>为什么入选：ameliax111 引用并说，从去年就觉得如何构建 file，就是在构建 agent 的基建。抓取时点赞 698，收藏 1212，转发 87，引用 19，回复 61。</Text>
          <Text>背景：Agent Sandbox 指给智能体运行代码和文件的隔离环境。存算分离指存储和计算分开部署。</Text>
          <LinkCards links={[
            { title: "下一代存算分离 Agent Sandbox Infra", site: "X · @maxxu33", href: x("maxxu33", "2136766146883752244") },
            { title: "ameliax111 的引用", site: "X · @ameliax111", href: x("ameliax111", "2136780605052555627") },
          ]} />
        </Section>

        <Section id="out-nova" heading="FiniYang：开源 AI Native 游戏引擎 OP Nova">
          <Text>@FiniYang</Text>
          <Text>他的团队开源 OP Nova · 星启，Rust 编写。帖中对比同一段战斗：同一台 M2 Pro、1080p、Metal、跑了三轮，只测 3D 绘制和读回。左边 OP Nova 平均 180.6 FPS，CPU 占用 26.3%；右边 Godot 4.7.2 平均 136 FPS，CPU 占用 39.3%。帖中还写平均帧率比 Godot 高了 32.8%，MIT 开源，一台 Mac 可导出 7 个平台。</Text>
          <Text>为什么入选：Lonely__MH 引用并称这是全新 AI Native 游戏引擎。抓取时点赞 848，收藏 224，转发 56，引用 10，回复 107。</Text>
          <Text>背景：AI Native 在帖中指人和编程助手改同一份工程，助手可以用 CLI 和 MCP 自己运行测试。Godot 是常用的开源游戏引擎。</Text>
          <LinkCards links={[
            { title: "OP Nova · 星启", site: "X · @FiniYang", href: x("FiniYang", "2136751049180598738") },
            { title: "Lonely__MH 的引用", site: "X · @Lonely__MH", href: x("Lonely__MH", "2136757377965891827") },
          ]} />
        </Section>
      </Section>

      <Section id="rec" heading="推荐关注">
        <Text>@maxxu33　https://x.com/maxxu33</Text>
        <Text>在 Manus 做 Agent Infra。近一周写了存算分离的 Agent Sandbox 文章，也分享过周末做的 UnDoc，以及读 Minimax Code 论文后的感想。由 ameliax111 引用带出来。这只是建议，是否关注由你决定。</Text>
        <LinkCards links={[
          { title: "@maxxu33", site: "X", href: "https://x.com/maxxu33" },
          { title: "Agent Sandbox 文章", site: "X · @maxxu33", href: x("maxxu33", "2136766146883752244") },
          { title: "UnDoc 小玩具", site: "X · @maxxu33", href: x("maxxu33", "2134706172255146488") },
        ]} />
      </Section>

      <Section id="todo" heading="今日可动手">
        <Text>把 gregisenberg 第一张图里的采访提示词贴进你常用的 agent，让它问完后写出 job.md。</Text>
        <Text>读 Addy Osmani 的长文，先试第一条：让 Claude 把应用的启动方式和一次基本检查写成 skill。</Text>
        <Text>如果你在用 Antigravity，打开官方步骤，看从应用到 .cloud.run 地址要经过哪些设置。</Text>
      </Section>

      <Section id="end" heading="小结">
        <Text>今天的产品动态不多。最需要核对的是 Codex：Tibo 的两条短帖没有写 reset，到账说法来自回复。</Text>
        <Text>干货集中在怎么把 agent 的任务、样例和改错规则写成文件。gregisenberg 的图和 Addy Osmani 的 12 条可以对照着看。</Text>
        <Text>提示词方面，采访式开场和视频镜头句都能直接试。</Text>
        <Text>圈外还有浏览器彩弹游戏、Agent 文件系统，以及开源游戏引擎 OP Nova。</Text>
      </Section>
    </Page>
  );
}
