import React from "react";
import { useCurrentFrame } from "remotion";
import { Card, Sticker, Stage, Words } from "../kit/kit";
import { enPalabra, leerGuion, VideoLargo, type EscenaProps, type LineaPlan } from "../kit/largo";
import { Aparece, Chip } from "../kit/futbol";
import { CierreCurso } from "../kit/curso";
import { CIAN, FondoCiudad, FuenteBD, Panel, SerieBigData } from "../kit/bigdata";
import { Lienzo } from "../kit/three/Lienzo";
import { camaraEn } from "../kit/three/Camara";
import { BibliotecaDatos, LineaRoles, PuenteDatos } from "../kit/three/BigData3D";
import { C, FONT, MONO } from "../kit/theme";
import guion from "../guiones/bd09-gobernanza.json";

// Big Data #9 · Gobernanza, roles y casos (PUA Datos Masivos: III 3.3, 3.4 + II 2.3). Rejilla + karaoke + voz_c.
// 3D con look de cine: el río de datos de Europa a EE. UU. que detiene la multa (gancho), la biblioteca de datos
// (dueños, calidad revisada caja por caja, candados) y la línea de roles con maniquíes sin rostro. Todo lo que aparece se sincroniza con la palabra dicha (enPalabra).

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
const VIOLETA = "#c792ea";

// ───────────────────────── Gancho: la multa más grande ─────────────────────────

const Gancho: React.FC<EscenaProps> = ({ lineas, frames }) => {
  const [g1, g2] = lineas;
  const frame = useCurrentFrame();
  const s = frame / 30;
  const atMulta = W(g1, "multa");
  const cam = camaraEn(
    [
      [0, { pos: [0, 6, 15], mira: [0, 1.2, 0], fov: 46 }],
      [atMulta / 30, { pos: [0, 5, 12.5], mira: [0, 2, 0], fov: 46 }],
      [frames / 30, { pos: [1.5, 5.4, 13.5], mira: [0, 2, 0], fov: 46 }],
    ],
    s,
  );
  const atMonto = W(g1, "200");
  const preguntas: [string, string][] = [
    ["¿quién los cuida?", "cuida"],
    ["¿dónde viven?", "viven"],
    ["¿quién puede usarlos?", "usarlos"],
  ];
  return (
    <>
      <Lienzo cam={cam} fondo="#020610" ambiente={0.3} luz={{ pos: [3, 7, 6], intensidad: 0.6, color: "#cfe0ff" }} cine={CINE} bruma={{ color: "#020610", densidad: 0.02 }}>
        <PuenteDatos s={s} tMulta={atMulta / 30} />
      </Lienzo>
      <div style={{ position: "absolute", left: 80, top: 120, display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-start" }}>
        <Aparece at={g1.at}>
          <Panel color={ROJO}>
            <Sub color={ROJO}>META · MAYO 2023</Sub>
            {frame >= atMonto && <Titulo size={56}>1 200 000 000 €</Titulo>}
            {frame >= W(g1, "historia") && <Sub color={C.ink}>multa récord de la ley europea de datos (RGPD)</Sub>}
          </Panel>
        </Aparece>
        {frame >= W(g2, "mandó") && (
          <Aparece at={W(g2, "mandó")}>
            <Chip bg={ORO} color={C.bg} size={26}>
              envió datos de europeos a EE. UU.
            </Chip>
          </Aparece>
        )}
      </div>
      <div style={{ position: "absolute", right: 90, top: 120, display: "flex", flexDirection: "column", gap: 12, alignItems: "flex-end" }}>
        {preguntas.map(([t, pal]) =>
          frame >= W(g2, pal) ? (
            <Aparece key={t} at={W(g2, pal)}>
              <Panel color={CIAN} style={{ padding: "10px 22px" }}>
                <Titulo size={36} color={CIAN}>
                  {t}
                </Titulo>
              </Panel>
            </Aparece>
          ) : null,
        )}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 230, display: "flex", justifyContent: "center" }}>
        {frame >= W(g2, "Tener") && (
          <Sticker bg={ORO} color={C.bg} size={44} delay={W(g2, "Tener")}>
            tener datos no basta
          </Sticker>
        )}
      </div>
      <FuenteBD>Comisión de Protección de Datos de Irlanda y Comité Europeo de Protección de Datos (mayo 2023) · ilustración 3D, no es un mapa</FuenteBD>
    </>
  );
};

// ───────────────────────── Qué es la gobernanza (3D) ─────────────────────────

const CATALOGO: [string, string][] = [
  ["ventas_diarias", "total vendido por día, en pesos"],
  ["clientes", "1 renglón por cliente · datos personales 🔒"],
  ["inventario", "piezas por sucursal, al cierre del día"],
];

const Gobernanza: React.FC<EscenaProps> = ({ lineas, frames }) => {
  const [o1, o2, o3] = lineas;
  const frame = useCurrentFrame();
  const s = frame / 30;
  const atDueno = W(o2, "dueño");
  const atCat = W(o2, "catálogo");
  const atCal = W(o3, "calidad");
  const atCand = W(o3, "candado");
  const cam = camaraEn(
    [
      [0, { pos: [0, 4, 15], mira: [0, 2, 0], fov: 46 }],
      [atCal / 30, { pos: [-1.5, 3.4, 12], mira: [-1, 2, 0], fov: 46 }],
      [atCand / 30, { pos: [0.5, 3.2, 10.5], mira: [0, 1.8, 0], fov: 46 }],
      [frames / 30, { pos: [0.8, 3.3, 11], mira: [0, 1.8, 0], fov: 46 }],
    ],
    s,
  );
  const reglas: [string, string, string][] = [
    ["dueño", "dueño", CIAN],
    ["qué significa", "significa", VIOLETA],
    ["qué tan confiable", "confiable", C.green],
    ["quién puede verlo", "verlo", ORO],
  ];
  return (
    <>
      <Lienzo cam={cam} fondo="#03050b" ambiente={0.35} luz={{ pos: [2, 8, 6], intensidad: 0.6, color: "#cfe0ff" }} cine={CINE} bruma={{ color: "#03050b", densidad: 0.02 }}>
        <BibliotecaDatos s={s} tDueno={atDueno / 30} tCalidad={atCal / 30} tCandado={atCand / 30} />
      </Lienzo>
      <div style={{ position: "absolute", left: 80, top: 120, display: "flex", flexDirection: "column", gap: 12, alignItems: "flex-start" }}>
        {frame < o2.at && (
          <Aparece at={o1.at}>
            <Panel color={CIAN}>
              <Titulo size={40}>las reglas de la casa</Titulo>
              <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
                {reglas.map(([t, pal, col]) => (
                  <div key={t} style={{ opacity: frame >= W(o1, pal) ? 1 : 0.12 }}>
                    <Chip bg={col} color={C.bg} size={22}>
                      {t}
                    </Chip>
                  </div>
                ))}
              </div>
            </Panel>
          </Aparece>
        )}
        {frame >= atCat && frame < o3.at && (
          <Aparece at={atCat}>
            <Panel color={VIOLETA} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <Sub color={VIOLETA} size={20}>
                CATÁLOGO DE DATOS
              </Sub>
              {CATALOGO.map(([t, d]) => (
                <div key={t} style={{ display: "flex", gap: 16 }}>
                  <div style={{ width: 230 }}>
                    <Sub color={C.ink}>{t}</Sub>
                  </div>
                  <Sub color={C.dim}>{d}</Sub>
                </div>
              ))}
            </Panel>
          </Aparece>
        )}
      </div>
      <div style={{ position: "absolute", right: 90, top: 120, display: "flex", flexDirection: "column", gap: 12, alignItems: "flex-end" }}>
        {frame >= W(o2, "finanzas") && frame < o3.at && (
          <Aparece at={W(o2, "finanzas")}>
            <Panel color={ORO}>
              <Sub color={ORO} size={20}>
                UNA SOLA DEFINICIÓN
              </Sub>
              <Titulo size={30}>cliente = compró en los últimos 12 meses</Titulo>
            </Panel>
          </Aparece>
        )}
        {frame >= atCal && (
          <div style={{ display: "flex", gap: 8 }}>
            <Chip bg={C.green} color={C.bg} size={20}>
              bien
            </Chip>
            <Chip bg={ORO} color={C.bg} size={20}>
              revisar
            </Chip>
            <Chip bg={ROJO} color={C.bg} size={20}>
              mal
            </Chip>
          </div>
        )}
        {frame >= atCal && (
          <div style={{ display: "flex", gap: 8 }}>
            <Chip bg={C.green} color={C.bg} size={20}>
              bien
            </Chip>
            <Chip bg={ORO} color={C.bg} size={20}>
              revisar
            </Chip>
            <Chip bg={ROJO} color={C.bg} size={20}>
              mal
            </Chip>
          </div>
        )}
        {frame >= atCal && (
          <Aparece at={atCal}>
            <Panel color={C.green} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <Sub color={C.green} size={20}>
                CALIDAD · 1 caja por segundo
              </Sub>
              {[
                ["✓ no faltan datos", "falten"],
                ["✓ no hay repetidos", "repetidos"],
                ["✓ los valores tienen sentido", "sentido"],
              ].map(([t, pal]) => (
                <div key={t} style={{ opacity: frame >= W(o3, pal) ? 1 : 0.12 }}>
                  <Sub color={C.ink}>{t}</Sub>
                </div>
              ))}
            </Panel>
          </Aparece>
        )}
        {frame >= atCand && (
          <Aparece at={atCand}>
            <Chip bg={ORO} color={C.bg} size={26}>
              🔒 datos personales: solo quien los necesita
            </Chip>
          </Aparece>
        )}
      </div>
      <div style={{ position: "absolute", right: 90, bottom: 190 }}>
      </div>
      <FuenteBD>Ejemplo simplificado · ilustración 3D</FuenteBD>
    </>
  );
};

// ───────────────────────── Leyes ─────────────────────────

const Leyes: React.FC<EscenaProps> = ({ lineas }) => {
  const [l1, l2] = lineas;
  const frame = useCurrentFrame();
  const arco: [string, string, string][] = [
    ["aviso de privacidad", "avisar", CIAN],
    ["consentimiento", "permiso", ORO],
    ["ver, corregir o borrar tus datos", "verlos", C.green],
  ];
  return (
    <Stage gap={30}>
      <Words text="También es *ley*" size={64} accent={CIAN} delay={l1.at} />
      <div style={{ display: "flex", gap: 40 }}>
        <div style={{ opacity: frame >= l1.at ? 1 : 0.1 }}>
          <Card accent={CIAN} style={{ width: 760, minHeight: 300, padding: "22px 28px" }}>
            <Chip bg={CIAN} color={C.bg} size={24}>
              UNIÓN EUROPEA
            </Chip>
            <Titulo size={38}>Reglamento General de Protección de Datos (RGPD)</Titulo>
            {frame >= W(l1, "2018") && <Sub color={C.ink}>vigente desde 2018</Sub>}
            {frame >= W(l1, "4") && (
              <Titulo size={32} color={C.coral}>
                multas de hasta 20 millones de euros o el 4 % de lo que vende en el mundo
              </Titulo>
            )}
          </Card>
        </div>
        <div style={{ opacity: frame >= l2.at ? 1 : 0.1 }}>
          <Card accent={C.green} style={{ width: 760, minHeight: 300, padding: "22px 28px" }}>
            <Chip bg={C.green} color={C.bg} size={24}>
              MÉXICO
            </Chip>
            <Titulo size={34}>Ley Federal de Protección de Datos Personales en Posesión de los Particulares</Titulo>
            {frame >= W(l2, "2025") && <Sub color={C.ink}>nueva ley: 20 de marzo de 2025 (reemplaza a la de 2010)</Sub>}
          </Card>
        </div>
      </div>
      <div style={{ display: "flex", gap: 24 }}>
        {arco.map(([t, pal, col]) => (
          <div key={t} style={{ opacity: frame >= W(l2, pal) ? 1 : 0.1 }}>
            <Panel color={col} style={{ padding: "12px 22px" }}>
              <Titulo size={30} color={col}>
                {t}
              </Titulo>
            </Panel>
          </div>
        ))}
      </div>
      <FuenteBD>{frame < l2.at ? "Reglamento (UE) 2016/679, art. 83" : "DOF, 20 de marzo de 2025 · Cámara de Diputados"}</FuenteBD>
    </Stage>
  );
};

// ───────────────────────── Roles (3D) ─────────────────────────

const Roles: React.FC<EscenaProps> = ({ lineas, frames }) => {
  const [r1, r2, r3] = lineas;
  const frame = useCurrentFrame();
  const s = frame / 30;
  const ats = [W(r2, "ingeniero"), W(r2, "analista"), W(r2, "científico"), W(r2, "machine"), W(r3, "responsable"), W(r3, "director")];
  const desc: [string, string][] = [
    ["Ingeniero de datos", "construye las tuberías: el ETL y los almacenes"],
    ["Analista", "responde preguntas del negocio con tablas y gráficas"],
    ["Científico de datos", "busca patrones y hace predicciones"],
    ["Ingeniero de machine learning", "pone los modelos a funcionar todos los días"],
    ["Responsable de datos", "cuida la calidad y el significado de un área"],
    ["Director de datos (CDO)", "coordina todo"],
  ];
  const cols = [CIAN, ORO, VIOLETA, C.green, NARANJA, C.ink];
  const actual = ats.filter((a) => frame >= a).length - 1;
  const cam = camaraEn(
    [
      [0, { pos: [0, 2.6, 9.5], mira: [0, 1.4, 0], fov: 48 }],
      [ats[4] / 30, { pos: [0, 3.4, 10], mira: [0, 1.9, -1.5], fov: 50 }],
      [frames / 30, { pos: [0.6, 3.5, 10.4], mira: [0, 2, -1.5], fov: 50 }],
    ],
    s,
  );
  return (
    <>
      <Lienzo cam={cam} fondo="#03050b" ambiente={0.45} luz={{ pos: [2, 8, 6], intensidad: 0.8, color: "#ffffff" }} cine={CINE} bruma={{ color: "#03050b", densidad: 0.02 }}>
        <LineaRoles s={s} tInicio={r1.at / 30} tRoles={ats.slice(0, 4).map((a) => a / 30)} tSteward={ats[4] / 30} tCdo={ats[5] / 30} />
      </Lienzo>
      <div style={{ position: "absolute", left: 80, top: 120 }}>
        {actual < 0 ? (
          <Aparece at={r1.at}>
            <Panel color={CIAN}>
              <Titulo size={40}>los datos pasan por varias manos</Titulo>
            </Panel>
          </Aparece>
        ) : (
          <Panel color={cols[actual]}>
            <Titulo size={40} color={cols[actual]}>
              {desc[actual][0]}
            </Titulo>
            <Sub color={C.ink}>{desc[actual][1]}</Sub>
          </Panel>
        )}
      </div>
      <FuenteBD>Ejemplo simplificado · ilustración 3D (maniquíes sin rostro)</FuenteBD>
    </>
  );
};

// ───────────────────────── Casos reales ─────────────────────────

const PARADAS: [number, number][] = [
  [60, 60], [300, 40], [520, 80], [560, 230], [420, 300], [180, 280], [40, 200], [250, 160],
];
const ENREDADA = [0, 3, 6, 2, 5, 1, 4, 7, 0];
const CORTA = [0, 1, 2, 3, 4, 7, 5, 6, 0];

const RutaUps: React.FC<{ frame: number; atMejor: number }> = ({ frame, atMejor }) => {
  const p = suave(p0(frame, atMejor, 30));
  const pts = ENREDADA.map((i, k) => {
    const a = PARADAS[i];
    const b = PARADAS[CORTA[k]];
    return [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p] as [number, number];
  });
  // el camión recorre la ruta en un ciclo fijo de 4 s
  const u = fr(frame / 30 / 4) * (pts.length - 1);
  const k = Math.floor(u);
  const f = u - k;
  const cam = [pts[k][0] + (pts[k + 1][0] - pts[k][0]) * f, pts[k][1] + (pts[k + 1][1] - pts[k][1]) * f];
  return (
    <svg width={600} height={340}>
      <polyline points={pts.map((q) => q.join(",")).join(" ")} fill="none" stroke={p < 1 ? ROJO : C.green} strokeWidth={5} strokeOpacity={0.85} />
      {PARADAS.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={11} fill={i === 0 ? ORO : CIAN} />
      ))}
      <rect x={cam[0] - 14} y={cam[1] - 10} width={28} height={20} rx={4} fill="#ffffff" />
    </svg>
  );
};

const PORTADAS = [CIAN, ORO, VIOLETA, C.green, NARANJA, C.coral, "#7aa2ff", "#ffe08a"];
const ORDEN_REC = [3, 0, 6, 1, 7, 2, 5, 4];

const Casos: React.FC<EscenaProps> = ({ lineas }) => {
  const [c1, c2] = lineas;
  const frame = useCurrentFrame();
  if (frame < c2.at) {
    const atMejor = W(c1, "mejor");
    return (
      <Stage gap={26}>
        <Words text="Caso 1: *UPS*" size={64} accent={CIAN} delay={c1.at} />
        <div style={{ display: "flex", gap: 50, alignItems: "center" }}>
          <Panel color={frame >= atMejor + 30 ? C.green : ROJO}>
            <RutaUps frame={frame} atMejor={atMejor} />
            <Sub color={C.dim} size={20}>
              {frame >= atMejor + 30 ? "ruta calculada por ORION" : "ruta sin optimizar"}
            </Sub>
          </Panel>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              ["ORION: la mejor ruta para cada camión", CIAN, W(c1, "ORION")],
              ["≈ 100 millones de millas menos al año", C.green, W(c1, "100")],
              ["≈ 10 millones de galones de combustible", ORO, W(c1, "10")],
            ].map(([t, col, at]) => (
              <div key={t as string} style={{ opacity: frame >= (at as number) ? 1 : 0.1 }}>
                <Panel color={col as string}>
                  <Titulo size={36} color={col as string}>
                    {t}
                  </Titulo>
                </Panel>
              </div>
            ))}
          </div>
        </div>
        <FuenteBD>UPS, comunicado de prensa sobre ORION (cifras de la empresa) · ruta: ejemplo simplificado</FuenteBD>
      </Stage>
    );
  }
  const atRec = W(c2, "recomienda");
  const p = suave(p0(frame, atRec, 24));
  return (
    <Stage gap={30}>
      <Words text="Caso 2: *Netflix*" size={64} accent={CIAN} delay={c2.at} />
      <div style={{ position: "relative", width: 8 * 170, height: 230 }}>
        {PORTADAS.map((col, i) => {
          const destino = ORDEN_REC.indexOf(i);
          const x = (i + (destino - i) * p) * 170;
          return <div key={i} style={{ position: "absolute", left: x, top: 0, width: 150, height: 220, borderRadius: 14, background: `linear-gradient(160deg, ${col}, ${col}55)`, border: `3px solid ${col}` }} />;
        })}
      </div>
      {frame >= atRec && <Sub color={C.ink}>el sistema reordena lo que ve cada persona</Sub>}
      {frame >= W(c2, "80") && (
        <Aparece at={W(c2, "80")}>
          <Panel color={C.coral} style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <div style={{ width: 600, height: 34, background: "#ffffff12", borderRadius: 8 }}>
              <div style={{ width: `${80 * suave(p0(frame, W(c2, "80"), 25))}%`, height: "100%", background: C.coral, borderRadius: 8 }} />
            </div>
            <Titulo size={36} color={C.coral}>
              ≈ 80 % de las horas vistas
            </Titulo>
          </Panel>
        </Aparece>
      )}
      <FuenteBD>C. Gomez-Uribe y N. Hunt, «The Netflix Recommender System», ACM TMIS (2015) · portadas abstractas</FuenteBD>
    </Stage>
  );
};

// ───────────────────────── Mitos ─────────────────────────

const Mitos: React.FC<EscenaProps> = ({ lineas }) => {
  const [x1, x2, x3] = lineas;
  const frame = useCurrentFrame();
  const mitos: [string, string, LineaPlan, string, string, string][] = [
    ["la gobernanza es solo burocracia", "sin ella, cada área tiene su propio número", x1, "Falso", "VERDAD", C.green],
    ["el científico de datos hace todo", "sin ingenieros ni reglas, no tiene con qué trabajar", x2, "Falso", "VERDAD", C.green],
    ["si son anónimos, no hay riesgo", "quitar el nombre no siempre basta", x3, "Media", "MEDIA VERDAD", ORO],
  ];
  const actual = frame < x2.at ? 0 : frame < x3.at ? 1 : 2;
  const atDist = W(x1, "distintos");
  const atPostal = W(x3, "postal");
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
        {actual === 0 && frame >= atDist && (
          <Aparece at={atDist}>
            <div style={{ display: "flex", gap: 30, alignItems: "center" }}>
              {[
                ["VENTAS", "clientes: 10 400", CIAN],
                ["FINANZAS", "clientes: 9 870", ORO],
              ].map(([a, n, col]) => (
                <Panel key={a} color={col}>
                  <Sub color={col}>{a}</Sub>
                  <Titulo size={40}>{n}</Titulo>
                </Panel>
              ))}
              {frame >= W(x1, "creer") && (
                <Titulo size={56} color={C.coral}>
                  ¿cuál es?
                </Titulo>
              )}
            </div>
          </Aparece>
        )}
        {actual === 1 && frame >= W(x2, "ingenieros") && (
          <Aparece at={W(x2, "ingenieros")}>
            <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
              {[
                ["ingeniero", CIAN],
                ["analista", ORO],
                ["científico", VIOLETA],
                ["ingeniero de ML", C.green],
              ].map(([t, col], i) => (
                <React.Fragment key={t}>
                  {i > 0 && <Titulo size={40} color={C.dim}>→</Titulo>}
                  <Chip bg={col} color={C.bg} size={28}>
                    {t}
                  </Chip>
                </React.Fragment>
              ))}
              {frame >= W(x2, "reglas") && (
                <Chip bg={NARANJA} color={C.bg} size={28}>
                  + reglas claras
                </Chip>
              )}
            </div>
          </Aparece>
        )}
        {actual === 2 && frame >= atPostal && (
          <Aparece at={atPostal}>
            <Panel color={ORO} style={{ display: "flex", gap: 30, alignItems: "center" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[
                  ["código postal", "postal"],
                  ["fecha de nacimiento", "nacimiento"],
                  ["sexo", "sexo"],
                ].map(([t, pal]) => (
                  <div key={t} style={{ opacity: frame >= W(x3, pal) ? 1 : 0.12 }}>
                    <Chip bg="#ffffff18" color={C.ink} size={26}>
                      {t}
                    </Chip>
                  </div>
                ))}
              </div>
              <Titulo size={50} color={ORO}>
                →
              </Titulo>
              <div style={{ fontSize: 90, opacity: frame >= W(x3, "identificar") ? 1 : 0.15 }}>👤</div>
              {frame >= W(x3, "87") && (
                <Titulo size={44} color={ORO}>
                  ≈ 87 % identificables
                </Titulo>
              )}
            </Panel>
          </Aparece>
        )}
      </div>
      <FuenteBD>{actual === 2 ? "L. Sweeney, «Simple Demographics Often Identify People Uniquely» (2000), población de EE. UU." : "Ejemplo simplificado"}</FuenteBD>
    </Stage>
  );
};

// ───────────────────────── Reto y resumen ─────────────────────────

const Quiz: React.FC<EscenaProps> = ({ lineas }) => {
  const [r4, r5] = lineas;
  const frame = useCurrentFrame();
  if (frame < r5.at) {
    const tareas: [string, string][] = [
      ["1 · que los datos de ventas lleguen limpios cada noche", "limpios"],
      ["2 · un tablero con las ventas por sucursal", "tablero"],
      ["3 · predecir qué clientes dejarán de comprar", "predecir"],
    ];
    return (
      <Stage gap={24}>
        <Aparece at={r4.at}>
          <Chip bg={ORO} size={34}>
            RETO · ¿qué rol hace cada tarea?
          </Chip>
        </Aparece>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {tareas.map(([t, pal]) => (
            <div key={t} style={{ opacity: frame >= W(r4, pal) ? 1 : 0.1 }}>
              <Panel color={CIAN} style={{ padding: "12px 24px", width: 1100 }}>
                <Titulo size={34}>{t}</Titulo>
              </Panel>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 14, opacity: frame >= W(r4, "rol") ? 1 : 0.1 }}>
          {[
            ["ingeniero de datos", CIAN],
            ["analista", ORO],
            ["científico de datos", VIOLETA],
            ["ingeniero de ML", C.green],
            ["responsable de datos", NARANJA],
          ].map(([t, col]) => (
            <Chip key={t} bg={col} color={C.bg} size={24}>
              {t}
            </Chip>
          ))}
        </div>
        {frame >= W(r4, "Déjalo") && (
          <Sticker bg={CIAN} color={C.bg} size={36} delay={W(r4, "Déjalo")}>
            Déjalo en los comentarios
          </Sticker>
        )}
      </Stage>
    );
  }
  const ideas: [string, string, string][] = [
    ["gobernanza: dueños, catálogo, calidad y acceso", CIAN, "gobernanza"],
    ["también es ley: RGPD y la ley mexicana", ORO, "ley"],
    ["cada rol hace una parte del trabajo", C.green, "rol"],
  ];
  return (
    <Stage gap={30}>
      <Words text="En *resumen*" size={72} accent={C.green} delay={r5.at} />
      <div style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "center" }}>
        {ideas.map(([t, col, pal]) => (
          <div key={t} style={{ opacity: frame >= W(r5, pal) ? 1 : 0.12 }}>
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
      <CierreCurso {...p} n={10} etiqueta="PRÓXIMO · BIG DATA #10 · EL ÚLTIMO" titulo="De los datos a las *decisiones*" sub="juntamos todo lo de la serie" />
    </>
  );
};

export const BD09 = leerGuion(guion);

export const BD09Gobernanza: React.FC = () => (
  <VideoLargo
    guion={BD09}
    escenas={{
      gancho: Gancho,
      serie: ({ frames }) => <SerieBigData n={9} unidad="PUA Datos Masivos · Unidad III temas 3.3 y 3.4 · Unidad II tema 2.3" frames={frames} />,
      gobernanza: Gobernanza,
      leyes: Leyes,
      roles: Roles,
      casos: Casos,
      mitos: Mitos,
      quiz: Quiz,
      cierre: Cierre,
    }}
  />
);
