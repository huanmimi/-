/**
 * AI 学习助手 - 左侧可折叠对话面板
 * 功能：单词表矫正、生成练习题、语法讲解、个性化学习计划
 */
import {
  chat,
  chatStream,
  getAiApiKey,
  setAiApiKey,
  hasAiApiKey,
  getAiModel,
  setAiModel,
  AI_MODELS,
  WORD_CORRECT_SYSTEM,
} from "./utils/aiApi.js";

const AI_CHAT_STORAGE = "luckyAiChatMessages";
const AI_CHAT_OPEN = "luckyAiChatOpen";

const SYSTEM_PROMPT = `你是 Lucky 英语乐园的 AI 助手，专门帮助小学生学英语。
擅长：单词表矫正、生成练习题、语法讲解、个性化学习计划。
请用简洁、活泼的语言回答，适合小学生理解。`;

function loadMessages() {
  try {
    const s = localStorage.getItem(AI_CHAT_STORAGE);
    return s ? JSON.parse(s) : [];
  } catch {
    return [];
  }
}

function saveMessages(msgs) {
  try {
    localStorage.setItem(AI_CHAT_STORAGE, JSON.stringify(msgs.slice(-50)));
  } catch {}
}

function parseCorrectedWords(text) {
  const lines = (text || "").split(/\n/).map((l) => l.trim()).filter(Boolean);
  const result = [];
  const re = /^([a-zA-Z\s\-']+)\s*(\/\S*\/?)\s*(.+)$/;
  for (const line of lines) {
    const m = line.match(re);
    if (m) {
      result.push({ en: m[1].trim(), phonetic: m[2].trim(), cn: m[3].trim(), issues: null });
    } else {
      const parts = line.split(/\s+\/\s+|\s+\/\//);
      if (parts.length >= 2) {
        result.push({
          en: parts[0].trim(),
          phonetic: parts[1]?.trim() || "",
          cn: parts[2]?.trim() || "",
          issues: null,
        });
      }
    }
  }
  return result;
}

function formatWordsForPrompt(words) {
  return (words || [])
    .map((w) => `${w.en} ${w.phonetic || ""} ${w.cn || ""}`.trim())
    .join("\n");
}

export function initAiChat(createElement, app) {
  const root = document.getElementById("ai-chat-root");
  if (!root) return;

  let state = {
    open: localStorage.getItem(AI_CHAT_OPEN) !== "false",
    messages: loadMessages(),
    loading: false,
    inputText: "",
    apiKeyInput: "",
    error: null,
  };

  function updateUI() {
    root.innerHTML = "";
    const { panel, toggle } = renderPanel();
    root.appendChild(panel);
    if (toggle) root.appendChild(toggle);
  }

  async function sendUserMessage(text, systemOverride) {
    if (!text?.trim()) return;
    const userMsg = { role: "user", content: text.trim() };
    state.messages.push(userMsg);
    state.messages.push({ role: "assistant", content: "" });
    state.loading = true;
    state.error = null;
    state.inputText = "";
    saveMessages(state.messages);
    updateUI();

    try {
      const msgs = [
        { role: "system", content: systemOverride || SYSTEM_PROMPT },
        ...state.messages.map((m) => ({ role: m.role, content: m.content })),
      ];
      const reply = await chatStream(msgs, {
        onChunk: (delta, full) => {
          state.messages[state.messages.length - 1].content = full;
          const listEl = root.querySelector(".ai-messages");
          const contentEl = root.querySelector(".ai-messages .ai-msg-assistant:last-of-type .ai-msg-content");
          if (contentEl) contentEl.textContent = full;
          if (full === delta) updateUI();
          if (listEl) listEl.scrollTop = listEl.scrollHeight;
        },
      });
      state.messages[state.messages.length - 1].content = reply;
    } catch (err) {
      state.messages[state.messages.length - 1].content = `出错了：${err.message || String(err)}`;
      state.error = err.message;
    }
    state.loading = false;
    saveMessages(state.messages);
    updateUI();
    const listEl = root.querySelector(".ai-messages");
    if (listEl) listEl.scrollTop = listEl.scrollHeight;
  }

  async function runWordCorrection() {
    state.open = true;
    localStorage.setItem(AI_CHAT_OPEN, "true");
    const is = app.importState;
    const book = is?.parsed;
    const units = book?.units || [];
    const idx = Math.max(0, (is?.editingUnitIndex ?? 1) - 1);
    const unit = units[idx];
    const words = unit?.words || [];
    if (!words.length) {
      state.messages.push({ role: "assistant", content: "当前单元没有单词可矫正，请先在导入步骤 3 选择有单词的单元。" });
      saveMessages(state.messages);
      updateUI();
      return;
    }
    const prompt = formatWordsForPrompt(words);
    state.messages.push({ role: "user", content: `请矫正以下单词表：\n${prompt}` });
    state.loading = true;
    state.error = null;
    saveMessages(state.messages);
    updateUI();

    try {
      const reply = await chat(
        [{ role: "system", content: WORD_CORRECT_SYSTEM }, { role: "user", content: prompt }],
        { max_tokens: 1024 }
      );
      const corrected = parseCorrectedWords(reply);
      if (corrected.length > 0) {
        unit.words = corrected;
        app.render();
        state.messages.push({
          role: "assistant",
          content: `已矫正 Unit ${unit.number} 共 ${corrected.length} 个单词，请在校对表中查看。`,
        });
      } else {
        state.messages.push({ role: "assistant", content: `AI 返回内容无法解析为单词表，请手动检查。\n\n${reply}` });
      }
    } catch (err) {
      state.messages.push({
        role: "assistant",
        content: `矫正失败：${err.message}`,
      });
    }
    state.loading = false;
    saveMessages(state.messages);
    updateUI();
    const list = root.querySelector(".ai-messages");
    if (list) list.scrollTop = list.scrollHeight;
  }

  function saveApiKey() {
    const key = (state.apiKeyInput || "").trim();
    if (key) {
      setAiApiKey(key);
      state.apiKeyInput = "";
      state.error = null;
      updateUI();
    }
  }

  function renderPanel() {
    const isOpen = state.open;
    const hasKey = hasAiApiKey();
    const onImportStep3 =
      app.currentRoute === "/import" &&
      (app.importState?.step === 3) &&
      (app.importState?.parsed?.units?.length > 0);

    const panel = createElement(
      "div",
      {
        className: `ai-chat-panel fixed left-0 top-0 z-30 flex h-full flex-col bg-white shadow-2xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`,
        style: { width: "320px", maxWidth: "90vw" },
      },
      createElement(
        "div",
        { className: "flex items-center justify-between border-b border-slate-200 bg-sky/10 px-4 py-3" },
        createElement("span", { className: "font-bold text-slate-700" }, "AI 学习助手"),
        createElement("button", {
          type: "button",
          className: "rounded-lg p-1 hover:bg-slate-200",
          "aria-label": isOpen ? "收起" : "展开",
          onClick: () => {
            state.open = !state.open;
            localStorage.setItem(AI_CHAT_OPEN, state.open);
            updateUI();
          },
        }, isOpen ? "◀" : "▶")
      ),
      createElement(
        "div",
        { className: "flex flex-1 flex-col overflow-hidden" },
        !hasKey &&
          createElement(
            "div",
            { className: "border-b border-slate-200 p-4 space-y-2" },
            createElement("p", { className: "text-sm text-slate-600" }, "请填写 SiliconFlow API Key 以启用 AI"),
            createElement("input", {
              type: "password",
              className: "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm",
              placeholder: "sk-xxx",
              value: state.apiKeyInput,
              onInput: (e) => {
                state.apiKeyInput = e.target.value;
              },
            }),
            createElement(
              "button",
              {
                type: "button",
                className: "btn-playful w-full bg-sky py-2 text-white text-sm",
                onClick: saveApiKey,
              },
              "保存"
            )
          ),
        hasKey &&
          createElement(
            "div",
            { className: "border-b border-slate-200 px-4 py-2" },
            createElement("label", { className: "text-xs text-slate-500" }, "模型"),
            createElement(
              "select",
              {
                className: "mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm",
                value: getAiModel(),
                onChange: (e) => {
                  const v = e.target.value;
                  if (v) setAiModel(v);
                  updateUI();
                },
              },
              AI_MODELS.map((m) =>
                createElement("option", { key: m.id, value: m.id }, m.label)
              )
            )
          ),
        hasKey &&
          createElement(
            "div",
            { className: "flex flex-1 flex-col min-h-0" },
            createElement(
              "div",
              { className: "ai-messages flex-1 overflow-y-auto p-4 space-y-3" },
              state.messages.length === 0 &&
                createElement(
                  "div",
                  { className: "rounded-xl bg-slate-50 p-4 text-sm text-slate-500" },
                  "我是 Lucky 的 AI 助手，可以帮你：",
                  createElement("ul", { className: "mt-2 list-disc list-inside space-y-1" }, [
                    createElement("li", null, "矫正单词表"),
                    createElement("li", null, "生成练习题"),
                    createElement("li", null, "讲解语法"),
                    createElement("li", null, "制定学习计划"),
                  ])
                ),
              state.messages.map((m, i) =>
                createElement(
                  "div",
                  {
                    key: i,
                    className: `rounded-xl p-3 text-sm ${
                      m.role === "user" ? "ml-8 bg-sky text-white" : "mr-4 bg-slate-100 text-slate-700 ai-msg-assistant"
                    }`,
                  },
                  createElement("div", { className: "whitespace-pre-wrap break-words ai-msg-content" }, m.content)
                )
              ),
              state.loading &&
                createElement("div", { className: "rounded-xl bg-slate-100 p-3 text-sm text-slate-500" }, "思考中...")
            ),
            onImportStep3 &&
              createElement(
                "div",
                { className: "border-t border-slate-200 p-2 flex flex-wrap gap-2" },
                createElement(
                  "button",
                  {
                    type: "button",
                    className: "rounded-lg bg-amber-100 px-3 py-1.5 text-xs font-medium text-amber-800 hover:bg-amber-200",
                    onClick: runWordCorrection,
                    disabled: state.loading,
                  },
                  "🔧 矫正本单元单词"
                )
              ),
            createElement(
              "div",
              { className: "flex gap-2 border-t border-slate-200 p-2" },
              createElement(
                "button",
                {
                  type: "button",
                  className: "flex-1 rounded-lg bg-slate-100 px-3 py-2 text-xs hover:bg-slate-200",
                  onClick: () => sendUserMessage("请为本单元生成 5 道练习题（填空/选择）"),
                  disabled: state.loading,
                },
                "生成练习题"
              ),
              createElement(
                "button",
                {
                  type: "button",
                  className: "flex-1 rounded-lg bg-slate-100 px-3 py-2 text-xs hover:bg-slate-200",
                  onClick: () => sendUserMessage("请用简单的话讲解一下本单元涉及的语法知识"),
                  disabled: state.loading,
                },
                "讲解语法"
              ),
              createElement(
                "button",
                {
                  type: "button",
                  className: "flex-1 rounded-lg bg-slate-100 px-3 py-2 text-xs hover:bg-slate-200",
                  onClick: () => sendUserMessage("请帮我制定一个本周的个性化学习计划"),
                  disabled: state.loading,
                },
                "学习计划"
              )
            ),
            createElement(
              "form",
              {
                className: "flex gap-2 p-2 border-t border-slate-200",
                onSubmit: (e) => {
                  e.preventDefault();
                  const input = root.querySelector(".ai-input");
                  const text = input?.value?.trim();
                  if (text) sendUserMessage(text);
                },
              },
              createElement("input", {
                type: "text",
                className: "ai-input flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm",
                placeholder: "输入问题...",
                value: state.inputText,
                onInput: (e) => {
                  state.inputText = e.target.value;
                },
                disabled: state.loading,
              }),
              createElement(
                "button",
                {
                  type: "submit",
                  className: "btn-playful rounded-lg bg-sky px-4 py-2 text-white text-sm",
                  disabled: state.loading,
                },
                "发送"
              )
            )
          )
      )
    );

    const toggle = isOpen
      ? null
      : createElement(
          "button",
          {
            type: "button",
            className: "ai-chat-toggle fixed left-0 top-1/2 z-30 -translate-y-1/2 rounded-r-lg bg-sky px-2 py-4 text-white shadow-lg",
            "aria-label": "打开 AI 助手",
            onClick: () => {
              state.open = true;
              localStorage.setItem(AI_CHAT_OPEN, "true");
              updateUI();
            },
          },
          "AI"
        );

    return { panel, toggle };
  }

  updateUI();

  app.refreshAiChat = updateUI;
  app.runAiWordCorrection = runWordCorrection;
}
