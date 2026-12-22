// Copie les sons et les musiques du jeu (dépôt Picness-Valley, à côté de ce dépôt) vers le site,
// pour la page Sons et musique du wiki. Relançable sans risque :
//   node scripts/import-sounds.mjs [chemin du dépôt du jeu]
// - musiques : Assets/StreamingAssets/Music/*.mp3, copiées telles quelles ;
// - vrais enregistrements : Assets/PicnessValley/Resources/Sounds/<Id>/*.wav (encodés) ou *.mp3 (copiés tels quels) ;
// - sons de fichiers des tâches : Assets/PicnessValley/Art/Sounds/*.wav ;
// - sons fabriqués par le jeu : ArtSource/Sounds/Bank/ (et Weather/), écrits par le menu Unity
//   « Picness Valley > Sons > Exporter la banque de sons » : le relancer avant ce script après un changement de son ;
//   un son de game-synth.mjs absent de la banque y est refabriqué ;
// - voix de Zebor : Resources/Sounds/Zebor/*.wav, un fichier par phrase qui garde son nom (public/sounds/zebor/) :
//   src/data/zebor.json donne le texte et l'occasion de chacun.
// Les .wav sont encodés en MP3 (lamejs). La liste de ce qui a été copié va dans src/data/sounds.json.
import { createRequire } from 'node:module';
import vm from 'node:vm';
import { mkdir, readdir, readFile, writeFile, copyFile, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { GAME_SYNTH } from './game-synth.mjs';

// lamejs 1.2.1 cannot be required file by file (known "MPEGMode is not defined" bug): its single-file build
// lame.all.js is run in its own context, which defines the lamejs object.
const require = createRequire(import.meta.url);
const lameContext = vm.createContext({});
vm.runInContext(await readFile(require.resolve('lamejs/lame.all.js'), 'utf8'), lameContext);
const { lamejs } = lameContext;

const game = resolve(process.argv[2] ?? '../Picness-Valley');
const out = resolve('public/sounds');
const manifest = {};

/** Sounds of the bank replaced in the game by real recordings (Resources/Sounds/<Id>), or no longer played. */
const SKIPPED_BANK = new Set(['Axe', 'Pickaxe', 'Birth', 'Kiss', 'TreeFall', 'BirdCall', 'Coit', 'River', 'Thunder', 'Owl', 'Voice', 'UiHover']);
/** Task sounds of Art/Sounds still heard in the game (the others are replaced by the bank). */
const TASK_SOUNDS = { TownBirds: 'Birds', TownBush: 'Bush', TownChop: 'Chop', TownDig: 'Dig', TownShovel: 'Field' };

function readWav(buffer) {
	if (buffer.toString('ascii', 0, 4) !== 'RIFF' || buffer.toString('ascii', 8, 12) !== 'WAVE') throw new Error('not a wav file');
	let offset = 12;
	let format, channels, rate, bits, data;
	while (offset + 8 <= buffer.length) {
		const id = buffer.toString('ascii', offset, offset + 4);
		const size = buffer.readUInt32LE(offset + 4);
		const body = offset + 8;
		if (id === 'fmt ') {
			format = buffer.readUInt16LE(body);
			channels = buffer.readUInt16LE(body + 2);
			rate = buffer.readUInt32LE(body + 4);
			bits = buffer.readUInt16LE(body + 14);
			if (format === 0xfffe) format = buffer.readUInt16LE(body + 24);
		} else if (id === 'data') {
			data = buffer.subarray(body, Math.min(body + size, buffer.length));
		}
		offset = body + size + (size % 2);
	}
	const bytes = bits / 8;
	const frames = Math.floor(data.length / (bytes * channels));
	const read = (i) => {
		const p = i * bytes;
		if (format === 3) return bits === 64 ? data.readDoubleLE(p) : data.readFloatLE(p);
		if (bits === 8) return (data.readUInt8(p) - 128) / 128;
		if (bits === 16) return data.readInt16LE(p) / 32768;
		if (bits === 24) return data.readIntLE(p, 3) / 8388608;
		return data.readInt32LE(p) / 2147483648;
	};
	const out = Array.from({ length: Math.min(channels, 2) }, () => new Int16Array(frames));
	for (let f = 0; f < frames; f++) {
		for (let c = 0; c < out.length; c++) {
			const v = Math.max(-1, Math.min(1, read(f * channels + c)));
			out[c][f] = Math.round(v * 32767);
		}
	}
	return { rate, channels: out, seconds: frames / rate };
}

function encodeMp3({ rate, channels }) {
	const stereo = channels.length === 2;
	const encoder = new lamejs.Mp3Encoder(channels.length, rate, stereo ? 128 : 96);
	const chunks = [];
	const block = 1152;
	for (let i = 0; i < channels[0].length; i += block) {
		const left = channels[0].subarray(i, i + block);
		const mp3 = stereo ? encoder.encodeBuffer(left, channels[1].subarray(i, i + block)) : encoder.encodeBuffer(left);
		if (mp3.length) chunks.push(Buffer.from(mp3));
	}
	const end = encoder.flush();
	if (end.length) chunks.push(Buffer.from(end));
	return Buffer.concat(chunks);
}

/** Encodes one wav and adds it to the manifest under its sound id (several files = variants). */
async function addWav(group, id, source) {
	await addSound(group, id, readWav(await readFile(source)));
}

async function addSound(group, id, wav) {
	const name = `${id}${(manifest[group]?.[id]?.length ?? 0) + 1}.mp3`.replace(/[^A-Za-z0-9.]/g, '');
	await mkdir(join(out, group), { recursive: true });
	await writeFile(join(out, group, name), encodeMp3(wav));
	((manifest[group] ??= {})[id] ??= []).push({ file: `/sounds/${group}/${name}`, seconds: Math.round(wav.seconds * 10) / 10 });
	console.log('✓', group, name);
}

async function wavs(folder) {
	if (!existsSync(folder)) return [];
	return (await readdir(folder)).filter((f) => f.toLowerCase().endsWith('.wav')).sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
}

await rm(out, { recursive: true, force: true });

// Music, copied as is.
const music = join(game, 'Assets/StreamingAssets/Music');
await mkdir(join(out, 'music'), { recursive: true });
for (const file of (await readdir(music)).filter((f) => f.endsWith('.mp3')).sort()) {
	const id = basename(file, '.mp3').replace(/^TownMusic/, '');
	await copyFile(join(music, file), join(out, 'music', `${id}.mp3`));
	((manifest.music ??= {})[id] ??= []).push({ file: `/sounds/music/${id}.mp3` });
	console.log('✓ music', id);
}

// Real recordings, one folder per sound id.
const recordings = join(game, 'Assets/PicnessValley/Resources/Sounds');
for (const id of (await readdir(recordings, { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => d.name).sort()) {
	if (id === 'Zebor') {
		await mkdir(join(out, 'zebor'), { recursive: true });
		for (const file of await wavs(join(recordings, id))) {
			const clip = basename(file, '.wav').replace(/^TownZebor/, '');
			const wav = readWav(await readFile(join(recordings, id, file)));
			await writeFile(join(out, 'zebor', `${clip}.mp3`), encodeMp3(wav));
			(manifest.zebor ??= {})[clip] = [{ file: `/sounds/zebor/${clip}.mp3`, seconds: Math.round(wav.seconds * 10) / 10 }];
			console.log('✓ zebor', clip);
		}
		continue;
	}
	for (const file of await wavs(join(recordings, id))) await addWav('recorded', id, join(recordings, id, file));
	for (const file of (await readdir(join(recordings, id))).filter((f) => f.toLowerCase().endsWith('.mp3')).sort()) {
		const name = `${id}${(manifest.recorded?.[id]?.length ?? 0) + 1}.mp3`;
		await mkdir(join(out, 'recorded'), { recursive: true });
		await copyFile(join(recordings, id, file), join(out, 'recorded', name));
		((manifest.recorded ??= {})[id] ??= []).push({ file: `/sounds/recorded/${name}` });
		console.log('✓ recorded', name);
	}
}

// Task sounds still in use.
const tasks = join(game, 'Assets/PicnessValley/Art/Sounds');
for (const [file, id] of Object.entries(TASK_SOUNDS)) {
	if (existsSync(join(tasks, `${file}.wav`))) await addWav('files', id, join(tasks, `${file}.wav`));
}

// Sounds made by the game, exported from Unity.
const bank = join(game, 'ArtSource/Sounds/Bank');
for (const file of await wavs(bank)) {
	const id = basename(file, '.wav').replace(/_\d+$/, '');
	// A sound with a real recording is never heard from the bank, even when the export holds both.
	if (!SKIPPED_BANK.has(id) && !manifest.recorded?.[id]) await addWav('bank', id, join(bank, file));
}
for (const [id, make] of Object.entries(GAME_SYNTH)) {
	if (manifest.bank?.[id] || manifest.recorded?.[id]) continue;
	for (const wav of make()) await addSound('bank', id, wav);
}
for (const file of await wavs(join(bank, 'Weather'))) {
	await addWav('weather', basename(file, '.wav').replace(/_\d+$/, ''), join(bank, 'Weather', file));
}

await mkdir('src/data', { recursive: true });
await writeFile('src/data/sounds.json', JSON.stringify(manifest, null, '\t') + '\n');
console.log('✓ src/data/sounds.json');
