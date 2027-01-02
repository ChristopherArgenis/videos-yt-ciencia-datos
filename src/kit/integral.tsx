import React from "react";
import { Stage, Words } from "./kit";
import { Aparece } from "./futbol";
import { C, FONT, MONO } from "./theme";

// Curso Cálculo Integral (series/calculo-integral.md). Mismo código de colores que Cálculo Diferencial (COL de curso.tsx):
// x = azul · integrando f(x) = verde · dx, Δx = amarillo · área / integral = coral · límites y + C = morado.

export const TEMAS_INTEGRAL = [
  "Riemann",
  "Integral definida",
  "T. fundamental",
  "Indefinida",
  "Sustitución",
  "Por partes",
  "Trigonométricas",
  "Sust. trig.",
  "Fracc. parciales",
  "Volúmenes",
  "Arco y Pappus",
  "Impropias",
  "Series",
  "Taylor",
];

/** Sello del curso con el mapa de los 14 temas; se ilumina el `n`. */
export const SerieIntegral: React.FC<{ n: number }> = ({ n }) => (
  <Stage gap={46}>
    <Words text="CÁLCULO *INTEGRAL*" size={110} accent={C.coral} />
    <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 220px)", gap: 16 }}>
      {TEMAS_INTEGRAL.map((t, i) => (
        <Aparece key={t} at={10 + i * 3}>
          <div
            style={{
              height: 96,
              borderRadius: 16,
              background: i === n - 1 ? C.coral : `${C.bg2}dd`,
              border: `3px solid ${i === n - 1 ? C.coral : C.dim + "44"}`,
              color: i === n - 1 ? C.bg : C.ink,
              fontFamily: FONT,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              scale: i === n - 1 ? "1.1" : "1",
            }}
          >
            <span style={{ fontFamily: MONO, fontSize: 22, opacity: 0.8 }}>#{i + 1}</span>
            <span style={{ fontWeight: 800, fontSize: 25 }}>{t}</span>
          </div>
        </Aparece>
      ))}
    </div>
    <div style={{ fontFamily: MONO, fontSize: 26, color: C.dim }}>curso desde cero · sigue a Cálculo Diferencial</div>
  </Stage>
);
