export async function ask(prompt) {
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': process.env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({ model: process.env.AI_MODEL, max_tokens: 3000, messages: [{ role: 'user', content: prompt }] }),
  });
  if (!r.ok) throw new Error('AI request failed: ' + r.status);
  return (await r.json()).content.map(c => c.text || '').join('');
}
