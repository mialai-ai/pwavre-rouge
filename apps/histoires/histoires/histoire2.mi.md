::titre La Chambre 17
::perso Iris;droite;#c93b5c
::perso Béa;gauche;#1f7a5c
::perso Milo;gauche;#7b4fa0
::utilisateur Iris

:definir:confiance:0
:definir:indices:0
:definir:temps:0

::chapitre Le mot sur la porte

!Béa
Tu dors ?
!Béa
Réponds, s'il te plaît.
!Béa
Je suis devant la chambre 17. Ton ancienne chambre.
!Béa
Il y a quelque chose d'écrit sur la porte.
!Béa
À l'intérieur. Je vois les lettres par la fente.
!Béa
Iris, je crois que c'est ton écriture.

_Trois ans que tu n'as pas remis les pieds à l'hôtel de la Halte. Trois ans que tu as changé de numéro, de ville, de vie._

!Béa
Tu descends ou je force la porte ?
!Béa
Le gérant ne répond pas. La lumière est éteinte à l'accueil.
!Béa
Mais la chambre 17, elle, elle est allumée.

!!premier
« Ne touche à rien. J'arrive. »
« Lis-moi ce qui est écrit. »
« Force la porte. Je veux savoir. »
!!
:if:premier:2:lire
:if:premier:3:forcer
!Iris
Ne touche à rien. J'arrive.
!Béa
D'accord. Je t'attends. Mais fais vite.
!Béa
Il y a une odeur, Iris. Comme du café froid.
:ajouter:temps:1
:goto:arrivee

.lire
!Iris
Lis-moi ce qui est écrit.
!Béa
« Si tu lis ceci, tu es déjà revenue. »
!Béa
C'est tout. Trois phrases. Non, deux.
:ajouter:indices:1
:ajouter:temps:1
:goto:arrivee

.forcer
!Iris
Force la porte. Je veux savoir.
!Béa
Elle est ouverte, en fait. Juste poussée.
!Béa
Iris... il y a un lit défait et deux tasses.
:ajouter:confiance:-1
:ajouter:indices:1
:ajouter:temps:2
:goto:arrivee

.arrivee
!Béa
Tu es là. Enfin.
!Béa
Regarde, sur la porte. Ce n'est pas ton écriture, en fait. C'est la mienne.
!Iris
Quoi ?
!Béa
J'ai écrit ça il y a trois ans. Le soir où tu es partie.
!Béa
Je ne me souvenais pas de l'avoir laissé.
!Iris
Pourquoi tu m'as appelée, alors ?
!Béa
Parce que ce matin, quelqu'un a laissé une lettre sous ma porte.
!Béa
Elle vient de toi. Elle dit : « Viens à la Halte le 14. Ne viens pas seule. »
!Béa
Iris. Tu as envoyé cette lettre ?

!!lettre
« Non. Je n'ai rien envoyé. »
« Montre-la-moi. »
« Tu es sûre qu'elle vient de moi ? »
!!
:if:lettre:1:non
:if:lettre:2:montrer
!Iris
Tu es sûre qu'elle vient de moi ?
!Béa
L'écriture, oui. L'odeur du papier, non.
:ajouter:indices:1
:goto:suite-lettre

.non
!Iris
Non. Je n'ai rien envoyé.
!Béa
Alors quelqu'un sait que tu es partie d'ici.
!Béa
Et que tu es revenue.
:ajouter:confiance:1
:goto:suite-lettre

.montrer
!Iris
Montre-la-moi.
!Béa
*Elle te tend une enveloppe cornée. L'encre est bleue, épaisse, et l'odeur est celle du stylo que tu utilisais au lycée.*
!Béa
Regarde le timbre. Il est oblitéré d'hier.
:ajouter:indices:2
:ajouter:confiance:1
:goto:suite-lettre

.suite-lettre
!Milo
Vous comptez rester plantées dans le couloir toute la nuit ?
!Béa
Milo ?
!Milo
Salut, Iris. Trois ans. Tu n'as pas changé.
!Milo
Sauf que tu es là, et que tu n'aurais pas dû revenir.
!Iris
Tu travailles ici, maintenant ?
!Milo
Je fais les nuits. Depuis que l'ancien gérant est mort.
!Milo
Il est mort dans la 17, figure-toi.
!Béa
Milo, arrête.
!Milo
Elle a le droit de savoir. C'est sa chambre.
!Milo
Enfin. C'était.

!!milo
« Comment il est mort ? »
« Tu m'as l'air au courant de beaucoup de choses. »
« Pourquoi tu m'as dit de ne pas revenir ? »
!!
:if:milo:1:mort
:if:milo:2:au-courant
:if:milo:3:pourquoi
!Iris
Pourquoi tu m'as dit de ne pas revenir ?
!Milo
Parce que quelqu'un a payé pour que la 17 reste fermée.
!Milo
Et ce quelqu'un a laissé ton nom sur le registre.
:ajouter:indices:2
:ajouter:confiance:1
:goto:suite-milo

.mort
!Iris
Comment il est mort ?
!Milo
On l'a trouvé assis devant la fenêtre. Ouverte.
!Milo
Le médecin a dit crise cardiaque. La fenêtre était au troisième étage.
!Milo
Et il n'y a pas de balcon.
:ajouter:indices:2
:goto:suite-milo

.au-courant
!Iris
Tu m'as l'air au courant de beaucoup de choses.
!Milo
Je fais les nuits. Les nuits, ça rend bavard.
!Milo
Ou ça rend sourd, c'est selon.
!Milo
Tiens. Prends ça.
!Milo
*Il te tend une clé portant le numéro 17. Elle est chaude.*
!Béa
Tu avais une clé ?
!Milo
J'ai toujours eu une clé. C'est la sienne.
:ajouter:indices:2
:ajouter:confiance:1
:goto:suite-milo

.suite-milo
!Béa
On monte, ou on discute encore ?
!Milo
Le couloir du troisième est condamné depuis l'accident.
!Milo
Mais la porte de service, au fond, elle, elle n'est pas condamnée.
!Milo
Je vous laisse choisir. Moi, je redescends à l'accueil.
!Milo
Si quelqu'un sonne, je n'ai rien vu.
:ajouter:temps:1

!!monter
« On passe par la porte de service. »
« On monte par l'escalier principal, tant pis. »
« Milo, reste avec nous. »
!!
:if:monter:1:service
:if:monter:2:principal
:if:monter:3:rester
!Iris
Milo, reste avec nous.
!Milo
Ce n'est pas prévu au contrat.
!Béa
Milo.
!Milo
Bon. Mais je préviens : je ne monte pas le premier.
:ajouter:confiance:1
:goto:montee

.service
!Iris
On passe par la porte de service.
!Béa
Toujours les détours, toi.
!Béa
Tu sais que c'est comme ça que tu es partie, la dernière fois ?
!Iris
C'est comme ça que je suis partie, oui.
:ajouter:temps:1
:goto:montee

.principal
!Iris
On monte par l'escalier principal, tant pis.
!Béa
Les marches grincent. Tout l'hôtel va savoir qu'on est là.
!Béa
Mais c'est plus court.
:ajouter:temps:-1
:goto:montee

::chapitre La chambre 17

.montee
!Béa
Troisième étage. Ça sent encore la peinture.
!Milo
Ça sent la peinture depuis trois ans. Personne ne peint rien.
!Béa
La 17. La voilà.
!Béa
La serrure a été changée. Ce n'est plus la même.
!Milo
C'est normal. On change la serrure quand on veut que quelqu'un ne rentre plus.
!Iris
Mais alors, qui a la nouvelle clé ?
!Milo
Bonne question.
!Milo
Tiens, regarde sous le paillasson.

*Sous le paillasson, une carte de visite. Un seul mot : « Reviens quand tu veux ». Aucun nom.*

!Béa
C'est l'écriture de qui ?
!Milo
De personne. C'est imprimé.
!Béa
Iris, il faut décider. On ouvre avec ta clé, ou on appelle quelqu'un ?

!!ouvrir
« J'ouvre avec ma clé. »
« Appelle la police, Béa. »
« Milo, ouvre avec la clé de service. »
!!
:if:ouvrir:1:ma-cle
:if:ouvrir:2:police
:if:ouvrir:3:cle-service
!Iris
Milo, ouvre avec la clé de service.
!Milo
Je n'aurais pas dû te parler de cette clé.
!Milo
*Il insère la clé. La porte s'ouvre sans un bruit.*
!Béa
Une serrure qui ne résiste pas. C'est presque décevant.
:ajouter:temps:1
:goto:interieur

.ma-cle
!Iris
J'ouvre avec ma clé.
!Béa
Tu as gardé ta clé ? Après trois ans ?
!Iris
Je n'ai jamais pu la jeter.
!Béa
*Tu insères la clé. Elle tourne. La porte s'ouvre.*
!Béa
Elle t'attendait, cette chambre.
:ajouter:confiance:2
:goto:interieur

.police
!Iris
Appelle la police, Béa.
!Béa
Ils vont mettre une heure. Et ils vont tout salir.
!Milo
Elle a raison. La police, ici, ça ne vient que pour les morts.
!Béa
*Elle compose quand même le numéro. Ça sonne dans le vide.*
!Béa
Pas de réseau. Évidemment.
:ajouter:temps:1
:ajouter:confiance:-1
:goto:interieur

.interieur
!Béa
Oh.
!Milo
Ne touchez à rien.
!Béa
Iris... il y a une table dressée.
!Béa
Deux couverts. Deux tasses. Et un gâteau.
!Milo
Le gâteau n'était pas là tout à l'heure. Je suis monté à minuit.
!Béa
Il est encore tiède.
:ajouter:indices:1

_Ils se tournent tous vers toi, comme si tu étais censée comprendre._

!Iris
Qui a fait ça ?
!Milo
Personne n'a de clé. À part toi. Et peut-être l'autre.
!Béa
L'autre ?
!Milo
Je n'ai pas dit ça.
!Béa
Tu viens de le dire.
!Milo
*Il se tait et regarde la fenêtre.*

!!gateau
« Il y a un mot sous l'assiette. »
« Béa, tu as une idée de qui fait ça ? »
« Milo, qui est cet autre ? »
!!
:if:gateau:1:mot
:if:gateau:2:bea-idee
:if:gateau:3:autre
!Iris
Milo, qui est cet autre ?
!Milo
Quelqu'un qui connaît la chambre mieux que moi.
!Milo
Quelqu'un qui avait une clé avant qu'on change la serrure.
!Béa
Tu parles de qui ?
!Milo
Je ne sais plus. C'est l'heure où je ne sais plus.
:ajouter:indices:1
:goto:suite-gateau

.bea-idee
!Iris
Béa, tu as une idée de qui fait ça ?
!Béa
Moi ? Non.
!Béa
*Elle regarde ailleurs. Tu connais ce regard.*
!Béa
Enfin. Il y avait quelqu'un, avant. Un homme qui venait voir la chambre.
!Béa
Pas pour dormir.
:ajouter:indices:2
:ajouter:confiance:-1
:goto:suite-gateau

.mot
!Iris
Il y a un mot sous l'assiette.
!Béa
Lis-le.
!Iris
« Tu n'es pas obligée de rester cette fois. »
!Béa
Cette fois.
!Milo
Cette fois, ça veut dire qu'il y a eu une autre fois.
:ajouter:indices:2
:goto:suite-gateau

.suite-gateau
!Milo
Vous entendez ?
!Béa
Quoi ?
!Milo
Le couloir. Quelqu'un marche.
!Béa
On n'a touché à rien, promis.
!Milo
*Il éteint la lumière. L'obscurité est totale.*
!Milo
Ne bougez pas. S'il vous plaît.
:ajouter:temps:1

_Un pas. Puis un autre. Quelqu'un s'arrête devant la porte. Une clé cherche la serrure. Elle ne trouve pas. Puis le pas s'éloigne._

!Béa
On a failli avoir de la compagnie.
!Milo
La serrure l'a arrêté. Donc ce n'était pas quelqu'un qui a la nouvelle clé.
!Milo
Donc c'était quelqu'un qui avait l'ancienne.
:ajouter:indices:1

!!intrus
« On le suit. Tout de suite. »
« On reste. On éteint tout et on attend. »
« Béa, tu connais cette démarche ? »
!!
:if:intrus:1:suivre
:if:intrus:2:attendre
:if:intrus:3:demarche
!Iris
Béa, tu connais cette démarche ?
!Béa
Non. Je...
!Béa
Attends. Oui. Un pas lourd, à droite.
!Béa
C'est la démarche de mon père.
!Milo
Ton père est mort, Béa.
!Béa
Je sais.
:ajouter:indices:2
:ajouter:confiance:1
:goto:suite-intrus

.suivre
!Iris
On le suit. Tout de suite.
!Milo
C'est dangereux.
!Béa
C'est surtout la seule occasion.
!Milo
*Vous sortez. Le couloir est vide. Au bout, une porte se referme doucement.*
:ajouter:temps:2
:ajouter:indices:1
:goto:suite-intrus

.attendre
!Iris
On reste. On éteint tout et on attend.
!Milo
Bonne idée.
!Béa
Jusqu'à quand ?
!Milo
Jusqu'à ce que quelqu'un s'impatiente.
!Milo
*Vous attendez. Une heure ? Deux ? La bougie du gâteau s'éteint toute seule.*
:ajouter:temps:-1
:goto:suite-intrus

.suite-intrus
!Béa
Iris, il faut que je te dise quelque chose.
!Milo
Pas maintenant.
!Béa
Maintenant. Parce que dans une heure, je ne pourrai plus.
!Béa
La lettre. Je ne l'ai pas reçue ce matin.
!Béa
Je l'ai écrite moi-même. Et je l'ai mise sous ma porte.
!Milo
Quoi ?
!Béa
Je voulais que tu reviennes. Je voulais que tu voies cette chambre.
!Béa
Parce que quelqu'un a continué à y venir. Pendant trois ans.
!Béa
Et chaque fois, il laissait quelque chose de toi.

!!aveu
« Tu m'as menti depuis le début. »
« Qui continuait à venir ? »
« Pourquoi tu ne me l'as pas dit plus tôt ? »
!!
:if:aveu:1:colere
:if:aveu:2:qui
:if:aveu:3:pourquoi-tot
!Iris
Pourquoi tu ne me l'as pas dit plus tôt ?
!Béa
Parce que tu ne m'aurais pas crue.
!Béa
Parce que je n'étais pas sûre moi-même.
!Béa
Parce que j'avais peur que ce soit moi.
:ajouter:confiance:1
:ajouter:indices:1
:goto:suite-aveu

.colere
!Iris
Tu m'as menti depuis le début.
!Béa
Je sais. Je suis désolée.
!Béa
Mais je t'ai fait revenir. C'est tout ce qui compte.
!Iris
Ce n'est pas à toi de décider ce qui compte.
!Milo
Elle a raison, Béa.
:ajouter:confiance:-2
:goto:suite-aveu

.qui
!Iris
Qui continuait à venir ?
!Béa
Je ne l'ai jamais vu.
!Béa
Je trouvais des affaires. Des bougies. Des lettres.
!Béa
Toujours rangées. Toujours propres.
!Béa
Comme si quelqu'un préparait la chambre pour un invité qui n'arrive jamais.
:ajouter:indices:2
:goto:suite-aveu

.suite-aveu
!Milo
Il y a quelqu'un d'autre que nous trois dans cet hôtel.
!Milo
Et ce quelqu'un connaît le code de l'alarme.
!Milo
Je viens de le désactiver, et il était déjà désactivé.
!Béa
Depuis quand ?
!Milo
Depuis trois ans, probablement.
!Béa
Iris. S'il te plaît. Décide.
:ajouter:temps:1

!!decider
« On fouille la chambre. Tout. Maintenant. »
« On redescend et on bloque l'hôtel. »
« On appelle l'autre. Celui qui a laissé la lettre. »
!!
:if:decider:1:fouiller
:if:decider:2:bloquer
:if:decider:3:appeler
!Iris
On appelle l'autre. Celui qui a laissé la lettre.
!Béa
Tu n'as pas de numéro.
!Milo
Si. Sur le mot sous l'assiette, il y a un numéro au dos.
!Béa
Tu ne l'avais pas dit !
!Milo
Je viens de le voir.
:ajouter:indices:1
:ajouter:temps:1
:goto:suite-decider

.fouiller
!Iris
On fouille la chambre. Tout. Maintenant.
!Béa
Je prends la penderie.
!Milo
Je m'occupe du bureau.
!Béa
Iris, viens voir.
!Béa
Sous la pile de draps. Il y a un carnet.
!Béa
À ton nom.
:ajouter:indices:2
:goto:suite-decider

.bloquer
!Iris
On redescend et on bloque l'hôtel.
!Milo
Les portes de secours ne se bloquent pas. C'est la loi.
!Béa
On peut au moins bloquer l'accueil.
!Milo
On peut. Ça ne bloquera pas celui qui est déjà à l'intérieur.
:ajouter:temps:1
:ajouter:confiance:1
:goto:suite-decider

::chapitre Le carnet

.suite-decider
!Béa
Iris. Regarde la fenêtre.
!Béa
Elle est entrouverte.
!Milo
Je l'avais fermée. Je ferme toujours.
!Béa
Il y a une odeur de cigarette. Quelqu'un vient de fumer ici.
!Milo
Le gérant fumait. Il fumait à cette fenêtre.
!Béa
Le gérant est mort.
!Milo
Je sais.
:ajouter:indices:1

*Tu t'approches de la fenêtre. Sur le rebord, un cendrier. Trois mégots. Le dernier est encore chaud.*

!Béa
Iris, ne te penche pas.
!Milo
Si tu te penches, tu verras la courette.
!Milo
Il y a une porte cochère qui donne sur la ruelle.
!Béa
Milo, pourquoi tu sais tout ça ?
!Milo
Parce que je l'ai vécu.
!Milo
Ce n'est pas une menace, Béa. C'est une confidence.
:ajouter:indices:1

!!fenetre
« Tu as déjà sauté par cette fenêtre, Milo ? »
« On descend dans la courette. »
« Béa, sors de cette chambre. »
!!
:if:fenetre:1:saute
:if:fenetre:2:courette
:if:fenetre:3:sors
!Iris
Béa, sors de cette chambre.
!Béa
Quoi ?
!Iris
Sors. Maintenant.
!Béa
*Elle hésite. Puis elle recule vers la porte.*
!Béa
Je ne te laisse pas. Je descends juste jusqu'à l'accueil.
!Milo
Bonne décision, Iris.
:ajouter:confiance:1
:ajouter:temps:1
:goto:suite-fenetre

.saute
!Iris
Tu as déjà sauté par cette fenêtre, Milo ?
!Milo
Non.
!Milo
Mais quelqu'un l'a fait. La nuit de la mort du gérant.
!Milo
Je l'ai vu tomber. Je n'ai pas vu qui c'était.
!Milo
Et le lendemain, on m'a dit que c'était lui.
!Béa
Mais tu viens de dire qu'il était assis !
!Milo
J'ai dit ce qu'on m'a dit.
:ajouter:indices:3
:ajouter:confiance:1
:goto:suite-fenetre

.courette
!Iris
On descend dans la courette.
!Milo
Par la fenêtre ?
!Iris
Par la porte cochère, Milo. Tu connais le chemin.
!Milo
*Il te regarde un long moment.*
!Milo
Oui. Je connais le chemin.
:ajouter:temps:2
:goto:suite-fenetre

.suite-fenetre
!Milo
Écoutez.
!Béa
Encore ?
!Milo
Non. Écoutez vraiment.
*Un bruit métallique. Une clé dans une serrure, au bout du couloir. Cette fois, elle tourne.*
!Béa
La porte de service.
!Milo
Quelqu'un entre.
!Béa
Iris, on fait quoi ?
:ajouter:temps:1

!!entree
« On va à sa rencontre. »
« On se cache dans la penderie. »
« Milo, va voir. Tu es chez toi ici. »
!!
:if:entree:1:rencontre
:if:entree:2:cacher
:if:entree:3:milo-voir
!Iris
Milo, va voir. Tu es chez toi ici.
!Milo
Je préfère quand je ne suis pas chez moi.
!Milo
*Il sort dans le couloir. Un silence. Puis sa voix, très calme.*
!Milo
Iris. Béa. Venez.
:ajouter:temps:1
:goto:suite-entree

.rencontre
!Iris
On va à sa rencontre.
!Béa
Sans arme ?
!Iris
On n'a pas d'arme. On a des questions.
!Béa
*Vous avancez. Le couloir est vide, mais la porte de service est ouverte sur la nuit.*
:ajouter:confiance:1
:ajouter:indices:1
:goto:suite-entree

.cacher
!Iris
On se cache dans la penderie.
!Béa
À deux ?
!Milo
À trois. Poussez.
!Milo
*Vous entrez dans la penderie. L'odeur est celle de draps anciens.*
!Milo
Personne ne ferme jamais complètement cette porte. C'est ce qui la sauve.
:ajouter:temps:1
:ajouter:indices:1
:goto:suite-entree

.suite-entree
!Béa
C'est lui.
!Milo
C'est qui, lui ?
!Béa
Mon père. Mon père est debout dans le couloir.
!Milo
Ton père est mort, Béa.
!Béa
Je sais ce que j'ai enterré.
!Béa
Mais je reconnais cette veste.
!Milo
Iris.
!Milo
C'est à toi de parler. C'est ta chambre.
:ajouter:indices:2

!!pere
« Monsieur ? Je suis Iris. »
« Béa, tu es sûre de ce que tu vois ? »
« Milo, prends la lampe torche et éclaire-le. »
!!
:if:pere:1:parler
:if:pere:2:sure
:if:pere:3:lampe
!Iris
Milo, prends la lampe torche et éclaire-le.
!Milo
*Le faisceau balaie le couloir. La silhouette se fige.*
!Milo
Il est là. Il est vraiment là.
!Béa
Papa ?
:ajouter:temps:1
:goto:suite-pere

.parler
!Iris
Monsieur ? Je suis Iris.
!Béa
Iris, non, ne...
!Iris
Je suis Iris. Vous m'avez écrit.
!Iris
Pourquoi ?
!Béa
*La silhouette ne bouge pas. Puis une voix, très basse.*
!Béa
Ce n'est pas mon père. La voix est différente.
:ajouter:indices:2
:ajouter:confiance:1
:goto:suite-pere

.sure
!Iris
Béa, tu es sûre de ce que tu vois ?
!Béa
La veste. La démarche. Le...
!Béa
Non. Attends.
!Béa
Ce n'est pas lui. C'est quelqu'un qui porte sa veste.
!Milo
Qui porterait la veste d'un mort ?
!Béa
Quelqu'un qui a fouillé le grenier.
:ajouter:indices:2
:goto:suite-pere

.suite-pere
!Milo
Il ne bouge plus. Il attend.
!Béa
Iris, parle-lui. Il n'y a que toi qu'il écoute.
!Milo
Ou il n'écoute personne. On ne sait pas.
:ajouter:temps:1

!!silhouette
« Pourquoi la chambre 17 ? »
« Qu'est-ce que vous voulez de moi ? »
« Vous êtes le gérant, c'est ça ? »
!!
:if:silhouette:1:pourquoi-17
:if:silhouette:2:veut
:if:silhouette:3:gerant
!Iris
Vous êtes le gérant, c'est ça ?
!Milo
*La silhouette se retourne. Le faisceau de la lampe éclaire un visage.*
!Milo
Non.
!Béa
Oh.
!Béa
C'est le frère du gérant. Il a hérité de l'hôtel.
:ajouter:indices:1
:goto:suite-silhouette

.pourquoi-17
!Iris
Pourquoi la chambre 17 ?
!Béa
*La silhouette fait un pas. Puis un autre. Elle s'arrête au seuil de la chambre.*
!Béa
Il montre la table. Les deux couverts.
!Béa
Il pointe Iris. Puis moi.
!Milo
Il veut qu'on s'assoie.
:ajouter:indices:2
:goto:suite-silhouette

.veut
!Iris
Qu'est-ce que vous voulez de moi ?
!Béa
*La silhouette lève la main. Elle tient une enveloppe.*
!Milo
Ne la prends pas.
!Béa
Elle porte ton nom, Iris.
:ajouter:indices:2
:ajouter:confiance:1
:goto:suite-silhouette

.suite-silhouette
!Milo
Il faut que je vous dise.
!Milo
Je ne fais pas les nuits ici depuis trois mois.
!Milo
Je fais les nuits ici depuis trois ans.
!Béa
Trois ans ?
!Milo
Depuis la nuit où tu es partie, Iris.
!Milo
Je t'ai vue partir. Je t'ai vue prendre la porte de service.
!Milo
Et je n'ai rien dit.
:ajouter:indices:2

!!milo-aveu
« Tu savais que quelqu'un venait ici ? »
« Pourquoi tu n'as rien dit ? »
« Tu m'as laissée partir. C'est tout ce qui compte. »
!!
:if:milo-aveu:1:savait
:if:milo-aveu:2:rien-dit
:if:milo-aveu:3:laissee
!Iris
Tu m'as laissée partir. C'est tout ce qui compte.
!Milo
Ce n'est pas un compliment.
!Iris
Ce n'en est pas un.
!Milo
*Il baisse la lampe.*
:ajouter:confiance:-1
:goto:suite-milo-aveu

.savait
!Iris
Tu savais que quelqu'un venait ici ?
!Milo
Je le savais. Je le voyais passer.
!Milo
Je ne l'ai jamais dénoncé.
!Milo
Parce que chaque fois qu'il venait, il nettoyait.
!Milo
Et un hôtel propre, ça se vend mieux.
:ajouter:indices:2
:ajouter:confiance:-1
:goto:suite-milo-aveu

.rien-dit
!Iris
Pourquoi tu n'as rien dit ?
!Milo
Parce que tu étais partie. Et que ça valait mieux pour toi.
!Béa
C'est à elle de décider, Milo.
!Milo
Je sais.
!Milo
C'est bien pour ça que je n'ai rien dit.
:ajouter:confiance:1
:ajouter:indices:1
:goto:suite-milo-aveu

.suite-milo-aveu
!Béa
Attendez.
!Béa
La silhouette. Elle a disparu.
!Milo
La porte de service est refermée.
!Béa
Il a laissé l'enveloppe sur le lit.
!Milo
Iris. Tu l'ouvres ?
:ajouter:temps:1
:ajouter:indices:1

::chapitre La lettre

*L'enveloppe contient une feuille pliée en quatre. L'écriture est celle du carnet. Et celle du mot sur la porte. Toutes les trois sont identiques.*

!Béa
Iris ?
!Iris
Ce n'est pas mon écriture. Ce n'est pas la tienne non plus.
!Milo
Alors c'est celle de qui ?
!Béa
Lis.
!Iris
« Chambre 17. Le 14. Trois ans.
!Iris
Tu es partie parce que tu as vu quelqu'un tomber.
!Iris
Tu as cru que c'était ta faute.
!Iris
Ce n'était pas ta faute.
!Iris
C'était un accident. Et l'accident a un nom.
!Iris
Il s'appelle le silence.
!Iris
Reviens quand tu veux. »
!Béa
Ce n'est pas une lettre. C'est un aveu.
!Milo
De qui ?
:ajouter:indices:2

_Tu te souviens, maintenant. Cette nuit-là. La fenêtre. Un homme sur le rebord. Et toi, qui n'as rien dit, parce que tu ne savais pas quoi dire._

!Milo
Iris.
!Milo
La nuit où tu es partie. Tu as vu quelqu'un tomber ?
!Béa
Milo, laisse-la.
!Milo
Non. Il faut qu'elle le dise. Une fois.
:ajouter:temps:1

!!aveu-final
« Oui. J'ai vu. »
« Non. Je ne me souviens de rien. »
« J'ai vu quelqu'un tomber. Et j'ai cru que c'était lui qui avait sauté. »
!!
:if:aveu-final:1:oui
:if:aveu-final:2:non
:if:aveu-final:3:cru
!Iris
J'ai vu quelqu'un tomber. Et j'ai cru que c'était lui qui avait sauté.
!Milo
Lui ?
!Iris
Le gérant. Je l'ai vu sur le rebord. Il fumait.
!Iris
Et puis il n'était plus là.
!Béa
Tu as cru qu'il s'était jeté.
!Iris
Oui.
!Milo
Mais il n'était pas seul.
:ajouter:indices:3
:goto:suite-aveu-final

.oui
!Iris
Oui. J'ai vu.
!Béa
Qui ?
!Iris
Je ne sais plus. Un homme. Sur le rebord.
!Iris
Il fumait. Et puis il n'était plus là.
!Milo
Tu as vu tomber le gérant.
!Iris
Je ne sais pas qui est tombé.
:ajouter:indices:2
:goto:suite-aveu-final

.non
!Iris
Non. Je ne me souviens de rien.
!Milo
Menteuse.
!Béa
Milo !
!Milo
C'est son droit. C'est son silence.
!Milo
Mais le silence, ça se paie. C'est écrit dans la lettre.
:ajouter:confiance:-2
:goto:suite-aveu-final

.suite-aveu-final
!Béa
Iris. Il y a une chose que je ne t'ai pas dite.
!Béa
Cette nuit-là, j'étais dans le couloir.
!Béa
J'ai vu quelqu'un sur le rebord. Et j'ai vu quelqu'un d'autre dans la chambre.
!Milo
Qui ?
!Béa
Toi, Milo.
!Milo
Quoi ?
!Béa
Tu étais dans la chambre 17. Tu tenais la fenêtre ouverte.
!Milo
Je l'ai ouverte pour aérer. Il fumait tellement.
!Béa
Tu l'as poussé ?
!Milo
Je l'ai retenu.
:ajouter:indices:3
:ajouter:confiance:1

_Le silence tombe. Milo ne fuit pas ton regard._

!Milo
Je l'ai retenu. Et il m'a dit de lâcher.
!Milo
Il m'a dit : « Laisse-moi. C'est mieux pour tout le monde. »
!Milo
J'ai lâché.
!Béa
Oh, Milo.
!Milo
Voilà. C'est tout. Il n'y a rien d'autre.
!Milo
Le frère a hérité de l'hôtel. Il a hérité du silence aussi.
!Milo
Et chaque année, il rallumait la chambre 17. Pour que quelqu'un finisse par revenir.
!Milo
Toi, Iris.
:ajouter:indices:2

!!final
« Pourquoi moi ? »
« Le frère. Il est encore là ? »
« On appelle la police. Pour de vrai, cette fois. »
!!
:if:final:1:pourquoi-moi
:if:final:2:frere
:if:final:3:police-vraie
!Iris
On appelle la police. Pour de vrai, cette fois.
!Milo
Le réseau ne passe pas.
!Béa
Milo. Tu as un téléphone fixe à l'accueil.
!Milo
Il est débranché.
!Béa
Alors rebranche-le.
!Milo
*Il te regarde. Puis il descend.*
:ajouter:confiance:1
:ajouter:temps:1
:goto:suite-final

.pourquoi-moi
!Iris
Pourquoi moi ?
!Milo
Parce que tu étais la seule à avoir vu la fenêtre ouverte.
!Milo
La seule à pouvoir dire que ce n'était pas un suicide.
!Milo
Le frère a passé trois ans à s'assurer que tu ne le dises jamais.
!Milo
En te faisant revenir. En te faisant douter.
!Béa
Il voulait laver la chambre. Pas la vérité.
:ajouter:indices:1
:goto:suite-final

.frere
!Iris
Le frère. Il est encore là ?
!Béa
Il est parti par la porte de service. Mais il n'est pas allé loin.
!Milo
La courette. Il habite la courette.
!Béa
Alors allons-y.
!Milo
*Il te regarde. Puis il hoche la tête.*
:ajouter:confiance:1
:ajouter:temps:1
:goto:suite-final

.suite-final
!Béa
Iris. Il faut décider de ce qu'on fait de tout ça.
!Béa
Milo a lâché quelqu'un. Moi, j'ai menti pendant trois ans.
!Béa
Toi, tu as vu et tu t'es tue.
!Béa
On est tous un peu coupables.
!Milo
Sauf que l'un de nous a fini par écrire une lettre.
!Milo
Et l'un de nous a fini par revenir.
:ajouter:temps:1

_La chambre 17 est silencieuse. La table est toujours dressée. Deux couverts. Le gâteau est froid._

:si:confiance:2:fin-verite
:si:indices:6:fin-cachee
:goto:fin-commune

.fin-verite
!!dernier-choix
« Je reste. Et je parle. À tout le monde. »
« Je pars. Mais je laisse la porte ouverte. »
!!
:if:dernier-choix:1:rester
:if:dernier-choix:2:partir
!Iris
Je reste. Et je parle. À tout le monde.
!Béa
Tu es sûre ?
!Iris
Je n'ai rien dit pendant trois ans. J'ai eu le temps de réfléchir.
!Iris
Milo a lâché la main d'un homme. Moi, j'ai laissé tomber la vérité.
!Iris
Ce n'est pas la même chose. Mais ça se répare pareil.
!Milo
Le frère va venir. Il va vouloir négocier.
!Iris
Qu'il vienne. On a le carnet. On a la lettre. On a un témoin.
!Béa
Un témoin ?
!Iris
Toi.
:ajouter:indices:1
:fin

.partir
!Iris
Je pars. Mais je laisse la porte ouverte.
!Béa
Tu laisses tout en plan ?
!Iris
Je laisse la chambre ouverte. À toi de la fermer.
!Iris
Milo, descends avec moi. Tu as un téléphone à rebrancher.
!Milo
Et le frère ?
!Iris
Il a passé trois ans à préparer cette chambre pour moi.
!Iris
Il va bien finir par comprendre que je ne suis pas un invité.
!Iris
Je suis un témoin.
:ajouter:confiance:1
:fin

.fin-cachee
!Béa
Attends.
!Béa
La lettre. Relis la dernière ligne.
!Iris
« Reviens quand tu veux. »
!Béa
Non. Le dos. Il y a une phrase au dos.
!Milo
Je n'ai pas vu de phrase.
!Béa
Parce que tu n'as pas regardé au bon endroit.
!Béa
*Tu retournes la feuille. Une ligne, minuscule, tracée au crayon.*
!Iris
« Le 14, à minuit, sous la courette. »
!Milo
C'est ce soir.
!Béa
Il nous attend.
!Iris
Alors allons-y. Tous les trois.
!Milo
Même moi ?
!Iris
Surtout toi.
:ajouter:confiance:1
:ajouter:indices:1
!Béa
Tu sais ce que tu fais ?
!Iris
Oui. Pour la première fois depuis trois ans.
!Iris
Le gérant a sauté. Milo l'a lâché. Le frère a effacé la chambre.
!Iris
Et moi, j'ai regardé la fenêtre se fermer.
!Iris
Ce soir, on l'ouvre. Et on la laisse ouverte.
:fin

.fin-commune
!Béa
Iris. Tu veux qu'on reste ?
!Iris
Je ne sais pas encore.
!Milo
On a le temps. La chambre 17 ne va pas s'envoler.
!Béa
Elle s'est déjà envolée une fois.
!Béa
Une chambre, ça ne s'envole pas. Ça se referme.
!Iris
Alors laissons-la ouverte.
!Milo
Et le frère ?
!Iris
Il viendra. Il trouvera la porte ouverte.
!Iris
Et cette fois, il y aura quelqu'un pour l'attendre.
!Béa
Tu promets ?
!Iris
Je ne promets rien. Mais je ne pars plus en courant.
:fin