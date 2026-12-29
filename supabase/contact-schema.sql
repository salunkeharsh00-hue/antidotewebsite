create table if not exists public.contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  submitted_at timestamptz not null default now(),
  source text not null,
  full_name text not null,
  email text not null,
  phone text not null,
  company text,
  interest text not null,
  details text not null
);

alter table public.contact_inquiries enable row level security;
grant all on table public.contact_inquiries to service_role;

create table if not exists public.contact_rate_limits (
  ip_hash text primary key,
  window_started_at timestamptz not null default now(),
  request_count integer not null default 1 check (request_count > 0)
);

create index if not exists contact_rate_limits_window_started_at_idx
  on public.contact_rate_limits (window_started_at);

alter table public.contact_rate_limits enable row level security;
grant all on table public.contact_rate_limits to service_role;

create or replace function public.consume_contact_rate_limit(p_ip_hash text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_count integer;
begin
  delete from public.contact_rate_limits
  where window_started_at < now() - interval '2 hours';

  insert into public.contact_rate_limits as limits (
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

revoke all on function public.consume_contact_rate_limit(text) from public, anon, authenticated;
grant execute on function public.consume_contact_rate_limit(text) to service_role;
