exports.ingestVoice = async (req, res) => {
  try {
    const { hotelId, phone, transcript, audioUrl } = req.body || {};
    if (!hotelId || !phone) return res.status(400).json({ error: 'missing_fields' });

    return res.json({
      voiceEvent: {
        id: `VOICE_${Math.random().toString(16).slice(2)}`,
        hotelId,
        phone,
        transcript: transcript || null,
        audioUrl: audioUrl || null,
        createdAt: new Date().toISOString()
      }
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'internal_error' });
  }
};

