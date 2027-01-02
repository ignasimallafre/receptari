/* Receptari de casa · service worker (generat per codi-font/build.py, no l'editis a mà)
   - Desa totes les pàgines en instal·lar-se, per poder cuinar sense connexió.
   - Pàgines i fitxers del receptari: consulta la xarxa i usa la còpia desada sense connexió.
   - Fonts i jsPDF: es desen el primer cop que es baixen. */
const VERSIO = "receptari-85b955454d";
const FITXERS = ["./", "index.html", "receptari.css", "receptari.js", "manifest.webmanifest", "icones/icona.svg", "icones/icona-180.png", "icones/icona-192.png", "icones/icona-512.png", "arrossos-secs.html", "manitoba.html", "obrador-de-pa.html", "coca-brioix.html", "coca-iogurt-magdalenes.html", "ensaimades.html", "vermut-blanc.html", "embotits-curats.html", "relleno-sant-marti.html", "coca-croissant.html", "torrons.html", "sopar-cap-dany.html"];

self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSIO);
    await c.addAll(FITXERS.map(f => new Request(f, { cache: "reload" })));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith("receptari-") && k !== VERSIO) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const propi = url.origin === location.origin;
  const extern = /(^|\.)(fonts\.googleapis\.com|fonts\.gstatic\.com|cdnjs\.cloudflare\.com)$/.test(url.hostname);
  if (!propi && !extern) return;
  e.respondWith((async () => {
    const c = await caches.open(VERSIO);
    const clau = propi ? url.pathname.replace(/\/$/, "/index.html") : req.url;
    const desat = await c.match(clau, { ignoreSearch: propi });
    if (!propi && desat) return desat;
    try {
      const resposta = await (propi ? fetch(req, { cache: "no-cache" }) : fetch(req));
      if (resposta.ok || resposta.type === "opaque") {
        e.waitUntil(c.put(clau, resposta.clone()).catch(() => {}));
      }
      return resposta.status >= 500 && desat ? desat : resposta;
    } catch (err) {
      return desat || (propi && req.mode === "navigate" && await c.match("index.html")) || Response.error();
    }
  })());
});
