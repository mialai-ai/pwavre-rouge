# Crédits

## Mots Infiltrés

Le jeu **Mots Infiltrés** et ses listes de mots sont repris du projet
d'origine de Miai : https://github.com/Miala-python/motsinfiltres
(version 1.4.7, commit `fedd635`). Le dépôt d'origine ne portait pas de
licence ; la reprise se fait avec l'accord de son auteur, qui est aussi
l'auteur de Pwavre Rouge.

Repris tels quels : les quatorze listes de mots (divers, nature, cuisine,
maison, loisirs, voyage, corps, métiers, vêtements, technologie, sentiments,
prépa maths, english, alphabet grec), renommées en clair dans
`apps/mots-infiltres/data/`.

Réécrit pour Pwavre Rouge : l'interface et le code du jeu (socle commun,
hors-ligne, thème clair/sombre), sans le suivi statistique GoatCounter de la
version d'origine. Deux corrections de règles au passage, signalées dans les
règles affichées du jeu : la victoire des infiltrés quand ils sont aussi
nombreux que les civils (condition présente mais désactivée dans l'original)
et le refus des configurations sans aucun civil.

## Double Agent

Le jeu **Double Agent** (Agent Deck) est repris du dossier `ag3` du même
dépôt d'origine, où il vivait en bêta 0.1.13 à côté de Mots Infiltrés, avec
ses maquettes « retro spy » (`cssbase*.html`, guide `cssbase2.md`). Repris :
le principe Service contre VIRUS, les actions publiques et les dossiers
secrets, les règles de vote et de victoire, l'empreinte à maintenir pour
décrypter un secret et l'identité visuelle papier/contours noirs/cartes
inclinées.

Réécrit et terminé pour Pwavre Rouge : le code d'origine était un prototype
(agents fictifs pré-remplis, réglages décoratifs, configuration des actions en
codes cryptiques). Corrections au passage : minimum de 2 agents du VIRUS
effectivement imposé, cibles de Rancune/Adoration/Info anonyme jamais soi-même,
Anciennes photographies fidèles aux agences de début de partie, boucles de
tirage de paires remplacées par un tirage parmi les paires vraies, résultats
détaillés avec agences et dossiers révélés, aucun suivi statistique.

## Logo

Le logo est un moulin à poivre rouge entouré de grains de poivre (du poivre,
pas un poivron), généré par IA et choisi par Miai le 2026-12-31 parmi quatre
propositions. Les icônes des applications y ajoutent un badge crème :
point d'interrogation, œil, livre, plus, dé ou horloge. Génération des icônes :
`tools/generer-logos.py`.

## Histoires — moteur StoryMi

Le moteur d'histoires interactives est repris de **StoryMi** de **MialaProg**
(dépôt `MialaProg/StoryMi`), dont le README autorise la réutilisation des
fichiers hors dossier `data` avec mention dans les crédits. Les histoires du
dossier `data` d'origine, propriété exclusive de MialaProg, n'ont pas été
copiées ; la démo « Le phare de brume » est originale.

Améliorations au passage : commentaires et lignes vides ignorés, personnage
inconnu toléré, étiquette manquante et boucles signalées au lieu de bloquer,
variables et conditions (`:definir`, `:ajouter`, `:si`, `{variable}`),
en-tête déclaratif (`::titre`, `::perso`, `::utilisateur`, `::chapitre`)
pour des histoires en un seul fichier importable, markdown échappé (l'original
injectait le HTML brut), avatars en initiales locales au lieu de photos
externes, rythme de messagerie avec toucher pour accélérer, sauvegarde de
lecture locale.


## Serpent

- [PeerJS](https://peerjs.com) 1.5.5, licence MIT, hébergé localement
  (`apps/serpent/peerjs.min.js`, empreinte SHA-256
  `7604d8c31bec4f134b0d15c2d80b1d095ea18af005354f439f14291fcd7b4168`).
  La connexion entre joueurs est en pair-à-pair ; seul le serveur de
  signalisation public de PeerJS sert à se trouver, avec l'accord de Miai
  le 2027-01-02.
