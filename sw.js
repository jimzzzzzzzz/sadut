// Makes the app open and the downloaded stories work without a network.
//   SHELL   the app itself: page, lettering, icons and the Firebase code it needs to start
//   STORIES pictures and audio of downloaded stories. The page fills it (see "Stories kept on this device" in index.html).
//   SOUNDS  background sounds that have been played on this device
// Change the number in SHELL when a file in FILES changes. The page itself is always fetched fresh when there is a network.
const SHELL = "satukirjasto-v6", STORIES = "satukirjasto-ladatut", SOUNDS = "satukirjasto-aanet";
const FILES = [
  "./", "./manifest.json", "./icon-192.png", "./icon-512.png",
  "./fonts/londrina-solid-400.woff2", "./fonts/londrina-solid-900.woff2", "./fonts/andika-400.woff2", "./fonts/andika-700.woff2",
  "./valmiit/book-dash.png"
];
const HOME = new URL("./", self.location.href).pathname;

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL);
    await cache.addAll(FILES.map((f) => new Request(f, { cache: "reload" })));
    // The Firebase version is written only in index.html, so its addresses are picked from there
    const page = await (await cache.match("./")).text();
    const code = [...new Set(page.match(/https:\/\/www\.gstatic\.com\/firebasejs\/[^"']+\.js/g) || [])];
    await Promise.all(code.map((url) => cache.add(url).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    // Only this app's old versions are removed. Downloads stay.
    for (const name of await caches.keys()) if (/^satukirjasto-v\d+$/.test(name) && name !== SHELL) await caches.delete(name);
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (/[?&]ladattu=1$/.test(url.search)) event.respondWith(fromStore(request));
  else if (url.origin === "https://www.gstatic.com" && url.pathname.startsWith("/firebasejs/")) event.respondWith(storeFirst(request, SHELL));
  else if (url.origin !== self.location.origin || !url.pathname.startsWith(HOME)) return;
  else if (/\/aanet\/[^/]+\.mp3$/.test(url.pathname)){ if (!url.search) event.respondWith(sound(event, url)); }
  else if (/\/valmiit\/[^/]+\//.test(url.pathname)) return;             // pictures of ready-made stories: only needed while a story is being chosen
  else if (/\/fonts\/[^/]+\.woff2$/.test(url.pathname)) event.respondWith(storeFirst(request, SHELL));
  else if (request.mode === "navigate"){ if (url.pathname === HOME || url.pathname === HOME + "index.html") event.respondWith(page(event)); }
  else event.respondWith(networkFirst(request));
});

// The page: fresh from the network. The stored one is used when there is no answer in three seconds.
async function page(event){
  const cache = await caches.open(SHELL), stored = await cache.match("./");
  const fresh = fetch(event.request.url, { cache: "no-cache", credentials: "same-origin" }).then(async (res) => {
    if (res.ok && !res.redirected) await cache.put("./", res.clone());
    return res.ok || !stored ? res : stored.clone();
  });
  if (!stored) return fresh;
  event.waitUntil(fresh.catch(() => {}));
  return Promise.race([fresh.catch(() => stored), new Promise((r) => setTimeout(r, 3000, stored))]);
}
async function networkFirst(request){
  const cache = await caches.open(SHELL);
  try {
    const res = await fetch(request);
    if (res.ok) cache.put(request, res.clone());
    return res;
  } catch (err){
    const stored = await cache.match(request, { ignoreSearch: true });
    if (stored) return stored;
    throw err;
  }
}
async function storeFirst(request, name){
  const cache = await caches.open(name), stored = await cache.match(request);
  if (stored) return stored;
  const res = await fetch(request);
  if (res.ok) cache.put(request, res.clone());
  return res;
}

// A downloaded picture or audio file. If it has disappeared from this device, the browser is sent to the original address.
async function fromStore(request){
  const original = request.url.replace(/[?&]ladattu=1$/, "");
  const stored = await (await caches.open(STORIES)).match(original, { ignoreVary: true }) || await (await caches.open(SOUNDS)).match(original, { ignoreVary: true });
  return stored ? part(request, stored) : Response.redirect(original);
}
// A background sound is stored when it is played for the first time. That time it comes straight from the network, so it starts at once.
async function sound(event, url){
  const cache = await caches.open(SOUNDS), address = url.origin + url.pathname, stored = await cache.match(address);
  if (stored) return part(event.request, stored);
  const direct = address + "?suoraan=1";
  event.waitUntil(fetch(direct).then((res) => res.status === 200 ? cache.put(address, res) : null).catch(() => {}));
  return Response.redirect(direct);
}
// Players ask for a file in parts. When the storage has hidden the contents of a file, it can only be given as a whole.
async function part(request, stored){
  const range = /^bytes=(\d+)-(\d*)$/.exec(request.headers.get("range") || "");
  if (!range || stored.type === "opaque") return stored;
  const blob = await stored.blob(), from = Number(range[1]), to = range[2] ? Math.min(Number(range[2]), blob.size - 1) : blob.size - 1;
  if (from >= blob.size) return new Response(null, { status: 416, headers: { "content-range": `bytes */${blob.size}` } });
  return new Response(blob.slice(from, to + 1), {
    status: 206,
    headers: { "content-type": stored.headers.get("content-type") || "application/octet-stream", "content-range": `bytes ${from}-${to}/${blob.size}`, "content-length": String(to - from + 1), "accept-ranges": "bytes" }
  });
}
