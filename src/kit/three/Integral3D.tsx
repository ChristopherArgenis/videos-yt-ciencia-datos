import React, { useMemo } from "react";
import * as THREE from "three";
import { Letrero, PisoBD } from "./BigData3D";

// Piezas 3D del curso Cálculo Integral. Colores del curso: integrando verde, rectángulos inferiores azul,
// superiores coral, Δx amarillo.

const VERDE = "#3ddc84";
const AZUL = "#5b8cff";
const CORAL = "#ff6b5b";
const AMARILLO = "#ffd166";
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const pulso = (edad: number, dur = 0.3) => (edad >= 0 && edad < dur * 3 ? Math.exp(-edad / dur) : 0);

/** Escala del plano: (x, y) de la gráfica → posición 3D sobre el piso, en el plano z = 0. */
const S = 6;
const P = (x: number, y: number): [number, number, number] => [S * x - S / 2, S * y + 0.05, 0];
/** Plano más ancho para el gancho (escala x 9, y 5.5: las razones de áreas no cambian). */
const PA = (x: number, y: number): [number, number, number] => [9 * x - 4.5, 5.5 * y + 0.05, 0];

/** Curva y = x² como un tubo de luz entre x0 y x1. */
const CurvaTubo: React.FC<{ x0?: number; x1?: number; color?: string; f?: (x: number) => number; ancho?: boolean }> = ({ x0 = 0, x1 = 1, color = VERDE, f = (x) => x * x, ancho = false }) => {
  const geo = useMemo(() => {
    const pts = Array.from({ length: 80 }, (_, i) => {
      const x = x0 + ((x1 - x0) * i) / 79;
      return new THREE.Vector3(...(ancho ? PA : P)(x, f(x)));
    });
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, 0.06, 10, false);
  }, [x0, x1, color, f, ancho]);
  return (
    <mesh geometry={geo}>
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.4} toneMapped={false} />
    </mesh>
  );
};

/** Triángulo plano (en z fijo) con vértices en coordenadas de la gráfica. */
const Tri: React.FC<{ a: [number, number]; b: [number, number]; c: [number, number]; color: string; brillo: number; z?: number }> = ({ a, b, c, color, brillo, z = 0.02 }) => {
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const v = [a, b, c].flatMap(([x, y]) => {
      const p = PA(x, y);
      return [p[0], p[1], z];
    });
    g.setAttribute("position", new THREE.Float32BufferAttribute(v, 3));
    g.computeVertexNormals();
    return g;
  }, [a, b, c, z]);
  return (
    <mesh geometry={geo}>
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={brillo} side={THREE.DoubleSide} toneMapped={false} transparent opacity={0.9} />
    </mesh>
  );
};

/** Triángulos de Arquímedes de la generación k (2^k triángulos) en el segmento entre y = x y y = x², x ∈ [0, 1]. */
const generacion = (k: number): [[number, number], [number, number], [number, number]][] => {
  const n = 2 ** k;
  return Array.from({ length: n }, (_, i) => {
    const a = i / n, b = (i + 1) / n, m = (a + b) / 2;
    return [[a, a * a], [b, b * b], [m, m * m]];
  });
};

/**
 * Gancho del #1: el trozo de parábola entre la cuerda y = x y la curva y = x² (x de 0 a 1), en coral tenue. Desde
 * `tTri` aparece el triángulo grande y cada 0.8 s una generación más (2, 4, 8 triángulos), hasta 4 generaciones.
 */
export const ParabolaArquimedes: React.FC<{ s: number; tTri: number }> = ({ s, tTri }) => {
  const segmento = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(...(PA(0, 0).slice(0, 2) as [number, number]));
    for (let i = 1; i <= 60; i++) {
      const x = i / 60;
      const p = PA(x, x * x);
      shape.lineTo(p[0], p[1]);
    }
    shape.lineTo(...(PA(0, 0).slice(0, 2) as [number, number]));
    return new THREE.ShapeGeometry(shape);
  }, []);
  const gens = s < tTri ? 0 : Math.min(4, Math.floor((s - tTri) / 0.8) + 1);
  const cuerda = useMemo(() => new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(...PA(0, 0)), new THREE.Vector3(...PA(1, 1))), 4, 0.04, 8, false), []);
  return (
    <group>
      <PisoBD />
      <mesh geometry={segmento} position={[0, 0, -0.01]}>
        <meshStandardMaterial color={CORAL} emissive={CORAL} emissiveIntensity={0.25} transparent opacity={0.35} side={THREE.DoubleSide} toneMapped={false} />
      </mesh>
      <CurvaTubo ancho />
      <mesh geometry={cuerda}>
        <meshStandardMaterial color="#dfe6ff" emissive="#dfe6ff" emissiveIntensity={0.8} toneMapped={false} />
      </mesh>
      {Array.from({ length: gens }, (_, k) =>
        generacion(k).map(([a, b, c], i) => (
          <Tri key={`${k}-${i}`} a={a} b={b} c={c} color={k === 0 ? AMARILLO : k % 2 ? "#38c8ff" : "#fff3c4"} brillo={0.5 + 2 * pulso(s - tTri - k * 0.8)} z={0.02 + k * 0.01} />
        )),
      )}
      <pointLight color="#9fd0ff" intensity={6} distance={25} position={[0, 5, 6]} />
    </group>
  );
};

/**
 * Sumas de Riemann de y = x² en [0, 1] como bloques de luz: inferiores azules delante (z = +0.35) y superiores coral
 * translúcidas detrás (z = −0.35). `n` cambia cuando se dice cada número (`tN`: [4, 10, 100] en sus tiempos); al
 * cambiar, los bloques nuevos destellan. `ver`: 0 nada, 1 solo inferiores, 2 ambas.
 */
export const RiemannBloques: React.FC<{ s: number; tN: [number, number][]; tInf: number; tSup: number }> = ({ s, tN, tInf, tSup }) => {
  let n = 0, tCambio = -99;
  for (const [k, t] of tN) if (s >= t) { n = k; tCambio = t; }
  const bloques = (sup: boolean) => {
    if (n === 0) return null;
    return Array.from({ length: n }, (_, i) => {
      const x = (sup ? i + 1 : i) / n;
      const h = Math.max(0.0005, x * x);
      const [px] = P((i + 0.5) / n, 0);
      const ancho = (S / n) * (n >= 100 ? 0.9 : 0.94);
      return (
        <mesh key={i} position={[px, (S * h) / 2 + 0.05, sup ? -0.35 : 0.35]}>
          <boxGeometry args={[ancho, S * h, 0.5]} />
          <meshStandardMaterial color={sup ? CORAL : AZUL} emissive={sup ? CORAL : AZUL} emissiveIntensity={0.35 + 1.2 * pulso(s - tCambio, 0.25)} transparent={sup} opacity={sup ? 0.45 : 1} toneMapped={false} />
        </mesh>
      );
    });
  };
  return (
    <group>
      <PisoBD />
      <CurvaTubo x0={0} x1={1.05} />
      {s >= tInf && bloques(false)}
      {s >= tSup && bloques(true)}
      <Letrero texto="y = x²" color={VERDE} pos={[S / 2 + 0.9, S + 0.3, 0]} ancho={1.6} />
      <pointLight color="#9fd0ff" intensity={6} distance={25} position={[0, 6, 7]} />
    </group>
  );
};

export { clamp01 };
