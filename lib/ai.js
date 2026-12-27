export async function ask(prompt) {
  const call = () => fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: 'Bearer ' + process.env.GROQ_API_KEY },
    body: JSON.stringify({
      model: process.env.AI_MODEL,
      reasoning_effort: 'low',
      max_completion_tokens: 2500,
      messages: [{ role: 'user', content: prompt }],
    }),
  });
  let r = await call();
  if (r.status === 429) {
    const wait = Math.min(Number(r.headers.get('retry-after')) || 20, 30);
    await new Promise(done => setTimeout(done, wait * 1000));
    r = await call();
  }
  if (!r.ok) throw new Error('AI request failed: ' + r.status + ' ' + (await r.text()));
  return (await r.json()).choices[0].message.content || '';
}
