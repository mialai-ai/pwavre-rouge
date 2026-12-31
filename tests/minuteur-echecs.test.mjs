import { test } from "node:test";
import assert from "node:assert/strict";
import {
  nouvelEtatEchecs, lancerPartie, jouerCoup, restantAffiche,
  verifierDrapeau, basculerPause,
} from "../apps/minuteur-tour/logique-echecs.js";

test("horloge d'échecs : lancement, coup et incrément Fischer", () => {
  const etat = nouvelEtatEchecs(300, 3); // 5 min + 3 s
  assert.equal(lancerPartie(etat, 1000), true);
  assert.equal(etat.actif, 0);
  // Les Blancs réfléchissent 10 s puis appuient : 300 - 10 + 3 = 293 s.
  assert.equal(jouerCoup(etat, 0, 11000), true);
  assert.equal(etat.restants[0], 293000);
  assert.equal(etat.actif, 1);
  assert.equal(etat.coups[0], 1);
  // Appuyer sur la mauvaise pendule ne fait rien.
  assert.equal(jouerCoup(etat, 0, 12000), false);
  // Les Noirs jouent en 5 s : 300 - 5 + 3 = 298 s.
  assert.equal(jouerCoup(etat, 1, 16000), true);
  assert.equal(etat.restants[1], 298000);
});

test("horloge d'échecs : chute du drapeau", () => {
  const etat = nouvelEtatEchecs(60, 0);
  lancerPartie(etat, 0);
  assert.equal(verifierDrapeau(etat, 59000), null);
  assert.equal(restantAffiche(etat, 0, 59000), 1000);
  assert.equal(verifierDrapeau(etat, 60000), 0);
  assert.equal(etat.drapeau, 0);
  assert.equal(jouerCoup(etat, 0, 61000), false);
});

test("horloge d'échecs : pause et reprise au bon joueur", () => {
  const etat = nouvelEtatEchecs(300, 0);
  lancerPartie(etat, 0);
  jouerCoup(etat, 0, 10000); // au tour des Noirs
  assert.equal(basculerPause(etat, 15000), true);
  assert.equal(etat.restants[1], 295000);
  assert.equal(restantAffiche(etat, 1, 999999), 295000); // figé en pause
  assert.equal(basculerPause(etat, 100000), true);
  assert.equal(etat.actif, 1); // reprise aux Noirs
  assert.equal(restantAffiche(etat, 1, 105000), 290000);
});
