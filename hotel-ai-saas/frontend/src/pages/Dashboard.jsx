import React, { useEffect, useState } from 'react';
import { fetchKpis } from '../services/api';

export default function Dashboard() {
  const [kpis, setKpis] = useState(null);

  useEffect(() => {
    fetchKpis().then(setKpis).catch(() => {});
  }, []);

  if (!kpis) return <div>Loading...</div>;

  return (
    <div>
      <h2>Dashboard</h2>
      <ul>
        <li>Total Conversations: {kpis.totalConversations ?? 0}</li>
        <li>AI Resolution Rate: {(kpis.aiResolutionRatePct ?? 0).toFixed(1)}%</li>
        <li>Staff Handled Conversations: {kpis.staffHandledConversations ?? 0}</li>
        <li>Bookings Leads (demo): {kpis.booking?.leads ?? 0}</li>
        <li>Revenue Estimate (KES): {kpis.booking?.revenueEstimateKES ?? 0}</li>
        <li>Escalations: {kpis.escalation?.escalatedCount ?? 0}</li>
      </ul>
    </div>
  );
}

