---
title: Jobs
description: The eleven jobs of Picness Valley, the mayor, and how to give them.
sidebar:
  order: 2
---

A villager with no job only does everyone's tasks: picking up, carrying, building. To give them a job, **right-click** what they should do: a tree makes them a lumberjack, a rock a stone collector, a mine a miner, a building site a carpenter, an item on the ground a carrier. They then keep that job and work on their own. A bubble above their head shows the order they received.

| | Job | What they do |
|---|---|---|
| <img class="pv-icon" src="/icons/jobs/forester.webp" alt="" /> | **Lumberjack** | First picks up logs on the ground, then cuts trees anywhere on the map. Does not plant. |
| <img class="pv-icon" src="/icons/jobs/ranger.webp" alt="" /> | **Ranger** | Job of the villagers of a Ranger's Cabin: picks up, cuts and **replants** only inside its circle. |
| <img class="pv-icon" src="/icons/jobs/gatherer.webp" alt="" /> | **Gatherer** | Picks berries and, in autumn, mushrooms. Also digs up the stumps of marked bushes. |
| <img class="pv-icon" src="/icons/jobs/marketgardener.webp" alt="" /> | **Market Gardener** | Job of the villagers of a Market Gardener's Hut: picks inside its circle first, then further away, and **plants** the bushes placed around the hut. |
| <img class="pv-icon" src="/icons/jobs/miner.webp" alt="" /> | **Stone Collector** | First puts away stones on the ground, then breaks rocks into stone. |
| <img class="pv-icon" src="/icons/jobs/mineworker.webp" alt="" /> | **Miner** | Job of the villagers assigned to a [mine](/en/wiki/batiments/#resources): they go down the tunnel and come out with a stone, an iron or a crystal, depending on the quarry. They always finish their trip. |
| <img class="pv-icon" src="/icons/jobs/builder.webp" alt="" /> | **Carpenter** | Builds buildings, roads and bridges, and **demolishes** what you order destroyed. |
| <img class="pv-icon" src="/icons/jobs/woodcutter.webp" alt="" /> | **Woodcutter** | Splits logs into firewood in the Woodcutting Workshop, then takes firewood to half-empty houses. Does not cut trees. |
| <img class="pv-icon" src="/icons/jobs/farmer.webp" alt="" /> | **Farmer** | Ploughs and harvests the potato fields, and puts away the potatoes left on the ground. |
| <img class="pv-icon" src="/icons/jobs/carrier.webp" alt="" /> | **Carrier** | First puts away items left on the ground, then supplies building sites and workshops, then fills half-empty houses with firewood and food. No building needed: right-click an item on the ground. |
| <img class="pv-icon" src="/icons/jobs/peddler.webp" alt="" /> | **Logistician** | The same work, **in the order you choose** on the card of their Logistics Center, with their **wheelbarrow**: they fetch it in the morning and bring it back in the evening; while pushing it, they walk **50 % faster** and carry **8 kg** instead of 2 kg. |

The **mayor** is not a job: it is an adult chosen at the [town hall](/en/wiki/factions/#the-mayor), who keeps their own.

Villagers under 1 year old are a <img class="pv-res" src="/icons/jobs/child.webp" alt="" /> **Child**: they do not work.

## The job comes first
An adult with a job (except carriers and logisticians) works in this order:

1. the **items of their job** left on the ground: logs for lumberjacks and rangers, stones for stone collectors, berries and mushrooms for gatherers and market gardeners;
2. the **tasks of their job**: for carpenters, building sites, demolitions, roads and bridges; farmers harvest, pick up potatoes from the ground, then plough; woodcutters then take firewood to half-empty houses;
3. the rest: feeding campfires, then everyone's tasks (picking up, carrying, building).

Their needs always come first, as does firewood for their own house when it runs low.

## Assigning villagers to a building
Right-clicking some buildings **assigns** the selected villagers to them:

| Building | Places | Job given |
|---|---|---|
| Ranger's Cabin | 3 | Ranger |
| Market Gardener's Hut | 2 | Market Gardener |
| Woodcutting Workshop | 1 | Woodcutter |
| Mine | 2 | Miner |
| Logistics Center | 2 (one per wheelbarrow) | Logistician |
| *(none: right-click an item on the ground)* | no limit | Carrier |

A Ranger's Cabin with no ranger assigned neither cuts nor plants. Its rangers replant according to the number of trees in the circle and the cabin's "Target trees" slider (50 to 150): they stop planting once the target is reached (see [Buildings](/en/wiki/batiments/)). An order to cut or pick does not take a ranger or a market gardener away from their hut.

:::tip[Carrier or logistician?]
The **carrier** tidies the village without building anything, but a villager told to pick up an item loses their former job. The **logistician** needs a Logistics Center, but walks faster and carries more: the right choice when building sites and houses are far from the stores.
:::

### Logistician priorities
The card of each **Logistics Center** shows five labels. **Drag them** to change the order: its logisticians always do the first possible work on the list. By default:

1. supply building sites;
2. pick up items on the ground;
3. supply workshops;
4. bring food to houses;
5. bring firewood to houses.

The order only applies to **that center**: with two of them, one can feed the houses while the other supplies the building sites. Carriers always keep the same order.

## The Jobs page
The **Jobs** button on the bar at the top right (or **F3**) opens the jobs page of the population window, with the number of villagers in each job (carrier and logistician share a row):

- the **right arrow** gives the job to a random villager, jobless ones first;
- the **left arrow** takes it from a random villager, who becomes jobless;
- the **padlock** locks a job: its villagers are no longer removed by the arrows.
