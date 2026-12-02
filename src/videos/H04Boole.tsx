import React from "react";
import { useCurrentFrame } from "remotion";
import { Card, Stage, Sticker, Words } from "../kit/kit";
import { leerGuion, VideoLargo, type EscenaProps } from "../kit/largo";
import { Aparece, Chip, Codigo, useP } from "../kit/futbol";
import { CierreCurso, COL, Formula, Nota, Recuerda, RetoResumen } from "../kit/curso";
import { Col, Epoca, Papiro, Persona, SEPIA, SerieHistoria, TINTA } from "../kit/historia";
import { Lienzo } from "../kit/three/Lienzo";
import { camaraEn } from "../kit/three/Camara";
import { CircuitoShannon } from "../kit/three/Historia3D";
import { C, FONT, MONO } from "../kit/theme";
import guion from "../guiones/h04-boole.json";

// Historia de la Computación #4 · Boole, binario y compuertas (PUA Unidad II: 2.3.1, 2.7, 2.8).
// 3D solo en el circuito de Shannon (serie = Y, paralelo = O).

const p0 = (frame: number, a: number, dur: number) => Math.max(0, Math.min(1, (frame - a) / Math.max(1, dur)));

/** Tabla de verdad de dos entradas. */
const TablaVerdad: React.FC<{ titulo: string; f: (a: number, b: number) => number; at: number; color?: string; una?: boolean }> = ({ titulo, f, at, color = C.yellow, una }) => {
  const frame = useCurrentFrame();
  const filas = una ? [[0], [1]] : [[0, 0], [0, 1], [1, 0], [1, 1]];
  return (
    <Card accent={color} style={{ padding: "12px 20px" }}>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 30, color, textAlign: "center", marginBottom: 6 }}>{titulo}</div>
      <div style={{ display: "grid", gridTemplateColumns: una ? "70px 80px" : "60px 60px 80px", gap: "2px 10px", fontFamily: MONO, fontWeight: 800, fontSize: 38, textAlign: "center" }}>
        {(una ? ["A", "→"] : ["A", "B", "→"]).map((h) => (
          <div key={h} style={{ color: C.dim }}>
            {h}
          </div>
        ))}
        {filas.map((r, i) => {
          const on = frame >= at + i * 8;
          const out = una ? f(r[0], 0) : f(r[0], r[1]);
          return (
            <React.Fragment key={i}>
              {r.map((v, j) => (
                <div key={j} style={{ color: C.ink, opacity: on ? 1 : 0.15 }}>
                  {v}
                </div>
              ))}
              <div style={{ color: out ? C.green : C.coral, opacity: on ? 1 : 0 }}>{out}</div>
            </React.Fragment>
          );
        })}
      </div>
    </Card>
  );
};

/** Símbolo estándar de compuerta (SVG). */
const Simbolo: React.FC<{ tipo: "AND" | "OR" | "NOT" | "NAND" | "NOR" | "XOR"; color?: string; w?: number }> = ({ tipo, color = C.ink, w = 160 }) => {
  const neg = tipo === "NAND" || tipo === "NOR" || tipo === "NOT";
  const base = tipo === "NAND" ? "AND" : tipo === "NOR" ? "OR" : tipo;
  return (
    <svg width={w} height={w * 0.62} viewBox="0 0 160 100">
      <g fill="none" stroke={color} strokeWidth={5} strokeLinejoin="round">
        {base === "AND" && <path d="M 40 15 L 80 15 A 35 35 0 0 1 80 85 L 40 85 Z" />}
        {(base === "OR" || base === "XOR") && <path d="M 36 15 Q 60 50 36 85 Q 95 85 120 50 Q 95 15 36 15 Z" />}
        {base === "XOR" && <path d="M 26 15 Q 50 50 26 85" />}
        {base === "NOT" && <path d="M 45 15 L 45 85 L 110 50 Z" />}
        {neg && <circle cx={base === "NOT" ? 120 : base === "AND" ? 125 : 130} cy={50} r={9} />}
        {base === "NOT" ? <line x1={10} y1={50} x2={45} y2={50} /> : (
          <>
            <line x1={10} y1={33} x2={base === "AND" ? 40 : 42} y2={33} />
            <line x1={10} y1={67} x2={base === "AND" ? 40 : 42} y2={67} />
          </>
        )}
        <line x1={neg ? (base === "NOT" ? 129 : base === "AND" ? 134 : 139) : base === "AND" ? 115 : 120} y1={50} x2={155} y2={50} />
      </g>
    </svg>
  );
};

const Gancho: React.FC<EscenaProps> = ({ lineas }) => {
  const [g1, g2, g3] = lineas;
  const hitos = [
    { a: "1854", t: "el libro", c: SEPIA, at: g1.at + 20 },
    { a: "1864", t: "muere Boole", c: C.dim, at: g2.at },
    { a: "1937", t: "se vuelve circuito", c: C.blue, at: g3.at },
    { a: "hoy", t: "cada chip", c: C.green, at: g3.at + g3.frames * 0.5 },
  ];
  return (
    <Stage gap={40}>
      <Papiro style={{ padding: "26px 50px", textAlign: "center" }}>
        <div style={{ fontFamily: "serif", fontWeight: 700, fontSize: 56 }}>Las leyes del pensamiento</div>
        <div style={{ fontFamily: MONO, fontSize: 28 }}>George Boole · 1854</div>
      </Papiro>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        {hitos.map((h, i) => (
          <React.Fragment key={h.a}>
            <Aparece at={h.at}>
              <Card accent={h.c} style={{ width: 300, textAlign: "center", padding: "16px 10px" }}>
                <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 46, color: h.c }}>{h.a}</div>
                <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 28, color: C.ink }}>{h.t}</div>
              </Card>
            </Aparece>
            {i < 3 && <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 46, color: C.dim }}>→</span>}
          </React.Fragment>
        ))}
      </div>
    </Stage>
  );
};

const RecuerdaEsc: React.FC<EscenaProps> = ({ lineas }) => {
  const [r1, r2] = lineas;
  return (
    <Recuerda
      etiqueta="RESPUESTA DEL QUIZ"
      at={r1.at}
      idea={<>Babbage: máquinas que calculaban tablas solo sumando</>}
      atReto={r2.at}
      reto={
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
          <Formula tex={"1,\\; 4,\\; 9,\\; 16 \\quad \\text{diferencias } 3,\\; 5,\\; 7 \\to \\reg{9}"} size={52} />
          <Formula tex={"16 + 9 = \\sal{25}"} size={60} />
        </div>
      }
    />
  );
};

const Boole: React.FC<EscenaProps> = ({ lineas }) => {
  const [o1, o2, o3, o4] = lineas;
  const frame = useCurrentFrame();
  if (frame >= o4.at) {
    return (
      <Stage gap={30}>
        <Words text="La regla rara de *Boole*" size={66} accent={SEPIA} delay={o4.at} />
        {[
          ["x^2 = x", o4.at + 20],
          ["x^2 - x = 0 \\;\\Rightarrow\\; x(x - 1) = 0", o4.at + o4.frames * 0.35],
          ["x = \\sal{0} \\quad \\text{o} \\quad x = \\sal{1}", o4.at + o4.frames * 0.6],
        ].map(([t, at]) => (
          <Aparece key={t as string} at={at as number}>
            <Formula tex={t as string} size={64} />
          </Aparece>
        ))}
        <Aparece at={o4.at + o4.frames * 0.8}>
          <Chip bg={C.yellow} size={30}>
            un álgebra de solo dos valores
          </Chip>
        </Aparece>
      </Stage>
    );
  }
  return (
    <Stage gap={30}>
      <Epoca at={o1.at}>1854 · Cork, Irlanda</Epoca>
      <div style={{ display: "flex", gap: 40, alignItems: "center" }}>
        <Persona nombre="George Boole" datos="1815–1864 · inglés, profesor en Cork" at={o1.at} ancho={520} />
        <Aparece at={o1.at + o1.frames * 0.4}>
          <div style={{ display: "flex", gap: 20 }}>
            <Chip bg={C.green} color={C.bg} size={36}>
              VERDADERO = 1
            </Chip>
            <Chip bg={C.coral} color={C.ink} size={36}>
              FALSO = 0
            </Chip>
          </div>
        </Aparece>
      </div>
      {frame >= o2.at && (
        <div style={{ display: "flex", gap: 30, alignItems: "flex-start" }}>
          <Col gap={10} align="center">
            <TablaVerdad titulo="Y (AND)" f={(a, b) => a & b} at={o2.at + 20} color={C.blue} />
            <Formula tex={"x \\cdot y"} size={44} />
          </Col>
          {frame >= o3.at && (
            <>
              <Col gap={10} align="center">
                <TablaVerdad titulo="O (OR)" f={(a, b) => a | b} at={o3.at + 10} color={C.green} />
                <Formula tex={"x + y - xy"} size={44} />
              </Col>
              <Col gap={10} align="center">
                <TablaVerdad titulo="NO (NOT)" f={(a) => 1 - a} at={o3.at + o3.frames * 0.4} color={C.coral} una />
                <Formula tex={"1 - x"} size={44} />
              </Col>
            </>
          )}
        </div>
      )}
    </Stage>
  );
};

const Shannon: React.FC<EscenaProps> = ({ lineas }) => {
  const [n1, n2] = lineas;
  const frame = useCurrentFrame();
  if (frame < n2.at) {
    return (
      <Stage gap={30}>
        <Epoca at={n1.at}>1937 · MIT</Epoca>
        <Persona nombre="Claude Shannon" datos="1916–2001 · tesis de maestría a los 21 años" at={n1.at} ancho={720} />
        <Aparece at={n1.at + n1.frames * 0.45}>
          <Papiro style={{ padding: "20px 40px", maxWidth: 1200 }}>
            <div style={{ fontFamily: "serif", fontStyle: "italic", fontSize: 40 }}>A Symbolic Analysis of Relay and Switching Circuits</div>
          </Papiro>
        </Aparece>
        <Aparece at={n1.at + n1.frames * 0.7}>
          <Sticker bg={C.blue} color={C.ink} size={34}>
            álgebra de Boole = interruptores
          </Sticker>
        </Aparece>
      </Stage>
    );
  }
  // 3D: serie (primera mitad) y paralelo (segunda mitad)
  const t = frame - n2.at;
  const mitad = n2.frames * 0.5;
  const serie = t < mitad;
  const tl = serie ? t : t - mitad;
  // secuencia de los interruptores: A cierra, B cierra (serie); en paralelo: solo A, luego solo B
  const a = serie ? p0(tl, 25, 12) : p0(tl, 10, 12) - p0(tl, mitad * 0.55, 12);
  const b = serie ? p0(tl, mitad * 0.55, 12) : p0(tl, mitad * 0.55, 12);
  const cam = camaraEn(
    [
      [0, { pos: [0, 4.4, 4.4], mira: [0, 0, 0], fov: 36 }],
      [mitad / 30, { pos: [-0.8, 4.6, 4.2], mira: [0, 0, -0.1], fov: 36 }],
      [n2.frames / 30, { pos: [0.6, 4.4, 4.4], mira: [0, 0, -0.1], fov: 36 }],
    ],
    t / 30,
  );
  const A = a > 0.95 ? 1 : 0;
  const B = b > 0.95 ? 1 : 0;
  const salida = serie ? A & B : A | B;
  return (
    <>
      <Lienzo cam={cam} fondo="#120d08" ambiente={0.7} luz={{ pos: [2, 6, 3], intensidad: 2.4 }}>
        <CircuitoShannon modo={serie ? "serie" : "paralelo"} a={a} b={b} />
      </Lienzo>
      <div style={{ position: "absolute", left: 70, top: 120 }}>
        <div style={{ background: "#0b1020dd", borderRadius: 20, padding: "16px 26px", border: `3px solid ${serie ? C.blue : C.green}88` }}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 46, color: serie ? C.blue : C.green }}>{serie ? "EN SERIE = Y" : "EN PARALELO = O"}</div>
          <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 32, color: C.ink }}>
            A = {A} · B = {B} → foco = <span style={{ color: salida ? C.yellow : C.dim }}>{salida}</span>
          </div>
        </div>
      </div>
      <Nota>Reconstrucción animada</Nota>
    </>
  );
};

const Binario: React.FC<EscenaProps> = ({ lineas }) => {
  const [b1, b2, b3, b4] = lineas;
  const frame = useCurrentFrame();
  const pesos = [8, 4, 2, 1];
  const bits = [1, 1, 0, 1];
  const divs = [
    ["13 \\div 2 = 6", "1"],
    ["6 \\div 2 = 3", "0"],
    ["3 \\div 2 = 1", "1"],
    ["1 \\div 2 = 0", "1"],
  ];
  return (
    <Stage gap={30}>
      <Epoca at={b1.at}>1703 · Leibniz</Epoca>
      <Words text="Números *binarios*" size={68} accent={SEPIA} delay={b1.at} />
      <div style={{ display: "flex", gap: 70, alignItems: "center" }}>
        {frame >= b2.at && (
          <div style={{ display: "flex", gap: 14 }}>
            {pesos.map((p, i) => (
              <Aparece key={p} at={b2.at + i * 10}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                  <div
                    style={{
                      width: 100,
                      height: 120,
                      borderRadius: 18,
                      background: frame >= b4.at && bits[i] ? C.blue : C.bg2,
                      border: `4px solid ${frame >= b4.at && bits[i] ? C.blue : C.dim + "55"}`,
                      fontFamily: MONO,
                      fontWeight: 800,
                      fontSize: 76,
                      color: C.ink,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {frame >= b4.at ? bits[i] : "?"}
                  </div>
                  <span style={{ fontFamily: MONO, fontSize: 32, color: SEPIA }}>{p}</span>
                </div>
              </Aparece>
            ))}
          </div>
        )}
        {frame >= b3.at && (
          <Col gap={8}>
            {divs.map(([t, r], i) => (
              <Aparece key={t} at={b3.at + 10 + (i * b3.frames * 0.8) / 4}>
                <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                  <Formula tex={t} size={44} />
                  <span style={{ fontFamily: MONO, fontWeight: 800, fontSize: 36, color: C.dim }}>residuo</span>
                  <span style={{ fontFamily: MONO, fontWeight: 800, fontSize: 46, color: C.yellow }}>{r}</span>
                </div>
              </Aparece>
            ))}
            {frame >= b4.at && (
              <Aparece at={b4.at}>
                <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 30, color: C.dim }}>↑ se leen de abajo hacia arriba</div>
              </Aparece>
            )}
          </Col>
        )}
      </div>
      {frame >= b4.at + b4.frames * 0.4 && (
        <Aparece at={b4.at + b4.frames * 0.4}>
          <Formula tex={"8 + 4 + 0 + 1 = 13"} size={54} />
        </Aparece>
      )}
    </Stage>
  );
};

/** Suma en columnas con acarreos. */
const SumaCol: React.FC<{ a: string; b: string; at: number; dur: number }> = ({ a, b, at, dur }) => {
  const frame = useCurrentFrame();
  const n = Math.max(a.length, b.length);
  const A = a.padStart(n + 1, " ");
  const B = b.padStart(n + 1, " ");
  const res: string[] = [];
  const car: string[] = Array(n + 1).fill(" ");
  let c = 0;
  for (let i = n; i >= 0; i--) {
    const x = (A[i] === "1" ? 1 : 0) + (B[i] === "1" ? 1 : 0) + c;
    res[i] = i === 0 ? (c ? "1" : " ") : String(x % 2);
    c = Math.floor(x / 2);
    if (i > 0 && c) car[i - 1] = "1";
  }
  const pasos = Math.floor(p0(frame, at, dur) * (n + 1) + 0.0001);
  const celda = (t: string, color: string, k: string) => (
    <div key={k} style={{ width: 56, textAlign: "center", fontFamily: MONO, fontWeight: 800, fontSize: 54, color }}>
      {t}
    </div>
  );
  const visible = (i: number) => n - i < pasos;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <div style={{ display: "flex" }}>{car.map((t, i) => celda(visible(i + 1) ? t : " ", C.coral, `c${i}`))}</div>
      <div style={{ display: "flex" }}>{A.split("").map((t, i) => celda(t, C.ink, `a${i}`))}</div>
      <div style={{ display: "flex", borderBottom: `4px solid ${C.ink}` }}>
        {B.split("").map((t, i) => celda(i === 0 ? "+" : t, C.ink, `b${i}`))}
      </div>
      <div style={{ display: "flex" }}>{res.map((t, i) => celda(visible(i) ? t : " ", C.green, `r${i}`))}</div>
    </div>
  );
};

const Aritmetica: React.FC<EscenaProps> = ({ lineas }) => {
  const [a1, a2, a3, a4] = lineas;
  const frame = useCurrentFrame();
  if (frame < a3.at) {
    return (
      <Stage direction="row" gap={80}>
        <Col gap={20}>
          <Words text="Sumar en *binario*" size={64} align="left" accent={SEPIA} delay={a1.at} />
          <Aparece at={a1.at + 20}>
            <Formula tex={"1 + 1 = \\reg{10}"} size={80} />
          </Aparece>
          <Aparece at={a1.at + a1.frames * 0.5}>
            <Chip bg={C.yellow} size={28}>
              escribes 0 y llevas 1
            </Chip>
          </Aparece>
          {frame >= a2.at && (
            <Aparece at={a2.at + a2.frames * 0.75}>
              <Formula tex={"11 + 6 = \\sal{17}"} size={56} />
            </Aparece>
          )}
        </Col>
        {frame >= a2.at && <SumaCol a="1011" b="0110" at={a2.at + 20} dur={a2.frames * 0.6} />}
      </Stage>
    );
  }
  if (frame < a4.at) {
    const pasos = [
      ["3 = 0011", a3.at + a3.frames * 0.3],
      ["\\text{invertir} \\to 1100", a3.at + a3.frames * 0.42],
      ["+1 \\to \\der{1101} = -3", a3.at + a3.frames * 0.54],
      ["0101 + 1101 = \\cancel{1}\\,0010 = \\sal{2}", a3.at + a3.frames * 0.75],
    ] as const;
    return (
      <Stage gap={26}>
        <Words text="Restar = sumar el *negativo*" size={62} accent={SEPIA} delay={a3.at} />
        <Aparece at={a3.at + 20}>
          <Chip bg={`${SEPIA}33`} color={SEPIA} size={30}>
            complemento a dos (4 bits)
          </Chip>
        </Aparece>
        {pasos.map(([t, at]) => (
          <Aparece key={t} at={at}>
            <Formula tex={t} size={52} />
          </Aparece>
        ))}
      </Stage>
    );
  }
  return (
    <Stage gap={26}>
      <Words text="Multiplicar = *desplazar y sumar*" size={60} accent={SEPIA} delay={a4.at} />
      <Aparece at={a4.at + 20}>
        <Formula tex={"0101 \\times 0011"} size={60} />
      </Aparece>
      <Aparece at={a4.at + a4.frames * 0.3}>
        <Formula tex={"= 0101 + 01010"} size={52} />
      </Aparece>
      <Aparece at={a4.at + a4.frames * 0.5}>
        <Formula tex={"= 01111 = \\sal{15}"} size={60} />
      </Aparece>
      <Aparece at={a4.at + a4.frames * 0.7}>
        <Sticker bg={C.yellow} size={32}>
          el método del escriba egipcio
        </Sticker>
      </Aparece>
    </Stage>
  );
};

const Compuertas: React.FC<EscenaProps> = ({ lineas }) => {
  const [c1, c2, c3, c4] = lineas;
  const frame = useCurrentFrame();
  const tipos: ("AND" | "OR" | "NOT" | "NAND" | "NOR" | "XOR")[] = ["AND", "OR", "NOT", "NAND", "NOR", "XOR"];
  const foco = frame >= c4.at ? "XOR" : frame >= c3.at ? "NAND" : null;
  const fns: Record<string, (a: number, b: number) => number> = {
    AND: (a, b) => a & b,
    OR: (a, b) => a | b,
    NOT: (a) => 1 - a,
    NAND: (a, b) => 1 - (a & b),
    NOR: (a, b) => 1 - (a | b),
    XOR: (a, b) => a ^ b,
  };
  return (
    <Stage gap={30}>
      <Words text="Compuertas *lógicas*" size={66} accent={SEPIA} delay={c1.at} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 260px)", gap: 14 }}>
        {tipos.map((t, i) => {
          const on = foco === t;
          return (
            <Aparece key={t} at={c1.at + 30 + i * 10}>
              <Card accent={on ? C.yellow : C.dim} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, padding: "14px 6px", opacity: foco && !on ? 0.4 : 1, boxShadow: on ? `0 0 40px ${C.yellow}66` : "none" }}>
                <Simbolo tipo={t} color={on ? C.yellow : C.ink} w={170} />
                <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 32, color: on ? C.yellow : C.ink }}>{t}</div>
              </Card>
            </Aparece>
          );
        })}
      </div>
      {frame >= c2.at && !foco && (
        <div style={{ display: "flex", gap: 22 }}>
          <TablaVerdad titulo="AND" f={fns.AND} at={c2.at + 10} color={C.blue} />
          <TablaVerdad titulo="OR" f={fns.OR} at={c2.at + c2.frames * 0.3} color={C.green} />
          <TablaVerdad titulo="NOT" f={fns.NOT} at={c2.at + c2.frames * 0.5} color={C.coral} una />
        </div>
      )}
      {foco === "NAND" && (
        <div style={{ display: "flex", gap: 22, alignItems: "center" }}>
          <TablaVerdad titulo="NAND" f={fns.NAND} at={c3.at + 10} color={C.yellow} />
          <Aparece at={c3.at + c3.frames * 0.4}>
            <Sticker bg={C.yellow} size={32}>
              universal: con ella se construyen todas
            </Sticker>
          </Aparece>
        </div>
      )}
      {foco === "XOR" && (
        <div style={{ display: "flex", gap: 22, alignItems: "center" }}>
          <TablaVerdad titulo="XOR" f={fns.XOR} at={c4.at + 10} color={C.yellow} />
          <Aparece at={c4.at + c4.frames * 0.4}>
            <Sticker bg={C.yellow} size={32}>
              1 si las entradas son distintas
            </Sticker>
          </Aparece>
        </div>
      )}
    </Stage>
  );
};

/** Semisumador: A, B → XOR (suma) y AND (acarreo). */
const Semisumador: React.FC<{ A: number; B: number }> = ({ A, B }) => {
  const s = A ^ B;
  const c = A & B;
  const cab = (on: number) => (on ? C.green : C.dim);
  return (
    <svg width={980} height={420} viewBox="0 0 980 420">
      <g strokeWidth={6} fill="none">
        <path d="M 120 120 L 260 120 L 260 100 L 330 100" stroke={cab(A)} />
        <path d="M 120 300 L 230 300 L 230 140 L 330 140" stroke={cab(B)} />
        <path d="M 260 120 L 260 280 L 330 280" stroke={cab(A)} />
        <path d="M 230 300 L 230 320 L 330 320" stroke={cab(B)} />
        <path d="M 480 120 L 620 120" stroke={cab(s)} />
        <path d="M 470 300 L 620 300" stroke={cab(c)} />
      </g>
      <g transform="translate(320 70) scale(1)">
        <foreignObject x={0} y={0} width={170} height={110}>
          <Simbolo tipo="XOR" w={170} />
        </foreignObject>
      </g>
      <g transform="translate(320 250)">
        <foreignObject x={0} y={0} width={170} height={110}>
          <Simbolo tipo="AND" w={170} />
        </foreignObject>
      </g>
      {[
        ["A", 120, A],
        ["B", 300, B],
      ].map(([t, y, v]) => (
        <g key={t as string}>
          <text x={40} y={(y as number) + 16} fontFamily={FONT} fontWeight={900} fontSize={46} fill={C.ink}>
            {t}
          </text>
          <text x={80} y={(y as number) + 16} fontFamily={MONO} fontWeight={800} fontSize={46} fill={v ? C.green : C.dim}>
            {v}
          </text>
        </g>
      ))}
      <text x={640} y={136} fontFamily={FONT} fontWeight={900} fontSize={40} fill={C.ink}>
        suma = <tspan fill={s ? C.green : C.dim}>{s}</tspan>
      </text>
      <text x={640} y={316} fontFamily={FONT} fontWeight={900} fontSize={40} fill={C.ink}>
        acarreo = <tspan fill={c ? C.green : C.dim}>{c}</tspan>
      </text>
    </svg>
  );
};

const Sumador: React.FC<EscenaProps> = ({ lineas }) => {
  const [u1, u2] = lineas;
  const frame = useCurrentFrame();
  if (frame < u2.at) {
    const k = Math.min(3, Math.floor(p0(frame, u1.at + 20, u1.frames * 0.75) * 4));
    const combos = [
      [0, 0],
      [0, 1],
      [1, 0],
      [1, 1],
    ];
    const [A, B] = combos[k];
    return (
      <Stage gap={24}>
        <Words text="El *semisumador*" size={64} accent={SEPIA} delay={u1.at} />
        <Semisumador A={A} B={B} />
        {k === 3 && (
          <Aparece at={u1.at + 20 + u1.frames * 0.75 * 0.75}>
            <Formula tex={"1 + 1 = \\reg{10}"} size={64} />
          </Aparece>
        )}
      </Stage>
    );
  }
  return (
    <Stage gap={30}>
      <Words text="Sumadores *encadenados*" size={62} accent={SEPIA} delay={u2.at} />
      <div style={{ display: "flex", gap: 18 }}>
        {[0, 1, 2, 3].map((i) => (
          <Aparece key={i} at={u2.at + 15 + (3 - i) * 15}>
            <Card accent={C.blue} style={{ width: 200, textAlign: "center", padding: "16px 8px" }}>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 30, color: C.blue }}>sumador</div>
              <div style={{ fontFamily: MONO, fontSize: 26, color: C.dim }}>bit {3 - i}</div>
            </Card>
          </Aparece>
        ))}
      </div>
      <SumaCol a="1011" b="0110" at={u2.at + 30} dur={u2.frames * 0.5} />
      <Aparece at={u2.at + u2.frames * 0.7}>
        <Chip bg={C.yellow} size={28}>
          el acarreo viaja de derecha a izquierda, como en la Pascalina
        </Chip>
      </Aparece>
    </Stage>
  );
};

const Python: React.FC<EscenaProps> = ({ lineas }) => {
  const [y1, y2, y3] = lineas;
  return (
    <Stage gap={30}>
      <div style={{ width: 1240, background: "#060a16", border: `3px solid ${C.dim}44`, borderRadius: 24, padding: "22px 30px 28px" }}>
        <div style={{ display: "flex", gap: 10, marginBottom: 18 }}>
          {[C.coral, C.yellow, C.green].map((c) => (
            <div key={c} style={{ width: 18, height: 18, borderRadius: 9, background: c }} />
          ))}
          <span style={{ fontFamily: MONO, fontSize: 22, color: C.dim, marginLeft: 12 }}>python</span>
        </div>
        <Codigo at={y1.at} texto="bin(13)" dur={10} />
        <Aparece at={y1.at + 14}>
          <div style={{ fontFamily: MONO, fontSize: 32, color: COL.salida, height: 46 }}>'0b1101'</div>
        </Aparece>
        <Codigo at={y2.at} texto="bin(0b1011 + 0b0110)" dur={20} />
        <Aparece at={y2.at + 24}>
          <div style={{ fontFamily: MONO, fontSize: 32, color: COL.salida, height: 46 }}>'0b10001'</div>
        </Aparece>
        <Codigo at={y3.at} texto="(1 ^ 1, 1 & 1)" dur={16} />
        <Aparece at={y3.at + 20}>
          <div style={{ fontFamily: MONO, fontSize: 32, color: COL.salida, height: 46 }}>(0, 1)</div>
        </Aparece>
      </div>
    </Stage>
  );
};

const Mito: React.FC<EscenaProps> = ({ lineas }) => {
  const [x1, x2] = lineas;
  const frame = useCurrentFrame();
  const pW = useP(x1.at + x1.frames * 0.4, x1.at + x1.frames * 0.9, false);
  const onda = Array.from({ length: 200 }, (_, i) => {
    const x = i * 5;
    const bit = [0, 1, 1, 0, 1, 0, 0, 1][Math.floor(i / 25)];
    return `${x},${bit ? 40 : 150}`;
  }).slice(0, Math.max(2, Math.floor(200 * pW)));
  return (
    <Stage gap={30}>
      <Sticker bg={C.coral} color={C.ink} size={44}>
        MITO
      </Sticker>
      <div style={{ position: "relative" }}>
        <Words text="«Las computadoras piensan en 0 y 1»" size={58} delay={x1.at} />
        {frame >= x1.at + x1.frames * 0.3 && <div style={{ position: "absolute", left: -10, right: -10, top: "50%", height: 8, background: C.coral, rotate: "-2deg" }} />}
      </div>
      <svg width={1040} height={220} viewBox="-20 0 1040 220">
        <rect x={-20} y={0} width={1040} height={200} rx={16} fill="#06140c" />
        <polyline points={onda.join(" ")} fill="none" stroke={C.green} strokeWidth={6} />
        <text x={1005} y={50} textAnchor="end" fontFamily={MONO} fontSize={24} fill={C.green}>
          voltaje alto → 1
        </text>
        <text x={1005} y={185} textAnchor="end" fontFamily={MONO} fontSize={24} fill={C.green}>
          voltaje bajo → 0
        </text>
      </svg>
      {frame >= x2.at && (
        <Aparece at={x2.at + x2.frames * 0.4}>
          <Chip bg={C.yellow} size={30}>
            ni siquiera piensan: aplican las reglas de Boole
          </Chip>
        </Aparece>
      )}
    </Stage>
  );
};

const Hoy: React.FC<EscenaProps> = ({ lineas }) => {
  const [h1] = lineas;
  const items: [string, string][] = [
    ["miles de millones", "de compuertas en tu celular"],
    ["0101…", "cada foto, video y archivo"],
    ["Y / O", "en cada búsqueda"],
    ["si… entonces", "en cada programa"],
  ];
  return (
    <Stage gap={36}>
      <Words text="¿Qué queda *hoy*?" size={72} accent={SEPIA} delay={h1.at} />
      <div style={{ display: "flex", gap: 24 }}>
        {items.map(([a, b], i) => (
          <Aparece key={a} at={h1.at + 15 + (i * h1.frames * 0.8) / 4}>
            <Card accent={SEPIA} style={{ width: 380, textAlign: "center", padding: "26px 16px" }}>
              <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 40, color: C.ink }}>{a}</div>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 28, color: SEPIA, marginTop: 6 }}>{b}</div>
            </Card>
          </Aparece>
        ))}
      </div>
    </Stage>
  );
};

const ALUMNOS = [
  ["Ana", 19, "Computación"],
  ["Luis", 17, "Computación"],
  ["Sofía", 21, "Biología"],
  ["Diego", 20, "Computación"],
  ["Mara", 16, "Biología"],
] as const;

const Plus: React.FC<EscenaProps> = ({ lineas }) => {
  const [p1, p2] = lineas;
  const frame = useCurrentFrame();
  const fase = frame < p1.at + p1.frames * 0.45 ? 0 : frame < p2.at ? 1 : frame < p2.at + p2.frames * 0.5 ? 2 : 3;
  const cols = ["nombre", "edad", "carrera", "edad ≥ 18", "= Comp.", "Y"];
  return (
    <Stage gap={24}>
      <Chip bg={C.purple} color={C.bg} size={28}>
        PLUS · CIENCIA DE DATOS
      </Chip>
      <Words text="Un *plus*: filtrar = álgebra de Boole" size={56} accent={C.purple} delay={p1.at} />
      <div style={{ background: `${C.bg2}ee`, borderRadius: 20, padding: "14px 22px", border: `3px solid ${C.purple}55` }}>
        <div style={{ display: "grid", gridTemplateColumns: "140px 100px 220px 190px 150px 80px", gap: "4px 10px", fontFamily: MONO, fontSize: 32, alignItems: "center" }}>
          {cols.map((c, j) => (
            <div key={c} style={{ color: j >= 3 ? C.purple : C.dim, fontWeight: 800, opacity: j < 3 || fase >= (j === 5 ? 2 : 1) ? 1 : 0 }}>
              {c}
            </div>
          ))}
          {ALUMNOS.map(([n, e, c]) => {
            const m1 = e >= 18 ? 1 : 0;
            const m2 = c === "Computación" ? 1 : 0;
            const y = m1 & m2;
            const fuera = fase >= 3 && !y;
            return (
              <React.Fragment key={n}>
                {[n, e, c].map((v, j) => (
                  <div key={j} style={{ color: C.ink, opacity: fuera ? 0.15 : 1 }}>
                    {v}
                  </div>
                ))}
                <div style={{ color: m1 ? C.green : C.coral, opacity: fase >= 1 ? (fuera ? 0.15 : 1) : 0 }}>{m1}</div>
                <div style={{ color: m2 ? C.green : C.coral, opacity: fase >= 1 ? (fuera ? 0.15 : 1) : 0 }}>{m2}</div>
                <div style={{ color: y ? C.yellow : C.coral, fontWeight: 800, opacity: fase >= 2 ? (fuera ? 0.15 : 1) : 0 }}>{y}</div>
              </React.Fragment>
            );
          })}
        </div>
      </div>
      <Nota>Ejemplo simplificado</Nota>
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
          <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 84, color: TINTA }}>1001 + 0011 = ?</div>
          <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 38, marginTop: 10 }}>en binario</div>
        </Papiro>
      }
      ideas={["Boole: verdadero = 1, falso = 0; Shannon: la lógica se vuelve circuito", "Binario: cada lugar vale el doble; restar = sumar el complemento a dos", "Compuertas: XOR + AND = semisumador"]}
    />
  );
};

export const H04 = leerGuion(guion);

export const H04Boole: React.FC = () => (
  <VideoLargo
    guion={H04}
    escenas={{
      gancho: Gancho,
      serie: () => <SerieHistoria n={4} unidad="PUA · Unidad II · temas 2.3.1, 2.7 y 2.8" />,
      recuerda: RecuerdaEsc,
      boole: Boole,
      shannon: Shannon,
      binario: Binario,
      aritmetica: Aritmetica,
      compuertas: Compuertas,
      sumador: Sumador,
      python: Python,
      mito: Mito,
      hoy: Hoy,
      plus: Plus,
      reto: Quiz,
      cierre: (p) => <CierreCurso {...p} n={5} titulo="Generaciones y *Von Neumann*" sub="De las válvulas al microprocesador" />,
    }}
  />
);
