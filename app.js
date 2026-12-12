const V2_KEY = 'kflow_data_v2';
const V1_KEY = 'kflow_data_v1';

const ICONS = {
  repeat: '<svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>',
  clock: '<svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  bell: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M15 8h6"/><path d="M18 5v6"/><path d="M20.002 14.464a9 9 0 0 0 .738.863A1 1 0 0 1 20 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 8.75-5.332"/></svg>',
  trash: '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>',
  x: '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>'
};

function esc(str) {
  return String(str).replace(/[&<>"']/g, s => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[s]));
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

const defaultData = {
  settings: { theme: 'dark', waterGoal: 10, calGoal: 2200, protGoal: 130, currency: '€' },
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
  for (const key of ['waterGoal', 'calGoal', 'protGoal']) check(number(cfg[key]) && cfg[key] > 0);
  rows(value.routines, { text: string, time });
  rows(value.workouts, { text: string, date: string });
  rows(value.projects, { name: string, progress: number });
  rows(value.goals, { name: string, saved: number, target: x => number(x) && x > 0 });
  rows(value.transactions, { title: string, amount: number, date: string, type: x => ['in', 'out'].includes(x) });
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
  'Kralll! Hedefe bir adım daha yaklaştın.',
  'Devam! Kasların toparlanması için su en az protein kadar önemli.'
];

function changeWater(delta) {
  const day = getDay();
  day.water = Math.max(0, Math.min(Math.max(30, data.settings.waterGoal), day.water + delta));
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
  else day.doneRoutines.push(id);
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
  if (t) t.done = !t.done;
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
        Tahmini: <strong style="color:var(--amber);">${json.calories} kcal</strong> &bull; <strong style="color:var(--green);">${json.protein}g protein</strong>
        ${json.note ? `<div style="margin-top:4px; font-size:12px;">${esc(json.note)}</div>` : ''}
      </div>
      <button class="btn btn-green btn-sm" data-click="confirmAiMeal">Onayla ve Günüme Ekle</button>
    `;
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

// --- PROJELER & BÜTÇE ---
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

function addGoal() {
  const name = document.getElementById('goalName').value.trim();
  const target = parseFloat(document.getElementById('goalTarget').value);
  if (!name || !Number.isFinite(target) || target <= 0) return;
  data.goals.push({ id: Date.now(), name, saved: 0, target });
  document.getElementById('goalName').value = '';
  document.getElementById('goalTarget').value = '';
  saveData();
}

function openMoneyModal(id) {
  activeGoalId = id;
  const g = data.goals.find(x => x.id === id);
  document.getElementById('moneyModalTitle').textContent = g ? `${g.name} (${data.settings.currency})` : 'Para Ekle';
  document.getElementById('moneyDeltaInput').value = '';
  document.getElementById('moneyModal').classList.add('open');
  setTimeout(() => document.getElementById('moneyDeltaInput').focus(), 100);
}

function confirmAddMoney() {
  const val = parseFloat(document.getElementById('moneyDeltaInput').value);
  if (!Number.isFinite(val) || activeGoalId == null) return;
  const g = data.goals.find(x => x.id === activeGoalId);
  if (g) g.saved = Math.max(0, g.saved + val);
  closeModal('moneyModal');
  saveData();
}

function deleteGoal(id) {
  data.goals = data.goals.filter(x => x.id !== id);
  saveData();
}

function addTx() {
  const title = document.getElementById('txTitle').value.trim();
  const amount = parseFloat(document.getElementById('txAmount').value);
  const type = document.getElementById('txType').value;
  if (!title || !Number.isFinite(amount) || amount <= 0) return;
  const dateStr = parseDateKey(selectedDate).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' });
  data.transactions.unshift({ id: Date.now(), title, amount, type, date: dateStr });
  document.getElementById('txTitle').value = '';
  document.getElementById('txAmount').value = '';
  saveData();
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
  document.getElementById('settingsModal').classList.add('open');
}

function saveSettings() {
  data.settings.waterGoal = Math.max(1, parseInt(document.getElementById('setWaterGoal').value, 10) || 10);
  data.settings.calGoal = Math.max(500, parseInt(document.getElementById('setCalGoal').value, 10) || 2200);
  data.settings.protGoal = Math.max(20, parseInt(document.getElementById('setProtGoal').value, 10) || 130);
  data.settings.currency = document.getElementById('setCurrency').value;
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
  document.getElementById('dailyPercent').textContent = score + '%';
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
  document.getElementById('calVal').textContent = day.calories;
  document.getElementById('protVal').textContent = day.protein;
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
  const totalSaved = data.goals.reduce((sum, g) => sum + g.saved, 0);
  document.getElementById('totalSaved').textContent = `${totalSaved.toLocaleString('tr-TR')} ${cur}`;

  const goalList = document.getElementById('goalList');
  goalList.innerHTML = data.goals.length === 0 ? '<div class="empty-msg">Henüz birikim hedefi eklenmedi.</div>' : data.goals.map(g => {
    const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
    return `
      <div style="padding:12px 0; border-bottom:1px solid var(--border);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
          <div>
            <strong style="font-size:14px;">${esc(g.name)}</strong>
            <div style="font-size:12px; color:var(--muted);">${g.saved} ${cur} / ${g.target} ${cur} (%${pct})</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <button class="btn btn-amber btn-sm" data-click="openMoneyModal" data-id="${g.id}">+ Para</button>
            <button class="mini-icon-btn danger" aria-label="Hedefi sil" data-click="deleteGoal" data-id="${g.id}">${ICONS.trash}</button>
          </div>
        </div>
        <div class="progress-wrap"><div class="progress-fill" style="width:${pct}%; background:var(--amber);"></div></div>
      </div>
    `;
  }).join('');

  const txList = document.getElementById('txList');
  txList.innerHTML = data.transactions.length === 0 ? '<div class="empty-msg">Henüz gelir/gider kaydı yok.</div>' : data.transactions.map(tx => `
    <div class="list-item">
      <div>
        <div style="font-size:13.5px; font-weight:600;">${esc(tx.title)}</div>
        <div style="font-size:11px; color:var(--muted);">${esc(tx.date)}</div>
      </div>
      <div style="display:flex; align-items:center; gap:6px;">
        <strong style="font-size:14px; color:${tx.type === 'in' ? 'var(--green)' : 'var(--red)'};">
          ${tx.type === 'in' ? '+' : '-'}${tx.amount} ${cur}
        </strong>
        <button class="mini-icon-btn danger" aria-label="İşlemi sil" data-click="deleteTx" data-id="${tx.id}">${ICONS.x}</button>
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
  addGoal: () => addGoal(),
  addTx: () => addTx(),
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

renderAll();