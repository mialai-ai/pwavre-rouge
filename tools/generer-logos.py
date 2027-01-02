#!/usr/bin/env python3
"""Génère les icônes Pwavre Rouge depuis le logo source.

Le logo est un moulin à poivre rouge (du poivre, pas un poivron — choix de
Miai le 2026-12-31), sur fond transparent (demande de Miai le 2026-12-31 :
« Le logo n'est pas sur fond transparent... »). Le logo affiché (portail,
en-têtes, catalogue) est transparent ; seules les icônes installées 192/512
et le favicon gardent un fond sombre, pour le masquage Android. Chaque
application reçoit le même moulin avec un badge crème en bas à droite qui
dit sa fonction.
Relancer après remplacement de assets/logo-pwavre-rouge.png :
    python3 tools/generer-logos.py
"""
import math
import os

from PIL import Image, ImageDraw, ImageFont

RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SOURCE = os.path.join(RACINE, "assets/logo-pwavre-rouge.png")
POLICE = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"

FOND_ICONE = (35, 35, 35)  # fond des seules icônes installées (masquage)
CREME = (246, 234, 214)
ENCRE = (43, 20, 22)
ROUGE = (217, 35, 35)


def detourer(source):
    """Rend le fond transparent.

    Le fond d'origine est un gris neutre (~34) et le moulin est rouge :
    l'alpha suit la « rougeur » R - max(V, B), et la couleur est
    dé-mélangée du fond pour ne pas laisser de halo gris sur les bords.
    Si la source a déjà un canal alpha, elle est utilisée telle quelle.
    """
    if source.mode == "RGBA" and source.getchannel("A").getextrema()[0] < 255:
        return source
    rgb = source.convert("RGB")
    fond = 34
    pixels = []
    for r, g, b in rgb.getdata():
        rougeur = r - max(g, b)
        alpha = max(0, min(255, int((rougeur - 4) / 70 * 255)))
        if alpha == 0:
            pixels.append((0, 0, 0, 0))
        else:
            f = alpha / 255
            avant = tuple(
                max(0, min(255, int((c - (1 - f) * fond) / f))) for c in (r, g, b))
            pixels.append(avant + (alpha,))
    img = Image.new("RGBA", rgb.size)
    img.putdata(pixels)
    return img


def sur_fond(logo, taille):
    """Logo transparent composé sur le fond sombre des icônes installées."""
    img = Image.new("RGBA", (taille, taille), FOND_ICONE + (255,))
    redim = logo.resize((taille, taille), Image.LANCZOS)
    img.alpha_composite(redim)
    return img


def moulin_propre(logo):
    """Le moulin seul, sans les grains ni le cercle du pied : c'est l'icône
    « salière » du menu, lisible en petit (demande de Miai le 2027-01-02,
    les tout petits ronds gênaient)."""
    largeur, hauteur = logo.size
    return logo.crop((int(largeur * 0.345), int(hauteur * 0.07),
                      int(largeur * 0.645), int(hauteur * 0.83)))


def badge(base, symbole, logo=None):
    """Symbole du jeu en gros, moulin Pwavre Rouge en coin bas droite,
    assez grand pour rester reconnaissable (choix de Miai le 2027-01-02)."""
    taille = base.width
    img = base.convert("RGBA")
    d = ImageDraw.Draw(img)
    r = int(taille * 0.40)
    cx, cy = int(taille * 0.44), int(taille * 0.46)
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=CREME + (255,),
              outline=ROUGE + (255,), width=max(3, taille // 64))
    u = r / 100  # unité de dessin dans le badge

    if symbole == "?":
        police = ImageFont.truetype(POLICE, int(135 * u))
        d.text((cx, cy - 6 * u), "?", font=police, fill=ENCRE + (255,), anchor="mm")
    elif symbole == "+":
        e = 20 * u
        d.rounded_rectangle([cx - 62 * u, cy - e, cx + 62 * u, cy + e], 16 * u, fill=ENCRE + (255,))
        d.rounded_rectangle([cx - e, cy - 62 * u, cx + e, cy + 62 * u], 16 * u, fill=ENCRE + (255,))
    elif symbole == "oeil":
        d.ellipse([cx - 68 * u, cy - 42 * u, cx + 68 * u, cy + 42 * u],
                  outline=ENCRE + (255,), width=max(3, int(13 * u)))
        d.ellipse([cx - 24 * u, cy - 24 * u, cx + 24 * u, cy + 24 * u], fill=ROUGE + (255,))
        d.ellipse([cx - 9 * u, cy - 9 * u, cx + 9 * u, cy + 9 * u], fill=ENCRE + (255,))
    elif symbole == "de":
        c = 58 * u
        d.rounded_rectangle([cx - c, cy - c, cx + c, cy + c], 22 * u,
                            outline=ENCRE + (255,), width=max(3, int(12 * u)))
        for dx, dy in [(-32, -32), (32, -32), (0, 0), (-32, 32), (32, 32)]:
            p = 13 * u
            d.ellipse([cx + dx * u - p, cy + dy * u - p, cx + dx * u + p, cy + dy * u + p],
                      fill=ROUGE + (255,))
    elif symbole == "livre":
        # Livre ouvert : deux pages et la reliure.
        d.polygon([(cx, cy - 48 * u), (cx - 62 * u, cy - 62 * u),
                   (cx - 62 * u, cy + 48 * u), (cx, cy + 34 * u)],
                  fill=ENCRE + (255,))
        d.polygon([(cx, cy - 48 * u), (cx + 62 * u, cy - 62 * u),
                   (cx + 62 * u, cy + 48 * u), (cx, cy + 34 * u)],
                  fill=ROUGE + (255,))
        d.line([cx, cy - 48 * u, cx, cy + 34 * u], fill=CREME + (255,),
               width=max(3, int(8 * u)))
    elif symbole == "sudoku":
        # Grille 3x3 avec un chiffre.
        d.rectangle([cx - 58 * u, cy - 58 * u, cx + 58 * u, cy + 58 * u],
                    outline=ENCRE + (255,), width=max(3, int(9 * u)))
        for dlt in (-20, 20):
            d.line([cx + dlt * u, cy - 58 * u, cx + dlt * u, cy + 58 * u],
                   fill=ENCRE + (255,), width=max(2, int(5 * u)))
            d.line([cx - 58 * u, cy + dlt * u, cx + 58 * u, cy + dlt * u],
                   fill=ENCRE + (255,), width=max(2, int(5 * u)))
        police = ImageFont.truetype(POLICE, int(72 * u))
        d.text((cx, cy - 2 * u), "9", font=police, fill=ROUGE + (255,), anchor="mm")
    elif symbole == "fiole":
        # Fiole d'alchimiste : col, panse ronde, liquide rouge.
        d.rectangle([cx - 14 * u, cy - 62 * u, cx + 14 * u, cy - 18 * u],
                    outline=ENCRE + (255,), width=max(3, int(8 * u)))
        d.ellipse([cx - 52 * u, cy - 30 * u, cx + 52 * u, cy + 62 * u],
                  outline=ENCRE + (255,), width=max(3, int(8 * u)))
        d.pieslice([cx - 44 * u, cy - 22 * u, cx + 44 * u, cy + 54 * u],
                   start=20, end=160, fill=ROUGE + (255,))
        d.ellipse([cx - 18 * u, cy + 18 * u, cx - 4 * u, cy + 32 * u], fill=CREME + (255,))
        d.ellipse([cx + 10 * u, cy + 30 * u, cx + 20 * u, cy + 40 * u], fill=CREME + (255,))
    elif symbole == "serpent":
        # Serpent en segments, tête à droite, pomme rouge en haut à gauche.
        for i in range(9):
            x = cx - 52 * u + i * 13 * u
            y = cy + 26 * u - math.sin(i / 8 * math.pi * 1.5) * 34 * u
            r_seg = (15 - abs(i - 6)) * u
            d.ellipse([x - r_seg, y - r_seg, x + r_seg, y + r_seg], fill=ENCRE + (255,))
        hx, hy = cx + 58 * u, cy - 14 * u
        d.ellipse([hx - 19 * u, hy - 16 * u, hx + 19 * u, hy + 16 * u], fill=ENCRE + (255,))
        d.ellipse([hx + 4 * u, hy - 10 * u, hx + 12 * u, hy - 2 * u], fill=CREME + (255,))
        d.line([hx + 18 * u, hy + 2 * u, hx + 32 * u, hy + 2 * u], fill=ROUGE + (255,), width=max(3, int(6 * u)))
        d.ellipse([cx - 64 * u, cy - 62 * u, cx - 36 * u, cy - 34 * u], fill=ROUGE + (255,))
    elif symbole == "horloge":
        d.ellipse([cx - 62 * u, cy - 62 * u, cx + 62 * u, cy + 62 * u],
                  outline=ENCRE + (255,), width=max(3, int(13 * u)))
        d.line([cx, cy, cx, cy - 40 * u], fill=ENCRE + (255,), width=max(3, int(13 * u)))
        d.line([cx, cy, cx + 30 * u, cy + 18 * u], fill=ROUGE + (255,), width=max(3, int(13 * u)))
        p = 8 * u
        d.ellipse([cx - p, cy - p, cx + p, cy + p], fill=ENCRE + (255,))
    if logo is not None:
        moulin = moulin_propre(logo)
        hauteur = int(taille * 0.46)
        largeur = int(moulin.width * hauteur / moulin.height)
        moulin = moulin.resize((largeur, hauteur), Image.LANCZOS)
        img.alpha_composite(moulin, (taille - largeur - int(taille * 0.015),
                                     taille - hauteur - int(taille * 0.015)))
    return img


APPLIS = {
    "mots-infiltres": "?",
    "double-agent": "oeil",
    "histoires": "livre",
    "sudoku": "sudoku",
    "alchimiste": "fiole",
    "compteur-points": "+",
    "des-tirage": "de",
    "minuteur-tour": "horloge",
    "serpent": "serpent",
}


def main():
    source = Image.open(SOURCE)
    if source.width != source.height:
        cote = min(source.size)
        x = (source.width - cote) // 2
        y = (source.height - cote) // 2
        source = source.crop((x, y, x + cote, y + cote))

    logo = detourer(source)
    # Le logo affiché du portail, transparent, remplace la source opaque.
    logo.save(SOURCE)
    print("écrit", "assets/logo-pwavre-rouge.png (transparent)")

    for taille in (512, 192):
        sur_fond(logo, taille).save(os.path.join(RACINE, f"assets/icon-{taille}.png"))
        print("écrit", f"assets/icon-{taille}.png")

    for slug, symbole in APPLIS.items():
        # Logo affiché de l'application : transparent, badge compris.
        affiche = badge(Image.new("RGBA", (512, 512), (0, 0, 0, 0)), symbole, logo)
        affiche.save(os.path.join(RACINE, f"apps/{slug}/logo.png"))
        print("écrit", f"apps/{slug}/logo.png (transparent)")
        for taille in (512, 192):
            badge(Image.new("RGBA", (taille, taille), FOND_ICONE + (255,)), symbole, logo).save(
                os.path.join(RACINE, f"apps/{slug}/icon-{taille}.png"))
            print("écrit", f"apps/{slug}/icon-{taille}.png")


if __name__ == "__main__":
    main()
