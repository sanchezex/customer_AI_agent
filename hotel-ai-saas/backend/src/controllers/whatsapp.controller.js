const { generateResponse } = require('../services/openai.service');
const { sendMessage } = require('../services/whatsapp.service');
const { trackConversation } = require('../services/analytics.service');

function pickWhatsappText(body) {
  return (
    body?.entry?.[0]?.changes?.[0]?.value?.messages?.[0]?.text?.body ||
    body?.entry?.[0]?.changes?.[0]?.value?.messages?.[0]?.text?.body ||
    null
  );
}

exports.webhookVerify = (req, res) => {
  const verifyToken = process.env.WEBHOOK_VERIFY_TOKEN;
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode && token === verifyToken) {
    return res.status(200).send(challenge);
  }
  return res.sendStatus(403);
};

exports.receiveMessage = async (req, res) => {
  try {
    const body = req.body;
    const phone = body?.entry?.[0]?.changes?.[0]?.value?.messages?.[0]?.from;
    const text = pickWhatsappText(body);

    if (!phone || !text) return res.sendStatus(200);

    const { reply, meta } = await generateResponse(text, phone);

    await sendMessage(phone, reply);

    const db = req.app.locals.prisma;
    await trackConversation({
      db,
      phone,
      userMessage: text,
      aiMessage: reply,
      category: meta?.category,
      intent: meta?.intent,
      resolved: meta?.resolved,
      escalatedReason: meta?.escalatedReason
    });

    return res.sendStatus(200);
  } catch (e) {
    console.error(e);
    return res.sendStatus(500);
  }
};

