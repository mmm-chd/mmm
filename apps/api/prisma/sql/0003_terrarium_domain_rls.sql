-- Terrarium game domain: RLS defense-in-depth.
-- Apply in the Supabase SQL Editor after the Prisma migration
-- (0003_terrarium_domain). The API connects as the table owner and is
-- authorized in application code, so these policies only protect direct
-- Supabase clients.

alter table public."Terrarium" enable row level security;
alter table public."BiomeAssignment" enable row level security;
alter table public."BiomePityState" enable row level security;
alter table public."GachaRoll" enable row level security;
alter table public."DailySession" enable row level security;
alter table public."ActivityAssignment" enable row level security;
alter table public."ActivityCompletion" enable row level security;

-- No direct client access. The API writes through Prisma.
revoke all on public."Terrarium" from anon, authenticated;
revoke all on public."BiomeAssignment" from anon, authenticated;
revoke all on public."BiomePityState" from anon, authenticated;
revoke all on public."GachaRoll" from anon, authenticated;
revoke all on public."DailySession" from anon, authenticated;
revoke all on public."ActivityAssignment" from anon, authenticated;
revoke all on public."ActivityCompletion" from anon, authenticated;

-- These tables are NOT published to Supabase Realtime yet, so no SELECT
-- grants are given. When a table is published, add a read-only policy:
--
--   create policy "Users can read own terrariums"
--   on public."Terrarium" for select to authenticated
--   using ("userId" = (auth.jwt() ->> 'sub'));
--   grant select on public."Terrarium" to authenticated;
--
-- ActivityAssignment has no userId column; a policy would need to join
-- DailySession:
--
--   using (exists (
--     select 1 from public."DailySession" d
--     where d.id = "dailySessionId" and d."userId" = (auth.jwt() ->> 'sub')
--   ));
