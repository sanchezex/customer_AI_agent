exports.sendBookingConfirmation = async (req, res) => {
  try {
    const { channel, hotelId, phone, templateVars } = req.body || {};

    if (!hotelId || !phone) return res.status(400).json({ error: 'missing_fields' });

    // Phase-1 template rendering (placeholder)
    const name = templateVars?.guestName || 'Guest';
    const roomType = templateVars?.roomType || 'room';
    const checkIn = templateVars?.checkIn ? new Date(templateVars.checkIn).toDateString() : null;

    const message = `Hi ${name}! Your booking for a ${roomType}${checkIn ? ` starting ${checkIn}` : ''} is confirmed. Reply YES to proceed or ask us anything.`;

    // In phase-2, persist message + link to payment/booking states.
    return res.json({
      ok: true,
      channel: channel || 'whatsapp',
      hotelId,
      phone,
      message
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'internal_error' });
  }
};

