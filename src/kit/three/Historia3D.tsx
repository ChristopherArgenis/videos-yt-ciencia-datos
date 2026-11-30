import React, { useMemo } from "react";
import * as THREE from "three";
import { rebote } from "./Fisica";
import { azar } from "./Espacio";

// Piezas 3D de "Historia de la Computación". Todo depende solo del tiempo `s` (segundos).

/** Engranaje extruido: `dientes` dientes trapezoidales, radio `r`, con agujero central y 4 ventanas. */
const geoEngranaje = (r: number, dientes: number, grosor: number) => {
  const alto = Math.min(0.12, r * 0.14);
  const sh = new THREE.Shape();
  const n = dientes * 4;
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    const k = i % 4;
    const rr = k === 1 || k === 2 ? r + alto : r;
    const x = rr * Math.cos(a);
    const y = rr * Math.sin(a);
    if (i === 0) sh.moveTo(x, y);
    else sh.lineTo(x, y);
  }
  const eje = new THREE.Path();
  eje.absarc(0, 0, Math.max(0.04, r * 0.08), 0, Math.PI * 2, true);
  sh.holes.push(eje);
  if (r > 0.35) {
    for (let j = 0; j < 4; j++) {
      const a = (j / 4) * Math.PI * 2 + Math.PI / 4;
      const v = new THREE.Path();
      v.absarc(Math.cos(a) * r * 0.55, Math.sin(a) * r * 0.55, r * 0.22, 0, Math.PI * 2, true);
      sh.holes.push(v);
    }
  }
  return new THREE.ExtrudeGeometry(sh, { depth: grosor, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.01, bevelSegments: 1, curveSegments: 6 });
};

export const Engranaje: React.FC<{
  r: number;
  dientes: number;
  pos: [number, number, number];
  angulo: number;
  grosor?: number;
  color?: string;
}> = ({ r, dientes, pos, angulo, grosor = 0.08, color = "#b5874e" }) => {
  const geo = useMemo(() => geoEngranaje(r, dientes, grosor), [r, dientes, grosor]);
  return (
    <mesh geometry={geo} position={pos} rotation={[0, 0, angulo]} castShadow receiveShadow>
      <meshStandardMaterial color={color} metalness={0.75} roughness={0.32} />
    </mesh>
  );
};

/**
 * Mecanismo de Anticitera (reconstrucción simplificada): caja de madera, tren de engranajes de bronce
 * que engranan entre sí (velocidades en razón inversa de los radios), esfera de la Luna (mitad plateada)
 * y manecillas del Sol y la Luna en un dial frontal.
 */
export const Anticitera: React.FC<{ s: number; vel?: number; caja?: string; luna?: boolean }> = ({ s, vel = 0.5, caja = "#5a3b22", luna: conLuna = true }) => {
  const a0 = s * vel;
  // [radio, dientes, x, y, z]; cada uno engrana con el anterior (centros a r1 + r2 + diente).
  const R: [number, number][] = [
    [1.25, 56],
    [0.5, 22],
    [0.78, 34],
    [0.36, 16],
    [0.6, 26],
  ];
  const dirs = [0.0, -0.35, 0.55, -0.15, 0.95];
  const centros: [number, number][] = [[-0.35, -0.05]];
  for (let i = 1; i < R.length; i++) {
    const d = R[i - 1][0] + R[i][0] + 0.1;
    const [px, py] = centros[i - 1];
    centros.push([px + d * Math.cos(dirs[i]), py + d * Math.sin(dirs[i])]);
  }
  // ángulos: cada engranaje gira al revés que el anterior, con razón de radios
  const ang: number[] = [a0];
  for (let i = 1; i < R.length; i++) ang.push((-ang[i - 1] * R[i - 1][0]) / R[i][0] + (i % 2 ? Math.PI / R[i][1] : 0));
  const [lx, ly] = centros[4];
  const luna = ang[4] * 0.5;
  return (
    <group position={[-0.6, -0.1, 0]}>
      {/* caja de madera */}
      <mesh position={[1.7, 0.1, -0.22]} receiveShadow>
        <boxGeometry args={[7.4, 3.8, 0.18]} />
        <meshStandardMaterial color={caja} roughness={0.85} />
      </mesh>
      {[
        [1.7, 2.0, 0.05, 7.4, 0.12, 0.6],
        [1.7, -1.8, 0.05, 7.4, 0.12, 0.6],
        [-2.0, 0.1, 0.05, 0.12, 3.8, 0.6],
        [5.4, 0.1, 0.05, 0.12, 3.8, 0.6],
      ].map(([x, y, z, w, h, d], i) => (
        <mesh key={i} position={[x, y, z]} castShadow receiveShadow>
          <boxGeometry args={[w, h, d]} />
          <meshStandardMaterial color="#6b4628" roughness={0.8} />
        </mesh>
      ))}
      {R.map(([r, n], i) => (
        <Engranaje key={i} r={r} dientes={n} pos={[centros[i][0], centros[i][1], i % 2 ? 0.1 : 0]} angulo={ang[i]} color={i % 2 ? "#c79a5a" : "#a87b43"} />
      ))}
      {/* ejes */}
      {centros.map(([x, y], i) => (
        <mesh key={`e${i}`} position={[x, y, 0.12]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 0.4, 16]} />
          <meshStandardMaterial color="#7d5a30" metalness={0.8} roughness={0.3} />
        </mesh>
      ))}
      {/* esfera de la fase lunar sobre el último engranaje */}
      {conLuna && (
      <group position={[lx, ly, 0.55]} rotation={[0, luna, 0]}>
        <mesh>
          <sphereGeometry args={[0.24, 32, 16, 0, Math.PI]} />
          <meshStandardMaterial color="#e8e8e8" metalness={0.6} roughness={0.25} />
        </mesh>
        <mesh rotation={[0, Math.PI, 0]}>
          <sphereGeometry args={[0.24, 32, 16, 0, Math.PI]} />
          <meshStandardMaterial color="#1c1c22" roughness={0.5} />
        </mesh>
      </group>
      )}
      {/* manecilla del Sol sobre el engranaje grande */}
      <group position={[centros[0][0], centros[0][1], 0.32]} rotation={[0, 0, ang[0] * 0.25]}>
        <mesh position={[0, 0.55, 0]}>
          <boxGeometry args={[0.05, 1.1, 0.03]} />
          <meshStandardMaterial color="#e8c46a" metalness={0.8} roughness={0.25} />
        </mesh>
        <mesh position={[0, 1.12, 0]}>
          <sphereGeometry args={[0.09, 16, 12]} />
          <meshStandardMaterial color="#ffd166" emissive="#ffb020" emissiveIntensity={0.6} />
        </mesh>
      </group>
    </group>
  );
};

/**
 * Tablero de cálculo romano: placa de piedra con líneas (I, X, C, M) y espacios (V, L, D).
 * Las piedritas (calculi) caen y rebotan en su lugar para formar `valor` (p. ej. 2027 = MMXXVII).
 */
export const TableroRomano: React.FC<{ s: number; caida?: number }> = ({ s, caida = 0.45 }) => {
  // Filas de abajo hacia arriba: I (línea), V (espacio), X, L, C, D, M
  const filas = ["I", "V", "X", "L", "C", "D", "M"];
  const z = (i: number) => 1.5 - i * 0.5;
  // MMXXVII: M×2, X×2, V×1, I×2
  const piedras: { fila: number; k: number }[] = [];
  const cuenta: Record<string, number> = { M: 2, X: 2, V: 1, I: 2 };
  ["M", "X", "V", "I"].forEach((f) => {
    for (let k = 0; k < cuenta[f]; k++) piedras.push({ fila: filas.indexOf(f), k });
  });
  const rnd = azar(7);
  const jit = piedras.map(() => [(rnd() - 0.5) * 0.06, (rnd() - 0.5) * 0.06, 0.85 + rnd() * 0.3] as const);
  return (
    <group>
      <mesh position={[0, -0.06, 0]} receiveShadow>
        <boxGeometry args={[5, 0.12, 3.8]} />
        <meshStandardMaterial color="#cfc3ad" roughness={0.9} />
      </mesh>
      {filas.map((f, i) =>
        i % 2 === 0 ? (
          <mesh key={f} position={[0.2, 0.002, z(i)]} receiveShadow>
            <boxGeometry args={[4.2, 0.012, 0.035]} />
            <meshStandardMaterial color="#6d5d46" roughness={0.9} />
          </mesh>
        ) : null,
      )}
      {piedras.map((p, i) => {
        const t0 = i * caida;
        const t = s - t0;
        if (t < 0) return null;
        const y = rebote(t, 1.6, 0.35);
        const x = -0.6 + p.k * 0.42 + jit[i][0];
        return (
          <mesh key={i} position={[x, 0.07 + y, z(p.fila) + jit[i][1]]} scale={[1, 0.62, 1]} castShadow>
            <sphereGeometry args={[0.15 * jit[i][2], 24, 16]} />
            <meshStandardMaterial color={["#efe6d2", "#d8cbb0", "#e4d7bd"][i % 3]} roughness={0.55} />
          </mesh>
        );
      })}
    </group>
  );
};

export const FILAS_ROMANAS = ["I", "V", "X", "L", "C", "D", "M"];

/**
 * Tablero de cálculo chino con varillas de bambú (3D). `columnas` son números enteros por columna
 * (de derecha a izquierda, como en los Nueve Capítulos); cada número se arma con varillas en celdas.
 * Positivos en rojo y negativos en negro. Las varillas caen en orden con un pequeño rebote.
 */
export const TableroChino: React.FC<{ s: number; columnas: number[][]; ritmo?: number }> = ({ s, columnas, ritmo = 0.035 }) => {
  const CW = 0.62; // ancho de celda (un dígito)
  const RH = 0.7; // alto de fila
  const NC = columnas.length;
  const NR = Math.max(...columnas.map((c) => c.length));
  const anchoCol = 2 * CW + 0.3; // hasta dos dígitos por número
  const W = NC * anchoCol + 0.4;
  const H = NR * RH + 0.4;
  type Var = { x: number; z: number; rot: number; color: string; largo: number };
  const varillas: Var[] = [];
  columnas.forEach((col, ci) => {
    // de derecha a izquierda
    const cx = W / 2 - 0.2 - anchoCol * (ci + 0.5);
    col.forEach((n, ri) => {
      const cz = -H / 2 + 0.2 + RH * (ri + 0.5);
      const color = n < 0 ? "#1b1b1b" : "#c8402e";
      const dig = String(Math.abs(n)).split("").map(Number);
      dig.forEach((d, di) => {
        const pos = dig.length - 1 - di;
        const vertical = pos % 2 === 0; // vertical = varillas a lo largo de z
        const ox = cx + (di - (dig.length - 1) / 2) * CW;
        const cinco = d > 5;
        const k = cinco ? d - 5 : d;
        const largo = RH * 0.7;
        if (vertical) {
          if (cinco) varillas.push({ x: ox, z: cz - largo * 0.42, rot: Math.PI / 2, color, largo: CW * 0.8 });
          for (let j = 0; j < k; j++) varillas.push({ x: ox - CW * 0.38 + (CW * 0.76 * (j + 1)) / (k + 1), z: cz + (cinco ? 0.06 : 0), rot: 0, color, largo: cinco ? largo * 0.75 : largo });
        } else {
          if (cinco) varillas.push({ x: ox, z: cz, rot: 0, color, largo });
          for (let j = 0; j < k; j++) varillas.push({ x: ox, z: cz - largo / 2 + (largo * (j + 1)) / (k + 1), rot: Math.PI / 2, color, largo: CW * 0.8 });
        }
      });
    });
  });
  return (
    <group>
      <mesh position={[0, -0.05, 0]} receiveShadow>
        <boxGeometry args={[W + 0.4, 0.1, H + 0.4]} />
        <meshStandardMaterial color="#b98d55" roughness={0.8} />
      </mesh>
      {/* cuadrícula de columnas y filas */}
      {Array.from({ length: NC + 1 }).map((_, i) => (
        <mesh key={`c${i}`} position={[W / 2 - 0.2 - anchoCol * i, 0.004, 0]}>
          <boxGeometry args={[0.02, 0.01, H]} />
          <meshStandardMaterial color="#6e4e28" />
        </mesh>
      ))}
      {Array.from({ length: NR + 1 }).map((_, i) => (
        <mesh key={`r${i}`} position={[0, 0.004, -H / 2 + 0.2 + RH * i]}>
          <boxGeometry args={[W - 0.4, 0.01, 0.02]} />
          <meshStandardMaterial color="#6e4e28" />
        </mesh>
      ))}
      {varillas.map((v, i) => {
        const t = s - i * ritmo;
        if (t < 0) return null;
        const y = rebote(t, 0.6, 0.3);
        return (
          <mesh key={i} position={[v.x, 0.03 + y, v.z]} rotation={v.rot === 0 ? [Math.PI / 2, 0, 0] : [0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.028, 0.028, v.largo, 10]} />
            <meshStandardMaterial color={v.color} roughness={0.5} />
          </mesh>
        );
      })}
    </group>
  );
};
