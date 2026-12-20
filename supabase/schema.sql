-- LinkSwift database. Run once in the Supabase SQL editor; safe to run again.

create table if not exists public.urls (
  id           bigint generated always as identity primary key,
  created_at   timestamptz not null default now(),
  user_id      uuid references auth.users (id) on delete cascade default auth.uid(),
  title        text not null check (char_length(title) between 1 and 120),
  original_url text not null check (original_url ~* '^https?://' and char_length(original_url) <= 2048),
  short_url    text not null unique check (short_url ~ '^[a-z0-9]{6,12}$'),
  custom_url   text unique check (
    custom_url ~ '^[A-Za-z0-9_-]{3,32}$'
    and lower(custom_url) not in ('auth', 'dashboard', 'link', 'assets')
  )
);
create index if not exists urls_user_id_idx on public.urls (user_id, created_at desc);

create table if not exists public.clicks (
  id         bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  url_id     bigint not null references public.urls (id) on delete cascade,
  city       text,
  country    text,
  device     text
);
create index if not exists clicks_url_id_idx on public.clicks (url_id);

-- A custom ending may not take over someone else's random one, or the reverse.
create or replace function public.urls_slug_is_free() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if exists (
    select 1 from public.urls u
    where u.id is distinct from new.id
      and (u.short_url = new.custom_url or u.custom_url = new.short_url)
  ) then
    raise exception 'That ending is already taken' using errcode = 'unique_violation';
  end if;
  return new;
end $$;
drop trigger if exists urls_slug_is_free on public.urls;
create trigger urls_slug_is_free before insert or update on public.urls
  for each row execute function public.urls_slug_is_free();

-- People can only see and change their own links, and read clicks on them.
alter table public.urls   enable row level security;
alter table public.clicks enable row level security;

drop policy if exists "own links" on public.urls;
create policy "own links" on public.urls for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

drop policy if exists "clicks on own links" on public.clicks;
create policy "clicks on own links" on public.clicks for select to authenticated
  using (exists (select 1 from public.urls u where u.id = url_id and u.user_id = (select auth.uid())));

-- The only thing a visitor can do: follow one link. Records the click and
-- returns the destination, so the table of links is never public.
create or replace function public.visit_link(slug text, device text default null, city text default null, country text default null)
returns text
language plpgsql security definer set search_path = '' as $$
declare
  link record;
begin
  select u.id, u.original_url into link from public.urls u
  where u.short_url = slug or u.custom_url = slug limit 1;
  if not found then return null; end if;
  insert into public.clicks (url_id, device, city, country)
  values (link.id, left(visit_link.device, 20), left(visit_link.city, 80), left(visit_link.country, 80));
  return link.original_url;
end $$;
revoke all on function public.visit_link(text, text, text, text) from public;
grant execute on function public.visit_link(text, text, text, text) to anon, authenticated;
