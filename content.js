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
    { id: 'sterilisation', en: 'Cat sterilisation',  el: 'Στείρωση γατών',    ru: 'Стерилизация котов' }
  ],

  // Videos. Example entry:
  // { topic: 'fires', url: 'https://www.youtube.com/watch?v=...', image: 'assets/fires.jpg',
  //   title: { en: '...', el: '...', ru: '...' } }
  videos: [],

  // Research. "type" is one of: cyprus, international, team. Example entry:
  // { type: 'cyprus', topic: 'air', url: 'https://...',
  //   title: { en: '...', el: '...', ru: '...' },
  //   summary: { en: '...', el: '...', ru: '...' } }
  research: []
};
