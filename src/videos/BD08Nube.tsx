import React from "react";
import { useCurrentFrame } from "remotion";
import { Card, Sticker, Stage, Words } from "../kit/kit";
import { enPalabra, leerGuion, VideoLargo, type EscenaProps, type LineaPlan } from "../kit/largo";
import { Aparece, Chip } from "../kit/futbol";
import { CierreCurso } from "../kit/curso";
import { CIAN, FondoCiudad, FuenteBD, Panel, SerieBigData } from "../kit/bigdata";
import { Lienzo } from "../kit/three/Lienzo";
import { camaraEn } from "../kit/three/Camara";
import { CentroDemanda, demandaDia, SalaPropia, TablaColumnas } from "../kit/three/BigData3D";
import { C, FONT, MONO } from "../kit/theme";
import guion from "../guiones/bd08-nube.json";

// Big Data #8 · La nube (PUA Datos Masivos: III 3.2.3 + V 5.3). Rejilla + karaoke + voz_c.
// 3D con look de cine: la sala propia de Netflix que falla y se apaga frente a la nube (gancho), un centro de datos
// que enciende exactamente las máquinas que pide la curva del día, y la tabla de BigQuery donde solo se leen
// 2 de 20 columnas. Todo lo que aparece se sincroniza con la palabra dicha (enPalabra).

const p0 = (frame: number, a: number, dur: number) => Math.max(0, Math.min(1, (frame - a) / Math.max(1, dur)));
const suave = (t: number) => t * t * (3 - 2 * t);
const W = (l: LineaPlan, p: string, n = 0) => enPalabra(l, p, n);
const fr = (x: number) => x - Math.floor(x);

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

// ───────────────────────── Gancho: tres días sin DVD ─────────────────────────

const Gancho: React.FC<EscenaProps> = ({ lineas, frames }) => {
  const [g1, g2] = lineas;
  const frame = useCurrentFrame();
  const s = frame / 30;
  const atFalla = W(g1, "dañó");
  const atDias = W(g1, "3");
  const atApaga = W(g2, "dejar");
  const atNube = W(g2, "nube");
  const cam = camaraEn(
    [
      [0, { pos: [2.5, 4.2, 10.5], mira: [0, 1.3, -1.2], fov: 46 }],
      [atApaga / 30, { pos: [0.5, 4.6, 11.5], mira: [0, 1.4, -1.5], fov: 46 }],
      [atNube / 30 + 1.5, { pos: [0, 6.5, 17], mira: [0, 2.5, -22], fov: 50 }],
      [frames / 30, { pos: [0, 6.8, 16], mira: [0, 2.8, -24], fov: 50 }],
    ],
    s,
  );
  const dia = Math.min(3, 1 + Math.floor((frame - atDias) / 15));
  return (
    <>
      <Lienzo cam={cam} fondo="#03050b" ambiente={0.3} luz={{ pos: [3, 7, 6], intensidad: 0.6, color: "#cfe0ff" }} cine={CINE} bruma={{ color: "#03050b", densidad: 0.012 }}>
        <SalaPropia s={s} tFalla={atFalla / 30} tApaga={atApaga / 30} tNube={atNube / 30} />
      </Lienzo>
      <div style={{ position: "absolute", left: 80, top: 120, display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-start" }}>
        <Aparece at={g1.at}>
          <Panel color={ROJO}>
            <Sub color={ROJO}>NETFLIX · AGOSTO 2008</Sub>
            {frame >= atFalla && <Titulo size={44}>base de datos dañada</Titulo>}
          </Panel>
        </Aparece>
        {frame >= atDias && frame < g2.at && (
          <Aparece at={atDias}>
            <Panel color={ORO}>
              <Titulo size={56} color={ORO}>
                día {dia} · sin enviar DVD
              </Titulo>
            </Panel>
          </Aparece>
        )}
      </div>
      <div style={{ position: "absolute", right: 90, top: 120, display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-end" }}>
        {frame >= W(g2, "7") && (
          <Aparece at={W(g2, "7")}>
            <Panel color={CIAN}>
              <Titulo size={40}>7 años de mudanza</Titulo>
              {frame >= W(g2, "2016") && <Sub color={CIAN}>2016: cierra sus últimos centros de datos de streaming</Sub>}
            </Panel>
          </Aparece>
        )}
        {frame >= W(g2, "Amazon") && (
          <Aparece at={W(g2, "Amazon")}>
            <Chip bg={CIAN} color={C.bg} size={28}>
              sus sistemas → la nube de Amazon
            </Chip>
          </Aparece>
        )}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 230, display: "flex", justifyContent: "center" }}>
        {frame >= W(g2, "Por") && (
          <Sticker bg={ORO} color={C.bg} size={44} delay={W(g2, "Por")}>
            ¿por qué dejar sus propias máquinas?
          </Sticker>
        )}
      </div>
      <FuenteBD>Netflix, «Completing the Netflix Cloud Migration» (2016) · ilustración 3D</FuenteBD>
    </>
  );
};

// ───────────────────────── Qué es la nube (3D) ─────────────────────────

const PERIODO = 6; // un "día" de la curva dura 6 s

const CurvaDia: React.FC<{ u: number; activa: boolean }> = ({ u, activa }) => {
  const w = 520;
  const h = 170;
  const pts = Array.from({ length: 61 }, (_, i) => {
    const x = (i / 60) * w;
    const y = h - (demandaDia(i / 60) / 100) * h;
    return `${x},${y}`;
  }).join(" ");
  const cx = u * w;
  const cy = h - (demandaDia(u) / 100) * h;
  return (
    <Panel color={CIAN} style={{ padding: "14px 20px" }}>
      <Sub color={CIAN} size={20}>
        máquinas que pide el día
      </Sub>
      <svg width={w} height={h + 30}>
        <polyline points={pts} fill="none" stroke={CIAN} strokeWidth={4} />
        {activa && (
          <>
            <line x1={cx} x2={cx} y1={0} y2={h} stroke={ORO} strokeWidth={2} strokeDasharray="5 5" />
            <circle cx={cx} cy={cy} r={9} fill={ORO} />
          </>
        )}
        <text x={0} y={h + 24} fill={C.dim} fontFamily={MONO} fontSize={18}>
          noche
        </text>
        <text x={w / 2} y={h + 24} fill={C.dim} fontFamily={MONO} fontSize={18} textAnchor="middle">
          día
        </text>
        <text x={w} y={h + 24} fill={C.dim} fontFamily={MONO} fontSize={18} textAnchor="end">
          noche
        </text>
      </svg>
      <Titulo size={36} color={ORO}>
        {activa ? `${Math.round(demandaDia(u))} máquinas rentadas` : "100 máquinas"}
      </Titulo>
    </Panel>
  );
};

const Nube: React.FC<EscenaProps> = ({ lineas, frames }) => {
  const [n1, n2, n3] = lineas;
  const frame = useCurrentFrame();
  const s = frame / 30;
  const atCiclo = W(n2, "pagas");
  const u = fr((frame - atCiclo) / 30 / PERIODO);
  const cam = camaraEn(
    [
      [0, { pos: [5, 9, 16], mira: [0, 0, -6], fov: 46 }],
      [atCiclo / 30, { pos: [0, 11, 14], mira: [0, 0, -7], fov: 50 }],
      [frames / 30, { pos: [-2, 11.5, 14.5], mira: [0, 0, -7], fov: 50 }],
    ],
    s,
  );
  const atTruco = W(n3, "truco");
  return (
    <>
      <Lienzo cam={cam} fondo="#03050b" ambiente={0.3} luz={{ pos: [3, 8, 6], intensidad: 0.6, color: "#cfe0ff" }} cine={CINE} bruma={{ color: "#03050b", densidad: 0.02 }}>
        <CentroDemanda s={s} tCiclo={atCiclo / 30} periodo={PERIODO} />
      </Lienzo>
      <div style={{ position: "absolute", left: 80, top: 120, display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-start" }}>
        {frame < n3.at && frame >= W(n1, "centros") && (
          <Aparece at={W(n1, "centros")}>
            <Panel color={CIAN}>
              <Titulo size={40}>computadoras de otra empresa</Titulo>
              {frame >= W(n1, "rentas") && <Sub color={CIAN}>las rentas por internet · cada rack = 1 máquina</Sub>}
            </Panel>
          </Aparece>
        )}
        {frame >= atTruco && (
          <Aparece at={atTruco}>
            <Panel color={ORO} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                ["1 máquina × 100 h", 1, "100 h", n3.at],
                ["100 máquinas × 1 h", 100, "1 h", W(n3, "100", 1)],
              ].map(([t, n, reloj, at]) => (
                <div key={t as string} style={{ display: "flex", alignItems: "center", gap: 20, opacity: frame >= (at as number) ? 1 : 0.15 }}>
                  <div style={{ width: 380 }}>
                    <Titulo size={36}>{t}</Titulo>
                  </div>
                  <div style={{ width: 200, height: 26, background: ORO, borderRadius: 8 }} />
                  <Sub color={(n as number) === 100 ? C.green : C.coral} size={28}>
                    ⏱ {reloj}
                  </Sub>
                </div>
              ))}
              {frame >= W(n3, "Mismo") && <Sub color={ORO}>misma barra = mismo costo</Sub>}
              {frame >= W(n3, "veces") && (
                <Titulo size={40} color={C.green}>
                  resultado 100 veces antes
                </Titulo>
              )}
            </Panel>
          </Aparece>
        )}
      </div>
      {frame >= atCiclo && (
        <div style={{ position: "absolute", right: 90, top: 120 }}>
          <Aparece at={atCiclo}>
            <CurvaDia u={u} activa />
          </Aparece>
        </div>
      )}
      <FuenteBD>Ejemplo simplificado · ilustración 3D</FuenteBD>
    </>
  );
};

// ───────────────────────── IaaS, PaaS y SaaS ─────────────────────────

const CAPAS = ["tu aplicación", "plataforma de datos", "sistema operativo", "máquinas"];

const Modelos: React.FC<EscenaProps> = ({ lineas }) => {
  const [m1, m2] = lineas;
  const frame = useCurrentFrame();
  const modelos: [string, number, string, number][] = [
    ["IaaS", 1, "ej.: Amazon EC2", W(m1, "IaaS")],
    ["PaaS", 3, "ej.: Spark ya instalado (#6)", W(m2, "PaaS")],
    ["SaaS", 4, "ej.: el correo", W(m2, "SaaS")],
  ];
  return (
    <Stage gap={30}>
      <Words text="Tres *niveles*" size={64} accent={CIAN} delay={m1.at} />
      <div style={{ display: "flex", gap: 50 }}>
        {modelos.map(([n, prov, ej, at]) => (
          <div key={n} style={{ opacity: frame >= at ? 1 : 0.1, display: "flex", flexDirection: "column", gap: 10, alignItems: "center" }}>
            <Titulo size={52} color={CIAN}>
              {n}
            </Titulo>
            {CAPAS.map((c, i) => {
              const delProv = i >= CAPAS.length - prov;
              const col = delProv ? CIAN : ORO;
              const visible = frame >= at + (CAPAS.length - 1 - i) * 6;
              return (
                <div key={c} style={{ width: 420, padding: "12px 0", textAlign: "center", borderRadius: 12, background: `${col}${visible ? "33" : "08"}`, border: `3px solid ${visible ? col : "#ffffff15"}` }}>
                  <Sub color={visible ? C.ink : C.dim}>{c}</Sub>
                </div>
              );
            })}
            <Sub color={C.ink}>{ej}</Sub>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 30, alignItems: "center" }}>
        <Chip bg={CIAN} color={C.bg} size={24}>
          lo maneja el proveedor
        </Chip>
        <Chip bg={ORO} color={C.bg} size={24}>
          lo manejas tú
        </Chip>
        {frame >= W(m2, "Mientras") && (
          <Aparece at={W(m2, "Mientras")}>
            <Titulo size={34} color={C.coral}>
              → menos trabajo tuyo, menos control
            </Titulo>
          </Aparece>
        )}
      </div>
    </Stage>
  );
};

// ───────────────────────── AWS, Azure y Google Cloud ─────────────────────────

const Gigantes: React.FC<EscenaProps> = ({ lineas }) => {
  const [a1, a2] = lineas;
  const frame = useCurrentFrame();
  if (frame < a2.at) {
    const barras: [string, number, string, number, string][] = [
      ["AWS", 29, NARANJA, W(a1, "29"), "Amazon · S3 y EC2 desde 2006"],
      ["Azure", 20, CIAN, W(a1, "20"), "Microsoft"],
      ["Google Cloud", 13, C.green, W(a1, "13"), "Google"],
      ["el resto", 38, "#5a6488", W(a1, "13") + 15, "muchas empresas"],
    ];
    return (
      <Stage gap={26}>
        <Words text="Los tres *gigantes*" size={64} accent={CIAN} delay={a1.at} />
        <div style={{ display: "flex", gap: 46, alignItems: "flex-end", height: 470 }}>
          {barras.map(([n, v, col, at, sub]) => {
            const p = suave(p0(frame, at, 20));
            return (
              <div key={n} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, opacity: frame >= at ? 1 : 0.12, width: 280 }}>
                <Titulo size={52} color={col}>
                  {Math.round(v * p)} %
                </Titulo>
                <div style={{ width: 170, height: 300 * (v / 38) * Math.max(p, 0.02), background: col, borderRadius: 12, boxShadow: `0 0 22px ${col}66` }} />
                <Titulo size={32}>{n}</Titulo>
                <Sub size={20}>{sub}</Sub>
              </div>
            );
          })}
        </div>
        {frame >= W(a1, "terceras") && (
          <Chip bg={ORO} color={C.bg} size={28}>
            los 3 juntos: casi 2/3 del mercado
          </Chip>
        )}
        <FuenteBD>Synergy Research Group, gasto mundial en infraestructura de nube, 3.er trimestre de 2025</FuenteBD>
      </Stage>
    );
  }
  const filas: [string, string[], string, string][] = [
    ["guardar archivos", ["S3", "Blob Storage", "Cloud Storage"], "archivos", "como HDFS (#5)"],
    ["Spark y Hadoop listos", ["EMR", "HDInsight", "Dataproc"], "Spark", "como el #6"],
    ["almacén de datos (SQL)", ["Redshift", "Synapse", "BigQuery"], "almacén", "como el #7"],
  ];
  const cols = [NARANJA, CIAN, C.green];
  return (
    <Stage gap={24}>
      <Words text="Lo mismo, con *otro nombre*" size={60} accent={CIAN} delay={a2.at} />
      <Card accent={CIAN} style={{ padding: "20px 30px", display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ display: "flex", gap: 16 }}>
          <div style={{ width: 420 }} />
          {["AWS", "Azure", "Google Cloud"].map((n, j) => (
            <div key={n} style={{ width: 300, textAlign: "center" }}>
              <Titulo size={34} color={cols[j]}>
                {n}
              </Titulo>
            </div>
          ))}
        </div>
        {filas.map(([t, xs, pal, nota]) => (
          <div key={t} style={{ display: "flex", gap: 16, alignItems: "center", opacity: frame >= W(a2, pal) ? 1 : 0.1 }}>
            <div style={{ width: 420 }}>
              <Titulo size={32}>{t}</Titulo>
              <Sub size={20} color={ORO}>
                {nota}
              </Sub>
            </div>
            {xs.map((x, j) => (
              <div key={x} style={{ width: 300, textAlign: "center", padding: "10px 0", borderRadius: 12, border: `3px solid ${cols[j]}88`, background: `${cols[j]}18` }}>
                <Sub color={C.ink} size={28}>
                  {x}
                </Sub>
              </div>
            ))}
          </div>
        ))}
      </Card>
      <FuenteBD>documentación de AWS, Microsoft Azure y Google Cloud</FuenteBD>
    </Stage>
  );
};

// ───────────────────────── BigQuery (3D) ─────────────────────────

const BigQuery: React.FC<EscenaProps> = ({ lineas, frames }) => {
  const [b1, b2, b3] = lineas;
  const frame = useCurrentFrame();
  const s = frame / 30;
  const atConsulta = W(b1, "consulta");
  const tConsulta = atConsulta / 30;
  const cam = camaraEn(
    [
      [0, { pos: [4, 5.5, 17], mira: [0, 3.5, 0], fov: 46 }],
      [tConsulta, { pos: [0, 5.2, 15], mira: [0, 4, 0], fov: 48 }],
      [frames / 30, { pos: [-2.5, 5.5, 15.5], mira: [0, 4, 0], fov: 48 }],
    ],
    s,
  );
  const atLees = W(b3, "lees");
  return (
    <>
      <Lienzo cam={cam} fondo="#03050b" ambiente={0.3} luz={{ pos: [3, 9, 7], intensidad: 0.6, color: "#cfe0ff" }} cine={CINE} bruma={{ color: "#03050b", densidad: 0.018 }}>
        <TablaColumnas s={s} tConsulta={tConsulta} tResultado={tConsulta + 3.3} />
      </Lienzo>
      <div style={{ position: "absolute", left: 80, top: 120, display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-start" }}>
        {frame >= W(b1, "SQL") && (
          <Aparece at={W(b1, "SQL")}>
            <Panel color={CIAN}>
              <Sub color={CIAN} size={20}>
                TU CONSULTA
              </Sub>
              <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 32, color: C.ink }}>
                SELECT <span style={{ color: CIAN }}>fecha</span>, <span style={{ color: ORO }}>total</span> FROM ventas
              </div>
            </Panel>
          </Aparece>
        )}
        {frame >= W(b1, "miles") && frame < b2.at && (
          <Aparece at={W(b1, "miles")}>
            <Chip bg="#ffffff18" color={C.ink} size={26}>
              miles de máquinas · tú no instalas nada
            </Chip>
          </Aparece>
        )}
      </div>
      <div style={{ position: "absolute", right: 90, top: 120, display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-end" }}>
        {frame >= W(b2, "6.25") && (
          <Aparece at={W(b2, "6.25")}>
            <Panel color={ORO}>
              <Sub color={ORO} size={20}>
                MODO POR CONSULTA
              </Sub>
              <Titulo size={42}>6.25 USD por TiB leído</Titulo>
              {frame >= W(b2, "gratis") && <Sub color={C.green}>el primer TiB de cada mes: gratis</Sub>}
            </Panel>
          </Aparece>
        )}
        {frame >= atLees && (
          <Aparece at={atLees}>
            <Panel color={C.green}>
              <Titulo size={40} color={C.green}>
                2 de 20 columnas → ~1 TB de 10 TB
              </Titulo>
            </Panel>
          </Aparece>
        )}
        {frame >= W(b3, "columnas") && frame < atLees && (
          <Aparece at={W(b3, "columnas")}>
            <Chip bg={CIAN} color={C.bg} size={26}>
              guardar por columnas ← Big Data #4
            </Chip>
          </Aparece>
        )}
      </div>
      <FuenteBD>Google Cloud, precios de BigQuery (precio de lista; puede cambiar) · ejemplo simplificado · ilustración 3D</FuenteBD>
    </>
  );
};

// ───────────────────────── Mitos ─────────────────────────

const GraficaCosto: React.FC<{ frame: number; at: number }> = ({ frame, at }) => {
  const w = 640;
  const h = 200;
  const p = suave(p0(frame, at, 40));
  const xMax = w * p;
  // nube: sube parejo; propio: compra al inicio y luego poco a poco (cruce a la mitad)
  const nube = (x: number) => h - 0.9 * (x / w) * h;
  const propio = (x: number) => h - (x > 0 ? 0.3 + 0.3 * (x / w) : 0) * h; // se cruzan a la mitad del año
  const pts = (f: (x: number) => number) =>
    Array.from({ length: 41 }, (_, i) => (i / 40) * xMax)
      .map((x) => `${x},${f(x)}`)
      .join(" ");
  return (
    <svg width={w + 220} height={h + 30}>
      <polyline points={pts(nube)} fill="none" stroke={CIAN} strokeWidth={5} />
      <polyline points={pts(propio)} fill="none" stroke={ORO} strokeWidth={5} />
      <text x={w + 10} y={nube(w)} fill={CIAN} fontFamily={MONO} fontSize={22} opacity={p}>
        nube
      </text>
      <text x={w + 10} y={propio(w) + 8} fill={ORO} fontFamily={MONO} fontSize={22} opacity={p}>
        máquinas propias
      </text>
      <text x={0} y={h + 26} fill={C.dim} fontFamily={MONO} fontSize={20}>
        costo acumulado con carga al máximo todo el año →
      </text>
    </svg>
  );
};

const Mitos: React.FC<EscenaProps> = ({ lineas }) => {
  const [x1, x2, x3] = lineas;
  const frame = useCurrentFrame();
  const mitos: [string, string, LineaPlan, string, string, string][] = [
    ["la nube siempre es más barata", "con carga máxima todo el año, comprar puede salir mejor", x1, "Falso", "VERDAD", C.green],
    ["la nube es insegura", "el proveedor cuida las máquinas; tú, los permisos", x2, "Media", "MEDIA VERDAD", ORO],
    ["tus datos están en el aire", "viven en edificios de un país, con sus leyes", x3, "Falso", "VERDAD", C.green],
  ];
  const actual = frame < x2.at ? 0 : frame < x3.at ? 1 : 2;
  const atMax = W(x1, "máximo");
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
      <div style={{ height: 290, display: "flex", alignItems: "center", justifyContent: "center" }}>
        {actual === 0 && frame >= atMax && (
          <Aparece at={atMax}>
            <Panel color={C.green} style={{ display: "flex", alignItems: "center", gap: 30 }}>
              <GraficaCosto frame={frame} at={atMax} />
              {frame >= W(x1, "sacar") && (
                <Chip bg={C.coral} color={C.bg} size={24}>
                  sacar datos también se cobra
                </Chip>
              )}
            </Panel>
          </Aparece>
        )}
        {actual === 1 && frame >= W(x2, "proveedor") && (
          <Aparece at={W(x2, "proveedor")}>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, alignItems: "center" }}>
              {[
                ["TÚ: quién puede ver tus datos, permisos, configuración", ORO, W(x2, "tú")],
                ["EL PROVEEDOR: edificios, máquinas, red", CIAN, W(x2, "proveedor")],
              ].map(([t, col, at]) => (
                <div key={t as string} style={{ width: 1050, padding: "14px 0", textAlign: "center", borderRadius: 14, background: "#0d1a30", border: `3px solid ${col}`, opacity: frame >= (at as number) ? 1 : 0.12 }}>
                  <Titulo size={32} color={col as string}>
                    {t}
                  </Titulo>
                </div>
              ))}
              {frame >= W(x2, "carpeta") && (
                <Chip bg={ROJO} color={C.bg} size={26}>
                  📂 carpeta abierta a todo el mundo = filtración
                </Chip>
              )}
            </div>
          </Aparece>
        )}
        {actual === 2 && frame >= W(x3, "edificios") && (
          <Aparece at={W(x3, "edificios")}>
            <Panel color={C.green} style={{ display: "flex", gap: 40, alignItems: "center" }}>
              <div style={{ fontSize: 90 }}>🏢</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <Titulo size={38}>un edificio · un país · sus leyes</Titulo>
                {frame >= W(x3, "próximo") && <Sub color={ORO}>→ Big Data #9: gobernanza</Sub>}
              </div>
            </Panel>
          </Aparece>
        )}
      </div>
      <FuenteBD>{actual === 1 ? "modelo de responsabilidad compartida (AWS, Azure y Google Cloud) · ejemplo simplificado" : "Ejemplo simplificado"}</FuenteBD>
    </Stage>
  );
};

// ───────────────────────── Reto y resumen ─────────────────────────

const Quiz: React.FC<EscenaProps> = ({ lineas }) => {
  const [r1, r2] = lineas;
  const frame = useCurrentFrame();
  if (frame < r2.at) {
    const atCuarta = W(r1, "cuarta");
    return (
      <Stage gap={24}>
        <Aparece at={r1.at}>
          <Chip bg={ORO} size={34}>
            RETO · ¿cuánto cuesta la consulta?
          </Chip>
        </Aparece>
        <div style={{ display: "flex", gap: 50, alignItems: "center" }}>
          <div style={{ display: "flex", gap: 6, opacity: frame >= W(r1, "8") ? 1 : 0.1 }}>
            {Array.from({ length: 20 }, (_, c) => {
              const lee = frame >= atCuarta && c % 4 === 1;
              return (
                <div key={c} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  {Array.from({ length: 10 }, (_, k) => (
                    <div key={k} style={{ width: 22, height: 22, borderRadius: 4, background: lee ? ORO : `${CIAN}44` }} />
                  ))}
                </div>
              );
            })}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              ["tabla de 8 TiB", CIAN, W(r1, "8")],
              ["lee 1/4 de las columnas", ORO, atCuarta],
              ["1.ª consulta del mes", C.green, W(r1, "primera")],
            ].map(([t, col, at]) => (
              <div key={t as string} style={{ opacity: frame >= (at as number) ? 1 : 0.12 }}>
                <Titulo size={44} color={col as string}>
                  {t}
                </Titulo>
              </div>
            ))}
          </div>
        </div>
        <div style={{ opacity: frame >= W(r1, "cuánto") ? 1 : 0 }}>
          <Panel color={ORO}>
            <Titulo size={36}>Con 6.25 USD por TiB y el primer TiB gratis, ¿cuánto pagas?</Titulo>
          </Panel>
        </div>
        {frame >= W(r1, "Déjalo") && (
          <Sticker bg={CIAN} color={C.bg} size={36} delay={W(r1, "Déjalo")}>
            Déjalo en los comentarios
          </Sticker>
        )}
        <FuenteBD>Ejemplo simplificado</FuenteBD>
      </Stage>
    );
  }
  const ideas: [string, string, string][] = [
    ["la nube = rentar máquinas y pagar por uso", CIAN, "rentar"],
    ["más máquinas, mismo costo, resultado antes", ORO, "costo"],
    ["AWS, Azure y Google: lo mismo con otro nombre", C.green, "Amazon"],
  ];
  return (
    <Stage gap={30}>
      <Words text="En *resumen*" size={72} accent={C.green} delay={r2.at} />
      <div style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "center" }}>
        {ideas.map(([t, col, pal]) => (
          <div key={t} style={{ opacity: frame >= W(r2, pal) ? 1 : 0.12 }}>
            <Card accent={col} style={{ width: 1200, textAlign: "center", padding: "16px 20px" }}>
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
  const [, z2] = p.lineas;
  return (
    <>
      {frame < z2.at && <FondoCiudad blur={6} oscuro={0.7} />}
      <CierreCurso {...p} n={9} etiqueta="PRÓXIMO · BIG DATA #9" titulo="*Gobernanza*, roles y casos reales" sub="quién cuida los datos y quién los usa" />
    </>
  );
};

export const BD08 = leerGuion(guion);

export const BD08Nube: React.FC = () => (
  <VideoLargo
    guion={BD08}
    escenas={{
      gancho: Gancho,
      serie: ({ frames }) => <SerieBigData n={8} unidad="PUA Datos Masivos · Unidad III tema 3.2.3 · Unidad V tema 5.3" frames={frames} />,
      nube: Nube,
      modelos: Modelos,
      gigantes: Gigantes,
      bigquery: BigQuery,
      mitos: Mitos,
      quiz: Quiz,
      cierre: Cierre,
    }}
  />
);
