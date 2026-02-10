export const STORAGE_KEY = "luckyEnglishUserData";

export const defaultUserData = {
  currentLevel: 1,
  coins: 30,
  streakDays: 1,
  lastStudyDate: new Date().toISOString().slice(0, 10),
  pet: {
    level: 1,
    exp: 0,
    intimacy: 50,
    accessories: ["orange_scarf"],
  },
  progress: {
    grammar: {},
    words: {
      mastered: 0,
      categories: {},
      recent: [],
    },
  },
};

export const grammarData = {
  1: [
    {
      id: "1-1",
      title: "a和an的用法",
      rule: "以元音开头的单词用 an，其余情况用 a。",
      examples: [
        { en: "an apple", cn: "一个苹果", highlight: "an" },
        { en: "a book", cn: "一本书", highlight: "a" },
      ],
      questions: [
        { q: "_____ apple", options: ["a", "an"], answer: 1 },
        { q: "She has _____ orange.", options: ["an", "a"], answer: 0 },
        { q: "I see _____ cat.", options: ["a", "an"], answer: 0 },
      ],
    },
    {
      id: "1-2",
      title: "This 和 That",
      rule: "This 指近处的人或物，That 指远处的人或物。",
      examples: [
        { en: "This is my pen.", cn: "这是我的钢笔。", highlight: "This" },
        { en: "That is a tree.", cn: "那是一棵树。", highlight: "That" },
      ],
      questions: [
        { q: "_____ is my friend here.", options: ["This", "That"], answer: 0 },
        { q: "Look! _____ is the sun.", options: ["This", "That"], answer: 1 },
        { q: "_____ is my desk.", options: ["This", "That"], answer: 0 },
      ],
    },
    {
      id: "1-3",
      title: "Be动词 am/is/are",
      rule: "I 用 am；You、We、They 用 are；He、She、It 用 is。",
      examples: [
        { en: "I am Lucky.", cn: "我是幸运。", highlight: "am" },
        { en: "They are students.", cn: "他们是学生。", highlight: "are" },
      ],
      questions: [
        { q: "She _____ my sister.", options: ["is", "are"], answer: 0 },
        { q: "I _____ happy.", options: ["am", "is"], answer: 0 },
        { q: "They _____ in class.", options: ["is", "are"], answer: 1 },
      ],
    },
    {
      id: "1-4",
      title: "句首大写",
      rule: "句子的第一个字母要大写，人名也是。",
      examples: [
        { en: "Tom is my friend.", cn: "汤姆是我的朋友。", highlight: "T" },
        { en: "We play in the park.", cn: "我们在公园玩。", highlight: "W" },
      ],
      questions: [
        {
          q: "_____ like apples. (正确首字母)",
          options: ["i", "I"],
          answer: 1,
        },
        {
          q: "_____ is my pet. (正确首字母)",
          options: ["lucky", "Lucky"],
          answer: 1,
        },
        {
          q: "_____ go to school.",
          options: ["we", "We"],
          answer: 1,
        },
      ],
    },
    {
      id: "1-5",
      title: "名词复数 -s",
      rule: "在名词后加 s 表示多个；以 s/x/ch/sh 结尾加 es。",
      examples: [
        { en: "two cats", cn: "两只猫", highlight: "cats" },
        { en: "three buses", cn: "三辆巴士", highlight: "buses" },
      ],
      questions: [
        { q: "four _____ (dog)", options: ["dog", "dogs"], answer: 1 },
        { q: "two _____ (bus)", options: ["buss", "buses"], answer: 1 },
        { q: "three _____ (box)", options: ["boxs", "boxes"], answer: 1 },
      ],
    },
    {
      id: "1-6",
      title: "数字与数量",
      rule: "数字在名词前，名词多于一个要用复数形式。",
      examples: [
        { en: "five apples", cn: "五个苹果", highlight: "five" },
        { en: "two chairs", cn: "两把椅子", highlight: "chairs" },
      ],
      questions: [
        { q: "There are _____ pencils.", options: ["three", "threee"], answer: 0 },
        { q: "I have _____ erasers.", options: ["two", "too"], answer: 0 },
        { q: "He has _____ rulers.", options: ["four", "for"], answer: 0 },
      ],
    },
  ],
  2: [
    {
      id: "2-1",
      title: "一般现在时",
      rule: "第三人称单数动词加 s；习惯和真理用一般现在时。",
      examples: [
        { en: "He plays football.", cn: "他踢足球。", highlight: "plays" },
        { en: "We study English.", cn: "我们学习英语。", highlight: "study" },
      ],
      questions: [
        { q: "She _____ to school.", options: ["go", "goes"], answer: 1 },
        { q: "They _____ lunch at noon.", options: ["have", "has"], answer: 0 },
        { q: "The sun _____ in the east.", options: ["rise", "rises"], answer: 1 },
      ],
    },
    {
      id: "2-2",
      title: "There is / There are",
      rule: "There is 表示一个；There are 表示多个。",
      examples: [
        { en: "There is a bird.", cn: "有一只鸟。", highlight: "There is" },
        {
          en: "There are three books.",
          cn: "有三本书。",
          highlight: "There are",
        },
      ],
      questions: [
        { q: "_____ a cat on the bed.", options: ["There is", "There are"], answer: 0 },
        {
          q: "_____ many students in the hall.",
          options: ["There is", "There are"],
          answer: 1,
        },
        { q: "_____ a pencil in the box.", options: ["There is", "There are"], answer: 0 },
      ],
    },
    {
      id: "2-3",
      title: "所有格 's",
      rule: "'s 表示属于某人。",
      examples: [
        { en: "Lucky's hat", cn: "幸运的帽子。", highlight: "Lucky's" },
        { en: "Tom's desk", cn: "汤姆的课桌。", highlight: "Tom's" },
      ],
      questions: [
        {
          q: "This is my _____ book. (brother)",
          options: ["brother", "brother's"],
          answer: 1,
        },
        {
          q: "Is this _____ pencil? (Mary)",
          options: ["Mary", "Mary's"],
          answer: 1,
        },
        {
          q: "Where is _____ bag? (teacher)",
          options: ["teacher", "teacher's"],
          answer: 1,
        },
      ],
    },
    {
      id: "2-4",
      title: "方位介词 in/on/under",
      rule: "in 表示在里面；on 在上面；under 在下面。",
      examples: [
        { en: "The ball is in the box.", cn: "球在盒子里。", highlight: "in" },
        { en: "The cat is under the chair.", cn: "猫在椅子下。", highlight: "under" },
      ],
      questions: [
        {
          q: "The book is _____ the table.",
          options: ["in", "on", "under"],
          answer: 1,
        },
        {
          q: "My toy is _____ the bed.",
          options: ["in", "on", "under"],
          answer: 2,
        },
        {
          q: "Put your pens _____ the pencil case.",
          options: ["in", "on", "under"],
          answer: 0,
        },
      ],
    },
    {
      id: "2-5",
      title: "Can / Can't",
      rule: "Can 表示能；Can't 表示不能。",
      examples: [
        { en: "I can swim.", cn: "我会游泳。", highlight: "can" },
        { en: "He can't fly.", cn: "他不会飞。", highlight: "can't" },
      ],
      questions: [
        {
          q: "She _____ play the piano.",
          options: ["can", "can't"],
          answer: 0,
        },
        {
          q: "Birds _____ swim fast.",
          options: ["can", "can't"],
          answer: 1,
        },
        {
          q: "_____ you help me?",
          options: ["Can", "Can't"],
          answer: 0,
        },
      ],
    },
    {
      id: "2-6",
      title: "喜欢与不喜欢",
      rule: "like 表示喜欢；don't like 表示不喜欢。",
      examples: [
        { en: "We like apples.", cn: "我们喜欢苹果。", highlight: "like" },
        { en: "I don't like rain.", cn: "我不喜欢下雨。", highlight: "don't like" },
      ],
      questions: [
        {
          q: "She _____ ice cream.",
          options: ["like", "likes"],
          answer: 1,
        },
        {
          q: "They _____ playing chess.",
          options: ["don't like", "doesn't like"],
          answer: 0,
        },
        {
          q: "_____ you like dancing?",
          options: ["Do", "Does"],
          answer: 0,
        },
      ],
    },
  ],
  3: [
    {
      id: "3-1",
      title: "现在进行时",
      rule: "am/is/are + 动词-ing 表示正在发生。",
      examples: [
        { en: "She is reading.", cn: "她正在读书。", highlight: "is reading" },
        {
          en: "They are playing football.",
          cn: "他们正在踢足球。",
          highlight: "are playing",
        },
      ],
      questions: [
        {
          q: "I _____ (write) a letter now.",
          options: ["am writing", "write"],
          answer: 0,
        },
        {
          q: "He _____ (run) in the park.",
          options: ["is running", "are running"],
          answer: 0,
        },
        {
          q: "They _____ (eat) lunch.",
          options: ["are eating", "is eating"],
          answer: 0,
        },
      ],
    },
    {
      id: "3-2",
      title: "过去式 be",
      rule: "过去式中：I/He/She/It 用 was；You/We/They 用 were。",
      examples: [
        { en: "I was at home.", cn: "我在家。", highlight: "was" },
        { en: "They were happy.", cn: "他们很开心。", highlight: "were" },
      ],
      questions: [
        { q: "He _____ tired yesterday.", options: ["was", "were"], answer: 0 },
        { q: "You _____ late for school.", options: ["was", "were"], answer: 1 },
        { q: "We _____ in Beijing.", options: ["was", "were"], answer: 1 },
      ],
    },
    {
      id: "3-3",
      title: "疑问词",
      rule: "Who 表示谁；What 表示什么；Where 表示哪里；When 什么时候；Why 为什么。",
      examples: [
        { en: "Who is your teacher?", cn: "谁是你的老师？", highlight: "Who" },
        { en: "Where do you live?", cn: "你住在哪里？", highlight: "Where" },
      ],
      questions: [
        {
          q: "_____ is your birthday?",
          options: ["When", "Where", "Why"],
          answer: 0,
        },
        {
          q: "_____ are you going?",
          options: ["Where", "Who", "When"],
          answer: 0,
        },
        {
          q: "_____ do you like English?",
          options: ["Why", "Where", "What"],
          answer: 0,
        },
      ],
    },
    {
      id: "3-4",
      title: "some 与 any",
      rule: "肯定句用 some，疑问句和否定句常用 any。",
      examples: [
        {
          en: "We have some juice.",
          cn: "我们有一些果汁。",
          highlight: "some",
        },
        {
          en: "Do you have any pencils?",
          cn: "你有铅笔吗？",
          highlight: "any",
        },
      ],
      questions: [
        {
          q: "There are _____ apples on the table.",
          options: ["some", "any"],
          answer: 0,
        },
        {
          q: "Do you have _____ questions?",
          options: ["some", "any"],
          answer: 1,
        },
        {
          q: "I don't have _____ milk.",
          options: ["some", "any"],
          answer: 1,
        },
      ],
    },
    {
      id: "3-5",
      title: "比较级 -er/-more",
      rule: "短形容词加 er；长形容词前加 more。",
      examples: [
        { en: "taller", cn: "更高", highlight: "taller" },
        { en: "more interesting", cn: "更有趣", highlight: "more" },
      ],
      questions: [
        {
          q: "Tom is _____ (tall) than Jim.",
          options: ["taller", "more tall"],
          answer: 0,
        },
        {
          q: "This book is _____ (interesting).",
          options: ["more interesting", "interestinger"],
          answer: 0,
        },
        {
          q: "My house is _____ (big) than yours.",
          options: ["bigger", "more big"],
          answer: 0,
        },
      ],
    },
    {
      id: "3-6",
      title: "频率副词",
      rule: "always 总是；usually 通常；sometimes 有时；never 从不。",
      examples: [
        {
          en: "I usually get up at 7.",
          cn: "我通常7点起床。",
          highlight: "usually",
        },
        {
          en: "He never eats candy.",
          cn: "他从不吃糖。",
          highlight: "never",
        },
      ],
      questions: [
        {
          q: "I _____ (always/never) brush my teeth.",
          options: ["always", "never"],
          answer: 0,
        },
        {
          q: "She _____ (sometimes/always) plays basketball.",
          options: ["sometimes", "always"],
          answer: 0,
        },
        {
          q: "We _____ (usually/never) do homework at night.",
          options: ["usually", "never"],
          answer: 0,
        },
      ],
    },
  ],
  4: [
    {
      id: "4-1",
      title: "一般过去时规则动词",
      rule: "动词结尾加 -ed，结尾 e 加 d，辅+y 改 i 加 ed。",
      examples: [
        { en: "She played chess.", cn: "她下了棋。", highlight: "played" },
        { en: "We studied English.", cn: "我们学习了英语。", highlight: "studied" },
      ],
      questions: [
        {
          q: "They _____ (visit) the zoo yesterday.",
          options: ["visited", "visit"],
          answer: 0,
        },
        {
          q: "He _____ (move) the chair.",
          options: ["moved", "moveed"],
          answer: 0,
        },
        {
          q: "I _____ (study) for the test.",
          options: ["studied", "studyed"],
          answer: 0,
        },
      ],
    },
    {
      id: "4-2",
      title: "将来时 will",
      rule: "will + 动词原形表示将要发生的事情。",
      examples: [
        { en: "I will visit Grandma.", cn: "我将去看奶奶。", highlight: "will visit" },
        {
          en: "They will have a party.",
          cn: "他们将举办派对。",
          highlight: "will have",
        },
      ],
      questions: [
        {
          q: "We _____ (go) camping next week.",
          options: ["will go", "goes"],
          answer: 0,
        },
        {
          q: "She _____ (study) tomorrow.",
          options: ["will study", "studies"],
          answer: 0,
        },
        {
          q: "It _____ (rain) later.",
          options: ["will rain", "rains"],
          answer: 0,
        },
      ],
    },
    {
      id: "4-3",
      title: "have to 必须",
      rule: "have to 表示必须做某事；第三人称用 has to。",
      examples: [
        { en: "I have to do homework.", cn: "我必须做作业。", highlight: "have to" },
        {
          en: "He has to wear a uniform.",
          cn: "他必须穿校服。",
          highlight: "has to",
        },
      ],
      questions: [
        {
          q: "She _____ (has to/have to) clean her room.",
          options: ["has to", "have to"],
          answer: 0,
        },
        {
          q: "We _____ (have to/has to) be quiet.",
          options: ["have to", "has to"],
          answer: 0,
        },
        {
          q: "Do you _____ (have to/has to) leave now?",
          options: ["have to", "has to"],
          answer: 0,
        },
      ],
    },
    {
      id: "4-4",
      title: "副词位置",
      rule: "频率副词放在 be 动词后，实义动词前。",
      examples: [
        {
          en: "She is always cheerful.",
          cn: "她总是很开朗。",
          highlight: "always",
        },
        {
          en: "They often play chess.",
          cn: "他们经常下棋。",
          highlight: "often",
        },
      ],
      questions: [
        {
          q: "He is _____ (never) late.",
          options: ["never", "late never"],
          answer: 0,
        },
        {
          q: "We _____ (often) watch movies.",
          options: ["often", "watch often"],
          answer: 0,
        },
        {
          q: "She _____ (usually) gets up early.",
          options: ["usually", "get usually"],
          answer: 0,
        },
      ],
    },
    {
      id: "4-5",
      title: "must / mustn't",
      rule: "must 表示必须；mustn't 表示禁止。",
      examples: [
        { en: "You must listen.", cn: "你必须听。", highlight: "must" },
        { en: "We mustn't run.", cn: "我们不可以跑。", highlight: "mustn't" },
      ],
      questions: [
        {
          q: "You _____ be quiet in the library.",
          options: ["must", "mustn't"],
          answer: 0,
        },
        {
          q: "We _____ eat in class.",
          options: ["mustn't", "must"],
          answer: 0,
        },
        {
          q: "Students _____ wear their badge.",
          options: ["must", "mustn't"],
          answer: 0,
        },
      ],
    },
    {
      id: "4-6",
      title: "形容词顺序",
      rule: "数量-观点-大小-形状-颜色-材料-名词。",
      examples: [
        {
          en: "two cute small brown dogs",
          cn: "两只可爱的小棕狗",
          highlight: "cute small brown",
        },
        {
          en: "a big round red balloon",
          cn: "一个大圆红气球",
          highlight: "big round red",
        },
      ],
      questions: [
        {
          q: "a _____ (blue / little / lovely) bird",
          options: ["lovely little blue", "little lovely blue"],
          answer: 0,
        },
        {
          q: "three _____ (green / tall) trees",
          options: ["tall green", "green tall"],
          answer: 0,
        },
        {
          q: "a _____ (plastic / new / round) bottle",
          options: ["new round plastic", "round new plastic"],
          answer: 0,
        },
      ],
    },
  ],
  5: [
    {
      id: "5-1",
      title: "现在完成时",
      rule: "have/has + 过去分词，表示已经完成的动作与现在有关。",
      examples: [
        {
          en: "She has finished her homework.",
          cn: "她已经完成了作业。",
          highlight: "has finished",
        },
        {
          en: "We have visited Beijing.",
          cn: "我们去过北京。",
          highlight: "have visited",
        },
      ],
      questions: [
        {
          q: "I _____ (have) never seen snow.",
          options: ["have", "has"],
          answer: 0,
        },
        {
          q: "He _____ (has) already eaten lunch.",
          options: ["has", "have"],
          answer: 0,
        },
        {
          q: "They _____ (have) lived here for years.",
          options: ["have", "has"],
          answer: 0,
        },
      ],
    },
    {
      id: "5-2",
      title: "被动语态",
      rule: "be + 过去分词，强调动作的承受者。",
      examples: [
        {
          en: "The cake is made by Mom.",
          cn: "蛋糕是妈妈做的。",
          highlight: "is made",
        },
        {
          en: "Stories are told every night.",
          cn: "故事每天晚上被讲述。",
          highlight: "are told",
        },
      ],
      questions: [
        {
          q: "The room _____ (clean) every day.",
          options: ["is cleaned", "cleans"],
          answer: 0,
        },
        {
          q: "The games _____ (play) after class.",
          options: ["are played", "play"],
          answer: 0,
        },
        {
          q: "Lunch _____ (serve) at noon.",
          options: ["is served", "serves"],
          answer: 0,
        },
      ],
    },
    {
      id: "5-3",
      title: "宾语从句 that",
      rule: "在陈述句前加 that 与动词连接，that 常省略。",
      examples: [
        {
          en: "I think that English is fun.",
          cn: "我认为英语很有趣。",
          highlight: "that",
        },
        {
          en: "She knows we can do it.",
          cn: "她知道我们能做到。",
          highlight: "knows",
        },
      ],
      questions: [
        {
          q: "He says _____ he is ready.",
          options: ["that", "what"],
          answer: 0,
        },
        {
          q: "I believe _____ we will win.",
          options: ["that", "what"],
          answer: 0,
        },
        {
          q: "Mom knows _____ I am tired.",
          options: ["that", "how"],
          answer: 0,
        },
      ],
    },
    {
      id: "5-4",
      title: "量词 much/many",
      rule: "many 修饰可数名词；much 修饰不可数名词。",
      examples: [
        {
          en: "How many books do you have?",
          cn: "你有多少本书？",
          highlight: "many",
        },
        {
          en: "How much water is there?",
          cn: "有多少水？",
          highlight: "much",
        },
      ],
      questions: [
        {
          q: "How _____ apples are there?",
          options: ["many", "much"],
          answer: 0,
        },
        {
          q: "How _____ milk do you drink?",
          options: ["much", "many"],
          answer: 0,
        },
        {
          q: "We don't have _____ sugar.",
          options: ["much", "many"],
          answer: 0,
        },
      ],
    },
    {
      id: "5-5",
      title: "比较级与最高级",
      rule: "比较两者用 -er/more；三者以上用 -est/most。",
      examples: [
        {
          en: "Tom is taller than Jim.",
          cn: "汤姆比吉姆高。",
          highlight: "taller",
        },
        {
          en: "This is the most exciting game.",
          cn: "这是最激动人心的比赛。",
          highlight: "most exciting",
        },
      ],
      questions: [
        {
          q: "Lucy is the _____ (smart) in the class.",
          options: ["smartest", "smarter"],
          answer: 0,
        },
        {
          q: "This puzzle is _____ (difficult) than that one.",
          options: ["more difficult", "most difficult"],
          answer: 0,
        },
        {
          q: "Summer is _____ (hot) than spring.",
          options: ["hotter", "hottest"],
          answer: 0,
        },
      ],
    },
    {
      id: "5-6",
      title: "if 条件句",
      rule: "If + 一般现在时，主句用 will + 动词原形。",
      examples: [
        {
          en: "If it rains, we will stay home.",
          cn: "如果下雨，我们就待在家。",
          highlight: "If",
        },
        {
          en: "If you study, you will get better.",
          cn: "如果你学习，你会进步。",
          highlight: "If you study",
        },
      ],
      questions: [
        {
          q: "If I sleep early, I _____ (feel) great.",
          options: ["will feel", "feel"],
          answer: 0,
        },
        {
          q: "If you run fast, you _____ (win).",
          options: ["will win", "win"],
          answer: 0,
        },
        {
          q: "We _____ (stay) inside if it is cold.",
          options: ["will stay", "stay"],
          answer: 0,
        },
      ],
    },
  ],
  6: [
    {
      id: "6-1",
      title: "过去进行时",
      rule: "was/were + 动词-ing 表示过去某时正在进行。",
      examples: [
        {
          en: "He was reading when I called.",
          cn: "我打电话时他正在读书。",
          highlight: "was reading",
        },
        {
          en: "They were dancing at 8 pm.",
          cn: "他们在晚上8点跳舞。",
          highlight: "were dancing",
        },
      ],
      questions: [
        {
          q: "I _____ (was) cooking when you arrived.",
          options: ["was", "were"],
          answer: 0,
        },
        {
          q: "We _____ (were) playing football.",
          options: ["were", "was"],
          answer: 0,
        },
        {
          q: "She _____ (was) drawing at that time.",
          options: ["was", "were"],
          answer: 0,
        },
      ],
    },
    {
      id: "6-2",
      title: "间接引语",
      rule: "把直接引语改为间接引语时，时态后移，代词相应改变。",
      examples: [
        {
          en: 'He said, "I am tired." → He said he was tired.',
          cn: "他说：我累了 → 他说他累了。",
          highlight: "was",
        },
        {
          en: 'She said, "We will go." → She said they would go.',
          cn: "她说：我们会去 → 她说他们会去。",
          highlight: "would",
        },
      ],
      questions: [
        {
          q: 'Tom said, "I like cats." → Tom said he _____ cats.',
          options: ["liked", "likes"],
          answer: 0,
        },
        {
          q: '"We are ready," they said. → They said they _____ ready.',
          options: ["were", "are"],
          answer: 0,
        },
        {
          q: '"I will help you," she said. → She said she _____ help me.',
          options: ["would", "will"],
          answer: 0,
        },
      ],
    },
    {
      id: "6-3",
      title: "不定式与动名词",
      rule: "like/love/prefer + 动名词；want/hope + 不定式。",
      examples: [
        {
          en: "I enjoy reading books.",
          cn: "我喜欢读书。",
          highlight: "reading",
        },
        {
          en: "They want to travel.",
          cn: "他们想去旅行。",
          highlight: "to travel",
        },
      ],
      questions: [
        {
          q: "She likes _____ (swim).",
          options: ["swimming", "to swim"],
          answer: 0,
        },
        {
          q: "We hope _____ (win) the game.",
          options: ["to win", "winning"],
          answer: 0,
        },
        {
          q: "Dad enjoys _____ (cook).",
          options: ["cooking", "to cook"],
          answer: 0,
        },
      ],
    },
    {
      id: "6-4",
      title: "被动语态进行时",
      rule: "be being + 过去分词，表示动作正在被进行。",
      examples: [
        {
          en: "The house is being built.",
          cn: "房子正在建造中。",
          highlight: "is being",
        },
        {
          en: "The homework is being checked.",
          cn: "作业正在被批改。",
          highlight: "is being checked",
        },
      ],
      questions: [
        {
          q: "Lunch is _____ (serve) now.",
          options: ["being served", "served"],
          answer: 0,
        },
        {
          q: "The game is _____ (play) by us.",
          options: ["being played", "played"],
          answer: 0,
        },
        {
          q: "The flowers are _____ (water) by Dad.",
          options: ["being watered", "watered"],
          answer: 0,
        },
      ],
    },
    {
      id: "6-5",
      title: "强调句型 It is ... that ...",
      rule: "It is + 被强调部分 + that + 句子其他成分。",
      examples: [
        {
          en: "It is Lucky that helps you study.",
          cn: "帮助你学习的是Lucky。",
          highlight: "It is Lucky",
        },
        {
          en: "It was yesterday that we met.",
          cn: "我们昨天见面的。",
          highlight: "It was yesterday",
        },
      ],
      questions: [
        {
          q: "_____ Lucky that cheers for you.",
          options: ["It is", "This is"],
          answer: 0,
        },
        {
          q: "_____ my mom that cooks dinner.",
          options: ["It is", "It are"],
          answer: 0,
        },
        {
          q: "_____ today that I feel great.",
          options: ["It is", "It was"],
          answer: 0,
        },
      ],
    },
    {
      id: "6-6",
      title: "独立主格结构",
      rule: "名词/代词 + 现在分词/过去分词/形容词构成独立主格，可说明背景。",
      examples: [
        {
          en: "The bell ringing, the class began.",
          cn: "铃声响了，课就开始。",
          highlight: "The bell ringing",
        },
        {
          en: "Lucky leading the way, we learned happily.",
          cn: "Lucky带路，我们快乐学习。",
          highlight: "Lucky leading",
        },
      ],
      questions: [
        {
          q: "The homework finished, we _____ (play) outside.",
          options: ["played", "play"],
          answer: 0,
        },
        {
          q: "The weather sunny, we _____ (decide) to picnic.",
          options: ["decided", "decide"],
          answer: 0,
        },
        {
          q: "Dinner ready, the family _____ (sit) down.",
          options: ["sat", "sit"],
          answer: 0,
        },
      ],
    },
  ],
};

export const categoryOrder = [
  "animal",
  "food",
  "color",
  "school",
  "family",
  "verb",
  "weather",
];

export const wordBank = {
  animal: {
    name: "动物",
    icon: "🐾",
    defaultGrade: 1,
    words: [
      { en: "cat", cn: "猫", phonetic: "/kæt/", grade: 1, emoji: "🐱" },
      { en: "dog", cn: "狗", phonetic: "/dɔːɡ/", grade: 1, emoji: "🐶" },
      { en: "rabbit", cn: "兔子", phonetic: "/ˈræbɪt/", grade: 1, emoji: "🐰" },
      { en: "lion", cn: "狮子", phonetic: "/ˈlaɪən/", grade: 2, emoji: "🦁" },
      { en: "tiger", cn: "老虎", phonetic: "/ˈtaɪɡər/", grade: 2, emoji: "🐯" },
      { en: "elephant", cn: "大象", phonetic: "/ˈelɪfənt/", grade: 2, emoji: "🐘" },
      { en: "monkey", cn: "猴子", phonetic: "/ˈmʌŋki/", grade: 2, emoji: "🐵" },
      { en: "zebra", cn: "斑马", phonetic: "/ˈziːbrə/", grade: 2, emoji: "🦓" },
      { en: "bear", cn: "熊", phonetic: "/bɛr/", grade: 2, emoji: "🐻" },
      { en: "giraffe", cn: "长颈鹿", phonetic: "/dʒəˈræf/", grade: 3, emoji: "🦒" },
      { en: "panda", cn: "熊猫", phonetic: "/ˈpændə/", grade: 3, emoji: "🐼" },
      { en: "koala", cn: "考拉", phonetic: "/koʊˈɑːlə/", grade: 3, emoji: "🐨" },
      { en: "dolphin", cn: "海豚", phonetic: "/ˈdɒlfɪn/", grade: 3, emoji: "🐬" },
      { en: "penguin", cn: "企鹅", phonetic: "/ˈpɛŋɡwɪn/", grade: 3, emoji: "🐧" },
      { en: "kangaroo", cn: "袋鼠", phonetic: "/ˌkæŋɡəˈruː/", grade: 3, emoji: "🦘" },
      { en: "parrot", cn: "鹦鹉", phonetic: "/ˈpærət/", grade: 3, emoji: "🦜" },
      { en: "fox", cn: "狐狸", phonetic: "/fɑːks/", grade: 3, emoji: "🦊" },
      { en: "owl", cn: "猫头鹰", phonetic: "/aʊl/", grade: 4, emoji: "🦉" },
      { en: "whale", cn: "鲸鱼", phonetic: "/weɪl/", grade: 4, emoji: "🐳" },
      { en: "peacock", cn: "孔雀", phonetic: "/ˈpiːkɒk/", grade: 4, emoji: "🦚" },
    ],
  },
  food: {
    name: "食物",
    icon: "🍔",
    defaultGrade: 1,
    words: [
      { en: "apple", cn: "苹果", phonetic: "/ˈæpəl/", grade: 1, emoji: "🍎" },
      { en: "bread", cn: "面包", phonetic: "/brɛd/", grade: 1, emoji: "🍞" },
      { en: "milk", cn: "牛奶", phonetic: "/mɪlk/", grade: 1, emoji: "🥛" },
      { en: "cake", cn: "蛋糕", phonetic: "/keɪk/", grade: 1, emoji: "🎂" },
      { en: "cheese", cn: "奶酪", phonetic: "/tʃiːz/", grade: 2, emoji: "🧀" },
      { en: "rice", cn: "米饭", phonetic: "/raɪs/", grade: 1, emoji: "🍚" },
      { en: "noodles", cn: "面条", phonetic: "/ˈnuːdəlz/", grade: 2, emoji: "🍜" },
      { en: "dumpling", cn: "饺子", phonetic: "/ˈdʌmplɪŋ/", grade: 2, emoji: "🥟" },
      { en: "banana", cn: "香蕉", phonetic: "/bəˈnænə/", grade: 1, emoji: "🍌" },
      { en: "strawberry", cn: "草莓", phonetic: "/ˈstrɔːˌbɛri/", grade: 2, emoji: "🍓" },
      { en: "hamburger", cn: "汉堡", phonetic: "/ˈhæmbɜːrɡər/", grade: 2, emoji: "🍔" },
      { en: "salad", cn: "沙拉", phonetic: "/ˈsæləd/", grade: 3, emoji: "🥗" },
      { en: "vegetables", cn: "蔬菜", phonetic: "/ˈvɛdʒtəbəlz/", grade: 2, emoji: "🥦" },
      { en: "chocolate", cn: "巧克力", phonetic: "/ˈtʃɒklət/", grade: 2, emoji: "🍫" },
      { en: "ice cream", cn: "冰淇淋", phonetic: "/aɪs kriːm/", grade: 1, emoji: "🍨" },
      { en: "sandwich", cn: "三明治", phonetic: "/ˈsænwɪtʃ/", grade: 2, emoji: "🥪" },
      { en: "soup", cn: "汤", phonetic: "/suːp/", grade: 2, emoji: "🍲" },
      { en: "grapes", cn: "葡萄", phonetic: "/ɡreɪps/", grade: 2, emoji: "🍇" },
      { en: "watermelon", cn: "西瓜", phonetic: "/ˈwɔːtərˌmɛlən/", grade: 2, emoji: "🍉" },
      { en: "popcorn", cn: "爆米花", phonetic: "/ˈpɑːpˌkɔːrn/", grade: 3, emoji: "🍿" },
    ],
  },
  color: {
    name: "颜色",
    icon: "🎨",
    defaultGrade: 1,
    words: [
      { en: "red", cn: "红色", phonetic: "/rɛd/", grade: 1, emoji: "🟥" },
      { en: "blue", cn: "蓝色", phonetic: "/bluː/", grade: 1, emoji: "🟦" },
      { en: "green", cn: "绿色", phonetic: "/ɡriːn/", grade: 1, emoji: "🟩" },
      { en: "yellow", cn: "黄色", phonetic: "/ˈjɛloʊ/", grade: 1, emoji: "🟨" },
      { en: "orange", cn: "橙色", phonetic: "/ˈɔrɪndʒ/", grade: 1, emoji: "🟧" },
      { en: "purple", cn: "紫色", phonetic: "/ˈpɜːrpəl/", grade: 1, emoji: "🟪" },
      { en: "pink", cn: "粉色", phonetic: "/pɪŋk/", grade: 1, emoji: "🩷" },
      { en: "brown", cn: "棕色", phonetic: "/braʊn/", grade: 1, emoji: "🟫" },
      { en: "black", cn: "黑色", phonetic: "/blæk/", grade: 1, emoji: "⬛" },
      { en: "white", cn: "白色", phonetic: "/waɪt/", grade: 1, emoji: "⬜" },
      { en: "gold", cn: "金色", phonetic: "/ɡoʊld/", grade: 2, emoji: "🥇" },
      { en: "silver", cn: "银色", phonetic: "/ˈsɪlvər/", grade: 2, emoji: "🥈" },
      { en: "navy", cn: "藏青色", phonetic: "/ˈneɪvi/", grade: 3, emoji: "🔷" },
      { en: "turquoise", cn: "绿松石色", phonetic: "/ˈtɜːrkwɔɪz/", grade: 3, emoji: "🔹" },
      { en: "beige", cn: "米色", phonetic: "/beɪʒ/", grade: 3, emoji: "🤎" },
      { en: "maroon", cn: "栗色", phonetic: "/məˈruːn/", grade: 3, emoji: "🟥" },
      { en: "teal", cn: "青色", phonetic: "/tiːl/", grade: 3, emoji: "🔵" },
      { en: "lavender", cn: "薰衣草紫", phonetic: "/ˈlævəndər/", grade: 3, emoji: "💜" },
      { en: "rainbow", cn: "彩虹色", phonetic: "/ˈreɪnboʊ/", grade: 2, emoji: "🌈" },
      { en: "indigo", cn: "靛蓝色", phonetic: "/ˈɪndɪɡoʊ/", grade: 3, emoji: "🔵" },
    ],
  },
  school: {
    name: "学校",
    icon: "🏫",
    defaultGrade: 2,
    words: [
      { en: "classroom", cn: "教室", phonetic: "/ˈklæsˌruːm/", grade: 2, emoji: "🏫" },
      { en: "teacher", cn: "老师", phonetic: "/ˈtiːtʃər/", grade: 1, emoji: "👩‍🏫" },
      { en: "student", cn: "学生", phonetic: "/ˈstuːdənt/", grade: 1, emoji: "🧑‍🎓" },
      { en: "desk", cn: "课桌", phonetic: "/dɛsk/", grade: 1, emoji: "🪑" },
      { en: "pencil", cn: "铅笔", phonetic: "/ˈpɛnsəl/", grade: 1, emoji: "✏️" },
      { en: "eraser", cn: "橡皮", phonetic: "/ɪˈreɪsər/", grade: 1, emoji: "🩹" },
      { en: "blackboard", cn: "黑板", phonetic: "/ˈblækˌbɔːrd/", grade: 2, emoji: "🖤" },
      { en: "notebook", cn: "笔记本", phonetic: "/ˈnoʊtˌbʊk/", grade: 1, emoji: "📓" },
      { en: "marker", cn: "记号笔", phonetic: "/ˈmɑːrkər/", grade: 2, emoji: "🖊️" },
      { en: "library", cn: "图书馆", phonetic: "/ˈlaɪˌbrɛri/", grade: 2, emoji: "📚" },
      { en: "science", cn: "科学", phonetic: "/ˈsaɪəns/", grade: 3, emoji: "🔬" },
      { en: "music", cn: "音乐", phonetic: "/ˈmjuːzɪk/", grade: 2, emoji: "🎵" },
      { en: "math", cn: "数学", phonetic: "/mæθ/", grade: 2, emoji: "➗" },
      { en: "history", cn: "历史", phonetic: "/ˈhɪstəri/", grade: 3, emoji: "📜" },
      { en: "computer", cn: "电脑", phonetic: "/kəmˈpjuːtər/", grade: 3, emoji: "💻" },
      { en: "playground", cn: "操场", phonetic: "/ˈpleɪˌɡraʊnd/", grade: 2, emoji: "🏟️" },
      { en: "principal", cn: "校长", phonetic: "/ˈprɪnsəpəl/", grade: 3, emoji: "👨‍💼" },
      { en: "schedule", cn: "课表", phonetic: "/ˈskɛdʒuːl/", grade: 3, emoji: "🗓️" },
      { en: "experiment", cn: "实验", phonetic: "/ɪkˈspɛrɪmənt/", grade: 4, emoji: "⚗️" },
      { en: "graduation", cn: "毕业", phonetic: "/ˌɡrædʒuˈeɪʃən/", grade: 4, emoji: "🎓" },
    ],
  },
  family: {
    name: "家庭",
    icon: "🏠",
    defaultGrade: 1,
    words: [
      { en: "father", cn: "父亲", phonetic: "/ˈfɑːðər/", grade: 1, emoji: "👨" },
      { en: "mother", cn: "母亲", phonetic: "/ˈmʌðər/", grade: 1, emoji: "👩" },
      { en: "brother", cn: "兄弟", phonetic: "/ˈbrʌðər/", grade: 1, emoji: "👦" },
      { en: "sister", cn: "姐妹", phonetic: "/ˈsɪstər/", grade: 1, emoji: "👧" },
      { en: "grandpa", cn: "爷爷", phonetic: "/ˈɡrændpɑː/", grade: 1, emoji: "👴" },
      { en: "grandma", cn: "奶奶", phonetic: "/ˈɡrændmɑː/", grade: 1, emoji: "👵" },
      { en: "uncle", cn: "叔叔", phonetic: "/ˈʌŋkəl/", grade: 2, emoji: "🧔" },
      { en: "aunt", cn: "阿姨", phonetic: "/ænt/", grade: 2, emoji: "👱‍♀️" },
      { en: "cousin", cn: "堂表亲", phonetic: "/ˈkʌzən/", grade: 2, emoji: "🧑" },
      { en: "baby", cn: "宝宝", phonetic: "/ˈbeɪbi/", grade: 1, emoji: "👶" },
      { en: "family", cn: "家庭", phonetic: "/ˈfæməli/", grade: 1, emoji: "🏠" },
      { en: "home", cn: "家", phonetic: "/hoʊm/", grade: 1, emoji: "🏡" },
      { en: "dinner", cn: "晚餐", phonetic: "/ˈdɪnər/", grade: 2, emoji: "🍽️" },
      { en: "weekend", cn: "周末", phonetic: "/ˈwiːkˌɛnd/", grade: 2, emoji: "🛋️" },
      { en: "holiday", cn: "假日", phonetic: "/ˈhɑːləˌdeɪ/", grade: 2, emoji: "🎉" },
      { en: "celebrate", cn: "庆祝", phonetic: "/ˈsɛləˌbreɪt/", grade: 3, emoji: "🥳" },
      { en: "tradition", cn: "传统", phonetic: "/trəˈdɪʃən/", grade: 4, emoji: "🎎" },
      { en: "support", cn: "支持", phonetic: "/səˈpɔːrt/", grade: 4, emoji: "🤝" },
      { en: "respect", cn: "尊重", phonetic: "/rɪˈspɛkt/", grade: 4, emoji: "🙇" },
      { en: "together", cn: "一起", phonetic: "/təˈɡɛðər/", grade: 2, emoji: "👨‍👩‍👧‍👦" },
    ],
  },
  verb: {
    name: "动词",
    icon: "⚡",
    defaultGrade: 2,
    words: [
      { en: "run", cn: "跑", phonetic: "/rʌn/", grade: 1, emoji: "🏃" },
      { en: "jump", cn: "跳", phonetic: "/dʒʌmp/", grade: 1, emoji: "🤾" },
      { en: "read", cn: "读", phonetic: "/riːd/", grade: 1, emoji: "📖" },
      { en: "write", cn: "写", phonetic: "/raɪt/", grade: 1, emoji: "✍️" },
      { en: "sing", cn: "唱", phonetic: "/sɪŋ/", grade: 1, emoji: "🎤" },
      { en: "dance", cn: "跳舞", phonetic: "/dæns/", grade: 1, emoji: "🕺" },
      { en: "swim", cn: "游泳", phonetic: "/swɪm/", grade: 1, emoji: "🏊" },
      { en: "draw", cn: "画画", phonetic: "/drɔː/", grade: 1, emoji: "🎨" },
      { en: "listen", cn: "听", phonetic: "/ˈlɪsən/", grade: 1, emoji: "🎧" },
      { en: "speak", cn: "说话", phonetic: "/spiːk/", grade: 2, emoji: "🗣️" },
      { en: "study", cn: "学习", phonetic: "/ˈstʌdi/", grade: 2, emoji: "📚" },
      { en: "travel", cn: "旅行", phonetic: "/ˈtrævəl/", grade: 3, emoji: "✈️" },
      { en: "discover", cn: "发现", phonetic: "/dɪˈskʌvər/", grade: 4, emoji: "🔍" },
      { en: "invent", cn: "发明", phonetic: "/ɪnˈvɛnt/", grade: 4, emoji: "💡" },
      { en: "protect", cn: "保护", phonetic: "/prəˈtɛkt/", grade: 4, emoji: "🛡️" },
      { en: "explore", cn: "探索", phonetic: "/ɪkˈsplɔːr/", grade: 4, emoji: "🧭" },
      { en: "imagine", cn: "想象", phonetic: "/ɪˈmædʒɪn/", grade: 3, emoji: "💭" },
      { en: "believe", cn: "相信", phonetic: "/bɪˈliːv/", grade: 3, emoji: "🙏" },
      { en: "solve", cn: "解决", phonetic: "/sɑːlv/", grade: 3, emoji: "🧠" },
      { en: "celebrate", cn: "庆祝", phonetic: "/ˈsɛləˌbreɪt/", grade: 3, emoji: "🎊" },
    ],
  },
  weather: {
    name: "天气",
    icon: "☀️",
    defaultGrade: 2,
    words: [
      { en: "sunny", cn: "晴朗的", phonetic: "/ˈsʌni/", grade: 2, emoji: "☀️" },
      { en: "rainy", cn: "下雨的", phonetic: "/ˈreɪni/", grade: 2, emoji: "🌧️" },
      { en: "cloudy", cn: "多云的", phonetic: "/ˈklaʊdi/", grade: 2, emoji: "☁️" },
      { en: "windy", cn: "有风的", phonetic: "/ˈwɪndi/", grade: 2, emoji: "🌬️" },
      { en: "snowy", cn: "下雪的", phonetic: "/ˈsnoʊi/", grade: 2, emoji: "❄️" },
      { en: "stormy", cn: "暴风雨的", phonetic: "/ˈstɔːrmi/", grade: 3, emoji: "⛈️" },
      { en: "foggy", cn: "有雾的", phonetic: "/ˈfɔːɡi/", grade: 3, emoji: "🌫️" },
      { en: "hot", cn: "热的", phonetic: "/hɑːt/", grade: 1, emoji: "🥵" },
      { en: "cold", cn: "冷的", phonetic: "/koʊld/", grade: 1, emoji: "🥶" },
      { en: "warm", cn: "暖和的", phonetic: "/wɔːrm/", grade: 1, emoji: "🌤️" },
      { en: "cool", cn: "凉爽的", phonetic: "/kuːl/", grade: 1, emoji: "🍃" },
      { en: "humid", cn: "潮湿的", phonetic: "/ˈhjuːmɪd/", grade: 3, emoji: "💧" },
      { en: "dry", cn: "干燥的", phonetic: "/draɪ/", grade: 2, emoji: "🏜️" },
      { en: "thunder", cn: "雷声", phonetic: "/ˈθʌndər/", grade: 3, emoji: "⚡" },
      { en: "lightning", cn: "闪电", phonetic: "/ˈlaɪtnɪŋ/", grade: 3, emoji: "🌩️" },
      { en: "rainbow", cn: "彩虹", phonetic: "/ˈreɪnboʊ/", grade: 2, emoji: "🌈" },
      { en: "breeze", cn: "微风", phonetic: "/briːz/", grade: 3, emoji: "🍃" },
      { en: "temperature", cn: "温度", phonetic: "/ˈtɛmprətʃər/", grade: 4, emoji: "🌡️" },
      { en: "forecast", cn: "预报", phonetic: "/ˈfɔːrkæst/", grade: 4, emoji: "🗞️" },
      { en: "climate", cn: "气候", phonetic: "/ˈklaɪmət/", grade: 5, emoji: "🌍" },
    ],
  },
};

export const shopAccessories = [
  {
    id: "orange_scarf",
    name: "阳光围巾",
    price: 20,
    icon: "🧣",
    description: "橙色暖暖围巾，让Lucky更亮眼",
  },
  {
    id: "star_glasses",
    name: "星星眼镜",
    price: 35,
    icon: "🤓",
    description: "闪闪发光的眼镜，学习力+5",
  },
  {
    id: "wizard_hat",
    name: "魔法帽",
    price: 50,
    icon: "🧙‍♂️",
    description: "戴上帽子，语法秒懂",
  },
  {
    id: "rainbow_cape",
    name: "彩虹披风",
    price: 80,
    icon: "🦸",
    description: "Lucky 变身超级导师！",
  },
  {
    id: "music_pin",
    name: "节奏胸针",
    price: 28,
    icon: "🎶",
    description: "记单词的节奏嗖嗖提升",
  },
];
