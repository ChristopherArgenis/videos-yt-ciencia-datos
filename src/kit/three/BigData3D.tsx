import React, { useMemo } from "react";
import * as THREE from "three";
import { azar, Cielo, texBrillo } from "./Espacio";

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
