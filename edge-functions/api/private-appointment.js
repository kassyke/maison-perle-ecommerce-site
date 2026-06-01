export async function onRequestPost(context) {
  try {
    const { name, email, preferredDate, message } = await context.request.json()
    if (!name || !email) return new Response(JSON.stringify({ success: false, error: 'Name and email are required' }), { status: 400, headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' } })
    return new Response(JSON.stringify({ success: true, requestId: `APT-${Date.now()}-${Math.random().toString(36).slice(2,8).toUpperCase()}`, message: 'Your private appointment request has been received.' }), { status: 201, headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' } })
  } catch { return new Response(JSON.stringify({ success: false, error: 'Invalid request' }), { status: 400, headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' } }) }
}
export function onRequestOptions() {
  return new Response(null, { headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' } })
}
