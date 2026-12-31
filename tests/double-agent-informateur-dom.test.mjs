import { test } from "node:test";
import assert from "node:assert/strict";

// Faux DOM minimal exécutant le vrai apps/double-agent/app.js : on clique
// réellement les boutons de l'Informateur secret, puis on tente de changer
// le choix (clic normal sur bouton désactivé, et événement forcé en
// contournant disabled) en vérifiant que rien ne bouge.

class Element {
  constructor(id = "") {
    this.id = id;
    this.dataset = {};
    this.style = {};
    this.disabled = false;
    this.hidden = false;
    this.checked = false;
    this.value = "";
    this._html = "";
    this._texte = "";
    this._classes = new Set();
    this._ecouteurs = {};
    this._enfants = [];
    const classes = this._classes;
    this.classList = {
      add: (...noms) => noms.forEach((n) => classes.add(n)),
      remove: (...noms) => noms.forEach((n) => classes.delete(n)),
      contains: (nom) => classes.has(nom),
      toggle: (nom, force) => {
        const actif = force === undefined ? !classes.has(nom) : Boolean(force);
        if (actif) classes.add(nom); else classes.delete(nom);
        return actif;
      },
    };
  }
  setAttribute(nom, valeur) { this[`attr:${nom}`] = String(valeur); }
  getAttribute(nom) { return this[`attr:${nom}`] ?? null; }
  addEventListener(type, fn) { (this._ecouteurs[type] ||= []).push(fn); }
  dispatch(type) {
    for (const fn of this._ecouteurs[type] || []) fn({ preventDefault() {} });
  }
  click() { if (!this.disabled) this.dispatch("click"); }
  set textContent(valeur) { this._texte = String(valeur); }
  get textContent() { return this._texte; }
  set innerHTML(html) {
    this._html = String(html);
    for (const enfant of this._enfants) registre.delete(enfant);
    this._enfants = [];
    for (const m of this._html.matchAll(/<button[^>]*>/g)) {
      const balise = m[0];
      const bouton = new Element();
      for (const attr of balise.matchAll(/data-([a-z-]+)="([^"]*)"/g)) {
        const cle = attr[1].replace(/-([a-z])/g, (_, c) => c.toUpperCase());
        bouton.dataset[cle] = attr[2];
      }
      const classe = balise.match(/class="([^"]*)"/);
      if (classe) classe[1].split(/\s+/).forEach((c) => bouton._classes.add(c));
      registre.add(bouton);
      this._enfants.push(bouton);
    }
    for (const m of this._html.matchAll(/<([a-z]+)[^>]*\bid="([^"]+)"[^>]*>([^<]*)<\/\1>/g)) {
      const el = parId(m[2]);
      el._texte = m[3];
      registre.add(el);
      this._enfants.push(el);
    }
    for (const m of this._html.matchAll(/<input[^>]*>/g)) {
      const balise = m[0];
      const champ = new Element();
      for (const attr of balise.matchAll(/data-([a-z-]+)="([^"]*)"/g)) {
        champ.dataset[attr[1]] = attr[2];
      }
      champ.value = balise.match(/value="([^"]*)"/)?.[1] ?? "";
      champ.checked = /\bchecked\b/.test(balise);
      registre.add(champ);
      this._enfants.push(champ);
    }
  }
  get innerHTML() { return this._html; }
}

const registre = new Set();
const parIdCache = new Map();
function parId(id) {
  if (!parIdCache.has(id)) {
    const el = new Element(id);
    parIdCache.set(id, el);
    registre.add(el);
  }
  return parIdCache.get(id);
}

const stockage = new Map([
  ["pwavre-double-agent-agents", JSON.stringify(["ALPHA", "BRAVO", "CHARLIE", "DELTA", "ECHO"])],
  ["pwavre-double-agent-virus", "2"],
  // Seule l'action Informateur secret est en jeu : le premier agent la reçoit.
  ["pwavre-double-agent-actions", JSON.stringify({ visibles: ["its"], secretes: ["rcn"] })],
]);

globalThis.localStorage = {
  getItem: (cle) => stockage.get(cle) ?? null,
  setItem: (cle, valeur) => stockage.set(cle, String(valeur)),
};
globalThis.window = {
  matchMedia: () => ({ matches: false }),
  addEventListener() {},
  scrollTo() {},
};
globalThis.document = {
  documentElement: new Element(),
  getElementById: parId,
  querySelector: () => null,
  querySelectorAll(selecteur) {
    const tous = [...registre];
    if (selecteur === ".ecran") return tous.filter((e) => e._classes.has("ecran"));
    if (selecteur === "[data-version]") return [];
    const m = selecteur.match(/^\[data-([a-z-]+)(?:="([^"]*)")?\](:checked)?$/);
    if (m) {
      const cle = m[1].replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      return tous.filter((e) => e.dataset[cle] !== undefined
        && (m[2] === undefined || e.dataset[cle] === m[2])
        && (!m[3] || e.checked));
    }
    return [];
  },
};
// Empreinte immédiate dans le test (600 ms en vrai).
const vraiSetTimeout = globalThis.setTimeout;
globalThis.setTimeout = (fn) => { fn(); return 0; };

test("Informateur secret : choix unique, verrouillé dès la paire complète", async () => {
  await import("../apps/double-agent/app.js");
  parId("btn-lancer").click();
  // Phase rôles : 5 briefings à l'empreinte.
  for (let i = 0; i < 5; i++) {
    parId("empreinte").onpointerdown({ preventDefault() {} });
    parId("btn-secret-suivant").click();
  }
  // Annonce publique, puis action privée de l'Informateur secret.
  parId("btn-annonce-ok").click();
  const boutons = () => globalThis.document.querySelectorAll("[data-choix]");
  assert.equal(boutons().length, 4, "quatre autres agents proposés");
  assert.match(parId("etat-informateur").textContent, /définitif/);

  const [premier, deuxieme, troisieme] = boutons();
  premier.click();
  assert.equal(premier.classList.contains("choisi"), true);
  assert.equal(premier.disabled, false, "pas encore verrouillé avec un seul choix");

  deuxieme.click();
  // Paire complète : tout est verrouillé, état visible, réponse calculée.
  for (const bouton of boutons()) assert.equal(bouton.disabled, true);
  assert.match(parId("etat-informateur").textContent, /Choix verrouillé/);
  const resultat = parId("resultat-informateur").innerHTML;
  assert.match(resultat, /ALERTE|RAS/);
  const etat = parId("etat-informateur").textContent;

  // Tentatives de changement : clic normal (bouton désactivé)…
  premier.click();
  troisieme.click();
  // …et événement forcé contournant disabled.
  premier.dispatch("click");
  troisieme.dispatch("click");
  deuxieme.dispatch("click");

  assert.equal(premier.classList.contains("choisi"), true);
  assert.equal(deuxieme.classList.contains("choisi"), true);
  assert.equal(troisieme.classList.contains("choisi"), false);
  assert.equal(parId("resultat-informateur").innerHTML, resultat, "réponse inchangée");
  assert.equal(parId("etat-informateur").textContent, etat, "état inchangé");

  // Même après lecture à l'empreinte, impossible de refaire le choix.
  parId("empreinte").onpointerdown({ preventDefault() {} });
  troisieme.dispatch("click");
  premier.dispatch("click");
  assert.equal(parId("resultat-informateur").innerHTML, resultat);
  assert.equal(troisieme.classList.contains("choisi"), false);

  globalThis.setTimeout = vraiSetTimeout;
});
