import React, { useState } from 'react';

export default function Complaints() {
  const [hotelId, setHotelId] = useState('H1');
  const [customerPhone, setCustomerPhone] = useState('254700000000');
  const [message, setMessage] = useState('Worst stay ever, refund please');
  const [result, setResult] = useState(null);

  async function submit() {
    const res = await fetch('http://localhost:5000/api/complaints', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ hotelId, customerPhone, message })
    });
    const json = await res.json();
    setResult(json);
  }

  return (
    <div>
      <h2>Complaints</h2>
      <div style={{ display: 'grid', gap: 8, maxWidth: 520 }}>
        <label>
          Hotel ID
          <input value={hotelId} onChange={(e) => setHotelId(e.target.value)} />
        </label>
        <label>
          Customer Phone
          <input value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} />
        </label>
        <label>
          Message
          <input value={message} onChange={(e) => setMessage(e.target.value)} />
        </label>
        <button onClick={submit}>Analyze Sentiment</button>
      </div>

      {result && (
        <pre style={{ marginTop: 16, background: '#f6f6f6', padding: 12, borderRadius: 8 }}>
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}

