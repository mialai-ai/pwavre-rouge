import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const racine = join(dirname(fileURLToPath(import.meta.url)), "..");
const lire = (chemin) => readFileSync(join(racine, chemin), "utf8");
const catalogue = JSON.parse(lire("apps/catalogue.json"));
const paquet = JSON.parse(lire("package.json"));

test("le catalogue décrit des applications complètes", () => {
  assert.ok(catalogue.length >= 4);
  const slugs = new Set();
  for (const appli of catalogue) {
    assert.ok(!slugs.has(appli.slug), `slug en double : ${appli.slug}`);
    slugs.add(appli.slug);
    assert.ok(["jeu", "compagnon"].includes(appli.type), appli.slug);
    for (const fichier of ["index.html", "app.js", "styles.css",
      "manifest.webmanifest", "service-worker.js", "icon-192.png", "icon-512.png"]) {
      assert.ok(existsSync(join(racine, "apps", appli.slug, fichier)),
        `${appli.slug}/${fichier} manquant`);
    }
  }
  assert.ok(catalogue.some((a) => a.type === "jeu"));
  assert.ok(catalogue.some((a) => a.type === "compagnon"));
});

test("manifestes valides, icônes présentes", () => {
  const manifestes = ["manifest.webmanifest",
    ...catalogue.map((a) => `apps/${a.slug}/manifest.webmanifest`)];
  for (const chemin of manifestes) {
    const manifeste = JSON.parse(lire(chemin));
    assert.ok(manifeste.name && manifeste.short_name, chemin);
    assert.equal(manifeste.display, "standalone", chemin);
    for (const icone of manifeste.icons) {
      const cible = join(racine, dirname(chemin), icone.src);
      assert.ok(existsSync(cible), `${chemin} : icône ${icone.src} manquante`);
    }
  }
});

test("précaches hors-ligne dédupliqués et fichiers présents", () => {
  const workers = ["service-worker.js",
    ...catalogue.map((a) => `apps/${a.slug}/service-worker.js`)];
  for (const chemin of workers) {
    const code = lire(chemin);
    assert.ok(code.includes(`-${paquet.version}"`), `${chemin} : version du cache`);
    const bloc = code.match(/const PRECACHE = \[([\s\S]*?)\];/)[1];
    const entrees = [...bloc.matchAll(/"([^"]+)"/g)].map((m) => m[1]);
    assert.equal(new Set(entrees).size, entrees.length,
      `${chemin} : doublon dans le précache`);
    for (const entree of entrees) {
      const cible = join(racine, dirname(chemin), entree);
      assert.ok(existsSync(cible), `${chemin} : ${entree} introuvable`);
    }
  }
});

test("version cohérente entre package.json et le socle commun", () => {
  assert.ok(lire("shared/base.js").includes(`VERSION = "${paquet.version}"`));
});

test("aucune ressource externe dans le code des applications", () => {
  const dossiers = [".", "shared", ...catalogue.map((a) => `apps/${a.slug}`)];
  for (const dossier of dossiers) {
    for (const fichier of readdirSync(join(racine, dossier))) {
      if (!/\.(html|js|css)$/.test(fichier)) continue;
      const code = lire(join(dossier, fichier));
      assert.ok(!/https?:\/\//.test(code),
        `${dossier}/${fichier} référence une ressource externe`);
      assert.ok(!/goatcounter|analytics/i.test(code),
        `${dossier}/${fichier} contient un suivi`);
    }
  }
});

test("listes de mots de Mots Infiltrés exploitables", () => {
  const dossier = join(racine, "apps/mots-infiltres/data");
  const fichiers = readdirSync(dossier).filter((f) => f.endsWith(".csv"));
  assert.equal(fichiers.length, 14);
  let groupesTotal = 0;
  for (const fichier of fichiers) {
    const groupes = lire(join("apps/mots-infiltres/data", fichier))
      .split("\n")
      .map((ligne) => ligne.split(",").map((m) => m.trim()).filter(Boolean))
      .filter((groupe) => groupe.length >= 2);
    assert.ok(groupes.length >= 1, `${fichier} sans groupe valide`);
    for (const groupe of groupes) {
      assert.equal(new Set(groupe.map((m) => m.toLowerCase())).size, groupe.length,
        `${fichier} : mot en double dans « ${groupe.join(", ")} »`);
    }
    groupesTotal += groupes.length;
  }
  assert.ok(groupesTotal > 1900, `groupes de mots : ${groupesTotal}`);
});

test("chaque page affiche la version et la mention code IA", () => {
  const pages = ["index.html", ...catalogue.map((a) => `apps/${a.slug}/index.html`)];
  for (const page of pages) {
    const html = lire(page);
    assert.ok(html.includes("data-version"), page);
    assert.ok(html.includes("Attention : Code généré par IA"), page);
    assert.ok(html.includes('lang="fr"'), page);
  }
});
