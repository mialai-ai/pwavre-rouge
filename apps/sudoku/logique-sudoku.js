// Sudoku : génération de grilles à solution unique, résolution, conflits.
// Référence citée par Miai : Libre Sudoku (com.kaajjo.libresudoku), repris
// en esprit, code original.
export const DIFFICULTES = {
  facile: { nom: "Facile", indices: 40 },
  moyen: { nom: "Moyen", indices: 32 },
  difficile: { nom: "Difficile", indices: 26 },
  expert: { nom: "Expert", indices: 22 },
};

function melanger(tableau, hasard = Math.random) {
  const t = [...tableau];
  for (let i = t.length - 1; i > 0; i--) {
    const j = Math.floor(hasard() * (i + 1));
    [t[i], t[j]] = [t[j], t[i]];
  }
  return t;
}

export function candidats(grille, index) {
  if (grille[index]) return [];
  const ligne = Math.floor(index / 9), colonne = index % 9;
  const utilises = new Set();
  for (let i = 0; i < 9; i++) {
    utilises.add(grille[ligne * 9 + i]);
    utilises.add(grille[i * 9 + colonne]);
    utilises.add(grille[(Math.floor(ligne / 3) * 3 + Math.floor(i / 3)) * 9
      + Math.floor(colonne / 3) * 3 + (i % 3)]);
  }
  return [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((n) => !utilises.has(n));
}

export function compterSolutions(grille, limite = 2) {
  const g = [...grille];
  let compte = 0;
  function chercher() {
    if (compte >= limite) return;
    let meilleur = -1, options = null;
    for (let i = 0; i < 81; i++) {
      if (g[i]) continue;
      const c = candidats(g, i);
      if (c.length === 0) return;
      if (!options || c.length < options.length) { meilleur = i; options = c; if (c.length === 1) break; }
    }
    if (meilleur === -1) { compte++; return; }
    for (const n of options) {
      g[meilleur] = n; chercher(); g[meilleur] = 0;
      if (compte >= limite) return;
    }
  }
  chercher();
  return compte;
}

export function resoudre(grille) {
  const g = [...grille];
  function chercher() {
    let meilleur = -1, options = null;
    for (let i = 0; i < 81; i++) {
      if (g[i]) continue;
      const c = candidats(g, i);
      if (c.length === 0) return false;
      if (!options || c.length < options.length) { meilleur = i; options = c; if (c.length === 1) break; }
    }
    if (meilleur === -1) return true;
    for (const n of options) {
      g[meilleur] = n;
      if (chercher()) return true;
      g[meilleur] = 0;
    }
    return false;
  }
  return chercher() ? g : null;
}

export function genererGrilleComplete(hasard = Math.random) {
  const g = Array(81).fill(0);
  function remplir(index) {
    if (index === 81) return true;
    for (const n of melanger([1, 2, 3, 4, 5, 6, 7, 8, 9], hasard)) {
      if (candidats(g, index).includes(n)) {
        g[index] = n;
        if (remplir(index + 1)) return true;
        g[index] = 0;
      }
    }
    return false;
  }
  remplir(0);
  return g;
}

export function genererPartie(difficulte = "moyen", hasard = Math.random) {
  const solution = genererGrilleComplete(hasard);
  const grille = [...solution];
  const cible = DIFFICULTES[difficulte]?.indices ?? 32;
  let restants = 81;
  for (const index of melanger([...Array(81).keys()], hasard)) {
    if (restants <= cible) break;
    const sauvegarde = grille[index];
    grille[index] = 0;
    if (compterSolutions(grille, 2) !== 1) grille[index] = sauvegarde;
    else restants--;
  }
  return { grille, solution, indices: restants };
}

export function conflits(grille) {
  const marques = new Set();
  const groupes = [];
  for (let i = 0; i < 9; i++) {
    groupes.push([...Array(9).keys()].map((j) => i * 9 + j));
    groupes.push([...Array(9).keys()].map((j) => j * 9 + i));
    groupes.push([...Array(9).keys()].map((j) =>
      (Math.floor(i / 3) * 3 + Math.floor(j / 3)) * 9 + (i % 3) * 3 + (j % 3)));
  }
  for (const groupe of groupes) {
    const vus = new Map();
    for (const index of groupe) {
      const valeur = grille[index];
      if (!valeur) continue;
      if (vus.has(valeur)) { marques.add(index); marques.add(vus.get(valeur)); }
      else vus.set(valeur, index);
    }
  }
  return marques;
}

export function estComplete(grille, solution) {
  return grille.every((valeur, i) => valeur === solution[i]);
}
