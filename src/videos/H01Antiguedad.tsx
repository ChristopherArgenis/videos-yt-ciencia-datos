import React from "react";
import { Sequence, useCurrentFrame } from "remotion";
import { Card, Split as SplitBase, Stage, Sticker, Words } from "../kit/kit";
import { leerGuion, VideoLargo, type EscenaProps } from "../kit/largo";
import { Aparece, Chip, useP } from "../kit/futbol";
import { CierreCurso, Formula, Nota, RetoResumen } from "../kit/curso";
import { Cuneiforme, Epoca, Jeroglifico, Maya, Papiro, SEPIA, SerieHistoria, Tablilla, TINTA } from "../kit/historia";
import { Lienzo } from "../kit/three/Lienzo";
import { camaraEn } from "../kit/three/Camara";
import { Anticitera, TableroRomano } from "../kit/three/Historia3D";
import { C, FONT, MONO } from "../kit/theme";
import guion from "../guiones/h01-antiguedad.json";

/** Split cuya columna derecha apila en vertical (la del kit centra en fila). */
const Split: React.FC<{ left: React.ReactNode; right: React.ReactNode; ratio?: number }> = ({ left, right, ratio }) => (
  <SplitBase
    ratio={ratio}
    left={left}
    right={<div style={{ display: "flex", flexDirection: "column", gap: 28, alignItems: "flex-start", justifyContent: "center" }}>{right}</div>}
  />
);

// Historia de la Computación #1 · Computación en la antigüedad (PUA Unidad I: 1.1 y 1.2).
// 3D solo en dos momentos: el mecanismo de Anticitera y el tablero romano.

const FILAS = [
  { n: 1, v: 12 },
  { n: 2, v: 24 },
  { n: 4, v: 48 },
  { n: 8, v: 96 },
];
const ELEGIDAS = [1, 4, 8];

/** La tabla egipcia de duplicar: filas que aparecen, marcas y suma. */
const Duplicar: React.FC<{ atFilas: number; durFilas: number; atMarcas: number; atSuma: number; size?: number }> = ({ atFilas, durFilas, atMarcas, atSuma, size = 54 }) => {
  const frame = useCurrentFrame();
  return (
    <Papiro style={{ minWidth: 520 }}>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: size * 0.6, color: "#7a5527", marginBottom: 10 }}>13 × 12, a la egipcia</div>
      {FILAS.map((f, i) => {
        const on = frame >= atFilas + (i * durFilas) / FILAS.length;
        const marcada = ELEGIDAS.includes(f.n) && frame >= atMarcas + ELEGIDAS.indexOf(f.n) * 12;
        return (
          <div key={f.n} style={{ display: "flex", alignItems: "center", gap: 30, opacity: on ? 1 : 0, height: size * 1.35 }}>
            <span style={{ width: 50, fontFamily: FONT, fontWeight: 900, fontSize: size, color: "#2e7d4f" }}>{marcada ? "✓" : ""}</span>
            <span style={{ width: 90, fontFamily: MONO, fontWeight: 700, fontSize: size, color: TINTA }}>{f.n}</span>
            <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: size, color: marcada ? "#b4451f" : TINTA }}>{f.v}</span>
          </div>
        );
      })}
      {frame >= atSuma && (
        <Aparece at={atSuma}>
          <div style={{ whiteSpace: "nowrap", borderTop: `3px solid ${TINTA}`, marginTop: 8, paddingTop: 8, fontFamily: MONO, fontWeight: 700, fontSize: size * 0.85, color: "#b4451f" }}>
            12 + 48 + 96 = 156
          </div>
        </Aparece>
      )}
    </Papiro>
  );
};

/** 1101 con los valores 8 4 2 1 debajo. */
const Bits: React.FC<{ at: number; bits?: string; pesos?: string[] }> = ({ at, bits = "1101", pesos = ["8", "4", "2", "1"] }) => (
  <Aparece at={at}>
    <div style={{ display: "flex", gap: 18 }}>
      {bits.split("").map((b, i) => (
        <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
          <div
            style={{
              width: 100,
              height: 120,
              borderRadius: 18,
              background: b === "1" ? C.blue : C.bg2,
              border: `4px solid ${b === "1" ? C.blue : C.dim + "55"}`,
              boxShadow: b === "1" ? `0 0 40px ${C.blue}aa` : "none",
              fontFamily: MONO,
              fontWeight: 800,
              fontSize: 80,
              color: C.ink,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {b}
          </div>
          <span style={{ fontFamily: MONO, fontSize: 30, color: C.dim }}>{pesos[i]}</span>
        </div>
      ))}
    </div>
  </Aparece>
);

const Gancho: React.FC<EscenaProps> = ({ lineas }) => {
  const [g1, g2, g3] = lineas;
  return (
    <Split
      ratio={0.5}
      left={
        <>
          <Epoca at={g1.at}>~1550 a.C. · Egipto</Epoca>
          <Duplicar atFilas={g2.at} durFilas={g2.frames * 0.45} atMarcas={g2.at + g2.frames * 0.55} atSuma={g2.at + g2.frames * 0.75} />
        </>
      }
      right={
        <>
          <Words text="Multiplicar *solo duplicando*" size={62} align="left" accent={SEPIA} delay={g1.at} />
          <Sequence from={g3.at} layout="none">
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <Bits at={0} />
              <Aparece at={30}>
                <Sticker bg={C.blue} color={C.ink} size={34}>
                  binario, hace 3,500 años
                </Sticker>
              </Aparece>
            </div>
          </Sequence>
          <Nota>Reconstrucción del método del papiro Rhind</Nota>
        </>
      }
    />
  );
};

const QueEs: React.FC<EscenaProps> = ({ lineas }) => {
  const [i1, i2, i3] = lineas;
  const frame = useCurrentFrame();
  const pieza = (at: number, t: string, sub: string, color: string) => (
    <Aparece at={at}>
      <Card accent={color} style={{ width: 380, textAlign: "center", padding: "22px 20px" }}>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color }}>{t}</div>
        <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 28, color: C.dim, marginTop: 6 }}>{sub}</div>
      </Card>
    </Aparece>
  );
  const flecha = (at: number) => (
    <Aparece at={at}>
      <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 64, color: SEPIA }}>→</span>
    </Aparece>
  );
  if (frame >= i3.at) {
    const civ = [
      ["Babilonia", "~1800 a.C."],
      ["Egipto", "~1550 a.C."],
      ["Grecia", "s. III–I a.C."],
      ["Roma", "s. I a.C."],
      ["Mayas", "s. I–IX"],
    ];
    return (
      <Stage gap={40}>
        <Words text="5 formas de *escribir números*" size={68} accent={SEPIA} />
        <div style={{ display: "flex", gap: 22 }}>
          {civ.map(([n, a], i) => (
            <Aparece key={n} at={i3.at + 20 + i * 14}>
              <Card accent={SEPIA} style={{ width: 300, textAlign: "center", padding: "20px 10px" }}>
                <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 40, color: C.ink }}>{n}</div>
                <div style={{ fontFamily: MONO, fontSize: 26, color: SEPIA }}>{a}</div>
              </Card>
            </Aparece>
          ))}
        </div>
      </Stage>
    );
  }
  return (
    <Stage gap={44}>
      <Words text="¿Qué es *computar*?" size={76} accent={SEPIA} delay={i1.at} />
      {frame < i2.at ? (
        <>
          <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
            {pieza(i1.at + 30, "SÍMBOLOS", "marcas, números", C.blue)}
            {flecha(i1.at + 50)}
            {pieza(i1.at + 60, "REGLAS", "pasos fijos", SEPIA)}
            {flecha(i1.at + 80)}
            {pieza(i1.at + 90, "RESULTADO", "otro símbolo", C.green)}
          </div>
          <Aparece at={i1.at + i1.frames * 0.6}>
            <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 40, color: C.ink }}>
              13 × 12 <span style={{ color: SEPIA }}>→ duplicar y sumar →</span> 156
            </div>
          </Aparece>
          <Aparece at={i1.at + i1.frames * 0.3}>
            <Chip bg={C.yellow} size={28}>
              no necesita electricidad
            </Chip>
          </Aparece>
        </>
      ) : (
        <>
          <Aparece at={i2.at}>
            <Chip bg={`${SEPIA}33`} color={SEPIA} size={30}>
              CIENCIAS DE LA COMPUTACIÓN
            </Chip>
          </Aparece>
          <div style={{ display: "flex", gap: 30 }}>
            {pieza(i2.at + 20, "INFORMACIÓN", "cómo representarla", C.blue)}
            {pieza(i2.at + i2.frames * 0.45, "ALGORITMOS", "qué reglas seguir", SEPIA)}
            {pieza(i2.at + i2.frames * 0.75, "MÁQUINAS", "quién las sigue", C.green)}
          </div>
        </>
      )}
    </Stage>
  );
};

/** Reloj dibujado: 60 marcas. */
const Reloj: React.FC<{ size?: number }> = ({ size = 300 }) => {
  const frame = useCurrentFrame();
  const seg = (frame / 30) * 6;
  return (
    <svg width={size} height={size} viewBox="-110 -110 220 220">
      <circle r={100} fill={C.bg2} stroke={SEPIA} strokeWidth={6} />
      {Array.from({ length: 60 }).map((_, i) => {
        const a = (i / 60) * Math.PI * 2;
        const l = i % 5 === 0 ? 14 : 6;
        return <line key={i} x1={Math.sin(a) * (92 - l)} y1={-Math.cos(a) * (92 - l)} x2={Math.sin(a) * 92} y2={-Math.cos(a) * 92} stroke={C.ink} strokeWidth={i % 5 === 0 ? 3.5 : 1.6} />;
      })}
      <line x1={0} y1={0} x2={0} y2={-55} stroke={C.ink} strokeWidth={6} strokeLinecap="round" transform="rotate(300)" />
      <line x1={0} y1={0} x2={0} y2={-78} stroke={C.ink} strokeWidth={4} strokeLinecap="round" transform="rotate(60)" />
      <line x1={0} y1={8} x2={0} y2={-84} stroke={C.coral} strokeWidth={2.5} transform={`rotate(${seg})`} />
      <circle r={6} fill={C.coral} />
    </svg>
  );
};

const Babilonia: React.FC<EscenaProps> = ({ lineas }) => {
  const [b1, b2, b3, b4] = lineas;
  const frame = useCurrentFrame();
  const epoca = <Epoca at={b1.at}>~1800 a.C. · Mesopotamia</Epoca>;
  if (frame >= b4.at) {
    // Reconstrucción de la tablilla YBC 7289: cuadrado con diagonales y 1;24,51,10
    return (
      <Split
        ratio={0.46}
        left={
          <>
            {epoca}
            <Tablilla style={{ position: "relative", width: 600, height: 600, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", padding: 0 }}>
              <svg width={520} height={520} viewBox="0 0 520 520">
                <g transform="rotate(-45 260 260)">
                  <rect x={130} y={130} width={260} height={260} fill="none" stroke="#5a3a1c" strokeWidth={6} />
                  <line x1={130} y1={130} x2={390} y2={390} stroke="#5a3a1c" strokeWidth={5} />
                  <line x1={390} y1={130} x2={130} y2={390} stroke="#5a3a1c" strokeWidth={5} />
                </g>
              </svg>
              <div style={{ position: "absolute", display: "flex", gap: 12, alignItems: "center", marginTop: 30 }}>
                {[1, 24, 51, 10].map((d, i) => (
                  <Cuneiforme key={i} n={d} h={34} />
                ))}
              </div>
            </Tablilla>
            <Nota>Reconstrucción de la tablilla YBC 7289 (Yale Babylonian Collection)</Nota>
          </>
        }
        right={
          <>
            <Words text="La raíz de *2*, hace casi 4,000 años" size={56} align="left" accent={SEPIA} delay={b4.at} />
            <Aparece at={b4.at + 30}>
              <Formula tex={"1 + \\frac{24}{60} + \\frac{51}{60^2} + \\frac{10}{60^3}"} size={56} />
            </Aparece>
            <Aparece at={b4.at + b4.frames * 0.45}>
              <Formula tex={"= 1.41421\\der{296}\\ldots"} size={56} />
            </Aparece>
            <Aparece at={b4.at + b4.frames * 0.6}>
              <Formula tex={"\\sqrt{2} = 1.41421\\sal{356}\\ldots"} size={56} />
            </Aparece>
            <Aparece at={b4.at + b4.frames * 0.8}>
              <Chip bg={C.yellow} size={28}>
                error menor a una millonésima
              </Chip>
            </Aparece>
          </>
        }
      />
    );
  }
  return (
    <Split
      ratio={0.48}
      left={
        <>
          {epoca}
          {frame < b2.at ? (
            <Tablilla style={{ display: "flex", flexDirection: "column", gap: 24, alignItems: "center", width: 560 }}>
              <div style={{ display: "flex", gap: 60, alignItems: "center" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <Cuneiforme n={1} h={110} />
                  <span style={{ fontFamily: MONO, fontWeight: 800, fontSize: 40 }}>1</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <Cuneiforme n={10} h={110} />
                  <span style={{ fontFamily: MONO, fontWeight: 800, fontSize: 40 }}>10</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <Cuneiforme n={23} h={80} />
                  <span style={{ fontFamily: MONO, fontWeight: 800, fontSize: 40 }}>23</span>
                </div>
              </div>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 28 }}>escritura con caña sobre arcilla</div>
            </Tablilla>
          ) : frame < b3.at ? (
            <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
              <Reloj size={380} />
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {["60 minutos", "60 segundos", "360 grados"].map((t, i) => (
                  <Aparece key={t} at={b2.at + 20 + i * 25}>
                    <Chip bg={SEPIA} color={C.bg} size={36}>
                      {t}
                    </Chip>
                  </Aparece>
                ))}
              </div>
            </div>
          ) : (
            <div style={{ display: "flex", gap: 18 }}>
              {[
                [1, "× 1"],
                [24, "÷ 60"],
                [51, "÷ 60²"],
                [10, "÷ 60³"],
              ].map(([d, p], i) => (
                <Aparece key={i} at={b3.at + 20 + i * 14}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
                    <Tablilla style={{ padding: "18px 14px", borderRadius: 18, minWidth: 120, display: "flex", justifyContent: "center" }}>
                      <Cuneiforme n={d as number} h={56} />
                    </Tablilla>
                    <span style={{ fontFamily: MONO, fontWeight: 800, fontSize: 40, color: C.ink }}>{d}</span>
                    <span style={{ fontFamily: MONO, fontSize: 30, color: SEPIA }}>{p}</span>
                  </div>
                </Aparece>
              ))}
            </div>
          )}
        </>
      }
      right={
        <>
          <Words text="Babilonios: *base 60*" size={66} align="left" accent={SEPIA} delay={b1.at} />
          <Aparece at={b1.at + 40}>
            <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 36, color: C.ink, lineHeight: 1.35 }}>
              Dos marcas: <span style={{ color: SEPIA }}>clavo = 1</span>, <span style={{ color: SEPIA }}>esquina = 10</span>
            </div>
          </Aparece>
          {frame >= b3.at && (
            <Aparece at={b3.at}>
              <Card accent={SEPIA} style={{ padding: "16px 26px" }}>
                <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 38, color: C.ink }}>POSICIONAL</div>
                <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 30, color: C.dim }}>el lugar cambia el valor, como en nuestros números</div>
              </Card>
            </Aparece>
          )}
        </>
      }
    />
  );
};

const Egipto: React.FC<EscenaProps> = ({ lineas }) => {
  const [e1, e2, e3, e4] = lineas;
  const frame = useCurrentFrame();
  const epoca = <Epoca at={e1.at}>~1550 a.C. · Egipto</Epoca>;
  if (frame < e2.at) {
    // 1,325 = 1 loto, 3 cuerdas, 2 asas, 5 palitos
    const grupo = (v: 1 | 10 | 100 | 1000, k: number, at: number) => (
      <Aparece at={at}>
        <div style={{ display: "flex", gap: 2 }}>
          {Array.from({ length: k }).map((_, i) => (
            <Jeroglifico key={i} valor={v} h={110} />
          ))}
        </div>
      </Aparece>
    );
    return (
      <Stage gap={34}>
        {epoca}
        <Words text="Egipcios: números con *dibujos*" size={64} accent={SEPIA} delay={e1.at} />
        <div style={{ display: "flex", gap: 50 }}>
          {([
            [1, "1 · palito"],
            [10, "10 · asa"],
            [100, "100 · cuerda"],
            [1000, "1000 · loto"],
          ] as const).map(([v, t], i) => (
            <Aparece key={v} at={e1.at + 20 + i * 14}>
              <Papiro rot={0} style={{ padding: "14px 24px", display: "flex", flexDirection: "column", alignItems: "center" }}>
                <Jeroglifico valor={v} h={110} />
                <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 26 }}>{t}</span>
              </Papiro>
            </Aparece>
          ))}
        </div>
        <Aparece at={e1.at + e1.frames * 0.6}>
          <Papiro rot={0.6} style={{ display: "flex", alignItems: "flex-end", gap: 26, padding: "16px 30px" }}>
            {grupo(1000, 1, e1.at + e1.frames * 0.6)}
            {grupo(100, 3, e1.at + e1.frames * 0.65)}
            {grupo(10, 2, e1.at + e1.frames * 0.7)}
            {grupo(1, 5, e1.at + e1.frames * 0.75)}
            <span style={{ fontFamily: MONO, fontWeight: 800, fontSize: 52, marginLeft: 20 }}>= 1,325</span>
          </Papiro>
        </Aparece>
      </Stage>
    );
  }
  if (frame < e3.at) {
    return (
      <Stage gap={30}>
        {epoca}
        <Papiro style={{ width: 1100, padding: "40px 60px" }}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 56 }}>Papiro Rhind</div>
          <div style={{ fontFamily: MONO, fontSize: 32, marginTop: 8 }}>~1550 a.C. · copiado por el escriba Ahmes · 84 problemas</div>
          <div style={{ display: "flex", gap: 40, marginTop: 30, opacity: 0.85 }}>
            {[0, 1, 2, 3, 4, 5].map((k) => (
              <div key={k} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[0, 1, 2, 3].map((r) => (
                  <div key={r} style={{ height: 10, width: 90 + ((k * 37 + r * 23) % 60), background: "#5a3a1c55", borderRadius: 5 }} />
                ))}
              </div>
            ))}
          </div>
        </Papiro>
        <Nota>Ilustración (no es una foto del papiro)</Nota>
      </Stage>
    );
  }
  return (
    <Split
      ratio={0.48}
      left={
        <>
          {epoca}
          <Duplicar atFilas={e3.at} durFilas={e3.frames * 0.3} atMarcas={e3.at + e3.frames * 0.55} atSuma={e3.at + e3.frames * 0.8} size={50} />
        </>
      }
      right={
        <>
          <Aparece at={e4.at}>
            <Formula tex={"13 = 8 + 4 + 1"} size={64} />
          </Aparece>
          <Bits at={e4.at + 30} />
          {frame >= e4.at + e4.frames * 0.55 && (
            <Aparece at={e4.at + e4.frames * 0.55}>
              <Card accent={C.blue} style={{ padding: "14px 24px" }}>
                <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 34, color: C.ink }}>
                  12 = 1100 → ×2 → 11000 = 24
                </div>
                <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 28, color: C.dim }}>duplicar = mover un lugar</div>
              </Card>
            </Aparece>
          )}
        </>
      }
    />
  );
};

const Grecia: React.FC<EscenaProps> = ({ lineas }) => {
  const [k1, k2, k3, k4] = lineas;
  const frame = useCurrentFrame();
  if (frame >= k3.at) {
    const s = (frame - k3.at) / 30;
    const cam = camaraEn(
      [
        [0, { pos: [1.4, 0.6, 15.5], mira: [1.4, 0.0, 0], fov: 32 }],
        [6, { pos: [4.6, 2.6, 11.0], mira: [1.6, 0.0, 0], fov: 32 }],
        [13, { pos: [6.6, 2.0, 7.6], mira: [2.6, 0.0, 0.1], fov: 30 }],
        [20, { pos: [5.0, 3.6, 7.2], mira: [2.4, 0.1, 0.2], fov: 30 }],
      ],
      s,
    );
    return (
      <>
        <Lienzo cam={cam} fondo="#120d08" ambiente={0.6} luz={{ pos: [3, 4, 5], intensidad: 2.6 }}>
          <Anticitera s={s} />
        </Lienzo>
        <div style={{ position: "absolute", left: 70, top: 120, display: "flex", flexDirection: "column", gap: 16, maxWidth: 640 }}>
          <Aparece at={k3.at + 10}>
            <div style={{ background: "#0b1020dd", borderRadius: 20, padding: "18px 28px", border: `3px solid ${SEPIA}88` }}>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 46, color: C.ink }}>Mecanismo de Anticitera</div>
              <div style={{ fontFamily: MONO, fontSize: 28, color: SEPIA }}>~150–100 a.C. · rescatado en 1901 · +30 engranajes</div>
            </div>
          </Aparece>
          {frame >= k4.at && (
            <Aparece at={k4.at}>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                {["Sol", "Luna", "eclipses"].map((t, i) => (
                  <Aparece key={t} at={k4.at + 10 + i * 18}>
                    <Chip bg={SEPIA} color={C.bg} size={32}>
                      {t}
                    </Chip>
                  </Aparece>
                ))}
              </div>
            </Aparece>
          )}
          {frame >= k4.at + k4.frames * 0.55 && (
            <Aparece at={k4.at + k4.frames * 0.55}>
              <Sticker bg={C.yellow} size={32}>
                ¿la primera computadora analógica?
              </Sticker>
            </Aparece>
          )}
        </div>
        <Nota>Reconstrucción animada simplificada</Nota>
      </>
    );
  }
  const letras: [string, string][] = [
    ["α", "1"],
    ["β", "2"],
    ["γ", "3"],
    ["ι", "10"],
    ["κ", "20"],
    ["ρ", "100"],
  ];
  return (
    <Split
      ratio={0.5}
      left={
        <>
          <Epoca at={k1.at}>s. III a.C. · Grecia</Epoca>
          <Words text="Griegos: *letras* como números" size={62} align="left" accent={SEPIA} delay={k1.at} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 170px)", gap: 14 }}>
            {letras.map(([l, v], i) => (
              <Aparece key={l} at={k1.at + 20 + i * 8}>
                <Card accent={SEPIA} style={{ textAlign: "center", padding: "10px 6px" }}>
                  <span style={{ fontFamily: "serif", fontSize: 60, color: C.ink }}>{l}</span>
                  <span style={{ fontFamily: MONO, fontSize: 32, color: SEPIA, marginLeft: 14 }}>{v}</span>
                </Card>
              </Aparece>
            ))}
          </div>
          <Aparece at={k1.at + k1.frames * 0.6}>
            <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 36, color: C.ink }}>
              <span style={{ fontFamily: "serif", fontSize: 50 }}>ρκγ</span> = 100 + 20 + 3 = 123
            </div>
          </Aparece>
        </>
      }
      right={
        frame >= k2.at ? (
          <Aparece at={k2.at}>
            <Papiro style={{ width: 640 }}>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 44 }}>Arquímedes</div>
              <div style={{ fontFamily: MONO, fontSize: 28, marginBottom: 18 }}>«El contador de arena» · s. III a.C.</div>
              <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 32, lineHeight: 1.35 }}>¿Cuántos granos de arena caben en el universo?</div>
              <div style={{ marginTop: 18 }}>
                <Formula tex={"\\approx 10^{63}"} size={80} color={TINTA} />
              </div>
            </Papiro>
          </Aparece>
        ) : null
      }
    />
  );
};

const Roma: React.FC<EscenaProps> = ({ lineas }) => {
  const [r1, r2, r3] = lineas;
  const frame = useCurrentFrame();
  if (frame >= r3.at) {
    const s = (frame - r3.at) / 30;
    const cam = camaraEn(
      [
        [0, { pos: [-0.6, 7.2, 6.6], mira: [-0.4, 0, 0.1], fov: 34 }],
        [9, { pos: [-1.8, 5.4, 5.6], mira: [-0.4, 0, 0.2], fov: 34 }],
      ],
      s,
    );
    return (
      <>
        <Lienzo cam={cam} fondo="#16110b" ambiente={0.65} luz={{ pos: [-2, 5, 3], intensidad: 2.4 }}>
          <TableroRomano s={s - 0.6} />
        </Lienzo>
        <div style={{ position: "absolute", right: 70, top: 130, display: "flex", flexDirection: "column", gap: 16, alignItems: "flex-end" }}>
          <Aparece at={r3.at + 10}>
            <div style={{ background: "#0b1020dd", borderRadius: 20, padding: "16px 26px", border: `3px solid ${SEPIA}88`, textAlign: "right" }}>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 44, color: C.ink }}>Tablero de cálculo</div>
              <div style={{ fontFamily: MONO, fontSize: 30, color: SEPIA }}>MM · XX · V · II = 2027</div>
            </div>
          </Aparece>
          <Aparece at={r3.at + r3.frames * 0.55}>
            <div style={{ background: "#0b1020dd", borderRadius: 20, padding: "16px 26px", border: `3px solid ${C.yellow}88` }}>
              <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 48, color: C.yellow }}>calculus</span>
              <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 38, color: C.ink }}> = piedrita → cálculo</span>
            </div>
          </Aparece>
        </div>
        <Nota>Reconstrucción animada</Nota>
      </>
    );
  }
  const simbolos: [string, number][] = [
    ["I", 1],
    ["V", 5],
    ["X", 10],
    ["L", 50],
    ["C", 100],
    ["D", 500],
    ["M", 1000],
  ];
  return (
    <Stage gap={34}>
      <Epoca at={r1.at}>s. I a.C. · Roma</Epoca>
      <Words text="Romanos: sin cero y *sin posición*" size={62} accent={SEPIA} delay={r1.at} />
      <div style={{ display: "flex", gap: 16 }}>
        {simbolos.map(([l, v], i) => (
          <Aparece key={l} at={r1.at + 20 + i * 6}>
            <Card accent={SEPIA} style={{ width: 150, textAlign: "center", padding: "10px 4px" }}>
              <div style={{ fontFamily: "serif", fontWeight: 700, fontSize: 64, color: C.ink }}>{l}</div>
              <div style={{ fontFamily: MONO, fontSize: 28, color: SEPIA }}>{v}</div>
            </Card>
          </Aparece>
        ))}
      </div>
      {frame < r2.at ? (
        <Aparece at={r1.at + r1.frames * 0.55}>
          <div style={{ fontFamily: "serif", fontWeight: 700, fontSize: 80, color: C.ink, letterSpacing: 8 }}>
            MMXXVII <span style={{ fontFamily: MONO, fontSize: 50, color: SEPIA, letterSpacing: 0 }}>= 2027</span>
          </div>
        </Aparece>
      ) : (
        <Aparece at={r2.at}>
          <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
            <div style={{ position: "relative", fontFamily: "serif", fontWeight: 700, fontSize: 72, color: C.ink }}>
              XIII × XII = ?
              {frame >= r2.at + r2.frames * 0.35 && <div style={{ position: "absolute", left: -10, right: -10, top: "52%", height: 8, background: C.coral, rotate: "-4deg" }} />}
            </div>
            {frame >= r2.at + r2.frames * 0.5 && (
              <Aparece at={r2.at + r2.frames * 0.5}>
                <Sticker bg={C.yellow} size={34}>
                  escribir ≠ calcular
                </Sticker>
              </Aparece>
            )}
          </div>
        </Aparece>
      )}
    </Stage>
  );
};

const MayaEsc: React.FC<EscenaProps> = ({ lineas }) => {
  const [m1, m2, m3, m4] = lineas;
  const frame = useCurrentFrame();
  const epoca = <Epoca at={m1.at}>s. I–IX · Mesoamérica</Epoca>;
  if (frame < m3.at) {
    return (
      <Stage gap={34}>
        {epoca}
        <Words text="Mayas: *3 símbolos*" size={68} accent={SEPIA} delay={m1.at} />
        <div style={{ display: "flex", gap: 40, alignItems: "flex-end" }}>
          {([
            [1, "punto = 1"],
            [5, "barra = 5"],
            [0, "concha = 0"],
          ] as const).map(([n, t], i) => (
            <Aparece key={t} at={m1.at + 30 + i * 20}>
              <Card accent={SEPIA} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, padding: "24px 30px", width: 280 }}>
                <Maya n={n} s={1.2} />
                <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 34, color: C.ink }}>{t}</span>
              </Card>
            </Aparece>
          ))}
        </div>
        {frame >= m2.at && (
          <div style={{ display: "flex", gap: 14, alignItems: "flex-end" }}>
            {Array.from({ length: 20 }).map((_, n) => (
              <Aparece key={n} at={m2.at + n * 3}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, width: 70 }}>
                  <Maya n={n} s={0.45} />
                  <span style={{ fontFamily: MONO, fontSize: 22, color: C.dim }}>{n}</span>
                </div>
              </Aparece>
            ))}
          </div>
        )}
      </Stage>
    );
  }
  const niveles = [
    { n: 5, v: "× 400", t: "2000" },
    { n: 1, v: "× 20", t: "20" },
    { n: 7, v: "× 1", t: "7" },
  ];
  return (
    <Split
      ratio={0.46}
      left={
        <>
          {epoca}
          <div style={{ display: "flex", flexDirection: "column", gap: 22, alignItems: "center" }}>
            {niveles.map((l, i) => (
              <Aparece key={i} at={m3.at + (2 - i) * m3.frames * 0.28}>
                <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
                  <div style={{ width: 200, minHeight: 110, display: "flex", alignItems: "center", justifyContent: "center", borderBottom: `3px dashed ${C.dim}55`, paddingBottom: 10 }}>
                    <Maya n={l.n} s={1.15} />
                  </div>
                  <span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 38, color: SEPIA, width: 140 }}>{l.v}</span>
                  <span style={{ fontFamily: MONO, fontWeight: 800, fontSize: 42, color: C.ink }}>{l.t}</span>
                </div>
              </Aparece>
            ))}
          </div>
        </>
      }
      right={
        <>
          <Words text="2027 en *maya*" size={70} align="left" accent={SEPIA} delay={m3.at} />
          <Aparece at={m3.at + m3.frames * 0.85}>
            <Formula tex={"5 \\cdot 400 + 1 \\cdot 20 + 7 = 2027"} size={54} />
          </Aparece>
          {frame >= m4.at && (
            <Aparece at={m4.at}>
              <Card accent={C.yellow} style={{ display: "flex", alignItems: "center", gap: 26, padding: "18px 26px", boxShadow: `0 0 50px ${C.yellow}55` }}>
                <Maya n={0} s={1} />
                <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 32, color: C.ink, lineHeight: 1.3 }}>
                  uno de los primeros <b style={{ color: C.yellow }}>ceros</b>,<br />inventado de forma independiente
                </div>
              </Card>
            </Aparece>
          )}
          <Nota>En el calendario (Cuenta Larga), el tercer nivel valía 360, no 400.</Nota>
        </>
      }
    />
  );
};

const Mito: React.FC<EscenaProps> = ({ lineas }) => {
  const [x1, x2] = lineas;
  const frame = useCurrentFrame();
  return (
    <Stage gap={36}>
      <Sticker bg={C.coral} color={C.ink} size={44}>
        MITO
      </Sticker>
      <div style={{ position: "relative" }}>
        <Words text="«Los romanos no sabían calcular»" size={62} delay={x1.at} />
        {frame >= x1.at + x1.frames * 0.3 && <div style={{ position: "absolute", left: -10, right: -10, top: "50%", height: 8, background: C.coral, rotate: "-2deg" }} />}
      </div>
      {frame >= x2.at && (
        <div style={{ display: "flex", gap: 40, alignItems: "center" }}>
          <Aparece at={x2.at}>
            <Card accent={SEPIA} style={{ width: 460, textAlign: "center" }}>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 40, color: SEPIA }}>ESCRIBIR</div>
              <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 30, color: C.ink }}>numerales · los datos</div>
            </Card>
          </Aparece>
          <Aparece at={x2.at + 20}>
            <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 50, color: C.dim }}>≠</span>
          </Aparece>
          <Aparece at={x2.at + 30}>
            <Card accent={C.blue} style={{ width: 460, textAlign: "center" }}>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 40, color: C.blue }}>CALCULAR</div>
              <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 30, color: C.ink }}>ábaco · la máquina</div>
            </Card>
          </Aparece>
        </div>
      )}
    </Stage>
  );
};

const Hoy: React.FC<EscenaProps> = ({ lineas }) => {
  const [h1] = lineas;
  const items: [string, string, string][] = [
    ["60 min", "base 60", "Babilonia"],
    ["cálculo", "calculus", "Roma"],
    ["0", "posición y cero", "Babilonia · mayas"],
    ["1101", "duplicar y sumar", "Egipto"],
  ];
  return (
    <Stage gap={36}>
      <Words text="¿Qué queda *hoy*?" size={72} accent={SEPIA} delay={h1.at} />
      <div style={{ display: "flex", gap: 26 }}>
        {items.map(([a, b, c], i) => (
          <Aparece key={a} at={h1.at + 15 + (i * h1.frames * 0.8) / 4}>
            <Card accent={SEPIA} style={{ width: 360, textAlign: "center", padding: "26px 16px" }}>
              <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 58, color: C.ink }}>{a}</div>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 30, color: SEPIA, marginTop: 6 }}>{b}</div>
              <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 26, color: C.dim }}>{c}</div>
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
  const formas: [React.ReactNode, string][] = [
    [<span style={{ fontFamily: MONO }}>2027</span>, "decimal"],
    [<span style={{ fontFamily: "serif" }}>MMXXVII</span>, "romano"],
    [
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
        <Maya n={5} s={0.4} />
        <Maya n={1} s={0.4} />
        <Maya n={7} s={0.4} />
      </div>,
      "maya",
    ],
    [<span style={{ fontFamily: MONO, fontSize: 34 }}>11111101011</span>, "binario"],
    [<span style={{ fontFamily: MONO }}>"2027"</span>, "texto"],
  ];
  const pS = useP(p2.at + p2.frames * 0.35, p2.at + p2.frames * 0.35 + 20);
  return (
    <Stage gap={26}>
      <Chip bg={C.purple} color={C.bg} size={28}>
        PLUS · CIENCIA DE DATOS
      </Chip>
      <Words text="Un *plus*: el tipo de dato importa" size={56} accent={C.purple} delay={p1.at} />
      {frame < p2.at ? (
        <div style={{ display: "flex", gap: 20, alignItems: "stretch" }}>
          {formas.map(([v, t], i) => (
            <Aparece key={t} at={p1.at + 30 + i * 18}>
              <Card accent={C.purple} style={{ width: 300, height: 220, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12 }}>
                <div style={{ fontWeight: 800, fontSize: 50, color: C.ink }}>{v}</div>
                <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 28, color: C.purple }}>{t}</div>
              </Card>
            </Aparece>
          ))}
        </div>
      ) : (
        <div style={{ display: "flex", gap: 60 }}>
          {[
            { t: "año como TEXTO", vals: ["\"100\"", "\"2027\"", "\"5\"", "\"99\""], mal: true },
            { t: "año como NÚMERO", vals: ["5", "99", "100", "2027"], mal: false },
          ].map((col) => (
            <Aparece key={col.t} at={p2.at + (col.mal ? 0 : 20)}>
              <Card accent={col.mal ? C.coral : C.green} style={{ width: 460 }}>
                <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 32, color: col.mal ? C.coral : C.green, marginBottom: 12 }}>
                  {col.t} · ordenado ↓
                </div>
                {col.vals.map((v, i) => (
                  <div key={v} style={{ fontFamily: MONO, fontSize: 38, color: C.ink, opacity: pS, padding: "4px 0", borderBottom: `1px solid ${C.dim}33`, background: col.mal && (i === 0 || i === 3) ? `${C.coral}22` : "transparent" }}>
                    {v}
                  </div>
                ))}
              </Card>
            </Aparece>
          ))}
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
          <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 90 }}>11 × 7</div>
          <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 40, marginTop: 10 }}>¿Qué filas escogería un escriba egipcio?</div>
        </Papiro>
      }
      ideas={["Computar = transformar símbolos con reglas", "Posición y cero: Babilonia y los mayas", "Máquinas desde la antigüedad: ábaco y Anticitera"]}
    />
  );
};

export const H01 = leerGuion(guion);

export const H01Antiguedad: React.FC = () => (
  <VideoLargo
    guion={H01}
    escenas={{
      gancho: Gancho,
      serie: () => <SerieHistoria n={1} unidad="PUA · Unidad I · temas 1.1 y 1.2" />,
      que_es: QueEs,
      babilonia: Babilonia,
      egipto: Egipto,
      grecia: Grecia,
      roma: Roma,
      maya: MayaEsc,
      mito: Mito,
      hoy: Hoy,
      plus: Plus,
      reto: Quiz,
      cierre: (p) => <CierreCurso {...p} n={2} titulo="Los primeros *algoritmos*" sub="India, China, Bagdad, Euclides y Aristóteles" />,
    }}
  />
);
