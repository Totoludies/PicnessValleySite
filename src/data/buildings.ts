// Tous les bâtiments du jeu : coût, taille, temps de construction, résistance au feu, points de vie, touche et ce qui les débloque.
// Une seule source pour la page Bâtiments (BuildingTable, BuildingFacts) et la page Arbre des bâtiments (BuildingTree).
// Dans le jeu : coûts et tailles des BuildingInfo, temps de l'étape de construction affiché par TownBuildingTooltip, sans la préparation des cases
// (TownDismantling.GetBuildTime : 10 s, plus 1 s par ressource du coût, ADR 0551 ; routes, ponts et champs à part), déblocages de TownBuildingUnlocks (un bâtiment sans règle y est
// caché au joueur, ADR 0552 : il n'a pas sa place ici ; l'escalier d'un mur non plus, il se pose depuis la fiche du mur), résistance au feu de la table
// TownBuildingHealth.FIRE_RESISTANCES, ou de TownVillage pour les bâtiments du village (champ `fire`), points de vie de TownBuildingHealth.GetMaxHealth (champ `hp` : 50 par bûche et 100 par pierre du coût, ADR 0553 ; les champs, les routes et les ponts n'en ont pas).
import type { Lang } from '../i18n';

type Text = Record<Lang, string>;

export interface Building {
	id: string;
	name: Text;
	/** Image of the construction button: public/icons/buildings/<icon>.webp. */
	icon: string;
	category: CategoryId;
	/** Shortcut of the building in the game, when it has one. */
	hotkey?: string;
	stone?: number;
	log?: number;
	/** Cost and work are for one cell (roads, bridges, fields). */
	perCell?: boolean;
	size: Text;
	/** Building stage alone, without preparing the ground: work of one villager at speed ×1, in seconds, as shown by the tooltip of the game. 0: no such stage (fields). */
	work: number;
	/** Fire resistance: hits of fire before it catches fire, 0 when it never burns (TownBuildingHealth.FIRE_RESISTANCES in the game). */
	fire: number;
	/** Health points: 50 for each log and 100 for each stone of the cost (TownBuildingHealth.GetMaxHealth in the game), nothing for fields, roads and bridges. */
	hp?: number;
	/** Building to finish first (id), or nothing when it is there from the start. */
	needs?: string;
	/** Only one of it in the village. */
	unique?: boolean;
	/** Section of the Buildings page it is described in. */
	anchor: Text;
}

export type CategoryId = 'roads' | 'housing' | 'storage' | 'general' | 'food' | 'resources' | 'craft';

export const CATEGORIES: { id: CategoryId; name: Text }[] = [
	{ id: 'roads', name: { fr: 'Voiries', en: 'Roads' } },
	{ id: 'housing', name: { fr: 'Habitation', en: 'Housing' } },
	{ id: 'storage', name: { fr: 'Stockages', en: 'Storage' } },
	{ id: 'general', name: { fr: 'Bâtiments généraux', en: 'General Buildings' } },
	{ id: 'food', name: { fr: 'Nourriture', en: 'Food' } },
	{ id: 'resources', name: { fr: 'Ressources', en: 'Resources' } },
	{ id: 'craft', name: { fr: 'Artisanat', en: 'Crafting' } },
];

/** One building of the tree, or a group of them shown together (decorations, sculptures, defenses). */
export interface TreeNode {
	building?: Building;
	group?: { name: Text; icon: string; ids: string[] };
	children: TreeNode[];
}

const one: Text = { fr: '1 case', en: '1 tile' };
const cells = (size: string): Text => ({ fr: size, en: size });
const water: Text = { fr: "jusqu'à 10 cases d'eau", en: 'up to 10 water tiles' };

export const BUILDINGS: Building[] = [
	{ id: 'dirt-road', name: { fr: 'Route de terre', en: 'Dirt road' }, icon: 'DirtRoad', category: 'roads', hotkey: 'T', perCell: true, size: one, work: 5, fire: 0, anchor: { fr: 'voiries', en: 'roads' } },
	{ id: 'paved-road', name: { fr: 'Route pavée', en: 'Paved road' }, icon: 'PavedRoad', category: 'roads', hotkey: 'P', stone: 1, perCell: true, size: one, work: 10, fire: 0, needs: 'dirt-road', anchor: { fr: 'voiries', en: 'roads' } },
	{ id: 'bridge', name: { fr: 'Pont', en: 'Bridge' }, icon: 'Bridge', category: 'roads', hotkey: 'O', log: 2, perCell: true, size: water, work: 2, fire: 0, needs: 'dirt-road', anchor: { fr: 'voiries', en: 'roads' } },
	{ id: 'stone-bridge', name: { fr: 'Pont de pierre', en: 'Stone bridge' }, icon: 'StoneBridge', category: 'roads', hotkey: 'I', stone: 2, perCell: true, size: water, work: 2, fire: 0, needs: 'paved-road', anchor: { fr: 'voiries', en: 'roads' } },
	{ id: 'bench', name: { fr: 'Banc', en: 'Bench' }, icon: 'Bench', category: 'roads', hotkey: 'N', log: 2, size: cells('2 × 1'), work: 12, fire: 1, hp: 100, needs: 'dirt-road', anchor: { fr: 'décorations', en: 'decorations' } },
	{ id: 'flower-box', name: { fr: 'Bac à fleurs', en: 'Flower Box' }, icon: 'FlowerBox', category: 'roads', hotkey: 'F', log: 3, size: cells('1 × 1'), work: 13, fire: 1, hp: 150, needs: 'bench', anchor: { fr: 'décorations', en: 'decorations' } },
	{ id: 'hedge', name: { fr: 'Haie taillée', en: 'Trimmed Hedge' }, icon: 'Hedge', category: 'roads', log: 1, size: cells('1 × 1'), work: 11, fire: 1, hp: 50, needs: 'bench', anchor: { fr: 'décorations', en: 'decorations' } },
	{ id: 'lamp-post', name: { fr: 'Lampadaire', en: 'Lamp Post' }, icon: 'LampPost', category: 'roads', hotkey: 'Y', stone: 1, log: 3, size: cells('1 × 1'), work: 14, fire: 1, hp: 250, needs: 'bench', anchor: { fr: 'décorations', en: 'decorations' } },
	{ id: 'square', name: { fr: 'Place de ville', en: 'Town Square' }, icon: 'Square', category: 'roads', stone: 8, log: 8, size: cells('6 × 6'), work: 26, fire: 3, hp: 1200, needs: 'bench', anchor: { fr: 'décorations', en: 'decorations' } },
	{ id: 'flag', name: { fr: 'Drapeau', en: 'Flag' }, icon: 'Flag', category: 'roads', log: 2, size: cells('1 × 1'), work: 12, fire: 1, hp: 100, needs: 'stone-house', anchor: { fr: 'décorations', en: 'decorations' } },
	{ id: 'flower-bed', name: { fr: 'Parterre de fleurs', en: 'Flower Bed' }, icon: 'FlowerBed', category: 'roads', stone: 1, size: cells('1 × 1'), work: 11, fire: 1, hp: 100, needs: 'stone-house', anchor: { fr: 'décorations', en: 'decorations' } },
	{ id: 'fountain', name: { fr: 'Fontaine', en: 'Fountain' }, icon: 'Fountain', category: 'roads', stone: 8, log: 8, size: cells('6 × 6'), work: 26, fire: 0, hp: 1200, needs: 'stone-house', anchor: { fr: 'décorations', en: 'decorations' } },
	{ id: 'fence', name: { fr: 'Barrière', en: 'Fence' }, icon: 'Fence', category: 'roads', log: 1, size: cells('1 × 1'), work: 11, fire: 1, hp: 50, needs: 'stone-house', anchor: { fr: 'décorations', en: 'decorations' } },

	{ id: 'simple-house', name: { fr: 'Maison simple', en: 'Simple House' }, icon: 'SimpleHouse', category: 'housing', hotkey: 'H', log: 15, size: cells('5 × 5'), work: 25, fire: 2, hp: 750, anchor: { fr: 'habitation', en: 'housing' } },
	{ id: 'stone-house', name: { fr: 'Maison de pierre', en: 'Stone House' }, icon: 'StoneHouse', category: 'housing', stone: 10, log: 5, size: cells('5 × 5'), work: 25, fire: 3, hp: 1250, needs: 'city-hall', anchor: { fr: 'habitation', en: 'housing' } },
	{ id: 'campfire', name: { fr: 'Feu de camp', en: 'Campfire' }, icon: 'Campfire', category: 'housing', hotkey: 'V', stone: 5, size: cells('2 × 2'), work: 15, fire: 0, hp: 500, needs: 'simple-house', anchor: { fr: 'habitation', en: 'housing' } },

	{ id: 'small-storage', name: { fr: 'Petite aire de stockage', en: 'Small Storage Area' }, icon: 'SmallStorageArea', category: 'storage', hotkey: 'K', log: 5, size: cells('3 × 3'), work: 15, fire: 1, hp: 250, anchor: { fr: 'stockages', en: 'storage' } },
	{ id: 'small-cellar', name: { fr: 'Petit cellier', en: 'Small Cellar' }, icon: 'BarnBuilding', category: 'storage', hotkey: 'C', log: 10, stone: 5, size: cells('3 × 6'), work: 25, fire: 3, hp: 1000, needs: 'small-storage', anchor: { fr: 'stockages', en: 'storage' } },

	{ id: 'city-hall', name: { fr: 'Hôtel de ville', en: 'Town Hall' }, icon: 'CityHall', category: 'general', stone: 15, log: 15, size: cells('8 × 5'), work: 40, fire: 3, hp: 2250, needs: 'simple-house', unique: true, anchor: { fr: 'bâtiments-généraux', en: 'general-buildings' } },
	{ id: 'sacrifice-square', name: { fr: 'Place du sacrifice', en: 'Sacrifice Square' }, icon: 'SacrificeSquare', category: 'general', stone: 10, size: cells('12 × 12'), work: 20, fire: 0, hp: 1000, needs: 'simple-house', unique: true, anchor: { fr: 'bâtiments-généraux', en: 'general-buildings' } },
	{ id: 'logistics-center', name: { fr: 'Petit centre logistique', en: 'Small Logistics Center' }, icon: 'LogisticsCenter', category: 'general', hotkey: 'L', log: 5, stone: 5, size: cells('5 × 5'), work: 20, fire: 3, hp: 750, needs: 'small-storage', anchor: { fr: 'bâtiments-généraux', en: 'general-buildings' } },
	{ id: 'zebor-statue', name: { fr: 'Statue de Zebor', en: 'Zebor Statue' }, icon: 'ZeborStatue', category: 'general', hotkey: 'U', stone: 5, size: cells('2 × 2'), work: 15, fire: 0, hp: 500, needs: 'city-hall', anchor: { fr: 'sculptures', en: 'sculptures' } },
	{ id: 'liberty-statue', name: { fr: 'Statue de la Liberté', en: 'Liberty Statue' }, icon: 'LibertyStatue', category: 'general', stone: 5, size: cells('2 × 2'), work: 15, fire: 0, hp: 500, needs: 'city-hall', anchor: { fr: 'sculptures', en: 'sculptures' } },
	{ id: 'scholar-statue', name: { fr: 'Statue de Solomonoff', en: 'Solomonoff Statue' }, icon: 'ScholarStatue', category: 'general', stone: 5, size: cells('2 × 2'), work: 15, fire: 0, hp: 500, needs: 'city-hall', anchor: { fr: 'sculptures', en: 'sculptures' } },
	{ id: 'thumb-statue', name: { fr: 'Statue de Mr Truth', en: 'Mr Truth Statue' }, icon: 'ThumbStatue', category: 'general', stone: 5, size: cells('2 × 2'), work: 15, fire: 0, hp: 500, needs: 'city-hall', anchor: { fr: 'sculptures', en: 'sculptures' } },
	{ id: 'palisade', name: { fr: 'Palissade', en: 'Palisade' }, icon: 'Palisade', category: 'general', log: 5, size: cells('1 × 2'), work: 15, fire: 1, hp: 250, needs: 'city-hall', anchor: { fr: 'défense', en: 'defense' } },
	{ id: 'wooden-gate', name: { fr: 'Porte de bois', en: 'Wooden Gate' }, icon: 'WoodenGate', category: 'general', log: 15, size: cells('2 × 2'), work: 25, fire: 2, hp: 750, needs: 'palisade', anchor: { fr: 'défense', en: 'defense' } },
	{ id: 'rampart-wall', name: { fr: "Mur d'enceinte", en: 'Rampart Wall' }, icon: 'RampartWall', category: 'general', stone: 5, size: cells('1 × 2'), work: 15, fire: 4, hp: 500, needs: 'palisade', anchor: { fr: 'défense', en: 'defense' } },
	{ id: 'stone-gate', name: { fr: 'Porte de pierre', en: 'Stone Gate' }, icon: 'StoneGate', category: 'general', stone: 10, log: 5, size: cells('2 × 2'), work: 25, fire: 4, hp: 1250, needs: 'rampart-wall', anchor: { fr: 'défense', en: 'defense' } },
	{ id: 'guard-tower', name: { fr: 'Tour de garde', en: 'Guard Tower' }, icon: 'GuardTower', category: 'general', stone: 10, log: 10, size: cells('4 × 4'), work: 30, fire: 3, hp: 1500, needs: 'rampart-wall', anchor: { fr: 'défense', en: 'defense' } },

	{ id: 'potato-field', name: { fr: 'Champ de pommes de terre', en: 'Potato Field' }, icon: 'PotatoField', category: 'food', hotkey: 'J', perCell: true, size: { fr: 'de 2 × 2 à 10 × 10', en: 'from 2 × 2 to 10 × 10' }, work: 0, fire: 0, needs: 'small-storage', anchor: { fr: 'nourriture', en: 'food' } },
	{ id: 'berry-hut', name: { fr: 'Cabane du maraîcher', en: "Market Gardener's Hut" }, icon: 'BerryHut', category: 'food', hotkey: 'B', log: 10, stone: 5, size: cells('4 × 4'), work: 25, fire: 2, hp: 1000, needs: 'small-storage', anchor: { fr: 'nourriture', en: 'food' } },
	{ id: 'fisherman-hut', name: { fr: 'Cabane du pêcheur', en: "Fisherman's Hut" }, icon: 'FishermanHut', category: 'food', log: 15, size: cells('4 × 4'), work: 25, fire: 1, hp: 750, needs: 'berry-hut', anchor: { fr: 'nourriture', en: 'food' } },

	{ id: 'ranger-cabin', name: { fr: 'Cabane du garde forestier', en: "Ranger's Cabin" }, icon: 'RangerCabin', category: 'resources', hotkey: 'G', log: 20, size: cells('4 × 4'), work: 30, fire: 2, hp: 1000, needs: 'small-storage', anchor: { fr: 'ressources', en: 'resources' } },
	{ id: 'stone-mine', name: { fr: 'Mine', en: 'Mine' }, icon: 'StoneMine', category: 'resources', log: 15, size: { fr: "l'entrée d'une carrière", en: 'the entrance of a quarry' }, work: 25, fire: 2, hp: 750, needs: 'city-hall', anchor: { fr: 'ressources', en: 'resources' } },
	{ id: 'blast-furnace', name: { fr: 'Haut fourneau', en: 'Blast Furnace' }, icon: 'BlastFurnace', category: 'resources', stone: 15, log: 5, size: cells('5 × 7'), work: 30, fire: 2, hp: 1750, needs: 'stone-mine', anchor: { fr: 'ressources', en: 'resources' } },
	{ id: 'well', name: { fr: 'Puits', en: 'Well' }, icon: 'Well', category: 'resources', stone: 8, log: 4, size: cells('4 × 4'), work: 22, fire: 0, hp: 1000, needs: 'stone-house', anchor: { fr: 'ressources', en: 'resources' } },

	{ id: 'woodcutting-workshop', name: { fr: 'Atelier de coupe de bois', en: 'Woodcutting Workshop' }, icon: 'WoodcuttingWorkshop', category: 'craft', hotkey: 'X', log: 10, size: cells('4 × 4'), work: 20, fire: 2, hp: 500, needs: 'small-storage', anchor: { fr: 'artisanat', en: 'crafting' } },
];

export const building = (id: string): Building => {
	const found = BUILDINGS.find((b) => b.id === id);
	if (!found) throw new Error(`unknown building "${id}" (src/data/buildings.ts)`);
	return found;
};

/** Buildings unlocked by finishing this one. */
export const unlockedBy = (id: string) => BUILDINGS.filter((b) => b.needs === id);

/** 70 → "1 min 10 s"; per cell: "5 s par case"; empty without a building stage. */
export function workText(b: Building, lang: Lang): string {
	if (!b.work) return '';
	const minutes = Math.floor(b.work / 60);
	const seconds = b.work % 60;
	const time = [minutes && `${minutes} min`, seconds && `${seconds} s`].filter(Boolean).join(' ');
	return b.perCell ? `${time} ${lang === 'fr' ? 'par case' : 'per tile'}` : time;
}

export const buildingLink = (b: Building, lang: Lang) => `${lang === 'fr' ? '' : '/en'}/wiki/batiments/#${b.anchor[lang]}`;
export const treeLink = (lang: Lang) => `${lang === 'fr' ? '' : '/en'}/wiki/arbre-des-batiments/`;
