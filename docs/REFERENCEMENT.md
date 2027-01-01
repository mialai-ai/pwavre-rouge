# Référencement de Pwavre Rouge

Fait le 2027-01-01 (version 0.6.0), sans compte externe :

- Titres et descriptions uniques par page, orientés recherches réelles en
  français (jeu d'imposteur, horloge d'échecs en ligne, compteur de points de
  jeux de société, dés en ligne…), angle gratuit / sans compte / sans
  publicité / open source / hors connexion.
- Contenu descriptif statique pré-rendu dans le HTML du portail et de chaque
  appli, lisible sans JavaScript ; catalogue du portail pré-rendu avec liens
  réels ; liens internes entre toutes les applis.
- Canonical par page, Open Graph et Twitter Card avec visuel par appli,
  données structurées `WebApplication` prix 0 (portail en `WebSite`).
- `sitemap.xml` (7 URL) et `robots.txt` ouvert, sans blocage JS/CSS.
- README GitHub optimisé, liens vers chaque appli.
- Tests automatiques : `tests/seo.test.mjs`.

## Actions qui demandent le compte de Miai (non faites)

1. **Google Search Console** : ajouter la propriété
   `https://mialai-ai.github.io/pwavre-rouge/` (préfixe d'URL), vérifier par
   balise HTML ou fichier, puis soumettre
   `https://mialai-ai.github.io/pwavre-rouge/sitemap.xml`.
2. **Bing Webmaster Tools** : importer depuis Search Console ou vérifier de
   la même façon, soumettre le même sitemap. Bing alimente aussi d'autres
   moteurs.
3. **Description et sujets du dépôt GitHub** : dans les réglages du dépôt
   `mialai-ai/pwavre-rouge`, description courte avec les mots-clés, site web
   renseigné, sujets (topics) : `pwa`, `jeux-de-societe`, `open-source`,
   `hors-connexion`, `jeu-de-soiree`, `echecs`…
4. **Annuaires et communautés** (à valider au cas par cas, pas de soumission
   automatique) : listes de PWA open source, forums de jeux de société,
   pages de ressources F-Droid-like pour le web. Chaque inscription engage
   le nom du projet, donc accord préalable.
5. **Liens entrants naturels** : mentionner Pwavre Rouge depuis Pwavron et
   réciproquement (déjà fait dans les pieds de page et README), et depuis
   les dépôts d'origine Mots Infiltrés / StoryMi si souhaité.

## Limites honnêtes

- Hébergement sur `github.io` : pas de domaine propre, pas d'en-têtes HTTP
  personnalisés, autorité du domaine partagée. Un domaine propre aiderait
  à terme, ce n'est pas indispensable pour commencer.
- Le référencement prend des semaines à des mois, surtout sur des requêtes
  concurrentielles (« dés en ligne », « horloge d'échecs »). Les requêtes
  longues et précises (« jeu d'imposteur sans compte », « compteur de points
  hors connexion ») sont les plus accessibles.
- Aucune garantie de position : le contenu est indexable et propre, le reste
  dépend des moteurs et des liens entrants.
