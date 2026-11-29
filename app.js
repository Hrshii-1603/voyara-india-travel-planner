/* VOYARA — router, rendering and interactions */

let timers = [];
function clearTimers() { timers.forEach((t) => { clearInterval(t); clearTimeout(t); }); timers = []; }

let currentRoute = null;
let animTimer;

function parseRoute() {
  const raw = location.hash.replace(/^#\/?/, '');
  if (!raw) return { name: 'splash', param: undefined, key: 'splash' };
  const [name, param] = raw.split('/');
  return { name: SCREENS[name] ? name : 'home', param, key: raw };
}

/** Draws the current screen. Same-screen re-renders keep scroll positions and skip entrance animations. */
function render() {
  const r = parseRoute();
  const app = document.getElementById('app');
  const isNew = r.key !== currentRoute;
  const prevScroll = !isNew && app.querySelector('.scroll') ? app.querySelector('.scroll').scrollTop : 0;
  const keep = {};
  if (!isNew) app.querySelectorAll('[data-keep]').forEach((el) => { keep[el.dataset.keep] = el.scrollLeft; });

  const out = SCREENS[r.name](r.param);
  app.innerHTML = `<div class="screen ${isNew ? 'anim' : ''} ${out.dark ? 'dark' : ''}">${out.html}</div>`;

  const sc = app.querySelector('.scroll');
  if (sc) sc.scrollTop = prevScroll;
  app.querySelectorAll('[data-keep]').forEach((el) => { if (keep[el.dataset.keep] != null) el.scrollLeft = keep[el.dataset.keep]; });

  if (isNew) {
    currentRoute = r.key;
    clearTimers();
    if (out.mount) out.mount();
    clearTimeout(animTimer);
    animTimer = setTimeout(() => { const s = app.querySelector('.screen'); if (s) s.classList.remove('anim'); }, 2600);
    document.title = 'VOYARA — ' + (r.name.charAt(0).toUpperCase() + r.name.slice(1)).replace('-', ' ');
  }
  if (r.name === 'plan') bindWheel();
}

function go(hash) { if (location.hash === hash) render(); else location.hash = hash; }

/* ---------- actions (buttons with data-act) ---------- */
const ACT = {
  toast: (a) => toast(a),
  finishOnboarding: () => { set({ onboarded: true }, { render: false }); go('#/login'); },
  fav: (id) => {
    const on = S.saved.includes(id);
    set({ saved: on ? S.saved.filter((x) => x !== id) : S.saved.concat([id]) });
    toast(on ? DEST[id].name + ' removed from Saved' : DEST[id].name + ' saved to your collection');
  },
  styleFilter: (i) => { set({ searchF: Math.min(+i, 6), searchQ: '' }, { render: false }); go('#/search'); },
  budgetPreset: (b) => { set({ budget: +b, basis: 0 }, { render: false }); go('#/plan/3'); },
  searchF: (i) => set({ searchF: +i }),
  clearSearch: () => set({ searchQ: '', searchF: 0 }),
  planDest: (id) => { set({ dest: WHEEL.includes(id) ? id : id, mode: 0, step: 0 }, { render: false }); go('#/plan/0'); },
  // planner
  mode: (i) => set({ mode: +i }),
  wheel: (i) => { set({ dest: WHEEL[+i] }, { render: false }); updateWheel(); },
  wheelStep: (d) => {
    const idx = Math.max(0, WHEEL.indexOf(S.dest));
    const n = Math.max(0, Math.min(WHEEL.length - 1, idx + (+d)));
    set({ dest: WHEEL[n] }, { render: false }); updateWheel();
  },
  dur: (i) => {
    i = +i; const patch = { durIdx: i };
    if (i < 4 && S.start) patch.end = addDays(S.start, DURS[i].n - 1);
    set(patch);
  },
  cal: (iso) => {
    if (!S.start || S.end || iso < S.start) set({ start: iso, end: null });
    else if (iso === S.start) set({ end: null });
    else set({ end: iso });
  },
  calMonth: (d) => {
    const base = S.calMonth || (S.start ? S.start.slice(0, 7) : today().slice(0, 7));
    const [y, m] = base.split('-').map(Number);
    const dt = new Date(y, m - 1 + (+d), 1);
    const next = dt.getFullYear() + '-' + pad2(dt.getMonth() + 1);
    if (next < today().slice(0, 7)) return;
    set({ calMonth: next });
  },
  flex: () => set({ flexible: !S.flexible }),
  who: (i) => { i = +i; set({ who: i, adults: i === 2 ? Math.max(2, S.adults) : S.adults }); },
  count: (arg) => {
    const [k, d] = arg.split(':');
    const lim = { adults: [S.who === 2 ? 2 : 1, 20], children: [0, 10], customDays: [1, 14] }[k];
    set({ [k]: Math.max(lim[0], Math.min(lim[1], S[k] + (+d))) });
  },
  basis: (i) => set({ basis: +i }),
  budget: (i) => set({ budget: +i }),
  interest: (i) => { i = +i; set({ interests: S.interests.includes(i) ? S.interests.filter((x) => x !== i) : S.interests.concat([i]).sort((a, b) => a - b) }); },
  stay: (i) => set({ stay: +i }),
  // trip
  costMode: (i) => set({ costMode: +i }),
  share: async () => {
    const T = TRIP();
    try { if (navigator.share) { await navigator.share({ title: T.title, text: T.title + ' — planned with VOYARA', url: location.href.split('#')[0] }); return; } } catch (e) { return; }
    toast('Trip link copied to share');
  },
  finalise: () => { set({ tripSaved: true }, { render: false }); go('#/trip-saved'); },
  reminder: () => { set({ reminder: !S.reminder }); toast(S.reminder ? 'Trip reminder turned on' : 'Trip reminder turned off'); },
  // customise
  cday: (i) => set({ dayIdx: +i }, { render: parseRoute().name === 'customise' }),
  removeAct: (i) => editDay((items) => { const [x] = items.splice(+i, 1); toast(x.place + ' removed'); }),
  shift: (i) => editDay((items) => { items[+i].time = toTime(toMin(items[+i].time) + 30); }),
  addPlace: () => editDay((items) => {
    const T = TRIP(); const used = items.map((x) => x.place);
    const a = T.d.attr.find((x) => !used.includes(x[0]));
    const place = a ? a[0] : 'Local cafe stop';
    const last = items.length ? toMin(items[items.length - 1].time) : 600;
    items.push({ time: toTime(last + 90), place, desc: a ? a[1] : 'A relaxed coffee break nearby.', dur: a ? a[2] : '45 min', cost: a ? a[3] : 'Pay as you go', added: true });
    toast(place + ' added to Day ' + ((S.dayIdx || 0) + 1));
  }),
  addRest: () => {
    if (S.durIdx === 4) set({ customDays: Math.min(14, S.customDays + 1) });
    else if (S.end && !S.flexible) set({ end: addDays(S.end, 1) });
    toast('Rest day added — your trip is now ' + tripDays() + ' days');
  },
  regenerate: () => { set({ edits: {} }, { render: false }); go('#/generating'); },
  updateTrip: () => { go('#/trip'); setTimeout(() => toast('Your trip has been updated'), 300); },
  // saved / settings
  savedTab: (t) => go(t === 'trips' ? '#/saved/trips' : '#/saved'),
  notify: (i) => { const n = S.notify.slice(); n[+i] = !n[+i]; set({ notify: n }); toast(n[+i] ? 'Notification turned on' : 'Notification turned off'); },
};

function toMin(t) { const m = /(\d+):(\d+) (AM|PM)/.exec(t); if (!m) return 600; let h = +m[1] % 12; if (m[3] === 'PM') h += 12; return h * 60 + +m[2]; }
function toTime(n) { n = ((n % 1440) + 1440) % 1440; let h = Math.floor(n / 60); const mm = n % 60; const ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12; return pad2(h) + ':' + pad2(mm) + ' ' + ap; }
function editDay(fn) {
  const T = TRIP(); const di = Math.min(T.days.length - 1, S.dayIdx || 0);
  const items = JSON.parse(JSON.stringify(T.days[di].items));
  fn(items);
  const edits = Object.assign({}, S.edits, { [T.editKey(di)]: items });
  set({ edits });
}

/* ---------- inputs (data-input) update without stealing focus ---------- */
const INPUT = {
  searchQ: (v) => { set({ searchQ: v }, { render: false }); const l = document.getElementById('search-list'); if (l) l.innerHTML = searchListHTML(); },
  destQ: (v) => {
    const q = v.toLowerCase().trim(); if (!q) return;
    const id = WHEEL.find((x) => DEST[x].name.toLowerCase().startsWith(q) || DEST[x].state.toLowerCase().startsWith(q));
    if (id) { set({ dest: id }, { render: false }); updateWheel(); }
  },
  amount: (v, el) => { const clean = v.replace(/[^0-9]/g, ''); if (clean !== v) el.value = clean; set({ amount: clean }, { render: false }); },
};

/* ---------- wheel: mouse wheel + swipe ---------- */
function bindWheel() {
  const w = document.getElementById('wheel'); if (!w) return;
  let last = 0, startY = null;
  w.addEventListener('wheel', (e) => { e.preventDefault(); const t = Date.now(); if (t - last < 280) return; last = t; ACT.wheelStep(e.deltaY > 0 ? 1 : -1); }, { passive: false });
  w.addEventListener('touchstart', (e) => { startY = e.touches[0].clientY; }, { passive: true });
  w.addEventListener('touchend', (e) => { if (startY == null) return; const dy = e.changedTouches[0].clientY - startY; if (Math.abs(dy) > 30) ACT.wheelStep(dy < 0 ? 1 : -1); startY = null; });
}

/* ---------- global listeners ---------- */
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const fn = ACT[el.dataset.act]; if (!fn) return;
  if (el.tagName !== 'A') e.preventDefault();
  fn(el.dataset.arg, el, e);
});
document.addEventListener('input', (e) => {
  const el = e.target.closest('[data-input]'); if (!el) return;
  const fn = INPUT[el.dataset.input]; if (fn) fn(el.value, el);
});
window.addEventListener('hashchange', render);
window.addEventListener('DOMContentLoaded', () => {
  if (!location.hash) history.replaceState(null, '', S.onboarded ? '#/home' : '#/splash');
  render();
});