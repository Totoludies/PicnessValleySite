// Copie les images du jeu (dépôt Picness-Valley, à côté de ce dépôt) vers le site,
// converties en WebP et redimensionnées. Relançable sans risque :
//   node scripts/import-art.mjs [chemin du dépôt du jeu]
import sharp from 'sharp';
import { mkdir, copyFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';

const game = resolve(process.argv[2] ?? '../Picness-Valley');
const site = resolve('.');
const res = 'Assets/PicnessValley/Resources/Icons';
const items = 'Assets/PicnessValley/Art/Sprites/Icons/Items';

/** DragonMeal → dragon-meal. */
const kebab = (name) => name.replace(/(?<=[a-z])(?=[A-Z])/g, '-').toLowerCase();

// [source dans le jeu, destination dans le site, largeur max (0 = taille d'origine)]
const images = [
	['Assets/PicnessValley/UI/PV main fond.png', 'src/assets/key-art.webp', 2000],
	[`${res}/TownParchment.png`, 'public/ui/parchment.webp', 1024],
	[`${res}/TownResourceBarBackground.png`, 'public/ui/plank.webp', 2000],
	[`${res}/TownToolBarBackground.png`, 'public/ui/toolbar.webp', 0],
	[`${res}/TownSeasonFrameSpring.png`, 'public/ui/frame-spring.webp', 2000],
	[`${res}/TownSeasonFrameSummer.png`, 'public/ui/frame-summer.webp', 2000],
	[`${res}/TownSeasonFrameAutumn.png`, 'public/ui/frame-autumn.webp', 2000],
	[`${res}/TownSeasonFrameWinter.png`, 'public/ui/frame-winter.webp', 2000],
	[`${res}/TownSeasonStrip.png`, 'public/ui/season-strip.webp', 0],
	[`${res}/TownMenuButton.png`, 'public/ui/gear.webp', 128],
	[`${res}/TownToolSelectedFrame.png`, 'public/ui/selected-frame.webp', 256],
	[`${res}/TownNeedFood.png`, 'public/icons/needs/food.webp', 192],
	[`${res}/TownNeedCold.png`, 'public/icons/needs/cold.webp', 192],
	[`${res}/TownNeedEnergy.png`, 'public/icons/needs/energy.webp', 192],
	[`${res}/TownNeedHealth.png`, 'public/icons/needs/health.webp', 192],
	[`${res}/TownFoodCounter.png`, 'public/icons/items/food.webp', 192],
	// Bulles du jeu, pour la partie jour, nuit et météo de l'accueil.
	...[
		'Cold', 'Warm', 'Wet', 'Fireplace', 'Sleeping', 'Time', 'Hungry', 'Tired', 'Rest', 'Sleep', 'Love', 'Pregnant',
		'Newborn', 'NoFood', 'NoHeating', 'NoHouse', 'Death', 'Burning', 'Prayer', 'Applause', 'BanditFlag', 'Mayor', 'OrderFir',
	].map((b) => [`${res}/Town${b}.png`, `public/icons/bubbles/${b.toLowerCase()}.webp`, 192]),
	[`${res}/TownHouseInterior.png`, 'public/ui/house-interior.webp', 720],
	// Évènements, alertes et commandes (pages Évènements, Commandes, Bâtiments).
	...[
		'Bandit', 'BanditFlag', 'DragonMeal', 'SacrificeEvent', 'SacrificeYes', 'SacrificeNo', 'NotificationAdult',
		'NotificationLowFood', 'NotificationLowFirewood', 'OrderMayor', 'BuildingTree', 'HudHomes', 'QuickSave',
		'Demolishing', 'Upgrading', 'Suspended', 'Bed', 'Pantry', 'FocusButton', 'FirstPersonButton', 'DevWeather',
		'GameButterfly', 'GameSnowman', 'NotificationSpring',
		'BanditWoman', 'BanditSword', 'BanditSwordWoman', 'BanditArcher', 'BanditArcherWoman', 'BanditSling', 'BanditSlingWoman', 'RandomDice', 'Broken', 'NotificationJobless', 'NotificationThaw', 'OrderBuild', 'LockClosed', 'LockOpen', 'CancelDemolitionFramed',
	].map((e) => [`${res}/Town${e}.png`, `public/icons/events/${kebab(e)}.webp`, 192]),
	[`${res}/TownDeer.png`, 'public/icons/animals/deer.webp', 192],
	[`${res}/Inventory/TownSatchel.png`, 'public/icons/events/satchel.webp', 192],
	...['Quarry', 'IronQuarry', 'CrystalQuarry'].map((q) => [`${res}/TownMapTool${q}.png`, `public/icons/quarries/${kebab(q)}.webp`, 192]),
	// Dessins de la fenêtre « Arbre des bâtiments » du jeu, pour la page du même nom.
	[`${res}/Tree/TownTreeBackdrop.png`, 'public/ui/tree/backdrop.webp', 0],
	[`${res}/Tree/TownTreeGroundSpring.png`, 'public/ui/tree/ground.webp', 0],
	[`${res}/Tree/TownTreeRing.png`, 'public/ui/tree/ring.webp', 0],
	[`${res}/Tree/TownTreeRingGold.png`, 'public/ui/tree/ring-gold.webp', 0],
	[`${res}/Tree/TownTreeLock.png`, 'public/ui/tree/lock.webp', 0],
	// Images du tutoriel du jeu : clavier et souris, pour la page Commandes.
	...['Keys', 'Mouse', 'LeftClick', 'RightClick'].map((t) => [`${res}/TownTutorial${t}.png`, `public/ui/tutorial-${t.toLowerCase()}.webp`, 256]),
	...['Builder', 'Carrier', 'Child', 'Farmer', 'Forester', 'Gatherer', 'MarketGardener', 'Miner', 'MineWorker', 'Peddler', 'Ranger', 'Woodcutter', 'Guard', 'Fisherman', 'Smelter'].map((j) => [
		`${res}/Jobs/Town${j}.png`, `public/icons/jobs/${j.toLowerCase()}.webp`, 192,
	]),
	...['Discipline', 'Intelligence', 'Agility', 'Strength', 'Dexterity'].map((a) => [`${res}/Abilities/TownAbility${a}.png`, `public/icons/abilities/${a.toLowerCase()}.webp`, 192]),
	...['Berry', 'Crystals', 'Fish', 'Iron', 'IronOre', 'Log', 'Mushroom', 'Potato', 'Stone', 'Stump', 'Wood'].map((i) => [
		`${items}/Town${i}.png`, `public/icons/items/${kebab(i)}.webp`, 192,
	]),
	...[
		'SimpleHouse', 'BarnBuilding', 'SmallStorageArea', 'PotatoField', 'BerryHut',
		'LogisticsCenter', 'WoodcuttingWorkshop', 'RangerCabin', 'DirtRoad', 'PavedRoad',
		'Bridge', 'StoneBridge', 'Bench', 'Campfire', 'FlowerBox', 'ZeborStatue', 'LampPost', 'SacrificeSquare',
		'StoneHouse', 'CityHall', 'StoneMine', 'Square', 'Fountain', 'Flag', 'FlowerBed', 'Hedge', 'Fence',
		'LibertyStatue', 'ScholarStatue', 'ThumbStatue', 'Decoration', 'Decoration2', 'Sculpture',
		'Palisade', 'WoodenGate', 'RampartWall', 'StoneGate', 'GuardTower', 'Well', 'FishermanHut', 'BlastFurnace', 'Defense',
	].map((t) => [`${res}/Tools/Town${t}Tool.png`, `public/icons/buildings/${t}.webp`, 192]),
];

// Recadrages : la planche du compteur de ressources perd son bord droit et son ombre du bas,
// pour se répéter comme une texture de bois.
const crops = {
	'public/ui/plank.webp': { left: 0, top: 0, width: 1900, height: 290 },
};

for (const [from, to, width] of images) {
	const out = join(site, to);
	await mkdir(dirname(out), { recursive: true });
	let img = sharp(join(game, from));
	if (crops[to]) img = img.extract(crops[to]);
	if (width) img = img.resize({ width, withoutEnlargement: true });
	await img.webp({ quality: 86 }).toFile(out);
	console.log('✓', to);
}

// Portraits de Zebor (bouche fermée, entrouverte, ouverte) pour la page Dialogues de Zebor : recadrés sur la tête,
// fond blanc rendu transparent (seulement le blanc relié au bord : celui des yeux et des dents reste).
for (const pose of ['Closed', 'Half', 'Open']) {
	const { data, info } = await sharp(join(game, `ArtSource/previews/TownToonDragon_Talk${pose}.png`))
		.extract({ left: 205, top: 0, width: 660, height: 660 })
		.ensureAlpha()
		.raw()
		.toBuffer({ resolveWithObject: true });
	const { width, height } = info;
	const isWhite = (i) => data[i * 4] > 235 && data[i * 4 + 1] > 235 && data[i * 4 + 2] > 235;
	const seen = new Uint8Array(width * height);
	const queue = [];
	const visit = (i) => {
		if (seen[i] || !isWhite(i)) return;
		seen[i] = 1;
		queue.push(i);
	};
	for (let x = 0; x < width; x++) { visit(x); visit((height - 1) * width + x); }
	for (let y = 0; y < height; y++) { visit(y * width); visit(y * width + width - 1); }
	while (queue.length) {
		const i = queue.pop();
		const x = i % width;
		data[i * 4 + 3] = 0;
		if (x > 0) visit(i - 1);
		if (x < width - 1) visit(i + 1);
		if (i >= width) visit(i - width);
		if (i < width * (height - 1)) visit(i + width);
	}
	const out = join(site, `public/ui/zebor/${pose.toLowerCase()}.webp`);
	await mkdir(dirname(out), { recursive: true });
	await sharp(data, { raw: info }).resize({ width: 360 }).webp({ quality: 88 }).toFile(out);
	console.log('✓', `public/ui/zebor/${pose.toLowerCase()}.webp`);
}

// Favicon : les quatre courants (src/assets/source/favicon-currents.png), fond rendu transparent,
// déjà en place dans public/favicon.png : ce script ne le régénère plus.
// Police du jeu, copiée telle quelle.
await mkdir(join(site, 'public/fonts'), { recursive: true });
await copyFile(join(game, 'Assets/PicnessValley/UI/Fonts/PicnessValley-Regular.ttf'), join(site, 'public/fonts/PicnessValley-Regular.ttf'));
console.log('✓ police');
