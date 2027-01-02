import React from "react";
import { useCurrentFrame } from "remotion";
import { Card, Stage, Sticker, Words } from "../kit/kit";
import { enPalabra, leerGuion, VideoLargo, type EscenaProps, type LineaPlan } from "../kit/largo";
import { Aparece, Chip, Codigo } from "../kit/futbol";
import { CierreCurso, COL, Cuidado, Curva, Formula, Nota, Objetivo, Plano, PlusDatos, RetoResumen } from "../kit/curso";
import { SerieIntegral } from "../kit/integral";
import { Lienzo } from "../kit/three/Lienzo";
import { camaraEn } from "../kit/three/Camara";
import { ParabolaArquimedes, RiemannBloques } from "../kit/three/Integral3D";
import { C, FONT, MONO } from "../kit/theme";
import guion from "../guiones/ci01-riemann.json";

// Cálculo Integral #1 · Área bajo la curva: sumas de Riemann (PUA I · 1.1, 1.2). Énfasis matemático; la Ciencia de
// Datos es un plus. 3D con look de cine: los triángulos de Arquímedes (una generación cada 0.8 s) y las sumas de
// Riemann como bloques de luz (4 → 10 → 100 al decir cada número). Cuentas verificadas con SymPy (ver _nota del guion).

const W = (l: LineaPlan, p: string, n = 0) => enPalabra(l, p, n);
const p0 = (frame: number, a: number, dur: number) => Math.max(0, Math.min(1, (frame - a) / Math.max(1, dur)));
const suave = (t: number) => t * t * (3 - 2 * t);
const CINE = { exposicion: 1.35, rayos: 0, bloom: 0.5, umbral: 0.8, negros: 0.25 };

const Panel: React.FC<{ color: string; children: React.ReactNode; style?: React.CSSProperties }> = ({ color, children, style }) => (
  <div style={{ background: "#0b1020e6", border: `3px solid ${color}`, borderRadius: 18, padding: "14px 24px", ...style }}>{children}</div>
);
const T: React.FC<{ children: React.ReactNode; color?: string; size?: number }> = ({ children, color = C.ink, size = 36 }) => (
  <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: size, color, lineHeight: 1.15 }}>{children}</div>
);
const M: React.FC<{ children: React.ReactNode; color?: string; size?: number }> = ({ children, color = C.dim, size = 24 }) => (
  <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: size, color }}>{children}</div>
);

// ───────────────────────── Gancho: Arquímedes (3D) ─────────────────────────

const Gancho: React.FC<EscenaProps> = ({ lineas, frames }) => {
  const [g1, g2, g3] = lineas;
  const frame = useCurrentFrame();
  const s = frame / 30;
  const atTri = W(g2, "triángulos");
  const cam = camaraEn(
    [
      [0, { pos: [-1.5, 3.2, 11], mira: [0, 2.6, 0], fov: 46 }],
      [atTri / 30, { pos: [0, 3, 9.8], mira: [0, 2.6, 0], fov: 46 }],
      [frames / 30, { pos: [0.6, 3.1, 10.2], mira: [0, 2.6, 0], fov: 46 }],
    ],
    s,
  );
  return (
    <>
      <Lienzo cam={cam} fondo="#03050b" ambiente={0.3} luz={{ pos: [3, 8, 6], intensidad: 0.5, color: "#cfe0ff" }} cine={CINE} bruma={{ color: "#03050b", densidad: 0.02 }}>
        <ParabolaArquimedes s={s} tTri={atTri / 30} />
      </Lienzo>
      <div style={{ position: "absolute", left: 80, top: 120, display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-start" }}>
        <Aparece at={g1.at}>
          <Panel color={C.yellow}>
            <M color={C.yellow}>ARQUÍMEDES · SIGLO III a. C.</M>
            {frame >= W(g1, "parábola") && <T size={40}>medir un trozo de parábola</T>}
          </Panel>
        </Aparece>
      </div>
      <div style={{ position: "absolute", right: 90, top: 120, display: "flex", flexDirection: "column", gap: 12, alignItems: "flex-end" }}>
        {frame >= atTri && (
          <Aparece at={atTri}>
            <Panel color={C.yellow}>
              <Formula tex={"\\text{triángulo} = \\tfrac{1}{8}"} size={44} color={C.yellow} />
            </Panel>
          </Aparece>
        )}
        {frame >= W(g2, "probó") && (
          <Aparece at={W(g2, "probó")}>
            <Panel color={C.coral}>
              <Formula tex={"\\text{trozo} = \\tfrac{1}{6}"} size={44} color={C.coral} />
            </Panel>
          </Aparece>
        )}
        {frame >= W(g2, "4/3") && (
          <Aparece at={W(g2, "4/3")}>
            <Panel color={C.ink}>
              <Formula tex={"\\tfrac{1}{6} \\div \\tfrac{1}{8} = \\tfrac{4}{3}"} size={52} />
            </Panel>
          </Aparece>
        )}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 230, display: "flex", justifyContent: "center" }}>
        {frame >= W(g3, "integral") && (
          <Sticker bg={C.coral} color={C.bg} size={44} delay={W(g3, "integral")}>
            lo curvo con piezas rectas
          </Sticker>
        )}
      </div>
      <Nota>Arquímedes, «Cuadratura de la parábola» · y = x² de 0 a 1 · ilustración 3D</Nota>
    </>
  );
};

// ───────────────────────── Recuerda y objetivo ─────────────────────────

const RecuerdaObjetivo: React.FC<EscenaProps> = ({ lineas }) => {
  const [r1, o1] = lineas;
  const frame = useCurrentFrame();
  if (frame >= o1.at) {
    return (
      <Objetivo
        at={o1.at}
        metas={[
          { at: W(o1, "aproximar"), t: "Aproximar un área con rectángulos" },
          { at: W(o1, "sumas"), t: "Calcular sumas superiores e inferiores" },
          { at: W(o1, "límite"), t: "Entender por qué el límite da el área exacta" },
        ]}
      />
    );
  }
  const atAcum = W(r1, "acumula");
  const pa = suave(p0(frame, atAcum, 40));
  const f = (x: number) => 0.4 + 0.25 * x * x;
  return (
    <Stage gap={30}>
      <Aparece at={r1.at}>
        <Chip bg={C.blue} color={C.ink} size={30}>
          RECUERDA · CÁLCULO DIFERENCIAL
        </Chip>
      </Aparece>
      <div style={{ display: "flex", gap: 60 }}>
        <Card accent={C.coral} style={{ padding: "16px 24px", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Plano w={560} h={300} x={[0, 3]} y={[0, 3]} etiquetaY="">
            {(e) => (
              <>
                <Curva e={e} f={f} x={[0, 3]} color={COL.salida} />
                <line x1={e.X(0.8)} y1={e.Y(f(2) - 0.5 * 1.2)} x2={e.X(3)} y2={e.Y(f(2) + 0.5 * 1)} stroke={COL.derivada} strokeWidth={5} />
                <circle cx={e.X(2)} cy={e.Y(f(2))} r={10} fill={COL.derivada} />
              </>
            )}
          </Plano>
          <T color={C.coral}>derivada = cómo cambia</T>
        </Card>
        <div style={{ opacity: frame >= W(r1, "contraria") ? 1 : 0.12 }}>
          <Card accent={C.green} style={{ padding: "16px 24px", display: "flex", flexDirection: "column", alignItems: "center" }}>
            <Plano w={560} h={300} x={[0, 3]} y={[0, 3]} etiquetaY="">
              {(e) => {
                const hasta = 3 * pa;
                const pts = Array.from({ length: 60 }, (_, i) => {
                  const x = (hasta * i) / 59;
                  return `${e.X(x)},${e.Y(f(x))}`;
                });
                return (
                  <>
                    {pa > 0 && <polygon points={`${e.X(0)},${e.Y(0)} ${pts.join(" ")} ${e.X(hasta)},${e.Y(0)}`} fill={`${COL.derivada}55`} />}
                    <Curva e={e} f={f} x={[0, 3]} color={COL.salida} />
                  </>
                );
              }}
            </Plano>
            <T color={C.green}>integral = cuánto se acumula</T>
          </Card>
        </div>
      </div>
      {frame >= W(r1, "área") && (
        <Sticker bg={C.coral} color={C.bg} size={38} delay={W(r1, "área")}>
          en una gráfica: un área
        </Sticker>
      )}
    </Stage>
  );
};

// ───────────────────────── Axiomas del área ─────────────────────────

const Axiomas: React.FC<EscenaProps> = ({ lineas }) => {
  const [q1, q2, q3] = lineas;
  const frame = useCurrentFrame();
  const reglas: [string, string, LineaPlan, string][] = [
    ["nunca es negativa", "área ≥ 0", q2, "negativa"],
    ["figuras iguales, área igual", "△ ≅ △", q2, "iguales"],
    ["si no se enciman, se suman", "A + B", q2, "enciman"],
    ["rectángulo = base × altura", "3 × 2 = 6", q2, "rectángulo"],
    ["dentro de otra: menor o igual", "A ⊆ B ⇒ área A ≤ área B", q3, "cabe"],
  ];
  const clave = frame >= W(q3, "atrapar");
  return (
    <Stage gap={30}>
      <Words text="¿Qué es el *área*? 5 reglas" size={64} accent={C.coral} delay={q1.at} />
      <div style={{ display: "flex", gap: 18, flexWrap: "wrap", justifyContent: "center", width: 1700 }}>
        {reglas.map(([t, f, l, pal], i) => {
          const on = frame >= W(l, pal);
          const destaca = clave && (i === 3 || i === 4);
          return (
            <div key={t} style={{ opacity: on ? 1 : 0.1, scale: destaca ? "1.06" : "1" }}>
              <Card accent={destaca ? C.yellow : C.coral} style={{ width: 520, padding: "16px 22px", display: "flex", flexDirection: "column", gap: 8 }}>
                <M color={destaca ? C.yellow : C.coral}>REGLA {i + 1}</M>
                <T size={34}>{t}</T>
                <M color={C.ink} size={26}>
                  {f}
                </M>
              </Card>
            </div>
          );
        })}
      </div>
      <Nota>definición axiomática de área (tema 1.1)</Nota>
    </Stage>
  );
};

// ───────────────────────── Sumas superiores e inferiores (3D) ─────────────────────────

const Calcula: React.FC<EscenaProps> = ({ lineas, frames }) => {
  const [c1, c2, c3, c4] = lineas;
  const frame = useCurrentFrame();
  const s = frame / 30;
  const at4 = W(c1, "4");
  const atInf = W(c2, "bajo");
  const atSup = W(c2, "alto");
  const at10 = W(c3, "10");
  const at100 = W(c3, "100");
  const cam = camaraEn(
    [
      [0, { pos: [-2.2, 3.6, 14.5], mira: [-1.3, 3.2, 0], fov: 46 }],
      [atSup / 30, { pos: [-3, 3.8, 14], mira: [-1.3, 3.2, 0], fov: 46 }],
      [at100 / 30, { pos: [-0.8, 3.8, 14], mira: [-1.3, 3.2, 0], fov: 46 }],
      [frames / 30, { pos: [-0.4, 3.9, 14.3], mira: [-1.3, 3.2, 0], fov: 46 }],
    ],
    s,
  );
  const n = frame >= at100 ? 100 : frame >= at10 ? 10 : 4;
  const val: Record<number, [string, string]> = { 4: ["7/32 ≈ 0.219", "15/32 ≈ 0.469"], 10: ["0.285", "0.385"], 100: ["0.328", "0.338"] };
  return (
    <>
      <Lienzo cam={cam} fondo="#03050b" ambiente={0.35} luz={{ pos: [3, 8, 6], intensidad: 0.6, color: "#cfe0ff" }} cine={CINE} bruma={{ color: "#03050b", densidad: 0.015 }}>
        <RiemannBloques s={s} tN={[[4, at4 / 30], [10, at10 / 30], [100, at100 / 30]]} tInf={atInf / 30} tSup={atSup / 30} />
      </Lienzo>
      <div style={{ position: "absolute", left: 80, top: 120, display: "flex", flexDirection: "column", gap: 12, alignItems: "flex-start" }}>
        <Aparece at={c1.at}>
          <Panel color={C.green}>
            <Formula tex={"\\sal{f(x) = x^2}, \\quad \\ent{x} \\in [0, 1]"} size={40} />
            {frame >= at4 && <M color={C.yellow}>n = {n} tramos · Δx = 1/{n}</M>}
          </Panel>
        </Aparece>
        {frame >= atInf && (
          <Panel color={C.blue}>
            <M color={C.blue}>SUMA INFERIOR (punto más bajo)</M>
            <T size={38}>{val[n][0]}</T>
          </Panel>
        )}
        {frame >= atSup && (
          <Panel color={C.coral}>
            <M color={C.coral}>SUMA SUPERIOR (punto más alto)</M>
            <T size={38}>{val[n][1]}</T>
          </Panel>
        )}
      </div>
      <div style={{ position: "absolute", right: 90, top: 120, display: "flex", flexDirection: "column", gap: 12, alignItems: "flex-end" }}>
        {frame >= W(c3, "atrapada") && (
          <Aparece at={W(c3, "atrapada")}>
            <Panel color={C.ink}>
              <Formula tex={"\\text{inferior} \\le \\der{\\text{área}} \\le \\text{superior}"} size={36} />
            </Panel>
          </Aparece>
        )}
        {frame >= c4.at && (
          <Aparece at={c4.at}>
            <Panel color={C.yellow}>
              <Formula tex={"\\sum_{i=1}^{n} \\sal{f(x_i)}\\,\\reg{\\Delta x}"} size={46} />
            </Panel>
          </Aparece>
        )}
        {frame >= W(c4, "1/3") && (
          <Aparece at={W(c4, "1/3")}>
            <Panel color={C.coral}>
              <Formula tex={"n \\to \\infty: \\quad \\der{\\text{área}} = \\tfrac{1}{3}"} size={46} />
            </Panel>
          </Aparece>
        )}
      </div>
      <Nota>azul: suma inferior · coral: suma superior · ilustración 3D</Nota>
    </>
  );
};

// ───────────────────────── ¿Qué obtenemos? ─────────────────────────

const Obtenemos: React.FC<EscenaProps> = ({ lineas }) => {
  const [b1, b2] = lineas;
  const frame = useCurrentFrame();
  const p = suave(p0(frame, b1.at, 60));
  const U = (n: number) => ((n + 1) * (2 * n + 1)) / (6 * n * n);
  const L = (n: number) => ((n - 1) * (2 * n - 1)) / (6 * n * n);
  const nMax = Math.max(1, Math.round(1 + 29 * p));
  return (
    <Stage gap={26}>
      <Words text="¿Qué *obtenemos*?" size={64} accent={C.coral} delay={b1.at} />
      <div style={{ display: "flex", gap: 40, alignItems: "center" }}>
        <Card accent={C.coral} style={{ padding: "16px 24px" }}>
          <Plano w={760} h={340} x={[0, 30]} y={[0, 1]} paso={5} pasoY={0.25} etiquetaX="n" etiquetaY="suma">
            {(e) => (
              <>
                <line x1={e.X(0)} y1={e.Y(1 / 3)} x2={e.X(30)} y2={e.Y(1 / 3)} stroke={C.ink} strokeWidth={3} strokeDasharray="10 8" />
                {Array.from({ length: nMax }, (_, i) => i + 1).map((n) => (
                  <g key={n}>
                    <circle cx={e.X(n)} cy={e.Y(U(n))} r={6} fill={C.coral} />
                    <circle cx={e.X(n)} cy={e.Y(L(n))} r={6} fill={C.blue} />
                  </g>
                ))}
                <text x={e.X(30) + 10} y={e.Y(1 / 3) + 8} fontFamily={MONO} fontSize={26} fill={C.ink}>
                  1/3
                </text>
              </>
            )}
          </Plano>
        </Card>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {frame >= W(b1, "distancia") && (
            <Aparece at={W(b1, "distancia")}>
              <Panel color={C.yellow}>
                <Formula tex={"\\text{superior} - \\text{inferior} = \\tfrac{1}{n}"} size={40} />
                <M color={C.ink}>n = 4 → 0.25 · n = 100 → 0.01</M>
              </Panel>
            </Aparece>
          )}
          {frame >= W(b2, "cuadrados") && (
            <Aparece at={W(b2, "cuadrados")}>
              <Panel color={C.green}>
                <M color={C.green}>UNIDADES</M>
                <T size={32}>metros × metros = m²</T>
              </Panel>
            </Aparece>
          )}
        </div>
      </div>
    </Stage>
  );
};

// ───────────────────────── ¿Para qué se usa? ─────────────────────────

const RIO = (x: number) => 120 + 60 * Math.sin(x / 90) + 25 * Math.sin(x / 37);
const ParaQue: React.FC<EscenaProps> = ({ lineas }) => {
  const [u1] = lineas;
  const frame = useCurrentFrame();
  const atMide = W(u1, "ancho");
  const k = Math.max(0, Math.min(12, Math.floor((frame - atMide) / 6)));
  const area = Array.from({ length: k }, (_, i) => RIO(i * 60 + 30) / 10).reduce((a, b) => a + b, 0);
  return (
    <Stage gap={26}>
      <Words text="¿Para qué se *usa*?" size={64} accent={C.coral} delay={u1.at} />
      <div style={{ display: "flex", gap: 40, alignItems: "center" }}>
        <Card accent={C.blue} style={{ padding: 16 }}>
          <svg width={760} height={330}>
            <rect x={20} y={20} width={720} height={290} fill="#1a2a1a" />
            <path d={`M20 ${20 + RIO(0)} ${Array.from({ length: 73 }, (_, i) => `L${20 + i * 10} ${20 + RIO(i * 10)}`).join(" ")} L740 330 L20 330 Z`} fill="#1f4f8f" />
            {Array.from({ length: k }, (_, i) => (
              <g key={i}>
                <rect x={20 + i * 60} y={20} width={60} height={RIO(i * 60 + 30)} fill={`${C.yellow}33`} stroke={C.yellow} strokeWidth={2} />
              </g>
            ))}
            <text x={380} y={315} textAnchor="middle" fontFamily={MONO} fontSize={22} fill="#dfe6ff">
              río
            </text>
          </svg>
        </Card>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {frame >= atMide && (
            <Panel color={C.yellow}>
              <M color={C.yellow}>ancho cada 10 m</M>
              <T size={40}>área ≈ {Math.round(area * 10)} m²</T>
            </Panel>
          )}
          {frame >= W(u1, "Riemann") && (
            <Chip bg={C.coral} color={C.bg} size={28}>
              una suma de Riemann real
            </Chip>
          )}
        </div>
      </div>
      <Nota>Ejemplo simplificado</Nota>
    </Stage>
  );
};

// ───────────────────────── Plus: AUC ─────────────────────────

const ROC: [number, number][] = [
  [0, 0],
  [0.2, 0.6],
  [0.5, 0.9],
  [1, 1],
];
const Plus: React.FC<EscenaProps> = ({ lineas }) => {
  const [p1] = lineas;
  const frame = useCurrentFrame();
  const atTrap = W(p1, "trapecios");
  const areas = ["0.06", "0.225", "0.475"];
  return (
    <>
      <PlusDatos />
      <Stage gap={26}>
        <Words text="AUC: el *área* bajo la curva ROC" size={60} accent={C.coral} delay={p1.at} />
        <div style={{ display: "flex", gap: 40, alignItems: "center" }}>
          <Card accent={C.purple} style={{ padding: "16px 24px" }}>
            <Plano w={520} h={360} x={[0, 1]} y={[0, 1]} paso={0.5} etiquetaX="falsos +" etiquetaY="verdaderos +">
              {(e) => (
                <>
                  {ROC.slice(0, -1).map(([x0, y0], i) => {
                    const [x1, y1] = ROC[i + 1];
                    const on = frame >= atTrap + i * 15;
                    return on ? <polygon key={i} points={`${e.X(x0)},${e.Y(0)} ${e.X(x0)},${e.Y(y0)} ${e.X(x1)},${e.Y(y1)} ${e.X(x1)},${e.Y(0)}`} fill={`${[C.blue, C.yellow, C.green][i]}66`} stroke={[C.blue, C.yellow, C.green][i]} strokeWidth={3} /> : null;
                  })}
                  <polyline points={ROC.map(([x, y]) => `${e.X(x)},${e.Y(y)}`).join(" ")} fill="none" stroke={C.coral} strokeWidth={6} />
                </>
              )}
            </Plano>
          </Card>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {areas.map((a, i) =>
              frame >= atTrap + i * 15 ? (
                <M key={a} color={[C.blue, C.yellow, C.green][i]} size={30}>
                  trapecio {i + 1}: {a}
                </M>
              ) : null,
            )}
            {frame >= W(p1, "0.76") && (
              <Panel color={C.coral}>
                <T size={44} color={C.coral}>
                  AUC = 0.76
                </T>
              </Panel>
            )}
          </div>
        </div>
        <Nota>Ejemplo simplificado</Nota>
      </Stage>
    </>
  );
};

// ───────────────────────── Código ─────────────────────────

const CodigoEsc: React.FC<EscenaProps> = ({ lineas }) => {
  const [y1] = lineas;
  const frame = useCurrentFrame();
  const at = [y1.at + 10, W(y1, "cien"), W(y1, "inferior"), W(y1, "superior")];
  return (
    <Stage gap={30}>
      <div style={{ width: 1240, background: "#060a16", border: `3px solid ${C.dim}44`, borderRadius: 24, padding: "22px 30px 28px" }}>
        <div style={{ display: "flex", gap: 10, marginBottom: 18 }}>
          {[C.coral, C.yellow, C.green].map((c) => (
            <div key={c} style={{ width: 18, height: 18, borderRadius: 9, background: c }} />
          ))}
          <span style={{ fontFamily: MONO, fontSize: 22, color: C.dim, marginLeft: 12 }}>python</span>
        </div>
        <Codigo at={at[0]} texto="import numpy as np" dur={14} />
        <Codigo at={at[1]} texto="n = 100; x = np.arange(n) / n" dur={20} />
        <Codigo at={at[2]} texto="print(np.sum(x**2) / n)            # inferior" dur={22} />
        <Codigo at={at[3]} texto="print(np.sum((x + 1/n)**2) / n)    # superior" dur={22} />
        <Aparece at={at[3] + 26}>
          <div style={{ fontFamily: MONO, fontSize: 32, color: COL.salida, height: 50 }}>0.32835 · 0.33835</div>
        </Aparece>
      </div>
      {frame >= W(y1, "tercio") && (
        <Aparece at={W(y1, "tercio")}>
          <Panel color={C.coral}>
            <Formula tex={"0.32835 < \\der{\\tfrac{1}{3}} < 0.33835"} size={48} />
          </Panel>
        </Aparece>
      )}
    </Stage>
  );
};

// ───────────────────────── Error común ─────────────────────────

const ErrorComun: React.FC<EscenaProps> = ({ lineas }) => {
  const [x1] = lineas;
  const frame = useCurrentFrame();
  const f = (x: number) => 3 - (x - 1.5) ** 2 * 1.1;
  const atBaja = W(x1, "baja");
  return (
    <Stage gap={26}>
      <Cuidado at={x1.at}>
        <T size={40} color={C.coral}>
          ¡Cuidado! inferior ≠ «siempre el de la izquierda»
        </T>
      </Cuidado>
      <Card accent={C.coral} style={{ padding: "16px 24px" }}>
        <Plano w={760} h={320} x={[0, 3]} y={[0, 3.2]}>
          {(e) => (
            <>
              <Curva e={e} f={f} x={[0, 3]} color={COL.salida} />
              {frame >= atBaja && (
                <>
                  <rect x={e.X(2)} y={e.Y(f(2))} width={e.X(2.6) - e.X(2)} height={e.Y(0) - e.Y(f(2))} fill={`${C.coral}55`} stroke={C.coral} strokeWidth={3} />
                  <text x={e.X(2.3)} y={e.Y(f(2)) - 14} textAnchor="middle" fontFamily={MONO} fontSize={22} fill={C.coral}>
                    izquierda: queda arriba
                  </text>
                </>
              )}
              {frame >= W(x1, "bajo") && <rect x={e.X(2)} y={e.Y(f(2.6))} width={e.X(2.6) - e.X(2)} height={e.Y(0) - e.Y(f(2.6))} fill={`${C.blue}66`} stroke={C.blue} strokeWidth={3} />}
            </>
          )}
        </Plano>
      </Card>
      {frame >= W(x1, "bajo") && <M color={C.blue} size={30}>inferior = el punto MÁS BAJO del tramo</M>}
    </Stage>
  );
};

// ───────────────────────── Reto y resumen ─────────────────────────

const Reto: React.FC<EscenaProps> = ({ lineas }) => {
  const [w1, w2] = lineas;
  return (
    <RetoResumen
      atReto={w1.at}
      atResumen={w2.at}
      durResumen={w2.frames}
      reto={
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
          <Formula tex={"\\sal{f(x) = x}, \\quad \\ent{x} \\in [0, 2], \\quad n = 4"} size={56} />
          <T size={44}>¿Cuánto vale la suma superior?</T>
        </div>
      }
      ideas={["El área se define con reglas; la clave es el rectángulo", "Las sumas inferior y superior atrapan el área", "Con rectángulos infinitamente delgados, las dos dan el área exacta"]}
    />
  );
};

export const CI01 = leerGuion(guion);

export const CI01Riemann: React.FC = () => (
  <VideoLargo
    guion={CI01}
    escenas={{
      gancho: Gancho,
      serie: () => <SerieIntegral n={1} />,
      recuerda: RecuerdaObjetivo,
      que_es: Axiomas,
      calcula: Calcula,
      obtenemos: Obtenemos,
      para_que: ParaQue,
      plus: Plus,
      codigo: CodigoEsc,
      error: ErrorComun,
      reto: Reto,
      cierre: (p) => <CierreCurso {...p} n={2} titulo="La integral *definida*" sub="le ponemos nombre y símbolo al límite: ∫" />,
    }}
  />
);
