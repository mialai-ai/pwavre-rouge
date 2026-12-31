import { test } from "node:test";
import assert from "node:assert/strict";
import {
  tirerActions, paireMemeAgence, paireCampsOpposes, calculerResultats,
} from "../apps/double-agent/logique.js";

const aleaFixe = () => 0.42;

test("tirage des actions : une par joueur, dossier secret cohérent", () => {
  const actions = tirerActions(9,
    ["cfs", "aph", "rsd", "ifa", "its", "IFS"],
    ["rcn", "ado", "bem", "agd", "NRM"], aleaFixe);
  assert.equal(actions.length, 9);
  for (const action of actions) {
    if (action.publique === "IFS") {
      assert.ok(action.secrete, "dossier secret sans action secrète");
      if (action.secrete === "NRM") assert.notEqual(action.effective, "IFS");
      else assert.equal(action.effective, action.secrete);
    } else {
      assert.equal(action.secrete, null);
      assert.equal(action.effective, action.publique);
    }
  }
});

test("paires d'indices toujours vraies", () => {
  const agences = ["service", "virus", "service", "service", "virus"];
  const [a, b] = paireMemeAgence(agences, aleaFixe);
  assert.equal(agences[a], agences[b]);
  const [c, d] = paireCampsOpposes(agences, aleaFixe);
  assert.notEqual(agences[c], agences[d]);
});

const joueursBase = () => ([
  { nom: "A", agence: "service", actionSecrete: null, cible: null },
  { nom: "B", agence: "virus", actionSecrete: null, cible: null },
  { nom: "C", agence: "service", actionSecrete: null, cible: null },
  { nom: "D", agence: "virus", actionSecrete: null, cible: null },
  { nom: "E", agence: "service", actionSecrete: null, cible: null },
]);

test("virus emprisonné : le Service gagne", () => {
  const r = calculerResultats(joueursBase(), [1, 0, 1, 0, 1]);
  assert.equal(r.emprisonne, 1);
  assert.equal(r.agenceGagnante, "service");
  assert.deepEqual(r.gagnants, [0, 2, 4]);
});

test("agent du Service emprisonné : le VIRUS gagne", () => {
  const r = calculerResultats(joueursBase(), [2, 2, 0, 2, 1]);
  assert.equal(r.emprisonne, 2);
  assert.equal(r.agenceGagnante, "virus");
  assert.deepEqual(r.gagnants, [1, 3]);
});

test("égalité : personne emprisonné, le VIRUS gagne", () => {
  const r = calculerResultats(joueursBase(), [1, 0, 1, 0, 2]);
  assert.equal(r.egalite, true);
  assert.equal(r.emprisonne, null);
  assert.equal(r.agenceGagnante, "virus");
});

test("rancune assouvie : victoire en solo", () => {
  const joueurs = joueursBase();
  joueurs[0].actionSecrete = "rcn";
  joueurs[0].cible = 2;
  const r = calculerResultats(joueurs, [2, 2, 0, 2, 1]);
  assert.deepEqual(r.gagnants, [0]);
  assert.equal(r.agenceGagnante, null);
});

test("bouc émissaire emprisonné : victoire en solo", () => {
  const joueurs = joueursBase();
  joueurs[4].actionSecrete = "bem";
  joueurs[4].cible = 4;
  const r = calculerResultats(joueurs, [4, 4, 4, 0, 1]);
  assert.deepEqual(r.gagnants, [4]);
});

test("adoration : on gagne avec l'agence de l'agent adoré", () => {
  const joueurs = joueursBase();
  joueurs[0].actionSecrete = "ado";
  joueurs[0].cible = 1; // A adore B, du VIRUS
  const r = calculerResultats(joueurs, [2, 2, 0, 2, 1]); // C emprisonné, VIRUS gagne
  assert.ok(r.gagnants.includes(0));
  assert.deepEqual(r.gagnants, [0, 1, 3]);
});
