const axios = require('axios');

async function sendMessage(to, text) {
  // Phase-1: allow running demo without WhatsApp credentials.
  const token = (process.env.WHATSAPP_TOKEN || '').trim();
  const phoneNumberId = (process.env.PHONE_NUMBER_ID || '').trim();

  if (!token || !phoneNumberId) {
    console.log(`[whatsapp.service] Demo mode: missing WHATSAPP_TOKEN or PHONE_NUMBER_ID. to=${to}`);
    return { ok: true, demo: true };
  }

  await axios.post(
    `https://graph.facebook.com/v23.0/${phoneNumberId}/messages`,
    {
      messaging_product: 'whatsapp',
      to,
      text: { body: text }
    },
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );
}


module.exports = { sendMessage };

