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

test("portée du portail réduite, applis installables séparément", () => {
  const portail = JSON.parse(lire("manifest.webmanifest"));
  assert.equal(portail.scope, "./index.html");
  assert.equal(portail.id, "./index.html");
  for (const appli of catalogue) {
    const m = JSON.parse(lire(`apps/${appli.slug}/manifest.webmanifest`));
    assert.equal(m.scope, "./", appli.slug);
    assert.equal(m.id, "./", appli.slug);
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

test("service workers en réseau d'abord, jamais cache d'abord", () => {
  const workers = ["service-worker.js",
    ...catalogue.map((a) => `apps/${a.slug}/service-worker.js`)];
  for (const chemin of workers) {
    const code = lire(chemin);
    assert.ok(code.includes("reseauDabord"), `${chemin} : réseau d'abord absent`);
    assert.ok(code.includes('cache: "no-cache"'),
      `${chemin} : revalidation forcée absente`);
    assert.ok(!code.includes("enCache || reseau"),
      `${chemin} : encore du cache d'abord`);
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
      const code = lire(join(dossier, fichier))
        // Métadonnées SEO seulement (canonical, Open Graph, JSON-LD) :
        // adresses du site lui-même et contexte schema.org, jamais chargées.
        .replaceAll("https://mialai-ai.github.io/pwavre-rouge", "")
        .replaceAll("https://schema.org", "")
        // Seule exception réseau : le point de collecte des combinaisons
        // inconnues d'Alchimiste, demandé par Miai, désactivable en un clic.
        .replaceAll("https://pwavre-rouge-combinaisons.miai-ia-dev.workers.dev/", "");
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

// Décodeur PNG minimal (8 bits, RGB/RGBA) pour vérifier le canal alpha.
import { inflateSync } from "node:zlib";
function pixelsPng(chemin) {
  const buf = readFileSync(join(racine, chemin));
  assert.equal(buf.subarray(1, 4).toString(), "PNG", chemin);
  let pos = 8, largeur, hauteur, typeCouleur;
  const idat = [];
  while (pos < buf.length) {
    const longueur = buf.readUInt32BE(pos);
    const type = buf.subarray(pos + 4, pos + 8).toString();
    const donnees = buf.subarray(pos + 8, pos + 8 + longueur);
    if (type === "IHDR") {
      largeur = donnees.readUInt32BE(0); hauteur = donnees.readUInt32BE(4);
      assert.equal(donnees[8], 8, `${chemin} : profondeur`);
      typeCouleur = donnees[9];
    } else if (type === "IDAT") idat.push(donnees);
    pos += 12 + longueur;
  }
  const canaux = { 2: 3, 6: 4 }[typeCouleur];
  assert.ok(canaux, `${chemin} : type de couleur ${typeCouleur}`);
  const brut = inflateSync(Buffer.concat(idat));
  const pas = largeur * canaux;
  const pixels = Buffer.alloc(hauteur * pas);
  for (let y = 0; y < hauteur; y++) {
    const filtre = brut[y * (pas + 1)];
    const ligne = brut.subarray(y * (pas + 1) + 1, (y + 1) * (pas + 1));
    const sortie = pixels.subarray(y * pas, (y + 1) * pas);
    const dessus = y ? pixels.subarray((y - 1) * pas, y * pas) : null;
    for (let x = 0; x < pas; x++) {
      const a = x >= canaux ? sortie[x - canaux] : 0;
      const b = dessus ? dessus[x] : 0;
      const c = dessus && x >= canaux ? dessus[x - canaux] : 0;
      let v = ligne[x];
      if (filtre === 1) v += a;
      else if (filtre === 2) v += b;
      else if (filtre === 3) v += (a + b) >> 1;
      else if (filtre === 4) {
        const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
        v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
      sortie[x] = v & 0xff;
    }
  }
  return { largeur, hauteur, canaux, pixels };
}
function alphaPixel(img, x, y) {
  return img.canaux === 4 ? img.pixels[(y * img.largeur + x) * 4 + 3] : 255;
}

test("logos affichés transparents, icônes installées opaques", () => {
  const affiches = ["assets/logo-pwavre-rouge.png",
    ...catalogue.map((a) => `apps/${a.slug}/logo.png`)];
  for (const chemin of affiches) {
    const img = pixelsPng(chemin);
    assert.equal(img.canaux, 4, `${chemin} : canal alpha présent`);
    for (const [x, y] of [[0, 0], [img.largeur - 1, 0],
      [0, img.hauteur - 1], [img.largeur - 1, img.hauteur - 1]]) {
      assert.equal(alphaPixel(img, x, y), 0, `${chemin} : coin (${x},${y}) transparent`);
    }
    // Le moulin lui-même reste opaque au centre.
    assert.equal(alphaPixel(img, img.largeur >> 1, img.hauteur >> 1), 255,
      `${chemin} : moulin opaque`);
  }
  const icones = ["assets/icon-192.png", "assets/icon-512.png",
    ...catalogue.flatMap((a) => [`apps/${a.slug}/icon-192.png`, `apps/${a.slug}/icon-512.png`])];
  for (const chemin of icones) {
    const img = pixelsPng(chemin);
    assert.equal(alphaPixel(img, 0, 0), 255, `${chemin} : fond d'icône opaque (masquage)`);
  }
  // Les pages affichent le logo transparent, pas l'icône opaque.
  assert.ok(lire("index.html").includes('class="logo" src="./assets/logo-pwavre-rouge.png"'));
  assert.ok(lire("app.js").includes("/logo.png"));
  for (const appli of catalogue) {
    assert.ok(lire(`apps/${appli.slug}/index.html`).includes('class="logo" src="./logo.png"'),
      appli.slug);
  }
});
