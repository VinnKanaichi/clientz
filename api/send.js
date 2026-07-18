export default async function handler(req, res) {
  // CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { pesan } = req.body;

    if (!pesan) {
      return res.status(400).json({ success: false, error: 'Pesan kosong' });
    }

    const BOT_TOKEN = '8397469499:AAF7fa1DMFyp1a4U9mH9h8-yQR16Vy2cqtw';
    const CHAT_ID_1 = '6228200442';
    const CHAT_ID_2 = '5362074341';

    async function kirimTelegram(chatId) {
      const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: pesan,
          parse_mode: 'Markdown'
        })
      });
      const data = await response.json();
      return data.ok === true;
    }

    // Kirim ke 2 chat ID
    const hasil1 = await kirimTelegram(CHAT_ID_1);
    const hasil2 = await kirimTelegram(CHAT_ID_2);

    return res.status(200).json({
      success: hasil1 || hasil2,
      chat1: hasil1,
      chat2: hasil2
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      error: error.message
    });
  }
}
