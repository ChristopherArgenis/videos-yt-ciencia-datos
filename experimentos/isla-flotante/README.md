# Isla flotante · prueba de la skill «Three.js Cinematic»

Cortometraje de 30 s, 1920×1080 (imagen 21:9 con franjas), hecho para probar la skill
[`michaelheina/threejs-cinematic-skill-for-agents`](https://github.com/michaelheina/threejs-cinematic-skill-for-agents)
(licencia MIT, gratuita). No se copió código de sus ejemplos: se siguieron sus reglas y valores.

Qué se tomó de la skill:
- Todo es función pura del tiempo `T` → se renderiza cuadro a cuadro (headless, SwiftShader, ~1 s por cuadro aquí).
- Hora dorada: sol a ~10° detrás del héroe en el plano general; color del sol cálido por la altura.
- Atmósfera propia en lugar de la niebla de three: bruma azul-gris lejos del sol y cálida hacia él; niebla por plano.
- Cielo dibujado dentro de la pasada de escena; luminancia limitada a 14 (evita destellos).
- Post de cine: MSAA ×4 en HDR, bloom en 5 niveles, rayos de sol, Hable ×1.9, el *grade* de la skill
  (luces cálidas, sombras frías, curva S, +12 % color), viñeta, aberración cromática, distorsión leve y grano.
- Lenguaje de cámara: movimientos a velocidad constante que se cortan en movimiento, «mano» de operador sutil,
  respiración del foco, y un *dolly* hacia atrás con el lente cerrándose en el plano final.

Planos: 1) general a contraluz (0–8.5 s) · 2) la roca y la cascada desde abajo (8.5–15.5) ·
3) vuelo sobre el bosque hacia la torre (15.5–22.5) · 4) alejamiento final (22.5–30).

Música original sintetizada con numpy (`musica.py`): pad, campanitas, viento y un golpe grave en cada corte.

```bash
node experimentos/isla-flotante/render.mjs out/isla/cuadros 0 899          # cuadros (se puede relanzar)
node experimentos/isla-flotante/render.mjs /tmp/prueba t=3,t=12,t=19      # fotogramas sueltos
python3 experimentos/isla-flotante/musica.py out/isla/musica.wav
ffmpeg -framerate 30 -i out/isla/cuadros/f%04d.png -i out/isla/musica.wav -c:v libx264 -crf 17 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest out/isla/isla-flotante.mp4
```
Para verla en vivo: servir esta carpeta con `node_modules/three` en `/three/` y abrir `index.html` (sin `?step=1`).
