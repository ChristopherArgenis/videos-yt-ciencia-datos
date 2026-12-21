import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { Stage, Words } from "./kit";
import { Aparece, Chip } from "./futbol";
import { C, FONT, MONO } from "./theme";

// Kit de la serie "Historia de la Computación": sello, época, tarjetas tipo papiro y numerales antiguos.

export const SEPIA = "#d9a45b";
export const PAPIRO = "#e9d8ae";
export const TINTA = "#3a2a16";
export const ARCILLA = "#b98b5e";

export const TEMAS_HISTORIA = [
  "Antigüedad",
  "Algoritmos",
  "Engranajes",
  "Boole y binario",
  "Generaciones",
  "Software",
  "Internet",
  "IA y datos",
];

/** Sello de la serie: título, los 8 episodios con el actual iluminado y la unidad del PUA. */
export const SerieHistoria: React.FC<{ n: number; unidad: string }> = ({ n, unidad }) => (
  <Stage gap={40}>
    <Words text="HISTORIA DE LA *COMPUTACIÓN*" size={96} accent={SEPIA} />
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 280px)", gap: 18 }}>
      {TEMAS_HISTORIA.map((t, i) => (
        <Aparece key={t} at={8 + i * 3}>
          <div
            style={{
              height: 96,
              borderRadius: 16,
              background: i === n - 1 ? SEPIA : `${C.bg2}dd`,
              border: `3px solid ${i === n - 1 ? SEPIA : C.dim + "44"}`,
              color: i === n - 1 ? C.bg : C.ink,
              fontFamily: FONT,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              scale: i === n - 1 ? "1.08" : "1",
            }}
          >
            <span style={{ fontFamily: MONO, fontSize: 22, opacity: 0.8 }}>#{i + 1}</span>
            <span style={{ fontWeight: 800, fontSize: 30 }}>{t}</span>
          </div>
        </Aparece>
      ))}
    </div>
    <Aparece at={36}>
      <Chip bg={`${SEPIA}33`} color={SEPIA} size={26}>
        {unidad}
      </Chip>
    </Aparece>
  </Stage>
);

/** Chip de época arriba a la derecha (bajo el handle): "~1800 a.C. · Mesopotamia". */
export const Epoca: React.FC<{ children: React.ReactNode; at?: number }> = ({ children, at = 0 }) => (
  <div style={{ position: "absolute", right: 64, top: 110, zIndex: 5 }}>
    <Aparece at={at}>
      <div
        style={{
          fontFamily: MONO,
          fontWeight: 700,
          fontSize: 26,
          color: C.bg,
          background: SEPIA,
          borderRadius: 12,
          padding: "6px 18px",
          boxShadow: "0 8px 20px #0007",
        }}
      >
        {children}
      </div>
    </Aparece>
  </div>
);

/** Tarjeta con textura de papiro (fibras cruzadas) para documentos antiguos. */
export const Papiro: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; rot?: number }> = ({ children, style, rot = -1.2 }) => (
  <div
    style={{
      position: "relative",
      background: PAPIRO,
      backgroundImage:
        "repeating-linear-gradient(90deg, #00000010 0 2px, transparent 2px 13px), repeating-linear-gradient(0deg, #00000009 0 1px, transparent 1px 9px), radial-gradient(circle at 30% 20%, #ffffff55, transparent 60%)",
      color: TINTA,
      borderRadius: 10,
      padding: "26px 36px",
      boxShadow: "0 24px 50px #000a, inset 0 0 40px #8a6a3a55",
      rotate: `${rot}deg`,
      ...style,
    }}
  >
    {children}
  </div>
);

/** Tablilla de arcilla. */
export const Tablilla: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div
    style={{
      background: `radial-gradient(circle at 35% 30%, #d4a57a, ${ARCILLA} 55%, #8d6440)`,
      borderRadius: 40,
      padding: "30px 40px",
      boxShadow: "0 24px 50px #000a, inset 0 -10px 30px #5a3c2055, inset 0 8px 20px #ffffff33",
      color: "#4a3018",
      ...style,
    }}
  >
    {children}
  </div>
);

// ---------- Numerales antiguos (dibujados en SVG) ----------

/** Cuña cuneiforme vertical (unidad) en (x, y), altura h. */
const CunaV: React.FC<{ x: number; y: number; h: number; color: string }> = ({ x, y, h, color }) => (
  <g>
    <polygon points={`${x - h * 0.22},${y} ${x + h * 0.22},${y} ${x},${y + h * 0.32}`} fill={color} />
    <line x1={x} y1={y + h * 0.2} x2={x} y2={y + h} stroke={color} strokeWidth={h * 0.09} strokeLinecap="round" />
  </g>
);

/** Cuña angular (decena) en (x, y), tamaño h. */
const CunaA: React.FC<{ x: number; y: number; h: number; color: string }> = ({ x, y, h, color }) => (
  <g>
    <polygon points={`${x},${y + h * 0.5} ${x + h * 0.36},${y + h * 0.22} ${x + h * 0.3},${y + h * 0.5} ${x + h * 0.36},${y + h * 0.78}`} fill={color} />
    <line x1={x + h * 0.3} y1={y + h * 0.5} x2={x + h * 0.62} y2={y + h * 0.5} stroke={color} strokeWidth={h * 0.08} strokeLinecap="round" />
    <line x1={x + h * 0.06} y1={y + h * 0.5} x2={x + h * 0.6} y2={y + h * 0.12} stroke={color} strokeWidth={h * 0.07} strokeLinecap="round" />
    <line x1={x + h * 0.06} y1={y + h * 0.5} x2={x + h * 0.6} y2={y + h * 0.88} stroke={color} strokeWidth={h * 0.07} strokeLinecap="round" />
  </g>
);

/** Un "dígito" babilónico (0–59): decenas en cuña angular y unidades en cuñas verticales. */
export const Cuneiforme: React.FC<{ n: number; h?: number; color?: string }> = ({ n, h = 60, color = "#4a3018" }) => {
  const d = Math.floor(n / 10);
  const u = n % 10;
  const filasU = u <= 3 ? [u] : u <= 6 ? [3, u - 3] : [3, 3, u - 6];
  const anchoD = d * h * 0.5;
  const anchoU = Math.max(...filasU, 1) * h * 0.34;
  const altoU = filasU.length;
  const W = anchoD + anchoU + h * 0.3;
  const H = h * (altoU > 1 ? 0.62 * altoU + 0.2 : 1.05);
  return (
    <svg width={W} height={Math.max(H, h)} viewBox={`0 0 ${W} ${Math.max(H, h)}`}>
      {Array.from({ length: d }).map((_, i) => (
        <CunaA key={`d${i}`} x={i * h * 0.5} y={(Math.max(H, h) - h) / 2} h={h} color={color} />
      ))}
      {filasU.map((k, fila) =>
        Array.from({ length: k }).map((_, i) => (
          <CunaV
            key={`u${fila}-${i}`}
            x={anchoD + h * 0.2 + i * h * 0.34}
            y={altoU > 1 ? fila * h * 0.62 : (Math.max(H, h) - h) / 2}
            h={altoU > 1 ? h * 0.58 : h}
            color={color}
          />
        )),
      )}
    </svg>
  );
};

/** Número maya de un nivel (0–19): concha, puntos y barras. */
export const Maya: React.FC<{ n: number; s?: number; color?: string; concha?: string }> = ({ n, s = 1, color = SEPIA, concha = "#f1e4c8" }) => {
  const W = 150 * s;
  if (n === 0) {
    return (
      <svg width={W} height={70 * s} viewBox="0 0 150 70">
        <ellipse cx={75} cy={36} rx={58} ry={26} fill={concha} stroke={TINTA} strokeWidth={3} />
        {[-30, -10, 10, 30].map((dx) => (
          <path key={dx} d={`M ${75 + dx} 14 Q ${75 + dx * 1.2} 36 ${75 + dx} 58`} fill="none" stroke={TINTA} strokeWidth={2.5} />
        ))}
      </svg>
    );
  }
  const barras = Math.floor(n / 5);
  const puntos = n % 5;
  const H = (puntos ? 34 : 0) + barras * 30 + 6;
  return (
    <svg width={W} height={H * s} viewBox={`0 0 150 ${H}`}>
      {Array.from({ length: puntos }).map((_, i) => (
        <circle key={i} cx={75 + (i - (puntos - 1) / 2) * 30} cy={16} r={12} fill={color} />
      ))}
      {Array.from({ length: barras }).map((_, i) => (
        <rect key={i} x={8} y={(puntos ? 34 : 2) + i * 30} width={134} height={20} rx={9} fill={color} />
      ))}
    </svg>
  );
};

/** Jeroglíficos numéricos egipcios: 1 palito, 10 asa, 100 cuerda enrollada, 1000 flor de loto. */
export const Jeroglifico: React.FC<{ valor: 1 | 10 | 100 | 1000; h?: number; color?: string }> = ({ valor, h = 80, color = TINTA }) => {
  const sw = 6;
  return (
    <svg width={h * 0.6} height={h} viewBox="0 0 60 100">
      {valor === 1 && <line x1={30} y1={12} x2={30} y2={92} stroke={color} strokeWidth={sw + 2} strokeLinecap="round" />}
      {valor === 10 && <path d="M 12 92 L 12 46 Q 12 14 30 14 Q 48 14 48 46 L 48 92" fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" />}
      {valor === 100 && (
        <path
          d="M 30 92 L 30 60 M 30 60 C 52 60 52 28 30 28 C 14 28 14 50 30 50 C 40 50 40 38 30 38"
          fill="none"
          stroke={color}
          strokeWidth={sw}
          strokeLinecap="round"
        />
      )}
      {valor === 1000 && (
        <g fill="none" stroke={color} strokeWidth={sw - 1} strokeLinecap="round">
          <path d="M 30 92 L 30 40" />
          <path d="M 30 40 Q 14 30 16 10 Q 30 22 30 40 Q 30 22 44 10 Q 46 30 30 40" />
          <path d="M 30 70 Q 44 66 50 74" />
        </g>
      )}
    </svg>
  );
};

/** Columna vertical (para el lado derecho de `Split`, que en el kit centra en fila). */
export const Col: React.FC<{ children: React.ReactNode; gap?: number; align?: "flex-start" | "center" }> = ({ children, gap = 28, align = "flex-start" }) => (
  <div style={{ display: "flex", flexDirection: "column", gap, alignItems: align, justifyContent: "center" }}>{children}</div>
);

/** Tarjeta de persona: nombre grande, años y lugar (sin retrato). */
export const Persona: React.FC<{ nombre: string; datos: string; at?: number; ancho?: number }> = ({ nombre, datos, at = 0, ancho = 560 }) => (
  <Aparece at={at}>
    <div style={{ width: ancho, background: `${C.bg2}ee`, border: `3px solid ${SEPIA}88`, borderLeft: `12px solid ${SEPIA}`, borderRadius: 18, padding: "16px 26px" }}>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 40, color: C.ink, lineHeight: 1.15 }}>{nombre}</div>
      <div style={{ fontFamily: MONO, fontSize: 26, color: SEPIA, marginTop: 6 }}>{datos}</div>
    </div>
  </Aparece>
);

/**
 * Numeral de varillas chino (2D). Las posiciones alternan: unidades en vertical, decenas en horizontal, etc.
 * Del 1 al 5 se ponen varillas; del 6 al 9, una varilla cruzada vale 5.
 */
export const Varillas: React.FC<{ n: number; h?: number; color?: string }> = ({ n, h = 70, color = "#c8402e" }) => {
  const digitos = String(Math.abs(n)).split("").map(Number);
  const celda = h * 0.9;
  const sw = h * 0.08;
  return (
    <svg width={digitos.length * celda} height={h} viewBox={`0 0 ${digitos.length * celda} ${h}`}>
      {digitos.map((d, i) => {
        const pos = digitos.length - 1 - i; // 0 = unidades
        const vertical = pos % 2 === 0;
        const x0 = i * celda + celda * 0.12;
        const w = celda * 0.76;
        const lineas: React.ReactNode[] = [];
        const cinco = d > 5 ? 1 : 0;
        const k = d > 5 ? d - 5 : d;
        if (vertical) {
          const top = cinco ? h * 0.3 : h * 0.12;
          if (cinco) lineas.push(<line key="c" x1={x0} y1={h * 0.17} x2={x0 + w} y2={h * 0.17} />);
          for (let j = 0; j < k; j++) {
            const x = x0 + (w * (j + 1)) / (k + 1);
            lineas.push(<line key={j} x1={x} y1={top} x2={x} y2={h * 0.88} />);
          }
        } else {
          if (cinco) lineas.push(<line key="c" x1={x0 + w * 0.5} y1={h * 0.1} x2={x0 + w * 0.5} y2={h * 0.9} />);
          for (let j = 0; j < k; j++) {
            const y = h * 0.2 + (h * 0.6 * (j + 0.5)) / Math.max(k, 1);
            lineas.push(<line key={j} x1={x0} y1={y} x2={x0 + w} y2={y} />);
          }
        }
        return (
          <g key={i} stroke={color} strokeWidth={sw} strokeLinecap="round">
            {d === 0 ? null : lineas}
          </g>
        );
      })}
    </svg>
  );
};

/**
 * Retrato de un personaje (imagen en public/), con marco de archivo, zoom lento (Ken Burns),
 * nombre y datos, y la nota de que es un retrato ilustrado con IA (no es una foto de archivo).
 */
export const Retrato: React.FC<{
  src: string;
  nombre: string;
  datos: string;
  at?: number;
  ancho?: number;
  dur?: number;
  rot?: number;
  rotulo?: string;
}> = ({ src, nombre, datos, at = 0, ancho = 620, dur = 240, rot = -1.5, rotulo = "Retrato ilustrado con IA" }) => {
  const frame = useCurrentFrame();
  const t = Math.max(0, Math.min(1, (frame - at) / dur));
  const alto = Math.round(ancho * 0.55);
  return (
    <Aparece at={at}>
      <div style={{ width: ancho, rotate: `${rot}deg`, background: "#f1e6cc", padding: 12, paddingBottom: 14, borderRadius: 6, boxShadow: "0 26px 50px #000b" }}>
        <div style={{ width: ancho - 24, height: alto, overflow: "hidden", borderRadius: 3, position: "relative" }}>
          <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", scale: `${1.04 + 0.08 * t}`, translate: `${-8 * t}px ${-4 * t}px` }} />
          <div style={{ position: "absolute", right: 8, bottom: 6, fontFamily: MONO, fontSize: 15, color: "#fff", background: "#000a", padding: "2px 8px", borderRadius: 6 }}>{rotulo}</div>
        </div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 34, color: TINTA, marginTop: 8, lineHeight: 1.1 }}>{nombre}</div>
        <div style={{ fontFamily: MONO, fontSize: 22, color: "#7a5527" }}>{datos}</div>
      </div>
    </Aparece>
  );
};
