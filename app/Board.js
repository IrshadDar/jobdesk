'use client';
import { useState, useTransition } from 'react';

const STATUSES = ['new', 'applied', 'interview', 'rejected'];
const tone = s => s >= 80 ? '#1a7f4b' : s >= 70 ? '#2563c9' : '#a86400';

export default function Board({ jobs, setStatus }) {
  const [tab, setTab] = useState('new');
  const [query, setQuery] = useState('');
  const [min, setMin] = useState(60);
  const [sort, setSort] = useState('score');
  const [open, setOpen] = useState(null);
  const [busy, start] = useTransition();
  const shown = jobs
    .filter(j => j.status === tab && j.score >= min &&
      `${j.title} ${j.company} ${j.location}`.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => sort === 'score' ? b.score - a.score : b.id - a.id);

  return <main>
    <style>{`
      .bar{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center;margin-bottom:.75rem}
      .bar input[type=search]{flex:1;min-width:12rem;font:inherit;padding:.5rem}
      .bar button,.acts button,.acts a{font:inherit;font-size:.9rem;padding:.4rem .8rem;border:1px solid var(--line);border-radius:999px;background:none;color:inherit;cursor:pointer;text-decoration:none}
      .bar button[aria-pressed=true]{background:CanvasText;color:Canvas}
      .card{list-style:none;border:1px solid var(--line);border-left:6px solid;border-radius:8px;padding:.75rem 1rem;margin-bottom:.75rem}
      .head{all:unset;display:block;width:100%;cursor:pointer}
      .head:focus-visible{outline:2px solid}
      .acts{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.5rem}
    `}</style>
    <h1>Jobs to review</h1>
    <div className="bar">
      {STATUSES.map(s => <button key={s} aria-pressed={tab === s} onClick={() => setTab(s)}>
        {s} ({jobs.filter(j => j.status === s).length})</button>)}
    </div>
    <div className="bar">
      <input type="search" placeholder="Search title, company or place" value={query} onChange={e => setQuery(e.target.value)} />
      <select value={sort} onChange={e => setSort(e.target.value)}>
        <option value="score">Best match first</option><option value="new">Newest first</option>
      </select>
      <label>Score {min}+ <input type="range" min="60" max="95" step="5" value={min} onChange={e => setMin(Number(e.target.value))} /></label>
    </div>
    <p aria-live="polite">{busy ? 'Saving…' : `${shown.length} shown`}</p>
    {!shown.length && <p>No jobs match. Try another tab, a lower score or a shorter search.</p>}
    <ul>{shown.map(j => <li className="card" key={j.id} style={{ borderLeftColor: tone(j.score) }}>
      <button className="head" aria-expanded={open === j.id} onClick={() => setOpen(open === j.id ? null : j.id)}>
        <b className="score" style={{ color: tone(j.score) }}>{j.score}</b><strong>{j.title}</strong>
        <div>{j.company}, {j.location}</div>
      </button>
      {open === j.id && <p>{j.reason}</p>}
      <div className="acts">
        <a href={`/job/${j.id}`}>Write resume</a>
        <a href={j.url} target="_blank" rel="noreferrer">Open and apply</a>
        {STATUSES.filter(s => s !== j.status).map(s =>
          <button key={s} disabled={busy} onClick={() => start(() => setStatus(j.id, s))}>Mark {s}</button>)}
      </div>
    </li>)}</ul>
  </main>;
}
