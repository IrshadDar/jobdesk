export function middleware(req) {
  const [, b64] = (req.headers.get('authorization') || '').split(' ');
  const pass = b64 ? atob(b64).split(':').slice(1).join(':') : '';
  if (process.env.DASHBOARD_PASSWORD && pass === process.env.DASHBOARD_PASSWORD) return;
  return new Response('Sign in', { status: 401, headers: { 'WWW-Authenticate': 'Basic realm="Job desk"' } });
}
export const config = { matcher: ['/((?!api/cron|_next|favicon.ico).*)'] };
