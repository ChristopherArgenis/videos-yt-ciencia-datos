import React from "react";
import { useCurrentFrame } from "remotion";
import { Card, Split, Stage, Sticker, Words } from "../kit/kit";
import { leerGuion, VideoLargo, type EscenaProps } from "../kit/largo";
import { Aparece, Chip, Codigo, useP } from "../kit/futbol";
import { CierreCurso, COL, Formula, Nota, Recuerda, RetoResumen } from "../kit/curso";
import { Col, Epoca, Papiro, Persona, SEPIA, SerieHistoria, TINTA, Varillas } from "../kit/historia";
import { Lienzo } from "../kit/three/Lienzo";
import { camaraEn } from "../kit/three/Camara";
import { TableroChino } from "../kit/three/Historia3D";
import { C, FONT, MONO } from "../kit/theme";
import guion from "../guiones/h02-algoritmos.json";

// Historia de la Computación #2 · Los primeros algoritmos (PUA Unidad I: 1.3–1.6).
// Un solo momento 3D: el tablero chino de varillas.

const Gancho: React.FC<EscenaProps> = ({ lineas }) => {
  const [g1, g2, g3] = lineas;
  const frame = useCurrentFrame();
  const pasos = [
    { t: "al-Juarismi", s: "Bagdad · ~820", c: SEPIA },
    { t: "Algoritmi", s: "latín · s. XII", c: C.yellow },
    { t: "algoritmo", s: "hoy", c: C.blue },
  ];
  if (frame < g3.at) {
    const usos = ["recomendaciones", "fotos ordenadas", "rutas", "búsquedas"];
    return (
      <Stage gap={36}>
        <Words text="ALGORITMO" size={150} accent={SEPIA} delay={g1.at} />
        <div style={{ display: "flex", gap: 18 }}>
          {usos.map((u, i) => (
            <Aparece key={u} at={g1.at + 30 + i * 12}>
              <Chip bg={`${C.blue}33`} color={C.ink} size={30}>
                {u}
              </Chip>
            </Aparece>
          ))}
        </div>
        {frame >= g2.at && (
          <Aparece at={g2.at}>
            <Sticker bg={C.yellow} size={40}>
              …es el nombre de una persona
            </Sticker>
          </Aparece>
        )}
      </Stage>
    );
  }
  return (
    <Stage gap={40}>
      <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
        {pasos.map((p, i) => (
          <React.Fragment key={p.t}>
            <Aparece at={g3.at + i * g3.frames * 0.28}>
              <Card accent={p.c} style={{ textAlign: "center", padding: "22px 34px" }}>
                <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 60, color: C.ink }}>{p.t}</div>
                <div style={{ fontFamily: MONO, fontSize: 28, color: p.c }}>{p.s}</div>
              </Card>
            </Aparece>
            {i < 2 && (
              <Aparece at={g3.at + i * g3.frames * 0.28 + 15}>
                <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 70, color: SEPIA }}>→</span>
              </Aparece>
            )}
          </React.Fragment>
        ))}
      </div>
    </Stage>
  );
};

const RecuerdaEsc: React.FC<EscenaProps> = ({ lineas }) => {
  const [r1, r2] = lineas;
  const filas = [
    [1, 7, true],
    [2, 14, true],
    [4, 28, false],
    [8, 56, true],
  ] as const;
  return (
    <Recuerda
      at={r1.at}
      etiqueta="RESPUESTA DEL QUIZ"
      idea={<>Computar = transformar símbolos con reglas</>}
      atReto={r2.at}
      reto={
        <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {filas.map(([n, v, ok]) => (
              <div key={n} style={{ display: "flex", gap: 26, fontFamily: MONO, fontWeight: 700, fontSize: 40, color: ok ? C.yellow : C.dim }}>
                <span style={{ width: 40 }}>{ok ? "✓" : ""}</span>
                <span style={{ width: 50 }}>{n}</span>
                <span>{v}</span>
              </div>
            ))}
          </div>
          <Formula tex={"7 + 14 + 56 = \\der{77}"} size={60} />
        </div>
      }
    />
  );
};

/** Del trazo brahmi al número de hoy (2 y 3): reconstrucción estilizada. */
const Evolucion: React.FC<{ at: number; dur: number }> = ({ at, dur }) => {
  const frame = useCurrentFrame();
  const p1 = useP(at + dur * 0.25, at + dur * 0.5);
  const p2 = useP(at + dur * 0.55, at + dur * 0.8);
  const fila = (n: 2 | 3) => {
    const ys = n === 2 ? [30, 70] : [22, 50, 78];
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
        <svg width={120} height={100} viewBox="0 0 120 100">
          {ys.map((y) => (
            <line key={y} x1={20} y1={y} x2={100} y2={y} stroke={SEPIA} strokeWidth={10} strokeLinecap="round" />
          ))}
        </svg>
        <span style={{ fontFamily: FONT, fontSize: 50, color: C.dim }}>→</span>
        <svg width={120} height={100} viewBox="0 0 120 100" style={{ opacity: frame >= at + dur * 0.25 ? 1 : 0 }}>
          {n === 2 ? (
            <path d="M 22 30 L 98 30 Q 70 50 30 70 L 100 70" fill="none" stroke={SEPIA} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p1} />
          ) : (
            <path d="M 22 22 L 96 22 Q 60 36 40 50 L 90 50 Q 60 66 28 78 L 98 78" fill="none" stroke={SEPIA} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p1} />
          )}
        </svg>
        <span style={{ fontFamily: FONT, fontSize: 50, color: C.dim }}>→</span>
        <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 110, color: C.ink, opacity: p2, width: 90 }}>{n}</span>
      </div>
    );
  };
  return (
    <Col gap={10}>
      <div style={{ display: "flex", gap: 40, fontFamily: MONO, fontSize: 24, color: C.dim, marginLeft: 6 }}>
        <span style={{ width: 120 }}>brahmi</span>
        <span style={{ width: 60 }} />
        <span style={{ width: 120 }}>cursiva</span>
        <span style={{ width: 60 }} />
        <span>hoy</span>
      </div>
      {fila(2)}
      {fila(3)}
    </Col>
  );
};

const India: React.FC<EscenaProps> = ({ lineas }) => {
  const [n1, n2, n3, n4] = lineas;
  const frame = useCurrentFrame();
  const epoca = <Epoca at={n1.at}>s. III a.C.–628 · India</Epoca>;
  if (frame < n3.at) {
    return (
      <Split
        ratio={0.5}
        left={
          <>
            {epoca}
            <Words text="India: los *9 símbolos*" size={64} align="left" accent={SEPIA} delay={n1.at} />
            <Evolucion at={n1.at + 30} dur={n1.frames - 30} />
            <Nota>Reconstrucción estilizada: los trazos de 2 y 3 se unieron al escribir rápido</Nota>
          </>
        }
        right={
          frame >= n2.at ? (
            <Col>
              <Aparece at={n2.at}>
                <div style={{ display: "flex", gap: 30, alignItems: "center" }}>
                  <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 150, color: C.yellow, textShadow: `0 0 50px ${C.yellow}88` }}>0</div>
                  <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 38, color: C.ink, lineHeight: 1.3 }}>
                    no solo un hueco:
                    <br />
                    <span style={{ color: C.yellow }}>un número</span>
                  </div>
                </div>
              </Aparece>
              <Aparece at={n2.at + n2.frames * 0.5}>
                <div style={{ display: "flex", gap: 14 }}>
                  {["sumar", "restar", "multiplicar"].map((t) => (
                    <Chip key={t} bg={SEPIA} color={C.bg} size={30}>
                      {t}
                    </Chip>
                  ))}
                </div>
              </Aparece>
            </Col>
          ) : null
        }
      />
    );
  }
  const reglas = ["a + 0 = a", "a - 0 = a", "a \\times 0 = 0"];
  return (
    <Split
      ratio={0.46}
      left={
        <>
          {epoca}
          <Persona nombre="Brahmagupta" datos="628 · India · astrónomo" at={n3.at} />
          <Aparece at={n3.at + 30}>
            <Papiro style={{ width: 520 }}>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 32 }}>Brahmasphutasiddhanta</div>
              <div style={{ fontFamily: MONO, fontSize: 24 }}>las reglas del cero</div>
            </Papiro>
          </Aparece>
        </>
      }
      right={
        <Col gap={20}>
          {reglas.map((r, i) => (
            <Aparece key={r} at={n3.at + 30 + i * (n3.frames * 0.22)}>
              <Formula tex={r} size={66} />
            </Aparece>
          ))}
          {frame >= n4.at && (
            <Aparece at={n4.at + n4.frames * 0.2}>
              <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
                <div style={{ position: "relative" }}>
                  <Formula tex={"0 \\div 0 = 0"} size={66} color={C.coral} />
                  {frame >= n4.at + n4.frames * 0.4 && <div style={{ position: "absolute", left: -10, right: -10, top: "50%", height: 8, background: C.coral, rotate: "-6deg" }} />}
                </div>
                {frame >= n4.at + n4.frames * 0.45 && (
                  <Aparece at={n4.at + n4.frames * 0.45}>
                    <Chip bg={C.yellow} size={28}>
                      hoy: no está definido
                    </Chip>
                  </Aparece>
                )}
              </div>
            </Aparece>
          )}
        </Col>
      }
    />
  );
};

// Nueve Capítulos, cap. 8, problema 1: columnas de derecha a izquierda.
const COLUMNAS = [
  [3, 2, 1, 39],
  [2, 3, 1, 34],
  [1, 2, 3, 26],
];

const China: React.FC<EscenaProps> = ({ lineas }) => {
  const [c1, c2, c3, c4] = lineas;
  const frame = useCurrentFrame();
  const epoca = <Epoca at={c1.at}>s. I · China</Epoca>;
  if (frame >= c3.at && frame < c4.at) {
    const s = (frame - c3.at) / 30;
    const cam = camaraEn(
      [
        [0, { pos: [0.4, 6.2, 4.6], mira: [0, 0, 0.2], fov: 34 }],
        [10, { pos: [-1.2, 4.6, 4.4], mira: [0.1, 0, 0.3], fov: 32 }],
      ],
      s,
    );
    return (
      <>
        <Lienzo cam={cam} fondo="#140f09" ambiente={0.7} luz={{ pos: [-2, 6, 3], intensidad: 2.6 }}>
          <TableroChino s={s - 0.4} columnas={COLUMNAS} />
        </Lienzo>
        <div style={{ position: "absolute", left: 70, top: 120, display: "flex", flexDirection: "column", gap: 16 }}>
          <Aparece at={c3.at + 10}>
            <div style={{ background: "#0b1020dd", borderRadius: 20, padding: "16px 26px", border: `3px solid ${SEPIA}88` }}>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 40, color: C.ink }}>Nueve Capítulos · cap. 8, problema 1</div>
              <div style={{ fontFamily: MONO, fontSize: 26, color: SEPIA }}>tres tipos de grano · tres cosechas</div>
            </div>
          </Aparece>
        </div>
        <div style={{ position: "absolute", right: 70, top: 120 }}>
          <Aparece at={c3.at + c3.frames * 0.45}>
            <div style={{ background: "#0b1020dd", borderRadius: 20, padding: "14px 24px", border: `3px solid ${C.blue}88` }}>
              <Formula tex={"\\begin{aligned} 3x + 2y + z &= 39 \\\\ 2x + 3y + z &= 34 \\\\ x + 2y + 3z &= 26 \\end{aligned}"} size={40} />
            </div>
          </Aparece>
        </div>
        <Nota>Reconstrucción animada · cada columna es una ecuación</Nota>
      </>
    );
  }
  if (frame >= c4.at) {
    // Eliminación por columnas (2D)
    const pasos = [
      { tex: "\\begin{bmatrix} 1 & 2 & 3 \\\\ 2 & 3 & 2 \\\\ 3 & 1 & 1 \\\\ 26 & 34 & 39 \\end{bmatrix}", nota: "columnas de derecha a izquierda" },
      { tex: "\\text{resta columnas} \\;\\to\\; \\text{despeja}", nota: "lo que hoy es eliminación de Gauss" },
      { tex: "x = 9\\tfrac{1}{4},\\quad y = 4\\tfrac{1}{4},\\quad z = 2\\tfrac{3}{4}", nota: "dou de grano por atado" },
    ];
    return (
      <Stage gap={30}>
        {epoca}
        <Words text="Restar columnas hasta *despejar*" size={60} accent={SEPIA} delay={c4.at} />
        <div style={{ display: "flex", gap: 40, alignItems: "center" }}>
          {pasos.map((p, i) => (
            <Aparece key={i} at={c4.at + 20 + i * c4.frames * 0.27}>
              <Card accent={i === 2 ? C.green : SEPIA} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, padding: "18px 24px" }}>
                <Formula tex={p.tex} size={i === 0 ? 40 : 40} color={i === 2 ? C.green : C.ink} />
                <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 24, color: C.dim }}>{p.nota}</div>
              </Card>
            </Aparece>
          ))}
        </div>
        {frame >= c4.at + c4.frames * 0.75 && (
          <Aparece at={c4.at + c4.frames * 0.75}>
            <Sticker bg={C.yellow} size={34}>
              ~1,800 años antes de Gauss
            </Sticker>
          </Aparece>
        )}
      </Stage>
    );
  }
  // c1, c2: numerales de varillas y colores
  return (
    <Split
      ratio={0.5}
      left={
        <>
          {epoca}
          <Words text="China: *varillas* de bambú" size={62} align="left" accent={SEPIA} delay={c1.at} />
          <Aparece at={c1.at + 30}>
            <div style={{ display: "flex", gap: 20 }}>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
                <div key={d} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                  <Varillas n={d} h={70} color={SEPIA} />
                  <span style={{ fontFamily: MONO, fontSize: 24, color: C.dim }}>{d}</span>
                </div>
              ))}
            </div>
          </Aparece>
          <Aparece at={c1.at + c1.frames * 0.55}>
            <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
              <Varillas n={6728} h={90} color={SEPIA} />
              <span style={{ fontFamily: MONO, fontWeight: 800, fontSize: 48, color: C.ink }}>= 6,728</span>
            </div>
          </Aparece>
          <Aparece at={c1.at + c1.frames * 0.7}>
            <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 28, color: C.dim }}>posiciones alternadas: vertical, horizontal, vertical…</div>
          </Aparece>
        </>
      }
      right={
        frame >= c2.at ? (
          <Col>
            <Aparece at={c2.at}>
              <div style={{ display: "flex", gap: 40 }}>
                <Card accent="#c8402e" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, padding: "20px 34px" }}>
                  <Varillas n={3} h={90} color="#e0533e" />
                  <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: "#e0533e" }}>rojas: +3</div>
                </Card>
                <Card accent={C.dim} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, padding: "20px 34px", background: "#e9e3d6" }}>
                  <Varillas n={2} h={90} color="#1b1b1b" />
                  <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: "#1b1b1b" }}>negras: −2</div>
                </Card>
              </div>
            </Aparece>
            <Aparece at={c2.at + c2.frames * 0.55}>
              <Sticker bg={C.yellow} size={32}>
                negativos, 1,000 años antes que Europa
              </Sticker>
            </Aparece>
          </Col>
        ) : null
      }
    />
  );
};

/** Completar el cuadrado de al-Juarismi: x² + 10x = 39. */
const Cuadrado: React.FC<{ at: number; atEsquina: number; atFin: number }> = ({ at, atEsquina, atFin }) => {
  const frame = useCurrentFrame();
  const u = 62; // píxeles por unidad (x = 3)
  const X = 3 * u;
  const F = 5 * u;
  const pR = useP(at + 20, at + 60);
  const pE = useP(atEsquina, atEsquina + 30);
  const lado = X + F;
  return (
    <svg width={lado + 140} height={lado + 120} viewBox={`-70 -40 ${lado + 140} ${lado + 120}`}>
      <rect x={0} y={0} width={X} height={X} fill={`${C.blue}55`} stroke={C.blue} strokeWidth={4} />
      <text x={X / 2} y={X / 2 + 12} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill={C.ink}>
        x²
      </text>
      <g opacity={pR}>
        <rect x={X} y={0} width={F} height={X} fill={`${C.yellow}44`} stroke={C.yellow} strokeWidth={4} />
        <text x={X + F / 2} y={X / 2 + 12} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={32} fill={C.ink}>
          5x
        </text>
        <rect x={0} y={X} width={X} height={F} fill={`${C.yellow}44`} stroke={C.yellow} strokeWidth={4} />
        <text x={X / 2} y={X + F / 2 + 12} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={32} fill={C.ink}>
          5x
        </text>
      </g>
      <rect x={X} y={X} width={F} height={F} fill={`${C.green}${pE > 0 ? "55" : "00"}`} stroke={C.green} strokeWidth={4} strokeDasharray={pE > 0.5 ? "0" : "12 10"} opacity={frame >= at + 60 ? 1 : 0} />
      {pE > 0 && (
        <text x={X + F / 2} y={X + F / 2 + 14} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill={C.ink} opacity={pE}>
          25
        </text>
      )}
      <text x={X / 2} y={-12} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} fill={C.blue}>
        x
      </text>
      <text x={X + F / 2} y={-12} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} fill={C.yellow} opacity={pR}>
        5
      </text>
      {frame >= atFin && (
        <g>
          <line x1={0} y1={lado + 30} x2={lado} y2={lado + 30} stroke={C.green} strokeWidth={4} />
          <text x={lado / 2} y={lado + 70} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={34} fill={C.green}>
            x + 5 = 8
          </text>
        </g>
      )}
    </svg>
  );
};

const Islam: React.FC<EscenaProps> = ({ lineas }) => {
  const [i1, i2, i3, i4] = lineas;
  const frame = useCurrentFrame();
  const epoca = <Epoca at={i1.at}>s. IX · Bagdad</Epoca>;
  if (frame < i3.at) {
    return (
      <Stage gap={34}>
        {epoca}
        {frame < i2.at ? (
          <>
            <Words text="La Casa de la *Sabiduría*" size={68} accent={SEPIA} delay={i1.at} />
            <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
              <Col gap={16} align="center">
                {["Grecia: Euclides, Aristóteles", "India: los números y el cero"].map((t, i) => (
                  <Aparece key={t} at={i1.at + 30 + i * 20}>
                    <Papiro rot={i ? 1 : -1} style={{ padding: "14px 24px", fontFamily: FONT, fontWeight: 800, fontSize: 32 }}>
                      {t}
                    </Papiro>
                  </Aparece>
                ))}
              </Col>
              <Aparece at={i1.at + 70}>
                <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 80, color: SEPIA }}>→</span>
              </Aparece>
              <Aparece at={i1.at + 85}>
                <Card accent={SEPIA} style={{ textAlign: "center", padding: "26px 40px" }}>
                  <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 46, color: C.ink }}>Bagdad</div>
                  <div style={{ fontFamily: MONO, fontSize: 28, color: SEPIA }}>se traducen al árabe</div>
                </Card>
              </Aparece>
            </div>
          </>
        ) : (
          <>
            <Persona nombre="Muhammad ibn Musa al-Juarismi" datos="~780–850 · Bagdad · matemático y astrónomo" at={i2.at} ancho={900} />
            <Aparece at={i2.at + i2.frames * 0.45}>
              <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
                <Papiro style={{ fontFamily: FONT, fontWeight: 900, fontSize: 56, padding: "16px 34px" }}>al-jabr</Papiro>
                <span style={{ fontFamily: MONO, fontSize: 30, color: C.dim }}>«restaurar»</span>
                <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 70, color: SEPIA }}>→</span>
                <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 80, color: C.ink }}>álgebra</span>
              </div>
            </Aparece>
          </>
        )}
      </Stage>
    );
  }
  return (
    <Split
      ratio={0.5}
      left={
        <>
          {epoca}
          <Cuadrado at={i3.at} atEsquina={i3.at + i3.frames * 0.7} atFin={i4.at + i4.frames * 0.3} />
          <Nota>Reconstrucción del método geométrico de al-Juarismi</Nota>
        </>
      }
      right={
        <Col gap={20}>
          <Aparece at={i3.at}>
            <Formula tex={"x^2 + 10x = 39"} size={64} />
          </Aparece>
          {frame >= i4.at && (
            <>
              <Aparece at={i4.at}>
                <Formula tex={"(x + 5)^2 = 39 + 25 = 64"} size={54} />
              </Aparece>
              <Aparece at={i4.at + i4.frames * 0.25}>
                <Formula tex={"x + 5 = 8 \\;\\Rightarrow\\; \\sal{x = 3}"} size={54} />
              </Aparece>
              <Aparece at={i4.at + i4.frames * 0.6}>
                <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                  <Papiro rot={-2} style={{ fontFamily: "serif", fontStyle: "italic", fontWeight: 700, fontSize: 46, padding: "10px 26px" }}>
                    Algoritmi de numero Indorum
                  </Papiro>
                </div>
              </Aparece>
            </>
          )}
        </Col>
      }
    />
  );
};

/** Rectángulo 48 × 18 llenado con cuadrados (Euclides geométrico). */
const Rectangulo: React.FC<{ at: number; dur: number }> = ({ at, dur }) => {
  const frame = useCurrentFrame();
  const u = 20;
  const cuadros = [
    { x: 0, y: 0, l: 18, c: C.blue },
    { x: 18, y: 0, l: 18, c: C.blue },
    { x: 36, y: 0, l: 12, c: C.yellow },
    { x: 36, y: 12, l: 6, c: C.green },
    { x: 42, y: 12, l: 6, c: C.green },
  ];
  return (
    <svg width={48 * u + 20} height={18 * u + 60} viewBox={`-10 -10 ${48 * u + 20} ${18 * u + 60}`}>
      <rect x={0} y={0} width={48 * u} height={18 * u} fill="none" stroke={C.dim} strokeWidth={4} />
      {cuadros.map((q, i) => {
        const on = frame >= at + (i * dur) / cuadros.length;
        return on ? (
          <g key={i}>
            <rect x={q.x * u} y={q.y * u} width={q.l * u} height={q.l * u} fill={`${q.c}44`} stroke={q.c} strokeWidth={4} />
            <text x={(q.x + q.l / 2) * u} y={(q.y + q.l / 2) * u + 12} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={q.l > 10 ? 36 : 26} fill={C.ink}>
              {q.l}
            </text>
          </g>
        ) : null;
      })}
      <text x={24 * u} y={18 * u + 42} textAnchor="middle" fontFamily={MONO} fontSize={28} fill={C.dim}>
        48 × 18
      </text>
    </svg>
  );
};

const Algoritmo: React.FC<EscenaProps> = ({ lineas }) => {
  const [a1, a2, a3, a4] = lineas;
  const frame = useCurrentFrame();
  if (frame < a2.at) {
    const partes = ["ENTRADA", "PASOS PRECISOS", "TERMINA", "SALIDA"];
    return (
      <Stage gap={40}>
        <Words text="¿Qué es un *algoritmo*?" size={76} accent={SEPIA} delay={a1.at} />
        <div style={{ display: "flex", gap: 22 }}>
          {partes.map((t, i) => (
            <Aparece key={t} at={a1.at + 25 + (i * a1.frames * 0.7) / 4}>
              <Card accent={C.green} style={{ display: "flex", alignItems: "center", gap: 14, padding: "20px 26px" }}>
                <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 40, color: C.green }}>✓</span>
                <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.ink }}>{t}</span>
              </Card>
            </Aparece>
          ))}
        </div>
        <Aparece at={a1.at + a1.frames * 0.8}>
          <Chip bg={C.yellow} size={30}>
            sin adivinar nada
          </Chip>
        </Aparece>
      </Stage>
    );
  }
  const div = [
    ["48 = 2 \\cdot 18 + \\der{12}", a3.at + 10],
    ["18 = 1 \\cdot 12 + \\der{6}", a3.at + a3.frames * 0.35],
    ["12 = 2 \\cdot 6 + \\der{0}", a3.at + a3.frames * 0.6],
  ] as const;
  return (
    <Stage gap={26}>
      <Epoca at={a2.at}>~300 a.C. · Grecia</Epoca>
      <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
        <Persona nombre="Euclides" datos="Elementos · ~300 a.C. · Alejandría" at={a2.at} ancho={520} />
        <Aparece at={a2.at + 30}>
          <Formula tex={"\\text{MCD}(48, 18) = \\;?"} size={56} />
        </Aparece>
      </div>
      {frame >= a3.at && (
        <div style={{ display: "flex", gap: 60, alignItems: "center" }}>
          <Col gap={10}>
            {div.map(([t, at]) => (
              <Aparece key={t} at={at}>
                <Formula tex={t} size={48} />
              </Aparece>
            ))}
            <Aparece at={a3.at + a3.frames * 0.82}>
              <Formula tex={"\\text{MCD} = \\sal{6}"} size={56} />
            </Aparece>
          </Col>
          {frame >= a4.at && <Rectangulo at={a4.at + 10} dur={a4.frames * 0.6} />}
        </div>
      )}
    </Stage>
  );
};

const Logica: React.FC<EscenaProps> = ({ lineas }) => {
  const [l1, l2, l3] = lineas;
  const frame = useCurrentFrame();
  const letras = frame >= l2.at + l2.frames * 0.25;
  const filas = letras
    ? ["Todos los A son B", "x es A", "⇒ x es B"]
    : ["Todos los humanos son mortales", "Sócrates es humano", "⇒ Sócrates es mortal"];
  if (frame >= l3.at) {
    const tabla = [
      ["V", "V", "V"],
      ["V", "F", "F"],
      ["F", "V", "?"],
      ["F", "F", "?"],
    ];
    return (
      <Stage gap={30}>
        <Epoca at={l3.at}>s. III a.C. · estoicos</Epoca>
        <Words text="SI llueve, *ENTONCES* el piso se moja" size={56} accent={SEPIA} delay={l3.at} />
        <Aparece at={l3.at + l3.frames * 0.35}>
          <Card accent={C.blue} style={{ padding: "14px 30px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 160px)", gap: 6, fontFamily: MONO, fontWeight: 800, fontSize: 36, textAlign: "center" }}>
              {["p", "q", "p y q"].map((h) => (
                <div key={h} style={{ color: C.blue }}>
                  {h}
                </div>
              ))}
              {tabla.flat().map((v, i) => (
                <div key={i} style={{ color: v === "V" ? C.green : v === "F" ? C.coral : C.dim }}>
                  {v}
                </div>
              ))}
            </div>
          </Card>
        </Aparece>
        <Aparece at={l3.at + l3.frames * 0.65}>
          <Sticker bg={C.blue} color={C.ink} size={30}>
            continuará en el episodio 4
          </Sticker>
        </Aparece>
      </Stage>
    );
  }
  return (
    <Stage gap={30}>
      <Epoca at={l1.at}>s. IV a.C. · Grecia</Epoca>
      <Persona nombre="Aristóteles" datos="s. IV a.C. · el silogismo" at={l1.at} />
      <Papiro style={{ minWidth: 900, padding: "26px 44px" }}>
        {filas.map((t, i) => (
          <Aparece key={t} at={letras ? l2.at + l2.frames * 0.25 : l1.at + 30 + i * l1.frames * 0.22}>
            <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 48, color: i === 2 ? "#b4451f" : TINTA, padding: "4px 0" }}>{t}</div>
          </Aparece>
        ))}
      </Papiro>
      {letras && (
        <Aparece at={l2.at + l2.frames * 0.45}>
          <Sticker bg={C.yellow} size={32}>
            lo que importa es la forma
          </Sticker>
        </Aparece>
      )}
    </Stage>
  );
};

const Mito: React.FC<EscenaProps> = ({ lineas }) => {
  const [x1, x2] = lineas;
  const frame = useCurrentFrame();
  const ruta = [
    ["India", "s. VI"],
    ["Bagdad", "s. IX"],
    ["Europa", "1202 · Fibonacci"],
  ];
  return (
    <Stage gap={36}>
      <Sticker bg={C.coral} color={C.ink} size={44}>
        MITO
      </Sticker>
      <div style={{ position: "relative" }}>
        <Words text="«Los números arábigos son árabes»" size={60} delay={x1.at} />
        {frame >= x1.at + x1.frames * 0.3 && <div style={{ position: "absolute", left: -10, right: -10, top: "50%", height: 8, background: C.coral, rotate: "-2deg" }} />}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        {ruta.map(([a, b], i) => (
          <React.Fragment key={a}>
            <Aparece at={x1.at + x1.frames * 0.45 + i * 20}>
              <Card accent={SEPIA} style={{ textAlign: "center", padding: "16px 30px" }}>
                <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 44, color: C.ink }}>{a}</div>
                <div style={{ fontFamily: MONO, fontSize: 26, color: SEPIA }}>{b}</div>
              </Card>
            </Aparece>
            {i < 2 && (
              <Aparece at={x1.at + x1.frames * 0.45 + i * 20 + 10}>
                <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 60, color: SEPIA }}>→</span>
              </Aparece>
            )}
          </React.Fragment>
        ))}
      </div>
      {frame >= x2.at && (
        <Aparece at={x2.at}>
          <Chip bg={C.yellow} size={32}>
            en árabe: «números indios»
          </Chip>
        </Aparece>
      )}
    </Stage>
  );
};

const Hoy: React.FC<EscenaProps> = ({ lineas }) => {
  const [h1] = lineas;
  const items: [string, string, string][] = [
    ["0", "en cada número", "India"],
    ["álgebra", "y algoritmo", "Bagdad"],
    ["MCD", "criptografía de tu celular", "Euclides"],
    ["si… entonces", "en cada programa", "lógica griega"],
  ];
  return (
    <Stage gap={36}>
      <Words text="¿Qué queda *hoy*?" size={72} accent={SEPIA} delay={h1.at} />
      <div style={{ display: "flex", gap: 24 }}>
        {items.map(([a, b, c], i) => (
          <Aparece key={a} at={h1.at + 15 + (i * h1.frames * 0.8) / 4}>
            <Card accent={SEPIA} style={{ width: 380, textAlign: "center", padding: "26px 16px" }}>
              <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 50, color: C.ink }}>{a}</div>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 28, color: SEPIA, marginTop: 6 }}>{b}</div>
              <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 24, color: C.dim }}>{c}</div>
            </Card>
          </Aparece>
        ))}
      </div>
    </Stage>
  );
};

const Plus: React.FC<EscenaProps> = ({ lineas }) => {
  const [p1, p2, p3] = lineas;
  const frame = useCurrentFrame();
  return (
    <Stage gap={26}>
      <Chip bg={C.purple} color={C.bg} size={28}>
        PLUS · CIENCIA DE DATOS
      </Chip>
      <Words text="Un *plus*: regresión = sistema de ecuaciones" size={54} accent={C.purple} delay={p1.at} />
      {frame < p2.at ? (
        <Aparece at={p1.at + 30}>
          <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
            <Formula tex={"\\begin{bmatrix} 3 & 2 & 1 \\\\ 2 & 3 & 1 \\\\ 1 & 2 & 3 \\end{bmatrix} \\begin{bmatrix} x \\\\ y \\\\ z \\end{bmatrix} = \\begin{bmatrix} 39 \\\\ 34 \\\\ 26 \\end{bmatrix}"} size={50} />
            <Chip bg={`${C.purple}33`} color={C.ink} size={28}>
              el tablero chino, hecho matriz
            </Chip>
          </div>
        </Aparece>
      ) : (
        <div style={{ width: 1240, background: "#060a16", border: `3px solid ${C.dim}44`, borderRadius: 24, padding: "22px 30px 28px" }}>
          <div style={{ display: "flex", gap: 10, marginBottom: 18 }}>
            {[C.coral, C.yellow, C.green].map((c) => (
              <div key={c} style={{ width: 18, height: 18, borderRadius: 9, background: c }} />
            ))}
            <span style={{ fontFamily: MONO, fontSize: 22, color: C.dim, marginLeft: 12 }}>python · numpy</span>
          </div>
          <Codigo at={p2.at} texto="import numpy as np" dur={16} />
          <Codigo at={p2.at + 18} texto="A = [[3, 2, 1], [2, 3, 1], [1, 2, 3]]" dur={24} />
          <Codigo at={p3.at} texto="np.linalg.solve(A, [39, 34, 26])" dur={22} />
          <Aparece at={p3.at + 28}>
            <div style={{ fontFamily: MONO, fontSize: 32, color: COL.salida, height: 50 }}>array([9.25, 4.25, 2.75])</div>
          </Aparece>
        </div>
      )}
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
        <Papiro style={{ textAlign: "center", padding: "30px 60px" }}>
          <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 84 }}>MCD(21, 14)</div>
          <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 40, marginTop: 10 }}>con el algoritmo de Euclides</div>
        </Papiro>
      }
      ideas={["India: el cero como número · China: negativos y eliminación", "Bagdad: el álgebra y la palabra algoritmo", "Algoritmo: pasos precisos que terminan · lógica: razonar con la forma"]}
    />
  );
};

export const H02 = leerGuion(guion);

export const H02Algoritmos: React.FC = () => (
  <VideoLargo
    guion={H02}
    escenas={{
      gancho: Gancho,
      serie: () => <SerieHistoria n={2} unidad="PUA · Unidad I · temas 1.3 a 1.6" />,
      recuerda: RecuerdaEsc,
      india: India,
      china: China,
      islam: Islam,
      algoritmo: Algoritmo,
      logica: Logica,
      mito: Mito,
      hoy: Hoy,
      plus: Plus,
      reto: Quiz,
      cierre: (p) => <CierreCurso {...p} n={3} titulo="De la Pascalina a *Babbage*" sub="Calculadoras mecánicas y el primer programa" />,
    }}
  />
);
