const api = 'https://gmail.googleapis.com/gmail/v1/users/me/messages';

export async function client() {
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', body: new URLSearchParams({
    client_id: process.env.GOOGLE_CLIENT_ID, client_secret: process.env.GOOGLE_CLIENT_SECRET,
    refresh_token: process.env.GOOGLE_REFRESH_TOKEN, grant_type: 'refresh_token' }) });
  if (!r.ok) throw new Error('Gmail sign-in failed: ' + r.status);
  const headers = { authorization: 'Bearer ' + (await r.json()).access_token };
  const get = async url => {
    const res = await fetch(url, { headers });
    if (!res.ok) throw new Error('Gmail request failed: ' + res.status);
    return res.json();
  };
  return {
    list: async () => (await get(api + '?maxResults=30&q=' + encodeURIComponent('from:(naukri.com OR indeed.com) newer_than:3d'))).messages || [],
    read: async id => html((await get(`${api}/${id}?format=full`)).payload),
  };
}

function html(part) {
  if (part.mimeType === 'text/html' && part.body?.data) return Buffer.from(part.body.data, 'base64url').toString();
  return (part.parts || []).map(html).join('');
}

// Links are numbered so the AI picks a real one instead of writing a URL.
export function simplify(source) {
  const links = [];
  const text = source.replace(/<(style|script)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<a\s[^>]*href="([^"]+)"[^>]*>/gi, (_, u) => {
      const url = u.replace(/&amp;/g, '&');
      try { if (!/(^|\.)(naukri|indeed)\.com$/.test(new URL(url).hostname)) return ' '; } catch { return ' '; }
      return ` [L${links.push(url) - 1}] `;
    })
    .replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, 15000);
  return { text, links };
}
