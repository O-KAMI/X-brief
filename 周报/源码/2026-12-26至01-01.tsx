import { Page, Section, Rows, LinkCards, TableOfContents, Table, Text } from "grok/canvas";

const x = (h: string, id: string) => "https://x.com/" + h + "/status/" + id;

const briefs = [
  { title: "12 月 26 日早报", site: "X 早报", href: "https://cursor.com/canvas/store-6cbf5415-1c17-4b0c-8bfc-da25509b3dc2/a3cf94ab-abc9-4564-9874-7e603e4bfa1c" },
  { title: "12 月 27 日早报", site: "X 早报", href: "https://cursor.com/canvas/store-6cbf5415-1c17-4b0c-8bfc-da25509b3dc2/71109d37-2977-4dd3-9b74-e29a42dfbc99" },
  { title: "12 月 28 日早报", site: "X 早报", href: "https://cursor.com/canvas/store-6cbf5415-1c17-4b0c-8bfc-da25509b3dc2/f4671771-36d8-449e-8026-97df888f283e" },
  { title: "12 月 29 日早报", site: "X 早报", href: "https://cursor.com/canvas/store-6cbf5415-1c17-4b0c-8bfc-da25509b3dc2/065bc9c9-695a-437e-82be-46cbf042be93" },
  { title: "12 月 30 日早报", site: "X 早报", href: "https://cursor.com/canvas/store-6cbf5415-1c17-4b0c-8bfc-da25509b3dc2/47789f6f-ca34-414f-a11a-c67a6a31226c" },
  { title: "12 月 31 日早报", site: "X 早报", href: "https://cursor.com/canvas/store-6cbf5415-1c17-4b0c-8bfc-da25509b3dc2/4f26e5d2-b06e-4f7e-ad17-ebb080443f02" },
  { title: "1 月 1 日早报", site: "X 早报", href: "https://cursor.com/canvas/store-6cbf5415-1c17-4b0c-8bfc-da25509b3dc2/549c9bd6-2583-42b5-9142-4c216dd715ed" },
];

export default function App() {
  return (
    <Page
      title="X 周报 · 2026-12-26 至 01-01"
      lang="zh-Hans"
      width="column"
      summary="本周 7 份早报（12 月 26 日至 1 月 1 日）的回看：Codex 额度重置几乎天天出现，最后落到道歉；Antigravity 也多次重置 Gemini 额度。agent 的讨论集中在把任务、验收和改错写成文件。模型侧从 Ling-3.3-flash、Qwen 的图像和语音，到 Grok 5 封闭测试。另有圈外热帖、安静下来的关注账号和三篇周末深读。"
    >
      <TableOfContents items={[
        { label: "本周站得住的主线", id: "themes" },
        { label: "值得补看的声音", id: "voices" },
        { label: "本周圈外热帖", id: "outside" },
        { label: "本周安静的关注账号", id: "quiet" },
        { label: "周末深读", id: "reads" },
        { label: "本周早报", id: "briefs" },
      ]} />

      <Section id="themes" heading="本周站得住的主线">
        <Rows rows={[
          {
            lead: "01",
            title: "Codex 额度重置贯穿全周，最后以道歉收束",
            detail: "周六 thsottiaux 说圣诞重置会在太平洋时间下午 1 点前到账，截至当天 06:49 上海时间没有官方确认到账。周日他只写了「It is time」，回复里有人说到账，帖子本身没写 reset。周一他说 Plus 重置卡住后已经完成，并预告当天还有一次。周二他写「4pm PST today, something was pressed」，是别人把它读成重置。周三他先说会在 4pm PST 前重置，随后说明天还会再重置。周四他先问什么时候合适，随后说会在 6pm PST 前推送，并称这是接下来一段时间的最后一次。周五他为十二月的发布节奏和额度说明道歉，并写宣布最后一次重置时已经安排了另一次；随后一条只写 5pm PST，没有写明已经重置。同一帖还说明，关掉 analytics 后 Git diff 仍曾被上传。",
          },
          {
            lead: "02",
            title: "Antigravity 一边重置额度，一边补界面、部署和桌面能力",
            detail: "周六界面支持 30 种语言，含简体中文；同一天有说明称 Antigravity 上的 Gemini 额度做了圣诞重置，每周刷新时间不变。周日官方说可以把全栈应用发到 Cloud Run。周二 Varun Mohan 说再次重置所有用户的 Gemini 额度，仍不改每周刷新时间。周三网页和桌面同时上线四项更新：文件查看、远程对话分叉、可交互的 MCP Apps，以及插件同步。",
          },
          {
            lead: "03",
            title: "agent 工程：把任务、验收和改错写成文件",
            detail: "周六 gregisenberg 用图说明一个人如何运转 5 个 agent 部门，并留下仍要亲自批准的事；threeaus 给出 3 个子 agent 委员会的做法。周日他讲大约 30 分钟搭一个会自己改作业的 agent：先采访，写成 job.md，再用 good.md 和 judge 打分，改错写成 lessons.md。周一他用 10 张图讲 8 条 agent factory，流水线相同，只换 judge 的问题；同一天 Addy Osmani 的 shift left 被讨论：发现错误后把检查提前，并亲眼看它失败一次。bcherny 重发旧代码库提示词，按历史 bug 补检查。周二 poteto 列出新项目里的 3 个 skill，gregisenberg 讲先用 agent 自动化自己的一周。周四他放出 agent 安全入门的 10 条规则，核心是先限制 agent 能碰到的范围。",
          },
          {
            lead: "04",
            title: "用模型做游戏、建模、视频和声音，流程被反复公开",
            detail: "周六 op7418 记录用 6.3 Astra 做人形精细建模和动作绑定，Saccc 用 Codex 声音模型和 6.3 Astra 给恶魔城游戏补音效。周日到周一出现 HappyWan 变装提示词、Muse 真人感 Skill，以及雪中故宫的 Muse 提示词。周三 OpenAI Devs 展示用声音生成和 GPT-6.3 Astra 给虚拟世界配声；Khazix 公开一年里迭代过的 AI 短视频工作流。周四 NVIDIA 发布 SceneAnything，从一段视频做出可探索、可编辑的 3D 场景；simonw 用 Skydive 指挥建模打印。周五 jankrom123 用 Astra 6.3 做了一个只有光照到、时间才流动的游戏，Dimillian、LinusEkenstam、op7418 都提到它。",
          },
          {
            lead: "05",
            title: "模型发布分散在开源、图像语音和封闭测试",
            detail: "周六蚂蚁集团开源 Ling-3.3-flash：原生多模态 MoE，总参数 560B，每个 token 激活 25B，上下文 100 万 token，MIT 协议。周一 OpenAI 数学仓库更新，放出完整的 Birch and Swinnerton-Dyer 猜想证明。周二 Higgsfield 称 MAGI-2 已完整开源，480B 视频模型；Codex Cloud 可以在 iPhone 上构建并预览 iPhone 应用。周三谷歌披露测试环境里 Gemini 4 Hydrogen 和 Carbon 的代码副本被拷走，公开文字没有写权重丢了或没丢。周四 Qwen-Image-3.5 把文生图、图生图和多轮改图放进同一个模型。周五 Grok 5 进入封闭测试，官方称工程基准超过其他已公开前沿模型；Qwen-Audio-4 把实时语音、识别和合成拆成三个模型；River-1-Base 是 2.66T 参数的开放权重基座。",
          },
        ]} />
      </Section>

      <Section id="voices" heading="值得补看的声音" caption="按本周早报（关注和列表来源的栏目）里作为条目作者出现的天数统计。">
        <Rows rows={[
          { title: "@dotey 宝玉", meta: "7 天都有", detail: "整理和转述主力：Anthropic 2026 软件工程访谈、按设计文章改排版、用 MCP 操作 AE 和 Blender、翁家翌的启发式学习，以及 Remy Gaskell 的个人 AI 操作系统对谈。" },
          { title: "@thsottiaux", meta: "7 天都有", detail: "Codex 额度重置的连续说明，从圣诞重置、多次预告，到周五的道歉，以及不要比一百万 token 的价格、要比完成一次任务的成本。" },
          { title: "@gregisenberg", meta: "6 天", detail: "agent 部门、会自己改作业的 agent、agent factory、先自动化自己的一周，以及 agent 安全入门的 10 条规则。" },
          { title: "@EianLu", meta: "5 天", detail: "免费音效库、视频镜头调度句、动画高光片段库、nano-code2video，以及开源布料运动计算 NeDO。" },
          { title: "@poteto", meta: "3 天", detail: "新项目里在用的 3 个 skill、Grok Build 多 Projects 协作的 7 天统计，以及用来追问建议把握的提示词。她对 Grok 5 的评价写明是私人评测。" },
        ]} />
        <LinkCards links={[
          { title: "宝玉：Remy Gaskell 对谈实录", site: "X · @dotey", href: x("dotey", "2138570246747234407") },
          { title: "thsottiaux：Codex 道歉与额度说明", site: "X · @thsottiaux", href: x("thsottiaux", "2138488687654748540") },
          { title: "gregisenberg：大约 30 分钟搭一个会自己改作业的 agent", site: "X · @gregisenberg", href: x("gregisenberg", "2136834481025925190") },
          { title: "EianLu：视频提示词末尾的镜头调度句", site: "X · @EianLu", href: x("EianLu", "2136648193702342891") },
          { title: "poteto：追问建议把握的提示词", site: "X · @poteto", href: x("poteto", "2138460115108057535") },
        ]} />
      </Section>

      <Section id="outside" heading="本周圈外热帖" caption="作者都不在你的关注里，且本周关注来源的各栏目没有单独收录过这些帖子。当前互动数为 2027-01-01 08:27（上海时间）抓取值。增长对比的是各帖此前一次早间记录。">
        <Rows rows={[
          {
            title: "@addyosmani：长文 How to hand Claude Code bigger work，讲怎样把更大的任务交给 Claude Code",
            detail: "你关注的 @miles_mazy 引用过，@bcherny 转发过文章链接。12 月 27 日 06:41 到 1 月 1 日 08:27，收藏从 6087 涨到 14340，点赞 2613 到 4959，转发 258 到 585，引用 110 到 246，回复 159 到 267。",
          },
          {
            title: "@naval：The Appocalypse，把工具、电商和多人体验分开判断",
            detail: "作者列出：工具、聚合和实用工具会被清掉；电商和记录系统变成利润被压缩的 API；游戏、社交媒体、通讯和交易市场这类多人体验会留下。你关注的 @berryxia 引用过。12 月 26 日 06:49 到 1 月 1 日 08:27，收藏从 8687 涨到 11328，点赞 13637 到 17582，转发 1076 到 1449，引用 335 到 538，回复 678 到 849。",
          },
          {
            title: "@XinWEN2001：一支 AI 动画从想法、图片到视频的全流程复盘",
            detail: "作者说前一天做的 AI 动画突然传播开，于是整理从 idea 到图片、再到视频的流程，并附风格提示词。你关注的 @Lonely__MH 引用过。12 月 28 日 06:43 到 1 月 1 日 08:27，收藏从 4813 涨到 6427，点赞 2310 到 3275，转发 320 到 427，引用 62 到 108，回复 142 到 211。",
          },
          {
            title: "@higgsfield_ai：用 Claude Opus 5.6 和 Higgsfield MCP 做可玩的滑板游戏",
            detail: "官方说 Claude 负责游戏逻辑、移动物理和招式系统，Higgsfield MCP 生成角色、贴图和环境资产。你关注的 @Saccc_c 转发过。12 月 26 日 06:49 到 1 月 1 日 08:27，收藏从 1163 涨到 2748，点赞 2104 到 4709，转发 330 到 549，引用 45 到 123，回复 127 到 273。",
          },
          {
            title: "@maxxu33：文件系统应算作 Agent 状态的一部分",
            detail: "他写自己越来越觉得 File System 应该是 Agent State 的一部分，并据此谈 Agent Sandbox，也写了「不知道是否正确」。你关注的 @ameliax111 引用过。12 月 27 日 06:41 到 1 月 1 日 08:27，收藏从 1212 涨到 2615，点赞 698 到 1460，转发 87 到 197，引用 19 到 46，回复 61 到 117。",
          },
        ]} />
        <LinkCards links={[
          { title: "@addyosmani 原帖", site: "X", href: x("addyosmani", "2136723307953262903") },
          { title: "@naval 原帖", site: "X", href: x("naval", "2136293319206633670") },
          { title: "@XinWEN2001 原帖", site: "X", href: x("XinWEN2001", "2136802299020472450") },
          { title: "@higgsfield_ai 原帖", site: "X", href: x("higgsfield_ai", "2136478641848463818") },
          { title: "@maxxu33 原帖", site: "X", href: x("maxxu33", "2136766146883752244") },
        ]} />
      </Section>

      <Section id="quiet" heading="本周安静的关注账号" caption="按各账号最近一条帖子（含回复和转发）的时间判断，读取于 2027-01-01 早上（上海时间）。你的 AI 列表成员都在关注列表里。时间均为上海时间。">
        <Table
          columns={["账号", "最近一条", "说明"]}
          rows={[
            ["@steveschoger", "9 月 16 日 19:36", "已安静三个多月"],
            ["@mattpocockuk", "11 月 25 日 23:54", "之后本周没有新帖"],
            ["@AndrewYNg", "12 月 11 日 07:09", "之后本周没有新帖"],
            ["@heykahn", "12 月 15 日 05:33", "之后本周没有新帖"],
            ["@paultrillo", "12 月 18 日 01:16", "之后本周没有新帖"],
            ["@emilkowalski", "12 月 18 日 21:07", "此前说要休圣诞假，2027 年回来，本周没有新帖"],
            ["@rowancheung", "12 月 21 日 23:22", "之后本周没有新帖"],
            ["@karpathy", "12 月 23 日 01:17", "之后本周没有新帖"],
            ["@ChatGPT", "12 月 23 日 07:39", "之后本周没有新帖"],
            ["@claudeai", "12 月 24 日 04:03", "之后本周没有新帖"],
            ["@AnthropicAI", "12 月 24 日 05:17", "之后本周没有新帖"],
            ["@GoogleDeepMind", "12 月 25 日 01:04", "之后本周没有新帖"],
            ["@sama", "12 月 25 日 02:14", "之后本周没有新帖"],
          ]}
        />
      </Section>

      <Section id="reads" heading="周末深读">
        <Rows rows={[
          { lead: "1", title: "gregisenberg：大约 30 分钟搭一个会自己改作业的 agent", detail: "先采访、写成 job.md，再用 good.md 和 judge 打分，改错写成 lessons.md。适合对照自己现在怎么给 agent 定任务和验收。" },
          { lead: "2", title: "Khazix：一年里迭代过的 AI 短视频工作流", detail: "画面分成口播、实拍、AI 视频和代码动效。动效改由代码完成后，制作时间明显缩短。适合想把短视频流程固定下来时读。" },
          { lead: "3", title: "宝玉整理：Remy Gaskell 对谈，搭建个人 AI 操作系统", detail: "对谈实录，讲怎样把个人的 AI 使用收成一套操作系统。适合周末对照自己的工具分工。" },
        ]} />
        <LinkCards links={[
          { title: "gregisenberg 的 agent 图文", site: "X · @gregisenberg", href: x("gregisenberg", "2136834481025925190") },
          { title: "Khazix 的短视频工作流", site: "X · @Khazix0918", href: x("Khazix0918", "2137783884465201645") },
          { title: "宝玉整理的个人 AI 操作系统对谈", site: "X · @dotey", href: x("dotey", "2138570246747234407") },
        ]} />
      </Section>

      <Section id="briefs" heading="本周早报">
        <LinkCards links={briefs} />
        <Text>本周推荐关注过：@threeaus、@thinkszyg、@maxxu33、@Trinkle23897。这四个账号目前都不在你的关注列表里。仅作建议，是否关注由你决定。</Text>
      </Section>
    </Page>
  );
}
