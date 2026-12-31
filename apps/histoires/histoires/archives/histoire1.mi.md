::titre La porte du 4B
::perso Camille;droite;#d92323
::perso Bruno;gauche;#0b6e99
::perso Yolande;gauche;#b06a00
::perso Sasha;gauche;#7a3fa0
::perso Lina;gauche;#2e7d4f
::utilisateur Camille

:definir:confiance:0
:definir:indices:0
:definir:police:0
:definir:preuve:0

::chapitre Chapitre 1 — L'appel de trois heures

!Bruno
Camille ? Bruno. Le concierge du 14, rue des Tanneurs.
!Bruno
Vous m'avez dépanné l'hiver dernier. La porte du 2A.
!Camille
Je me souviens. Il est trois heures dix.
!Bruno
Je sais. Je suis désolé.
!Bruno
C'est le 4B. La porte est fermée de l'intérieur.
!Camille
Fermée de l'intérieur. Ça veut dire quoi, au juste ?
!Bruno
Ça veut dire que ma clé n'entre plus. Et que la lumière est allumée.
!Camille
Le 4B. C'est pas chez monsieur Ferrand ?
!Bruno
Monsieur Ferrand est mort en novembre.
!Bruno
Il y a six mois, Camille.

*Le combiné grésille. Dehors, la pluie fait un bruit de papier froissé.*

!Bruno
Je vous en prie. Je ne peux pas appeler les flics pour ça.
!Bruno
Si c'est rien, je passe pour un imbécile. Si c'est quelque chose, je passe pour quoi ?

!!premier-appel
J'arrive. Vingt minutes.
Vous avez prévenu la police, oui ou non ?
Pourquoi moi et pas le serrurier de permanence ?
!!

:if:premier-appel:1:appel-un
:if:premier-appel:2:appel-deux
!Bruno
Parce que le serrurier de permanence, c'est mon beau-frère.
!Bruno
Il appelle la police avant même d'avoir garé sa camionnette.
:ajouter:indices:1
:goto:appel-suite

.appel-un
:ajouter:confiance:1
!Bruno
Merci. Je laisse le porche ouvert et la lumière de la cage d'escalier.
:goto:appel-suite

.appel-deux
:ajouter:police:1
!Bruno
Pas encore. Ils vont tout casser, et après ils partiront.
!Camille
Et s'il y a quelqu'un derrière cette porte ?
!Bruno
…
!Bruno
Justement.
:goto:appel-suite

.appel-suite
!Camille
J'arrive. Ne touchez à rien. Et ne frappez pas.
!Bruno
Pourquoi ?
!Camille
Parce que si quelqu'un est dedans, je préfère le savoir avant qu'il sache que je suis là.
!Bruno
D'accord. Je vous attends en bas.

::chapitre Chapitre 2 — Le palier du troisième

*Vingt-deux minutes plus tard. Le porche est entrouvert. Ça sent le chou-fleur froid et le détergent.*

!Bruno
C'est au troisième. L'ascenseur est en panne depuis mars.
!Camille
Vous m'avez dit le 4B.
!Bruno
Le 4B, c'est au troisième. Il n'y a pas de quatrième.
!Camille
…
!Bruno
Ne me regardez pas comme ça. Je n'ai pas dormi.

*L'escalier tourne. Au troisième étage, une porte s'ouvre avant qu'ils y arrivent.*

!Yolande
Alors, c'est elle ?
!Bruno
Yolande, rentrez chez vous.
!Yolande
J'ai soixante-treize ans et je dors quatre heures par nuit. Vous voulez que je fasse quoi ?
!Yolande
Yolande Picard, 4A. Je suis la voisine.
!Camille
Camille. Serrurière.
!Yolande
Je sais ce que vous êtes. Bruno a téléphoné devant ma porte.
!Yolande
Il a dit « la serrurière » avec la voix qu'il prend pour dire « le médecin ».

*Le palier sent le café. Sur le paillasson du 4B, deux paires de chaussures. Une petite, une grande.*

!!palier
Yolande, qu'est-ce que vous entendez depuis six mois ?
Bruno, vous ne montez plus jamais ici ?
*Tu t'accroupis devant la serrure.*
!!

:if:palier:1:palier-un
:if:palier:2:palier-deux
*Cylindre à six goupilles, marque allemande. Ce n'est pas le modèle de l'immeuble.*
*Le laiton brille encore autour de la vis du bas. Posé depuis peu.*
*Sur le chant du bois, une éraflure nette, faite à la perceuse.*
!Camille
Quelqu'un a changé cette serrure. Et pas un bricoleur.
!Bruno
Qui ferait une chose pareille ?
!Camille
Quelqu'un qui savait ce qu'il faisait. Et qui a pris son temps.
:ajouter:indices:1
:goto:palier-suite

.palier-un
:ajouter:indices:1
!Yolande
La chasse d'eau. Tous les matins, six heures et quart.
!Yolande
Et le café. Deux tasses. Une seule personne ne fait pas deux tasses.
!Camille
Vous êtes montée voir ?
!Yolande
Je suis vieille, pas folle.
!Yolande
Il y a deux mois, je l'ai croisée dans l'escalier. Une gamine. Elle descendait acheter du pain.
!Yolande
Elle m'a dit bonjour. Elle avait les yeux de quelqu'un qui n'a pas dormi.
:goto:palier-suite

.palier-deux
:ajouter:indices:1
!Bruno
Plus depuis décembre.
!Camille
Pourquoi décembre ?
!Bruno
Parce qu'en décembre, le courrier de monsieur Ferrand a recommencé à s'accumuler.
!Bruno
Je suis monté. La porte était déjà fermée. Ma clé ne rentrait plus.
!Bruno
J'ai laissé le courrier devant la porte. Le lendemain, il n'était plus là.
:goto:palier-suite

.palier-suite
!Yolande
Bon. Vous l'ouvrez, cette porte ?
!Camille
Je n'ouvre pas un logement sans mandat si le locataire est décédé.
!Bruno
Le locataire est décédé, justement.
!Yolande
Le locataire est décédé, mais il y a quelqu'un qui fait chauffer de l'eau dedans.

*Un bruit derrière la porte. Un pas. Puis plus rien.*

!Camille
Il y a quelqu'un.
!Bruno
Vous en êtes sûre ?
!Camille
Non. C'est pour ça que je vais frapper.

::chapitre Chapitre 3 — La voix derrière la porte

!!frapper
Frapper doucement et te présenter.
Frapper fort, comme un huissier.
Ne rien dire et écouter.
!!

:if:frapper:1:frapper-un
:if:frapper:2:frapper-deux
*Tu colles ton oreille au bois.*
*Une chaise. Un téléphone. Une voix jeune, qui chuchote.*
!Lina
Sasha, il y a quelqu'un sur le palier. Ils sont deux. Je te jure.
*Puis un clic.*
!Camille
Elle a appelé quelqu'un. Sasha.
!Yolande
Sasha ? La petite infirmière qui venait chez Ferrand ?
:ajouter:indices:1
:goto:frapper-suite

.frapper-un
:ajouter:confiance:1
!Camille
Bonjour. Je m'appelle Camille. Je suis serrurière.
!Camille
Je n'ouvrirai pas votre porte. Je veux juste savoir si tout va bien.
*Silence. Puis, tout contre le bois :*
!Lina
Vous êtes qui ?
!Camille
Camille. Et vous ?
!Lina
…
!Lina
Je suis la petite-fille de monsieur Ferrand.
:goto:frapper-suite

.frapper-deux
!Camille
Ouvrez. Police.
*Le pas s'arrête net. Un bruit de chaise. Un souffle.*
!Bruno
Vous avez dit police ?
!Camille
J'ai menti. C'est peut-être ce qui nous sauve.
*Derrière la porte, plus rien. Le silence est devenu épais.*
:ajouter:confiance:-1
:goto:frapper-suite

.frapper-suite
*Des pas dans l'escalier. Rapides, légers, deux marches à la fois.*

!Sasha
Bonjour. Qu'est-ce que vous faites devant cette porte ?
!Camille
Et vous ?
!Sasha
Sasha. J'étais l'aide-soignante de monsieur Ferrand.
!Sasha
J'ai encore des affaires à lui, à l'intérieur. Je venais les chercher.
!Camille
À trois heures et demie du matin ?
!Sasha
Je travaille de nuit. C'est maintenant que je suis libre.

*Elle a les mains dans les poches. Elle regarde la porte, pas toi.*

!Yolande
Mensonge. Elle vient tous les soirs à la même heure. Avec un sac de courses.
!Sasha
Yolande…
!Yolande
Je dis ce que je vois. Vous voulez que je dise autre chose ?

!!sasha
Vous avez une clé de ce logement ?
Qui a changé cette serrure ?
Vous connaissez la fille qui est derrière cette porte ?
!!

:if:sasha:1:sasha-un
:if:sasha:2:sasha-deux
:ajouter:confiance:1
!Sasha
…
!Sasha
Lina.
!Sasha
Elle a dix-neuf ans. Elle n'a nulle part où aller.
!Camille
C'est la petite-fille de Ferrand ?
!Sasha
C'est ce qu'elle dit. Et je la crois.
:goto:sasha-suite

.sasha-un
:ajouter:indices:1
!Sasha
J'avais une clé. Elle ne marche plus depuis janvier.
!Camille
Qui l'a changée ?
!Sasha
Pas moi.
*Elle répond trop vite.*
:goto:sasha-suite

.sasha-deux
:ajouter:indices:1
!Sasha
Le propriétaire. Après le décès.
!Camille
Le propriétaire habite Marseille. Il n'est pas monté depuis un an.
!Sasha
Alors je ne sais pas.
!Yolande
Elle ment mal. Ça se voit. Ça se soigne, mais ça se voit.
:goto:sasha-suite

.sasha-suite
!Bruno
Attendez. Personne n'a parlé de faire entrer quelqu'un ici.
!Sasha
Personne n'a rien fait du tout, Bruno. C'est bien le problème.
!Camille
Il y a une chose que je ne comprends pas.
!Camille
Si cette jeune fille est la petite-fille de monsieur Ferrand, elle a le droit d'être là.
!Yolande
Elle a le droit. Mais elle n'a pas de papiers. Elle a fui quelque chose.
!Sasha
Yolande !
!Yolande
Quoi ? À un moment, il faut arrêter de faire semblant.

*Un silence. En dessous, la pluie.*

!Sasha
Elle est arrivée la semaine où il est mort. Elle n'a pas eu le temps de le voir.
!Sasha
L'enterrement, c'était le jeudi. Elle est restée derrière tout le monde, avec un sac à dos.
!Sasha
Je lui ai donné la clé. Je lui ai dit : tu as jusqu'à l'inventaire.
!Camille
Quel inventaire ?
!Bruno
Le notaire. Il vient lundi. Pour vider l'appartement.

*Lundi. Dans trois jours.*

!!interieur
« Lina, ouvrez. Je veux juste vous voir. »
« Sasha. La serrure, c'est vous qui l'avez changée. »
« Sans l'accord du notaire, je n'ouvre rien. »
!!

:if:interieur:1:interieur-un
:if:interieur:2:interieur-deux
!Camille
Sans l'accord du notaire, je n'ouvre rien.
!Bruno
Merci. Enfin quelqu'un de raisonnable.
!Yolande
Raisonnable. C'est le mot qu'on met sur les lâches quand ils ont de bonnes manières.
:goto:interieur-suite

.interieur-un
:ajouter:confiance:1
!Camille
Lina. Ouvrez. Je veux juste vous voir.
*Un long silence. Puis le verrou. Puis la chaîne.*
!Lina
Vous êtes toute seule ?
!Camille
Non.
!Lina
Alors non.
:goto:interieur-suite

.interieur-deux
:ajouter:indices:1
!Camille
Sasha. La serrure, c'est vous.
!Sasha
…
!Sasha
Oui. J'ai payé un collègue. Six goupilles. Deux cent quarante euros.
!Camille
Pour qu'un propriétaire absent ne puisse pas relouer la chambre d'un mort.
!Sasha
Pour qu'une gamine de dix-neuf ans puisse dormir.
:goto:interieur-suite

.interieur-suite
!Lina
Vous parlez tous fort.
!Lina
Je vous entends depuis tout à l'heure.
!Camille
Lina, je m'appelle Camille. Je peux vous parler, juste vous et moi ?
!Lina
Non. Vous parlerez à tout le monde.
!Lina
Ils veulent tous décider pour moi. Même Sasha.
!Sasha
Lina…
!Lina
C'est vrai. Tu veux que je parte avant lundi, comme ça tout le monde est tranquille.
!Sasha
Je veux que tu sois en sécurité.
!Lina
Tu veux surtout que je ne sois plus là quand ton chef demandera comment une inconnue a eu une clé.
!Sasha
…
!Yolande
La petite a raison. Elle voit clair, cette gamine.

!!lina
« Qu'est-ce que vous cherchez dans cet appartement, Lina ? »
« Vous avez quelque chose qui prouve que vous êtes sa petite-fille ? »
« Je peux vous aider, mais il faut me faire confiance. »
!!

:if:lina:1:lina-un
:if:lina:2:lina-deux
:ajouter:confiance:1
!Lina
Pourquoi je vous ferais confiance ? Je ne vous connais pas.
!Camille
Parce que je suis la seule sur ce palier qui n'a rien à perdre.
!Camille
Bruno a peur pour son poste. Sasha a peur pour son diplôme. Yolande a peur de passer pour une folle.
!Camille
Moi, on m'a réveillée à trois heures du matin pour quatre-vingts euros.
!Lina
…
!Lina
C'est vrai ?
!Camille
C'est vrai.
:goto:lina-suite

.lina-un
:ajouter:indices:1
:definir:preuve:1
!Lina
Des lettres.
!Lina
Mon père en a reçu toute sa vie. Une par mois. Tampon de Lyon.
!Lina
Il ne les a jamais ouvertes. Il les a mises dans une boîte.
!Camille
Et la boîte est ici ?
!Lina
Dans le placard de l'entrée. Je l'ai vue le premier soir.
:goto:lina-suite

.lina-deux
:ajouter:indices:1
:definir:preuve:1
!Lina
J'ai une photo. Lui, mon père, et moi bébé.
!Lina
Mon père est mort l'an dernier. Le mois d'avant, il m'a dit : va voir ton grand-père, il habite au 14 rue des Tanneurs.
!Lina
Je suis venue. Il était mort depuis six jours.
!Camille
Six jours ?
!Lina
C'est Sasha qui l'a trouvé. Elle avait la clé.
:goto:lina-suite

.lina-suite
*La porte s'entrouvre. Une chaîne. Un visage. Dix-neuf ans, peut-être moins.*
*Elle a les yeux de quelqu'un qui n'a pas dormi depuis six mois.*

!Lina
Vous pouvez entrer. Mais vous, tout seul.

*Bruno recule d'un pas. Yolande serre les lèvres.*

!Yolande
Allez-y. Je garde le palier.

::chapitre Chapitre 4 — Ce qu'il y a dans le placard

*L'appartement est propre. Trop propre pour six mois d'abandon. Un lit fait dans le salon.*

*Sur la table, deux tasses. Un cahier. Une photo encadrée, posée face contre bois.*

!Lina
Je n'ai rien volé.
!Camille
Je ne vous ai rien demandé.
!Lina
Vous allez me demander.
!Camille
Vous avez sans doute raison.

*Elle te regarde. Elle attend.*

!!appartement
« Montrez-moi la boîte de lettres. »
« Parlez-moi de votre père. »
« Qu'est-ce que Sasha veut vraiment ? »
!!

:if:appartement:1:appart-un
:if:appartement:2:appart-deux
:ajouter:confiance:1
!Lina
Sasha veut que je parte avant lundi.
!Lina
Elle dit que c'est pour moi. Mais si je pars, elle garde son poste et personne ne saura qu'elle a donné une clé.
!Camille
Et vous, vous voulez quoi ?
!Lina
Je veux qu'on me laisse trois jours.
:goto:appart-suite

.appart-un
:ajouter:indices:1
:definir:preuve:1
*Elle ouvre le placard de l'entrée. Une boîte en carton, ficelée avec de la laine.*
*Une cinquantaine de lettres. Toutes à l'encre bleue. Toutes décachetées proprement, puis recollées.*
!Camille
Elles sont ouvertes.
!Lina
Non. Elles ont été ouvertes et refermées. Par lui.
!Lina
Il les lisait. Il ne répondait jamais.
:goto:appart-suite

.appart-deux
:ajouter:indices:1
:definir:preuve:1
!Lina
Il s'appelait Théo. Il habitait Lyon. Il réparait des radios.
!Lina
Il m'a élevée seul. Il ne parlait jamais de son père.
!Lina
Le mois avant de mourir, il m'a donné une adresse et il m'a dit : vas-y. Prends ce qu'il te donnera.
!Camille
Qu'est-ce qu'il devait vous donner ?
!Lina
Je ne sais pas. Il est mort avant de me le dire.
:goto:appart-suite

.appart-suite
*Sur le rebord de la fenêtre, un pot de basilic. Arrosé ce matin.*

!Lina
Le notaire vient lundi à neuf heures.
!Lina
S'il me trouve ici, il appelle la police. Je n'ai pas de bail, pas de papiers, rien.
!Camille
Vous avez un passeport ?
!Lina
Mon père n'a jamais fait les démarches. Je suis née à la maison.
!Camille
…
!Lina
Vous avez le droit de me trouver bizarre.
!Camille
Je vous trouve surtout très seule.

*Vous ressortez. La porte se referme derrière vous. La chaîne, le verrou.*

!Bruno
Alors ?
!Camille
Alors il y a une jeune fille de dix-neuf ans dans cet appartement.
!Bruno
Et qu'est-ce que je mets dans mon rapport ?
!Yolande
Rien. Tu ne mets rien. Tu as déjà mis beaucoup de choses dans ta vie, Bruno.
!Sasha
Elle ne tiendra pas trois jours sans que quelqu'un parle.

:si:police:>=:1:final-police
*En bas, une voiture passe au ralenti. Puis s'éloigne.*
:goto:final-choix

.final-police
*En bas, un moteur. Un gyrophare bleu balaie la façade, deux fois, puis s'éteint.*
!Bruno
C'est eux ? Vous les avez appelés ?
!Camille
Vous m'avez demandé si j'avais prévenu la police. J'ai répondu que je réfléchirais.
!Bruno
Vous n'avez pas dit ça.
!Camille
Non. Mais ça aurait pu.
:goto:final-choix

.final-choix
!Camille
Il est quatre heures moins le quart. Je dois décider de quelque chose.

!!final
Ouvrir cette porte officiellement et tout écrire dans mon rapport.
Refermer, partir, et dire que la serrure était impossible à ouvrir.
Appeler le notaire. Maintenant. Avec Lina à côté de moi.
!!

:if:final:1:fin-rapport
:if:final:2:fin-porte-close
:si:confiance:<:3:fin-lundi
:si:indices:<:3:fin-lundi
:si:preuve:<:1:fin-lundi
:goto:fin-pacte

.fin-rapport
!Camille
Je vais ouvrir. Et je vais tout écrire.
!Lina
Non.
!Camille
Je suis serrurière, Lina. Pas juge.
*Tu sors la perceuse. Le cylindre cède en deux minutes. La porte s'ouvre sur une fille en tee-shirt trop grand.*
*Le lendemain, ton rapport part chez le notaire. Trois pages, précises, honnêtes.*
*Lundi, à neuf heures, le notaire monte l'escalier avec un serrurier et deux agents.*
*Lina sort avec un sac à dos. Elle ne te regarde pas.*
*Yolande te regarde, elle.*
!Yolande
Vous avez bien travaillé.
*Tu ne réponds pas. Tu ranges la perceuse.*
*Six mois plus tard, tu passes rue des Tanneurs. Le 4B est loué. Une plaque neuve sur la porte. Le basilic est mort.*
:fin

.fin-porte-close
!Camille
Je ne peux pas ouvrir. Je n'ai pas de mandat.
!Sasha
Vous avez une perceuse.
!Camille
J'ai une perceuse et une assurance. Ce n'est pas la même chose.
*Tu redescends l'escalier. Bruno te suit sans un mot. Yolande ne dit rien non plus, ce qui est pire.*
*Dans la voiture, tu écris : « Serrure de sécurité récente, logement occupé, refus d'ouverture. »*
*Tu envoies. Tu dors.*
*Lundi, à neuf heures dix, ton téléphone vibre.*
!Bruno
Ils sont entrés. Elle n'était plus là.
!Bruno
La fenêtre de la cuisine était ouverte. Elle a dû partir avant l'aube.
!Camille
Elle a emporté quelque chose ?
!Bruno
Une boîte en carton. Le notaire a dit que ce n'était pas important.
*Tu penses à la boîte. Tu penses à une fille qui avait six mois de retard sur sa propre vie.*
*Tu ne sauras jamais si elle a trouvé ce qu'elle cherchait.*
:fin

.fin-lundi
!Camille
J'appelle le notaire.
!Lina
Vous avez le numéro ?
!Camille
J'ai le numéro. Je n'ai pas la preuve.
*Tu appelles. Tu expliques. Le notaire écoute, poliment, comme on écoute un embouteillage.*
*Il dit qu'il viendra lundi avec la police. Il dit qu'il ne peut pas faire autrement.*
*Lina regarde le sol. Sasha regarde ses chaussures. Yolande regarde le mur.*
!Lina
Merci quand même.
*Lundi, à neuf heures, la porte s'ouvre de l'extérieur. Lina est assise sur le lit, le sac à ses pieds.*
*Elle n'a rien dit à personne. Elle a juste attendu.*
*Sasha a démissionné le vendredi. Bruno a été muté. Yolande a arrêté de dormir quatre heures par nuit : elle en dort six maintenant, et elle dit que c'est pire.*
*Toi, tu as ouvert la porte. C'est ton métier. Tu ne sais toujours pas si c'était ton rôle.*
:fin

.fin-pacte
!Camille
Personne n'appelle personne. On va faire ça proprement.
!Camille
Lina, sortez la boîte. Sasha, vous montez avec moi chez le notaire demain matin.
!Sasha
Il va me renvoyer.
!Camille
Il va surtout devoir expliquer pourquoi une aide-soignante a changé une serrure pour empêcher un propriétaire de jeter une orpheline à la rue.
!Sasha
…
!Camille
Yolande, vous venez aussi. Vous êtes le témoin. Vous avez entendu la chasse d'eau pendant six mois.
!Yolande
J'ai entendu bien plus que ça.
!Camille
Bruno, vous gardez la clé. La nouvelle. Et vous ne la donnez à personne avant lundi.
!Bruno
Je vais perdre mon poste.
!Yolande
Tu vas surtout le garder, ton poste. C'est le seul sur ce palier que personne ne peut remplacer.
*Tu ouvres ton carnet et tu écris trois lignes. Tu les lis à voix haute.*
!Camille
« Serrure changée par un tiers. Logement occupé par une descendante. Intervention suspendue à la vérification de filiation. »
!Camille
Je ne dis pas qui a changé la serrure. Je dis qu'elle a été changée.
!Sasha
Vous ne dites pas tout.
!Camille
C'est vrai. C'est juste incomplet.
*Lundi, à neuf heures, le notaire monte l'escalier. Il y a du monde sur le palier. Cinq personnes, ce qui n'arrive jamais au troisième étage du 14 rue des Tanneurs.*
*La boîte est sur la table. Les lettres sont étalées par ordre de date. La première est datée de 1987.*
*Le notaire lit trois lignes. Il s'arrête. Il lit tout.*
*Il demande à Lina le prénom de son père. Il demande le nom de jeune fille de sa mère.*
*Puis il referme la boîte et dit qu'il reviendra jeudi avec un confrère.*
*Jeudi, il revient.*
*Tu es déjà partie travailler. C'est Yolande qui te raconte tout, en trois messages, à six heures du matin.*
!Yolande
La filiation est reconnue. Provisoirement.
!Yolande
Elle a le droit d'habiter là jusqu'à ses vingt et un ans.
!Yolande
Elle a mis du basilic neuf sur la fenêtre.
*Tu ranges ton téléphone. Tu as une serrure à ouvrir rue de la Glacière.*
*Tu penses à Bruno, qui a gardé sa clé. À Sasha, qui a gardé son poste. À Yolande, qui dort enfin six heures.*
*Tu ne sais pas si c'était ton rôle. Tu sais que c'était ton palier.*
:fin