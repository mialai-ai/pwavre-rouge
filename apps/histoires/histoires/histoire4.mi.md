::titre Le Frigo de la Veille
::perso Nour;droite;#c2185b
::perso Sami;gauche;#1565c0
::perso Bianca;gauche;#2e7d32
::perso Le Fils;gauche;#6a1b9a
::utilisateur Nour

// Variables :
// confiance : relation avec Sami
// indices : éléments découverts sur la pizza et la machine
// courage : audace de Nour à affronter la vérité

:definir:confiance:0
:definir:indices:0
:definir:courage:0

::chapitre Le Dernier Jour de l'Année

!Sami
Tu es encore devant ce frigo ?
!Nour
Il fait un bruit de robot qui tousse.
!Sami
C'est le compresseur. Il fait ça depuis novembre.
!Nour
On est le 31 décembre, Sami. Dans trois heures, on mange.
!Sami
Et alors ?
!Nour
Alors regarde l'étiquette.
!Sami
Quelle étiquette ?
!Nour
Sur la porte. Celle qui n'était pas là hier.
!Sami
... Une pizza ?
!Nour
Une pizza égyptienne. Avec du khodar et du fromage rumi.
!Sami
Qui commande une pizza égyptienne un 31 décembre ?
!Nour
Toi, apparemment. Il y a ton nom sur le ticket.
!Sami
Je n'ai rien commandé.
!Nour
Le ticket dit : livraison prévue le 1er janvier, 00h01.

*Un silence. Le frigo tousse encore.*

!Sami
Tu as ouvert le paquet ?
!Nour
Il est froid. Comme sorti du congélateur.
!Sami
Un congélateur qui n'a jamais contenu de pizza.
!Nour
Exactement.

!!ouvrir-pizza
J'ouvre la boîte maintenant
Je photographie l'étiquette d'abord
Je demande à Sami de se reculer
!!
:if:ouvrir-pizza:2:photo-etiquette
:if:ouvrir-pizza:3:reculer
!Nour
La boîte grince. À l'intérieur, une pizza intacte.
!Sami
Elle est... parfaite. Trop parfaite.
!Nour
Comme une photo.
:goto:apres-boite

.photo-etiquette
!Nour
Je zoome. Le code-barres n'est pas un code-barres.
!Sami
C'est quoi ?
!Nour
Des hiéroglyphes miniatures. Très bien imprimés.
!Sami
Sur une pizza ?
:ajouter:indices:1
:goto:apres-boite

.reculer
!Nour
Recule. Vraiment.
!Sami
Tu es sérieuse ?
!Nour
Le frigo vient de vibrer.
!Sami
Les frigos vibrent.
!Nour
Pas à l'heure exacte où je touche la boîte.
:ajouter:courage:1
:goto:apres-boite

.apres-boite
!Sami
Bon. On la réchauffe ?
!Nour
On la réchauffe et on mange. C'est le réveillon.
!Sami
Attends. Tu ne trouves pas ça bizarre ?
!Nour
Tout est bizarre depuis que j'ai posé mes clés près du frigo.
!Sami
Quoi ?
!Nour
Rien. Oublie.

*Son téléphone vibre. Un message d'un numéro inconnu.*

!Nour
Quelqu'un m'écrit : « Ne réchauffez pas la pizza. Pas encore. »
!Sami
C'est une blague. Un ami qui te fait peur.
!Nour
Il connaît le contenu du frigo.

!!repondre-inconnu
Je réponds « Qui êtes-vous ? »
Je demande comment il sait pour la pizza
Je bloque le numéro et je réchauffe
!!
:if:repondre-inconnu:2:demande-source
:if:repondre-inconnu:3:bloquer
!Nour
« Qui êtes-vous ? »
!Fils
Un ami de la famille. Ton frigo a un passé.
:goto:suite-inconnu

.demande-source
!Nour
Comment savez-vous qu'il y a une pizza ?
!Fils
Parce que je l'ai mise là. En 2019.
:ajouter:indices:1
:goto:suite-inconnu

.bloquer
!Nour
Bloqué.
!Sami
Tu es sûre ?
!Nour
On réchauffe. On mange. On oublie.
*Le frigo émet un ding. Un ding de four à micro-ondes.*
!Sami
Il n'a jamais fait ça.
:ajouter:courage:1
:goto:suite-inconnu

.suite-inconnu
!Sami
Tu réalises qu'on a un four et un frigo qui communiquent ?
!Nour
Je réalise qu'on a trois heures et zéro dîner.
!Sami
On commande quelque chose ?
!Nour
À minuit ? Tout est fermé.
!Sami
Sauf la pizzeria de la rue Vittorio.
!Nour
Celle qui a brûlé en 2019 ?
!Sami
Elle a rouvert. Enfin... je crois.
!Nour
Tu crois ou tu sais ?
!Sami
Je sais que quelqu'un a laissé un message sur mon répondeur.
!Nour
Quel message ?
!Sami
« La pizza de la veille se mange à minuit une. »

*Le frigo tousse de nouveau. La porte s'entrouvre.*

!Nour
Il vient de s'ouvrir tout seul.
!Sami
C'est la pizza. Elle veut sortir.
!Nour
Ne dis pas ça.

::chapitre La Rue Vittorio

!Bianca
Vous cherchez la pizzeria ? Elle est derrière vous.
!Nour
Derrière nous il y a un mur.
!Bianca
Le mur a une porte. Je l'ouvre tous les soirs.
!Sami
Depuis quand ?
!Bianca
Depuis que la pizza a besoin de quelqu'un.
!Nour
Quelle pizza ?
!Bianca
Celle que vous avez dans le frigo. Je la sens d'ici.
!Sami
Vous sentez une pizza à travers un mur ?
!Bianca
Je sens le fromage. Le rumi, c'est très fort.
!Nour
Vous êtes qui ?
!Bianca
Bianca. Je tiens la pizzeria depuis 2019.
!Nour
La pizzeria a brûlé.
!Bianca
Elle a brûlé le 31 décembre 2019, à minuit pile.
!Sami
Et vous avez rouvert ?
!Bianca
J'ai rouvert à l'identique. Sauf le four.
!Nour
Le four ?
!Bianca
Il a été remplacé par une machine. Une machine qui se souvient.
!Sami
Une machine qui se souvient de quoi ?
!Bianca
De la commande qu'on n'a pas pu livrer ce soir-là.
!Nour
La commande de Sami ?
!Bianca
La commande de quelqu'un qui n'est jamais venu.

!!demander-commande
Qui devait venir chercher la pizza ?
Pourquoi elle est dans notre frigo ?
Vous nous prenez pour des idiots ?
!!
:if:demander-commande:1:qui-commande
:if:demander-commande:2:pourquoi-frigo
:if:demander-commande:3:idiots
!Bianca
Un garçon. Il avait dix ans. Il attendait son père.
:ajouter:indices:1
:goto:suite-commande

.pourquoi-frigo
!Bianca
Parce que votre frigo est le seul qui ait la bonne température.
!Sami
La bonne température pour quoi ?
!Bianca
Pour attendre. La pizza attend quelqu'un.
:ajouter:indices:1
:goto:suite-commande

.idiots
!Bianca
Non. Je vous prends pour des gens qui ont faim.
!Sami
C'est pire.
!Bianca
C'est la vérité. Asseyez-vous.
:ajouter:courage:1
:goto:suite-commande

.suite-commande
!Sami
Attendez. Mon père commandait souvent ici.
!Bianca
Votre père ? Comment s'appelait-il ?
!Sami
Karim. Karim Ferhat.
!Bianca
...
!Sami
Quoi ?
!Bianca
C'est le nom sur le ticket. Celui de 2019.
!Nour
Sami, ton père a commandé cette pizza ?
!Sami
Il est mort en 2020. Il n'a jamais parlé de pizza.
!Bianca
Il est venu ce soir-là. Il a commandé. Puis il est parti en courant.
!Nour
Pourquoi ?
!Bianca
Je ne sais pas. Il a dit : « Gardez-la au froid. Je reviens. »
!Sami
Il n'est jamais revenu.
!Bianca
Non.

*Le téléphone de Nour vibre encore.*

!Nour
Le même numéro. « Regardez le ticket. Au dos. »
!Sami
Au dos ?
!Nour
Il y a une ligne de chiffres. 31-12-2019. Puis un prénom.
!Sami
Lequel ?
!Nour
« Adam ».

!!lire-ticket
Qui est Adam ?
Tu connais un Adam, Sami ?
Je lis le reste du message
!!
:if:lire-ticket:2:sami-adam
:if:lire-ticket:3:reste-message
!Nour
Adam. C'est qui ?
!Sami
Mon frère. Mon petit frère.
!Nour
Tu m'as dit que tu étais fils unique.
!Sami
Je... je croyais qu'il était mort avec mon père.
:ajouter:confiance:1
:ajouter:indices:1
:goto:suite-ticket

.sami-adam
!Nour
Tu connais un Adam, Sami ?
!Sami
Pourquoi tu demandes ça ?
!Nour
Parce que son nom est sur le ticket.
!Sami
Je ne veux pas parler de ça.
!Nour
Sami.
!Sami
Plus tard. S'il te plaît.
:ajouter:confiance:-1
:goto:suite-ticket

.reste-message
!Nour
« Le frigo est un robot. Il a une mémoire. Demandez-lui. »
!Sami
Un frigo robot ?
!Nour
Il a un écran caché sous la clayette.
:ajouter:indices:1
:ajouter:courage:1
:goto:suite-ticket

.suite-ticket
!Bianca
Le frigo de votre cuisine n'est pas un frigo ordinaire.
!Nour
C'est un prototype ?
!Bianca
C'est le four de ma pizzeria. Reconditionné.
!Sami
Vous avez mis un four dans notre cuisine ?
!Bianca
Je n'ai rien mis. Il s'est installé tout seul.
!Nour
Un frigo qui s'installe tout seul.
!Bianca
Il attendait la pizza. Et il attendait Adam.
!Sami
Adam avait dix ans en 2019. Il en a...
!Nour
Seize. Aujourd'hui.

*Le téléphone vibre. Cette fois, c'est un appel.*

!!repondre-appel
Décrocher
Laisser sonner
Passer le téléphone à Sami
!!
:if:repondre-appel:2:laisser-sonner
:if:repondre-appel:3:passer-sami
!Nour
Allô ?
!Fils
Nour. Je suis Adam.
!Nour
Adam ? Le frère de Sami ?
!Fils
Oui. Je suis vivant. J'ai grandi à Alexandrie.
!Nour
Pourquoi tu n'as rien dit ?
!Fils
Parce que mon père m'a caché. Il avait peur.
!Nour
Peur de quoi ?
!Fils
De la machine. Il avait fabriqué un four qui se souvient.
:ajouter:indices:1
:goto:suite-appel

.laisser-sonner
*Le téléphone sonne. Puis s'arrête. Un message arrive.*
!Fils
« Je sais que tu écoutes. Je suis Adam. Regarde le frigo. »
!Nour
Il signe Adam.
!Sami
Adam ?
:ajouter:courage:1
:goto:suite-appel

.passer-sami
!Nour
Sami, c'est pour toi.
!Sami
Allô ?
!Fils
...
!Sami
Adam ?
!Fils
Salut, grand frère.
!Sami
Ce n'est pas drôle.
!Fils
Ce n'est pas une blague. Je suis devant la pizzeria.
:ajouter:confiance:1
:goto:suite-appel

.suite-appel
!Bianca
Il est là. Je le vois par la vitrine.
!Nour
Qui ?
!Bianca
Un garçon. Seize ans. Il tient une boîte à pizza.
!Sami
C'est Adam ?
!Bianca
Il a la même cicatrice que votre père. Au sourcil.
!Sami
Mon père n'avait pas de cicatrice.
!Bianca
Alors ce n'est pas lui.

*La porte s'ouvre. Un garçon entre, la boîte à la main.*

!Fils
Bonsoir. Vous avez mon frigo ?
!Nour
Ton frigo ?
!Fils
Celui de la cuisine. C'est moi qui l'ai programmé.
!Sami
Tu as programmé un frigo ?
!Fils
Un four. Un four intelligent. Je l'ai conçu à Alexandrie.
!Nour
Pourquoi dans notre cuisine ?
!Fils
Parce que c'est la seule prise qui n'a pas disjoncté en 2019.
!Sami
Tu racontes n'importe quoi.
!Fils
Papa a commandé une pizza ce soir-là. Il devait me la rapporter.
!Sami
Et il ne l'a pas fait.
!Fils
Il est mort avant. Sur le trajet.
!Nour
Mais la pizza est restée dans le four.
!Fils
Le four a continué à la garder froide. Pendant six ans.
!Sami
Pourquoi six ans ?
!Fils
Parce que je n'avais pas fini le programme. Je viens de le terminer.
!Nour
Le programme... c'est quoi ?
!Fils
« Livrer la pizza à minuit une, le 1er janvier. »
!Bianca
C'est la commande de 2019.
!Fils
Oui. Et cette année, minuit une tombe dans trois minutes.

*Le frigo de la cuisine, à travers le mur, émet un long bip.*

!Sami
Il est minuit moins deux.
!Nour
On court ?

::chapitre Minuit Une

!Sami
Nour, écoute. Si on mange cette pizza...
!Nour
On mange la pizza de ton père.
!Sami
On mange six ans de retard.
!Fils
Ce n'est pas six ans de retard. C'est six ans de conservation.
!Bianca
La pizza est parfaite. Le four a fait son travail.
!Nour
Et nous, on fait quoi ?
!Fils
Vous mangez. C'est la commande.
!Sami
Ce n'est pas une commande. C'est un message.
!Fils
Le message est dans la pizza.
!Nour
Comment ça ?
!Fils
Il y a une chose de cachée sous la croûte. Papa l'a mise là.
!Sami
Pourquoi ?
!Fils
Pour que je la trouve à mes seize ans. Il savait qu'il ne serait plus là.
!Nour
Qu'est-ce que c'est ?
!Fils
Je ne sais pas. Je n'ai jamais osé ouvrir.

*Le frigo sonne. Un ding clair. Minuit une.*

!Sami
C'est l'heure.
!Nour
On ouvre la pizza ?
!Fils
On ouvre la pizza.
!Bianca
Je vais chercher le couteau à pizza. Celui de 2019.

*Bianca disparaît derrière le comptoir.*

!Sami
Nour. Je n'ai pas envie de savoir.
!Nour
Tu as attendu six ans sans le savoir.
!Sami
J'ai attendu six ans sans savoir que j'attendais.
!Nour
Maintenant tu sais.

!!ouvrir-pizza-finale
Ouvrir la pizza ensemble
Laisser Sami l'ouvrir seul
Demander à Adam de l'ouvrir
!!
:if:ouvrir-pizza-finale:2:sami-seul
:if:ouvrir-pizza-finale:3:adam-ouvre
!Nour
À trois.
!Sami
Un.
!Fils
Deux.
!Nour
Trois.

*La boîte s'ouvre. La pizza est intacte, fumante. Au centre, sous une olive noire, un boîtier métallique.*

!Sami
C'est quoi ?
!Fils
Une clé USB. Avec le logo d'une licorne.
!Nour
Une licorne ?
!Fils
Le nom de code du projet. « Licorne ».
:goto:suite-finale

.sami-seul
!Nour
Vas-y. C'est à toi.
!Sami
...
*Sami ouvre la boîte. Ses mains tremblent. Sous l'olive, un boîtier métallique.*
!Sami
Une clé USB.
!Fils
Avec le logo d'une licorne. C'était le nom du projet.
!Nour
Ton père avait un projet de licorne ?
!Sami
Mon père était ingénieur en froid industriel.
:ajouter:confiance:1
:goto:suite-finale

.adam-ouvre
!Nour
Adam. C'est toi qui as attendu. Ouvre-la.
!Fils
...
*Adam ouvre la boîte. Il reste immobile devant la pizza, puis retire l'olive.*
!Fils
Il y a un boîtier. Avec une licorne gravée.
!Sami
Une licorne ?
!Fils
Le nom du projet de papa. « Licorne ».
:ajouter:indices:1
:goto:suite-finale

.suite-finale
!Bianca
Le couteau à pizza. Tranchant. Comme en 2019.
!Sami
Attendez. On ne va pas manger ça.
!Fils
La pizza est mangeable. Le boîtier est sous la croûte.
!Nour
Sous la croûte ?
!Bianca
Le fromage a été injecté par le dessous. Le four a scellé le boîtier.
!Nour
Votre four est vraiment bizarre.
!Bianca
Mon four est un génie. Un génie frigorifié.

*Nour branche le boîtier sur son téléphone.*

!Nour
Il y a un fichier. Un seul. « À Adam, quand il aura faim. »
!Fils
Ouvre-le.
!Nour
C'est une vidéo.
!Sami
Non. Non, non, non.
!Nour
Sami.
!Sami
Je ne veux pas voir sa tête.

!!lire-video
Lire la vidéo tous ensemble
La lire seul et résumer
Ne pas la lire, manger la pizza
!!
:if:lire-video:2:seul-resume
:if:lire-video:3:pas-lire
!Nour
On la regarde ensemble. Ou pas du tout.
!Sami
Ensemble.
*L'écran s'allume. Un homme en blouse blanche, dans une cuisine, sourit.*

!Fils
C'est lui. C'est papa.
!Nour
Il parle.

*« Adam. Si tu vois ça, c'est que tu as seize ans et que le frigo a tenu. Je t'ai laissé une pizza et un four qui se souvient. Ne sois pas triste. J'ai fabriqué la machine pour que tu ne m'oublies pas. Mais Nour... »*
!Sami
Quoi ?
*« Sami. Tu as toujours cru que j'étais parti sans rien dire. Je suis parti chercher sa mère. Elle était vivante. Elle l'est encore. »*
!Sami
Maman est vivante ?
!Fils
Quoi ?
!Bianca
Je savais que ce four avait une mémoire lourde.
:goto:suite-video

.seul-resume
!Nour
Je vais regarder. Vous, vous mangez.
!Sami
Non. Tu ne vas pas...
!Nour
Je résume. Votre père parle. Il dit qu'il a fabriqué le four pour qu'on n'oublie pas. Et il dit une adresse. À Alexandrie.
!Fils
Une adresse ?
!Nour
Un nom aussi. « Leila. »
!Sami
Leila. C'est le prénom de ma mère.
:ajouter:indices:1
:goto:suite-video

.pas-lire
!Nour
On ne la lit pas. On mange.
!Sami
Tu es sûre ?
!Nour
La pizza est chaude. Le boîtier attendra.
*Vous mangez en silence. La pizza est délicieuse. Trop délicieuse.*
!Fils
Il y a un goût de... menthe ?
!Bianca
C'est la sauce secrète. Le four l'a inventée.
!Nour
Le four invente des recettes ?
!Bianca
Il improvise. C'est un artiste.
:goto:suite-video

.suite-video
!Nour
Le fichier contient aussi des coordonnées GPS.
!Sami
Où ?
!Nour
Un appartement à Alexandrie. Au bord de la mer.
!Fils
C'est là que j'ai grandi.
!Sami
Tu as grandi avec maman ?
!Fils
Avec tante Leila. Pas ma mère. Ma tante.
!Sami
Leila est ta tante ?
!Fils
Oui. Papa m'a confié à elle.
!Nour
Donc Leila n'est pas ta mère.
!Fils
Non. Ma mère est morte en 2018.
!Sami
Et mon père ?
!Fils
Il est mort en 2020. En allant chercher quelqu'un.
!Nour
Qui ?
!Fils
Toi, Sami. Il allait te chercher. Il voulait te dire la vérité.
!Sami
Quelle vérité ?
!Fils
Que tu n'étais pas son fils.

*Le silence. Le frigo tousse une dernière fois.*

!Sami
Quoi ?
!Fils
Tu étais le fils de son frère. Ton oncle. Il t'a élevé après la mort de tes parents.
!Sami
C'est faux.
!Fils
La vidéo le dit. Le four l'a enregistré.
!Nour
Sami...
!Sami
Ne me touche pas.

*Sami recule. Le frigo s'ouvre lentement, comme une main.*

!Bianca
Le four veut vous montrer quelque chose.
!Nour
Quoi encore ?
!Bianca
La clayette du bas. Il y a un tiroir que personne n'a jamais ouvert.

!!ouvrir-tiroir
Ouvrir le tiroir du frigo
Empêcher Sami de partir
Suivre Sami dehors
!!
:if:ouvrir-tiroir:2:retenir-sami
:if:ouvrir-tiroir:3:suivre-sami
!Nour
J'ouvre le tiroir.
*À l'intérieur, une photo. Un homme, une femme, deux garçons. Sami, dix ans. Adam, quatre ans.*
!Sami
C'est nous.
!Nour
Il y a une inscription au dos. « Karim, Sami, Adam. Alexandrie, 2014. »
!Fils
Karim. C'est le prénom de mon père.
!Sami
Et le mien.
:goto:suite-tiroir

.retenir-sami
!Nour
Sami. Reste.
!Sami
Pour quoi faire ?
!Nour
Pour la photo. Dans le tiroir. Il y a une photo.
*Sami se retourne. Le frigo a ouvert son tiroir tout seul.*
!Sami
C'est nous. Avec papa.
:goto:suite-tiroir

.suivre-sami
!Nour
Sami, attends !
*Nour le suit dehors. La rue Vittorio est vide. La neige tombe.*
!Sami
Je ne sais plus qui je suis.
!Nour
Tu es Sami. C'est déjà beaucoup.
!Sami
Et si tout était faux ?
!Nour
La photo n'est pas fausse. Regarde.
*Dans la vitrine de la pizzeria, le reflet du frigo montre une photo.*
:ajouter:courage:1
:goto:suite-tiroir

.suite-tiroir
!Fils
La photo prouve que nous étions une famille.
!Sami
Une famille qui m'a menti.
!Fils
Papa ne savait pas comment te le dire. Il a fabriqué le four pour ça.
!Nour
Le four est un message.
!Bianca
Le four est un témoin. Il n'a jamais oublié.
!Nour
Et il nous a livré la pizza à minuit une.
!Fils
Comme prévu.
!Sami
Et maintenant ?
!Fils
Maintenant, on a le choix. On peut tout éteindre. Ou tout garder.
!Nour
Éteindre quoi ?
!Fils
Le frigo. Si on le débranche, la mémoire s'efface. Le four redevient une machine.
!Sami
Et si on le garde ?
!Fils
Il continue à se souvenir. À chaque 31 décembre, il livrera la pizza.
!Bianca
Et à chaque 31 décembre, il posera la même question.

*Le frigo s'ouvre et affiche sur son écran miniature : « Que fait-on de la mémoire ? »*

!!choix-final
Débrancher le frigo et tout oublier
Garder le frigo et la mémoire vivante
Remplacer la mémoire par la nôtre
!!
:if:choix-final:1:fin-oubli
:if:choix-final:2:fin-memoire
:if:choix-final:3:fin-nouvelle

.fin-oubli
!Nour
Débranchons-le.
!Sami
Tu es sûre ?
!Nour
On n'a pas besoin d'une machine pour se souvenir.
!Fils
Il a raison. Papa voulait qu'on sache. Maintenant, on sait.
*Nour débranche le frigo. L'écran s'éteint. La pizza refroidit.*
!Sami
Merci, Nour.
!Nour
De quoi ?
!Sami
De ne pas m'avoir laissé seul avec ça.
!Bianca
La pizzeria ferme. À l'année prochaine.
!Nour
À l'année prochaine.
*Le frigo ne tousse plus. La cuisine est silencieuse. Sur la table, la photo de 2014.*

*Fin : Le Silence du Frigo.*

:si:confiance:>=:2:fin-oubli-confiance
:goto:fin-oubli-simple

.fin-oubli-confiance
!Sami
Tu sais quoi ? On va à Alexandrie. Voir la tombe.
!Nour
Quand ?
!Sami
Demain. Premier de l'an.
!Nour
Je viens.
!Sami
Je sais.
:fin

.fin-oubli-simple
*Sami ramasse la photo. Il la glisse dans sa poche sans un mot.*
!Nour
Tu veux en parler ?
!Sami
Non. Pas encore.
:fin

.fin-memoire
!Nour
On le garde.
!Sami
On le garde ?
!Nour
Il n'a pas menti, lui. Il a attendu.
!Fils
Alors on continue. Pour papa.
!Sami
Pour papa.
!Bianca
Je vais reprogrammer le four. Il posera la question chaque année.
!Nour
Et on répondra chaque année.
*Le frigo émet un ding clair. L'écran affiche : « Rendez-vous le 31 décembre prochain. »*
!Sami
Nour. Merci.
!Nour
C'est ta famille.
!Sami
C'est la nôtre, maintenant.
:si:courage:>=:2:fin-memoire-courage
:goto:fin-memoire-simple

.fin-memoire-courage
!Nour
Et la prochaine pizza, on la mange à Alexandrie.
!Fils
Avec tante Leila.
!Sami
Avec tante Leila.
*Le frigo affiche une licorne qui cligne de l'œil.*
:fin

.fin-memoire-simple
*La nuit continue. La pizza est mangée. La photo est posée sur le frigo.*
!Nour
Bonne année, Sami.
!Sami
Bonne année.
:fin

.fin-nouvelle
!Nour
On efface sa mémoire. Et on met la nôtre.
!Sami
Comment ?
!Nour
On enregistre nos voix. Nos souvenirs. Notre version.
!Fils
Le four peut faire ça ?
!Bianca
Il peut tout faire. C'est un génie.
!Nour
Alors on lui donne une nouvelle histoire.
*Nour approche son téléphone du frigo. Elle enregistre : « Je m'appelle Nour. J'ai trouvé une pizza un 31 décembre. »*
!Sami
À mon tour. « Je m'appelle Sami. J'ai retrouvé un frère. »
!Fils
« Je m'appelle Adam. J'ai retrouvé une famille. »
!Bianca
« Je m'appelle Bianca. J'ai rouvert ma pizzeria. »
*Le frigo enregistre. L'écran affiche : « Mémoire remplacée. Nouvelle histoire enregistrée. »*

:si:indices:>=:3:fin-nouvelle-cachee
:goto:fin-nouvelle-simple

.fin-nouvelle-cachee
*Plus tard, Nour remarque une ligne de code cachée sur l'écran. Un message de Karim : « Merci de ne pas m'avoir oublié. »*
!Nour
Sami. Regarde.
!Sami
C'est lui.
!Nour
Il est toujours là.
!Sami
Alors on continue.
*Le frigo tousse. Mais cette fois, c'est un rire.*

*Fin secrète : La Mémoire de Karim.*

:fin

.fin-nouvelle-simple
*Le frigo se met à chanter une chanson égyptienne. Personne ne la connaît.*
!Sami
C'est quoi ?
!Bianca
Le four improvise. C'est un artiste.
!Nour
Bonne année.
*La nuit tombe sur la rue Vittorio. La pizzeria brille.*

*Fin : La Nouvelle Histoire.*

:fin