import { sql } from '@/lib/db';
import { revalidatePath } from 'next/cache';
import Board from './Board';
export const dynamic = 'force-dynamic';

async function setStatus(id, status) {
  'use server';
  if (!['new', 'applied', 'interview', 'rejected'].includes(status)) return;
  await sql`update jobs set status=${status} where id=${Number(id)}`;
  revalidatePath('/');
}

export default async function Home() {
  const jobs = await sql`select id, title, company, location, url, score, reason, status from jobs order by id desc limit 200`;
  return <Board jobs={jobs} setStatus={setStatus} />;
}
