# Catatan Development (web)

## Menjalankan
```bash
pnpm --filter @techcom/web dev
```
Server dev Next.js berjalan di `http://localhost:3000` (kecuali port sudah terpakai,
lihat output terminal). Port ini perlu diberikan ke teman yang mengerjakan extension
untuk `matches` content script.

## Menyimulasikan pesan dari extension
Buka web, buka DevTools (F12) > Console, lalu tempel sekali:

```js
// Samakan nilai ini dengan MESSAGE_SOURCE di packages/shared/src/work-state.js
const SOURCE = "terrarium-ext";

const send = (state, extra = {}) =>
  window.postMessage(
    { source: SOURCE, type: "WORK_STATE", state, sessionId: "dev-1", ...extra },
    window.location.origin,
  );
```

Lalu ubah status kapan saja:

```js
send("working");                        // web harus terkunci
send("ended", { endedAt: Date.now() }); // web harus terbuka
send("idle");                           // web harus terkunci lagi
```

Pesan yang salah harus diabaikan tanpa error:

```js
window.postMessage({ source: "other", type: "WORK_STATE", state: "ended" }, window.location.origin);
window.postMessage("halo", window.location.origin);
```

## Mode demo
Buka `http://localhost:3000/?demo=1`. Web terbuka penuh dengan data contoh di memori.
Data demo tidak pernah ditulis ke localStorage.

## Melihat dan mereset data asli
Di Console:

```js
JSON.parse(localStorage.getItem("techcom:v1"));  // lihat
localStorage.removeItem("techcom:v1");           // reset, lalu refresh
```

## Hal yang perlu dibicarakan dengan teman (extension)
Content script bisa mengirim pesan sebelum React selesai memasang listener, dan
pesan itu hilang. Usulan: web mengirim `{ source: "techcom-web", type: "REQUEST_WORK_STATE" }`
setelah listener terpasang, dan content script membalas dengan status terbaru.
Ini mengubah kontrak, jadi sepakati dulu sebelum diimplementasikan.