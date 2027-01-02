# Collecte des combinaisons inconnues d'Alchimiste

But : quand un joueur essaie une combinaison qui ne donne rien, l'information
remonte à Miai, qui obtient la liste des combinaisons à rajouter, triées par
nombre d'essais.

## Principe

- L'application envoie `{a, b, pack}` : deux identifiants d'éléments et le
  nom du pack. Aucune donnée personnelle, aucun identifiant d'appareil.
- Activé par défaut, désactivable en un clic dans l'application, conformément
  à la réflexion télémétrie du 2026-12-31.
- Hébergement : Cloudflare Worker + base D1, gratuit à cette échelle.
  Le code est dans `worker.js`, prêt à déployer.

## Déploiement, demande le compte Cloudflare de Miai

1. Créer un compte Cloudflare gratuit, ou utiliser l'existant.
2. Créer une base D1, y créer la table `combinaisons` (SQL dans worker.js).
3. Créer un Worker, coller `worker.js`, lier la base sous le nom `DB`,
   définir le secret `SECRET` pour la lecture de la liste.
4. Donner l'URL du Worker à Xia : elle la met dans la constante
   `POINT_COLLECTE` de `apps/alchimiste/app.js`, et l'envoi démarre.

## Lire la liste

Requête GET sur l'URL du Worker avec l'en-tête
`Authorization: Bearer <SECRET>` : renvoie les combinaisons inconnues et
leur compteur d'essais, triées par popularité.

## En attendant l'endpoint

L'application tient déjà le journal local des combinaisons inconnues
essayées sur l'appareil, avec compteur, copiable et partageable en un
toucher depuis l'écran Alchimiste. Rien n'est envoyé tant que
`POINT_COLLECTE` est vide.
