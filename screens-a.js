/* VOYARA — screens part 1: splash, onboarding, login, home, search, destination */
const SCREENS = {};

/* ---------------- Splash ---------------- */
SCREENS.splash = () => {
  const col = (keys, cls, offset, hs) => {
    let tiles = '';
    for (let r = 0; r < 2; r++) keys.forEach((k, n) => {
      tiles += `<div style="position:relative;height:${hs[n % hs.length]}px;border-radius:22px;overflow:hidden;flex:none;box-shadow:0 10px 24px rgba(0,0,0,.25)">${img(k, { eager: true })}</div>`;
    });
    return `<div style="flex:1;min-width:0;margin-top:${offset}px"><div class="${cls}" style="display:flex;flex-direction:column;gap:12px">${tiles}</div></div>`;
  };
  const cols = col(['manali', 'goa', 'jaipur', 'kerala'], 'vy-col-up', -40, [210, 170, 230, 180]) +
    col(['kashmir', 'spiti', 'rishikesh', 'udaipur'], 'vy-col-down', -160, [180, 230, 170, 210]) +
    col(['munnar', 'agra', 'neemrana', 'mussoorie'], 'vy-col-up', -90, [230, 180, 210, 170]);
  const letters = 'VOYARA'.split('').map((c, i) => `<span class="vy-letter" style="${delay(i, 0.7, 0.08)}">${c}</span>`).join('');
  const logo = `<svg width="104" height="104" viewBox="0 0 104 104" fill="none" aria-hidden="true">
    <circle cx="52" cy="52" r="50" fill="rgba(38,61,53,.55)"/>
    <circle class="vy-draw" cx="52" cy="52" r="47" stroke="#D9C9AE" stroke-width="1.5"/>
    <circle cx="70" cy="32" r="7" fill="#D9C9AE"/>
    <path class="vy-draw" d="M20 70 L41 40 L53 56 L62 45 L84 70" stroke="#F7F5F0" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
    <path class="vy-draw" d="M28 80 C 42 75, 56 84, 76 77" stroke="#9CC4BE" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="2 5"/></svg>`;
  return { dark: true, html: `
    <div aria-hidden="true" style="position:absolute;inset:-60px -40px;display:flex;gap:12px;transform:rotate(-8deg) scale(1.08)">${cols}</div>
    <div aria-hidden="true" style="position:absolute;inset:0;background:radial-gradient(ellipse 85% 48% at 50% 44%, rgba(20,32,28,.78) 0%, rgba(20,32,28,.45) 60%, rgba(20,32,28,.2) 100%)"></div>
    <div aria-hidden="true" style="position:absolute;inset:0;background:linear-gradient(180deg, rgba(20,32,28,.55) 0%, rgba(20,32,28,0) 22%, rgba(20,32,28,0) 55%, rgba(20,32,28,.92) 82%)"></div>
    <div class="splash-wrap"><div style="display:flex;justify-content:center;flex:none">
      <span class="vy-fade" style="display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 14px;border-radius:15px;background:rgba(247,245,240,.16);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);color:var(--ivory);font-size:12px;font-weight:600;animation-delay:1.4s">${ic('sparkle', 14)}AI travel planner for India</span></div>
    <div style="flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:var(--ivory);padding:12px 4px">
      <div style="position:relative;width:104px;height:104px">
        <span class="vy-ring" style="position:absolute;inset:0;border-radius:50%;border:1.5px solid rgba(217,201,174,.6)"></span>
        <span class="vy-ring-2" style="position:absolute;inset:0;border-radius:50%;border:1.5px solid rgba(156,196,190,.6)"></span>
        <div class="vy-pop" style="position:absolute;inset:0;border-radius:50%">${logo}</div></div>
      <div class="serif" style="margin-top:22px;font-size:50px;letter-spacing:.2em;padding-left:.2em;line-height:1;text-shadow:0 6px 24px rgba(0,0,0,.35)">${letters}</div>
      <div class="vy-fade" style="width:56px;height:1px;background:var(--sand);margin-top:18px;animation-delay:1.3s"></div>
      <p class="vy-in" style="margin:14px 0 0;font-size:16px;color:var(--sand);animation-delay:1.4s">Your journey. Your budget. Your way.</p></div>
    <div class="vy-rise" style="flex:none;animation-delay:1.7s">
      <div style="display:flex;justify-content:center;gap:16px;margin-bottom:20px;color:rgba(247,245,240,.85);font-size:12px">
        <span style="display:flex;align-items:center;gap:5px">${ic('compass', 14)}Discover India</span><span style="display:flex;align-items:center;gap:5px">${ic('sparkle', 14)}Plan with AI</span><span style="display:flex;align-items:center;gap:5px">${ic('wallet', 14)}Fit your budget</span></div>
      <a class="press" href="#/onboarding/0" style="position:relative;overflow:hidden;height:60px;border-radius:30px;background:var(--ivory);color:var(--forest);display:flex;align-items:center;padding:0 8px 0 26px;font-size:16px;font-weight:600;text-decoration:none;box-shadow:0 16px 36px rgba(0,0,0,.35)">
        <span class="vy-shine" aria-hidden="true" style="position:absolute;top:0;bottom:0;left:0;width:40%;background:linear-gradient(100deg, rgba(255,255,255,0), rgba(255,255,255,.7), rgba(255,255,255,0))"></span>
        <span style="position:relative;flex:1">Get Started</span>
        <span class="vy-nudge" style="position:relative;width:46px;height:46px;border-radius:23px;background:var(--forest);color:#fff;display:flex;align-items:center;justify-content:center">${ic('arrowR', 20)}</span></a>
      <p style="margin:16px 0 0;text-align:center;font-size:14px;color:rgba(247,245,240,.8)">Already have an account? <a href="#/login" style="color:var(--ivory);font-weight:600;text-underline-offset:3px">Log in</a></p></div></div>` };
};

/* ---------------- Onboarding (3 slides) ---------------- */
SCREENS.onboarding = (p) => {
  const n = Math.max(0, Math.min(2, parseInt(p || '0', 10)));
  const glass = 'background:rgba(247,245,240,.9);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-radius:20px;box-shadow:0 20px 40px rgba(20,32,28,.18)';
  const slides = [
    { key: 'ob1', h: 'Discover India, Your Way.', d: 'Explore beautiful destinations, hidden gems and unforgettable experiences across India.',
      o: `<div class="vy-float ob-float" style="position:absolute;top:150px;right:22px;${glass};padding:10px 14px;display:flex;gap:8px;align-items:center;font-size:13px;font-weight:600;color:var(--forest)">${ic('pin', 16)}Himachal Pradesh</div>
          <div class="vy-float-2 ob-float" style="position:absolute;top:216px;left:22px;${glass};padding:10px 14px;display:flex;gap:8px;align-items:center;font-size:13px">${ic('sun', 16)}12 states · 100+ places</div>` },
    { key: 'ob2', h: 'Your Trips, Planned by AI.', d: 'Tell us your preferences and let AI create a personalised travel itinerary just for you.',
      o: `<div class="vy-float ob-float" style="position:absolute;top:130px;left:22px;right:54px;${glass};padding:16px">
            <div style="display:flex;align-items:center;gap:8px;font-size:12px;font-weight:600;color:var(--sage)">${ic('sparkle', 15)}AI itinerary · Rishikesh</div>
            <div style="font-size:16px;font-weight:600;margin-top:8px">Day 01 — Arrival &amp; River Walks</div>
            ${[['11:00', 'Hotel check-in'], ['04:00', 'Ram Jhula walk'], ['06:00', 'Ganga aarti, Triveni Ghat']].map(([t, x]) => `<div style="display:flex;gap:10px;align-items:center;margin-top:10px;font-size:13px"><span class="muted" style="width:52px;font-size:12px">${t}</span>${x}</div>`).join('')}</div>
          <div class="vy-float-2 ob-float" style="position:absolute;top:300px;right:22px;${glass};padding:10px 14px;display:flex;gap:8px;align-items:center;font-size:13px;font-weight:600;color:var(--forest)">${ic('check', 16, 2.2)}Planned in seconds</div>` },
    { key: 'ob3', h: 'Every Journey Fits Your Budget.', d: 'Plan smarter with estimated trip costs, personalised experiences and flexible budgets.',
      o: `<div class="vy-float ob-float" style="position:absolute;top:120px;left:22px;right:70px;${glass};padding:16px">
            <div class="muted small">Estimated trip cost · 2 travellers</div>
            <div style="font-size:26px;font-weight:700;margin-top:4px">₹15,200</div>
            ${[['Stay', 100, 'var(--forest)'], ['Transport', 67, 'var(--sage)'], ['Food', 41, 'var(--sand)']].map(([l, w, c], i) => `<div style="display:flex;align-items:center;gap:8px;margin-top:8px;font-size:12px" class="muted"><span style="width:74px">${l}</span><span style="flex:1;height:6px;background:var(--soft);border-radius:3px;overflow:hidden"><span class="vy-grow" style="display:block;height:100%;width:${w}%;background:${c};border-radius:3px;${delay(i, .4, .12)}"></span></span></div>`).join('')}</div>
          <div class="vy-float-2 ob-float" style="position:absolute;top:300px;right:22px;${glass};padding:10px 14px;display:flex;gap:8px;align-items:center;font-size:13px;font-weight:600;color:var(--forest)">${ic('wallet', 16)}Fits your budget</div>` },
  ];
  const s = slides[n];
  const dots = [0, 1, 2].map((i) => `<a href="#/onboarding/${i}" aria-label="Slide ${i + 1}" style="display:block;width:${i === n ? 28 : 8}px;height:8px;border-radius:4px;background:${i === n ? 'var(--ivory)' : 'rgba(247,245,240,.45)'};transition:width .3s"></a>`).join('');
  const bottom = n < 2
    ? `<div style="display:flex;align-items:center;justify-content:space-between;margin-top:30px"><div style="display:flex;gap:6px;align-items:center">${dots}</div>
        <a class="press" href="#/onboarding/${n + 1}" style="height:56px;padding:0 10px 0 24px;border-radius:28px;background:var(--ivory);color:var(--forest);display:flex;align-items:center;gap:14px;text-decoration:none;font-size:15px;font-weight:600">Next<span style="width:40px;height:40px;border-radius:20px;background:var(--forest);color:#fff;display:flex;align-items:center;justify-content:center">${ic('arrowR', 18)}</span></a></div>`
    : `<div style="display:flex;gap:6px;align-items:center;margin-top:22px">${dots}</div>
       <button class="press" data-act="finishOnboarding" aria-label="Get Started" style="margin:26px auto 0;width:76px;height:132px;border-radius:38px;background:rgba(247,245,240,.22);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid rgba(247,245,240,.35);display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:14px 0 8px">
         <span class="vy-up" style="color:var(--ivory)">${ic('chevUp', 22, 2.2)}</span>
         <span style="width:60px;height:60px;border-radius:30px;background:var(--ivory);color:var(--forest);display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700">GO</span></button>
       <p style="margin:10px 0 0;text-align:center;font-size:12px;color:rgba(247,245,240,.85)">Get Started</p>`;
  return { dark: true, html: `
    <div class="vy-zoom" style="position:absolute;inset:0;overflow:hidden">${img(s.key, { eager: true })}</div>
    <div aria-hidden="true" style="position:absolute;inset:0;background:linear-gradient(180deg, rgba(20,32,28,.4) 0%, rgba(20,32,28,0) 22%, rgba(20,32,28,0) 40%, rgba(20,32,28,.82) 80%)"></div>
    <div style="position:absolute;top:56px;left:20px;right:20px;display:flex;justify-content:space-between;align-items:center">
      <span class="serif" style="font-size:20px;letter-spacing:.18em;color:var(--ivory)">VOYARA</span>
      <button class="press" data-act="finishOnboarding" style="height:36px;padding:0 16px;border-radius:18px;border:0;background:rgba(247,245,240,.85);color:var(--forest);font-size:13px;font-weight:600">Skip</button></div>
    ${s.o}
    <div style="position:absolute;left:24px;right:24px;bottom:${n === 2 ? 40 : 48}px;color:var(--ivory)">
      <h1 class="serif vy-in" style="margin:0;font-size:36px;line-height:1.1;font-weight:400">${s.h}</h1>
      <p class="vy-in" style="margin:14px 0 0;font-size:15px;line-height:1.55;color:rgba(247,245,240,.88);${delay(1)}">${s.d}</p>
      ${bottom}</div>` };
};

/* ---------------- Login ---------------- */
SCREENS.login = () => {
  const field = (label, ph, icon, type, value) => `<label style="display:block;font-size:13px;font-weight:500">${label}
    <span style="margin-top:8px;height:52px;border-radius:14px;background:#fff;border:1px solid var(--border);display:flex;align-items:center;gap:10px;padding:0 16px;color:var(--grey)">${ic(icon, 18)}
    <input type="${type}" placeholder="${ph}" value="${value}" style="flex:1;border:0;background:transparent;font-size:15px;color:var(--charcoal);height:100%;min-width:0"></span></label>`;
  return { html: `<div class="scroll">
    <div style="position:relative;height:280px;border-radius:0 0 36px 36px;overflow:hidden"><div class="vy-zoom" style="position:absolute;inset:0">${img('login', { eager: true })}</div>
      <div style="position:absolute;inset:0;background:linear-gradient(180deg, rgba(20,32,28,.45), rgba(20,32,28,0) 50%)"></div>
      <div class="serif" style="position:absolute;top:56px;left:0;right:0;text-align:center;font-size:22px;letter-spacing:.2em;color:var(--ivory)">VOYARA</div></div>
    <div style="padding:22px 20px 40px">
      <h1 class="serif vy-in" style="margin:0;font-size:30px;font-weight:400">Welcome to VOYARA</h1>
      <p class="vy-in muted" style="margin:8px 0 0;font-size:15px;${delay(1)}">Start planning your next memorable journey.</p>
      <div class="vy-in" style="margin-top:24px;display:flex;flex-direction:column;gap:14px;${delay(2)}">
        ${field('Email Address', 'you@example.com', 'mail', 'email', '')}${field('Password', 'Enter your password', 'lock', 'password', '')}</div>
      <div style="display:flex;justify-content:flex-end;margin-top:6px"><button class="text-btn" data-act="toast" data-arg="Reset link sent to your email">Forgot Password?</button></div>
      <div class="vy-in" style="margin-top:14px;display:flex;flex-direction:column;gap:12px;${delay(3)}">
        <a class="btn btn-primary" href="#/home">Continue</a>
        <div class="muted" style="display:flex;align-items:center;gap:12px;font-size:12px"><span style="flex:1;height:1px;background:var(--border)"></span>or<span style="flex:1;height:1px;background:var(--border)"></span></div>
        <a class="btn btn-white" href="#/home"><span style="width:22px;height:22px;border-radius:11px;border:1.5px solid var(--charcoal);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700">G</span>Continue with Google</a></div>
      <p class="muted" style="margin:22px 0 0;text-align:center;font-size:14px">Don't have an account? <button class="text-btn" style="font-size:14px" data-act="toast" data-arg="Sign up takes less than a minute">Sign Up</button></p>
    </div></div>` };
};

/* ---------------- Home ---------------- */
function destCard(id, i) {
  const d = DEST[id]; const on = S.saved.includes(id);
  return `<div class="lift vy-slide" style="position:relative;flex:0 0 232px;height:316px;border-radius:28px;overflow:hidden;${delay(i, .2, .1)}">
    <a href="#/dest/${id}" aria-label="Open ${d.name}" style="position:absolute;inset:0">${destPhoto(id)}</a>
    <button class="press" data-act="fav" data-arg="${id}" aria-pressed="${on}" aria-label="Save ${d.name}" style="position:absolute;top:12px;right:12px;width:40px;height:40px;border-radius:20px;border:0;background:rgba(247,245,240,.92);color:var(--forest);display:flex;align-items:center;justify-content:center">${heart(on)}</button>
    <div style="position:absolute;left:10px;right:10px;bottom:10px;background:rgba(255,255,255,.94);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-radius:20px;padding:12px 14px;pointer-events:none">
      <div style="font-size:16px;font-weight:600">${d.name}</div>
      <div class="muted" style="display:flex;align-items:center;gap:4px;font-size:12px;margin-top:2px">${ic('pin', 13)}${esc(d.state)}</div>
      <div style="font-size:12px;margin-top:6px;line-height:1.4">${d.desc}</div></div></div>`;
}

SCREENS.home = () => {
  const h = new Date().getHours();
  const greet = h < 12 ? 'Good morning,' : h < 17 ? 'Good afternoon,' : 'Good evening,';
  const styles = STYLES.map((s, i) => `<button class="tile-hover vy-slide" data-act="styleFilter" data-arg="${i + 1}" style="flex:0 0 84px;background:none;border:0;padding:0;color:var(--charcoal);display:flex;flex-direction:column;align-items:center;gap:8px;${delay(i, .1, .05)}">
      <span class="tile-img" style="position:relative;width:84px;height:104px;border-radius:42px;overflow:hidden;display:block">${img(s.photo, { pos: s.pos })}</span>
      <span style="font-size:12px;font-weight:500;white-space:nowrap">${esc(s.label)}</span></button>`).join('');
  const budgets = [['Under ₹5,000', 'Short getaways · per person', 'wallet', 0], ['Under ₹10,000', 'Weekend escapes · per person', 'route', 1], ['Under ₹15,000', 'Longer scenic trips · per person', 'mountain', 2], ['Custom Budget', 'Set your own amount', 'edit', 5]]
    .map(([t, s, icon, b], i) => `<button class="lift press" data-act="budgetPreset" data-arg="${b}" style="background:${i === 3 ? 'var(--soft)' : '#fff'};border:1px solid var(--border);border-radius:16px;padding:14px;color:var(--charcoal);display:flex;flex-direction:column;gap:10px;text-align:left">
      <span style="width:36px;height:36px;border-radius:12px;background:${i === 3 ? '#fff' : 'var(--soft)'};color:var(--forest);display:flex;align-items:center;justify-content:center">${ic(icon, 18)}</span>
      <span><span style="display:block;font-size:16px;font-weight:600">${t}</span><span class="muted" style="display:block;font-size:12px;margin-top:2px">${s}</span></span></button>`).join('');
  const weekend = ['neemrana', 'mussoorie', 'rishikesh', 'agra'].map((id) => `<a class="lift" href="#/dest/${id}" style="flex:0 0 236px;height:88px;border-radius:24px;background:#fff;border:1px solid var(--border);display:flex;align-items:center;gap:12px;padding:10px;text-decoration:none;color:var(--charcoal)">
      <span style="position:relative;width:68px;height:68px;border-radius:18px;overflow:hidden;flex:none;display:block">${destPhoto(id)}</span>
      <span style="flex:1;min-width:0"><span style="display:block;font-size:15px;font-weight:600">${DEST[id].name}</span><span class="muted" style="display:block;font-size:12px;margin-top:2px">${esc(DEST[id].state)}</span>
      <span style="display:inline-flex;align-items:center;gap:4px;margin-top:6px;font-size:11px;font-weight:600;color:var(--forest);background:var(--soft);padding:3px 8px;border-radius:10px">${ic('clock', 12)}${DEST[id].dur}</span></span></a>`).join('');
  const trending = ['kashmir', 'goa', 'udaipur', 'spiti'].map((id) => `<a class="lift" href="#/dest/${id}" style="position:relative;flex:0 0 286px;height:190px;border-radius:20px;overflow:hidden;text-decoration:none">${destPhoto(id)}
      <span style="position:absolute;top:12px;left:12px;background:rgba(247,245,240,.92);color:var(--forest);font-size:11px;font-weight:700;padding:6px 10px;border-radius:12px;display:flex;gap:5px;align-items:center">${ic('sun', 13)}${DEST[id].tag}</span>
      <span style="position:absolute;left:0;right:0;bottom:0;padding:36px 16px 14px;background:linear-gradient(180deg, rgba(20,32,28,0), rgba(20,32,28,.72));color:var(--ivory)">
      <span class="serif" style="display:block;font-size:24px">${DEST[id].name}</span><span style="display:block;font-size:12px;opacity:.9;margin-top:2px">${DEST[id].desc}</span></span></a>`).join('');
  const insp = [['5 Beautiful Places to Visit in India', 'Guide', 'udaipur'], ['Peaceful Destinations for a Relaxing Holiday', 'Slow travel', 'kerala'], ['Best Places for a Friends’ Getaway', 'Ideas', 'goa'], ['Hidden Gems Worth Exploring', 'Discover', 'spiti']]
    .map(([t, tag, id]) => `<a class="lift" href="#/dest/${id}" style="display:flex;gap:14px;align-items:center;background:#fff;border-radius:20px;padding:10px;border:1px solid var(--border);text-decoration:none;color:var(--charcoal)">
      <span style="position:relative;width:92px;height:92px;border-radius:14px;overflow:hidden;flex:none;display:block">${destPhoto(id)}</span>
      <span style="flex:1"><span style="display:block;font-size:11px;font-weight:600;color:var(--deep-sage)">${tag}</span><span class="serif" style="display:block;font-size:19px;line-height:1.2;margin-top:4px">${t}</span></span>
      <span class="muted" style="padding-right:6px">${ic('chevR', 18)}</span></a>`).join('');
  return { html: `<div class="scroll">
    <div style="position:relative;height:452px;border-radius:0 0 36px 36px;overflow:hidden">
      <div class="vy-ken" style="position:absolute;inset:0">${img('kashmir', { pos: '58% 50%', eager: true })}</div>
      <div aria-hidden="true" style="position:absolute;inset:0;background:linear-gradient(180deg, rgba(20,32,28,.5) 0%, rgba(20,32,28,0) 30%, rgba(20,32,28,0) 45%, rgba(20,32,28,.8) 100%)"></div>
      <div style="position:absolute;top:54px;left:20px;right:20px;display:flex;align-items:center;justify-content:space-between">
        <div style="display:flex;align-items:center;gap:10px">
          <a href="#/profile" aria-label="Open profile" class="serif" style="width:44px;height:44px;border-radius:22px;background:var(--sand);color:var(--forest);display:flex;align-items:center;justify-content:center;font-size:17px;text-decoration:none;box-shadow:0 0 0 2px rgba(247,245,240,.7)">AS</a>
          <div style="color:var(--ivory)"><div style="font-size:12px;opacity:.85">${greet}</div><div style="font-size:15px;font-weight:600">Aarav</div></div></div>
        <button class="icon-btn glass-dark press" data-act="toast" data-arg="You’re all caught up" aria-label="Notifications" style="position:relative">${ic('bell', 20)}<span style="position:absolute;top:10px;right:11px;width:8px;height:8px;border-radius:4px;background:var(--sand)"></span></button></div>
      <div style="position:absolute;left:20px;right:20px;bottom:54px;color:var(--ivory)">
        <a class="vy-in" href="#/dest/kashmir" style="display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 12px;border-radius:15px;background:rgba(247,245,240,.18);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);color:var(--ivory);font-size:12px;font-weight:600;text-decoration:none">${ic('pin', 13)}Trending · Dal Lake, Kashmir</a>
        <h1 class="serif vy-in" style="margin:14px 0 0;font-size:38px;line-height:1.05;font-weight:400;${delay(1)}">Where would you<br>love to go?</h1>
        <p class="vy-in" style="margin:8px 0 0;font-size:15px;color:rgba(247,245,240,.88);${delay(2)}">Your next adventure starts here.</p></div></div>
    <a class="vy-in" href="#/search" style="position:relative;margin:-28px 20px 0;height:56px;border-radius:18px;background:#fff;display:flex;align-items:center;gap:10px;padding:0 8px 0 18px;text-decoration:none;color:var(--grey);font-size:15px;box-shadow:0 16px 34px rgba(38,61,53,.16);${delay(2)}">${ic('search', 20)}<span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Search destinations, cities, places...</span>
      <span style="width:40px;height:40px;border-radius:13px;background:var(--soft);color:var(--forest);display:flex;align-items:center;justify-content:center">${ic('compass', 19)}</span></a>
    <a class="vy-in lift" href="#/plan/0" style="position:relative;margin:20px 20px 0;padding:18px;border-radius:24px;background:var(--forest);color:var(--ivory);text-decoration:none;display:block;overflow:hidden;${delay(3)}">
      <span class="vy-glow" aria-hidden="true" style="position:absolute;right:-60px;top:-60px;width:200px;height:200px;border-radius:50%;background:radial-gradient(circle, rgba(156,196,190,.35), rgba(0,0,0,0) 70%)"></span>
      <span style="position:relative;display:flex;align-items:center;gap:14px">${orb(58)}
        <span style="flex:1"><span style="display:block;font-size:12px;font-weight:600;color:var(--sand)">AI Trip Planner</span><span class="serif" style="display:block;font-size:22px;line-height:1.15;margin-top:3px">Your next trip, planned by AI.</span></span></span>
      <span style="position:relative;display:block;margin-top:10px;font-size:13px;line-height:1.5;color:var(--mist)">Tell us what you love, and we'll create a trip that fits your time, interests and budget.</span>
      <span style="position:relative;margin-top:14px;height:48px;border-radius:16px;background:var(--ivory);color:var(--forest);display:flex;align-items:center;justify-content:center;gap:10px;font-size:15px;font-weight:600">Plan My Trip<span class="vy-nudge" style="display:flex">${ic('arrowR', 18)}</span></span></a>
    <div style="margin-top:32px">${sectionHead('Explore by Travel Style', 'Find a journey that matches your mood.')}<div class="hscroll" data-keep="styles" style="gap:12px">${styles}</div></div>
    <div style="margin-top:28px">${sectionHead('Popular Destinations', 'Places travellers love to explore.', ['See all', '#/search'])}<div class="hscroll" data-keep="popular">${['manali', 'jaipur', 'rishikesh', 'munnar'].map(destCard).join('')}</div></div>
    <div style="margin-top:28px">${sectionHead('Travel That Fits Your Budget', 'Discover trips based on what you want to spend.')}
      <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;padding:16px 20px 0">${budgets}</div>
      <p class="muted" style="margin:12px 20px 0;display:flex;gap:8px;font-size:12px;line-height:1.5"><span style="flex:none;margin-top:1px">${ic('info', 15)}</span>Estimated prices per person. Actual costs vary by destination, season and travel choices.</p></div>
    <div style="margin-top:28px">${sectionHead('Weekend Getaways', 'Short escapes for your next free weekend.')}<div class="hscroll" data-keep="weekend" style="gap:12px">${weekend}</div></div>
    <div style="margin-top:28px">${sectionHead('Trending This Season', 'Explore places worth visiting right now.')}<div class="hscroll" data-keep="trending">${trending}</div></div>
    <div style="margin-top:28px">${sectionHead('A Little Travel Inspiration')}<div style="display:flex;flex-direction:column;gap:12px;padding:16px 20px 0">${insp}</div></div>
    <div class="spacer-nav"></div></div>${nav('home')}` };
};

/* ---------------- Search ---------------- */
const SEARCH_TAGS = { manali: [1, 3, 5], jaipur: [4], goa: [2], rishikesh: [3, 5, 6], munnar: [3, 1], kashmir: [1, 3], udaipur: [4], kerala: [2, 3], spiti: [1, 5], mussoorie: [1, 3], neemrana: [4, 5], agra: [4], varanasi: [4, 6], corbett: [3, 5] };
const SEARCH_F = ['All', 'Mountains', 'Beaches', 'Nature', 'Heritage', 'Adventure', 'Spiritual'];
function searchResults() {
  const q = (S.searchQ || '').toLowerCase().trim(); const f = S.searchF;
  return ORDER.filter((id) => (f === 0 || (SEARCH_TAGS[id] || []).includes(f)) && (!q || (DEST[id].name + ' ' + DEST[id].state).toLowerCase().includes(q)));
}
function searchListHTML() {
  const res = searchResults();
  const list = res.map((id) => `<a class="lift" href="#/dest/${id}" style="display:flex;gap:14px;align-items:center;padding:10px;background:#fff;border:1px solid var(--border);border-radius:20px;text-decoration:none;color:var(--charcoal)">
      <span style="position:relative;width:76px;height:76px;border-radius:16px;overflow:hidden;flex:none;display:block">${destPhoto(id)}</span>
      <span style="flex:1"><span style="display:block;font-size:16px;font-weight:600">${DEST[id].name}</span><span class="muted" style="display:flex;align-items:center;gap:4px;font-size:12px;margin-top:2px">${ic('pin', 12)}${esc(DEST[id].state)}</span>
      <span style="display:block;font-size:12px;margin-top:6px">${DEST[id].desc}</span></span><span class="muted">${ic('chevR', 18)}</span></a>`).join('');
  const empty = `<div style="text-align:center;padding:40px 20px"><div class="serif" style="font-size:22px">No places found</div><p class="muted" style="margin:6px 0 16px;font-size:13px">Try Manali, Jaipur, Goa or Kerala.</p>
    <button class="btn btn-secondary" style="margin:0 auto;height:44px" data-act="clearSearch">Clear search</button></div>`;
  return `<div class="muted" style="font-size:13px;margin-bottom:12px" aria-live="polite">${res.length} ${res.length === 1 ? 'destination' : 'destinations'}${S.searchF ? ' · ' + SEARCH_F[S.searchF] : ''}</div>
    <div style="display:flex;flex-direction:column;gap:12px">${res.length ? list : empty}</div>`;
}
SCREENS.search = () => ({ html: `
  <div style="padding:56px 20px 0;display:flex;gap:10px;align-items:center">
    <a class="icon-btn press" href="#/home" aria-label="Back">${ic('arrowL', 20)}</a>
    <label style="flex:1;height:48px;border-radius:14px;background:#fff;border:1.5px solid var(--sage);display:flex;align-items:center;gap:10px;padding:0 14px;color:var(--grey)">${ic('search', 18)}
      <input type="search" data-input="searchQ" aria-label="Search destinations" placeholder="Search destinations, cities, places..." value="${esc(S.searchQ)}" style="flex:1;border:0;background:transparent;font-size:15px;color:var(--charcoal);min-width:0"></label></div>
  <div class="hscroll" data-keep="filters" style="gap:8px;padding:16px 20px 2px">${SEARCH_F.map((f, i) => `<button class="chip press ${S.searchF === i ? 'on' : ''}" data-act="searchF" data-arg="${i}">${S.searchF === i ? ic('check', 15, 2.4) : ''}${f}</button>`).join('')}</div>
  <div class="scroll" style="top:178px;padding:14px 20px 0"><div id="search-list">${searchListHTML()}</div><div class="spacer-nav"></div></div>
  ${nav('home')}` });

/* ---------------- Destination details ---------------- */
SCREENS.dest = (p) => {
  const id = DEST[p] ? p : 'jaipur'; const d = DEST[id]; const on = S.saved.includes(id);
  const pp = r100(d.cost * d.days);
  const ML = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
  return { html: `<div class="scroll">
    <div style="position:absolute;left:0;right:0;top:0;height:470px;overflow:hidden">
      <div class="vy-zoom" style="position:absolute;inset:0">${destPhoto(id, { alt: d.name, eager: true })}</div>
      <div aria-hidden="true" style="position:absolute;inset:0;background:linear-gradient(180deg, rgba(20,32,28,.35) 0%, rgba(20,32,28,0) 28%, rgba(20,32,28,0) 45%, rgba(20,32,28,.7) 100%)"></div>
      <div style="position:absolute;top:56px;left:20px;right:20px;display:flex;justify-content:space-between">
        <a class="icon-btn glass press" href="javascript:history.back()" aria-label="Back">${ic('arrowL', 20)}</a>
        <button class="icon-btn glass press" data-act="fav" data-arg="${id}" aria-pressed="${on}" aria-label="Save ${d.name}" style="color:var(--forest)">${heart(on, 20)}</button></div>
      <div style="position:absolute;left:0;right:0;bottom:54px;text-align:center;color:var(--ivory);padding:0 20px">
        <div class="vy-in" style="font-size:12px;letter-spacing:.22em;opacity:.9">${esc(d.state.toUpperCase())}</div>
        <h1 class="serif vy-in" style="margin:4px 0 0;font-size:64px;line-height:1;font-weight:400;${delay(1)}">${d.name}</h1></div></div>
    <div style="position:relative;margin-top:440px;background:var(--ivory);border-radius:30px 30px 0 0;padding:24px 0 0">
      <p class="serif" style="margin:0 20px;font-size:21px;line-height:1.35">${d.desc}</p>
      <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;padding:18px 20px 0">
        ${[['sun', 'Best time', d.bestShort], ['clock', 'Ideal stay', d.dur], ['wallet', 'From', inr(r100(pp * .75)) + ' pp']].map(([i, l, v], k) => `<span class="card vy-in" style="padding:12px;border-radius:16px;${delay(k, .1)}"><span style="display:block;color:var(--forest)">${ic(i, 18)}</span><span class="muted" style="display:block;font-size:11px;margin-top:8px">${l}</span><span style="display:block;font-size:14px;font-weight:600;margin-top:2px">${v}</span></span>`).join('')}</div>
      <div style="margin-top:26px">${sectionHead('About the Destination')}<p style="margin:10px 20px 0;font-size:14px;line-height:1.6">${d.about}</p></div>
      <div style="margin-top:26px">${sectionHead('Top Attractions')}<div class="hscroll" data-keep="attr" style="gap:12px;padding:14px 20px 4px">
        ${d.attr.map((a, i) => `<div class="card" style="flex:0 0 200px;padding:14px;border-radius:18px"><span class="serif" style="font-size:26px;color:var(--sand)">${pad2(i + 1)}</span><div style="font-size:15px;font-weight:600;margin-top:4px">${a[0]}</div><div class="muted" style="font-size:12px;line-height:1.45;margin-top:4px">${a[1]}</div></div>`).join('')}</div></div>
      <div style="margin:26px 20px 0;padding:16px;border-radius:18px;background:var(--soft)">
        <div style="display:flex;gap:8px;align-items:center;font-size:15px;font-weight:600">${ic('sun', 18)}Best Time to Visit</div>
        <p style="margin:8px 0 0;font-size:13px;line-height:1.55">${d.best}</p>
        <div style="display:flex;gap:3px;margin-top:12px">${ML.map((m, i) => `<span style="flex:1;text-align:center"><span style="display:block;height:6px;border-radius:3px;background:${d.bm.includes(i) ? 'var(--forest)' : 'var(--mist)'}"></span><span class="muted" style="display:block;font-size:9px;margin-top:4px">${m}</span></span>`).join('')}</div></div>
      <div class="card" style="margin:14px 20px 0;padding:16px;border-radius:18px">
        <div style="font-size:15px;font-weight:600">Estimated Budget</div>
        <div style="font-size:26px;font-weight:700;margin-top:6px">${inr(r100(pp * .75))} – ${inr(r100(pp * 1.5))}</div><div class="muted small">per person · ${d.days} days</div>
        <div style="display:flex;flex-direction:column;gap:6px;margin-top:10px">${['Comfortable hotel, twin sharing', 'Local transport and sightseeing', 'Excludes travel to and from ' + d.name].map((x) => `<span class="muted" style="display:flex;gap:8px;font-size:12px">${ic('check', 14)}${x}</span>`).join('')}</div>
        <p class="muted" style="margin:10px 0 0;font-size:11px">Illustrative estimate. Actual costs vary by season and choices.</p></div>
      <div style="margin-top:26px">${sectionHead('Experiences')}<div style="display:flex;flex-wrap:wrap;gap:8px;padding:12px 20px 0">${d.exp.map((x) => `<span class="chip">${x}</span>`).join('')}</div></div>
      <div class="card" style="margin:26px 20px 0;display:flex;align-items:center;gap:12px;padding:14px 16px;border-radius:18px"><span style="color:var(--forest)">${ic('calendar', 20)}</span><span style="flex:1"><span class="muted" style="display:block;font-size:12px">Recommended Duration</span><span style="display:block;font-size:15px;font-weight:600">${d.dur}</span></span></div>
      <div class="spacer-bar"></div></div></div>
    <div class="bar" style="left:16px;right:16px;bottom:20px;display:flex;gap:10px;padding:10px;border-radius:24px;background:rgba(255,255,255,.96);box-shadow:0 14px 34px rgba(38,61,53,.18)">
      <button class="btn btn-primary" style="flex:1" data-act="planDest" data-arg="${id}">Plan a Trip to ${d.name}${ic('sparkle', 18)}</button></div>` };
};