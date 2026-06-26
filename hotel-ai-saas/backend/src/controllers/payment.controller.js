exports.stkPush = async (req, res) => {
  try {
    const { tenantId, hotelId, bookingId, phone, amount } = req.body || {};
    if (!bookingId || !phone || !amount) return res.status(400).json({ error: 'missing_fields' });

    // Phase-1 placeholder.
    const checkoutRequestId = `CHK_${Math.random().toString(16).slice(2)}`;

    return res.json({
      status: 'initiated',
      checkoutRequestId,
      bookingId,
      phone,
      amount,
      tenantId: tenantId || null,
      hotelId: hotelId || null
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'internal_error' });
  }
};

exports.mpesaWebhook = async (_req, res) => {
  // Phase-1 placeholder: just acknowledge.
  // Later: parse M-Pesa callback and mark Payment/Booking.
  return res.sendStatus(200);
};

