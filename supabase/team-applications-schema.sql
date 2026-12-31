create table if not exists public.team_applications (
  id uuid primary key default gen_random_uuid(),
  submitted_at timestamptz not null default now(),
  full_name text not null,
  email text not null,
  phone text not null,
  age text,
  college_or_area text not null,
  role text not null,
  instagram_handle text,
  why_antidote text not null
);

alter table public.team_applications enable row level security;
revoke all on table public.team_applications from public, anon, authenticated;
grant all on table public.team_applications to service_role;

create table if not exists public.team_application_rate_limits (
  ip_hash text primary key,
  window_started_at timestamptz not null default now(),
  request_count integer not null default 1 check (request_count > 0)
);

create index if not exists team_application_rate_limits_window_started_at_idx
  on public.team_application_rate_limits (window_started_at);

alter table public.team_application_rate_limits enable row level security;
revoke all on table public.team_application_rate_limits from public, anon, authenticated;
grant all on table public.team_application_rate_limits to service_role;

create or replace function public.consume_team_application_rate_limit(p_ip_hash text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_count integer;
begin
  delete from public.team_application_rate_limits
  where window_started_at < now() - interval '2 hours';

  insert into public.team_application_rate_limits as limits (
    ip_hash,
    window_started_at,
    request_count
  )
  values (p_ip_hash, now(), 1)
  on conflict (ip_hash) do update
  set
    window_started_at = case
      when limits.window_started_at <= now() - interval '1 hour' then now()
      else limits.window_started_at
    end,
    request_count = case
      when limits.window_started_at <= now() - interval '1 hour' then 1
      else limits.request_count + 1
    end
  returning request_count into current_count;

  return current_count <= 5;
end;
$$;

revoke all on function public.consume_team_application_rate_limit(text) from public, anon, authenticated;
grant execute on function public.consume_team_application_rate_limit(text) to service_role;
