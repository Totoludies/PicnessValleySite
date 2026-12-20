---
title: Game mechanics
description: Health, hunger, cold, fatigue, sleep, heating, storage, harvesting, roads, opinions and difficulty in Picness Valley, with the game's numbers.
sidebar:
  order: 0
---

This page gathers the rules that keep your village alive (or not). Durations are given at ×1 speed: a **day lasts 5 minutes** and a **year 1 hour** (see [Seasons](/en/wiki/saisons/)).

## Health and death
Each villager has **100 health points**. They die when they reach 0, or when [Zebor](/en/wiki/evenements/#zebors-meal) devours them.

| Situation | Effect on health | In practice |
|---|---|---|
| Food **or** warmth below 30 % | −0.5 HP per second | dead in about 3 min 20 |
| Food **and** warmth below 30 % | −1.5 HP per second (3 times faster) | dead in just over a minute |
| Food and warmth **at least 50 %** | +0.25 HP per second | full health in under 7 min |
| In between | nothing changes | |
| **On fire** | −20 HP, then −5 HP per second | about 16 s to reach water |
| **Hit by a bandit** | −20 HP | dead on the fifth hit |

On death, a message with a skull says why: "… has starved to death!", "… has frozen to death!", "… has been burned by the dragon!", "… was killed by a bandit!" or "… was devoured by Zebor!", and a skull bubble stays a few seconds above the body. The villager drops what they carried, collapses, and their body stays on the ground for a quarter of a year before fading away.

## Needs
| | Gauge | Goes down | What the villager does |
|---|---|---|---|
| <img class="pv-icon" src="/icons/needs/food.webp" alt="" /> | **Food** | ×0.5 asleep, ×1 awake, ×1.5 at work | Below **50 %**, they leave work to go and eat, up to 60 %. |
| <img class="pv-icon" src="/icons/needs/cold.webp" alt="" /> | **Warmth** | depending on the temperature | Below **30 %**, they drop their task to go and warm up. |
| <img class="pv-icon" src="/icons/needs/energy.webp" alt="" /> | **Energy** | when idle, faster at work | Below **10 %**, they are tired: they stop and go to rest until 60 %. |

A **bubble** above their head announces each need: roast chicken for hunger, snowflake for cold, fatigue, deckchair for rest, Zzz for sleep. Other bubbles flag a shortage: **no food**, **no heating**, **no house**. Their priorities are detailed on the [Villagers](/en/wiki/habitants/) page.

### Eating
- They eat at home, or from a reachable storage, one food after another until their gauge is back to 60 %. Each food gives its calories: **berries 50, mushrooms 40, potatoes 30**, 100 = full gauge.
- A villager **without a house**, or who cannot reach it, goes to eat at the nearest storage or workshop that has food (never in someone else's house), up to 60 % of their gauge.
- With nothing in the stores, they go and eat **food left on the ground** within 30 tiles.
- With full hands, they first eat the food they carry, then store the rest, or drop it on the ground if no storage has room. Below 50 % food, if they can find something to eat, they eat before following your orders.

### Warming up
Warmth follows the **temperature** the villager feels:

| Felt temperature | Warmth gauge |
|---|---|
| Above 30 °C | rises ×3 |
| 20 to 30 °C | rises ×2 |
| 10 to 20 °C | rises |
| 5 to 10 °C | stays still |
| −5 to 5 °C | goes down |
| −10 to −5 °C | goes down ×2 |
| Below −10 °C | goes down ×3 |

- In their house, they feel the house's temperature: the outdoor one, plus **5 °C** in a simple house or **8 °C** in a [stone house](/en/wiki/batiments/#housing), plus 10 °C while the fire burns.
- Near a lit **campfire** (8 tiles), they also gain 10 °C; a cold villager comes to warm up there, hands held out.
- **Wet** from the rain, they feel up to 4 °C colder and lose warmth faster. They dry at home, faster if the fire burns, or outdoors in dry weather.

### Resting and sleeping
| Situation | Energy |
|---|---|
| Idle, walking | −1 |
| At work | −2 |
| At work at 28 °C or more, or −6 °C or less | −3 |
| Resting | +1 (twice as fast on a bench) |
| Sleeping | rises to full at home, to 80 % outdoors |

- Tired (below 10 %), they stop working and **ignore your orders** until 60 %. They rest at home or on a [bench](/en/wiki/batiments/#decorations) within 30 tiles, otherwise on the ground.
- Resting never goes above **60 %**; only **sleep** fills the gauge.
- Every evening, adults **go to bed** between 10:30 and 11:30 pm and sleep for 7 hours; children sleep from 9 pm to 7 am. With no reachable house, they go and lie down **around the campfire**, a lit one first, otherwise on the ground where they are.

## Heating
1. **Lumberjacks** and **rangers** cut down trees: each grown tree gives **5 logs**.
2. The **woodcutter** at the Woodcutting Workshop splits each log into **2 firewood**.
3. Villagers bring wood home as soon as fewer than 5 are left there, and fill the campfires; **logisticians** also supply half-empty houses.
4. Below **9 °C** outside (set house by house), a house lights one firewood: it burns for **12 hours** and warms the house by **10 °C**. The chimney smokes and the windows glow at night.

:::caution[The firewood limit]
The village stops splitting once the **global firewood limit** is reached (20 by default). Raise it from the Woodcutting Workshop's card before winter if you have many houses.
:::

## Storing
With no storage or building site that has room, harvested items stay **on the ground**, up to **100** of the same item; beyond that, harvesting stops. It is the first thing to check when your villagers stand idle.

| Storage | What it holds |
|---|---|
| Small Storage Area | Stone, iron, crystals, logs, firewood: 9 stacks of 4 |
| Small Cellar | 100 food |
| Market Gardener's Hut | 12 berries and 20 stumps |
| Woodcutting Workshop | 10 logs and 40 firewood |
| Simple House, Stone House | 5 firewood and 5 food |
| Campfire | 5 firewood (for itself only) |

A parchment label above buildings shows the quantity of each item.

## Harvesting
Every resource on the map can be harvested without marking it: a **right-click** with villagers selected gives them the matching job, then they carry on alone across the whole map.

- **Trees**: once cut, they leave **5 logs** on the ground, lined up along the fall. Picking up logs on the ground is the lumberjacks' first task. A young tree takes **one year** to become cuttable.
- **Rocks**: 10, 5 or 1 stone depending on size, 1 per strike. The rock shrinks, then disappears.
- **[Quarries](/en/wiki/ressources/#quarries)**: a mine placed on one gives 1 stone, 1 iron or 1 crystal per trip, and never runs out.
- **Berry bushes**: 5 berries, 1 per picking. +4 in spring, +2 in winter.
- **Mushrooms**: 1 per cluster, in autumn only.
- **Fields**: 1 potato per tile, 6 days after ploughing, in any season.
- **Stumps**: a bush marked "Dig up the stump" is uprooted by a gatherer, who brings the stump back to the Market Gardener's Hut.

After a harvest, the villager carries what they harvested to the closest storage that accepts it, then goes back to work.

### Carrying capacity
Every item has a weight, and every villager a carrying capacity:

| Item | Weight |
|---|---|
| Log, stone, iron, crystal, stump | 2 kg |
| Potato, berry, mushroom, firewood | 1 kg |

| Villager | Capacity |
|---|---|
| Child | 1 kg |
| Adult | 2 kg |
| Logistician with their wheelbarrow | 8 kg |

A pile that is too heavy is taken in several trips. Before dropping off, a villager with room left picks up the **nearest pile of the same item** (or picks another bush if they are a market gardener), up to 12 tiles away. The weight shows when hovering items and resource counters.

## Building
A placed building becomes a building site: **clearing** (20 % of progress), **delivery** of materials (30 %), **construction** by a carpenter (50 %). Each building's cost and **building time** are on the [Buildings](/en/wiki/batiments/#all-buildings-at-a-glance) page, and the order to unlock them on the [Building tree](/en/wiki/arbre-des-batiments/). A destroyed building leaves half of its materials on the ground; fields, roads and bridges give nothing back. A **burnt** building only leaves ashes.

## Moving around
| Ground | Walking speed |
|---|---|
| Grass, earth | normal |
| Dirt road, wooden bridge | +20 % |
| Paved road, stone bridge | +35 % |
| Logistician pushing their wheelbarrow, on top | +50 % |

Villagers take a detour along roads as soon as it saves a little time, walk down the middle, go around buildings and do not cross fields. They enter buildings through the door.

## Couples and births
Villagers become couples, share a house and have children: details are on the [Villagers](/en/wiki/habitants/#couples-and-families) page.

## Opinions
Each villager has **100 opinion points**, shared between the four [schools of thought](/en/wiki/factions/). The strongest school gives them their colour; in a tie, they keep the old one.

| What changes an opinion | Effect |
|---|---|
| Entering the circle of a [sculpture](/en/wiki/batiments/#sculptures) | +1 point for the sculpture's school |
| Listening to a [sermon from the mayor](/en/wiki/factions/#the-mayor) | +3 points for the mayor's school |

These points are taken from another school, at random. A "+3 %" bubble with the school's emblem shows them for 3 seconds. Opinion decides whether an adult [accepts to be sacrificed](/en/wiki/evenements/#who-accepts).

## Difficulty
Picked on the **New game** screen, it sets three sensitivities and two threats. For sensitivities, 100 % is the game's original speed.

| Level | Cold | Hunger | Fatigue | Dragon's appetite | Bandits |
|---|---|---|---|---|---|
| Easy | 20 % | 20 % | 20 % | 6 % | 20 % |
| Normal (default) | 50 % | 50 % | 50 % | 12 % | 50 % |
| Hard | 100 % | 100 % | 100 % | 20 % | 100 % |
| Custom | your choice | your choice | your choice | your choice | your choice |

Cold sensitivity slows warmth loss, hunger sensitivity food loss, fatigue sensitivity energy spent. Resting does not change. The **dragon's appetite** is the share of the population Zebor asks for at each meal, rounded up; **bandits** is the size of their band compared with your population, rounded down.

## The blood price
The valley is guarded by the dragon **[Zebor](/en/wiki/dragon/)**, and your villagers belong to four **[schools of thought](/en/wiki/factions/)**. He protects you from bandits, but demands a sacrifice square, then a meal **every year**: willing adults, chosen by you. With no square or no meal, he burns the village. All the rules are on the [Events](/en/wiki/evenements/) page.
