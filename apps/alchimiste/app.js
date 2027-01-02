import { brancherTheme, brancherInstallation, enregistrerServiceWorker, afficherVersion, echapperHtml } from "../../shared/base.js";
import { PACK_BASE, validerPack, combiner, progression } from "./logique-alchimiste.js";

brancherTheme(); brancherInstallation(); enregistrerServiceWorker(); afficherVersion();
const $ = (id) => document.getElementById(id);
const CLE_PACK = "pwavre-alchimiste-pack";
const CLE_DECOUVERTS = "pwavre-alchimiste-decouverts";
const CLE_INCONNUES = "pwavre-alchimiste-inconnues";
const CLE_ENVOI = "pwavre-alchimiste-envoi-inconnues";
const CLE_RECENTS = "pwavre-alchimiste-recents";
// Point de collecte des combinaisons inconnues (voir
// docs/endpoint-combinaisons/). Vide = aucun envoi, journal local seulement.
const POINT_COLLECTE = "https://pwavre-rouge-combinaisons.miai-ia-dev.workers.dev/";
let pack = null, decouverts = new Set(), choix = [];
// Éléments récemment utilisés (ingrédients touchés et résultats obtenus),
// le plus récent d'abord, affichés en une ligne sous l'atelier.
let recents = [];
try { recents = JSON.parse(localStorage.getItem(CLE_RECENTS)) || []; } catch { recents = []; }
function noterRecent(id) {
  recents = [id, ...recents.filter((x) => x !== id)].slice(0, 10);
  localStorage.setItem(CLE_RECENTS, JSON.stringify(recents));
}
// Tri de la collection : ordre d'apparition (découverte) par défaut,
// alphabétique au choix, mémorisé.
let triAlphabetique = localStorage.getItem("pwavre-alchimiste-tri") === "alpha";

function visuel(element) {
  if (element.svg) {
    const url = URL.createObjectURL(new Blob([element.svg], { type: "image/svg+xml" }));
    return `<img src="${url}" alt="">`;
  }
  return `<span class="visuel">${echapperHtml(element.emoji || "✦")}</span>`;
}
function sauvegarder() {
  localStorage.setItem(CLE_DECOUVERTS, JSON.stringify([...decouverts]));
}
function afficherEmplacements() {
  for (const [i, id] of ["emplacement-a", "emplacement-b"].entries()) {
    const element = choix[i] ? pack.elements.get(choix[i]) : null;
    $(id).innerHTML = element ? `${visuel(element)}<span>${echapperHtml(element.nom)}</span>` : "?";
  }
}
function afficher() {
  const requete = $("recherche").value.trim().toLowerCase();
  const liste = [...decouverts]
    .map((id) => pack.elements.get(id)).filter(Boolean)
    .filter((e) => !requete || e.nom.toLowerCase().includes(requete));
  if (triAlphabetique) liste.sort((a, b) => a.nom.localeCompare(b.nom, "fr"));
  // Élément au bout d'une chaîne : ingrédient d'aucune recette du pack,
  // il ne peut plus rien produire pour l'instant, il est doré.
  const ingredients = new Set(Object.keys(pack.combinaisons).flatMap((cle) => cle.split("+")));
  $("elements").innerHTML = liste.map((e) =>
    `<button type="button" class="element ${choix.includes(e.id) ? "choisi" : ""} ${ingredients.has(e.id) ? "" : "terminale"}" data-element="${e.id}">${visuel(e)}<span>${echapperHtml(e.nom)}</span></button>`).join("");
  document.querySelectorAll("[data-element]").forEach((b) =>
    b.addEventListener("click", () => toucher(b.dataset.element)));
  const recentsValides = recents.map((id) => pack.elements.get(id)).filter(Boolean);
  $("recents").hidden = recentsValides.length === 0;
  $("recents").innerHTML = recentsValides.map((e) =>
    `<button type="button" class="recent ${choix.includes(e.id) ? "choisi" : ""} ${ingredients.has(e.id) ? "" : "terminale"}" data-recent="${e.id}" title="${echapperHtml(e.nom)}">${visuel(e)}<span class="nom">${echapperHtml(e.nom)}</span></button>`).join("");
  document.querySelectorAll("[data-recent]").forEach((b) =>
    b.addEventListener("click", () => toucher(b.dataset.recent)));
  const p = progression(pack, decouverts);
  $("progression").textContent = `${p.decouverts} / ${p.total}`;
  afficherEmplacements();
}
function toucher(id) {
  noterRecent(id);
  if (choix.length >= 2) choix = [];
  choix.push(id);
  $("resultat").textContent = "…";
  if (choix.length === 2) {
    const resultat = combiner(pack, choix[0], choix[1]);
    if (resultat) {
      const element = pack.elements.get(resultat);
      const nouveau = !decouverts.has(resultat);
      decouverts.add(resultat);
      noterRecent(resultat);
      $("resultat").innerHTML = `${visuel(element)}<span>${echapperHtml(element.nom)}</span>`;
      $("message").textContent = nouveau
        ? `Nouvelle découverte : ${element.nom} !`
        : `${element.nom}, déjà découvert.`;
      if (nouveau && navigator.vibrate) navigator.vibrate([60, 40, 120]);
      sauvegarder();
    } else {
      $("resultat").textContent = "✕";
      $("message").textContent = "Rien ne se passe… essayez autre chose.";
      noterInconnue(choix[0], choix[1]);
    }
  } else {
    $("message").textContent = "Choisissez un deuxième élément.";
  }
  afficher();
}
function charger(brut, texteBrut) {
  const { ok, pack: nouveauPack, erreur } = validerPack(brut);
  if (!ok) { $("message").textContent = `Pack refusé : ${erreur}`; return false; }
  pack = nouveauPack;
  if (texteBrut) localStorage.setItem(CLE_PACK, texteBrut);
  try {
    decouverts = new Set(JSON.parse(localStorage.getItem(CLE_DECOUVERTS)) || []);
  } catch { decouverts = new Set(); }
  decouverts = new Set([...decouverts].filter((id) => pack.elements.has(id)));
  recents = recents.filter((id) => pack.elements.has(id));
  for (const id of pack.depart) decouverts.add(id);
  choix = [];
  $("message").textContent = Object.keys(pack.combinaisons).length
    ? `Pack « ${pack.nom} » : touchez deux éléments pour les combiner.`
    : "Pack de base seul : importez un pack d'éléments pour commencer à découvrir.";
  // Ne jamais sauvegarder ici : le préchargement du pack de base filtrerait
  // les découverts aux 4 éléments de départ et écraserait la progression
  // avant l'arrivée du vrai pack. Sauvegarde aux découvertes seulement.
  afficher();
  return true;
}
$("recherche").addEventListener("input", afficher);
function afficherTri() {
  $("btn-tri").textContent = triAlphabetique ? "Tri : alphabétique" : "Tri : ordre d'apparition";
}
$("btn-tri").addEventListener("click", () => {
  triAlphabetique = !triAlphabetique;
  localStorage.setItem("pwavre-alchimiste-tri", triAlphabetique ? "alpha" : "apparition");
  afficherTri(); afficher();
});
afficherTri();
$("btn-importer").addEventListener("click", () => $("fichier-pack").click());
$("fichier-pack").addEventListener("change", async (e) => {
  const fichier = e.target.files[0];
  if (!fichier) return;
  const texte = await fichier.text();
  try { charger(JSON.parse(texte), texte); }
  catch { $("message").textContent = "Pack refusé : JSON illisible."; }
  e.target.value = "";
});
$("btn-reinitialiser").addEventListener("click", () => {
  decouverts = new Set(pack.depart); choix = []; recents = [];
  localStorage.setItem(CLE_RECENTS, "[]");
  $("resultat").textContent = "…";
  $("message").textContent = "Collection réinitialisée.";
  sauvegarder(); afficher();
});

const packSauve = localStorage.getItem(CLE_PACK);
if (packSauve) {
  try { if (!charger(JSON.parse(packSauve), null)) charger(PACK_BASE, null); }
  catch { charger(PACK_BASE, null); }
} else {
  charger(PACK_BASE, null);
  fetch("./pack.json").then((r) => r.json()).then((brut) => charger(brut, null)).catch(() => {});
}


// Journal des combinaisons essayées sans résultat : la liste des recettes
// à rajouter. Local toujours, envoyé au point de collecte s'il est
// configuré et si l'envoi n'est pas désactivé (activé par défaut,
// désactivable en un clic, réflexion télémétrie du 2026-12-31).
function inconnues() {
  try { return JSON.parse(localStorage.getItem(CLE_INCONNUES)) || {}; }
  catch { return {}; }
}
function envoiActive() {
  return localStorage.getItem(CLE_ENVOI) !== "0";
}
function noterInconnue(a, b) {
  const cle = [a, b].sort().join("+");
  const journal = inconnues();
  journal[cle] = (journal[cle] || 0) + 1;
  localStorage.setItem(CLE_INCONNUES, JSON.stringify(journal));
  if (POINT_COLLECTE && envoiActive() && navigator.onLine) {
    fetch(POINT_COLLECTE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ a, b, pack: pack.nom }),
      keepalive: true,
    }).catch(() => {});
  }
}
function texteInconnues() {
  const entrees = Object.entries(inconnues()).sort((x, y) => y[1] - x[1]);
  if (!entrees.length) return "Aucune combinaison inconnue essayée pour le moment.";
  return entrees.map(([cle, compteur]) => {
    const [a, b] = cle.split("+");
    const nom = (id) => pack.elements.get(id)?.nom || id;
    return `${nom(a)} + ${nom(b)} (${compteur} essai${compteur > 1 ? "s" : ""})`;
  }).join("\n");
}
$("btn-inconnues").addEventListener("click", () => {
  const panneau = $("panneau-inconnues");
  panneau.hidden = !panneau.hidden;
  if (!panneau.hidden) $("liste-inconnues").value = texteInconnues();
});
$("btn-copier-inconnues").addEventListener("click", async () => {
  await navigator.clipboard.writeText(texteInconnues()).catch(() => {});
  $("message").textContent = "Liste copiée.";
});
$("btn-partager-inconnues").addEventListener("click", async () => {
  const texte = texteInconnues();
  if (navigator.share) await navigator.share({ title: "Combinaisons inconnues Alchimiste", text: texte }).catch(() => {});
  else { await navigator.clipboard.writeText(texte).catch(() => {}); $("message").textContent = "Liste copiée."; }
});
function afficherEnvoi() {
  $("btn-envoi").textContent = `Envoi des inconnues : ${envoiActive() ? "oui" : "non"}`;
  $("btn-envoi").setAttribute("aria-pressed", String(envoiActive()));
}
$("btn-envoi").addEventListener("click", () => {
  localStorage.setItem(CLE_ENVOI, envoiActive() ? "0" : "1");
  afficherEnvoi();
});
afficherEnvoi();
