import bpy
import math
from pathlib import Path
from mathutils import Vector

folder = Path(__file__).resolve().parent
assets = folder.parent / 'werkschild-01' / 'szene'
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

def material(name, rgb, metal=0, rough=.45):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*rgb, 1)
    mat.use_nodes = True
    shader = mat.node_tree.nodes.get('Principled BSDF')
    for key, value in [('Base Color', (*rgb, 1)), ('Metallic', metal), ('Roughness', rough)]:
        shader.inputs[key].default_value = value
    return mat

def pivot(name, position, parent=None):
    obj = bpy.data.objects.new(name, None)
    scene.collection.objects.link(obj)
    obj.parent = parent
    obj.location = position
    obj.empty_display_size = .09
    return obj

def part(name, position, size, mat, parent=None, bevel=.04, oval=False):
    if oval:
        bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16)
    else:
        bpy.ops.mesh.primitive_cube_add(size=2)
    obj = bpy.context.object
    obj.name = name
    obj.dimensions = size
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    obj.parent = parent
    obj.location = position
    obj.data.materials.append(mat)
    if oval:
        for face in obj.data.polygons:
            face.use_smooth = True
    elif bevel:
        edge = obj.modifiers.new('Gerundete Kanten', 'BEVEL')
        edge.width = bevel
        edge.segments = 5
        obj.modifiers.new('Flaechennormalen', 'WEIGHTED_NORMAL')
    return obj

brass = material('Messing | feiner horizontaler Schliff', (.70,.43,.135), .78, .32)
nodes = brass.node_tree.nodes
links = brass.node_tree.links
coord = nodes.new('ShaderNodeTexCoord')
stretch = nodes.new('ShaderNodeVectorMath'); stretch.operation = 'MULTIPLY'
stretch.inputs[1].default_value = (2,6,100)
grain = nodes.new('ShaderNodeTexNoise'); grain.inputs['Scale'].default_value = 4
bump = nodes.new('ShaderNodeBump'); bump.inputs['Strength'].default_value = .13; bump.inputs['Distance'].default_value = .004
links.new(coord.outputs['Generated'], stretch.inputs[0]); links.new(stretch.outputs[0], grain.inputs['Vector']); links.new(grain.outputs['Fac'], bump.inputs['Height']); links.new(bump.outputs[0], nodes['Principled BSDF'].inputs['Normal'])
green = material('Emaille | Tannengruen', (.012,.072,.048), .22, .2)
ivory = material('Porzellan | Elfenbein', (.92,.81,.60), .05, .29)
bronze = material('Bronze | Patina', (.16,.09,.035), .67)
wall = material('Kalkputz | Salbei', (.25,.32,.28))
root = pivot('Figur | Standort', (-.65,-.52,0))
body = pivot('Schild | Neigung und Blickrichtung', (0,0,.31),root)
part('Rueckseite | Emaille', (0,.025,.56),(1.46,.19,1.08), green, body,.09)
part('Werkschild | Messing', (0,-.05,.56),(1.49,.16,1.10), brass,body,.077)
eyes=[]; feet=[]
for side, sign in [('Links',-1),('Rechts',1)]:
    ankle = pivot(side+' | Schritt', (sign*.40,0,0),root); feet.append(ankle)
    part(side+' | Gelenk',(0,0,.23),(.13,.15,.35),bronze,ankle,.06)
    part(side+' | Fuss',(0,-.075,.095),(.32,.42,.19),green,ankle,oval=True)
    socket=pivot(side+' | Augenlager',(sign*.30,-.128,.64),body)
    part(side+' | Fassung',(0,0,0),(.39,.10,.42),bronze,socket,oval=True)
    part(side+' | Augapfel',(0,-.047,0),(.32,.14,.35),ivory,socket,oval=True)
    gaze=pivot(side+' | Blick',(0,-.116,0),socket); eyes.append(gaze)
    part(side+' | Iris',(0,0,0),(.196,.058,.222),green,gaze,oval=True)
    part(side+' | Lichtpunkt',(-.039,-.028,.045),(.038,.012,.038),ivory,gaze,oval=True)
for xpos in [-.632,.632]:
    for zpos in [.145,.975]:
        part('Buendiger Niet',(xpos,-.135,zpos),(.047,.018,.047),bronze,body,oval=True)
part('Galerieboden',(0,0,-.105),(200,200,.2),wall)
part('Galeriewand',(0,1.77,4),(40,.18,9),wall)
part('Werk | Schattenfuge',(.57,1.56,2.03),(2.07,.15,2.21),green)
bpy.ops.mesh.primitive_plane_add(size=2,location=(.57,1.477,2.03),rotation=(math.pi/2,0,0))
photo=bpy.context.object; photo.name='Originalfotografie | Paths to the Heart'; photo.scale=(1.02,1.092,1)
paper=material('Originalfotografie',(.8,.8,.8)); photo.data.materials.append(paper)
texture=paper.node_tree.nodes.new('ShaderNodeTexImage'); texture.image=bpy.data.images.load(str(assets/'werk.jpg')); texture.image.pack()
paper.node_tree.links.new(texture.outputs['Color'],paper.node_tree.nodes['Principled BSDF'].inputs['Base Color'])

def aim(obj,target):
    obj.rotation_euler=(Vector(target)-obj.location).to_track_quat('-Z','Y').to_euler()

for name,pos,power,size in [('Fenster',(-3,-4,5),490,4),('Aufheller',(3,-2,3),230,3),('Kantenlicht',(-2,1,3.5),180,2)]:
    bpy.ops.object.light_add(type='AREA',location=pos); light=bpy.context.object; light.name=name; light.data.energy=power; light.data.shape='DISK'; light.data.size=size; aim(light,(0,0,1))
scene.world=bpy.data.worlds.new('Tageslicht'); scene.world.color=(.32,.32,.32)
bpy.ops.object.camera_add(location=(.30,-7.6,2.30)); camera=bpy.context.object; scene.camera=camera; aim(camera,(.06,.25,1.48)); camera.data.type='ORTHO'; camera.data.ortho_scale=4.85
def key(obj, prop, frame, value):
    setattr(obj,prop,value); obj.keyframe_insert(data_path=prop,frame=frame)

for frame, lean, tilt, turn in [(1,-6,-2,4),(15,-6,-2,4),(26,3,-9,11),(42,3,-9,11),(56,-11,5,56),(72,-13,2,110),(96,-13,2,110)]:
    key(body,'rotation_euler',frame,tuple(map(math.radians,(lean,tilt,0))))
    key(root,'rotation_euler',frame,(0,0,math.radians(turn)))
for gaze in eyes:
    for frame,dx,dz in [(1,0,0),(18,0,0),(23,.044,.027),(41,.044,.027),(56,.058,.045),(96,.058,.045)]:
        key(gaze,'location',frame,(dx,-.116,dz))
for frame,dx,dy in [(1,0,0),(44,0,0),(54,-.045,-.04),(68,-.12,-.12),(96,-.12,-.12)]:
    key(root,'location',frame,(-.65+dx,-.52+dy,0))
for index,foot in enumerate(feet):
    base=foot.location.copy(); start=44+index*10
    for frame,height in [(1,0),(start,0),(start+5,.095),(start+10,0),(96,0)]:
        key(foot,'location',frame,(base.x,base.y,height))
scene.frame_start=1; scene.frame_end=96; scene.render.fps=12
scene.render.engine='CYCLES'; scene.cycles.samples=5; scene.cycles.use_denoising=True
scene.render.resolution_x=540; scene.render.resolution_y=720; scene.render.resolution_percentage=100
scene.render.image_settings.file_format='PNG'; scene.render.filepath='//frames/bild-'
scene.frame_set(1)
for screen in bpy.data.screens:
    for area in screen.areas:
        if area.type=='VIEW_3D': area.spaces.active.region_3d.view_perspective='CAMERA'
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(folder/'Werkschild.blend'))
scene.render.filepath=str(folder/'Portraet.png'); bpy.ops.render.render(write_still=True)