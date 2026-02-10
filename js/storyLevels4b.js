/**
 * 闽教版四年级下册超级加厚版 U1-U4（45倍知识密度）
 * 每单元：200+词汇6层网络、8层语法、12场景（8主线+4跨学科）、5项目、高阶思维、深度文化
 */
export const STORAGE_KEY_4B = "luckyStoryProgress";

// ==================== 4b U1 Days of the Week 时间管理局 ====================
export const enhanced4bU1 = {
  id: "4b-u1",
  grade: 4,
  unit: 1,
  semester: "lower",
  title: "Days of the Week",
  subtitle: "时间管理局：星期与时间系统",
  enhanced: true,
  letters: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  vocabulary: [
    "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday",
    "week", "today", "weekend", "weekday", "schedule", "timetable", "routine"
  ],
  song: "Days of the Week",

  vocabularyNetwork: {
    core: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday", "week", "today"],
    family: {
      timeSystem: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday", "week", "weekend", "weekday", "month", "year", "today", "tomorrow", "yesterday", "hour", "minute", "morning", "afternoon", "evening"],
      weeklyActivities: ["have classes", "study", "do homework", "play football", "have piano lessons", "wake up", "have breakfast", "go to bed", "sleep in", "go shopping", "watch movies", "visit relatives", "relax", "exercise"],
      schoolSubjects: ["Chinese", "Math", "English", "Science", "PE", "Art", "Music", "Computer", "Moral Education", "compulsory", "elective", "required"],
      timeManagement: ["schedule", "timetable", "routine", "habit", "plan", "organize", "calendar", "planner", "reminder", "alarm", "prioritize", "balance", "time blocking"],
      emotionsAndAttitudes: ["excited", "enthusiastic", "motivated", "looking forward to", "dread", "anxious", "stressed", "bored", "relaxed", "happy", "tired", "energized"],
      timeExpressions: ["now", "currently", "last week", "next week", "this week", "on Monday", "on Mondays", "every day", "in the morning", "at 8:00", "for 45 minutes"],
    },
    chunks: [
      "What day is it today?",
      "It's Monday.",
      "We have English on Monday.",
      "We have Math on Monday, Wednesday, and Friday.",
      "My favorite day is Friday.",
      "I like Tuesday because we have Art.",
      "I always wake up at 7 on weekdays.",
      "Last Monday we had a test.",
      "Next Wednesday we will have a field trip.",
      "If it rains on Saturday, we'll stay home.",
    ],
    phonics: {
      "Mon": ["Monday", "month", "moment"],
      "Tue": ["Tuesday", "tune"],
      "Wed": ["Wednesday", "week"],
      "Fri": ["Friday", "friend", "fruit"],
    },
  },

  grammarLayers: {
    basic: {
      title: "基础星期表达",
      pattern: "What day is it today? / It's Monday. / on Monday, on Mondays",
      examples: ["What day is today?", "It's Monday.", "Today is Tuesday.", "We have PE on Friday."],
    },
    variations: {
      title: "课程与活动安排",
      items: [
        { form: "We have [subject] on [day].", note: "课程安排" },
        { form: "We have English every Monday.", note: "每周频率" },
        { form: "We have Math on Monday, Wednesday, and Friday.", note: "多天" },
        { form: "at 8:00, from 9:00 to 10:00, for 45 minutes", note: "时间点与时长" },
      ],
    },
    questions: {
      title: "喜好与偏好",
      ask: ["What's your favorite day?", "Do you like Monday?", "Why do you like Friday?"],
      answer: ["My favorite day is Friday.", "I like Tuesday because we have Art.", "I don't like Monday mornings.", "I prefer morning classes to afternoon classes."],
    },
    commonErrors: [
      { error: "What day is today? → I have Math.", correction: "What day is today? → It's Monday.", rule: "What day 问星期几，不是问课程" },
      { error: "on monday", correction: "on Monday", rule: "星期几首字母大写" },
      { error: "I like Tuesday more Monday.", correction: "I like Tuesday better than Monday.", rule: "比较用 better than" },
    ],
    contrasts: {
      title: "对比辨析",
      "on Monday vs on Mondays": { onMonday: "某个周一", onMondays: "每逢周一（习惯）" },
      "What day vs What date": { whatDay: "What day is it? → Monday", whatDate: "What's the date? → February 5" },
    },
    layer6: {
      title: "条件与假设",
      pattern: "If it's Monday, I have to wake up early. / If it rains on Saturday, we'll stay home.",
      examples: ["If every day were Saturday, I'd be happy.", "I wish it were Friday."],
    },
    layer7: {
      title: "间接引语与转述",
      pattern: "She asked what day it was. / He said that Monday was his favorite day.",
      examples: ["She asked what day it was.", "The teacher told us not to be late on Monday."],
    },
    layer8: {
      title: "学术与正式文体",
      pattern: "Data indicates that... / It is recommended that...",
      examples: ["Data indicates that Monday attendance is typically lower than Friday.", "It is recommended that high-stakes assessments be scheduled for Tuesday or Thursday."],
    },
  },

  scenarios: [
    { id: "temporal_anomaly", type: "main", title: "时间异常", instruction: "星期顺序被打乱！用 What day do you think it is? 采访并重组 Monday→Sunday。", npc: "Time Keeper" },
    { id: "missing_monday", type: "main", title: "消失的星期一", instruction: "Monday 消失了，一周只有六天。前往 Edge of Time 说服 Monday 回归。", npc: "Monday" },
    { id: "time_loop_tuesday", type: "main", title: "周二时间循环", instruction: "有人困在无尽的 Tuesday。找出触发循环的事件，用过去/将来表达破局。", npc: "Victim" },
    { id: "friday_epidemic", type: "main", title: "周五狂热", instruction: "人人幻想今天是 Friday。分析心理与社会影响，设计让每一天都被欣赏的方案。", npc: "Psychologist" },
    { id: "weekend_war", type: "main", title: "周末之争", instruction: "Saturday 与 Sunday 争执谁更好。调解并设计完美周末平衡（用 prefer / would rather）。", npc: "Saturday & Sunday" },
    { id: "time_travel", type: "main", title: "时间旅行", instruction: "穿越到 2035，看未来的 Monday 与教育。用将来时描述未来一周。", npc: "Future Lucky" },
    { id: "multiverse_week", type: "main", title: "多宇宙星期", instruction: "不同宇宙有 7 天/10 天/5 天周。比较优劣，用 comparative 与 superlative 论证。", npc: "Universe Guide" },
    { id: "chronos_boss", type: "main", title: "Boss：时间守护者 Chronos", instruction: "证明你理解每一天的价值：为 Monday 找 3 个优点、设计高效 Tuesday、平衡 Wednesday…", npc: "Chronos" },
    { id: "math_integration", type: "side", title: "跨学科·数学", instruction: "日历计算、日期差、星期几公式（Zeller）；用英语描述数据与优化。", npc: "Math Owl" },
    { id: "science_integration", type: "side", title: "跨学科·科学", instruction: "生物钟、睡眠周期、Blue Monday 心理；用客观表述写简短报告。", npc: "Science Owl" },
    { id: "business_integration", type: "side", title: "跨学科·商业", instruction: "周末消费、Black Friday/Cyber Monday、最佳营销日；用 data indicates 造句。", npc: "Business Owl" },
    { id: "culture_integration", type: "side", title: "跨学科·文化", instruction: "全球周末差异（伊斯兰周五、以色列周日）、罗马 8 日周、法国革命 10 日周。", npc: "Culture Owl" },
  ],

  boss: {
    id: "chronos",
    name: "时间守护者 Chronos",
    nameEn: "Chronos, Guardian of Time",
    weakPoint: "证明你理解每一天的价值与用途",
    rounds: [
      { gargoyle: "说出 Monday 的 3 个好处", playerMust: "用 I like Monday because... / Monday is good for...", note: "基础喜好" },
      { gargoyle: "设计最有效率的 Tuesday", playerMust: "用 We have... at... / I usually...", note: "安排与习惯" },
      { gargoyle: "若每天都是 Saturday，你会怎样？", playerMust: "用 If every day were Saturday, I would...", note: "虚拟语气", success: true },
    ],
    victoryText: "Every day has its purpose. 时间管理局认证通过！",
  },

  projectOutput: [
    { title: "个人周系统优化", instruction: "记录两周时间使用，分析模式，用 time blocking 重设计理想一周，实施并评估。", elements: ["audit", "analysis", "design", "implementation", "evaluation"] },
    { title: "学校时间表研究", instruction: "调查师生家长对课表满意度，对比他校与国际做法，提出改进建议并汇报。", steps: ["survey", "data", "comparison", "recommendations"] },
    { title: "全球星期文化比较", instruction: "比较中国、美国、中东、以色列、日本等周末与工作日文化，产出纪录片或网页。", elements: ["regions", "weekend timing", "attitudes"] },
    { title: "2050 年日历设计", instruction: "考虑火星日、太空站、AI 排程，设计新历法并说明理由。", elements: ["constraints", "proposal", "justification"] },
    { title: "创办周刊", instruction: "担任编辑，设计 Monday 动力、Tuesday 技巧、Wednesday 健康等栏目，产出首期。", elements: ["sections", "roles", "first issue"] },
  ],

  thinkingSkills: [
    { title: "时间智能", task: "理解时间的宏观（历史）—中观（周/月）—微观（日/时）—元认知（自己与时间的关系）", categories: ["macro", "meso", "micro", "meta"] },
    { title: "系统优化", task: "每周 168 小时固定，优化睡眠、学习、运动、社交、休闲等多目标与取舍。", categories: ["constraint", "variables", "tradeoffs"] },
    { title: "文化相对", task: "不同文化建构时间的方式不同，评估时考虑语境，综合多传统形成个人时间观。", venn: { chinese: "节气、农历", west: "weekend、punctuality", both: "cycle" } },
  ],

  culturalContent: [
    { title: "星期起源", english: { babylonian: "7-day week from 7 visible planets", jewish: "Sabbath", roman: "8-day nundinal cycle" }, chinese: { tradition: "星期与五行、七曜" }, comparison: "全球 7 日周标准化与各地起源不同" },
    { title: "全球周末差异", english: { friday: "Islamic holy day", saturday: "Jewish Sabbath", sunday: "Christian Lord's Day" }, chinese: { weekend: "周六日休息" }, comparison: "周末起始日与宗教、历史相关" },
    { title: "未来时间趋势", english: { trends: "4-day work week, flexible schedules, UBI" }, chinese: { future: "弹性工作、远程" }, comparison: "自动化与生命延长可能改变「周」的意义" },
  ],

  assessment: {
    formative: [
      { checkpoint: "时间异常调查", skill: "What day 问答与重组" },
      { checkpoint: "周一价值", skill: "喜好与原因表达" },
      { checkpoint: "习惯与安排", skill: "频率副词与时间从句" },
      { checkpoint: "跨学科应用", skill: "数学/科学/商业/文化表述" },
    ],
    summative: [
      { type: "listening", task: "听日程描述选正确星期与课程" },
      { type: "speaking", task: "介绍自己一周安排与最喜欢的一天" },
      { type: "reading", task: "读懂时间表与短文" },
      { type: "writing", task: "写理想一周计划" },
      { type: "project", task: "完成一项超级项目并汇报" },
    ],
    selfAssessment: [
      "I can ask and answer What day is it today?",
      "I can say what we have on each day",
      "I can express preferences about days and subjects",
      "I can use conditionals and reported speech about time",
    ],
  },

  selfCheckQuestions: [
    "我能用英语说出一周七天并正确书写吗？",
    "我能用 What day is it? 问答并说明某天有什么课吗？",
    "我能表达对某天的喜好及原因吗？",
    "我能用条件句和间接引语讨论时间吗？",
  ],
};

// ==================== 4b U2 Cleaning Day 清洁特工队 ====================
export const enhanced4bU2 = {
  id: "4b-u2",
  grade: 4,
  unit: 2,
  semester: "lower",
  title: "Cleaning Day",
  subtitle: "清洁特工队：清洁动作与进行时",
  enhanced: true,
  letters: ["Cc", "Ss", "Ff"],
  vocabulary: ["clean", "sweep", "floor", "window", "desk", "tidy", "mop", "wash", "broom", "vacuum", "dust", "wipe", "organize", "trash"],
  song: "Cleaning Song",

  vocabularyNetwork: {
    core: ["clean", "sweep", "floor", "window", "desk", "tidy", "books", "trash"],
    family: {
      cleaningActions: ["sweep", "mop", "wipe", "dust", "scrub", "wash", "rinse", "vacuum", "polish", "disinfect", "tidy", "organize", "put away", "throw away", "remove", "clear"],
      tools: ["broom", "mop", "bucket", "cloth", "sponge", "brush", "vacuum cleaner", "dustpan", "trash can", "spray", "detergent", "soap", "bleach"],
      spaces: ["floor", "window", "desk", "blackboard", "classroom", "corridor", "bathroom", "corner", "aisle", "playground"],
      presentContinuous: ["am cleaning", "is sweeping", "are tidying", "is being cleaned", "are being washed"],
      responsibility: ["duty", "responsibility", "teamwork", "cooperation", "take turns", "do one's share"],
      ecoCleaning: ["recycle", "reusable", "eco-friendly", "green cleaning", "save water", "reduce waste"],
    },
    chunks: [
      "I am cleaning the board.",
      "She is sweeping the floor.",
      "They are tidying the books.",
      "We are washing the windows.",
      "The floor is being swept.",
      "I clean my room every Saturday.",
      "We are having a cleaning day this afternoon.",
    ],
    phonics: {
      Cc: ["clean", "classroom", "corner"],
      Ss: ["sweep", "sponge", "scrub"],
      Ff: ["floor", "fresh", "finish"],
    },
  },

  grammarLayers: {
    basic: {
      title: "现在进行时基础",
      pattern: "am/is/are + verb-ing：动作正在进行",
      examples: ["I am cleaning the board.", "She is sweeping the floor.", "They are tidying the books."],
    },
    variations: {
      title: "现在进行时 vs 一般现在时",
      items: [
        { form: "I am cleaning now. (此刻)", note: "进行时" },
        { form: "I clean the classroom every day. (习惯)", note: "一般现在时" },
        { form: "We are having a test next Monday. (将来安排)", note: "进行时表将来" },
      ],
    },
    questions: {
      title: "过去进行时与完成进行时",
      ask: ["What were you doing when I called?", "How long have you been cleaning?"],
      answer: ["I was washing the windows when you called.", "I have been cleaning for two hours.", "The floor has been mopped."],
    },
    commonErrors: [
      { error: "I cleaning the room.", correction: "I am cleaning the room.", rule: "需 be + -ing" },
      { error: "He is clean the floor.", correction: "He is cleaning the floor.", rule: "动词用 -ing 形式" },
      { error: "The window is clean.", correction: "The window is being cleaned. (正在被擦)", rule: "被动进行时" },
    ],
    contrasts: {
      title: "对比辨析",
      "clean (adj) vs clean (v)": { adjective: "The room is clean.", verb: "I am cleaning the room." },
      "have sth done vs do oneself": { haveDone: "I had my room cleaned.", doSelf: "I cleaned my room." },
    },
    layer6: {
      title: "被动语态",
      pattern: "am/is/are being + 过去分词",
      examples: ["The floor is being swept.", "The windows are being washed.", "The classroom was being cleaned when I arrived."],
    },
    layer7: {
      title: "使役与复杂结构",
      pattern: "have sth done / get sb to do / make sb do",
      examples: ["I had my classroom cleaned.", "She got her brother to tidy his room.", "The teacher made us clean the classroom."],
    },
    layer8: {
      title: "学术与正式文体",
      pattern: "The cleaning process involves... / Data indicates that...",
      examples: ["The cleaning process involves preparation, execution, and verification.", "Data indicates that regular maintenance reduces long-term costs."],
    },
  },

  scenarios: [
    { id: "mess_emergency", type: "main", title: "脏乱紧急", instruction: "30 分钟后贵宾来访，全校大扫除。分配任务、汇报进度：I am sweeping... She is washing...", npc: "Principal" },
    { id: "biohazard", type: "main", title: "生物危害", instruction: "实验室化学品泄漏，按安全步骤 containment → decontaminate，用被动与进行时描述。", npc: "Safety Officer" },
    { id: "ancient_artifact", type: "main", title: "古物修复", instruction: "清洁 2000 年文物，用 gentle、carefully、is being cleaned 描述过程。", npc: "Archaeologist" },
    { id: "zero_gravity", type: "main", title: "太空清洁", instruction: "空间站无重力清洁：灰尘漂浮、液体成球。用 is floating、are running 描述。", npc: "Astronaut" },
    { id: "surgical_sterile", type: "main", title: "手术室灭菌", instruction: "手术室须 100% 无菌。用 is being sterilized、have been monitoring 写步骤。", npc: "Nurse" },
    { id: "disaster_relief", type: "main", title: "灾后清洁", instruction: "洪水后社区清洁，分工与进度：We have been working since dawn. Ten houses have been cleaned. ", npc: "Volunteer" },
    { id: "digital_cleanup", type: "main", title: "数字大扫除", instruction: "整理电脑：桌面、邮件、旧文件。用 My desktop is being organized. 等描述。", npc: "IT Guide" },
    { id: "perfection_boss", type: "main", title: "Boss：完美主义幽灵", instruction: "幽灵永远不满意。用 We have cleaned thoroughly. / Good enough is better than perfect. 说服。", npc: "Perfectionist Phantom" },
    { id: "chemistry", type: "side", title: "跨学科·化学", instruction: "清洁剂成分、pH、表面活性剂；用英语描述实验与结论。", npc: "Chemistry Owl" },
    { id: "biology", type: "side", title: "跨学科·生物", instruction: "细菌、病毒、有益微生物与过度清洁；写简短研究报告。", npc: "Biology Owl" },
    { id: "psychology", type: "side", title: "跨学科·心理", instruction: "杂乱与压力、清洁习惯与决策疲劳；设计问卷并总结。", npc: "Psychology Owl" },
    { id: "economics", type: "side", title: "跨学科·经济", instruction: "清洁产业、专业 vs  DIY 成本、机器人吸尘器；做成本分析。", npc: "Economics Owl" },
  ],

  boss: {
    id: "perfectionist_phantom",
    name: "完美主义幽灵",
    nameEn: "Perfectionist Phantom",
    weakPoint: "理解「足够好」优于「无限追求完美」",
    rounds: [
      { demon: "还有灰尘！重来！", playerCounter: "We have cleaned thoroughly. Some dust is natural.", note: "结果表述" },
      { demon: "会再脏的，何必打扫？", playerCounter: "Cleaning is maintenance, not one-time perfection.", note: "过程价值", success: true },
    ],
    victoryText: "Good enough is better than perfect paralysis. 清洁特工队认证！",
  },

  projectOutput: [
    { title: "学校清洁系统设计", instruction: "调研现状→设计日程与标准→试点→汇报实施计划。", steps: ["research", "design", "pilot", "implementation"] },
    { title: "环保清洁剂研发", instruction: "用醋、小苏打、柑橘等研制有效清洁剂，测试并写产品说明。", elements: ["formulation", "effectiveness", "safety", "packaging"] },
    { title: "清洁服务公司创业", instruction: "完成商业计划：市场、服务、定价、运营、营销、财务与路演。", elements: ["business plan", "pitch"] },
    { title: "校园卫生运动", instruction: "设计倡导活动：海报、教育、激励与评估，汇报成效。", elements: ["awareness", "education", "incentives", "measurement"] },
    { title: "未来卫生技术愿景", instruction: "设想 2050 年：机器人、纳米、生物技术、AI 排程；写愿景与伦理框架。", elements: ["technology", "scenarios", "ethics"] },
  ],

  thinkingSkills: [
    { title: "系统思维", task: "清洁与健康、环境、经济、心理的关联；反馈回路与杠杆点。", categories: ["interconnectedness", "feedback", "leverage"] },
    { title: "设计思维", task: "共情用户（学生/教师/清洁工）→定义问题→构思方案→原型→测试。", categories: ["empathize", "define", "ideate", "prototype", "test"] },
    { title: "批判思维", task: "评估「越干净越好」等假设；多利益相关者视角与伦理。", categories: ["evidence", "assumptions", "stakeholders"] },
  ],

  culturalContent: [
    { title: "清洁史", english: { rome: "Public baths, aqueducts", modern: "Germ theory, public health" }, chinese: { tradition: "扫尘、沐浴习俗" }, comparison: "宗教与卫生观的演变" },
    { title: "全球清洁文化", english: { japan: "Osoji 大扫除、学生扫教室", germany: "Kehrwoche" }, chinese: { school: "值日、大扫除" }, comparison: "清洁与品格、公民责任" },
    { title: "未来清洁", english: { tech: "Robots, self-cleaning materials", balance: "Microbiome awareness" }, chinese: { future: "智能清洁" }, comparison: "自动化与健康平衡" },
  ],

  assessment: {
    formative: [
      { checkpoint: "紧急大扫除", skill: "进行时分配与汇报" },
      { checkpoint: "安全与被动", skill: "被动语态与流程描述" },
      { checkpoint: "使役与学术", skill: "have done / 正式表述" },
    ],
    summative: [
      { type: "listening", task: "听清洁指令与描述选图/填空" },
      { type: "speaking", task: "描述清洁过程与分工" },
      { type: "writing", task: "写清洁步骤或小报告" },
      { type: "project", task: "完成一项超级项目" },
    ],
    selfAssessment: [
      "I can use present continuous for cleaning actions",
      "I can contrast present continuous and simple present",
      "I can use passive voice for cleaning processes",
      "I can describe cleaning in formal register",
    ],
  },

  selfCheckQuestions: [
    "我能用现在进行时描述正在做的清洁吗？",
    "我能区分进行时与一般现在时（习惯）吗？",
    "我能用被动语态说明「正在被清洁」吗？",
    "我能用学术语气写简短清洁流程吗？",
  ],
};

// ==================== 4b U3 School Subjects 学科探索学院 ====================
export const enhanced4bU3 = {
  id: "4b-u3",
  grade: 4,
  unit: 3,
  semester: "lower",
  title: "School Subjects",
  subtitle: "学科探索学院：学科与学习过程",
  enhanced: true,
  letters: ["Mm", "Ss", "Aa"],
  vocabulary: ["subject", "Math", "English", "Science", "Music", "Art", "PE", "Computer", "like", "favorite", "interesting", "because", "learn", "study"],
  song: "My Favorite Subject",

  vocabularyNetwork: {
    core: ["subject", "Math", "English", "Science", "Music", "Art", "PE", "Computer"],
    family: {
      subjectsStem: ["Mathematics", "Algebra", "Geometry", "Physics", "Chemistry", "Biology", "Computer Science", "Programming", "Engineering", "Technology"],
      subjectsHumanities: ["Literature", "History", "Geography", "Philosophy", "Psychology", "Sociology", "Economics", "Civics", "Politics"],
      subjectsArts: ["Visual Arts", "Music", "Drama", "Dance", "Film", "Design", "Choir", "Band", "Orchestra"],
      learningProcess: ["learn", "study", "master", "understand", "analyze", "practice", "revise", "memorize", "apply", "create", "evaluate", "comprehend"],
      cognitiveAbilities: ["knowledge", "comprehension", "critical thinking", "problem solving", "creativity", "memory", "attention", "curiosity"],
      assessment: ["test", "exam", "quiz", "assignment", "project", "presentation", "grade", "score", "feedback", "rubric"],
    },
    chunks: [
      "I like Math.",
      "I don't like History.",
      "I like Science because it is interesting.",
      "I like English better than Math.",
      "Science is more interesting than History.",
      "I think that Math is important.",
      "The subject that I like most is Music.",
      "If I could choose, I would study only Art.",
    ],
    phonics: {
      Mm: ["Math", "Music", "master"],
      Ss: ["Science", "subject", "study"],
      Aa: ["Art", "Algebra", "analyze"],
    },
  },

  grammarLayers: {
    basic: {
      title: "基础喜好",
      pattern: "I like / I don't like + subject",
      examples: ["I like Math.", "I don't like History.", "My favorite subject is Science."],
    },
    variations: {
      title: "because 从句与比较级",
      items: [
        { form: "I like Science because it is interesting.", note: "原因" },
        { form: "I like English better than Math.", note: "比较" },
        { form: "Science is more interesting than History.", note: "多音节比较级" },
      ],
    },
    questions: {
      title: "宾语从句与定语从句",
      ask: ["What do you think about Math?", "Which subject do you like most?"],
      answer: ["I think that Math is important.", "The subject that I like most is Music.", "Teachers who inspire us are memorable."],
    },
    commonErrors: [
      { error: "I like Science because it interesting.", correction: "I like Science because it is interesting.", rule: "because 后需完整从句" },
      { error: "Math is more easy than Physics.", correction: "Math is easier than Physics.", rule: "easy 比较级为 easier" },
      { error: "I think Math is important. (that 可省)", correction: "I think (that) Math is important.", rule: "宾语从句 that 可省略" },
    ],
    contrasts: {
      title: "对比辨析",
      "like vs prefer": { like: "I like Math.", prefer: "I prefer Math to History." },
      "interesting vs interested": { interesting: "Science is interesting.", interested: "I am interested in Science." },
    },
    layer6: {
      title: "虚拟语气",
      pattern: "If I could..., I would... / I wish I were...",
      examples: ["If I could choose, I would study only Art.", "I wish I were better at Math."],
    },
    layer7: {
      title: "分词结构",
      pattern: "Studying Math develops... / Interested students learn more.",
      examples: ["Studying Math develops logical thinking.", "Interested students learn more."],
    },
    layer8: {
      title: "学术论证",
      pattern: "While some argue that..., others contend that...",
      examples: ["While some argue that STEM is crucial for the economy, others contend that arts foster creativity essential for innovation."],
    },
  },

  scenarios: [
    { id: "subject_crisis", type: "main", title: "选科危机", instruction: "升学选科决定未来。用 VR 体验不同学科，用 I like... because... / I think that... 做选择与理由。", npc: "Counselor" },
    { id: "interdisciplinary", type: "main", title: "跨学科任务", instruction: "火星基地设计需多学科。小组各负责一科，用 We need... from... / This subject helps... 综合。", npc: "Mission Commander" },
    { id: "subject_personification", type: "main", title: "学科拟人", instruction: "学科化身角色争执谁重要。用 Math is logical. / Art is creative. 描述并达成「彼此需要」。", npc: "Subject Characters" },
    { id: "career_simulation", type: "main", title: "职业模拟", instruction: "体验医生/工程师/艺术家一周，用 All careers need multiple subjects 总结。", npc: "Career Guide" },
    { id: "stem_vs_arts", type: "main", title: "STEM vs 艺术辩论", instruction: "双方陈述理由，用 STEAM、interdisciplinary 提出综合方案。", npc: "Debate Judge" },
    { id: "learning_style", type: "main", title: "学习风格", instruction: "发现视觉/听觉/动觉型，用 I learn best by... / For me, ... works. 优化策略。", npc: "Learning Coach" },
    { id: "knowledge_integration", type: "main", title: "知识整合", instruction: "气候/贫困等复杂问题需多学科，用 Science + Economics + Ethics 写短论。", npc: "Synthesis Guide" },
    { id: "wisdom_boss", type: "main", title: "Boss：智慧守护者 Sophia", instruction: "试炼：深度（一科专长）、广度（跨科理解）、应用、创造、教学、智慧。", npc: "Sophia" },
    { id: "neuroscience", type: "side", title: "跨学科·神经科学", instruction: "记忆形成、睡眠与学习、间隔重复；用英语描述实验与结论。", npc: "Neuroscience Owl" },
    { id: "sociology", type: "side", title: "跨学科·社会学", instruction: "社会如何塑造课程、隐性课程、文凭主义；比较不同教育体系。", npc: "Sociology Owl" },
    { id: "economics_edu", type: "side", title: "跨学科·教育经济", instruction: "教育回报、信号理论、学生债务；计算不同路径的 ROI。", npc: "Economics Owl" },
    { id: "philosophy", type: "side", title: "跨学科·知识哲学", instruction: "什么值得学、教育目的；辩论博雅与职业训练。", npc: "Philosophy Owl" },
  ],

  boss: {
    id: "sophia",
    name: "智慧守护者 Sophia",
    nameEn: "Sophia, Guardian of Wisdom",
    weakPoint: "展现深度、广度、应用、创造与教学",
    rounds: [
      { demon: "深度：展示一门学科的专长", playerMust: "用专业词汇与从句说明一个概念", note: "宾语/定语从句" },
      { demon: "广度：说明学科如何互相需要", playerMust: "用 While... others contend... 综合论述", note: "学术论证", success: true },
    ],
    victoryText: "Wisdom is knowing when to use what knowledge. 学科探索学院认证！",
  },

  projectOutput: [
    { title: "个人理想课程设计", instruction: "若可自设计教育：科目、时间、教法、评估；研究依据并向「教委」汇报。", elements: ["subjects", "allocation", "methods", "rationale"] },
    { title: "学科纪录片", instruction: "选一科深入：历史、人物、方法、未来；产出 15 分钟纪录片或网页。", elements: ["history", "figures", "methods", "future"] },
    { title: "职业路径规划", instruction: "调研感兴趣职业所需学科与技能、多条路径、备选与时间线。", steps: ["research", "pathways", "backup", "timeline"] },
    { title: "教育改革提案", instruction: "识别当前教育问题、证据、方案、实施与评估，面向政策制定者。", elements: ["problem", "evidence", "solution", "evaluation"] },
    { title: "2050 年大学设计", instruction: "在 AI、终身学习、全球化、气候背景下设计未来大学并论证。", elements: ["drivers", "features", "technology", "justification"] },
  ],

  thinkingSkills: [
    { title: "分类与比较", task: "按 STEM/人文/艺术分类学科；比较不同学科的方法与价值。", categories: ["STEM", "humanities", "arts"] },
    { title: "论证与反驳", task: "用 While some argue... others contend... 与证据支持观点。", categories: ["claim", "evidence", "counterargument"] },
    { title: "元认知", task: "反思自己的学习风格与策略，优化不同学科的学习方法。", categories: ["style", "strategy", "reflection"] },
  ],

  culturalContent: [
    { title: "学科史", english: { liberal: "Liberal arts tradition", stem: "STEM rise in 20th century" }, chinese: { tradition: "六艺、科举、现代分科" }, comparison: "不同文化对「值得学的知识」的定义" },
    { title: "全球课程", english: { ib: "IB", ap: "AP", national: "National curricula" }, chinese: { gaokao: "高考与选科" }, comparison: "评估与分流如何影响学科地位" },
    { title: "未来学科", english: { ai: "AI literacy", climate: "Climate across subjects" }, chinese: { future: "新工科、交叉学科" }, comparison: "新兴学科与跨学科趋势" },
  ],

  assessment: {
    formative: [
      { checkpoint: "选科与理由", skill: "like because / prefer" },
      { checkpoint: "比较与从句", skill: "better than / I think that" },
      { checkpoint: "学术论证", skill: "While... others contend" },
    ],
    summative: [
      { type: "listening", task: "听学科介绍与观点选填" },
      { type: "speaking", task: "介绍最喜欢学科及原因并比较" },
      { type: "writing", task: "写学科比较或小议论文" },
      { type: "project", task: "完成一项超级项目" },
    ],
    selfAssessment: [
      "I can express likes and preferences about subjects",
      "I can use because and comparative structures",
      "I can use object and relative clauses",
      "I can write a short academic argument",
    ],
  },

  selfCheckQuestions: [
    "我能用 I like... because... 说明喜欢某科的原因吗？",
    "我能用比较级比较学科吗？",
    "我能用宾语从句和定语从句表达观点吗？",
    "我能用学术句式写简短论证吗？",
  ],
};

// ==================== 4b U4 Transportation 交通指挥官 ====================
export const enhanced4bU4 = {
  id: "4b-u4",
  grade: 4,
  unit: 4,
  semester: "lower",
  title: "Transportation",
  subtitle: "交通指挥官：交通工具与出行",
  enhanced: true,
  letters: ["Bb", "Cc", "Tt"],
  vocabulary: ["bus", "car", "bike", "subway", "taxi", "plane", "train", "on foot", "by bus", "take", "ride", "go to school", "traffic", "station"],
  song: "How Do You Go to School?",

  vocabularyNetwork: {
    core: ["bus", "car", "bike", "subway", "taxi", "plane", "ship", "train", "on foot", "by"],
    family: {
      vehiclesLand: ["bus", "coach", "subway", "metro", "train", "taxi", "car", "van", "truck", "motorcycle", "scooter", "bicycle", "bike", "e-bike", "skateboard"],
      vehiclesWater: ["ship", "boat", "ferry", "yacht", "canoe", "submarine"],
      vehiclesAir: ["plane", "airplane", "helicopter", "drone", "balloon", "rocket", "spaceship"],
      infrastructure: ["road", "street", "highway", "bridge", "tunnel", "station", "stop", "terminal", "port", "airport", "platform", "parking lot", "bike lane"],
      travelBehavior: ["commute", "travel", "go", "come", "leave", "arrive", "board", "get on", "get off", "transfer", "book", "reserve", "delay", "cancel", "route", "destination"],
      impactAndPolicy: ["congestion", "traffic jam", "pollution", "emissions", "sustainability", "safety", "fare", "toll", "policy", "public transport", "car sharing", "bike sharing"],
    },
    chunks: [
      "How do you go to school?",
      "I go to school by bus.",
      "I take the subway.",
      "I ride my bike.",
      "I go on foot.",
      "How long does it take?",
      "It takes 30 minutes.",
      "Taking the bus is cheaper than driving.",
      "You should take the subway.",
      "If it rains, I will take a taxi.",
    ],
    phonics: {
      Bb: ["bus", "bike", "bridge"],
      Cc: ["car", "commute", "cycle"],
      Tt: ["train", "taxi", "traffic"],
    },
  },

  grammarLayers: {
    basic: {
      title: "基础交通方式",
      pattern: "by bus / on foot / take the subway / ride a bike",
      examples: ["I go to school by bus.", "I take the subway.", "I ride my bike.", "I walk. I go on foot."],
    },
    variations: {
      title: "出行询问与描述",
      items: [
        { form: "How do you go to school?", note: "方式" },
        { form: "How long does it take? It takes 30 minutes.", note: "时长" },
        { form: "How far is it? It's 5 kilometers.", note: "距离" },
      ],
    },
    questions: {
      title: "比较级与建议",
      ask: ["Which is faster, the bus or the subway?", "What should I take?"],
      answer: ["The subway is faster than the bus.", "Taking the bus is cheaper than driving.", "You should take the subway.", "Why don't you walk? You'd better leave early."],
    },
    commonErrors: [
      { error: "I by bus to school.", correction: "I go to school by bus. / I take the bus to school.", rule: "by 与交通工具之间无冠词；或用 take" },
      { error: "I take bus.", correction: "I take the bus.", rule: "take 后要 the + 交通工具" },
      { error: "It take 30 minutes.", correction: "It takes 30 minutes.", rule: "第三人称单数 takes" },
    ],
    contrasts: {
      title: "对比辨析",
      "by bus vs take the bus": { byBus: "I go by bus. (方式)", takeTheBus: "I take the bus. (动作)" },
      "faster vs more fast": { correct: "The subway is faster.", wrong: "more fast" },
    },
    layer6: {
      title: "条件句与被动语态",
      pattern: "If it rains, I will take a taxi. / The road was built in 1990.",
      examples: ["If I had a car, I would drive.", "The bridge is being repaired.", "The new line will be opened next year."],
    },
    layer7: {
      title: "报告与说明",
      pattern: "The data indicates that... / The survey shows that...",
      examples: ["The data indicates that public transport usage has increased by 20%.", "The survey shows that cycling is growing."],
    },
    layer8: {
      title: "政策论证与学术写作",
      pattern: "While... offer..., research demonstrates that...",
      examples: ["While private vehicles offer convenience, research demonstrates that investment in public transport yields greater societal benefits in terms of congestion, air quality, and equity."],
    },
  },

  scenarios: [
    { id: "rush_hour", type: "main", title: "早高峰危机", instruction: "交通指挥中心应对大拥堵。用指令与状态汇报：Reroute... / The bridge is blocked. / We are dispatching...", npc: "Traffic Commander" },
    { id: "accident_response", type: "main", title: "事故应急", instruction: "高速公路多车碰撞：应急、调查、清理、恢复。用被动与时间顺序描述。", npc: "Emergency Chief" },
    { id: "new_route", type: "main", title: "新线路规划", instruction: "新区需要交通。分析现状与选项（BRT/轻轨/自行车高速），用 data indicates 汇报。", npc: "Planner" },
    { id: "international_journey", type: "main", title: "国际行程", instruction: "规划环球旅行：多模式、签证、时区、预算；用 How do we get to...? It takes... 讨论。", npc: "Travel Agent" },
    { id: "future_city", type: "main", title: "未来城市交通", instruction: "设计 2050 年交通：零排放、无障碍、多模式衔接；用 will be / is expected to 描述。", npc: "City Council" },
    { id: "environmental_emergency", type: "main", title: "环境紧急", instruction: "空气危机下的交通管制：单双号、免费公交、远程办公；用 should / must / policy 讨论。", npc: "Environment Officer" },
    { id: "av_debate", type: "main", title: "自动驾驶听证", instruction: "市议会关于自动驾驶部署的听证：安全、就业、隐私、责任；用 evidence / research shows 论证。", npc: "Council Chair" },
    { id: "logistics_boss", type: "main", title: "Boss：供应链大师", instruction: "协调全球多式联运：船、铁路、卡车、空运；应对延误与危机，用被动与条件句。", npc: "Supply Chain Master" },
    { id: "physics", type: "side", title: "跨学科·物理", instruction: "力、摩擦、空气动力、能效；计算速度与油耗，用英语描述。", npc: "Physics Owl" },
    { id: "environmental_science", type: "side", title: "跨学科·环境科学", instruction: "生命周期、碳核算、空气质量；建模情景与低碳方案。", npc: "Env Science Owl" },
    { id: "urban_planning", type: "side", title: "跨学科·城市规划", instruction: "公交导向开发、完整街道、15 分钟城市；模拟城市形态与出行选择。", npc: "Planning Owl" },
    { id: "transport_economics", type: "side", title: "跨学科·交通经济", instruction: "成本效益、外部性、定价策略；案例：伦敦/新加坡拥堵收费，设计最优定价。", npc: "Economics Owl" },
  ],

  boss: {
    id: "supply_chain_master",
    name: "供应链大师",
    nameEn: "Supply Chain Master",
    weakPoint: "多式联运协调与突发应对",
    rounds: [
      { demon: "协调船—铁路—卡车—空运一批货物", playerMust: "用 The cargo is being loaded. / It will be transferred at... 描述流程", note: "被动与顺序" },
      { demon: "暴雪导致延误，重新规划", playerMust: "用 If... we will... / The shipment has been delayed. 提出方案", note: "条件与被动", success: true },
    ],
    victoryText: "You are the Transportation Commander. 交通指挥官认证！",
  },

  projectOutput: [
    { title: "上学路线优化", instruction: "统计学生出行方式与痛点，提出拼车/步行巴士/自行车队等方案并试点评估。", steps: ["data", "analysis", "solutions", "pilot"] },
    { title: "可持续交通计划", instruction: "测算学校交通碳足迹，设定 5 年减半目标，提出设施、激励与教育措施并监测。", elements: ["baseline", "targets", "measures", "monitoring"] },
    { title: "交通服务公司", instruction: "识别未满足的出行需求，设计服务与商业计划，向「投资者」路演。", elements: ["niche", "service", "business plan", "pitch"] },
    { title: "交通政策白皮书", instruction: "选一社区交通问题，证据分析、多方案比较、明确建议并倡导。", elements: ["issue", "research", "options", "recommendation"] },
    { title: "未来出行愿景 2050", instruction: "技术、社会、环境趋势下的情景，首选愿景与路线图，TED 式演讲。", elements: ["trends", "scenarios", "vision", "roadmap"] },
  ],

  thinkingSkills: [
    { title: "系统优化", task: "在成本、时间、可靠性与碳之间做多目标权衡。", categories: ["cost", "time", "reliability", "carbon"] },
    { title: "政策论证", task: "用证据与反论构建政策建议：While... research demonstrates...", categories: ["claim", "evidence", "counterargument"] },
    { title: "未来思维", task: "情景规划与偏好未来，并说明从现状到愿景的路径。", categories: ["scenarios", "preferred", "roadmap"] },
  ],

  culturalContent: [
    { title: "交通史", english: { industrial: "Railways, cars, aviation", modern: "High-speed rail, EVs" }, chinese: { history: "驿道、运河、高铁" }, comparison: "交通与城市化、全球化" },
    { title: "全球出行", english: { us: "Car culture", eu: "Public transport", asia: "Dense transit" }, chinese: { bike: "自行车王国", hsr: "高铁网络" }, comparison: "政策与习惯差异" },
    { title: "未来交通", english: { av: "Autonomous vehicles", maas: "Mobility as a Service", space: "Space travel" }, chinese: { future: "智能网联、绿色出行" }, comparison: "技术与社会选择" },
  ],

  assessment: {
    formative: [
      { checkpoint: "出行方式与时长", skill: "by / take / how long" },
      { checkpoint: "比较与建议", skill: "comparative, should" },
      { checkpoint: "政策论证", skill: "data indicates, research demonstrates" },
    ],
    summative: [
      { type: "listening", task: "听出行描述选图/填空" },
      { type: "speaking", task: "介绍自己上学方式并比较不同交通" },
      { type: "writing", task: "写交通建议或短政策说明" },
      { type: "project", task: "完成一项超级项目" },
    ],
    selfAssessment: [
      "I can ask and answer how someone goes somewhere",
      "I can compare transport modes with comparative",
      "I can use conditionals and passive for transport",
      "I can write a short policy-style argument",
    ],
  },

  selfCheckQuestions: [
    "我能用 by / take / on foot 说出出行方式吗？",
    "我能用 How long does it take? 与 It takes... 问答吗？",
    "我能用比较级和建议句讨论交通吗？",
    "我能用学术句式写简短政策论证吗？",
  ],
};
