// Moteur d'histoire StoryMi, repris du moteur de MialaProg
// (dépôt MialaProg/StoryMi, fichiers hors dossier data,
// réutilisables avec mention dans les crédits) et amélioré :
// - commentaires // et lignes vides ignorés (l'original les affichait) ;
// - personnage inconnu toléré au lieu d'un plantage ;
// - étiquette manquante ou boucle de sauts : erreur claire, pas de blocage ;
// - variables : :definir, :ajouter, :si avec comparaisons, {variable}
//   dans les textes, en plus des choix :if d'origine ;
// - en-tête déclaratif ::titre, ::perso, ::utilisateur, ::chapitre, pour
//   qu'une histoire tienne en un seul fichier .mi.md importable ;
// - fin d'histoire explicite (:fin ou fin du fichier), jamais d'attente
//   infinie comme la boucle d'origine.
// Format compatible avec les histoires StoryMi existantes (::init, !Nom,
// !!choix, :if:choix:valeur:etiquette, :goto:etiquette, .etiquette).

export function analyserHistoire(texte) {
  const lignes = String(texte).replace(/\r\n?/g, "\n").split("\n");
  const etiquettes = {};
  const personnages = {};
  let titre = "Histoire sans titre";
  let utilisateur = null;
  lignes.forEach((brute, i) => {
    const ligne = brute.trim();
    if (ligne.startsWith(".") && !ligne.startsWith("..")) {
      etiquettes[ligne.slice(1).trim().toLowerCase()] = i;
    }
    if (ligne.toLowerCase().startsWith("::titre")) {
      titre = ligne.slice(7).trim() || titre;
    }
    if (ligne.toLowerCase().startsWith("::perso")) {
      const [nom, cote, couleur] = ligne.slice(7).split(";").map((s) => s?.trim());
      if (nom) {
        personnages[nom.toLowerCase()] = {
          nom,
          cote: cote === "droite" ? "droite" : "gauche",
          couleur: /^#[0-9a-f]{6}$/i.test(couleur || "") ? couleur : null,
        };
      }
    }
    if (ligne.toLowerCase().startsWith("::utilisateur")) {
      utilisateur = ligne.slice(13).trim().toLowerCase() || null;
    }
  });
  return { lignes, etiquettes, personnages, titre, utilisateur };
}

export function nouvelEtatHistoire() {
  return {
    i: -1,
    choix: {},
    variables: {},
    personnage: null, // null = message système
    chapitre: null,
    fini: false,
    enAttenteChoix: null,
  };
}

function interpoler(texte, etat) {
  return texte.replace(/\{([a-zA-Z0-9_-]+)\}/g, (_, nom) =>
    etat.variables[nom.toLowerCase()] ?? etat.choix[nom.toLowerCase()] ?? "");
}

function comparer(gauche, operateur, droite) {
  const gNum = Number(gauche);
  const dNum = Number(droite);
  const numerique = gauche !== "" && droite !== "" && !Number.isNaN(gNum) && !Number.isNaN(dNum);
  const g = numerique ? gNum : String(gauche ?? "");
  const d = numerique ? dNum : String(droite ?? "");
  switch (operateur) {
    case "=": case "==": return g === d;
    case "!=": return g !== d;
    case ">": return g > d;
    case "<": return g < d;
    case ">=": return g >= d;
    case "<=": return g <= d;
    default: return false;
  }
}

// Avance jusqu'au prochain événement visible : message, choix ou fin.
// Renvoie { type: "message", personnage, texte },
// { type: "choix", id, options }, { type: "chapitre", nom } (à afficher
// puis rappeler avancer), { type: "fin" } ou { type: "erreur", message }.
export function avancer(histoire, etat) {
  if (etat.fini) return { type: "fin" };
  let garde = 0;
  while (true) {
    if (++garde > 10000) {
      etat.fini = true;
      return { type: "erreur", message: "Boucle de sauts détectée dans l'histoire." };
    }
    etat.i++;
    if (etat.i >= histoire.lignes.length) {
      etat.fini = true;
      return { type: "fin" };
    }
    const ligne = histoire.lignes[etat.i].trim();
    if (!ligne || ligne.startsWith("//")) continue;

    if (ligne.startsWith("!!")) {
      const id = ligne.slice(2).trim().toLowerCase() || `choix-${etat.i}`;
      const options = [];
      while (etat.i + 1 < histoire.lignes.length) {
        etat.i++;
        const option = histoire.lignes[etat.i].trim();
        if (option.startsWith("!!")) break;
        if (option && !option.startsWith("//")) options.push(interpoler(option, etat));
      }
      if (options.length === 0) continue;
      etat.enAttenteChoix = id;
      return { type: "choix", id, options };
    }

    if (ligne.startsWith("::")) {
      const reste = ligne.slice(2).trim();
      const bas = reste.toLowerCase();
      if (bas.startsWith("chapitre")) {
        etat.chapitre = reste.slice(8).trim();
        return { type: "chapitre", nom: etat.chapitre };
      }
      continue; // titre, perso, utilisateur, init… déjà lus à l'analyse
    }

    if (ligne.startsWith("!")) {
      const nom = ligne.slice(1).trim().toLowerCase();
      etat.personnage = nom || null;
      continue;
    }

    if (ligne.startsWith(".")) continue; // étiquette

    if (ligne.startsWith(":")) {
      const parties = ligne.slice(1).split(":").map((s) => s.trim());
      const commande = parties[0].toLowerCase();
      const sauter = (etiquette) => {
        const cible = histoire.etiquettes[String(etiquette || "").toLowerCase()];
        if (cible === undefined) {
          etat.fini = true;
          return { type: "erreur", message: `Étiquette introuvable : ${etiquette}` };
        }
        etat.i = cible;
        return null;
      };
      if (commande === "goto" || commande === "aller") {
        const erreur = sauter(parties[1]);
        if (erreur) return erreur;
      } else if (commande === "if") {
        // Format d'origine : :if:choix:valeur:etiquette
        if (String(etat.choix[parties[1]?.toLowerCase()] ?? "") === parties[2]) {
          const erreur = sauter(parties[3]);
          if (erreur) return erreur;
        }
      } else if (commande === "si") {
        // :si:variable:operateur:valeur:etiquette
        const valeur = etat.variables[parties[1]?.toLowerCase()] ?? etat.choix[parties[1]?.toLowerCase()] ?? "";
        if (comparer(valeur, parties[2], parties[3])) {
          const erreur = sauter(parties[4]);
          if (erreur) return erreur;
        }
      } else if (commande === "definir" || commande === "set") {
        const valeur = parties.slice(2).join(":");
        etat.variables[parties[1].toLowerCase()] =
          valeur !== "" && !Number.isNaN(Number(valeur)) ? Number(valeur) : valeur;
      } else if (commande === "ajouter" || commande === "add") {
        const nom = parties[1].toLowerCase();
        etat.variables[nom] = (Number(etat.variables[nom]) || 0) + (Number(parties[2]) || 0);
      } else if (commande === "fin" || commande === "end") {
        etat.fini = true;
        return { type: "fin" };
      }
      continue;
    }

    return {
      type: "message",
      personnage: etat.personnage,
      texte: interpoler(ligne, etat),
    };
  }
}

export function choisir(etat, numeroOption) {
  if (!etat.enAttenteChoix) return false;
  etat.choix[etat.enAttenteChoix] = numeroOption; // 1 = première option
  etat.enAttenteChoix = null;
  return true;
}

// Markdown minimal et sûr : le texte est d'abord échappé, seuls gras,
// italique, code, titres et listes sont reconnus, aucun lien externe.
// L'original injectait le HTML brut de l'histoire dans la page.
export function markdownSur(texte) {
  const echappe = String(texte)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
  return echappe
    .replace(/^#{1,6}\s+(.*)$/, "<strong>$1</strong>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
}
