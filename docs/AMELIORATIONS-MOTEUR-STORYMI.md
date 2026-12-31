# Améliorations du moteur StoryMi

Dossier détaillé des changements apportés au moteur lors de sa reprise dans
Pwavre Rouge (appli Histoires, version 0.4.0), limité au **moteur** : analyse
du format, interprétation, sécurité et robustesse. L'interface Pwavre Rouge
(catalogue, noir OLED, menu trois points, icônes) n'est pas traitée ici.

Références « original » : dépôt `MialaProg/StoryMi`, commit `6e5c9ad`,
fichiers `story.mi.js`, `interface.mi.js`, `tools.js`, `sw.js`.
Référence « reprise » : `apps/histoires/logique-histoire.js` de Pwavre Rouge,
moteur pur sans DOM, testé par `tests/histoires.test.mjs`.

Chaque point indique : le comportement d'origine, le problème, le nouveau
comportement, et comment l'intégrer au moteur original si souhaité.
Priorités : **P1** = corrige un blocage, un plantage ou une faille ;
**P2** = fiabilité et confort d'écriture ; **P3** = extensions du format.

---

## 1. Fin d'histoire explicite, plus d'attente infinie — P1

**Original** (`story.mi.js:246-251`) : la boucle principale est un
`while (true)`. En fin de fichier, elle attend indéfiniment que `Story.i`
redescende :

```js
while (true) {
    if (Story.i >= Story.db.length){
        await wait(() => Story.i < Story.db.length);
    }
    Story.i++;
```

Il n'existe ni événement de fin, ni moyen pour l'interface de savoir que
l'histoire est terminée, ni `:fin`. Une restauration de sauvegarde peut
relancer la boucle, mais rien ne le signale proprement.

**Reprise** : l'interpréteur est une machine à pas, `avancer(histoire, etat)`,
qui renvoie un événement à la fois : `message`, `choix`, `chapitre`, `fin` ou
`erreur`. La fin du fichier et la directive `:fin` produisent `{type:"fin"}`.

**Intégration à l'original** : ajouter un cas `fin` dans le `switch` des
directives `:` et sortir de la boucle quand `Story.i >= Story.db.length`,
en appelant un crochet `StoryMiInterface.onEnd()` si présent.

## 2. Étiquette manquante signalée, plus de saut silencieusement ignoré — P1

**Original** (`story.mi.js:281-286`) :

```js
case 'goto':
    Story.i = Story.tags[line[2]] || Story.i;
    break;
case 'if':
    if (Story.choices[line[2]] == line[3]) Story.i = Story.tags[line[4]] || Story.i;
    break;
```

Si l'étiquette n'existe pas (faute de frappe, casse, accent), le saut est
silencieusement abandonné et l'histoire continue à la ligne suivante : le
lecteur voit des branches qui n'auraient jamais dû s'afficher, et l'auteur ne
sait pas pourquoi. Piège supplémentaire : `|| Story.i` confond « étiquette
absente » et « étiquette à la ligne 0 ».

**Reprise** : tout saut vers une étiquette absente renvoie
`{type:"erreur", message:"Étiquette introuvable : X"}` et arrête proprement
l'histoire. L'interface affiche l'erreur au lieu de jouer une histoire fausse.

**Intégration à l'original** : remplacer `Story.tags[x] || Story.i` par un
test `x in Story.tags`, avec `console.error` et message visible en cas
d'absence.

## 3. Boucles de sauts détectées — P1

**Original** : un `:goto` vers une étiquette située avant lui, sans choix
entre les deux, boucle pour toujours. La boucle étant asynchrone avec des
`await` seulement sur les choix, un cycle sans choix gèle l'onglet.

**Reprise** : `avancer()` compte ses pas internes (directives, sauts,
étiquettes) et abandonne après 10 000 pas sans événement visible, avec une
erreur « Boucle de sauts détectée ». Un cycle qui repasse par un choix reste
évidemment autorisé, puisque chaque choix rend la main.

**Intégration à l'original** : compteur remis à zéro à chaque message ou
choix affiché, incrémenté à chaque tour de boucle ; au-delà d'un seuil,
arrêter et signaler.

## 4. Markdown échappé, plus d'injection HTML — P1

**Original** (`tools.js:135`, utilisé en `interface.mi.js:332, 358, 376,
392`) : `markdownToHtml()` remplace `**gras**`, `*italique*`, liens, etc.,
mais n'échappe rien avant. Le texte de l'histoire est injecté en `innerHTML` :
une histoire contenant `<img src=x onerror=...>` exécute du JavaScript dans
la page. Tant que l'auteur écrit ses propres histoires, c'est sans gravité ;
dès qu'on importe ou partage des fichiers d'histoires, c'est une faille.
Les liens `[texte](url)` acceptent aussi `javascript:`.

**Reprise** : `markdownSur()` échappe d'abord `& < > "`, puis reconnaît
seulement `**gras**`, `*italique*`, `` `code` `` et les titres en gras.
Aucun lien, aucune image, aucun HTML possible depuis une histoire.

**Intégration à l'original** : échapper le texte en première étape de
`markdownToHtml()`, avant les remplacements ; restreindre les liens à
`https://` si on les conserve.

## 5. Personnage inconnu toléré — P1

**Original** (`interface.mi.js:337-343`) : `createMsg()` fait
`const char = StoryMiInterface.chars[charID.toLowerCase()]` puis lit
`char.side` et `char.img` sans vérifier. Un `!Nom` non déclaré dans le fichier
de métadonnées (faute de frappe, casse différente, accent) lève une erreur,
avalée par le `try/catch` de la boucle : le message disparaît sans trace
visible, et les suivants du même personnage aussi.

**Reprise** : un personnage non déclaré est créé à la volée : nom capitalisé,
côté gauche (droite si c'est l'utilisateur), couleur déterministe tirée du
nom, avatar en initiale. L'histoire reste lisible malgré l'erreur d'écriture.

**Intégration à l'original** : dans `createMsg()`, replier sur
`defaultChar` quand `chars[charID]` est absent, avec le nom demandé.

## 6. Commentaires et lignes vides ignorés — P2

**Original** : seules les lignes `!!`, `!`, `::`, `.` et `:` sont des
instructions ; tout le reste est un message, y compris les lignes vides et
les commentaires. Or le README d'origine documente des commentaires `//`
dans son exemple : tels quels, ils s'affichent dans la conversation, et
chaque ligne vide produit une bulle vide ou un `<br>` parasite.

**Reprise** : lignes vides et lignes commençant par `//` ignorées partout,
y compris dans les blocs de choix. L'exemple du README joue alors tel quel.

**Intégration à l'original** : après le `trim()`, `if (!line ||
line.startsWith('//')) continue;`.

## 7. Moteur pur séparé de l'interface, testable — P2

**Original** : l'interprétation est soudée au DOM et au temps réel :
`initMain()` charge les fichiers, attend les bibliothèques par sondage
(`wait(() => libLoaded(...))`), puis boucle en appelant directement
`StoryMiInterface.addMsg/addChoices` et en attendant `itemChoiced` par
sondage toutes les 100 ms. Impossible de tester une histoire sans navigateur,
ni de simuler un parcours pour vérifier que toutes les fins sont atteignables.

**Reprise** : `logique-histoire.js` ne connaît ni DOM ni horloge.
`analyserHistoire(texte)` produit lignes, étiquettes, personnages, titre ;
`avancer()` et `choisir()` font progresser un état explicite
`{i, choix, variables, personnage, chapitre, fini}`. L'interface ne fait que
consommer les événements. Résultat : 4 tests automatiques (format d'origine,
variables, erreurs, markdown) et simulation de toutes les fins de la démo.

**Intégration à l'original** : plus gros chantier des points de ce dossier ;
à faire seulement si le moteur doit grandir. Le format, lui, n'a pas besoin
de changer pour cela.

## 8. Variables et conditions générales — P3

**Original** : le seul état est `Story.choices`, et la seule condition est
`:if:choix:valeur:etiquette`. Impossible de suivre une confiance, un inventaire
ou un compteur, ni de conditionner une scène à autre chose qu'un choix précis.

**Reprise**, en gardant `:if` compatible :

- `:definir:variable:valeur` — affectation (nombre ou texte) ;
- `:ajouter:variable:nombre` — addition, négatifs acceptés ;
- `:si:variable:operateur:valeur:etiquette` — opérateurs `= != > < >= <=`,
  comparaison numérique quand les deux côtés sont des nombres ;
- `{variable}` dans un message affiche sa valeur (choix compris).

Exemple :

```
:definir:confiance:0
!!aide
Aider Mara
Refuser
!!
:if:aide:1:oui
:ajouter:confiance:-1
:goto:suite
.oui
:ajouter:confiance:2
.suite
!
Confiance : {confiance}
:si:confiance:>=:2:bonne-fin
```

**Intégration à l'original** : trois cas de plus dans le `switch` des
directives `:`, un objet `Story.variables`, et une interpolation par
expression régulière avant `addMsg`. Une trentaine de lignes.

## 9. En-tête déclaratif, histoire en un seul fichier — P3

**Original** : une histoire = deux fichiers couplés par convention :
`data/<nom>.mi.md` pour le texte et `data/<nom>.mi.js` pour les personnages,
le titre de chapitre et l'utilisateur, avec du code JavaScript à écrire
(`StoryMiMetaData.init`, `addChar`, `Story.user = ...`). Le nom de l'histoire
est codé en dur (`Story.name = 'lcsm'`). Partager ou importer une histoire
demande donc de partager du code, ce qui recoupe le point 4.

**Reprise** : déclarations dans l'histoire elle-même, lues à l'analyse :

```
::titre Le phare de brume
::perso Toi;droite;#d92323
::perso Mara;gauche;#0b6e99
::utilisateur Toi
::chapitre L'arrivée
```

`::chapitre` produit un événement d'affichage et sert de point de repère.
L'ancien `::init` et les appels `::fonction` restent acceptés et ignorés,
donc les anciennes histoires se lisent toujours. Une histoire devient un
fichier `.mi.md` unique, importable, sans code.

**Intégration à l'original** : lire ces quatre directives au scan initial
(là où les étiquettes sont déjà collectées, `story.mi.js:229-234`) et appeler
`addChar` en conséquence ; le fichier `.mi.js` devient optionnel.

## 10. Choix sans identifiant et options vides — P2

**Original** (`story.mi.js:253-266`) : `!!` sans identifiant donne un choix
d'identifiant vide, écrasé par le suivant ; les lignes vides dans le bloc
deviennent des options vides cliquables ; la sauvegarde automatique est
déclenchée avant chaque choix, même les choix « Continuer ».

**Reprise** : identifiant généré si absent (`choix-<ligne>`), options vides
et commentaires écartés, bloc sans option ignoré. La sauvegarde est du ressort
de l'interface, pas du moteur.

## 11. Sauvegarde : état plutôt que HTML — P2

**Original** (`story.mi.js:63-125`) : la sauvegarde stocke le `innerHTML`
complet de la conversation, les couleurs, la configuration et la position de
défilement sondée toutes les 5 secondes ; la liste des sauvegardes est
reconstruite par un `setInterval` d'une seconde, modal fermée ou non.
Restaurer réinjecte ce HTML et recule `Story.i` d'un cran, en espérant que la
boucle retombe sur le bon choix. Fragile si le format d'affichage change, et
lourd en `localStorage`.

**Reprise** : on sauvegarde le texte de l'histoire, l'état du moteur
(position, choix, variables) et le HTML affiché pour la reprise visuelle ;
à la reprise, le moteur repart de l'état, juste avant le choix en cours s'il
y en avait un. Aucun sondage périodique : sauvegarde à chaque événement.

**Intégration à l'original** : sauvegarder `{i, choices, variables}` plutôt
que le HTML, et reconstruire la conversation en rejouant l'histoire en mode
instantané jusqu'à la position — possible seulement avec un moteur séparé
(point 7).

## 12. Service worker : réseau d'abord — P2

**Original** (`sw.js`) : deux écouteurs `install` concurrents, et surtout
cache d'abord (`return cachedResponse || fetchPromise`, ligne 67) : après une
mise à jour, les visiteurs voient l'ancienne version jusqu'au chargement
suivant, voire indéfiniment pour les fichiers non revalidés. C'est l'erreur
déjà rencontrée sur Pwavron puis Pwavre Rouge.

**Reprise** : réseau d'abord partout, revalidation forcée `no-cache`, délai
maximal puis secours cache hors connexion, précache dédupliqué, vérification
de mise à jour à l'ouverture et au retour au premier plan, rechargement
unique quand un nouveau service worker prend le contrôle.

## 13. Aucune ressource externe — P2

**Original** : police Google Fonts (`index.html:13-16`), avatars
`randomuser.me` par défaut et dans les exemples. Hors connexion, l'histoire
perd sa police et ses visages ; en ligne, chaque lecture appelle des tiers.

**Reprise** : police système, avatars en initiales colorées générés
localement, aucun appel réseau hors le site lui-même. Un test automatique
vérifie qu'aucune ressource externe ne réapparaît dans le code des applis.

---

## Ce qui n'a pas été changé

- La syntaxe d'origine reste valide : `::init`, `!Nom`, `!`, `!!choix`,
  `:if:choix:valeur:etiquette`, `:goto:etiquette`, `.etiquette`, markdown
  gras/italique. L'exemple du README et les histoires existantes se lisent
  telles quelles ; un test le verrouille.
- Le principe : conversation façon messagerie, choix en boutons, personnage
  du lecteur à droite, narration système centrée.
- Les histoires du dossier `data` d'origine n'ont pas été copiées, conformément
  au README ; seule la démo de Pwavre Rouge est fournie, originale.

## Ordre d'intégration conseillé dans le moteur original

1. Points 1 à 6 : quelques lignes chacun, corrigent blocages, plantages et
   injection HTML, sans changer le format.
2. Points 10, 12, 13 : fiabilité au quotidien.
3. Points 8 et 9 : extensions du format, rétrocompatibles, qui rendent les
   histoires partageables en un fichier et les embranchements plus riches.
4. Points 7 et 11 : refonte interne, seulement si le moteur doit grandir.
