import {
  brancherTheme, brancherInstallation, enregistrerServiceWorker,
  afficherVersion, melanger,
} from "../../shared/base.js";

brancherTheme();
brancherInstallation();
enregistrerServiceWorker();
afficherVersion();

const $ = (id) => document.getElementById(id);
const FACES = [4, 6, 8, 10, 12, 20, 100];
let nombreDes = 2;
let faces = 6;
let historique = [];

$("faces").innerHTML = FACES.map((f) =>
  `<button type="button" data-faces="${f}" class="${f === faces ? "actif" : ""}">d${f}</button>`
).join("");
document.querySelectorAll("[data-faces]").forEach((bouton) => {
  bouton.addEventListener("click", () => {
    faces = Number(bouton.dataset.faces);
    document.querySelectorAll("[data-faces]").forEach((b) =>
      b.classList.toggle("actif", Number(b.dataset.faces) === faces));
    lancerDes();
  });
});

$("des-moins").addEventListener("click", () => {
  nombreDes = Math.max(1, nombreDes - 1);
  $("val-des").textContent = nombreDes;
  lancerDes();
});
$("des-plus").addEventListener("click", () => {
  nombreDes = Math.min(10, nombreDes + 1);
  $("val-des").textContent = nombreDes;
  lancerDes();
});

const PIPS = { 1: "⚀", 2: "⚁", 3: "⚂", 4: "⚃", 5: "⚄", 6: "⚅" };

function lancerDes() {
  const resultats = Array.from({ length: nombreDes },
    () => 1 + Math.floor(Math.random() * faces));
  $("zone-des").innerHTML = resultats.map((valeur) =>
    `<div class="de roule">${faces === 6 ? PIPS[valeur] : valeur}</div>`).join("");
  const total = resultats.reduce((somme, v) => somme + v, 0);
  $("total-des").textContent = nombreDes > 1 ? `Total : ${total}` : "";
  historique.unshift(`${nombreDes}d${faces} → ${resultats.join(" + ")}${nombreDes > 1 ? ` = ${total}` : ""}`);
  historique = historique.slice(0, 5);
  $("historique-des").innerHTML = historique.join("<br>");
  if (navigator.vibrate) navigator.vibrate(30);
}
$("btn-lancer").addEventListener("click", lancerDes);
lancerDes();

// Pièce
$("btn-piece").addEventListener("click", () => {
  const piece = $("piece");
  piece.classList.remove("roule");
  void piece.offsetWidth; // relance l'animation
  piece.classList.add("roule");
  piece.textContent = Math.random() < 0.5 ? "Pile" : "Face";
  if (navigator.vibrate) navigator.vibrate(30);
});

// Tirage au sort
let restants = null;
const CLE_NOMS = "pwavre-tirage-noms";
$("noms").value = localStorage.getItem(CLE_NOMS) || "";
$("noms").addEventListener("input", () => {
  localStorage.setItem(CLE_NOMS, $("noms").value);
  restants = null;
});

function nomsSaisis() {
  return $("noms").value.split("\n").map((n) => n.trim()).filter(Boolean);
}

$("btn-tirer").addEventListener("click", () => {
  const noms = nomsSaisis();
  if (noms.length === 0) {
    $("resultat-tirage").textContent = "Écris d'abord des noms.";
    return;
  }
  if ($("sans-remise").checked) {
    if (!restants || restants.length === 0) restants = melanger(noms);
    const tire = restants.pop();
    $("resultat-tirage").textContent =
      `${tire}${restants.length ? ` · encore ${restants.length} dans le chapeau` : " · chapeau vide"}`;
  } else {
    $("resultat-tirage").textContent = noms[Math.floor(Math.random() * noms.length)];
  }
  if (navigator.vibrate) navigator.vibrate(30);
});

$("btn-remettre").addEventListener("click", () => {
  restants = null;
  $("resultat-tirage").textContent = "";
});
