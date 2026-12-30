/* Service worker de la app instalable. Versión: 420.20261129-2029-3d1c3879 (la pone tools/construir.py) */
const VERSION = '488.20261229-1950-fallas-productos-comisiones';
const CACHE = 'iv-app-' + VERSION, CACHE_EXT = 'iv-ext-v1';
const ARCHIVOS = ["./", "index.html", "estilos.css", "app.js", "config.js", "shim.js", "pwa.js", "manifest.webmanifest", "logo.png", "logo-hd.webp", "pie_cotizacion.jpg", "portada_login.jpg", "pdf/persona.png", "pdf/ubicacion.png", "pdf/documento.png", "pdf/calendario.png", "pdf/credito.png", "pdf/camion.png", "pdf/monedas.png", "pdf/telefono.png", "pdf/correo.png", "pdf/selloPagado.png", "pdf/selloFacturado.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "icons/apple-touch-icon.png", "icons/favicon.png", "icons/calc.png"];
const EXTERNOS = /^https:\/\/(fonts\.googleapis\.com|fonts\.gstatic\.com|cdnjs\.cloudflare\.com)\//;

self.addEventListener('install', e => {
  // la versión nueva se activa de inmediato (no espera a que se cierren todas las ventanas)
  // Cada archivo se pide con ?v=VERSION: así el CDN de GitHub (que guarda copias hasta 10 min) entrega SIEMPRE los de esta
  // versión y nunca se mezcla un app.js viejo con un sw.js nuevo (eso hacía que el aviso de actualizar volviera a salir).
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(ARCHIVOS.map(u =>
    fetch(new Request(u + (u.indexOf('?') < 0 ? '?' : '&') + 'v=' + encodeURIComponent(VERSION), { cache: 'reload' }))
      .then(r => { if (!r.ok) throw new Error('No se pudo bajar ' + u); return c.put(u, r); })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('iv-app-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('message', e => {
  if (e.data === 'actualizar') self.skipWaiting();
  if (e.data === 'version' && e.ports && e.ports[0]) e.ports[0].postMessage(VERSION);   // la app muestra qué versión está trabajando
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;                                   // las llamadas al servidor (POST) nunca se guardan
  const url = new URL(r.url);
  if (url.origin === location.origin) {
    if (url.searchParams.has('reiniciar')) return;                   // salida de emergencia: va directo a internet (ver pwa.js)
    // la app: primero lo guardado (abre al instante y sin señal). La versión nueva se instala sola al abrir
    // (skipWaiting) y la página se recarga una vez con ella (pwa.js).
    e.respondWith(caches.match(r, { ignoreSearch: true }).then(m => m || fetch(r).catch(() => r.mode === 'navigate' ? caches.match('./') : undefined)));
    return;
  }
  if (EXTERNOS.test(r.url)) {
    // tipografía y gráficas: lo guardado y se refresca en segundo plano
    e.respondWith(caches.open(CACHE_EXT).then(c => c.match(r).then(m => {
      const red = fetch(r).then(resp => { if (resp && (resp.ok || resp.type === 'opaque')) c.put(r, resp.clone()); return resp; }).catch(() => m);
      return m || red;
    })));
  }
});
