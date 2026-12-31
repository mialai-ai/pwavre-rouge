::titre La Chambre 404
::perso Iris;gauche;#7a3ea8
::perso Anton;gauche;#c46a1a
::perso Lena;gauche;#1a7f4b
::utilisateur Margot

// Variables: confiance, indices, temps, verite

:definir:confiance:0
:definir:indices:0
:definir:temps:0
:definir:verite:0

::chapitre Le réveil

!Iris
Tu es réveillée ? Bien. Ne bouge pas trop vite.
!Iris
Regarde le mur, à ta gauche.
!
*Le papier peint est déchiré sur un mètre carré. Derrière : une porte. Pas une porte de placard. Une porte de chambre d'hôtel, avec le numéro 404 vissé en laiton.*
!Iris
Je m'appelle Iris. On t'a trouvée dans cette pièce sans fenêtre il y a trois heures.
!Iris
Tu te souviens de ton prénom ?
!Vous
Margot. Je m'appelle Margot.
!Iris
Bon. Margot. Écoute-moi : cette porte est apparue cette nuit.
!Iris
Avant toi, il n'y avait que du crépi.
!
*Elle tapote le cadre du plat de la main. La porte rend un son creux.*
!Iris
Soit tu l'ouvres, soit tu réponds à mes questions. Je préfère les questions.

!!premier-contact
Je veux savoir où je suis
Qui a muré cette porte ?
Laisse-moi toucher le cadre
!!

:if:premier-contact:1:contact-lieu
:if:premier-contact:2:contact-qui
:ajouter:indices:1
!
*Tu poses les doigts sur le laiton. Il est tiède. Sous le numéro, un minuscule papier plié est coincé dans la vis.*
!Iris
Qu'est-ce que tu fais ?
!Vous
Rien. Je vérifie.
!
*Tu glisses le papier dans ta poche sans le montrer.*
:goto:suite-contact

.contact-lieu
!Iris
Une ancienne fabrique d'optique. Reconvertie en bureaux, puis abandonnée.
!Iris
Je fais partie de ceux qui vérifient ce genre de bâtiment avant démolition.
!Vous
Et ma présence ici, c'est un problème de plomberie ?
!Iris
Non. C'est un problème de chronologie.
:goto:suite-contact

.contact-qui
!Iris
Bonne question. Une équipe de nuit est venue il y a quinze jours.
!Iris
Ils ont condamné l'étage. Jamais la chambre, l'étage.
!Vous
Ils ont écrit pourquoi ?
!Iris
Un mot. Un seul. « À cause de celui qui compte. »
:goto:suite-contact

.suite-contact
!
*Un grattement derrière la porte. Trois coups espacés. Puis une voix d'homme, étouffée.*
!Anton
Hé ! Il y a quelqu'un ?
!Anton
Je suis de l'autre côté. La porte ne s'ouvre pas de mon côté.
!Iris
Ne réponds pas.
!Vous
Pourquoi ?
!Iris
Parce que s'il est de l'autre côté, c'est que quelqu'un l'a mis là. Et ce quelqu'un a peut-être aussi mis la porte.
!Anton
Je vous entends ! Je m'appelle Anton. Je travaillais ici.
!Anton
Écoutez, j'ai une lampe, une clé et pas beaucoup d'air.

!!repondre-anton
Ouvrir la porte tout de suite
Lui parler à travers le bois
Demander à Iris de se taire
!!

:if:repondre-anton:1:anto-ouvrir
:if:repondre-anton:2:anto-parler
:ajouter:confiance:1
!Vous
Iris, arrête. Laisse-moi réfléchir.
!Iris
Tu réfléchis vite ou tu réfléchis bien ?
!Vous
Les deux, si on veut sortir.
:goto:suite-anton

.anto-ouvrir
!Vous
Anton, recule-toi de la porte.
!Iris
Margot, non !
!
*Le loquet cède dans ta main. La porte s'ouvre sur un couloir gris. Anton est là, la lampe levée, la clé serrée dans son poing.*
!Anton
Merci. Vraiment.
!Anton
Bonne nouvelle : cette clé ouvre une seule chose. La salle des archives. Mauvaise nouvelle : elle est à l'étage du dessous.
:goto:suite-anton

.anto-parler
!Vous
Anton. Comment tu es arrivé là ?
!Anton
Je faisais la ronde. Il y a eu une panne, l'ascenseur s'est ouvert sur ce couloir.
!Anton
Et puis la porte derrière moi a disparu. Je ne plaisante pas.
!Iris
Les portes qui disparaissent, c'est nouveau pour moi.
:goto:suite-anton

.suite-anton
!
*Anton fait un pas vers le papier peint déchiré, puis s'arrête net devant le numéro 404.*
!Anton
Ce numéro. Je l'ai déjà vu.
!Vous
Où ?
!Anton
Sur un plan. L'ancienne fabrique avait des chambres de repos pour les veilleurs de nuit.
!Anton
Mais il n'y en avait pas quatre cents.
!Iris
Alors 404, ça veut dire quoi ?
!Anton
Pour mon ancien chef, ça voulait dire « après la quatrième veille, quatrième dépôt ». Une référence interne.
!Anton
Sauf qu'il est mort il y a six mois. Et que c'est moi qui ai signé son registre.

!!numero-quatre-cent-quatre
Tu as signé quoi, exactement ?
Montre-moi la clé
Iris, tu crois à cette histoire ?
!!

:if:numero-quatre-cent-quatre:1:sigle-registre
:if:numero-quatre-cent-quatre:2:sigle-cle
:ajouter:indices:1
!Iris
Réponds à sa question, Anton.
!Anton
Un procès-verbal. Un seul. Quatre lignes.
!Anton
Je n'ai pas lu ce que je signais. C'était le soir de la mort de ma femme.
:goto:suite-sigle

.sigle-registre
!Vous
Quatre lignes de quoi ?
!Anton
De constat. « Porte condamnée. Contenu : un lit, une chaise, un carnet. »
!Anton
Voilà. Un carnet.
!Iris
Un carnet. Dans une chambre qu'on mure.
:goto:suite-sigle

.sigle-cle
!Anton
Tu peux la prendre. C'est la seule que j'ai.
!
*La clé est lourde, gravée d'un chiffre : 404. Le même que sur la porte.*
!Anton
Si elle ouvre les archives, c'est qu'il y a quelque chose à y trouver.
!Iris
Ou quelque chose à y cacher.
:goto:suite-sigle

.suite-sigle
!
*Un déclic sec, quelque part dans le couloir. La porte derrière Anton claque toute seule.*
!Anton
Le couloir change. Regardez les murs.
!
*Les portes, de chaque côté, portent toutes le numéro 404. Puis 404. Puis 404.*
!Iris
On n'a pas beaucoup de temps avant que quelqu'un remarque qu'on est là.
!Anton
Les archives. C'est là qu'il faut descendre.
!Lena
Ou pas.
!
*Une femme est apparue au bout du couloir, un talkie à la main. Elle porte la même veste que toi, Margot, dans ton souvenir. Mais tu ne te souviens pas de son visage.*
!Lena
Margot. Tu as mis du temps à te réveiller.
!Lena
Je te croyais toujours de l'autre côté de la cloison.

!!reconnaitre-lena
Qui es-tu ?
Pourquoi tu dis « toujours » ?
Regarde Anton, il a pâli
!!

:if:reconnaitre-lena:1:lena-qui
:if:reconnaitre-lena:2:lena-toujours
:ajouter:confiance:1
!Vous
Lena, c'est ça ?
!Lena
C'est ça. On a travaillé ensemble. Avant.
!Anton
Avant quoi ?
!Lena
Avant que quelqu'un décide que Margot savait trop de choses.
:goto:suite-lena

.lena-qui
!Lena
Je suis celle qui t'a sortie de la chambre, la première fois.
!Vous
La première fois ?
!Lena
Tu es entrée ici il y a onze jours. Tu es ressortie. Puis tu es revenue.
!Lena
Tu ne te souviens pas parce qu'on te l'a effacé. Enfin. On a essayé.
:goto:suite-lena

.lena-toujours
!Vous
Pourquoi « toujours » ?
!Lena
Parce que tu as déjà été de ce côté-ci de la cloison. Deux fois.
!Lena
La troisième, c'est celle de trop.
!Iris
Deux fois. Et personne ne m'a prévenue ?
:goto:suite-lena

.suite-lena
!Anton
Lena. Vous étiez là, la nuit où mon chef est mort ?
!Lena
Non. J'étais là la nuit où il a tué quelqu'un.
!
*Le silence tombe comme une porte qui se ferme.*
!Iris
On a un mort, une chambre murée et trois personnes qui mentent mal.
!Iris
Margot. Tu décides. Les archives, ou la sortie ?

!!direction
Descendre aux archives avec Anton
Suivre Lena vers la sortie
Rester ici et tout vérifier
!!

:if:direction:1:aller-archives
:if:direction:2:aller-sortie
:ajouter:temps:2
:ajouter:indices:1
!Vous
Personne ne bouge.
!Vous
Iris, ferme la porte derrière nous. Anton, éclaire le mur.
!Anton
Il n'y a rien à voir.
!Vous
Il y a toujours quelque chose à voir.
!
*Sous la lampe, les numéros 404 ne sont pas peints. Ils sont gravés dans le mur, un par un, comme des entailles.*
!Iris
Quatre cent quatre entailles. Quelqu'un a compté.
:goto:suite-direction

.aller-archives
!Anton
Par ici. L'escalier de service.
!Lena
Je vous suis à dix mètres. Je ne fais confiance à personne qui descend volontairement.
:goto:suite-direction

.aller-sortie
!Lena
La sortie est à droite. Suis-moi.
!Anton
Et moi ?
!Lena
Toi, tu redescends par où tu es monté. La porte s'ouvrira pour toi. Elle s'ouvre toujours pour ceux qui ne savent rien.
!Anton
Je déteste cette phrase.
:goto:suite-direction

.suite-direction
!
*Un bruit de moteur, au-dessus. Le plafond vibre.*
!Iris
C'est le monte-charge. Il redescend.
!Anton
Les archives sont juste en dessous. On a deux minutes avant qu'il s'arrête.
!Lena
Ou qu'il s'écrase.
!Vous
Assez. On y va. Mais d'abord, une chose.

!!question-cle
Anton, à qui as-tu vraiment remis le registre ?
Iris, pourquoi m'as-tu trouvée ?
Lena, qui t'envoie ?
!!

:if:question-cle:1:cle-anton
:if:question-cle:2:cle-iris
:ajouter:indices:1
!Vous
Lena. Qui t'envoie ?
!Lena
Le même que toi.
!Vous
Je ne me souviens pas.
!Lena
Non. Mais lui s'en souvient.
!Anton
C'est qui, « lui » ?
!Lena
Le directeur. Celui qu'on appelle « celui qui compte ».
:goto:suite-cle

.cle-anton
!Anton
À mon chef. Enfin. À sa secrétaire.
!Anton
Elle a dit qu'il était trop malade pour signer.
!Iris
Et tu l'as crue.
!Anton
J'avais enterré ma femme le matin. J'aurais cru n'importe quoi.
:goto:suite-cle

.cle-iris
!Iris
Je ne t'ai pas trouvée. On m'a donné une adresse et une photo.
!Iris
La photo, c'était toi. Mais endormie. Sur ce lit.
!Vous
Qui te l'a donnée ?
!Iris
Un courrier sans nom. Avec ce numéro, en en-tête : 404.
:goto:suite-cle

.suite-cle
!
*Le monte-charge s'arrête dans un grincement. Quelque part, une porte de grillage s'ouvre.*
!Anton
C'est maintenant.
!Lena
Une dernière chose, Margot.
!Lena
Si tu trouves un carnet là-dedans, ne le lis pas devant tout le monde.
!Iris
C'est-à-dire devant toi ?
!Lena
C'est-à-dire devant personne.

::chapitre Les archives

!
*La salle des archives est longue et basse. Des rayonnages vides, sauf un classeur posé seul sur une table, comme mis là pour être trouvé.*
!Anton
Le classeur 404.
!Vous
Ouvre-le.
!
*Anton l'ouvre. À l'intérieur : un carnet à couverture de toile, et une photo.*
!Iris
La photo. C'est toi, Margot.
!
*Sur la photo, tu es debout dans cette même pièce. À côté de toi, un homme en blouse. Et dans tes mains, un carnet identique à celui-ci.*
!Anton
La date, au dos. Elle est d'il y a onze jours.
!Lena
Onze jours. Le temps qu'il a fallu pour que tout se referme.
!Vous
Anton. Le carnet. Donne-le-moi.
!Anton
Non. Pas encore.
!Anton
Je veux comprendre pourquoi j'ai signé ce procès-verbal. Après, il est à toi.
!Lena
Il est à moi, surtout.

!!carnet
Prends le carnet à Anton
Laisse Anton le lire d'abord
Laisse Lena le prendre
!!

:if:carnet:1:carnet-prendre
:if:carnet:2:carnet-anton
:ajouter:verite:1
!Vous
Non. Personne ne touche à ce carnet.
!
*Tu poses ta main à plat sur la couverture de toile. Sous tes doigts, les lettres en relief. Pas un titre. Un nom : le tien.*
!Vous
Il y a mon nom écrit là.
!Iris
Qui l'a écrit ?
!Vous
Je ne sais pas. Mais l'écriture, je la reconnais.
!Lena
C'est normal. C'est la tienne.
:goto:suite-carnet

.carnet-prendre
!
*Tu prends le carnet. Anton ne résiste pas. Ses mains retombent.*
!Anton
Lis-le. À voix haute. Je veux savoir.
!Vous
Pas encore.
!Lena
Bien. Tu apprends vite.
:goto:suite-carnet

.carnet-anton
!Anton
Deux minutes. Juste deux minutes.
!
*Il l'ouvre à la première page. Sa bouche se crispe.*
!Anton
« Veille du 4. La porte est condamnée. La patiente est consentante. »
!Anton
Patiente. Il parlait de toi comme d'une patiente.
!Lena
Il n'écrivait pas comme un médecin. Il écrivait comme un comptable.
:goto:suite-carnet

.suite-carnet
!
*Lena sort un talkie de sa poche. Elle n'appuie pas encore sur le bouton.*
!Lena
Margot. Je vais te poser une question simple.
!Lena
Est-ce que tu veux savoir ce qu'on t'a fait ? Ou est-ce que tu veux sortir d'ici sans le savoir ?
!Iris
C'est la même question qu'au début.
!Lena
Non. Au début, on demandait ce que tu voulais faire. Là, on demande ce que tu veux être.
!Anton
Réponds, Margot. Mais réponds vite : quelqu'un vient.

!!savoir-ou-sortir
Je veux savoir
Je veux sortir
Je veux les deux, et tant pis pour le temps
!!

:if:savoir-ou-sortir:1:savoir-oui
:if:savoir-ou-sortir:2:sortir-oui
:ajouter:temps:1
:ajouter:verite:1
!Vous
Je veux les deux.
!Lena
On ne peut pas tout.
!Vous
Alors on fera vite.
!Iris
C'est la réponse de quelqu'un qui a déjà essayé.
:goto:suite-savoir

.savoir-oui
!Vous
Je veux savoir.
!Lena
Bien.
!Anton
Pas bien. Pas bien du tout.
:goto:suite-savoir

.sortir-oui
!Vous
Je veux sortir.
!Lena
Alors donne-moi le carnet, et on monte.
!Anton
Tu ne trouves pas ça étrange, qu'elle demande exactement ça ?
:goto:suite-savoir

.suite-savoir
!
*Des pas dans l'escalier. Deux hommes, au moins.*
!Iris
Si on ne bouge pas, on est coincés.
!Anton
Le monte-charge est encore là. Il peut nous remonter.
!Lena
Non. Le monte-charge, c'est exactement ce qu'ils attendent.

!!fuite
Monter par le monte-charge avec Anton
Suivre Lena par le conduit d'aération
Éteindre la lampe et se cacher dans les rayonnages
!!

:if:fuite:1:fuite-montecharge
:if:fuite:2:fuite-conduit
:ajouter:confiance:1
:ajouter:temps:1
!Vous
Lumière éteinte. Tout le monde derrière les rayonnages.
!
*Vous vous tassez contre les étagères. Les pas entrent. Une voix d'homme, calme, presque douce.*
!Anton
C'est lui.
!Vous
Qui ?
!Anton
Le directeur. Je reconnaîtrais cette voix entre mille.
!
*L'homme s'arrête au milieu de la pièce, et parle comme s'il était seul.*
!Anton
« Elle a encore touché à la porte. Elle ne peut pas s'en empêcher. »
!Anton
Il connaît la chambre. Il connaît tout.
:goto:suite-fuite

.fuite-montecharge
!Vous
Anton, avec moi. Iris, Lena, derrière.
!
*Le monte-charge monte lentement. Trop lentement. Anton tient le carnet contre sa poitrine.*
!Anton
Si on remonte, on retombe dans la chambre.
!Vous
Sauf si la chambre n'est plus là.
!Iris
Et si c'était ça, l'idée ?
:goto:suite-fuite

.fuite-conduit
!Lena
Par là. La grille est dévissée.
!Vous
Depuis quand ?
!Lena
Depuis que quelqu'un s'est échappé par ici.
!
*Vous rampez dans un conduit tiède. Derrière vous, la salle s'éteint.*
!Iris
Ce quelqu'un, c'était toi, Margot ?
!Lena
Oui. La première fois.
:goto:suite-fuite

.suite-fuite
!
*Vous débouchez dans un couloir que tu connais sans l'avoir jamais vu : papier peint jaune, rampe de laiton, et une porte au bout.*
!Anton
La chambre 404.
!Iris
On a tourné en rond.
!Lena
Non. On est arrivés.
!Vous
À quoi ?
!Lena
À l'endroit où tu as commencé.
!
*La porte s'ouvre d'elle-même. À l'intérieur : un lit, une chaise, et sur la chaise, un second carnet — identique, mais plus usé.*
!Anton
Il y en a deux.
!Iris
Lequel est le vrai ?

!!deux-carnets
Ouvrir le carnet usé
Ouvrir le carnet neuf
Les comparer page à page
!!

:if:deux-carnets:1:carne-use
:if:deux-carnets:2:carne-neuf
:ajouter:indices:1
:ajouter:temps:1
!Vous
On compare.
!
*Tu poses les deux carnets côte à côte sur le lit. Les pages se répondent.*
!Vous
Ce n'est pas le même jour.
!Iris
Comment ça ?
!Vous
Le neuf raconte le premier passage. L'usé raconte le troisième.
!Anton
Et celui qu'on vit ?
!Vous
Il n'est écrit nulle part.
!Lena
C'est le seul qui compte.
:goto:suite-carnets

.carne-use
!
*Le carnet usé s'ouvre à une page cornée. L'écriture est la tienne. Datée d'aujourd'hui.*
!Vous
« Ne descends pas aux archives. »
!Iris
Tu l'as écrit aujourd'hui ?
!Vous
Non. Je vais l'écrire.
!Anton
C'est quoi, ce piège ?
:goto:suite-carnets

.carne-neuf
!
*Le carnet neuf s'ouvre sur une page blanche, et une phrase en bas, d'une écriture appliquée.*
!Vous
« Si tu lis ceci, c'est que tu as encore échoué. Recommence. »
!Anton
Recommencer quoi ?
!Iris
Quelque chose qui ne marche jamais.
:goto:suite-carnets

.suite-carnets
!
*Un homme apparaît sur le seuil. Blouse grise, lunettes fines, un sourire de professeur.*
!Anton
Directeur.
!Anton
Je ne vous présente pas. Vous vous connaissez déjà.
!Lena
Vous allez encore effacer sa mémoire, n'est-ce pas ?
!Anton
« Encore » ?
!Anton
C'est donc ça. La chambre 404. Ce n'est pas une chambre. C'est une boucle.
!
*Le directeur lève la main, sans se presser.*
!Anton
Vous n'avez pas le droit.
!Anton
Vous n'avez jamais eu le droit.

::chapitre La réponse

!
*Le directeur pose une clé sur la table. Une seule. Puis il recule vers la porte et attend, comme un homme qui laisse choisir.*
!Anton
Il ne dit rien. C'est pire.
!Lena
Il a déjà gagné. Il suffit qu'il attende.
!Iris
Margot. Regarde-moi.
!Iris
Depuis le début, je te pose des questions. Tu y as répondu. Alors réponds encore une fois.
!Iris
Qu'est-ce que tu as fait dans cette chambre, la première fois ?

!
*Le souvenir revient comme une pièce qui s'allume : tu es médecin, toi aussi. Tu as vu ce qu'il faisait aux veilleurs de nuit. Tu as pris le carnet. Tu as franchi cette porte. Et tu t'es fait prendre.*

!!revelation
J'ai vu ce qu'il faisait. J'ai voulu tout arrêter.
J'ai aidé à murer la chambre pour le protéger.
Je ne sais pas. C'est le trou.
!!

:if:revelation:1:revele-verite
:if:revelation:2:revele-complice
:ajouter:verite:1
:ajouter:confiance:-1
!Vous
Je ne sais pas.
!Anton
Ce n'est pas une réponse.
!Vous
C'est la seule honnête.
!Lena
Alors on ne peut pas te faire confiance.
:goto:suite-revelation

.revele-verite
!Vous
J'ai vu ce qu'il faisait. J'ai voulu tout arrêter.
!Vous
J'ai pris le carnet et j'ai franchi cette porte.
!Anton
Et il t'a rattrapée.
!Vous
Trois fois.
!Lena
Alors cette fois, tu n'es pas seule.
:goto:suite-revelation

.revele-complice
!Vous
J'ai aidé à murer la chambre.
!Anton
Pourquoi ?
!Vous
Parce que j'avais peur de ce qu'il y avait dans le carnet.
!Anton
Qu'est-ce qu'il y avait ?
!Vous
Le nom des gens qu'il endormait. Et à qui il prenait les souvenirs.
:goto:suite-revelation

.suite-revelation
!
*Le directeur parle enfin. Sa voix est douce, patiente.*
!Anton
« Tu as toujours été trop curieuse, Margot. »
!Anton
« Regarde où ça t'a menée. »
!Iris
Réponds-lui.
!Vous
Je n'ai rien à te dire.
!Anton
« Alors laisse-moi faire. Un dernier effacement, et tu seras libre. »
!Lena
Libre de quoi ? De ne plus te souvenir de lui ?
!Anton
« Libre de ne plus souffrir. »
!Iris
C'est ça, ton offre ? Une chambre sans fenêtre et un sommeil sans rêves ?
!Anton
« C'est ce que tu as toujours demandé. »
!Vous
Ce que j'ai demandé, c'est la vérité.

!!derniere-mise-au-point
:if:confiance>=2:confiance-haute
:si:indices>=3:indices-suffisants
:if:temps>=3:temps-long
:goto:final-choix

.confiance-haute
!Lena
Margot. On te suit. Quoi que tu décides.
!Anton
Même si ça nous coûte cher.
!Vous
Merci.
:goto:final-choix

.indices-suffisants
!Vous
Anton, la clé que tu as signée. Le procès-verbal disait « quatre lignes ».
!Vous
Quatre lignes, c'est la date, la porte, le contenu et le nom.
!Anton
Le nom de qui ?
!Vous
Le sien. À chaque fois, c'est le sien qui apparaît. Il a écrit ton procès-verbal à ta place.
!Anton
Alors il est resté là, même après sa mort.
:goto:final-choix

.temps-long
!Iris
On a perdu trop de temps. Le monte-charge est remonté.
!Lena
Ça ne change rien. Il fallait que ça arrive ici.
:goto:final-choix

.final-choix
!Anton
« Décide, Margot. »
!Anton
« Le carnet contre ton sommeil. Ou le carnet contre ta liberté. »
!Iris
Il ment. Le carnet n'a jamais rien valu que pour lui.
!Lena
Si tu le brûles, il ne pourra plus recommencer.
!Anton
Et si tu le gardes, tu peux prouver ce qu'il a fait.
!Vous
Et si je le lui rends ?
!Anton
« Alors tu recommences. Encore une fois. »
!Iris
Il y a une chose qu'il n'a pas prévue.
!Iris
La porte. Elle ne s'est jamais refermée toute seule. C'est toi qui la refermes.
!Anton
« Ce n'est pas vrai. »
!Lena
Elle a raison. Je t'ai vue le faire, les deux premières fois.
!Vous
Alors cette fois, je la laisse ouverte.

!!final
Je détruis le carnet
Je garde le carnet et je sors
Je rends le carnet et je referme la porte
Je laisse la porte ouverte et je lui demande de sortir
!!

:if:final:1:fin-brulure
:if:final:2:fin-preuve
:if:final:3:fin-boucle
:si:confiance>=2:fin-cachee
:goto:fin-partielle

.fin-brulure
!Vous
Anton. Le carnet.
!
*Tu poses le carnet sur le lit. Tu sors le briquet d'Anton. La toile prend feu lentement, comme du linge mouillé.*
!Anton
« Tu ne sais pas ce que tu fais. »
!Vous
Si. Je sais exactement ce que je fais.
!
*La flamme monte. Le directeur recule d'un pas, puis d'un autre. Le sourire tombe.*
!Anton
« Il y en a d'autres. Des carnets. Des chambres. »
!Vous
Alors on les ouvrira.
!
*La fumée envahit la pièce. Quand elle se dissipe, la porte n'est plus là. À la place, un mur. Sur le mur, une seule ligne, de ton écriture : « La première qui reste ouverte. »*
!Lena
Tu as choisi de détruire ce qu'on avait.
!Vous
J'ai choisi de ne plus laisser de preuve à celui qui les fabrique.
!Anton
Et maintenant ?
!Vous
Maintenant, on sort. Et on parle.
!Iris
À qui ?
!Vous
À ceux qui ont dormi dans cette chambre avant moi.
:fin

.fin-preuve
!Vous
Je garde le carnet. Et je sors.
!Anton
Tu vas le publier ?
!Vous
Je vais le montrer à quelqu'un qui ne peut pas le déchirer.
!Lena
Le procureur ?
!Vous
Le procureur. Et si ça ne suffit pas, le suivant.
!
*Tu glisses le carnet dans ta veste. Le directeur ne bouge pas. Il sourit encore, mais moins.*
!Anton
« Tu reviendras. Ils reviennent toujours. »
!Vous
Peut-être. Mais cette fois, j'aurai prévenu quelqu'un avant de revenir.
!
*Tu franchis la porte. Le couloir jaune défile. Iris, Anton, Lena derrière toi. La sortie est là, sous une lumière grise de six heures du matin.*
!Iris
On a réussi.
!Vous
On a commencé.
!
*Sur le trottoir, tu ouvres le carnet à la première page. Il y a une ligne qui n'était pas là tout à l'heure : « Veille du 5. »*
!Lena
Il recommence déjà.
!Vous
Alors moi aussi.
:fin

.fin-boucle
!Vous
Tiens. Ton carnet.
!Anton
« Sage décision. »
!Vous
Je referme la porte derrière moi, et tu me laisses partir. C'est tout ce que je demande.
!Anton
« C'est tout ce que tu demandes toujours. »
!
*Tu refermes la porte. Le loquet claque. La porte disparaît dans le papier peint. Le mur est lisse. Le numéro 404 n'y est plus.*
!Iris
Margot ? Où sommes-nous ?
!Vous
Je ne sais pas. Tu es réveillée ? Bien. Ne bouge pas trop vite.
!Iris
Tu m'as déjà dit ça.
!Vous
Oui.
!
*Tu regardes le mur à ta gauche. Le papier peint est intact. Pas de déchirure. Pas de laiton. Et pourtant, tu sais qu'il y a une porte derrière.*
!Iris
Regarde le mur, à ta gauche.
!Vous
Je sais.
:fin

.fin-cachee
!Vous
Anton. Ouvre la porte. Et laisse-la ouverte.
!Anton
« Tu ne peux pas. »
!Vous
Lena. Tu as dit que c'était moi qui refermais. Chaque fois.
!Lena
Chaque fois.
!Vous
Alors cette fois, je ne referme pas.
!
*Tu pousses la porte du pied. Elle s'ouvre sur le couloir, puis sur un second couloir, puis sur un troisième. Les portes s'enchaînent, toutes ouvertes, toutes numérotées 404.*
!Anton
« Arrêtez. Vous ne savez pas ce que vous faites. »
!Vous
Je le sais depuis le début. C'est toi qui ne sais pas ce que tu perds.
!Iris
Qu'est-ce qu'il perd ?
!Vous
Le sommeil. Le sien. Il dort dans cette chambre depuis six mois. C'est son lit. C'est sa chaise.
!Anton
Mon chef. Son registre. « Celui qui compte. » Ce n'était pas lui le directeur. C'était lui, le mort, qui refusait de partir.
!Lena
Il s'est endormi dans la chambre 404 le soir de sa mort. Et il n'a jamais cessé de rêver la même nuit.
!Vous
Chaque fois que je refermais la porte, je le laissais recommencer.
!
*Tu prends une chaise et tu la cales dans l'embrasure. Puis une deuxième. Puis une troisième, tirée des autres chambres, jusqu'à ce que le passage soit plein.*
!Anton
« Tu ne peux pas m'empêcher de rêver. »
!Vous
Non. Mais je peux t'empêcher de rêver pour les autres.
!
*La lumière du couloir devient blanche. Les portes 404 se décrochent des murs une par une, comme des feuilles mortes, et tombent à plat sur le sol. Il ne reste qu'un mur gris.*
!Iris
Le numéro 404 a disparu.
!Anton
Et lui ?
!Vous
Il dort. Pour de bon, cette fois.
!Lena
Comment tu sais ?
!Vous
Parce que c'est le premier silence que j'entends ici qui ne ressemble pas à une attente.
!
*Vous sortez ensemble. Sur le trottoir, il fait jour. Anton regarde ses mains comme s'il les voyait pour la première fois. Lena range son talkie sans l'utiliser. Iris note quelque chose dans un carnet neuf — le sien, un vrai, sans nom dessus.*
!Iris
Qu'est-ce que je marque, à la date d'aujourd'hui ?
!Vous
« Porte ouverte. Contenu : un lit, une chaise, un carnet. »
!Iris
Et le carnet ?
!Vous
Le mien. Celui où je vais écrire ce qui est arrivé.
!Iris
Ça fera une preuve de plus.
!Vous
Non. Une preuve, c'est ce qui sert devant un juge. Ça, c'est autre chose.
!Iris
Quoi ?
!Vous
Ce qui empêche de recommencer.
:fin

.fin-partielle
!Vous
Je rends le carnet. Mais je referme la porte.
!Anton
« Sage décision. »
!
*Le directeur prend le carnet et le serre contre lui comme un enfant. Tu pousses la porte. Elle se referme sans bruit.*
!Iris
Margot.
!Vous
Quoi ?
!Iris
Tu te souviens de moi ?
!
*Tu la regardes. Son visage est familier, mais les détails se dérobent.*
!Vous
Iris. Oui. Je crois.
!Iris
Bien. C'est déjà ça.
!
*Tu te réveilles dans une pièce sans fenêtre. Le papier peint est déchiré sur un mètre carré. Derrière : une porte. Le numéro 404.*
!Iris
Tu es réveillée ? Bien. Ne bouge pas trop vite.
!Iris
Je m'appelle Iris. On t'a trouvée dans cette pièce sans fenêtre il y a trois heures.
!Vous
Margot. Je m'appelle Margot.
!
*Quelque part dans ta mémoire, une phrase s'accroche. Tu ne sais pas d'où elle vient.*
!Vous
Iris. La prochaine fois, ne me laisse pas refermer la porte.
!Iris
La prochaine fois ?
!Vous
Il y en aura une.
:fin