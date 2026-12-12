const V2_KEY = 'kflow_data_v2';
const V1_KEY = 'kflow_data_v1';

const ICONS = {
  repeat: '<svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>',
  clock: '<svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  bell: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M15 8h6"/><path d="M18 5v6"/><path d="M20.002 14.464a9 9 0 0 0 .738.863A1 1 0 0 1 20 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 8.75-5.332"/></svg>',
  trash: '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>',
  x: '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>'
};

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
  'Fatura (Elektrik/Su/İnt)': '#0ea5e9',
  'Market & Gıda': '#10b981',
  'Giyim & Ayakkabı': '#f97316',
  'Yeme & İçme': '#eab308',
  'Ulaşım': '#06b6d4',
  'Kira & Ev': '#6366f1',
  'Kişisel & Bakım': '#ec4899',
  'Eğlence': '#8b5cf6',
  'Birikim Aktarımı': '#f59e0b',
  'Diğer': '#94a3b8'
};

function esc(str) {
  return String(str).replace(/[&<>"']/g, s => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[s]));
}

function round2(n) {
  return Math.round((Number(n) || 0) * 100) / 100;
}

function fmtNum(n) {
  return round2(n).toLocaleString('tr-TR', { maximumFractionDigits: 2 });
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

// --- SES EFEKTLERİ (Web Audio API - harici dosya yok) ---
let audioCtx = null;
function playSound(kind) {
  if (data && data.settings && data.settings.sound === false) return;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime;

    const tone = (freq, start, dur, vol = 0.09, type = 'sine') => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(vol, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(start);
      osc.stop(start + dur + 0.02);
    };

    if (kind === 'coin') {
      tone(987.77, now, 0.11, 0.08, 'triangle');
      tone(1318.51, now + 0.075, 0.18, 0.09, 'triangle');
      tone(1760, now + 0.145, 0.22, 0.06, 'sine');
    } else if (kind === 'spend') {
      tone(440, now, 0.09, 0.06, 'sine');
      tone(330, now + 0.07, 0.14, 0.06, 'sine');
    } else if (kind === 'pop') {
      tone(660, now, 0.08, 0.05, 'sine');
    }
  } catch {}
}

// --- SAYI ANİMASYONU ---
const animState = new WeakMap();
function animateNumber(el, target, formatFn, forceFromZero = false) {
  if (!el) return;
  const end = round2(target);
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const prev = animState.get(el);

  if (prev && prev.raf) cancelAnimationFrame(prev.raf);

  if (reduceMotion || (!forceFromZero && prev === undefined)) {
    el.textContent = formatFn(end);
    animState.set(el, { val: end, raf: null });
    return;
  }

  const start = forceFromZero ? 0 : (prev ? prev.val : end);
  if (start === end) {
    el.textContent = formatFn(end);
    return;
  }

  const dur = 420;
  const t0 = performance.now();
  el.classList.remove('num-pop');
  void el.offsetWidth;
  el.classList.add('num-pop');

  const step = (now) => {
    const p = Math.min(1, (now - t0) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    const cur = start + (end - start) * eased;
    el.textContent = formatFn(p < 1 ? cur : end);
    if (p < 1) {
      const raf = requestAnimationFrame(step);
      animState.set(el, { val: cur, raf });
    } else {
      animState.set(el, { val: end, raf: null });
    }
  };
  const raf = requestAnimationFrame(step);
  animState.set(el, { val: start, raf });
}

const defaultData = {
  settings: { theme: 'dark', waterGoal: 10, calGoal: 2200, protGoal: 130, currency: '€', sound: true },
  monthlyIncome: 0,
  routines: [
    { id: 101, text: 'Sabah yüz yıkama & bakım', time: '09:00' },
    { id: 102, text: 'İngilizce pratiği', time: '' },
    { id: 103, text: 'Akşam bakım rutini', time: '22:00' }
  ],
  days: {},
  weight: '',
  workouts: [],
  projects: [{ id: 1, name: 'İngilizce Gelişim', progress: 30 }],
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
    settings: { ...defaultData.settings, ...input.settings }
  };

  const cfg = value.settings;
  check(['€', '₺', '$', 'RSD'].includes(cfg.currency) && ['light', 'dark'].includes(cfg.theme));
  check(typeof cfg.sound === 'boolean');
  check(number(value.monthlyIncome) && value.monthlyIncome >= 0);
  for (const key of ['waterGoal', 'calGoal', 'protGoal']) check(number(cfg[key]) && cfg[key] > 0);
  rows(value.routines, { text: string, time });
  rows(value.workouts, { text: string, date: string });
  rows(value.projects, { name: string, progress: number });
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
    for (const numKey of ['water', 'calories', 'protein']) {
      day[numKey] ??= 0;
      check(number(day[numKey]));
    }
    rows(day.meals ??= [], { name: string, cal: number, prot: number });
    rows(day.tasks ??= [], { text: string, time, done: x => x == null || typeof x === 'boolean' });
    day.doneRoutines ??= [];
    check(Array.isArray(day.doneRoutines) && day.doneRoutines.every(id));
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
        meals: [],
        tasks: [],
        doneRoutines: []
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
let isRoutineMode = false;
let activeGoalId = null;
let goalModalMode = 'add';
let txMode = 'out';
let currentMealImageBase64 = null;
let lastAiMeal = null;
let aiHistory = [];

function getDay(key = selectedDate) {
  if (!data.days[key]) {
    data.days[key] = { water: 0, calories: 0, protein: 0, meals: [], tasks: [], doneRoutines: [] };
  }
  if (!data.days[key].meals) data.days[key].meals = [];
  if (!data.days[key].tasks) data.days[key].tasks = [];
  if (!data.days[key].doneRoutines) data.days[key].doneRoutines = [];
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
  document.getElementById('metaThemeColor').setAttribute('content', theme === 'dark' ? '#090e1a' : '#f4f7fb');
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
  btn.classList.add('active');
  document.querySelector('.app').classList.toggle('ai-mode', tabId === 'ai');
  if (tabId !== 'ai') window.scrollTo(0, 0);
  renderAll();
}

function closeModal(id) { document.getElementById(id).classList.remove('open'); }

// --- TARİH & TAKVİM ---
function shiftDate(delta) {
  const d = parseDateKey(selectedDate);
  d.setDate(d.getDate() + delta);
  selectedDate = getDateKey(d);
  renderAll();
}

function goToday() {
  selectedDate = getDateKey();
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
  const totalItems = data.routines.length + (day.tasks ? day.tasks.length : 0);
  const doneItems = (day.doneRoutines ? day.doneRoutines.filter(id => data.routines.some(r => r.id === id)).length : 0)
    + (day.tasks ? day.tasks.filter(t => t.done).length : 0);
  const taskRatio = totalItems > 0 ? doneItems / totalItems : 0;
  const waterGoal = Math.max(1, data.settings.waterGoal || 10);
  const waterRatio = Math.min(1, (day.water || 0) / waterGoal);
  if (doneItems === 0 && (day.water || 0) === 0) return 0;
  return Math.round(((taskRatio * 0.65) + (waterRatio * 0.35)) * 100);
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

// --- GÖREVLER & RUTİNLER ---
function toggleRoutineMode() {
  isRoutineMode = !isRoutineMode;
  document.getElementById('routineToggle').classList.toggle('active', isRoutineMode);
}

function addTask() {
  const inp = document.getElementById('newTaskInput');
  const timeInp = document.getElementById('newTaskTime');
  const text = inp.value.trim();
  if (!text) return;
  if (isRoutineMode) {
    data.routines.push({ id: Date.now(), text, time: timeInp.value || '' });
    showToast('Her gün tekrarlanan rutin eklendi.');
  } else {
    const day = getDay();
    day.tasks.push({ id: Date.now(), text, time: timeInp.value || '', done: false });
  }
  inp.value = '';
  timeInp.value = '';
  saveData();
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
  if (!confirm('Bu sabit rutin tüm günlerden kaldırılsın mı?')) return;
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

function exportAlarmICS(title, timeStr, isRoutine) {
  const cleanDate = selectedDate.replace(/-/g, '');
  const t = timeStr && timeStr.includes(':') ? timeStr.replace(':', '') + '00' : '090000';
  const safeTitle = String(title).replace(/\\/g, '\\\\').replace(/\r\n|[\r\n]/g, '\\n').replace(/[,;]/g, ch => '\\' + ch);
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const uid = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : String(Date.now());
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//KFlow//TR',
    'BEGIN:VEVENT',
    `UID:${uid}@kflow`,
    `DTSTAMP:${stamp}`,
    `SUMMARY:KFlow - ${safeTitle}`,
    `DTSTART:${cleanDate}T${t}`,
    'DURATION:PT1H',
    isRoutine ? 'RRULE:FREQ=DAILY' : '',
    'BEGIN:VALARM',
    'TRIGGER:-PT0M',
    'ACTION:DISPLAY',
    `DESCRIPTION:${safeTitle}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR'
  ].filter(Boolean).join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'kflow-hatirlatici.ics';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast('Takvim alarmı indirildi! Açıp Takvime Ekle de.');
}

// --- SPOR, KİLO & MAKRO ---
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

function saveWeight() {
  const val = document.getElementById('weightInput').value.trim();
  if (!val) return;
  data.weight = val;
  document.getElementById('weightInput').value = '';
  saveData();
  showToast('Kilo güncellendi.');
}

function addWorkout() {
  const inp = document.getElementById('workoutInput');
  const text = inp.value.trim();
  if (!text) return;
  const dateStr = parseDateKey(selectedDate).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' });
  data.workouts.unshift({ id: Date.now(), text, date: dateStr });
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
      <button class="btn btn-green btn-sm" data-click="confirmAiMeal">Onayla ve Günüme Ekle</button>
    `;
    animateNumber(document.getElementById('aiMealCalAnim'), json.calories, v => `${Math.round(v)} kcal`, true);
    animateNumber(document.getElementById('aiMealProtAnim'), json.protein, v => `${Math.round(v)}g protein`, true);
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

// --- PROJELER ---
function addProject() {
  const inp = document.getElementById('projectInput');
  const name = inp.value.trim();
  if (!name) return;
  data.projects.push({ id: Date.now(), name, progress: 0 });
  inp.value = '';
  saveData();
}

function updateProject(id, delta) {
  const p = data.projects.find(x => x.id === id);
  if (p) p.progress = Math.max(0, Math.min(100, p.progress + delta));
  saveData();
}

function deleteProject(id) {
  data.projects = data.projects.filter(x => x.id !== id);
  saveData();
}

// --- BÜTÇE & BAĞLI KASA ---
function populateCategorySelect() {
  const sel = document.getElementById('txCategory');
  if (!sel) return;
  const list = txMode === 'in' ? INCOME_CATS : EXPENSE_CATS;
  const current = sel.value;
  sel.innerHTML = list.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
  if (list.includes(current)) sel.value = current;
}

function setTxMode(mode) {
  txMode = mode === 'in' ? 'in' : 'out';
  document.getElementById('txModeOut').classList.toggle('active', txMode === 'out');
  document.getElementById('txModeIn').classList.toggle('active', txMode === 'in');
  populateCategorySelect();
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
  playSound('coin');
  saveData();
  showToast('Aylık gelir güncellendi.');
}

function addGoal() {
  const name = document.getElementById('goalName').value.trim();
  const target = parseFloat(document.getElementById('goalTarget').value);
  if (!name || !Number.isFinite(target) || target <= 0) return showToast('Hedef adı ve tutarını gir.');
  data.goals.push({ id: Date.now(), name, saved: 0, target: round2(target) });
  document.getElementById('goalName').value = '';
  document.getElementById('goalTarget').value = '';
  playSound('pop');
  saveData();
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
    playSound('coin');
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
    playSound('spend');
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
  document.getElementById('txTitle').value = '';
  document.getElementById('txAmount').value = '';
  playSound(txMode === 'in' ? 'coin' : 'spend');
  saveData();
  showToast(txMode === 'in' ? `+${fmtNum(amount)} ${data.settings.currency} gelir eklendi.` : `-${fmtNum(amount)} ${data.settings.currency} harcama düşüldü.`);
}

function deleteTx(id) {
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
  const summary = document.getElementById('shareDay').checked ? {
    date: selectedDate,
    water: day.water,
    waterGoal: data.settings.waterGoal,
    calories: day.calories,
    calGoal: data.settings.calGoal,
    protein: day.protein,
    protGoal: data.settings.protGoal,
    completed: day.tasks.filter(t => t.done).length + day.doneRoutines.filter(id => data.routines.some(r => r.id === id)).length,
    totalTasks: day.tasks.length + data.routines.length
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
  document.getElementById('dateCenterBtn').classList.toggle('not-today', !isToday);
  document.getElementById('jumpTodayBtn').style.display = isToday ? 'none' : 'flex';
  document.getElementById('streakCount').textContent = calcStreak();

  const screen = document.querySelector('.screen.active').id;
  if (screen === 'today') renderToday(day);
  if (screen === 'fitness') renderFitness(day);
  if (screen === 'growth') renderGrowth();
  if (screen === 'budget') renderBudget(cur);
}

let previousTasks = null;

function renderToday(day) {
  const score = calcDayScore(selectedDate);
  animateNumber(document.getElementById('dailyPercent'), score, v => `${Math.round(v)}%`);
  document.getElementById('dailyProgressBar').style.width = score + '%';

  const weekBars = document.getElementById('weekBars');
  let barsHtml = '';
  for (let i = 6; i >= 0; i--) {
    const wd = parseDateKey(selectedDate);
    wd.setDate(wd.getDate() - i);
    const wKey = getDateKey(wd);
    const wScore = calcDayScore(wKey);
    const dayShort = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'][wd.getDay()];
    const color = wScore >= 100 ? 'var(--green)' : (wScore >= 50 ? 'var(--primary)' : 'var(--amber)');
    barsHtml += `
      <button type="button" class="week-col ${wKey === selectedDate ? 'selected' : ''}" data-click="selectDay" data-day="${wKey}">
        <div class="week-track">
          <div class="week-fill" style="height:${Math.max(4, wScore)}%; background:${wScore > 0 ? color : 'transparent'};"></div>
        </div>
        <span class="week-label">${dayShort}</span>
      </button>
    `;
  }
  weekBars.innerHTML = barsHtml;

  document.getElementById('waterVal').textContent = day.water;
  document.getElementById('waterGoalVal').textContent = data.settings.waterGoal;
  document.getElementById('waterGoalLabel').textContent = data.settings.waterGoal;
  document.getElementById('waterBar').style.width = Math.min(100, (day.water / data.settings.waterGoal) * 100) + '%';

  const taskList = document.getElementById('taskList');
  const routineHtml = data.routines.map(r => {
    const done = day.doneRoutines.includes(r.id);
    return `
      <div class="list-item">
        <label class="task-main ${done ? 'done' : ''}">
          <input type="checkbox" ${done ? 'checked' : ''} data-change="toggleRoutineDone" data-id="${r.id}">
          <div class="task-text-wrap">
            <span class="task-text">${esc(r.text)}</span>
            <div class="task-badges">
              <span class="badge badge-routine">${ICONS.repeat} Her gün</span>
              ${r.time ? `<span class="badge badge-time">${ICONS.clock} ${esc(r.time)}</span>` : ''}
            </div>
          </div>
        </label>
        <div class="row-actions">
          <button class="mini-icon-btn" title="Takvim Alarmı Ekle" aria-label="Takvim Alarmı Ekle" data-click="alarm" data-id="${r.id}" data-routine="true">${ICONS.bell}</button>
          <button class="mini-icon-btn danger" title="Rutini Sil" aria-label="Rutini Sil" data-click="deleteRoutine" data-id="${r.id}">${ICONS.trash}</button>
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
        <button class="mini-icon-btn" title="Takvim Alarmı Ekle" aria-label="Takvim Alarmı Ekle" data-click="alarm" data-id="${t.id}" data-routine="false">${ICONS.bell}</button>
        <button class="mini-icon-btn danger" title="Görevi Sil" aria-label="Görevi Sil" data-click="deleteTask" data-id="${t.id}">${ICONS.trash}</button>
      </div>
    </div>
  `).join('');

  const markup = (routineHtml + tasksHtml) || '<div class="empty-msg">Bu gün için görev yok. Aşağıdan ekleyebilirsin.</div>';
  if (markup !== previousTasks) {
    taskList.innerHTML = markup;
    previousTasks = markup;
  }
}

function renderFitness(day) {
  document.getElementById('macroGoalLabel').textContent = `${data.settings.calGoal} kcal / ${data.settings.protGoal}g`;
  animateNumber(document.getElementById('calVal'), day.calories, v => String(Math.round(v)));
  animateNumber(document.getElementById('protVal'), day.protein, v => String(Math.round(v)));
  document.getElementById('calBar').style.width = Math.min(100, (day.calories / data.settings.calGoal) * 100) + '%';
  document.getElementById('protBar').style.width = Math.min(100, (day.protein / data.settings.protGoal) * 100) + '%';
  document.getElementById('weightDisplay').textContent = data.weight ? `${data.weight} kg` : '-- kg';

  const mealList = document.getElementById('mealList');
  mealList.innerHTML = day.meals.length === 0 ? '' : day.meals.map(m => `
    <div class="list-item" style="padding:7px 0;">
      <div style="font-size:13px;">
        <strong>${esc(m.name)}</strong>
        <span style="color:var(--muted); margin-left:6px;">${m.cal} kcal · ${m.prot}g</span>
      </div>
      <button class="mini-icon-btn danger" aria-label="Öğünü sil" data-click="deleteMeal" data-id="${m.id}">${ICONS.x}</button>
    </div>
  `).join('');

  const workoutList = document.getElementById('workoutList');
  workoutList.innerHTML = data.workouts.length === 0 ? '<div class="empty-msg">Henüz antrenman kaydı yok.</div>' : data.workouts.map(w => `
    <div class="list-item">
      <div>
        <div style="font-size:14px;">${esc(w.text)}</div>
        <div style="font-size:11px; color:var(--muted);">${esc(w.date)}</div>
      </div>
      <button class="mini-icon-btn danger" aria-label="Antrenmanı sil" data-click="deleteWorkout" data-id="${w.id}">${ICONS.trash}</button>
    </div>
  `).join('');
}

function renderGrowth() {
  const projectList = document.getElementById('projectList');
  projectList.innerHTML = data.projects.length === 0 ? '<div class="empty-msg">Henüz proje eklenmedi.</div>' : data.projects.map(p => `
    <div style="padding:12px 0; border-bottom:1px solid var(--border);">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
        <strong style="font-size:14px;">${esc(p.name)}</strong>
        <div style="display:flex; align-items:center; gap:5px;">
          <span style="font-size:12px; color:var(--coral); font-weight:800;">%${p.progress}</span>
          <button class="btn btn-ghost btn-sm" data-click="updateProject" data-id="${p.id}" data-step="-10">-10</button>
          <button class="btn btn-coral btn-sm" data-click="updateProject" data-id="${p.id}" data-step="10">+10</button>
          <button class="mini-icon-btn danger" aria-label="Projeyi sil" data-click="deleteProject" data-id="${p.id}">${ICONS.trash}</button>
        </div>
      </div>
      <div class="progress-wrap"><div class="progress-fill" style="width:${p.progress}%; background:var(--coral);"></div></div>
    </div>
  `).join('');
}

function renderBudget(cur) {
  populateCategorySelect();

  const dObj = parseDateKey(selectedDate);
  const monthKey = selectedDate.slice(0, 7);
  const todayMonthKey = getDateKey().slice(0, 7);
  const monthLabel = dObj.toLocaleDateString('tr-TR', { month: 'long', year: 'numeric' });
  document.getElementById('budgetMonthLabel').textContent = monthLabel.charAt(0).toUpperCase() + monthLabel.slice(1);

  const monthTxs = data.transactions.filter(tx => (tx.month || todayMonthKey) === monthKey);
  const extraIn = monthTxs.filter(tx => tx.type === 'in').reduce((s, tx) => s + tx.amount, 0);
  const monthOut = monthTxs.filter(tx => tx.type === 'out').reduce((s, tx) => s + tx.amount, 0);
  const baseIncome = Number(data.monthlyIncome) || 0;
  const totalIn = baseIncome + extraIn;
  const remaining = round2(totalIn - monthOut);
  const totalSaved = round2(data.goals.reduce((sum, g) => sum + g.saved, 0));

  const remEl = document.getElementById('remainingBudget');
  remEl.classList.toggle('negative', remaining < 0);
  animateNumber(remEl, remaining, v => `${fmtNum(v)} ${cur}`);
  animateNumber(document.getElementById('monthlyIncomeVal'), baseIncome, v => `${fmtNum(v)} ${cur}`);
  animateNumber(document.getElementById('monthSpentVal'), monthOut, v => `${fmtNum(v)} ${cur}`);
  animateNumber(document.getElementById('totalSaved'), totalSaved, v => `${fmtNum(v)} ${cur}`);

  const spendPct = totalIn > 0 ? Math.min(100, Math.round((monthOut / totalIn) * 100)) : (monthOut > 0 ? 100 : 0);
  const spendBar = document.getElementById('budgetSpendBar');
  spendBar.style.width = `${spendPct}%`;
  spendBar.style.background = spendPct >= 85 ? 'var(--red)' : (spendPct >= 60 ? 'var(--amber)' : 'var(--green)');

  // Kategori Dağılımı
  const catTotals = {};
  for (const tx of monthTxs) {
    if (tx.type !== 'out') continue;
    const cat = tx.category || 'Diğer';
    catTotals[cat] = round2((catTotals[cat] || 0) + tx.amount);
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

  // Birikim Hedefleri
  const goalList = document.getElementById('goalList');
  goalList.innerHTML = data.goals.length === 0 ? '<div class="empty-msg">Henüz birikim hedefi eklenmedi.</div>' : data.goals.map(g => {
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

  // Son Hareketler (seçili ay)
  const txList = document.getElementById('txList');
  txList.innerHTML = monthTxs.length === 0 ? '<div class="empty-msg">Bu ay için gelir veya harcama kaydı yok.</div>' : monthTxs.map(tx => `
    <div class="list-item">
      <div style="min-width:0;">
        <div style="font-size:13.5px; font-weight:600; word-break:break-word;">${esc(tx.title)}</div>
        <div style="font-size:11px; color:var(--muted); margin-top:2px;">
          ${tx.category ? `<span class="tx-cat-badge">${esc(tx.category)}</span>` : ''}${esc(tx.date)}
        </div>
      </div>
      <div style="display:flex; align-items:center; gap:6px; flex-shrink:0;">
        <strong style="font-size:14px; color:${tx.type === 'in' ? 'var(--green)' : 'var(--red)'};">
          ${tx.type === 'in' ? '+' : '-'}${fmtNum(tx.amount)} ${cur}
        </strong>
        <button type="button" class="mini-icon-btn danger" aria-label="İşlemi sil" data-click="deleteTx" data-id="${tx.id}">${ICONS.x}</button>
      </div>
    </div>
  `).join('');
}

const controls = {
  toggleTheme: () => toggleTheme(),
  openSettings: () => openSettings(),
  previousDay: () => shiftDate(-1),
  openCalendar: () => openCalendar(),
  nextDay: () => shiftDate(1),
  goToday: () => goToday(),
  removeWater: () => changeWater(-1),
  addWater: () => changeWater(1),
  toggleRoutineMode: () => toggleRoutineMode(),
  addTask: () => addTask(),
  handleMealPhoto: (el, event) => handleMealPhoto(event),
  clearMealPhoto: () => clearMealPhoto(),
  analyzeMeal: () => analyzeMeal(),
  addMacro: () => addMacro(),
  saveWeight: () => saveWeight(),
  addWorkout: () => addWorkout(),
  addProject: () => addProject(),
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
  deleteProject: el => deleteProject(Number(el.dataset.id)),
  deleteGoal: el => deleteGoal(Number(el.dataset.id)),
  deleteTx: el => deleteTx(Number(el.dataset.id)),
  openMoneyModal: el => openMoneyModal(Number(el.dataset.id)),
  updateProject: el => updateProject(Number(el.dataset.id), Number(el.dataset.step)),
  confirmAiMeal: () => confirmAiMeal(),
  selectDay: el => selectCalendarDay(el.dataset.day),
  alarm: el => {
    const routine = el.dataset.routine === 'true';
    const row = (routine ? data.routines : getDay().tasks).find(r => r.id === Number(el.dataset.id));
    if (row) exportAlarmICS(row.text, row.time, routine);
  }
};

for (const type of ['click', 'change', 'keydown']) {
  document.addEventListener(type, event => {
    if (type === 'keydown' && (event.key !== 'Enter' || event.isComposing)) return;
    const el = event.target.closest('[data-' + type + ']');
    if (el && Object.hasOwn(controls, el.dataset[type])) controls[el.dataset[type]](el, event);
  });
}

populateCategorySelect();
renderAll();