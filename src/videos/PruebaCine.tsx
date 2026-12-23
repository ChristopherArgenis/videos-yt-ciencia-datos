import React, { useMemo } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { Lienzo } from "../kit/three/Lienzo";
import { camaraEn } from "../kit/three/Camara";

// Prueba del look de cine en el Lienzo: el descenso de gradiente como una montaña al atardecer.
// (Superficie de pérdida, la bolita baja siguiendo −∇f.) Composiciones: PruebaCine (con look) y PruebaCineSin.

const f = (x: number, z: number) => 2.4 * Math.tanh(0.05 * (x * x + 1.6 * z * z)) + 0.9 * Math.exp(-((x - 1.2) ** 2 + (z + 0.8) ** 2) / 1.2) + 0.5 * Math.sin(x * 1.3) * Math.cos(z * 1.1) + 0.2;
const grad = (x: number, z: number): [number, number] => {
  const h = 1e-3;
  return [(f(x + h, z) - f(x - h, z)) / (2 * h), (f(x, z + h) - f(x, z - h)) / (2 * h)];
};
// trayectoria del descenso de gradiente (determinista)
const CAMINO: [number, number][] = (() => {
  const p: [number, number][] = [[-3.6, 3.0]];
  for (let i = 0; i < 160; i++) {
    const [x, z] = p[p.length - 1];
    const [gx, gz] = grad(x, z);
    p.push([x - 0.12 * gx, z - 0.12 * gz]);
  }
  return p;
})();

const SOL: [number, number, number] = [-0.62, 0.2, -0.76];

const Terreno: React.FC = () => {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(11, 11, 160, 160).rotateX(-Math.PI / 2);
    const pa = g.attributes.position;
    const col: number[] = [];
    const c = new THREE.Color();
    const bajo = new THREE.Color("#1c3d6e"), medio = new THREE.Color("#2f8f83"), alto = new THREE.Color("#e8c26a");
    for (let i = 0; i < pa.count; i++) {
      const x = pa.getX(i), z = pa.getZ(i), y = f(x, z);
      pa.setY(i, y);
      const t = Math.min(1, y / 3.0);
      c.copy(bajo).lerp(medio, Math.min(1, t * 2)).lerp(alto, Math.max(0, t * 2 - 1));
      col.push(c.r, c.g, c.b);
    }
    g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    g.computeVertexNormals();
    return g;
  }, []);
  return (
    <mesh geometry={geo} receiveShadow castShadow>
      <meshStandardMaterial vertexColors roughness={0.75} metalness={0.05} />
    </mesh>
  );
};

const Cielo: React.FC = () => {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
        uniforms: { sol: { value: new THREE.Vector3(...SOL).normalize() } },
        vertexShader: "varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
        fragmentShader: `uniform vec3 sol; varying vec3 vD;
          void main(){ float y = max(vD.y, 0.0); float s = max(dot(normalize(vD), sol), 0.0);
            vec3 c = mix(vec3(0.95,0.62,0.42), vec3(0.16,0.20,0.42), pow(y, 0.45));
            c += vec3(1.0,0.55,0.25) * pow(s, 6.0) * 0.8 + vec3(1.0,0.8,0.5) * (pow(s, 300.0)*3.0 + smoothstep(0.9993,0.9996,s)*18.0);
            gl_FragColor = vec4(pow(c, vec3(2.2)), 1.0); } // colores en lineal (el look de cine convierte a sRGB al final)`,
      }),
    [],
  );
  return <mesh material={mat} scale={40}><sphereGeometry args={[1, 48, 24]} /></mesh>;
};

const Escena: React.FC<{ cine: boolean }> = ({ cine }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const s = frame / fps;
  const k = Math.min(CAMINO.length - 1, Math.floor((frame / durationInFrames) * 90));
  const [bx, bz] = CAMINO[k];
  const cam = camaraEn(
    [
      [0, { pos: [7.5, 8.2, 9.0], mira: [-0.3, 0.2, -0.5], fov: 36 }],
      [durationInFrames / fps, { pos: [9.0, 6.4, 5.0], mira: [-0.4, 0.2, -0.6], fov: 33 }],
    ],
    s,
  );
  const rastro = CAMINO.slice(0, k + 1);
  return (
    <Lienzo
      cam={cam}
      fondo="#1b2140"
      ambiente={0.25}
      luz={{ pos: [SOL[0] * 10, SOL[1] * 10 + 1.5, SOL[2] * 10], color: "#ffc58a", intensidad: 2.6 }}
      cine={cine ? { exposicion: 1.45, rayos: 0.55, franjas: true } : undefined}
      bruma={cine ? { color: "#c79a86", densidad: 0.012 } : undefined}
    >
      <Cielo />
      <Terreno />
      {rastro.map(([x, z], i) =>
        i % 3 === 0 ? (
          <mesh key={i} position={[x, f(x, z) + 0.05, z]}>
            <sphereGeometry args={[0.045, 10, 8]} />
            <meshBasicMaterial color={new THREE.Color(3, 2.2, 0.8)} toneMapped={false} />
          </mesh>
        ) : null,
      )}
      <mesh position={[bx, f(bx, bz) + 0.2, bz]} castShadow>
        <sphereGeometry args={[0.2, 32, 16]} />
        <meshStandardMaterial color="#ff5d5d" emissive="#ff3b3b" emissiveIntensity={1.6} roughness={0.3} />
      </mesh>
    </Lienzo>
  );
};

export const PruebaCine: React.FC = () => <Escena cine />;
export const PruebaCineSin: React.FC = () => <Escena cine={false} />;
