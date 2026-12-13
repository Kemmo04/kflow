const V2_KEY = 'kflow_data_v2';
const V1_KEY = 'kflow_data_v1';
const RING_CIRC = 2 * Math.PI * 46;

const TAB_TITLES = {
  today: 'Özet',
  fitness: 'Spor',
  growth: 'Gelişim',
  budget: 'Bütçe',
  ai: 'KFlow AI'
};

const ICONS = {
  repeat: '<svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>',
  clock: '<svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  star: '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  starFill: '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  trash: '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>',
  x: '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>'
};

const WEEKDAY_NAMES = ['Pz', 'Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct'];
const WEEKDAY_ORDER = [1, 2, 3, 4, 5, 6, 0];

const EXPENSE_CATS = [
  'Fatura (Elektrik/Su/İnt)',
  'Market & Gıda',
  'Giyim & Ayakkabı',
  'Yeme & İçme',
  'Ulaşım',
  'Kira & Ev',
  'Kişisel & Bakım',
  'Eğlence',
  'Birikim Aktarımı',
  'Diğer'
];

const INCOME_CATS = [
  'Maaş / Harçlık',
  'Ek Gelir',
  'Satış / Proje',
  'Birikimden Çekim',
  'Diğer'
];

const CAT_COLORS = {
  'Fatura (Elektrik/Su/İnt)': '#38bdf8',
  'Market & Gıda': '#30d158',
  'Giyim & Ayakkabı': '#ff6b4a',
  'Yeme & İçme': '#ff9f0a',
  'Ulaşım': '#06b6d4',
  'Kira & Ev': '#818cf8',
  'Kişisel & Bakım': '#ec4899',
  'Eğlence': '#a855f7',
  'Birikim Aktarımı': '#eab308',
  'Diğer': '#8e8e93'
};

const WORKOUT_PRESETS = {
  upperlower4: {
    1: { title: 'Üst Vücut A', exercises: ['Şınav / Bench Press 4x12', 'Barfiks / Lat Pulldown 4x10', 'Omuz Press 3x12', 'Row 3x12', 'Biceps + Triceps 3x12'] },
    2: { title: 'Alt Vücut A', exercises: ['Squat 4x10', 'Romanian Deadlift 3x12', 'Lunge 3x12', 'Calf Raise 4x15', 'Plank 3x60 sn'] },
    3: { title: 'Dinlenme / Yürüyüş', exercises: ['30 dk tempolu yürüyüş', '10 dk esneme'] },
    4: { title: 'Üst Vücut B', exercises: ['Incline Şınav / Press 4x12', 'Dumbbell Row 4x12', 'Lateral Raise 4x15', 'Face Pull 3x15', 'Kol Süper Set 3x12'] },
    5: { title: 'Alt Vücut B', exercises: ['Bulgarian Split Squat 3x10', 'Hip Thrust 4x12', 'Leg Curl / Hamstring 3x12', 'Calf Raise 3x15', 'Karın Çemberi 3x15'] },
    6: { title: 'Aktif Dinlenme', exercises: ['8.000+ adım yürüyüş'] },
    0: { title: 'Dinlenme', exercises: [] }
  },
  fullbody3: {
    1: { title: 'Full Body A', exercises: ['Squat 4x10', 'Şınav / Bench Press 4x12', 'Barfiks / Row 4x10', 'Omuz Press 3x12', 'Plank 3x60 sn'] },
    2: { title: 'Dinlenme', exercises: ['30 dk yürüyüş'] },
    3: { title: 'Full Body B', exercises: ['Romanian Deadlift 4x10', 'Incline Press 3x12', 'Lat Pulldown / Barfiks 4x10', 'Lateral Raise 3x15', 'Biceps + Triceps 3x12'] },
    4: { title: 'Dinlenme', exercises: ['30 dk yürüyüş'] },
    5: { title: 'Full Body C', exercises: ['Lunge 3x12', 'Dips / Şınav 3x12', 'Row 4x12', 'Calf Raise 3x15', 'Karın 3x15'] },
    6: { title: 'Aktif Dinlenme', exercises: [] },
    0: { title: 'Dinlenme', exercises: [] }
  },
  ppl5: {
    1: { title: 'İtiş (Göğüs / Omuz / Arka Kol)', exercises: ['Bench Press / Şınav 4x10', 'Incline Press 3x12', 'Omuz Press 3x12', 'Lateral Raise 4x15', 'Triceps Pushdown / Dips 3x12'] },
    2: { title: 'Çekiş (Sırt / Ön Kol)', exercises: ['Barfiks / Pulldown 4x10', 'Barbell / Dumbbell Row 4x10', 'Face Pull 3x15', 'Hammer Curl 3x12', 'Biceps Curl 3x12'] },
    3: { title: 'Bacak & Karın', exercises: ['Squat 4x10', 'Romanian Deadlift 3x12', 'Lunge 3x12', 'Calf Raise 4x15', 'Plank 3x60 sn'] },
    4: { title: 'Dinlenme', exercises: ['30 dk yürüyüş'] },
    5: { title: 'Üst Vücut', exercises: ['Incline Press 4x12', 'Row 4x12', 'Lateral Raise 3x15', 'Kol Süper Set 3x12'] },
    6: { title: 'Alt Vücut', exercises: ['Split Squat 3x10', 'Hip Thrust 4x12', 'Hamstring Curl 3x12', 'Karın 3x15'] },
    0: { title: 'Dinlenme', exercises: [] }
  }
};

function makeEmptyWorkoutPlan() {
  const plan = {};
  for (const d of ['0', '1', '2', '3', '4', '5', '6']) plan[d] = { title: '', exercises: [] };
  return plan;
}

function buildPlanFromPreset(presetKey) {
  const src = WORKOUT_PRESETS[presetKey] || WORKOUT_PRESETS.upperlower4;
  const plan = {};
  let seed = Date.now();
  for (const d of ['0', '1', '2', '3', '4', '5', '6']) {
    const item = src[Number(d)] || { title: '', exercises: [] };
    plan[d] = {
      title: item.title,
      exercises: item.exercises.map(text => ({ id: ++seed, text }))
    };
  }
  return plan;
}

function esc(str) {
  return String(str).replace(/[&<>"']/g, s => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[s]));
}

function round2(n) {
  return Math.round((Number(n) || 0) * 100) / 100;
}

function fmtNum(n) {
  return round2(n).toLocaleString('tr-TR', { maximumFractionDigits: 2 });
}

function fmtMinutes(mins) {
  const m = Math.max(0, Math.round(Number(mins) || 0));
  if (m < 60) return `${m} dk`;
  const h = Math.floor(m / 60);
  const rem = m % 60;
  return rem ? `${h} sa ${rem} dk` : `${h} sa`;
}

function getDateKey(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function parseDateKey(key) {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function diffDateKeys(startKey, targetKey) {
  const [y1, m1, d1] = startKey.split('-').map(Number);
  const [y2, m2, d2] = targetKey.split('-').map(Number);
  return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86400000);
}

// --- SES EFEKTLERİ ---
let audioCtx = null;
let noiseBuffer = null;

function ensureAudio() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) audioCtx = new Ctx();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  if (!noiseBuffer) {
    const len = Math.floor(audioCtx.sampleRate * 0.022);
    noiseBuffer = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    const ch = noiseBuffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.35));
    }
  }
  return audioCtx;
}

function playSound(kind) {
  if (data && data.settings && data.settings.sound === false) return;
  try {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;

    const tone = (freq, start, dur, vol = 0.075, type = 'sine') => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(vol, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + dur + 0.02);
    };

    if (kind === 'coin') {
      tone(987.77, now, 0.1, 0.07, 'triangle');
      tone(1318.51, now + 0.075, 0.17, 0.075, 'triangle');
    } else if (kind === 'pop') {
      tone(660, now, 0.075, 0.045, 'sine');
    } else if (kind === 'cashIn' || kind === 'cashOut') {
      const count = 17;
      let t = now;
      for (let i = 0; i < count; i++) {
        const progress = i / (count - 1);
        const gap = 0.032 + Math.pow(progress, 2.2) * 0.052;

        const src = ctx.createBufferSource();
        src.buffer = noiseBuffer;
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(kind === 'cashIn' ? 2100 + i * 30 : 1750 - i * 25, t);
        filter.Q.setValueAtTime(2.6, t);
        const ng = ctx.createGain();
        ng.gain.setValueAtTime(0.065 * (1 - progress * 0.25), t);
        ng.gain.exponentialRampToValueAtTime(0.001, t + 0.02);
        src.connect(filter);
        filter.connect(ng);
        ng.connect(ctx.destination);
        src.start(t);

        const osc = ctx.createOscillator();
        const og = ctx.createGain();
        osc.type = 'triangle';
        const baseFreq = kind === 'cashIn' ? 880 + i * 16 : 640 - i * 12;
        osc.frequency.setValueAtTime(baseFreq, t);
        osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.45, t + 0.014);
        og.gain.setValueAtTime(0.032, t);
        og.gain.exponentialRampToValueAtTime(0.0005, t + 0.016);
        osc.connect(og);
        og.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.02);

        t += gap;
      }

      if (kind === 'cashIn') {
        tone(1174.66, t + 0.02, 0.13, 0.065, 'triangle');
        tone(1567.98, t + 0.09, 0.2, 0.06, 'sine');
      } else {
        tone(420, t + 0.02, 0.12, 0.055, 'triangle');
      }
    }
  } catch {}
}

// --- YUMUŞAK SAYI ANİMASYONU ---
const animState = new WeakMap();
function animateNumber(el, target, formatFn, opts = {}) {
  if (!el) return;
  const { fromZero = false, duration = 700 } = opts;
  const end = round2(target);
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const prev = animState.get(el);

  if (prev && prev.raf) cancelAnimationFrame(prev.raf);

  if (reduceMotion || (!fromZero && prev === undefined)) {
    el.textContent = formatFn(end);
    animState.set(el, { val: end, raf: null });
    return;
  }

  const start = fromZero ? 0 : (prev ? prev.val : end);
  if (start === end) {
    el.textContent = formatFn(end);
    return;
  }

  const t0 = performance.now();
  const isWhole = Number.isInteger(end);

  const step = (now) => {
    const p = Math.min(1, (now - t0) / duration);
    const eased = 1 - Math.pow(1 - p, 3.6);
    const raw = start + (end - start) * eased;
    const displayVal = p < 1 ? (isWhole ? Math.round(raw) : round2(raw)) : end;
    el.textContent = formatFn(displayVal);
    if (p < 1) {
      const raf = requestAnimationFrame(step);
      animState.set(el, { val: raw, raf });
    } else {
      animState.set(el, { val: end, raf: null });
    }
  };
  const raf = requestAnimationFrame(step);
  animState.set(el, { val: start, raf });
}

const defaultData = {
  settings: { theme: 'dark', waterGoal: 10, calGoal: 2200, protGoal: 130, currency: '€', sound: true },
  profile: { age: '', gender: 'male', height: '', weight: '', goal: 'recomp', workoutsPerWeek: 4 },
  monthlyIncome: 0,
  fixedExpenses: [],
  routines: [
    { id: 101, text: 'Sabah yüz yıkama & bakım', time: '09:00', repeat: 'daily' },
    { id: 102, text: 'İngilizce pratiği', time: '', repeat: 'daily' },
    { id: 103, text: 'Akşam bakım rutini', time: '22:00', repeat: 'daily' }
  ],
  days: {},
  weight: '',
  weightHistory: [],
  favMeals: [],
  workoutPlan: buildPlanFromPreset('upperlower4'),
  workouts: [],
  projects: [
    {
      id: 1,
      name: 'İngilizce Gelişim',
      progress: 0,
      focusMinutes: 0,
      steps: [
        { id: 11, text: 'Günlük 20 dk okuma', done: false },
        { id: 12, text: 'Yeni kelimeleri not et', done: false }
      ]
    }
  ],
  goals: [{ id: 1, name: 'Hedef Birikim', saved: 0, target: 500 }],
  transactions: []
};

function validateData(input) {
  function check(ok) { if (!ok) throw new Error('Geçersiz kayıt'); }
  function record(x) { return x !== null && typeof x === 'object' && !Array.isArray(x); }
  const number = x => typeof x === 'number' && Number.isFinite(x);
  const id = x => Number.isSafeInteger(x) && x >= 0;
  const string = x => typeof x === 'string';
  const optString = x => x == null || string(x);
  const time = x => x == null || x === '' || (string(x) && /^([01]\d|2[0-3]):[0-5]\d$/.test(x));

  function rows(items, fields) {
    check(Array.isArray(items));
    const seen = new Set();
    for (const row of items) {
      check(record(row) && id(row.id) && !seen.has(row.id));
      seen.add(row.id);
      for (const [key, valid] of Object.entries(fields)) check(valid(row[key]));
    }
  }

  check(record(input) && record(input.days));
  const value = {
    ...structuredClone(defaultData),
    ...input,
    settings: { ...defaultData.settings, ...input.settings },
    profile: { ...defaultData.profile, ...(record(input.profile) ? input.profile : {}) }
  };

  const cfg = value.settings;
  check(['€', '₺', '$', 'RSD'].includes(cfg.currency) && ['light', 'dark'].includes(cfg.theme));
  check(typeof cfg.sound === 'boolean');
  check(number(value.monthlyIncome) && value.monthlyIncome >= 0);
  for (const key of ['waterGoal', 'calGoal', 'protGoal']) check(number(cfg[key]) && cfg[key] > 0);

  rows(value.fixedExpenses ??= [], {
    title: string,
    amount: x => number(x) && x > 0,
    category: optString,
    active: x => x == null || typeof x === 'boolean'
  });
  for (const f of value.fixedExpenses) f.active ??= true;

  rows(value.routines, { text: string, time });
  for (const r of value.routines) {
    r.repeat ??= 'daily';
    check(['daily', 'interval', 'weekly'].includes(r.repeat));
    if (r.repeat === 'interval') {
      r.interval = Math.max(2, Math.round(Number(r.interval) || 2));
      r.startDate ??= getDateKey();
      check(/^\d{4}-\d\d-\d\d$/.test(r.startDate));
    }
    if (r.repeat === 'weekly') {
      r.days ??= [];
      check(Array.isArray(r.days) && r.days.every(d => Number.isInteger(d) && d >= 0 && d <= 6));
    }
  }

  rows(value.workouts, { text: string, date: string, dateKey: optString });
  rows(value.favMeals ??= [], { name: string, cal: number, prot: number });

  if (!Array.isArray(value.weightHistory)) value.weightHistory = [];
  value.weightHistory = value.weightHistory.filter(w => record(w) && string(w.date) && number(Number(w.weight)));

  if (!record(value.workoutPlan)) value.workoutPlan = makeEmptyWorkoutPlan();
  for (const d of ['0', '1', '2', '3', '4', '5', '6']) {
    const slot = value.workoutPlan[d];
    if (!record(slot)) {
      value.workoutPlan[d] = { title: '', exercises: [] };
    } else {
      slot.title = string(slot.title) ? slot.title : '';
      slot.exercises = Array.isArray(slot.exercises) ? slot.exercises.filter(e => record(e) && id(e.id) && string(e.text)) : [];
    }
  }

  rows(value.projects, { name: string, progress: number });
  for (const p of value.projects) {
    p.focusMinutes ??= 0;
    check(number(p.focusMinutes) && p.focusMinutes >= 0);
    p.steps ??= [];
    rows(p.steps, { text: string, done: x => typeof x === 'boolean' });
  }

  rows(value.goals, { name: string, saved: number, target: x => number(x) && x > 0 });
  rows(value.transactions, {
    title: string,
    amount: number,
    date: string,
    type: x => ['in', 'out'].includes(x),
    category: optString,
    month: optString
  });
  check(string(value.weight) || number(value.weight));

  for (const [key, day] of Object.entries(value.days)) {
    check(/^\d{4}-\d\d-\d\d$/.test(key) && record(day) && getDateKey(parseDateKey(key)) === key);
    for (const numKey of ['water', 'calories', 'protein', 'focusMinutes']) {
      day[numKey] ??= 0;
      check(number(day[numKey]) && day[numKey] >= 0);
    }
    rows(day.meals ??= [], { name: string, cal: number, prot: number });
    rows(day.tasks ??= [], { text: string, time, done: x => x == null || typeof x === 'boolean' });
    day.doneRoutines ??= [];
    check(Array.isArray(day.doneRoutines) && day.doneRoutines.every(id));
    day.doneExercises ??= [];
    check(Array.isArray(day.doneExercises) && day.doneExercises.every(id));
  }
  return value;
}

let storageBlocked = false;

function loadData() {
  try {
    const rawV2 = localStorage.getItem(V2_KEY);
    if (rawV2) return validateData(JSON.parse(rawV2));
    const rawV1 = localStorage.getItem(V1_KEY);
    if (rawV1) {
      const v1 = JSON.parse(rawV1);
      const migrated = JSON.parse(JSON.stringify(defaultData));
      if (v1.weight) migrated.weight = v1.weight;
      if (Array.isArray(v1.workouts)) migrated.workouts = v1.workouts;
      if (Array.isArray(v1.projects)) migrated.projects = v1.projects;
      if (Array.isArray(v1.goals)) migrated.goals = v1.goals;
      migrated.days[getDateKey()] = {
        water: v1.water || 0,
        calories: v1.calories || 0,
        protein: v1.protein || 0,
        focusMinutes: 0,
        meals: [],
        tasks: [],
        doneRoutines: [],
        doneExercises: []
      };
      return validateData(migrated);
    }
  } catch {
    const warn = document.getElementById('saveWarning');
    warn.textContent = 'Eski kayıt okunamadı. Kayıtları korumak için yedekten geri yükleyene kadar otomatik kayıt durdu.';
    warn.hidden = false;
    storageBlocked = true;
  }
  return JSON.parse(JSON.stringify(defaultData));
}

let data = loadData();
let selectedDate = getDateKey();
let calViewDate = new Date();
let selectedWeekdays = new Set();
let activeGoalId = null;
let goalModalMode = 'add';
let txMode = 'out';
let budgetSubTab = 'tx';
let fitnessSubTab = 'nutrition';
let selectedWorkoutDay = new Date().getDay();
let currentMealImageBase64 = null;
let lastAiMeal = null;
let aiHistory = [];
let budgetAnimPending = false;
let weeklySummaryOpen = new Date().getDay() === 0;

// Odak Zamanlayıcı
let timerMode = 'pomo';
let timerRunning = false;
let timerElapsedSec = 0;
let timerLastTick = 0;
let timerInterval = null;
let timerProjectId = data.projects[0] ? data.projects[0].id : null;
const POMO_SECONDS = 25 * 60;

// Set Arası Dinlenme Sayacı
let restRemainingSec = 60;
let restInterval = null;
let restLastTick = 0;

function getDay(key = selectedDate) {
  if (!data.days[key]) {
    data.days[key] = { water: 0, calories: 0, protein: 0, focusMinutes: 0, meals: [], tasks: [], doneRoutines: [], doneExercises: [] };
  }
  if (!data.days[key].meals) data.days[key].meals = [];
  if (!data.days[key].tasks) data.days[key].tasks = [];
  if (!data.days[key].doneRoutines) data.days[key].doneRoutines = [];
  if (!data.days[key].doneExercises) data.days[key].doneExercises = [];
  if (typeof data.days[key].focusMinutes !== 'number') data.days[key].focusMinutes = 0;
  return data.days[key];
}

function saveData() {
  try {
    if (!storageBlocked) {
      localStorage.setItem(V2_KEY, JSON.stringify(data));
      document.getElementById('saveWarning').hidden = true;
    }
  } catch {
    document.getElementById('saveWarning').hidden = false;
  }
  renderAll();
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}

// --- TEMA ---
function applyTheme() {
  const theme = data.settings.theme || 'dark';
  document.documentElement.setAttribute('data-theme', theme);
  document.getElementById('metaThemeColor').setAttribute('content', theme === 'dark' ? '#000000' : '#f2f2f7');
  const icon = document.getElementById('themeIcon');
  if (!icon.dataset.sun) icon.dataset.sun = icon.innerHTML;
  if (icon.dataset.theme !== theme) {
    icon.innerHTML = theme === 'dark' ? icon.dataset.sun : '<path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z"/>';
    icon.dataset.theme = theme;
  }
}

function toggleTheme() {
  data.settings.theme = data.settings.theme === 'dark' ? 'light' : 'dark';
  saveData();
}

// --- SEKMELER & MODALLAR ---
function openTab(tabId, btn) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(tabId).classList.add('active');
  if (btn) btn.classList.add('active');
  document.querySelector('.app').classList.toggle('ai-mode', tabId === 'ai');
  const titleEl = document.getElementById('headerTitle');
  if (titleEl) titleEl.textContent = TAB_TITLES[tabId] || 'KFlow';
  if (tabId !== 'ai') window.scrollTo(0, 0);
  renderAll();
}

function jumpToTab(tabId) {
  const btn = document.querySelector(`.nav-btn[data-tab="${tabId}"]`);
  openTab(tabId, btn);
}

function closeModal(id) { document.getElementById(id).classList.remove('open'); }

// --- HAFTALIK ÖZET KARTI ---
function calcWeeklyStats() {
  const endObj = parseDateKey(selectedDate);
  const keys = [];
  const labelSet = new Set();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(endObj);
    d.setDate(d.getDate() - i);
    keys.push(getDateKey(d));
    labelSet.add(d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' }));
  }

  let calSum = 0;
  let calDays = 0;
  let protSum = 0;
  let focusSum = 0;
  for (const k of keys) {
    const d = data.days[k];
    if (!d) continue;
    if ((d.calories || 0) > 0) {
      calSum += d.calories;
      protSum += d.protein || 0;
      calDays++;
    }
    focusSum += d.focusMinutes || 0;
  }

  const keySet = new Set(keys);
  const workoutsCount = data.workouts.filter(w =>
    (w.dateKey && keySet.has(w.dateKey)) || (!w.dateKey && labelSet.has(w.date))
  ).length;

  const bud = calcMonthBudget(selectedDate.slice(0, 7));
  const budgetPct = bud.totalIn > 0
    ? Math.max(0, Math.min(100, Math.round((bud.remaining / bud.totalIn) * 100)))
    : (bud.monthOut > 0 ? 0 : 100);

  return {
    workoutsCount,
    avgCal: calDays > 0 ? Math.round(calSum / calDays) : 0,
    avgProt: calDays > 0 ? Math.round(protSum / calDays) : 0,
    focusSum,
    budgetPct
  };
}

function toggleWeeklySummary() {
  weeklySummaryOpen = !weeklySummaryOpen;
  if (weeklySummaryOpen && document.querySelector('.screen.active').id !== 'today') {
    jumpToTab('today');
    return;
  }
  renderAll();
}

function hideWeeklySummary() {
  weeklySummaryOpen = false;
  renderAll();
}

function askWeeklyReview() {
  const wk = calcWeeklyStats();
  const prompt = `Son 7 günlük KFlow özetim: ${wk.workoutsCount} antrenman, ortalama ${wk.avgCal} kcal ve ${wk.avgProt}g protein (hedefim ${data.settings.calGoal} kcal / ${data.settings.protGoal}g), toplam ${fmtMinutes(wk.focusSum)} odaklanma, aylık bütçemin %${wk.budgetPct} kadarı kaldı. Bu haftamı en fazla 3 net cümlede yorumla ve gelecek hafta için tek bir somut hedef öner.`;
  jumpToTab('ai');
  setTimeout(() => quickAsk(prompt, true), 120);
}

// --- ZAMANLI RUTİNLER ---
function isRoutineActiveOn(r, dateKey) {
  const type = r.repeat || 'daily';
  if (type === 'daily') return true;
  if (type === 'interval') {
    const step = Math.max(2, Number(r.interval) || 2);
    const start = r.startDate || dateKey;
    const diff = diffDateKeys(start, dateKey);
    return diff >= 0 && diff % step === 0;
  }
  if (type === 'weekly') {
    const days = Array.isArray(r.days) ? r.days : [];
    return days.includes(parseDateKey(dateKey).getDay());
  }
  return true;
}

function getActiveRoutines(dateKey = selectedDate) {
  return data.routines.filter(r => isRoutineActiveOn(r, dateKey));
}

function getRoutineBadgeText(r) {
  const type = r.repeat || 'daily';
  if (type === 'interval') return `Her ${r.interval || 2} günde`;
  if (type === 'weekly') {
    const sorted = WEEKDAY_ORDER.filter(d => (r.days || []).includes(d));
    return sorted.map(d => WEEKDAY_NAMES[d]).join(', ') || 'Haftalık';
  }
  return 'Her gün';
}

function changeRepeatType() {
  const type = document.getElementById('taskRepeatType').value;
  document.getElementById('repeatIntervalRow').hidden = type !== 'interval';
  document.getElementById('repeatWeekdaysRow').hidden = type !== 'weekly';
}

function toggleWeekday(btn) {
  const dayNum = Number(btn.dataset.day);
  if (selectedWeekdays.has(dayNum)) {
    selectedWeekdays.delete(dayNum);
    btn.classList.remove('active');
  } else {
    selectedWeekdays.add(dayNum);
    btn.classList.add('active');
  }
}

function resetRepeatUI() {
  document.getElementById('taskRepeatType').value = 'once';
  document.getElementById('repeatIntervalDays').value = '4';
  selectedWeekdays.clear();
  document.querySelectorAll('#repeatWeekdaysRow .day-chip').forEach(b => b.classList.remove('active'));
  changeRepeatType();
}

// --- TARİH, 7 GÜNLÜK ŞERİT & TAKVİM ---
function shiftDate(delta) {
  const d = parseDateKey(selectedDate);
  d.setDate(d.getDate() + delta);
  selectedDate = getDateKey(d);
  selectedWorkoutDay = d.getDay();
  renderAll();
}

function goToday() {
  selectedDate = getDateKey();
  selectedWorkoutDay = new Date().getDay();
  renderAll();
}

function openCalendar() {
  calViewDate = parseDateKey(selectedDate);
  renderCalendar();
  document.getElementById('calendarModal').classList.add('open');
}

function shiftCalMonth(delta) {
  calViewDate.setMonth(calViewDate.getMonth() + delta);
  renderCalendar();
}

function calcDayScore(key) {
  const day = data.days[key];
  if (!day) return 0;
  const activeRoutines = getActiveRoutines(key);
  const totalItems = activeRoutines.length + (day.tasks ? day.tasks.length : 0);
  const doneItems = (day.doneRoutines ? day.doneRoutines.filter(id => activeRoutines.some(r => r.id === id)).length : 0)
    + (day.tasks ? day.tasks.filter(t => t.done).length : 0);
  const taskRatio = totalItems > 0 ? doneItems / totalItems : 0;
  const waterGoal = Math.max(1, data.settings.waterGoal || 10);
  const waterRatio = Math.min(1, (day.water || 0) / waterGoal);
  if (doneItems === 0 && (day.water || 0) === 0) return 0;
  return Math.round(((taskRatio * 0.65) + (waterRatio * 0.35)) * 100);
}

function renderWeekStrip() {
  const dObj = parseDateKey(selectedDate);
  const mondayOffset = (dObj.getDay() + 6) % 7;
  const monday = new Date(dObj);
  monday.setDate(dObj.getDate() - mondayOffset);
  const todayKey = getDateKey();

  let html = '';
  for (let i = 0; i < 7; i++) {
    const cur = new Date(monday);
    cur.setDate(monday.getDate() + i);
    const key = getDateKey(cur);
    const score = calcDayScore(key);
    let lv = '';
    if (score >= 100) lv = 'lv-full';
    else if (score >= 50) lv = 'lv-mid';
    else if (score > 0) lv = 'lv-low';
    const cls = ['strip-day', lv, key === todayKey ? 'today' : '', key === selectedDate ? 'selected' : ''].filter(Boolean).join(' ');
    html += `
      <button type="button" class="${cls}" data-click="selectDay" data-day="${key}">
        <span class="strip-day-name">${WEEKDAY_NAMES[cur.getDay()]}</span>
        <span class="strip-day-num">${cur.getDate()}</span>
        <span class="strip-day-dot"></span>
      </button>
    `;
  }
  const el = document.getElementById('weekStripDays');
  if (el) el.innerHTML = html;
}

function renderCalendar() {
  const y = calViewDate.getFullYear();
  const m = calViewDate.getMonth();
  const monthName = calViewDate.toLocaleDateString('tr-TR', { month: 'long', year: 'numeric' });
  document.getElementById('calMonthLabel').textContent = monthName.charAt(0).toUpperCase() + monthName.slice(1);
  const firstDay = new Date(y, m, 1);
  const startOffset = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const todayKey = getDateKey();
  let html = '';
  for (let i = 0; i < startOffset; i++) html += '<div class="cal-day empty"></div>';
  for (let d = 1; d <= daysInMonth; d++) {
    const key = getDateKey(new Date(y, m, d));
    const score = calcDayScore(key);
    const hasPlanned = data.days[key] && data.days[key].tasks && data.days[key].tasks.length > 0;
    let lv = '';
    if (score >= 100) lv = 'lv-full';
    else if (score >= 50) lv = 'lv-mid';
    else if (score > 0) lv = 'lv-low';
    const cls = ['cal-day', lv, key === todayKey ? 'today' : '', key === selectedDate ? 'selected' : ''].join(' ');
    html += `<button type="button" class="${cls}" data-click="selectDay" data-day="${key}">${d}${hasPlanned ? '<span class="cal-dot"></span>' : ''}</button>`;
  }
  document.getElementById('calGrid').innerHTML = html;
}

function selectCalendarDay(key) {
  selectedDate = key;
  selectedWorkoutDay = parseDateKey(key).getDay();
  closeModal('calendarModal');
  renderAll();
}

function calcStreak() {
  let streak = 0;
  const d = new Date();
  if (calcDayScore(getDateKey(d)) === 0) d.setDate(d.getDate() - 1);
  while (calcDayScore(getDateKey(d)) > 0) {
    streak++;
    d.setDate(d.getDate() - 1);
    if (streak > 3650) break;
  }
  return streak;
}

// --- SU ---
const waterFunFacts = [
  'Süper gidiyorsun! Beynin yaklaşık %75 sudan oluşur.',
  'Harika! Bir bardak su odaklanmanı doğrudan artırır.',
  'Hedefe bir adım daha yaklaştın!',
  'Devam! Kasların toparlanması için su en az protein kadar önemli.'
];

function changeWater(delta) {
  const day = getDay();
  day.water = Math.max(0, Math.min(Math.max(30, data.settings.waterGoal), day.water + delta));
  if (delta > 0) playSound(day.water === data.settings.waterGoal ? 'coin' : 'pop');
  saveData();
  if (delta > 0) {
    if (day.water === data.settings.waterGoal) showToast('Günlük su hedefine ulaştın!');
    else if (day.water % 3 === 0) showToast(waterFunFacts[Math.floor(Math.random() * waterFunFacts.length)]);
  }
}

// --- GÖREVLER & ZAMANLI RUTİNLER ---
function addTask() {
  const inp = document.getElementById('newTaskInput');
  const timeInp = document.getElementById('newTaskTime');
  const repeat = document.getElementById('taskRepeatType').value;
  const text = inp.value.trim();
  if (!text) return;

  if (repeat === 'once') {
    const day = getDay();
    day.tasks.push({ id: Date.now(), text, time: timeInp.value || '', done: false });
  } else if (repeat === 'daily') {
    data.routines.push({ id: Date.now(), text, time: timeInp.value || '', repeat: 'daily' });
    showToast('Her gün tekrarlanan rutin eklendi.');
  } else if (repeat === 'interval') {
    const interval = Math.max(2, Math.min(90, parseInt(document.getElementById('repeatIntervalDays').value, 10) || 4));
    data.routines.push({ id: Date.now(), text, time: timeInp.value || '', repeat: 'interval', interval, startDate: selectedDate });
    showToast(`Her ${interval} günde bir çıkacak rutin eklendi.`);
  } else if (repeat === 'weekly') {
    if (selectedWeekdays.size === 0) return showToast('En az bir gün seç (Örn: Ça, Pz).');
    data.routines.push({ id: Date.now(), text, time: timeInp.value || '', repeat: 'weekly', days: [...selectedWeekdays] });
    showToast('Seçili günler için rutin eklendi.');
  }

  inp.value = '';
  timeInp.value = '';
  resetRepeatUI();
  saveData();
}

function carryOverTasks() {
  const day = getDay();
  const pending = day.tasks.filter(t => !t.done);
  if (pending.length === 0) return;
  const nextObj = parseDateKey(selectedDate);
  nextObj.setDate(nextObj.getDate() + 1);
  const nextDay = getDay(getDateKey(nextObj));
  let offset = 0;
  for (const t of pending) {
    nextDay.tasks.push({ id: Date.now() + (++offset), text: t.text, time: t.time || '', done: false });
  }
  day.tasks = day.tasks.filter(t => t.done);
  playSound('pop');
  saveData();
  showToast(`${pending.length} görev sonraki güne taşındı.`);
}

function toggleRoutineDone(id) {
  const day = getDay();
  const idx = day.doneRoutines.indexOf(id);
  if (idx >= 0) day.doneRoutines.splice(idx, 1);
  else {
    day.doneRoutines.push(id);
    playSound('pop');
  }
  saveData();
}

function deleteRoutine(id) {
  if (!confirm('Bu zamanlı rutin tüm günlerden kaldırılsın mı?')) return;
  data.routines = data.routines.filter(r => r.id !== id);
  saveData();
}

function toggleTaskDone(id) {
  const day = getDay();
  const t = day.tasks.find(x => x.id === id);
  if (t) {
    t.done = !t.done;
    if (t.done) playSound('pop');
  }
  saveData();
}

function deleteTask(id) {
  const day = getDay();
  day.tasks = day.tasks.filter(x => x.id !== id);
  saveData();
}

// --- KİŞİSEL PROFİL & AKILLI HEDEF HESAPLAYICI ---
function computeProfileTargets(age, gender, height, weight, goal, workoutsPerWeek) {
  const a = Number(age);
  const h = Number(height);
  const w = Number(weight);
  if (!a || !h || !w || a < 12 || h < 120 || w < 35) return null;

  const bmr = 10 * w + 6.25 * h - 5 * a + (gender === 'female' ? -161 : 5);
  const factors = { 2: 1.375, 3: 1.46, 4: 1.55, 5: 1.65, 6: 1.725 };
  const tdee = bmr * (factors[Number(workoutsPerWeek)] || 1.55);

  let cal = tdee;
  if (goal === 'cut') cal = Math.max(1400, tdee - 400);
  else if (goal === 'recomp') cal = Math.max(1500, tdee - 150);
  else if (goal === 'bulk') cal = tdee + 250;

  const protPerKg = (goal === 'cut' || goal === 'recomp') ? 1.9 : 1.7;
  const prot = Math.max(55, Math.min(240, Math.round(w * protPerKg)));
  const water = Math.max(8, Math.min(18, Math.round((w * 35) / 250)));

  return { cal: Math.round(cal / 10) * 10, prot, water };
}

function openProfile() {
  const p = data.profile || {};
  document.getElementById('profAge').value = p.age || '';
  document.getElementById('profGender').value = p.gender || 'male';
  document.getElementById('profHeight').value = p.height || '';
  document.getElementById('profWeight').value = p.weight || data.weight || '';
  document.getElementById('profGoal').value = p.goal || 'recomp';
  document.getElementById('profWorkouts').value = String(p.workoutsPerWeek || 4);
  updateProfilePreview();
  document.getElementById('profileModal').classList.add('open');
}

function updateProfilePreview() {
  const res = computeProfileTargets(
    document.getElementById('profAge').value,
    document.getElementById('profGender').value,
    document.getElementById('profHeight').value,
    document.getElementById('profWeight').value,
    document.getElementById('profGoal').value,
    document.getElementById('profWorkouts').value
  );
  const box = document.getElementById('profPreview');
  if (!res) {
    box.innerHTML = 'Yaş, boy ve kilo bilgilerini girince günlük hedeflerin burada hesaplanır.';
    return;
  }
  box.innerHTML = `Günlük hedefin: <strong>${res.cal} kcal</strong> · <strong>${res.prot}g protein</strong> · <strong>${res.water} bardak su</strong>`;
}

function saveProfile(andAskAI = false) {
  const age = document.getElementById('profAge').value.trim();
  const gender = document.getElementById('profGender').value;
  const height = document.getElementById('profHeight').value.trim();
  const weight = document.getElementById('profWeight').value.trim();
  const goal = document.getElementById('profGoal').value;
  const workoutsPerWeek = parseInt(document.getElementById('profWorkouts').value, 10) || 4;

  const res = computeProfileTargets(age, gender, height, weight, goal, workoutsPerWeek);
  if (!res) return showToast('Yaş, boy ve kilo bilgilerini eksiksiz gir.');

  data.profile = { age: Number(age), gender, height: Number(height), weight: round2(Number(weight)), goal, workoutsPerWeek };
  data.settings.calGoal = res.cal;
  data.settings.protGoal = res.prot;
  data.settings.waterGoal = res.water;
  data.weight = String(round2(Number(weight)));
  recordWeightHistory(round2(Number(weight)));

  closeModal('profileModal');
  playSound('coin');
  saveData();
  showToast(`Hedeflerin güncellendi (${res.cal} kcal / ${res.prot}g).`);

  if (andAskAI) {
    const goalNames = { recomp: 'yağ yakıp kas kazanmak', cut: 'yağ yakmak', bulk: 'kas ve hacim kazanmak', maintain: 'form korumak' };
    const prompt = `Profilim: ${age} yaş, ${gender === 'female' ? 'kadın' : 'erkek'}, ${height} cm, ${weight} kg. Hedefim ${goalNames[goal] || goal}, haftada ${workoutsPerWeek} gün spor yapıyorum. Günlük hedeflerim ${res.cal} kcal ve ${res.prot}g protein. Bana bu profile uygun kısa bir haftalık antrenman dağılımı ve örnek beslenme düzeni önerir misin?`;
    jumpToTab('ai');
    setTimeout(() => quickAsk(prompt, true), 120);
  }
}

// --- SPOR & BESLENME ---
function setFitnessSub(sub) {
  fitnessSubTab = sub === 'workout' ? 'workout' : 'nutrition';
  document.getElementById('fitSubNutrition').classList.toggle('active', fitnessSubTab === 'nutrition');
  document.getElementById('fitSubWorkout').classList.toggle('active', fitnessSubTab === 'workout');
  document.getElementById('fitnessNutritionPanel').hidden = fitnessSubTab !== 'nutrition';
  document.getElementById('fitnessWorkoutPanel').hidden = fitnessSubTab !== 'workout';
  renderFitness(getDay());
}

function addMacro(customName, customCal, customProt) {
  const name = customName !== undefined ? customName : (document.getElementById('manualMealName').value.trim() || 'Öğün');
  const cal = customCal !== undefined ? customCal : (parseInt(document.getElementById('calInput').value, 10) || 0);
  const prot = customProt !== undefined ? customProt : (parseInt(document.getElementById('protInput').value, 10) || 0);
  if (![cal, prot].every(v => Number.isFinite(v) && v >= 0) || (!cal && !prot)) {
    return showToast('Geçerli öğün değerleri gir.');
  }
  const day = getDay();
  day.calories += cal;
  day.protein += prot;
  day.meals.push({ id: Date.now(), name, cal, prot });
  if (customName === undefined) {
    document.getElementById('manualMealName').value = '';
    document.getElementById('calInput').value = '';
    document.getElementById('protInput').value = '';
  }
  playSound('pop');
  saveData();
  showToast(`${name} eklendi (+${cal} kcal, +${prot}g)`);
}

function deleteMeal(id) {
  const day = getDay();
  const idx = day.meals.findIndex(m => m.id === id);
  if (idx < 0) return;
  const m = day.meals[idx];
  day.calories = Math.max(0, day.calories - m.cal);
  day.protein = Math.max(0, day.protein - m.prot);
  day.meals.splice(idx, 1);
  saveData();
}

function toggleFavMeal(mealId) {
  const day = getDay();
  const m = day.meals.find(x => x.id === mealId);
  if (!m) return;
  const existingIdx = data.favMeals.findIndex(f => f.name.toLowerCase() === m.name.toLowerCase() && f.cal === m.cal);
  if (existingIdx >= 0) {
    data.favMeals.splice(existingIdx, 1);
    showToast('Favorilerden çıkarıldı.');
  } else {
    data.favMeals.unshift({ id: Date.now(), name: m.name, cal: m.cal, prot: m.prot });
    if (data.favMeals.length > 12) data.favMeals = data.favMeals.slice(0, 12);
    playSound('pop');
    showToast(`"${m.name}" sık yediklerine eklendi!`);
  }
  saveData();
}

function addFavMeal(favId) {
  const f = data.favMeals.find(x => x.id === favId);
  if (!f) return;
  addMacro(f.name, f.cal, f.prot);
}

function deleteFavMeal(favId) {
  data.favMeals = data.favMeals.filter(x => x.id !== favId);
  saveData();
}

// --- HAFTALIK ANTRENMAN PROGRAMI & DİNLENME SAYACI ---
function selectWorkoutDay(dayNum) {
  selectedWorkoutDay = Number(dayNum);
  renderWorkoutPanel(getDay());
}

function saveWorkoutDayTitle() {
  const key = String(selectedWorkoutDay);
  data.workoutPlan[key] ??= { title: '', exercises: [] };
  data.workoutPlan[key].title = document.getElementById('workoutDayTitle').value.trim();
  saveData();
}

function addWorkoutExercise() {
  const inp = document.getElementById('newExerciseInput');
  const text = inp.value.trim();
  if (!text) return;
  const key = String(selectedWorkoutDay);
  data.workoutPlan[key] ??= { title: '', exercises: [] };
  data.workoutPlan[key].exercises.push({ id: Date.now(), text });
  inp.value = '';
  playSound('pop');
  saveData();
}

function toggleExerciseDone(exId) {
  const day = getDay();
  const idx = day.doneExercises.indexOf(exId);
  if (idx >= 0) day.doneExercises.splice(idx, 1);
  else {
    day.doneExercises.push(exId);
    playSound('pop');
  }
  saveData();
}

function deleteWorkoutExercise(exId) {
  const key = String(selectedWorkoutDay);
  if (!data.workoutPlan[key]) return;
  data.workoutPlan[key].exercises = data.workoutPlan[key].exercises.filter(e => e.id !== exId);
  saveData();
}

function completeDayWorkout() {
  const key = String(selectedWorkoutDay);
  const slot = data.workoutPlan[key] || { title: '', exercises: [] };
  const day = getDay();
  const doneCount = slot.exercises.filter(e => day.doneExercises.includes(e.id)).length;
  const title = slot.title || `${WEEKDAY_NAMES[selectedWorkoutDay]} Antrenmanı`;
  const summary = slot.exercises.length > 0 ? `${title} (${doneCount}/${slot.exercises.length} hareket)` : title;
  const dateStr = parseDateKey(selectedDate).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' });
  data.workouts.unshift({ id: Date.now(), text: summary, date: dateStr, dateKey: selectedDate });
  playSound('coin');
  saveData();
  showToast('Antrenman geçmişe kaydedildi!');
}

function openPresetModal() {
  document.getElementById('presetModal').classList.add('open');
}

function applyWorkoutPreset(presetKey) {
  if (!confirm('Haftalık antrenman programın bu şablonla güncellensin mi?')) return;
  data.workoutPlan = buildPlanFromPreset(presetKey);
  closeModal('presetModal');
  playSound('coin');
  saveData();
  showToast('Antrenman şablonu uygulandı.');
}

function updateRestTimerUI() {
  const el = document.getElementById('restTimerDisplay');
  if (el) el.textContent = formatClock(restRemainingSec);
}

function startRestTimer(sec) {
  clearInterval(restInterval);
  restRemainingSec = Math.max(10, Number(sec) || 60);
  restLastTick = Date.now();
  updateRestTimerUI();
  playSound('pop');
  restInterval = setInterval(() => {
    const now = Date.now();
    const delta = Math.floor((now - restLastTick) / 1000);
    if (delta <= 0) return;
    restLastTick += delta * 1000;
    restRemainingSec = Math.max(0, restRemainingSec - delta);
    updateRestTimerUI();
    if (restRemainingSec <= 0) {
      clearInterval(restInterval);
      restInterval = null;
      playSound('coin');
      showToast('Dinlenme bitti, sıradaki sete geç!');
    }
  }, 300);
}

function stopRestTimer() {
  clearInterval(restInterval);
  restInterval = null;
  restRemainingSec = 60;
  updateRestTimerUI();
}

// --- KİLO & ANTRENMAN KAYDI ---
function recordWeightHistory(numWeight) {
  const key = selectedDate;
  const idx = data.weightHistory.findIndex(w => w.date === key);
  if (idx >= 0) data.weightHistory[idx].weight = numWeight;
  else data.weightHistory.push({ date: key, weight: numWeight });
  data.weightHistory.sort((a, b) => a.date.localeCompare(b.date));
  if (data.weightHistory.length > 30) data.weightHistory = data.weightHistory.slice(-30);
}

function saveWeight() {
  const raw = parseFloat(document.getElementById('weightInput').value);
  if (!Number.isFinite(raw) || raw < 25 || raw > 260) return showToast('Geçerli bir kilo değeri gir.');
  const val = round2(raw);
  data.weight = String(val);
  data.profile.weight = val;
  recordWeightHistory(val);
  document.getElementById('weightInput').value = '';
  playSound('pop');
  saveData();
  showToast(`Kilo kaydedildi: ${val} kg`);
}

function addWorkout() {
  const inp = document.getElementById('workoutInput');
  const text = inp.value.trim();
  if (!text) return;
  const dateStr = parseDateKey(selectedDate).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' });
  data.workouts.unshift({ id: Date.now(), text, date: dateStr, dateKey: selectedDate });
  inp.value = '';
  playSound('pop');
  saveData();
}

function deleteWorkout(id) {
  data.workouts = data.workouts.filter(w => w.id !== id);
  saveData();
}

// --- AI YEMEK HESAPLAMA ---
function handleMealPhoto(e) {
  const file = e.target.files[0];
  if (!file) return;
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 8 * 1024 ** 2) {
    clearMealPhoto();
    return showToast('8 MB veya daha küçük JPG, PNG ya da WebP seç.');
  }
  const reader = new FileReader();
  reader.onload = function (ev) {
    const img = new Image();
    img.onload = function () {
      if (e.target.files[0] !== file) return;
      const canvas = document.createElement('canvas');
      const maxDim = 800;
      let w = img.width, h = img.height;
      if (w > h && w > maxDim) { h = Math.round(h * maxDim / w); w = maxDim; }
      else if (h > maxDim) { w = Math.round(w * maxDim / h); h = maxDim; }
      canvas.width = w;
      canvas.height = h;
      canvas.getContext('2d').drawImage(img, 0, 0, w, h);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.75);
      currentMealImageBase64 = dataUrl.split(',')[1];
      const prev = document.getElementById('mealPreview');
      prev.src = dataUrl;
      prev.style.display = 'block';
      document.getElementById('clearPhotoBtn').style.display = 'inline-flex';
    };
    img.onerror = () => { clearMealPhoto(); showToast('Fotoğraf okunamadı.'); };
    img.src = ev.target.result;
  };
  reader.onerror = () => { clearMealPhoto(); showToast('Dosya okunamadı.'); };
  reader.readAsDataURL(file);
}

function clearMealPhoto() {
  currentMealImageBase64 = null;
  document.getElementById('mealPhotoInput').value = '';
  document.getElementById('mealPreview').style.display = 'none';
  document.getElementById('clearPhotoBtn').style.display = 'none';
}

async function analyzeMeal() {
  const text = document.getElementById('mealTextInput').value.trim();
  if (!text && !currentMealImageBase64) {
    showToast('Önce yemek fotoğrafı seç ya da ne yediğini yaz.');
    return;
  }
  const requestedDay = selectedDate;
  const btn = document.getElementById('analyzeMealBtn');
  if (btn.disabled) return;
  lastAiMeal = null;
  const box = document.getElementById('aiMealResult');
  btn.disabled = true;
  btn.textContent = '...';
  box.style.display = 'block';
  box.innerHTML = '<span style="font-size:13px; color:var(--muted);">Yemek analiz ediliyor...</span>';
  try {
    const res = await fetch('/api/ai', {
      signal: AbortSignal.timeout(25000),
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode: 'meal', text, imageBase64: currentMealImageBase64 })
    });
    if (!res.headers.get('content-type')?.includes('application/json')) {
      throw new Error('AI bağlantısı hazır değil. Diğer sekmeleri kullanabilirsin.');
    }
    const json = await res.json();
    if (!res.ok || json.error) throw new Error(json.error || 'AI yanıt vermedi.');
    if (!Number.isFinite(json.calories) || !Number.isFinite(json.protein) || json.calories < 0 || json.protein < 0) {
      throw new Error('Öğün değerleri okunamadı.');
    }
    lastAiMeal = { ...json, date: requestedDay };
    box.innerHTML = `
      <div style="font-weight:700; font-size:14px; margin-bottom:4px;">${esc(json.name || 'Tahmini Öğün')}</div>
      <div style="font-size:13px; color:var(--muted); margin-bottom:8px;">
        Tahmini: <strong id="aiMealCalAnim" style="color:var(--amber);">0 kcal</strong> &bull; <strong id="aiMealProtAnim" style="color:var(--green);">0g protein</strong>
        ${json.note ? `<div style="margin-top:4px; font-size:12px;">${esc(json.note)}</div>` : ''}
      </div>
      <button type="button" class="btn btn-green btn-sm" data-click="confirmAiMeal">Onayla ve Ekle</button>
    `;
    animateNumber(document.getElementById('aiMealCalAnim'), json.calories, v => `${Math.round(v)} kcal`, { fromZero: true, duration: 850 });
    animateNumber(document.getElementById('aiMealProtAnim'), json.protein, v => `${Math.round(v)}g protein`, { fromZero: true, duration: 850 });
    playSound('pop');
  } catch (err) {
    box.innerHTML = `<span style="font-size:12.5px; color:var(--coral);">${esc(err.name === 'TimeoutError' ? 'Yanıt gecikti, tekrar dene.' : err.message)}</span>`;
  } finally {
    btn.disabled = false;
    btn.textContent = 'Hesapla';
  }
}

function confirmAiMeal() {
  if (!lastAiMeal) return;
  if (lastAiMeal.date !== selectedDate) return showToast('Öğünü eklemek için analiz ettiğin güne dön.');
  addMacro(lastAiMeal.name || 'AI Öğün', parseInt(lastAiMeal.calories, 10) || 0, parseInt(lastAiMeal.protein, 10) || 0);
  document.getElementById('aiMealResult').style.display = 'none';
  document.getElementById('mealTextInput').value = '';
  clearMealPhoto();
  lastAiMeal = null;
}

// --- GELİŞİM: ODAK ZAMANLAYICI & PROJE ALT ADIMLARI ---
function formatClock(totalSec) {
  const s = Math.max(0, Math.floor(totalSec));
  const m = String(Math.floor(s / 60)).padStart(2, '0');
  const sec = String(s % 60).padStart(2, '0');
  return `${m}:${sec}`;
}

function updateTimerUI() {
  const displaySec = timerMode === 'pomo' ? Math.max(0, POMO_SECONDS - timerElapsedSec) : timerElapsedSec;
  const dispEl = document.getElementById('timerDisplay');
  if (dispEl) dispEl.textContent = formatClock(displaySec);

  const startBtn = document.getElementById('timerStartBtn');
  if (startBtn) startBtn.textContent = timerRunning ? 'Duraklat' : (timerElapsedSec > 0 ? 'Devam Et' : 'Başlat');

  const finishBtn = document.getElementById('timerFinishBtn');
  if (finishBtn) finishBtn.classList.toggle('visible', timerElapsedSec > 0);

  document.getElementById('timerModePomo')?.classList.toggle('active', timerMode === 'pomo');
  document.getElementById('timerModeFree')?.classList.toggle('active', timerMode === 'free');

  const proj = data.projects.find(p => p.id === timerProjectId);
  if (!proj) timerProjectId = null;
  const lbl = document.getElementById('timerProjectLabel');
  if (lbl) lbl.textContent = proj ? proj.name : 'Genel Odak';
}

function setTimerMode(mode) {
  if (timerRunning) return showToast('Mod değiştirmek için önce sayacı duraklat.');
  timerMode = mode === 'free' ? 'free' : 'pomo';
  timerElapsedSec = 0;
  updateTimerUI();
}

function selectFocusProject(id) {
  timerProjectId = timerProjectId === id ? null : id;
  renderGrowth();
  const proj = data.projects.find(p => p.id === timerProjectId);
  showToast(proj ? `Odak sayacı "${proj.name}" için seçildi.` : 'Odak sayacı Genel Odak modunda.');
}

function toggleFocusTimer() {
  if (timerRunning) {
    timerRunning = false;
    clearInterval(timerInterval);
    timerInterval = null;
    updateTimerUI();
    return;
  }
  timerRunning = true;
  timerLastTick = Date.now();
  timerInterval = setInterval(() => {
    const now = Date.now();
    const delta = Math.floor((now - timerLastTick) / 1000);
    if (delta <= 0) return;
    timerLastTick += delta * 1000;
    timerElapsedSec += delta;
    if (timerMode === 'pomo' && timerElapsedSec >= POMO_SECONDS) {
      timerElapsedSec = POMO_SECONDS;
      finishFocusTimer(true);
      return;
    }
    updateTimerUI();
  }, 500);
  updateTimerUI();
}

function finishFocusTimer(autoComplete = false) {
  if (!autoComplete && timerElapsedSec === 0) return;
  const mins = autoComplete ? 25 : Math.max(1, Math.round(timerElapsedSec / 60));
  timerRunning = false;
  clearInterval(timerInterval);
  timerInterval = null;
  timerElapsedSec = 0;

  const day = getDay(getDateKey());
  day.focusMinutes = (day.focusMinutes || 0) + mins;
  const proj = data.projects.find(p => p.id === timerProjectId);
  if (proj) proj.focusMinutes = (proj.focusMinutes || 0) + mins;

  playSound('coin');
  saveData();
  updateTimerUI();
  showToast(proj ? `${proj.name} için +${mins} dk odak kaydedildi!` : `+${mins} dk odak kaydedildi!`);
}

function resetFocusTimer() {
  timerRunning = false;
  clearInterval(timerInterval);
  timerInterval = null;
  timerElapsedSec = 0;
  updateTimerUI();
}

function recalcProjectProgress(p) {
  if (p.steps && p.steps.length > 0) {
    const done = p.steps.filter(s => s.done).length;
    p.progress = Math.round((done / p.steps.length) * 100);
  }
}

function addProject() {
  const inp = document.getElementById('projectInput');
  const name = inp.value.trim();
  if (!name) return;
  const id = Date.now();
  data.projects.push({ id, name, progress: 0, focusMinutes: 0, steps: [] });
  if (!timerProjectId) timerProjectId = id;
  inp.value = '';
  playSound('pop');
  saveData();
}

function deleteProject(id) {
  if (!confirm('Bu proje ve alt adımları silinsin mi?')) return;
  data.projects = data.projects.filter(x => x.id !== id);
  if (timerProjectId === id) timerProjectId = data.projects[0] ? data.projects[0].id : null;
  saveData();
}

function addProjectStep(projectId) {
  const inp = document.getElementById(`stepInput-${projectId}`);
  if (!inp) return;
  const text = inp.value.trim();
  if (!text) return;
  const p = data.projects.find(x => x.id === projectId);
  if (!p) return;
  p.steps ??= [];
  p.steps.push({ id: Date.now(), text, done: false });
  recalcProjectProgress(p);
  inp.value = '';
  playSound('pop');
  saveData();
}

function toggleProjectStep(projectId, stepId) {
  const p = data.projects.find(x => x.id === projectId);
  if (!p || !p.steps) return;
  const s = p.steps.find(x => x.id === stepId);
  if (!s) return;
  s.done = !s.done;
  recalcProjectProgress(p);
  playSound(s.done && p.progress === 100 ? 'coin' : 'pop');
  saveData();
}

function deleteProjectStep(projectId, stepId) {
  const p = data.projects.find(x => x.id === projectId);
  if (!p || !p.steps) return;
  p.steps = p.steps.filter(x => x.id !== stepId);
  recalcProjectProgress(p);
  saveData();
}

// --- SADE BÜTÇE, BAĞLI KASA & SABİT AYLIK GİDERLER ---
function calcMonthBudget(monthKey) {
  const todayMonthKey = getDateKey().slice(0, 7);
  const monthTxs = data.transactions.filter(tx => (tx.month || todayMonthKey) === monthKey);
  const extraIn = monthTxs.filter(tx => tx.type === 'in').reduce((s, tx) => s + tx.amount, 0);
  const txOut = monthTxs.filter(tx => tx.type === 'out').reduce((s, tx) => s + tx.amount, 0);
  const activeFixed = (data.fixedExpenses || []).filter(f => f.active !== false);
  const fixedOut = round2(activeFixed.reduce((s, f) => s + f.amount, 0));
  const baseIncome = Number(data.monthlyIncome) || 0;
  const totalIn = round2(baseIncome + extraIn);
  const monthOut = round2(txOut + fixedOut);
  return { monthTxs, activeFixed, fixedOut, baseIncome, totalIn, monthOut, remaining: round2(totalIn - monthOut) };
}

function populateCategorySelect() {
  const sel = document.getElementById('txCategory');
  if (sel) {
    const list = txMode === 'in' ? INCOME_CATS : EXPENSE_CATS;
    const current = sel.value;
    sel.innerHTML = list.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
    if (list.includes(current)) sel.value = current;
  }
  const fixedSel = document.getElementById('fixedCategory');
  if (fixedSel && fixedSel.options.length === 0) {
    fixedSel.innerHTML = EXPENSE_CATS.filter(c => c !== 'Birikim Aktarımı')
      .map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
  }
}

function setBudgetSub(sub) {
  budgetSubTab = sub === 'plan' ? 'plan' : 'tx';
  document.getElementById('budgetSubTx').classList.toggle('active', budgetSubTab === 'tx');
  document.getElementById('budgetSubPlan').classList.toggle('active', budgetSubTab === 'plan');
  document.getElementById('budgetTxPanel').hidden = budgetSubTab !== 'tx';
  document.getElementById('budgetPlanPanel').hidden = budgetSubTab !== 'plan';
}

function setTxMode(mode) {
  txMode = mode === 'in' ? 'in' : 'out';
  document.getElementById('txModeOut').classList.toggle('active', txMode === 'out');
  document.getElementById('txModeIn').classList.toggle('active', txMode === 'in');
  populateCategorySelect();
}

function openTxModal() {
  setTxMode('out');
  document.getElementById('txAmount').value = '';
  document.getElementById('txTitle').value = '';
  document.getElementById('txModal').classList.add('open');
  setTimeout(() => document.getElementById('txAmount').focus(), 100);
}

function openFixedModal() {
  populateCategorySelect();
  document.getElementById('fixedTitle').value = '';
  document.getElementById('fixedAmount').value = '';
  document.getElementById('fixedModal').classList.add('open');
  setTimeout(() => document.getElementById('fixedTitle').focus(), 100);
}

function addFixedExpense() {
  const category = document.getElementById('fixedCategory').value || 'Fatura (Elektrik/Su/İnt)';
  const title = document.getElementById('fixedTitle').value.trim();
  const amount = parseFloat(document.getElementById('fixedAmount').value);
  if (!title || !Number.isFinite(amount) || amount <= 0) return showToast('Gider adı ve aylık tutarını gir.');
  data.fixedExpenses.push({ id: Date.now(), title, amount: round2(amount), category, active: true });
  closeModal('fixedModal');
  budgetAnimPending = true;
  playSound('cashOut');
  saveData();
  showToast(`Sabit gider eklendi: ${title}`);
}

function toggleFixedExpense(id) {
  const f = data.fixedExpenses.find(x => x.id === id);
  if (!f) return;
  f.active = f.active === false;
  budgetAnimPending = true;
  playSound('pop');
  saveData();
}

function deleteFixedExpense(id) {
  if (!confirm('Bu sabit aylık gider silinsin mi?')) return;
  data.fixedExpenses = data.fixedExpenses.filter(f => f.id !== id);
  budgetAnimPending = true;
  saveData();
}

function openGoalAddModal() {
  document.getElementById('goalName').value = '';
  document.getElementById('goalTarget').value = '';
  document.getElementById('goalAddModal').classList.add('open');
  setTimeout(() => document.getElementById('goalName').focus(), 100);
}

function openIncomeModal() {
  document.getElementById('monthlyIncomeInput').value = data.monthlyIncome || '';
  document.getElementById('incomeModal').classList.add('open');
  setTimeout(() => document.getElementById('monthlyIncomeInput').focus(), 100);
}

function saveMonthlyIncome() {
  const val = parseFloat(document.getElementById('monthlyIncomeInput').value);
  if (!Number.isFinite(val) || val < 0) return showToast('Geçerli bir tutar gir.');
  data.monthlyIncome = round2(val);
  closeModal('incomeModal');
  budgetAnimPending = true;
  playSound('cashIn');
  saveData();
  showToast('Aylık gelir güncellendi.');
}

function addGoal() {
  const name = document.getElementById('goalName').value.trim();
  const target = parseFloat(document.getElementById('goalTarget').value);
  if (!name || !Number.isFinite(target) || target <= 0) return showToast('Hedef adı ve tutarını gir.');
  data.goals.push({ id: Date.now(), name, saved: 0, target: round2(target) });
  closeModal('goalAddModal');
  playSound('pop');
  saveData();
  showToast(`Hedef oluşturuldu: ${name}`);
}

function setGoalMode(mode) {
  goalModalMode = mode === 'sub' ? 'sub' : 'add';
  document.getElementById('goalModeAdd').classList.toggle('active', goalModalMode === 'add');
  document.getElementById('goalModeSub').classList.toggle('active', goalModalMode === 'sub');
  document.getElementById('moneyLinkCashLabel').textContent =
    goalModalMode === 'add' ? 'Kalan bütçeden düş' : 'Kalan bütçeye geri ekle';
}

function openMoneyModal(id) {
  activeGoalId = id;
  const g = data.goals.find(x => x.id === id);
  document.getElementById('moneyModalTitle').textContent = g ? `${g.name} (${data.settings.currency})` : 'Birikim İşlemi';
  document.getElementById('moneyDeltaInput').value = '';
  document.getElementById('moneyLinkCash').checked = true;
  setGoalMode('add');
  document.getElementById('moneyModal').classList.add('open');
  setTimeout(() => document.getElementById('moneyDeltaInput').focus(), 100);
}

function confirmAddMoney() {
  const raw = parseFloat(document.getElementById('moneyDeltaInput').value);
  if (!Number.isFinite(raw) || raw === 0 || activeGoalId == null) return showToast('Geçerli bir tutar gir.');
  const g = data.goals.find(x => x.id === activeGoalId);
  if (!g) return;

  const amount = round2(Math.abs(raw));
  const mode = raw < 0 ? 'sub' : goalModalMode;
  const linkCash = document.getElementById('moneyLinkCash').checked;
  const dateStr = parseDateKey(selectedDate).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' });
  const monthKey = selectedDate.slice(0, 7);

  budgetAnimPending = true;
  if (mode === 'add') {
    g.saved = round2(g.saved + amount);
    if (linkCash) {
      data.transactions.unshift({
        id: Date.now(),
        title: `${g.name} birikimi`,
        amount,
        type: 'out',
        category: 'Birikim Aktarımı',
        date: dateStr,
        month: monthKey
      });
    }
    playSound('cashIn');
    showToast(`${g.name} hedefine +${fmtNum(amount)} ${data.settings.currency} eklendi!`);
  } else {
    const deducted = round2(Math.min(g.saved, amount));
    if (deducted <= 0) return showToast('Bu hedefte çıkarılacak bakiye yok.');
    g.saved = round2(g.saved - deducted);
    if (linkCash) {
      data.transactions.unshift({
        id: Date.now(),
        title: `${g.name} çekimi`,
        amount: deducted,
        type: 'in',
        category: 'Birikimden Çekim',
        date: dateStr,
        month: monthKey
      });
    }
    playSound('cashOut');
    showToast(`${g.name} hedefinden -${fmtNum(deducted)} ${data.settings.currency} çıkarıldı.`);
  }

  closeModal('moneyModal');
  saveData();
}

function deleteGoal(id) {
  if (!confirm('Bu birikim hedefi silinsin mi?')) return;
  data.goals = data.goals.filter(x => x.id !== id);
  saveData();
}

function addTx() {
  const cat = document.getElementById('txCategory').value || 'Diğer';
  const titleInput = document.getElementById('txTitle').value.trim();
  const title = titleInput || cat;
  const amount = parseFloat(document.getElementById('txAmount').value);
  if (!Number.isFinite(amount) || amount <= 0) return showToast('Geçerli bir tutar gir.');
  const dateStr = parseDateKey(selectedDate).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' });
  data.transactions.unshift({
    id: Date.now(),
    title,
    amount: round2(amount),
    type: txMode,
    category: cat,
    date: dateStr,
    month: selectedDate.slice(0, 7)
  });
  closeModal('txModal');
  budgetAnimPending = true;
  playSound(txMode === 'in' ? 'cashIn' : 'cashOut');
  saveData();
  showToast(txMode === 'in' ? `+${fmtNum(amount)} ${data.settings.currency} gelir eklendi.` : `-${fmtNum(amount)} ${data.settings.currency} harcama düşüldü.`);
}

function deleteTx(id) {
  budgetAnimPending = true;
  data.transactions = data.transactions.filter(x => x.id !== id);
  saveData();
}

// --- AYARLAR & YEDEK ---
function openSettings() {
  document.getElementById('setWaterGoal').value = data.settings.waterGoal;
  document.getElementById('setCalGoal').value = data.settings.calGoal;
  document.getElementById('setProtGoal').value = data.settings.protGoal;
  document.getElementById('setCurrency').value = data.settings.currency;
  document.getElementById('setSound').checked = data.settings.sound !== false;
  document.getElementById('settingsModal').classList.add('open');
}

function saveSettings() {
  data.settings.waterGoal = Math.max(1, parseInt(document.getElementById('setWaterGoal').value, 10) || 10);
  data.settings.calGoal = Math.max(500, parseInt(document.getElementById('setCalGoal').value, 10) || 2200);
  data.settings.protGoal = Math.max(20, parseInt(document.getElementById('setProtGoal').value, 10) || 130);
  data.settings.currency = document.getElementById('setCurrency').value;
  data.settings.sound = document.getElementById('setSound').checked;
  closeModal('settingsModal');
  saveData();
  showToast('Ayarlar kaydedildi.');
}

function exportBackup() {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `kflow-yedek-${getDateKey()}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast('Yedek dosyası indirildi.');
}

async function importBackup(e) {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  if (file.size > 8 * 1024 ** 2) return showToast('8 MB veya daha küçük yedek seç.');
  try {
    const next = validateData(JSON.parse(await file.text()));
    if (!confirm('Mevcut KFlow kayıtları bu yedekle değiştirilsin mi?')) return;
    localStorage.setItem(V2_KEY, JSON.stringify(next));
    data = next;
    storageBlocked = false;
    document.getElementById('saveWarning').hidden = true;
    closeModal('settingsModal');
    renderAll();
    showToast('Yedek geri yüklendi.');
  } catch {
    showToast('Yedek yüklenemedi. Mevcut kayıtlar korundu.');
  }
}

// --- TAM EKRAN KFLOW AI SOHBET ---
function syncSharePill() {
  const checked = document.getElementById('shareDay').checked;
  document.getElementById('shareDayPill').classList.toggle('active', checked);
}

function clearChat() {
  aiHistory = [];
  const box = document.getElementById('chatBox');
  box.querySelectorAll('.msg').forEach(m => m.remove());
  document.getElementById('aiWelcome').hidden = false;
  showToast('Yeni sohbet başlatıldı.');
}

function addChatMsg(text, sender, isTyping = false) {
  document.getElementById('aiWelcome').hidden = true;
  const box = document.getElementById('chatBox');
  const div = document.createElement('div');
  div.className = 'msg ' + sender;
  if (isTyping) {
    div.innerHTML = '<span class="typing-dots"><span></span><span></span><span></span></span>';
  } else {
    div.textContent = text;
  }
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
  return div;
}

function quickAsk(promptText, enableDataShare = false) {
  if (enableDataShare) {
    document.getElementById('shareDay').checked = true;
    syncSharePill();
  }
  document.getElementById('aiInput').value = promptText;
  sendToAI();
}

async function sendToAI() {
  const inp = document.getElementById('aiInput');
  const question = inp.value.trim();
  const btn = document.getElementById('aiSendBtn');
  if (!question || btn.disabled) return;

  addChatMsg(question, 'user');
  inp.value = '';
  btn.disabled = true;
  const loadingMsg = addChatMsg('', 'bot', true);

  const day = getDay();
  const activeRoutines = getActiveRoutines(selectedDate);
  const summary = document.getElementById('shareDay').checked ? {
    date: selectedDate,
    water: day.water,
    waterGoal: data.settings.waterGoal,
    calories: day.calories,
    calGoal: data.settings.calGoal,
    protein: day.protein,
    protGoal: data.settings.protGoal,
    completed: day.tasks.filter(t => t.done).length + day.doneRoutines.filter(id => activeRoutines.some(r => r.id === id)).length,
    totalTasks: day.tasks.length + activeRoutines.length
  } : {};

  const box = document.getElementById('chatBox');
  try {
    const res = await fetch('/api/ai', {
      signal: AbortSignal.timeout(25000),
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode: 'chat', question, summary, history: aiHistory.slice(-6) })
    });
    if (!res.headers.get('content-type')?.includes('application/json')) {
      throw new Error('AI bağlantısı hazır değil. Diğer sekmeleri kullanabilirsin.');
    }
    const json = await res.json();
    if (!res.ok || json.error) throw new Error(json.error || 'AI yanıt vermedi.');

    loadingMsg.textContent = json.reply;
    aiHistory.push({ role: 'user', text: question }, { role: 'model', text: json.reply });
    if (aiHistory.length > 12) aiHistory = aiHistory.slice(-12);
  } catch (err) {
    loadingMsg.textContent = err.name === 'TimeoutError' ? 'Yanıt gecikti. Biraz sonra tekrar dene.' : err.message;
  } finally {
    box.scrollTop = box.scrollHeight;
    btn.disabled = false;
  }
}

// --- EKRANI ÇİZ ---
function renderAll() {
  applyTheme();
  const day = getDay();
  const cur = data.settings.currency || '€';
  const todayKey = getDateKey();

  const dObj = parseDateKey(selectedDate);
  const label = dObj.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', weekday: 'short' });
  const isToday = selectedDate === todayKey;
  document.getElementById('selectedDateLabel').textContent = isToday ? `Bugün · ${label}` : label;
  document.getElementById('jumpTodayBtn').hidden = isToday;
  document.getElementById('streakCount').textContent = calcStreak();

  renderWeekStrip();

  const screen = document.querySelector('.screen.active').id;
  if (screen === 'today') renderToday(day, cur);
  if (screen === 'fitness') renderFitness(day);
  if (screen === 'growth') renderGrowth();
  if (screen === 'budget') renderBudget(cur);
}

let previousTasks = null;

function renderToday(day, cur) {
  const wkCard = document.getElementById('weeklySummaryCard');
  wkCard.hidden = !weeklySummaryOpen;
  if (weeklySummaryOpen) {
    const wk = calcWeeklyStats();
    document.getElementById('wkWorkouts').textContent = `${wk.workoutsCount} seans`;
    document.getElementById('wkAvgCal').textContent = wk.avgCal > 0 ? `${wk.avgCal} kcal` : '—';
    document.getElementById('wkFocus').textContent = fmtMinutes(wk.focusSum);
    document.getElementById('wkBudgetPct').textContent = `%${wk.budgetPct}`;
  }

  const score = calcDayScore(selectedDate);
  animateNumber(document.getElementById('dailyPercent'), score, v => `${Math.round(v)}%`, { duration: 650 });
  const ring = document.getElementById('dailyRingCircle');
  if (ring) {
    ring.style.strokeDasharray = String(RING_CIRC);
    ring.style.strokeDashoffset = String(RING_CIRC * (1 - score / 100));
    ring.style.stroke = score >= 100 ? 'var(--green)' : (score >= 50 ? 'var(--primary)' : (score > 0 ? 'var(--amber)' : 'var(--primary)'));
  }

  const activeRoutines = getActiveRoutines(selectedDate);
  const totalTasks = activeRoutines.length + day.tasks.length;
  const doneTasks = day.doneRoutines.filter(id => activeRoutines.some(r => r.id === id)).length + day.tasks.filter(t => t.done).length;
  document.getElementById('heroTasks').textContent = `${doneTasks}/${totalTasks}`;
  document.getElementById('heroWater').textContent = `${day.water}/${data.settings.waterGoal}`;
  document.getElementById('heroCal').textContent = `${day.calories} kcal`;

  document.getElementById('waterVal').textContent = day.water;
  document.getElementById('waterGoalBadge').textContent = `/ ${data.settings.waterGoal}`;
  document.getElementById('waterBar').style.width = Math.min(100, (day.water / data.settings.waterGoal) * 100) + '%';

  const remCal = data.settings.calGoal - day.calories;
  const calEl = document.getElementById('cockpitCal');
  calEl.textContent = remCal >= 0 ? String(remCal) : `+${Math.abs(remCal)}`;
  calEl.style.color = remCal >= 0 ? 'var(--text)' : 'var(--amber)';
  document.getElementById('cockpitCalSub').textContent = remCal >= 0 ? 'kalan kcal' : 'hedef üzeri';
  document.getElementById('cockpitCalBar').style.width = Math.min(100, (day.calories / data.settings.calGoal) * 100) + '%';
  document.getElementById('cockpitProt').textContent = `${day.protein} / ${data.settings.protGoal}g protein`;

  const bud = calcMonthBudget(selectedDate.slice(0, 7));
  const budEl = document.getElementById('cockpitBudget');
  budEl.textContent = `${fmtNum(bud.remaining)} ${cur}`;
  budEl.style.color = bud.remaining < 0 ? 'var(--red)' : 'var(--text)';
  document.getElementById('cockpitSpent').textContent = `${fmtNum(bud.monthOut)} ${cur} harcandı`;

  document.getElementById('cockpitFocus').textContent = fmtMinutes(day.focusMinutes || 0);
  document.getElementById('cockpitProjects').textContent = `${data.projects.length} aktif proje`;

  const hasPending = day.tasks.some(t => !t.done);
  document.getElementById('carryOverBtn').hidden = !hasPending;

  const taskList = document.getElementById('taskList');
  const routineHtml = activeRoutines.map(r => {
    const done = day.doneRoutines.includes(r.id);
    return `
      <div class="list-item">
        <label class="task-main ${done ? 'done' : ''}">
          <input type="checkbox" ${done ? 'checked' : ''} data-change="toggleRoutineDone" data-id="${r.id}">
          <div class="task-text-wrap">
            <span class="task-text">${esc(r.text)}</span>
            <div class="task-badges">
              <span class="badge badge-routine">${ICONS.repeat} ${esc(getRoutineBadgeText(r))}</span>
              ${r.time ? `<span class="badge badge-time">${ICONS.clock} ${esc(r.time)}</span>` : ''}
            </div>
          </div>
        </label>
        <div class="row-actions">
          <button type="button" class="mini-icon-btn danger" title="Rutini Sil" aria-label="Rutini Sil" data-click="deleteRoutine" data-id="${r.id}">${ICONS.trash}</button>
        </div>
      </div>
    `;
  }).join('');

  const tasksHtml = day.tasks.map(t => `
    <div class="list-item">
      <label class="task-main ${t.done ? 'done' : ''}">
        <input type="checkbox" ${t.done ? 'checked' : ''} data-change="toggleTaskDone" data-id="${t.id}">
        <div class="task-text-wrap">
          <span class="task-text">${esc(t.text)}</span>
          ${t.time ? `<div class="task-badges"><span class="badge badge-time">${ICONS.clock} ${esc(t.time)}</span></div>` : ''}
        </div>
      </label>
      <div class="row-actions">
        <button type="button" class="mini-icon-btn danger" title="Görevi Sil" aria-label="Görevi Sil" data-click="deleteTask" data-id="${t.id}">${ICONS.trash}</button>
      </div>
    </div>
  `).join('');

  const markup = (routineHtml + tasksHtml) || '<div class="empty-msg">Bu gün için görev veya zamanlı rutin yok.</div>';
  if (markup !== previousTasks) {
    taskList.innerHTML = markup;
    previousTasks = markup;
  }
}

function renderFitness(day) {
  document.getElementById('fitSubNutrition').classList.toggle('active', fitnessSubTab === 'nutrition');
  document.getElementById('fitSubWorkout').classList.toggle('active', fitnessSubTab === 'workout');
  document.getElementById('fitnessNutritionPanel').hidden = fitnessSubTab !== 'nutrition';
  document.getElementById('fitnessWorkoutPanel').hidden = fitnessSubTab !== 'workout';

  if (fitnessSubTab === 'nutrition') {
    document.getElementById('macroGoalLabel').textContent = `${data.settings.calGoal} kcal / ${data.settings.protGoal}g`;
    animateNumber(document.getElementById('calVal'), day.calories, v => String(Math.round(v)), { duration: 750 });
    animateNumber(document.getElementById('protVal'), day.protein, v => String(Math.round(v)), { duration: 750 });
    document.getElementById('calBar').style.width = Math.min(100, (day.calories / data.settings.calGoal) * 100) + '%';
    document.getElementById('protBar').style.width = Math.min(100, (day.protein / data.settings.protGoal) * 100) + '%';

    const mealList = document.getElementById('mealList');
    mealList.innerHTML = day.meals.length === 0 ? '' : day.meals.map(m => {
      const isFav = data.favMeals.some(f => f.name.toLowerCase() === m.name.toLowerCase() && f.cal === m.cal);
      return `
        <div class="list-item" style="padding:7px 0;">
          <div style="font-size:13px; min-width:0;">
            <strong>${esc(m.name)}</strong>
            <span style="color:var(--muted); margin-left:6px;">${m.cal} kcal · ${m.prot}g</span>
          </div>
          <div class="row-actions">
            <button type="button" class="mini-icon-btn ${isFav ? 'starred' : ''}" title="Sık yediklerime ekle" aria-label="Favori" data-click="toggleFavMeal" data-id="${m.id}">${isFav ? ICONS.starFill : ICONS.star}</button>
            <button type="button" class="mini-icon-btn danger" aria-label="Öğünü sil" data-click="deleteMeal" data-id="${m.id}">${ICONS.x}</button>
          </div>
        </div>
      `;
    }).join('');

    const favCard = document.getElementById('favMealsCard');
    if (data.favMeals.length === 0) {
      favCard.hidden = true;
    } else {
      favCard.hidden = false;
      document.getElementById('favMealList').innerHTML = data.favMeals.map(f => `
        <div class="fav-chip">
          <button type="button" class="fav-chip-add" data-click="addFavMeal" data-id="${f.id}">+ ${esc(f.name)} <span>${f.cal} kcal · ${f.prot}g</span></button>
          <button type="button" class="fav-chip-rm" aria-label="Favoriden çıkar" data-click="deleteFavMeal" data-id="${f.id}">${ICONS.x}</button>
        </div>
      `).join('');
    }
  } else {
    renderWorkoutPanel(day);
  }
}

function renderWorkoutPanel(day) {
  document.querySelectorAll('#workoutDayTabs .day-chip').forEach(b => {
    b.classList.toggle('active', Number(b.dataset.day) === selectedWorkoutDay);
  });

  const key = String(selectedWorkoutDay);
  const slot = data.workoutPlan[key] || { title: '', exercises: [] };
  const titleInp = document.getElementById('workoutDayTitle');
  if (document.activeElement !== titleInp) titleInp.value = slot.title || '';

  const exList = document.getElementById('workoutExerciseList');
  exList.innerHTML = slot.exercises.length === 0
    ? '<div class="empty-msg">Bu gün için hareket eklenmedi (dinlenme günü olabilir).</div>'
    : slot.exercises.map(ex => {
      const done = day.doneExercises.includes(ex.id);
      return `
        <div class="list-item">
          <label class="task-main ${done ? 'done' : ''}">
            <input type="checkbox" ${done ? 'checked' : ''} data-change="toggleExerciseDone" data-id="${ex.id}">
            <span class="task-text">${esc(ex.text)}</span>
          </label>
          <button type="button" class="mini-icon-btn danger" aria-label="Hareketi sil" data-click="deleteWorkoutExercise" data-id="${ex.id}">${ICONS.x}</button>
        </div>
      `;
    }).join('');

  updateRestTimerUI();

  document.getElementById('weightDisplay').textContent = data.weight ? `${data.weight} kg` : '-- kg';
  const chart = document.getElementById('weightChart');
  const recent = data.weightHistory.slice(-7);
  if (recent.length === 0) {
    chart.style.display = 'none';
  } else {
    chart.style.display = 'grid';
    const vals = recent.map(r => Number(r.weight));
    const min = Math.min(...vals);
    const max = Math.max(...vals);
    const span = Math.max(1, max - min);
    chart.innerHTML = recent.map(r => {
      const pct = max === min ? 65 : Math.round(25 + ((Number(r.weight) - min) / span) * 70);
      const shortDate = parseDateKey(r.date).toLocaleDateString('tr-TR', { day: 'numeric', month: 'numeric' });
      return `
        <div class="weight-col">
          <span class="weight-val">${r.weight}</span>
          <div class="weight-bar-wrap"><div class="weight-bar" style="height:${pct}%;"></div></div>
          <span class="weight-date">${shortDate}</span>
        </div>
      `;
    }).join('');
  }

  const workoutList = document.getElementById('workoutList');
  workoutList.innerHTML = data.workouts.length === 0 ? '<div class="empty-msg">Henüz antrenman kaydı yok.</div>' : data.workouts.map(w => `
    <div class="list-item">
      <div>
        <div style="font-size:14px;">${esc(w.text)}</div>
        <div style="font-size:11px; color:var(--muted);">${esc(w.date)}</div>
      </div>
      <button type="button" class="mini-icon-btn danger" aria-label="Antrenmanı sil" data-click="deleteWorkout" data-id="${w.id}">${ICONS.trash}</button>
    </div>
  `).join('');
}

function renderGrowth() {
  const totalFocus = Object.values(data.days).reduce((sum, d) => sum + (d.focusMinutes || 0), 0);
  document.getElementById('totalFocusBadge').textContent = fmtMinutes(totalFocus);
  updateTimerUI();

  const projectList = document.getElementById('projectList');
  if (data.projects.length === 0) {
    projectList.innerHTML = '<div class="card"><div class="empty-msg">Henüz proje eklenmedi. Aşağıdan ilk hedefini oluştur.</div></div>';
    return;
  }

  projectList.innerHTML = data.projects.map(p => {
    const steps = p.steps || [];
    const doneCount = steps.filter(s => s.done).length;
    const pct = steps.length > 0 ? Math.round((doneCount / steps.length) * 100) : (p.progress || 0);
    const isFocused = timerProjectId === p.id;
    const meta = steps.length > 0
      ? `${doneCount}/${steps.length} adım (%${pct}) · ${fmtMinutes(p.focusMinutes || 0)}`
      : `%${pct} · ${fmtMinutes(p.focusMinutes || 0)}`;

    const stepsHtml = steps.length === 0
      ? '<div style="font-size:12px; color:var(--muted); padding:6px 0;">Alt adım ekleyerek gerçek ilerlemeni takip et.</div>'
      : steps.map(s => `
        <div class="step-item">
          <label class="step-main ${s.done ? 'done' : ''}">
            <input type="checkbox" ${s.done ? 'checked' : ''} data-change="toggleProjectStep" data-pid="${p.id}" data-sid="${s.id}">
            <span class="step-text">${esc(s.text)}</span>
          </label>
          <button type="button" class="mini-icon-btn danger" aria-label="Adımı sil" data-click="deleteProjectStep" data-pid="${p.id}" data-sid="${s.id}">${ICONS.x}</button>
        </div>
      `).join('');

    return `
      <div class="card">
        <div class="project-head">
          <div style="min-width:0;">
            <div class="project-title">${esc(p.name)}</div>
            <div class="project-meta">${meta}</div>
          </div>
          <div class="project-actions">
            <button type="button" class="project-focus-btn ${isFocused ? 'active' : ''}" data-click="selectFocusProject" data-id="${p.id}">${isFocused ? 'Seçili' : 'Odaklan'}</button>
            <button type="button" class="mini-icon-btn danger" aria-label="Projeyi sil" data-click="deleteProject" data-id="${p.id}">${ICONS.trash}</button>
          </div>
        </div>
        <div class="progress-wrap"><div class="progress-fill" style="width:${pct}%; background:var(--coral);"></div></div>
        <div class="step-list">${stepsHtml}</div>
        <div class="step-add-row">
          <input type="text" id="stepInput-${p.id}" placeholder="Alt adım ekle..." data-keydown="addProjectStep" data-pid="${p.id}">
          <button type="button" class="btn btn-ghost btn-sm" data-click="addProjectStep" data-pid="${p.id}">Ekle</button>
        </div>
      </div>
    `;
  }).join('');
}

function renderBudget(cur) {
  populateCategorySelect();
  setBudgetSub(budgetSubTab);

  const dObj = parseDateKey(selectedDate);
  const monthKey = selectedDate.slice(0, 7);
  const monthLabel = dObj.toLocaleDateString('tr-TR', { month: 'long' });
  document.getElementById('budgetMonthLabel').textContent = monthLabel.charAt(0).toUpperCase() + monthLabel.slice(1);

  const { monthTxs, activeFixed, fixedOut, totalIn, monthOut, remaining } = calcMonthBudget(monthKey);
  const totalSaved = round2(data.goals.reduce((sum, g) => sum + g.saved, 0));

  const dur = budgetAnimPending ? 1100 : 650;
  budgetAnimPending = false;

  const remEl = document.getElementById('remainingBudget');
  remEl.classList.toggle('negative', remaining < 0);
  animateNumber(remEl, remaining, v => `${fmtNum(v)} ${cur}`, { duration: dur });
  animateNumber(document.getElementById('monthlyIncomeVal'), totalIn, v => `${fmtNum(v)} ${cur}`, { duration: dur });
  animateNumber(document.getElementById('monthSpentVal'), monthOut, v => `${fmtNum(v)} ${cur}`, { duration: dur });
  animateNumber(document.getElementById('totalSaved'), totalSaved, v => `${fmtNum(v)} ${cur}`, { duration: dur });

  const spendPct = totalIn > 0 ? Math.min(100, Math.round((monthOut / totalIn) * 100)) : (monthOut > 0 ? 100 : 0);
  const spendBar = document.getElementById('budgetSpendBar');
  spendBar.style.width = `${spendPct}%`;
  spendBar.style.background = spendPct >= 85 ? 'var(--red)' : (spendPct >= 60 ? 'var(--amber)' : 'var(--green)');

  // Kategori Dağılımı (İşlemler + Aktif Sabit Giderler)
  const catTotals = {};
  for (const tx of monthTxs) {
    if (tx.type !== 'out') continue;
    const cat = tx.category || 'Diğer';
    catTotals[cat] = round2((catTotals[cat] || 0) + tx.amount);
  }
  for (const f of activeFixed) {
    const cat = f.category || 'Diğer';
    catTotals[cat] = round2((catTotals[cat] || 0) + f.amount);
  }
  const catEntries = Object.entries(catTotals).sort((a, b) => b[1] - a[1]);
  const catCard = document.getElementById('categoryCard');
  if (catEntries.length === 0) {
    catCard.hidden = true;
  } else {
    catCard.hidden = false;
    document.getElementById('categoryBreakdown').innerHTML = catEntries.map(([cat, val]) => {
      const pct = monthOut > 0 ? Math.round((val / monthOut) * 100) : 0;
      const color = CAT_COLORS[cat] || 'var(--primary)';
      return `
        <div class="cat-item">
          <div class="cat-head">
            <span class="cat-name">${esc(cat)}</span>
            <span class="cat-val">${fmtNum(val)} ${cur} (%${pct})</span>
          </div>
          <div class="cat-bar-track">
            <div class="cat-bar-fill" style="width:${pct}%; background:${color};"></div>
          </div>
        </div>
      `;
    }).join('');
  }

  // Son Hareketler
  document.getElementById('txCountLabel').textContent = `${monthTxs.length} işlem`;
  const txList = document.getElementById('txList');
  txList.innerHTML = monthTxs.length === 0 ? '<div class="empty-msg">Bu ay için harcama veya gelir kaydı yok.</div>' : monthTxs.map(tx => `
    <div class="list-item">
      <div style="min-width:0;">
        <div style="font-size:13.5px; font-weight:600; word-break:break-word;">${esc(tx.title)}</div>
        <div style="font-size:11px; color:var(--muted); margin-top:2px;">
          ${tx.category ? `<span class="tx-cat-badge">${esc(tx.category)}</span>` : ''}${esc(tx.date)}
        </div>
      </div>
      <div style="display:flex; align-items:center; gap:6px; flex-shrink:0;">
        <strong style="font-size:14px; color:${tx.type === 'in' ? 'var(--green)' : 'var(--red)'};">
          ${tx.type === 'in' ? '+' : '−'}${fmtNum(tx.amount)} ${cur}
        </strong>
        <button type="button" class="mini-icon-btn danger" aria-label="İşlemi sil" data-click="deleteTx" data-id="${tx.id}">${ICONS.x}</button>
      </div>
    </div>
  `).join('');

  // Sabit Aylık Giderler
  document.getElementById('fixedTotalLabel').textContent = `${fmtNum(fixedOut)} ${cur}`;
  const fixedList = document.getElementById('fixedList');
  fixedList.innerHTML = data.fixedExpenses.length === 0
    ? '<div class="empty-msg">Henüz sabit gider yok. Sağ üstteki + Sabit ile ekleyebilirsin.</div>'
    : data.fixedExpenses.map(f => {
      const active = f.active !== false;
      return `
        <div class="list-item ${active ? '' : 'paused'}">
          <label class="task-main">
            <input type="checkbox" ${active ? 'checked' : ''} data-change="toggleFixedExpense" data-id="${f.id}">
            <div class="task-text-wrap">
              <span class="task-text">${esc(f.title)}</span>
              <div style="font-size:11px; color:var(--muted);">${esc(f.category || 'Diğer')}${active ? ' · Her ay aktif' : ' · Duraklatıldı'}</div>
            </div>
          </label>
          <div class="row-actions">
            <strong style="font-size:13.5px; color:${active ? 'var(--red)' : 'var(--muted)'}; margin-right:2px;">−${fmtNum(f.amount)} ${cur}</strong>
            <button type="button" class="mini-icon-btn danger" aria-label="Sabit gideri sil" data-click="deleteFixedExpense" data-id="${f.id}">${ICONS.trash}</button>
          </div>
        </div>
      `;
    }).join('');

  // Birikim Hedefleri
  const goalList = document.getElementById('goalList');
  goalList.innerHTML = data.goals.length === 0
    ? '<div class="empty-msg">Henüz birikim hedefi yok. Sağ üstteki + Hedef ile ekleyebilirsin.</div>'
    : data.goals.map(g => {
      const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
      return `
        <div style="padding:12px 0; border-bottom:1px solid var(--border);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px; gap:8px;">
            <div style="min-width:0;">
              <strong style="font-size:14px;">${esc(g.name)}</strong>
              <div style="font-size:12px; color:var(--muted);">${fmtNum(g.saved)} ${cur} / ${fmtNum(g.target)} ${cur} (%${pct})</div>
            </div>
            <div style="display:flex; align-items:center; gap:6px; flex-shrink:0;">
              <button type="button" class="btn btn-amber btn-sm" data-click="openMoneyModal" data-id="${g.id}">± Para</button>
              <button type="button" class="mini-icon-btn danger" aria-label="Hedefi sil" data-click="deleteGoal" data-id="${g.id}">${ICONS.trash}</button>
            </div>
          </div>
          <div class="progress-wrap"><div class="progress-fill" style="width:${pct}%; background:var(--amber);"></div></div>
        </div>
      `;
    }).join('');
}

const controls = {
  toggleTheme: () => toggleTheme(),
  openSettings: () => openSettings(),
  toggleWeeklySummary: () => toggleWeeklySummary(),
  hideWeeklySummary: () => hideWeeklySummary(),
  askWeeklyReview: () => askWeeklyReview(),
  previousWeek: () => shiftDate(-7),
  nextWeek: () => shiftDate(7),
  openCalendar: () => openCalendar(),
  goToday: () => goToday(),
  jumpTab: el => jumpToTab(el.dataset.tab),
  removeWater: () => changeWater(-1),
  addWater: () => changeWater(1),
  changeRepeatType: () => changeRepeatType(),
  toggleWeekday: el => toggleWeekday(el),
  carryOverTasks: () => carryOverTasks(),
  addTask: () => addTask(),
  openProfile: () => openProfile(),
  openProfileFromSettings: () => { closeModal('settingsModal'); openProfile(); },
  profileBackdrop: (el, event) => { if (event.target === el) closeModal('profileModal'); },
  closeProfile: () => closeModal('profileModal'),
  updateProfilePreview: () => updateProfilePreview(),
  saveProfile: () => saveProfile(false),
  saveProfileAndAskAI: () => saveProfile(true),
  setFitnessSub: el => setFitnessSub(el.dataset.sub),
  handleMealPhoto: (el, event) => handleMealPhoto(event),
  clearMealPhoto: () => clearMealPhoto(),
  analyzeMeal: () => analyzeMeal(),
  addMacro: () => addMacro(),
  toggleFavMeal: el => toggleFavMeal(Number(el.dataset.id)),
  addFavMeal: el => addFavMeal(Number(el.dataset.id)),
  deleteFavMeal: el => deleteFavMeal(Number(el.dataset.id)),
  openPresetModal: () => openPresetModal(),
  presetBackdrop: (el, event) => { if (event.target === el) closeModal('presetModal'); },
  closePreset: () => closeModal('presetModal'),
  applyWorkoutPreset: el => applyWorkoutPreset(el.dataset.preset),
  selectWorkoutDay: el => selectWorkoutDay(Number(el.dataset.day)),
  saveWorkoutDayTitle: () => saveWorkoutDayTitle(),
  addWorkoutExercise: () => addWorkoutExercise(),
  toggleExerciseDone: el => toggleExerciseDone(Number(el.dataset.id)),
  deleteWorkoutExercise: el => deleteWorkoutExercise(Number(el.dataset.id)),
  completeDayWorkout: () => completeDayWorkout(),
  startRestTimer: el => startRestTimer(Number(el.dataset.sec)),
  stopRestTimer: () => stopRestTimer(),
  saveWeight: () => saveWeight(),
  addWorkout: () => addWorkout(),
  setTimerMode: el => setTimerMode(el.dataset.mode),
  toggleFocusTimer: () => toggleFocusTimer(),
  finishFocusTimer: () => finishFocusTimer(false),
  resetFocusTimer: () => resetFocusTimer(),
  selectFocusProject: el => selectFocusProject(Number(el.dataset.id)),
  addProject: () => addProject(),
  deleteProject: el => deleteProject(Number(el.dataset.id)),
  addProjectStep: el => addProjectStep(Number(el.dataset.pid)),
  toggleProjectStep: el => toggleProjectStep(Number(el.dataset.pid), Number(el.dataset.sid)),
  deleteProjectStep: el => deleteProjectStep(Number(el.dataset.pid), Number(el.dataset.sid)),
  setBudgetSub: el => setBudgetSub(el.dataset.sub),
  openTxModal: () => openTxModal(),
  txBackdrop: (el, event) => { if (event.target === el) closeModal('txModal'); },
  closeTxModal: () => closeModal('txModal'),
  openFixedModal: () => openFixedModal(),
  fixedBackdrop: (el, event) => { if (event.target === el) closeModal('fixedModal'); },
  closeFixedModal: () => closeModal('fixedModal'),
  addFixedExpense: () => addFixedExpense(),
  toggleFixedExpense: el => toggleFixedExpense(Number(el.dataset.id)),
  deleteFixedExpense: el => deleteFixedExpense(Number(el.dataset.id)),
  openGoalAddModal: () => openGoalAddModal(),
  goalAddBackdrop: (el, event) => { if (event.target === el) closeModal('goalAddModal'); },
  closeGoalAddModal: () => closeModal('goalAddModal'),
  openIncomeModal: () => openIncomeModal(),
  incomeBackdrop: (el, event) => { if (event.target === el) closeModal('incomeModal'); },
  closeIncome: () => closeModal('incomeModal'),
  saveMonthlyIncome: () => saveMonthlyIncome(),
  setTxMode: el => setTxMode(el.dataset.mode),
  addGoal: () => addGoal(),
  addTx: () => addTx(),
  setGoalMode: el => setGoalMode(el.dataset.mode),
  askDay: () => quickAsk('Seçili günün verilerine bakıp kısa bir analiz ve tavsiye ver.', true),
  askMeal: () => quickAsk('Yüksek proteinli, pratik ve sağlıklı bir öğün fikri ver.'),
  askFocus: () => quickAsk('Bu hafta için kolay uygulanabilir, net bir odak planı öner.'),
  sendToAI: () => sendToAI(),
  clearChat: () => clearChat(),
  toggleShareDay: () => syncSharePill(),
  showToday: el => openTab('today', el),
  showFitness: el => openTab('fitness', el),
  showGrowth: el => openTab('growth', el),
  showBudget: el => openTab('budget', el),
  showAI: el => openTab('ai', el),
  calendarBackdrop: (el, event) => { if (event.target === el) closeModal('calendarModal'); },
  previousMonth: () => shiftCalMonth(-1),
  nextMonth: () => shiftCalMonth(1),
  calendarToday: () => { goToday(); closeModal('calendarModal'); },
  settingsBackdrop: (el, event) => { if (event.target === el) closeModal('settingsModal'); },
  closeSettings: () => closeModal('settingsModal'),
  saveSettings: () => saveSettings(),
  exportBackup: () => exportBackup(),
  importBackup: (el, event) => importBackup(event),
  moneyBackdrop: (el, event) => { if (event.target === el) closeModal('moneyModal'); },
  closeMoney: () => closeModal('moneyModal'),
  confirmAddMoney: () => confirmAddMoney(),
  toggleRoutineDone: el => toggleRoutineDone(Number(el.dataset.id)),
  deleteRoutine: el => deleteRoutine(Number(el.dataset.id)),
  toggleTaskDone: el => toggleTaskDone(Number(el.dataset.id)),
  deleteTask: el => deleteTask(Number(el.dataset.id)),
  deleteMeal: el => deleteMeal(Number(el.dataset.id)),
  deleteWorkout: el => deleteWorkout(Number(el.dataset.id)),
  deleteGoal: el => deleteGoal(Number(el.dataset.id)),
  deleteTx: el => deleteTx(Number(el.dataset.id)),
  openMoneyModal: el => openMoneyModal(Number(el.dataset.id)),
  confirmAiMeal: () => confirmAiMeal(),
  selectDay: el => selectCalendarDay(el.dataset.day)
};

for (const type of ['click', 'change', 'input', 'keydown']) {
  document.addEventListener(type, event => {
    if (type === 'keydown' && (event.key !== 'Enter' || event.isComposing)) return;
    const el = event.target.closest('[data-' + type + ']');
    if (el && Object.hasOwn(controls, el.dataset[type])) controls[el.dataset[type]](el, event);
  });
}

populateCategorySelect();
renderAll();