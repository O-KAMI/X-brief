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
        <Quote key={v.href} cite={v.who}>{v.line}</Quote>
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
  src: "asset:greg-factory-" + n + ".png",
  alt: "gregisenberg 的 agent factory 流程图，第 " + n + " 张",
  ratio: "1440/1800",
  caption: "@gregisenberg 配图 " + n + "/10",
}));

const ai: Item[] = [
  {
    id: "codex-reset",
    who: "@thsottiaux",
    tags: ["一手亲历"],
    title: "Codex 的 Plus 重置：卡住后已完成，并预告今天还有一次",
    take: "thsottiaux 写「Plus reset got a bit stuck, but done now. Tomorrow there is another one to celebrate the holidays. Lands by 4pm PST.」这条发于上海时间 12 月 27 日 09:21。这里的 tomorrow 是 12 月 28 日。稍后他又写「The holidays is putting our GPU fleet to the test. Didn't expect you all to have so much to do」。",
    why: "昨天早报停在「It is time」，帖子本身还没写出 reset。这一条明确说 Plus 重置卡住后已经完成，并预告下一次。dotey 先后写了「27 日还有一次重置」和「28 日还有一次重置」，op7418、Lonely__MH 也转述了这次修复。",
    bg: "4pm PST 是太平洋标准时间下午 4 点，对应上海时间 12 月 28 日 08:00。Plus 指 ChatGPT Plus 用户的 Codex 用量额度。",
    voices: [
      { who: "@thsottiaux", line: "Plus reset got a bit stuck, but done now. Tomorrow there is another one to celebrate the holidays. Lands by 4pm PST.", href: x("thsottiaux", "2136995950824673692") },
      { who: "@op7418", line: "又重置了，刚才充值 plus 用户没有完成，他们修复了一下", href: x("op7418", "2136999080434008348") },
    ],
    links: [
      { title: "Plus reset got a bit stuck, but done now", site: "X · @thsottiaux", href: x("thsottiaux", "2136995950824673692") },
      { title: "The holidays is putting our GPU fleet to the test", site: "X · @thsottiaux", href: x("thsottiaux", "2137032230476333092") },
      { title: "27 日还有一次重置", site: "X · @dotey", href: x("dotey", "2137084006529151313") },
      { title: "28 日还有一次重置", site: "X · @dotey", href: x("dotey", "2137083863255888136") },
      { title: "op7418 转述", site: "X · @op7418", href: x("op7418", "2136999080434008348") },
    ],
  },
  {
    id: "aistudio-deploy",
    who: "@OfficialLoganK",
    tags: ["官方"],
    title: "预告：可从常用编程 agent 免费部署到 Google AI Studio",
    take: "Logan Kilpatrick 说，很快就能从你选用的编程 agent（Antigravity、Codex、Claude Code、Open Code 等）免费部署到 Google AI Studio。他写明目前在 early access testing，还没全面开放。",
    why: "这是产品侧的预告，不是已经上线的功能。ammaar 引用并说，很快可以从常用入口免费构建和部署。和昨天已报的 Antigravity 发布到 Cloud Run 不是同一件事。",
    bg: "Google AI Studio：Google 提供的模型试用与应用构建页面。early access 指小范围提前试用。",
    links: [
      { title: "Deploy to Google AI Studio from the coding agent of your choice", site: "X · @OfficialLoganK", href: x("OfficialLoganK", "2137237622418530322") },
      { title: "ammaar 引用", site: "X · @ammaar", href: x("ammaar", "2137242049082495300") },
    ],
  },
  {
    id: "higgsfield-mcp",
    who: "@higgsfield_ai",
    tags: ["官方"],
    title: "Higgsfield MCP 3.0：在 Claude 对话里做影片、游戏和音乐",
    take: "官方介绍 Higgsfield MCP 3.0：在 Claude 对话里做影片、游戏和音乐，可以从脚本、照片或一个想法开始。帖中列出 /anime 把脚本做成较长动画，/3d 从照片做 3D 模型，/use-roblox 做 Roblox 游戏，/music 和 /sfx 加声音。",
    why: "Saccc_c 转发了这条。同一天 Saccc_c 还转发了 Higgsfield Genkai：把任意视频转成动漫，可在 Higgsfield 使用，或在接入 Higgsfield MCP 的 Claude 里输入 /genkai。",
    bg: "MCP：让 Claude 等对话工具调用外部应用能力的连接方式。",
    links: [
      { title: "Meet Higgsfield MCP 3.0", site: "X · @higgsfield_ai", href: x("higgsfield_ai", "2137247790925578361") },
      { title: "Saccc_c 转发 MCP 3.0", site: "X · @Saccc_c", href: x("Saccc_c", "2137249397968949516") },
      { title: "Introducing Higgsfield Genkai", site: "X · @higgsfield", href: x("higgsfield", "2137297035049189542") },
    ],
  },
  {
    id: "bsd-math",
    who: "@gdb",
    tags: ["转述"],
    bulou: true,
    title: "OpenAI 数学仓库更新：完整的 Birch and Swinnerton-Dyer 猜想证明",
    take: "gdb 写道：「proof of the full Birch and Swinnerton-Dyer conjecture, including some related theory development」，并链到 danintheory 的帖子。danintheory 说他们给数学仓库做了一次迟到的圣诞更新，链接指向 github.com/openai/math 的 history.md。",
    why: "关注和列表里没有这条。这是观察名单上的 gdb 转发的仓库更新，不是关注圈里已经出现过的新闻。",
    bg: "Birch and Swinnerton-Dyer 猜想：关于椭圆曲线的一个著名数学猜想。帖子称给出了完整证明，这里只转述帖子说法，没有另行核验证明本身。",
    links: [
      { title: "proof of the full Birch and Swinnerton-Dyer conjecture", site: "X · @gdb", href: x("gdb", "2137109245749575957") },
      { title: "We made a (belated) merry update to our math repo", site: "X · @danintheory", href: x("danintheory", "2137083755848438014") },
      { title: "openai/math history.md", site: "GitHub", href: "https://github.com/openai/math/blob/main/history.md#december-25-2026" },
    ],
  },
];

const tutorials: Item[] = [
  {
    id: "greg-factories",
    who: "@gregisenberg",
    tags: ["一手亲历"],
    title: "gregisenberg：8 条 agent factory，流水线相同，只换 judge 的问题",
    take: "正文只有一句：how i build ai agent factories (content, software, ads, ideas, research, sales, support, etc)。10 张图说明每条线都是同一套：原料进入，三个 agent 各做一步，judge 打分，3 分及以下退回，4 或 5 分交给你批准，你改过的地方变成规则。",
    why: "抓取时收藏 2390。昨天他讲的是大约 30 分钟搭一个会自检的 agent；今天把同一套结构套到内容、软件、广告、点子、研究、销售、支持和「做出新 agent」。",
    img: gregImgs,
    links: [
      { title: "how i build ai agent factories", site: "X · @gregisenberg", href: x("gregisenberg", "2137196360676069418") },
    ],
  },
  {
    id: "shift-left",
    who: "@dotey · @addyosmani",
    tags: ["转述"],
    title: "shift left：发现 agent 犯错后，把检查提前，并亲眼看它失败一次",
    take: "Addy Osmani 说，当你发现自己在纠正 agent 的错误时，让它 shift left：修好这次错误，再补上本可以更早抓住它的检查。dotey 把这个词译成「前置」，并按软件开发生命周期解释：需求、设计、编码、测试与审查、上线，越往左越早。",
    why: "poteto 转发了 Addy 的原帖。dotey 用「新接口忘了权限检查」说明：写进 AGENTS.md 仍可能漏，写成对每个接口都检查权限的自动化测试更稳。他还强调最后一步：临时去掉修复，确认这道检查真的会报错。",
    bg: "shift left：软件工程里把测试和检查提前到更早阶段。CI：代码提交后自动运行的检查。",
    code: [
      {
        text: "Fix this and shift left. What could have caught this before I did? Add that, and show me that it fails without your fix.",
        note: "Addy 的提示词模板。中文：修好这个问题并前置检查。什么本可以在我发现之前抓住它？把那道检查加上，并让我看到：没有你的修复时，它会失败。",
      },
    ],
    img: [
      { src: "asset:dotey-shift-1.jpg", alt: "dotey 讲解 shift left 的配图 1", ratio: "1520/824", caption: "@dotey 配图 1/3" },
      { src: "asset:dotey-shift-2.jpg", alt: "dotey 讲解 shift left 的配图 2", ratio: "1520/712", caption: "@dotey 配图 2/3" },
      { src: "asset:dotey-shift-3.jpg", alt: "dotey 讲解 shift left 的配图 3", ratio: "1520/600", caption: "@dotey 配图 3/3" },
    ],
    links: [
      { title: "When you notice yourself catching an agent error, ask it to shift left", site: "X · @addyosmani", href: x("addyosmani", "2137071457217786299") },
      { title: "dotey 讲解 shift left", site: "X · @dotey", href: x("dotey", "2137109582929449404") },
      { title: "poteto 转发 Addy", site: "X · @poteto", href: x("poteto", "2137075746812371165") },
    ],
  },
  {
    id: "deepseek-harness",
    who: "@miles_mazy",
    tags: ["转述"],
    title: "miles_mazy：一文看懂 DeepSeek Harness 怎么用",
    take: "他写「想要用好 DeepSeek Harness，看这篇足够了」，并附 8 张图。封面写明这是 DeepSeek 官方开源的智能体底座（dsh），核心是「一切皆插件」，并按底层架构、安全流水线、0.4.0 新特性、实战和避坑来排。",
    why: "抓取时收藏 137。适合已经在用或准备试 DeepSeek Harness 的人，按图上的目录决定先看哪一块。",
    bg: "Harness：包在模型外面、负责工具、权限和执行流程的一层。图上写 MIT 开源，版本 v0.4.0-rc.1。",
    img: [
      { src: "asset:miles-harness-1.jpg", alt: "DeepSeek Harness 图解封面，列出 8 张图的目录", ratio: "1229/2048", caption: "@miles_mazy 配图 1/8" },
    ],
    links: [
      { title: "想要用好 DeepSeek Harness，看这篇足够了", site: "X · @miles_mazy", href: x("miles_mazy", "2137117029551288824") },
    ],
  },
  {
    id: "sakugabooru",
    who: "@EianLu",
    tags: ["一手亲历"],
    title: "Sakugabooru：32 万+ 条动画高光片段，可拿来给 AI 拆动作节奏",
    take: "EianLu 推荐动画参考站 Sakugabooru。他说里面有 32 万+ 条顶级动画的高光片段，由动画迷维护并打标签，细到原画师、作品，以及爆炸、液体、打斗、微表情。搜一个标签可以拉出几百个片段，再发给 AI 拆解动作节奏。",
    why: "抓取时收藏 169。做动画或用 AI 生成动作镜头时，这是现成的参考库，不是又一个生成模型。",
    links: [
      { title: "动画圈宝藏网站 Sakugabooru", site: "X · @EianLu", href: x("EianLu", "2137020660568269121") },
    ],
  },
];

const prompts: Item[] = [
  {
    id: "bcherny-brownfield",
    who: "@bcherny",
    tags: ["一手亲历"],
    title: "bcherny：给大型旧代码库的一条提示词，按历史 bug 补检查",
    take: "bcherny 发「A fun prompt to try on large brownfield codebases」，引用的是他前一天回复 viviancromwell 的 1b。vivian 列了几条更大的要求，第一条是保持每项检查为绿，只在需要人时告诉你。bcherny 补的版本是：翻看过去的 bug 和回归，补上本可阻止它们的 CI 检查。",
    why: "这条转发式重发抓取时收藏 2514。他写明：Claude 很难做到 90%，但在 Claude Code 代码库上，跑了一夜后比较容易做到大约 30-40%。",
    bg: "brownfield：已经存在、有历史包袱的代码库，相对从零开始的 greenfield。",
    code: [
      {
        text: "Look at every past bug and regression, and implement the ci checks that would have prevented them. Prefer simple checks like using types and lint rules where possible. Make sure your fixes are robust and won't quickly regress as the codebase evolves. Hill climb until you find the guardrails that would have prevented 90% of past breakages.",
        note: "中文：查看每一个过去的 bug 和回归，并实现本可阻止它们的 CI 检查。尽量用类型和 lint 这类简单检查。确保修复足够稳，不会随着代码库演进而很快再次回归。持续改进，直到找到本可阻止 90% 过去故障的护栏。",
      },
    ],
    links: [
      { title: "A fun prompt to try on large brownfield codebases", site: "X · @bcherny", href: x("bcherny", "2136982002243101156") },
      { title: "1b. Look at every past bug and regression", site: "X · @bcherny", href: x("bcherny", "2136639215517786301") },
      { title: "viviancromwell 列出的更大要求", site: "X · @viviancromwell", href: x("viviancromwell", "2136634784550093103") },
    ],
  },
  {
    id: "trq-slop",
    who: "@trq212",
    tags: ["一手亲历"],
    title: "trq212：让实现过程记下提示词里没写的品味和设计决定",
    take: "trq212 分享一条他近来用来避免 slop 的提示词。tianyi 在今天的时间线里转发了它。原帖发布时间是上海时间 12 月 27 日 04:34，略早于今天这期覆盖的 24 小时起点，但此前早报没有收录。",
    why: "抓取时收藏 27763，点赞 19797。适合在让 agent 写界面或实现功能时，把那些没写进提示词、却决定成品味道的选择摊出来。",
    bg: "slop：这里指看起来像套模板、缺少具体设计判断的 AI 产出。",
    code: [
      {
        text: "while implementing this, keep a running list of the taste and design decisions you run into that weren't in my prompt. Output them for me at the end, along with the other options you considered for each one.",
        note: "中文：实现这件事的过程中，持续记下你碰到的、我的提示词里没有的品味和设计决定。结束时把它们输出给我，并附上每一项你考虑过的其他选项。",
      },
    ],
    links: [
      { title: "a prompt I've been liking to avoid slop", site: "X · @trq212", href: x("trq212", "2136923689232855137") },
      { title: "tianyi 转发", site: "X · @tianyi", href: x("tianyi", "2137256351311261902") },
    ],
  },
  {
    id: "muse-30s",
    who: "@Lonely__MH",
    tags: ["一手亲历"],
    title: "Lonely__MH：一条 30 秒雪中故宫的 Muse 提示词",
    take: "他写「Muse 直出 30秒」，并贴出完整提示词。规格是 30 秒、16:9、1280×720、24fps，写实电影感，主题是雪中故宫。提示词规定约 10 个镜头、每镜约 3 秒、硬切，并列出负面清单。",
    why: "昨天收录的是开源 Muse 真人感 Skill 本身。今天这条是配套的成片提示词，可以直接对照镜头表改主题。",
    code: [
      {
        text: "生成一条 30 秒、16:9 横屏、1280×720、24fps 的写实电影感 AI 短片，主题：雪中故宫紫禁城。\n\n【整体风格】\n真实摄影质感，不是动画、不是卡通；画面干净理想化，雪景与倒影略带强化。持续落雪贯穿全片。阴天蓝灰色调为底，朱红宫墙、朱红宫门、金黄琉璃瓦与白雪形成强对比，红色服装与宫墙呼应。柔和漫射的冬日阴天光，宽景低对比，细节特写偏暗调；浅景深，前景雪枝/配饰虚化，营造浪漫怀旧的「雪中故宫」氛围。\n\n【人物】\n一位年轻女子，红色汉服长裙：交领、大袖、裙摆飘逸；乌发挽髻，插金色发簪；妆容清淡，气质清冷。全片同一人、同一套服装，不换脸、不换装。无其他人群。\n\n【镜头结构】\n约 10 个镜头，每镜约 3 秒，镜头之间硬切，不是转场特效；镜头内运动缓慢：缓推、横移、跟拍、航拍缓推。\n\n【负面清单】\n不要字幕、不要水印、不要任何文字；不要现代建筑、不要现代服装、不要其他人群；不要卡通感、不要动漫风；不要换脸、不要人物复制、不要畸形手指；不要艳阳天、不要晴空，始终阴天落雪；不要快速剪辑、不要花哨转场，只用硬切。",
        note: "原文是中文。上面保留了风格、人物和负面清单；10 个分镜的逐镜描述在原帖里，包括面部特写、大殿全景、红墙雪巷、角楼临水、屋脊走兽、袖口特写、宫门、航拍屋顶、石雕，以及黑马与红衣女子收尾。",
      },
    ],
    links: [
      { title: "Muse 直出 30秒，附提示词", site: "X · @Lonely__MH", href: x("Lonely__MH", "2137194998567403685") },
    ],
  },
  {
    id: "happywan",
    who: "@aimikoda",
    tags: ["一手亲历"],
    title: "HappyWan：圣诞雪暴变装提示词",
    take: "aimikoda 分享 HappyWan Prompt Share - Christmas Transformation。要求严格保留参考角色的画风、线条、身份和比例，在空场景里做一次很快的圣诞雪暴变装，最后角色看向镜头笑着说「Ho, ho, ho!」。",
    why: "这是可直接改角色参考后复用的视频提示词。昨天收录过他的史莱姆变身提示词，这条是新的圣诞版本。",
    code: [
      {
        text: "Use @[character ref] the exact character reference. Strictly preserve the original visual style, rendering technique, linework, shading, facial identity, anatomy and proportions throughout every frame. Render all snow, magic and transformation effects in the same visual style as the reference.\n\nCreate an extremely fast, spectacular Christmas snowstorm transformation in empty space.",
        note: "中文：使用角色参考图中的那个角色。每一帧都严格保留原来的视觉风格、渲染方式、线条、明暗、面部身份、身体结构和比例。雪、魔法和变装效果也用与参考相同的画风。在空场景中做一次极快、壮观的圣诞雪暴变装。完整后半段，包括服装由雪花重组、镜头环绕和结尾台词，见原帖。",
      },
    ],
    links: [
      { title: "HappyWan Prompt Share - Christmas Transformation", site: "X · @aimikoda", href: x("aimikoda", "2137122082148241641") },
    ],
  },
];

const saved: Item[] = [
  {
    id: "waterloo",
    who: "@emollick",
    tags: ["一手亲历"],
    title: "emollick：让 Astra 重建拿破仑在滑铁卢的视线",
    take: "他用 AI 处理一个小的历史争议：拿破仑在滑铁卢被普鲁士军队击败前，是否看见了他们正在靠近。他说历史学家意见不一。他让 Astra 重建拿破仑的视野，结论是：进攻前拿破仑看不见他们，但更早的时候也许能看到。",
    why: "抓取时收藏 85。这是把模型用来重建一个可核对的历史视角，并给出站点 waterloo-sightlines.netlify.app。",
    bg: "Astra：帖中用来重建视野的模型，作者写作 Astra。",
    img: [
      { src: "asset:emollick-waterloo.jpg", alt: "emollick 用 Astra 重建的滑铁卢视线图", ratio: "1800/1800", caption: "@emollick 配图" },
    ],
    links: [
      { title: "Solving small historical mysteries with AI", site: "X · @emollick", href: x("emollick", "2136975538455531859") },
      { title: "waterloo-sightlines", site: "netlify.app", href: "https://waterloo-sightlines.netlify.app/" },
    ],
  },
  {
    id: "img-nn",
    who: "@xleaps",
    tags: ["一手亲历"],
    title: "把整个神经网络编译进一个 img 标签",
    take: "xleaps 说，可以把整个神经网络编译进一个普通的 img 标签：没有 JavaScript，没有 WebAssembly，只用 1,134 个 SVG filter primitive，跑一个准确率 98.8% 的 MNIST CNN。",
    why: "dotey 转发了这条。数字按原帖：1,134 个滤镜基元，98.8%。适合当作一个可打开试的小实验，而不是产品发布。",
    bg: "MNIST：手写数字识别的经典数据集。SVG filter：写在 SVG 里的图像滤镜。",
    links: [
      { title: "compile an entire neural network into a plain img tag", site: "X · @xleaps", href: x("xleaps", "2137247795237060766") },
      { title: "dotey 转发", site: "X · @dotey", href: x("dotey", "2137292356340572165") },
    ],
  },
];

const outside: Item[] = [
  {
    id: "xinwen-anim",
    who: "@XinWEN2001",
    tags: ["一手亲历"],
    title: "XinWEN2001：一支 45 秒 AI 动画的全流程复盘",
    take: "作者写了一篇从想法、出图到视频的复盘，附风格提示词，讲如何做出「电影级三渲二」和一镜到底。Lonely__MH 引用并推荐这篇教程。",
    why: "入选原因：你关注的 @Lonely__MH 引用了它。作者不在你的关注列表。没有更早的互动快照，所以按帖龄和当前互动判断，而不是按增长。抓取时间 2026-12-28 06:43 上海时间：收藏 4813，点赞 2310，转发 320，引用 62，回复 142。原帖发于上海时间 12 月 26 日 20:32。",
    bg: "三渲二：用 3D 渲染做出接近手绘动画的画面。",
    links: [
      { title: "AI 动画全流程复盘", site: "X · @XinWEN2001", href: x("XinWEN2001", "2136802299020472450") },
      { title: "Lonely__MH 引用", site: "X · @Lonely__MH", href: x("Lonely__MH", "2137110826133934216") },
    ],
  },
  {
    id: "koubo-skill",
    who: "@lishanglongmic",
    tags: ["自报"],
    title: "lishanglongmic：开源竖屏口播剪辑 skill",
    take: "作者说自己很久没有亲手剪视频，都是 AI 剪的，并开源第一套工具：竖屏口播剪辑 skill，适用于抖音、视频号、推特、TikTok 等。仓库是 github.com/lishanglong90/koubou-video-edit。miles_mazy 引用并说「一上来就是好东西」。",
    why: "入选原因：你关注的 @miles_mazy 引用了它。作者不在你的关注列表。没有更早的互动快照，按帖龄和当前互动判断。抓取时间 2026-12-28 06:43 上海时间：收藏 1233，点赞 819，转发 115，引用 19，回复 98。",
    links: [
      { title: "竖屏口播剪辑 skill", site: "X · @lishanglongmic", href: x("lishanglongmic", "2136947359368233231") },
      { title: "miles_mazy 引用", site: "X · @miles_mazy", href: x("miles_mazy", "2137091612153106801") },
      { title: "koubou-video-edit", site: "GitHub", href: "https://github.com/lishanglong90/koubou-video-edit" },
    ],
  },
];

export default function App() {
  return (
    <Page
      lang="zh-Hans"
      width="column"
      title="X 早报 · 2026-12-28"
      summary="过去 24 小时：Codex 的 Plus 重置在卡住后完成，并预告今天还有一次；Google 预告可从编程 agent 免费部署到 AI Studio；另有 bcherny 的旧代码库提示词、gregisenberg 的 agent factory 图解，以及 shift left 的前置检查写法。"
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
            { title: "Codex 重置有了明确说法", detail: "thsottiaux 说 Plus 重置卡住后已经完成，并预告下一次在假期再来一次，by 4pm PST。按发帖日，下一次是今天 12 月 28 日。" },
            { title: "编程 agent 以后可免费部署到 Google AI Studio", detail: "OfficialLoganK 说支持 Antigravity、Codex、Claude Code、Open Code 等，目前仍是 early access testing。" },
            { title: "bcherny 重发一条旧代码库提示词", detail: "翻看过去的 bug 和回归，补上本可阻止它们的 CI 检查。他写在 Claude Code 代码库上大约做到 30-40%。" },
            { title: "gregisenberg 用 10 张图讲 8 条 agent factory", detail: "同一条流水线：三个 agent、一个 judge、你来批准，你的修改变成规则。" },
            { title: "shift left：修错误，也修让错误漏过来的流程", detail: "Addy Osmani 给出提示词模板，dotey 用中文解释为什么要亲眼看到检查失败一次。" },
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
            { title: "在一个旧仓库试 bcherny 的 1b", detail: "让 agent 按历史 bug 补 CI、类型或 lint 检查，并记下它实际拦住了多少旧问题。" },
            { title: "下次让 agent 实现功能时，加上 trq212 那句", detail: "要求它列出提示词没写、但影响成品的设计和品味决定，以及考虑过的其他选项。" },
            { title: "打开竖屏口播剪辑 skill 的仓库", detail: "github.com/lishanglong90/koubou-video-edit，看它是否适合你的口播流程。" },
          ]}
        />
      </Section>

      <Section id="end" heading="小结">
        <Text>Codex 这条比昨天清楚：Plus 重置卡住后已完成，下一次落在今天，时限仍是 4pm PST。</Text>
        <Text>产品侧是预告和工具更新：AI Studio 的免费部署还在早期测试，Higgsfield MCP 3.0 把影片、游戏和音乐放进 Claude 对话。</Text>
        <Text>能直接用的是提示词和流程：旧代码库补检查、记录设计决定、shift left，以及 gregisenberg 那套带 judge 的流水线。</Text>
        <Text>圈外两条都来自关注的人引用：一篇动画全流程复盘，一个开源口播剪辑 skill。今天没有足够重复输出、值得新推荐的未关注作者。</Text>
      </Section>
    </Page>
  );
}
