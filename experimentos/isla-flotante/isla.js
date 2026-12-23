// Isla flotante · cortometraje de 30 s en three.js, siguiendo la skill «threejs-cinematic-scenes»
// (github.com/michaelheina/threejs-cinematic-skill-for-agents, MIT): luz de hora dorada detrás del héroe,
// bruma azul-gris lejos del sol y cálida hacia él, cadena de post (bloom, rayos de sol, Hable, grade de cine,
// viñeta, aberración, grano), 21:9 dentro de 16:9, y TODO es función pura del tiempo T (se renderiza cuadro a cuadro).
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const Q = new URLSearchParams(location.search);
const CW = +(Q.get('w') || 1920), CH = +(Q.get('h') || 1080);
const SW = CW, SH = Math.round(CW / 2.3333); // área 21:9
const BAR = (CH - SH) / 2 / CH;

// ───────────── ruido determinista ─────────────
function mulberry32(a) { return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const hash3 = (x, y, z) => { let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(z | 0, 1274126177); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const sm = (t) => t * t * (3 - 2 * t);
function n3(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const fx = sm(x - xi), fy = sm(y - yi), fz = sm(z - zi);
  const L = (a, b, t) => a + (b - a) * t;
  const c = (dx, dy, dz) => hash3(xi + dx, yi + dy, zi + dz);
  return L(L(L(c(0, 0, 0), c(1, 0, 0), fx), L(c(0, 1, 0), c(1, 1, 0), fx), fy), L(L(c(0, 0, 1), c(1, 0, 1), fx), L(c(0, 1, 1), c(1, 1, 1), fx), fy), fz);
}
const fbm3 = (x, y, z, o = 4) => { let s = 0, a = 0.5, f = 1; for (let i = 0; i < o; i++) { s += a * n3(x * f, y * f, z * f); f *= 2.03; a *= 0.5; } return s / (1 - Math.pow(0.5, o)); };
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// ───────────── mundo ─────────────
const SUN = new THREE.Vector3(0.77, 0.165, -0.61).normalize(); // 9.5° sobre el horizonte, detrás de la isla en el plano general
const SUNCOL = new THREE.Color(1.0, 0.74, 0.47); // color del sol bajo (transmitancia ~10°)
const HAZE_COOL = new THREE.Vector3(0.56, 0.63, 0.75);
const HAZE_WARM = new THREE.Vector3(1.05, 0.76, 0.52);
const rEdge = (a) => 52 * (1 + 0.12 * Math.sin(3 * a + 1) + 0.07 * Math.sin(7 * a + 2) + 0.04 * Math.sin(13 * a + 0.5));
const TOWER = new THREE.Vector2(14, -12);
const FALL_A = 0.92; // ángulo de la cascada (hacia la cámara del plano 2)
const EDGE_F = new THREE.Vector2(Math.cos(FALL_A), Math.sin(FALL_A)).multiplyScalar(rEdge(FALL_A));
const POND = EDGE_F.clone().multiplyScalar(0.62);
const POND_R = 6.5, POND_Y = 0.6;
function distSeg(px, pz, a, b) { const abx = b.x - a.x, abz = b.y - a.y; const t = Math.max(0, Math.min(1, ((px - a.x) * abx + (pz - a.y) * abz) / (abx * abx + abz * abz))); return Math.hypot(px - a.x - abx * t, pz - a.y - abz * t); }
function heightAt(x, z) {
  const r = Math.hypot(x, z), a = Math.atan2(z, x), t = r / rEdge(a);
  let h = 6.5 * fbm3(x * 0.028 + 3, 0.5, z * 0.028 + 7) - 1.5 + 4.5 * Math.exp(-((x - TOWER.x) ** 2 + (z - TOWER.y) ** 2) / 380);
  h *= 1 - 0.65 * smooth(0.7, 1.0, t);
  h -= 2.2 * smooth(0.93, 1.0, t);
  const dp = Math.hypot(x - POND.x, z - POND.y);
  const pondH = POND_Y - 1.4 * (1 - Math.min(1, dp / POND_R));
  h = h * smooth(POND_R - 0.5, POND_R + 5, dp) + Math.min(h, pondH) * (1 - smooth(POND_R - 0.5, POND_R + 5, dp));
  const dc = distSeg(x, z, POND, EDGE_F);
  if (dp > POND_R * 0.8) h -= 0.9 * (1 - smooth(0.8, 3.2, dc));
  return h;
}

// ───────────── renderer y escena ─────────────
const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(1);
renderer.setSize(CW, CH);
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
renderer.toneMapping = THREE.NoToneMapping;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xffffff, 1, 2); // solo activa USE_FOG; el trozo de niebla se reemplaza abajo
const camera = new THREE.PerspectiveCamera(30, SW / SH, 0.5, 9000);

// atmósfera: bruma azul-gris lejos del sol, cálida hacia él (reemplaza los trozos de niebla de three)
const FOGU = { uSunV: { value: new THREE.Vector3() }, uHazeCool: { value: HAZE_COOL }, uHazeWarm: { value: HAZE_WARM }, uFogD: { value: 0.00072 } };
THREE.ShaderChunk.fog_pars_vertex = '#ifdef USE_FOG\n varying vec3 vAtmoV;\n#endif\n';
THREE.ShaderChunk.fog_vertex = '#ifdef USE_FOG\n vAtmoV = mvPosition.xyz;\n#endif\n';
THREE.ShaderChunk.fog_pars_fragment = '#ifdef USE_FOG\n varying vec3 vAtmoV;\n uniform vec3 uSunV, uHazeCool, uHazeWarm;\n uniform float uFogD;\n#endif\n';
THREE.ShaderChunk.fog_fragment = `#ifdef USE_FOG
  float dA = length(vAtmoV); vec3 vdA = vAtmoV / max(dA, 1e-3);
  float saA = max(dot(vdA, uSunV), 0.0);
  vec3 hzA = mix(uHazeCool, uHazeWarm, saA * saA * saA);
  float fA = 1.0 - exp(-dA * uFogD);
  gl_FragColor.rgb = min(mix(gl_FragColor.rgb, hzA, fA), vec3(14.0));
#endif`;
const patchFn = (s) => Object.assign(s.uniforms, FOGU);
const patch = (m) => { m.onBeforeCompile = patchFn; return m; };

// luces
const sunLight = new THREE.DirectionalLight(SUNCOL, 3.4);
sunLight.position.copy(SUN).multiplyScalar(220);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
Object.assign(sunLight.shadow.camera, { left: -80, right: 80, top: 80, bottom: -80, near: 10, far: 520 });
sunLight.shadow.bias = -0.0006;
sunLight.shadow.normalBias = 0.4;
scene.add(sunLight, sunLight.target);
scene.add(new THREE.HemisphereLight(new THREE.Color(0.42, 0.52, 0.72), new THREE.Color(0.62, 0.5, 0.42), 1.05));

// GLSL común
const NOISE = /* glsl */ `
float hash2(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.0-2.0*f);
  return mix(mix(hash2(i), hash2(i+vec2(1,0)), u.x), mix(hash2(i+vec2(0,1)), hash2(i+vec2(1,1)), u.x), u.y); }
float fbm(vec2 p){ float s=0.0, a=0.5; mat2 R=mat2(0.8,-0.6,0.6,0.8); for(int i=0;i<5;i++){ s+=a*vnoise(p); p=R*p*2.02+17.1; a*=0.5; } return s/0.97; }
vec3 hazeCol(vec3 d, vec3 sun, vec3 cool, vec3 warm){ float s=max(dot(d,sun),0.0); return mix(cool, warm, s*s*s); }
`;
const U = { uT: { value: 0 }, uSun: { value: SUN }, uSunCol: { value: new THREE.Vector3(SUNCOL.r, SUNCOL.g, SUNCOL.b) }, uCool: { value: HAZE_COOL }, uWarm: { value: HAZE_WARM }, uCam: { value: new THREE.Vector3() } };

// ───────────── cielo (dentro de la pasada de escena, como pide la skill) ─────────────
const sky = new THREE.Mesh(new THREE.SphereGeometry(8000, 64, 32), new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false, uniforms: U,
  vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }',
  fragmentShader: NOISE + /* glsl */ `
  uniform vec3 uSun, uSunCol, uCool, uWarm, uCam; uniform float uT; varying vec3 vW;
  void main(){
    vec3 d = normalize(vW - uCam);
    float mu = dot(d, uSun);
    float y = d.y;
    vec3 zen = vec3(0.18, 0.28, 0.50);
    float hor = pow(1.0 - max(y, 0.0), 5.0);
    vec3 col = mix(zen, uCool * 1.02, hor);
    float anti = max(-mu, 0.0);                                             // cinturón rosado del lado opuesto al sol
    col += vec3(0.30, 0.16, 0.18) * anti * exp(-abs(y - 0.08) * 9.0);
    float s = max(mu, 0.0);
    col += uWarm * (0.55*pow(s, 4.0)*pow(1.0-max(y,0.0), 3.0) + 0.35*pow(s, 24.0));
    col += uSunCol * (2.2*pow(s, 380.0) + 0.9*pow(s, 60.0));
    col += uSunCol * 26.0 * smoothstep(0.99955, 0.99975, mu);
    // cirros altos, iluminados por el sol
    if (y > 0.015) {
      vec2 p = d.xz / (y + 0.06) * 1.6 + vec2(uT*0.006, 0.0);
      float c = fbm(p*vec2(1.0, 3.2)) ; c = smoothstep(0.55, 0.85, c) * smoothstep(0.015, 0.12, y);
      vec3 cc = mix(vec3(0.85,0.82,0.86), uSunCol*1.8, pow(s, 6.0)) ;
      col = mix(col, cc, c*0.55);
    }
    // bajo el horizonte: el mar de nubes lejano fundido en bruma
    if (y < 0.0) col = mix(hazeCol(d, uSun, uCool, uWarm)*0.98, vec3(0.6,0.62,0.72), smoothstep(0.0, -0.4, y)*0.4);
    gl_FragColor = vec4(min(col, vec3(30.0)), 1.0);
  }`,
}));
sky.renderOrder = -10;
scene.add(sky);

// ───────────── mar de nubes: capas apiladas con fbm (barato en SwiftShader), sombreado por gradiente hacia el sol ─────────────
const clouds = [];
const NCL = 14;
for (let i = 0; i < NCL; i++) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(9000, 9000, 1, 1).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide,
    uniforms: { ...U, uL: { value: i / (NCL - 1) } },
    vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }',
    fragmentShader: NOISE + /* glsl */ `
    uniform vec3 uSun, uSunCol, uCool, uWarm, uCam; uniform float uT, uL; varying vec3 vW;
    float dens(vec2 p){ float big = fbm(p*0.22 + 3.7); float b = 1.0 - abs(2.0*vnoise(p*1.3) - 1.0); return 0.50*fbm(p) + 0.55*big + 0.16*b; }
    void main(){
      vec2 p = vW.xz * 0.0050 + vec2(uT*0.012, uT*0.005);
      float d = dens(p);
      float thr = 0.47 + uL*0.20;
      float a = smoothstep(thr, thr + 0.07, d);
      if (a < 0.003) discard;
      float dl = dens(p + normalize(uSun.xz) * 0.06);
      float shade = clamp((d - dl) * 7.0 + 0.45, 0.0, 1.0);      // más claro donde la nube «mira» al sol
      vec3 v = vW - uCam; float dist = length(v); vec3 vd = v / dist;
      float s = max(dot(vd, uSun), 0.0);
      vec3 shadow = vec3(0.30, 0.33, 0.48);
      vec3 lit = vec3(1.05, 0.84, 0.66) * 1.35;
      float k = clamp(0.25 + 0.55*uL + 0.6*(shade - 0.5), 0.0, 1.0);
      vec3 col = mix(shadow, lit, k);
      col += uSunCol * (1.8*pow(s, 12.0) + 0.35*pow(s, 3.0)) * (0.3 + (1.0-a)*1.6) * uL;    // borde plateado a contraluz
      vec2 q = vW.xz + uSun.xz / uSun.y * (-8.0 - vW.y);         // sombra de la isla
      col *= mix(0.5, 1.0, smoothstep(26.0, 60.0, length(q)));
      float f = 1.0 - exp(-dist * 0.00048);
      col = mix(col, hazeCol(vd, uSun, uCool, uWarm), f);
      gl_FragColor = vec4(col, a * (0.35 + 0.65*uL));
    }`,
  }));
  m.position.y = -128 + i * 4.2;
  m.renderOrder = -5 + i;
  clouds.push(m);
  scene.add(m);
}

// ───────────── la isla ─────────────
const island = new THREE.Group();
scene.add(island);
{ // superficie: anillos polares hasta el borde irregular
  const R = 56, S = 200;
  const pos = [], col = [], idx = [];
  const c = new THREE.Color();
  for (let i = 0; i <= R; i++) {
    for (let j = 0; j < S; j++) {
      const a = (j / S) * Math.PI * 2, t = Math.pow(i / R, 0.85), r = t * rEdge(a);
      const x = Math.cos(a) * r, z = Math.sin(a) * r, y = heightAt(x, z);
      pos.push(x, y, z);
      const n = fbm3(x * 0.08, 1.3, z * 0.08, 3), n2 = n3(x * 0.4, 2.2, z * 0.4);
      c.setRGB(0.20 + 0.10 * n, 0.36 + 0.14 * n, 0.10 + 0.04 * n2);
      if (n2 > 0.78) c.setRGB(0.55, 0.50, 0.22); // claros secos
      const dp = Math.hypot(x - POND.x, z - POND.y);
      if (dp < POND_R + 1.2) c.lerp(new THREE.Color(0.42, 0.36, 0.24), 1 - smooth(POND_R - 1, POND_R + 1.2, dp));
      if (t > 0.97) c.lerp(new THREE.Color(0.30, 0.22, 0.13), smooth(0.97, 1.0, t));
      col.push(c.r, c.g, c.b);
    }
  }
  for (let i = 0; i < R; i++) for (let j = 0; j < S; j++) {
    const a = i * S + j, b = i * S + ((j + 1) % S), c2 = (i + 1) * S + j, d = (i + 1) * S + ((j + 1) % S);
    idx.push(a, b, c2, b, d, c2);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx); g.computeVertexNormals();
  const top = new THREE.Mesh(g, patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92 })));
  top.receiveShadow = true; top.castShadow = true;
  island.add(top);
}
{ // la roca de abajo: cono dentado con estratos
  const K = 64, S = 200;
  const pos = [], col = [], idx = [];
  const c = new THREE.Color();
  for (let k = 0; k <= K; k++) {
    const u = k / K;
    for (let j = 0; j < S; j++) {
      const a = (j / S) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
      const re = rEdge(a);
      const ex = ca * re, ez = sa * re, y0 = heightAt(ex, ez);
      const jag = 0.80 + 0.34 * fbm3(ca * 2.2, u * 5.0, sa * 2.2, 4) + 0.12 * n3(ca * 9, u * 26, sa * 9);
      const depth = 78 * (0.85 + 0.3 * fbm3(ca * 1.5 + 5, 0, sa * 1.5)) ;
      const jg = u < 0.3 ? Math.min(jag, 1.0 - 0.02 * smooth(0.0, 0.1, u)) : jag;
      const rf = Math.max(0.015, Math.pow(1 - u, 1.25)) * (u < 0.02 ? 1 : 1 + (jg - 1) * smooth(0.02, 0.12, u)) * (1 + 0.06 * Math.sin(u * 40 + a * 3) * u);
      const y = y0 - u * depth - (u > 0.85 ? 10 * (u - 0.85) / 0.15 * n3(ca * 4, 9, sa * 4) : 0);
      pos.push(ca * re * rf, y, sa * re * rf);
      const band = 0.5 + 0.5 * Math.sin(y * 0.85 + 2.4 * fbm3(ca * 2, y * 0.05, sa * 2, 2));
      const nn = 0.7 + 0.45 * n3(ca * 14, y * 0.6, sa * 14);
      c.setRGB(0.20 + 0.26 * band, 0.14 + 0.18 * band, 0.10 + 0.10 * band).multiplyScalar(nn);
      if (u < 0.05) c.lerp(new THREE.Color(0.16, 0.11, 0.07), 1 - u / 0.05); // suelo oscuro bajo el pasto
      if (u < 0.012) c.setRGB(0.22, 0.34, 0.11); // labio de pasto
      col.push(c.r, c.g, c.b);
    }
  }
  for (let k = 0; k < K; k++) for (let j = 0; j < S; j++) {
    const a = k * S + j, b = k * S + ((j + 1) % S), c2 = (k + 1) * S + j, d = (k + 1) * S + ((j + 1) % S);
    idx.push(a, b, c2, b, d, c2);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx); g.computeVertexNormals();
  const rock = new THREE.Mesh(g, patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 })));
  rock.castShadow = true; rock.receiveShadow = true;
  island.add(rock);
}
// estanque
{
  const w = new THREE.Mesh(new THREE.CircleGeometry(POND_R - 0.2, 48).rotateX(-Math.PI / 2), patch(new THREE.MeshStandardMaterial({ color: new THREE.Color(0.28, 0.42, 0.52), roughness: 0.06, metalness: 0.0, emissive: new THREE.Color(0.30, 0.40, 0.55) })));
  w.position.set(POND.x, POND_Y - 0.05, POND.y);
  w.receiveShadow = true;
  island.add(w);
}
// árboles (instanciados)
const rng = mulberry32(2125);
{
  const coneG = mergeGeometries([
    new THREE.ConeGeometry(2.2, 3.6, 9).translate(0, 3.0, 0),
    new THREE.ConeGeometry(1.75, 3.2, 9).translate(0, 4.9, 0),
    new THREE.ConeGeometry(1.2, 2.8, 9).translate(0, 6.6, 0),
  ]);
  const trunkG = new THREE.CylinderGeometry(0.22, 0.32, 1.8, 6).translate(0, 0.9, 0);
  const blobG = mergeGeometries([
    new THREE.IcosahedronGeometry(2.2, 1).translate(0, 3.6, 0),
    new THREE.IcosahedronGeometry(1.6, 1).translate(1.1, 4.4, 0.4),
    new THREE.IcosahedronGeometry(1.5, 1).translate(-0.9, 4.6, -0.5),
  ]);
  const N = 150;
  const pines = new THREE.InstancedMesh(coneG, patch(new THREE.MeshStandardMaterial({ roughness: 0.85, flatShading: true })), N);
  const blobs = new THREE.InstancedMesh(blobG, patch(new THREE.MeshStandardMaterial({ roughness: 0.85, flatShading: true })), N);
  const trunks = new THREE.InstancedMesh(trunkG, patch(new THREE.MeshStandardMaterial({ color: 0x4a3324, roughness: 0.9 })), 2 * N);
  let np = 0, nb = 0, nt = 0;
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), p = new THREE.Vector3(), c = new THREE.Color();
  for (let tries = 0; tries < 4000 && np + nb < 2 * N - 4; tries++) {
    const a = rng() * Math.PI * 2, t = Math.sqrt(rng()) * 0.9, r = t * rEdge(a);
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (Math.hypot(x - POND.x, z - POND.y) < POND_R + 2.5) continue;
    if (distSeg(x, z, POND, EDGE_F) < 3.5) continue;
    if (Math.hypot(x - TOWER.x, z - TOWER.y) < 8) continue;
    if (fbm3(x * 0.05, 4, z * 0.05, 2) < 0.42 && rng() < 0.7) continue; // bosquecillos y claros
    const y = heightAt(x, z) - 0.2, s = 0.75 + rng() * 0.75;
    q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rng() * 6.28);
    sc.set(s, s * (0.85 + rng() * 0.35), s); p.set(x, y, z);
    m.compose(p, q, sc);
    const pine = rng() < 0.62;
    if (pine && np < N) { pines.setMatrixAt(np, m); c.setRGB(0.10 + rng() * 0.05, 0.24 + rng() * 0.08, 0.10 + rng() * 0.04); pines.setColorAt(np++, c); }
    else if (!pine && nb < N) { blobs.setMatrixAt(nb, m); const au = rng() < 0.25; c.setRGB(au ? 0.62 : 0.22 + rng() * 0.08, au ? 0.36 : 0.40 + rng() * 0.1, au ? 0.12 : 0.12); blobs.setColorAt(nb++, c); }
    else continue;
    trunks.setMatrixAt(nt++, m);
  }
  pines.count = np; blobs.count = nb; trunks.count = nt;
  for (const im of [pines, blobs, trunks]) { im.castShadow = true; im.receiveShadow = true; island.add(im); }
}
// rocas sobre el pasto
{
  const g = new THREE.DodecahedronGeometry(1, 1);
  const im = new THREE.InstancedMesh(g, patch(new THREE.MeshStandardMaterial({ color: 0x8a8278, roughness: 0.95, flatShading: true })), 22);
  const m = new THREE.Matrix4();
  for (let i = 0; i < 22; i++) {
    const a = rng() * 6.28, r = (0.3 + rng() * 0.65) * rEdge(a), x = Math.cos(a) * r, z = Math.sin(a) * r;
    const s = 0.5 + rng() * 1.4;
    m.compose(new THREE.Vector3(x, heightAt(x, z), z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rng(), rng(), rng())), new THREE.Vector3(s, s * 0.7, s));
    im.setMatrixAt(i, m);
  }
  im.castShadow = true; im.receiveShadow = true; island.add(im);
}
// la torre (escala humana: ventanas encendidas)
{
  const y0 = heightAt(TOWER.x, TOWER.y) - 0.5;
  const stone = patch(new THREE.MeshStandardMaterial({ color: new THREE.Color(0.62, 0.56, 0.48), roughness: 0.9 }));
  const roof = patch(new THREE.MeshStandardMaterial({ color: new THREE.Color(0.42, 0.16, 0.11), roughness: 0.75, flatShading: true }));
  const lamp = patch(new THREE.MeshStandardMaterial({ color: 0x000000, emissive: new THREE.Color(1.0, 0.62, 0.28), emissiveIntensity: 7 }));
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.5, 13, 14), stone); body.position.y = 6.5;
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(2.7, 2.7, 0.8, 14), stone); ring.position.y = 13.2;
  const cap = new THREE.Mesh(new THREE.ConeGeometry(3.1, 4.6, 14), roof); cap.position.y = 15.9;
  const base = new THREE.Mesh(new THREE.BoxGeometry(6.5, 3.2, 5), stone); base.position.set(-3.4, 1.6, 1.2);
  const baseRoof = new THREE.Mesh(new THREE.ConeGeometry(4.3, 2.2, 4).rotateY(Math.PI / 4).scale(1.1, 1, 0.85), roof); baseRoof.position.set(-3.4, 4.3, 1.2);
  g.add(body, ring, cap, base, baseRoof);
  for (const [yy, aa] of [[10.5, 2.2], [6.8, 2.6], [10.5, 3.9]]) {
    const w = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.1, 0.3), lamp);
    w.position.set(Math.cos(aa) * 2.05, yy, Math.sin(aa) * 2.05); w.lookAt(0, yy, 0); g.add(w);
  }
  const w2 = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.9, 0.2), lamp); w2.position.set(-3.4, 1.7, 3.72); g.add(w2);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  g.position.set(TOWER.x, y0, TOWER.y);
  island.add(g);
}

// arroyo y cascada
const water = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false, uniforms: U,
  vertexShader: 'attribute vec2 aUv; varying vec2 vUv; varying vec3 vW; void main(){ vUv = aUv; vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }',
  fragmentShader: NOISE + /* glsl */ `
  uniform vec3 uSun, uSunCol, uCool, uWarm, uCam; uniform float uT; varying vec2 vUv; varying vec3 vW;
  void main(){
    float fall = step(0.0, vUv.y);
    float yy = abs(vUv.y);
    float st = vnoise(vec2(vUv.x*22.0, yy*9.0 - uT*3.2)) * 0.6 + vnoise(vec2(vUv.x*60.0, yy*22.0 - uT*5.5))*0.4;
    float edge = smoothstep(0.0, 0.08 + 0.1*vnoise(vec2(yy*12.0, 1.0)), vUv.x) * smoothstep(1.0, 0.92 - 0.1*vnoise(vec2(yy*12.0, 7.0)), vUv.x);
    float fade = mix(1.0, 1.0 - smoothstep(0.35, 1.0, yy), fall);
    float a = edge * fade * mix(0.85, 0.35 + 0.6*st, fall);
    vec3 v = vW - uCam; float dist = length(v); vec3 vd = v/dist;
    float s = max(dot(vd, uSun), 0.0);
    vec3 col = mix(vec3(0.42, 0.58, 0.68), vec3(0.95, 0.97, 1.0), st*fall + 0.3) * 0.95;
    col += uSunCol * (0.6*pow(s, 6.0) + 0.25);
    col = mix(col, hazeCol(vd, uSun, uCool, uWarm), 1.0 - exp(-dist*0.00072));
    gl_FragColor = vec4(col, a);
  }`,
});
{
  const pts = [], uvs = [], idx = [];
  const dir = new THREE.Vector2(EDGE_F.x - POND.x, EDGE_F.y - POND.y).normalize();
  const side = new THREE.Vector2(-dir.y, dir.x);
  const N1 = 40, N2 = 90;
  // arroyo sobre la isla (v < 0)
  for (let i = 0; i <= N1; i++) {
    const t = i / N1;
    const cx = POND.x + (EDGE_F.x - POND.x) * (0.08 + 0.92 * t) + side.x * Math.sin(t * 5) * 0.8;
    const cz = POND.y + (EDGE_F.y - POND.y) * (0.08 + 0.92 * t) + side.y * Math.sin(t * 5) * 0.8;
    const w = 1.6 + 0.3 * t;
    for (const s of [-1, 1]) { const x = cx + side.x * w * s, z = cz + side.y * w * s; pts.push(x, Math.max(heightAt(cx, cz), heightAt(x, z)) + 0.18, z); uvs.push((s + 1) / 2, -1 + t); }
  }
  // cascada (v ≥ 0): cae en parábola y se abre
  const e = new THREE.Vector3(EDGE_F.x, heightAt(EDGE_F.x, EDGE_F.y) + 0.18, EDGE_F.y);
  for (let i = 0; i <= N2; i++) {
    const t = i / N2;
    const out = 1.8 + 7.5 * Math.sqrt(t);
    const cx = e.x + dir.x * out, cz = e.z + dir.y * out, cy = e.y - 115 * t * t - 6 * t;
    const w = 1.9 + 7 * t;
    for (const s of [-1, 1]) { pts.push(cx + side.x * w * s, cy, cz + side.y * w * s); uvs.push((s + 1) / 2, t); }
  }
  const NN = N1 + N2 + 2;
  for (let i = 0; i < NN - 1; i++) { if (i === N1) { /* unir arroyo y caída */ } const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  g.setAttribute('aUv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(idx);
  const m = new THREE.Mesh(g, water); m.renderOrder = 5; scene.add(m);
}
// bruma de la cascada (partículas, función de T)
const mist = (() => {
  const N = 700, base = [], seed = [];
  const dir = new THREE.Vector2(EDGE_F.x - POND.x, EDGE_F.y - POND.y).normalize();
  const r = mulberry32(77);
  for (let i = 0; i < N; i++) { base.push(r(), r(), r()); seed.push(r()); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(N * 3), 3));
  g.setAttribute('aS', new THREE.Float32BufferAttribute(seed, 1));
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, uniforms: { ...U, uScale: { value: SH / 2 } },
    vertexShader: 'uniform float uScale; attribute float aS; varying float vS; varying vec3 vW; void main(){ vS = aS; vec4 w = modelMatrix*vec4(position,1.0); vW=w.xyz; vec4 mv = viewMatrix*w; gl_Position = projectionMatrix*mv; gl_PointSize = clamp((3.0 + aS*7.0) * uScale / -mv.z, 1.0, 90.0); }',
    fragmentShader: /* glsl */ `uniform vec3 uSunCol, uSun, uCam; varying float vS; varying vec3 vW;
      void main(){ vec2 c = gl_PointCoord - 0.5; float a = smoothstep(0.5, 0.0, length(c)); vec3 vd = normalize(vW-uCam); float s = max(dot(vd,uSun),0.0);
      gl_FragColor = vec4(vec3(0.85,0.88,0.95) + uSunCol*0.8*pow(s,4.0), a*0.10); }`,
  });
  const p = new THREE.Points(g, mat); p.renderOrder = 6; p.frustumCulled = false; scene.add(p);
  const e = new THREE.Vector3(EDGE_F.x, heightAt(EDGE_F.x, EDGE_F.y), EDGE_F.y);
  return (T) => {
    const a = g.attributes.position.array;
    for (let i = 0; i < N; i++) {
      const ph = (T * (0.12 + base[i * 3] * 0.1) + seed[i]) % 1;
      const fallT = 0.45 + 0.55 * base[i * 3 + 1];
      const out = 1.8 + 7.5 * Math.sqrt(fallT) + ph * 10 * (base[i * 3 + 2] - 0.3);
      const sx = (base[i * 3 + 2] - 0.5) * (6 + 10 * fallT) + Math.sin(seed[i] * 40 + T) * 2;
      a[i * 3] = e.x + dir.x * out - dir.y * sx;
      a[i * 3 + 1] = e.y - 115 * fallT * fallT - 6 * fallT + ph * 14;
      a[i * 3 + 2] = e.z + dir.y * out + dir.x * sx;
    }
    g.attributes.position.needsUpdate = true;
  };
})();

// rocas flotantes alrededor
const floaters = [];
{
  const mat = patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, flatShading: true }));
  const r = mulberry32(5);
  for (let i = 0; i < 16; i++) {
    const g = new THREE.DodecahedronGeometry(1, 1);
    const pa = g.attributes.position, cols = [];
    for (let k = 0; k < pa.count; k++) {
      const x = pa.getX(k), y = pa.getY(k), z = pa.getZ(k);
      const f = (0.75 + 0.5 * n3(x * 2 + i, y * 2, z * 2)) * (y > 0.3 ? 0.9 : 1);
      pa.setXYZ(k, x * f, y > 0.2 ? y * 0.55 * f : y * 1.5 * f, z * f);
      const top = y > 0.45;
      cols.push(top ? 0.24 : 0.42, top ? 0.36 : 0.31, top ? 0.12 : 0.21);
    }
    g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    g.computeVertexNormals();
    const s = 1.6 + r() * 4.5;
    const m = new THREE.Mesh(g, mat); m.scale.setScalar(s); m.castShadow = true;
    const ang = r() * 6.28, rad = 68 + r() * 60, y = -32 + r() * 48;
    floaters.push({ m, ang, rad, y, ph: r() * 6.28, sp: 0.012 + r() * 0.02 });
    scene.add(m);
  }
}
// pájaros
const birds = [];
{
  const mat = patch(new THREE.MeshStandardMaterial({ color: 0x1c1714, roughness: 1, side: THREE.DoubleSide }));
  const wingG = new THREE.BufferGeometry();
  wingG.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, -0.25, 0, 0, 0.3, 1.3, 0, -0.05], 3));
  wingG.computeVertexNormals();
  for (let i = 0; i < 9; i++) {
    const b = new THREE.Group();
    const L = new THREE.Mesh(wingG, mat), R = new THREE.Mesh(wingG, mat); R.scale.x = -1;
    const body = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.9, 5).rotateX(Math.PI / 2), mat);
    b.add(L, R, body); scene.add(b);
    birds.push({ b, L, R, i });
  }
}
function updateLife(T) {
  for (const f of floaters) {
    const a = f.ang + T * f.sp;
    f.m.position.set(Math.cos(a) * f.rad, f.y + Math.sin(T * 0.5 + f.ph) * 1.2, Math.sin(a) * f.rad);
    f.m.rotation.set(0.15 * Math.sin(T * 0.2 + f.ph), f.ph + T * 0.05, 0.1 * Math.cos(T * 0.17 + f.ph));
  }
  for (const { b, L, R, i } of birds) {
    const rad = 34 + i * 3.5, sp = 0.16 + (i % 3) * 0.015, a = -T * sp + i * 0.32 + 0.4;
    const y = 24 + (i % 4) * 2.2 + Math.sin(T * 0.7 + i) * 1.5;
    b.position.set(Math.cos(a) * rad, y, Math.sin(a) * rad);
    b.lookAt(Math.cos(a - 0.05) * rad, y, Math.sin(a - 0.05) * rad);
    const fl = Math.sin(T * 9 + i * 1.7) * 0.55;
    L.rotation.z = fl; R.rotation.z = -fl;
    b.scale.setScalar(1.6);
  }
}

// ───────────── cámara: planos como funciones de T ─────────────
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const ease = (u) => u; // velocidad constante, se corta en movimiento
const SHOTS = [
  { dur: 8.5, fov: [27, 25], pos: [V(-196, 16, 230), V(-150, 21, 176)], look: [V(4, -8, -2), V(2, -6, 0)], hand: 1.2 },
  { dur: 7.0, fov: [40, 38], pos: [V(112, -64, 122), V(70, -58, 146)], look: [V(8, -30, 8), V(8, -28, 14)], hand: 0.6 },
  { dur: 7.0, fov: [44, 44], pos: [V(-46, 33, 40), V(-2, 31, 24)], look: [V(14, 10, -14), V(30, 6, -30)], hand: 0.4 },
  { dur: 7.5, fov: [42, 24], pos: [V(48, 24, 62), V(250, 58, 300)], look: [V(6, 2, -6), V(0, -10, 0)], hand: 0.15 },
];
const TOTAL = SHOTS.reduce((s, x) => s + x.dur, 0); // 30 s
function shotAt(T) {
  let t0 = 0;
  for (let i = 0; i < SHOTS.length; i++) { if (T < t0 + SHOTS[i].dur || i === SHOTS.length - 1) return { s: SHOTS[i], u: Math.min(1, (T - t0) / SHOTS[i].dur), i }; t0 += SHOTS[i].dur; }
}
function setCamera(T) {
  const { s, u, i } = shotAt(T);
  const k = i === 3 ? 1 - Math.pow(1 - u, 1.6) : ease(u);
  const p = s.pos[0].clone().lerp(s.pos[1], k), l = s.look[0].clone().lerp(s.look[1], k);
  const d = p.distanceTo(l), h = s.hand * (0.04 + d * 0.0012);
  p.x += h * (Math.sin(T * 0.83 + 1.1) + 0.5 * Math.sin(T * 2.1)); p.y += h * (Math.sin(T * 1.17 + 2.0) + 0.4 * Math.sin(T * 2.9)); p.z += h * Math.sin(T * 0.71 + 0.3);
  l.x += d * 0.0042 * s.hand * Math.sin(T * 0.53); l.y += d * 0.0042 * s.hand * Math.sin(T * 0.61 + 1);
  camera.position.copy(p); camera.lookAt(l);
  camera.rotateZ(0.0035 * s.hand * Math.sin(T * 0.4));
  const f = s.fov[0] + (s.fov[1] - s.fov[0]) * k;
  camera.fov = f * (1 - 0.12 / Math.max(d, 1)); // respiración del foco
  camera.updateProjectionMatrix();
  return { i, u };
}

// ───────────── post: bloom, rayos, película ─────────────
const FSG = new THREE.BufferGeometry(); FSG.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
const FSC = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const VS = 'in vec3 position; out vec2 vUv; void main(){ vUv = position.xy*0.5+0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }';
function pass(frag, uniforms) { const mat = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VS, fragmentShader: 'precision highp float;\nin vec2 vUv; layout(location=0) out vec4 o;\n' + frag, uniforms, depthTest: false, depthWrite: false }); const mesh = new THREE.Mesh(FSG, mat); mesh.frustumCulled = false; return { u: mat.uniforms, run(target) { renderer.setRenderTarget(target); renderer.render(mesh, FSC); } }; }
const rt = (w, h, o = {}) => new THREE.WebGLRenderTarget(Math.max(1, w | 0), Math.max(1, h | 0), { type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, ...o });
const rtScene = rt(SW, SH, { depthBuffer: true, samples: 4 });
const LV = [2, 4, 8, 16, 32].map((d) => [rt(SW / d, SH / d), rt(SW / d, SH / d)]);
const rtRays = rt(SW / 4, SH / 4);
const pBright = pass('uniform sampler2D t; uniform float th; void main(){ vec3 c = min(texture(t, vUv).rgb, vec3(14.0)); float l = dot(c, vec3(0.2126,0.7152,0.0722)); o = vec4(c * smoothstep(th, th*2.2, l), 1.0); }', { t: { value: null }, th: { value: 1.3 } });
const pBlur = pass('uniform sampler2D t; uniform vec2 dir; void main(){ vec3 s = texture(t, vUv).rgb*0.227; s += (texture(t, vUv+dir*1.384).rgb + texture(t, vUv-dir*1.384).rgb)*0.316; s += (texture(t, vUv+dir*3.230).rgb + texture(t, vUv-dir*3.230).rgb)*0.070; o = vec4(s, 1.0); }', { t: { value: null }, dir: { value: new THREE.Vector2() } });
const pRays = pass(`uniform sampler2D t; uniform vec2 sun; uniform float on;
  void main(){ vec2 d = (vUv - sun) / 48.0 * 0.92; vec2 uv = vUv; float w = 1.0; vec3 s = vec3(0.0);
    for (int i=0;i<48;i++){ uv -= d; s += texture(t, uv).rgb * w; w *= 0.955; }
    o = vec4(s / 20.0 * on, 1.0); }`, { t: { value: null }, sun: { value: new THREE.Vector2() }, on: { value: 0 } });
const pFinal = pass(`uniform sampler2D tS, b0, b1, b2, b3, b4, tR; uniform float bar, exposure, fade, frame, rays; uniform vec3 sunCol; uniform vec2 res;
  vec3 hable(vec3 x){ const float A=0.15,B=0.50,C=0.10,D=0.20,E=0.02,F=0.30; return ((x*(A*x+C*B)+D*E)/(x*(A*x+B)+D*F))-E/F; }
  float h12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
  void main(){
    if (vUv.y < bar || vUv.y > 1.0 - bar) { o = vec4(0.0, 0.0, 0.0, 1.0); return; }
    vec2 su = vec2(vUv.x, (vUv.y - bar) / (1.0 - 2.0*bar));
    vec2 cc = su - 0.5;
    su += cc * dot(cc, cc) * 0.06;                                  // leve distorsión de lente
    vec2 ca = cc * 0.0028;
    vec3 col = vec3(texture(tS, su + ca).r, texture(tS, su).g, texture(tS, su - ca).b);
    vec3 bl = texture(b0, su).rgb*0.30 + texture(b1, su).rgb*0.45 + texture(b2, su).rgb*0.65 + texture(b3, su).rgb*0.85 + texture(b4, su).rgb*1.0;
    col += bl * 0.16;
    col += texture(tR, su).rgb * rays * sunCol;
    col *= exposure;
    col = hable(col * 1.9) / hable(vec3(11.2));
    float l = dot(col, vec3(0.2126,0.7152,0.0722));
    col *= mix(vec3(0.98,1.0,1.03), vec3(1.045,1.0,0.91), smoothstep(0.12,0.70,l));
    col  = mix(col, col*vec3(0.90,0.985,1.10), (1.0-smoothstep(0.0,0.38,l))*0.65);
    col  = col*(1.0-0.012) + vec3(0.009,0.010,0.012);
    col  = clamp(col, 0.0, 1.0);
    col  = mix(col, col*col*(3.0-2.0*col), 0.50);
    col  = mix(vec3(l), col, 1.12);
    col *= 1.0 - 0.38 * smoothstep(0.25, 0.85, length(cc * vec2(1.0, 0.75)) * 1.25);
    col = pow(max(col, 0.0), vec3(1.0/2.2));
    vec2 gp = floor(su * res / 1.35);
    col += (h12(gp + frame*17.13) - 0.5) * 0.045;
    o = vec4(col * fade, 1.0);
  }`, { tS: { value: rtScene.texture }, b0: { value: LV[0][0].texture }, b1: { value: LV[1][0].texture }, b2: { value: LV[2][0].texture }, b3: { value: LV[3][0].texture }, b4: { value: LV[4][0].texture }, tR: { value: rtRays.texture }, bar: { value: BAR }, exposure: { value: 1.0 }, fade: { value: 1 }, frame: { value: 0 }, rays: { value: 0.5 }, sunCol: { value: new THREE.Vector3(1, 0.8, 0.55) }, res: { value: new THREE.Vector2(SW, SH) } });

const SHOT_LOOK = [ // exposición y rayos por plano
  { exposure: 0.80, rays: 0.5, fog: 0.00045 },
  { exposure: 1.15, rays: 0.25, fog: 0.0006 },
  { exposure: 0.95, rays: 0.7, fog: 0.0006 },
  { exposure: 1.0, rays: 0.3, fog: 0.00072 },
];
const tmpV = new THREE.Vector3();
function frame(T) {
  const { i } = setCamera(T);
  FOGU.uFogD.value = SHOT_LOOK[i].fog;
  U.uT.value = T; U.uCam.value.copy(camera.position);
  sky.position.copy(camera.position);
  for (const c of clouds) { c.position.x = camera.position.x; c.position.z = camera.position.z; }
  updateLife(T); mist(T);
  camera.updateMatrixWorld();
  FOGU.uSunV.value.copy(SUN).transformDirection(camera.matrixWorldInverse);
  renderer.setRenderTarget(rtScene); renderer.setViewport(0, 0, SW, SH);
  renderer.render(scene, camera);
  // bloom
  pBright.u.t.value = rtScene.texture; pBright.run(LV[0][0]);
  for (let k = 0; k < LV.length; k++) {
    const [a, b] = LV[k];
    if (k > 0) { pBlur.u.t.value = LV[k - 1][0].texture; pBlur.u.dir.value.set(0, 0); pBlur.run(a); }
    pBlur.u.t.value = a.texture; pBlur.u.dir.value.set(1 / a.width, 0); pBlur.run(b);
    pBlur.u.t.value = b.texture; pBlur.u.dir.value.set(0, 1 / a.height); pBlur.run(a);
  }
  // rayos de sol desde la posición del sol en pantalla
  tmpV.copy(SUN).multiplyScalar(6000).add(camera.position).project(camera);
  const facing = SUN.dot(camera.getWorldDirection(new THREE.Vector3()));
  pRays.u.t.value = LV[1][0].texture; pRays.u.sun.value.set(tmpV.x * 0.5 + 0.5, tmpV.y * 0.5 + 0.5);
  pRays.u.on.value = facing > 0 ? Math.min(1, facing * 2.5) : 0; pRays.run(rtRays);
  const L = SHOT_LOOK[i];
  pFinal.u.exposure.value = L.exposure; pFinal.u.rays.value = L.rays;
  pFinal.u.frame.value = Math.round(T * 30);
  pFinal.u.fade.value = Math.min(1, T / 1.2) * Math.min(1, (TOTAL - T) / 1.6);
  renderer.setRenderTarget(null); renderer.setViewport(0, 0, CW, CH);
  pFinal.run(null);
  const px = new Uint8Array(4); renderer.getContext().readPixels(0, 0, 1, 1, renderer.getContext().RGBA, renderer.getContext().UNSIGNED_BYTE, px); // sincroniza
}
window.__frame = frame;
window.__TOTAL = TOTAL;
window.__ready = true;
if (!Q.has('step')) { const t0 = performance.now(); const loop = () => { frame(((performance.now() - t0) / 1000) % TOTAL); requestAnimationFrame(loop); }; loop(); }
