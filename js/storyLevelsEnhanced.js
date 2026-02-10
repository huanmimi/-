/**
 * 闽教版加厚版 U1 Hello 模板
 * 词汇网络、语法分层、7 场景、3 项目、思维训练、文化、评估
 */
export const enhancedU1 = {
  id: "3a-u1",
  grade: 3,
  unit: 1,
  title: "Hello",
  subtitle: "打招呼与自我介绍（加厚版）",
  enhanced: true,
  letters: ["Aa", "Bb", "Cc"],
  song: "The Hello Song",

  vocabularyNetwork: {
    core: ["apple", "banana", "cat", "dog", "hello", "hi", "name", "Miss"],
    family: {
      fruits: ["apple", "banana", "pear", "peach", "orange", "grape"],
      animals: ["cat", "dog", "bird", "fish", "rabbit", "hamster"],
      greetings: ["hello", "hi", "hey", "good morning", "good afternoon"],
    },
    chunks: [
      "a big red apple",
      "a yellow banana",
      "a cute cat",
      "a friendly dog",
      "Miss Wang",
      "my English name",
      "your Chinese name",
    ],
    phonics: {
      Aa: ["apple", "ant", "ax", "alligator"],
      Bb: ["banana", "bird", "ball", "book"],
      Cc: ["cat", "car", "cake", "cow"],
      minimalPairs: [
        ["cat", "cut"],
        ["bad", "bed"],
        ["cap", "cup"],
      ],
    },
  },

  grammarLayers: {
    basic: {
      title: "基础句型",
      pattern: "I am [name]. / My name is [name].",
      examples: ["I am Lucky.", "My name is Lucky."],
    },
    variations: {
      title: "变式",
      items: [
        { form: "I'm [name]", note: "更口语化" },
        { form: "I am [name]", note: "更正式" },
        { form: "My name's [name]", note: "所有格缩写" },
      ],
      thirdPerson: {
        he: "He is Tom. / His name is Tom.",
        she: "She is Amy. / Her name is Amy.",
        it: "It is Mimi. / Its name is Mimi. (宠物)",
      },
    },
    questions: {
      title: "疑问与回答",
      ask: ["What is your name?", "What's your name?", "May I have your name?"],
      answer: ["My name is [name].", "[name].", "My name is [name], but you can call me [nickname]."],
    },
    commonErrors: [
      { error: "My name Lucky.", correction: "My name IS Lucky.", rule: "name 后面要加 be 动词" },
      { error: "I name is Lucky.", correction: "My name is Lucky. / I am Lucky.", rule: "I 后用 am，My name 后用 is" },
      { error: "What your name?", correction: "What IS your name?", rule: "疑问句不能省略 be 动词" },
    ],
    contrasts: {
      title: "对比辨析",
      "I am vs My name is": { "I am Lucky": "强调「我是 Lucky 这个人」", "My name is Lucky": "强调「我的名字是 Lucky」" },
      "Miss vs Mrs vs Mr": { "Miss Wang": "未婚女性/女老师", "Mrs Wang": "已婚女性", "Mr Wang": "男性" },
    },
  },

  scenarios: [
    {
      id: "gate",
      type: "main",
      title: "魔法学院大门",
      npc: "Gatekeeper Owl",
      dialogue: [
        { speaker: "owl", text: "Halt! Who goes there?" },
        { speaker: "lucky", text: "Hello! I am Lucky." },
        { speaker: "owl", text: "Lucky? What a nice name! What is your full name?" },
        { speaker: "lucky", text: "My full name is Lucky Fox. But you can call me Lucky." },
      ],
      branches: [
        { choice: "正式", response: "Good morning, Mr. Owl. My name is Lucky. Nice to meet you.", reward: "礼貌之星" },
        { choice: "随意", response: "Hey! I'm Lucky! What's your name?", reward: "友谊之证" },
      ],
    },
    {
      id: "registration",
      type: "main",
      title: "入学登记",
      formFilling: {
        fields: [
          { label: "First Name", example: "Lucky" },
          { label: "Last Name", example: "Fox" },
          { label: "English Name", example: "Lucky" },
          { label: "Chinese Name", example: "小福" },
          { label: "Age", example: "7" },
          { label: "Class", example: "Class 1, Grade 3" },
        ],
        culturalNote: "英文名：名+姓 (Lucky Fox)；中文名：姓+名 (Fox Lucky 英文顺序)",
      },
    },
    {
      id: "dormitory",
      type: "main",
      title: "宿舍介绍",
      roommates: [
        { name: "Rabbit Robby", hobby: "carrots", pronoun: "He" },
        { name: "Cat Cathy", hobby: "fishing", pronoun: "She" },
        { name: "Dog Danny", hobby: "balls", pronoun: "He" },
      ],
      task: "用 He/She is... 介绍室友",
      required: ["He is Danny. He likes balls.", "She is Cathy. She likes fishing.", "He is Robby. He likes carrots."],
    },
    {
      id: "classroom",
      type: "main",
      title: "班级破冰",
      iceBreaker: {
        game: "Name Chain",
        rule: "第1人说 I am [name]，第2人说 He/She is [name1] and I am [name2]",
        chain: ["I am Lucky.", "He is Lucky and I am Robby.", "He is Lucky, he is Robby, and I am Cathy."],
      },
    },
    {
      id: "ceremony",
      type: "main",
      title: "开学典礼",
      speech: {
        title: "My First Day at Magic Academy",
        template: ["Good morning, everyone!", "My name is [name].", "I am [age] years old.", "I like [hobby].", "Thank you!"],
      },
    },
    {
      id: "pet_shop",
      type: "side",
      title: "宠物店",
      vocabulary: ["cat", "dog", "bird", "fish", "rabbit", "hamster", "cute", "friendly"],
      combinations: ["a cute rabbit", "a friendly dog", "a colorful parrot"],
      dialogue: { customer: "I want a pet.", shopkeeper: "What do you like? A cat or a dog?", customerChoice: "I like cats. They are cute." },
    },
    {
      id: "fruit_market",
      type: "side",
      title: "水果市场",
      vocabulary: ["apple", "banana", "pear", "peach", "orange", "grape"],
      colors: ["red", "yellow", "green", "orange"],
      sensory: { look: "It is red and round.", taste: "It tastes sweet." },
      mathTask: "苹果 2 元/个，香蕉 1.5 元/根。买 3 个苹果 2 根香蕉，共多少元？(9 元)",
    },
  ],

  boss: {
    id: "forgetting_gargoyle",
    name: "健忘的石像鬼",
    nameEn: "Forgetful Gargoyle",
    weakPoint: "只能记住说过 3 次以上的名字",
    rounds: [
      { gargoyle: "Who are you? (第1次)", playerMust: "说出全名", response: "...already forgot." },
      { gargoyle: "Who are you? (第2次)", playerMust: "大声说：I am [name]!", response: "Sounds familiar..." },
      { gargoyle: "Who are you? (第3次)", playerMust: "快速连说 3 遍自我介绍", response: "Ah! [name]! Welcome!", success: true },
    ],
    victoryText: "石像鬼终于记住了你！欢迎来到班级！",
  },

  projectOutput: [
    {
      id: "name_card",
      title: "个人名片",
      elements: ["English Name", "Chinese Name", "Class", "Age", "Hobby", "Favorite Animal", "Favorite Fruit"],
      instruction: "制作名片并用于自我介绍、交换名片",
    },
    {
      id: "class_directory",
      title: "班级通讯录",
      steps: ["采访 5 位同学记录信息", "按字母顺序排列", "制作电子/纸质通讯录"],
      sampleEntry: { name: "Lucky Fox", nickname: "Luck", class: "3A", hobby: "reading" },
    },
    {
      id: "family_tree",
      title: "家族树",
      members: ["grandpa", "grandma", "father", "mother", "brother", "sister", "me"],
      example: "This is my family. My father is Mr. Fox. My mother is Mrs. Fox. I love my family.",
    },
  ],

  thinkingSkills: [
    {
      id: "categorization",
      title: "分类游戏",
      task: "将单词分类",
      categories: ["Animals", "Fruits", "Names", "Greetings"],
      items: ["apple", "Lucky", "cat", "hello", "banana", "Amy", "dog", "hi"],
    },
    {
      id: "comparison",
      title: "比较：中英文名",
      task: "维恩图比较",
      venn: {
        english: ["First name + Last name", "Can choose", "Used in English class"],
        chinese: ["Family name + Given name", "Given by parents", "Used in Chinese class"],
        both: ["Identify a person", "Have meanings", "Can have nicknames"],
      },
    },
    {
      id: "riddles",
      title: "推理谜语",
      riddles: [
        { clue: "I am red. I am sweet. Monkeys like me.", answer: "apple" },
        { clue: "I am yellow. I am long. Rabbits like me.", answer: "banana" },
        { clue: "I say meow. I like fish.", answer: "cat" },
      ],
    },
  ],

  culturalContent: [
    {
      id: "name_culture",
      title: "名字文化",
      english: { tradition: "First + Middle + Last name", examples: ["John William Smith"], nicknames: "John → Johnny" },
      chinese: { tradition: "姓(1字)+名(1-2字)", meaning: "名字有寓意（福、寿等）", examples: ["李小明 Li Xiaoming"] },
      comparison: "顺序相反；英文名可选，中文名传统",
    },
    {
      id: "greeting_culture",
      title: "问候礼仪",
      western: { formal: "Handshake, eye contact", informal: "Hug, Hey!, What's up?" },
      chinese: { traditional: "点头、您好", modern: "挥手、嗨" },
    },
  ],

  assessment: {
    formative: [
      { checkpoint: "大门对话", skill: "Greeting and self-introduction" },
      { checkpoint: "填表登记", skill: "Personal information writing" },
      { checkpoint: "室友介绍", skill: "Third-person description" },
      { checkpoint: "名字接龙", skill: "Listening and memory" },
      { checkpoint: "典礼演讲", skill: "Public speaking" },
    ],
    summative: [
      { type: "listening", task: "听录音，选出正确的问候语" },
      { type: "speaking", task: "用 5 句话介绍自己" },
      { type: "reading", task: "读懂名片信息" },
      { type: "writing", task: "制作自己的名片" },
      { type: "project", task: "完成班级通讯录" },
    ],
    selfAssessment: [
      "I can say hello in English",
      "I can introduce my name",
      "I can write my English name",
      "I can understand others' names",
    ],
  },
};
