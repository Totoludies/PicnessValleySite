# Site de Picness Valley

Site officiel de Picness Valley : présentation du jeu, version navigateur, notes de version et **Picness Wiki**.
Bilingue, français par défaut (`/`) et anglais (`/en/`). Construit avec [Astro](https://astro.build) et [Starlight](https://starlight.astro.build) (wiki), hébergé sur Vercel.

## Lancer le site en local

```bash
npm install
npm run dev
```

Le site s'ouvre sur http://localhost:4321. `npm run build` produit le site final dans `dist/`.

## Où modifier quoi

| Quoi | Où |
|---|---|
| Textes de l'accueil et de la navigation (FR et EN) | `src/i18n.ts` |
| Adresse de la version navigateur, numéro de version affiché | `src/site.config.ts` |
| Page d'accueil (mise en page) | `src/components/Home.astro` |
| Couleurs et polices | `src/styles/tokens.css` ; site : `src/styles/site.css` ; wiki : `src/styles/wiki.css` |
| Notes de version | `src/content/notes/fr/AAAA-MM-JJ.md` et sa traduction dans `src/content/notes/en/` (même nom de fichier) |
| Pages du wiki | `src/content/docs/wiki/` (FR) et `src/content/docs/en/wiki/` (EN, mêmes noms de fichiers) |
| Menu du wiki | `sidebar` dans `astro.config.mjs` |
| Images du jeu (icônes, cadres, parchemin, illustration) | `node scripts/import-art.mjs` les recopie depuis le dépôt `Picness-Valley` voisin |
| Captures du jeu (évènements, arbre, fenêtres) | `public/ui/screens/*.webp`, faites à la main dans la version navigateur |
| Bâtiments : coûts, temps de construction, déblocages (tableau, fiches et Arbre des bâtiments) | `src/data/buildings.ts`, à tenir à jour avec `TownBuildingUnlocks` du jeu ; affichage : `BuildingTable`, `BuildingFacts`, `BuildingTree` et `BuildingPaths` dans `src/components/`. Décorations, sculptures et défenses sont regroupées dans l'arbre par `GROUPS` de `BuildingTree.astro` |
| Résistance au feu | Un bâtiment : son champ `fire` dans `src/data/buildings.ts` (0 = ne brûle jamais) ; habitants, bandits, arbres et décor : `src/data/fire.ts`. Tout le wiki suit : tableau et fiches des bâtiments, page Ressources, tableau des Évènements. Affichage : `FireResistance` et `FireTable` |
| Caractéristiques des habitants (vitesse, progression, durée des travaux) | `src/data/abilities.ts` ; affichage : `AbilityTag`, `AbilityLevels` et `WorkTimes` ; règles de l'héritage : `caracteristiques.mdx` |
| Tutoriels (déclencheur, contenu, validation de chaque étape) | `wiki/tutoriels.mdx` (FR et EN), à relire quand un `Town…Tutorial` du jeu change |
| Gibier (cerfs) | `wiki/gibier.mdx` (FR et EN), chiffres du dossier `Deer/` du jeu ; résistance au feu du cerf dans `src/data/fire.ts` |
| Encart « Bientôt dans le jeu » | `<NextVersion lang="fr" since="0.1.192" />` : il disparaît tout seul quand `GAME_VERSION` atteint cette version |
| Phrases de Zebor (textes FR et EN, moment, extrait) | `src/data/zebor.ts` ; lecteur : `src/components/ZeborVoices.astro` |
| Fiche en tête d'un évènement | `src/components/EventFacts.astro` |
| Modèles 3D du wiki (`public/models/*.glb`) | `bash scripts/export-models.sh` les réexporte depuis les `.blend` du dépôt `Picness-Valley` (Blender 5.2, animations comprises ; `ONLY="TownToonDragon TownToonWalker"` devant la commande n'en refait que certains) ; `Objet@x:y:z` y place une pièce que le jeu positionne par code (lanterne du lampadaire). Pièces des bâtiments du village : une position (x, y, z) lue dans `ArtSource/village/<Nom>.json` s'écrit `@x:z:y:0:0:180`, et le bâtiment lui-même `@0:0:0:0:0:180` (demi-tour, pour montrer sa façade). Un objet dont le nom finit par `Water` reçoit le bleu `WATER` de `export_glb.py` |
| Sons et musiques de la page Sons et musique (`public/sounds/`, liste dans `src/data/sounds.json`) | Dans Unity, *Picness Valley > Sons > Exporter la banque de sons*, puis `node scripts/import-sounds.mjs` : copie les musiques, encode les `.wav` en MP3 (lamejs), et recrée avec `scripts/game-synth.mjs` les deux sons que le jeu fabrique par code (`Unlock`, `ClubHit`) ; noms et groupes dans `src/components/SoundBoard.astro` |
| Lecteur 3D (rotation, animations, rendu cartoon) | `src/components/Model3D.astro` et `src/scripts/model-viewer.ts` ; dans une page `.mdx` : `<Model3D title="…" src="house-a" />` |

## Ajouter une note de version

1. Copier `src/content/notes/fr/2026-12-14.md` sous la date du jour.
2. Remplir `title`, `date`, `from` et `to` (versions du jeu couvertes, code `Jeu.Alpha.Sous-version` du `Version.json` du jeu, ex. `0.1.000`), `summary`, puis le texte. Facultatif : `badge` (remplace le texte « Versions from → to ») et `image` (affiche dans la carte de la liste, fichier dans `public/notes/`), voir `2026-11-29.md`.
3. Faire la même chose en anglais dans `src/content/notes/en/`.
4. Si une note publiée est supprimée ou fusionnée, ajouter son ancienne adresse à `MERGED_NOTES` dans `astro.config.mjs` (redirection).
5. Mettre à jour `GAME_VERSION` dans `src/site.config.ts`.

## Mettre en ligne la version navigateur

1. Dans Unity, faire une build WebGL du jeu.
2. `node scripts/import-build.mjs` copie la build dans `public/play/`, coupe ses données en morceaux de 64 Mio et les recompresse en Brotli (`WebGL.<empreinte>.1.data.br`, `.2`, `.3`…) : d'un seul tenant, elles dépassent la limite de 100 Mo par fichier de GitHub. Un script ajouté en tête de `index.html` les recolle pendant le chargement ; le jeu n'en sait rien, et le navigateur garde le tout en cache. Le code du jeu est recompressé de la même façon (`WebGL.<empreinte>.wasm.br`, un tiers plus léger). Le script vérifie que les morceaux recollés et le code sont identiques à l'original avant de remplacer l'ancienne build. Pour la version à publier, ajouter `--quality=11` : 10 % plus léger, environ 4 minutes.
3. Dans `src/site.config.ts`, mettre `GAME_VERSION` à la version de la build (`PLAY_URL` reste `/play/index.html`).

Les boutons « Jouer » du site et du wiki mènent à la page **Jouer** (`/jouer/`, `/en/play/`, `src/components/Play.astro`) : le jeu (`PLAY_URL`) se charge dans un cadre 16:9 caché derrière l'illustration et un grand bouton **« Jouer en plein écran »**. Le jeu se charge derrière l'image **son coupé** (script en tête de `public/play/index.html`, venu du modèle WebGL du jeu) : ce clic lui envoie le message `pv-play`, qui rend le son. Ce clic met aussi le cadre en plein écran (un navigateur refuse le plein écran sans geste du joueur) et donne le clavier au jeu ; « Jouer dans la page » le lance sans plein écran, et un petit bouton « Plein écran » en coin permet d'y revenir. Ouverte seule (nouvel onglet), la page du jeu passe en plein écran au premier clic ou à la première touche ; dans le cadre, elle laisse faire le bouton de la page.

`vercel.json` envoie deux sortes d'en-têtes :

- le type et la compression des fichiers de Unity (`.br` et `.gz`) ;
- l'**isolation** de la page Jouer (`/jouer/`, `/en/play/`) et des fichiers du jeu (`/play/`) : `Cross-Origin-Opener-Policy: same-origin` et `Cross-Origin-Embedder-Policy: require-corp`, plus `Cross-Origin-Resource-Policy: cross-origin` sur `/play/`. Les navigateurs l'exigent pour un jeu construit avec *Native C/C++ Multithreading* ; une build sans cette option marche aussi avec. Essayée le 24/12/2026, l'option fonctionne mais fait perdre 20 à 35 % d'images par seconde : la build en ligne ne l'a pas. Le reste du site n'est pas isolé.

Sur une page isolée, le navigateur refuse tout fichier venu d'un autre site sans son accord : une image, une vidéo ou un script externe ajouté à la page Jouer doit porter `crossorigin="anonymous"` et venir d'un serveur qui l'autorise (c'est le cas du script GoatCounter, `src/layouts/Site.astro`). Pour vérifier : `curl -I https://picnessvalley.com/jouer/`, ou `crossOriginIsolated` dans la console du navigateur, qui doit répondre `true`. `astro dev` et `astro preview` n'envoient pas ces en-têtes.

Limites à connaître : GitHub refuse les fichiers de plus de 100 Mo (d'où les morceaux), et chaque build ajoute plus de 100 Mo à l'historique du dépôt, pour toujours ; si elle grossit encore, alléger les textures du jeu, ou l'héberger ailleurs (itch.io…) et mettre son adresse dans `PLAY_URL`.

## Mesure d'audience (GoatCounter)

Le site compte ses visites et les parties lancées avec [GoatCounter](https://www.goatcounter.com), sans cookie ni donnée personnelle (pas de bandeau de consentement). Rien n'est chargé tant que `GOATCOUNTER_CODE` vaut `null` dans `src/site.config.ts`.

1. Créer un compte sur goatcounter.com ; le code choisi donne l'adresse du tableau de bord (`https://CODE.goatcounter.com`).
2. Mettre ce code dans `GOATCOUNTER_CODE`, puis pousser.

Ce qui est compté :
- les **visites** de toutes les pages du site et du wiki ;
- sur la page **Jouer**, un événement par partie lancée : `jouer/plein-ecran` ou `jouer/dans-la-page` ;
- puis un événement par **palier de temps de jeu** atteint : `jouer/01-min`, `jouer/05-min`, `jouer/15-min`, `jouer/30-min`, `jouer/60-min` (paliers dans `PLAY_TIME_STEPS`). Seul le temps où l'onglet est visible compte ; le titre de l'événement donne la version du jeu.

Dans le tableau de bord, comparer le nombre de parties lancées au nombre de chaque palier montre combien de joueurs restent. GoatCounter ne compte pas les visites depuis `localhost` ; la page du jeu ouverte seule (`/play/index.html`, nouvel onglet) n'envoie pas d'événement de partie.

## Déploiement sur Vercel

Sur vercel.com : *Add New… > Project*, importer le dépôt GitHub `PicnessValleySite` ; Vercel reconnaît Astro tout seul (build `npm run build`, sortie `dist`). Chaque push sur `main` met le site à jour, chaque branche a son aperçu.

Une fois l'adresse connue, la mettre dans `site` de `astro.config.mjs` (sitemap et images de partage).
