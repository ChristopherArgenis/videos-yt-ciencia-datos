import React from "react";
import { useCurrentFrame } from "remotion";
import { Card, Sticker, Stage, Words } from "../kit/kit";
import { enPalabra, leerGuion, VideoLargo, type EscenaProps, type LineaPlan } from "../kit/largo";
import { Aparece, Chip } from "../kit/futbol";
import { CierreCurso } from "../kit/curso";
import { CIAN, FondoCiudad, FuenteBD, Panel, SerieBigData } from "../kit/bigdata";
import { Lienzo } from "../kit/three/Lienzo";
import { camaraEn } from "../kit/three/Camara";
import { BarrioSnow, CiudadSerie, EscaleraAnalitica, TEMAS_SERIE, TuberiaKDD } from "../kit/three/BigData3D";
import { C, FONT, MONO } from "../kit/theme";
import { azar } from "../kit/three/Espacio";
import guion from "../guiones/bd10-decisiones.json";

// Big Data #10 (final) · De los datos a las decisiones (PUA Datos Masivos: V 5.1, 5.2, 5.4–5.8). Rejilla + karaoke + voz_c.
// 3D con look de cine: la maqueta del barrio de Snow (una marca por muerte cada 0.1 s hasta que quitan la manija), la
// escalera de los 4 tipos de análisis, la tubería KDD (1.2 s por estación) y la ciudad de la serie (un edificio por
// episodio). Todo lo que aparece se sincroniza con la palabra dicha (enPalabra).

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
const ROJO = "#ff4d4d";
const NARANJA = "#ff9f43";
const VIOLETA = "#c792ea";
const VERDE = "#3ddc84";

// ───────────────────────── Gancho: John Snow ─────────────────────────

const Gancho: React.FC<EscenaProps> = ({ lineas, frames }) => {
  const [g1, g2, g3] = lineas;
  const frame = useCurrentFrame();
  const s = frame / 30;
  const atMuertos = W(g2, "muerto");
  const atManija = W(g2, "manija");
  const cam = camaraEn(
    [
      [0, { pos: [0, 12, 13], mira: [0, 0, 0], fov: 44 }],
      [atMuertos / 30, { pos: [0, 10, 10], mira: [0, 0.5, 0], fov: 44 }],
      [atManija / 30, { pos: [2.5, 6, 7], mira: [0, 1, 0], fov: 44 }],
      [frames / 30, { pos: [3, 6.5, 8], mira: [0, 1, 0], fov: 44 }],
    ],
    s,
  );
  return (
    <>
      <Lienzo cam={cam} fondo="#02040a" ambiente={0.25} luz={{ pos: [3, 8, 5], intensidad: 0.5, color: "#cfe0ff" }} cine={CINE} bruma={{ color: "#02040a", densidad: 0.025 }}>
        <BarrioSnow s={s} tMuertes={atMuertos / 30} tManija={atManija / 30} />
      </Lienzo>
      <div style={{ position: "absolute", left: 80, top: 120, display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-start" }}>
        <Aparece at={g1.at}>
          <Panel color={ROJO}>
            <Sub color={ROJO}>LONDRES · 1854 · CÓLERA</Sub>
            {frame >= W(g1, "500") && <Titulo size={44}>más de 500 muertes en 10 días</Titulo>}
            {frame >= W(g1, "Nadie") && <Sub color={C.ink}>nadie sabe por qué</Sub>}
          </Panel>
        </Aparece>
        {frame >= W(g2, "Snow") && (
          <Aparece at={W(g2, "Snow")}>
            <Chip bg={CIAN} color={C.bg} size={26}>
              John Snow marca cada muerte en un mapa
            </Chip>
          </Aparece>
        )}
        {frame >= W(g2, "bomba") && (
          <Aparece at={W(g2, "bomba")}>
            <Chip bg="#ffffff18" color={C.ink} size={26}>
              se amontonan alrededor de una bomba de agua
            </Chip>
          </Aparece>
        )}
        {frame >= atManija && (
          <Aparece at={atManija}>
            <Chip bg={ORO} color={C.bg} size={28}>
              8 de septiembre: quitan la manija
            </Chip>
          </Aparece>
        )}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 230, display: "flex", justifyContent: "center" }}>
        {frame >= W(g3, "decisión") && (
          <Sticker bg={ORO} color={C.bg} size={44} delay={W(g3, "decisión")}>
            datos → decisión
          </Sticker>
        )}
      </div>
      <FuenteBD>J. Snow, «On the Mode of Communication of Cholera» (1855) · maqueta 3D inventada, no es el mapa original</FuenteBD>
    </>
  );
};

// ───────────────────────── Tipos de análisis (3D) ─────────────────────────

const PREGUNTAS_AN: [string, string, string, string][] = [
  ["Descriptivo", "¿qué pasó?", "vendimos 20 % menos en marzo", CIAN],
  ["Diagnóstico", "¿por qué pasó?", "cerraron la calle por obras", VIOLETA],
  ["Predictivo", "¿qué va a pasar?", "abril bajará otro 5 %", ORO],
  ["Prescriptivo", "¿qué conviene hacer?", "cupones a quien no ha vuelto", VERDE],
];

const Tipos: React.FC<EscenaProps> = ({ lineas, frames }) => {
  const [t1, t2, t3, t4] = lineas;
  const frame = useCurrentFrame();
  const s = frame / 30;
  const ats = [W(t2, "descriptivo"), W(t2, "diagnóstico"), W(t3, "predictivo"), W(t3, "prescriptivo")];
  const cam = camaraEn(
    [
      [0, { pos: [-1, 6, 17], mira: [1, 3.2, 0], fov: 46 }],
      [ats[3] / 30, { pos: [2, 6.5, 16.5], mira: [2, 3.6, 0], fov: 46 }],
      [frames / 30, { pos: [2.5, 6.8, 17], mira: [2, 3.6, 0], fov: 46 }],
    ],
    s,
  );
  const atras = frame >= W(t4, "atrás");
  const adelante = frame >= W(t4, "adelante");
  return (
    <>
      <Lienzo cam={cam} fondo="#03050b" ambiente={0.35} luz={{ pos: [2, 8, 6], intensidad: 0.6, color: "#cfe0ff" }} cine={CINE} bruma={{ color: "#03050b", densidad: 0.02 }}>
        <EscaleraAnalitica s={s} tOn={ats.map((a) => a / 30)} />
      </Lienzo>
      <div style={{ position: "absolute", left: 80, top: 110, display: "flex", flexDirection: "column", gap: 10, alignItems: "flex-start" }}>
        {frame < ats[0] && (
          <Aparece at={t1.at}>
            <Panel color={CIAN}>
              <Titulo size={40}>4 preguntas, cada una más difícil</Titulo>
            </Panel>
          </Aparece>
        )}
        {PREGUNTAS_AN.map(([n, q, ej, col], i) =>
          frame >= ats[i] ? (
            <Aparece key={n} at={ats[i]}>
              <div style={{ display: "flex", gap: 14, alignItems: "center", outline: (i < 2 && atras && !adelante) || (i >= 2 && adelante) ? `3px solid ${col}` : "none", borderRadius: 14 }}>
                <Panel color={col} style={{ padding: "8px 18px", width: 560 }}>
                  <Titulo size={30} color={col}>
                    {n}: {q}
                  </Titulo>
                  <Sub color={C.ink} size={20}>
                    {ej}
                  </Sub>
                </Panel>
              </div>
            </Aparece>
          ) : null,
        )}
      </div>
      <div style={{ position: "absolute", right: 90, top: 120, display: "flex", flexDirection: "column", gap: 10, alignItems: "flex-end" }}>
        {atras && (
          <Chip bg="#ffffff18" color={C.ink} size={24}>
            ← miran hacia atrás: 1 y 2
          </Chip>
        )}
        {adelante && (
          <Chip bg={ORO} color={C.bg} size={24}>
            miran hacia adelante: 3 y 4 →
          </Chip>
        )}
        {frame >= W(t4, "valor") && (
          <Aparece at={W(t4, "valor")}>
            <Panel color={VERDE}>
              <Sub color={VERDE}>más arriba = más valor</Sub>
              {frame >= W(t4, "difícil") && <Sub color={ROJO}>y más difícil acertar</Sub>}
            </Panel>
          </Aparece>
        )}
      </div>
      <FuenteBD>Ejemplo simplificado · ilustración 3D</FuenteBD>
    </>
  );
};

// ───────────────────────── KDD (3D) ─────────────────────────

const Kdd: React.FC<EscenaProps> = ({ lineas, frames }) => {
  const [k1, k2, k3] = lineas;
  const frame = useCurrentFrame();
  const s = frame / 30;
  const ats = [W(k2, "seleccionan"), W(k2, "limpian"), W(k2, "transforman"), W(k3, "minería"), W(k3, "interpretación")];
  const cam = camaraEn(
    [
      [0, { pos: [0, 6, 17], mira: [0, 1.6, 0], fov: 46 }],
      [ats[3] / 30, { pos: [1.5, 5, 15], mira: [1.5, 1.6, 0], fov: 46 }],
      [frames / 30, { pos: [2, 5.2, 15.5], mira: [1.5, 1.6, 0], fov: 46 }],
    ],
    s,
  );
  return (
    <>
      <Lienzo cam={cam} fondo="#03050b" ambiente={0.35} luz={{ pos: [2, 8, 6], intensidad: 0.6, color: "#cfe0ff" }} cine={CINE} bruma={{ color: "#03050b", densidad: 0.018 }}>
        <TuberiaKDD s={s} tInicio={k1.at / 30} tOn={ats.map((a) => a / 30)} />
      </Lienzo>
      <div style={{ position: "absolute", left: 80, top: 120, display: "flex", flexDirection: "column", gap: 12, alignItems: "flex-start" }}>
        <Aparece at={k1.at}>
          <Panel color={CIAN}>
            <Titulo size={44}>KDD</Titulo>
            {frame >= W(k1, "descubrimiento") && <Sub color={C.ink}>descubrimiento de conocimiento en bases de datos</Sub>}
            {frame >= W(k1, "1996") && <Sub color={C.dim}>Fayyad, Piatetsky-Shapiro y Smyth, 1996</Sub>}
          </Panel>
        </Aparece>
      </div>
      <div style={{ position: "absolute", right: 90, top: 120, display: "flex", flexDirection: "column", gap: 10, alignItems: "flex-end" }}>
        {frame >= W(k3, "real") && (
          <Aparece at={W(k3, "real")}>
            <Panel color={ORO}>
              <Sub color={ORO}>¿el patrón es...</Sub>
              <Titulo size={32}>real · nuevo · útil?</Titulo>
            </Panel>
          </Aparece>
        )}
        {frame >= W(k3, "regresa") && (
          <Aparece at={W(k3, "regresa")}>
            <Chip bg={ROJO} color={C.bg} size={26}>
              si no: ← regresa a un paso anterior
            </Chip>
          </Aparece>
        )}
      </div>
      <FuenteBD>U. Fayyad, G. Piatetsky-Shapiro y P. Smyth, «From Data Mining to Knowledge Discovery in Databases», AI Magazine (1996)</FuenteBD>
    </>
  );
};

// ───────────────────────── Minería: 3 tareas ─────────────────────────

const PUNTOS = (() => {
  const r = azar(55);
  return Array.from({ length: 24 }, (_, i) => {
    const g = i % 3;
    const cx = [70, 200, 140][g], cy = [80, 90, 200][g];
    return { g, x: cx + (r() - 0.5) * 80, y: cy + (r() - 0.5) * 70, x0: 20 + r() * 240, y0: 20 + r() * 220 };
  });
})();
const COL3 = [CIAN, ORO, VERDE];

const Mineria: React.FC<EscenaProps> = ({ lineas }) => {
  const [m1, m2] = lineas;
  const frame = useCurrentFrame();
  const atCl = W(m1, "Clasificar");
  const atNuevo = W(m1, "basura");
  const atAg = W(m2, "Agrupar");
  const atAs = W(m2, "asociar");
  const pg = suave(p0(frame, W(m2, "grupos"), 40));
  const panel = (titulo: string, col: string, at: number, hijo: React.ReactNode) => (
    <div style={{ opacity: frame >= at ? 1 : 0.1 }}>
      <Card accent={col} style={{ width: 520, padding: "16px 20px", display: "flex", flexDirection: "column", gap: 10, alignItems: "center" }}>
        <Chip bg={col} color={C.bg} size={26}>
          {titulo}
        </Chip>
        {hijo}
      </Card>
    </div>
  );
  // clasificación: 2 clases separadas por una línea; el punto nuevo llega gris y toma el color de su lado
  const clas = (
    <svg width={280} height={260}>
      <line x1={40} y1={250} x2={250} y2={10} stroke={C.dim} strokeWidth={3} strokeDasharray="8 6" />
      {PUNTOS.slice(0, 18).map((p, i) => {
        const lado = p.y0 < 260 - (p.x0 * 240) / 210 ? 0 : 1;
        return <circle key={i} cx={p.x0} cy={p.y0} r={8} fill={lado ? ROJO : CIAN} />;
      })}
      {frame >= atNuevo && <circle cx={190} cy={190} r={13} fill={frame >= atNuevo + 20 ? ROJO : "#9aa3b8"} stroke="#ffffff" strokeWidth={3} />}
    </svg>
  );
  const agr = (
    <svg width={280} height={260}>
      {PUNTOS.map((p, i) => (
        <circle key={i} cx={p.x0 + (p.x - p.x0) * pg} cy={p.y0 + (p.y - p.y0) * pg} r={8} fill={pg >= 1 ? COL3[p.g] : "#9aa3b8"} />
      ))}
    </svg>
  );
  const tickets: [string, string][] = [
    ["🍞 🥛 ☕", "1"],
    ["🍞 🥛", "2"],
    ["☕ 🍪", "3"],
    ["🍞 🥛 🍪", "4"],
  ];
  const asoc = (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "center", height: 260, justifyContent: "center" }}>
      <div style={{ display: "flex", gap: 10 }}>
        {tickets.map(([t, n]) => (
          <div key={n} style={{ background: "#ffffff12", borderRadius: 10, padding: "8px 10px", fontSize: 30 }}>
            {t}
          </div>
        ))}
      </div>
      {frame >= W(m2, "juntas") && (
        <Titulo size={30} color={VIOLETA}>
          🍞 → 🥛 en 3 de 4 tickets
        </Titulo>
      )}
    </div>
  );
  return (
    <Stage gap={30}>
      <Words text="Minería de datos: *3 tareas*" size={60} accent={CIAN} delay={m1.at} />
      <div style={{ display: "flex", gap: 24 }}>
        {panel("CLASIFICAR", CIAN, atCl, clas)}
        {panel("AGRUPAR", VERDE, atAg, agr)}
        {panel("ASOCIAR", VIOLETA, atAs, asoc)}
      </div>
      <FuenteBD>Ejemplo simplificado</FuenteBD>
    </Stage>
  );
};

// ───────────────────────── Este es el código ─────────────────────────

const COD: [string, string, string][] = [
  ["import pandas as pd", "pandas", "c1"],
  ["from sklearn.tree import DecisionTreeClassifier", "scikit", "c1"],
  ['df = pd.read_csv("clientes.csv")', "tabla", "c1"],
  ['modelo = DecisionTreeClassifier(max_depth=3).fit(df[["visitas", "gasto"]], df["se_fue"])', "entrenamos", "c1"],
  ["print(modelo.predict([[1, 200]]))", "preguntamos", "c2"],
];

const Codigo: React.FC<EscenaProps> = ({ lineas }) => {
  const [c1, c2] = lineas;
  const frame = useCurrentFrame();
  const ats = COD.map(([, pal, l]) => W(l === "c1" ? c1 : c2, pal));
  let actual = -1;
  ats.forEach((a, i) => {
    if (frame >= a && (actual < 0 || a >= ats[actual])) actual = i;
  });
  const atResp = W(c2, "responde");
  const atArbol = ats[3];
  const nodo = (x: number, y: number, t: string, col: string, on: boolean) => (
    <g opacity={on ? 1 : 0.15}>
      <rect x={x - 80} y={y - 22} width={160} height={44} rx={10} fill="#0d1526" stroke={col} strokeWidth={3} />
      <text x={x} y={y + 8} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={18} fill={col}>
        {t}
      </text>
    </g>
  );
  const camino = frame >= atResp;
  return (
    <Stage gap={24}>
      <Words text="Este es el *código*" size={60} accent={CIAN} delay={c1.at} />
      <Card accent={CIAN} style={{ padding: "20px 28px", display: "flex", flexDirection: "column", gap: 10, width: 1720 }}>
        {COD.map(([cod], i) => (
          <div key={i} style={{ fontFamily: MONO, fontWeight: 700, fontSize: 25, whiteSpace: "pre", color: i === actual ? CIAN : C.ink, opacity: frame >= ats[i] ? 1 : 0.08 }}>
            {cod}
          </div>
        ))}
      </Card>
      <div style={{ display: "flex", gap: 40, alignItems: "center" }}>
        <svg width={660} height={250} style={{ opacity: frame >= atArbol ? 1 : 0.1 }}>
          <line x1={330} y1={40} x2={200} y2={120} stroke={camino ? ORO : C.dim} strokeWidth={4} />
          <line x1={330} y1={40} x2={500} y2={120} stroke={C.dim} strokeWidth={4} />
          <line x1={200} y1={120} x2={100} y2={210} stroke={C.dim} strokeWidth={4} />
          <line x1={200} y1={120} x2={300} y2={210} stroke={camino ? ORO : C.dim} strokeWidth={4} />
          {nodo(330, 40, "¿visitas < 2?", CIAN, true)}
          {nodo(200, 120, "¿gasto < 300?", CIAN, true)}
          {nodo(500, 120, "se queda", VERDE, true)}
          {nodo(100, 210, "se queda", VERDE, true)}
          {nodo(300, 210, "se va", ROJO, true)}
        </svg>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {frame >= ats[4] && (
            <Panel color={ORO}>
              <Sub color={ORO}>cliente nuevo: 1 visita · 200 pesos</Sub>
              {camino && <Titulo size={34}>[1] → probablemente se va</Titulo>}
            </Panel>
          )}
          {frame >= W(c2, "Spark") && (
            <div style={{ display: "flex", gap: 10 }}>
              {[
                ["pandas", CIAN],
                ["scikit-learn", ORO],
                ["matplotlib", VERDE],
                ["Spark MLlib", NARANJA],
              ].map(([t, col]) => (
                <Chip key={t} bg={col} color={C.bg} size={22}>
                  {t}
                </Chip>
              ))}
            </div>
          )}
        </div>
      </div>
      <FuenteBD>Ejemplo simplificado · datos de ejemplo</FuenteBD>
    </Stage>
  );
};

// ───────────────────────── Anscombe ─────────────────────────

const AX = [10, 8, 13, 9, 11, 14, 6, 4, 12, 7, 5];
const AX4 = [8, 8, 8, 8, 8, 8, 8, 19, 8, 8, 8];
const AY = [
  [8.04, 6.95, 7.58, 8.81, 8.33, 9.96, 7.24, 4.26, 10.84, 4.82, 5.68],
  [9.14, 8.14, 8.74, 8.77, 9.26, 8.1, 6.13, 3.1, 9.13, 7.26, 4.74],
  [7.46, 6.77, 12.74, 7.11, 7.81, 8.84, 6.08, 5.39, 8.15, 6.42, 5.73],
  [6.58, 5.76, 7.71, 8.84, 8.47, 7.04, 5.25, 12.5, 5.56, 7.91, 6.89],
];

const Anscombe: React.FC<EscenaProps> = ({ lineas }) => {
  const [v1, v2] = lineas;
  const frame = useCurrentFrame();
  const atGraf = W(v2, "graficarlas");
  const resumen: [string, string][] = [
    ["media de x", "9"],
    ["media de y", "7.50"],
    ["varianza de x", "11"],
    ["correlación", "0.816"],
    ["recta", "y = 3 + 0.5x"],
  ];
  const sx = (x: number) => 20 + ((x - 2) / 18) * 340;
  const sy = (y: number) => 230 - ((y - 2) / 12) * 210;
  return (
    <Stage gap={24}>
      <Words text="El cuarteto de *Anscombe*" size={60} accent={CIAN} delay={v1.at} />
      <div style={{ display: "flex", gap: 22 }}>
        {AY.map((ys, k) => {
          const xs = k === 3 ? AX4 : AX;
          const pts = suave(p0(frame, atGraf + k * 8, 20));
          return (
            <Card key={k} accent={[CIAN, ORO, VIOLETA, VERDE][k]} style={{ width: 400, padding: "12px 16px", display: "flex", flexDirection: "column", gap: 4 }}>
              <Sub color={[CIAN, ORO, VIOLETA, VERDE][k]}>conjunto {["I", "II", "III", "IV"][k]}</Sub>
              {frame < atGraf
                ? resumen.map(([a, b]) => (
                    <div key={a} style={{ display: "flex", justifyContent: "space-between", opacity: frame >= W(v1, a.split(" ")[0] === "recta" ? "recta" : a.split(" ")[0]) ? 1 : 0.12 }}>
                      <Sub color={C.dim} size={20}>
                        {a}
                      </Sub>
                      <Sub color={C.ink} size={22}>
                        {b}
                      </Sub>
                    </div>
                  ))
                : (
                  <svg width={370} height={240}>
                    <line x1={20} y1={230} x2={360} y2={230} stroke={C.dim} strokeWidth={2} />
                    <line x1={20} y1={10} x2={20} y2={230} stroke={C.dim} strokeWidth={2} />
                    <line x1={sx(3)} y1={sy(3 + 0.5 * 3)} x2={sx(20)} y2={sy(3 + 0.5 * 20)} stroke={C.coral} strokeWidth={3} opacity={0.8} />
                    {xs.map((x, i) => (
                      <circle key={i} cx={sx(x)} cy={sy(ys[i])} r={7 * pts} fill={[CIAN, ORO, VIOLETA, VERDE][k]} />
                    ))}
                  </svg>
                )}
            </Card>
          );
        })}
      </div>
      {frame >= W(v2, "engañan") && (
        <Sticker bg={ORO} color={C.bg} size={40} delay={W(v2, "engañan")}>
          los resúmenes engañan; la gráfica no
        </Sticker>
      )}
      <FuenteBD>F. J. Anscombe, «Graphs in Statistical Analysis», The American Statistician (1973) · datos reales del cuarteto</FuenteBD>
    </Stage>
  );
};

// ───────────────────────── Interpretar ─────────────────────────

const MESES = ["E", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
const TEMP = [0.15, 0.2, 0.35, 0.5, 0.7, 0.9, 1, 0.95, 0.75, 0.5, 0.3, 0.18];

const Interpretar: React.FC<EscenaProps> = ({ lineas }) => {
  const [i1, i2] = lineas;
  const frame = useCurrentFrame();
  const atCalor = W(i1, "calor", 1);
  const linea = (f: (t: number) => number, col: string, at: number) => {
    const p = p0(frame, at, 30);
    const n = Math.max(1, Math.round(1 + p * 11));
    return <polyline points={TEMP.slice(0, n).map((t, i) => `${40 + i * 70},${300 - f(t) * 240}`).join(" ")} fill="none" stroke={col} strokeWidth={6} strokeLinejoin="round" />;
  };
  return (
    <Stage gap={26}>
      <Words text="Correlación no es *causa*" size={60} accent={CIAN} delay={i1.at} />
      <div style={{ display: "flex", gap: 40, alignItems: "center" }}>
        <Card accent={CIAN} style={{ padding: "16px 20px" }}>
          <svg width={860} height={340}>
            {MESES.map((m, i) => (
              <text key={i} x={40 + i * 70} y={332} textAnchor="middle" fontFamily={MONO} fontSize={18} fill={C.dim}>
                {m}
              </text>
            ))}
            {frame >= W(i1, "helados") && linea((t) => t * 0.9 + 0.05, CIAN, W(i1, "helados"))}
            {frame >= W(i1, "golpes") && linea((t) => t * 0.8, ROJO, W(i1, "golpes"))}
            {frame >= atCalor && linea((t) => t * 0.95 + 0.03, ORO, atCalor)}
          </svg>
        </Card>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {frame >= W(i1, "helados") && <Chip bg={CIAN} color={C.bg} size={26}>helados vendidos</Chip>}
          {frame >= W(i1, "golpes") && <Chip bg={ROJO} color={C.bg} size={26}>golpes de calor</Chip>}
          {frame >= W(i1, "causan") && (
            <Titulo size={34} color={C.coral}>
              ¿uno causa el otro? No.
            </Titulo>
          )}
          {frame >= atCalor && <Chip bg={ORO} color={C.bg} size={26}>la causa común: el calor</Chip>}
        </div>
      </div>
      {frame >= i2.at && (
        <Aparece at={i2.at}>
          <div style={{ display: "flex", gap: 16 }}>
            {[
              ["¿es real?", "real", CIAN],
              ["¿por qué ocurre?", "ocurre", VIOLETA],
              ["¿qué decisión justifica?", "decisión", VERDE],
            ].map(([t, pal, col]) => (
              <div key={t} style={{ opacity: frame >= W(i2, pal) ? 1 : 0.1 }}>
                <Panel color={col} style={{ padding: "10px 20px" }}>
                  <Titulo size={32} color={col}>
                    {t}
                  </Titulo>
                </Panel>
              </div>
            ))}
          </div>
        </Aparece>
      )}
      <FuenteBD>Ejemplo simplificado</FuenteBD>
    </Stage>
  );
};

// ───────────────────────── Mitos ─────────────────────────

const Mitos: React.FC<EscenaProps> = ({ lineas }) => {
  const [x1, x2, x3] = lineas;
  const frame = useCurrentFrame();
  const mitos: [string, string, LineaPlan, string, string, string][] = [
    ["cerveza y pañales juntos venden más", "análisis de 1992; la tienda no movió nada", x1, "cuento", "CUENTO EXAGERADO", ORO],
    ["más datos siempre es mejor", "datos sucios o sesgados responden peor", x2, "Falso", "FALSO", VERDE],
    ["el modelo decide solo", "el modelo sugiere; decide una persona", x3, "Falso", "FALSO", VERDE],
  ];
  const actual = frame < x2.at ? 0 : frame < x3.at ? 1 : 2;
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
      <div style={{ height: 260, display: "flex", alignItems: "center", justifyContent: "center" }}>
        {actual === 0 && frame >= W(x1, "cerveza") && (
          <Aparece at={W(x1, "cerveza")}>
            <Panel color={ORO} style={{ display: "flex", gap: 30, alignItems: "center" }}>
              <div style={{ fontSize: 80 }}>🍺 + 🧷</div>
              {frame >= W(x1, "1992") && (
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <Sub color={C.ink}>1992 · análisis para una cadena de farmacias</Sub>
                  {frame >= W(x1, "nunca") && <Sub color={ORO}>la tienda nunca movió los productos</Sub>}
                </div>
              )}
            </Panel>
          </Aparece>
        )}
        {actual === 1 && frame >= W(x2, "sucios") && (
          <Aparece at={W(x2, "sucios")}>
            <div style={{ display: "flex", gap: 40, alignItems: "center" }}>
              <Panel color={ROJO}>
                <Sub color={ROJO}>MUCHOS DATOS SUCIOS</Sub>
                <Titulo size={40}>respuesta peor</Titulo>
              </Panel>
              {frame >= W(x2, "limpios") && (
                <Panel color={VERDE}>
                  <Sub color={VERDE}>POCOS DATOS LIMPIOS</Sub>
                  <Titulo size={40}>respuesta mejor</Titulo>
                </Panel>
              )}
            </div>
          </Aparece>
        )}
        {actual === 2 && frame >= W(x3, "sugiere") && (
          <Aparece at={W(x3, "sugiere")}>
            <div style={{ display: "flex", gap: 30, alignItems: "center" }}>
              <Chip bg={CIAN} color={C.bg} size={30}>
                modelo: sugiere
              </Chip>
              <Titulo size={50} color={C.dim}>
                →
              </Titulo>
              {frame >= W(x3, "personas") && (
                <Chip bg={ORO} color={C.bg} size={30}>
                  👤 persona: decide y responde
                </Chip>
              )}
            </div>
          </Aparece>
        )}
      </div>
      <FuenteBD>{actual === 0 ? "The Register (2006) e ITBusiness: el origen en Osco Drug (1992) y la leyenda" : "Ejemplo simplificado"}</FuenteBD>
    </Stage>
  );
};

// ───────────────────────── La serie completa (3D) ─────────────────────────

const PAL_SERIE = ["Big", "sus", "lakes", "SQL", "HDFS", "MapReduce", "ETL", "nube", "gobierna", "decisión"];

const SerieCompleta: React.FC<EscenaProps> = ({ lineas, frames }) => {
  const [f1, f2] = lineas;
  const frame = useCurrentFrame();
  const s = frame / 30;
  const ats = PAL_SERIE.map((p, i) => W(i === 9 ? f2 : f1, p));
  const cam = camaraEn(
    [
      [0, { pos: [-8, 8, 18], mira: [-6, 2, 0], fov: 46 }],
      [ats[8] / 30, { pos: [8, 8, 18], mira: [6, 2, 0], fov: 46 }],
      [ats[9] / 30, { pos: [0, 12, 22], mira: [1, 2, 0], fov: 50 }],
      [frames / 30, { pos: [0, 12.5, 23], mira: [1, 2, 0], fov: 50 }],
    ],
    s,
  );
  return (
    <>
      <Lienzo cam={cam} fondo="#03050b" ambiente={0.35} luz={{ pos: [2, 8, 6], intensidad: 0.6, color: "#cfe0ff" }} cine={CINE} bruma={{ color: "#03050b", densidad: 0.015 }}>
        <CiudadSerie s={s} tOn={ats.map((a) => a / 30)} />
      </Lienzo>
      <div style={{ position: "absolute", left: 80, top: 120 }}>
        <Aparece at={f1.at}>
          <Panel color={CIAN} style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <Sub color={CIAN}>BIG DATA EN 10 EPISODIOS</Sub>
            {TEMAS_SERIE.map((t, i) => (
              <div key={t} style={{ opacity: frame >= ats[i] ? 1 : 0.15 }}>
                <Sub color={i === 9 ? ORO : C.ink} size={22}>
                  {i + 1} · {t.toLowerCase()}
                </Sub>
              </div>
            ))}
          </Panel>
        </Aparece>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 230, display: "flex", justifyContent: "center" }}>
        {frame >= W(f2, "mejor") && (
          <Sticker bg={ORO} color={C.bg} size={44} delay={W(f2, "mejor")}>
            una mejor decisión
          </Sticker>
        )}
      </div>
      <FuenteBD>ilustración 3D</FuenteBD>
    </>
  );
};

// ───────────────────────── Reto final ─────────────────────────

const Quiz: React.FC<EscenaProps> = ({ lineas }) => {
  const [r1] = lineas;
  const frame = useCurrentFrame();
  const preguntas: [string, string][] = [
    ["1 · ¿cuántos pacientes llegaron ayer?", "ayer"],
    ["2 · ¿cuántos llegarán el próximo lunes?", "lunes"],
    ["3 · ¿por qué subieron las visitas en enero?", "enero"],
    ["4 · ¿cuántos médicos conviene poner en cada turno?", "turno"],
  ];
  return (
    <Stage gap={22}>
      <Aparece at={r1.at}>
        <Chip bg={ORO} size={34}>
          RETO FINAL · un hospital
        </Chip>
      </Aparece>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {preguntas.map(([t, pal]) => (
          <div key={t} style={{ opacity: frame >= W(r1, pal) ? 1 : 0.1 }}>
            <Panel color={CIAN} style={{ padding: "10px 24px", width: 1100 }}>
              <Titulo size={34}>{t}</Titulo>
            </Panel>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 14, opacity: frame >= W(r1, "tipo") ? 1 : 0.1 }}>
        {PREGUNTAS_AN.map(([n, , , col]) => (
          <Chip key={n} bg={col} color={C.bg} size={26}>
            {n.toLowerCase()}
          </Chip>
        ))}
      </div>
      {frame >= W(r1, "Déjalo") && (
        <Sticker bg={CIAN} color={C.bg} size={36} delay={W(r1, "Déjalo")}>
          Déjalo en los comentarios
        </Sticker>
      )}
    </Stage>
  );
};

const Cierre: React.FC<EscenaProps> = (p) => {
  const frame = useCurrentFrame();
  const [, z2] = p.lineas;
  return (
    <>
      {frame < z2.at && <FondoCiudad blur={6} oscuro={0.7} />}
      <CierreCurso {...p} n={11} etiqueta="FIN DE LA SERIE BIG DATA · MUY PRONTO, NUEVA SERIE" titulo="Cálculo *Integral*" sub="la serie Big Data completa está en la lista de reproducción" />
    </>
  );
};

export const BD10 = leerGuion(guion);

export const BD10Decisiones: React.FC = () => (
  <VideoLargo
    guion={BD10}
    escenas={{
      gancho: Gancho,
      serie: ({ frames }) => <SerieBigData n={10} unidad="PUA Datos Masivos · Unidad V temas 5.1, 5.2 y 5.4 a 5.8" frames={frames} />,
      tipos: Tipos,
      kdd: Kdd,
      mineria: Mineria,
      codigo: Codigo,
      visualizacion: Anscombe,
      interpretar: Interpretar,
      mitos: Mitos,
      serie_completa: SerieCompleta,
      quiz: Quiz,
      cierre: Cierre,
    }}
  />
);
