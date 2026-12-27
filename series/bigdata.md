# Serie: Big Data (según el PUA de «Datos Masivos»)

Títulos: «Tema | Big Data #N», máximo 60 caracteres (verificar con `scripts/titulo.py`).
Lista de reproducción: «Big Data: de los datos masivos a las decisiones».
**Estado: APROBADO, en espera de aprobación del dueño.**

## Decisión: 10 episodios de 5–6 min (~55 min en total)
El PUA tiene 5 unidades (32 h) y unos 40 temas. Si se agrupan por **idea**, salen 10 episodios cortos, en la media del
canal (~5 min). Cada capítulo lleva el número del tema del PUA para que sirva como material de estudio.

- **Público:** estudiantes de la materia (Lic. en Ciencia de Datos, semestres intermedios) y curiosos de tecnología.
- **Nivel:** divulgación técnica: cada idea con una animación de cómo funciona por dentro y un ejemplo con números reales.
- **Promesa:** «Al terminar sabes qué es de verdad el Big Data, cómo se guarda, cómo se procesa y cómo se convierte en decisiones.»
- **Palabra clave de la serie:** «big data» (en el título); en cada episodio, la de su tema.

## Cobertura del PUA
| # | Episodio (título tentativo) | Unidad · temas | Palabra clave | Duración |
|---|---|---|---|---|
| 1 | Qué es Big Data y por qué mueve el mundo | I · 1.1 Economía de los datos · 1.2 Industria 4.0 · 1.3 Sectores pioneros | qué es big data | ~5 min |
| 2 | De los archivos al data lake | I · 1.4 Evolución de los sistemas de gestión de datos | data lake | ~5 min |
| 3 | Las V del Big Data: verdades y mitos | II · 2.1 Fundamentos · 2.1.1 Verdades y mitos · 2.1.2 Dimensionalidad y características · 2.4 Estado del arte | las v del big data | ~5 min |
| 4 | SQL vs NoSQL: 4 formas de guardar datos | II · 2.2 Tipos de datos (estructurados, NoSQL) + IV · 4.1 Modelos (key-value, documentos, wide-column, grafos) | sql vs nosql | ~6 min |
| 5 | Sistemas distribuidos y HDFS | II · 2.1.2.1 Sistemas distribuidos + III · 3.1 Arquitectura · 3.2.2 HDFS · 3.2.4 Almacenamiento escalable | hdfs | ~6 min |
| 6 | MapReduce y Spark: procesar en paralelo | III · 3.2.5 MapReduce · 3.2.1 Hive, Drill, Impala, HBase + IV · 4.2.2.4 Pig y Spark | mapreduce | ~6 min |
| 7 | ETL: extraer, transformar y cargar | IV · 4.2 ETL (elementos, arquitectura, implementación, integración, APIs, Tableau) | etl | ~5 min |
| 8 | Big Data en la nube | III · 3.2.3 Cómputo en la nube + V · 5.3 AWS, Azure, Google BigQuery | big data en la nube | ~5 min |
| 9 | Gobernanza, roles y casos reales | III · 3.3 Gobernabilidad · 3.4 Roles + II · 2.3 Casos de estudio | gobernanza de datos | ~5 min |
| 10 | De los datos a las decisiones (final) | V · 5.1 Tipos de análisis · 5.2 KDD · 5.4 Minería · 5.5–5.6 Bibliotecas · 5.7 Visualización · 5.8 Interpretación | analítica de datos | ~7 min |

Por qué se agrupó así:
- **4.1 (modelos NoSQL) va con 2.2 (#4):** es la misma idea, cómo se guarda cada tipo de dato. Separarlos repetiría el episodio.
- **Sistemas distribuidos (2.1.2.1) va con HDFS (#5):** el PUA lo pone en fundamentos, pero se entiende mejor junto a su uso.
- **Pig y Spark (4.2.2.4) van con MapReduce (#6):** son sus sucesores; el #7 se queda con el ETL puro.
- **La nube (3.2.3) y AWS, Azure y BigQuery (5.3) se juntan (#8)**, para no hablar dos veces de lo mismo.
- **Casos de estudio (2.3) va en el #9**, con roles y gobernanza: ahí se ve quién hace qué en una empresa real.

## Plantilla de cada episodio
| # | Escena | Qué pasa |
|---|---|---|
| 1 | **Gancho** (≤ 30 s) | Pregunta o paradoja con un número real y su fuente |
| 2 | **Sello** | Clip 3D de la ciudad de datos (Blender) + «Big Data #N» + chip «Unidad X · temas…» |
| 3 | **Bloques por tema del PUA** | Contexto → **cómo funciona por dentro** (animación 3D o 2D) → ejemplo con números |
| 4 | **Mito vs. realidad** | Un mito popular desmentido, con fuente |
| 5 | **Este es el código** | 3–5 líneas en pantalla (SQL, PySpark, pandas, DuckDB) en los episodios 4, 6, 7 y 10 |
| 6 | **Quiz + resumen** | Pregunta para los comentarios («Déjalo en los comentarios», sin prometer respuesta) |
| 7 | **Cierre** | Próximo episodio + cierre estándar del canal |

Reglas: cifras con **fuente en pantalla** (IDC, Statista, informes oficiales y documentación de Apache y de los proveedores),
verificadas al escribir cada guion; ejemplos marcados «Ejemplo simplificado»; cuentas verificadas con SymPy o Python.
Las demos usan solo herramientas gratis (PySpark local, DuckDB, pandas). AWS, Azure, BigQuery y Tableau se explican, no se usan.

## Estilo visual: 3D con look de cine (la serie más 3D del canal)
- **Sello y fondo de la serie:** la «ciudad de datos» de Blender (`experimentos/ciudad-datos`). Un clip prerenderizado
  de 5–10 s por episodio, con encuadre distinto y texto 2D encima.
- **Escenas 3D en Remotion con `<Lienzo cine>`** (siempre que la idea gane con el espacio). Ejemplos por episodio:
  1. El planeta generando datos: puntos de luz por sectores.
  2. Archiveros que se vuelven un lago de datos.
  3. Cubos de las V que crecen (volumen, velocidad, variedad, veracidad, valor).
  4. Cuatro estructuras 3D: casilleros (key-value), carpetas (documentos), columnas (wide-column) y grafo.
  5. Un archivo que se parte en bloques y se replica en 3 servidores de un rack; si un servidor cae, los datos siguen.
  6. Map y Reduce como una cadena de montaje de cubos que se ordenan y se suman.
  7. Una tubería de datos con 3 estaciones (E, T, L).
  8. Centro de datos en la nube.
  9. Una ciudad con «semáforos» de permisos.
  10. Pirámide de analítica (descriptivo → prescriptivo).
- **Números, fórmulas, tablas y código en 2D encima**, con tarjeta o degradado oscuro detrás.
- **Música:** electrónica tranquila en bucle (`scripts/make_audio.py`), un tema propio para la serie.

## Enlaces y publicación
- **Enlaces:** Historia de la Computación #8 (IA y Ciencia de Datos) → Big Data #1; pantalla final y tarjetas en cadena entre episodios.
- **Calendario:** un episodio diario, del 27 dic 2026 (#1) al 5 ene 2027 (#10) (pedido del dueño; antes era semanal). Un Short por episodio con el dato del gancho.
- **Producción:** los clips de Blender tardan ~1 h por cada 5 s; se renderizan mientras se escribe el guion siguiente.
