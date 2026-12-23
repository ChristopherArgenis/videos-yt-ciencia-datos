# Serie: Historia de la Computación (según el PUA de "Historia e Impacto de la Computación")

Títulos: «Tema | Historia de la Computación #N», máximo 60 caracteres (verificados con `scripts/titulo.py`).
Lista de reproducción: "Historia de la Computación: del ábaco a la Ciencia de Datos".

## Decisión: 8 episodios (6–9 min cada uno), uno o dos por bloque del PUA
El dueño pidió "máximo 10, entre menos mejor, sin perder historia". El PUA tiene 3 unidades y unos 35 temas;
agrupándolos por **idea** salen **8 episodios** que cubren todo el temario. Son más largos que el promedio
del canal (~5 min) pero dentro del rango permitido (3–10), y cada uno tiene capítulos que coinciden con los
números del PUA, para que sirva como material de estudio.

- **Público:** estudiantes de la materia (primeros semestres de computación/informática) y cualquier curioso.
- **Nivel:** divulgación con una demostración concreta por tema (hacer la cuenta como la hacía la máquina).
- **Promesa:** "Al terminar entiendes de dónde viene cada pieza de la computación… y cómo termina en la ciencia de datos."
- **Énfasis:** la historia y cómo funciona cada invento. La ciencia de datos es un **plus** corto (~30 s, chip
  morado) en cada episodio y el protagonista del episodio final.

## Cobertura del PUA
| Episodio | Unidad | Temas del PUA | Duración |
|---|---|---|---|
| 1 · Computación en la antigüedad | I | 1.1 Introducción a las ciencias de la computación · 1.2 Babilonios, egipcios, griegos, romanos, mayas | ~6 min |
| 2 · Los primeros algoritmos | I | 1.3 Influencia islámica · 1.4 Matemáticas de la India y China · 1.5 Introducción a los algoritmos · 1.6 Introducción a la lógica | ~7 min |
| 3 · De la Pascalina a Babbage | II | 2.1 Definición de computadora · 2.2 Calculadoras mecánicas · 2.3.2 Charles Babbage (2.3.2.1 Motor de diferencias · 2.3.2.2 Diferencias finitas · 2.3.2.3 Máquina analítica) | ~8 min |
| 4 · Boole, binario y compuertas | II | 2.3 Cimientos · 2.3.1 Álgebra booleana · 2.7 Números binarios y operaciones aritméticas · 2.8 Compuertas lógicas | ~7 min |
| 5 · Generaciones y Von Neumann | II | 2.4 Generaciones de las computadoras · 2.5 Arquitectura de Von Neumann · 2.6 Personajes más influyentes · 2.9 Paradigmas de la computación | ~9 min |
| 6 · La historia del software | III | 3.1 Historia de los lenguajes · 3.1.1 Paradigmas de la programación · 3.4 Ingeniería de software · 3.5 Sistemas operativos | ~9 min |
| 7 · La revolución de Internet | III | 3.2 Revolución del Internet (3.2.1 ARPANET · 3.2.2 TCP/IP · 3.2.3 World Wide Web · 3.2.4 Cloud · 3.2.5 IoT · 3.2.6 Economía digital) · 3.6 Blockchain, criptomonedas y NFTs | ~9 min |
| 8 · IA y Ciencia de Datos | III | 3.3 Inteligencia Artificial · 3.5 Bases de datos y Big Data · 3.7 Ciencia de Datos | ~9 min |

Decisiones de agrupación:
- **Blockchain va en Internet (#7)**, junto a la economía digital: es la parte del temario que habla de dinero en la red.
- **Grecia se reparte:** sus números en el #1 y su lógica y algoritmos (Aristóteles, Euclides) en el #2, donde
  están 1.5 y 1.6.
- **Personajes (2.6)** aparecen en todos los episodios con una tarjeta propia; en el #5 hay una galería que los junta.
- **Boole y Babbage (2.3)** se separan: Babbage con las máquinas (#3) y Boole con el binario y las compuertas (#4),
  porque así cada idea queda con la que la usa.

## Plantilla de cada episodio
| # | Escena | Qué pasa |
|---|---|---|
| 1 | **Gancho** (≤ 30 s) | Paradoja o pregunta concreta |
| 2 | **Sello + línea del tiempo** | "Historia de la Computación #N" + chip "Unidad I · temas 1.1–1.2" + año iluminado |
| 3 | **Recuerda + respuesta del quiz** | (desde el #2) |
| 4 | **Bloques por tema del PUA** | Un capítulo por tema, siempre igual: contexto (quién, dónde, cuándo) → cómo funciona (reconstrucción animada) → **hazlo como la máquina** (demostración) |
| 5 | **Mito vs. realidad** | Un mito popular desmentido, con fuente |
| 6 | **¿Qué queda hoy?** | Dónde está eso en tu celular o tu computadora |
| 7 | **Plus: Ciencia de Datos** | ~30 s, chip morado |
| 8 | **Quiz + resumen** | Pregunta para los comentarios (sin prometer respuesta) y las ideas clave |
| 9 | **Cierre** | Próximo episodio + cierre estándar |

Reglas: fechas y cifras con **fuente en pantalla**; reconstrucciones marcadas "Reconstrucción animada"; fotos del
dueño con "Foto: @UniversoCienciaDatos"; cuentas verificadas con SymPy; nada de imágenes ni audio de internet.
Código solo en pantalla, corto (#4, #6, #8).

## Estilo visual y música
- **Look "archivo":** fondo oscuro del canal, tarjetas con textura de papel sutil; sepia para lo anterior a 1900,
  azul del canal para lo moderno. **Línea del tiempo fija** abajo, con el año que se mueve.
- **Reconstrucciones en Remotion (SVG):** numerales mayas con puntos y barras, varillas chinas, Pascalina,
  motor de diferencias, compuertas, válvula, arquitectura de Von Neumann, paquetes de red, bloques encadenados.
- **Personas:** tarjeta tipográfica (nombre, años, lugar, una frase), sin retratos.
- **Fotos y videos del dueño** con movimiento lento (zoom y paneo), marco fino y crédito.
- **Música:** pista nueva tranquila con `scripts/make_audio.py`. Efectos grabados por el dueño cuando sea posible.

## Episodios en detalle

### 1 · Computación en la antigüedad | Historia de la Computación #1 (Unidad I: 1.1–1.2)
- **Estado:** ✅ hecho (6:01, `out/H01-Antiguedad.mp4`). Guion: `src/guiones/h01-antiguedad.json`. Sin fotos de archivo: todo reconstruido.
- **Gancho:** "Los egipcios multiplicaban usando solo el 2… y sin saberlo estaban usando binario."
- **1.1 Introducción:** qué estudian las ciencias de la computación: información, algoritmos y máquinas. Computar = seguir reglas para transformar símbolos.
- **1.2 Babilonios:** base 60 en tablillas de arcilla (por eso la hora tiene 60 minutos). **Egipcios:** multiplicar por duplicación: 13 × 12 = 156 (demostración: es binario). **Griegos:** números con letras y el problema de los números muy grandes (Arquímedes). **Romanos:** sin cero ni posición: el ábaco romano para calcular. **Mayas:** base 20, puntos y barras, y uno de los primeros ceros de la historia (la concha).
- **Hazlo como la máquina:** 13 × 12 a la egipcia; un número en maya.
- **Mito:** "Los romanos no sabían calcular" → calculaban con ábaco; los numerales eran para escribir el resultado.
- **Plus:** sistemas de numeración = formatos de datos: la misma cantidad, representaciones distintas (como int, float, texto).
- **Quiz:** ¿en qué base contaban los mayas? (20)

### 2 · Los primeros algoritmos | Historia de la Computación #2 (Unidad I: 1.3–1.6)
- **Estado:** ✅ hecho (6:19, `out/H02-Algoritmos.mp4`). Guion: `src/guiones/h02-algoritmos.json`.
- **Gancho:** "La palabra *algoritmo* es el nombre de un matemático de Bagdad."
- **1.4 India:** el cero como número y sus reglas (Brahmagupta, 628); los numerales que usamos hoy. **China:** varillas de cálculo (rojas positivas, negras negativas: números negativos siglos antes que Europa) y el ábaco suanpan.
- **1.3 Influencia islámica:** la Casa de la Sabiduría en Bagdad; al-Juarismi (~820): el álgebra, resolver x² + 10x = 39 completando el cuadrado (x = 3); de su nombre sale "algoritmo"; así llegan los numerales indios a Europa.
- **1.5 Algoritmos:** qué es (pasos finitos, precisos, con resultado). El algoritmo de Euclides: MCD(48, 18) = 6 paso a paso.
- **1.6 Lógica:** Aristóteles y el silogismo; verdadero/falso como base de todo lo que viene (enlaza con el #4).
- **Mito:** "Los números arábigos son árabes" → nacieron en la India.
- **Plus:** un modelo de machine learning es un algoritmo que aprende otro algoritmo a partir de datos.
- **Quiz:** ¿MCD(21, 14)? (7)

### 3 · De la Pascalina a Babbage | Historia de la Computación #3 (Unidad II: 2.1–2.2, 2.3.2)
- **Estado:** ✅ hecho (7:38, `out/H03-Babbage.mp4`). Guion: `src/guiones/h03-babbage.json`.
- **Gancho:** "Las tablas de números que usaban los barcos tenían errores… y un inglés diseñó una máquina para que nunca más los hubiera."
- **2.1 Definición de computadora:** entrada, proceso, memoria, salida; y que al principio "computador" era una *persona*.
- **2.2 Calculadoras mecánicas:** huesos de Napier (1617), regla de cálculo, Pascalina (1642, suma con acarreo), máquina de Leibniz (multiplica), aritmómetro (1820, la primera vendida en serie).
- **2.3.2.2 Diferencias finitas:** con x² + x + 41 (41, 43, 47, 53, 61…) la segunda diferencia es siempre 2: la tabla entera se llena **solo sumando**.
- **2.3.2.1 Motor de diferencias** (1822): la máquina que hace exactamente eso con engranajes.
- **2.3.2.3 Máquina analítica** (1837): "almacén" y "molino" = memoria y procesador; tarjetas perforadas como programa. Ada Lovelace y la Nota G (1843).
- **Mito:** "La máquina de Babbage no funcionaba" → no se terminó en su época; el Museo de Ciencias de Londres construyó el motor de diferencias n.º 2 con sus planos (1991) y funciona.
- **Plus:** las tablas impresas eran los datasets de la época, y sus errores eran "datos sucios".
- **Quiz:** ¿qué operación es la única que necesita un motor de diferencias? (sumar)

### 4 · Boole, binario y compuertas | Historia de la Computación #4 (Unidad II: 2.3.1, 2.7, 2.8)
- **Estado:** ✅ hecho (6:24, `out/H04-Boole.mp4`). Guion: `src/guiones/h04-boole.json`.
- **Gancho:** "Un profesor de matemáticas escribió en 1854 las reglas con las que hoy funciona cada chip del mundo, y murió sin ver ninguno."
- **2.3.1 Álgebra booleana:** Boole (1854): verdadero/falso como 1/0, AND, OR, NOT y sus leyes; Shannon (1937) las lleva a circuitos.
- **2.7 Números binarios:** Leibniz (1703); convertir 13 → 1101; suma binaria 1011 + 0110 = 10001; resta y negativos con complemento a dos.
- **2.8 Compuertas lógicas:** AND, OR, NOT, NAND, XOR con interruptores y tablas de verdad; el semisumador: con un XOR y un AND la máquina sabe que 1 + 1 = 10.
- **Código en pantalla:** `bin(13)` y la suma en Python (3 líneas).
- **Mito:** "Las computadoras piensan en 0 y 1" → son voltajes altos y bajos; el 0/1 es nuestra forma de leerlos.
- **Plus:** bit, byte, KB, MB…: cuánto pesa un dato (una fila de una tabla, una foto).
- **Quiz:** ¿cuánto es 1010 en decimal? (10)

### 5 · Generaciones y Von Neumann | Historia de la Computación #5 (Unidad II: 2.4–2.6, 2.9)
- **Estado:** ✅ hecho (6:57, `out/H05-Generaciones.mp4`). Guion: `src/guiones/h05-generaciones.json`.
- **Gancho:** "ENIAC pesaba unas 27 toneladas. Hoy un chip mucho más potente cabe en la punta de tu dedo."
- **2.4 Generaciones:** 1.ª válvulas (ENIAC, 1945–46) · 2.ª transistores (1947 → computadoras de los 50–60) · 3.ª circuitos integrados (1958–59) · 4.ª microprocesador (Intel 4004, 1971) · 5.ª procesamiento paralelo e IA. Una tarjeta por generación con tamaño, velocidad y ejemplo.
- **2.5 Arquitectura de Von Neumann** (1945): CPU (unidad de control + ALU), memoria que guarda **datos y programa**, entrada/salida y bus. Animación del ciclo buscar–decodificar–ejecutar con un programa de 3 instrucciones. El cuello de botella de Von Neumann. Manchester Baby (1948): el primer programa almacenado que corrió.
- **2.6 Personajes:** galería de la serie: Turing, Von Neumann, Shannon, Zuse, Hopper, las programadoras de ENIAC, Lovelace, Babbage, Boole, al-Juarismi.
- **2.9 Paradigmas de la computación:** centralizada (mainframe) → personal → distribuida/en red → móvil y en la nube → ubicua; y los que vienen (cuántica).
- **Mito:** "ENIAC fue la primera computadora" → depende de la definición (Z3 1941, Colossus 1944, ABC).
- **Plus:** la Ley de Moore con datos reales (transistores por chip a lo largo de los años, con fuente) y por qué se grafica en escala logarítmica.
- **Quiz:** ¿qué dos cosas guarda la memoria en la arquitectura de Von Neumann? (datos y programa)

### 6 · La historia del software | Historia de la Computación #6 (Unidad III: 3.1, 3.1.1, 3.4, 3.5 SO)
- **Estado:** ✅ hecho (7:23, `out/H06-Software.mp4`). Guion: `src/guiones/h06-software.json`. Retratos ilustrados con IA en `public/historia/h06/` (los mandó el dueño, solo para este video). Quiz final: ley de Brooks, 4 + 4 programadores (no se responde).
- **Gancho:** "En 1968 los expertos declararon una *crisis del software*: los programas eran tan grandes que nadie podía terminarlos."
- **3.1 Lenguajes:** código máquina → ensamblador → compiladores (Grace Hopper, 1952) → FORTRAN (1957), LISP (1958), COBOL (1959), C (1972), C++, Java (1995), Python (1991).
- **3.1.1 Paradigmas de la programación:** imperativo, estructurado, orientado a objetos, funcional, lógico; el mismo problema (sumar una lista) en tres estilos (3–4 líneas cada uno, en pantalla).
- **3.5 Sistemas operativos:** sin SO (un programa a la vez) → lotes → tiempo compartido → UNIX (1969) → MS-DOS (1981) → Windows y Mac → Linux (1991) → Android e iOS. Qué hace un SO: administrar procesador, memoria, archivos y dispositivos.
- **3.4 Ingeniería de software:** la conferencia de la OTAN de 1968, el modelo en cascada, el Manifiesto Ágil (2001), control de versiones.
- **Mito:** "Grace Hopper inventó la palabra *bug*" → la polilla de 1947 es real, pero la palabra ya existía.
- **Plus:** por qué la ciencia de datos se hace en Python: un lenguaje de alto nivel con librerías.
- **Quiz:** ¿en qué año nació UNIX? (1969)

### 7 · La revolución de Internet | Historia de la Computación #7 (Unidad III: 3.2, 3.6)
- **Estado:** ✅ hecho (7:57, `out/H07-Internet.mp4`). Guion: `src/guiones/h07-internet.json`. Ilustraciones con IA en `public/historia/h07/`. Quiz final cambiado: correo desde la app → ¿Internet, la Web o las dos? (no se responde).
- **Gancho:** "El primer mensaje de internet fue *LO*… porque el sistema se cayó al escribir *LOGIN*."
- **3.2.1 ARPANET** (1969): conmutación de paquetes; animación de un mensaje partido en paquetes.
- **3.2.2 TCP/IP:** el idioma común; el 1 de enero de 1983 ARPANET cambia a TCP/IP; capas explicadas con un sobre dentro de otro.
- **3.2.3 World Wide Web:** Tim Berners-Lee en el CERN (propuesta 1989, pública 1991): HTML, HTTP, URL. Internet ≠ Web.
- **3.2.4 Cloud computing:** de comprar servidores a rentarlos (mediados de los 2000).
- **3.2.5 IoT:** el término (1999) y los objetos conectados: sensores, casas, autos.
- **3.2.6 Economía digital:** comercio electrónico, plataformas, publicidad basada en datos.
- **3.6 Blockchain, criptomonedas y NFTs:** el documento de Bitcoin (2008), bloques encadenados por hashes (animación: cambiar un bloque rompe la cadena), criptomonedas, NFTs y su burbuja; con postura crítica (consumo de energía, especulación).
- **Mito:** "Internet y la Web son lo mismo."
- **Plus:** la Web y el IoT como las fuentes de datos más grandes de la historia.
- **Quiz:** ¿qué protocolo adoptó ARPANET en 1983? (TCP/IP)

### 8 · IA y Ciencia de Datos | Historia de la Computación #8 (Unidad III: 3.3, 3.5 BD, 3.7)
- **Gancho:** "La inteligencia artificial tiene casi 70 años. Lo que cambió no fue la idea: fueron los datos."
- **3.3 Inteligencia Artificial:** Turing (1950, "¿pueden pensar las máquinas?"), Dartmouth (1956), perceptrón (1958), los inviernos de la IA, sistemas expertos, Deep Blue (1997), aprendizaje profundo con GPUs (2012), transformers (2017) y los modelos de lenguaje.
- **3.5 Bases de datos y Big Data:** de archivos a bases de datos; el modelo relacional (Codd, 1970) y SQL (una consulta de 2 líneas en pantalla); Big Data y sus "V" (volumen, velocidad, variedad).
- **3.7 Ciencia de Datos:** el hilo de toda la serie: Hollerith y el censo de 1890 (datos en tarjetas) → Tukey (*The Future of Data Analysis*, 1962) → estadística + cómputo + datos = ciencia de datos. El ciclo: pregunta → datos → limpieza → modelo → comunicación.
- **Hazlo como la máquina:** un perceptrón que aprende la compuerta AND (enlaza con el #4 y con Cálculo #12).
- **Mito:** "La IA es nueva."
- **Cierre de la serie:** la línea del tiempo completa se enciende de punta a punta.
- **Quiz final:** ¿qué compuerta no puede aprender un perceptrón simple: AND, OR o XOR? (no se responde).
- **Estado:** ✅ hecho (6:08, `out/H08-IA-Datos.mp4`). Guion: `src/guiones/h08-ia-datos.json`. Ilustraciones con IA en `public/historia/h08/` y 3 clips de video con IA (Hollerith, ajedrez, científico de datos) en `public/historia/h08/clips/`, con rótulo.

## Enlaces entre videos
- Pantalla final: episodio anterior + lista. Tarjeta del "Recuerda" al episodio anterior.
- Cruces: #4 (binario) ↔ Cálculo #1; #8 (perceptrón) ↔ Cálculo #12 (descenso de gradiente); #8 ↔ Fútbol con Datos.
- Comentario fijado en cada video: el quiz, sin prometer respuesta. **Desde el #4:** el #4 responde el quiz del #3 (último que se responde); del #4 en adelante el quiz solo dice «Déjalo en los comentarios» y el siguiente video no lo responde (no hay «Recuerda y quiz» con respuesta).

## Calendario sugerido (martes; toma el lugar de Cálculo, que termina el 16 feb 2027)
| # | Fecha | # | Fecha |
|---|---|---|---|
| 1 | mar 23 feb 2027 | 5 | mar 23 mar |
| 2 | mar 2 mar | 6 | mar 30 mar |
| 3 | mar 9 mar | 7 | mar 6 abr |
| 4 | mar 16 mar | 8 | mar 13 abr |

## Miniaturas
Estilo del curso (#7 en adelante): pizarra oscura con brillo, el objeto del episodio grande (dibujado o la foto
del dueño recortada), 2–4 palabras y el chip "HISTORIA DE LA COMPUTACIÓN #N". Acento sepia.

---

# Materiales reales que puede mandar el dueño

La regla del canal sigue igual: **nada de imágenes, videos ni audio bajados de internet**. Lo que hace que la
serie se sienta real es **material propio**: fotos, videos y sonidos grabados por el dueño. Las personas no
salen (canal sin cara), pero **las manos sí**.

## Lista de tomas por episodio
| # | Fotos (horizontales) | Videos cortos (manos, 5–15 s) | Sonido |
|---|---|---|---|
| 1 | Ábaco; reloj de manecillas (base 60); números mayas armados con **frijoles, palitos y una concha**; un museo de antropología si lo visitas | Armar un número maya con semillas; contar con el ábaco | Cuentas del ábaco |
| 2 | Palillos chinos como varillas de cálculo (rojos y negros); una división o el MCD hecho a mano en papel | Hacer el algoritmo de Euclides con lápiz | Lápiz en papel |
| 3 | Calculadora vieja o sumadora mecánica; engranajes (reloj desarmado, juguete); regla de cálculo; una tabla de diferencias escrita a mano | Girar engranajes; llenar la tabla de diferencias sumando | Engranajes |
| 4 | Apagadores; LEDs en protoboard; compuertas (chips 74xx) o Arduino | Prender LEDs contando en binario; un circuito AND con dos botones | Clic de apagador |
| 5 | Placa madre, RAM, procesador (macro); transistores; un relé; un foco incandescente (como válvula) | Lupa recorriendo el chip; el relé haciendo clic | **Clic del relé**, ventilador |
| 6 | Tu pantalla con código (grabada por ti); una terminal; disquetes | Teclear en tu teclado | Teclado |
| 7 | Router, cable de red, módem viejo, foco inteligente o un sensor | Conectar el cable; luces del router parpadeando | Módem (si tienes uno) |
| 8 | Tu laptop con un notebook; tus apuntes; una tabla de datos impresa | Teclear y ver aparecer una gráfica | — |

Con **3–5 fotos y 2–3 videos por episodio** basta. Lo que no llegue, lo cubro con reconstrucciones animadas.

## Especificaciones técnicas
- **Fotos:** JPG o PNG, **horizontales**, 1920 px o más del lado largo, luz natural, sin flash, fondo limpio.
  Dos tomas por objeto: general y detalle.
- **Videos:** horizontales, 1080p o 4K, 30 fps, celular apoyado, 5–20 s por toma, sin voz ni música, sin caras.
- **Sonidos:** grabados aparte, cerca del objeto, en silencio, 3–5 repeticiones.
- **Evita:** logos grandes, portadas de libros, pantallas ajenas, personas en el fondo. En museos, solo si permiten fotografiar.
- **Nombres:** `h03_engranajes.mp4`, `h01_maya_frijoles.jpg`, `h05_rele_clic.m4a` (h + episodio + qué es).

## Cómo mandarlos
- **Fotos:** directo al chat.
- **Videos y sonidos:** una carpeta de Google Drive y el nombre de la carpeta. Los videos no se suben a git.

## Decisiones del dueño
- **Dominio público: aprobado.** Solo dominio público verificado, con fuente y licencia en pantalla.
- **8 episodios de 6–9 min: aprobado.**
- **3D puntual:** solo donde un objeto o máquina se entiende mejor girando (en el #1: Anticitera y el tablero romano).
