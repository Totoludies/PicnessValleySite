// Copie la build navigateur du jeu (dépôt Picness-Valley, Builds/WebGL) dans public/play/ :
//   node scripts/import-build.mjs [chemin du dépôt du jeu] [--quality=11] [--data=fichier déjà compressé.br]
// Le fichier de données de Unity (WebGL.data.gz) est recompressé en Brotli (WebGL.data.br), plus petit : en gzip il
// dépasse la limite de 100 Mio par fichier de GitHub. vercel.json envoie l'en-tête qui va avec, et index.html pointe
// vers le nouveau nom. Qualité 9 par défaut (environ une minute) ; 11 gagne encore 10 % mais prend environ cinq minutes.
import zlib from 'node:zlib';
import { cp, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';

const args = process.argv.slice(2);
const option = (name) => args.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const game = resolve(args.find((a) => !a.startsWith('--')) ?? '../Picness-Valley');
const build = join(game, 'Builds/WebGL');
const out = resolve('public/play');
const GITHUB_LIMIT = 100 * 1024 * 1024;

const raw = zlib.gunzipSync(await readFile(join(build, 'Build/WebGL.data.gz')));
let data;
if (option('data')) {
	data = await readFile(option('data'));
	if (!zlib.brotliDecompressSync(data).equals(raw)) throw new Error('--data : ce fichier ne correspond pas à la build');
} else {
	const { BROTLI_PARAM_QUALITY, BROTLI_PARAM_LGWIN, BROTLI_PARAM_SIZE_HINT } = zlib.constants;
	const params = { [BROTLI_PARAM_QUALITY]: Number(option('quality') ?? 9), [BROTLI_PARAM_LGWIN]: 24, [BROTLI_PARAM_SIZE_HINT]: raw.length };
	data = zlib.brotliCompressSync(raw, { params });
}
console.log(`✓ données : ${(raw.length / 1048576).toFixed(1)} Mio, ${(data.length / 1048576).toFixed(1)} Mio en Brotli`);
if (data.length >= GITHUB_LIMIT) throw new Error('WebGL.data.br dépasse 100 Mio : GitHub refusera le push. Alléger la build ou héberger le jeu ailleurs (PLAY_URL).');

await rm(out, { recursive: true, force: true });
await cp(build, out, { recursive: true, filter: (source) => !source.endsWith('WebGL.data.gz') });
await writeFile(join(out, 'Build/WebGL.data.br'), data);

const page = join(out, 'index.html');
const html = await readFile(page, 'utf8');
if (!html.includes('/WebGL.data.gz')) throw new Error('index.html ne parle plus de WebGL.data.gz : adapter ce script');
await writeFile(page, html.replace('/WebGL.data.gz', '/WebGL.data.br'));

for (const file of ['Build/WebGL.data.br', 'Build/WebGL.wasm.gz', 'Build/WebGL.framework.js.gz']) {
	console.log('✓', file, `${((await stat(join(out, file))).size / 1048576).toFixed(1)} Mio`);
}
console.log('✓ version', html.match(/productVersion: "([^"]+)"/)?.[1], '→ la mettre dans GAME_VERSION (src/site.config.ts)');
