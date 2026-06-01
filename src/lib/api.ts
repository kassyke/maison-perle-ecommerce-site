const BASE = '/api'
export const fetchJson = (path: string) => fetch(`${BASE}${path}`).then(r => r.json())
export const postJson = (path: string, body: any) =>
  fetch(`${BASE}${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then(r => r.json())
export const fmtPrice = (n: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(n)
