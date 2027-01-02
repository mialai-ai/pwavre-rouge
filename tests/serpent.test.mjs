import { test } from "node:test";
import assert from "node:assert/strict";
import { nouvelEtat, avancer, tourner, TAILLE } from "../apps/serpent/logique-serpent.js";

test("serpent : avance, mange, grandit et marque", () => {
  const etat = nouvelEtat(["A", "B"]);
  etat.pomme = { x: 5, y: 11 };
  avancer(etat);
  assert.equal(etat.serpents[0].score, 1);
  assert.equal(etat.serpents[0].corps.length, 4);
  assert.ok(etat.pomme.x >= 0 && etat.pomme.x < TAILLE);
});

test("serpent : mur mortel, demi-tour refusé, vainqueur", () => {
  const etat = nouvelEtat(["A", "B"]);
  tourner(etat, 0, { x: -1, y: 0 });
  avancer(etat);
  assert.equal(etat.serpents[0].corps[0].x, 5);
  etat.serpents[1].corps[0] = { x: 0, y: 0 };
  etat.serpents[1].direction = { x: -1, y: 0 };
  avancer(etat);
  assert.equal(etat.serpents[1].vivant, false);
  assert.equal(etat.termine, true);
  assert.equal(etat.vainqueur, "A");
});
