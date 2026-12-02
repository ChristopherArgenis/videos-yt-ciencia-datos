import React from "react";
import { useCurrentFrame } from "remotion";
import { Card, Stage, Sticker, Words } from "../kit/kit";
import { leerGuion, VideoLargo, type EscenaProps } from "../kit/largo";
import { Aparece, Chip, Codigo, useP } from "../kit/futbol";
import { CierreCurso, COL, Nota, RetoResumen } from "../kit/curso";
import { Col, Epoca, Papiro, Persona, SEPIA, SerieHistoria } from "../kit/historia";
import { Lienzo } from "../kit/three/Lienzo";
import { camaraEn } from "../kit/three/Camara";
import { SalaENIAC } from "../kit/three/Historia3D";
import { Humanoide, type Aspecto } from "../kit/three/Humanoide";
import { LEE, SENALA_FRENTE } from "../kit/three/poses";
import { C, FONT, MONO } from "../kit/theme";
import guion from "../guiones/h05-generaciones.json";

// Historia de la Computación #5 · Generaciones y Von Neumann (PUA Unidad II: 2.4, 2.5, 2.6, 2.9).
// 3D solo en la sala de ENIAC.

const p0 = (frame: number, a: number, dur: number) => Math.max(0, Math.min(1, (frame - a) / Math.max(1, dur)));

const PROGRAMADORAS: Aspecto[] = [
  { piel: "#e8c1a0", torso: "#3d5a80", brazos: "#3d5a80", cuello: "#f1f1f1", pantalon: "#2b2d42", zapatos: "#1b1b1b", cabello: "#3b2a22", peinado: "chongo" },
  { piel: "#d9a57f", torso: "#8d5b4c", brazos: "#8d5b4c", cuello: "#f1f1f1", pantalon: "#3a3a3a", zapatos: "#1b1b1b", cabello: "#1f1612", peinado: "chongo" },
  { piel: "#f0cfb3", torso: "#5c7a5c", brazos: "#5c7a5c", cuello: "#f1f1f1", pantalon: "#2f2f2f", zapatos: "#1b1b1b", cabello: "#6b4a2a", peinado: "chongo" },
];

const Gancho: React.FC<EscenaProps> = ({ lineas }) => {
  const [g1, g2, g3] = lineas;
  const frame = useCurrentFrame();
  const eniac = [
    ["~27 toneladas", g1.at + 20],
    ["~167 m²", g1.at + g1.frames * 0.5],
    ["~18,000 válvulas", g2.at],
    ["~5,000 sumas/s", g2.at + g2.frames * 0.35],
  ] as const;
  return (
    <Stage gap={36}>
      <div style={{ display: "flex", gap: 60, alignItems: "flex-end" }}>
        <Col gap={16} align="center">
          <svg width={420} height={260} viewBox="0 0 420 260">
            <polygon points="20,120 210,20 400,120" fill={SEPIA} />
            <rect x={50} y={120} width={320} height={130} fill={`${SEPIA}aa`} />
            <rect x={180} y={170} width={60} height={80} fill={C.bg} />
          </svg>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 44, color: SEPIA }}>ENIAC · 1946</div>
          {eniac.map(([t, at]) => (
            <Aparece key={t} at={at}>
              <Chip bg={`${SEPIA}33`} color={C.ink} size={30}>
                {t}
              </Chip>
            </Aparece>
          ))}
        </Col>
        <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 70, color: C.dim, marginBottom: 120 }}>vs</span>
        {frame >= g2.at + g2.frames * 0.6 && (
          <Aparece at={g2.at + g2.frames * 0.6}>
            <Col gap={16} align="center">
              <svg width={130} height={240} viewBox="0 0 130 240">
                <rect x={10} y={10} width={110} height={220} rx={20} fill={C.bg2} stroke={C.blue} strokeWidth={6} />
                <rect x={22} y={30} width={86} height={170} rx={6} fill={`${C.blue}44`} />
              </svg>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 44, color: C.blue }}>tu celular</div>
              <Chip bg={`${C.blue}33`} color={C.ink} size={30}>
                miles de millones / s
              </Chip>
            </Col>
          </Aparece>
        )}
      </div>
      {frame >= g3.at && (
        <Aparece at={g3.at}>
          <Sticker bg={C.yellow} size={36}>
            4 saltos de tecnología + 1 idea de diseño
          </Sticker>
        </Aparece>
      )}
    </Stage>
  );
};

const RecuerdaEsc: React.FC<EscenaProps> = ({ lineas }) => {
  const [r1] = lineas;
  const iconos = [
    ["válvula", "1940s"],
    ["transistor", "1950s"],
    ["circuito integrado", "1960s"],
    ["microprocesador", "1971"],
  ];
  return (
    <Stage gap={34}>
      <Aparece at={r1.at}>
        <Chip bg={C.blue} color={C.ink} size={30}>
          RECUERDA
        </Chip>
      </Aparece>
      <Words text="Con compuertas se puede *sumar*" size={62} accent={C.blue} delay={r1.at} />
      <Aparece at={r1.at + r1.frames * 0.45}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 40, color: SEPIA }}>¿con qué se hacen los interruptores?</div>
      </Aparece>
      <div style={{ display: "flex", gap: 20 }}>
        {iconos.map(([t, a], i) => (
          <Aparece key={t} at={r1.at + r1.frames * 0.6 + i * 8}>
            <Card accent={SEPIA} style={{ width: 300, textAlign: "center", padding: "16px 8px" }}>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 32, color: C.ink }}>{t}</div>
              <div style={{ fontFamily: MONO, fontSize: 26, color: SEPIA }}>{a}</div>
            </Card>
          </Aparece>
        ))}
      </div>
    </Stage>
  );
};

/** Válvula de vacío dibujada (2D). */
const Valvula: React.FC<{ on: number }> = ({ on }) => (
  <svg width={200} height={320} viewBox="0 0 200 320">
    <path d="M 50 260 L 50 90 Q 50 20 100 20 Q 150 20 150 90 L 150 260 Z" fill="#cfd8e366" stroke="#cfd8e3" strokeWidth={4} />
    <rect x={40} y={260} width={120} height={40} rx={6} fill="#3a3a3a" />
    {[70, 100, 130].map((x) => (
      <line key={x} x1={x} y1={300} x2={x} y2={318} stroke="#c9a14a" strokeWidth={6} />
    ))}
    <path d="M 80 230 L 80 120 Q 100 100 120 120 L 120 230" fill="none" stroke={on ? "#ff8a1e" : "#777"} strokeWidth={6} style={{ filter: on ? "drop-shadow(0 0 14px #ff8a1e)" : "none" }} />
    <rect x={70} y={140} width={60} height={70} fill="none" stroke="#9aa5b1" strokeWidth={3} />
  </svg>
);

const Gen1: React.FC<EscenaProps> = ({ lineas }) => {
  const [e1, e2, e3] = lineas;
  const frame = useCurrentFrame();
  if (frame < e1.at + e1.frames * 0.55) {
    return (
      <Stage direction="row" gap={70}>
        <Valvula on={frame >= e1.at + 30 ? 1 : 0} />
        <Col gap={20}>
          <Chip bg={SEPIA} color={C.bg} size={32}>
            1.ª GENERACIÓN · válvulas de vacío
          </Chip>
          <Words text="Un interruptor *sin partes que se muevan*" size={54} align="left" accent={SEPIA} delay={e1.at} />
          <Aparece at={e1.at + e1.frames * 0.3}>
            <Chip bg={C.coral} color={C.ink} size={28}>
              se calienta y se funde, como un foco
            </Chip>
          </Aparece>
        </Col>
      </Stage>
    );
  }
  // 3D: sala de ENIAC
  const t0 = e1.at + e1.frames * 0.55;
  const s = (frame - t0) / 30;
  const cam = camaraEn(
    [
      [0, { pos: [0, 2.6, 7.5], mira: [0, 1.3, -2], fov: 46 }],
      [9, { pos: [-1.8, 1.9, 3.6], mira: [0.6, 1.3, -3.2], fov: 44 }],
      [20, { pos: [2.2, 1.8, 2.4], mira: [-1.6, 1.4, -2.6], fov: 44 }],
    ],
    s,
  );
  return (
    <>
      <Lienzo cam={cam} fondo="#15110c" ambiente={0.55} luz={{ pos: [2, 6, 4], intensidad: 1.8, color: "#ffe2b0" }}>
        <SalaENIAC>
          <Humanoide pose={{ ...SENALA_FRENTE, pos: [-1.2, 0.925, -2.6], rotY: Math.PI }} aspecto={PROGRAMADORAS[0]} />
          <Humanoide pose={{ ...SENALA_FRENTE, pos: [1.4, 0.925, -2.6], rotY: Math.PI + 0.2 }} aspecto={PROGRAMADORAS[1]} />
          <Humanoide pose={{ ...LEE, pos: [-3.0, 0.925, -0.8], rotY: -Math.PI / 2 }} aspecto={PROGRAMADORAS[2]} />
        </SalaENIAC>
      </Lienzo>
      <div style={{ position: "absolute", left: 70, top: 120, display: "flex", flexDirection: "column", gap: 14, maxWidth: 720 }}>
        <div style={{ background: "#0b1020dd", borderRadius: 20, padding: "16px 26px", border: `3px solid ${SEPIA}88` }}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 44, color: C.ink }}>ENIAC</div>
          <div style={{ fontFamily: MONO, fontSize: 26, color: SEPIA }}>Universidad de Pensilvania · 1945–46</div>
        </div>
        {frame >= e2.at + e2.frames * 0.3 && (
          <Aparece at={e2.at + e2.frames * 0.3}>
            <Chip bg={C.yellow} size={28}>
              programar = reconectar cables (días)
            </Chip>
          </Aparece>
        )}
        {frame >= e3.at && (
          <Aparece at={e3.at}>
            <div style={{ background: "#0b1020ee", borderRadius: 18, padding: "14px 22px", border: `3px solid ${C.purple}88` }}>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 28, color: C.purple }}>Las programadoras de ENIAC</div>
              <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 24, color: C.ink, lineHeight: 1.35 }}>
                Kathleen McNulty · Jean Jennings · Betty Snyder · Marlyn Wescoff · Frances Bilas · Ruth Lichterman
              </div>
            </div>
          </Aparece>
        )}
        {frame >= e3.at + e3.frames * 0.65 && (
          <Aparece at={e3.at + e3.frames * 0.65}>
            <Chip bg={SEPIA} color={C.bg} size={26}>
              UNIVAC I (1951): de las primeras comerciales
            </Chip>
          </Aparece>
        )}
      </div>
      <Nota>Reconstrucción animada simplificada</Nota>
    </>
  );
};

const GENS = [
  { n: "2.ª", t: "TRANSISTORES", a: "1947 → 1959", e: "IBM 7090", s: "del tamaño de un refrigerador", c: C.blue },
  { n: "3.ª", t: "CIRCUITOS INTEGRADOS", a: "1958–59 → 1964", e: "IBM System/360", s: "muchos transistores en una pastilla", c: C.green },
  { n: "4.ª", t: "MICROPROCESADOR", a: "1971", e: "Intel 4004 · 2,300 transistores", s: "una CPU entera en un chip", c: C.yellow },
];

const Gen234: React.FC<EscenaProps> = ({ lineas }) => {
  const [t1, t2, t3, t4] = lineas;
  const frame = useCurrentFrame();
  const ats = [t1.at, t2.at, t3.at];
  const activo = frame >= t3.at ? 2 : frame >= t2.at ? 1 : 0;
  const pT = p0(frame, t4.at, t4.frames * 0.7);
  return (
    <Stage gap={32}>
      <div style={{ display: "flex", gap: 26 }}>
        {GENS.map((g, i) => (
          <Aparece key={g.n} at={ats[i]}>
            <Card accent={g.c} style={{ width: 520, padding: "20px 24px", opacity: i === activo || frame >= t4.at ? 1 : 0.45, boxShadow: i === activo ? `0 0 40px ${g.c}55` : "none" }}>
              <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 30, color: g.c }}>{g.n} GENERACIÓN</div>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 40, color: C.ink }}>{g.t}</div>
              <div style={{ fontFamily: MONO, fontSize: 26, color: SEPIA, marginTop: 6 }}>{g.a}</div>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 28, color: C.ink, marginTop: 8 }}>{g.e}</div>
              <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 24, color: C.dim }}>{g.s}</div>
            </Card>
          </Aparece>
        ))}
      </div>
      {frame >= t4.at && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14, width: 1200 }}>
          {[
            ["tamaño", 1 - 0.85 * pT, C.coral],
            ["velocidad", 0.15 + 0.85 * pT, C.green],
            ["precio", 1 - 0.8 * pT, C.yellow],
          ].map(([t, v, c]) => (
            <div key={t as string} style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <span style={{ width: 200, fontFamily: FONT, fontWeight: 800, fontSize: 32, color: C.ink }}>{t}</span>
              <div style={{ height: 30, width: 900 * (v as number), background: c as string, borderRadius: 15 }} />
            </div>
          ))}
        </div>
      )}
    </Stage>
  );
};

const Gen5: React.FC<EscenaProps> = ({ lineas }) => {
  const [q1] = lineas;
  const frame = useCurrentFrame();
  return (
    <Stage gap={34}>
      <Chip bg={C.purple} color={C.bg} size={32}>
        5.ª GENERACIÓN (en debate)
      </Chip>
      <div style={{ display: "flex", gap: 40, alignItems: "center" }}>
        <Col gap={20}>
          <Aparece at={q1.at + q1.frames * 0.15}>
            <Card accent={C.purple} style={{ width: 640, padding: "18px 24px" }}>
              <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 30, color: C.purple }}>1982 · Japón</div>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 32, color: C.ink }}>Proyecto de Quinta Generación: IA y procesamiento paralelo</div>
            </Card>
          </Aparece>
          <Aparece at={q1.at + q1.frames * 0.55}>
            <Card accent={C.blue} style={{ width: 640, padding: "18px 24px" }}>
              <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 30, color: C.blue }}>hoy</div>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 32, color: C.ink }}>muchos núcleos · tarjetas gráficas · chips para IA</div>
            </Card>
          </Aparece>
        </Col>
        <svg width={360} height={360} viewBox="0 0 360 360">
          <rect x={20} y={20} width={320} height={320} rx={24} fill={C.bg2} stroke={C.dim} strokeWidth={4} />
          {Array.from({ length: 8 }).map((_, i) => {
            const on = frame >= q1.at + q1.frames * 0.6 + (i % 2) * 6;
            return <rect key={i} x={45 + (i % 4) * 72} y={80 + Math.floor(i / 4) * 120} width={56} height={90} rx={10} fill={on ? C.green : C.bg} stroke={C.green} strokeWidth={3} />;
          })}
        </svg>
      </div>
    </Stage>
  );
};

// ---------- Von Neumann ----------
const MEM = ["LOAD 5", "ADD 6", "STORE 7", "HALT", "", "2", "3", "?"];

const VonNeumann: React.FC<EscenaProps> = ({ lineas }) => {
  const [v1, v2, v3, v4, v5] = lineas;
  const frame = useCurrentFrame();
  if (frame < v2.at) {
    return (
      <Stage gap={30}>
        <Epoca at={v1.at}>1945 · Princeton</Epoca>
        <Persona nombre="John von Neumann" datos="1903–1957 · Budapest → Princeton" at={v1.at} ancho={640} />
        <Aparece at={v1.at + v1.frames * 0.35}>
          <Papiro style={{ padding: "18px 40px" }}>
            <div style={{ fontFamily: "serif", fontStyle: "italic", fontSize: 44 }}>First Draft of a Report on the EDVAC</div>
          </Papiro>
        </Aparece>
        <Aparece at={v1.at + v1.frames * 0.65}>
          <Sticker bg={C.yellow} size={36}>
            el programa, en la misma memoria que los datos
          </Sticker>
        </Aparece>
      </Stage>
    );
  }
  // ciclo: 3 instrucciones × (buscar, decodificar, ejecutar)
  const tc = p0(frame, v3.at + 15, v3.frames * 0.85) * 9;
  const paso = Math.min(8, Math.floor(tc));
  const instr = Math.floor(paso / 3);
  const fase = frame < v3.at ? -1 : paso % 3;
  const acc = frame < v3.at ? 0 : instr === 0 ? (fase === 2 ? 2 : 0) : instr === 1 ? (fase === 2 ? 5 : 2) : 5;
  const m7 = frame >= v3.at && instr === 2 && fase === 2 ? "5" : frame >= v4.at ? "5" : "?";
  const fases = ["BUSCAR", "DECODIFICAR", "EJECUTAR"];
  const pc = frame < v3.at ? 0 : Math.min(3, instr + (fase === 2 && paso === 8 ? 1 : 0));
  const cuello = frame >= v5.at;
  return (
    <Stage gap={20}>
      <div style={{ display: "flex", gap: 40, alignItems: "center", scale: "1.3", marginBottom: 60 }}>
        {/* CPU */}
        <Aparece at={v2.at}>
          <Card accent={C.blue} style={{ width: 460, padding: "18px 22px" }}>
            <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: C.blue }}>CPU</div>
            <div style={{ display: "flex", gap: 12, marginTop: 10 }}>
              <div style={{ flex: 1, background: `${C.blue}22`, borderRadius: 12, padding: 10, fontFamily: FONT, fontWeight: 800, fontSize: 24, color: C.ink }}>
                unidad de control
                <div style={{ fontFamily: MONO, fontSize: 24, color: C.yellow, marginTop: 6 }}>PC = {pc}</div>
              </div>
              <div style={{ flex: 1, background: `${C.blue}22`, borderRadius: 12, padding: 10, fontFamily: FONT, fontWeight: 800, fontSize: 24, color: C.ink }}>
                ALU
                <div style={{ fontFamily: MONO, fontSize: 24, color: C.green, marginTop: 6 }}>ACC = {acc}</div>
              </div>
            </div>
            {fase >= 0 && (
              <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                {fases.map((f, i) => (
                  <div key={f} style={{ flex: 1, textAlign: "center", borderRadius: 10, padding: "6px 2px", fontFamily: MONO, fontWeight: 800, fontSize: 20, background: i === fase ? C.yellow : C.bg2, color: i === fase ? C.bg : C.dim }}>
                    {f}
                  </div>
                ))}
              </div>
            )}
          </Card>
        </Aparece>
        {/* BUS */}
        <Aparece at={v2.at + v2.frames * 0.55}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <svg width={200} height={90} viewBox="0 0 200 90">
              {cuello ? (
                <path d="M 0 10 L 80 35 L 120 35 L 200 10 L 200 80 L 120 55 L 80 55 L 0 80 Z" fill={`${C.coral}55`} stroke={C.coral} strokeWidth={3} />
              ) : (
                <rect x={0} y={25} width={200} height={40} rx={8} fill={`${C.yellow}44`} stroke={C.yellow} strokeWidth={3} />
              )}
              {fase === 0 && <circle cx={200 - (tc % 1) * 200} cy={45} r={12} fill={C.yellow} />}
            </svg>
            <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 28, color: cuello ? C.coral : C.yellow }}>{cuello ? "cuello de botella" : "BUS"}</span>
          </div>
        </Aparece>
        {/* MEMORIA */}
        <Aparece at={v2.at + v2.frames * 0.3}>
          <Card accent={C.purple} style={{ width: 420, padding: "14px 18px" }}>
            <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 32, color: C.purple }}>MEMORIA</div>
            {MEM.map((m, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: 16,
                  fontFamily: MONO,
                  fontWeight: 700,
                  fontSize: 28,
                  padding: "2px 8px",
                  borderRadius: 6,
                  background: fase >= 0 && i === instr && fase === 0 ? `${C.yellow}44` : "transparent",
                  color: i < 4 ? C.ink : C.green,
                }}
              >
                <span style={{ width: 30, color: C.dim }}>{i}</span>
                <span>{i === 7 ? m7 : m}</span>
                <span style={{ marginLeft: "auto", fontSize: 20, color: C.dim }}>{i < 4 ? "programa" : i > 4 ? "dato" : ""}</span>
              </div>
            ))}
          </Card>
        </Aparece>
      </div>
      <Aparece at={v2.at + v2.frames * 0.75}>
        <Chip bg={`${C.dim}33`} color={C.ink} size={26}>
          + entrada y salida
        </Chip>
      </Aparece>
      {frame >= v4.at && frame < v5.at && (
        <Aparece at={v4.at + v4.frames * 0.45}>
          <Chip bg={SEPIA} color={C.bg} size={30}>
            21 jun 1948 · Manchester Baby: el primer programa almacenado que corrió
          </Chip>
        </Aparece>
      )}
      {cuello && (
        <Aparece at={v5.at + v5.frames * 0.6}>
          <Chip bg={C.green} color={C.bg} size={28}>
            hoy: memorias caché para disimularlo
          </Chip>
        </Aparece>
      )}
    </Stage>
  );
};

const GALERIA = [
  ["al-Juarismi", "~820 · algoritmo"],
  ["Charles Babbage", "1837 · máquina analítica"],
  ["Ada Lovelace", "1843 · primer programa"],
  ["George Boole", "1854 · álgebra lógica"],
  ["Alan Turing", "1936 · máquina de Turing"],
  ["Konrad Zuse", "1941 · Z3"],
  ["Claude Shannon", "1937 · lógica en circuitos"],
  ["John von Neumann", "1945 · programa almacenado"],
  ["Grace Hopper", "1952 · compilador"],
  ["Programadoras de ENIAC", "1945–46"],
];

const Personajes: React.FC<EscenaProps> = ({ lineas }) => {
  const [k1, k2, k3] = lineas;
  const frame = useCurrentFrame();
  const foco = frame >= k3.at ? ["Konrad Zuse", "Grace Hopper"] : frame >= k2.at ? ["Alan Turing"] : ["al-Juarismi", "Charles Babbage", "Ada Lovelace", "George Boole", "Claude Shannon"];
  const cab = p0(frame, k2.at + 30, k2.frames * 0.7);
  return (
    <Stage gap={26}>
      <Words text="Personajes más *influyentes*" size={60} accent={SEPIA} delay={k1.at} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 340px)", gap: 16, scale: "1.08" }}>
        {GALERIA.map(([n, d], i) => {
          const on = foco.includes(n);
          return (
            <Aparece key={n} at={k1.at + 10 + i * 5}>
              <div style={{ background: on ? `${SEPIA}33` : `${C.bg2}cc`, border: `3px solid ${on ? SEPIA : C.dim + "44"}`, borderLeft: `10px solid ${on ? SEPIA : C.dim + "66"}`, borderRadius: 14, padding: "10px 14px", opacity: on ? 1 : 0.55 }}>
                <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 34, color: C.ink, lineHeight: 1.1 }}>{n}</div>
                <div style={{ fontFamily: MONO, fontSize: 24, color: SEPIA }}>{d}</div>
              </div>
            </Aparece>
          );
        })}
      </div>
      {frame >= k2.at && frame < k3.at && (
        <Aparece at={k2.at + 20}>
          <svg width={900} height={140} viewBox="0 0 900 140">
            {Array.from({ length: 12 }).map((_, i) => (
              <g key={i}>
                <rect x={i * 74} y={50} width={70} height={70} fill={C.bg2} stroke={C.dim} strokeWidth={3} />
                <text x={i * 74 + 35} y={98} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={34} fill={C.ink}>
                  {[1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0, 1][i]}
                </text>
              </g>
            ))}
            <polygon points={`${35 + cab * 600},44 ${20 + cab * 600},10 ${50 + cab * 600},10`} fill={C.yellow} />
          </svg>
        </Aparece>
      )}
    </Stage>
  );
};

const PARAD = [
  ["CENTRALIZADA", "1960s–70s", "un mainframe, muchas terminales"],
  ["PERSONAL", "1980s", "una computadora por persona"],
  ["EN RED", "1990s", "cliente-servidor, internet"],
  ["MÓVIL Y NUBE", "2000s–10s", "celular y centros de datos"],
  ["UBICUA", "hoy", "sensores y objetos conectados"],
];

const Paradigmas: React.FC<EscenaProps> = ({ lineas }) => {
  const [d1, d2, d3] = lineas;
  const frame = useCurrentFrame();
  const n = frame >= d3.at ? 5 : frame >= d2.at ? 2 + Math.min(2, Math.floor(p0(frame, d2.at, d2.frames * 0.9) * 3)) : 1;
  return (
    <Stage gap={34}>
      <Words text="Paradigmas de la *computación*" size={62} accent={SEPIA} delay={d1.at} />
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        {PARAD.map(([t, a, s], i) => (
          <React.Fragment key={t}>
            <div style={{ opacity: i < n ? 1 : 0.2 }}>
              <Card accent={i === n - 1 ? C.yellow : SEPIA} style={{ width: 320, textAlign: "center", padding: "16px 8px" }}>
                <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 30, color: C.ink }}>{t}</div>
                <div style={{ fontFamily: MONO, fontSize: 24, color: SEPIA }}>{a}</div>
                <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 22, color: C.dim, marginTop: 4 }}>{s}</div>
              </Card>
            </div>
            {i < 4 && <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 40, color: i < n - 1 ? SEPIA : C.dim + "55" }}>→</span>}
          </React.Fragment>
        ))}
      </div>
      {frame >= d3.at + d3.frames * 0.5 && (
        <div style={{ display: "flex", gap: 16 }}>
          {["lo que viene: computación cuántica", "neuromórfica"].map((t, i) => (
            <Aparece key={t} at={d3.at + d3.frames * 0.5 + i * 10}>
              <Chip bg={C.purple} color={C.bg} size={28}>
                {t}
              </Chip>
            </Aparece>
          ))}
        </div>
      )}
    </Stage>
  );
};

const Mito: React.FC<EscenaProps> = ({ lineas }) => {
  const [x1, x2] = lineas;
  const frame = useCurrentFrame();
  const maqs = [
    ["Z3", "1941", "programable, con relés", x1.at + x1.frames * 0.3],
    ["ABC", "1942", "electrónica, no programable", x1.at + x1.frames * 0.65],
    ["Colossus", "1944", "electrónica, para descifrar", x2.at],
    ["ENIAC", "1945", "electrónica y de propósito general", x2.at + x2.frames * 0.4],
  ] as const;
  return (
    <Stage gap={30}>
      <Sticker bg={C.coral} color={C.ink} size={44}>
        MITO
      </Sticker>
      <div style={{ position: "relative" }}>
        <Words text="«ENIAC fue la primera computadora»" size={58} delay={x1.at} />
        {frame >= x1.at + x1.frames * 0.2 && <div style={{ position: "absolute", left: -10, right: -10, top: "50%", height: 8, background: C.coral, rotate: "-2deg" }} />}
      </div>
      <div style={{ display: "flex", gap: 20 }}>
        {maqs.map(([n, a, d, at]) => (
          <Aparece key={n} at={at}>
            <Card accent={n === "ENIAC" ? C.yellow : SEPIA} style={{ width: 360, textAlign: "center", padding: "18px 10px" }}>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 40, color: C.ink }}>{n}</div>
              <div style={{ fontFamily: MONO, fontSize: 28, color: SEPIA }}>{a}</div>
              <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 24, color: C.dim }}>{d}</div>
            </Card>
          </Aparece>
        ))}
      </div>
      {frame >= x2.at + x2.frames * 0.75 && (
        <Aparece at={x2.at + x2.frames * 0.75}>
          <Chip bg={C.yellow} size={30}>
            cada una fue la primera en algo
          </Chip>
        </Aparece>
      )}
    </Stage>
  );
};

const Hoy: React.FC<EscenaProps> = ({ lineas }) => {
  const [h1] = lineas;
  const items: [string, string][] = [
    ["Von Neumann", "en tu laptop y tu celular"],
    ["buscar → ejecutar", "miles de millones de veces/s"],
    ["caché", "contra el cuello de botella"],
    ["microprocesador", "desde 1971"],
  ];
  return (
    <Stage gap={36}>
      <Words text="¿Qué queda *hoy*?" size={72} accent={SEPIA} delay={h1.at} />
      <div style={{ display: "flex", gap: 24 }}>
        {items.map(([a, b], i) => (
          <Aparece key={a} at={h1.at + 15 + (i * h1.frames * 0.8) / 4}>
            <Card accent={SEPIA} style={{ width: 380, textAlign: "center", padding: "26px 16px" }}>
              <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 36, color: C.ink }}>{a}</div>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 26, color: SEPIA, marginTop: 6 }}>{b}</div>
            </Card>
          </Aparece>
        ))}
      </div>
    </Stage>
  );
};

const CHIPS: [string, number, number][] = [
  ["4004", 1971, 2300],
  ["8086", 1978, 29000],
  ["80386", 1985, 275000],
  ["Pentium", 1993, 3.1e6],
  ["Pentium 4", 2000, 42e6],
  ["Core 2 Duo", 2006, 291e6],
  ["Apple M1", 2020, 16e9],
];

const Moore: React.FC<{ log: number; recta: number }> = ({ log, recta }) => {
  const W = 900;
  const H = 440;
  const X = (a: number) => ((a - 1968) / (2024 - 1968)) * W;
  const lin = (v: number) => H - (v / 16e9) * H;
  const lg = (v: number) => H - ((Math.log10(v) - 3) / (10.5 - 3)) * H;
  const Y = (v: number) => lin(v) * (1 - log) + lg(v) * log;
  // recta ajustada: log2(t) = m·año + b, duplica cada ~2.14 años
  const m = 1 / 2.1447;
  const b0 = Math.log2(2300) - m * 1971;
  const yr = (a: number) => Math.pow(2, m * a + b0);
  return (
    <svg width={W + 320} height={H + 80} viewBox={`-160 -20 ${W + 320} ${H + 80}`}>
      <line x1={0} y1={H} x2={W} y2={H} stroke={C.dim} strokeWidth={3} />
      <line x1={0} y1={0} x2={0} y2={H} stroke={C.dim} strokeWidth={3} />
      {[1970, 1980, 1990, 2000, 2010, 2020].map((a) => (
        <text key={a} x={X(a)} y={H + 36} textAnchor="middle" fontFamily={MONO} fontSize={24} fill={C.dim}>
          {a}
        </text>
      ))}
      {log > 0.5
        ? [1e3, 1e5, 1e7, 1e9].map((v) => (
            <text key={v} x={-14} y={Y(v) + 8} textAnchor="end" fontFamily={MONO} fontSize={22} fill={C.dim}>
              {v >= 1e9 ? "mil M" : v >= 1e6 ? `${v / 1e6} M` : v >= 1e3 ? `${v / 1e3} mil` : v}
            </text>
          ))
        : [0, 8e9, 16e9].map((v) => (
            <text key={v} x={-14} y={Y(v) + 8} textAnchor="end" fontFamily={MONO} fontSize={22} fill={C.dim}>
              {v === 0 ? "0" : `${v / 1e9} mil M`}
            </text>
          ))}
      {recta > 0 && <line x1={X(1971)} y1={Y(yr(1971))} x2={X(1971 + (2020 - 1971) * recta)} y2={Y(yr(1971 + (2020 - 1971) * recta))} stroke={C.purple} strokeWidth={4} strokeDasharray="12 8" />}
      {CHIPS.map(([n, a, v]) => (
        <g key={n}>
          <circle cx={X(a)} cy={Y(v)} r={11} fill={C.yellow} stroke={C.bg} strokeWidth={3} />
          {(log > 0.5 || n === "Apple M1") && (
            <text x={X(a) + 14} y={Y(v) + (n === "Apple M1" ? 8 : -12)} fontFamily={FONT} fontWeight={800} fontSize={24} fill={C.ink}>
              {n}
            </text>
          )}
        </g>
      ))}
      <text x={20} y={10} textAnchor="start" fontFamily={MONO} fontSize={26} fill={C.purple}>
        {log > 0.5 ? "escala logarítmica" : "escala normal"}
      </text>
    </svg>
  );
};

const Plus: React.FC<EscenaProps> = ({ lineas }) => {
  const [p1, p2, p3] = lineas;
  const frame = useCurrentFrame();
  const log = useP(p2.at + 10, p2.at + 50);
  const recta = p0(frame, p2.at + p2.frames * 0.5, 40);
  if (frame >= p3.at) {
    return (
      <Stage gap={26}>
        <Chip bg={C.purple} color={C.bg} size={28}>
          PLUS · CIENCIA DE DATOS
        </Chip>
        <div style={{ width: 1240, background: "#060a16", border: `3px solid ${C.dim}44`, borderRadius: 24, padding: "22px 30px 28px" }}>
          <div style={{ display: "flex", gap: 10, marginBottom: 18 }}>
            {[C.coral, C.yellow, C.green].map((c) => (
              <div key={c} style={{ width: 18, height: 18, borderRadius: 9, background: c }} />
            ))}
            <span style={{ fontFamily: MONO, fontSize: 22, color: C.dim, marginLeft: 12 }}>python · numpy</span>
          </div>
          <Codigo at={p3.at} texto="anios = [1971, 1978, 1985, 1993, 2000, 2006, 2020]" dur={22} />
          <Codigo at={p3.at + 24} texto="t = [2.3e3, 2.9e4, 2.75e5, 3.1e6, 4.2e7, 2.91e8, 1.6e10]" dur={22} />
          <Codigo at={p3.at + 48} texto="1 / np.polyfit(anios, np.log2(t), 1)[0]" dur={22} />
          <Aparece at={p3.at + 74}>
            <div style={{ fontFamily: MONO, fontSize: 32, color: COL.salida, height: 46 }}>2.14  # años para duplicarse</div>
          </Aparece>
        </div>
        <Nota>Fuente: fichas técnicas de Intel y Apple (transistores por chip)</Nota>
      </Stage>
    );
  }
  return (
    <Stage gap={20}>
      <Chip bg={C.purple} color={C.bg} size={28}>
        PLUS · CIENCIA DE DATOS
      </Chip>
      <Words text="Transistores por chip · *Ley de Moore*" size={52} accent={C.purple} delay={p1.at} />
      <Aparece at={p1.at + 20}>
        <Moore log={log} recta={recta} />
      </Aparece>
      <Nota>Fuente: fichas técnicas de Intel y Apple (transistores por chip)</Nota>
    </Stage>
  );
};

const Quiz: React.FC<EscenaProps> = ({ lineas }) => {
  const [w1, w2] = lineas;
  const mem = ["0: LOAD 5", "1: ADD 6", "2: STORE 7", "3: HALT", "5: 4", "6: 9", "7: ?"];
  return (
    <RetoResumen
      etiqueta="QUIZ"
      atReto={w1.at}
      atResumen={w2.at}
      durResumen={w2.frames - 20}
      reto={
        <Card accent={C.yellow} style={{ padding: "24px 40px", display: "flex", gap: 40, alignItems: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {mem.map((m) => (
              <div key={m} style={{ fontFamily: MONO, fontWeight: 800, fontSize: 36, color: m.startsWith("7") ? C.yellow : C.ink }}>
                {m}
              </div>
            ))}
          </div>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 44, color: C.yellow, maxWidth: 420 }}>¿Qué número queda en la celda 7?</div>
        </Card>
      }
      ideas={["Generaciones: válvulas → transistores → circuitos integrados → microprocesador", "Von Neumann: programa y datos en la misma memoria; buscar, decodificar, ejecutar", "Paradigmas: centralizada → personal → red → móvil y nube → ubicua"]}
    />
  );
};

export const H05 = leerGuion(guion);

export const H05Generaciones: React.FC = () => (
  <VideoLargo
    guion={H05}
    escenas={{
      gancho: Gancho,
      serie: () => <SerieHistoria n={5} unidad="PUA · Unidad II · temas 2.4, 2.5, 2.6 y 2.9" />,
      recuerda: RecuerdaEsc,
      gen1: Gen1,
      gen234: Gen234,
      gen5: Gen5,
      vonneumann: VonNeumann,
      personajes: Personajes,
      paradigmas: Paradigmas,
      mito: Mito,
      hoy: Hoy,
      plus: Plus,
      reto: Quiz,
      cierre: (p) => <CierreCurso {...p} n={6} titulo="La historia del *software*" sub="Lenguajes, sistemas operativos e ingeniería de software" />,
    }}
  />
);
