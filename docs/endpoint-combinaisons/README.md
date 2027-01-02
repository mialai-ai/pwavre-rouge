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

## Déploiement fait le 2027-01-02

Compte Cloudflare gratuit de Xia via son compte Google
(miai.ia.dev@gmail.com), à la demande de Miai. Le premier compte créé par
e-mail muse.ai est resté bloqué : le lien de vérification Cloudflare ne
fonctionnait pas.

- Worker : https://pwavre-rouge-combinaisons.miai-ia-dev.workers.dev/
- Base D1 `pwavre-rouge-combinaisons`, table `combinaisons`, liaison `DB`.
- Lecture publique décidée par Miai le 2027-01-02, avec avertissement
  « contenu non modéré » sur le tableau de bord caché
  `apps/alchimiste/collecte.html` (hors catalogue, noindex).
- `POINT_COLLECTE` branché dans `apps/alchimiste/app.js`, envoi et lecture
  testés de bout en bout le 2027-01-02.

## Lire la liste

Requête GET sur l'URL du Worker avec l'en-tête
`Authorization: Bearer <SECRET>` : renvoie les combinaisons inconnues et
leur compteur d'essais, triées par popularité.

## Journal local

L'application tient aussi le journal local des combinaisons inconnues
essayées sur l'appareil, avec compteur, copiable et partageable en un
toucher depuis l'écran Alchimiste.
