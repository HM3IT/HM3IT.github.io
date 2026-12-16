import { writable } from 'svelte/store';

export type PortfolioLanguage = 'en' | 'my' | 'zh-CN';
export const portfolioLanguage = writable<PortfolioLanguage>('en');
export const languageOptions: { value: PortfolioLanguage; label: string }[] = [
	{ value: 'en', label: 'English' },
	{ value: 'my', label: 'မြန်မာ' },
	{ value: 'zh-CN', label: '简体中文' }
];

// English source strings are stable keys. Native-language drafts can be reviewed here.
const translations: Record<string, [string, string]> = {
  "Home": [
    "ပင်မစာမျက်နှာ",
    "首页"
  ],
  "Journey": [
    "ခရီးစဉ်",
    "历程"
  ],
  "Expertise": [
    "ကျွမ်းကျင်မှု",
    "专业能力"
  ],
  "Work": [
    "ပရောဂျက်များ",
    "作品"
  ],
  "Creator": [
    "ဖန်တီးမှု",
    "创作"
  ],
  "Toolkit": [
    "နည်းပညာများ",
    "技术栈"
  ],
  "Language": [
    "ဘာသာစကား",
    "语言"
  ],
  "Motion: on": [
    "လှုပ်ရှားမှု ဖွင့်",
    "动效：开"
  ],
  "Motion: off": [
    "လှုပ်ရှားမှု ပိတ်",
    "动效：关"
  ],
  "Primary navigation": [
    "ပင်မ လမ်းညွှန်",
    "主导航"
  ],
  "Portfolio sections": [
    "လက်ရာများ၏ အပိုင်းများ",
    "作品集栏目"
  ],
  "H3IN home": [
    "H3IN ပင်မစာမျက်နှာ",
    "H3IN 首页"
  ],
  "Beyond my own code.": [
    "ကုဒ်ရေးခြင်းထက် ပို၍",
    "不止于代码。"
  ],
  "Hein Min Min Maw / Developer · Creator": [
    "Hein Min Min Maw / ဆော့ဖ်ဝဲရေးသားသူ · ဖန်တီးသူ",
    "Hein Min Min Maw / 开发者 · 创作者"
  ],
  "Software engineer, AI engineer, technical lead and content creator. I build software, explore applied AI and turn complex ideas into useful digital experiences.": [
    "ဆော့ဖ်ဝဲအင်ဂျင်နီယာ၊ AI အင်ဂျင်နီယာ၊ နည်းပညာအဖွဲ့ခေါင်းဆောင်နှင့် အကြောင်းအရာဖန်တီးသူ။ ဆော့ဖ်ဝဲများ တည်ဆောက်ပြီး AI ကို လက်တွေ့အသုံးချကာ ရှုပ်ထွေးသော စိတ်ကူးများကို အသုံးဝင်သည့် ဒစ်ဂျစ်တယ်အတွေ့အကြုံများအဖြစ် ဖန်တီးပါသည်။",
    "软件工程师、AI 工程师、技术负责人及内容创作者。我构建软件、探索 AI 的实际应用，并将复杂的想法转化为实用的数字体验。"
  ],
  "Explore my work ↘": [
    "ကျွန်ုပ်၏ လက်ရာများ ကြည့်ရန် ↘",
    "探索我的作品 ↘"
  ],
  "03 / NEXT": [
    "03 / ရှေ့ဆက်မည့်အရာ",
    "03 / 未来"
  ],
  "02 / ENGINEER": [
    "02 / အင်ဂျင်နီယာ",
    "02 / 工程师"
  ],
  "01 / CREATOR": [
    "01 / ဖန်တီးသူ",
    "01 / 创作者"
  ],
  "An archive in motion / 001": [
    "လှုပ်ရှားနေသော မှတ်တမ်း / 001",
    "流动的档案 / 001"
  ],
  "A life in layers — personal portfolio": [
    "ဘဝ၏ အလွှာများ — ကိုယ်ပိုင်လက်ရာများ",
    "多层次的人生 — 个人作品集"
  ],
  "Scroll to explore": [
    "ဆက်လက်ကြည့်ရှုရန် အောက်သို့ဆွဲပါ",
    "滚动探索"
  ],
  "Scroll to the AI exhibit": [
    "AI ပြခန်းသို့ သွားရန်",
    "前往 AI 展示区"
  ],
  "Exhibit 01 — AI / Engineering": [
    "ပြခန်း 01 — AI / အင်ဂျင်နီယာ",
    "展区 01 — AI / 工程"
  ],
  "01 / Technical expertise": [
    "01 / နည်းပညာကျွမ်းကျင်မှု",
    "01 / 专业能力"
  ],
  "Engineering with purpose.": [
    "ရည်ရွယ်ချက်ရှိသော အင်ဂျင်နီယာလုပ်ငန်း။",
    "以目标驱动工程。"
  ],
  "Full-stack software engineering and applied AI, connecting user interfaces, backend systems and real business requirements.": [
    "အသုံးပြုသူမျက်နှာပြင်၊ နောက်ကွယ်စနစ်များနှင့် လက်တွေ့လုပ်ငန်းလိုအပ်ချက်များကို ချိတ်ဆက်သည့် Full-stack ဆော့ဖ်ဝဲအင်ဂျင်နီယာလုပ်ငန်းနှင့် AI အသုံးချမှု။",
    "全栈软件工程与应用 AI，连接用户界面、后端系统和实际业务需求。"
  ],
  "From rules to systems.": [
    "စည်းမျဉ်းများမှ စနစ်များသို့။",
    "从规则到系统。"
  ],
  "I translate ambiguous requirements into clear business rules and technical workflows, connecting domain knowledge with software design.": [
    "မရှင်းလင်းသော လိုအပ်ချက်များကို ရှင်းလင်းသည့် လုပ်ငန်းစည်းမျဉ်းများနှင့် နည်းပညာလုပ်ငန်းစဉ်များအဖြစ် ပြောင်းလဲပြီး သက်ဆိုင်ရာလုပ်ငန်းဗဟုသုတကို ဆော့ဖ်ဝဲဒီဇိုင်းနှင့် ချိတ်ဆက်ပါသည်။",
    "我将模糊的需求转化为明确的业务规则和技术流程，把领域知识与软件设计相连接。"
  ],
  "Test. Learn. Repeat.": [
    "စမ်းသပ်ပါ။ သင်ယူပါ။ ထပ်လုပ်ပါ။",
    "测试。学习。迭代。"
  ],
  "Prompt chaining, few-shot examples, directional guidance and evaluation: practical techniques for improving consistency in AI systems.": [
    "Prompt chaining၊ few-shot နမူနာများ၊ လမ်းညွှန်ချက်များနှင့် ရလဒ်အကဲဖြတ်ခြင်းတို့ဖြင့် AI စနစ်များ၏ ရလဒ်တည်ငြိမ်မှုကို တိုးတက်စေပါသည်။",
    "通过提示链、少样本示例、方向性引导及评估等实用方法，提高 AI 系统输出的一致性。"
  ],
  "AI story steps": [
    "AI အဆင့်များ",
    "AI 展示步骤"
  ],
  "Step 1: Hackathon": [
    "အဆင့် 1: Hackathon",
    "步骤 1：黑客松"
  ],
  "Step 2: Rules": [
    "အဆင့် 2: စည်းမျဉ်းများ",
    "步骤 2：规则"
  ],
  "Step 3: Evaluation": [
    "အဆင့် 3: အကဲဖြတ်ခြင်း",
    "步骤 3：评估"
  ],
  "Rotating 3D desktop computer with illustrative insurance workflow": [
    "အာမခံလုပ်ငန်းစဉ် နမူနာပြသည့် လှည့်နိုင်သော 3D ကွန်ပျူတာ",
    "展示保险理赔示意流程的旋转 3D 电脑"
  ],
  "CONCEPT / 01": [
    "သဘောတရား / 01",
    "概念 / 01"
  ],
  "01 / Input layer": [
    "01 / အဝင်ဒေတာ",
    "01 / 输入层"
  ],
  "Evidence": [
    "အထောက်အထား",
    "证据"
  ],
  "Policy": [
    "အာမခံစည်းကမ်းချက်",
    "保单"
  ],
  "Assess the claim against its coverage.": [
    "အာမခံအကျုံးဝင်မှုနှင့် တိုက်ဆိုင်၍ တောင်းဆိုချက်ကို အကဲဖြတ်ပါ။",
    "根据保障范围评估理赔申请。"
  ],
  "02 / Interpret rules": [
    "02 / စည်းမျဉ်းများ နားလည်ခြင်း",
    "02 / 解读规则"
  ],
  "Read": [
    "ဖတ်ရှု",
    "阅读"
  ],
  "Clarify": [
    "ရှင်းလင်း",
    "澄清"
  ],
  "Assess": [
    "အကဲဖြတ်",
    "评估"
  ],
  "Define intended outcomes first.": [
    "မျှော်မှန်းရလဒ်ကို ဦးစွာ သတ်မှတ်ပါ။",
    "先定义预期结果。"
  ],
  "03 / Evaluation": [
    "03 / အကဲဖြတ်ခြင်း",
    "03 / 评估"
  ],
  "Approve": [
    "အတည်ပြု",
    "批准"
  ],
  "More info": [
    "ထပ်ဆောင်းအချက်အလက်",
    "补充信息"
  ],
  "Decline": [
    "ငြင်းပယ်",
    "拒绝"
  ],
  "evaluate → compare → refine": [
    "အကဲဖြတ် → နှိုင်းယှဉ် → ပြင်ဆင်",
    "评估 → 比较 → 优化"
  ],
  "Consistency through iteration.": [
    "အကြိမ်ကြိမ် ပြင်ဆင်၍ တည်ငြိမ်မှုရရှိစေခြင်း။",
    "通过迭代提高一致性。"
  ],
  "Illustrative / no client data": [
    "နမူနာ / ဖောက်သည်ဒေတာ မပါဝင်ပါ",
    "示意 / 不含客户数据"
  ],
  "● READY": [
    "● အသင့်",
    "● 就绪"
  ],
  "01 / INPUTS": [
    "01 / အဝင်ဒေတာ",
    "01 / 输入"
  ],
  "02 / BUSINESS RULES": [
    "02 / လုပ်ငန်းစည်းမျဉ်းများ",
    "02 / 业务规则"
  ],
  "03 / EVALUATION": [
    "03 / အကဲဖြတ်ခြင်း",
    "03 / 评估"
  ],
  "Scroll to rotate / conceptual architecture": [
    "လှည့်ကြည့်ရန် အောက်သို့ဆွဲပါ / စနစ်ပုံစံ နမူနာ",
    "滚动旋转 / 架构示意"
  ],
  "Technical leadership": [
    "နည်းပညာအဖွဲ့ ဦးဆောင်မှု",
    "技术领导力"
  ],
  "More than writing code.": [
    "ကုဒ်ရေးခြင်းထက် ပိုပါသည်။",
    "不只是编写代码。"
  ],
  "Technical lead on a multidisciplinary project involving 10+ team members, with responsibilities spanning architecture, requirements, code reviews and delivery.": [
    "အဖွဲ့ဝင် 10+ ဦးပါဝင်သည့် ကဏ္ဍစုံပရောဂျက်တွင် နည်းပညာအဖွဲ့ခေါင်းဆောင်အဖြစ် စနစ်ဗိသုကာ၊ လိုအပ်ချက်များ၊ ကုဒ်စစ်ဆေးမှုနှင့် ပရောဂျက်ပေးအပ်မှုတို့ကို တာဝန်ယူပါသည်။",
    "担任 10 人以上跨职能项目团队的技术负责人，负责架构、需求、代码审查和交付。"
  ],
  "02 / Leadership experience": [
    "02 / ဦးဆောင်မှုအတွေ့အကြုံ",
    "02 / 领导经验"
  ],
  "Beyond individual code.": [
    "တစ်ဦးတည်း ကုဒ်ရေးခြင်းထက် ပို၍",
    "超越个人代码。"
  ],
  "Engineering is also about helping teams build the right systems. Explore the four layers of my technical leadership.": [
    "အင်ဂျင်နီယာလုပ်ငန်းသည် အဖွဲ့များကို သင့်တော်သော စနစ်များ တည်ဆောက်နိုင်ရန် ကူညီခြင်းလည်း ဖြစ်သည်။ ကျွန်ုပ်၏ နည်းပညာဦးဆောင်မှု အပိုင်းလေးခုကို ကြည့်ရှုပါ။",
    "工程也意味着帮助团队构建正确的系统。探索我的四个技术领导维度。"
  ],
  "Build.": [
    "တည်ဆောက်ခြင်း။",
    "构建。"
  ],
  "Architecture, code reviews, AI systems and technical decisions.": [
    "စနစ်ဗိသုကာ၊ ကုဒ်စစ်ဆေးမှု၊ AI စနစ်များနှင့် နည်းပညာဆိုင်ရာ ဆုံးဖြတ်ချက်များ။",
    "系统架构、代码审查、AI 系统与技术决策。"
  ],
  "Interpret.": [
    "နားလည်ဖော်ထုတ်ခြင်း။",
    "解读。"
  ],
  "Understand business rules, clarify requirements and translate ambiguity into something the team can build.": [
    "လုပ်ငန်းစည်းမျဉ်းများကို နားလည်ပြီး လိုအပ်ချက်များကို ရှင်းလင်းကာ မရေရာသောအချက်များကို အဖွဲ့က တည်ဆောက်နိုင်သည့် ပုံစံသို့ ပြောင်းလဲခြင်း။",
    "理解业务规则、澄清需求，将模糊的问题转化为团队可实现的方案。"
  ],
  "Lead.": [
    "ဦးဆောင်ခြင်း။",
    "领导。"
  ],
  "Coordinate tasks, align engineers, review results and support technical delivery.": [
    "အလုပ်တာဝန်များ ညှိနှိုင်းခြင်း၊ အင်ဂျင်နီယာများကို ပူးပေါင်းဆောင်ရွက်စေခြင်း၊ ရလဒ်များ စစ်ဆေးခြင်းနှင့် နည်းပညာပိုင်းဆိုင်ရာ ပေးအပ်မှုကို ပံ့ပိုးခြင်း။",
    "协调任务、统一工程团队的目标、审查成果并支持技术交付。"
  ],
  "Deliver.": [
    "အပြီးသတ်ဆောင်ရွက်ခြင်း။",
    "交付。"
  ],
  "Manage changing priorities, communicate progress and take ownership of technical decisions.": [
    "ပြောင်းလဲနေသော ဦးစားပေးလုပ်ငန်းများကို စီမံခြင်း၊ တိုးတက်မှုများကို ဆက်သွယ်တင်ပြခြင်းနှင့် နည်းပညာဆုံးဖြတ်ချက်များကို တာဝန်ယူခြင်း။",
    "管理变化的优先事项、沟通进度，并对技术决策负责。"
  ],
  "03 / Selected achievements": [
    "03 / အောင်မြင်မှုများ",
    "03 / 精选成就"
  ],
  "Built. Tested. Achieved.": [
    "တည်ဆောက်။ စမ်းသပ်။ အောင်မြင်။",
    "构建。测试。成就。"
  ],
  "2025 / Claims category": [
    "2025 / အာမခံတောင်းဆိုမှုကဏ္ဍ",
    "2025 / 理赔类别"
  ],
  "Hackathon winner.": [
    "Hackathon ဆုရရှိမှု။",
    "黑客松冠军。"
  ],
  "AgentricAI was announced as the Claims category winner in Zurich's hackathon.": [
    "Zurich ၏ Hackathon ပြိုင်ပွဲတွင် AgentricAI ကို အာမခံတောင်းဆိုမှုကဏ္ဍ၏ အနိုင်ရအဖွဲ့အဖြစ် ကြေညာခဲ့ပါသည်။",
    "AgentricAI 在 Zurich 黑客松中获得理赔类别冠军。"
  ],
  "Hackathon announcement naming AgentricAI as Claims category winner": [
    "AgentricAI အနိုင်ရကြောင်း Hackathon ကြေညာချက်",
    "AgentricAI 获得理赔类别冠军的公告"
  ],
  "2023 / Diploma showcase": [
    "2023 / ဒီပလိုမာ ပရောဂျက်ပြပွဲ",
    "2023 / 文凭项目展示"
  ],
  "Excellence Award.": [
    "ထူးချွန်ဆု။",
    "卓越奖。"
  ],
  "Recognized for my Automatic Room Temperature Regulator project.": [
    "အခန်းအပူချိန် အလိုအလျောက်ထိန်းညှိစနစ် ပရောဂျက်အတွက် အသိအမှတ်ပြုဆု ရရှိခဲ့ပါသည်။",
    "凭借自动室温调节器项目获得认可。"
  ],
  "Archived university Excellence Award envelope": [
    "တက္ကသိုလ် ထူးချွန်ဆု၏ မှတ်တမ်းဓာတ်ပုံ",
    "大学卓越奖信封存档照片"
  ],
  "Project team members": [
    "ပရောဂျက်အဖွဲ့ဝင်များ",
    "项目团队成员"
  ],
  "Technical leadership.": [
    "နည်းပညာဦးဆောင်မှု။",
    "技术领导力。"
  ],
  "Architecture, code reviews, requirements and delivery across a multidisciplinary team.": [
    "ကဏ္ဍစုံအဖွဲ့တွင် စနစ်ဗိသုကာ၊ ကုဒ်စစ်ဆေးမှု၊ လိုအပ်ချက်များနှင့် ပရောဂျက်ပေးအပ်မှုကို တာဝန်ယူခြင်း။",
    "在跨职能团队中负责架构、代码审查、需求及交付。"
  ],
  "Exhibit 02 — Creator / YouTube": [
    "ပြခန်း 02 — ဖန်တီးသူ / YouTube",
    "展区 02 — 创作者 / YouTube"
  ],
  "05 / Content creation · Kuro Hein": [
    "05 / အကြောင်းအရာဖန်တီးမှု · Kuro Hein",
    "05 / 内容创作 · Kuro Hein"
  ],
  "More than an engineer.": [
    "အင်ဂျင်နီယာတစ်ဦးထက် ပို၍",
    "不只是一名工程师。"
  ],
  "Kuro Hein is my YouTube channel focused on short-form gaming stories and lore, from research and scriptwriting to voice-over and video editing.": [
    "Kuro Hein သည် ဂိမ်းဇာတ်လမ်းနှင့် နောက်ခံအကြောင်းအရာ ဗီဒီယိုတိုများ ဖန်တီးသည့် ကျွန်ုပ်၏ YouTube ချန်နယ်ဖြစ်ပြီး အချက်အလက်ရှာဖွေခြင်း၊ ဇာတ်ညွှန်းရေးခြင်း၊ အသံသွင်းခြင်းနှင့် ဗီဒီယိုတည်းဖြတ်ခြင်းတို့ကို ဆောင်ရွက်ပါသည်။",
    "Kuro Hein 是我的 YouTube 频道，专注于游戏短视频故事和世界观，从资料研究、脚本撰写到配音与剪辑。"
  ],
  "Reach. Connection.": [
    "ရောက်ရှိမှု။ ချိတ်ဆက်မှု။",
    "触达。连接。"
  ],
  "Building an audience through research, storytelling and editing. Channel statistics are from saved November 2026 analytics.": [
    "အချက်အလက်ရှာဖွေခြင်း၊ ဇာတ်လမ်းပြောခြင်းနှင့် တည်းဖြတ်ခြင်းဖြင့် ပရိသတ်တည်ဆောက်ခဲ့ပါသည်။ ချန်နယ်စာရင်းအင်းများသည် 2026 နိုဝင်ဘာလတွင် သိမ်းဆည်းထားသော ဒေတာဖြစ်ပါသည်။",
    "通过研究、叙事与剪辑积累观众。频道数据来自 2026 年 11 月保存的分析记录。"
  ],
  "Stories that travel.": [
    "လူအများထံ ရောက်ရှိသော ဇာတ်လမ်းများ။",
    "让故事走得更远。"
  ],
  "One Short published on July 6, 2025 reached one million views within six days and later reached 2.3 million, according to the saved analytics.": [
    "2025 ဇူလိုင် 6 ရက်တွင် တင်ခဲ့သော Short ဗီဒီယိုတစ်ခုသည် ခြောက်ရက်အတွင်း ကြည့်ရှုမှု တစ်သန်းရရှိခဲ့ပြီး သိမ်းဆည်းထားသည့် စာရင်းအင်းများအရ နောက်ပိုင်းတွင် 2.3 သန်းအထိ ရောက်ရှိခဲ့ပါသည်။",
    "根据保存的分析数据，2025 年 7 月 6 日发布的一条 Shorts 在六天内达到 100 万次观看，后来达到 230 万次。"
  ],
  "Creator story steps": [
    "ဖန်တီးမှု အဆင့်များ",
    "创作展示步骤"
  ],
  "Step 1: Creating": [
    "အဆင့် 1: ဖန်တီးခြင်း",
    "步骤 1：创作"
  ],
  "Step 2: Uploads": [
    "အဆင့် 2: ဗီဒီယိုများ",
    "步骤 2：发布"
  ],
  "Step 3: Dreaming": [
    "အဆင့် 3: ရလဒ်များ",
    "步骤 3：成果"
  ],
  "Visit Kuro Hein ↗": [
    "Kuro Hein သို့ သွားရန် ↗",
    "访问 Kuro Hein ↗"
  ],
  "Watch the viral Short ↗": [
    "လူကြိုက်များသော Short ကြည့်ရန် ↗",
    "观看热门 Shorts ↗"
  ],
  "SAVED CHANNEL ANALYTICS": [
    "သိမ်းဆည်းထားသော ချန်နယ်စာရင်းအင်း",
    "频道历史分析"
  ],
  "Lifetime channel views": [
    "ချန်နယ် စုစုပေါင်းကြည့်ရှုမှု",
    "频道累计观看量"
  ],
  "Stories worth sharing.": [
    "မျှဝေထိုက်သော ဇာတ်လမ်းများ။",
    "值得分享的故事。"
  ],
  "KURO HEIN / NOV 2026": [
    "KURO HEIN / နိုဝင်ဘာ 2026",
    "KURO HEIN / 2026 年 11 月"
  ],
  "Subscribers": [
    "စာရင်းသွင်းသူများ",
    "订阅者"
  ],
  "One frame at a time.": [
    "ဖရိမ်တစ်ခုချင်းစီ။",
    "每一帧都用心。"
  ],
  "VIRAL SHORT / JULY 2025": [
    "လူကြိုက်များသော SHORT / ဇူလိုင် 2025",
    "热门 SHORTS / 2025 年 7 月"
  ],
  "Views on one Short": [
    "Short တစ်ခု၏ ကြည့်ရှုမှု",
    "单条 Shorts 观看量"
  ],
  "Every frame matters.": [
    "ဖရိမ်တိုင်း အရေးပါသည်။",
    "每一帧都重要。"
  ],
  "VIDEO MILESTONE": [
    "ဗီဒီယို မှတ်တိုင်",
    "视频里程碑"
  ],
  "3D phone showing a conceptual YouTube Short": [
    "YouTube Short နမူနာပြသသော 3D ဖုန်း",
    "展示 YouTube Shorts 概念的 3D 手机"
  ],
  "Shorts / concept": [
    "Shorts / နမူနာ",
    "Shorts / 概念"
  ],
  "EDITING TIMELINE": [
    "တည်းဖြတ်မှု အချိန်လိုင်း",
    "剪辑时间线"
  ],
  "Scroll to scrub / illustrative media": [
    "တည်းဖြတ်မှုကြည့်ရန် အောက်သို့ဆွဲပါ / နမူနာမီဒီယာ",
    "滚动查看 / 媒体示意"
  ],
  "06 / Technology stack": [
    "06 / အသုံးပြုသည့် နည်းပညာများ",
    "06 / 技术栈"
  ],
  "My toolkit.": [
    "ကျွန်ုပ်၏ နည်းပညာများ။",
    "我的工具箱。"
  ],
  "Languages, frameworks and methods I have used across software, applied AI and creative projects.": [
    "ဆော့ဖ်ဝဲ၊ AI အသုံးချမှုနှင့် ဖန်တီးမှု ပရောဂျက်များတွင် အသုံးပြုခဲ့သော ပရိုဂရမ်ဘာသာစကားများ၊ framework များနှင့် နည်းလမ်းများ။",
    "我在软件、应用 AI 与创意项目中使用过的语言、框架和方法。"
  ],
  "01 / LANGUAGES": [
    "01 / ပရိုဂရမ်ဘာသာစကားများ",
    "01 / 编程语言"
  ],
  "Languages.": [
    "ပရိုဂရမ်ဘာသာစကားများ။",
    "语言。"
  ],
  "From web fundamentals to backend and AI development.": [
    "Web အခြေခံမှ backend နှင့် AI ဖွံ့ဖြိုးရေးအထိ။",
    "从 Web 基础到后端及 AI 开发。"
  ],
  "02 / WEB": [
    "02 / WEB",
    "02 / Web"
  ],
  "Full-stack.": [
    "Full-stack။",
    "全栈。"
  ],
  "User interfaces, backend services and web applications.": [
    "အသုံးပြုသူမျက်နှာပြင်များ၊ backend ဝန်ဆောင်မှုများနှင့် web application များ။",
    "用户界面、后端服务及 Web 应用。"
  ],
  "03 / AI + DATA": [
    "03 / AI + ဒေတာ",
    "03 / AI + 数据"
  ],
  "Applied AI.": [
    "AI အသုံးချမှု။",
    "应用 AI。"
  ],
  "Text embeddings": [
    "စာသား embeddings",
    "文本嵌入"
  ],
  "Prompt engineering": [
    "Prompt အင်ဂျင်နီယာ",
    "提示词工程"
  ],
  "Evaluation": [
    "အကဲဖြတ်ခြင်း",
    "评估"
  ],
  "Domain requirements, retrieval and data visualization.": [
    "လုပ်ငန်းလိုအပ်ချက်များ၊ အချက်အလက်ရှာဖွေမှုနှင့် ဒေတာကို ပုံဖော်ပြသခြင်း။",
    "领域需求、信息检索与数据可视化。"
  ],
  "04 / DELIVERY": [
    "04 / ပရောဂျက်ပေးအပ်မှု",
    "04 / 交付"
  ],
  "Leadership.": [
    "ဦးဆောင်မှု။",
    "领导力。"
  ],
  "Code review": [
    "ကုဒ်စစ်ဆေးမှု",
    "代码审查"
  ],
  "Architecture": [
    "စနစ်ဗိသုကာ",
    "架构"
  ],
  "Requirements": [
    "လိုအပ်ချက်များ",
    "需求"
  ],
  "Technical ownership and collaborative engineering.": [
    "နည်းပညာပိုင်း တာဝန်ယူခြင်းနှင့် ပူးပေါင်းအင်ဂျင်နီယာလုပ်ငန်း။",
    "技术责任与协作工程。"
  ],
  "Scroll to explore the exhibition →": [
    "ပြခန်းကြည့်ရှုရန် အောက်သို့ဆွဲပါ →",
    "滚动探索展区 →"
  ],
  "07 / About & contact": [
    "07 / အကြောင်းနှင့် ဆက်သွယ်ရန်",
    "07 / 关于与联系"
  ],
  "Always building something.": [
    "အမြဲတမ်း တစ်ခုခု ဖန်တီးနေပါသည်။",
    "始终在创造。"
  ],
  "Software, applied AI, creative media and interactive digital experiences.": [
    "ဆော့ဖ်ဝဲ၊ AI အသုံးချမှု၊ ဖန်တီးမှုမီဒီယာနှင့် အပြန်အလှန်အသုံးပြုနိုင်သော ဒစ်ဂျစ်တယ်အတွေ့အကြုံများ။",
    "软件、应用 AI、创意媒体与交互式数字体验。"
  ],
  "Personal Journey ↗": [
    "ကိုယ်ပိုင်ခရီးစဉ် ↗",
    "个人历程 ↗"
  ],
  "Explore the journey ↗": [
    "ခရီးစဉ်ကို ကြည့်ရှုရန် ↗",
    "探索历程 ↗"
  ],
  "Back to top ↑": [
    "အပေါ်သို့ ပြန်သွားရန် ↑",
    "返回顶部 ↑"
  ],
  "Developer, creator, technical lead. A personal portfolio and a life in layers.": [
    "ဆော့ဖ်ဝဲရေးသားသူ၊ ဖန်တီးသူ၊ နည်းပညာအဖွဲ့ခေါင်းဆောင်။ ကိုယ်ပိုင်လက်ရာများနှင့် ဘဝ၏ အလွှာများ။",
    "开发者、创作者、技术负责人。个人作品集与多层次的人生。"
  ],
  "04 / Selected work": [
    "04 / ရွေးချယ်ထားသော လက်ရာများ",
    "04 / 精选作品"
  ],
  "Ideas into systems.": [
    "စိတ်ကူးများမှ စနစ်များသို့။",
    "将想法变成系统。"
  ],
  "A selection of software, AI and web projects. Explore the exhibits to see the problems, my contributions and available demos.": [
    "ဆော့ဖ်ဝဲ၊ AI နှင့် web ပရောဂျက်များမှ ရွေးချယ်ထားသော လက်ရာများ။ ဖြေရှင်းထားသော ပြဿနာများ၊ ကျွန်ုပ်၏ ပါဝင်ဆောင်ရွက်မှုနှင့် ရရှိနိုင်သော demo များကို ကြည့်ရှုပါ။",
    "精选软件、AI 和 Web 项目。探索问题、我的贡献及可用演示。"
  ],
  "Select a project": [
    "ပရောဂျက် ရွေးချယ်ရန်",
    "选择项目"
  ],
  "Project preview": [
    "ပရောဂျက် အစမ်းမြင်ကွင်း",
    "项目预览"
  ],
  "PROJECT": [
    "ပရောဂျက်",
    "项目"
  ],
  "Interactive Complaint Plotter": [
    "အပြန်အလှန်အသုံးပြုနိုင်သော Complaint Plotter",
    "交互式投诉数据可视化"
  ],
  "Illustrative clustered complaint data, not real records": [
    "တိုင်ကြားမှုအုပ်စုများ၏ နမူနာဒေတာ၊ အစစ်အမှန်မှတ်တမ်းမဟုတ်ပါ",
    "投诉聚类示意数据，非真实记录"
  ],
  "Concept preview · open the real 2D/3D demo": [
    "နမူနာမြင်ကွင်း · 2D/3D demo အစစ်ကို ဖွင့်ရန်",
    "概念预览 · 打开实际 2D/3D 演示"
  ],
  "EVIDENCE + POLICY": [
    "အထောက်အထား + အာမခံစည်းကမ်းချက်",
    "证据 + 保单"
  ],
  "Assessment": [
    "အကဲဖြတ်ခြင်း",
    "评估"
  ],
  "Conceptual workflow · no client data": [
    "လုပ်ငန်းစဉ် နမူနာ · ဖောက်သည်ဒေတာ မပါ",
    "概念流程 · 不含客户数据"
  ],
  "Not every year moves forward.": [
    "နှစ်တိုင်း ရှေ့သို့ တိုးတက်နေသည်မဟုတ်ပါ။",
    "并非每一年都在前进。"
  ],
  "Interactive timeline · open Journey": [
    "အပြန်အလှန်အသုံးပြုနိုင်သော အချိန်လိုင်း · Journey ဖွင့်ရန်",
    "交互式时间线 · 打开历程"
  ],
  "My contribution.": [
    "ကျွန်ုပ်၏ ပါဝင်ဆောင်ရွက်မှု။",
    "我的贡献。"
  ],
  "Close embedded demo ↑": [
    "ထည့်သွင်းထားသော demo ပိတ်ရန် ↑",
    "关闭内嵌演示 ↑"
  ],
  "Load interactive demo ↓": [
    "အပြန်အလှန် demo ဖွင့်ရန် ↓",
    "加载交互演示 ↓"
  ],
  "Customer Complaint Plotter": [
    "ဖောက်သည်တိုင်ကြားမှု ဒေတာပုံဖော်စနစ်",
    "客户投诉数据可视化"
  ],
  "Data visualization / 2025": [
    "ဒေတာပုံဖော်ပြသမှု / 2025",
    "数据可视化 / 2025"
  ],
  "An interactive map of similar customer complaints, using text embeddings and dimensionality reduction to organize feedback into clusters.": [
    "စာသား embeddings နှင့် dimensionality reduction ကို အသုံးပြုပြီး ဆင်တူသော ဖောက်သည်တိုင်ကြားမှုများကို အုပ်စုဖွဲ့၍ အပြန်အလှန်ကြည့်ရှုနိုင်သည့် မြေပုံပုံစံဖြင့် ပြသသည့်စနစ်။",
    "使用文本嵌入和降维技术将客户反馈聚类，构建相似投诉的交互式地图。"
  ],
  "Built both frontend and backend: complaint ingestion, embedding, 3D coordinates, clustering, Typesense storage and graph exploration.": [
    "တိုင်ကြားမှုဒေတာ လက်ခံခြင်း၊ embedding၊ 3D ကိုဩဒိနိတ်များ၊ အုပ်စုဖွဲ့ခြင်း၊ Typesense တွင် သိမ်းဆည်းခြင်းနှင့် ဂရပ်ကြည့်ရှုခြင်းတို့အတွက် frontend နှင့် backend နှစ်ခုလုံးကို တည်ဆောက်ခဲ့ပါသည်။",
    "独立开发前后端：投诉数据导入、嵌入、三维坐标、聚类、Typesense 存储及图形探索。"
  ],
  "Open interactive demo": [
    "အပြန်အလှန် demo ဖွင့်ရန်",
    "打开交互演示"
  ],
  "E-commerce / University project": [
    "အွန်လိုင်းအရောင်းအဝယ် / တက္ကသိုလ်ပရောဂျက်",
    "电子商务 / 大学项目"
  ],
  "An online store for computer accessories, exploring web-based product catalogs and e-commerce development.": [
    "ကွန်ပျူတာပစ္စည်းများအတွက် အွန်လိုင်းစတိုး၊ web အခြေခံ ကုန်ပစ္စည်းစာရင်းနှင့် e-commerce ဖွံ့ဖြိုးရေးကို လေ့လာသည့် ပရောဂျက်။",
    "计算机配件网上商店，探索基于 Web 的商品目录和电子商务开发。"
  ],
  "University software project, with an existing backend repository and archived application screenshot.": [
    "Backend repository နှင့် application screenshot မှတ်တမ်းရှိသည့် တက္ကသိုလ်ဆော့ဖ်ဝဲပရောဂျက်။",
    "大学软件项目，保留了后端代码仓库及应用截图。"
  ],
  "Web development": [
    "Web ဖွံ့ဖြိုးရေး",
    "Web 开发"
  ],
  "E-commerce": [
    "အွန်လိုင်းအရောင်းအဝယ်",
    "电子商务"
  ],
  "Archived Tech Hive storefront": [
    "Tech Hive စတိုး၏ မှတ်တမ်းပုံ",
    "Tech Hive 店铺存档截图"
  ],
  "View backend repository": [
    "Backend repository ကြည့်ရန်",
    "查看后端仓库"
  ],
  "EZMednote — SOAP Report": [
    "EZMednote — SOAP အစီရင်ခံစာ",
    "EZMednote — SOAP 病历"
  ],
  "Healthcare technology / 2023": [
    "ကျန်းမာရေးနည်းပညာ / 2023",
    "医疗技术 / 2023"
  ],
  "A hackathon application that helps turn consultation audio into structured medical notes using the Subjective, Objective, Assessment and Plan format.": [
    "ဆေးကုသမှုဆွေးနွေးချက် အသံမှတ်တမ်းကို Subjective၊ Objective၊ Assessment နှင့် Plan (SOAP) ပုံစံ စနစ်တကျ ဆေးမှတ်တမ်းအဖြစ် ပြောင်းလဲပေးနိုင်ရန် ကူညီသည့် Hackathon application။",
    "黑客松应用，帮助将问诊音频转换为结构化病历，采用主观信息、客观信息、评估和计划（SOAP）格式。"
  ],
  "Full-stack application development in a four-person team. The team lead handled AI and report generation.": [
    "လေးဦးပါအဖွဲ့တွင် Full-stack application ဖွံ့ဖြိုးရေးကို ဆောင်ရွက်ခဲ့ပါသည်။ အဖွဲ့ခေါင်းဆောင်က AI နှင့် အစီရင်ခံစာထုတ်လုပ်မှုကို တာဝန်ယူခဲ့ပါသည်။",
    "在四人团队中负责全栈应用开发，团队负责人负责 AI 和病历生成。"
  ],
  "Medical documentation": [
    "ဆေးဘက်ဆိုင်ရာ မှတ်တမ်း",
    "医疗文档"
  ],
  "Original EZMednote application screenshot showing a consultation transcript and SOAP report": [
    "ဆွေးနွေးချက် စာသားမှတ်တမ်းနှင့် SOAP အစီရင်ခံစာ ပါဝင်သည့် EZMednote မူရင်း screenshot",
    "展示问诊转录及 SOAP 病历的 EZMednote 原始截图"
  ],
  "Keyboard E-commerce": [
    "ကီးဘုတ် အွန်လိုင်းစတိုး",
    "键盘电商网站"
  ],
  "Web development / University project": [
    "Web ဖွံ့ဖြိုးရေး / တက္ကသိုလ်ပရောဂျက်",
    "Web 开发 / 大学项目"
  ],
  "A mechanical keyboard e-commerce website, combining an interest in keyboards with web development.": [
    "ကီးဘုတ်များအပေါ် စိတ်ဝင်စားမှုကို web ဖွံ့ဖြိုးရေးနှင့် ပေါင်းစပ်ထားသည့် mechanical keyboard အွန်လိုင်းစတိုး။",
    "将对键盘的兴趣与 Web 开发结合的机械键盘电商网站。"
  ],
  "Built a university web project with a product catalog and storefront.": [
    "ကုန်ပစ္စည်းစာရင်းနှင့် အွန်လိုင်းစတိုးပါဝင်သော တက္ကသိုလ် web ပရောဂျက်ကို တည်ဆောက်ခဲ့ပါသည်။",
    "开发了包含商品目录和店铺页面的大学 Web 项目。"
  ],
  "Archived mechanical keyboard storefront": [
    "Mechanical keyboard စတိုး မှတ်တမ်းပုံ",
    "机械键盘店铺存档截图"
  ],
  "View repository": [
    "Repository ကြည့်ရန်",
    "查看代码仓库"
  ],
  "AI Insurance Solution": [
    "AI အာမခံဖြေရှင်းချက်",
    "AI 保险解决方案"
  ],
  "Applied AI / Hackathon winner": [
    "AI အသုံးချမှု / Hackathon အနိုင်ရ",
    "应用 AI / 黑客松冠军"
  ],
  "A claims assessment concept that interprets evidence and policy conditions to support consistent claim decisions.": [
    "အထောက်အထားနှင့် အာမခံစည်းကမ်းချက်များကို နားလည်ဖော်ထုတ်ပြီး အာမခံတောင်းဆိုမှုများအတွက် တည်ငြိမ်သော ဆုံးဖြတ်ချက်များကို ပံ့ပိုးသည့် စနစ်သဘောတရား။",
    "解读证据和保单条款，为一致的理赔决策提供支持的理赔评估概念。"
  ],
  "Full-stack engineering, business-rule interpretation and later technical leadership. Client-specific details are intentionally omitted.": [
    "Full-stack အင်ဂျင်နီယာလုပ်ငန်း၊ လုပ်ငန်းစည်းမျဉ်းများ ဖော်ထုတ်ခြင်းနှင့် နောက်ပိုင်းတွင် နည်းပညာဦးဆောင်မှုကို ဆောင်ရွက်ခဲ့ပါသည်။ ဖောက်သည်နှင့်သက်ဆိုင်သော အသေးစိတ်အချက်အလက်များကို မဖော်ပြထားပါ။",
    "负责全栈工程、业务规则解读，后来承担技术领导职责。客户专属细节有意省略。"
  ],
  "Applied AI": [
    "AI အသုံးချမှု",
    "应用 AI"
  ],
  "Business rules": [
    "လုပ်ငန်းစည်းမျဉ်းများ",
    "业务规则"
  ],
  "Interactive storytelling / Personal project": [
    "အပြန်အလှန် ဇာတ်လမ်းပြောခြင်း / ကိုယ်ပိုင်ပရောဂျက်",
    "交互式叙事 / 个人项目"
  ],
  "A personal archive combining a chronological timeline, photography, interactive chapters and motion design.": [
    "အချိန်အစဉ်လိုက် မှတ်တမ်း၊ ဓာတ်ပုံများ၊ အပြန်အလှန်ကြည့်ရှုနိုင်သည့် အခန်းများနှင့် motion design ကို ပေါင်းစပ်ထားသော ကိုယ်ပိုင်မှတ်တမ်း။",
    "融合时间线、摄影、交互章节与动效设计的个人档案。"
  ],
  "Design and development of this personal website and its interactive archive.": [
    "ဤကိုယ်ပိုင်ဝက်ဘ်ဆိုက်နှင့် အပြန်အလှန်အသုံးပြုနိုင်သော မှတ်တမ်းကို ဒီဇိုင်းရေးဆွဲ တည်ဆောက်ခဲ့ပါသည်။",
    "设计并开发此个人网站及交互式档案。"
  ],
  "Motion design": [
    "လှုပ်ရှားမှုဒီဇိုင်း",
    "动效设计"
  ],
  "Explore Journey": [
    "ခရီးစဉ် ကြည့်ရန်",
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
