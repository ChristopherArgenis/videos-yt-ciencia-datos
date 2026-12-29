import React, { useMemo } from "react";
import * as THREE from "three";
import { azar, Cielo, texBrillo } from "./Espacio";
import { Humanoide, mezclaPose, type Aspecto } from "./Humanoide";
import { DE_PIE, LEE, SENALA_FRENTE } from "./poses";

// Piezas 3D de la serie Big Data (todo generado en código; colores de ShaderMaterial en lineal).

// ───────────── La Tierra de noche con datos que suben ─────────────

/** Continentes inventados (suma de senos): misma fórmula en JS y en GLSL. "Ejemplo simplificado", no un mapa real. */
const tierraJS = (x: number, y: number, z: number) =>
  Math.sin(2.3 * x + 0.5 * Math.sin(3.0 * z)) + 0.8 * Math.sin(2.9 * y + 1.7) + 0.6 * Math.sin(3.7 * z + 2.1 * x) + 0.35 * Math.sin(7.1 * x + 5.3 * y) + 0.3 * Math.sin(11.3 * y + 7.7 * z) + 0.22 * Math.sin(13.1 * z - 9.2 * x + 1.0) + 0.15 * Math.sin(19.0 * x + 17.0 * z);
const TIERRA_GLSL = `float tierra(vec3 p){ return sin(2.3*p.x + 0.5*sin(3.0*p.z)) + 0.8*sin(2.9*p.y + 1.7) + 0.6*sin(3.7*p.z + 2.1*p.x) + 0.35*sin(7.1*p.x + 5.3*p.y) + 0.3*sin(11.3*p.y + 7.7*p.z) + 0.22*sin(13.1*p.z - 9.2*p.x + 1.0) + 0.15*sin(19.0*p.x + 17.0*p.z); }`;
const UMBRAL = 0.1;

const hashGLSL = `float h3(vec3 p){ p = fract(p*0.3183099 + 0.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }`;

const matTierra = () =>
  new THREE.ShaderMaterial({
    uniforms: { sol: { value: new THREE.Vector3(-0.8, 0.3, 0.5).normalize() } },
    vertexShader: `varying vec3 vP; varying vec3 vN; varying vec3 vV;
      void main(){ vP = normalize(position); vN = normalize(normalMatrix*normal);
        vec4 mv = modelViewMatrix*vec4(position,1.0); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`,
    fragmentShader: `uniform vec3 sol; varying vec3 vP; varying vec3 vN; varying vec3 vV;
      ${TIERRA_GLSL} ${hashGLSL}
      void main(){
        float t = tierra(vP);
        float land = smoothstep(${UMBRAL.toFixed(2)}, ${(UMBRAL + 0.08).toFixed(2)}, t);
        vec3 oceano = vec3(0.015, 0.04, 0.10);
        vec3 suelo = vec3(0.05, 0.07, 0.09);
        vec3 c = mix(oceano, suelo, land);
        // luces de ciudades: celdas al azar sobre tierra
        vec3 q = floor(vP*170.0);
        float h = h3(q);
        float ciudad = step(0.86, h) * land * smoothstep(${UMBRAL.toFixed(2)}, 0.9, t);
        c += vec3(1.0, 0.62, 0.25) * ciudad * (0.6 + 1.6*h3(q+7.0));
        // costa con brillo cian (datos)
        float costa = 1.0 - smoothstep(0.0, 0.06, abs(t - ${UMBRAL.toFixed(2)}));
        c += vec3(0.1, 0.55, 0.9) * costa * 0.18;
        // borde de atmósfera
        float fr = pow(1.0 - max(dot(vN, vV), 0.0), 5.0);
        c += vec3(0.15, 0.55, 1.0) * fr * 0.5;
        gl_FragColor = vec4(pow(c, vec3(2.2)) * 1.0 + vec3(0.0), 1.0);
      }`,
  });

const matAtmosfera = () =>
  new THREE.ShaderMaterial({
    side: THREE.BackSide,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `varying vec3 vN; varying vec3 vV; void main(){ vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.0); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`,
    fragmentShader: `varying vec3 vN; varying vec3 vV; void main(){ float k = pow(max(0.0, 0.75 - dot(vN, -vV)), 4.0); gl_FragColor = vec4(pow(vec3(0.2,0.6,1.0), vec3(2.2)) * k * 3.0, 1.0); }`,
  });

/** Puntos sobre la "tierra" (rechazo con la misma fórmula del shader). */
const ciudades = (n: number, semilla: number) => {
  const r = azar(semilla);
  const out: [number, number, number][] = [];
  while (out.length < n) {
    const u = r() * 2 - 1;
    const th = r() * Math.PI * 2;
    const s = Math.sqrt(1 - u * u);
    const p: [number, number, number] = [s * Math.cos(th), u, s * Math.sin(th)];
    if (tierraJS(...p) > UMBRAL + 0.15) out.push(p);
  }
  return out;
};

/** La Tierra de noche (radio `r`), girando con `giro`; de las ciudades suben datos (`s` = segundos). */
export const TierraDatos: React.FC<{ r?: number; s: number; giro: number; flujo?: number }> = ({ r = 2, s, giro, flujo = 1 }) => {
  const mt = useMemo(matTierra, []);
  const ma = useMemo(matAtmosfera, []);
  const semillas = useMemo(() => {
    const c = ciudades(260, 11);
    const rr = azar(5);
    // 6 partículas por ciudad, con fase y velocidad propias
    return c.flatMap((p) => Array.from({ length: 6 }, () => ({ p, fase: rr(), vel: 0.25 + 0.35 * rr(), cian: rr() < 0.7 })));
  }, []);
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(semillas.length * 3), 3));
    g.setAttribute("color", new THREE.BufferAttribute(new Float32Array(semillas.length * 3), 3));
    return g;
  }, [semillas]);
  // posiciones de este cuadro (fórmula cerrada en s)
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const col = geo.attributes.color as THREE.BufferAttribute;
  semillas.forEach(({ p, fase, vel, cian }, i) => {
    const k = (s * vel + fase) % 1;
    const h = r * (1.005 + k * 0.9);
    pos.setXYZ(i, p[0] * h, p[1] * h, p[2] * h);
    const a = Math.sin(Math.PI * k) * flujo;
    if (cian) col.setXYZ(i, 0.4 * a, 1.3 * a, 2.6 * a);
    else col.setXYZ(i, 2.2 * a, 1.1 * a, 0.4 * a);
  });
  pos.needsUpdate = true;
  col.needsUpdate = true;
  return (
    <group>
      <Cielo n={900} radio={40} />
      <group rotation={[0.35, giro, 0]}>
        <mesh material={mt}>
          <sphereGeometry args={[r, 96, 64]} />
        </mesh>
        <points geometry={geo}>
          <pointsMaterial size={0.13} map={texBrillo("#ffffff")} vertexColors transparent depthWrite={false} blending={THREE.AdditiveBlending} />
        </points>
      </group>
      <mesh material={ma} scale={1.12}>
        <sphereGeometry args={[r, 64, 48]} />
      </mesh>
    </group>
  );
};

// ───────────── Escalera de unidades: byte → zettabyte ─────────────

export const UNIDADES = ["byte", "kilobyte", "megabyte", "gigabyte", "terabyte", "petabyte", "exabyte", "zettabyte"];

/** Posición del escalón i (para la cámara). */
export const escalon = (i: number): [number, number, number] => {
  const lado = 0.35 + 0.16 * i;
  return [i * 1.15 - 4, i * 0.62 + lado / 2, -i * 0.35];
};

/** Escalera de 8 bloques: el bloque i está hecho de (i+1)³ cubitos. `encendidos` = cuántos se ven (puede ser fraccional). */
export const EscaleraDatos: React.FC<{ encendidos: number; s: number }> = ({ encendidos, s }) => {
  const total = UNIDADES.reduce((a, _, i) => a + (i + 1) ** 3, 0);
  const geo = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);
  const mat = useMemo(() => {
    const m = new THREE.MeshStandardMaterial({ roughness: 0.35, metalness: 0.2 });
    // brillo propio = color de la instancia (los bloques encendidos dan bloom)
    m.onBeforeCompile = (sh) => {
      sh.fragmentShader = sh.fragmentShader.replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n#ifdef USE_INSTANCING_COLOR\n totalEmissiveRadiance += vColor.rgb * 1.5;\n#endif");
    };
    return m;
  }, []);
  const malla = useMemo(() => {
    const m = new THREE.InstancedMesh(geo, mat, total);
    m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    return m;
  }, [geo, mat, total]);
  const tmp = useMemo(() => new THREE.Object3D(), []);
  const c = useMemo(() => new THREE.Color(), []);
  let k = 0;
  const rnd = azar(3);
  UNIDADES.forEach((_, i) => {
    const n = i + 1;
    const lado = 0.35 + 0.16 * i;
    const paso = lado / n;
    const [cx, cy, cz] = escalon(i);
    const vis = Math.max(0, Math.min(1, encendidos - i));
    const fresco = Math.max(0, 1 - Math.max(0, encendidos - i - 1) * 1.5); // el último encendido brilla más
    for (let a = 0; a < n; a++)
      for (let b = 0; b < n; b++)
        for (let d = 0; d < n; d++) {
          const r0 = rnd();
          const pv = Math.max(0, Math.min(1, vis * 1.4 - r0 * 0.4));
          tmp.position.set(cx + (a - (n - 1) / 2) * paso, cy + (b - (n - 1) / 2) * paso + (1 - pv) * 1.2, cz + (d - (n - 1) / 2) * paso);
          tmp.scale.setScalar(paso * 0.86 * pv);
          tmp.updateMatrix();
          malla.setMatrixAt(k, tmp.matrix);
          const t = i / 7;
          c.setRGB(0.1 + 0.9 * t, 0.65 - 0.4 * t, 1.0 - 0.3 * t).multiplyScalar(0.12 + 1.5 * fresco * (0.6 + 0.4 * Math.sin(s * 3 + r0 * 6)));
          malla.setColorAt(k, c);
          k++;
        }
  });
  malla.instanceMatrix.needsUpdate = true;
  if (malla.instanceColor) malla.instanceColor.needsUpdate = true;
    return (
    <group>
      <primitive object={malla} />
      {/* suelo de rejilla */}
      <gridHelper args={[40, 80, "#1d4a7a", "#0f2340"]} position={[0, 0, 0]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#050a14" roughness={0.9} />
      </mesh>
    </group>
  );
};

// ───────────── Fábrica 4.0 ─────────────

// Banda: una caja pasa por cada punto cada 1/(CAJAS·VEL_BANDA) s. Todo lo que se mueve en la fábrica
// sigue ese mismo ritmo (coherencia: nada se mueve "porque sí").
const LARGO_BANDA = 9;
const CAJAS = 7;
const VEL_BANDA = 0.12; // vueltas por segundo
/** Fase de la caja más cercana al punto x de la banda: 0 = la caja está justo ahí (−0.5…0.5). */
const faseCaja = (s: number, x: number) => {
  const u = (x + LARGO_BANDA / 2) / LARGO_BANDA;
  const q = (s * VEL_BANDA - u) * CAJAS + 0.5;
  return q - Math.floor(q) - 0.5;
};

/** Cinemática inversa de 2 segmentos (codo arriba): ángulos medidos desde la vertical, hacia +x. */
const ik = (x: number, y: number, l1: number, l2: number) => {
  const d = Math.min(l1 + l2 - 1e-3, Math.hypot(x, y));
  const cb = (d * d - l1 * l1 - l2 * l2) / (2 * l1 * l2);
  const t2 = Math.acos(Math.max(-1, Math.min(1, cb)));
  const phi = Math.atan2(y, x);
  const a1 = phi + Math.atan2(l2 * Math.sin(t2), l1 + l2 * Math.cos(t2));
  const a2 = a1 - t2;
  return [Math.PI / 2 - a1, Math.PI / 2 - a2] as const;
};

/** Brazo que trabaja en ciclo: baja a sellar cada caja justo cuando pasa debajo, y vuelve a reposo. */
const Brazo: React.FC<{ pos: [number, number, number]; s: number; color?: string }> = ({ pos, s, color = "#ff8a3d" }) => {
  // mira hacia la banda (z = 0)
  const g = pos[2] > 0 ? Math.PI / 2 : -Math.PI / 2;
  const q = faseCaja(s, pos[0]);
  const k0 = Math.max(0, 1 - Math.abs(q) / 0.3);
  const k = k0 * k0 * (3 - 2 * k0);
  const dz = Math.abs(pos[2]);
  // reposo (arriba, recogido) → contacto (punta sobre la caja)
  const tx = 0.45 + (dz - 0.45) * k;
  const ty = 1.35 + (0.66 - 1.35) * k;
  const [th1, th2] = ik(tx, ty, 1.1, 0.95);
  const h = -th1;
  const c = -(th2 - th1);
  const chispa = k > 0.85 ? (k - 0.85) / 0.15 : 0;
  const metal = <meshStandardMaterial color={color} roughness={0.35} metalness={0.5} />;
  return (
    <group position={pos}>
      <mesh castShadow position={[0, 0.12, 0]}>
        <cylinderGeometry args={[0.32, 0.4, 0.24, 24]} />
        <meshStandardMaterial color="#2a3242" roughness={0.5} metalness={0.6} />
      </mesh>
      <group rotation={[0, g, 0]} position={[0, 0.24, 0]}>
        <group rotation={[0, 0, h]}>
          <mesh castShadow position={[0, 0.55, 0]}>
            <boxGeometry args={[0.18, 1.1, 0.18]} />
            {metal}
          </mesh>
          <group position={[0, 1.1, 0]} rotation={[0, 0, c]}>
            <mesh castShadow>
              <sphereGeometry args={[0.13, 16, 12]} />
              <meshStandardMaterial color="#2a3242" metalness={0.6} roughness={0.4} />
            </mesh>
            <mesh castShadow position={[0, 0.45, 0]}>
              <boxGeometry args={[0.14, 0.9, 0.14]} />
              {metal}
            </mesh>
            <mesh position={[0, 0.95, 0]}>
              <sphereGeometry args={[0.07 + 0.05 * chispa, 12, 10]} />
              <meshBasicMaterial color={[1 + 5 * chispa, 0.8 + 3 * chispa, 0.4 + 1.5 * chispa]} toneMapped={false} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
};

const Maquina: React.FC<{ pos: [number, number, number]; s: number; fase: number; tam?: [number, number, number] }> = ({ pos, s, fase, tam = [1.2, 1.0, 1.0] }) => {
  const parpadeo = (k: number) => (Math.abs(faseCaja(s, pos[0] + k * 0.3)) < 0.12 ? 1 : 0.15);
  return (
    <group position={pos}>
      <mesh castShadow receiveShadow position={[0, tam[1] / 2, 0]}>
        <boxGeometry args={tam} />
        <meshStandardMaterial color="#3a4458" roughness={0.6} metalness={0.4} />
      </mesh>
      <mesh position={[0, tam[1] * 0.62, tam[2] / 2 + 0.005]}>
        <planeGeometry args={[tam[0] * 0.6, tam[1] * 0.3]} />
        <meshBasicMaterial color={[0.1 * 2, 0.5 * 2, 1.0 * 2]} toneMapped={false} />
      </mesh>
      {[0, 1, 2].map((k) => (
        <mesh key={k} position={[-tam[0] / 2 + 0.2 + k * 0.18, tam[1] + 0.06, tam[2] / 2 - 0.15]}>
          <sphereGeometry args={[0.05, 10, 8]} />
          <meshBasicMaterial color={k === 1 ? [0.3 * 5 * parpadeo(k), 2.5 * parpadeo(k), 0.6 * parpadeo(k)] : [0.4 * parpadeo(k), 1.6 * parpadeo(k), 4 * parpadeo(k)]} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
};

/** Banda transportadora a lo largo de x con cajas que avanzan. */
const Banda: React.FC<{ s: number; largo?: number }> = ({ s, largo = LARGO_BANDA }) => (
  <group position={[0, 0, 0]}>
    <mesh receiveShadow castShadow position={[0, 0.45, 0]}>
      <boxGeometry args={[largo, 0.1, 0.8]} />
      <meshStandardMaterial color="#151a24" roughness={0.8} />
    </mesh>
    {[-1, 1].map((z) => (
      <mesh key={z} position={[0, 0.5, z * 0.42]}>
        <boxGeometry args={[largo, 0.08, 0.05]} />
        <meshStandardMaterial color="#c9a227" roughness={0.4} metalness={0.5} />
      </mesh>
    ))}
    {Array.from({ length: CAJAS }).map((_, i) => {
      const x = ((((s * VEL_BANDA + i / CAJAS) % 1) + 1) % 1) * largo - largo / 2;
      return (
        <mesh key={i} castShadow position={[x, 0.68, 0]}>
          <boxGeometry args={[0.38, 0.32, 0.38]} />
          <meshStandardMaterial color="#b58a5a" roughness={0.8} />
        </mesh>
      );
    })}
  </group>
);

/** Partículas que suben de cada fuente hacia la nube en `nube`. */
const HilosDatos: React.FC<{ fuentes: [number, number, number][]; nube: [number, number, number]; s: number; on: number }> = ({ fuentes, nube, s, on }) => {
  const N = 40;
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(fuentes.length * N * 3), 3));
    g.setAttribute("color", new THREE.BufferAttribute(new Float32Array(fuentes.length * N * 3), 3));
    return g;
  }, [fuentes.length]);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const col = geo.attributes.color as THREE.BufferAttribute;
  let k = 0;
  fuentes.forEach((f, j) => {
    for (let i = 0; i < N; i++) {
      const t = (s * 0.35 + i / N + j * 0.13) % 1;
      // curva: sube y se dobla hacia la nube
      const x = f[0] + (nube[0] - f[0]) * t * t;
      const y = f[1] + (nube[1] - f[1]) * Math.sqrt(t);
      const z = f[2] + (nube[2] - f[2]) * t * t;
      pos.setXYZ(k, x, y, z);
      const a = Math.sin(Math.PI * t) * on;
      col.setXYZ(k, 0.3 * a, 1.1 * a, 2.2 * a);
      k++;
    }
  });
  pos.needsUpdate = true;
  col.needsUpdate = true;
  return (
    <points geometry={geo}>
      <pointsMaterial size={0.09} map={texBrillo("#ffffff")} vertexColors transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
};

/** Nube de datos: racimo de esferas brillantes. */
const NubeDatos: React.FC<{ pos: [number, number, number]; s: number; on: number }> = ({ pos, s, on }) => {
  const bolas = useMemo(() => {
    const r = azar(21);
    return Array.from({ length: 14 }, () => ({ x: (r() - 0.5) * 2.4, y: (r() - 0.5) * 0.5, z: (r() - 0.5) * 1.0, rr: 0.3 + r() * 0.35, f: r() * 6 }));
  }, []);
  return (
    <group position={pos} scale={0.6 + 0.4 * on}>
      {bolas.map((b, i) => (
        <mesh key={i} position={[b.x, b.y + Math.sin(s + b.f) * 0.05, b.z]}>
          <sphereGeometry args={[b.rr, 20, 14]} />
          <meshBasicMaterial color={[0.15 * on, 0.55 * on, 1.1 * on]} transparent opacity={0.55} depthWrite={false} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
};

/** Gemelo digital: copia en alambre de una máquina y un brazo, flotando. */
const Gemelo: React.FC<{ pos: [number, number, number]; on: number; s: number }> = ({ pos, on, s }) =>
  on <= 0 ? null : (
    <group position={pos} scale={on}>
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[1.2, 1.0, 1.0]} />
        <meshBasicMaterial color={[0.2, 1.2, 2.0]} wireframe toneMapped={false} />
      </mesh>
      <group position={[1.1, 0, 0]} rotation={[0, Math.sin(s * 0.9) * 0.9, 0]}>
        <mesh position={[0, 0.8, 0]}>
          <boxGeometry args={[0.18, 1.4, 0.18]} />
          <meshBasicMaterial color={[0.2, 1.2, 2.0]} wireframe toneMapped={false} />
        </mesh>
      </group>
      <mesh position={[0.4, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3, 1.8, 6, 4]} />
        <meshBasicMaterial color={[0.1, 0.6, 1.0]} wireframe toneMapped={false} />
      </mesh>
    </group>
  );

/** La fábrica completa. `datos` (0–1) enciende los hilos y la nube; `gemelo` (0–1) muestra la copia digital. */
export const Fabrica: React.FC<{ s: number; datos: number; gemelo: number }> = ({ s, datos, gemelo }) => {
  const maquinas: [number, number, number][] = [
    [-3.2, 0, -1.6],
    [-0.6, 0, -1.7],
    [2.0, 0, -1.6],
    [3.8, 0, 1.4],
  ];
  const brazos: [number, number, number][] = [
    [-2.0, 0, 1.0],
    [0.6, 0, 1.0],
    [-1.9, 0, -0.9],
    [1.3, 0, -0.9],
  ];
  const nube: [number, number, number] = [0.3, 4.2, -2.4];
  const fuentes: [number, number, number][] = [...maquinas.map((m) => [m[0], 1.1, m[2]] as [number, number, number]), ...brazos.map((b) => [b[0], 1.6, b[2]] as [number, number, number])];
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#1a1f29" roughness={0.55} metalness={0.3} />
      </mesh>
      <gridHelper args={[30, 60, "#2b3a55", "#1d2638"]} position={[0, 0.002, 0]} />
      {/* líneas de seguridad */}
      {[-1, 1].map((z) => (
        <mesh key={z} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, z * 0.75]}>
          <planeGeometry args={[10, 0.06]} />
          <meshBasicMaterial color="#c9a227" />
        </mesh>
      ))}
      <Banda s={s} />
      {maquinas.map((m, i) => (
        <Maquina key={i} pos={m} s={s} fase={i * 1.7} tam={i === 3 ? [1.0, 1.6, 1.0] : [1.3, 1.0, 1.0]} />
      ))}
      {brazos.map((b, i) => (
        <Brazo key={i} pos={b} s={s} />
      ))}
      {/* columnas y lámparas del techo */}
      {[-5, 5].map((x) =>
        [-3.5, 3.5].map((z) => (
          <mesh key={`${x}${z}`} position={[x, 2.5, z]} castShadow>
            <boxGeometry args={[0.3, 5, 0.3]} />
            <meshStandardMaterial color="#232a36" roughness={0.7} />
          </mesh>
        )),
      )}
      {[-3, 0, 3].map((x) => (
        <group key={x} position={[x, 3.4, 0]}>
          <mesh>
            <boxGeometry args={[1.6, 0.06, 0.3]} />
            <meshBasicMaterial color={[3, 2.6, 2.0]} toneMapped={false} />
          </mesh>
          <pointLight color="#ffe2b8" intensity={6} distance={7} decay={2} position={[0, -0.2, 0]} />
        </group>
      ))}
      <HilosDatos fuentes={fuentes} nube={nube} s={s} on={datos} />
      {datos > 0 && <NubeDatos pos={nube} s={s} on={datos} />}
      {datos > 0 && <pointLight color="#4fb8ff" intensity={8 * datos} distance={9} position={nube} />}
      <Gemelo pos={[3.6, 2.2, -2.4]} on={gemelo} s={s} />
    </group>
  );
};

// ───────────── Disco IBM 350 (RAMAC, 1956), reconstrucción simplificada ─────────────

/** Ciclo del brazo lector: cada `T` s elige un plato (secuencia fija), sube/baja, entra, lee y sale. */
const T_RAMAC = 2.4;
const PLATOS = 50;
const platoDelCiclo = (k: number) => {
  const r = azar(1000 + k);
  return Math.floor(r() * PLATOS);
};

export const DiscoRAMAC: React.FC<{ s: number }> = ({ s }) => {
  const R = 1.0;
  const paso = 0.045;
  const y0 = 0.35;
  // rayas radiales para que se note el giro
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const g = c.getContext("2d")!;
    g.fillStyle = "#6b3a22";
    g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 24; i++) {
      g.strokeStyle = i % 6 === 0 ? "#c98a5a" : "#55301c";
      g.lineWidth = i % 6 === 0 ? 5 : 2;
      g.beginPath();
      g.moveTo(128, 128);
      g.lineTo(128 + 128 * Math.cos((i / 24) * Math.PI * 2), 128 + 128 * Math.sin((i / 24) * Math.PI * 2));
      g.stroke();
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);
  const k = Math.floor(s / T_RAMAC);
  const f = s / T_RAMAC - k;
  const actual = platoDelCiclo(k);
  const previo = platoDelCiclo(k - 1);
  // 0–0.35: busca (vertical) · 0.35–0.5: entra · 0.5–0.8: lee · 0.8–1: sale
  const suave = (t: number) => t * t * (3 - 2 * t);
  const yBusca = previo + (actual - previo) * suave(Math.min(1, f / 0.35));
  const dentro = f < 0.35 ? 0 : f < 0.5 ? suave((f - 0.35) / 0.15) : f < 0.8 ? 1 : 1 - suave((f - 0.8) / 0.2);
  const leyendo = f >= 0.5 && f < 0.8 ? 1 : 0;
  const yBrazo = y0 + yBusca * paso + 0.02;
  return (
    <group>
      {/* gabinete (base) */}
      <mesh position={[0.3, 0.15, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.2, 0.3, 2.4]} />
        <meshStandardMaterial color="#2b4a6b" roughness={0.6} metalness={0.2} />
      </mesh>
      {/* pila de platos que gira */}
      <group position={[0, 0, 0]} rotation={[0, s * 3.0, 0]}>
        <mesh position={[0, y0 + (PLATOS * paso) / 2, 0]}>
          <cylinderGeometry args={[0.12, 0.12, PLATOS * paso + 0.1, 24]} />
          <meshStandardMaterial color="#9aa3ad" metalness={0.8} roughness={0.3} />
        </mesh>
        {Array.from({ length: PLATOS }).map((_, i) => (
          <mesh key={i} position={[0, y0 + i * paso, 0]} castShadow>
            <cylinderGeometry args={[R, R, 0.012, 64]} />
            <meshStandardMaterial map={tex} color={i === actual && leyendo ? "#ffb98a" : "#ffffff"} metalness={0.55} roughness={0.35} />
          </mesh>
        ))}
      </group>
      {/* columna del brazo lector */}
      <mesh position={[1.45, y0 + (PLATOS * paso) / 2, 0]} castShadow>
        <boxGeometry args={[0.16, PLATOS * paso + 0.4, 0.16]} />
        <meshStandardMaterial color="#3d4450" metalness={0.6} roughness={0.4} />
      </mesh>
      <group position={[1.45, yBrazo, 0]}>
        <mesh position={[-0.3 - 0.55 * dentro, 0, 0]} castShadow>
          <boxGeometry args={[0.7, 0.03, 0.08]} />
          <meshStandardMaterial color="#c9ced6" metalness={0.8} roughness={0.25} />
        </mesh>
        <mesh position={[-0.65 - 0.55 * dentro, 0, 0]}>
          <sphereGeometry args={[0.035, 12, 10]} />
          <meshBasicMaterial color={leyendo ? [4, 2.4, 0.8] : [0.6, 0.6, 0.7]} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
};

/** Tarjeta microSD (agrandada para que se vea; la real mide 15 × 11 mm). */
export const MicroSD: React.FC<{ pos: [number, number, number]; brillo?: number }> = ({ pos, brillo = 1 }) => (
  <group position={pos} rotation={[-0.35, 0.5, 0]}>
    <mesh castShadow>
      <boxGeometry args={[0.22, 0.3, 0.02]} />
      <meshStandardMaterial color="#1b1f2a" roughness={0.4} metalness={0.3} />
    </mesh>
    <mesh position={[0, 0.05, 0.011]}>
      <planeGeometry args={[0.18, 0.12]} />
      <meshBasicMaterial color={[0.2 * brillo * 3, 0.75 * brillo * 3, 1.0 * brillo * 3]} toneMapped={false} />
    </mesh>
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <mesh key={i} position={[-0.075 + i * 0.03, -0.12, 0.011]}>
        <planeGeometry args={[0.018, 0.05]} />
        <meshStandardMaterial color="#d4a83a" metalness={0.9} roughness={0.25} />
      </mesh>
    ))}
  </group>
);

// ───────────── Almacén de datos: extraer → limpiar → ordenar ─────────────

export const T_ALMACEN = 2.0;
export const COLORES_ALMACEN = ["#38c8ff", "#ffd166", "#3ddc84"]; // ventas, inventario, clientes
const PREVIAS = 12; // cajas ya guardadas al empezar
/** Hueco de la caja n: categoría c = n % 3; cada categoría tiene su estante (3 columnas × 4 niveles), en fila al fondo. */
const slot = (n: number) => {
  const c = n % 3;
  const j = Math.floor(n / 3);
  return { c, pos: [1.0 + c * 2.4 + (j % 3) * 0.62, 0.42 + Math.floor(j / 3) * 0.62, -1.2] as [number, number, number] };
};

const Caja: React.FC<{ pos: [number, number, number]; color: string; brillo?: number }> = ({ pos, color, brillo = 0 }) => (
  <mesh position={pos} castShadow>
    <boxGeometry args={[0.42, 0.36, 0.42]} />
    <meshStandardMaterial color={color} roughness={0.55} emissive={color} emissiveIntensity={0.15 + brillo * 1.5} />
  </mesh>
);

/** Cada ciclo: una caja gris llega por su banda (ventas, inventario o clientes), se limpia y un carro la lleva a su estante. */
export const AlmacenDatos: React.FC<{ s: number }> = ({ s }) => {
  const kAct = Math.floor(s / T_ALMACEN);
  const f = s / T_ALMACEN - kAct;
  const suave = (t: number) => t * t * (3 - 2 * t);
  const lerp3 = (a: number[], b: number[], t: number) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t] as [number, number, number];
  const estacion: [number, number, number] = [-1.2, 0.68, 0];
  // caja en curso: n = PREVIAS + kAct
  const n = PREVIAS + kAct;
  const { c, pos: destino } = slot(n);
  const zBanda = (c - 1) * 1.3;
  let p: [number, number, number];
  let color = "#7d8597";
  let flash = 0;
  if (f < 0.4) {
    // por su banda hasta la estación
    const t = f / 0.4;
    p = t < 0.75 ? [-6.5 + 4.6 * (t / 0.75), 0.68, zBanda] : lerp3([-1.9, 0.68, zBanda], estacion, suave((t - 0.75) / 0.25));
  } else if (f < 0.55) {
    p = estacion;
    flash = Math.sin(((f - 0.4) / 0.15) * Math.PI);
    if (f > 0.47) color = COLORES_ALMACEN[c];
  } else {
    color = COLORES_ALMACEN[c];
    const t = suave((f - 0.55) / 0.45);
    // primero a lo largo (x), luego hacia su estante (z) y sube a su nivel
    const a = Math.min(1, t / 0.5);
    const b = Math.max(0, (t - 0.5) / 0.5);
    const p1 = lerp3(estacion, [destino[0], 0.68, 0], a);
    p = lerp3(p1, destino, b);
  }
  // cajas de las bandas que esperan (una por banda, en fila, para que se vea el flujo)
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#141925" roughness={0.6} metalness={0.2} />
      </mesh>
      <gridHelper args={[30, 60, "#22406a", "#162238"]} position={[0, 0.003, 0]} />
      {/* bandas de entrada */}
      {[0, 1, 2].map((i) => (
        <group key={i}>
          <mesh position={[-4.2, 0.45, (i - 1) * 1.3]} receiveShadow>
            <boxGeometry args={[5.2, 0.1, 0.6]} />
            <meshStandardMaterial color="#1c2230" roughness={0.8} />
          </mesh>
          <mesh position={[-4.2, 0.51, (i - 1) * 1.3 + 0.32]}>
            <boxGeometry args={[5.2, 0.04, 0.04]} />
            <meshBasicMaterial color={COLORES_ALMACEN[i]} toneMapped={false} />
          </mesh>
        </group>
      ))}
      {/* estación de limpieza: arco con escáner */}
      <group position={[-1.2, 0, 0]}>
        {[-0.45, 0.45].map((z) => (
          <mesh key={z} position={[0, 0.7, z]}>
            <boxGeometry args={[0.12, 1.4, 0.12]} />
            <meshStandardMaterial color="#5a6a85" emissive="#1c5a96" emissiveIntensity={0.8} metalness={0.5} roughness={0.4} />
          </mesh>
        ))}
        <mesh position={[0, 1.4, 0]}>
          <boxGeometry args={[0.14, 0.12, 1.02]} />
          <meshStandardMaterial color="#5a6a85" emissive="#1c5a96" emissiveIntensity={0.8} metalness={0.5} roughness={0.4} />
        </mesh>
        <mesh position={[0, 1.33, 0]}>
          <boxGeometry args={[0.06, 0.03, 0.9]} />
          <meshBasicMaterial color={[0.3 + 4 * flash, 1 + 4 * flash, 2 + 4 * flash]} toneMapped={false} />
        </mesh>
        {flash > 0 && <pointLight color="#7fe3ff" intensity={6 * flash} distance={3} position={[0, 1.2, 0]} />}
        <mesh position={[0, 0.45, 0]}>
          <boxGeometry args={[0.9, 0.1, 0.9]} />
          <meshStandardMaterial color="#1c2230" roughness={0.8} />
        </mesh>
      </group>
      {/* estantes (uno por categoría), en fila al fondo */}
      {[0, 1, 2].map((i) => (
        <group key={i} position={[1.62 + i * 2.4, 0, -1.2]}>
          {[0, 1, 2, 3].map((lv) => (
            <mesh key={lv} position={[0, 0.2 + lv * 0.62, 0]} receiveShadow castShadow>
              <boxGeometry args={[2.1, 0.05, 0.6]} />
              <meshStandardMaterial color="#2b3242" roughness={0.6} metalness={0.4} />
            </mesh>
          ))}
          {[-1.07, 1.07].map((x) => (
            <mesh key={x} position={[x, 1.2, 0]}>
              <boxGeometry args={[0.06, 2.4, 0.6]} />
              <meshStandardMaterial color="#3d4450" roughness={0.5} metalness={0.5} />
            </mesh>
          ))}
          <mesh position={[0, 2.45, 0.31]}>
            <boxGeometry args={[2.1, 0.06, 0.02]} />
            <meshBasicMaterial color={COLORES_ALMACEN[i]} toneMapped={false} />
          </mesh>
        </group>
      ))}
      {/* cajas ya guardadas (todas las anteriores a la actual) */}
      {Array.from({ length: n }).map((_, m) => {
        const sl = slot(m);
        return <Caja key={m} pos={sl.pos} color={COLORES_ALMACEN[sl.c]} />;
      })}
      {/* la caja del ciclo actual */}
      <Caja pos={p} color={color} brillo={flash} />
      {/* las siguientes, esperando en su banda */}
      {[1, 2, 3].map((d) => {
        const cc = slot(n + d).c;
        return <Caja key={d} pos={[d === 3 ? -7.1 : -6.5, 0.68, (cc - 1) * 1.3]} color="#7d8597" />;
      })}
    </group>
  );
};

// ───────────── Lago de datos ─────────────

export const TIPOS_LAGO = [
  { nombre: "tablas", color: "#38c8ff" },
  { nombre: "documentos", color: "#f4f4f4" },
  { nombre: "imágenes", color: "#c792ea" },
  { nombre: "sensores", color: "#3ddc84" },
];
const R_LAGO = 3.2;
const N_RIO = 9;
const VEL_RIO = 0.16;

const matAgua = () =>
  new THREE.ShaderMaterial({
    uniforms: { t: { value: 0 }, ondas: { value: new Array(16).fill(0).map(() => new THREE.Vector3()) }, turbio: { value: 0 } },
    vertexShader: `varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: `uniform float t; uniform vec3 ondas[16]; uniform float turbio; varying vec2 vP;
      void main(){
        float r = length(vP);
        vec3 c = mix(vec3(0.02,0.10,0.22), vec3(0.01,0.03,0.08), r/${R_LAGO.toFixed(1)});
        float w = 0.0;
        for (int i=0;i<16;i++){ vec3 o = ondas[i]; if (o.z <= 0.0) continue; float d = length(vP - o.xy); float a = o.z; w += smoothstep(0.06,0.0,abs(d - (1.0-a)*1.4)) * a; }
        float brillo = 0.5 + 0.5*sin(r*9.0 - t*1.5);
        c += vec3(0.1,0.5,1.0) * (w*1.2 + brillo*0.04);
        c = mix(c, vec3(0.10,0.09,0.05), turbio*0.8);
        float borde = smoothstep(${(R_LAGO - 0.08).toFixed(2)}, ${R_LAGO.toFixed(2)}, r);
        c += vec3(0.2,0.7,1.0) * borde * 1.5;
        gl_FragColor = vec4(pow(c, vec3(2.2)) * 3.0, 1.0);
      }`,
  });

/** Ríos: cuatro direcciones; cada objeto avanza a velocidad fija y cae al lago (con su onda). */
export const LagoDatos: React.FC<{ s: number; turbio?: number }> = ({ s, turbio = 0 }) => {
  const agua = useMemo(matAgua, []);
  const dirs = [Math.PI * 0.75, Math.PI * 0.25, -Math.PI * 0.25, -Math.PI * 0.75];
  // ondas: cada llegada crea una onda que crece 1 s
  const ondas: THREE.Vector3[] = [];
  dirs.forEach((a, rio) => {
    for (let i = 0; i < N_RIO; i++) {
      const u = s * VEL_RIO + i / N_RIO + rio * 0.11;
      const k = u - Math.floor(u);
      // llega al borde en k = 0.8; la onda dura de 0.8 a 1
      if (k > 0.8) ondas.push(new THREE.Vector3(Math.cos(a) * (R_LAGO - 0.5), Math.sin(a) * (R_LAGO - 0.5), 1 - (k - 0.8) / 0.2));
    }
  });
  const arr = agua.uniforms.ondas.value as THREE.Vector3[];
  for (let i = 0; i < 16; i++) arr[i].copy(ondas[i] ?? new THREE.Vector3(0, 0, 0));
  agua.uniforms.t.value = s;
  agua.uniforms.turbio.value = turbio;
  return (
    <group>
      <Cielo n={700} radio={40} />
      {/* terreno alrededor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <ringGeometry args={[R_LAGO, 30, 96]} />
        <meshStandardMaterial color="#0b1220" roughness={0.9} />
      </mesh>
      <gridHelper args={[60, 120, "#11305a", "#0c1a30"]} position={[0, 0.001, 0]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} material={agua}>
        <circleGeometry args={[R_LAGO, 128]} />
      </mesh>
      {dirs.map((a, rio) => {
        const tipo = TIPOS_LAGO[rio];
        const cx = Math.cos(a);
        const cz = -Math.sin(a);
        return (
          <group key={rio}>
            {/* cauce brillante */}
            <mesh position={[cx * (R_LAGO + 3.2), 0.005, cz * (R_LAGO + 3.2)]} rotation={[-Math.PI / 2, 0, a]}>
              <planeGeometry args={[6.6, 0.5]} />
              <meshBasicMaterial color={tipo.color} transparent opacity={0.18} toneMapped={false} />
            </mesh>
            {Array.from({ length: N_RIO }).map((_, i) => {
              const u = s * VEL_RIO + i / N_RIO + rio * 0.11;
              const k = u - Math.floor(u);
              // de r = R+6.5 a R-0.5 (k 0→0.8); después se hunde (0.8→1)
              const r = k < 0.8 ? R_LAGO + 6.5 - (7 * k) / 0.8 : R_LAGO - 0.5;
              const y = k < 0.8 ? 0.25 : 0.25 - (k - 0.8) * 3;
              const op = k < 0.8 ? Math.min(1, k * 8) : 1 - (k - 0.8) / 0.2;
              const pos: [number, number, number] = [cx * r, y, cz * r];
              const giro = s * 1.2 + i;
              return (
                <mesh key={i} position={pos} rotation={[0.3, giro, 0]}>
                  {rio === 0 && <boxGeometry args={[0.32, 0.32, 0.32]} />}
                  {rio === 1 && <boxGeometry args={[0.32, 0.42, 0.02]} />}
                  {rio === 2 && <boxGeometry args={[0.4, 0.3, 0.03]} />}
                  {rio === 3 && <sphereGeometry args={[0.12, 14, 10]} />}
                  <meshStandardMaterial color={tipo.color} emissive={tipo.color} emissiveIntensity={0.9} transparent opacity={op} />
                </mesh>
              );
            })}
          </group>
        );
      })}
      <pointLight color="#4fb8ff" intensity={10} distance={12} position={[0, 2.5, 0]} />
    </group>
  );
};

// ───────────── Las 5 V: monolitos de luz, cada uno con su ciclo de trabajo ─────────────

export const NOMBRES_V = ["VOLUMEN", "VELOCIDAD", "VARIEDAD", "VERACIDAD", "VALOR"];
export const COLORES_V = ["#38c8ff", "#ffd166", "#c792ea", "#ff6b6b", "#3ddc84"];
/** Posición de cada monolito: arco frente a la cámara. */
export const POS_V: [number, number, number][] = [-4.4, -2.2, 0, 2.2, 4.4].map((x, i) => [x, 0, -Math.abs(i - 2) * 0.9]);

const suaveV = (t: number) => {
  const u = Math.max(0, Math.min(1, t));
  return u * u * (3 - 2 * u);
};

/** Emblema de cada V. `s` en segundos; `on` de 0 a 1 (encendido). Ciclos fijos: nada al azar. */
const EmblemaV: React.FC<{ i: number; s: number; on: number }> = ({ i, s, on }) => {
  const col = COLORES_V[i];
  const em = 0.3 + 1.6 * on;
  if (i === 0) {
    // VOLUMEN: un bloque nuevo cada 0.6 s; la pila llega a 12 y vuelve a empezar.
    const n = Math.floor(s / 0.6) % 13;
    const frac = (s / 0.6) % 1;
    return (
      <group>
        {Array.from({ length: n }).map((_, k) => (
          <mesh key={k} position={[((k % 3) - 1) * 0.3, 0.15 + Math.floor(k / 3) * 0.3, 0]}>
            <boxGeometry args={[0.26, 0.26, 0.26]} />
            <meshStandardMaterial color={col} emissive={col} emissiveIntensity={em} />
          </mesh>
        ))}
        {n < 12 && (
          <mesh position={[((n % 3) - 1) * 0.3, 0.15 + Math.floor(n / 3) * 0.3 + (1 - suaveV(frac)) * 0.8, 0]}>
            <boxGeometry args={[0.26, 0.26, 0.26]} />
            <meshStandardMaterial color={col} emissive={col} emissiveIntensity={em} transparent opacity={suaveV(frac * 2)} />
          </mesh>
        )}
      </group>
    );
  }
  if (i === 1) {
    // VELOCIDAD: 12 paquetes recorren un anillo a velocidad constante (una vuelta cada 1.5 s).
    return (
      <group position={[0, 0.7, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.6, 0.015, 8, 64]} />
          <meshBasicMaterial color={col} transparent opacity={0.4} />
        </mesh>
        {Array.from({ length: 12 }).map((_, k) => {
          const a = (s / 1.5) * Math.PI * 2 + (k / 12) * Math.PI * 2;
          return (
            <mesh key={k} position={[Math.cos(a) * 0.6, 0, Math.sin(a) * 0.6]}>
              <sphereGeometry args={[0.06, 10, 8]} />
              <meshStandardMaterial color={col} emissive={col} emissiveIntensity={em} />
            </mesh>
          );
        })}
      </group>
    );
  }
  if (i === 2) {
    // VARIEDAD: tabla, documento, imagen y sensor giran juntos (una vuelta cada 4 s).
    const a0 = (s / 4) * Math.PI * 2;
    const formas = ["#38c8ff", "#f4f4f4", "#c792ea", "#3ddc84"];
    return (
      <group position={[0, 0.7, 0]}>
        {formas.map((c, k) => {
          const a = a0 + (k / 4) * Math.PI * 2;
          return (
            <mesh key={k} position={[Math.cos(a) * 0.5, Math.sin(a * 2) * 0.05, Math.sin(a) * 0.5]} rotation={[0.3, a, 0]}>
              {k === 0 && <boxGeometry args={[0.24, 0.24, 0.24]} />}
              {k === 1 && <boxGeometry args={[0.22, 0.3, 0.02]} />}
              {k === 2 && <boxGeometry args={[0.3, 0.22, 0.02]} />}
              {k === 3 && <sphereGeometry args={[0.11, 12, 10]} />}
              <meshStandardMaterial color={c} emissive={c} emissiveIntensity={em} />
            </mesh>
          );
        })}
      </group>
    );
  }
  if (i === 3) {
    // VERACIDAD: un dato sube cada 1.2 s por el escáner; cada cuarto dato es falso (rojo) y se descarta a un lado.
    const k = Math.floor(s / 1.2);
    const f = (s / 1.2) % 1;
    const falso = k % 4 === 3;
    const y = 0.1 + suaveV(f / 0.5) * 0.6;
    const x = falso && f > 0.55 ? suaveV((f - 0.55) / 0.45) * 0.7 : 0;
    const yy = falso && f > 0.55 ? y - suaveV((f - 0.55) / 0.45) * 0.6 : f > 0.55 ? y + suaveV((f - 0.55) / 0.45) * 0.6 : y;
    const scan = f > 0.45 && f < 0.6 ? 1 : 0;
    const c = f > 0.5 && falso ? "#ff3b3b" : f > 0.5 ? "#3ddc84" : "#9aa3b8";
    return (
      <group>
        <mesh position={[0, 0.72, 0]}>
          <boxGeometry args={[0.7, 0.03, 0.7]} />
          <meshBasicMaterial color={scan ? [3, 1.2 + (falso ? 0 : 2), 1.2] : col} toneMapped={!scan} transparent opacity={0.85} />
        </mesh>
        <mesh position={[x, yy, 0]}>
          <boxGeometry args={[0.22, 0.22, 0.22]} />
          <meshStandardMaterial color={c} emissive={c} emissiveIntensity={em} />
        </mesh>
      </group>
    );
  }
  // VALOR: 10 puntos convergen al centro en 1.6 s y se funden en un destello; luego se reparten de nuevo.
  const f = (s / 2.0) % 1;
  const g = suaveV(f / 0.8);
  const destello = f > 0.8 ? Math.sin(((f - 0.8) / 0.2) * Math.PI) : 0;
  return (
    <group position={[0, 0.7, 0]}>
      {Array.from({ length: 10 }).map((_, k) => {
        const a = (k / 10) * Math.PI * 2;
        const r = 0.7 * (1 - g);
        return (
          <mesh key={k} position={[Math.cos(a) * r, Math.sin(a * 3) * 0.2 * (1 - g), Math.sin(a) * r]}>
            <sphereGeometry args={[0.05, 8, 6]} />
            <meshStandardMaterial color={col} emissive={col} emissiveIntensity={em} transparent opacity={f > 0.85 ? 0 : 1} />
          </mesh>
        );
      })}
      <mesh>
        <sphereGeometry args={[0.1 + 0.12 * destello, 16, 12]} />
        <meshBasicMaterial color={[0.6 + 4 * destello * on, 2.4 * (0.3 + destello) * on + 0.3, 1 + destello]} toneMapped={false} />
      </mesh>
    </group>
  );
};

/** Los cinco monolitos; `on[i]` (0–1) enciende cada uno. Los apagados quedan casi invisibles. */
export const MonolitosV: React.FC<{ s: number; on: number[] }> = ({ s, on }) => (
  <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[60, 60]} />
      <meshStandardMaterial color="#070b16" roughness={0.5} metalness={0.4} />
    </mesh>
    <gridHelper args={[60, 60, "#1d5a8a", "#0f2a48"]} position={[0, 0.002, 0]} />
    {POS_V.map((p, i) => {
      const o = on[i] ?? 0;
      const col = COLORES_V[i];
      return (
        <group key={i} position={p}>
          {/* pedestal */}
          <mesh position={[0, 0.05, 0]}>
            <cylinderGeometry args={[0.7, 0.78, 0.1, 48]} />
            <meshStandardMaterial color="#141c2e" emissive={col} emissiveIntensity={0.05 + 0.5 * o} metalness={0.6} roughness={0.35} />
          </mesh>
          {/* columna de vidrio */}
          <mesh position={[0, 1.4, 0]}>
            <boxGeometry args={[1.0, 2.8, 1.0]} />
            <meshStandardMaterial color={col} transparent opacity={0.04 + 0.1 * o} emissive={col} emissiveIntensity={0.05 + 0.35 * o} depthWrite={false} />
          </mesh>
          {/* arista superior brillante */}
          <mesh position={[0, 2.8, 0]}>
            <boxGeometry args={[1.02, 0.04, 1.02]} />
            <meshBasicMaterial color={new THREE.Color(col).multiplyScalar(0.2 + 2.5 * o)} toneMapped={false} />
          </mesh>
          <group position={[0, 0.15, 0]} scale={0.6 + 0.4 * o}>
            {o > 0.02 && <EmblemaV i={i} s={s} on={o} />}
          </group>
          {o > 0.02 && <pointLight color={col} intensity={4 * o} distance={4} position={[0, 1.4, 0.9]} />}
        </group>
      );
    })}
  </group>
);

// ───────────── Dimensionalidad: 10 → 100 → 1000 casillas ─────────────

/**
 * Rejilla de 10 × 10 × 10 que se despliega: `y` (0–1) abre la segunda dimensión y `z` (0–1) la tercera.
 * Con `disperso` (0–1) las casillas se apagan y quedan solo 100 datos "reales" repartidos: casi todo vacío.
 */
export const CuboDimension: React.FC<{ y: number; z: number; disperso: number }> = ({ y, z, disperso }) => {
  const N = 1000;
  const paso = 0.42;
  const ref = React.useRef<THREE.InstancedMesh>(null);
  const datos = useMemo(() => {
    const r = azar(42);
    const set = new Set<number>();
    while (set.size < 100) set.add(Math.floor(r() * N));
    return set;
  }, []);
  const m = useMemo(() => new THREE.Matrix4(), []);
  const c = useMemo(() => new THREE.Color(), []);
  React.useLayoutEffect(() => {
    const im = ref.current;
    if (!im) return;
    for (let i = 0; i < N; i++) {
      const ix = i % 10;
      const iy = Math.floor(i / 10) % 10;
      const iz = Math.floor(i / 100);
      const visible = (iy === 0 || y > 0) && (iz === 0 || z > 0);
      const esDato = datos.has(i);
      let esc = visible ? 1 : 0;
      if (disperso > 0 && !esDato) esc *= 1 - 0.75 * disperso;
      m.makeScale(esc, esc, esc);
      m.setPosition((ix - 4.5) * paso, (iy - 4.5) * paso * y, (iz - 4.5) * paso * z);
      im.setMatrixAt(i, m);
      if (esDato && disperso > 0) c.set("#ffd166").lerp(new THREE.Color("#ffd166"), 1).multiplyScalar(1 + 2 * disperso);
      else c.set("#38c8ff").multiplyScalar(1 - 0.8 * disperso);
      im.setColorAt(i, c);
    }
    im.instanceMatrix.needsUpdate = true;
    if (im.instanceColor) im.instanceColor.needsUpdate = true;
  });
  return (
    <group>
      <instancedMesh ref={ref} args={[undefined, undefined, N]}>
        <sphereGeometry args={[0.07, 10, 8]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
      {/* aristas del espacio */}
      <mesh scale={[10 * paso, Math.max(0.02, 10 * paso * y), Math.max(0.02, 10 * paso * z)]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial color="#38c8ff" wireframe transparent opacity={0.25} />
      </mesh>
    </group>
  );
};

// ═════════════ Big Data #4 · SQL vs NoSQL ═════════════

const fr = (x: number) => x - Math.floor(x);
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const pulso = (edad: number, dur = 0.35) => (edad >= 0 && edad < dur * 3 ? Math.exp(-edad / dur) : 0);

/** Piso oscuro con cuadrícula cian (el mismo de los monolitos). */
export const PisoBD: React.FC<{ tam?: number }> = ({ tam = 80 }) => (
  <>
    <mesh rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[tam, tam]} />
      <meshStandardMaterial color="#070b16" roughness={0.5} metalness={0.4} />
    </mesh>
    <gridHelper args={[tam, tam, "#1d5a8a", "#0f2a48"]} position={[0, 0.002, 0]} />
  </>
);

/**
 * Torre relacional que atiende consultas por llave (gancho del #4).
 * Ciclo fijo: entra una llave cada `T` s (2 s de viaje), al llegar se enciende la tabla que la atiende
 * y sale una sola fila por el otro lado (2 s de viaje).
 */
export const TorreConsultas: React.FC<{ s: number; T?: number; on?: number }> = ({ s, T = 0.5, on = 1 }) => {
  const viaje = 2;
  const kMax = Math.floor(s / T);
  const objetos: React.ReactNode[] = [];
  const brillo = [0, 0, 0, 0, 0, 0];
  for (let k = Math.max(0, kMax - 9); k <= kMax; k++) {
    const a = s - k * T;
    if (a < 0) continue;
    const tabla = (k * 7) % 6;
    if (a < viaje) {
      const x = -9 + 7.8 * (a / viaje);
      objetos.push(
        <mesh key={`k${k}`} position={[x, 0.6 + tabla * 0.55, 0]}>
          <boxGeometry args={[0.28, 0.28, 0.28]} />
          <meshBasicMaterial color={[2.2, 1.6, 0.4]} toneMapped={false} />
        </mesh>,
      );
    } else if (a < 2 * viaje) {
      const x = 1.2 + 7.8 * ((a - viaje) / viaje);
      objetos.push(
        <mesh key={`f${k}`} position={[x, 0.6 + tabla * 0.55, 0]}>
          <boxGeometry args={[0.9, 0.08, 0.3]} />
          <meshBasicMaterial color={[0.3, 1.6, 2.6]} toneMapped={false} />
        </mesh>,
      );
    }
    brillo[tabla] = Math.max(brillo[tabla], pulso(a - viaje));
  }
  return (
    <group>
      <PisoBD />
      {/* carriles de entrada y salida */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <mesh key={i} position={[0, 0.6 + i * 0.55, -0.2]}>
          <boxGeometry args={[18, 0.01, 0.01]} />
          <meshBasicMaterial color="#1d5a8a" transparent opacity={0.5 * on} />
        </mesh>
      ))}
      {/* torre de vidrio */}
      <mesh position={[0, 1.9, 0]}>
        <boxGeometry args={[2.4, 3.8, 2.4]} />
        <meshStandardMaterial color="#38c8ff" transparent opacity={0.08} emissive="#38c8ff" emissiveIntensity={0.15} depthWrite={false} />
      </mesh>
      <mesh position={[0, 3.8, 0]}>
        <boxGeometry args={[2.44, 0.04, 2.44]} />
        <meshBasicMaterial color={[0.4, 1.8, 2.8]} toneMapped={false} />
      </mesh>
      {/* las tablas dentro de la torre */}
      {brillo.map((b, i) => (
        <mesh key={i} position={[0, 0.6 + i * 0.55, 0]}>
          <boxGeometry args={[2.0, 0.1, 2.0]} />
          <meshStandardMaterial color="#0d1a30" emissive="#38c8ff" emissiveIntensity={0.15 + 2.5 * b} />
        </mesh>
      ))}
      <pointLight color="#38c8ff" intensity={6} distance={7} position={[0, 2, 2.2]} />
      {on > 0 && objetos}
    </group>
  );
};

/** Tabla de vidrio: `filas` × `cols` celdas; cabecera del color `col`; `luz[f]` (0–1) enciende una fila. */
export const TablaVidrio: React.FC<{ filas: number; cols: number; col: string; luz?: number[]; pos?: [number, number, number] }> = ({ filas, cols, col, luz = [], pos = [0, 0, 0] }) => {
  const w = 0.9, h = 0.42, g = 0.06;
  const c = new THREE.Color(col);
  return (
    <group position={pos}>
      {Array.from({ length: filas + 1 }).map((_, f) =>
        Array.from({ length: cols }).map((__, k) => {
          const cab = f === 0;
          const l = cab ? 0 : luz[f - 1] ?? 0;
          return (
            <mesh key={`${f}-${k}`} position={[(k - (cols - 1) / 2) * (w + g), (filas - f) * (h + g), 0]}>
              <boxGeometry args={[w, h, 0.12]} />
              <meshStandardMaterial
                color={cab ? col : "#0c1628"}
                emissive={cab ? col : l > 0 ? "#ffd166" : col}
                emissiveIntensity={cab ? 0.8 : 0.06 + 0.7 * l}
                transparent
                opacity={cab ? 0.95 : 0.75}
              />
            </mesh>
          );
        }),
      )}
      <pointLight color={c} intensity={2} distance={5} position={[0, filas * 0.3, 1.5]} />
    </group>
  );
};

/** Haz de luz recto entre dos puntos; `p` (0–1) cuánto se ha dibujado. */
export const Haz: React.FC<{ a: [number, number, number]; b: [number, number, number]; p: number; color?: [number, number, number] }> = ({ a, b, p, color = [2.4, 1.8, 0.5] }) => {
  if (p <= 0) return null;
  const va = new THREE.Vector3(...a);
  const vb = new THREE.Vector3(...b);
  const fin = va.clone().lerp(vb, p);
  const mid = va.clone().add(fin).multiplyScalar(0.5);
  const len = va.distanceTo(fin);
  const dir = fin.clone().sub(va).normalize();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 0, 0), dir);
  return (
    <mesh position={mid} quaternion={q}>
      <boxGeometry args={[len, 0.035, 0.035]} />
      <meshBasicMaterial color={color} toneMapped={false} />
    </mesh>
  );
};

// ───── Las 4 familias NoSQL, una estación cada 12 unidades en x ─────
export const ESTACION_X = [0, 12, 24, 36];
export const COLORES_NOSQL = ["#ffd166", "#3ddc84", "#c792ea", "#ff6b6b"];

/** Llave-valor: pared de 6 × 4 casilleros; cada 1 s llega una llave y abre un solo casillero. */
const Casilleros: React.FC<{ s: number }> = ({ s }) => {
  const cols = 6, filas = 4, w = 0.95, h = 0.75;
  const k = Math.floor(s);
  const t = fr(s);
  const orden = [9, 2, 17, 6, 21, 12, 3, 15, 0, 19, 8, 23, 5, 14];
  const actual = orden[k % orden.length];
  const ax = ((actual % cols) - (cols - 1) / 2) * w;
  const ay = 0.6 + Math.floor(actual / cols) * h;
  // la llave viaja 0–0.5 s, la puerta abre 0.5–0.65, cierra 0.85–1
  const abre = t < 0.5 ? 0 : t < 0.65 ? (t - 0.5) / 0.15 : t < 0.85 ? 1 : 1 - (t - 0.85) / 0.15;
  const col = COLORES_NOSQL[0];
  return (
    <group>
      {Array.from({ length: cols * filas }).map((_, i) => {
        const x = ((i % cols) - (cols - 1) / 2) * w;
        const y = 0.6 + Math.floor(i / cols) * h;
        const es = i === actual;
        return (
          <group key={i} position={[x, y, 0]}>
            <mesh position={[0, 0, -0.3]}>
              <boxGeometry args={[w - 0.06, h - 0.06, 0.6]} />
              <meshStandardMaterial color="#0d1424" emissive={col} emissiveIntensity={es ? 0.25 + 1.5 * abre : 0.1} metalness={0.5} roughness={0.4} />
            </mesh>
            {/* puerta con bisagra a la izquierda */}
            <group position={[-(w - 0.06) / 2, 0, 0.01]} rotation={[0, es ? -1.9 * suaveBD(abre) : 0, 0]}>
              <mesh position={[(w - 0.06) / 2, 0, 0]}>
                <boxGeometry args={[w - 0.08, h - 0.08, 0.04]} />
                <meshStandardMaterial color="#1a2438" emissive="#38c8ff" emissiveIntensity={0.12} metalness={0.7} roughness={0.3} />
              </mesh>
            </group>
          </group>
        );
      })}
      {/* la llave que llega */}
      {t < 0.55 && (
        <mesh position={[ax * (t / 0.5), ay + (1 - t / 0.5) * 0.6, 4 - 4 * (t / 0.5)]}>
          <boxGeometry args={[0.22, 0.22, 0.22]} />
          <meshBasicMaterial color={[2.4, 1.8, 0.4]} toneMapped={false} />
        </mesh>
      )}
      <pointLight color={col} intensity={5 * abre} distance={3} position={[ax, ay, 0.8]} />
    </group>
  );
};
const suaveBD = (t: number) => t * t * (3 - 2 * t);

/** Documentos: 5 carpetas; cada 2 s una sube, se abre y deja ver sus hojas. */
const Carpetas: React.FC<{ s: number }> = ({ s }) => {
  const k = Math.floor(s / 2) % 5;
  const t = fr(s / 2);
  const sube = t < 0.25 ? suaveBD(t / 0.25) : t < 0.8 ? 1 : 1 - suaveBD((t - 0.8) / 0.2);
  const col = COLORES_NOSQL[1];
  return (
    <group>
      <mesh position={[0, 0.15, 0]}>
        <boxGeometry args={[5.2, 0.3, 1.6]} />
        <meshStandardMaterial color="#121a2c" metalness={0.6} roughness={0.35} />
      </mesh>
      {[0, 1, 2, 3, 4].map((i) => {
        const es = i === k;
        const y = 1.1 + (es ? 1.2 * sube : 0);
        return (
          <group key={i} position={[(i - 2) * 1.0, y, 0]} rotation={[es ? -0.5 * sube : 0, 0, 0]}>
            {/* tapa trasera y delantera de la carpeta */}
            <mesh position={[0, 0, -0.05]}>
              <boxGeometry args={[0.85, 1.4, 0.03]} />
              <meshStandardMaterial color="#163a2a" emissive={col} emissiveIntensity={es ? 0.3 + 0.8 * sube : 0.08} />
            </mesh>
            <group position={[0, -0.7, 0.05]} rotation={[es ? 0.9 * sube : 0, 0, 0]}>
              <mesh position={[0, 0.65, 0]}>
                <boxGeometry args={[0.85, 1.3, 0.03]} />
                <meshStandardMaterial color="#1d4a35" emissive={col} emissiveIntensity={es ? 0.2 + 0.5 * sube : 0.06} />
              </mesh>
            </group>
            {/* hojas: un documento completo adentro */}
            {[0, 1, 2].map((h) => (
              <mesh key={h} position={[0, 0.05 + (es ? 0.15 * h * sube : 0), 0.0]}>
                <boxGeometry args={[0.72, 1.2, 0.01]} />
                <meshBasicMaterial color={es ? [1.4, 1.6, 1.5] : [0.4, 0.45, 0.45]} toneMapped={false} />
              </mesh>
            ))}
          </group>
        );
      })}
      <pointLight color={col} intensity={4 * sube} distance={4} position={[(k - 2) * 1.0, 2.6, 1.2]} />
    </group>
  );
};

/** Columnas anchas: 6 filas de distinto largo, en dos familias; cada 0.5 s se escribe una celda nueva al final de una fila. */
const ColumnasAnchas: React.FC<{ s: number }> = ({ s }) => {
  const largos = [9, 5, 11, 7, 10, 6];
  const k = Math.floor(s / 0.5);
  const fila = (k * 5) % 6;
  const t = fr(s / 0.5);
  return (
    <group>
      {largos.map((L, f) => (
        <group key={f} position={[-3.2, 0.5 + f * 0.55, 0]}>
          {Array.from({ length: L }).map((_, c) => {
            const fam = c < 4 ? 0 : 1;
            const nueva = f === fila && c === L - 1;
            const col = fam === 0 ? "#38c8ff" : COLORES_NOSQL[2];
            return (
              <mesh key={c} position={[c * 0.62, 0, 0]} scale={nueva ? [suaveBD(clamp01(t * 3)), 1, 1] : 1}>
                <boxGeometry args={[0.55, 0.4, 0.4]} />
                <meshStandardMaterial color="#0d1424" emissive={nueva ? "#ffffff" : col} emissiveIntensity={nueva ? 2.5 * (1 - t) + 0.3 : 0.35} />
              </mesh>
            );
          })}
        </group>
      ))}
      {/* separador de familias */}
      <mesh position={[-3.2 + 3.5 * 0.62 + 0.0, 2.0, 0]}>
        <boxGeometry args={[0.03, 3.6, 0.6]} />
        <meshBasicMaterial color={[1.2, 1.2, 1.4]} toneMapped={false} />
      </mesh>
    </group>
  );
};

/** Grafo: 14 personas unidas por «sigue a»; un pulso salta de amigo en amigo, un salto por segundo. */
const Grafo: React.FC<{ s: number }> = ({ s }) => {
  const { nodos, aristas, camino } = useMemo(() => {
    const r = azar(7);
    const nodos: THREE.Vector3[] = [];
    for (let i = 0; i < 14; i++) {
      const a = r() * Math.PI * 2;
      const rad = 0.9 + r() * 2.0;
      nodos.push(new THREE.Vector3(Math.cos(a) * rad, 1.0 + r() * 2.6, Math.sin(a) * rad * 0.6));
    }
    const aristas: [number, number][] = [];
    nodos.forEach((p, i) => {
      const cerca = nodos
        .map((q, j) => [j, p.distanceTo(q)] as [number, number])
        .filter(([j]) => j !== i)
        .sort((x, y) => x[1] - y[1])
        .slice(0, 2);
      cerca.forEach(([j]) => {
        if (!aristas.some(([a, b]) => (a === i && b === j) || (a === j && b === i))) aristas.push([i, j]);
      });
    });
    // camino fijo: recorrido en anchura desde el nodo 0 (amigos, luego amigos de amigos)
    const vec = (i: number) => aristas.filter(([a, b]) => a === i || b === i).map(([a, b]) => (a === i ? b : a));
    const camino = [0];
    let actual = 0;
    const vistos = new Set([0]);
    for (let n = 0; n < 12; n++) {
      const sig = vec(actual).find((j) => !vistos.has(j)) ?? vec(actual)[0];
      vistos.add(sig);
      camino.push(sig);
      actual = sig;
    }
    return { nodos, aristas, camino };
  }, []);
  const h = Math.floor(s) % (camino.length - 1);
  const t = fr(s);
  const a = nodos[camino[h]];
  const b = nodos[camino[h + 1]];
  const pos = a.clone().lerp(b, suaveBD(clamp01(t / 0.7)));
  const visitados = new Set(camino.slice(0, h + 1));
  const col = COLORES_NOSQL[3];
  return (
    <group>
      {aristas.map(([i, j], n) => (
        <Haz key={n} a={nodos[i].toArray() as [number, number, number]} b={nodos[j].toArray() as [number, number, number]} p={1} color={[0.25, 0.35, 0.55]} />
      ))}
      {nodos.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.2, 20, 14]} />
          <meshStandardMaterial color="#1a1020" emissive={col} emissiveIntensity={visitados.has(i) ? 1.4 : 0.15} />
        </mesh>
      ))}
      <mesh position={pos}>
        <sphereGeometry args={[0.13, 16, 12]} />
        <meshBasicMaterial color={[3, 1.4, 1.2]} toneMapped={false} />
      </mesh>
      <pointLight color={col} intensity={4} distance={3} position={pos} />
    </group>
  );
};

/** Las cuatro estaciones NoSQL sobre el piso, cada una con su ciclo; `on[i]` las enciende. */
export const FamiliasNoSQL: React.FC<{ s: number; on: number[] }> = ({ s, on }) => {
  const piezas = [Casilleros, Carpetas, ColumnasAnchas, Grafo];
  return (
    <group>
      <PisoBD tam={120} />
      {piezas.map((P, i) => (
        <group key={i} position={[ESTACION_X[i], 0, 0]} scale={0.001 + 0.999 * suaveBD(clamp01(on[i] ?? 0))}>
          <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[3.6, 3.75, 64]} />
            <meshBasicMaterial color={new THREE.Color(COLORES_NOSQL[i]).multiplyScalar(1.5)} toneMapped={false} />
          </mesh>
          <P s={s} />
        </group>
      ))}
    </group>
  );
};

// ───────────────────────── Big Data #5 · sistemas distribuidos y HDFS ─────────────────────────

const texturasEtiqueta = new Map<string, THREE.CanvasTexture>();
/** Textura con un texto (canvas, sin imágenes externas), cacheada por texto y color. */
const texEtiqueta = (texto: string, color: string) => {
  const clave = `${texto}|${color}`;
  const t0 = texturasEtiqueta.get(clave);
  if (t0) return t0;
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 128;
  const g = c.getContext("2d")!;
  g.fillStyle = color;
  // el texto largo se achica hasta caber en el lienzo (antes se recortaba por los lados)
  let px = 84;
  g.font = `bold ${px}px monospace`;
  while (px > 30 && g.measureText(texto).width > 490) {
    px -= 4;
    g.font = `bold ${px}px monospace`;
  }
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(texto, 256, 68);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  texturasEtiqueta.set(clave, t);
  return t;
};

/** Letrero plano con texto, mirando a +z. `ancho` en unidades de escena (alto = ancho / 4). */
export const Letrero: React.FC<{ texto: string; color?: string; pos: [number, number, number]; ancho?: number; opacidad?: number }> = ({ texto, color = "#dfe6ff", pos, ancho = 2, opacidad = 1 }) => (
  <mesh position={pos}>
    <planeGeometry args={[ancho, ancho / 4]} />
    <meshBasicMaterial map={texEtiqueta(texto, color)} transparent opacity={opacidad} depthWrite={false} toneMapped={false} />
  </mesh>
);

/** Secuencia fija (no al azar en cada cuadro) de índices 0..n-1, barajados una sola vez con semilla. */
const barajar = (n: number, semilla: number) => {
  const r = azar(semilla);
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/**
 * Pasillo de centro de datos (gancho del #5): dos filas de racks.
 * Ciclo fijo: cada 1 s falla un servidor (destello rojo, luego apagado) y a los 4 s lo reemplazan (vuelve cian).
 * Latido: todos los LED vivos destellan juntos cada 3 s. En `tRack` cae un rack completo y se queda apagado.
 */
export const PasilloRacks: React.FC<{ s: number; tRack?: number; desde?: number }> = ({ s, tRack = Infinity, desde = 0.5 }) => {
  const porLado = 14, srv = 6, paso = 1.7;
  const total = porLado * 2 * srv;
  const orden = useMemo(() => barajar(total, 51), [total]);
  const RACK_CAIDO = 4; // rack 4 del lado izquierdo
  const estado = new Array<number>(total).fill(0); // 0 vivo, >0 destello rojo (1→0), -1 apagado
  const kMax = Math.floor(s - desde);
  for (let k = Math.max(0, kMax - 4); k <= kMax; k++) {
    const a = s - desde - k;
    if (a < 0 || a >= 4) continue;
    const id = orden[k % total];
    estado[id] = a < 0.6 ? 1 - a / 0.6 + 0.001 : -1;
  }
  const late = pulso(((s % 3) + 3) % 3, 0.25);
  const aRack = s - tRack;
  const racks: React.ReactNode[] = [];
  for (let lado = 0; lado < 2; lado++) {
    const x = lado === 0 ? -2.3 : 2.3;
    for (let r = 0; r < porLado; r++) {
      const z = -r * paso;
      const caido = lado === 0 && r === RACK_CAIDO && aRack >= 0;
      racks.push(
        <group key={`${lado}-${r}`} position={[x, 0, z]} rotation={[0, lado === 0 ? Math.PI / 2 : -Math.PI / 2, 0]}>
          <mesh position={[0, 1.55, 0]}>
            <boxGeometry args={[1.5, 3.1, 1.1]} />
            <meshStandardMaterial color="#0a1222" roughness={0.6} metalness={0.5} />
          </mesh>
          {Array.from({ length: srv }).map((_, i) => {
            const id = (lado * porLado + r) * srv + i;
            let e = estado[id];
            if (caido) e = aRack < 0.8 ? 1 - aRack / 0.8 + 0.001 : -1;
            const rojo = e > 0;
            const apagado = e < 0;
            const col: [number, number, number] = rojo ? [3 * e + 0.4, 0.15, 0.1] : apagado ? [0.02, 0.03, 0.05] : [0.25 + 1.2 * late, 1.2 + 1.4 * late, 2.0 + 1.2 * late];
            return (
              <group key={i} position={[0, 0.35 + i * 0.47, 0.56]}>
                <mesh>
                  <boxGeometry args={[1.32, 0.36, 0.02]} />
                  <meshStandardMaterial color="#111b30" emissive={rojo ? "#ff3b30" : "#0b2a4a"} emissiveIntensity={rojo ? 0.8 * e : apagado ? 0 : 0.35} />
                </mesh>
                <mesh position={[0.48, 0, 0.02]}>
                  <boxGeometry args={[0.22, 0.06, 0.02]} />
                  <meshBasicMaterial color={col} toneMapped={false} />
                </mesh>
              </group>
            );
          })}
        </group>,
      );
    }
  }
  return (
    <group>
      <PisoBD />
      {racks}
      {/* luces del techo, a lo largo del pasillo */}
      {[0, -6, -12, -18].map((z) => (
        <pointLight key={z} color="#7fc8ff" intensity={5} distance={9} position={[0, 3.6, z]} />
      ))}
      {aRack >= 0 && aRack < 1.5 && <pointLight color="#ff3b30" intensity={12 * (1 - aRack / 1.5)} distance={6} position={[-1.2, 1.6, -RACK_CAIDO * paso]} />}
    </group>
  );
};

// ───── Clúster HDFS: NameNode + 2 racks de 4 DataNodes ─────
export const COLORES_BLOQUE = ["#38c8ff", "#ffd166", "#3ddc84", "#c792ea", "#ff6b6b", "#ff9f43", "#4dd0e1", "#f78fb3"];
export const RACK_X = [-1.5, 2.5];
const SRV_Y = [0.55, 1.3, 2.05, 2.8];
/** Nodo n: 0–3 rack 1, 4–7 rack 2 (de abajo arriba). Nombre «rack-servidor». */
export const nombreNodo = (n: number) => `${Math.floor(n / 4) + 1}-${(n % 4) + 1}`;
/** Réplicas de cada bloque: [primera, y dos en el otro rack]. Cada nodo queda con exactamente 3 bloques. */
export const REPLICAS: [number, number, number][] = [
  [0, 5, 6], [4, 1, 2], [1, 6, 7], [5, 2, 3], [2, 7, 4], [6, 3, 0], [3, 4, 5], [7, 0, 1],
];
/** Nodo que muere en la escena de la falla, y a dónde va la copia nueva de cada bloque que tenía. */
export const NODO_CAE = 5;
export const RECOPIA: [number, number, number][] = [
  // [bloque, nodo origen (que aún lo tiene), nodo destino]
  [0, 0, 7],
  [3, 2, 4],
  [6, 3, 6],
];
export const NAMENODE: [number, number, number] = [-6.2, 1.2, 0.4];
export const CLIENTE: [number, number, number] = [7.2, 0.9, 2.2];
const ARCHIVO: [number, number, number] = [1.0, 4.9, 1.2];

const frenteNodo = (n: number): [number, number, number] => [RACK_X[Math.floor(n / 4)], SRV_Y[n % 4], 0.62];
const ranura = (n: number, j: number): [number, number, number] => [RACK_X[Math.floor(n / 4)] - 0.8 + j * 0.42, SRV_Y[n % 4], 0.64];
const lerp3 = (a: number[], b: number[], t: number, arco = 0): [number, number, number] => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t + arco * Math.sin(Math.PI * t),
  a[2] + (b[2] - a[2]) * t,
];

export type TiemposHDFS = {
  corte?: number; // el archivo aparece y se corta en 8 bloques
  envio?: number; // bloque k sale en envio + k·0.5 s; vuela 0.7 s; sus 2 copias viajan 0.5 s
  rackCae?: number; // el rack 2 se apaga 3.5 s
  lee?: number; // lectura: el cliente pregunta al NameNode y lee de 3 DataNodes a la vez (ciclo de 1 s)
  latido?: boolean; // latidos cada 3 s de todos los DataNodes vivos
  muere?: number; // el nodo NODO_CAE deja de latir
  marca?: number; // el NameNode lo da por muerto
  recopia?: number; // copia nueva k en recopia + k·1 s (viaje 0.8 s)
};

export const ClusterHDFS: React.FC<{ s: number; t: TiemposHDFS }> = ({ s, t }) => {
  const { corte = Infinity, envio = Infinity, rackCae = Infinity, lee = Infinity, latido = false, muere = Infinity, marca = Infinity, recopia = Infinity } = t;
  const T_BLOQUE = 0.5, VUELO = 0.7, COPIA = 0.5;
  const objetos: React.ReactNode[] = [];
  // contenido de cada nodo: lista de [bloque, brillo de llegada]
  const contenido: [number, number][][] = Array.from({ length: 8 }, () => []);
  const aRack = s - rackCae;
  const rack2Caido = aRack >= 0 && aRack < 3.5;
  const muerto = s >= muere;
  const marcado = s >= marca;

  // archivo y corte
  const aCorte = s - corte;
  for (let k = 0; k < 8; k++) {
    const salida = envio + k * T_BLOQUE;
    const a = s - salida;
    const col = new THREE.Color(COLORES_BLOQUE[k]);
    const sep = suaveBD(clamp01(aCorte / 0.8));
    const enArchivo: [number, number, number] = [ARCHIVO[0] + (k - 3.5) * (0.5 + 0.18 * sep), ARCHIVO[1], ARCHIVO[2]];
    if (aCorte >= 0 && a < 0) {
      objetos.push(
        <mesh key={`a${k}`} position={enArchivo}>
          <boxGeometry args={[0.5, 0.4, 0.3]} />
          <meshStandardMaterial color={col} emissive={col} emissiveIntensity={0.6} />
        </mesh>,
      );
    }
    if (a >= 0 && a < VUELO) {
      const p = suaveBD(a / VUELO);
      objetos.push(
        <mesh key={`v${k}`} position={lerp3(enArchivo, ranura(REPLICAS[k][0], 0), p, 0.6)}>
          <boxGeometry args={[0.36, 0.28, 0.2]} />
          <meshBasicMaterial color={[col.r * 2.2, col.g * 2.2, col.b * 2.2]} toneMapped={false} />
        </mesh>,
      );
    }
    // réplicas en orden: primera al aterrizar; las otras 2 tras viajar COPIA s
    REPLICAS[k].forEach((n, j) => {
      const llega = salida + VUELO + (j === 0 ? 0 : COPIA);
      if (s >= llega) contenido[n].push([k, pulso(s - llega, 0.25)]);
      if (j > 0) {
        const aa = s - (salida + VUELO);
        if (aa >= 0 && aa < COPIA) objetos.push(<Haz key={`h${k}-${j}`} a={frenteNodo(REPLICAS[k][0])} b={frenteNodo(n)} p={suaveBD(aa / COPIA)} color={[col.r * 2.4, col.g * 2.4, col.b * 2.4]} />);
      }
    });
  }
  // copias nuevas tras la falla
  RECOPIA.forEach(([b, src, dst], k) => {
    const a = s - (recopia + k);
    const col = new THREE.Color(COLORES_BLOQUE[b]);
    if (a >= 0 && a < 0.8) {
      objetos.push(<Haz key={`r${k}`} a={frenteNodo(src)} b={frenteNodo(dst)} p={suaveBD(a / 0.8)} color={[col.r * 2.4, col.g * 2.4, col.b * 2.4]} />);
      objetos.push(
        <mesh key={`rv${k}`} position={lerp3(frenteNodo(src), frenteNodo(dst), suaveBD(a / 0.8), 0.4)}>
          <boxGeometry args={[0.3, 0.24, 0.18]} />
          <meshBasicMaterial color={[col.r * 2.2, col.g * 2.2, col.b * 2.2]} toneMapped={false} />
        </mesh>,
      );
    }
    if (a >= 0.8) contenido[dst].push([b, pulso(a - 0.8, 0.25)]);
  });
  // bloques con solo 2 copias (ámbar) entre la marca y su copia nueva
  const faltaCopia = (b: number) => {
    const k = RECOPIA.findIndex(([bb]) => bb === b);
    return k >= 0 && marcado && s < recopia + k + 0.8;
  };

  // lectura: cada 1 s, 3 bloques distintos llegan a la vez al cliente desde su primera réplica
  const aLee = s - lee;
  if (aLee >= 0) {
    objetos.push(<Haz key="pregunta" a={CLIENTE} b={NAMENODE} p={clamp01(aLee / 0.5)} color={[2.2, 1.7, 0.6]} />);
    if (aLee >= 0.6) {
      const c = Math.floor(aLee - 0.6);
      const p = fr(aLee - 0.6);
      for (let j = 0; j < 3; j++) {
        const b = (c * 3 + j) % 8;
        const col = new THREE.Color(COLORES_BLOQUE[b]);
        objetos.push(
          <mesh key={`l${j}`} position={lerp3(frenteNodo(REPLICAS[b][0]), CLIENTE, suaveBD(p), 0.5)}>
            <boxGeometry args={[0.3, 0.24, 0.18]} />
            <meshBasicMaterial color={[col.r * 2.4, col.g * 2.4, col.b * 2.4]} toneMapped={false} />
          </mesh>,
        );
      }
    }
  }

  // latidos: cada 3 s una esfera de cada DataNode vivo viaja 1 s al NameNode
  if (latido) {
    const kMax = Math.floor(s / 3);
    for (let k = Math.max(0, kMax - 1); k <= kMax; k++) {
      const a = s - k * 3;
      if (a < 0 || a >= 1) continue;
      for (let n = 0; n < 8; n++) {
        if (n === NODO_CAE && k * 3 >= muere) continue;
        objetos.push(
          <mesh key={`b${k}-${n}`} position={lerp3(frenteNodo(n), [NAMENODE[0] + 0.9, NAMENODE[1] + 0.4, NAMENODE[2]], suaveBD(a), 0.8)}>
            <sphereGeometry args={[0.08, 12, 12]} />
            <meshBasicMaterial color={[0.4, 2.0, 2.8]} toneMapped={false} />
          </mesh>,
        );
      }
    }
  }
  const llegaLatido = latido ? pulso(((s - 1) % 3 + 3) % 3, 0.3) : 0;
  const alarma = marcado ? pulso(s - marca, 0.6) : 0;

  return (
    <group>
      <PisoBD />
      {/* racks */}
      {RACK_X.map((x, r) => (
        <group key={r}>
          <mesh position={[x, 1.7, -0.05]}>
            <boxGeometry args={[2.6, 3.4, 1.3]} />
            <meshStandardMaterial color="#0a1222" roughness={0.6} metalness={0.5} transparent opacity={0.9} />
          </mesh>
          <Letrero texto={`RACK ${r + 1}`} color={r === 1 && rack2Caido ? "#ff6b6b" : "#7fd8ff"} pos={[x, 3.75, 0.6]} ancho={1.8} />
        </group>
      ))}
      {/* DataNodes */}
      {Array.from({ length: 8 }).map((_, n) => {
        const caido = (n >= 4 && rack2Caido) || (n === NODO_CAE && muerto);
        const rojo = n === NODO_CAE && muerto ? 1 : n >= 4 && rack2Caido ? Math.max(0.2, 1 - aRack / 0.8) : 0;
        const [x, y] = frenteNodo(n);
        return (
          <group key={n}>
            <mesh position={[x, y, 0.3]}>
              <boxGeometry args={[2.3, 0.55, 0.6]} />
              <meshStandardMaterial color="#111b30" emissive={rojo > 0 ? "#ff3b30" : "#0b2a4a"} emissiveIntensity={rojo > 0 ? 0.6 * rojo : 0.4} />
            </mesh>
            <Letrero texto={nombreNodo(n)} color={caido ? "#ff6b6b" : "#9fb4d8"} pos={[x - 1.55, y, 0.62]} ancho={0.9} />
            <mesh position={[x + 0.95, y, 0.63]}>
              <boxGeometry args={[0.16, 0.08, 0.02]} />
              <meshBasicMaterial color={caido ? [1.6, 0.1, 0.05] : [0.3 + 1.5 * llegaLatido, 1.4 + 1.2 * llegaLatido, 2.2]} toneMapped={false} />
            </mesh>
            {contenido[n].map(([b, brillo], j) => {
              const col = new THREE.Color(COLORES_BLOQUE[b]);
              const apagado = caido;
              const ambar = !apagado && faltaCopia(b);
              const m = apagado ? 0.12 : 1 + 1.5 * brillo;
              return (
                <mesh key={j} position={ranura(n, j)}>
                  <boxGeometry args={[0.36, 0.28, 0.04]} />
                  <meshBasicMaterial color={ambar ? [2.4, 1.2, 0.1] : [col.r * m, col.g * m, col.b * m]} toneMapped={false} />
                </mesh>
              );
            })}
          </group>
        );
      })}
      {/* NameNode */}
      <group position={NAMENODE}>
        <mesh>
          <boxGeometry args={[1.8, 2.4, 1.5]} />
          <meshStandardMaterial color="#2a1f08" emissive={alarma > 0.05 ? "#ff3b30" : "#ffb020"} emissiveIntensity={alarma > 0.05 ? 0.4 + alarma : 0.35 + 0.5 * llegaLatido} metalness={0.6} roughness={0.35} />
        </mesh>
        {[-0.6, -0.2, 0.2, 0.6].map((y) => (
          <mesh key={y} position={[0, y, 0.76]}>
            <boxGeometry args={[1.4, 0.12, 0.02]} />
            <meshBasicMaterial color={[2.4, 1.7, 0.4]} toneMapped={false} />
          </mesh>
        ))}
        <Letrero texto="NameNode" color="#ffd166" pos={[0, 1.6, 0.4]} ancho={2.2} />
        <pointLight color="#ffb020" intensity={4} distance={5} position={[0, 0.5, 1.6]} />
      </group>
      {/* cliente (solo en la lectura) */}
      {aLee >= 0 && (
        <group position={CLIENTE}>
          <mesh>
            <boxGeometry args={[1.2, 0.8, 0.12]} />
            <meshStandardMaterial color="#0d1a30" emissive="#38c8ff" emissiveIntensity={0.5} />
          </mesh>
          <Letrero texto="cliente" color="#7fd8ff" pos={[0, 0.75, 0]} ancho={1.6} />
        </group>
      )}
      <pointLight color="#7fc8ff" intensity={8} distance={12} position={[0.5, 4.5, 4]} />
      {objetos}
    </group>
  );
};

/**
 * Fila de racks que crece hacia los lados (almacenamiento escalable).
 * `n` racks visibles (fraccionario: el último entra subiendo). Cada 0.5 s se escribe un bloque
 * en un servidor (secuencia fija) y su LED destella.
 */
export const FilaRacks: React.FC<{ s: number; n: number; max?: number }> = ({ s, n, max = 12 }) => {
  const orden = useMemo(() => barajar(max * 4, 77), [max]);
  const k = Math.floor(s / 0.5);
  const visibles = Math.max(1, Math.ceil(n));
  // servidor que recibe el bloque k: el k-ésimo de la secuencia que esté entre los racks visibles
  const destellos = new Map<number, number>();
  for (let j = Math.max(0, k - 2); j <= k; j++) {
    let id = orden[j % orden.length];
    if (Math.floor(id / 4) >= visibles) id = id % (visibles * 4);
    destellos.set(id, Math.max(destellos.get(id) ?? 0, pulso(s - j * 0.5, 0.25)));
  }
  return (
    <group>
      <PisoBD tam={120} />
      {Array.from({ length: visibles }).map((_, r) => {
        const sube = clamp01(n - r);
        const x = (r - (max - 1) / 2) * 3;
        return (
          <group key={r} position={[x, (sube - 1) * 3.6, 0]}>
            <mesh position={[0, 1.7, -0.05]}>
              <boxGeometry args={[2.6, 3.4, 1.3]} />
              <meshStandardMaterial color="#0a1222" roughness={0.6} metalness={0.5} />
            </mesh>
            {SRV_Y.map((y, i) => {
              const d = destellos.get(r * 4 + i) ?? 0;
              return (
                <group key={i}>
                  <mesh position={[0, y, 0.3]}>
                    <boxGeometry args={[2.3, 0.55, 0.6]} />
                    <meshStandardMaterial color="#111b30" emissive="#0b2a4a" emissiveIntensity={0.4} />
                  </mesh>
                  <mesh position={[0.95, y, 0.63]}>
                    <boxGeometry args={[0.16, 0.08, 0.02]} />
                    <meshBasicMaterial color={[0.3 + 2 * d, 1.4 + 1.4 * d, 2.2 + d]} toneMapped={false} />
                  </mesh>
                  <mesh position={[-0.35, y, 0.63]}>
                    <boxGeometry args={[1.0, 0.2, 0.02]} />
                    <meshBasicMaterial color={[0.1 + 0.8 * d, 0.4 + 1.2 * d, 0.7 + 1.6 * d]} toneMapped={false} />
                  </mesh>
                </group>
              );
            })}
          </group>
        );
      })}
      <pointLight color="#7fc8ff" intensity={10} distance={30} position={[0, 6, 8]} />
    </group>
  );
};

// ═════════════ Big Data #6 · MapReduce y Spark ═════════════

/**
 * Gancho del #6: un solo disco que gira a ritmo constante y lee lentísimo; en `tGranja` aparece detrás una planta de
 * 20 × 10 servidores (fila por fila, de adelante hacia atrás). Todos leen a la vez: su barra se llena en ciclos de 1 s,
 * juntos, y su LED destella al completar cada ciclo.
 */
export const GranjaLectura: React.FC<{ s: number; tGranja: number }> = ({ s, tGranja }) => {
  const giro = s * 2 * Math.PI * 1.5; // 1.5 vueltas por segundo, siempre igual
  const pLectura = Math.min(1, s / 4000); // 6 años no caben en el video: la barra apenas se mueve
  const a = s - tGranja;
  const ciclo = fr(Math.max(0, a));
  const late = a >= 0 ? pulso(ciclo, 0.12) : 0;
  const COLS = 20, FILAS = 10;
  const racks: React.ReactNode[] = [];
  if (a >= 0) {
    for (let f = 0; f < FILAS; f++) {
      const sube = clamp01((a - f * 0.08) / 0.4);
      if (sube <= 0) continue;
      for (let c = 0; c < COLS; c++) {
        const x = (c - (COLS - 1) / 2) * 1.5;
        const z = -4 - f * 1.8;
        racks.push(
          <group key={`${f}-${c}`} position={[x, (sube - 1) * 2, z]}>
            <mesh position={[0, 0.8, 0]}>
              <boxGeometry args={[1.1, 1.6, 0.9]} />
              <meshStandardMaterial color="#0a1222" roughness={0.6} metalness={0.5} />
            </mesh>
            <mesh position={[-0.05 - 0.4 * (1 - ciclo), 1.2, 0.46]} scale={[Math.max(0.001, ciclo), 1, 1]}>
              <boxGeometry args={[0.8, 0.1, 0.02]} />
              <meshBasicMaterial color={[0.2, 1.1, 2.0]} toneMapped={false} />
            </mesh>
            <mesh position={[0.42, 1.2, 0.46]}>
              <boxGeometry args={[0.1, 0.1, 0.02]} />
              <meshBasicMaterial color={[0.3 + 2.5 * late, 1.2 + 1.5 * late, 0.5 + late]} toneMapped={false} />
            </mesh>
          </group>,
        );
      }
    }
  }
  return (
    <group>
      <PisoBD tam={120} />
      {/* el disco solitario */}
      <group position={[0, 0, 0]}>
        <mesh position={[0, 0.25, 0]}>
          <boxGeometry args={[4.0, 0.5, 3.0]} />
          <meshStandardMaterial color="#0d1626" roughness={0.4} metalness={0.7} />
        </mesh>
        <group position={[-0.4, 0.53, 0]} rotation={[0, giro, 0]}>
          <mesh>
            <cylinderGeometry args={[1.25, 1.25, 0.04, 64]} />
            <meshStandardMaterial color="#9fb3c8" roughness={0.15} metalness={1} />
          </mesh>
          <mesh position={[0.7, 0.03, 0]}>
            <boxGeometry args={[0.5, 0.01, 0.04]} />
            <meshBasicMaterial color={[0.6, 0.9, 1.4]} toneMapped={false} />
          </mesh>
        </group>
        <mesh position={[-0.4, 0.58, 0]}>
          <cylinderGeometry args={[0.18, 0.18, 0.08, 24]} />
          <meshStandardMaterial color="#3a4a60" metalness={0.8} />
        </mesh>
        {/* brazo lector */}
        <mesh position={[0.95, 0.62, 0.55]} rotation={[0, 0.6, 0]}>
          <boxGeometry args={[1.5, 0.06, 0.12]} />
          <meshStandardMaterial color="#c8d4e4" metalness={0.9} roughness={0.3} />
        </mesh>
        {/* barra de lectura en el frente del disco */}
        <mesh position={[0, 0.25, 1.52]}>
          <boxGeometry args={[3.4, 0.14, 0.02]} />
          <meshBasicMaterial color={[0.05, 0.08, 0.14]} />
        </mesh>
        <mesh position={[-1.7 + 1.7 * Math.max(0.004, pLectura), 0.25, 1.54]} scale={[Math.max(0.004, pLectura), 1, 1]}>
          <boxGeometry args={[3.4, 0.14, 0.02]} />
          <meshBasicMaterial color={[2.4, 1.6, 0.3]} toneMapped={false} />
        </mesh>
        <pointLight color="#9fd0ff" intensity={6} distance={6} position={[0, 2.5, 1.5]} />
      </group>
      {racks}
      {a >= 0 && <pointLight color="#7fc8ff" intensity={14} distance={40} position={[0, 8, -10]} />}
    </group>
  );
};

// ───── Cadena de MapReduce: 3 servidores map → shuffle → 3 reducers ─────
export const PALABRAS_MR = ["big", "data", "nube"];
export const COLORES_MR = ["#38c8ff", "#ffd166", "#c792ea"];
/** Texto de cada bloque (índices de PALABRAS_MR): «big data big», «data nube data», «big nube data». */
export const BLOQUES_MR = [
  [0, 1, 0],
  [1, 2, 1],
  [0, 2, 1],
];
const MAP_X = -6.2;
const RED_X = 5.6;
const FILA_Y = [3.7, 2.2, 0.7];
const LADO_CUBO = 0.42;
// orden de salida en el shuffle: primero el 1.er par de cada servidor, luego el 2.º, luego el 3.º
const ORDEN_SHUFFLE = [0, 1, 2].flatMap((k) => [0, 1, 2].map((i) => [i, k] as const));
const PUESTO_RED = (() => {
  const vistos = [0, 0, 0];
  const p = new Map<string, number>();
  for (const [i, k] of ORDEN_SHUFFLE) {
    const w = BLOQUES_MR[i][k];
    p.set(`${i}-${k}`, vistos[w]++);
  }
  return p;
})();

export type TiemposMR = {
  mapa: number;
  shuffle: number;
  reduce: number;
  codigo?: number;
  /** Modo Spark: el trabajo se repite cada `periodo` s y los pares viajan por una banda de memoria. */
  memoria?: { inicio: number; periodo: number };
  falla?: number; // el servidor map 2 (B2) cae
  receta?: number; // aparece su receta encima
  rehace?: number; // otro servidor rehace sus pares
};

const Servidor: React.FC<{ pos: [number, number, number]; texto: string; color: string; brillo: number; rojo?: number; apagado?: boolean }> = ({ pos, texto, color, brillo, rojo = 0, apagado }) => (
  <group position={pos}>
    <mesh>
      <boxGeometry args={[2.3, 1.0, 1.3]} />
      <meshStandardMaterial color="#0d1626" roughness={0.5} metalness={0.6} emissive={rojo > 0 ? "#ff3b30" : "#0b2a4a"} emissiveIntensity={rojo > 0 ? rojo : apagado ? 0 : 0.3 + brillo} />
    </mesh>
    <Letrero texto={texto} color={apagado ? "#5a2a30" : color} pos={[0, 0.05, 0.66]} ancho={2.1} />
    <mesh position={[1.0, -0.36, 0.66]}>
      <boxGeometry args={[0.12, 0.08, 0.02]} />
      <meshBasicMaterial color={apagado ? [0.8, 0.05, 0.05] : [0.3 + 2 * brillo, 1.3 + 1.5 * brillo, 0.6 + brillo]} toneMapped={false} />
    </mesh>
  </group>
);

export const CadenaMapReduce: React.FC<{ s: number; t: TiemposMR }> = ({ s, t }) => {
  // en modo memoria el trabajo se repite: todo se calcula con el tiempo dentro del ciclo actual
  let base = 0;
  let ciclo = 0;
  if (t.memoria && s >= t.memoria.inicio) {
    ciclo = Math.floor((s - t.memoria.inicio) / t.memoria.periodo);
    base = t.memoria.inicio + ciclo * t.memoria.periodo;
  }
  const u = t.memoria && s >= t.memoria.inicio ? s - base : s;
  const T = t.memoria && s >= t.memoria.inicio ? { mapa: 0, shuffle: 1.6, reduce: 3.1 } : t;
  const caido = t.falla !== undefined && s >= t.falla; // el servidor de B2 no vuelve
  const aFalla = t.falla !== undefined ? s - t.falla : -1;
  const cubos: React.ReactNode[] = [];
  const llegadas = [0, 0, 0];
  const brilloMap = [0, 0, 0];
  const brilloRed = [0, 0, 0];
  for (let i = 0; i < 3; i++) {
    // pares del servidor caído: se pierden al caer; tras la receta, otro servidor (B3, fila 3) los vuelve a sacar
    for (let k = 0; k < 3; k++) {
      const w = BLOQUES_MR[i][k];
      let tSale = T.mapa + k * 0.5;
      let origen: [number, number, number] = [MAP_X + 1.15, FILA_Y[i], 0.2];
      let quien = i; // servidor que saca el par (se enciende al sacarlo)
      const fila = FILA_Y[i];
      if (i === 1 && t.falla !== undefined && s >= t.falla) {
        // B2 se perdió con su servidor: hasta `rehace` no hay pares; después los saca el servidor de abajo (receta)
        if (t.rehace === undefined || s < t.rehace) continue;
        origen = [MAP_X + 1.15, FILA_Y[2] + 0.3, 0.2];
        quien = 2;
        if (!t.memoria || base < t.rehace) tSale = t.rehace - (t.memoria ? base : 0) + k * 0.5;
      }
      const aMap = u - tSale;
      if (aMap < 0) continue;
      if (aMap < 0.3) brilloMap[quien] = Math.max(brilloMap[quien], 1 - aMap / 0.3);
      const puesto: [number, number, number] = [MAP_X + 1.75 + k * 0.55, fila, 0.2];
      const o = ORDEN_SHUFFLE.findIndex(([a, b]) => a === i && b === k);
      const tViaje = Math.max(T.shuffle + o * 0.12, tSale + 0.4);
      const aShuf = u - tViaje;
      const destino: [number, number, number] = [RED_X - 3.4 + (PUESTO_RED.get(`${i}-${k}`) ?? 0) * 0.55, FILA_Y[w], 0.2];
      let pos: [number, number, number];
      if (aShuf < 0) {
        const p = suaveBD(clamp01(aMap / 0.35));
        pos = lerp3(origen, puesto, p, 0.25);
      } else {
        const p = suaveBD(clamp01(aShuf / 0.9));
        pos = lerp3(puesto, destino, p, t.memoria ? 0 : 1.2);
        if (p >= 1) {
          llegadas[w]++;
          const aLleg = aShuf - 0.9;
          if (aLleg < 0.3) brilloRed[w] = Math.max(brilloRed[w], 1 - aLleg / 0.3);
        }
      }
      const enReduce = u >= T.reduce;
      const pr = enReduce ? pulso(u - T.reduce, 0.3) : 0;
      cubos.push(
        <mesh key={`${i}-${k}`} position={pos} scale={1 + 0.25 * pr}>
          <boxGeometry args={[LADO_CUBO, LADO_CUBO, LADO_CUBO]} />
          <meshStandardMaterial color={COLORES_MR[w]} emissive={COLORES_MR[w]} emissiveIntensity={0.6 + 1.5 * pr} toneMapped={false} />
        </mesh>,
      );
    }
  }
  const totales = [0, 0, 0];
  BLOQUES_MR.forEach((b) => b.forEach((w) => totales[w]++));
  const reducido = u >= T.reduce + 0.2;
  // paquetes de código: viajan del «programa» a cada servidor map (0.8 s, uno cada 0.25 s)
  const paquetes: React.ReactNode[] = [];
  if (t.codigo !== undefined) {
    const fuente: [number, number, number] = [MAP_X - 0.2, 6.3, 0.4];
    for (let i = 0; i < 3; i++) {
      const a = s - t.codigo - i * 0.25;
      if (a < 0) continue;
      const p = suaveBD(clamp01(a / 0.8));
      if (p >= 1 && a - 0.8 < 0.35) brilloMap[i] = Math.max(brilloMap[i], 1 - (a - 0.8) / 0.35);
      if (p >= 1) continue;
      paquetes.push(
        <mesh key={i} position={lerp3(fuente, [MAP_X - 1.3, FILA_Y[i], 0.5], p, 0.4)}>
          <boxGeometry args={[0.32, 0.22, 0.08]} />
          <meshBasicMaterial color={[2.6, 2.6, 2.6]} toneMapped={false} />
        </mesh>,
      );
    }
  }
  const rojo = aFalla >= 0 && aFalla < 0.8 ? 2.5 * (1 - aFalla / 0.8) : 0;
  return (
    <group>
      <PisoBD />
      {[0, 1, 2].map((i) => (
        <Servidor
          key={`m${i}`}
          pos={[MAP_X, FILA_Y[i], 0]}
          texto={BLOQUES_MR[i].map((w) => PALABRAS_MR[w]).join(" ")}
          color="#dfe6ff"
          brillo={brilloMap[i]}
          rojo={i === 1 ? rojo : 0}
          apagado={i === 1 && caido}
        />
      ))}
      {[0, 1, 2].map((w) => (
        <Servidor
          key={`r${w}`}
          pos={[RED_X, FILA_Y[w], 0]}
          texto={reducido && llegadas[w] === totales[w] ? `${PALABRAS_MR[w]} = ${totales[w]}` : PALABRAS_MR[w]}
          color={COLORES_MR[w]}
          brillo={brilloRed[w] + (u >= T.reduce ? pulso(u - T.reduce, 0.3) : 0)}
        />
      ))}
      <Letrero texto="MAP" color="#dfe6ff" pos={[MAP_X, 4.75, 0]} ancho={1.6} />
      <Letrero texto="REDUCE" color="#dfe6ff" pos={[RED_X, 4.75, 0]} ancho={2.0} />
      {t.memoria && s >= t.memoria.inicio && (
        <>
          {FILA_Y.map((y) => (
            <mesh key={y} position={[0, y - 0.3, 0.2]}>
              <boxGeometry args={[7.0, 0.04, 0.5]} />
              <meshBasicMaterial color={[0.5, 1.0, 2.2]} toneMapped={false} transparent opacity={0.7} />
            </mesh>
          ))}
          <Letrero texto="MEMORIA (RAM)" color="#8fd8ff" pos={[0, 4.75, 0]} ancho={2.8} />
        </>
      )}
      {t.receta !== undefined && s >= t.receta && (!t.rehace || s < t.rehace + 2.5) && (
        <group>
          {["leer B2", "→ map", "→ pares"].map((r, j) => (
            <Letrero key={r} texto={r} color="#3ddc84" pos={[MAP_X - 2.4, FILA_Y[1] + 0.45 - j * 0.45, 0.4]} ancho={1.6} opacidad={clamp01((s - t.receta! - j * 0.4) / 0.3)} />
          ))}
        </group>
      )}
      {t.codigo !== undefined && s >= t.codigo - 0.3 && <Letrero texto="programa" color="#ffffff" pos={[MAP_X - 0.2, 6.75, 0.4]} ancho={1.8} />}
      {cubos}
      {paquetes}
      <pointLight color="#9fd0ff" intensity={10} distance={30} position={[0, 7, 8]} />
      <pointLight color="#ffd9a0" intensity={4} distance={20} position={[-8, 3, 5]} />
    </group>
  );
};

// ═════════════ Big Data #7 · ETL ═════════════

/** Superficie de Marte inventada (suma de senos, como la Tierra del #1): "ilustración", no un mapa real. */
const MARTE_GLSL = `float relieve(vec3 p){ return sin(3.1*p.x + 1.3*sin(2.0*p.z)) + 0.7*sin(4.3*p.y + 0.8) + 0.5*sin(5.9*p.z + 2.7*p.x) + 0.3*sin(11.0*p.x + 7.0*p.y) + 0.2*sin(17.0*p.y - 13.0*p.z); }`;
const matMarte = () =>
  new THREE.ShaderMaterial({
    uniforms: { sol: { value: new THREE.Vector3(-0.6, 0.4, 0.7).normalize() } },
    vertexShader: `varying vec3 vP; varying vec3 vN;
      void main(){ vP = normalize(position); vN = normalize(normalMatrix*normal); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: `uniform vec3 sol; varying vec3 vP; varying vec3 vN; ${MARTE_GLSL}
      void main(){
        float r = relieve(vP);
        vec3 a = pow(vec3(0.55, 0.22, 0.10), vec3(2.2));
        vec3 b = pow(vec3(0.80, 0.42, 0.22), vec3(2.2));
        vec3 c = mix(a, b, smoothstep(-1.0, 1.4, r));
        c = mix(c, pow(vec3(0.95, 0.90, 0.85), vec3(2.2)), smoothstep(0.86, 0.95, abs(vP.y)));
        float l = max(0.0, dot(vN, normalize((viewMatrix*vec4(sol,0.0)).xyz)));
        gl_FragColor = vec4(c*(0.06 + 1.3*l), 1.0);
      }`,
  });

/** Trayectoria de llegada a Marte: `alto` es la altura mínima sobre la superficie (la planeada contra la real). */
const trayectoria = (u: number, alto: number): [number, number, number] => {
  // de la derecha y arriba hacia el punto más bajo frente a la cámara, y de ahí sigue de largo
  const a = -1.1 + 2.0 * u; // ángulo alrededor del planeta
  const r = 3 + alto + 5.5 * (a - 0.15) * (a - 0.15);
  return [r * Math.sin(-a) * 1.0, 0.6 - 0.9 * u, r * Math.cos(a)];
};

/**
 * Gancho del #7: Marte y la sonda que llega. La línea verde es la ruta planeada (pasa alto); la sonda sigue la roja,
 * más baja, a velocidad constante desde 0 hasta `tFuego`, cuando entra a la atmósfera, se enciende y se pierde.
 */
export const MarteSonda: React.FC<{ s: number; tFuego: number }> = ({ s, tFuego }) => {
  const mat = useMemo(matMarte, []);
  const uFin = 0.56; // punto donde la ruta real toca la atmósfera
  const u = Math.min(uFin, (s / Math.max(0.1, tFuego)) * uFin);
  const fuego = s - tFuego;
  const sonda = trayectoria(u, -0.05);
  const puntos = (alto: number, col: [number, number, number], hasta: number) =>
    Array.from({ length: 46 }, (_, i) => i / 45)
      .filter((v) => v <= hasta)
      .map((v, i) => (
        <mesh key={i} position={trayectoria(v, alto)}>
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshBasicMaterial color={col} toneMapped={false} />
        </mesh>
      ));
  return (
    <group>
      <Cielo n={700} radio={60} />
      <mesh material={mat}>
        <sphereGeometry args={[3, 96, 96]} />
      </mesh>
      {/* atmósfera tenue */}
      <mesh>
        <sphereGeometry args={[3.12, 64, 64]} />
        <meshBasicMaterial color={[0.9, 0.45, 0.25]} transparent opacity={0.12} side={THREE.BackSide} toneMapped={false} />
      </mesh>
      {puntos(0.9, [0.3, 1.6, 0.6], 1)}
      {puntos(-0.05, [1.8, 0.25, 0.2], uFin)}
      {fuego < 1.2 && (
        <group position={sonda}>
          <mesh>
            <boxGeometry args={[0.18, 0.12, 0.12]} />
            <meshStandardMaterial color="#d8dde6" metalness={0.8} roughness={0.3} emissive={fuego >= 0 ? "#ff7a1a" : "#000000"} emissiveIntensity={fuego >= 0 ? 4 : 0} />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.6, 0.01, 0.12]} />
            <meshStandardMaterial color="#2b4a8a" metalness={0.6} roughness={0.4} />
          </mesh>
          {fuego >= 0 && (
            <mesh scale={0.2 + 0.9 * Math.min(1, fuego / 0.5)}>
              <sphereGeometry args={[0.5, 24, 24]} />
              <meshBasicMaterial color={[3, 1.2, 0.3]} transparent opacity={Math.max(0, 1 - fuego / 1.2)} toneMapped={false} />
            </mesh>
          )}
        </group>
      )}
      <directionalLight position={[-6, 4, 7]} intensity={1.2} color="#fff1e0" />
    </group>
  );
};

// ───── Tubería ETL: 3 fuentes → E → T → L (almacén) ─────
export const FUENTES_ETL = ["ventas.csv", "API tienda", "inventario"];
export const COLORES_ETL = ["#ffd166", "#c792ea", "#ff9f43"];
const FUENTE_X = -8.2;
const FUENTE_Y = [3.6, 2.1, 0.6];
const EST_X = [-4.2, 0.6, 5.4]; // E, T, L
const TUBO_Y = 2.1;
const PERIODO_ETL = 1.0; // cada fuente manda un paquete por segundo
const esRepetido = (k: number) => k % 5 === 2; // uno de cada 5 paquetes viene repetido o vacío

/**
 * Ciclo fijo: cada fuente manda un paquete por segundo (desfasadas 1/3 s). Viaja a E (1 s), por el tubo a T (1.2 s),
 * en T se revisa (0.4 s): los repetidos se vuelven rojos y caen; los buenos salen verdes hacia L (1.2 s) y se apilan
 * en el almacén. `resalta` enciende la estación que se está explicando (0 = E, 1 = T, 2 = L).
 */
export const TuberiaETL: React.FC<{ s: number; resalta?: number }> = ({ s, resalta = -1 }) => {
  const paquetes: React.ReactNode[] = [];
  const brillo = [0, 0, 0];
  let apilados = 0;
  const kMax = Math.floor(s / (PERIODO_ETL / 3));
  for (let k = 0; k <= kMax; k++) {
    const i = k % 3;
    const sale = k * (PERIODO_ETL / 3);
    const a = s - sale;
    if (a < 0) continue;
    const pE = clamp01(a / 1.0);
    const pET = clamp01((a - 1.0) / 1.2);
    const enT = a - 2.2;
    const pTL = clamp01((a - 2.6) / 1.2);
    const malo = esRepetido(k);
    if (!malo && a >= 3.8) {
      apilados++;
      continue;
    }
    if (malo && enT > 1.0) continue;
    if (a >= 1.0 && a < 1.25) brillo[0] = Math.max(brillo[0], 1 - (a - 1.0) / 0.25);
    if (enT >= 0 && enT < 0.4) brillo[1] = Math.max(brillo[1], 1 - enT / 0.4);
    let pos: [number, number, number];
    let col = COLORES_ETL[i];
    if (a < 1.0) pos = lerp3([FUENTE_X + 1.0, FUENTE_Y[i], 0.2], [EST_X[0] - 0.9, TUBO_Y, 0.2], suaveBD(pE), 0);
    else if (a < 2.2) pos = lerp3([EST_X[0], TUBO_Y, 0.2], [EST_X[1], TUBO_Y, 0.2], pET, 0);
    else if (enT < 0.4) pos = [EST_X[1], TUBO_Y, 0.2];
    else if (malo) {
      const c = enT - 0.4;
      pos = [EST_X[1] + 0.3 * c, TUBO_Y - 2.4 * c * c - 0.6 * c, 0.6];
      col = "#ff4d4d";
    } else pos = lerp3([EST_X[1], TUBO_Y, 0.2], [EST_X[2] - 0.9, TUBO_Y, 0.2], pTL, 0);
    if (enT >= 0.2 && !malo) col = "#3ddc84";
    if (enT >= 0.2 && malo) col = "#ff4d4d";
    paquetes.push(
      <mesh key={k} position={pos}>
        <boxGeometry args={[0.36, 0.36, 0.36]} />
        <meshStandardMaterial color={col} emissive={col} emissiveIntensity={0.8} toneMapped={false} />
      </mesh>,
    );
  }
  // el almacén muestra los últimos que llegaron: 5 columnas × 6 filas, se llena y se vacía en ciclos de 30
  const enAlmacen = apilados === 0 ? 0 : ((apilados - 1) % 30) + 1;
  if (apilados > 0) {
    const ultimo = Math.floor(apilados);
    brillo[2] = ultimo ? Math.max(0, 1 - ((s % (PERIODO_ETL / 3)) / 0.33)) * 0.6 : 0;
  }
  const nombres = ["EXTRAER", "TRANSFORMAR", "CARGAR"];
  const colEst = ["#38c8ff", "#ffd166", "#3ddc84"];
  return (
    <group>
      <PisoBD />
      {paquetes}
      {FUENTES_ETL.map((f, i) => (
        <group key={f} position={[FUENTE_X, FUENTE_Y[i], 0]}>
          <mesh>
            <boxGeometry args={[1.9, 0.9, 1.1]} />
            <meshStandardMaterial color="#0d1626" emissive={COLORES_ETL[i]} emissiveIntensity={0.15} />
          </mesh>
          <Letrero texto={f} color={COLORES_ETL[i]} pos={[0, 0, 0.56]} ancho={1.8} />
        </group>
      ))}
      {/* tubo */}
      <mesh position={[(EST_X[0] + EST_X[2]) / 2, TUBO_Y, 0.2]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.3, 0.3, EST_X[2] - EST_X[0], 24, 1, true]} />
        <meshStandardMaterial color="#38c8ff" transparent opacity={0.12} side={THREE.DoubleSide} />
      </mesh>
      {EST_X.map((x, j) => {
        const on = resalta === j ? 1 : 0;
        return (
          <group key={j} position={[x, TUBO_Y, 0.2]}>
            <mesh>
              <torusGeometry args={[0.75, 0.12, 12, 40]} />
              <meshStandardMaterial color={colEst[j]} emissive={colEst[j]} emissiveIntensity={0.4 + 1.6 * brillo[j] + 1.2 * on} toneMapped={false} />
            </mesh>
            <Letrero texto={nombres[j]} color={on ? "#ffffff" : "#8a93b8"} pos={[0, -1.15, 0]} ancho={2.4} />
          </group>
        );
      })}
      {/* almacén de datos */}
      <group position={[EST_X[2] + 2.2, 0, -0.2]}>
        <mesh position={[0, 2.0, -0.4]}>
          <boxGeometry args={[2.6, 4.0, 0.2]} />
          <meshStandardMaterial color="#0a1222" metalness={0.5} roughness={0.6} />
        </mesh>
        {Array.from({ length: enAlmacen }).map((_, n) => (
          <mesh key={n} position={[-0.96 + (n % 5) * 0.48, 0.45 + Math.floor(n / 5) * 0.55, 0]}>
            <boxGeometry args={[0.36, 0.36, 0.36]} />
            <meshStandardMaterial color="#3ddc84" emissive="#3ddc84" emissiveIntensity={n === enAlmacen - 1 ? 1.4 : 0.35} toneMapped={false} />
          </mesh>
        ))}
        <Letrero texto="ALMACÉN" color="#3ddc84" pos={[0, 4.3, 0]} ancho={2.2} />
      </group>
      <pointLight color="#9fd0ff" intensity={10} distance={30} position={[0, 7, 8]} />
    </group>
  );
};

// ═════════════ Big Data #8 · La nube ═════════════

const RACK_SALA: [number, number][] = [
  [-3.6, -1.2], [-1.2, -1.2], [1.2, -1.2], [3.6, -1.2],
  [-3.6, -3.6], [-1.2, -3.6], [1.2, -3.6], [3.6, -3.6],
];

/**
 * Gancho del #8: la sala propia de Netflix. Los LED parpadean juntos cada 1 s y la banda lleva un sobre de DVD
 * cada 1.2 s, hasta `tFalla`: el rack 1 (la base de datos) destella en rojo cada segundo y la banda se detiene.
 * Desde `tApaga` los racks se apagan uno por uno (0.3 s entre cada uno); desde `tNube` aparece a lo lejos un
 * centro de datos enorme, fila por fila (0.15 s por fila), con sus LED en el mismo ciclo de 1 s.
 */
export const SalaPropia: React.FC<{ s: number; tFalla: number; tApaga: number; tNube: number }> = ({ s, tFalla, tApaga, tNube }) => {
  const sBanda = Math.min(s, tFalla);
  const led = s < tFalla ? pulso(fr(s), 0.15) : 0;
  const rojo = s >= tFalla ? 0.4 + 0.6 * pulso(fr(s - tFalla), 0.3) : 0;
  return (
    <group>
      <PisoBD />
      {RACK_SALA.map(([x, z], i) => {
        const apagado = s >= tApaga + i * 0.3;
        const esBD = i === 1;
        const col = apagado ? "#05070c" : esBD && s >= tFalla ? "#ff4d4d" : "#38c8ff";
        const brillo = apagado ? 0 : esBD && s >= tFalla ? 2.5 * rojo : 0.3 + 1.5 * led;
        return (
          <group key={i} position={[x, 1.4, z]}>
            <mesh>
              <boxGeometry args={[1.6, 2.8, 1.1]} />
              <meshStandardMaterial color="#0c1424" metalness={0.6} roughness={0.5} />
            </mesh>
            {[0, 1, 2, 3, 4].map((k) => (
              <mesh key={k} position={[-0.5, 1.0 - k * 0.5, 0.56]}>
                <boxGeometry args={[0.12, 0.12, 0.02]} />
                <meshStandardMaterial color={col} emissive={col} emissiveIntensity={brillo} toneMapped={false} />
              </mesh>
            ))}
            {esBD && <Letrero texto="BASE DE DATOS" color={s >= tFalla && !apagado ? "#ff4d4d" : "#8a93b8"} pos={[0, 1.75, 0]} ancho={1.9} />}
          </group>
        );
      })}
      {/* banda de envíos de DVD */}
      <mesh position={[0, 0.25, 1.4]}>
        <boxGeometry args={[11, 0.12, 0.8]} />
        <meshStandardMaterial color="#1a2234" metalness={0.4} roughness={0.7} />
      </mesh>
      {Array.from({ length: 10 }, (_, k) => {
        const x = -5.5 + fr(sBanda / 1.2 + k / 10) * 11;
        return (
          <mesh key={k} position={[x, 0.42, 1.4]}>
            <boxGeometry args={[0.7, 0.18, 0.5]} />
            <meshStandardMaterial color="#d62a3a" emissive="#d62a3a" emissiveIntensity={0.25} />
          </mesh>
        );
      })}
      <Letrero texto="ENVÍOS DE DVD" color="#ff8a8a" pos={[-4.2, 0.9, 1.8]} ancho={2.2} />
      {/* la nube: un centro de datos enorme a lo lejos */}
      {s >= tNube && (
        <group position={[0, 0, -24]}>
          {Array.from({ length: 6 }, (_, fila) =>
            Array.from({ length: 16 }, (_, c) => {
              const sube = clamp01((s - tNube - fila * 0.15) / 0.5);
              if (sube <= 0) return null;
              return (
                <group key={`${fila}-${c}`}>
                <mesh position={[-18 + c * 2.4, 1.6 * sube, -fila * 3.2]} scale={[1, sube, 1]}>
                  <boxGeometry args={[1.8, 3.2, 1.6]} />
                  <meshStandardMaterial color="#0c1424" emissive="#38c8ff" emissiveIntensity={0.15} toneMapped={false} />
                  </mesh>
                  <mesh position={[-18 + c * 2.4, 1.6 * sube, -fila * 3.2 + 0.81]} scale={[1, sube, 1]}>
                    <boxGeometry args={[1.2, 2.4, 0.02]} />
                    <meshStandardMaterial color="#38c8ff" emissive="#38c8ff" emissiveIntensity={0.8 + 1.6 * pulso(fr(s), 0.2)} toneMapped={false} />
                </mesh>
                </group>
              );
            }),
          )}
          <Letrero texto="LA NUBE" color="#38c8ff" pos={[0, 6.5, 2]} ancho={8} />
        </group>
      )}
      <pointLight color="#9fd0ff" intensity={8} distance={25} position={[0, 6, 5]} />
    </group>
  );
};

/** Demanda de un día que dura `periodo` segundos: 10 máquinas de noche, 100 al mediodía (coseno, sin azar). */
export const demandaDia = (u: number) => 10 + 90 * (0.5 - 0.5 * Math.cos(2 * Math.PI * u));

/**
 * Centro de datos de 10 × 10 racks: cada rack es una máquina rentada. Desde `tCiclo` se encienden exactamente
 * `demandaDia` racks (en orden fijo, del frente hacia atrás); antes, todos encendidos. LED en ciclo de 1 s.
 */
export const CentroDemanda: React.FC<{ s: number; tCiclo: number; periodo: number }> = ({ s, tCiclo, periodo }) => {
  const n = s < tCiclo ? 100 : Math.round(demandaDia((s - tCiclo) / periodo));
  const led = pulso(fr(s), 0.2);
  return (
    <group>
      <PisoBD />
      {Array.from({ length: 100 }, (_, i) => {
        const fila = Math.floor(i / 10);
        const c = i % 10;
        const on = i < n;
        const x = -7.2 + c * 1.6;
        const z = 3 - fila * 2.0;
        return (
          <group key={i} position={[x, 0.8, z]}>
            <mesh>
              <boxGeometry args={[1.0, 1.6, 0.9]} />
              <meshStandardMaterial color="#0c1424" metalness={0.5} roughness={0.6} />
            </mesh>
            <mesh position={[0, 0, 0.46]}>
              <boxGeometry args={[0.7, 1.2, 0.02]} />
              <meshStandardMaterial color={on ? "#38c8ff" : "#0a0f1a"} emissive={on ? "#38c8ff" : "#000000"} emissiveIntensity={on ? 0.5 + 1.2 * led : 0} toneMapped={false} />
            </mesh>
          </group>
        );
      })}
      <pointLight color="#9fd0ff" intensity={8} distance={30} position={[0, 7, 6]} />
    </group>
  );
};

/**
 * Tabla de BigQuery: 20 columnas de 10 cubos. Desde `tConsulta` se encienden solo las columnas 4 y 11; sus cubos
 * viajan (uno cada 0.08 s, 0.8 s de viaje) a 40 máquinas pequeñas arriba, que destellan al recibir cada uno.
 * Desde `tResultado` aparece el cubo del resultado al frente.
 */
export const COLS_PEDIDAS = [4, 11];
export const TablaColumnas: React.FC<{ s: number; tConsulta: number; tResultado: number }> = ({ s, tConsulta, tResultado }) => {
  const maquinas = Array.from({ length: 40 }, (_, m) => [-9.75 + (m % 20) * 1.03, 7.2 + Math.floor(m / 20) * 0.9, -2] as [number, number, number]);
  const llegada = new Array(40).fill(-99);
  const viajeros: React.ReactNode[] = [];
  const tablaX = (c: number) => -9.5 + c * 1.0;
  COLS_PEDIDAS.forEach((c, ci) => {
    for (let k = 0; k < 10; k++) {
      const idx = ci * 10 + k;
      const sale = tConsulta + 0.6 + idx * 0.08;
      const a = (s - sale) / 0.8;
      const m = idx * 2 + ci; // a qué máquina va
      if (a >= 1) llegada[m % 40] = Math.max(llegada[m % 40], sale + 0.8);
      if (a > 0 && a < 1) {
        const desde = [tablaX(c), 0.45 + k * 0.62, 0];
        viajeros.push(
          <mesh key={idx} position={lerp3(desde, maquinas[m % 40], suaveBD(a), 1.5)}>
            <boxGeometry args={[0.4, 0.4, 0.4]} />
            <meshStandardMaterial color={ci ? "#ffd166" : "#38c8ff"} emissive={ci ? "#ffd166" : "#38c8ff"} emissiveIntensity={1.2} toneMapped={false} />
          </mesh>,
        );
      }
    }
  });
  return (
    <group>
      <PisoBD />
      {Array.from({ length: 20 }, (_, c) => {
        const pedida = s >= tConsulta && COLS_PEDIDAS.includes(c);
        const col = c === COLS_PEDIDAS[1] ? "#ffd166" : "#38c8ff";
        return Array.from({ length: 10 }, (_, k) => (
          <mesh key={`${c}-${k}`} position={[tablaX(c), 0.45 + k * 0.62, 0]}>
            <boxGeometry args={[0.8, 0.5, 0.8]} />
            <meshStandardMaterial
              color={pedida ? col : "#1a2a44"}
              emissive={pedida ? col : "#38c8ff"}
              emissiveIntensity={pedida ? 0.9 : s >= tConsulta ? 0.03 : 0.12}
              transparent
              opacity={pedida || s < tConsulta ? 1 : 0.45}
              toneMapped={false}
            />
          </mesh>
        ));
      })}
      {maquinas.map((p, m) => (
        <mesh key={m} position={p}>
          <sphereGeometry args={[0.16, 12, 12]} />
          <meshStandardMaterial color="#ffffff" emissive="#9fe6ff" emissiveIntensity={0.3 + 3 * pulso(s - llegada[m], 0.25)} toneMapped={false} />
        </mesh>
      ))}
      {viajeros}
      {s >= tResultado && (
        <mesh position={[8.2, 5.2, 3]} scale={0.3 + 0.7 * suaveBD(clamp01((s - tResultado) / 0.5))}>
          <boxGeometry args={[1.4, 1.4, 1.4]} />
          <meshStandardMaterial color="#3ddc84" emissive="#3ddc84" emissiveIntensity={1.2} toneMapped={false} />
        </mesh>
      )}
      <pointLight color="#9fd0ff" intensity={8} distance={30} position={[0, 9, 7]} />
    </group>
  );
};

// ═════════════ Big Data #9 · Gobernanza ═════════════

/**
 * Gancho del #9: dos bloques de luz (Europa y EE. UU., esquemáticos, no un mapa) y un río de paquetes que cruza
 * el océano: sale uno cada 0.25 s y tarda 2 s en arco. En `tMulta` cae un sello rojo sobre el puente (0.4 s) y
 * ya no sale ningún paquete; los que iban en camino terminan su viaje.
 */
export const PuenteDatos: React.FC<{ s: number; tMulta: number }> = ({ s, tMulta }) => {
  const bloque = (x: number, col: string, sem: number) => {
    const r = azar(sem);
    return Array.from({ length: 22 }, (_, i) => {
      const h = 0.4 + r() * 1.6;
      return (
        <mesh key={i} position={[x + (i % 6) * 0.7 - 1.75, h / 2, Math.floor(i / 6) * 0.8 - 1.2]}>
          <boxGeometry args={[0.5, h, 0.5]} />
          <meshStandardMaterial color="#0c1424" emissive={col} emissiveIntensity={0.03 + 0.1 * pulso(fr(s / 0.25), 0.1)} />
        </mesh>
      );
    });
  };
  const ultimo = Math.floor(Math.min(s, tMulta) / 0.25);
  const paquetes: React.ReactNode[] = [];
  for (let k = Math.max(0, ultimo - 8); k <= ultimo; k++) {
    const a = (s - k * 0.25) / 2;
    if (a < 0 || a > 1) continue;
    paquetes.push(
      <mesh key={k} position={lerp3([-5.2, 1.2, 0], [5.2, 1.2, 0], a, 2.2)}>
        <boxGeometry args={[0.32, 0.32, 0.32]} />
        <meshStandardMaterial color="#38c8ff" emissive="#38c8ff" emissiveIntensity={1.4} toneMapped={false} />
      </mesh>,
    );
  }
  const caida = clamp01((s - tMulta) / 0.4);
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <planeGeometry args={[80, 60]} />
        <meshStandardMaterial color="#06142a" metalness={0.3} roughness={0.4} />
      </mesh>
      {bloque(-7.5, "#38c8ff", 91)}
      {bloque(7.5, "#ffd166", 92)}
      <Letrero texto="EUROPA" color="#38c8ff" pos={[-7.5, 3.0, 0]} ancho={3} />
      <Letrero texto="EE. UU." color="#ffd166" pos={[7.5, 3.0, 0]} ancho={3} />
      {paquetes}
      {s >= tMulta && (
        <group position={[0, 9 - 5.6 * suaveBD(caida), 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[1.6, 1.6, 0.4, 48]} />
            <meshStandardMaterial color="#ff4d4d" emissive="#ff4d4d" emissiveIntensity={0.8 + 2 * pulso(s - tMulta - 0.4, 0.3)} toneMapped={false} />
          </mesh>
          <Letrero texto="MULTA" color="#ffffff" pos={[0, 0, 0.25]} ancho={2.6} />
        </group>
      )}
      <pointLight color="#9fd0ff" intensity={8} distance={30} position={[0, 7, 6]} />
    </group>
  );
};

const ESTANTES = ["VENTAS", "CLIENTES", "INVENTARIO"];
const ESTANTE_X = [-5, 0, 5];
/** Calidad fija de cada caja (sin azar en cada cuadro): casi todas bien, algunas a revisar, una mala. */
const CALIDAD = [0, 0, 1, 0, 0, 0, 0, 0, 2, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0];
const COL_CAL = ["#3ddc84", "#ffd166", "#ff4d4d"];

/**
 * Biblioteca de datos: 3 estantes de 3 × 4 cajas. Desde `tDueno` cada estante muestra su área; desde `tCalidad`
 * un escáner revisa una caja por segundo (en orden fijo) y le pone su etiqueta; desde `tCandado` las cajas de
 * CLIENTES (datos personales) llevan candado.
 */
export const BibliotecaDatos: React.FC<{ s: number; tDueno: number; tCalidad: number; tCandado: number }> = ({ s, tDueno, tCalidad, tCandado }) => {
  const revisadas = s < tCalidad ? 0 : Math.floor((s - tCalidad) / 1.0) + 1;
  const caja = (i: number): [number, number, number] => [ESTANTE_X[Math.floor(i / 12)] - 1.5 + (i % 4) * 1.0, 0.7 + Math.floor((i % 12) / 4) * 1.1, 0];
  const actual = Math.min(35, revisadas - 1);
  return (
    <group>
      <PisoBD />
      {ESTANTES.map((n, e) => (
        <group key={n}>
          <mesh position={[ESTANTE_X[e], 1.8, -0.6]}>
            <boxGeometry args={[4.4, 3.6, 0.2]} />
            <meshStandardMaterial color="#0a1222" metalness={0.5} roughness={0.6} />
          </mesh>
          {s >= tDueno + e * 0.4 && <Letrero texto={`DUEÑO: ${n}`} color="#38c8ff" pos={[ESTANTE_X[e], 4.1, 0]} ancho={3.6} />}
        </group>
      ))}
      {Array.from({ length: 36 }, (_, i) => {
        const p = caja(i);
        const hecha = i < revisadas;
        const col = hecha ? COL_CAL[CALIDAD[i]] : "#38c8ff";
        const candado = s >= tCandado && Math.floor(i / 12) === 1;
        return (
          <group key={i} position={p}>
            <mesh>
              <boxGeometry args={[0.8, 0.8, 0.8]} />
              <meshStandardMaterial color="#13203a" emissive={col} emissiveIntensity={hecha ? 0.7 : 0.18} toneMapped={false} />
            </mesh>
            {candado && (
              <group position={[0, 0, 0.45]} scale={0.3 + 0.7 * clamp01((s - tCandado - (i % 12) * 0.05) / 0.3)}>
                <mesh position={[0, -0.05, 0]}>
                  <boxGeometry args={[0.36, 0.28, 0.06]} />
                  <meshStandardMaterial color="#ffd166" emissive="#ffd166" emissiveIntensity={0.9} toneMapped={false} />
                </mesh>
                <mesh position={[0, 0.14, 0]}>
                  <torusGeometry args={[0.11, 0.03, 8, 20, Math.PI]} />
                  <meshStandardMaterial color="#ffd166" emissive="#ffd166" emissiveIntensity={0.9} toneMapped={false} />
                </mesh>
              </group>
            )}
          </group>
        );
      })}
      {/* el escáner: una barra de luz frente a la caja que revisa (se mueve a la siguiente cada 1 s) */}
      {s >= tCalidad && actual >= 0 && (
        <mesh position={[caja(actual)[0], caja(actual)[1], 0.6]}>
          <boxGeometry args={[1.0, 0.08, 0.08]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={2 + 2 * pulso(fr(s - tCalidad), 0.2)} toneMapped={false} />
        </mesh>
      )}
      <pointLight color="#9fd0ff" intensity={8} distance={30} position={[0, 7, 6]} />
    </group>
  );
};

const PUESTOS = ["INGENIERO DE DATOS", "ANALISTA", "CIENTÍFICO DE DATOS", "INGENIERO DE ML"];
const PUESTO_X = [-6.3, -2.1, 2.1, 6.3];
const COL_PUESTO = ["#38c8ff", "#ffd166", "#c792ea", "#3ddc84"];
const aspectoRol = (torso: string, pelo: string, chongo: boolean): Aspecto => ({
  piel: "#c8957a",
  torso,
  brazos: torso,
  cuello: "#e0e1dd",
  pantalon: "#2d3440",
  zapatos: "#1e1f24",
  cabello: pelo,
  peinado: chongo ? "chongo" : "canas",
});
const ASPECTOS_ROL = [aspectoRol("#2f6f9f", "#2b2118", false), aspectoRol("#b07d1a", "#3b2a22", true), aspectoRol("#6a4c93", "#1e1a18", false), aspectoRol("#2d8a5a", "#3b2a22", true)];

/**
 * Línea de roles: un paquete pasa por los 4 puestos en ciclos de 1.5 s cada uno (6 s por vuelta) desde `tInicio`;
 * cada persona alza el brazo justo cuando el paquete llega a su puesto. El paquete cambia de forma en cada puesto
 * (datos crudos → tabla → predicción → engrane). Detrás, el responsable de datos revisa con su lupa en el mismo
 * ciclo y, arriba, el director de datos. Los letreros salen cuando se nombra cada rol (`tRoles`).
 */
export const LineaRoles: React.FC<{ s: number; tInicio: number; tRoles: number[]; tSteward: number; tCdo: number }> = ({ s, tInicio, tRoles, tSteward, tCdo }) => {
  const t = s - tInicio;
  const paso = t < 0 ? -1 : Math.floor(t / 1.5) % 4;
  const fase = t < 0 ? 0 : fr(t / 1.5);
  const viaje = clamp01((fase - 0.6) / 0.4); // los últimos 0.6 s viaja al siguiente puesto
  const xPaq = paso < 0 ? PUESTO_X[0] - 2 : paso < 3 ? PUESTO_X[paso] + (PUESTO_X[paso + 1] - PUESTO_X[paso]) * suaveBD(viaje) : PUESTO_X[3] + 2.5 * viaje;
  const col = paso < 0 ? "#8a93b8" : COL_PUESTO[paso];
  return (
    <group>
      <PisoBD />
      {/* banda */}
      <mesh position={[0, 0.9, 0.9]}>
        <boxGeometry args={[16, 0.12, 0.7]} />
        <meshStandardMaterial color="#1a2234" metalness={0.4} roughness={0.7} />
      </mesh>
      {PUESTOS.map((n, i) => {
        const aqui = paso === i && fase < 0.6;
        const brazo = aqui ? Math.sin(Math.PI * (fase / 0.6)) : 0;
        return (
          <group key={n}>
            <Humanoide pose={{ ...mezclaPose(DE_PIE, SENALA_FRENTE, brazo), pos: [PUESTO_X[i], 0.925, -0.2], rotY: 0 }} aspecto={ASPECTOS_ROL[i]} />
            {s >= tRoles[i] && <Letrero texto={n} color={COL_PUESTO[i]} pos={[PUESTO_X[i], 2.2, -0.2]} ancho={0.15 * n.length} />}
          </group>
        );
      })}
      {paso >= 0 && (
        <mesh position={[xPaq, 1.2, 0.9]} rotation={[0, paso === 3 ? s * 2 : 0, 0]}>
          {paso === 0 ? <boxGeometry args={[0.45, 0.45, 0.45]} /> : paso === 1 ? <boxGeometry args={[0.7, 0.4, 0.08]} /> : paso === 2 ? <octahedronGeometry args={[0.32]} /> : <torusGeometry args={[0.25, 0.09, 8, 8]} />}
          <meshStandardMaterial color={col} emissive={col} emissiveIntensity={1.3} toneMapped={false} />
        </mesh>
      )}
      {/* responsable de datos: revisa con la lupa al ritmo de la vuelta (un vistazo por puesto) */}
      {s >= tSteward && (
        <group>
          <Humanoide pose={{ ...LEE, pos: [xPaq * 0.8, 0.925, -3.2], rotY: 0 }} aspecto={aspectoRol("#8a5a2b", "#2b2118", true)} />
          <Letrero texto="RESPONSABLE DE DATOS" color="#ff9f43" pos={[xPaq * 0.8, 3.0, -3.2]} ancho={3.0} />
        </group>
      )}
      {s >= tCdo && (
        <group>
          <mesh position={[0, 4.6, -3.5]}>
            <boxGeometry args={[6, 1.0, 0.1]} />
            <meshStandardMaterial color="#0a1222" emissive="#38c8ff" emissiveIntensity={0.25} toneMapped={false} />
          </mesh>
          <Letrero texto="DIRECTOR DE DATOS (CDO)" color="#ffffff" pos={[0, 4.6, -3.4]} ancho={5} />
        </group>
      )}
      <pointLight color="#9fd0ff" intensity={8} distance={30} position={[0, 7, 6]} />
    </group>
  );
};

// ═════════════ Big Data #10 · De los datos a las decisiones ═════════════

/** Casas del barrio de la maqueta (cuadrícula inventada, no el mapa de Snow): 9 × 7 manzanas pequeñas. */
const CASAS: [number, number][] = (() => {
  const r = azar(1854);
  const out: [number, number][] = [];
  for (let i = -4; i <= 4; i++) for (let j = -3; j <= 3; j++) if (i !== 0 || j !== 0) out.push([i * 1.5 + (r() - 0.5) * 0.3, j * 1.5 + (r() - 0.5) * 0.3]);
  return out;
})();
/** Orden fijo de las muertes: casi todas cerca de la bomba (0,0). Se elige con azar ponderado por cercanía, una sola vez. */
const MUERTES: number[] = (() => {
  const r = azar(1855);
  const out: number[] = [];
  for (let k = 0; k < 70; k++) {
    let mejor = 0, puntaje = -1;
    for (let c = 0; c < CASAS.length; c++) {
      const d = Math.hypot(CASAS[c][0], CASAS[c][1]);
      const p = r() * Math.exp(-d / 2.2);
      if (p > puntaje) { puntaje = p; mejor = c; }
    }
    out.push(mejor);
  }
  return out;
})();

/**
 * Maqueta nocturna del barrio con la bomba de agua al centro. Desde `tMuertes` cae una marca (barra roja) sobre una
 * casa cada 0.1 s, en el orden fijo de MUERTES; en `tManija` la manija se levanta y se va (0.6 s) y ya no cae ninguna.
 */
export const BarrioSnow: React.FC<{ s: number; tMuertes: number; tManija: number }> = ({ s, tMuertes, tManija }) => {
  const n = s < tMuertes ? 0 : Math.min(MUERTES.length, Math.floor((Math.min(s, tManija) - tMuertes) / 0.1) + 1);
  const altura = new Array(CASAS.length).fill(0);
  const ultima: number[] = new Array(CASAS.length).fill(-1);
  for (let k = 0; k < n; k++) { altura[MUERTES[k]] += 1; ultima[MUERTES[k]] = k; }
  const quita = clamp01((s - tManija) / 0.6);
  return (
    <group>
      <PisoBD />
      {CASAS.map(([x, z], c) => (
        <group key={c} position={[x, 0, z]}>
          <mesh position={[0, 0.3, 0]}>
            <boxGeometry args={[0.9, 0.6, 0.9]} />
            <meshStandardMaterial color="#1a2238" emissive="#ffcf7a" emissiveIntensity={0.06} />
          </mesh>
          {altura[c] > 0 && (
            <mesh position={[0, 0.6 + altura[c] * 0.09, 0]}>
              <boxGeometry args={[0.32, altura[c] * 0.18, 0.32]} />
              <meshStandardMaterial color="#ff4d4d" emissive="#ff4d4d" emissiveIntensity={0.6 + 2 * pulso(s - tMuertes - ultima[c] * 0.1, 0.2)} toneMapped={false} />
            </mesh>
          )}
        </group>
      ))}
      {/* la bomba */}
      <group>
        <mesh position={[0, 0.7, 0]}>
          <cylinderGeometry args={[0.16, 0.22, 1.4, 16]} />
          <meshStandardMaterial color="#38c8ff" emissive="#38c8ff" emissiveIntensity={0.7} toneMapped={false} />
        </mesh>
        {quita < 1 && (
          <mesh position={[0.32, 1.25 + 2.5 * suaveBD(quita), 0]} rotation={[0, 0, -0.5 + 2 * quita]}>
            <boxGeometry args={[0.6, 0.08, 0.08]} />
            <meshStandardMaterial color="#ffd166" emissive="#ffd166" emissiveIntensity={1.2} toneMapped={false} />
          </mesh>
        )}
      </group>
      <pointLight color="#9fd0ff" intensity={6} distance={20} position={[0, 4, 0]} />
    </group>
  );
};

const NOMBRES_AN = ["DESCRIPTIVO", "DIAGNÓSTICO", "PREDICTIVO", "PRESCRIPTIVO"];
const COL_AN = ["#38c8ff", "#c792ea", "#ffd166", "#3ddc84"];
/** Escalera de 4 escalones de luz. `on` = cuántos están encendidos; el cubo salta (0.5 s) al último encendido. */
export const EscaleraAnalitica: React.FC<{ s: number; tOn: number[] }> = ({ s, tOn }) => {
  const on = tOn.filter((t) => s >= t).length;
  const pos = (i: number): [number, number, number] => [-4.5 + i * 3, 0.4 + i * 0.9, 0];
  let cubo: [number, number, number] = [-7.2, 0.4, 0];
  if (on > 0) {
    const i = on - 1;
    const salto = clamp01((s - tOn[i]) / 0.5);
    const desde: [number, number, number] = i === 0 ? cubo : [pos(i - 1)[0], pos(i - 1)[1] * 2 + 0.45, 0];
    cubo = lerp3(desde, [pos(i)[0], pos(i)[1] * 2 + 0.45, 0], suaveBD(salto), 1.2);
  }
  return (
    <group>
      <PisoBD />
      {NOMBRES_AN.map((n, i) => {
        const p = pos(i);
        const lit = i < on;
        return (
          <group key={n}>
            <mesh position={[p[0], p[1], 0]}>
              <boxGeometry args={[2.8, p[1] * 2, 2.4]} />
              <meshStandardMaterial color="#0d1526" emissive={COL_AN[i]} emissiveIntensity={lit ? 0.45 + 1.2 * pulso(s - tOn[i], 0.3) : 0.04} toneMapped={false} />
            </mesh>
            {lit && <Letrero texto={n} color={COL_AN[i]} pos={[p[0], p[1] * 2 + 1.5, 0]} ancho={2.7} />}
          </group>
        );
      })}
      <mesh position={cubo}>
        <boxGeometry args={[0.7, 0.7, 0.7]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1.1} toneMapped={false} />
      </mesh>
      <pointLight color="#9fd0ff" intensity={8} distance={30} position={[0, 7, 6]} />
    </group>
  );
};

const NOMBRES_KDD = ["SELECCIÓN", "LIMPIEZA", "TRANSFORMACIÓN", "MINERÍA", "INTERPRETACIÓN"];
const KDD_X = [-8, -4, 0, 4, 8];
/** Malos fijos (se van en LIMPIEZA) y elegidos fijos (pasan la SELECCIÓN), de 36 cubos de entrada. */
const KDD_SEL = Array.from({ length: 36 }, (_, i) => i % 3 !== 1);
const KDD_MALO = Array.from({ length: 36 }, (_, i) => i % 7 === 3);
/**
 * Tubería KDD: 5 estaciones. Un lote recorre la línea en ciclos de 1.2 s por estación (6 s por vuelta) desde
 * `tInicio`; en cada estación el lote cambia (menos cubos, sin rojos, en columnas, patrón, foco). Las estaciones se
 * encienden cuando se nombran (`tOn`).
 */
export const TuberiaKDD: React.FC<{ s: number; tInicio: number; tOn: number[] }> = ({ s, tInicio, tOn }) => {
  const t = s - tInicio;
  const est = t < 0 ? -1 : Math.floor(t / 1.2) % 5;
  const fase = t < 0 ? 0 : fr(t / 1.2);
  const x = est < 0 ? -11 : KDD_X[est] + (est < 4 ? 4 * suaveBD(clamp01((fase - 0.65) / 0.35)) : 0);
  const cubos: React.ReactNode[] = [];
  if (est >= 0 && est <= 2) {
    let k = 0;
    for (let i = 0; i < 36; i++) {
      if (est >= 1 && !KDD_SEL[i]) continue;
      if (est >= 2 && KDD_MALO[i]) continue;
      const malo = KDD_MALO[i] && est < 2;
      const p: [number, number, number] = est === 2 ? [x - 0.9 + (k % 4) * 0.6, 0.35 + Math.floor(k / 4) * 0.3, 1.6] : [x - 1 + (i % 6) * 0.4, 0.3 + Math.floor(i / 6) * 0.3, 1.6];
      k++;
      cubos.push(
        <mesh key={i} position={p}>
          <boxGeometry args={[0.24, 0.24, 0.24]} />
          <meshStandardMaterial color={malo ? "#ff4d4d" : est === 0 ? "#8a93b8" : "#38c8ff"} emissive={malo ? "#ff4d4d" : est === 0 ? "#3a4058" : "#38c8ff"} emissiveIntensity={0.6} toneMapped={false} />
        </mesh>,
      );
    }
  }
  return (
    <group>
      <PisoBD />
      <mesh position={[0, 0.05, 1.6]}>
        <boxGeometry args={[21, 0.1, 1.6]} />
        <meshStandardMaterial color="#1a2234" metalness={0.4} roughness={0.7} />
      </mesh>
      {NOMBRES_KDD.map((n, i) => {
        const lit = s >= tOn[i];
        const aqui = est === i && fase < 0.65;
        return (
          <group key={n} position={[KDD_X[i], 0, 0]}>
            <mesh position={[0, 1.6, 0]}>
              <boxGeometry args={[3.2, 3.2, 0.8]} />
              <meshStandardMaterial color="#0d1526" emissive="#38c8ff" emissiveIntensity={lit ? 0.12 + (aqui ? 0.35 : 0) : 0.02} toneMapped={false} />
            </mesh>
            {lit && <Letrero texto={n} color={i === 3 ? "#ffd166" : "#38c8ff"} pos={[0, 3.7, 0]} ancho={0.22 * n.length} />}
          </group>
        );
      })}
      {cubos}
      {est === 3 && (
        <mesh position={[x, 1.2, 1.6]} rotation={[s, s * 0.7, 0]}>
          <icosahedronGeometry args={[0.6, 0]} />
          <meshStandardMaterial color="#ffd166" emissive="#ffd166" emissiveIntensity={1.4} toneMapped={false} />
        </mesh>
      )}
      {est === 4 && (
        <mesh position={[x, 1.3, 1.6]}>
          <sphereGeometry args={[0.55, 24, 16]} />
          <meshStandardMaterial color="#fff6d0" emissive="#fff6d0" emissiveIntensity={2.5 * (0.6 + 0.4 * pulso(fase * 1.2, 0.4))} toneMapped={false} />
        </mesh>
      )}
      <pointLight color="#9fd0ff" intensity={8} distance={30} position={[0, 7, 7]} />
    </group>
  );
};

export const TEMAS_SERIE = ["QUÉ ES BIG DATA", "DATA LAKE", "LAS V", "SQL Y NOSQL", "HDFS", "MAPREDUCE Y SPARK", "ETL", "LA NUBE", "GOBERNANZA", "DECISIONES"];
/**
 * Diez edificios en fila, uno por episodio, que se encienden al nombrarlos (`tOn`). Desde que se enciende el último,
 * un río de paquetes (uno cada 0.3 s, 3 s por recorrido) pasa por los diez y termina en un foco que late con cada llegada.
 */
export const CiudadSerie: React.FC<{ s: number; tOn: number[] }> = ({ s, tOn }) => {
  const X = (i: number) => -13.5 + i * 3;
  const r = azar(2027);
  const alturas = TEMAS_SERIE.map(() => 2.2 + r() * 2.4);
  const tRio = tOn[9];
  const paquetes: React.ReactNode[] = [];
  let ultimaLlegada = -99;
  if (s >= tRio) {
    const kMax = Math.floor((s - tRio) / 0.3);
    for (let k = Math.max(0, kMax - 12); k <= kMax; k++) {
      const a = (s - tRio - k * 0.3) / 3;
      if (a >= 1) { ultimaLlegada = Math.max(ultimaLlegada, tRio + k * 0.3 + 3); continue; }
      if (a < 0) continue;
      paquetes.push(
        <mesh key={k} position={[X(0) + a * (X(9) + 3 - X(0)), 0.5, 2.2]}>
          <boxGeometry args={[0.3, 0.3, 0.3]} />
          <meshStandardMaterial color="#38c8ff" emissive="#38c8ff" emissiveIntensity={1.4} toneMapped={false} />
        </mesh>,
      );
    }
  }
  return (
    <group>
      <PisoBD />
      {TEMAS_SERIE.map((n, i) => {
        const lit = s >= tOn[i];
        return (
          <group key={n} position={[X(i), 0, 0]}>
            <mesh position={[0, alturas[i] / 2, 0]}>
              <boxGeometry args={[1.8, alturas[i], 1.8]} />
              <meshStandardMaterial color="#0d1526" emissive={i === 9 ? "#ffd166" : "#38c8ff"} emissiveIntensity={lit ? 0.35 + 1.3 * pulso(s - tOn[i], 0.3) : 0.03} toneMapped={false} />
            </mesh>
            {lit && <Letrero texto={`${i + 1}`} color={i === 9 ? "#ffd166" : "#dfe6ff"} pos={[0, alturas[i] + 0.8, 0]} ancho={1.6} />}
          </group>
        );
      })}
      {paquetes}
      {s >= tRio && (
        <mesh position={[X(9) + 3, 1.2, 2.2]}>
          <sphereGeometry args={[0.7, 24, 16]} />
          <meshStandardMaterial color="#fff6d0" emissive="#fff6d0" emissiveIntensity={1.2 + 2.5 * pulso(s - ultimaLlegada, 0.15)} toneMapped={false} />
        </mesh>
      )}
      <pointLight color="#9fd0ff" intensity={8} distance={40} position={[0, 8, 8]} />
    </group>
  );
};
