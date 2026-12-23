#!/bin/bash
cd "$(dirname "$0")"; . ./env.sh; export OIDN_LIB=/usr/local/lib/python3.13/dist-packages/bpy/lib/libOpenImageDenoise.so.2
./assemble.sh out/mv.blend || exit 3
"$BLENDER" -b --factory-startup --python pipeline/cam_export.py >/dev/null 2>&1
./pass.sh out/mv.blend sunmap --w 4096 --out out/mv/sun
./pass.sh out/mv.blend beauty --w 1280 --spp 16 --min 8 --frames 1-150 --out out/mv/b
"$PYTHON" pipeline/comp.py out/mv/b out/mv/c --sun out/mv/sun --nosteam --frames 1-150 --bits 8 --force
echo MOVER LISTO
