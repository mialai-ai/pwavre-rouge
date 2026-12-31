::titre Le phare de brume
::perso Toi;droite;#d92323
::perso Mara;gauche;#0b6e99
::perso Le gardien;gauche;#5b21b6
::utilisateur Toi
::chapitre L'arrivée
!
*La brume a avalé le port. Seul le phare clignote, trois fois, puis s'éteint.*
!Mara
Tu as vu ? Trois éclats. Ce n'est pas le signal habituel.
!Toi
!!signal
C'est un appel à l'aide.
C'est juste la lampe qui fatigue.
!!
!Mara
:if:signal:1:courage
Alors on y va. Mais je te préviens, je déteste les escaliers.
:ajouter:courage:1
:goto:phare
.courage
:ajouter:courage:2
Tu dis ça, mais tu marches déjà plus vite que moi.
.phare
!
*La porte du phare est entrouverte. Une odeur de sel et de thé froid.*
!Le gardien
Qui va là ? Répondez vite, la marée n'attend pas.
!!reponse
Des amis. On a vu votre signal.
Personne. Juste la brume.
!!
!Le gardien
:if:reponse:2:malin
Personne qui parle, c'est déjà quelqu'un. Entrez.
:ajouter:courage:1
:goto:lampe
.malin
Des amis qui montent sans y être invités… Entrez quand même.
.lampe
!
*En haut, la lampe est intacte. C'est le mécanisme de rotation qui a lâché.*
!Mara
On peut le relancer à la main, mais quelqu'un doit rester ici toute la nuit.
!!decision
Je reste. Rentrez tous les deux.
On se relaie, une heure chacun.
On laisse tomber, la brume se lèvera.
!!
:si:courage:>=:3:brave
:if:decision:3:abandon
!
*La nuit est longue, mais au petit matin, un bateau répond au signal.*
**Fin : la lumière tenue.**
:fin
.brave
!
*Le gardien sourit pour la première fois depuis des années.*
!Le gardien
Trois éclats, c'était notre code, autrefois. Vous l'avez compris sans qu'on vous l'explique.
**Fin : le code des trois éclats.**
:fin
.abandon
!
*Au matin, la brume se lève. Le port est silencieux, et personne ne saura ce que le phare voulait dire.*
**Fin : la brume se lève.**
:fin
