import {
  brancherTheme, brancherInstallation, enregistrerServiceWorker,
  afficherVersion, echapperHtml,
} from "../../shared/base.js";
import {
  analyserHistoire, nouvelEtatHistoire, avancer, choisir, markdownSur,
} from "./logique-histoire.js";

brancherTheme();
brancherInstallation();
enregistrerServiceWorker();
afficherVersion();

const $ = (id) => document.getElementById(id);
const CLE_SAUVEGARDE = "pwavre-histoire-sauvegarde";
const COULEURS = ["#d92323", "#0b6e99", "#5b21b6", "#15803d", "#b45309", "#be185d"];

let histoire = null;
let etat = nouvelEtatHistoire();
let texteHistoire = "";
let minuteur = null;
let enAttenteDelai = false;

function couleurPersonnage(id) {
  const declare = histoire.personnages[id]?.couleur;
  if (declare) return declare;
  let somme = 0;
  for (const c of id) somme += c.codePointAt(0);
  return COULEURS[somme % COULEURS.length];
}

// Pas de défilement automatique : Miai veut avoir le temps de lire
// (signalé le 2026-12-31). La page ne bouge que sous le doigt du lecteur.

function ajouterSysteme(texte, classe = "msg-systeme") {
  const div = document.createElement("div");
  div.className = classe;
  div.innerHTML = markdownSur(texte);
  $("chat").appendChild(div);
}

function ajouterMessage(evenement) {
  if (!evenement.personnage) {
    ajouterSysteme(evenement.texte);
    return;
  }
  const id = evenement.personnage;
  const perso = histoire.personnages[id] || {
    nom: id.charAt(0).toUpperCase() + id.slice(1),
    cote: id === histoire.utilisateur ? "droite" : "gauche",
  };
  const bloc = document.createElement("div");
  bloc.className = `msg ${perso.cote}`;
  const initiale = perso.nom.replace(/[^a-zA-ZÀ-ÿ0-9]/g, "").charAt(0).toUpperCase() || "?";
  bloc.innerHTML = `
    <span class="avatar" style="background:${couleurPersonnage(id)}" aria-hidden="true">${echapperHtml(initiale)}</span>
    <span class="bulle"><span class="nom">${echapperHtml(perso.nom)}</span>${markdownSur(evenement.texte)}</span>`;
  $("chat").appendChild(bloc);
}

function sauvegarder() {
  try {
    localStorage.setItem(CLE_SAUVEGARDE, JSON.stringify({
      texte: texteHistoire,
      etat: { ...etat, enAttenteChoix: null },
      html: $("chat").innerHTML,
      choixEnCours: etat.enAttenteChoix
        ? { id: etat.enAttenteChoix } : null,
    }));
  } catch { /* stockage plein ou indisponible : la lecture continue */ }
}

function afficherChoix(evenement) {
  const zone = $("choix-zone");
  zone.innerHTML = "";
  evenement.options.forEach((option, index) => {
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.innerHTML = markdownSur(option);
    bouton.addEventListener("click", () => {
      zone.innerHTML = "";
      choisir(etat, index + 1);
      ajouterMessage({
        personnage: histoire.utilisateur || "toi",
        texte: option,
      });
      sauvegarder();
      suite();
    });
    zone.appendChild(bouton);
  });
}

// Les messages arrivent avec un rythme de messagerie ; toucher l'écran
// affiche le suivant tout de suite.
function suite() {
  const evenement = avancer(histoire, etat);
  if (evenement.type === "message") {
    const frappe = document.createElement("div");
    frappe.className = "frappe";
    frappe.textContent = "…";
    $("chat").appendChild(frappe);
      enAttenteDelai = true;
    const delai = Math.min(1400, 350 + evenement.texte.length * 12);
    minuteur = setTimeout(() => {
      frappe.remove();
      enAttenteDelai = false;
      ajouterMessage(evenement);
      sauvegarder();
      suite();
    }, delai);
    $("chat").onclick = () => {
      if (!enAttenteDelai) return;
      clearTimeout(minuteur);
      frappe.remove();
      enAttenteDelai = false;
      ajouterMessage(evenement);
      sauvegarder();
      suite();
    };
  } else if (evenement.type === "chapitre") {
    ajouterSysteme(evenement.nom, "chapitre");
    sauvegarder();
    suite();
  } else if (evenement.type === "choix") {
    sauvegarder();
    afficherChoix(evenement);
  } else if (evenement.type === "erreur") {
    ajouterSysteme(`⚠ ${evenement.message}`);
  } else {
    ajouterSysteme("— Fin —", "chapitre");
    sauvegarder();
  }
}

function demarrer(texte, reprise = null) {
  clearTimeout(minuteur);
  texteHistoire = texte;
  histoire = analyserHistoire(texte);
  $("sous-titre").textContent = histoire.titre;
  document.title = `${histoire.titre} — Histoires`;
  $("choix-zone").innerHTML = "";
  if (reprise) {
    etat = { ...nouvelEtatHistoire(), ...reprise.etat };
    $("chat").innerHTML = reprise.html || "";
    if (etat.fini) return;
    // Reprendre juste avant le bloc du choix en cours, s'il y en avait un.
    // L'ancien code reculait d'une seule ligne : la reprise retombait sur
    // le !! fermant, relu comme un nouveau choix dont les options étaient
    // les lignes suivantes, directives comprises (signalé par Miai le
    // 2027-01-01, capture à l'appui). On retrouve donc la ligne !!<id>
    // qui ouvre le bloc, ce qui répare aussi les anciennes sauvegardes.
    if (reprise.choixEnCours) {
      const ouverture = `!!${reprise.choixEnCours.id}`;
      let debut = typeof etat.debutChoix === "number" ? etat.debutChoix : -1;
      if (debut < 0 || histoire.lignes[debut]?.trim().toLowerCase() !== ouverture) {
        debut = -1;
        for (let i = Math.min(etat.i, histoire.lignes.length - 1); i >= 0; i--) {
          if (histoire.lignes[i].trim().toLowerCase() === ouverture) { debut = i; break; }
        }
      }
      if (debut >= 0) etat.i = debut - 1;
    }
    suite();
  } else {
    etat = nouvelEtatHistoire();
    $("chat").innerHTML = "";
    sauvegarder();
    suite();
  }
}

$("btn-recommencer").addEventListener("click", () => demarrer(texteHistoire));
$("choix-histoire").addEventListener("change", async (e) => {
  if (e.target.value === "importee") return;
  const reponse = await fetch(`./histoires/${e.target.value}`);
  demarrer(await reponse.text());
});
$("btn-importer").addEventListener("click", () => $("fichier-histoire").click());
$("fichier-histoire").addEventListener("change", async (e) => {
  const fichier = e.target.files[0];
  if (!fichier) return;
  $("choix-histoire").value = "importee";
  demarrer(await fichier.text());
  e.target.value = "";
});

async function init() {
  // Histoire 1 archivée le 2026-12-31 à la demande de Miai : ne pas la
  // reprendre depuis l'ancienne sauvegarde de lecture.
  if (!localStorage.getItem("pwavre-histoire-archives-1")) {
    localStorage.removeItem(CLE_SAUVEGARDE);
    localStorage.setItem("pwavre-histoire-archives-1", "1");
  }
  try {
    const sauvegarde = JSON.parse(localStorage.getItem(CLE_SAUVEGARDE));
    if (sauvegarde?.texte) {
      demarrer(sauvegarde.texte, sauvegarde);
      return;
    }
  } catch { /* sauvegarde illisible : on repart sur la démo */ }
  const reponse = await fetch("./histoires/histoire2.mi.md");
  demarrer(await reponse.text());
}

init();
