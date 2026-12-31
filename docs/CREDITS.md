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

Le poivron rouge est dérivé du logo Pwavron (poivron orange en orbite),
recoloré en rouge pour Pwavre Rouge. Les icônes des applications y ajoutent
un badge : point d'interrogation, plus, dés ou horloge.
