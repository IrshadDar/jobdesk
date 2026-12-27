create table if not exists jobs(
  id serial primary key, title text not null, company text not null default '',
  location text not null default '', url text not null, score int not null default 0,
  reason text default '', status text not null default 'new', resume text,
  created_at timestamptz default now(), unique(title, company, location));
create table if not exists seen(email_id text primary key);
