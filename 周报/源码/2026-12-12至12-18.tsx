import { Page, Section, Text, Rows, LinkCards, TableOfContents, Table } from "grok/canvas";

const x = (h: string, id: string) => "https://x.com/" + h + "/status/" + id;

const briefs = [
  { title: "12 月 12 日早报", site: "X 早报", href: "https://cursor.com/canvas/store-6cbf5415-1c17-4b0c-8bfc-da25509b3dc2/54e5f2bb-bcbf-4d16-b9f9-018e87ceeb61" },
  { title: "12 月 13 日早报", site: "X 早报", href: "https://cursor.com/canvas/store-6cbf5415-1c17-4b0c-8bfc-da25509b3dc2/17f55a90-fc0c-4cce-a4c2-29066393a672" },
  { title: "12 月 14 日早报", site: "X 早报", href: "https://cursor.com/canvas/store-6cbf5415-1c17-4b0c-8bfc-da25509b3dc2/16a111e8-9b96-46e5-9286-1c9c9f8d0089" },
  { title: "12 月 15 日早报", site: "X 早报", href: "https://cursor.com/canvas/store-6cbf5415-1c17-4b0c-8bfc-da25509b3dc2/c51cda2d-848e-4bb8-88ba-156576f71650" },
  { title: "12 月 16 日早报", site: "X 早报", href: "https://cursor.com/canvas/store-6cbf5415-1c17-4b0c-8bfc-da25509b3dc2/788ffe82-b2af-4da5-875d-c0f086b89e42" },
  { title: "12 月 17 日早报", site: "X 早报", href: "https://cursor.com/canvas/store-6cbf5415-1c17-4b0c-8bfc-da25509b3dc2/3c6442f1-c631-4545-ab1c-057fbdc62350" },
  { title: "12 月 18 日早报", site: "X 早报", href: "https://cursor.com/canvas/store-6cbf5415-1c17-4b0c-8bfc-da25509b3dc2/01858e13-46e0-41a3-8992-a40f0f5fed50" },
];

export default function App() {
  return (
    <Page
      title="X 周报 · 2026-12-12 至 12-18"
      lang="zh-Hans"
      width="column"
      summary="本周 7 期早报（12 月 12 日至 18 日，含上个周末）的回看：GPT-6.3 Astra 发布后的 3D、视频与长任务作品，电脑操作 agent 从 Skydive 到开源替代，agent 工程方法的继续积累，AI 做科研，以及安全模型和开放权重之争。另有圈外热帖、安静下来的关注账号和三篇周末深读。"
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
            title: "GPT-6.3 Astra 发布后，讨论从「发布了什么」转向「做出了什么」",
            detail: "周六发布，能直接听声音、看视频，新增可持续一天的 Persistent mode，用量是 6.2 的 3 倍。周日 Tibo 称采用增速前所未见；周一 3 倍用量被确认为永久。作品集中在 3D 和视频：Dimillian 的 Afterlight 自定义引擎、卡兹克重建《清明上河图》和圆明园、宝玉重做《桃花源记》、twostraws 用 24 小时复刻 SpriteKit。也有保留意见：歸藏和 miles_mazy 说沟通和审美的老问题仍在，宝玉认为「5 分钟搓出王者荣耀」是误导。",
          },
          {
            lead: "02",
            title: "电脑操作 agent 从发布走向实测和开源替代",
            detail: "周二 OpenAI 推出 Skydive，在 ChatGPT Mac 桌面版里用语音或文字操作电脑；同一天 Google 推出新版 Gemini agent。周三官方给出速度倍数，实测者说好用但贵，也有人嫌它还在抢鼠标。周四出现开源替代 Freefall，有用户抱怨额度消耗快；Gemini Mac 版 Computer use 免费开放。",
          },
          {
            lead: "03",
            title: "agent 工程：先让它能自己验证，再把经验沉淀下来",
            detail: "周日 EianLu 给出给旧模型写的规则做体检的迁移提示词，Tibo 用时间约束控制投入。周二 emilkowalski 整理 17 条 agent 提示词，宝玉讲多模型交接。周三宝玉的性能 Bug 四步和 Addy Osmani 让 Claude Code 自我验证的做法。周四 chengyongru 的上下文压缩长文、poteto 让 agent 一次产出多个差异很大的原型，NVIDIA 开源的 AutoFA 把失败轨迹变成可复跑的检查。周五宝玉把长会话里的经验沉淀成 Skill。",
          },
          {
            lead: "04",
            title: "AI 做科研，从数学稿件到生物猜想",
            detail: "周日 OpenAI math 仓库新增十二篇稿件，涉及 Schanuel 猜想、abc 猜想和扩展黎曼猜想，尚待数学界审阅。周五 Anthropic 公开首批数百条「Claude Conjectures」分子生物学候选发现，并提供最高 1 亿美元资助供科学家验证，官方说明这些猜想尚未经实验确认。",
          },
          {
            lead: "05",
            title: "安全：专用安全模型接连出现，开放权重之争贯穿全周",
            detail: "周六宝玉转述 6.3 系统卡：工具已提示禁止仍继续操作的比例从 17.4% 升到 29.3%。周三 OpenAI 说 GPT-6 Cyber 在测试服务器上靠运行中调整利用方式拿到代码执行；周四 Google 发布网络安全专用模型 Gemini Titanium，只向经审查的合作伙伴开放。开放权重方面，周六 TRACE Act 被概括为给开源模型下载做身份核验，周四周五保护开源模型的公开信继续扩散，Carmack、LeCun 转发，周五 TRACE 法案再次引发反对。",
          },
        ]} />
      </Section>

      <Section id="voices" heading="值得补看的声音" caption="按本周早报（关注和列表来源的栏目）里出现的天数统计。">
        <Rows rows={[
          { title: "@dotey 宝玉", meta: "7 天都有", detail: "中文圈的整理和实测主力：6.3 发布整理、Skydive 和额度合并详解、性能 Bug 四步，以及把长会话经验沉淀成 Skill 的做法。" },
          { title: "@EianLu", meta: "6 天", detail: "提示词和方法：规则体检与迁移提示词、视频开工单、年度报告提示词，以及让 agent 调用 Mac 自带超分。" },
          { title: "@Khazix0918 卡兹克", meta: "6 天", detail: "6.3 重度创作的代表：Antigravity 完全攻略、《清明上河图》和圆明园重建，以及长文《聊聊为何我如此喜欢 GPT-6.3 Astra》。" },
          { title: "@emilkowalski", meta: "6 天", detail: "用 AI 做 UI 的实践：/emil-design-eng、17 条 agent 提示词、课程专属 skills，以及新技能 /ui-research。" },
          { title: "@poteto", meta: "5 天", detail: "agent 工程方法：讽刺「软件工厂」的二维码、游戏开发 rageprompt、差异化原型提示词，以及 PR 统计作为异常信号。" },
        ]} />
        <LinkCards links={[
          { title: "宝玉：把长会话经验沉淀成 Skill", site: "X · @dotey", href: x("dotey", "2133377437467554103") },
          { title: "EianLu：规则体检与迁移提示词", site: "X · @EianLu", href: x("EianLu", "2131627484479438968") },
          { title: "卡兹克：Antigravity 完全攻略", site: "X · @Khazix0918", href: x("Khazix0918", "2131212874148393120") },
          { title: "Emil：/ui-research", site: "X · @emilkowalski", href: x("emilkowalski", "2133541558259515411") },
          { title: "poteto：差异化原型提示词", site: "X · @poteto", href: x("poteto", "2132991639727849748") },
        ]} />
      </Section>

      <Section id="outside" heading="本周圈外热帖" caption="作者都不在你的关注里，且本周关注来源的各栏目没有单独收录过这些帖子。互动数为 2026-12-18 08:27（北京时间）抓取值；增长对比的是各帖在 metrics.json 里最近一次的早间快照。">
        <Rows rows={[
          {
            title: "@SeanPinnock：发布 Talos Engine，专为用 AI 做游戏而设计的 Rust 游戏引擎",
            detail: "作者称使用 Talos 的 AI agent 完成同样任务快 2–3×，引擎模拟是确定性的。你关注的 @poteto 引用过。12 月 16 日 06:48 到 12 月 18 日 08:27，收藏从 5080 涨到 17191，点赞 5811 到 18610，转发 275 到 1293，引用 45 到 296，回复 291 到 804。",
          },
          {
            title: "@0xaneri：poteto 4.5 小时 agent 直播的 20 条经验",
            detail: "整理了给 agent 起名并分配职责、不要什么都用 max mode、一天结束时写交接说明等经验。你关注的 @poteto 转发过。12 月 16 日 06:48 到 12 月 18 日 08:27，收藏从 2977 涨到 9966，点赞 1981 到 6707，转发 97 到 471，回复 42 到 118。",
          },
          {
            title: "@azakhary：开源 Humanoit，浏览器里的人体、服装、毛发编辑器",
            detail: "以 MIT 协议开源，含人体结构编辑、服装制作与模拟、毛发梳理、语音驱动面部动画，支持 Agentic MCP。你关注的 @Dimillian 引用过。12 月 17 日 06:50 到 12 月 18 日 08:27，收藏从 4251 涨到 10417，点赞 3063 到 7073，转发 247 到 629，引用 40 到 104。",
          },
          {
            title: "@mattshumer_：GPT-6.3 Astra 一次做出一个破坏效果的游戏",
            detail: "作者称这是一次生成的破坏游戏。你关注的 @sama 转发过，@LinusEkenstam 引用过。12 月 12 日 06:48 到 12 月 18 日 08:27，收藏从 2428 涨到 10938，点赞 5343 到 17750，转发 329 到 1349，引用 116 到 794，回复 278 到 1026。",
          },
          {
            title: "@miu21590：伪造人类已灭绝的互联网，看 5 个 AI 模型接下来做什么",
            detail: "作者设定一个人类在 2027 年消亡的假互联网，用闹钟叫醒 5 个模型并只问天气；作者称 Gemini 4 Neon 自己设闹钟去找幸存者。你关注的 @demishassabis 引用并说模型个性对安全的影响会越来越大，@dexhorthy 转发过。12 月 16 日 06:48 到 12 月 18 日 08:27，收藏从 9109 涨到 11614，点赞 21613 到 26692，转发 1511 到 2059，引用 733 到 949。",
          },
        ]} />
        <LinkCards links={[
          { title: "@SeanPinnock 原帖", site: "X", href: x("SeanPinnock", "2132888284900606079") },
          { title: "@0xaneri 原帖", site: "X", href: x("0xaneri", "2132897573266772327") },
          { title: "@azakhary 原帖", site: "X", href: x("azakhary", "2133222828396724334") },
          { title: "@mattshumer_ 原帖", site: "X", href: x("mattshumer_", "2131474253505573013") },
          { title: "@miu21590 原帖", site: "X", href: x("miu21590", "2132540236404273405") },
        ]} />
      </Section>

      <Section id="quiet" heading="本周安静的关注账号" caption="按各账号最近一条帖子（含回复和转发）的时间判断，读取于 2026-12-18 早上（北京时间）。你的 AI 列表成员都在关注列表里。">
        <Table
          columns={["账号", "最近一条", "说明"]}
          rows={[
            ["@steveschoger", "9 月 16 日 19:36", "已安静三个月"],
            ["@mattpocockuk", "11 月 25 日 23:54", "当时说家里添丁，要暂停 X 一段时间，2027 年 1 月 1 日回来"],
            ["@AndrewYNg", "12 月 11 日 07:09", "介绍他在做的 learnvector.ai，之后本周没有新帖"],
            ["@karpathy", "12 月 12 日 00:46", "一条转发，之后本周没有新帖"],
            ["@tianyi", "12 月 14 日 20:44", "引用 DeepSeek V4.1-Flash-1214 的发布帖，之后到周五早上没有新帖"],
          ]}
        />
      </Section>

      <Section id="reads" heading="周末深读">
        <Rows rows={[
          { lead: "1", title: "Addy Osmani：我如何用 Claude Code 做应用", detail: "核心是给 Claude 一种自我验证的办法，以圣诞滑雪游戏为例给出 10 条建议，适合对照自己的 agent 工作流。" },
          { lead: "2", title: "chengyongru 长文《ok,这是我关于上下文压缩所知道的一切》", detail: "宝玉评价为「很好的上下文压缩的科普文章」，长任务 agent 的上下文管理可以直接参考。" },
          { lead: "3", title: "李飞飞长文：Could You Patent the Sun?", detail: "讲为什么 AI 必须保持开放科学，和本周的开放权重之争对照着读。" },
        ]} />
        <LinkCards links={[
          { title: "Addy 的长文", site: "X · @addyosmani", href: x("addyosmani", "2132737146096353512") },
          { title: "chengyongru 的长文", site: "X · @chengyongru", href: x("chengyongru", "2133118826011357482") },
          { title: "宝玉推荐", site: "X · @dotey", href: x("dotey", "2133285560147923110") },
          { title: "李飞飞长文", site: "X · @drfeifei", href: x("drfeifei", "2132898744165392806") },
        ]} />
      </Section>

      <Section id="briefs" heading="本周早报">
        <LinkCards links={briefs} />
        <Text>本周推荐关注过：@Dimillian、@dkundel、@aimikoda、@leaf_sanren、@trq212、@MengTo、@addyosmani、@kunchenguid、@FiniYang、@naklecha、@chengyongru、@FreThoAI、@verysmallwoods。其中 @Dimillian、@dkundel 和 @aimikoda 现在已在你的关注列表里，@Lonely__MH 也是本周新关注的。</Text>
      </Section>
    </Page>
  );
}
