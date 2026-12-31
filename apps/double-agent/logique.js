// Logique pure de Double Agent, reprise du dossier ag3 de Mots Infiltrés
// (voir docs/CREDITS.md). Testée par tests/double-agent.test.mjs.

export const ACTIONS_VISIBLES = [
  { id: "cfs", nom: "Confession" },
  { id: "aph", nom: "Anciennes photographies" },
  { id: "rsd", nom: "Renseignements danois" },
  { id: "ifa", nom: "Info anonyme" },
  { id: "its", nom: "Informateur secret" },
  { id: "IFS", nom: "Dossier secret" },
];

export const ACTIONS_SECRETES = [
  { id: "rcn", nom: "Rancune" },
  { id: "ado", nom: "Adoration" },
  { id: "bem", nom: "Bouc émissaire" },
  { id: "agd", nom: "Agent dormant" },
  { id: "NRM", nom: "Rien de spécial" },
];

export const nomAction = (id) =>
  [...ACTIONS_VISIBLES, ...ACTIONS_SECRETES].find((a) => a.id === id)?.nom || id;

function melangerAvec(tableau, alea) {
  const copie = [...tableau];
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(alea() * (i + 1));
    [copie[i], copie[j]] = [copie[j], copie[i]];
  }
  return copie;
}

// Tire une action publique par joueur, sans remise dans le paquet visible
// (reconstitué quand il est vide). Un Dossier secret tire en plus une action
// secrète ; « Rien de spécial » retire une action visible, exécutée en secret.
export function tirerActions(nombreJoueurs, visiblesActives, secretesActives, alea = Math.random) {
  const visibles = visiblesActives.length ? visiblesActives : ACTIONS_VISIBLES.map((a) => a.id);
  const secretes = secretesActives.length ? secretesActives : ACTIONS_SECRETES.map((a) => a.id);
  let paquetVisible = [];
  let paquetSecret = [];
  const tirerVisible = (sansDossier = false) => {
    if (paquetVisible.length === 0) {
      paquetVisible = melangerAvec(
        sansDossier ? visibles.filter((id) => id !== "IFS") : visibles, alea);
      if (paquetVisible.length === 0) paquetVisible = ["cfs"];
    }
    return paquetVisible.pop();
  };
  const tirerSecrete = () => {
    if (paquetSecret.length === 0) paquetSecret = melangerAvec(secretes, alea);
    return paquetSecret.pop();
  };
  return Array.from({ length: nombreJoueurs }, () => {
    const publique = tirerVisible();
    if (publique !== "IFS") return { publique, secrete: null, effective: publique };
    const secrete = tirerSecrete();
    const effective = secrete === "NRM" ? tirerVisible(true) : secrete;
    return { publique, secrete, effective };
  });
}

export function paireMemeAgence(agences, alea = Math.random) {
  const paires = [];
  for (let i = 0; i < agences.length; i++) {
    for (let j = i + 1; j < agences.length; j++) {
      if (agences[i] === agences[j]) paires.push([i, j]);
    }
  }
  return paires.length ? paires[Math.floor(alea() * paires.length)] : null;
}

export function paireCampsOpposes(agences, alea = Math.random) {
  const paires = [];
  for (let i = 0; i < agences.length; i++) {
    for (let j = i + 1; j < agences.length; j++) {
      if (agences[i] !== agences[j]) paires.push([i, j]);
    }
  }
  return paires.length ? paires[Math.floor(alea() * paires.length)] : null;
}

// Informateur secret : on peut ajuster sa sélection tant qu'un seul agent
// est choisi, mais dès que la paire est complète le choix est définitif et
// verrouillé — impossible de désélectionner ou de changer de paire, même
// après avoir lu la réponse, jusqu'à la mission suivante.
export function creerChoixInformateur() {
  let choix = [];
  let verrouille = false;
  return {
    get choix() { return [...choix]; },
    get verrouille() { return verrouille; },
    peutLire: () => verrouille,
    choisir(index) {
      if (verrouille) return false;
      if (choix.includes(index)) {
        choix = choix.filter((c) => c !== index);
      } else if (choix.length < 2) {
        choix.push(index);
      } else {
        return false;
      }
      if (choix.length === 2) verrouille = true;
      return true;
    },
  };
}

export function cibleAleatoire(nombreJoueurs, exclure, alea = Math.random) {
  const candidats = Array.from({ length: nombreJoueurs }, (_, i) => i)
    .filter((i) => i !== exclure);
  return candidats[Math.floor(alea() * candidats.length)];
}

// joueurs : [{ nom, agence: "service"|"virus", actionSecrete, cible }]
// votes : un indice de joueur voté par joueur, dans l'ordre des joueurs.
export function calculerResultats(joueurs, votes) {
  const comptes = joueurs.map(() => 0);
  for (const vote of votes) {
    if (Number.isInteger(vote) && comptes[vote] !== undefined) comptes[vote]++;
  }
  const maximum = Math.max(...comptes, 0);
  const enTete = comptes.flatMap((compte, i) => (compte === maximum && maximum > 0 ? [i] : []));
  const egalite = enTete.length !== 1;
  const emprisonne = egalite ? null : enTete[0];

  // Victoire en solo : Rancune ou Bouc émissaire dont la cible est emprisonnée.
  const solos = egalite ? [] : joueurs.flatMap((joueur, i) =>
    ((joueur.actionSecrete === "rcn" || joueur.actionSecrete === "bem")
      && joueur.cible === emprisonne) ? [i] : []);

  let agenceGagnante = null;
  let explication;
  if (solos.length) {
    explication = `${joueurs[emprisonne].nom} est emprisonné : victoire en solo de `
      + `${solos.map((i) => joueurs[i].nom).join(", ")} !`;
  } else if (egalite) {
    agenceGagnante = "virus";
    explication = "Égalité des votes : personne n'est emprisonné, le VIRUS gagne.";
  } else if (joueurs[emprisonne].agence === "virus") {
    agenceGagnante = "service";
    explication = `${joueurs[emprisonne].nom}, agent du VIRUS, est emprisonné : le Service gagne.`;
  } else {
    agenceGagnante = "virus";
    explication = `${joueurs[emprisonne].nom}, agent du Service, est emprisonné : le VIRUS gagne.`;
  }

  const gagnants = joueurs.flatMap((joueur, i) => {
    if (solos.length) return solos.includes(i) ? [i] : [];
    // Adoration : on gagne si l'agence de l'agent adoré gagne.
    const agence = joueur.actionSecrete === "ado" && joueur.cible != null
      ? joueurs[joueur.cible].agence : joueur.agence;
    return agence === agenceGagnante ? [i] : [];
  });
  const perdants = joueurs.flatMap((_, i) => (gagnants.includes(i) ? [] : [i]));
  return { comptes, emprisonne, egalite, agenceGagnante, gagnants, perdants, explication };
}
