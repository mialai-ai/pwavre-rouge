import {
  brancherTheme, brancherInstallation, enregistrerServiceWorker,
  afficherVersion, melanger, echapperHtml,
} from "../../shared/base.js";
import {
  ACTIONS_VISIBLES, ACTIONS_SECRETES, nomAction, tirerActions,
  paireMemeAgence, paireCampsOpposes, cibleAleatoire, calculerResultats,
  creerChoixInformateur,
} from "./logique.js";

brancherTheme();
brancherInstallation();
enregistrerServiceWorker();
afficherVersion();

const $ = (id) => document.getElementById(id);
const lire = (cle, defaut) => {
  try { return JSON.parse(localStorage.getItem(cle)) ?? defaut; }
  catch { return defaut; }
};
const ecrire = (cle, valeur) => localStorage.setItem(cle, JSON.stringify(valeur));

let agents = lire("pwavre-double-agent-agents", []);
let nombreVirus = lire("pwavre-double-agent-virus", 2);
let configActions = {
  visibles: ACTIONS_VISIBLES.map((a) => a.id),
  secretes: ACTIONS_SECRETES.map((a) => a.id),
  ...lire("pwavre-double-agent-actions", {}),
};

let joueurs = [];
let file = [];        // indices restants pour la phase en cours
let phase = "";       // "roles" | "actions" | "votes"
let votes = [];
let voteChoisi = null;
let surSuivantSecret = null;
let secretLu = false;
let choixInformateur = null;

function montrerEcran(id) {
  document.querySelectorAll(".ecran").forEach((e) => e.classList.toggle("actif", e.id === id));
  window.scrollTo({ top: 0 });
}
const agenceLisible = (agence) => (agence === "virus" ? "le VIRUS" : "le Service");

// --- Inscription ----------------------------------------------------------
function bornesVirus() {
  return { min: agents.length >= 5 ? 2 : 1, max: Math.max(1, Math.floor((agents.length - 1) / 2)) };
}

function afficherInscription() {
  $("liste-agents").innerHTML = agents.map((nom, i) => `
    <div class="agent-item"><span class="nom">${echapperHtml(nom)}</span>
      <button type="button" data-retirer="${i}" aria-label="Retirer ${echapperHtml(nom)}">✕</button>
    </div>`).join("") || `<p class="doux">Aucun agent recruté pour le moment.</p>`;
  document.querySelectorAll("[data-retirer]").forEach((bouton) => {
    bouton.addEventListener("click", () => {
      agents.splice(Number(bouton.dataset.retirer), 1);
      ecrire("pwavre-double-agent-agents", agents);
      afficherInscription();
    });
  });
  const { min, max } = bornesVirus();
  nombreVirus = Math.min(max, Math.max(min, nombreVirus));
  $("val-virus").textContent = nombreVirus;
  const pret = agents.length >= 5 && agents.length <= 9;
  $("btn-lancer").disabled = !pret;
  $("aide-inscription").textContent = pret
    ? `Effectif réglementaire : ${agents.length - nombreVirus} agents du Service, ${nombreVirus} du VIRUS.`
    : `Enregistrez ${agents.length < 5 ? "au moins 5" : "au plus 9"} agents pour continuer (${agents.length} pour le moment).`;
}

$("form-agent").addEventListener("submit", (e) => {
  e.preventDefault();
  const nom = $("nouvel-agent").value.trim().toUpperCase();
  if (!nom) return;
  if (agents.includes(nom)) { $("nouvel-agent").value = ""; return; }
  if (agents.length >= 9) return;
  agents.push(nom);
  $("nouvel-agent").value = "";
  ecrire("pwavre-double-agent-agents", agents);
  afficherInscription();
});
$("virus-moins").addEventListener("click", () => {
  nombreVirus--; ecrire("pwavre-double-agent-virus", nombreVirus); afficherInscription();
});
$("virus-plus").addEventListener("click", () => {
  nombreVirus++; ecrire("pwavre-double-agent-virus", nombreVirus); afficherInscription();
});

// --- Configuration des actions -------------------------------------------
function afficherConfigActions() {
  const bloc = (actions, cle) => actions.map((action) => `
    <label class="action-config">
      <input type="checkbox" data-config="${cle}" value="${action.id}"
        ${configActions[cle].includes(action.id) ? "checked" : ""}>
      <span class="nom">${action.nom}</span>
    </label>`).join("");
  $("config-visibles").innerHTML = bloc(ACTIONS_VISIBLES, "visibles");
  $("config-secretes").innerHTML = bloc(ACTIONS_SECRETES, "secretes");
  document.querySelectorAll("[data-config]").forEach((case_) => {
    case_.addEventListener("change", () => {
      const cle = case_.dataset.config;
      configActions[cle] = [...document.querySelectorAll(`[data-config="${cle}"]:checked`)]
        .map((c) => c.value);
      ecrire("pwavre-double-agent-actions", configActions);
    });
  });
}
$("btn-actions-config").addEventListener("click", () => {
  afficherConfigActions();
  montrerEcran("ecran-actions-config");
});
$("btn-actions-ok").addEventListener("click", () => montrerEcran("ecran-inscription"));

// --- Écran secret avec empreinte -----------------------------------------
let minuteurEmpreinte = null;
function brancherEmpreinte(peutLire) {
  const bouton = $("empreinte");
  const enveloppe = $("enveloppe");
  const commencer = (e) => {
    e.preventDefault();
    if (!peutLire()) return;
    minuteurEmpreinte = setTimeout(() => {
      enveloppe.classList.add("decrypte");
      secretLu = true;
      majBoutonSuivant();
    }, 600);
  };
  const finir = () => {
    clearTimeout(minuteurEmpreinte);
    enveloppe.classList.remove("decrypte");
  };
  bouton.onpointerdown = commencer;
  bouton.onpointerup = finir;
  bouton.onpointerleave = finir;
  bouton.onpointercancel = finir;
  bouton.oncontextmenu = (e) => e.preventDefault();
}

function majBoutonSuivant() {
  $("btn-secret-suivant").disabled = !secretLu;
}

function montrerSecret({ progression, titre, html, choix = null, surSuivant }) {
  $("progression-secret").textContent = progression;
  $("titre-secret").textContent = titre;
  $("enveloppe").innerHTML = html;
  $("enveloppe").classList.remove("decrypte");
  secretLu = false;
  surSuivantSecret = surSuivant;
  const zoneChoix = $("zone-choix");
  if (choix) {
    zoneChoix.hidden = false;
    zoneChoix.innerHTML = choix.html;
    choix.brancher();
    brancherEmpreinte(choix.peutLire);
  } else {
    zoneChoix.hidden = true;
    zoneChoix.innerHTML = "";
    brancherEmpreinte(() => true);
  }
  majBoutonSuivant();
  montrerEcran("ecran-secret");
}

$("btn-secret-suivant").addEventListener("click", () => {
  if (surSuivantSecret) surSuivantSecret();
});

// --- Lancement ------------------------------------------------------------
function lancerMission() {
  const indices = melanger(agents.map((_, i) => i));
  const virus = new Set(indices.slice(0, nombreVirus));
  const actions = tirerActions(agents.length, configActions.visibles, configActions.secretes);
  joueurs = agents.map((nom, i) => ({
    nom,
    agence: virus.has(i) ? "virus" : "service",
    agenceDepart: virus.has(i) ? "virus" : "service",
    publique: actions[i].publique,
    secrete: actions[i].secrete,
    effective: actions[i].effective,
    cible: null,
    effetApplique: false,
  }));
  votes = [];
  phase = "roles";
  file = melanger(joueurs.map((_, i) => i));
  etapeRole();
}

$("btn-lancer").addEventListener("click", lancerMission);
$("btn-rejouer").addEventListener("click", lancerMission);
$("btn-modifier-agents").addEventListener("click", () => {
  afficherInscription();
  montrerEcran("ecran-inscription");
});

// --- Phase rôles ----------------------------------------------------------
function etapeRole() {
  if (file.length === 0) {
    phase = "actions";
    file = melanger(joueurs.map((_, i) => i));
    etapeAnnonce();
    return;
  }
  const index = file[0];
  const joueur = joueurs[index];
  const fait = joueurs.length - file.length;
  let html;
  if (joueur.agence === "service") {
    html = `<p>Pour le moment, vous travaillez pour <span class="agence">le Service</span>.</p>
      <p>Il y a <strong>${nombreVirus} agents du VIRUS</strong> parmi vous.
      Pour gagner, faites emprisonner l'un d'eux.</p>`;
  } else {
    const complices = joueurs
      .filter((j, i) => i !== index && j.agence === "virus")
      .map((j) => echapperHtml(j.nom)).join(", ");
    html = `<p>Voici votre rôle machiavélique : vous travaillez pour
      <span class="agence virus">le VIRUS</span>.</p>
      <p>Votre mission : ne pas être découvert, et faire en sorte que le Service
      emprisonne l'un des siens.</p>
      <p><strong>Complices :</strong> ${complices || "aucun"}</p>`;
  }
  montrerSecret({
    progression: `Briefing ${fait + 1} sur ${joueurs.length} · passez le téléphone à ${joueur.nom}`,
    titre: joueur.nom,
    html,
    surSuivant: () => { file.shift(); etapeRole(); },
  });
}

// --- Phase actions --------------------------------------------------------
const ANNONCES = {
  cfs: "doit montrer à un — et un seul — autre agent l'agence pour laquelle il travaille.",
  aph: "a trouvé des preuves montrant qu'au début, deux agents travaillaient pour la même agence.",
  rsd: "a intercepté une transmission avec deux noms : l'un est un agent du VIRUS, l'autre non.",
  ifa: "consulte son informateur et découvre l'agence d'un des autres agents.",
  its: "doit sélectionner deux agents : l'informateur révélera si l'un d'eux est un agent du VIRUS.",
  IFS: "a reçu un dossier secret. Son contenu ne regarde que lui…",
};

function etapeAnnonce() {
  if (file.length === 0) {
    afficherDebat();
    return;
  }
  const index = file[0];
  const joueur = joueurs[index];
  const fait = joueurs.length - file.length;
  $("progression-annonce").textContent =
    `Action ${fait + 1} sur ${joueurs.length} · information publique`;
  $("titre-annonce").textContent = nomAction(joueur.publique);
  $("texte-annonce").innerHTML =
    `<p><strong>${echapperHtml(joueur.nom)}</strong> ${ANNONCES[joueur.publique]}</p>`;
  montrerEcran("ecran-annonce");
}

$("btn-annonce-ok").addEventListener("click", () => etapeActionPrivee(file[0]));

function appliquerEffet(index) {
  const joueur = joueurs[index];
  if (joueur.effetApplique) return;
  joueur.effetApplique = true;
  if (joueur.effective === "rcn" || joueur.effective === "ado") {
    joueur.cible = cibleAleatoire(joueurs.length, index);
  } else if (joueur.effective === "bem") {
    joueur.cible = index;
  } else if (joueur.effective === "agd") {
    joueur.agence = joueur.agence === "virus" ? "service" : "virus";
  }
}

function texteActionPrivee(index) {
  const joueur = joueurs[index];
  const nom = (i) => `<strong>${echapperHtml(joueurs[i].nom)}</strong>`;
  const prefixe = joueur.secrete === "NRM"
    ? `<p>Rien de spécial dans ce dossier… sinon une action à exécuter en secret :
       <strong>${nomAction(joueur.effective)}</strong>.</p>` : "";
  switch (joueur.effective) {
    case "cfs":
      return `${prefixe}<p>Vous travaillez actuellement pour
        <span class="agence ${joueur.agence === "virus" ? "virus" : ""}">${agenceLisible(joueur.agence)}</span>.</p>
        <p>Choisissez un seul agent et montrez-lui cet écran, empreinte maintenue.</p>`;
    case "aph": {
      const paire = paireMemeAgence(joueurs.map((j) => j.agenceDepart));
      return paire
        ? `${prefixe}<p>Vos archives indiquent que ${nom(paire[0])} et ${nom(paire[1])}
           ont commencé leur carrière sous la même bannière.</p>`
        : `${prefixe}<p>Vos archives ne donnent rien d'exploitable.</p>`;
    }
    case "rsd": {
      const paire = paireCampsOpposes(joueurs.map((j) => j.agence));
      return paire
        ? `${prefixe}<p>La transmission lie ${nom(paire[0])} et ${nom(paire[1])} à des camps opposés :
           l'un est du VIRUS, l'autre du Service. À vous de déduire qui est qui.</p>`
        : `${prefixe}<p>La transmission est inexploitable.</p>`;
    }
    case "ifa": {
      const cible = cibleAleatoire(joueurs.length, index);
      return `${prefixe}<p>Info anonyme : ${nom(cible)} travaille pour
        <strong>${agenceLisible(joueurs[cible].agence)}</strong>.</p>`;
    }
    case "rcn":
      return `<p><strong>Rancune.</strong> À partir de maintenant, pour gagner, vous devez
        faire emprisonner ${nom(joueur.cible)}.</p>
        <p>Peu importe qui gagne, Service ou VIRUS : votre unique condition de victoire
        est la chute de votre cible, et vous gagneriez alors seul.</p>`;
    case "ado":
      return `<p><strong>Adoration.</strong> Vous vous éprenez d'amour pour ${nom(joueur.cible)},
        dont le bonheur est la seule chose qui compte.</p>
        <p>Vous gagnez si l'agence de ${nom(joueur.cible)} gagne. Découvrez son camp et aidez-le.</p>`;
    case "bem":
      return `<p><strong>Bouc émissaire.</strong> Vos ordres ont changé : pour gagner,
        vous devez vous faire emprisonner à la fin du tour.</p>
        <p>Si vous y parvenez, vous gagnez seul et sabotez les deux agences.
        Comportez-vous de manière suspecte, sans paraître trop évident.</p>`;
    case "agd":
      return `<p><strong>Agent dormant.</strong> Votre puce sous-cutanée s'est activée :
        vous changez de camp instantanément !</p>
        <p>Votre nouvelle agence : <span class="agence ${joueur.agence === "virus" ? "virus" : ""}">${agenceLisible(joueur.agence)}</span>.</p>
        <p>Ne révélez pas ce revirement.</p>`;
    default:
      return `${prefixe}<p>Rien à signaler.</p>`;
  }
}

function etapeActionPrivee(index) {
  const joueur = joueurs[index];
  appliquerEffet(index);
  const fait = joueurs.length - file.length;
  const surSuivant = () => { file.shift(); etapeAnnonce(); };
  if (joueur.effective === "its") {
    choixInformateur = creerChoixInformateur();
    montrerSecret({
      progression: `Action ${fait + 1} sur ${joueurs.length} · pour ${joueur.nom} seulement`,
      titre: `${joueur.nom} — Informateur secret`,
      html: `<p id="resultat-informateur">Choisissez deux agents, puis maintenez l'empreinte.</p>`,
      choix: {
        html: `<p id="etat-informateur" class="etat-choix" role="status">Choisissez deux agents : dès la paire complète, le choix est définitif.</p>`
          + joueurs.map((autre, i) => i === index ? "" :
            `<button type="button" class="choix-agent" data-choix="${i}" aria-pressed="false">${echapperHtml(autre.nom)}</button>`).join(""),
        peutLire: () => choixInformateur.peutLire(),
        brancher: () => {
          document.querySelectorAll("[data-choix]").forEach((bouton) => {
            bouton.addEventListener("click", () => {
              const i = Number(bouton.dataset.choix);
              if (!choixInformateur.choisir(i)) return;
              const choix = choixInformateur.choix;
              document.querySelectorAll("[data-choix]").forEach((b) => {
                const selectionne = choix.includes(Number(b.dataset.choix));
                b.classList.toggle("choisi", selectionne);
                b.setAttribute("aria-pressed", String(selectionne));
                if (choixInformateur.verrouille) b.disabled = true;
              });
              if (choixInformateur.verrouille) {
                const noms = choix.map((c) => joueurs[c].nom).join(" et ");
                $("etat-informateur").textContent =
                  `🔒 Choix verrouillé : ${noms}. Maintenez l'empreinte pour lire la réponse.`;
                const virus = choix.some((c) => joueurs[c].agence === "virus");
                $("resultat-informateur").innerHTML = virus
                  ? `☣️ <strong>ALERTE :</strong> l'un de ces deux agents est du VIRUS !`
                  : `👁️ <strong>RAS :</strong> ces deux agents sont sains, aucun n'est du VIRUS.`;
              } else {
                $("etat-informateur").textContent = choix.length === 1
                  ? "Plus qu'un agent à choisir : dès la paire complète, le choix est définitif."
                  : "Choisissez deux agents : dès la paire complète, le choix est définitif.";
              }
            });
          });
        },
      },
      surSuivant,
    });
    return;
  }
  montrerSecret({
    progression: `Action ${fait + 1} sur ${joueurs.length} · pour ${joueur.nom} seulement`,
    titre: `${joueur.nom} — ${nomAction(joueur.publique)}`,
    html: texteActionPrivee(index),
    surSuivant,
  });
}

// --- Débat et vote --------------------------------------------------------
function recapActions() {
  return joueurs.map((joueur) => `
    <div class="recap-ligne"><span class="qui">${echapperHtml(joueur.nom)}</span>
      <span>${nomAction(joueur.publique)}</span></div>`).join("");
}

function afficherDebat() {
  $("recap-actions").innerHTML = recapActions();
  montrerEcran("ecran-debat");
}

$("btn-vote").addEventListener("click", () => {
  phase = "votes";
  votes = [];
  etapeVote();
});

function etapeVote() {
  const index = votes.length;
  if (index >= joueurs.length) {
    afficherResultats();
    return;
  }
  voteChoisi = null;
  $("progression-vote").textContent =
    `Vote ${index + 1} sur ${joueurs.length} · passez le téléphone à ${joueurs[index].nom}`;
  $("titre-vote").textContent = `${joueurs[index].nom}, à vous de voter`;
  $("recap-vote").innerHTML = recapActions();
  $("choix-vote").innerHTML = joueurs.map((autre, i) => i === index ? "" :
    `<button type="button" class="choix-agent" data-vote="${i}">${echapperHtml(autre.nom)}</button>`).join("");
  $("btn-vote-ok").disabled = true;
  document.querySelectorAll("[data-vote]").forEach((bouton) => {
    bouton.addEventListener("click", () => {
      voteChoisi = Number(bouton.dataset.vote);
      document.querySelectorAll("[data-vote]").forEach((b) =>
        b.classList.toggle("choisi", Number(b.dataset.vote) === voteChoisi));
      $("btn-vote-ok").disabled = false;
    });
  });
  montrerEcran("ecran-vote");
}

$("btn-vote-ok").addEventListener("click", () => {
  if (voteChoisi === null) return;
  votes.push(voteChoisi);
  etapeVote();
});

// --- Résultats ------------------------------------------------------------
function afficherResultats() {
  const resultats = calculerResultats(joueurs, votes);
  $("explication-resultat").innerHTML =
    `<div class="message ${resultats.agenceGagnante === "service" ? "victoire" : "defaite"}">${echapperHtml(resultats.explication)}</div>`;
  const ligne = (i) => {
    const joueur = joueurs[i];
    const secret = joueur.secrete
      ? ` · dossier : ${nomAction(joueur.secrete)}${joueur.cible != null && joueur.secrete !== "bem"
          ? ` (${echapperHtml(joueurs[joueur.cible].nom)})` : ""}` : "";
    return `<div class="resultat-ligne">
      <span class="qui">${echapperHtml(joueur.nom)}</span>
      <span class="detail">${agenceLisible(joueur.agence)} · ${resultats.comptes[i]} vote${resultats.comptes[i] > 1 ? "s" : ""}${secret}</span>
    </div>`;
  };
  $("gagnants").innerHTML = resultats.gagnants.map(ligne).join("") || `<p class="doux">Personne.</p>`;
  $("perdants").innerHTML = resultats.perdants.map(ligne).join("") || `<p class="doux">Personne.</p>`;
  montrerEcran("ecran-resultats");
}

afficherInscription();
