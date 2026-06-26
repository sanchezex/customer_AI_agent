import React, { useState } from 'react';

export default function Voice() {
  const [hotelId, setHotelId] = useState('H1');
  const [phone, setPhone] = useState('254700000000');
  const [transcript, setTranscript] = useState('I need late checkout');
  const [result, setResult] = useState(null);

  async function ingest() {
    const res = await fetch('http://localhost:5000/api/voice', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ hotelId, phone, transcript })
    });
    const json = await res.json();
    setResult(json);
  }

  return (
    <div>
      <h2>Voice</h2>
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
          Transcript
          <input value={transcript} onChange={(e) => setTranscript(e.target.value)} />
        </label>
        <button onClick={ingest}>Ingest Voice Event</button>
      </div>

      {result && (
        <pre style={{ marginTop: 16, background: '#f6f6f6', padding: 12, borderRadius: 8 }}>
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}

