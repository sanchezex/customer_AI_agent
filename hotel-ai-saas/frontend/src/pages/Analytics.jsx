import React, { useEffect, useState } from 'react';
import { fetchKpis } from '../services/api';

export default function Analytics() {
  const [kpis, setKpis] = useState(null);

  useEffect(() => {
    fetchKpis().then(setKpis).catch(() => {});
  }, []);

  if (!kpis) return <div>Loading...</div>;

  const entries = Object.entries(kpis.faqAnalytics || {}).sort((a, b) => b[1] - a[1]);

  return (
    <div>
      <h2>Analytics</h2>
      <h3>Top FAQs / Categories</h3>
      <table style={{ borderCollapse: 'collapse', width: '100%', maxWidth: 680 }}>
        <thead>
          <tr>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #ddd', padding: 8 }}>Category</th>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #ddd', padding: 8 }}>Count</th>
          </tr>
        </thead>
        <tbody>
          {entries.map(([cat, count]) => (
            <tr key={cat}>
              <td style={{ borderBottom: '1px solid #f0f0f0', padding: 8 }}>{cat}</td>
              <td style={{ borderBottom: '1px solid #f0f0f0', padding: 8 }}>{count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

