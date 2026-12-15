{
  const T = {
    ru: { navTopics:'Темы', navResearch:'Материалы', navVideo:'Видео', featured:'Главное видео',
      heroTitle:'Всё будет. Avrio.', watch:'Смотреть',
      heroSub:"It's not a fantasy, it's a dream",
      tabs:['Статьи','Исследования'], kinds:['СТАТЬЯ','ИССЛЕДОВАНИЕ'], regions:{cyprus:'Кипр',international:'Мир'}, langNames:{ru:'на русском',en:'на английском'},
      cardTitle:'Здесь будет название материала', cardText:'Краткое изложение: что изучали, что нашли и почему это важно для Кипра.',
      more:'Читать', inRu:'на русском', videoTitle:'Здесь будет название видео',
      about:'Платформа о жизни на Кипре: инициативы и стартапы, местные и международные исследования, исследования нашей команды и видео об острых темах. Особое внимание — экологии.' },
    en: { navTopics:'Topics', navResearch:'Materials', navVideo:'Video', featured:'Featured video',
      heroTitle:'All in good time. Avrio.', watch:'Watch',
      heroSub:"It's not a fantasy, it's a dream",
      tabs:['Articles','Research'], kinds:['ARTICLE','RESEARCH'], regions:{cyprus:'Cyprus',international:'World'}, langNames:{ru:'in Russian',en:'in English'},
      cardTitle:'Title goes here', cardText:'Short summary: what was studied, what was found and why it matters for Cyprus.',
      more:'Read', inRu:'in Russian', videoTitle:'Video title goes here',
      about:'A platform about life in Cyprus: initiatives and startups, local and international research, our team’s own research and videos on pressing issues, with a special focus on the environment.' },
    el: { navTopics:'Θέματα', navResearch:'Υλικό', navVideo:'Βίντεο', featured:'Κύριο βίντεο',
      heroTitle:'Όλα θα γίνουν. Avrio.', watch:'Δείτε',
      heroSub:"It's not a fantasy, it's a dream",
      tabs:['Άρθρα','Έρευνες'], kinds:['ΑΡΘΡΟ','ΕΡΕΥΝΑ'], regions:{cyprus:'Κύπρος',international:'Κόσμος'}, langNames:{ru:'στα ρωσικά',en:'στα αγγλικά'},
      cardTitle:'Εδώ θα μπει ο τίτλος', cardText:'Σύντομη περίληψη: τι μελετήθηκε, τι βρέθηκε και γιατί έχει σημασία για την Κύπρο.',
      more:'Διαβάστε', inRu:'στα ρωσικά', videoTitle:'Εδώ θα μπει ο τίτλος του βίντεο',
      about:'Μια πλατφόρμα για τη ζωή στην Κύπρο: πρωτοβουλίες και νεοφυείς επιχειρήσεις, τοπικές και διεθνείς έρευνες, έρευνες της ομάδας μας και βίντεο για επίκαιρα ζητήματα, με ιδιαίτερη έμφαση στο περιβάλλον.' }
  };
  const C = window.SITE_CONTENT || { topics: [], videos: [], materials: [] };
  C.materials = C.materials || [];
  const TYPES = ['article', 'research'];
  const GRADS = ['linear-gradient(135deg,#b9aef0 0%,#0c6b68 100%)','linear-gradient(135deg,#0d9c90 0%,#003046 100%)','linear-gradient(135deg,#0c6b68 0%,#003046 100%)'];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
  const safeUrl = (u) => /^(https?:\/\/|assets\/|research\/|articles\/)/.test(u || '') ? u : '#';
  const ext = (u) => /^https?:/.test(u || '') ? ' target="_blank" rel="noopener"' : '';

  let lang = 'ru', tab = 0;
  { const first = TYPES.findIndex((ty) => C.materials.some((r) => r.kind === ty)); if (first > -1) tab = first; }
  try { const saved = localStorage.getItem('lang'); if (T[saved]) lang = saved; } catch (e) {}

  const pickUrl = (u) => { if (!u) return null; if (typeof u === 'string') return { u, l: null }; for (const l of [lang, 'en', 'ru']) if (u[l]) return { u: u[l], l }; return null; };
  const topicName = (id) => { const t = C.topics.find((x) => x.id === id); return t ? t[lang] : ''; };

  function renderVideos(t) {
    const used = new Set(C.videos.map((v) => v.topic));
    const list = C.videos.concat(['fires','shooting','air','sterilisation','waste','energy','pollution'].filter((id) => !used.has(id)).map((id) => ({ topic: id, placeholder: true })));
    document.getElementById('track').innerHTML = list.map((v, i) => {
      const bg = v.image ? `background-image:linear-gradient(0deg,rgba(0,48,70,.35),rgba(0,48,70,0)),url('${esc(safeUrl(v.image))}')` : `background:${GRADS[i % 3]}`;
      const title = v.placeholder ? t.videoTitle : (v.title?.[lang] || '');
      const tag = `<div class="vthumb" style="${bg}"><span class="vtag">${esc(topicName(v.topic))}</span><svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="none" stroke="#fff" stroke-width="3"/><path d="M26 20 L46 32 L26 44 Z" fill="#fff"/></svg></div><span class="vtitle">${esc(title)}</span>`;
      const pu = pickUrl(v.url);
      const tip = v.imageCredit ? ` title="${esc(v.imageCredit)}"` : '';
      return pu ? `<a class="vcard" href="${esc(safeUrl(pu.u))}" target="_blank" rel="noopener"${tip}>${tag}</a>` : `<div class="vcard"${tip}>${tag}</div>`;
    }).join('');
  }

  function renderTopics() {
    document.getElementById('topicList').innerHTML = C.topics.map((tp, i) =>
      `<a class="topic ${i % 2 ? 'lav' : 'dark'}" href="#research">${esc(tp[lang])}</a>`).join('');
  }

  function renderResearch(t) {
    document.getElementById('tabs').innerHTML = '';
    const items = C.materials;
    const list = items.length ? items : [0, 1, 2].map(() => ({ placeholder: true }));
    document.getElementById('cards').innerHTML = list.map((r, i) => `
      <article class="card${r.kind ? ' card-' + r.kind : ''}">
        <div class="card-top" style="${r.image ? `background:url('${esc(safeUrl(r.image))}') ${esc(r.imagePos || 'center')}/cover` : `background:${GRADS[i % 3]}`}">${r.imageCredit ? `<span class="card-credit">${esc(r.imageCredit)}</span>` : ''}</div>
        <div class="card-body">
          <span class="card-kind">${r.placeholder ? '' : `<span class="kind-pill">${esc(t.kinds[TYPES.indexOf(r.kind)] || '')}</span>`}${r.region ? ' · ' + esc(t.regions[r.region] || '') : ''}${r.topic ? ' · ' + esc(topicName(r.topic)) : ''}</span>
          <h3>${r.url ? `<a class="card-link" href="${esc(safeUrl(pickUrl(r.url).u))}"${ext(pickUrl(r.url).u)}>${esc(r.title?.[lang])}</a>` : esc(r.placeholder ? t.cardTitle : r.title?.[lang])}</h3>
          <p>${esc(r.placeholder ? t.cardText : r.summary?.[lang])}</p>
          ${(() => { if (!r.url) return ''; const u = typeof r.url === 'string' ? { ru: r.url } : r.url; const ls = ['ru', 'en', 'el'].filter((l) => u[l] && l !== lang); return ls.length ? `<div class="card-langs">${ls.map((l) => `<a class="lang-badge" href="${esc(safeUrl(u[l]))}"${ext(u[l])}>${l.toUpperCase()}</a>`).join('')}</div>` : ''; })()}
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
