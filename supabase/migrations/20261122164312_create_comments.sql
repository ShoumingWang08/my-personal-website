-- Comments for blog posts. Run this in the Supabase SQL editor
-- (or with `supabase db push` if you use the Supabase CLI).

create table if not exists public.comments (
  id          uuid primary key default gen_random_uuid(),
  post_slug   text not null check (char_length(post_slug) between 1 and 200),
  author_name text not null check (char_length(author_name) between 1 and 50),
  body        text not null check (char_length(body) between 1 and 2000),
  created_at  timestamptz not null default now()
);

create index if not exists comments_post_slug_created_at_idx
  on public.comments (post_slug, created_at);

-- Row Level Security: anyone can read and add comments, nobody can
-- edit or delete them through the public API (moderate from the dashboard).
alter table public.comments enable row level security;

create policy "Comments are publicly readable"
  on public.comments for select
  to anon, authenticated
  using (true);

create policy "Anyone can add a comment"
  on public.comments for insert
  to anon, authenticated
  with check (true);

-- Newer Supabase projects don't auto-grant table access to the API roles.
grant select, insert on public.comments to anon, authenticated;
