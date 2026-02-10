/**
 * 闽教版加厚版 三年级上册 U2 Greetings、U3 Numbers、U4 Age & Phone
 * 与 U1 同结构：词汇网络、5 层语法、7 场景、3 项目、3 思维、2 文化、11 评估
 */

// ==================== U2 Greetings 晨之国的礼仪 ====================
export const enhancedU2 = {
  id: "3a-u2",
  grade: 3,
  unit: 2,
  title: "Greetings",
  subtitle: "时间问候与 How are you（加厚版）",
  enhanced: true,
  letters: ["Gg", "Hh", "Ii"],
  song: "The Morning Song",

  vocabularyNetwork: {
    core: ["good", "morning", "afternoon", "evening", "night", "how", "are", "you", "fine", "thank"],
    family: {
      morning: ["morning", "dawn", "sunrise", "breakfast time", "AM"],
      afternoon: ["afternoon", "noon", "midday", "lunchtime", "PM"],
      evening: ["evening", "sunset", "dusk", "dinnertime"],
      night: ["night", "midnight", "bedtime", "goodnight"],
      positive: ["fine", "good", "great", "wonderful", "excellent", "fantastic", "happy"],
      neutral: ["OK", "alright", "not bad", "so-so"],
      negative: ["tired", "sleepy", "sad", "not good"],
      thanks: ["thank you", "thanks", "thanks a lot"],
      responses: ["you're welcome", "my pleasure", "no problem", "anytime"],
    },
    chunks: [
      "Good morning!",
      "Good afternoon!",
      "Good evening!",
      "Good night!",
      "I'm fine, thank you.",
      "And you?",
      "How are you?",
    ],
    phonics: {
      Gg: ["good", "morning", "evening", "green", "goat", "gift", "game", "girl"],
      Hh: ["how", "happy", "hello", "hat", "hand", "house", "horse", "hen"],
      Ii: ["fine", "hi", "I", "ice", "island", "igloo", "insect", "ink"],
      minimalPairs: [
        ["good", "food"],
        ["how", "now"],
        ["fine", "nine"],
      ],
    },
  },

  grammarLayers: {
    basic: {
      title: "基础时间问候",
      pattern: "Good [morning/afternoon/evening/night].",
      examples: ["Good morning.", "Good afternoon.", "Good evening.", "Good night."],
      usage: "见面说 Good morning/afternoon/evening，告别说 Good night",
    },
    variations: {
      title: "How are you? 完整 5 步对话链",
      items: [
        { form: "问：How are you? / How are you doing?", note: "第一步" },
        { form: "答：I'm fine, thank you. / I'm great, thanks!", note: "第二步" },
        { form: "回问：And you? / How about you?", note: "第三步" },
        { form: "回应：I'm fine too, thanks.", note: "第四步" },
        { form: "结束：Goodbye! / Take care!", note: "第五步" },
      ],
    },
    questions: {
      title: "疑问与回答变式",
      ask: ["How are you?", "How are you doing?", "How's it going?", "How have you been?"],
      answer: ["I'm fine, thank you.", "I'm great, thanks!", "Not so good.", "I'm a bit tired."],
    },
    commonErrors: [
      { error: "I am fine, thank.", correction: "I am fine, thank YOU.", rule: "thank 需要宾语 you" },
      { error: "Good night. (早上说)", correction: "Good morning!", rule: "Good night 是晚安" },
      { error: "How are you? → I'm 12.", correction: "How old are you? → I'm 12.", rule: "How are you 问状态，How old 问年龄" },
      { error: "How are you? I am fine. (无回问)", correction: "I'm fine, thank you. And you?", rule: "回答后需回问 And you?" },
    ],
    contrasts: {
      title: "对比辨析",
      "Good evening vs Good night": {
        goodEvening: "晚上见面时说（18:00-睡前）",
        goodNight: "晚安，睡前告别时说",
      },
      "Thank you vs Thanks": {
        thankYou: "更正式、更真诚",
        thanks: "更随意、口语化",
      },
      "Fine vs Good vs Great": {
        fine: "还行，一般般",
        good: "不错",
        great: "非常好",
      },
    },
  },

  scenarios: [
    { id: "dawn", type: "main", title: "黎明村庄", npc: "Dawn Guardian", time: "5:00-8:00", instruction: "对村民说 Good morning 解锁村庄。", unlock: "对 10 人说 Good morning", dialogue: [{ speaker: "guardian", text: "Say Good morning to wake the village!" }, { speaker: "lucky", text: "Good morning!" }] },
    { id: "noon", type: "main", title: "正午集市", npc: "Noon Merchant", time: "11:00-14:00", instruction: "完成完整对话链才能交易。", dialogue: [{ speaker: "merchant", text: "Good afternoon! How are you today?" }, { speaker: "lucky", text: "Good afternoon! I'm fine, thank you. And you?" }, { speaker: "merchant", text: "I'm great! What can I get you?" }] },
    { id: "sunset", type: "main", title: "黄昏花园", npc: "Evening Fairy", time: "17:00-19:00", instruction: "用 Good evening 与变式问候让花朵开放。", flowerPuzzle: { redRose: "Good evening!", blueBell: "Evening! How are you?", whiteLily: "Good evening! You look wonderful!" } },
    { id: "midnight", type: "main", title: "午夜城堡", npc: "Night Owl King", time: "00:00-5:00", instruction: "只能说 Good night 或轻声问候，否则惊醒守卫。", stealthMode: { rule: "Whisper: Good night, your majesty.", loudGreeting: "惊醒守卫失败" } },
    { id: "time_temple", type: "main", title: "时间神殿", npc: "Time Keeper", instruction: "根据时间 7:00/12:30/18:00/22:00 说出正确问候。", sequence: [{ time: "07:00", greeting: "Good morning!" }, { time: "12:30", greeting: "Good afternoon!" }, { time: "18:00", greeting: "Good evening!" }, { time: "22:00", greeting: "Good night!" }] },
    { id: "telephone", type: "side", title: "电话礼仪", setting: "电话王国", vocabulary: ["hello", "this is", "speaking", "may I speak to", "hold on", "wrong number"], dialogue: { answer: "Hello? This is Lucky speaking.", wrongNumber: "Sorry, wrong number. Goodbye!" } },
    { id: "letter", type: "side", title: "书信与邮件", setting: "邮局小镇", formats: { informal: "Hi [name], How are you? Bye!", formal: "Dear Miss Wang, I hope you are well. Yours sincerely." }, task: "给朋友写非正式、给老师写正式问候" },
  ],

  boss: {
    id: "mood_chameleon",
    name: "情绪变色龙",
    nameEn: "Mood Chameleon",
    weakPoint: "根据你问候的质量变色；需时间问候 + How are you",
    rounds: [
      { chameleonSays: "I feel gray... How are you?", playerMust: "说 I'm fine/great/not bad", success: "变绿" },
      { chameleonSays: "Good [time]! How are you today?", playerMust: "说 Good morning/afternoon + I'm fine, thank you. And you?", success: true },
    ],
    victoryText: "变色龙变彩虹色！U2 歌曲《The Morning Song》响起！",
  },

  projectOutput: [
    { id: "greeting_cards", title: "四季问候卡", elements: ["Spring/Summer/Autumn/Winter 问候语", "个人近况一句", "署名和日期"], instruction: "设计 4 张贺卡送给 4 个朋友", sampleTexts: { spring: "Happy spring! How are you? I am fine. The flowers are beautiful!" } },
    { id: "greeting_log", title: "一周问候记录", steps: ["记录 7 天内每天 3 次问候", "对象、问候语、对方回应"], reflection: "哪种问候最让人开心？什么时候说 Good evening 最合适？" },
    { id: "politeness_guide", title: "校园礼仪指南", steps: ["Morning at School：见到老师说 Good morning", "Lunch Time：Good afternoon", "Going Home：Goodbye/Good evening", "Special: 打电话、写信"], format: "小册子或海报，给一年级新生" },
  ],

  thinkingSkills: [
    { id: "categorization", title: "问候语分类", task: "将单词分类", categories: ["Morning", "Afternoon", "Evening", "Night", "Anytime", "Goodbye"], items: ["Good morning", "Hi", "Good night", "See you", "Hello", "Good afternoon", "Bye", "Good evening"] },
    { id: "comparison", title: "中英文问候对比", task: "维恩图", venn: { chineseOnly: ["吃了吗", "去哪儿", "点头"], englishOnly: ["How are you（不真问）", "Hug", "个人空间"], both: ["微笑", "挥手", "你好/Hello", "握手"] } },
    { id: "riddles", title: "情境推理", riddles: [{ clue: "早上 7 点见到老师，说 Good evening!", problem: "错在哪？", answer: "早上应该说 Good morning" }, { clue: "朋友问 How are you? 你说 Thank you", problem: "错在哪？", answer: "应回答 I'm fine 等状态" }] },
  ],

  culturalContent: [
    { id: "greeting_cultures", title: "全球问候礼仪", western: { verbal: "Handshake, Eye contact, Smile", formal: "How do you do?" }, chinese: { verbal: "点头、微笑、握手（现代）", traditional: "作揖、鞠躬" }, japanese: { greeting: "Bow 鞠躬", verbal: "Ohayou, Konnichiwa, Konbanwa" } },
    { id: "time_emotion", title: "时间与情感表达", "12-hour": "Good morning = AM, Good afternoon = PM", western: "直接说 I'm fine", chinese: "谦虚说「还好」", lesson: "英语课可以说真实感受！" },
  ],

  assessment: {
    formative: [
      { checkpoint: "黎明村庄解锁", skill: "Good morning 使用" },
      { checkpoint: "正午集市交易", skill: "完整对话链" },
      { checkpoint: "黄昏花园开花", skill: "变式问候" },
      { checkpoint: "午夜城堡潜入", skill: "时间判断" },
      { checkpoint: "电话接龙", skill: "电话用语" },
      { checkpoint: "书信写作", skill: "书面问候" },
    ],
    summative: [
      { type: "listening", task: "听时间，选正确问候（8 题）" },
      { type: "speaking", task: "模拟一天，用 5 种不同问候对话" },
      { type: "reading", task: "读懂 3 封信件的时间问候" },
      { type: "writing", task: "写一封完整问候信（5 句话）" },
      { type: "project", task: "完成四季贺卡套装" },
    ],
    selfAssessment: [
      "I can say Good morning/afternoon/evening/night correctly",
      "I can answer How are you in different ways",
      "I know when to use each greeting",
      "I can write greeting cards and letters",
    ],
  },
};

// ==================== U3 Numbers 数字迷宫 ====================
export const enhancedU3 = {
  id: "3a-u3",
  grade: 3,
  unit: 3,
  title: "Numbers",
  subtitle: "数字 1-20 与 How many/How old（加厚版）",
  enhanced: true,
  letters: ["Jj", "Kk", "Ll"],
  song: "The Number Song",

  vocabularyNetwork: {
    core: ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"],
    family: {
      cardinal: ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"],
      ordinal: ["first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth"],
      teenPreview: ["eleven", "twelve", "thirteen", "fourteen", "fifteen"],
      mathVerbs: ["add", "subtract", "count", "calculate"],
      results: ["sum", "total", "answer"],
    },
    chunks: [
      "How many apples?",
      "Five apples.",
      "How old are you?",
      "I am seven years old.",
      "three plus four equals seven",
      "ten minus six equals four",
    ],
    phonics: {
      Jj: ["jump", "jelly", "jar", "juice", "jacket", "jeans"],
      Kk: ["kite", "king", "kangaroo", "kitchen", "key", "kid"],
      Ll: ["lion", "lamp", "leg", "lake", "leaf", "lunch", "love"],
      minimalPairs: [
        ["three", "tree"],
        ["four", "for"],
        ["eight", "ate"],
      ],
    },
  },

  grammarLayers: {
    basic: {
      title: "基础数字表达",
      pattern: "1-10 正数、倒数；数字与单词匹配",
      examples: ["one, two, three...", "ten, nine, eight...", "How many? Five."],
    },
    variations: {
      title: "How many / How old",
      items: [
        { form: "How many [复数]? → There are [number]. / [Number].", note: "可数" },
        { form: "How old are you? → I am [number] years old. / I'm [number].", note: "年龄" },
        { form: "How much（预习）→ 不可数", note: "水、果汁等" },
      ],
    },
    questions: {
      title: "数字运算表达",
      ask: ["How many apples? Three plus two?", "How old are you?"],
      answer: ["Five apples.", "Five.", "I'm 7 years old.", "Three plus two equals five."],
    },
    commonErrors: [
      { error: "How many apple?", correction: "How many apples?", rule: "How many + 复数名词" },
      { error: "I have 5 year old.", correction: "I am 5 years old.", rule: "年龄用 be + years old" },
      { error: "How old are you? → I am student.", correction: "I am 7 years old.", rule: "How old 问年龄" },
    ],
    contrasts: {
      title: "对比辨析",
      "How many vs How much": { howMany: "可数复数 (How many books?)", howMuch: "不可数 (How much water?)" },
      "How old vs How are you": { howOld: "问年龄数字", howAreYou: "问状态" },
      "Cardinal vs Ordinal": { cardinal: "基数词 three apples", ordinal: "序数词 the third apple" },
    },
  },

  scenarios: [
    { id: "counting_chamber", type: "main", title: "数数密室", instruction: "数清房间里的苹果、书、窗户，用英语说出 There are [number] [items].", items: [{ type: "apples", count: 7 }, { type: "books", count: 10 }] },
    { id: "age_gates", type: "main", title: "年龄之门", instruction: "5 扇门需说 I am [age] years old 打开。Lucky 是 7 岁，可开 7 号门。", doors: [{ age: 5 }, { age: 7 }, { age: 10 }] },
    { id: "math_bridge", type: "main", title: "数学桥", instruction: "计算石板：3+4=? 10-6=? 跳上正确数字并说单词。", stones: [{ problem: "3 + 4 = ?", answer: 7, word: "seven" }, { problem: "10 - 6 = ?", answer: 4, word: "four" }] },
    { id: "phone_puzzle", type: "main", title: "电话号码谜题", instruction: "线索：第一位数我 5 岁→5；一周几天→7；3+3→6；10-2→8。密码 5768，逐位读。", code: "5768" },
    { id: "number_boss", type: "main", title: "计数德古拉", instruction: "Boss 快速出题：数蝙蝠 1-10；口算 7+2? 10-4? 用英语答。", boss: "Count Dracula" },
    { id: "birthday_planning", type: "side", title: "生日派对策划", instruction: "客人 7+5=12；蛋糕 13 块；礼物袋 13 个各 3 颗糖。用 How many 问答。", tasks: ["How many guests?", "How many slices?", "How many candies?"] },
    { id: "zoo_keeper", type: "side", title: "数字动物园", instruction: "数狮子 3、大象 5、猴子 12。每只狮子 2 块肉，共几块？3×2=6。", animals: ["lions: 3", "elephants: 5", "monkeys: 12"] },
  ],

  boss: {
    id: "count_dracula",
    name: "计数德古拉",
    nameEn: "Count Dracula",
    weakPoint: "必须用英语数数和口算",
    rounds: [
      { challenge: "数飞过的蝙蝠 1-10", playerMust: "用英语数 one, two, three..." },
      { challenge: "口算：7+2? 10-4? 3+5?", playerMust: "用英语说答案 nine, six, eight", success: true },
    ],
    victoryText: "Count Dracula: You are good at numbers! Pass!",
  },

  projectOutput: [
    { id: "number_book", title: "我的数字书", elements: ["My Age", "My Family Ages", "My Favorite Numbers", "I Can Count 1-10", "Math I Can Do", "Numbers Around Me (phone, class)"], format: "手绘小书" },
    { id: "class_census", title: "班级人口普查", steps: ["统计年龄分布", "按月份统计生日", "制作条形图", "口头报告 In our class, 5 students are 7 years old..." ] },
    { id: "number_mystery", title: "数字谜题游戏设计", steps: ["设计 5 个 How many 谜语", "设计 3 道数学应用题", "设计数数寻宝", "让同学试玩"] },
  ],

  thinkingSkills: [
    { id: "categorization", title: "数字分类", task: "奇数/偶数/大于5/小于5", categories: ["Odd", "Even", "Greater than 5", "Less than 5"], items: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] },
    { id: "comparison", title: "数轴与比较", task: "3 is greater than 2. 7 is less than 10. 5 is between 4 and 6.", venn: null },
    { id: "riddles", title: "数字推理谜语", riddles: [{ clue: "I am between 3 and 5. I am even. What am I?", answer: "4" }, { clue: "If you add me to myself, you get 10. What am I?", answer: "5" }, { clue: "Lucky has 5 apples. He eats 2. He buys 3 more. How many?", answer: "6" }] },
  ],

  culturalContent: [
    { id: "lucky_numbers", title: "数字文化", china: "8 发、6 顺、9 久", west: "7 lucky, 13 unlucky", japan: "4 音近死" },
    { id: "age_customs", title: "年龄习俗", china: "虚岁 vs 周岁、属相", korea: "出生即 1 岁", west: "生日派对、许愿吹蜡烛" },
  ],

  assessment: {
    formative: [
      { checkpoint: "数数密室", skill: "1-10 数数" },
      { checkpoint: "年龄之门", skill: "年龄表达" },
      { checkpoint: "数学桥", skill: "简单运算" },
      { checkpoint: "电话谜题", skill: "数字应用" },
      { checkpoint: "生日策划", skill: "生活数学" },
      { checkpoint: "动物园计数", skill: "大数认知" },
    ],
    summative: [
      { type: "listening", task: "听数字，写单词（1-10）" },
      { type: "speaking", task: "介绍年龄 + 数物品 + 做 2 道数学题" },
      { type: "reading", task: "读懂 3 个数字谜语" },
      { type: "writing", task: "写 5 个数字句（年龄、数量、计算）" },
      { type: "project", task: "完成《我的数字书》" },
    ],
    selfAssessment: [
      "I can count 1-10 in English",
      "I can say my age and ask others",
      "I can do simple math in English",
      "I understand numbers in real life (phone, address)",
    ],
  },
};

// ==================== U4 Age & Phone 时光电话亭 ====================
export const enhancedU4 = {
  id: "3a-u4",
  grade: 3,
  unit: 4,
  title: "Age and Phone Numbers",
  subtitle: "年龄、电话号码与 but 转折（加厚版）",
  enhanced: true,
  letters: ["Mm", "Nn", "Oo"],
  song: "The Phone Number Song",

  vocabularyNetwork: {
    core: ["phone", "number", "zero", "year", "old", "but"],
    family: {
      phones: ["telephone", "mobile phone", "cell phone", "smartphone", "home phone"],
      actions: ["call", "dial", "answer", "hang up", "pick up", "ring"],
      age: ["year old", "years old", "age", "born", "birthday", "grow up"],
      contrast: ["but", "however", "although", "yet", "still"],
    },
    chunks: [
      "How old are you?",
      "I am seven years old.",
      "What's your phone number?",
      "My phone number is...",
      "zero / oh (电话号码中)",
      "I am 7, but I can read.",
    ],
    phonics: {
      Mm: ["mom", "milk", "man", "moon", "mouse", "monkey", "morning"],
      Nn: ["no", "nose", "net", "nine", "night", "nest", "nurse", "name"],
      Oo: ["old", "one", "orange", "open", "octopus", "ostrich", "over"],
      minimalPairs: [
        ["zero", "hero"],
        ["four", "for"],
        ["eight", "ate"],
      ],
    },
  },

  grammarLayers: {
    basic: {
      title: "基础年龄与号码",
      pattern: "How old are you? I am [number] years old. What's your phone number? It's [number].",
      examples: ["I'm 7.", "I am seven years old.", "My phone number is 138-0013-8000.", "0 读 zero 或 oh"],
    },
    variations: {
      title: "完整信息交换链",
      items: [
        { form: "问年龄 → 答 → 回问 How about you?", note: "回问" },
        { form: "问号码 → 答 → Let me write it down. Got it!", note: "记录" },
        { form: "Could you repeat that?", note: "请重复" },
      ],
    },
    questions: {
      title: "but 的用法",
      ask: ["句中转折：I am 7, but I can read.", "强调：It is raining, but I still want to go out.", "礼貌：I like your idea, but actually..."],
      answer: ["but 连接两个相反或对比的句子", "years old：大于 1 用 years，1 岁用 year"],
    },
    commonErrors: [
      { error: "I am 8 year old.", correction: "I am 8 years old.", rule: "大于 1 岁用 years" },
      { error: "How many years old are you?", correction: "How old are you?", rule: "How old 直接问年龄" },
      { error: "What's your number? (太模糊)", correction: "What's your phone number?", rule: "需指定类型" },
      { error: "I am 7, I can read. (缺连接)", correction: "I am 7, but I can read.", rule: "两句话需连词" },
    ],
    contrasts: {
      title: "对比辨析",
      "How old vs How many years": { howOld: "正确、简洁", howManyYears: "中式、不自然" },
      "Years old vs Year old": { plural: "I am 8 years old", singular: "I am 1 year old / 8-year-old boy（形容词连字符）" },
      "But vs However": { but: "口语、句中", however: "书面、句首后逗号" },
    },
  },

  scenarios: [
    { id: "booth_discovery", type: "main", title: "电话亭奇遇", npc: "Future Lucky", instruction: "未来的 Lucky 打来：How old are you now? I am 7. I am 17! 年龄差 10 岁。", dialogue: [{ speaker: "future", text: "I am you, from the future! How old are you now?" }, { speaker: "lucky", text: "I am 7 years old." }, { speaker: "future", text: "I am 17! Ten years older!" }] },
    { id: "past_lucky", type: "main", title: "打给过去的自己", instruction: "教 4 岁的自己说 I am four years old. 重复 3 遍。", target: "3 年前的 Lucky (4 岁)" },
    { id: "emergency_call", type: "main", title: "紧急电话", instruction: "Rabbit 迷路，需说出他的号码 139-6666-8888 才能联系。逐位读：one three nine...", clueHunt: { number: "139-6666-8888", reading: "One three nine, six six six six, eight eight eight eight" } },
    { id: "phone_book", type: "main", title: "电话簿整理", instruction: "整理 Robby/Cathy/Danny/Oliver 的年龄和号码；按年龄排序；模拟给 Cathy 打电话。", contacts: ["Robby 6岁 138-1111-2222", "Cathy 8岁 139-3333-4444"] },
    { id: "time_paradox_boss", type: "main", title: "时间悖论幽灵", instruction: "Boss 出题：我比你大 5 岁，你 7 岁，我几岁？(12) 3 年后你 10 岁，现在几岁？(7) 用 but 填空。", boss: "Time Paradox Phantom" },
    { id: "id_archive", type: "side", title: "身份档案室", instruction: "填写学生证、借书证、社团表：Name, Age, Class, Phone, Emergency Contact。学习哪些信息可公开、哪些保密。" },
    { id: "age_limit", type: "side", title: "游乐园年龄限制", instruction: "过山车需 8 岁，Lucky 7 岁。售票员：How old are you? Sorry, you must be 8. 用 But I am tall! 表达转折。", rides: [{ name: "Roller Coaster", minAge: 8, luckyCan: false }] },
  ],

  boss: {
    id: "time_paradox_phantom",
    name: "时间悖论幽灵",
    nameEn: "Time Paradox Phantom",
    weakPoint: "必须正确回答年龄与时间的难题，并用 but 造句",
    rounds: [
      { riddle: "I am 5 years older than you. You are 7. How old am I?", answer: "12", playerMust: "7 + 5 = 12" },
      { riddle: "In 3 years you will be 10. How old are you now?", answer: "7", playerMust: "10 - 3 = 7" },
      { riddle: "Fill in: I am 7, ___ I can solve this. (but)", playerMust: "but", success: true },
    ],
    victoryText: "时光电话亭通关！记得保护个人信息！",
  },

  projectOutput: [
    { id: "my_id_card", title: "制作我的身份证", elements: ["Photo", "Name (中英文)", "Date of Birth", "Age", "Phone", "Emergency Contact"], securityDiscussion: "哪些信息可公开？哪些要保密？" },
    { id: "class_phone_dir", title: "班级电话簿", steps: ["采访 5 位同学：Name, Age, Phone", "按字母顺序排列", "加紧急号码 110/120/119", "每学期更新"] },
    { id: "life_timeline", title: "我的人生时间线", timeline: { past: "0 岁出生、3 岁幼儿园、6 岁小学", present: "7 岁三年级", future: "8 岁、12 岁、18 岁..." }, language: "When I was... When I am... I will be..." },
  ],

  thinkingSkills: [
    { id: "categorization", title: "号码分类", categories: ["Mobile", "Home", "Emergency", "Short"], items: ["110", "120", "139-1234-5678", "010-12345678"] },
    { id: "comparison", title: "年龄比较", task: "Cathy is older than Lucky. Lucky is younger than Oliver. 用 older than, younger than, the same age as", venn: null },
    { id: "riddles", title: "年龄与 but 推理", riddles: [{ clue: "Lucky is 7. His brother is 3 years older. How old is the brother?", answer: "10" }, { clue: "It is raining. I want to play outside. 用 but 连接", answer: "It is raining, but I still want to play." }] },
  ],

  culturalContent: [
    { id: "phone_etiquette", title: "电话礼仪", western: "Hello, [Name] speaking. May I take a message?", china: "喂你好。他不在，要留言吗？" },
    { id: "emergency_numbers", title: "紧急号码对比", china: { police: "110", ambulance: "120", fire: "119" }, us: { emergency: "911" }, uk: { emergency: "999" } },
  ],

  assessment: {
    formative: [
      { checkpoint: "未来电话", skill: "年龄表达" },
      { checkpoint: "教过去自己", skill: "教别人说年龄" },
      { checkpoint: "紧急号码", skill: "号码应用" },
      { checkpoint: "电话簿", skill: "信息整理" },
      { checkpoint: "证件填写", skill: "表格填写" },
      { checkpoint: "年龄限制", skill: "but 用法" },
    ],
    summative: [
      { type: "listening", task: "听号码写下来（3 个）" },
      { type: "speaking", task: "自我介绍姓名年龄号码 + 模拟打电话" },
      { type: "reading", task: "读懂 3 个证件信息" },
      { type: "writing", task: "填写完整个人信息表" },
      { type: "project", task: "制作身份证和班级电话簿" },
    ],
    selfAssessment: [
      "I can say my age correctly (with years old)",
      "I can say and understand phone numbers",
      "I can use but to connect sentences",
      "I know when to share my phone number safely",
    ],
  },
};
