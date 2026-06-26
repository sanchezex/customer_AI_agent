import React, { useEffect, useState } from 'react';

export default function Handoff() {
  const [phone, setPhone] = useState('254700000000');
  const [hotelId, setHotelId] = useState('H1');
  const [reason, setReason] = useState('Call guest back');
  const [result, setResult] = useState(null);

  async function escalate() {
    const res = await fetch('http://localhost:5000/api/handoff/escalate', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ hotelId, phone, reason })
    });
    const json = await res.json();
    setResult(json);
  }

  return (
    <div>
      <h2>Handoff</h2>
      <div style={{ display: 'grid', gap: 8, maxWidth: 520 }}>
        <label>
          Hotel ID
          <input value={hotelId} onChange={(e) => setHotelId(e.target.value)} />
        </label>
        <label>
          Phone
          <input value={phone} onChange={(e) => setPhone(e.target.value)} />
        </label>
        <label>
          Reason
          <input value={reason} onChange={(e) => setReason(e.target.value)} />
        </label>
        <button onClick={escalate}>Escalate</button>
      </div>

      {result && (
        <pre style={{ marginTop: 16, background: '#f6f6f6', padding: 12, borderRadius: 8 }}>
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}

