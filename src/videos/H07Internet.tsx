import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { Card, Stage, Sticker, Words } from "../kit/kit";
import { leerGuion, VideoLargo, type EscenaProps } from "../kit/largo";
import { Aparece, Chip } from "../kit/futbol";
import { CierreCurso, Nota, RetoResumen } from "../kit/curso";
import { Col, Epoca, Papiro, Persona, Retrato, SEPIA, SerieHistoria, TINTA } from "../kit/historia";
import { Lienzo } from "../kit/three/Lienzo";
import { camaraEn } from "../kit/three/Camara";
import { CadenaBloques } from "../kit/three/Historia3D";
import { C, FONT, MONO } from "../kit/theme";
import guion from "../guiones/h07-internet.json";

// Historia de la Computación #7 · La revolución de Internet (PUA Unidad III: 3.2 y 3.6).
// Ilustraciones con IA (las mandó el dueño). 3D solo en la cadena de bloques.

const p0 = (frame: number, a: number, dur: number) => Math.max(0, Math.min(1, (frame - a) / Math.max(1, dur)));
const R = (n: string) => `historia/h07/${n}.jpg`;
const IA = "Ilustración generada con IA";

/** Imagen a pantalla completa con acercamiento lento y degradado oscuro abajo. */
const Fondo: React.FC<{ src: string; at: number; dur: number; oscuro?: number }> = ({ src, at, dur, oscuro = 0.55 }) => {
  const frame = useCurrentFrame();
  const t = p0(frame, at, dur);
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", scale: `${1.05 + 0.1 * t}` }} />
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, #070b18${Math.round(oscuro * 160).toString(16).padStart(2, "0")} 0%, #070b18${Math.round(oscuro * 255).toString(16).padStart(2, "0")} 100%)` }} />
      <div style={{ position: "absolute", right: 24, bottom: 150, fontFamily: MONO, fontSize: 18, color: "#fff", background: "#000a", padding: "2px 10px", borderRadius: 6 }}>{IA}</div>
    </div>
  );
};

/** Editor de código dibujado: barra con título y líneas que se escriben. */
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

/** Ficha simple: título grande, texto chico. */
const Ficha: React.FC<{ at: number; titulo: string; texto: string; color?: string; ancho?: number; icono?: React.ReactNode }> = ({ at, titulo, texto, color = SEPIA, ancho = 400, icono }) => (
  <Aparece at={at}>
    <Card accent={color} style={{ width: ancho, padding: "20px 24px", textAlign: "center" }}>
      {icono && <div style={{ display: "flex", justifyContent: "center", marginBottom: 8 }}>{icono}</div>}
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 40, color }}>{titulo}</div>
      <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 26, color: C.ink, lineHeight: 1.3, marginTop: 6 }}>{texto}</div>
    </Card>
  </Aparece>
);

// ───────────────────────── Gancho ─────────────────────────

const Gancho: React.FC<EscenaProps> = ({ lineas }) => {
  const [g1, g2, g3] = lineas;
  const frame = useCurrentFrame();
  if (frame >= g3.at) {
    return (
      <Stage gap={26}>
        <div style={{ fontFamily: MONO, fontWeight: 900, fontSize: 260, color: C.yellow, letterSpacing: 30, textShadow: "0 0 50px #ffd16655", lineHeight: 1 }}>LO</div>
        <Words text="el primer mensaje de *internet*" size={66} accent={SEPIA} delay={g3.at + 6} />
        <Aparece at={g3.at + g3.frames * 0.5}>
          <Chip bg={`${C.blue}33`} color={C.ink} size={32}>
            hoy: miles de millones de mensajes por segundo
          </Chip>
        </Aparece>
      </Stage>
    );
  }
  // letras que se escriben durante g2: L, O, G (y cae)
  const tL = g2.at + g2.frames * 0.18;
  const tO = g2.at + g2.frames * 0.42;
  const tG = g2.at + g2.frames * 0.66;
  const tCae = g2.at + g2.frames * 0.8;
  const letras = "LOGIN".split("");
  return (
    <>
      <Fondo src={R("teletipo")} at={g1.at} dur={g1.frames + g2.frames} oscuro={0.6} />
      <Epoca at={g1.at + 10}>29 oct 1969 · 22:30 · UCLA → SRI</Epoca>
      <Stage gap={30}>
        {frame < g2.at ? (
          <Col align="center" gap={20}>
            <Words text="Dos computadoras, a más de *500 km*" size={70} accent={C.yellow} delay={g1.at + 10} />
            <Aparece at={g1.at + g1.frames * 0.5}>
              <Chip bg={SEPIA} color={C.bg} size={32}>
                la primera palabra entre ellas
              </Chip>
            </Aparece>
          </Col>
        ) : (
          <Col align="center" gap={30}>
            <div style={{ display: "flex", gap: 18 }}>
              {letras.map((l, i) => {
                const t = [tL, tO, tG, 1e9, 1e9][i];
                const escrita = frame >= t;
                const tachada = i >= 2 && frame >= tCae;
                return (
                  <div
                    key={i}
                    style={{
                      width: 150,
                      height: 180,
                      borderRadius: 14,
                      background: PAPEL,
                      border: `4px solid ${tachada ? C.coral : "#00000022"}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: MONO,
                      fontWeight: 900,
                      fontSize: 130,
                      color: i === 2 && tachada ? C.coral : escrita ? TINTA : "#00000025",
                      position: "relative",
                      boxShadow: "0 14px 30px #000a",
                    }}
                  >
                    {l}
                    {tachada && <div style={{ position: "absolute", left: 8, right: 8, top: "50%", height: 8, background: C.coral, rotate: "-12deg" }} />}
                  </div>
                );
              })}
            </div>
            <div style={{ display: "flex", gap: 24, height: 70 }}>
              {frame >= tL && <Chip bg={C.green} color={C.bg} size={30}>L ✓ llegó</Chip>}
              {frame >= tO && <Chip bg={C.green} color={C.bg} size={30}>O ✓ llegó</Chip>}
              {frame >= tCae && (
                <div style={{ opacity: Math.floor(frame / 8) % 2 ? 1 : 0.4 }}>
                  <Chip bg={C.coral} color={C.ink} size={30}>
                    SISTEMA CAÍDO
                  </Chip>
                </div>
              )}
            </div>
          </Col>
        )}
      </Stage>
    </>
  );
};
const PAPEL = "#f1e6cc";

const RecuerdaEsc: React.FC<EscenaProps> = ({ lineas }) => {
  const [r1] = lineas;
  return (
    <Stage gap={34}>
      <Chip bg={C.blue} color={C.ink} size={30}>
        RECUERDA
      </Chip>
      <div style={{ display: "flex", gap: 50, alignItems: "center" }}>
        <Aparece at={r1.at}>
          <Card accent={C.green} style={{ width: 460, padding: "26px 30px", textAlign: "center" }}>
            <div style={{ fontFamily: MONO, fontSize: 30, color: C.dim }}>1969</div>
            <div style={{ fontFamily: MONO, fontWeight: 900, fontSize: 70, color: C.green }}>UNIX</div>
            <div style={{ fontFamily: MONO, fontSize: 26, color: C.green }}>$ _</div>
          </Card>
        </Aparece>
        <Aparece at={r1.at + r1.frames * 0.45}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 40, color: SEPIA }}>el mismo año</div>
        </Aparece>
        <Aparece at={r1.at + r1.frames * 0.55}>
          <Card accent={C.yellow} style={{ width: 460, padding: "26px 30px", textAlign: "center" }}>
            <div style={{ fontFamily: MONO, fontSize: 30, color: C.dim }}>1969</div>
            <div style={{ fontFamily: MONO, fontWeight: 900, fontSize: 64, color: C.yellow }}>ARPANET</div>
            <svg width={220} height={70} viewBox="0 0 220 70">
              <path d="M 20 50 L 80 20 L 140 45 L 200 15 M 80 20 L 200 15" stroke={C.yellow} strokeWidth={4} fill="none" />
              {[
                [20, 50],
                [80, 20],
                [140, 45],
                [200, 15],
              ].map(([x, y]) => (
                <circle key={x} cx={x} cy={y} r={10} fill={C.yellow} />
              ))}
            </svg>
          </Card>
        </Aparece>
      </div>
    </Stage>
  );
};

// ───────────────────────── ARPANET ─────────────────────────

/** Red de nodos con paquetes que viajan por rutas distintas. */
const NODOS: [number, number][] = [
  [80, 260], // A (origen)
  [300, 100],
  [320, 420],
  [560, 230],
  [780, 90],
  [800, 400],
  [1000, 250], // B (destino)
];
const ARISTAS: [number, number][] = [
  [0, 1],
  [0, 2],
  [1, 3],
  [2, 3],
  [1, 4],
  [3, 4],
  [3, 5],
  [2, 5],
  [4, 6],
  [5, 6],
];
const RUTAS = [
  [0, 1, 4, 6],
  [0, 2, 5, 6],
  [0, 1, 3, 5, 6],
  [0, 2, 3, 4, 6],
];
const enRuta = (ruta: number[], t: number): [number, number] => {
  const seg = Math.min(ruta.length - 2, Math.floor(t * (ruta.length - 1)));
  const u = t * (ruta.length - 1) - seg;
  const [a, b] = [NODOS[ruta[seg]], NODOS[ruta[seg + 1]]];
  return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
};

const Paquetes: React.FC<{ at: number; dur: number; caido?: number }> = ({ at, dur, caido }) => {
  const frame = useCurrentFrame();
  const colores = [C.yellow, C.blue, C.green, C.purple];
  const caeYa = caido !== undefined && frame >= caido;
  const rutas = caeYa ? [RUTAS[1], RUTAS[1], [0, 2, 5, 6], [0, 2, 5, 6]] : RUTAS;
  return (
    <svg width={1100} height={520} viewBox="0 0 1100 520">
      {ARISTAS.map(([a, b]) => (
        <line key={`${a}-${b}`} x1={NODOS[a][0]} y1={NODOS[a][1]} x2={NODOS[b][0]} y2={NODOS[b][1]} stroke={caeYa && (a === 1 || b === 1) ? `${C.coral}55` : "#ffffff30"} strokeWidth={5} />
      ))}
      {NODOS.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={i === 0 || i === 6 ? 34 : 24} fill={i === 1 && caeYa ? "#3a1d24" : "#1b2440"} stroke={i === 1 && caeYa ? C.coral : i === 0 || i === 6 ? SEPIA : "#ffffff66"} strokeWidth={4} />
          {i === 1 && caeYa && <path d={`M ${x - 18} ${y - 18} L ${x + 18} ${y + 18} M ${x + 18} ${y - 18} L ${x - 18} ${y + 18}`} stroke={C.coral} strokeWidth={6} />}
        </g>
      ))}
      <text x={NODOS[0][0]} y={NODOS[0][1] + 70} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={26} fill={SEPIA}>
        origen
      </text>
      <text x={NODOS[6][0]} y={NODOS[6][1] + 70} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={26} fill={SEPIA}>
        destino
      </text>
      {rutas.map((ruta, k) => {
        const inicio = (caeYa ? caido! : at) + k * 14;
        const t = p0(frame, inicio, dur * 0.55);
        if (frame < inicio) return null;
        const [x, y] = enRuta(ruta, t);
        const llego = t >= 1;
        const [px, py] = llego ? [NODOS[6][0] - 60 + k * 40, NODOS[6][1] - 90] : [x, y];
        return (
          <g key={k}>
            <rect x={px - 18} y={py - 18} width={36} height={36} rx={6} fill={colores[k]} />
            <text x={px} y={py + 9} textAnchor="middle" fontFamily={MONO} fontWeight={900} fontSize={24} fill={C.bg}>
              {k + 1}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

const Arpanet: React.FC<EscenaProps> = ({ lineas }) => {
  const [n1, n2, n3, n4, n5] = lineas;
  const frame = useCurrentFrame();
  if (frame < n2.at) {
    return (
      <Stage direction="row" gap={70}>
        <Retrato src={R("kleinrock")} nombre="Leonard Kleinrock" datos="UCLA · 1969 · el primer nodo" at={n1.at} dur={n1.frames + n2.frames} />
        <Col gap={20}>
          <Words text="*ARPANET*" size={96} accent={C.yellow} align="left" delay={n1.at} />
          <Aparece at={n1.at + n1.frames * 0.3}>
            <Chip bg={`${C.blue}33`} color={C.ink} size={28}>
              ARPA · Departamento de Defensa de EE. UU.
            </Chip>
          </Aparece>
        </Col>
      </Stage>
    );
  }
  if (frame < n3.at) {
    const sitios: [string, number, number, number][] = [
      ["SRI · Stanford", 150, 160, 0],
      ["UCSB · Santa Bárbara", 290, 400, 1],
      ["UCLA", 360, 470, 0],
      ["Utah", 560, 130, 2],
    ];
    const pL = p0(frame, n2.at + 20, n2.frames * 0.5);
    return (
      <Stage direction="row" gap={60}>
        <div style={{ position: "relative" }}>
          <svg width={760} height={600} viewBox="0 0 760 600">
            {/* costa oeste muy simplificada */}
            <path d="M 60 20 L 110 120 L 140 230 L 220 360 L 330 470 L 420 560 L 740 560 L 740 20 Z" fill="#1b2440" stroke="#ffffff33" strokeWidth={3} />
            {[
              [0, 2],
              [0, 1],
              [1, 2],
              [0, 3],
            ].map(([a, b], i) => {
              const [, xa, ya] = sitios[a];
              const [, xb, yb] = sitios[b];
              const t = Math.max(0, Math.min(1, pL * 4 - i));
              return <line key={i} x1={xa} y1={ya} x2={xa + (xb - xa) * t} y2={ya + (yb - ya) * t} stroke={C.yellow} strokeWidth={5} />;
            })}
            {sitios.map(([nom, x, y], i) => (
              <g key={nom} opacity={frame >= n2.at + i * 12 ? 1 : 0}>
                <circle cx={x} cy={y} r={18} fill={C.yellow} />
                <text x={i === 0 ? x - 20 : i === 3 ? x : x + 28} y={i === 0 || i === 3 ? y - 30 : y + 8} textAnchor={i === 3 ? "middle" : "start"} fontFamily={FONT} fontWeight={900} fontSize={28} fill={C.ink}>
                  {nom}
                </text>
              </g>
            ))}
          </svg>
          <div style={{ position: "absolute", left: 20, bottom: 0, fontFamily: MONO, fontSize: 18, color: C.dim }}>mapa simplificado</div>
        </div>
        <Col gap={20}>
          <Epoca at={n2.at}>diciembre 1969</Epoca>
          <Words text="*4* nodos" size={90} accent={C.yellow} align="left" delay={n2.at} />
          <Aparece at={n2.at + n2.frames * 0.45}>
            <Card accent={SEPIA} style={{ width: 520, padding: "18px 24px" }}>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 34, color: SEPIA }}>IMP</div>
              <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 28, color: C.ink, lineHeight: 1.3 }}>una máquina del tamaño de un refrigerador que solo pasaba mensajes: el abuelo de tu router</div>
            </Card>
          </Aparece>
        </Col>
      </Stage>
    );
  }
  if (frame < n4.at) {
    const t = p0(frame, n3.at + 10, n3.frames * 0.4);
    return (
      <Stage gap={30}>
        <Words text="Una llamada *ocupa la línea* completa" size={62} accent={C.yellow} delay={n3.at} />
        <svg width={1100} height={260} viewBox="0 0 1100 260">
          <circle cx={90} cy={130} r={50} fill="#1b2440" stroke={SEPIA} strokeWidth={5} />
          <circle cx={1010} cy={130} r={50} fill="#1b2440" stroke={SEPIA} strokeWidth={5} />
          <text x={90} y={145} textAnchor="middle" fontSize={44}>
            ☎
          </text>
          <text x={1010} y={145} textAnchor="middle" fontSize={44}>
            ☎
          </text>
          <line x1={140} y1={130} x2={140 + 820 * t} y2={130} stroke={C.yellow} strokeWidth={30} strokeLinecap="round" />
          {t >= 1 && (
            <text x={550} y={215} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={32} fill={C.coral}>
              ocupada… aunque nadie hable
            </text>
          )}
        </svg>
      </Stage>
    );
  }
  if (frame < n5.at) {
    return (
      <Stage gap={10}>
        <Words text="El mensaje se parte en *paquetes*" size={60} accent={C.yellow} delay={n4.at} />
        <Paquetes at={n4.at + 20} dur={n4.frames * 0.55} caido={n4.at + n4.frames * 0.62} />
      </Stage>
    );
  }
  return (
    <Stage gap={34}>
      <Words text="Conmutación de *paquetes*" size={76} accent={C.yellow} delay={n5.at} />
      <div style={{ display: "flex", gap: 40 }}>
        <Persona nombre="Paul Baran" datos="RAND · Estados Unidos · años 60" at={n5.at + 20} ancho={520} />
        <Persona nombre="Donald Davies" datos="NPL · Reino Unido · años 60" at={n5.at + 35} ancho={520} />
      </div>
      <Aparece at={n5.at + n5.frames * 0.6}>
        <Sticker bg={C.green} size={34}>
          así funciona internet hasta hoy
        </Sticker>
      </Aparece>
    </Stage>
  );
};

// ───────────────────────── TCP/IP ─────────────────────────

const Islas: React.FC<{ at: number }> = ({ at }) => {
  const frame = useCurrentFrame();
  const islas: [string, string, string, number][] = [
    ["ARPANET", C.yellow, "▲ ▲ ▲", 0],
    ["red por radio", C.blue, "● ● ●", 1],
    ["red por satélite", C.purple, "■ ■ ■", 2],
  ];
  return (
    <div style={{ display: "flex", gap: 60, alignItems: "center" }}>
      {islas.map(([n, c, s, i]) => (
        <Aparece key={n} at={at + i * 15}>
          <div style={{ width: 360, height: 220, borderRadius: "50%", background: `${c}22`, border: `4px solid ${c}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8 }}>
            <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 34, color: c }}>{n}</div>
            <div style={{ fontFamily: MONO, fontSize: 36, color: c, letterSpacing: 6 }}>{s}</div>
          </div>
        </Aparece>
      ))}
      {frame >= at + 60 && <div style={{ position: "absolute", fontFamily: FONT, fontWeight: 900, fontSize: 120, color: C.coral, left: "50%", top: "50%", translate: "-50% -40%", opacity: 0.9 }}>✕</div>}
    </div>
  );
};

/** Sobres dentro de sobres: capas que se cierran (p 0→1) y se abren (q 0→1). */
const Sobres: React.FC<{ p: number; q: number }> = ({ p, q }) => {
  const capas: [string, string, string, string][] = [
    ["Enlace", "cable / wifi", "#8b93a7", ""],
    ["Internet (IP)", "la dirección · para: 192.0.2.7", C.blue, ""],
    ["Transporte (TCP)", "numera y revisa · parte 3 de 5", C.green, ""],
    ["Aplicación", "tu mensaje: «¡Hola!»", C.yellow, ""],
  ];
  // se cierran de adentro hacia afuera (índice 3 → 0) y se abren de afuera hacia adentro
  return (
    <div style={{ position: "relative", width: 1200, height: 520, flexShrink: 0 }}>
      {capas.map(([nom, txt, col, nota], i) => {
        const orden = 3 - i;
        const vis = Math.max(0, Math.min(1, p * 4 - orden));
        const abierto = Math.max(0, Math.min(1, q * 4 - i));
        const pad = i * 62;
        return (
          <div
            key={nom}
            style={{
              position: "absolute",
              left: pad,
              right: pad,
              top: pad * 1.1,
              bottom: pad * 0.5,
              border: `5px solid ${col}`,
              background: `${col}${i === 3 ? "33" : "14"}`,
              borderRadius: 18,
              opacity: vis * (1 - abierto * 0.85),
              scale: `${0.9 + 0.1 * vis}`,
            }}
          >
            <div style={{ position: "absolute", left: 18, top: 8, fontFamily: FONT, fontWeight: 900, fontSize: 28, color: col }}>
              {nom} <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 22, color: C.ink }}>· {txt}</span>
            </div>
            {nota && <div style={{ position: "absolute", right: 18, top: 10, fontFamily: MONO, fontSize: 20, color: col }}>{nota}</div>}
          </div>
        );
      })}
    </div>
  );
};

const TcpIp: React.FC<EscenaProps> = ({ lineas }) => {
  const [t1, t2, t3, t4, t5] = lineas;
  const frame = useCurrentFrame();
  if (frame < t2.at) {
    return (
      <Stage gap={40}>
        <Words text="Redes que *no se entendían*" size={70} accent={C.coral} delay={t1.at} />
        <Islas at={t1.at + 15} />
      </Stage>
    );
  }
  if (frame < t3.at) {
    return (
      <Stage direction="row" gap={70}>
        <Retrato src={R("cerf_kahn")} nombre="Vint Cerf y Bob Kahn" datos="1974 · una red de redes" at={t2.at} dur={t2.frames} ancho={680} />
        <Col gap={20}>
          <Words text="*TCP/IP*" size={110} accent={C.green} align="left" delay={t2.at + 10} />
          <Aparece at={t2.at + t2.frames * 0.4}>
            <Chip bg={`${C.green}33`} color={C.ink} size={32}>
              el idioma común de todas las redes
            </Chip>
          </Aparece>
        </Col>
      </Stage>
    );
  }
  if (frame < t5.at) {
    const p = p0(frame, t3.at + 15, t3.frames * 0.75);
    const q = p0(frame, t4.at + 10, t4.frames * 0.6);
    return (
      <Stage gap={20}>
        <Words text={frame < t4.at ? "Sobres dentro de *sobres*" : "Al llegar, se abren *al revés*"} size={56} accent={C.green} delay={frame < t4.at ? t3.at : t4.at} />
        <Sobres p={p} q={q} />
      </Stage>
    );
  }
  return (
    <Stage gap={30}>
      <Aparece at={t5.at}>
        <div style={{ width: 420, borderRadius: 20, overflow: "hidden", boxShadow: "0 24px 50px #000b", background: PAPEL, textAlign: "center" }}>
          <div style={{ background: C.coral, fontFamily: FONT, fontWeight: 900, fontSize: 40, color: C.ink, padding: "10px 0" }}>ENERO 1983</div>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 200, color: TINTA, lineHeight: 1.05 }}>1</div>
        </div>
      </Aparece>
      <Words text="ARPANET cambia a *TCP/IP*" size={60} accent={C.green} delay={t5.at + 15} />
      <Aparece at={t5.at + t5.frames * 0.55}>
        <Sticker bg={C.yellow} size={36}>
          el cumpleaños de internet
        </Sticker>
      </Aparece>
    </Stage>
  );
};

// ───────────────────────── Web ─────────────────────────

const Web: React.FC<EscenaProps> = ({ lineas }) => {
  const [w1, w2, w3, w4] = lineas;
  const frame = useCurrentFrame();
  if (frame < w2.at) {
    return (
      <Stage direction="row" gap={60}>
        <Retrato src={R("bernerslee")} nombre="Tim Berners-Lee" datos="CERN · Suiza · 1989" at={w1.at} dur={w1.frames} />
        <Aparece at={w1.at + w1.frames * 0.35}>
          <Papiro style={{ width: 560, padding: "26px 32px" }}>
            <div style={{ fontFamily: MONO, fontSize: 22 }}>marzo 1989 · CERN</div>
            <div style={{ fontFamily: "serif", fontWeight: 700, fontSize: 40, lineHeight: 1.15, margin: "8px 0 18px" }}>Gestión de información: una propuesta</div>
            {frame >= w1.at + w1.frames * 0.7 && (
              <div style={{ fontFamily: "'Comic Sans MS', cursive", fontSize: 40, color: "#1d3f9a", rotate: "-5deg" }}>«Vago, pero emocionante»</div>
            )}
            <div style={{ fontFamily: MONO, fontSize: 18, color: "#7a5527", marginTop: 10 }}>reconstrucción simplificada</div>
          </Papiro>
        </Aparece>
      </Stage>
    );
  }
  if (frame < w3.at) {
    const d = w2.frames / 4;
    return (
      <Stage gap={36}>
        <Words text="La World Wide *Web*" size={74} accent={C.blue} delay={w2.at} />
        <div style={{ display: "flex", gap: 30 }}>
          <Ficha at={w2.at + d * 0.6} titulo="HTML" texto="cómo se escribe una página con enlaces" color={C.yellow} icono={<span style={{ fontFamily: MONO, fontSize: 30, color: C.ink }}>{"<a href=…>"}</span>} />
          <Ficha at={w2.at + d * 1.5} titulo="HTTP" texto="cómo se pide a otra computadora" color={C.green} icono={<span style={{ fontFamily: MONO, fontSize: 30, color: C.ink }}>pedir ⇄ responder</span>} />
          <Ficha at={w2.at + d * 2.4} titulo="URL" texto="la dirección de cada página" color={C.blue} icono={<span style={{ fontFamily: MONO, fontSize: 26, color: C.ink }}>http://info.cern.ch</span>} />
        </div>
      </Stage>
    );
  }
  if (frame < w4.at) {
    const hitos: [string, string, string][] = [
      ["1990", "primer sitio web", C.yellow],
      ["1991", "abierta al público", C.green],
      ["1993", "el CERN la libera gratis", C.blue],
    ];
    return (
      <Stage gap={40}>
        <Words text="Gratis, sin *patentes*" size={70} accent={C.blue} delay={w3.at} />
        <div style={{ display: "flex", gap: 30, alignItems: "flex-start" }}>
          {hitos.map(([a, t, c], i) => (
            <Aparece key={a} at={w3.at + 15 + (i * w3.frames * 0.75) / 3}>
              <div style={{ width: 400, textAlign: "center" }}>
                <div style={{ fontFamily: MONO, fontWeight: 900, fontSize: 80, color: c }}>{a}</div>
                <div style={{ height: 8, background: c, borderRadius: 4, margin: "6px 0 14px" }} />
                <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 32, color: C.ink }}>{t}</div>
              </div>
            </Aparece>
          ))}
        </div>
      </Stage>
    );
  }
  return (
    <Stage direction="row" gap={60}>
      <Retrato src={R("cafetera")} nombre="La cafetera de Cambridge" datos="cámara en 1991 · en la Web en 1993" at={w4.at} dur={w4.frames} rotulo={IA} />
      <Col gap={20}>
        <Chip bg={SEPIA} color={C.bg} size={28}>
          CURIOSIDAD
        </Chip>
        <Words text="Una de las primeras *webcams*" size={62} accent={SEPIA} align="left" delay={w4.at + 10} />
        <Aparece at={w4.at + w4.frames * 0.4}>
          <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 32, color: C.dim, maxWidth: 560 }}>¿hay café, o camino en balde?</div>
        </Aparece>
      </Col>
    </Stage>
  );
};

// ───────────────────────── Nube, IoT, economía ─────────────────────────

const Icono: React.FC<{ e: string; t: string; at: number; c?: string }> = ({ e, t, at, c = C.blue }) => (
  <Aparece at={at}>
    <div style={{ width: 170, textAlign: "center" }}>
      <div style={{ width: 120, height: 120, margin: "0 auto", borderRadius: 60, background: `${c}22`, border: `4px solid ${c}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 60 }}>{e}</div>
      <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 26, color: C.ink, marginTop: 8 }}>{t}</div>
    </div>
  </Aparece>
);

const Nube: React.FC<EscenaProps> = ({ lineas }) => {
  const [c1, c2, c3, c4, c5] = lineas;
  const frame = useCurrentFrame();
  if (frame < c2.at) {
    return (
      <Stage gap={40}>
        <Words text="¿Cada empresa compra sus *servidores*?" size={62} accent={C.blue} delay={c1.at} />
        <Aparece at={c1.at + c1.frames * 0.35}>
          <div style={{ display: "flex", gap: 40, alignItems: "center" }}>
            <svg width={380} height={300} viewBox="0 0 380 300">
              <rect x={20} y={30} width={340} height={250} rx={14} fill="#1b2440" stroke="#ffffff44" strokeWidth={4} />
              {[0, 1, 2].map((i) => (
                <g key={i}>
                  <rect x={50 + i * 105} y={70} width={80} height={180} rx={6} fill="#2a3352" stroke="#ffffff55" strokeWidth={3} />
                  {[0, 1, 2, 3, 4].map((j) => (
                    <circle key={j} cx={70 + i * 105} cy={95 + j * 32} r={5} fill={j % 2 ? C.green : C.blue} />
                  ))}
                </g>
              ))}
              <rect x={160} y={4} width={60} height={46} rx={8} fill={SEPIA} />
              <path d="M 172 8 Q 190 -18 208 8" stroke={SEPIA} strokeWidth={8} fill="none" />
            </svg>
            <Col gap={14}>
              <Chip bg={C.coral} color={C.ink} size={34}>
                $$$ por adelantado
              </Chip>
              <Chip bg={`${C.coral}33`} color={C.ink} size={30}>
                y alguien que los mantenga
              </Chip>
            </Col>
          </div>
        </Aparece>
      </Stage>
    );
  }
  if (frame < c3.at) {
    const t = p0(frame, c2.at + c2.frames * 0.3, c2.frames * 0.5);
    return (
      <>
        <Fondo src={R("nube")} at={c2.at} dur={c2.frames} oscuro={0.5} />
        <Stage gap={30}>
          <Epoca at={c2.at}>mediados de los 2000</Epoca>
          <Words text="La *nube*" size={120} accent={C.blue} delay={c2.at} />
          <Aparece at={c2.at + c2.frames * 0.3}>
            <Card accent={C.blue} style={{ padding: "18px 30px", display: "flex", alignItems: "center", gap: 26 }}>
              <svg width={140} height={90} viewBox="0 0 140 90">
                <path d="M 10 80 A 60 60 0 0 1 130 80" stroke="#ffffff44" strokeWidth={10} fill="none" />
                <line x1={70} y1={80} x2={70 + 50 * Math.cos(Math.PI - t * Math.PI * 0.8)} y2={80 - 50 * Math.sin(Math.PI - t * Math.PI * 0.8)} stroke={C.yellow} strokeWidth={6} strokeLinecap="round" />
              </svg>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 40, color: C.ink }}>pagas lo que usas</div>
            </Card>
          </Aparece>
          <Aparece at={c2.at + c2.frames * 0.7}>
            <Chip bg={SEPIA} color={C.bg} size={30}>
              no está en el cielo: son edificios llenos de servidores
            </Chip>
          </Aparece>
        </Stage>
      </>
    );
  }
  if (frame < c4.at) {
    return (
      <Stage direction="row" gap={60}>
        <Retrato src={R("ashton")} nombre="Kevin Ashton" datos="1999 · «Internet de las cosas»" at={c3.at} dur={c3.frames} />
        <Col gap={20}>
          <Aparece at={c3.at + c3.frames * 0.3}>
            <Card accent={C.coral} style={{ width: 560, padding: "18px 26px" }}>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 34, color: C.coral }}>💄 el labial que se agotaba</div>
              <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 28, color: C.ink, lineHeight: 1.3 }}>siempre faltaba en las tiendas</div>
            </Card>
          </Aparece>
          <Aparece at={c3.at + c3.frames * 0.6}>
            <Card accent={C.green} style={{ width: 560, padding: "18px 26px" }}>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 34, color: C.green }}>🏷️ una etiqueta que avisa sola</div>
              <div style={{ fontFamily: MONO, fontSize: 24, color: C.ink }}>RFID · sin que nadie escriba nada</div>
            </Card>
          </Aparece>
        </Col>
      </Stage>
    );
  }
  if (frame < c5.at) {
    const items: [string, string][] = [
      ["⌚", "reloj"],
      ["💡", "foco"],
      ["🌡️", "termostato"],
      ["🚗", "auto"],
      ["🌱", "sensor de cultivo"],
    ];
    const pr = p0(frame, c4.at + c4.frames * 0.4, c4.frames * 0.4);
    return (
      <Stage gap={30}>
        <Words text="El internet de las *cosas*" size={70} accent={C.green} delay={c4.at} />
        <div style={{ position: "relative", width: 1200, height: 420 }}>
          <svg width={1200} height={420} style={{ position: "absolute", inset: 0 }}>
            {items.map((_, i) => {
              const x = 120 + i * 240;
              return <line key={i} x1={x} y1={300} x2={600} y2={70} stroke={C.green} strokeWidth={3} strokeDasharray="10 10" strokeDashoffset={-frame * 2} opacity={pr} />;
            })}
          </svg>
          <div style={{ position: "absolute", left: 600, top: 20, translate: "-50% 0", fontSize: 90 }}>☁️</div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 220, display: "flex", justifyContent: "space-between", padding: "0 35px" }}>
            {items.map(([e, t], i) => (
              <Icono key={t} e={e} t={t} at={c4.at + 10 + i * 10} c={C.green} />
            ))}
          </div>
        </div>
      </Stage>
    );
  }
  const d = c5.frames / 4;
  return (
    <Stage gap={30}>
      <Words text="Una economía *digital*" size={68} accent={SEPIA} delay={c5.at} />
      <div style={{ display: "flex", gap: 30 }}>
        <Ficha at={c5.at + d * 0.5} titulo="🛒 Tiendas" texto="comercio electrónico" color={C.yellow} ancho={420} />
        <Ficha at={c5.at + d * 1.1} titulo="🔗 Plataformas" texto="conectan a quien vende con quien compra" color={C.blue} ancho={420} />
        <Ficha at={c5.at + d * 1.8} titulo="🎯 Publicidad" texto="elegida con tus datos" color={C.purple} ancho={420} />
      </div>
      <Aparece at={c5.at + d * 2.7}>
        <Sticker bg={C.coral} size={34}>
          «si no pagas por el producto, el producto eres tú»
        </Sticker>
      </Aparece>
    </Stage>
  );
};

// ───────────────────────── Blockchain ─────────────────────────

const H_HOLA = "e633f4fc79badea1dc5db970cf397c8248bac47cc3acf9915ba60b5d76b0e88f";
const H_hola = "b221d9dbb083a7f33428d7c2a3c3198ae925614d70210e28716ccaa7cd4ddb79";

const Hash: React.FC<{ at: number; dur: number }> = ({ at, dur }) => {
  const frame = useCurrentFrame();
  const fila = (txt: string, h: string, c: string, a: number) => {
    const n = Math.floor(p0(frame, a + 20, 30) * 64);
    return (
      <Aparece at={a}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ width: 170, fontFamily: MONO, fontWeight: 900, fontSize: 50, color: C.ink, textAlign: "right" }}>«{txt}»</div>
          <div style={{ fontSize: 50 }}>🌀</div>
          <div style={{ fontFamily: MONO, fontVariantLigatures: "none", fontSize: 26, color: c, width: 1180, wordBreak: "break-all", background: "#070b16", border: `3px solid ${c}66`, borderRadius: 12, padding: "10px 16px" }}>
            {h.slice(0, n)}
          </div>
        </div>
      </Aparece>
    );
  };
  return (
    <Col gap={26} align="center">
      {fila("Hola", H_HOLA, C.green, at)}
      {fila("hola", H_hola, C.coral, at + dur * 0.35)}
      <Aparece at={at + dur * 0.65}>
        <div style={{ fontFamily: MONO, fontSize: 22, color: C.dim }}>SHA-256 real · cambia una letra → cambia toda la huella</div>
      </Aparece>
    </Col>
  );
};

const Blockchain: React.FC<EscenaProps> = ({ lineas }) => {
  const [b1, b2, b3, b4, b5] = lineas;
  const frame = useCurrentFrame();
  if (frame < b2.at) {
    return (
      <Stage direction="row" gap={60}>
        <Retrato src={R("nakamoto")} nombre="«Satoshi Nakamoto»" datos="2008 · nadie sabe quién es" at={b1.at} dur={b1.frames} rotulo={IA} />
        <Aparece at={b1.at + b1.frames * 0.35}>
          <Papiro style={{ width: 560, padding: "26px 32px" }}>
            <div style={{ fontFamily: MONO, fontSize: 22 }}>31 oct 2008 · 9 páginas</div>
            <div style={{ fontFamily: "serif", fontWeight: 700, fontSize: 40, lineHeight: 1.15, margin: "8px 0" }}>Bitcoin: un sistema de dinero electrónico entre pares</div>
            <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 28, color: "#7a5527" }}>sin bancos en medio</div>
          </Papiro>
        </Aparece>
      </Stage>
    );
  }
  if (frame < b3.at) {
    return (
      <Stage gap={36}>
        <Words text="El *hash*: una huella de cualquier texto" size={60} accent={C.green} delay={b2.at} />
        <Hash at={b2.at + 20} dur={b2.frames} />
      </Stage>
    );
  }
  if (frame < b4.at) {
    const s = (frame - b3.at) / 30;
    const dur = b3.frames / 30;
    const tEdita = dur * 0.45;
    const flash = s > tEdita ? Math.max(0, 1 - (s - tEdita) * 1.5) : 0;
    const pRoto = Math.max(0, Math.min(1, (s - tEdita - 0.3) / (dur * 0.3)));
    const cam = camaraEn(
      [
        [0, { pos: [-4.6, 1.8, 4.6], mira: [-1.5, 0.6, 0], fov: 40 }],
        [dur * 0.4, { pos: [-1.2, 1.9, 5.2], mira: [-0.6, 0.6, 0], fov: 42 }],
        [dur, { pos: [1.6, 2.4, 6.6], mira: [0.6, 0.5, 0], fov: 44 }],
      ],
      s,
    );
    return (
      <>
        <Lienzo cam={cam} fondo="#0b0f1c" ambiente={0.7} luz={{ pos: [2, 6, 5], intensidad: 2.2, color: "#fff0d0" }}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <planeGeometry args={[30, 30]} />
            <meshStandardMaterial color="#141a2b" roughness={0.95} />
          </mesh>
          <CadenaBloques n={6} roto={2} pRoto={pRoto} flash={flash} aparece={Math.min(1, s / 2)} />
        </Lienzo>
        <div style={{ position: "absolute", left: 70, top: 110, display: "flex", flexDirection: "column", gap: 14, maxWidth: 760 }}>
          <div style={{ background: "#0b1020dd", borderRadius: 20, padding: "16px 26px", border: `3px solid ${SEPIA}88` }}>
            <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.ink }}>Blockchain</div>
            <div style={{ fontFamily: MONO, fontSize: 26, color: SEPIA }}>cada bloque guarda la huella del anterior</div>
          </div>
          {s > tEdita && (
            <div style={{ background: "#0b1020ee", borderRadius: 18, padding: "14px 22px", border: `3px solid ${C.coral}88` }}>
              <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 28, color: C.coral }}>se edita el bloque 3 → la cadena se rompe</div>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 26, color: C.ink, lineHeight: 1.3 }}>para hacer trampa: rehacer todo… en miles de copias a la vez</div>
            </div>
          )}
        </div>
        <Nota>Animación simplificada</Nota>
      </>
    );
  }
  if (frame < b5.at) {
    return (
      <>
        <Fondo src={R("mineria")} at={b4.at} dur={b4.frames} oscuro={0.55} />
        <Stage gap={30}>
          <Words text="El costo: *energía*" size={90} accent={C.coral} delay={b4.at} />
          <Aparece at={b4.at + b4.frames * 0.25}>
            <Chip bg={`${C.coral}cc`} color={C.ink} size={32}>
              minería: millones de máquinas adivinando números
            </Chip>
          </Aparece>
          <Aparece at={b4.at + b4.frames * 0.6}>
            <Card accent={C.yellow} style={{ padding: "16px 28px", textAlign: "center", background: "#0b1020ee" }}>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 38, color: C.yellow }}>⚡ tanta electricidad al año como un país entero</div>
              <div style={{ fontFamily: MONO, fontSize: 20, color: C.dim, marginTop: 6 }}>Fuente: Índice de Consumo Eléctrico de Bitcoin, Universidad de Cambridge</div>
            </Card>
          </Aparece>
        </Stage>
      </>
    );
  }
  // NFTs: certificado → imagen + gráfica de burbuja
  const pG = p0(frame, b5.at + b5.frames * 0.35, b5.frames * 0.4);
  const pts: [number, number][] = [
    [0, 260],
    [80, 255],
    [160, 240],
    [240, 170],
    [300, 60],
    [340, 30],
    [380, 90],
    [430, 200],
    [490, 245],
    [560, 258],
  ];
  const n = Math.max(2, Math.ceil(pts.length * pG));
  return (
    <Stage direction="row" gap={60}>
      <Col gap={20} align="center">
        <Words text="*NFTs*" size={96} accent={C.purple} delay={b5.at} />
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <Aparece at={b5.at + 15}>
            <Papiro style={{ width: 260, padding: "16px 18px" }}>
              <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 22 }}>CERTIFICADO</div>
              <div style={{ fontFamily: MONO, fontSize: 18 }}>dueño: 0x7f…a3</div>
              <div style={{ fontFamily: MONO, fontSize: 18 }}>apunta a: imagen.png</div>
            </Papiro>
          </Aparece>
          <Aparece at={b5.at + 30}>
            <div style={{ fontSize: 50, color: SEPIA }}>→</div>
          </Aparece>
          <Aparece at={b5.at + 40}>
            <svg width={200} height={200} viewBox="0 0 200 200">
              <rect width={200} height={200} rx={16} fill="#2a3352" />
              <circle cx={100} cy={110} r={60} fill="#b07a4a" />
              <circle cx={45} cy={90} r={22} fill="#b07a4a" />
              <circle cx={155} cy={90} r={22} fill="#b07a4a" />
              <ellipse cx={100} cy={128} rx={38} ry={28} fill="#e2c29a" />
              <circle cx={80} cy={100} r={7} fill={TINTA} />
              <circle cx={120} cy={100} r={7} fill={TINTA} />
            </svg>
          </Aparece>
        </div>
        <Aparece at={b5.at + b5.frames * 0.75}>
          <Sticker bg={C.yellow} size={34}>
            el NFT es el recibo, no la imagen
          </Sticker>
        </Aparece>
      </Col>
      <svg width={800} height={450} viewBox="-30 -20 640 360">
        <line x1={0} y1={280} x2={580} y2={280} stroke={C.dim} strokeWidth={3} />
        <line x1={0} y1={0} x2={0} y2={280} stroke={C.dim} strokeWidth={3} />
        <text x={-6} y={-4} fontFamily={MONO} fontSize={20} fill={C.dim}>
          precio
        </text>
        {[
          ["2020", 80],
          ["2021", 300],
          ["2022", 490],
        ].map(([a, x]) => (
          <text key={a} x={x} y={308} textAnchor="middle" fontFamily={MONO} fontSize={22} fill={C.dim}>
            {a}
          </text>
        ))}
        <polyline points={pts.slice(0, n).map(([x, y]) => `${x},${y}`).join(" ")} fill="none" stroke={C.purple} strokeWidth={7} strokeLinejoin="round" />
        <text x={290} y={338} textAnchor="middle" fontFamily={MONO} fontSize={18} fill={C.dim}>
          Ejemplo simplificado
        </text>
      </svg>
    </Stage>
  );
};

// ───────────────────────── Mito, hoy, plus, quiz ─────────────────────────

const Mito: React.FC<EscenaProps> = ({ lineas }) => {
  const [x1, x2] = lineas;
  const frame = useCurrentFrame();
  const apps: [string, string, string][] = [
    ["🌐", "la Web", C.blue],
    ["✉️", "correo", C.yellow],
    ["🎮", "juegos", C.purple],
    ["📹", "videollamadas", C.green],
    ["💬", "chat", C.coral],
  ];
  return (
    <Stage gap={26}>
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <Sticker bg={C.coral} color={C.ink} size={40}>
          MITO
        </Sticker>
        <div style={{ position: "relative" }}>
          <Words text="«Internet y la Web son lo mismo»" size={52} delay={x1.at} />
          {frame >= x1.at + x1.frames * 0.3 && <div style={{ position: "absolute", left: -10, right: -10, top: "50%", height: 8, background: C.coral, rotate: "-2deg" }} />}
        </div>
      </div>
      <div style={{ width: 1400, display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ display: "flex", justifyContent: "space-around", height: 150, alignItems: "flex-end" }}>
          {apps.map(([e, t, c], i) =>
            frame >= x2.at + 10 + i * 10 ? (
              <Aparece key={t} at={x2.at + 10 + i * 10}>
                <div style={{ textAlign: "center", padding: "10px 18px", borderRadius: 16, border: `4px solid ${c}`, background: i === 0 ? `${c}44` : `${c}18`, scale: i === 0 ? "1.12" : "1" }}>
                  <div style={{ fontSize: 50 }}>{e}</div>
                  <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 26, color: c }}>{t}</div>
                </div>
              </Aparece>
            ) : (
              <div key={t} style={{ width: 160 }} />
            ),
          )}
        </div>
        <Aparece at={x1.at + x1.frames * 0.4}>
          <div style={{ height: 120, borderRadius: 20, background: "repeating-linear-gradient(90deg, #2a3352 0 80px, #ffd16699 80px 120px, #2a3352 120px 200px)", backgroundSize: "200px 8px", backgroundRepeat: "repeat-x", backgroundPosition: "0 56px", backgroundColor: "#2a3352", display: "flex", alignItems: "center", justifyContent: "center", border: "4px solid #ffffff33" }}>
            <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 40, color: C.ink, background: "#2a3352", padding: "0 20px" }}>
              INTERNET · cables, routers y TCP/IP · 1969–1983
            </div>
          </div>
        </Aparece>
      </div>
      {frame >= x2.at + x2.frames * 0.55 && (
        <Aparece at={x2.at + x2.frames * 0.55}>
          <Card accent={C.green} style={{ padding: "14px 30px" }}>
            <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.ink }}>
              Internet = las <span style={{ color: C.yellow }}>carreteras</span> · la Web = uno de los <span style={{ color: C.blue }}>vehículos</span>
            </div>
          </Card>
        </Aparece>
      )}
    </Stage>
  );
};

const Hoy: React.FC<EscenaProps> = ({ lineas }) => {
  const [h1] = lineas;
  const frame = useCurrentFrame();
  const items: [string, string, number, number][] = [
    ["📦 paquetes", "cada foto viaja partida", -560, -150],
    ["✉️ TCP/IP", "los sobres de cada app", 560, -150],
    ["☁️ la nube", "tus respaldos", -560, 170],
    ["⌚ IoT", "tu reloj, tu foco", 560, 170],
  ];
  return (
    <Stage gap={20}>
      <div style={{ position: "relative", width: 1600, height: 640 }}>
        <div style={{ position: "absolute", left: 800, top: 40, translate: "-50% 0" }}>
          <Words text="¿Qué queda *hoy*?" size={60} accent={SEPIA} delay={h1.at} />
        </div>
        <div style={{ position: "absolute", left: 800, top: 360, translate: "-50% -50%", width: 150, height: 250, borderRadius: 28, border: `6px solid ${C.ink}`, background: "#0b1020" }}>
          <div style={{ width: 50, height: 8, borderRadius: 4, background: C.ink, margin: "12px auto" }} />
        </div>
        {items.map(([a, b, dx, dy], i) => (
          <Aparece key={a} at={h1.at + 15 + (i * h1.frames * 0.6) / 4}>
            <div style={{ position: "absolute", left: 800 + dx, top: 360 + dy, translate: "-50% -50%", textAlign: "center", width: 440 }}>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.ink }}>{a}</div>
              <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 28, color: C.dim }}>{b}</div>
            </div>
          </Aparece>
        ))}
        {frame >= h1.at + h1.frames * 0.75 && (
          <div style={{ position: "absolute", left: 800, top: 540, translate: "-50% 0" }}>
            <Aparece at={h1.at + h1.frames * 0.75}>
              <Chip bg={C.yellow} color={C.bg} size={32}>
                todo empezó con «LO»
              </Chip>
            </Aparece>
          </div>
        )}
      </div>
    </Stage>
  );
};

const Plus: React.FC<EscenaProps> = ({ lineas }) => {
  const [d1, d2] = lineas;
  const frame = useCurrentFrame();
  if (frame < d2.at) {
    const t = (frame - d1.at) / 30;
    return (
      <Stage gap={26}>
        <Chip bg={C.purple} color={C.bg} size={28}>
          PLUS · CIENCIA DE DATOS
        </Chip>
        <Words text="Las fuentes de datos *más grandes* de la historia" size={56} accent={C.purple} delay={d1.at} />
        <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
          <Col gap={30}>
            <Chip bg={`${C.blue}33`} color={C.ink} size={32}>
              🌐 la Web: clics, búsquedas, páginas
            </Chip>
            <Chip bg={`${C.green}33`} color={C.ink} size={32}>
              📡 el IoT: sensores cada segundo
            </Chip>
          </Col>
          <div style={{ fontSize: 60, color: SEPIA }}>→</div>
          <div style={{ border: `3px solid ${C.purple}`, borderRadius: 12, overflow: "hidden" }}>
            {Array.from({ length: 6 }).map((_, i) => {
              const vis = t * 2.2 > i;
              return (
                <div key={i} style={{ display: "flex", fontFamily: MONO, fontSize: 24, color: C.ink, background: i === 0 ? `${C.purple}55` : i % 2 ? "#0b1020" : "#121a33", opacity: i === 0 || vis ? 1 : 0 }}>
                  {(i === 0 ? ["hora", "sensor", "temp."] : [`12:0${i}`, `s-${(i * 7) % 10}`, `${(21 + ((i * 13) % 7) / 2).toFixed(1)}`]).map((c, j) => (
                    <div key={j} style={{ width: 130, padding: "6px 10px" }}>
                      {c}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
        <Aparece at={d1.at + d1.frames * 0.6}>
          <Sticker bg={C.yellow} size={32}>
            los datos ya no se capturan a mano: llegan solos
          </Sticker>
        </Aparece>
      </Stage>
    );
  }
  return (
    <Stage gap={26}>
      <Chip bg={C.purple} color={C.bg} size={28}>
        PLUS · CIENCIA DE DATOS
      </Chip>
      <Editor
        titulo="Python · pandas"
        lineas={["import pandas as pd", "url = \"https://ejemplo.org/sensores.csv\"", "df = pd.read_csv(url)", "df[\"temperatura\"].mean()"]}
        at={d2.at}
        color={C.green}
        ancho={1000}
        size={34}
      />
      <div style={{ fontFamily: MONO, fontSize: 22, color: C.dim }}>Ejemplo simplificado · la dirección es de ejemplo</div>
    </Stage>
  );
};

const Quiz: React.FC<EscenaProps> = ({ lineas }) => {
  const [w1, w2] = lineas;
  return (
    <RetoResumen
      etiqueta="QUIZ"
      atReto={w1.at}
      atResumen={w2.at}
      durResumen={w2.frames - 20}
      reto={
        <Card accent={C.yellow} style={{ padding: "26px 44px", maxWidth: 1150, textAlign: "center" }}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 44, color: C.ink, lineHeight: 1.25 }}>
            Mandas un correo desde la <span style={{ color: C.yellow }}>app de correo</span> de tu celular, sin abrir el navegador.
          </div>
          <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 40, color: C.yellow, marginTop: 12 }}>¿Usaste Internet, la Web, o las dos?</div>
        </Card>
      }
      ideas={["ARPANET (1969) partió los mensajes en paquetes; TCP/IP (1983) fue el idioma común", "Sobre esa red: la Web (1991), la nube, el IoT y la economía digital", "Blockchain: huellas encadenadas, con costo de energía y burbujas"]}
    />
  );
};

export const H07 = leerGuion(guion);

export const H07Internet: React.FC = () => (
  <VideoLargo
    guion={H07}
    escenas={{
      gancho: Gancho,
      serie: () => <SerieHistoria n={7} unidad="PUA · Unidad III · temas 3.2 y 3.6" />,
      recuerda: RecuerdaEsc,
      arpanet: Arpanet,
      tcpip: TcpIp,
      web: Web,
      nube: Nube,
      blockchain: Blockchain,
      mito: Mito,
      hoy: Hoy,
      plus: Plus,
      reto: Quiz,
      cierre: (p) => <CierreCurso {...p} n={8} titulo="IA y *Ciencia de Datos*" sub="bases de datos, inteligencia artificial y el final de la serie" />,
    }}
  />
);
