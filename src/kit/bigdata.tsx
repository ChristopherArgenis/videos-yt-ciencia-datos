import React from "react";
import { Img, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Words } from "./kit";
import { Aparece, Chip } from "./futbol";
import { C, FONT, MONO } from "./theme";

// Kit de la serie "Big Data" (PUA Datos Masivos): sello con la ciudad de datos (Blender) y fondos.

export const CIAN = "#38c8ff";
export const MAGENTA = "#ff5fa2";

export const TEMAS_BIGDATA = [
  "Qué es Big Data",
  "Data lake",
  "Las V",
  "SQL vs NoSQL",
  "HDFS",
  "MapReduce y Spark",
  "ETL",
  "La nube",
  "Gobernanza",
  "Decisiones",
];

/** Rótulo del clip de Blender. */
export const CreditoBlender: React.FC<{ bottom?: number }> = ({ bottom = 150 }) => (
  <div style={{ position: "absolute", right: 24, bottom, fontFamily: MONO, fontSize: 18, color: "#fff", background: "#000a", padding: "2px 10px", borderRadius: 6 }}>
    Escena 3D renderizada con Blender
  </div>
);

/** Sello de la serie: clip de la ciudad de datos + «BIG DATA #N» + los 10 episodios + unidad del PUA. */
export const SerieBigData: React.FC<{ n: number; unidad: string; frames: number }> = ({ n, unidad, frames }) => {
  // El clip dura 150 cuadros: se estira a lo que dure la escena (más lento = más cine).
  const rate = Math.min(1, 150 / Math.max(150, frames));
  return (
    <>
      <OffthreadVideo src={staticFile("experimentos/ciudad-datos.mp4")} muted playbackRate={rate} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, #050913f0 0%, #050913c0 42%, #05091300 75%)" }} />
      <div style={{ position: "absolute", left: 110, top: 150, display: "flex", flexDirection: "column", gap: 22, width: 900 }}>
        <Aparece at={0}>
          <Chip bg={CIAN} color={C.bg} size={26}>
            SERIE · DATOS MASIVOS
          </Chip>
        </Aparece>
        <Words text={`BIG *DATA* #${n}`} size={130} align="left" accent={CIAN} delay={4} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 400px)", gap: 10, marginTop: 6 }}>
          {TEMAS_BIGDATA.map((t, i) => (
            <Aparece key={t} at={10 + i * 2}>
              <div
                style={{
                  height: 50,
                  borderRadius: 12,
                  padding: "0 16px",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  background: i === n - 1 ? CIAN : "#0b1426cc",
                  border: `2px solid ${i === n - 1 ? CIAN : "#ffffff22"}`,
                  color: i === n - 1 ? C.bg : C.ink,
                  fontFamily: FONT,
                  fontWeight: 800,
                  fontSize: 24,
                }}
              >
                <span style={{ fontFamily: MONO, fontSize: 20, opacity: 0.75, width: 36 }}>#{i + 1}</span>
                {t}
              </div>
            </Aparece>
          ))}
        </div>
        <Aparece at={36}>
          <Chip bg={`${CIAN}33`} color={CIAN} size={24}>
            {unidad}
          </Chip>
        </Aparece>
      </div>
      <CreditoBlender />
    </>
  );
};

/** Fondo: cuadro de la ciudad de datos, desenfocado y con un zoom lento. */
export const FondoCiudad: React.FC<{ blur?: number; oscuro?: number }> = ({ blur = 10, oscuro = 0.6 }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const z = 1.08 + 0.08 * (frame / Math.max(1, durationInFrames));
  return (
    <>
      <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        <Img src={staticFile("bigdata/ciudad.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", filter: `blur(${blur}px)`, scale: `${z}` }} />
      </div>
      <div style={{ position: "absolute", inset: 0, background: `#050913${Math.round(oscuro * 255).toString(16).padStart(2, "0")}` }} />
    </>
  );
};

/** Fuente arriba de los subtítulos, con fondo para leerse sobre 3D. */
export const FuenteBD: React.FC<{ children: React.ReactNode; right?: boolean }> = ({ children, right }) => (
  <div style={{ position: "absolute", [right ? "right" : "left"]: 64, bottom: 170, fontFamily: MONO, fontSize: 22, color: "#dfe6ff", background: "#050913c0", padding: "4px 12px", borderRadius: 8 }}>
    {children}
  </div>
);

/** Tarjeta oscura con borde de color (se lee sobre 3D y sobre la rejilla). */
export const Panel: React.FC<{ children: React.ReactNode; color?: string; style?: React.CSSProperties }> = ({ children, color = CIAN, style }) => (
  <div style={{ background: "#070d1cd9", border: `3px solid ${color}88`, borderRadius: 22, padding: "16px 26px", boxShadow: "0 18px 40px #0008", ...style }}>{children}</div>
);

