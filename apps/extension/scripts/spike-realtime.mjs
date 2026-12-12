import { createClient } from "@supabase/supabase-js";

const token = process.argv[2]?.trim();
const userId = process.argv[3]?.trim();

if (!token || !userId) {
  console.error(
    "Usage: node --env-file=.env scripts/spike-realtime.mjs <jwt> <user-id>"
  );
  process.exit(1);
}

const url = process.env.VITE_SUPABASE_URL?.trim();
const key = process.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();

if (!url || !key) {
  console.error(
    "VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY are required."
  );
  process.exit(1);
}

const client = createClient(url, key, {
  auth: { persistSession: false, autoRefreshToken: false }
});

client.realtime.setAuth(token);

const channel = client
  .channel(`spike-${userId}`)
  .on(
    "postgres_changes",
    {
      event: "*",
      schema: "public",
      table: "RealtimeProbe",
      filter: `userId=eq.${userId}`
    },
    (payload) => {
      console.log(
        JSON.stringify({
          event: payload.eventType,
          userId: payload.new?.userId ?? payload.old?.userId,
          revision: payload.new?.revision
        })
      );
    }
  )
  .subscribe((status, error) => {
    console.log(status);

    if (error) console.error(error.message);
  });

process.on("SIGINT", async () => {
  await client.removeChannel(channel);
  process.exit(0);
});
