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

import { readFileSync } from "node:fs";
test("alchimiste : récemment utilisés en une ligne sous l'atelier", () => {
  const html = readFileSync(new URL("../apps/alchimiste/index.html", import.meta.url), "utf8");
  const css = readFileSync(new URL("../apps/alchimiste/styles.css", import.meta.url), "utf8");
  const js = readFileSync(new URL("../apps/alchimiste/app.js", import.meta.url), "utf8");
  // La ligne est dans la zone collée en haut, juste sous l'atelier.
  assert.ok(html.indexOf('class="zone-combinaison"') < html.indexOf('id="recents"'));
  assert.ok(html.indexOf('id="recents"') < html.indexOf('id="message"'));
  // Une seule ligne : pas de retour à la ligne, défilement horizontal.
  assert.match(css, /\.recents\{[^}]*overflow-x:auto/);
  assert.match(css, /\.recent\{[^}]*white-space:nowrap/);
  // Mémorisés, dédupliqués, plafonnés, ingrédients et résultats notés.
  assert.ok(js.includes("pwavre-alchimiste-recents"));
  assert.ok(js.includes("noterRecent(id)"));
  assert.ok(js.includes("noterRecent(resultat)"));
});
