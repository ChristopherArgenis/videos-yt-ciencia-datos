import React, { useMemo } from "react";
import { useCurrentFrame } from "remotion";
import { Card, Sticker, Stage, Words } from "../kit/kit";
import { enPalabra, leerGuion, VideoLargo, type EscenaProps, type LineaPlan } from "../kit/largo";
import { Aparece, Chip } from "../kit/futbol";
import { CierreCurso } from "../kit/curso";
import { CIAN, FondoCiudad, FuenteBD, Panel, SerieBigData } from "../kit/bigdata";
import { Lienzo } from "../kit/three/Lienzo";
import { camaraEn } from "../kit/three/Camara";
import { azar } from "../kit/three/Espacio";
import { MarteSonda, TuberiaETL } from "../kit/three/BigData3D";
import { C, FONT, MONO } from "../kit/theme";
import guion from "../guiones/bd07-etl.json";

// Big Data #7 · ETL (PUA Datos Masivos: IV 4.2). Rejilla + karaoke + voz_c.
// 3D con look de cine: Marte y la sonda que baja de más (gancho) y una tubería E → T → L con paquetes que salen
// de 3 fuentes en un ciclo fijo de 1 s. Todo lo que aparece se sincroniza con la palabra dicha (enPalabra).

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
const COL_E = CIAN;
const COL_T = ORO;
const COL_L = C.green;

// ───────────────────────── Gancho: la nave perdida ─────────────────────────

const Gancho: React.FC<EscenaProps> = ({ lineas, frames }) => {
  const [g1, g2] = lineas;
  const frame = useCurrentFrame();
  const s = frame / 30;
  const atFuego = W(g2, "perdió");
  const cam = camaraEn(
    [
      [0, { pos: [3.5, 3.2, 14], mira: [0.8, 0.2, 0], fov: 46 }],
      [atFuego / 30, { pos: [1.2, 1.6, 9.5], mira: [0, 0, 2], fov: 46 }],
      [frames / 30, { pos: [0.6, 1.4, 9.0], mira: [0, 0, 2], fov: 46 }],
    ],
    s,
  );
  const atLibras = W(g2, "libras");
  const atNewtons = W(g2, "newtons");
  const atConv = W(g2, "convirtió");
  const atMover = W(g2, "Mover");
  return (
    <>
      <Lienzo cam={cam} fondo="#020308" ambiente={0.15} luz={{ pos: [-6, 4, 7], intensidad: 0.4, color: "#fff1e0" }} cine={CINE}>
        <MarteSonda s={s} tFuego={atFuego / 30} />
      </Lienzo>
      <div style={{ position: "absolute", left: 80, top: 120, display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-start" }}>
        <Aparece at={g1.at}>
          <Panel color={C.coral}>
            <Sub color={C.coral}>MARS CLIMATE ORBITER · 23 SEP 1999</Sub>
            {frame >= W(g1, "125") && <Titulo size={52}>~125 millones de dólares</Titulo>}
          </Panel>
        </Aparece>
        {frame >= g2.at && (
          <Aparece at={g2.at}>
            <Panel color="#ffffff55" style={{ padding: "10px 20px" }}>
              <Sub color={C.green}>● ruta planeada</Sub>
              <Sub color={ROJO}>● ruta real (más baja)</Sub>
            </Panel>
          </Aparece>
        )}
      </div>
      <div style={{ position: "absolute", right: 90, top: 120, display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-end" }}>
        {frame >= atLibras && (
          <Aparece at={atLibras}>
            <Panel color={ORO}>
              <Sub color={ORO}>PROGRAMA EN TIERRA MANDA</Sub>
              <Titulo size={40}>libras · lbf·s</Titulo>
            </Panel>
          </Aparece>
        )}
        {frame >= atNewtons && (
          <Aparece at={atNewtons}>
            <Panel color={CIAN}>
              <Sub color={CIAN}>PROGRAMA DE LA NAVE ESPERA</Sub>
              <Titulo size={40}>newtons · N·s</Titulo>
            </Panel>
          </Aparece>
        )}
        {frame >= atConv && (
          <Aparece at={atConv}>
            <Panel color={C.coral}>
              <Titulo size={40} color={C.coral}>
                1 lbf·s = 4.45 N·s · sin convertir
              </Titulo>
            </Panel>
          </Aparece>
        )}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 230, display: "flex", justifyContent: "center" }}>
        {frame >= atMover && (
          <Sticker bg={ORO} color={C.bg} size={44} delay={atMover}>
            mover datos entre sistemas no es fácil
          </Sticker>
        )}
      </div>
      <FuenteBD>NASA, Mars Climate Orbiter Mishap Investigation Board (1999) · JPL (1999) · ilustración 3D, Marte no es un mapa real</FuenteBD>
    </>
  );
};

// ───────────────────────── Extraer, transformar y cargar (3D) ─────────────────────────

const Etl: React.FC<EscenaProps> = ({ lineas, frames }) => {
  const [t1, t2, t3, t4] = lineas;
  const frame = useCurrentFrame();
  const s = frame / 30;
  const resalta = frame >= t4.at ? 2 : frame >= t3.at ? 1 : frame >= t2.at ? 0 : -1;
  const lejos = { pos: [0, 4.2, 17] as [number, number, number], mira: [0, 1.8, 0] as [number, number, number], fov: 48 };
  const cam = camaraEn(
    [
      [0, lejos],
      [t2.at / 30, { pos: [-3.5, 3.4, 13.5], mira: [-4.5, 2.0, 0], fov: 48 }],
      [t3.at / 30, { pos: [0.6, 3.4, 12.5], mira: [0.6, 1.8, 0], fov: 48 }],
      [t4.at / 30, { pos: [5.0, 3.6, 13.5], mira: [5.8, 2.0, 0], fov: 48 }],
      [W(t4, "repite") / 30, lejos],
      [frames / 30, { ...lejos, pos: [0, 4.4, 17.6] }],
    ],
    s,
  );
  const tareasT: [string, string][] = [
    ["quitar filas repetidas y vacías", "repetidas"],
    ["fechas: 27/12/2026 → 2026-12-27", "fechas"],
    ["convertir unidades y monedas", "unidades"],
    ["juntar las tablas", "juntar"],
  ];
  return (
    <>
      <Lienzo cam={cam} fondo="#03050b" ambiente={0.35} luz={{ pos: [2, 8, 6], intensidad: 0.6, color: "#cfe0ff" }} cine={CINE} bruma={{ color: "#03050b", densidad: 0.02 }}>
        <TuberiaETL s={s} resalta={resalta} />
      </Lienzo>
      <div style={{ position: "absolute", left: 80, top: 120, display: "flex", flexDirection: "column", gap: 12, alignItems: "flex-start" }}>
        {frame < t2.at && frame >= W(t1, "tienda") && (
          <Aparece at={W(t1, "tienda")}>
            <Chip bg="#ffffff18" color={C.ink} size={28}>
              una tienda · 3 fuentes de datos
            </Chip>
          </Aparece>
        )}
        {resalta === 0 && (
          <Aparece at={t2.at}>
            <Panel color={COL_E}>
              <Titulo size={40} color={COL_E}>
                E · EXTRAER
              </Titulo>
              {frame >= W(t2, "todo") && <Sub color={C.ink}>copia completa: todo</Sub>}
              {frame >= W(t2, "nuevo") && <Sub color={COL_E}>incremental: solo lo nuevo → más rápido</Sub>}
            </Panel>
          </Aparece>
        )}
        {resalta === 1 && (
          <Aparece at={t3.at}>
            <Panel color={COL_T}>
              <Titulo size={40} color={COL_T}>
                T · TRANSFORMAR
              </Titulo>
              {tareasT.map(([t, pal]) => (
                <div key={t} style={{ opacity: frame >= W(t3, pal) ? 1 : 0.12 }}>
                  <Sub color={C.ink}>✓ {t}</Sub>
                </div>
              ))}
            </Panel>
          </Aparece>
        )}
        {resalta === 2 && (
          <Aparece at={t4.at}>
            <Panel color={COL_L}>
              <Titulo size={40} color={COL_L}>
                L · CARGAR
              </Titulo>
              {frame >= W(t4, "almacén") && <Sub color={C.ink}>al almacén de datos (data warehouse)</Sub>}
              {frame >= W(t4, "reportes") && <Sub color={COL_L}>listo para reportes</Sub>}
            </Panel>
          </Aparece>
        )}
      </div>
      <div style={{ position: "absolute", right: 90, top: 120, display: "flex", flexDirection: "column", gap: 12, alignItems: "flex-end" }}>
        {frame >= W(t3, "repetidas") && frame < t4.at && (
          <Aparece at={W(t3, "repetidas")}>
            <Chip bg={ROJO} color={C.bg} size={26}>
              rojo = repetido o vacío: se aparta
            </Chip>
          </Aparece>
        )}
        {frame >= W(t4, "noche") && (
          <Aparece at={W(t4, "noche")}>
            <Panel color={CIAN}>
              <Titulo size={44} color={CIAN}>
                🕑 cada noche, 2:00
              </Titulo>
              <Sub color={C.ink}>E → T → L se repite solo</Sub>
            </Panel>
          </Aparece>
        )}
      </div>
      <FuenteBD>Ejemplo simplificado · ilustración 3D</FuenteBD>
    </>
  );
};

// ───────────────────────── Arquitectura y ELT (2D) ─────────────────────────

const Caja: React.FC<{ titulo: string; sub: string; color: string; on: boolean; w?: number }> = ({ titulo, sub, color, on, w = 330 }) => (
  <div style={{ opacity: on ? 1 : 0.1, transition: "none" }}>
    <Card accent={color} style={{ width: w, padding: "16px 18px", textAlign: "center" }}>
      <Titulo size={34} color={color}>
        {titulo}
      </Titulo>
      <Sub color={C.ink} size={21}>
        {sub}
      </Sub>
    </Card>
  </div>
);

/** Flecha con un pulso que la recorre una vez por segundo (el mismo ritmo que la tubería). */
const Flecha: React.FC<{ frame: number; on: boolean; ancho?: number }> = ({ frame, on, ancho = 90 }) => (
  <div style={{ position: "relative", width: ancho, height: 8, background: on ? `${CIAN}55` : "#ffffff10", borderRadius: 4 }}>
    {on && <div style={{ position: "absolute", top: -5, left: ((frame % 30) / 30) * (ancho - 18), width: 18, height: 18, borderRadius: 9, background: CIAN, boxShadow: `0 0 14px ${CIAN}` }} />}
  </div>
);

const Bloque: React.FC<{ l: string; col: string; x: number }> = ({ l, col, x }) => (
  <div style={{ position: "absolute", left: x, top: 0, width: 130, height: 90, borderRadius: 14, background: `${col}22`, border: `3px solid ${col}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
    <Titulo size={52} color={col}>
      {l}
    </Titulo>
  </div>
);

const Arquitectura: React.FC<EscenaProps> = ({ lineas }) => {
  const [a1, a2] = lineas;
  const frame = useCurrentFrame();
  if (frame < a2.at) {
    const ats = [W(a1, "fuentes"), W(a1, "zona"), W(a1, "almacén"), W(a1, "Tableau")];
    const cajas: [string, string, string][] = [
      ["FUENTES", "CSV · API · base de datos", ORO],
      ["ZONA DE PASO", "staging: copia cruda", "#c792ea"],
      ["ALMACÉN", "tablas limpias", COL_L],
      ["TABLEAU", "gráficas para decidir", CIAN],
    ];
    return (
      <Stage gap={40}>
        <Words text="La forma *típica*" size={64} accent={CIAN} delay={a1.at} />
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {cajas.map(([t, sub, col], i) => (
            <React.Fragment key={t}>
              {i > 0 && <Flecha frame={frame} on={frame >= ats[i]} />}
              <Caja titulo={t} sub={sub} color={col} on={frame >= ats[i]} />
            </React.Fragment>
          ))}
        </div>
        <div style={{ opacity: frame >= W(a1, "mal") ? 1 : 0 }}>
          <Chip bg="#c792ea" color={C.bg} size={26}>
            la copia cruda sirve para repetir si algo sale mal
          </Chip>
        </div>
        <FuenteBD>Ejemplo simplificado</FuenteBD>
      </Stage>
    );
  }
  // ETL contra ELT: la T se mueve al final
  const atElt = W(a2, "ELT");
  const atMueve = W(a2, "transformas");
  const pT = suave(p0(frame, atMueve, 30));
  return (
    <Stage gap={36}>
      <Words text="ETL y *ELT*" size={68} accent={CIAN} delay={a2.at} />
      {[
        ["ETL", false],
        ["ELT", true],
      ].map(([n, elt]) => (
        <div key={n as string} style={{ display: "flex", alignItems: "center", gap: 40, opacity: !elt || frame >= atElt ? 1 : 0.1 }}>
          <div style={{ width: 160 }}>
            <Titulo size={48}>{n}</Titulo>
          </div>
          <div style={{ position: "relative", width: 560, height: 90 }}>
            <Bloque l="E" col={COL_E} x={0} />
            <Bloque l="T" col={COL_T} x={elt ? 190 + 190 * pT : 190} />
            <Bloque l="L" col={COL_L} x={elt ? 380 - 190 * pT : 380} />
          </div>
          <div style={{ width: 620 }}>
            <Sub color={C.ink}>{elt ? (frame >= atMueve ? "carga crudo y transforma dentro (nube / data lake)" : "") : "transforma antes de cargar"}</Sub>
          </div>
        </div>
      ))}
      <div style={{ display: "flex", gap: 20, opacity: frame >= W(a2, "lake") ? 1 : 0 }}>
        <Chip bg={CIAN} color={C.bg} size={26}>
          ← data lake: Big Data #2
        </Chip>
        {frame >= W(a2, "letras") && (
          <Chip bg={ORO} color={C.bg} size={26}>
            mismas letras, otro orden
          </Chip>
        )}
      </div>
      <FuenteBD>Ejemplo simplificado</FuenteBD>
    </Stage>
  );
};

// ───────────────────────── APIs y orquestación (2D) ─────────────────────────

const PanelApi: React.FC<{ l: LineaPlan; frame: number; activo: boolean }> = ({ l, frame, activo }) => {
  const atPag = W(l, "páginas");
  const atLim = W(l, "límite");
  // antes del límite: una página por segundo. Desde el límite: ciclo de 4 s = 3 peticiones y 1 s de espera.
  let pagina = 0;
  let fase = 0;
  let espera = false;
  if (frame >= atPag) {
    if (frame < atLim) {
      const t = (frame - atPag) / 30;
      pagina = Math.floor(t) + 1;
      fase = t % 1;
    } else {
      const base = Math.floor((atLim - atPag) / 30) + 1;
      const t = (frame - atLim) / 30;
      const ciclo = Math.floor(t / 4);
      const k = Math.floor(t % 4);
      espera = k === 3;
      pagina = base + ciclo * 3 + Math.min(k, 2) + 1;
      fase = espera ? 0 : t % 1;
    }
  }
  return (
    <Panel color={CIAN} style={{ width: 760, opacity: activo ? 1 : 0.45, display: "flex", flexDirection: "column", gap: 14 }}>
      <Titulo size={38} color={CIAN}>
        API · una ventanilla
      </Titulo>
      <div style={{ position: "relative", height: 120 }}>
        <div style={{ position: "absolute", left: 0, top: 20, width: 170, height: 80, borderRadius: 12, border: `3px solid ${ORO}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Sub color={ORO}>tu ETL</Sub>
        </div>
        <div style={{ position: "absolute", right: 0, top: 20, width: 170, height: 80, borderRadius: 12, border: `3px solid ${CIAN}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Sub color={CIAN}>tienda</Sub>
        </div>
        {pagina > 0 && !espera && (
          <div
            style={{
              position: "absolute",
              top: fase < 0.5 ? 8 : 70,
              left: fase < 0.5 ? 180 + (fase / 0.5) * 230 : 410 - ((fase - 0.5) / 0.5) * 230,
              padding: "2px 10px",
              borderRadius: 8,
              background: fase < 0.5 ? ORO : CIAN,
              fontFamily: MONO,
              fontWeight: 700,
              fontSize: 18,
              color: C.bg,
            }}
          >
            {fase < 0.5 ? `GET pagina=${pagina}` : "{ JSON }"}
          </div>
        )}
        {espera && <div style={{ position: "absolute", left: 330, top: 30, fontSize: 52 }}>⏳</div>}
      </div>
      <Sub color={C.ink}>página {pagina || "–"}{frame >= W(l, "100") ? " · 100 ventas por página" : ""}</Sub>
      {frame >= atLim && <Sub color={C.coral}>límite: 3 peticiones y espera (ejemplo)</Sub>}
    </Panel>
  );
};

const NODOS = ["extraer", "limpiar", "cargar", "reporte"];

const PanelOrquesta: React.FC<{ l: LineaPlan; frame: number }> = ({ l, frame }) => {
  const atPrim = W(l, "primero");
  const atFalla = W(l, "falla");
  const atRe = W(l, "reintenta");
  const atAlerta = W(l, "alertas");
  const estado = (i: number): string => {
    if (i === 0) return frame >= atPrim ? "ok" : "";
    if (i === 1) return frame >= atRe + 12 ? "ok" : frame >= atRe ? "re" : frame >= atFalla ? "mal" : frame >= atPrim + 20 ? "corre" : "";
    return frame >= atRe + 12 + 24 * (i - 1) ? "ok" : "";
  };
  const col = (e: string) => (e === "ok" ? C.green : e === "mal" ? ROJO : e === "re" || e === "corre" ? ORO : "#ffffff30");
  return (
    <Panel color={ORO} style={{ width: 860, display: "flex", flexDirection: "column", gap: 16 }}>
      <Titulo size={38} color={ORO}>
        Orquestador
      </Titulo>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        {NODOS.map((n, i) => {
          const e = estado(i);
          return (
            <React.Fragment key={n}>
              {i > 0 && <div style={{ width: 28, height: 6, background: estado(i - 1) === "ok" ? C.green : "#ffffff20", borderRadius: 3 }} />}
              <div style={{ padding: "12px 14px", borderRadius: 14, border: `3px solid ${col(e)}`, background: `${col(e)}22`, minWidth: 150, textAlign: "center" }}>
                <Sub color={col(e) === "#ffffff30" ? C.dim : C.ink}>{n}</Sub>
                <Sub color={col(e)} size={18}>
                  {e === "ok" ? "✓ listo" : e === "mal" ? "✗ falló" : e === "re" ? "↻ reintento" : e === "corre" ? "corriendo" : "en espera"}
                </Sub>
              </div>
            </React.Fragment>
          );
        })}
      </div>
      <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
        {frame >= W(l, "avisar") && (
          <Chip bg={frame >= atAlerta ? C.coral : "#ffffff18"} color={frame >= atAlerta ? C.bg : C.ink} size={24}>
            ✉ {frame >= atAlerta ? "alerta enviada al equipo" : "¿a quién avisar?"}
          </Chip>
        )}
        {frame >= W(l, "Airflow") && (
          <Chip bg={CIAN} color={C.bg} size={24}>
            Apache Airflow · Airbnb · 2014
          </Chip>
        )}
      </div>
    </Panel>
  );
};

const Apis: React.FC<EscenaProps> = ({ lineas }) => {
  const [p1, p2] = lineas;
  const frame = useCurrentFrame();
  return (
    <Stage gap={34}>
      <Words text="APIs y *orquestación*" size={64} accent={CIAN} delay={p1.at} />
      <div style={{ display: "flex", gap: 40, alignItems: "flex-start" }}>
        <PanelApi l={p1} frame={frame} activo={frame < p2.at} />
        <div style={{ opacity: frame >= p2.at ? 1 : 0.08 }}>
          <PanelOrquesta l={p2} frame={frame} />
        </div>
      </div>
      <FuenteBD>{frame >= p2.at ? "documentación de Apache Airflow (historia del proyecto) · ejemplo simplificado" : "Ejemplo simplificado"}</FuenteBD>
    </Stage>
  );
};

// ───────────────────────── Código ─────────────────────────

const LINEAS_COD: [string, string, string, string][] = [
  ["E", COL_E, 'ventas = pd.read_csv("ventas.csv")', "Lee"],
  ["T", COL_T, 'ventas = ventas.drop_duplicates().dropna(subset=["total"])', "quita"],
  ["T", COL_T, 'ventas["fecha"] = pd.to_datetime(ventas["fecha"], dayfirst=True)', "fechas"],
  ["T", COL_T, 'diario = ventas.groupby("fecha")["total"].sum()', "suma"],
  ["L", COL_L, 'diario.to_sql("ventas_diarias", conexion)', "guarda"],
];
const FILAS: [string, string, string][] = [
  ["27/12/2026", "Centro", "120"],
  ["27/12/2026", "Centro", "120"],
  ["27/12/2026", "Norte", "—"],
  ["28/12/2026", "Norte", "80"],
  ["28/12/2026", "Centro", "50"],
];

const Celda: React.FC<{ children: React.ReactNode; w: number; color?: string; tachar?: boolean }> = ({ children, w, color = C.ink, tachar }) => (
  <div style={{ width: w, fontFamily: MONO, fontWeight: 700, fontSize: 24, color, textDecoration: tachar ? "line-through" : "none" }}>{children}</div>
);

const Codigo: React.FC<EscenaProps> = ({ lineas }) => {
  const [c1] = lineas;
  const frame = useCurrentFrame();
  const ats = LINEAS_COD.map(([, , , pal]) => W(c1, pal));
  const actual = ats.filter((a) => frame >= a).length - 1;
  const quitado = frame >= ats[1];
  const fechas = frame >= ats[2];
  const sumado = frame >= ats[3];
  const iso = (f: string) => (fechas ? `${f.slice(6)}-${f.slice(3, 5)}-${f.slice(0, 2)}` : f);
  return (
    <Stage gap={26}>
      <Words text="Un ETL en *5 líneas*" size={60} accent={CIAN} delay={c1.at} />
      <Card accent={CIAN} style={{ padding: "22px 30px", display: "flex", flexDirection: "column", gap: 14, width: 1700 }}>
        {LINEAS_COD.map(([n, col, cod], i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 22, opacity: frame >= ats[i] ? (i === actual || frame >= W(c1, "Extraer") ? 1 : 0.45) : 0.08 }}>
            <div style={{ width: 70, flexShrink: 0 }}>
              <Chip bg={col} color={C.bg} size={24}>
                {n}
              </Chip>
            </div>
            <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 28, color: i === actual ? col : C.ink, whiteSpace: "pre" }}>{cod}</div>
          </div>
        ))}
      </Card>
      <div style={{ display: "flex", gap: 40, alignItems: "center", opacity: frame >= ats[0] ? 1 : 0 }}>
        <Panel color={ORO} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <Sub color={ORO} size={20}>
            ventas.csv
          </Sub>
          {FILAS.map(([f, s, t], i) => {
            const fuera = quitado && (i === 1 || i === 2);
            return (
              <div key={i} style={{ display: "flex", opacity: fuera ? 0.35 : 1 }}>
                <Celda w={190} color={fechas && !fuera ? COL_T : C.ink} tachar={fuera}>
                  {fuera ? f : iso(f)}
                </Celda>
                <Celda w={120} tachar={fuera}>
                  {s}
                </Celda>
                <Celda w={70} color={fuera ? ROJO : C.ink} tachar={fuera}>
                  {t}
                </Celda>
              </div>
            );
          })}
        </Panel>
        {sumado && (
          <>
            <Titulo size={60} color={CIAN}>
              →
            </Titulo>
            <Aparece at={ats[3]}>
              <Panel color={COL_L} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <Sub color={COL_L} size={20}>
                  {frame >= ats[4] ? "tabla ventas_diarias (base de datos)" : "ventas por día"}
                </Sub>
                {[
                  ["2026-12-27", "120"],
                  ["2026-12-28", "130"],
                ].map(([f, t]) => (
                  <div key={f} style={{ display: "flex" }}>
                    <Celda w={190}>{f}</Celda>
                    <Celda w={80} color={COL_L}>
                      {t}
                    </Celda>
                  </div>
                ))}
              </Panel>
            </Aparece>
          </>
        )}
      </div>
      <FuenteBD>pandas · ejemplo simplificado (resultado verificado en Python)</FuenteBD>
    </Stage>
  );
};

// ───────────────────────── Mitos ─────────────────────────

const Mitos: React.FC<EscenaProps> = ({ lineas }) => {
  const [m1, m2, m3] = lineas;
  const frame = useCurrentFrame();
  const mitos: [string, string, LineaPlan, string, string, string][] = [
    ["el 80 % del tiempo es limpiar datos", "cargar + limpiar ≈ 45 % (encuesta 2020)", m1, "Media", "MEDIA VERDAD", ORO],
    ["el ETL murió: ahora todo es ELT", "mismo trabajo, otro orden; se usan los dos", m2, "Falso", "VERDAD", C.green],
    ["si corre sin errores, los datos están bien", "hay que revisar los datos", m3, "Falso", "VERDAD", C.green],
  ];
  const actual = frame < m2.at ? 0 : frame < m3.at ? 1 : 2;
  const atCargar = W(m1, "cargar");
  const at45 = W(m1, "45");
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
        {actual === 0 && frame >= atCargar && (
          <Aparece at={atCargar}>
            <Panel color={ORO} style={{ display: "flex", flexDirection: "column", gap: 14, width: 1300 }}>
              <div style={{ position: "relative", height: 56, background: "#ffffff10", borderRadius: 10 }}>
                <div style={{ position: "absolute", left: 0, top: 0, height: "100%", width: `${19 * suave(p0(frame, atCargar, 20))}%`, background: CIAN, borderRadius: "10px 0 0 10px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Sub color={C.bg}>cargar 19 %</Sub>
                </div>
                <div style={{ position: "absolute", left: "19%", top: 0, height: "100%", width: `${26 * suave(p0(frame, W(m1, "limpiar"), 20))}%`, background: ORO, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Sub color={C.bg}>limpiar 26 %</Sub>
                </div>
                <div style={{ position: "absolute", left: "80%", top: -10, bottom: -10, width: 4, background: C.coral }} />
                <div style={{ position: "absolute", left: "81%", top: 10 }}>
                  <Sub color={C.coral}>80 % (el mito)</Sub>
                </div>
              </div>
              {frame >= at45 && (
                <Titulo size={40} color={ORO}>
                  = 45 % del tiempo · 2 360 personas encuestadas
                </Titulo>
              )}
            </Panel>
          </Aparece>
        )}
        {actual === 1 && frame >= W(m2, "orden") && (
          <Aparece at={W(m2, "orden")}>
            <Panel color={C.green} style={{ display: "flex", gap: 40, alignItems: "center" }}>
              <Titulo size={44} color={CIAN}>
                E → T → L
              </Titulo>
              <Titulo size={44} color={C.dim}>
                y
              </Titulo>
              <Titulo size={44} color={ORO}>
                E → L → T
              </Titulo>
              {frame >= W(m2, "dos") && <Sub color={C.green}>según el caso</Sub>}
            </Panel>
          </Aparece>
        )}
        {actual === 2 && frame >= W(m3, "Marte") && (
          <Aparece at={W(m3, "Marte")}>
            <Panel color={C.green} style={{ display: "flex", gap: 50, alignItems: "center" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 70 }}>🛰️</div>
                <Sub color={C.green}>sin errores ✓</Sub>
                <Sub color={ROJO}>nave perdida ✗</Sub>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[
                  ["¿cuántas filas llegaron?", "filas"],
                  ["¿valores en rango?", "rango"],
                  ["¿en qué unidades vienen?", "unidades"],
                ].map(([t, pal]) => (
                  <div key={t} style={{ opacity: frame >= W(m3, pal) ? 1 : 0.12 }}>
                    <Titulo size={34}>☑ {t}</Titulo>
                  </div>
                ))}
              </div>
            </Panel>
          </Aparece>
        )}
      </div>
      <FuenteBD>{actual === 0 ? "Anaconda, 2020 State of Data Science (2 360 personas de 100 países)" : actual === 2 ? "NASA / JPL (1999) · ejemplo simplificado" : "Ejemplo simplificado"}</FuenteBD>
    </Stage>
  );
};

// ───────────────────────── Reto y resumen ─────────────────────────

const Rejilla1000: React.FC<{ frame: number; at40: number; at10: number }> = ({ frame, at40, at10 }) => {
  const marcas = useMemo(() => {
    const r = azar(707);
    const idx = Array.from({ length: 1000 }, (_, i) => i);
    for (let i = idx.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [idx[i], idx[j]] = [idx[j], idx[i]];
    }
    const m = new Map<number, string>();
    idx.slice(0, 40).forEach((i) => m.set(i, "rep"));
    idx.slice(40, 50).forEach((i) => m.set(i, "vac"));
    return m;
  }, []);
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(50, 13px)", gap: 3 }}>
      {Array.from({ length: 1000 }, (_, i) => {
        const t = marcas.get(i);
        const c = t === "rep" && frame >= at40 ? ORO : t === "vac" && frame >= at10 ? ROJO : `${CIAN}55`;
        return <div key={i} style={{ width: 13, height: 13, borderRadius: 2, background: c }} />;
      })}
    </div>
  );
};

const Quiz: React.FC<EscenaProps> = ({ lineas }) => {
  const [r1, r2] = lineas;
  const frame = useCurrentFrame();
  if (frame < r2.at) {
    const at40 = W(r1, "40");
    const at10 = W(r1, "10");
    return (
      <Stage gap={24}>
        <Aparece at={r1.at}>
          <Chip bg={ORO} size={34}>
            RETO · limpiar una tabla
          </Chip>
        </Aparece>
        <div style={{ display: "flex", gap: 40, alignItems: "center" }}>
          <div style={{ opacity: frame >= W(r1, "1") ? 1 : 0.1 }}>
            <Rejilla1000 frame={frame} at40={at40} at10={at10} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              ["1\u00a0000 filas", CIAN, W(r1, "1")],
              ["40 copias exactas", ORO, at40],
              ["10 con total vacío", ROJO, at10],
            ].map(([t, col, at]) => (
              <div key={t as string} style={{ opacity: frame >= (at as number) ? 1 : 0.12 }}>
                <Titulo size={44} color={col as string}>
                  {t}
                </Titulo>
              </div>
            ))}
          </div>
        </div>
        <div style={{ opacity: frame >= W(r1, "Después") ? 1 : 0 }}>
          <Panel color={ORO}>
            <Titulo size={38}>Después de quitar repetidas y vacías, ¿cuántas filas quedan?</Titulo>
          </Panel>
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
    ["E: sacar una copia de cada fuente", COL_E, "extraer"],
    ["T: limpiar, unificar y juntar", COL_T, "transformar"],
    ["L: guardar listo para usar", COL_L, "cargar"],
  ];
  return (
    <Stage gap={28}>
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
      {frame >= W(r2, "revisa") && (
        <Sticker bg={C.coral} color={C.bg} size={40} delay={W(r2, "revisa")}>
          y siempre: revisa los datos
        </Sticker>
      )}
    </Stage>
  );
};

const Cierre: React.FC<EscenaProps> = (p) => {
  const frame = useCurrentFrame();
  const [, x2] = p.lineas;
  return (
    <>
      {frame < x2.at && <FondoCiudad blur={6} oscuro={0.7} />}
      <CierreCurso {...p} n={8} etiqueta="PRÓXIMO · BIG DATA #8" titulo="Big Data en la *nube*" sub="Amazon, Microsoft y Google" />
    </>
  );
};

export const BD07 = leerGuion(guion);

export const BD07Etl: React.FC = () => (
  <VideoLargo
    guion={BD07}
    escenas={{
      gancho: Gancho,
      serie: ({ frames }) => <SerieBigData n={7} unidad="PUA Datos Masivos · Unidad IV tema 4.2" frames={frames} />,
      etl: Etl,
      arquitectura: Arquitectura,
      apis: Apis,
      codigo: Codigo,
      mitos: Mitos,
      quiz: Quiz,
      cierre: Cierre,
    }}
  />
);
