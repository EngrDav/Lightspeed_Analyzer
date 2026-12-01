-- Lightspeed Analyzer Pro: account, website ownership, and scan history foundation.
-- This database is dedicated to Analyzer Pro and intentionally separate from the free Analyzer.

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  company_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.websites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  url text not null,
  normalized_host text not null,
  label text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint websites_url_http check (url ~* '^https?://'),
  constraint websites_host_lowercase check (normalized_host = lower(normalized_host)),
  constraint websites_host_nonempty check (length(normalized_host) between 1 and 253),
  constraint websites_user_host_unique unique (user_id, normalized_host)
);

create index websites_user_created_idx on public.websites (user_id, created_at desc);

create table public.scan_runs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  website_id uuid not null references public.websites(id) on delete cascade,
  status text not null default 'queued',
  overall_score smallint,
  result jsonb,
  error_code text,
  started_at timestamptz,
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  constraint scan_runs_status_check check (status in ('queued', 'running', 'completed', 'failed')),
  constraint scan_runs_score_check check (overall_score is null or overall_score between 0 and 100)
);

create index scan_runs_user_created_idx on public.scan_runs (user_id, created_at desc);
create index scan_runs_website_created_idx on public.scan_runs (website_id, created_at desc);

-- Automatically provision a profile when Supabase Auth creates an account.
create or replace function public.handle_analyzer_pro_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data ->> 'full_name')
  on conflict (id) do update set email = excluded.email;
  return new;
end;
$$;

revoke all on function public.handle_analyzer_pro_new_user() from public, anon, authenticated;

create trigger on_analyzer_pro_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_analyzer_pro_new_user();

alter table public.profiles enable row level security;
alter table public.websites enable row level security;
alter table public.scan_runs enable row level security;

create policy "Analyzer Pro users can read their own profile"
  on public.profiles for select to authenticated
  using ((select auth.uid()) = id);

create policy "Analyzer Pro users can update their own profile"
  on public.profiles for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

create policy "Analyzer Pro users can read their own websites"
  on public.websites for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "Analyzer Pro users can add their own websites"
  on public.websites for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Analyzer Pro users can update their own websites"
  on public.websites for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Analyzer Pro users can delete their own websites"
  on public.websites for delete to authenticated
  using ((select auth.uid()) = user_id);

create policy "Analyzer Pro users can read their own scan history"
  on public.scan_runs for select to authenticated
  using ((select auth.uid()) = user_id);

grant usage on schema public to authenticated;
grant select, update on public.profiles to authenticated;
grant select, insert, update, delete on public.websites to authenticated;
grant select on public.scan_runs to authenticated;
