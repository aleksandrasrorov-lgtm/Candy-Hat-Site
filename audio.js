(() => {
  "use strict";

  if (!("speechSynthesis" in window)) {
    console.warn("Озвучка не поддерживается этим браузером.");
    return;
  }

  const synth = window.speechSynthesis;

  const settings = {
    enabled: localStorage.getItem("candyVoiceEnabled") !== "false",
    volume: Number(localStorage.getItem("candyVoiceVolume") ?? 0.85),
    rate: 1
  };

  const characters = {
    archie: { pitch: 0.75, rate: 0.88 },
    bruno:  { pitch: 0.95, rate: 1.08 },
    lumi:   { pitch: 1.35, rate: 0.94 },
    mira:   { pitch: 1.05, rate: 0.96 },
    toma:   { pitch: 1.22, rate: 1.08 },
    felix:  { pitch: 1.55, rate: 1.12 },
    default:{ pitch: 1, rate: 1 }
  };

  let voices = [];
  let lastText = "";
  let currentCharacter = "default";

  function loadVoices() {
    voices = synth.getVoices();
  }

  loadVoices();
  synth.addEventListener("voiceschanged", loadVoices);

  function russianVoice() {
    return voices.find(v => /^ru(-|$)/i.test(v.lang)) || null;
  }

  function speak(text, character = "default") {
    if (!settings.enabled || !text) return;

    const clean = String(text)
      .replace(/<[^>]*>/g, " ")
      .replace(/[🍬🧙🍫🧚👩‍🍳🎨🐈✨⭐🌷]/gu, " ")
      .replace(/\s+/g, " ")
      .trim();

    if (!clean || clean === lastText) return;

    lastText = clean;
    synth.cancel();

    const profile = characters[character] || characters.default;
    const utterance = new SpeechSynthesisUtterance(clean);

    utterance.lang = "ru-RU";
    utterance.volume = settings.volume;
    utterance.pitch = profile.pitch;
    utterance.rate = profile.rate;

    const voice = russianVoice();
    if (voice) utterance.voice = voice;

    synth.speak(utterance);
  }

  function stop() {
    synth.cancel();
    lastText = "";
  }

  function detectCharacter(title) {
    const t = (title || "").toLowerCase();

    if (t.includes("арчи")) return "archie";
    if (t.includes("бруно")) return "bruno";
    if (t.includes("люми")) return "lumi";
    if (t.includes("мира")) return "mira";
    if (t.includes("тома")) return "toma";
    if (t.includes("феликс")) return "felix";

    return "default";
  }

  function createAudioPanel() {
    if (document.getElementById("candyAudioPanel")) return;

    const panel = document.createElement("section");
    panel.id = "candyAudioPanel";

    panel.innerHTML = `
      <div class="candy-audio-heading">
        <span>🎙️ Голоса королевства</span>
        <button id="candyAudioToggle" type="button"></button>
      </div>

      <div class="candy-audio-volume">
        <label for="candyVolume">Громкость голосов</label>
        <input id="candyVolume" type="range"
          min="0" max="1" step="0.05">
      </div>

      <button id="candyReplay" type="button">
        🔊 Повторить последний диалог
      </button>

      <div class="candy-audio-status" id="candyAudioStatus"></div>
    `;

    document.body.appendChild(panel);

    const style = document.createElement("style");
    style.textContent = `
      #candyAudioPanel {
        position: fixed;
        right: 14px;
        bottom: 14px;
        z-index: 15;
        width: min(290px, calc(100vw - 28px));
        padding: 13px;
        border: 2px solid #ead8e6;
        border-radius: 17px;
        background: #fffaf5;
        box-shadow: 0 7px 28px #59465d25;
        color: #57445d;
        font-family: Nunito, sans-serif;
      }

      .candy-audio-heading {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        font-weight: 800;
      }

      #candyAudioPanel button {
        border: 0;
        border-radius: 10px;
        padding: 8px 11px;
        margin: 5px 0;
        background: #d9c8f3;
        color: #58446a;
        font-weight: 800;
        cursor: pointer;
      }

      #candyAudioToggle {
        background: #eebbd0 !important;
      }

      .candy-audio-volume {
        display: grid;
        gap: 5px;
        margin-top: 9px;
        font-size: 12px;
      }

      .candy-audio-volume input {
        width: 100%;
        accent-color: #bd83aa;
      }

      #candyReplay {
        width: 100%;
        background: #efd39a !important;
      }

      .candy-audio-status {
        min-height: 16px;
        font-size: 11px;
        opacity: .75;
      }

      @media(max-width:520px) {
        #candyAudioPanel {
          right: 8px;
          bottom: 8px;
          width: 220px;
        }
      }
    `;

    document.head.appendChild(style);

    const toggle = document.getElementById("candyAudioToggle");
    const volume = document.getElementById("candyVolume");
    const replay = document.getElementById("candyReplay");

    volume.value = String(settings.volume);

    function updateToggle() {
      toggle.textContent = settings.enabled
        ? "🔊 Включено"
        : "🔇 Выключено";
    }

    updateToggle();

    toggle.addEventListener("click", () => {
      settings.enabled = !settings.enabled;
      localStorage.setItem(
        "candyVoiceEnabled",
        String(settings.enabled)
      );

      if (!settings.enabled) stop();

      updateToggle();
      status(settings.enabled
        ? "Голоса включены"
        : "Озвучка выключена"
      );
    });

    volume.addEventListener("input", () => {
      settings.volume = Number(volume.value);
      localStorage.setItem(
        "candyVoiceVolume",
        String(settings.volume)
      );
    });

    replay.addEventListener("click", () => {
      lastText = "";
      const title = document.getElementById("modalTitle");
      const content = document.getElementById("modalText");

      if (title && content && content.innerText.trim()) {
        speak(content.innerText, detectCharacter(title.innerText));
      } else {
        status("Сначала открой диалог с персонажем.");
      }
    });
  }

  function status(message) {
    const el = document.getElementById("candyAudioStatus");
    if (el) el.textContent = message;
  }

  function watchDialogs() {
    const modal = document.getElementById("modal");
    const title = document.getElementById("modalTitle");
    const content = document.getElementById("modalText");

    if (!modal || !title || !content) return;

    const observer = new MutationObserver(() => {
      const isOpen = getComputedStyle(modal).display !== "none";

      if (!isOpen) {
        stop();
        return;
      }

      const text = content.innerText.trim();
      if (!text) return;

      currentCharacter = detectCharacter(title.innerText);
      speak(text, currentCharacter);
      status("Сейчас говорит: " + (title.innerText || "персонаж"));
    });

    observer.observe(modal, {
      attributes: true,
      attributeFilter: ["style", "class"],
      subtree: true,
      childList: true,
      characterData: true
    });
  }

  function start() {
    createAudioPanel();
    watchDialogs();
    status("Голоса королевства готовы!");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }

  window.CandyAudio = {
    speak,
    stop,
    setEnabled(value) {
      settings.enabled = Boolean(value);
      if (!settings.enabled) stop();
      localStorage.setItem("candyVoiceEnabled", String(settings.enabled));
    }
  };
})();
