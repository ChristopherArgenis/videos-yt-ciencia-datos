# Proyecto: videos largos de YouTube para @UniversoCienciaDatos

Solo se optimiza para YouTube: videos horizontales 16:9 de **~5 minutos de media** (3 a 10).

## Recursos: adaptados de `ChristopherArgenis/shorts-ciencia-datos`
Este repo ya tiene el motor de los Shorts adaptado a 16:9 (ver `README.md`). No usar la skill
`video-show` (el dueño pidió no usarla).
- **Remotion 4.0.541**. Guion en `src/guiones/<video>.json` (única fuente del texto), escenas en
  `src/videos/<Video>.tsx`, motor en `src/kit/largo.tsx`, piezas en `src/kit/kit.tsx`.
- **Voz:** `python3 scripts/make_voice.py <video>`. Narración con números escritos con letra.
  **Voz del canal desde Big Data #3: `voz_c`** (pedido del dueño, dic 2026): la voz "C" de `shorts-ciencia-datos`, hecha
  con **VoxCPM2** (`openbmb/VoxCPM2`, pesos Apache-2.0, local y gratis en CPU; aprobado por el dueño tras revisar
  VoiceStudio, del que solo se toma la idea: no se copia su código ni se usa OmniVoice, que es no comercial). Es una
  voz diseñada con texto (no clonada de una persona) y aquí se fija con su toma original de «Errores #5» como audio de
  referencia: `voces/voz_c_referencia.wav`, semilla 7, cfg 2.0, 10 pasos. Motor en `scripts/voz_vox.py` (entorno
  `~/.venvs/vox`, modelo en `~/.cache/voxcpm/VoxCPM2`; instalación en su cabecera). Tarda ~30 × la duración del audio
  (4 min de voz ≈ 2 h): lanzarlo en segundo plano; si se corta, se relanza y sigue donde iba. Cada guion nuevo lleva
  `"voz": "voz_c"` (y es la de por defecto). Nunca clonar voces de otras personas. Nombres extranjeros escritos como
  se dicen si suenan mal. Los videos ya publicados no se cambian.
  Antes (Big Data #1 y #2, Historia, cursos): Kokoro **`alex_nicola`** (70 % Alex + 30 % Nicola, pausas naturales); los guiones viejos
  tienen su `"voz"` fijado y no cambian. Los episodios 1, 2 y la plantilla
  quedan fijados en `"voz": "alex"` (el Alex original). Perfiles en `PERFILES` de `make_voice.py`:
  `alex` (em_alex), variantes de Alex para sonar menos robótico (`alex_pausas`, `alex_nicola`,
  `alex_portugues`, `alex_santa`, `alex_michael`, `alex_calido`: mezclas de estilo + pausas naturales) y
  `dora_latino_suave_calida` / `dora_espana_suave_calida` (descartadas por el dueño).
  Muestras para comparar: `python3 scripts/muestra_voz.py <perfil>` → `muestras/voz/<perfil>.mp3`.
- **Música** en bucle (`public/musica/`) y efectos (`public/sfx/`), hechos con `scripts/make_audio.py`.
- **Miniaturas** 1280×720 como `<Still>` en `src/miniaturas/Miniaturas.tsx` con `src/kit/miniatura.tsx`.
- `scripts/render.py` se niega a renderizar si el guion no tiene `"aprobado": true`.
  Solo se pone `true` después de que el usuario apruebe el guion.
- `scripts/capitulos.py` da duración y capítulos; `scripts/titulo.py` revisa títulos y descripción.
- Chromium del entorno: `remotion.config.ts` usa `Config.setBrowserExecutable(...)`.
- Modelo de Kokoro: si falta, descargar a `~/.cache/hyperframes/tts` (ver cabecera de `make_voice.py`).

## 3D (Three.js), traído de `shorts-ciencia-datos` (ver su `docs/guia-3d.md`)
- Kit en `src/kit/three/`: `Lienzo` (toma el tamaño de la composición: 1920×1080 aquí), `Humanoide` + `poses.ts`
  (maniquí sin rostro, poses y `caminar`), `Camara.ts` (`camaraEn` por claves, `orbita`, `temblor`), `Fisica.ts`
  (fórmulas cerradas: cada cuadro se renderiza suelto), `Escenario.tsx` (`Multitud`, `Sala`, `Puerta`, `Reflector`),
  `Espacio.tsx` (`azar` mulberry32, estrellas, planetas, galaxia, `RedNeuronal`). Prueba: composición `PruebaKit3D`.
- **Usar el 3D a menudo** (el dueño cambió la regla: ya no «poco»): en cada video, siempre que una escena gane con
  profundidad, luz o escala (superficies, campos, máquinas, lugares, objetos, datos en el espacio). Números, fórmulas,
  gráficas y textos siguen en 2D encima; texto sobre 3D con tarjeta o degradado oscuro detrás.
- **Look de cine** (skill `threejs-cinematic-scenes`, MIT, ver `experimentos/isla-flotante/`): `<Lienzo cine>` o
  `cine={{ exposicion, rayos, sol, franjas, fundido, ... }}` en `src/kit/three/Cine.tsx` (bloom, rayos de sol, Hable,
  grade cálido/frío, viñeta, grano, franjas 21:9 opcionales) y `bruma={{ color, densidad }}`. Usarlo por defecto en
  escenas 3D nuevas. La escena va en lineal: un `ShaderMaterial` propio debe dar colores con `pow(c, 2.2)`.
  Prueba antes/después: composiciones `PruebaCine` / `PruebaCineSin`.
- WebGL por software (`swangle` en `remotion.config.ts`): ~1 cuadro/s en 1920×1080. Un solo `Lienzo` por
  escena (cada lienzo extra casi duplica el tiempo).
- **Render de un video con 3D:** `bash scripts/render_partes.sh <Comp> out/<Comp>.mp4 [partes]` (partes sin
  audio con `--concurrency=3 --timeout=180000`, se pueden relanzar; el audio sale aparte en WAV con
  `soloAudio`, que apaga el `Lienzo`, y se une con ffmpeg). Con `HASTA=n` se prueba con pocos cuadros.
- **Disco:** cada `npx remotion render/still` deja en `/tmp/remotion-webpack-bundle-*` una copia de ~650 MB. Si
  aparece `ENOSPC`, borrarlas (sin renders corriendo) junto con `out/partes/<Comp>` de videos ya terminados.
  `render_partes.sh` ya las borra al final.
- Errores típicos: puntos "en filas" (usar `azar`, no un hash); sprites con `depthTest={false}` se ven a través
  de los objetos; caras u ojos sobre una esfera hundidos (colocar con azimut/elevación y empujar hacia fuera).
- La voz del canal es `voz_c` (VoxCPM2, ver arriba). `scripts/boca.py` (apertura de boca por cuadro) solo
  sirve si algún día hay un personaje que habla.

## Reglas del dueño (heredadas)
- **Todo 100 % gratuito.** Nada con costo, créditos o prueba que luego cobra. Si hay duda, preguntar.
  Aprobadas: Remotion, Kokoro local, Whisper local, ffmpeg, Python (numpy/scipy, scikit-learn),
  KaTeX (fórmulas en pantalla) y SymPy (verificar cuentas y código en pantalla).
  No usar: ElevenLabs, HeyGen, Remotion Lambda, servicios en la nube de pago.
- Sin cara. Datos reales con fuente en pantalla; ejemplos marcados como "Ejemplo simplificado".
- Nada con derechos de autor ni imágenes/audio de internet.
  **Excepción aprobada (Historia de la Computación):** documentos de archivo de **dominio público verificado**
  (p. ej. fotos del gobierno de EE. UU., obras de hace más de 100 años, colecciones de acceso abierto con licencia
  de dominio público), siempre con fuente y licencia en pantalla. CC BY-SA y similares NO cuentan como dominio público.
  **Retratos con IA (Historia #6 en adelante):** el dueño puede mandar retratos de personajes generados con IA
  (una cuadrícula de Gemini que se recorta), solo para el video que los pide. Van con `Retrato` de
  `src/kit/historia.tsx`, que pone el rótulo «Retrato ilustrado con IA», y la descripción lo aclara.

## Formato del video largo
- **Desde Big Data #2, todo guion nuevo lleva `"fondo": "rejilla"` y `"karaoke": true`** (pedido del dueño):
  - Rejilla: piso de cuadrícula en perspectiva que avanza hacia la cámara, con brillo en el horizonte (`Rejilla` de
    `src/kit/kit.tsx`), del color de `acento` (azul/cian del canal). Fondo de las escenas 2D.
  - Karaoke: la palabra que dice Alex se ilumina con el acento; lo ya dicho en blanco, lo que falta en gris.
    Tiempos por palabra en `src/karaoke.json`, que `make_voice.py` genera solo (o `python3 scripts/karaoke.py <video>`).
  - Los videos ya publicados no se cambian.
- **Coherencia de las escenas** (pedido del dueño): todo lo que se mueve tiene una razón y un ritmo. Máquinas, robots,
  luces y partículas siguen un ciclo de trabajo sistemático y sincronizado con lo que pasa en la escena (p. ej. los
  brazos de la fábrica bajan a sellar cada caja justo cuando pasa, al ritmo de la banda; los LED parpadean con cada
  caja). Nada de senos al azar ni movimientos "por llenar". Revisar esto en los fotogramas antes del render.
- 1920×1080, 30 fps. **Duración media: ~5 min** (rango permitido 3–10). Subtítulos en pantalla. Capítulos claros.
- Medir la duración con la voz real (`make_voice.py` + `capitulos.py`): Alex habla más rápido que la estimación.
- Cifras: Alex las dice con letra (`voz`); el subtítulo las muestra con números (`sub`).
- Gancho en los primeros 30 s (pregunta o paradoja concreta, no una definición).
- Cierre: «¿Te sirvió? Ve más videos en @UniversoCienciaDatos» + «Suscríbete y sigue aprendiendo».
  Alex dice: «¿Te sirvió? Ve más videos en Universo Ciencia de Datos, y suscríbete.» (componente `Cierre`).
  **Esa parte final dura 10 s** (pedido del dueño, dic 2026, para todos los episodios y series desde Big Data #8):
  la escena `cierre` del guion lleva `"finalSeg": 10`. Solo se alarga; no se cambia nada más del cierre.
- Aprovechar los Shorts ya hechos: el video largo profundiza un tema y se enlaza con su Short.
- **Colores de selecciones:** usar los reales. Francia = azul marino (`FRA` rellenos, `FRA_TEXTO` texto sobre fondo oscuro), Argentina = celeste (`ARG`). Nunca rojo para Francia.
- **Código:** solo en pantalla, corto y sencillo (unas 3–5 líneas, sin capturas largas: no es el punto).
  La narración solo dice algo como «este es el código»: no pide pausar ni copiar (no son tutoriales)
  y nunca dice «está en la descripción».
  **Nada de código en la descripción**: YouTube rechaza símbolos como `<` y `>`. La descripción solo
  indica el minuto donde aparece el código.

## Flujo (en orden, sin saltar pasos)
1. **Plan:** público y nivel, palabra clave, gancho, capítulos con tiempos, estilo visual y música.
2. **Guion** escena por escena (narración de Alex + qué se ve).
3. **Esperar aprobación explícita del usuario. No renderizar antes.**
4. Voz → composición Remotion → revisar fotogramas clave (`npx remotion still`).
5. Render final + `ffprobe` (1920×1080, duración esperada).
6. **Miniatura 1280×720**: máximo 3–4 palabras grandes, distintas al título, alto contraste,
   un solo foco visual, legible en pequeño.
7. **Entregar en el chat, listo para copiar:**
   - **Título** ≤ 60 caracteres, palabra clave al inicio (2–3 variantes).
     Si el video es de una serie o curso: «Tema | Nombre de la serie #N» en TODOS los episodios.
   - **Descripción**: 2 primeras líneas dicen qué da el video con las palabras que la gente busca;
     resumen; capítulos `00:00`; minuto del código; fuentes; suscripción; mención a TikTok @argenis2125 e Instagram @kriz2125.
     Sin código ni `<` `>` (revisar con `python3 scripts/titulo.py --desc`).
   - **#**: 3 a 5 hashtags (los 3 primeros salen sobre el título).
   - Comentario fijado sugerido.
8. Registrar todo en `PUBLICAR.md`.

## Cursos y series
- **Quiz / reto (desde Historia de la Computación #4, para esta serie y las próximas):** solo se plantea y Alex dice
  «Déjalo en los comentarios». No decir que la respuesta estará en el próximo video, y el siguiente video no lo
  responde. Igual en la descripción y el comentario fijado (sin «la solución, en el episodio N»).
  Excepción única: Historia #4 sí responde el quiz del #3.
Cuando se pida un curso o serie: decidir si conviene serie o video único; proponer episodios,
orden, nivel, palabra clave por episodio, lista de reproducción, enlaces entre videos
(pantalla final, tarjetas, Shorts relacionados) y calendario de publicación.

## Curso Cálculo Diferencial (`series/calculo.md`)
- Títulos «Tema | Cálculo Diferencial #N». Plantilla pedagógica de `series/calculo.md`.
- **El énfasis es la matemática** (video general, sirve a cualquier estudiante). La parte de Ciencia de Datos
  es un **plus** corto (~30 s, chip "Plus: Ciencia de Datos"), no el centro del video.
- Toda cuenta del guion se verifica con SymPy antes de mostrarla.
