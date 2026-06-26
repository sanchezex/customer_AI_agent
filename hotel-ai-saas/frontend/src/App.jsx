simport React from 'react';
import { Link, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard.jsx';
import Analytics from './pages/Analytics.jsx';
import Settings from './pages/Settings.jsx';

import Availability from './pages/Availability.jsx';
import Handoff from './pages/Handoff.jsx';
import Payments from './pages/Payments.jsx';
import Complaints from './pages/Complaints.jsx';
import Voice from './pages/Voice.jsx';
import Chat from './pages/Chat.jsx';
import CRM from './pages/CRM.jsx';
import Reports from './pages/Reports.jsx';

export default function App() {
  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', padding: 16 }}>
      <header style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 16, flexWrap: 'wrap' }}>
        <strong>Hotel AI Concierge</strong>
        <nav style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Link to="/" style={{ textDecoration: 'none' }}>Dashboard</Link>
          <Link to="/analytics" style={{ textDecoration: 'none' }}>Analytics</Link>
          <Link to="/availability" style={{ textDecoration: 'none' }}>Availability</Link>
          <Link to="/handoff" style={{ textDecoration: 'none' }}>Handoff</Link>
          <Link to="/payments" style={{ textDecoration: 'none' }}>Payments</Link>
          <Link to="/complaints" style={{ textDecoration: 'none' }}>Complaints</Link>
          <Link to="/voice" style={{ textDecoration: 'none' }}>Voice</Link>
          <Link to="/chat" style={{ textDecoration: 'none' }}>Chat</Link>
          <Link to="/crm" style={{ textDecoration: 'none' }}>CRM</Link>
          <Link to="/reports" style={{ textDecoration: 'none' }}>Reports</Link>
          <Link to="/settings" style={{ textDecoration: 'none' }}>Settings</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/availability" element={<Availability />} />
        <Route path="/handoff" element={<Handoff />} />
        <Route path="/payments" element={<Payments />} />
        <Route path="/complaints" element={<Complaints />} />
        <Route path="/voice" element={<Voice />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/crm" element={<CRM />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </div>
  );
}


