(() => {
  "use strict";

  const STORAGE = "candyKingdomPersonalitiesV1";

  const personalities = {
    kind: {
      name: "Добрый",
      emoji: "😇",
      pitch: 1.08,
      rate: 0.94,
      color: "#e9b5cf",
      lines: [
        "Как же я рад тебя видеть! Добро пожаловать!",
        "Если тебе понадобится помощь, обязательно обращайся.",
        "Вместе мы сможем сделать королевство ещё прекраснее!"
      ]
    },
    evil: {
      name: "Злой",
      emoji: "😈",
      pitch: 0.83,
      rate: 0.91,
      color: "#92718f",
      lines: [
        "Чего тебе? Я не люблю, когда меня отвлекают.",
        "Хм. Посмотрим, заслуживаешь ли ты моего доверия.",
        "Не думай, что всё в этом королевстве так просто."
      ]
    },
    happy: {
      name: "Весёлый",
      emoji: "😁",
      pitch: 1.22,
      rate: 1.08,
      color: "#f1c96e",
      lines: [
        "Ура! Ты пришёл! Сегодня будет замечательный день!",
        "Ха-ха! У меня столько интересных идей!",
        "Давай устроим настоящее сладкое приключение!"
      ]
    },
    sad: {
      name: "Грустный",
      emoji: "😔",
      pitch: 0.91,
      rate: 0.82,
      color: "#a9badc",
      lines: [
        "Ох... Сегодня мне почему-то совсем не весело.",
        "Иногда даже в сладком королевстве бывают пасмурные дни.",
        "Спасибо, что заглянул. Мне стало немного легче."
      ]
    },
    strict: {
      name: "Строгий",
      emoji: "🧐",
      pitch: 0.94,
      rate: 0.88,
      color: "#b9a2c9",
      lines: [
        "Давай без лишних разговоров. У нас много работы.",
        "Внимательность и дисциплина — основа мастерства.",
        "Сначала дело, потом отдых. Таков порядок."
      ]
    },
    tricky: {
      name: "Хитрый",
      emoji: "😏",
      pitch: 1.02,
      rate: 0.96,
      color: "#c7a6df",
      lines: [
        "А у меня для тебя есть одно интересное предложение...",
        "Хе-хе. Не всё так очевидно, как кажется.",
        "Может, попробуешь разгадать одну маленькую тайну?"
      ]
    },
    mysterious: {
      name: "Загадочный",
      emoji: "🌙",
      pitch: 1.13,
      rate: 0.84,
      color: "#a8a5d7",
      lines: [
        "Ты чувствуешь? У этого места есть своя тайна...",
        "Некоторые ответы скрыты там, где никто не ищет.",
        "Когда-нибудь ты узнаешь историю этого королевства."
      ]
    }
  };

  let data = {};
  let currentId = null;
  let voices = [];

  try {
    data = JSON.parse(localStorage.getItem(STORAGE)) || {};
  } catch (_) {
    data = {};
  }

  const escapeHTML = value =>
    String(value).replace(/[&<>"']/g, c => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[c]));

  function getCharacter(id) {
    return npcs.find(n => n.id === id);
  }

  function getSettings(id) {
    return data[id] || {
      personality: "kind",
      voice: "",
      pitch: null,
      rate: null
    };
  }

  function save() {
    localStorage.setItem(STORAGE, JSON.stringify(data));
  }

  function getProfile(id) {
    const s = getSettings(id);
    return personalities[s.personality] || personalities.kind;
  }

  function getVoice(id) {
    const s = getSettings(id);
    const profile = getProfile(id);

    return {
      pitch: Number(s.pitch ?? profile.pitch),
      rate: Number(s.rate ?? profile.rate),
      voice: s.voice || ""
    };
  }

  function speakCharacter(id, text) {
    if (!sound || !("speechSynthesis" in window)) return;

    speechSynthesis.cancel();

    const settings = getVoice(id);
    const utterance = new SpeechSynthesisUtterance(text);

    utterance.lang = "ru-RU";
    utterance.pitch = settings.pitch;
    utterance.rate = settings.rate;
    utterance.volume = 1;

    if (settings.voice) {
      const selected = voices.find(v =>
        v.name === settings.voice
      );

      if (selected) utterance.voice = selected;
    }

    speechSynthesis.speak(utterance);
  }

  function randomLine(id) {
    const profile = getProfile(id);
    const lines = profile.lines;
    return lines[Math.floor(Math.random() * lines.length)];
  }

  function personalityOptions(selected) {
    return Object.entries(personalities).map(([id, p]) =>
      `<option value="${id}" ${id === selected ? "selected" : ""}>
        ${p.emoji} ${p.name}
      </option>`
    ).join("");
  }

  function voiceOptions(selected) {
    return `<option value="">Автоматический голос</option>` +
      voices.map(v =>
        `<option value="${escapeHTML(v.name)}"
          ${v.name === selected ? "selected" : ""}>
          ${escapeHTML(v.name)} (${escapeHTML(v.lang)})
        </option>`
      ).join("");
  }

  function showDialogue(id) {
    const n = getCharacter(id);
    if (!n) return;

    const profile = getProfile(id);
    const line = randomLine(id);

    openModal(`
      <h2>${n.emoji} ${escapeHTML(n.name)}</h2>
      <p class="small">${escapeHTML(n.role)}</p>

      <div style="
        background:${profile.color};
        padding:13px;
        border-radius:15px;
        margin:12px 0;
      ">
        <b>${profile.emoji} Характер: ${profile.name}</b>
      </div>

      <p>${escapeHTML(line)}</p>

      <button class="action"
        onclick="window.CandyPersonality.speak('${id}',${JSON.stringify(line)})">
        🔊 Послушать
      </button>

      <button class="action gold"
        onclick="window.CandyPersonality.edit('${id}')">
        🎭 Изменить характер и голос
      </button>

      <button class="action"
        onclick="window.CandyPersonality.talkAgain('${id}')">
        💬 Ещё поговорить
      </button>

      <button class="action"
        onclick="closeModal()">
        Продолжить путешествие
      </button>
    `);

    speakCharacter(id, line);
  }

  function editCharacter(id) {
    const n = getCharacter(id);
    if (!n) return;

    currentId = id;
    const s = getSettings(id);
    const profile = personalities[s.personality] || personalities.kind;
    const voice = getVoice(id);

    openModal(`
      <h2>🎭 Настройка персонажа</h2>
      <p><b>${n.emoji} ${escapeHTML(n.name)}</b></p>

      <label>Характер персонажа</label>
      <select id="cp-personality">
        ${personalityOptions(s.personality)}
      </select>

      <label>Голос устройства</label>
      <select id="cp-voice">
        ${voiceOptions(s.voice)}
      </select>

      <label>
        Высота голоса:
        <span id="cp-pitch-value">${voice.pitch.toFixed(2)}</span>
      </label>
      <input id="cp-pitch" type="range"
        min="0.5" max="1.7" step="0.05"
        value="${voice.pitch}">

      <label>
        Скорость речи:
        <span id="cp-rate-value">${voice.rate.toFixed(2)}</span>
      </label>
      <input id="cp-rate" type="range"
        min="0.65" max="1.3" step="0.05"
        value="${voice.rate}">

      <p class="small" id="cp-preview">
        ${profile.emoji} Сейчас выбран характер «${profile.name}».
      </p>

      <button class="action" onclick="window.CandyPersonality.preview()">
        ▶ Послушать характер
      </button>

      <button class="action gold" onclick="window.CandyPersonality.save()">
        💾 Сохранить изменения
      </button>

      <button class="action" onclick="window.CandyPersonality.back()">
        ← Назад к персонажу
      </button>
    `);

    const personality = document.getElementById("cp-personality");
    const pitch = document.getElementById("cp-pitch");
    const rate = document.getElementById("cp-rate");

    personality.addEventListener("change", () => {
      const p = personalities[personality.value];
      pitch.value = p.pitch;
      rate.value = p.rate;

      document.getElementById("cp-pitch-value").textContent =
        p.pitch.toFixed(2);

      document.getElementById("cp-rate-value").textContent =
        p.rate.toFixed(2);

      document.getElementById("cp-preview").textContent =
        p.emoji + " Новый характер: " + p.name;
    });

    pitch.addEventListener("input", () => {
      document.getElementById("cp-pitch-value").textContent =
        Number(pitch.value).toFixed(2);
    });

    rate.addEventListener("input", () => {
      document.getElementById("cp-rate-value").textContent =
        Number(rate.value).toFixed(2);
    });
  }

  function preview() {
    if (!currentId) return;

    const personality = document.getElementById("cp-personality").value;
    const p = personalities[personality];
    const pitch = Number(document.getElementById("cp-pitch").value);
    const rate = Number(document.getElementById("cp-rate").value);
    const voiceName = document.getElementById("cp-voice").value;

    const line = p.lines[0];

    if (!("speechSynthesis" in window)) {
      toast("Синтез речи не поддерживается браузером.");
      return;
    }

    speechSynthesis.cancel();

    const u = new SpeechSynthesisUtterance(line);
    u.lang = "ru-RU";
    u.pitch = pitch;
    u.rate = rate;
    u.volume = 1;

    const selected = voices.find(v => v.name === voiceName);
    if (selected) u.voice = selected;

    speechSynthesis.speak(u);
  }

  function saveCharacter() {
    if (!currentId) return;

    const personality = document.getElementById("cp-personality").value;

    data[currentId] = {
      personality,
      voice: document.getElementById("cp-voice").value,
      pitch: Number(document.getElementById("cp-pitch").value),
      rate: Number(document.getElementById("cp-rate").value)
    };

    save();

    const n = getCharacter(currentId);
    toast(n.name + ": характер «" +
      personalities[personality].name + "» сохранён!");

    showDialogue(currentId);
  }

  function talkAgain(id) {
    showDialogue(id);
  }

  function back() {
    if (currentId) showDialogue(currentId);
  }

  function talk(n) {
    const first = !state.visited.includes(n.id);

    if (first) {
      state.visited.push(n.id);
      gainXP(15);
      toast("Новое знакомство! +15 опыта");
    }

    showDialogue(n.id);
    updateUI();
    save();
  }

  function refreshVoices() {
    if (!("speechSynthesis" in window)) return;
    voices = speechSynthesis.getVoices();
  }

  window.CandyPersonality = {
    speak: speakCharacter,
    edit: editCharacter,
    preview,
    save: saveCharacter,
    back,
    talkAgain,
    getSettings,
    personalities
  };

  // Заменяем только функцию разговора с NPC.
  window.talk = talk;

  if ("speechSynthesis" in window) {
    refreshVoices();
    speechSynthesis.onvoiceschanged = refreshVoices;
  }

})();
