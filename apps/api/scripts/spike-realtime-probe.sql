-- Phase 1 spike only. Run in Supabase SQL Editor, then remove with the down file.
-- This table is intentionally not part of the Prisma schema.

create table if not exists public."RealtimeProbe" (
  id uuid primary key default gen_random_uuid(),
  "userId" text not null,
  revision integer not null default 1,
  note text,
  "updatedAt" timestamptz not null default now()
);

alter table public."RealtimeProbe" enable row level security;

drop policy if exists "spike_select_own" on public."RealtimeProbe";
create policy "spike_select_own"
on public."RealtimeProbe"
for select
to authenticated
using ("userId" = (auth.jwt() ->> 'sub'));

revoke all on public."RealtimeProbe" from anon, authenticated;
grant select on public."RealtimeProbe" to authenticated;

do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'RealtimeProbe'
  ) then
    alter publication supabase_realtime add table public."RealtimeProbe";
  end if;
end
$$;

-- Run these as the SQL Editor owner (bypasses RLS) to generate events.
-- insert into public."RealtimeProbe" ("userId", note)
-- values ('spike-user-a', 'first event');
--
-- update public."RealtimeProbe"
-- set revision = revision + 1, "updatedAt" = now()
-- where "userId" = 'spike-user-a';
