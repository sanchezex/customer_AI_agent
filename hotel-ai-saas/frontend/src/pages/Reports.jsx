import React, { useState } from 'react';

export default function Reports() {
  const [hotelId, setHotelId] = useState('H1');
  const [result, setResult] = useState(null);

  async function generate() {
    const res = await fetch('http://localhost:5000/api/reports/generate', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ hotelId })
    });
    const json = await res.json();
    setResult(json);
  }

  return (
    <div>
      <h2>Management Reports</h2>
      <div style={{ display: 'grid', gap: 8, maxWidth: 520 }}>
        <label>
          Hotel ID
          <input value={hotelId} onChange={(e) => setHotelId(e.target.value)} />
        </label>
        <button onClick={generate}>Generate Report</button>
      </div>

      {result && (
        <pre style={{ marginTop: 16, background: '#f6f6f6', padding: 12, borderRadius: 8 }}>
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}

