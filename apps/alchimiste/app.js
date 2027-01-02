import { brancherTheme, brancherInstallation, enregistrerServiceWorker, afficherVersion, echapperHtml } from "../../shared/base.js";
import { PACK_BASE, validerPack, combiner, progression } from "./logique-alchimiste.js";

brancherTheme(); brancherInstallation(); enregistrerServiceWorker(); afficherVersion();
const $ = (id) => document.getElementById(id);
const CLE_PACK = "pwavre-alchimiste-pack";
const CLE_DECOUVERTS = "pwavre-alchimiste-decouverts";
let pack = null, decouverts = new Set(), choix = [];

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
    .filter((e) => !requete || e.nom.toLowerCase().includes(requete))
    .sort((a, b) => a.nom.localeCompare(b.nom, "fr"));
  $("elements").innerHTML = liste.map((e) =>
    `<button type="button" class="element ${choix.includes(e.id) ? "choisi" : ""}" data-element="${e.id}">${visuel(e)}<span>${echapperHtml(e.nom)}</span></button>`).join("");
  document.querySelectorAll("[data-element]").forEach((b) =>
    b.addEventListener("click", () => toucher(b.dataset.element)));
  const p = progression(pack, decouverts);
  $("progression").textContent = `${p.decouverts} / ${p.total}`;
  afficherEmplacements();
}
function toucher(id) {
  if (choix.length >= 2) choix = [];
  choix.push(id);
  $("resultat").textContent = "…";
  if (choix.length === 2) {
    const resultat = combiner(pack, choix[0], choix[1]);
    if (resultat) {
      const element = pack.elements.get(resultat);
      const nouveau = !decouverts.has(resultat);
      decouverts.add(resultat);
      $("resultat").innerHTML = `${visuel(element)}<span>${echapperHtml(element.nom)}</span>`;
      $("message").textContent = nouveau
        ? `Nouvelle découverte : ${element.nom} !`
        : `${element.nom}, déjà découvert.`;
      if (nouveau && navigator.vibrate) navigator.vibrate([60, 40, 120]);
      sauvegarder();
    } else {
      $("resultat").textContent = "✕";
      $("message").textContent = "Rien ne se passe… essayez autre chose.";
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
  for (const id of pack.depart) decouverts.add(id);
  choix = [];
  $("message").textContent = Object.keys(pack.combinaisons).length
    ? `Pack « ${pack.nom} » : touchez deux éléments pour les combiner.`
    : "Pack de base seul : importez un pack d'éléments pour commencer à découvrir.";
  sauvegarder(); afficher();
  return true;
}
$("recherche").addEventListener("input", afficher);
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
  decouverts = new Set(pack.depart); choix = [];
  $("resultat").textContent = "…";
  $("message").textContent = "Collection réinitialisée.";
  sauvegarder(); afficher();
});

const packSauve = localStorage.getItem(CLE_PACK);
if (packSauve) {
  try { if (!charger(JSON.parse(packSauve), null)) charger(PACK_BASE, null); }
  catch { charger(PACK_BASE, null); }
} else charger(PACK_BASE, null);
