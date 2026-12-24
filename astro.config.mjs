// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { GOATCOUNTER_CODE } from './src/site.config';

// Notes de version fusionnées : l'ancienne adresse renvoie à la note qui les regroupe (FR et EN).
const MERGED_NOTES = {
	'2026-11-09': '2026-11-29',
	'2026-11-10': '2026-11-29',
	'2026-11-15': '2026-11-29',
	'2026-11-28': '2026-11-29',
	'2026-11-29-2': '2026-12-14',
	'2026-12-01': '2026-12-14',
	'2026-12-04': '2026-12-14',
	'2026-12-20': '2026-12-23',
	'2026-12-22': '2026-12-23',
};
const redirects = Object.fromEntries(
	Object.entries(MERGED_NOTES).flatMap(([from, to]) =>
		['/notes/', '/en/notes/'].map((base) => [`${base}${from}`, `${base}${to}/`]),
	),
);

// https://astro.build/config
export default defineConfig({
	// Adresse publique du site : à remplacer par l'adresse Vercel ou le nom de domaine définitif.
	// site: 'https://picness-valley.vercel.app',
	redirects,
	integrations: [
		starlight({
			title: 'Picness Wiki',
			description: 'Toutes les infos de Picness Valley : habitants, métiers, bâtiments, ressources et saisons.',
			favicon: '/favicon.png',
			// Mesure d'audience du wiki, comme le reste du site (GOATCOUNTER_CODE dans src/site.config.ts).
			head: GOATCOUNTER_CODE
				? [{ tag: 'script', attrs: { async: true, 'data-goatcounter': `https://${GOATCOUNTER_CODE}.goatcounter.com/count`, src: 'https://gc.zgo.at/count.js' } }]
				: [],
			defaultLocale: 'root',
			locales: {
				root: { label: 'Français', lang: 'fr' },
				en: { label: 'English', lang: 'en' },
			},
			customCss: ['@fontsource-variable/nunito', './src/styles/tokens.css', './src/styles/wiki.css'],
			components: {
				// Liens vers le reste du site (accueil, jouer, notes) dans l'en-tête du wiki.
				SocialIcons: './src/components/WikiNav.astro',
			},
			sidebar: [
				{
					label: 'Picness Wiki',
					translations: { en: 'Picness Wiki' },
					items: [
						{ slug: 'wiki' },
						{ slug: 'wiki/bien-demarrer' },
						{ slug: 'wiki/tutoriels' },
						{ slug: 'wiki/commandes' },
						{ slug: 'wiki/mecaniques' },
					],
				},
				{
					label: 'Le village',
					translations: { en: 'The village' },
					items: [
						{ slug: 'wiki/habitants' },
						{ slug: 'wiki/factions' },
						{ slug: 'wiki/metiers' },
						{ slug: 'wiki/caracteristiques' },
						{ slug: 'wiki/batiments' },
						{ slug: 'wiki/arbre-des-batiments' },
						{ slug: 'wiki/ressources' },
					],
				},
				{
					label: 'Le monde',
					translations: { en: 'The world' },
					items: [
						{ slug: 'wiki/evenements' },
						{ slug: 'wiki/dragon' },
						{ slug: 'wiki/bulles-de-zebor' },
						{ slug: 'wiki/gibier' },
						{ slug: 'wiki/saisons' },
						{ slug: 'wiki/sons' },
					],
				},
			],
		}),
	],
});
