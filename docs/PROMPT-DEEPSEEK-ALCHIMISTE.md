Tu es un concepteur de jeu d'alchimie. Crée un pack complet d'éléments et de
combinaisons pour le jeu Alchimiste de Pwavre Rouge, au format JSON exact
ci-dessous. Réponds uniquement avec le JSON, dans un seul bloc de code, sans
aucune explication avant ou après.

## Le pack à inventer

- Point de départ imposé : eau, feu, terre, air. Ce sont les seuls éléments
  de départ.
- Au moins 120 éléments découvrables, tous atteignables par combinaisons
  depuis les quatre de départ. Aucun élément orphelin, aucune combinaison
  vers un élément inexistant.
- Progression par paliers : d'abord la nature (pluie, boue, vapeur, pierre…),
  puis le vivant, les outils, les constructions, la technologie, et quelques
  éléments finaux prestigieux qui demandent de longues chaînes.
- Combinaisons logiques et satisfaisantes, parfois drôles, jamais absurdes
  sans raison. Une combinaison = un résultat. Le même couple dans l'autre
  ordre est la même combinaison : ne le répète pas.
- Noms en français, courts, au singulier. Identifiants en minuscules sans
  accents ni espaces, avec des tirets si besoin.
- Chaque élément a une illustration SVG simple et reconnaissable en petit :
  formes pleines, 2 à 4 couleurs, viewBox="0 0 64 64", aucun texte, aucun
  script, aucun lien externe, aucune image externe. Plus un emoji de secours.

## Format exact

{
  "nom": "Nom du pack",
  "depart": ["eau", "feu", "terre", "air"],
  "elements": [
    {"id": "eau", "nom": "Eau", "emoji": "💧", "svg": "<svg viewBox=\"0 0 64 64\">...</svg>"},
    {"id": "feu", "nom": "Feu", "emoji": "🔥", "svg": "<svg viewBox=\"0 0 64 64\">...</svg>"},
    {"id": "terre", "nom": "Terre", "emoji": "🌍", "svg": "<svg viewBox=\"0 0 64 64\">...</svg>"},
    {"id": "air", "nom": "Air", "emoji": "💨", "svg": "<svg viewBox=\"0 0 64 64\">...</svg>"}
  ],
  "combinaisons": {
    "eau+feu": "vapeur"
  }
}

## Avant de répondre, vérifie silencieusement

1. Chaque combinaison vise deux éléments existants et un résultat existant.
2. Chaque élément hors départ est le résultat d'au moins une combinaison.
3. En partant des quatre de départ et en appliquant les combinaisons, tout
   le pack est atteignable, sans boucle obligatoire.
4. Aucun doublon d'identifiant, aucun couple répété dans l'autre ordre.
5. Les SVG sont valides, autonomes, lisibles en 40 pixels.

Écris maintenant le pack complet.
