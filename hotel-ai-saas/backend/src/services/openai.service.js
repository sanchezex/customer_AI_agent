const fs = require('fs');
const path = require('path');
const OpenAI = require('openai');

const apiKey = (process.env.OPENAI_API_KEY || '').trim();
const client = apiKey ? new OpenAI({ apiKey }) : null;


const hotelJsonPath = path.join(__dirname, '..', '..', '..', 'knowledge-base', 'hotel.json');
const hotelData = JSON.parse(fs.readFileSync(hotelJsonPath, 'utf8'));

function buildSystemPrompt() {
  return `
You are an AI Concierge for a hotel.

Hotel Data (truth source):
${JSON.stringify(hotelData)}

Rules:
- Answer accurately using only the hotel data provided.
- Never invent information.
- If the user asks for something not in the hotel data, ask a clarifying question or offer escalation.
- Be concise and helpful.
`;
}

// Phase-1: returns structured meta as if it were produced by a classifier.
// We keep it simple and deterministic enough for MVP.
function heuristicMeta(userMessage) {
  const m = String(userMessage || '').toLowerCase();

  const hasBooking = (m.includes('book') || m.includes('reserve') || m.includes('confirm')) && /\b\d{1,2}\/\d{1,2}\b/.test(m);

  let intent = 'general';
  if (m.includes('wifi') || m.includes('wi-fi') || m.includes('internet')) intent = 'wifi';
  else if (m.includes('check-in') || m.includes('check in') || m.includes('checkout') || m.includes('check out')) intent = 'checkin_checkout';
  else if (m.includes('airport') || m.includes('transfer')) intent = 'airport_transfer';
  else if (m.includes('rate') || m.includes('price') || m.includes('cost')) intent = 'pricing';
  else if (m.includes('conference') || m.includes('corporate') || m.includes('event')) intent = 'events_conference';
  else if (m.includes('restaurant') || m.includes('dinner') || m.includes('breakfast') || m.includes('lunch')) intent = 'restaurant_hours';
  else if (m.includes('available') || m.includes('room') || m.includes('deluxe') || m.includes('standard') || m.includes('suite')) intent = 'check_availability';

  const resolved = hasBooking ? true : (intent === 'wifi' || intent === 'checkin_checkout' || intent === 'cancellation');

  return {
    category: intent,
    intent,
    resolved,
    escalatedReason: intent === 'events_conference' ? 'Complex events package request' : null,
    booking: hasBooking ? {
      type: 'request_to_confirm',
      status: 'confirmed_pending_details',
      revenueEstimateKES: 24000
    } : null
  };
}

async function generateResponse(userMessage, phone) {
  // Phase-1: run without OpenAI for local demo.
  if (!client) {
    const meta = heuristicMeta(userMessage);
    const reply = `Thanks for reaching out! I can help with ${
      meta.category === 'wifi' ? 'Wi‑Fi' : meta.category
    }. What do you need today?`;

    return { reply, meta };
  }

  const systemPrompt = buildSystemPrompt();

  const completion = await client.chat.completions.create({
    model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userMessage }
    ]
  });

  const reply = completion.choices?.[0]?.message?.content || "Thanks for reaching out!";
  const meta = heuristicMeta(userMessage);

  return {
    reply,
    meta
  };
}


module.exports = { generateResponse };

