import React, { useState } from 'react';

export default function Chat() {
  const [hotelId] = useState('H1');
  const [phone] = useState('254700000000');
  const [message, setMessage] = useState('Do you have wifi?');
  const [result, setResult] = useState(null);

  async function send() {
    const res = await fetch('http://localhost:5000/api/chat/message', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ hotelId, phone, message })
    });
    const json = await res.json();
    setResult(json);
  }

  return (
    <div>
      <h2>Chat</h2>
      <div style={{ display: 'grid', gap: 8, maxWidth: 520 }}>
        <label>
          Hotel ID
          <input value={hotelId} readOnly />
        </label>
        <label>
          Phone
          <input value={phone} readOnly />
        </label>
        <label>
          Message
          <input value={message} onChange={(e) => setMessage(e.target.value)} />
        </label>
        <button onClick={send}>Send</button>
      </div>

      {result && (
        <pre style={{ marginTop: 16, background: '#f6f6f6', padding: 12, borderRadius: 8 }}>
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}

