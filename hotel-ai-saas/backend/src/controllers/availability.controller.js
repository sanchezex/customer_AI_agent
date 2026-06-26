exports.checkAvailability = async (req, res) => {
  try {
    const { hotelId, roomType, startDate, endDate } = req.body || {};

    // Phase-1: placeholder availability.
    // Real logic (B1b) will use Room + Booking overlap checks.
    if (!hotelId || !roomType || !startDate || !endDate) {
      return res.status(400).json({ error: 'missing_fields' });
    }

    // Return a deterministic-ish availability count for MVP UX.
    // Example: vary by roomType string hash.
    const base = Math.max(1, (String(roomType).split('').reduce((s, c) => s + c.charCodeAt(0), 0) % 5) + 1);

    return res.json({
      hotelId,
      roomType,
      startDate,
      endDate,
      availability: {
        availableRooms: base,
        totalRooms: base + 3
      },
      conflicts: []
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'internal_error' });
  }
};

