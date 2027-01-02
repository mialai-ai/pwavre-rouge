import { brancherTheme, brancherInstallation, enregistrerServiceWorker, afficherVersion } from "../../shared/base.js";
import { genererPartie, conflits, estComplete } from "./logique-sudoku.js";

brancherTheme(); brancherInstallation(); enregistrerServiceWorker(); afficherVersion();
const $ = (id) => document.getElementById(id);
const CLE = "pwavre-sudoku-partie";
let partie = null, selection = -1, modeNotes = false, debut = Date.now(), ecouleAvant = 0;

function sauvegarder() {
  localStorage.setItem(CLE, JSON.stringify({ ...partie, ecoule: ecouleAvant + (Date.now() - debut) }));
}
function nouvelle() {
  const difficulte = $("difficulte").value;
  const { grille, solution } = genererPartie(difficulte);
  partie = { difficulte, grille, solution, donnees: grille.map((v) => v !== 0),
    notes: Array.from({ length: 81 }, () => []), erreurs: 0, terminee: false };
  selection = grille.indexOf(0); debut = Date.now(); ecouleAvant = 0;
  $("message").textContent = "";
  sauvegarder(); afficher();
}
function afficher() {
  const marques = conflits(partie.grille);
  const valeurSel = selection >= 0 ? partie.grille[selection] : 0;
  $("grille").innerHTML = partie.grille.map((valeur, i) => {
    const classes = ["case", partie.donnees[i] ? "donnee" : "",
      i === selection ? "selectionnee" : "",
      valeur && valeur === valeurSel && i !== selection ? "meme-valeur" : "",
      marques.has(i) ? "conflit" : ""].join(" ");
    const contenu = valeur || (partie.notes[i].length
      ? `<span class="notes">${partie.notes[i].join(" ")}</span>` : "");
    return `<button type="button" class="${classes}" data-case="${i}" aria-label="Case ${Math.floor(i/9)+1},${i%9+1}">${contenu}</button>`;
  }).join("");
  document.querySelectorAll("[data-case]").forEach((b) =>
    b.addEventListener("click", () => { selection = Number(b.dataset.case); afficher(); }));
  $("erreurs").textContent = `${partie.erreurs} erreur${partie.erreurs > 1 ? "s" : ""}`;
}
function poser(chiffre) {
  if (selection < 0 || partie.donnees[selection] || partie.terminee) return;
  if (modeNotes) {
    const notes = partie.notes[selection];
    const i = notes.indexOf(chiffre);
    if (i >= 0) notes.splice(i, 1); else { notes.push(chiffre); notes.sort(); }
  } else {
    partie.grille[selection] = chiffre;
    partie.notes[selection] = [];
    if (chiffre !== partie.solution[selection]) {
      partie.erreurs++;
      if (navigator.vibrate) navigator.vibrate(60);
    }
    if (estComplete(partie.grille, partie.solution)) {
      partie.terminee = true;
      $("message").textContent = `Grille terminée en ${$("chrono").textContent}, ${partie.erreurs} erreur${partie.erreurs > 1 ? "s" : ""}. Bravo !`;
      if (navigator.vibrate) navigator.vibrate([80, 60, 160]);
    }
  }
  sauvegarder(); afficher();
}
$("pave").innerHTML = [1,2,3,4,5,6,7,8,9].map((n) => `<button type="button" data-chiffre="${n}">${n}</button>`).join("");
document.querySelectorAll("[data-chiffre]").forEach((b) =>
  b.addEventListener("click", () => poser(Number(b.dataset.chiffre))));
$("btn-effacer").addEventListener("click", () => {
  if (selection < 0 || partie.donnees[selection]) return;
  partie.grille[selection] = 0; partie.notes[selection] = [];
  sauvegarder(); afficher();
});
$("btn-notes").addEventListener("click", () => {
  modeNotes = !modeNotes;
  $("btn-notes").setAttribute("aria-pressed", String(modeNotes));
});
$("btn-indice").addEventListener("click", () => {
  const vide = partie.grille.findIndex((v, i) => v !== partie.solution[i]);
  if (vide < 0) return;
  selection = vide;
  partie.grille[vide] = partie.solution[vide];
  partie.notes[vide] = [];
  if (estComplete(partie.grille, partie.solution)) { partie.terminee = true; $("message").textContent = "Grille terminée avec un indice. Bravo !"; }
  sauvegarder(); afficher();
});
$("btn-nouvelle").addEventListener("click", nouvelle);
$("difficulte").addEventListener("change", nouvelle);
setInterval(() => {
  if (!partie || partie.terminee) return;
  const s = Math.floor((ecouleAvant + Date.now() - debut) / 1000);
  $("chrono").textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}, 500);

try {
  const sauvegarde = JSON.parse(localStorage.getItem(CLE));
  if (sauvegarde?.grille?.length === 81) {
    partie = sauvegarde; ecouleAvant = sauvegarde.ecoule || 0; debut = Date.now();
    $("difficulte").value = partie.difficulte || "moyen";
    selection = partie.grille.indexOf(0);
    afficher();
  } else nouvelle();
} catch { nouvelle(); }
