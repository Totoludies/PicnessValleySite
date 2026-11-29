---
title: Métiers
description: Les dix métiers de Picness Valley, et comment les attribuer.
sidebar:
  order: 2
---

Un habitant sans métier ne fait que les tâches de tous : ramasser, porter, construire. Pour lui donner un métier, faites un **clic droit** sur ce qu'il doit faire : un arbre en fait un bûcheron, un rocher un mineur, un chantier un bâtisseur, un objet au sol un porteur. Il garde ensuite ce métier et travaille seul. Une bulle au-dessus de sa tête montre l'ordre reçu.

| | Métier | Ce qu'il fait |
|---|---|---|
| <img class="pv-icon" src="/icons/jobs/forester.webp" alt="" /> | **Bûcheron** | Ramasse d'abord les bûches au sol, puis coupe les arbres partout sur la carte. Ne plante pas. |
| <img class="pv-icon" src="/icons/jobs/ranger.webp" alt="" /> | **Garde forestier** | Métier des habitants d'une cabane du garde forestier : ramasse, coupe et **replante** seulement dans son cercle. |
| <img class="pv-icon" src="/icons/jobs/gatherer.webp" alt="" /> | **Cueilleur** | Cueille les baies et, en automne, les champignons. Extrait aussi les souches des buissons marqués. |
| <img class="pv-icon" src="/icons/jobs/marketgardener.webp" alt="" /> | **Maraîcher** | Métier des habitants d'une cabane du maraîcher : cueille d'abord dans son cercle, puis plus loin, et **plante** les buissons posés autour de sa cabane. |
| <img class="pv-icon" src="/icons/jobs/miner.webp" alt="" /> | **Mineur** | Casse les rochers pour en tirer de la pierre. |
| <img class="pv-icon" src="/icons/jobs/builder.webp" alt="" /> | **Bâtisseur** | Construit les bâtiments, les routes et les ponts, et **démolit** ce que vous faites détruire. |
| <img class="pv-icon" src="/icons/jobs/woodcutter.webp" alt="" /> | **Fendeur** | Fend les bûches en bois de chauffe dans l'atelier de coupe de bois. N'abat pas d'arbres. |
| <img class="pv-icon" src="/icons/jobs/farmer.webp" alt="" /> | **Cultivateur** | Laboure et récolte les champs de pommes de terre. |
| <img class="pv-icon" src="/icons/jobs/carrier.webp" alt="" /> | **Porteur** | Range d'abord les objets laissés au sol, puis livre les chantiers et les ateliers, puis remplit de bois et de nourriture les maisons à moitié vides. Sans bâtiment : un clic droit sur un objet au sol suffit. |
| <img class="pv-icon" src="/icons/jobs/peddler.webp" alt="" /> | **Logisticien** | Le même travail, pour les habitants du centre logistique, avec sa **brouette** : il la prend le matin et la rapporte le soir ; en la poussant, il marche **50 % plus vite** et porte **deux fois plus** à chaque livraison. |

Les moins de 1 an ont le statut <img class="pv-res" src="/icons/jobs/child.webp" alt="" /> **Enfant** : ils ne travaillent pas.

## Attacher des habitants à un bâtiment
Un clic droit sur certains bâtiments y **attribue** les habitants sélectionnés :

| Bâtiment | Places | Métier donné |
|---|---|---|
| Cabane du garde forestier | 3 | Garde forestier |
| Cabane du maraîcher | 2 | Maraîcher |
| Atelier de coupe de bois | 1 | Fendeur |
| Centre logistique | 2 (une par brouette) | Logisticien |
| *(aucun : clic droit sur un objet au sol)* | sans limite | Porteur |

Une cabane du garde forestier sans garde attaché ne coupe ni ne plante. Ses gardes replantent selon le nombre d'arbres du cercle : 2 plantations après chaque coupe sous 80 arbres, 1 de 80 à 99, plus aucune à partir de 100. Un ordre de coupe ou de cueillette ne retire pas à un garde forestier ou à un maraîcher sa cabane.

:::tip[Porteur ou logisticien ?]
Le **porteur** range le village sans rien construire, mais un habitant à qui l'on demande de ramasser un objet perd son ancien métier. Le **logisticien** demande un centre logistique, mais va plus vite et porte plus : c'est le bon choix quand les chantiers et les maisons sont loin des stocks.
:::

## La page Métiers
Le bouton **Métiers** de la barre à droite de la frise des saisons (ou **F2**) ouvre la page des métiers de la fenêtre de la population, avec le nombre d'habitants de chaque métier (porteur et logisticien partagent une ligne) :

- la **flèche droite** donne le métier à un habitant tiré au hasard, sans emploi d'abord ;
- la **flèche gauche** le retire à un habitant tiré au hasard, qui devient sans emploi ;
- le **cadenas** bloque un métier : ses habitants ne sont plus retirés par les flèches.
