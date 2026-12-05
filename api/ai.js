module.exports = async function handler(req, res) {
  const apiKey = process.env.GEMINI_API_KEY;
  const primaryModel = process.env.GEMINI_MODEL || 'gemini-3.8-flash';
  const modelsToTry = [...new Set([
    primaryModel,
    'gemini-flash-latest',
    'gemini-3.8-flash-lite'
  ])];

  function extractText(json) {
    const parts = json.candidates?.[0]?.content?.parts || [];
    const visible = parts.filter((p) => !p.thought && typeof p.text === 'string');
    return (visible.length ? visible : parts)
      .map((p) => p.text || '')
      .join('\n')
      .trim();
  }

  async function callModel(model, payload, timeoutMs) {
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
        return { ok: false, fallbackable: true, ms: Date.now() - started, message: 'Geçersiz sunucu yanıtı.' };
      }

      if (!apiRes.ok || json.error) {
        const msg = json.error?.message || `API hatası (${apiRes.status})`;
        const fallbackable =
          apiRes.status === 503 ||
          apiRes.status === 429 ||
          apiRes.status === 404 ||
          /high demand|overloaded|unavailable|not found|no longer available/i.test(msg);
        return { ok: false, fallbackable, ms: Date.now() - started, message: msg };
      }

      const out = extractText(json);
      if (!out) {
        return { ok: false, fallbackable: true, ms: Date.now() - started, message: 'Boş yanıt döndü.' };
      }
      return { ok: true, text: out, ms: Date.now() - started };
    } catch (err) {
      const isTimeout = err.name === 'AbortError';
      return {
        ok: false,
        fallbackable: false,
        ms: Date.now() - started,
        message: isTimeout ? `Yanıt ${Math.round(timeoutMs / 1000)} sn içinde gelmedi.` : err.message
      };
    } finally {
      clearTimeout(timer);
    }
  }

  // Tarayıcıdan /api/ai veya /api/ai?test=1 açıldığında teşhis verir
  if (req.method === 'GET') {
    const isLiveTest = req.query && req.query.test === '1';
    if (!isLiveTest || !apiKey) {
      return res.status(200).json({
        durum: 'KFlow AI sunucusu calisiyor',
        apiAnahtariTanimliMi: Boolean(apiKey),
        modeller: modelsToTry,
        ipucu: 'Canli test icin adresin sonuna ?test=1 ekle'
      });
    }

    const testResult = await callModel(
      primaryModel,
      { contents: [{ parts: [{ text: 'Sadece "Calisiyor" yaz.' }] }] },
      18000
    );

    let flashModeller = [];
    if (!testResult.ok) {
      try {
        const listRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
        const listJson = await listRes.json();
        flashModeller = (listJson.models || [])
          .filter((m) => (m.supportedGenerationMethods || []).includes('generateContent') && /flash/i.test(m.name))
          .map((m) => m.name.replace('models/', ''));
      } catch {}
    }

    return res.status(200).json({
      denenenModel: primaryModel,
      basariliMi: testResult.ok,
      sureMs: testResult.ms,
      yanitVeyaHata: testResult.ok ? testResult.text : testResult.message,
      aktifFlashModeller: flashModeller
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

  async function askGemini(payload) {
    const deadline = Date.now() + 21000;
    const errors = [];

    for (const model of modelsToTry) {
      const remaining = deadline - Date.now();
      if (remaining < 4000) break;

      const timeoutMs = model === primaryModel ? Math.min(18000, remaining) : Math.min(10000, remaining);
      const result = await callModel(model, payload, timeoutMs);
      if (result.ok) return result.text;

      errors.push(`${model}: ${result.message}`);
      if (!result.fallbackable) break;
    }

    throw new Error(`AI yanıt veremedi (${errors.join(' | ')})`);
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
          maxOutputTokens: 1024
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
        generationConfig: { temperature: 0.5, maxOutputTokens: 1024 }
      });

      return res.status(200).json({ reply });
    }

    return res.status(400).json({ error: 'Geçersiz istek modu.' });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
