exports.createChatSession = async (req, res) => {
  try {
    const { hotelId, phone } = req.body || {};
    if (!hotelId || !phone) return res.status(400).json({ error: 'missing_fields' });

    return res.json({
      chatSession: {
        id: `CHAT_${Math.random().toString(16).slice(2)}`,
        hotelId,
        phone,
        createdAt: new Date().toISOString()
      }
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'internal_error' });
  }
};

exports.postChatMessage = async (req, res) => {
  try {
    const { hotelId, phone, message } = req.body || {};
    if (!hotelId || !phone || !message) return res.status(400).json({ error: 'missing_fields' });

    // Phase-1: basic response using existing heuristics via OpenAI service (if configured)
    const { generateResponse } = require('../services/openai.service');
    const { reply, meta } = await generateResponse(message, phone);

    return res.json({
      chatMessage: {
        id: `MSG_${Math.random().toString(16).slice(2)}`,
        hotelId,
        phone,
        message,
        aiReply: reply,
        meta: meta || null,
        createdAt: new Date().toISOString()
      }
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'internal_error' });
  }
};

