const { getKpis } = require('../services/analytics.service');

exports.getAnalytics = async (req, res) => {
  try {
    const db = req.app.locals.prisma;
    const kpis = await getKpis({ db });
    return res.json(kpis);
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'internal_error' });
  }
};

