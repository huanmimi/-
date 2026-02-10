import {
  defaultUserData,
  STORAGE_KEY,
  grammarData,
  wordBank,
  categoryOrder,
  shopAccessories,
} from "./data.js";
import { playText, setSpeechRate, getSpeechRate } from "./speech.js";
import {
  renderImportPage,
  renderLibraryPage,
  renderBookUnitsPage,
  renderReaderPage,
  loadBooks,
} from "./textbook.js";
import { renderStoryPage, getVocabCn } from "./storyMode.js";
import { storyLevels, getStoryLevel } from "./storyLevels.js";
import { initAiChat } from "./aiChat.js";
import { BookStorage } from "./utils/textbookDB.js";
import {
  transitionPage,
  bounceElement,
  shakeElement,
  luckyCelebrate,
  luckyThink,
  luckyEncourage,
  sparkleConfetti,
  flyCoins,
  triggerComboEffect,
  animateButtonPress,
  pulseElement,
  stopAllAnimations,
} from "./animations.js";

const appRoot = document.getElementById("app");
const luckyAssistant = document.getElementById("lucky-assistant");
const luckyBubble = document.getElementById("lucky-bubble");
const luckyBubbleText = document.getElementById("lucky-bubble-text");
const luckyImage = document.getElementById("lucky-avatar-img");
const luckyButton = document.getElementById("lucky-button");
const luckyAvatar = document.querySelector(".lucky-avatar");
const modalRoot = document.getElementById("modal-root");

const baseAudio = {
  bright:
    "data:audio/wav;base64,UklGRqwVAABXQVZFZm10IBAAAAABAAEAIlYAACJWAAABAAgAZGF0YYgVAACAhYuQlpufo6errbCxsrKysbCuq6ikoJuWkYuGgHt1b2plYFxYVVJQTk1NTU5PUVRXW19jaG1zeH6EiY+UmZ6ipqqtr7GysrKysK6sqaWhnJeSjYeCfHZxa2ZiXVlWU1BOTU1NTU9QU1ZaXmJnbHF3fYKIjpOYnaGlqayvsLKysrKxr6yppqKdmZSOiYN9eHJtaGNeWlZTUU9NTU1NTlBSVVldYWZrcHZ7gYeMkpecoKSoq66wsbKysrGvraqno5+alZCKhH95dG5pZF9bV1RRT05NTU1OT1JUWFxgZGlvdHp/hYuQlpufo6errbCxsrKysbCuq6ikoJuWkYuGgHt1b2plYFxYVVJQTk1NTU5PUVRXW19jaG1zeH6EiY+UmZ6ipqqtr7GysrKysK6sqaWhnJeSjYeCfHZxa2ZiXVlWU1BOTU1NTU9QU1ZaXmJnbHF3fYKIjpOYnaGlqayvsLKysrKxr6yppqKdmZSOiYN9eHJtaGNeWlZTUU9NTU1NTlBSVVldYWZrcHZ7gYeMkpecoKSoq66wsbKysrGvraqno5+alZCKhH95dG5pZF9bV1RRT05NTU1OT1JUWFxgZGlvdHp/hYuQlpufo6errbCxsrKysbCuq6ikoJuWkYuGgHt1b2plYFxYVVJQTk1NTU5PUVRXW19jaG1zeH6EiY+UmZ6ipqqtr7GysrKysK6sqaWhnJeSjYeCfHZxa2ZiXVlWU1BOTU1NTU9QU1ZaXmJnbHF3fYKIjpOYnaGlqayvsLKysrKxr6yppqKdmZSOiYN9eHJtaGNeWlZTUU9NTU1NTlBSVVldYWZrcHZ7gYeMkpecoKSoq66wsbKysrGvraqno5+alZCKhH95dG5pZF9bV1RRT05NTU1OT1JUWFxgZGlvdHp/",
  soft:
    "data:audio/wav;base64,UklGRqwVAABXQVZFZm10IBAAAAABAAEAIlYAACJWAAABAAgAZGF0YYgVAACAjpumrrKyrqedkIJ0ZltSTk1QVmFte4mXoquxsrCqoJSGeGpeVU9NTlRdaXaFk5+psLKxrKSYi31vYldQTU1SWmVygI6bpq6ysq6nnI+Bc2ZaUk1NUFdhbnyKl6OssbKwqaCThndqXlRPTU5UXml3hZOgqbCysayjmIp8bmFXUE1NUlplc4GPnKeusrKuppyPgHJlWlJNTVBXYm58i5ijrLGysKmfk4V3aV1UTk1PVV5qeIaUoKqwsrGso5eKe21hV1BNTlJbZnOCkJynrrKyrqabjoByZVpSTU1QWGJvfYuZpKyxsq+pn5KEdmhdVE5NT1Vfa3iHlKGqsLKxq6KWiXttYFZQTU5TW2d0gpCdp6+ysq2lmo1/cWRZUU1NUVhjcH6MmaStsbKvqJ6ShHVoXFNOTU9VX2t5h5WhqrCysauiloh6bGBWT01OU1xndIODnaivsrKtpZqNf3BjWVFNTVFZY3B+jJqlrbKyr6iekYN1Z1xTTk1PVmBseoiWoauxsrCroZWIeWtfVU9NTlNcaHWEkZ6or7KyraSZjH5wY1hRTU1RWWRxf42apa2ysq+onZCCdGdbU05NT1ZgbHqJlqKrsbKwqqGVh3lrX1VPTU5UXWh2hJKfqa+ysaykmYt9b2JYUE1NUllkcYCOm6ausrKup52QgnNmW1JOTVBXYW17iZejq7GysKqglIZ4al5VT01OVF1pd4WTn6mwsrGspJiLfG5iV1BNTVJaZXKAjpumrrKyrqecj4FzZlpSTU1QV2FufIqXo6yxsrCpoJOGd2peVE9NT1ReaneGk6CpsLKxrKOXinxuYVdQTU1SWmZzgY+cp66ysq6mm46AcmVaUk1NUFdibnyLmKOssbKwqZ+ThXdpXVROTU9VXmp4hpSgqrCysayjl4l7bWFXUE1OUltmc4KQnKeusrKuppuOgHFkWVJNTVBYYm99i5mkrLGyr6mfkoR2aF1UTk1PVV9reYeVoaqwsrGropaJe21gVlBNTlNbZ3SCkJ2nr7KyraWajX9xZFlRTU1RWGNwfoyZpa2ysq+onpKEdWhcU05NT1Vfa3mHlaGqsLKxq6KWiHpsYFZPTU5TXGd1g5GeqK+ysq2lmo1+cGNZUU1NUVljcH6NmqWtsrKvqJ6Rg3VnXFNOTU9WYGx6iJaiq7GysKqhlYd5a19VT01OU1xodYSSnqivsrKtpJmMfnBjWFFNTVFZZHF/jZqlrbKyr6edkIJ0Z1tTTk1QVmBte4mWoquxsrCqoJSGeGtfVU9NTlRdaHaEkp+pr7KxrKSZi31vYlhQTU1SWWRxgI6bpq6ysq6nnZCCc2ZbUk5NUFdhbXuJl6OrsbKwqqCUhnhqXlVPTU5UXWl3hZKfqbCysaykmIt8bmJXUE1NUlplcoCOm6ausrKup5yPgXNmWlJNTVBXYm58ipijrLGysKmgk4V3aV5UTk1PVF5qd4aToKmwsrGso5eKfG5hV1BNTVJaZnOBj5ynrrKyrqabjoByZVpSTU1QV2JufYuYpKyxsrCpn5OFdmldVE5NT1VeaniHlKCqsLKxq6KXiXttYVdQTU5SW2ZzgpCdp66ysq6mm46AcWRZUU1NUVhib32LmaSssbKvqZ+ShHZoXVROTU9VX2t5h5WhqrCysauilol6bGBWT01OU1xndIKQnaevsrKtpZqNf3FkWVFNTVFYY3B+jJmlrbKyr6iekYN1aFxTTk1PVl9reYiVoauwsrGropaIemxgVk9NTlNcZ3WDkZ6or7KyraWajH5wY1lRTU1RWWNwf42apa2ysq+onZGDdGdbU05NT1ZgbHqJlqKrsbKwqqGVh3lpX1VPTU5UXGh1hJKeqa+ysaykmYt9b2JYUU1NUVlkcX+Om6ausrKup52QgnRmW1NOTVBWYG17iZejq7GysKqglId4a15VT01OVF1pd4WTn6mwsrGspJiLfW9iV1BNTVJaZHKAjpumrrKyrqecj4FzZlpSTU1QV2FufIqXo6yxsrCpoJSGd2peVE9NTlReaXeFk5+psLKxrKOYinxuYVdQTU1SWmVzgY+cp66ysq6mnI+BcmVaUk1NUFdibnyKmKOssbKwqZ+ThXdpXVROTU9UXmp4hpSgqrCysayjl4p7bWFXUE1OUltmc4GQnKeusrKuppuOgHJlWlJNTVBYYm99i5ikrLGyr6mfkoR2aV1UTk1PVV5reIeUoaqwsrGropaJe21gVlBNTlNbZ3SCkJ2nr7KyraWajX9xZFlRTU1RWGNwfoyZpK2xsq+onpKEdWhcU05NT1Vfa3mHlaGqsLKxq6KWiHpsYFZPTU5TXGd1g5GeqK+ysq2lmo1+cGNZUU1NUVljcH6NmqWtsrKvqJ6Rg3VnXFNOTU9WX2x6iJahq7GysKqhlYh5a19WT01OU1xodYSSnqivsrKtpJmMfnBjWFFNTVFZZHF/jZqlrbKyr6idkYN0Z1xTTk1PVmBseoiWoquxsrCqoZWHeWtfVU9NTlRcaHWEkp6or7KxraSZjH5vY1hRTU1RWWRxf42apa2",
};

const audioSources = {
  ding: baseAudio.bright,
  correct: baseAudio.soft,
  wrong: baseAudio.bright,
  combo: baseAudio.soft,
  feed: baseAudio.bright,
};

const ROUTES = ["/", "/grammar", "/words", "/pet"];
const TEXTBOOK_ROUTES = ["/import", "/library", "/book", "/reader"];
let luckyBubbleTimeout = null;

function createElement(tag, props = {}, ...children) {
  const element = document.createElement(tag);
  const safeProps = props || {};
  const { className, dataset, style, html, onClick, onChange, onInput, onSubmit, value, ...rest } = safeProps;
  if (className) element.className = className;
  if (dataset) Object.assign(element.dataset, dataset);
  if (style) Object.assign(element.style, style);
  if (html !== undefined) element.innerHTML = html;
  if (onClick) element.addEventListener("click", onClick);
  if (onChange) element.addEventListener("change", onChange);
  if (onInput) element.addEventListener("input", onInput);
  if (onSubmit) element.addEventListener("submit", onSubmit);
  Object.entries(rest).forEach(([key, val]) => {
    if (val === undefined || val === null) return;
    if (key === "disabled" && !val) return;
    element.setAttribute(key, val === true ? "" : val);
  });
  children
    .flat()
    .filter((child) => child !== undefined && child !== null && child !== false && child !== true)
    .forEach((child) => {
      if (typeof child === "string") element.appendChild(document.createTextNode(child));
      else element.appendChild(child);
    });
  if (tag === "select" && value !== undefined && value !== null) element.value = value;
  else if ((tag === "input" || tag === "textarea") && value !== undefined) element.value = value;
  return element;
}

function shuffle(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

const GRAMMAR_QUIZ_COUNT = 10;

function normalizeToTenQuestions(questions) {
  if (!questions || questions.length === 0) return [];
  let list = [...questions];
  while (list.length < GRAMMAR_QUIZ_COUNT) {
    list = list.concat(questions.map((q) => ({ ...q })));
  }
  return shuffle(list).slice(0, GRAMMAR_QUIZ_COUNT);
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function deepMerge(target, source) {
  Object.entries(source || {}).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      target[key] = [...value];
    } else if (value && typeof value === "object") {
      if (!target[key]) target[key] = {};
      deepMerge(target[key], value);
    } else {
      target[key] = value;
    }
  });
}

function loadState() {
  const stored = localStorage.getItem(STORAGE_KEY);
  const base = structuredClone(defaultUserData);
  if (stored) {
    try {
      deepMerge(base, JSON.parse(stored));
    } catch (error) {
      console.warn("Failed to parse saved data, using defaults.", error);
    }
  }
  if (!base.progress.words.categories) base.progress.words.categories = {};
  if (!base.progress.words.recent) base.progress.words.recent = [];
  if (!base.pet.accessories) base.pet.accessories = [];
  return base;
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function todayString() {
  return new Date().toISOString().slice(0, 10);
}

function formatPercent(value) {
  return `${Math.round(value * 100)}%`;
}

function pickRandom(arr = []) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function playFx(key, { volume = 0.9 } = {}) {
  if (!audioSources[key]) return;
  const audio = new Audio(audioSources[key]);
  audio.volume = volume;
  audio.play().catch(() => {});
}

function speakLucky(text, mood = "default", duration = 4200) {
  luckyBubbleText.textContent = text;
  luckyBubble.classList.remove("hidden");
  luckyAssistant.dataset.mood = mood;
  if (luckyBubbleTimeout) clearTimeout(luckyBubbleTimeout);
  luckyBubbleTimeout = setTimeout(() => {
    luckyBubble.classList.add("hidden");
    luckyAssistant.dataset.mood = "default";
  }, duration);
}

const LuckyApp = {
  state: loadState(),
  currentRoute: "/",
  sessions: {
    words: {
      category: categoryOrder[0],
      grade: 1,
      source: "category",
      storyLevelId: null,
      targetWord: null,
      attempt: [],
      combo: 0,
    },
    grammar: {
      grade: 1,
      source: "grade",
      storyLevelId: null,
    },
  },
  modalNode: null,

  init() {
    this.syncStreak();
    this.bindLuckyAssistant();
    this.handleHashChange();
    window.addEventListener("hashchange", () => this.handleHashChange());
    initAiChat(createElement, this);
    speakLucky("嗨，我是Lucky！一起冒险学英语吧~", "happy");
  },

  syncStreak() {
    const today = todayString();
    const last = this.state.lastStudyDate;
    const diff = Math.floor((new Date(today) - new Date(last || today)) / 86400000);
    if (diff === 1) {
      this.state.streakDays += 1;
    } else if (diff > 1) {
      this.state.streakDays = 1;
    }
    this.state.lastStudyDate = today;
    saveState(this.state);
  },

  bindLuckyAssistant() {
    const LUCKY_POS_KEY = "luckyAssistantPos";
    const DRAG_THRESHOLD = 5;

    function loadLuckyPos() {
      try {
        const s = localStorage.getItem(LUCKY_POS_KEY);
        if (s) {
          const p = JSON.parse(s);
          if (typeof p.left === "number" && typeof p.bottom === "number") return p;
        }
      } catch {}
      return null;
    }

    function saveLuckyPos(left, bottom) {
      try {
        localStorage.setItem(LUCKY_POS_KEY, JSON.stringify({ left, bottom }));
      } catch {}
    }

    function applyLuckyPos(pos) {
      if (pos) {
        luckyAssistant.style.left = pos.left + "px";
        luckyAssistant.style.right = "auto";
        luckyAssistant.style.bottom = pos.bottom + "px";
        luckyAssistant.dataset.draggable = "1";
      } else {
        luckyAssistant.style.left = "";
        luckyAssistant.style.right = "";
        luckyAssistant.style.bottom = "";
        luckyAssistant.removeAttribute("data-draggable");
      }
    }

    applyLuckyPos(loadLuckyPos());

    let dragStart = null;
    let justDragged = false;

    const onMove = (e) => {
      if (!dragStart) return;
      const dx = e.clientX - dragStart.x;
      const dy = dragStart.y - e.clientY;
      if (!dragStart.moved && (Math.abs(dx) > DRAG_THRESHOLD || Math.abs(dy) > DRAG_THRESHOLD)) {
        dragStart.moved = true;
      }
      if (dragStart.moved) {
        let newLeft = dragStart.left + dx;
        let newBottom = dragStart.bottom + dy;
        const rect = luckyAssistant.getBoundingClientRect();
        newLeft = clamp(newLeft, 0, window.innerWidth - rect.width);
        newBottom = clamp(newBottom, 0, window.innerHeight - rect.height);
        luckyAssistant.style.left = newLeft + "px";
        luckyAssistant.style.right = "auto";
        luckyAssistant.style.bottom = newBottom + "px";
        luckyAssistant.dataset.draggable = "1";
      }
    };

    const onUp = () => {
      if (!dragStart) return;
      if (dragStart.moved) {
        const rect = luckyAssistant.getBoundingClientRect();
        const left = Math.round(parseFloat(luckyAssistant.style.left) || 0);
        const bottom = Math.round(parseFloat(luckyAssistant.style.bottom) || 16);
        saveLuckyPos(left, bottom);
        playFx("ding");
        justDragged = true;
        setTimeout(() => { justDragged = false; }, 50);
      }
      dragStart = null;
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseup", onUp);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };

    luckyAvatar.addEventListener("mousedown", (e) => {
      if (e.button !== 0) return;
      const rect = luckyAssistant.getBoundingClientRect();
      const pos = loadLuckyPos();
      const left = pos ? pos.left : window.innerWidth - rect.width - 16;
      const bottom = pos ? pos.bottom : 16;
      dragStart = { x: e.clientX, y: e.clientY, left, bottom, moved: false };
      document.addEventListener("mousemove", onMove);
      document.addEventListener("mouseup", onUp);
      document.body.style.cursor = "grabbing";
      document.body.style.userSelect = "none";
    });

    luckyButton.addEventListener("click", () => {
      if (justDragged) return;
      playFx("ding");
      bounceElement(luckyAvatar);
      speakLucky(pickRandom(["嘿嘿~ 想我了吗？", "拍拍我，就有好运！", "Lucky随时准备帮忙！"]), "happy");
    });
  },

  handleHashChange() {
    const raw = (window.location.hash || "#").replace("#", "").trim() || "/";
    const path = raw.split("/").filter(Boolean);
    const first = path[0] || "";
    if (first === "import" || first === "library" || first === "book" || first === "reader" || first === "story") {
      this.currentRoute = "/" + first;
      if (first === "reader") {
        this.readerBookId = path[1] || null;
        this.readerUnitId = path[2] || "1";
      } else if (first === "book") {
        this.readerBookId = path[1] || null;
      }
    } else if (ROUTES.includes("/" + first) || (first === "" && path.length === 0)) {
      this.currentRoute = first ? "/" + first : "/";
    } else {
      this.currentRoute = "/";
    }
    this.render();
  },

  render() {
    if (TEXTBOOK_ROUTES.includes(this.currentRoute)) {
      document.body.classList.add("on-textbook-page");
    } else {
      document.body.classList.remove("on-textbook-page");
    }
    stopAllAnimations();
    appRoot.innerHTML = "";
    appRoot.appendChild(this.renderHeader());
    const container = createElement(
      "main",
      { className: "mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 pb-28 pt-8 md:pt-12 lg:flex-row lg:items-start" }
    );
    container.appendChild(this.renderRoute());
    if (!TEXTBOOK_ROUTES.includes(this.currentRoute)) {
      container.appendChild(this.renderSidebar());
    }
    appRoot.appendChild(container);
    appRoot.appendChild(this.renderBottomNav());
    transitionPage(container);
    this.updateLuckyAppearance();
    this.refreshAiChat?.();
  },

  renderHeader() {
    const header = createElement(
      "header",
      { className: "sticky top-0 z-20 flex items-center justify-between border-b border-white/40 bg-white/80 px-4 py-3 backdrop-blur-lg md:rounded-b-3xl md:border md:shadow-lg" }
    );
    const logo = createElement(
      "div",
      { className: "flex items-center gap-3 text-xl font-bold text-sunshine" },
      createElement("div", { className: "flex h-12 w-12 items-center justify-center rounded-2xl bg-lemon shadow-playful" }, "L"),
      createElement("div", null, "Lucky英语乐园")
    );
    const nav = createElement("nav", { className: "hidden items-center gap-4 text-sm font-semibold text-slate-500 md:flex" });
    ROUTES.forEach((path) => {
      const label =
        path === "/"
          ? "首页"
          : path === "/grammar"
          ? "学语法"
          : path === "/words"
          ? "记单词"
          : "我的小屋";
      nav.appendChild(
        createElement(
          "button",
          {
            className: `rounded-full px-4 py-2 transition ${
              this.currentRoute === path ? "bg-sunshine/90 text-white shadow" : "hover:bg-white/70"
            }`,
            onClick: () => {
              window.location.hash = path;
            },
          },
          label
        )
      );
    });
    const rateControl = createElement(
      "label",
      { className: "hidden items-center gap-2 rounded-full bg-white/80 px-3 py-2 text-xs text-slate-500 shadow md:flex" },
      "语速",
      createElement("input", {
        type: "range",
        min: "0.8",
        max: "1.2",
        step: "0.05",
        value: getSpeechRate(),
        onChange: (event) => setSpeechRate(parseFloat(event.target.value)),
      })
    );
    const wallet = createElement(
      "div",
      { className: "coin-wallet relative flex items-center gap-2 rounded-2xl bg-white/80 px-3 py-2 text-sm font-semibold text-slate-700 shadow" },
      createElement("span", { className: "text-lg text-amber-500" }, "★"),
      createElement("span", null, `${this.state.coins} 金币`)
    );
    header.append(logo, nav, createElement("div", { className: "flex items-center gap-4" }, rateControl, wallet));
    return header;
  },

  renderBottomNav() {
    const nav = createElement("div", { className: "bottom-nav" });
    ROUTES.forEach((path) => {
      const label =
        path === "/"
          ? "首页"
          : path === "/grammar"
          ? "语法"
          : path === "/words"
          ? "单词"
          : "小屋";
      nav.appendChild(
        createElement(
          "button",
          {
            className: `rounded-2xl px-4 py-3 text-sm font-semibold ${
              this.currentRoute === path ? "bg-sunshine text-white shadow" : "bg-white/70 text-slate-600"
            }`,
            onClick: () => {
              window.location.hash = path;
            },
          },
          label
        )
      );
    });
    return nav;
  },

  renderSidebar() {
    return createElement(
      "aside",
      { className: "glass-panel w-full rounded-3xl p-6 shadow-lg lg:max-w-sm" },
      createElement("h3", { className: "mb-4 text-lg font-bold text-slate-700" }, "今日任务 & 亲密度"),
      this.renderProgressCard(),
      createElement("div", { className: "mt-6 h-px bg-white/70" }),
      createElement(
        "div",
        { className: "mt-6 flex flex-col gap-3 text-sm text-slate-600" },
        createElement(
          "div",
          { className: "flex items-center justify-between" },
          createElement("span", null, "亲密值"),
          createElement("strong", { className: "text-sunshine" }, `${this.state.pet.intimacy}/100`)
        ),
        createElement("div", { className: "h-3 rounded-full bg-slate-200" }, [
          createElement("div", {
            className: "h-full rounded-full bg-sunshine transition-all",
            style: { width: formatPercent(this.state.pet.intimacy / 100) },
          }),
        ]),
        createElement("p", { className: "text-xs text-slate-400" }, "多学习、多喂食，就能提升与Lucky的亲密度哦～")
      )
    );
  },

  renderProgressCard() {
    const mastered = this.state.progress.words.mastered || 0;
    const completed = Object.values(this.state.progress.grammar || {}).filter((item) => item?.completed).length;
    return createElement(
      "div",
      { className: "rounded-3xl border border-white/70 bg-gradient-to-br from-sky to-meadow/60 p-5 text-white shadow-md" },
      createElement("p", { className: "text-sm uppercase tracking-widest text-white/70" }, "今日成就"),
      createElement(
        "div",
        { className: "mt-3 flex items-center justify-between text-3xl font-black" },
        createElement("span", null, `${mastered}`),
        createElement("span", { className: "text-sm font-semibold text-white/80" }, "单词掌握")
      ),
      createElement(
        "div",
        { className: "mt-4 flex items-center justify-between text-lg font-semibold" },
        createElement("span", null, `${completed}`),
        createElement("span", { className: "text-sm text-white/80" }, "语法点完成")
      )
    );
  },

  renderRoute() {
    switch (this.currentRoute) {
      case "/grammar":
        return this.renderGrammarPage();
      case "/words":
        return this.renderWordsPage();
      case "/pet":
        return this.renderPetPage();
      case "/import":
        return renderImportPage(createElement, this);
      case "/library":
        if (this.textbookBooks === undefined && !this.textbookBooksLoading) {
          this.textbookBooksLoading = true;
          loadBooks().then((books) => {
            this.textbookBooks = books;
            this.textbookBooksLoading = false;
            this.render();
          });
        }
        return renderLibraryPage(createElement, this);
      case "/book":
        if (this.readerBookId && (!this.textbookCurrentBook || this.textbookCurrentBook.id !== this.readerBookId)) {
          BookStorage.getBook(this.readerBookId).then((book) => {
            this.textbookCurrentBook = book;
            this.render();
          });
          return createElement("section", { className: "flex-1" }, createElement("p", { className: "text-slate-600" }, "加载中…"));
        }
        return renderBookUnitsPage(createElement, this, this.readerBookId || "");
      case "/reader":
        if (this.readerBookId && (!this.textbookCurrentBook || this.textbookCurrentBook.id !== this.readerBookId)) {
          BookStorage.getBook(this.readerBookId).then((book) => {
            this.textbookCurrentBook = book;
            this.render();
          });
        }
        return renderReaderPage(createElement, this, this.readerBookId || "", this.readerUnitId || "1");
      case "/story":
        return renderStoryPage(createElement, this);
      default:
        return this.renderHomePage();
    }
  },

  renderHomePage() {
    const cards = [
      { title: "学语法", path: "/grammar", color: "bg-sky", emoji: "🎯", desc: "跟着Lucky掌握关键语法" },
      { title: "记单词", path: "/words", color: "bg-lemon", emoji: "🎮", desc: "拼写闯关，连击拿金币" },
      { title: "剧情闯关", path: "/story", color: "bg-meadow", emoji: "📜", desc: "闽教版单元剧情：字母热身、场景、Boss、自评" },
      { title: "我的小屋", path: "/pet", color: "bg-strawberry", emoji: "🏠", desc: "喂养Lucky，装扮小屋" },
      { title: "导入教科书", path: "/import", color: "bg-meadow", emoji: "📖", desc: "导入整本PDF课本，按单元学习" },
      { title: "我的书架", path: "/library", color: "bg-sky", emoji: "📚", desc: "管理已导入的课本与学习进度" },
    ];
    return createElement(
      "section",
      { className: "flex flex-1 flex-col gap-6" },
      createElement(
        "div",
        { className: "glass-panel rounded-3xl p-6 shadow-lg md:p-10" },
        createElement("h1", { className: "text-4xl font-black text-sunshine" }, "Lucky带你玩转英语"),
        createElement(
          "p",
          { className: "mt-3 text-lg text-slate-600" },
          "明亮的世界、可爱的动画、触手可及的语音朗读——今天也和Lucky继续冒险吧！"
        ),
        createElement(
          "div",
          { className: "mt-6 flex flex-wrap gap-4" },
          cards.map((card) =>
            createElement(
              "button",
              {
                className: `entrance-card card-inner flex-1 rounded-3xl ${card.color} bg-opacity-80 p-6 text-left text-white shadow-lg`,
                onClick: () => {
                  window.location.hash = card.path;
                },
              },
              createElement("div", { className: "text-4xl" }, card.emoji),
              createElement("h3", { className: "mt-4 text-2xl font-bold" }, card.title),
              createElement("p", { className: "mt-2 text-sm text-white/80" }, card.desc)
            )
          )
        )
      ),
      createElement(
        "div",
        { className: "rounded-3xl border border-dashed border-sunshine/40 bg-white/80 p-6 shadow" },
        createElement(
          "div",
          { className: "flex items-center justify-between text-slate-600" },
          createElement(
            "div",
            null,
            createElement("p", { className: "text-sm uppercase tracking-wide text-slate-400" }, "连续学习"),
            createElement("p", { className: "text-3xl font-black text-sunshine" }, `${this.state.streakDays} 天`)
          ),
          createElement(
            "button",
            {
              className: "btn-playful bg-sunshine px-4 py-3 text-white",
              onClick: () => speakLucky("坚持最棒啦！Lucky送你金币奖励～", "happy"),
            },
            "继续加油"
          )
        )
      )
    );
  },

  getGrammarLessonsFromLevel(level) {
    if (!level?.grammarLayers) return [];
    const layers = level.grammarLayers;
    const levelId = level.id;
    const lessons = [];
    if (layers.basic) {
      const b = layers.basic;
      const exList = (b.examples || []).map((e) => String(e));
      const basicQuestions = [];
      exList.forEach((correct, idx) => {
        const options = [correct];
        exList.forEach((o, i) => {
          if (i !== idx && o !== correct && !options.includes(o) && options.length < 4) options.push(o);
        });
        if (options.length >= 2) {
          const shuffled = shuffle([...options]);
          basicQuestions.push({
            q: "选正确的句子：",
            options: shuffled,
            answer: shuffled.indexOf(correct),
          });
        }
      });
      lessons.push({
        id: `story-${levelId}-basic`,
        title: b.title || "基础句型",
        rule: b.pattern || "",
        examples: exList.map((en) => ({ en, cn: "", highlight: "" })),
        questions: basicQuestions,
      });
    }
    if (layers.variations) {
      const v = layers.variations;
      const items = v.items || [];
      const variationQuestions = [];
      items.forEach((item, idx) => {
        const correct = item.form;
        const options = [correct];
        items.forEach((o, i) => {
          if (i !== idx && o.form !== correct && !options.includes(o.form) && options.length < 4) options.push(o.form);
        });
        if (options.length >= 2) {
          const shuffled = shuffle([...options]);
          variationQuestions.push({
            q: "选正确的句型（" + (item.note || "") + "）：",
            options: shuffled,
            answer: shuffled.indexOf(correct),
          });
        }
      });
      lessons.push({
        id: `story-${levelId}-variations`,
        title: v.title || "句型变化",
        rule: (items || []).map((i) => i.form + " — " + i.note).join("；") || "",
        examples: items.map((i) => ({ en: i.form, cn: i.note, highlight: "" })),
        questions: variationQuestions,
      });
    }
    if (layers.questions) {
      const q = layers.questions;
      const ask = q.ask || [];
      const answer = q.answer || [];
      const quizQuestions = [];
      const len = Math.min(ask.length, answer.length);
      for (let i = 0; i < len; i++) {
        const correct = answer[i];
        const options = [correct];
        for (let j = 1; j < len && options.length < 4; j++) {
          const other = answer[(i + j) % len];
          if (other && other !== correct && !options.includes(other)) options.push(other);
        }
        while (options.length < 2 && answer.length > options.length) {
          const other = answer[options.length % answer.length];
          if (other && !options.includes(other)) options.push(other);
        }
        const shuffled = shuffle([...options]);
        const correctIndex = shuffled.indexOf(correct);
        quizQuestions.push({
          q: "问句「" + ask[i] + "」的合适答句是？",
          options: shuffled,
          answer: correctIndex,
        });
      }
      lessons.push({
        id: `story-${levelId}-questions`,
        title: q.title || "问与答",
        rule: (q.ask || []).slice(0, 2).join(" / ") + " …",
        examples: ask.slice(0, 4).map((en, i) => ({ en, cn: answer[i] || "", highlight: "" })),
        questions: quizQuestions,
      });
    }
    if (layers.commonErrors && layers.commonErrors.length > 0) {
      const errs = layers.commonErrors;
      lessons.push({
        id: `story-${levelId}-commonErrors`,
        title: "常见错误",
        rule: errs.map((e) => e.rule).join("；") || "选正确写法。",
        examples: errs.map((e) => ({ en: e.correction, cn: e.rule, highlight: "" })),
        questions: errs.map((e) => ({
          q: "选正确写法：" + e.error,
          options: [e.error, e.correction],
          answer: 1,
        })),
      });
    }
    if (layers.contrasts) {
      const c = layers.contrasts;
      const parts = [];
      Object.entries(c).forEach(([k, v]) => {
        if (k === "title") return;
        if (typeof v === "object" && v !== null) {
          Object.entries(v).forEach(([k2, v2]) => parts.push(k2 + ": " + v2));
        }
      });
      const contrastQuestions = [];
      parts.slice(0, 4).forEach((correct, idx) => {
        const options = [correct];
        parts.forEach((p, i) => {
          if (p !== correct && !options.includes(p) && options.length < 4) options.push(p);
        });
        if (options.length >= 2) {
          const shuffled = shuffle([...options]);
          contrastQuestions.push({
            q: "选正确的辨析：",
            options: shuffled,
            answer: shuffled.indexOf(correct),
          });
        }
      });
      lessons.push({
        id: `story-${levelId}-contrasts`,
        title: c.title || "对比辨析",
        rule: parts.join("；") || "",
        examples: parts.slice(0, 6).map((en) => ({ en, cn: "", highlight: "" })),
        questions: contrastQuestions,
      });
    }
    return lessons;
  },

  getGrammarLessonsForPractice() {
    const { source, storyLevelId, grade } = this.sessions.grammar;
    if (source === "story" && storyLevelId) {
      const level = getStoryLevel(storyLevelId);
      return this.getGrammarLessonsFromLevel(level);
    }
    return grammarData[grade] || [];
  },

  renderGrammarPage() {
    const grades = [1, 2, 3, 4, 5, 6];
    const currentGrade = this.sessions.grammar.grade;
    const { source, storyLevelId } = this.sessions.grammar;
    const lessons = this.getGrammarLessonsForPractice();
    const semLabel = (id) => (id?.startsWith("3a") ? "三上" : id?.startsWith("4a") ? "四上" : id?.startsWith("4b") ? "四下" : "");
    const sourceRow = createElement(
      "div",
      { className: "mb-3 flex items-center gap-2 text-sm" },
      createElement("span", { className: "text-slate-500" }, "学习来源："),
      createElement(
        "button",
        {
          className: `pill px-3 py-1.5 text-sm font-medium ${source === "grade" ? "bg-sunshine/20 text-sunshine" : "bg-white/80 text-slate-500"}`,
          onClick: () => {
            this.sessions.grammar.source = "grade";
            this.sessions.grammar.storyLevelId = null;
            this.render();
          },
        },
        "按难度"
      ),
      createElement(
        "button",
        {
          className: `pill px-3 py-1.5 text-sm font-medium ${source === "story" ? "bg-sunshine/20 text-sunshine" : "bg-white/80 text-slate-500"}`,
          onClick: () => {
            this.sessions.grammar.source = "story";
            if (!storyLevelId) this.sessions.grammar.storyLevelId = storyLevels[0]?.id ?? null;
            this.render();
          },
        },
        "剧情闯关"
      )
    );
    const levelSelector =
      source === "story"
        ? createElement(
            "div",
            { className: "mt-2 mb-4 flex flex-wrap items-center gap-2" },
            createElement("span", { className: "text-sm text-slate-500" }, "年级单元："),
            ...storyLevels.map((level) =>
              createElement(
                "button",
                {
                  className: `pill snap-start px-3 py-1.5 text-sm font-medium ${
                    storyLevelId === level.id ? "bg-sunshine/20 text-sunshine" : "bg-white/80 text-slate-500"
                  }`,
                  onClick: () => {
                    this.sessions.grammar.storyLevelId = level.id;
                    this.render();
                  },
                },
                `${semLabel(level.id)} U${level.unit}`
              )
            )
          )
        : null;
    const tabs =
      source === "grade"
        ? createElement(
            "div",
            { className: "grade-tabs mb-4 flex gap-3 overflow-x-auto pb-4" },
            grades.map((grade) =>
              createElement(
                "button",
                {
                  className: `pill whitespace-nowrap px-5 py-2 font-semibold ${
                    grade === currentGrade ? "active bg-sunshine text-white" : "bg-white/80"
                  }`,
                  onClick: () => {
                    this.sessions.grammar.grade = grade;
                    this.render();
                  },
                },
                `G${grade}`
              )
            )
          )
        : null;
    const cards = createElement(
      "div",
      { className: "grid gap-4 md:grid-cols-2" },
      lessons.map((lesson) => {
        const progress = this.state.progress.grammar?.[lesson.id];
        return createElement(
          "button",
          {
            className: "grammar-card rounded-3xl border border-white/60 bg-white/90 p-5 text-left shadow",
            onClick: () => this.openGrammarModal(currentGrade, lesson),
          },
          createElement(
            "div",
            { className: "flex items-center justify-between text-slate-500" },
            createElement("span", { className: "text-sm font-semibold" }, lesson.title),
            progress?.completed
              ? createElement("span", { className: "text-xs font-bold text-meadow" }, "已完成")
              : createElement("span", { className: "text-xs text-slate-400" }, "待学习")
          ),
          createElement(
            "p",
            { className: "mt-2 text-sm text-slate-600" },
            lesson.rule.length > 60 ? `${lesson.rule.slice(0, 60)}…` : lesson.rule
          )
        );
      })
    );
    return createElement(
      "section",
      { className: "glass-panel flex-1 rounded-3xl p-6 shadow-lg" },
      createElement("h2", { className: "text-2xl font-bold text-slate-700" }, "语法冒险"),
      createElement("p", { className: "mt-1 text-sm text-slate-500" }, "点击卡片，Lucky会带你听讲解、做练习、撒花庆祝！"),
      sourceRow,
      levelSelector,
      tabs,
      cards
    );
  },

  renderWordsPage() {
    const { source, storyLevelId } = this.sessions.words;
    const sourceRow = createElement(
      "div",
      { className: "mb-3 flex items-center gap-2 text-sm" },
      createElement("span", { className: "text-slate-500" }, "词库来源："),
      createElement(
        "button",
        {
          className: `pill px-3 py-1.5 text-sm font-medium ${source === "category" ? "bg-sunshine/20 text-sunshine" : "bg-white/80 text-slate-500"}`,
          onClick: () => {
            this.sessions.words.source = "category";
            this.sessions.words.storyLevelId = null;
            this.sessions.words.targetWord = null;
            this.sessions.words.attempt = [];
            this.sessions.words.combo = 0;
            this.render();
          },
        },
        "分类词库"
      ),
      createElement(
        "button",
        {
          className: `pill px-3 py-1.5 text-sm font-medium ${source === "story" ? "bg-sunshine/20 text-sunshine" : "bg-white/80 text-slate-500"}`,
          onClick: () => {
            this.sessions.words.source = "story";
            if (!storyLevelId) this.sessions.words.storyLevelId = storyLevels[0]?.id ?? null;
            this.sessions.words.targetWord = null;
            this.sessions.words.attempt = [];
            this.sessions.words.combo = 0;
            this.render();
          },
        },
        "剧情闯关"
      )
    );
    const semLabel = (id) => (id?.startsWith("3a") ? "三上" : id?.startsWith("4a") ? "四上" : id?.startsWith("4b") ? "四下" : "");
    const levelSelector =
      source === "story"
        ? createElement(
            "div",
            { className: "mt-2 flex flex-wrap items-center gap-2" },
            createElement("span", { className: "text-sm text-slate-500" }, "年级单元："),
            ...storyLevels.map((level) =>
              createElement(
                "button",
                {
                  className: `pill snap-start px-3 py-1.5 text-sm font-medium ${
                    storyLevelId === level.id ? "bg-sunshine/20 text-sunshine" : "bg-white/80 text-slate-500"
                  }`,
                  onClick: () => {
                    this.sessions.words.storyLevelId = level.id;
                    this.sessions.words.targetWord = null;
                    this.sessions.words.attempt = [];
                    this.sessions.words.combo = 0;
                    this.render();
                  },
                },
                `${semLabel(level.id)} U${level.unit}`
              )
            )
          )
        : null;
    const categoryNav =
      source === "category"
        ? createElement(
            "div",
            { className: "flex snap-x gap-3 overflow-x-auto pb-2" },
            categoryOrder.map((category) =>
              createElement(
                "button",
                {
                  className: `pill snap-start bg-white/80 px-4 py-2 text-sm font-semibold ${
                    this.sessions.words.category === category ? "active text-sunshine" : "text-slate-500"
                  }`,
                  onClick: () => {
                    this.sessions.words.category = category;
                    this.sessions.words.combo = 0;
                    this.sessions.words.attempt = [];
                    this.sessions.words.targetWord = null;
                    this.render();
                  },
                },
                `${wordBank[category].icon} ${wordBank[category].name}`
              )
            )
          )
        : null;
    const gradeFilter =
      source === "category"
        ? createElement(
            "div",
            { className: "mt-4 flex items-center gap-3 text-sm text-slate-500" },
            "难度：",
            createElement("input", {
              type: "range",
              min: "1",
              max: "6",
              value: this.sessions.words.grade,
              onChange: (event) => {
                this.sessions.words.grade = parseInt(event.target.value, 10);
                this.sessions.words.targetWord = null;
                this.render();
              },
            }),
            createElement("span", { className: "rounded-full bg-sunshine/10 px-2 py-1 text-sunshine" }, `G${this.sessions.words.grade}`)
          )
        : null;
    return createElement(
      "section",
      { className: "glass-panel flex-1 rounded-3xl p-6 shadow-lg" },
      createElement("h2", { className: "text-2xl font-bold text-slate-700" }, "单词连击"),
      createElement("p", { className: "mt-1 text-sm text-slate-500" }, "听发音、看图意、拼字母。连续答对还有闪光金币奖励！"),
      sourceRow,
      levelSelector,
      categoryNav,
      gradeFilter,
      this.renderWordPracticeCard()
    );
  },

  renderWordPracticeCard() {
    const word = this.pickWord();
    const displaySlots = word.en.split("").map((char, index) => {
      const filled = this.sessions.words.attempt[index];
      const state =
        filled === undefined
          ? ""
          : filled.toLowerCase() === char.toLowerCase()
          ? "word-slot filled"
          : "word-slot incorrect";
      return createElement(
        "span",
        { className: `word-slot ${state}` },
        filled !== undefined ? filled.toUpperCase() : ""
      );
    });
    const keyboardLetters = this.buildKeyboard(word.en);
    const keyboard = createElement(
      "div",
      { className: "keyboard-grid mt-5" },
      keyboardLetters.map((letter) =>
        createElement(
          "button",
          {
            className: "btn-playful bg-white px-3 py-2 font-semibold text-slate-600",
            onClick: () => this.handleLetterInput(letter),
          },
          letter.toUpperCase()
        )
      )
    );
    keyboard.append(
      createElement(
        "button",
        {
          className: "btn-playful bg-strawberry/80 px-3 py-2 font-semibold text-white",
          onClick: () => {
            this.sessions.words.attempt.pop();
            this.render();
          },
        },
        "退格"
      )
    );
    keyboard.append(
      createElement(
        "button",
        {
          className: "btn-playful bg-slate-200 px-3 py-2 font-semibold text-slate-700",
          onClick: () => {
            this.sessions.words.attempt = [];
            this.render();
          },
        },
        "清空"
      )
    );
    return createElement(
      "div",
      { className: "mt-6 rounded-3xl border border-white/60 bg-white/90 p-5 shadow-inner" },
      createElement(
        "div",
        { className: "flex flex-col items-center gap-3 text-center" },
        createElement("div", { className: "text-6xl" }, word.emoji || "✨"),
        createElement("p", { className: "text-lg font-semibold text-slate-600" }, word.cn),
        createElement("p", { className: "text-sm text-slate-400" }, word.phonetic || ""),
        createElement("div", { className: "mt-3 flex flex-wrap justify-center gap-2" }, displaySlots),
        createElement(
          "div",
          { className: "mt-4 flex gap-3" },
          createElement(
            "button",
            { className: "btn-playful bg-sky px-4 py-2 text-white", onClick: () => playText(word.en) },
            "再听一次"
          ),
          createElement(
            "button",
            { className: "btn-playful bg-meadow px-4 py-2 text-white", onClick: () => playText(word.cn, "zh-CN") },
            "听中文"
          )
        ),
        createElement("p", { className: "mt-3 text-xs text-slate-400" }, `连击：${this.sessions.words.combo} 次`)
      ),
      keyboard
    );
  },

  renderPetPage() {
    const level = this.state.pet.level;
    const petImage =
      level <= 10 ? "assets/images/lucky_lv1.svg" : level <= 30 ? "assets/images/lucky_lv2.svg" : "assets/images/lucky_lv3.svg";
    const accessories = this.state.pet.accessories || [];
    const recent = this.state.progress.words.recent || [];
    const accessorySpans = accessories
      .map((id) => shopAccessories.find((a) => a.id === id))
      .filter(Boolean)
      .map((item) => createElement("span", { "aria-label": item.name }, item.icon));
    const petFrameContent = [
      createElement("img", { src: petImage, alt: "Lucky状态", draggable: "false" }),
      accessorySpans.length
        ? createElement("div", { className: "pet-accessories" }, ...accessorySpans)
        : null,
    ].filter(Boolean);
    return createElement(
      "section",
      { className: "glass-panel flex-1 rounded-3xl p-6 shadow-lg" },
      createElement("h2", { className: "text-2xl font-bold text-slate-700" }, "Lucky的小屋"),
      createElement(
        "div",
        { className: "mt-4 flex flex-col gap-6 lg:flex-row" },
        createElement(
          "div",
          { className: "pet-stage flex flex-col items-center gap-4 rounded-3xl bg-gradient-to-br from-white/90 to-meadow/10 p-6 shadow-inner" },
          createElement("div", { className: "pet-frame" }, ...petFrameContent),
          createElement(
            "div",
            { className: "flex w-full justify-between text-sm text-slate-500" },
            ["等级", "经验", "金币"].map((label, index) =>
              createElement(
                "div",
                { className: "flex flex-col items-center gap-1 rounded-2xl bg-white/80 px-4 py-3 shadow" },
                createElement("span", { className: "text-xs uppercase tracking-wide text-slate-400" }, label),
                createElement(
                  "strong",
                  { className: "text-slate-700" },
                  index === 0 ? `Lv.${level}` : index === 1 ? `${this.state.pet.exp} exp` : `${this.state.coins} ★`
                )
              )
            )
          )
        ),
        createElement(
          "div",
          { className: "flex-1 space-y-5" },
          createElement(
            "div",
            { className: "rounded-3xl border border-white/80 bg-white/90 p-4 shadow" },
            createElement("h3", { className: "text-lg font-semibold text-slate-600" }, "互动"),
            createElement(
              "div",
              { className: "mt-3 flex flex-wrap gap-3" },
              createElement("button", { className: "btn-playful bg-lemon px-4 py-2 text-slate-700", onClick: () => this.feedPet() }, "喂食 (+亲密)"),
              createElement("button", { className: "btn-playful bg-sky px-4 py-2 text-white", onClick: () => this.openAccessoryShop() }, "装扮商店"),
              createElement(
                "button",
                {
                  className: "btn-playful bg-strawberry px-4 py-2 text-white",
                  onClick: () => speakLucky("快去学习赚金币，再来打扮我吧！", "think"),
                },
                "打招呼"
              )
            )
          ),
          createElement(
            "div",
            { className: "rounded-3xl border border-white/80 bg-white/90 p-4 text-sm text-slate-600 shadow" },
            createElement("h3", { className: "mb-3 text-lg font-semibold text-slate-600" }, "最近学到"),
            recent.length
              ? recent
                  .slice(0, 6)
                  .map((word) =>
                    createElement(
                      "button",
                      { className: "mr-2 mb-2 rounded-full bg-slate-100 px-4 py-2 font-semibold text-slate-700", onClick: () => playText(word) },
                      word
                    )
                  )
              : "快去记单词，让Lucky记录你的成果吧！"
          ),
          createElement(
            "div",
            { className: "rounded-3xl border border-dashed border-slate-200 bg-white/60 p-4 text-xs text-slate-500" },
            `已拥有配饰：${accessories.length ? accessories.join(", ") : "还没有装扮"}`
          )
        )
      )
    );
  },

  getStoryLevelWordList(level) {
    if (!level) return [];
    const raw = [
      ...(level.vocabulary || []),
      ...(level.vocabularyNetwork?.core || []),
      ...Object.values(level.vocabularyNetwork?.family || {}).flat(),
    ];
    const seen = new Set();
    const list = [];
    for (const en of raw) {
      const key = String(en).toLowerCase().trim();
      if (!key || seen.has(key)) continue;
      seen.add(key);
      const cn = getVocabCn(en, level) || en;
      list.push({ en: en.trim(), cn, phonetic: "", emoji: "✨" });
    }
    return list;
  },

  getWordsForPractice() {
    const { source, storyLevelId, category, grade } = this.sessions.words;
    if (source === "story" && storyLevelId) {
      const level = getStoryLevel(storyLevelId);
      return this.getStoryLevelWordList(level);
    }
    const words = wordBank[category]?.words || [];
    return words.filter((w) => w.grade <= grade);
  },

  pickWord() {
    if (this.sessions.words.targetWord) return this.sessions.words.targetWord;
    const candidates = this.getWordsForPractice();
    if (!candidates.length) {
      const fallback = { en: "hello", cn: "你好", phonetic: "", emoji: "👋" };
      this.sessions.words.targetWord = fallback;
      this.sessions.words.attempt = [];
      return fallback;
    }
    this.sessions.words.targetWord = pickRandom(candidates);
    this.sessions.words.attempt = [];
    return this.sessions.words.targetWord;
  },

  buildKeyboard(word) {
    const letters = word
      .split("")
      .map((letter) => letter.toLowerCase())
      .slice(0, 12);
    const alphabet = "abcdefghijklmnopqrstuvwxyz"
      .split("")
      .filter((letter) => !letters.includes(letter));
    while (letters.length < 12) {
      letters.push(pickRandom(alphabet));
    }
    return shuffle(letters);
  },

  handleLetterInput(letter) {
    const target = this.pickWord().en.toLowerCase();
    if (this.sessions.words.attempt.length >= target.length) return;
    this.sessions.words.attempt.push(letter);
    if (this.sessions.words.attempt.length === target.length) {
      setTimeout(() => this.validateWordAnswer(), 120);
    } else {
      this.render();
    }
  },

  validateWordAnswer() {
    const target = this.pickWord().en.toLowerCase();
    const answer = this.sessions.words.attempt.join("").toLowerCase();
    if (answer === target) {
      playFx("correct");
      luckyCelebrate(luckyAvatar);
      sparkleConfetti();
      this.sessions.words.combo += 1;
      if (this.sessions.words.combo % 5 === 0) {
        triggerComboEffect(this.sessions.words.combo);
        playFx("combo");
        this.state.coins += 10;
      } else {
        this.state.coins += 5;
      }
      this.addRecentWord(target);
      this.rewardProgress({ exp: 15, intimacy: 2 });
      speakLucky(`太棒啦！${target} 记住啦！`, "happy");
      this.sessions.words.targetWord = null;
      saveState(this.state);
      this.render();
    } else {
      playFx("wrong");
      luckyThink(luckyAvatar);
      shakeElement(luckyAvatar);
      this.sessions.words.combo = 0;
      speakLucky("好像不太对，再仔细看看提示吧~", "think");
      this.sessions.words.attempt = [];
      this.render();
    }
  },

  rewardProgress({ exp = 0, intimacy = 0, coins = 0 }) {
    this.state.pet.exp += exp;
    this.state.pet.intimacy = clamp(this.state.pet.intimacy + intimacy, 0, 100);
    if (coins) this.state.coins += coins;
    const threshold = 80 + (this.state.pet.level - 1) * 20;
    while (this.state.pet.exp >= threshold) {
      this.state.pet.exp -= threshold;
      this.state.pet.level += 1;
      speakLucky("Level Up！Lucky升级啦！", "happy");
      sparkleConfetti();
    }
  },

  addRecentWord(word) {
    const recent = this.state.progress.words.recent || [];
    recent.unshift(word);
    this.state.progress.words.recent = [...new Set(recent)].slice(0, 8);
    const category =
      this.sessions.words.source === "story" && this.sessions.words.storyLevelId
        ? `story-${this.sessions.words.storyLevelId}`
        : this.sessions.words.category;
    if (!this.state.progress.words.categories[category]) {
      this.state.progress.words.categories[category] = [];
    }
    if (!this.state.progress.words.categories[category].includes(word)) {
      this.state.progress.words.categories[category].push(word);
      this.state.progress.words.mastered += 1;
    }
  },

  feedPet() {
    if (this.state.coins < 5) {
      speakLucky("金币不够啦，先去学习赚金币吧！", "think");
      return;
    }
    this.state.coins -= 5;
    this.rewardProgress({ exp: 8, intimacy: 5 });
    playFx("feed");
    luckyEncourage(luckyAvatar);
    const wallet = document.querySelector(".coin-wallet");
    if (wallet) flyCoins(luckyAvatar, wallet);
    saveState(this.state);
    this.render();
  },

  openAccessoryShop() {
    const shopList = createElement(
      "div",
      { className: "space-y-3" },
      shopAccessories.map((item) => {
        const owned = this.state.pet.accessories?.includes(item.id);
        return createElement(
          "div",
          { className: "flex items-center justify-between rounded-2xl border border-slate-100 bg-white/80 px-4 py-3 text-sm text-slate-600" },
          createElement(
            "div",
            null,
            createElement("div", { className: "font-semibold text-slate-700" }, `${item.icon} ${item.name}`),
            createElement("p", { className: "text-xs text-slate-400" }, item.description)
          ),
          createElement(
            "button",
            {
              className: `btn-playful px-4 py-2 ${
                owned
                  ? "bg-slate-200 text-slate-500"
                  : this.state.coins >= item.price
                  ? "bg-sunshine text-white"
                  : "bg-slate-200 text-slate-500"
              }`,
              disabled: owned || this.state.coins < item.price,
              onClick: () => this.unlockAccessory(item),
            },
            owned ? "已拥有" : `${item.price} ★`
          )
        );
      })
    );
    this.openModal(
      createElement(
        "div",
        { className: "glass-panel w-full max-w-lg rounded-3xl p-6 shadow-xl" },
        createElement("h3", { className: "text-xl font-bold text-slate-700" }, "Lucky装扮店"),
        createElement("p", { className: "mb-4 mt-1 text-sm text-slate-500" }, "购买配饰可永久解锁，Lucky会越来越闪亮！"),
        shopList
      )
    );
  },

  unlockAccessory(item) {
    if (this.state.coins < item.price) {
      speakLucky("金币还不够，再接再厉！", "think");
      return;
    }
    this.state.coins -= item.price;
    this.state.pet.accessories = this.state.pet.accessories || [];
    this.state.pet.accessories.push(item.id);
    saveState(this.state);
    speakLucky(`得到${item.name}啦！好看吗？`, "happy");
    this.render();
    this.openAccessoryShop();
  },

  openGrammarModal(grade, lesson) {
    const examples = createElement(
      "div",
      { className: "space-y-2" },
      lesson.examples.map((example) =>
        createElement(
          "button",
          {
            className: "w-full rounded-2xl bg-slate-100 px-4 py-3 text-left text-slate-600",
            onClick: () => playText(example.en),
          },
          createElement("span", { className: "font-semibold text-sunshine" }, example.highlight || ""),
          ` ${example.en} - ${example.cn}`
        )
      )
    );
    const startButton = createElement(
      "button",
      {
        className: "btn-playful mt-4 w-full bg-sunshine py-3 text-white",
        onClick: () => {
          this.closeModal();
          this.startGrammarQuiz(grade, lesson);
        },
      },
      "明白了，开始练习！"
    );
    this.openModal(
      createElement(
        "div",
        { className: "glass-panel w-full max-w-2xl rounded-3xl p-6 shadow-xl" },
        createElement("h3", { className: "text-2xl font-bold text-slate-700" }, lesson.title),
        createElement("p", { className: "mt-2 text-slate-600" }, lesson.rule),
        createElement("h4", { className: "mt-4 text-sm font-semibold uppercase text-slate-400" }, "例句"),
        examples,
        startButton
      )
    );
  },

  startGrammarQuiz(grade, lesson) {
    if (!lesson.questions || lesson.questions.length === 0) {
      if (!this.state.progress.grammar) this.state.progress.grammar = {};
      this.state.progress.grammar[lesson.id] = { completed: true, score: 100 };
      saveState(this.state);
      this.render();
      this.openModal(
        createElement(
          "div",
          { className: "glass-panel w-full max-w-sm rounded-3xl p-6 text-center shadow-xl" },
          createElement("h3", { className: "text-2xl font-bold text-slate-700" }, "已学习"),
          createElement("p", { className: "mt-2 text-slate-500" }, "本课已标记为已学习～"),
          createElement(
            "button",
            {
              className: "btn-playful mt-4 w-full bg-sunshine py-3 text-white",
              onClick: () => this.closeModal(),
            },
            "好的"
          )
        )
      );
      return;
    }
    const quizQuestions = normalizeToTenQuestions(lesson.questions);
    let current = 0;
    const answers = [];
    const questionNode = createElement("div", { className: "rounded-3xl bg-white/90 p-4 text-slate-700 shadow-inner" });
    const renderQuestion = () => {
      const question = quizQuestions[current];
      questionNode.innerHTML = "";
      questionNode.append(
        createElement("p", { className: "text-lg font-semibold" }, question.q),
        createElement(
          "div",
          { className: "mt-3 grid gap-2" },
          question.options.map((option, index) =>
            createElement(
              "button",
              {
                className: "btn-playful bg-slate-100 px-4 py-2 text-left text-slate-600",
                onClick: () => handleAnswer(index),
              },
              option
            )
          )
        )
      );
    };
    const handleAnswer = (index) => {
      const question = quizQuestions[current];
      const correct = index === question.answer;
      answers.push(correct);
      if (correct) {
        playFx("correct");
        luckyCelebrate(luckyAvatar);
      } else {
        playFx("wrong");
        luckyThink(luckyAvatar);
      }
      current += 1;
      if (current < quizQuestions.length) {
        renderQuestion();
      } else {
        this.finishGrammarQuiz(lesson, answers);
      }
    };
    renderQuestion();
    this.openModal(
      createElement(
        "div",
        { className: "glass-panel w-full max-w-2xl rounded-3xl p-6 shadow-xl" },
        createElement("h3", { className: "text-xl font-bold text-slate-700" }, "练习时间"),
        questionNode
      )
    );
  },

  finishGrammarQuiz(lesson, answers) {
    const score = answers.filter(Boolean).length * (100 / answers.length);
    const result = score >= 80;
    if (!this.state.progress.grammar) this.state.progress.grammar = {};
    this.state.progress.grammar[lesson.id] = { completed: true, score };
    if (result) {
      sparkleConfetti();
      this.state.coins += 10;
      this.rewardProgress({ exp: 18, intimacy: 4 });
      speakLucky("太棒了！语法点已完成～", "happy");
    } else {
      speakLucky("还有进步空间，再试一次吧！", "think");
    }
    saveState(this.state);
    this.render();
    this.openModal(
      createElement(
        "div",
        { className: "glass-panel w-full max-w-sm rounded-3xl p-6 text-center shadow-xl" },
        createElement("h3", { className: "text-2xl font-bold text-slate-700" }, result ? "挑战成功！" : "再接再厉"),
        createElement("p", { className: "mt-2 text-slate-500" }, `本次得分 ${Math.round(score)} 分`),
        createElement(
          "button",
          { className: "btn-playful mt-4 w-full bg-sunshine py-3 text-white", onClick: () => this.closeModal() },
          "继续学习"
        )
      )
    );
  },

  openModal(content) {
    modalRoot.innerHTML = "";
    const backdrop = createElement("div", { className: "modal-backdrop" });
    backdrop.addEventListener("click", () => this.closeModal());
    const container = createElement("div", { className: "modal-content" });
    container.appendChild(content);
    modalRoot.append(backdrop, container);
    modalRoot.classList.remove("hidden");
    this.modalNode = container;
  },

  closeModal() {
    modalRoot.classList.add("hidden");
    modalRoot.innerHTML = "";
    this.modalNode = null;
  },

  updateLuckyAppearance() {
    const level = this.state.pet.level;
    luckyImage.src =
      level <= 10
        ? "assets/images/lucky_lv1.svg"
        : level <= 30
        ? "assets/images/lucky_lv2.svg"
        : "assets/images/lucky_lv3.svg";
    const container = document.getElementById("lucky-accessories");
    if (container) {
      container.innerHTML = "";
      const accessories = this.state.pet.accessories || [];
      accessories.forEach((id) => {
        const item = shopAccessories.find((a) => a.id === id);
        if (item?.icon) {
          const span = document.createElement("span");
          span.textContent = item.icon;
          span.setAttribute("aria-label", item.name);
          container.appendChild(span);
        }
      });
    }
  },
};

try {
  if (appRoot) LuckyApp.init();
  else console.error("Lucky英语乐园: 未找到 #app 容器");
} catch (err) {
  console.error("Lucky英语乐园 启动失败:", err);
  if (appRoot) {
    appRoot.innerHTML =
      '<div style="padding:2rem;text-align:center;max-width:420px;margin:2rem auto;color:#333;font-family:sans-serif">' +
      '<p style="font-size:1.25rem;margin-bottom:1rem;font-weight:bold;color:#c00">加载出错</p>' +
      '<p style="margin-bottom:1rem;line-height:1.6">请尝试用本地服务器打开（在项目目录运行 <code>npx serve</code> 或 <code>python -m http.server 8080</code>）后刷新页面。</p>' +
      '<p style="font-size:0.85rem;color:#666">错误信息已输出到浏览器控制台（F12）。</p>' +
      "</div>";
  }
}
