import { test } from "node:test";
import assert from "node:assert/strict";
import {
  genererPartie, compterSolutions, resoudre, conflits, estComplete,
} from "../apps/sudoku/logique-sudoku.js";

test("sudoku : grille générée à solution unique", () => {
  const { grille, solution, indices } = genererPartie("moyen");
  assert.ok(indices >= 30 && indices <= 40, `indices ${indices}`);
  assert.equal(compterSolutions(grille, 2), 1);
  assert.deepEqual(resoudre(grille), solution);
  assert.equal(conflits(solution).size, 0);
  assert.ok(estComplete(solution, solution));
});

test("sudoku : conflits détectés en ligne, colonne et bloc", () => {
  const grille = Array(81).fill(0);
  grille[0] = 5; grille[8] = 5; grille[9] = 5;
  const marques = conflits(grille);
  assert.ok(marques.has(0) && marques.has(8) && marques.has(9));
});
