---
title: Mécaniques de jeu
description: Santé, faim, froid, fatigue, sommeil, chauffage, stockage, récolte, routes, opinions et difficulté dans Picness Valley, avec les chiffres du jeu.
sidebar:
  order: 0
---

Cette page réunit les règles qui font vivre (ou mourir) votre village. Les durées sont données à la vitesse ×1 : une **journée dure 5 minutes** et une **année 1 heure** (voir [Saisons](/wiki/saisons/)).

## Santé et mort
Chaque habitant a **100 points de vie**. Il meurt quand il tombe à 0, ou quand [Zebor](/wiki/evenements/#le-repas-de-zebor) le dévore.

| Situation | Effet sur les points de vie | En pratique |
|---|---|---|
| Faim **ou** chaleur sous 30 % | −0,5 PV par seconde | mort en 3 min 20 environ |
| Faim **et** chaleur sous 30 % | −1,5 PV par seconde (3 fois plus vite) | mort en un peu plus d'une minute |
| Faim et chaleur **au moins à 50 %** | +0,25 PV par seconde | santé pleine en moins de 7 min |
| Entre les deux | rien ne change | |
| **En feu** | −20 PV, puis −5 PV par seconde | environ 16 s pour atteindre l'eau |
| **Coup d'un bandit** | −20 PV | mort au cinquième coup |

À la mort, un message avec un crâne dit pourquoi : « … est mort de faim ! », « … de froid ! », « … a été brûlé par le dragon ! », « … a été tué par un bandit ! » ou « … a été dévoré par Zebor ! », et une bulle crâne reste quelques secondes au-dessus du corps. L'habitant lâche ce qu'il portait, s'effondre et son corps reste au sol un quart d'année avant de s'effacer.

## Les besoins
| | Jauge | Baisse | Ce que fait l'habitant |
|---|---|---|---|
| <img class="pv-icon" src="/icons/needs/food.webp" alt="" /> | **Faim** | ×0,5 endormi, ×1 éveillé, ×1,5 au travail | Sous **50 %**, il laisse son travail pour aller manger, jusqu'à 60 %. |
| <img class="pv-icon" src="/icons/needs/cold.webp" alt="" /> | **Chaleur** | selon la température | Sous **30 %**, il abandonne sa tâche pour aller se réchauffer. |
| <img class="pv-icon" src="/icons/needs/energy.webp" alt="" /> | **Énergie** | sans rien faire, et plus vite au travail | Sous **10 %**, il est fatigué : il s'arrête et va se reposer jusqu'à 60 %. |

Une **bulle** au-dessus de sa tête annonce chaque besoin : poulet rôti pour la faim, flocon pour le froid, fatigue, transat pour le repos, Zzz pour le sommeil. D'autres bulles signalent un manque : **pas de nourriture**, **pas de chauffage**, **pas de maison**. Le détail de ses priorités est sur la page [Habitants](/wiki/habitants/).

### Manger
- Il mange chez lui, ou dans un stockage atteignable, un aliment après l'autre jusqu'à 60 % de sa jauge. Chaque aliment rend ses calories : **baies 50, champignons 40, pommes de terre 30**, 100 = jauge pleine.
- Un habitant **sans maison**, ou qui ne peut pas l'atteindre, va manger dans le stockage ou l'atelier le plus proche qui a de la nourriture (jamais dans la maison d'un autre), jusqu'à 60 % de sa jauge.
- S'il n'y a rien dans les réserves, il va manger la **nourriture laissée au sol** à 30 cases ou moins.
- S'il a les mains pleines, il mange d'abord la nourriture qu'il porte, puis range le reste, ou le pose au sol si aucun stockage n'a de place. Sous 50 % de faim, s'il peut trouver à manger, il mange avant d'obéir à vos ordres.

### Se réchauffer
La chaleur suit la **température** que ressent l'habitant :

| Température ressentie | Jauge de chaleur |
|---|---|
| Plus de 30 °C | remonte ×3 |
| 20 à 30 °C | remonte ×2 |
| 10 à 20 °C | remonte |
| 5 à 10 °C | ne bouge pas |
| −5 à 5 °C | baisse |
| −10 à −5 °C | baisse ×2 |
| Moins de −10 °C | baisse ×3 |

- Dans sa maison, il ressent la température de la maison : celle du dehors, plus **5 °C** dans une maison simple ou **8 °C** dans une [maison de pierre](/wiki/batiments/#habitation), plus 10 °C quand le feu brûle.
- Près d'un **feu de camp** allumé (8 cases), il gagne aussi 10 °C ; un habitant qui a froid vient s'y réchauffer, mains tendues.
- **Mouillé** par la pluie, il ressent jusqu'à 4 °C de moins et perd sa chaleur plus vite. Il sèche à la maison, plus vite si le feu brûle, ou dehors par temps sec.

### Se reposer et dormir
| Situation | Énergie |
|---|---|
| Sans rien faire, en marchant | −1 |
| Au travail | −2 |
| Au travail à 28 °C ou plus, ou à −6 °C ou moins | −3 |
| Au repos | +1 (deux fois plus vite sur un banc) |
| En dormant | remonte jusqu'au plein à la maison, jusqu'à 80 % dehors |

- Fatigué (sous 10 %), il arrête de travailler et **ignore vos ordres** jusqu'à 60 %. Il se repose chez lui ou sur un [banc](/wiki/batiments/#décorations) à 30 cases ou moins, sinon par terre.
- Le repos ne dépasse pas **60 %** ; seul le **sommeil** remplit la jauge.
- Chaque soir, les adultes vont **se coucher** entre 22 h 30 et 23 h 30 et dorment 7 heures ; les enfants dorment de 21 h à 7 h. Sans maison atteignable, ils vont se coucher **autour du feu de camp**, d'abord un feu allumé, sinon par terre, là où ils sont.

## Se chauffer
1. Les **bûcherons** et les **gardes forestiers** abattent les arbres : chaque arbre adulte donne **5 bûches**.
2. Le **fendeur** de l'atelier de coupe de bois fend chaque bûche en **2 bois de chauffe**.
3. Les habitants rapportent du bois chez eux dès qu'il en reste moins de 5 à la maison, et remplissent les feux de camp ; les **logisticiens** livrent aussi les maisons à moitié vides.
4. Sous **9 °C** dehors (réglable maison par maison), une maison allume un bois de chauffe : il brûle **12 heures** et la réchauffe de **10 °C**. La cheminée fume et les fenêtres s'allument la nuit.

:::caution[La limite de bois de chauffe]
Le village arrête de fendre une fois atteinte la **limite globale de bois de chauffe** (20 par défaut). Montez-la depuis la fiche de l'atelier de coupe de bois avant l'hiver si vous avez beaucoup de maisons.
:::

## Stocker
Sans stockage ni chantier qui ait de la place, ce qui est récolté reste **au sol**, jusqu'à **100** du même objet par terre ; au-delà, la récolte s'arrête. C'est la première chose à vérifier quand vos habitants restent les bras croisés.

| Stockage | Ce qu'il garde |
|---|---|
| Petite aire de stockage | Pierre, fer, cristaux, bûches, bois de chauffe : 9 piles de 4 |
| Petit cellier | 100 nourritures |
| Cabane du maraîcher | 12 baies et 20 souches |
| Atelier de coupe de bois | 10 bûches et 40 bois de chauffe |
| Maison simple, maison de pierre | 5 bois de chauffe et 5 nourritures |
| Feu de camp | 5 bois de chauffe (pour lui seul) |

Une étiquette sur parchemin, au-dessus des bâtiments, montre la quantité de chaque objet.

## Récolter
Toutes les ressources de la carte se récoltent sans les marquer : un **clic droit** avec des habitants sélectionnés leur donne le métier qui va avec, puis ils continuent seuls sur toute la carte.

- **Arbres** : abattus, ils laissent **5 bûches** au sol, alignées dans le sens de la chute. Ramasser les bûches au sol est la première mission des bûcherons. Un jeune arbre met **un an** à devenir coupable.
- **Rochers** : 10, 5 ou 1 pierre selon leur taille, 1 par coup. Le rocher rapetisse, puis disparaît.
- **[Carrières](/wiki/ressources/#carrières)** : une mine posée dessus donne 1 pierre, 1 fer ou 1 cristal par trajet, sans jamais s'épuiser.
- **Buissons à baies** : 5 baies, 1 par cueillette. +4 au printemps, +2 en hiver.
- **Champignons** : 1 par touffe, en automne seulement.
- **Champs** : 1 pomme de terre par case, 6 jours après le labour, en toute saison.
- **Souches** : un buisson marqué « Extraire la souche » est déraciné par un cueilleur, qui rapporte la souche à la cabane du maraîcher.

Après une récolte, l'habitant porte lui-même ce qu'il a récolté au stockage le plus proche qui l'accepte, puis reprend son travail.

### Capacité de port
Chaque objet a un poids, et chaque habitant une capacité de port :

| Objet | Poids |
|---|---|
| Bûche, pierre, fer, cristal, souche | 2 kg |
| Pomme de terre, baie, champignon, bois de chauffe | 1 kg |

| Habitant | Capacité |
|---|---|
| Enfant | 1 kg |
| Adulte | 2 kg |
| Logisticien avec sa brouette | 8 kg |

Un tas trop lourd est pris en plusieurs fois. Avant d'aller déposer, un habitant qui a encore de la place ramasse le **tas du même objet le plus proche** (ou cueille un autre buisson s'il est maraîcher), à 12 cases au plus. Le poids s'affiche au survol des objets et des compteurs de ressources.

## Construire
Un bâtiment posé devient un chantier : **défrichage** (20 % de l'avancement), **livraison** des matériaux (30 %), **construction** par un bâtisseur (50 %). Le coût et le **temps de construction** de chaque bâtiment sont sur la page [Bâtiments](/wiki/batiments/#tous-les-bâtiments-en-un-coup-dœil), l'ordre pour les débloquer sur l'[Arbre des bâtiments](/wiki/arbre-des-batiments/). Un bâtiment détruit laisse au sol la moitié de ses matériaux ; le champ, les routes et les ponts ne rendent rien. Un bâtiment **brûlé** ne laisse que des cendres.

## Se déplacer
| Sol | Vitesse de marche |
|---|---|
| Herbe, terre | normale |
| Route de terre, pont de bois | +20 % |
| Route pavée, pont de pierre | +35 % |
| Logisticien avec sa brouette, en plus | +50 % |

Les habitants font un détour par les routes dès que le trajet y gagne un peu de temps, marchent au milieu, contournent les bâtiments et ne traversent pas les champs. Ils entrent dans les bâtiments par la porte.

## Couples et naissances
Les habitants se mettent en couple, partagent une maison et ont des enfants : le détail est sur la page [Habitants](/wiki/habitants/#couples-et-familles).

## Les opinions
Chaque habitant a **100 points d'opinion**, partagés entre les quatre [courants de pensée](/wiki/factions/). Le courant le plus fort lui donne sa couleur ; à égalité, il garde l'ancienne.

| Ce qui change une opinion | Effet |
|---|---|
| Entrer dans le cercle d'une [sculpture](/wiki/batiments/#sculptures) | +1 point pour le courant de la sculpture |
| Écouter un [sermon du maire](/wiki/factions/#le-maire) | +3 points pour le courant du maire |

Ces points sont pris à un autre courant, au hasard. Une bulle « +3 % » avec l'emblème du courant les montre pendant 3 secondes. C'est l'opinion qui décide si un adulte [accepte d'être sacrifié](/wiki/evenements/#qui-accepte-).

## Difficulté
Choisie à l'écran **Nouvelle partie**, elle règle trois sensibilités et deux menaces. Pour les sensibilités, 100 % correspond à la vitesse d'origine du jeu.

| Niveau | Froid | Faim | Fatigue | Appétit du dragon | Bandits |
|---|---|---|---|---|---|
| Facile | 20 % | 20 % | 20 % | 6 % | 20 % |
| Normal (par défaut) | 50 % | 50 % | 50 % | 12 % | 50 % |
| Difficile | 100 % | 100 % | 100 % | 20 % | 100 % |
| Paramétrable | à votre goût | à votre goût | à votre goût | à votre goût | à votre goût |

La sensibilité au froid ralentit la perte de chaleur, celle à la faim la perte de nourriture, celle à la fatigue l'énergie dépensée. Le repos, lui, ne change pas. L'**appétit du dragon** est la part de la population que Zebor demande à chaque repas, arrondie au-dessus ; les **bandits**, la taille de leur bande par rapport à votre population, arrondie au-dessous.

## Le prix du sang
La vallée est gardée par le dragon **[Zebor](/wiki/dragon/)**, et vos habitants appartiennent à quatre **[courants de pensée](/wiki/factions/)**. Il vous protège des bandits, mais demande une place du sacrifice, puis un repas **chaque année** : des adultes volontaires, que vous choisissez. Sans place ou sans repas, il brûle le village. Toutes les règles sont sur la page [Évènements](/wiki/evenements/).
