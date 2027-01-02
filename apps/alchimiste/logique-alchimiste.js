// Alchimiste : combiner deux éléments pour en découvrir de nouveaux,
// dans l'esprit du jeu cité par Miai (com.vayunmathur.games.alchemist).
// Aucun contenu n'est généré ici : les éléments, leurs SVG et les
// combinaisons viennent d'un pack JSON importé (voir le prompt DeepSeek
// dans docs/PROMPT-DEEPSEEK-ALCHIMISTE.md). Seuls les quatre éléments de
// base du genre sont fournis, sans aucune combinaison.
export const PACK_BASE = {
  nom: "Base",
  elements: [
    { id: "eau", nom: "Eau", emoji: "💧" },
    { id: "feu", nom: "Feu", emoji: "🔥" },
    { id: "terre", nom: "Terre", emoji: "🌍" },
    { id: "air", nom: "Air", emoji: "💨" },
  ],
  combinaisons: {},
  depart: ["eau", "feu", "terre", "air"],
};

export function cleCombinaison(a, b) {
  return [a, b].sort().join("+");
}

export function validerPack(brut) {
  if (!brut || !Array.isArray(brut.elements)) {
    return { ok: false, erreur: "Pack sans liste d'éléments." };
  }
  const elements = new Map();
  for (const e of brut.elements) {
    if (!e?.id || !e?.nom) return { ok: false, erreur: "Élément sans id ou sans nom." };
    if (elements.has(e.id)) return { ok: false, erreur: `Élément en double : ${e.id}` };
    elements.set(e.id, {
      id: String(e.id), nom: String(e.nom),
      emoji: typeof e.emoji === "string" ? e.emoji : "",
      // SVG accepté seulement en balise <svg> sans script ni lien externe ;
      // il est de toute façon rendu comme image, jamais injecté en HTML.
      svg: typeof e.svg === "string" && e.svg.trim().startsWith("<svg")
        && !/<script|on\w+\s*=|href\s*=/i.test(e.svg) ? e.svg : "",
    });
  }
  const combinaisons = {};
  for (const [cle, resultat] of Object.entries(brut.combinaisons || {})) {
    const [a, b] = cle.split("+");
    if (!elements.has(a) || !elements.has(b) || !elements.has(resultat)) {
      return { ok: false, erreur: `Combinaison inconnue : ${cle} -> ${resultat}` };
    }
    combinaisons[cleCombinaison(a, b)] = resultat;
  }
  const depart = (Array.isArray(brut.depart) ? brut.depart : [])
    .filter((id) => elements.has(id));
  if (!depart.length) return { ok: false, erreur: "Aucun élément de départ valide." };
  return {
    ok: true,
    pack: { nom: String(brut.nom || "Pack importé"), elements, combinaisons, depart },
  };
}

export function combiner(pack, a, b) {
  return pack.combinaisons[cleCombinaison(a, b)] || null;
}

export function progression(pack, decouverts) {
  return { decouverts: decouverts.size, total: pack.elements.size };
}
