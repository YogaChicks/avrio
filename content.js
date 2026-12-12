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
        ru: 'Закон есть. Защиты нет'
      }
    }
  ],

  // Materials: articles and research. "kind": article | research; "region": cyprus | international.
  // "url" can be one link, or one per language: { ru: '...', en: '...' }. "image" and "imageCredit" are optional.
  materials: [
    { kind: 'article', region: 'cyprus', topic: 'shooting', image: 'assets/cat-shot.jpg', imagePos: 'center 30%',
      url: { ru: 'articles/cat-shootings-cyprus.html', en: 'articles/cat-shootings-cyprus-en.html' },
      title: {
        ru: 'Расследование стрельбы по котам на Кипре',
        en: 'Investigating Cat Shootings in Cyprus',
        el: 'Έρευνα για τους πυροβολισμούς σε γάτες στην Κύπρο'
      },
      summary: {
        ru: 'Кошек находят с пулями и дробью в теле, волонтёры передают полиции доказательства, но расследования не начинаются. Волонтёр Ольга Коробинцева прошла по следам нескольких случаев.',
        en: 'Cats are found with bullets and pellets in their bodies, volunteers hand evidence to the police, yet no investigations begin. Volunteer Olga Korobintseva followed several cases.',
        el: 'Γάτες βρίσκονται με σφαίρες και σκάγια στο σώμα τους, οι εθελοντές δίνουν στοιχεία στην αστυνομία, αλλά καμία έρευνα δεν ξεκινά. Η εθελόντρια Όλγα Κορομπίντσεβα ακολούθησε αρκετές υποθέσεις.'
      }
    },
    { kind: 'research', region: 'cyprus', topic: 'energy', url: { ru: 'research/social-housing-energy-cyprus.html' },
      image: 'assets/social-housing.jpg',
      title: {
        ru: 'Социальное жильё и цена энергетики на Кипре: цифры',
        en: 'Social housing and the cost of energy in Cyprus: the numbers',
        el: 'Κοινωνική κατοικία και κόστος ενέργειας στην Κύπρο: τα νούμερα'
      },
      summary: {
        ru: 'В Нидерландах социальное арендное жильё — 34% жилого фонда, на Кипре — 0%. Электричество для домохозяйств на Кипре более чем вдвое дороже, чем на Мальте. Цифры по жилью, ценам, квотам на выбросы и терминалу СПГ — с источниками.',
        en: 'Social rental housing is 34% of the housing stock in the Netherlands and 0% in Cyprus. Household electricity in Cyprus costs more than twice as much as in Malta. Figures on housing, prices, emission allowances and the LNG terminal, with sources.',
        el: 'Η κοινωνική ενοικιαζόμενη κατοικία είναι το 34% του οικιστικού αποθέματος στην Ολλανδία και 0% στην Κύπρο. Το ρεύμα για τα νοικοκυριά στην Κύπρο κοστίζει πάνω από διπλάσια από ό,τι στη Μάλτα. Στοιχεία για κατοικία, τιμές, δικαιώματα εκπομπών και τον τερματικό σταθμό LNG, με πηγές.'
      }
    },
    { kind: 'research', region: 'cyprus', topic: 'energy', url: { ru: 'research/solar-panels-cyprus-2026.html' },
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
