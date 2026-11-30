import React from "react";
import { useCurrentFrame } from "remotion";
import { Card, Stage, Sticker, Words } from "../kit/kit";
import { leerGuion, VideoLargo, type EscenaProps } from "../kit/largo";
import { Aparece, Chip, useP } from "../kit/futbol";
import { CierreCurso, Formula, Nota, Recuerda, RetoResumen } from "../kit/curso";
import { Col, Epoca, Papiro, Persona, SEPIA, SerieHistoria, TINTA } from "../kit/historia";
import { Lienzo } from "../kit/three/Lienzo";
import { camaraEn } from "../kit/three/Camara";
import { MaquinaAnalitica, MotorDiferencias } from "../kit/three/Historia3D";
import { C, FONT, MONO } from "../kit/theme";
import guion from "../guiones/h03-babbage.json";

// Historia de la Computación #3 · De la Pascalina a Babbage (PUA Unidad II: 2.1, 2.2, 2.3.2).
// 3D solo en las máquinas de Babbage: el motor de diferencias y un vistazo a la máquina analítica.

const f = (x: number) => x * x + x + 41;

const Gancho: React.FC<EscenaProps> = ({ lineas }) => {
  const [g1, g2, g3] = lineas;
  const frame = useCurrentFrame();
  const filas = [
    ["1.2", "0.07918"],
    ["1.3", "0.11394"],
    ["1.4", "0.14613"],
    ["1.5", "0.17906"],
    ["1.6", "0.20412"],
  ];
  const mal = 3; // fila con error (log 1.5 = 0.17609)
  const pB = useP(g2.at + 20, g2.at + g2.frames);
  if (frame >= g3.at) {
    return (
      <Stage gap={30}>
        <Epoca at={g3.at}>1821 · Londres</Epoca>
        <Papiro style={{ maxWidth: 1300, padding: "40px 60px" }}>
          <div style={{ fontFamily: "serif", fontStyle: "italic", fontSize: 64, lineHeight: 1.3 }}>«Ojalá estos cálculos se hubieran hecho con vapor»</div>
          <div style={{ fontFamily: MONO, fontSize: 32, marginTop: 20 }}>— Charles Babbage, 1821</div>
        </Papiro>
        <Aparece at={g3.at + g3.frames * 0.6}>
          <Sticker bg={C.yellow} size={36}>
            …y decidió construir la máquina
          </Sticker>
        </Aparece>
      </Stage>
    );
  }
  return (
    <Stage direction="row" gap={70}>
      <Epoca at={g1.at}>s. XIX · tablas de navegación</Epoca>
      <Papiro rot={-2} style={{ width: 560 }}>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 34, marginBottom: 12 }}>Tabla de logaritmos</div>
        {filas.map(([x, l], i) => (
          <Aparece key={x} at={g1.at + 20 + i * 10}>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: MONO, fontWeight: 700, fontSize: 40, padding: "4px 10px", background: i === mal && frame >= g1.at + g1.frames * 0.6 ? "#ff6b5b44" : "transparent", borderRadius: 8, color: i === mal && frame >= g1.at + g1.frames * 0.6 ? "#b4301f" : TINTA }}>
              <span>{x}</span>
              <span>{l}</span>
            </div>
          </Aparece>
        ))}
        {frame >= g1.at + g1.frames * 0.7 && <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 26, color: "#b4301f", marginTop: 8 }}>debía decir 0.17609</div>}
      </Papiro>
      {frame >= g2.at && (
        <svg width={620} height={460} viewBox="0 0 620 460">
          <rect x={0} y={0} width={620} height={460} rx={24} fill="#0e2340" />
          {[0, 1, 2, 3].map((k) => (
            <path key={k} d={`M 0 ${90 + k * 90} Q 155 ${70 + k * 90} 310 ${90 + k * 90} T 620 ${90 + k * 90}`} fill="none" stroke="#2c4f7f" strokeWidth={3} />
          ))}
          <path d="M 40 380 Q 300 300 560 120" fill="none" stroke={C.green} strokeWidth={5} strokeDasharray="14 10" />
          <path d={`M 40 380 Q ${200 + 60 * pB} ${330 - 40 * pB} ${330 + 140 * pB} ${300 - 10 * pB}`} fill="none" stroke={C.coral} strokeWidth={6} />
          <g transform={`translate(${520} ${300})`}>
            {[0, 1, 2, 3].map((k) => (
              <polygon key={k} points={`${-30 + k * 22},40 ${-14 + k * 22},${-6 - (k % 2) * 16} ${4 + k * 22},40`} fill="#5b4a3a" />
            ))}
          </g>
          <text x={530} y={385} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={28} fill={C.coral} opacity={pB}>
            rocas
          </text>
          <text x={560} y={105} textAnchor="end" fontFamily={FONT} fontWeight={900} fontSize={26} fill={C.green}>
            ruta correcta
          </text>
        </svg>
      )}
    </Stage>
  );
};

const RecuerdaEsc: React.FC<EscenaProps> = ({ lineas }) => {
  const [r1, r2] = lineas;
  return (
    <Recuerda
      etiqueta="RESPUESTA DEL QUIZ"
      at={r1.at}
      idea={<>Algoritmo = pasos precisos que siempre terminan</>}
      atReto={r2.at}
      reto={
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
          <Formula tex={"21 = 1 \\cdot 14 + \\der{7}"} size={54} />
          <Formula tex={"14 = 2 \\cdot 7 + \\der{0} \\;\\Rightarrow\\; \\text{MCD} = \\sal{7}"} size={54} />
        </div>
      }
    />
  );
};

const BLOQUES = [
  { k: "ENTRADA", c: C.blue },
  { k: "PROCESO", c: SEPIA },
  { k: "MEMORIA", c: C.purple },
  { k: "SALIDA", c: C.green },
];

/** Diagrama de computadora: entrada → proceso ⇄ memoria → salida, con programa encima. */
const Diagrama: React.FC<{ at: number; etiquetas?: string[]; programa?: string }> = ({ at, etiquetas, programa = "PROGRAMA" }) => (
  <Col gap={20} align="center">
    <Aparece at={at + 50}>
      <Card accent={C.yellow} style={{ padding: "12px 40px", textAlign: "center" }}>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.yellow }}>{programa}</div>
      </Card>
    </Aparece>
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      {BLOQUES.map((b, i) => (
        <React.Fragment key={b.k}>
          <Aparece at={at + i * 10}>
            <Card accent={b.c} style={{ width: 260, textAlign: "center", padding: "18px 10px" }}>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 34, color: b.c }}>{b.k}</div>
              {etiquetas && <div style={{ fontFamily: MONO, fontSize: 26, color: C.ink, marginTop: 4 }}>{etiquetas[i]}</div>}
            </Card>
          </Aparece>
          {i < 3 && <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 46, color: C.dim }}>{i === 1 ? "⇄" : "→"}</span>}
        </React.Fragment>
      ))}
    </div>
  </Col>
);

const Definicion: React.FC<EscenaProps> = ({ lineas }) => {
  const [d1, d2, d3] = lineas;
  const frame = useCurrentFrame();
  if (frame < d2.at) {
    return (
      <Stage gap={34}>
        <Epoca at={d1.at}>s. XVIII–XIX</Epoca>
        <Papiro style={{ padding: "28px 50px", maxWidth: 1200 }}>
          <div style={{ fontFamily: "serif", fontWeight: 700, fontSize: 60 }}>computador, ra</div>
          <div style={{ fontFamily: "serif", fontStyle: "italic", fontSize: 40 }}>persona que hace cálculos por oficio</div>
        </Papiro>
        <Aparece at={d1.at + d1.frames * 0.45}>
          <svg width={1100} height={200} viewBox="0 0 1100 200">
            {Array.from({ length: 5 }).map((_, i) => (
              <g key={i} transform={`translate(${70 + i * 220} 30)`}>
                <circle cx={40} cy={30} r={22} fill={C.dim} />
                <rect x={16} y={56} width={48} height={60} rx={14} fill={C.dim} />
                <rect x={-20} y={110} width={140} height={14} rx={4} fill={SEPIA} />
                <rect x={60} y={92} width={50} height={18} fill={PAPEL} />
              </g>
            ))}
          </svg>
        </Aparece>
        <Nota>Ilustración</Nota>
      </Stage>
    );
  }
  return (
    <Stage gap={36}>
      <Words text="¿Qué es una *computadora*?" size={70} accent={SEPIA} delay={d2.at} />
      <Diagrama at={d2.at + 20} />
      {frame >= d3.at && (
        <Aparece at={d3.at + d3.frames * 0.5}>
          <Sticker bg={C.blue} color={C.ink} size={32}>
            guarda este dibujo
          </Sticker>
        </Aparece>
      )}
    </Stage>
  );
};
const PAPEL = "#e9d8ae";

/** Odómetro: ruedas de dígitos que giran (acarreo de la Pascalina). */
const Odometro: React.FC<{ de: number; a: number; at: number; dur: number }> = ({ de, a, at, dur }) => {
  const p = useP(at, at + dur, false);
  const dA = [Math.floor(de / 100) % 10, Math.floor(de / 10) % 10, de % 10];
  const dB = [Math.floor(a / 100) % 10, Math.floor(a / 10) % 10, a % 10];
  // las unidades giran primero; el acarreo empuja después
  const H = 150;
  return (
    <div style={{ display: "flex", gap: 14, background: "#2a1d10", padding: 18, borderRadius: 24, border: `6px solid ${SEPIA}` }}>
      {dA.map((x, i) => {
        const orden = 2 - i; // 0 = unidades
        const t = Math.max(0, Math.min(1, (p - orden * 0.28) / 0.44));
        let y = dB[i];
        if (y < x) y += 10;
        const v = x + (y - x) * (t * t * (3 - 2 * t));
        return (
          <div key={i} style={{ width: 120, height: H, overflow: "hidden", background: PAPEL, borderRadius: 14, position: "relative", boxShadow: "inset 0 18px 20px #0006, inset 0 -18px 20px #0006" }}>
            <div style={{ position: "absolute", top: -v * H, left: 0, right: 0 }}>
              {Array.from({ length: 21 }).map((_, k) => (
                <div key={k} style={{ height: H, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONO, fontWeight: 800, fontSize: 110, color: TINTA }}>
                  {k % 10}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

const PARADAS = [
  { a: "1614", t: "Napier", s: "logaritmos" },
  { a: "~1622", t: "Regla de cálculo", s: "multiplicar sumando" },
  { a: "1642", t: "Pascalina", s: "sumar con acarreo" },
  { a: "1673", t: "Leibniz", s: "tambor escalonado" },
  { a: "1820", t: "Aritmómetro", s: "fabricado en serie" },
];

const Calculadoras: React.FC<EscenaProps> = ({ lineas }) => {
  const [c1, c2, c3, c4, c5] = lineas;
  const frame = useCurrentFrame();
  const activo = frame < c2.at ? [0, 1] : frame < c4.at ? [2] : frame < c5.at ? [3] : [4];
  const linea = (
    <div style={{ display: "flex", gap: 14 }}>
      {PARADAS.map((p, i) => {
        const on = activo.includes(i);
        const visto = i <= Math.max(...activo);
        return (
          <div key={p.a} style={{ width: 300, opacity: visto ? 1 : 0.25, scale: on ? "1.04" : "1" }}>
            <Card accent={on ? SEPIA : C.dim} style={{ textAlign: "center", padding: "14px 8px", boxShadow: on ? `0 0 40px ${SEPIA}66` : "none" }}>
              <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 30, color: SEPIA }}>{p.a}</div>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 34, color: C.ink }}>{p.t}</div>
              <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 24, color: C.dim }}>{p.s}</div>
            </Card>
          </div>
        );
      })}
    </div>
  );
  let cuerpo: React.ReactNode = null;
  if (frame < c2.at) {
    // Regla de cálculo: dos reglas que se deslizan (log 2 + log 3 = log 6)
    const pR = useP0(frame, c1.at + c1.frames * 0.5, 40);
    const X = (v: number) => Math.log10(v) * 900;
    cuerpo = (
      <svg width={1100} height={230} viewBox="-50 0 1020 230">
        <rect x={0} y={20} width={900} height={80} fill={PAPEL} rx={6} />
        <g transform={`translate(${X(2) * pR} 0)`}>
          <rect x={0} y={110} width={900} height={80} fill="#d9c08a" rx={6} />
          {[1, 2, 3, 4, 5, 6, 8, 10].map((v) => (
            <g key={v}>
              <line x1={X(v)} y1={110} x2={X(v)} y2={135} stroke={TINTA} strokeWidth={3} />
              <text x={X(v)} y={165} textAnchor="middle" fontFamily={MONO} fontSize={26} fill={TINTA}>
                {v}
              </text>
            </g>
          ))}
        </g>
        {[1, 2, 3, 4, 5, 6, 8, 10].map((v) => (
          <g key={v}>
            <line x1={X(v)} y1={75} x2={X(v)} y2={100} stroke={TINTA} strokeWidth={3} />
            <text x={X(v)} y={62} textAnchor="middle" fontFamily={MONO} fontSize={26} fill={TINTA}>
              {v}
            </text>
          </g>
        ))}
        {pR > 0.95 && <line x1={X(6)} y1={20} x2={X(6)} y2={190} stroke={C.coral} strokeWidth={4} />}
        {pR > 0.95 && (
          <text x={X(6) + 14} y={220} fontFamily={MONO} fontWeight={800} fontSize={28} fill={C.coral}>
            2 × 3 = 6
          </text>
        )}
      </svg>
    );
  } else if (frame < c4.at) {
    cuerpo = (
      <div style={{ display: "flex", alignItems: "center", gap: 50 }}>
        <Persona nombre="Blaise Pascal" datos="1642 · Rouen, Francia" at={c2.at} ancho={440} />
        {frame >= c3.at && (
          <Col gap={14} align="center">
            <Odometro de={199} a={200} at={c3.at + c3.frames * 0.35} dur={c3.frames * 0.5} />
            <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 38, color: C.ink }}>199 + 1 → acarreo → 200</div>
          </Col>
        )}
      </div>
    );
  } else if (frame < c5.at) {
    // tambor escalonado de Leibniz: 9 escalones de distinto largo
    cuerpo = (
      <div style={{ display: "flex", alignItems: "center", gap: 50 }}>
        <Persona nombre="Gottfried Leibniz" datos="1673 · el tambor escalonado" at={c4.at} ancho={480} />
        <Aparece at={c4.at + 20}>
          <svg width={560} height={230} viewBox="0 0 560 230">
            <rect x={20} y={40} width={500} height={150} rx={20} fill="#8d6a3a" />
            {Array.from({ length: 9 }).map((_, i) => (
              <rect key={i} x={40 + i * 54} y={60} width={32} height={20 + (i + 1) * 12} rx={6} fill="#e0b873" />
            ))}
            <text x={270} y={220} textAnchor="middle" fontFamily={MONO} fontSize={24} fill={C.dim}>
              multiplicar = sumar varias veces
            </text>
          </svg>
        </Aparece>
      </div>
    );
  } else {
    cuerpo = (
      <Col gap={18} align="center">
        <Persona nombre="Thomas de Colmar" datos="1820 · el aritmómetro" at={c5.at} ancho={520} />
        <Aparece at={c5.at + c5.frames * 0.55}>
          <Sticker bg={C.coral} color={C.ink} size={32}>
            pero una persona guiaba cada paso
          </Sticker>
        </Aparece>
      </Col>
    );
  }
  return (
    <Stage gap={40}>
      {linea}
      {cuerpo}
    </Stage>
  );
};

function useP0(frame: number, a: number, dur: number) {
  return Math.max(0, Math.min(1, (frame - a) / Math.max(1, dur)));
}

/** Tabla de diferencias de x² + x + 41. */
const TablaDif: React.FC<{ n: number; d1: boolean; d2: boolean; extra?: number; error?: number }> = ({ n, d1, d2, extra = 0, error }) => {
  const xs = Array.from({ length: n + extra }, (_, i) => i);
  const vals = xs.map((x) => (error !== undefined && x === error ? f(x) + 3 : f(x)));
  const dif1 = vals.slice(1).map((v, i) => v - vals[i]);
  const dif2 = dif1.slice(1).map((v, i) => v - dif1[i]);
  const celda = (t: string | number, color: string, key: string, bg = "transparent") => (
    <div key={key} style={{ height: 52, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONO, fontWeight: 800, fontSize: 36, color, background: bg, borderRadius: 8 }}>
      {t}
    </div>
  );
  const malo = (i: number) => error !== undefined && Math.abs(i - error) <= 1;
  return (
    <div style={{ display: "grid", gridTemplateColumns: "80px 140px 170px 170px", gap: "0 10px", background: `${C.bg2}ee`, borderRadius: 20, padding: "16px 22px", border: `3px solid ${SEPIA}55` }}>
      {celda("x", C.dim, "hx")}
      {celda("f(x)", C.ink, "hf")}
      {celda(d1 ? "1.ª dif" : "", SEPIA, "h1")}
      {celda(d2 ? "2.ª dif" : "", C.green, "h2")}
      {xs.map((x, i) => (
        <React.Fragment key={x}>
          {celda(x, C.dim, `x${x}`)}
          {celda(vals[i], i >= n ? C.yellow : error === x ? C.coral : C.ink, `v${x}`, error === x ? `${C.coral}33` : "transparent")}
          {celda(d1 && i < dif1.length ? dif1[i] : "", i >= n - 1 ? C.yellow : SEPIA, `a${x}`)}
          {celda(d2 && i < dif2.length ? dif2[i] : "", malo(i + 1) && error !== undefined ? C.coral : C.green, `b${x}`, malo(i + 1) && error !== undefined ? `${C.coral}22` : "transparent")}
        </React.Fragment>
      ))}
    </div>
  );
};

const Diferencias: React.FC<EscenaProps> = ({ lineas }) => {
  const [f1, f2, f3, f4] = lineas;
  const frame = useCurrentFrame();
  const n = frame < f2.at ? 0 : Math.min(8, 4 + Math.floor(((frame - f2.at) / f2.frames) * 6));
  return (
    <Stage direction="row" gap={70}>
      <Col gap={24}>
        <Words text="Diferencias *finitas*" size={66} align="left" accent={SEPIA} delay={f1.at} />
        <Aparece at={f1.at + 30}>
          <Formula tex={"f(x) = x^2 + x + 41"} size={56} />
        </Aparece>
        <Aparece at={f1.at + f1.frames * 0.5}>
          <Chip bg={C.yellow} size={30}>
            sin multiplicar: solo sumando
          </Chip>
        </Aparece>
        {frame >= f3.at && (
          <Aparece at={f3.at + f3.frames * 0.4}>
            <Card accent={C.green} style={{ padding: "12px 22px", maxWidth: 520 }}>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 30, color: C.ink }}>grado 2 → la 2.ª diferencia es constante</div>
            </Card>
          </Aparece>
        )}
        {frame >= f4.at && (
          <Aparece at={f4.at + 20}>
            <Formula tex={"14 + 2 = \\reg{16}, \\quad 97 + 16 = \\reg{113}"} size={44} />
          </Aparece>
        )}
        {frame >= f4.at + f4.frames * 0.5 && (
          <Aparece at={f4.at + f4.frames * 0.5}>
            <Chip bg={`${C.blue}33`} color={C.ink} size={24}>
              dato curioso: da números primos de x = 0 a 39
            </Chip>
          </Aparece>
        )}
      </Col>
      {n > 0 && <TablaDif n={n} d1={frame >= f2.at + f2.frames * 0.55} d2={frame >= f3.at} extra={frame >= f4.at + 20 ? 1 : 0} />}
    </Stage>
  );
};

const PASOS_MOTOR: [number, number, number][] = [
  [97, 16, 2],
  [113, 18, 2],
  [131, 20, 2],
];

const Motor: React.FC<EscenaProps> = ({ lineas }) => {
  const [m1, m2, m3, m4] = lineas;
  const frame = useCurrentFrame();
  if (frame < m3.at) {
    const s = (frame - m1.at) / 30;
    const k = Math.min(2, Math.max(0, ((frame - m2.at) / (m2.frames * 0.85)) * 2));
    const cam = camaraEn(
      [
        [0, { pos: [4.4, 1.8, 9.0], mira: [0.2, 0, 0], fov: 32 }],
        [8, { pos: [1.8, 1.0, 7.4], mira: [0, 0, 0], fov: 30 }],
        [16, { pos: [-1.8, 1.4, 7.6], mira: [0, 0, 0], fov: 30 }],
      ],
      s,
    );
    const fila = PASOS_MOTOR[Math.min(2, Math.round(k))];
    return (
      <>
        <Lienzo cam={cam} fondo="#120d08" ambiente={0.7} luz={{ pos: [3, 5, 6], intensidad: 2.8 }}>
          <MotorDiferencias pasos={PASOS_MOTOR} k={frame < m2.at ? 0 : k} s={frame >= m2.at ? (frame - m2.at) / 30 : 0} />
        </Lienzo>
        <div style={{ position: "absolute", left: 70, top: 120, display: "flex", flexDirection: "column", gap: 14 }}>
          <Aparece at={m1.at + 10}>
            <div style={{ background: "#0b1020dd", borderRadius: 20, padding: "16px 26px", border: `3px solid ${SEPIA}88` }}>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 44, color: C.ink }}>Motor de diferencias</div>
              <div style={{ fontFamily: MONO, fontSize: 28, color: SEPIA }}>propuesto en 1822</div>
            </div>
          </Aparece>
        </div>
        <div style={{ position: "absolute", right: 70, top: 130, display: "flex", gap: 14 }}>
          {["valor", "1.ª dif", "2.ª dif"].map((t, i) => (
            <Aparece key={t} at={m1.at + 30 + i * 10}>
              <div style={{ background: "#0b1020dd", borderRadius: 14, padding: "8px 16px", border: `2px solid ${[C.yellow, SEPIA, C.green][i]}88`, textAlign: "center" }}>
                <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 24, color: [C.yellow, SEPIA, C.green][i] }}>{t}</div>
                <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 40, color: C.ink }}>{fila[i]}</div>
              </div>
            </Aparece>
          ))}
        </div>
        <Nota>Reconstrucción animada simplificada</Nota>
      </>
    );
  }
  const hitos = [
    { a: "1822", t: "propuesto", c: C.blue, at: m3.at },
    { a: "1833", t: "proyecto detenido", c: C.coral, at: m3.at + m3.frames * 0.6 },
    { a: "1991", t: "Londres lo construye con sus planos", c: C.green, at: m4.at },
  ];
  return (
    <Stage gap={36}>
      <Words text="¿Funcionaba?" size={70} accent={SEPIA} delay={m3.at} />
      <div style={{ display: "flex", gap: 26 }}>
        {hitos.map((h) => (
          <Aparece key={h.a} at={h.at}>
            <Card accent={h.c} style={{ width: 460, textAlign: "center", padding: "22px 16px" }}>
              <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 54, color: h.c }}>{h.a}</div>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 32, color: C.ink }}>{h.t}</div>
            </Card>
          </Aparece>
        ))}
      </div>
      {frame >= m4.at + m4.frames * 0.4 && (
        <Aparece at={m4.at + m4.frames * 0.4}>
          <div style={{ display: "flex", gap: 16 }}>
            <Chip bg={SEPIA} color={C.bg} size={32}>
              ~8,000 piezas
            </Chip>
            <Chip bg={SEPIA} color={C.bg} size={32}>
              ~5 toneladas
            </Chip>
            <Chip bg={C.green} color={C.bg} size={32}>
              ¡funciona!
            </Chip>
          </div>
        </Aparece>
      )}
      <Nota>Fuente: Science Museum, Londres (Motor de Diferencias n.º 2)</Nota>
    </Stage>
  );
};

/** Tarjeta perforada dibujada. */
const Tarjeta: React.FC<{ semilla: number; x?: number }> = ({ semilla, x = 0 }) => (
  <svg width={300} height={150} viewBox="0 0 300 150" style={{ translate: `${x}px 0` }}>
    <rect x={0} y={0} width={300} height={150} rx={10} fill={PAPEL} />
    {Array.from({ length: 4 }).map((_, r) =>
      Array.from({ length: 10 }).map((__, c) =>
        (c * 7 + r * 3 + semilla) % 5 < 2 ? <circle key={`${r}-${c}`} cx={24 + c * 28} cy={30 + r * 30} r={8} fill="#2a1d10" /> : null,
      ),
    )}
  </svg>
);

const Analitica: React.FC<EscenaProps> = ({ lineas }) => {
  const [a1, a2, a3, a4] = lineas;
  const frame = useCurrentFrame();
  if (frame < a2.at) {
    const s = (frame - a1.at) / 30;
    const cam = camaraEn(
      [
        [0, { pos: [0, 2.6, 10.5], mira: [0, 0, 0], fov: 34 }],
        [12, { pos: [2.4, 2.2, 9.0], mira: [0, 0, 0], fov: 34 }],
      ],
      s,
    );
    return (
      <>
        <Lienzo cam={cam} fondo="#120d08" ambiente={0.7} luz={{ pos: [2, 6, 6], intensidad: 2.6 }}>
          <MaquinaAnalitica s={s} />
        </Lienzo>
        <div style={{ position: "absolute", left: 70, top: 120 }}>
          <Aparece at={a1.at + 10}>
            <div style={{ background: "#0b1020dd", borderRadius: 20, padding: "16px 26px", border: `3px solid ${SEPIA}88` }}>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 44, color: C.ink }}>Máquina analítica</div>
              <div style={{ fontFamily: MONO, fontSize: 28, color: SEPIA }}>1837 · nunca se construyó</div>
            </div>
          </Aparece>
        </div>
        <Nota>Reconstrucción animada (vista general simplificada)</Nota>
      </>
    );
  }
  if (frame < a3.at) {
    return (
      <Stage gap={36}>
        <Words text="Almacén y *molino*" size={66} accent={SEPIA} delay={a2.at} />
        <Diagrama at={a2.at + 20} etiquetas={["tarjetas", "molino", "almacén", "impresora"]} programa="TARJETAS = PROGRAMA" />
        <Aparece at={a2.at + a2.frames * 0.6}>
          <Chip bg={C.purple} color={C.bg} size={30}>
            almacén = memoria · molino = procesador
          </Chip>
        </Aparece>
      </Stage>
    );
  }
  const pT = useP0(frame, a3.at + 20, a3.frames * 0.7);
  return (
    <Stage gap={34}>
      <Epoca at={a3.at}>1804 · telar de Jacquard</Epoca>
      <div style={{ display: "flex", gap: 20, overflow: "hidden", width: 1300 }}>
        {[0, 1, 2, 3, 4].map((k) => (
          <Aparece key={k} at={a3.at + 10 + k * 8}>
            <Tarjeta semilla={k} x={-pT * 320} />
          </Aparece>
        ))}
      </div>
      <Aparece at={a3.at + a3.frames * 0.5}>
        <Sticker bg={C.yellow} size={34}>
          cambias las tarjetas → cambias el programa
        </Sticker>
      </Aparece>
      {frame >= a4.at && (
        <div style={{ display: "flex", gap: 20 }}>
          {["si el resultado es negativo → salta", "repetir pasos"].map((t, i) => (
            <Aparece key={t} at={a4.at + 10 + i * a4.frames * 0.3}>
              <Card accent={C.blue} style={{ padding: "14px 26px" }}>
                <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 34, color: C.ink }}>{t}</div>
                <div style={{ fontFamily: MONO, fontSize: 24, color: C.blue }}>{i ? "bucles" : "condiciones"}</div>
              </Card>
            </Aparece>
          ))}
        </div>
      )}
    </Stage>
  );
};

const Ada: React.FC<EscenaProps> = ({ lineas }) => {
  const [l1, l2, l3] = lineas;
  const frame = useCurrentFrame();
  const notas = ["A", "B", "C", "D", "E", "F", "G"];
  const pasos = [
    ["1", "×", "V2 × V3", "V4"],
    ["2", "−", "V4 − V1", "V5"],
    ["3", "+", "V5 + V1", "V6"],
    ["4", "÷", "V5 ÷ V6", "V11"],
  ];
  if (frame >= l3.at) {
    return (
      <Stage gap={34}>
        <Papiro style={{ maxWidth: 1300, padding: "36px 56px" }}>
          <div style={{ fontFamily: "serif", fontStyle: "italic", fontSize: 50, lineHeight: 1.35 }}>
            La máquina podría trabajar con cualquier cosa cuyas reglas se expresen con símbolos… incluso componer música.
          </div>
          <div style={{ fontFamily: MONO, fontSize: 28, marginTop: 16 }}>— idea de Ada Lovelace, Nota A (paráfrasis)</div>
        </Papiro>
        <Aparece at={l3.at + l3.frames * 0.55}>
          <Sticker bg={C.purple} color={C.bg} size={34}>
            no solo números: símbolos
          </Sticker>
        </Aparece>
      </Stage>
    );
  }
  return (
    <Stage direction="row" gap={60}>
      <Col gap={22}>
        <Epoca at={l1.at}>1843 · Londres</Epoca>
        <Persona nombre="Ada Lovelace" datos="1815–1852 · matemática" at={l1.at} ancho={520} />
        <Aparece at={l1.at + 30}>
          <div style={{ display: "flex", gap: 10 }}>
            {notas.map((n, i) => (
              <div key={n} style={{ width: 62, height: 62, borderRadius: 12, background: n === "G" && frame >= l2.at ? C.yellow : `${C.bg2}ee`, border: `2px solid ${SEPIA}88`, fontFamily: FONT, fontWeight: 900, fontSize: 34, color: n === "G" && frame >= l2.at ? C.bg : C.ink, display: "flex", alignItems: "center", justifyContent: "center", opacity: frame >= l1.at + 30 + i * 6 ? 1 : 0 }}>
                {n}
              </div>
            ))}
          </div>
        </Aparece>
        <Aparece at={l1.at + l1.frames * 0.6}>
          <Chip bg={SEPIA} color={C.bg} size={28}>
            notas: el triple de largo que el artículo
          </Chip>
        </Aparece>
      </Col>
      {frame >= l2.at && (
        <Col gap={18}>
          <Aparece at={l2.at}>
            <Papiro style={{ width: 640, padding: "18px 26px" }}>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 30, marginBottom: 8 }}>Nota G (simplificada)</div>
              {pasos.map((p, i) => (
                <div key={i} style={{ display: "grid", gridTemplateColumns: "50px 50px 260px 100px", fontFamily: MONO, fontWeight: 700, fontSize: 30, padding: "2px 0", color: i === 3 && frame >= l2.at + l2.frames * 0.7 ? "#b4301f" : TINTA, background: i === 3 && frame >= l2.at + l2.frames * 0.7 ? "#ff6b5b33" : "transparent" }}>
                  {p.map((t, j) => (
                    <span key={j}>{t}</span>
                  ))}
                </div>
              ))}
            </Papiro>
          </Aparece>
          <Aparece at={l2.at + l2.frames * 0.35}>
            <Formula tex={"B_2 = \\tfrac{1}{6},\\; B_4 = -\\tfrac{1}{30},\\; B_6 = \\tfrac{1}{42},\\; \\reg{B_8 = -\\tfrac{1}{30}}"} size={44} />
          </Aparece>
          {frame >= l2.at + l2.frames * 0.7 && (
            <Aparece at={l2.at + l2.frames * 0.7}>
              <Sticker bg={C.coral} color={C.ink} size={30}>
                el primer programa… con el primer bug
              </Sticker>
            </Aparece>
          )}
        </Col>
      )}
    </Stage>
  );
};

const Mito: React.FC<EscenaProps> = ({ lineas }) => {
  const [x1, x2] = lineas;
  const frame = useCurrentFrame();
  return (
    <Stage gap={34}>
      <Sticker bg={C.coral} color={C.ink} size={44}>
        MITO
      </Sticker>
      {frame < x2.at ? (
        <>
          <div style={{ position: "relative" }}>
            <Words text="«La máquina de Babbage nunca habría funcionado»" size={52} delay={x1.at} />
            {frame >= x1.at + x1.frames * 0.3 && <div style={{ position: "absolute", left: -10, right: -10, top: "50%", height: 8, background: C.coral, rotate: "-2deg" }} />}
          </div>
          <Aparece at={x1.at + x1.frames * 0.55}>
            <Card accent={C.green} style={{ padding: "16px 30px" }}>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 34, color: C.ink }}>1991: hecha con sus planos y la precisión de su época → funciona</div>
            </Card>
          </Aparece>
        </>
      ) : (
        <>
          <Words text="¿Ada, la *primera* programadora?" size={58} accent={SEPIA} delay={x2.at} />
          <div style={{ display: "flex", gap: 30 }}>
            {[
              ["Babbage escribió borradores de programas antes", C.dim],
              ["La Nota G fue el primero publicado, y su visión, la más general", C.yellow],
            ].map(([t, c], i) => (
              <Aparece key={t} at={x2.at + 20 + i * x2.frames * 0.4}>
                <Card accent={c} style={{ width: 560, padding: "18px 24px" }}>
                  <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 32, color: C.ink, lineHeight: 1.3 }}>{t}</div>
                </Card>
              </Aparece>
            ))}
          </div>
        </>
      )}
    </Stage>
  );
};

const Hoy: React.FC<EscenaProps> = ({ lineas }) => {
  const [h1] = lineas;
  const items: [string, string, string][] = [
    ["199+1", "el acarreo", "en cada suma del procesador"],
    ["RAM + CPU", "almacén y molino", "memoria y procesador"],
    ["software", "tarjetas", "cambias el programa, no la máquina"],
    ["bug", "Nota G", "desde el primer programa"],
  ];
  return (
    <Stage gap={36}>
      <Words text="¿Qué queda *hoy*?" size={72} accent={SEPIA} delay={h1.at} />
      <div style={{ display: "flex", gap: 24 }}>
        {items.map(([a, b, c], i) => (
          <Aparece key={a} at={h1.at + 15 + (i * h1.frames * 0.8) / 4}>
            <Card accent={SEPIA} style={{ width: 380, textAlign: "center", padding: "26px 16px" }}>
              <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 46, color: C.ink }}>{a}</div>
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
  const [p1, p2] = lineas;
  const frame = useCurrentFrame();
  return (
    <Stage direction="row" gap={60}>
      <Col gap={22}>
        <Chip bg={C.purple} color={C.bg} size={28}>
          PLUS · CIENCIA DE DATOS
        </Chip>
        <Words text="Diferencias: detector de *datos sucios*" size={54} align="left" accent={C.purple} delay={p1.at} />
        {frame >= p2.at && (
          <Aparece at={p2.at + p2.frames * 0.3}>
            <Card accent={C.coral} style={{ padding: "14px 24px", maxWidth: 560 }}>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 30, color: C.ink }}>alguien copió 64 en vez de 61: el patrón se rompe justo ahí</div>
            </Card>
          </Aparece>
        )}
      </Col>
      <Aparece at={p1.at + 30}>
        <TablaDif n={8} d1 d2={frame >= p2.at} error={frame >= p2.at ? 4 : undefined} />
      </Aparece>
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
          <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 84 }}>1, 4, 9, 16, ?</div>
          <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 38, marginTop: 10 }}>solo sumando, con diferencias</div>
        </Papiro>
      }
      ideas={["Computadora: entrada, proceso, memoria, salida y programa", "Calculadoras: Napier, Pascal (acarreo), Leibniz, aritmómetro", "Babbage: motor de diferencias y máquina analítica · Ada: el primer programa"]}
    />
  );
};

export const H03 = leerGuion(guion);

export const H03Babbage: React.FC = () => (
  <VideoLargo
    guion={H03}
    escenas={{
      gancho: Gancho,
      serie: () => <SerieHistoria n={3} unidad="PUA · Unidad II · temas 2.1, 2.2 y 2.3.2" />,
      recuerda: RecuerdaEsc,
      definicion: Definicion,
      calculadoras: Calculadoras,
      diferencias: Diferencias,
      motor: Motor,
      analitica: Analitica,
      ada: Ada,
      mito: Mito,
      hoy: Hoy,
      plus: Plus,
      reto: Quiz,
      cierre: (p) => <CierreCurso {...p} n={4} titulo="Boole, binario y *compuertas*" sub="De los engranajes a los interruptores" />,
    }}
  />
);
