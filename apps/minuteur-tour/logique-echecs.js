// Logique pure de l'horloge d'échecs : deux pendules, incrément Fischer,
// chute du drapeau. Le temps est toujours calculé depuis un horodatage,
// jamais décrémenté à chaque tic, pour rester juste même onglet ralenti.
export function nouvelEtatEchecs(cadenceSecondes, incrementSecondes) {
  return {
    cadence: cadenceSecondes * 1000,
    increment: incrementSecondes * 1000,
    restants: [cadenceSecondes * 1000, cadenceSecondes * 1000],
    actif: null, // 0 = Blancs, 1 = Noirs, null = pas commencé ou pause
    debut: null, // horodatage de départ du joueur actif
    coups: [0, 0],
    drapeau: null, // joueur dont le temps est tombé
    enPause: false,
  };
}

export function restantAffiche(etat, joueur, maintenant) {
  let restant = etat.restants[joueur];
  if (etat.actif === joueur && etat.debut !== null) {
    restant -= maintenant - etat.debut;
  }
  return Math.max(0, restant);
}

// Les Noirs appuient pour lancer la pendule des Blancs, comme sur une vraie
// horloge. Renvoie false si la partie a déjà commencé.
export function lancerPartie(etat, maintenant) {
  if (etat.actif !== null || etat.coups[0] + etat.coups[1] > 0 || etat.drapeau !== null) {
    return false;
  }
  etat.actif = 0;
  etat.debut = maintenant;
  etat.enPause = false;
  return true;
}

// Le joueur actif appuie après son coup : son temps est figé, l'incrément
// ajouté, la pendule de l'adversaire démarre. Si son temps est déjà tombé,
// le drapeau tombe et le coup ne compte pas.
export function jouerCoup(etat, joueur, maintenant) {
  if (etat.actif !== joueur || etat.drapeau !== null) return false;
  const restant = restantAffiche(etat, joueur, maintenant);
  if (restant <= 0) {
    etat.restants[joueur] = 0;
    etat.drapeau = joueur;
    etat.actif = null;
    etat.debut = null;
    return false;
  }
  etat.restants[joueur] = restant + etat.increment;
  etat.coups[joueur]++;
  etat.actif = 1 - joueur;
  etat.debut = maintenant;
  return true;
}

export function verifierDrapeau(etat, maintenant) {
  if (etat.actif === null || etat.drapeau !== null) return null;
  if (restantAffiche(etat, etat.actif, maintenant) > 0) return null;
  etat.restants[etat.actif] = 0;
  etat.drapeau = etat.actif;
  etat.actif = null;
  etat.debut = null;
  return etat.drapeau;
}

export function basculerPause(etat, maintenant) {
  if (etat.drapeau !== null) return false;
  if (etat.actif !== null) {
    etat.restants[etat.actif] = restantAffiche(etat, etat.actif, maintenant);
    etat.enPause = true;
    etat.actif = null;
    etat.debut = null;
    return true;
  }
  if (etat.enPause) {
    // Reprendre : c'est au joueur qui avait le trait, déduit des coups joués.
    etat.actif = etat.coups[0] === etat.coups[1] ? 0 : 1;
    etat.debut = maintenant;
    etat.enPause = false;
    return true;
  }
  return false;
}
