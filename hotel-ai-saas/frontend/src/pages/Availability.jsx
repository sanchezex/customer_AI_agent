import React, { useEffect, useState } from 'react';

export default function Availability() {
  const [payload, setPayload] = useState({
    hotelId: 'H1',
    roomType: 'Deluxe',
    startDate: '2026-06-20',
    endDate: '2026-06-22'
  });
  const [result, setResult] = useState(null);

  async function run() {
    const res = await fetch('http://localhost:5000/api/availability', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const json = await res.json();
    setResult(json);
  }

  return (
    <div>
      <h2>Availability</h2>
      <div style={{ display: 'grid', gap: 8, maxWidth: 520 }}>
        <label>
          Hotel ID
          <input value={payload.hotelId} onChange={(e) => setPayload((p) => ({ ...p, hotelId: e.target.value }))} />
        </label>
        <label>
          Room Type
          <input value={payload.roomType} onChange={(e) => setPayload((p) => ({ ...p, roomType: e.target.value }))} />
        </label>
        <label>
          Start Date
          <input type="date" value={payload.startDate} onChange={(e) => setPayload((p) => ({ ...p, startDate: e.target.value }))} />
        </label>
        <label>
          End Date
          <input type="date" value={payload.endDate} onChange={(e) => setPayload((p) => ({ ...p, endDate: e.target.value }))} />
        </label>
        <button onClick={run}>Check</button>
      </div>

      {result && (
        <pre style={{ marginTop: 16, background: '#f6f6f6', padding: 12, borderRadius: 8 }}>
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}

