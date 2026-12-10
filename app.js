{
  const T = {
    ru: { navTopics:'Темы', navResearch:'Исследования', navVideo:'Видео', featured:'Главное видео',
      heroTitle:'Экология и животные Кипра — в одном месте', watch:'Смотреть',
      heroSub:'Здесь будет название главного видео.',
      tabs:['Кипр','Международные'], kinds:['КИПР','МЕЖДУНАРОДНОЕ'],
      cardTitle:'Здесь будет название исследования', cardText:'Краткое изложение: что изучали, что нашли и почему это важно для Кипра.',
      more:'Читать', inRu:'на русском', videoTitle:'Здесь будет название видео',
      about:'Платформа собирает информацию о зоозащите и экологии Кипра: местные и международные исследования, исследования нашей команды и видео об острых темах.' },
    en: { navTopics:'Topics', navResearch:'Research', navVideo:'Video', featured:'Featured video',
      heroTitle:'Ecology and animals of Cyprus, in one place', watch:'Watch',
      heroSub:'The title of the featured video goes here.',
      tabs:['Cyprus','International'], kinds:['CYPRUS','INTERNATIONAL'],
      cardTitle:'Study title goes here', cardText:'Short summary: what was studied, what was found and why it matters for Cyprus.',
      more:'Read', inRu:'in Russian', videoTitle:'Video title goes here',
      about:'The platform brings together information on animal protection and ecology in Cyprus: local and international research, our team’s research and videos on urgent issues.' },
    el: { navTopics:'Θέματα', navResearch:'Έρευνες', navVideo:'Βίντεο', featured:'Κύριο βίντεο',
      heroTitle:'Οικολογία και ζώα της Κύπρου, σε ένα μέρος', watch:'Δείτε',
      heroSub:'Εδώ θα μπει ο τίτλος του κύριου βίντεο.',
      tabs:['Κύπρος','Διεθνείς'], kinds:['ΚΥΠΡΟΣ','ΔΙΕΘΝΗΣ'],
      cardTitle:'Εδώ θα μπει ο τίτλος της έρευνας', cardText:'Σύντομη περίληψη: τι μελετήθηκε, τι βρέθηκε και γιατί έχει σημασία για την Κύπρο.',
      more:'Διαβάστε', inRu:'στα ρωσικά', videoTitle:'Εδώ θα μπει ο τίτλος του βίντεο',
      about:'Η πλατφόρμα συγκεντρώνει πληροφορίες για την προστασία των ζώων και την οικολογία της Κύπρου: τοπικές και διεθνείς έρευνες, έρευνες της ομάδας μας και βίντεο για επείγοντα θέματα.' }
  };
  const C = window.SITE_CONTENT || { topics: [], videos: [], research: [] };
  const TYPES = ['cyprus', 'international'];
  const GRADS = ['linear-gradient(135deg,#b9aef0 0%,#0c6b68 100%)','linear-gradient(135deg,#0d9c90 0%,#003046 100%)','linear-gradient(135deg,#0c6b68 0%,#003046 100%)'];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
  const safeUrl = (u) => /^(https?:\/\/|assets\/|research\/)/.test(u || '') ? u : '#';
  const ext = (u) => /^https?:/.test(u || '') ? ' target="_blank" rel="noopener"' : '';

  let lang = 'ru', tab = 0;
  { const first = TYPES.findIndex((ty) => C.research.some((r) => r.type === ty)); if (first > -1) tab = first; }
  try { const saved = localStorage.getItem('lang'); if (T[saved]) lang = saved; } catch (e) {}

  const topicName = (id) => { const t = C.topics.find((x) => x.id === id); return t ? t[lang] : ''; };

  function renderVideos(t) {
    const used = new Set(C.videos.map((v) => v.topic));
    const list = C.videos.concat(['fires','shooting','air','sterilisation','waste','energy','pollution'].filter((id) => !used.has(id)).map((id) => ({ topic: id, placeholder: true })));
    document.getElementById('track').innerHTML = list.map((v, i) => {
      const bg = v.image ? `background-image:linear-gradient(0deg,rgba(0,48,70,.35),rgba(0,48,70,0)),url('${esc(safeUrl(v.image))}')` : `background:${GRADS[i % 3]}`;
      const title = v.placeholder ? t.videoTitle : (v.title?.[lang] || '');
      const tag = `<div class="vthumb" style="${bg}"><span class="vtag">${esc(topicName(v.topic))}</span><svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="none" stroke="#fff" stroke-width="3"/><path d="M26 20 L46 32 L26 44 Z" fill="#fff"/></svg></div><span class="vtitle">${esc(title)}</span>${v.imageCredit ? `<span class="vcredit">${esc(v.imageCredit)}</span>` : ''}`;
      return v.url ? `<a class="vcard" href="${esc(safeUrl(v.url))}" target="_blank" rel="noopener">${tag}</a>` : `<div class="vcard">${tag}</div>`;
    }).join('');
  }

  function renderTopics() {
    document.getElementById('topicList').innerHTML = C.topics.map((tp, i) =>
      `<a class="topic ${i % 2 ? 'lav' : 'dark'}" href="#research">${esc(tp[lang])}</a>`).join('');
  }

  function renderResearch(t) {
    document.getElementById('tabs').innerHTML = t.tabs.map((label, i) =>
      `<button class="pill${i === tab ? ' on' : ''}" data-tab="${i}">${esc(label)}</button>`).join('');
    const items = C.research.filter((r) => r.type === TYPES[tab]);
    const list = items.length ? items : [0, 1, 2].map(() => ({ placeholder: true }));
    document.getElementById('cards').innerHTML = list.map((r, i) => `
      <article class="card">
        <div class="card-top" style="${r.image ? `background:url('${esc(safeUrl(r.image))}') center/cover` : `background:${GRADS[i % 3]}`}">${r.imageCredit ? `<span class="card-credit">${esc(r.imageCredit)}</span>` : ''}</div>
        <div class="card-body">
          <span class="card-kind">${esc(t.kinds[tab])}${r.topic ? ' · ' + esc(topicName(r.topic)) : ''}</span>
          <h3>${esc(r.placeholder ? t.cardTitle : r.title?.[lang])}</h3>
          <p>${esc(r.placeholder ? t.cardText : r.summary?.[lang])}</p>
          ${r.url ? `<a href="${esc(safeUrl(r.url))}"${ext(r.url)}>${esc(t.more)}${r.lang && r.lang !== lang ? ' (' + esc(t.inRu) + ')' : ''} →</a>` : ''}
        </div>
      </article>`).join('');
  }

  function render() {
    const t = T[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-t]').forEach((el) => { el.textContent = t[el.dataset.t] ?? ''; });
    document.querySelectorAll('[data-lang]').forEach((b) => b.classList.toggle('on', b.dataset.lang === lang));
    renderVideos(t); renderTopics(); renderResearch(t);
  }

  document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => {
    lang = b.dataset.lang;
    try { localStorage.setItem('lang', lang); } catch (e) {}
    render();
  }));
  document.getElementById('tabs').addEventListener('click', (e) => {
    const b = e.target.closest('[data-tab]'); if (!b) return;
    tab = Number(b.dataset.tab); renderResearch(T[lang]);
  });
  const track = document.getElementById('track');
  document.getElementById('prev').addEventListener('click', () => track.scrollBy({ left: -track.clientWidth * 0.8, behavior: 'smooth' }));
  document.getElementById('next').addEventListener('click', () => track.scrollBy({ left: track.clientWidth * 0.8, behavior: 'smooth' }));
  const menuBtn = document.getElementById('menuBtn'), menu = document.getElementById('menu');
  menuBtn.addEventListener('click', () => { const open = menu.hidden; menu.hidden = !open; menuBtn.setAttribute('aria-expanded', String(open)); });
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) { menu.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); } });

  render();
}
