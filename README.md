# Pwavre Rouge — jeux de soirée et compagnons de jeux gratuits

Pwavre Rouge est une bibliothèque de **jeux de société numériques** et de
**compagnons de jeux** gratuits, en applications web progressives (PWA) open
source : sans serveur, sans compte, sans publicité, hors connexion, sur PC et
sur téléphone. Jeu d'imposteur, jeu d'espionnage, compteur de points, dés en ligne, horloge d'échecs et minuteur de tour.

**Jouer maintenant : https://mialai-ai.github.io/pwavre-rouge/**

- [Mots Infiltrés](https://mialai-ai.github.io/pwavre-rouge/apps/mots-infiltres/) — jeu de déduction et d'imposteur, un seul téléphone
- [Double Agent](https://mialai-ai.github.io/pwavre-rouge/apps/double-agent/) — espionnage et bluff, 5 à 9 joueurs
- [Sudoku](https://mialai-ai.github.io/pwavre-rouge/apps/sudoku/) — grilles à solution unique, quatre difficultés
- [Alchimiste](https://mialai-ai.github.io/pwavre-rouge/apps/alchimiste/) — combiner les éléments, packs importables
- [Serpent](https://mialai-ai.github.io/pwavre-rouge/apps/serpent/) — multijoueur en ligne à 2, 3 ou 4, pair-à-pair
- [Compteur de points](https://mialai-ai.github.io/pwavre-rouge/apps/compteur-points/) — scores et classement de vos parties
- [Dés et tirage](https://mialai-ai.github.io/pwavre-rouge/apps/des-tirage/) — dés d4 à d100, pile ou face, tirage au sort
- [Minuteur de tour](https://mialai-ai.github.io/pwavre-rouge/apps/minuteur-tour/) — horloge d'échecs et sablier de tour

> **Attention : Code généré par IA**

Site : https://mialai-ai.github.io/pwavre-rouge/

C'est le projet frère de **Pwavron**, la suite d'applications : même esprit
(sans publicité, sans compte, données locales), mais côté jeux. Le poivre est
rouge — un moulin à poivre comme logo —, et chaque jeu ou compagnon s'installe séparément depuis le catalogue.

## État actuel

Version `0.14.0` : portail catalogue cherchable (filtres Jeux / Compagnons) et
huit applications installables, chacune hors connexion :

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
- **Histoires** (jeu, hors catalogue depuis le 2027-01-02 à la demande de
  Miai) : code conservé dans `apps/histoires/`, page en `noindex`, plus
  référencée ni listée. Moteur StoryMi de MialaProg repris et amélioré.
- **Sudoku** (jeu) : grilles générées à solution unique vérifiée, quatre
  difficultés, notes, indices, minuteur, partie sauvegardée.
- **Alchimiste** (jeu) : combiner les éléments pour en découvrir de nouveaux,
  packs JSON importables avec SVG ; aucun contenu généré, prompt DeepSeek
  dans `docs/PROMPT-DEEPSEEK-ALCHIMISTE.md`.
- **Serpent** (jeu en ligne) : multijoueur 2 à 4 en pair-à-pair PeerJS par
  code de salon, hôte autoritaire, solo hors connexion.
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
