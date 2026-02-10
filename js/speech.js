let speechRate = 1;
let englishVoice = null;
let chineseVoice = null;

function prepareVoices() {
  if (!("speechSynthesis" in window)) {
    return;
  }
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) {
    window.speechSynthesis.addEventListener("voiceschanged", () => {
      prepareVoices();
    });
    return;
  }
  englishVoice =
    voices.find((voice) => voice.lang.toLowerCase().includes("en-us")) ||
    voices.find((voice) => voice.lang.toLowerCase().startsWith("en"));
  chineseVoice =
    voices.find((voice) => voice.lang.toLowerCase().includes("zh-cn")) ||
    voices.find((voice) => voice.lang.toLowerCase().startsWith("zh"));
}

export function setSpeechRate(rate) {
  speechRate = Math.min(Math.max(rate, 0.5), 1.5);
}

export function getSpeechRate() {
  return speechRate;
}

export function playText(text, lang = "auto") {
  if (!("speechSynthesis" in window)) {
    console.warn("Speech Synthesis API is not supported in this browser.");
    return Promise.resolve(false);
  }

  if (!englishVoice && !chineseVoice) {
    prepareVoices();
  }

  window.speechSynthesis.cancel();

  return new Promise((resolve) => {
    const utterance = new SpeechSynthesisUtterance(text);

    if (lang === "auto") {
      const hasChinese = /[\u4e00-\u9fa5]/.test(text);
      utterance.lang = hasChinese ? "zh-CN" : "en-US";
    } else {
      utterance.lang = lang;
    }

    if (utterance.lang.startsWith("en") && englishVoice) {
      utterance.voice = englishVoice;
    }

    if (utterance.lang.startsWith("zh") && chineseVoice) {
      utterance.voice = chineseVoice;
    }

    utterance.rate = speechRate;
    utterance.pitch = utterance.lang.startsWith("zh") ? 1.05 : 1;

    utterance.onend = () => resolve(true);
    utterance.onerror = () => resolve(false);

    window.speechSynthesis.speak(utterance);
  });
}

prepareVoices();
