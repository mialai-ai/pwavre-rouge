// Serpent multijoueur : logique pure, l'hôte fait autorité et diffuse
// l'état aux invités via PeerJS. 2 à 4 serpents, grille 22x22.
export const TAILLE = 22;
export const COULEURS = ["#e11d48", "#2563eb", "#16a34a", "#d97706"];
const DEPARTS = [
  { x: 4, y: 11, direction: { x: 1, y: 0 } },
  { x: 17, y: 11, direction: { x: -1, y: 0 } },
  { x: 11, y: 4, direction: { x: 0, y: 1 } },
  { x: 11, y: 17, direction: { x: 0, y: -1 } },
];

export function nouvelEtat(joueurs) {
  const etat = {
    serpents: joueurs.map((nom, i) => ({
      nom, couleur: COULEURS[i], vivant: true, score: 0,
      direction: { ...DEPARTS[i].direction },
      corps: [0, 1, 2].map((d) => ({
        x: DEPARTS[i].x - DEPARTS[i].direction.x * d,
        y: DEPARTS[i].y - DEPARTS[i].direction.y * d,
      })),
    })),
    pomme: null, termine: false, vainqueur: null,
  };
  placerPomme(etat);
  return etat;
}

export function placerPomme(etat, hasard = Math.random) {
  const occupees = new Set(etat.serpents.flatMap((s) => s.corps.map((c) => `${c.x},${c.y}`)));
  const libres = [];
  for (let x = 0; x < TAILLE; x++) for (let y = 0; y < TAILLE; y++) {
    if (!occupees.has(`${x},${y}`)) libres.push({ x, y });
  }
  etat.pomme = libres[Math.floor(hasard() * libres.length)] || null;
  return etat.pomme;
}

export function tourner(etat, index, direction) {
  const serpent = etat.serpents[index];
  if (!serpent?.vivant) return;
  // Pas de demi-tour direct.
  if (serpent.direction.x === -direction.x && serpent.direction.y === -direction.y) return;
  serpent.directionProchaine = direction;
}

export function avancer(etat, hasard = Math.random) {
  if (etat.termine) return etat;
  for (const serpent of etat.serpents) {
    if (serpent.directionProchaine) {
      serpent.direction = serpent.directionProchaine;
      delete serpent.directionProchaine;
    }
  }
  const tetes = etat.serpents.map((s) => s.vivant
    ? { x: s.corps[0].x + s.direction.x, y: s.corps[0].y + s.direction.y } : null);
  const corpsTous = new Set();
  etat.serpents.forEach((s) => {
    if (!s.vivant) return;
    // La queue se libère sauf si le serpent mange.
    const mange = etat.pomme && tetes[etat.serpents.indexOf(s)]
      && tetes[etat.serpents.indexOf(s)].x === etat.pomme.x
      && tetes[etat.serpents.indexOf(s)].y === etat.pomme.y;
    const segments = mange ? s.corps : s.corps.slice(0, -1);
    segments.forEach((c) => corpsTous.add(`${c.x},${c.y}`));
  });
  let pommeMangee = false;
  etat.serpents.forEach((serpent, i) => {
    if (!serpent.vivant) return;
    const tete = tetes[i];
    const collisionMur = tete.x < 0 || tete.y < 0 || tete.x >= TAILLE || tete.y >= TAILLE;
    const collisionCorps = corpsTous.has(`${tete.x},${tete.y}`);
    const collisionTete = tetes.some((t, j) => j !== i && t && t.x === tete.x && t.y === tete.y);
    if (collisionMur || collisionCorps || collisionTete) {
      serpent.vivant = false;
      return;
    }
    serpent.corps.unshift(tete);
    if (etat.pomme && tete.x === etat.pomme.x && tete.y === etat.pomme.y) {
      serpent.score++; pommeMangee = true;
    } else serpent.corps.pop();
  });
  if (pommeMangee) placerPomme(etat, hasard);
  const vivants = etat.serpents.filter((s) => s.vivant);
  if (etat.serpents.length > 1 && vivants.length <= 1) {
    etat.termine = true;
    etat.vainqueur = vivants[0]?.nom || null;
  }
  if (etat.serpents.length === 1 && vivants.length === 0) {
    etat.termine = true;
    etat.vainqueur = null;
  }
  return etat;
}
