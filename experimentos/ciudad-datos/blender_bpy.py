#!/usr/bin/env python3
# Adaptador: emula «blender -b [archivo.blend] [--factory-startup] [--python-exit-code N] --python script.py -- args»
# usando el módulo bpy de PyPI (Blender 5.3 como módulo de Python, gratis).
import sys, runpy, traceback
argv = sys.argv[1:]
blend = None; script = None; code = 1; i = 0; exprs = []
while i < len(argv):
    a = argv[i]
    if a == '--': break
    if a in ('-b', '--background', '--factory-startup', '-noaudio'): i += 1; continue
    if a == '--python-exit-code': code = int(argv[i + 1]); i += 2; continue
    if a in ('--python', '-P'): script = argv[i + 1]; i += 2; continue
    if a == '--python-expr': exprs.append(argv[i + 1]); i += 2; continue
    if a in ('-v', '--version'):
        import bpy; print('Blender', bpy.app.version_string); sys.exit(0)
    if a.endswith('.blend'): blend = a; i += 1; continue
    i += 1
import bpy
if blend: bpy.ops.wm.open_mainfile(filepath=blend)
sys.argv = ['blender'] + sys.argv[1:]
try:
    for e in exprs: exec(e, {'__name__': '__main__'})
    if script: runpy.run_path(script, run_name='__main__')
except SystemExit as e:
    sys.exit(e.code)
except Exception:
    traceback.print_exc(); sys.exit(code)
