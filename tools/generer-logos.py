#!/usr/bin/env python3
"""Génère les icônes Pwavre Rouge depuis le logo source.

Le logo est un moulin à poivre rouge (du poivre, pas un poivron — choix de
Miai le 2026-12-31). Le portail utilise le logo tel quel ; chaque application
reçoit le même moulin avec un badge crème en bas à droite qui dit sa fonction.
Relancer après remplacement de assets/logo-pwavre-rouge.png :
    python3 tools/generer-logos.py
"""
import math
import os

from PIL import Image, ImageDraw, ImageFont

RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SOURCE = os.path.join(RACINE, "assets/logo-pwavre-rouge.png")
POLICE = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"

CREME = (246, 234, 214)
ENCRE = (43, 20, 22)
ROUGE = (217, 35, 35)


def badge(base, symbole):
    """Badge crème cerclé de rouge, en bas à droite, symbole à l'encre."""
    taille = base.width
    img = base.convert("RGBA")
    d = ImageDraw.Draw(img)
    r = int(taille * 0.175)
    cx, cy = taille - r - int(taille * 0.045), taille - r - int(taille * 0.045)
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
    elif symbole == "horloge":
        d.ellipse([cx - 62 * u, cy - 62 * u, cx + 62 * u, cy + 62 * u],
                  outline=ENCRE + (255,), width=max(3, int(13 * u)))
        d.line([cx, cy, cx, cy - 40 * u], fill=ENCRE + (255,), width=max(3, int(13 * u)))
        d.line([cx, cy, cx + 30 * u, cy + 18 * u], fill=ROUGE + (255,), width=max(3, int(13 * u)))
        p = 8 * u
        d.ellipse([cx - p, cy - p, cx + p, cy + p], fill=ENCRE + (255,))
    return img


APPLIS = {
    "mots-infiltres": "?",
    "double-agent": "oeil",
    "compteur-points": "+",
    "des-tirage": "de",
    "minuteur-tour": "horloge",
}


def main():
    source = Image.open(SOURCE).convert("RGB")
    if source.width != source.height:
        cote = min(source.size)
        x = (source.width - cote) // 2
        y = (source.height - cote) // 2
        source = source.crop((x, y, x + cote, y + cote))

    for taille in (512, 192):
        icone = source.resize((taille, taille), Image.LANCZOS)
        icone.save(os.path.join(RACINE, f"assets/icon-{taille}.png"))
        print("écrit", f"assets/icon-{taille}.png")

    for slug, symbole in APPLIS.items():
        for taille in (512, 192):
            base = source.resize((taille, taille), Image.LANCZOS)
            badge(base, symbole).save(os.path.join(RACINE, f"apps/{slug}/icon-{taille}.png"))
            print("écrit", f"apps/{slug}/icon-{taille}.png")


if __name__ == "__main__":
    main()
