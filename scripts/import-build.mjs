// Copie la build navigateur du jeu (dépôt Picness-Valley, Builds/WebGL) dans public/play/ :
//   node scripts/import-build.mjs [chemin du dépôt du jeu] [--quality=11]
// Le fichier de données de Unity (WebGL.data.gz) dépasse la limite de 100 Mio par fichier de GitHub. Ses données sont
// donc coupées en morceaux de 64 Mio, chacun recompressé en Brotli (WebGL.<empreinte>.1.data.br, .2, .3…) ; vercel.json
// envoie l'en-tête qui va avec. Un petit script ajouté à index.html télécharge les morceaux en même temps et les donne
// au jeu comme un seul fichier (WebGL.<empreinte>.data), que Unity garde dans le cache du navigateur.
// Le code (WebGL.wasm.gz) est aussi recompressé en Brotli (WebGL.<empreinte>.wasm.br) : un tiers de moins à télécharger, le même code.
// Qualité 9 par défaut (environ une minute) ; 11 gagne encore 10 % mais prend quelques minutes : la prendre pour la mise en ligne.
import zlib from 'node:zlib';
import { createHash } from 'node:crypto';
import { promisify } from 'node:util';
import { cp, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';

const args = process.argv.slice(2);
const option = (name) => args.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const game = resolve(args.find((a) => !a.startsWith('--')) ?? '../Picness-Valley');
const build = join(game, 'Builds/WebGL');
const out = resolve('public/play');
const GITHUB_LIMIT = 100 * 1024 * 1024;
const SLICE = 64 * 1024 * 1024;
const mio = (bytes) => `${(bytes / 1048576).toFixed(1)} Mio`;

const raw = zlib.gunzipSync(await readFile(join(build, 'Build/WebGL.data.gz')));
const hash = createHash('sha256').update(raw).digest('hex').slice(0, 10);
const { BROTLI_PARAM_QUALITY, BROTLI_PARAM_LGWIN, BROTLI_PARAM_SIZE_HINT } = zlib.constants;
const brotli = promisify(zlib.brotliCompress);
const compress = (data) => brotli(data, {
	params: { [BROTLI_PARAM_QUALITY]: Number(option('quality') ?? 9), [BROTLI_PARAM_LGWIN]: 24, [BROTLI_PARAM_SIZE_HINT]: data.length },
});
const codeRaw = zlib.gunzipSync(await readFile(join(build, 'Build/WebGL.wasm.gz')));
const codeName = `WebGL.${createHash('sha256').update(codeRaw).digest('hex').slice(0, 10)}.wasm.br`;
const codeJob = compress(codeRaw);
const slices = [];
for (let start = 0; start < raw.length; start += SLICE) slices.push(raw.subarray(start, start + SLICE));
const parts = await Promise.all(slices.map(async (slice, i) => ({
	name: `WebGL.${hash}.${i + 1}.data.br`,
	data: await compress(slice),
})));
console.log(`✓ données : ${mio(raw.length)}, ${mio(parts.reduce((sum, p) => sum + p.data.length, 0))} en Brotli, ${parts.length} morceaux`);
// Everything is checked before the current build of the site is removed.
if (parts.some((p) => p.data.length >= GITHUB_LIMIT)) throw new Error('Un morceau dépasse 100 Mio : GitHub refusera le push. Baisser SLICE dans ce script.');
if (!Buffer.concat(parts.map((p) => zlib.brotliDecompressSync(p.data))).equals(raw)) throw new Error('Les morceaux ne redonnent pas les données de la build');
const code = await codeJob;
if (!zlib.brotliDecompressSync(code).equals(codeRaw)) throw new Error('Le code recompressé ne redonne pas celui de la build');

const html = await readFile(join(build, 'index.html'), 'utf8');
const DATA_URL = 'dataUrl: buildUrl + "/WebGL.data.gz",';
const CODE_URL = 'codeUrl: buildUrl + "/WebGL.wasm.gz",';
if (html.split(DATA_URL).length !== 2 || html.split(CODE_URL).length !== 2 || !html.includes('<head>')) throw new Error('index.html ne déclare plus dataUrl ou codeUrl comme prévu : adapter ce script');

// Runs before the loader of Unity: a request for the whole data file gets the parts, read in order as one answer.
// Its size is the uncompressed one, so the loading gauge moves with what has really been read.
const joiner = `
    <script>
      // Added by scripts/import-build.mjs of the website: the data file is stored in several parts.
      (function () {
        const DATA = "Build/WebGL.${hash}.data";
        const PARTS = ${JSON.stringify(parts.map((p) => `Build/${p.name}`))};
        const SIZE = ${raw.length};
        const fetchFile = window.fetch.bind(window);
        const whole = new URL(DATA, document.baseURI).href;
        window.fetch = function (input, init) {
          const url = typeof input === "string" ? input : input.url;
          if (new URL(url, document.baseURI).href !== whole)
            return fetchFile(input, init);
          return Promise.all(PARTS.map((part) => fetchFile(part).then((answer) => {
            if (!answer.ok)
              throw new Error(part + ": " + answer.status);
            return answer.body.getReader();
          }))).then((readers) => {
            let current = 0;
            const body = new ReadableStream({
              async pull(controller) {
                while (current < readers.length) {
                  const { done, value } = await readers[current].read();
                  if (!done)
                    return controller.enqueue(value);
                  current++;
                }
                controller.close();
              },
              cancel(reason) {
                readers.forEach((reader) => reader.cancel(reason).catch(() => {}));
              },
            });
            return new Response(body, { headers: { "Content-Type": "application/octet-stream", "Content-Length": String(SIZE) } });
          });
        };
      })();
    </script>`;
const page = html
	.replace('<head>', () => `<head>${joiner}`)
	.replace(CODE_URL, () => `codeUrl: buildUrl + "/${codeName}",`)
	// The name changes with the content: once in the browser's cache, the file never needs to be checked again.
	.replace(DATA_URL, () => `dataUrl: buildUrl + "/WebGL.${hash}.data",\n        cacheControl: (url) => url.endsWith("/WebGL.${hash}.data") ? "immutable" : "no-store",`);

await rm(out, { recursive: true, force: true });
await cp(build, out, { recursive: true, filter: (source) => !source.endsWith('WebGL.data.gz') && !source.endsWith('WebGL.wasm.gz') });
for (const part of parts) await writeFile(join(out, 'Build', part.name), part.data);
await writeFile(join(out, 'Build', codeName), code);
await writeFile(join(out, 'index.html'), page);

for (const file of [...parts.map((p) => p.name), codeName, 'WebGL.framework.js.gz']) {
	console.log('✓', `Build/${file}`, mio((await stat(join(out, 'Build', file))).size));
}
console.log('✓ version', html.match(/productVersion: "([^"]+)"/)?.[1], '→ la mettre dans GAME_VERSION (src/site.config.ts)');
