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
    { id: 'animals',       en: 'Animal protection',  el: 'Προστασία ζώων',    ru: 'Защита животных' },
    { id: 'housing',       en: 'Housing',            el: 'Στέγαση',           ru: 'Жильё' }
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
    },
    { topic: 'housing', url: 'https://youtu.be/-fTlwi-ZQjU', image: 'assets/housing-energy-video.jpg',
      title: {
        en: "It's not a fantasy, it's a dream",
        el: 'Δεν είναι φαντασίωση, είναι όνειρο',
        ru: 'Это не фантазия, это мечта'
      }
    },
    { topic: 'fires', url: { ru: 'assets/fire-limassol-ru.mp4', en: 'assets/fire-limassol-en.mp4' }, image: 'assets/fire-limassol-draft.jpg?v=2', imageCredit: 'Photo: Conservation Commons / Unsplash',
      title: {
        en: 'A year after the Limassol fire',
        el: 'Ένα χρόνο μετά τη φωτιά στη Λεμεσό',
        ru: 'Год после пожара в Лимассоле'
      }
    },
    { topic: 'shooting', url: 'assets/cat-shootings-video.mp4', image: 'assets/cat-shootings-video.jpg',
      title: {
        en: 'Silence after the shot',
        el: 'Σιωπή μετά τον πυροβολισμό',
        ru: 'Молчание после выстрела'
      }
    }
  ],

  // Materials: articles and research. "kind": article | research; "region": cyprus | international.
  // "url" can be one link, or one per language: { ru: '...', en: '...' }. "image" and "imageCredit" are optional.
  materials: [
    { kind: 'article', region: 'cyprus', url: { ru: 'articles/ai-apps-cyprus.html', en: 'articles/ai-apps-cyprus-en.html', el: 'articles/ai-apps-cyprus-el.html' },
      image: 'assets/ai-trees.jpg', imageCredit: 'Photo: Irsyad Rifqi / Unsplash',
      title: {
        ru: 'AI-приложения для экологии, полезные на Кипре',
        en: 'AI apps for nature that are useful in Cyprus',
        el: 'Εφαρμογές AI για τη φύση, χρήσιμες στην Κύπρο'
      },
      summary: {
        ru: 'Бесплатные приложения, которые узнают растения и птиц, помогают следить за опасными комарами и показывают качество воздуха.',
        en: 'Free apps that identify plants and birds, help track dangerous mosquitoes and show air quality.',
        el: 'Δωρεάν εφαρμογές που αναγνωρίζουν φυτά και πουλιά, βοηθούν στην παρακολούθηση επικίνδυνων κουνουπιών και δείχνουν την ποιότητα του αέρα.'
      }
    },
    { kind: 'research', region: 'cyprus', topic: 'housing', url: { ru: 'research/earthquakes-buildings-cyprus.html', en: 'research/earthquakes-buildings-cyprus-en.html', el: 'research/earthquakes-buildings-cyprus-el.html' },
      image: 'assets/city-buildings.jpg?v=2', imageCredit: 'Photo: Athina Vrikki / Unsplash',
      title: {
        ru: 'Высотки и землетрясения: насколько безопасны дома на Кипре',
        en: 'High-rises and earthquakes: how safe are buildings in Cyprus',
        el: 'Ουρανοξύστες και σεισμοί: πόσο ασφαλή είναι τα κτίρια στην Κύπρο'
      },
      summary: {
        ru: 'Новые башни строят по европейским сейсмическим нормам, а главный риск — старые дома, построенные до 1994 года. Что известно, аварийные здания Лимассола и что делать жителям.',
        en: 'New towers follow European seismic codes; the main risk lies in older buildings put up before 1994. What is known, Limassol’s unsafe buildings and what residents can do.',
        el: 'Οι νέοι πύργοι ακολουθούν τους ευρωπαϊκούς αντισεισμικούς κανονισμούς· ο κύριος κίνδυνος είναι τα παλαιότερα κτίρια πριν από το 1994. Τι γνωρίζουμε και τι μπορούν να κάνουν οι κάτοικοι.'
      }
    },
    { kind: 'research', region: 'cyprus', topic: 'waste', url: { ru: 'research/waste-cyprus.html', en: 'research/waste-cyprus-en.html', el: 'research/waste-cyprus-el.html' },
      image: 'assets/waste-bins.jpg', imageCredit: 'Photo: Gabriela / Unsplash',
      title: {
        ru: 'Мусор на Кипре: сколько выбрасываем и сколько перерабатываем',
        en: 'Waste in Cyprus: how much we throw away and how much we recycle',
        el: 'Απορρίμματα στην Κύπρο: πόσα πετάμε και πόσα ανακυκλώνουμε'
      },
      summary: {
        ru: 'Кипр перерабатывает 15,8% бытовых отходов — меньше всех в ЕС, а две трети мусора уходит на свалку. Цифры Eurostat, цели ЕС и что меняется. Плюс памятка: как сортировать и куда сдавать мебель, технику, батарейки и одежду.',
        en: 'Cyprus recycles 15.8% of municipal waste — the lowest in the EU — and two thirds goes to landfill. Eurostat figures, EU targets and what is changing. Plus a practical guide: how to sort and where to take furniture, appliances, batteries and clothes.',
        el: 'Η Κύπρος ανακυκλώνει το 15,8% των αστικών αποβλήτων — το χαμηλότερο ποσοστό στην ΕΕ — και τα δύο τρίτα καταλήγουν σε χωματερές. Στοιχεία Eurostat, στόχοι της ΕΕ και τι αλλάζει.'
      }
    },
    { kind: 'research', region: 'cyprus', url: { ru: 'research/cyprus-concerns-2026.html', en: 'research/cyprus-concerns-2026-en.html', el: 'research/cyprus-concerns-2026-el.html' },
      image: 'assets/family-beach.jpg', imageCredit: 'Photo: Natalya Zaritskaya / Unsplash',
      title: {
        ru: 'Что беспокоит жителей Кипра',
        en: 'What worries people in Cyprus',
        el: 'Τι απασχολεί τους κατοίκους της Κύπρου'
      },
      summary: {
        ru: 'Цены, жильё, миграция и здоровье: главные проблемы по опросам Eurobarometer 2026 года. И почему экологии нет в первой пятёрке, хотя тревога о климате на Кипре выше, чем в среднем по ЕС.',
        en: 'Prices, housing, migration and health: the top concerns in the 2026 Eurobarometer surveys. And why the environment is missing from the top five, even though climate worries in Cyprus are above the EU average.',
        el: 'Τιμές, στέγαση, μετανάστευση και υγεία: οι κύριες ανησυχίες στις έρευνες Ευρωβαρόμετρου του 2026. Και γιατί το περιβάλλον λείπει από την πρώτη πεντάδα, αν και η ανησυχία για το κλίμα στην Κύπρο είναι πάνω από τον μέσο όρο της ΕΕ.'
      }
    },
    { kind: 'article', region: 'cyprus', topic: 'shooting', image: 'assets/cat-shot.jpg', imagePos: 'center 30%',
      url: { ru: 'articles/cat-shootings-cyprus.html', en: 'articles/cat-shootings-cyprus-en.html', el: 'articles/cat-shootings-cyprus-el.html' },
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
    { kind: 'research', region: 'cyprus', topic: 'housing', url: { ru: 'research/social-housing-cyprus.html', en: 'research/social-housing-cyprus-en.html', el: 'research/social-housing-cyprus-el.html' },
      image: 'assets/social-housing.jpg',
      title: {
        ru: 'Социальное жильё на Кипре и в Европе: цифры',
        en: 'Social housing in Cyprus and Europe: the numbers',
        el: 'Κοινωνική κατοικία στην Κύπρο και την Ευρώπη: τα νούμερα'
      },
      summary: {
        ru: 'В ЕС социальное арендное жильё — в среднем 8% жилого фонда, в Нидерландах 34%, на Кипре 0%. Как выросли цены и аренда, кому тяжелее всего платить за жильё и что планирует государство.',
        en: 'Social rental housing is on average 8% of the housing stock in the EU, 34% in the Netherlands and 0% in Cyprus. How prices and rents have grown, who struggles most with housing costs, and what the state plans.',
        el: 'Η κοινωνική ενοικιαζόμενη κατοικία είναι κατά μέσο όρο το 8% του οικιστικού αποθέματος στην ΕΕ, 34% στην Ολλανδία και 0% στην Κύπρο. Πώς αυξήθηκαν τιμές και ενοίκια, ποιοι δυσκολεύονται περισσότερο και τι σχεδιάζει το κράτος.'
      }
    },
    { kind: 'research', region: 'cyprus', topic: 'energy', url: { ru: 'research/electricity-cyprus-figures.html', en: 'research/electricity-cyprus-figures-en.html', el: 'research/electricity-cyprus-figures-el.html' },
      image: 'assets/power-lines.jpg', imageCredit: 'Photo: Matthew Henry / Unsplash',
      title: {
        ru: 'Электроэнергия на Кипре: цены, квоты и газ',
        en: 'Electricity in Cyprus: prices, emission allowances and gas',
        el: 'Ηλεκτρική ενέργεια στην Κύπρο: τιμές, δικαιώματα εκπομπών και φυσικό αέριο'
      },
      summary: {
        ru: 'Электричество для домохозяйств на Кипре более чем вдвое дороже, чем на Мальте, которая перешла на газ в 2017 году. Цены, расходы на квоты CO₂, терминал СПГ и потерянная солнечная энергия — с источниками.',
        en: 'Household electricity in Cyprus costs more than twice as much as in Malta, which switched to gas in 2017. Prices, CO₂ allowance costs, the LNG terminal and lost solar energy, with sources.',
        el: 'Το ρεύμα για τα νοικοκυριά στην Κύπρο κοστίζει πάνω από διπλάσια από ό,τι στη Μάλτα, που πέρασε στο φυσικό αέριο το 2017. Τιμές, κόστος δικαιωμάτων CO₂, ο τερματικός σταθμός LNG και η χαμένη ηλιακή ενέργεια, με πηγές.'
      }
    },
    { kind: 'research', region: 'cyprus', topic: 'energy', url: { ru: 'research/solar-panels-cyprus-2026.html', en: 'research/solar-panels-cyprus-2026-en.html', el: 'research/solar-panels-cyprus-2026-el.html' },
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
    },
    { kind: 'article', region: 'cyprus', topic: 'sterilisation', url: { ru: 'articles/neutering-stray-cats-cyprus.html', en: 'articles/neutering-stray-cats-cyprus-en.html', el: 'articles/neutering-stray-cats-cyprus-el.html' },
      image: 'assets/cat-bench.jpg', imageCredit: 'Photo: Javid Bunyadzade / Unsplash',
      title: {
        ru: 'Стерилизация уличных кошек на Кипре: вопросы и ответы',
        en: 'Neutering stray cats in Cyprus: questions and answers',
        el: 'Στείρωση αδέσποτων γατών στην Κύπρο: ερωτήσεις και απαντήσεις'
      },
      summary: {
        ru: 'Сколько стоит стерилизация, как попасть в государственную программу, как поймать пугливую кошку и ухаживать за ней после операции.',
        en: 'What neutering costs, how to join the government programme, how to catch a fearful cat and care for it after surgery.',
        el: 'Πόσο κοστίζει η στείρωση, πώς να συμμετάσχετε στο κρατικό πρόγραμμα, πώς να πιάσετε μια φοβισμένη γάτα και να τη φροντίσετε μετά την επέμβαση.'
      }
    }
  ]
};
