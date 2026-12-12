module.exports = async function handler(req, res) {
  const apiKey = process.env.GEMINI_API_KEY;
  const modelsToTry = [...new Set([
    process.env.GEMINI_MODEL,
    'gemini-flash-lite-latest',
    'gemini-2.5-flash-lite',
    'gemini-flash-latest',
    'gemini-3.8-flash'
  ].filter(Boolean))];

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
        return { ok: false, fallbackable: true, message: 'Geçersiz sunucu yanıtı' };
      }

      if (!apiRes.ok || json.error) {
        const msg = json.error?.message || `API hatası (${apiRes.status})`;
        const fallbackable =
          apiRes.status === 503 ||
          apiRes.status === 429 ||
          apiRes.status === 404 ||
          /high demand|overloaded|unavailable|not found|no longer available/i.test(msg);
        return { ok: false, fallbackable, message: msg };
      }

      const out = extractText(json);
      if (!out) {
        return { ok: false, fallbackable: true, message: 'Boş yanıt döndü' };
      }
      return { ok: true, text: out, model };
    } catch (err) {
      const isTimeout = err.name === 'AbortError';
      return {
        ok: false,
        fallbackable: true,
        message: isTimeout ? `${Math.round(timeoutMs / 1000)} sn zaman aşımı` : err.message
      };
    } finally {
      clearTimeout(timer);
    }
  }

  async function askGemini(payload) {
    const deadline = Date.now() + 20000;
    const errors = [];

    for (const model of modelsToTry) {
      const remaining = deadline - Date.now();
      if (remaining < 3000) break;

      const timeoutMs = Math.min(8500, remaining);
      const result = await callModel(model, payload, timeoutMs);
      if (result.ok) return result;

      errors.push(`${model}: ${result.message}`);
      if (!result.fallbackable) break;
    }

    throw new Error(`AI yanıt veremedi (${errors.join(' | ')})`);
  }

  if (req.method === 'GET') {
    return res.status(200).json({
      durum: 'KFlow AI sunucusu hazır',
      apiAnahtariTanimliMi: Boolean(apiKey),
      modeller: modelsToTry
    });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Sadece POST isteği kabul edilir.' });
  }

  if (!apiKey) {
    return res.status(500).json({
      error: 'Vercel ayarlarında GEMINI_API_KEY tanımlı değil.'
    });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const { mode } = body;

    // 1) YEMEK KALORİ & PROTEİN ANALİZİ (FOTOĞRAF VEYA YAZI)
    if (mode === 'meal') {
      const text = typeof body.text === 'string' ? body.text.slice(0, 600).trim() : '';
      const imageBase64 = typeof body.imageBase64 === 'string' ? body.imageBase64 : null;

      if (!text && !imageBase64) {
        return res.status(400).json({ error: 'Fotoğraf veya yemek açıklaması gerekli.' });
      }

      const parts = [
        {
          text: `Sen bir beslenme asistanısın. Verilen yemek bilgisinden ve varsa fotoğraftan yalnızca gördüğün/yazılan yiyeceklerin gerçekçi toplam kalori ve proteinini tahmin et; olmayan malzeme ekleme.
Yalnızca şu JSON formatında yanıt ver:
{"name": "Kısa Türkçe yemek adı", "calories": 400, "protein": 25, "note": "En fazla 8 kelimelik kısa Türkçe yorum"}`
        }
      ];

      if (text) parts.push({ text: `Yemek açıklaması: ${text}` });
      if (imageBase64) {
        parts.push({ inlineData: { mimeType: 'image/jpeg', data: imageBase64 } });
      }

      const result = await askGemini({
        contents: [{ role: 'user', parts }],
        generationConfig: {
          responseMimeType: 'application/json',
          temperature: 0.3,
          maxOutputTokens: 350
        }
      });

      const match = result.text.match(/\{[\s\S]*\}/);
      if (!match) {
        return res.status(500).json({ error: 'Yemek tahmini okunamadı, açıklamayı biraz daha net yazıp tekrar dene.' });
      }

      const parsed = JSON.parse(match[0]);
      return res.status(200).json({
        name: String(parsed.name || 'Tahmini Öğün').slice(0, 80),
        calories: Math.max(0, Math.round(Number(parsed.calories) || 0)),
        protein: Math.max(0, Math.round(Number(parsed.protein) || 0)),
        note: String(parsed.note || '').slice(0, 140),
        model: result.model
      });
    }

    // 2) KİŞİSEL KOÇ SOHBETİ (Geçmiş mesaj destekli)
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
        : 'Kullanıcı bugün kişisel verilerini paylaşmadı; sadece sorusuna doğrudan cevap ver.';

      const systemText = `Sen KFlow uygulamasındaki samimi, net ve pratik kişisel koçsun. Türkçe konuş, gereksiz uzatmadan doğrudan işe yarayan cevaplar ver (genellikle 2-4 kısa cümle).
${dataBlock}`;

      const rawHistory = Array.isArray(body.history) ? body.history.slice(-6) : [];
      const contents = [];
      for (const item of rawHistory) {
        if (!item || typeof item.text !== 'string' || !item.text.trim()) continue;
        const role = item.role === 'model' ? 'model' : 'user';
        contents.push({ role, parts: [{ text: item.text.slice(0, 1200) }] });
      }
      contents.push({ role: 'user', parts: [{ text: question }] });

      const result = await askGemini({
        systemInstruction: { parts: [{ text: systemText }] },
        contents,
        generationConfig: { temperature: 0.5, maxOutputTokens: 700 }
      });

      return res.status(200).json({ reply: result.text, model: result.model });
    }

    return res.status(400).json({ error: 'Geçersiz istek modu.' });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
