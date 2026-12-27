import React from "react";
import { useCurrentFrame } from "remotion";
import { Card, Sticker, Stage, Words } from "../kit/kit";
import { enPalabra, leerGuion, VideoLargo, type EscenaProps, type LineaPlan } from "../kit/largo";
import { Aparece, Chip } from "../kit/futbol";
import { CierreCurso } from "../kit/curso";
import { CIAN, FondoCiudad, FuenteBD, Panel, SerieBigData } from "../kit/bigdata";
import { Lienzo } from "../kit/three/Lienzo";
import { camaraEn } from "../kit/three/Camara";
import { CadenaMapReduce, COLORES_MR, GranjaLectura, PALABRAS_MR } from "../kit/three/BigData3D";
import { C, FONT, MONO } from "../kit/theme";
import guion from "../guiones/bd06-mapreduce-spark.json";

// Big Data #6 · MapReduce y Spark (PUA Datos Masivos: III 3.2.5, 3.2.1 + IV 4.2.2.4).
// Rejilla + karaoke + voz_c. 3D con look de cine: un disco solo contra una planta de servidores (gancho) y la
// cadena map → shuffle → reduce con cubos (conteo de palabras y Spark en memoria). Cada pieza tiene un ciclo fijo
// y lo que aparece se sincroniza con la palabra dicha (enPalabra).

const p0 = (frame: number, a: number, dur: number) => Math.max(0, Math.min(1, (frame - a) / Math.max(1, dur)));
const suave = (t: number) => t * t * (3 - 2 * t);
const W = (l: LineaPlan, p: string, n = 0) => enPalabra(l, p, n);

const Titulo: React.FC<{ children: React.ReactNode; color?: string; size?: number }> = ({ children, color = C.ink, size = 34 }) => (
  <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: size, color, lineHeight: 1.15 }}>{children}</div>
);
const Sub: React.FC<{ children: React.ReactNode; color?: string; size?: number }> = ({ children, color = C.dim, size = 24 }) => (
  <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: size, color }}>{children}</div>
);
const CINE = { exposicion: 1.35, rayos: 0, bloom: 0.5, umbral: 0.8, negros: 0.25 };
const ORO = "#ffd166";

// ───────────────────────── Gancho: seis años en un día ─────────────────────────

const Gancho: React.FC<EscenaProps> = ({ lineas, frames }) => {
  const [g1, g2] = lineas;
  const frame = useCurrentFrame();
  const s = frame / 30;
  const tGranja = W(g2, "Google") / 30;
  const cerca = { pos: [2.6, 2.3, 5.2] as [number, number, number], mira: [-0.3, 0.3, 0] as [number, number, number], fov: 48 };
  const cam = camaraEn(
    [
      [0, { pos: [3.2, 2.8, 6.4], mira: [-0.3, 0.3, 0], fov: 48 }],
      [tGranja, cerca],
      [tGranja + 2.8, { pos: [0, 7.5, 15], mira: [0, 0.6, -9], fov: 50 }],
      [frames / 30, { pos: [0, 8.2, 13], mira: [0, 0.6, -10], fov: 50 }],
    ],
    s,
  );
  const atCuenta = W(g1, "20");
  const atAnios = W(g1, "6");
  const atCuantos = W(g2, "Cómo");
  const atMap = W(g2, "map");
  return (
    <>
      <Lienzo cam={cam} fondo="#03050b" ambiente={0.25} luz={{ pos: [3, 6, 5], intensidad: 0.6, color: "#cfe0ff" }} cine={CINE} bruma={{ color: "#03050b", densidad: 0.035 }}>
        <GranjaLectura s={s} tGranja={tGranja} />
      </Lienzo>
      {frame < g2.at && frame >= atCuenta && (
        <div style={{ position: "absolute", left: 80, top: 120 }}>
          <Aparece at={atCuenta}>
            <Panel color={ORO}>
              <Sub color={ORO}>1 DISCO · 100 MB/s</Sub>
              <Titulo size={44}>20 PB ÷ 100 MB/s = 200 000 000 s</Titulo>
              {frame >= atAnios && (
                <Titulo size={64} color={C.coral}>
                  ≈ 6.3 años
                </Titulo>
              )}
            </Panel>
          </Aparece>
        </div>
      )}
      {frame >= W(g2, "Google") && (
        <div style={{ position: "absolute", right: 90, top: 120, display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-end" }}>
          <Aparece at={W(g2, "Google")}>
            <Panel color={CIAN}>
              <Titulo size={44} color={CIAN}>
                Google · más de 20 PB al día
              </Titulo>
            </Panel>
          </Aparece>
          {frame >= W(g2, "100") && (
            <Aparece at={W(g2, "100")}>
              <Panel color={CIAN}>
                <Titulo size={36}>~100 000 trabajos diarios</Titulo>
              </Panel>
            </Aparece>
          )}
        </div>
      )}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 230, display: "flex", justifyContent: "center" }}>
        {frame >= atCuantos && frame < atMap && (
          <Sticker bg={ORO} color={C.bg} size={42} delay={atCuantos}>
            ¿6 años de trabajo en 1 día?
          </Sticker>
        )}
        {frame >= atMap && (
          <Sticker bg={CIAN} color={C.bg} size={50} delay={atMap}>
            MAP + REDUCE
          </Sticker>
        )}
      </div>
      <FuenteBD>
        {frame < g2.at ? "Ejemplo simplificado · ilustración 3D" : "J. Dean y S. Ghemawat, «MapReduce: Simplified Data Processing on Large Clusters», Communications of the ACM (2008)"}
      </FuenteBD>
    </>
  );
};

// ───────────────────────── La idea de MapReduce: una elección ─────────────────────────

const CASILLAS = [
  [40, 25, 15],
  [20, 35, 25],
  [30, 20, 10],
];
const CAND = ["A", "B", "C"];
const COL_CAND = [CIAN, ORO, "#c792ea"];

const Barras: React.FC<{ v: number[]; p: number; max: number; alto: number }> = ({ v, p, max, alto }) => (
  <div style={{ display: "flex", gap: 18, alignItems: "flex-end", height: alto }}>
    {v.map((x, j) => (
      <div key={j} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
        <Sub color={C.ink} size={24}>
          {Math.round(x * p)}
        </Sub>
        <div style={{ width: 52, height: (alto - 70) * (x / max) * p, background: COL_CAND[j], borderRadius: 6, boxShadow: `0 0 14px ${COL_CAND[j]}66` }} />
        <Sub color={COL_CAND[j]} size={22}>
          {CAND[j]}
        </Sub>
      </div>
    ))}
  </div>
);

const Idea: React.FC<EscenaProps> = ({ lineas }) => {
  const [i1, i2, i3] = lineas;
  const frame = useCurrentFrame();
  if (frame < i3.at) {
    const atCuenta = W(i1, "Cada");
    const pc = suave(p0(frame, atCuenta, 45)); // las tres casillas cuentan a la vez
    const atSuma = W(i1, "suman");
    const ps = suave(p0(frame, atSuma, 40));
    const totales = [0, 1, 2].map((j) => CASILLAS.reduce((a, c) => a + c[j], 0));
    const atMap = W(i2, "Map", 1);
    const atRed = W(i2, "Reduce");
    return (
      <Stage gap={26}>
        <div style={{ display: "flex", gap: 70, alignItems: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "center" }}>
            <div style={{ display: "flex", gap: 22 }}>
              {CASILLAS.map((v, c) => (
                <div key={c} style={{ opacity: frame >= i1.at + c * 6 ? 1 : 0.1 }}>
                  <Card accent={CIAN} style={{ width: 290, padding: "16px 20px", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                    <Sub color={CIAN}>CASILLA {c + 1}</Sub>
                    <Barras v={v} p={pc} max={40} alto={250} />
                  </Card>
                </div>
              ))}
            </div>
            <div style={{ opacity: frame >= atMap ? 1 : 0, height: 60 }}>
              <Chip bg={CIAN} color={C.bg} size={30}>
                MAP = cada quien cuenta lo suyo, a la vez
              </Chip>
            </div>
          </div>
          <svg width={110} height={120} style={{ opacity: ps }}>
            <path d="M10 60 H90 M70 35 L95 60 L70 85" fill="none" stroke={ORO} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "center", opacity: frame >= atSuma ? 1 : 0.1 }}>
            <Card accent={ORO} style={{ width: 340, padding: "16px 20px", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              <Sub color={ORO}>MESA CENTRAL</Sub>
              <Barras v={totales} p={ps} max={90} alto={250} />
            </Card>
            <div style={{ opacity: frame >= atRed ? 1 : 0, height: 60 }}>
              <Chip bg={ORO} color={C.bg} size={30}>
                REDUCE = se juntan y se suman
              </Chip>
            </div>
          </div>
        </div>
        <FuenteBD>Ejemplo simplificado</FuenteBD>
      </Stage>
    );
  }
  const hitos: [string, string, string, string][] = [
    ["2004", "MapReduce", "el artículo de Google", "Google"],
    ["2006", "Hadoop MapReduce", "versión libre, junto con HDFS", "Hadoop"],
  ];
  return (
    <Stage gap={36}>
      <Words text="Map*Reduce*" size={80} accent={CIAN} delay={i3.at} />
      <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
        {hitos.map(([a, t, d, pal], i) => (
          <React.Fragment key={a}>
            {i > 0 && <Titulo size={60} color={CIAN}>→</Titulo>}
            <div style={{ opacity: frame >= W(i3, pal) ? 1 : 0.12 }}>
              <Card accent={i === 0 ? ORO : CIAN} style={{ width: 520, padding: "20px 28px", textAlign: "center" }}>
                <Sub color={i === 0 ? ORO : CIAN} size={30}>
                  {a}
                </Sub>
                <Titulo size={52}>{t}</Titulo>
                <Sub color={C.dim}>{d}</Sub>
              </Card>
            </div>
          </React.Fragment>
        ))}
      </div>
      {frame >= W(i3, "HDFS") && (
        <Aparece at={W(i3, "HDFS")}>
          <Chip bg="#ffffff14" color={C.ink} size={28}>
            ← HDFS: Big Data #5
          </Chip>
        </Aparece>
      )}
      <FuenteBD>J. Dean y S. Ghemawat, «MapReduce: Simplified Data Processing on Large Clusters», OSDI (2004) · Apache Hadoop</FuenteBD>
    </Stage>
  );
};

// ───────────────────────── Contar palabras, paso a paso (3D) ─────────────────────────

const Leyenda: React.FC = () => (
  <div style={{ display: "flex", gap: 12 }}>
    {PALABRAS_MR.map((w, i) => (
      <Chip key={w} bg={COLORES_MR[i]} color={C.bg} size={26}>
        ({w}, 1)
      </Chip>
    ))}
  </div>
);

const Conteo: React.FC<EscenaProps> = ({ lineas, frames }) => {
  const [c1, c2, c3, c4, c5] = lineas;
  const frame = useCurrentFrame();
  const s = frame / 30;
  const atMap = W(c2, "map");
  const atShuf = W(c3, "shuffle");
  const atRed = W(c4, "reduce");
  const atCod = W(c5, "programa");
  const cam = camaraEn(
    [
      [0, { pos: [1.5, 3.2, 14.5], mira: [-0.3, 2.3, 0], fov: 45 }],
      [atMap / 30, { pos: [0, 2.8, 12.8], mira: [-0.3, 2.3, 0], fov: 45 }],
      [c5.at / 30, { pos: [-0.5, 3.0, 13.2], mira: [-0.6, 2.8, 0], fov: 46 }],
      [frames / 30, { pos: [-0.8, 3.2, 13.8], mira: [-0.6, 3.0, 0], fov: 46 }],
    ],
    s,
  );
  const paso = frame >= atRed ? 3 : frame >= atShuf ? 2 : frame >= atMap ? 1 : 0;
  const pasos = ["", "PASO 1 · MAP", "PASO 2 · SHUFFLE", "PASO 3 · REDUCE"];
  return (
    <>
      <Lienzo cam={cam} fondo="#03050b" ambiente={0.35} luz={{ pos: [2, 8, 6], intensidad: 0.6, color: "#cfe0ff" }} cine={CINE} bruma={{ color: "#03050b", densidad: 0.02 }}>
        <CadenaMapReduce s={s} t={{ mapa: atMap / 30 + 0.2, shuffle: atShuf / 30 + 0.2, reduce: atRed / 30 + 0.3, codigo: atCod / 30 }} />
      </Lienzo>
      <div style={{ position: "absolute", left: 80, top: 120, display: "flex", flexDirection: "column", gap: 12, alignItems: "flex-start" }}>
        {frame < c5.at && (
          <Aparece at={c1.at}>
            <Chip bg="#ffffff18" color={C.ink} size={28}>
              3 bloques de HDFS · 3 máquinas
            </Chip>
          </Aparece>
        )}
        {paso > 0 && frame < c5.at && (
          <Aparece at={[atMap, atShuf, atRed][paso - 1]}>
            <Chip bg={CIAN} color={C.bg} size={34}>
              {pasos[paso]}
            </Chip>
          </Aparece>
        )}
      </div>
      <div style={{ position: "absolute", right: 90, top: 120, display: "flex", flexDirection: "column", gap: 12, alignItems: "flex-end" }}>
        {frame >= atMap && <Leyenda />}
        {frame >= W(c2, "9") && frame < c5.at && (
          <Aparece at={W(c2, "9")}>
            <Panel color={CIAN} style={{ padding: "10px 22px" }}>
              <Titulo size={36}>9 palabras → 9 pares</Titulo>
            </Panel>
          </Aparece>
        )}
      </div>
      {frame >= atCod && (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 230, display: "flex", justifyContent: "center" }}>
          <Sticker bg={ORO} color={C.bg} size={40} delay={atCod}>
            mover el código, no los datos
          </Sticker>
        </div>
      )}
      <FuenteBD>Ejemplo simplificado · el conteo de palabras es el ejemplo de Dean y Ghemawat (2004) · ilustración 3D</FuenteBD>
    </>
  );
};

// ───────────────────────── Hive, Pig, HBase, Impala y Drill ─────────────────────────

const DiscoIcono: React.FC<{ on: number }> = ({ on }) => (
  <svg width={70} height={70} viewBox="0 0 100 100">
    <ellipse cx={50} cy={28} rx={38} ry={14} fill="#0d1a30" stroke={on > 0 ? C.coral : "#1d5a8a"} strokeWidth={5} />
    <path d="M12 28 V72 A38 14 0 0 0 88 72 V28" fill="#0d1a30" stroke={on > 0 ? C.coral : "#1d5a8a"} strokeWidth={5} />
    <ellipse cx={50} cy={28} rx={38} ry={14} fill={C.coral} fillOpacity={0.8 * on} />
  </svg>
);

const HERRAMIENTAS: [string, string, string, string, number, string][] = [
  ["Hive", "Facebook", "escribes SQL → trabajos MapReduce", "Hive", 260, ORO],
  ["Pig", "Yahoo", "guiones cortos en Pig Latin", "Pig", 220, "#f78fb3"],
  ["HBase", "Apache", "NoSQL de columnas anchas sobre HDFS (#4)", "HBase", 300, "#c792ea"],
  ["Impala", "Cloudera", "SQL interactivo, en segundos", "Impala", 240, C.green],
  ["Drill", "Apache", "SQL interactivo, sin MapReduce", "Drill", 200, CIAN],
];

const Ecosistema: React.FC<EscenaProps> = ({ lineas }) => {
  const [e1, e2, e3] = lineas;
  const frame = useCurrentFrame();
  if (frame < e2.at) {
    const atJava = W(e1, "Java");
    const atDisco = W(e1, "disco");
    const atAlgo = W(e1, "algoritmo");
    // un paso cada 12 cuadros: escribe al disco y el siguiente lo vuelve a leer; se detiene en 10
    const n = frame >= atAlgo ? Math.min(10, 1 + Math.floor((frame - atAlgo) / 12)) : 0;
    const dentro = frame >= atAlgo ? ((frame - atAlgo) % 12) / 12 : 0;
    const activo = n > 0 && n <= 10 && (frame - atAlgo) / 12 < 10 ? (n - 1) % 3 : -1;
    return (
      <Stage gap={30}>
        <Titulo size={60}>
          Los 2 problemas de <span style={{ color: CIAN }}>MapReduce</span>
        </Titulo>
        <div style={{ display: "flex", gap: 40 }}>
          <div style={{ opacity: frame >= atJava ? 1 : 0.12 }}>
            <Card accent={ORO} style={{ width: 560, minHeight: 360, padding: "22px 28px" }}>
              <Titulo size={38} color={ORO}>
                1 · Mucho código
              </Titulo>
              <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 9 }}>
                {Array.from({ length: 9 }).map((_, i) => (
                  <div key={i} style={{ height: 14, width: `${55 + ((i * 37) % 40)}%`, borderRadius: 6, background: frame >= atJava + i * 3 ? "#ffd16655" : "#ffffff10" }} />
                ))}
              </div>
              <Sub color={C.ink}>cada trabajo, en Java: largo y tedioso</Sub>
            </Card>
          </div>
          <div style={{ opacity: frame >= atDisco ? 1 : 0.12 }}>
            <Card accent={C.coral} style={{ width: 760, minHeight: 360, padding: "22px 28px" }}>
              <Titulo size={38} color={C.coral}>
                2 · Todo pasa por el disco
              </Titulo>
              <div style={{ display: "flex", gap: 34, marginTop: 18, justifyContent: "center" }}>
                {[0, 1, 2].map((k) => (
                  <div key={k} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 150, height: 70, borderRadius: 12, border: `3px solid ${activo === k ? CIAN : "#1d5a8a"}`, background: "#0d1a30", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Sub color={activo === k ? CIAN : C.dim}>paso</Sub>
                    </div>
                    <Sub color={activo === k ? C.coral : C.dim} size={20}>
                      {activo === k ? (dentro < 0.5 ? "↓ escribe" : "↑ lee") : "·"}
                    </Sub>
                    <DiscoIcono on={activo === k ? 1 - Math.abs(dentro - 0.5) * 2 : 0} />
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 14, textAlign: "center" }}>
                <Titulo size={34} color={n >= 10 ? C.coral : C.ink}>
                  {n > 0 ? `${n} ${n === 1 ? "paso" : "pasos"} → ${n} ${n === 1 ? "viaje" : "viajes"} al disco` : "\u00a0"}
                </Titulo>
              </div>
            </Card>
          </div>
        </div>
      </Stage>
    );
  }
  const atBase = e2.at;
  return (
    <Stage gap={0}>
      <Titulo size={52}>
        Encima de <span style={{ color: CIAN }}>Hadoop</span>
      </Titulo>
      <div style={{ display: "flex", gap: 22, alignItems: "flex-end", height: 420, marginTop: 24 }}>
        {HERRAMIENTAS.map(([n, quien, d, pal, alto, col], i) => {
          const l = i < 2 ? e2 : e3;
          const at = W(l, pal);
          const sube = suave(p0(frame, at, 18));
          return (
            <div key={n} style={{ width: 300, height: alto * (0.25 + 0.75 * sube), opacity: frame >= at ? 1 : 0.12, display: "flex" }}>
              <Card accent={col} style={{ width: "100%", padding: "16px 18px", display: "flex", flexDirection: "column", gap: 8 }}>
                <Titulo size={42} color={col}>
                  {n}
                </Titulo>
                <Sub color={C.ink} size={20}>
                  {quien}
                </Sub>
                {sube > 0.9 && <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 23, color: C.dim, lineHeight: 1.2 }}>{d}</div>}
              </Card>
            </div>
          );
        })}
      </div>
      <div style={{ width: 1620, padding: "14px 0", textAlign: "center", borderRadius: 14, background: "#0d1a30", border: `3px solid ${CIAN}`, opacity: frame >= atBase ? 1 : 0.2 }}>
        <Titulo size={34} color={CIAN}>
          HDFS + MapReduce (Hadoop)
        </Titulo>
      </div>
      <FuenteBD>Thusoo et al., «Hive», VLDB (2009) · Olston et al., «Pig Latin», SIGMOD (2008) · documentación de Apache HBase, Impala y Drill</FuenteBD>
    </Stage>
  );
};

// ───────────────────────── Spark: todo en memoria ─────────────────────────

const Spark: React.FC<EscenaProps> = ({ lineas, frames }) => {
  const [k1, k2, k3] = lineas;
  const frame = useCurrentFrame();
  const s = frame / 30;
  if (frame < k3.at) {
    const atMem = W(k1, "memoria");
    const inicio = k1.at / 30;
    const periodo = 4.5;
    const atFalla = W(k2, "falla");
    const atReceta = W(k2, "receta");
    const atRehace = W(k2, "calcular");
    const ciclo = Math.max(1, Math.floor((s - inicio) / periodo) + 1);
    const cam = camaraEn(
      [
        [0, { pos: [0.5, 3.0, 13.5], mira: [-0.3, 2.4, 0], fov: 45 }],
        [k2.at / 30, { pos: [-1.2, 2.8, 12.6], mira: [-1.2, 2.3, 0], fov: 45 }],
        [k3.at / 30, { pos: [-1.6, 2.8, 12.2], mira: [-1.6, 2.3, 0], fov: 45 }],
      ],
      s,
    );
    return (
      <>
        <Lienzo cam={cam} fondo="#03050b" ambiente={0.35} luz={{ pos: [2, 8, 6], intensidad: 0.6, color: "#cfe0ff" }} cine={CINE} bruma={{ color: "#03050b", densidad: 0.02 }}>
          <CadenaMapReduce s={s} t={{ mapa: 0, shuffle: 1.6, reduce: 3.1, memoria: { inicio, periodo }, falla: atFalla / 30, receta: atReceta / 30, rehace: atRehace / 30 }} />
        </Lienzo>
        <div style={{ position: "absolute", left: 80, top: 120, display: "flex", flexDirection: "column", gap: 12, alignItems: "flex-start" }}>
          <Aparece at={W(k1, "Spark")}>
            <Chip bg={C.coral} color={C.bg} size={34}>
              Spark · UC Berkeley · 2009
            </Chip>
          </Aparece>
          {frame >= atMem && (
            <Aparece at={atMem}>
              <Chip bg={CIAN} color={C.bg} size={28}>
                datos intermedios en memoria, no en disco
              </Chip>
            </Aparece>
          )}
        </div>
        <div style={{ position: "absolute", right: 90, top: 120 }}>
          <Panel color={CIAN} style={{ padding: "10px 22px" }}>
            <Sub color={CIAN}>el trabajo se repite</Sub>
            <Titulo size={40}>vuelta {ciclo}</Titulo>
          </Panel>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 230, display: "flex", justifyContent: "center" }}>
          {frame >= atFalla && frame < atReceta && (
            <Sticker bg={C.coral} color={C.bg} size={40} delay={atFalla}>
              se cae B2 → se pierde su memoria
            </Sticker>
          )}
          {frame >= atReceta && (
            <Sticker bg={C.green} color={C.bg} size={40} delay={atReceta}>
              no guarda copias: guarda la receta
            </Sticker>
          )}
        </div>
        <FuenteBD>M. Zaharia et al., «Resilient Distributed Datasets», NSDI (2012) · ejemplo simplificado · ilustración 3D</FuenteBD>
      </>
    );
  }
  void frames;
  const atSpark = W(k3, "23");
  const atHadoop = W(k3, "72");
  const filas: [string, number, number, string, number][] = [
    ["Hadoop MapReduce · 2013", 72, 2100, C.coral, atHadoop],
    ["Spark · 2014", 23, 206, CIAN, atSpark],
  ];
  return (
    <Stage gap={30}>
      <Titulo size={56}>
        Ordenar <span style={{ color: ORO }}>100 TB</span>
      </Titulo>
      <Card accent={ORO} style={{ width: 1560, padding: "26px 34px", display: "flex", flexDirection: "column", gap: 26 }}>
        {filas.map(([n, min, maq, col, at]) => {
          const p = suave(p0(frame, at, 30));
          return (
            <div key={n} style={{ display: "flex", flexDirection: "column", gap: 10, opacity: frame >= at ? 1 : 0.15 }}>
              <Titulo size={36} color={col}>
                {n}
              </Titulo>
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <Sub color={C.dim} size={22}>
                  tiempo
                </Sub>
                <div style={{ width: 1000, height: 34, background: "#ffffff10", borderRadius: 8 }}>
                  <div style={{ width: `${(min / 72) * 100 * p}%`, height: "100%", background: col, borderRadius: 8 }} />
                </div>
                <Titulo size={34}>{Math.round(min * p)} min</Titulo>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <Sub color={C.dim} size={22}>
                  máquinas
                </Sub>
                <div style={{ width: 1000, height: 34, background: "#ffffff10", borderRadius: 8 }}>
                  <div style={{ width: `${(maq / 2100) * 100 * p}%`, height: "100%", background: col, opacity: 0.6, borderRadius: 8 }} />
                </div>
                <Titulo size={34}>{Math.round(maq * p).toLocaleString("es-MX").replace(",", " ")}</Titulo>
              </div>
            </div>
          );
        })}
      </Card>
      {frame >= W(k3, "3") && (
        <Sticker bg={CIAN} color={C.bg} size={44} delay={W(k3, "3")}>
          3 veces más rápido · 10 veces menos máquinas
        </Sticker>
      )}
      <FuenteBD>sortbenchmark.org, Daytona GraySort 2014 · Apache Spark, «Spark wins Daytona Gray Sort 100TB Benchmark» (2014)</FuenteBD>
    </Stage>
  );
};

// ───────────────────────── Este es el código ─────────────────────────

const LINEAS_COD: [string, string, string, string][] = [
  ["LEER", CIAN, 'lineas = sc.textFile("libros/")', "Lee"],
  ["MAP", ORO, "pares = lineas.flatMap(lambda l: l.split()).map(lambda p: (p, 1))", "map"],
  ["REDUCE", "#c792ea", "conteo = pares.reduceByKey(lambda a, b: a + b)", "reduce"],
  ["RESULTADO", C.green, "conteo.takeOrdered(3, key=lambda x: -x[1])", "muestra"],
];

const Codigo: React.FC<EscenaProps> = ({ lineas }) => {
  const [p1] = lineas;
  const frame = useCurrentFrame();
  const ats = LINEAS_COD.map(([, , , pal]) => W(p1, pal));
  const actual = ats.filter((a) => frame >= a).length - 1;
  return (
    <Stage gap={28}>
      <Words text="Contar palabras en *Spark*" size={64} accent={CIAN} delay={p1.at} />
      <Card accent={CIAN} style={{ padding: "26px 34px", display: "flex", flexDirection: "column", gap: 20, width: 1640 }}>
        {LINEAS_COD.map(([n, col, cod], i) => (
          <div key={n} style={{ display: "flex", alignItems: "center", gap: 22, opacity: frame >= ats[i] ? (i === actual || frame >= W(p1, "etapas") ? 1 : 0.45) : 0.08 }}>
            <div style={{ width: 210, flexShrink: 0 }}>
              <Chip bg={col} color={C.bg} size={22}>
                {n}
              </Chip>
            </div>
            <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 30, color: i === actual ? col : C.ink, whiteSpace: "pre" }}>{cod}</div>
          </div>
        ))}
      </Card>
      <div style={{ opacity: frame >= ats[3] ? 1 : 0, display: "flex", alignItems: "center", gap: 18 }}>
        <Sub color={C.dim}>salida con los 3 bloques:</Sub>
        <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 32, color: C.green }}>[('data', 4), ('big', 3), ('nube', 2)]</div>
      </div>
      <FuenteBD>PySpark · ejemplo simplificado</FuenteBD>
    </Stage>
  );
};

// ───────────────────────── Mitos ─────────────────────────

const Mitos: React.FC<EscenaProps> = ({ lineas }) => {
  const [m1, m2, m3] = lineas;
  const frame = useCurrentFrame();
  const mitos: [string, string, LineaPlan, string, string, string][] = [
    ["Spark reemplazó a Hadoop", "reemplazó a MapReduce; suele correr sobre HDFS y YARN", m1, "Media", "MEDIA VERDAD", ORO],
    ["Spark siempre es 100× más rápido", "100× era el mejor caso; en el récord, ~3×", m2, "Falso", "VERDAD", C.green],
    ["Big Data = siempre un clúster", "si cabe en 1 computadora: pandas o DuckDB", m3, "Falso", "VERDAD", C.green],
  ];
  const actual = frame < m2.at ? 0 : frame < m3.at ? 1 : 2;
  const atPilas = W(m1, "HDFS");
  const atCifra = W(m2, "cifra");
  const atPandas = W(m3, "pandas");
  return (
    <Stage gap={30}>
      <div style={{ display: "flex", gap: 22 }}>
        {mitos.map(([mito, verdad, l, clave, chip, col], i) => {
          const volteo = frame >= W(l, clave);
          return (
            <div key={i} style={{ opacity: frame >= l.at ? 1 : 0.2, scale: i === actual ? "1.03" : "0.97" }}>
              <Card accent={volteo ? col : C.coral} style={{ width: 520, minHeight: 210, padding: "18px 24px" }}>
                <Chip bg={volteo ? col : C.coral} color={C.bg} size={24}>
                  {volteo ? chip : `MITO ${i + 1}`}
                </Chip>
                <div style={{ marginTop: 12, fontFamily: FONT, fontWeight: 900, fontSize: 32, color: volteo ? C.dim : C.ink, textDecoration: volteo ? "line-through" : "none" }}>{mito}</div>
                {volteo && <div style={{ marginTop: 8, fontFamily: FONT, fontWeight: 800, fontSize: 29, color: col }}>{verdad}</div>}
              </Card>
            </div>
          );
        })}
      </div>
      <div style={{ height: 270, display: "flex", alignItems: "center", justifyContent: "center" }}>
        {actual === 0 && frame >= atPilas && (
          <Aparece at={atPilas}>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "center" }}>
              {[
                ["Spark (procesa)", CIAN, W(m1, "MapReduce")],
                ["YARN (reparte las máquinas)", ORO, W(m1, "YARN")],
                ["HDFS (guarda)", C.green, atPilas],
              ].map(([t, col, at]) => (
                <div key={t as string} style={{ width: 620, padding: "10px 0", textAlign: "center", borderRadius: 12, background: "#0d1a30", border: `3px solid ${col}`, opacity: frame >= (at as number) ? 1 : 0.15 }}>
                  <Titulo size={30} color={col as string}>
                    {t}
                  </Titulo>
                </div>
              ))}
            </div>
          </Aparece>
        )}
        {actual === 1 && frame >= atCifra && (
          <Aparece at={atCifra}>
            <Panel color={ORO} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                ["mejor caso (en memoria, pasos repetidos)", 100, ORO, atCifra],
                ["récord de ordenamiento de 100 TB", 3.1, CIAN, W(m2, "récord")],
              ].map(([t, x, col, at]) => (
                <div key={t as string} style={{ display: "flex", alignItems: "center", gap: 16, opacity: frame >= (at as number) ? 1 : 0.15 }}>
                  <div style={{ width: 560 }}>
                    <Sub color={C.ink}>{t}</Sub>
                  </div>
                  <div style={{ width: 600, height: 30, background: "#ffffff10", borderRadius: 8 }}>
                    <div style={{ width: `${((x as number) / 100) * 100 * suave(p0(frame, at as number, 25))}%`, minWidth: 8, height: "100%", background: col as string, borderRadius: 8 }} />
                  </div>
                  <Titulo size={32} color={col as string}>
                    {x === 100 ? "hasta 100×" : "~3×"}
                  </Titulo>
                </div>
              ))}
            </Panel>
          </Aparece>
        )}
        {actual === 2 && frame >= W(m3, "Coordinar") && (
          <Aparece at={W(m3, "Coordinar")}>
            <Panel color={C.green}>
              <Titulo size={34}>coordinar muchas máquinas cuesta tiempo</Titulo>
              {frame >= atPandas && <Sub color={C.green}>datos que caben en 1 computadora → pandas · DuckDB</Sub>}
              {frame >= W(m3, "10") && <Sub color={ORO}>→ Big Data #10: de los datos a las decisiones</Sub>}
            </Panel>
          </Aparece>
        )}
      </div>
      <FuenteBD>
        {actual === 1 ? "sitio de Apache Spark («up to 100x faster», 2014–2019) · sortbenchmark.org (2014)" : actual === 0 ? "documentación de Apache Spark (despliegue en YARN y lectura de HDFS)" : "Ejemplo simplificado"}
      </FuenteBD>
    </Stage>
  );
};

// ───────────────────────── Reto y resumen ─────────────────────────

const Quiz: React.FC<EscenaProps> = ({ lineas }) => {
  const [r1, r2] = lineas;
  const frame = useCurrentFrame();
  if (frame < r2.at) {
    const at1000 = W(r1, "1");
    const at200 = W(r1, "200");
    return (
      <Stage gap={26}>
        <Aparece at={r1.at}>
          <Chip bg={ORO} size={34}>
            RETO · contar palabras con MapReduce
          </Chip>
        </Aparece>
        <div style={{ display: "flex", gap: 30 }}>
          {[
            ["1 000", "palabras en el texto", at1000],
            ["200", "palabras distintas", at200],
          ].map(([n, t, at]) => (
            <div key={t as string} style={{ opacity: frame >= (at as number) ? 1 : 0.12 }}>
              <Card accent={CIAN} style={{ width: 460, padding: "18px 26px", textAlign: "center" }}>
                <Titulo size={72} color={CIAN}>
                  {n}
                </Titulo>
                <Sub color={C.ink}>{t}</Sub>
              </Card>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 30 }}>
          {[
            ["¿Cuántos pares salen del map?", W(r1, "pares")],
            ["¿Cuántos resultados salen del reduce?", W(r1, "resultados")],
          ].map(([t, at]) => (
            <div key={t as string} style={{ opacity: frame >= (at as number) ? 1 : 0 }}>
              <Panel color={ORO}>
                <Titulo size={36}>{t}</Titulo>
              </Panel>
            </div>
          ))}
        </div>
        {frame >= W(r1, "Déjalo") && (
          <Sticker bg={CIAN} color={C.bg} size={36} delay={W(r1, "Déjalo")}>
            Déjalo en los comentarios
          </Sticker>
        )}
      </Stage>
    );
  }
  const ideas: [string, string, string][] = [
    ["MAP: cada máquina procesa su pedazo", CIAN, "map"],
    ["SHUFFLE + REDUCE: se agrupa y se combina", ORO, "shuffle"],
    ["SPARK: lo mismo, en memoria y con recetas", C.coral, "Spark"],
  ];
  return (
    <Stage gap={30}>
      <Words text="En *resumen*" size={72} accent={C.green} delay={r2.at} />
      <div style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "center" }}>
        {ideas.map(([t, col, pal]) => (
          <div key={t} style={{ opacity: frame >= W(r2, pal) ? 1 : 0.12 }}>
            <Card accent={col} style={{ width: 1100, textAlign: "center", padding: "16px 20px" }}>
              <Titulo size={40} color={col}>
                {t}
              </Titulo>
            </Card>
          </div>
        ))}
      </div>
    </Stage>
  );
};

const Cierre: React.FC<EscenaProps> = (p) => {
  const frame = useCurrentFrame();
  const [, x2] = p.lineas;
  return (
    <>
      {frame < x2.at && <FondoCiudad blur={6} oscuro={0.7} />}
      <CierreCurso {...p} n={7} etiqueta="PRÓXIMO · BIG DATA #7" titulo="*ETL*: extraer, transformar y cargar" sub="de datos sucios a datos listos para usar" />
    </>
  );
};

export const BD06 = leerGuion(guion);

export const BD06MapReduce: React.FC = () => (
  <VideoLargo
    guion={BD06}
    escenas={{
      gancho: Gancho,
      serie: ({ frames }) => <SerieBigData n={6} unidad="PUA Datos Masivos · Unidad III temas 3.2.5 y 3.2.1 · Unidad IV tema 4.2.2.4" frames={frames} />,
      idea: Idea,
      conteo: Conteo,
      ecosistema: Ecosistema,
      spark: Spark,
      codigo: Codigo,
      mitos: Mitos,
      quiz: Quiz,
      cierre: Cierre,
    }}
  />
);
