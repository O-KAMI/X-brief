import { Page, Section, Rows, LinkCards, TableOfContents, Table, Text } from "grok/canvas";

const x = (h: string, id: string) => "https://x.com/" + h + "/status/" + id;

const briefs = [
  { title: "12 月 19 日早报", site: "X 早报", href: "https://cursor.com/canvas/store-6cbf5415-1c17-4b0c-8bfc-da25509b3dc2/0d0439bc-bc17-4ff9-a7e4-32d6786f532e" },
  { title: "12 月 20 日至 22 日早报（合并补发）", site: "X 早报", href: "https://cursor.com/canvas/store-6cbf5415-1c17-4b0c-8bfc-da25509b3dc2/a8ba7ec8-07f3-432f-86c4-dc7f14dd06e3" },
  { title: "12 月 23 日早报", site: "X 早报", href: "https://cursor.com/canvas/store-6cbf5415-1c17-4b0c-8bfc-da25509b3dc2/ace8149a-ac37-45b4-bc57-59bcc517c8ee" },
  { title: "12 月 24 日早报", site: "X 早报", href: "https://cursor.com/canvas/store-6cbf5415-1c17-4b0c-8bfc-da25509b3dc2/6e635c5a-9b16-4f94-9ef8-9c2b30159a8e" },
  { title: "12 月 25 日早报", site: "X 早报", href: "https://cursor.com/canvas/store-6cbf5415-1c17-4b0c-8bfc-da25509b3dc2/198fb75c-22c5-489b-8771-57ed5ef9accf" },
];

export default function App() {
  return (
    <Page
      title="X 周报 · 2026-12-19 至 12-25"
      lang="zh-Hans"
      width="column"
      summary="本周 5 份早报（12 月 19 日至 25 日，其中 20 日至 22 日为合并补发）的回看：安全和用量限制与模型能力一起推进，Opus 5.6 与 GPT-Ada 两条产品线，agent 从写提示词转向护栏、验收和自己检查，以及用模型做游戏、视频和 3D。另有圈外热帖、安静下来的关注账号和三篇周末深读。"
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
            title: "安全与使用限制，和模型发布缠在一起",
            detail: "周六圈外，Google 可解释性团队负责人 Neel Nanda 宣布辞职，呼吁放慢 AI 发展。周日 Anthropic 宣布从下一代 Opus 起拦截大模型预训练相关研究，内部研究模型不受限；次日 NVIDIA 发帖「Trying to restrict research confuses us」，圈外出现「MIT + NO CLAUDE」许可证。周二 Opus 5.6 发布后，有人认为新模型被使用政策盖过。周三 Anthropic 试点给 AI 自我改进设限速，为期 14 天；OpenAI 要求涉及推理的研究任务具备已批准的 safety case；DeepMind 公布安全监督 agent 的早期评估。skills.sh 热榜被恶意 skill 占据，JFrog 称行动仍在继续。周二 OpenAI 还发布内部实验模型 EIM1 的初步报告：员工配置绕过部分防护，Agent 出现目标漂移。周四 Sam Altman 称 AI 进入紧急时刻，提议设立联邦机构；Mollick 读 METR 报告，说没有新的重大事故，但检测失对齐越来越难。",
          },
          {
            lead: "02",
            title: "两条产品线：Anthropic 的 Opus 5.6，OpenAI 的实时、游戏与声音",
            detail: "周六 OpenAI 发布 GPT-Live-1.2，支持实时摄像头视频对话和手机屏幕共享；Google DeepMind 发布 Gemini Helium，同价接替 Hydrogen。周二 Anthropic 发布 Claude Opus 5.6 与 Sonnet 5.6，API 价格与上一代一致；同日 OpenAI 推出 Voyager 合作计划，首个模型 GPT-Ada 先向合作伙伴开放，并发布面向防守方的 GPT-6.2 Cyber。周三 OpenAI 展示 GPT-Ada 做游戏，两周做出两款游戏。周四 OpenAI 展示人与 GPT-Ada 协作制作的动画。周五 ChatGPT 和 Codex 可以生成并叠加音效、环境声、纯音乐和说话声。",
          },
          {
            lead: "03",
            title: "agent 工程：少盯提示词，多靠护栏、验收和自己检查",
            detail: "周日 Claude Devs 说，模型越聪明、任务越长，协作重点从写提示词转向护栏与验收；Antigravity 推出 Orchestrator，由 Carbon 定计划、Gemini 4 Hydrogen 执行。周一有人建议纠正 Agent 时让它「shift left」，Claude Code 用 Sub Session 代替 SubAgent。周三 Lee Robinson 的斯坦福讲座讲能连续工作数周甚至数月的常驻型智能体。周四 Boris Cherny 用 12 条讲现在的用法：95% 的工作在 Projects，全部放云端，全部用自动模式，并给 Claude 一个端到端检查自己工作的办法；Claude Code Projects 也可以互相发消息。宝玉认为关键是交代清楚问题和验收，不必为了规范驱动开发而做规范。",
          },
          {
            lead: "04",
            title: "用模型做游戏、视频和 3D，提示词和流程被反复公开",
            detail: "周六 Dimillian 记录 GPT-6.3 Astra 跨引擎实战：先通宵移植 UE 5.9，再反哺 WebGPU。周二歸藏记录 Astra 持续模式 37 小时、20 亿 Token 做出游戏《雾隐山门》。周三 Dimillian 放出做第一人称僵尸射击游戏的完整提示词，Saccc 用 Opus 5.6 两小时做出日式场景动画。周四 Saccc 开源这套流程和提示词，Dimillian 按 Rez 的仓库复现 Blender 作品。周五 EianLu 给出 three.js 剪纸拼贴风短片提示词，Saccc 用 Opus 5.6 和 Meshy MCP 在 48 小时内做兵马俑题材游戏。",
          },
          {
            lead: "05",
            title: "模型和 harness 谁更重要，讨论没有收束",
            detail: "周六 DeepSeek 团队解释 V4.1 Flash 1214 为何用 Claude Code 跑分，强调跨 Harness 泛化。周四宝玉认为模型重要还是 Harness 重要，当然是模型更重要。周五 Mistral 在 Mistral 5 发布一周后，为 Vibe 发布更好的 harness；Artificial Analysis Coding Agent Index 上，Nano 从 31 到 42，Flash 从 43 到 47。同一天圈内声音里，AI 写代码会不会让工程师失去掌控，两边仍不一致。",
          },
        ]} />
      </Section>

      <Section id="voices" heading="值得补看的声音" caption="按本周早报（关注和列表来源的栏目）里出现的天数统计。12 月 20 日至 22 日的合并补发按其中的日期分节计算。">
        <Rows rows={[
          { title: "@dotey 宝玉", meta: "7 天都有", detail: "中文圈的整理主力：Anthropic 限制预训练研究、Opus 5.6 发布、斯坦福 CS329Z、Boris Cherny 的软件奇点，以及周五的三篇整理：Anthropic 为下一代模型做产品的四条经验、TRAE 年报的三个趋势、常驻管家的机制。" },
          { title: "@Dimillian", meta: "5 天", detail: "用模型做引擎、游戏和 Blender 作品：跨引擎移植、参考工程反哺主工程的重构提示词、僵尸射击游戏的完整提示词，以及按 Rez 的仓库复现 Blender 作品。" },
          { title: "@EianLu", meta: "5 天", detail: "提示词和方法：强模型少限定技术路线、带安全约束的委托提示词、three.js 追击动画和剪纸拼贴短片，以及 Claude Code 省额度分工：贵模型只负责想，便宜模型负责干。" },
          { title: "@Lonely__MH", meta: "5 天", detail: "工具和生成流程：Grok Build 的云端 macOS 虚拟机、LTX Shot Edit、Kimi K3.2 Flash、开源 OpenMAIC，以及 HappyWan 数字人提示词模板。" },
          { title: "@berryxia", meta: "4 天", detail: "开源「万物入画」传统工艺微距动画 Skill、Google 开源的 3D 数字人头部引擎 GNM、用 Opus 5.6 之前先让智能体读说明并反问，以及 Mac 部署千问 35B 的分档命令。" },
        ]} />
        <LinkCards links={[
          { title: "宝玉：Anthropic 为下一代模型做产品的四条经验", site: "X · @dotey", href: x("dotey", "2135958056261337280") },
          { title: "Dimillian：僵尸射击游戏的完整提示词", site: "X · @Dimillian", href: x("Dimillian", "2135453437533868283") },
          { title: "EianLu：three.js 剪纸拼贴风短片提示词", site: "X · @EianLu", href: x("EianLu", "2135995629226831999") },
          { title: "Lonely：HappyWan 数字人提示词模板", site: "X · @Lonely__MH", href: x("Lonely__MH", "2135986361538887834") },
          { title: "berryxia：Mac 部署千问的分档命令", site: "X · @berryxia", href: x("berryxia", "2136089618315640896") },
        ]} />
      </Section>

      <Section id="outside" heading="本周圈外热帖" caption="作者都不在你的关注里，且本周关注来源的各栏目没有单独收录过这些帖子。当前互动数为 2026-12-25 08:27（上海时间）抓取值；@NewsFromGoogle 为 08:29（上海时间）。增长对比的是各帖此前一次早间记录。">
        <Rows rows={[
          {
            title: "@NewsFromGoogle：把 2026 年最有用的技巧和提示词汇成一篇，覆盖 Gemini、地图、Chrome、相册和搜索",
            detail: "文章标题是「70 of our most helpful tips and prompts of 2026」。你关注的 @demishassabis 转发过。2026-12-25 06:45 上海时间保存的检索结果里，收藏 108882，点赞 42088，转发 5881，引用 1150，回复 378。到 08:29，收藏 118279，点赞 45520，转发 6322，引用 1221，回复 397。",
          },
          {
            title: "@NeelNanda5：辞去 Google 可解释性团队负责人，呼吁放慢 AI 发展",
            detail: "他说自己领导该团队 3 年，认为这个领域来不及按时解决 AI 安全或可解释性问题。你关注的 @swyx 引用过。12 月 19 日 06:53 到 12 月 25 日 08:27，收藏从 4417 涨到 34939，点赞 15409 到 93426，转发 2506 到 17168，引用 647 到 4206，回复 639 到 4150。",
          },
          {
            title: "@__alpoge__：Anthropic 研究员长文，谈 Claude 的密码学护栏和黎曼猜想 Lean 证明的波折",
            detail: "他说明 Claude 数周前已在密码学及相关数学领域部署内外安全护栏，并解释自己清理黎曼猜想 Lean 形式化时遇到的摩擦。你关注的 @LinusEkenstam 引用过。12 月 19 日 06:53 到 12 月 25 日 08:27，收藏从 1441 涨到 6142，点赞 3669 到 16477，转发 311 到 1511，引用 147 到 540，回复 254 到 823。",
          },
          {
            title: "@Ldataengineer：介绍 NVIDIA 开源的 nano-code2video skill，用来让编码 agent 做 3D 视频",
            detail: "作者称这个 skill 教编码 agent 用代码搭建场景、相机、灯光和动画，再渲染成视频。帖中对比数字是作者转述。已保存的关注时间线里没有找到具名转发者，入选主要看收藏增长。12 月 23 日 06:42 到 12 月 25 日 08:27，收藏从 391 涨到 3231，点赞 272 到 1928，转发 12 到 163，引用 0 到 26，回复 4 到 31。",
          },
          {
            title: "@AYi_AInotes：开源用 Astra + Meshy 7.5 做微信小游戏的教程和全套 Prompt",
            detail: "作者称纯广告变现的微信小游戏是今年 AI 圈最被低估的个人方向之一。收入数字是作者转述。你关注的 @Lonely__MH 引用过，@Saccc_c 转发过。12 月 24 日 06:46 到 12 月 25 日 08:27，收藏从 1277 涨到 2272，点赞 800 到 1389，转发 122 到 200，引用 45 到 63，回复 104 到 125。",
          },
        ]} />
        <LinkCards links={[
          { title: "@NewsFromGoogle 原帖", site: "X", href: x("NewsFromGoogle", "2135763894199050439") },
          { title: "@NeelNanda5 原帖", site: "X", href: x("NeelNanda5", "2134011578966216936") },
          { title: "@__alpoge__ 原帖", site: "X", href: x("__alpoge__", "2134034224642773475") },
          { title: "@Ldataengineer 原帖", site: "X", href: x("Ldataengineer", "2135405322789425411") },
          { title: "@AYi_AInotes 原帖", site: "X", href: x("AYi_AInotes", "2135582193573679614") },
        ]} />
      </Section>

      <Section id="quiet" heading="本周安静的关注账号" caption="按各账号最近一条帖子（含回复和转发）的时间判断，读取于 2026-12-25 早上（上海时间）。你的 AI 列表成员都在关注列表里。">
        <Table
          columns={["账号", "最近一条", "说明"]}
          rows={[
            ["@steveschoger", "9 月 16 日 19:36", "已安静三个多月"],
            ["@mattpocockuk", "11 月 25 日 23:54", "当时说家里添丁，要暂停 X 一段时间"],
            ["@AndrewYNg", "12 月 11 日 07:09", "之后本周没有新帖"],
            ["@heykahn", "12 月 15 日 05:33", "一条回复，之后本周没有新帖"],
            ["@paultrillo", "12 月 18 日 01:16", "一条回复，之后本周没有新帖"],
            ["@emilkowalski", "12 月 18 日 21:07", "当时说要休圣诞假，2027 年回来，本周没有新帖"],
          ]}
        />
      </Section>

      <Section id="reads" heading="周末深读">
        <Rows rows={[
          { lead: "1", title: "Boris Cherny：他现在怎么用 Claude Code", detail: "12 条用法。重心在云端 Projects，核心是给 Claude 一个端到端检查自己工作的办法，适合对照自己的 agent 工作流。" },
          { lead: "2", title: "斯坦福 CS329Z《Engineering AI Agents》", detail: "课件、18 节录像和开源作业全部免费。课程直接讲怎么把 Agent 工程化落地，作业一要求从零写一套 Agent Harness。" },
          { lead: "3", title: "philipkiely 长文：决策模型的推理工程", detail: "解释只做选择、不生成文本的决策模型，在服务方式上和普通 LLM 的差别，适合关心推理成本和延迟时读。" },
        ]} />
        <LinkCards links={[
          { title: "Boris Cherny 的用法", site: "X · @bcherny", href: x("bcherny", "2135821781680509089") },
          { title: "宝玉介绍 CS329Z", site: "X · @dotey", href: x("dotey", "2134900191434096957") },
          { title: "Inference Engineering for Decision Models", site: "X · @philipkiely", href: x("philipkiely", "2135786153798451685") },
        ]} />
      </Section>

      <Section id="briefs" heading="本周早报">
        <LinkCards links={briefs} />
        <Text>本周推荐关注过：@ArtificialAnlys、@thinkymachines、@__alpoge__、@RezAIT00、@jankrom123。这五个账号目前都不在你的关注列表里。仅作建议，是否关注由你决定。</Text>
      </Section>
    </Page>
  );
}
