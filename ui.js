/* VOYARA — small UI helpers shared by every screen */

/** Inline stroke icon (Lucide-style) */
function ic(name, size = 20, sw = 1.8, fill = 'none') {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
}
const heart = (on, size = 18) => ic('heart', size, 1.8, on ? 'currentColor' : 'none');

/** Photo from assets/images with a focal point */
function img(key, opts = {}) {
  const pos = opts.pos || POS[key] || '50% 50%';
  return `<img class="photo ${opts.cls || ''}" src="assets/images/${key}.jpg" alt="${esc(opts.alt || '')}" loading="${opts.eager ? 'eager' : 'lazy'}" style="object-position:${pos};${opts.style || ''}">`;
}
const destPhoto = (id, opts = {}) => img(DEST[id].photo, opts);

function delay(i, base = 0, step = 0.08) { return `animation-delay:${(base + i * step).toFixed(2)}s`; }

/** Floating pill bottom navigation */
function nav(active) {
  const items = [['home', 'Home', 'home', '#/home'], ['plan', 'Discover', 'compass', '#/plan'], ['saved', 'Saved', 'heart', '#/saved'], ['profile', 'Profile', 'user', '#/profile']];
  return `<nav class="nav" aria-label="Main">${items.map(([k, l, i, href]) =>
    `<a href="${href}" class="${k === active ? 'on' : ''}" ${k === active ? 'aria-current="page"' : ''}>${ic(i, 20)}<span>${l}</span></a>`).join('')}</nav>`;
}

function sectionHead(title, sub, link) {
  return `<div style="display:flex;align-items:flex-end;justify-content:space-between;padding:0 20px;gap:12px">
    <div><h2 class="h-section">${title}</h2>${sub ? `<p style="margin:4px 0 0;font-size:13px" class="muted">${sub}</p>` : ''}</div>
    ${link ? `<a href="${link[1]}" style="font-size:13px;font-weight:600;color:var(--forest);text-decoration:none;display:flex;align-items:center;gap:4px">${link[0]}${ic('arrowR', 16)}</a>` : ''}
  </div>`;
}

function backHeader(title, href, sub, right = '') {
  return `<div style="padding:56px 20px 0">
    <div style="display:flex;justify-content:space-between;align-items:center"><a class="icon-btn press" href="${href}" aria-label="Back">${ic('arrowL', 20)}</a>${right}</div>
    <h1 class="h-screen vy-in" style="margin-top:18px">${title}</h1>
    ${sub ? `<p class="vy-in muted" style="margin:6px 0 0;font-size:14px;line-height:1.5;${delay(1)}">${sub}</p>` : ''}
  </div>`;
}

/** Animated Siri-style AI orb (pure CSS) */
function orb(size) {
  const sc = size / 150;
  const b = (c, s, x, y, d) => `<span class="vy-morph" style="position:absolute;left:${(x * sc).toFixed(0)}px;top:${(y * sc).toFixed(0)}px;width:${(s * sc).toFixed(0)}px;height:${(s * sc).toFixed(0)}px;background:radial-gradient(circle, ${c} 0%, ${c} 38%, rgba(0,0,0,0) 70%);animation-duration:${d}"></span>`;
  return `<span class="vy-breath" aria-hidden="true" style="position:relative;width:${size}px;height:${size}px;flex:none;display:block">
    <span class="vy-morph" style="position:absolute;inset:0;overflow:hidden;background:#1C2F28;box-shadow:0 0 ${Math.round(40 * sc + 12)}px rgba(156,196,190,.55), inset 0 0 ${Math.round(24 * sc)}px rgba(255,255,255,.18)">
      <span style="position:absolute;inset:-${Math.round(20 * sc)}px;filter:blur(${Math.round(14 * sc + 2)}px)">
        <span class="vy-spin" style="position:absolute;inset:0;animation-duration:3.6s">${b('#7FC4B4', 120, -6, 4, '2.6s')}${b('#E7C79A', 110, 80, 10, '3.4s')}${b('#648B76', 130, 20, 70, '3s')}</span>
        <span class="vy-spin-rev" style="position:absolute;inset:0;animation-duration:2.8s">${b('#F7F5F0', 70, 60, 50, '2.2s')}${b('#A8D5E2', 90, 90, 90, '2.8s')}${b('#E9A27C', 70, 10, 110, '3.6s')}</span>
      </span>
      <span style="position:absolute;left:15%;top:9%;width:46%;height:24%;border-radius:50%;background:radial-gradient(ellipse, rgba(255,255,255,.55), rgba(255,255,255,0) 70%)"></span>
    </span></span>`;
}

/* ---------- toast ---------- */
let toastTimer;
function toast(msg) {
  const t = document.getElementById('toast');
  t.innerHTML = `<span class="tick">${ic('check', 13, 2.6)}</span>${esc(msg)}`;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}
