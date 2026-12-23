# Ciudad de datos («Big Data») con la skill Cinematic City

Prueba de la skill `cinematic-blender-shots` del repo **Prithvi-Web/Cinematic-city-blender** (licencia MIT). Esa skill hace
tomas fotorrealistas en **Blender** (Cycles) con código. Todo es gratis y local: Blender va como módulo de Python, `pip install bpy`.

## Qué hay aquí
- `datacity.py`: el módulo de la escena. Contiene:
  - torres de vidrio con ventanas que son «datos», de un shader propio;
  - plantas de servidores (franjas cian);
  - la torre núcleo con un haz de luz al cielo;
  - 30 arcos de red de las azoteas al núcleo, con paquetes de luz;
  - tráfico de luz en las calles;
  - una nube de 2 600 cubos (la «nube»);
  - un horizonte de 260 torres.
- `shot.json`: la cámara (acercamiento suave de 5 s a 30 fps), el sol a 1.5° (hora azul), el cielo y la lista de módulos.
- `look.json`: neblina volumétrica con rayos de sol y etalonaje (exposición, contraste, viñeta y grano).
- `mover.sh`: arma la escena, saca el mapa de sombras del sol, renderiza 150 cuadros y les pone neblina y color.
- `blender_bpy.py`: adaptador que imita el comando `blender -b ... --python script.py -- args` usando el módulo `bpy`.
  Hace falta porque aquí no hay Blender instalado como programa.

## Cómo repetirlo
```bash
pip install bpy==5.3.1 OpenImageIO numpy scipy
cp experimentos/ciudad-datos/blender_bpy.py /usr/local/bin/blender && chmod +x /usr/local/bin/blender
git clone --depth 1 https://github.com/Prithvi-Web/Cinematic-city-blender ccity
bash ccity/skill/cinematic-blender-shots/scripts/new_shot.sh ~/bigdata && cd ~/bigdata
cp <repo>/experimentos/ciudad-datos/{datacity.py} assets/ && cp <repo>/experimentos/ciudad-datos/{shot.json,look.json,mover.sh} .
python3 lib/textures.py                                   # texturas de la librería (~3 min)
export OIDN_LIB=$(python3 -c "import bpy,os;print(os.path.dirname(bpy.__file__))")/lib/libOpenImageDenoise.so.2
./preview.sh datacity out/prueba.png --shot 5             # vista rápida sin neblina (~30 s)
./look_test.sh look 1280 24 60                            # un cuadro con toda la cadena (~1 min)
./mover.sh                                                 # los 150 cuadros -> out/mv/c/
```

## Lo aprendido
- **Tiempo:** en esta máquina, sin GPU, un cuadro de 1280 px con 16 muestras más la neblina tarda ~30 s, y 5 s de video ~1.3 h.
  Sirve para **planos de fondo cortos** (5–10 s) que luego se montan en Remotion con texto 2D encima. No sirve para escenas largas.
- **Cuidado con los triángulos:** los accesorios de azotea de la librería (torres de enfriamiento) pesan mucho. Con uno por
  torre la escena subió a 55 M de triángulos y se quedó sin memoria. Por eso solo se ponen en las primeras manzanas.
- **Ventanas en el shader:** cada celda (bahía × planta) toma su número al azar del ruido blanco de su índice. Así la torre es
  una sola caja y la escena queda en ~2.7 M de triángulos.
- La neblina y el color se aplican **después** del render (`pipeline/comp.py`), así que `look.json` se ajusta en segundos con
  `KEEP=1 ./look_test.sh`.
- **Diferencia con `Cine.tsx`** (Three.js dentro de Remotion): aquel es inmediato y animable cuadro a cuadro junto con la
  narración. Blender da luz real (rebotes, reflejos, neblina con sombras), pero hay que prerenderizar.
