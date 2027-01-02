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
        "slug": "histoires",
        "nom": "Histoires",
        "nom_court": "Histoires",
        "description": "Histoires interactives façon messagerie, à choix et embranchements, hors connexion.",
        "fichiers": ["index.html", "app.js", "logique-histoire.js", "styles.css", "icon-192.png", "icon-512.png", "logo.png", "histoires/demo.mi.md", "histoires/histoire2.mi.md", "histoires/histoire3.mi.md", "histoires/histoire4.mi.md"],
    },
    {
        "slug": "sudoku",
        "nom": "Sudoku",
        "nom_court": "Sudoku",
        "description": "Sudoku gratuit : grilles à solution unique, quatre difficultés, notes et indices, hors connexion.",
        "fichiers": ["index.html", "app.js", "logique-sudoku.js", "styles.css", "icon-192.png", "icon-512.png", "logo.png"],
    },
    {
        "slug": "alchimiste",
        "nom": "Alchimiste",
        "nom_court": "Alchimiste",
        "description": "Jeu d'alchimie : combiner les éléments pour en découvrir de nouveaux, packs importables, hors connexion.",
        "fichiers": ["index.html", "collecte.html", "pack.json", "app.js", "logique-alchimiste.js", "styles.css", "icon-192.png", "icon-512.png", "logo.png"],
    },
    {
        "slug": "serpent",
        "nom": "Serpent",
        "nom_court": "Serpent",
        "description": "Serpent multijoueur en ligne à 2, 3 ou 4, pair-à-pair par code de salon, solo hors connexion.",
        "fichiers": ["index.html", "app.js", "logique-serpent.js", "peerjs.min.js", "styles.css", "icon-192.png", "icon-512.png", "logo.png"],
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
        "description": "Compagnon de jeux : sablier de tour avec rotation des joueurs et horloge d'échecs, son et vibration.",
        "fichiers": ["index.html", "app.js", "logique-echecs.js", "styles.css", "icon-192.png", "icon-512.png", "logo.png"],
    },
]

PARTAGES = ["../../shared/base.css", "../../shared/base.js"]


def manifeste(nom, nom_court, description, icone_prefixe, portee="./", identifiant="./"):
    # Portail : portée réduite à ./index.html, sinon son installation couvre
    # tout le domaine, applis comprises, et Chrome les croit déjà installées
    # (signalé par Miai le 2026-12-31, même leçon que Pwavron).
    return {
        "name": nom,
        "short_name": nom_court,
        "description": description,
        "lang": "fr",
        "start_url": "./index.html",
        "scope": portee,
        "id": identifiant,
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
// Stratégie : réseau d'abord, cache en secours. Tous les fichiers ont des
// noms stables (app.js, styles.css, logo…) : en cache d'abord, une mise à
// jour ne se voyait qu'au chargement suivant. Le réseau est forcé en
// revalidation (no-cache) pour ne pas être servi par le cache HTTP, avec un
// délai maximal pour ne pas attendre indéfiniment hors connexion.
const CACHE = "{nom_cache}-{VERSION}";
const PRECACHE = [
  {liste}
];
const DELAI_RESEAU_MS = 3500;

self.addEventListener("install", (event) => {{
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => Promise.all([...new Set(PRECACHE)].map((url) =>
        cache.add(new Request(new URL(url, self.location.href), {{ cache: "no-cache" }}))
      )))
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

async function reseauDabord(requete) {{
  const controleur = new AbortController();
  const minuteur = setTimeout(() => controleur.abort(), DELAI_RESEAU_MS);
  try {{
    const reponse = await fetch(requete, {{ cache: "no-cache", signal: controleur.signal }});
    if (reponse.ok) {{
      const copie = reponse.clone();
      const cache = await caches.open(CACHE);
      await cache.put(requete.mode === "navigate" ? "./index.html" : requete, copie);
    }}
    return reponse;
  }} catch (erreur) {{
    const enCache = await caches.match(requete, {{ ignoreSearch: true }});
    if (enCache) return enCache;
    if (requete.mode === "navigate") {{
      const accueil = await caches.match("./index.html");
      if (accueil) return accueil;
    }}
    throw erreur;
  }} finally {{
    clearTimeout(minuteur);
  }}
}}

self.addEventListener("fetch", (event) => {{
  const requete = event.request;
  if (requete.method !== "GET" || new URL(requete.url).origin !== self.location.origin) return;
  event.respondWith(reseauDabord(requete));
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
              "./assets/", portee="./index.html", identifiant="./index.html"),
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
