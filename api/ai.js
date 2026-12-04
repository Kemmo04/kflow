module.exports = async function handler(req, res) {
  const apiKey = process.env.GEMINI_API_KEY;
  const primaryModel = process.env.GEMINI_MODEL || 'gemini-3.8-flash';
  const modelsToTry = [...new Set([
    primaryModel,
    'gemini-3.8-flash-lite',
    'gemini-flash-latest'
  ])];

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

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  async function callModel(model, payload) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 9000);

    try {
      const apiRes = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal
      });

      const text = await apiRes.text();
      let json;
      try {
        json = JSON.parse(text);
      } catch {
        return { ok: false, retryable: true, fallbackable: true, message: 'Geçersiz sunucu yanıtı.' };
      }

      if (!apiRes.ok || json.error) {
        const msg = json.error?.message || `API hatası (${apiRes.status})`;
        const isOverloaded =
          apiRes.status === 503 ||
          apiRes.status === 429 ||
          /high demand|overloaded|unavailable/i.test(msg);
        const isUnavailableModel =
          apiRes.status === 404 ||
          /not found|no longer available/i.test(msg);

        return {
          ok: false,
          retryable: isOverloaded,
          fallbackable: isOverloaded || isUnavailableModel,
          message: msg
        };
      }

      const out = json.candidates?.[0]?.content?.parts?.[0]?.text || '';
      if (!out) {
        return { ok: false, retryable: true, fallbackable: true, message: 'Boş yanıt döndü.' };
      }
      return { ok: true, text: out };
    } catch (err) {
      const isTimeout = err.name === 'AbortError';
      return {
        ok: false,
        retryable: false,
        fallbackable: isTimeout,
        message: isTimeout ? 'Yanıt süresi doldu.' : err.message
      };
    } finally {
      clearTimeout(timer);
    }
  }

  async function askGemini(payload) {
    let lastError = 'Sunucu yoğun.';

    for (const model of modelsToTry) {
      for (let attempt = 0; attempt < 2; attempt++) {
        const result = await callModel(model, payload);
        if (result.ok) return result.text;

        lastError = result.message;
        if (result.retryable && attempt === 0) {
          await sleep(800);
          continue;
        }
        if (result.fallbackable) break;
        throw new Error(lastError);
      }
    }

    throw new Error('Google sunucuları şu an çok yoğun, 15-20 saniye sonra tekrar dene.');
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const { mode } = body;

    // 1) YEMEK ANALİZİ
    if (mode === 'meal') {
      const { text, imageBase64 } = body;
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
          maxOutputTokens: 200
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
      const { question, summary } = body;
      if (!question) return res.status(400).json({ error: 'Soru boş olamaz.' });

      const prompt = `Sen KFlow uygulamasındaki samimi, net kişisel koçsun. Türkçe ve en fazla 3 kısa cümleyle doğrudan cevap ver.
Tarih: ${summary?.date || 'bugün'}
Su: ${summary?.water || '0'} | Kalori: ${summary?.calories || '0'} | Protein: ${summary?.protein || '0'} | Kilo: ${summary?.weight || '-'}
Öğünler: ${(summary?.meals || []).join(', ') || 'Yok'}
Rutinler: ${(summary?.routines || []).join(', ') || 'Yok'}
Görevler: ${(summary?.tasks || []).join(', ') || 'Yok'}
Antrenman: ${(summary?.workouts || []).join(', ') || 'Yok'}
Projeler: ${(summary?.projects || []).join(', ') || 'Yok'}
Birikim: ${(summary?.goals || []).join(', ') || 'Yok'}
Soru: ${question}`;

      const reply = await askGemini({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.5, maxOutputTokens: 300 }
      });

      return res.status(200).json({ reply });
    }

    return res.status(400).json({ error: 'Geçersiz istek modu.' });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
