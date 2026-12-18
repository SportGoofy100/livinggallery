from pathlib import Path
from math import radians
import bpy
from mathutils import Vector

folder = Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(folder.parent / 'Werkschild.blend'))
scene = bpy.context.scene
objects = bpy.data.objects
body = objects['Schild | Neigung und Blickrichtung']
brass = objects['Werkschild | Messing'].active_material
enamel = objects['Rueckseite | Emaille'].active_material

def finish(mat, color, metal, roughness):
    shader = mat.node_tree.nodes.get('Principled BSDF')
    shader.inputs['Base Color'].default_value = (*color, 1)
    shader.inputs['Metallic'].default_value = metal
    shader.inputs['Roughness'].default_value = roughness
    return shader

finish(brass, (.63,.39,.16), .87, .27)
finish(enamel, (.014,.071,.054), .30, .31).inputs['Coat Weight'].default_value = .39
panel = objects['Werkschild | Messing'].copy()
panel.data = panel.data.copy()
scene.collection.objects.link(panel)
panel.name = 'Vertieftes Emaillefeld | polierter Goldrand'
panel.active_material = enamel
panel.scale = (.95,.53,.923)
panel.location.y = -.099
for side in ('Links','Rechts'):
    cup = objects[side+' | Augenlager']; cup.scale = (.74,.84,.73); cup.location.y = -.142
    objects[side+' | Fassung'].active_material = brass
    rim = objects[side+' | Augapfel'].active_material
    finish(rim,(.33,.28,.17),.74,.24)
    objects[side+' | Iris'].scale = (1.32,1.3,1.26)
    objects[side+' | Lichtpunkt'].hide_render = True
    foot = objects[side+' | Fuss']; foot.scale=(.76,.95,.79); foot.active_material=brass; foot.location.z=.075
    objects[side+' | Gelenk'].scale=(.75,.75,1)
for obj in objects:
    if obj.name.startswith('Buendiger Niet'):
        obj.location.y=-.146; obj.scale=(.6,.65,.6); obj.active_material=brass

def inlay(name, points, width):
    curve=bpy.data.curves.new(name,'CURVE'); curve.dimensions='3D'; curve.resolution_u=24; curve.bevel_depth=width; curve.bevel_resolution=3
    path=curve.splines.new('BEZIER'); path.bezier_points.add(len(points)-1)
    for knot,(horizontal,vertical) in zip(path.bezier_points,points):
        knot.co=(horizontal,-.146,vertical); knot.handle_left_type=knot.handle_right_type='AUTO'
    obj=objects.new(name,curve); scene.collection.objects.link(obj); obj.parent=body; obj.data.materials.append(brass)

for index in range(3):
    inlay('Intarsie | Hoehenlinie '+str(index+1),[(-.64,.20+index*.033),(-.44,.245+index*.035),(-.24,.217+index*.031),(-.09,.258+index*.027)],.0038)
stone = enamel.copy(); stone.name='Sockel | matter Kalkstein'; finish(stone,(.38,.30,.215),0,.84)
objects['Galerieboden'].active_material=stone
objects['Galeriewand'].active_material=stone.copy(); plaster=objects['Galeriewand'].active_material
finish(plaster,(.16,.195,.175),0,.89)
for mat in (stone,plaster):
    nodes=mat.node_tree.nodes; links=mat.node_tree.links; tex=nodes.new('ShaderNodeTexNoise'); tex.inputs['Scale'].default_value=95
    coords=nodes.new('ShaderNodeTexCoord'); links.new(coords.outputs['Object'],tex.inputs['Vector'])
    bump=nodes.new('ShaderNodeBump'); bump.inputs['Strength'].default_value=.17; bump.inputs['Distance'].default_value=.012
    links.new(tex.outputs['Fac'],bump.inputs['Height']); links.new(bump.outputs[0],nodes['Principled BSDF'].inputs['Normal'])
key=objects['Fenster']; key.data.shape='RECTANGLE'; key.data.size=2.8; key.data.size_y=4.8; key.data.energy=420; key.data.color=(1,.91,.77)
fill=objects['Aufheller']; fill.data.shape='RECTANGLE'; fill.data.size=.95; fill.data.size_y=3.6; fill.data.energy=165
objects['Kantenlicht'].data.energy=235
cam=scene.camera; cam.data.type='PERSP'; cam.data.lens=57; cam.data.dof.use_dof=True; cam.data.dof.aperture_fstop=4.5
for frame,pos,target,focus in [(1,(.18,-3.62,1.46),(-.59,-.36,.82),3.13),(26,(.18,-3.62,1.46),(-.59,-.36,.82),3.13),(72,(.33,-7.1,2.21),(.05,.27,1.44),7.8),(96,(.33,-7.1,2.21),(.05,.27,1.44),8.1)]:
    cam.location=pos; cam.rotation_euler=(Vector(target)-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.keyframe_insert(data_path='location',frame=frame); cam.keyframe_insert(data_path='rotation_euler',frame=frame)
    cam.data.dof.focus_distance=focus; cam.data.dof.keyframe_insert(data_path='focus_distance',frame=frame)
scene.cycles.samples=18; scene.render.resolution_x=720; scene.render.resolution_y=900; scene.frame_set(1)
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(folder/'Werkschild-II.blend'))
scene.render.filepath=str(folder/'Portraet.jpg'); scene.render.image_settings.file_format='JPEG'; bpy.ops.render.render(write_still=True)