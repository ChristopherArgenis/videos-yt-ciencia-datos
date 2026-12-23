import React from "react";
import { OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Card, Stage, Sticker, Words } from "../kit/kit";
import { leerGuion, VideoLargo, type EscenaProps } from "../kit/largo";
import { Aparece, Chip } from "../kit/futbol";
import { CierreCurso, RetoResumen } from "../kit/curso";
import { Col, Epoca, Papiro, Retrato, SEPIA, SerieHistoria, TEMAS_HISTORIA, TINTA } from "../kit/historia";
import { Lienzo } from "../kit/three/Lienzo";
import { camaraEn } from "../kit/three/Camara";
import { RedNeuronal } from "../kit/three/Espacio";
import { C, FONT, MONO } from "../kit/theme";
import guion from "../guiones/h08-ia-datos.json";

// Historia de la Computación #8 · IA y Ciencia de Datos (PUA Unidad III: 3.3, 3.5, 3.7). Final de la serie.
// Ilustraciones y 3 clips generados con IA (los mandó el dueño). 3D solo en la red profunda de 2012.

const p0 = (frame: number, a: number, dur: number) => Math.max(0, Math.min(1, (frame - a) / Math.max(1, dur)));
const R = (n: string) => `historia/h08/${n}.jpg`;
const IA = "Ilustración generada con IA";
const PAPEL = "#f1e6cc";

/** Clip de video a pantalla completa (sin audio) con degradado oscuro y rótulo. Empieza en `at`. */
const Clip: React.FC<{ src: string; at: number; oscuro?: number; children?: React.ReactNode }> = ({ src, at, oscuro = 0.45, children }) => (
  <>
    <Sequence from={at} layout="none">
      <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        <OffthreadVideo src={staticFile(`historia/h08/clips/${src}.mp4`)} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </Sequence>
    <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, #070b18${Math.round(oscuro * 120).toString(16).padStart(2, "0")} 0%, #070b18${Math.round(oscuro * 255).toString(16).padStart(2, "0")} 100%)` }} />
    <div style={{ position: "absolute", right: 24, bottom: 150, fontFamily: MONO, fontSize: 18, color: "#fff", background: "#000a", padding: "2px 10px", borderRadius: 6 }}>Video generado con IA</div>
    {children}
  </>
);

/** Editor de código dibujado. */
const Editor: React.FC<{ titulo: string; lineas: string[]; at: number; color?: string; ancho?: number; size?: number }> = ({ titulo, lineas, at, color = C.blue, ancho = 560, size = 30 }) => {
  const frame = useCurrentFrame();
  const total = lineas.join("\n").length;
  const n = Math.floor(p0(frame, at + 8, Math.max(12, total * 0.9)) * total);
  let resto = n;
  return (
    <Aparece at={at}>
      <div style={{ width: ancho, borderRadius: 16, overflow: "hidden", border: `3px solid ${color}88`, boxShadow: "0 18px 40px #0009" }}>
        <div style={{ background: `${color}33`, padding: "6px 14px", fontFamily: MONO, fontWeight: 800, fontSize: 22, color: C.ink, display: "flex", gap: 10, alignItems: "center" }}>
          {[C.coral, C.yellow, C.green].map((c) => (
            <span key={c} style={{ width: 12, height: 12, borderRadius: 6, background: c, display: "inline-block" }} />
          ))}
          <span style={{ marginLeft: 6 }}>{titulo}</span>
        </div>
        <div style={{ background: "#070b16", padding: "14px 18px", minHeight: lineas.length * size * 1.45 + 10 }}>
          {lineas.map((l, i) => {
            const vis = Math.max(0, Math.min(l.length, resto));
            resto -= l.length + 1;
            return (
              <div key={i} style={{ fontFamily: MONO, fontVariantLigatures: "none", fontSize: size, color: C.ink, whiteSpace: "pre", height: size * 1.45 }}>
                {l.slice(0, vis)}
              </div>
            );
          })}
        </div>
      </div>
    </Aparece>
  );
};

const Ficha: React.FC<{ at: number; titulo: string; texto: string; color?: string; ancho?: number }> = ({ at, titulo, texto, color = SEPIA, ancho = 400 }) => (
  <Aparece at={at}>
    <Card accent={color} style={{ width: ancho, padding: "20px 24px", textAlign: "center" }}>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 40, color }}>{titulo}</div>
      <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 26, color: C.ink, lineHeight: 1.3, marginTop: 6 }}>{texto}</div>
    </Card>
  </Aparece>
);

// ───────────────────────── Gancho ─────────────────────────

const Gancho: React.FC<EscenaProps> = ({ lineas }) => {
  const [g1, g2] = lineas;
  const frame = useCurrentFrame();
  const palabras = ["CAMINAR", "HABLAR", "VER", "ESCRIBIR", "¿SER CONSCIENTE?"];
  if (frame < g2.at) {
    return (
      <Stage gap={30}>
        <Aparece at={g1.at}>
          <Papiro style={{ width: 1100, padding: "26px 40px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 24 }}>
              <span>8 de julio de 1958</span>
              <span>Nueva York</span>
            </div>
            <div style={{ height: 4, background: TINTA, margin: "8px 0 14px" }} />
            <div style={{ fontFamily: "serif", fontWeight: 700, fontSize: 52, lineHeight: 1.1 }}>Presentan el embrión de una computadora que podrá…</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 20 }}>
              {palabras.map((p, i) => {
                const at = g1.at + g1.frames * (0.35 + i * 0.12);
                return frame >= at ? (
                  <div key={p} style={{ fontFamily: FONT, fontWeight: 900, fontSize: 40, color: i === 4 ? C.coral : "#1d3f9a", border: `4px solid ${i === 4 ? C.coral : "#1d3f9a"}`, borderRadius: 10, padding: "0 14px", rotate: `${(i % 2 ? 2 : -2)}deg` }}>
                    {p}
                  </div>
                ) : null;
              })}
            </div>
            <div style={{ fontFamily: MONO, fontSize: 18, color: "#7a5527", marginTop: 14 }}>reconstrucción simplificada de la nota de prensa</div>
          </Papiro>
        </Aparece>
      </Stage>
    );
  }
  const año = Math.round(1958 + p0(frame, g2.at + 10, g2.frames * 0.4) * 64);
  return (
    <Stage gap={30}>
      <div style={{ fontFamily: MONO, fontWeight: 900, fontSize: 180, color: C.yellow, textShadow: "0 0 40px #ffd16655", lineHeight: 1 }}>{año}</div>
      <Aparece at={g2.at + g2.frames * 0.5}>
        <Words text="no cambió la idea: cambiaron los *DATOS*" size={66} accent={C.green} delay={g2.at + g2.frames * 0.5} />
      </Aparece>
    </Stage>
  );
};

const RecuerdaEsc: React.FC<EscenaProps> = ({ lineas }) => {
  const [r1] = lineas;
  return (
    <Stage gap={30}>
      <Chip bg={C.blue} color={C.ink} size={30}>
        RECUERDA
      </Chip>
      <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
        <Col gap={24}>
          <Aparece at={r1.at}>
            <Chip bg={`${C.blue}33`} color={C.ink} size={34}>
              🌐 la Web
            </Chip>
          </Aparece>
          <Aparece at={r1.at + 10}>
            <Chip bg={`${C.green}33`} color={C.ink} size={34}>
              📡 el internet de las cosas
            </Chip>
          </Aparece>
        </Col>
        <Aparece at={r1.at + 20}>
          <div style={{ fontSize: 70, color: SEPIA }}>→</div>
        </Aparece>
        <Aparece at={r1.at + 30}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(8, 52px)", gap: 6 }}>
            {Array.from({ length: 48 }).map((_, i) => (
              <div key={i} style={{ height: 30, borderRadius: 4, background: i % 8 === 0 ? `${C.purple}88` : i % 3 ? "#1b2440" : "#2a3352" }} />
            ))}
          </div>
        </Aparece>
      </div>
      <Aparece at={r1.at + r1.frames * 0.55}>
        <Sticker bg={C.yellow} size={36}>
          …pero esta historia empezó mucho antes
        </Sticker>
      </Aparece>
    </Stage>
  );
};

// ───────────────────────── Hollerith ─────────────────────────

const Tarjeta: React.FC<{ at: number }> = ({ at }) => {
  const frame = useCurrentFrame();
  const n = Math.floor(p0(frame, at, 50) * 24);
  const hoyos = [3, 7, 11, 14, 18, 22, 27, 31, 36, 40, 45, 49, 52, 57, 60, 66, 70, 73, 78, 82, 87, 90, 94, 98];
  return (
    <div style={{ position: "relative", width: 620, height: 280, background: PAPEL, borderRadius: 10, boxShadow: "0 18px 40px #000b", clipPath: "polygon(0 14%, 6% 0, 100% 0, 100% 100%, 0 100%)" }}>
      {hoyos.slice(0, n).map((h, i) => (
        <div key={i} style={{ position: "absolute", left: 30 + (h % 12) * 48, top: 40 + Math.floor(h / 12) * 26, width: 16, height: 22, background: TINTA, borderRadius: 3 }} />
      ))}
      <div style={{ position: "absolute", left: 20, bottom: 10, display: "flex", gap: 20, fontFamily: MONO, fontSize: 20, color: "#7a5527" }}>
        <span>edad</span>
        <span>sexo</span>
        <span>ocupación</span>
        <span>estado</span>
      </div>
    </div>
  );
};

const Hollerith: React.FC<EscenaProps> = ({ lineas }) => {
  const [k1, k2] = lineas;
  const frame = useCurrentFrame();
  const pA = p0(frame, k1.at + 15, k1.frames * 0.6);
  return (
    <Clip src="hollerith" at={k1.at} oscuro={frame < k2.at ? 0.7 : 0.55}>
      <Epoca at={k1.at}>censo de EE. UU.</Epoca>
      {frame < k2.at ? (
        <Stage gap={34}>
          <Words text="Contar a *mano*" size={84} accent={SEPIA} delay={k1.at} />
          <div style={{ width: 1100, display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <div style={{ width: 210, fontFamily: FONT, fontWeight: 900, fontSize: 34, color: C.ink }}>censo 1880</div>
              <div style={{ height: 50, width: 860 * pA, background: SEPIA, borderRadius: 10 }} />
              {pA >= 1 && <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 34, color: SEPIA, whiteSpace: "nowrap" }}>≈ 8 años</div>}
            </div>
          </div>
        </Stage>
      ) : (
        <Stage direction="row" gap={60}>
          <Col gap={20}>
            <Card accent={C.green} style={{ padding: "18px 26px", background: "#0b1020ee" }}>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 40, color: C.ink }}>Herman Hollerith · 1890</div>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 30, color: C.green }}>el total del censo: en semanas</div>
            </Card>
            <Aparece at={k2.at + k2.frames * 0.7}>
              <Chip bg={SEPIA} color={C.bg} size={30}>
                su empresa terminó siendo parte de IBM
              </Chip>
            </Aparece>
          </Col>
          <Aparece at={k2.at + 20}>
            <Col gap={10} align="center">
              <Tarjeta at={k2.at + 30} />
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 28, color: C.ink }}>cada agujero, un dato</div>
            </Col>
          </Aparece>
        </Stage>
      )}
    </Clip>
  );
};

// ───────────────────────── IA: Turing, Dartmouth, Perceptrón ─────────────────────────

const Perceptron: React.FC<{ at: number; w?: [string, string, string]; x?: [string, string]; salida?: string; ancho?: number }> = ({ at, w = ["w₁", "w₂", "sesgo"], x = ["x₁", "x₂"], salida = "sí / no", ancho = 760 }) => {
  const frame = useCurrentFrame();
  const t = p0(frame, at, 45);
  return (
    <svg width={ancho} height={ancho * 0.48} viewBox="0 0 760 365">
      {[90, 270].map((y, i) => (
        <g key={y} opacity={t > i * 0.2 ? 1 : 0}>
          <circle cx={70} cy={y} r={46} fill="#1b2440" stroke={C.blue} strokeWidth={4} />
          <text x={70} y={y + 12} textAnchor="middle" fontFamily={MONO} fontWeight={900} fontSize={34} fill={C.ink}>
            {x[i]}
          </text>
          <line x1={116} y1={y} x2={330} y2={182} stroke={C.yellow} strokeWidth={5} />
          <text x={210} y={y === 90 ? 118 : 262} textAnchor="middle" fontFamily={MONO} fontWeight={900} fontSize={30} fill={C.yellow}>
            {w[i]}
          </text>
        </g>
      ))}
      <g opacity={t > 0.5 ? 1 : 0}>
        <circle cx={380} cy={182} r={56} fill="#2a3352" stroke={SEPIA} strokeWidth={5} />
        <text x={380} y={198} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={50} fill={C.ink}>
          Σ
        </text>
        <text x={380} y={290} textAnchor="middle" fontFamily={MONO} fontSize={26} fill={SEPIA}>
          + {w[2]}
        </text>
      </g>
      <g opacity={t > 0.75 ? 1 : 0}>
        <line x1={436} y1={182} x2={560} y2={182} stroke={C.green} strokeWidth={5} />
        <path d="M 520 230 L 545 230 L 545 135 L 575 135" stroke={C.green} strokeWidth={5} fill="none" />
        <text x={548} y={270} textAnchor="middle" fontFamily={MONO} fontSize={22} fill={C.dim}>
          ¿&gt; 0?
        </text>
        <rect x={590} y={145} width={160} height={74} rx={14} fill={`${C.green}33`} stroke={C.green} strokeWidth={4} />
        <text x={670} y={192} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill={C.green}>
          {salida}
        </text>
      </g>
    </svg>
  );
};

const IAEsc: React.FC<EscenaProps> = ({ lineas }) => {
  const [i1, i2, i3] = lineas;
  const frame = useCurrentFrame();
  if (frame < i2.at) {
    return (
      <Stage direction="row" gap={60}>
        <Retrato src={R("turing")} nombre="Alan Turing" datos="1950 · ¿pueden pensar las máquinas?" at={i1.at} dur={i1.frames} ancho={600} />
        <Aparece at={i1.at + i1.frames * 0.4}>
          <Card accent={SEPIA} style={{ width: 600, padding: "20px 26px" }}>
            <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 34, color: SEPIA, marginBottom: 12 }}>el juego de la imitación</div>
            <div style={{ display: "flex", alignItems: "center", gap: 26, justifyContent: "center" }}>
              <div style={{ fontSize: 70 }}>🧑‍💻</div>
              <div style={{ fontFamily: MONO, fontSize: 30, color: C.dim }}>⇄</div>
              <Col gap={10} align="center">
                {["A", "B"].map((l) => (
                  <div key={l} style={{ width: 160, height: 80, borderRadius: 10, background: "repeating-linear-gradient(90deg, #6b2b2b 0 14px, #7a3535 14px 28px)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 900, fontSize: 30, color: C.ink }}>
                    {l} · ¿?
                  </div>
                ))}
              </Col>
            </div>
            <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 26, color: C.ink, marginTop: 12, textAlign: "center" }}>¿cuál es la persona y cuál la máquina?</div>
          </Card>
        </Aparece>
      </Stage>
    );
  }
  if (frame < i3.at) {
    return (
      <Stage direction="row" gap={60}>
        <Retrato src={R("dartmouth")} nombre="Taller de Dartmouth" datos="verano de 1956" at={i2.at} dur={i2.frames} rotulo={IA} ancho={680} />
        <Col gap={20}>
          <Words text="inteligencia *artificial*" size={70} accent={C.purple} align="left" delay={i2.at + 15} />
          <Aparece at={i2.at + i2.frames * 0.45}>
            <Chip bg={`${C.purple}33`} color={C.ink} size={30}>
              el nombre: John McCarthy (el de LISP, episodio 6)
            </Chip>
          </Aparece>
        </Col>
      </Stage>
    );
  }
  return (
    <Stage direction="row" gap={50}>
      <Retrato src={R("rosenblatt")} nombre="Frank Rosenblatt" datos="1958 · el Perceptrón" at={i3.at} dur={i3.frames} ancho={560} />
      <Col gap={14} align="center">
        <Perceptron at={i3.at + i3.frames * 0.3} />
        <Aparece at={i3.at + i3.frames * 0.2}>
          <Chip bg={`${C.blue}33`} color={C.ink} size={26}>
            una cámara de 20 × 20 = 400 sensores
          </Chip>
        </Aparece>
      </Col>
    </Stage>
  );
};

// ───────────────────────── Hazlo como la máquina ─────────────────────────

const AND: [number, number, number][] = [
  [0, 0, 0],
  [0, 1, 0],
  [1, 0, 0],
  [1, 1, 1],
];
// pesos por paso de aprendizaje (regla de Rosenblatt, verificada en Python): cada fila = [w1, w2, b, errores]
const PASOS: [number, number, number, number][] = [
  [0, 0, 0, 1],
  [1, 1, 1, 3],
  [2, 1, 0, 3],
  [2, 2, -1, 2],
  [2, 1, -2, 0],
];

const Maquina: React.FC<EscenaProps> = ({ lineas }) => {
  const [m1, m2, m3] = lineas;
  const frame = useCurrentFrame();
  const paso = frame < m2.at ? 0 : frame >= m3.at ? PASOS.length - 1 : Math.min(PASOS.length - 1, Math.floor(p0(frame, m2.at + 20, m2.frames * 0.85) * PASOS.length));
  const [w1, w2, b] = PASOS[paso];
  const sale = (x1: number, x2: number) => (w1 * x1 + w2 * x2 + b > 0 ? 1 : 0);
  return (
    <Stage gap={20}>
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <Chip bg={C.yellow} color={C.bg} size={30}>
          HAZLO COMO LA MÁQUINA
        </Chip>
        <Words text="un perceptrón aprende *AND*" size={56} accent={C.yellow} delay={m1.at} />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 50 }}>
        <Aparece at={m1.at + 20}>
          <div style={{ border: `3px solid ${SEPIA}`, borderRadius: 14, overflow: "hidden" }}>
            <div style={{ display: "flex", background: `${SEPIA}44`, fontFamily: MONO, fontWeight: 900, fontSize: 30, color: C.ink }}>
              {["x₁", "x₂", "AND", "dice"].map((h) => (
                <div key={h} style={{ width: 120, padding: "8px 0", textAlign: "center" }}>
                  {h}
                </div>
              ))}
            </div>
            {AND.map(([a, bb, y]) => {
              const s = sale(a, bb);
              const ok = s === y;
              const ver = frame >= m2.at;
              return (
                <div key={`${a}${bb}`} style={{ display: "flex", fontFamily: MONO, fontWeight: 800, fontSize: 34, color: C.ink, background: ver ? (ok ? `${C.green}22` : `${C.coral}33`) : "transparent" }}>
                  {[a, bb, y].map((v, i) => (
                    <div key={i} style={{ width: 120, padding: "8px 0", textAlign: "center" }}>
                      {v}
                    </div>
                  ))}
                  <div style={{ width: 120, padding: "8px 0", textAlign: "center", color: ver ? (ok ? C.green : C.coral) : C.dim }}>{ver ? `${s} ${ok ? "✓" : "✗"}` : "?"}</div>
                </div>
              );
            })}
          </div>
        </Aparece>
        <Col gap={14} align="center">
          <Perceptron at={m1.at + 30} w={[`${w1}`, `${w2}`, `${b}`]} salida={frame >= m3.at ? "1" : "sí / no"} ancho={680} />
          {frame >= m2.at && frame < m3.at && (
            <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 30, color: PASOS[paso][3] ? C.coral : C.green }}>
              vuelta {paso + 1} · {PASOS[paso][3] ? "se equivoca → ajusta los pesos" : "¡acierta las 4!"}
            </div>
          )}
          {frame >= m3.at && (
            <Aparece at={m3.at}>
              <Card accent={C.green} style={{ padding: "12px 26px" }}>
                <div style={{ fontFamily: MONO, fontWeight: 900, fontSize: 34, color: C.ink }}>
                  2·<span style={{ color: C.yellow }}>1</span> + 1·<span style={{ color: C.yellow }}>1</span> − 2 = <span style={{ color: C.green }}>1 &gt; 0 → 1</span>
                </div>
              </Card>
            </Aparece>
          )}
        </Col>
      </div>
      {frame >= m3.at + m3.frames * 0.55 && (
        <Aparece at={m3.at + m3.frames * 0.55}>
          <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
            <Sticker bg={C.yellow} size={32}>
              nadie le escribió la regla
            </Sticker>
            <div style={{ fontFamily: MONO, fontSize: 22, color: C.dim }}>con cálculo: Cálculo Diferencial #12</div>
          </div>
        </Aparece>
      )}
    </Stage>
  );
};

// ───────────────────────── Inviernos ─────────────────────────

const Inviernos: React.FC<EscenaProps> = ({ lineas }) => {
  const [n1, n2] = lineas;
  const frame = useCurrentFrame();
  const pts: [number, number][] = [
    [0, 230],
    [120, 60],
    [260, 300],
    [380, 320],
    [520, 110],
    [640, 300],
    [760, 320],
    [900, 40],
  ];
  const lim = frame < n2.at ? 0.5 * p0(frame, n1.at + 10, n1.frames * 0.7) : 0.5 + 0.38 * p0(frame, n2.at + 10, n2.frames * 0.7);
  const xMax = 900 * lim + 5;
  const visibles = pts.filter(([x]) => x <= xMax);
  const etiquetas: [number, number, string, string][] = [
    [120, 30, "1958 · promesas", C.yellow],
    [320, 370, "años 70 · 1.er invierno ❄", C.blue],
    [520, 80, "años 80 · sistemas expertos", C.purple],
    [700, 370, "fines de los 80 · 2.º invierno ❄", C.blue],
  ];
  return (
    <Stage gap={20}>
      <Words text="Los *inviernos* de la IA" size={70} accent={C.blue} delay={n1.at} />
      <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
        <svg width={1000} height={440} viewBox="-30 -20 1000 440">
          <line x1={0} y1={340} x2={930} y2={340} stroke={C.dim} strokeWidth={3} />
          <text x={-10} y={-2} fontFamily={MONO} fontSize={20} fill={C.dim}>
            entusiasmo
          </text>
          <polyline points={visibles.map(([x, y]) => `${x},${y}`).join(" ")} fill="none" stroke={C.yellow} strokeWidth={7} strokeLinejoin="round" />
          {etiquetas.map(([x, y, t, c]) =>
            x <= xMax ? (
              <text key={t} x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={24} fill={c}>
                {t}
              </text>
            ) : null,
          )}
          <text x={460} y={410} textAnchor="middle" fontFamily={MONO} fontSize={18} fill={C.dim}>
            Ejemplo simplificado
          </text>
        </svg>
        {frame >= n2.at + n2.frames * 0.2 && (
          <Aparece at={n2.at + n2.frames * 0.2}>
            <Papiro style={{ width: 400, padding: "18px 22px" }}>
              <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 22 }}>REGLA 1 de 2,000</div>
              <div style={{ fontFamily: MONO, fontSize: 24, lineHeight: 1.4, marginTop: 6 }}>
                SI fiebre Y tos
                <br />
                ENTONCES revisar…
              </div>
              <div style={{ fontFamily: MONO, fontSize: 16, color: "#7a5527", marginTop: 6 }}>Ejemplo simplificado</div>
            </Papiro>
          </Aparece>
        )}
      </div>
    </Stage>
  );
};

// ───────────────────────── Datos ─────────────────────────

const Tabla: React.FC<{ filas: string[][]; color: string; at: number }> = ({ filas, color, at }) => (
  <Aparece at={at}>
    <div style={{ border: `3px solid ${color}`, borderRadius: 12, overflow: "hidden" }}>
      {filas.map((f, i) => (
        <div key={i} style={{ display: "flex", fontFamily: MONO, fontSize: 26, color: C.ink, background: i === 0 ? `${color}55` : i % 2 ? "#0b1020" : "#121a33" }}>
          {f.map((c, j) => (
            <div key={j} style={{ width: 170, padding: "6px 12px", fontWeight: i === 0 ? 900 : 500 }}>
              {c}
            </div>
          ))}
        </div>
      ))}
    </div>
  </Aparece>
);

const Datos: React.FC<EscenaProps> = ({ lineas }) => {
  const [d1, d2, d3] = lineas;
  const frame = useCurrentFrame();
  if (frame < d2.at) {
    return (
      <Stage direction="row" gap={60}>
        <Retrato src={R("codd")} nombre="Edgar F. Codd" datos="IBM · 1970 · el modelo relacional" at={d1.at} dur={d1.frames} ancho={600} />
        <Col gap={16}>
          <Tabla
            at={d1.at + d1.frames * 0.4}
            color={C.blue}
            filas={[
              ["equipo", "país"],
              ["Rojos", "MX"],
              ["Azules", "AR"],
            ]}
          />
          <Aparece at={d1.at + d1.frames * 0.55}>
            <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 26, color: SEPIA, paddingLeft: 20 }}>↕ unidas por «equipo»</div>
          </Aparece>
          <Tabla
            at={d1.at + d1.frames * 0.65}
            color={C.green}
            filas={[
              ["equipo", "goles"],
              ["Rojos", "2"],
              ["Azules", "1"],
            ]}
          />
        </Col>
      </Stage>
    );
  }
  if (frame < d3.at) {
    return (
      <Stage gap={26}>
        <Chip bg={`${C.blue}33`} color={C.ink} size={28}>
          SQL · años 70, IBM
        </Chip>
        <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
          <Editor titulo="SQL" lineas={["SELECT equipo, AVG(goles)", "FROM partidos", "GROUP BY equipo;"]} at={d2.at + 10} color={C.blue} ancho={700} size={36} />
          <div style={{ fontSize: 60, color: SEPIA }}>→</div>
          <Tabla
            at={d2.at + d2.frames * 0.55}
            color={C.green}
            filas={[
              ["equipo", "promedio"],
              ["Rojos", "1.8"],
              ["Azules", "1.4"],
              ["Verdes", "1.1"],
            ]}
          />
        </div>
        <div style={{ fontFamily: MONO, fontSize: 22, color: C.dim }}>Ejemplo simplificado</div>
      </Stage>
    );
  }
  const d = d3.frames / 4;
  return (
    <Stage gap={30}>
      <Words text="*Big Data*" size={100} accent={C.purple} delay={d3.at} />
      <div style={{ display: "flex", gap: 30 }}>
        <Ficha at={d3.at + d * 0.8} titulo="Volumen" texto="tantos datos que no caben en una computadora" color={C.purple} ancho={440} />
        <Ficha at={d3.at + d * 1.4} titulo="Velocidad" texto="llegan cada segundo" color={C.blue} ancho={440} />
        <Ficha at={d3.at + d * 2.0} titulo="Variedad" texto="texto, fotos, sensores, clics" color={C.green} ancho={440} />
      </div>
    </Stage>
  );
};

// ───────────────────────── Regreso ─────────────────────────

const Regreso: React.FC<EscenaProps> = ({ lineas }) => {
  const [e1, e2, e3, e4] = lineas;
  const frame = useCurrentFrame();
  if (frame < e2.at) {
    return (
      <Clip src="ajedrez" at={e1.at} oscuro={0.5}>
        <Epoca at={e1.at}>mayo 1997</Epoca>
        <div style={{ position: "absolute", left: 80, top: 140, display: "flex", flexDirection: "column", gap: 16 }}>
          <Aparece at={e1.at + 10}>
            <div style={{ background: "#0b1020dd", borderRadius: 20, padding: "16px 26px", border: `3px solid ${C.blue}88` }}>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 56, color: C.ink }}>Deep Blue</div>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 30, color: C.blue }}>vence al campeón mundial de ajedrez</div>
            </div>
          </Aparece>
          <Aparece at={e1.at + e1.frames * 0.55}>
            <Chip bg={C.yellow} color={C.bg} size={30}>
              fuerza bruta: millones de jugadas por segundo
            </Chip>
          </Aparece>
        </div>
      </Clip>
    );
  }
  if (frame < e4.at) {
    const s = (frame - e2.at) / 30;
    const dur = (e4.at - e2.at) / 30;
    const activa = Math.floor(s * 1.6) % 5;
    const cam = camaraEn(
      [
        [0, { pos: [-3.4, 0.7, 4.6], mira: [-0.9, 0, 0], fov: 42 }],
        [dur * 0.5, { pos: [-1.6, 1.0, 5.4], mira: [-0.9, 0, 0], fov: 42 }],
        [dur, { pos: [0.6, 0.5, 5.4], mira: [-0.9, 0, 0], fov: 42 }],
      ],
      s,
    );
    return (
      <>
        <Lienzo cam={cam} fondo="#0b0f1c" ambiente={0.8} luz={{ pos: [2, 4, 5], intensidad: 1.6 }}>
          <group position={[0, 0, 0]}>
            <RedNeuronal capas={[4, 7, 7, 7, 3]} activa={activa} />
          </group>
        </Lienzo>
        <div style={{ position: "absolute", left: 70, top: 110, display: "flex", flexDirection: "column", gap: 14, maxWidth: 640 }}>
          <div style={{ background: "#0b1020dd", borderRadius: 20, padding: "16px 26px", border: `3px solid ${C.purple}88` }}>
            <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 44, color: C.ink }}>2012 · redes profundas</div>
            <div style={{ fontFamily: MONO, fontSize: 24, color: C.purple }}>muchas capas de perceptrones</div>
          </div>
          {frame >= e3.at && (
            <>
              {[
                ["📷", "millones de fotos etiquetadas (internet)"],
                ["🎮", "tarjetas gráficas: millones de cuentas a la vez"],
                ["⚙️", "mejores formas de entrenar"],
              ].map(([e, t], i) => (
                <Aparece key={t} at={e3.at + 10 + (i * e3.frames) / 4}>
                  <div style={{ background: "#0b1020ee", borderRadius: 16, padding: "10px 20px", border: `2px solid ${C.green}66`, fontFamily: FONT, fontWeight: 800, fontSize: 28, color: C.ink }}>
                    {e} {t}
                  </div>
                </Aparece>
              ))}
              <div style={{ marginTop: 6 }}>
                <Retrato src={R("gpu")} nombre="La tarjeta gráfica" datos="de los videojuegos a entrenar redes" at={e3.at + e3.frames * 0.55} dur={e3.frames} rotulo={IA} ancho={360} rot={-2} />
              </div>
            </>
          )}
        </div>

        <div style={{ position: "absolute", right: 64, bottom: 172, fontFamily: MONO, fontSize: 22, color: C.dim }}>Animación simplificada</div>
      </>
    );
  }
  const hitos: [string, string, string][] = [
    ["1958", "Perceptrón", SEPIA],
    ["2012", "redes profundas", C.purple],
    ["2017", "transformer", C.blue],
    ["2022", "asistentes que conversan", C.green],
  ];
  return (
    <Stage gap={40}>
      <Words text="La misma idea, con *muchísimos más datos*" size={58} accent={C.green} delay={e4.at} />
      <div style={{ display: "flex", gap: 24 }}>
        {hitos.map(([a, t, c], i) => (
          <Aparece key={a} at={e4.at + 15 + (i * e4.frames * 0.6) / 4}>
            <div style={{ width: 360, textAlign: "center" }}>
              <div style={{ fontFamily: MONO, fontWeight: 900, fontSize: 72, color: c }}>{a}</div>
              <div style={{ height: 8, background: c, borderRadius: 4, margin: "6px 0 12px" }} />
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 30, color: C.ink }}>{t}</div>
            </div>
          </Aparece>
        ))}
      </div>
    </Stage>
  );
};

// ───────────────────────── Ciencia de datos ─────────────────────────

const Ciclo: React.FC<{ at: number }> = ({ at }) => {
  const frame = useCurrentFrame();
  const pasos: [string, string][] = [
    ["❓", "Pregunta"],
    ["📥", "Datos"],
    ["🧹", "Limpieza"],
    ["📈", "Modelo"],
    ["📣", "Comunicación"],
  ];
  const giro = (frame - at) * 0.4;
  const activo = Math.floor(Math.max(0, frame - at) / 20) % 5;
  return (
    <div style={{ position: "relative", width: 620, height: 520 }}>
      <svg width={620} height={520} style={{ position: "absolute", inset: 0 }}>
        <circle cx={310} cy={260} r={190} fill="none" stroke={`${SEPIA}66`} strokeWidth={6} strokeDasharray="18 14" strokeDashoffset={-giro} />
      </svg>
      {pasos.map(([e, t], i) => {
        const a = -Math.PI / 2 + (i / 5) * Math.PI * 2;
        const x = 310 + Math.cos(a) * 190;
        const y = 260 + Math.sin(a) * 190;
        const on = i === activo;
        return (
          <Aparece key={t} at={at + i * 8}>
            <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", textAlign: "center", width: 190 }}>
              <div style={{ width: 92, height: 92, margin: "0 auto", borderRadius: 46, background: on ? C.yellow : "#1b2440", border: `4px solid ${on ? C.yellow : SEPIA}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44, scale: on ? "1.12" : "1" }}>{e}</div>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 26, color: on ? C.yellow : C.ink, marginTop: 4 }}>{t}</div>
            </div>
          </Aparece>
        );
      })}
    </div>
  );
};

const Ciencia: React.FC<EscenaProps> = ({ lineas }) => {
  const [c1, c2] = lineas;
  const frame = useCurrentFrame();
  if (frame < c2.at) {
    return (
      <Stage direction="row" gap={60}>
        <Retrato src={R("tukey")} nombre="John Tukey" datos="1962 · El futuro del análisis de datos" at={c1.at} dur={c1.frames} ancho={620} />
        <Col gap={20}>
          <Words text="analizar datos: una *ciencia*" size={60} accent={C.green} align="left" delay={c1.at + 10} />
          <Aparece at={c1.at + c1.frames * 0.55}>
            <Card accent={C.yellow} style={{ padding: "14px 22px", width: 560 }}>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 30, color: C.yellow }}>dato curioso</div>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 28, color: C.ink }}>
                también inventó la palabra <span style={{ fontFamily: MONO, color: C.green }}>bit</span> (1947) · episodio 4
              </div>
            </Card>
          </Aparece>
        </Col>
      </Stage>
    );
  }
  const d = c2.frames / 6;
  return (
    <Stage direction="row" gap={40}>
      <Col gap={18} align="center">
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: FONT, fontWeight: 900, fontSize: 40, color: C.ink }}>
          <Aparece at={c2.at + 5}>
            <Chip bg={`${C.blue}44`} color={C.ink} size={34}>
              Estadística
            </Chip>
          </Aparece>
          <span>+</span>
          <Aparece at={c2.at + d * 0.6}>
            <Chip bg={`${C.purple}44`} color={C.ink} size={34}>
              Cómputo
            </Chip>
          </Aparece>
          <span>+</span>
          <Aparece at={c2.at + d * 1.1}>
            <Chip bg={`${C.green}44`} color={C.ink} size={34}>
              Datos
            </Chip>
          </Aparece>
        </div>
        <Aparece at={c2.at + d * 1.6}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 64, color: C.yellow }}>= Ciencia de Datos</div>
        </Aparece>
      </Col>
      <Ciclo at={c2.at + d * 2.2} />
    </Stage>
  );
};

// ───────────────────────── Mito, final, quiz ─────────────────────────

const Mito: React.FC<EscenaProps> = ({ lineas }) => {
  const [x1] = lineas;
  const frame = useCurrentFrame();
  const hitos: [string, string][] = [
    ["1950", "Turing"],
    ["1956", "el nombre"],
    ["1958", "Perceptrón"],
    ["1997", "Deep Blue"],
    ["2012", "redes profundas"],
    ["2017", "transformer"],
  ];
  return (
    <Stage gap={30}>
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <Sticker bg={C.coral} color={C.ink} size={40}>
          MITO
        </Sticker>
        <div style={{ position: "relative" }}>
          <Words text="«La IA es algo nuevo»" size={58} delay={x1.at} />
          {frame >= x1.at + x1.frames * 0.25 && <div style={{ position: "absolute", left: -10, right: -10, top: "50%", height: 8, background: C.coral, rotate: "-2deg" }} />}
        </div>
      </div>
      <div style={{ display: "flex", gap: 0, alignItems: "flex-start", width: 1500 }}>
        {hitos.map(([a, t], i) => (
          <Aparece key={a} at={x1.at + 20 + i * 12}>
            <div style={{ width: 250, textAlign: "center" }}>
              <div style={{ width: 26, height: 26, borderRadius: 13, background: C.yellow, margin: "0 auto" }} />
              <div style={{ fontFamily: MONO, fontWeight: 900, fontSize: 44, color: C.yellow, marginTop: 8 }}>{a}</div>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 26, color: C.ink }}>{t}</div>
            </div>
          </Aparece>
        ))}
      </div>
      <Aparece at={x1.at + x1.frames * 0.6}>
        <Card accent={C.green} style={{ padding: "14px 30px" }}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.ink }}>
            lo nuevo: los <span style={{ color: C.green }}>datos</span> y la <span style={{ color: C.yellow }}>potencia</span>
          </div>
        </Card>
      </Aparece>
    </Stage>
  );
};

const SerieFinal: React.FC<EscenaProps> = ({ lineas }) => {
  const [f1, f2] = lineas;
  const frame = useCurrentFrame();
  if (frame < f2.at) {
    const t = p0(frame, f1.at + 10, f1.frames * 0.85);
    const encendidos = Math.floor(t * TEMAS_HISTORIA.length + 0.001);
    return (
      <Stage gap={40}>
        <Words text="HISTORIA DE LA *COMPUTACIÓN*" size={80} accent={SEPIA} delay={f1.at} />
        <div style={{ position: "relative", width: 1700, height: 260 }}>
          <div style={{ position: "absolute", left: 60, right: 60, top: 40, height: 10, borderRadius: 5, background: "#2a3352" }} />
          <div style={{ position: "absolute", left: 60, top: 40, height: 10, borderRadius: 5, width: 1580 * t, background: `linear-gradient(90deg, ${SEPIA}, ${C.yellow})`, boxShadow: `0 0 20px ${C.yellow}88` }} />
          {TEMAS_HISTORIA.map((tema, i) => {
            const on = i < encendidos;
            const x = 60 + (i / (TEMAS_HISTORIA.length - 1)) * 1580;
            return (
              <div key={tema} style={{ position: "absolute", left: x, top: 22, translate: "-50% 0", textAlign: "center", width: 200 }}>
                <div style={{ width: 46, height: 46, borderRadius: 23, margin: "0 auto", background: on ? C.yellow : "#1b2440", border: `4px solid ${on ? C.yellow : "#ffffff44"}`, boxShadow: on ? `0 0 26px ${C.yellow}` : "none", fontFamily: MONO, fontWeight: 900, fontSize: 22, color: on ? C.bg : C.dim, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</div>
                <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 24, color: on ? C.ink : C.dim, marginTop: 10 }}>{tema}</div>
              </div>
            );
          })}
        </div>
      </Stage>
    );
  }
  return (
    <Clip src="cientifico" at={f2.at} oscuro={0.35}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 180, display: "flex", justifyContent: "center" }}>
        <Aparece at={f2.at + f2.frames * 0.35}>
          <div style={{ background: "#0b1020cc", borderRadius: 24, padding: "18px 40px", border: `3px solid ${C.yellow}88` }}>
            <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 64, color: C.ink }}>
              el siguiente capítulo lo escribes <span style={{ color: C.yellow }}>tú</span>
            </div>
          </div>
        </Aparece>
      </div>
    </Clip>
  );
};

const Quiz: React.FC<EscenaProps> = ({ lineas }) => {
  const [w1, w2] = lineas;
  return (
    <RetoResumen
      etiqueta="QUIZ FINAL"
      atReto={w1.at}
      atResumen={w2.at}
      durResumen={w2.frames - 20}
      reto={
        <Card accent={C.yellow} style={{ padding: "26px 44px", maxWidth: 1150, textAlign: "center" }}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 44, color: C.ink, lineHeight: 1.25 }}>
            Con las compuertas del episodio 4: ¿cuál crees que un <span style={{ color: C.yellow }}>perceptrón simple</span> NO puede aprender?
          </div>
          <div style={{ fontFamily: MONO, fontWeight: 900, fontSize: 52, color: C.yellow, marginTop: 14, letterSpacing: 4 }}>AND · OR · XOR</div>
        </Card>
      }
      ideas={["IA: Turing (1950), Dartmouth (1956), el Perceptrón (1958), inviernos y regreso en 2012", "Bases de datos: el modelo relacional (1970), SQL y el Big Data", "Ciencia de datos: de Hollerith (1890) y Tukey (1962) al ciclo de hoy"]}
    />
  );
};

export const H08 = leerGuion(guion);

export const H08IADatos: React.FC = () => (
  <VideoLargo
    guion={H08}
    escenas={{
      gancho: Gancho,
      serie: () => <SerieHistoria n={8} unidad="PUA · Unidad III · temas 3.3, 3.5 y 3.7 · FINAL" />,
      recuerda: RecuerdaEsc,
      hollerith: Hollerith,
      ia: IAEsc,
      maquina: Maquina,
      inviernos: Inviernos,
      datos: Datos,
      regreso: Regreso,
      ciencia: Ciencia,
      mito: Mito,
      serie_final: SerieFinal,
      reto: Quiz,
      cierre: (p) => <CierreCurso {...p} n={8} etiqueta="FIN DE LA SERIE · 8 EPISODIOS" titulo="Gracias por recorrer la *serie*" sub="los 8 episodios están en la lista de reproducción" />,
    }}
  />
);
