// Caractéristiques des habitants (ADR 0490, 0496, 0497 et 0498 du jeu) : noms, travaux qui en dépendent, vitesse,
// progression et durée de chaque travail. À tenir à jour avec TownAbilities, TownWorkSpeed et les prefabs Prefabs/Tasks du jeu.
// Affichage : AbilityTag, AbilityLevels et WorkTimes dans src/components/ (pages Caractéristiques et Métiers).
import type { Lang } from '../i18n';

type Text = Record<Lang, string>;

export type AbilityId = 'discipline' | 'intelligence' | 'agility' | 'strength' | 'dexterity';

/** Image of the ability: public/icons/abilities/<id>.webp. */
export const ABILITIES: Record<AbilityId, Text> = {
	discipline: { fr: 'Discipline', en: 'Discipline' },
	intelligence: { fr: 'Intelligence', en: 'Intelligence' },
	agility: { fr: 'Agilité', en: 'Agility' },
	strength: { fr: 'Force', en: 'Strength' },
	dexterity: { fr: 'Habileté', en: 'Dexterity' },
};

export const MIN = 1;
export const MAX = 20;
/** Value that changes nothing, and the one an ability never goes below without practice. */
export const NORMAL = 10;
const FASTEST = 1.7;
const SLOWEST = 0.3;
/** Seconds of practice from 19 to 20. */
const PRACTICE_TIME = 600;
/** Days without practice from 11 to 10. */
const FORGET_DAYS = 30;

/** TownWorkSpeed.Of: 0.3 at 1, 1 at 10, 1.7 at 20, in a straight line in between. */
export const speedOf = (value: number) =>
	value >= NORMAL
		? 1 + ((FASTEST - 1) * (value - NORMAL)) / (MAX - NORMAL)
		: SLOWEST + ((1 - SLOWEST) * (value - MIN)) / (NORMAL - MIN);

/** Seconds of practice to the next point, null at the top. */
export const practiceSeconds = (value: number) => (value >= MAX ? null : PRACTICE_TIME / (MAX - value));
/** Days without practice before a point is lost, null when it never is. */
export const forgetDays = (value: number) => (value <= NORMAL ? null : FORGET_DAYS / (value - NORMAL));

export interface Work {
	name: Text;
	ability: AbilityId;
	/** Seconds at 10, game speed ×1, once on site. */
	seconds: number;
	/** Part that does not depend on the ability (a tree falling, the iron running into its mould). */
	fixed?: number;
}

export const WORKS: Work[] = [
	{ name: { fr: 'Abattre et débiter un arbre', en: 'Fell a tree and cut it up' }, ability: 'strength', seconds: 10, fixed: 1 },
	{ name: { fr: 'Casser un rocher, par pierre', en: 'Break a rock, per stone' }, ability: 'strength', seconds: 9 },
	{ name: { fr: 'Creuser à la mine, par trajet', en: 'Dig in the mine, per trip' }, ability: 'strength', seconds: 20 },
	{ name: { fr: 'Couler un lingot de fer', en: 'Cast an iron ingot' }, ability: 'strength', seconds: 9.5, fixed: 22 },
	{ name: { fr: 'Pêcher un poisson, une fois sur le ponton', en: 'Catch a fish, once on the pier' }, ability: 'agility', seconds: 28.5 },
	{ name: { fr: 'Cueillir une baie', en: 'Pick a berry' }, ability: 'agility', seconds: 10 },
	{ name: { fr: 'Ramasser un objet au sol', en: 'Pick up an item from the ground' }, ability: 'agility', seconds: 1 },
	{ name: { fr: 'Cueillir un champignon', en: 'Pick a mushroom' }, ability: 'intelligence', seconds: 8 },
	{ name: { fr: 'Sermon du maire', en: "Mayor's sermon" }, ability: 'intelligence', seconds: 3 },
	{ name: { fr: 'Labourer une case de champ', en: 'Plough a field tile' }, ability: 'discipline', seconds: 2 },
	{ name: { fr: 'Récolter une case de champ', en: 'Harvest a field tile' }, ability: 'discipline', seconds: 1 },
	{ name: { fr: 'Préparer une case de chantier', en: 'Clear a building site tile' }, ability: 'discipline', seconds: 1.75 },
	{ name: { fr: 'Monter un bâtiment de 15 ressources', en: 'Raise a building made of 15 materials' }, ability: 'dexterity', seconds: 25 },
	{ name: { fr: 'Tracer une case de route de terre', en: 'Lay a tile of dirt road' }, ability: 'dexterity', seconds: 5 },
	{ name: { fr: 'Paver une case de route', en: 'Pave a road tile' }, ability: 'dexterity', seconds: 10 },
	{ name: { fr: 'Poser une case de pont', en: 'Lay a bridge tile' }, ability: 'dexterity', seconds: 2 },
	{ name: { fr: 'Planter un arbre', en: 'Plant a tree' }, ability: 'dexterity', seconds: 5 },
	{ name: { fr: 'Planter un buisson', en: 'Plant a bush' }, ability: 'dexterity', seconds: 2.5 },
	{ name: { fr: 'Extraire une souche', en: 'Dig up a stump' }, ability: 'dexterity', seconds: 5.25 },
];

/** Seconds a work takes for a villager with this value of its ability. */
export const workSeconds = (work: Work, value: number) => work.seconds / speedOf(value) + (work.fixed ?? 0);

/** 1.25 → "1,3" in French, "1.3" in English; whole numbers without decimals. */
export function number(value: number, lang: Lang, digits = 1): string {
	return new Intl.NumberFormat(lang, { maximumFractionDigits: digits }).format(value);
}

/** 32 → "32 s"; 150 → "2 min 30 s". */
export function duration(seconds: number, lang: Lang): string {
	if (seconds < 10) return `${number(seconds, lang)} s`;
	const whole = Math.round(seconds);
	const rest = whole % 60;
	return [whole >= 60 && `${Math.floor(whole / 60)} min`, (rest || whole < 60) && `${rest} s`].filter(Boolean).join(' ');
}
