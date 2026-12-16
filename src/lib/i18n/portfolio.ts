import { writable } from 'svelte/store';

export type PortfolioLanguage = 'en' | 'my' | 'zh-CN';
export const portfolioLanguage = writable<PortfolioLanguage>('my');
export const languageOptions: { value: PortfolioLanguage; label: string }[] = [
	{ value: 'my', label: 'မြန်မာ' },
	{ value: 'en', label: 'English' },
	{ value: 'zh-CN', label: '简体中文' }
];

// English source strings are stable keys. Burmese mode uses MyanEnglish body copy and English display labels; Chinese retains its full localization.
const translations: Record<string, [string, string]> = {
  "Home": [
    "Home",
    "首页"
  ],
  "Journey": [
    "Journey",
    "历程"
  ],
  "Expertise": [
    "Expertise",
    "专业能力"
  ],
  "Work": [
    "Work",
    "作品"
  ],
  "Creator": [
    "Creator",
    "创作"
  ],
  "Toolkit": [
    "Toolkit",
    "技术栈"
  ],
  "Language": [
    "Language",
    "语言"
  ],
  "Motion: on": [
    "Motion: on",
    "动效：开"
  ],
  "Motion: off": [
    "Motion: off",
    "动效：关"
  ],
  "Primary navigation": [
    "Primary navigation",
    "主导航"
  ],
  "Portfolio sections": [
    "Portfolio sections",
    "作品集栏目"
  ],
  "H3IN home": [
    "H3IN home",
    "H3IN 首页"
  ],
  "Beyond my own code.": [
    "Beyond my own code.",
    "不止于代码。"
  ],
  "Hein Min Min Maw / Developer · Creator": [
    "Hein Min Min Maw / Developer · Creator",
    "Hein Min Min Maw / 开发者 · 创作者"
  ],
  "Software engineer, AI engineer, technical lead and content creator. I build software, explore applied AI and turn complex ideas into useful digital experiences.": [
    "Software Engineer, AI Engineer, Technical Lead နဲ့ Content Creator တစ်ယောက်ပါ။ Software တွေ build လုပ်ရတာ၊ AI နဲ့ experiment လုပ်ရတာ၊ Idea တွေကို တကယ်အသုံးဝင်တဲ့ Product တွေအဖြစ် ဖန်တီးရတာ သဘောကျပါတယ်။",
    "软件工程师、AI 工程师、技术负责人及内容创作者。我构建软件、探索 AI 的实际应用，并将复杂的想法转化为实用的数字体验。"
  ],
  "Explore my work ↘": [
    "Explore my work ↘",
    "探索我的作品 ↘"
  ],
  "03 / NEXT": [
    "03 / NEXT",
    "03 / 未来"
  ],
  "02 / ENGINEER": [
    "02 / ENGINEER",
    "02 / 工程师"
  ],
  "01 / CREATOR": [
    "01 / CREATOR",
    "01 / 创作者"
  ],
  "An archive in motion / 001": [
    "An archive in motion / 001",
    "流动的档案 / 001"
  ],
  "A life in layers — personal portfolio": [
    "A life in layers — personal portfolio",
    "多层次的人生 — 个人作品集"
  ],
  "Scroll to explore": [
    "Scroll to explore",
    "滚动探索"
  ],
  "Scroll to the AI exhibit": [
    "Scroll to the AI exhibit",
    "前往 AI 展示区"
  ],
  "Exhibit 01 — AI / Engineering": [
    "Exhibit 01 — AI / Engineering",
    "展区 01 — AI / 工程"
  ],
  "01 / Technical expertise": [
    "01 / Technical expertise",
    "01 / 专业能力"
  ],
  "Engineering with purpose.": [
    "Engineering with purpose.",
    "以目标驱动工程。"
  ],
  "Full-stack software engineering and applied AI, connecting user interfaces, backend systems and real business requirements.": [
    "Full-stack Development နဲ့ Applied AI ပိုင်းမှာ အဓိကလုပ်ဖြစ်ပါတယ်။ UI ကနေ Backend အထိ Business Requirements တွေကို နားလည်ပြီး လက်တွေ့အသုံးချနိုင်တဲ့ System တွေ build လုပ်ပါတယ်။",
    "全栈软件工程与应用 AI，连接用户界面、后端系统和实际业务需求。"
  ],
  "From rules to systems.": [
    "From rules to systems.",
    "从规则到系统。"
  ],
  "I translate ambiguous requirements into clear business rules and technical workflows, connecting domain knowledge with software design.": [
    "Requirements တွေ မရှင်းလင်းတဲ့အခါ Business Rules တွေကို clarify လုပ်ပြီး Team က implement လုပ်လို့ရတဲ့ Technical Workflow အဖြစ် ပြောင်းလဲပေးပါတယ်။ Domain Knowledge နဲ့ Software Design ကို ချိတ်ဆက်တဲ့အပိုင်းပါ။",
    "我将模糊的需求转化为明确的业务规则和技术流程，把领域知识与软件设计相连接。"
  ],
  "Test. Learn. Repeat.": [
    "Test. Learn. Repeat.",
    "测试。学习。迭代。"
  ],
  "Prompt chaining, few-shot examples, directional guidance and evaluation: practical techniques for improving consistency in AI systems.": [
    "Prompt Chaining, Few-shot Examples, Directional Guidance နဲ့ Evaluation တို့ကို သုံးပြီး AI System တွေရဲ့ Output ပို consistent ဖြစ်လာအောင် လုပ်ဖြစ်ပါတယ်။",
    "通过提示链、少样本示例、方向性引导及评估等实用方法，提高 AI 系统输出的一致性。"
  ],
  "AI story steps": [
    "AI story steps",
    "AI 展示步骤"
  ],
  "Step 1: Hackathon": [
    "Step 1: Hackathon",
    "步骤 1：黑客松"
  ],
  "Step 2: Rules": [
    "Step 2: Rules",
    "步骤 2：规则"
  ],
  "Step 3: Evaluation": [
    "Step 3: Evaluation",
    "步骤 3：评估"
  ],
  "Rotating 3D desktop computer with illustrative insurance workflow": [
    "Rotating 3D desktop computer with illustrative insurance workflow",
    "展示保险理赔示意流程的旋转 3D 电脑"
  ],
  "CONCEPT / 01": [
    "CONCEPT / 01",
    "概念 / 01"
  ],
  "01 / Input layer": [
    "01 / Input layer",
    "01 / 输入层"
  ],
  "Evidence": [
    "Evidence",
    "证据"
  ],
  "Policy": [
    "Policy",
    "保单"
  ],
  "Assess the claim against its coverage.": [
    "Assess the claim against its coverage.",
    "根据保障范围评估理赔申请。"
  ],
  "02 / Interpret rules": [
    "02 / Interpret rules",
    "02 / 解读规则"
  ],
  "Read": [
    "Read",
    "阅读"
  ],
  "Clarify": [
    "Clarify",
    "澄清"
  ],
  "Assess": [
    "Assess",
    "评估"
  ],
  "Define intended outcomes first.": [
    "Define intended outcomes first.",
    "先定义预期结果。"
  ],
  "03 / Evaluation": [
    "03 / Evaluation",
    "03 / 评估"
  ],
  "Approve": [
    "Approve",
    "批准"
  ],
  "More info": [
    "More info",
    "补充信息"
  ],
  "Decline": [
    "Decline",
    "拒绝"
  ],
  "evaluate → compare → refine": [
    "evaluate → compare → refine",
    "评估 → 比较 → 优化"
  ],
  "Consistency through iteration.": [
    "Consistency through iteration.",
    "通过迭代提高一致性。"
  ],
  "Illustrative / no client data": [
    "Illustrative / no client data",
    "示意 / 不含客户数据"
  ],
  "● READY": [
    "● READY",
    "● 就绪"
  ],
  "01 / INPUTS": [
    "01 / INPUTS",
    "01 / 输入"
  ],
  "02 / BUSINESS RULES": [
    "02 / BUSINESS RULES",
    "02 / 业务规则"
  ],
  "03 / EVALUATION": [
    "03 / EVALUATION",
    "03 / 评估"
  ],
  "Scroll to rotate / conceptual architecture": [
    "Scroll to rotate / conceptual architecture",
    "滚动旋转 / 架构示意"
  ],
  "Technical leadership": [
    "Technical leadership",
    "技术领导力"
  ],
  "More than writing code.": [
    "More than writing code.",
    "不只是编写代码。"
  ],
  "Technical lead on a multidisciplinary project involving 10+ team members, with responsibilities spanning architecture, requirements, code reviews and delivery.": [
    "Team Member 10+ ပါဝင်တဲ့ Project တစ်ခုမှာ Technical Lead အဖြစ် Architecture Design, Requirements, Code Review နဲ့ Delivery ပိုင်းတွေကို တာဝန်ယူခဲ့ပါတယ်။",
    "担任 10 人以上跨职能项目团队的技术负责人，负责架构、需求、代码审查和交付。"
  ],
  "02 / Leadership experience": [
    "02 / Leadership experience",
    "02 / 领导经验"
  ],
  "Beyond individual code.": [
    "Beyond individual code.",
    "超越个人代码。"
  ],
  "Engineering is also about helping teams build the right systems. Explore the four layers of my technical leadership.": [
    "ကိုယ်တိုင် Code ရေးတာတင်မဟုတ်ဘဲ Team တစ်ခုလုံး သင့်တော်တဲ့ System တွေ build လုပ်နိုင်ဖို့ပါ အရေးကြီးပါတယ်။ Technical Lead အဖြစ် လုပ်ဖြစ်တဲ့ အပိုင်းလေးခုကို ဒီမှာ ကြည့်နိုင်ပါတယ်။",
    "工程也意味着帮助团队构建正确的系统。探索我的四个技术领导维度。"
  ],
  "Build.": [
    "Build.",
    "构建。"
  ],
  "Architecture, code reviews, AI systems and technical decisions.": [
    "System Architecture, Code Review, AI System Development နဲ့ Technical Decision Making ပိုင်းတွေကို လုပ်ပါတယ်။",
    "系统架构、代码审查、AI 系统与技术决策。"
  ],
  "Interpret.": [
    "Interpret.",
    "解读。"
  ],
  "Understand business rules, clarify requirements and translate ambiguity into something the team can build.": [
    "Business Rules တွေကို နားလည်အောင်လုပ်ပြီး မရှင်းလင်းတဲ့ Requirements တွေကို Team က implement လုပ်လို့ရတဲ့ Task တွေအဖြစ် ပြောင်းပေးပါတယ်။",
    "理解业务规则、澄清需求，将模糊的问题转化为团队可实现的方案。"
  ],
  "Lead.": [
    "Lead.",
    "领导。"
  ],
  "Coordinate tasks, align engineers, review results and support technical delivery.": [
    "Task တွေ ခွဲဝေပေးတာ၊ Team နဲ့ align လုပ်တာ၊ Result တွေ review လုပ်တာနဲ့ Technical Delivery ပိုင်းကို support လုပ်ပါတယ်။",
    "协调任务、统一工程团队的目标、审查成果并支持技术交付。"
  ],
  "Deliver.": [
    "Deliver.",
    "交付。"
  ],
  "Manage changing priorities, communicate progress and take ownership of technical decisions.": [
    "ပြောင်းလဲနေတဲ့ Priorities တွေကို manage လုပ်ပြီး Project Progress ကို update ပေးတာ၊ Technical Decisions တွေအတွက် ownership ယူတာတွေ လုပ်ပါတယ်။",
    "管理变化的优先事项、沟通进度，并对技术决策负责。"
  ],
  "03 / Selected achievements": [
    "03 / Selected achievements",
    "03 / 精选成就"
  ],
  "Built. Tested. Achieved.": [
    "Built. Tested. Achieved.",
    "构建。测试。成就。"
  ],
  "2025 / Claims category": [
    "2025 / Claims category",
    "2025 / 理赔类别"
  ],
  "Hackathon winner.": [
    "Hackathon winner.",
    "黑客松冠军。"
  ],
  "AgentricAI was announced as the Claims category winner in Zurich's hackathon.": [
    "Zurich Hackathon မှာ AgentricAI Team က Claims Category Winner အဖြစ် ရွေးချယ်ခံခဲ့ရပါတယ်။",
    "AgentricAI 在 Zurich 黑客松中获得理赔类别冠军。"
  ],
  "Hackathon announcement naming AgentricAI as Claims category winner": [
    "Hackathon announcement naming AgentricAI as Claims category winner",
    "AgentricAI 获得理赔类别冠军的公告"
  ],
  "2023 / Diploma showcase": [
    "2023 / Diploma showcase",
    "2023 / 文凭项目展示"
  ],
  "Excellence Award.": [
    "Excellence Award.",
    "卓越奖。"
  ],
  "Recognized for my Automatic Room Temperature Regulator project.": [
    "Automatic Room Temperature Regulator Project နဲ့ Excellence Award ရခဲ့ပါတယ်။",
    "凭借自动室温调节器项目获得认可。"
  ],
  "Archived university Excellence Award envelope": [
    "Archived university Excellence Award envelope",
    "大学卓越奖信封存档照片"
  ],
  "Project team members": [
    "Project team members",
    "项目团队成员"
  ],
  "Technical leadership.": [
    "Technical leadership.",
    "技术领导力。"
  ],
  "Architecture, code reviews, requirements and delivery across a multidisciplinary team.": [
    "ကဏ္ဍမတူတဲ့ Team Members တွေနဲ့အတူ Architecture, Code Review, Requirements နဲ့ Delivery ပိုင်းတွေကို တာဝန်ယူခဲ့ပါတယ်။",
    "在跨职能团队中负责架构、代码审查、需求及交付。"
  ],
  "Exhibit 02 — Creator / YouTube": [
    "Exhibit 02 — Creator / YouTube",
    "展区 02 — 创作者 / YouTube"
  ],
  "05 / Content creation · Kuro Hein": [
    "05 / Content creation · Kuro Hein",
    "05 / 内容创作 · Kuro Hein"
  ],
  "More than an engineer.": [
    "More than an engineer.",
    "不只是一名工程师。"
  ],
  "Kuro Hein is my YouTube channel focused on short-form gaming stories and lore, from research and scriptwriting to voice-over and video editing.": [
    "Coding အပြင် Content Creation ကိုလည်း စိတ်ဝင်စားပါတယ်။ Kuro Hein ဆိုတဲ့ YouTube Channel မှာ Gaming Lore နဲ့ Theory Video တွေကို Research လုပ်တာကနေ Script Writing, Voice-over, Video Editing အထိ ကိုယ်တိုင်လုပ်ခဲ့ပါတယ်။",
    "Kuro Hein 是我的 YouTube 频道，专注于游戏短视频故事和世界观，从资料研究、脚本撰写到配音与剪辑。"
  ],
  "Reach. Connection.": [
    "Reach. Connection.",
    "触达。连接。"
  ],
  "Building an audience through research, storytelling and editing. Channel statistics are from saved November 2026 analytics.": [
    "Research, Storytelling နဲ့ Editing တွေကနေ Audience တစ်ခု build လုပ်ခဲ့ပါတယ်။ ဒီ Channel Stats တွေက November 2026 မှာ save ထားတဲ့ YouTube Analytics Data ပါ။",
    "通过研究、叙事与剪辑积累观众。频道数据来自 2026 年 11 月保存的分析记录。"
  ],
  "Stories that travel.": [
    "Stories that travel.",
    "让故事走得更远。"
  ],
  "One Short published on July 6, 2025 reached one million views within six days and later reached 2.3 million, according to the saved analytics.": [
    "July 6, 2025 မှာ upload လုပ်ခဲ့တဲ့ Short တစ်ပုဒ်က 6 ရက်အတွင်း Views 1M ရခဲ့ပြီး save ထားတဲ့ Analytics အရ နောက်ပိုင်းမှာ 2.3M အထိ ရောက်ခဲ့ပါတယ်။",
    "根据保存的分析数据，2025 年 7 月 6 日发布的一条 Shorts 在六天内达到 100 万次观看，后来达到 230 万次。"
  ],
  "Creator story steps": [
    "Creator story steps",
    "创作展示步骤"
  ],
  "Step 1: Creating": [
    "Step 1: Creating",
    "步骤 1：创作"
  ],
  "Step 2: Uploads": [
    "Step 2: Uploads",
    "步骤 2：发布"
  ],
  "Step 3: Dreaming": [
    "Step 3: Dreaming",
    "步骤 3：成果"
  ],
  "Visit Kuro Hein ↗": [
    "Visit Kuro Hein ↗",
    "访问 Kuro Hein ↗"
  ],
  "Watch the viral Short ↗": [
    "Watch the viral Short ↗",
    "观看热门 Shorts ↗"
  ],
  "SAVED CHANNEL ANALYTICS": [
    "SAVED CHANNEL ANALYTICS",
    "频道历史分析"
  ],
  "Lifetime channel views": [
    "Lifetime channel views",
    "频道累计观看量"
  ],
  "Stories worth sharing.": [
    "Stories worth sharing.",
    "值得分享的故事。"
  ],
  "KURO HEIN / NOV 2026": [
    "KURO HEIN / NOV 2026",
    "KURO HEIN / 2026 年 11 月"
  ],
  "Subscribers": [
    "Subscribers",
    "订阅者"
  ],
  "One frame at a time.": [
    "One frame at a time.",
    "每一帧都用心。"
  ],
  "VIRAL SHORT / JULY 2025": [
    "VIRAL SHORT / JULY 2025",
    "热门 SHORTS / 2025 年 7 月"
  ],
  "Views on one Short": [
    "Views on one Short",
    "单条 Shorts 观看量"
  ],
  "Every frame matters.": [
    "Every frame matters.",
    "每一帧都重要。"
  ],
  "VIDEO MILESTONE": [
    "VIDEO MILESTONE",
    "视频里程碑"
  ],
  "3D phone showing a conceptual YouTube Short": [
    "3D phone showing a conceptual YouTube Short",
    "展示 YouTube Shorts 概念的 3D 手机"
  ],
  "Shorts / concept": [
    "Shorts / concept",
    "Shorts / 概念"
  ],
  "EDITING TIMELINE": [
    "EDITING TIMELINE",
    "剪辑时间线"
  ],
  "Scroll to scrub / illustrative media": [
    "Scroll to scrub / illustrative media",
    "滚动查看 / 媒体示意"
  ],
  "06 / Technology stack": [
    "06 / Technology stack",
    "06 / 技术栈"
  ],
  "My toolkit.": [
    "My toolkit.",
    "我的工具箱。"
  ],
  "Languages, frameworks and methods I have used across software, applied AI and creative projects.": [
    "Software, Applied AI နဲ့ Creative Projects တွေမှာ သုံးဖြစ်ခဲ့တဲ့ Programming Languages, Frameworks နဲ့ နည်းလမ်းတွေပါ။",
    "我在软件、应用 AI 与创意项目中使用过的语言、框架和方法。"
  ],
  "01 / LANGUAGES": [
    "01 / LANGUAGES",
    "01 / 编程语言"
  ],
  "Languages.": [
    "Languages.",
    "语言。"
  ],
  "From web fundamentals to backend and AI development.": [
    "Web Fundamentals ကနေ Backend နဲ့ AI Development အထိ သုံးဖြစ်တဲ့ Languages တွေပါ။",
    "从 Web 基础到后端及 AI 开发。"
  ],
  "02 / WEB": [
    "02 / WEB",
    "02 / Web"
  ],
  "Full-stack.": [
    "Full-stack.",
    "全栈。"
  ],
  "User interfaces, backend services and web applications.": [
    "UI, Backend Services နဲ့ Web Application တွေ build လုပ်တဲ့အပိုင်းပါ။",
    "用户界面、后端服务及 Web 应用。"
  ],
  "03 / AI + DATA": [
    "03 / AI + DATA",
    "03 / AI + 数据"
  ],
  "Applied AI.": [
    "Applied AI.",
    "应用 AI。"
  ],
  "Text embeddings": [
    "Text embeddings",
    "文本嵌入"
  ],
  "Prompt engineering": [
    "Prompt engineering",
    "提示词工程"
  ],
  "Evaluation": [
    "Evaluation",
    "评估"
  ],
  "Domain requirements, retrieval and data visualization.": [
    "Domain Requirements, Information Retrieval နဲ့ Data Visualization ပိုင်းတွေမှာ အသုံးချဖြစ်ပါတယ်။",
    "领域需求、信息检索与数据可视化。"
  ],
  "04 / DELIVERY": [
    "04 / DELIVERY",
    "04 / 交付"
  ],
  "Leadership.": [
    "Leadership.",
    "领导力。"
  ],
  "Code review": [
    "Code review",
    "代码审查"
  ],
  "Architecture": [
    "Architecture",
    "架构"
  ],
  "Requirements": [
    "Requirements",
    "需求"
  ],
  "Technical ownership and collaborative engineering.": [
    "Technical Ownership ယူတာနဲ့ Team နဲ့အတူ Software တွေ build လုပ်တဲ့အပိုင်းပါ။",
    "技术责任与协作工程。"
  ],
  "Scroll to explore the exhibition →": [
    "Scroll to explore the exhibition →",
    "滚动探索展区 →"
  ],
  "07 / About & contact": [
    "07 / About & contact",
    "07 / 关于与联系"
  ],
  "Always building something.": [
    "Always building something.",
    "始终在创造。"
  ],
  "Software, applied AI, creative media and interactive digital experiences.": [
    "Software, Applied AI, Creative Media နဲ့ Interactive Digital Experiences တွေကို ဖန်တီးရတာ သဘောကျပါတယ်။",
    "软件、应用 AI、创意媒体与交互式数字体验。"
  ],
  "Personal Journey ↗": [
    "Personal Journey ↗",
    "个人历程 ↗"
  ],
  "Explore the journey ↗": [
    "Explore the journey ↗",
    "探索历程 ↗"
  ],
  "Back to top ↑": [
    "Back to top ↑",
    "返回顶部 ↑"
  ],
  "Developer, creator, technical lead. A personal portfolio and a life in layers.": [
    "Developer, Creator, Technical Lead တစ်ယောက်ရဲ့ Personal Portfolio ပါ။",
    "开发者、创作者、技术负责人。个人作品集与多层次的人生。"
  ],
  "04 / Selected work": [
    "04 / Selected work",
    "04 / 精选作品"
  ],
  "Ideas into systems.": [
    "Ideas into systems.",
    "将想法变成系统。"
  ],
  "A selection of software, AI and web projects. Explore the exhibits to see the problems, my contributions and available demos.": [
    "လုပ်ခဲ့ဖူးတဲ့ Software, AI နဲ့ Web Projects တချို့ပါ။ Project တစ်ခုချင်းစီရဲ့ Idea, ကိုယ်တိုင် ပါဝင်ခဲ့တဲ့အပိုင်းနဲ့ Demo တွေကို ကြည့်လို့ရပါတယ်။",
    "精选软件、AI 和 Web 项目。探索问题、我的贡献及可用演示。"
  ],
  "Select a project": [
    "Select a project",
    "选择项目"
  ],
  "Project preview": [
    "Project preview",
    "项目预览"
  ],
  "PROJECT": [
    "PROJECT",
    "项目"
  ],
  "Interactive Complaint Plotter": [
    "Interactive Complaint Plotter",
    "交互式投诉数据可视化"
  ],
  "Illustrative clustered complaint data, not real records": [
    "Illustrative clustered complaint data, not real records",
    "投诉聚类示意数据，非真实记录"
  ],
  "Concept preview · open the real 2D/3D demo": [
    "Concept preview · open the real 2D/3D demo",
    "概念预览 · 打开实际 2D/3D 演示"
  ],
  "EVIDENCE + POLICY": [
    "EVIDENCE + POLICY",
    "证据 + 保单"
  ],
  "Assessment": [
    "Assessment",
    "评估"
  ],
  "Conceptual workflow · no client data": [
    "Conceptual workflow · no client data",
    "概念流程 · 不含客户数据"
  ],
  "Not every year moves forward.": [
    "Not every year moves forward.",
    "并非每一年都在前进。"
  ],
  "Interactive timeline · open Journey": [
    "Interactive timeline · open Journey",
    "交互式时间线 · 打开历程"
  ],
  "My contribution.": [
    "My contribution.",
    "我的贡献。"
  ],
  "Close embedded demo ↑": [
    "Close embedded demo ↑",
    "关闭内嵌演示 ↑"
  ],
  "Load interactive demo ↓": [
    "Load interactive demo ↓",
    "加载交互演示 ↓"
  ],
  "Customer Complaint Plotter": [
    "Customer Complaint Plotter",
    "客户投诉数据可视化"
  ],
  "Data visualization / 2025": [
    "Data visualization / 2025",
    "数据可视化 / 2025"
  ],
  "An interactive map of similar customer complaints, using text embeddings and dimensionality reduction to organize feedback into clusters.": [
    "Customer Complaint တွေကို Text Embedding, Dimensionality Reduction နဲ့ Clustering သုံးပြီး ဆင်တူတဲ့ Complaint တွေကို 2D/3D Graph ပေါ်မှာ Explore လုပ်လို့ရအောင် တည်ဆောက်ထားတဲ့ Project ပါ။",
    "使用文本嵌入和降维技术将客户反馈聚类，构建相似投诉的交互式地图。"
  ],
  "Built both frontend and backend: complaint ingestion, embedding, 3D coordinates, clustering, Typesense storage and graph exploration.": [
    "Frontend ရော Backend ပါ ကိုယ်တိုင်ရေးထားပါတယ်။ Complaint Data တွေ import လုပ်တာ၊ Embedding, 3D Coordinates, Clustering, Typesense Storage နဲ့ Interactive Graph ပိုင်းတွေကို တာဝန်ယူခဲ့ပါတယ်။",
    "独立开发前后端：投诉数据导入、嵌入、三维坐标、聚类、Typesense 存储及图形探索。"
  ],
  "Open interactive demo": [
    "Open interactive demo",
    "打开交互演示"
  ],
  "E-commerce / University project": [
    "E-commerce / University project",
    "电子商务 / 大学项目"
  ],
  "An online store for computer accessories, exploring web-based product catalogs and e-commerce development.": [
    "Computer Accessories တွေအတွက် Online Store တစ်ခုပါ။ Web-based Product Catalog နဲ့ E-commerce Development ကို လေ့လာရင်း build လုပ်ခဲ့တဲ့ Project ပါ။",
    "计算机配件网上商店，探索基于 Web 的商品目录和电子商务开发。"
  ],
  "University software project, with an existing backend repository and archived application screenshot.": [
    "University Project အနေနဲ့ build လုပ်ခဲ့တာပါ။ Backend Repository နဲ့ အရင်က save ထားတဲ့ App Screenshot ကို ကြည့်လို့ရပါတယ်။",
    "大学软件项目，保留了后端代码仓库及应用截图。"
  ],
  "Web development": [
    "Web development",
    "Web 开发"
  ],
  "E-commerce": [
    "E-commerce",
    "电子商务"
  ],
  "Archived Tech Hive storefront": [
    "Archived Tech Hive storefront",
    "Tech Hive 店铺存档截图"
  ],
  "View backend repository": [
    "View backend repository",
    "查看后端仓库"
  ],
  "EZMednote — SOAP Report": [
    "EZMednote — SOAP Report",
    "EZMednote — SOAP 病历"
  ],
  "Healthcare technology / 2023": [
    "Healthcare technology / 2023",
    "医疗技术 / 2023"
  ],
  "A hackathon application that helps turn consultation audio into structured medical notes using the Subjective, Objective, Assessment and Plan format.": [
    "Doctor နဲ့ Patient တို့ရဲ့ Consultation Audio ကနေ SOAP Report (Subjective, Objective, Assessment, Plan) အဖြစ် Generate လုပ်ပေးနိုင်ဖို့ Hackathon မှာ build လုပ်ခဲ့တဲ့ Medical Project ပါ။",
    "黑客松应用，帮助将问诊音频转换为结构化病历，采用主观信息、客观信息、评估和计划（SOAP）格式。"
  ],
  "Full-stack application development in a four-person team. The team lead handled AI and report generation.": [
    "Team Member 4 ယောက်နဲ့ လုပ်ခဲ့တဲ့ Project ပါ။ ကိုယ်က Full-stack Development ပိုင်းကို တာဝန်ယူခဲ့ပြီး AI နဲ့ Report Generation ပိုင်းကိုတော့ Team Lead က လုပ်ခဲ့ပါတယ်။",
    "在四人团队中负责全栈应用开发，团队负责人负责 AI 和病历生成。"
  ],
  "Medical documentation": [
    "Medical documentation",
    "医疗文档"
  ],
  "Original EZMednote application screenshot showing a consultation transcript and SOAP report": [
    "Original EZMednote application screenshot showing a consultation transcript and SOAP report",
    "展示问诊转录及 SOAP 病历的 EZMednote 原始截图"
  ],
  "Keyboard E-commerce": [
    "Keyboard E-commerce",
    "键盘电商网站"
  ],
  "Web development / University project": [
    "Web development / University project",
    "Web 开发 / 大学项目"
  ],
  "A mechanical keyboard e-commerce website, combining an interest in keyboards with web development.": [
    "Mechanical Keyboard တွေကို စိတ်ဝင်စားတာနဲ့ Web Development ကို ပေါင်းပြီး build လုပ်ခဲ့တဲ့ E-commerce Website ပါ။",
    "将对键盘的兴趣与 Web 开发结合的机械键盘电商网站。"
  ],
  "Built a university web project with a product catalog and storefront.": [
    "Product Catalog နဲ့ Storefront ပါဝင်တဲ့ University Web Project ကို build လုပ်ခဲ့ပါတယ်။",
    "开发了包含商品目录和店铺页面的大学 Web 项目。"
  ],
  "Archived mechanical keyboard storefront": [
    "Archived mechanical keyboard storefront",
    "机械键盘店铺存档截图"
  ],
  "View repository": [
    "View repository",
    "查看代码仓库"
  ],
  "AI Insurance Solution": [
    "AI Insurance Solution",
    "AI 保险解决方案"
  ],
  "Applied AI / Hackathon winner": [
    "Applied AI / Hackathon winner",
    "应用 AI / 黑客松冠军"
  ],
  "A claims assessment concept that interprets evidence and policy conditions to support consistent claim decisions.": [
    "Evidence နဲ့ Insurance Policy Conditions တွေကို interpret လုပ်ပြီး Claim Decision တွေ ပို consistent ဖြစ်လာအောင် support ပေးတဲ့ AI Solution Concept ပါ။",
    "解读证据和保单条款，为一致的理赔决策提供支持的理赔评估概念。"
  ],
  "Full-stack engineering, business-rule interpretation and later technical leadership. Client-specific details are intentionally omitted.": [
    "အစပိုင်းမှာ Full-stack Development နဲ့ Business Rules ပိုင်းကို လုပ်ခဲ့ပြီး နောက်ပိုင်းမှာ Technical Lead အဖြစ် တာဝန်ယူခဲ့ပါတယ်။ Client-specific Details တွေကိုတော့ ထည့်မပြထားပါဘူး။",
    "负责全栈工程、业务规则解读，后来承担技术领导职责。客户专属细节有意省略。"
  ],
  "Applied AI": [
    "Applied AI",
    "应用 AI"
  ],
  "Business rules": [
    "Business rules",
    "业务规则"
  ],
  "Interactive storytelling / Personal project": [
    "Interactive storytelling / Personal project",
    "交互式叙事 / 个人项目"
  ],
  "A personal archive combining a chronological timeline, photography, interactive chapters and motion design.": [
    "ကိုယ့်ရဲ့ Journey ကို Timeline, ဓာတ်ပုံတွေ၊ Interactive Chapters နဲ့ Motion Design တွေ ပေါင်းပြီး မှတ်တမ်းတင်ထားတဲ့ Personal Website ပါ။",
    "融合时间线、摄影、交互章节与动效设计的个人档案。"
  ],
  "Design and development of this personal website and its interactive archive.": [
    "ဒီ Personal Website နဲ့ Interactive Archive ကို design ရော development ပါ ကိုယ်တိုင်လုပ်ထားပါတယ်။",
    "设计并开发此个人网站及交互式档案。"
  ],
  "Motion design": [
    "Motion design",
    "动效设计"
  ],
  "Explore Journey": [
    "Explore Journey",
    "探索历程"
  ],
  "Full-stack": [
    "Full-stack",
    "全栈"
  ]
};

export function translate(language: PortfolioLanguage, english: string): string {
	if (language === 'en') return english;
	const pair = Object.prototype.hasOwnProperty.call(translations, english) ? translations[english] : undefined;
	return pair?.[language === 'my' ? 0 : 1] ?? english;
}
export function isPortfolioLanguage(value: string | null): value is PortfolioLanguage {
	return value === 'en' || value === 'my' || value === 'zh-CN';
}
