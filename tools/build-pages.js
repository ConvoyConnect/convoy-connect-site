// Builds the homepage in three languages, each on its own address so search engines can index all three:
//   /           Dutch    (index.html)
//   /en/        English  (en/index.html)
//   /fr/        French   (fr/index.html)
// Source: tools/home-template.html (English text) and tools/translations.js (Dutch and French text).
// Run from the Website folder: node tools/build-pages.js
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://convoyconnect.nl';
const T = require('./translations.js');
const template = fs.readFileSync(path.join(__dirname, 'home-template.html'), 'utf8');

const LANGS = {
  nl: { file: 'index.html', url: '/', locale: 'nl_NL', name: 'Nederlands' },
  en: { file: 'en/index.html', url: '/en/', locale: 'en_GB', name: 'English' },
  fr: { file: 'fr/index.html', url: '/fr/', locale: 'fr_FR', name: 'Français' },
};
const ORDER = ['en', 'fr', 'nl'];   // order in the language menu
const X_DEFAULT = 'en';             // shown to searchers whose language is none of the three

// Title and descriptions in the <head>; English is read from the template
const META = {
  nl: {
    title: 'Convoy Connect | Overtollige medische apparatuur voor humanitaire hulp',
    desc: 'Stichting Convoy Connect koppelt overtollige medische apparatuur uit Nederland aan humanitaire organisaties. Wij regelen en financieren het transport daartussen.',
    ogDesc: 'Overtollige medische apparatuur uit Nederland voor hulporganisaties in conflictgebieden. Wij regelen en financieren het transport daartussen.',
  },
  fr: {
    title: 'Convoy Connect | Matériel médical excédentaire pour l’aide humanitaire',
    desc: 'La Stichting Convoy Connect met en relation le matériel médical excédentaire des Pays-Bas avec des organisations humanitaires. Nous organisons et finançons le transport entre les deux.',
    ogDesc: 'Du matériel médical excédentaire des Pays-Bas pour des organisations humanitaires dans les zones de conflit. Nous organisons et finançons le transport entre les deux.',
  },
};

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = s => esc(s).replace(/"/g, '&quot;');

function must(cond, msg) { if (!cond) throw new Error(msg); }

// Replace the content of every element that has data-i18n="key" with the translation (as plain text,
// like the old in-browser switch did). Elements are handled in document order; a nested element
// inside a replaced one disappears with it, again as before.
function translate(html, dict, missing) {
  let out = '';
  let pos = 0;
  const re = /data-i18n="([^"]+)"/g;
  let m;
  while ((m = re.exec(html))) {
    const key = m[1];
    const open = html.lastIndexOf('<', m.index);
    const tag = /^<([a-zA-Z0-9]+)/.exec(html.slice(open))[1];
    const openEnd = html.indexOf('>', m.index) + 1;
    // find the matching closing tag
    let depth = 1, i = openEnd;
    const tagRe = new RegExp('<(/?)' + tag + '\\b[^>]*>', 'gi');
    tagRe.lastIndex = openEnd;
    let t;
    while ((t = tagRe.exec(html))) {
      depth += t[1] ? -1 : 1;
      if (depth === 0) { i = t.index; break; }
    }
    must(depth === 0, 'no closing tag for ' + key);
    if (dict[key] == null) { missing.push(key); continue; }
    out += html.slice(pos, openEnd) + esc(dict[key]);
    pos = i;
    re.lastIndex = i;
  }
  return out + html.slice(pos);
}

function replaceOnce(html, from, to) {
  must(html.includes(from), 'not found: ' + from);
  return html.replace(from, to);
}

const enTitle = /<title>([^<]*)<\/title>/.exec(template)[1];
const enDesc = /<meta name="description" content="([^"]*)">/.exec(template)[1];
const enOgDesc = /<meta property="og:description" content="([^"]*)">/.exec(template)[1];
META.en = { title: enTitle, desc: enDesc, ogDesc: enOgDesc, raw: true };

const hreflangs = ORDER.map(l => `  <link rel="alternate" hreflang="${l}" href="${SITE}${LANGS[l].url}">`)
  .concat(`  <link rel="alternate" hreflang="x-default" href="${SITE}${LANGS[X_DEFAULT].url}">`).join('\n');

for (const lang of Object.keys(LANGS)) {
  const L = LANGS[lang];
  const meta = META[lang];
  const a = s => (meta.raw ? s : escAttr(s));
  let html = template;
  const missing = [];

  if (lang !== 'en') html = translate(html, T[lang], missing);

  html = replaceOnce(html, '<html lang="en">', `<html lang="${lang}">`);
  html = replaceOnce(html, `<title>${enTitle}</title>`, `<title>${meta.raw ? meta.title : esc(meta.title)}</title>`);
  html = replaceOnce(html, `<meta name="description" content="${enDesc}">`, `<meta name="description" content="${a(meta.desc)}">`);
  html = replaceOnce(html, `<link rel="canonical" href="${SITE}/">`, `<link rel="canonical" href="${SITE}${L.url}">\n${hreflangs}`);
  html = replaceOnce(html, `<meta property="og:url" content="${SITE}/">`, `<meta property="og:url" content="${SITE}${L.url}">`);
  html = replaceOnce(html, `<meta property="og:title" content="${enTitle}">`, `<meta property="og:title" content="${a(meta.title)}">`);
  html = replaceOnce(html, `<meta property="og:description" content="${enOgDesc}">`, `<meta property="og:description" content="${a(meta.ogDesc)}">`);
  // og:locale: this page's language first, the others as alternates
  html = html.replace(/  <meta property="og:locale(:alternate)?" content="[^"]*">\n/g, '');
  html = replaceOnce(html, '  <meta name="twitter:card"',
    `  <meta property="og:locale" content="${L.locale}">\n` +
    ORDER.filter(l => l !== lang).map(l => `  <meta property="og:locale:alternate" content="${LANGS[l].locale}">\n`).join('') +
    '  <meta name="twitter:card"');

  // Language menu: links to the other pages instead of buttons
  html = replaceOnce(html, '<span class="lang-menu__current">EN</span>', `<span class="lang-menu__current">${lang.toUpperCase()}</span>`);
  html = html.replace(/<li><button type="button" class="lang__btn" data-lang="(\w+)" lang="\w+" aria-pressed="\w+">([^<]+)<\/button><\/li>/g,
    (all, l, name) => `<li><a class="lang__btn" href="${LANGS[l].url}" hreflang="${l}" lang="${l}"${l === lang ? ' aria-current="page"' : ''}>${name}</a></li>`);
  must(!html.includes('<button type="button" class="lang__btn"'), 'language buttons left');

  // Links that differ per language (privacy statement)
  html = html.replace(/href="[^"]*"((?: data-href-\w+="[^"]*")+)/g, (all, attrs) => {
    const m = new RegExp(`data-href-${lang}="([^"]*)"`).exec(attrs);
    must(m, 'no data-href for ' + lang);
    return `href="${m[1]}"`;
  });

  // Logo goes to this language's homepage
  html = replaceOnce(html, '<a href="./" class="brand"', `<a href="${L.url}" class="brand"`);

  // Root-relative paths, so the pages also work from /en/ and /fr/
  html = html.replace(/\b(src|href|srcset)="(?!https?:|\/|#|mailto:|tel:|data:)([^"]+)"/g, '$1="/$2"');

  const out = path.join(ROOT, L.file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  html = replaceOnce(html, '<head>\n', '<head>\n  <!-- Built by tools/build-pages.js from tools/home-template.html and tools/translations.js: edit those, not this file -->\n');
  fs.writeFileSync(out, html);
  console.log('written', L.file, missing.length ? `(${missing.length} keys without ${lang} text kept in English: ${missing.join(', ')})` : '');
}
