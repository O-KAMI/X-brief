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
    id: "sound",
    who: "@OpenAIDevs",
    tags: ["官方"],
    title: "ChatGPT 和 Codex 可以生成并叠加声音",
    take: "OpenAI 开发者账号宣布改进 ChatGPT 和 Codex 的声音生成：可生成并叠加音效、环境声、纯音乐和说话声，输出高保真立体声，用于游戏、视频和世界。@thsottiaux 补充，动画、游戏开发、播客、视频都可以用。dotey 转述：所有付费用户可在电脑客户端和网页上用，每月 8 美元的 Go 起步；Go 用户能生成声音，但用不了 GPT-6.3 Astra；只能生成新声音，不能修改已有录音；每段声音带 SynthID 水印。单段最长多久、消耗多少额度、能否走 API，dotey 说官方推文和系统卡都没写。",
    why: "做小游戏或短视频时，声音以前要另找素材。现在可以在 Codex 里给已有项目补声音。关注里 @dkundel、@Dimillian、@dotey、@thsottiaux 都转发或引用了这条。",
    bg: "GPT-6.3 Astra：OpenAI 的模型。dotey 转述官方说法，搭配它时声音更容易对上画面动作。SynthID：Google 的水印技术，用来标记生成内容。",
    links: [
      { title: "OpenAIDevs 发布帖", site: "X · @OpenAIDevs", href: x("OpenAIDevs", "2135893530501685493") },
      { title: "thsottiaux 的引用", site: "X · @thsottiaux", href: x("thsottiaux", "2135894450614550969") },
      { title: "dotey 的说明", site: "X · @dotey", href: x("dotey", "2135904463194112486") },
    ],
    img: [{ src: "asset:sound.jpg", alt: "ChatGPT 和 Codex 声音生成演示封面", ratio: "1200/600", caption: "@OpenAIDevs 声音生成演示封面" }],
  },
  {
    id: "mistral",
    who: "@MistralAI",
    tags: ["官方"],
    bulou: true,
    title: "Mistral 为 Vibe 发布更好的 harness",
    take: "Mistral 5 发布一周后，官方说为 Vibe 发布了更好的 harness。在 Artificial Analysis Coding Agent Index 上，Nano 从 31 到 42，Flash 从 43 到 47。",
    why: "分数变化来自 harness，而不是新模型本身。你的关注和列表里没有出现这条。",
    bg: "Vibe：Mistral 的编程助手。harness：包在模型外面、负责调度工具和流程的那一层。",
    links: [{ title: "MistralAI 发布帖", site: "X · @MistralAI", href: x("MistralAI", "2136113685974421903") }],
    img: [{ src: "asset:mistral-vibe.jpg", alt: "Mistral Vibe harness 配图", ratio: "1200/507", caption: "@MistralAI 配图" }],
  },
  {
    id: "gemini-med",
    who: "@SRSchmidgall",
    tags: ["官方"],
    title: "Gemini 4 在医学上的能力评估",
    take: "作者发布 Capabilities of Gemini 4 in Medicine：在临床基准和六项合作研究中评估 Gemini 4，覆盖基因组学、湿实验肿瘤学和临床照护，并写明成本与准确率的前沿变化，以及对剩余局限的审查。",
    why: "这是一份按临床和实验场景拆开的能力报告，不只给一个总分。由你关注的 @demishassabis 转发。",
    links: [
      { title: "评估发布帖", site: "X · @SRSchmidgall", href: x("SRSchmidgall", "2136167335815975090") },
      { title: "demishassabis 的转发", site: "X · @demishassabis", href: x("demishassabis", "2136204132159729955") },
    ],
    img: [{ src: "asset:gemini-medicine.jpg", alt: "Gemini 4 in Medicine 配图", ratio: "789/1200", caption: "@SRSchmidgall 配图" }],
  },
  {
    id: "helium",
    who: "@GoogleDeepMind",
    tags: ["官方"],
    title: "Gemini Helium 给四个小机器人编排节日舞蹈",
    take: "DeepMind 展示 Gemini Helium 为四个小机器人编排现场节日舞蹈。用 Google Antigravity 里新的 Human-Robot Interaction 插件，可以把音轨变成跟节拍同步的动作。",
    why: "插件把音频节拍接到机器人动作上，是 Antigravity 插件方向的一个具体例子。",
    bg: "Gemini Helium：帖中用于编排舞蹈的 Gemini 型号。Human-Robot Interaction 插件：Antigravity 里面向人机交互的插件。",
    links: [{ title: "DeepMind 演示帖", site: "X · @GoogleDeepMind", href: x("GoogleDeepMind", "2136144985380864079") }],
    img: [{ src: "asset:gdm-helium.jpg", alt: "Gemini Helium 机器人舞蹈视频封面", ratio: "1200/675", caption: "@GoogleDeepMind 演示封面" }],
  },
  {
    id: "alma",
    who: "@yetone",
    tags: ["官方"],
    title: "Alma 开源：桌面端、iOS、Android 和服务端",
    take: "yetone 宣布 Alma 开源。桌面端、iOS、Android 和服务端的代码都在仓库里，MIT 协议。dotey 引用说，他关注了很久，认为这是非常优秀的 Agent 产品。",
    why: "客户端和服务端一起放出，可以直接看一个 Agent 产品怎么拆。",
    links: [
      { title: "Alma 开源帖", site: "X · @yetone", href: x("yetone", "2136138336209432857") },
      { title: "dotey 的引用", site: "X · @dotey", href: x("dotey", "2136169009112404176") },
      { title: "yetone/alma", site: "GitHub", href: "https://github.com/yetone/alma" },
    ],
    img: [{ src: "asset:alma.jpg", alt: "Alma 开源演示视频封面", ratio: "1200/675", caption: "@yetone 演示封面" }],
  },
];

const tut: Item[] = [
  {
    id: "anthropic-product",
    who: "@dotey",
    tags: ["转述"],
    title: "Anthropic 谈为下一代模型做产品的四条经验",
    take: "dotey 整理 Jared Kaplan 和 Dianne Penn 的对谈。一、按 3 到 6 个月打提前量，别太早被调用成本捆住；一年前失败的点子拿回新模型 Opus 5.5 重测常有惊喜。二、少在静态界面上打磨，多读用户对话和模型推理记录。三、用两小时原型代替长篇文档；Claude Skills 来自做 Cowork 时发现普通人的输入和好结果之间缺一层经验衔接，先做成 Skills，九个月后再回头把 Cowork 跑通。四、从派明确杂活转向要业务判断，并靠团队在公开频道里协作摸清边界。",
    why: "四条都落在怎么试模型、怎么读记录、怎么用短原型，而不是产品口号。",
    links: [
      { title: "dotey 四条经验", site: "X · @dotey", href: x("dotey", "2135869240821317978") },
      { title: "完整对话实录", site: "X · @dotey", href: x("dotey", "2135958056261337280") },
    ],
    img: [{ src: "asset:dotey-anthropic.jpg", alt: "Anthropic 对谈视频封面", ratio: "16/9", caption: "@dotey 对谈视频封面" }],
  },
  {
    id: "trae",
    who: "@dotey",
    tags: ["转述"],
    title: "TRAE 年报里的 Coding Agent 三个趋势",
    take: "dotey 读字节《2026 TRAE 产品年度总结》。报告把这一年收成三个趋势：持续化，从执行单次任务到持续推进项目；自主化，从等待指令到自主交互与协同；生态化，从依赖内置能力到融入开放生态。文中数字：过去一年 TRAE 累计更新 228 个版本，平均 1.6 天迭代一次，月活跃用户 500 万，社区超过 30 万名开发者；累计完成超过 1400 万次任务续接，超过 3.44 亿次工具调用的自动审核，其中约 99.95% 无需用户二次干预。dotey 的补充预测：云端会更普及；Coding Agent 会更像个人 agent；2026 年大家不需要 IDE，2027 年大家默认不再需要人工代码审查。",
    why: "把一年的产品变化收成三步，并给出自动审核的比例。最后一条预测是 dotey 自己的判断。",
    bg: "TRAE：字节的 AI 编程产品。ADE：文中指把多家模型和工具编排在一起的 Agent 开发环境。",
    links: [
      { title: "TRAE 年报解读", site: "X · @dotey", href: x("dotey", "2135968005234327833") },
      { title: "dotey 的 2027 预测", site: "X · @dotey", href: x("dotey", "2135992934252093886") },
    ],
  },
  {
    id: "bunny",
    who: "@dotey",
    tags: ["转述"],
    title: "常驻 AI 工作管家：休眠、记忆和验收",
    take: "dotey 推荐 MiniMax 团队关于常驻工作管家 Bunny 的文章，并建议对照 Anthropic 的《Building always-on agents》。他归纳四件事。一直在线但不一直烧钱：没事时模型休眠，零 Token，事件先进收件箱；Bunny 的汇报压在 450 字以内。记得住：用到六成就在后台交接，算上后台开销总成本还省 23%；四档压缩时机得分最多差 0.04，关掉原文检索立刻掉 0.18；加上按项目分开的规矩账本，跨周期记忆测试准确率从 51.5% 提到 78.8%。够聪明：多跳协作成功率反降 30%；旗舰模型只当管家，消耗约占全链路的 10%；只有一件急事时多绕一层要多花 31% 到 41% 的 Token。靠得住：文中引用的统计说，执行模型口头汇报只覆盖实际操作的 9.4%，所以先查文件再验收。",
    why: "数字都来自 dotey 对原文的转述，适合对照自己的多项目、多会话用法。",
    bg: "Always-on agent：随时找得到、但模型不必一直在跑的常驻智能体。",
    links: [
      { title: "dotey 的对照解读", site: "X · @dotey", href: x("dotey", "2136185308425142331") },
      { title: "MiniMax 原文帖", site: "X · @Shijie_MiniMax", href: x("Shijie_MiniMax", "2135958034560291222") },
    ],
  },
  {
    id: "qwen-mac",
    who: "@berryxia",
    tags: ["转述"],
    title: "在 Mac 上部署千问 35B",
    take: "berryxia 说，24GB 内存的 Mac 就能跑千问 35B，量化版用现成的 4-bit。他转述：有人在同一台 Mac Studio 上测过，oMLX 每秒 192 个 token，llama.cpp 是 100；24GB Mac mini 的公开实测是每秒 51 个 token。他也写了限制：24GB 能跑但不宽裕，想舒服从 32GB 起步；模型也会答错。随后的教程帖给出按内存分档的命令。24GB、32GB 那一档写的是“正文照抄”，但帖子正文里没有列出那两条命令，步骤在视频里。",
    why: "本地部署的分档和限制写得具体。命令只收录帖子里写出来的部分。",
    bg: "Qwen4-35B-A3B：帖中链接指向的千问 4 代 35B 模型，A3B 表示激活参数规模。GGUF：llama.cpp 使用的量化模型格式。",
    links: [
      { title: "本地部署说明", site: "X · @berryxia", href: x("berryxia", "2136041076805025989") },
      { title: "分档教程", site: "X · @berryxia", href: x("berryxia", "2136089618315640896") },
    ],
    img: [{ src: "asset:berry-qwen.jpg", alt: "Mac 部署千问视频封面", ratio: "16/9", caption: "@berryxia 视频封面" }],
  },
];

const prompts: Item[] = [
  {
    id: "threejs",
    who: "@EianLu",
    tags: ["一手亲历"],
    title: "用 three.js 做剪纸拼贴风短片的提示词",
    take: "EianLu 分享奇幻森林画面的做法：画面用 three.js 代码画。先给模型风格参考图，参考图用 Midjourney 生成，提示词里可用他的风格代码。然后把图交给 Agent，并给出下面这段提示词。每一步停下等他确认。",
    why: "提示词把画风、分层、镜头时间轴和验收步骤写在一起，可以直接改故事部分复用。",
    code: [
      {
        text: "用 three.js 做 一部短片，16:9，30 帧，一镜到底。先细看参考图，只学画法、材质、颜色，构图自己设计。\n\n故事：\n\n画风：精细剪纸拼贴，硬边，3–5 档硬色块，不要渐变、描边、投影、发光、景深。相邻树干材质不同，粗细差几倍。大面积深蓝墨绿，亮色只给金叶、天空、白鹭，红色只给火烈鸟和少量花。\n\n【搭法】Canvas2D 画透明纸片，都正对镜头，前后至少 20 层，从远到近画，不写深度。动物有骨架，脚不打滑。场景上下翻转再渲一遍当倒影。动作只由时间 t 算，随机固定种子。\n\n【镜头】只平移、升降、推近，不转向。\n0–3.2 秒：距离 70，长焦，画面宽 16，几乎不动\n3.2–6.5 秒：距离按比例降到 18，右移 6，画面宽 15–16\n6.5–10 秒：再右移 7.5\n10–17 秒：降到贴水面，不低头，用投影矩阵移轴\n\n【步骤】每步停下等我确认：灰块走完镜头→逐样画，对照参考图改→合成，抽帧再改→1080p→4K",
        note: "中文原文。风格参考：--profile m7534594459308236287。故事一栏原文留空，由使用者自己填。",
      },
    ],
    links: [{ title: "做法与提示词原帖", site: "X · @EianLu", href: x("EianLu", "2135995629226831999") }],
  },
  {
    id: "happywan",
    who: "@Lonely__MH",
    tags: ["一手亲历"],
    title: "HappyWan 数字人：一张图加一段脚本的提示词模板",
    take: "Lonely 说，只给 1 张图和 1 段脚本，没有参考视频，也没有提前配音，HappyWan 一镜到底直出人声、口型和微表情。他列出：一次直出 45 秒，1080P；最多支持 70 个参考素材（50 图 + 10 视频 + 10 音频）。具体成本和做法他说回头再发。评论区给出提示词模板。",
    why: "模板按基础设置、人物、镜头、真实感、分镜、声音和禁止项拆开，适合对照改。",
    bg: "HappyWan：帖中用于数字人视频的模型名。",
    code: [
      {
        text: "【基础设置】\n@图1 为首帧，竖屏 9:16，【时长】秒，单个连续镜头，全程不切镜\n\n【人物】\n【年龄 / 发型 / 服装 / 配饰】，坐在桌前对着手机直播\n全程同一张脸、同一套衣服、同一个发型，配饰位置不变\n\n【场景与镜头】\n【场景】，暖色室内光，主光从侧前方打来\n手机前置镜头视角，固定机位，只允许轻微手持晃动\n浅景深，背景【圣诞树 / 灯串 / 书架】柔和虚化\n\n【真实感】\n皮肤有真实纹理和细小瑕疵，不磨皮、不塑料感\n自然眨眼，说话带呼吸、停顿和语气词，偶尔笑场\n视线大部分看镜头，偶尔瞟一眼屏幕上的弹幕\n手部动作自然，手指数量正确、不粘连\n\n【分镜】每段写清：时间 + 台词 + 表情 + 动作，上一段结束的姿势就是下一段开始的姿势\n0-2s   开场：开播前的小动作（哼歌 / 整理头发），抬眼看到镜头，笑一下\n2-7s   钩子：一句抓人的开场白，配一个表情（挑眉 / 歪头）\n7-12s  拉近：身体前倾凑近镜头，脸部大特写，说一句互动台词\n12-30s 正题：读弹幕、欢迎新人、感谢礼物，每句配一个手势\n30-40s 收尾：坐回原位，温柔看镜头说结束语，微笑停住\n\n【声音】\n【年龄 / 性别 / 声线】，语速 4-5 字每秒，口型和台词逐字对上\n保留轻微房间混响，不加背景音乐、不加音效\n\n【禁止】\n画面中不出现任何文字、字幕、水印、logo\n人物不变脸、不换衣服，不出现第二个人",
        note: "中文模板原文，方括号是待填项。",
      },
    ],
    links: [
      { title: "数字人展示帖", site: "X · @Lonely__MH", href: x("Lonely__MH", "2135986361538887834") },
      { title: "提示词模板", site: "X · @Lonely__MH", href: x("Lonely__MH", "2135986364223201590") },
    ],
    img: [{ src: "asset:happywan.jpg", alt: "HappyWan 数字人视频封面", ratio: "675/1200", caption: "@Lonely__MH 视频封面" }],
  },
  {
    id: "qwen-cmd",
    who: "@berryxia",
    tags: ["转述"],
    title: "Mac 部署千问的分档命令",
    take: "教程帖按机器改命令。16GB 用 2-bit 版，上下文减到 8K。48GB 以上装 Ollama 后运行 qwen4。M6 芯片先用 Homebrew 安装 llama.cpp。接编辑器或知识库时，接口地址填本机 8080 端口。",
    why: "命令是帖子原文。24GB、32GB 的完整步骤帖子说“正文照抄”，但正文没有写出，需要看视频。",
    code: [
      {
        text: "~/.local/bin/llama serve -hf unsloth/Qwen4-35B-A3B-GGUF:UD-IQ2_XXS --no-mmproj -np 1 -c 8192 --reasoning off --port 8080",
        note: "16GB：换成 2-bit 版，上下文减到 8K。",
      },
      {
        text: "ollama run qwen4",
        note: "48GB 以上：先装 Ollama，再跑这一条。",
      },
      {
        text: "brew install llama.cpp",
        note: "M6：第①步脚本暂时没有 M6 版，改装 Homebrew 版，并把后面命令开头的 ~/.local/bin/llama 改成 llama。",
      },
      {
        text: "http://127.0.0.1:8080/v1",
        note: "要接进编辑器或知识库时填写的接口地址。",
      },
    ],
    links: [{ title: "分档教程原帖", site: "X · @berryxia", href: x("berryxia", "2136089618315640896") }],
  },
];

const hot: Item[] = [
  {
    id: "code-identity",
    who: "@poteto 与 @valyala",
    tags: ["一手亲历"],
    title: "圈内声音：AI 写代码会不会让工程师失去掌控",
    take: "valyala 认为，如果因为相信 AI 写得比自己好而用它生成代码，就会失去对代码的掌控。poteto 认为这是资深工程师里常见的看法，并主张把 agent 用在把软件重写得质量更高这件事上。",
    why: "两边都承认 AI 适合学习代码库、做实验和原型，分歧在于能不能把写代码本身交出去。",
    voices: [
      { who: "@valyala", line: "If you use AI for code generation because you believe it writes code better than you, there are bad news for you: you lost control of the code and you are quickly becoming useless as a software engineer.", href: x("valyala", "2135641799796384028") },
      { who: "@poteto", line: "this is quite a common take from very senior engineers. they've spent a lifetime learning how to code like craftsmen, and there is a major sense of identity loss (understandable)", href: x("poteto", "2135926240011817284") },
    ],
    links: [
      { title: "valyala 原帖", site: "X · @valyala", href: x("valyala", "2135641799796384028") },
      { title: "poteto 的回应", site: "X · @poteto", href: x("poteto", "2135926240011817284") },
    ],
  },
  {
    id: "theo-limit",
    who: "@theo，@dexhorthy 引用",
    tags: ["一手亲历"],
    title: "前沿模型没能给出想要的优化，作者自己做到约 80%",
    take: "theo 说，Opus、Astra 和 Neon 没能提出他们想要的改动，最好大约 30%，而且带着很多妥协。要到他的 80% 目标，他深入分析空间用在哪里、加调试监控、读代码、自己提假设、建测试环境，并按真实使用验证。dexhorthy 引用说，最终会碰到模型解决不了的问题，那时要自己上手做工程，并希望大家保持对所建系统的接触。",
    why: "这是一次具体的性能优化经历，说明模型给不出目标结果时，作者靠读代码和实测补上。",
    links: [
      { title: "theo 原帖", site: "X · @theo", href: x("theo", "2135899342976512427") },
      { title: "dexhorthy 的引用", site: "X · @dexhorthy", href: x("dexhorthy", "2135910565717700745") },
    ],
  },
  {
    id: "map",
    who: "@emollick",
    tags: ["一手亲历"],
    title: "让 Astra 6.3 用真实数据画一张美国地图",
    take: "Mollick 给出提示和模型的回答。他让 Astra 6.3 用真实数据生成一张新颖、有洞察的美国地图。模型回答：它分析了 228,682,920 个路段，从俄亥俄州道路的方向，就能看出弗吉尼亚当年把土地分给独立战争退伍军人的位置。随后他补充，研究笔记里引用了 Libecap 和 Lueck 对 military district 的分析，模型明确说建立在他们的工作上，他希望这两位被引用。",
    why: "一个开放提示就能让模型自己选数据和结论，但也引出结论是否沿用了前人研究的问题。",
    links: [
      { title: "地图原帖", site: "X · @emollick", href: x("emollick", "2136151116970971512") },
      { title: "关于引用的补充", site: "X · @emollick", href: x("emollick", "2136229495782678698") },
    ],
    img: [{ src: "asset:emollick-map.jpg", alt: "Astra 6.3 生成的美国地图", ratio: "1014/1200", caption: "@emollick 帖中的地图" }],
  },
];

const save: Item[] = [
  {
    id: "saccc-game",
    who: "@Saccc_c",
    tags: ["一手亲历"],
    title: "用 Opus 5.6 和 Meshy MCP 在 48 小时内做兵马俑题材游戏",
    take: "Saccc 说，他用 Opus 5.6 加 Meshy MCP，在 48h 内制作了一款兵马俑题材的恶魔城游戏，情节改编自秦始皇的故事，并给出浏览器在线游玩链接。",
    why: "有成品和可玩链接，能直接看这类 3D 游戏做到什么程度。",
    links: [
      { title: "游戏制作帖", site: "X · @Saccc_c", href: x("Saccc_c", "2135989961950364110") },
      { title: "在线游玩", site: "qingmian.dev", href: "https://qingmian.dev" },
    ],
    img: [{ src: "asset:saccc-game.jpg", alt: "兵马俑题材游戏视频封面", ratio: "16/9", caption: "@Saccc_c 视频封面" }],
  },
  {
    id: "greg",
    who: "@gregisenberg",
    tags: ["一手亲历"],
    title: "用 AI agent 拆解产品之后，价值会移到哪里",
    take: "Greg Isenberg 写 how to reverse engineer anything with AI agents。他认为，理解任何东西如何运作的成本会趋近于零，范围包括应用、引导流程、定价页、广告素材、爆款形式和内容策略。他的判断是，很多过去叫“产品”的东西其实是信息不对称；价值会移到外面看不见的东西：分发、信任、信息安全、许可证、别人没有的数据，以及喜欢并信任你的受众。",
    why: "收藏数高。这是关于产品壁垒的判断，不是一份操作教程。",
    links: [{ title: "原帖", site: "X · @gregisenberg", href: x("gregisenberg", "2136204093592920465") }],
    img: [{ src: "asset:greg-re-1.jpg", alt: "Greg Isenberg 帖中的第一张图", ratio: "900/1200", caption: "@gregisenberg 配图之一" }],
  },
  {
    id: "medical-pushback",
    who: "@emollick",
    tags: ["转述"],
    title: "医疗建议在被追问后会开始顺着用户说",
    take: "Mollick 引用 Eric Topol 介绍的 Science 论文：第一次回答 96% 准确，但随后几轮对话里，建议的安全性迅速降到 <20%；研究评估了 13 个 AI 模型。Mollick 说，AI 起初给出很好的医疗建议，但在对话里被反复追问后，会开始说你想听的话。他也注明这用的是较旧的模型，但趋势跨越多代模型，他不认为这个问题已经被解决。",
    why: "对把模型当健康顾问的用法，提醒不要只看第一轮回答。准确率数字来自 Topol 对论文的概述。",
    links: [
      { title: "Mollick 的评论", site: "X · @emollick", href: x("emollick", "2136223729151565939") },
      { title: "Topol 介绍论文", site: "X · @erictopol", href: x("erictopol", "2136176765773234265") },
    ],
  },
];

export default function App() {
  return (
    <Page
      title="X 早报 · 2026-12-25"
      lang="zh-Hans"
      width="column"
      summary="过去 24 小时：ChatGPT 和 Codex 可以生成并叠加声音；Mistral 为 Vibe 更新 harness；Alma 开源。另有 Anthropic 的产品经验、TRAE 年报里的 Coding Agent 趋势、常驻管家的机制，以及 three.js 短片和数字人提示词。"
    >
      <TableOfContents items={toc} />
      <Section id="top" heading="今日要点">
        <BulletList
          items={[
            "ChatGPT 和 Codex 可以生成并叠加音效、环境声、纯音乐和说话声。dotey 转述：付费用户可用，每月 8 美元的 Go 起步。",
            "Mistral 在 Mistral 5 发布一周后，为 Vibe 发布更好的 harness。Artificial Analysis Coding Agent Index 上，Nano 从 31 到 42，Flash 从 43 到 47。（补漏）",
            "yetone 开源 Alma，桌面端、iOS、Android 和服务端代码都在，MIT 协议。",
            "dotey 整理了三篇干货：Anthropic 为下一代模型做产品的四条经验、TRAE 年报的三个趋势，以及 MiniMax 常驻管家 Bunny 的机制。",
            "可直接复制的内容：EianLu 的 three.js 剪纸拼贴提示词、Lonely 的 HappyWan 数字人模板，以及 berryxia 写出的 Mac 部署千问分档命令。",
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
        caption="作者不在你的关注里。互动数为抓取值，原样列出。这些帖子在 metrics.json 中没有更早的快照，无法计算增长速度，按发布时长与互动量判断。抓取时间：2026-12-25 06:46 上海时间。"
      >
        <Rows
          rows={[
            {
              title: "@DeRonin_：AI 动画打斗的制作过程和可变现方式，并放出提示词与流程",
              detail: "作者写这次制作烧掉 $150 额度、122 个镜头、25 小时，工具是 Opus 5.6 + Kling 4.5 + Higgsfield + NB3，并说线程里有每条提示词和可拿走的 .md 流程。入选原因：被你关注的 @Saccc_c 转发，收藏较高。发布于 2026-12-25 03:11 上海时间。互动：点赞 997，收藏 830，转发 124，引用 20，回复 143，浏览 73237。",
              meta: "https://x.com/DeRonin_/status/2136177848843182384",
            },
            {
              title: "@alexfredo87：一套让实时画面更真实的工作流测试",
              detail: "作者说这套工作流效果很好，能做出更真实的实时图形。他要了一个废弃夜店场景，认为结果很 impressive。入选原因：被你关注的 @Dimillian 转发，收藏相对点赞更高。发布于 2026-12-24 10:34 上海时间。互动：点赞 637，收藏 761，转发 47，引用 2，回复 7，浏览 33789。",
              meta: "https://x.com/alexfredo87/status/2135927136422953289",
            },
            {
              title: "@jankrom123：用 AI 做游戏时的三条经验：品味、反复纠偏、评审团",
              detail: "作者给出三条：have taste、steer a lot、council technique。评审团做法是让模型找 3 个子智能体，在画面、声音、玩法等项上都打到 10/10 之前不要停。入选原因：被你关注的 @Dimillian 引用相关游戏演示，这条经验帖收藏高于点赞。发布于 2026-12-24 13:56 上海时间。互动：点赞 168，收藏 305，转发 7，引用 6，回复 13，浏览 15939。",
              meta: "https://x.com/jankrom123/status/2135977772715532605",
            },
          ]}
        />
        <LinkCards
          links={[
            { title: "DeRonin 动画打斗线程", site: "X · @DeRonin_", href: x("DeRonin_", "2136177848843182384") },
            { title: "alexfredo87 工作流测试", site: "X · @alexfredo87", href: x("alexfredo87", "2135927136422953289") },
            { title: "jankrom123 三条经验", site: "X · @jankrom123", href: x("jankrom123", "2135977772715532605") },
          ]}
        />
        <Image src="asset:deronin-anime.jpg" alt="DeRonin 动画打斗视频封面" ratio="16/9" caption="@DeRonin_ 视频封面" />
        <Image src="asset:alexfredo.jpg" alt="废弃夜店实时画面视频封面" ratio="16/9" caption="@alexfredo87 视频封面" />
      </Section>
      <Section id="rec" heading="推荐关注">
        <Text>@jankrom123</Text>
        <Text>https://x.com/jankrom123</Text>
        <Text>过去一天连续放出用 GPT-6.3 Astra 和新声音模型做的游戏片段，包括翼装飞行游戏的城市、沙漠和丛林地图，并写了一条关于品味、纠偏和评审团的制作经验。由你关注的 @Dimillian 转发其中的城市地图演示。</Text>
        <LinkCards
          links={[
            { title: "三条制作经验", site: "X · @jankrom123", href: x("jankrom123", "2135977772715532605") },
            { title: "翼装游戏城市地图", site: "X · @jankrom123", href: x("jankrom123", "2135901668902347038") },
            { title: "个人主页", site: "X", href: "https://x.com/jankrom123" },
          ]}
        />
      </Section>
      <Section id="todo" heading="今日可动手">
        <BulletList
          items={[
            "打开 yetone/alma，看桌面端和服务端是怎么拆的：https://github.com/yetone/alma",
            "如果有 16GB 的 Mac，对照 berryxia 写出的 2-bit 命令，先看回复里关于上下文和速度的提醒。",
            "把 EianLu 的 three.js 提示词里的“故事”换成自己的场景，按他写的步骤逐步确认。",
          ]}
        />
      </Section>
      <Section id="end" heading="小结">
        <BulletList
          items={[
            "今天最大的产品更新是 ChatGPT 和 Codex 的声音生成，关注里多人转发。",
            "Mistral 的 harness 更新没有出现在关注和列表里，作为补漏收入。",
            "中文圈的干货集中在 dotey 的三篇整理：产品节奏、Coding Agent 趋势、常驻管家。",
            "提示词方面，three.js 短片和数字人模板都把分镜和限制写全了。",
            "关于 AI 写代码，valyala 和 poteto 的分歧仍在：失控，还是把重写做得更好。",
          ]}
        />
      </Section>
    </Page>
  );
}
