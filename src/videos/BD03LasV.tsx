import React from "react";
import { useCurrentFrame } from "remotion";
import { Card, Sticker, Stage, Words } from "../kit/kit";
import { enPalabra, leerGuion, VideoLargo, type EscenaProps, type LineaPlan } from "../kit/largo";
import { Aparece, Chip } from "../kit/futbol";
import { CierreCurso, Nota } from "../kit/curso";
import { CIAN, FondoCiudad, FuenteBD, Panel, SerieBigData } from "../kit/bigdata";
import { Lienzo } from "../kit/three/Lienzo";
import { camaraEn } from "../kit/three/Camara";
import { COLORES_V, CuboDimension, MonolitosV, NOMBRES_V, POS_V } from "../kit/three/BigData3D";
import { C, FONT, MONO } from "../kit/theme";
import guion from "../guiones/bd03-las-v.json";

// Big Data #3 · Las V del Big Data: verdades y mitos (PUA Datos Masivos, Unidad II: 2.1, 2.1.1, 2.1.2, 2.4).
// Fondo rejilla + karaoke + voz_c. 3D con look de cine: los 5 monolitos de las V y el cubo de la dimensionalidad.
// Todo lo que aparece se sincroniza con la palabra que se dice (enPalabra).

const p0 = (frame: number, a: number, dur: number) => Math.max(0, Math.min(1, (frame - a) / Math.max(1, dur)));
const suave = (t: number) => t * t * (3 - 2 * t);
const W = (l: LineaPlan, p: string, n = 0) => enPalabra(l, p, n);

const Titulo: React.FC<{ children: React.ReactNode; color?: string; size?: number }> = ({ children, color = C.ink, size = 34 }) => (
  <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: size, color, lineHeight: 1.15 }}>{children}</div>
);
const Sub: React.FC<{ children: React.ReactNode; color?: string; size?: number }> = ({ children, color = C.dim, size = 24 }) => (
  <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: size, color }}>{children}</div>
);

// ───────────────────────── Gráfica de la gripe (curvas simplificadas) ─────────────────────────

// Semanas de ago-2011 a ago-2013. CDC: dos temporadas (la 2012-13 fuerte). Google: casi siempre encima y,
// en el pico de 2013, más del doble (Nature, 2013; Lazer y otros, Science, 2014). Curvas ilustrativas.
const SEMANAS = 108;
const cdc = (k: number) => {
  const pico = (c: number, a: number, w: number) => a * Math.exp(-(((k - c) / w) ** 2));
  return 1.2 + pico(30, 1.3, 7) + pico(74, 4.6, 6);
};
const goo = (k: number) => {
  const extra = 1.15 + 0.06 * Math.sin(k * 0.7);
  const pico = 6.4 * Math.exp(-(((k - 75) / 6) ** 2));
  return cdc(k) * extra + pico;
};

const GraficaGripe: React.FC<{ progreso: number; w?: number; h?: number; marcarPico?: boolean }> = ({ progreso, w = 1200, h = 440, marcarPico }) => {
  const max = 13;
  const x = (k: number) => 60 + (k / (SEMANAS - 1)) * (w - 90);
  const y = (v: number) => h - 40 - (v / max) * (h - 70);
  const n = Math.max(2, Math.floor(progreso * SEMANAS));
  const camino = (f: (k: number) => number) =>
    Array.from({ length: n })
      .map((_, k) => `${k === 0 ? "M" : "L"}${x(k).toFixed(1)},${y(f(k)).toFixed(1)}`)
      .join(" ");
  return (
    <svg width={w} height={h} style={{ background: "#070d1cd9", borderRadius: 22, border: "2px solid #ffffff22" }}>
      {[0, 4, 8, 12].map((v) => (
        <line key={v} x1={60} x2={w - 30} y1={y(v)} y2={y(v)} stroke="#ffffff14" />
      ))}
      {[
        ["2011", 0],
        ["2012", 21],
        ["2013", 73],
      ].map(([t, k]) => (
        <text key={t as string} x={x(k as number)} y={h - 12} fontFamily={MONO} fontSize={20} fill={C.dim}>
          {t}
        </text>
      ))}
      <path d={camino(cdc)} stroke="#ffffff" strokeWidth={5} fill="none" />
      <path d={camino(goo)} stroke={CIAN} strokeWidth={5} fill="none" style={{ filter: `drop-shadow(0 0 8px ${CIAN})` }} />
      <text x={70} y={34} fontFamily={MONO} fontSize={22} fill="#fff">
        — médicos (CDC)
      </text>
      <text x={330} y={34} fontFamily={MONO} fontSize={22} fill={CIAN}>
        — Google Flu Trends
      </text>
      {marcarPico && progreso > 0.72 && (
        <g>
          <line x1={x(75)} x2={x(75)} y1={y(goo(75))} y2={y(cdc(75))} stroke={C.coral} strokeWidth={4} strokeDasharray="8 6" />
          <text x={x(75) + 16} y={y(goo(75)) + 10} fontFamily={FONT} fontWeight={900} fontSize={34} fill={C.coral}>
            × 2
          </text>
        </g>
      )}
    </svg>
  );
};

const Gancho: React.FC<EscenaProps> = ({ lineas }) => {
  const [g1, g2] = lineas;
  const frame = useCurrentFrame();
  const atBus = W(g1, "búsquedas");
  const prog = p0(frame, g1.at + 20, W(g2, "doble") - g1.at - 20);
  return (
    <Stage gap={26}>
      <div style={{ display: "flex", gap: 20, alignItems: "center", height: 70 }}>
        <Aparece at={g1.at}>
          <Chip bg={C.yellow} color={C.bg} size={30}>
            2008 · Google Flu Trends
          </Chip>
        </Aparece>
        {frame >= atBus && (
          <Aparece at={atBus}>
            <Chip bg="#ffffff14" color={C.ink} size={30}>
              🔍 miles de millones de búsquedas
            </Chip>
          </Aparece>
        )}
      </div>
      <GraficaGripe progreso={prog} marcarPico />
      <div style={{ height: 90 }}>
        {frame >= W(g2, "doble") && frame < W(g2, "equivoca") && (
          <Sticker bg={C.coral} color={C.ink} size={44} delay={W(g2, "doble")}>
            más del doble que los médicos
          </Sticker>
        )}
        {frame >= W(g2, "equivoca") && (
          <Sticker bg={CIAN} color={C.bg} size={44} delay={W(g2, "equivoca")}>
            ¿cómo se equivoca alguien con tantos datos?
          </Sticker>
        )}
      </div>
      <FuenteBD>Nature (feb. 2013) · Lazer y otros, Science (2014) · curvas simplificadas</FuenteBD>
    </Stage>
  );
};

// ───────────────────────── Las V en 3D ─────────────────────────

const encendido = (frame: number, at: number) => suave(p0(frame, at - 6, 18));

const FilaV: React.FC<{ on: number[] }> = ({ on }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 120, display: "flex", justifyContent: "center", gap: 14 }}>
    {NOMBRES_V.map((n, i) => (
      <div
        key={n}
        style={{
          fontFamily: MONO,
          fontWeight: 700,
          fontSize: 28,
          padding: "6px 16px",
          borderRadius: 12,
          color: on[i] > 0.5 ? C.bg : "#ffffff55",
          background: on[i] > 0.5 ? COLORES_V[i] : "#070d1ccc",
          border: `2px solid ${COLORES_V[i]}${on[i] > 0.5 ? "" : "44"}`,
          boxShadow: on[i] > 0.5 ? `0 0 24px ${COLORES_V[i]}88` : "none",
        }}
      >
        {n}
      </div>
    ))}
  </div>
);

const TresV: React.FC<EscenaProps> = ({ lineas, frames }) => {
  const [v1, v2] = lineas;
  const frame = useCurrentFrame();
  const s = frame / 30;
  const dur = frames / 30;
  // Se enciende cada V cuando se nombra (primero en la lista de Laney; luego al explicarla)
  const on = [encendido(frame, W(v1, "volumen")), encendido(frame, W(v1, "velocidad")), encendido(frame, W(v1, "variedad")), 0, 0];
  const foco = frame < v2.at ? -1 : frame < W(v2, "Velocidad") ? 0 : frame < W(v2, "variedad") ? 1 : 2;
  const base = { pos: [-2.2, 3.4, 8.5] as [number, number, number], mira: [-2.2, 1.4, -0.5] as [number, number, number], fov: 42 };
  const cerca = (i: number) => ({ pos: [POS_V[i][0] + 0.8, 2.6, POS_V[i][2] + 6.0] as [number, number, number], mira: [POS_V[i][0], 1.3, POS_V[i][2]] as [number, number, number], fov: 40 });
  const claves: [number, { pos: [number, number, number]; mira: [number, number, number]; fov: number }][] = [
    [0, base],
    [v2.at / 30, base],
  ];
  if (foco >= 0 || frame >= v2.at) {
    claves.push([v2.at / 30 + 1.2, cerca(0)]);
    claves.push([W(v2, "Velocidad") / 30, cerca(0)]);
    claves.push([W(v2, "Velocidad") / 30 + 1.2, cerca(1)]);
    claves.push([W(v2, "variedad") / 30, cerca(1)]);
    claves.push([W(v2, "variedad") / 30 + 1.2, cerca(2)]);
    claves.push([dur, { ...cerca(2), pos: [POS_V[2][0] + 1.4, 2.6, POS_V[2][2] + 5.2] }]);
  }
  const cam = camaraEn(claves, s);
  const textos: [string, string][] = [
    ["VOLUMEN", "cuántos datos hay: ya no caben en una computadora"],
    ["VELOCIDAD", "qué tan rápido llegan y hay que responder: un pago con tarjeta, en segundos"],
    ["VARIEDAD", "cuántas formas: tablas, textos, fotos, audio, sensores"],
  ];
  return (
    <>
      <Lienzo cam={cam} fondo="#03050b" ambiente={0.2} luz={{ pos: [-3, 8, 6], intensidad: 0.7, color: "#cfe0ff" }} cine={{ exposicion: 1.35, rayos: 0, bloom: 0.45, umbral: 0.85, negros: 0.25 }} bruma={{ color: "#03050b", densidad: 0.035 }}>
        <MonolitosV s={s} on={on} />
      </Lienzo>
      <FilaV on={on} />
      {frame < v2.at && frame >= W(v1, "Laney") && (
        <div style={{ position: "absolute", left: 80, bottom: 220 }}>
          <Aparece at={W(v1, "Laney")}>
            <Panel color={C.yellow}>
              <Sub color={C.yellow}>6 FEB 2001</Sub>
              <Titulo size={36}>Doug Laney · META Group</Titulo>
              <Sub>«3-D Data Management»</Sub>
            </Panel>
          </Aparece>
        </div>
      )}
      {foco >= 0 && (
        <div style={{ position: "absolute", right: 80, bottom: 220, width: 620 }}>
          <Panel color={COLORES_V[foco]} key={foco}>
            <Titulo size={40} color={COLORES_V[foco]}>
              {textos[foco][0]}
            </Titulo>
            <Sub color={C.ink}>{textos[foco][1]}</Sub>
          </Panel>
        </div>
      )}
      <FuenteBD>D. Laney, «3-D Data Management: Controlling Data Volume, Velocity and Variety», META Group (2001) · ilustración 3D</FuenteBD>
    </>
  );
};

const MasV: React.FC<EscenaProps> = ({ lineas, frames }) => {
  const [w1, w3, w4, w2] = lineas;
  const frame = useCurrentFrame();
  const s = frame / 30;
  const dur = frames / 30;
  const on = [1, 1, 1, encendido(frame, W(w1, "veracidad")), encendido(frame, W(w1, "valor"))];
  const cerca = (i: number) => ({ pos: [POS_V[i][0] - 1.0, 2.6, POS_V[i][2] + 6.0] as [number, number, number], mira: [POS_V[i][0], 1.3, POS_V[i][2]] as [number, number, number], fov: 40 });
  const todos = { pos: [0, 4.2, 11] as [number, number, number], mira: [0, 1.3, -0.6] as [number, number, number], fov: 44 };
  const cam = camaraEn(
    [
      [0, { pos: [1.5, 3.4, 9.5], mira: [1.5, 1.4, -0.5], fov: 42 }],
      [w3.at / 30 - 0.5, { pos: [2.2, 3.0, 8.0], mira: [2.6, 1.4, -0.5], fov: 42 }],
      [w3.at / 30 + 0.8, cerca(3)],
      [w4.at / 30, cerca(3)],
      [w4.at / 30 + 1.2, cerca(4)],
      [w2.at / 30, cerca(4)],
      [w2.at / 30 + 1.5, todos],
      [dur, { ...todos, pos: [0, 4.6, 12] }],
    ],
    s,
  );
  return (
    <>
      <Lienzo cam={cam} fondo="#03050b" ambiente={0.2} luz={{ pos: [-3, 8, 6], intensidad: 0.7, color: "#cfe0ff" }} cine={{ exposicion: 1.35, rayos: 0, bloom: 0.45, umbral: 0.85, negros: 0.25 }} bruma={{ color: "#03050b", densidad: 0.03 }}>
        <MonolitosV s={s} on={on} />
      </Lienzo>
      <FilaV on={on} />
      {frame < w3.at && frame >= W(w1, "veracidad") && (
        <div style={{ position: "absolute", left: 80, bottom: 220, display: "flex", flexDirection: "column", gap: 12, width: 640 }}>
          <Aparece at={W(w1, "veracidad")}>
            <Panel color={COLORES_V[3]}>
              <Titulo size={36} color={COLORES_V[3]}>VERACIDAD</Titulo>
              <Sub color={C.ink}>¿los datos son confiables?</Sub>
            </Panel>
          </Aparece>
          {frame >= W(w1, "valor") && (
            <Aparece at={W(w1, "valor")}>
              <Panel color={COLORES_V[4]}>
                <Titulo size={36} color={COLORES_V[4]}>VALOR</Titulo>
                <Sub color={C.ink}>¿sirven para decidir algo?</Sub>
              </Panel>
            </Aparece>
          )}
        </div>
      )}
      {frame >= w3.at && frame < w4.at && (
        <div style={{ position: "absolute", left: 80, bottom: 220, width: 560 }}>
          <Aparece at={w3.at}>
            <Panel color={COLORES_V[3]}>
              <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                <div style={{ fontSize: 80 }}>🌡️</div>
                <div>
                  <Sub color={C.dim}>sensor · enero</Sub>
                  <Titulo size={60} color={frame >= W(w3, "falso") ? C.coral : C.ink}>
                    100 °C
                  </Titulo>
                </div>
                {frame >= W(w3, "falso") && (
                  <Sticker bg={C.coral} color={C.ink} size={36} rotate={-8} delay={W(w3, "falso")}>
                    FALSO
                  </Sticker>
                )}
              </div>
              <Sub size={18}>Ejemplo simplificado</Sub>
            </Panel>
          </Aparece>
        </div>
      )}
      {frame >= w4.at && frame < w2.at && (
        <div style={{ position: "absolute", right: 80, bottom: 220, width: 600 }}>
          <Aparece at={w4.at}>
            <Panel color={COLORES_V[4]}>
              <Titulo size={34}>🗄️ millones de registros</Titulo>
              {frame >= W(w4, "pregunta") && <Titulo size={34} color={COLORES_V[4]}>¿y qué decisión tomamos?</Titulo>}
              {frame >= W(w4, "decisiones") && <Sub color={C.ink}>los datos valen por las decisiones</Sub>}
            </Panel>
          </Aparece>
        </div>
      )}
      {frame >= W(w2, "7") && (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 220, display: "flex", justifyContent: "center" }}>
          <Panel>
            <Titulo size={32}>hay listas con 7, 10 y más V… estas 5 son las de siempre</Titulo>
          </Panel>
        </div>
      )}
      <FuenteBD>Veracidad y valor: agregadas después de 2001 · ilustración 3D</FuenteBD>
    </>
  );
};

// ───────────────────────── Dimensionalidad (3D) ─────────────────────────

const Dimension: React.FC<EscenaProps> = ({ lineas, frames }) => {
  const [d1, d2, d3] = lineas;
  const frame = useCurrentFrame();
  const s = frame / 30;
  const atUna = W(d2, "1");
  const atDos = W(d2, "2");
  const atTres = W(d2, "3");
  const atDiez = W(d2, "columnas");
  const y = suave(p0(frame, atDos - 4, 24));
  const z = suave(p0(frame, atTres - 4, 24));
  const disperso = suave(p0(frame, W(d3, "dispersos") - 10, 30));
  // la cámara gira a ritmo constante alrededor del espacio
  const ang = 0.5 + s * 0.06;
  const r = 12.5 - 1.5 * p0(frame, 0, frames);
  // mientras está la tabla de casillas (izquierda), el cubo se ve a la derecha
  const k = 2.4 * (1 - suave(p0(frame, d3.at - 10, 30)));
  const cam = {
    pos: [Math.sin(ang) * r - Math.cos(ang) * k, 2.6 + 1.5 * z, Math.cos(ang) * r + Math.sin(ang) * k] as [number, number, number],
    mira: [-Math.cos(ang) * k, 0, Math.sin(ang) * k] as [number, number, number],
    fov: 40,
  };
  const pasos: [string, string, number][] = [
    ["1 dimensión", "10", atUna],
    ["2 dimensiones", "100", atDos],
    ["3 dimensiones", "1 000", atTres],
    ["10 columnas", "10 000 000 000", atDiez],
  ];
  return (
    <>
      <Lienzo cam={cam} fondo="#03050b" ambiente={0.2} luz={{ pos: [-3, 8, 6], intensidad: 0.6 }} cine={{ exposicion: 1.3, rayos: 0, bloom: 0.5, umbral: 0.8, negros: 0.25 }} bruma={{ color: "#03050b", densidad: 0.02 }}>
        <CuboDimension y={frame >= atDos - 4 ? Math.max(0.001, y) : 0} z={frame >= atTres - 4 ? Math.max(0.001, z) : 0} disperso={disperso} />
      </Lienzo>
      <div style={{ position: "absolute", left: 80, top: 130, display: "flex", flexDirection: "column", gap: 12 }}>
        <Aparece at={d1.at}>
          <Panel>
            <Titulo size={38}>dimensionalidad</Titulo>
            <Sub color={CIAN}>cada columna = una dimensión</Sub>
          </Panel>
        </Aparece>
        {pasos.map(([t, n, at]) =>
          frame >= at && frame < d3.at ? (
            <Aparece key={t} at={at}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 16, fontFamily: MONO, background: "#070d1cd9", borderRadius: 12, padding: "6px 16px" }}>
                <span style={{ fontSize: 26, color: C.dim, width: 230 }}>{t}</span>
                <span style={{ fontSize: 40, fontWeight: 700, color: t === "10 columnas" ? C.coral : CIAN }}>{n}</span>
                <span style={{ fontSize: 22, color: C.dim }}>casillas</span>
              </div>
            </Aparece>
          ) : null,
        )}
      </div>
      {frame >= d3.at && (
        <div style={{ position: "absolute", right: 80, top: 140, width: 600, display: "flex", flexDirection: "column", gap: 12 }}>
          <Aparece at={d3.at}>
            <Panel color={C.yellow}>
              <Titulo size={32}>
                <span style={{ color: C.yellow }}>●</span> 100 datos en 1 000 casillas
              </Titulo>
              <Sub>casi todo el espacio, vacío</Sub>
            </Panel>
          </Aparece>
          {frame >= W(d3, "maldición") && (
            <Sticker bg={C.coral} color={C.ink} size={36} delay={W(d3, "maldición")}>
              la maldición de la dimensionalidad
            </Sticker>
          )}
        </div>
      )}
      <Nota>Ejemplo simplificado · 10 valores por dimensión: 10¹ · 10² · 10³ … 10¹⁰</Nota>
    </>
  );
};

// ───────────────────────── Mitos ─────────────────────────

const Semanas: React.FC<{ at: number }> = ({ at }) => {
  const frame = useCurrentFrame();
  const n = Math.floor(p0(frame, at, 45) * 108);
  // 100 de 108 semanas por encima: las 8 que no, repartidas (ilustrativo)
  const bien = new Set([3, 17, 29, 44, 58, 69, 88, 101]);
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(27, 22px)", gap: 5 }}>
      {Array.from({ length: 108 }).map((_, k) => (
        <div key={k} style={{ width: 22, height: 22, borderRadius: 4, background: k >= n ? "#ffffff10" : bien.has(k) ? C.green : C.coral }} />
      ))}
    </div>
  );
};

const Mitos: React.FC<EscenaProps> = ({ lineas }) => {
  const [m1, m2, m3] = lineas;
  const frame = useCurrentFrame();
  const mitos: [string, string, LineaPlan][] = [
    ["Más datos = mejores respuestas", "muchos datos con sesgo = errores más grandes", m1],
    ["Big Data = solo muchos datos", "el volumen es solo 1 de las V", m2],
    ["Es solo para empresas gigantes", "Python y Spark son gratis", m3],
  ];
  const actual = frame < m2.at ? 0 : frame < m3.at ? 1 : 2;
  return (
    <Stage gap={30}>
      <div style={{ display: "flex", gap: 22 }}>
        {mitos.map(([mito, verdad, l], i) => {
          const volteo = i === 2 ? frame >= W(l, "gratuitas") : frame >= W(l, "Falso");
          const activo = i === actual;
          return (
            <div key={i} style={{ opacity: frame >= l.at ? 1 : 0.2, scale: activo ? "1.03" : "0.97" }}>
              <Card accent={volteo ? C.green : C.coral} style={{ width: 520, minHeight: 210, padding: "18px 24px" }}>
                <Chip bg={volteo ? C.green : C.coral} color={C.bg} size={24}>
                  {volteo ? "VERDAD" : `MITO ${i + 1}`}
                </Chip>
                <div style={{ marginTop: 12, fontFamily: FONT, fontWeight: 900, fontSize: 32, color: volteo ? C.dim : C.ink, textDecoration: volteo ? "line-through" : "none" }}>{mito}</div>
                {volteo && <div style={{ marginTop: 8, fontFamily: FONT, fontWeight: 800, fontSize: 30, color: C.green }}>{verdad}</div>}
              </Card>
            </div>
          );
        })}
      </div>
      <div style={{ height: 260, display: "flex", alignItems: "center", justifyContent: "center" }}>
        {actual === 0 && frame >= W(m1, "Entre") && (
          <Aparece at={W(m1, "Entre")}>
            <Panel color={C.coral} style={{ display: "flex", flexDirection: "column", gap: 12, alignItems: "center" }}>
              <Titulo size={30}>
                Google Flu Trends · ago 2011 – sep 2013: <span style={{ color: C.coral }}>100 de 108 semanas</span> por encima
              </Titulo>
              <Semanas at={W(m1, "Entre")} />
            </Panel>
          </Aparece>
        )}
        {actual === 0 && frame >= W(m1, "Google") && frame < W(m1, "Entre") && (
          <Aparece at={W(m1, "Google")}>
            <Panel>
              <Titulo size={32}>búsquedas que cambian por noticias 📰 y por cambios del buscador ⚙️</Titulo>
            </Panel>
          </Aparece>
        )}
        {actual === 1 && frame >= W(m2, "archivo") && (
          <Aparece at={W(m2, "archivo")}>
            <div style={{ display: "flex", gap: 20 }}>
              <Panel color={COLORES_V[1]}>
                <Titulo size={30}>📄 pequeño, pero llega cada segundo</Titulo>
                <Sub color={COLORES_V[1]}>VELOCIDAD</Sub>
              </Panel>
              {frame >= W(m2, "mezcla") && (
                <Panel color={COLORES_V[2]}>
                  <Titulo size={30}>🖼️ + 💬 fotos y textos mezclados</Titulo>
                  <Sub color={COLORES_V[2]}>VARIEDAD</Sub>
                </Panel>
              )}
            </div>
          </Aparece>
        )}
        {actual === 2 && frame >= W(m3, "Python") && (
          <Aparece at={W(m3, "Python")}>
            <div style={{ display: "flex", gap: 20 }}>
              <Panel color={C.yellow}>
                <Titulo size={36}>🐍 Python</Titulo>
                <Sub>gratis · código abierto</Sub>
              </Panel>
              <Panel color={C.coral}>
                <Titulo size={36}>⚡ Apache Spark</Titulo>
                <Sub>gratis · código abierto</Sub>
              </Panel>
              {frame >= W(m3, "computadora") && (
                <Panel color={CIAN}>
                  <Titulo size={36}>💻 en tu computadora</Titulo>
                </Panel>
              )}
            </div>
          </Aparece>
        )}
      </div>
      <FuenteBD>Lazer, Kennedy, King y Vespignani, «The Parable of Google Flu», Science 343 (2014)</FuenteBD>
    </Stage>
  );
};

// ───────────────────────── Estado del arte ─────────────────────────

const Hoy: React.FC<EscenaProps> = ({ lineas }) => {
  const [h1, h2] = lineas;
  const frame = useCurrentFrame();
  const t: [string, string, string, number, string][] = [
    ["⏱️", "Tiempo real", "sin esperar al final del día", W(h1, "real"), CIAN],
    ["☁️", "Nube", "rentar en vez de comprar servidores", W(h1, "nube"), C.yellow],
    ["🧠", "Inteligencia artificial", "aprende de esos datos", W(h1, "inteligencia"), C.green],
  ];
  return (
    <Stage gap={36}>
      <Words text="¿Y *hoy*?" size={76} accent={CIAN} delay={h1.at} />
      <div style={{ display: "flex", gap: 24 }}>
        {t.map(([ico, n, d, at, col]) => (
          <div key={n} style={{ opacity: frame >= at ? 1 : 0.15 }}>
            <Card accent={col} style={{ width: 440, textAlign: "center", padding: "22px 20px" }}>
              <div style={{ fontSize: 70 }}>{ico}</div>
              <Titulo size={38}>{n}</Titulo>
              <Sub>{d}</Sub>
            </Card>
          </div>
        ))}
      </div>
      <div style={{ height: 90 }}>
        {frame >= h2.at && (
          <Aparece at={h2.at}>
            <Panel color={C.coral}>
              <Titulo size={36}>
                el reto ya no es solo guardar: es <span style={{ color: CIAN }}>entender</span> y <span style={{ color: C.green }}>confiar</span>
              </Titulo>
            </Panel>
          </Aparece>
        )}
      </div>
    </Stage>
  );
};

// ───────────────────────── Reto y resumen ─────────────────────────

const Quiz: React.FC<EscenaProps> = ({ lineas }) => {
  const [q1, q2] = lineas;
  const frame = useCurrentFrame();
  if (frame < q2.at) {
    return (
      <Stage gap={28}>
        <Aparece at={q1.at}>
          <Chip bg={C.yellow} size={34}>
            RETO
          </Chip>
        </Aparece>
        <Card accent={C.yellow} style={{ padding: "22px 36px", maxWidth: 1300, textAlign: "center" }}>
          <div style={{ fontSize: 70 }}>🗺️🚗🚗🚗</div>
          <Titulo size={44}>Una app de mapas recibe la ubicación de millones de autos cada segundo.</Titulo>
        </Card>
        {frame >= W(q1, "Cuál") && (
          <Aparece at={W(q1, "Cuál")}>
            <div style={{ display: "flex", gap: 12 }}>
              {NOMBRES_V.map((n, i) => (
                <Chip key={n} bg={COLORES_V[i]} color={C.bg} size={28}>
                  {n}
                </Chip>
              ))}
            </div>
          </Aparece>
        )}
        {frame >= W(q1, "Déjalo") && (
          <Sticker bg={CIAN} color={C.bg} size={36} delay={W(q1, "Déjalo")}>
            ¿Cuál es su mayor reto? Déjalo en los comentarios
          </Sticker>
        )}
      </Stage>
    );
  }
  const ats = ["volumen", "velocidad", "variedad", "veracidad", "valor"].map((p) => W(q2, p));
  return (
    <Stage gap={34}>
      <Words text="En *resumen*" size={76} accent={C.green} delay={q2.at} />
      <div style={{ display: "flex", gap: 14 }}>
        {NOMBRES_V.map((n, i) => (
          <div key={n} style={{ opacity: frame >= ats[i] ? 1 : 0.15 }}>
            <Card accent={COLORES_V[i]} style={{ width: 290, textAlign: "center", padding: "16px 10px" }}>
              <Titulo size={32} color={COLORES_V[i]}>{n}</Titulo>
            </Card>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 20, height: 100 }}>
        {frame >= W(q2, "columnas") && (
          <Aparece at={W(q2, "columnas")}>
            <Panel>
              <Titulo size={30}>más columnas → más espacio vacío</Titulo>
            </Panel>
          </Aparece>
        )}
        {frame >= W(q2, "siempre") && (
          <Aparece at={W(q2, "siempre")}>
            <Panel color={C.coral}>
              <Titulo size={30}>más datos ≠ mejores respuestas</Titulo>
            </Panel>
          </Aparece>
        )}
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
      <CierreCurso {...p} n={4} etiqueta="PRÓXIMO · BIG DATA #4" titulo="SQL *vs* NoSQL" sub="4 formas de guardar datos y cuándo usar cada una" />
    </>
  );
};

export const BD03 = leerGuion(guion);

export const BD03LasV: React.FC = () => (
  <VideoLargo
    guion={BD03}
    escenas={{
      gancho: Gancho,
      serie: ({ frames }) => <SerieBigData n={3} unidad="PUA Datos Masivos · Unidad II · temas 2.1 y 2.4" frames={frames} />,
      tres_v: TresV,
      mas_v: MasV,
      dimension: Dimension,
      mitos: Mitos,
      hoy: Hoy,
      quiz: Quiz,
      cierre: Cierre,
    }}
  />
);
