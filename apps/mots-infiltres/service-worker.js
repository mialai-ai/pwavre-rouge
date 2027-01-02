// Généré par tools/generer-pwa.py — ne pas modifier à la main.
// Stratégie : réseau d'abord, cache en secours. Tous les fichiers ont des
// noms stables (app.js, styles.css, logo…) : en cache d'abord, une mise à
// jour ne se voyait qu'au chargement suivant. Le réseau est forcé en
// revalidation (no-cache) pour ne pas être servi par le cache HTTP, avec un
// délai maximal pour ne pas attendre indéfiniment hors connexion.
const CACHE = "pwavre-rouge-mots-infiltres-0.14.2";
const PRECACHE = [
  "./index.html",
  "./manifest.webmanifest",
  "./app.js",
  "./styles.css",
  "./icon-192.png",
  "./icon-512.png",
  "./logo.png",
  "./data/alphabet-grec.csv",
  "./data/corps.csv",
  "./data/cuisine.csv",
  "./data/divers.csv",
  "./data/english.csv",
  "./data/loisirs.csv",
  "./data/maison.csv",
  "./data/metiers.csv",
  "./data/nature.csv",
  "./data/prepa-maths.csv",
  "./data/sentiments.csv",
  "./data/technologie.csv",
  "./data/vetements.csv",
  "./data/voyage.csv",
  "../../shared/base.css",
  "../../shared/base.js"
];
const DELAI_RESEAU_MS = 3500;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => Promise.all([...new Set(PRECACHE)].map((url) =>
        cache.add(new Request(new URL(url, self.location.href), { cache: "no-cache" }))
      )))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((noms) => Promise.all(
        noms.filter((n) => n.startsWith("pwavre-rouge-mots-infiltres-") && n !== CACHE)
            .map((n) => caches.delete(n))
      ))
      .then(() => self.clients.claim())
  );
});

async function reseauDabord(requete) {
  const controleur = new AbortController();
  const minuteur = setTimeout(() => controleur.abort(), DELAI_RESEAU_MS);
  try {
    const reponse = await fetch(requete, { cache: "no-cache", signal: controleur.signal });
    if (reponse.ok) {
      const copie = reponse.clone();
      const cache = await caches.open(CACHE);
      await cache.put(requete.mode === "navigate" ? "./index.html" : requete, copie);
    }
    return reponse;
  } catch (erreur) {
    const enCache = await caches.match(requete, { ignoreSearch: true });
    if (enCache) return enCache;
    if (requete.mode === "navigate") {
      const accueil = await caches.match("./index.html");
      if (accueil) return accueil;
    }
    throw erreur;
  } finally {
    clearTimeout(minuteur);
  }
}

self.addEventListener("fetch", (event) => {
  const requete = event.request;
  if (requete.method !== "GET" || new URL(requete.url).origin !== self.location.origin) return;
  event.respondWith(reseauDabord(requete));
});
