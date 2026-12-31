/* Cipher ya no está aquí. Este sustituye al que tenía: borra lo que guardaba para funcionar sin conexión y se quita. */
addEventListener('install', () => skipWaiting());
addEventListener('activate', (e) => e.waitUntil((async () => {
  await caches.delete('cipher');
  await registration.unregister();
  for (const c of await clients.matchAll({ type: 'window' })) c.navigate(c.url).catch(() => {});
})()));
