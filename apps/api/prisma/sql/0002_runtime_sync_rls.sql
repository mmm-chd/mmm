-- Phase 2: Supabase RLS and Realtime publication for terrarium tables.
-- Apply in the Supabase SQL Editor after the Prisma migration.

alter table public."TerrariumConfig" enable row level security;
alter table public."TerrariumRuntime" enable row level security;

drop policy if exists "Users can read own terrarium config" on public."TerrariumConfig";
create policy "Users can read own terrarium config"
on public."TerrariumConfig"
for select
to authenticated
using ("userId" = (auth.jwt() ->> 'sub'));

drop policy if exists "Users can read own terrarium runtime" on public."TerrariumRuntime";
create policy "Users can read own terrarium runtime"
on public."TerrariumRuntime"
for select
to authenticated
using ("userId" = (auth.jwt() ->> 'sub'));

-- The API writes through Prisma; clients only need read access for Realtime.
revoke all on public."TerrariumConfig" from anon, authenticated;
revoke all on public."TerrariumRuntime" from anon, authenticated;
grant select on public."TerrariumConfig" to authenticated;
grant select on public."TerrariumRuntime" to authenticated;

do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'TerrariumConfig'
  ) then
    alter publication supabase_realtime add table public."TerrariumConfig";
  end if;

  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'TerrariumRuntime'
  ) then
    alter publication supabase_realtime add table public."TerrariumRuntime";
  end if;
end
$$;
