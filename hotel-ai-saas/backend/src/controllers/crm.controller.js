exports.upsertLead = async (req, res) => {
  try {
    const { tenantId, hotelId, provider, externalId, name, phone, email } = req.body || {};

    if (!provider || !externalId || !phone) {
      return res.status(400).json({ error: 'missing_fields' });
    }

    // Phase-1 placeholder.
    return res.json({
      ok: true,
      crm: {
        tenantId: tenantId || null,
        hotelId: hotelId || null,
        provider,
        externalId,
        upserted: true,
        lead: { name: name || null, phone, email: email || null }
      }
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'internal_error' });
  }
};

exports.upsertBooking = async (req, res) => {
  try {
    const { tenantId, hotelId, provider, externalId, guestName, phone, amount, checkIn, checkOut } = req.body || {};

    if (!provider || !externalId || !phone) {
      return res.status(400).json({ error: 'missing_fields' });
    }

    return res.json({
      ok: true,
      crm: {
        tenantId: tenantId || null,
        hotelId: hotelId || null,
        provider,
        externalId,
        upserted: true,
        booking: {
          guestName: guestName || null,
          phone,
          amount: amount || 0,
          checkIn: checkIn || null,
          checkOut: checkOut || null
        }
      }
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'internal_error' });
  }
};

exports.updateIntegrationSettings = async (req, res) => {
  try {
    const { tenantId, hotelId, provider, settings } = req.body || {};
    if (!provider || !settings) return res.status(400).json({ error: 'missing_fields' });

    return res.json({
      ok: true,
      integration: {
        tenantId: tenantId || null,
        hotelId: hotelId || null,
        provider,
        saved: true
      }
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'internal_error' });
  }
};

