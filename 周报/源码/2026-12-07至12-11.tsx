import { Page, Section, Text, Rows, LinkCards, BulletList, TableOfContents, Table } from "grok/canvas";

const x = (h: string, id: string) => "https://x.com/" + h + "/status/" + id;

const briefs = [
  { title: "12 月 8 日早报", site: "X 早报", href: "https://cursor.com/canvas/store-6cbf5415-1c17-4b0c-8bfc-da25509b3dc2/7270f49f-8d8b-4194-a84a-f314505745ac" },
  { title: "12 月 9 日早报", site: "X 早报", href: "https://cursor.com/canvas/store-6cbf5415-1c17-4b0c-8bfc-da25509b3dc2/8a31683a-57c4-442a-b232-74f7a579fe3c" },
  { title: "12 月 10 日早报", site: "X 早报", href: "https://cursor.com/canvas/store-6cbf5415-1c17-4b0c-8bfc-da25509b3dc2/4fb318d6-b4e9-4e05-a5bf-386ed23dd1e3" },
  { title: "12 月 11 日早报", site: "X 早报", href: "https://cursor.com/canvas/store-6cbf5415-1c17-4b0c-8bfc-da25509b3dc2/5dc42911-3708-4c26-9a00-672a71963c78" },
];

export default function App() {
  return (
    <Page
      title="X 周报 · 2026-12-07 至 12-11"
      lang="zh-Hans"
      width="column"
      summary="本周 4 期早报（12 月 8 日至 11 日）的回看：agent 工程方法、主动工作 agent、Nano Banana 3 的玩法扩散、AI 做科研，以及安全线上的新边界。另有圈外热帖、安静下来的关注账号和三篇周末深读。"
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
            title: "agent 工程：少做提前抽象，用确定性检查兜底",
            detail: "周二 poteto 给出把 agent 判断变成类型、lint、测试和形式化检查的清单，宝玉和 miles_mazy 从设计模式和工具封装的角度得出同样结论。之后几天接着往下走：妄想式提示词把目标定到 100 倍，poteto 的「快 100 倍」加 Vjeux 的失败即复盘，卡兹克的 Agent Cast 让现有客户端互相派活，Emil Kowalski 用 /doctor 发现新模型需要的叮嘱更少。",
          },
          {
            lead: "02",
            title: "个人 agent 从「你问它答」转向「它先做、你审」",
            detail: "周三 ChatGPT 的 dot 有了自己的邮箱 dotmail，Claude 接入 QuickBooks。周五 Claude Duet 结束研究预览，会自己查邮件和日历、先动手再交回审阅。Mollick 认为这类个人 agent 预示组织里接下来会发生什么。",
          },
          {
            lead: "03",
            title: "Nano Banana 3 发布后，玩法一路扩散",
            detail: "周三发布，可拆图层、出透明背景、最高 8K。随后出现精灵图建站、精灵帧加音频频谱图、把词藏进场景；圈外有人用它编辑频谱图来改音频。周五归藏实测认为 Midjourney V9 的美学更好，并说 Nano Banana 3 的美学较上一代退步。",
          },
          {
            lead: "04",
            title: "AI 做科研，从找数据到重建结构",
            detail: "周三博士生用 Claude 在 TESS 数据里找到矮行星候选，Mollick 说数学几乎每天都有新突破（仍待验证）。周五 AlphaFold Kinome 公开 150M+ 信号预测，GPT-6.2 Astra 几小时完成通常要几周的冷冻电镜三维重建。",
          },
          {
            lead: "05",
            title: "安全：AI 找漏洞，厂商也在划线",
            detail: "周三 OpenAI 说 Codex 参与发现 .NET Framework 严重漏洞并追踪影响面。周四 Anthropic 禁止用 Claude 研究破解常用密码，英国 AISI 测得开放权重模型的攻击能力追平 6 月闭源前沿。周五宝玉提醒 GitHub Issue 评论里藏着诱导执行的 PowerShell，gdb 用 GPT-6.2 Cyber 修补了旅行路由器。",
          },
        ]} />
      </Section>

      <Section id="voices" heading="值得补看的声音" caption="按本周早报里出现的天数统计。">
        <Rows rows={[
          { title: "@dotey 宝玉", meta: "4 天都有", detail: "中文圈的整理和实测主力：Nano Banana 3、Gemini 转写的价格与榜单、Anthropic 密码政策，还有 GitHub Issue 恶意脚本提醒。", },
          { title: "@emollick", meta: "4 天都有", detail: "从科学组织方式、AI 解数学、推理能耗，到个人 agent 与 25,000 个 agent 的群体，适合看趋势判断。" },
          { title: "@emilkowalski", meta: "4 天都有", detail: "用 AI 做 UI 的实践：课程 AI for UI、/interrupt-ui、一次性工具，以及用 /doctor 精简 skill。" },
          { title: "@poteto", meta: "3 天", detail: "agent 工程方法的主要来源：确定性护栏清单、「快 100 倍」一句话、编程语言本身是一种 harness。" },
          { title: "@fofrAI", meta: "3 天", detail: "观察名单账号，你未关注。Nano Banana 3 的多种用法和提示词，多数由补漏或转发进入早报。" },
        ]} />
        <LinkCards links={[
          { title: "宝玉：GitHub Issue 恶意脚本", site: "X · @dotey", href: x("dotey", "2130854891497329014") },
          { title: "Mollick：个人 agent 是组织的前兆", site: "X · @emollick", href: x("emollick", "2131116446688153966") },
          { title: "Emil：/doctor 精简 skill", site: "X · @emilkowalski", href: x("emilkowalski", "2130796150353506634") },
          { title: "poteto：语言是一种 harness", site: "X · @poteto", href: x("poteto", "2130810986537885779") },
        ]} />
      </Section>

      <Section id="outside" heading="本周圈外热帖" caption="作者都不在你的关注里，且本周关注来源的各栏目没有单独收录过这些帖子。互动数为 2026-12-11 08:29 至 08:31（北京时间）抓取值；增长对比的是 12 月 10 日早上的快照。">
        <Rows rows={[
          {
            title: "@JeanRemiKing：Meta 发布 Universal Brain Model",
            detail: "面向人脑活动的基础模型，论文、代码、权重和基准全部公开。你关注的 @ylecun 转发过。12 月 10 日 06:40 到 12 月 11 日 08:29，收藏从 6216 涨到 9455，点赞 7027 到 10432，转发 1136 到 1785，引用 273 到 478，回复 223 到 311。",
          },
          {
            title: "@Perfect：Intelligent Media，把推荐算法和生成视频合在一起",
            detail: "实时生成按人定制的互动视频内容，并宣布 7000 万美元种子轮。你关注的 @swyx 和 @emollick 都引用过。12 月 10 日约 06:38 到 12 月 11 日 08:31，收藏从 2481 涨到 3475，引用 1346 到 2023，回复 1105 到 1601，点赞 2167 到 2875。引用和回复涨得比点赞快，讨论多于赞同。",
          },
          {
            title: "@Gemini_Notebook：用 Nano Banana 3 把笔记变成可修改的多格漫画",
            detail: "可自定义画风、语言、格式和长度，当天向 Pro 和 Ultra 用户推出。你关注的 @berryxia 引用过，@demishassabis 转发过。12 月 10 日约 06:38 到 12 月 11 日 08:31，收藏从 4964 涨到 5418，点赞 10668 到 11389，转发 1086 到 1201。",
          },
          {
            title: "@anion_ex：用 Nano Banana 3 编辑音频频谱图",
            detail: "用自然语言让生图模型给频谱图去白噪音、加鸟鸣、删词，作者自报全部完成。你关注的 @dotey 转发过。12 月 10 日 06:40 到 12 月 11 日 08:29，收藏从 1074 涨到 1695，点赞 1597 到 2398，转发 173 到 263。",
          },
          {
            title: "@GoogleWorkspace：Gemini agent 进入 Gmail、Docs、Chat 和 Calendar",
            detail: "在你已经在用的工作区里处理多步工作。你关注的 @dotey 引用过。12 月 10 日约 06:38 到 12 月 11 日 08:31，收藏从 786 涨到 1199，引用 136 到 255，点赞 2205 到 3002。",
          },
        ]} />
        <LinkCards links={[
          { title: "@JeanRemiKing 原帖", site: "X", href: x("JeanRemiKing", "2130621090518974743") },
          { title: "@Perfect 原帖", site: "X", href: x("Perfect", "2130377192735711372") },
          { title: "@Gemini_Notebook 原帖", site: "X", href: x("Gemini_Notebook", "2130352308068524537") },
          { title: "@anion_ex 原帖", site: "X", href: x("anion_ex", "2130544415945216059") },
          { title: "@GoogleWorkspace 原帖", site: "X", href: x("GoogleWorkspace", "2130672680235942376") },
        ]} />
      </Section>

      <Section id="quiet" heading="本周安静的关注账号" caption="按各账号最近一条帖子（含回复和转发）的时间判断，读取于 2026-12-11 早上（北京时间）。你的 AI 列表成员都在关注列表里。">
        <Table
          columns={["账号", "最近一条", "说明"]}
          rows={[
            ["@karpathy", "12 月 1 日 00:29", "一条转发，之后本周没有新帖"],
            ["@mattpocockuk", "11 月 25 日 23:54", "当时说家里添丁，要暂停 X 一段时间"],
            ["@steveschoger", "9 月 16 日 19:36", "已安静近三个月"],
            ["@tianyi", "12 月 7 日 22:57", "一条转发，之后到周五早上没有新帖"],
          ]}
        />
      </Section>

      <Section id="reads" heading="周末深读">
        <Rows rows={[
          { lead: "1", title: "poteto：把 agent 的判断变成确定性检查的技术清单", detail: "本周 agent 工程讨论的起点，可以对照自己的仓库挑一项落地。" },
          { lead: "2", title: "World Labs：Atlas 世界模型 72 页技术报告", detail: "李飞飞宣布公开技术细节，代码和开放权重定于明年初跟进。" },
          { lead: "3", title: "Claude 团队：合并的改动多了 7 倍，回滚率降到三分之一", detail: "讲他们如何决定哪些 PR 仍需人工审查，并用一年的事故和回滚检验。" },
        ]} />
        <LinkCards links={[
          { title: "poteto 的清单", site: "X · @poteto", href: x("poteto", "2130046873268334977") },
          { title: "李飞飞：Atlas 技术报告", site: "X · @drfeifei", href: x("drfeifei", "2130364010222797031") },
          { title: "Justin Johnson：72 页报告", site: "X · @jcjohnss", href: x("jcjohnss", "2130408215729021132") },
          { title: "ClaudeDevs 帖子", site: "X · @ClaudeDevs", href: x("ClaudeDevs", "2130803209757458886") },
          { title: "博客：our PRs doubled every 45 days", site: "claude.dev", href: "https://claude.dev/blog/our-prs-doubled-every-45-days/" },
        ]} />
      </Section>

      <Section id="briefs" heading="本周早报">
        <LinkCards links={briefs} />
        <Text>本周推荐关注过：@almonk、@ahatamiz1、@_philschmid、@OfficialLoganK、@Vjeux、@anion_ex、@isaacdsign、@xikhar。其中 @_philschmid 和 @OfficialLoganK 现在已在你的关注列表里。</Text>
      </Section>
    </Page>
  );
}
