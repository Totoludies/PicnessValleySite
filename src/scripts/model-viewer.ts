// Lecteur 3D du Picness Wiki : affiche un modèle du jeu (GLB exporté de Blender),
// en rendu cartoon (aplats + contour), avec rotation à la souris et menu déroulant des animations.
import * as THREE from 'three';
import { GLTFLoader, type GLTF } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { OutlineEffect } from 'three/addons/effects/OutlineEffect.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

/** Clips joués une seule fois (le personnage reste sur la dernière pose). */
const ONCE_CLIPS = new Set(['Death', 'TakeOff', 'Land', 'Crash', 'Collapse', 'Dive']);
/** Ordre des animations dans le menu ; les clips inconnus suivent, par ordre alphabétique. */
const CLIP_ORDER = ['Idle', 'Walk', 'Run', 'Carry', 'Push', 'Work', 'Hammer', 'HammerGround', 'Chop', 'Fell', 'Split', 'Mine', 'Dig', 'Uproot', 'Rake', 'Forage', 'Pick', 'Plant', 'PlantTree', 'TakeTool', 'Pave', 'Kiss', 'Sit', 'SitBench', 'WarmHands', 'SleepGround', 'Cheer', 'NetSwing', 'Splash', 'Kick', 'PatSnow', 'Throw', 'DecorateFir', 'UndecorateFir', 'Pray', 'Clap', 'Sermon', 'Nod', 'BurnRun', 'Dive', 'BanditIdle', 'BanditWalk', 'BanditRun', 'BanditAttack', 'DeerIdle', 'DeerGraze', 'DeerWalk', 'DeerRun', 'Death', 'Sleep', 'EatNibble', 'EatTear', 'EatCrush', 'TakeOff', 'Fly', 'Land', 'Struck', 'Fall', 'Crash', 'Collapse'];
/** Matériaux sans contour (feuilles fines : le contour de la face arrière traverserait la face avant). */
const NO_OUTLINE = new Set(['TownToonDragonWing']);
/** Villager growth, as in the game (TownWalker, ADR 0133): 1/3 of the adult size at birth, adult after 8 of the 12 days of a year (TownWalker.ADULT_DAYS). */
const BIRTH_SIZE = 1 / 3;
const YEAR_DAYS = 12;
const ADULT_YEARS = 8 / YEAR_DAYS;
/** A child takes quicker steps (1 / growth), capped like the game's MAX_STEP_SPEED. */
const MAX_STEP_SPEED = 2.5;
const STEP_CLIPS = new Set(['Walk', 'Carry']);
/** Hair and iris are a light gray in the model: the game multiplies them by colour / TINT_GRAY (ADR 0135). */
const TINT_GRAY = 0.85;
/** Hairstyle meshes of a villager: WalkerBlueHair1..4 (ADR 0136), only the chosen one is shown. */
const HAIRSTYLE = /Hair(\d+)$/;

function growth(years: number): number {
	return BIRTH_SIZE + (1 - BIRTH_SIZE) * Math.min(Math.max(years / ADULT_YEARS, 0), 1);
}

type Labels = Record<string, string>;

const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const cache = new Map<string, Promise<GLTF>>();

function load(src: string): Promise<GLTF> {
	let p = cache.get(src);
	if (!p) {
		p = loader.loadAsync(src);
		cache.set(src, p);
	}
	return p;
}

let gradient: THREE.DataTexture | null = null;
function toonGradient(): THREE.DataTexture {
	if (!gradient) {
		// Three flat light bands, like the game's toon shader.
		const tones = new Uint8Array([150, 205, 255]);
		gradient = new THREE.DataTexture(tones, tones.length, 1, THREE.RedFormat);
		gradient.minFilter = gradient.magFilter = THREE.NearestFilter;
		gradient.needsUpdate = true;
	}
	return gradient;
}

function toToon(root: THREE.Object3D) {
	root.traverse((o) => {
		const mesh = o as THREE.Mesh;
		if (!mesh.isMesh) return;
		mesh.castShadow = true;
		mesh.receiveShadow = true;
		// Bones move the skinned meshes: their bounding box must follow.
		mesh.frustumCulled = false;
		const convert = (m: THREE.Material) => {
			const src = m as THREE.MeshStandardMaterial;
			const toon = new THREE.MeshToonMaterial({
				name: src.name,
				color: src.color ?? new THREE.Color(1, 1, 1),
				map: src.map ?? null,
				vertexColors: !!mesh.geometry.attributes.color,
				gradientMap: toonGradient(),
				side: src.side,
				transparent: src.transparent,
				alphaTest: src.alphaTest,
			});
			if (NO_OUTLINE.has(src.name)) toon.userData.outlineParameters = { visible: false };
			return toon;
		};
		mesh.material = Array.isArray(mesh.material) ? mesh.material.map(convert) : convert(mesh.material);
	});
}

/** A WebGL context (its canvas is renderer.domElement) and the outline drawn with it. */
interface Screen3D {
	renderer: THREE.WebGLRenderer;
	effect: OutlineEffect;
}

/**
 * Contexts given back by the viewers that left the window. A browser closes the oldest contexts of a page beyond
 * a limit (16 in Chrome, fewer on a phone), which left the first viewers blank: only the viewers near the window
 * hold one. They are reused rather than closed, to keep their compiled shaders.
 */
const freeScreens: Screen3D[] = [];

function takeScreen(): Screen3D {
	for (let s = freeScreens.pop(); s; s = freeScreens.pop()) {
		if (!s.renderer.getContext().isContextLost()) return s;
		s.renderer.dispose();
	}
	const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
	renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
	renderer.outputColorSpace = THREE.SRGBColorSpace;
	renderer.shadowMap.enabled = true;
	renderer.shadowMap.type = THREE.PCFSoftShadowMap;
	return { renderer, effect: new OutlineEffect(renderer, { defaultThickness: 0.0035, defaultColor: [0.17, 0.11, 0.08] }) };
}

/** Frees the graphics memory of a model: three.js sends it again when it is next drawn. The materials keep their shaders. */
function freeMemory(root: THREE.Object3D) {
	root.traverse((o) => {
		const mesh = o as THREE.SkinnedMesh;
		if (!mesh.isMesh) return;
		mesh.geometry.dispose();
		mesh.skeleton?.dispose();
		for (const m of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) (m as THREE.MeshToonMaterial).map?.dispose();
	});
}

class Viewer {
	private el: HTMLElement;
	private stage: HTMLElement;
	private labels: Labels;
	/** Only while the viewer is near the window. Everything else (model, camera, choices) stays here when it leaves. */
	private screen: Screen3D | null = null;
	private scene = new THREE.Scene();
	private camera = new THREE.PerspectiveCamera(32, 1, 0.05, 2000);
	private controls: OrbitControls;
	private clock = new THREE.Clock();
	private model: THREE.Object3D | null = null;
	private mixer: THREE.AnimationMixer | null = null;
	private action: THREE.AnimationAction | null = null;
	private clips: THREE.AnimationClip[] = [];
	private clipList: HTMLSelectElement;
	private sun: THREE.DirectionalLight;
	private ground: THREE.Mesh;
	/** URL of the model shown or loading ('' after an error, to try again at the next approach). */
	private src = '';
	private token = 0;
	private home = { pos: new THREE.Vector3(), target: new THREE.Vector3() };
	/** Position of the model on the ground at adult size (scaled with the age). */
	private offset = new THREE.Vector3();
	private growth = 1;
	/** Chosen sRGB colour per material part ('Hair', 'Eyes'). */
	private tints = new Map<string, number[]>();
	/** Chosen hairstyle number (1 = the first one of each sex). */
	private hairstyle = 1;

	constructor(el: HTMLElement) {
		this.el = el;
		this.stage = el.querySelector('.pv-model__stage')!;
		this.labels = JSON.parse(el.dataset.labels ?? '{}');
		this.clipList = el.querySelector<HTMLSelectElement>('[data-clips]')!;

		this.scene.add(new THREE.HemisphereLight(0xfff6e0, 0x8a7a5a, 1.6));
		this.sun = new THREE.DirectionalLight(0xfff1d6, 2.2);
		this.sun.castShadow = true;
		this.sun.shadow.mapSize.set(1024, 1024);
		this.sun.shadow.bias = -0.0005;
		this.scene.add(this.sun, this.sun.target);

		this.ground = new THREE.Mesh(new THREE.CircleGeometry(1, 48), new THREE.ShadowMaterial({ opacity: 0.22 }));
		this.ground.rotation.x = -Math.PI / 2;
		this.ground.receiveShadow = true;
		this.scene.add(this.ground);

		this.controls = new OrbitControls(this.camera, null);
		this.controls.enableDamping = true;
		this.controls.enablePan = false;
		this.controls.autoRotate = true;
		this.controls.autoRotateSpeed = 1.4;
		this.controls.maxPolarAngle = Math.PI * 0.53;
		this.controls.addEventListener('start', () => this.setAutoRotate(false));

		new ResizeObserver(() => this.resize()).observe(this.stage);
		new IntersectionObserver(
			// A fast scroll can report several crossings at once: the last one is the current state.
			(entries) => (entries[entries.length - 1].isIntersecting ? this.enter() : this.leave()),
			{ rootMargin: '200px' },
		).observe(el);

		// Two independent choices (variant, then toggle): each group keeps one pressed button.
		for (const key of ['variant', 'suffix']) {
			el.querySelectorAll<HTMLButtonElement>(`[data-${key}]`).forEach((b) =>
				b.addEventListener('click', () => {
					el.querySelectorAll(`[data-${key}]`).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
					this.show(this.currentVariant());
				}),
			);
		}
		el.querySelector<HTMLButtonElement>('[data-rotate]')?.addEventListener('click', () =>
			this.setAutoRotate(!this.controls.autoRotate),
		);
		el.querySelector<HTMLButtonElement>('[data-reset]')?.addEventListener('click', () => this.resetView());
		this.clipList.addEventListener('change', () => this.playChosen());
		// The list says nothing when the same animation is chosen again: this button replays it (death, take-off…).
		el.querySelector<HTMLButtonElement>('[data-replay]')?.addEventListener('click', () => this.playChosen());
		el.querySelectorAll<HTMLButtonElement>('[data-style]').forEach((b) =>
			b.addEventListener('click', () => {
				this.hairstyle = Number(b.dataset.style);
				el.querySelectorAll<HTMLElement>('[data-style]').forEach((x) =>
					x.setAttribute('aria-pressed', String(Number(x.dataset.style) === this.hairstyle)),
				);
				this.applyHairstyle();
			}),
		);
		el.querySelectorAll<HTMLButtonElement>('[data-part]').forEach((b) => {
			const part = b.dataset.part!;
			const pick = () => {
				this.tints.set(part, b.dataset.tint!.split(',').map(Number));
				this.applyTints();
			};
			if (b.getAttribute('aria-pressed') === 'true') pick();
			b.addEventListener('click', () => {
				el.querySelectorAll(`[data-part="${part}"]`).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
				pick();
			});
		});
		const age = el.querySelector<HTMLInputElement>('[data-age]');
		if (age) {
			const update = () => this.setAge(Number(age.value));
			age.addEventListener('input', update);
			update();
		}
	}

	/** Near the window: takes a WebGL context and draws. */
	private enter() {
		if (this.screen) return;
		try {
			this.screen = takeScreen();
		} catch {
			this.el.classList.add('is-error');
			return;
		}
		const { renderer, effect } = this.screen;
		this.stage.prepend(renderer.domElement);
		this.controls.connect(renderer.domElement);
		this.resize();
		if (this.src !== this.currentVariant()) this.show(this.currentVariant());
		renderer.setAnimationLoop(() => this.frame(effect));
	}

	/** Far from the window: gives the context back for another viewer, and frees the graphics memory. */
	private leave() {
		if (!this.screen) return;
		const { renderer } = this.screen;
		renderer.setAnimationLoop(null);
		this.controls.disconnect();
		// Otherwise the next connect() would disconnect this canvas again, maybe from under another viewer.
		this.controls.domElement = null;
		renderer.domElement.style.cursor = '';
		renderer.domElement.remove();
		freeMemory(this.scene);
		this.sun.shadow.dispose();
		this.sun.shadow.map = null;
		freeScreens.push(this.screen);
		this.screen = null;
	}

	private setAge(years: number) {
		const text = JSON.parse(this.el.dataset.ageText ?? '{}') as { years: string[]; days: string[]; lang: string; child: string };
		// Under a year, the age is given in days.
		const isBaby = years < 1;
		const whole = Math.floor((isBaby ? years * YEAR_DAYS : years) + 1e-6);
		const isOne = whole === 1 || (whole === 0 && text.lang === 'fr');
		this.growth = growth(years);
		let label = (isBaby ? text.days : text.years)[isOne ? 0 : 1].replace('{0}', String(whole));
		if (this.growth < 1) label += ` (${text.child.replace('{0}', String(Math.round(this.growth * 100)))})`;
		const out = this.el.querySelector('[data-age-value]');
		if (out) out.textContent = label;
		this.applyGrowth();
	}

	/** Shows the hairstyle buttons of the chosen sex, and only the chosen hairstyle mesh. */
	private applyHairstyle() {
		const suffix = this.el.querySelector<HTMLElement>('[data-suffix][aria-pressed="true"]')?.dataset.suffix ?? '';
		this.el.querySelectorAll<HTMLElement>('[data-style]').forEach((b) => (b.hidden = b.dataset.styleSet !== suffix));
		this.model?.traverse((o) => {
			const match = HAIRSTYLE.exec(o.name);
			if (match) o.visible = Number(match[1]) === this.hairstyle;
		});
	}

	/** Tints the materials named after a part (hair, eyes) with the chosen colour. */
	private applyTints() {
		if (!this.model || !this.tints.size) return;
		this.model.traverse((o) => {
			const mesh = o as THREE.Mesh;
			if (!mesh.isMesh) return;
			for (const m of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) {
				for (const [part, c] of this.tints) {
					if (m.name.includes(part)) {
						(m as THREE.MeshToonMaterial).color.setRGB(
							c[0] / TINT_GRAY,
							c[1] / TINT_GRAY,
							c[2] / TINT_GRAY,
							THREE.SRGBColorSpace,
						);
					}
				}
			}
		});
	}

	/** Scales the model around its feet and speeds up the steps of a child. */
	private applyGrowth() {
		if (this.model) {
			this.model.scale.setScalar(this.growth);
			this.model.position.copy(this.offset).multiplyScalar(this.growth);
		}
		if (this.action) this.action.timeScale = this.stepSpeed(this.action.getClip());
	}

	private stepSpeed(clip: THREE.AnimationClip): number {
		return STEP_CLIPS.has(clip.name) ? Math.min(1 / this.growth, MAX_STEP_SPEED) : 1;
	}

	/** URL of the model chosen by the pressed variant and toggle buttons. */
	private currentVariant(): string {
		const pressed = (key: string) =>
			this.el.querySelector<HTMLElement>(`[data-${key}][aria-pressed="true"]`)?.dataset[key];
		const base = pressed('variant') ?? this.el.dataset.base;
		if (!base) return this.el.dataset.src!;
		return `/models/${base}${pressed('suffix') ?? ''}.glb`;
	}

	private setAutoRotate(on: boolean) {
		this.controls.autoRotate = on;
		this.el.querySelector('[data-rotate]')?.setAttribute('aria-pressed', String(on));
	}

	private resize() {
		const w = this.stage.clientWidth;
		const h = this.stage.clientHeight;
		if (!w || !h) return;
		this.screen?.renderer.setSize(w, h, false);
		this.camera.aspect = w / h;
		this.camera.updateProjectionMatrix();
	}

	private async show(src: string) {
		// Without a context, enter() shows the chosen model at the next approach.
		if (!this.screen) return;
		const token = ++this.token;
		this.src = src;
		this.el.classList.add('is-loading');
		this.el.classList.remove('is-error');
		// The old list drives the old model: lock it until the new one is ready (it keeps its place on the page).
		this.clipList.disabled = true;
		let gltf: GLTF;
		try {
			gltf = await load(src);
		} catch {
			if (token !== this.token) return;
			this.src = '';
			this.el.classList.remove('is-loading');
			this.el.classList.add('is-error');
			return;
		}
		if (token !== this.token) return;
		this.el.classList.remove('is-loading');

		if (this.model) {
			this.scene.remove(this.model);
			freeMemory(this.model);
		}
		this.mixer?.stopAllAction();
		const model = gltf.scene;
		if (!model.userData.pvToon) {
			toToon(model);
			model.userData.pvToon = true;
		}
		model.position.set(0, 0, 0);
		model.scale.setScalar(1);

		this.clips = [...gltf.animations].sort((a, b) => {
			const ia = CLIP_ORDER.indexOf(a.name);
			const ib = CLIP_ORDER.indexOf(b.name);
			return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || a.name.localeCompare(b.name);
		});
		this.mixer = this.clips.length ? new THREE.AnimationMixer(model) : null;
		this.action = null;
		this.fillClipList();
		// Pose the model on its first clip before measuring it (the bind pose can be much wider).
		if (this.clips.length) {
			this.play(this.clips.find((c) => c.name === 'Idle') ?? this.clips[0]);
			this.mixer!.update(0);
		}
		model.updateMatrixWorld(true);
		const box = new THREE.Box3().setFromObject(model, true);
		const size = box.getSize(new THREE.Vector3());
		const center = box.getCenter(new THREE.Vector3());
		this.offset.set(-center.x, -box.min.y, -center.z);
		this.scene.add(model);
		this.model = model;
		this.applyGrowth();
		this.applyTints();
		this.applyHairstyle();

		const radius = Math.max(size.x, size.y, size.z) * 0.5;
		const height = size.y;
		this.ground.scale.setScalar(Math.max(size.x, size.z) * 0.85);
		this.sun.position.set(radius * 2.2, radius * 4, radius * 2.6);
		this.sun.target.position.set(0, 0, 0);
		const cam = this.sun.shadow.camera as THREE.OrthographicCamera;
		const r = radius * 2;
		Object.assign(cam, { left: -r, right: r, top: r, bottom: -r, near: 0.1, far: radius * 12 });
		cam.updateProjectionMatrix();

		const fov = THREE.MathUtils.degToRad(this.camera.fov);
		// The second distance keeps tall, thin models whole, hat included.
		const dist = Math.max((Math.hypot(size.x, size.z) * 0.5 + height * 0.5) * 0.72, height * 0.6) / Math.tan(fov / 2);
		this.home.target.set(0, height * 0.45, 0);
		this.home.pos.set(dist * 0.62, height * 0.45 + dist * 0.42, dist * 0.68);
		this.controls.minDistance = dist * 0.35;
		this.controls.maxDistance = dist * 2.2;
		this.camera.near = dist / 100;
		this.camera.far = dist * 20;
		this.camera.updateProjectionMatrix();
		this.resetView();
	}

	private resetView() {
		this.camera.position.copy(this.home.pos);
		this.controls.target.copy(this.home.target);
		this.controls.update();
	}

	private fillClipList() {
		this.clipList.replaceChildren(...this.clips.map((clip) => new Option(this.labels[clip.name] ?? clip.name, clip.name)));
		this.clipList.disabled = false;
		this.el.querySelector<HTMLElement>('.pv-model__clips')!.hidden = this.clips.length === 0;
	}

	/** Plays the animation chosen in the list, from its start. */
	private playChosen() {
		const clip = this.clips.find((c) => c.name === this.clipList.value);
		if (clip && !this.clipList.disabled) this.play(clip, true);
	}

	private play(clip: THREE.AnimationClip, restart = false) {
		if (!this.mixer) return;
		const next = this.mixer.clipAction(clip);
		if (next === this.action && !restart) return;
		const once = ONCE_CLIPS.has(clip.name);
		next.reset();
		next.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat, Infinity);
		next.clampWhenFinished = once;
		next.timeScale = this.stepSpeed(clip);
		if (this.action && this.action !== next) next.crossFadeFrom(this.action, 0.25, false);
		next.play();
		this.action = next;
		this.clipList.value = clip.name;
	}

	private frame(effect: OutlineEffect) {
		const dt = Math.min(this.clock.getDelta(), 0.1);
		this.mixer?.update(dt);
		this.controls.update();
		effect.render(this.scene, this.camera);
	}
}

export function initModelViewers() {
	document.querySelectorAll<HTMLElement>('.pv-model:not([data-ready])').forEach((el) => {
		el.dataset.ready = '';
		try {
			new Viewer(el);
		} catch {
			el.classList.add('is-error');
		}
	});
}
