// Toutes les phrases de Zebor : texte français (celui qu'il prononce), sous-titre anglais du jeu et extrait sonore.
// Dans le jeu : TownZeborSpeech (textes et occasions), Resources/Sounds/Zebor (voix). Les extraits gardent leur nom :
// node scripts/import-sounds.mjs les range dans public/sounds/zebor/<clip>.mp3 et note leur durée dans sounds.json.
import type { Lang } from '../i18n';

type Text = Record<Lang, string>;

export interface ZeborLine {
	clip: string;
	fr: string;
	en: string;
}

export interface ZeborMoment {
	id: string;
	title: Text;
	when: Text;
	/** Where he speaks: the large window of the introduction, or the small bubble under the season strip. */
	place: 'window' | 'bubble';
	/** One after the other, one drawn at random, or a single line. */
	mode: 'sequence' | 'random' | 'single';
	lines: ZeborLine[];
}

export const ZEBOR_MOMENTS: ZeborMoment[] = [
	{
		id: 'welcome',
		title: { fr: "Le discours d'accueil", en: 'The welcome speech' },
		when: {
			fr: "Au début de chaque nouvelle partie, jeu en pause. Les treize phrases s'enchaînent toutes seules.",
			en: 'At the start of every new game, while the game is paused. The thirteen lines follow each other on their own.',
		},
		place: 'window',
		mode: 'sequence',
		lines: [
			{ clip: 'Voice1', fr: 'Bienvenue dans MA vallée.', en: 'Welcome to MY valley.' },
			{ clip: 'Voice2', fr: "Je me prénomme Zebor, et ici, c'est chez moi, c'est comme ça : vous êtes mes hôtes.", en: "My name is Zebor, and this is my home, that's just how it is: you are my guests." },
			{ clip: 'Voice3', fr: 'Y a quoi ?', en: 'What?' },
			{ clip: 'Voice4', fr: 'Cet endroit est si beau, ahaha.', en: 'This place is so beautiful, ahaha.' },
			{ clip: 'Voice5', fr: 'Vous y trouverez tout ce dont vous avez besoin pour y prospérer ; vous y serez en sécurité.', en: 'You will find everything you need to prosper here, and you will be safe.' },
			{ clip: 'Voice6', fr: "Si, par malheur, quelques brigands intrépides avaient ne serait-ce que l'idée de venir ici et de s'en prendre à vous...", en: 'If, by misfortune, some fearless brigands had so much as the idea of coming here and attacking you...' },
			{ clip: 'Voice7', fr: 'Ouaaahhaaaa....', en: 'Rooaaaaarrr....' },
			{ clip: 'Voice8', fr: "J'en fais mon affaire.", en: "I'll deal with them." },
			{ clip: 'Voice9', fr: "Bon, ce n'est pas tout ça, mais je dois retourner à ma sieste, moi...", en: "Well, that's all very nice, but I have a nap to get back to..." },
			{ clip: 'Voice10', fr: 'Ah oui, une dernière chose...', en: 'Oh yes, one last thing...' },
			{ clip: 'Voice11', fr: "C'est bien beau de profiter de MA vallée, mais il faudrait aussi un peu contribuer...", en: 'Enjoying MY valley is all well and good, but you should also chip in a little...' },
			{ clip: 'Voice12', fr: 'Je vous laisse 2 années, pas une de plus, pour vous installer et me construire une jolie place du sacrifice...', en: "I'm giving you 2 years, not one more, to settle in and build me a pretty sacrifice square..." },
			{ clip: 'Voice13', fr: 'Aller Bisous !', en: 'Bye, kisses!' },
		],
	},
	{
		id: 'square-ready',
		title: { fr: 'La place du sacrifice est prête', en: 'The sacrifice square is ready' },
		when: {
			fr: "Au début de l'année 2, quand il se pose sur la place terminée.",
			en: 'At the start of year 2, when he lands on the finished square.',
		},
		place: 'bubble',
		mode: 'single',
		lines: [{ clip: 'SquareReady1', fr: "Ouha, ça c'est une super place, merci, c'est très joli !", en: "Wow, now that's a great square, thank you, it's very pretty!" }],
	},
	{
		id: 'next-meal',
		title: { fr: "L'annonce du premier repas", en: 'The first meal announcement' },
		when: {
			fr: "Juste après son remerciement. La fenêtre donne aussi, en rouge, le nombre de villageois qu'il attend.",
			en: 'Right after his thanks. The window also gives, in red, how many villagers he expects.',
		},
		place: 'window',
		mode: 'sequence',
		lines: [
			{ clip: 'NextMeal1', fr: 'Voilà qui est fort cossu.', en: 'Now that is rather plush.' },
			{ clip: 'NextMeal2', fr: 'Je vais aller faire un petit somme, moi.', en: "I'm off for a little nap, me." },
			{ clip: 'NextMeal3', fr: "Je reviens bientôt, et j'aurai sans doute un petit creux ; prépare-moi un petit truc, histoire que je reste de bonne humeur.", en: "I'll be back soon, and I'll probably be a bit peckish; fix me a little something, just so I stay in a good mood." },
		],
	},
	{
		id: 'square-missing',
		title: { fr: 'Pas de place du sacrifice', en: 'No sacrifice square' },
		when: {
			fr: "Au début de l'année 2, ou à l'heure du repas, si la place n'est pas terminée. Il attaque aussitôt le village.",
			en: 'At the start of year 2, or at mealtime, if the square is not finished. He attacks the village at once.',
		},
		place: 'bubble',
		mode: 'single',
		lines: [
			{
				clip: 'SquareMissing1',
				fr: "Ehhhh !!!??? Elle est où ma Place !? Vous êtes complètement dégénérés ! Vous allez goûter aux flammes de l'empereur de la mort ! AHAHAHHA",
				en: 'Heyyyy!!!??? Where is my square!? You are complete degenerates! You will taste the flames of the emperor of death! AHAHAHHA',
			},
		],
	},
	{
		id: 'square-destroyed',
		title: { fr: 'Vous avez détruit sa place', en: 'You destroyed his square' },
		when: { fr: 'À la fin de la démolition de la place du sacrifice.', en: 'When the sacrifice square has been taken down.' },
		place: 'bubble',
		mode: 'single',
		lines: [{ clip: 'SquareDestroyed1', fr: "MA place ! Dépêchez-vous d'en refaire une sinon... enfin bref, vous savez.", en: 'MY square! Hurry up and build another one, or else... well, anyway, you know.' }],
	},
	{
		id: 'departure',
		title: { fr: 'Il part manger', en: 'Off to eat' },
		when: { fr: "Le jour du repas, quand il s'envole vers la place.", en: 'On meal day, when he takes off for the square.' },
		place: 'bubble',
		mode: 'random',
		lines: [
			{ clip: 'Coming1', fr: "J'arrive !", en: "I'm coming!" },
			{ clip: 'FoodTime1', fr: "Hey ! C'est l'heure de la bouffe", en: "Hey! It's grub time" },
		],
	},
	{
		id: 'at-table',
		title: { fr: 'À table !', en: 'Dinner time!' },
		when: {
			fr: 'Une fois posé sur la place : le jeu se met en pause et vous choisissez les villageois du sacrifice.',
			en: 'Once he has landed on the square: the game pauses and you choose the villagers to sacrifice.',
		},
		place: 'window',
		mode: 'random',
		lines: [
			{ clip: 'AtTable1', fr: 'À table !', en: 'Dinner time!' },
			{ clip: 'LetsEat1', fr: 'Maintenant on va manger ! Hmpph, bonne nourriture !', en: 'Now we eat! Hmmph, good food!' },
		],
	},
	{
		id: 'tastes',
		title: { fr: 'Il déguste', en: 'He savours it' },
		when: { fr: 'Une fois sur deux, quand il vient d’avaler un villageois.', en: 'Half of the time, when he has just swallowed a villager.' },
		place: 'bubble',
		mode: 'random',
		lines: [
			{ clip: 'Delicious1', fr: "C'est délicieux !", en: 'Delicious!' },
			{ clip: 'Yum1', fr: 'Miam !', en: 'Yum!' },
			{ clip: 'Succulent1', fr: 'Succulent !', en: 'Succulent!' },
			{ clip: 'Yummy1', fr: 'Miammmmm !...', en: 'Yummmmm!...' },
		],
	},
	{
		id: 'thanks',
		title: { fr: 'La fin du repas', en: 'The end of the meal' },
		when: {
			fr: "Quand tous les villageois promis sont dévorés. La fenêtre donne le nombre attendu la prochaine fois.",
			en: 'When all the promised villagers have been devoured. The window gives the number expected next time.',
		},
		place: 'window',
		mode: 'random',
		lines: [
			{ clip: 'Feast1', fr: 'Ahahahalala quelle régalade, on en redemande ! La prochaine fois je veux la même chose !', en: "Ahahahalala, what a treat, I want more! Next time I'll have the same again!" },
			{ clip: 'Perfect1', fr: "C'était parfait, croquant et juteux, miam ! Vivement le prochain festin ! À très vite !", en: "That was perfect, crunchy and juicy, yum! I can't wait for the next feast! See you very soon!" },
			{ clip: 'Full1', fr: "J'ai presque trop mangé, j'en peux plus ! Mais j'avoue que ça a un petit goût de reviens-y ahahaha", en: "I almost ate too much, I can't take any more! But I must admit it leaves me wanting more, ahahaha" },
		],
	},
	{
		id: 'storm',
		title: { fr: 'Le temps se gâte', en: 'Foul weather' },
		when: {
			fr: "Deux secondes après le début d'une forte tempête, une fois par tempête. Jamais deux fois de suite la même phrase.",
			en: 'Two seconds after a heavy storm starts, once per storm. Never the same line twice in a row.',
		},
		place: 'bubble',
		mode: 'random',
		lines: [
			{ clip: 'FoulWeather1', fr: 'Putain, quel temps de merde !', en: 'Bloody hell, what shitty weather!' },
			{ clip: 'Pouring1', fr: 'Burrrrh ! Il pleut comme vache qui pisse', en: "Burrrrh! It's pissing down like a cow" },
		],
	},
	{
		id: 'cold',
		title: { fr: 'Le grand froid', en: 'Freezing cold' },
		when: {
			fr: "Quand le thermomètre tombe à −10 °C ou moins. Il n'y revient qu'après une remontée au-dessus de −5 °C.",
			en: 'When the thermometer drops to −10 °C or below. He only mentions it again after it has risen above −5 °C.',
		},
		place: 'bubble',
		mode: 'random',
		lines: [
			{ clip: 'Carnival1', fr: "ça me déprime l'hivers... Je vais me casser au carnaval moi !", en: "Winter gets me down... I'm buggering off to the carnival, me!" },
			{ clip: 'Freezing1', fr: 'On se les gèlent !', en: 'Freezing our balls off!' },
		],
	},
	{
		id: 'bandits',
		title: { fr: 'Contre les bandits', en: 'Against the bandits' },
		when: {
			fr: "Pendant une attaque de bandits : 3 secondes après son envol, puis toutes les minutes tant qu'il les chasse.",
			en: 'During a bandit raid: 3 seconds after he takes off, then every minute while he hunts them.',
		},
		place: 'bubble',
		mode: 'random',
		lines: [
			{ clip: 'MyValley1', fr: "C'est MA vallée !", en: 'This is MY valley!' },
			{ clip: 'NoWay1', fr: 'Alors là !? Même pas en rêve !', en: 'Oh really!? Not even in your dreams!' },
			{ clip: 'Flee1', fr: 'Vous croyez quoi ?! Fuyez misérables !', en: "What do you think you're doing?! Flee, you wretches!" },
		],
	},
];
