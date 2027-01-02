#!/usr/bin/env python3
"""Convertit un pack Alchimiste au format incrémental en JSON du jeu.

Format d'entrée, un élément par ligne, dans l'ordre de création :
    # Nom du pack
    eau | Eau | 💧 | départ
    vapeur | Vapeur | ♨️ | eau + feu
    pierre | Pierre | 🪨 | feu + terre ; lave + eau

Chaque ingrédient doit être un élément déjà défini plus haut dans le
document : c'est ce qui garantit que tout le pack est atteignable depuis
les éléments de départ. Le convertisseur refuse le document sinon, avec
la ligne fautive.

Usage :
    python3 tools/convertir-pack-alchimiste.py pack.txt pack.json
"""
import json
import sys
import unicodedata


def sans_accent(texte):
    return "".join(c for c in unicodedata.normalize("NFD", texte)
                   if unicodedata.category(c) != "Mn")


def convertir(texte):
    nom_pack = "Pack Alchimiste"
    elements = []
    connus = {}
    depart = []
    combinaisons = {}
    erreurs = []
    for numero, ligne in enumerate(texte.splitlines(), 1):
        ligne = ligne.strip()
        if not ligne:
            continue
        if ligne.startswith("#"):
            if not elements:
                nom_pack = ligne.lstrip("#").strip() or nom_pack
            continue
        champs = [c.strip() for c in ligne.split("|")]
        if len(champs) != 4:
            erreurs.append(f"ligne {numero} : 4 champs attendus, {len(champs)} trouvés")
            continue
        identifiant, nom, emoji, recettes = champs
        identifiant = sans_accent(identifiant).lower().replace(" ", "-")
        if identifiant in connus:
            erreurs.append(f"ligne {numero} : élément en double {identifiant}")
            continue
        if recettes.lower() in ("départ", "depart"):
            depart.append(identifiant)
        else:
            for recette in recettes.split(";"):
                ingredients = [sans_accent(i.strip()).lower().replace(" ", "-")
                               for i in recette.split("+")]
                if len(ingredients) != 2:
                    erreurs.append(f"ligne {numero} : recette à {len(ingredients)} "
                                   f"ingrédients pour {identifiant}, 2 attendus")
                    continue
                inconnus = [i for i in ingredients if i not in connus]
                if inconnus:
                    erreurs.append(f"ligne {numero} : {identifiant} utilise "
                                   f"{', '.join(inconnus)}, pas encore défini plus haut")
                    continue
                cle = "+".join(sorted(ingredients))
                if cle in combinaisons and combinaisons[cle] != identifiant:
                    erreurs.append(f"ligne {numero} : {cle} donne déjà "
                                   f"{combinaisons[cle]}, pas {identifiant}")
                    continue
                combinaisons[cle] = identifiant
        connus[identifiant] = True
        elements.append({"id": identifiant, "nom": nom, "emoji": emoji})
    if not depart:
        erreurs.append("aucun élément de départ")
    if erreurs:
        return None, erreurs
    return {
        "nom": nom_pack,
        "depart": depart,
        "elements": elements,
        "combinaisons": combinaisons,
    }, []


def main():
    if len(sys.argv) != 3:
        print(__doc__)
        return 2
    texte = open(sys.argv[1], encoding="utf-8").read()
    pack, erreurs = convertir(texte)
    if erreurs:
        print(f"Refusé, {len(erreurs)} erreur(s) :")
        for erreur in erreurs:
            print(" -", erreur)
        return 1
    with open(sys.argv[2], "w", encoding="utf-8") as sortie:
        json.dump(pack, sortie, ensure_ascii=False, indent=2)
    print(f"OK : {len(pack['elements'])} éléments, "
          f"{len(pack['combinaisons'])} combinaisons, tous atteignables "
          f"depuis {', '.join(pack['depart'])}.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
