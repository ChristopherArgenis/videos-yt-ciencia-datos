// Prueba: clip prerenderizado en Blender (skill Cinematic City, ver experimentos/ciudad-datos) de fondo + texto 2D encima.
import React from "react";
import { AbsoluteFill, OffthreadVideo, staticFile } from "remotion";
import { C, FONT, MONO } from "../kit/theme";
import { Aparece, Chip } from "../kit/futbol";

const V = ["Volumen", "Velocidad", "Variedad"];

export const PruebaCiudad: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <OffthreadVideo src={staticFile("experimentos/ciudad-datos.mp4")} muted style={{ width: "100%", height: "100%" }} />
    <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(4,8,16,.82) 0%, rgba(4,8,16,.45) 34%, rgba(4,8,16,0) 55%)" }} />
    <div style={{ position: "absolute", left: 110, top: 300, fontFamily: FONT, color: C.ink }}>
      <Aparece at={8}>
        <Chip bg="#38c8ff" color="#04101c">DATOS MASIVOS</Chip>
      </Aparece>
      <Aparece at={18}>
        <div style={{ fontSize: 150, fontWeight: 900, lineHeight: 1.05, marginTop: 24, textShadow: "0 6px 30px rgba(0,0,0,.6)" }}>Big Data</div>
      </Aparece>
      {V.map((v, i) => (
        <Aparece key={v} at={45 + i * 18}>
          <div style={{ fontSize: 54, fontWeight: 700, marginTop: i ? 6 : 30, color: i === 1 ? "#7fe3ff" : C.ink }}>
            <span style={{ fontFamily: MONO, color: "#38c8ff" }}>{i + 1} · </span>{v}
          </div>
        </Aparece>
      ))}
    </div>
    <div style={{ position: "absolute", right: 40, bottom: 28, fontFamily: MONO, fontSize: 22, color: "rgba(255,255,255,.85)", background: "rgba(0,0,0,.6)", padding: "6px 14px", borderRadius: 8 }}>
      Escena 3D renderizada con Blender
    </div>
  </AbsoluteFill>
);
