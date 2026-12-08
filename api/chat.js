// Vercel serverless function: يخفي مفتاح Claude عن المتصفح ويتحقق من تسجيل الدخول
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  const token = (req.headers.authorization || '').replace('Bearer ', '');
  const u = await fetch(process.env.SUPABASE_URL + '/auth/v1/user', {
    headers: { Authorization: 'Bearer ' + token, apikey: process.env.SUPABASE_ANON_KEY },
  });
  if (!u.ok) return res.status(401).json({ error: 'auth' });
  const { system, messages } = req.body || {};
  if (!Array.isArray(messages) || !messages.length) return res.status(400).json({ error: 'bad' });
  const clean = messages.slice(-8).map(m => ({
    role: m.role === 'assistant' ? 'assistant' : 'user',
    content: String(m.content).slice(0, 1500),
  }));
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'x-api-key': process.env.ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01',
      'content-type': 'application/json',
    },
    body: JSON.stringify({ model: process.env.CLAUDE_MODEL || 'claude-sonnet-5-5', max_tokens: 500, system: String(system || '').slice(0, 2000), messages: clean }),
  });
  if (!r.ok) return res.status(502).json({ error: 'ai' });
  const j = await r.json();
  res.json({ text: (j.content || []).map(c => c.text || '').join('') });
}
