const V2_KEY = 'kflow_data_v2';
const V1_KEY = 'kflow_data_v1';
const CLOUD_KEY = 'kflow_cloud_v1';
const RING_CIRC = 2 * Math.PI * 46;

const ICONS = {
  repeat: '<svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>',
  clock: '<svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  star: '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  starFill: '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  trash: '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>',
  x: '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>'
};

const EXTRA_I18N = {
  tr: {
    cloudSettingsBtn: 'Bulut Senkronizasyonu (Supabase)',
    cloudModalTitle: 'Bulut Senkronizasyonu',
    cloudOffline: 'Yerel mod (bağlı değil)',
    cloudConnected: 'Buluta bağlı',
    cloudConfig: 'Supabase Bağlantı Ayarları',
    email: 'E-posta',
    password: 'Şifre',
    signIn: 'Giriş Yap',
    signUp: 'Kayıt Ol',
    autoSync: 'Değişiklikleri otomatik eşitle',
    push: 'Buluta Kaydet',
    pull: 'Buluttan Çek',
    signOut: 'Çıkış Yap',
    notifOn: 'Bildirimleri Aç',
    notifActive: 'Bildirimler Açık ✓',
    notifBlocked: 'Bildirim Engelli',
    notifUnsupported: 'Tarayıcı desteklemiyor',
    applyWorkout: 'Haftalık Programa Uygula',
    applyRoutines: 'Rutinlere Ekle',
    applied: 'Uygulandı ✓',
    restDoneTitle: 'Dinlenme Bitti',
    restDoneBody: 'Sıradaki sete geçebilirsin.',
    focusDoneTitle: 'Odak Süresi Tamamlandı',
    focusDoneBody: 'Harika iş! Süren kaydedildi.',
    cloudNeedConfig: 'Önce Supabase URL ve Anon Key gir.',
    cloudNeedCreds: 'E-posta ve en az 6 karakter şifre gir.',
    cloudCheckEmail: 'Kayıt tamam! E-postanı onaylayıp giriş yap.',
    cloudNoBackup: 'Bulutta kayıtlı veri bulunamadı.'
  },
  en: {
    cloudSettingsBtn: 'Cloud Sync (Supabase)',
    cloudModalTitle: 'Cloud Sync',
    cloudOffline: 'Local mode (not connected)',
    cloudConnected: 'Connected to Cloud',
    cloudConfig: 'Supabase Connection Settings',
    email: 'Email',
    password: 'Password',
    signIn: 'Sign In',
    signUp: 'Sign Up',
    autoSync: 'Auto-sync changes',
    push: 'Save to Cloud',
    pull: 'Load from Cloud',
    signOut: 'Sign Out',
    notifOn: 'Enable Notifications',
    notifActive: 'Notifications On ✓',
    notifBlocked: 'Notifications Blocked',
    notifUnsupported: 'Not supported',
    applyWorkout: 'Apply to Weekly Plan',
    applyRoutines: 'Add to Routines',
    applied: 'Applied ✓',
    restDoneTitle: 'Rest Complete',
    restDoneBody: 'Time for your next set.',
    focusDoneTitle: 'Focus Session Complete',
    focusDoneBody: 'Great job! Your time is logged.',
    cloudNeedConfig: 'Enter Supabase URL and Anon Key first.',
    cloudNeedCreds: 'Enter email and a 6+ char password.',
    cloudCheckEmail: 'Signed up! Confirm your email, then sign in.',
    cloudNoBackup: 'No cloud backup found yet.'
  },
  ru: {
    cloudSettingsBtn: 'Облачная синхронизация (Supabase)',
    cloudModalTitle: 'Облачная синхронизация',
    cloudOffline: 'Локальный режим (не подключено)',
    cloudConnected: 'Подключено к облаку',
    cloudConfig: 'Настройки Supabase',
    email: 'Эл. почта',
    password: 'Пароль',
    signIn: 'Войти',
    signUp: 'Регистрация',
    autoSync: 'Автосинхронизация изменений',
    push: 'Сохранить в облако',
    pull: 'Загрузить из облака',
    signOut: 'Выйти',
    notifOn: 'Включить уведомления',
    notifActive: 'Уведомления включены ✓',
    notifBlocked: 'Уведомления запрещены',
    notifUnsupported: 'Не поддерживается',
    applyWorkout: 'Применить к плану тренировок',
    applyRoutines: 'Добавить в рутины',
    applied: 'Применено ✓',
    restDoneTitle: 'Отдых завершён',
    restDoneBody: 'Пора переходить к следующему подходу.',
    focusDoneTitle: 'Фокус-сессия завершена',
    focusDoneBody: 'Отлично! Время сохранено.',
    cloudNeedConfig: 'Сначала укажите URL и Anon Key Supabase.',
    cloudNeedCreds: 'Введите почту и пароль (мин. 6 символов).',
    cloudCheckEmail: 'Готово! Подтвердите почту и войдите.',
    cloudNoBackup: 'В облаке пока нет сохранённых данных.'
  },
  sr: {
    cloudSettingsBtn: 'Sinhronizacija u oblaku (Supabase)',
    cloudModalTitle: 'Sinhronizacija u oblaku',
    cloudOffline: 'Lokalni režim (nije povezano)',
    cloudConnected: 'Povezano sa oblakom',
    cloudConfig: 'Supabase podešavanja veze',
    email: 'E-pošta',
    password: 'Lozinka',
    signIn: 'Prijavi se',
    signUp: 'Registruj se',
    autoSync: 'Automatski sinhronizuj izmene',
    push: 'Sačuvaj u oblak',
    pull: 'Preuzmi iz oblaka',
    signOut: 'Odjavi se',
    notifOn: 'Uključi obaveštenja',
    notifActive: 'Obaveštenja uključena ✓',
    notifBlocked: 'Obaveštenja blokirana',
    notifUnsupported: 'Nije podržano',
    applyWorkout: 'Primeni na nedeljni plan',
    applyRoutines: 'Dodaj u rutine',
    applied: 'Primenjeno ✓',
    restDoneTitle: 'Odmor je završen',
    restDoneBody: 'Vreme je za sledeću seriju.',
    focusDoneTitle: 'Fokus sesija završena',
    focusDoneBody: 'Odlično! Vreme je sačuvano.',
    cloudNeedConfig: 'Prvo unesi Supabase URL i Anon Key.',
    cloudNeedCreds: 'Unesi e-poštu i lozinku (min. 6 znakova).',
    cloudCheckEmail: 'Registracija uspela! Potvrdi e-poštu pa se prijavi.',
    cloudNoBackup: 'Još nema sačuvanih podataka u oblaku.'
  }
};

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

// --- ÇOKLU DİL YARDIMCILARI ---
function T() {
  const packs = window.KFLOW_I18N || {};
  const lang = (data && data.settings && data.settings.lang) || 'tr';
  return packs[lang] || packs.tr || {};
}

function txExtra(key) {
  const lang = (data && data.settings && data.settings.lang) || 'tr';
  const pack = EXTRA_I18N[lang] || EXTRA_I18N.tr;
  return pack[key] || EXTRA_I18N.tr[key] || key;
}

function t(path) {
  const parts = path.split('.');
  let cur = T();
  for (const p of parts) cur = cur ? cur[p] : undefined;
  if (cur !== undefined) return cur;
  let fb = (window.KFLOW_I18N && window.KFLOW_I18N.tr) || {};
  for (const p of parts) fb = fb ? fb[p] : undefined;
  return fb !== undefined ? fb : path;
}

function catLabel(cat) {
  const map = T().cats || {};
  return map[cat] || cat;
}

function weekdayNames() {
  return T().weekdays || ['Pz', 'Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct'];
}

function applyLanguage() {
  const lang = (data && data.settings && data.settings.lang) || 'tr';
  const pack = T();
  document.documentElement.lang = lang === 'sr' ? 'sr-Latn' : lang;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const val = t(el.dataset.i18n);
    if (typeof val === 'string') el.textContent = val;
  });

  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const val = t(el.dataset.i18nPh);
    if (typeof val === 'string') el.placeholder = val;
  });

  const wd = weekdayNames();
  const calWd = document.getElementById('calWeekdays');
  if (calWd) calWd.innerHTML = WEEKDAY_ORDER.map(d => `<span>${esc(wd[d])}</span>`).join('');

  document.querySelectorAll('#repeatWeekdaysRow .day-chip, #workoutDayTabs .day-chip').forEach(btn => {
    btn.textContent = wd[Number(btn.dataset.day)] || btn.textContent;
  });

  const secShort = pack.secShort || 'sn';
  document.querySelectorAll('[data-click="startRestTimer"]').forEach(btn => {
    btn.textContent = `${btn.dataset.sec} ${secShort}`;
  });

  const unitEl = document.getElementById('customTimerUnit');
  if (unitEl) unitEl.textContent = pack.minShort || 'dk';

  const profWk = document.getElementById('profWorkouts');
  if (profWk) {
    Array.from(profWk.options).forEach(opt => {
      opt.textContent = `${opt.value} ${pack.daysUnit || 'gün'}`;
    });
  }

  // Paket 4 etiketleri (Bildirim & Bulut)
  const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  setTxt('cloudSettingsBtn', txExtra('cloudSettingsBtn'));
  setTxt('cloudModalTitle', txExtra('cloudModalTitle'));
  setTxt('cloudConfigSummary', txExtra('cloudConfig'));
  setTxt('cloudEmailLbl', txExtra('email'));
  setTxt('cloudPassLbl', txExtra('password'));
  setTxt('cloudSignInBtn', txExtra('signIn'));
  setTxt('cloudSignUpBtn', txExtra('signUp'));
  setTxt('cloudAutoSyncLbl', txExtra('autoSync'));
  setTxt('cloudPushBtn', txExtra('push'));
  setTxt('cloudPullBtn', txExtra('pull'));
  setTxt('cloudSignOutBtn', txExtra('signOut'));
  updateNotificationButtonUI();
  updateCloudUI();

  const activeScreen = document.querySelector('.screen.active');
  const titleEl = document.getElementById('headerTitle');
  if (activeScreen && titleEl && pack.tabs) {
    titleEl.textContent = pack.tabs[activeScreen.id] || 'KFlow';
  }
}

function esc(str) {
  return String(str).replace(/[&<>"']/g, s => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[s]));
}

function round2(n) {
  return Math.round((Number(n) || 0) * 100) / 100;
}

function fmtNum(n) {
  const locale = T().locale || 'tr-TR';
  return round2(n).toLocaleString(locale, { maximumFractionDigits: 2 });
}

function fmtMinutes(mins) {
  const m = Math.max(0, Math.round(Number(mins) || 0));
  const minS = T().minShort || 'dk';
  const hrS = T().hourShort || 'sa';
  if (m < 60) return `${m} ${minS}`;
  const h = Math.floor(m / 60);
  const rem = m % 60;
  return rem ? `${h} ${hrS} ${rem} ${minS}` : `${h} ${hrS}`;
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

// --- BİLDİRİMLER & OFFLINE PWA ---
function updateNotificationButtonUI() {
  const btn = document.getElementById('notifBtn');
  if (!btn) return;
  if (!('Notification' in window)) {
    btn.textContent = txExtra('notifUnsupported');
    btn.disabled = true;
    return;
  }
  if (Notification.permission === 'granted') {
    btn.textContent = txExtra('notifActive');
    btn.disabled = false;
  } else if (Notification.permission === 'denied') {
    btn.textContent = txExtra('notifBlocked');
    btn.disabled = false;
  } else {
    btn.textContent = txExtra('notifOn');
    btn.disabled = false;
  }
}

async function requestNotifications() {
  if (!('Notification' in window)) return showToast(txExtra('notifUnsupported'));
  if (Notification.permission === 'granted') {
    sendNotification('KFlow', txExtra('notifActive'));
    return showToast(txExtra('notifActive'));
  }
  try {
    const res = await Notification.requestPermission();
    updateNotificationButtonUI();
    if (res === 'granted') {
      sendNotification('KFlow', txExtra('notifActive'));
      showToast(txExtra('notifActive'));
    } else {
      showToast(txExtra('notifBlocked'));
    }
  } catch {
    showToast(txExtra('notifUnsupported'));
  }
}

function sendNotification(title, body) {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  try {
    if (navigator.serviceWorker && navigator.serviceWorker.controller) {
      navigator.serviceWorker.ready.then(reg => {
        if (reg && reg.showNotification) {
          reg.showNotification(title, { body, icon: 'icon.png', badge: 'icon.png' });
        } else {
          new Notification(title, { body, icon: 'icon.png' });
        }
      }).catch(() => {});
    } else {
      new Notification(title, { body, icon: 'icon.png' });
    }
  } catch {}
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}

// --- SUPABASE BULUT SENKRONİZASYONU (SIFIR HARİCİ KÜTÜPHANE) ---
function loadCloudState() {
  try {
    const raw = localStorage.getItem(CLOUD_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        url: parsed.url || '',
        anonKey: parsed.anonKey || '',
        accessToken: parsed.accessToken || '',
        refreshToken: parsed.refreshToken || '',
        expiresAt: Number(parsed.expiresAt) || 0,
        userId: parsed.userId || '',
        email: parsed.email || '',
        autoSync: parsed.autoSync !== false,
        lastSync: parsed.lastSync || ''
      };
    }
  } catch {}
  return { url: '', anonKey: '', accessToken: '', refreshToken: '', expiresAt: 0, userId: '', email: '', autoSync: true, lastSync: '' };
}

let cloud = loadCloudState();
let cloudSyncTimer = null;

function saveCloudState() {
  try { localStorage.setItem(CLOUD_KEY, JSON.stringify(cloud)); } catch {}
  updateCloudUI();
}

function cleanSupabaseUrl(raw) {
  const s = String(raw || '').trim().replace(/\/+$/, '');
  return /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(s) ? s : '';
}

function updateCloudUI() {
  const connected = Boolean(cloud.accessToken && cloud.userId && cloud.url && cloud.anonKey);
  const avatar = document.getElementById('avatarBtn');
  if (avatar) avatar.classList.toggle('synced', connected);

  const status = document.getElementById('cloudStatusText');
  if (status) {
    status.classList.toggle('connected', connected);
    status.textContent = connected
      ? `${txExtra('cloudConnected')}${cloud.lastSync ? ' · ' + cloud.lastSync : ''}`
      : txExtra('cloudOffline');
  }

  const authSec = document.getElementById('cloudAuthSection');
  const connSec = document.getElementById('cloudConnectedSection');
  if (authSec) authSec.hidden = connected;
  if (connSec) connSec.hidden = !connected;

  const emailBox = document.getElementById('cloudUserEmail');
  if (emailBox) emailBox.innerHTML = `<strong>${esc(cloud.email || cloud.userId)}</strong>`;

  const autoChk = document.getElementById('cloudAutoSync');
  if (autoChk) autoChk.checked = cloud.autoSync !== false;

  const cfgDetails = document.getElementById('cloudConfigDetails');
  if (cfgDetails && !cloud.url && !connected) cfgDetails.open = true;
}

function openCloudModal() {
  document.getElementById('cloudUrlInput').value = cloud.url || '';
  document.getElementById('cloudKeyInput').value = cloud.anonKey || '';
  document.getElementById('cloudEmailInput').value = cloud.email || '';
  document.getElementById('cloudPassInput').value = '';
  updateCloudUI();
  document.getElementById('cloudModal').classList.add('open');
}

function readCloudConfigFromInputs() {
  const url = cleanSupabaseUrl(document.getElementById('cloudUrlInput').value);
  const anonKey = document.getElementById('cloudKeyInput').value.trim();
  if (!url || !anonKey) {
    showToast(txExtra('cloudNeedConfig'));
    return null;
  }
  cloud.url = url;
  cloud.anonKey = anonKey;
  saveCloudState();
  return { url, anonKey };
}

async function ensureFreshToken() {
  if (!cloud.accessToken || !cloud.url || !cloud.anonKey) return false;
  if (cloud.expiresAt && Date.now() < cloud.expiresAt - 60000) return true;
  if (!cloud.refreshToken) return true;
  try {
    const res = await fetch(`${cloud.url}/auth/v1/token?grant_type=refresh_token`, {
      method: 'POST',
      headers: { apikey: cloud.anonKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token: cloud.refreshToken })
    });
    if (!res.ok) return false;
    const json = await res.json();
    if (!json.access_token) return false;
    cloud.accessToken = json.access_token;
    cloud.refreshToken = json.refresh_token || cloud.refreshToken;
    cloud.expiresAt = Date.now() + (Number(json.expires_in) || 3600) * 1000;
    saveCloudState();
    return true;
  } catch {
    return false;
  }
}

async function cloudAuth(mode) {
  const cfg = readCloudConfigFromInputs();
  if (!cfg) return;
  const email = document.getElementById('cloudEmailInput').value.trim();
  const password = document.getElementById('cloudPassInput').value;
  if (!email || password.length < 6) return showToast(txExtra('cloudNeedCreds'));

  const endpoint = mode === 'signup'
    ? `${cfg.url}/auth/v1/signup`
    : `${cfg.url}/auth/v1/token?grant_type=password`;

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { apikey: cfg.anonKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error_description || json.msg || json.message || 'Auth error');

    if (!json.access_token) {
      showToast(txExtra('cloudCheckEmail'));
      return;
    }

    cloud.accessToken = json.access_token;
    cloud.refreshToken = json.refresh_token || '';
    cloud.expiresAt = Date.now() + (Number(json.expires_in) || 3600) * 1000;
    cloud.userId = (json.user && json.user.id) || '';
    cloud.email = (json.user && json.user.email) || email;
    document.getElementById('cloudPassInput').value = '';
    saveCloudState();
    playSound('coin');
    showToast(txExtra('cloudConnected'));
  } catch (err) {
    showToast(err.message || 'Error');
  }
}

async function cloudPush(silent = false) {
  const ok = await ensureFreshToken();
  if (!ok) {
    if (!silent) showToast(txExtra('cloudOffline'));
    return;
  }
  try {
    const res = await fetch(`${cloud.url}/rest/v1/kflow_backups?on_conflict=user_id`, {
      method: 'POST',
      headers: {
        apikey: cloud.anonKey,
        Authorization: `Bearer ${cloud.accessToken}`,
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates,return=minimal'
      },
      body: JSON.stringify({
        user_id: cloud.userId,
        payload: data,
        updated_at: new Date().toISOString()
      })
    });
    if (!res.ok) {
      const txt = await res.text();
      throw new Error(txt.slice(0, 120) || 'Sync error');
    }
    const nowTime = new Date().toLocaleTimeString(T().locale || 'tr-TR', { hour: '2-digit', minute: '2-digit' });
    cloud.lastSync = nowTime;
    saveCloudState();
    if (!silent) {
      playSound('pop');
      showToast(`✓ ${txExtra('push')}`);
    }
  } catch (err) {
    if (!silent) showToast(err.message || 'Sync error');
  }
}

async function cloudPull() {
  const ok = await ensureFreshToken();
  if (!ok) return showToast(txExtra('cloudOffline'));
  try {
    const res = await fetch(`${cloud.url}/rest/v1/kflow_backups?user_id=eq.${encodeURIComponent(cloud.userId)}&select=payload,updated_at`, {
      headers: {
        apikey: cloud.anonKey,
        Authorization: `Bearer ${cloud.accessToken}`
      }
    });
    if (!res.ok) throw new Error('Pull error');
    const rows = await res.json();
    if (!Array.isArray(rows) || !rows.length || !rows[0].payload) {
      return showToast(txExtra('cloudNoBackup'));
    }
    const next = validateData(rows[0].payload);
    localStorage.setItem(V2_KEY, JSON.stringify(next));
    data = next;
    storageBlocked = false;
    document.getElementById('saveWarning').hidden = true;
    const nowTime = new Date().toLocaleTimeString(T().locale || 'tr-TR', { hour: '2-digit', minute: '2-digit' });
    cloud.lastSync = nowTime;
    saveCloudState();
    closeModal('cloudModal');
    animateEntrance = true;
    playSound('coin');
    renderAll();
    showToast(`✓ ${txExtra('pull')}`);
  } catch (err) {
    showToast(err.message || 'Pull error');
  }
}

function toggleCloudAutoSync() {
  cloud.autoSync = document.getElementById('cloudAutoSync').checked;
  saveCloudState();
}

function cloudSignOut() {
  cloud.accessToken = '';
  cloud.refreshToken = '';
  cloud.expiresAt = 0;
  cloud.userId = '';
  cloud.lastSync = '';
  saveCloudState();
  showToast(txExtra('cloudOffline'));
}

function scheduleCloudAutoSync() {
  if (!cloud.accessToken || !cloud.userId || cloud.autoSync === false) return;
  clearTimeout(cloudSyncTimer);
  cloudSyncTimer = setTimeout(() => cloudPush(true), 2400);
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
      let t0 = now;
      for (let i = 0; i < count; i++) {
        const progress = i / (count - 1);
        const gap = 0.032 + Math.pow(progress, 2.2) * 0.052;

        const src = ctx.createBufferSource();
        src.buffer = noiseBuffer;
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(kind === 'cashIn' ? 2100 + i * 30 : 1750 - i * 25, t0);
        filter.Q.setValueAtTime(2.6, t0);
        const ng = ctx.createGain();
        ng.gain.setValueAtTime(0.065 * (1 - progress * 0.25), t0);
        ng.gain.exponentialRampToValueAtTime(0.001, t0 + 0.02);
        src.connect(filter);
        filter.connect(ng);
        ng.connect(ctx.destination);
        src.start(t0);

        const osc = ctx.createOscillator();
        const og = ctx.createGain();
        osc.type = 'triangle';
        const baseFreq = kind === 'cashIn' ? 880 + i * 16 : 640 - i * 12;
        osc.frequency.setValueAtTime(baseFreq, t0);
        osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.45, t0 + 0.014);
        og.gain.setValueAtTime(0.032, t0);
        og.gain.exponentialRampToValueAtTime(0.0005, t0 + 0.016);
        osc.connect(og);
        og.connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + 0.02);

        t0 += gap;
      }

      if (kind === 'cashIn') {
        tone(1174.66, t0 + 0.02, 0.13, 0.065, 'triangle');
        tone(1567.98, t0 + 0.09, 0.2, 0.06, 'sine');
      } else {
        tone(420, t0 + 0.02, 0.12, 0.055, 'triangle');
      }
    }
  } catch {}
}

// --- ANİMASYON YARDIMCILARI ---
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
    animState.set(el, { val: end, raf: null });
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

function animateBar(el, pctStr, fromZero = false) {
  if (!el) return;
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!fromZero || reduceMotion) {
    el.style.width = pctStr;
    return;
  }
  el.classList.add('no-anim');
  el.style.width = '0%';
  void el.offsetWidth;
  el.classList.remove('no-anim');
  requestAnimationFrame(() => {
    el.style.width = pctStr;
  });
}

function setScoreRing(score, fromZero = false) {
  const ring = document.getElementById('dailyRingCircle');
  const svg = ring ? ring.closest('.score-ring') : null;
  if (!ring) return;

  const targetOffset = String(RING_CIRC * (1 - score / 100));
  const strokeColor = score >= 100 ? 'var(--green)' : (score >= 50 ? 'var(--primary)' : (score > 0 ? 'var(--amber)' : 'var(--primary)'));
  ring.style.strokeDasharray = String(RING_CIRC);
  ring.style.stroke = strokeColor;

  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!fromZero || reduceMotion) {
    ring.style.strokeDashoffset = targetOffset;
    return;
  }

  ring.classList.add('no-anim');
  ring.style.strokeDashoffset = String(RING_CIRC);
  if (svg) svg.classList.remove('ring-spin');
  void ring.offsetWidth;
  ring.classList.remove('no-anim');
  if (svg) svg.classList.add('ring-spin');
  requestAnimationFrame(() => {
    ring.style.strokeDashoffset = targetOffset;
  });
}

function replayScreenCards(container) {
  if (!container) return;
  container.querySelectorAll('.anim-item').forEach(el => {
    el.style.animation = 'none';
    void el.offsetWidth;
    el.style.animation = '';
  });
}

const defaultData = {
  settings: { theme: 'dark', lang: 'tr', waterGoal: 10, calGoal: 2200, protGoal: 130, currency: '€', sound: true, focusMinutes: 25 },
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
  cfg.lang = ['tr', 'en', 'ru', 'sr'].includes(cfg.lang) ? cfg.lang : 'tr';
  cfg.focusMinutes = Math.max(1, Math.min(180, Math.round(Number(cfg.focusMinutes) || 25)));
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
let aiActions = [];
let budgetAnimPending = false;
let animateEntrance = true;
let weeklySummaryOpen = new Date().getDay() === 0;

// Ayarlanabilir Odak Zamanlayıcı
let timerMode = 'pomo';
let timerRunning = false;
let timerElapsedSec = 0;
let timerLastTick = 0;
let timerInterval = null;
let timerProjectId = data.projects[0] ? data.projects[0].id : null;

function getFocusMinutesSetting() {
  return Math.max(1, Math.min(180, Math.round(Number(data.settings.focusMinutes) || 25)));
}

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

function saveData(opts = {}) {
  try {
    if (!storageBlocked) {
      localStorage.setItem(V2_KEY, JSON.stringify(data));
      document.getElementById('saveWarning').hidden = true;
      scheduleCloudAutoSync();
    }
  } catch {
    document.getElementById('saveWarning').hidden = false;
  }
  renderAll(opts);
}

function showToast(msg) {
  const tEl = document.getElementById('toast');
  tEl.textContent = msg;
  tEl.classList.add('show');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => tEl.classList.remove('show'), 2600);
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
  const prevScreen = document.querySelector('.screen.active');
  const changed = !prevScreen || prevScreen.id !== tabId;

  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  const nextScreen = document.getElementById(tabId);
  if (nextScreen) nextScreen.classList.add('active');
  if (btn) btn.classList.add('active');
  document.querySelector('.app').classList.toggle('ai-mode', tabId === 'ai');

  const titleEl = document.getElementById('headerTitle');
  if (titleEl) titleEl.textContent = t(`tabs.${tabId}`);
  if (tabId !== 'ai') window.scrollTo(0, 0);

  if (changed) {
    animateEntrance = true;
    replayScreenCards(nextScreen);
  }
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
  const locale = T().locale || 'tr-TR';
  for (let i = 6; i >= 0; i--) {
    const d = new Date(endObj);
    d.setDate(d.getDate() - i);
    keys.push(getDateKey(d));
    labelSet.add(d.toLocaleDateString(locale, { day: 'numeric', month: 'short' }));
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
  const lang = data.settings.lang || 'tr';
  let prompt;
  if (lang === 'en') {
    prompt = `My 7-day KFlow summary: ${wk.workoutsCount} workouts, average ${wk.avgCal} kcal and ${wk.avgProt}g protein (goal ${data.settings.calGoal} kcal / ${data.settings.protGoal}g), ${fmtMinutes(wk.focusSum)} total focus, ${wk.budgetPct}% of monthly budget left. Summarize my week in max 3 clear sentences and suggest 1 concrete target for next week.`;
  } else if (lang === 'ru') {
    prompt = `Моя сводка KFlow за 7 дней: ${wk.workoutsCount} тренировок, в среднем ${wk.avgCal} ккал и ${wk.avgProt}г белка (цель ${data.settings.calGoal} ккал / ${data.settings.protGoal}г), фокус ${fmtMinutes(wk.focusSum)}, остаток бюджета ${wk.budgetPct}%. Оцени неделю в 3 коротких предложениях и предложи 1 конкретную цель на следующую неделю.`;
  } else if (lang === 'sr') {
    prompt = `Moj 7-dnevni KFlow pregled: ${wk.workoutsCount} treninga, prosek ${wk.avgCal} kcal i ${wk.avgProt}g proteina (cilj ${data.settings.calGoal} kcal / ${data.settings.protGoal}g), ukupno fokusa ${fmtMinutes(wk.focusSum)}, ostalo ${wk.budgetPct}% mesečnog budžeta. Prokomentariši nedelju u najviše 3 jasne rečenice i predloži 1 konkretan cilj za sledeću nedelju.`;
  } else {
    prompt = `Son 7 günlük KFlow özetim: ${wk.workoutsCount} antrenman, ortalama ${wk.avgCal} kcal ve ${wk.avgProt}g protein (hedefim ${data.settings.calGoal} kcal / ${data.settings.protGoal}g), toplam ${fmtMinutes(wk.focusSum)} odaklanma, aylık bütçemin %${wk.budgetPct} kadarı kaldı. Bu haftamı en fazla 3 net cümlede yorumla ve gelecek hafta için tek bir somut hedef öner.`;
  }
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
  const pack = T();
  if (type === 'interval') return pack.everyXDays ? pack.everyXDays(r.interval || 2) : `Her ${r.interval || 2} günde`;
  if (type === 'weekly') {
    const wd = weekdayNames();
    const sorted = WEEKDAY_ORDER.filter(d => (r.days || []).includes(d));
    return sorted.map(d => wd[d]).join(', ') || pack.weeklyLbl || 'Haftalık';
  }
  return pack.everyDay || 'Her gün';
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
  animateEntrance = true;
  renderAll();
}

function goToday() {
  selectedDate = getDateKey();
  selectedWorkoutDay = new Date().getDay();
  animateEntrance = true;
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
    + (day.tasks ? day.tasks.filter(tItem => tItem.done).length : 0);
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
  const wd = weekdayNames();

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
        <span class="strip-day-name">${esc(wd[cur.getDay()])}</span>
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
  const monthName = calViewDate.toLocaleDateString(T().locale || 'tr-TR', { month: 'long', year: 'numeric' });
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
  const changed = key !== selectedDate;
  selectedDate = key;
  selectedWorkoutDay = parseDateKey(key).getDay();
  closeModal('calendarModal');
  if (changed) animateEntrance = true;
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
function changeWater(delta) {
  const day = getDay();
  day.water = Math.max(0, Math.min(Math.max(30, data.settings.waterGoal), day.water + delta));
  if (delta > 0) playSound(day.water === data.settings.waterGoal ? 'coin' : 'pop');
  saveData({ softList: true });
  if (delta > 0) {
    const facts = T().waterFacts || [];
    if (day.water === data.settings.waterGoal) showToast('✓ ' + t('waterTracking'));
    else if (day.water % 3 === 0 && facts.length) showToast(facts[Math.floor(Math.random() * facts.length)]);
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
  } else if (repeat === 'interval') {
    const interval = Math.max(2, Math.min(90, parseInt(document.getElementById('repeatIntervalDays').value, 10) || 4));
    data.routines.push({ id: Date.now(), text, time: timeInp.value || '', repeat: 'interval', interval, startDate: selectedDate });
  } else if (repeat === 'weekly') {
    if (selectedWeekdays.size === 0) return showToast('!');
    data.routines.push({ id: Date.now(), text, time: timeInp.value || '', repeat: 'weekly', days: [...selectedWeekdays] });
  }

  inp.value = '';
  timeInp.value = '';
  resetRepeatUI();
  playSound('pop');
  saveData();
}

function carryOverTasks() {
  const day = getDay();
  const pending = day.tasks.filter(tItem => !tItem.done);
  if (pending.length === 0) return;
  const nextObj = parseDateKey(selectedDate);
  nextObj.setDate(nextObj.getDate() + 1);
  const nextDay = getDay(getDateKey(nextObj));
  let offset = 0;
  for (const item of pending) {
    nextDay.tasks.push({ id: Date.now() + (++offset), text: item.text, time: item.time || '', done: false });
  }
  day.tasks = day.tasks.filter(tItem => tItem.done);
  playSound('pop');
  saveData();
  showToast(`→ ${pending.length}`);
}

function toggleRoutineDone(id, el) {
  const day = getDay();
  const idx = day.doneRoutines.indexOf(id);
  const nowDone = idx < 0;
  if (nowDone) {
    day.doneRoutines.push(id);
    playSound('pop');
  } else {
    day.doneRoutines.splice(idx, 1);
  }
  if (el) el.closest('.task-main')?.classList.toggle('done', nowDone);
  saveData({ softList: true });
}

function deleteRoutine(id) {
  if (!confirm('?')) return;
  data.routines = data.routines.filter(r => r.id !== id);
  saveData();
}

function toggleTaskDone(id, el) {
  const day = getDay();
  const item = day.tasks.find(x => x.id === id);
  if (item) {
    item.done = !item.done;
    if (item.done) playSound('pop');
    if (el) el.closest('.task-main')?.classList.toggle('done', item.done);
  }
  saveData({ softList: true });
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
    box.textContent = t('profilePreviewEmpty');
    return;
  }
  const fmt = T().profilePreviewFmt;
  box.innerHTML = typeof fmt === 'function' ? fmt(res.cal, res.prot, res.water) : `${res.cal} kcal · ${res.prot}g · ${res.water}`;
}

function saveProfile(andAskAI = false) {
  const age = document.getElementById('profAge').value.trim();
  const gender = document.getElementById('profGender').value;
  const height = document.getElementById('profHeight').value.trim();
  const weight = document.getElementById('profWeight').value.trim();
  const goal = document.getElementById('profGoal').value;
  const workoutsPerWeek = parseInt(document.getElementById('profWorkouts').value, 10) || 4;

  const res = computeProfileTargets(age, gender, height, weight, goal, workoutsPerWeek);
  if (!res) return showToast(t('profilePreviewEmpty'));

  data.profile = { age: Number(age), gender, height: Number(height), weight: round2(Number(weight)), goal, workoutsPerWeek };
  data.settings.calGoal = res.cal;
  data.settings.protGoal = res.prot;
  data.settings.waterGoal = res.water;
  data.weight = String(round2(Number(weight)));
  recordWeightHistory(round2(Number(weight)));

  closeModal('profileModal');
  playSound('coin');
  saveData();
  showToast(`${res.cal} kcal · ${res.prot}g`);

  if (andAskAI) {
    const lang = data.settings.lang || 'tr';
    const goalText = t({ recomp: 'goalRecomp', cut: 'goalCut', bulk: 'goalBulk', maintain: 'goalMaintain' }[goal] || 'goalRecomp');
    let prompt;
    if (lang === 'en') {
      prompt = `My profile: ${age}yo, ${gender}, ${height} cm, ${weight} kg. Goal: ${goalText}, ${workoutsPerWeek} workouts/week. Targets: ${res.cal} kcal and ${res.prot}g protein. Create a weekly workout program for me and a brief sample meal outline.`;
    } else if (lang === 'ru') {
      prompt = `Мой профиль: ${age} лет, ${gender === 'female' ? 'жен.' : 'муж.'}, ${height} см, ${weight} кг. Цель: ${goalText}, ${workoutsPerWeek} тренировок в неделю. Норма: ${res.cal} ккал и ${res.prot}г белка. Составь недельную программу тренировок и короткий пример питания.`;
    } else if (lang === 'sr') {
      prompt = `Moj profil: ${age} god., ${gender === 'female' ? 'žensko' : 'muško'}, ${height} cm, ${weight} kg. Cilj: ${goalText}, ${workoutsPerWeek} treninga nedeljno. Ciljevi: ${res.cal} kcal i ${res.prot}g proteina. Napravi mi nedeljni program treninga i kratak primer ishrane.`;
    } else {
      prompt = `Profilim: ${age} yaş, ${gender === 'female' ? 'kadın' : 'erkek'}, ${height} cm, ${weight} kg. Hedefim ${goalText}, haftada ${workoutsPerWeek} gün spor yapıyorum. Günlük hedeflerim ${res.cal} kcal ve ${res.prot}g protein. Bana haftalık antrenman programı oluştur ve kısa bir örnek beslenme düzeni ver.`;
    }
    jumpToTab('ai');
    setTimeout(() => quickAsk(prompt, true), 120);
  }
}

// --- SPOR & BESLENME ---
function setFitnessSub(sub, fromUser = true) {
  const next = sub === 'workout' ? 'workout' : 'nutrition';
  const changed = next !== fitnessSubTab;
  fitnessSubTab = next;
  document.getElementById('fitSubNutrition').classList.toggle('active', fitnessSubTab === 'nutrition');
  document.getElementById('fitSubWorkout').classList.toggle('active', fitnessSubTab === 'workout');
  const nutPanel = document.getElementById('fitnessNutritionPanel');
  const wkPanel = document.getElementById('fitnessWorkoutPanel');
  nutPanel.hidden = fitnessSubTab !== 'nutrition';
  wkPanel.hidden = fitnessSubTab !== 'workout';
  if (fromUser && changed) {
    animateEntrance = true;
    replayScreenCards(fitnessSubTab === 'nutrition' ? nutPanel : wkPanel);
    renderAll();
  }
}

function addMacro(customName, customCal, customProt) {
  const name = customName !== undefined ? customName : (document.getElementById('manualMealName').value.trim() || t('mealDefault'));
  const cal = customCal !== undefined ? customCal : (parseInt(document.getElementById('calInput').value, 10) || 0);
  const prot = customProt !== undefined ? customProt : (parseInt(document.getElementById('protInput').value, 10) || 0);
  if (![cal, prot].every(v => Number.isFinite(v) && v >= 0) || (!cal && !prot)) {
    return showToast('!');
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
  showToast(`${name} (+${cal} kcal, +${prot}g)`);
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
  } else {
    data.favMeals.unshift({ id: Date.now(), name: m.name, cal: m.cal, prot: m.prot });
    if (data.favMeals.length > 12) data.favMeals = data.favMeals.slice(0, 12);
    playSound('pop');
    showToast(`★ ${m.name}`);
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
  renderWorkoutPanel(getDay(), false, false);
}

function saveWorkoutDayTitle() {
  const key = String(selectedWorkoutDay);
  data.workoutPlan[key] ??= { title: '', exercises: [] };
  data.workoutPlan[key].title = document.getElementById('workoutDayTitle').value.trim();
  saveData({ softList: true });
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

function toggleExerciseDone(exId, el) {
  const day = getDay();
  const idx = day.doneExercises.indexOf(exId);
  const nowDone = idx < 0;
  if (nowDone) {
    day.doneExercises.push(exId);
    playSound('pop');
  } else {
    day.doneExercises.splice(idx, 1);
  }
  if (el) el.closest('.task-main')?.classList.toggle('done', nowDone);
  saveData({ softList: true });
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
  const wd = weekdayNames();
  const title = slot.title || `${wd[selectedWorkoutDay]} · ${t('workout')}`;
  const summary = slot.exercises.length > 0 ? `${title} (${doneCount}/${slot.exercises.length} ${t('moveWord')})` : title;
  const dateStr = parseDateKey(selectedDate).toLocaleDateString(T().locale || 'tr-TR', { day: 'numeric', month: 'short' });
  data.workouts.unshift({ id: Date.now(), text: summary, date: dateStr, dateKey: selectedDate });
  playSound('coin');
  saveData();
  showToast(`✓ ${title}`);
}

function openPresetModal() {
  document.getElementById('presetModal').classList.add('open');
}

function applyWorkoutPreset(presetKey) {
  if (!confirm('?')) return;
  data.workoutPlan = buildPlanFromPreset(presetKey);
  closeModal('presetModal');
  playSound('coin');
  saveData();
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
      sendNotification(txExtra('restDoneTitle'), txExtra('restDoneBody'));
      showToast(txExtra('restDoneTitle'));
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
  const raw = parseFloat(String(document.getElementById('weightInput').value).replace(',', '.'));
  if (!Number.isFinite(raw) || raw < 25 || raw > 260) return showToast('!');
  const val = round2(raw);
  data.weight = String(val);
  data.profile.weight = val;
  recordWeightHistory(val);
  document.getElementById('weightInput').value = '';
  playSound('pop');
  saveData();
  showToast(`${val} kg`);
}

function addWorkout() {
  const inp = document.getElementById('workoutInput');
  const text = inp.value.trim();
  if (!text) return;
  const dateStr = parseDateKey(selectedDate).toLocaleDateString(T().locale || 'tr-TR', { day: 'numeric', month: 'short' });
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
    return showToast('Max 8 MB (JPG/PNG/WebP)');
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
    img.onerror = () => { clearMealPhoto(); showToast('!'); };
    img.src = ev.target.result;
  };
  reader.onerror = () => { clearMealPhoto(); showToast('!'); };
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
  if (!text && !currentMealImageBase64) return showToast('!');
  const requestedDay = selectedDate;
  const btn = document.getElementById('analyzeMealBtn');
  if (btn.disabled) return;
  lastAiMeal = null;
  const box = document.getElementById('aiMealResult');
  btn.disabled = true;
  btn.textContent = '...';
  box.style.display = 'block';
  box.innerHTML = `<span style="font-size:13px; color:var(--muted);">${esc(t('aiAnalyzing'))}</span>`;
  try {
    const res = await fetch('/api/ai', {
      signal: AbortSignal.timeout(25000),
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode: 'meal', text, imageBase64: currentMealImageBase64, lang: data.settings.lang || 'tr' })
    });
    if (!res.headers.get('content-type')?.includes('application/json')) {
      throw new Error('AI unavailable');
    }
    const json = await res.json();
    if (!res.ok || json.error) throw new Error(json.error || 'AI error');
    if (!Number.isFinite(json.calories) || !Number.isFinite(json.protein) || json.calories < 0 || json.protein < 0) {
      throw new Error('Parse error');
    }
    lastAiMeal = { ...json, date: requestedDay };
    box.innerHTML = `
      <div style="font-weight:700; font-size:14px; margin-bottom:4px;">${esc(json.name || t('mealDefault'))}</div>
      <div style="font-size:13px; color:var(--muted); margin-bottom:8px;">
        ${esc(t('aiEstimated'))} <strong id="aiMealCalAnim" style="color:var(--amber);">0 kcal</strong> &bull; <strong id="aiMealProtAnim" style="color:var(--green);">0g</strong>
        ${json.note ? `<div style="margin-top:4px; font-size:12px;">${esc(json.note)}</div>` : ''}
      </div>
      <button type="button" class="btn btn-green btn-sm" data-click="confirmAiMeal">${esc(t('aiConfirmAdd'))}</button>
    `;
    animateNumber(document.getElementById('aiMealCalAnim'), json.calories, v => `${Math.round(v)} kcal`, { fromZero: true, duration: 850 });
    animateNumber(document.getElementById('aiMealProtAnim'), json.protein, v => `${Math.round(v)}g ${t('protein').toLowerCase()}`, { fromZero: true, duration: 850 });
    playSound('pop');
  } catch (err) {
    box.innerHTML = `<span style="font-size:12.5px; color:var(--coral);">${esc(err.name === 'TimeoutError' ? 'Timeout' : err.message)}</span>`;
  } finally {
    btn.disabled = false;
    btn.textContent = t('calculate');
  }
}

function confirmAiMeal() {
  if (!lastAiMeal) return;
  if (lastAiMeal.date !== selectedDate) return;
  addMacro(lastAiMeal.name || t('mealDefault'), parseInt(lastAiMeal.calories, 10) || 0, parseInt(lastAiMeal.protein, 10) || 0);
  document.getElementById('aiMealResult').style.display = 'none';
  document.getElementById('mealTextInput').value = '';
  clearMealPhoto();
  lastAiMeal = null;
}

// --- GELİŞİM: AYARLANABİLİR ODAK ZAMANLAYICI & PROJELER ---
function formatClock(totalSec) {
  const s = Math.max(0, Math.floor(totalSec));
  const m = String(Math.floor(s / 60)).padStart(2, '0');
  const sec = String(s % 60).padStart(2, '0');
  return `${m}:${sec}`;
}

function updateTimerUI() {
  const targetMin = getFocusMinutesSetting();
  const targetSec = targetMin * 60;
  const displaySec = timerMode === 'pomo' ? Math.max(0, targetSec - timerElapsedSec) : timerElapsedSec;

  const dispEl = document.getElementById('timerDisplay');
  if (dispEl) dispEl.textContent = formatClock(displaySec);

  const startBtn = document.getElementById('timerStartBtn');
  if (startBtn) startBtn.textContent = timerRunning ? t('pause') : (timerElapsedSec > 0 ? t('resume') : t('start'));

  const finishBtn = document.getElementById('timerFinishBtn');
  if (finishBtn) finishBtn.classList.toggle('visible', timerElapsedSec > 0);

  const pomoBtn = document.getElementById('timerModePomo');
  if (pomoBtn) {
    pomoBtn.classList.toggle('active', timerMode === 'pomo');
    pomoBtn.textContent = `${targetMin} ${T().minShort || 'dk'}`;
  }
  document.getElementById('timerModeFree')?.classList.toggle('active', timerMode === 'free');

  const presetRow = document.getElementById('timerPresetRow');
  if (presetRow) {
    presetRow.hidden = timerMode !== 'pomo';
    presetRow.classList.toggle('locked', timerRunning || timerElapsedSec > 0);
    presetRow.querySelectorAll('.timer-chip').forEach(ch => {
      ch.classList.toggle('active', Number(ch.dataset.min) === targetMin);
    });
  }

  const customInp = document.getElementById('customTimerMin');
  if (customInp && document.activeElement !== customInp) customInp.value = String(targetMin);

  const proj = data.projects.find(p => p.id === timerProjectId);
  if (!proj) timerProjectId = null;
  const lbl = document.getElementById('timerProjectLabel');
  if (lbl) lbl.textContent = proj ? proj.name : t('generalFocus');
}

function setTimerMode(mode) {
  if (timerRunning) return;
  timerMode = mode === 'free' ? 'free' : 'pomo';
  timerElapsedSec = 0;
  updateTimerUI();
}

function setFocusDuration(minutes) {
  if (timerRunning || timerElapsedSec > 0) return;
  const clamped = Math.max(1, Math.min(180, Math.round(Number(minutes) || 25)));
  data.settings.focusMinutes = clamped;
  timerMode = 'pomo';
  playSound('pop');
  saveData({ softList: true });
}

function setCustomTimerMin() {
  const inp = document.getElementById('customTimerMin');
  if (!inp) return;
  setFocusDuration(inp.value);
}

function selectFocusProject(id) {
  timerProjectId = timerProjectId === id ? null : id;
  renderGrowth(false, false);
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
  const targetSec = getFocusMinutesSetting() * 60;
  timerInterval = setInterval(() => {
    const now = Date.now();
    const delta = Math.floor((now - timerLastTick) / 1000);
    if (delta <= 0) return;
    timerLastTick += delta * 1000;
    timerElapsedSec += delta;
    if (timerMode === 'pomo' && timerElapsedSec >= targetSec) {
      timerElapsedSec = targetSec;
      finishFocusTimer(true);
      return;
    }
    updateTimerUI();
  }, 500);
  updateTimerUI();
}

function finishFocusTimer(autoComplete = false) {
  if (!autoComplete && timerElapsedSec === 0) return;
  const mins = autoComplete ? getFocusMinutesSetting() : Math.max(1, Math.round(timerElapsedSec / 60));
  timerRunning = false;
  clearInterval(timerInterval);
  timerInterval = null;
  timerElapsedSec = 0;

  const day = getDay(getDateKey());
  day.focusMinutes = (day.focusMinutes || 0) + mins;
  const proj = data.projects.find(p => p.id === timerProjectId);
  if (proj) proj.focusMinutes = (proj.focusMinutes || 0) + mins;

  playSound('coin');
  if (autoComplete) sendNotification(txExtra('focusDoneTitle'), txExtra('focusDoneBody'));
  saveData();
  updateTimerUI();
  showToast(`+${fmtMinutes(mins)}`);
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
  if (!confirm('?')) return;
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

function toggleProjectStep(projectId, stepId, el) {
  const p = data.projects.find(x => x.id === projectId);
  if (!p || !p.steps) return;
  const s = p.steps.find(x => x.id === stepId);
  if (!s) return;
  s.done = !s.done;
  recalcProjectProgress(p);
  playSound(s.done && p.progress === 100 ? 'coin' : 'pop');

  if (el) {
    el.closest('.step-main')?.classList.toggle('done', s.done);
    const card = el.closest('.project-card-item');
    if (card) {
      const doneCount = p.steps.filter(st => st.done).length;
      const metaEl = card.querySelector('.project-meta');
      if (metaEl) metaEl.textContent = `${doneCount}/${p.steps.length} ${t('stepWord')} (%${p.progress}) · ${fmtMinutes(p.focusMinutes || 0)}`;
      const barEl = card.querySelector('.progress-fill');
      if (barEl) barEl.style.width = `${p.progress}%`;
    }
  }
  saveData({ softList: true });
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
    sel.innerHTML = list.map(c => `<option value="${esc(c)}">${esc(catLabel(c))}</option>`).join('');
    if (list.includes(current)) sel.value = current;
  }
  const fixedSel = document.getElementById('fixedCategory');
  if (fixedSel) {
    const currentFixed = fixedSel.value;
    const fList = EXPENSE_CATS.filter(c => c !== 'Birikim Aktarımı');
    fixedSel.innerHTML = fList.map(c => `<option value="${esc(c)}">${esc(catLabel(c))}</option>`).join('');
    if (fList.includes(currentFixed)) fixedSel.value = currentFixed;
  }
}

function setBudgetSub(sub, fromUser = true) {
  const next = sub === 'plan' ? 'plan' : 'tx';
  const changed = next !== budgetSubTab;
  budgetSubTab = next;
  document.getElementById('budgetSubTx').classList.toggle('active', budgetSubTab === 'tx');
  document.getElementById('budgetSubPlan').classList.toggle('active', budgetSubTab === 'plan');
  const txP = document.getElementById('budgetTxPanel');
  const plP = document.getElementById('budgetPlanPanel');
  txP.hidden = budgetSubTab !== 'tx';
  plP.hidden = budgetSubTab !== 'plan';
  if (fromUser && changed) {
    animateEntrance = true;
    replayScreenCards(budgetSubTab === 'tx' ? txP : plP);
    renderAll();
  }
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
  const amount = parseFloat(String(document.getElementById('fixedAmount').value).replace(',', '.'));
  if (!title || !Number.isFinite(amount) || amount <= 0) return showToast('!');
  data.fixedExpenses.push({ id: Date.now(), title, amount: round2(amount), category, active: true });
  closeModal('fixedModal');
  budgetAnimPending = true;
  playSound('cashOut');
  saveData();
  showToast(`−${fmtNum(amount)} ${data.settings.currency}`);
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
  if (!confirm('?')) return;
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
  const val = parseFloat(String(document.getElementById('monthlyIncomeInput').value).replace(',', '.'));
  if (!Number.isFinite(val) || val < 0) return showToast('!');
  data.monthlyIncome = round2(val);
  closeModal('incomeModal');
  budgetAnimPending = true;
  playSound('cashIn');
  saveData();
}

function addGoal() {
  const name = document.getElementById('goalName').value.trim();
  const target = parseFloat(String(document.getElementById('goalTarget').value).replace(',', '.'));
  if (!name || !Number.isFinite(target) || target <= 0) return showToast('!');
  data.goals.push({ id: Date.now(), name, saved: 0, target: round2(target) });
  closeModal('goalAddModal');
  playSound('pop');
  saveData();
}

function setGoalMode(mode) {
  goalModalMode = mode === 'sub' ? 'sub' : 'add';
  document.getElementById('goalModeAdd').classList.toggle('active', goalModalMode === 'add');
  document.getElementById('goalModeSub').classList.toggle('active', goalModalMode === 'sub');
  document.getElementById('moneyLinkCashLabel').textContent = goalModalMode === 'add' ? t('linkCashAdd') : t('linkCashSub');
}

function openMoneyModal(id) {
  activeGoalId = id;
  const g = data.goals.find(x => x.id === id);
  document.getElementById('moneyModalTitle').textContent = g ? `${g.name} (${data.settings.currency})` : t('moneyModalTitle');
  document.getElementById('moneyDeltaInput').value = '';
  document.getElementById('moneyLinkCash').checked = true;
  setGoalMode('add');
  document.getElementById('moneyModal').classList.add('open');
  setTimeout(() => document.getElementById('moneyDeltaInput').focus(), 100);
}

function confirmAddMoney() {
  const raw = parseFloat(String(document.getElementById('moneyDeltaInput').value).replace(',', '.'));
  if (!Number.isFinite(raw) || raw === 0 || activeGoalId == null) return showToast('!');
  const g = data.goals.find(x => x.id === activeGoalId);
  if (!g) return;

  const amount = round2(Math.abs(raw));
  const mode = raw < 0 ? 'sub' : goalModalMode;
  const linkCash = document.getElementById('moneyLinkCash').checked;
  const dateStr = parseDateKey(selectedDate).toLocaleDateString(T().locale || 'tr-TR', { day: 'numeric', month: 'short' });
  const monthKey = selectedDate.slice(0, 7);

  budgetAnimPending = true;
  if (mode === 'add') {
    g.saved = round2(g.saved + amount);
    if (linkCash) {
      data.transactions.unshift({
        id: Date.now(),
        title: g.name,
        amount,
        type: 'out',
        category: 'Birikim Aktarımı',
        date: dateStr,
        month: monthKey
      });
    }
    playSound('cashIn');
    showToast(`+${fmtNum(amount)} ${data.settings.currency}`);
  } else {
    const deducted = round2(Math.min(g.saved, amount));
    if (deducted <= 0) return showToast('!');
    g.saved = round2(g.saved - deducted);
    if (linkCash) {
      data.transactions.unshift({
        id: Date.now(),
        title: g.name,
        amount: deducted,
        type: 'in',
        category: 'Birikimden Çekim',
        date: dateStr,
        month: monthKey
      });
    }
    playSound('cashOut');
    showToast(`−${fmtNum(deducted)} ${data.settings.currency}`);
  }

  closeModal('moneyModal');
  saveData();
}

function deleteGoal(id) {
  if (!confirm('?')) return;
  data.goals = data.goals.filter(x => x.id !== id);
  saveData();
}

function addTx() {
  const cat = document.getElementById('txCategory').value || 'Diğer';
  const titleInput = document.getElementById('txTitle').value.trim();
  const title = titleInput || catLabel(cat);
  const amount = parseFloat(String(document.getElementById('txAmount').value).replace(',', '.'));
  if (!Number.isFinite(amount) || amount <= 0) return showToast('!');
  const dateStr = parseDateKey(selectedDate).toLocaleDateString(T().locale || 'tr-TR', { day: 'numeric', month: 'short' });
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
  showToast(`${txMode === 'in' ? '+' : '−'}${fmtNum(amount)} ${data.settings.currency}`);
}

function deleteTx(id) {
  budgetAnimPending = true;
  data.transactions = data.transactions.filter(x => x.id !== id);
  saveData();
}

// --- AYARLAR & YEDEK ---
function openSettings() {
  document.getElementById('setLang').value = data.settings.lang || 'tr';
  document.getElementById('setWaterGoal').value = data.settings.waterGoal;
  document.getElementById('setCalGoal').value = data.settings.calGoal;
  document.getElementById('setProtGoal').value = data.settings.protGoal;
  document.getElementById('setCurrency').value = data.settings.currency;
  document.getElementById('setSound').checked = data.settings.sound !== false;
  updateNotificationButtonUI();
  document.getElementById('settingsModal').classList.add('open');
}

function saveSettings() {
  const nextLang = document.getElementById('setLang').value;
  if (['tr', 'en', 'ru', 'sr'].includes(nextLang)) data.settings.lang = nextLang;
  data.settings.waterGoal = Math.max(1, parseInt(document.getElementById('setWaterGoal').value, 10) || 10);
  data.settings.calGoal = Math.max(500, parseInt(document.getElementById('setCalGoal').value, 10) || 2200);
  data.settings.protGoal = Math.max(20, parseInt(document.getElementById('setProtGoal').value, 10) || 130);
  data.settings.currency = document.getElementById('setCurrency').value;
  data.settings.sound = document.getElementById('setSound').checked;
  closeModal('settingsModal');
  saveData();
  showToast('✓');
}

function exportBackup() {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `kflow-yedek-${getDateKey()}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast('✓');
}

async function importBackup(e) {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  if (file.size > 8 * 1024 ** 2) return showToast('Max 8 MB');
  try {
    const next = validateData(JSON.parse(await file.text()));
    if (!confirm('?')) return;
    localStorage.setItem(V2_KEY, JSON.stringify(next));
    data = next;
    storageBlocked = false;
    document.getElementById('saveWarning').hidden = true;
    closeModal('settingsModal');
    animateEntrance = true;
    renderAll();
    showToast('✓');
  } catch {
    showToast('!');
  }
}

// --- TAM EKRAN KFLOW AI SOHBET + TEK TIKLA PROGRAMA AKTARMA ---
function syncSharePill() {
  const checked = document.getElementById('shareDay').checked;
  document.getElementById('shareDayPill').classList.toggle('active', checked);
}

function clearChat() {
  aiHistory = [];
  aiActions = [];
  const box = document.getElementById('chatBox');
  box.querySelectorAll('.msg').forEach(m => m.remove());
  document.getElementById('aiWelcome').hidden = false;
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

function appendAiActionButton(msgEl, action) {
  if (!msgEl || !action || !action.type) return;
  const aid = aiActions.push(action) - 1;
  const label = action.type === 'workout_plan' ? txExtra('applyWorkout') : txExtra('applyRoutines');
  const wrap = document.createElement('div');
  wrap.className = 'ai-action-wrap';
  wrap.innerHTML = `<button type="button" class="ai-action-btn" data-click="applyAiAction" data-aid="${aid}">${esc(label)}</button>`;
  msgEl.appendChild(wrap);
}

function applyAiAction(aid, btn) {
  const action = aiActions[aid];
  if (!action || (btn && btn.classList.contains('applied'))) return;

  if (action.type === 'workout_plan' && action.plan) {
    const nextPlan = {};
    let seed = Date.now();
    for (const d of ['0', '1', '2', '3', '4', '5', '6']) {
      const slot = action.plan[d] || { title: '', exercises: [] };
      nextPlan[d] = {
        title: String(slot.title || '').trim(),
        exercises: (Array.isArray(slot.exercises) ? slot.exercises : [])
          .filter(x => typeof x === 'string' && x.trim())
          .map(text => ({ id: ++seed, text: text.trim() }))
      };
    }
    data.workoutPlan = nextPlan;
    playSound('coin');
    saveData();
    if (btn) {
      btn.classList.add('applied');
      btn.textContent = txExtra('applied');
      btn.disabled = true;
    }
    showToast(txExtra('applied'));
    return;
  }

  if (action.type === 'routines' && Array.isArray(action.routines)) {
    let seed = Date.now();
    let added = 0;
    for (const item of action.routines) {
      if (!item || !item.text) continue;
      const entry = {
        id: ++seed,
        text: String(item.text).trim(),
        time: item.time || '',
        repeat: ['daily', 'interval', 'weekly'].includes(item.repeat) ? item.repeat : 'daily'
      };
      if (entry.repeat === 'interval') {
        entry.interval = Math.max(2, Math.min(90, Math.round(Number(item.interval) || 3)));
        entry.startDate = selectedDate;
      } else if (entry.repeat === 'weekly') {
        entry.days = Array.isArray(item.days) ? item.days : [1, 3, 5];
      }
      data.routines.push(entry);
      added++;
    }
    if (added > 0) {
      playSound('coin');
      saveData();
      if (btn) {
        btn.classList.add('applied');
        btn.textContent = txExtra('applied');
        btn.disabled = true;
      }
      showToast(`+${added} · ${txExtra('applied')}`);
    }
  }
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
    completed: day.tasks.filter(tItem => tItem.done).length + day.doneRoutines.filter(id => activeRoutines.some(r => r.id === id)).length,
    totalTasks: day.tasks.length + activeRoutines.length
  } : {};

  const box = document.getElementById('chatBox');
  try {
    const res = await fetch('/api/ai', {
      signal: AbortSignal.timeout(25000),
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode: 'chat', question, summary, history: aiHistory.slice(-6), lang: data.settings.lang || 'tr' })
    });
    if (!res.headers.get('content-type')?.includes('application/json')) {
      throw new Error('AI unavailable');
    }
    const json = await res.json();
    if (!res.ok || json.error) throw new Error(json.error || 'AI error');

    loadingMsg.textContent = json.reply;
    if (json.action) appendAiActionButton(loadingMsg, json.action);
    aiHistory.push({ role: 'user', text: question }, { role: 'model', text: json.reply });
    if (aiHistory.length > 12) aiHistory = aiHistory.slice(-12);
  } catch (err) {
    loadingMsg.textContent = err.name === 'TimeoutError' ? 'Timeout' : err.message;
  } finally {
    box.scrollTop = box.scrollHeight;
    btn.disabled = false;
  }
}

// --- EKRANI ÇİZ ---
function renderAll(opts = {}) {
  applyTheme();
  applyLanguage();

  const softList = Boolean(opts.softList);
  const fromZero = animateEntrance;
  animateEntrance = false;

  const day = getDay();
  const cur = data.settings.currency || '€';
  const todayKey = getDateKey();
  const locale = T().locale || 'tr-TR';

  const dObj = parseDateKey(selectedDate);
  const label = dObj.toLocaleDateString(locale, { day: 'numeric', month: 'long', weekday: 'short' });
  const isToday = selectedDate === todayKey;
  document.getElementById('selectedDateLabel').textContent = isToday ? `${t('today')} · ${label}` : label;
  document.getElementById('jumpTodayBtn').hidden = isToday;
  document.getElementById('streakCount').textContent = calcStreak();

  renderWeekStrip();

  const screen = document.querySelector('.screen.active').id;
  if (screen === 'today') renderToday(day, cur, fromZero, softList);
  if (screen === 'fitness') renderFitness(day, fromZero, softList);
  if (screen === 'growth') renderGrowth(fromZero, softList);
  if (screen === 'budget') renderBudget(cur, fromZero);
}

function renderToday(day, cur, fromZero = false, softList = false) {
  const wkCard = document.getElementById('weeklySummaryCard');
  wkCard.hidden = !weeklySummaryOpen;
  if (weeklySummaryOpen) {
    const wk = calcWeeklyStats();
    document.getElementById('wkWorkouts').textContent = `${wk.workoutsCount} ${t('sessions')}`;
    document.getElementById('wkAvgCal').textContent = wk.avgCal > 0 ? `${wk.avgCal} kcal` : '—';
    document.getElementById('wkFocus').textContent = fmtMinutes(wk.focusSum);
    document.getElementById('wkBudgetPct').textContent = `${wk.budgetPct}%`;
  }

  const score = calcDayScore(selectedDate);
  animateNumber(document.getElementById('dailyPercent'), score, v => `${Math.round(v)}%`, { fromZero, duration: fromZero ? 950 : 620 });
  setScoreRing(score, fromZero);

  const activeRoutines = getActiveRoutines(selectedDate);
  const totalTasks = activeRoutines.length + day.tasks.length;
  const doneTasks = day.doneRoutines.filter(id => activeRoutines.some(r => r.id === id)).length + day.tasks.filter(tItem => tItem.done).length;
  document.getElementById('heroTasks').textContent = `${doneTasks}/${totalTasks}`;
  document.getElementById('heroWater').textContent = `${day.water}/${data.settings.waterGoal}`;
  document.getElementById('heroCal').textContent = `${day.calories} kcal`;

  animateNumber(document.getElementById('waterVal'), day.water, v => String(Math.round(v)), { fromZero, duration: 700 });
  document.getElementById('waterGoalBadge').textContent = `/ ${data.settings.waterGoal}`;
  animateBar(document.getElementById('waterBar'), Math.min(100, (day.water / data.settings.waterGoal) * 100) + '%', fromZero);

  const remCal = data.settings.calGoal - day.calories;
  const calEl = document.getElementById('cockpitCal');
  calEl.style.color = remCal >= 0 ? 'var(--text)' : 'var(--amber)';
  animateNumber(calEl, Math.abs(remCal), v => (remCal >= 0 ? String(Math.round(v)) : `+${Math.round(v)}`), { fromZero, duration: 850 });
  document.getElementById('cockpitCalSub').textContent = remCal >= 0 ? t('remKcal') : t('overGoal');
  animateBar(document.getElementById('cockpitCalBar'), Math.min(100, (day.calories / data.settings.calGoal) * 100) + '%', fromZero);
  document.getElementById('cockpitProt').textContent = `${day.protein} / ${data.settings.protGoal}g ${t('protein').toLowerCase()}`;

  const bud = calcMonthBudget(selectedDate.slice(0, 7));
  const budEl = document.getElementById('cockpitBudget');
  budEl.style.color = bud.remaining < 0 ? 'var(--red)' : 'var(--text)';
  animateNumber(budEl, bud.remaining, v => `${fmtNum(v)} ${cur}`, { fromZero, duration: 850 });
  document.getElementById('cockpitSpent').textContent = `${fmtNum(bud.monthOut)} ${cur} ${t('spentWord')}`;

  document.getElementById('cockpitFocus').textContent = fmtMinutes(day.focusMinutes || 0);
  document.getElementById('cockpitProjects').textContent = `${data.projects.length} ${t('activeProjects')}`;

  const hasPending = day.tasks.some(tItem => !tItem.done);
  document.getElementById('carryOverBtn').hidden = !hasPending;

  if (softList) return;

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
          <button type="button" class="mini-icon-btn danger" aria-label="Delete" data-click="deleteRoutine" data-id="${r.id}">${ICONS.trash}</button>
        </div>
      </div>
    `;
  }).join('');

  const tasksHtml = day.tasks.map(tItem => `
    <div class="list-item">
      <label class="task-main ${tItem.done ? 'done' : ''}">
        <input type="checkbox" ${tItem.done ? 'checked' : ''} data-change="toggleTaskDone" data-id="${tItem.id}">
        <div class="task-text-wrap">
          <span class="task-text">${esc(tItem.text)}</span>
          ${tItem.time ? `<div class="task-badges"><span class="badge badge-time">${ICONS.clock} ${esc(tItem.time)}</span></div>` : ''}
        </div>
      </label>
      <div class="row-actions">
        <button type="button" class="mini-icon-btn danger" aria-label="Delete" data-click="deleteTask" data-id="${tItem.id}">${ICONS.trash}</button>
      </div>
    </div>
  `).join('');

  taskList.innerHTML = (routineHtml + tasksHtml) || `<div class="empty-msg">${esc(t('emptyTasks'))}</div>`;
}

function renderFitness(day, fromZero = false, softList = false) {
  setFitnessSub(fitnessSubTab, false);

  if (fitnessSubTab === 'nutrition') {
    document.getElementById('macroGoalLabel').textContent = `${data.settings.calGoal} kcal / ${data.settings.protGoal}g`;
    animateNumber(document.getElementById('calVal'), day.calories, v => String(Math.round(v)), { fromZero, duration: fromZero ? 900 : 720 });
    animateNumber(document.getElementById('protVal'), day.protein, v => String(Math.round(v)), { fromZero, duration: fromZero ? 900 : 720 });
    animateBar(document.getElementById('calBar'), Math.min(100, (day.calories / data.settings.calGoal) * 100) + '%', fromZero);
    animateBar(document.getElementById('protBar'), Math.min(100, (day.protein / data.settings.protGoal) * 100) + '%', fromZero);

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
            <button type="button" class="mini-icon-btn ${isFav ? 'starred' : ''}" aria-label="Fav" data-click="toggleFavMeal" data-id="${m.id}">${isFav ? ICONS.starFill : ICONS.star}</button>
            <button type="button" class="mini-icon-btn danger" aria-label="Delete" data-click="deleteMeal" data-id="${m.id}">${ICONS.x}</button>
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
          <button type="button" class="fav-chip-rm" aria-label="Remove" data-click="deleteFavMeal" data-id="${f.id}">${ICONS.x}</button>
        </div>
      `).join('');
    }
  } else {
    renderWorkoutPanel(day, fromZero, softList);
  }
}

function renderWorkoutPanel(day, fromZero = false, softList = false) {
  document.querySelectorAll('#workoutDayTabs .day-chip').forEach(b => {
    b.classList.toggle('active', Number(b.dataset.day) === selectedWorkoutDay);
  });

  const key = String(selectedWorkoutDay);
  const slot = data.workoutPlan[key] || { title: '', exercises: [] };
  const titleInp = document.getElementById('workoutDayTitle');
  if (document.activeElement !== titleInp) titleInp.value = slot.title || '';

  if (!softList) {
    const exList = document.getElementById('workoutExerciseList');
    exList.innerHTML = slot.exercises.length === 0
      ? `<div class="empty-msg">${esc(t('emptyExercises'))}</div>`
      : slot.exercises.map(ex => {
        const done = day.doneExercises.includes(ex.id);
        return `
          <div class="list-item">
            <label class="task-main ${done ? 'done' : ''}">
              <input type="checkbox" ${done ? 'checked' : ''} data-change="toggleExerciseDone" data-id="${ex.id}">
              <span class="task-text">${esc(ex.text)}</span>
            </label>
            <button type="button" class="mini-icon-btn danger" aria-label="Delete" data-click="deleteWorkoutExercise" data-id="${ex.id}">${ICONS.x}</button>
          </div>
        `;
      }).join('');
  }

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
    const locale = T().locale || 'tr-TR';
    chart.innerHTML = recent.map(r => {
      const pct = max === min ? 65 : Math.round(25 + ((Number(r.weight) - min) / span) * 70);
      const shortDate = parseDateKey(r.date).toLocaleDateString(locale, { day: 'numeric', month: 'numeric' });
      return `
        <div class="weight-col">
          <span class="weight-val">${r.weight}</span>
          <div class="weight-bar-wrap"><div class="weight-bar" data-target-h="${pct}%" style="height:${fromZero ? '0%' : pct + '%'};"></div></div>
          <span class="weight-date">${shortDate}</span>
        </div>
      `;
    }).join('');
    if (fromZero) {
      requestAnimationFrame(() => {
        chart.querySelectorAll('.weight-bar').forEach(b => { b.style.height = b.dataset.targetH; });
      });
    }
  }

  const workoutList = document.getElementById('workoutList');
  workoutList.innerHTML = data.workouts.length === 0 ? `<div class="empty-msg">${esc(t('emptyWorkouts'))}</div>` : data.workouts.map(w => `
    <div class="list-item">
      <div>
        <div style="font-size:14px;">${esc(w.text)}</div>
        <div style="font-size:11px; color:var(--muted);">${esc(w.date)}</div>
      </div>
      <button type="button" class="mini-icon-btn danger" aria-label="Delete" data-click="deleteWorkout" data-id="${w.id}">${ICONS.trash}</button>
    </div>
  `).join('');
}

function renderGrowth(fromZero = false, softList = false) {
  const totalFocus = Object.values(data.days).reduce((sum, d) => sum + (d.focusMinutes || 0), 0);
  document.getElementById('totalFocusBadge').textContent = fmtMinutes(totalFocus);
  updateTimerUI();

  if (softList) return;

  const projectList = document.getElementById('projectList');
  if (data.projects.length === 0) {
    projectList.innerHTML = `<div class="card"><div class="empty-msg">${esc(t('emptyProjects'))}</div></div>`;
    return;
  }

  projectList.innerHTML = data.projects.map(p => {
    const steps = p.steps || [];
    const doneCount = steps.filter(s => s.done).length;
    const pct = steps.length > 0 ? Math.round((doneCount / steps.length) * 100) : (p.progress || 0);
    const isFocused = timerProjectId === p.id;
    const meta = steps.length > 0
      ? `${doneCount}/${steps.length} ${t('stepWord')} (%${pct}) · ${fmtMinutes(p.focusMinutes || 0)}`
      : `%${pct} · ${fmtMinutes(p.focusMinutes || 0)}`;

    const stepsHtml = steps.length === 0
      ? `<div style="font-size:12px; color:var(--muted); padding:6px 0;">${esc(t('emptySteps'))}</div>`
      : steps.map(s => `
        <div class="step-item">
          <label class="step-main ${s.done ? 'done' : ''}">
            <input type="checkbox" ${s.done ? 'checked' : ''} data-change="toggleProjectStep" data-pid="${p.id}" data-sid="${s.id}">
            <span class="step-text">${esc(s.text)}</span>
          </label>
          <button type="button" class="mini-icon-btn danger" aria-label="Delete" data-click="deleteProjectStep" data-pid="${p.id}" data-sid="${s.id}">${ICONS.x}</button>
        </div>
      `).join('');

    return `
      <div class="card project-card-item ${fromZero ? 'anim-item' : ''}">
        <div class="project-head">
          <div style="min-width:0;">
            <div class="project-title">${esc(p.name)}</div>
            <div class="project-meta">${esc(meta)}</div>
          </div>
          <div class="project-actions">
            <button type="button" class="project-focus-btn ${isFocused ? 'active' : ''}" data-click="selectFocusProject" data-id="${p.id}">${esc(isFocused ? t('selectedBtn') : t('focusBtn'))}</button>
            <button type="button" class="mini-icon-btn danger" aria-label="Delete" data-click="deleteProject" data-id="${p.id}">${ICONS.trash}</button>
          </div>
        </div>
        <div class="progress-wrap"><div class="progress-fill" data-target-w="${pct}%" style="width:${fromZero ? '0%' : pct + '%'}; background:var(--coral);"></div></div>
        <div class="step-list">${stepsHtml}</div>
        <div class="step-add-row">
          <input type="text" id="stepInput-${p.id}" placeholder="${esc(t('stepPh'))}" data-keydown="addProjectStep" data-pid="${p.id}">
          <button type="button" class="btn btn-ghost btn-sm" data-click="addProjectStep" data-pid="${p.id}">${esc(t('add'))}</button>
        </div>
      </div>
    `;
  }).join('');

  if (fromZero) {
    requestAnimationFrame(() => {
      projectList.querySelectorAll('.progress-fill').forEach(b => { b.style.width = b.dataset.targetW; });
    });
  }
}

function renderBudget(cur, fromZero = false) {
  populateCategorySelect();
  setBudgetSub(budgetSubTab, false);

  const dObj = parseDateKey(selectedDate);
  const monthKey = selectedDate.slice(0, 7);
  const monthLabel = dObj.toLocaleDateString(T().locale || 'tr-TR', { month: 'long' });
  document.getElementById('budgetMonthLabel').textContent = monthLabel.charAt(0).toUpperCase() + monthLabel.slice(1);

  const { monthTxs, activeFixed, fixedOut, totalIn, monthOut, remaining } = calcMonthBudget(monthKey);
  const totalSaved = round2(data.goals.reduce((sum, g) => sum + g.saved, 0));

  const dur = budgetAnimPending ? 1100 : (fromZero ? 900 : 650);
  budgetAnimPending = false;

  const remEl = document.getElementById('remainingBudget');
  remEl.classList.toggle('negative', remaining < 0);
  animateNumber(remEl, remaining, v => `${fmtNum(v)} ${cur}`, { fromZero, duration: dur });
  animateNumber(document.getElementById('monthlyIncomeVal'), totalIn, v => `${fmtNum(v)} ${cur}`, { fromZero, duration: dur });
  animateNumber(document.getElementById('monthSpentVal'), monthOut, v => `${fmtNum(v)} ${cur}`, { fromZero, duration: dur });
  animateNumber(document.getElementById('totalSaved'), totalSaved, v => `${fmtNum(v)} ${cur}`, { fromZero, duration: dur });

  const spendPct = totalIn > 0 ? Math.min(100, Math.round((monthOut / totalIn) * 100)) : (monthOut > 0 ? 100 : 0);
  const spendBar = document.getElementById('budgetSpendBar');
  spendBar.style.background = spendPct >= 85 ? 'var(--red)' : (spendPct >= 60 ? 'var(--amber)' : 'var(--green)');
  animateBar(spendBar, `${spendPct}%`, fromZero);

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
    const catWrap = document.getElementById('categoryBreakdown');
    catWrap.innerHTML = catEntries.map(([cat, val]) => {
      const pct = monthOut > 0 ? Math.round((val / monthOut) * 100) : 0;
      const color = CAT_COLORS[cat] || 'var(--primary)';
      return `
        <div class="cat-item">
          <div class="cat-head">
            <span class="cat-name">${esc(catLabel(cat))}</span>
            <span class="cat-val">${fmtNum(val)} ${cur} (${pct}%)</span>
          </div>
          <div class="cat-bar-track">
            <div class="cat-bar-fill" data-target-w="${pct}%" style="width:${fromZero ? '0%' : pct + '%'}; background:${color};"></div>
          </div>
        </div>
      `;
    }).join('');
    if (fromZero) {
      requestAnimationFrame(() => {
        catWrap.querySelectorAll('.cat-bar-fill').forEach(b => { b.style.width = b.dataset.targetW; });
      });
    }
  }

  document.getElementById('txCountLabel').textContent = `${monthTxs.length} ${t('txWord')}`;
  const txList = document.getElementById('txList');
  txList.innerHTML = monthTxs.length === 0 ? `<div class="empty-msg">${esc(t('emptyTx'))}</div>` : monthTxs.map(tx => `
    <div class="list-item">
      <div style="min-width:0;">
        <div style="font-size:13.5px; font-weight:600; word-break:break-word;">${esc(tx.title)}</div>
        <div style="font-size:11px; color:var(--muted); margin-top:2px;">
          ${tx.category ? `<span class="tx-cat-badge">${esc(catLabel(tx.category))}</span>` : ''}${esc(tx.date)}
        </div>
      </div>
      <div style="display:flex; align-items:center; gap:6px; flex-shrink:0;">
        <strong style="font-size:14px; color:${tx.type === 'in' ? 'var(--green)' : 'var(--red)'};">
          ${tx.type === 'in' ? '+' : '−'}${fmtNum(tx.amount)} ${cur}
        </strong>
        <button type="button" class="mini-icon-btn danger" aria-label="Delete" data-click="deleteTx" data-id="${tx.id}">${ICONS.x}</button>
      </div>
    </div>
  `).join('');

  document.getElementById('fixedTotalLabel').textContent = `${fmtNum(fixedOut)} ${cur}`;
  const fixedList = document.getElementById('fixedList');
  fixedList.innerHTML = data.fixedExpenses.length === 0
    ? `<div class="empty-msg">${esc(t('emptyFixed'))}</div>`
    : data.fixedExpenses.map(f => {
      const active = f.active !== false;
      return `
        <div class="list-item ${active ? '' : 'paused'}">
          <label class="task-main">
            <input type="checkbox" ${active ? 'checked' : ''} data-change="toggleFixedExpense" data-id="${f.id}">
            <div class="task-text-wrap">
              <span class="task-text">${esc(f.title)}</span>
              <div style="font-size:11px; color:var(--muted);">${esc(catLabel(f.category || 'Diğer'))} · ${esc(active ? t('activeMonthly') : t('pausedLbl'))}</div>
            </div>
          </label>
          <div class="row-actions">
            <strong style="font-size:13.5px; color:${active ? 'var(--red)' : 'var(--muted)'}; margin-right:2px;">−${fmtNum(f.amount)} ${cur}</strong>
            <button type="button" class="mini-icon-btn danger" aria-label="Delete" data-click="deleteFixedExpense" data-id="${f.id}">${ICONS.trash}</button>
          </div>
        </div>
      `;
    }).join('');

  const goalList = document.getElementById('goalList');
  goalList.innerHTML = data.goals.length === 0
    ? `<div class="empty-msg">${esc(t('emptyGoals'))}</div>`
    : data.goals.map(g => {
      const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
      return `
        <div style="padding:12px 0; border-bottom:1px solid var(--border);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px; gap:8px;">
            <div style="min-width:0;">
              <strong style="font-size:14px;">${esc(g.name)}</strong>
              <div style="font-size:12px; color:var(--muted);">${fmtNum(g.saved)} ${cur} / ${fmtNum(g.target)} ${cur} (${pct}%)</div>
            </div>
            <div style="display:flex; align-items:center; gap:6px; flex-shrink:0;">
              <button type="button" class="btn btn-amber btn-sm" data-click="openMoneyModal" data-id="${g.id}">${esc(t('plusMinusMoney'))}</button>
              <button type="button" class="mini-icon-btn danger" aria-label="Delete" data-click="deleteGoal" data-id="${g.id}">${ICONS.trash}</button>
            </div>
          </div>
          <div class="progress-wrap"><div class="progress-fill" data-target-w="${pct}%" style="width:${fromZero ? '0%' : pct + '%'}; background:var(--amber);"></div></div>
        </div>
      `;
    }).join('');

  if (fromZero) {
    requestAnimationFrame(() => {
      goalList.querySelectorAll('.progress-fill').forEach(b => { b.style.width = b.dataset.targetW; });
    });
  }
}

const controls = {
  toggleTheme: () => toggleTheme(),
  openSettings: () => openSettings(),
  openCloudFromSettings: () => { closeModal('settingsModal'); openCloudModal(); },
  cloudBackdrop: (el, event) => { if (event.target === el) closeModal('cloudModal'); },
  closeCloudModal: () => closeModal('cloudModal'),
  cloudSignIn: () => cloudAuth('signin'),
  cloudSignUp: () => cloudAuth('signup'),
  toggleCloudAutoSync: () => toggleCloudAutoSync(),
  cloudPush: () => cloudPush(false),
  cloudPull: () => cloudPull(),
  cloudSignOut: () => cloudSignOut(),
  requestNotifications: () => requestNotifications(),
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
  setFitnessSub: el => setFitnessSub(el.dataset.sub, true),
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
  toggleExerciseDone: el => toggleExerciseDone(Number(el.dataset.id), el),
  deleteWorkoutExercise: el => deleteWorkoutExercise(Number(el.dataset.id)),
  completeDayWorkout: () => completeDayWorkout(),
  startRestTimer: el => startRestTimer(Number(el.dataset.sec)),
  stopRestTimer: () => stopRestTimer(),
  saveWeight: () => saveWeight(),
  addWorkout: () => addWorkout(),
  setTimerMode: el => setTimerMode(el.dataset.mode),
  setFocusDuration: el => setFocusDuration(Number(el.dataset.min)),
  setCustomTimerMin: () => setCustomTimerMin(),
  toggleFocusTimer: () => toggleFocusTimer(),
  finishFocusTimer: () => finishFocusTimer(false),
  resetFocusTimer: () => resetFocusTimer(),
  selectFocusProject: el => selectFocusProject(Number(el.dataset.id)),
  addProject: () => addProject(),
  deleteProject: el => deleteProject(Number(el.dataset.id)),
  addProjectStep: el => addProjectStep(Number(el.dataset.pid)),
  toggleProjectStep: el => toggleProjectStep(Number(el.dataset.pid), Number(el.dataset.sid), el),
  deleteProjectStep: el => deleteProjectStep(Number(el.dataset.pid), Number(el.dataset.sid)),
  setBudgetSub: el => setBudgetSub(el.dataset.sub, true),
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
  askDay: () => quickAsk(t('prompts.day'), true),
  askMeal: () => quickAsk(t('prompts.meal')),
  askFocus: () => quickAsk(t('prompts.focus')),
  sendToAI: () => sendToAI(),
  clearChat: () => clearChat(),
  toggleShareDay: () => syncSharePill(),
  applyAiAction: el => applyAiAction(Number(el.dataset.aid), el),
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
  toggleRoutineDone: el => toggleRoutineDone(Number(el.dataset.id), el),
  deleteRoutine: el => deleteRoutine(Number(el.dataset.id)),
  toggleTaskDone: el => toggleTaskDone(Number(el.dataset.id), el),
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
registerServiceWorker();
renderAll();