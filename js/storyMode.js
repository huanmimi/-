/**
 * 闽教版剧情闯关 - 关卡列表、字母热身、场景、Boss、自我评估
 */
import { storyLevels, getStoryLevel, loadStoryProgress, saveStoryProgress } from "./storyLevels.js";
import { playText } from "./speech.js";
import { wordBank, categoryOrder } from "./data.js";

// 从词库构建英文→中文映射（单词）
const VOCAB_CN = {};
try {
  categoryOrder.forEach((cat) => {
    (wordBank[cat]?.words || []).forEach((w) => {
      if (w.en && w.cn) VOCAB_CN[w.en.toLowerCase().trim()] = w.cn;
    });
  });
} catch (_) {}

// 三上、四上、四下词汇网络常用词/短语中文（不遗漏）
const PHRASE_CN = {
  // 三上 U1 Hello
  hello: "你好", hi: "嗨", hey: "嘿", name: "名字", miss: "小姐/老师",
  "good morning": "早上好", "good afternoon": "下午好", "good evening": "晚上好", "good night": "晚安",
  pear: "梨", peach: "桃子", grape: "葡萄", bird: "鸟", fish: "鱼", hamster: "仓鼠",
  ant: "蚂蚁", ax: "斧头", alligator: "鳄鱼", ball: "球", book: "书", car: "汽车", cake: "蛋糕", cow: "牛",
  "a big red apple": "一个大红苹果", "a yellow banana": "一根黄香蕉",
  "a cute cat": "一只可爱的猫", "a friendly dog": "一只友好的狗",
  "miss wang": "王老师", "my english name": "我的英文名", "your chinese name": "你的中文名",
  // 三上 U2 Greetings
  good: "好", how: "怎样", are: "是", you: "你", fine: "好的", thank: "谢谢",
  dawn: "黎明", sunrise: "日出", noon: "中午", midday: "正午", sunset: "日落", dusk: "黄昏",
  midnight: "午夜", bedtime: "就寝时间", goodnight: "晚安",
  positive: "积极的", neutral: "中性的", negative: "消极的", thanks: "谢谢",
  "thank you": "谢谢你", "thanks a lot": "非常感谢", "you're welcome": "不客气",
  "i'm fine, thank you.": "我很好，谢谢。", "and you?": "你呢？", "how are you?": "你好吗？",
  // 三上 U3 Numbers
  eleven: "十一", twelve: "十二", thirteen: "十三", fourteen: "十四", fifteen: "十五",
  sixteen: "十六", seventeen: "十七", eighteen: "十八", nineteen: "十九", twenty: "二十",
  cardinal: "基数词", ordinal: "序数词", first: "第一", second: "第二", third: "第三",
  "how many": "多少", "how old": "几岁", "five apples": "五个苹果",
  "how many apples?": "有多少个苹果？", "five apples.": "五个苹果。",
  "how old are you?": "你几岁？", "i am seven years old.": "我七岁。",
  "three plus four equals seven": "三加四等于七", "ten minus six equals four": "十减六等于四",
  jump: "跳", jelly: "果冻", jar: "罐子", juice: "果汁", kite: "风筝", king: "国王",
  lion: "狮子", lamp: "灯", leg: "腿", lake: "湖", leaf: "叶子", lunch: "午餐", love: "爱",
  // 三上 U4 Age & Phone
  phone: "电话", number: "号码", zero: "零", old: "岁", but: "但是",
  telephone: "电话", "cell phone": "手机", call: "打电话", dial: "拨号",
  "year old": "岁", "years old": "岁", age: "年龄", birthday: "生日",
  "how old are you?": "你几岁？", "i am seven years old.": "我七岁。",
  "what's your phone number?": "你的电话号码是多少？", "my phone number is...": "我的电话号码是…",
  mom: "妈妈", milk: "牛奶", moon: "月亮", mouse: "老鼠", monkey: "猴子",
  no: "不", nose: "鼻子", net: "网", nine: "九", night: "夜晚", nest: "鸟巢", nurse: "护士",
  open: "打开", octopus: "章鱼", ostrich: "鸵鸟", over: "结束",
  "i am 7, but i can read.": "我七岁，但我会读书。",
  // 四上 U1 Our Classroom
  grade: "年级", class: "班级", blackboard: "黑板", chair: "椅子", door: "门",
  teacher: "老师", students: "学生", playground: "操场", school: "学校",
  "class one, grade four": "四年级一班", "class three, grade four": "四年级三班",
  "this is our classroom.": "这是我们的教室。", "this is our blackboard.": "这是我们的黑板。",
  "look at the desk.": "看这张课桌。",
  // 四上 U2 Our School
  library: "图书馆", "computer room": "电脑室", "swimming pool": "游泳池", gym: "体育馆",
  hallway: "走廊", stairs: "楼梯", "teaching building": "教学楼",
  this: "这", that: "那", these: "这些", those: "那些",
  "this is our school.": "这是我们的学校。", "that is the playground.": "那是操场。",
  "these are our classrooms.": "这些是我们的教室。", "those are the stairs.": "那是楼梯。",
  "welcome to our school.": "欢迎来到我们学校。",
  // 四上 U3 Numbers and Animals
  hen: "母鸡", pig: "猪", duck: "鸭子", rabbit: "兔子",
  "how many cows can you see?": "你能看见多少头牛？", "i can see fifteen cows.": "我能看见十五头牛。",
  "there are twenty sheep.": "有二十只羊。", "are they ducks? yes, they are.": "它们是鸭子吗？是的。",
  "are they cows? no, they aren't.": "它们是牛吗？不是。",
  chicken: "鸡", count: "数",
  // 四上 U4 My Family
  aunt: "阿姨/姑姑", uncle: "叔叔/舅舅", cousin: "堂/表兄弟姐妹",
  grandpa: "爷爷/外公", grandma: "奶奶/外婆", father: "爸爸", mother: "妈妈",
  doctor: "医生", farmer: "农民", nurse: "护士", job: "工作",
  "this is my grandpa.": "这是我爷爷。", "he is my uncle.": "他是我叔叔。",
  "she is my aunt.": "她是我阿姨。", "he is a doctor.": "他是医生。",
  "she is a teacher.": "她是老师。", "who is he?": "他是谁？", "he's my cousin.": "他是我堂兄弟。",
  // 四下 U1 Days of the Week
  monday: "星期一", tuesday: "星期二", wednesday: "星期三", thursday: "星期四",
  friday: "星期五", saturday: "星期六", sunday: "星期日",
  week: "周", today: "今天", tomorrow: "明天", yesterday: "昨天",
  weekend: "周末", weekday: "工作日", month: "月", year: "年",
  morning: "早晨/上午", afternoon: "下午", evening: "傍晚/晚上",
  hour: "小时", minute: "分钟",
  "have classes": "上课", "do homework": "做作业", study: "学习",
  "play football": "踢足球", "have piano lessons": "上钢琴课",
  "wake up": "起床", "have breakfast": "吃早饭", "go to bed": "睡觉",
  "sleep in": "睡懒觉", "go shopping": "购物", "watch movies": "看电影",
  "visit relatives": "走亲戚", relax: "放松", exercise: "锻炼",
  chinese: "语文", math: "数学", mathematics: "数学", english: "英语",
  science: "科学", pe: "体育", art: "美术", music: "音乐",
  computer: "计算机", "moral education": "品德",
  compulsory: "必修", elective: "选修", required: "必修",
  schedule: "日程", timetable: "课程表", routine: "惯例", habit: "习惯",
  plan: "计划", organize: "组织", calendar: "日历", planner: "计划本",
  reminder: "提醒", alarm: "闹钟", prioritize: "优先", balance: "平衡",
  "time blocking": "时间块",
  excited: "兴奋", enthusiastic: "热情", motivated: "有动力",
  "looking forward to": "期待", dread: "害怕", anxious: "焦虑",
  stressed: "压力大", bored: "无聊", relaxed: "放松", happy: "开心",
  tired: "累", energized: "精力充沛",
  "what day is it today?": "今天星期几？", "it's monday.": "今天星期一。",
  "we have english on monday.": "我们周一有英语课。",
  "my favorite day is friday.": "我最喜欢星期五。",
  "i like tuesday because we have art.": "我喜欢周二因为我们有美术课。",
  "i always wake up at 7 on weekdays.": "工作日我总在七点起床。",
  "last monday we had a test.": "上周一我们考试了。",
  "next wednesday we will have a field trip.": "下周三我们去郊游。",
  "if it rains on saturday, we'll stay home.": "如果周六下雨，我们就待在家。",
  // 四下 U1 timeExpressions 时间表达
  now: "现在", currently: "目前", "last week": "上周", "next week": "下周", "this week": "这周",
  "on monday": "在周一", "on mondays": "每逢周一", "every day": "每天",
  "in the morning": "在早上", "at 8:00": "在八点", "for 45 minutes": "持续四十五分钟",
  moment: "片刻", tune: "曲调", friend: "朋友", fruit: "水果",
  // 四下 U2 Cleaning Day
  clean: "打扫", sweep: "扫", floor: "地板", window: "窗户",
  desk: "课桌", tidy: "整理", mop: "拖", wash: "洗", broom: "扫帚",
  vacuum: "吸尘", dust: "灰尘", wipe: "擦", scrub: "刷洗",
  disinfect: "消毒", "put away": "收好", "throw away": "扔掉", remove: "移除",
  bucket: "桶", cloth: "抹布", sponge: "海绵", "trash can": "垃圾桶",
  soap: "肥皂", bleach: "漂白剂", classroom: "教室", corridor: "走廊",
  bathroom: "洗手间", corner: "角落", aisle: "过道",
  rinse: "冲洗", polish: "擦亮", clear: "清除",
  brush: "刷子", "vacuum cleaner": "吸尘器", dustpan: "簸箕", spray: "喷雾", detergent: "洗涤剂",
  // presentContinuous 进行时短语
  "am cleaning": "正在打扫", "is sweeping": "正在扫", "are tidying": "正在整理",
  "is being cleaned": "正在被清洁", "are being washed": "正在被洗",
  // responsibility 责任与品质
  duty: "责任/义务", cooperation: "合作", "take turns": "轮流", "do one's share": "尽自己的一份力",
  // ecoCleaning 环保清洁
  reusable: "可重复使用的", "eco-friendly": "环保的", "green cleaning": "绿色清洁",
  "save water": "节约用水", "reduce waste": "减少浪费",
  "i am cleaning the board.": "我在擦黑板。", "she is sweeping the floor.": "她在扫地。",
  "they are tidying the books.": "他们在整理书。", "we are washing the windows.": "我们在擦窗户。",
  "the floor is being swept.": "地板正在被扫。",
  "i clean my room every saturday.": "我每周六打扫房间。",
  "we are having a cleaning day this afternoon.": "今天下午我们大扫除。",
  // 四下 U3 School Subjects
  subject: "学科", favorite: "最喜欢的", interesting: "有趣的", because: "因为", learn: "学习",
  mathematics: "数学", algebra: "代数", geometry: "几何", physics: "物理", chemistry: "化学",
  biology: "生物", "computer science": "计算机科学", programming: "编程", engineering: "工程", technology: "技术",
  literature: "文学", history: "历史", geography: "地理", philosophy: "哲学", psychology: "心理学",
  sociology: "社会学", economics: "经济学", civics: "公民", politics: "政治",
  "visual arts": "视觉艺术", drama: "戏剧", dance: "舞蹈", film: "电影", design: "设计",
  choir: "合唱团", band: "乐队", orchestra: "管弦乐队",
  master: "掌握", understand: "理解", analyze: "分析", practice: "练习", revise: "复习",
  memorize: "记忆", apply: "应用", create: "创造", evaluate: "评估", comprehend: "理解",
  knowledge: "知识", comprehension: "理解", "critical thinking": "批判性思维",
  "problem solving": "解决问题", creativity: "创造力", memory: "记忆", attention: "注意力", curiosity: "好奇心",
  test: "测验", exam: "考试", quiz: "小测", assignment: "作业", project: "项目",
  presentation: "展示/汇报", grade: "成绩", score: "分数", feedback: "反馈", rubric: "评分标准",
  "i like math.": "我喜欢数学。", "i don't like history.": "我不喜欢历史。",
  "i like science because it is interesting.": "我喜欢科学因为它有趣。",
  "i like english better than math.": "我喜欢英语胜过数学。",
  "science is more interesting than history.": "科学比历史更有趣。",
  "i think that math is important.": "我认为数学很重要。",
  "the subject that i like most is music.": "我最喜欢的学科是音乐。",
  "if i could choose, i would study only art.": "如果能选，我只学美术。",
  // 四下 U4 Transportation
  bus: "公交车", car: "汽车", bike: "自行车", subway: "地铁",
  taxi: "出租车", plane: "飞机", train: "火车", ship: "船",
  coach: "长途客车", metro: "地铁", van: "面包车", truck: "卡车",
  motorcycle: "摩托车", scooter: "踏板车", bicycle: "自行车", "e-bike": "电动自行车", skateboard: "滑板",
  boat: "船", ferry: "渡轮", yacht: "游艇", canoe: "独木舟", submarine: "潜艇",
  airplane: "飞机", helicopter: "直升机", drone: "无人机", balloon: "热气球", rocket: "火箭", spaceship: "宇宙飞船",
  road: "道路", street: "街道", highway: "高速公路", bridge: "桥", tunnel: "隧道",
  stop: "站点", terminal: "航站楼/终点站", port: "港口", airport: "机场",
  platform: "站台", "parking lot": "停车场", "bike lane": "自行车道",
  commute: "通勤", travel: "旅行", go: "去", come: "来", leave: "离开", arrive: "到达",
  board: "登上", "get on": "上车/上船", "get off": "下车/下船", transfer: "换乘",
  book: "预订", reserve: "预订", delay: "延误", cancel: "取消", route: "路线", destination: "目的地",
  congestion: "拥堵", "traffic jam": "堵车", pollution: "污染", emissions: "排放",
  sustainability: "可持续性", safety: "安全", fare: "票价", toll: "过路费", policy: "政策",
  "public transport": "公共交通", "car sharing": "共享汽车", "bike sharing": "共享单车",
  "on foot": "步行", "by bus": "乘公交", "take the subway": "坐地铁",
  "ride a bike": "骑自行车", traffic: "交通", station: "车站",
  "how do you go to school?": "你怎么上学？", "i go to school by bus.": "我乘公交上学。",
  "i take the subway.": "我坐地铁。", "i ride my bike.": "我骑自行车。",
  "how long does it take?": "要多久？", "it takes 30 minutes.": "要三十分钟。",
  "taking the bus is cheaper than driving.": "坐公交比开车便宜。",
  "you should take the subway.": "你应该坐地铁。",
  "if it rains, i will take a taxi.": "如果下雨我就打车。",
  by: "乘/用", cycle: "骑自行车",
};

export function getVocabCn(text, level) {
  if (!text || typeof text !== "string") return null;
  const t = text.trim();
  const tl = t.toLowerCase();
  const fromLevel = level?.vocabularyNetwork?.translations?.[t] ?? level?.vocabularyNetwork?.translations?.[tl];
  if (fromLevel != null) return fromLevel;
  if (PHRASE_CN[tl]) return PHRASE_CN[tl];
  return VOCAB_CN[tl] ?? null;
}

const PHASE_LIST = "list";
const PHASE_WARMUP = "warmup";
const PHASE_VOCAB_NETWORK = "vocab_network";
const PHASE_GRAMMAR = "grammar";
const PHASE_SCENE = "scene";
const PHASE_BOSS = "boss";
const PHASE_PROJECT = "project";
const PHASE_THINKING = "thinking";
const PHASE_CULTURE = "culture";
const PHASE_ASSESSMENT = "assessment";

function ensureStoryState(app) {
  if (!app.storyState)
    app.storyState = {
      levelId: null,
      phase: PHASE_LIST,
      sceneIndex: 0,
      bossRound: 0,
      grammarLayerIndex: 0,
      projectIndex: 0,
      thinkingIndex: 0,
      cultureIndex: 0,
    };
  if (!app.storyProgress) app.storyProgress = loadStoryProgress();
  return app.storyState;
}

export function renderStoryPage(createElement, app) {
  const state = ensureStoryState(app);
  const level = state.levelId ? getStoryLevel(state.levelId) : null;

  if (!level && state.phase !== PHASE_LIST) {
    state.phase = PHASE_LIST;
    state.levelId = null;
  }

  if (state.phase === PHASE_LIST) return renderLevelList(createElement, app);
  if (state.phase === PHASE_WARMUP) return renderWarmup(createElement, app, level);
  if (level?.enhanced && state.phase === PHASE_VOCAB_NETWORK) return renderVocabNetwork(createElement, app, level);
  if (level?.enhanced && state.phase === PHASE_GRAMMAR) return renderGrammar(createElement, app, level);
  if (state.phase === PHASE_SCENE) return level?.enhanced ? renderEnhancedScene(createElement, app, level) : renderScene(createElement, app, level);
  if (state.phase === PHASE_BOSS) return renderBoss(createElement, app, level);
  if (level?.enhanced && state.phase === PHASE_PROJECT) return renderProject(createElement, app, level);
  if (level?.enhanced && state.phase === PHASE_THINKING) return renderThinking(createElement, app, level);
  if (level?.enhanced && state.phase === PHASE_CULTURE) return renderCulture(createElement, app, level);
  if (state.phase === PHASE_ASSESSMENT) return renderAssessment(createElement, app, level);

  return renderLevelList(createElement, app);
}

function renderLevelList(createElement, app) {
  const progress = app.storyProgress || loadStoryProgress();

  return createElement(
    "section",
    { className: "flex-1 space-y-6" },
    createElement("h2", { className: "text-2xl font-bold text-slate-700" }, "闽教版剧情闯关"),
    createElement("p", { className: "text-slate-600" }, "按单元闯关。三上/四上为加厚版；四下册为超级加厚版：200+ 词汇 6 层网络、8 层语法、12 场景（8 主线+4 跨学科）、5 项目、高阶思维、深度文化。"),
    createElement(
      "div",
      { className: "grid gap-4 md:grid-cols-2" },
      storyLevels.map((level) => {
        const done = progress.completed?.[level.id];
        return createElement(
          "button",
          {
            key: level.id,
            type: "button",
            className: `entrance-card glass-panel rounded-3xl p-6 text-left shadow-lg transition ${done ? "ring-2 ring-meadow" : ""}`,
            onClick: () => {
              app.storyState.levelId = level.id;
              app.storyState.phase = PHASE_WARMUP;
              app.storyState.sceneIndex = 0;
              app.storyState.bossRound = 0;
              app.render();
            },
          },
          createElement("div", { className: "text-3xl mb-2" }, level.semester === "lower" ? "📕" : level.grade === 3 ? "📘" : "📗"),
          createElement("h3", { className: "text-xl font-bold text-slate-700" }, `${level.grade}年级${level.semester === "lower" ? "下册" : "上册"} Unit ${level.unit} ${level.title}`),
          createElement("p", { className: "mt-1 text-sm text-slate-500" }, level.subtitle),
          level.enhanced && createElement("span", { className: "mt-1 inline-block rounded bg-amber-200 px-2 py-0.5 text-xs text-amber-800" }, level.semester === "lower" ? "超级加厚版" : "加厚版"),
          createElement("p", { className: "mt-2 text-xs text-sky-600" }, `字母：${Array.isArray(level.letters) ? level.letters.join(" ") : level.letters}`),
          done && createElement("span", { className: "mt-2 inline-block rounded-full bg-meadow px-3 py-0.5 text-xs text-white" }, "已完成")
        );
      })
    ),
    createElement(
      "button",
      {
        type: "button",
        className: "btn-playful bg-slate-200 text-slate-700 px-4 py-2",
        onClick: () => {
          window.location.hash = "#/";
          app.render();
        },
      },
      "返回首页"
    )
  );
}

function renderWarmup(createElement, app, level) {
  const letters = Array.isArray(level.letters) ? level.letters : [level.letters];

  return createElement(
    "section",
    { className: "flex-1 space-y-6" },
    createElement("h2", { className: "text-2xl font-bold text-slate-700" }, "字母热身"),
    createElement("p", { className: "text-slate-600" }, `${level.title} 本单元字母：点击听发音，跟读后进入闯关。`),
    createElement(
      "div",
      { className: "flex flex-wrap gap-4 justify-center" },
      letters.map((letter) =>
        createElement(
          "button",
          {
            key: letter,
            type: "button",
            className: "btn-playful rounded-2xl bg-sky/20 text-sky-700 px-6 py-4 text-2xl font-black",
            onClick: () => playText(letter, "en"),
          },
          letter
        )
      )
    ),
    createElement("p", { className: "text-sm text-slate-500" }, "本单元词汇："),
    createElement(
      "div",
      { className: "flex flex-wrap gap-2" },
      (level.vocabulary || []).slice(0, 8).map((w) =>
        createElement(
          "button",
          {
            key: w,
            type: "button",
            className: "rounded-xl bg-white/80 px-3 py-1.5 text-sm hover:bg-sky/10",
            onClick: () => playText(w, "en"),
          },
          w
        )
      )
    ),
    createElement(
      "button",
      {
        className: "btn-playful bg-sunshine text-white w-full py-3",
        onClick: () => {
          app.storyState.phase = level.enhanced ? PHASE_VOCAB_NETWORK : PHASE_SCENE;
          app.storyState.sceneIndex = 0;
          app.render();
        },
      },
      level.enhanced ? "进入词汇网络" : "开始闯关"
    ),
    createElement(
      "button",
      {
        type: "button",
        className: "btn-playful bg-slate-200 text-slate-700 px-4 py-2",
        onClick: () => {
          app.storyState.phase = PHASE_LIST;
          app.storyState.levelId = null;
          app.render();
        },
      },
      "返回关卡列表"
    )
  );
}

function renderVocabNetwork(createElement, app, level) {
  const vn = level.vocabularyNetwork || {};
  const family = vn.family || {};
  const chunks = vn.chunks || [];
  const phonics = vn.phonics || {};
  const tooltipWord = app.storyState.vocabTooltipWord ?? null;

  const onWordClick = (w) => {
    playText(w, "en");
    app.storyState.vocabTooltipWord = tooltipWord === w ? null : w;
    app.render();
  };

  const wordButton = (w, className = "rounded-lg bg-white px-2 py-1 text-sm") =>
    createElement("div", { key: w, className: "relative inline-block" },
      tooltipWord === w && createElement(
        "div",
        {
          className: "absolute bottom-full left-1/2 -translate-x-1/2 mb-1 px-2 py-1 rounded bg-slate-800 text-white text-xs whitespace-nowrap z-20 pointer-events-none",
        },
        getVocabCn(w, level) || "（暂无翻译）"
      ),
      createElement(
        "button",
        {
          type: "button",
          className,
          onClick: () => onWordClick(w),
        },
        w
      )
    );

  const chunkButton = (c) =>
    createElement("div", { key: c, className: "relative inline-block" },
      tooltipWord === c && createElement(
        "div",
        {
          className: "absolute bottom-full left-1/2 -translate-x-1/2 mb-1 px-2 py-1 rounded bg-slate-800 text-white text-xs whitespace-nowrap z-20 pointer-events-none max-w-[200px] text-center",
        },
        getVocabCn(c, level) || "（暂无翻译）"
      ),
      createElement(
        "button",
        {
          type: "button",
          className: "rounded-lg bg-white px-3 py-1.5 text-sm",
          onClick: () => onWordClick(c),
        },
        c
      )
    );

  const next = () => {
    app.storyState.phase = PHASE_GRAMMAR;
    app.storyState.grammarLayerIndex = 0;
    app.storyState.vocabTooltipWord = null;
    app.render();
  };

  return createElement(
    "section",
    { className: "flex-1 space-y-6" },
    createElement("h2", { className: "text-2xl font-bold text-slate-700" }, "词汇网络"),
    createElement("p", { className: "text-slate-600" }, "核心词拓展：词族 + 搭配 + 自然拼读。点击听发音，点击单词上方显示中文。"),
    createElement("div", { className: "rounded-2xl bg-amber-50 p-4" },
      createElement("p", { className: "text-sm font-semibold text-slate-700 mb-2" }, "词族"),
      Object.entries(family).map(([key, words]) =>
        createElement("div", { key, className: "mt-2" },
          createElement("span", { className: "text-xs text-slate-500" }, key + "："),
          createElement("div", { className: "flex flex-wrap gap-2 mt-1" },
            (words || []).map((w) => wordButton(w))
          )
        )
      )
    ),
    chunks.length > 0 &&
      createElement("div", { className: "rounded-2xl bg-sky/10 p-4" },
        createElement("p", { className: "text-sm font-semibold text-slate-700 mb-2" }, "搭配短语"),
        createElement("div", { className: "flex flex-wrap gap-2" },
          chunks.map((c) => chunkButton(c))
        )
      ),
    Object.keys(phonics).length > 0 &&
      !Array.isArray(phonics) &&
      createElement("div", { className: "rounded-2xl bg-meadow/20 p-4" },
        createElement("p", { className: "text-sm font-semibold text-slate-700 mb-2" }, "自然拼读（字母→单词）"),
        Object.entries(phonics).filter(([k]) => k !== "minimalPairs").map(([letter, words]) =>
          Array.isArray(words)
            ? createElement("div", { key: letter, className: "mt-2" },
                createElement("span", { className: "font-bold text-sky-700" }, letter + "："),
                (words || []).map((w) => wordButton(w, "ml-2 rounded bg-white px-2 py-0.5 text-sm"))
              )
            : null
        )
      ),
    navButtons(createElement, app, next, "进入语法分层", () => { app.storyState.phase = PHASE_WARMUP; app.storyState.vocabTooltipWord = null; app.render(); }, "返回热身")
  );
}

function renderGrammar(createElement, app, level) {
  const gl = level.grammarLayers || {};
  const layerIdx = app.storyState.grammarLayerIndex ?? 0;
  const layers = [
    gl.basic && { title: gl.basic.title, content: gl.basic },
    gl.variations && { title: gl.variations.title, content: gl.variations },
    gl.questions && { title: gl.questions.title, content: gl.questions },
    gl.commonErrors && { title: "易错纠正", content: { commonErrors: gl.commonErrors } },
    gl.contrasts && { title: gl.contrasts.title, content: gl.contrasts },
    gl.layer6 && { title: gl.layer6.title, content: gl.layer6 },
    gl.layer7 && { title: gl.layer7.title, content: gl.layer7 },
    gl.layer8 && { title: gl.layer8.title, content: gl.layer8 },
  ].filter(Boolean);
  const current = layers[layerIdx];
  const isLast = layerIdx >= layers.length - 1;

  const next = () => {
    if (isLast) {
      app.storyState.phase = PHASE_SCENE;
      app.storyState.sceneIndex = 0;
    } else {
      app.storyState.grammarLayerIndex = layerIdx + 1;
    }
    app.render();
  };

  const content = current?.content;
  return createElement(
    "section",
    { className: "flex-1 space-y-6" },
    createElement("h2", { className: "text-2xl font-bold text-slate-700" }, "语法分层"),
    createElement("p", { className: "text-slate-500 text-sm" }, `第 ${layerIdx + 1}/${layers.length} 层`),
    current && createElement("div", { className: "rounded-2xl bg-white p-4 shadow" },
      createElement("h3", { className: "text-lg font-bold text-slate-700" }, current.title),
      content.pattern && createElement("p", { className: "mt-2 text-sky-700 font-medium" }, content.pattern),
      content.examples && createElement("div", { className: "mt-2 flex flex-wrap gap-2" },
        content.examples.map((ex) =>
          createElement("button", { key: ex, type: "button", className: "rounded-lg bg-sky/10 px-3 py-1 text-sm", onClick: () => playText(ex, "en") }, ex)
        )
      ),
      content.items && createElement("ul", { className: "mt-2 list-disc list-inside text-sm text-slate-600" },
        content.items.map((item, i) =>
          createElement("li", { key: i }, typeof item === "string" ? item : (item.form || item.error) + " — " + (item.note || item.correction || item.rule))
        )
      ),
      content.ask && createElement("p", { className: "mt-2 text-sm" }, "问：" + content.ask.join(" / ")),
      content.answer && createElement("p", { className: "text-sm text-slate-600" }, "答：" + content.answer.join(" / ")),
      content.commonErrors && content.commonErrors.map((err, i) =>
        createElement("div", { key: i, className: "mt-2 rounded-lg bg-amber-50 p-2 text-sm" },
          createElement("span", { className: "text-red-600" }, "✗ " + err.error),
          createElement("span", { className: "text-meadow-700 ml-2" }, "→ " + err.correction),
          createElement("p", { className: "text-xs text-slate-500 mt-1" }, err.rule)
        )
      ),
      current.title === "对比辨析" && content && Object.entries(content).filter(([k]) => k !== "title").map(([label, obj]) =>
        typeof obj === "object" && obj !== null && !Array.isArray(obj)
          ? createElement("div", { key: label, className: "mt-2" },
              createElement("p", { className: "font-medium text-slate-700" }, label),
              Object.entries(obj).map(([k, v]) =>
                createElement("p", { key: k, className: "text-sm text-slate-600 pl-2" }, k + "：" + v)
              )
            )
          : null
      )
    ),
    navButtons(createElement, app, next, isLast ? (level.scenarios && level.scenarios.length >= 12 ? "进入 12 大场景" : "进入 7 大场景") : "下一层", () => { app.storyState.phase = PHASE_VOCAB_NETWORK; app.render(); }, "返回词汇")
  );
}

function navButtons(createElement, app, onNext, nextLabel, onBack, backLabel) {
  return createElement("div", { className: "flex gap-3 flex-wrap" },
    createElement("button", { type: "button", className: "btn-playful bg-sunshine text-white px-6 py-2", onClick: onNext }, nextLabel),
    createElement("button", { type: "button", className: "btn-playful bg-slate-200 text-slate-700 px-4 py-2", onClick: onBack }, backLabel)
  );
}

function renderEnhancedScene(createElement, app, level) {
  const scenarios = level.scenarios || [];
  const idx = app.storyState.sceneIndex ?? 0;
  const scene = scenarios[idx];

  if (!scene) {
    app.storyState.phase = PHASE_BOSS;
    app.storyState.bossRound = 0;
    app.render();
    return createElement("div", { className: "flex-1" }, "加载中…");
  }

  const next = () => {
    if (idx + 1 >= scenarios.length) {
      app.storyState.phase = PHASE_BOSS;
      app.storyState.bossRound = 0;
    } else {
      app.storyState.sceneIndex = idx + 1;
    }
    app.render();
  };

  return createElement(
    "section",
    { className: "flex-1 space-y-6" },
    createElement("p", { className: "text-sm text-slate-500" }, `场景 ${idx + 1}/${scenarios.length} ${scene.type === "side" ? "（支线）" : "（主线）"}`),
    createElement("h2", { className: "text-xl font-bold text-slate-700" }, scene.title),
    scene.npc && createElement("p", { className: "text-sky-700 font-medium" }, "NPC：" + scene.npc),
    scene.dialogue && createElement("div", { className: "rounded-xl bg-slate-100 p-4 space-y-2" },
      scene.dialogue.map((d, i) =>
        createElement("p", { key: i, className: "text-sm " + (d.speaker === "owl" ? "text-slate-600" : "text-sky-700") }, d.text)
      )
    ),
    scene.branches && createElement("div", { className: "flex flex-wrap gap-2" },
      scene.branches.map((b, i) =>
        createElement("div", { key: i, className: "rounded-lg bg-white p-2 text-sm" },
          createElement("span", { className: "font-medium" }, b.choice),
          createElement("p", { className: "text-slate-600 text-xs mt-1" }, b.response)
        )
      )
    ),
    scene.formFilling && createElement("div", { className: "rounded-xl bg-amber-50 p-4" },
      createElement("p", { className: "text-sm font-semibold mb-2" }, "登记表"),
      (scene.formFilling.fields || []).map((f, i) =>
        createElement("p", { key: i, className: "text-sm" }, f.label + "：" + f.example)
      ),
      scene.formFilling.culturalNote && createElement("p", { className: "text-xs text-slate-500 mt-2" }, scene.formFilling.culturalNote)
    ),
    scene.roommates && createElement("div", { className: "space-y-2" },
      createElement("p", { className: "text-sm font-medium" }, scene.task),
      (scene.roommates || []).map((r, i) =>
        createElement("button", { key: i, type: "button", className: "block w-full rounded-lg bg-white p-2 text-left text-sm", onClick: () => playText(r.pronoun + " is " + r.name + ". He likes " + r.hobby + ".", "en") },
          r.pronoun + " is " + r.name + ". Likes " + r.hobby + "."
        )
      )
    ),
    scene.iceBreaker && createElement("div", { className: "rounded-xl bg-sky/10 p-4" },
      createElement("p", { className: "font-medium" }, scene.iceBreaker.game),
      createElement("p", { className: "text-sm text-slate-600 mt-1" }, scene.iceBreaker.rule),
      (scene.iceBreaker.chain || []).map((line, i) =>
        createElement("button", { key: i, type: "button", className: "block w-full mt-2 rounded-lg bg-white px-3 py-2 text-sm text-left", onClick: () => playText(line, "en") }, line)
      )
    ),
    scene.speech && createElement("div", { className: "rounded-xl bg-meadow/20 p-4" },
      createElement("p", { className: "font-medium" }, scene.speech.title),
      (scene.speech.template || []).map((line, i) =>
        createElement("button", { key: i, type: "button", className: "block w-full mt-2 rounded-lg bg-white px-3 py-1 text-sm text-left", onClick: () => playText(line.replace("[name]", "Lucky").replace("[age]", "7").replace("[hobby]", "reading"), "en") }, line)
      )
    ),
    scene.vocabulary && createElement("div", { className: "flex flex-wrap gap-2" },
      (scene.vocabulary || []).map((w) =>
        createElement("button", { key: w, type: "button", className: "rounded-lg bg-white px-3 py-1 text-sm", onClick: () => playText(w, "en") }, w)
      )
    ),
    scene.dialogue && scene.dialogue.customerChoice && createElement("p", { className: "text-sm text-slate-600" }, "顾客：" + scene.dialogue.customerChoice),
    scene.mathTask && createElement("p", { className: "rounded-lg bg-lemon/30 p-3 text-sm" }, "跨学科：" + scene.mathTask),
    navButtons(createElement, app, next, idx + 1 >= scenarios.length ? "前往 Boss 战" : "下一场景", () => { app.storyState.phase = PHASE_GRAMMAR; app.storyState.sceneIndex = 0; app.render(); }, "返回语法")
  );
}

function renderScene(createElement, app, level) {
  const idx = app.storyState.sceneIndex ?? 0;
  const scenes = level.scenes || [];
  const scene = scenes[idx];

  if (!scene) {
    app.storyState.phase = PHASE_BOSS;
    app.storyState.bossRound = 0;
    app.render();
    return createElement("div", { className: "flex-1" }, "加载中…");
  }

  const next = () => {
    if (idx + 1 >= scenes.length) {
      app.storyState.phase = PHASE_BOSS;
      app.storyState.bossRound = 0;
    } else {
      app.storyState.sceneIndex = idx + 1;
    }
    app.render();
  };

  return createElement(
    "section",
    { className: "flex-1 space-y-6" },
    createElement("p", { className: "text-sm text-slate-500" }, `场景 ${idx + 1}/${scenes.length}`),
    createElement("h2", { className: "text-xl font-bold text-slate-700" }, scene.title),
    createElement("p", { className: "text-slate-600" }, scene.instruction),
    scene.letter &&
      createElement(
        "div",
        { className: "rounded-2xl bg-amber-50 p-4 text-center" },
        createElement("span", { className: "text-4xl font-black text-amber-700" }, scene.letter),
        scene.phonics && createElement("p", { className: "text-sm text-slate-500 mt-1" }, scene.phonics),
        createElement(
          "button",
          { type: "button", className: "mt-2 rounded-lg bg-amber-200 px-3 py-1 text-sm", onClick: () => playText(scene.letter, "en") },
          "听发音"
        )
      ),
    scene.wordExamples &&
      createElement(
        "div",
        { className: "flex flex-wrap gap-2" },
        scene.wordExamples.map((w) =>
          createElement(
            "button",
            { key: w, type: "button", className: "rounded-xl bg-white px-3 py-1.5 text-sm", onClick: () => playText(w, "en") },
            w
          )
        )
      ),
    scene.pattern &&
      createElement(
        "div",
        { className: "rounded-2xl bg-sky/10 p-4" },
        createElement("p", { className: "text-sm text-slate-600 font-medium" }, "跟读句型："),
        scene.pattern.map((line, i) =>
          createElement(
            "button",
            { key: i, type: "button", className: "block w-full text-left rounded-lg bg-white px-3 py-2 mt-2 text-sm", onClick: () => playText(line.replace("[name]", "Lucky"), "en") },
            line
          )
        )
      ),
    scene.items &&
      scene.mechanic === "compound" &&
      createElement(
        "div",
        { className: "space-y-2" },
        scene.items.map((item, i) =>
          createElement(
            "div",
            { key: i, className: "rounded-xl bg-white p-3 flex items-center justify-between gap-2" },
            createElement("span", { className: "text-sm" }, `${item.parts.join(" + ")} = `),
            createElement("strong", null, item.combine),
            createElement("span", { className: "text-slate-500 text-sm" }, item.cn),
            createElement("button", { type: "button", className: "rounded-lg bg-sky/20 px-2 py-1 text-xs", onClick: () => playText(item.combine, "en") }, "听")
          )
        )
      ),
    scene.format &&
      scene.mechanic === "class_grade" &&
      createElement(
        "div",
        { className: "rounded-2xl bg-sky/10 p-4" },
        createElement("p", { className: "text-sm text-slate-600" }, `格式：${scene.format}，首字母大写，中间逗号。`),
        createElement("p", { className: "text-xs text-slate-500 mt-1" }, "例：" + (scene.examples || []).join("、"))
      ),
    createElement(
      "button",
      {
        className: "btn-playful bg-sunshine text-white w-full py-3",
        onClick: next,
      },
      idx + 1 >= scenes.length ? "前往 Boss 战" : "下一场景"
    ),
    createElement(
      "button",
      {
        type: "button",
        className: "btn-playful bg-slate-200 text-slate-700 px-4 py-2",
        onClick: () => {
          app.storyState.phase = PHASE_WARMUP;
          app.render();
        },
      },
      "返回热身"
    )
  );
}

function renderBoss(createElement, app, level) {
  const boss = level.boss;
  if (!boss) {
    app.storyState.phase = PHASE_ASSESSMENT;
    app.render();
    return createElement("div", null, "加载中…");
  }

  const roundIdx = app.storyState.bossRound ?? 0;
  const rounds = boss.rounds || [];
  const round = rounds[roundIdx];

  const winBoss = () => {
    if (!app.storyProgress.completed) app.storyProgress.completed = {};
    app.storyProgress.completed[level.id] = true;
    saveStoryProgress(app.storyProgress);
    app.storyState.phase = level.enhanced ? PHASE_PROJECT : PHASE_ASSESSMENT;
    if (level.enhanced) {
      app.storyState.projectIndex = 0;
    }
    app.render();
  };

  if (!round) {
    winBoss();
    return createElement("div", null, "加载中…");
  }

  const nextRound = () => {
    if (round.success || roundIdx + 1 >= rounds.length) {
      winBoss();
    } else {
      app.storyState.bossRound = roundIdx + 1;
      app.render();
    }
  };

  return createElement(
    "section",
    { className: "flex-1 space-y-6" },
    createElement("div", { className: "rounded-2xl bg-slate-800 text-white p-4" },
      createElement("p", { className: "text-amber-300 text-sm" }, `Boss：${boss.name} 😈`),
      createElement("p", { className: "text-sm text-slate-300 mt-1" }, boss.weakPoint),
    ),
    createElement("p", { className: "text-slate-500 text-sm" }, `第 ${roundIdx + 1}/${rounds.length} 回合`),
    createElement("div", { className: "rounded-xl bg-slate-100 p-4" },
      createElement("p", { className: "font-medium text-slate-700" }, round.gargoyle || round.demon),
      createElement("p", { className: "text-sm text-slate-600 mt-2" }, "你需要：" + (round.playerMust || round.playerCounter)),
      round.note && createElement("p", { className: "text-xs text-sky-600 mt-1" }, round.note),
    ),
    round.response && createElement("p", { className: "text-slate-500 text-sm" }, "Boss：" + round.response),
    createElement(
      "button",
      {
        className: "btn-playful bg-sunshine text-white w-full py-3",
        onClick: nextRound,
      },
      round.success || roundIdx + 1 >= rounds.length ? "战胜 Boss！进入自我评估" : "下一回合"
    ),
    createElement(
      "button",
      {
        type: "button",
        className: "btn-playful bg-slate-200 text-slate-700 px-4 py-2",
        onClick: () => {
          app.storyState.phase = PHASE_SCENE;
          app.storyState.sceneIndex = 0;
          app.storyState.bossRound = 0;
          app.render();
        },
      },
      "重玩本关场景"
    )
  );
}

function renderProject(createElement, app, level) {
  const projects = level.projectOutput || [];
  const idx = app.storyState.projectIndex ?? 0;
  const project = projects[idx];

  if (!project) {
    app.storyState.phase = PHASE_THINKING;
    app.storyState.thinkingIndex = 0;
    app.render();
    return createElement("div", { className: "flex-1" }, "加载中…");
  }

  const next = () => {
    if (idx + 1 >= projects.length) {
      app.storyState.phase = PHASE_THINKING;
      app.storyState.thinkingIndex = 0;
    } else {
      app.storyState.projectIndex = idx + 1;
    }
    app.render();
  };

  return createElement(
    "section",
    { className: "flex-1 space-y-6" },
    createElement("h2", { className: "text-2xl font-bold text-slate-700" }, "项目产出"),
    createElement("p", { className: "text-slate-500 text-sm" }, `项目 ${idx + 1}/${projects.length}`),
    createElement("div", { className: "rounded-2xl bg-white p-4 shadow" },
      createElement("h3", { className: "text-lg font-bold text-slate-700" }, project.title),
      project.instruction && createElement("p", { className: "mt-2 text-slate-600 text-sm" }, project.instruction),
      project.elements && createElement("ul", { className: "mt-2 list-disc list-inside text-sm text-slate-600" },
        project.elements.map((e, i) => createElement("li", { key: i }, e))
      ),
      project.steps && createElement("ol", { className: "mt-2 list-decimal list-inside text-sm text-slate-600" },
        project.steps.map((s, i) => createElement("li", { key: i }, s))
      ),
      project.members && createElement("p", { className: "mt-2 text-sm" }, "成员词：" + project.members.join(", ")),
      project.example && createElement("p", { className: "mt-2 text-xs text-slate-500 italic" }, project.example)
    ),
    navButtons(createElement, app, next, idx + 1 >= projects.length ? "进入思维训练" : "下一项目", () => { app.storyState.phase = PHASE_BOSS; app.storyState.projectIndex = 0; app.render(); }, "返回 Boss")
  );
}

function renderThinking(createElement, app, level) {
  const skills = level.thinkingSkills || [];
  const idx = app.storyState.thinkingIndex ?? 0;
  const skill = skills[idx];

  if (!skill) {
    app.storyState.phase = PHASE_CULTURE;
    app.storyState.cultureIndex = 0;
    app.render();
    return createElement("div", { className: "flex-1" }, "加载中…");
  }

  const next = () => {
    if (idx + 1 >= skills.length) {
      app.storyState.phase = PHASE_CULTURE;
      app.storyState.cultureIndex = 0;
    } else {
      app.storyState.thinkingIndex = idx + 1;
    }
    app.render();
  };

  return createElement(
    "section",
    { className: "flex-1 space-y-6" },
    createElement("h2", { className: "text-2xl font-bold text-slate-700" }, "思维训练"),
    createElement("p", { className: "text-slate-500 text-sm" }, `${idx + 1}/${skills.length}`),
    createElement("div", { className: "rounded-2xl bg-white p-4 shadow" },
      createElement("h3", { className: "text-lg font-bold text-slate-700" }, skill.title),
      skill.task && createElement("p", { className: "mt-2 text-slate-600 text-sm" }, skill.task),
      skill.categories && createElement("p", { className: "mt-2 text-sm" }, "分类：" + skill.categories.join("、")),
      skill.items && createElement("div", { className: "mt-2 flex flex-wrap gap-2" },
        skill.items.map((w) =>
          createElement("button", { key: w, type: "button", className: "rounded-lg bg-sky/10 px-3 py-1 text-sm", onClick: () => playText(w, "en") }, w)
        )
      ),
      skill.venn && createElement("div", { className: "mt-2 space-y-2 text-sm" },
        createElement("p", null, "英文名：" + (skill.venn.english || []).join("；")),
        createElement("p", null, "中文名：" + (skill.venn.chinese || []).join("；")),
        createElement("p", null, "共同：" + (skill.venn.both || []).join("；"))
      ),
      skill.riddles && createElement("div", { className: "mt-2 space-y-2" },
        skill.riddles.map((r, i) =>
          createElement("div", { key: i, className: "rounded-lg bg-amber-50 p-2 text-sm" },
            createElement("p", { className: "text-slate-700" }, r.clue),
            createElement("button", { type: "button", className: "text-sky-600 text-xs mt-1", onClick: () => playText(r.answer, "en") }, "答案：" + r.answer)
          )
        )
      )
    ),
    navButtons(createElement, app, next, idx + 1 >= skills.length ? "进入文化浸润" : "下一项", () => { app.storyState.phase = PHASE_PROJECT; app.storyState.thinkingIndex = 0; app.render(); }, "返回项目")
  );
}

function renderCulture(createElement, app, level) {
  const cultures = level.culturalContent || [];
  const idx = app.storyState.cultureIndex ?? 0;
  const culture = cultures[idx];

  if (!culture) {
    app.storyState.phase = PHASE_ASSESSMENT;
    app.render();
    return createElement("div", { className: "flex-1" }, "加载中…");
  }

  const next = () => {
    if (idx + 1 >= cultures.length) {
      app.storyState.phase = PHASE_ASSESSMENT;
    } else {
      app.storyState.cultureIndex = idx + 1;
    }
    app.render();
  };

  return createElement(
    "section",
    { className: "flex-1 space-y-6" },
    createElement("h2", { className: "text-2xl font-bold text-slate-700" }, "文化浸润"),
    createElement("p", { className: "text-slate-500 text-sm" }, `${idx + 1}/${cultures.length}`),
    culture && createElement("div", { className: "rounded-2xl bg-white p-4 shadow" },
      createElement("h3", { className: "text-lg font-bold text-slate-700" }, culture.title),
      culture.english && createElement("div", { className: "mt-2 text-sm" },
        createElement("p", { className: "font-medium text-sky-700" }, "西方"),
        typeof culture.english === "object" && Object.entries(culture.english).map(([k, v]) =>
          createElement("p", { key: k, className: "text-slate-600 pl-2" }, k + "：" + (typeof v === "object" && v !== null ? Object.values(v).join("；") : String(v)))
        )
      ),
      culture.chinese && createElement("div", { className: "mt-2 text-sm" },
        createElement("p", { className: "font-medium text-meadow-700" }, "中文"),
        typeof culture.chinese === "object" && Object.entries(culture.chinese).map(([k, v]) =>
          createElement("p", { key: k, className: "text-slate-600 pl-2" }, k + "：" + (typeof v === "object" && v !== null ? Object.values(v).join("；") : String(v)))
        )
      ),
      culture.comparison && createElement("p", { className: "mt-2 text-slate-600 text-sm" }, culture.comparison)
    ),
    navButtons(createElement, app, next, idx + 1 >= cultures.length ? "进入评估" : "下一模块", () => { app.storyState.phase = PHASE_THINKING; app.storyState.cultureIndex = 0; app.render(); }, "返回思维")
  );
}

function renderAssessment(createElement, app, level) {
  const assessment = level.assessment || {};
  const formative = assessment.formative || [];
  const summative = assessment.summative || [];
  const selfQuestions = level.selfCheckQuestions || assessment.selfAssessment || [];
  const progress = app.storyProgress || loadStoryProgress();
  const ratings = app.storyState.assessmentRatings || {};
  if (!app.storyState.assessmentRatings) app.storyState.assessmentRatings = {};

  const setRating = (qIndex, star) => {
    app.storyState.assessmentRatings[qIndex] = star;
    app.render();
  };

  const finish = () => {
    progress.assessments = progress.assessments || {};
    progress.assessments[level.id] = { ...ratings, at: new Date().toISOString() };
    saveStoryProgress(progress);
    app.storyState.phase = PHASE_LIST;
    app.storyState.levelId = null;
    app.storyState.assessmentRatings = {};
    app.render();
  };

  return createElement(
    "section",
    { className: "flex-1 space-y-6" },
    createElement("h2", { className: "text-2xl font-bold text-slate-700" }, "评估体系"),
    level.enhanced && formative.length > 0 && createElement("div", { className: "rounded-2xl bg-sky/10 p-4" },
      createElement("h3", { className: "text-sm font-bold text-slate-700 mb-2" }, "形成性评估（5 个检查点）"),
      createElement("ul", { className: "list-disc list-inside text-sm text-slate-600 space-y-1" },
        formative.map((f, i) => createElement("li", { key: i }, f.checkpoint + " — " + f.skill))
      )
    ),
    level.enhanced && summative.length > 0 && createElement("div", { className: "rounded-2xl bg-amber-50 p-4" },
      createElement("h3", { className: "text-sm font-bold text-slate-700 mb-2" }, "总结性评估（5 项）"),
      createElement("ul", { className: "list-disc list-inside text-sm text-slate-600 space-y-1" },
        summative.map((s, i) => createElement("li", { key: i }, (s.type ? s.type + "：" : "") + (s.task || "")))
      )
    ),
    createElement("h3", { className: "text-lg font-bold text-slate-700" }, "自我评估（1～5 星）"),
    createElement(
      "div",
      { className: "space-y-4" },
      selfQuestions.map((q, i) =>
        createElement(
          "div",
          { key: i, className: "rounded-2xl bg-white p-4 shadow" },
          createElement("p", { className: "text-sm font-medium text-slate-700" }, typeof q === "string" ? q : q),
          createElement(
            "div",
            { className: "flex gap-2 mt-2" },
            [1, 2, 3, 4, 5].map((star) =>
              createElement(
                "button",
                {
                  key: star,
                  type: "button",
                  className: `text-2xl rounded-lg p-1 ${ratings[i] === star ? "opacity-100 scale-110" : "opacity-50"}`,
                  onClick: () => setRating(i, star),
                },
                star <= (ratings[i] || 0) ? "⭐" : "☆"
              )
            )
          )
        )
      )
    ),
    createElement(
      "button",
      {
        className: "btn-playful bg-meadow text-white w-full py-3",
        onClick: finish,
      },
      "完成评估，返回关卡列表"
    )
  );
}
