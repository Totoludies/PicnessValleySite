// Résistance au feu (ADR 0502 et 0512 du jeu) : nombre de coups de feu avant de s'enflammer, 0 = ne s'enflamme jamais.
// Celle de chaque bâtiment est dans src/data/buildings.ts (champ `fire`) ; ici, les habitants, les animaux et les éléments de la vallée.
// Dans le jeu : constantes ..._RESISTANCE, RESISTANCE_RESET et ..._BURN de TownFires. Affichage : FireResistance et FireTable.
import type { Lang } from '../i18n';

type Text = Record<Lang, string>;

/** Seconds after the last hit before the count starts again from 0. */
export const RESISTANCE_RESET = 30;

export interface FireElement {
	name: Text;
	icon?: string;
	/** Hits of fire before it catches fire, 0 when it never burns. */
	fire: number;
	/** What happens once it burns. */
	burn?: Text;
}

const s = (seconds: number): Text => ({ fr: `brûle ${seconds} s, puis disparaît`, en: `burns for ${seconds} s, then disappears` });

export const FIRE_ELEMENTS = {
	villager: { name: { fr: 'Habitant', en: 'Villager' }, icon: '/icons/bubbles/burning.webp', fire: 1, burn: { fr: "perd 5 PV par seconde jusqu'à l'eau", en: 'loses 5 HP per second until they reach water' } },
	bandit: { name: { fr: 'Bandit', en: 'Bandit' }, icon: '/icons/bubbles/banditflag.webp', fire: 1, burn: { fr: "perd 5 PV par seconde, jusqu'à la mort", en: 'loses 5 HP per second, until death' } },
	deer: { name: { fr: 'Cerf', en: 'Stag' }, icon: '/icons/animals/deer.webp', fire: 1, burn: { fr: 'perd 5 PV par seconde pendant 6 s', en: 'loses 5 HP per second for 6 s' } },
	tree: { name: { fr: 'Arbre adulte', en: 'Grown tree' }, fire: 1, burn: s(10) },
	'young-tree': { name: { fr: 'Jeune arbre', en: 'Young tree' }, fire: 1, burn: s(6) },
	bush: { name: { fr: 'Buisson à baies', en: 'Berry bush' }, fire: 1, burn: s(5) },
	rock: { name: { fr: 'Rocher', en: 'Rock' }, fire: 0 },
	quarry: { name: { fr: 'Carrière', en: 'Quarry' }, fire: 0 },
	mushrooms: { name: { fr: 'Champignons', en: 'Mushrooms' }, fire: 0 },
	grass: { name: { fr: 'Herbe haute', en: 'Tall grass' }, fire: 0 },
	items: { name: { fr: 'Objets au sol', en: 'Items on the ground' }, fire: 0 },
} satisfies Record<string, FireElement>;

export type FireElementId = keyof typeof FIRE_ELEMENTS;

/** 0 → "ne brûle pas", 1 → "s'enflamme au premier coup de feu", 3 → "s'enflamme au 3e coup de feu". */
export function catchText(fire: number, lang: Lang): string {
	if (fire === 0) return lang === 'fr' ? 'ne brûle pas' : 'does not burn';
	if (lang === 'fr') return `s'enflamme au ${fire === 1 ? 'premier' : `${fire}e`} coup de feu`;
	const suffix = fire % 100 > 10 && fire % 100 < 14 ? 'th' : (['th', 'st', 'nd', 'rd'][fire % 10] ?? 'th');
	return `catches fire on the ${fire === 1 ? 'first' : `${fire}${suffix}`} hit`;
}
