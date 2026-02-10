/**
 * 闽教版剧情关卡数据
 * 三年级上册 U1–U4（加厚版）、四年级上册 U1–U4、四年级下册 U1–U4（超级加厚版）
 */
import { enhancedU1 } from "./storyLevelsEnhanced.js";
import { enhancedU2, enhancedU3, enhancedU4 } from "./storyLevelsEnhancedU2U3U4.js";
import { enhanced4bU1, enhanced4bU2, enhanced4bU3, enhanced4bU4 } from "./storyLevels4b.js";

export const STORY_STORAGE_KEY = "luckyStoryProgress";

export const storyLevels = [
  enhancedU1,
  enhancedU2,
  enhancedU3,
  enhancedU4,
  {
    id: "4a-u1",
    grade: 4,
    unit: 1,
    title: "Our Classroom",
    subtitle: "班级与教室",
    enhanced: true,
    letters: ["Review A-M"],
    vocabulary: ["classroom", "grade", "class", "blackboard", "desk", "chair", "window", "door"],
    grammar: ["专有名词大写 Class X, Grade X", "复合词 classroom = class + room"],
    patterns: ["We're in Class..., Grade...", "This is our...", "Look at the..."],
    song: "In the Classroom",
    vocabularyNetwork: {
      core: ["classroom", "blackboard", "desk", "chair", "window", "door", "teacher", "class"],
      family: {
        classroom: ["classroom", "blackboard", "desk", "chair", "window", "door"],
        people: ["teacher", "students", "Miss Wang"],
        places: ["classroom", "playground", "school"],
      },
      chunks: [
        "Class One, Grade Four",
        "Class Three, Grade Four",
        "This is our classroom.",
        "This is our blackboard.",
        "Look at the desk.",
      ],
      phonics: {
        Cc: ["class", "classroom", "chair"],
        Bb: ["blackboard", "book", "bag"],
        Dd: ["desk", "door"],
      },
    },
    grammarLayers: {
      basic: {
        title: "班级牌写法",
        pattern: "Class X, Grade X.",
        examples: ["Class One, Grade Four.", "Class Three, Grade Four."],
      },
      variations: {
        title: "教室介绍句型",
        items: [
          { form: "This is our classroom.", note: "介绍教室整体" },
          { form: "This is our blackboard.", note: "介绍单个物品" },
          { form: "Look at the window.", note: "引起注意 look at" },
        ],
      },
      questions: {
        title: "问班级与年级",
        ask: ["What class are you in?", "What grade are you in?"],
        answer: ["We are in Class Three, Grade Four.", "I'm in Class One, Grade Four."],
      },
      commonErrors: [
        { error: "class one, grade four", correction: "Class One, Grade Four", rule: "所有单词首字母大写" },
        { error: "Class One Grade Four", correction: "Class One, Grade Four", rule: "Class 和 Grade 之间要有逗号" },
        { error: "We are in grade four class three.", correction: "We are in Class Three, Grade Four.", rule: "顺序是 Class 在前，Grade 在后" },
      ],
      contrasts: {
        title: "对比辨析",
        "Class vs Grade": {
          class: "同一个年级里的一个班，如 Class Three, Grade Four",
          grade: "年级，如 Grade Four",
        },
      },
    },
    scenes: [
      {
        id: "class_sign",
        title: "班级牌解密",
        instruction: "填写班级牌：Class X, Grade X（首字母都要大写）",
        mechanic: "class_grade",
        clues: ["We are in Grade Four now.", "This is Class Three.", "班牌上所有单词首字母都要大写！"],
        format: "Class X, Grade X",
        examples: ["Class One, Grade Four", "Class Three, Grade Four"],
        commonMistakes: {
          "class one, grade four": "记住：所有单词首字母都要大写",
          "Grade Four, Class One": "顺序是 Class 在前，Grade 在后",
          "Class One Grade Four": "Class 和 Grade 之间要有逗号",
        },
        successText: "班级牌亮起，大门打开！",
      },
      {
        id: "compound_words",
        title: "复合词拼拼看",
        instruction: "把两个词拼成一个词，解锁教室区域",
        mechanic: "compound",
        items: [
          { parts: ["class", "room"], combine: "classroom", cn: "教室" },
          { parts: ["black", "board"], combine: "blackboard", cn: "黑板" },
          { parts: ["play", "ground"], combine: "playground", cn: "操场" },
        ],
        successText: "复合词解锁成功！",
      },
      {
        id: "tour_classroom",
        title: "教室导览",
        instruction: "用 This is our... 介绍教室里的物品",
        mechanic: "this_is",
        items: ["classroom", "blackboard", "desk", "chair", "window", "door"],
        pattern: "This is our [item].",
        successText: "Lucky 记住了我们的教室！",
      },
    ],
    boss: {
      id: "capital_demon",
      name: "大小写魔王",
      nameEn: "Lowercase Lord",
      weakPoint: "专有名词必须大写",
      rounds: [
        { demon: "class three, grade four (小写)", playerCounter: "Class Three, Grade Four (大写反击)", note: "专有名词首字母大写" },
        { demon: "im wang tao (全小写)", playerCounter: "I'm Wang Tao (正确格式)", note: "I 永远大写，人名首字母大写" },
        { demon: "混合真假班级牌", playerCounter: "选出正确的：Class One, Grade Four", note: "首字母大写+逗号+顺序", success: true },
      ],
      correctAnswer: "Class One, Grade Four",
      victoryText: "Good writing shows respect! 规范书写很重要！",
    },
    selfCheckQuestions: [
      "我能说教室单词吗？(classroom, blackboard, desk...)",
      "我能正确写 Class X, Grade X 吗？",
      "我能用 This is our... 介绍教室吗？",
      "我知道复合词 classroom = class + room 吗？",
    ],
  },
  {
    id: "4a-u2",
    grade: 4,
    unit: 2,
    title: "Our School",
    subtitle: "校园设施与指示代词",
    enhanced: true,
    letters: ["Ss", "Pp", "Rr"],
    vocabulary: ["school", "playground", "library", "computer room", "swimming pool", "gym", "hallway", "stairs"],
    grammar: ["this/that/these/those 指示代词", "可数名词单复数与 It/They 对应"],
    patterns: ["This is our...", "That is the...", "These are...", "Those are..."],
    song: "This Is Our School",
    vocabularyNetwork: {
      core: ["school", "playground", "library", "computer room", "swimming pool", "gym", "hallway", "stairs"],
      family: {
        buildings: ["school", "teaching building", "library", "gym", "swimming pool"],
        places: ["playground", "classroom", "computer room", "hallway", "stairs"],
        near: ["this", "these", "here"],
        far: ["that", "those", "there"],
      },
      chunks: [
        "This is our school.",
        "That is the playground.",
        "These are our classrooms.",
        "Those are the stairs.",
        "Welcome to our school.",
      ],
      phonics: {
        Ss: ["school", "stairs", "swimming pool"],
        Pp: ["playground", "pool"],
        Rr: ["library", "room"],
      },
    },
    grammarLayers: {
      basic: {
        title: "指示代词基础",
        pattern: "This/That is ...; These/Those are ...",
        examples: ["This is our school.", "That is the playground.", "These are our classrooms.", "Those are the stairs."],
      },
      variations: {
        title: "近远 + 单复数搭配",
        items: [
          { form: "This is our library.", note: "近处 + 单数" },
          { form: "That is the gym.", note: "远处 + 单数" },
          { form: "These are our classrooms.", note: "近处 + 复数" },
          { form: "Those are the stairs.", note: "远处 + 复数" },
        ],
      },
      questions: {
        title: "指路问答",
        ask: ["What's this/that?", "What are these/those?", "Is this your school?", "Are those classrooms?"],
        answer: ["This is our school.", "Those are classrooms.", "Yes, it is.", "Yes, they are./No, they aren't."],
      },
      commonErrors: [
        { error: "This are classrooms.", correction: "These are classrooms.", rule: "this + is，these + are" },
        { error: "Those is the stairs.", correction: "Those are the stairs.", rule: "those 后接 are" },
        { error: "These is our school.", correction: "This is our school.", rule: "school 为单数，用 this is" },
      ],
      contrasts: {
        title: "对比辨析",
        "This/These vs That/Those": {
          near: "this/these 表示近处 (near me)",
          far: "that/those 表示远处 (over there)",
        },
      },
    },
    scenes: [
      {
        id: "school_gate",
        title: "校门指路牌",
        instruction: "根据远近选择 this/that 指代校门附近建筑。",
        mechanic: "demonstratives_sing",
        items: [
          { distance: "near", cn: "这是一栋教学楼。", en: "This is our teaching building." },
          { distance: "far", cn: "那是操场。", en: "That is the playground." }
        ],
        successText: "指路牌亮起，游客顺利找到教室。"
      },
      {
        id: "facility_tour",
        title: "校园导览",
        instruction: "用 This/That/These/Those 介绍不同设施。",
        mechanic: "demonstratives_plur",
        items: ["library", "computer room", "swimming pool", "playground"],
        patternSing: "This is our [place].",
        patternPlur: "These are our [places].",
        successText: "Lucky 成为合格的小小导览员！"
      }
    ],
    boss: {
      id: "distance_demon",
      name: "远近混淆怪",
      nameEn: "Distance Demon",
      weakPoint: "近用 this/these，远用 that/those",
      rounds: [
        { demon: "This is our playground. (操场很远)", playerCounter: "That is our playground.", note: "远处用 that" },
        { demon: "What are this?", playerCounter: "What are these?", note: "these/those 用 are" },
        { demon: "Those is classrooms.", playerCounter: "Those are classrooms.", note: "Those 后面接 are", success: true }
      ],
      correctAnswer: "Use this/these for near, that/those for far.",
      victoryText: "You can show visitors around the school now!"
    },
    selfCheckQuestions: [
      "我能正确区分 this/that 与 these/those 吗？",
      "我能用英文介绍学校的主要设施吗？",
      "我知道近处用 this/these，远处用 that/those 吗？"
    ]
  },
  {
    id: "4a-u3",
    grade: 4,
    unit: 3,
    title: "Numbers and Animals",
    subtitle: "11-20 数字与农场动物",
    enhanced: true,
    letters: ["Cc", "Ss"],
    vocabulary: [
      "eleven", "twelve", "thirteen", "fourteen", "fifteen",
      "sixteen", "seventeen", "eighteen", "nineteen", "twenty",
      "cow", "sheep", "hen", "pig", "duck", "rabbit"
    ],
    grammar: ["11-20 数字拼写", "规则/不规则复数（sheep, fish 预习）"],
    patterns: ["How many ... can you see?", "I can see ...", "Are they ...? Yes, they are./No, they aren't."],
    song: "Animals and Numbers",
    vocabularyNetwork: {
      core: [
        "eleven",
        "twelve",
        "thirteen",
        "fourteen",
        "fifteen",
        "sixteen",
        "seventeen",
        "eighteen",
        "nineteen",
        "twenty",
        "cow",
        "sheep",
        "hen",
        "pig",
        "duck",
        "rabbit",
      ],
      family: {
        numbers11_15: ["eleven", "twelve", "thirteen", "fourteen", "fifteen"],
        numbers16_20: ["sixteen", "seventeen", "eighteen", "nineteen", "twenty"],
        farmAnimals: ["cow", "sheep", "hen", "pig", "duck", "rabbit"],
        numberChunks: ["How many ... can you see?", "I can see ...", "There are ..."],
      },
      chunks: [
        "How many cows can you see?",
        "I can see fifteen cows.",
        "There are twenty sheep.",
        "Are they ducks? Yes, they are.",
        "Are they cows? No, they aren't.",
      ],
      phonics: {
        Cc: ["cow", "chicken", "count"],
        Ss: ["sixteen", "seventeen", "sheep"],
      },
    },
    grammarLayers: {
      basic: {
        title: "11-20 数字与拼写",
        pattern: "数字 + 名词复数",
        examples: ["eleven cows", "fifteen ducks", "twenty rabbits"],
      },
      variations: {
        title: "How many / There are / I can see",
        items: [
          { form: "How many cows can you see?", note: "How many + 复数名词" },
          { form: "I can see thirteen cows.", note: "回答用 I can see ..." },
          { form: "There are twenty sheep.", note: "也可以用 There are ..." },
        ],
      },
      questions: {
        title: "Are they ...? 句型",
        ask: ["Are they cows?", "Are they ducks?", "How many cows can you see?"],
        answer: ["Yes, they are./No, they aren't.", "I can see sixteen cows."],
      },
      commonErrors: [
        { error: "eleven cow", correction: "eleven cows", rule: "数字>1 名词用复数" },
        { error: "How many cow?", correction: "How many cows?", rule: "How many + 复数名词" },
        { error: "How many sheeps?", correction: "How many sheep?", rule: "sheep 单复数同形" },
      ],
      contrasts: {
        title: "对比辨析",
        "Singular vs Plural": {
          singular: "One cow, one duck, one rabbit",
          plural: "eleven cows, sixteen ducks, twenty rabbits",
        },
      },
    },
    scenes: [
      {
        id: "count_farm",
        title: "农场清点",
        instruction: "数一数草地上的动物，并用英文说出来。",
        mechanic: "counting_11_20",
        items: ["cows", "sheep", "hens", "rabbits"],
        pattern: "I can see [number] [animal].",
        successText: "农场主：Great! You counted all the animals!"
      },
      {
        id: "how_many_quiz",
        title: "How many 挑战",
        instruction: "根据图片回答 How many...? 问题。",
        mechanic: "how_many",
        examples: [
          "How many cows can you see?",
          "How many sheep can you see?"
        ],
        successText: "你已经是合格的动物管理员了！"
      }
    ],
    boss: {
      id: "plural_ghost",
      name: "复数怪影",
      nameEn: "Plural Ghost",
      weakPoint: "数量>1 时名词要用复数，sheep 单复数同形",
      rounds: [
        { demon: "I can see eleven cow.", playerCounter: "I can see eleven cows.", note: "cow → cows" },
        { demon: "How many sheeps?", playerCounter: "How many sheep?", note: "sheep 单复数同形" },
        { demon: "Are they cow?", playerCounter: "Are they cows?", note: "they 后面用复数名词", success: true }
      ],
      correctAnswer: "Use plural nouns after numbers greater than one.",
      victoryText: "Plural power! 复数怪影被打败了。"
    },
    selfCheckQuestions: [
      "我能从 11 数到 20 并正确拼写吗？",
      "我知道 sheep 单复数同形吗？",
      "我能用 How many... can you see? / I can see... 来数动物吗？"
    ]
  },
  {
    id: "4a-u4",
    grade: 4,
    unit: 4,
    title: "My Family",
    subtitle: "家庭成员与职业",
    enhanced: true,
    letters: ["Ff", "Jj", "Rr"],
    vocabulary: ["aunt", "uncle", "cousin", "grandpa", "grandma", "father", "mother", "doctor", "teacher", "farmer", "nurse"],
    grammar: ["He/She is my...", "What's his/her job? He/She is a...", "物主代词 my/mine, her/hers"],
    patterns: ["Who is he/she?", "He's/She's my...", "What's his/her job?", "He's/She's a ..."],
    song: "My Family Song",
    vocabularyNetwork: {
      core: ["aunt", "uncle", "cousin", "grandpa", "grandma", "father", "mother", "doctor", "teacher", "farmer", "nurse"],
      family: {
        familyMembers: ["father", "mother", "grandpa", "grandma", "aunt", "uncle", "cousin"],
        jobs: ["doctor", "teacher", "farmer", "nurse", "worker"],
        possessives: ["my", "your", "his", "her"],
      },
      chunks: [
        "This is my grandpa.",
        "He is my uncle.",
        "She is my aunt.",
        "He is a doctor.",
        "She is a teacher.",
        "Who is he?",
        "He's my cousin.",
      ],
      phonics: {
        Ff: ["father", "farmer", "family"],
        Jj: ["job"],
        Rr: ["rabbit", "grandpa", "grandma"],
      },
    },
    grammarLayers: {
      basic: {
        title: "家庭成员介绍",
        pattern: "He/She is my ...",
        examples: ["He is my father.", "She is my aunt.", "He is my cousin."],
      },
      variations: {
        title: "职业句型",
        items: [
          { form: "What's his job? He is a doctor.", note: "职业前加 a/an" },
          { form: "What's her job? She is a teacher.", note: "注意 his/her 对应 he/she" },
          { form: "My mother is a nurse.", note: "my + 名词 表示“我的”" },
        ],
      },
      questions: {
        title: "疑问与回答",
        ask: ["Who is he?", "Who is she?", "What's his job?", "What's her job?"],
        answer: ["He's my uncle.", "She's my cousin.", "He's a farmer.", "She's a nurse."],
      },
      commonErrors: [
        { error: "This is my cousin brother.", correction: "This is my cousin.", rule: "cousin 不再加 brother/sister" },
        { error: "He is teacher.", correction: "He is a teacher.", rule: "职业前加 a/an" },
        { error: "She is my parents.", correction: "She is my aunt./She is my mother.", rule: "parents 表示父母（复数）" },
      ],
      contrasts: {
        title: "对比辨析",
        "my vs mine": {
          my: "后面跟名词：my father, my cousin",
          mine: "单独使用：He is mine.",
        },
      },
    },
    scenes: [
      {
        id: "family_cards",
        title: "家庭成员配对",
        instruction: "根据图片和提示，把英文称呼和中文亲属关系配对。",
        mechanic: "matching",
        pairs: [
          { en: "grandpa", cn: "爷爷/外公" },
          { en: "aunt", cn: "阿姨/姑姑/姨妈" },
          { en: "cousin", cn: "堂/表兄弟姐妹" }
        ],
        successText: "你已经认全家族成员啦！"
      },
      {
        id: "job_quiz",
        title: "职业小侦探",
        instruction: "根据线索猜职业，并用英语说出来。",
        mechanic: "jobs",
        clues: [
          { hint: "He works in a hospital. He helps sick people.", answer: "doctor" },
          { hint: "She works on a farm. She grows vegetables.", answer: "farmer" }
        ],
        successText: "职业侦探任务完成！"
      }
    ],
    boss: {
      id: "cousin_confuser",
      name: "表堂混淆妖",
      nameEn: "Cousin Confuser",
      weakPoint: "所有堂/表兄弟姐妹在英文里都叫 cousin",
      rounds: [
        { demon: "This is my cousin brother.", playerCounter: "This is my cousin.", note: "不用加 brother/sister" },
        { demon: "She is my parents.", playerCounter: "She is my aunt.", note: "区分 parents 与 aunt/uncle" },
        { demon: "He is teacher.", playerCounter: "He is a teacher.", note: "职业前要加 a", success: true }
      ],
      correctAnswer: "Use cousin for all your cousins, and a/an before jobs.",
      victoryText: "Family tree fixed! 家族关系清晰了。"
    },
    selfCheckQuestions: [
      "我能用英文介绍 5 位家庭成员吗？",
      "我知道 cousin 在英文里不分男女/堂表吗？",
      "我能正确说出家人的职业并加 a/an 吗？"
    ]
  },
  enhanced4bU1,
  enhanced4bU2,
  enhanced4bU3,
  enhanced4bU4,
];

export function getStoryLevel(id) {
  return storyLevels.find((l) => l.id === id) || null;
}

export function loadStoryProgress() {
  try {
    const s = localStorage.getItem(STORY_STORAGE_KEY);
    return s ? JSON.parse(s) : { completed: {}, assessments: {}, currentLevelId: null, currentPhase: null };
  } catch {
    return { completed: {}, assessments: {}, currentLevelId: null, currentPhase: null };
  }
}

export function saveStoryProgress(progress) {
  try {
    localStorage.setItem(STORY_STORAGE_KEY, JSON.stringify(progress));
  } catch (_) {}
}
