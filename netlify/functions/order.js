exports.handler = async (event) => {
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
  if (event.httpMethod === 'OPTIONS') return { statusCode: 200, headers, body: '' };
  if (event.httpMethod !== 'POST') return { statusCode: 405, headers, body: JSON.stringify({ ok: false, error: 'Method not allowed' }) };

  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!botToken || !chatId) return { statusCode: 500, headers, body: JSON.stringify({ ok: false, error: 'Missing env vars' }) };

  const data = JSON.parse(event.body || '{}');
  if (!data.receipt) return { statusCode: 400, headers, body: JSON.stringify({ ok: false, error: 'Missing receipt' }) };

  const resp = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, text: data.receipt, disable_web_page_preview: true }),
  });
  const result = await resp.json();
  return { statusCode: resp.ok ? 200 : 502, headers, body: JSON.stringify(result) };
};
