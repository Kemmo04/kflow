module.exports = async function handler(req, res) {
  const apiKey = process.env.GEMINI_API_KEY;
  const modelsToTry = [...new Set([
    process.env.GEMINI_MODEL,
    'gemini-3.8-flash-lite',
    'gemini-3.8-flash',
    'gemini-flash-latest',
    'gemini-flash-lite-latest'
  ].filter(Boolean))];

  function extractText(json) {
    const parts = json.candidates?.[0]?.content?.parts || [];
    const visible = parts.filter((p) => !p.thought && typeof p.text === 'string');
    return (visible.length ? visible : parts)
      .map((p) => p.text || '')
      .join('\n')
      .trim();
  }

  async function sendOnce(model, payload, timeoutMs) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    const started = Date.now();

    try {
      const apiRes = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal
      });

      const raw = await apiRes.text();
      let json;
      try {
        json = JSON.parse(raw);
      } catch {
        return { ok: false, status: apiRes.status, fallbackable: true, ms: Date.now() - started, message: 'Geçersiz yanıt' };
      }

      if (!apiRes.ok || json.error) {
        const msg = json.error?.message || `API hatası (${apiRes.status})`;
        const fallbackable =
          apiRes.status === 503 ||
          apiRes.status === 429 ||
          apiRes.status === 404 ||
          /high demand|overloaded|unavailable|not found|no longer available/i.test(msg);
        return { ok: false, status: apiRes.status, fallbackable, ms: Date.now() - started, message: msg };
      }

      const out = extractText(json);
      if (!out) {
        return { ok: false, status: 200, fallbackable: true, ms: Date.now() - started, message: 'Boş yanıt' };
      }
      return { ok: true, text: out, ms: Date.now() - started };
    } catch (err) {
      const isTimeout = err.name === 'AbortError';
      return {
        ok: false,
        status: 0,
        fallbackable: true,
        ms: Date.now() - started,
        message: isTimeout ? `${Math.round(timeoutMs / 1000)} sn zaman aşımı` : err.message
      };
    } finally {
      clearTimeout(timer);
    }
  }

  async function callModel(model, basePayload, timeoutMs) {
    const fastPayload = {
      ...basePayload,
      generationConfig: {
        ...(basePayload.generationConfig || {}),
        thinkingConfig: { thinkingLevel: 'minimal' }
      }
    };

    const first = await sendOnce(model, fastPayload, timeoutMs);
    if (first.ok) return first;

    // Model thinkingConfig parametresini kabul etmezse normal istekle tekrar dene
    if (first.status === 400) {
      return sendOnce(model, basePayload, timeoutMs);
    }
    return first;
  }

  async function listFlashModels() {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3000);
    try {
      const listRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`, {
        signal: controller.signal
      });
      const listJson = await listRes.json();
      return (listJson.models || [])
        .filter((m) => (m.supportedGenerationMethods || []).includes('generateContent') && /flash/i.test(m.name))
        .map((m) => m.name.replace('models/', ''))
        .slice(0, 6);
    } catch {
      return [];
    } finally {
      clearTimeout(timer);
    }
  }

  if (req.method === 'GET') {
    return res.status(200).json({
      durum: 'KFlow AI sunucusu calisiyor',
      apiAnahtariTanimliMi: Boolean(apiKey),
      modeller: modelsToTry
    });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Sadece POST isteği kabul edilir.' });
  }

  if (!apiKey) {
    return res.status(500).json({
      error: 'Vercel ayarlarında GEMINI_API_KEY görünmüyor. Ekleyip Redeploy yapmalısın.'
    });
  }

  async function askGemini(basePayload) {
    const deadline = Date.now() + 19500;
    const errors = [];

    for (const model of modelsToTry) {
      const remaining = deadline - Date.now();
      if (remaining < 3500) break;

      const timeoutMs = Math.min(8500, remaining);
      const result = await callModel(model, basePayload, timeoutMs);
      if (result.ok) return result.text;

      errors.push(`${model}: ${result.message}`);
      if (!result.fallbackable) break;
    }

    const available = await listFlashModels();
    const hint = available.length ? ` | Açık modeller: ${available.join(', ')}` : '';
    throw new Error(`AI yanıt veremedi (${errors.join(' | ')}${hint})`);
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const { mode } = body;

    // 1) YEMEK ANALİZİ
    if (mode === 'meal') {
      const text = typeof body.text === 'string' ? body.text.slice(0, 600).trim() : '';
      const imageBase64 = typeof body.imageBase64 === 'string' ? body.imageBase64 : null;

      if (!text && !imageBase64) {
        return res.status(400).json({ error: 'Fotoğraf veya yemek açıklaması gerekli.' });
      }

      const parts = [
        {
          text: `Beslenme uzmanısın. Verilen yemek bilgisinden (ve varsa fotoğraftan) yalnızca gördüğün/yazılan yiyeceklerin gerçekçi kalori ve proteinini hesapla; olmayan malzeme ekleme.
Sadece şu JSON formatında dön:
{"name": "Kısa yemek adı", "calories": 400, "protein": 25, "note": "En fazla 8 kelimelik Türkçe özet"}`
        }
      ];

      if (text) parts.push({ text: `Yemek: ${text}` });
      if (imageBase64) {
        parts.push({ inlineData: { mimeType: 'image/jpeg', data: imageBase64 } });
      }

      const rawText = await askGemini({
        contents: [{ parts }],
        generationConfig: {
          responseMimeType: 'application/json',
          temperature: 0.3,
          maxOutputTokens: 512
        }
      });

      const match = rawText.match(/\{[\s\S]*\}/);
      if (!match) {
        return res.status(500).json({ error: 'Yemek tahmini okunamadı, açıklamayı biraz daha net yazıp tekrar dene.' });
      }
      const parsed = JSON.parse(match[0]);

      return res.status(200).json({
        name: parsed.name || 'Tahmini Öğün',
        calories: Math.round(Number(parsed.calories) || 0),
        protein: Math.round(Number(parsed.protein) || 0),
        note: parsed.note || ''
      });
    }

    // 2) KİŞİSEL KOÇ SOHBETİ
    if (mode === 'chat') {
      const question = typeof body.question === 'string' ? body.question.slice(0, 2000).trim() : '';
      if (!question) return res.status(400).json({ error: 'Soru boş olamaz.' });

      const s = body.summary && typeof body.summary === 'object' ? body.summary : {};
      const hasSharedData = Boolean(s.date);

      const dataBlock = hasSharedData
        ? `Kullanıcının paylaştığı seçili gün verileri (${s.date}):
- Su: ${s.water ?? 0}/${s.waterGoal ?? 10} bardak
- Kalori: ${s.calories ?? 0}/${s.calGoal ?? 2200} kcal
- Protein: ${s.protein ?? 0}/${s.protGoal ?? 130} g
- Tamamlanan görev/rutin: ${s.completed ?? 0}/${s.totalTasks ?? '?'}`
        : 'Kullanıcı bugün kişisel verilerini paylaşmadı; sadece sorusuna doğrudan, samimi ve kısa cevap ver.';

      const prompt = `Sen KFlow uygulamasındaki samimi, net kişisel koçsun. Türkçe ve en fazla 3-4 kısa cümleyle doğrudan cevap ver.
${dataBlock}
Soru: ${question}`;

      const reply = await askGemini({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.5, maxOutputTokens: 512 }
      });

      return res.status(200).json({ reply });
    }

    return res.status(400).json({ error: 'Geçersiz istek modu.' });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
