module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Sadece POST isteği kabul edilir.' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: 'Vercel ayarlarında GEMINI_API_KEY bulunamadı. Environment Variables kısmına ekleyip tekrar dene.'
    });
  }

  const model = process.env.GEMINI_MODEL || 'gemini-3.8-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const { mode } = body;

    // 1) YEMEK KALORİ & PROTEİN ANALİZİ (FOTOĞRAF VEYA YAZI)
    if (mode === 'meal') {
      const { text, imageBase64 } = body;
      if (!text && !imageBase64) {
        return res.status(400).json({ error: 'Fotoğraf veya yemek açıklaması gerekli.' });
      }

      const parts = [
        {
          text: `Sen bir beslenme asistanısın. Verilen yemek fotoğrafını ve/veya açıklamasını inceleyip porsiyonu gerçekçi şekilde tahmin et.
Sadece şu JSON formatında yanıt ver, başka hiçbir yazı ekleme:
{"name": "Yemeğin kısa Türkçe adı", "calories": 450, "protein": 28, "note": "Kısa, tek cümlelik Türkçe değerlendirme"}
calories ve protein tam sayı (number) olsun.`
        }
      ];

      if (text) {
        parts.push({ text: `Kullanıcının yazdığı yemek bilgisi: ${text}` });
      }

      if (imageBase64) {
        parts.push({
          inlineData: {
            mimeType: 'image/jpeg',
            data: imageBase64
          }
        });
      }

      const apiRes = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts }],
          generationConfig: { responseMimeType: 'application/json' }
        })
      });

      const json = await apiRes.json();
      if (!apiRes.ok || json.error) {
        return res.status(500).json({ error: json.error?.message || 'Gemini yanıt vermedi.' });
      }

      const rawText = json.candidates?.[0]?.content?.parts?.[0]?.text || '';
      const match = rawText.match(/\{[\s\S]*\}/);
      if (!match) {
        return res.status(500).json({ error: 'Yemek tahmini okunamadı, tekrar dene.' });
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
      if (!question) {
        return res.status(400).json({ error: 'Soru boş olamaz.' });
      }

      const prompt = `Sen KFlow uygulamasının içindeki samimi, motive edici, net ve kısa cevaplar veren kişisel koçsun. Türkçe konuş.
Kullanıcının seçili gün (${summary?.date || 'bugün'}) için güncel verileri:
- Su: ${summary?.water || '0'}
- Kalori: ${summary?.calories || '0'}
- Protein: ${summary?.protein || '0'}
- Kilo: ${summary?.weight || 'Girilmedi'}
- Bugünkü Öğünler: ${(summary?.meals || []).join(', ') || 'Yok'}
- Sabit Rutinler: ${(summary?.routines || []).join(', ') || 'Yok'}
- Günlük Görevler: ${(summary?.tasks || []).join(', ') || 'Yok'}
- Son Antrenmanlar: ${(summary?.workouts || []).join(', ') || 'Yok'}
- Projeler: ${(summary?.projects || []).join(', ') || 'Yok'}
- Birikim Hedefleri: ${(summary?.goals || []).join(', ') || 'Yok'}

Kullanıcının sorusu: ${question}`;

      const apiRes = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        })
      });

      const json = await apiRes.json();
      if (!apiRes.ok || json.error) {
        return res.status(500).json({ error: json.error?.message || 'Gemini yanıt vermedi.' });
      }

      const reply = json.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!reply) {
        return res.status(500).json({ error: 'Yapay zeka boş yanıt döndü, tekrar dene.' });
      }

      return res.status(200).json({ reply });
    }

    return res.status(400).json({ error: 'Geçersiz istek modu.' });
  } catch (err) {
    return res.status(500).json({ error: 'Sunucu hatası: ' + err.message });
  }
};
