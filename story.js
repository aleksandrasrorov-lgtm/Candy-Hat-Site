/* =========================================
   КОНФЕТНАЯ ШЛЯПА
   STORY ENGINE — СЮЖЕТ И ДИАЛОГИ
========================================= */

const CandyStory = (() => {

  const chapters = [
    {
      title: "Глава I. Академия сладостей",
      description:
        "Ты прибываешь в королевство, где кондитерское искусство считается настоящей магией."
    },
    {
      title: "Глава II. Тайна исчезнувших рецептов",
      description:
        "Из старой книги пропали страницы. Мастера подозревают, что кто-то спрятал древние рецепты."
    },
    {
      title: "Глава III. Испытание мастера",
      description:
        "Тебе предстоит создать десерт, который объединит вкусы всех мастеров королевства."
    }
  ];

  const characters = {
    archie: {
      name: "Профессор Арчи",
      emoji: "🧙",
      role: "Директор академии",
      dialogues: [
        {
          text: "Наконец-то! Новый ученик прибыл в нашу академию. Добро пожаловать!",
          next: "Но прежде чем начать обучение, я должен рассказать тебе одну историю..."
        },
        {
          text: "Много лет назад здесь хранилась Великая книга вкусов. В ней были записаны рецепты, которые никто не мог повторить.",
          next: "Однажды страницы исчезли. И с тех пор королевство постепенно теряет свои секреты."
        },
        {
          text: "Я хочу, чтобы именно ты восстановил искусство настоящего кондитерского мастерства.",
          next: "Познакомься с Бруно и Люми. Они помогут тебе сделать первые шаги."
        }
      ]
    },

    bruno: {
      name: "Бруно",
      emoji: "🍫",
      role: "Мастер шоколада",
      dialogues: [
        {
          text: "О, новенький! Заходи, только осторожно — у меня тут шоколад повсюду.",
          next: "Я считаю, что хороший шоколад способен исправить даже самый плохой день."
        },
        {
          text: "Когда-то мой учитель говорил: секрет шоколада не в количестве какао, а в терпении.",
          next: "Собери какао и попробуй сделать свою первую шоколадную конфету."
        },
        {
          text: "Неплохо! У тебя есть чувство вкуса. Но не забывай: экспериментировать нужно смело."
        }
      ]
    },

    lumi: {
      name: "Люми",
      emoji: "🧚",
      role: "Хранительница сада",
      dialogues: [
        {
          text: "Привет! Ты, наверное, тот самый новый ученик?",
          next: "Добро пожаловать в мой сад. Здесь растут самые удивительные ягоды королевства."
        },
        {
          text: "Каждое растение имеет свой характер. Одни ягоды кислые, другие сладкие, а некоторые пахнут летом.",
          next: "Попробуй собрать ягоды и мяту. Они пригодятся тебе в рецептах."
        },
        {
          text: "Знаешь, настоящий мастер никогда не забывает о природе. Именно она даёт нам лучшие ингредиенты."
        }
      ]
    },

    mira: {
      name: "Мира",
      emoji: "👩‍🍳",
      role: "Главный кондитер",
      dialogues: [
        {
          text: "Добро пожаловать в мою кондитерскую!",
          next: "Здесь мы превращаем обычные ингредиенты в маленькие произведения искусства."
        },
        {
          text: "Я много лет изучаю рецепты, но до сих пор нахожу новые сочетания вкусов.",
          next: "Покажи мне свою конфету. Посмотрим, каким кондитером ты становишься."
        },
        {
          text: "Прекрасно! Теперь попробуй создать полноценный десерт. Не бойся ошибаться."
        }
      ]
    },

    toma: {
      name: "Тома",
      emoji: "🎨",
      role: "Художница сладостей",
      dialogues: [
        {
          text: "Стой! Не двигайся! Я пытаюсь придумать новую форму шоколадного украшения.",
          next: "Ты ведь кондитер? Тогда ты понимаешь, что внешний вид десерта — это тоже искусство."
        },
        {
          text: "Розовый, золотой, лиловый... Каждый цвет создаёт своё настроение.",
          next: "Не копируй других. Придумай собственный стиль."
        }
      ]
    },

    felix: {
      name: "Феликс",
      emoji: "🐈",
      role: "Кот-курьер",
      dialogues: [
        {
          text: "Мяу! Кто здесь? Новый кондитер? Отлично!",
          next: "Я доставляю сладости по всему королевству. Правда, иногда проверяю качество по дороге..."
        },
        {
          text: "У меня для тебя есть предложение. Приготовь десерт, а я доставлю его жителям.",
          next: "За хорошую работу ты получишь монеты!"
        }
      ]
    }
  };

  const quests = [
    {
      id: "welcome",
      title: "Добро пожаловать",
      description: "Поговори с профессором Арчи.",
      reward: 10,
      check: () => game.flags.archie
    },
    {
      id: "friends",
      title: "Новые знакомства",
      description: "Познакомься с Бруно и Люми.",
      reward: 20,
      check: () => game.flags.bruno && game.flags.lumi
    },
    {
      id: "creation",
      title: "Первая конфета",
      description: "Создай свою авторскую конфету.",
      reward: 20,
      check: () => game.flags.candy
    },
    {
      id: "dessert",
      title: "Настоящий кондитер",
      description: "Приготовь первый десерт.",
      reward: 30,
      check: () => game.flags.dessert
    },
    {
      id: "delivery",
      title: "Сладкая доставка",
      description: "Передай десерт Феликсу.",
      reward: 25,
      check: () => game.flags.delivery
    }
  ];

  let dialogueIndex = {};

  function speak(id) {
    const character = characters[id];

    if (!character) {
      notify("Персонаж пока не знает, что сказать.");
      return;
    }

    if (id === "archie" && game.flags.archie) {
      modal(
        "🧙 Профессор Арчи",
        "<p>Продолжай исследовать королевство. Великая книга вкусов ещё ждёт своего восстановления.</p>"
      );
      return;
    }

    if (id === "bruno" && game.flags.bruno) {
      modal("🍫 Бруно", "<p>Шоколад любит терпение. Не забывай об этом!</p>");
      return;
    }

    if (id === "lumi" && game.flags.lumi) {
      modal("🧚 Люми", "<p>Мой сад всегда открыт для настоящих мастеров.</p>");
      return;
    }

    const index = dialogueIndex[id] || 0;
    const line = character.dialogues[
      Math.min(index, character.dialogues.length - 1)
    ];

    const html = `
      <div style="font-size:38px;text-align:center;margin:8px">
        ${character.emoji}
      </div>
      <p style="font-weight:800;text-align:center">
        ${character.name} · ${character.role}
      </p>
      <p>${line.text}</p>
      ${line.next ? `<p>${line.next}</p>` : ""}
    `;

    const buttons = [{
      label: index >= character.dialogues.length - 1
        ? "До встречи!"
        : "Продолжить разговор",
      cls: "primary",
      action: () => {
        if (index < character.dialogues.length - 1) {
          dialogueIndex[id] = index + 1;
          speak(id);
        } else {
          finishMeeting(id);
          closeModal();
        }
      }
    }];

    modal(character.name, html, buttons);
  }

  function finishMeeting(id) {
    if (
      id === "archie" ||
      id === "bruno" ||
      id === "lumi"
    ) {
      complete(id);
    }

    if (id === "mira") {
      if (game.candies.length > 0) {
        complete("mira");
      } else {
        notify("Мира ждёт твою первую конфету!");
      }
    }

    updateUI();
    save();
  }

  function getQuestList() {
    return quests.map(q => ({
      ...q,
      completed: q.check()
    }));
  }

  function getChapter() {
    if (!game.flags.archie) return chapters[0];

    if (!game.flags.candy) return chapters[0];

    if (!game.flags.dessert) return chapters[1];

    return chapters[2];
  }

  function showJournal() {
    const list = getQuestList();

    modal(
      "📖 История королевства",
      `
        <h3>${getChapter().title}</h3>
        <p>${getChapter().description}</p>
        <hr>
        <h3>Твои задания</h3>
        ${list.map(q => `
          <p>
            ${q.completed ? "✅" : "🔸"}
            <b>${q.title}</b><br>
            ${q.description}
          </p>
        `).join("")}
      `
    );
  }

  function getCharacter(id) {
    return characters[id] || null;
  }

  return {
    speak,
    showJournal,
    getQuestList,
    getChapter,
    getCharacter,
    chapters
  };

})();

/* Подключаем сюжет к существующим персонажам */
function talk(character) {
  CandyStory.speak(character.id);
}
