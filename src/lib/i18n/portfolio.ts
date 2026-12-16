import { writable } from 'svelte/store';

export type PortfolioLanguage = 'en' | 'my' | 'zh-CN';
export const portfolioLanguage = writable<PortfolioLanguage>('my');
export const languageOptions: { value: PortfolioLanguage; label: string }[] = [
	{ value: 'my', label: 'မြန်မာ' },
	{ value: 'en', label: 'English' },
	{ value: 'zh-CN', label: '简体中文' }
];

// English source strings are stable keys. Burmese mode uses MyanEnglish body copy and English display labels; Chinese uses English display labels with natural Simplified Chinese prose and localized navigation.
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
    "Beyond my own code."
  ],
  "Hein Min Min Maw / Developer · Creator": [
    "Hein Min Min Maw / Developer · Creator",
    "Hein Min Min Maw / Developer · Creator"
  ],
  "Software engineer, AI engineer, technical lead and content creator. I build software, explore applied AI and turn complex ideas into useful digital experiences.": [
    "Software Engineer, AI Engineer, Technical Lead နဲ့ Content Creator တစ်ယောက်ပါ။ Software တွေ build လုပ်ရတာ၊ AI နဲ့ experiment လုပ်ရတာ၊ Idea တွေကို တကယ်အသုံးဝင်တဲ့ Product တွေအဖြစ် ဖန်တီးရတာ သဘောကျပါတယ်။",
    "我是一名软件工程师、AI 工程师、技术负责人，也是一名内容创作者。我喜欢探索 AI 的实际应用，把有趣的想法变成真正有用的产品。"
  ],
  "Explore my work ↘": [
    "Explore my work ↘",
    "探索我的作品 ↘"
  ],
  "03 / NEXT": [
    "03 / NEXT",
    "03 / NEXT"
  ],
  "02 / ENGINEER": [
    "02 / ENGINEER",
    "02 / ENGINEER"
  ],
  "01 / CREATOR": [
    "01 / CREATOR",
    "01 / CREATOR"
  ],
  "An archive in motion / 001": [
    "An archive in motion / 001",
    "An archive in motion / 001"
  ],
  "A life in layers — personal portfolio": [
    "A life in layers — personal portfolio",
    "A life in layers — personal portfolio"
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
    "Exhibit 01 — AI / Engineering"
  ],
  "01 / Technical expertise": [
    "01 / Technical expertise",
    "01 / Technical expertise"
  ],
  "Engineering with purpose.": [
    "Engineering with purpose.",
    "Engineering with purpose."
  ],
  "Full-stack software engineering and applied AI, connecting user interfaces, backend systems and real business requirements.": [
    "Full-stack Development နဲ့ Applied AI ပိုင်းမှာ အဓိကလုပ်ဖြစ်ပါတယ်။ UI ကနေ Backend အထိ Business Requirements တွေကို နားလည်ပြီး လက်တွေ့အသုံးချနိုင်တဲ့ System တွေ build လုပ်ပါတယ်။",
    "我主要从事全栈开发和 AI 应用。从 UI 到后端系统，我注重理解实际业务需求，并将它们落实到产品中。"
  ],
  "From rules to systems.": [
    "From rules to systems.",
    "From rules to systems."
  ],
  "I translate ambiguous requirements into clear business rules and technical workflows, connecting domain knowledge with software design.": [
    "Requirements တွေ မရှင်းလင်းတဲ့အခါ Business Rules တွေကို clarify လုပ်ပြီး Team က implement လုပ်လို့ရတဲ့ Technical Workflow အဖြစ် ပြောင်းလဲပေးပါတယ်။ Domain Knowledge နဲ့ Software Design ကို ချိတ်ဆက်တဲ့အပိုင်းပါ။",
    "遇到不明确的需求时，我会先理清业务规则，再把它们转化为可实现的技术流程，让业务知识与软件设计真正结合起来。"
  ],
  "Test. Learn. Repeat.": [
    "Test. Learn. Repeat.",
    "Test. Learn. Repeat."
  ],
  "Prompt chaining, few-shot examples, directional guidance and evaluation: practical techniques for improving consistency in AI systems.": [
    "Prompt Chaining, Few-shot Examples, Directional Guidance နဲ့ Evaluation တို့ကို သုံးပြီး AI System တွေရဲ့ Output ပို consistent ဖြစ်လာအောင် လုပ်ဖြစ်ပါတယ်။",
    "我会通过 Prompt Chaining（提示词链）、Few-shot 示例、方向性引导和评估来改善 AI 系统输出的一致性。"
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
    "CONCEPT / 01"
  ],
  "01 / Input layer": [
    "01 / Input layer",
    "01 / Input layer"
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
    "02 / Interpret rules"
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
    "03 / Evaluation"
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
    "01 / INPUTS"
  ],
  "02 / BUSINESS RULES": [
    "02 / BUSINESS RULES",
    "02 / BUSINESS RULES"
  ],
  "03 / EVALUATION": [
    "03 / EVALUATION",
    "03 / EVALUATION"
  ],
  "Scroll to rotate / conceptual architecture": [
    "Scroll to rotate / conceptual architecture",
    "滚动旋转 / 架构示意"
  ],
  "Technical leadership": [
    "Technical leadership",
    "Technical leadership"
  ],
  "More than writing code.": [
    "More than writing code.",
    "More than writing code."
  ],
  "Technical lead on a multidisciplinary project involving 10+ team members, with responsibilities spanning architecture, requirements, code reviews and delivery.": [
    "Team Member 10+ ပါဝင်တဲ့ Project တစ်ခုမှာ Technical Lead အဖြစ် Architecture Design, Requirements, Code Review နဲ့ Delivery ပိုင်းတွေကို တာဝန်ယူခဲ့ပါတယ်။",
    "我曾在一个拥有 10 多名成员的跨职能项目团队中担任技术负责人，负责系统架构、需求梳理、代码审查和项目交付。"
  ],
  "02 / Leadership experience": [
    "02 / Leadership experience",
    "02 / Leadership experience"
  ],
  "Beyond individual code.": [
    "Beyond individual code.",
    "Beyond individual code."
  ],
  "Engineering is also about helping teams build the right systems. Explore the four layers of my technical leadership.": [
    "ကိုယ်တိုင် Code ရေးတာတင်မဟုတ်ဘဲ Team တစ်ခုလုံး သင့်တော်တဲ့ System တွေ build လုပ်နိုင်ဖို့ပါ အရေးကြီးပါတယ်။ Technical Lead အဖြစ် လုပ်ဖြစ်တဲ့ အပိုင်းလေးခုကို ဒီမှာ ကြည့်နိုင်ပါတယ်။",
    "做工程不只是写好自己的代码，也要帮助整个团队把系统做好。下面是我担任技术负责人时主要负责的四个方面。"
  ],
  "Build.": [
    "Build.",
    "Build."
  ],
  "Architecture, code reviews, AI systems and technical decisions.": [
    "System Architecture, Code Review, AI System Development နဲ့ Technical Decision Making ပိုင်းတွေကို လုပ်ပါတယ်။",
    "负责系统架构、代码审查、AI 系统开发及技术方案的选择。"
  ],
  "Interpret.": [
    "Interpret.",
    "Interpret."
  ],
  "Understand business rules, clarify requirements and translate ambiguity into something the team can build.": [
    "Business Rules တွေကို နားလည်အောင်လုပ်ပြီး မရှင်းလင်းတဲ့ Requirements တွေကို Team က implement လုပ်လို့ရတဲ့ Task တွေအဖြစ် ပြောင်းပေးပါတယ်။",
    "理解业务规则，梳理不明确的需求，将它们拆解成团队可以实现的任务。"
  ],
  "Lead.": [
    "Lead.",
    "Lead."
  ],
  "Coordinate tasks, align engineers, review results and support technical delivery.": [
    "Task တွေ ခွဲဝေပေးတာ၊ Team နဲ့ align လုပ်တာ၊ Result တွေ review လုပ်တာနဲ့ Technical Delivery ပိုင်းကို support လုပ်ပါတယ်။",
    "协调任务分工、同步团队目标、检查成果，并推动技术交付。"
  ],
  "Deliver.": [
    "Deliver.",
    "Deliver."
  ],
  "Manage changing priorities, communicate progress and take ownership of technical decisions.": [
    "ပြောင်းလဲနေတဲ့ Priorities တွေကို manage လုပ်ပြီး Project Progress ကို update ပေးတာ၊ Technical Decisions တွေအတွက် ownership ယူတာတွေ လုပ်ပါတယ်။",
    "根据实际情况调整优先级，同步项目进度，并对技术决策负责。"
  ],
  "03 / Selected achievements": [
    "03 / Selected achievements",
    "03 / Selected achievements"
  ],
  "Built. Tested. Achieved.": [
    "Built. Tested. Achieved.",
    "Built. Tested. Achieved."
  ],
  "2025 / Claims category": [
    "2025 / Claims category",
    "2025 / Claims category"
  ],
  "Hackathon winner.": [
    "Hackathon winner.",
    "Hackathon winner."
  ],
  "AgentricAI was announced as the Claims category winner in Zurich's hackathon.": [
    "Zurich Hackathon မှာ AgentricAI Team က Claims Category Winner အဖြစ် ရွေးချယ်ခံခဲ့ရပါတယ်။",
    "我们团队 AgentricAI 在 Zurich 举办的 Hackathon（黑客松）中获得了理赔赛道冠军。"
  ],
  "Hackathon announcement naming AgentricAI as Claims category winner": [
    "Hackathon announcement naming AgentricAI as Claims category winner",
    "AgentricAI 获得理赔类别冠军的公告"
  ],
  "2023 / Diploma showcase": [
    "2023 / Diploma showcase",
    "2023 / Diploma showcase"
  ],
  "Excellence Award.": [
    "Excellence Award.",
    "Excellence Award."
  ],
  "Recognized for my Automatic Room Temperature Regulator project.": [
    "Automatic Room Temperature Regulator Project နဲ့ Excellence Award ရခဲ့ပါတယ်။",
    "我的自动室温调节器项目获得了 Excellence Award（卓越奖）。"
  ],
  "Archived university Excellence Award envelope": [
    "Archived university Excellence Award envelope",
    "大学卓越奖信封存档照片"
  ],
  "Project team members": [
    "Project team members",
    "Project team members"
  ],
  "Technical leadership.": [
    "Technical leadership.",
    "Technical leadership."
  ],
  "Architecture, code reviews, requirements and delivery across a multidisciplinary team.": [
    "ကဏ္ဍမတူတဲ့ Team Members တွေနဲ့အတူ Architecture, Code Review, Requirements နဲ့ Delivery ပိုင်းတွေကို တာဝန်ယူခဲ့ပါတယ်။",
    "在跨职能团队中负责架构设计、代码审查、需求沟通和项目交付。"
  ],
  "Exhibit 02 — Creator / YouTube": [
    "Exhibit 02 — Creator / YouTube",
    "Exhibit 02 — Creator / YouTube"
  ],
  "05 / Content creation · Kuro Hein": [
    "05 / Content creation · Kuro Hein",
    "05 / Content creation · Kuro Hein"
  ],
  "More than an engineer.": [
    "More than an engineer.",
    "More than an engineer."
  ],
  "Kuro Hein is my YouTube channel focused on short-form gaming stories and lore, from research and scriptwriting to voice-over and video editing.": [
    "Coding အပြင် Content Creation ကိုလည်း စိတ်ဝင်စားပါတယ်။ Kuro Hein ဆိုတဲ့ YouTube Channel မှာ Gaming Lore နဲ့ Theory Video တွေကို Research လုပ်တာကနေ Script Writing, Voice-over, Video Editing အထိ ကိုယ်တိုင်လုပ်ခဲ့ပါတယ်။",
    "除了写代码，我也热爱内容创作。在我的 YouTube 频道 Kuro Hein，从游戏剧情研究、脚本创作到配音和视频剪辑，都是我亲自完成的。"
  ],
  "Reach. Connection.": [
    "Reach. Connection.",
    "Reach. Connection."
  ],
  "Building an audience through research, storytelling and editing. Channel statistics are from saved November 2026 analytics.": [
    "Research, Storytelling နဲ့ Editing တွေကနေ Audience တစ်ခု build လုပ်ခဲ့ပါတယ်။ ဒီ Channel Stats တွေက November 2026 မှာ save ထားတဲ့ YouTube Analytics Data ပါ။",
    "通过查找资料、讲故事和剪辑视频，我逐渐积累了自己的观众。这里的频道数据来自 2026 年 11 月保存的 YouTube Analytics 记录。"
  ],
  "Stories that travel.": [
    "Stories that travel.",
    "Stories that travel."
  ],
  "One Short published on July 6, 2025 reached one million views within six days and later reached 2.3 million, according to the saved analytics.": [
    "July 6, 2025 မှာ upload လုပ်ခဲ့တဲ့ Short တစ်ပုဒ်က 6 ရက်အတွင်း Views 1M ရခဲ့ပြီး save ထားတဲ့ Analytics အရ နောက်ပိုင်းမှာ 2.3M အထိ ရောက်ခဲ့ပါတယ်။",
    "2025 年 7 月 6 日发布的一条 Shorts 短视频，在六天内突破了 100 万次播放。根据保存的统计数据，后来达到了 230 万次。"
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
    "SAVED CHANNEL ANALYTICS"
  ],
  "Lifetime channel views": [
    "Lifetime channel views",
    "Lifetime channel views"
  ],
  "Stories worth sharing.": [
    "Stories worth sharing.",
    "Stories worth sharing."
  ],
  "KURO HEIN / NOV 2026": [
    "KURO HEIN / NOV 2026",
    "KURO HEIN / NOV 2026"
  ],
  "Subscribers": [
    "Subscribers",
    "Subscribers"
  ],
  "One frame at a time.": [
    "One frame at a time.",
    "One frame at a time."
  ],
  "VIRAL SHORT / JULY 2025": [
    "VIRAL SHORT / JULY 2025",
    "VIRAL SHORT / JULY 2025"
  ],
  "Views on one Short": [
    "Views on one Short",
    "Views on one Short"
  ],
  "Every frame matters.": [
    "Every frame matters.",
    "Every frame matters."
  ],
  "VIDEO MILESTONE": [
    "VIDEO MILESTONE",
    "VIDEO MILESTONE"
  ],
  "3D phone showing a conceptual YouTube Short": [
    "3D phone showing a conceptual YouTube Short",
    "展示 YouTube Shorts 概念的 3D 手机"
  ],
  "Shorts / concept": [
    "Shorts / concept",
    "Shorts / concept"
  ],
  "EDITING TIMELINE": [
    "EDITING TIMELINE",
    "EDITING TIMELINE"
  ],
  "Scroll to scrub / illustrative media": [
    "Scroll to scrub / illustrative media",
    "滚动查看 / 媒体示意"
  ],
  "06 / Technology stack": [
    "06 / Technology stack",
    "06 / Technology stack"
  ],
  "My toolkit.": [
    "My toolkit.",
    "My toolkit."
  ],
  "Languages, frameworks and methods I have used across software, applied AI and creative projects.": [
    "Software, Applied AI နဲ့ Creative Projects တွေမှာ သုံးဖြစ်ခဲ့တဲ့ Programming Languages, Frameworks နဲ့ နည်းလမ်းတွေပါ။",
    "这些是我在软件开发、AI 应用和创意项目中用过的编程语言、框架和开发方法。"
  ],
  "01 / LANGUAGES": [
    "01 / LANGUAGES",
    "01 / LANGUAGES"
  ],
  "Languages.": [
    "Languages.",
    "Languages."
  ],
  "From web fundamentals to backend and AI development.": [
    "Web Fundamentals ကနေ Backend နဲ့ AI Development အထိ သုံးဖြစ်တဲ့ Languages တွေပါ။",
    "从 Web 基础到后端和 AI 开发，我用过的编程语言。"
  ],
  "02 / WEB": [
    "02 / WEB",
    "02 / WEB"
  ],
  "Full-stack.": [
    "Full-stack.",
    "Full-stack."
  ],
  "User interfaces, backend services and web applications.": [
    "UI, Backend Services နဲ့ Web Application တွေ build လုပ်တဲ့အပိုင်းပါ။",
    "用于构建用户界面、后端服务和 Web 应用。"
  ],
  "03 / AI + DATA": [
    "03 / AI + DATA",
    "03 / AI + DATA"
  ],
  "Applied AI.": [
    "Applied AI.",
    "Applied AI."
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
    "业务需求分析、信息检索和数据可视化。"
  ],
  "04 / DELIVERY": [
    "04 / DELIVERY",
    "04 / DELIVERY"
  ],
  "Leadership.": [
    "Leadership.",
    "Leadership."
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
    "技术方案的落地，以及团队之间的开发协作。"
  ],
  "Scroll to explore the exhibition →": [
    "Scroll to explore the exhibition →",
    "滚动探索展区 →"
  ],
  "07 / About & contact": [
    "07 / About & contact",
    "07 / About & contact"
  ],
  "Always building something.": [
    "Always building something.",
    "Always building something."
  ],
  "Software, applied AI, creative media and interactive digital experiences.": [
    "Software, Applied AI, Creative Media နဲ့ Interactive Digital Experiences တွေကို ဖန်တီးရတာ သဘောကျပါတယ်။",
    "我喜欢做软件、探索 AI 应用，也享受创意媒体和交互设计带来的乐趣。"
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
    "开发者、内容创作者、技术负责人。这里是我的个人作品集。"
  ],
  "04 / Selected work": [
    "04 / Selected work",
    "04 / Selected work"
  ],
  "Ideas into systems.": [
    "Ideas into systems.",
    "Ideas into systems."
  ],
  "A selection of software, AI and web projects. Explore the exhibits to see the problems, my contributions and available demos.": [
    "လုပ်ခဲ့ဖူးတဲ့ Software, AI နဲ့ Web Projects တချို့ပါ။ Project တစ်ခုချင်းစီရဲ့ Idea, ကိုယ်တိုင် ပါဝင်ခဲ့တဲ့အပိုင်းနဲ့ Demo တွေကို ကြည့်လို့ရပါတယ်။",
    "这里整理了我做过的一些软件、AI 和 Web 项目。你可以了解每个项目想解决的问题、我负责的部分，也可以体验已有的 Demo。"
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
    "PROJECT"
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
    "Not every year moves forward."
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
    "Customer Complaint Plotter"
  ],
  "Data visualization / 2025": [
    "Data visualization / 2025",
    "Data visualization / 2025"
  ],
  "An interactive map of similar customer complaints, using text embeddings and dimensionality reduction to organize feedback into clusters.": [
    "Customer Complaint တွေကို Text Embedding, Dimensionality Reduction နဲ့ Clustering သုံးပြီး ဆင်တူတဲ့ Complaint တွေကို 2D/3D Graph ပေါ်မှာ Explore လုပ်လို့ရအောင် တည်ဆောက်ထားတဲ့ Project ပါ။",
    "这是一个客户投诉数据可视化项目。我使用文本嵌入（Text Embedding）、降维和聚类技术，将相似的投诉呈现在可交互的 2D/3D 图形中。"
  ],
  "Built both frontend and backend: complaint ingestion, embedding, 3D coordinates, clustering, Typesense storage and graph exploration.": [
    "Frontend ရော Backend ပါ ကိုယ်တိုင်ရေးထားပါတယ်။ Complaint Data တွေ import လုပ်တာ၊ Embedding, 3D Coordinates, Clustering, Typesense Storage နဲ့ Interactive Graph ပိုင်းတွေကို တာဝန်ယူခဲ့ပါတယ်။",
    "前端和后端都由我独立开发，包括投诉数据导入、文本嵌入、三维坐标计算、聚类、Typesense 数据存储及交互图形展示。"
  ],
  "Open interactive demo": [
    "Open interactive demo",
    "打开交互演示"
  ],
  "E-commerce / University project": [
    "E-commerce / University project",
    "E-commerce / University project"
  ],
  "An online store for computer accessories, exploring web-based product catalogs and e-commerce development.": [
    "Computer Accessories တွေအတွက် Online Store တစ်ခုပါ။ Web-based Product Catalog နဲ့ E-commerce Development ကို လေ့လာရင်း build လုပ်ခဲ့တဲ့ Project ပါ။",
    "一个销售电脑配件的网上商城，是我探索 Web 商品目录与电商开发时做的项目。"
  ],
  "University software project, with an existing backend repository and archived application screenshot.": [
    "University Project အနေနဲ့ build လုပ်ခဲ့တာပါ။ Backend Repository နဲ့ အရင်က save ထားတဲ့ App Screenshot ကို ကြည့်လို့ရပါတယ်။",
    "这是大学期间完成的软件项目，保留了当时的后端代码仓库和应用截图。"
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
    "EZMednote — SOAP Report"
  ],
  "Healthcare technology / 2023": [
    "Healthcare technology / 2023",
    "Healthcare technology / 2023"
  ],
  "A hackathon application that helps turn consultation audio into structured medical notes using the Subjective, Objective, Assessment and Plan format.": [
    "Doctor နဲ့ Patient တို့ရဲ့ Consultation Audio ကနေ SOAP Report (Subjective, Objective, Assessment, Plan) အဖြစ် Generate လုပ်ပေးနိုင်ဖို့ Hackathon မှာ build လုပ်ခဲ့တဲ့ Medical Project ပါ။",
    "这是一个在 Hackathon 中开发的医疗项目，帮助将医生与患者的问诊录音转换为结构化的 SOAP 病历（主观资料、客观资料、评估、计划）。"
  ],
  "Full-stack application development in a four-person team. The team lead handled AI and report generation.": [
    "Team Member 4 ယောက်နဲ့ လုပ်ခဲ့တဲ့ Project ပါ။ ကိုယ်က Full-stack Development ပိုင်းကို တာဝန်ယူခဲ့ပြီး AI နဲ့ Report Generation ပိုင်းကိုတော့ Team Lead က လုပ်ခဲ့ပါတယ်။",
    "我们当时是一个四人团队。我负责全栈应用开发，AI 和病历生成部分则由团队负责人完成。"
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
    "Keyboard E-commerce"
  ],
  "Web development / University project": [
    "Web development / University project",
    "Web development / University project"
  ],
  "A mechanical keyboard e-commerce website, combining an interest in keyboards with web development.": [
    "Mechanical Keyboard တွေကို စိတ်ဝင်စားတာနဲ့ Web Development ကို ပေါင်းပြီး build လုပ်ခဲ့တဲ့ E-commerce Website ပါ။",
    "因为喜欢机械键盘，我把这个兴趣和 Web 开发结合起来，做了一个机械键盘商城。"
  ],
  "Built a university web project with a product catalog and storefront.": [
    "Product Catalog နဲ့ Storefront ပါဝင်တဲ့ University Web Project ကို build လုပ်ခဲ့ပါတယ်။",
    "大学期间完成的 Web 项目，包含商品目录和商城页面。"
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
    "AI Insurance Solution"
  ],
  "Applied AI / Hackathon winner": [
    "Applied AI / Hackathon winner",
    "Applied AI / Hackathon winner"
  ],
  "A claims assessment concept that interprets evidence and policy conditions to support consistent claim decisions.": [
    "Evidence နဲ့ Insurance Policy Conditions တွေကို interpret လုပ်ပြီး Claim Decision တွေ ပို consistent ဖြစ်လာအောင် support ပေးတဲ့ AI Solution Concept ပါ။",
    "这是一个 AI 理赔评估方案，通过解读证据和保单条款，为理赔判断提供支持，让决策更加一致。"
  ],
  "Full-stack engineering, business-rule interpretation and later technical leadership. Client-specific details are intentionally omitted.": [
    "အစပိုင်းမှာ Full-stack Development နဲ့ Business Rules ပိုင်းကို လုပ်ခဲ့ပြီး နောက်ပိုင်းမှာ Technical Lead အဖြစ် တာဝန်ယူခဲ့ပါတယ်။ Client-specific Details တွေကိုတော့ ထည့်မပြထားပါဘူး။",
    "前期我负责全栈开发和业务规则梳理，之后承担了技术负责人的职责。出于保密考虑，这里不展示客户专属细节。"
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
    "Interactive storytelling / Personal project"
  ],
  "A personal archive combining a chronological timeline, photography, interactive chapters and motion design.": [
    "ကိုယ့်ရဲ့ Journey ကို Timeline, ဓာတ်ပုံတွေ၊ Interactive Chapters နဲ့ Motion Design တွေ ပေါင်းပြီး မှတ်တမ်းတင်ထားတဲ့ Personal Website ပါ။",
    "这是记录我个人经历的网站，将时间线、照片、交互式章节和动效设计结合在一起。"
  ],
  "Design and development of this personal website and its interactive archive.": [
    "ဒီ Personal Website နဲ့ Interactive Archive ကို design ရော development ပါ ကိုယ်တိုင်လုပ်ထားပါတယ်။",
    "这个个人网站及交互式档案由我设计和开发。"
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
