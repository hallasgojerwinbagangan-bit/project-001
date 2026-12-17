'use strict';
importScripts('./offline-map.js');

const scope = self.registration.scope;
// Keep the original cache namespace for upgrades from earlier installations.
const prefix = 'hallweng:' + scope + ':shell:';
const shellName = prefix + VERSION;
// Reuse a lesson across releases only when its exact bytes are unchanged.
const lessonName = 'hallweng:' + scope + ':lessons';
const urlFor = path => new URL(path, scope).href;
const lessonKey = path => urlFor(path) + '?sha256=' + LESSONS[path];

async function matches(bytes, expected) {
  const sum = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  return Array.from(sum, b => b.toString(16).padStart(2,'0')).join('') === expected;
}

async function verified(response, digest) {
  if (!response || response.status !== 200 || response.redirected) return null;
  return await matches(await response.clone().arrayBuffer(), digest) ? response : null;
}

async function download(path) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch(urlFor(path), {
      cache:'no-store', redirect:'error', signal:controller.signal
    });
    const result = await verified(response, SHELL[path]);
    if (!result) throw Error('Inconsistent release at ' + path);
    return result;
  } finally {
    clearTimeout(timer);
  }
}

self.addEventListener('install', event => event.waitUntil((async () => {
  // No skipWaiting. Older open tabs finish on the release that loaded them.
  const files = await Promise.all(Object.keys(SHELL).map(async path => [urlFor(path), await download(path)]));
  const cache = await caches.open(shellName);
  await Promise.all(files.map(([url, response]) => cache.put(url, response)));
})()));

self.addEventListener('activate', event => event.waitUntil((async () => {
  await self.clients.claim();
  const names = await caches.keys();
  for (const name of names) if (name.startsWith(prefix) && name !== shellName) await caches.delete(name);
  const cache = await caches.open(lessonName);
  const valid = new Set(Object.keys(LESSONS).map(lessonKey));
  const paths = new Map(Object.keys(LESSONS).map(path => [urlFor(path), path]));
  for (const request of await cache.keys()) {
    if (valid.has(request.url)) continue;
    // Carry opened lessons across the imprint change only if the resulting
    // bytes exactly match this release. Never serve an old or altered lesson.
    const [url, query] = request.url.split('?');
    const path = paths.get(url);
    if (path && /^sha256=[a-f0-9]{64}$/.test(query)) {
      try {
        const previous = await cache.match(request);
        const raw = (await previous.text()).replace(/HALLWENG/g, 'KitePorch');
        if (await matches(new TextEncoder().encode(raw), LESSONS[path])) {
          await cache.put(lessonKey(path), new Response(raw, {headers:{'Content-Type':'text/plain;charset=utf-8'}}));
        }
      } catch { /* An unreadable cache entry must not prevent activation. */ }
    }
    await cache.delete(request);
  }
})()));

// Cache only lessons the application has parsed, including first visits before
// control of the page. Treat client messages and stored responses as untrusted.
self.addEventListener('message', event => {
  const {path, raw} = event.data || {};
  if (typeof path !== 'string' || !Object.hasOwn(LESSONS, path) ||
      typeof raw !== 'string' || raw.length > 2000000) return;
  event.waitUntil((async () => {
    if (!await matches(new TextEncoder().encode(raw), LESSONS[path])) return;
    const cache = await caches.open(lessonName);
    await cache.put(lessonKey(path), new Response(raw, {headers:{'Content-Type':'text/plain;charset=utf-8'}}));
    // Acknowledge this exact edition only after the write succeeds.
    event.source?.postMessage({type:'lesson-stored',path,digest:LESSONS[path]});
  })().catch(() => {})); // Insufficient space must never prevent online reading.
});

async function cached(name, key, digest) {
  try {
    const cache = await caches.open(name);
    return await verified(await cache.match(key), digest);
  } catch { return null; }
}

async function serveShell(path) {
  const url = urlFor(path);
  const hit = await cached(shellName, url, SHELL[path]);
  if (hit) return hit;
  try {
    const fresh = await download(path);
    try { await (await caches.open(shellName)).put(url, fresh.clone()); } catch {}
    return fresh;
  } catch {
    if (path !== 'index.html') return Response.error();
    return new Response('<!doctype html><html lang="en"><meta name="viewport" content="width=device-width"><title>Study Hub unavailable</title><h1>Study Hub is unavailable</h1><p>Reconnect and reload this page. Keep your browser data to protect your progress.</p><a href="../">KitePorch home</a></html>',
      {status:503, headers:{'Content-Type':'text/html;charset=utf-8'}});
  }
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return;
  const path = request.url.slice(scope.length).split(/[?#]/)[0] || 'index.html';
  if (Object.hasOwn(SHELL, path)) event.respondWith(serveShell(path));
  else if (Object.hasOwn(LESSONS, path)) event.respondWith((async () =>
    await cached(lessonName, lessonKey(path), LESSONS[path]) || fetch(request))());
});
