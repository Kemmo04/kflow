const LANG_NAMES = {
  tr: 'Türkçe',
  en: 'English',
  ru: 'Русский',
  sr: 'Srpski (latinica)'
};

function sanitizeAction(raw) {
  if (!raw || typeof raw !== 'object') return null;

  if (raw.type === 'workout_plan' && raw.plan && typeof raw.plan === 'object') {
    const plan = {};
    let hasAny = false;
    for (const d of ['0', '1', '2', '3', '4', '5', '6']) {
      const slot = raw.plan[d];
      if (slot && typeof slot === 'object') {
        const title = typeof slot.title === 'string' ? slot.title.trim().slice(0, 80) : '';
        const exercises = Array.isArray(slot.exercises)
          ? slot.exercises.filter(x => typeof x === 'string' && x.trim()).map(x => x.trim().slice(0, 120)).slice(0, 12)
          : [];
        if (title || exercises.length) hasAny = true;
        plan[d] = { title, exercises };
      } else {
        plan[d] = { title: '', exercises: [] };
      }
    }
    return hasAny ? { type: 'workout_plan', plan } : null;
  }

  if (raw.type === 'routines' && Array.isArray(raw.routines)) {
    const routines = [];
    for (const item of raw.routines.slice(0, 10)) {
      if (!item || typeof item !== 'object' || typeof item.text !== 'string' || !item.text.trim()) continue;
      const repeat = ['daily', 'interval', 'weekly'].includes(item.repeat) ? item.repeat : 'daily';
      const time = typeof item.time === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(item.time) ? item.time : '';
      const entry = { text: item.text.trim().slice(0, 100), time, repeat };
      if (repeat === 'interval') {
        entry.interval = Math.max(2, Math.min(90, Math.round(Number(item.interval) || 3)));
      }
      if (repeat === 'weekly') {
        const days = Array.isArray(item.days)
          ? [...new Set(item.days.map(Number).filter(n => Number.isInteger(n) && n >= 0 && n <= 6))]
          : [];
        if (days.length === 0) entry.repeat = 'daily';
        else entry.days = days;
      }
      routines.push(entry);
    }
    return routines.length ? { type: 'routines', routines } : null;
  }

  return null;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'GEMINI_API_KEY eksik.' });
  }

  const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
  const body = req.body || {};
  const mode = body.mode === 'meal' ? 'meal' : 'chat';
  const langCode = LANG_NAMES[body.lang] ? body.lang : 'tr';
  const langName = LANG_NAMES[langCode];

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;

    if (mode === 'meal') {
      const text = typeof body.text === 'string' ? body.text.trim().slice(0, 500) : '';
      const imageBase64 = typeof body.imageBase64 === 'string' ? body.imageBase64 : '';
      if (!text && !imageBase64) {
        return res.status(400).json({ error: 'Yemek bilgisi veya fotoğraf gerekli.' });
      }

      const parts = [
        {
          text: `Estimate total calories (kcal) and protein (grams) for this meal. Reply ONLY with valid JSON: {"name":"short meal name in ${langName}","calories":number,"protein":number,"note":"1 short sentence in ${langName}"}. User description: ${text || 'See photo'}`
        }
      ];
      if (imageBase64) {
        parts.push({ inline_data: { mime_type: 'image/jpeg', data: imageBase64 } });
      }

      const apiRes = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ role: 'user', parts }],
          generationConfig: { responseMimeType: 'application/json', temperature: 0.2 }
        })
      });

      const data = await apiRes.json();
      if (!apiRes.ok) {
        return res.status(502).json({ error: data?.error?.message || 'AI yanıt veremedi.' });
      }

      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      const cleaned = rawText.replace(/^```json\s*|\s*```$/g, '').trim();
      const parsed = JSON.parse(cleaned);

      return res.status(200).json({
        name: String(parsed.name || 'Meal').slice(0, 80),
        calories: Math.max(0, Math.round(Number(parsed.calories) || 0)),
        protein: Math.max(0, Math.round(Number(parsed.protein) || 0)),
        note: typeof parsed.note === 'string' ? parsed.note.slice(0, 180) : ''
      });
    }

    const question = typeof body.question === 'string' ? body.question.trim().slice(0, 2000) : '';
    if (!question) {
      return res.status(400).json({ error: 'Soru boş olamaz.' });
    }

    const summary = body.summary && typeof body.summary === 'object' ? body.summary : {};
    const summaryText = Object.keys(summary).length
      ? `User daily stats: ${JSON.stringify(summary)}`
      : 'User did not share daily stats.';

    const systemText = [
      `You are KFlow AI, a practical, concise personal coach for fitness, nutrition, focus, habits, and budgeting.`,
      `Always respond in ${langName}. Keep responses clear, structured, and actionable without unnecessary fluff.`,
      summaryText,
      `ACTION RULE: ONLY when the user explicitly asks for a weekly workout program/plan OR asks you to create/suggest daily or recurring routines, append ONE hidden block at the very end of your reply wrapped in <KFLOW_ACTION> and </KFLOW_ACTION> containing strict JSON.`,
      `For a weekly workout plan (keys "0"=Sun,"1"=Mon,"2"=Tue,"3"=Wed,"4"=Thu,"5"=Fri,"6"=Sat):`,
      `<KFLOW_ACTION>{"type":"workout_plan","plan":{"1":{"title":"Upper Body","exercises":["Push-ups 4x12","Pull-ups 4x8"]},"2":{"title":"Lower Body","exercises":["Squats 4x10"]},"3":{"title":"Rest","exercises":[]},"4":{"title":"Upper Body B","exercises":["Dips 3x12"]},"5":{"title":"Lower Body B","exercises":["Lunges 3x12"]},"6":{"title":"Walk","exercises":["30 min walk"]},"0":{"title":"Rest","exercises":[]}}}</KFLOW_ACTION>`,
      `For recurring routines:`,
      `<KFLOW_ACTION>{"type":"routines","routines":[{"text":"Morning stretch","time":"08:30","repeat":"daily"},{"text":"Change pillowcase","time":"","repeat":"interval","interval":4},{"text":"Face mask","time":"21:00","repeat":"weekly","days":[3,0]}]}</KFLOW_ACTION>`,
      `Write all titles/exercises/routine texts inside <KFLOW_ACTION> in ${langName}. Never mention the tag name in your visible text.`
    ].join('\n');

    const history = Array.isArray(body.history) ? body.history.slice(-6) : [];
    const contents = history
      .filter(h => h && (h.role === 'user' || h.role === 'model') && typeof h.text === 'string')
      .map(h => ({ role: h.role, parts: [{ text: h.text.slice(0, 1500) }] }));

    contents.push({ role: 'user', parts: [{ text: question }] });

    const apiRes = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemText }] },
        contents,
        generationConfig: { temperature: 0.65 }
      })
    });

    const data = await apiRes.json();
    if (!apiRes.ok) {
      return res.status(502).json({ error: data?.error?.message || 'AI yanıt veremedi.' });
    }

    const fullText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    let reply = fullText;
    let action = null;

    const match = fullText.match(/<KFLOW_ACTION>([\s\S]*?)<\/KFLOW_ACTION>/);
    if (match) {
      reply = fullText.replace(match[0], '').trim();
      try {
        action = sanitizeAction(JSON.parse(match[1].trim()));
      } catch {
        action = null;
      }
    }

    return res.status(200).json({ reply: reply || '...', action });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Sunucu hatası.' });
  }
}
