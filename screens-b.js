/* VOYARA — screens part 2: AI planner, generating, trip, day, customise, saved, profile, settings */

/* ---------------- AI planner (5 steps + review) ---------------- */
const STEP_Q = ['Where would you like to go?', 'How long do you want to travel?', 'Who are you travelling with?', "What's your approximate budget?", 'What do you enjoy exploring?'];
const STEP_HELP = ["Tell us a little about your travel preferences. We'll create a trip that feels right for you.", 'Choose a trip length, then tap your dates.', 'This helps us plan rooms, transport and pace.', "We'll keep every suggestion within this range.", 'Pick everything that sounds like you.'];

function wheelStyle(i, idx) {
  const k = i - idx, a = Math.abs(k);
  const op = a < 4 ? [1, 0.75, 0.4, 0.15][a] : 0;
  return `transform:translateY(-50%) rotate(${k * 17}deg);opacity:${op};font-size:${a ? 19 : 42}px;color:${a ? 'rgba(247,245,240,.8)' : '#F7F5F0'};pointer-events:${a > 3 ? 'none' : 'auto'}`;
}
function updateWheel() {
  const idx = Math.max(0, WHEEL.indexOf(S.dest));
  document.querySelectorAll('[data-wheel-name]').forEach((el) => { el.setAttribute('style', wheelStyle(+el.dataset.wheelName, idx)); });
  document.querySelectorAll('[data-wheel-photo]').forEach((el) => { el.style.opacity = +el.dataset.wheelPhoto === idx ? 1 : 0; });
  const st = document.getElementById('wheel-state'); if (st) st.textContent = DEST[WHEEL[idx]].state;
}

function stepDestination() {
  const idx = Math.max(0, WHEEL.indexOf(S.dest));
  const opt = (i, label, sub, icon) => `<button class="opt press ${S.mode === i ? 'on' : ''}" data-act="mode" data-arg="${i}" aria-pressed="${S.mode === i}">
      <span class="ico">${ic(icon, 22)}</span><span><span style="display:block;font-size:15px;font-weight:600;line-height:1.3">${label}</span><span class="sub">${sub}</span></span>
      <span class="ring">${ic('check', 13, 2.8)}</span></button>`;
  const pick = `
    <label style="margin-top:12px;height:48px;border-radius:14px;background:#fff;border:1px solid var(--border);display:flex;align-items:center;gap:10px;padding:0 14px;color:var(--grey)">${ic('search', 18)}
      <input data-input="destQ" placeholder="Search a city or destination in India" aria-label="Search a city or destination in India" style="flex:1;border:0;background:transparent;font-size:14px;min-width:0;color:var(--charcoal)"></label>
    <div id="wheel" style="position:relative;margin-top:12px;height:240px;border-radius:24px;background:var(--forest);overflow:hidden;box-shadow:0 16px 30px rgba(38,61,53,.2);touch-action:pan-x">
      ${WHEEL.map((id, i) => `<img class="photo wheel-photo" data-wheel-photo="${i}" src="assets/images/${DEST[id].photo}.jpg" alt="" style="object-position:${POS[DEST[id].photo]};opacity:${i === idx ? 1 : 0}">`).join('')}
      <span aria-hidden="true" style="position:absolute;inset:0;background:linear-gradient(90deg, rgba(20,32,28,.88) 0%, rgba(20,32,28,.6) 55%, rgba(20,32,28,.25) 100%)"></span>
      <svg aria-hidden="true" width="420" height="420" viewBox="0 0 420 420" style="position:absolute;left:-306px;top:-90px"><circle cx="210" cy="210" r="196" stroke="rgba(247,245,240,.22)" stroke-width="1" fill="none"/><circle class="vy-dash" cx="210" cy="210" r="176" stroke="rgba(217,201,174,.35)" stroke-width="1" fill="none" stroke-dasharray="2 8"/></svg>
      ${WHEEL.map((id, i) => `<button class="wheel-name" data-wheel-name="${i}" data-act="wheel" data-arg="${i}" aria-label="Choose ${DEST[id].name}" style="${wheelStyle(i, idx)}">${DEST[id].name}</button>`).join('')}
      <span style="position:absolute;left:54px;bottom:16px;display:flex;gap:6px;align-items:center;height:28px;padding:0 12px;border-radius:14px;background:rgba(247,245,240,.16);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);font-size:12px;font-weight:600;color:var(--ivory)">${ic('pin', 13)}<span id="wheel-state">${DEST[WHEEL[idx]].state}</span></span>
      <div style="position:absolute;right:10px;top:50%;transform:translateY(-50%);width:40px;border-radius:20px;background:rgba(247,245,240,.12);display:flex;flex-direction:column;align-items:center;padding:4px 0;gap:2px">
        <button class="press" data-act="wheelStep" data-arg="-1" aria-label="Previous destination" style="width:36px;height:40px;border:0;background:none;color:var(--ivory);display:flex;align-items:center;justify-content:center">${ic('chevUp', 20)}</button>
        <span style="width:4px;height:4px;border-radius:2px;background:var(--sand)"></span>
        <button class="press" data-act="wheelStep" data-arg="1" aria-label="Next destination" style="width:36px;height:40px;border:0;background:none;color:var(--ivory);display:flex;align-items:center;justify-content:center">${ic('chevDown', 20)}</button></div></div>
    <p class="muted" style="margin:10px 0 0;font-size:12px;text-align:center">Tap a name, use the arrows, swipe or scroll to choose</p>`;
  const surprise = `<div class="vy-pop" style="margin-top:12px;height:252px;border-radius:22px;background:var(--forest);color:var(--ivory);position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 28px">
      <svg class="vy-spin-slow" aria-hidden="true" width="300" height="300" viewBox="0 0 300 300" style="position:absolute;left:50%;top:50%;margin:-150px 0 0 -150px;opacity:.5"><circle cx="150" cy="150" r="130" stroke="#648B76" fill="none" stroke-dasharray="2 9"/><circle cx="150" cy="20" r="5" fill="#D9C9AE"/></svg>
      ${orb(64)}
      <div class="serif" style="font-size:24px;margin-top:16px;position:relative">We'll find your perfect place</div>
      <p style="margin:8px 0 0;font-size:13px;line-height:1.5;color:var(--mist);position:relative">AI will suggest Indian destinations that match your dates, budget and interests.</p></div>`;
  return `<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px">${opt(0, 'I have a destination in mind', 'Choose a place', 'pin')}${opt(1, 'Surprise me with a destination', 'AI picks for you', 'sparkle')}</div>${S.mode === 0 ? pick : surprise}`;
}

function calendarHTML() {
  const base = S.calMonth || (S.start ? S.start.slice(0, 7) : today().slice(0, 7));
  const [y, m] = base.split('-').map(Number);
  const first = new Date(y, m - 1, 1).getDay(); const dim = new Date(y, m, 0).getDate();
  const t = today(); const st = S.start, en = S.end;
  let cells = '';
  for (let i = 0; i < 42; i++) {
    const d = i - first + 1;
    if (d < 1 || d > dim) { cells += '<button class="empty" tabindex="-1" aria-hidden="true"></button>'; continue; }
    const iso = y + '-' + pad2(m) + '-' + pad2(d);
    const cls = [];
    if (iso < t) cls.push('past');
    if (st && en && iso > st && iso < en) cls.push('in');
    if (iso === st || iso === en) { cls.push('end'); if (iso === st && en && en !== st) cls.push('start-r'); if (iso === en && st !== en) cls.push('end-r'); }
    cells += `<button class="${cls.join(' ')}" data-act="cal" data-arg="${iso}" aria-label="${d} ${MONTHS[m - 1]} ${y}" aria-pressed="${iso === st || iso === en}">${d}</button>`;
  }
  const canPrev = base > today().slice(0, 7);
  const n = st && en ? Math.round((fromISO(en) - fromISO(st)) / 86400000) : 0;
  const info = S.flexible ? 'Flexible dates on' : (st && en ? (n + 1) + ' days · ' + n + (n === 1 ? ' night' : ' nights') : 'Tap your return date');
  return `<div style="margin-top:22px;display:flex;align-items:baseline;justify-content:space-between"><span style="font-size:15px;font-weight:600">Travel Dates</span><span class="muted" style="font-size:12px" aria-live="polite">${info}</span></div>
    <div style="opacity:${S.flexible ? .4 : 1};pointer-events:${S.flexible ? 'none' : 'auto'};transition:opacity .3s">
    <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:10px">
      <span style="padding:12px 14px;border-radius:14px;background:#fff;border:1.5px solid ${en ? 'var(--border)' : 'var(--sage)'};display:flex;flex-direction:column;gap:4px"><span class="muted small">Start Date</span><span style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:600">${ic('calendar', 17)}${st ? fmtDay(st) : 'Select'}</span></span>
      <span style="padding:12px 14px;border-radius:14px;background:#fff;border:1.5px solid ${en ? 'var(--border)' : 'var(--sage)'};display:flex;flex-direction:column;gap:4px"><span class="muted small">End Date</span><span style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:600;color:${en ? 'var(--charcoal)' : 'var(--grey)'}">${ic('calendar', 17)}${en ? fmtDay(en) : 'Select'}</span></span></div>
    <div class="card" style="margin-top:12px;padding:12px;border-radius:18px">
      <div style="display:flex;align-items:center;justify-content:space-between;padding:0 2px 8px">
        <button class="icon-btn press" style="width:36px;height:36px;opacity:${canPrev ? 1 : .35}" data-act="calMonth" data-arg="-1" aria-label="Previous month">${ic('chevL', 16)}</button>
        <span style="font-size:15px;font-weight:600" aria-live="polite">${MONTHS[m - 1]} ${y}</span>
        <button class="icon-btn press" style="width:36px;height:36px" data-act="calMonth" data-arg="1" aria-label="Next month">${ic('chevR', 16)}</button></div>
      <div class="cal muted" style="font-size:11px;font-weight:600;text-align:center;padding-bottom:4px">${['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((x) => `<span>${x}</span>`).join('')}</div>
      <div class="cal" role="grid" aria-label="Choose travel dates">${cells}</div>
      <p class="muted" style="margin:8px 2px 0;font-size:12px">${en ? 'Tap a new date to start again.' : 'Now tap the day your trip ends.'}</p></div></div>`;
}

function stepDuration() {
  const custom = S.durIdx === 4 ? `<div class="card" style="margin-top:10px;padding:0 16px;border-radius:16px">${counter('customDays', 'Number of days', 'Up to 14 days', S.customDays, true)}</div>` : '';
  return `<div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px">${DURS.map((d, i) => `<button class="num-tile press ${S.durIdx === i ? 'on' : ''}" data-act="dur" data-arg="${i}" aria-pressed="${S.durIdx === i}"><b>${d.big}</b><span>${d.small}</span></button>`).join('')}</div>
    ${custom}${calendarHTML()}
    <div style="margin-top:14px;padding:14px;border-radius:16px;background:var(--soft);display:flex;align-items:center;gap:12px">
      <span style="flex:1"><span style="display:block;font-size:14px;font-weight:600">My dates are flexible</span><span class="muted" style="display:block;font-size:12px;margin-top:2px">We'll suggest the best dates for your trip.</span></span>
      <button class="switch ${S.flexible ? 'on' : ''}" role="switch" aria-checked="${S.flexible}" aria-label="Flexible dates" data-act="flex"></button></div>`;
}

function counter(key, label, sub, val, noTop) {
  return `<div style="display:flex;align-items:center;justify-content:space-between;padding:14px 0;${noTop ? '' : 'border-top:1px solid var(--border)'}">
    <span><span style="display:block;font-size:15px;font-weight:600">${label}</span><span class="muted" style="display:block;font-size:12px">${sub}</span></span>
    <span style="display:flex;align-items:center;gap:14px">
      <button class="press" data-act="count" data-arg="${key}:-1" aria-label="Decrease ${label}" style="width:40px;height:40px;border-radius:20px;border:1px solid var(--border);background:#fff;color:var(--charcoal);display:flex;align-items:center;justify-content:center">${ic('minus', 16)}</button>
      <span aria-live="polite" style="font-size:18px;font-weight:700;width:22px;text-align:center">${val}</span>
      <button class="press" data-act="count" data-arg="${key}:1" aria-label="Increase ${label}" style="width:40px;height:40px;border-radius:20px;border:0;background:var(--forest);color:#fff;display:flex;align-items:center;justify-content:center">${ic('plus', 16)}</button></span></div>`;
}

function stepTravellers() {
  const opts = WHO.map((w, i) => `<button class="opt press ${S.who === i ? 'on' : ''}" data-act="who" data-arg="${i}" aria-pressed="${S.who === i}">
      <span class="ico">${ic(w.icon, 22)}</span><span><span style="display:block;font-size:15px;font-weight:600">${w.label}</span><span class="sub">${w.sub}</span></span><span class="ring">${ic('check', 13, 2.8)}</span></button>`).join('');
  const counts = S.who >= 2
    ? `<div class="card" style="margin-top:16px;padding:0 16px;border-radius:16px"><div class="muted" style="padding:12px 0;font-size:13px">Traveller count</div>
        ${counter('adults', 'Adults', 'Age 13+', S.adults)}${S.who === 3 ? counter('children', 'Children', 'Optional · Age 2–12', S.children) : ''}</div>`
    : `<div style="margin-top:16px;padding:14px 16px;border-radius:16px;background:var(--soft);display:flex;gap:10px;align-items:center;font-size:14px;font-weight:500">${ic('users', 18)}${S.who === 0 ? '1 traveller · just you' : '2 travellers · you and your partner'}</div>`;
  return `<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px">${opts}</div>${counts}`;
}

function stepBudget() {
  return `<div class="seg"><button class="${S.basis === 0 ? 'on' : ''}" data-act="basis" data-arg="0">Per Person</button><button class="${S.basis === 1 ? 'on' : ''}" data-act="basis" data-arg="1">Total Trip Budget</button></div>
    <div role="radiogroup" aria-label="Budget" style="display:flex;flex-direction:column;gap:8px;margin-top:12px">${BUDGETS.map((b, i) => `<button class="radio press ${S.budget === i ? 'on' : ''}" role="radio" aria-checked="${S.budget === i}" data-act="budget" data-arg="${i}"><span class="dot"></span><span style="flex:1;font-size:15px;font-weight:${S.budget === i ? 600 : 500}">${b.label}</span><span class="muted" style="font-size:12px">${b.hint}</span></button>`).join('')}</div>
    ${S.budget === 5 ? `<label style="margin-top:10px;height:52px;border-radius:14px;background:#fff;border:1.5px solid var(--sage);display:flex;align-items:center;gap:8px;padding:0 16px;font-size:18px;font-weight:600">₹<input inputmode="numeric" data-input="amount" aria-label="Custom budget amount" placeholder="Enter amount" value="${esc(S.amount)}" style="flex:1;border:0;background:transparent;font-size:18px;font-weight:600;min-width:0;color:var(--charcoal)"><span class="muted" style="font-size:12px;font-weight:500">${S.basis === 0 ? 'per person' : 'total trip'}</span></label>` : ''}
    <p class="muted" style="margin:12px 0 0;display:flex;gap:8px;font-size:12px;line-height:1.5"><span style="flex:none">${ic('info', 15)}</span>AI adapts to your destination and trip length. Costs vary by season and travel choices.</p>`;
}

function stepInterests() {
  const tiles = INTERESTS.map((x, i) => { const on = S.interests.includes(i); return `<button class="photo-tile ${on ? 'on' : ''}" data-act="interest" data-arg="${i}" aria-pressed="${on}">
      ${img(x.photo)}<span style="position:absolute;inset:0;background:linear-gradient(180deg, rgba(20,32,28,0) 30%, rgba(20,32,28,.82))"></span><span class="ov"></span>
      <span class="lbl">${esc(x.label)}</span><span class="tick">${ic('check', 14, 2.8)}</span></button>`; }).join('');
  const stays = STAYS.map((s, i) => `<button class="chip press ${S.stay === i ? 'on' : ''}" data-act="stay" data-arg="${i}" aria-pressed="${S.stay === i}">${S.stay === i ? ic('check', 15, 2.4) : ''}${s[0]}</button>`).join('');
  return `<p class="muted" style="margin:-6px 0 14px;font-size:13px" aria-live="polite">Choose as many as you like · <b style="color:var(--forest)">${S.interests.length} selected</b></p>
    <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px">${tiles}</div>
    <div style="margin-top:26px;font-size:17px;font-weight:600">Where would you prefer to stay?</div>
    <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px">${stays}</div>
    ${S.interests.length ? '' : `<p style="margin:14px 0 0;display:flex;gap:8px;align-items:center;font-size:13px;font-weight:500;color:#8A4B3C">${ic('info', 16)}Pick at least one interest to continue.</p>`}`;
}

function reviewScreen() {
  const T = TRIP(); const d = T.d;
  const rows = [['pin', 'Destination', T.surprise ? 'Surprise me — AI picks ' + d.name : d.name + ', ' + d.state, 0], ['calendar', 'Duration & dates', T.durChoice + ' · ' + T.dateRange, 1],
    ['users', 'Travellers', T.t + (T.t === 1 ? ' Traveller' : ' Travellers') + ' · ' + T.whoL, 2], ['wallet', 'Budget', T.budgetL, 3], ['star', 'Interests', T.intsL, 4], ['bed', 'Stay', T.stayL, 4]];
  return { html: `<div class="scroll">
    <div style="position:relative;height:250px;overflow:hidden;border-radius:0 0 32px 32px">
      <div class="vy-zoom" style="position:absolute;inset:0">${destPhoto(T.id, { eager: true })}</div>
      <div aria-hidden="true" style="position:absolute;inset:0;background:linear-gradient(180deg, rgba(20,32,28,.5), rgba(20,32,28,.15) 40%, rgba(20,32,28,.85))"></div>
      <div style="position:absolute;top:54px;left:20px;right:20px;display:flex;align-items:center;justify-content:space-between">
        <a class="icon-btn glass-dark press" href="#/plan/4" aria-label="Back" style="width:40px;height:40px">${ic('arrowL', 18)}</a><span style="font-size:13px;font-weight:600;color:var(--ivory)">Review</span></div>
      <div style="position:absolute;left:20px;right:20px;bottom:20px;color:var(--ivory)"><div style="font-size:13px;color:var(--sand)">Here's your trip wish list</div>
        <h1 class="serif vy-in" style="margin:4px 0 0;font-size:34px;line-height:1.05;font-weight:400">${T.surprise ? 'A surprise escape' : d.name}</h1></div></div>
    <p class="muted" style="margin:16px 20px 0;font-size:14px">Check your preferences. You can edit any step before we plan.</p>
    <div class="card" style="margin:12px 20px 0;padding:4px 16px">${rows.map(([i, l, v, s], k) => `<div class="vy-in" style="display:flex;gap:12px;align-items:flex-start;padding:13px 0;${k ? 'border-top:1px solid var(--border);' : ''}${delay(k, .05, .05)}">
      <span style="width:34px;height:34px;border-radius:11px;background:var(--soft);color:var(--forest);display:flex;align-items:center;justify-content:center;flex:none">${ic(i, 17)}</span>
      <span style="flex:1"><span class="muted" style="display:block;font-size:12px">${l}</span><span style="display:block;font-size:14px;font-weight:600;margin-top:2px;line-height:1.4">${esc(v)}</span></span>
      <a href="#/plan/${s}" aria-label="Edit ${l}" style="font-size:13px;font-weight:600;color:var(--forest);padding:8px 0 8px 8px;text-decoration:none">Edit</a></div>`).join('')}</div>
    <div class="spacer-bar"></div></div>
    <div class="fade-bottom" style="height:110px"></div>
    <div class="bar" style="left:20px;right:20px;bottom:30px"><a class="btn btn-primary" href="#/generating" style="height:56px;border-radius:16px;box-shadow:0 14px 28px rgba(38,61,53,.25)">Generate My Trip${ic('sparkle', 18)}</a></div>` };
}

SCREENS.plan = (p) => {
  let step = p === undefined || p === '' ? S.step : parseInt(p, 10);
  if (isNaN(step) || step < 0) step = 0;
  if (step > 5) step = 5;
  if (S.step !== step) { S.step = step; save(); }
  if (step === 5) return reviewScreen();
  const body = [stepDestination, stepDuration, stepTravellers, stepBudget, stepInterests][step]();
  const segs = Array.from({ length: 5 }, (_, i) => `<span style="flex:1;height:4px;border-radius:2px;background:${i < step ? 'var(--ivory)' : i === step ? 'var(--sand)' : 'rgba(247,245,240,.2)'};transition:background-color .4s"></span>`).join('');
  const canNext = !(step === 4 && S.interests.length === 0);
  return { html: `<div class="scroll">
    <div style="position:relative;overflow:hidden;background:var(--forest);border-radius:0 0 32px 32px;padding:54px 20px 24px;color:var(--ivory)">
      <svg class="vy-spin-slow" aria-hidden="true" width="300" height="300" viewBox="0 0 300 300" style="position:absolute;right:-120px;top:-110px;opacity:.55"><circle cx="150" cy="150" r="140" stroke="#648B76" fill="none" stroke-dasharray="2 8"/><circle cx="150" cy="150" r="100" stroke="rgba(247,245,240,.18)" fill="none"/><circle cx="150" cy="10" r="5" fill="#D9C9AE"/></svg>
      <span class="vy-glow" aria-hidden="true" style="position:absolute;right:-40px;bottom:-60px;width:200px;height:200px;border-radius:50%;background:radial-gradient(circle, rgba(156,196,190,.35), rgba(0,0,0,0) 70%)"></span>
      <div style="position:relative;display:flex;align-items:center;gap:10px">
        <a class="press" href="${step === 0 ? '#/home' : '#/plan/' + (step - 1)}" aria-label="Back" style="width:40px;height:40px;border-radius:20px;background:rgba(247,245,240,.14);color:var(--ivory);display:flex;align-items:center;justify-content:center">${ic('arrowL', 18)}</a>
        <span style="flex:1;display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:600;color:var(--sand)">${ic('sparkle', 15)}AI Trip Planner</span>
        <span style="font-size:14px;font-weight:700">${step + 1}<span style="opacity:.5;font-weight:500"> / 5</span></span></div>
      <div class="vy-in" style="position:relative;margin-top:22px;font-size:13px;color:var(--sand)">Let's Plan Your Next Trip</div>
      <h1 class="serif vy-in" style="position:relative;margin:6px 0 0;font-size:31px;line-height:1.12;font-weight:400;${delay(1)}">${STEP_Q[step]}</h1>
      <p class="vy-in" style="position:relative;margin:8px 0 0;font-size:13px;line-height:1.5;color:var(--mist);${delay(2)}">${STEP_HELP[step]}</p>
      <div style="position:relative;display:flex;gap:5px;margin-top:18px">${segs}</div></div>
    <div class="vy-in" style="padding:20px 20px 0;${delay(2)}">${body}</div>
    <div class="spacer-plan"></div></div>
    <div class="fade-bottom" style="height:196px;background:linear-gradient(180deg, rgba(247,245,240,0), var(--ivory) 26%)"></div>
    <div class="bar" style="left:20px;right:20px;bottom:104px;display:flex;gap:12px">
      <a class="btn btn-white" href="${step === 0 ? '#/home' : '#/plan/' + (step - 1)}" style="width:108px;color:var(--forest);border-radius:16px">${ic('arrowL', 18)}Back</a>
      <a class="btn btn-primary ${canNext ? '' : 'disabled'}" href="#/plan/${step + 1}" style="flex:1;border-radius:16px;box-shadow:0 10px 22px rgba(38,61,53,.25)">${step === 4 ? 'Review Trip' : 'Next'}<span class="vy-nudge" style="display:flex">${ic('arrowR', 18)}</span></a></div>
    ${nav('plan')}` };
};

/* ---------------- AI generating ---------------- */
const GEN_STEPS = ['Understanding your preferences', 'Finding destinations and attractions', 'Planning your daily itinerary', 'Estimating your travel budget', 'Finalising your trip'];
function genStepsHTML(g) {
  return GEN_STEPS.map((t, i) => `<div style="display:flex;align-items:center;gap:12px">
    <span style="position:relative;width:24px;height:24px;flex:none">${i < g
      ? `<span style="position:absolute;inset:0;border-radius:12px;background:var(--sage);color:#fff;display:flex;align-items:center;justify-content:center">${ic('check', 13, 2.8)}</span>`
      : i === g ? '<span class="vy-spin" style="position:absolute;inset:0;border-radius:12px;border:2.5px solid rgba(247,245,240,.22);border-top-color:#D9C9AE;animation-duration:.7s"></span>'
        : '<span style="position:absolute;inset:0;border-radius:12px;border:1.5px solid rgba(247,245,240,.35)"></span>'}</span>
    <span style="font-size:15px;color:${i <= g ? 'var(--ivory)' : 'rgba(247,245,240,.55)'};font-weight:${i === g ? 600 : 400};transition:color .3s">${t}</span></div>`).join('');
}
SCREENS.generating = () => {
  const T = TRIP();
  return { dark: true, html: `
    <div class="vy-ken" style="position:absolute;inset:0">${destPhoto(T.id, { eager: true })}</div>
    <div aria-hidden="true" style="position:absolute;inset:0;background:linear-gradient(180deg, rgba(20,32,28,.62) 0%, rgba(20,32,28,.8) 45%, rgba(20,32,28,.95) 100%);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px)"></div>
    <div class="gen-wrap">
      <div style="display:flex;justify-content:space-between;align-items:center;flex:none">
        <span style="display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 12px;border-radius:15px;background:rgba(247,245,240,.14);color:var(--ivory);font-size:12px;font-weight:600">${ic('sparkle', 14)}VOYARA AI</span>
        <a href="#/plan/5" style="height:30px;padding:0 12px;border-radius:15px;background:rgba(247,245,240,.14);color:var(--ivory);font-size:12px;font-weight:600;display:flex;align-items:center;text-decoration:none">Cancel</a></div>
      <div class="gen-orb">
        <span class="vy-glow" style="position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle, rgba(156,196,190,.55) 0%, rgba(217,201,174,.25) 42%, rgba(0,0,0,0) 70%)"></span>
        <span class="vy-ring" style="position:absolute;inset:50px;border-radius:50%;border:1.5px solid rgba(247,245,240,.5)"></span>
        <span class="vy-ring-2" style="position:absolute;inset:50px;border-radius:50%;border:1.5px solid rgba(156,196,190,.6)"></span>
        <div style="position:absolute;left:55px;top:55px">${orb(150)}</div></div>
      <div style="flex:none">
        <div id="gen-title"><h1 class="serif vy-in gen-h" style="margin:0;color:var(--ivory);text-align:center;line-height:1.15;font-weight:400">Creating Your Perfect Getaway...</h1>
          <p class="vy-in" style="margin:10px 0 0;font-size:14px;line-height:1.5;color:#D5DFD8;text-align:center;${delay(1)}">We're finding the best experiences and building your personalised travel plan.</p></div>
        <div id="gen-steps" class="gen-steps">${genStepsHTML(0)}</div></div>
      <div style="flex:1;min-height:16px"></div>
      <a id="gen-btn" class="btn press" href="#/trip" style="flex:none;height:54px;border-radius:16px;background:rgba(247,245,240,.14);color:var(--ivory)">Skip and view trip${ic('arrowR', 18)}</a></div>`,
    mount() {
      let g = 0;
      timers.push(setInterval(() => {
        g++;
        const el = document.getElementById('gen-steps'); if (!el) return;
        el.innerHTML = genStepsHTML(g);
        if (g >= 5) {
          clearTimers();
          document.getElementById('gen-title').innerHTML = `<div class="vy-pop" style="text-align:center"><h1 class="serif gen-h" style="margin:0;color:var(--ivory);line-height:1.15;font-weight:400">Your trip is ready</h1>
            <p style="margin:10px 0 0;font-size:14px;color:#D5DFD8">${T.d.name} · ${T.n} ${T.n === 1 ? 'day' : 'days'} · ${T.travLabel}${T.limit ? ' · within ' + inr(T.limit) : ''}</p></div>`;
          const b = document.getElementById('gen-btn'); b.style.background = 'var(--ivory)'; b.style.color = 'var(--forest)'; b.innerHTML = 'View my trip' + ic('arrowR', 18);
          timers.push(setTimeout(() => { if (location.hash === '#/generating') location.replace('#/trip'); }, 700));
        }
      }, 420));
    } };
};

/* ---------------- Trip overview ---------------- */
SCREENS.trip = () => {
  const T = TRIP(); const d = T.d; const pp = S.costMode === 0; const base = pp ? T.pp : T.total;
  const split = [['Transportation', 0.26, 'var(--sage)'], ['Stay', 0.39, 'var(--forest)'], ['Food', 0.16, 'var(--sand)'], ['Activities', 0.13, 'var(--sage)'], ['Miscellaneous', 0.06, 'var(--light)']];
  const tp = TIPS[d.kind] || TIPS.mountains;
  const glance = [['calendar', 'Duration', T.durLabel], ['users', 'Travellers', T.t + ' · ' + T.whoL], ['mountain', 'Travel style', T.styleL], ['bed', 'Stay', T.stayL]]
    .map(([i, l, v], k) => `<span class="card vy-in" style="padding:14px;border-radius:16px;display:flex;flex-direction:column;gap:8px;${delay(k, .1, .06)}"><span style="width:32px;height:32px;border-radius:10px;background:var(--soft);color:var(--forest);display:flex;align-items:center;justify-content:center">${ic(i, 16)}</span><span><span class="muted" style="display:block;font-size:12px">${l}</span><span style="display:block;font-size:14px;font-weight:600;margin-top:2px">${esc(v)}</span></span></span>`).join('');
  const days = T.days.map((x, i) => `<a class="lift" href="#/day/${i}" style="display:flex;gap:14px;padding:16px;background:#fff;border:1px solid var(--border);border-radius:20px;text-decoration:none;color:var(--charcoal)">
      <span style="width:52px;flex:none;display:flex;flex-direction:column;align-items:center;padding-top:2px"><span class="muted" style="font-size:11px">Day</span><span class="serif" style="font-size:30px;color:var(--forest);line-height:1">${pad2(i + 1)}</span></span>
      <span style="flex:1;min-width:0"><span style="display:block;font-size:16px;font-weight:600">${x.title}</span><span class="muted" style="display:block;font-size:12px;margin-top:2px">${T.dayDate(i)}</span>
      ${x.items.slice(0, 4).map((it) => `<span style="display:flex;gap:8px;align-items:center;font-size:13px;margin-top:8px"><span style="width:6px;height:6px;border-radius:3px;background:var(--sage);flex:none"></span>${esc(it.place)}</span>`).join('')}
      ${x.items.length > 4 ? `<span style="display:block;font-size:12px;color:var(--deep-sage);font-weight:600;margin-top:8px">+${x.items.length - 4} more</span>` : ''}</span>
      <span class="muted" style="align-self:center">${ic('chevR', 18)}</span></a>`).join('');
  const tips = [['sun', 'Weather', 'var(--soft)'], ['bag', 'What to pack', '#F1EADC'], ['bus', 'Getting around', '#F1EADC'], ['info', 'Good to know', 'var(--soft)']]
    .map(([i, l, bg], k) => `<span style="padding:14px;background:${bg};border-radius:16px;display:flex;flex-direction:column;gap:8px"><span style="color:var(--forest)">${ic(i, 20)}</span><span style="font-size:13px;font-weight:600">${l}</span><span class="muted" style="font-size:12px;line-height:1.45">${tp[k]}</span></span>`).join('');
  return { html: `<div class="scroll">
    <div style="position:absolute;left:0;right:0;top:0;height:420px;overflow:hidden">
      <div class="vy-zoom" style="position:absolute;inset:0">${destPhoto(T.id, { alt: d.name, eager: true })}</div>
      <div aria-hidden="true" style="position:absolute;inset:0;background:linear-gradient(180deg, rgba(20,32,28,.3) 0%, rgba(20,32,28,0) 30%, rgba(20,32,28,.75) 100%)"></div>
      <div style="position:absolute;top:56px;left:20px;right:20px;display:flex;justify-content:space-between">
        <a class="icon-btn glass press" href="#/plan/5" aria-label="Back">${ic('arrowL', 20)}</a>
        <button class="icon-btn glass press" data-act="share" aria-label="Share trip">${ic('share', 20)}</button></div>
      <div style="position:absolute;left:20px;right:20px;bottom:50px;color:var(--ivory)">
        <span class="vy-in" style="display:inline-flex;gap:6px;align-items:center;height:28px;padding:0 12px;border-radius:14px;background:rgba(247,245,240,.2);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);font-size:12px;font-weight:600">${ic('sparkle', 14)}${T.surprise ? 'AI picked this for you' : 'Planned by AI for you'}</span>
        <h1 class="serif vy-in" style="margin:12px 0 0;font-size:36px;line-height:1.05;font-weight:400;${delay(1)}">${T.title}</h1>
        <div class="vy-in" style="display:flex;flex-wrap:wrap;gap:14px;margin-top:10px;font-size:13px;opacity:.92;${delay(2)}"><span style="display:flex;gap:5px;align-items:center">${ic('pin', 14)}${d.name}, ${esc(d.state)}</span><span style="display:flex;gap:5px;align-items:center">${ic('calendar', 14)}${T.dateRange}</span></div></div></div>
    <div style="position:relative;margin-top:392px;background:var(--ivory);border-radius:30px 30px 0 0;padding:26px 20px 0">
      <h2 class="h-section">Your Trip at a Glance</h2>
      <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:14px">${glance}</div>
      <h2 class="h-section" style="margin-top:30px">Estimated Trip Cost</h2>
      <div class="card" style="margin-top:14px;padding:18px">
        <div class="seg" style="border-radius:12px"><button class="${pp ? 'on' : ''}" style="height:34px;font-size:13px" data-act="costMode" data-arg="0">Per person</button><button class="${!pp ? 'on' : ''}" style="height:34px;font-size:13px" data-act="costMode" data-arg="1">Total group</button></div>
        <div style="display:flex;align-items:flex-end;justify-content:space-between;gap:10px;margin-top:16px">
          <span><span style="display:block;font-size:26px;font-weight:700">${inr(base)}</span><span class="muted" style="display:block;font-size:12px;margin-top:2px">${pp ? 'per person · ' + T.n + ' days' : 'for ' + T.travLabel + ' · ' + T.n + ' days'}</span></span>
          <span style="display:inline-flex;gap:5px;align-items:center;height:28px;padding:0 10px;border-radius:14px;background:${T.fit ? 'var(--soft)' : '#F6E4DA'};color:${T.fit ? 'var(--forest)' : '#8A4B3C'};font-size:12px;font-weight:600;white-space:nowrap">${ic(T.fit ? 'check' : 'info', 13, 2.2)}${T.fit ? 'Fits your budget' : 'About ' + inr(T.over) + ' over budget'}</span></div>
        <div class="muted" style="font-size:13px;margin-top:6px">${pp ? 'Total group estimate: ' + inr(T.total) : 'Per-person estimate: ' + inr(T.pp)}${T.limit ? ' · Budget ' + inr(T.limit) + (S.basis === 0 ? ' pp' : ' total') : ''}</div>
        <div style="height:1px;background:var(--border);margin:14px 0 2px"></div>
        ${split.map(([l, w, c], i) => `<div style="display:flex;align-items:center;gap:12px;margin-top:12px"><span style="width:104px;font-size:13px">${l}</span><span style="flex:1;height:8px;border-radius:4px;background:var(--soft);overflow:hidden"><span class="vy-grow" style="display:block;height:100%;width:${Math.round(w / 0.39 * 100)}%;border-radius:4px;background:${c};${delay(i, .3, .1)}"></span></span><span style="width:62px;text-align:right;font-size:13px;font-weight:600">${inr(r100(base * w))}</span></div>`).join('')}
        <p class="muted" style="margin:14px 0 0;display:flex;gap:8px;font-size:11px;line-height:1.5"><span style="flex:none">${ic('info', 14)}</span>Illustrative estimate, not a confirmed booking price. Actual costs vary by season, availability and your choices.</p></div>
      ${T.changes.length ? `<div class="vy-in" style="margin-top:14px;padding:16px;border-radius:20px;background:${T.fit ? 'var(--soft)' : '#F6E4DA'};border:1px solid ${T.fit ? 'var(--mist)' : '#EBCFC2'}">
        <div style="display:flex;gap:10px;align-items:center"><span style="width:34px;height:34px;border-radius:11px;background:var(--forest);color:#fff;display:flex;align-items:center;justify-content:center;flex:none">${ic('sparkle', 17)}</span>
          <span><span style="display:block;font-size:14px;font-weight:600">${T.fit ? 'AI adjusted your plan to fit your budget' : 'This is the most budget-friendly version'}</span><span class="muted" style="display:block;font-size:12px;margin-top:2px">Your budget: ${T.limitL}</span></span></div>
        ${T.changes.map((c) => `<div style="display:flex;gap:8px;align-items:flex-start;margin-top:10px;font-size:13px;line-height:1.45">${ic('check', 15, 2.2)}<span>${c}</span></div>`).join('')}
        ${T.fit ? '' : `<p style="margin:10px 0 0;font-size:12px;line-height:1.5;color:#8A4B3C">Even with the cheapest options this trip is about ${inr(T.over)} over. Try a closer destination or increase your budget.</p>
          <a class="btn btn-white" href="#/plan/3" style="margin-top:12px;height:44px">Change budget</a>`}</div>` : ''}
      <h2 class="h-section" style="margin-top:30px">Your Day-by-Day Plan</h2>
      <div style="display:flex;flex-direction:column;gap:12px;margin-top:14px">${days}</div>
      <p class="muted" style="margin:10px 0 0;font-size:11px">Sample suggestions, adapted to season, availability, distance and your preferences.</p>
      <h2 class="h-section" style="margin-top:30px">Before You Go</h2>
      <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:14px">${tips}</div>
      <div class="spacer-bar"></div></div></div>
    <div class="bar" style="left:16px;right:16px;bottom:20px;height:72px;border-radius:26px;background:rgba(255,255,255,.96);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:0 14px 34px rgba(38,61,53,.18);display:flex;align-items:center;gap:8px;padding:0 10px">
      <a class="press" href="#/customise" aria-label="Customise trip" style="width:56px;height:52px;border-radius:16px;background:var(--soft);color:var(--forest);display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:10px;font-weight:600;gap:1px;text-decoration:none">${ic('edit', 19)}Edit</a>
      <button class="btn btn-primary" style="flex:1;min-width:0;padding:0 12px;border-radius:16px;white-space:nowrap;font-size:14px;box-shadow:0 8px 18px rgba(38,61,53,.28)" data-act="finalise">${ic('check', 18, 2.4)}Finalise &amp; Save Trip</button>
      <button class="press" data-act="share" style="width:56px;height:52px;border-radius:16px;border:0;background:var(--soft);color:var(--forest);display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:10px;font-weight:600;gap:1px">${ic('share', 19)}Share</button></div>` };
};

/* ---------------- Day detail ---------------- */
SCREENS.day = (p) => {
  const T = TRIP(); const N = T.days.length; const di = Math.max(0, Math.min(N - 1, parseInt(p || '0', 10) || 0)); const day = T.days[di];
  const items = day.items.map((x, i) => { const hi = i === 1; return `<div class="vy-in" style="display:flex;gap:14px;${delay(i, .1, .08)}">
      <div style="width:18px;display:flex;flex-direction:column;align-items:center"><span style="width:14px;height:14px;border-radius:7px;background:${hi ? 'var(--forest)' : 'var(--ivory)'};border:2px solid var(--forest);flex:none;margin-top:18px"></span>${i < day.items.length - 1 ? '<span style="flex:1;width:2px;background:var(--border);margin-top:4px"></span>' : ''}</div>
      <div style="flex:1;margin-bottom:12px;padding:14px 16px;background:${hi ? 'var(--forest)' : '#fff'};color:${hi ? 'var(--ivory)' : 'var(--charcoal)'};border-radius:18px;border:1px solid ${hi ? 'var(--forest)' : 'var(--border)'}">
        <div style="font-size:12px;font-weight:600;color:${hi ? 'var(--sand)' : 'var(--deep-sage)'}">${x.time}</div>
        <div style="font-size:16px;font-weight:600;margin-top:4px">${esc(x.place)}</div>
        ${x.desc ? `<div style="font-size:13px;line-height:1.45;margin-top:4px;opacity:.85">${esc(x.desc)}</div>` : ''}
        <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:10px;font-size:12px;opacity:.85">${x.dur ? `<span style="display:flex;gap:4px;align-items:center">${ic('clock', 13)}${x.dur}</span>` : ''}<span style="display:flex;gap:4px;align-items:center">${ic('pin', 13)}${T.d.name}</span>${x.cost ? `<span style="display:flex;gap:4px;align-items:center">${ic('wallet', 13)}${x.cost}</span>` : ''}</div></div></div>`; }).join('');
  return { html: `<div class="scroll">
    <div style="padding:56px 20px 0;display:flex;justify-content:space-between;align-items:center"><a class="icon-btn press" href="#/trip" aria-label="Back">${ic('arrowL', 20)}</a>
      <a href="#/customise" data-act="cday" data-arg="${di}" style="height:40px;padding:0 14px;border-radius:20px;background:var(--soft);color:var(--forest);display:flex;align-items:center;gap:6px;font-size:13px;font-weight:600;text-decoration:none">${ic('edit', 15)}Edit Day</a></div>
    <div class="hscroll" data-keep="days" style="gap:8px;padding:16px 20px 0">${T.days.map((x, i) => `<a class="chip press ${i === di ? 'on' : ''}" href="#/day/${i}" style="text-decoration:none">Day ${i + 1}</a>`).join('')}</div>
    <h1 class="h-screen vy-in" style="margin:18px 20px 0">Day ${pad2(di + 1)} — ${day.title}</h1>
    <p class="muted" style="margin:6px 20px 0;font-size:14px">${T.dayDate(di)} · ${T.d.name}</p>
    <div style="padding:20px 20px 0">${items}</div><div class="spacer-bar"></div></div>
    <div class="fade-bottom" style="height:110px"></div>
    <div class="bar" style="left:20px;right:20px;bottom:28px;display:flex;gap:10px">
      <a class="btn btn-secondary ${di > 0 ? '' : 'disabled'}" href="#/day/${di - 1}" style="flex:1;font-size:14px">${ic('chevL', 18)}Previous Day</a>
      <a class="btn btn-primary ${di < N - 1 ? '' : 'disabled'}" href="#/day/${di + 1}" style="flex:1;font-size:14px">Next Day${ic('chevR', 18)}</a></div>` };
};

/* ---------------- Customise ---------------- */
SCREENS.customise = () => {
  const T = TRIP(); const N = T.days.length; const di = Math.min(N - 1, S.dayIdx || 0); const items = T.days[di].items;
  const rows = [['pin', 'Destination', T.d.name, 0], ['calendar', 'Travel Dates', T.dateRange, 1], ['clock', 'Duration', T.n + (T.n === 1 ? ' day' : ' days'), 1], ['users', 'Travellers', T.t + ' · ' + T.whoL, 2], ['wallet', 'Budget', T.budgetL, 3], ['bed', 'Stay', T.stayL, 4], ['star', 'Interests', S.interests.length + ' selected', 4]]
    .map(([i, l, v, s], k) => `<a href="#/plan/${s}" style="display:flex;align-items:center;gap:12px;padding:13px 0;${k ? 'border-top:1px solid var(--border);' : ''}text-decoration:none;color:var(--charcoal)"><span style="color:var(--forest)">${ic(i, 18)}</span><span style="flex:1;font-size:14px">${l}</span><span class="muted" style="font-size:13px;max-width:170px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(v)}</span><span class="muted">${ic('chevR', 16)}</span></a>`).join('');
  const acts = items.map((x, i) => `<div style="display:flex;align-items:center;gap:10px;padding:10px;background:${x.added ? 'var(--soft)' : '#fff'};border:1px solid ${x.added ? 'var(--sage)' : 'var(--border)'};border-radius:14px">
      <button class="press" data-act="shift" data-arg="${i}" aria-label="Move ${esc(x.place)} 30 minutes later" style="height:30px;padding:0 10px;border-radius:10px;border:0;background:var(--soft);color:var(--forest);display:flex;align-items:center;gap:4px;font-size:12px;font-weight:600">${ic('clock', 12)}${x.time}</button>
      <span style="flex:1;font-size:14px;font-weight:500">${esc(x.place)}</span>
      <button class="press" data-act="removeAct" data-arg="${i}" aria-label="Remove ${esc(x.place)}" style="width:36px;height:36px;border-radius:18px;border:0;background:#F3F1EC;color:var(--grey);display:flex;align-items:center;justify-content:center">${ic('x', 14)}</button></div>`).join('');
  const tool = (icon, label, act) => `<button class="press" data-act="${act}" style="height:64px;border-radius:14px;border:1px dashed var(--sage);color:var(--forest);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:12px;font-weight:600;background:rgba(232,239,233,.5)">${ic(icon, 18)}${label}</button>`;
  return { html: `<div class="scroll">
    ${backHeader('Make This Trip Yours', '#/trip', "Edit anything. We'll update your itinerary and budget.")}
    <div class="card" style="margin:16px 20px 0;padding:0 16px;border-radius:18px">${rows}</div>
    <div style="display:flex;justify-content:space-between;align-items:center;padding:22px 20px 0"><h2 style="margin:0;font-size:18px;font-weight:600">Activities</h2><span class="muted" style="font-size:13px">Day ${pad2(di + 1)} · ${T.days[di].title}</span></div>
    <div class="hscroll" data-keep="cdays" style="gap:8px;padding:12px 20px 0">${T.days.map((x, i) => `<button class="chip press ${i === di ? 'on' : ''}" style="height:36px;font-size:13px" data-act="cday" data-arg="${i}">Day ${i + 1}</button>`).join('')}</div>
    <div style="display:flex;flex-direction:column;gap:8px;padding:12px 20px 0">${acts || '<p class="muted" style="font-size:13px">No activities left on this day.</p>'}</div>
    <p class="muted" style="margin:8px 20px 0;font-size:12px">Tap a time to move it 30 minutes later.</p>
    <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;padding:12px 20px 0">${tool('plus', 'Add a Place', 'addPlace')}${tool('moon', 'Add a Rest Day', 'addRest')}${tool('refresh', 'Regenerate', 'regenerate')}</div>
    <div class="spacer-bar"></div></div>
    <div class="fade-bottom" style="height:110px"></div>
    <div class="bar" style="left:20px;right:20px;bottom:28px"><button class="btn btn-primary" style="width:100%" data-act="updateTrip">Update My Trip${ic('check', 18)}</button></div>` };
};

/* ---------------- Trip saved (success) ---------------- */
SCREENS['trip-saved'] = () => {
  const T = TRIP(); const tp = TIPS[T.d.kind] || TIPS.mountains;
  const conf = [[64, 40, 10, '3px', '#D9C9AE', 20], [300, 58, 8, '50%', '#F7F5F0', 0], [40, 170, 7, '50%', '#9CC4BE', 0], [318, 168, 11, '3px', '#D9C9AE', -30], [110, 18, 6, '50%', '#9CC4BE', 0], [262, 16, 9, '3px', '#E9A27C', 45], [22, 102, 9, '3px', '#E9A27C', 12], [340, 110, 6, '50%', '#D9C9AE', 0]]
    .map(([x, y, w, r, c, rot], k) => `<span class="vy-pop" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${w}px;border-radius:${r};background:${c};transform:rotate(${rot}deg);${delay(k, .35, .05)}"></span>`).join('');
  const list = [['bell', 'Trip reminders', "We'll remind you 3 days before you leave", `<button class="switch ${S.reminder ? 'on' : ''}" role="switch" aria-checked="${S.reminder}" aria-label="Trip reminders" data-act="reminder"></button>`],
    ['bag', 'Packing checklist', tp[1], '<span style="font-size:12px;font-weight:600;color:var(--forest)">Ready</span>'],
    ['share', 'Share with your travel buddy', 'Send the full day-by-day plan', '<button class="press" data-act="share" style="height:34px;padding:0 14px;border-radius:17px;border:0;background:var(--soft);color:var(--forest);font-size:13px;font-weight:600">Share</button>']]
    .map(([i, t, d, r], k) => `<div class="vy-in" style="display:flex;gap:12px;align-items:center;padding:12px 0;${k ? 'border-top:1px solid var(--border);' : ''}${delay(k, .7, .08)}"><span style="width:36px;height:36px;border-radius:12px;background:var(--soft);color:var(--forest);display:flex;align-items:center;justify-content:center;flex:none">${ic(i, 18)}</span><span style="flex:1"><span style="display:block;font-size:14px;font-weight:600">${t}</span><span class="muted" style="display:block;font-size:12px;margin-top:2px">${d}</span></span>${r}</div>`).join('');
  return { html: `<div class="scroll">
    <div style="position:relative;height:330px;overflow:hidden;border-radius:0 0 36px 36px">
      <div class="vy-ken" style="position:absolute;inset:0">${destPhoto(T.id, { eager: true })}</div>
      <div aria-hidden="true" style="position:absolute;inset:0;background:linear-gradient(180deg, rgba(20,32,28,.45), rgba(20,32,28,.86))"></div>
      <div style="position:absolute;left:50%;top:0;width:393px;height:100%;margin-left:-196px">${conf}</div>
      <div style="position:absolute;left:0;right:0;top:70px;display:flex;flex-direction:column;align-items:center;text-align:center;color:var(--ivory);padding:0 28px">
        <div style="position:relative;width:96px;height:96px">
          <span class="vy-ring" style="position:absolute;inset:0;border-radius:50%;border:2px solid rgba(247,245,240,.6)"></span><span class="vy-ring-2" style="position:absolute;inset:0;border-radius:50%;border:2px solid rgba(156,196,190,.7)"></span>
          <span class="vy-pop" style="position:absolute;inset:0;border-radius:50%;background:var(--ivory);display:flex;align-items:center;justify-content:center;box-shadow:0 0 40px rgba(156,196,190,.6)"><svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#263D35" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="vy-draw" d="m5 12.5 4.5 4.5L19 7"/></svg></span></div>
        <h1 class="serif vy-in" style="margin:20px 0 0;font-size:32px;line-height:1.1;font-weight:400;${delay(1, .2)}">Your trip is saved!</h1>
        <p class="vy-in" style="margin:8px 0 0;font-size:14px;line-height:1.5;color:#D5DFD8;${delay(2, .2)}">It's waiting for you in your Saved collection, ready whenever you are.</p></div></div>
    <div class="vy-in" style="margin:-46px 20px 0;position:relative;display:flex;gap:12px;align-items:center;padding:12px;background:#fff;border-radius:22px;box-shadow:0 16px 34px rgba(38,61,53,.14);${delay(3, .2)}">
      <span style="position:relative;width:76px;height:76px;border-radius:16px;overflow:hidden;flex:none;display:block">${destPhoto(T.id)}</span>
      <span style="flex:1;min-width:0"><span class="serif" style="display:block;font-size:19px;line-height:1.15">${T.title}</span>
        <span class="muted" style="display:flex;gap:10px;flex-wrap:wrap;margin-top:6px;font-size:12px"><span style="display:flex;gap:4px;align-items:center">${ic('calendar', 12)}${T.dateRange}</span><span style="display:flex;gap:4px;align-items:center">${ic('users', 12)}${T.travLabel}</span></span>
        <span style="display:inline-flex;margin-top:6px;font-size:13px;font-weight:700;color:var(--forest)">${inr(T.total)} <span class="muted" style="font-weight:500;margin-left:4px">est. total</span></span></span>
      <span style="height:26px;padding:0 10px;border-radius:13px;background:var(--soft);color:var(--forest);font-size:11px;font-weight:700;display:flex;align-items:center;gap:4px;align-self:flex-start">${heart(true, 12)}Saved</span></div>
    <div style="margin:22px 20px 0"><div class="muted" style="font-size:13px;font-weight:600;margin:0 4px 4px">Before your trip</div><div class="card" style="border-radius:18px;padding:0 14px">${list}</div></div>
    <div style="height:150px"></div></div>
    <div class="bar" style="left:20px;right:20px;bottom:28px;display:flex;flex-direction:column;gap:10px">
      <a class="btn btn-primary" href="#/saved/trips" style="height:56px;border-radius:16px;box-shadow:0 14px 28px rgba(38,61,53,.25)">${heart(false, 18)}See All Saved Trips</a>
      <div style="display:flex;gap:10px"><a class="btn btn-secondary" href="#/trip" style="flex:1;height:48px">View Trip</a><a class="btn btn-white" href="#/home" style="flex:1;height:48px">Back to Home</a></div></div>` };
};

/* ---------------- Saved ---------------- */
SCREENS.saved = (p) => {
  // The tab comes from the address: #/saved = destinations, #/saved/trips = trips
  const tabD = p !== 'trips';
  const head = `<div style="padding:56px 20px 0"><div style="display:flex;justify-content:space-between;align-items:center"><span class="muted" style="font-size:13px">Saved</span><a class="icon-btn press" href="#/search" aria-label="Search">${ic('search', 20)}</a></div>
    <h1 class="serif vy-in" style="margin:10px 0 0;font-size:30px;font-weight:400">Your Saved Collection</h1>
    <div class="seg" role="tablist" style="margin-top:18px"><button role="tab" aria-selected="${tabD}" class="${tabD ? 'on' : ''}" data-act="savedTab" data-arg="dest">Destinations · ${S.saved.length}</button><button role="tab" aria-selected="${!tabD}" class="${!tabD ? 'on' : ''}" data-act="savedTab" data-arg="trips">Trips · ${S.tripSaved ? 1 : 0}</button></div>
    <p class="muted" style="margin:10px 2px 0;font-size:12px">${tabD ? 'Places you tapped the heart on — open one to plan a trip there.' : 'Day-by-day trips the AI planned and you saved.'}</p></div>`;
  const empty = (title, text, href, cta) => `<div class="vy-in" style="margin:18px 20px 0;padding:28px 20px;border-radius:22px;border:1px dashed var(--sage);text-align:center">
      <span style="width:56px;height:56px;border-radius:28px;background:var(--soft);color:var(--forest);display:inline-flex;align-items:center;justify-content:center">${ic('heart', 24)}</span>
      <div class="serif" style="font-size:22px;margin-top:12px">${title}</div><p class="muted" style="margin:6px 0 16px;font-size:13px;line-height:1.5">${text}</p>
      <a class="btn btn-primary" href="${href}">${cta}${ic('arrowR', 18)}</a></div>`;
  let body;
  if (tabD) {
    body = S.saved.length ? `<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;padding:18px 20px 0">${S.saved.map((id, i) => `<div class="vy-pop" style="position:relative;${delay(i, .1, .07)}">
        <a class="lift" href="#/dest/${id}" style="display:block;border-radius:20px;overflow:hidden;background:#fff;border:1px solid var(--border);text-decoration:none;color:var(--charcoal)">
          <span style="position:relative;display:block;height:150px">${destPhoto(id)}</span>
          <span style="display:block;padding:10px 12px 12px"><span style="display:block;font-size:15px;font-weight:600">${DEST[id].name}</span><span class="muted" style="display:flex;gap:4px;align-items:center;font-size:12px;margin-top:2px">${ic('pin', 12)}${esc(DEST[id].state)}</span></span></a>
        <button class="press" data-act="fav" data-arg="${id}" aria-label="Remove ${DEST[id].name} from saved" style="position:absolute;top:10px;right:10px;width:40px;height:40px;border-radius:20px;border:0;background:rgba(247,245,240,.92);color:var(--forest);display:flex;align-items:center;justify-content:center">${heart(true)}</button></div>`).join('')}</div>`
      : empty('Your Next Adventure Starts Here', "Save destinations and trips you love. They'll be waiting for you here.", '#/home', 'Explore Destinations');
  } else {
    const T = TRIP();
    body = S.tripSaved ? `<div class="vy-pop" style="margin:18px 20px 0;border-radius:22px;overflow:hidden;background:#fff;border:1px solid var(--border)">
        <div style="position:relative;height:170px;overflow:hidden">${destPhoto(T.id)}<span style="position:absolute;top:12px;left:12px;height:28px;padding:0 10px;border-radius:14px;background:rgba(247,245,240,.92);color:var(--forest);font-size:12px;font-weight:600;display:flex;align-items:center;gap:5px">${ic('sparkle', 13)}AI trip</span>
          <span style="position:absolute;top:12px;right:12px;height:28px;padding:0 10px;border-radius:14px;background:var(--forest);color:var(--ivory);font-size:12px;font-weight:600;display:flex;align-items:center;gap:5px">${ic('check', 13, 2.4)}Just saved</span></div>
        <div style="padding:16px"><div class="serif" style="font-size:22px">${T.title}</div><div class="muted" style="display:flex;gap:4px;align-items:center;font-size:12px;margin-top:4px">${ic('pin', 12)}${T.d.name}, ${esc(T.d.state)}</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">${[['calendar', T.durLabel], ['users', T.travLabel], ['wallet', inr(T.total) + ' est.']].map(([i, t]) => `<span style="height:28px;padding:0 10px;border-radius:14px;background:var(--soft);color:var(--forest);font-size:12px;font-weight:600;display:flex;align-items:center;gap:5px">${ic(i, 13)}${t}</span>`).join('')}</div>
          <a class="btn btn-primary" href="#/trip" style="margin-top:14px">View Trip${ic('arrowR', 18)}</a></div></div>
      <a class="lift" href="#/plan/0" style="margin:14px 20px 0;padding:16px;border-radius:22px;border:1px dashed var(--sage);background:rgba(232,239,233,.5);display:flex;align-items:center;gap:14px;text-decoration:none;color:var(--charcoal)">
        <span style="width:44px;height:44px;border-radius:14px;background:var(--forest);color:#fff;display:flex;align-items:center;justify-content:center;flex:none">${ic('sparkle', 20)}</span>
        <span style="flex:1"><span style="display:block;font-size:15px;font-weight:600">Plan another trip</span><span class="muted" style="display:block;font-size:12px;margin-top:2px">Let AI build your next getaway</span></span><span style="color:var(--forest)">${ic('arrowR', 18)}</span></a>`
      : empty('No saved trips yet', 'Plan a trip with AI and tap “Finalise & Save Trip” to keep it here.', '#/plan/0', 'Plan My Trip');
  }
  return { html: `<div class="scroll">${head}${body}<div class="spacer-nav"></div></div>${nav('saved')}` };
};

/* ---------------- Profile & settings ---------------- */
function listGroup(title, rows) {
  return `<div style="margin:22px 20px 0"><div class="muted" style="font-size:13px;font-weight:600;margin:0 4px 8px">${title}</div><div class="card" style="border-radius:18px;overflow:hidden">${rows.map(([i, l, v, href, act], k) => {
    const inner = `<span style="width:34px;height:34px;border-radius:11px;background:var(--soft);color:var(--forest);display:flex;align-items:center;justify-content:center;flex:none">${ic(i, 17)}</span><span style="flex:1;min-width:0;font-size:14px;font-weight:500;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${l}</span><span class="muted" style="font-size:12px;max-width:42%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${v}</span><span class="muted">${ic('chevR', 16)}</span>`;
    const st = `display:flex;align-items:center;gap:12px;height:54px;padding:0 16px;width:100%;${k ? 'border-top:1px solid var(--border);' : ''}text-decoration:none;color:var(--charcoal)`;
    return href ? `<a href="${href}" style="${st}">${inner}</a>` : `<button data-act="toast" data-arg="${act}" style="${st};border-left:0;border-right:0;border-bottom:0;${k ? '' : 'border-top:0;'}background:none">${inner}</button>`;
  }).join('')}</div></div>`;
}
SCREENS.profile = () => ({ html: `<div class="scroll">
  <div style="padding:56px 20px 0;display:flex;justify-content:space-between;align-items:center"><h1 class="serif" style="margin:0;font-size:30px;font-weight:400">Your Profile</h1><a class="icon-btn press" href="#/settings" aria-label="Settings">${ic('settings', 20)}</a></div>
  <div class="vy-in" style="margin:18px 20px 0;padding:18px;border-radius:22px;background:var(--forest);color:var(--ivory);display:flex;align-items:center;gap:14px;position:relative;overflow:hidden">
    <svg aria-hidden="true" width="180" height="180" viewBox="0 0 180 180" style="position:absolute;right:-50px;top:-60px"><circle class="vy-dash" cx="90" cy="90" r="80" stroke="#648B76" fill="none" stroke-dasharray="2 7"/></svg>
    <span class="serif" style="width:64px;height:64px;border-radius:32px;background:var(--sand);color:var(--forest);display:flex;align-items:center;justify-content:center;font-size:24px;flex:none">AS</span>
    <span style="position:relative;flex:1;min-width:0"><span style="display:block;font-size:18px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Aarav Sharma</span><span style="display:block;font-size:13px;color:var(--mist);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">aarav.sharma@email.com</span>
      <a class="press" href="#/settings" style="margin-top:10px;height:32px;padding:0 14px;border-radius:16px;background:var(--ivory);color:var(--forest);font-size:12px;font-weight:600;display:inline-flex;align-items:center;gap:6px;text-decoration:none;white-space:nowrap">${ic('edit', 14)}Edit Profile</a></span></div>
  ${listGroup('My Travel Preferences', [['mountain', 'Preferred travel style', esc(S.interests.slice(0, 2).map((i) => INTERESTS[i].label).join(', ') || 'Not set'), '#/plan/4'], ['wallet', 'Budget preferences', BUDGETS[S.budget].label, '#/plan/3'], ['heart', 'Favourite destinations', S.saved.length + ' saved', '#/saved'], ['bed', 'Stay preferences', STAYS[S.stay][0], '#/plan/4']])}
  ${listGroup('My Trips', [['plane', 'Upcoming Trips', S.tripSaved ? '1' : '0', '#/saved/trips'], ['route', 'Previous Trips', '', null, 'Your completed trips will appear here']])}
  ${listGroup('Account & Settings', [['bell', 'Notifications', '', '#/settings'], ['globe', 'Language', 'English', null, 'More languages coming soon'], ['shield', 'Privacy', '', '#/settings'], ['file', 'Terms & Conditions', '', '#/settings'], ['help', 'Help & Support', '', '#/settings'], ['info', 'About VOYARA', 'v1.0', null, 'VOYARA · AI travel planner for India']])}
  <a class="btn btn-white" href="#/login" style="margin:18px 20px 0;border-radius:16px">${ic('logout', 18)}Logout</a>
  <div class="spacer-nav"></div></div>${nav('profile')}` });

SCREENS.settings = () => ({ html: `<div class="scroll">
  ${backHeader('Settings', '#/profile')}
  ${listGroup('Account', [['user', 'Edit Personal Information', '', null, 'Edit your name, email and photo here'], ['lock', 'Change Password', '', null, 'Password reset link sent to your email']])}
  <div style="margin:22px 20px 0"><div class="muted" style="font-size:13px;font-weight:600;margin:0 4px 8px">Notification Preferences</div><div class="card" style="border-radius:18px">
    ${[['Trip reminders', 'Before your travel dates'], ['Seasonal ideas', 'Places worth visiting right now'], ['Price updates', 'When trip estimates change']].map(([l, s], i) => `<div style="display:flex;align-items:center;gap:12px;padding:14px 16px;${i ? 'border-top:1px solid var(--border)' : ''}"><span style="flex:1"><span style="display:block;font-size:14px;font-weight:500">${l}</span><span class="muted" style="display:block;font-size:12px;margin-top:2px">${s}</span></span><button class="switch ${S.notify[i] ? 'on' : ''}" role="switch" aria-checked="${S.notify[i]}" aria-label="${l}" data-act="notify" data-arg="${i}"></button></div>`).join('')}</div></div>
  ${listGroup('Preferences', [['compass', 'Travel Preferences', '', '#/plan/4']])}
  ${listGroup('Legal & Support', [['shield', 'Privacy Policy', '', null, 'Opens the full privacy policy'], ['file', 'Terms & Conditions', '', null, 'Opens the full terms'], ['help', 'Help & Support', '', null, 'Our team replies within 24 hours']])}
  <a class="btn btn-white" href="#/login" style="margin:18px 20px 0;border-radius:16px">${ic('logout', 18)}Logout</a>
  <p class="muted" style="margin:14px 0 0;text-align:center;font-size:12px">VOYARA · Version 1.0</p>
  <div style="height:40px"></div></div>` });