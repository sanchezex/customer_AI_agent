import React, { useState } from 'react';

export default function Payments() {
  const [tenantId, setTenantId] = useState('T1');
  const [hotelId, setHotelId] = useState('H1');
  const [bookingId, setBookingId] = useState('BKG1');
  const [phone, setPhone] = useState('254700000000');
  const [amount, setAmount] = useState(1000);
  const [result, setResult] = useState(null);

  async function stkPush() {
    const res = await fetch('http://localhost:5000/api/payments/stk-push', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ tenantId, hotelId, bookingId, phone, amount })
    });
    const json = await res.json();
    setResult(json);
  }

  return (
    <div>
      <h2>Payments</h2>
      <div style={{ display: 'grid', gap: 8, maxWidth: 520 }}>
        <label>
          Tenant ID
          <input value={tenantId} onChange={(e) => setTenantId(e.target.value)} />
        </label>
        <label>
          Hotel ID
          <input value={hotelId} onChange={(e) => setHotelId(e.target.value)} />
        </label>
        <label>
          Booking ID
          <input value={bookingId} onChange={(e) => setBookingId(e.target.value)} />
        </label>
        <label>
          Phone
          <input value={phone} onChange={(e) => setPhone(e.target.value)} />
        </label>
        <label>
          Amount
          <input type="number" value={amount} onChange={(e) => setAmount(Number(e.target.value))} />
        </label>
        <button onClick={stkPush}>Initiate STK Push</button>
      </div>

      {result && (
        <pre style={{ marginTop: 16, background: '#f6f6f6', padding: 12, borderRadius: 8 }}>
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}

