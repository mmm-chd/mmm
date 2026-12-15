-- Onboarding preferences: RLS defense-in-depth.
-- Apply in the Supabase SQL Editor after the Prisma migration
-- (0004_user_preferences). The API connects as the table owner and is
-- authorized in application code.

alter table public."UserPreference" enable row level security;

-- No direct client access. The API writes through Prisma.
revoke all on public."UserPreference" from anon, authenticated;

-- If this table is ever published to Realtime, add a read-only policy:
--
--   create policy "Users can read own preferences"
--   on public."UserPreference" for select to authenticated
--   using ("userId" = (auth.jwt() ->> 'sub'));
--   grant select on public."UserPreference" to authenticated;
