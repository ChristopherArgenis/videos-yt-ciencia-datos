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

/** Textura con los dígitos 0–9 alrededor de una rueda (canvas, sin imágenes externas). */
const texDigitos = (() => {
  let t: THREE.CanvasTexture | null = null;
  return () => {
    if (t) return t;
    const c = document.createElement("canvas");
    c.width = 1280;
    c.height = 160;
    const g = c.getContext("2d")!;
    g.fillStyle = "#c79a5a";
    g.fillRect(0, 0, c.width, c.height);
    g.fillStyle = "#3a2410";
    g.font = "bold 110px serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    for (let d = 0; d < 10; d++) {
      g.fillText(String(d), (d + 0.5) * 128, 86);
      g.fillRect(d * 128, 0, 3, 160);
    }
    t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
})();

/** Rueda numerada vertical (eje Y) que muestra al frente (+z) el dígito `d` (puede ser fraccionario al girar). */
export const RuedaDigito: React.FC<{ d: number; pos: [number, number, number]; r?: number; alto?: number }> = ({ d, pos, r = 0.3, alto = 0.2 }) => {
  const tex = texDigitos();
  const ang = -(d / 10) * Math.PI * 2;
  return (
    <group position={pos} rotation={[0, ang, 0]}>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[r, r, alto, 48, 1, true]} />
        <meshStandardMaterial map={tex} metalness={0.5} roughness={0.4} />
      </mesh>
      {[alto / 2, -alto / 2].map((y) => (
        <mesh key={y} position={[0, y, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[r * 0.15, r * 1.06, 40]} />
          <meshStandardMaterial color="#8d6a3a" metalness={0.8} roughness={0.3} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
};

/** Dígitos (centenas, decenas, unidades) que giran de `a` a `b` con progreso p (0..1), siempre hacia adelante. */
const digitosEn = (a: number, b: number, p: number) => {
  const da = [Math.floor(a / 100) % 10, Math.floor(a / 10) % 10, a % 10];
  const db = [Math.floor(b / 100) % 10, Math.floor(b / 10) % 10, b % 10];
  return da.map((x, i) => {
    let y = db[i];
    if (y < x) y += 10;
    return x + (y - x) * p;
  });
};

/**
 * Motor de diferencias (reconstrucción simplificada): tres columnas de ruedas (valor, 1.ª y 2.ª diferencia),
 * placas de bronce, ejes y manivela. `pasos` = lista de filas [valor, d1, d2]; `k` = índice continuo de fila.
 */
export const MotorDiferencias: React.FC<{ pasos: [number, number, number][]; k: number; s: number }> = ({ pasos, k, s }) => {
  const i = Math.min(pasos.length - 2, Math.floor(k));
  const p = Math.max(0, Math.min(1, k - i));
  const suav = p * p * (3 - 2 * p);
  const xs = [-1.1, 0, 1.1];
  return (
    <group>
      {/* placas */}
      {[1.25, -1.25].map((y) => (
        <mesh key={y} position={[0, y, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.4, 0.08, 1.2]} />
          <meshStandardMaterial color="#9c7440" metalness={0.75} roughness={0.35} />
        </mesh>
      ))}
      {/* columnas */}
      {xs.map((x, c) => {
        const ds = digitosEn(pasos[i][c], pasos[i + 1][c], suav);
        return (
          <group key={c}>
            <mesh position={[x, 0, 0]}>
              <cylinderGeometry args={[0.04, 0.04, 2.5, 12]} />
              <meshStandardMaterial color="#7d5a30" metalness={0.85} roughness={0.25} />
            </mesh>
            {ds.map((d, j) => (
              <RuedaDigito key={j} d={d} pos={[x, 0.62 - j * 0.62, 0]} />
            ))}
          </group>
        );
      })}
      {/* pilares */}
      {[-1.6, 1.6].map((x) => (
        <mesh key={x} position={[x, 0, -0.45]} castShadow>
          <cylinderGeometry args={[0.07, 0.07, 2.5, 16]} />
          <meshStandardMaterial color="#8d6a3a" metalness={0.8} roughness={0.3} />
        </mesh>
      ))}
      {/* manivela */}
      <group position={[1.85, 1.45, 0]} rotation={[0, s * 2.2, 0]}>
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 0.4, 12]} />
          <meshStandardMaterial color="#7d5a30" metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh position={[0.22, 0.2, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.03, 0.03, 0.45, 10]} />
          <meshStandardMaterial color="#7d5a30" metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh position={[0.44, 0.32, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 0.25, 12]} />
          <meshStandardMaterial color="#3a2410" roughness={0.6} />
        </mesh>
      </group>
    </group>
  );
};

/** Máquina analítica (vista general simplificada): almacén (columnas de discos) y molino (engranajes en círculo). */
export const MaquinaAnalitica: React.FC<{ s: number }> = ({ s }) => (
  <group>
    <mesh position={[0, -1.35, 0]} receiveShadow>
      <boxGeometry args={[8.4, 0.12, 3]} />
      <meshStandardMaterial color="#3a2a1a" roughness={0.85} />
    </mesh>
    {/* almacén */}
    {Array.from({ length: 7 }).map((_, c) =>
      Array.from({ length: 2 }).map((__, f) => (
        <group key={`${c}-${f}`} position={[-3.6 + c * 0.55, 0, -0.5 + f * 0.9]}>
          <mesh>
            <cylinderGeometry args={[0.03, 0.03, 2.6, 8]} />
            <meshStandardMaterial color="#7d5a30" metalness={0.8} roughness={0.3} />
          </mesh>
          {Array.from({ length: 9 }).map((___, j) => (
            <mesh key={j} position={[0, -1.1 + j * 0.27, 0]} rotation={[0, s * 0.3 * ((c + j) % 2 ? 1 : -1), 0]} castShadow>
              <cylinderGeometry args={[0.2, 0.2, 0.08, 20]} />
              <meshStandardMaterial color={(c + j) % 3 ? "#b5874e" : "#c79a5a"} metalness={0.75} roughness={0.32} />
            </mesh>
          ))}
        </group>
      )),
    )}
    {/* eje que une */}
    <mesh position={[0, 0.9, 0]} rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.06, 0.06, 3.6, 12]} />
      <meshStandardMaterial color="#7d5a30" metalness={0.8} roughness={0.3} />
    </mesh>
    {/* molino */}
    <group position={[2.6, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <Engranaje r={1.2} dientes={52} pos={[0, 0, -0.2]} angulo={s * 0.4} />
      {Array.from({ length: 6 }).map((_, i) => {
        const a = (i / 6) * Math.PI * 2;
        return <Engranaje key={i} r={0.36} dientes={16} pos={[Math.cos(a) * 1.68, Math.sin(a) * 1.68, -0.2]} angulo={-s * 0.4 * (1.2 / 0.36) + i} color="#c79a5a" />;
      })}
      <mesh position={[0, 0, 0.6]}>
        <cylinderGeometry args={[0.12, 0.12, 2.0, 12]} />
        <meshStandardMaterial color="#7d5a30" metalness={0.8} roughness={0.3} />
      </mesh>
    </group>
  </group>
);

/** Interruptor de palanca sobre una base: `cerrado` 0..1 (0 abierto, 1 cerrado). */
const Palanca: React.FC<{ pos: [number, number, number]; cerrado: number; rotY?: number }> = ({ pos, cerrado, rotY = 0 }) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <mesh position={[0, 0.06, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.7, 0.12, 0.34]} />
      <meshStandardMaterial color="#2b2b30" roughness={0.6} />
    </mesh>
    {[-0.25, 0.25].map((x) => (
      <mesh key={x} position={[x, 0.15, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.08, 12]} />
        <meshStandardMaterial color="#c9a14a" metalness={0.9} roughness={0.25} />
      </mesh>
    ))}
    {/* palanca: gira alrededor del borne izquierdo */}
    <group position={[-0.25, 0.19, 0]} rotation={[0, 0, (1 - cerrado) * 0.75]}>
      <mesh position={[0.26, 0, 0]} castShadow>
        <boxGeometry args={[0.52, 0.035, 0.08]} />
        <meshStandardMaterial color="#d9d9e0" metalness={0.85} roughness={0.2} />
      </mesh>
      <mesh position={[0.5, 0.02, 0]}>
        <sphereGeometry args={[0.05, 12, 8]} />
        <meshStandardMaterial color="#c8402e" roughness={0.4} />
      </mesh>
    </group>
  </group>
);

/** Cable recto entre dos puntos (en el plano de la tablilla, y = altura). */
const Cable: React.FC<{ a: [number, number, number]; b: [number, number, number]; on: boolean }> = ({ a, b, on }) => {
  const dx = b[0] - a[0];
  const dz = b[2] - a[2];
  const L = Math.hypot(dx, dz);
  return (
    <mesh position={[(a[0] + b[0]) / 2, a[1], (a[2] + b[2]) / 2]} rotation={[0, -Math.atan2(dz, dx), 0]}>
      <boxGeometry args={[L, 0.035, 0.035]} />
      <meshStandardMaterial color={on ? "#ffd166" : "#6b4a2a"} emissive={on ? "#ffb020" : "#000000"} emissiveIntensity={on ? 0.6 : 0} roughness={0.5} />
    </mesh>
  );
};

/**
 * Circuito de Shannon en una tablilla: pila, dos interruptores y un foco.
 * `modo` "serie" (Y) o "paralelo" (O); `a`, `b` = 0..1 (cerrados). El foco se enciende según la lógica.
 */
export const CircuitoShannon: React.FC<{ modo: "serie" | "paralelo"; a: number; b: number }> = ({ modo, a, b }) => {
  const A = a > 0.95;
  const B = b > 0.95;
  const on = modo === "serie" ? A && B : A || B;
  const y = 0.16;
  // posiciones: pila a la izquierda, foco a la derecha
  const pila: [number, number, number] = [-2.1, y, 0];
  const foco: [number, number, number] = [2.1, y, 0];
  const cables =
    modo === "serie"
      ? [
          [[-1.75, y, -0.6], [-1.0, y, -0.6]],
          [[-0.25, y, -0.6], [0.25, y, -0.6]],
          [[1.0, y, -0.6], [1.75, y, -0.6]],
          [[-2.1, y, -0.35], [-2.1, y, -0.6]],
          [[-2.1, y, -0.6], [-1.75, y, -0.6]],
          [[1.75, y, -0.6], [2.1, y, -0.6]],
          [[2.1, y, -0.6], [2.1, y, -0.3]],
          [[-2.1, y, 0.35], [-2.1, y, 0.7]],
          [[-2.1, y, 0.7], [2.1, y, 0.7]],
          [[2.1, y, 0.7], [2.1, y, 0.3]],
        ]
      : [
          [[-2.1, y, -0.35], [-2.1, y, -0.9]],
          [[-2.1, y, -0.9], [-0.37, y, -0.9]],
          [[0.37, y, -0.9], [2.1, y, -0.9]],
          [[-1.4, y, -0.9], [-1.4, y, -0.1]],
          [[-1.4, y, -0.1], [-0.37, y, -0.1]],
          [[0.37, y, -0.1], [1.4, y, -0.1]],
          [[1.4, y, -0.1], [1.4, y, -0.9]],
          [[2.1, y, -0.9], [2.1, y, -0.3]],
          [[-2.1, y, 0.35], [-2.1, y, 0.8]],
          [[-2.1, y, 0.8], [2.1, y, 0.8]],
          [[2.1, y, 0.8], [2.1, y, 0.3]],
        ];
  const posA: [number, number, number] = modo === "serie" ? [-0.62, 0, -0.6] : [0, 0, -0.9];
  const posB: [number, number, number] = modo === "serie" ? [0.62, 0, -0.6] : [0, 0, -0.1];
  return (
    <group>
      <mesh position={[0, -0.05, 0]} receiveShadow>
        <boxGeometry args={[5.4, 0.1, 2.6]} />
        <meshStandardMaterial color="#b88a52" roughness={0.8} />
      </mesh>
      {cables.map(([p, q], i) => (
        <Cable key={i} a={p as [number, number, number]} b={q as [number, number, number]} on={on} />
      ))}
      <Palanca pos={posA} cerrado={a} />
      <Palanca pos={posB} cerrado={b} />
      {/* pila */}
      <group position={pila} rotation={[Math.PI / 2, 0, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.22, 0.22, 0.7, 24]} />
          <meshStandardMaterial color="#2a6fdb" roughness={0.4} />
        </mesh>
        <mesh position={[0, -0.38, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 0.08, 16]} />
          <meshStandardMaterial color="#c9c9c9" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>
      {/* foco */}
      <group position={foco}>
        <mesh position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.16, 0.18, 0.2, 20]} />
          <meshStandardMaterial color="#9a9aa2" metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.42, 0]}>
          <sphereGeometry args={[0.34, 32, 20]} />
          <meshStandardMaterial
            color={on ? "#fff1b8" : "#d8dde6"}
            emissive={on ? "#ffcc44" : "#000000"}
            emissiveIntensity={on ? 2.2 : 0}
            transparent
            opacity={on ? 0.98 : 0.55}
            roughness={0.1}
          />
        </mesh>
        {on && <pointLight position={[0, 0.5, 0]} intensity={4} distance={4} color="#ffcc66" />}
      </group>
    </group>
  );
};

/** Sala de ENIAC (reconstrucción simplificada): paneles en U con hileras de válvulas encendidas y cables. */
export const SalaENIAC: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  // paneles: [x, z, rotY]
  const paneles = useMemo(() => {
    const p: [number, number, number][] = [];
    for (let i = 0; i < 6; i++) p.push([-3.0 + i * 1.2, -3.6, 0]); // fondo
    for (let i = 0; i < 4; i++) p.push([-4.2, -2.6 + i * 1.2, Math.PI / 2]); // izquierda
    for (let i = 0; i < 4; i++) p.push([4.2, -2.6 + i * 1.2, -Math.PI / 2]); // derecha
    return p;
  }, []);
  const valvulas = useMemo(() => {
    const m: THREE.Matrix4[] = [];
    const tmp = new THREE.Object3D();
    paneles.forEach(([x, z, r]) => {
      for (let f = 0; f < 9; f++)
        for (let c = 0; c < 6; c++) {
          const lx = -0.42 + c * 0.17;
          const ly = 0.55 + f * 0.2;
          // frente del panel (local +z = 0.21)
          tmp.position.set(x + Math.cos(r) * lx + Math.sin(r) * 0.24, ly, z - Math.sin(r) * lx + Math.cos(r) * 0.24);
          tmp.rotation.set(0, 0, 0);
          tmp.updateMatrix();
          m.push(tmp.matrix.clone());
        }
    });
    return m;
  }, [paneles]);
  const ref = React.useRef<THREE.InstancedMesh>(null);
  React.useLayoutEffect(() => {
    if (!ref.current) return;
    valvulas.forEach((mat, i) => ref.current!.setMatrixAt(i, mat));
    ref.current.instanceMatrix.needsUpdate = true;
  }, [valvulas]);
  // cables colgantes entre paneles del fondo
  const cables = useMemo(() => {
    const rnd = azar(11);
    return Array.from({ length: 9 }, () => {
      const x1 = -3.4 + rnd() * 6.6;
      const x2 = x1 + (rnd() - 0.5) * 2.2;
      const y = 1.2 + rnd() * 1.1;
      const curva = new THREE.CatmullRomCurve3([
        new THREE.Vector3(x1, y, -3.34),
        new THREE.Vector3((x1 + x2) / 2, y - 0.6 - rnd() * 0.4, -3.2),
        new THREE.Vector3(x2, y + (rnd() - 0.5) * 0.4, -3.34),
      ]);
      return { geo: new THREE.TubeGeometry(curva, 24, 0.018, 6, false), color: ["#1b1b1b", "#7a1f1f", "#1f3f7a"][Math.floor(rnd() * 3)] };
    });
  }, []);
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[14, 12]} />
        <meshStandardMaterial color="#5c5248" roughness={0.9} />
      </mesh>
      <mesh position={[0, 2.2, -4.2]}>
        <planeGeometry args={[14, 4.4]} />
        <meshStandardMaterial color="#3d3a36" roughness={0.95} />
      </mesh>
      {paneles.map(([x, z, r], i) => (
        <mesh key={i} position={[x, 1.3, z]} rotation={[0, r, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.12, 2.6, 0.42]} />
          <meshStandardMaterial color="#2a2d33" metalness={0.4} roughness={0.6} />
        </mesh>
      ))}
      <instancedMesh ref={ref} args={[undefined, undefined, valvulas.length]}>
        <cylinderGeometry args={[0.035, 0.035, 0.12, 8]} />
        <meshStandardMaterial color="#ffcf8a" emissive="#ff8a1e" emissiveIntensity={1.6} />
      </instancedMesh>
      {cables.map((c, i) => (
        <mesh key={i} geometry={c.geo}>
          <meshStandardMaterial color={c.color} roughness={0.6} />
        </mesh>
      ))}
      {children}
    </group>
  );
};

/** Pila de listados de código (carpetas encuadernadas) de `alto` metros; `p` 0..1 = cuánto se ha apilado. */
export const PilaListados: React.FC<{ alto?: number; p?: number; pos?: [number, number, number] }> = ({ alto = 1.7, p = 1, pos = [0, 0, 0] }) => {
  const rnd = useMemo(() => azar(23), []);
  const capas = useMemo(() => {
    const out: { h: number; y: number; dx: number; dz: number; rot: number; color: string }[] = [];
    let y = 0;
    while (y < alto) {
      const h = 0.07 + rnd() * 0.08;
      out.push({ h, y: y + h / 2, dx: (rnd() - 0.5) * 0.06, dz: (rnd() - 0.5) * 0.05, rot: (rnd() - 0.5) * 0.12, color: ["#e8e2d0", "#d9cfb4", "#efe9da", "#c9bfa3"][Math.floor(rnd() * 4)] });
      y += h + 0.004;
    }
    return out;
  }, [alto, rnd]);
  const n = Math.ceil(capas.length * p);
  return (
    <group position={pos}>
      {capas.slice(0, n).map((c, i) => (
        <group key={i} position={[c.dx, c.y, c.dz]} rotation={[0, c.rot, 0]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.46, c.h, 0.36]} />
            <meshStandardMaterial color={c.color} roughness={0.85} />
          </mesh>
          {/* lomo de la carpeta */}
          <mesh position={[-0.232, 0, 0]}>
            <boxGeometry args={[0.012, c.h * 0.96, 0.37]} />
            <meshStandardMaterial color={i % 3 ? "#2b3a55" : "#6b2b2b"} roughness={0.6} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

/**
 * Cadena de bloques: `n` cubos translúcidos en fila sobre el eje X, unidos por eslabones.
 * `roto`: índice del bloque editado (los eslabones y bloques desde ahí se ponen rojos, con `pRoto` 0→1).
 * `flash` 0→1: destello del bloque editado.
 */
export const CadenaBloques: React.FC<{ n?: number; sep?: number; roto?: number; pRoto?: number; flash?: number; aparece?: number }> = ({
  n = 6,
  sep = 1.25,
  roto = -1,
  pRoto = 0,
  flash = 0,
  aparece = 1,
}) => {
  const sepia = new THREE.Color("#d9a45b");
  const rojo = new THREE.Color("#ff5d5d");
  const x0 = (-(n - 1) * sep) / 2;
  const visibles = Math.ceil(n * aparece);
  return (
    <group>
      {Array.from({ length: visibles }).map((_, i) => {
        // un bloque roto se pinta cuando la ola roja (pRoto) lo alcanza
        const k = roto >= 0 && i >= roto ? Math.max(0, Math.min(1, pRoto * (n - roto) - (i - roto))) : 0;
        const col = sepia.clone().lerp(rojo, k);
        const y = 0.6 + Math.sin(i * 1.3) * 0.05;
        const em = i === roto ? flash : 0;
        return (
          <group key={i} position={[x0 + i * sep, y, 0]}>
            <mesh castShadow>
              <boxGeometry args={[0.72, 0.72, 0.72]} />
              <meshPhysicalMaterial color={col} transparent opacity={0.55} roughness={0.25} metalness={0.1} emissive={col} emissiveIntensity={0.15 + em * 1.2} />
            </mesh>
            <lineSegments>
              <edgesGeometry args={[new THREE.BoxGeometry(0.72, 0.72, 0.72)]} />
              <lineBasicMaterial color={col} />
            </lineSegments>
            {/* núcleo: los registros del bloque */}
            {[-0.15, 0, 0.15].map((yy) => (
              <mesh key={yy} position={[0, yy, 0]}>
                <boxGeometry args={[0.42, 0.06, 0.42]} />
                <meshStandardMaterial color="#f1e6cc" roughness={0.7} />
              </mesh>
            ))}
            {i < visibles - 1 && (
              <group position={[sep / 2, 0, 0]}>
                {[-0.16, 0.16].map((dx, j) => {
                  const kk = roto >= 0 && i >= roto ? Math.max(0, Math.min(1, pRoto * (n - roto) - (i - roto) - 0.5)) : 0;
                  const cc = new THREE.Color("#c9bfa3").lerp(rojo, kk);
                  return (
                    <mesh key={j} position={[dx, 0, 0]} rotation={[j ? Math.PI / 2 : 0, 0, 0]}>
                      <torusGeometry args={[0.13, 0.035, 10, 24]} />
                      <meshStandardMaterial color={cc} metalness={0.6} roughness={0.35} emissive={cc} emissiveIntensity={kk * 0.4} />
                    </mesh>
                  );
                })}
              </group>
            )}
          </group>
        );
      })}
    </group>
  );
};
