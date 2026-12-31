import {
  brancherTheme, brancherInstallation, enregistrerServiceWorker,
  afficherVersion, echapperHtml,
} from "./shared/base.js";

brancherTheme();
brancherInstallation();
enregistrerServiceWorker();
afficherVersion();

let catalogue = [];
let filtre = "tous";

const zone = document.getElementById("catalogue");
const aucun = document.getElementById("aucun-resultat");
const recherche = document.getElementById("recherche");

function normaliser(texte) {
  return texte.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function afficher() {
  const requete = normaliser(recherche.value.trim());
  const visibles = catalogue.filter((appli) => {
    if (filtre !== "tous" && appli.type !== filtre) return false;
    if (!requete) return true;
    return normaliser(`${appli.nom} ${appli.description} ${appli.motsCles}`).includes(requete);
  });
  aucun.hidden = visibles.length > 0;
  zone.innerHTML = `<div class="grille">${visibles.map((appli) => `
    <a class="appli" href="./apps/${appli.slug}/">
      <span class="entete">
        <img src="./apps/${appli.slug}/icon-192.png" alt="">
        <span>
          <h2>${echapperHtml(appli.nom)}</h2>
          <span class="pastille">${appli.type === "jeu" ? "Jeu" : "Compagnon"}</span>
        </span>
      </span>
      <p>${echapperHtml(appli.description)}</p>
      <span class="infos">
        <span class="pastille">${echapperHtml(appli.joueurs)}</span>
        <span class="pastille">${echapperHtml(appli.duree)}</span>
      </span>
      <span class="ouvrir">Ouvrir →</span>
    </a>`).join("")}</div>`;
}

document.querySelectorAll(".filtres button").forEach((bouton) => {
  bouton.addEventListener("click", () => {
    document.querySelectorAll(".filtres button").forEach((b) => b.classList.remove("actif"));
    bouton.classList.add("actif");
    filtre = bouton.dataset.filtre;
    afficher();
  });
});
recherche.addEventListener("input", afficher);

fetch("./apps/catalogue.json")
  .then((reponse) => reponse.json())
  .then((donnees) => { catalogue = donnees; afficher(); })
  .catch(() => { aucun.hidden = false; aucun.textContent = "Catalogue illisible pour le moment."; });
