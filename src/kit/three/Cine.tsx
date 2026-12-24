// «Look de cine» para el Lienzo, adaptado de la skill threejs-cinematic-scenes
// (github.com/michaelheina/threejs-cinematic-skill-for-agents, MIT) y probado en experimentos/isla-flotante.
// Toma el control del dibujo de React Three Fiber (useFrame con prioridad 1): la escena va a un búfer HDR con MSAA ×4,
// luego bloom en 5 niveles, rayos de sol desde la posición del sol en pantalla, Hable ×1.9, el grade de la skill
// (luces cálidas, sombras frías, curva S, +color), viñeta, aberración cromática, distorsión leve, grano y franjas 21:9.
// Todo depende del cuadro de Remotion (el grano también): se puede renderizar cuadro a cuadro.
// OJO: la escena se trata en espacio lineal (como los materiales de three). Un ShaderMaterial propio con colores
// «de pantalla» debe pasarlos a lineal (pow(c, 2.2)) o se verá lavado.
import React, { useEffect, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useCurrentFrame } from "remotion";
import * as THREE from "three";
import type { V3 } from "./Humanoide";

export type CineOpciones = {
  /** Exposición antes de la curva (1 = neutra). */
  exposicion?: number;
  /** Intensidad del bloom (resplandor de lo brillante). */
  bloom?: number;
  /** Umbral de luminancia HDR para el bloom. */
  umbral?: number;
  /** Rayos de sol (0 = sin rayos). */
  rayos?: number;
  /** Dirección HACIA el sol en el mundo (por defecto, la posición de la luz principal). */
  sol?: V3;
  /** Color de los rayos. */
  colorSol?: string;
  /** Fuerza del grade de cine (0 = sin grade, 1 = el de la skill). */
  grade?: number;
  /** Viñeta (0–1). */
  vineta?: number;
  /** Grano de película (0–0.1). */
  grano?: number;
  /** Aberración cromática. */
  aberracion?: number;
  /** Franjas negras 21:9 (formato de cine). */
  franjas?: boolean;
  /** Fundido (0 = negro, 1 = imagen). */
  fundido?: number;
  /** Levantamiento de negros del grade (1 = el de la skill, gris de película; 0 = negro puro, para escenas de noche). */
  negros?: number;
};

const DEF: Required<Omit<CineOpciones, "sol">> = {
  exposicion: 1.5,
  bloom: 0.16,
  umbral: 1.3,
  rayos: 0.4,
  colorSol: "#ffcc8c",
  grade: 1,
  vineta: 0.38,
  grano: 0.045,
  aberracion: 0.0028,
  franjas: false,
  fundido: 1,
  negros: 1,
};

const VS = "in vec3 position; out vec2 vUv; void main(){ vUv = position.xy*0.5+0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }";
const BRIGHT = "uniform sampler2D t; uniform float th; void main(){ vec3 c = min(texture(t, vUv).rgb, vec3(14.0)); float l = dot(c, vec3(0.2126,0.7152,0.0722)); o = vec4(c * smoothstep(th, th*2.2, l), 1.0); }";
const BLUR = "uniform sampler2D t; uniform vec2 dir; void main(){ vec3 s = texture(t, vUv).rgb*0.227; s += (texture(t, vUv+dir*1.384).rgb + texture(t, vUv-dir*1.384).rgb)*0.316; s += (texture(t, vUv+dir*3.230).rgb + texture(t, vUv-dir*3.230).rgb)*0.070; o = vec4(s, 1.0); }";
const RAYS = `uniform sampler2D t; uniform vec2 sun; uniform float on;
  void main(){ vec2 d = (vUv - sun) / 48.0 * 0.92; vec2 uv = vUv; float w = 1.0; vec3 s = vec3(0.0);
    for (int i=0;i<48;i++){ uv -= d; s += texture(t, uv).rgb * w; w *= 0.955; }
    o = vec4(s / 20.0 * on, 1.0); }`;
const FINAL = `uniform sampler2D tS, b0, b1, b2, b3, b4, tR; uniform float bar, exposure, fade, frame, rays, bloom, grade, vig, grain, ca, lift;
  uniform vec3 sunCol; uniform vec2 res;
  vec3 hable(vec3 x){ const float A=0.15,B=0.50,C=0.10,D=0.20,E=0.02,F=0.30; return ((x*(A*x+C*B)+D*E)/(x*(A*x+B)+D*F))-E/F; }
  float h12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
  void main(){
    if (vUv.y < bar || vUv.y > 1.0 - bar) { o = vec4(0.0, 0.0, 0.0, 1.0); return; }
    vec2 su = vec2(vUv.x, (vUv.y - bar) / (1.0 - 2.0*bar));
    vec2 cc = su - 0.5;
    su += cc * dot(cc, cc) * 0.05;
    vec2 co = cc * ca;
    vec3 col = vec3(texture(tS, su + co).r, texture(tS, su).g, texture(tS, su - co).b);
    vec3 bl = texture(b0, su).rgb*0.30 + texture(b1, su).rgb*0.45 + texture(b2, su).rgb*0.65 + texture(b3, su).rgb*0.85 + texture(b4, su).rgb*1.0;
    col += bl * bloom;
    col += texture(tR, su).rgb * rays * sunCol;
    col *= exposure;
    col = hable(col * 1.9) / hable(vec3(11.2));
    vec3 g = col;
    float l = dot(g, vec3(0.2126,0.7152,0.0722));
    g *= mix(vec3(0.98,1.0,1.03), vec3(1.045,1.0,0.91), smoothstep(0.12,0.70,l));
    g  = mix(g, g*vec3(0.90,0.985,1.10), (1.0-smoothstep(0.0,0.38,l))*0.65);
    g  = g*(1.0-0.012*lift) + vec3(0.009,0.010,0.012)*lift;
    g  = clamp(g, 0.0, 1.0);
    g  = mix(g, g*g*(3.0-2.0*g), 0.50);
    g  = mix(vec3(l), g, 1.12);
    col = mix(clamp(col, 0.0, 1.0), g, grade);
    col *= 1.0 - vig * smoothstep(0.25, 0.85, length(cc * vec2(1.0, 0.75)) * 1.25);
    col = pow(max(col, 0.0), vec3(1.0/2.2));
    vec2 gp = floor(su * res / 1.35);
    col += (h12(gp + frame*17.13) - 0.5) * grain;
    o = vec4(col * fade, 1.0);
  }`;

function rt(w: number, h: number, o: THREE.RenderTargetOptions = {}) {
  return new THREE.WebGLRenderTarget(Math.max(1, w | 0), Math.max(1, h | 0), {
    type: THREE.HalfFloatType,
    format: THREE.RGBAFormat,
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    depthBuffer: false,
    ...o,
  });
}

/** Va dentro del <Lienzo cine>: dibuja la escena con la cadena de post de cine. */
export const Cine: React.FC<{ opciones: CineOpciones; solPorDefecto: V3 }> = ({ opciones, solPorDefecto }) => {
  const gl = useThree((s) => s.gl);
  const size = useThree((s) => s.size);
  const frame = useCurrentFrame();
  const o = { ...DEF, ...opciones };
  const W = size.width;
  const H = o.franjas ? Math.round(W / 2.3333) : size.height;

  const P = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
    const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const mk = (frag: string, uniforms: Record<string, THREE.IUniform>) => {
      const mat = new THREE.RawShaderMaterial({
        glslVersion: THREE.GLSL3,
        vertexShader: VS,
        fragmentShader: "precision highp float;\nin vec2 vUv; layout(location=0) out vec4 o;\n" + frag,
        uniforms,
        depthTest: false,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.frustumCulled = false;
      return {
        u: mat.uniforms,
        run: (target: THREE.WebGLRenderTarget | null) => {
          gl.setRenderTarget(target);
          gl.render(mesh, cam);
        },
        dispose: () => mat.dispose(),
      };
    };
    const escena = rt(W, H, { depthBuffer: true, samples: 4 });
    const niveles = [2, 4, 8, 16, 32].map((d) => [rt(W / d, H / d), rt(W / d, H / d)] as const);
    const rRayos = rt(W / 4, H / 4);
    const bright = mk(BRIGHT, { t: { value: null }, th: { value: 1.3 } });
    const blur = mk(BLUR, { t: { value: null }, dir: { value: new THREE.Vector2() } });
    const rays = mk(RAYS, { t: { value: null }, sun: { value: new THREE.Vector2() }, on: { value: 0 } });
    const final = mk(FINAL, {
      tS: { value: escena.texture },
      b0: { value: niveles[0][0].texture },
      b1: { value: niveles[1][0].texture },
      b2: { value: niveles[2][0].texture },
      b3: { value: niveles[3][0].texture },
      b4: { value: niveles[4][0].texture },
      tR: { value: rRayos.texture },
      bar: { value: 0 },
      exposure: { value: 1 },
      fade: { value: 1 },
      frame: { value: 0 },
      rays: { value: 0.4 },
      bloom: { value: 0.16 },
      grade: { value: 1 },
      vig: { value: 0.38 },
      grain: { value: 0.045 },
      ca: { value: 0.0028 },
      lift: { value: 1 },
      sunCol: { value: new THREE.Vector3(1, 0.8, 0.55) },
      res: { value: new THREE.Vector2(W, H) },
    });
    return { escena, niveles, rRayos, bright, blur, rays, final, geo };
  }, [gl, W, H]);

  useEffect(
    () => () => {
      P.escena.dispose();
      P.rRayos.dispose();
      P.niveles.forEach(([a, b]) => {
        a.dispose();
        b.dispose();
      });
      [P.bright, P.blur, P.rays, P.final].forEach((p) => p.dispose());
      P.geo.dispose();
    },
    [P],
  );

  const sol = new THREE.Vector3(...(o.sol ?? solPorDefecto)).normalize();
  const colSol = new THREE.Color(o.colorSol);

  useFrame(({ scene, camera }) => {
    const tm = gl.toneMapping;
    gl.toneMapping = THREE.NoToneMapping;
    const pc = camera as THREE.PerspectiveCamera;
    const asp = pc.aspect;
    if (o.franjas && pc.isPerspectiveCamera) {
      pc.aspect = W / H;
      pc.updateProjectionMatrix();
    }
    gl.setRenderTarget(P.escena);
    gl.clear();
    gl.render(scene, camera);
    // bloom
    P.bright.u.t.value = P.escena.texture;
    P.bright.u.th.value = o.umbral;
    P.bright.run(P.niveles[0][0]);
    P.niveles.forEach(([a, b], k) => {
      if (k > 0) {
        P.blur.u.t.value = P.niveles[k - 1][0].texture;
        (P.blur.u.dir.value as THREE.Vector2).set(0, 0);
        P.blur.run(a);
      }
      P.blur.u.t.value = a.texture;
      (P.blur.u.dir.value as THREE.Vector2).set(1 / a.width, 0);
      P.blur.run(b);
      P.blur.u.t.value = b.texture;
      (P.blur.u.dir.value as THREE.Vector2).set(0, 1 / a.height);
      P.blur.run(a);
    });
    // rayos de sol
    const sp = sol.clone().multiplyScalar(500).add(camera.position).project(camera);
    const mira = camera.getWorldDirection(new THREE.Vector3());
    const frente = sol.dot(mira);
    P.rays.u.t.value = P.niveles[1][0].texture;
    (P.rays.u.sun.value as THREE.Vector2).set(sp.x * 0.5 + 0.5, sp.y * 0.5 + 0.5);
    P.rays.u.on.value = o.rayos > 0 && frente > 0 ? Math.min(1, frente * 2.5) : 0;
    P.rays.run(P.rRayos);
    // composición final
    const u = P.final.u;
    u.bar.value = o.franjas ? (size.height - H) / 2 / size.height : 0;
    u.exposure.value = o.exposicion;
    u.fade.value = o.fundido;
    u.frame.value = frame;
    u.rays.value = o.rayos;
    u.bloom.value = o.bloom;
    u.grade.value = o.grade;
    u.vig.value = o.vineta;
    u.grain.value = o.grano;
    u.ca.value = o.aberracion;
    u.lift.value = o.negros;
    (u.sunCol.value as THREE.Vector3).set(colSol.r, colSol.g, colSol.b);
    gl.setRenderTarget(null);
    P.final.run(null); // las franjas (si las hay) las pinta el shader
    gl.toneMapping = tm;
    if (o.franjas && pc.isPerspectiveCamera) {
      pc.aspect = asp;
      pc.updateProjectionMatrix();
    }
  }, 1);

  return null;
};
