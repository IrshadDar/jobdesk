import { sql } from '@/lib/db';
export const dynamic = 'force-dynamic';
export default async function Home() {
  const jobs = await sql`select * from jobs where status <> 'rejected' order by (status='new') desc, score desc limit 100`;
  return <main><h1>Jobs to review</h1>
    {!jobs.length && <p>No jobs yet. They appear after the next email check.</p>}
    <ul>{jobs.map(j => <li key={j.id}>
      <b className="score">{j.score}</b><a href={`/job/${j.id}`}>{j.title}</a>
      <div>{j.company}, {j.location} ({j.status})</div><small>{j.reason}</small>
    </li>)}</ul></main>;
}
