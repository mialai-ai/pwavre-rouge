// Généré par tools/generer-pwa.py — ne pas modifier à la main.
const CACHE = "pwavre-rouge-double-agent-0.2.4";
const PRECACHE = [
  "./index.html",
  "./manifest.webmanifest",
  "./app.js",
  "./logique.js",
  "./styles.css",
  "./icon-192.png",
  "./icon-512.png",
  "./logo.png",
  "../../shared/base.css",
  "../../shared/base.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll([...new Set(PRECACHE)]))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((noms) => Promise.all(
        noms.filter((n) => n.startsWith("pwavre-rouge-double-agent-") && n !== CACHE)
            .map((n) => caches.delete(n))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const requete = event.request;
  if (requete.method !== "GET" || new URL(requete.url).origin !== self.location.origin) return;
  if (requete.mode === "navigate") {
    // Réseau d'abord pour la page, cache en secours hors connexion.
    event.respondWith(
      fetch(requete)
        .then((reponse) => {
          const copie = reponse.clone();
          caches.open(CACHE).then((cache) => cache.put("./index.html", copie));
          return reponse;
        })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }
  event.respondWith(
    caches.match(requete).then((enCache) => {
      const reseau = fetch(requete).then((reponse) => {
        if (reponse.ok) {
          const copie = reponse.clone();
          caches.open(CACHE).then((cache) => cache.put(requete, copie));
        }
        return reponse;
      }).catch(() => enCache);
      return enCache || reseau;
    })
  );
});
