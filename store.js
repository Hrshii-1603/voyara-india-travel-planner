/* VOYARA — app state (saved in localStorage) and trip calculations */

const ORDER = ['manali', 'jaipur', 'goa', 'rishikesh', 'munnar', 'kashmir', 'udaipur', 'kerala', 'spiti', 'agra', 'mussoorie', 'varanasi', 'neemrana', 'corbett'];
const WHEEL = ['mussoorie', 'rishikesh', 'goa', 'manali', 'jaipur', 'kashmir', 'kerala', 'udaipur', 'munnar', 'spiti', 'agra', 'neemrana'];
const STYLES = [
  { key: 'mountains', label: 'Mountains', photo: 'manali' },
  { key: 'beaches', label: 'Beaches', photo: 'goa', pos: '70% 60%' },
  { key: 'nature', label: 'Nature', photo: 'munnar' },
  { key: 'heritage', label: 'Heritage', photo: 'jaipur' },
  { key: 'adventure', label: 'Adventure', photo: 'adventure' },
  { key: 'food', label: 'Food & Cafes', photo: 'food' },
  { key: 'wildlife', label: 'Wildlife', photo: 'wildlife' },
  { key: 'spiritual', label: 'Spiritual', photo: 'spiritual' },
];
const DURS = [{ big: '1–2', small: 'days', n: 2, label: '1–2 Days' }, { big: '3–4', small: 'days', n: 4, label: '3–4 Days' }, { big: '5–7', small: 'days', n: 6, label: '5–7 Days' }, { big: '8–10', small: 'days', n: 9, label: '8–10 Days' }, { big: 'Custom', small: 'pick days', n: 0, label: 'Custom' }];
const WHO = [
  { label: 'Solo', sub: 'Just me', icon: 'user' },
  { label: 'Couple', sub: 'Two of us', icon: 'couple' },
  { label: 'Friends', sub: 'Group of friends', icon: 'users' },
  { label: 'Family', sub: 'With family', icon: 'family' },
];
const BUDGETS = [
  { label: 'Under ₹5,000', hint: 'Hostels & local food', hi: 5000 },
  { label: '₹5,000–₹10,000', hint: 'Budget hotels', hi: 10000 },
  { label: '₹10,000–₹20,000', hint: 'Comfortable stays', hi: 20000 },
  { label: '₹20,000–₹40,000', hint: 'Premium stays', hi: 40000 },
  { label: '₹40,000+', hint: 'Luxury escapes', hi: 0 },
  { label: 'Custom Budget', hint: 'Your own amount', hi: -1 },
];
const INTERESTS = [
  { label: 'Nature & Landscapes', photo: 'munnar' }, { label: 'Adventure & Activities', photo: 'adventure' }, { label: 'Beaches', photo: 'goa' },
  { label: 'Mountains', photo: 'manali' }, { label: 'Historical Places', photo: 'agra' }, { label: 'Culture & Heritage', photo: 'jaipur' },
  { label: 'Food & Cafes', photo: 'food' }, { label: 'Shopping', photo: 'mussoorie' }, { label: 'Spiritual Places', photo: 'spiritual' }, { label: 'Relaxation', photo: 'kerala' },
];
const STAYS = [['Budget Hotels', 0.8], ['Comfortable Hotels', 1], ['Luxury Hotels', 1.9], ['Homestays', 0.9], ['Resorts', 1.5], ['No Preference', 1]];
const TIPS = {
  mountains: ['Cold days and freezing nights in winter; snow is possible.', 'Thermals, a down jacket, gloves and waterproof shoes.', 'Local taxis and shared cabs. Roads can close after snowfall.', 'Keep one buffer day for weather delays.'],
  palace: ['Warm afternoons and cool evenings in winter; very hot in summer.', 'Breathable cottons, a light shawl and walking shoes.', 'Auto-rickshaws and app cabs are easy to find.', 'Visit forts early in the morning to avoid crowds.'],
  beach: ['Warm, sunny and dry from November to February.', 'Sunscreen, light clothes, sandals and a hat.', 'Rent a scooter or use local taxis between beaches.', 'Carry a valid licence and ID for scooter rentals.'],
  hills: ['Cool and misty, with showers in the monsoon.', 'Layers, a light rain jacket and good walking shoes.', 'Hire a local cab for viewpoints; hill roads take longer.', 'Start early to catch clear views before the mist.'],
  river: ['Pleasant days, cooler mornings and evenings.', 'Quick-dry clothes, sandals and a light jacket.', 'Shared autos and walking cover most areas.', 'Book rafting with certified operators only.'],
  lake: ['Cool in spring and autumn; snowfall in winter.', 'Warm layers, a jacket and sturdy shoes.', 'Pre-booked cabs between towns work best.', 'Carry some cash; card payments can be limited.'],
  backwater: ['Warm and humid; most comfortable September to March.', 'Light cottons, mosquito repellent and sunscreen.', 'Ferries, autos and pre-booked cabs.', 'Book houseboats ahead in peak season.'],
  forest: ['Cool mornings and warm afternoons in safari season.', 'Earth-toned clothes, a cap and binoculars.', 'Safari jeeps run on official permits.', 'Stay quiet on safaris and follow your guide.'],
  temple: ['Comfortable winters with foggy mornings.', 'Modest clothing that covers shoulders and knees.', 'Walk or take cycle-rickshaws in the old city.', 'Ask before photographing rituals.'],
};
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const MS = MONTHS.map((m) => m.slice(0, 3));
const WKD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/* ---------- helpers ---------- */
const pad2 = (n) => (n < 10 ? '0' : '') + n;
const r100 = (n) => Math.round(n / 100) * 100;
const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
const toISO = (d) => d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
const fromISO = (s) => new Date(s + 'T00:00:00');
const addDays = (iso, k) => { const d = fromISO(iso); d.setDate(d.getDate() + k); return toISO(d); };
const fmtDay = (iso) => { const d = fromISO(iso); return WKD[d.getDay()] + ', ' + d.getDate() + ' ' + MS[d.getMonth()]; };
const today = () => toISO(new Date());
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function defaultDates() {
  const s = addDays(today(), 14);
  return { start: s, end: addDays(s, 3) };
}

/* ---------- persistent state ---------- */
const KEY = 'voyara_state_v1';
const DEFAULT_STATE = () => {
  const dd = defaultDates();
  return {
    onboarded: false,
    view: 'jaipur',
    // planner
    step: 0, mode: 0, dest: 'manali', durIdx: 1, customDays: 5, start: dd.start, end: dd.end, flexible: false, calMonth: null,
    who: 1, adults: 2, children: 1, basis: 0, budget: 2, amount: '', interests: [0, 3, 5, 6], stay: 1,
    // trip & saved
    edits: {}, dayIdx: 0, costMode: 1, tripSaved: false, saved: ['jaipur', 'munnar', 'goa', 'kashmir'], savedTab: 'dest',
    notify: [true, true, false], reminder: true, searchQ: '', searchF: 0,
  };
};
let S = load();
function load() {
  try { const v = JSON.parse(localStorage.getItem(KEY) || 'null'); if (v) return Object.assign(DEFAULT_STATE(), v); } catch (e) { /* storage blocked */ }
  return DEFAULT_STATE();
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } }
function set(patch, opts) { Object.assign(S, patch); save(); if (!opts || opts.render !== false) render(); }

/* ---------- trip model ---------- */
function tripDestId() {
  if (S.mode === 0) return DEST[S.dest] ? S.dest : 'manali';
  const i = S.interests;
  if (i.includes(2)) return 'goa';
  if (i.includes(8)) return 'rishikesh';
  if (i.includes(4) || i.includes(5)) return 'jaipur';
  return 'manali';
}
function tripDays() {
  if (S.durIdx === 4) return S.customDays;
  if (!S.flexible && S.start && S.end) return Math.max(1, Math.min(14, Math.round((fromISO(S.end) - fromISO(S.start)) / 86400000) + 1));
  return DURS[S.durIdx].n;
}
function travellers() { return S.who === 0 ? 1 : S.who === 1 ? 2 : S.who === 2 ? S.adults : S.adults + S.children; }

function buildDays(d, n) {
  const a = d.attr;
  const A = (t, x) => ({ time: t, place: x[0], desc: x[1], dur: x[2], cost: x[3] });
  const days = [{ title: 'Arrival & Local Exploration', items: [
    { time: '09:00 AM', place: 'Arrival in ' + d.name, desc: 'Reach the destination and begin your trip.', dur: '1 hr', cost: '' },
    { time: '11:00 AM', place: 'Hotel check-in', desc: 'Check in and settle down.', dur: '1 hr', cost: '' },
    { time: '01:00 PM', place: 'Lunch', desc: 'Explore nearby local restaurants.', dur: '1 hr', cost: 'Pay as you go' },
    A('03:00 PM', a[0]), A('05:00 PM', a[1])] }];
  if (n <= 1) return days;
  const tt = d.titles || ['Top Sights & Views', 'Local Experiences'];
  const mids = [
    { title: tt[0], items: [{ time: '08:30 AM', place: 'Breakfast', desc: 'Start slow with a hearty local breakfast.', dur: '45 min', cost: '' }, A('10:00 AM', a[2]), { time: '02:00 PM', place: 'Lunch with a view', desc: 'Pick a cafe close to your next stop.', dur: '1 hr', cost: 'Pay as you go' }, A('04:00 PM', a[4]), { time: '07:00 PM', place: 'Return to the hotel', desc: 'Rest up and enjoy a quiet dinner.', dur: '', cost: '' }] },
    { title: tt[1], items: [A('10:00 AM', a[3]), { time: '01:00 PM', place: 'Local food trail', desc: 'Try regional dishes at well-loved local spots.', dur: '1.5 hrs', cost: 'Pay as you go' }, { time: '03:30 PM', place: 'Shopping & local markets', desc: 'Pick up crafts and souvenirs.', dur: '2 hrs', cost: 'Pay as you go' }, { time: '07:00 PM', place: 'Relax in the evening', desc: 'A slow evening at your stay.', dur: '', cost: '' }] },
    { title: 'At Your Own Pace', items: [{ time: '10:00 AM', place: 'Free morning', desc: 'Sleep in or revisit a favourite spot.', dur: '2 hrs', cost: '' }, { time: '01:00 PM', place: 'Cafe lunch', desc: 'Try somewhere new for lunch.', dur: '1 hr', cost: 'Pay as you go' }, { time: '05:00 PM', place: 'Sunset walk', desc: 'Find a quiet viewpoint for golden hour.', dur: '1.5 hrs', cost: 'Free' }] },
  ];
  if (n === 2) {
    days.push({ title: 'Sights & Departure', items: [A('09:00 AM', a[2]), { time: '12:30 PM', place: 'Lunch', desc: 'A final local meal.', dur: '1 hr', cost: 'Pay as you go' }, { time: '02:00 PM', place: 'Check-out & departure', desc: 'Head home with time to spare.', dur: '', cost: '' }] });
    return days;
  }
  for (let i = 1; i < n - 1; i++) days.push(JSON.parse(JSON.stringify(mids[Math.min(i - 1, 2)])));
  days.push({ title: 'Departure', items: [{ time: '08:30 AM', place: 'Breakfast', desc: 'One last slow breakfast.', dur: '45 min', cost: '' }, { time: '10:00 AM', place: 'Check-out', desc: 'Pack up and check out of your stay.', dur: '30 min', cost: '' }, { time: '11:00 AM', place: 'Departure', desc: 'Head home with new memories.', dur: '', cost: '' }] });
  return days;
}

/** Budget limit chosen in the planner (per person or total), 0 = no upper limit */
function budgetLimit() {
  const b = BUDGETS[S.budget];
  if (b.hi === -1) return parseInt(S.amount || '0', 10) || 0;
  return b.hi;
}

/** Everything the trip screens need, computed from the planner choices.
 *  If the estimate goes over the user's budget, the plan adapts:
 *  cheaper stays first, then a shorter trip (never below 2 days). */
function TRIP() {
  const id = tripDestId(); const d = DEST[id]; const t = travellers();
  const n0 = tripDays(); let n = n0;
  let mult = STAYS[S.stay][1]; let stayL = STAYS[S.stay][0];
  const limit = budgetLimit();
  const costOf = (m, days) => { const pp = r100(d.cost * m * days); return S.basis === 0 ? pp : pp * t; };
  const changes = [];
  if (limit && costOf(mult, n) > limit) {
    const tiers = [[0.8, 'Budget hotels'], [0.62, 'Homestays & guesthouses'], [0.45, 'Hostels & dorms']].filter((x) => x[0] < mult);
    let fitted = false;
    for (const [m, l] of tiers) { if (costOf(m, n) <= limit) { mult = m; stayL = l; fitted = true; break; } }
    if (!fitted) {
      if (tiers.length) { mult = tiers[tiers.length - 1][0]; stayL = tiers[tiers.length - 1][1]; }
      while (n > 2 && costOf(mult, n) > limit) n--;
    }
    if (stayL !== STAYS[S.stay][0]) changes.push('Stay: ' + stayL + ' instead of ' + STAYS[S.stay][0]);
    if (n < n0) changes.push('Trip shortened from ' + n0 + ' to ' + n + ' days');
    changes.push('Buses, shared cabs and free sights wherever possible');
  }
  const pp = r100(d.cost * mult * n); const total = pp * t;
  const cmp = S.basis === 0 ? pp : total; const fit = !limit || cmp <= limit;
  const dated = !S.flexible && !!S.start;
  const start = S.start;
  const dayDate = (i) => (dated ? fmtDay(addDays(start, i)) : 'Flexible date');
  let dateRange = 'Flexible dates';
  if (dated) {
    const s = fromISO(start); const e = fromISO(addDays(start, n - 1));
    dateRange = s.getDate() + (s.getMonth() !== e.getMonth() ? ' ' + MS[s.getMonth()] : '') + ' – ' + e.getDate() + ' ' + MS[e.getMonth()];
  }
  const base = buildDays(d, n);
  const days = base.map((day, i) => (S.edits[id + ':' + n + ':' + i] ? Object.assign({}, day, { items: S.edits[id + ':' + n + ':' + i] }) : day));
  const amt = parseInt(S.amount || '0', 10);
  return {
    id, d, n, n0, t, pp, total, fit, over: cmp - limit, limit, changes, dayDate, dateRange, days, surprise: S.mode === 1,
    limitL: limit ? inr(limit) + (S.basis === 0 ? ' per person' : ' for the whole trip') : '',
    title: 'Your Perfect ' + d.name + ' Escape',
    durLabel: n + (n === 1 ? ' Day' : ' Days') + ' / ' + (n - 1) + (n - 1 === 1 ? ' Night' : ' Nights'),
    travLabel: t + (t === 1 ? ' traveller' : ' travellers'),
    whoL: WHO[S.who].label,
    styleL: S.interests.slice(0, 2).map((i) => INTERESTS[i].label).join(', ') || 'Open to anything',
    stayL,
    budgetL: (S.budget === 5 ? (amt ? inr(amt) : 'Custom amount') : BUDGETS[S.budget].label) + (S.basis === 0 ? ' per person' : ' total trip'),
    durChoice: S.durIdx === 4 ? S.customDays + ' days' : DURS[S.durIdx].label,
    intsL: S.interests.map((i) => INTERESTS[i].label).join(', ') || 'None selected',
    editKey: (i) => id + ':' + n + ':' + i,
  };
}