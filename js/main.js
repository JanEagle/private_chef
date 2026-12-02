(() => {
  const root = document.documentElement;
  root.classList.add('js');

  /* ───────── i18n (Hungarian is the default text in the HTML) ───────── */
  const EN = {
    nav_about: 'About', nav_dishes: 'Dishes', nav_offer: 'Offer', nav_exp: 'Experience', nav_contact: 'Contact',
    act_call: 'Call', act_mail: 'Email',
    rev_label: 'Reviews',
    rev_title: 'In my guests’ <em>own words.</em>',
    hero_eyebrow: 'Private Chef',
    hero_title: 'Fine dining,<br><em>at your place.</em>',
    hero_lead: 'Restaurant-quality dinner in your own home — in Budapest, Vienna and Bratislava.',
    hero_foot: 'Budapest <i>·</i> Vienna <i>·</i> Bratislava',
    cta_request: 'Request a quote', cta_dishes: 'See the dishes',
    about_label: 'The chef',
    about_title: 'One chef, one table, <em>one evening.</em>',
    about_p1: 'I am a professional chef with more than 20 years in kitchens and hospitality. I spent over a decade in the Netherlands, then worked in high-end à la carte restaurants and hotels in Switzerland, France and Belgium — from creating menus to running the kitchen and plating. That experience is what I bring to you: into your kitchen, to your table.',
    path_label: 'Career',
    p1_where: 'Belgium · France', p1_role: 'Head chef · Kitchen manager',
    p1_desc: 'Menu design, plating and recipes; leading a kitchen team of 6–8; cost and quality control.',
    p2_where: 'Switzerland · France · Netherlands', p2_role: 'Freelance chef',
    p2_desc: 'Designing and delivering 3–7 course menus, special diets and allergies, running à la carte service.',
    p3_where: 'Netherlands', p3_role: 'Sous chef · Section head',
    p3_desc: 'À la carte service for 40–300 covers a day, menus for events, buffets and banquets, recipe development.',
    cr1: 'Qualified cook · KISOSZ, 2012', cr2: 'HACCP certified',
    cr3: 'University degree · cultural anthropology, 2002',
    cr4: 'English (advanced) · Dutch (intermediate) · French, German (basic)',
    about_p2: 'For me it is about the balance of colour, flavour and texture: every course is a small composition, to be enjoyed slowly, together.',
    st1: 'years of experience', st2: 'course custom menus', st3: 'many guest reviews',
    offer_label: 'Offer',
    offer_title: 'For every occasion, <em>every taste.</em>',
    cuisine_h: 'Cuisine',
    cu1: 'Contemporary fusion', cu2: 'International classics', cu3: 'Seafood', cu4: 'Italian', cu5: 'Japanese', cu6: 'Hungarian', cu7: 'Vegetarian &amp; vegan',
    cuisine_note: 'Artistic presentation — and, if you like, a little gastronomic history at the table. Allergies and dietary wishes are always taken into account.',
    occ_h: 'Occasions',
    oc1: 'Family &amp; friends dinners', oc2: 'Kids’ menu', oc3: 'Wine pairing', oc4: 'Birthday cake', oc5: 'Christmas dinner', oc6: 'Garden party with BBQ', oc7: 'Corporate events',
    occ_note: 'In your home, a rented apartment or an Airbnb — I come to wherever you are.',
    dishes_label: 'Dishes',
    dishes_title: 'Colour <em>on the plate.</em>',
    dishes_intro: 'Four chapters, four palettes — a selection of the chef’s work.',
    c1_title: 'Verdant', c1_tag: 'Herbs, greens, freshness.',
    c2_title: 'Ember', c2_tag: 'Warm, golden, generous.',
    c3_title: 'Ruby &amp; Indigo', c3_tag: 'Deep colour, bold contrast.',
    c4_title: 'Cream', c4_tag: 'Quiet, delicate, airy.',
    exp_label: 'Experience',
    exp_title: 'The restaurant, <em>in your home.</em>',
    exp_lead: 'No reservations, crowds, parking or waiting — even with children, a big family or many friends.',
    s1_t: 'Personal consultation', s1_p: 'Quick, direct communication: you tell me the occasion, the number of guests and your taste.',
    s2_t: 'Custom menu', s2_p: 'A 4-5-6 course menu tailored to you — with every allergy and dietary wish taken into account.',
    s3_t: 'Cooking on the spot', s3_p: 'I cook and plate in your own kitchen, so you can focus on your guests.',
    s4_t: 'Tidy at the end', s4_p: 'After service, a full clean-up: no dirty dishes, no chaos.',
    table_quote: 'One kitchen,<br><em>many plates.</em>',
    contact_label: 'Contact',
    contact_title: 'Request <em>a quote.</em>',
    contact_p: 'Tell me the occasion, the date, the number of guests and any allergies — I will reply quickly.',
    foot_tag: 'Fine dining experience at your place — éttermi élmény otthon.'
  };
  const META = {
    hu: { title: 'Privátséf — Éttermi élmény otthon', desc: 'Privátséf Budapesten, Bécsben és Pozsonyban: éttermi minőségű, egyedi 4-5-6 fogásos vacsora a saját otthonodban. Private chef — fine dining at your home.', subject: 'Aj%C3%A1nlatk%C3%A9r%C3%A9s' },
    en: { title: 'Private Chef — Fine dining experience at your place', desc: 'Private chef in Budapest, Vienna and Bratislava: restaurant-quality, custom 4-5-6 course dinners in your own home. Éttermi élmény otthon.', subject: 'Quote%20request' }
  };

  const i18nEls = [...document.querySelectorAll('[data-i18n]')];
  i18nEls.forEach(el => { el.dataset.hu = el.innerHTML; });
  const altEls = [...document.querySelectorAll('[data-alt-en]')];
  altEls.forEach(el => { el.dataset.altHu = el.getAttribute('alt'); });
  const mails = [...document.querySelectorAll('.mail,[data-mail]')];
  const descMeta = document.querySelector('meta[name="description"]');
  const ogTitle = document.querySelector('meta[property="og:title"]');

  function setLang(lang, persist) {
    root.lang = lang;
    i18nEls.forEach(el => { el.innerHTML = lang === 'en' ? EN[el.dataset.i18n] : el.dataset.hu; });
    altEls.forEach(el => el.setAttribute('alt', lang === 'en' ? el.dataset.altEn : el.dataset.altHu));
    document.title = META[lang].title;
    if (descMeta) descMeta.content = META[lang].desc;
    if (ogTitle) ogTitle.content = META[lang].title;
    mails.forEach(m => { m.href = 'mailto:info@private-chef.hu?subject=' + META[lang].subject; });
    updateReviews(lang);
    if (persist) { try { localStorage.setItem('lang', lang); } catch (e) {} }
  }

  /* ───────── Reviews (data lives in js/reviews.js) ───────── */
  const COUNTRY_HU = {
    'Denmark': 'Dánia', 'Switzerland': 'Svájc', 'Australia': 'Ausztrália', 'Romania': 'Románia',
    'Belgium': 'Belgium', 'The Netherlands': 'Hollandia', 'France': 'Franciaország',
    'Austria': 'Ausztria', 'Italy': 'Olaszország'
  };
  const revTrack = document.getElementById('revTrack');
  const revAvg = document.getElementById('revAvg');
  const reviews = (window.REVIEWS || []).slice();
  for (let i = reviews.length - 1; i > 0; i--) {            // random order on every visit
    const j = Math.floor(Math.random() * (i + 1));
    [reviews[i], reviews[j]] = [reviews[j], reviews[i]];
  }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  revTrack.innerHTML = reviews.map(r => `
    <figure class="rev${r.text.length > 260 ? ' long' : ''}">
      <blockquote lang="${esc(r.lang || 'en')}">${esc(r.text)}</blockquote>
      <figcaption>
        <div class="who"><b>${esc(r.name)}</b><span>${r.from ? `<span data-country="${esc(r.from)}">${esc(r.from)}</span> · ` : ''}${esc(r.place)}, ${esc(r.year)}</span></div>
        <div class="score">
          <span class="stars" style="--p:${(r.score / 5 * 100).toFixed(1)}%" role="img" aria-label="${r.score.toFixed(2)} / 5"><span>★★★★★</span></span>
          <span data-score="${r.score}">${r.score.toFixed(2)}</span>
        </div>
      </figcaption>
    </figure>`).join('');
  const revAverage = reviews.length ? reviews.reduce((s, r) => s + r.score, 0) / reviews.length : 0;

  function updateReviews(lang) {
    const hu = lang === 'hu';
    const fmt = n => hu ? n.replace('.', ',') : n;
    revTrack.querySelectorAll('[data-country]').forEach(el => {
      el.textContent = hu ? (COUNTRY_HU[el.dataset.country] || el.dataset.country) : el.dataset.country;
    });
    revTrack.querySelectorAll('[data-score]').forEach(el => { el.textContent = fmt(Number(el.dataset.score).toFixed(2)); });
    const avg = fmt(revAverage.toFixed(2)), n = reviews.length;
    revAvg.innerHTML = n ? (hu
      ? `<b>${avg}</b> / 5 · a bemutatott ${n} értékelés átlaga`
      : `<b>${avg}</b> / 5 · average of the ${n} reviews shown`) : '';
    document.getElementById('revPrev').setAttribute('aria-label', hu ? 'Előző vélemény' : 'Previous review');
    document.getElementById('revNext').setAttribute('aria-label', hu ? 'Következő vélemény' : 'Next review');
    revTrack.setAttribute('aria-label', hu ? 'Vendégvélemények' : 'Guest reviews');
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revStep = () => {
    const c = revTrack.querySelector('.rev');
    return c ? c.getBoundingClientRect().width + parseFloat(getComputedStyle(revTrack).columnGap || 16) : 300;
  };
  function revGo(dir) {
    const max = revTrack.scrollWidth - revTrack.clientWidth;
    let target = revTrack.scrollLeft + dir * revStep();
    if (dir > 0 && revTrack.scrollLeft >= max - 4) target = 0;          // wrap around
    else if (dir < 0 && revTrack.scrollLeft <= 4) target = max;
    revTrack.scrollTo({ left: target, behavior: reduceMotion ? 'auto' : 'smooth' });
  }
  let lastUser = 0, hovering = false, inView = false;
  const touched = () => { lastUser = Date.now(); };
  document.getElementById('revPrev').addEventListener('click', () => { touched(); revGo(-1); });
  document.getElementById('revNext').addEventListener('click', () => { touched(); revGo(1); });
  ['pointerdown', 'wheel', 'keydown', 'touchstart'].forEach(ev => revTrack.addEventListener(ev, touched, { passive: true }));
  const revSection = document.getElementById('reviews');
  revSection.addEventListener('pointerenter', () => { hovering = true; });
  revSection.addEventListener('pointerleave', () => { hovering = false; });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(es => { inView = es[0].isIntersecting; }, { threshold: 0.25 }).observe(revSection);
  } else { inView = true; }
  if (!reduceMotion) {
    setInterval(() => {                                                  // gentle auto-slide, pauses on interaction
      if (document.hidden || !inView || hovering || Date.now() - lastUser < 9000) return;
      revGo(1);
    }, 5500);
  }

  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  const initial = saved || ((navigator.language || 'hu').toLowerCase().startsWith('hu') ? 'hu' : 'en');
  if (initial === 'en') setLang('en', false); else updateReviews('hu');

  document.getElementById('langBtn').addEventListener('click', () => {
    setLang(root.lang === 'hu' ? 'en' : 'hu', true);
  });

  /* ───────── Nav ───────── */
  const nav = document.getElementById('nav');
  const burger = document.getElementById('burger');
  const onScroll = () => nav.classList.toggle('solid', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const closeMenu = () => { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; };
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });
  document.querySelectorAll('#navLinks a').forEach(a => a.addEventListener('click', closeMenu));

  /* ───────── Reveal on scroll ───────── */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('in'));
  }

  /* ───────── Lightbox ───────── */
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const tiles = [...document.querySelectorAll('.tile')];
  let idx = 0;

  function show(i) {
    idx = (i + tiles.length) % tiles.length;
    const img = tiles[idx].querySelector('img');
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt;
  }
  tiles.forEach((t, i) => t.addEventListener('click', () => { show(i); lb.showModal(); }));
  lb.querySelector('.lb-close').addEventListener('click', () => lb.close());
  lb.querySelector('.lb-prev').addEventListener('click', () => show(idx - 1));
  lb.querySelector('.lb-next').addEventListener('click', () => show(idx + 1));
  lb.addEventListener('click', e => { if (e.target === lb || e.target === lbImg) lb.close(); });
  lb.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
