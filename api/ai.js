module.exports = async function handler(req, res) {
  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL || 'gemini-3.8-flash';

  // Tarayıcıdan /api/ai açıldığında hızlı durum testi gösterir
  if (req.method === 'GET') {
    return res.status(200).json({
      durum: 'KFlow AI sunucusu calisiyor',
      apiAnahtariTanimliMi: Boolean(apiKey),
      model
    });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Sadece POST isteği kabul edilir.' });
  }

  if (!apiKey) {
    return res.status(500).json({
      error: 'Vercel ayarlarında GEMINI_API_KEY görünmüyor. Ekleyip Vercel üzerinden Redeploy yapmalısın.'
    });
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  async function askGemini(payload) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 25000);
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
        throw new Error('Gemini geçersiz yanıt döndü.');
      }
      if (!apiRes.ok || json.error) {
        throw new Error(json.error?.message || `API hatası (${apiRes.status})`);
      }
      return json.candidates?.[0]?.content?.parts?.[0]?.text || '';
    } finally {
      clearTimeout(timer);
    }
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const { mode } = body;

    // 1) YEMEK ANALİZİ (Daha hızlı ve gerçekçi)
    if (mode === 'meal') {
      const { text, imageBase64 } = body;
      if (!text && !imageBase64) {
        return res.status(400).json({ error: 'Fotoğraf veya yemek açıklaması gerekli.' });
      }

      const parts = [
        {
          text: `Beslenme uzmanısın. Verilen yemek bilgisinden (ve varsa fotoğraftan) yalnızca gördüğün/yazılan yiyeceklerin gerçekçi kalori ve proteinini hesapla; olmayan malzeme uydurma.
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
        generationConfig: { responseMimeType: 'application/json', temperature: 0.3 }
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

    // 2) KİŞİSEL KOÇ SOHBETİ (Kısa ve hızlı)
    if (mode === 'chat') {
      const { question, summary } = body;
      if (!question) return res.status(400).json({ error: 'Soru boş olamaz.' });

      const prompt = `Sen KFlow uygulamasındaki samimi, net kişisel koçsun. Türkçe ve en fazla 3-4 kısa cümleyle doğrudan cevap ver.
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
        generationConfig: { temperature: 0.5 }
      });

      if (!reply) return res.status(500).json({ error: 'Boş yanıt geldi, tekrar dene.' });
      return res.status(200).json({ reply });
    }

    return res.status(400).json({ error: 'Geçersiz istek modu.' });
  } catch (err) {
    const msg = err.name === 'AbortError'
      ? 'Yapay zeka çok geç yanıt verdi (zaman aşımı). Tekrar dene.'
      : err.message;
    return res.status(500).json({ error: msg });
  }
};
