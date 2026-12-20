import React from "react";
import { useCurrentFrame } from "remotion";
import { Card, Stage, Sticker, Words } from "../kit/kit";
import { leerGuion, VideoLargo, type EscenaProps } from "../kit/largo";
import { Aparece, Chip, useP } from "../kit/futbol";
import { CierreCurso, Nota, RetoResumen } from "../kit/curso";
import { Col, Epoca, Papiro, Retrato, SEPIA, SerieHistoria, TINTA } from "../kit/historia";
import { Lienzo } from "../kit/three/Lienzo";
import { camaraEn } from "../kit/three/Camara";
import { PilaListados } from "../kit/three/Historia3D";
import { Humanoide } from "../kit/three/Humanoide";
import { DE_PIE } from "../kit/three/poses";
import { C, FONT, MONO } from "../kit/theme";
import guion from "../guiones/h06-software.json";

// Historia de la Computación #6 · La historia del software (PUA Unidad III: 3.1, 3.1.1, 3.4, 3.5).
// Retratos ilustrados con IA (los mandó el dueño). 3D solo en la pila de listados del Apollo.

const p0 = (frame: number, a: number, dur: number) => Math.max(0, Math.min(1, (frame - a) / Math.max(1, dur)));
const R = (n: string) => `historia/h06/${n}.jpg`;

/** Editor de código dibujado: barra con título y líneas que se escriben. */
const Editor: React.FC<{ titulo: string; lineas: string[]; at: number; color?: string; ancho?: number; size?: number; tema?: "oscuro" | "verde" | "papel" }> = ({
  titulo,
  lineas,
  at,
  color = C.blue,
  ancho = 560,
  size = 30,
  tema = "oscuro",
}) => {
  const frame = useCurrentFrame();
  const bg = tema === "verde" ? "#041208" : tema === "papel" ? "#f1e6cc" : "#070b16";
  const fg = tema === "verde" ? "#45ff8a" : tema === "papel" ? TINTA : C.ink;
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
        <div style={{ background: bg, padding: "14px 18px", minHeight: lineas.length * size * 1.45 + 10 }}>
          {lineas.map((l, i) => {
            const vis = Math.max(0, Math.min(l.length, resto));
            resto -= l.length + 1;
            return (
              <div key={i} style={{ fontFamily: MONO, fontVariantLigatures: "none", fontSize: size, color: fg, whiteSpace: "pre", height: size * 1.45, textShadow: tema === "verde" ? "0 0 10px #45ff8a88" : "none" }}>
                {l.slice(0, vis)}
              </div>
            );
          })}
        </div>
      </div>
    </Aparece>
  );
};

/** Monitor de época con contenido (CRT o plano). */
const Monitor: React.FC<{ children: React.ReactNode; ancho?: number; crt?: boolean; etiqueta?: string; año?: string }> = ({ children, ancho = 520, crt = true, etiqueta, año }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
    <div style={{ width: ancho, padding: crt ? 22 : 12, background: crt ? "#d8cfb8" : "#2b2f38", borderRadius: crt ? 26 : 14, boxShadow: "0 20px 40px #000a, inset 0 -8px 0 #0002" }}>
      <div style={{ height: ancho * 0.62, borderRadius: crt ? 18 : 6, overflow: "hidden", background: "#050805", position: "relative", boxShadow: crt ? "inset 0 0 40px #000" : "none" }}>{children}</div>
    </div>
    {crt && <div style={{ width: ancho * 0.3, height: 22, background: "#bfb59c", borderRadius: "0 0 10px 10px" }} />}
    {etiqueta && (
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 28, color: C.ink }}>
        {etiqueta} <span style={{ fontFamily: MONO, color: SEPIA, fontSize: 24 }}>{año}</span>
      </div>
    )}
  </div>
);

const Gancho: React.FC<EscenaProps> = ({ lineas }) => {
  const [, g2, g3] = lineas;
  const frame = useCurrentFrame();
  const pR = useP(g2.at + 10, g2.at + g2.frames * 0.7, false);
  const sellos = [
    ["TARDE", -8, g2.at + g2.frames * 0.4],
    ["SOBRE PRESUPUESTO", 5, g2.at + g2.frames * 0.6],
    ["CON ERRORES", -4, g2.at + g2.frames * 0.8],
  ] as const;
  if (frame >= g3.at) {
    return (
      <Stage gap={30}>
        <Words text="CRISIS DEL *SOFTWARE*" size={120} accent={C.coral} delay={g3.at} />
        <Aparece at={g3.at + g3.frames * 0.45}>
          <div style={{ display: "flex", alignItems: "center", gap: 30, fontFamily: MONO, fontWeight: 800, fontSize: 40, color: C.ink }}>
            <span style={{ color: C.green }}>10110000</span>
            <span style={{ color: SEPIA }}>→</span>
            <span>x = 2 + 3</span>
          </div>
        </Aparece>
      </Stage>
    );
  }
  return (
    <Stage direction="row" gap={60}>
      <Col gap={20}>
        <Papiro style={{ padding: "20px 32px", width: 600 }}>
          <div style={{ fontFamily: MONO, fontSize: 26 }}>OCTUBRE 1968 · Garmisch, Alemania</div>
          <div style={{ fontFamily: "serif", fontWeight: 700, fontSize: 46, lineHeight: 1.15 }}>Conferencia de la OTAN sobre software</div>
        </Papiro>
        {frame >= g2.at && (
          <div style={{ position: "relative", height: 200 }}>
            {sellos.map(([t, r, at]) =>
              frame >= at ? (
                <div key={t} style={{ display: "inline-block", margin: "0 12px 12px 0", rotate: `${r}deg`, border: `6px solid ${C.coral}`, color: C.coral, fontFamily: FONT, fontWeight: 900, fontSize: 40, padding: "2px 16px", borderRadius: 10, opacity: Math.min(1, (frame - at) / 6), scale: `${1.4 - 0.4 * Math.min(1, (frame - at) / 6)}` }}>
                  {t}
                </div>
              ) : null,
            )}
          </div>
        )}
      </Col>
      {frame >= g2.at && (
        <svg width={620} height={420} viewBox="-60 -20 620 440">
          <line x1={0} y1={380} x2={540} y2={380} stroke={C.dim} strokeWidth={3} />
          <line x1={0} y1={0} x2={0} y2={380} stroke={C.dim} strokeWidth={3} />
          <text x={540} y={414} textAnchor="end" fontFamily={MONO} fontSize={22} fill={C.dim}>
            tiempo
          </text>
          <text x={-10} y={-4} fontFamily={MONO} fontSize={22} fill={C.dim}>
            costo
          </text>
          <line x1={0} y1={330} x2={520} y2={300} stroke={C.green} strokeWidth={6} strokeDasharray="14 10" />
          <text x={520} y={290} textAnchor="end" fontFamily={FONT} fontWeight={900} fontSize={26} fill={C.green}>
            planeado
          </text>
          <path d={`M 0 330 Q ${260 * pR} ${330 - 60 * pR} ${520 * pR} ${330 - 300 * pR}`} fill="none" stroke={C.coral} strokeWidth={7} />
          {pR > 0.9 && (
            <text x={500} y={50} textAnchor="end" fontFamily={FONT} fontWeight={900} fontSize={26} fill={C.coral}>
              real
            </text>
          )}
          <text x={260} y={440} textAnchor="middle" fontFamily={MONO} fontSize={18} fill={C.dim}>
            Ejemplo simplificado
          </text>
        </svg>
      )}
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
      <Words text="El programa vive en la *memoria*" size={62} accent={C.blue} delay={r1.at} />
      <Aparece at={r1.at + r1.frames * 0.35}>
        <Card accent={C.purple} style={{ padding: "18px 30px" }}>
          {["10110000 00000010", "00000100 00000011", "10100010 00000111"].map((l) => (
            <div key={l} style={{ fontFamily: MONO, fontWeight: 800, fontSize: 48, color: C.green, letterSpacing: 2 }}>
              {l}
            </div>
          ))}
        </Card>
      </Aparece>
      <Aparece at={r1.at + r1.frames * 0.7}>
        <Sticker bg={C.yellow} size={36}>
          ¿y quién escribe esto sin equivocarse?
        </Sticker>
      </Aparece>
    </Stage>
  );
};

const ED_MAQ = ["10110000 00000010", "00000100 00000011", "10100010 00000111"];
const ED_ASM = ["MOV  A, 2", "ADD  A, 3", "STORE A, X"];

/** Compilador como embudo: texto arriba, unos y ceros abajo. */
const Embudo: React.FC<{ at: number }> = ({ at }) => {
  const frame = useCurrentFrame();
  const p = p0(frame, at, 70);
  return (
    <svg width={520} height={460} viewBox="0 0 520 460">
      <text x={260} y={46} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={40} fill={C.ink} opacity={1 - Math.max(0, p - 0.5) * 2} transform={`translate(0 ${p * 120})`}>
        X = 2 + 3
      </text>
      <path d="M 60 120 L 460 120 L 300 290 L 300 340 L 220 340 L 220 290 Z" fill={`${C.yellow}22`} stroke={C.yellow} strokeWidth={5} />
      <text x={260} y={200} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={28} fill={C.yellow}>
        COMPILADOR
      </text>
      {p > 0.55 &&
        ["10110000", "00000100", "10100010"].map((b, i) => (
          <text key={b} x={260} y={384 + i * 30} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={28} fill={C.green} opacity={Math.min(1, (p - 0.55) * 4 - i * 0.3)}>
            {b}
          </text>
        ))}
    </svg>
  );
};

const LINEA_LENG: [string, string][] = [
  ["FORTRAN", "1957"],
  ["LISP", "1958"],
  ["COBOL", "1959"],
  ["BASIC", "1964"],
  ["C", "1972"],
  ["C++", "1985"],
  ["Python", "1991"],
  ["Java · JavaScript", "1995"],
];

const Lenguajes: React.FC<EscenaProps> = ({ lineas }) => {
  const [l1, l2, l3, l4, l5] = lineas;
  const frame = useCurrentFrame();
  if (frame < l2.at) {
    return (
      <Stage gap={30}>
        <Words text="Sumar *2 + 3* y guardarlo" size={60} accent={SEPIA} delay={l1.at} />
        <div style={{ display: "flex", gap: 40, alignItems: "flex-start" }}>
          <Col gap={8} align="center">
            <Editor titulo="código máquina · 1940s" lineas={ED_MAQ} at={l1.at + 20} color={C.green} tema="verde" />
          </Col>
          <Col gap={8} align="center">
            <Editor titulo="ensamblador · 1950s" lineas={ED_ASM} at={l1.at + l1.frames * 0.4} color={SEPIA} />
          </Col>
        </div>
        <Aparece at={l1.at + l1.frames * 0.75}>
          <Chip bg={C.coral} color={C.ink} size={28}>
            todavía había que pensar como la máquina
          </Chip>
        </Aparece>
      </Stage>
    );
  }
  if (frame < l3.at) {
    return (
      <Stage direction="row" gap={70}>
        <Retrato src={R("hopper")} nombre="Grace Hopper" datos="1952 · compilador A-0" at={l2.at} dur={l2.frames} />
        <Col gap={14} align="center">
          <Embudo at={l2.at + 30} />
          <Aparece at={l2.at + l2.frames * 0.65}>
            <Chip bg={C.coral} color={C.ink} size={28}>
              «eso es imposible», le dijeron
            </Chip>
          </Aparece>
        </Col>
      </Stage>
    );
  }
  if (frame < l4.at) {
    return (
      <Stage direction="row" gap={70}>
        <Retrato src={R("backus")} nombre="John Backus" datos="1957 · FORTRAN · IBM" at={l3.at} dur={l3.frames} rot={1.5} />
        <Col gap={20}>
          <Editor titulo="FORTRAN · 1957" lineas={["      X = 2 + 3", "      Y = X ** 2 / 4.0", "      PRINT *, Y"]} at={l3.at + 20} color={C.blue} ancho={600} />
          <Aparece at={l3.at + l3.frames * 0.55}>
            <Sticker bg={C.yellow} size={32}>
              fórmulas casi como en matemáticas
            </Sticker>
          </Aparece>
        </Col>
      </Stage>
    );
  }
  if (frame < l5.at) {
    return (
      <Stage direction="row" gap={50}>
        <Retrato src={R("mccarthy")} nombre="John McCarthy" datos="1958 · LISP" at={l4.at} dur={l4.frames} ancho={520} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 330px)", gap: 14 }}>
          {LINEA_LENG.slice(0, 5).map(([n, a], i) => (
            <Aparece key={n} at={l4.at + 15 + i * (l4.frames * 0.16)}>
              <Card accent={n === "C" ? C.yellow : SEPIA} style={{ padding: "12px 18px" }}>
                <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 26, color: SEPIA }}>{a}</div>
                <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 38, color: C.ink }}>{n}</div>
                <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 22, color: C.dim }}>
                  {["fórmulas científicas", "inteligencia artificial", "bancos y empresas", "estudiantes", "sistemas operativos"][i]}
                </div>
              </Card>
            </Aparece>
          ))}
        </div>
      </Stage>
    );
  }
  return (
    <Stage gap={26}>
      <div style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>
        <Editor titulo="máquina" lineas={ED_MAQ} at={l5.at} color={C.green} tema="verde" ancho={420} size={24} />
        <Editor titulo="ensamblador" lineas={ED_ASM} at={l5.at + 6} color={SEPIA} ancho={330} size={24} />
        <Editor titulo="FORTRAN" lineas={["X = 2 + 3"]} at={l5.at + 12} color={C.blue} ancho={300} size={24} />
        <Editor titulo="Python" lineas={["x = 2 + 3"]} at={l5.at + 18} color={C.yellow} ancho={300} size={24} />
      </div>
      <Aparece at={l5.at + l5.frames * 0.35}>
        <svg width={1400} height={70} viewBox="0 0 1400 70">
          <defs>
            <linearGradient id="grad6" x1="0" x2="1">
              <stop offset="0" stopColor={C.green} />
              <stop offset="1" stopColor={C.yellow} />
            </linearGradient>
          </defs>
          <rect x={0} y={28} width={1380} height={12} rx={6} fill="url(#grad6)" />
          <polygon points="1400,34 1370,14 1370,54" fill={C.yellow} />
          <text x={0} y={20} fontFamily={FONT} fontWeight={900} fontSize={24} fill={C.green}>
            como piensa la máquina
          </text>
          <text x={1360} y={20} textAnchor="end" fontFamily={FONT} fontWeight={900} fontSize={24} fill={C.yellow}>
            como pensamos las personas
          </text>
        </svg>
      </Aparece>
      <div style={{ display: "flex", gap: 10 }}>
        {LINEA_LENG.slice(5).map(([n, a], i) => (
          <Aparece key={n} at={l5.at + l5.frames * 0.2 + i * 8}>
            <Chip bg={`${SEPIA}33`} color={C.ink} size={26}>
              {n} · {a}
            </Chip>
          </Aparece>
        ))}
      </div>
    </Stage>
  );
};

const PARAD = [
  { t: "IMPERATIVO", a: "1940s–", c: C.blue, code: ["total = 0", "for n in lista:", "    total += n"] },
  { t: "ORIENTADO A OBJETOS", a: "Simula 1967 · Smalltalk 1972", c: C.purple, code: ["class Lista:", "    def suma(self):", "        return sum(self.datos)"] },
  { t: "FUNCIONAL", a: "LISP 1958", c: C.green, code: ["(reduce + '(3 1 4))", "sum(lista)"] },
  { t: "LÓGICO", a: "Prolog 1972", c: C.yellow, code: ["padre(ana, luis).", "abuelo(X,Z) :- padre(X,Y),", "               padre(Y,Z)."] },
];

const Paradigmas: React.FC<EscenaProps> = ({ lineas }) => {
  const [a1, a2, a3, a4] = lineas;
  const frame = useCurrentFrame();
  if (frame < a2.at) {
    return (
      <Stage direction="row" gap={60}>
        <Col gap={20}>
          <Words text="Paradigmas: *formas de pensar*" size={58} align="left" accent={SEPIA} delay={a1.at} />
          <Aparece at={a1.at + 30}>
            <Chip bg={C.blue} color={C.ink} size={30}>
              IMPERATIVO · una orden tras otra
            </Chip>
          </Aparece>
        </Col>
        <Editor titulo="sumar 3, 1, 4" lineas={["lista = [3, 1, 4]", ...PARAD[0].code, "print(total)   # 8"]} at={a1.at + 30} color={C.blue} ancho={620} />
      </Stage>
    );
  }
  if (frame < a3.at) {
    const pE = p0(frame, a2.at + a2.frames * 0.45, 40);
    return (
      <Stage direction="row" gap={60}>
        <div style={{ marginRight: 110 }}>
          <Retrato src={R("dijkstra")} nombre="Edsger Dijkstra" datos="1968 · contra el GOTO" at={a2.at} dur={a2.frames} />
        </div>
        <Col gap={16} align="center">
          <div style={{ display: "flex", gap: 30, scale: "1.35", marginBottom: 60 }}>
            <Card accent={C.coral} style={{ padding: "12px 18px", opacity: 1 - 0.5 * pE }}>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 28, color: C.coral }}>código espagueti</div>
              <svg width={260} height={220} viewBox="0 0 260 220">
                {[30, 80, 130, 180].map((y) => (
                  <rect key={y} x={20} y={y - 16} width={110} height={30} rx={6} fill={C.bg2} stroke={C.dim} strokeWidth={2} />
                ))}
                <path d="M 130 30 C 240 30 240 180 130 180 M 130 80 C 200 80 220 10 130 10 M 130 130 C 250 140 230 60 130 80 M 20 180 C -10 120 -10 60 20 30" fill="none" stroke={C.coral} strokeWidth={4} />
              </svg>
            </Card>
            {pE > 0 && (
              <Card accent={C.green} style={{ padding: "12px 18px", opacity: pE }}>
                <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 28, color: C.green }}>estructurado</div>
                <svg width={260} height={220} viewBox="0 0 260 220">
                  <rect x={20} y={10} width={220} height={36} rx={6} fill={`${C.green}22`} stroke={C.green} strokeWidth={2} />
                  <rect x={20} y={56} width={220} height={100} rx={6} fill="none" stroke={C.green} strokeWidth={2} />
                  <rect x={40} y={76} width={180} height={28} rx={6} fill={`${C.green}22`} stroke={C.green} strokeWidth={2} />
                  <rect x={40} y={112} width={180} height={28} rx={6} fill={`${C.green}22`} stroke={C.green} strokeWidth={2} />
                  <rect x={20} y={168} width={220} height={36} rx={6} fill={`${C.green}22`} stroke={C.green} strokeWidth={2} />
                  <text x={130} y={34} textAnchor="middle" fontFamily={MONO} fontSize={18} fill={C.ink}>inicio</text>
                  <text x={130} y={96} textAnchor="middle" fontFamily={MONO} fontSize={18} fill={C.ink}>mientras…</text>
                  <text x={130} y={192} textAnchor="middle" fontFamily={MONO} fontSize={18} fill={C.ink}>fin</text>
                </svg>
              </Card>
            )}
          </div>
          <Aparece at={a2.at + a2.frames * 0.75}>
            <Chip bg={C.green} color={C.bg} size={28}>
              bloques, condiciones y ciclos
            </Chip>
          </Aparece>
        </Col>
      </Stage>
    );
  }
  return (
    <Stage gap={26}>
      <div style={{ display: "flex", gap: 20 }}>
        {PARAD.slice(1).map((p, i) => (
          <Col key={p.t} gap={8}>
            <Aparece at={a3.at + i * a3.frames * 0.3}>
              <Chip bg={p.c} color={C.bg} size={26}>
                {p.t}
              </Chip>
            </Aparece>
            <Editor titulo={p.a} lineas={p.code} at={a3.at + i * a3.frames * 0.3 + 8} color={p.c} ancho={570} size={27} />
          </Col>
        ))}
      </div>
      {frame >= a4.at && (
        <Aparece at={a4.at}>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 44, color: C.ink }}>todos llegan a</span>
            <span style={{ fontFamily: MONO, fontWeight: 800, fontSize: 90, color: C.yellow, textShadow: `0 0 30px ${C.yellow}88` }}>8</span>
          </div>
        </Aparece>
      )}
    </Stage>
  );
};

const RECURSOS = [
  ["PROCESADOR", "turnos para cada programa", C.blue],
  ["MEMORIA", "quién usa qué celdas", C.purple],
  ["ARCHIVOS", "guardar y encontrar", C.green],
  ["DISPOSITIVOS", "teclado, pantalla, impresora", C.yellow],
] as const;

const Sistemas: React.FC<EscenaProps> = ({ lineas }) => {
  const [o1, o2, o3, o4, o5] = lineas;
  const frame = useCurrentFrame();
  if (frame < o2.at) {
    const ang = [-150, -30, 30, 150];
    return (
      <Stage gap={10}>
        <Words text="El sistema operativo: el *director*" size={58} accent={SEPIA} delay={o1.at} />
        <div style={{ position: "relative", width: 1300, height: 560 }}>
          <svg width={1300} height={560} style={{ position: "absolute", inset: 0 }}>
            {ang.map((a, i) => {
              const x = 650 + Math.cos((a * Math.PI) / 180) * 470;
              const y = 280 + Math.sin((a * Math.PI) / 180) * 380;
              return frame >= o1.at + 30 + i * 18 ? <line key={a} x1={650} y1={280} x2={x} y2={y} stroke={RECURSOS[i][2]} strokeWidth={5} strokeDasharray="12 8" /> : null;
            })}
          </svg>
          <div style={{ position: "absolute", left: 650 - 190, top: 280 - 70 }}>
            <Aparece at={o1.at + 10}>
              <Card accent={SEPIA} style={{ width: 380, height: 140, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 50px ${SEPIA}55` }}>
                <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 40, color: C.ink, textAlign: "center", lineHeight: 1.1 }}>SISTEMA OPERATIVO</div>
              </Card>
            </Aparece>
          </div>
          {RECURSOS.map(([t, s, c], i) => {
            const a = ang[i];
            const x = 650 + Math.cos((a * Math.PI) / 180) * 470;
            const y = 280 + Math.sin((a * Math.PI) / 180) * 380;
            return (
              <div key={t} style={{ position: "absolute", left: x - 170, top: y - 55 }}>
                <Aparece at={o1.at + 30 + i * 18}>
                  <Card accent={c} style={{ width: 340, textAlign: "center", padding: "14px 10px" }}>
                    <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 32, color: c }}>{t}</div>
                    <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 22, color: C.dim }}>{s}</div>
                  </Card>
                </Aparece>
              </div>
            );
          })}
        </div>
      </Stage>
    );
  }
  if (frame < o3.at) {
    const pL = p0(frame, o2.at + 20, o2.frames * 0.4);
    return (
      <Stage direction="row" gap={40} style={{ scale: "1.3" }}>
        <Col gap={14} align="center">
          <svg width={520} height={300} viewBox="0 0 520 300">
            {Array.from({ length: 6 }).map((_, i) => {
              const x = 30 + ((pL * 6 + i) % 6) * 50;
              return <rect key={i} x={x} y={120} width={40} height={70} rx={4} fill="#e9d8ae" stroke={TINTA} strokeWidth={2} />;
            })}
            <rect x={330} y={80} width={160} height={150} rx={12} fill="#c9c3b3" stroke="#6b6558" strokeWidth={4} />
            <rect x={350} y={100} width={120} height={20} fill="#2a2a2a" />
            {[0, 1, 2].map((k) => (
              <rect key={k} x={355} y={140 + k * 22} width={110 * Math.min(1, pL * 3 - k)} height={12} fill="#f1e6cc" />
            ))}
          </svg>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 32, color: C.ink }}>
            LOTES <span style={{ fontFamily: MONO, color: SEPIA, fontSize: 26 }}>1950s</span>
          </div>
        </Col>
        {frame >= o2.at + o2.frames * 0.55 && (
          <Aparece at={o2.at + o2.frames * 0.55}>
            <Col gap={14} align="center">
              <svg width={560} height={300} viewBox="0 0 560 300">
                <rect x={210} y={20} width={140} height={160} rx={10} fill="#8d97a8" />
                {[0, 1, 2, 3, 4].map((k) => {
                  const x = 30 + k * 110;
                  const turno = Math.floor(frame / 8) % 5 === k;
                  return (
                    <g key={k}>
                      <line x1={280} y1={180} x2={x + 40} y2={230} stroke={turno ? C.yellow : C.dim} strokeWidth={turno ? 5 : 2} />
                      <rect x={x} y={230} width={80} height={56} rx={6} fill="#1a1f2b" stroke={turno ? C.yellow : C.dim} strokeWidth={3} />
                      <rect x={x + 10} y={240} width={60} height={30} fill={turno ? "#45ff8a55" : "#0f1a12"} />
                    </g>
                  );
                })}
              </svg>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 32, color: C.ink }}>
                TIEMPO COMPARTIDO <span style={{ fontFamily: MONO, color: SEPIA, fontSize: 26 }}>1961</span>
              </div>
            </Col>
          </Aparece>
        )}
      </Stage>
    );
  }
  if (frame < o4.at) {
    return (
      <Stage direction="row" gap={60}>
        <Retrato src={R("thompson_ritchie")} nombre="Ken Thompson y Dennis Ritchie" datos="1969 · UNIX · Laboratorios Bell" at={o3.at} dur={o3.frames} />
        <Monitor etiqueta="UNIX" año="1969">
          <div style={{ padding: 18, fontFamily: MONO, fontSize: 26, color: "#45ff8a", textShadow: "0 0 8px #45ff8a" }}>
            {["$ ls", "programa.c  notas  datos", "$ cc programa.c", "$ ./a.out", "hola, mundo"].map((l, i) => (
              <div key={i} style={{ opacity: frame >= o3.at + 20 + i * 14 ? 1 : 0 }}>{l}</div>
            ))}
          </div>
        </Monitor>
      </Stage>
    );
  }
  if (frame < o5.at) {
    return (
      <Stage direction="row" gap={60}>
        <Aparece at={o4.at}>
          <Monitor etiqueta="MS-DOS" año="1981" ancho={480}>
            <div style={{ padding: 18, fontFamily: MONO, fontSize: 26, color: "#d9d9d9" }}>
              <div>C:\&gt; dir</div>
              <div>NOTAS    TXT</div>
              <div>JUEGO    EXE</div>
              <div>C:\&gt;_</div>
            </div>
          </Monitor>
        </Aparece>
        <Aparece at={o4.at + o4.frames * 0.45}>
          <Monitor etiqueta="Interfaz gráfica" año="1984–85" ancho={560}>
            <div style={{ position: "absolute", inset: 0, background: "#3a6ea5" }}>
              <div style={{ position: "absolute", left: 30, top: 24, width: 250, height: 170, background: "#ececec", border: "2px solid #222", borderRadius: 4 }}>
                <div style={{ height: 22, background: "#1f3f7a", color: "#fff", fontFamily: MONO, fontSize: 14, padding: "2px 6px" }}>Documento</div>
              </div>
              <div style={{ position: "absolute", left: 180, top: 110, width: 230, height: 150, background: "#f6f6f6", border: "2px solid #222", borderRadius: 4 }}>
                <div style={{ height: 22, background: "#6b2b2b", color: "#fff", fontFamily: MONO, fontSize: 14, padding: "2px 6px" }}>Dibujo</div>
              </div>
              {[0, 1, 2].map((k) => (
                <div key={k} style={{ position: "absolute", right: 20, top: 20 + k * 70, width: 46, height: 46, background: "#fff", borderRadius: 6, border: "2px solid #222" }} />
              ))}
              <svg width={30} height={40} style={{ position: "absolute", left: 300 + 60 * Math.sin(frame / 20), top: 200 }}>
                <polygon points="2,2 2,30 10,22 16,36 21,34 15,20 26,20" fill="#fff" stroke="#000" strokeWidth={2} />
              </svg>
            </div>
          </Monitor>
        </Aparece>
      </Stage>
    );
  }
  return (
    <Stage direction="row" gap={50}>
      <Retrato src={R("torvalds")} nombre="Linus Torvalds" datos="1991 · Linux · Finlandia" at={o5.at} dur={o5.frames} ancho={540} />
      <Col gap={20} align="center">
        <Monitor etiqueta="Linux" año="1991" ancho={460} crt={false}>
          <div style={{ padding: 16, fontFamily: MONO, fontSize: 24, color: "#e6e6e6" }}>
            <div>
              <span style={{ color: "#45ff8a" }}>usuario@servidor</span>:~$ uname
            </div>
            <div>Linux</div>
            <div>
              <span style={{ color: "#45ff8a" }}>usuario@servidor</span>:~$ _
            </div>
          </div>
        </Monitor>
        {frame >= o5.at + o5.frames * 0.65 && (
          <Aparece at={o5.at + o5.frames * 0.65}>
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <svg width={140} height={240} viewBox="0 0 140 240">
                <rect x={6} y={6} width={128} height={228} rx={20} fill="#1a1f2b" stroke={C.dim} strokeWidth={4} />
                {Array.from({ length: 12 }).map((_, i) => (
                  <rect key={i} x={20 + (i % 3) * 36} y={30 + Math.floor(i / 3) * 44} width={26} height={26} rx={7} fill={[C.blue, C.green, C.yellow, C.coral, C.purple][i % 5]} />
                ))}
              </svg>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 30, color: C.ink }}>
                celulares <span style={{ fontFamily: MONO, color: SEPIA, fontSize: 24 }}>2007–08</span>
              </div>
            </div>
          </Aparece>
        )}
      </Col>
    </Stage>
  );
};

const HAMILTON = { piel: "#f0cfb3", torso: "#5a4a3a", brazos: "#5a4a3a", cuello: "#f1f1f1", pantalon: "#3a3a3a", zapatos: "#1b1b1b", cabello: "#4a2f1f", peinado: "chongo" as const, lentes: true };

const Ingenieria: React.FC<EscenaProps> = ({ lineas }) => {
  const [i1, i2, i3, i4, i5] = lineas;
  const frame = useCurrentFrame();
  if (frame < i2.at) {
    return (
      <Stage gap={30}>
        <Epoca at={i1.at}>1968 · OTAN</Epoca>
        <Words text="El software necesita *ingeniería*" size={68} accent={SEPIA} delay={i1.at} />
        <Aparece at={i1.at + i1.frames * 0.4}>
          <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
            <svg width={360} height={160} viewBox="0 0 360 160">
              <path d="M 10 140 L 350 140 M 40 140 Q 180 20 320 140" fill="none" stroke={SEPIA} strokeWidth={8} />
              {[80, 130, 180, 230, 280].map((x) => (
                <line key={x} x1={x} y1={140} x2={x} y2={140 - Math.sin(((x - 40) / 280) * Math.PI) * 110 + 8} stroke={SEPIA} strokeWidth={4} />
              ))}
            </svg>
            <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 60, color: C.dim }}>=</span>
            <Editor titulo="programa" lineas={["def calcular():", "    ...", "    return resultado"]} at={i1.at + i1.frames * 0.5} color={C.blue} ancho={400} size={26} />
          </div>
        </Aparece>
      </Stage>
    );
  }
  const t3d = i2.at + i2.frames * 0.5;
  if (frame < t3d) {
    return (
      <Stage direction="row" gap={60}>
        <Retrato src={R("hamilton")} nombre="Margaret Hamilton" datos="MIT · software del Apollo" at={i2.at} dur={i2.frames} />
        <Aparece at={i2.at + 30}>
          <Chip bg={SEPIA} color={C.bg} size={30}>
            el código impreso: tan alto como ella
          </Chip>
        </Aparece>
      </Stage>
    );
  }
  if (frame < i4.at) {
    const s = (frame - t3d) / 30;
    const p = Math.min(1, s / 3);
    const cam = camaraEn(
      [
        [0, { pos: [2.2, 1.1, 4.8], mira: [-0.9, 0.85, 0], fov: 36 }],
        [5, { pos: [1.4, 1.6, 4.2], mira: [-0.9, 1.0, 0], fov: 36 }],
        [12, { pos: [-1.0, 1.5, 4.6], mira: [-1.0, 0.9, 0], fov: 36 }],
      ],
      s,
    );
    return (
      <>
        <Lienzo cam={cam} fondo="#141821" ambiente={0.65} luz={{ pos: [3, 5, 4], intensidad: 2.2 }}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <planeGeometry args={[12, 12]} />
            <meshStandardMaterial color="#4a4f5a" roughness={0.9} />
          </mesh>
          <Humanoide pose={{ ...DE_PIE, pos: [-0.45, 0.925 * 0.97, 0], rotY: 0.35 }} aspecto={HAMILTON} />
          <PilaListados alto={1.68} p={p} pos={[0.35, 0, 0]} />
        </Lienzo>
        <div style={{ position: "absolute", left: 70, top: 120, display: "flex", flexDirection: "column", gap: 14, maxWidth: 700 }}>
          <div style={{ background: "#0b1020dd", borderRadius: 20, padding: "16px 26px", border: `3px solid ${SEPIA}88` }}>
            <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 40, color: C.ink }}>El código del Apollo</div>
            <div style={{ fontFamily: MONO, fontSize: 26, color: SEPIA }}>impreso: tan alto como ella</div>
          </div>
          {frame >= i3.at && (
            <Aparece at={i3.at}>
              <div style={{ background: "#0b1020ee", borderRadius: 18, padding: "14px 22px", border: `3px solid ${C.coral}88` }}>
                <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 28, color: C.coral }}>20 jul 1969 · Apollo 11 · ALARMA 1202</div>
                <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 26, color: C.ink, lineHeight: 1.3 }}>el software dejó lo menos importante, siguió con lo esencial… y alunizó</div>
              </div>
            </Aparece>
          )}
        </div>
        <Nota>Reconstrucción animada · maniquí sin rostro</Nota>
      </>
    );
  }
  if (frame < i5.at) {
    const ns = [2, 3, 4, 6, 8, 10];
    const pG = p0(frame, i4.at + i4.frames * 0.35, i4.frames * 0.5);
    return (
      <Stage direction="row" gap={60}>
        <Retrato src={R("brooks")} nombre="Fred Brooks" datos="1975 · The Mythical Man-Month" at={i4.at} dur={i4.frames} ancho={560} />
        <Col gap={14} align="center">
          <Papiro style={{ padding: "14px 26px", maxWidth: 640 }}>
            <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 32 }}>Ley de Brooks</div>
            <div style={{ fontFamily: "serif", fontStyle: "italic", fontSize: 30 }}>agregar personas a un proyecto atrasado lo atrasa más</div>
          </Papiro>
          <svg width={640} height={300} viewBox="0 0 640 300">
            {ns.map((n, i) => {
              const h = ((n * (n - 1)) / 2 / 45) * 230 * Math.min(1, pG * 1.2);
              return (
                <g key={n}>
                  <rect x={30 + i * 100} y={260 - h} width={60} height={h} rx={6} fill={n === 3 || n === 10 ? C.coral : `${C.coral}88`} />
                  <text x={60 + i * 100} y={285} textAnchor="middle" fontFamily={MONO} fontSize={22} fill={C.dim}>
                    {n}
                  </text>
                  {pG > 0.8 && (
                    <text x={60 + i * 100} y={250 - h} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={24} fill={C.ink}>
                      {(n * (n - 1)) / 2}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
          <div style={{ fontFamily: MONO, fontSize: 22, color: C.dim }}>personas → conversaciones posibles: n(n−1)/2</div>
        </Col>
      </Stage>
    );
  }
  const modos = [
    ["CASCADA", "1970", "etapas en orden", C.blue],
    ["ÁGIL", "2001", "entregas cortas y frecuentes", C.green],
    ["CONTROL DE VERSIONES", "Git · 2005", "muchos programan sin pisarse", C.yellow],
  ] as const;
  return (
    <Stage gap={30}>
      <Words text="Cómo se organiza el *trabajo*" size={62} accent={SEPIA} delay={i5.at} />
      <div style={{ display: "flex", gap: 24, alignItems: "stretch" }}>
        {modos.map(([t, a, s, c], i) => (
          <Aparece key={t} at={i5.at + 15 + i * i5.frames * 0.28}>
            <Card accent={c} style={{ width: 440, padding: "18px 22px", height: "100%" }}>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 34, color: c }}>{t}</div>
              <div style={{ fontFamily: MONO, fontSize: 26, color: SEPIA }}>{a}</div>
              <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 26, color: C.ink, marginTop: 6 }}>{s}</div>
              <svg width={380} height={90} viewBox="0 0 380 90" style={{ marginTop: 10 }}>
                {i === 0 &&
                  [0, 1, 2, 3].map((k) => <rect key={k} x={k * 90} y={k * 18} width={80} height={22} rx={5} fill={`${c}aa`} />)}
                {i === 1 && (
                  <g fill="none" stroke={c} strokeWidth={5}>
                    {[0, 1, 2, 3].map((k) => (
                      <circle key={k} cx={45 + k * 95} cy={45} r={32} strokeDasharray="150 40" transform={`rotate(${(frame * 3 + k * 40) % 360} ${45 + k * 95} 45)`} />
                    ))}
                  </g>
                )}
                {i === 2 && (
                  <g>
                    <line x1={10} y1={30} x2={370} y2={30} stroke={c} strokeWidth={5} />
                    <path d="M 90 30 Q 130 70 180 70 L 260 70 Q 300 70 320 30" fill="none" stroke={C.purple} strokeWidth={5} />
                    {[10, 90, 180, 260, 320, 370].map((x, k) => (
                      <circle key={k} cx={x} cy={k === 2 || k === 3 ? 70 : 30} r={10} fill={k === 2 || k === 3 ? C.purple : c} />
                    ))}
                  </g>
                )}
              </svg>
            </Card>
          </Aparece>
        ))}
      </div>
    </Stage>
  );
};

const Mito: React.FC<EscenaProps> = ({ lineas }) => {
  const [x1, x2] = lineas;
  const frame = useCurrentFrame();
  return (
    <Stage gap={26}>
      <Sticker bg={C.coral} color={C.ink} size={44}>
        MITO
      </Sticker>
      <div style={{ position: "relative" }}>
        <Words text="«Grace Hopper inventó la palabra bug»" size={54} delay={x1.at} />
        {frame >= x2.at && <div style={{ position: "absolute", left: -10, right: -10, top: "50%", height: 8, background: C.coral, rotate: "-2deg" }} />}
      </div>
      <div style={{ display: "flex", gap: 40, alignItems: "center" }}>
        <Aparece at={x1.at + x1.frames * 0.35}>
          <Papiro style={{ width: 640, padding: "22px 30px" }}>
            <div style={{ fontFamily: MONO, fontSize: 22 }}>9/9/1947 · Harvard Mark II</div>
            <div style={{ fontFamily: "serif", fontStyle: "italic", fontSize: 26, margin: "6px 0" }}>1545 Relay #70 Panel F (moth) in relay.</div>
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <svg width={150} height={110} viewBox="0 0 150 110">
                <rect x={10} y={30} width={130} height={22} fill="#ffffff88" />
                <ellipse cx={75} cy={58} rx={8} ry={26} fill="#4a3a2a" />
                <path d="M 75 50 Q 30 20 22 60 Q 40 80 75 66 Z" fill="#7a6650" />
                <path d="M 75 50 Q 120 20 128 60 Q 110 80 75 66 Z" fill="#7a6650" />
                <line x1={72} y1={34} x2={62} y2={20} stroke="#4a3a2a" strokeWidth={2} />
                <line x1={78} y1={34} x2={88} y2={20} stroke="#4a3a2a" strokeWidth={2} />
              </svg>
              <div style={{ fontFamily: "serif", fontStyle: "italic", fontSize: 28 }}>First actual case of bug being found.</div>
            </div>
            <div style={{ fontFamily: MONO, fontSize: 18, color: "#7a5527", marginTop: 6 }}>reconstrucción de la bitácora</div>
          </Papiro>
        </Aparece>
        {frame >= x2.at && (
          <Aparece at={x2.at + x2.frames * 0.2}>
            <Card accent={C.green} style={{ width: 460, padding: "18px 24px" }}>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 32, color: C.green }}>REALIDAD</div>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 28, color: C.ink, lineHeight: 1.3 }}>
                1878: Thomas Edison ya llamaba <i>bugs</i> a las fallas. La broma era el primer bicho <b>de verdad</b>.
              </div>
            </Card>
          </Aparece>
        )}
      </div>
    </Stage>
  );
};

const Hoy: React.FC<EscenaProps> = ({ lineas }) => {
  const [h1] = lineas;
  const items: [string, string][] = [
    ["compiladores", "detrás de cada app"],
    ["UNIX", "en tu celular y los servidores"],
    ["ágil", "en casi cualquier equipo"],
    ["Git", "millones de proyectos"],
  ];
  return (
    <Stage gap={36}>
      <Words text="¿Qué queda *hoy*?" size={72} accent={SEPIA} delay={h1.at} />
      <div style={{ display: "flex", gap: 24 }}>
        {items.map(([a, b], i) => (
          <Aparece key={a} at={h1.at + 15 + (i * h1.frames * 0.8) / 4}>
            <Card accent={SEPIA} style={{ width: 380, textAlign: "center", padding: "26px 16px" }}>
              <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 40, color: C.ink }}>{a}</div>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 26, color: SEPIA, marginTop: 6 }}>{b}</div>
            </Card>
          </Aparece>
        ))}
      </div>
    </Stage>
  );
};

const C_PROMEDIO = ["FILE *f = fopen(\"notas.csv\", \"r\");", "double x, suma = 0; int n = 0;", "while (fscanf(f, \"%lf\", &x) == 1) {", "    suma += x; n++;", "}", "fclose(f);", "printf(\"%f\", suma / n);"];

const Plus: React.FC<EscenaProps> = ({ lineas }) => {
  const [d1, d2] = lineas;
  const frame = useCurrentFrame();
  if (frame < d2.at) {
    return (
      <Stage direction="row" gap={60}>
        <Retrato src={R("vanrossum")} nombre="Guido van Rossum" datos="1991 · Python" at={d1.at} dur={d1.frames} />
        <Col gap={18}>
          <Chip bg={C.purple} color={C.bg} size={28}>
            PLUS · CIENCIA DE DATOS
          </Chip>
          <Words text="¿Por qué *Python*?" size={66} align="left" accent={C.purple} delay={d1.at} />
          <Aparece at={d1.at + d1.frames * 0.5}>
            <Chip bg={`${C.purple}33`} color={C.ink} size={28}>
              alto nivel, como soñaba Grace Hopper
            </Chip>
          </Aparece>
        </Col>
      </Stage>
    );
  }
  return (
    <Stage gap={22}>
      <Chip bg={C.purple} color={C.bg} size={28}>
        PLUS · CIENCIA DE DATOS
      </Chip>
      <div style={{ display: "flex", gap: 30, alignItems: "flex-start" }}>
        <Editor titulo="C · promedio de una columna" lineas={C_PROMEDIO} at={d2.at} color={C.coral} ancho={720} size={22} />
        <Col gap={20}>
          <Editor titulo="Python · pandas" lineas={["df = pd.read_csv(\"notas.csv\")", "df[\"nota\"].mean()"]} at={d2.at + d2.frames * 0.25} color={C.green} ancho={600} size={26} />
          <div style={{ display: "flex", gap: 12 }}>
            {[
              ["NumPy", "2006"],
              ["scikit-learn", "2007"],
              ["pandas", "2008"],
            ].map(([n, a], i) => (
              <Aparece key={n} at={d2.at + d2.frames * 0.55 + i * 10}>
                <div style={{ background: `${C.purple}33`, border: `3px solid ${C.purple}`, borderRadius: 12, padding: "10px 18px", textAlign: "center" }}>
                  <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 28, color: C.ink }}>{n}</div>
                  <div style={{ fontFamily: MONO, fontSize: 22, color: C.purple }}>{a}</div>
                </div>
              </Aparece>
            ))}
          </div>
          <Aparece at={d2.at + d2.frames * 0.75}>
            <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 26, color: C.dim }}>…que hacen el trabajo pesado en C, por debajo</div>
          </Aparece>
        </Col>
      </div>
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
        <Card accent={C.yellow} style={{ padding: "26px 44px", maxWidth: 1100, textAlign: "center" }}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 46, color: C.ink, lineHeight: 1.25 }}>
            Un proyecto va tarde: tiene <span style={{ color: C.yellow }}>4</span> programadores y le agregas <span style={{ color: C.yellow }}>4</span> más.
          </div>
          <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 38, color: C.yellow, marginTop: 12 }}>¿Cuántas líneas de comunicación hay? ¿Terminará antes?</div>
        </Card>
      }
      ideas={["Lenguajes: de los unos y ceros al compilador, FORTRAN, C y Python", "Sistemas operativos: de los lotes a UNIX, Linux y el celular", "Ingeniería de software: de la crisis de 1968 a los métodos ágiles"]}
    />
  );
};

export const H06 = leerGuion(guion);

export const H06Software: React.FC = () => (
  <VideoLargo
    guion={H06}
    escenas={{
      gancho: Gancho,
      serie: () => <SerieHistoria n={6} unidad="PUA · Unidad III · temas 3.1, 3.1.1, 3.4 y 3.5" />,
      recuerda: RecuerdaEsc,
      lenguajes: Lenguajes,
      paradigmas: Paradigmas,
      sistemas: Sistemas,
      ingenieria: Ingenieria,
      mito: Mito,
      hoy: Hoy,
      plus: Plus,
      reto: Quiz,
      cierre: (p) => <CierreCurso {...p} n={7} titulo="La revolución de *Internet*" sub="ARPANET, la Web, la nube y el blockchain" />,
    }}
  />
);
