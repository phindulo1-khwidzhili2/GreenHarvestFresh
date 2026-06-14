/* =========================================================================
   GreenHarvestFresh — site behaviour
   ========================================================================= */
(function () {
  const WHATSAPP = '27123456789'; // demo number, +27 12 345 6789
  const I = {
    menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
    close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    arr:'<svg class="arr" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>',
    check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M20 6 9 17l-5-5"/></svg>',
    chevL:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>',
    chevR:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>',
    up:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',
    wa:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-1.7-.1-.4-.1-.9-.3-1.6-.6-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.4-1.1-2.7s.7-1.9 1-2.2c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5.2.5.7 1.7.7 1.8.1.1.1.3 0 .4l-.3.5-.4.4c-.1.1-.3.3-.1.5.1.3.6 1 1.3 1.6.9.8 1.6 1 1.9 1.2.2.1.4.1.5-.1l.6-.7c.2-.2.3-.2.5-.1l1.6.8c.2.1.4.2.4.3.1.1.1.6-.1 1.1Z"/></svg>',
    pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/></svg>',
    mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    fb:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H7v3h3v6h3v-6h3l1-3h-4v-2c0-.6.4-1 1-1Z"/></svg>',
    ig:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
    li:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.9 8H4v12h2.9V8ZM5.4 3.6a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4ZM20 13.4c0-3-1.6-4.4-3.8-4.4-1.7 0-2.5.9-2.9 1.6V8H10.4v12h2.9v-6.3c0-1.3.2-2.5 1.8-2.5s1.7 1.5 1.7 2.6V20H20v-6.6Z"/></svg>',
    leaf:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 20A7 7 0 0 1 9.8 6.1 7 7 0 0 1 20 3c0 9.4-6.7 14-12 16"/><path d="M6 18c0-4 3-8 9-9"/></svg>',
    shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>',
    truck:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h11v9H3zM14 9h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/></svg>',
    award:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="5"/><path d="m8.2 12-1.7 8L12 17l5.5 3-1.7-8"/></svg>',
    grid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>',
    drop:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z"/></svg>',
    box:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 8 12 3 3 8l9 5 9-5Z"/><path d="M3 8v8l9 5 9-5V8"/></svg>',
    sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg>',
    people:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M21 20c0-2.6-1.6-4.8-4-5.6"/></svg>',
    cart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 4h2l2.4 12.4A2 2 0 0 0 9.4 18h8.5a2 2 0 0 0 2-1.6L21 8H6"/><circle cx="9" cy="21" r="1.4"/><circle cx="18" cy="21" r="1.4"/></svg>',
    quote:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 9V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h2"/><rect x="9" y="8" width="12" height="13" rx="2"/></svg>',
  };
  window.GHF_ICON = I;

  const PAGES = [
    ['index.html','Home','home'],
    ['about.html','About','about'],
    ['products.html','Products','products'],
    ['packaging.html','Sizing & Packaging','packaging'],
    ['how-to-order.html','How to Order','order'],
    ['gallery.html','Gallery','gallery'],
    ['sustainability.html','Sustainability','sustainability'],
    ['contact.html','Contact','contact'],
  ];

  const mark = `<svg class="mark" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="24" cy="24" r="22" fill="#15401F"/>
    <path d="M24 36C16 32 14 23 16 14c7-1 12 2 14 8 1-3 4-5 4-5 1 6-1 13-10 19Z" fill="#6FA84B"/>
    <path d="M24 36c0-7 2-12 6-15" stroke="#F4A406" stroke-width="2" fill="none" stroke-linecap="round"/>
  </svg>`;

  function buildHeader(active) {
    const links = PAGES.map(([href, label, key]) =>
      `<a href="${href}"${key === active ? ' aria-current="page"' : ''}>${label}</a>`).join('');
    return `
    <header class="site-header" id="siteHeader">
      <div class="wrap nav">
        <a class="brand" href="index.html" aria-label="GreenHarvestFresh home">
          ${mark}<span>GreenHarvestFresh<small>Farm-fresh produce · since 2010</small></span>
        </a>
        <nav class="nav-links" aria-label="Primary">${links}</nav>
        <div class="nav-cta">
          <a class="btn btn--sm" href="contact.html">Request a quote ${I.arr}</a>
          <button class="nav-toggle" id="navToggle" aria-label="Open menu" aria-expanded="false">${I.menu}</button>
        </div>
      </div>
    </header>
    <div class="mobile-menu" id="mobileMenu">
      ${PAGES.map(([href, label, key]) => `<a href="${href}"${key === active ? ' aria-current="page"' : ''}>${label}</a>`).join('')}
      <a class="btn" href="contact.html">Request a quote ${I.arr}</a>
    </div>`;
  }

  function buildFooter() {
    return `
    <footer class="site-footer">
      <div class="wrap">
        <div class="footer-grid">
          <div>
            <a class="brand" href="index.html">${mark}<span>GreenHarvestFresh</span></a>
            <p style="max-width:34ch">Premium fruits and vegetables, grown, graded and packed for supermarkets, restaurants, wholesalers and households across the region.</p>
            <div class="socials">
              <a href="#" aria-label="Facebook">${I.fb}</a>
              <a href="#" aria-label="Instagram">${I.ig}</a>
              <a href="#" aria-label="LinkedIn">${I.li}</a>
              <a href="https://wa.me/${WHATSAPP}" aria-label="WhatsApp">${I.wa}</a>
            </div>
          </div>
          <div>
            <h4>Explore</h4>
            <ul class="footer-links">
              <li><a href="about.html">About us</a></li>
              <li><a href="sustainability.html">Sustainability</a></li>
              <li><a href="gallery.html">Gallery</a></li>
              <li><a href="how-to-order.html">How to order</a></li>
            </ul>
          </div>
          <div>
            <h4>Produce</h4>
            <ul class="footer-links">
              <li><a href="products.html">Fresh fruits</a></li>
              <li><a href="products.html">Fresh vegetables</a></li>
              <li><a href="packaging.html">Sizing & packaging</a></li>
              <li><a href="contact.html">Bulk orders</a></li>
            </ul>
          </div>
          <div>
            <h4>Stay in season</h4>
            <p style="margin-bottom:.4rem">Harvest news, seasonal availability and price lists, monthly.</p>
            <form class="subscribe" data-newsletter>
              <input type="email" placeholder="you@company.com" aria-label="Email address" required>
              <button type="submit">Join</button>
            </form>
            <div style="display:flex;gap:.6rem;margin-top:1.4rem;align-items:flex-start;color:#8C9A78;font-size:.82rem">
              ${I.pin}<span>14 Orchard Road, Greenfields Agri-Park, Johannesburg</span>
            </div>
          </div>
        </div>
        <div class="foot-bottom">
          <span>© ${new Date().getFullYear()} GreenHarvestFresh (Pty) Ltd · All rights reserved</span>
          <span>PLU-CERTIFIED · GLOBALG.A.P · COLD-CHAIN VERIFIED</span>
        </div>
      </div>
    </footer>`;
  }

  function buildFabs() {
    return `<div class="fab-stack">
      <a class="fab wa" href="https://wa.me/${WHATSAPP}" aria-label="Chat on WhatsApp" target="_blank" rel="noopener">${I.wa}</a>
      <button class="fab top" id="toTop" aria-label="Back to top">${I.up}</button>
    </div>`;
  }

  /* ---------- mount shared chrome ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    const active = document.body.dataset.page || '';
    const h = document.getElementById('header-mount');
    const f = document.getElementById('footer-mount');
    if (h) h.innerHTML = buildHeader(active);
    if (f) f.innerHTML = buildFooter();
    document.body.insertAdjacentHTML('beforeend', buildFabs());
    wire();
  });

  function wire() {
    /* preloader */
    const pl = document.getElementById('preloader');
    if (pl) window.addEventListener('load', () => setTimeout(() => pl.classList.add('hide'), 250));
    setTimeout(() => pl && pl.classList.add('hide'), 1600); // safety

    /* header shadow + back to top */
    const header = document.getElementById('siteHeader');
    const toTop = document.getElementById('toTop');
    const onScroll = () => {
      const y = window.scrollY;
      if (header) header.classList.toggle('scrolled', y > 8);
      if (toTop) toTop.classList.toggle('show', y > 600);
    };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    toTop && toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    /* mobile menu */
    const tog = document.getElementById('navToggle');
    const mm = document.getElementById('mobileMenu');
    if (tog && mm) {
      tog.addEventListener('click', () => {
        const open = mm.classList.toggle('open');
        tog.innerHTML = open ? I.close : I.menu;
        tog.setAttribute('aria-expanded', open);
      });
      mm.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
        mm.classList.remove('open'); tog.innerHTML = I.menu; tog.setAttribute('aria-expanded', false);
      }));
    }

    /* reveal on scroll */
    const io = new IntersectionObserver((es) => {
      es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: .12 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));

    /* animated counters */
    const counters = document.querySelectorAll('[data-count]');
    if (counters.length) {
      const cio = new IntersectionObserver((es) => {
        es.forEach(e => {
          if (!e.isIntersecting) return;
          const el = e.target, target = +el.dataset.count, suf = el.dataset.suffix || '';
          let n = 0; const step = Math.max(1, target / 60);
          const tick = () => { n += step; if (n >= target) { el.textContent = target.toLocaleString() + suf; }
            else { el.textContent = Math.floor(n).toLocaleString() + suf; requestAnimationFrame(tick); } };
          tick(); cio.unobserve(el);
        });
      }, { threshold: .5 });
      counters.forEach(c => cio.observe(c));
    }

    initCarousel(); initFilters(); initLightbox(); initFAQ(); initForms(); initNewsletter();
  }

  /* ---------- testimonials carousel ---------- */
  function initCarousel() {
    const car = document.querySelector('[data-carousel]'); if (!car) return;
    const track = car.querySelector('.slides-track');
    const slides = [...car.querySelectorAll('.slide')];
    const dotsWrap = car.querySelector('.carousel-nav');
    let i = 0, timer;
    slides.forEach((_, k) => {
      const b = document.createElement('button'); b.className = 'dot-btn' + (k ? '' : ' active');
      b.setAttribute('aria-label', 'Slide ' + (k + 1)); b.addEventListener('click', () => go(k));
      dotsWrap.appendChild(b);
    });
    const dots = [...dotsWrap.children];
    function go(n) { i = (n + slides.length) % slides.length; track.style.transform = `translateX(-${i * 100}%)`;
      dots.forEach((d, k) => d.classList.toggle('active', k === i)); reset(); }
    function reset() { clearInterval(timer); timer = setInterval(() => go(i + 1), 6000); }
    car.querySelector('.car-arrow.next').addEventListener('click', () => go(i + 1));
    car.querySelector('.car-arrow.prev').addEventListener('click', () => go(i - 1));
    reset();
  }

  /* ---------- product filter + search ---------- */
  function initFilters() {
    const grid = document.querySelector('[data-products]'); if (!grid) return;
    const items = [...grid.querySelectorAll('.product')];
    const filters = document.querySelectorAll('.filter');
    const search = document.getElementById('productSearch');
    const empty = document.querySelector('.empty');
    let cat = 'all', q = '';
    function apply() {
      let shown = 0;
      items.forEach(it => {
        const okCat = cat === 'all' || it.dataset.cat === cat;
        const okQ = !q || it.dataset.name.includes(q);
        const show = okCat && okQ; it.style.display = show ? '' : 'none'; if (show) shown++;
      });
      if (empty) empty.style.display = shown ? 'none' : 'block';
    }
    filters.forEach(f => f.addEventListener('click', () => {
      filters.forEach(x => x.classList.remove('active')); f.classList.add('active'); cat = f.dataset.filter; apply();
    }));
    search && search.addEventListener('input', e => { q = e.target.value.trim().toLowerCase(); apply(); });
  }

  /* ---------- gallery lightbox ---------- */
  function initLightbox() {
    const grid = document.querySelector('[data-gallery]'); if (!grid) return;
    const tiles = [...grid.querySelectorAll('.tile')];
    const lb = document.getElementById('lightbox');
    const stage = lb.querySelector('.lb-stage'); const cap = lb.querySelector('.lb-cap');
    let idx = 0;
    function open(n) { idx = (n + tiles.length) % tiles.length; const t = tiles[idx];
      stage.innerHTML = t.dataset.svg || t.innerHTML; cap.textContent = t.dataset.cap || '';
      lb.classList.add('open'); document.body.style.overflow = 'hidden'; }
    function close() { lb.classList.remove('open'); document.body.style.overflow = ''; }
    tiles.forEach((t, k) => t.addEventListener('click', () => open(k)));
    lb.querySelector('.lb-close').addEventListener('click', close);
    lb.querySelector('.lb-next').addEventListener('click', () => open(idx + 1));
    lb.querySelector('.lb-prev').addEventListener('click', () => open(idx - 1));
    lb.addEventListener('click', e => { if (e.target === lb) close(); });
    document.addEventListener('keydown', e => { if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') open(idx + 1); if (e.key === 'ArrowLeft') open(idx - 1); });
  }

  /* ---------- FAQ accordion ---------- */
  function initFAQ() {
    document.querySelectorAll('.faq .q').forEach(q => {
      q.addEventListener('click', () => {
        const a = q.nextElementSibling; const open = q.getAttribute('aria-expanded') === 'true';
        q.setAttribute('aria-expanded', !open);
        a.style.maxHeight = open ? null : a.scrollHeight + 'px';
      });
    });
  }

  /* ---------- form validation ---------- */
  function initForms() {
    document.querySelectorAll('form[data-validate]').forEach(form => {
      form.addEventListener('submit', e => {
        e.preventDefault(); let ok = true;
        form.querySelectorAll('[required]').forEach(inp => {
          const field = inp.closest('.field'); let bad = !inp.value.trim();
          if (inp.type === 'email' && inp.value) bad = !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(inp.value);
          field && field.classList.toggle('invalid', bad); if (bad) ok = false;
        });
        if (!ok) return;
        const s = form.querySelector('.form-success');
        form.querySelectorAll('input,select,textarea,button').forEach(el => el.disabled = true);
        if (s) s.classList.add('show');
        form.reset();
        setTimeout(() => form.querySelectorAll('input,select,textarea,button').forEach(el => el.disabled = false), 100);
      });
      form.querySelectorAll('input,select,textarea').forEach(inp =>
        inp.addEventListener('input', () => inp.closest('.field') && inp.closest('.field').classList.remove('invalid')));
    });
  }

  /* ---------- newsletter ---------- */
  function initNewsletter() {
    document.querySelectorAll('form[data-newsletter]').forEach(f => {
      f.addEventListener('submit', e => {
        e.preventDefault(); const inp = f.querySelector('input');
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(inp.value)) { inp.focus(); return; }
        f.classList.add('ok'); inp.value = ''; inp.placeholder = 'Subscribed ✓';
        const btn = f.querySelector('button'); if (btn) { btn.textContent = 'Done'; }
      });
    });
  }
})();
