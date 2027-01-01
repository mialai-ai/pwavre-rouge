import { test } from "node:test";
import assert from "node:assert/strict";
import {
  analyserHistoire, nouvelEtatHistoire, avancer, choisir, markdownSur,
} from "../apps/histoires/logique-histoire.js";

function jouer(texte, reponses = []) {
  const histoire = analyserHistoire(texte);
  const etat = nouvelEtatHistoire();
  const evenements = [];
  for (let garde = 0; garde < 500; garde++) {
    const e = avancer(histoire, etat);
    evenements.push(e);
    if (e.type === "choix") choisir(etat, reponses.shift() ?? 1);
    if (e.type === "fin" || e.type === "erreur") break;
  }
  return { histoire, etat, evenements };
}

test("histoire StoryMi d'origine : choix, if, goto, étiquettes", () => {
  const texte = `::init
!
*Bienvenue*
!Corail
Salut ?
!!B
Bien !
Moyen...
!!
!Océane
:if:B:1:Cool
Ah bon !
:goto:end
.Cool
Super
.end
!
Fin`;
  const { evenements } = jouer(texte, [1]);
  const textes = evenements.filter((e) => e.type === "message").map((e) => e.texte);
  assert.deepEqual(textes, ["*Bienvenue*", "Salut ?", "Super", "Fin"]);
  assert.equal(evenements.at(-1).type, "fin");
});

test("variables, conditions et interpolation", () => {
  const texte = `::titre Test
::perso Léa;droite;#d92323
::utilisateur Léa
:definir:confiance:1
!Léa
Je te fais confiance.
!!aide
Aider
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
:si:confiance:>=:3:bonne
Mauvaise fin.
:fin
.bonne
Bonne fin.`;
  const bonne = jouer(texte, [1]);
  assert.equal(bonne.histoire.titre, "Test");
  assert.equal(bonne.histoire.personnages["léa"].cote, "droite");
  assert.ok(bonne.evenements.some((e) => e.texte === "Confiance : 3"));
  assert.ok(bonne.evenements.some((e) => e.texte === "Bonne fin."));
  const mauvaise = jouer(texte, [2]);
  assert.ok(mauvaise.evenements.some((e) => e.texte === "Mauvaise fin."));
});

test("commentaires, lignes vides, étiquette manquante, boucle", () => {
  const { evenements } = jouer(`// commentaire

!
Bonjour
:goto:nulle-part`);
  assert.equal(evenements.at(-1).type, "erreur");
  const boucle = jouer(`.debut
:goto:debut`);
  assert.equal(boucle.evenements.at(-1).type, "erreur");
});

test("formes tolérées des histoires générées", () => {
  // Branche par défaut sans étiquette après les :if, seuils :si sans
  // opérateur et forme compacte variable>=valeur.
  const texte = `:definir:confiance:2
!
Début
!!a
Un
Deux
Trois
!!
:if:a:1:branche-un
:if:a:2:branche-deux
:if:a:3:branche-trois-sans-etiquette
Branche trois par défaut.
:goto:suite
.branche-un
Branche un.
:goto:suite
.branche-deux
Branche deux.
.suite
:si:confiance:2:seuil-atteint
Seuil manqué.
:fin
.seuil-atteint
:si:confiance>=2:compact
Compact manqué.
:fin
.compact
Compact atteint.`;
  const trois = jouer(texte, [3]);
  assert.ok(trois.evenements.some((e) => e.texte === "Branche trois par défaut."));
  assert.ok(trois.evenements.some((e) => e.texte === "Compact atteint."));
  assert.equal(trois.evenements.at(-1).type, "fin");
});

test("reprise sur un choix en cours : position du bloc", () => {
  const texte = `!
Début
!!porte
Ouvrir
Écouter
!!
:if:porte:1:ouvert
Tu écoutes.
:fin
.ouvert
Tu ouvres.`;
  const histoire = analyserHistoire(texte);
  const etat = nouvelEtatHistoire();
  avancer(histoire, etat); // message
  const choix = avancer(histoire, etat);
  assert.equal(choix.type, "choix");
  assert.equal(texte.split("\n")[choix.debut], "!!porte");
  // Reprise : repartir juste avant le bloc redonne le même choix,
  // pas un choix fantôme fait des lignes suivantes.
  const reprise = { ...etat, i: choix.debut - 1, enAttenteChoix: null };
  const rechoix = avancer(histoire, reprise);
  assert.equal(rechoix.type, "choix");
  assert.deepEqual(rechoix.options, ["Ouvrir", "Écouter"]);
});

test("markdown sûr : HTML échappé, gras et italique gardés", () => {
  assert.equal(markdownSur("<script>alert(1)</script> **gras** *ital*"),
    "&lt;script&gt;alert(1)&lt;/script&gt; <strong>gras</strong> <em>ital</em>");
});
