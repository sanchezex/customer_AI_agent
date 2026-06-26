export async function fetchKpis() {
  const res = await fetch('http://localhost:5000/api/analytics');
  if (!res.ok) throw new Error('Failed to fetch KPI');
  return res.json();
}

