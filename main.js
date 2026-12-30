(function () {
  'use strict';

  // ---------- Language ----------
  // Each language has its own page (/, /en/, /fr/), built by tools/build-pages.js.
  // The page language comes from <html lang>; the menu links to the other pages.
  var current = document.documentElement.lang;
  var STATUS = {
    en: { opening: 'Your email app is opening with the message ready to send.', invalid: 'Some fields need attention. Check the messages below each field.',
          sending: 'Sending your message…', sent: 'Thank you. Your message has been sent. We\u2019ll get back to you within a few working days.', failed: 'Your message could not be sent. Please email us at info@convoyconnect.nl.' },
    nl: { opening: 'Uw e-mailprogramma opent met het bericht klaar om te versturen.', invalid: 'Enkele velden hebben aandacht nodig. Bekijk de meldingen onder de velden.',
          sending: 'Uw bericht wordt verstuurd…', sent: 'Bedankt. Uw bericht is verstuurd. We reageren binnen enkele werkdagen.', failed: 'Het versturen is niet gelukt. Mail ons op info@convoyconnect.nl.' },
    fr: { opening: 'Votre messagerie s\u2019ouvre avec le message prêt à être envoyé.', invalid: 'Certains champs demandent votre attention. Consultez les messages sous chaque champ.',
          sending: 'Envoi de votre message…', sent: 'Merci. Votre message a été envoyé. Nous répondons sous quelques jours ouvrables.', failed: 'L\u2019envoi n\u2019a pas abouti. Écrivez-nous à info@convoyconnect.nl.' }
  };

  // Language dropdown
  var langBtn = document.querySelector('.lang-menu__btn');
  var langList = document.getElementById('lang-list');
  function setLangMenu(open) {
    langList.hidden = !open;
    langBtn.setAttribute('aria-expanded', String(open));
  }
  langBtn.addEventListener('click', function () { setLangMenu(langList.hidden); });
  document.addEventListener('click', function (e) {
    if (!langList.hidden && !e.target.closest('.lang-menu')) setLangMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !langList.hidden) { setLangMenu(false); langBtn.focus(); }
  });
  // Keep the visitor on the same section when switching language
  document.querySelectorAll('.lang__btn').forEach(function (a) {
    a.addEventListener('click', function () {
      if (location.hash) a.setAttribute('href', a.getAttribute('href').split('#')[0] + location.hash);
    });
  });

  // ---------- Logo: reload the page from the top ----------
  // Drops any #section from the address and stops the browser restoring the old scroll position
  document.querySelector('.site-header .brand').addEventListener('click', function (e) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // keep "open in new tab"
    e.preventDefault();
    try { history.scrollRestoration = 'manual'; } catch (err) {}
    window.scrollTo(0, 0);
    window.location.href = window.location.pathname;
  });

  // ---------- Header: scrolled state + mobile menu ----------
  var header = document.querySelector('.site-header');
  var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 4); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  function closeNav() { nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); }
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) closeNav(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { closeNav(); toggle.focus(); }
  });

  // Highlight the section currently in view
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav__list a'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) {
          if (a.getAttribute('href') === '#' + en.target.id) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (a) { var s = document.querySelector(a.getAttribute('href')); if (s) io.observe(s); });
  }

  // ---------- Tabs (WAI-ARIA pattern) ----------
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { selectTab(t); });
    t.addEventListener('keydown', function (e) {
      var next = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      selectTab(tabs[(next + tabs.length) % tabs.length], true);
    });
  });

  // ---------- Contact form: validate, then send it through our own Google Workspace (Apps Script) ----------
  // FORM_ENDPOINT is the web app address of the Apps Script in the Workspace account of info@convoyconnect.nl.
  // Left empty, the form falls back to opening a pre-filled email in the visitor's own email program.
  var FORM_ENDPOINT = 'https://script.google.com/macros/s/AKfycbzDSdttYWJJOmd1ytHzUqFTnBrArne_716JaqKQdlLB6Yjwp4E_3jXgWln7bDxQZjwF3w/exec';
  // Buttons like "Donate" jump to the form with the matching request type chosen
  document.querySelectorAll('[data-form-type]').forEach(function (link) {
    link.addEventListener('click', function () {
      document.getElementById('f-type').selectedIndex = parseInt(link.dataset.formType, 10);
    });
  });
  var form = document.getElementById('contact-form');
  var status = form.querySelector('.form__status');
  var rules = {
    'f-name': function (v) { return v.trim().length > 0; },
    'f-email': function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); },
    'f-msg': function (v) { return v.trim().length > 0; }
  };
  function check(id) {
    var input = document.getElementById(id);
    var ok = rules[id](input.value);
    input.setAttribute('aria-invalid', String(!ok));
    document.getElementById(id + '-err').hidden = ok;
    return ok;
  }
  Object.keys(rules).forEach(function (id) {
    var input = document.getElementById(id);
    input.addEventListener('blur', function () { if (input.value) check(id); });
    input.addEventListener('input', function () { if (input.getAttribute('aria-invalid') === 'true') check(id); });
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = Object.keys(rules).filter(function (id) { return !check(id); });
    if (bad.length) {
      status.textContent = STATUS[current].invalid;
      document.getElementById(bad[0]).focus();
      return;
    }
    var f = form.elements;
    if (!FORM_ENDPOINT) {
      var subject = f.type.value + ' | ' + f.name.value + (f.organisation.value ? ' (' + f.organisation.value + ')' : '');
      var body = f.message.value + '\n\n' + f.name.value + '\n' + (f.organisation.value ? f.organisation.value + '\n' : '') + f.email.value;
      status.textContent = STATUS[current].opening;
      window.location.href = 'mailto:info@convoyconnect.nl?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      return;
    }
    var button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    status.textContent = STATUS[current].sending;
    var data = new URLSearchParams();
    ['name', 'organisation', 'email', 'type', 'message', 'website'].forEach(function (k) { data.append(k, f[k].value); });
    fetch(FORM_ENDPOINT, { method: 'POST', body: data })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (!res.ok) throw new Error(res.fout || 'failed');
        status.textContent = STATUS[current].sent;
        form.reset();
      })
      .catch(function () { status.textContent = STATUS[current].failed; })
      .then(function () { button.disabled = false; });
  });

  // ---------- Video hero: scroll position picks the frame ----------
  var hero = document.querySelector('.vhero');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (hero && !reduce.matches) {
    var FRAMES = 110;
    var canvas = hero.querySelector('.vhero__canvas');
    var ctx = canvas.getContext('2d');
    var panels = Array.prototype.slice.call(hero.querySelectorAll('.vhero__panel'));
    var bar = hero.querySelector('.vhero__progress');
    var imgs = new Array(FRAMES);
    var shown = -1, frameGoal = 0, frameAt = 0, ticking = false;

    hero.classList.remove('is-static');

    function src(i) { return '/hero/hero-' + String(i).padStart(3, '0') + '.webp'; }
    // Load coarse frames first (every 8th), then fill in, so scrubbing works early
    var order = [];
    [8, 4, 2, 1].forEach(function (step) {
      for (var i = 0; i < FRAMES; i += step) if (order.indexOf(i) < 0) order.push(i);
    });
    var next = 0;
    function loadMore() {
      if (next >= order.length) return;
      var i = order[next++], img = new Image();
      img.decoding = 'async';
      img.onload = function () { imgs[i] = img; if (Math.abs(i - frameAt) < 2 || shown < 0) draw(true); loadMore(); };
      img.onerror = loadMore;
      img.src = src(i);
    }
    for (var k = 0; k < 4; k++) loadMore();

    function nearestLoaded(i) {
      for (var d = 0; d < FRAMES; d++) {
        if (imgs[i - d]) return i - d;
        if (imgs[i + d]) return i + d;
      }
      return -1;
    }

    function size() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      shown = -1; draw(true);
    }

    function paint(img, alpha) {
      var cw = canvas.width, ch = canvas.height;
      var s = Math.max(cw / img.width, ch / img.height);   // object-fit: cover
      var w = img.width * s, h = img.height * s;
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
      ctx.globalAlpha = 1;
    }

    // Draw the frame at `frameAt`, blending the next frame in by the fractional part
    // so slow scrolling moves smoothly instead of stepping from frame to frame
    function draw(force) {
      var key = Math.round(frameAt * 20);
      if (key === shown && !force) return;
      var a = Math.floor(frameAt), t = frameAt - a;
      if (imgs[a] && (t < 0.05 || !imgs[a + 1])) {
        paint(imgs[a], 1);
      } else if (imgs[a] && imgs[a + 1]) {
        paint(imgs[a], 1);
        paint(imgs[a + 1], t);
      } else {
        var i = nearestLoaded(Math.round(frameAt));
        if (i < 0) return;
        paint(imgs[i], 1);
      }
      shown = key;
    }

    var stage = hero.querySelector('.vhero__stage');
    // the header's compact (scrolled) height, which is where the stage pins
    var headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 76;

    // 0 when the hero reaches the header, 1 when the pinned stage is about to scroll away
    function progress() {
      var span = hero.offsetHeight - stage.offsetHeight;
      return Math.min(1, Math.max(0, (headerH - hero.getBoundingClientRect().top) / span));
    }

    // Panel opacity: fades over 6% of the scroll at each edge; the first panel starts
    // fully visible and the last one stays visible at the end
    var EDGE = 0.06;
    function opacity(p, from, to) {
      if (p < from || p > to) return 0;
      var fadeIn = from === 0 ? 1 : (p - from) / EDGE;
      var fadeOut = to > 1 ? 1 : (to - p) / EDGE;
      return Math.min(1, fadeIn, fadeOut);
    }

    var lastP = -1;
    function update() {
      var p = progress();
      if (p === lastP) return; // e.g. scrolled past the hero: nothing to redo
      lastP = p;
      frameGoal = p * (FRAMES - 1);
      bar.style.setProperty('--p', p.toFixed(4));
      panels.forEach(function (el) {
        var o = opacity(p, parseFloat(el.dataset.from), parseFloat(el.dataset.to));
        el.style.setProperty('--o', o.toFixed(3));
        el.classList.toggle('is-on', o > 0.05);
      });
      if (!ticking) { ticking = true; requestAnimationFrame(tick); }
    }

    // Ease toward the frameGoal frame so fast scrolls still look like smooth footage
    function tick() {
      frameAt += (frameGoal - frameAt) * 0.2;
      if (Math.abs(frameGoal - frameAt) < 0.01) frameAt = frameGoal;
      draw(false);
      if (frameAt !== frameGoal) requestAnimationFrame(tick); else ticking = false;
    }

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', size);
    reduce.addEventListener && reduce.addEventListener('change', function (e) { if (e.matches) location.reload(); });
    size(); update();
  }

  // ---------- Benchmark figures: count up once they scroll into view ----------
  var figures = Array.prototype.slice.call(document.querySelectorAll('[data-count]'));
  function formatFigure(el, value) {
    var dec = parseInt(el.dataset.decimals || '0', 10);
    var text = value.toFixed(dec);
    if (document.documentElement.lang !== 'en') text = text.replace('.', ',');
    el.textContent = text + (el.dataset.suffix || '');
  }
  function countUp(el) {
    var end = parseFloat(el.dataset.count), start = null, DURATION = 2500;
    el.dataset.done = 'running';
    function step(now) {
      if (start === null) start = now;
      var t = Math.min(1, (now - start) / DURATION);
      var eased = 1 - Math.pow(1 - t, 3);            // ease-out: fast start, gentle landing
      formatFigure(el, end * eased);
      if (t < 1) requestAnimationFrame(step); else el.dataset.done = 'yes';
    }
    requestAnimationFrame(step);
  }
  if (figures.length && !reduce.matches && 'IntersectionObserver' in window) {
    figures.forEach(function (el) { formatFigure(el, 0); });
    var fo = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        countUp(en.target);
        fo.unobserve(en.target);
      });
    }, { threshold: 0.6 });
    figures.forEach(function (el) { fo.observe(el); });
  } else {
    figures.forEach(function (el) { formatFigure(el, parseFloat(el.dataset.count)); });
  }

  // ---------- Route diagram: the red line follows the scroll, both ways ----------
  var route = document.querySelector('.route');
  if (route && !reduce.matches) {
    var line = route.querySelector('.route__path--live');
    var routeTicking = false;
    route.classList.add('is-live');

    // 0 once the diagram's top has risen to 72% of the screen height,
    // 1 when its bottom reaches 68% (78% on desktop, so the line arrives a little sooner there)
    var wide = window.matchMedia('(min-width: 1024px)');
    function routeProgress() {
      var r = route.getBoundingClientRect(), vh = window.innerHeight;
      var start = vh * 0.72, end = vh * (wide.matches ? 0.78 : 0.68);
      return Math.min(1, Math.max(0, (start - r.top) / (r.height + start - end)));
    }
    // The line eases toward the scroll position instead of jumping to it,
    // so fast scrolls (big jumps per frame) still draw smoothly
    var routeGoal = routeProgress(), routeAt = routeGoal;
    // The red line is a painted stroke: thick at the start, thinner further on,
    // with a round start and an egg-shaped round front that moves while you scroll
    var shape = route.querySelector('.route__shape');
    var SEG = [[70,60, 70,160, 330,140, 330,240], [330,240, 330,340, 110,330, 300,410]];
    var PTS = [];
    SEG.forEach(function (s, k) {
      for (var i = 0; i < 160; i++) {
        var u = i / 160, v = 1 - u;
        PTS.push([v*v*v*s[0] + 3*v*v*u*s[2] + 3*v*u*u*s[4] + u*u*u*s[6],
                  v*v*v*s[1] + 3*v*v*u*s[3] + 3*v*u*u*s[5] + u*u*u*s[7]]);
      }
    });
    PTS.push([300, 410]);
    var LEN = [0];
    for (var q = 1; q < PTS.length; q++) LEN.push(LEN[q-1] + Math.hypot(PTS[q][0]-PTS[q-1][0], PTS[q][1]-PTS[q-1][1]));
    var TOTAL = LEN[LEN.length - 1];
    function halfWidth(t) { return (7.4 * Math.pow(1 - t, 0.8) + 3.8 * t) / 2; }
    function strokePath(p) {
      if (p <= 0.002) return '';
      var stop = p * TOTAL, pts = [];
      for (var i = 0; i < PTS.length && LEN[i] < stop; i++) pts.push(PTS[i]);
      var j = Math.min(pts.length, PTS.length - 1), f = (stop - LEN[j-1]) / ((LEN[j] - LEN[j-1]) || 1);
      pts.push([PTS[j-1][0] + (PTS[j][0]-PTS[j-1][0]) * f, PTS[j-1][1] + (PTS[j][1]-PTS[j-1][1]) * f]);
      if (pts.length < 2) return '';
      var L = [], R = [], n = pts.length, d = 0, prev = pts[0];
      for (var k = 0; k < n; k++) {
        var a = pts[Math.max(0, k-1)], b = pts[Math.min(n-1, k+1)];
        var dx = b[0]-a[0], dy = b[1]-a[1], m = Math.hypot(dx, dy) || 1;
        d += Math.hypot(pts[k][0]-prev[0], pts[k][1]-prev[1]); prev = pts[k];
        var h = halfWidth(d / TOTAL), nx = -dy/m*h, ny = dx/m*h;
        L.push([pts[k][0]+nx, pts[k][1]+ny]); R.push([pts[k][0]-nx, pts[k][1]-ny]);
      }
      function cap(c, a, b, len) {
        // half ellipse from a to b around c, reaching len beyond c along the stroke direction
        var out = [], hx = (a[0]-b[0])/2, hy = (a[1]-b[1])/2, h = Math.hypot(hx, hy) || 1;
        var tx = hy/h, ty = -hx/h;
        for (var s = 1; s < 16; s++) {
          var ang = Math.PI * s / 16;
          out.push([c[0] + hx*Math.cos(ang) + tx*len*Math.sin(ang), c[1] + hy*Math.cos(ang) + ty*len*Math.sin(ang)]);
        }
        return out;
      }
      var end = pts[n-1], hEnd = Math.hypot(L[n-1][0]-R[n-1][0], L[n-1][1]-R[n-1][1]) / 2;
      var all = L.concat(cap(end, L[n-1], R[n-1], hEnd * 1.9), R.reverse(), cap(pts[0], R[n-1], L[0], halfWidth(0)));
      return 'M' + all.map(function (pt) { return pt[0].toFixed(1) + ' ' + pt[1].toFixed(1); }).join(' L') + 'Z';
    }
    function paintRoute() {
      line.style.strokeDashoffset = (1 - routeAt).toFixed(4);
      if (shape) shape.setAttribute('d', strokePath(routeAt));
      route.classList.toggle('reach-mid', routeAt > 0.5);
      route.classList.toggle('reach-b', routeAt > 0.97);
    }
    function routeTick() {
      routeAt += (routeGoal - routeAt) * 0.22;
      if (Math.abs(routeGoal - routeAt) < 0.001) routeAt = routeGoal;
      paintRoute();
      if (routeAt !== routeGoal) requestAnimationFrame(routeTick); else routeTicking = false;
    }
    function onRouteScroll() {
      routeGoal = routeProgress();
      if (!routeTicking && routeGoal !== routeAt) { routeTicking = true; requestAnimationFrame(routeTick); }
    }
    window.addEventListener('scroll', onRouteScroll, { passive: true });
    window.addEventListener('resize', onRouteScroll);
    paintRoute();
  }

  document.getElementById('year').textContent = new Date().getFullYear();
})();
