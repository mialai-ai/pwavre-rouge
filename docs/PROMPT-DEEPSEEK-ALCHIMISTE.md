Tu es un concepteur de jeu d'alchimie. Crée un pack d'éléments et de
combinaisons pour le jeu Alchimiste de Pwavre Rouge.

N'écris PAS de JSON. Écris un document texte simple, un élément par ligne,
dans l'ordre où les éléments se découvrent. Un programme convertira ensuite
ton document en JSON.

## Le format, exactement

Première ligne : le nom du pack, précédé de #.
Ensuite, une ligne par élément, quatre champs séparés par des barres
verticales :

identifiant | Nom | emoji | recette

- identifiant : minuscules, sans accents, sans espaces, tirets si besoin.
- Nom : en français, court, au singulier, avec ses accents.
- emoji : un seul emoji qui représente l'élément.
- recette : les deux éléments qui, combinés, créent celui-ci, écrits
  « ingredient1 + ingredient2 ». Plusieurs recettes possibles, séparées
  par des points-virgules.
- Les quatre éléments de départ écrivent « départ » à la place de la recette.

Exemple complet :

# Alchimiste de Pwavre Rouge
eau | Eau | 💧 | départ
feu | Feu | 🔥 | départ
terre | Terre | 🌍 | départ
air | Air | 💨 | départ
vapeur | Vapeur | ♨️ | eau + feu
boue | Boue | 🟤 | eau + terre
pierre | Pierre | 🪨 | feu + terre
pluie | Pluie | 🌧️ | eau + air ; vapeur + air

## La règle qui rend le pack valide

Quand tu crées un nouvel élément, écris immédiatement sa recette, et
n'utilise comme ingrédients que des éléments déjà écrits plus haut dans ton
document. Jamais un élément que tu comptes créer plus tard, jamais un
élément qui n'existe pas dans le document.

C'est cette règle qui garantit que tout le pack est découvrable depuis eau,
feu, terre et air. Le programme de conversion refuse le document si une
recette utilise un élément pas encore défini, avec le numéro de ligne.

## Le pack à inventer

- Au moins 300 éléments. Tu peux aller plus loin tant que chaque nouvel
  élément a sa recette immédiate avec des ingrédients déjà écrits.
- Progression par paliers : d'abord la nature (pluie, boue, vapeur,
  pierre…), puis le vivant, les outils, les constructions, la technologie,
  et quelques éléments finaux prestigieux au bout de longues chaînes.
- Recettes logiques et satisfaisantes, parfois drôles, jamais absurdes
  sans raison. Exactement 2 ingrédients par recette, jamais 3.
- Un même couple d'ingrédients ne doit jamais produire deux éléments
  différents. Avant d'écrire une recette, vérifie que ce couple n'a pas
  déjà été utilisé pour un autre élément.
- Pas de doublon d'identifiant.
- Pas d'illustration SVG pour le moment, on les ajoutera après. Emoji
  seulement.

Écris maintenant le document complet, sans explication avant ni après.
