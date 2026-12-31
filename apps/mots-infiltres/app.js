import {
  brancherTheme, brancherInstallation, enregistrerServiceWorker,
  afficherVersion, melanger, echapperHtml,
} from "../../shared/base.js";

brancherTheme();
brancherInstallation();
enregistrerServiceWorker();
afficherVersion();

// Listes reprises du projet Mots Infiltrés d'origine (voir docs/CREDITS.md).
const LISTES = [
  { id: "divers", nom: "Divers thèmes (vérifiée)", fichier: "data/divers.csv" },
  { id: "nature", nom: "Nature", fichier: "data/nature.csv" },
  { id: "cuisine", nom: "Cuisine", fichier: "data/cuisine.csv" },
  { id: "maison", nom: "Maison", fichier: "data/maison.csv" },
  { id: "loisirs", nom: "Loisirs", fichier: "data/loisirs.csv" },
  { id: "voyage", nom: "Voyage", fichier: "data/voyage.csv" },
  { id: "corps", nom: "Corps", fichier: "data/corps.csv" },
  { id: "metiers", nom: "Métiers", fichier: "data/metiers.csv" },
  { id: "vetements", nom: "Vêtements", fichier: "data/vetements.csv" },
  { id: "technologie", nom: "Technologie", fichier: "data/technologie.csv" },
  { id: "sentiments", nom: "Sentiments", fichier: "data/sentiments.csv" },
  { id: "prepa-maths", nom: "Prépa Maths", fichier: "data/prepa-maths.csv" },
  { id: "english", nom: "English", fichier: "data/english.csv" },
  { id: "alphabet-grec", nom: "Alphabet grec", fichier: "data/alphabet-grec.csv" },
];

const lire = (cle, defaut) => {
  try { return JSON.parse(localStorage.getItem(cle)) ?? defaut; }
  catch { return defaut; }
};
const ecrire = (cle, valeur) => localStorage.setItem(cle, JSON.stringify(valeur));

let config = { joueurs: 4, infiltres: 1, vides: 1, ...lire("pwavre-infiltres-config", {}) };
let listesChoisies = lire("pwavre-infiltres-listes", ["divers"]);
let pseudosSauvegardes = lire("pwavre-infiltres-pseudos", []);
let groupesParListe = new Map(); // id -> [[mot, mot, ...], ...]
let joueurs = [];
let indexPassage = 0;
let mots = { civil: "", infiltre: "" };
let partieTerminee = false;
let confirmationElimination = -1;

const $ = (id) => document.getElementById(id);

function montrerEcran(id) {
  document.querySelectorAll(".ecran").forEach((e) => e.classList.toggle("actif", e.id === id));
  window.scrollTo({ top: 0 });
}

// --- Réglages -------------------------------------------------------------
const BORNES = { joueurs: [3, 20], infiltres: [1, 10], vides: [0, 10] };

function afficherConfig() {
  $("val-joueurs").textContent = config.joueurs;
  $("val-infiltres").textContent = config.infiltres;
  $("val-vides").textContent = config.vides;
  const civils = config.joueurs - config.infiltres - config.vides;
  $("resume-roles").textContent =
    `${civils} civil${civils > 1 ? "s" : ""}, ${config.infiltres} infiltré${config.infiltres > 1 ? "s" : ""}` +
    (config.vides ? `, ${config.vides} M.∅` : "") + ".";
  const erreur = $("erreur-reglages");
  if (civils < 1) {
    erreur.textContent = "Trop d'infiltrés et de M.∅ : il faut au moins un civil.";
    erreur.hidden = false;
    $("btn-commencer").disabled = true;
  } else {
    erreur.hidden = true;
    $("btn-commencer").disabled = false;
  }
}

document.querySelectorAll("[data-reglage]").forEach((bouton) => {
  bouton.addEventListener("click", () => {
    const cle = bouton.dataset.reglage;
    const [min, max] = BORNES[cle];
    config[cle] = Math.min(max, Math.max(min, config[cle] + Number(bouton.dataset.pas)));
    ecrire("pwavre-infiltres-config", config);
    afficherConfig();
  });
});

// --- Listes de mots -------------------------------------------------------
async function chargerListes() {
  await Promise.all(LISTES.map(async (liste) => {
    try {
      const reponse = await fetch(liste.fichier);
      const texte = await reponse.text();
      const groupes = texte.split("\n")
        .map((ligne) => ligne.split(",").map((m) => m.trim()).filter(Boolean))
        .filter((groupe) => groupe.length >= 2);
      groupesParListe.set(liste.id, groupes);
    } catch {
      groupesParListe.set(liste.id, []);
    }
  }));
  afficherListes();
}

function afficherListes() {
  $("listes-mots").innerHTML = LISTES.map((liste) => {
    const groupes = groupesParListe.get(liste.id);
    const compte = groupes ? `${groupes.length} groupe${groupes.length > 1 ? "s" : ""} de mots` : "…";
    return `<label class="liste-mot">
      <input type="checkbox" value="${liste.id}" ${listesChoisies.includes(liste.id) ? "checked" : ""}>
      <span class="nom">${echapperHtml(liste.nom)}</span>
      <span class="doux">${compte}</span>
    </label>`;
  }).join("");
  document.querySelectorAll("#listes-mots input").forEach((case_) => {
    case_.addEventListener("change", () => {
      listesChoisies = [...document.querySelectorAll("#listes-mots input:checked")]
        .map((c) => c.value);
      if (listesChoisies.length === 0) {
        listesChoisies = ["divers"];
        afficherListes();
      }
      ecrire("pwavre-infiltres-listes", listesChoisies);
    });
  });
}

$("btn-listes").addEventListener("click", () => montrerEcran("ecran-listes"));
$("btn-listes-ok").addEventListener("click", () => montrerEcran("ecran-reglages"));

// --- Lancement d'une manche ----------------------------------------------
function choisirMots() {
  const groupes = [];
  const vus = new Set();
  for (const id of listesChoisies) {
    for (const groupe of groupesParListe.get(id) || []) {
      const cle = groupe.join("|").toLowerCase();
      if (!vus.has(cle)) { vus.add(cle); groupes.push(groupe); }
    }
  }
  if (groupes.length === 0) return { civil: "Soleil", infiltre: "Lune" };
  const dernierMot = localStorage.getItem("pwavre-infiltres-dernier-mot");
  let choix = null;
  for (let essai = 0; essai < 25 && !choix; essai++) {
    const groupe = groupes[Math.floor(Math.random() * groupes.length)];
    const [a, b] = melanger(groupe).slice(0, 2);
    if (a !== dernierMot || essai === 24) choix = { civil: a, infiltre: b };
  }
  localStorage.setItem("pwavre-infiltres-dernier-mot", choix.civil);
  return choix;
}

function lancerManche(garderPseudos) {
  mots = choisirMots();
  const roles = [];
  for (let i = 0; i < config.infiltres; i++) roles.push({ type: "INFILTRÉ", mot: mots.infiltre });
  for (let i = 0; i < config.vides; i++) roles.push({ type: "M.∅", mot: "Vous n'avez pas de mot !" });
  while (roles.length < config.joueurs) roles.push({ type: "CIVIL", mot: mots.civil });
  joueurs = melanger(roles).map((role, i) => ({
    ...role,
    nom: garderPseudos ? (joueurs[i]?.nom || pseudosSauvegardes[i] || "") : (pseudosSauvegardes[i] || ""),
    vivant: true,
  }));
  partieTerminee = false;
  confirmationElimination = -1;
  indexPassage = 0;
  preparerPassage(garderPseudos);
  montrerEcran("ecran-passage");
}

$("btn-commencer").addEventListener("click", () => lancerManche(false));

// --- Passage du téléphone -------------------------------------------------
function preparerPassage(sauterPseudo) {
  const joueur = joueurs[indexPassage];
  $("progression-passage").textContent = `Joueur ${indexPassage + 1} sur ${joueurs.length}`;
  $("zone-mot").hidden = true;
  $("btn-suivant").hidden = true;
  const boite = $("boite-secrete");
  boite.classList.remove("revele");
  boite.textContent = "Touche pour voir ton mot";
  if (sauterPseudo && joueur.nom) {
    $("titre-passage").textContent = `${joueur.nom}, à toi de regarder`;
    $("zone-pseudo").hidden = true;
    $("zone-mot").hidden = false;
  } else {
    $("titre-passage").textContent = `Pseudo du joueur ${indexPassage + 1}`;
    $("zone-pseudo").hidden = false;
    $("pseudo").value = joueur.nom || "";
    $("pseudo").focus();
  }
}

function validerPseudo() {
  const nom = $("pseudo").value.trim();
  if (!nom) { $("pseudo").focus(); return; }
  joueurs[indexPassage].nom = nom;
  pseudosSauvegardes[indexPassage] = nom;
  ecrire("pwavre-infiltres-pseudos", pseudosSauvegardes);
  $("titre-passage").textContent = `${nom}, regarde ton mot`;
  $("zone-pseudo").hidden = true;
  $("zone-mot").hidden = false;
}

$("btn-pseudo").addEventListener("click", validerPseudo);
$("pseudo").addEventListener("keydown", (e) => { if (e.key === "Enter") validerPseudo(); });

$("boite-secrete").addEventListener("click", () => {
  const boite = $("boite-secrete");
  boite.textContent = joueurs[indexPassage].mot;
  boite.classList.add("revele");
  $("btn-suivant").hidden = false;
  $("btn-suivant").textContent = indexPassage + 1 < joueurs.length
    ? "J'ai vu, passer au suivant" : "J'ai vu, commencer la partie";
});

$("btn-suivant").addEventListener("click", () => {
  indexPassage++;
  if (indexPassage < joueurs.length) preparerPassage(Boolean(joueurs[indexPassage].nom) && pseudosConnus());
  else demarrerPartie();
});

function pseudosConnus() {
  // Manche suivante : tous les pseudos sont déjà connus, on saute la saisie.
  return joueurs.every((j) => j.nom);
}

$("btn-abandonner-passage").addEventListener("click", () => montrerEcran("ecran-reglages"));

// --- Partie ---------------------------------------------------------------
function demarrerPartie() {
  montrerEcran("ecran-partie");
  $("statut-partie").innerHTML = "";
  $("zone-devinette").hidden = true;
  $("btn-manche-suivante").hidden = true;
  const candidats = joueurs.filter((j) => j.type !== "M.∅");
  const premier = candidats[Math.floor(Math.random() * candidats.length)];
  $("premier-parler").textContent = premier ? premier.nom : "-";
  if (premier) {
    const depart = joueurs.indexOf(premier);
    const ordre = [...joueurs.slice(depart), ...joueurs.slice(0, depart)].map((j) => j.nom);
    $("ordre-parole").textContent = `Ordre de parole : ${ordre.join(" → ")}`;
  }
  afficherJoueurs();
}

function afficherJoueurs() {
  $("liste-joueurs").innerHTML = joueurs.map((joueur, i) => `
    <div class="joueur ${joueur.vivant ? "" : "elimine"}">
      <span class="nom">${echapperHtml(joueur.nom)}</span>
      ${joueur.vivant ? "" : `<span class="role">${joueur.type}</span>`}
      ${joueur.vivant && !partieTerminee
        ? `<button class="btn-eliminer ${confirmationElimination === i ? "confirmer" : ""}"
             type="button" data-eliminer="${i}">
             ${confirmationElimination === i ? "Confirmer ?" : "Éliminer"}</button>`
        : ""}
    </div>`).join("");
  document.querySelectorAll("[data-eliminer]").forEach((bouton) => {
    bouton.addEventListener("click", () => eliminer(Number(bouton.dataset.eliminer)));
  });
}

function eliminer(index) {
  if (confirmationElimination !== index) {
    confirmationElimination = index;
    afficherJoueurs();
    return;
  }
  confirmationElimination = -1;
  const joueur = joueurs[index];
  joueur.vivant = false;
  if (joueur.type === "M.∅" && !partieTerminee) {
    $("zone-devinette").hidden = false;
    $("devinette").value = "";
    $("devinette").focus();
  }
  afficherJoueurs();
  verifierFin();
}

function terminer(message, victoire) {
  partieTerminee = true;
  $("statut-partie").innerHTML =
    `<div class="message ${victoire ? "victoire" : "defaite"}">${message}</div>`;
  $("btn-manche-suivante").hidden = false;
  afficherJoueurs();
}

function verifierFin() {
  if (partieTerminee) return;
  const vivants = joueurs.filter((j) => j.vivant);
  const civils = vivants.filter((j) => j.type === "CIVIL").length;
  const infiltres = vivants.filter((j) => j.type === "INFILTRÉ").length;
  const vides = vivants.filter((j) => j.type === "M.∅").length;
  if (infiltres === 0 && vides === 0) {
    terminer(`Tous les intrus sont éliminés ! VICTOIRE des civils. Le mot était « ${echapperHtml(mots.civil)} ».`, true);
  } else if (civils === 0) {
    terminer(`Il ne reste aucun civil ! VICTOIRE des intrus. Le mot des civils était « ${echapperHtml(mots.civil)} ».`, false);
  } else if (infiltres >= civils) {
    terminer(`Les infiltrés sont aussi nombreux que les civils ! VICTOIRE des infiltrés. Leur mot était « ${echapperHtml(mots.infiltre)} », celui des civils « ${echapperHtml(mots.civil)} ».`, false);
  }
}

$("btn-devinette").addEventListener("click", () => {
  const simplifier = (texte) => texte.trim().toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[esx]+$/, "");
  $("zone-devinette").hidden = true;
  if (simplifier($("devinette").value) === simplifier(mots.civil)) {
    terminer(`M.∅ a trouvé le mot (${echapperHtml(mots.civil)}) ! VICTOIRE de M.∅.`, false);
  } else {
    $("statut-partie").innerHTML =
      `<div class="message defaite">Faux ! L'élimination de M.∅ est confirmée.</div>`;
    verifierFin();
  }
});

$("btn-manche-suivante").addEventListener("click", () => lancerManche(true));
$("btn-nouvelle-partie").addEventListener("click", () => montrerEcran("ecran-reglages"));

afficherConfig();
chargerListes();
