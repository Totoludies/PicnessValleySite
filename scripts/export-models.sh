#!/usr/bin/env bash
# Réexporte les modèles 3D du jeu pour le lecteur du wiki (public/models/*.glb).
# Lit les fichiers .blend du dépôt Unity voisin (ArtSource/), les exporte en GLB avec Blender
# (animations comprises), puis les compresse (meshopt) avec gltf-transform.
# Usage : bash scripts/export-models.sh   (depuis la racine du site)
# Seulement certains fichiers .blend : ONLY="TownToonDragon TownToonWalker" bash scripts/export-models.sh
set -euo pipefail
GAME="${GAME:-../Picness-Valley}"
BLENDER="${BLENDER:-/c/Program Files/Blender Foundation/Blender 5.2/blender.exe}"
TMP="$(mktemp -d)"
OUT="public/models"
mkdir -p "$OUT"

run() {
	local file="$1"; shift
	[ -z "${ONLY:-}" ] || [[ " $ONLY " == *" $file "* ]] || return 0
	"$BLENDER" --background "$GAME/ArtSource/$file.blend" --python scripts/export_glb.py -- "$TMP" "$@" | grep EXPORTED
}

# Villagers: one file per skin and sex, its body, its satchel (WalkerBlueBag, ADR 0345 of the game) and its four hairstyles (WalkerBlueHair1..4, ADR 0136).
villagers=()
for skin in Blue Yellow Red Green; do
	for sex in "" Female; do
		name="villager-${skin,,}"; [ -n "$sex" ] && name="$name-female"
		mesh="Walker$skin$sex"
		villagers+=("$name=Armature,$mesh,${mesh}Bag,${mesh}Hair1,${mesh}Hair2,${mesh}Hair3,${mesh}Hair4")
	done
done
run TownToonWalker "${villagers[@]}"
# The mayor: a villager and the purple sash of the office (ADR 0443 of the game).
run TownToonWalker \
	mayor=Armature,WalkerYellow,WalkerYellowBag,WalkerYellowHair1,TownToonMayorSash/MayorSashYellow \
	mayor-female=Armature,WalkerYellowFemale,WalkerYellowFemaleBag,WalkerYellowFemaleHair1,TownToonMayorSash/MayorSashYellowFemale
# Bandits: a man and a woman for each weapon (ADR 0489 and 0494 of the game).
run TownToonBandit bandit=Armature,Bandit
run TownToonBanditWoman bandit-female=Armature,Bandit
for weapon in Sword Archer Sling; do
	run "TownToonBandit$weapon" "bandit-${weapon,,}=Armature,Bandit"
	run "TownToonBandit${weapon}Woman" "bandit-${weapon,,}-female=Armature,Bandit"
done
run TownToonDragon dragon=Armature,Dragon
run TownToonHouse house-a=TownToonHouse house-b=TownToonHouseB house-c=TownToonHouseC
run TownToonForester ranger-cabin=TownToonForester
run TownToonBerryHut berry-hut=TownToonBerryHut
run TownToonCellar small-cellar=TownToonCellar
run TownToonLogistics logistics-center=TownToonLogistics
run TownToonSmallStorage small-storage=TownToonSmallStorage
run TownToonWoodcutter woodcutting-workshop=TownToonWoodcutter,TownToonWoodcutterAxe
run TownToonTree tree=TownToonTree young-tree=TownToonTreeYoung
run TownToonBerryBush berry-bush=TownToonBerryBush
run TownToonRock rock=TownToonRock
run TownToonStump stump=TownToonStump
run TownToonTallGrass tall-grass=TownToonTallGrass
run TownToonMushrooms mushrooms=TownToonMushrooms
run TownToonBench bench=TownToonBench
run TownToonCampfire campfire=TownToonCampfire,TownToonCampfireWood1,TownToonCampfireWood2,TownToonCampfireWood3,TownToonCampfireWood4,TownToonCampfireWood5
run TownToonFlowerBox flower-box=TownToonFlowerBox
run TownToonZeborStatue zebor-statue=TownToonZeborStatue
run TownToonSacrificeSquare sacrifice-square=TownToonSacrificeSquare
# The lantern hangs from its hook (HOOK of town_toon_lamp_post.py in the game, placed by code in Unity).
run TownToonLampPost lamp-post=TownToonLampPost,TownToonLampPostLantern@-0.22:0.05:2.938
run TownToonStoneHouse stone-house=TownToonStoneHouse
# Flag, bell and hands of the town hall, at the places TownCityHallSetup gives them; the clock says ten past ten.
run TownToonCityHall city-hall=TownToonCityHall,TownToonCityHallFlag@0:0.369:9.8209,TownToonCityHallBell@0:0.369:6.9646,TownToonCityHallHourHand@0:-0.246:5.7325:0:305:0,TownToonCityHallMinuteHand@0:-0.246:5.7325:0:60:0
run TownToonQuarry quarry-stone=TownToonQuarry,TownToonQuarryGround
run TownToonQuarryIron quarry-iron=TownToonQuarryIron,TownToonQuarryIronGround
run TownToonQuarryCrystal quarry-crystal=TownToonQuarryCrystal,TownToonQuarryCrystalGround
# The mine stands in the entrance of a quarry, the lantern of the lamp post under its lintel (TownStoneMineSetup.HOOK).
lantern="TownToonLampPost/TownToonLampPostLantern@-1.2:-2.018:1.74:0:0:0:1.5"
run TownToonStoneMine stone-mine=TownToonStoneMine,TownToonQuarry/TownToonQuarry,TownToonQuarry/TownToonQuarryGround,$lantern
run TownToonOres crystals=TownCrystals iron=TownIron iron-ore=TownIronOre
run TownToonStatueLiberty liberty-statue=TownToonStatueLiberty
run TownToonStatueScholar scholar-statue=TownToonStatueScholar
run TownToonStatueThumb thumb-statue=TownToonStatueThumb
# The bench of the game in each corner of the town square (TownSquareSetup.BENCHES), facing the fir.
bench="TownToonBench/TownToonBench"
run TownToonSquare town-square=TownToonSquare,$bench@2.0506:2.0506:0.055:0:0:-45,$bench@-2.0506:2.0506:0.055:0:0:45,$bench@-2.0506:-2.0506:0.055:0:0:135,$bench@2.0506:-2.0506:0.055:0:0:-135
run TownToonFountain fountain=TownToonFountain,TownToonFountainWater
run TownToonFlowerBed flower-bed=TownToonFlowerBed
# The pole leans by 5 degrees, the cloth hangs from its top (TownDecorationSetup).
run TownToonFlag flag=TownToonFlag@0.13:0:0:0:-5:0,TownToonFlagCloth@-0.1014:0:2.6449:0:-5:0
# Buildings of the village (ADR 0554 and 0567 of the game): their moving parts at the origins given by ArtSource/village/<Name>.json
# (Unity x, y, z = Blender -x, z, -y: hence the half turn of every piece, which also shows the front first). The gates are closed, the buckets of the well stand next to it, the furnace is lit.
v=TownToonVillage
run "${v}Palisade" "palisade=${v}Palisade"
run "${v}PalisadeStairs" "palisade-stairs=${v}PalisadeStairs"
run "${v}RampartWall" "rampart-wall=${v}RampartWall"
run "${v}WallStairs" "wall-stairs=${v}WallStairs"
flame="${v}WoodenGate/Flame15"
run "${v}WoodenGate" "wooden-gate=${v}WoodenGate@0:0:0:0:0:180,LeafLeft@-0.62:-0.765:0:0:0:180,LeafRight@0.62:-0.765:0:0:0:180,$flame@-0.8125:-0.921:1.57:0:0:180,$flame@0.8125:-0.921:1.57:0:0:180"
run "${v}StoneGate" "stone-gate=${v}StoneGate@0:0:0:0:0:180,GridLow@0:-0.03:0.05:0:0:180,GridHigh@0:0.03:1.09:0:0:180"
flame="${v}GuardTower/Flame17"
run "${v}GuardTower" "guard-tower=${v}GuardTower@0:0:0:0:0:180,Hatch@0:0.37:5.935:0:0:180,Flag@1.1:1.1:11.77:0:0:180,$flame@-1.48:-1.9072:1.68:0:0:180,$flame@0.44:-1.7:1.68:0:0:180"
run "${v}Well" "well=${v}Well@0:0:0:0:0:180,${v}WellWater,Bucket1@0.27:-1.36:0.6695:0:0:180,Bucket2@1.33:-0.22:0.6695:0:0:180"
run "${v}FishermanHut" "fisherman-hut=${v}FishermanHut"
low="${v}BlastFurnace/Flame30"; flame="${v}BlastFurnace/Flame17"
run "${v}BlastFurnace" "blast-furnace=${v}BlastFurnace@0:0:0:0:0:180,Embers@-0.25:-1.7:0.52:0:0:180,Flame46@-0.27:-1.86:0.58:0:0:180,$low@-0.54:-1.76:0.58:0:0:180,$low@0:-1.76:0.58:0:0:180,$flame@-1.36:-2.64:2.04:0:0:180,$flame@0.86:-2.64:2.04:0:0:180,BellowsLeather@1.18:-0.35:0.49:0:0:180,BellowsTop@1.18:-0.35:0.59:0:0:180"
# The stag of the forests (ADR 0577 of the game), with its four animations.
run TownToonDeer deer=Armature,Deer
run TownToonFishing fish=TownFish
# A short run of hedge and of fence with a corner: the pieces join by themselves in the game.
for piece in Hedge Fence; do
	p="TownToon$piece"
	run "$p" "${piece,,}=${p}End@0:0:0,${p}Straight@1:0:0,${p}Corner@2:0:0:0:0:90,$p/${p}End@2:1:0:0:0:-90"
done

for f in "$TMP"/*.glb; do
	name="$(basename "$f")"
	# The textures of the dragon and of the stag are already WebP: re-encoding them fails, so they are kept as is.
	tex=webp; case "$name" in dragon.glb | deer.glb) tex=false ;; esac
	case "$name" in
	villager-*)
		# "optimize" merges identical materials (dedup): the viewer needs the villagers' Hair and Eyes
		# materials to tint them (ADR 0135 of the game), so they get the same steps without the merge.
		npx -y @gltf-transform/cli@4.2.1 resample "$f" "$f.r.glb" > /dev/null
		npx -y @gltf-transform/cli@4.2.1 prune "$f.r.glb" "$f.p.glb" > /dev/null
		npx -y @gltf-transform/cli@4.2.1 meshopt "$f.p.glb" "$OUT/$name" > /dev/null
		;;
	*)
		npx -y @gltf-transform/cli@4.2.1 optimize "$f" "$OUT/$name" --compress meshopt --simplify false --texture-compress "$tex" > /dev/null
		;;
	esac
	echo "$OUT/$name"
done
rm -rf "$TMP"
