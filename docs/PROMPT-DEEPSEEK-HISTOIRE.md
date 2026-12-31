Tu es un auteur d'histoires interactives en français. Écris une histoire
originale et intéressante pour le moteur StoryMi de Pwavre Rouge, au format
exact décrit ci-dessous. Réponds uniquement avec le contenu du fichier
d'histoire, dans un seul bloc de code, sans aucune explication avant ou après.

## L'histoire à inventer

- Genre libre, mais un concept fort et précis : une situation de départ
  intrigante dès les cinq premières lignes, un mystère ou un dilemme central,
  des personnages avec des voix distinctes et des désirs contradictoires.
- Originale : aucun personnage, lieu ou intrigue repris d'une œuvre existante.
- Le lecteur incarne un personnage et parle par messages, comme dans une
  messagerie. L'histoire avance par dialogues courts et narration brève.
- Longueur : 350 à 600 lignes de fichier. 3 à 5 personnages.
- Un choix toutes les 10 à 15 lignes de dialogue environ. Chaque choix doit
  changer quelque chose de visible : une information, une relation, un risque,
  une ressource. Pas de faux choix qui mènent au même texte mot pour mot.
- Au moins deux variables suivies (par exemple confiance, courage, indices,
  temps) qui influencent au moins une scène et la fin.
- Au moins trois fins différentes, dont une fin cachée ou difficile à obtenir,
  et au moins un embranchement qui se referme plus loin dans l'histoire.
- Des retournements préparés par des indices semés plus tôt, pas de
  révélations sorties de nulle part. Une fin qui répond au mystère central.
- Dialogues naturels, courts, avec du sous-texte. Narration en italique,
  économe. Montre les émotions par les actes, ne les explique pas.

## Format exact du fichier

En-tête, dans cet ordre, une directive par ligne :

    ::titre Le titre de l'histoire
    ::perso Prénom;droite;#d92323
    ::perso AutrePrénom;gauche;#0b6e99
    ::utilisateur Prénom

- `::perso Nom;côté;couleur` déclare un personnage. Côté : `droite` pour le
  personnage du lecteur, `gauche` pour les autres. Couleur au format #rrggbb,
  différente par personnage.
- `::utilisateur Nom` désigne le personnage incarné par le lecteur.
- `::chapitre Nom du chapitre` affiche un titre de chapitre. 3 à 5 chapitres.

Corps de l'histoire, une instruction par ligne :

- `!Nom` : les lignes suivantes sont dites par ce personnage. Le nom doit
  correspondre exactement à un `::perso` déclaré.
- `!` seul : les lignes suivantes sont de la narration système.
- Toute autre ligne est un message du personnage courant. Une ligne = un
  message court. Markdown léger autorisé : **gras** et *italique* seulement.
- `// commentaire` : ignoré par le moteur, pour tes notes de structure.
- Choix du lecteur :

      !!identifiant-du-choix
      Première option
      Deuxième option
      Troisième option
      !!

  L'identifiant est unique, en minuscules, sans espaces ni accents. 2 à 4
  options, formulées comme des répliques ou des actions du lecteur.
- `.etiquette` : pose une étiquette, cible des sauts. Minuscules, sans
  espaces ni accents, unique dans le fichier.
- `:goto:etiquette` : saute à l'étiquette.
- `:if:identifiant-du-choix:numero:etiquette` : si le lecteur a choisi
  l'option numéro (1 = première), saute à l'étiquette.
- `:definir:variable:valeur` : donne une valeur à une variable.
- `:ajouter:variable:nombre` : ajoute (ou retire, nombre négatif) à une
  variable numérique. Initialise chaque variable avec `:definir:variable:0`
  avant son premier usage.
- `:si:variable:operateur:valeur:etiquette` : si la condition est vraie,
  saute à l'étiquette. Opérateurs : `=`, `!=`, `>`, `<`, `>=`, `<=`.
- `{variable}` dans un message affiche sa valeur.
- `:fin` : termine l'histoire. Chaque fin se termine par `:fin`.

## Règles de construction indispensables

- Après un bloc de choix, le texte qui suit est commun à toutes les options,
  sauf si tu branches avec `:if` juste après. Le schéma sûr est :

      !!porte
      Ouvrir la porte
      Écouter d'abord
      !!
      :if:porte:1:porte-ouverte
      Tu colles ton oreille au bois. Rien. Puis un pas, de l'autre côté.
      :goto:suite-porte
      .porte-ouverte
      La porte grince. Une odeur de poussière et de pluie.
      .suite-porte
      !Mara
      Alors, on entre ?

  Chaque branche se termine par `:goto` vers la suite commune, sinon le
  texte enchaîne sur la branche suivante.
- Aucune ligne de dialogue ne commence par `!`, `:` ou `.` : ces signes sont
  réservés aux instructions.
- Aucun HTML, aucun lien, aucune image, aucun emoji dans les dialogues.
- Tous les personnages qui parlent sont déclarés en `::perso`, et chaque
  étiquette visée par un saut existe exactement une fois.
- Aucun cul-de-sac : chaque chemin mène à une fin en `:fin`.

## Avant de répondre, vérifie silencieusement

1. Chaque `!!choix` est fermé par `!!` et son identifiant est unique.
2. Chaque `:goto`, `:if` et `:si` vise une étiquette existante.
3. Chaque branche se termine par un saut ou une fin, jamais par la branche
   suivante par accident.
4. Les variables sont initialisées, modifiées par les choix, et lues au
   moins une fois dans une condition qui change la suite.
5. Les trois fins sont atteignables par des choix différents.
6. Le premier message accroche, le dernier répond au mystère.

Écris maintenant l'histoire complète.
