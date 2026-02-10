/**
 * 教科书文本解析：目录、单元、单词表、句型、语法
 * 接收从 PDF 提取的全文，不依赖 PDF 库
 */

const PUBLISHER_KEYWORDS = {
  pep: [/PEP|人教版|人民教育出版社/i],
  fltrp: [/外研社|FLTRP|外语教学与研究/i],
  oxford: [/牛津|Oxford/i],
};

export function detectPublisher(text) {
  if (!text || typeof text !== "string") return null;
  for (const [key, patterns] of Object.entries(PUBLISHER_KEYWORDS)) {
    if (patterns.some((p) => p.test(text))) return key;
  }
  return null;
}

export function detectGrade(text) {
  if (!text) return 3;
  const m = text.match(/三年级|四年级|五年级|六年级|一年级|二年级|Grade\s*[1-6]|(\d)\s*年级/);
  if (m) {
    const map = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6 };
    const num = map[m[0][0]] || parseInt(m[1], 10);
    if (num >= 1 && num <= 6) return num;
  }
  const numMatch = text.match(/([1-6])\s*年级|Grade\s*([1-6])/);
  if (numMatch) return parseInt(numMatch[1] || numMatch[2], 10);
  return 3;
}

export function extractBookTitle(text) {
  if (!text) return "未命名课本";
  const firstLines = text.slice(0, 800).split(/\n/).filter((l) => l.trim().length > 2);
  for (const line of firstLines) {
    const t = line.trim();
    if (t.length >= 4 && t.length < 80 && /[\u4e00-\u9fa5]|English|PEP|Unit/.test(t)) return t;
  }
  return "未命名课本";
}

/** 识别目录结构：Unit N / 单元 N / Contents；同号只保留首次出现，避免 OCR 重复造成「Unit 1 Unit 1」 */
export function findTableOfContents(fullText, maxLines = 500) {
  const lines = fullText.split(/\n/);
  const toc = [];
  const seen = new Set();
  const unitRe = /(?:Unit|单元|Uint|Un1t)\s*(\d+)[\s\.\-:：)]*(.*)/i;
  for (let i = 0; i < Math.min(lines.length, maxLines); i++) {
    const line = lines[i];
    const unitMatch = line.match(unitRe);
    if (unitMatch) {
      const num = parseInt(unitMatch[1], 10);
      if (seen.has(num)) continue;
      seen.add(num);
      let title = (unitMatch[2] || "").trim().replace(/^Unit\s*\d+\s*/i, "").trim();
      if (!title || /^\d+$/.test(title)) title = `Unit ${num}`;
      if (title.length > 50) title = title.slice(0, 47).replace(/\s+[^\s]*$/, "") + "…";
      toc.push({ number: num, title, lineIndex: i });
    }
  }
  return toc.sort((a, b) => a.number - b.number);
}

/** 按单元分割全文（按行索引粗分） */
export function splitByUnits(fullText, toc) {
  const lines = fullText.split(/\n/);
  const units = [];
  for (let i = 0; i < toc.length; i++) {
    const start = toc[i].lineIndex;
    const end = i + 1 < toc.length ? toc[i + 1].lineIndex : lines.length;
    const block = lines.slice(start, end).join("\n");
    units.push({
      number: toc[i].number,
      title: toc[i].title,
      pageRange: [start, end],
      text: block,
    });
  }
  if (units.length === 0 && fullText.trim()) {
    units.push({ number: 1, title: "Unit 1", pageRange: [0, lines.length], text: fullText });
  }
  return units;
}

/** OCR 结果简单清理，减少乱码对解析的影响 */
export function cleanupOcrText(text) {
  if (!text || typeof text !== "string") return text;
  return text
    .replace(/\r\n/g, "\n")
    .replace(/\s+/g, " ")
    .replace(/\s*\n\s*/g, "\n")
    .replace(/／/g, "/")
    .replace(/［/g, "[")
    .replace(/］/g, "]")
    .trim();
}

/** 单词表提取 - 多版本正则 */
const WORD_PATTERNS = {
  pep: /(\b[a-zA-Z]+\b)\s*[\/\s]+\s*([^\/\n\u4e00-\u9fa5]{2,30})\s*[\/\s]+\s*([\u4e00-\u9fa5]+)/g,
  fltrp: /(\b[a-zA-Z]+\b)\s+\[([^\]]+)\]\s*(?:n\.|v\.|adj\.|adv\.)?\s*([\u4e00-\u9fa5]+)/g,
  generic: /(\b[a-zA-Z]{2,}\b)[\s\/\[]+([^\/\]\n]{2,40})[\/\]]?\s*([\u4e00-\u9fa5]+)/g,
};

/** 无音标兜底：英文词 + 中文（OCR 常缺音标或乱码） */
const WORD_FALLBACK = /(\b[a-zA-Z]{2,}\b)\s+([\u4e00-\u9fa5]+(?:\s*[—\-]\s*[\u4e00-\u9fa5]*)?)/g;

export function normalizePhonetic(s) {
  if (!s || typeof s !== "string") return "";
  let t = s.trim();
  t = t.replace(/^10\//, "/").replace(/\/1$/, "/");
  if (/^\/.*\/$/.test(t)) return t;
  if (/^\[.*\]$/.test(t)) return "/" + t.slice(1, -1) + "/";
  return "/" + t + "/";
}

export function extractWordList(unitText, publisher = "generic", unitNumber = 1) {
  const raw = (unitText || "").replace(/\s+/g, " ");
  const pattern = WORD_PATTERNS[publisher] || WORD_PATTERNS.generic;
  const matches = [...raw.matchAll(pattern)];
  const seen = new Set();
  const list = [];
  for (const m of matches) {
    const en = (m[1] || "").trim().toLowerCase();
    const phonetic = normalizePhonetic((m[2] || "").trim());
    let cn = (m[3] || "").trim();
    if (cn === "号" || cn === "一") cn = "—";
    if (!en || en.length < 2 || !cn || cn.length < 1 || seen.has(en)) continue;
    seen.add(en);
    list.push({ en, phonetic, cn, unit: unitNumber });
  }
  if (list.length >= 3) return list;
  const fallback = [...raw.matchAll(WORD_FALLBACK)];
  for (const m of fallback) {
    const en = (m[1] || "").trim().toLowerCase();
    let cn = (m[2] || "").trim();
    if (cn === "号" || cn === "一") cn = "—";
    if (!en || en.length < 2 || seen.has(en)) continue;
    seen.add(en);
    list.push({ en, phonetic: "", cn, unit: unitNumber });
  }
  return list;
}

/** 智能修正：检测异常并标记 */
export function validateWordItem(word) {
  const issues = [];
  if (!/^[a-zA-Z\s\-']+$/.test(word.en)) issues.push("英文含非字母");
  if (word.cn && /[a-zA-Z]{3,}/.test(word.cn)) issues.push("中文含英文");
  if (word.phonetic && !/^\/.*\/$/.test(word.phonetic) && word.phonetic.length > 2) issues.push("音标格式异常");
  if (word.en && word.en.length > 20) issues.push("单词过长");
  return { ...word, issues: issues.length ? issues : null };
}

/** 只提取重要句型：课本常见问句/答句，控制长度，避免整段扎堆 */
const KEY_SENTENCE_PATTERNS = [
  /(?:Key\s+patterns?|重点句型)[：:\s]*([^.!?\n]{10,75}[.!?])/gi,
  /(What(?:\s+day|\s+do|\s+classes|\s's\s+your)[^.!?]*[.!?])/gi,
  /(Do\s+you\s+(?:like|want|often)[^.!?]*[.!?])/gi,
  /(I\s+(?:want\s+to|often|am)[^.!?]*[.!?])/gi,
  /(My\s+favorite\s+[^.!?]*[.!?])/gi,
  /(It'?s\s+[^.!?]*[.!?])/gi,
  /(Who\s+wants?\s+[^.!?]*[.!?])/gi,
  /(There\s+are\s+[^.!?]*[.!?])/gi,
  /(Let'?s\s+[\w\s]+!)/gi,
  /(?:Hello|Hi|Good\s+morning)[^.!?]*[.!?]/gi,
  /(?:How\s+are\s+you[^.!?]*[.!?])/gi,
  /(?:We\s+(?:have|can)[^.!?]*[.!?])/gi,
  /(?:Our\s+[^.!?]*[.!?])/gi,
];

function isReasonableKeySentence(s) {
  const t = s.trim();
  if (t.length < 8 || t.length > 85) return false;
  if (/^\d+\s*$/.test(t) || /^[①②③④⑤⑥⑦⑧⑨⑩]+$/.test(t)) return false;
  if (!/[a-zA-Z]{2,}/.test(t)) return false;
  return true;
}

export function extractSentences(unitText) {
  const results = new Set();
  const raw = (unitText || "").replace(/\s+/g, " ");
  for (const p of KEY_SENTENCE_PATTERNS) {
    try {
      const matches = [...raw.matchAll(p)];
      matches.forEach((m) => {
        const s = (m[1] || m[0] || "").trim();
        if (isReasonableKeySentence(s)) results.add(s);
      });
    } catch (_) {}
  }
  return [...results].slice(0, 12);
}

/** 简单语法识别 */
export function detectGrammar(unitText, wordList = []) {
  const hints = [];
  const text = (unitText || "").toLowerCase();
  const words = (wordList || []).map((w) => (w.en || "").toLowerCase());
  if (/am\s+is\s+are|be\s*动词/.test(text) || words.some((w) => ["i", "you", "he", "she"].includes(w))) {
    hints.push({ type: "be动词", title: "am/is/are的用法" });
  }
  if (/\w+ing\b|现在进行/.test(text)) hints.push({ type: "时态", title: "现在进行时" });
  if (/have\s+has|have\s+got/.test(text)) hints.push({ type: "动词", title: "have/has 的用法" });
  if (/can\s+\w+|情态/.test(text)) hints.push({ type: "情态", title: "can 的用法" });
  if (/what|where|who|how\s+many/.test(text)) hints.push({ type: "疑问句", title: "特殊疑问句" });
  return hints.length ? hints[0] : null;
}

/**
 * 按剧情主题分类单元（与三年级 U1–U4 对应）：打招呼、问候与礼仪、数字与数量、年龄与电话、其他
 * 用于导入课本按剧情划分展示，避免笼统一堆
 */
const THEME_KEYWORDS = {
  hello: {
    en: ["hello", "hi", "name", "i'm", "i am", "introduce", "meet", "class", "grade", "school"],
    cn: ["自我介绍", "打招呼", "你好", "见面"],
    label: "打招呼与自我介绍",
  },
  greetings: {
    en: [
      "good morning", "good afternoon", "good evening", "good night", "how are you", "fine", "thank",
      "feel", "tired", "sad", "happy", "angry", "hungry", "cold", "bored", "lonely", "excited", "winner",
      "sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "week", "days",
      "all right", "better", "wonderful", "cheerful",
    ],
    cn: ["问候", "礼仪", "星期", "早晨", "下午", "晚上", "心情", "感觉"],
    label: "问候与礼仪",
  },
  numbers: {
    en: [
      "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
      "eleven", "twelve", "thirteen", "fourteen", "fifteen", "twenty", "thirty", "forty", "fifty", "hundred",
      "how many", "how much", "math", "count", "plus", "minus", "number",
    ],
    cn: ["数字", "数量", "数学", "多少", "加减"],
    label: "数字与数量",
  },
  age_phone: {
    en: ["age", "old", "year", "years old", "phone", "telephone", "zero", "but", "call", "number"],
    cn: ["年龄", "电话", "号码", "岁", "但是", "转折"],
    label: "年龄与电话",
  },
};

const THEME_ORDER = ["hello", "greetings", "numbers", "age_phone", "other"];

function scoreTheme(themeKey, unit) {
  const cfg = THEME_KEYWORDS[themeKey];
  if (!cfg) return 0;
  const title = ((unit.title || "") + " ").toLowerCase();
  const text = ((unit.text || "") + " ").toLowerCase();
  const words = (unit.words || []).map((w) => (w.en || "").toLowerCase()).join(" ");
  const sentences = (unit.sentences || []).join(" ").toLowerCase();
  const grammarTitle = (unit.grammar?.title || "").toLowerCase();
  const block = [title, text, words, sentences, grammarTitle].join(" ");
  let score = 0;
  for (const w of cfg.en) {
    if (block.includes(w)) score += 1;
  }
  for (const c of cfg.cn) {
    if (block.includes(c)) score += 2;
  }
  return score;
}

export function classifyUnitTheme(unit) {
  if (!unit) return { theme: "other", themeLabel: "其他" };
  let best = { theme: "other", themeLabel: "其他", score: 0 };
  for (const key of THEME_ORDER) {
    if (key === "other") continue;
    const score = scoreTheme(key, unit);
    if (score > best.score) {
      best = { theme: key, themeLabel: THEME_KEYWORDS[key].label, score };
    }
  }
  return { theme: best.theme, themeLabel: best.themeLabel };
}

export function getThemeOrder() {
  return THEME_ORDER;
}

export function getThemeLabel(theme) {
  if (theme === "other") return "其他";
  return THEME_KEYWORDS[theme]?.label || "其他";
}

/** 解析整本书结构（纯文本输入） */
export function parseTextbookFromText(fullText, options = {}) {
  const publisher = options.publisher || detectPublisher(fullText) || "generic";
  const grade = options.grade ?? detectGrade(fullText);
  const title = options.title || extractBookTitle(fullText);
  const toc = findTableOfContents(fullText);
  const rawUnits = splitByUnits(fullText, toc);
  const units = rawUnits.map((u) => {
    const wordList = extractWordList(u.text, publisher, u.number).map(validateWordItem);
    const sentences = extractSentences(u.text);
    const grammar = detectGrammar(u.text, wordList);
    const unitData = {
      number: u.number,
      title: u.title,
      pageRange: u.pageRange,
      text: u.text,
      words: wordList,
      sentences,
      grammar: grammar || null,
    };
    const { theme, themeLabel } = classifyUnitTheme(unitData);
    unitData.theme = theme;
    unitData.themeLabel = themeLabel;
    delete unitData.text;
    return unitData;
  });
  const totalWords = units.reduce((sum, u) => sum + (u.words?.length || 0), 0);
  return {
    title,
    publisher,
    grade,
    semester: options.semester || "上册",
    units,
    totalWords,
    progress: {
      currentUnit: 1,
      masteredWords: [],
      unitScores: {},
    },
  };
}
