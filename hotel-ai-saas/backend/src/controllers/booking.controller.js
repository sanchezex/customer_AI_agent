exports.createBookingFromLead = async (req, res) => {
  try {
    // Phase-1: minimal booking endpoint scaffold
    // In production, AI will produce structured booking requests; staff/customer flow will create booking.
    const db = req.app.locals.prisma;
    const {
      guestName,
      phone,
      roomType,
      checkIn,
      checkOut,
      amount,
      status
    } = req.body || {};

    if (!guestName || !phone || !roomType || !checkIn || !checkOut || !amount) {
      return res.status(400).json({ error: 'missing_fields' });
    }

    const booking = await db.booking.create({
      data: {
        guestName,
        phone,
        roomType,
        checkIn: new Date(checkIn),
        checkOut: new Date(checkOut),
        amount: Number(amount),
        status: status || 'pending'
      }
    });

    return res.json({ booking });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'internal_error' });
  }
};

exports.listBookings = async (req, res) => {
  try {
    const db = req.app.locals.prisma;
    const bookings = await db.booking.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50
    });
    return res.json({ bookings });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'internal_error' });
  }
};

