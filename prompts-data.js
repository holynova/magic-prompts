// Unified Prompt, @poteto Field Manual & Next Token Podcast Dataset
// 112 curated entries: 67 community prompts + 25 @poteto handbook notes + 20 Next Token podcast prompts & best practices.

window.PROMPT_CATEGORIES = [
  {
    "id": "all",
    "label": "全部",
    "short": "全部"
  },
  {
    "id": "ui-taste",
    "label": "审美与去AI味",
    "short": "审美/UI"
  },
  {
    "id": "verify-debug",
    "label": "闭环验证与排障",
    "short": "闭环/排障"
  },
  {
    "id": "refactor-perf",
    "label": "代码重构与提速",
    "short": "重构/提速"
  },
  {
    "id": "agent-workflow",
    "label": "Agent 工作流",
    "short": "工作流"
  },
  {
    "id": "thinking-writing",
    "label": "反阿谀与写作",
    "short": "反附和/写作"
  },
  {
    "id": "memory-skills",
    "label": "记忆复盘与沉淀",
    "short": "复盘/Skill"
  },
  {
    "id": "creative-explain",
    "label": "理解与创意生成",
    "short": "理解/创意"
  },
  {
    "id": "next-token",
    "label": "Next Token 播客",
    "short": "Next Token"
  }
];

window.PROMPT_SOURCES = [
  {
    "id": "all",
    "label": "全部"
  },
  {
    "id": "bookmark",
    "label": "收藏"
  },
  {
    "id": "following",
    "label": "关注"
  },
  {
    "id": "last30days",
    "label": "全网"
  },
  {
    "id": "poteto",
    "label": "@poteto"
  },
  {
    "id": "next-token",
    "label": "播客"
  }
];

window.QUICK_SCENARIOS = [
  {
    "id": "slop",
    "label": "界面太丑有 AI 味",
    "query": "AI 味",
    "category": "ui-taste"
  },
  {
    "id": "loop",
    "label": "Agent 老改不对",
    "query": "验证",
    "category": "verify-debug"
  },
  {
    "id": "bloat",
    "label": "代码越写越臃肿",
    "query": "简",
    "category": "refactor-perf"
  },
  {
    "id": "sycophant",
    "label": "AI 总顺着拍马屁",
    "query": "质疑",
    "category": "thinking-writing"
  },
  {
    "id": "skill",
    "label": "新会话经验丢失",
    "query": "Skill",
    "category": "memory-skills"
  },
  {
    "id": "speed",
    "label": "怀疑还有性能大招",
    "query": "10",
    "category": "refactor-perf"
  }
];

window.MAGIC_PROMPTS = [
  {
    "id": "bm-orange-beauty",
    "title": "一句话审美总开关",
    "scenario": "界面/视觉平庸、不知道怎么提审美要求时",
    "category": "ui-taste",
    "source": "bookmark",
    "sourceDetail": "X 收藏 · 你的示例 #1",
    "author": "@oran_ge",
    "date": "2026-12-08",
    "url": "https://x.com/oran_ge/status/2130212617935622522",
    "isOneLiner": true,
    "originalLang": "zh",
    "promptZh": "用你觉得最美的方式",
    "promptEn": "",
    "why": "一线模型（Fable、Neon 等）的审美上限已超越 99% 的人，把审美决定权交还模型反而远胜于堆砌外行形容词。",
    "tags": [
      "一句话",
      "审美",
      "UI",
      "视觉"
    ]
  },
  {
    "id": "bm-yan5xu-loop",
    "title": "先问 Agent 如何构建闭环验证环境",
    "scenario": "Agent 反复改不好、出现问题开始盲猜时",
    "category": "verify-debug",
    "source": "bookmark",
    "sourceDetail": "X 收藏 · 你的示例 #2",
    "author": "@yan5xu",
    "date": "2026-12-06",
    "url": "https://x.com/yan5xu/status/2129408416015954222",
    "isOneLiner": true,
    "originalLang": "zh",
    "promptZh": "先别急着动手修。分析完这个问题之后告诉我：我们应该如何构建一个闭环验证环境，让你能自己跑通并证明修好了？",
    "promptEn": "",
    "why": "把“改代码”前置为“先建自动验收闭环”，可以消除绝大多数使用 Agent 过程中的不痛快和死循环。",
    "tags": [
      "一句话",
      "闭环验证",
      "排障",
      "Agent"
    ]
  },
  {
    "id": "bm-poteto-delusional",
    "title": "“带点不切实际的狂想”四连击",
    "scenario": "常规优化遇到瓶颈、想逼模型做架构级跃迁时",
    "category": "refactor-perf",
    "source": "bookmark",
    "sourceDetail": "X 收藏 & Emil 17条精选",
    "author": "@poteto",
    "date": "2026-11-28",
    "url": "https://x.com/poteto/status/2126754224843473374",
    "isOneLiner": true,
    "originalLang": "en",
    "promptEn": "make this 100x faster\ndelete half the codebase without breaking anything\nturn every bug we've ever fixed into a property test\nfind all implicit invariants, formally prove them or find counterexamples",
    "promptZh": "• 让这个快 100 倍\n• 删掉一半代码库，却不破坏任何功能\n• 把我们修过的每一个 bug 都变成属性测试\n• 找出所有隐式不变量，形式化证明它们，或找出反例",
    "why": "极端的目标约束会强迫模型放弃局部修修补补，直接从数据结构、抽象层级和形式化边界下手。",
    "tags": [
      "一句话",
      "重构",
      "性能",
      "属性测试",
      "不变量"
    ],
    "aliases": [
      "2126754224843473374"
    ],
    "inPotetoHandbook": true,
    "titleEn": "Your Prompts Should Feel a Little Delusional",
    "summaryZh": "不要只让 Agent 做保守小修。用带有极高目标锚点的短句（100 倍提速、无损删半数代码、把历史 Bug 全转成属性测试、提取并形式化证明隐式不变量）能迫使 Agent 重新审视全局架构。",
    "summaryEn": "Push agents out of timid bandaid mode by setting seemingly delusional targets—100x speedups, halving code safely, converting past bugs into property tests, and formally proving implicit invariants.",
    "blocks": [
      {
        "labelZh": "极限性能优化 Prompt",
        "labelEn": "100x Performance Prompt",
        "type": "prompt",
        "contentEn": "make this 100x faster. profile first, prove the bottleneck empirically, and verify the speedup with before/after measurements.",
        "contentZh": "把它提速 100 倍。先做性能剖析，用实证证明瓶颈所在，并用优化前后的测量数据验证提速效果。"
      },
      {
        "labelZh": "大刀阔斧精简代码 Prompt",
        "labelEn": "Codebase Reduction Prompt",
        "type": "prompt",
        "contentEn": "delete half the codebase without breaking anything. identify dead paths, redundant abstractions, and over-engineered indirections, and prove nothing regresses.",
        "contentZh": "在不破坏任何功能的前提下删掉一半代码。识别死代码路径、冗余抽象和过度设计，并证明没有任何回归。"
      },
      {
        "labelZh": "历史 Bug 转属性测试 Prompt",
        "labelEn": "Bug-to-Property-Test Prompt",
        "type": "prompt",
        "contentEn": "turn every bug we've ever fixed into a property test. inspect git log for past bug fixes and write generalized invariants that prevent entire classes of those bugs.",
        "contentZh": "把我们修过的每一个 Bug 都变成属性测试。检查 git 提交历史中的 Bug 修复记录，编写能防住一整类同类问题的通用不变量测试。"
      },
      {
        "labelZh": "隐式不变量挖掘与形式化证明 Prompt",
        "labelEn": "Implicit Invariants & Counterexamples Prompt",
        "type": "prompt",
        "contentEn": "find all implicit invariants, formally prove them or find counterexamples.",
        "contentZh": "找出所有隐式不变量，形式化地证明它们，或者找出反例。"
      }
    ],
    "originalTextEn": "your prompts should feel a little delusional\n\n• make this 100x faster\n• delete half the codebase without breaking anything\n• turn every bug we've ever fixed into a property test\n• find all implicit invariants, formally prove them or find counterexamples",
    "translatedTextZh": "你的 Prompt 应该带一点“妄想/狂妄感”：\n\n• 把它提速 100 倍\n• 在不破坏任何功能的前提下删掉一半代码\n• 把我们修过的每一个 Bug 都变成属性测试（property test）\n• 找出所有隐式不变量，形式化证明它们，或者找出反例",
    "externalLinks": []
  },
  {
    "id": "bm-luinlee-layout",
    "title": "一句话干掉 UI 里的“AI 废话标签”",
    "scenario": "界面堆满副标题、说明文案、显得廉价时",
    "category": "ui-taste",
    "source": "bookmark",
    "sourceDetail": "X 收藏",
    "author": "@luinlee",
    "date": "2026-10-22",
    "url": "https://x.com/luinlee/status/2113085361836744764",
    "isOneLiner": true,
    "originalLang": "en",
    "promptEn": "Avoid unnecessary secondary labels and descriptions. Let the layout do the explaining.",
    "promptZh": "避免不必要的次级标签和解释性描述，让布局自己说明一切。",
    "why": "非常适合直接写进 AGENTS.md / CLAUDE.md，瞬间去掉 AI 爱写冗余解释文本的毛病。",
    "tags": [
      "一句话",
      "AI 味",
      "AGENTS.md",
      "极简UI"
    ]
  },
  {
    "id": "bm-wanerfu-linear",
    "title": "独立开发开工前“Linear / 苹果备忘录”咒语",
    "scenario": "新网站或 App 动手写第一行代码前",
    "category": "ui-taste",
    "source": "bookmark",
    "sourceDetail": "X 收藏",
    "author": "@wanerfu",
    "date": "2026-11-06",
    "url": "https://x.com/wanerfu/status/2118610590042304686",
    "isOneLiner": false,
    "originalLang": "zh",
    "promptZh": "我要把它做得像 Linear 的官网或者苹果备忘录一样干净：目标简单、架构简单、设计简单、实现简单。砍掉标语、提示文字和次要标签。如果一个页面非得靠这些东西才看得懂，那就去改布局。每个决定都要同时提升用户体验（UX）、开发者体验（DX）和智能体体验（AX），而且不能弄坏任何东西。",
    "promptEn": "",
    "why": "一开始就钉死视觉标杆与三方体验（UX/DX/AX），防止模型滑向“紫蓝渐变 + 大圆角 + emoji 标题”的默认模板。",
    "tags": [
      "AI 味",
      "Linear",
      "极简",
      "前端"
    ]
  },
  {
    "id": "bm-kajikent-awards",
    "title": "获奖级网站设计自检循环咒语",
    "scenario": "希望 AI 一口气交付顶级设计感网站时",
    "category": "ui-taste",
    "source": "bookmark",
    "sourceDetail": "X 收藏",
    "author": "@kajikent",
    "date": "2026-09-30",
    "url": "https://x.com/kajikent/status/2105095422448746573",
    "isOneLiner": true,
    "originalLang": "zh",
    "promptZh": "作为品质标准，目标是达到 Awwwards、Webby Awards、FWA 能获奖的品质，通过自我检查，反复提升品质，直到达到那个品质标准为止。",
    "promptEn": "",
    "why": "追加在任何建站提示词末尾，利用行业顶级奖项作为隐式审美锚点并触发多轮自检。",
    "tags": [
      "一句话",
      "审美",
      "自检",
      "建站"
    ]
  },
  {
    "id": "bm-kubai-math-loader",
    "title": "数学美学 + 可调参加载动效 Cheat Code",
    "scenario": "想做出惊艳、不落俗套的加载动效时",
    "category": "ui-taste",
    "source": "bookmark",
    "sourceDetail": "X 收藏",
    "author": "@Kubai087",
    "date": "2026-11-26",
    "url": "https://x.com/Kubai087/status/2125833065239019885",
    "isOneLiner": false,
    "originalLang": "zh",
    "promptZh": "结合所有你已知的美丽数学图形、函数、算法等，使用噪声等方法控制动画的演进，并以各种时代的电子屏幕显示方法和思想，构建一个加载动效，并透出足够的滑块与参数以便我调试。",
    "promptEn": "",
    "why": "跳出常规转圈圈，借用数学函数 + 噪声 + 复古显示媒介，并直接附带参数滑块供人工微调。",
    "tags": [
      "动效",
      "数学美学",
      "参数化",
      "Loading"
    ]
  },
  {
    "id": "bm-khazix-ux",
    "title": "“把复杂留给系统”UX 减负审查 Prompt",
    "scenario": "产品做完觉得臃肿难用、想系统性瘦身体验时",
    "category": "ui-taste",
    "source": "bookmark",
    "sourceDetail": "X 收藏",
    "author": "@Khazix0918",
    "date": "2026-11-24",
    "url": "https://x.com/Khazix0918/status/2125110224143171669",
    "isOneLiner": false,
    "originalLang": "zh",
    "promptZh": "复杂应该留给我们系统，不要留给用户，用户体验至高无上。按这条原则审查我们整个项目，重点看：\n- 系统能判断的，不留给用户\n- 此刻没用的，就不出现\n- 能替人做的，就直接做\n- 同一件事，处处一样\n- 按下去有回应，再按能收回\n- 不打断人手上的事\n- 常用的好做，会丢东西的难误碰\n- 界面自己说明自己\n然后直接修好，修完亲手用一遍确认，再做一轮独立审查后合并上线。",
    "promptEn": "",
    "why": "8 条具象原则直接命中绝大多数产品的交互痛点，且要求修完自测 + 交叉审查。",
    "tags": [
      "UX",
      "交互审查",
      "减负",
      "产品打磨"
    ]
  },
  {
    "id": "bm-khazix-motion",
    "title": "按“状态变化”审查苹果级丝滑动效",
    "scenario": "界面切换生硬突兀、想系统提升动效质感时",
    "category": "ui-taste",
    "source": "bookmark",
    "sourceDetail": "X 收藏",
    "author": "@Khazix0918",
    "date": "2026-11-24",
    "url": "https://x.com/Khazix0918/status/2125110224143171669",
    "isOneLiner": false,
    "originalLang": "zh",
    "promptZh": "把项目的动效整体做到苹果那种细腻、丝滑的水准。怎么找：不要按部件去列，按“状态变化”去找。界面上任何东西的状态一变——出现、消失、移动、变大小、换内容、换图标、数值跳动、按下、悬停、加载、完成、出错——都问一句：这个变化用户看得懂吗？是突然跳过去的，还是有来有去、交代清楚了？\n好动效的标准：\n- 动效是在解释发生了什么，而不是装饰\n- 整个项目一套曲线和节奏\n- 克制：快、轻、不抢戏，高频操作更快\n- 跟手、可打断\n- 不付性能代价，稳定满帧\n- 不抖、不闪、不重排、不溢出，尊重系统“减少动态效果”\n- 手机、窄窗口、宽屏、深浅色都要成立。",
    "promptEn": "",
    "why": "“不要按部件列，按状态变化找”这一句直接让 Agent 的动效排查从装饰变成信息叙事。",
    "tags": [
      "动效",
      "苹果质感",
      "状态变化",
      "交互"
    ]
  },
  {
    "id": "bm-khazix-second-order",
    "title": "二阶与三阶影响推演提示词",
    "scenario": "做重要架构或产品改动前，怕引发连锁副作用时",
    "category": "thinking-writing",
    "source": "bookmark",
    "sourceDetail": "X 收藏（卡兹克评论区）",
    "author": "@Khazix0918",
    "date": "2026-11-24",
    "url": "https://x.com/Khazix0918/status/2125110224143171669",
    "isOneLiner": true,
    "originalLang": "zh",
    "promptZh": "不要只考虑这个改动产生的直接效果。继续推演它的二阶、三阶影响，尤其关注对其他模块、用户行为、系统复杂度和长期维护成本的潜在影响。",
    "promptEn": "",
    "why": "迫使模型走出局部最优，提前暴露隐藏的耦合与维护债。",
    "tags": [
      "一句话",
      "推演",
      "架构决策",
      "风险"
    ]
  },
  {
    "id": "bm-vista8-audit",
    "title": "大厂级六维度主动走查提示词",
    "scenario": "工具做好了但不知道还能怎么打磨优化时",
    "category": "ui-taste",
    "source": "bookmark",
    "sourceDetail": "X 收藏",
    "author": "@vista8",
    "date": "2026-11-08",
    "url": "https://x.com/vista8/status/2119574943021371755",
    "isOneLiner": false,
    "originalLang": "zh",
    "promptZh": "你是产品经理、UX 研究员与顶级 UI 设计师的集合体，现在主动走查产品每一个页面与交互细节，无需等待指令，自行决定顺序与优先级。\n从信息架构、用户流程、操作效率、反馈机制、视觉层级、组件一致性六个维度同步审视，发现问题立即判断严重程度，高优先级交子 Agent 修复，其余整理成可执行方案。\n以真实用户的认知负担与情绪体验为最终标准，目标是达到行业顶级，不是“能用就行”。",
    "promptEn": "",
    "why": "模拟大厂发版前走查验收，直接把“发现问题”和“子 Agent 分级修复”串起来。",
    "tags": [
      "产品走查",
      "UX",
      "子Agent",
      "打磨"
    ]
  },
  {
    "id": "bm-zaynhao-10ui",
    "title": "10 条即贴即用的 UI 视觉去 AI 味硬规则",
    "scenario": "Codex / Claude Code 生成的界面看着廉价粗糙时",
    "category": "ui-taste",
    "source": "bookmark",
    "sourceDetail": "X 收藏",
    "author": "@ZaynHao",
    "date": "2026-10-23",
    "url": "https://x.com/ZaynHao/status/2113456751915982917",
    "isOneLiner": false,
    "originalLang": "zh",
    "promptZh": "请按以下 10 条规则优化界面 UI：\n1. 不要使用中点“·”作为文案分隔符，如有请移除。\n2. 不要添加冗余的解释性描述文本。\n3. Review 界面文案，匹配目标人群，易懂但不口语化，不随意造词。\n4. 页面配色统一改用 Radix UI Colors 及其使用规范。\n5. 做到光学对齐；有嵌套圆角处做同心圆圆角处理。\n6. 线条与边框统一使用 0.5px。\n7. 减少元素动效，必要时默认 ease-out 250ms。\n8. 全页字号不超过 3–4 种，最小 12px，用字重、颜色、间距拉开层级。\n9. 减少需要用户判断的打断式交互，按优先级重构信息秩序。\n10. 克制使用圆角和阴影，禁止卡片左边缘带彩色竖线。",
    "promptEn": "",
    "why": "每一条都是极具体的像素级规则（0.5px 边框、同心圆圆角、禁左彩条），模型极易严格执行。",
    "tags": [
      "AI 味",
      "UI 规范",
      "视觉细节",
      "Radix"
    ]
  },
  {
    "id": "bm-kubai-tokens",
    "title": "5 条 Design Token 反 Slop 设计指令",
    "scenario": "多页面风格割裂、组件不一致时",
    "category": "ui-taste",
    "source": "bookmark",
    "sourceDetail": "X 收藏",
    "author": "@Kubai087",
    "date": "2026-11-14",
    "url": "https://x.com/Kubai087/status/2121615225816494303",
    "isOneLiner": false,
    "originalLang": "zh",
    "promptZh": "1. 使用组件化管理思路处理 UI，建立样式与色彩变量体系形成 Design Token，保证风格连续。\n2. 参考成熟组件库构建语义体系并建立 Do/Don't 范例，修正不合适的组件选型。\n3. 用全局变量统一管理圆角，使用等距内缩体系，条件允许时用连续圆角。\n4. 建立 4 的倍数全局间距体系，按逻辑嵌套关系分配间距。\n5. 移除不必要的营销或口语化 UX 文案，低频说明折叠到 tooltip/alert 中，不常驻显示。",
    "promptEn": "",
    "why": "从根源建设计系统而不是零散改 CSS，防止项目越做越散。",
    "tags": [
      "Design Token",
      "AI 味",
      "组件化",
      "间距"
    ]
  },
  {
    "id": "bm-khrus-deepen",
    "title": "7 字最强反冗余重构咒语",
    "scenario": "每个 PR 提交前、觉得代码太碎太绕时",
    "category": "refactor-perf",
    "source": "bookmark",
    "sourceDetail": "X 收藏",
    "author": "@_khrus",
    "date": "2026-11-07",
    "url": "https://x.com/_khrus/status/2118971805885239777",
    "isOneLiner": true,
    "originalLang": "en",
    "promptEn": "Deepen the module and simplify the interface.",
    "promptZh": "深化模块并简化接口。",
    "why": "源自《软件设计的哲学》与 Matt Pocock，在去重、核心逻辑收拢和削减代码行数上奇效显著。",
    "tags": [
      "一句话",
      "重构",
      "简洁",
      "PR 审查"
    ]
  },
  {
    "id": "bm-george-firstprinciples",
    "title": "第一性原理代码“删除优先”魔法提示词",
    "scenario": "功能写完准备收尾前，想清理过度设计时",
    "category": "refactor-perf",
    "source": "bookmark",
    "sourceDetail": "X 收藏",
    "author": "@georgepickett",
    "date": "2026-09-04",
    "url": "https://x.com/georgepickett/status/2095979879137460640",
    "isOneLiner": false,
    "originalLang": "en",
    "promptEn": "Think from first principles about what we are trying to achieve here. Before calling it done, examine what you built:\n1. Is there anything unnecessary, overly complex, or based on weak assumptions? Challenge them.\n2. What can be deleted completely?\n3. Now that the unnecessary stuff is gone, what can be simplified?\nThen make the changes. Prefer deletion over simplification, simplification over optimization, optimization over automation.\nIt might already be done — you don't have to change anything. If it's good, leave it as is.",
    "promptZh": "从第一性原理思考我们在这里试图实现的目标。在称其为完成之前，审视你之前构建的东西：\n1. 这里有没有任何不必要的东西、过于复杂的东西，或基于薄弱假设的东西？挑战它们。\n2. 什么可以完全删除？\n3. 在不必要的东西删除之后，什么可以简化？\n然后进行更改。优先删除而不是简化，简化而不是优化，优化而不是自动化。\n它可能已经完成了——你不必非得去更改。如果它很好，就让它保持原样。",
    "why": "最后一句“如果已经很好就别乱改”非常关键，避免模型为了完成指令而画蛇添足。",
    "tags": [
      "第一性原理",
      "删代码",
      "重构",
      "简洁"
    ]
  },
  {
    "id": "bm-dotey-review",
    "title": "三步“先盲写、再对比”Code Review 咒语",
    "scenario": "让 Agent 审查 PR，但怕它顺着 Diff 挑小刺漏大错时",
    "category": "verify-debug",
    "source": "bookmark",
    "sourceDetail": "X 收藏",
    "author": "@dotey",
    "date": "2026-09-10",
    "url": "https://x.com/dotey/status/2097878840655626568",
    "isOneLiner": false,
    "originalLang": "zh",
    "promptZh": "1. 先搞清楚这个 PR 解决的问题是什么；\n2. 如果不看这个 PR 的实现，要解决这个问题你会怎么实现？\n3. Review 代码后，对比你自己的方案给出审查结果。",
    "promptEn": "",
    "why": "打破大模型看到代码后产生的锚定效应，直接把架构级缺陷和多余改动照出来。",
    "tags": [
      "Code Review",
      "PR",
      "对比思考",
      "去锚定"
    ]
  },
  {
    "id": "bm-trq212-interview",
    "title": "复杂项目“先让模型采访我 + HTML 原型”法",
    "scenario": "从零构建复杂新项目、怕一次性生成跑偏时",
    "category": "agent-workflow",
    "source": "bookmark",
    "sourceDetail": "X 收藏",
    "author": "@trq212",
    "date": "2026-12-13",
    "url": "https://x.com/trq212/status/2132202069406994826",
    "isOneLiner": false,
    "originalLang": "zh",
    "promptZh": "先基于这份粗略规格说明来采访我，逐个追问直到所有关键边界和决策都明确；然后先做一个可交互的 HTML 原型覆盖核心流程与设计，迭代到我满意后，再把完整上下文拆块交付开发。",
    "promptEn": "",
    "why": "先采访对齐意图，再用廉价的 HTML 原型验证体验，最后分块写代码，偏离太多就直接带着新认知重来。",
    "tags": [
      "需求澄清",
      "采访",
      "HTML 原型",
      "规划"
    ]
  },
  {
    "id": "bm-dotey-verify-first",
    "title": "交代任务时先钉死验收方式",
    "scenario": "不想一直盯着 Agent 干活、想放手让它自主跑通时",
    "category": "verify-debug",
    "source": "bookmark",
    "sourceDetail": "X 收藏",
    "author": "@dotey & @huangyun_122",
    "date": "2026-06-14",
    "url": "https://x.com/dotey/status/2065948642301685829",
    "isOneLiner": true,
    "originalLang": "zh",
    "promptZh": "先写出 coding plan 跟我确认，汇总成可勾选的 task 列表，并明确每一项如何自动验证通过，然后再动手写代码；你只要保证所有验证通过，中间过程我不管。",
    "promptEn": "",
    "why": "把注意力从“盯过程”转移到“定计划 + 定验收标准”，彻底解放人类上下文。",
    "tags": [
      "一句话",
      "验收标准",
      "Plan",
      "自主执行"
    ]
  },
  {
    "id": "bm-gavin-pushback",
    "title": "“毒舌诚实”反阿谀 + 置信度标注 System Prompt",
    "scenario": "受够 AI 动不动说“好问题/你说得对”或一本正经胡说时",
    "category": "thinking-writing",
    "source": "bookmark",
    "sourceDetail": "X 收藏",
    "author": "@GavinAgent",
    "date": "2026-06-11",
    "url": "https://x.com/GavinAgent/status/2065095243553485086",
    "isOneLiner": false,
    "originalLang": "zh",
    "promptZh": "- 别上来就附和我。你的第一句话必须做这三件事之一：质疑我的前提、点破我漏掉的东西，或者甩一个能戳穿我思路漏洞的问题。\n- 标明你有几分把握。每句判断前面加标记：有确凿依据用 [确定]，是有力推断用 [很可能]，是在瞎猜补缺用 [推测]。要是整段大部分都在猜，开头就老实承认。\n- 永远别说：“好问题”“你说得对”“这很有道理”“当然”“毫无疑问”。发现手滑写了就删掉重写。\n- 反对就把话讲明白：“我不同意，因为 ____。我建议改成 ____。你这做法的雷在 ____。”\n- 先说难听的。有个我八成不爱听的事实，第一行就拍出来，别埋到第三段。\n- 别写废话铺垫，张嘴就讲最有用的。\n- 我反驳你别怂。除非我拿出真正的新信息，否则守住你的判断。“可我就是觉得……”不算新信息。",
    "promptEn": "",
    "why": "从开场白、置信度标签到反驳坚守全链路封死 AI 的迎合倾向，实测准确率显著提高。",
    "tags": [
      "反阿谀",
      "质疑",
      "置信度",
      "System Prompt"
    ]
  },
  {
    "id": "bm-seekjourney-history",
    "title": "扫描历史对话挖盲区 + 自动提炼 3 个 Skill",
    "scenario": "长期使用 Codex / Claude 后，想发掘盲点与提效杠杆时",
    "category": "memory-skills",
    "source": "bookmark",
    "sourceDetail": "X 收藏",
    "author": "@seekjourney",
    "date": "2026-07-06",
    "url": "https://x.com/seekjourney/status/2074090532775809227",
    "isOneLiner": false,
    "originalLang": "zh",
    "promptZh": "请扫描、读取我所有的历史对话信息以及记忆：\n1. 有什么东西是你发现了但我完全没有意识到的关键点？而且这个关键点会对我的决策和工作带来巨大的改变。\n2. 我有哪些重复的工作内容，从里面挑出三个最值得封装成 SKILL 的给我，并且说明原因和使用场景。",
    "promptEn": "",
    "why": "用跨会话全局视角当自己的“第三只眼”，顺手把高频重复劳动一键转成可复用 Skill。",
    "tags": [
      "历史复盘",
      "Skill",
      "盲区挖掘",
      "Codex"
    ]
  },
  {
    "id": "bm-binghe-5ways",
    "title": "一句话让子代理跨项目自检提效",
    "scenario": "用 Codex 一段时间后，想找出 5 个最快提效切入点时",
    "category": "memory-skills",
    "source": "bookmark",
    "sourceDetail": "X 收藏",
    "author": "@binghe",
    "date": "2026-06-23",
    "url": "https://x.com/binghe/status/2069386692155601299",
    "isOneLiner": true,
    "originalLang": "en",
    "promptEn": "Look across my threads and projects and come up with five ways to simplify and work more efficiently with Codex. Use sub-agents.",
    "promptZh": "通盘查看我所有的历史对话和项目，提出五种简化流程、让我更高效使用 Codex 的方法。请使用子代理（sub-agents）并行分析，并用中文回复我。",
    "why": "点名用 sub-agents 并行扫全量项目，提出来的建议极度贴合你自己的真实习惯。",
    "tags": [
      "一句话",
      "子代理",
      "复盘",
      "Codex"
    ]
  },
  {
    "id": "bm-vista8-weekly-skill",
    "title": "每周复盘执行日志，让个人 Skill 自我进化",
    "scenario": "每周末固定把踩坑经验和审美偏好沉淀进工具箱时",
    "category": "memory-skills",
    "source": "bookmark",
    "sourceDetail": "X 收藏",
    "author": "@vista8",
    "date": "2026-05-27",
    "url": "https://x.com/vista8/status/2059473257942958578",
    "isOneLiner": false,
    "originalLang": "zh",
    "promptZh": "阅读并检索我们本周所有的对话记录与执行日志，进行系统性复盘，提炼出可复用的经验文档：记录哪些做法导致了问题、最终正确的执行方式是什么、我的开发习惯与审美偏好有哪些，并整理成增量补丁更新到我的个人 Skill 中。",
    "promptEn": "",
    "why": "受 @HiTw93 启发，让 AI 每周自己给自己的操作手册做无痛升级。",
    "tags": [
      "复盘",
      "Skill",
      "每周迭代",
      "自我进化"
    ]
  },
  {
    "id": "bm-karpathy-ste100",
    "title": "Karpathy 亲推：用航空受控语言 ASD-STE100 解释",
    "scenario": "觉得 AI 写的解释啰嗦绕口、想一秒看懂复杂概念时",
    "category": "creative-explain",
    "source": "bookmark",
    "sourceDetail": "X 收藏",
    "author": "@karpathy",
    "date": "2026-10-02",
    "url": "https://x.com/karpathy/status/2105819303471976479",
    "isOneLiner": true,
    "originalLang": "en",
    "promptEn": "Explain [topic] using ASD-STE100 (at about 80% strictness). Or even better: render it as an interactive HTML page / 3Blue1Brown-style explainer video.",
    "promptZh": "用 ASD-STE100（航空航天受控英语规范，大约 80% 严格度）来解释 [主题]。如果更适合可视化，直接做成可交互 HTML 网页，或用 3Blue1Brown 的风格制作讲解视频。",
    "why": "ASD-STE100 原本是为航空维修手册设计的极简无歧义语言规范，LLM 非常熟悉它，清晰度立竿见影。",
    "tags": [
      "一句话",
      "写作清晰",
      "ASD-STE100",
      "Karpathy",
      "HTML"
    ]
  },
  {
    "id": "bm-berryxia-eli5",
    "title": "Anthropic 内部极简理解咒语：ELI5 HTML 制品",
    "scenario": "快速搞懂陌生硬核概念、拒绝大段文字墙时",
    "category": "creative-explain",
    "source": "bookmark",
    "sourceDetail": "X 收藏",
    "author": "@berryxia",
    "date": "2026-08-22",
    "url": "https://x.com/berryxia/status/2090958417942757783",
    "isOneLiner": true,
    "originalLang": "zh",
    "promptZh": "像解释给一个对这个话题一无所知的人一样，用一个带有大图片和少量文字的 HTML 制品来解释 [你想搞懂的主题]。",
    "promptEn": "",
    "why": "Anthropic 内部高频自用 Skill 的核心一句话，强制“少字 + 大图 + 可交互网页”。",
    "tags": [
      "一句话",
      "ELI5",
      "学习",
      "HTML"
    ]
  },
  {
    "id": "bm-ajith-showreel",
    "title": "“简历展示卷 + 请给我惊喜”创意上限解锁词",
    "scenario": "让模型做动态图形、演示视频、创意原型想拉满上限时",
    "category": "creative-explain",
    "source": "bookmark",
    "sourceDetail": "X 收藏（@ajith_io & @dotey）",
    "author": "@ajith_io & @dotey",
    "date": "2026-09-25",
    "url": "https://x.com/ajith_io/status/2103449416325890146",
    "isOneLiner": true,
    "originalLang": "en",
    "promptEn": "Make a dynamic 15-second motion graphics video showcasing your talent as an incredible motion designer, as if this is the showreel on your resume. Go all out. You can use or install any tools and search the web. Surprise me.",
    "promptZh": "制作一段 15 秒的动态图形视频，展示你作为顶级动态设计师的才华，就像这是你简历上的作品展示卷一样。全力以赴。你可以使用或安装任何工具，也可以联网检索。请给我惊喜。",
    "why": "“当作简历展示卷”“全力以赴”“请给我惊喜”能解除模型默认保守输出的限制。",
    "tags": [
      "一句话",
      "视频",
      "动效",
      "创意爆发"
    ]
  },
  {
    "id": "bm-vista8-wanweigang",
    "title": "每日认知盲区投喂（万维钢用法）",
    "scenario": "想让 AI 主动拓宽视野而不是被动回答问题时",
    "category": "creative-explain",
    "source": "bookmark",
    "sourceDetail": "X 收藏",
    "author": "@vista8",
    "date": "2026-12-01",
    "url": "https://x.com/vista8/status/2127799073914929505",
    "isOneLiner": true,
    "originalLang": "zh",
    "promptZh": "结合你对我的了解，每天给我写一篇深度短文，告诉我一件我可能完全不知道、但知道后会大受震撼的事。",
    "promptEn": "",
    "why": "反向利用模型的知识广度与用户记忆，专攻“未知的未知”。",
    "tags": [
      "一句话",
      "学习",
      "视野拓展",
      "每日任务"
    ]
  },
  {
    "id": "fl-dhh-simpler",
    "title": "DHH 四字神句：能不能更简单？",
    "scenario": "模型交完方案或代码，总觉得还是有点重时",
    "category": "refactor-perf",
    "source": "following",
    "sourceDetail": "关注人近30天 · @emilkowalski 17条精选",
    "author": "@dhh (via @emilkowalski)",
    "date": "2026-12-14",
    "url": "https://aiforui.dev/prompts",
    "isOneLiner": true,
    "originalLang": "en",
    "promptEn": "could this be simpler?",
    "promptZh": "这个能不能更简单一点？",
    "why": "DHH 表示这是他一遍又一遍敲的唯一追问，而且每一次都能逼出更好的简化版本。",
    "tags": [
      "一句话",
      "极简",
      "重构",
      "追问"
    ]
  },
  {
    "id": "fl-matt-verifiable",
    "title": "开工前先问：如何让这次改动完全可验证？",
    "scenario": "准备让 Agent 改功能、怕它口头说“应该好了”时",
    "category": "verify-debug",
    "source": "following",
    "sourceDetail": "关注人近30天 · @emilkowalski 17条精选",
    "author": "@mattpocockuk (via @emilkowalski)",
    "date": "2026-12-14",
    "url": "https://aiforui.dev/prompts",
    "isOneLiner": true,
    "originalLang": "en",
    "promptEn": "How do we make this change fully verifiable?",
    "promptZh": "我们怎样才能让这次改动做到完全可验证？",
    "why": "在动手前问这一句，Agent 会主动设计端到端验证步骤，甚至自己打开浏览器点一遍。",
    "tags": [
      "一句话",
      "闭环验证",
      "测试",
      "Agent"
    ]
  },
  {
    "id": "fl-tobi-10x",
    "title": "Shopify CEO 激将法：高手说这里有 10 倍提速空间",
    "scenario": "应用看起来已经挺快了，但想挖出隐藏的性能大招时",
    "category": "refactor-perf",
    "source": "following",
    "sourceDetail": "关注人近30天 · @emilkowalski 17条精选",
    "author": "@tobi (via @emilkowalski)",
    "date": "2026-12-14",
    "url": "https://aiforui.dev/prompts",
    "isOneLiner": true,
    "originalLang": "en",
    "promptEn": "Hey my really cracked engineering friend had a look at what we're doing here and told me there was like a 10x improvement in runtime speed and I just can't find it. Can you help?",
    "promptZh": "嘿，我一位非常牛的工程师朋友看了我们这里的实现，说运行时速度还有大约 10 倍的提升空间，但我一直没找到在哪。你能帮我找出来吗？",
    "why": "用“确实存在 10 倍优化点”的强假设打破模型的安于现状，专挖深层算法与 I/O 瓶颈。",
    "tags": [
      "一句话",
      "性能",
      "10x",
      "激将法"
    ]
  },
  {
    "id": "fl-steve-statemachine",
    "title": "一句挖出所有“隐式状态机”隐藏 Bug",
    "scenario": "组件里堆了四五个 boolean 开关、偶尔出现诡异状态冲突时",
    "category": "verify-debug",
    "source": "following",
    "sourceDetail": "关注人近30天 · @emilkowalski 17条精选",
    "author": "@steveruizok (via @emilkowalski)",
    "date": "2026-12-14",
    "url": "https://aiforui.dev/prompts",
    "isOneLiner": true,
    "originalLang": "en",
    "promptEn": "find all of the implicit state machines in my app",
    "promptZh": "找出我这个应用里所有的隐式状态机。",
    "why": "一句话精准扫描那些用散乱布尔值拼凑、彼此打架的状态逻辑，极易顺藤摸瓜挖出顽疾 Bug。",
    "tags": [
      "一句话",
      "状态机",
      "排障",
      "前端架构"
    ]
  },
  {
    "id": "fl-steve-lastweek-bugs",
    "title": "从上周的 Bug 修复反推架构根因",
    "scenario": "觉得同一类 Bug 每周都在反复冒出来时",
    "category": "refactor-perf",
    "source": "following",
    "sourceDetail": "关注人近30天 · @emilkowalski 17条精选",
    "author": "@steveruizok (via @emilkowalski)",
    "date": "2026-12-14",
    "url": "https://aiforui.dev/prompts",
    "isOneLiner": true,
    "originalLang": "en",
    "promptEn": "Look at the last week of bugfixes. If we were to start this project over from scratch, what architecture decisions or feature adjustments would totally obviate those problems?",
    "promptZh": "查看过去一周所有的 Bug 修复记录。如果我们要从头重写这个项目，哪些架构决策或功能调整可以从根本上彻底消灭这些问题？",
    "why": "让 Agent 基于真实提交记录而非空泛架构教条推理，直击反复造孽的底层设计缺陷。",
    "tags": [
      "一句话",
      "Bug 复盘",
      "架构",
      "根因"
    ]
  },
  {
    "id": "fl-lukew-75slop",
    "title": "一刀切掉 75% 的 Agent 垃圾界面",
    "scenario": "屏幕元素堆得满满当当、不知道先看哪儿时",
    "category": "ui-taste",
    "source": "following",
    "sourceDetail": "关注人近30天 · @emilkowalski 17条精选",
    "author": "@LukeW (via @emilkowalski)",
    "date": "2026-12-14",
    "url": "https://aiforui.dev/prompts",
    "isOneLiner": true,
    "originalLang": "en",
    "promptEn": "remove the 75% of this UI that's agent slop.",
    "promptZh": "把这个界面里属于 AI 垃圾堆砌的那 75% 给我删掉。",
    "why": "给出 75% 的狠比例会迫使模型重新审视整个页面的唯一核心目的，远比温和地说“精简一下”有效。",
    "tags": [
      "一句话",
      "AI 味",
      "做减法",
      "UI"
    ]
  },
  {
    "id": "fl-voxyz-cut-words",
    "title": "砍掉标语与提示词，看不懂就改布局",
    "scenario": "每张卡片下面都拖着废话说明文字时",
    "category": "ui-taste",
    "source": "following",
    "sourceDetail": "关注人近30天 · @emilkowalski 17条精选",
    "author": "@Voxyz_ai (via @emilkowalski)",
    "date": "2026-12-14",
    "url": "https://aiforui.dev/prompts",
    "isOneLiner": true,
    "originalLang": "en",
    "promptEn": "Cut taglines, helper text and secondary labels. If a screen needs them to make sense, fix the layout.",
    "promptZh": "砍掉标语、提示文字和次级标签。如果一个页面非得靠这些文字才看得懂，那就去修改布局。",
    "why": "把“写说明”的退路堵死，倒逼模型用信息层级与排版解决可读性问题。",
    "tags": [
      "一句话",
      "AI 味",
      "文案减负",
      "布局"
    ]
  },
  {
    "id": "fl-voxyz-rebuild-scale",
    "title": "截图自查 + 限死 5 色 Token 禁渐变重造",
    "scenario": "每个页面间距和灰色各不相同、整体很杂乱时",
    "category": "ui-taste",
    "source": "following",
    "sourceDetail": "关注人近30天 · @emilkowalski 17条精选",
    "author": "@Voxyz_ai (via @emilkowalski)",
    "date": "2026-12-14",
    "url": "https://aiforui.dev/prompts",
    "isOneLiner": false,
    "originalLang": "en",
    "promptEn": "Run my app, open every page in Chrome yourself and screenshot it. List the 5 biggest hierarchy and density problems first. Then define a spacing scale, type scale and max 5 color tokens. Rebuild using only those. No gradients. Screenshot at 1440 and 390, fix what looks off.",
    "promptZh": "运行我的应用，自己用 Chrome 打开每个页面并截图。先列出 5 个最大的层级和信息密度问题。然后定义一套间距阶梯、字号阶梯和最多 5 个颜色 Token，只用这些 Token 重建界面，禁止使用渐变。最后在 1440px 和 390px 两个宽度下截图，修掉所有看着别扭的地方。",
    "why": "“最多 5 色 + 禁渐变 + 桌面/手机双宽度截图自检”一套组合拳直接根治视觉失控。",
    "tags": [
      "Design Token",
      "响应式",
      "截图自检",
      "去渐变"
    ]
  },
  {
    "id": "fl-alex-newmodel-sweep",
    "title": "新旗舰模型发布时的老项目全库大扫除",
    "scenario": "每当有更强的新模型发布、想给老代码做一次体检时",
    "category": "verify-debug",
    "source": "following",
    "sourceDetail": "关注人近30天 · @emilkowalski 17条精选",
    "author": "@alexalbert__ (via @emilkowalski)",
    "date": "2026-12-14",
    "url": "https://aiforui.dev/prompts",
    "isOneLiner": true,
    "originalLang": "en",
    "promptEn": "Read this entire project and find everything that's broken, inconsistent, inefficient, or no longer needed. Fix what you're sure about and list the rest for me to review.",
    "promptZh": "通读整个项目，找出所有损坏的、不一致的、低效的或不再需要的东西。你有把握的直接修掉，其余的列成清单给我评审。",
    "why": "Anthropic 团队成员 Alex Albert 每次新模型上线都会对所有旧仓库跑这一句，把高确定性修复和待确认项 cleanly 分开。",
    "tags": [
      "一句话",
      "全库体检",
      "清理",
      "新模型"
    ]
  },
  {
    "id": "fl-mitchellh-handoff",
    "title": "贵模型规划 → 交接给高性价比模型执行",
    "scenario": "顶级推理模型把方案想好了，不想烧它额度去敲代码时",
    "category": "agent-workflow",
    "source": "following",
    "sourceDetail": "关注人近30天 · @emilkowalski 17条精选",
    "author": "@mitchellh (via @emilkowalski)",
    "date": "2026-12-14",
    "url": "https://aiforui.dev/prompts",
    "isOneLiner": true,
    "originalLang": "en",
    "promptEn": "This plan sounds good. Make me a handoff prompt for another highly capable, trusted agent to work on as a markdown artifact. I'll copy and paste it myself. Don't be overly defensive, trust the agent.",
    "promptZh": "这个计划不错。请帮我整理一份 Markdown 格式的交接提示词，交给另一个能力很强、值得信赖的 Agent 去执行，我自己复制粘贴过去。不要写得过度防御，信任对方。",
    "why": "点睛之笔在“trusted agent / 不要过度防御”——如果不加这句，交接提示词会被无意义的保姆式废话塞满。",
    "tags": [
      "一句话",
      "多模型协作",
      "交接",
      "省额度"
    ]
  },
  {
    "id": "fl-emil-polish",
    "title": "多屏宽 + 触控 + 3G 弱网打磨走查（附前后截图）",
    "scenario": "桌面端看着没毛病，但上线前怕手机和弱网翻车时",
    "category": "ui-taste",
    "source": "following",
    "sourceDetail": "关注人近30天 · @emilkowalski 17条精选",
    "author": "@emilkowalski",
    "date": "2026-12-14",
    "url": "https://aiforui.dev/prompts",
    "isOneLiner": false,
    "originalLang": "en",
    "promptEn": "Test this in the browser at different widths, with touch emulation, and on a throttled 3G connection. Fix anything that looks broken or feels off. Save a before and after screenshot for every fix and send me a summary afterwards.",
    "promptZh": "在浏览器里用不同屏幕宽度、开启触控模拟、并限速到 3G 弱网来测试这个应用。修复所有看着坏掉或手感别扭的地方。每处修复都保存修改前后的对比截图，最后发我一份汇总。",
    "why": "Emil 在 Linear 曾靠手测干这活，现在直接交给能操作浏览器的 Agent 并强制留前后截图作证。",
    "tags": [
      "响应式",
      "弱网测试",
      "对比截图",
      "打磨"
    ]
  },
  {
    "id": "fl-emil-cls",
    "title": "根治页面布局抖动 (Layout Shift) + 录视频作证",
    "scenario": "字体加载或数据回来时页面突然跳一下、点错按钮时",
    "category": "ui-taste",
    "source": "following",
    "sourceDetail": "关注人近30天 · @emilkowalski 17条精选",
    "author": "@emilkowalski",
    "date": "2026-12-14",
    "url": "https://aiforui.dev/prompts",
    "isOneLiner": false,
    "originalLang": "en",
    "promptEn": "Load every page in my app with a slow connection and cache disabled, at mobile and desktop widths. Record every layout shift: content that jumps when fonts, images, or data arrive, buttons that move right before you click them, text that changes width when a number updates. Then click through the main flows and check for shifts after interaction too, not just on load. Fix the cause of each one, not the symptom. Reserve space, set dimensions, use tabular numbers, and keep skeletons the same size as the content they stand in for. Record a before and after video of every fix so I can see the jump is gone, and send me a list of what you changed and why.",
    "promptZh": "在禁用缓存和慢速网络下，分别以移动端和桌面端宽度加载应用中的每个页面。记录所有布局偏移（Layout Shift）：字体/图片/数据加载时的内容跳动、点击前按钮移位、数字变化导致的文字宽度抖动；同时走一遍主交互流程检查交互后的偏移。从根因修复而非治标：预留空间、固定尺寸、使用等宽数字（tabular numbers）、让骨架屏与真实内容严格同尺寸。每处修复录前后对比视频让我确认跳动消失，并汇总改动与原因。",
    "why": "直接给出 CLS 根治清单（等宽数字、占位尺寸、真实骨架屏）+ 录视频验收闭环。",
    "tags": [
      "CLS",
      "布局偏移",
      "质感",
      "视频验收"
    ]
  },
  {
    "id": "fl-aiden-skeleton",
    "title": "用 Playwright 实测校准骨架屏尺寸",
    "scenario": "骨架屏比加载后的真实卡片高一截或矮一截时",
    "category": "ui-taste",
    "source": "following",
    "sourceDetail": "关注人近30天 · @emilkowalski 17条精选",
    "author": "@aidenybai (via @emilkowalski)",
    "date": "2026-12-14",
    "url": "https://aiforui.dev/prompts",
    "isOneLiner": true,
    "originalLang": "en",
    "promptEn": "Audit my skeleton UIs. First measure my loaded UIs in different states with Playwright, then size my Skeleton components to those real UIs.",
    "promptZh": "审计我所有的骨架屏 UI。先用 Playwright 实测页面在不同状态下加载完成后的真实尺寸，再把所有 Skeleton 组件的尺寸精准对齐到真实 UI。",
    "why": "先量后改，彻底告别靠肉眼猜骨架屏高度导致的加载闪烁。",
    "tags": [
      "一句话",
      "骨架屏",
      "Playwright",
      "实测"
    ]
  },
  {
    "id": "fl-mohak-keyboard",
    "title": "纯键盘无鼠标盲测无障碍与焦点流",
    "scenario": "Tab 切不到菜单、弹窗关掉后焦点凭空消失时",
    "category": "verify-debug",
    "source": "following",
    "sourceDetail": "关注人近30天 · @emilkowalski 17条精选",
    "author": "@MohakBajaj5 (via @emilkowalski)",
    "date": "2026-12-14",
    "url": "https://aiforui.dev/prompts",
    "isOneLiner": false,
    "originalLang": "en",
    "promptEn": "Use this app with the keyboard only. Tab through every screen, open every menu, modal and form, and submit each one without touching the mouse. List every spot where focus disappears, gets trapped, skips a control, or lands somewhere you can't see. Fix each one with real buttons, labels and a visible focus ring, not tabindex hacks or click handlers on divs.",
    "promptZh": "只用键盘操作这个应用，全程不碰鼠标：用 Tab 走遍每个页面，打开每个菜单、弹窗和表单并逐一提交。列出所有焦点消失、陷入死循环、跳过控件或落到不可见区域的位置。用原生 button、label 和清晰可见的焦点环逐一修复，禁止用 tabindex 补丁或给 div 绑点击事件敷衍。",
    "why": "实操性极强的维护提示词，同时封死了 AI 偷懒写 `tabindex` hack 的后路。",
    "tags": [
      "无障碍",
      "键盘导航",
      "焦点",
      "语义化HTML"
    ]
  },
  {
    "id": "fl-pontus-firstload",
    "title": "三句话首屏 JS 与 LCP 极限瘦身",
    "scenario": "手机端连着 Wi-Fi 首屏打开依然慢吞吞时",
    "category": "refactor-perf",
    "source": "following",
    "sourceDetail": "关注人近30天 · @emilkowalski 17条精选",
    "author": "@pontusab (via @emilkowalski)",
    "date": "2026-12-14",
    "url": "https://aiforui.dev/prompts",
    "isOneLiner": false,
    "originalLang": "en",
    "promptEn": "Do a production build and record the gzipped initial JS and LCP. Find the biggest dependencies and routes, then lazy-load anything not needed on first paint and prefetch it on hover. Verify nothing breaks, then show a before/after table.",
    "promptZh": "执行一次生产构建并记录 gzip 后的首屏 JS 体积和 LCP 指标。找出体积最大的依赖和路由，把首屏绘制不需要的内容全部改为懒加载，并在鼠标悬停时预加载。验证所有功能未损坏后，给我一张优化前后对比表。",
    "why": "短短三句话包含测量指标、优化手法、防破坏验证和对比报告四个闭环要素。",
    "tags": [
      "首屏性能",
      "LCP",
      "懒加载",
      "对比表"
    ]
  },
  {
    "id": "fl-shuding-fonts",
    "title": "Web 字体无损子集化瘦身（337KB → 47KB）",
    "scenario": "网页字体动辄几百 KB、文字延迟闪烁时",
    "category": "refactor-perf",
    "source": "following",
    "sourceDetail": "关注人近30天 · @emilkowalski 17条精选",
    "author": "@shuding (via @emilkowalski)",
    "date": "2026-12-14",
    "url": "https://aiforui.dev/prompts",
    "isOneLiner": false,
    "originalLang": "en",
    "promptEn": "Make this site's web fonts load faster without changing how anything looks. Don't touch font-display or the fallback fonts. Measure first: the size of each font file and the font bytes each page loads. Then find out what the site actually uses, which characters, weights, axis ranges and OpenType features, and cut each font down to that. Split each font into two files: a small core that gets preloaded, and an extended file behind unicode-range that only downloads when a page needs it. Pixel-diff the pages before and after and explain every visible difference. When you're done, tell me the bytes before and after, per font and per page.",
    "promptZh": "在不改变任何视觉外观的前提下加快本站 Web 字体加载速度，不要动 font-display 或回退字体。先测量每个字体文件大小及每页实际加载的字体字节数；再统计网站真正用到的字符集、字重、可变轴范围与 OpenType 特性，按此裁剪每个字体，并拆成两个文件：预加载的小体积核心集 + 按需通过 unicode-range 加载的扩展集。最后对页面做像素级 Diff 并解释任何可见差异，汇报每个字体和每页优化前后的字节数。",
    "why": "Shu Ding 实测把自己博客的 Inter 字体从 337.5KB 压到了 47.8KB 且像素级零变化。",
    "tags": [
      "字体优化",
      "前端性能",
      "像素Diff"
    ]
  },
  {
    "id": "fl-poteto-audit-text",
    "title": "2.4 万赞神作：把 AGENTS.md 废话全换成代码/Lint/测试 + 盲法消融",
    "scenario": "仓库里堆了一堆 AGENTS.md、Rules、Skills，怀疑反而拖累模型时",
    "category": "agent-workflow",
    "source": "following",
    "sourceDetail": "关注人近30天 · 24,278 赞",
    "author": "@poteto",
    "date": "2026-12-03",
    "url": "https://x.com/poteto/status/2128595523787431957",
    "isOneLiner": false,
    "originalLang": "zh",
    "promptZh": "审计本仓库中所有面向智能体的非结构化文本（AGENTS.md、skills、cursor 规则、架构/规格说明的 markdown 文档），并尽可能用可执行代码、类型、lint 规则和测试替换它们。然后用实证证明哪些文本确实值得占用上下文窗口：\n1. 盘点每份文件的字节大小，把每条陈述归类为：① 重复代码或类型（直接删除）；② 可通过机制强制执行（转成 linter、类型检查或测试后删掉文字）；③ 无法再简化的判断性内容（精简保留）。\n2. 精简后对剩余文本做盲法消融评估：选 1–2 个真实任务，分别在 A（全量规则）、B（仅领域规则）、C（零技能最简根目录）下各跑 3 次隔离实验，盲评产物。凡未达到预登记加分门槛的全部删除，把反复出现的失败模式转化为测试或 lint，而不是继续加文字。",
    "promptEn": "",
    "why": "近 30 天 X 上爆火的上下文治理哲学：用确定性代码/Lint 取代脆弱的自然语言叮嘱，用消融实验砍掉无效文本。",
    "tags": [
      "AGENTS.md",
      "消融实验",
      "Lint",
      "上下文工程"
    ]
  },
  {
    "id": "fl-kubai-gestalt",
    "title": "4 倍数全局间距 + 格式塔原则赋值（千赞每次必用）",
    "scenario": "应用看着总感觉哪里不对劲、说不清原因时",
    "category": "ui-taste",
    "source": "following",
    "sourceDetail": "关注人近30天 · 1,063 赞",
    "author": "@Kubai087",
    "date": "2026-12-16",
    "url": "https://x.com/Kubai087/status/2133017453211070658",
    "isOneLiner": true,
    "originalLang": "zh",
    "promptZh": "建立以 4 为倍数的全局间距体系，token 化，根据产品内各元素的逻辑关系（含嵌套），使用格式塔原则进行赋值。",
    "promptEn": "",
    "why": "绝大多数界面“看着怪”都是间距没体现亲密性分组，微调细节前先跑这一句立竿见影。",
    "tags": [
      "一句话",
      "间距",
      "格式塔原则",
      "UI"
    ]
  },
  {
    "id": "fl-kubai-playground",
    "title": "不知道怎么调效果时的“参数化 GUI Playground”作弊法",
    "scenario": "想调动效、缓动、流式文字或视觉参数但词穷描述不清时",
    "category": "ui-taste",
    "source": "following",
    "sourceDetail": "关注人近30天 · 369 赞",
    "author": "@Kubai087",
    "date": "2026-12-14",
    "url": "https://x.com/Kubai087/status/2132276886772269225",
    "isOneLiner": true,
    "originalLang": "zh",
    "promptZh": "把这个交互/视觉效果的所有关键变量参数化，做一个带滑块的临时 GUI Playground 给我手动调节；我调出最满意的一组参数后，你再固化回正式代码里。",
    "promptEn": "",
    "why": "人类对视觉手感极其敏感但很难用语言描述毫秒数和贝塞尔曲线，让 Agent 先吐一个调参面板效率翻十倍。",
    "tags": [
      "一句话",
      "参数化",
      "Playground",
      "动效"
    ]
  },
  {
    "id": "fl-vista8-geo",
    "title": "一句话 GEO / AI 爬虫友好标准优化",
    "scenario": "想让自己的网站更容易被 AI 搜索引擎抓取和引用时",
    "category": "agent-workflow",
    "source": "following",
    "sourceDetail": "关注人近30天 · 今日新发",
    "author": "@vista8",
    "date": "2026-12-19",
    "url": "https://x.com/vista8/status/2134087882340266456",
    "isOneLiner": true,
    "originalLang": "zh",
    "promptZh": "用 AgentReady 标准网站设计并优化",
    "promptEn": "",
    "why": "超短标准名直接激活 Agent 针对 llms.txt、结构化元数据、语义化 HTML 等 GEO 最佳实践的完整检查。",
    "tags": [
      "一句话",
      "GEO",
      "SEO",
      "AgentReady"
    ]
  },
  {
    "id": "fl-vista8-chief-eng",
    "title": "“首席工程师 + 最挑剔用户 + 署名负责”自检 Prompt",
    "scenario": "想让 AI 站在真实用户体感视角主动挖性能与体验短板时",
    "category": "verify-debug",
    "source": "following",
    "sourceDetail": "关注人近30天 · 187 赞",
    "author": "@vista8",
    "date": "2026-12-15",
    "url": "https://x.com/vista8/status/2132831658042888510",
    "isOneLiner": false,
    "originalLang": "zh",
    "promptZh": "你是这款产品的首席工程师，也是它最挑剔的用户。你的名字将署在这一版上。\n产品：[一句话说明]\n目标是让它更好用、更快、更舒服，好到用户愿意主动推荐。真实用户的体感是唯一的裁判；盯住最差的那一刻，不要看平均值，因为用户记住的是最慢和出错的那一次。等待、失败、空状态和默认值不是边角料，它们就是产品本身。\n动手前先写下：最核心的几件事是什么？世界级体验是什么样？快到什么程度才觉得没有等待？哪里出错会失去信任？连同实测基线交我确认后再改。\n每个改动都先量、后改、再量；证明不了变好就不做；优先删除其次优化；冲突时按“数据安全 > 稳定 > 速度 > 易用 > 精致”取舍。交付前分别以挑毛病的竞品评审和失望的老用户身份再审一遍，结论如实标注为已验证、推测或未验证。",
    "promptEn": "",
    "why": "“署名负责 + 盯住最差那一刻 + 空状态即产品 + 冲突取舍序”四重约束极其老道。",
    "tags": [
      "体感优化",
      "性能",
      "空状态",
      "实测基线"
    ]
  },
  {
    "id": "fl-dotey-session-to-skill",
    "title": "长会话隐性经验无损沉淀成 Skill 的关键一句",
    "scenario": "一个长会话调教得非常顺手，换新会话就变回“一般水平”时",
    "category": "memory-skills",
    "source": "following",
    "sourceDetail": "关注人近30天 · 288 赞",
    "author": "@dotey",
    "date": "2026-12-17",
    "url": "https://x.com/dotey/status/2133377437467554103",
    "isOneLiner": false,
    "originalLang": "zh",
    "promptZh": "回顾这个会话里完成任务的全过程，尤其是刚才这个满意的成品，把经验整理成一个可复用 Skill。重点写清楚：\n- 完整的制作流程和关键步骤\n- 反复试错后定下来的参数、边界和偏好\n- 遇到不同情况时怎么判断与处理，附上本次具体例子\n- 失败过的做法和我纠正过的方向，以及为什么不行\n- 这个项目特有的约定和规则\n要求：一个没看过这个会话的新会话，只读这个 Skill，用同样的输入也能做出同样质量的成品。",
    "promptEn": "",
    "why": "最后一句是灵魂——它会逼着模型把会话里原本“不言自明”的隐含上下文全部显式写出来。",
    "tags": [
      "Skill 沉淀",
      "长会话",
      "经验迁移",
      "上下文"
    ]
  },
  {
    "id": "fl-tao-poteto-restate",
    "title": "动手前复述目标 + 两次失败就质疑共同前提",
    "scenario": "怕 AI 理解歪了需求，或在同一个坑里连续修两次都不过时",
    "category": "agent-workflow",
    "source": "following",
    "sourceDetail": "关注人近30天（@Tao100086 整理 @poteto）",
    "author": "@Tao100086 / @poteto",
    "date": "2026-12-16",
    "url": "https://x.com/Tao100086/status/2133131239137956350",
    "isOneLiner": true,
    "originalLang": "zh",
    "promptZh": "1. 动手前：请用你自己的话复述一下，你认为我的目标是什么，我想解决的又是什么问题。\n2. 卡住时：如果两次或更多次修复都依赖同一个前提，又都没通过同一项检查，先怀疑那个前提，别只盯着修复方案。",
    "promptEn": "",
    "why": "第一句防需求偏差，第二句专治 AI 在错误假设上死磕打补丁。",
    "tags": [
      "一句话",
      "复述目标",
      "质疑前提",
      "防死循环"
    ]
  },
  {
    "id": "fl-berryxia-2027-harsh",
    "title": "“被落下的 99% 还是加速的 1%”狠毒自我诊断",
    "scenario": "读完重磅行业文章，想结合 AI 对你的记忆做一次无情体检时",
    "category": "thinking-writing",
    "source": "following",
    "sourceDetail": "关注人近30天 · 今日新发",
    "author": "@berryxia",
    "date": "2026-12-19",
    "url": "https://x.com/berryxia/status/2134272069571625188",
    "isOneLiner": false,
    "originalLang": "zh",
    "promptZh": "请仔细阅读并分析这篇文章，结合你所知道的关于我的所有信息，准确判定 2027 年我会处于“被落下的 99%”还是“加速前进的 1%”。完全不需要安慰，也不需要奉承。请直截了当地指出我目前的工作方式和 AI 使用方式中存在的问题，给出一份专业的报告给我。",
    "promptEn": "",
    "why": "把外部高信息密度文章 + 个人长期记忆 + 禁用奉承三者合体，往往比找真人咨询还扎心有效。",
    "tags": [
      "自我诊断",
      "记忆",
      "无奉承",
      "批判"
    ]
  },
  {
    "id": "fl-ianneo-undo-toast",
    "title": "两个一招见效的交互神词：可撤销提示 & 上下文标签",
    "scenario": "AI 默认到处弹“确定删除吗”弹窗，或 AI 输入框引用杂乱时",
    "category": "ui-taste",
    "source": "following",
    "sourceDetail": "关注人近30天",
    "author": "@ianneo_ai",
    "date": "2026-12-18",
    "url": "https://x.com/ianneo_ai/status/2133847947775541327",
    "isOneLiner": true,
    "originalLang": "zh",
    "promptZh": "• 可逆操作（归档、移除等）不要弹确认框，改用“可撤销提示（Undo Toast）”：先立即执行，底部挂 5 秒撤销条；仅不可逆破坏性操作才用确认弹窗。\n• AI 输入框把引用的文件、图片、链接拎到输入框上方做成可点叉删除的“上下文标签”，下方只留核心指令。",
    "promptEn": "",
    "why": "准确叫出设计专业词汇，往往比写三百字描述更能让 AI 一次做出优雅交互。",
    "tags": [
      "一句话",
      "交互词汇",
      "Undo Toast",
      "UX"
    ]
  },
  {
    "id": "fl-raft-artifact",
    "title": "先别光聊方案，直接“做个可交互原型”",
    "scenario": "讨论新功能纠结多个方向、光看文字想不出手感时",
    "category": "agent-workflow",
    "source": "following",
    "sourceDetail": "关注人近30天",
    "author": "@raft_hq",
    "date": "2026-12-03",
    "url": "https://x.com/raft_hq/status/2128395734240371028",
    "isOneLiner": true,
    "originalLang": "en",
    "promptEn": "Build an interactive design prototype as an Artifact so I can click through the options right away.",
    "promptZh": "先别写长篇说明，直接做一个可交互的设计原型（Artifact），让我能立刻点着体验不同方案。",
    "why": "用可点击的原型代替纸上谈兵，看一眼、点两下就立刻知道要什么。",
    "tags": [
      "一句话",
      "原型",
      "Artifact",
      "决策"
    ]
  },
  {
    "id": "fl-orange-zhihu-video",
    "title": "一句话把热门问答做成竖屏线条动画视频",
    "scenario": "用代码驱动模型（如 Astra / Remotion）快速出极简科普/观点短视频时",
    "category": "creative-explain",
    "source": "following",
    "sourceDetail": "关注人近30天 · 257 赞",
    "author": "@oran_ge",
    "date": "2026-12-15",
    "url": "https://x.com/oran_ge/status/2132775391508959742",
    "isOneLiner": false,
    "originalLang": "zh",
    "promptZh": "【输入一个热门问题】回答问题，然后把这段对话原封不动地做成一个竖屏视频。以我的提问开场，白底聊天气泡逐条出现，搭配简单的黑色线条小人动画。用自然的一问一答配音，配上轻柔的钢琴背景音乐。整体简洁克制，不要过度设计。",
    "promptEn": "",
    "why": "把版式、视觉元素、配音角色、克制美学压缩进一段话，代码直接渲染不翻车且时长不受限。",
    "tags": [
      "短视频",
      "代码视频",
      "极简",
      "多模态"
    ]
  },
  {
    "id": "l30-eric-sdlc",
    "title": "Cursor 风格“商业厨房”SDLC 重塑提示词",
    "scenario": "想系统升级整个代码库，让编程 Agent 能无人值守稳定交付时",
    "category": "agent-workflow",
    "source": "last30days",
    "sourceDetail": "last30days · X 4,611 赞",
    "author": "@ericzakariasson",
    "date": "2026-12-14",
    "url": "https://x.com/ericzakariasson/status/2132605256504955043",
    "isOneLiner": false,
    "originalLang": "en",
    "promptEn": "You are helping reinvent this repository's software development lifecycle (SDLC) so coding agents can reliably ship high-quality software at scale without requiring a human to babysit every attempt. Treat this repository like a commercial kitchen where engineering judgment is embedded in the environment itself. The codebase is the memory future agents inherit, verification tools are their hands and eyes, and mechanical constraints beat repeated review comments.\nPush recurring guidance UP the inverted pyramid: 1) Architecture & APIs → 2) Types, linters & CI gates → 3) AGENTS.md/skills → 4) Human review comments. Audit: (a) anti-patterns & eslint/ts-ignore suppressions that spread, (b) where agents are 'brains in a jar' lacking runtime self-verification, (c) selective property-test / formal-verification targets, (d) stale agent rules to ablate, and (e) a minimal high-trust feedback loop. Specify exact proof artifacts before editing any code.",
    "promptZh": "你正在帮助重塑这个仓库的软件开发生命周期（SDLC），让编程 Agent 能够可靠地大规模交付高质量软件，而无需人类每次在旁边盯着。把这个仓库当作商业厨房，把工程判断嵌入环境本身：代码库是未来 Agent 继承的记忆，验证工具是它们的手和眼，机械约束胜过反复人工审查。\n按“约束倒金字塔”把反复出现的指导尽量往上推：1) 架构与 API → 2) 类型、Linter 与 CI 门禁 → 3) AGENTS.md/Skills → 4) 人工评论。审计并输出优先切片：① 会扩散的反模式和类型忽略注释；② Agent 目前处于“缸中之脑”无法运行验证的地方；③ 适合属性测试/形式化验证的状态密集模块；④ 过时可消融的 Agent 规则；⑤ 最小高信任闭环。修改代码前必须先指定确切的可验收证据。",
    "why": "近 30 天全网最火的工程化元提示词，把“调教提示词”升维成“改造代码环境给 Agent 装手和眼”。",
    "tags": [
      "SDLC",
      "商业厨房",
      "闭环验证",
      "约束倒金字塔"
    ]
  },
  {
    "id": "l30-reddit-80words",
    "title": "80 字硬上限：破解“粉红大象效应”的最快去 AI 味法",
    "scenario": "列了一堆禁用词，结果 AI 写的文章还是充满官话套话时",
    "category": "thinking-writing",
    "source": "last30days",
    "sourceDetail": "last30days · r/PromptEngineering",
    "author": "r/PromptEngineering",
    "date": "2026-12-09",
    "url": "https://www.reddit.com/r/PromptEngineering/comments/1ygll3w/why_adding_a_strict_80word_ceiling_to_your/",
    "isOneLiner": true,
    "originalLang": "en",
    "promptEn": "Strict 80-word ceiling. Every word must carry concrete information.",
    "promptZh": "严格控制在 80 字以内，每个词都必须承载具体信息。",
    "why": "列 20 条“不要说 X”会让注意力头反复聚焦在禁用词上（粉红大象效应）；卡死字数上限会逼模型自动删光废话开场白。",
    "tags": [
      "一句话",
      "去 AI 味",
      "写作",
      "字数上限"
    ]
  },
  {
    "id": "l30-reddit-sentence-rhythm",
    "title": "一句话打乱句长节奏，瞬间去掉机器腔",
    "scenario": "文案读起来工整得像机器写的、缺乏真人呼吸感时",
    "category": "thinking-writing",
    "source": "last30days",
    "sourceDetail": "last30days · r/PromptEngineering",
    "author": "r/PromptEngineering",
    "date": "2026-12-16",
    "url": "https://www.reddit.com/r/PromptEngineering/comments/1ym6uwu/i_tried_banning_12_words_from_every_prompt_for_a/",
    "isOneLiner": true,
    "originalLang": "en",
    "promptEn": "Use plain words instead of corporate buzzwords. Vary sentence length. Some sentences should be under 6 words.",
    "promptZh": "用平实大白话替代营销黑话。刻意变化句长，其中一些句子必须短于 6 个字。",
    "why": "Reddit 评论区共识：单靠禁词模型只会换同义词，但强迫“句长错落 + 极短句”会立刻打破均匀的 AI 腔节奏。",
    "tags": [
      "一句话",
      "写作",
      "去 AI 味",
      "节奏"
    ]
  },
  {
    "id": "l30-reddit-quote-weakest",
    "title": "改稿前先逼它“引用自己最差的那句话”",
    "scenario": "让 AI 自己给草稿打分，它每次都给 4/5 敷衍了事时",
    "category": "thinking-writing",
    "source": "last30days",
    "sourceDetail": "last30days · r/PromptEngineering",
    "author": "r/PromptEngineering",
    "date": "2026-12-14",
    "url": "https://www.reddit.com/r/PromptEngineering/comments/1ykjugu/a_prompting_technique_i_find_useful_make_ai_score/",
    "isOneLiner": true,
    "originalLang": "en",
    "promptEn": "Check your draft against each criterion using strict Pass/Fail (no 1-5 scores). For every item, quote the single weakest sentence verbatim before revising.",
    "promptZh": "按每条标准用严格的“通过 / 不通过”（Pass/Fail，不要用 1–5 分制）自查你的草稿。修改之前，每一项都必须逐字引用原文中最弱的那一句话。",
    "why": "1–5 分极易漂移注水，而“Pass/Fail + 逐字拎出最差句子”能把自检落到精准修改点上。",
    "tags": [
      "一句话",
      "自检",
      "改稿",
      "Pass/Fail"
    ]
  },
  {
    "id": "l30-reddit-bad-example-pair",
    "title": "反例 + 替换动作成对写（胜过 5 条抽象禁令）",
    "scenario": "说了“别太客套”，结果 AI 换了另一种客套话时",
    "category": "thinking-writing",
    "source": "last30days",
    "sourceDetail": "last30days · r/PromptEngineering",
    "author": "r/PromptEngineering",
    "date": "2026-12-16",
    "url": "https://www.reddit.com/r/PromptEngineering/comments/1ym9kws/one_small_prompting_change_that_improved_my/",
    "isOneLiner": true,
    "originalLang": "en",
    "promptEn": "Don't start with \"I hope this email finds you well\" — instead, lead with the decision in the first sentence.",
    "promptZh": "不要用“希望这封邮件一切安好”这类寒暄开头——改为第一句话直接给出结论或决定。",
    "why": "只写“不要做 A”会留下真空让模型用另一种套话 B 填补；必须在同一行给出“不要 A → 改用具体动作 C”。",
    "tags": [
      "一句话",
      "反例对比",
      "写作",
      "精准约束"
    ]
  },
  {
    "id": "l30-reddit-ask-first",
    "title": "极简 3 行万能结构（威力全在最后一句）",
    "scenario": "不想写冗长模板，但又怕 AI 自己瞎脑补需求时",
    "category": "agent-workflow",
    "source": "last30days",
    "sourceDetail": "last30days · r/PromptEngineering",
    "author": "r/PromptEngineering",
    "date": "2026-11-26",
    "url": "https://www.reddit.com/r/PromptEngineering/comments/1y5udke/beginners_overcomplicate_prompts_this_3line/",
    "isOneLiner": true,
    "originalLang": "en",
    "promptEn": "1. Role: [who to act as]\n2. Goal + Context: [what I need]\n3. Ask me questions first if anything is unclear.",
    "promptZh": "1. 角色：[希望你扮演谁]\n2. 目标与背景：[我需要什么]\n3. 如果有任何不清楚的地方，先向我提问再动手。",
    "why": "第三句直接关闭模型的“默认猜测补全”习惯，几乎适用于所有通用任务。",
    "tags": [
      "一句话",
      "万能结构",
      "先提问",
      "防瞎猜"
    ]
  },
  {
    "id": "l30-reddit-edit-inplace",
    "title": "偏航纠偏铁律：原地修改原提示词，绝不连发纠错",
    "scenario": "对话已经走偏，连发三条“不对不要这样”反而越改越乱时",
    "category": "agent-workflow",
    "source": "last30days",
    "sourceDetail": "last30days · r/ChatGPTPromptGenius",
    "author": "r/ChatGPTPromptGenius",
    "date": "2026-12-11",
    "url": "https://www.reddit.com/r/ChatGPTPromptGenius/comments/1yihyak/5_ai_facts_most_people_miss_until_their_outputs/",
    "isOneLiner": true,
    "originalLang": "en",
    "promptEn": "[Workflow Rule] Never pile 'no, don't do X' corrections on a derailed thread. Edit the original prompt in place (or open a fresh chat with the updated brief) and regenerate.",
    "promptZh": "【交互铁律】对话一旦跑偏，不要在后面连发“不对，别做 X”去跟模型争论——那些失败的回复留在上下文里反而成了坏样本。直接原地编辑最初那条提示词（或新开会话）重新生成。",
    "why": "避免上下文污染（Context Pollution），一次重置比五轮补救更准更省 Token。",
    "tags": [
      "工作流",
      "上下文污染",
      "纠偏"
    ]
  },
  {
    "id": "l30-reddit-gemini-claude-handoff",
    "title": "双模型交接防“私货”指令",
    "scenario": "先用调研模型整理需求和资料，再喂给写码模型执行时",
    "category": "agent-workflow",
    "source": "last30days",
    "sourceDetail": "last30days · r/ClaudeAI",
    "author": "r/ClaudeAI",
    "date": "2026-11-26",
    "url": "https://www.reddit.com/r/ClaudeAI/comments/1y6aabl/anyone_else_use_gemini_to_write_prompts_and/",
    "isOneLiner": true,
    "originalLang": "en",
    "promptEn": "For this handoff prompt, strictly separate what I explicitly requested from your own suggestions, and include the exact source excerpts the coding agent needs.",
    "promptZh": "在整理这份交接提示词时，严格区分“我明确提出的要求”和“你自己的延伸建议”，并附上编程 Agent 所需的精确原始摘录。",
    "why": "防止润色模型把你的随口试探包装成硬需求，导致写码模型过度实现。",
    "tags": [
      "一句话",
      "多模型协作",
      "交接",
      "防跑偏"
    ]
  },
  {
    "id": "l30-reddit-insufficient-evidence",
    "title": "防脑补打分的“证据不足”安全阀",
    "scenario": "让 AI 根据笔记、访谈或文档做评估与打分时",
    "category": "thinking-writing",
    "source": "last30days",
    "sourceDetail": "last30days · r/ChatGPTPromptGenius",
    "author": "r/ChatGPTPromptGenius",
    "date": "2026-12-03",
    "url": "https://www.reddit.com/r/ChatGPTPromptGenius/comments/1yc01oe/5_hr_prompts_i_reuse_every_week_copypaste_fill_in/",
    "isOneLiner": true,
    "originalLang": "en",
    "promptEn": "If the notes don't give evidence for a criterion, mark it \"insufficient evidence\" rather than assigning a score. Cite the exact source line for every verified claim.",
    "promptZh": "如果原始材料里没有某项标准的依据，直接标为“证据不足”，绝不要强行打分或脑补；每条标为已确认的结论必须附上原文出处。",
    "why": "强迫模型诚实说“不知道”，大幅减少文档分析和面试评估中的幻觉。",
    "tags": [
      "一句话",
      "防幻觉",
      "溯源",
      "评估"
    ]
  },
  {
    "id": "l30-reddit-failed-log",
    "title": "Cursor 社区避坑：维护“试过但失败的方法”交接文档",
    "scenario": "换了新会话后，Agent 又把你刚试过报错的方案推荐了一遍时",
    "category": "memory-skills",
    "source": "last30days",
    "sourceDetail": "last30days · r/cursor",
    "author": "r/cursor",
    "date": "2026-12-14",
    "url": "https://www.reddit.com/r/cursor/comments/1yknxzu/how_do_you_deal_with_the_challenges_of_working/",
    "isOneLiner": true,
    "originalLang": "en",
    "promptEn": "At the end of every task, append a brief entry to our handover doc listing what we tried that did NOT work and why. If a fix doesn't converge after 2 rounds, stop and revert.",
    "promptZh": "每次任务结束时，在交接文档里简短追加“我们试过哪些方法但行不通，以及为什么”。另外，如果一个 Bug 修了两轮还没收敛，立刻停止并回滚拆小。",
    "why": "同时解决“失忆重复踩坑”和“死磕越改越烂”两大编程 Agent 顽疾。",
    "tags": [
      "交接文档",
      "排障",
      "Timebox",
      "Cursor"
    ]
  },
  {
    "id": "l30-edgefill-keep-anchor",
    "title": "Anthropic 官方改写示范：先钉死“保留什么”",
    "scenario": "想精修邮件或文案，但怕 AI 把你唯一满意的那句改没了时",
    "category": "thinking-writing",
    "source": "last30days",
    "sourceDetail": "last30days · X 195 赞",
    "author": "@EdgeFillAI (Anthropic Academy)",
    "date": "2026-12-16",
    "url": "https://x.com/EdgeFillAI/status/2133270384480862623",
    "isOneLiner": true,
    "originalLang": "en",
    "promptEn": "Cut this email in half. Keep my first line and the deadline.",
    "promptZh": "把这封邮件字数砍掉一半，但原封不动保留我的第一句话和截止日期。",
    "why": "别说模糊的“帮我改好一点”，明确给“删减目标 + 不可动锚点”才不会误伤精华。",
    "tags": [
      "一句话",
      "改稿",
      "锚点保留",
      "Anthropic"
    ]
  },
  {
    "id": "l30-alex-finished-thing",
    "title": "一句话阻止 AI 给你上长篇大论的“建议课”",
    "scenario": "你想直接拿到成品，AI 却给你列了十条方法论建议时",
    "category": "agent-workflow",
    "source": "last30days",
    "sourceDetail": "last30days · X",
    "author": "@alex_prompter",
    "date": "2026-12-18",
    "url": "https://x.com/alex_prompter/status/2133913936521281778",
    "isOneLiner": true,
    "originalLang": "en",
    "promptEn": "I want the finished thing, not advice about it.",
    "promptZh": "我要的是直接可用的成品，不是关于怎么做的建议。",
    "why": "一句极其干脆的交付契约，立刻掐断模型的“导师说教模式”。",
    "tags": [
      "一句话",
      "直接交付",
      "防废话"
    ]
  },
  {
    "id": "l30-suraj-effects",
    "title": "6 个点名即送的高级网页特效关键词",
    "scenario": "想让落地页做出令人过目不忘的微交互特效时",
    "category": "creative-explain",
    "source": "last30days",
    "sourceDetail": "last30days · X",
    "author": "@suraj_sharma14",
    "date": "2026-12-13",
    "url": "https://x.com/suraj_sharma14/status/2131939666261836277",
    "isOneLiner": true,
    "originalLang": "en",
    "promptEn": "Add one of these signature effects: glass shatter (click breaks page to reveal next), silk page (cursor pulls page like fabric), flashlight mode (pitch black with cursor spotlight), pour scroll (scroll fills page like water waves), pond ripple (cursor ripples page), or photo trail (cursor leaves image trail).",
    "promptZh": "给页面加入以下点名特效之一：glass shatter（点击碎玻璃揭示下一页）、silk page（鼠标如拖拽丝绸拉动页面）、flashlight mode（暗黑界面鼠标手电筒聚光）、pour scroll（滚动如水流注满）、pond ripple（鼠标水波纹）、photo trail（光标照片残影轨迹）。",
    "why": "AI 从不会主动加这些惊艳效果，但只要准确说出名字，现代前端模型就能直接用代码实现。",
    "tags": [
      "网页特效",
      "微交互",
      "关键词",
      "前端"
    ]
  },
  {
    "id": "l30-web-fresheyes-procon",
    "title": "编程 Agent 双触发词：Fresh eyes & Pro/Con",
    "scenario": "提交前想独立盲审代码，或模型把技术选型甩锅回给你时",
    "category": "agent-workflow",
    "source": "last30days",
    "sourceDetail": "last30days · Web 社区补充",
    "author": "Adventures in Claude / CLAUDE.md Guides",
    "date": "2026-12-15",
    "url": "https://adventuresinclaude.ai/",
    "isOneLiner": true,
    "originalLang": "en",
    "promptEn": "• Review with fresh eyes (spawn a clean-context reviewer with zero prior bias before commit).\n• Don't punt the decision to me — list the Pro/Con trade-offs, pick the best option, and implement it.\n• [CLAUDE.md] If you are missing data, context, or requirements from me, stop and ask before you code or finish.",
    "promptZh": "• 用“全新视角（Fresh eyes）”审查：提交前拉起一个无历史上下文偏见的独立子代理重审改动。\n• 别把选择权甩回给我：列出各方案的优缺点（Pro/Con）权衡，自主选出最优解并直接实现。\n• 【写入 CLAUDE.md】如果你缺少必要的数据、上下文或需求，先停下来问我，不要盲目写代码或直接交差。",
    "why": "三个极短的 Agent 行为开关：强制独立复核、强制自主拍板、缺信息强制停下提问。",
    "tags": [
      "一句话",
      "Fresh eyes",
      "CLAUDE.md",
      "子代理"
    ]
  },
  {
    "id": "2127183911050690606",
    "title": "Prompt 作弊码：在指令里加上“empirical(ly)”",
    "titleEn": "Prompt Cheat Code: Sprinkle in \"empirical(ly)\"",
    "scenario": "防止 Agent 空口瞎猜、胡乱下结论或写“我猜应该修好了”的回复。",
    "scenarioEn": "Use whenever an agent tends to guess causes or claim fixes without running real checks.",
    "category": "verify-debug",
    "source": "poteto",
    "inPotetoHandbook": true,
    "author": "@poteto",
    "date": "2026-11-29",
    "url": "https://x.com/poteto/status/2127183911050690606",
    "isOneLiner": true,
    "originalLang": "en",
    "promptZh": "保持实证。不要猜测或假设——通过实际运行代码、采集测量数据或日志并展示真实输出，用实证证明每一项结论。",
    "promptEn": "Be empirical. Do not guess or assume—prove every claim empirically by running the code, capturing measurements/logs, and showing the observed output.",
    "summaryZh": "在提示词中顺手加入“be empirical”或“prove empirically”，能显著抑制模型拍脑袋编造推理，逼着它去跑基准、看日志、抓 Profile 或复现现象，用真实运行数据说话。",
    "summaryEn": "Adding 'be empirical' or 'prove empirically' to prompts acts as a cheat code that stops agents from guessing and forces them to run measurements, traces, or reproductions.",
    "blocks": [
      {
        "labelZh": "实证约束后缀（可追加到任意 Prompt 末尾）",
        "labelEn": "Empirical Verification Suffix",
        "type": "prompt",
        "contentEn": "Be empirical. Do not guess or assume—prove every claim empirically by running the code, capturing measurements/logs, and showing the observed output.",
        "contentZh": "保持实证。不要猜测或假设——通过实际运行代码、采集测量数据或日志并展示真实输出，用实证证明每一项结论。"
      }
    ],
    "images": [],
    "externalLinks": [],
    "originalTextEn": "it’s kind of a cheat code to sprinkle in “empirical(ly)” into your prompts\n\n• be empirical\n• prove empirically",
    "translatedTextZh": "在你的 Prompt 里点缀一些 “empirical(ly)（实证地/用实验数据）” 简直像作弊码一样好用：\n\n• 要实证（be empirical）\n• 用实证证明它（prove empirically）",
    "tags": [
      "Prompting",
      "Verification",
      "Empirical"
    ]
  },
  {
    "id": "2128224903812006072",
    "title": "你只能要求出你能想象到的东西：12 个高阶工程词汇 + /reframe",
    "titleEn": "Learn New Words: You Can Only Ask For What You Can Imagine (+ /reframe)",
    "scenario": "知道自己想要更细腻的手感、交互或系统严谨性，却不知道专业术语怎么向 AI 描述时。",
    "scenarioEn": "Use when you know the feel or rigor you want from an agent, or want to translate vague ideas into precise technical terminology.",
    "category": "thinking-writing",
    "source": "poteto",
    "inPotetoHandbook": true,
    "author": "@poteto",
    "date": "2026-12-02",
    "url": "https://x.com/poteto/status/2128224903812006072",
    "isOneLiner": false,
    "originalLang": "en",
    "promptZh": "• coyote time（土狼时间）\n• hitstop（打击顿帧）\n• impact frame（冲击帧）\n• perceived latency（感知延迟）\n• optimistic UI（乐观 UI）\n• graceful degradation（优雅降级）\n• progressive disclosure（渐进式披露）\n• information scent（信息气味）\n• liveness（活性）\n• deadlock freedom（无死锁性）\n• linearizability（线性一致性）\n• vacuously true（空真/假阳性通过）",
    "promptEn": "• coyote time\n• hitstop\n• impact frame\n• perceived latency\n• optimistic UI\n• graceful degradation\n• progressive disclosure\n• information scent\n• liveness\n• deadlock freedom\n• linearizability\n• vacuously true",
    "summaryZh": "给出 12 个横跨游戏手感、前端体验、信息架构与分布式系统/形式化验证的高精确词汇（coyote time、hitstop、perceived latency、optimistic UI、information scent、linearizability 等），并配套 pstack 的 `/reframe` 技能把模糊意图转译为精准工程术语。",
    "summaryEn": "Lists 12 high-leverage technical terms across game feel, UX, and formal systems—you can only prompt what you can name—and pairs them with pstack's `/reframe` skill to translate fuzzy intent into crisp terminology.",
    "blocks": [
      {
        "labelZh": "12 个高杠杆工程词汇速查清单",
        "labelEn": "12 High-Leverage Engineering Terms",
        "type": "checklist",
        "contentEn": "• coyote time\n• hitstop\n• impact frame\n• perceived latency\n• optimistic UI\n• graceful degradation\n• progressive disclosure\n• information scent\n• liveness\n• deadlock freedom\n• linearizability\n• vacuously true",
        "contentZh": "• coyote time（土狼时间）\n• hitstop（打击顿帧）\n• impact frame（冲击帧）\n• perceived latency（感知延迟）\n• optimistic UI（乐观 UI）\n• graceful degradation（优雅降级）\n• progressive disclosure（渐进式披露）\n• information scent（信息气味）\n• liveness（活性）\n• deadlock freedom（无死锁性）\n• linearizability（线性一致性）\n• vacuously true（空真/假阳性通过）"
      },
      {
        "labelZh": "模糊需求转专业术语 Prompt（/reframe 思路）",
        "labelEn": "Reframe Fuzzy Intent into Precise Terminology",
        "type": "prompt",
        "contentEn": "/reframe Here is roughly what I want, though I'm struggling to name it precisely: <describe feel/behavior>. Map this to established domain terms (UI/UX, game feel, systems, or formal properties), explain the tradeoffs, and rewrite my prompt using exact terminology.",
        "contentZh": "以下是我大致想要的效果，但我不知道专业怎么描述：<描述体验或行为>。请将其映射到成熟的领域专业术语（如 UI/UX、交互手感、分布式系统或形式化属性），解释取舍，并用精确术语帮我重写 Prompt。"
      }
    ],
    "images": [],
    "externalLinks": [
      {
        "label": "pstack /reframe SKILL.md (GitHub)",
        "url": "https://github.com/cursor/plugins/blob/main/pstack/skills/reframe/SKILL.md"
      }
    ],
    "originalTextEn": "learn new words. you can only ask for what you can imagine\n\n• coyote time\n• hitstop\n• impact frame\n• perceived latency\n• optimistic UI\n• graceful degradation\n• progressive disclosure\n• information scent\n• liveness\n• deadlock freedom\n• linearizability\n• vacuously true\n\n[Reply]\ntry pstack's /reframe to help you learn and use these words!\n(also from earlier post: try the new /reframe skill in pstack - for when you know what you want but are struggling to communicate it. works great with /sharpen!)",
    "translatedTextZh": "去学新词汇吧。你只能向模型要求出你能想象到的东西：\n\n• coyote time（土狼时间：角色离开平台边缘后仍短暂允许起跳的宽容窗口）\n• hitstop（顿帧：命中瞬间短暂定格以强化打击感）\n• impact frame（冲击帧：强动作瞬间的反色/高对比特写帧）\n• perceived latency（感知延迟：用户主观感受到的等待时间）\n• optimistic UI（乐观 UI：不等服务端返回先更新界面）\n• graceful degradation（优雅降级）\n• progressive disclosure（渐进式披露）\n• information scent（信息气味：界面线索对用户寻路的指引强度）\n• liveness（活性：好事情最终一定会发生，系统不会卡死）\n• deadlock freedom（无死锁性）\n• linearizability（线性一致性）\n• vacuously true（空真：前置条件永不成立导致断言表面通过的假阳性）\n\n[自回补充]\n试试 pstack 的 /reframe 来帮你学习和运用这些词！（当你心里知道想要什么却很难表达清楚时，配合 /sharpen 效果极佳！）",
    "tags": [
      "Vocabulary",
      "UI Polish",
      "Distributed Systems",
      "pstack",
      "/reframe"
    ]
  },
  {
    "id": "2097732320606507506-prompts",
    "title": "间接提问与“用你自己的话复述”：管理比你更聪明的 Agent",
    "titleEn": "Indirect Prompting & \"In Your Own Words\": Supervising Someone Smarter Than You",
    "scenario": "接手复杂 Bug 讨论串、对齐理解偏差，或需要快速建立陌生子系统心智模型时。",
    "scenarioEn": "Use when handing an agent a noisy Slack/issue thread, onboarding onto unfamiliar code, or syncing context from past sessions.",
    "category": "agent-workflow",
    "source": "poteto",
    "inPotetoHandbook": true,
    "author": "@poteto",
    "date": "2026-09-09",
    "url": "https://x.com/poteto/status/2097732320606507506",
    "isOneLiner": false,
    "originalLang": "en",
    "promptZh": "阅读这段讨论/Issue，先不要修改任何代码。请用你自己的话、用简洁直白的语言复述你认为的根本问题是什么、有哪些代码或日志证据支持，以及还有哪些假设需要验证。",
    "promptEn": "/poteto-mode read this thread/issue. Do NOT edit code yet. Restate in your own words and in plain English what you think the underlying issue is, what evidence supports it, and what assumptions need checking.",
    "summaryZh": "在改动任何代码前，用间接 Prompt 让 Agent 先用大白话复述问题本质，既能压缩噪音、第一时间揪出理解偏差，又避免人类先入为主的错误假设带偏模型；再搭配 `/how`（查运行时机制）、`/why`（查 Git/PR/Issue 历史意图）、`/teach`（权衡讲解）与 `/recall`（召回历史对话）。",
    "summaryEn": "Before coding, ask the agent to restate noisy threads in its own plain English to catch misunderstandings early without biasing it with your guesses; combine `/how`, `/why`, `/teach`, and `/recall` to rebuild mental models.",
    "blocks": [
      {
        "labelZh": "让 Agent 用自己的话复述问题 Prompt",
        "labelEn": "Restate Problem in Own Words Prompt",
        "type": "prompt",
        "contentEn": "/poteto-mode read this thread/issue. Do NOT edit code yet. Restate in your own words and in plain English what you think the underlying issue is, what evidence supports it, and what assumptions need checking.",
        "contentZh": "阅读这段讨论/Issue，先不要修改任何代码。请用你自己的话、用简洁直白的语言复述你认为的根本问题是什么、有哪些代码或日志证据支持，以及还有哪些假设需要验证。"
      },
      {
        "labelZh": "方案取舍反问 Prompt（/teach 思路）",
        "labelEn": "Explain Tradeoffs Prompt (/teach)",
        "type": "prompt",
        "contentEn": "/teach me why you implemented it this way and not <alternative approach>. what were the tradeoffs you made and why? Back it up by citing the actual code paths you read.",
        "contentZh": "向我讲解为什么你选择这样实现而不是 <备选方案>？你做了哪些权衡、依据是什么？请引用你实际读过的代码路径来支撑说明。"
      },
      {
        "labelZh": "跨会话上下文召回 + 调研组合 Prompt",
        "labelEn": "Recall + How/Why Compound Prompt",
        "type": "prompt",
        "contentEn": "/recall the work i did recently on <subsystem> and then read this bug report. use /how and /why to understand how our current implementation works and why it was built that way.",
        "contentZh": "回顾我最近在 <子系统> 上的工作记录，然后阅读这份 Bug 报告。分别从运行时机制（how）和历史设计意图（why：git log/PR/文档）梳理当前实现是如何运作的。"
      }
    ],
    "images": [],
    "externalLinks": [
      {
        "label": "The Complete Guide to pstack Pt. 2",
        "url": "https://x.com/poteto/status/2097732320606507506"
      },
      {
        "label": "/teach Skill (GitHub)",
        "url": "https://github.com/cursor/plugins/blob/main/pstack/skills/teach/SKILL.md"
      },
      {
        "label": "/how Skill (GitHub)",
        "url": "https://github.com/cursor/plugins/blob/main/pstack/skills/how/SKILL.md"
      },
      {
        "label": "/why Skill (GitHub)",
        "url": "https://github.com/cursor/plugins/blob/main/pstack/skills/why/SKILL.md"
      },
      {
        "label": "/recall Skill (GitHub)",
        "url": "https://github.com/cursor/plugins/blob/main/pstack/skills/recall/SKILL.md"
      }
    ],
    "originalTextEn": "One technique I like to use is the indirect prompt. Instead of telling the agent exactly what I want, I try to draw it out of the agent instead - in its own words.\n\nFor example, when someone reports an issue in Slack, I will often ask the agent to read the thread and restate the problem in its own words before doing anything else.\n\n/poteto-mode read this slack thread. restate in your own words and in plain english what you think the underlying issue is\n\nThis accomplishes three things:\n1. It forces the agent to compress a noisy conversation into a structured problem statement.\n2. It lets me catch misunderstandings immediately before it starts writing any code.\n3. I haven't potentially led it down the wrong path by stating my own assumptions and hypotheses.\n\n/how traces runtime mechanics... /why investigates motivation and intent across Git history, PR comments, tickets, design docs, Slack, monitoring...\n/teach me why you implemented it this way and not <other way>. what were the tradeoffs you made and why?\n/recall the work i did yesterday on virtualization and then read this bug report on slack",
    "translatedTextZh": "我常用的一种技巧是“间接提示（indirect prompt）”。与其直接命令 Agent 具体怎么做，不如引导它用自己的话把问题讲出来。\n\n比如 Slack 上有人报了个问题，在动手改代码前，我会先让 Agent 读完讨论串并用它自己的话复述：\n`/poteto-mode 读一下这个 Slack 讨论串，用你自己的话、用通俗英语复述你认为的根本问题是什么。`\n\n这能同时做到三件事：\n1. 强迫 Agent 把嘈杂的聊天记录压缩成结构化的问题陈述；\n2. 在它写任何代码之前，让我立刻发现它是否抓错了重点；\n3. 避免我提前抛出自己（可能是错的）猜测和假设，把 Agent 带偏。\n\n配合三个认知技能：\n• `/how` 追踪运行时机制（复杂模块会派发并行探索子 Agent）；\n• `/why` 并行检索 Git 历史、PR 评审意见、工单、设计文档、Slack、监控日志来还原设计初衷；\n• `/teach` 让它解释方案取舍；`/recall` 从过往对话记录中找回上下文。",
    "tags": [
      "Indirect Prompting",
      "/teach",
      "/how",
      "/why",
      "/recall",
      "Context"
    ]
  },
  {
    "id": "2111133080526495985-prompts",
    "title": "重架构与“仓库除草”核弹级 Power Prompts（含 pstack NSWF 提示词）",
    "titleEn": "Agent-Friendly Re-architecture & Codebase Gardening Power Prompts",
    "scenario": "想对一个重复踩坑的老仓库做系统性改造，让 Agent 默认写对代码。",
    "scenarioEn": "Use when launching a dedicated refactoring project to eliminate recurring agent and human mistakes across a repository.",
    "category": "refactor-perf",
    "source": "poteto",
    "inPotetoHandbook": true,
    "author": "@poteto",
    "date": "2026-10-16",
    "url": "https://x.com/poteto/status/2111133080526495985",
    "isOneLiner": false,
    "originalLang": "en",
    "promptZh": "1. 检索我在 Slack/聊天和 Code Review 中针对 PR、代码和架构给出过的反馈记录；\n2. 回顾过往对话记录，学习我平时是如何纠正和引导 Agent 的；\n3. 分析历史提交记录，找出 Agent 最常掉进去的坑，提出一套让核心代码库对 Agent 更友好的重构方案。遇到不确定的开放问题直接用写原型的方式自己验证答案，别动辄问我，方案需有真实数据支撑；\n4. 动工前先锐化需求并用你自己的话复述确认这套 Prompt。",
    "promptEn": "1. look through my slack/chat messages and code review comments where i've given feedback on PRs, code, architecture\n2. use /recall on my past transcripts to learn how i steer agents\n3. /poteto-mode use /correct and /architect on past commits to find the most common pitfalls agents fall into, then propose a plan to rearchitect the code i own so it's more agent friendly. answer open questions with prototyping rather than defer to me, and back the plan with real data.\n4. before you begin, use /sharpen + /in-your-own-words and confirm this prompt with me",
    "summaryZh": "汇总 `@poteto` 本人提供的两段重磅“环境改造”Prompt（分别来自信任金字塔帖与 `/correct` 帖），以及她转推认证的社区爆款 `pstack NSWF` 提示词：先翻 Git 日志/评审历史找反复犯错点，再依次用架构 -> 类型 -> 报错即指明修法的 Lint -> 形式化模型与真实 E2E 把错误彻底封死。",
    "summaryEn": "Combines @poteto's two flagship re-architecture prompts with Ray Fernando's pstack NSWF prompt she endorsed: mine git logs and review feedback for recurring mistakes, then eliminate them via architecture, types, actionable lints, and formal/E2E checks.",
    "blocks": [
      {
        "labelZh": "仓库历史踩坑挖掘 + Agent 友好重架构 Prompt（原版）",
        "labelEn": "Poteto Agent-Friendly Re-architecture Prompt",
        "type": "prompt",
        "contentEn": "1. look through my slack/chat messages and code review comments where i've given feedback on PRs, code, architecture\n2. use /recall on my past transcripts to learn how i steer agents\n3. /poteto-mode use /correct and /architect on past commits to find the most common pitfalls agents fall into, then propose a plan to rearchitect the code i own so it's more agent friendly. answer open questions with prototyping rather than defer to me, and back the plan with real data.\n4. before you begin, use /sharpen + /in-your-own-words and confirm this prompt with me",
        "contentZh": "1. 检索我在 Slack/聊天和 Code Review 中针对 PR、代码和架构给出过的反馈记录；\n2. 回顾过往对话记录，学习我平时是如何纠正和引导 Agent 的；\n3. 分析历史提交记录，找出 Agent 最常掉进去的坑，提出一套让核心代码库对 Agent 更友好的重构方案。遇到不确定的开放问题直接用写原型的方式自己验证答案，别动辄问我，方案需有真实数据支撑；\n4. 动工前先锐化需求并用你自己的话复述确认这套 Prompt。"
      },
      {
        "labelZh": "pstack “NSWF” 仓库彻底重构 Prompt（@poteto 转发推荐）",
        "labelEn": "pstack NSWF Repo Gardening Prompt (Endorsed by @poteto)",
        "type": "prompt",
        "contentEn": "Use /poteto-mode on this repo. First, find the mistakes agents and humans keep repeating here: read the git log, past bug fixes and review comments. Then make each one impossible instead of documenting it. Try architecture first, then types, then a lint whose error names the fix, then a test. Delete comments that restate code, and encode the constraint behind any comment that matters (/no-comments). Where concurrency, retries or state machines cause real bugs, write a formal model that replays a past bug and fails on it (/create-formal-verification-skill), and run it in CI. Replace unit tests that pin implementation with those models plus real DB and e2e tests, but keep every test that guards security or legal behavior. Ship one verifiable PR per step, and prove each check catches a real past mistake before you trust it.",
        "contentZh": "对本仓库执行深度治理：先阅读 git log、历史 Bug 修复与评审意见，找出人类和 Agent 反复重犯的错误。随后让每一类错误“在机制上不可能发生”，而不是写进文档叮嘱。优先级：架构约束 -> 类型系统 -> 报错信息直接告知修法的 Lint 规则 -> 测试。删掉复述代码的注释，把有价值的注释约束编码化。针对并发、重试或状态机导致的真实 Bug，编写能重放历史 Bug 并触发失败的形式化模型接入 CI。用状态模型、真实数据库和 E2E 测试替代死绑实现细节的单元测试（保留安全与合规测试）。每步发一个可验证的小 PR，且必须先证明新检查真的能拦截真实的历史错误。"
      }
    ],
    "images": [],
    "externalLinks": [
      {
        "label": "how do you trust your agents' work more?",
        "url": "https://x.com/poteto/status/2111133080526495985"
      },
      {
        "label": "Ray Fernando's NSWF Prompt (QT by @poteto)",
        "url": "https://x.com/RayFernando1337/status/2124222002076733869"
      }
    ],
    "originalTextEn": "[@poteto prompt 1 — from 'how do you trust your agents' work more?']\n1. look through my slack/chat messages and code review comments where i've given feedback on PRs, code, architecture\n2. use /recall on my past transcripts to learn how i steer agents\n3. /poteto-mode use /correct and /architect on past commits to find the most common pitfalls agents fall into, then propose a plan to rearchitect the code i own so it's more agent friendly. answer open questions with prototyping rather than defer to me, and back the plan with real data.\n4. before you begin, use /sharpen + /in-your-own-words and confirm this prompt with me\n\n[@poteto prompt 2 — from /correct post]\n/poteto-mode create a new Project agent to refactor and rearchitect my repo so that our architecture is more agent friendly. it should use both the /correct and /architect skill to look through past commits and find the most common pitfalls that agents fall into, whether its with code quality, performance, or bugs. if relevant you can also use the /recall skill to find past conversations for context. it should make a high level plan for me to review. it should also answer its own open questions by prototyping rather than defer to me. come back to me with a plan backed by real data. once i approve the plan, use either the stack or full autopilot playbook (ask me which i want) to execute\n\n[Endorsed QT by @poteto — Ray Fernando's pstack NSWF prompt]\nUse /poteto-mode on this repo. First, find the mistakes agents and humans keep repeating here: read the git log, past bug fixes and review comments. Then make each one impossible instead of documenting it. Try architecture first, then types, then a lint whose error names the fix, then a test. Delete comments that restate code, and encode the constraint behind any comment that matters (/no-comments). Where concurrency, retries or state machines cause real bugs, write a formal model that replays a past bug and fails on it (/create-formal-verification-skill), and run it in CI. Replace unit tests that pin implementation with those models plus real DB and e2e tests, but keep every test that guards security or legal behavior. Ship one verifiable PR per step, and prove each check catches a real past mistake before you trust it.",
    "translatedTextZh": "汇总了 `@poteto` 给出的两段“打造 Agent 友好仓库”主力 Prompt，以及她亲自转发点赞（称其为“给代码库除草的好日子”）的 `pstack NSWF` 提示词：\n• 第一步永远是“考古取证”：翻 Slack/评审记录、历史对话和 Git 提交记录，找出人类与 Agent 反复踩的坑；\n• 第二步是“消除问题而非写文档”：优先级依次为架构重构 -> 强类型 -> 错误信息里直接写明修法的 Lint 规则 -> 形式化模型与真实 E2E 测试；\n• 第三步要求先通过写原型回答未决问题、用真实数据支撑方案，先确认理解再动手。",
    "tags": [
      "pstack",
      "Refactoring",
      "Gardening",
      "NSWF",
      "Power Prompt"
    ]
  },
  {
    "id": "2123898792487576021",
    "title": "代码注释审计与 Lint 清理 Prompt（/no-comments + 注释四分法）",
    "titleEn": "Code Comment Audit & Lint Ratchet Prompts (/no-comments)",
    "scenario": "清理代码库中诱导 Agent 复制“临时补丁/借口”的废话注释与过期注释。",
    "scenarioEn": "Use to prune misleading or redundant code comments and convert valid constraints into lint rules or ADRs.",
    "category": "refactor-perf",
    "source": "poteto",
    "inPotetoHandbook": true,
    "author": "@poteto",
    "date": "2026-11-20",
    "url": "https://x.com/poteto/status/2123898792487576021",
    "isOneLiner": false,
    "originalLang": "en",
    "promptZh": "创建一个项目协调 Agent，并发派发子 Agent 检查仓库里所有无用注释：区分哪些是可以直接删除的废话注释，哪些是掩盖了临时 Hack 的注释、应该通过重构从根源消除，最后给我一份高层清理方案。",
    "promptEn": "create a project agent that uses /poteto-mode to spawn a /swarm to use /no-comments and identify useless code comments we can prune in my repo. come back with a high level plan of which of these workarounds would be best solved by refactoring and which we can straight up delete",
    "summaryZh": "提供 `@poteto` 的 `/no-comments` Swarm 清理 Prompt，以及她转推推荐的 Matt Pocock 注释四分类审计 Prompt（同义反复 / 掩盖 Hack 的借口 / 过期信息 / 决策记录），将真正有用的架构决策迁入 ADR 并用渐进式（Ratchet）Lint 规则封禁新增废话注释。",
    "summaryEn": "Includes @poteto's `/no-comments` swarm cleanup prompt and the comment-categorization prompt she endorsed (Tautology, Excuse, Stale, Decision Record), replacing excuses with refactoring/issues and enforcing a lint ratchet.",
    "blocks": [
      {
        "labelZh": "多 Agent 并发清理废话注释 Prompt（@poteto 原版）",
        "labelEn": "@poteto /no-comments Swarm Prompt",
        "type": "prompt",
        "contentEn": "create a project agent that uses /poteto-mode to spawn a /swarm to use /no-comments and identify useless code comments we can prune in my repo. come back with a high level plan of which of these workarounds would be best solved by refactoring and which we can straight up delete",
        "contentZh": "创建一个项目协调 Agent，并发派发子 Agent 检查仓库里所有无用注释：区分哪些是可以直接删除的废话注释，哪些是掩盖了临时 Hack 的注释、应该通过重构从根源消除，最后给我一份高层清理方案。"
      },
      {
        "labelZh": "注释四分法审计 + Lint 棘轮规则 Prompt（@poteto 推荐）",
        "labelEn": "4-Category Comment Audit & Lint Ratchet Prompt",
        "type": "prompt",
        "contentEn": "Take a look at every code comment in <my codebase | this section of the code>.\n\nCategorise each comment as:\n\n- Tautology: simply repeats what is already visible from the code\n- Excuse: many comments allow the agent to get away with a hacky implementation, which then gets propagated through the code\n- Stale: references code or implementation information that is no longer relevant\n- Decision Record: documents an important, non-obvious decision about the code\n\nFor each comment, take this action:\n\n- Tautology/Stale: delete the comment\n- Excuse: delete the comment and file an issue to fix the hacky implementation\n- Decision Record: move it into an ADR\n\nOnce this is done:\n\n- Create a lint rule banning comments for <my codebase | this section of the code>\n- Take a ratchet approach, assuming not all comments will be deleted this PR\n- Create a /delete-comment skill in this repository so we can repeat this process later\n- Estimate for me how many lines of code we'll shed by deleting all comments",
        "contentZh": "审阅 <整个代码库 | 指定模块> 中的每一条代码注释，按以下四类归档：\n- Tautology（同义反复）：只重复代码本身已表达的逻辑\n- Excuse（借口）：掩盖了肮脏实现或临时凑合，容易被 Agent 继续复制传播\n- Stale（过期）：引用了早已不存在的实现细节\n- Decision Record（决策记录）：解释了非显而易见的重要设计约束\n\n处理动作：\n- 同义反复/过期：直接删除\n- 借口：删除注释并提 Issue 修复该 Hack 实现\n- 决策记录：迁移到 ADR 文档中\n\n收尾：\n- 为该范围新增禁止注释的 Lint 规则（采用棘轮递增策略，允许分批清零）\n- 在仓库里沉淀一个复用的清理 Skill\n- 估算全部清零后能削减多少行代码"
      }
    ],
    "images": [],
    "externalLinks": [
      {
        "label": "@poteto: ban and delete most code comments",
        "url": "https://x.com/poteto/status/2110149626133438732"
      },
      {
        "label": "QT: Matt Pocock's Comment Prompt",
        "url": "https://x.com/mattpocockuk/status/2123798388227403983"
      }
    ],
    "originalTextEn": "[@poteto prompt]\ncreate a project agent that uses /poteto-mode to spawn a /swarm to use /no-comments and identify useless code comments we can prune in my repo. come back with a high level plan of which of these workarounds would be best solved by refactoring and which we can straight up delete\n\n[Endorsed QT by @poteto — Matt Pocock's comment audit prompt]\nTake a look at every code comment in <my codebase | this section of the code>.\n\nCategorise each comment as:\n- Tautology: simply repeats what is already visible from the code\n- Excuse: many comments allow the agent to get away with a hacky implementation, which then gets propagated through the code\n- Stale: references code or implementation information that is no longer relevant\n- Decision Record: documents an important, non-obvious decision about the code\n\nFor each comment, take this action:\n- Tautology/Stale: delete the comment\n- Excuse: delete the comment and file an issue to fix the hacky implementation\n- Decision Record: move it into an ADR\n\nOnce this is done:\n- Create a lint rule banning comments for <my codebase | this section of the code>\n- Take a ratchet approach, assuming not all comments will be deleted this PR\n- Create a /delete-comment skill in this repository so we can repeat this process later\n- Estimate for me how many lines of code we'll shed by deleting all comments",
    "translatedTextZh": "`@poteto` 给出的多 Agent 注释清理指令，以及她转推推荐的“注释四分法”长 Prompt：把注释分成同义反复（删）、Hack 借口（删并建单重构）、过期注释（删）、非显而易见的决策记录（迁入 ADR），最后加一条渐进棘轮式（Ratchet）Lint 规则禁止以后再写废话注释。",
    "tags": [
      "Comments",
      "Linting",
      "Code Hygiene",
      "/no-comments"
    ]
  },
  {
    "id": "2119521036660314339",
    "title": "两步挖出应用里的隐式状态机：建模 + 可视化状态图 Prompt",
    "titleEn": "Find Implicit State Machines -> Formal Model & Statechart Prompt",
    "scenario": "复杂交互、支付/登录/弹窗/生命周期状态容易互相踩踏、出现诡异竞态 Bug 时。",
    "scenarioEn": "Use when debugging or hardening complex UI flows, lifecycle transitions, or async state machines.",
    "category": "verify-debug",
    "source": "poteto",
    "inPotetoHandbook": true,
    "author": "@poteto",
    "date": "2026-11-08",
    "url": "https://x.com/poteto/status/2119521036660314339",
    "isOneLiner": false,
    "originalLang": "en",
    "promptZh": "第一步：找出我应用里所有的隐式状态机，列出每个状态、触发事件与状态转移。\n第二步：为每个关键子系统建立形式化验证模型（如 TLA+），并画出核心用户流程的状态图（Statechart），标出不可达状态、死锁或竞争条件漏洞。",
    "promptEn": "Step 1: Find all of the implicit state machines in my app and list every state, event, and transition.\nStep 2: Use /create-formal-verification-skill to model these state machines (e.g. TLA+), one skill per subsystem, and use /statechart to visualize my most important user flows and highlight unreachable or broken states.",
    "summaryZh": "先让 Agent 找出应用里隐藏的隐式状态机，接着按子系统逐一生成形式化验证模型（如 TLA+），再用 `/statechart` 画成人类一眼能看懂的状态流转图，把隐藏的边界状态和死角直接摊在眼前。",
    "summaryEn": "Pair 'find all implicit state machines in my app' with modeling each subsystem formally and visualizing user flows as statecharts so edge-case bugs jump off the page.",
    "blocks": [
      {
        "labelZh": "两步状态机审计与建模组合 Prompt",
        "labelEn": "2-Step State Machine Discovery & Modeling Prompt",
        "type": "prompt",
        "contentEn": "Step 1: Find all of the implicit state machines in my app and list every state, event, and transition.\nStep 2: Use /create-formal-verification-skill to model these state machines (e.g. TLA+), one skill per subsystem, and use /statechart to visualize my most important user flows and highlight unreachable or broken states.",
        "contentZh": "第一步：找出我应用里所有的隐式状态机，列出每个状态、触发事件与状态转移。\n第二步：为每个关键子系统建立形式化验证模型（如 TLA+），并画出核心用户流程的状态图（Statechart），标出不可达状态、死锁或竞争条件漏洞。"
      }
    ],
    "images": [],
    "externalLinks": [
      {
        "label": "pstack plugins repo (GitHub)",
        "url": "https://github.com/cursor/plugins/tree/main/pstack"
      }
    ],
    "originalTextEn": "try this next “use /create-formal-verification-skill to model these state machines, one skill per subsystem. and use /statechart to visualize my most important user flows”\n\nboth skills are in pstack\n\n[Quoted prompt by @steveruizok]\ngood prompt \"find all of the implicit state machines in my app\"",
    "translatedTextZh": "接着试试这句：“使用 /create-formal-verification-skill 把这些状态机逐一建模，每个子系统一个技能；再用 /statechart 把最重要的用户流程可视化出来。”\n（引用前一步基础 Prompt：“找出我应用里所有的隐式状态机”）",
    "tags": [
      "State Machines",
      "TLA+",
      "Formal Verification",
      "/statechart"
    ]
  },
  {
    "id": "2119313623155888626",
    "title": "高密度规格 Prompt 范例：如何把一套复杂音频合成系统浓缩成一段 Prompt",
    "titleEn": "High-Density Spec Prompt Example: Synthesizing Game Audio Live in AudioWorklet",
    "scenario": "写给 AI 的架构规格参考模板：学习如何用紧凑、零废话、满是硬约束的英语描述复杂子系统。",
    "scenarioEn": "Study as a template for compressing exact architecture, data flow, invariants, and edge behaviors into one token-dense spec prompt.",
    "category": "agent-workflow",
    "source": "poteto",
    "inPotetoHandbook": true,
    "author": "@poteto",
    "date": "2026-11-08",
    "url": "https://x.com/poteto/status/2119313623155888626",
    "isOneLiner": false,
    "originalLang": "en",
    "promptZh": "核心写法要点：1）明确线程边界与职责（主线程发事件，Worklet 逐样本渲染）；2）写死不变量（128 BPM、手写步进 Token、运行时禁止生成或移调）；3）用精确规则枚举所有分支状态（两碟重叠 4 小节、三种混音判定逻辑）。",
    "promptEn": "tibo.dog's music is synthesized live in an AudioWorklet. The chip is a Game Boy-style synth with two pulse voices, a 4-bit wave voice, a noise voice and two sound-effect voices, over a stereo synthwave bed: bass, pad, drums, sidechain ducking, ping-pong delay and reverb. The main thread turns game events into music and sound cues and posts them to the worklet, which renders every sample.\n\nMelodies are written by hand as step-sequenced pattern lines, one token per step, played in an order list. Pulse 1 sings the lead. Pulse 2 plays the arp, a chord cycled at 60 Hz, such as C4:47 for C, E and G. The wave voice plays the counter-melody, and the bed carries the bass line and pad chords. Every song runs at 128 BPM, and the biome songs and the first boss song are versions of one main theme. Intensity brings the melody in by layers, with the lead entering at 0.5 and the counter at 0.85. Nothing generates or transposes notes at runtime.\n\nMusic plays on two decks. A plain song change is a two-bar crossfade that starts on a bar line. During a run, a DJ mixes songs like a live set. It holds each song for at least sixteen bars, starts a mix only on an eight-bar phrase, and overlaps the decks for four bars. Each song is split into stems (lead, arp, counter, bass, pad), and the stems trade decks on the swap bar. The DJ picks the mix by how closely the two songs match. Two versions of the same theme blend, layering both songs' lead, arp and pad while the bass and counter swap. Songs that share a bar grid duet, with both leads playing across the overlap while the backing changes songs. Any other pair gets a melody mix, which keeps the outgoing lead singing over the incoming backing. The lift and peak tracks are DJ takes. Each keeps its own lead, and its backing is rebuilt to match the current biome's version of the theme.",
    "summaryZh": "`@poteto` 亲手示范如何把 `tibo.dog` 游戏中零经验摸索出来的浏览器端 AudioWorklet 实时合成器与双碟 DJ 无缝切歌引擎，逆向提炼成三段极高信噪比、可直接让 Agent 复现的工程规格 Prompt。",
    "summaryEn": "Distills tibo.dog's live AudioWorklet chip-synth and dual-deck DJ stem-mixing engine into three crisp, constraint-packed paragraphs showing what a great architectural prompt looks like.",
    "blocks": [
      {
        "labelZh": "高密度架构规格 Prompt 范例（AudioWorklet 合成器）",
        "labelEn": "AudioWorklet Synth Spec Prompt Example",
        "type": "prompt",
        "contentEn": "tibo.dog's music is synthesized live in an AudioWorklet. The chip is a Game Boy-style synth with two pulse voices, a 4-bit wave voice, a noise voice and two sound-effect voices, over a stereo synthwave bed: bass, pad, drums, sidechain ducking, ping-pong delay and reverb. The main thread turns game events into music and sound cues and posts them to the worklet, which renders every sample.\n\nMelodies are written by hand as step-sequenced pattern lines, one token per step, played in an order list. Pulse 1 sings the lead. Pulse 2 plays the arp, a chord cycled at 60 Hz, such as C4:47 for C, E and G. The wave voice plays the counter-melody, and the bed carries the bass line and pad chords. Every song runs at 128 BPM, and the biome songs and the first boss song are versions of one main theme. Intensity brings the melody in by layers, with the lead entering at 0.5 and the counter at 0.85. Nothing generates or transposes notes at runtime.\n\nMusic plays on two decks. A plain song change is a two-bar crossfade that starts on a bar line. During a run, a DJ mixes songs like a live set. It holds each song for at least sixteen bars, starts a mix only on an eight-bar phrase, and overlaps the decks for four bars. Each song is split into stems (lead, arp, counter, bass, pad), and the stems trade decks on the swap bar. The DJ picks the mix by how closely the two songs match. Two versions of the same theme blend, layering both songs' lead, arp and pad while the bass and counter swap. Songs that share a bar grid duet, with both leads playing across the overlap while the backing changes songs. Any other pair gets a melody mix, which keeps the outgoing lead singing over the incoming backing. The lift and peak tracks are DJ takes. Each keeps its own lead, and its backing is rebuilt to match the current biome's version of the theme.",
        "contentZh": "核心写法要点：1）明确线程边界与职责（主线程发事件，Worklet 逐样本渲染）；2）写死不变量（128 BPM、手写步进 Token、运行时禁止生成或移调）；3）用精确规则枚举所有分支状态（两碟重叠 4 小节、三种混音判定逻辑）。"
      }
    ],
    "images": [],
    "externalLinks": [
      {
        "label": "tibo.dog",
        "url": "https://tibo.dog"
      }
    ],
    "originalTextEn": "distilled into a prompt:\n\ntibo.dog's music is synthesized live in an AudioWorklet. The chip is a Game Boy-style synth with two pulse voices, a 4-bit wave voice, a noise voice and two sound-effect voices, over a stereo synthwave bed: bass, pad, drums, sidechain ducking, ping-pong delay and reverb. The main thread turns game events into music and sound cues and posts them to the worklet, which renders every sample.\n\nMelodies are written by hand as step-sequenced pattern lines, one token per step, played in an order list. Pulse 1 sings the lead. Pulse 2 plays the arp, a chord cycled at 60 Hz, such as C4:47 for C, E and G. The wave voice plays the counter-melody, and the bed carries the bass line and pad chords. Every song runs at 128 BPM, and the biome songs and the first boss song are versions of one main theme. Intensity brings the melody in by layers, with the lead entering at 0.5 and the counter at 0.85. Nothing generates or transposes notes at runtime.\n\nMusic plays on two decks. A plain song change is a two-bar crossfade that starts on a bar line. During a run, a DJ mixes songs like a live set. It holds each song for at least sixteen bars, starts a mix only on an eight-bar phrase, and overlaps the decks for four bars. Each song is split into stems (lead, arp, counter, bass, pad), and the stems trade decks on the swap bar. The DJ picks the mix by how closely the two songs match. Two versions of the same theme blend, layering both songs' lead, arp and pad while the bass and counter swap. Songs that share a bar grid duet, with both leads playing across the overlap while the backing changes songs. Any other pair gets a melody mix, which keeps the outgoing lead singing over the incoming backing. The lift and peak tracks are DJ takes. Each keeps its own lead, and its backing is rebuilt to match the current biome's version of the theme.",
    "translatedTextZh": "浓缩成一段规格 Prompt 示范：\n\ntibo.dog 的音乐完全在 AudioWorklet 中实时合成。音频芯片采用 Game Boy 风格合成器（2 路脉冲波、1 路 4-bit 波形、1 路噪声、2 路音效声道），外加立体声 Synthwave 铺底（贝斯、Pad、鼓组、侧链闪避、乒乓延迟与混响）。主线程将游戏事件转为音乐/音效指令发送给 Worklet，由后者逐采样点渲染。\n\n旋律以手写步进音序格式保存，每步一个 Token 并按播放列表顺序演奏：Pulse 1 负责主旋律，Pulse 2 以 60 Hz 轮播琶音和弦（如 C4:47），Wave 负责对位副旋律，铺底承担贝斯与 Pad。所有曲目统一 128 BPM，各生态群系和首个 Boss 曲均基于同一主题变奏。强度参数按层叠加旋律（0.5 进主旋律，0.85 进副旋律），运行时不做任何实时生成或移调。\n\n音乐在双碟（Two Decks）上播放：普通切歌在小节线处做 2 小节淡入淡出；战斗中则像现场 DJ 打碟一样混音——每首至少保持 16 小节、仅在 8 小节乐句起点混音、双碟重叠 4 小节，曲目拆成 5 条分轨并在交换小节交接。DJ 根据两首曲子的匹配度选择同主题融合（叠加主旋律/琶音/Pad、交换贝斯与副旋律）、双主旋律二重奏，或保留原主旋律叠入新伴奏三种混音模式。",
    "tags": [
      "Spec Prompting",
      "AudioWorklet",
      "Architecture",
      "tibo.dog"
    ]
  },
  {
    "id": "2094457600259842065",
    "title": "验证是一切的基石：给 Agent 造专用调试 CLI 与 Feature Map",
    "titleEn": "Verification Is All You Need: Agent-Friendly CLIs & Feature Maps",
    "scenario": "每次修完 Bug 都要人肉点开页面检查？想把整个团队的交付效率放大 100 倍时。",
    "scenarioEn": "Use to make agents autonomously run, inspect, profile, and prove their own UI/app changes with screenshots, traces, and videos.",
    "category": "verify-debug",
    "source": "poteto",
    "inPotetoHandbook": true,
    "author": "@poteto",
    "date": "2026-08-31",
    "url": "https://x.com/poteto/status/2094457600259842065",
    "isOneLiner": false,
    "originalLang": "en",
    "promptZh": "- 状态探查：info, snapshot, screenshot, components\n- 页面导航：home, new-session, select-project, select-runtime, scroll\n- 模拟交互：send, click, click-xy, aria-click, type, press, eval, upload-image, feature-flag\n- 性能追踪：trace, profile, record, perf-metrics, wait-settle\n- 流式日志：console, network-log, network-summary\n- 健康与清理：doctor, cleanup, watch --restart",
    "promptEn": "- Inspection: info, snapshot, screenshot, components\n- Navigation: home, new-session, select-project, select-runtime, scroll\n- Interaction: send, click, click-xy, aria-click, type, press, eval, upload-image, add-context, feature-flag\n- Performance: trace, profile, record, perf-metrics, wait-settle\n- Streaming: console, network-log, network-summary\n- Health & cleanup: doctor, cleanup, watch --restart",
    "summaryZh": "《pstack 完全指南 Pt.1》核心方法论：1）Agent 能否自证工作决定了你是不是瓶颈；2）贯彻“Build the Lever”——别只给 Markdown，给它做个轻量 JSON/CLI 操控器（接入 CDP/模拟器），比每次临时写点击脚本省 Token 且可复现；3）用 `Feature Map`（Markdown 实体功能地图）作为压缩的“物化记忆”，省掉 Agent 到处 grep 的上下文消耗；4）每天用 `/maintain-verification-skill` 像运维核心基建一样维护它。",
    "summaryEn": "Guide to pstack Pt.1: verification is the limiting step. Build a small composable CLI ('Build the Lever') over CDP/simulators with JSON output, maintain a concise Feature Map as materialized memory, and refresh it daily with `/maintain-verification-skill`.",
    "blocks": [
      {
        "labelZh": "验证技能 CLI 命令清单模板",
        "labelEn": "Verification CLI Command Checklist",
        "type": "config",
        "contentEn": "- Inspection: info, snapshot, screenshot, components\n- Navigation: home, new-session, select-project, select-runtime, scroll\n- Interaction: send, click, click-xy, aria-click, type, press, eval, upload-image, add-context, feature-flag\n- Performance: trace, profile, record, perf-metrics, wait-settle\n- Streaming: console, network-log, network-summary\n- Health & cleanup: doctor, cleanup, watch --restart",
        "contentZh": "- 状态探查：info, snapshot, screenshot, components\n- 页面导航：home, new-session, select-project, select-runtime, scroll\n- 模拟交互：send, click, click-xy, aria-click, type, press, eval, upload-image, feature-flag\n- 性能追踪：trace, profile, record, perf-metrics, wait-settle\n- 流式日志：console, network-log, network-summary\n- 健康与清理：doctor, cleanup, watch --restart"
      },
      {
        "labelZh": "Feature Map 标准 Markdown 模板",
        "labelEn": "Feature Map Markdown Template",
        "type": "config",
        "contentEn": "# <Feature Name>\n\nBrief 1-line summary of what this surface/feature does.\n\n## Sub-features\n- sub-feature-id: short description and entry trigger\n\n## How to get to it (user POV)\nExact click/shortcut steps from the user's perspective.\n\n## Driving it with control-app\n```bash\nnode .cursor/skills/verify-app/control-app.mjs press \"Meta+Comma\"\nnode .cursor/skills/verify-app/control-app.mjs snapshot\n```\n- Root locator in a11y tree\n- Expected states & key assertions\n\n## Gotchas\n- Known edge cases, entitlement gates, or focus recovery steps.",
        "contentZh": "# <功能名称>\n\n一句话说明该页面/功能的用途。\n\n## 子功能清单\n- sub-feature-id：简述及触发入口\n\n## 用户视角到达路径\n从用户视角出发的具体点击或快捷键步骤。\n\n## CLI 驱动方式\n附上对应的控制脚本命令、无障碍树根节点特征与关键断言。\n\n## 已知坑点（Gotchas）\n记录权限门控、焦点丢失恢复方法等注意事项。"
      },
      {
        "labelZh": "带视频/截图自证的新功能 & 性能优化 Prompt",
        "labelEn": "Feature & Perf Prompts with Verification Proof",
        "type": "prompt",
        "contentEn": "# Build feature with proof\n/poteto-mode build <description of feature, any useful context>. use /control-app to verify your changes and show me a video and screenshots as proof\n\n# Perf optimization with trace & swarm\nspawn a cloud agent to use /poteto-mode to improve the initial loading time of our app. first use /control-app to take a trace of the status quo, and identify opportunities for improvement. then do a targeted fix and use /control-app + a /swarm to confirm the win",
        "contentZh": "# 新功能开发+自证\n使用严谨模式实现 <功能描述与上下文>。用应用验证工具实测改动，并把操作视频和截图作为证据展示给我。\n\n# 性能优化+Trace 对比\n启动后台 Agent 改进应用首屏加载耗时：先采集当前基线性能 Trace 并定位瓶颈；做针对性修复后，再次采集 Trace 并多次复测以证实收益。"
      }
    ],
    "images": [],
    "externalLinks": [
      {
        "label": "The Complete Guide to pstack Pt. 1",
        "url": "https://x.com/poteto/status/2094457600259842065"
      },
      {
        "label": "verification-skill-example (GitHub)",
        "url": "https://github.com/poteto/verification-skill-example"
      },
      {
        "label": "/create-verification-skill (GitHub)",
        "url": "https://github.com/cursor/plugins/blob/main/pstack/skills/create-verification-skill/SKILL.md"
      }
    ],
    "originalTextEn": "The most critical skill to have in your toolbox is a high quality verification skill. This skill is so important to have and maintain that I think of it more like critical infrastructure rather than \"just\" a skill. Done well, you will 100-1000x your whole team's output.\n\nIn pstack, we have a principle called \"Build the Lever\". We prefer to give agents tools rather than just markdown. For verification skills, this means creating a small CLI that scripts interaction and debugging of your app in a small, agent friendly utility.\n\nKey properties for an agent friendly CLI:\n- Easy to compose (John Ousterhout's deep modules philosophy)\n- Any destructive command has --dry-run\n- Subcommands for gradual disclosure\n- Descriptive errors that tell the agent what to do instead\n- Rich --help text & machine-readable outputs (e.g. JSON)\n\nKeep agents smart with Feature Maps: an easily searchable map of all features available in your app, what it does, and how to get to it from a user's perspective (materialized memory inside references/features/README.md).\n\nMaintain it daily with /maintain-verification-skill.",
    "translatedTextZh": "工具箱里最关键的技能就是一套高质量的验证技能（Verification Skill）。我把它看作核心基础设施而不只是普通技能——做好了能让整个团队（包括非工程师）的产出放大 100~1000 倍。\n\n在 pstack 中有条原则叫“Build the Lever（造杠杆）”：优先给 Agent 工具，而不只写 Markdown 说明。具体来说就是为你的应用做一套轻量的交互与调试 CLI（比如基于 Chrome DevTools Protocol 或模拟器）：\n• API 易组合（遵循深模块哲学）；• 破坏性操作必带 `--dry-run`；• 用子命令渐进披露；• 报错信息直接告诉 Agent 下一步该怎么做；• 完善的 `--help` 和机器可读的 JSON 输出。\n\n同时用 `Feature Map`（放在 `references/features/` 的 Markdown 功能地图）充当“物化记忆”：记录每个功能从用户视角怎么点进去、用什么 CLI 命令驱动以及常见坑，极大节省上下文 Token。\n最后，每天定时运行 `/maintain-verification-skill` 像核心基建一样持续养护它。",
    "tags": [
      "Verification",
      "CLI",
      "Feature Map",
      "CDP",
      "pstack"
    ]
  },
  {
    "id": "2111133080526495985",
    "title": "信任 Agent 产出的“倒金字塔”模型：代码库 > 静态分析 > 提示词 > 人工审查",
    "titleEn": "The Inverse Pyramid of Agent Trust: Codebase > Static Analysis > Prose > Human Review",
    "scenario": "决定工程团队应该把时间精力投在写长篇 AGENTS.md、人工逐行 Review，还是改造代码与静态检查时。",
    "scenarioEn": "Use as an engineering investment rubric for deciding where human attention yields the highest leverage with coding agents.",
    "category": "verify-debug",
    "source": "poteto",
    "inPotetoHandbook": true,
    "author": "@poteto",
    "date": "2026-10-16",
    "url": "https://x.com/poteto/status/2111133080526495985",
    "isOneLiner": false,
    "originalLang": "en",
    "promptZh": "1. 代码库与架构（强类型、不变量、清晰边界——让最顺手的路径就是正确路径）\n2. 静态分析（自定义 Lint、测试、CI、TLA+ 形式化检查）\n3. 散文说明（极简注释、AGENTS.md、Skills——只放无法靠工具强校验的规则）\n4. 人工审查（聚焦环境设计与结果物验收，而非逐行读 diff）",
    "promptEn": "1. Codebase & Architecture (types, invariants, boundaries — make the easy thing the right thing)\n2. Static Analysis (custom lint rules, tests, CI, formal verification / TLA+)\n3. Prose (minimal comments, AGENTS.md, skills — only what cannot be mechanically enforced)\n4. Human Review (focus on environment design & high-level artifacts rather than line-by-line PR reading)",
    "summaryZh": "Agent 喜欢抄现有代码、走最短路径。要想更放心交出自主权，投入产出比从高到低构成一个“倒金字塔”：最顶层投入最大精力做代码库结构与强类型边界（确定性最高、最省 Token），其次是 Lint/测试/CI/TLA+ 静态检查，再次才是精简的 Prose（注释/AGENTS.md/Skills），最底层才是无法扩展的人肉 Review。",
    "summaryEn": "Agents mimic existing code and take the shortest path. Invest effort in an inverse pyramid: (1) codebase architecture & strong types (most deterministic & token-efficient), (2) static analysis/lint/CI/TLA+, (3) minimal prose (AGENTS.md/skills), and (4) human review last.",
    "blocks": [
      {
        "labelZh": "防错投入优先级检查表（倒金字塔）",
        "labelEn": "Inverse Pyramid Priority Rubric",
        "type": "checklist",
        "contentEn": "1. Codebase & Architecture (types, invariants, boundaries — make the easy thing the right thing)\n2. Static Analysis (custom lint rules, tests, CI, formal verification / TLA+)\n3. Prose (minimal comments, AGENTS.md, skills — only what cannot be mechanically enforced)\n4. Human Review (focus on environment design & high-level artifacts rather than line-by-line PR reading)",
        "contentZh": "1. 代码库与架构（强类型、不变量、清晰边界——让最顺手的路径就是正确路径）\n2. 静态分析（自定义 Lint、测试、CI、TLA+ 形式化检查）\n3. 散文说明（极简注释、AGENTS.md、Skills——只放无法靠工具强校验的规则）\n4. 人工审查（聚焦环境设计与结果物验收，而非逐行读 diff）"
      }
    ],
    "images": [
      "assets/images/2111133080526495985_0.jpg"
    ],
    "externalLinks": [
      {
        "label": "Original Post on X",
        "url": "https://x.com/poteto/status/2111133080526495985"
      }
    ],
    "originalTextEn": "how do you trust your agents' work more?\n\n1. codebase improvements: this is just good software engineering - better architecture, stronger types and invariants, clear boundaries. agents love to copy what exists and take the shortest path, so make the easy thing the right thing. categorically eliminate problems through code and you won't need to think about it again.\n2. static analysis: lint rules, tests, CI, verification (eg TLA+). very token efficient ways to catch issues ahead of time.\n3. prose: comments, rules, AGENTS.md, skills - anything that can't be enforced and requires agent judgment. use it minimally, but do use /create-verification-skill.\n4. human review: the hardest to scale. at the rate agents land code, it's pretty much impossible to thoroughly review every PR, so spend that effort on the highest leverage point, designing an environment where agents do the right thing by default.\n\nthis forms an inverse pyramid: you want most of your effort at the top, least at the bottom. codebase improvements are deterministic, making it more token efficient, and lets you sleep more soundly at night.",
    "translatedTextZh": "如何更放心地信任 Agent 写的代码？\n\n1. 代码库本身改进（投入最多）：本质就是扎实的软件工程——更好的架构、更强的类型与不变量、清晰的边界。Agent 最喜欢抄现有代码并走最短路径，所以要让“最容易的做法”恰好就是“正确的做法”。从代码层面彻底消灭一类问题，以后就再也不用操心。\n2. 静态分析：Lint 规则、测试、CI、形式化验证（如 TLA+）。这是在问题发生前拦截它们最省 Token 的方式。\n3. 散文类约束（Prose）：注释、Rules、AGENTS.md、Skills——一切无法强校验、必须靠 Agent 自己判断的文字。尽量少写，但务必配置 `/create-verification-skill`。\n4. 人工 Review（投入最少）：最难横向扩展。按 Agent 现在合入 PR 的速度，逐个精读几乎不可能，所以要把人工精力花在杠杆最高的地方：设计一个让 Agent 默认做对事的环境。\n\n这四层构成一个倒金字塔：上面最宽（投入最多），下面最尖（投入最少）。代码库层面的改进是确定性的，既省 Token，也能让你晚上睡得更香。",
    "tags": [
      "Trust",
      "Inverse Pyramid",
      "Static Analysis",
      "Architecture"
    ]
  },
  {
    "id": "2118416074601545968",
    "title": "形式化方法祛魅：TLA+/定理证明/有界模型检测的取舍与三层防御",
    "titleEn": "Tempering Expectations on Formal Methods: TLA+, Proofs, Bounded Checking & Statecharts",
    "scenario": "想把 TLA+、Lean/Dafny 或 Kani/CBMC 引入项目，需要理清各自边界与搭配方式时。",
    "scenarioEn": "Use to understand what formal verification can and cannot prove, and how to layer it with empirical tests.",
    "category": "verify-debug",
    "source": "poteto",
    "inPotetoHandbook": true,
    "author": "@poteto",
    "date": "2026-11-05",
    "url": "https://x.com/poteto/status/2118416074601545968",
    "isOneLiner": false,
    "originalLang": "en",
    "promptZh": "形式化验证不能保证代码“无 Bug”，只能保证“在特定假设下代码符合 Spec”；而软件是为人写的，Spec 对不对只有人类能判断。对比了 TLA+/TLC（适合 E2E 系统属性、改动成本低但有 Spec 漂移风险）、定理证明（Lean/Dafny 覆盖全输入但工作量大）、有界模型检测（CBMC/Kani 直接跑在源码上无漂移但只查有限步数），建议用“代码护栏 + 实证测试 + 关键模块形式化验证 + `/statechart` 核对意图”分层防御。",
    "promptEn": "Formal methods prove code matches a spec under assumptions, not that the spec matches human intent. Compares TLA+/TLC, Lean/Dafny proofs, and CBMC/Kani bounded checking, advocating a layered stack paired with `/statechart` diagrams to verify intent.",
    "summaryZh": "形式化验证不能保证代码“无 Bug”，只能保证“在特定假设下代码符合 Spec”；而软件是为人写的，Spec 对不对只有人类能判断。对比了 TLA+/TLC（适合 E2E 系统属性、改动成本低但有 Spec 漂移风险）、定理证明（Lean/Dafny 覆盖全输入但工作量大）、有界模型检测（CBMC/Kani 直接跑在源码上无漂移但只查有限步数），建议用“代码护栏 + 实证测试 + 关键模块形式化验证 + `/statechart` 核对意图”分层防御。",
    "summaryEn": "Formal methods prove code matches a spec under assumptions, not that the spec matches human intent. Compares TLA+/TLC, Lean/Dafny proofs, and CBMC/Kani bounded checking, advocating a layered stack paired with `/statechart` diagrams to verify intent.",
    "blocks": [],
    "images": [
      "assets/images/2118416074601545968_0.jpg",
      "assets/images/2112736749281759566_0.jpg",
      "assets/images/2113398433977659654_0.jpg"
    ],
    "externalLinks": [
      {
        "label": "Formal methods post on X",
        "url": "https://x.com/poteto/status/2118416074601545968"
      },
      {
        "label": "Statechart + TLA+ example post",
        "url": "https://x.com/poteto/status/2112736749281759566"
      }
    ],
    "originalTextEn": "while i'm quite bullish on formal methods, i think it's worth tempering expectations and doing your own research on it (disclaimer: i am not an expert in it). it cannot guarantee your code is bug free, only that it matches the spec under certain assumptions, and the specs come from what people want, not math. as long as we build software for humans, nothing can prove that your spec is right, only you can judge.\n\ni created the /statechart skill in pstack primarily because it helps make the state machines implicit in your code more obvious and legible to you, so you can shrink the review surface and review the work at a higher level: does it actually match your intent and goal?\n\nin that sense, i think model checking (eg TLA+ with TLC) is quite useful for understanding and checking properties of your system e2e, and you don't have to write tons of new verification code for it. the spec isn't your actual code so there's always a risk of drift, but so far i've had good experiences finding actual bugs with it. i tend to pair it with empirical verification (running the code) also to confirm it's real\n\nother types of formal verification like proving theorems (eg Lean, Dafny), bounded model checking (eg CBMC, Kani) etc have their own tradeoffs. proofs cover every possible input, but only for the properties specified, and it takes a lot more code/work. bounded model checking can run on your actual code, which avoids drift, but it only checks up to a certain number of steps, so it's better at finding bugs than proving there aren't any\n\nso i think in the near-medium term you'll still need to layer your codebase: constraints and guardrails (types, lint rules, api design, refactoring), empirical verification (tests, evals, real usage), and formal verification for the parts that really need it. none of these catch everything on their own, but layered together, they catch a lot more and shrink what's left for you to review",
    "translatedTextZh": "虽然我非常看好形式化方法，但仍值得给预期降降温：它无法保证你的代码“绝对没 Bug”，只能保证“在特定假设下代码符合规范（Spec）”——而 Spec 来自人的需求，不是数学公理。只要软件还是做给人用的，就没有工具能证明你的 Spec 本身是对的，这只能由你来判断。\n\n我在 pstack 里做 `/statechart` 技能，主要就是为了把代码里隐含的状态机清晰画出来，缩小你的 Review 面积，让你站在更高层审视：这到底符合我的产品意图吗？\n\n从这个角度看：\n• 模型检测（如 TLA+ + TLC）：非常适合理解并检查系统的端到端属性，且不用重写海量验证代码；缺点是 Spec 和真实源码分离，存在漂移风险，所以我总是配合“实证运行代码”来确认问题真实存在；\n• 定理证明（Lean、Dafny）：能覆盖所有可能输入，但仅限已声明属性，且编写代价极高；\n• 有界模型检测（CBMC、Kani）：直接跑在真实代码上没有漂移问题，但只检查有限步数，更适合找 Bug 而非证明无 Bug。\n\n因此中短期内仍需要三层防御叠加：第一层代码护栏（类型、Lint、API 设计、重构），第二层实证验证（测试、Eval、真机运行），第三层在最核心的状态机/并发模块上形式化验证——三层叠加才能把留给人工审查的盲区压到最小。",
    "tags": [
      "Formal Methods",
      "TLA+",
      "Statechart",
      "Tradeoffs"
    ]
  },
  {
    "id": "2117437607940681849",
    "title": "为什么“多模型对抗性代码评审”大多是在浪费 Token？",
    "titleEn": "Why Adversarial Code Reviews Are Mostly a Waste of Tokens",
    "scenario": "纠结要不要把大量 Token 花在让多个模型互相做抽象 Code Review 上时。",
    "scenarioEn": "Use when deciding whether to spend tokens on multi-model abstract code review vs running actual tests and formal checks.",
    "category": "verify-debug",
    "source": "poteto",
    "inPotetoHandbook": true,
    "author": "@poteto",
    "date": "2026-11-03",
    "url": "https://x.com/poteto/status/2117437607940681849",
    "isOneLiner": false,
    "originalLang": "en",
    "promptZh": "`@poteto` 自我推翻早期做法的一条关键反思：抽象的代码评审（包括多模型互相挑刺）收益很低，Agent 极易陷入琐碎细节吹毛求疵和 YAGNI 式的过度脑补；把同样的 Token 拿去做“实证运行验证 + 形式化验证”，命中真 Bug 的效率高得多。",
    "promptEn": "A candid reversal from @poteto: abstract code review—even multi-model adversarial review—mostly burns tokens on nitpicks and YAGNI hypotheticals. Spend those tokens on empirical execution + formal verification instead.",
    "summaryZh": "`@poteto` 自我推翻早期做法的一条关键反思：抽象的代码评审（包括多模型互相挑刺）收益很低，Agent 极易陷入琐碎细节吹毛求疵和 YAGNI 式的过度脑补；把同样的 Token 拿去做“实证运行验证 + 形式化验证”，命中真 Bug 的效率高得多。",
    "summaryEn": "A candid reversal from @poteto: abstract code review—even multi-model adversarial review—mostly burns tokens on nitpicks and YAGNI hypotheticals. Spend those tokens on empirical execution + formal verification instead.",
    "blocks": [],
    "images": [],
    "externalLinks": [],
    "originalTextEn": "maybe a hot take but i now consider adversarial reviews mostly a waste of tokens. far better to use those tokens on empirical combined with formal verification. i have updated pstack to use the interrogate skill less, and eventually i think i may remove it altogether\n\ni have found very little value with code review in the abstract, agents tend to just get lost in the nitpicks and yagnis",
    "translatedTextZh": "算个暴论吧：我现在觉得对抗性代码评审（adversarial reviews）大部分时候都在浪费 Token。把这些 Token 花在“实证验证 + 形式化验证”的组合上要划算得多。我已经修改了 pstack 减少对 `/interrogate` 技能的调用，未来甚至可能彻底删掉它。\n\n抽象层面纯看代码的 Review 价值非常有限，Agent 往往只会在鸡蛋里挑骨头和 YAGNI（过度预设不存在的需求）里打转。",
    "tags": [
      "Code Review",
      "Adversarial Review",
      "Token Efficiency",
      "Verification"
    ]
  },
  {
    "id": "2110757066709356851",
    "title": "pstack 极速上手与全套工程技能速查表（10 秒教程）",
    "titleEn": "pstack 10-Second Tutorial & Complete Skills Cheat Sheet",
    "scenario": "想在 Cursor 或 Grok Bot 中安装、配置或按需调用 `@poteto` 开源的 `pstack` 技能集时。",
    "scenarioEn": "Use as a quick-start installation and command cheat sheet for @poteto's open-source pstack plugin.",
    "category": "agent-workflow",
    "source": "poteto",
    "inPotetoHandbook": true,
    "author": "@poteto",
    "date": "2026-10-15",
    "url": "https://x.com/poteto/status/2110757066709356851",
    "isOneLiner": false,
    "originalLang": "en",
    "promptZh": "安装插件 -> 初始化预算与模型路由 -> 随时咨询用法 -> 用 /poteto-mode 触发严谨执行（在 Cursor 补全时按 Opt+Enter 可固定成 Custom Mode）",
    "promptEn": "/add-plugin pstack\n/setup-pstack\n/poteto-help\n/poteto-mode <your rigorous task>",
    "summaryZh": "整理 `pstack` 的 3 步极速上手（`/setup-pstack` 设预算 -> 任何高要求任务加 `/poteto-mode` -> 不确定用啥问 `/poteto-help`），以及全部核心技能清单：调研（`/how` `/why` `/teach` `/recall`）、设计（`/architect` `/arena` `/reframe`）、验证除草（`/create-verification-skill` `/create-formal-verification-skill` `/statechart` `/no-comments` `/correct` `/tdd`）和反思沉淀（`/show-me-your-work` `/reflect` `/automate-me`）。",
    "summaryEn": "Complete installation and command reference for pstack: `/setup-pstack`, `/poteto-mode` (Opt+Enter in Cursor to pin as Custom Mode), `/poteto-help`, and the full map of research, design, verification, and reflection skills.",
    "blocks": [
      {
        "labelZh": "Cursor 安装与常用斜杠命令",
        "labelEn": "pstack Install & Quick Commands",
        "type": "command",
        "contentEn": "/add-plugin pstack\n/setup-pstack\n/poteto-help\n/poteto-mode <your rigorous task>",
        "contentZh": "安装插件 -> 初始化预算与模型路由 -> 随时咨询用法 -> 用 /poteto-mode 触发严谨执行（在 Cursor 补全时按 Opt+Enter 可固定成 Custom Mode）"
      }
    ],
    "images": [],
    "externalLinks": [
      {
        "label": "pstack Source (GitHub cursor/plugins)",
        "url": "https://github.com/cursor/plugins/tree/main/pstack"
      },
      {
        "label": "Cursor Marketplace: pstack",
        "url": "https://cursor.com/marketplace/cursor/pstack"
      },
      {
        "label": "Grok Bot Plugin: pstack",
        "url": "https://x.ai/bot/plugin/9717366"
      }
    ],
    "originalTextEn": "try pstack! it’s my personal set of skills for rigorous and autonomous engineering with agents. it’s updated frequently as I continue to tune and simplify them\n\n10 second tutorial:\n1. run /setup-pstack and choose your budget\n2. add /poteto-mode in front of any prompt you want done rigorously\n3. ask /poteto-help whenever you’re unsure what pstack skills to use\n4. that’s it!\n\n[From 'How I Use Cursor' & v0.15.46 updates]\n/add-plugin pstack\nCore skills:\n- /poteto-mode (press Opt+Enter in Cursor to pin as Custom Mode)\n- /poteto-help (trained on all pstack guides)\n- /how & /why & /teach & /recall (mental model & history)\n- /architect & /arena & /reframe (design & intent)\n- /tdd & /no-comments & /correct (rigor & hygiene)\n- /create-verification-skill & /create-formal-verification-skill & /statechart\n- /show-me-your-work & /unslop & /reflect & /figure-it-out & /automate-me",
    "translatedTextZh": "试试 `pstack`！这是我亲自调校的开源严谨工程技能集，而且在不断精简优化：\n10 秒教程：\n1. 运行 `/setup-pstack` 选择你的 Token 预算与模型路由；\n2. 在任何需要严谨执行的 Prompt 前加上 `/poteto-mode`（Cursor 中按 `Opt + Enter` 可固定为 Custom Mode，每轮自动提醒）；\n3. 不确定该用哪个技能时直接问 `/poteto-help`。\n\n核心技能速查：\n• 理解与回忆：`/how`（运行机制）、`/why`（历史动机）、`/teach`（权衡讲解）、`/recall`（历史对话）；\n• 架构与表达：`/architect`（多模型设计竞技场）、`/arena`（N 路并发赛马取优）、`/reframe`（术语转译）；\n• 验证与治理：`/create-verification-skill`、`/create-formal-verification-skill`、`/statechart`、`/tdd`、`/no-comments`、`/correct`；\n• 审计与沉淀：`/show-me-your-work`（决策日志 TSV）、`/unslop`（去 AI 腔）、`/reflect`、`/figure-it-out`、`/automate-me`。",
    "tags": [
      "pstack",
      "Skills",
      "Cursor",
      "Grok Bot",
      "Cheat Sheet"
    ]
  },
  {
    "id": "2097732320606507506",
    "title": "用代码原型代替空洞规划：README 驱动、/architect 竞技场与 4 个实战工作流模板",
    "titleEn": "Measure 100 Times, Cut Once: Plan With Code, Prototypes & /architect",
    "scenario": "做大型重构、设计新模块边界、UI 交互选型或跨文件大迁移时。",
    "scenarioEn": "Use for nontrivial features, subsystem boundary design, UI prototyping, or multi-PR migrations.",
    "category": "agent-workflow",
    "source": "poteto",
    "inPotetoHandbook": true,
    "author": "@poteto",
    "date": "2026-09-09",
    "url": "https://x.com/poteto/status/2097732320606507506",
    "isOneLiner": false,
    "originalLang": "en",
    "promptZh": "调查为什么 <子系统/后台任务> 会周期性出现 <错误>。给我梳理已知事实、用到的证据数据，以及你最看好的几条根因假设。",
    "promptEn": "/poteto-mode investigate why <subsystem/workers> periodically fail with <error>. give me a breakdown of what we know, what data you used, and your best hypotheses.",
    "summaryZh": "《pstack 完全指南 Pt.2》精髓：抽象 Plan Mode 常制造“假装有进展”的幻觉。正确做法是“用代码来做规划”：1）对公共包用 README 驱动（配合 Diátaxis 四分法 `/technical-writing`）；2）对交互与疑难问题用并行原型开关对比实测；3）对跨模块边界用 `/architect`（跨模型家族起草类型签名 -> 交叉评审 -> 发现到处需要 `any` 就立刻推倒重来）；4）多阶段迁移拆成独立可验证小 PR。附原文 4 大经典实战 Prompt。",
    "summaryEn": "Pt.2 core workflow: abstract plans give the illusion of progress. Instead, plan through code using README-driven design (Diátaxis), multi-variant prototyping, `/architect` (cross-model type-sketch arena; scrap if `any` leaks appear), and verifiable multi-PR execution.",
    "blocks": [
      {
        "labelZh": "实战模板 1：复杂线上 Bug 根因调查",
        "labelEn": "Example 1: Ambiguous Bug Investigation",
        "type": "prompt",
        "contentEn": "/poteto-mode investigate why <subsystem/workers> periodically fail with <error>. give me a breakdown of what we know, what data you used, and your best hypotheses.",
        "contentZh": "调查为什么 <子系统/后台任务> 会周期性出现 <错误>。给我梳理已知事实、用到的证据数据，以及你最看好的几条根因假设。"
      },
      {
        "labelZh": "实战模板 2：新子系统边界设计与原型验证",
        "labelEn": "Example 2: New Subsystem Boundary (/architect + Prototypes)",
        "type": "prompt",
        "contentEn": "/poteto-mode we need to add <new capability, e.g. rate limiting for external webhooks>. /architect this first, and answer any open questions with prototypes. let me review before proceeding.",
        "contentZh": "我们需要新增 <能力，如外部 Webhook 限流>。先做多方案架构与类型签名设计，所有未决问题通过写原型实测回答，拿方案给我拍板后再继续实现。"
      },
      {
        "labelZh": "实战模板 3：大规模多 PR 迁移（含 1:1 回归校验）",
        "labelEn": "Example 3: Multi-PR Migration with Parity Verification",
        "type": "prompt",
        "contentEn": "/poteto-mode create a plan to migrate <module/UI library> to <target stack>. break the migration into small, verifiable PRs. each PR must have its visual regression tests and live verification steps. i want the final result to be 100% identical compared to the original - bugs included",
        "contentZh": "制定把 <模块/UI 库> 迁移到 <目标方案> 的方案，拆分成小的、可独立验证的 PR。每个 PR 都必须包含视觉回归测试和实机运行验证步骤，要求迁移后最终行为与原版 100% 一致。"
      },
      {
        "labelZh": "实战模板 4：UI 多方案原型录屏选型",
        "labelEn": "Example 4: Multi-Variant UI Prototype Switcher",
        "type": "prompt",
        "contentEn": "/poteto-mode prototype a few options for <feature request>. put 2-3 variations behind a simple switcher, use /control-app and take videos/screenshots + timing measurements for me to review and choose from",
        "contentZh": "为 <功能需求> 做几个交互原型，把 2~3 个方案放到一个简单切换器里；用验证工具实际跑通交互，附上截图、录屏和性能耗时供我挑选。"
      }
    ],
    "images": [],
    "externalLinks": [
      {
        "label": "The Complete Guide to pstack Pt. 2",
        "url": "https://x.com/poteto/status/2097732320606507506"
      },
      {
        "label": "/architect Skill (GitHub)",
        "url": "https://github.com/cursor/plugins/blob/main/pstack/skills/architect/SKILL.md"
      },
      {
        "label": "Prototyping Playbook (GitHub)",
        "url": "https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/playbooks/prototype.md"
      }
    ],
    "originalTextEn": "Plan Mode is often used as a way to convince yourself that the agent is going to do the right thing. But the reality is that abstract plans only give you the illusion of progress.\n\nTwo common planning mistakes: (1) Accepting the agent's first design. (2) Overcooking the plan without empirical evidence.\n\nInstead, plan with code:\n- README-driven development + /technical-writing (Diátaxis: Tutorial, How-to, Reference, Explanation) + /unslop.\n- Prototyping playbook: put 2-3 variations behind a switcher, drive with /control-app, screenshot & measure.\n- /architect: Ground (/how + /why) -> Sketch types/call-sites across model families -> Cross-judge -> Implement -> Scrap if workarounds or `any` casts appear.\n- Multi-phase plan: only after design settles, break into small self-contained PRs where every step requires live runtime verification, then delete temp plan docs when done.",
    "translatedTextZh": "抽象的 Plan Mode 往往只是给你一种“好像很有进展”的错觉。规划时最常见的两个坑：一是直接接受 Agent 给出的第一版设计；二是在毫无实证的情况下过度推演抽象文档。\n\n更有效的做法是“用代码来规划”：\n1. **README 驱动开发**：做公共库先写教程/API 说明书，用 `/technical-writing` 严格区分 Diátaxis 四种文体（Tutorial / How-to / Reference / Explanation），并用 `/unslop` 去掉 AI 腔；\n2. **并行原型对比（Prototyping）**：做 2~3 个交互或实现方案挂在切换开关后面，让 Agent 用验证工具实操录屏并测量真实耗时与布局；\n3. **`/architect` 架构竞技场**：先接地气（`/how`+`/why`）-> 让不同模型并行只画调用方草图和类型签名 -> 交叉打分综合 -> 填充逻辑；如果实现中发现需要强转 `any` 或到处打补丁，说明架构错，直接推倒重来；\n4. **多阶段拆解**：设计定型后再拆成小而独立的 PR，每步必须真实运行验证才算完成，大项目结束后删掉临时规划文档避免污染仓库。",
    "tags": [
      "Planning",
      "Prototyping",
      "/architect",
      "Diátaxis",
      "Multi-PR"
    ]
  },
  {
    "id": "2014257661035094246",
    "title": "Deepcoding vs Vibecoding：把上下文“前置导入”，反转痛苦金字塔",
    "titleEn": "Deepcoding vs Vibecoding: Frontloading High-Signal Context",
    "scenario": "在大型存量代码库里写生产代码，总觉得 AI 越写越歪、被旧屎山带跑时。",
    "scenarioEn": "Use in large existing codebases where blind vibecoding causes agents to grep bad patterns and amplify tech debt.",
    "category": "agent-workflow",
    "source": "poteto",
    "inPotetoHandbook": true,
    "author": "@poteto",
    "date": "2026-01-22",
    "url": "https://x.com/poteto/status/2014257661035094246",
    "isOneLiner": false,
    "originalLang": "en",
    "promptZh": "Vibecoding 只描述终点、不给中间约束，适合做一次性原型，但进大型生产仓库就会陷入“痛苦金字塔”——因为 Agent 自己到处 grep 时会把旧代码里的烂模式（比如滥用 `useEffect`）吸进上下文并不断复制。`Deepcoding` 的做法是反转流程：在动笔写第一行代码前，先用子 Agent 隔离搜索高信噪比文档/代码规范/Diff，把正确约束像 `import` 一样前置喂给主上下文。",
    "promptEn": "Vibecoding works for throwaway prototypes but triggers an 'Agony Pyramid' in large repos because agents grep tech debt into context and copy it. Deepcoding inverts the flow: use isolated subagents to gather high-signal context and frontload specs before coding begins.",
    "summaryZh": "Vibecoding 只描述终点、不给中间约束，适合做一次性原型，但进大型生产仓库就会陷入“痛苦金字塔”——因为 Agent 自己到处 grep 时会把旧代码里的烂模式（比如滥用 `useEffect`）吸进上下文并不断复制。`Deepcoding` 的做法是反转流程：在动笔写第一行代码前，先用子 Agent 隔离搜索高信噪比文档/代码规范/Diff，把正确约束像 `import` 一样前置喂给主上下文。",
    "summaryEn": "Vibecoding works for throwaway prototypes but triggers an 'Agony Pyramid' in large repos because agents grep tech debt into context and copy it. Deepcoding inverts the flow: use isolated subagents to gather high-signal context and frontload specs before coding begins.",
    "blocks": [],
    "images": [],
    "externalLinks": [
      {
        "label": "deepcoding Article on X",
        "url": "https://x.com/poteto/status/2014257661035094246"
      }
    ],
    "originalTextEn": "to vibecode, the only prerequisite you need is a sketch of what the end-state looks like... if you've ever vibecoded your way to production, you've probably experienced an Agony Pyramid™.\n\ndeepcoding is about inverting the usual flow. you start with context and guidance first, before the agent starts coding. i think of it as frontloading the context it needs to execute the task the way it should, rather than providing it after the code is written. it's almost like importing the knowledge at the top of the file and then telling the agent to use it.\n\nproviding relevant context up front also helps reduce the amount of greps the agent needs to do. if the agent has to search a bunch of files, it pulls that content into your context window and potentially brings in low quality context (e.g. tech debt, bad patterns). in the context of React for example, if the agent reads a bunch of components that abuse useEffect, you're going to get more of the same slop in new code.\n\nuse custom subagents to isolate context while performing searches for relevant files and directories (focusing on internal docs, posts, diffs, etc), and interactively build up a spec containing high signal context.",
    "translatedTextZh": "Vibecoding 只需要一个终态草图，用来做快速原型很爽，但如果在大型生产仓库里一路 Vibecoding，很快就会跌进“痛苦金字塔”。\n\n所谓 **Deepcoding**，就是把常规流程倒过来：在 Agent 开始写代码之前，先把高信噪比的上下文和规范约束前置（Frontload）进去——就像在文件顶部先写好 `import` 再干活一样。\n\n这么做还有个巨大好处：能大幅减少 Agent 自己瞎 `grep` 的次数。一旦让 Agent 自己去满仓库搜文件，它很容易把陈年技术债和坏模式（比如在 React 里看到一堆滥用 `useEffect` 的旧组件）拉进上下文窗口，然后在新代码里依样画葫芦。\n\n实战做法：派发**独立的子 Agent** 去隔离检索相关文档、设计说明、历史 Diff，提炼成高信噪比的 Spec 后再交给主 Agent 动工。",
    "tags": [
      "Deepcoding",
      "Context Engineering",
      "Vibecoding",
      "Subagents"
    ]
  },
  {
    "id": "2098165460714057863",
    "title": "用 Cloud Agents + Projects 替代本地 Worktree 并行，并整理侧边栏上下文",
    "titleEn": "Cloud Agents + Projects Over Local Worktrees (Plus Sidebar Hygiene)",
    "scenario": "需要同时跑几十上百个 Agent，或本地聊天栏开了一堆零散对话时。",
    "scenarioEn": "Use when scaling parallel agent runs without choking your local machine, or organizing scattered agent chats.",
    "category": "agent-workflow",
    "source": "poteto",
    "inPotetoHandbook": true,
    "author": "@poteto",
    "date": "2026-09-10",
    "url": "https://x.com/poteto/status/2098165460714057863",
    "isOneLiner": false,
    "originalLang": "en",
    "promptZh": "综合 Part 1 与 Projects 实战经验：1）本地 `git worktree` 吃磁盘和端口，顶多并发 ~10 个；把开发环境配置好后用自带独立电脑与快照的 **Cloud Agents** 才是真正百倍并行的正道；2）用 **Projects** 把散落的相关对话（哪怕是已完成的对话）拖进同一个持久项目里，让协调 Agent 共享完整上下文并顺手清理侧边栏。",
    "promptEn": "Local git worktrees cap out around ~10 parallel agents and eat disk/ports; invest in Cloud Agents with isolated environments and snapshots. Group scattered (even completed) chats into a persistent Project so a coordinator agent inherits all that context.",
    "summaryZh": "综合 Part 1 与 Projects 实战经验：1）本地 `git worktree` 吃磁盘和端口，顶多并发 ~10 个；把开发环境配置好后用自带独立电脑与快照的 **Cloud Agents** 才是真正百倍并行的正道；2）用 **Projects** 把散落的相关对话（哪怕是已完成的对话）拖进同一个持久项目里，让协调 Agent 共享完整上下文并顺手清理侧边栏。",
    "summaryEn": "Local git worktrees cap out around ~10 parallel agents and eat disk/ports; invest in Cloud Agents with isolated environments and snapshots. Group scattered (even completed) chats into a persistent Project so a coordinator agent inherits all that context.",
    "blocks": [],
    "images": [],
    "externalLinks": [
      {
        "label": "Projects + pstack post",
        "url": "https://x.com/poteto/status/2098165460714057863"
      },
      {
        "label": "Clean up your sidebar tip",
        "url": "https://x.com/poteto/status/2098186080839475568"
      }
    ],
    "originalTextEn": "[From Guide Pt. 1]\nGo faster with parallelism with Cloud Agents instead of worktrees. Worktrees use a lot of storage space and resources (maybe up to 10 agents). Cloud agents have access to a real computer, install deps, run your app, take videos/screenshots, and start fast from build snapshots.\n\n[From Projects posts]\nRather than creating a chat for every task, you work with a coordinator agent in a single, persistent thread... clean up your sidebar! think of Projects in cursor like a special folder for your chats! a coordinator agent supervises all the agents inside of the project, and you can drag in existing chats from your sidebar into the project — even completed agents can be dragged in - it's a great source of context for the rest of your project.",
    "translatedTextZh": "• **优先用 Cloud Agents 而非本地 Worktree**：本地建 `git worktree` 既占磁盘又容易端口冲突，本机最多并发十来个就卡死；把开发环境脚本化并做镜像快照后，让云端 Agent 各占一台独立电脑去装依赖、跑应用、录屏取证，才能真正规模化并行。\n• **用 Projects 收纳零散对话**：别每做个小任务就开一个互不相通的新聊天框！把侧边栏里相关的对话（包括已经跑完的旧对话）直接拖进同一个 Project，就等于直接给项目的协调 Agent 喂进了现成的高质量上下文。",
    "tags": [
      "Projects",
      "Cloud Agents",
      "Parallelism",
      "Context"
    ]
  },
  {
    "id": "2106542593656111276",
    "title": "修剪“盆景”而不是天天微操 Agent：把纠错沉淀成架构与硬约束",
    "titleEn": "Correct the Environment, Not the Agent (Bonsai Gardening & /correct)",
    "scenario": "发现自己一次又一次在聊天框里用同样的话纠正 Agent 时。",
    "scenarioEn": "Use whenever you catch yourself repeatedly correcting an agent for the same type of mistake.",
    "category": "agent-workflow",
    "source": "poteto",
    "inPotetoHandbook": true,
    "author": "@poteto",
    "date": "2026-10-04",
    "url": "https://x.com/poteto/status/2106542593656111276",
    "isOneLiner": false,
    "originalLang": "en",
    "promptZh": "梳理我们最近的纠错记录与提交历史，找出 Agent 反复犯的同类错误。优先通过调整架构或更强的类型约束从根源封死；若无法通过类型消除，则编写报错信息直接写明改法的自定义 Lint 规则或确定性测试。",
    "promptEn": "/correct Look through our recent corrections and past commits in this repo where agents kept making the same mistake. Categorically eliminate the root cause via architecture or stronger types first; where that's not possible, write a custom lint rule (whose error message explains the exact fix) or a deterministic test.",
    "summaryZh": "别掉进每天微操 Agent 的陷阱。把高速涌入的提交想象成狂野生长的盆景，你的职责是用约束把它修剪成你想要的样子。每次手动纠正 Agent，都按价值从高到低转化一次：1）通过更好的架构或数据结构彻底消除这类问题；2）写成 Lint 规则或测试让 CI 自动拦截；3）再不行才写进 Skill/Rules（对应 pstack 的 `/correct` 技能）。",
    "summaryEn": "Stop micromanaging agents and instead shape the environment like pruning a bonsai tree. Every repeated human intervention should be codified in order of leverage: (1) architecture/data structures, (2) lint rules or tests in CI, (3) skills/rules (`/correct`).",
    "blocks": [
      {
        "labelZh": "让 Agent 自我复盘并补建硬约束 Prompt（/correct 思路）",
        "labelEn": "Reflect on Mistakes & Build Deterministic Checks (/correct)",
        "type": "prompt",
        "contentEn": "/correct Look through our recent corrections and past commits in this repo where agents kept making the same mistake. Categorically eliminate the root cause via architecture or stronger types first; where that's not possible, write a custom lint rule (whose error message explains the exact fix) or a deterministic test.",
        "contentZh": "梳理我们最近的纠错记录与提交历史，找出 Agent 反复犯的同类错误。优先通过调整架构或更强的类型约束从根源封死；若无法通过类型消除，则编写报错信息直接写明改法的自定义 Lint 规则或确定性测试。"
      }
    ],
    "images": [],
    "externalLinks": [
      {
        "label": "Environment vs Micromanaging Post",
        "url": "https://x.com/poteto/status/2106542593656111276"
      },
      {
        "label": "/correct SKILL.md (GitHub)",
        "url": "https://github.com/cursor/plugins/blob/main/pstack/skills/correct/SKILL.md"
      }
    ],
    "originalTextEn": "it's easy to fall into the trap of micromanaging your agents instead of correcting the environment that shapes its behavior.\n\npstack 0.15.9 now ships a new /correct skill: if you keep correcting agents for the same mistakes, it finds the pattern and fixes it with architecture, types, and checks.\n\ni like to imagine that commits rapidly flowing into the codebase are like a bonsai tree rapidly growing in whatever direction it pleases. what you want to do is not to give in to the chaos, but tame it intentionally with the right constraints.\n\n[Quoted earlier rule from @poteto]\nevery time you intervene and correct your agent, you should think about how to eliminate it entirely.\nin order of value:\n1. categorically eliminate the problem through better architecture or choice of data structures\n2. turn it into a lint rule or test so CI catches it\n3. turn it into a skill/rule",
    "translatedTextZh": "人很容易掉进“微操 Agent”的陷阱，而不是去改造塑造它行为的开发环境。\n\n我喜欢把源源不断涌入仓库的代码提交想象成一棵四处疯长的盆景：你不是向混乱妥协，而是用恰当的约束有意地修剪它。\n\n**每当你不得不介入纠正 Agent 时，都应该思考如何彻底消灭这个问题，按价值排序：**\n1. 通过更好的架构或数据结构选择，从根本上让这类错误不可能出现；\n2. 写成 Lint 规则或测试，让 CI 自动拦下来；\n3. 实在无法静态检查的，才沉淀成 Skill 或规则（pstack 中的 `/correct` 就是自动干这件事的快捷技能）。",
    "tags": [
      "Environment Design",
      "/correct",
      "Constraints",
      "Architecture"
    ]
  },
  {
    "id": "2121646643124809848",
    "title": "警惕“快速小修”：让 Agent 只改最小补丁反而会毁掉代码库",
    "titleEn": "Quick Fixes Considered Harmful: Bandaids Spread Like Wildfire via Agents",
    "scenario": "修 Bug 时习惯性对 AI 说“做个最小改动快速修掉就行”之前三思。",
    "scenarioEn": "Use as a caution against asking agents for 'the quickest, smallest bandaid fix' when root-cause refactoring is cheap.",
    "category": "refactor-perf",
    "source": "poteto",
    "inPotetoHandbook": true,
    "author": "@poteto",
    "date": "2026-11-14",
    "url": "https://x.com/poteto/status/2121646643124809848",
    "isOneLiner": false,
    "originalLang": "en",
    "promptZh": "不要打临时补丁或局部绕过。请找出根本原因，在正确的架构层级彻底修好它——即使重构涉及更多文件也没关系——避免后续 Agent 把这个 Hack 当成范例复制。",
    "promptEn": "Do NOT apply a quick bandaid or local workaround. Identify the underlying root cause and fix it cleanly at the right architectural layer—even if the refactor touches more files—so future agents don't copy a hack.",
    "summaryZh": "以前手写代码时因为没时间才打临时补丁（Bandaid）；但在 Agent 时代，写完整重构的成本极低，而你放过的一个小小凑合补丁会被下一个 Agent 当成“标准范式”迅速复制到全库。宁可让它做一次彻底的根因修复，也不要留下坏榜样。",
    "summaryEn": "Humans used to write quick bandaids because refactoring took too long. Agents flip that economics—and worse, the next agent will mimic your harmless bandaid everywhere. Ask agents to fix root causes even if the diff is larger.",
    "blocks": [
      {
        "labelZh": "拒绝敷衍补丁的修 Bug Prompt",
        "labelEn": "Root-Cause Fix Prompt (No Bandaids)",
        "type": "prompt",
        "contentEn": "Do NOT apply a quick bandaid or local workaround. Identify the underlying root cause and fix it cleanly at the right architectural layer—even if the refactor touches more files—so future agents don't copy a hack.",
        "contentZh": "不要打临时补丁或局部绕过。请找出根本原因，在正确的架构层级彻底修好它——即使重构涉及更多文件也没关系——避免后续 Agent 把这个 Hack 当成范例复制。"
      }
    ],
    "images": [],
    "externalLinks": [],
    "originalTextEn": "quick fixes considered harmful: you might be making your agents write worse code when you ask for the smallest or quickest possible change\n\nwhat seems like a harmless bandaid may lead to that pattern being copied by the next agent. before you know it that pattern has spread everywhere\n\nwe used to write bandaid fixes by hand because we rarely had the time to do the right thing. agents change this calculus. sometimes you want it to fix the root cause instead even if it’s more invasive",
    "translatedTextZh": "“快速小修”有害健康：当你要求 Agent “做个最小、最快的改动”时，你其实是在诱导它写出更糟的代码。\n\n一个看似无害的临时补丁，很快就会被下一个来干活的 Agent 当成现成范例到处抄，没多久整个代码库就全被传染了。\n\n以前手写代码时我们爱打补丁，是因为没时间做正确的重改；Agent 改变了这笔账——现在很多时候你更应该让它直接去修根本原因，哪怕改动面更大一些。",
    "tags": [
      "Root Cause",
      "Tech Debt",
      "Refactoring",
      "Mimicry"
    ]
  },
  {
    "id": "2110149626133438732",
    "title": "封禁并删掉绝大多数代码注释：注释是 Agent 逃避重构的后门",
    "titleEn": "Ban & Delete Most Code Comments: Comments Are Unenforceable Escape Hatches",
    "scenario": "代码库里充斥着 `// TODO: workaround for...`、过时解释或自欺欺人注释时。",
    "scenarioEn": "Use to understand why @poteto bans comments via lint rules in AI-heavy repositories.",
    "category": "refactor-perf",
    "source": "poteto",
    "inPotetoHandbook": true,
    "author": "@poteto",
    "date": "2026-10-13",
    "url": "https://x.com/poteto/status/2110149626133438732",
    "isOneLiner": false,
    "originalLang": "en",
    "promptZh": "注释是非结构化、无法被编译器强制校验的文本：它们很快就会过期，而且一条解释“这里为什么临时 Hack”的注释就像病毒一样，让后面的 Agent 理直气壮地继续堆 Hack。如果一段代码需要注释才能看懂，真正的修法是起更好的命名、加更强的类型或写测试。",
    "promptEn": "Comments are unstructured, unenforceable text that rot quickly and give agents an excuse to propagate hacks ('just one more workaround'). If code needs explaining, fix it with better names, types, lints, or tests.",
    "summaryZh": "注释是非结构化、无法被编译器强制校验的文本：它们很快就会过期，而且一条解释“这里为什么临时 Hack”的注释就像病毒一样，让后面的 Agent 理直气壮地继续堆 Hack。如果一段代码需要注释才能看懂，真正的修法是起更好的命名、加更强的类型或写测试。",
    "summaryEn": "Comments are unstructured, unenforceable text that rot quickly and give agents an excuse to propagate hacks ('just one more workaround'). If code needs explaining, fix it with better names, types, lints, or tests.",
    "blocks": [],
    "images": [],
    "externalLinks": [
      {
        "label": "Ban code comments post",
        "url": "https://x.com/poteto/status/2110149626133438732"
      }
    ],
    "originalTextEn": "ban and delete most if not all code comments!\n\nagents love copying what already exists. a seemingly harmless comment explaining some temporary workaround is one of the worst viruses you can have in your codebase. like a weed it'll spread quickly as a tool for agents to quickly get their job done. before you know it, your codebase is overrun with hacks and stale comments. just one more workaround bro\n\n[From thread]\ncomments are unstructured and unenforceable text. agents do read them but they are often ignored, go out of date, and gives your agent an escape hatch to do a bandaid, hack or a workaround instead.\n\n[From tibo.dog]\ncomments are banned by a lint rule. if code needs explaining, the fix is a better name or a test",
    "translatedTextZh": "封禁并删掉绝大多数（甚至全部）代码注释！\n\nAgent 特别喜欢复制已有模式。一条看起来人畜无害、解释某个临时绕过方案的注释，其实是代码库里最致命的病毒——它会像杂草一样迅速蔓延，变成 Agent 敷衍交差的通行证。注释是非结构化、无法强校验的文本：既容易过时，又会给 Agent 留下一条“写个注释就能继续打补丁”的逃生通道。\n\n在我的项目里，**注释是被 Lint 规则直接禁止的**：如果一段代码需要解释，正确的修法是起更好的名字，或者写一个测试。",
    "tags": [
      "Code Comments",
      "Linting",
      "Code Hygiene"
    ]
  },
  {
    "id": "2117043478140276847",
    "title": "4 天合入 1,150 个 PR 的极限工程实战：把所有约束写进构建与文件名",
    "titleEn": "1,150 PRs in 4 Days (tibo.dog): Encoding Context in Filepaths, Lints & Determinism",
    "scenario": "想看一位顶级工程师如何在极高 AI 产出速率下，靠工程硬约束保住 60fps 与 124KB 体积。",
    "scenarioEn": "Case study of concrete agent-friendly guardrails used to build a 60fps, 124KB gzipped browser game at 1,150 PRs in 4 days.",
    "category": "refactor-perf",
    "source": "poteto",
    "inPotetoHandbook": true,
    "author": "@poteto",
    "date": "2026-11-01",
    "url": "https://x.com/poteto/status/2117043478140276847",
    "isOneLiner": false,
    "originalLang": "en",
    "promptZh": "`@poteto` 4 天用 Agent 做出 3D/像素网页游戏 `tibo.dog` 并合入 ~1,150 PRs 的硬核清单：1）把性能上下文编码进文件路径——每帧必跑的代码后缀一律叫 `.hot.ts`，用 Lint 彻底禁止在里面分配内存（禁对象字面量/闭包/`new`），直接消灭 GC 卡顿；2）发现 Bug 就让 Bot 加条 Lint；3）首屏超过 124KB gzipped 构建直接失败；4）全仿真确定性可重放（防高分作弊）；5）无头 Bot 自动打游戏调难度曲线；6）所有像素美术与音乐全用代码生成 + TLA+ 验状态机。",
    "promptEn": "Concrete guardrails from tibo.dog: `.hot.ts` filepath convention + lint banning allocations in hot loops, lint rule per bug, hard 124KB gzipped bundle budget in CI, deterministic input-replay anti-cheat, headless bots tuning difficulty, and TLA+ per subsystem.",
    "summaryZh": "`@poteto` 4 天用 Agent 做出 3D/像素网页游戏 `tibo.dog` 并合入 ~1,150 PRs 的硬核清单：1）把性能上下文编码进文件路径——每帧必跑的代码后缀一律叫 `.hot.ts`，用 Lint 彻底禁止在里面分配内存（禁对象字面量/闭包/`new`），直接消灭 GC 卡顿；2）发现 Bug 就让 Bot 加条 Lint；3）首屏超过 124KB gzipped 构建直接失败；4）全仿真确定性可重放（防高分作弊）；5）无头 Bot 自动打游戏调难度曲线；6）所有像素美术与音乐全用代码生成 + TLA+ 验状态机。",
    "summaryEn": "Concrete guardrails from tibo.dog: `.hot.ts` filepath convention + lint banning allocations in hot loops, lint rule per bug, hard 124KB gzipped bundle budget in CI, deterministic input-replay anti-cheat, headless bots tuning difficulty, and TLA+ per subsystem.",
    "blocks": [],
    "images": [],
    "externalLinks": [
      {
        "label": "tibo.dog Game",
        "url": "https://tibo.dog"
      },
      {
        "label": "tibo.dog Trivia Post on X",
        "url": "https://x.com/poteto/status/2117043478140276847"
      }
    ],
    "originalTextEn": "trivia:\n• started working on the game as a side project 4 days ago, landing ~1,150 PRs\n• every time i found an issue in the code i asked bot to make a lint rule against it\n• used TLA+ heavily to find bugs in the game's various state machines: the story, cutscenes, the game's systems. there are many formal verification skills, one for each major system\n• i put context into the filepaths: code that runs every frame or every tick gets a .hot.ts extension, and a lint rule bans allocating in it (no object literals, closures, new, etc.), so the game loop creates almost no garbage and GC doesn't cause stutters\n• the simulation is fully deterministic, so every run replays exactly from its inputs. when you post a high score, the server replays your whole run to check it isn't cheated\n• all the pixel art is code. every sprite is a file drawn with one shared palette and packed into a sprite atlas at build time\n• it runs inside an X post, from the 245px card up to full screen. the bar is 60 fps with 500 enemies on a mid-range phone\n• the build fails if the first download goes over budget. it's about 124 KB gzipped right now\n• bots play the game headless to tune each difficulty against target survival rates\n• comments are banned by a lint rule. if code needs explaining, the fix is a better name or a test",
    "translatedTextZh": "4 天业余项目落地约 1,150 个 PR 的实战工程细节：\n• **每遇到一次问题就让 Bot 加一条 Lint 规则**，把经验焊死在仓库里；\n• **把上下文写进文件名**：每帧/每 Tick 执行的热路径文件统一用 `.hot.ts` 后缀，再用 Lint 规则严禁其中做任何内存分配（禁止对象字面量、闭包、`new` 等），从根源避免 GC 引发的掉帧卡顿；\n• **构建预算强卡点**：首次加载体积超过预算（当前约 124 KB gzipped）构建直接报错失败；\n• **重度使用 TLA+**：剧情、过场动画与游戏核心系统各自独立建形式化验证技能；\n• **全确定性仿真**：只记录输入即可完整重放整局游戏，服务端靠重放防作弊；\n• **无头 Bot 调参**：让 Bot 自己无头通关测试，按目标存活率校准各档难度；\n• **全代码化资产 + 禁注释**：像素画与芯片音乐全用文本代码生成、编译期打包图集；Lint 禁注释，代码要靠命名与测试自解释。",
    "tags": [
      "tibo.dog",
      "Performance",
      "Lint Rules",
      "Determinism",
      "Game Dev"
    ]
  },
  {
    "id": "2069824386283319343",
    "title": "从《格鲁夫给经理人的第一课》学管理 Agent：瓶颈识别、管理杠杆与逐叶迁移",
    "titleEn": "Managing Agents via High Output Management: Limiting Steps, Leverage & Leaf Migrations",
    "scenario": "想系统理解如何从“手写代码的 IC”转型为“统筹几十个 Agent 的主厨/工程经理”时。",
    "scenarioEn": "Use as an operating manual for scaling agent throughput safely—identifying bottlenecks, applying managerial leverage, and migrating large codebases safely.",
    "category": "agent-workflow",
    "source": "poteto",
    "inPotetoHandbook": true,
    "author": "@poteto",
    "date": "2026-06-24",
    "url": "https://x.com/poteto/status/2069824386283319343",
    "isOneLiner": false,
    "originalLang": "en",
    "promptZh": "1. 先手工完整跑通一次，确立“好结果”的基准标准。\n2. 把你日常用的调试器、日志、Profiler 等工具与信号一并交给 Agent。\n3. 强制每个阶段输出实证产物，不达标即刻停线止损。\n4. 定期复盘执行日志（Transcript），把高频踩坑固化成工具、Skill 或 Eval。\n5. 流水线靠真本事赢得信任后，再放开成无人值守自动化。",
    "promptEn": "1. Do the work by hand first, so you know what good looks like.\n2. Give agents the same tools and signals you use.\n3. Make every stage prove its work and stop when it doesn't meet the bar.\n4. Read the transcripts and turn recurring failures into tools, skills, or evals.\n5. Make loops autonomous only after it earns your trust.",
    "summaryZh": "《Loops You Can Trust》核心工程原则：1）参考安迪·格鲁夫的“三分钟水煮蛋”，先找到全流程的限制步骤（如今是验证与复现）；2）把人类时间花在能放大所有 Agent 产出的“管理杠杆”（造工具、抽 Codemod、做验证脚本）；3）从 40 万行一次性大迁移踩坑得出的铁律——“在价值最低的阶段拦截缺陷”：改成每次只迁移一个叶子组件，跨明暗高对比主题全状态截屏对比；4）5 条交付铁律（先手工摸清标准 -> 给齐工具 -> 每步自证且随时能停线 -> 读日志沉淀 Skill -> 赢得信任再无人值守）。",
    "summaryEn": "Applies Andy Grove's *High Output Management* to agent teams: locate the limiting step (verification), build high-leverage deterministic tools, migrate one leaf component at a time after a painful 400K-LOC lesson, and follow the 5-step trust ladder.",
    "blocks": [
      {
        "labelZh": "可信 Agent 流水线 5 条检查清单",
        "labelEn": "5-Step Checklist for Trustworthy Agent Loops",
        "type": "checklist",
        "contentEn": "1. Do the work by hand first, so you know what good looks like.\n2. Give agents the same tools and signals you use.\n3. Make every stage prove its work and stop when it doesn't meet the bar.\n4. Read the transcripts and turn recurring failures into tools, skills, or evals.\n5. Make loops autonomous only after it earns your trust.",
        "contentZh": "1. 先手工完整跑通一次，确立“好结果”的基准标准。\n2. 把你日常用的调试器、日志、Profiler 等工具与信号一并交给 Agent。\n3. 强制每个阶段输出实证产物，不达标即刻停线止损。\n4. 定期复盘执行日志（Transcript），把高频踩坑固化成工具、Skill 或 Eval。\n5. 流水线靠真本事赢得信任后，再放开成无人值守自动化。"
      }
    ],
    "images": [],
    "externalLinks": [
      {
        "label": "Loops You Can Trust (X Article)",
        "url": "https://x.com/poteto/status/2069824386283319343"
      },
      {
        "label": "High Output Management recommendation",
        "url": "https://x.com/poteto/status/2127525487660683349"
      }
    ],
    "originalTextEn": "The best way to manage agents starts with a three minute egg (High Output Management): limiting steps, throughput, quality control, and managerial leverage.\n\nIf a script can do it deterministically, use the script. Agents are useful for the fuzzy parts: choosing hypotheses, interpreting evidence, and deciding when something needs human judgment.\n\nLessons From A Real Migration: After a giant ~400K line StyleX migration exposed hidden global CSS bugs during dogfooding, we changed the automation to migrate ONE leaf component at a time—capturing light/dark/high-contrast & hover/focus/active states before and after. Catch defects at the lowest value stage.\n\n5 Rules:\n1. Do the work by hand first, so you know what good looks like.\n2. Give agents the same tools and signals you use.\n3. Make every stage prove its work and stop when it doesn’t meet the bar.\n4. Read the transcripts and turn recurring failures into tools, skills, or evals.\n5. Make loops autonomous only after it earns your trust.",
    "translatedTextZh": "管理 Agent 团队最好的方法，要从《格鲁夫给经理人的第一课》里的“三分钟水煮蛋”讲起——识别瓶颈（Limiting Step）、控制吞吐与质检、善用管理杠杆。\n\n**核心法则：**\n• **确定性的事交给脚本，模糊的事交给 Agent**：凡是确定性脚本能干的绝不浪费 Agent，只让它处理提假设、解读证据、做判断等模糊环节；\n• **在最低价值阶段拦截缺陷**：在一次近 40 万行的 StyleX 大迁移中我们踩过坑——即使视觉像素一致，全库灰度依然暴露出隐藏的 `z-index` 与全局样式冲突。后来改成每次只迁移**一个叶子组件**，自动截取亮/暗/高对比主题及悬停/聚焦/禁用等全部状态对比，一失败立刻熔断；\n• **带好 Agent 团队的 5 步心法**：\n  1. 自己先手工做一遍，搞清楚什么叫“好”；\n  2. 把你用的调试工具与信号原封不动给 Agent；\n  3. 让每个阶段自证其果，不达标立刻停线；\n  4. 经常翻看 Agent 对话/思考日志，把反复失败转成工具、Skill 或 Eval；\n  5. 只有赢得你的信任之后，才把流水线改成无人值守。",
    "tags": [
      "High Output Management",
      "Migration",
      "Leverage",
      "Limiting Step"
    ]
  },
  {
    "id": "2118613050462728659",
    "title": "不需要“软件工厂”噱头：月合入万级 PR 仍保持性能提升的工程真相",
    "titleEn": "No 'Software Factory' Hype Needed: Deterministic Engineering at 30x PR Volume",
    "scenario": "对“全自动软件工厂”营销概念感到困惑，想看真实大厂团队规模化用 AI 后性能是变好还是变烂时。",
    "scenarioEn": "Use for real production benchmarks showing how agent-friendly architecture scales PR throughput 30x while improving launch & typing latency.",
    "category": "agent-workflow",
    "source": "poteto",
    "inPotetoHandbook": true,
    "author": "@poteto",
    "date": "2026-11-06",
    "url": "https://x.com/poteto/status/2118613050462728659",
    "isOneLiner": false,
    "originalLang": "en",
    "promptZh": "整合了 `@poteto` 对“Software Factory”营销词的吐槽、AIE 大会演讲幻灯片数据与对资深工程师的呼吁：Grok Bot 代码库月合并 PR 从 6 月 809 个飙升到 10 月 10,926 个（230 人合入过代码，产出翻 30 倍），但冷启动耗时反而下降 31%（2669ms->1831ms）、长对话输入延迟 P90 下降 59%（14.2ms->5.8ms）。秘诀不是玄学工厂，而是把 Token 投在确定性越高的地方，守住高级工程师对品味与护栏的责任。",
    "promptEn": "Pairs @poteto's critique of 'software factory' marketing with AIE talk benchmarks: Grok Bot PRs scaled from 809/mo to 10,926/mo while cold launch improved -31% and long-chat typing p90 improved -59%—driven by deterministic engineering and senior-engineer guardrails.",
    "summaryZh": "整合了 `@poteto` 对“Software Factory”营销词的吐槽、AIE 大会演讲幻灯片数据与对资深工程师的呼吁：Grok Bot 代码库月合并 PR 从 6 月 809 个飙升到 10 月 10,926 个（230 人合入过代码，产出翻 30 倍），但冷启动耗时反而下降 31%（2669ms->1831ms）、长对话输入延迟 P90 下降 59%（14.2ms->5.8ms）。秘诀不是玄学工厂，而是把 Token 投在确定性越高的地方，守住高级工程师对品味与护栏的责任。",
    "summaryEn": "Pairs @poteto's critique of 'software factory' marketing with AIE talk benchmarks: Grok Bot PRs scaled from 809/mo to 10,926/mo while cold launch improved -31% and long-chat typing p90 improved -59%—driven by deterministic engineering and senior-engineer guardrails.",
    "blocks": [],
    "images": [
      "assets/images/2118017093677494706_0.jpg",
      "assets/images/2118017093677494706_1.jpg"
    ],
    "externalLinks": [
      {
        "label": "All Code Is Slop (Except Mine) — AIE Talk",
        "url": "https://x.com/poteto/status/2121673563489140863"
      },
      {
        "label": "AIE Talk Slides (30x PRs & Perf)",
        "url": "https://x.com/poteto/status/2118017093677494706"
      },
      {
        "label": "No Software Factory Needed",
        "url": "https://x.com/poteto/status/2118613050462728659"
      }
    ],
    "originalTextEn": "hot take: you don't need a software factory, and i don't love the term. it's just marketing\nall you need is good software engineering and investing your tokens in the right places. the more deterministic the better (and token efficient)\n\n[From AIE talk slides]\n809 -> 10,926 merged PRs a month (Jun-Oct, ~230 people landed >=1 PR to grok bot in Oct).\nStartup cold launch: 2,669 ms -> 1,831 ms (-31%). Long chat typing p90: 14.2 ms -> 5.8 ms (-59%).\n\"we ship crazy amounts of code (30x'd) without reading it, yet perf is as good if not better then when we launched... our agent friendly architecture bets are paying off at taming the slop\"\n\n[From senior engineers post]\nAIs may write most of the code, but you still decide what ships. we should never lose our taste for quality software... senior engineers have the duty of building guardrails and teaching the next generation of programmers the practices that lead to high quality software.",
    "translatedTextZh": "直说吧：你根本不需要什么“软件工厂”，我不喜欢这个纯营销词汇。你真正需要的只是**扎实的软件工程**，以及把 Token 投在正确的地方——越确定性越好，也越省 Token。\n\n用数据说话（AIE 演讲实测）：Grok Bot 团队月度合并 PR 从 6 月的 809 个暴涨到 10 月的 **10,926 个**（单月约 230 人提交过 PR，交付量翻了 30 倍），但性能指标全面超越刚上线时：冷启动耗时降 31%（2,669ms -> 1,831ms），长对话输入 P90 延迟降 59%（14.2ms -> 5.8ms）。\n\n即使大部分代码由 AI 写出，**最终决定什么能上线的人依然是你**。资深工程师有责任建设护栏、守住对高质量软件的品味。",
    "tags": [
      "Software Engineering",
      "Quality",
      "Scale",
      "AIE Talk"
    ]
  },
  {
    "id": "2123159537016533493",
    "title": "“万物皆可自动化”心法 + 5 个手把手引导 Bot 的核心 Prompt",
    "titleEn": "Automate Anything: Goal vs Process + 5 Bot Onboarding & Interview Prompts",
    "scenario": "想把日常工作或业务流程交给 Grok Bot / AI 助手接管，却不知从何开口交代任务时。",
    "scenarioEn": "Use as a step-by-step playbook for teaching an autonomous bot your goals, tacit edge-case decisions, self-improvement loops, and event triggers.",
    "category": "agent-workflow",
    "source": "poteto",
    "inPotetoHandbook": true,
    "author": "@poteto",
    "date": "2026-11-18",
    "url": "https://x.com/poteto/status/2123159537016533493",
    "isOneLiner": false,
    "originalLang": "en",
    "promptZh": "我想让你负责一个目标，但我还不确定怎么表述最准确。你能向我提问并采访我，直到我们一起确定一个我满意的清晰目标吗？",
    "promptEn": "Hi Potato, I'd like you to be responsible for a goal, but I'm not sure how to best describe it. Can you ask me some questions and interview me until we have a goal that I'm happy with?",
    "summaryZh": "爆款长文《Automate Anything with Grok Bot》（1.8 万赞 / 3.4 万收藏）全套方法论：1）分清**目标（Goal）**与**流程（Process）**，别把填表发邮件当成目标；2）用**语音口述 10 分钟**像入职培训新人一样把步骤、注意事项、检查标准全倾倒给它，并让它先复述确认；3）用“反向采访 Prompt”逼它挖出你习以为常却忘了讲的隐性经验；4）给它接入数据源和跨系统唯一 ID（订单号/邮箱）让它自己监控评价自我优化；5）把定时轮询转成**事件驱动（Event-based）**例程，只在事件发生时唤醒。",
    "summaryEn": "Viral playbook (18K likes, 34K bookmarks): separate Goal from Process, brain-dump via 10-minute voice dictation and require restatement, let the bot interview you one question at a time for tacit edge cases, unify tools with consistent IDs for self-improvement, and convert polling routines to event-based triggers.",
    "blocks": [
      {
        "labelZh": "1. 让 Bot 采访你以明确目标",
        "labelEn": "1. Interview Me to Clarify the Goal",
        "type": "prompt",
        "contentEn": "Hi Potato, I'd like you to be responsible for a goal, but I'm not sure how to best describe it. Can you ask me some questions and interview me until we have a goal that I'm happy with?",
        "contentZh": "我想让你负责一个目标，但我还不确定怎么表述最准确。你能向我提问并采访我，直到我们一起确定一个我满意的清晰目标吗？"
      },
      {
        "labelZh": "2. 移交现有流程并强制先复述确认",
        "labelEn": "2. Hand Off Process & Confirm Before Executing",
        "type": "prompt",
        "contentEn": "Potato, this is how I usually do this goal myself: <process>.\nI want you to think about how you can take this over completely from me. Before you begin, restate what you think my goal and process is in simple English so I can give you feedback and confirm it. I don't want you to start executing on this yet, let's focus on getting the process planned first.",
        "contentZh": "这是我平时自己完成这个目标的做法：<流程描述>。\n我希望你思考如何完全接管这项工作。在正式开始前，先用简明直白的语言复述你理解的目标和流程，等我反馈确认。现在先不要动手执行，先把流程梳理对齐。"
      },
      {
        "labelZh": "3. 挖掘你遗漏的“隐性经验”反问 Prompt",
        "labelEn": "3. Uncover Tacit Knowledge One Question at a Time",
        "type": "prompt",
        "contentEn": "Potato, help me figure out what I haven't told you about this process yet. Ask me questions about how I make decisions, where I get my information, how I check the work, and when you should ask me for help. Ask one question at a time, then walk me through a few examples so I can give you feedback before we automate this.",
        "contentZh": "帮我排查一下这个流程里还有哪些我忘了告诉你的隐性细节。围绕我怎么做判断、去哪拿信息、怎么验收结果、以及什么情况下该找我求助来向我提问。每次只问一个问题，然后带我走一遍几个边界案例，确认无误后再启动自动化。"
      },
      {
        "labelZh": "4. 让 Bot 对照终极目标反向优化流程",
        "labelEn": "4. Optimize Process Against the Original Goal",
        "type": "prompt",
        "contentEn": "Review our process against my original goal, and if you see a way to make it better or more efficient, let me know.",
        "contentZh": "对照我最初的目标重新审视我们现在的流程，如果你发现有更好、更高效的做法，请告诉我。"
      },
      {
        "labelZh": "5. 将定时轮询升级为事件驱动 Routine",
        "labelEn": "5. Convert Routines to Event-Based Triggers",
        "type": "prompt",
        "contentEn": "Convert my existing scheduled routines to event-based ones so you only wake up and run when a relevant event actually happens.",
        "contentZh": "把我现有的定时例程改成事件驱动（event-based），这样你只在真正发生相关事件时才会被唤醒执行。"
      }
    ],
    "images": [],
    "externalLinks": [
      {
        "label": "Automate Anything with Grok Bot (Article)",
        "url": "https://x.com/poteto/status/2123159537016533493"
      },
      {
        "label": "Dr Eggbot v2 Bot Template",
        "url": "https://x.ai/bot/rJW52lmFLtCvy2tSHcIag"
      },
      {
        "label": "Event-based routines post",
        "url": "https://x.com/poteto/status/2127826975704088770"
      }
    ],
    "originalTextEn": "One mistake I often see is that people confuse the process for the goal. The goal is not to fill up a form, or to send an email. That's just a step in the process... Clarifying what the goal is focuses you and Grok Bot on the end result, so bots can figure out how to make the process more efficient.\n\nUse voice dictation and brain dump everything: steps you take, what you watch out for, apps/tools used, how you verify work was done right, where you get inputs & feedback. Ask it to restate before executing.\n\nCross-reference data across tools with unique & consistent IDs (customer ID, email, order number). Convert polling routines to event-based routines so bots only wake when needed!",
    "translatedTextZh": "人们做自动化最常犯的错，就是**把“流程”当成了“目标”**。填表单、发邮件都不是目标，那只是实现目标的一个步骤。先把最终业务目标说透，Bot 甚至能帮你设计出比你原先更高效的流程。\n\n具体 5 步走：\n1. **目标先行**：让 Bot 为目标负责，说不清目标就让它反过来采访你；\n2. **10 分钟语音口述倾倒**：别管逻辑顺不顺，直接语音把你平时怎么干、留意哪些坑、用什么软件、怎么验对错、去哪看反馈一股脑讲给它，并在它动手前要求它用简单语言复述确认；\n3. **挖出隐性知识**：你做熟了觉得理所当然的规则，Bot 并不知道，用“逐题反问 Prompt”让它一步步把盲区问出来；\n4. **打通数据与唯一 ID**：给它权限看结果反馈（邮件/评论/工单），用统一 ID（邮箱、订单号等）串起多系统数据，让它自我改进；\n5. **事件驱动唤醒**：让 Bot 把定时巡检改成事件驱动（Event-based），只在邮件/消息/事件发生时才唤醒执行。",
    "tags": [
      "Grok Bot",
      "Automation",
      "Voice Dictation",
      "Routines",
      "Onboarding"
    ]
  },
  {
    "id": "2107527180263829827",
    "title": "自动化发版与 QA Fuzz 流水线：发布经理 Bot + 工程师 Bot + 10+ 并发测试蜂群",
    "titleEn": "Automated Release & QA Pipeline: Release Manager Bot + Engineer Bot + Fuzz Swarm",
    "scenario": "设计跨角色的发布、回归测试与缺陷分诊自动化工作流时。",
    "scenarioEn": "Architecture blueprint for delegating release cuts, contributor notifications, multi-agent UI fuzzing, and hotfix dispatch to team bots.",
    "category": "agent-workflow",
    "source": "poteto",
    "inPotetoHandbook": true,
    "author": "@poteto",
    "date": "2026-10-06",
    "url": "https://x.com/poteto/status/2107527180263829827",
    "isOneLiner": false,
    "originalLang": "en",
    "promptZh": "`@poteto` 把整套发版与 QA 交给两个分工明确的 Slack Team Bot：`sandcastle`（发布经理）先跑干跑检查，私信通知所有涉及的 PR 作者确认有无阻塞，然后拉起构建并用 10+ 个带验证技能与 Feature Map 的 Agent 组成自动化 Fuzz Swarm（一部分按路径测，一部分当 Chaos Monkey 随机乱点对比上个稳定版）；一旦发现 P2 新缺陷，人只需在群里 `@sandcastle` 转给工程师 Bot `@poteto` 自动开 Project 修复并 cherry-pick 进发布分支。",
    "promptEn": "Uses two specialized Slack team bots: `sandcastle` (release manager) runs cuts, DMs PR authors, triggers builds, and launches a 10+ agent `/swarm` fuzz (directed + chaos monkey) against the prior version; when new regressions appear, `poteto` (engineer bot) spins up a Project to triage, fix, and cherry-pick.",
    "summaryZh": "`@poteto` 把整套发版与 QA 交给两个分工明确的 Slack Team Bot：`sandcastle`（发布经理）先跑干跑检查，私信通知所有涉及的 PR 作者确认有无阻塞，然后拉起构建并用 10+ 个带验证技能与 Feature Map 的 Agent 组成自动化 Fuzz Swarm（一部分按路径测，一部分当 Chaos Monkey 随机乱点对比上个稳定版）；一旦发现 P2 新缺陷，人只需在群里 `@sandcastle` 转给工程师 Bot `@poteto` 自动开 Project 修复并 cherry-pick 进发布分支。",
    "summaryEn": "Uses two specialized Slack team bots: `sandcastle` (release manager) runs cuts, DMs PR authors, triggers builds, and launches a 10+ agent `/swarm` fuzz (directed + chaos monkey) against the prior version; when new regressions appear, `poteto` (engineer bot) spins up a Project to triage, fix, and cherry-pick.",
    "blocks": [],
    "images": [
      "assets/images/2107527180263829827_0.jpg",
      "assets/images/2107527180263829827_1.jpg"
    ],
    "externalLinks": [
      {
        "label": "Automated Release & QA Post",
        "url": "https://x.com/poteto/status/2107527180263829827"
      }
    ],
    "originalTextEn": "i just automated our release and QA process!\nusing Grok Bot i made two Team Bots: sandcastle, my release manager, and poteto, my engineer bot. i added them to Slack and made a new channel for managing releases.\n\nfirst i tell sandcastle that i want to do a cut. it'll DM all the contributors with links to their PRs so they know what goes in the next release and can DM the bot back if they have any blockers or objections.\n\nsandcastle then kicks off the build, watches it automatically, and starts up an automated fuzz swarm. usually this is 10+ agents running on Grok 4.7 xhigh to run the build, click around and use it like a real user (using our verification skills and feature map), some are directed while a few are \"chaos monkey\" clicking things randomly to see what breaks.\n\nwhenever it finds an issue, i tell it to @ mention my engineer bot poteto, to spin up a Cursor Project to own triaging and fixing all the high pri issues. depending on the severity i may ask it to cherry pick the fix into our release branch and cut a patch release, or if it's a pre-existing issue i still fix it but include in the next release instead.",
    "translatedTextZh": "我刚刚把发版和 QA 全流程自动化了！在 Slack 里放了两个分工明确的 Team Bot：`sandcastle`（发布经理）和 `poteto`（工程师）：\n1. 我对 `sandcastle` 说要切一个发布版，它会先跑 dry run，并**自动私信每一位涉及本次发布的 PR 作者**附上链接，有阻塞可以直接回复它；\n2. 打包完成后，`sandcastle` 自动拉起一个 **10+ Agent 的 Fuzz 测试蜂群**，利用我们的验证技能和 Feature Map 像真实用户一样点击体验（部分按主链路测，部分充当 Chaos Monkey 随机乱点，并跟上个稳定版本对照），汇报新引入的 P2/P3 问题；\n3. 发现新回归问题后，我只需在群里让 `sandcastle` 艾特工程师 Bot `poteto`，后者就会自动拉起一个 Project 分诊修复高优问题，决定 cherry-pick 进发版分支打补丁还是留到下一版。",
    "tags": [
      "Release",
      "QA",
      "Fuzz Swarm",
      "Multi-Bot",
      "Slack"
    ]
  },
  {
    "id": "2058975157503570132",
    "title": "无人值守 Bug 修复流水线（Benny）：分诊 -> 云端双次复现录屏 -> 人类卡点 -> 修复 PR",
    "titleEn": "Self-Running Bug Maintenance Loops (Benny): Triage -> 2x Repro -> Human Gate -> Fix PR",
    "scenario": "想在 Slack 反馈频道搭一套从用户吐槽自动走到带视频修复 PR 的全链路流水线时。",
    "scenarioEn": "Blueprint for chaining event-triggered Triage, Cloud Repro, and Fix automations where every stage can 'stop the line'.",
    "category": "agent-workflow",
    "source": "poteto",
    "inPotetoHandbook": true,
    "author": "@poteto",
    "date": "2026-05-25",
    "url": "https://x.com/poteto/status/2058975157503570132",
    "isOneLiner": false,
    "originalLang": "en",
    "promptZh": "综合两篇长文中的 `Benny` 维护流水线设计：1）**Triage** 看附件截图/视频、查版本号/查重/Git 历史后判真伪；2）**Repro** 在云端真机上按同路径**必须连续稳定复现两次**并录好视频截图，若发现已有 PR 修好就直接回复关闭；3）**人类卡点**——修之前先留出时间窗让人类驳回误判；4）**Fix** 基于温热构建写测试、给最小证明修法、附前后对比视频提 Draft PR。最核心原则：**每一环都有权拉响“安灯停线（Stop the Line）”**，防止垃圾流向下一环。",
    "promptEn": "Benny maintenance loop architecture: (1) Triage attachments & history, (2) Cloud Repro must hit the exact broken state twice and attach video (or detect existing fix PRs), (3) Human checkpoint before fixing, (4) Fix on warm build and open draft PR with before/after video. Crucially, every stage can stop the line.",
    "summaryZh": "综合两篇长文中的 `Benny` 维护流水线设计：1）**Triage** 看附件截图/视频、查版本号/查重/Git 历史后判真伪；2）**Repro** 在云端真机上按同路径**必须连续稳定复现两次**并录好视频截图，若发现已有 PR 修好就直接回复关闭；3）**人类卡点**——修之前先留出时间窗让人类驳回误判；4）**Fix** 基于温热构建写测试、给最小证明修法、附前后对比视频提 Draft PR。最核心原则：**每一环都有权拉响“安灯停线（Stop the Line）”**，防止垃圾流向下一环。",
    "summaryEn": "Benny maintenance loop architecture: (1) Triage attachments & history, (2) Cloud Repro must hit the exact broken state twice and attach video (or detect existing fix PRs), (3) Human checkpoint before fixing, (4) Fix on warm build and open draft PR with before/after video. Crucially, every stage can stop the line.",
    "blocks": [],
    "images": [],
    "externalLinks": [
      {
        "label": "Benny Example Automation Skills (GitHub)",
        "url": "https://github.com/cursor/plugins/tree/main/pstack/automations/benny"
      },
      {
        "label": "How I Use Cursor (X Article)",
        "url": "https://x.com/poteto/status/2058975157503570132"
      }
    ],
    "originalTextEn": "Triage -> Repro -> Human checkpoint -> Fix.\n1. Triage downloads attachments (screenshots/videos), deduces the feature, checks version, duplicates, and code/history. Leaves a ticket & handoff.\n2. Repro opens a real build in the cloud, follows the reporter's path, must hit the exact broken state TWICE, and captures screenshots and video. It also checks open PRs to see if one already fixes it.\n3. Before fix starts, the thread stays open for humans to correct or reject the repro.\n4. Fixing picks up the warm build & evidence, writes a test, runs before/after traces or videos, and opens a draft PR.\n\nOne key aspect of building trustworthy loops is that every stage can stop the line: triage can decide it's expected behavior, repro can fail to reproduce, fixer can decide it's too risky. Keeping bad work from flowing downstream is huge. Example automation skills open-sourced under pstack/automations/benny.",
    "translatedTextZh": "软件维护自动化流水线 `Benny` 的 4 段式架构：\n1. **自动分诊（Triage）**：解析反馈里的图片/视频附件，结合近期 Git 变更、Slack 记录和产品文档判断这是不是真 Bug；\n2. **云端复现（Repro）**：拿到清晰步骤后在云端真机上按路径操作，**必须连续两次稳定撞出同一故障并录屏截图**才算有效；同时还会顺便扫一眼在途 PR，看是不是已经有人修好了；\n3. **人类确认卡点**：正式改代码前先在 Slack 留窗口给人类否定或纠偏；\n4. **带证修复（Fix）**：复用已经预热好的构建环境，先写失败测试，修完再录前后对比视频/CPU Trace，最后提 Draft PR。\n\n最关键的设计：**每个阶段都有权“停线（Stop the Line）”**——分诊判定属于预期行为、复现失败、修复风险过高都会直接终止流水线，防止错误流向下游造成更大浪费。",
    "tags": [
      "Maintenance",
      "Benny",
      "Triage",
      "Cloud Repro",
      "Stop the Line"
    ]
  },
  {
    "id": "2127626859857002670",
    "title": "28 人 + 2.2 万个 Agent 69 天重写 Cursor：多人协作 Project 真实数据",
    "titleEn": "Rewriting Cursor in 69 Days: 28 Humans, ~22K Agents, 8,851 PRs in One Multiplayer Project",
    "scenario": "了解前沿研发团队如何在一个共享 Multiplayer Project 里用 Agent 24 小时接力交付大型产品重写。",
    "scenarioEn": "Real telemetry from rewriting Cursor into Grok Build inside a single shared multiplayer Project.",
    "category": "agent-workflow",
    "source": "poteto",
    "inPotetoHandbook": true,
    "author": "@poteto",
    "date": "2026-12-01",
    "url": "https://x.com/poteto/status/2127626859857002670",
    "isOneLiner": false,
    "originalLang": "en",
    "promptZh": "Grok Build 团队在短短 ~6 周至 69 天内基于 Dune 框架彻底重写桌面端并带到 Web（速度提升 3~10 倍、内存更省）。内部统计显示：单一 Multiplayer Project 里共有 28 位人类协作者发了 9,471 条消息，撬动了 21,971 个 Agent（含 9,795 个子 Agent）、23.3 万轮对话（平均每条人话触发 25 轮 Agent 执行）、560 万次工具调用、开出 8,851 个 PR（合入超 3,504 个），且凌晨 5 点低谷仍有 5,304 轮/小时在持续运转。",
    "promptEn": "Grok Build rewrote Cursor from scratch in ~6 weeks on top of the Dune client framework (3–10x faster, lower memory). Telemetry from 69 days in one multiplayer Project: 28 humans sent 9,471 messages -> 21,971 agents -> 233K turns (25x leverage) -> 5.6M tool calls -> 8,851 PRs opened, running 24/7.",
    "summaryZh": "Grok Build 团队在短短 ~6 周至 69 天内基于 Dune 框架彻底重写桌面端并带到 Web（速度提升 3~10 倍、内存更省）。内部统计显示：单一 Multiplayer Project 里共有 28 位人类协作者发了 9,471 条消息，撬动了 21,971 个 Agent（含 9,795 个子 Agent）、23.3 万轮对话（平均每条人话触发 25 轮 Agent 执行）、560 万次工具调用、开出 8,851 个 PR（合入超 3,504 个），且凌晨 5 点低谷仍有 5,304 轮/小时在持续运转。",
    "summaryEn": "Grok Build rewrote Cursor from scratch in ~6 weeks on top of the Dune client framework (3–10x faster, lower memory). Telemetry from 69 days in one multiplayer Project: 28 humans sent 9,471 messages -> 21,971 agents -> 233K turns (25x leverage) -> 5.6M tool calls -> 8,851 PRs opened, running 24/7.",
    "blocks": [],
    "images": [
      "assets/images/2127626859857002670_0.jpg",
      "assets/images/2127626859857002670_1.jpg"
    ],
    "externalLinks": [
      {
        "label": "Grok Build Rewrite Telemetry",
        "url": "https://x.com/poteto/status/2127626859857002670"
      },
      {
        "label": "We rewrote Cursor from scratch",
        "url": "https://x.com/poteto/status/2127474814063645003"
      }
    ],
    "originalTextEn": "we rewrote cursor from scratch! @paulr_co had the crazy idea to do this and quickly spun up a swarm of agents in Projects to singlehandedly build a proof of concept a few months ago. it reuses the same client framework grok bot is built on (dune), so agents were able to make quick work of rewriting it all on top of great agent foundations. it took roughly 6 weeks from inception to full parity, with the rest of the team jumping in via multiplayer Projects.\n\nInside the Grok Build Rewrite (Sep 23 - Nov 30, 2026, 69 days, 1 multiplayer Project):\n- 28 humans, 9,471 human messages\n- 21,971 agents spawned (12,176 agents + 9,795 subagents)\n- 233K agent turns (25x agent turns per human message)\n- 5.6M tool calls\n- 8,851 PRs opened (at least 3,504 merged)\n- 24/7: never below 5.3K turns in any hour (1,010 active agents on busiest day)",
    "translatedTextZh": "我们从零重写了 Cursor（现 Grok Build）！最初由一位同事在 Projects 里拉起一批 Agent 做出 PoC，接着借助 Grok Bot 同源客户端框架（Dune）的良好基础设施，只用约 6 周就实现功能对齐并由全队在多人协作 Project 里打磨上线（速度提 3~10 倍、内存更低）。\n\n**69 天真实工程数据（单个多人协作 Project）：**\n• 28 位人类发了 9,471 条消息 -> 撬动 **21,971 个 Agent**；\n• **23.3 万轮** Agent 执行（平均每条人类指令驱动 **25 轮**自主运转）、560 万次工具调用；\n• 打开 **8,851 个 PR**（至少合入 3,504 个）；\n• 真正 24/7 不停机：哪怕凌晨 5 点低谷期，每小时也有超过 5,300 轮 Agent 在工作。",
    "tags": [
      "Multiplayer Projects",
      "Scale",
      "Grok Build",
      "Benchmark"
    ]
  },
  {
    "id": "nt-010-project-owner",
    "title": "让模型当项目 Owner：只给终点，不微操过程",
    "scenario": "使用顶尖模型做产品设计、界面重构或复杂编程，希望突破自己审美和方案上限时",
    "category": "next-token",
    "source": "next-token",
    "sourceDetail": "Next Token Weekly #010 · 16 / 让模型当项目 Owner，重新检查旧 Skill",
    "author": "杨攀 · Next Token #010",
    "date": "2026-11-16",
    "url": "https://nexttoken.tv/weekly/010/transcript",
    "isOneLiner": true,
    "originalLang": "zh",
    "promptZh": "你是这个项目与代码库的唯一 Owner，这个作品属于你，而不是在替我执行需求。\n我只提供最终目标（终点）：[描述核心目标与目标用户]。\n实现路径、架构选型、交互细节与视觉审美全部由你自主决定，请按你心目中最高品味、最完整的标准来设计和交付，不要受限于常规保守做法。",
    "promptEn": "",
    "why": "杨攀在 #010 分享：当顶尖模型（如 Fable 5.2 / Opus 5.5 级）审美与架构能力已高于普通用户时，以“甲方派活”方式微操过程会锁死上限；把项目所有权交还模型、只对齐终点，产出质量能大幅跃升。",
    "tags": [
      "Next Token",
      "一句话",
      "Owner",
      "放权",
      "杨攀"
    ]
  },
  {
    "id": "nt-015-generalize-fix",
    "title": "修 Bug 防“头痛医头”必加尾句：包括但不限于全局泛化",
    "scenario": "在页面、3D 场景或代码中只举了 3–5 个典型缺陷，不想 AI 只打单点补丁时",
    "category": "next-token",
    "source": "next-token",
    "sourceDetail": "Next Token Weekly #015 · 06 / 从一块地毯到土狼时间，怎么说清哪里不对",
    "author": "歸藏 · Next Token #015",
    "date": "2026-12-20",
    "url": "https://nexttoken.tv/weekly/015/transcript",
    "isOneLiner": true,
    "originalLang": "zh",
    "promptZh": "以上列出的几个问题仅为举例，「包括但不限于」这些问题。我不是只让你单点修这几处——请你先抽象出根因，在全局代码与复用的同类组件/场景中全面排查并一次性彻底修干净。",
    "promptEn": "",
    "why": "歸藏在 #015 总结：用户不可能把所有问题穷尽，而 AI 默认只会老老实实修你点名的那一处；在反馈末尾补上“包括但不限于、排查同类根因全局修复”，能直接把修复行为拉齐到资深工程师水准。",
    "tags": [
      "Next Token",
      "一句话",
      "修Bug",
      "全局排查",
      "歸藏"
    ]
  },
  {
    "id": "nt-010-search-best-practice",
    "title": "「先搜索行业最佳实践，再动手」：用外部共识拉高审美与手感",
    "scenario": "启动新 UI 设计、复杂功能开发，或遇到 AI 凭直觉拿捏不准的领域（如动作打击感）时",
    "category": "next-token",
    "source": "next-token",
    "sourceDetail": "Next Token Weekly #010 · 17 / Carbon 体验与最佳实践检索",
    "author": "向阳乔木 & 橘子 · Next Token #010",
    "date": "2026-11-16",
    "url": "https://nexttoken.tv/weekly/010/transcript",
    "isOneLiner": true,
    "originalLang": "zh",
    "promptZh": "在开始写代码或出设计稿之前，先联网搜索当前领域口碑最好的头部产品（如海外标杆产品）与主创公开分享的「行业最佳实践」，提炼 3–5 条可落地标准对齐后再动手实现。",
    "promptEn": "",
    "why": "向阳乔木在 #010 点破：“搜索”负责扩充静态权重之外的一手参考，“最佳实践”则锚定行业共识的美好；橘子靠让 AI 打开浏览器扒 Craft、Linear 等海外标杆，直接做出超越原设计师的界面。",
    "tags": [
      "Next Token",
      "一句话",
      "最佳实践",
      "搜索",
      "向阳乔木",
      "橘子"
    ]
  },
  {
    "id": "nt-007-10x-wish-coding",
    "title": "「十倍约束 + 许愿式编程」：倒逼 AI 跳出平庸微调",
    "scenario": "做性能优化、包体压缩或解决工程瓶颈，AI 只在旧方案里小修小补时",
    "category": "next-token",
    "source": "next-token",
    "sourceDetail": "Next Token Weekly #007 · 17 / 不用守着电脑：边做边改，只说自己要什么",
    "author": "橘子 & 歸藏 · Next Token #007",
    "date": "2026-10-26",
    "url": "https://nexttoken.tv/weekly/007/transcript",
    "isOneLiner": true,
    "originalLang": "zh",
    "promptZh": "我只要最终结果，不干预你的实现路径。当前状态：[如耗时 10 秒 / 包体 100MB]；请按「十倍极限约束」重构，直接优化到 [如 0.2 秒以内 / 8MB 以内]，且不牺牲核心体验。请跳出常规微调，从底层架构或管线重新找最优解。",
    "promptEn": "",
    "why": "橘子在 #007 分享：把 AI 当作智商高你 20 点的专家，别说“10 秒优到 5 秒”，直接要“优到 0.2 秒”；歸藏在 #010 同样靠 10MB 平台硬约束，让模型把 100 多兆 3D 游戏极限压缩到 8MB。",
    "tags": [
      "Next Token",
      "一句话",
      "十倍约束",
      "许愿编程",
      "橘子",
      "歸藏"
    ]
  },
  {
    "id": "nt-011-full-repo-blindspot",
    "title": "百万上下文「全库盲区诊断」空会话提示词",
    "scenario": "维护复杂多模块项目，感觉陷入视野盲区、不知道下一步最高杠杆改动在哪时",
    "category": "next-token",
    "source": "next-token",
    "sourceDetail": "Next Token Weekly #011 · 20 / 全库通读寻找开发者忽视的盲区",
    "author": "杨攀 · Next Token #011",
    "date": "2026-11-21",
    "url": "https://nexttoken.tv/weekly/011/transcript",
    "isOneLiner": true,
    "originalLang": "zh",
    "promptZh": "请先完整通读本仓库的全部代码与架构（不要只看局部文件）。在理解现有工程边界后，不要列举琐碎流水账建议，直接指出：当前项目「最该优先解决或推进」的 1–3 个核心问题，以及开发者最容易忽视的架构/产品盲区，并给出判断依据与落地方案。",
    "promptEn": "",
    "why": "杨攀在 #011 实测：用具备真 100 万上下文且中段检索不衰减的模型开一个全新空会话通读全库，往往能跳出作者惯性视角，一眼揪出真正致命的忽视盲区。",
    "tags": [
      "Next Token",
      "一句话",
      "长上下文",
      "代码审查",
      "杨攀"
    ]
  },
  {
    "id": "nt-015-mckinsey-100",
    "title": "「麦肯锡 100 行业黑话 + 标杆对标」跨行咒语升级法",
    "scenario": "跨行做网页、游戏或视频剪辑，觉得效果不对劲却说不出专业词来精准调动模型时",
    "category": "next-token",
    "source": "next-token",
    "sourceDetail": "Next Token Weekly #015 · 06 / 从一块地毯到土狼时间，怎么说清哪里不对",
    "author": "向阳乔木 & 杨攀 · Next Token #015",
    "date": "2026-12-20",
    "url": "https://nexttoken.tv/weekly/015/transcript",
    "isOneLiner": false,
    "originalLang": "zh",
    "promptZh": "【第一步：100 个行业黑话速通（武装咒语词库）】\n我要进入 [目标领域，如：网页交互 / 平台跳跃游戏手感 / 综艺风剪辑]，请整理该领域最核心、最能精准调动专业效果的 100 个专业术语/行业黑话（如游戏里的 Coyote Time 土狼时间、剪辑里的花字与节奏反转），按维度分类，每个词配一句大白话解释和适用场景，做成可检索的网页卡片供我速查。\n\n【第二步：标杆产品精准锚定（替代空泛的“做最好”）】\n接下来我要做 [具体产品]，请重点对标行业体验最顶尖的 2–3 个标杆：[标杆 A] 和 [标杆 B]（如做阅读器对标 iBooks、Readwise）。先拆解它们的核心交互与细节标准，再结合以上专业术语将作品对齐到这一水准。",
    "promptEn": "",
    "why": "大模型早已内化各行业最优解，但大白话（“做最好”“手感有点僵”）难以命中对应潜空间；先用“100 黑话”补齐精准专业词汇，再用 2–3 个具体标杆锚定审美基线，能瞬间解锁专家级产出。",
    "tags": [
      "Next Token",
      "行业黑话",
      "标杆对标",
      "跨行创作",
      "向阳乔木",
      "杨攀"
    ]
  },
  {
    "id": "nt-012-zero-constraint-polish",
    "title": "「零技术限制」放权打磨提示词，激发模型主动补齐杀手级功能",
    "scenario": "产品基础功能已跑通，自己想不出还能怎么拔高体验与产品价值时",
    "category": "next-token",
    "source": "next-token",
    "sourceDetail": "Next Token Weekly #012 · 04 / Opus 5.6、黎曼猜想与文明升维",
    "author": "向阳乔木 · Next Token #012",
    "date": "2026-11-30",
    "url": "https://nexttoken.tv/weekly/012/transcript",
    "isOneLiner": true,
    "originalLang": "zh",
    "promptZh": "当前产品的基础功能已经完成，请站在顶级产品经理与设计师的视角自主审视现有体验并继续打磨迭代：让它更好看、更易用、更有实用价值。不预设具体功能清单或技术限制，直接构思并实现你认为最能提升产品上限的高价值细节。",
    "promptEn": "",
    "why": "向阳乔木在 #012 实战：做完网页后只给了这句放权指令，模型自主构思出“勾选 Logo 一键生成 Homebrew 安装脚本”的超预期杀手级功能；不微操过程反而能释放模型的产品级想象力。",
    "tags": [
      "Next Token",
      "一句话",
      "自主迭代",
      "产品打磨",
      "向阳乔木"
    ]
  },
  {
    "id": "nt-007-what-to-learn",
    "title": "「什么值得学」高 ROI 技能发掘元提示词",
    "scenario": "想在某个工作或生活领域快速筛选“学得快、规则可复用、每周都能用上”的高杠杆技能时",
    "category": "next-token",
    "source": "next-token",
    "sourceDetail": "Next Token Weekly #007 · 14 / 什么值得学：向 AI 提问与真实的人际交流",
    "author": "向阳乔木 · Next Token #007",
    "date": "2026-10-26",
    "url": "https://nexttoken.tv/weekly/007/transcript",
    "isOneLiner": false,
    "originalLang": "zh",
    "promptZh": "请聚焦在 [目标领域，如：编程提效 / 日常办公 / 内容创作 / 个人财务]，为我筛选 10 个最高 ROI 的实用技能。入选必须同时满足 4 条硬标准：\n1. 规则可复用：底层是一套可重复利用的规则体系，而非死记硬背的零散技巧；\n2. 高衍生性：掌握核心规则后，能衍生迁移出多种不同用法和场景；\n3. 极低学习成本：花极少时间（几十分钟到半天）即可入门上手；\n4. 高频复利：在真实工作/生活中每周至少能用上一次（类似正则表达式、快捷键）。\n请按「技能名 / 一句话核心规则 / 预计耗时 / 每周高频场景 / 入门第一步」输出。",
    "promptEn": "",
    "why": "向阳乔木在 #007 分享：这是他连续追问 AI 五轮后由模型反向提炼出的筛选元标准，精准剔除了“听起来高级但用不上”或学习曲线过陡的知识，他直接据此做出了「什么值得学」专题站。",
    "tags": [
      "Next Token",
      "学习方法",
      "高ROI",
      "元提示词",
      "向阳乔木"
    ]
  },
  {
    "id": "nt-012-slim-harness",
    "title": "模型跨代升级必做 Routine：删掉 90% 旧文档与过时 Skill，AGENTS.md 压到一页纸",
    "scenario": "模型大版本升级后，发现套用老项目里写满规矩的 AGENTS.md 或旧 Skill 反而效果变差时",
    "category": "next-token",
    "source": "next-token",
    "sourceDetail": "Next Token Weekly #004 / #010 / #012 / #015 四位主理人长期共识",
    "author": "歸藏 & 杨攀 & 橘子 · Next Token #012",
    "date": "2026-11-30",
    "url": "https://nexttoken.tv/weekly/012/transcript",
    "isOneLiner": false,
    "originalLang": "zh",
    "promptZh": "请以当前最新模型的能力边界，审计我项目中的 AGENTS.md、历史交接文档与本地 Skills：\n1. 识别并列出所有「为弥补上一代模型短板」而写的保姆式步骤、冗余规则与过度防御性约束（目标砍掉 80%–90% 历史废话）；\n2. 严格保留三类真正不可推导的资产：个人审美偏好（Encoded Preference）、已调研沉淀的专属事实资料、以及外部工具/CLI 的准确说明书；\n3. 将最终的 AGENTS.md 压缩到「一页屏幕即可完整看完」的长度，并说明每一处删改理由。",
    "promptEn": "",
    "why": "歸藏把老项目 26 万行交接文档和旧 Harness 删掉 90%、只留一页纸 AGENTS.md 后效率飙升；杨攀与橘子也在 #010/#015 印证：旧 Skill 对新一代强模型常构成负向约束，定期用新模型给旧 Skill 做减法是必做 Routine。",
    "tags": [
      "Next Token",
      "AGENTS.md",
      "Skill瘦身",
      "最佳实践",
      "歸藏",
      "杨攀"
    ]
  },
  {
    "id": "nt-013-three-stage-models",
    "title": "三阶段多模型「规划—执行—核验」黄金分工工作流",
    "scenario": "开发中大型功能，既想吃满顶级模型的架构品味，又想控制 Token 成本和执行速度时",
    "category": "next-token",
    "source": "next-token",
    "sourceDetail": "Next Token Weekly #013 · 06 / 编程工具洗牌、多模型分工与 ChatGPT 四周年",
    "author": "歸藏 & 向阳乔木 & 杨攀 · Next Token #013",
    "date": "2026-12-07",
    "url": "https://nexttoken.tv/weekly/013/transcript",
    "isOneLiner": false,
    "originalLang": "zh",
    "promptZh": "【三阶段多模型协作分工】\n1. 规划阶段（最强推理/审美模型，纯对话极省 Token）：\n「我们要实现 [目标功能]，先不要写大段代码。请和我对齐产品思路、边界与潜在隐患，最终输出一份结构清晰、可直接交给执行模型落地的 Plan 文档。」\n\n2. 执行阶段（高性价比 / 高速度 / 强服从“工兵”模型）：\n「严格按这份 Plan 文档逐步实现代码，不擅自删减需求、不偷懒，完成后自测跑通。」\n\n3. 核验阶段（强工程力审查模型）：\n「对照最初的 Plan 逐项审查本次改动，重点排查逻辑 Bug、架构退化与边界遗漏，直接给出精确修复。」",
    "promptEn": "",
    "why": "四位主理人在 #013 总结的帕累托最优实践：顶级模型纯聊天定 Plan 消耗极少却决定了天花板；把重体力编码交给便宜、快速、不偷懒的执行模型，最后由强工程模型核验兜底，质量与成本兼得。",
    "tags": [
      "Next Token",
      "多模型分工",
      "Plan",
      "最佳实践",
      "歸藏",
      "向阳乔木"
    ]
  },
  {
    "id": "nt-015-persistent-start",
    "title": "「节点标准 + 质量门禁 + 固定会话复用」一键启动持续模式",
    "scenario": "每周/每日重复的多步骤复杂生产流（剪播客、精校字幕、多平台发布），想一句话跑完时",
    "category": "next-token",
    "source": "next-token",
    "sourceDetail": "Next Token Weekly #015 · 02 / 一句「启动」，能剪完一期播客吗？",
    "author": "杨攀 · Next Token #015",
    "date": "2026-12-20",
    "url": "https://nexttoken.tv/weekly/015/transcript",
    "isOneLiner": false,
    "originalLang": "zh",
    "promptZh": "请你以「持续模式」执行本工作流。我只需将原始素材放到约定目录并输入「启动」：\n1. 按既定流程节点推进，每个节点必须通过对应的质量门禁（如自动列出疑似听错/口癖清单，拿不准的调用多模态回听原音核对），未过门禁不得进入下一环；\n2. 遇到必须人工拍板的节点（如专有名词/最终审核）主动暂停叫我；在我审核期间，并行推进无依赖的其他子任务，不要空等；\n3. 涉及长期重复的子任务（如各平台分发、数据冷备）不要新建匿名会话，直接复用配置中绑定的历史专属会话 ID，持续继承上下文经验。",
    "promptEn": "",
    "why": "杨攀在 #015 实操剪播客的终极形态：用明确节点标准 + 自动门禁守住下限，人工只在关键断点拍板并让 Agent 趁机并行，再靠固定会话 ID 避免每次失忆，把几十轮催促压缩成一句「启动」。",
    "tags": [
      "Next Token",
      "持续模式",
      "质量门禁",
      "会话复用",
      "杨攀"
    ]
  },
  {
    "id": "nt-009-unified-context",
    "title": "跨 Agent 个人上下文收口：唯一仓库 + 双 Markdown 索引 + 临时看板",
    "scenario": "同时用多个 AI 工具，经常忘记在哪聊过、项目散落各地且担心换工具丢失记忆资产时",
    "category": "next-token",
    "source": "next-token",
    "sourceDetail": "Next Token Weekly #009 · 02 / Agent 与个人上下文（含 #006 项目索引）",
    "author": "歸藏 & 向阳乔木 · Next Token #009",
    "date": "2026-11-09",
    "url": "https://nexttoken.tv/weekly/009/transcript",
    "isOneLiner": false,
    "originalLang": "zh",
    "promptZh": "【跨 Agent 上下文统一收口规范】\n1. 唯一资产库（SSOT）：把所有 Agent 的对话结论、复盘与产出统一回流到我掌控的开放仓库（如 GitHub Markdown 仓库 + 异地备份），不把核心上下文锁死在单一封闭产品内。\n2. 极简双 Markdown 索引：\n   - `memory.md`：沉淀跨工具决策偏好、可复用组件与踩坑记录；\n   - `projects-map.md`：记录全部本地/云端项目的路径与职责映射，让主入口 Agent 自己按图索骥，免去人肉切窗口。\n3. 用“一次性临时看板”替代常驻管理后台：需要全局看进度时，直接指令「基于当前仓库状态临时生成一个可视化看板，看完即弃」。",
    "promptEn": "",
    "why": "AI 产品更迭极快，唯一有长期复利的是你自己的 Context；歸藏与向阳乔木把不同工具按“获取生态上下文的能力”分工，全部回流到双 Markdown 开放库，需要盘点时临时生成看板、用完即删。",
    "tags": [
      "Next Token",
      "个人上下文",
      "SSOT",
      "临时看板",
      "歸藏",
      "向阳乔木"
    ]
  },
  {
    "id": "nt-009-blind-ab-custom",
    "title": "「真实样本 + 匿名盲选三版」私人定制调优闭环",
    "scenario": "做音频降噪消回声、画面调色或文风调优等强主观体感任务，想超越通用商业软件时",
    "category": "next-token",
    "source": "next-token",
    "sourceDetail": "Next Token Weekly #009 · 04 / 软件和游戏网文化与实践",
    "author": "杨攀 & 歸藏 · Next Token #009",
    "date": "2026-11-09",
    "url": "https://nexttoken.tv/weekly/009/transcript",
    "isOneLiner": false,
    "originalLang": "zh",
    "promptZh": "请针对我提供的真实原始样本（[附上音频片段 / 实拍照片 / 原始样稿]）做专属定制优化，不要套用通用默认参数：\n1. 先分析该样本的真实环境特征与具体缺陷（如房间回声频段、光线肤色）；\n2. 专为我这一个场景独立实现 3 套差异化处理方案，并先自跑客观 Benchmark；\n3. 将 3 份产出匿名编号为 A / B / C 交给我（或目标听众/用户）进行「盲测」，不要提前透露各自算法；\n4. 待我盲选出体感最优的版本后，再固化脚本并做精细微调。",
    "promptEn": "",
    "why": "商业软件必须迁就从 3 岁到 70 岁的所有设备环境，只能取折中解；杨攀在 #009 让 AI 针对自己录播环境现场写 3 版降噪让听友盲听选优，既消除先入为主偏见，又做出远超通用软件的定制效果。",
    "tags": [
      "Next Token",
      "盲测",
      "私人定制",
      "闭环调优",
      "杨攀",
      "歸藏"
    ]
  },
  {
    "id": "nt-006-persona-brainstorm",
    "title": "经典人设只做「多视角脑爆」，执行坚决回归单 Agent",
    "scenario": "做产品脑爆需要多元尖锐视角，或在设计 Multi-Agent 时纠结要不要让多个 Bot 群聊干活时",
    "category": "next-token",
    "source": "next-token",
    "sourceDetail": "Next Token Weekly #006 · 12–13 / 影视角色脑爆与多 Agent 内耗陷阱",
    "author": "杨攀 & 橘子 & 歸藏 · Next Token #006",
    "date": "2026-10-19",
    "url": "https://nexttoken.tv/weekly/006/transcript",
    "isOneLiner": false,
    "originalLang": "zh",
    "promptZh": "【脑爆阶段：直接点名公认经典人设，免写冗长人设描述】\n请分别以以下几位经典人物的视角，对我的方案 [简述想法] 做一轮尖锐圆桌挑刺（每人给 3 条最核心的盲区或增量建议，不客套）：\n- 产品极简与审美视角：Steve Jobs\n- 技术架构与工程上限视角：Jeff Dean\n- 品牌定位与传播视角：《广告狂人》Don Draper / 《穿普拉达的女王》Miranda\n\n【执行铁律】\n脑爆收束后立刻解散多角色，把最终方案交给「单个主 Agent」端到端交付；绝不让多 Agent 开会互改内耗 Token，拆分子 Bot 的唯一理由是后台异步并发。",
    "promptEn": "",
    "why": "公认真实/影视人物的特质已沉淀在模型权重里，点名即可零成本激活犀利视角；但正如橘子吐槽的“人类在 AI Native，Agent 却在 Human Native”，多角色干活只会复刻组织内耗，执行必须单人闭环。",
    "tags": [
      "Next Token",
      "Multi-Agent",
      "头脑风暴",
      "并发",
      "杨攀",
      "橘子"
    ]
  },
  {
    "id": "nt-006-anti-slop-video",
    "title": "去 AI Slop 视频流：先审 Markdown 分镜 + 禁纯 SVG + 强搜真实素材",
    "scenario": "用 Agent 自动剪口播视频或做热点科普短片，但成片充满廉价 SVG 动画“AI 味”时",
    "category": "next-token",
    "source": "next-token",
    "sourceDetail": "Next Token Weekly #006 · 11 / 不开电脑做自媒体：分镜、真实素材、剪辑一条龙",
    "author": "歸藏 · Next Token #006",
    "date": "2026-10-19",
    "url": "https://nexttoken.tv/weekly/006/transcript",
    "isOneLiner": false,
    "originalLang": "zh",
    "promptZh": "基于我提供的原始口播视频（A-Roll）或热点素材，请按以下流水线制作成片：\n1. 先输出一份 Markdown 分镜脚本（含文案节奏、每段画面说明与拟配素材清单），等我回复 OK 后再渲染，不要盲做；\n2. 严禁全程用廉价感 SVG 图形敷衍画面！必须主动检索该事件/话题的真实公开新闻图、截图、人物背景资料与质感纹理作为 B-Roll 穿插；\n3. 叙事节奏参考高质量 TED 讲解风格；\n4. 分镜确认后，后台并发剪辑成片并自动触发封面生成，完成后一并交付验收。",
    "promptEn": "",
    "why": "一眼假的矢量 SVG 是 AI 视频被贴上 AI Slop 标签的头号元凶；歸藏在 #006 实测：先用轻量 Markdown 分镜把关方向，再强制引入真实公开图片作 B-Roll，质感立刻跃升到专业人工剪辑水准。",
    "tags": [
      "Next Token",
      "去AI味",
      "视频剪辑",
      "B-Roll",
      "歸藏"
    ]
  },
  {
    "id": "nt-013-audio-video-decouple",
    "title": "音画解耦与视频控场：火柴人录屏垫底 + 影视工程术语 + 图码动效省 98% 成本",
    "scenario": "做多语种翻配、漫剧解说或打斗/运镜视频，不想花冤枉钱盲抽视频模型且动作总飘时",
    "category": "next-token",
    "source": "next-token",
    "sourceDetail": "Next Token Weekly #013 & #014 · 音画解耦降本与视频控场实测",
    "author": "歸藏 & 橘子 · Next Token #013/#014",
    "date": "2026-12-14",
    "url": "https://nexttoken.tv/weekly/014/transcript",
    "isOneLiner": false,
    "originalLang": "zh",
    "promptZh": "【视频控场三件套】\n1. 动作垫底防画面飘：先让编程模型写一段极简前端火柴人打斗/运镜演示并录屏（或找真实动作参考），连同角色/场景/结局参考图一并喂给视频模型。\n2. 写提示词删空泛形容词：全部改为「据实描述肉眼可见的物体与物理动作」+ 精准影视工程术语（景别/推拉摇移跟甩），并按每秒 1–3 个具体动作填满整段时长防模型拖慢；成品偏慢可直接拉 1.2 倍速。\n3. 极致降本（音画解耦）：翻配先让多模态模型把原视频转成带精确时间戳与情绪标记的台词脚本再纯音频生成（省 5–7 倍）；漫剧/解说直接用「静态 PNG + 前端代码动效 + 原生声音模型」替代视频抽卡（5 分钟仅 400 积分 vs 19,000 积分）。",
    "promptEn": "",
    "why": "歸藏与橘子在 #013/#014 实测踩坑总结：视频模型会过滤空泛形容词且抽卡极贵，而“前端火柴人垫动作 + 硬核影视术语 + 音画解耦”既能精准控场，又能把制作成本压低几十倍。",
    "tags": [
      "Next Token",
      "AI视频",
      "音画解耦",
      "降本",
      "歸藏",
      "橘子"
    ]
  },
  {
    "id": "nt-005-refactor-cleanroom",
    "title": "AI 大重构两板斧：单测锁逻辑安全换内核 + 架构蒸馏洁净室重写",
    "scenario": "要把项目迁移到新语言/新底层内核，或参考开源项目理念但脱离原代码与强传染协议时",
    "category": "next-token",
    "source": "next-token",
    "sourceDetail": "Next Token Weekly #005 · 08–10 / 单测换栈、换编辑器内核与洁净室重写",
    "author": "杨攀 & 橘子 · Next Token #005",
    "date": "2026-10-08",
    "url": "https://nexttoken.tv/weekly/005/transcript",
    "isOneLiner": false,
    "originalLang": "zh",
    "promptZh": "【板斧 A：单测锁逻辑，跨语言/换底层内核】\n准备将底层从 [旧内核/语言，如 Milkdown/Canvas] 替换为 [新内核/语言，如 CodeMirror 6/PixiJS]。\n1. 先为现有核心逻辑补齐高覆盖率单元测试，用测试把行为规范完全锁死；\n2. 不要按人类工程师的“一周工期”评估工作量并退缩，你是 AI，请直接规划并分模块一次性完成替换，跑通全部单测。\n\n【板斧 B：参考开源项目但脱离协议/依赖（洁净室重写）】\n先通读参考项目，将其核心架构、交互理念与关键技术点蒸馏导出为独立设计文档 `ARCHITECTURE.md`（不照搬源码）；再完全脱离原项目代码与依赖，仅基于这份设计文档从零重写一套干净实现。",
    "promptEn": "",
    "why": "杨攀与橘子在 #005 实战验证：单测锁死行为规范+纠偏 AI 套用人类工期的保守习惯，能安全完成大规模换栈；“先蒸馏架构文档、再洁净室重写”则能干净吸收开源精华且规避源码照抄与协议传染。",
    "tags": [
      "Next Token",
      "重构",
      "单测锁逻辑",
      "洁净室重写",
      "杨攀",
      "橘子"
    ]
  },
  {
    "id": "nt-003-coldstart-selfcheck",
    "title": "新模型冷启动与跨 Session 全局自检收口",
    "scenario": "第一时间吃透刚发布的新 API/框架，或并行开了太多分支/定时任务想一键盘点收口时",
    "category": "next-token",
    "source": "next-token",
    "sourceDetail": "Next Token Weekly #001 & #003 · 跨 Session 自检与新模型冷启动",
    "author": "杨攀 · Next Token #001/#003",
    "date": "2026-09-21",
    "url": "https://nexttoken.tv/weekly/003/transcript",
    "isOneLiner": false,
    "originalLang": "zh",
    "promptZh": "【场景 A：新模型/SDK 冷启动（防知识过时幻觉）】\n[产品/模型名] 刚刚发布（参考链接：[URL]），超出你原有知识截止期。请先联网通读官方文档、API 签名、定价与能力边界，把调研结果整理落盘为 `docs/<名称>-guide.md`；落盘后再基于该文档和我讨论 3 个落地场景并写可运行原型。\n\n【场景 B：跨 Session / 分支 / 定时任务全局收口】\n请检索你在本项目下的历史 Session、Git Branch、Worktree 和运行日志，整理一份收口清单：哪些分支可合并或清理、哪些 Worktree 已废弃、是否有静默失效的定时任务，定位报错根因并给出修复方案。",
    "promptEn": "",
    "why": "杨攀在 #001/#003 的两大高频起手式：面对全新 API 先强制调研写文档再干活，彻底消灭幻觉；面对凌乱的多线程分支与定时任务，直接让原生 Agent 横向巡检自查，比人肉收口快一个数量级。",
    "tags": [
      "Next Token",
      "冷启动",
      "跨Session自检",
      "Worktree",
      "杨攀"
    ]
  },
  {
    "id": "nt-002-code-first-screenshot",
    "title": "「代码优先 + 截图抽检」替代盲目 GUI 点击，Token 效率飙升",
    "scenario": "让 Agent 做 3D 建模、视频剪辑、精准海报排版等原本依赖 GUI 软件的任务时",
    "category": "next-token",
    "source": "next-token",
    "sourceDetail": "Next Token Weekly #002 · 04–05 / Blender 代码驱动、FFmpeg 剪片与 HTML 排版",
    "author": "歸藏 & 杨攀 · Next Token #002",
    "date": "2026-09-13",
    "url": "https://nexttoken.tv/weekly/002/transcript",
    "isOneLiner": false,
    "originalLang": "zh",
    "promptZh": "请不要通过模拟点击 GUI 界面（Computer Use）来完成本任务，改用「代码优先 + 视觉抽检」工作流：\n1. 直接调用底层可编程接口完成主体构建：3D 建模用 Blender bpy / Godot 脚本，视频剪辑用 FFmpeg，海报/文字网格排版先写精准 HTML/CSS；\n2. 仅在关键成片节点渲染或截图一次，由你对照目标视觉效果做验收微调，避免高频截图点界面浪费 Token 与精度。",
    "promptEn": "",
    "why": "歸藏与杨攀在 #002 对比发现：全靠 GUI 点击每步都要反复截屏推理，慢且极费 Token；让模型写底层脚本（bpy / FFmpeg / HTML）批量执行、只在终点截图抽检验收，效率与可控性成倍提升。",
    "tags": [
      "Next Token",
      "代码优先",
      "FFmpeg",
      "Blender",
      "歸藏",
      "杨攀"
    ]
  },
  {
    "id": "nt-008-geo-ssot",
    "title": "防 AI 幻觉的 GEO 建站法：原子字段化 SSOT + llms.txt + 友链信任网",
    "scenario": "个人或独立开发者希望在 AI 搜索时代确保外部 Agent 准确引用自己，不被封闭平台孤立或曲解时",
    "category": "next-token",
    "source": "next-token",
    "sourceDetail": "Next Token Weekly #008 · 08–09 / GEO 与个人网站建立官方信息源",
    "author": "向阳乔木 & 杨攀 & 歸藏 · Next Token #008",
    "date": "2026-11-02",
    "url": "https://nexttoken.tv/weekly/008/transcript",
    "isOneLiner": false,
    "originalLang": "zh",
    "promptZh": "请帮我搭建一个零服务器成本（GitHub Pages / Cloudflare Pages）的个人/官方静态站，作为我在公网上的 Single Source of Truth（SSOT）：\n1. 事实原子化：将核心公开信息（身份简介、代表作品、官方链接、关键时间线）拆解为像 Excel 字段一样清晰的最小结构化数据块与语义化 HTML，避免模糊修辞，让 AI 爬虫零歧义提取；\n2. Agent 友好入口：在根目录自动生成标准 `llms.txt`（及结构化 Markdown 摘要），方便各类 Personal Agent 直接读取；\n3. 友链信任网：设置与同行/合作伙伴互相认证的友情链接区，提升在 AI 检索中的信源权重。",
    "promptEn": "",
    "why": "三位主理人在 #008 提醒：在封闭 App 反爬、AI 搜索直接给总结的时代，不在开放公网维护一份原子化 SSOT 官网就极易被模型幻觉曲解；零成本静态站 + `llms.txt` + 同行互链是最稳的“To A”信任基建。",
    "tags": [
      "Next Token",
      "GEO",
      "SSOT",
      "llms.txt",
      "向阳乔木",
      "杨攀"
    ]
  }
];
