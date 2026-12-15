-- Lock down tables that the Supabase Data API could reach with the
-- publishable key. The API connects as the table owner, so revoking client
-- grants does not affect it.
--
-- Apply in the Supabase SQL Editor, or:
--   pnpm --filter @techcom/api exec prisma db execute \
--     --file prisma/sql/0006_lock_down_grants.sql --schema prisma/schema.prisma

alter table public."TerrariumAction" enable row level security;

revoke all on public."TerrariumAction" from anon, authenticated;
revoke all on public."_prisma_migrations" from anon, authenticated;

-- Optional defense-in-depth (RLS already denies these today):
-- revoke all on public."User" from anon, authenticated;
-- revoke all on public."Session" from anon, authenticated;
