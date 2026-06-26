import React, { useState } from 'react';

export default function CRM() {
  const [tenantId] = useState('T1');
  const [hotelId] = useState('H1');
  const [provider, setProvider] = useState('pipedrive');
  const [externalId, setExternalId] = useState('L1');
  const [phone, setPhone] = useState('254700000000');
  const [name, setName] = useState('Amina');
  const [email, setEmail] = useState('');
  const [result, setResult] = useState(null);

  async function upsertLead() {
    const res = await fetch('http://localhost:5000/api/crm/lead', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ tenantId, hotelId, provider, externalId, phone, name, email: email || null })
    });
    const json = await res.json();
    setResult(json);
  }

  return (
    <div>
      <h2>CRM Integration</h2>
      <div style={{ display: 'grid', gap: 8, maxWidth: 520 }}>
        <label>
          Provider
          <select value={provider} onChange={(e) => setProvider(e.target.value)}>
            <option value="pipedrive">pipedrive</option>
          </select>
        </label>
        <label>
          External ID
          <input value={externalId} onChange={(e) => setExternalId(e.target.value)} />
        </label>
        <label>
          Phone
          <input value={phone} onChange={(e) => setPhone(e.target.value)} />
        </label>
        <label>
          Name
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label>
          Email (optional)
          <input value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <button onClick={upsertLead}>Upsert Lead</button>
      </div>

      {result && (
        <pre style={{ marginTop: 16, background: '#f6f6f6', padding: 12, borderRadius: 8 }}>
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}

