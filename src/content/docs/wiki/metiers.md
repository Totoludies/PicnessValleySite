---
title: Métiers
description: Les onze métiers de Picness Valley, le maire, et comment les attribuer.
sidebar:
  order: 2
---

Un habitant sans métier ne fait que les tâches de tous : ramasser, porter, construire. Pour lui donner un métier, faites un **clic droit** sur ce qu'il doit faire : un arbre en fait un bûcheron, un rocher un ramasseur de pierre, une mine un mineur, un chantier un bâtisseur, un objet au sol un porteur. Il garde ensuite ce métier et travaille seul. Une bulle au-dessus de sa tête montre l'ordre reçu.

| | Métier | Ce qu'il fait |
|---|---|---|
| <img class="pv-icon" src="/icons/jobs/forester.webp" alt="" /> | **Bûcheron** | Ramasse d'abord les bûches au sol, puis coupe les arbres partout sur la carte. Ne plante pas. |
| <img class="pv-icon" src="/icons/jobs/ranger.webp" alt="" /> | **Garde forestier** | Métier des habitants d'une cabane du garde forestier : ramasse, coupe et **replante** seulement dans son cercle. |
| <img class="pv-icon" src="/icons/jobs/gatherer.webp" alt="" /> | **Cueilleur** | Cueille les baies et, en automne, les champignons. Extrait aussi les souches des buissons marqués. |
| <img class="pv-icon" src="/icons/jobs/marketgardener.webp" alt="" /> | **Maraîcher** | Métier des habitants d'une cabane du maraîcher : cueille d'abord dans son cercle, puis plus loin, et **plante** les buissons posés autour de sa cabane. |
| <img class="pv-icon" src="/icons/jobs/miner.webp" alt="" /> | **Ramasseur de pierre** | Range d'abord les pierres au sol, puis casse les rochers pour en tirer de la pierre. |
| <img class="pv-icon" src="/icons/jobs/mineworker.webp" alt="" /> | **Mineur** | Métier des habitants attachés à une [mine](/wiki/batiments/#ressources) : il descend dans le tunnel et en ressort avec une pierre, un fer ou un cristal, selon la carrière. Il finit toujours son trajet. |
| <img class="pv-icon" src="/icons/jobs/builder.webp" alt="" /> | **Bâtisseur** | Construit les bâtiments, les routes et les ponts, et **démolit** ce que vous faites détruire. |
| <img class="pv-icon" src="/icons/jobs/woodcutter.webp" alt="" /> | **Fendeur** | Fend les bûches en bois de chauffe dans l'atelier de coupe de bois, puis porte du bois de chauffe aux maisons à moitié vides. N'abat pas d'arbres. |
| <img class="pv-icon" src="/icons/jobs/farmer.webp" alt="" /> | **Cultivateur** | Laboure et récolte les champs de pommes de terre, et range les pommes de terre restées au sol. |
| <img class="pv-icon" src="/icons/jobs/carrier.webp" alt="" /> | **Porteur** | Range d'abord les objets laissés au sol, puis livre les chantiers et les ateliers, puis remplit de bois et de nourriture les maisons à moitié vides. Sans bâtiment : un clic droit sur un objet au sol suffit. |
| <img class="pv-icon" src="/icons/jobs/peddler.webp" alt="" /> | **Logisticien** | Le même travail, **dans l'ordre que vous choisissez** sur la fiche de son centre logistique, avec sa **brouette** : il la prend le matin et la rapporte le soir ; en la poussant, il marche **50 % plus vite** et porte **8 kg** au lieu de 2 kg. |

Le **maire** n'est pas un métier : c'est un adulte choisi à l'[hôtel de ville](/wiki/factions/#le-maire), qui garde le sien.

Les moins de 1 an ont le statut <img class="pv-res" src="/icons/jobs/child.webp" alt="" /> **Enfant** : ils ne travaillent pas.

## Le métier d'abord
Un adulte qui a un métier (sauf porteur et logisticien) travaille dans cet ordre :

1. les **objets de son métier** laissés au sol : bûches pour le bûcheron et le garde forestier, pierres pour le ramasseur de pierre, baies et champignons pour le cueilleur et le maraîcher ;
2. les **tâches de son métier** : pour le bâtisseur, les chantiers, les démolitions, les routes et les ponts ; le cultivateur récolte, ramasse les pommes de terre au sol, puis laboure ; le fendeur porte ensuite du bois de chauffe aux maisons à moitié vides ;
3. le reste : alimenter les feux de camp, puis les tâches de tous (ramasser, porter, construire).

Ses besoins passent toujours avant, ainsi que le bois de chauffe de sa propre maison quand elle en manque.

## Attacher des habitants à un bâtiment
Un clic droit sur certains bâtiments y **attribue** les habitants sélectionnés :

| Bâtiment | Places | Métier donné |
|---|---|---|
| Cabane du garde forestier | 3 | Garde forestier |
| Cabane du maraîcher | 2 | Maraîcher |
| Atelier de coupe de bois | 1 | Fendeur |
| Mine | 2 | Mineur |
| Centre logistique | 2 (une par brouette) | Logisticien |
| *(aucun : clic droit sur un objet au sol)* | sans limite | Porteur |

Une cabane du garde forestier sans garde attaché ne coupe ni ne plante. Ses gardes replantent selon le nombre d'arbres du cercle et la jauge « Arbres visés » de la cabane (50 à 150) : ils arrêtent de planter une fois les arbres visés atteints (voir [Bâtiments](/wiki/batiments/)). Un ordre de coupe ou de cueillette ne retire pas à un garde forestier ou à un maraîcher sa cabane.

:::tip[Porteur ou logisticien ?]
Le **porteur** range le village sans rien construire, mais un habitant à qui l'on demande de ramasser un objet perd son ancien métier. Le **logisticien** demande un centre logistique, mais va plus vite et porte plus : c'est le bon choix quand les chantiers et les maisons sont loin des stocks.
:::

### Les priorités des logisticiens
La fiche de chaque **centre logistique** montre cinq étiquettes. **Glissez-les** pour changer l'ordre : ses logisticiens font toujours le premier travail possible de la liste. Au départ :

1. livrer les chantiers ;
2. ramasser les objets au sol ;
3. livrer les ateliers ;
4. livrer les maisons en nourriture ;
5. livrer les maisons en bois de chauffe.

L'ordre ne vaut que pour **ce centre** : avec deux centres, l'un peut nourrir les maisons pendant que l'autre livre les chantiers. Les porteurs, eux, gardent toujours le même ordre.

## La page Métiers
Le bouton **Métiers** de la barre en haut à droite (ou **F3**) ouvre la page des métiers de la fenêtre de la population, avec le nombre d'habitants de chaque métier (porteur et logisticien partagent une ligne) :

- la **flèche droite** donne le métier à un habitant tiré au hasard, sans emploi d'abord ;
- la **flèche gauche** le retire à un habitant tiré au hasard, qui devient sans emploi ;
- le **cadenas** bloque un métier : ses habitants ne sont plus retirés par les flèches.
