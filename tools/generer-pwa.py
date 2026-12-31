#!/usr/bin/env python3
"""Génère manifestes et service workers du portail et de chaque application.

Le précache de chaque application est dédupliqué : un doublon dans
cache.addAll() fait échouer toute l'installation du service worker
(leçon du bug hors-ligne Documents de Pwavron, 2026-12-31).
Relancer après tout ajout de fichier à précacher ou changement de version :
    python3 tools/generer-pwa.py
"""
import json
import os

RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VERSION = json.load(open(os.path.join(RACINE, "package.json")))["version"]

APPLIS = [
    {
        "slug": "mots-infiltres",
        "nom": "Mots Infiltrés",
        "nom_court": "Infiltrés",
        "description": "Jeu social de déduction : civils, infiltrés et M.∅, sur un seul téléphone que l'on se passe.",
        "fichiers": ["index.html", "app.js", "styles.css", "icon-192.png", "icon-512.png", "logo.png"]
        + [f"data/{f}" for f in sorted(os.listdir(os.path.join(RACINE, "apps/mots-infiltres/data")))],
    },
    {
        "slug": "double-agent",
        "nom": "Double Agent",
        "nom_court": "Double Agent",
        "description": "Jeu d'espionnage et de déduction : Service contre VIRUS, actions publiques et dossiers secrets.",
        "fichiers": ["index.html", "app.js", "logique.js", "styles.css", "icon-192.png", "icon-512.png", "logo.png"],
    },
    {
        "slug": "compteur-points",
        "nom": "Compteur de points",
        "nom_court": "Points",
        "description": "Compagnon de jeux : scores, manches et classement pour n'importe quelle partie.",
        "fichiers": ["index.html", "app.js", "styles.css", "icon-192.png", "icon-512.png", "logo.png"],
    },
    {
        "slug": "des-tirage",
        "nom": "Dés et tirage",
        "nom_court": "Dés",
        "description": "Compagnon de jeux : dés de toutes les faces, pièce et tirage au sort de noms.",
        "fichiers": ["index.html", "app.js", "styles.css", "icon-192.png", "icon-512.png", "logo.png"],
    },
    {
        "slug": "minuteur-tour",
        "nom": "Minuteur de tour",
        "nom_court": "Minuteur",
        "description": "Compagnon de jeux : sablier de tour avec rotation des joueurs, son et vibration.",
        "fichiers": ["index.html", "app.js", "styles.css", "icon-192.png", "icon-512.png", "logo.png"],
    },
]

PARTAGES = ["../../shared/base.css", "../../shared/base.js"]


def manifeste(nom, nom_court, description, icone_prefixe):
    return {
        "name": nom,
        "short_name": nom_court,
        "description": description,
        "lang": "fr",
        "start_url": "./index.html",
        "scope": "./",
        "display": "standalone",
        "background_color": "#170d0f",
        "theme_color": "#d92323",
        "icons": [
            {"src": f"{icone_prefixe}icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any"},
            {"src": f"{icone_prefixe}icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any"},
            {"src": f"{icone_prefixe}icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"},
        ],
    }


def service_worker(nom_cache, precache):
    precache = list(dict.fromkeys(precache))  # déduplication, ordre conservé
    liste = ",\n  ".join(json.dumps(f) for f in precache)
    return f"""// Généré par tools/generer-pwa.py — ne pas modifier à la main.
const CACHE = "{nom_cache}-{VERSION}";
const PRECACHE = [
  {liste}
];

self.addEventListener("install", (event) => {{
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll([...new Set(PRECACHE)]))
      .then(() => self.skipWaiting())
  );
}});

self.addEventListener("activate", (event) => {{
  event.waitUntil(
    caches.keys()
      .then((noms) => Promise.all(
        noms.filter((n) => n.startsWith("{nom_cache}-") && n !== CACHE)
            .map((n) => caches.delete(n))
      ))
      .then(() => self.clients.claim())
  );
}});

self.addEventListener("fetch", (event) => {{
  const requete = event.request;
  if (requete.method !== "GET" || new URL(requete.url).origin !== self.location.origin) return;
  if (requete.mode === "navigate") {{
    // Réseau d'abord pour la page, cache en secours hors connexion.
    event.respondWith(
      fetch(requete)
        .then((reponse) => {{
          const copie = reponse.clone();
          caches.open(CACHE).then((cache) => cache.put("./index.html", copie));
          return reponse;
        }})
        .catch(() => caches.match("./index.html"))
    );
    return;
  }}
  event.respondWith(
    caches.match(requete).then((enCache) => {{
      const reseau = fetch(requete).then((reponse) => {{
        if (reponse.ok) {{
          const copie = reponse.clone();
          caches.open(CACHE).then((cache) => cache.put(requete, copie));
        }}
        return reponse;
      }}).catch(() => enCache);
      return enCache || reseau;
    }})
  );
}});
"""


def ecrire(chemin, contenu):
    with open(os.path.join(RACINE, chemin), "w", encoding="utf-8") as f:
        f.write(contenu)
    print("écrit", chemin)


# Portail
ecrire("manifest.webmanifest", json.dumps(
    manifeste("Pwavre Rouge — Jeux et compagnons de jeux", "Pwavre Rouge",
              "Bibliothèque de jeux et de compagnons de jeux, hors connexion, sans serveur ni publicité.",
              "./assets/"),
    ensure_ascii=False, indent=2) + "\n")
ecrire("service-worker.js", service_worker("pwavre-rouge-portail", [
    "./index.html", "./app.js", "./styles.css", "./manifest.webmanifest",
    "./shared/base.css", "./shared/base.js",
    "./assets/icon-192.png", "./assets/icon-512.png", "./assets/logo-pwavre-rouge.png",
    "./apps/catalogue.json",
] + [f"./apps/{a['slug']}/logo.png" for a in APPLIS]))

# Applications
for appli in APPLIS:
    dossier = f"apps/{appli['slug']}"
    ecrire(f"{dossier}/manifest.webmanifest", json.dumps(
        manifeste(appli["nom"], appli["nom_court"], appli["description"], "./"),
        ensure_ascii=False, indent=2) + "\n")
    precache = ["./index.html", "./manifest.webmanifest"] + \
        [f"./{f}" for f in appli["fichiers"] if f != "index.html"] + PARTAGES
    ecrire(f"{dossier}/service-worker.js",
           service_worker(f"pwavre-rouge-{appli['slug']}", precache))
