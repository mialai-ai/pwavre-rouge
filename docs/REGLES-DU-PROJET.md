# Règles du projet Pwavre Rouge

Ce fichier regroupe les règles du projet. Elles ne sont pas répétées dans le
README ni dans la documentation utilisateur.

## Produit

- Bibliothèque de jeux et de compagnons de jeux (scores, dés, minuteurs,
  tirages…) en PWA installables et utilisables hors connexion.
- Projet frère de Pwavron : mêmes principes, périmètre jeux. Un outil
  généraliste va dans Pwavron, un jeu ou un compagnon de jeu vient ici.
- En principe sans serveur, sans compte et sans synchronisation imposée.
  Les jeux sont pensés d'abord pour un seul appareil que l'on se passe.
- PC et téléphone, compatibilité maximale ; Chrome seulement si une fonction
  centrale l'exige, avec mention claire dans le catalogue.
- Une PWA indépendante par application, un portail catalogue, un socle commun
  partagé (`shared/`), jamais dupliqué.
- Données locales, import et export manuels.
- Personnalisation poussée ; chaque fonction optionnelle peut être désactivée.
- Ne jamais promettre une équivalence native quand le navigateur impose des limites.

## Code et licences

- Licence par défaut du code Pwavre Rouge : AGPL-3.0-or-later.
- Aucun code de projet tiers n'est réutilisé sans audit préalable du code, des
  dépendances, des assets et des licences. Chaque module tiers conserve sa
  licence d'origine, avec crédits et notices affichés.
- Écartés : propriétaire, source-available, nonfree et GPL-2.0-only en
  combinaison incompatible.
- Versions des bibliothèques épinglées et hébergées localement ; aucun CDN.
- Modules complémentaires : moins de 10 Mo, téléchargés et précachés par
  défaut ; 10 Mo et plus, optionnels sur demande avec poids et licence
  affichés avant téléchargement (même règle que Pwavron).

## Données et sécurité

- Aucune donnée ne quitte l'appareil sans action explicite de l'utilisateur.
  Aucun suivi d'utilisation, aucune statistique.
- Aucun secret dans le dépôt.
- Le précache hors-ligne de chaque application est dédupliqué : un doublon
  dans `cache.addAll()` fait échouer toute l'installation du service worker.

## Interface

- Simple, jolie, personnalisable, arrondie. Rouge poivron comme couleur du
  projet, interface et logo assortis.
- Icônes vectorielles plutôt qu'emojis dans l'interface.
- Français pour les nouvelles chaînes.
- Numéro de version affiché dans chaque application.
- Mention sobre : « Attention : Code généré par IA ».
- Sur téléphone, la tâche principale tient sans défilement horizontal et
  occupe l'essentiel de l'écran ; boutons icônes et menus plutôt que de
  longs boutons texte quand c'est clair.
