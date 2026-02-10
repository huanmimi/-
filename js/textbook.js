/**
 * 教科书导入、书架、阅读学习
 * 依赖：BookStorage, pdfParser, pdfExtract；createElement, playText 等由 app 传入
 */
import { BookStorage } from "./utils/textbookDB.js";
import {
  parseTextbookFromText,
  detectPublisher,
  validateWordItem,
  cleanupOcrText,
  classifyUnitTheme,
  getThemeOrder,
  getThemeLabel,
} from "./utils/pdfParser.js";
import {
  extractTextFromPdf,
  detectScannedPdf,
  getPdfDocument,
  renderPdfPageToCanvas,
} from "./utils/pdfExtract.js";
import { extractTextFromDocx, isDocxFile } from "./utils/docxExtract.js";
import { playText } from "./speech.js";

/** 动态加载 Tesseract.js（仅在使用 OCR 时加载，体积较大） */
function loadTesseract() {
  if (window.Tesseract) return Promise.resolve(window.Tesseract);
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";
    s.onload = () => resolve(window.Tesseract);
    s.onerror = () => reject(new Error("Tesseract.js 加载失败"));
    document.head.appendChild(s);
  });
}

const MAX_FILE_SIZE = 100 * 1024 * 1024; // 100MB

/** 演示用课本（Unit 1-2），用于无 PDF 时验证导入流程 */
function getDemoBook() {
  return {
    title: "人教版PEP三年级上册（演示）",
    publisher: "pep",
    grade: 3,
    semester: "上册",
    units: [
      {
        number: 1,
        title: "Hello!",
        pageRange: [0, 10],
        words: [
          { en: "ruler", phonetic: "/ˈruːlə/", cn: "尺子", issues: null },
          { en: "pencil", phonetic: "/ˈpensl/", cn: "铅笔", issues: null },
          { en: "eraser", phonetic: "/ɪˈreɪzə/", cn: "橡皮", issues: null },
          { en: "crayon", phonetic: "/ˈkreɪən/", cn: "蜡笔", issues: null },
        ],
        sentences: ["Hello, I'm Wu Yifan.", "I have a ruler."],
        grammar: { type: "greeting", title: "问候语" },
      },
      {
        number: 2,
        title: "Colours",
        pageRange: [10, 20],
        words: [
          { en: "red", phonetic: "/red/", cn: "红色", issues: null },
          { en: "yellow", phonetic: "/ˈjeləʊ/", cn: "黄色", issues: null },
          { en: "green", phonetic: "/ɡriːn/", cn: "绿色", issues: null },
          { en: "blue", phonetic: "/bluː/", cn: "蓝色", issues: null },
        ],
        sentences: ["Good morning!", "This is green."],
        grammar: { type: "colour", title: "颜色词" },
      },
    ],
    totalWords: 8,
    progress: { currentUnit: 1, masteredWords: [], unitScores: {} },
  };
}

export function getDefaultImportState() {
  return {
    step: 1,
    file: null,
    fileName: "",
    parsed: null,
    publisher: null,
    error: null,
    progress: { percent: 0, message: "" },
    editingWordIndex: null,
    editingUnitIndex: 1,
    ocrRunning: false,
  };
}

/** Step 1: 上传 PDF */
export function renderImportStep1(createElement, app) {
  const is = app.importState || getDefaultImportState();
  const dragOver = app.importDragOver === true;

  const handleFile = (file) => {
    app.importState.error = null;
    const isPdf = file && (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf"));
    const isWord = isDocxFile(file);
    if (!file || (!isPdf && !isWord)) {
      app.importState.error = "请上传 PDF 或 Word（.docx）格式的文件";
      app.render();
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      app.importState.error = "文件过大（最大 100MB），请压缩或拆分后再试";
      app.render();
      return;
    }
    app.importState.file = file;
    app.importState.fileName = file.name;
    app.importState.step = 1;
    app.render();
  };

  const onDrop = (e) => {
    e.preventDefault();
    app.importDragOver = false;
    const f = e.dataTransfer?.files?.[0];
    if (f) handleFile(f);
    app.render();
  };
  const onDragOver = (e) => {
    e.preventDefault();
    app.importDragOver = true;
    app.render();
  };
  const onDragLeave = () => {
    app.importDragOver = false;
    app.render();
  };
  const onInput = (e) => {
    const f = e.target?.files?.[0];
    if (f) handleFile(f);
    e.target.value = "";
  };

  return createElement(
    "div",
    { className: "import-step space-y-6" },
    createElement(
      "div",
      {
        className: `upload-area rounded-3xl border-2 border-dashed p-8 text-center transition ${dragOver ? "border-sky bg-sky/10 scale-[1.02]" : "border-slate-300 bg-white/80"}`,
        onDrop,
        onDragOver,
        onDragLeave,
      },
      createElement("div", { className: "text-5xl mb-4" }, "📖"),
      createElement("p", { className: "text-lg font-bold text-slate-700" }, "拖拽课本 PDF 到此处，或点击选择文件"),
      createElement("p", { className: "text-sm text-slate-500 mt-2" }, "推荐 Word（.docx）无乱码；PDF 需文字版。单个文件 &lt; 100MB"),
      createElement("input", {
        type: "file",
        accept: "application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,.pdf,.docx",
        id: "import-pdf-input",
        className: "hidden",
        onChange: onInput,
      }),
      createElement(
        "button",
        {
          type: "button",
          className: "btn-playful bg-sunshine text-white mt-4 px-6 py-3",
          onClick: () => document.getElementById("import-pdf-input")?.click(),
        },
        "选择 PDF 文件"
      )
    ),
    is.fileName &&
      createElement(
        "div",
        { className: "rounded-2xl bg-meadow/20 p-4 flex items-center justify-between" },
        createElement("span", { className: "font-semibold text-slate-700" }, `已选：${is.fileName}`),
        createElement(
          "button",
          {
            type: "button",
            className: "text-sm text-sunshine font-semibold",
            onClick: () => {
              app.importState.file = null;
              app.importState.fileName = "";
              app.render();
            },
          },
          "取消"
        )
      ),
    is.error && createElement("p", { className: "text-red-600 text-sm" }, is.error),
    createElement("div", { className: "text-sm text-slate-500" }, "无 PDF 时可使用演示数据体验流程："),
    createElement(
      "button",
      {
        type: "button",
        className: "btn-playful bg-slate-200 text-slate-700 px-4 py-2 text-sm",
        onClick: () => {
          app.importState.parsed = getDemoBook();
          app.importState.publisher = "pep";
          app.importState.step = 2;
          app.importState.error = null;
          app.render();
        },
      },
      "使用演示数据（Unit 1-2 示例）"
    ),
    is.file &&
      createElement(
        "button",
        {
          className: "btn-playful bg-sky text-white w-full py-3",
          onClick: async () => {
            app.importState.error = null;
            const file = app.importState.file;
            const useWord = isDocxFile(file);
            app.importState.progress = { percent: 0, message: useWord ? "正在读取 Word…" : "正在读取 PDF…" };
            app.render();
            try {
              let fullText;
              if (useWord) {
                fullText = await extractTextFromDocx(file);
                fullText = cleanupOcrText(fullText);
                const publisher = detectPublisher(fullText);
                app.importState.parsed = parseTextbookFromText(fullText, { publisher: publisher || undefined });
                app.importState.publisher = publisher || "generic";
                app.importState.step = 2;
                app.importState.progress = { percent: 100, message: "解析完成" };
                app.render();
                return;
              }
              const scanned = await detectScannedPdf(app.importState.file);
              if (scanned) {
                app.importState.error =
                  "检测到扫描版（无文字层）。可点击下方「程序内 OCR 识别并导入」由本程序直接识别文字后导入，或使用福昕/Adobe/在线工具转为可选中 PDF 后再导入。";
                app.importState.progress = { percent: 0, message: "" };
                app.render();
                return;
              }
              fullText = await extractTextFromPdf(app.importState.file, (p) => {
                app.importState.progress = { percent: p.percent, message: `正在解析第 ${p.page}/${p.total} 页…` };
                app.render();
              });
              const publisher = detectPublisher(fullText);
              app.importState.parsed = parseTextbookFromText(fullText, { publisher: publisher || undefined });
              app.importState.publisher = publisher || "generic";
              app.importState.step = 2;
              app.importState.progress = { percent: 100, message: "解析完成" };
            } catch (err) {
              app.importState.error = err?.message || "解析失败，请检查文件是否为文字版 PDF";
              app.importState.progress = { percent: 0, message: "" };
            }
            app.render();
          },
        },
        "开始解析课本"
      ),
    is.file &&
      is.error &&
      is.error.includes("扫描版") &&
      createElement(
        "div",
        { className: "space-y-2" },
        createElement("p", { className: "text-sm text-slate-600" }, "程序内 OCR（识别后直接导入）："),
        createElement(
          "div",
          { className: "flex gap-2 flex-wrap" },
          createElement(
            "button",
            {
              type: "button",
              className: "btn-playful bg-meadow text-white flex-1 min-w-[140px] py-3 border-2 border-sky/50",
              onClick: (e) => {
                e.stopPropagation();
                e.preventDefault();
                if (!app || !app.render) return;
                if (!app.importState) app.importState = getDefaultImportState();
                app.importState.error = null;
                app.importState.ocrRunning = true;
                app.importState.progress = { percent: 0, message: "正在加载 OCR 引擎…" };
                requestAnimationFrame(() => {
                  app.render();
                  setTimeout(() => runOcrAndImport(app, { maxPages: 25 }), 80);
                });
              },
            },
            "OCR 快速（前 25 页）"
          ),
          createElement(
            "button",
            {
              type: "button",
              className: "btn-playful bg-sky text-white flex-1 min-w-[140px] py-3",
              onClick: (e) => {
                e.stopPropagation();
                e.preventDefault();
                if (!app || !app.render) return;
                if (!app.importState) app.importState = getDefaultImportState();
                app.importState.error = null;
                app.importState.ocrRunning = true;
                app.importState.progress = { percent: 0, message: "正在加载 OCR 引擎…" };
                requestAnimationFrame(() => {
                  app.render();
                  setTimeout(() => runOcrAndImport(app, { maxPages: null }), 80);
                });
              },
            },
            "OCR 全部"
          )
        )
      )
  );
}

/** 执行 OCR 并导入（低分辨率 + 兼容 recognize API） */
async function runOcrAndImport(app, options = {}) {
  const { maxPages = 25 } = options;
  if (!app?.importState) return;
  try {
    const Tesseract = await loadTesseract();
    app.importState.progress = { percent: 0, message: "正在读取 PDF…" };
    app.render();
    const pdf = await getPdfDocument(app.importState.file);
    const numPages = pdf.numPages;
    const limit = maxPages == null ? numPages : Math.min(maxPages, numPages);
    const pageTexts = [];
    for (let i = 1; i <= limit; i++) {
      app.importState.progress = {
        percent: Math.round((i / limit) * 90),
        message: `OCR 第 ${i}/${limit} 页…`,
      };
      app.render();
      const canvas = await renderPdfPageToCanvas(pdf, i, 1.2);
      const result = await Tesseract.recognize(canvas, "eng+chi_sim", {
        logger: (m) => {
          if (m.status === "recognizing text" && m.progress != null)
            app.importState.progress.message = `OCR 第 ${i}/${limit} 页 ${Math.round(m.progress * 100)}%`;
        },
      });
      pageTexts.push(result.data?.text || "");
      await new Promise((r) => setTimeout(r, 0));
    }
    let fullText = pageTexts.join("\n\n");
    fullText = cleanupOcrText(fullText);
    app.importState.progress = { percent: 100, message: "正在解析课本结构…" };
    app.render();
    const publisher = detectPublisher(fullText);
    app.importState.parsed = parseTextbookFromText(fullText, { publisher: publisher || undefined });
    app.importState.publisher = publisher || "generic";
    app.importState.step = 2;
    app.importState.progress = { percent: 100, message: "OCR 识别完成" };
  } catch (err) {
    if (app?.importState) {
      app.importState.error = (err?.message || "OCR 识别失败") + "。可尝试用外部工具转为可选中 PDF 后再导入。";
      app.importState.progress = { percent: 0, message: "" };
    }
  }
  if (app?.importState) app.importState.ocrRunning = false;
  if (app?.render) app.render();
}

/** Step 2: 目录结构确认 */
export function renderImportStep2(createElement, app) {
  const is = app.importState;
  const book = is.parsed;
  if (!book) return createElement("p", null, "无数据");

  const zeroWordUnits = (book.units || []).filter((u) => !(u.words?.length > 0));
  return createElement(
    "div",
    { className: "import-step space-y-6" },
    createElement("h3", { className: "text-xl font-bold text-slate-700" }, "确认目录结构"),
    createElement("p", { className: "text-slate-600" }, `书名：${book.title} · 年级：${book.grade} · 共 ${book.units?.length || 0} 个单元`),
    zeroWordUnits.length > 0 &&
      createElement(
        "p",
        { className: "text-sm text-amber-600" },
        `有 ${zeroWordUnits.length} 个单元未识别到单词，将在下一步用兜底规则补抓或可跳过。OCR 结果请在校对步骤逐项检查。`
      ),
    createElement(
      "ul",
      { className: "space-y-2 rounded-2xl bg-white/80 p-4 max-h-64 overflow-y-auto" },
      (book.units || []).map((u) => {
        const count = u.words?.length || 0;
        return createElement(
          "li",
          { className: "flex justify-between text-sm" },
          createElement("span", null, `Unit ${u.number} ${u.title}`),
          createElement("span", { className: count === 0 ? "text-amber-600" : "text-slate-500" }, count === 0 ? "0 词（未识别）" : `${count} 词`)
        );
      })
    ),
    createElement(
      "div",
      { className: "flex gap-3" },
      createElement(
        "button",
        {
          className: "btn-playful bg-slate-200 text-slate-700 px-4 py-2",
          onClick: () => {
            app.importState.step = 1;
            app.render();
          },
        },
        "上一步"
      ),
      createElement(
        "button",
        {
          className: "btn-playful bg-sky text-white px-6 py-2",
          onClick: () => {
            app.importState.step = 3;
            app.render();
          },
        },
        "下一步：校对单词表"
      )
    )
  );
}

/** Step 3: 单词表校对（智能修正高亮） */
export function renderImportStep3(createElement, app) {
  const is = app.importState;
  const book = is.parsed;
  if (!book) return createElement("p", null, "无数据");
  const units = book.units || [];
  const currentUnitIndex = Math.max(0, Math.min((is.editingUnitIndex ?? 1) - 1, units.length - 1));
  const unit = units[currentUnitIndex] || units[0];
  const words = unit?.words || [];

  return createElement(
    "div",
    { className: "import-step space-y-4" },
    createElement("h3", { className: "text-xl font-bold text-slate-700" }, "单词表校对"),
    createElement(
      "p",
      { className: "text-sm text-slate-600" },
      "橙色高亮表示可能需检查（如英文含非字母、音标格式异常等）。若为 OCR 导入，英文/音标/中文可能有误，请逐项检查、删除错误行。"
    ),
    units.length > 1 &&
      createElement(
        "div",
        { className: "flex gap-2 flex-wrap" },
        units.map((u, idx) =>
          createElement(
            "button",
            {
              key: u.number,
              className: `rounded-xl px-4 py-2 text-sm font-semibold ${idx === currentUnitIndex ? "bg-sunshine text-white" : "bg-white/80"}`,
              onClick: () => {
                app.importState.editingUnitIndex = idx + 1;
                app.render();
              },
            },
            `Unit ${u.number}`
          )
        )
      ),
    createElement(
      "div",
      { className: "rounded-2xl border border-slate-200 overflow-hidden bg-white" },
      createElement(
        "table",
        { className: "w-full text-sm" },
        createElement("thead", null, [
          createElement("tr", { className: "bg-slate-100" }, [
            createElement("th", { className: "p-2 text-left" }, "英文"),
            createElement("th", { className: "p-2 text-left" }, "音标"),
            createElement("th", { className: "p-2 text-left" }, "中文"),
            createElement("th", { className: "p-2 text-left" }, "提示"),
          ]),
        ]),
        createElement(
          "tbody",
          null,
          words.map((w, idx) => {
            const hasIssue = w.issues && w.issues.length > 0;
            return createElement(
              "tr",
              {
                key: idx,
                className: hasIssue ? "bg-amber-50" : "",
              },
              createElement("td", { className: "p-2 font-medium" }, w.en),
              createElement("td", { className: "p-2 text-slate-600" }, w.phonetic || "—"),
              createElement("td", { className: "p-2" }, w.cn),
              createElement("td", { className: "p-2 text-amber-600 text-xs" }, hasIssue ? (w.issues || []).join("；") : "—")
            );
          })
        )
      )
    ),
    createElement(
      "div",
      { className: "flex flex-wrap gap-3" },
      createElement(
        "button",
        {
          className: "btn-playful bg-slate-200 text-slate-700 px-4 py-2",
          onClick: () => {
            app.importState.step = 2;
            app.render();
          },
        },
        "上一步"
      ),
      words.length > 0 &&
        createElement(
          "button",
          {
            type: "button",
            className: "btn-playful bg-amber-500 text-white px-4 py-2",
            onClick: () => app.runAiWordCorrection?.(),
          },
          "AI 智能矫正"
        ),
      createElement(
        "button",
        {
          className: "btn-playful bg-sky text-white px-6 py-2",
          onClick: () => {
            app.importState.step = 4;
            app.render();
          },
        },
        "完成导入"
      )
    )
  );
}

/** Step 4: 完成 + 学习大纲 */
function buildLearningOutline(units) {
  const days = (units || []).map((u, i) => ({
    day: i + 1,
    unit: u.number,
    title: u.title,
    wordCount: u.words?.length || 0,
  }));
  return days;
}

export function renderImportStep4(createElement, app) {
  const is = app.importState;
  const book = is.parsed;
  if (!book) return createElement("p", null, "无数据");

  const outline = buildLearningOutline(book.units);

  return createElement(
    "div",
    { className: "import-step space-y-6" },
    createElement("div", { className: "text-center py-4" }, [
      createElement("div", { className: "text-5xl mb-2" }, "🎉"),
      createElement("h3", { className: "text-xl font-bold text-sunshine" }, "导入成功！"),
      createElement("p", { className: "text-slate-600 mt-1" }, `《${book.title}》已加入书架，建议每天学 1 个单元。`),
    ]),
    createElement("h4", { className: "font-bold text-slate-700" }, "学习大纲（按单元排期）"),
    createElement(
      "ul",
      { className: "space-y-2 rounded-2xl bg-white/80 p-4" },
      outline.slice(0, 14).map((d) =>
        createElement(
          "li",
          { key: d.day, className: "flex justify-between text-sm" },
          createElement("span", null, `第 ${d.day} 天`),
          createElement("span", null, `Unit ${d.unit} ${d.title}（${d.wordCount} 词）`)
        )
      )
    ),
    outline.length > 14 && createElement("p", { className: "text-slate-500 text-sm" }, `… 共 ${outline.length} 天`),
    createElement(
      "button",
      {
        className: "btn-playful bg-sunshine text-white w-full py-3",
        onClick: async () => {
          try {
            const { checkQuota } = BookStorage;
            const quota = await BookStorage.checkQuota();
            if (!quota.ok) {
              app.importState.error = "存储空间不足，请删除旧书后再试";
              app.render();
              return;
            }
            const coverPage = null;
            const bookData = {
              ...book,
              coverPage,
              totalWords: book.units?.reduce((s, u) => s + (u.words?.length || 0), 0) || 0,
            };
            const id = await BookStorage.addBook(bookData);
            app.importState.bookId = id;
            app.importState = getDefaultImportState();
            await BookStorage.clearImportDraft();
            window.location.hash = "#library";
            app.render();
          } catch (err) {
            app.importState.error = err?.message || "保存失败";
            app.render();
          }
        },
      },
      "加入书架并前往「我的书架」"
    )
  );
}

/** 导入向导主入口 */
export function renderImportPage(createElement, app) {
  if (!app.importState) app.importState = getDefaultImportState();
  const is = app.importState;
  if (is.step === 1 && !is.parsed) {
    if (!app.importDraftLoading) {
      app.importDraftLoading = true;
      BookStorage.getImportDraft()
        .then((draft) => {
          if (draft?.parsed) {
            Object.assign(app.importState, {
              step: draft.step,
              parsed: draft.parsed,
              editingUnitIndex: draft.editingUnitIndex,
              fileName: draft.fileName,
            });
            app.render();
          }
        })
        .catch(() => {})
        .finally(() => {
          app.importDraftLoading = false;
        });
    }
  }
  if (is.parsed && is.step >= 2) {
    BookStorage.saveImportDraft({
      step: is.step,
      parsed: is.parsed,
      editingUnitIndex: is.editingUnitIndex ?? 1,
      fileName: is.fileName || "",
    }).catch(() => {});
  }
  const step = Math.max(1, Math.min(4, is.step));

  const steps = [
    { n: 1, label: "上传 PDF" },
    { n: 2, label: "确认目录" },
    { n: 3, label: "校对单词" },
    { n: 4, label: "完成" },
  ];

  let body;
  if (step === 1) body = renderImportStep1(createElement, app);
  else if (step === 2) body = renderImportStep2(createElement, app);
  else if (step === 3) body = renderImportStep3(createElement, app);
  else body = renderImportStep4(createElement, app);

  return createElement(
    "section",
    { className: "flex-1 space-y-6" },
    createElement("h2", { className: "text-2xl font-bold text-slate-700" }, "导入教科书"),
    createElement(
      "div",
      { className: "flex gap-2 mb-4" },
      steps.map((s) =>
        createElement(
          "span",
          {
            key: s.n,
            className: `rounded-full px-4 py-1 text-sm font-semibold ${step >= s.n ? "bg-sunshine text-white" : "bg-slate-200 text-slate-500"}`,
          },
          `${s.n}. ${s.label}`
        )
      )
    ),
    (is.progress?.message || is.ocrRunning) &&
      createElement(
        "div",
        { className: "rounded-2xl bg-sky/20 p-4" },
        createElement("p", { className: "text-slate-700 font-medium" }, is.progress?.message || "正在启动 OCR…"),
        createElement("div", { className: "mt-2 h-2 rounded-full bg-sky/40 overflow-hidden" }, [
          createElement("div", {
            className: "h-full bg-sky transition-all",
            style: { width: `${is.progress?.percent ?? 0}%` },
          }),
        ])
      ),
    body
  );
}

/** 书架页 */
export async function loadBooks() {
  return BookStorage.getAllBooks();
}

/**
 * 按单元学习页（与剧情闯关单元卡片一致）：年级上册 Unit N、副标题、教科书单元标签、进行中/已完成
 * 路由：#book/:bookId
 */
export function renderBookUnitsPage(createElement, app, bookId) {
  const book = app.textbookCurrentBook || null;
  const units = book?.units || [];
  const progress = book?.progress || {};
  const currentUnit = progress.currentUnit || 1;
  const unitScores = progress.unitScores || {};
  const grade = book?.grade ?? 3;
  const semester = book?.semester || "上册";

  if (!book || book.id !== bookId) {
    return createElement(
      "section",
      { className: "flex-1" },
      createElement("p", { className: "text-slate-600" }, "加载中…"),
      createElement(
        "button",
        {
          className: "btn-playful bg-slate-200 mt-4",
          onClick: () => {
            window.location.hash = "#library";
            app.render();
          },
        },
        "返回书架"
      )
    );
  }

  return createElement(
    "section",
    { className: "flex-1 space-y-8 max-w-4xl" },
    createElement(
      "div",
      { className: "flex items-center justify-between flex-wrap gap-4" },
      createElement("h2", { className: "text-2xl font-bold text-slate-700" }, "按单元学习"),
      createElement(
        "button",
        {
          className: "rounded-xl bg-white/80 px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm",
          onClick: () => {
            window.location.hash = "#library";
            app.render();
          },
        },
        "← 返回书架"
      )
    ),
    createElement("p", { className: "text-slate-600 text-sm leading-relaxed" }, `《${book.title}》· ${grade}年级${semester} · 按剧情主题分类，与闯关单元对应`),
    units.length === 0
      ? createElement("p", { className: "text-slate-500 py-8" }, "本书暂无单元")
      : (() => {
          const themeOrder = getThemeOrder();
          const byTheme = {};
          themeOrder.forEach((t) => (byTheme[t] = []));
          units.forEach((u) => {
            const theme = u.theme || classifyUnitTheme(u).theme;
            if (byTheme[theme]) byTheme[theme].push(u);
            else byTheme.other = (byTheme.other || []).concat(u);
          });
          return createElement(
            "div",
            { className: "space-y-10" },
            themeOrder.map((themeKey) => {
              const list = byTheme[themeKey] || [];
              if (list.length === 0) return null;
              const themeLabel = getThemeLabel(themeKey);
              const sectionColors = {
                hello: "border-lemon/40 bg-lemon/5",
                greetings: "border-amber-300/50 bg-amber-50/80",
                numbers: "border-sky-300/50 bg-sky-50/80",
                age_phone: "border-meadow/40 bg-meadow/5",
                other: "border-slate-200 bg-slate-50/50",
              };
              const colorClass = sectionColors[themeKey] || sectionColors.other;
              return createElement(
                "div",
                { key: themeKey, className: `rounded-2xl border-2 p-6 ${colorClass}` },
                createElement("h3", { className: "text-lg font-bold text-slate-700 mb-4 flex items-center gap-2" },
                  createElement("span", { className: "text-xl" }, themeKey === "hello" ? "👋" : themeKey === "greetings" ? "🌅" : themeKey === "numbers" ? "🔢" : themeKey === "age_phone" ? "📞" : "📚"),
                  themeLabel
                ),
                createElement(
                  "div",
                  { className: "grid gap-5 sm:grid-cols-1 md:grid-cols-2" },
                  list.map((u) => {
                    const done = unitScores[u.number] != null || currentUnit > u.number;
                    const inProgress = u.number === currentUnit;
                    const rawTitle = (u.title || "").trim();
                    const rawSub = (u.grammar?.title || u.title || "教科书单元").trim();
                    const titleShort = rawTitle.length > 36 ? rawTitle.slice(0, 33) + "…" : rawTitle;
                    const subtitleShort = rawSub.length > 40 ? rawSub.slice(0, 37) + "…" : rawSub;
                    const wordCount = u.words?.length || 0;
                    const themeLabelU = u.themeLabel || getThemeLabel(u.theme || "other");
                    return createElement(
                      "button",
                      {
                        key: u.number,
                        type: "button",
                        className: `entrance-card glass-panel rounded-3xl p-6 text-left shadow-lg transition ${done ? "ring-2 ring-meadow" : ""} flex flex-col items-stretch gap-2`,
                        onClick: () => {
                          window.location.hash = `#reader/${bookId}/${u.number}`;
                          app.render();
                        },
                      },
                      createElement("div", { className: "text-3xl mb-1" }, "📘"),
                      createElement("h3", { className: "text-lg font-bold text-slate-700 leading-tight" }, `${grade}年级${semester} Unit ${u.number} ${titleShort || ""}`.trim()),
                      createElement("p", { className: "text-sm text-slate-500 leading-snug" }, subtitleShort),
                      createElement("span", { className: "inline-block w-fit rounded bg-sky-200 px-2 py-0.5 text-xs text-sky-800" }, themeLabelU),
                      createElement("p", { className: "text-xs text-sky-600" }, wordCount ? `单词 ${wordCount} 个` : "本单元内容"),
                      createElement("div", { className: "mt-auto flex flex-wrap gap-2" },
                        done && createElement("span", { className: "inline-block rounded-full bg-meadow px-3 py-0.5 text-xs text-white" }, "已完成"),
                        inProgress && !done && createElement("span", { className: "inline-block rounded-full bg-amber-200 px-3 py-0.5 text-xs text-amber-800" }, "进行中")
                      )
                    );
                  })
                )
              );
            })
          );
        })()
      ,
    createElement(
      "button",
      {
        type: "button",
        className: "btn-playful bg-slate-200 text-slate-700 px-5 py-2.5 mt-2",
        onClick: () => {
          window.location.hash = "#library";
          app.render();
        },
      },
      "返回书架"
    )
  );
}

export function renderLibraryPage(createElement, app) {
  const books = app.textbookBooks || [];
  const loading = app.textbookBooksLoading;

  return createElement(
    "section",
    { className: "flex-1 space-y-8 max-w-4xl" },
    createElement("h2", { className: "text-2xl font-bold text-slate-700" }, "我的书架"),
    createElement(
      "p",
      { className: "text-slate-600 text-sm leading-relaxed" },
      "导入的课本会出现在这里。建议定期「导出数据」备份，本应用为纯前端，数据仅保存在本设备。"
    ),
    loading
      ? createElement("p", { className: "text-slate-500" }, "加载中…")
      : books.length === 0
      ? createElement(
          "div",
          { className: "rounded-3xl border-2 border-dashed border-slate-300 bg-white/60 p-8 text-center" },
          createElement("p", { className: "text-slate-600 mb-4" }, "还没有导入过课本"),
          createElement(
            "button",
            {
              className: "btn-playful bg-sunshine text-white px-6 py-3",
              onClick: () => { window.location.hash = "#import"; },
            },
            "去导入教科书"
          )
        )
      : createElement(
          "div",
          { className: "grid gap-6 md:grid-cols-2" },
          books.map((book) => {
            const progress = book.progress || {};
            const total = book.totalWords || book.units?.reduce((s, u) => s + (u.words?.length || 0), 0) || 0;
            const mastered = (progress.masteredWords || []).length;
            const pct = total ? Math.round((mastered / total) * 100) : 0;
            return createElement(
              "div",
              {
                className: "rounded-3xl border border-white/80 bg-white/90 p-6 shadow-lg space-y-4",
              },
              createElement("div", { className: "flex items-start justify-between gap-4" },
                createElement("div", { className: "min-w-0 flex-1" },
                  createElement("h3", { className: "font-bold text-slate-800 text-lg leading-snug" }, book.title),
                  createElement("p", { className: "text-sm text-slate-500 mt-2" }, `${book.grade}年级 · ${book.units?.length || 0} 单元 · ${total} 词`)
                ),
                createElement("div", { className: "w-14 h-14 rounded-2xl bg-lemon/80 flex items-center justify-center text-2xl flex-shrink-0" }, "📚")
              ),
              createElement("div", { className: "flex items-center gap-3" },
                createElement("div", { className: "flex-1 h-3 rounded-full bg-slate-200 overflow-hidden" },
                  createElement("div", { className: "h-full bg-sunshine transition-all", style: { width: `${pct}%` } })
                ),
                createElement("span", { className: "text-sm font-semibold text-slate-600 w-10 text-right" }, `${pct}%`)
              ),
              createElement("div", { className: "flex flex-wrap gap-3" },
                createElement(
                  "button",
                  {
                    className: "btn-playful bg-sky text-white text-sm px-4 py-2",
                    onClick: () => { window.location.hash = `#book/${book.id}`; app.render(); },
                  },
                  "按单元学习"
                ),
                createElement(
                  "button",
                  {
                    className: "btn-playful bg-slate-200 text-slate-700 text-sm px-4 py-2",
                    onClick: async () => {
                      const json = await BookStorage.exportBook(book.id);
                      if (!json) return;
                      const blob = new Blob([json], { type: "application/json" });
                      const a = document.createElement("a");
                      a.href = URL.createObjectURL(blob);
                      a.download = `${book.title || "book"}.json`;
                      a.click();
                      URL.revokeObjectURL(a.href);
                    },
                  },
                  "导出"
                ),
                createElement(
                  "button",
                  {
                    className: "btn-playful bg-strawberry/80 text-white text-sm px-4 py-2",
                    onClick: async () => {
                      if (!confirm("确定删除这本书？学习进度将无法恢复。")) return;
                      await BookStorage.deleteBook(book.id);
                      app.textbookBooks = await loadBooks();
                      app.render();
                    },
                  },
                  "删除"
                )
              )
            );
          })
        )
  );
}

/** 阅读页仅展示：本单元单词 + 本单元重要句型；并支持故事情景练习 */
export function renderReaderPage(createElement, app, bookId, unitId) {
  const book = app.textbookCurrentBook || null;
  const unitNum = parseInt(unitId, 10) || 1;
  const unit = book?.units?.find((u) => u.number === unitNum) || book?.units?.[0];
  const words = unit?.words || [];
  const sentences = unit?.sentences || [];
  const practice = app.textbookPractice || null;

  if (!book) {
    return createElement(
      "section",
      { className: "flex-1" },
      createElement("p", { className: "text-slate-600" }, "加载中…"),
      createElement(
        "button",
        {
          className: "btn-playful bg-slate-200 mt-4",
          onClick: () => { window.location.hash = "#library"; app.render(); },
        },
        "返回书架"
      )
    );
  }

  // 故事情景练习：单词拼写测试 / 逐条句型跟读 / 逐词认读
  // 1）单词拼写测试：基于整本书解析出的全部单词，中文提示 + 带空格的英文形式（h__lo / __ll_）
  if (practice?.mode === "quiz") {
    // 收集当前书全部去重后的单词
    const allWords = [];
    const seen = new Set();
    (book.units || []).forEach((u) => {
      (u.words || []).forEach((w) => {
        const key = (w.en || "").toLowerCase();
        if (!key || seen.has(key)) return;
        seen.add(key);
        allWords.push(w);
      });
    });
    if (allWords.length === 0) {
      return createElement(
        "section",
        { className: "flex-1 flex flex-col items-center justify-center max-w-2xl mx-auto space-y-6 py-8" },
        createElement("p", { className: "text-slate-600" }, "当前书暂无可用单词，无法进行拼写测试。"),
        createElement(
          "button",
          {
            className: "btn-playful bg-slate-200 text-slate-700 px-6 py-3",
            onClick: () => { app.textbookPractice = null; app.render(); },
          },
          "← 返回本单元"
        )
      );
    }

    const idx = Math.max(0, Math.min(practice.index ?? 0, allWords.length - 1));
    const w = allWords[idx];
    const answer = (practice.answer || "").trim();
    const correct = (w.en || "").trim();

    // 生成带空格的提示，如 h__lo / __ll_
    const maskWord = (word, seed) => {
      const chars = word.split("");
      const mask = chars.slice();
      const letterIdx = [];
      chars.forEach((ch, i) => {
        if (/[a-z]/i.test(ch)) letterIdx.push(i);
      });
      if (letterIdx.length === 0) return word;
      if (letterIdx.length <= 2) {
        mask[letterIdx[0]] = "_";
        return mask.join("");
      }
      letterIdx.forEach((pos, j) => {
        if ((j + seed) % 2 === 0) mask[pos] = "_";
      });
      if (!mask.includes("_")) mask[letterIdx[0]] = "_";
      if (mask.filter((ch) => ch === "_").length === letterIdx.length) {
        mask[letterIdx[0]] = chars[letterIdx[0]];
      }
      return mask.join("");
    };

    const masked = maskWord(correct.toLowerCase(), idx);

    // 进入/切换到这个单词时，自动朗读一次
    if (practice.lastSpokenIndex !== idx) {
      app.textbookPractice = { ...(practice || {}), mode: "quiz", index: idx, lastSpokenIndex: idx, answer: practice.answer || "" };
      playText(correct);
    }

    const renderDiff = () => {
      if (!answer) return null;
      const maxLen = Math.max(correct.length, answer.length);
      const children = [];
      for (let i = 0; i < maxLen; i++) {
        const c = correct[i] || "";
        const a = answer[i] || "";
        const same = c.toLowerCase() === a.toLowerCase();
        children.push(
          createElement(
            "span",
            { key: i, className: same ? "text-slate-800" : "text-red-600 font-semibold" },
            a || "·"
          )
        );
      }
      return createElement(
        "p",
        { className: "text-sm text-slate-600" },
        "你的拼写：",
        createElement("span", { className: "ml-1 inline-flex gap-1" }, ...children)
      );
    };

    return createElement(
      "section",
      { className: "flex-1 flex flex-col items-center justify-center max-w-2xl mx-auto space-y-6 py-8" },
      createElement(
        "p",
        { className: "text-sky-700 font-semibold" },
        `单词拼写测试 ${idx + 1}/${allWords.length}`
      ),
      createElement(
        "div",
        { className: "rounded-3xl bg-white/90 border-2 border-sky-200 p-6 w-full space-y-3" },
        createElement("p", { className: "text-sm text-slate-600" }, "中文提示：", createElement("span", { className: "ml-1 font-medium text-slate-800" }, w.cn || "—")),
        createElement(
          "p",
          { className: "text-sm text-slate-600 flex items-center gap-3 flex-wrap" },
          "拼写形式提示：",
          createElement("span", { className: "font-mono text-lg text-slate-800" }, masked),
          createElement(
            "button",
            {
              className: "rounded-full bg-sky text-white px-3 py-1 text-xs font-semibold",
              onClick: () => playText(correct),
            },
            "🔊 发音"
          )
        ),
        createElement(
          "div",
          { className: "mt-2 flex items-center gap-3" },
          createElement("span", { className: "text-sm text-slate-600" }, "请输入完整英文单词："),
          createElement("input", {
            className: "flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm",
            value: answer,
            onInput: (e) => {
              app.textbookPractice = {
                ...(app.textbookPractice || {}),
                mode: "quiz",
                index: idx,
                answer: e.target.value,
                lastChecked: false,
                lastCorrect: false,
              };
              app.render();
            },
          })
        ),
        renderDiff()
      ),
      createElement(
        "div",
        { className: "flex flex-wrap gap-4 justify-center" },
        createElement(
          "button",
          {
            className: "btn-playful bg-sunshine text-white px-6 py-3",
            onClick: () => {
              if (!answer) {
                playText("先输入完整单词哦");
                return;
              }
              const ok = answer.toLowerCase() === correct.toLowerCase();
              app.textbookPractice = { ...(app.textbookPractice || {}), mode: "quiz", index: idx, answer, lastChecked: true, lastCorrect: ok };
              if (ok) {
                playText("Correct! " + correct);
              } else {
                playText("晨晨同学，加油哦");
              }
              app.render();
            },
          },
          "提交答案"
        ),
        createElement(
          "button",
          {
            className: "btn-playful bg-meadow text-white px-6 py-3",
            onClick: () => {
              const state = app.textbookPractice || {};
              const currentAnswer = (state.answer || "").trim();
              const ok = currentAnswer && currentAnswer.toLowerCase() === correct.toLowerCase();
              if (!ok) {
                playText("先把这个单词拼对哦");
                return;
              }
              const next = idx + 1 < allWords.length ? idx + 1 : 0;
              app.textbookPractice = { mode: "quiz", index: next, answer: "", lastChecked: false, lastCorrect: false };
              app.render();
            },
          },
          "下一个单词"
        ),
        createElement(
          "button",
          {
            className: "btn-playful bg-slate-200 text-slate-700 px-6 py-3",
            onClick: () => { app.textbookPractice = null; app.render(); },
          },
          "← 返回本单元"
        )
      )
    );
  }

  if (practice?.mode === "sentence" && sentences.length > 0) {
    const idx = Math.max(0, Math.min(practice.index, sentences.length - 1));
    const s = sentences[idx];
    const hints = ["问今天星期几", "问经常做什么", "问喜欢什么", "介绍自己", "邀请对方", "描述学校生活"];
    const hint = hints[idx % hints.length];
    return createElement(
      "section",
      { className: "flex-1 flex flex-col items-center justify-center max-w-2xl mx-auto space-y-8 py-8" },
      createElement("p", { className: "text-amber-600 font-semibold" }, `情景 ${idx + 1}/${sentences.length}：${hint}`),
      createElement("div", { className: "rounded-3xl bg-lemon/30 border-2 border-amber-200 p-8 w-full text-center" },
        createElement("p", { className: "text-xl text-slate-800 leading-relaxed" }, s)
      ),
      createElement("div", { className: "flex gap-4 flex-wrap justify-center" },
        createElement("button", { className: "btn-playful bg-sunshine text-white px-6 py-3", onClick: () => playText(s) }, "🔊 跟读"),
        createElement("button", { className: "btn-playful bg-slate-200 text-slate-700 px-6 py-3", onClick: () => { app.textbookPractice.index = Math.max(0, idx - 1); app.render(); } }, "上一句"),
        createElement("button", { className: "btn-playful bg-sky text-white px-6 py-3", onClick: () => { app.textbookPractice.index = Math.min(sentences.length - 1, idx + 1); app.render(); } }, "下一句")
      ),
      createElement("button", { className: "text-slate-500 text-sm", onClick: () => { app.textbookPractice = null; app.render(); } }, "← 返回本单元")
    );
  }
  if (practice?.mode === "word" && words.length > 0) {
    const idx = Math.max(0, Math.min(practice.index, words.length - 1));
    const w = words[idx];
    return createElement(
      "section",
      { className: "flex-1 flex flex-col items-center justify-center max-w-2xl mx-auto space-y-8 py-8" },
      createElement("p", { className: "text-sky-600 font-semibold" }, `单词 ${idx + 1}/${words.length}`),
      createElement("div", { className: "rounded-3xl bg-sky/20 border-2 border-sky-200 p-8 w-full text-center space-y-2" },
        createElement("p", { className: "text-3xl font-bold text-slate-800" }, w.en),
        createElement("p", { className: "text-slate-500" }, w.phonetic || ""),
        createElement("p", { className: "text-xl text-slate-600" }, w.cn)
      ),
      createElement("div", { className: "flex gap-4 flex-wrap justify-center" },
        createElement("button", { className: "btn-playful bg-sky text-white px-6 py-3", onClick: () => playText(w.en) }, "🔊 发音"),
        createElement("button", { className: "btn-playful bg-slate-200 text-slate-700 px-6 py-3", onClick: () => { app.textbookPractice.index = Math.max(0, idx - 1); app.render(); } }, "上一个"),
        createElement("button", { className: "btn-playful bg-meadow text-white px-6 py-3", onClick: () => { app.textbookPractice.index = Math.min(words.length - 1, idx + 1); app.render(); } }, "下一个")
      ),
      createElement("button", { className: "text-slate-500 text-sm", onClick: () => { app.textbookPractice = null; app.render(); } }, "← 返回本单元")
    );
  }

  // 主界面：仅两大块——① 本单元单词 ② 本单元重要句型（不展示任何原文）
  const unitTitleShort = (unit?.title || "").trim();
  const unitTitleDisplay = unitTitleShort.length > 50 ? unitTitleShort.slice(0, 47) + "…" : unitTitleShort;
  return createElement(
    "section",
    { className: "flex-1 space-y-8 max-w-4xl" },
    createElement(
      "div",
      { className: "flex items-center justify-between flex-wrap gap-4" },
      createElement(
        "div",
        { className: "flex items-center gap-3 flex-wrap" },
        createElement(
          "div",
          { className: "flex items-center gap-2" },
          createElement(
            "button",
            {
              className: "rounded-xl bg-white/80 px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm",
              onClick: () => { window.location.hash = "#library"; app.render(); },
            },
            "← 书架"
          ),
          createElement(
            "button",
            {
              className: "rounded-xl bg-sky/20 px-4 py-2.5 text-sm font-semibold text-sky-700",
              onClick: () => { window.location.hash = `#book/${bookId}`; app.render(); },
            },
            "按单元"
          )
        ),
        createElement("h2", { className: "text-xl font-bold text-slate-800" }, `Unit ${unit?.number || unitNum} ${unitTitleDisplay || ""}`)
      ),
      createElement(
        "button",
        {
          className: "btn-playful bg-sky text-white text-sm px-4 py-2.5",
          onClick: () => {
            const all = [...words.map((w) => w.en), ...sentences];
            all.forEach((t, i) => setTimeout(() => playText(t), i * 800));
          },
        },
        "听全文"
      )
    ),
    createElement(
      "div",
      { className: "rounded-2xl bg-sky-50 border border-sky-200 px-4 py-3 text-sm text-slate-600" },
      "本页只保留两大块：① 本单元单词　② 本单元重要句型（无整段课文，便于学习）"
    ),
    createElement(
      "div",
      { className: "grid gap-8 lg:grid-cols-2" },
      createElement(
        "div",
        { className: "rounded-3xl border-2 border-sky-200 bg-white/95 p-6 shadow space-y-4" },
        createElement("h3", { className: "font-bold text-slate-700 text-lg mb-4 flex items-center gap-2" }, createElement("span", { className: "flex h-8 w-8 items-center justify-center rounded-full bg-sky-500 text-white text-sm" }, "1"), "本单元单词"),
        words.length === 0
          ? createElement("p", { className: "text-slate-500 text-sm py-4" }, "本单元暂无单词")
          : createElement(
              "ul",
              { className: "space-y-3" },
              words.map((w, i) =>
                createElement(
                  "li",
                  {
                    key: i,
                    className: "flex items-center justify-between gap-3 rounded-xl bg-slate-50 px-4 py-3",
                  },
                  createElement("span", { className: "font-medium text-slate-800" }, w.en),
                  createElement("span", { className: "text-slate-500 text-sm" }, w.phonetic || ""),
                  createElement("span", { className: "text-slate-600" }, w.cn),
                  createElement(
                    "button",
                    {
                      className: "text-sky text-sm font-semibold flex-shrink-0",
                      onClick: () => playText(w.en),
                    },
                    "发音"
                  )
                )
              )
            )
      ),
      createElement(
        "div",
        { className: "rounded-3xl border-2 border-amber-200 bg-white/95 p-6 shadow space-y-4" },
        createElement("h3", { className: "font-bold text-slate-700 text-lg mb-4 flex items-center gap-2" }, createElement("span", { className: "flex h-8 w-8 items-center justify-center rounded-full bg-amber-500 text-white text-sm" }, "2"), "本单元重要句型"),
        sentences.length === 0
          ? createElement("p", { className: "text-slate-500 text-sm py-4" }, "本单元暂无句型")
          : createElement(
              "ul",
              { className: "space-y-4" },
              sentences.map((s, i) =>
                createElement(
                  "li",
                  {
                    key: i,
                    className: "rounded-xl bg-lemon/20 px-4 py-4 flex items-center justify-between gap-4",
                  },
                  createElement("span", { className: "text-slate-700 leading-relaxed" }, s),
                  createElement(
                    "button",
                    {
                      className: "text-sunshine text-sm font-semibold flex-shrink-0",
                      onClick: () => playText(s),
                    },
                    "跟读"
                  )
                )
              )
            )
      )
    ),
      createElement(
        "div",
        { className: "rounded-2xl border-2 border-meadow/40 bg-meadow/10 p-6 space-y-4" },
        createElement("h3", { className: "font-bold text-slate-700 text-lg" }, "故事情景练习"),
        createElement("p", { className: "text-slate-600 text-sm" }, "用本单元单词和句型做情景跟读、认读、拼写测试，加深记忆。"),
        createElement(
          "div",
          { className: "flex flex-wrap gap-4" },
          sentences.length > 0 &&
            createElement(
              "button",
              {
                className: "btn-playful bg-amber-500 text-white px-6 py-3",
                onClick: () => {
                  app.textbookPractice = { mode: "sentence", index: 0 };
                  app.render();
                },
              },
              "句型情景跟读"
            ),
          words.length > 0 &&
            createElement(
              "button",
              {
                className: "btn-playful bg-meadow text-white px-6 py-3",
                onClick: () => {
                  app.textbookPractice = { mode: "word", index: 0 };
                  app.render();
                },
              },
              "单词情景认读"
            ),
          words.length > 0 &&
            createElement(
              "button",
              {
                className: "btn-playful bg-sky text-white px-6 py-3",
                onClick: () => {
                  app.textbookPractice = { mode: "quiz", index: 0, answer: "", lastChecked: false, lastCorrect: false };
                  app.render();
                },
              },
              "单词拼写测试"
            )
        )
      ),
    (book.units && book.units.length > 0) &&
      createElement(
        "div",
        { className: "rounded-2xl border border-slate-200 bg-white/80 p-4 space-y-3" },
        createElement("p", { className: "text-sm font-semibold text-slate-600" }, "切换单元"),
        createElement(
          "div",
          { className: "flex gap-3 flex-wrap" },
          ...book.units.map((u) =>
            createElement(
              "button",
              {
                className: `rounded-xl px-4 py-2.5 text-sm font-semibold ${u.number === unitNum ? "bg-sunshine text-white" : "bg-white/80 text-slate-700"}`,
                onClick: () => { window.location.hash = `#reader/${bookId}/${u.number}`; app.textbookPractice = null; app.render(); },
              },
              `Unit ${u.number}`
            )
          )
        )
      )
  );
}
