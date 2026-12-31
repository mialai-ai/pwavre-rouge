# Pwavre Rouge

Pwavre Rouge est une bibliothèque de **jeux** et de **compagnons de jeux** en
applications web progressives (PWA) open source, pensées pour fonctionner sans
serveur, hors connexion, sur PC et sur téléphone.

> **Attention : Code généré par IA**

Site : https://mialai-ai.github.io/pwavre-rouge/

C'est le projet frère de **Pwavron**, la suite d'applications : même esprit
(sans publicité, sans compte, données locales), mais côté jeux. Le poivre est
rouge — un moulin à poivre comme logo —, et chaque jeu ou compagnon s'installe séparément depuis le catalogue.

## État actuel

Version `0.5.0` : portail catalogue cherchable (filtres Jeux / Compagnons) et
six applications installables, chacune hors connexion :

- **Mots Infiltrés** (jeu) : reprise du jeu social d'origine de Miai
  (https://github.com/Miala-python/motsinfiltres). Civils au même mot secret,
  infiltrés au mot voisin, M.∅ sans mot qui doit deviner celui des civils.
  Quatorze listes de mots reprises et fusionnables, pseudos sauvegardés,
  passage du téléphone joueur par joueur, ordre de parole, éliminations,
  devinette de M.∅ et manches suivantes avec les mêmes joueurs.
- **Double Agent** (jeu) : repris du dossier `ag3` du même dépôt d'origine
  (Agent Deck). De 5 à 9 agents, Service contre VIRUS, actions publiques
  donnant des indices (Confession, Informateur secret, Anciennes
  photographies, Renseignements danois, Info anonyme) et dossiers secrets
  changeant la condition de victoire (Rancune, Adoration, Bouc émissaire,
  Agent dormant), débat puis vote secret d'emprisonnement. Secrets lus en
  maintenant l'empreinte, identité visuelle « retro spy pop » aux couleurs vives.
- **Histoires** (jeu) : histoires interactives façon messagerie, moteur
  StoryMi de MialaProg repris et amélioré (variables, conditions, import de
  fichiers `.mi.md`, sauvegarde de lecture). Histoires 2, 3 et 4 incluses, plus la démo « Le phare de brume ». Prompt de génération d'histoires pour DeepSeek dans
  `docs/PROMPT-DEEPSEEK-HISTOIRE.md`.
- **Compteur de points** (compagnon) : scores pour n'importe quel jeu,
  joueurs ajoutables, manches archivées, classement en direct et objectif
  de points optionnel.
- **Dés et tirage** (compagnon) : dés d4 à d100, de 1 à 10 dés, pièce pile
  ou face, tirage au sort de noms avec ou sans remise.
- **Minuteur de tour** (compagnon) : sablier de tour de 30 secondes à
  10 minutes (ou durée libre), anneau de progression, son et vibration à la
  fin, rotation des joueurs optionnelle ; mode horloge d'échecs face à face
  avec incrément Fischer.

## Principes

- Sans serveur, sans compte, sans publicité, données locales.
- Une PWA indépendante par jeu ou compagnon, un portail catalogue.
- Un socle commun partagé (thème clair/sombre, installation, hors-ligne).
- Compatibilité maximale, PC et téléphone.
- Aucun suivi d'utilisation : contrairement à la version d'origine de
  Mots Infiltrés, rien n'est envoyé sur le réseau.

Voir [docs/CREDITS.md](docs/CREDITS.md) pour l'origine des listes de mots.

## Développement

Aucune installation requise, aucun CDN.

```sh
npm test
npm run serve
python3 tools/generer-pwa.py   # après un ajout de fichier ou un changement de version
```
