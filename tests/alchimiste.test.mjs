import { test } from "node:test";
import assert from "node:assert/strict";
import { PACK_BASE, validerPack, combiner } from "../apps/alchimiste/logique-alchimiste.js";

test("alchimiste : pack de base sans contenu généré", () => {
  const { ok, pack } = validerPack(PACK_BASE);
  assert.ok(ok);
  assert.equal(pack.elements.size, 4);
  assert.equal(Object.keys(pack.combinaisons).length, 0);
});

test("alchimiste : validation et combinaison symétrique", () => {
  const brut = {
    nom: "Test",
    elements: [
      { id: "a", nom: "A" }, { id: "b", nom: "B" },
      { id: "c", nom: "C", svg: "<svg><circle r='4'/></svg>" },
      { id: "d", nom: "D", svg: "<svg onload='x()'></svg>" },
    ],
    combinaisons: { "b+a": "c" },
    depart: ["a", "b"],
  };
  const { ok, pack } = validerPack(brut);
  assert.ok(ok);
  assert.equal(combiner(pack, "a", "b"), "c");
  assert.equal(combiner(pack, "b", "a"), "c");
  assert.equal(combiner(pack, "a", "a"), null);
  assert.equal(pack.elements.get("d").svg, "");
  assert.equal(validerPack({ elements: [{ id: "a", nom: "A" }], combinaisons: { "a+x": "a" }, depart: ["a"] }).ok, false);
});
