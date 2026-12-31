// Généré par tools/generer-pwa.py — ne pas modifier à la main.
const CACHE = "pwavre-rouge-portail-0.2.1";
const PRECACHE = [
  "./index.html",
  "./app.js",
  "./styles.css",
  "./manifest.webmanifest",
  "./shared/base.css",
  "./shared/base.js",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/logo-pwavre-rouge.png",
  "./apps/catalogue.json",
  "./apps/mots-infiltres/icon-192.png",
  "./apps/double-agent/icon-192.png",
  "./apps/compteur-points/icon-192.png",
  "./apps/des-tirage/icon-192.png",
  "./apps/minuteur-tour/icon-192.png"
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
        noms.filter((n) => n.startsWith("pwavre-rouge-portail-") && n !== CACHE)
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
