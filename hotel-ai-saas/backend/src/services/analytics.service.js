async function trackConversation({ db, phone, userMessage, aiMessage, category, intent, resolved, escalatedReason }) {
  try {
    return await db.conversation.create({
      data: {
        phone,
        message: userMessage,
        response: aiMessage,
        category: category || null,
        intent: intent || null,
        resolved: Boolean(resolved),
        escalatedReason: escalatedReason || null
      }
    });
  } catch (e) {
    // Phase-1 resilience: if DB is unreachable, don't fail the webhook.
    return null;
  }
}


async function getKpis({ db }) {
  // Phase-1 resilience: if DB is unreachable, return zeros so the frontend still works.
  try {
    const total = await db.conversation.count();
    const resolvedCount = await db.conversation.count({ where: { resolved: true } });
    const escalatedCount = await db.conversation.count({ where: { escalatedReason: { not: null } } });

    const aiResolutionRatePct = total === 0 ? 0 : (resolvedCount / total) * 100;


  const categoryRows = await db.conversation.groupBy({
    by: ['category'],
    _count: { _all: true }
  });

  const categoryCounts = {};
  for (const r of categoryRows) categoryCounts[r.category || 'General'] = r._count._all;

  // Booking-like KPI: phase-1 scaffold. In phase-2, connect booking generation from AI.
  // For now, count resolved conversations as 'leads'.
  const bookingLeads = resolvedCount;

  // Revenue estimate placeholder.
  const revenueEstimateKES = 0;

    return {
      totalConversations: total,
      aiResolvedConversations: resolvedCount,
      staffHandledConversations: Math.max(0, total - resolvedCount),
      aiResolutionRatePct,

      faqAnalytics: categoryCounts,

      booking: {
        leads: bookingLeads,
        bookingsConfirmedLike: 0,
        revenueEstimateKES
      },

      escalation: {
        escalatedCount
      }
    };
  } catch (e) {
    return {
      totalConversations: 0,
      aiResolvedConversations: 0,
      staffHandledConversations: 0,
      aiResolutionRatePct: 0,
      faqAnalytics: {},
      booking: {
        leads: 0,
        bookingsConfirmedLike: 0,
        revenueEstimateKES: 0
      },
      escalation: {
        escalatedCount: 0
      }
    };
  }
}

module.exports = {
  trackConversation,
  getKpis
};

