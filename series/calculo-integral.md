# Curso: Cálculo Integral

Títulos: «Tema | Cálculo Integral #N», máximo 60 caracteres (verificar con `scripts/titulo.py`).
Lista de reproducción: «Cálculo Integral: curso desde cero».
Temario: PUA de Cálculo Integral (4 unidades, 32 h, 17 temas), enviado por el dueño el 2 ene 2027.

## Decisión: curso (serie ordenada), no videos sueltos
Cada tema usa el anterior: sin sumas de Riemann no hay integral definida, sin el teorema fundamental no hay
métodos, sin métodos no hay aplicaciones, y las series cierran el curso. Es la continuación natural de
«Cálculo Diferencial» (12 episodios, ya hechos).

- **Público:** bachillerato o primeros semestres que ya vieron derivadas, y gente de datos que quiere la base.
- **Requisito:** Cálculo Diferencial (derivar). Cada episodio recuerda lo que usa.
- **Promesa del curso:** «Al terminar sabes qué es una integral, cómo se calcula con cada método y para qué sirve.»
- **Énfasis:** la matemática (video general, sirve a cualquier estudiante). La parte de Ciencia de Datos es un
  **plus corto** (~30 s, chip «Plus: Ciencia de Datos»), como en Cálculo Diferencial.
- Toda cuenta del guion se verifica con **SymPy** antes de mostrarla.

## Plantilla pedagógica (cada video, ~5 min)
La misma de Cálculo Diferencial (`series/calculo.md`), con los cambios de las reglas actuales:
intuición → fórmula → ejemplo → significado → aplicación → práctica → resumen.

| # | Escena | Qué pasa | Tiempo |
|---|---|---|---|
| 1 | **Gancho** | Pregunta o paradoja concreta con un número (no una definición) | 0:25 |
| 2 | **Sello del curso** | «Cálculo Integral #N» + mapa de los 14 temas con el actual iluminado | 0:05 |
| 3 | **Recuerda** | Una idea del video anterior que se va a usar (sin resolver el reto anterior) | 0:15 |
| 4 | **Objetivo** | «Al final de este video vas a poder…» | 0:10 |
| 5 | **¿Qué es?** | Intuición visual, sin fórmulas (3D cuando gane: áreas, sólidos, acumulación) | 0:40 |
| 6 | **¿Cómo se calcula?** | La fórmula con cada símbolo de un color y un ejemplo resuelto en 3 pasos | 1:00 |
| 7 | **¿Qué obtenemos?** | Qué significa el resultado: signo, unidades, área con signo | 0:25 |
| 8 | **¿Para qué se usa?** | Un uso en física, ingeniería o economía (cubre el tema 3.3 a lo largo del curso) | 0:20 |
| 9 | **Plus: Ciencia de Datos** | ~30 s: dónde aparece (probabilidad, AUC, esperanza, series en modelos) | 0:30 |
| 10 | **Código** | 3–5 líneas de SymPy o NumPy; Alex dice solo «Este es el código» | 0:20 |
| 11 | **Error común** | «¡Cuidado!»: la confusión típica con el ejemplo que la desmiente | 0:15 |
| 12 | **Reto + resumen** | Un ejercicio y «Déjalo en los comentarios» (no se resuelve después) + 3 ideas | 0:30 |
| 13 | **Cierre** | Próximo tema + cierre del canal (la parte «¿Te sirvió?…» dura 10 s: `finalSeg: 10`) | 0:15 |

**Formato:** fondo `rejilla`, `karaoke: true`, voz `voz_c`, 3D con look de cine frecuente (sólidos de revolución,
áreas que se llenan, rectángulos de Riemann en profundidad). Fórmulas con KaTeX en 2D encima.
**Código de colores fijo:** x / entrada = azul · f(x) / integrando = verde · dx, Δx / ancho = amarillo ·
área, integral = coral · constante C y límites de integración = morado.

## Los 14 episodios

| # | Título (≤ 60) | PUA | Palabra clave | Gancho (idea) |
|---|---|---|---|---|
| 1 | Área bajo la curva: sumas de Riemann \| Cálculo Integral #1 | I · 1.1, 1.2 | sumas de riemann | Hace unos 2 200 años, Arquímedes probó con triángulos que un trozo de parábola mide 4/3 de su triángulo inscrito |
| 2 | La integral definida \| Cálculo Integral #2 | I · 1.3 | integral definida | Tu velocímetro y la distancia: el área bajo la velocidad es lo que recorriste |
| 3 | Teorema fundamental del cálculo \| Cálculo Integral #3 | I · 1.4 | teorema fundamental del cálculo | ¿Por qué derivar y sumar áreas, que parecen tan distintos, son lo mismo al revés? |
| 4 | Integral indefinida y tabla básica \| Cálculo Integral #4 | I · 1.5, 1.6 | integral indefinida | ¿Por qué siempre se escribe «+ C»? |
| 5 | Integración por sustitución \| Cálculo Integral #5 | II · 2.1 | integración por sustitución | La regla de la cadena al revés |
| 6 | Integración por partes \| Cálculo Integral #6 | II · 2.2 | integración por partes | La regla del producto al revés (y el truco LIATE) |
| 7 | Integrales trigonométricas \| Cálculo Integral #7 | II · 2.5 | integrales trigonométricas | sen² y cos²: por qué su promedio es 1/2 (la corriente de tu casa) |
| 8 | Sustitución trigonométrica \| Cálculo Integral #8 | II · 2.3 | sustitución trigonométrica | El área de un círculo, πr², sale de una integral |
| 9 | Fracciones parciales \| Cálculo Integral #9 | II · 2.4 | fracciones parciales | Partir una fracción difícil en fracciones fáciles |
| 10 | Áreas y volúmenes de revolución \| Cálculo Integral #10 | III · 3.1 | volumen de revolución | El volumen de una esfera, 4/3 πr³, girando un semicírculo |
| 11 | Longitud de arco y teorema de Pappus \| Cálculo Integral #11 | III · 3.1 | longitud de arco | ¿Cuánto mide un cable colgado? y el volumen de una dona sin integrar |
| 12 | Integrales impropias \| Cálculo Integral #12 | III · 3.2 | integrales impropias | Una figura de área finita pero infinitamente larga (y la trompeta de Gabriel) |
| 13 | Sucesiones y series infinitas \| Cálculo Integral #13 | IV · 4.1, 4.2 | series infinitas | 1/2 + 1/4 + 1/8 + … = 1 (la paradoja de Zenón) |
| 14 | Series de potencias y de Taylor \| Cálculo Integral #14 | IV · 4.3 | series de taylor | ¿Cómo calcula tu calculadora e^x o sen x si solo sabe sumar y multiplicar? |

**3.3 Problemas de aplicación a las ciencias exactas** va repartido en la escena «¿Para qué se usa?» de cada
episodio (distancia y velocidad, trabajo, centro de masa, probabilidad, corriente alterna, etc.), y los
episodios 10–12 tienen un problema de aplicación completo.

**Plus: Ciencia de Datos** (ideas por episodio): 1 el área bajo la curva ROC (AUC) se calcula con trapecios ·
2 una densidad de probabilidad: P(a ≤ X ≤ b) es un área · 3 función de distribución acumulada (la CDF es la
integral de la densidad) · 4 la entropía y la pérdida logarítmica · 5 normalizar densidades · 6 esperanza E[X] de
una exponencial · 7 series de tiempo con estacionalidad · 8 la distribución normal y su constante √(2π) ·
9 funciones de transferencia en sistemas · 10 volumen en espacios de alta dimensión (la maldición de la
dimensionalidad) · 11 distancias a lo largo de curvas · 12 la normal integra 1 aunque va de −∞ a ∞ ·
13 la tasa de aprendizaje que decrece y suma infinita · 14 por qué el descenso de gradiente usa la aproximación
de Taylor.

## Enlaces entre videos
- Pantalla final: episodio anterior + lista. Tarjeta del «Recuerda» al episodio de Cálculo Diferencial que usa
  (p. ej. #5 sustitución → Cálculo Diferencial #8 regla de la cadena; #6 partes → #7 regla del producto).
- El #1 enlaza al final de Cálculo Diferencial (#12) y viceversa (tarjeta «sigue con Cálculo Integral»).
- Comentario fijado en cada video: el reto, con «Déjalo en los comentarios» (sin prometer la respuesta).

## Calendario sugerido (propuesta, el dueño decide)
Cálculo Diferencial sigue los martes hasta el 16 feb y F1 con Datos los jueves. Propuesta: **sábados**, del
9 ene al 10 abr 2027 (14 semanas). Alternativa: diario como Big Data.

| # | Fecha | # | Fecha |
|---|---|---|---|
| 1 | sáb 9 ene 2027 | 8 | sáb 27 feb |
| 2 | sáb 16 ene | 9 | sáb 6 mar |
| 3 | sáb 23 ene | 10 | sáb 13 mar |
| 4 | sáb 30 ene | 11 | sáb 20 mar |
| 5 | sáb 6 feb | 12 | sáb 27 mar |
| 6 | sáb 13 feb | 13 | sáb 3 abr |
| 7 | sáb 20 feb | 14 | sáb 10 abr |

## Miniaturas
Mismo formato que Cálculo Diferencial: número del episodio gigante a la izquierda, el símbolo del tema al centro
(∫, Σ, ∫∫ de revolución…), 2–3 palabras y el código de colores, para que las dos listas se vean como una familia.
