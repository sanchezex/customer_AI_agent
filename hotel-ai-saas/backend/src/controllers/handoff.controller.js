exports.escalate = async (req, res) => {
  try {
    const { hotelId, phone, reason } = req.body || {};
    if (!hotelId || !phone || !reason) return res.status(400).json({ error: 'missing_fields' });

    return res.json({
      handoffCase: {
        id: `HAND_${Math.random().toString(16).slice(2)}`,
        hotelId,
        phone,
        reason,
        status: 'queued',
        createdAt: new Date().toISOString()
      }
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'internal_error' });
  }
};

exports.listQueue = async (req, res) => {
  return res.json({ queue: [] });
};

exports.updateCaseStatus = async (req, res) => {
  const { caseId, status } = req.body || {};
  if (!caseId || !status) return res.status(400).json({ error: 'missing_fields' });
  return res.json({ caseId, status });
};

