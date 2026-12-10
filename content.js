// Content of the site. To publish a new item, add an entry to the matching list.
// Every text has three versions: en, el, ru.
// Until real items are added, the site shows placeholders.

window.SITE_CONTENT = {
  // Topics shown as buttons. "id" is used to tag videos and research.
  topics: [
    { id: 'energy',        en: 'Energy',             el: 'Ενέργεια',          ru: 'Энергетика' },
    { id: 'pollution',     en: 'Pollution',          el: 'Ρύπανση',           ru: 'Загрязнение' },
    { id: 'air',           en: 'Air quality',        el: 'Ποιότητα αέρα',     ru: 'Качество воздуха' },
    { id: 'waste',         en: 'Waste',              el: 'Απορρίμματα',       ru: 'Мусор' },
    { id: 'fires',         en: 'Fires',              el: 'Πυρκαγιές',         ru: 'Пожары' },
    { id: 'shooting',      en: 'Shooting of animals', el: 'Πυροβολισμοί ζώων', ru: 'Стрельба в животных' },
    { id: 'sterilisation', en: 'Cat sterilisation',  el: 'Στείρωση γατών',    ru: 'Стерилизация котов' },
    { id: 'animals',       en: 'Animal protection',  el: 'Προστασία ζώων',    ru: 'Защита животных' }
  ],

  // Videos. Example entry:
  // { topic: 'fires', url: 'https://www.youtube.com/watch?v=...', image: 'assets/fires.jpg',
  //   title: { en: '...', el: '...', ru: '...' } }
  videos: [
    { topic: 'animals', url: 'https://youtube.com/shorts/EF9p-z-iGGU', image: 'assets/dogs-shelter.jpg', imageCredit: 'Photo: Alin Luna / Unsplash',
      title: {
        en: 'Cyprus Animal Law: Strong on Paper, Silent in Action',
        el: 'Ο νόμος για τα ζώα στην Κύπρο: ισχυρός στα χαρτιά, σιωπηλός στην πράξη',
        ru: 'Закон о животных на Кипре: строгий на бумаге, молчит на деле'
      }
    }
  ],

  // Research. "type" is one of: cyprus, international. "image" and "imageCredit" are optional. Example entry:
  // { type: 'cyprus', topic: 'air', url: 'https://...',
  //   title: { en: '...', el: '...', ru: '...' },
  //   summary: { en: '...', el: '...', ru: '...' } }
  research: [
    { type: 'cyprus', topic: 'energy', url: 'research/solar-panels-cyprus-2026.html', lang: 'ru',
      image: 'assets/solar-panels.jpg', imageCredit: 'Photo: Soren H / Unsplash',
      title: {
        ru: 'Бытовая солнечная энергетика на Кипре: состояние на 2026 год',
        en: 'Household solar energy in Cyprus: the state of play in 2026',
        el: 'Οικιακή ηλιακή ενέργεια στην Κύπρο: η κατάσταση το 2026'
      },
      summary: {
        ru: 'В январе–мае 2026 года сеть не приняла около 65% возможной солнечной выработки. Разбираем, почему так происходит, что случилось с накопленными кредитами, окупается ли домашняя батарея и что владелец может сделать сейчас.',
        en: 'In January–May 2026 the grid did not take about 65% of possible solar output. Why this happens, what happened to stored credits, whether a home battery pays off, and what owners can do now.',
        el: 'Τον Ιανουάριο–Μάιο 2026 το δίκτυο δεν απορρόφησε περίπου το 65% της δυνητικής ηλιακής παραγωγής. Γιατί συμβαίνει, τι έγινε με τις πιστώσεις, αν αποσβένεται μια οικιακή μπαταρία και τι μπορούν να κάνουν οι ιδιοκτήτες τώρα.'
      }
    }
  ]
};
