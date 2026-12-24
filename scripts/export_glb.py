# Exporte des objets d un fichier .blend en GLB pour le lecteur 3D du wiki (appelé par export-models.sh).
# Usage: blender --background file.blend --python export_glb.py -- OUT_DIR name=Obj1,Obj2 name2=Obj3 ...
# "Obj@x:y:z" moves the object to that position (Blender coordinates) before the export: for a part the game
# places by code, like the lamp post's lantern hung from its hook. "Obj@x:y:z:rx:ry:rz:scale" also turns it
# (degrees) and scales it.
# "File/Obj" takes the object from another .blend of the same folder (the quarry around the mine, the benches of
# the town square): every use is a new copy, skinned to the Armature of the opened file when it has a skeleton.
import bpy, sys, os, math


WATER = (0.12, 0.45, 0.8, 1)  # linear, the blue of the wells and fountains in the game


def fetch(name):
    """object of the opened file, or a copy taken from another .blend of its folder ("File/Obj")"""
    file, _, obj = name.rpartition("/")
    if not file:
        return bpy.data.objects[obj]
    path = os.path.join(os.path.dirname(bpy.data.filepath), file + ".blend")
    if os.path.samefile(path, bpy.data.filepath):
        copy = bpy.data.objects[obj].copy()
    else:
        with bpy.data.libraries.load(path, link=False) as (source, target):
            target.objects = [obj]
        copy = target.objects[0]
    bpy.context.scene.collection.objects.link(copy)
    for modifier in copy.modifiers:
        if modifier.type == "ARMATURE":
            modifier.object = bpy.data.objects["Armature"]
            copy.parent = modifier.object
    return copy


args = sys.argv[sys.argv.index("--") + 1:]
out_dir = args[0]
os.makedirs(out_dir, exist_ok=True)
for spec in args[1:]:
    name, objs = spec.split("=")
    objs = objs.split(",")
    bpy.ops.object.select_all(action="DESELECT")
    for o in bpy.data.objects:
        o.hide_render = False
        o.hide_set(False)
        o.hide_viewport = False
    chosen = []
    for n in objs:
        n, _, at = n.partition("@")
        o = fetch(n)
        chosen.append(o)
        if at:
            at = [float(c) for c in at.split(":")]
            o.location = at[:3]
            if len(at) >= 6:
                o.rotation_mode = "XYZ"
                o.rotation_euler = [math.radians(c) for c in at[3:6]]
            if len(at) >= 7:
                o.scale = [at[6]] * 3
        o.select_set(True)
        if o.type == "MESH":
            # Force material base colour to white so vertex colours show as-is. Water is plain white in the file, the game
            # colours it: it gets a material of its own, as it shares the one of the stones.
            water = o.name.endswith("Water")
            for slot, m in enumerate(o.data.materials):
                if m and m.node_tree:
                    if water:
                        m = m.copy()
                        m.name = "Water"
                        o.data.materials[slot] = m
                    for nd in m.node_tree.nodes:
                        if nd.type == "BSDF_PRINCIPLED":
                            if not nd.inputs["Base Color"].is_linked:
                                nd.inputs["Base Color"].default_value = WATER if water else (1, 1, 1, 1)
                            nd.inputs["Roughness"].default_value = 1.0
                            nd.inputs["Metallic"].default_value = 0.0
    has_arm = any(o.type == "ARMATURE" for o in chosen)
    bpy.ops.export_scene.gltf(
        filepath=os.path.join(out_dir, name + ".glb"),
        export_format="GLB",
        use_selection=True,
        export_apply=True,
        export_vertex_color="ACTIVE",
        export_animations=has_arm,
        export_animation_mode="ACTIONS",
        export_anim_single_armature=True,
        export_force_sampling=True,
        export_frame_step=2,
        export_optimize_animation_size=True,
        export_draco_mesh_compression_enable=False,
        export_image_format="WEBP",
    )
    print("EXPORTED", name)
