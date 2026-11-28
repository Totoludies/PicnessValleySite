// Textes et adresses des pages du site (hors wiki, traduit par Starlight).
export type Lang = 'fr' | 'en';

export const routes = {
	fr: { home: '/', notes: '/notes/', wiki: '/wiki/' },
	en: { home: '/en/', notes: '/en/notes/', wiki: '/en/wiki/' },
} as const;

const strings = {
	fr: {
		siteDescription:
			"Picness Valley, un jeu de village en 3D : guidez quatre habitants dans une vallée sauvage, au fil des saisons. Jouable dans le navigateur.",
		navGame: 'Le jeu',
		navPlay: 'Jouer',
		navNotes: 'Notes de version',
		navWiki: 'Picness Wiki',
		otherLang: 'English',
		heroPlay: 'Jouer dans le navigateur',
		heroWiki: 'Ouvrir le Picness Wiki',
		alpha: 'En développement',
		version: 'Version',
		studioByline: 'Un jeu Totoludies',
		pitchTitle: 'Présentation du jeu',
		pitch: [
			"Picness Valley est un city builder de type « gestion de colonie ». Il vous faudra attribuer des tâches à des villageois pour assurer leur survie et faire prospérer la colonie : travail des champs, construction de bâtiments, récupération de ressources, etc.",
		],
		loreTitle: 'Contexte',
		lore: [
			"Votre aventure se déroule dans la petite vallée de Picness, où votre colonie s'est installée. Par chance, c'est un endroit idéal : une vallée magnifique à la flore luxuriante, bordée de hautes montagnes érigées comme des remparts. Elles forment un large massif riche en carrières de pierre et en minerais précieux, et sont la source de rivières poissonneuses qui viennent irriguer les terres extrêmement fertiles de la vallée. Le cœur de cet éden abrite de grandes forêts plantureuses, qui fournissent du bois en quantité pour la construction et le chauffage de votre colonie.",
		],
		loreQuote: ['Cependant, vivre dans la vallée de Picness a un prix.', 'Ce prix est celui du sang.'],
		loreEnd: [
			"En effet, cette vallée est gardée par l'invincible dragon Zebor. En échange du droit de s'installer dans la vallée, il exige d'être nourri de vies humaines. S'il n'est pas repu, il rasera votre village.",
			"À vous d'organiser votre société pour que vos villageois consentent au sacrifice ultime, afin de contenter Zebor et de garantir ainsi la prospérité de votre colonie !",
		],
		mechanicsTitle: 'Mécaniques principales',
		mechanicsIntro:
			"Au fil de votre développement, vous devez vous assurer qu'un nombre suffisant de vos citoyens soient prêts à se sacrifier. Pour ce faire, vous pouvez favoriser quatre courants de pensée :",
		factions: [
			{ key: 'deists', name: 'Les déistes', text: 'Ils vouent un culte à Zebor et sont toujours prêts à se sacrifier pour lui.' },
			{ key: 'liberals', name: 'Les libéraux', text: "Ils veulent développer l'économie et s'enrichir. Selon eux, tout est monnayable dans ce monde, même la vie." },
			{ key: 'bayesians', name: 'Les bayésiens', text: "Rationnels, ils cherchent à s'élever par la science et le doute. Selon eux, chaque vérité est le résultat d'un calcul de probabilité bien posé." },
			{ key: 'visionaries', name: 'Les visionnaires', text: "Ils ne supportent pas l'argument du « réel » qui s'imposerait à eux. Ils ont soif de justice et veulent améliorer leur condition : pour eux, si le monde est injuste, il faut le changer." },
		],
		mechanicsOutro: [
			"Chaque communauté a ses avantages et ses inconvénients. Des synergies existent entre les bâtiments et plusieurs stratégies sont possibles : se spécialiser dans une faction ou favoriser des associations de communautés.",
			"Et si un revirement opportun vous permettait de vous libérer définitivement du coût du sang ?",
		],
		mechanicsWarning: 'Mais trop de visionnaires vous condamnera à coup sûr.',
		illustrationAlt:
			"La vallée de Picness : quatre villageois devant leur village de chaumières, entre champs, moulin et forêts, au pied de hautes montagnes survolées par un dragon vert.",
		resourcesTitle: 'Ressources et survie',
		resourcesIntro:
			"Vos villageois mangent, se chauffent et se reposent tout seuls. À vous de veiller à ce que le village ne manque de rien, surtout quand l'hiver approche.",
		resourcesSubtitle: 'Les ressources de la vallée',
		resources: [
			{ icon: 'log', name: 'Bûches', text: 'Abattues par les bûcherons et les gardes forestiers, elles servent à construire et se fendent en bois de chauffe.' },
			{ icon: 'wood', name: 'Bois de chauffe', text: "Fendu à l'atelier de coupe de bois (1 bûche = 2 bois), il chauffe les maisons et les feux de camp." },
			{ icon: 'stone', name: 'Pierre', text: 'Cassée dans les rochers par les mineurs, pour construire et paver les routes.' },
			{ icon: 'berry', name: 'Baies', text: 'Cueillies sur les buissons, qui en regagnent au printemps et en hiver.' },
			{ icon: 'mushroom', name: 'Champignons', text: "Ils poussent près des arbres à l'automne, à ramasser avant l'hiver." },
			{ icon: 'potato', name: 'Pommes de terre', text: 'Cultivées dans les champs, elles poussent en six jours, en toute saison.' },
			{ icon: 'stump', name: 'Souches', text: 'Déracinées par les cueilleurs, elles permettent de replanter des buissons.' },
		],
		resourcesTip: "Sans stockage, la récolte s'entasse au sol puis s'arrête : construisez vite un stockage.",
		needsTitle: 'Les besoins des habitants',
		needs: [
			{ icon: 'food', name: 'Faim', text: 'Baies, champignons et pommes de terre, chacun avec ses calories, rangés dans les maisons et les celliers.' },
			{ icon: 'cold', name: 'Froid', text: 'La chaleur suit la température : sous 9 °C, maisons et feux de camp brûlent du bois de chauffe.' },
			{ icon: 'energy', name: 'Énergie', text: 'Le travail fatigue : on se repose chez soi ou sur un banc, et on dort la nuit.' },
			{ icon: 'health', name: 'Santé', text: 'Chaque habitant a ses points de vie, affichés sur sa fiche.' },
		],
		seasonsTitle: 'Quatre saisons, une vallée vivante',
		seasons: [
			{ key: 'spring', name: 'Printemps', text: 'La neige fond, les arbres et les prés fleurissent, les buissons se couvrent de baies.' },
			{ key: 'summer', name: 'Été', text: 'Grand soleil, lucioles la nuit, de jeunes arbres poussent.' },
			{ key: 'autumn', name: 'Automne', text: 'Les feuilles jaunissent et tombent, des champignons poussent au pied des arbres.' },
			{ key: 'winter', name: 'Hiver', text: 'La neige recouvre tout, les rivières gèlent : les maisons doivent rester chauffées.' },
		],
		skyTitle: 'Le jour, la nuit et la météo',
		skyIntro: "Le temps passe vite dans la vallée, et le ciel change sans cesse. Gardez un œil dessus : il décide si vos habitants ont chaud ou froid.",
		skyCards: [
			{ key: 'day', name: 'Le jour et la nuit', text: "Une journée dure trois minutes. Le soir, les habitants rentrent dormir et les fenêtres des maisons s'allument." },
			{ key: 'weather', name: 'La météo', text: 'Soleil, pluie, orage ou neige : le temps change au fil des saisons, et le vent se lève parfois.' },
			{ key: 'warmth', name: 'La chaleur', text: 'La nuit, la pluie, le vent et l\'hiver refroidissent l\'air. Un habitant qui a trop froid perd des points de vie : gardez du bois pour chauffer les maisons.' },
		],
		skyMore: 'Tout savoir sur le jour, la nuit et la météo',
		dayMarks: [
			{ hour: 6, label: "6 h : l'aube, la partie commence" },
			{ hour: 15, label: '15 h : le plus chaud' },
			{ hour: 21, label: '21 h : les enfants au lit' },
			{ hour: 23, label: '23 h : tout le monde dort' },
		],
		dayFacts: [
			{ icon: 'time', text: '1 journée = 3 minutes, 1 saison = 3 jours, 1 année = 36 minutes.' },
			{ icon: 'sleeping', text: 'Les adultes se couchent entre 22 h 30 et 23 h 30 et dorment 7 heures.' },
			{ icon: 'fireplace', text: "La nuit, les fenêtres des maisons chauffées s'allument et les lucioles sortent." },
		],
		weather: [
			{ key: 'sun', name: 'Soleil', temp: '0 °C', text: 'Le temps de référence : la température suit la saison et l\'heure.' },
			{ key: 'rain', name: 'Petite pluie', temp: '−2 °C', text: 'Les habitants dehors se mouillent peu à peu.' },
			{ key: 'storm', name: 'Forte tempête', temp: '−3 °C', text: 'Éclairs, tonnerre et averses, surtout en automne : on est trempé bien plus vite.' },
			{ key: 'snow', name: 'Neige calme', temp: '−2 °C', text: "Elle tombe au début de chaque hiver, pendant que la vallée blanchit." },
			{ key: 'blizzard', name: 'Tempête de neige', temp: '−4 °C', text: 'Le pire temps : froid, vent et habitants mouillés.' },
		],
		windNote: 'Le vent compte aussi : de +0,5 °C par brise légère à −5 °C en pleine tempête.',
		warmthBands: ['baisse ×3', 'baisse ×2', 'baisse', 'stable', 'remonte', 'remonte ×2', 'remonte ×3'],
		warmthSeasons: [
			{ key: 'winter', name: 'Hiver', temp: -4 },
			{ key: 'autumn', name: 'Automne', temp: 11 },
			{ key: 'spring', name: 'Printemps', temp: 13 },
			{ key: 'summer', name: 'Été', temp: 25 },
		],
		warmthSeasonsCaption: 'Température moyenne de chaque saison',
		warmthFacts: [
			{ icon: 'fireplace', text: 'Sous 9 °C dehors, la maison brûle un bois de chauffe : +10 °C pendant 12 heures.' },
			{ icon: 'warm', text: 'Un feu de camp allumé réchauffe de 10 °C tous ceux qui sont à 8 cases ou moins.' },
			{ icon: 'wet', text: 'Mouillé par la pluie, on ressent jusqu\'à 4 °C de moins et on se refroidit plus vite.' },
			{ icon: 'cold', text: 'Sous 30 % de chaleur, un habitant lâche tout pour aller se réchauffer.' },
		],
		jobsTitle: 'Un métier pour chacun',
		jobsIntro: "Un clic droit sur un arbre, un buisson ou un rocher donne le métier qui va avec. Ou attachez vos habitants à une cabane, et répartissez-les dans la fenêtre des métiers.",
		jobs: [
			{ icon: 'forester', name: 'Bûcheron' },
			{ icon: 'ranger', name: 'Garde forestier' },
			{ icon: 'gatherer', name: 'Cueilleur' },
			{ icon: 'marketgardener', name: 'Maraîcher' },
			{ icon: 'miner', name: 'Mineur' },
			{ icon: 'builder', name: 'Bâtisseur' },
			{ icon: 'woodcutter', name: 'Fendeur' },
			{ icon: 'farmer', name: 'Cultivateur' },
			{ icon: 'carrier', name: 'Porteur' },
			{ icon: 'peddler', name: 'Logisticien' },
		],
		notesTitle: 'Dernières nouveautés',
		notesAll: 'Toutes les notes de version',
		ctaTitle: 'Prêt à poser la première maison ?',
		footer: 'Picness Valley, un jeu de Totoludies.',
		notesIntro: 'Ce qui change dans Picness Valley, mise à jour après mise à jour.',
		notesBack: '← Toutes les notes de version',
		versions: 'Versions',
	},
	en: {
		siteDescription:
			'Picness Valley, a 3D village game: guide four villagers through a wild valley, season after season. Playable in your browser.',
		navGame: 'The game',
		navPlay: 'Play',
		navNotes: 'Patch notes',
		navWiki: 'Picness Wiki',
		otherLang: 'Français',
		heroPlay: 'Play in your browser',
		heroWiki: 'Open the Picness Wiki',
		alpha: 'In development',
		version: 'Version',
		studioByline: 'A Totoludies game',
		pitchTitle: 'Game overview',
		pitch: [
			'Picness Valley is a "colony management" city builder. You will assign tasks to villagers to keep them alive and make the colony thrive: working the fields, raising buildings, gathering resources and more.',
		],
		loreTitle: 'The story',
		lore: [
			'Your adventure takes place in the small valley of Picness, where your colony has settled. As luck would have it, the spot is ideal: a stunning valley with lush plant life, lined with high mountains standing like ramparts. They form a wide range, rich in stone quarries and precious ores, and they feed rivers full of fish that water the extremely fertile lands of the valley. At the heart of this Eden lie great, plentiful forests, providing all the wood your colony needs to build and keep warm.',
		],
		loreQuote: ['Yet living in the valley of Picness comes at a price.', 'That price is blood.'],
		loreEnd: [
			'For this valley is guarded by Zebor, the invincible dragon. In exchange for the right to settle here, he demands to be fed human lives. If he is not satisfied, he will raze your village.',
			'It is up to you to organise your society so that your villagers agree to the ultimate sacrifice, to satisfy Zebor and secure the prosperity of your colony!',
		],
		mechanicsTitle: 'Core mechanics',
		mechanicsIntro:
			'As your colony grows, you must make sure that enough of your citizens are ready to sacrifice themselves. To do so, you can encourage four schools of thought:',
		factions: [
			{ key: 'deists', name: 'The Deists', text: 'They worship Zebor and are always ready to sacrifice themselves for him.' },
			{ key: 'liberals', name: 'The Liberals', text: 'They want to grow the economy and get rich. To them, everything in this world has a price, even life.' },
			{ key: 'bayesians', name: 'The Bayesians', text: 'Rational minds, they seek to rise through science and doubt. To them, every truth is the outcome of a well-posed probability calculation.' },
			{ key: 'visionaries', name: 'The Visionaries', text: 'They cannot stand being told that "reality" leaves them no choice. They thirst for justice and want to better their lot: if the world is unfair, it must be changed.' },
		],
		mechanicsOutro: [
			'Each community has its strengths and weaknesses. Buildings have synergies with each other and several strategies are possible: specialise in one faction or combine communities.',
			'Unless a timely change of course could free you from the blood price for good?',
		],
		mechanicsWarning: 'But too many Visionaries will doom you for sure.',
		illustrationAlt:
			'The valley of Picness: four villagers in front of their thatched village, among fields, a windmill and forests, below high mountains with a green dragon flying overhead.',
		resourcesTitle: 'Resources and survival',
		resourcesIntro:
			'Your villagers eat, warm up and rest on their own. It is up to you to make sure the village lacks nothing, especially as winter draws near.',
		resourcesSubtitle: 'Resources of the valley',
		resources: [
			{ icon: 'log', name: 'Logs', text: 'Cut down by lumberjacks and rangers, they are used for building and split into firewood.' },
			{ icon: 'wood', name: 'Firewood', text: 'Split at the Woodcutting Workshop (1 log = 2 firewood), it heats houses and campfires.' },
			{ icon: 'stone', name: 'Stone', text: 'Broken out of rocks by miners, for building and paving roads.' },
			{ icon: 'berry', name: 'Berries', text: 'Picked from bushes, which regrow some in spring and winter.' },
			{ icon: 'mushroom', name: 'Mushrooms', text: 'They grow near the trees in autumn, to pick before winter.' },
			{ icon: 'potato', name: 'Potatoes', text: 'Grown in fields, they take six days to grow, in any season.' },
			{ icon: 'stump', name: 'Stumps', text: 'Dug up by gatherers, they let you replant bushes.' },
		],
		resourcesTip: 'Without storage, the harvest piles up on the ground, then stops: build a storage area early.',
		needsTitle: "Villagers' needs",
		needs: [
			{ icon: 'food', name: 'Hunger', text: 'Berries, mushrooms and potatoes, each with its calories, stored in houses and cellars.' },
			{ icon: 'cold', name: 'Cold', text: 'Warmth follows the temperature: below 9 °C, houses and campfires burn firewood.' },
			{ icon: 'energy', name: 'Energy', text: 'Work is tiring: villagers rest at home or on a bench, and sleep at night.' },
			{ icon: 'health', name: 'Health', text: 'Each villager has health points, shown on their card.' },
		],
		seasonsTitle: 'Four seasons, a living valley',
		seasons: [
			{ key: 'spring', name: 'Spring', text: 'Snow melts, trees and meadows blossom, bushes fill with berries.' },
			{ key: 'summer', name: 'Summer', text: 'Bright sunshine, fireflies at night, young trees sprout.' },
			{ key: 'autumn', name: 'Autumn', text: 'Leaves turn yellow and fall, mushrooms grow at the foot of the trees.' },
			{ key: 'winter', name: 'Winter', text: 'Snow covers everything, rivers freeze: houses must stay heated.' },
		],
		skyTitle: 'Day, night and weather',
		skyIntro: 'Time flies in the valley, and the sky never stops changing. Keep an eye on it: it decides whether your villagers are warm or cold.',
		skyCards: [
			{ key: 'day', name: 'Day and night', text: 'A day lasts three minutes. In the evening, villagers go home to sleep and house windows light up.' },
			{ key: 'weather', name: 'Weather', text: 'Sun, rain, storms or snow: the weather changes with the seasons, and the wind sometimes picks up.' },
			{ key: 'warmth', name: 'Warmth', text: 'Night, rain, wind and winter cool the air. A villager who gets too cold loses health: keep firewood to heat the houses.' },
		],
		skyMore: 'Everything about day, night and weather',
		dayMarks: [
			{ hour: 6, label: '6 am: dawn, the game starts' },
			{ hour: 15, label: '3 pm: the warmest hour' },
			{ hour: 21, label: '9 pm: children go to bed' },
			{ hour: 23, label: '11 pm: everyone is asleep' },
		],
		dayFacts: [
			{ icon: 'time', text: '1 day = 3 minutes, 1 season = 3 days, 1 year = 36 minutes.' },
			{ icon: 'sleeping', text: 'Adults go to bed between 10:30 and 11:30 pm and sleep for 7 hours.' },
			{ icon: 'fireplace', text: 'At night, the windows of heated houses light up and fireflies come out.' },
		],
		weather: [
			{ key: 'sun', name: 'Sun', temp: '0 °C', text: 'The baseline: temperature follows the season and the hour.' },
			{ key: 'rain', name: 'Light rain', temp: '−2 °C', text: 'Villagers outdoors slowly get wet.' },
			{ key: 'storm', name: 'Heavy storm', temp: '−3 °C', text: 'Lightning, thunder and downpours, mostly in autumn: villagers get soaked much faster.' },
			{ key: 'snow', name: 'Calm snow', temp: '−2 °C', text: 'It falls at the start of every winter, while the valley turns white.' },
			{ key: 'blizzard', name: 'Snowstorm', temp: '−4 °C', text: 'The worst weather: cold, wind and wet villagers.' },
		],
		windNote: 'Wind counts too: from +0.5 °C in a light breeze to −5 °C in a full gale.',
		warmthBands: ['falls ×3', 'falls ×2', 'falls', 'steady', 'rises', 'rises ×2', 'rises ×3'],
		warmthSeasons: [
			{ key: 'winter', name: 'Winter', temp: -4 },
			{ key: 'autumn', name: 'Autumn', temp: 11 },
			{ key: 'spring', name: 'Spring', temp: 13 },
			{ key: 'summer', name: 'Summer', temp: 25 },
		],
		warmthSeasonsCaption: 'Average temperature of each season',
		warmthFacts: [
			{ icon: 'fireplace', text: 'Below 9 °C outside, the house burns one firewood: +10 °C for 12 hours.' },
			{ icon: 'warm', text: 'A lit campfire warms everyone within 8 tiles by 10 °C.' },
			{ icon: 'wet', text: 'Wet from the rain, villagers feel up to 4 °C colder and cool down faster.' },
			{ icon: 'cold', text: 'Below 30 % warmth, a villager drops everything to go and warm up.' },
		],
		jobsTitle: 'A job for everyone',
		jobsIntro: 'Right-click a tree, a bush or a rock to give the matching job. Or assign your villagers to a hut, and spread them out in the jobs window.',
		jobs: [
			{ icon: 'forester', name: 'Lumberjack' },
			{ icon: 'ranger', name: 'Ranger' },
			{ icon: 'gatherer', name: 'Gatherer' },
			{ icon: 'marketgardener', name: 'Market Gardener' },
			{ icon: 'miner', name: 'Miner' },
			{ icon: 'builder', name: 'Carpenter' },
			{ icon: 'woodcutter', name: 'Woodcutter' },
			{ icon: 'farmer', name: 'Farmer' },
			{ icon: 'carrier', name: 'Carrier' },
			{ icon: 'peddler', name: 'Logistician' },
		],
		notesTitle: "What's new",
		notesAll: 'All patch notes',
		ctaTitle: 'Ready to build the first house?',
		footer: 'Picness Valley, a game by Totoludies.',
		notesIntro: 'What changes in Picness Valley, update after update.',
		notesBack: '← All patch notes',
		versions: 'Versions',
	},
} as const;

export function t(lang: Lang) {
	return strings[lang];
}

export function formatDate(date: Date, lang: Lang) {
	return date.toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		timeZone: 'UTC',
	});
}
