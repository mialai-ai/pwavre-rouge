import {
  brancherTheme, brancherInstallation, enregistrerServiceWorker,
  afficherVersion, echapperHtml,
} from "../../shared/base.js";

brancherTheme();
brancherInstallation();
enregistrerServiceWorker();
afficherVersion();

const CLE = "pwavre-points";
let etat = { joueurs: [], manche: 1, objectif: 0, historique: [] };
try { etat = { ...etat, ...JSON.parse(localStorage.getItem(CLE)) }; } catch { /* état neuf */ }
if (etat.joueurs.length === 0) {
  etat.joueurs = [
    { nom: "Joueur 1", total: 0, manche: 0 },
    { nom: "Joueur 2", total: 0, manche: 0 },
  ];
}
let confirmationReinitialisation = false;
// Cumul des appuis rapprochés par joueur : affiche « +34 » le temps de la
// rafale, puis s'efface après une courte pause sans appui.
const ajoutsEnCours = new Map();
const DELAI_AJOUT_MS = 1400;

const $ = (id) => document.getElementById(id);
const sauvegarder = () => localStorage.setItem(CLE, JSON.stringify(etat));

function classement() {
  return etat.joueurs
    .map((joueur, index) => ({ ...joueur, index }))
    .sort((a, b) => b.total - a.total);
}

function afficher() {
  $("numero-manche").textContent = `· manche ${etat.manche}`;
  $("objectif").value = etat.objectif;
  const tries = classement();
  $("joueurs").innerHTML = tries.map((joueur, rang) => `
    <div class="joueur-score">
      <span class="rang">${rang + 1}</span>
      <span class="nom">${echapperHtml(joueur.nom)}
        <span class="manche">manche : ${joueur.manche > 0 ? "+" : ""}${joueur.manche}</span>
        ${ajoutsEnCours.get(joueur.index)?.somme
          ? `<span class="ajout-en-cours${ajoutsEnCours.get(joueur.index).somme < 0 ? " negatif" : ""}">${ajoutsEnCours.get(joueur.index).somme > 0 ? "+" : "−"}${Math.abs(ajoutsEnCours.get(joueur.index).somme)}</span>`
          : ""}
      </span>
      <button class="btn-pas" type="button" data-pas="-10" data-index="${joueur.index}">−10</button>
      <button class="btn-pas" type="button" data-pas="-5" data-index="${joueur.index}">−5</button>
      <button class="btn-pas" type="button" data-pas="-1" data-index="${joueur.index}">−1</button>
      <span class="total">${joueur.total}</span>
      <button class="btn-pas" type="button" data-pas="1" data-index="${joueur.index}">+1</button>
      <button class="btn-pas" type="button" data-pas="5" data-index="${joueur.index}">+5</button>
      <button class="btn-pas" type="button" data-pas="10" data-index="${joueur.index}">+10</button>
      <button class="btn-retirer" type="button" data-retirer="${joueur.index}"
        aria-label="Retirer ${echapperHtml(joueur.nom)}">✕</button>
    </div>`).join("");

  document.querySelectorAll("[data-pas]").forEach((bouton) => {
    bouton.addEventListener("click", () => {
      const joueur = etat.joueurs[Number(bouton.dataset.index)];
      const pas = Number(bouton.dataset.pas);
      joueur.total += pas;
      joueur.manche += pas;
      const index = Number(bouton.dataset.index);
      const enCours = ajoutsEnCours.get(index) || { somme: 0, minuteur: null };
      enCours.somme += pas;
      clearTimeout(enCours.minuteur);
      enCours.minuteur = setTimeout(() => {
        ajoutsEnCours.delete(index);
        afficher();
      }, DELAI_AJOUT_MS);
      ajoutsEnCours.set(index, enCours);
      sauvegarder();
      afficher();
    });
  });
  document.querySelectorAll("[data-retirer]").forEach((bouton) => {
    bouton.addEventListener("click", () => {
      etat.joueurs.splice(Number(bouton.dataset.retirer), 1);
      sauvegarder();
      afficher();
    });
  });

  const gagnants = etat.objectif > 0
    ? tries.filter((j) => j.total >= etat.objectif) : [];
  $("statut").innerHTML = gagnants.length
    ? `<div class="message victoire">Objectif atteint : ${gagnants.map((j) => echapperHtml(j.nom)).join(", ")} !</div>`
    : "";

  $("historique").innerHTML = etat.historique.length ? `
    <h3>Manches terminées</h3>
    <table>
      <tr><th>Joueur</th>${etat.historique.map((_, i) => `<th>M${i + 1}</th>`).join("")}<th>Total</th></tr>
      ${etat.joueurs.map((joueur) => `<tr>
        <td>${echapperHtml(joueur.nom)}</td>
        ${etat.historique.map((manche) => `<td>${manche[joueur.nom] ?? "—"}</td>`).join("")}
        <td><strong>${joueur.total}</strong></td>
      </tr>`).join("")}
    </table>` : "";
}

$("form-ajout").addEventListener("submit", (e) => {
  e.preventDefault();
  const nom = $("nouveau-joueur").value.trim();
  if (!nom) return;
  etat.joueurs.push({ nom, total: 0, manche: 0 });
  $("nouveau-joueur").value = "";
  sauvegarder();
  afficher();
});

$("objectif").addEventListener("change", () => {
  etat.objectif = Math.max(0, Number($("objectif").value) || 0);
  sauvegarder();
  afficher();
});

$("btn-manche").addEventListener("click", () => {
  const manche = {};
  for (const joueur of etat.joueurs) {
    manche[joueur.nom] = joueur.manche;
    joueur.manche = 0;
  }
  etat.historique.push(manche);
  etat.manche++;
  sauvegarder();
  afficher();
});

$("btn-reinitialiser").addEventListener("click", () => {
  if (!confirmationReinitialisation) {
    confirmationReinitialisation = true;
    $("btn-reinitialiser").textContent = "Confirmer la réinitialisation ?";
    setTimeout(() => {
      confirmationReinitialisation = false;
      $("btn-reinitialiser").textContent = "Tout réinitialiser";
    }, 4000);
    return;
  }
  confirmationReinitialisation = false;
  $("btn-reinitialiser").textContent = "Tout réinitialiser";
  for (const joueur of etat.joueurs) { joueur.total = 0; joueur.manche = 0; }
  etat.manche = 1;
  etat.historique = [];
  sauvegarder();
  afficher();
});

afficher();
