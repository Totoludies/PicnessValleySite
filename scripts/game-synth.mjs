// Sons fabriqués par le jeu mais absents de la banque exportée (ArtSource/Sounds/Bank) : mêmes recettes que
// TownSoundBank.cs et TownSoundBankWorld.cs du dépôt du jeu, réécrites en JavaScript. Utilisé par import-sounds.mjs
// seulement quand le fichier de la banque manque : après le menu Unity « Picness Valley > Sons > Exporter la banque
// de sons », c'est le vrai fichier qui est pris.
const RATE = 44100;
const TAU = Math.PI * 2;

/** System.Random of .NET with a seed (Knuth's subtractive generator): the same noise as the game. */
class NetRandom {
	constructor(seed) {
		const MBIG = 2147483647;
		const array = new Int32Array(56);
		let mj = 161803398 - Math.abs(seed);
		array[55] = mj;
		let mk = 1;
		for (let i = 1; i < 55; i++) {
			const ii = (21 * i) % 55;
			array[ii] = mk;
			mk = mj - mk;
			if (mk < 0) mk += MBIG;
			mj = array[ii];
		}
		for (let k = 1; k < 5; k++) {
			for (let i = 1; i < 56; i++) {
				array[i] -= array[1 + ((i + 30) % 55)];
				if (array[i] < 0) array[i] += MBIG;
			}
		}
		this.array = array;
		this.next = 0;
		this.nextP = 21;
	}

	/** Noise between -1 and 1, as TownWeatherSounds.Next. */
	noise() {
		const MBIG = 2147483647;
		if (++this.next >= 56) this.next = 1;
		if (++this.nextP >= 56) this.nextP = 1;
		let value = this.array[this.next] - this.array[this.nextP];
		if (value === MBIG) value--;
		if (value < 0) value += MBIG;
		this.array[this.next] = value;
		return (value / MBIG) * 2 - 1;
	}
}

const buffer = (seconds) => new Float32Array(Math.floor(seconds * RATE));
const frequency = (note) => 440 * 2 ** ((note - 69) / 12);

function mallet(out, start, freq, amplitude, decay) {
	const begin = Math.floor(start * RATE);
	const length = Math.floor(decay * 6 * RATE);
	for (let i = 0; i < length && begin + i < out.length; i++) {
		const t = i / RATE;
		const rise = Math.min(1, i / (RATE * 0.002));
		out[begin + i] +=
			(Math.sin(TAU * freq * t) * Math.exp(-t / decay) +
				0.25 * Math.sin(TAU * freq * 2 * t) * Math.exp(-t / (decay * 0.5)) +
				0.35 * Math.sin(TAU * freq * 3.93 * t) * Math.exp(-t / (decay * 0.12))) *
			rise * amplitude;
	}
}

function bell(out, start, freq, amplitude, decay) {
	const ratios = [1, 2.01, 2.76, 4.07, 5.43];
	const levels = [1, 0.5, 0.35, 0.18, 0.1];
	const begin = Math.floor(start * RATE);
	const length = Math.floor(decay * 5 * RATE);
	for (let i = 0; i < length && begin + i < out.length; i++) {
		const t = i / RATE;
		const rise = Math.min(1, i / (RATE * 0.001));
		let value = 0;
		for (let p = 0; p < ratios.length; p++) value += levels[p] * Math.sin(TAU * freq * ratios[p] * t) * Math.exp((-t * (1 + p * 0.9)) / decay);
		out[begin + i] += value * rise * amplitude * 0.5;
	}
}

function knock(out, start, freq, amplitude, seed, decay) {
	const random = new NetRandom(seed);
	const begin = Math.floor(start * RATE);
	const length = Math.floor(decay * 7 * RATE);
	let phase = 0;
	let noise = 0;
	for (let i = 0; i < length && begin + i < out.length; i++) {
		const t = i / RATE;
		phase += (TAU * freq * (1 + 0.35 * Math.exp(-t / 0.006))) / RATE;
		noise += 0.35 * (random.noise() - noise);
		out[begin + i] += (Math.sin(phase) * Math.exp(-t / decay) + 0.8 * noise * Math.exp(-t / (decay * 0.25))) * amplitude;
	}
}

function noiseBurst(out, start, freq, resonance, amplitude, seed, attack, decay) {
	const random = new NetRandom(seed);
	const begin = Math.floor(start * RATE);
	const length = Math.floor((attack + decay * 6) * RATE);
	const attackSamples = Math.max(1, attack * RATE);
	const f = 2 * Math.sin((Math.PI * Math.min(freq, RATE / 6)) / RATE);
	const q = 1 / Math.max(0.5, resonance);
	let low = 0;
	let band = 0;
	for (let i = 0; i < length && begin + i < out.length; i++) {
		const t = i / RATE;
		const envelope = i < attackSamples ? i / attackSamples : Math.exp(-(t - attack) / decay);
		low += f * band;
		band += f * (random.noise() - low - q * band);
		out[begin + i] += band * q * envelope * amplitude;
	}
}

function room(out, mix) {
	const delays = [0.031, 0.047, 0.071].map((s) => Math.floor(s * RATE));
	const wet = new Float32Array(out.length);
	for (const delay of delays) {
		const line = new Float32Array(out.length);
		let damp = 0;
		for (let i = 0; i < out.length; i++) {
			damp += 0.4 * ((i >= delay ? line[i - delay] : 0) - damp);
			line[i] = out[i] + damp * 0.55;
			wet[i] += damp;
		}
	}
	for (let i = 0; i < out.length; i++) out[i] += (wet[i] * mix) / delays.length;
}

function normalize(out, peak) {
	let max = 0.0001;
	for (const sample of out) max = Math.max(max, Math.abs(sample));
	for (let i = 0; i < out.length; i++) out[i] *= peak / max;
}

/** Last milliseconds faded out and peak at 0.85, as TownSoundSynth.ToClip. */
function finish(out) {
	const fade = Math.min(out.length, RATE / 100);
	for (let i = 0; i < fade; i++) out[out.length - 1 - i] *= i / fade;
	normalize(out, 0.85);
	return { rate: RATE, channels: [Int16Array.from(out, (v) => Math.round(Math.max(-1, Math.min(1, v)) * 32767))], seconds: out.length / RATE };
}

/** New building in the construction menu (TownSoundBank.makeUnlock, ADR 0419 of the game). */
function unlock() {
	const [C4, C5, E5, G5, A5, C6, D6, E6, G6] = [60, 72, 76, 79, 81, 84, 86, 88, 91];
	const notes = [E5, G5, A5, C6, D6, E6, G6];
	const out = buffer(2.4);
	notes.forEach((note, i) => bell(out, i * 0.05, frequency(note), 0.22 + 0.03 * i, 0.35));
	const end = notes.length * 0.05 + 0.06;
	for (const note of [C6, E6, G6]) bell(out, end, frequency(note), 0.35, 1.1);
	mallet(out, end, frequency(C5), 0.45, 0.5);
	mallet(out, end, frequency(C4), 0.4, 0.8);
	room(out, 0.45);
	return finish(out);
}

/** Club of a bandit on a villager (TownSoundBankWorld.makeClubHit, ADR 0429 of the game). */
function clubHit(variant) {
	const seed = 2500 + variant * 10;
	const out = buffer(0.4);
	noiseBurst(out, 0, 900 + 120 * variant, 0.8, 0.25, seed, 0.03, 0.03);
	knock(out, 0.05, 95 + 8 * variant, 1, seed + 1, 0.07);
	noiseBurst(out, 0.05, 420, 1, 0.8, seed + 2, 0.001, 0.03);
	knock(out, 0.052, 340 + 30 * variant, 0.4, seed + 3, 0.03);
	noiseBurst(out, 0.05, 2200, 1.5, 0.2, seed + 4, 0.0004, 0.006);
	normalize(out, 1);
	for (let i = 0; i < out.length; i++) out[i] = Math.tanh(2 * out[i]);
	return finish(out);
}

/** Sounds by id, every variant, in the form readWav of import-sounds.mjs returns. */
export const GAME_SYNTH = {
	Unlock: () => [unlock()],
	ClubHit: () => [0, 1, 2].map(clubHit),
};
