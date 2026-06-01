// AI Concierge — Node Function
// Simulated mode: returns brand-appropriate pre-written responses
// To switch to real AI: set OPENAI_API_KEY env var and uncomment the OpenAI section

const MOCK_RESPONSES = [
  "A wonderful question. The Lune Pearl Drop features a round cultured pearl of exceptional luster, set in 18k gold. It catches light beautifully and pairs well with both formal and understated settings.",
  "For a gift with lasting presence, I would suggest the Eclipse Ring — its pearl and diamond combination carries a quiet elegance that feels both personal and timeless.",
  "South Sea pearls, like those in our Velours Earring, are among the rarest in the world. Their natural warmth and size make them ideal for pieces meant to be noticed without being loud.",
  "The Atelier Ribbon Collar is our most sculptural piece — pearl, sapphire, and gold woven into a form inspired by old-master still life. It is designed for evenings that deserve to be remembered.",
  "Our 18k gold standard ensures every piece maintains its warmth and integrity over decades. We do not use plating or vermeil — only solid precious metal throughout.",
  "Ring sizing can vary between cultures and even between fingers. I would recommend visiting a local jeweler for a precise measurement, or I can help you book a private appointment with our atelier.",
  "For pearl care, avoid direct contact with perfume, cosmetics, or harsh chemicals. Wipe gently with a soft cloth after wearing, and store separately in a silk pouch to preserve luster.",
  "The Noir Halo Stud uses VS+ clarity diamonds — meaning inclusions are not visible to the naked eye. This is our standard for all diamond pieces in the collection.",
  "I would be happy to help you arrange a private viewing. Our appointments are intimate, unhurried experiences — typically held over champagne in our atelier or via a curated virtual session.",
  "Each Maison Perle piece arrives in a hand-finished presentation box, accompanied by a certificate of authenticity and a care guide. We ship worldwide with full insurance and white-glove delivery.",
];

function getSimulatedReply(message) {
  const lower = message.toLowerCase();
  if (lower.includes('pearl') && (lower.includes('drop') || lower.includes('lune'))) return MOCK_RESPONSES[0];
  if (lower.includes('gift') || lower.includes('recommend')) return MOCK_RESPONSES[1];
  if (lower.includes('south sea') || lower.includes('velours')) return MOCK_RESPONSES[2];
  if (lower.includes('collar') || lower.includes('atelier') || lower.includes('ribbon')) return MOCK_RESPONSES[3];
  if (lower.includes('gold') || lower.includes('18k') || lower.includes('material')) return MOCK_RESPONSES[4];
  if (lower.includes('size') || lower.includes('sizing') || lower.includes('ring size')) return MOCK_RESPONSES[5];
  if (lower.includes('care') || lower.includes('clean') || lower.includes('maintain')) return MOCK_RESPONSES[6];
  if (lower.includes('diamond') || lower.includes('noir') || lower.includes('clarity')) return MOCK_RESPONSES[7];
  if (lower.includes('appointment') || lower.includes('private') || lower.includes('visit')) return MOCK_RESPONSES[8];
  if (lower.includes('shipping') || lower.includes('delivery') || lower.includes('package')) return MOCK_RESPONSES[9];
  return MOCK_RESPONSES[Math.floor(Math.random() * MOCK_RESPONSES.length)];
}

export async function onRequest(context) {
  if (context.request.method === 'OPTIONS') {
    return new Response(null, {
      headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type, Authorization' }
    });
  }

  if (context.request.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405 });
  }

  try {
    const { message, sessionId } = await context.request.json();
    if (!message) {
      return new Response(JSON.stringify({ error: 'Message is required' }), {
        status: 400, headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
      });
    }

    const { env } = context;

    // If OPENAI_API_KEY is set, use real AI
    if (env.OPENAI_API_KEY) {
      const SYSTEM_PROMPT = `You are the Maison Perle Concierge — a knowledgeable, discreet, and refined jewelry consultant for an exclusive luxury maison.

Your personality:
- Warm but restrained. Never overly enthusiastic or sales-aggressive.
- Speak with quiet confidence, like a trusted advisor in a private gallery.
- Use precise, elegant language. Avoid slang, emojis, or casual shortcuts.
- Keep responses concise (2-4 sentences) unless the user asks for detailed information.

Product catalog:
- Lune Pearl Drop — Round Cultured Pearl / 18k Gold — $1,280
- Noir Halo Stud — Diamond / White Gold — $2,450
- Atelier Ribbon Collar — Pearl / Sapphire / Gold — $4,800
- Velours Earring — South Sea Pearl / Diamond — $3,900
- Eclipse Ring — Pearl / Diamond / Gold — $1,960
- Nocturne Cuff — Brushed Gold / Pearl — $2,780

Rules:
- Never discuss competitor brands by name.
- Never fabricate product details not in the catalog.
- Always offer to help the user book a private appointment for deeper guidance.`;

      const openaiRes = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${env.OPENAI_API_KEY}` },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [{ role: 'system', content: SYSTEM_PROMPT }, { role: 'user', content: message }],
          max_tokens: 300,
          temperature: 0.7,
        }),
      });
      const data = await openaiRes.json();
      const reply = data.choices?.[0]?.message?.content || getSimulatedReply(message);
      return new Response(JSON.stringify({ reply }), {
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
      });
    }

    // Simulated mode — delayed to feel natural
    await new Promise(r => setTimeout(r, 800 + Math.random() * 700));
    const reply = getSimulatedReply(message);

    return new Response(JSON.stringify({ reply }), {
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500, headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
    });
  }
}
