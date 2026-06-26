exports.createComplaint = async (req, res) => {
  try {
    const { hotelId, bookingId, customerPhone, message } = req.body || {};
    if (!hotelId || !customerPhone || !message) {
      return res.status(400).json({ error: 'missing_fields' });
    }

    // Phase-1 sentiment heuristic.
    const m = String(message).toLowerCase();
    const sentiment = /angry|upset|refund|complain|worst|bad/.test(m) ? 'negative'
      : /thank|great|excellent|good/.test(m) ? 'positive'
      : 'neutral';

    return res.json({
      complaint: {
        id: `CMP_${Math.random().toString(16).slice(2)}`,
        hotelId,
        bookingId: bookingId || null,
        customerPhone,
        message,
        sentiment,
        sentimentScore: sentiment === 'negative' ? -0.7 : sentiment === 'positive' ? 0.7 : 0
      }
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'internal_error' });
  }
};

