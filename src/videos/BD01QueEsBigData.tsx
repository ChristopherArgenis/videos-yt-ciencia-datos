import React from "react";
import { useCurrentFrame } from "remotion";
import { Card, Sticker, Stage, Words } from "../kit/kit";
import { leerGuion, VideoLargo, type EscenaProps } from "../kit/largo";
import { Aparece, Chip, fmt } from "../kit/futbol";
import { CierreCurso, Nota, RetoResumen } from "../kit/curso";
import { CIAN, FondoCiudad, MAGENTA, SerieBigData } from "../kit/bigdata";
import { Lienzo } from "../kit/three/Lienzo";
import { camaraEn } from "../kit/three/Camara";
import { EscaleraDatos, escalon, Fabrica, TierraDatos, UNIDADES } from "../kit/three/BigData3D";
import { C, FONT, MONO } from "../kit/theme";
import guion from "../guiones/bd01-que-es-big-data.json";

// Big Data #1 · Qué es Big Data y por qué mueve el mundo (PUA Datos Masivos, Unidad I: 1.1, 1.2, 1.3).
// 3D con look de cine: la Tierra de noche (gancho), la escalera de unidades y la fábrica 4.0.

const p0 = (frame: number, a: number, dur: number) => Math.max(0, Math.min(1, (frame - a) / Math.max(1, dur)));
const suave = (t: number) => t * t * (3 - 2 * t);

/** Fuente arriba de los subtítulos, con fondo para leerse sobre 3D. */
const FuenteBD: React.FC<{ children: React.ReactNode; right?: boolean }> = ({ children, right }) => (
  <div style={{ position: "absolute", [right ? "right" : "left"]: 64, bottom: 170, fontFamily: MONO, fontSize: 22, color: "#dfe6ff", background: "#050913c0", padding: "4px 12px", borderRadius: 8 }}>
    {children}
  </div>
);

const Panel: React.FC<{ children: React.ReactNode; color?: string; style?: React.CSSProperties }> = ({ children, color = CIAN, style }) => (
  <div style={{ background: "#070d1cd9", border: `3px solid ${color}88`, borderRadius: 22, padding: "16px 26px", boxShadow: "0 18px 40px #0008", ...style }}>{children}</div>
);

// ───────────────────────── Gancho: un minuto en internet ─────────────────────────

const Gancho: React.FC<EscenaProps> = ({ lineas, frames }) => {
  const [g1, g2] = lineas;
  const frame = useCurrentFrame();
  const s = frame / 30;
  const dur = frames / 30;
  const cam = camaraEn(
    [
      [0, { pos: [0.2, 0.9, 9.5], mira: [0, 0, 0], fov: 38 }],
      [dur * 0.55, { pos: [0.9, 0.6, 8.8], mira: [0, 0.1, 0], fov: 38 }],
      [dur, { pos: [1.6, 1.0, 8.2], mira: [0.2, 0.15, 0], fov: 38 }],
    ],
    s,
  );
  // el reloj corre 60 s durante la primera frase
  const pr = p0(frame, g1.at, g1.frames + 10);
  const seg = Math.floor(pr * 60);
  const busq = Math.round(5_900_000 * pr);
  const corr = Math.round(251_000_000 * pr);
  const aro = 2 * Math.PI * 70;
  return (
    <>
      <Lienzo cam={cam} fondo="#02040a" ambiente={0.1} luz={{ pos: [-6, 3, 4], intensidad: 0.4 }} cine={{ exposicion: 1.4, rayos: 0, bloom: 0.3, umbral: 0.9, negros: 0.2 }}>
        <group position={[2.3, 0, 0]}>
          <TierraDatos s={s} giro={-0.6 + s * 0.06} flujo={Math.min(1, 0.3 + pr * 1.2)} />
        </group>
      </Lienzo>
      <div style={{ position: "absolute", left: 90, top: 130, display: "flex", flexDirection: "column", gap: 18, width: 760 }}>
        <Aparece at={g1.at}>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <svg width={160} height={160} viewBox="0 0 160 160">
              <circle cx={80} cy={80} r={70} fill="#070d1cd9" stroke="#ffffff22" strokeWidth={10} />
              <circle cx={80} cy={80} r={70} fill="none" stroke={CIAN} strokeWidth={10} strokeDasharray={aro} strokeDashoffset={aro * (1 - pr)} transform="rotate(-90 80 80)" strokeLinecap="round" />
              <text x={80} y={94} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={40} fill="#fff">
                {seg >= 60 ? "1:00" : `0:${String(seg).padStart(2, "0")}`}
              </text>
            </svg>
            <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 58, color: C.ink, textShadow: "0 4px 20px #000" }}>
              1 minuto en <span style={{ color: CIAN }}>internet</span>
            </div>
          </div>
        </Aparece>
        <Aparece at={g1.at + 15}>
          <Panel>
            <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 28, color: C.dim }}>🔎 búsquedas en Google</div>
            <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 70, color: CIAN, fontVariantNumeric: "tabular-nums" }}>{fmt(busq)}</div>
          </Panel>
        </Aparece>
        <Aparece at={g1.at + 30}>
          <Panel color={C.yellow}>
            <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 28, color: C.dim }}>✉️ correos enviados</div>
            <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 70, color: C.yellow, fontVariantNumeric: "tabular-nums" }}>{fmt(corr)}</div>
          </Panel>
        </Aparece>
        {frame >= g2.at && (
          <Aparece at={g2.at + g2.frames * 0.32}>
            <Panel color={MAGENTA}>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 44, color: C.ink, lineHeight: 1.2 }}>
                ¿Quién guarda <span style={{ color: MAGENTA }}>todo esto</span>… y para qué?
              </div>
            </Panel>
          </Aparece>
        )}
      </div>
      {frame >= g2.at && frame < g2.at + g2.frames * 0.32 && (
        <div style={{ position: "absolute", right: 120, top: 170 }}>
          <Sticker bg={CIAN} color={C.bg} size={40} delay={g2.at}>
            …y cada minuto, otra vez
          </Sticker>
        </div>
      )}
      {frame >= g2.at + g2.frames * 0.66 && (
        <div style={{ position: "absolute", right: 120, top: 170 }}>
          <Sticker bg={C.yellow} color={C.bg} size={40} delay={g2.at + g2.frames * 0.66}>
            ¿más valioso que el petróleo?
          </Sticker>
        </div>
      )}
      <FuenteBD right>Fuente: Domo, Data Never Sleeps 12.0 (2024) · Tierra: ilustración, no un mapa real</FuenteBD>
    </>
  );
};

// ───────────────────────── Escala: del byte al zettabyte ─────────────────────────

const EJEMPLOS = ["una letra", "una página", "una canción", "una película", "un disco duro", "", "", "1 con 21 ceros"];

const Escala: React.FC<EscenaProps> = ({ lineas }) => {
  const [e1, e2, e3] = lineas;
  const frame = useCurrentFrame();
  const fin3D = e2.at + e2.frames * 0.4;
  if (frame < fin3D) {
    // momentos en que se enciende cada escalón
    const marcas = [0.27, 0.47, 0.64, 0.8].map((t) => e1.at + e1.frames * t).concat([0.04, 0.11, 0.18, 0.25].map((t) => e2.at + e2.frames * t));
    const enc = marcas.reduce((a, m) => a + p0(frame, m - 6, 14), 0);
    const actual = Math.max(0, Math.min(7, Math.ceil(enc) - 1));
    const s = frame / 30;
    // la cámara sube siguiendo el escalón encendido (con suavidad)
    const t = Math.max(0, enc - 1);
    const i0 = Math.floor(t);
    const f = suave(t - i0);
    const a = escalon(Math.min(7, i0));
    const b = escalon(Math.min(7, i0 + 1));
    const foco: [number, number, number] = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
    const lejos = 4.2 + t * 0.55;
    const cam = { pos: [foco[0] - 1.2 + Math.sin(s * 0.2) * 0.3, foco[1] + 1.0 + t * 0.15, foco[2] + lejos] as [number, number, number], mira: [foco[0] + 0.8, foco[1] + 0.2, foco[2]] as [number, number, number], fov: 40 };
    return (
      <>
        <Lienzo cam={cam} fondo="#03060e" ambiente={0.12} luz={{ pos: [-3, 8, 6], intensidad: 1.0 }} cine={{ exposicion: 1.3, rayos: 0, bloom: 0.45, umbral: 0.7, negros: 0.25 }} bruma={{ color: "#03060e", densidad: 0.05 }}>
          <EscaleraDatos encendidos={enc} s={s} />
        </Lienzo>
        <div style={{ position: "absolute", left: 80, top: 140, display: "flex", flexDirection: "column", gap: 6 }}>
          <Words text="Sube la *escalera*" size={56} align="left" accent={CIAN} delay={e1.at} />
          <div style={{ fontFamily: MONO, fontSize: 24, color: C.dim, marginBottom: 8 }}>cada escalón = × 1 000</div>
          {UNIDADES.map((u, i) => {
            const on = enc > i;
            const yo = i === actual && enc > 0;
            return (
              <div key={u} style={{ display: "flex", alignItems: "baseline", gap: 16, opacity: on ? 1 : 0.28, translate: yo ? "14px 0" : "0 0" }}>
                <div style={{ width: 230, fontFamily: FONT, fontWeight: 900, fontSize: yo ? 44 : 34, color: yo ? CIAN : C.ink }}>{u}</div>
                <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 28, color: yo ? C.ink : C.dim }}>{EJEMPLOS[i]}</div>
              </div>
            );
          })}
        </div>
        {enc >= 7.5 && (
          <div style={{ position: "absolute", right: 110, top: 170 }}>
            <Panel color={MAGENTA}>
              <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 34, color: C.ink }}>1 ZB =</div>
              <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 40, color: MAGENTA }}>1 000 000 000 000 000 000 000 bytes</div>
            </Panel>
          </div>
        )}
      </>
    );
  }
  if (frame < e3.at) {
    const p = p0(frame, fin3D + 10, 40);
    const p2 = p0(frame, fin3D + e2.frames * 0.25, 50);
    const H = 520;
    return (
      <Stage gap={26}>
        <Words text="Datos creados en el mundo en *un año*" size={60} accent={CIAN} delay={fin3D} />
        <div style={{ display: "flex", alignItems: "flex-end", gap: 120, height: H + 90 }}>
          {[
            { a: "2010", v: 2, pp: p, c: "#5b6b9a", t: "2 ZB" },
            { a: "2024", v: 149, pp: p2, c: CIAN, t: "149 ZB*" },
          ].map((b) => (
            <div key={b.a} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
              <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 48, color: b.c, opacity: b.pp > 0.2 ? 1 : 0 }}>{b.t}</div>
              <div style={{ width: 220, height: Math.max(6, (H * b.v) / 149) * b.pp, background: b.c, borderRadius: "14px 14px 0 0", boxShadow: `0 0 40px ${b.c}66` }} />
              <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 40, color: C.ink }}>{b.a}</div>
            </div>
          ))}
          <Aparece at={fin3D + e2.frames * 0.45}>
            <Sticker bg={C.yellow} size={40}>
              ≈ 75 veces más
            </Sticker>
          </Aparece>
        </div>
        <FuenteBD>Fuente: IDC vía Statista · *2024 es una estimación</FuenteBD>
      </Stage>
    );
  }
  // discos por persona
  const n = Math.floor(p0(frame, e3.at + e3.frames * 0.45, 50) * 18 + 0.001);
  return (
    <Stage gap={30}>
      <Aparece at={e3.at}>
        <Panel>
          <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 44, color: C.ink }}>
            149 ZB ÷ 1 TB = <span style={{ color: CIAN }}>149 000 000 000</span> discos
          </div>
        </Panel>
      </Aparece>
      <div style={{ display: "flex", alignItems: "center", gap: 50 }}>
        <Aparece at={e3.at + e3.frames * 0.4}>
          <div style={{ fontSize: 170 }}>🧍</div>
        </Aparece>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 110px)", gap: 14 }}>
          {Array.from({ length: 18 }).map((_, i) => (
            <div key={i} style={{ height: 76, borderRadius: 10, background: i < n ? "linear-gradient(180deg,#2c3b5e,#131b30)" : "#ffffff0a", border: `2px solid ${i < n ? CIAN : "#ffffff18"}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {i < n && <div style={{ width: 40, height: 40, borderRadius: 20, border: `5px solid ${CIAN}aa`, background: "#0b1020" }} />}
            </div>
          ))}
        </div>
      </div>
      <Aparece at={e3.at + e3.frames * 0.55}>
        <Sticker bg={CIAN} color={C.bg} size={42}>
          ÷ 8 100 millones de personas ≈ 18 discos cada una
        </Sticker>
      </Aparece>
      <FuenteBD>Cuenta propia: 149 000 millones de discos ÷ 8 100 millones de personas ≈ 18.4</FuenteBD>
    </Stage>
  );
};

// ───────────────────────── 1.1 Economía de los datos ─────────────────────────

const CADENA: [string, string, string, string][] = [
  ["DATO", "🥖", "compraste pan a las 8:00", "#8a95c8"],
  ["INFORMACIÓN", "📊", "el pan se vende temprano", CIAN],
  ["DECISIÓN", "⏰", "hornear antes", C.yellow],
  ["VALOR", "💰", "más ventas", C.green],
];

const Economia: React.FC<EscenaProps> = ({ lineas }) => {
  const [c1, c2, c3] = lineas;
  const frame = useCurrentFrame();
  if (frame < c3.at) {
    const apar = [c1.at + 10, c2.at + c2.frames * 0.18, c2.at + c2.frames * 0.42, c2.at + c2.frames * 0.6];
    return (
      <Stage gap={40}>
        <Words text="La economía de los *datos*" size={70} accent={CIAN} delay={c1.at} />
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {CADENA.map(([t, ico, d, col], i) => (
            <React.Fragment key={t}>
              {i > 0 && frame >= apar[i] && <div style={{ fontSize: 60, color: col, fontWeight: 900 }}>→</div>}
              {frame >= apar[i] && (
                <Aparece at={apar[i]}>
                  <div style={{ width: 330, minHeight: 250, background: "#0b1426e6", border: `3px solid ${col}`, borderRadius: 24, padding: "20px 22px", textAlign: "center", boxShadow: i === 3 ? `0 0 40px ${col}66` : "none" }}>
                    <div style={{ fontSize: 64 }}>{ico}</div>
                    <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 30, color: col, marginTop: 4 }}>{t}</div>
                    <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 28, color: C.ink, lineHeight: 1.25, marginTop: 8 }}>{d}</div>
                    {i === 1 && <div style={{ fontFamily: MONO, fontSize: 20, color: C.dim, marginTop: 8 }}>(de miles de compras)</div>}
                  </div>
                </Aparece>
              )}
            </React.Fragment>
          ))}
        </div>
        {frame < apar[1] && (
          <Aparece at={c1.at + c1.frames * 0.4}>
            <Sticker bg="#8a95c8" color={C.bg} size={38}>
              un dato solo casi no vale nada
            </Sticker>
          </Aparece>
        )}
        {frame >= c2.at + c2.frames * 0.78 && (
          <Aparece at={c2.at + c2.frames * 0.78}>
            <Sticker bg={C.green} color={C.bg} size={40}>
              del dato a la decisión = economía de los datos
            </Sticker>
          </Aparece>
        )}
        <Nota>Ejemplo simplificado</Nota>
      </Stage>
    );
  }
  const quote = c3.at + c3.frames * 0.45;
  return (
    <Stage gap={36}>
      <Aparece at={c3.at}>
        <Panel color={C.yellow} style={{ padding: "22px 36px" }}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 52, color: C.ink }}>
            Servicio <span style={{ color: C.green }}>gratis</span> = pagas con tus <span style={{ color: C.yellow }}>datos</span>
          </div>
          <div style={{ display: "flex", gap: 18, marginTop: 16, justifyContent: "center" }}>
            {["🔎 buscador", "🗺️ mapa", "💬 red social"].map((t, i) => (
              <Aparece key={t} at={c3.at + 12 + i * 10}>
                <Chip bg="#ffffff14" color={C.ink} size={32}>
                  {t}
                </Chip>
              </Aparece>
            ))}
          </div>
        </Panel>
      </Aparece>
      {frame >= quote && (
        <Aparece at={quote}>
          <div style={{ width: 1250, background: "#f4efe6", borderRadius: 10, padding: "26px 40px", boxShadow: "0 20px 50px #000a", rotate: "-1deg" }}>
            <div style={{ fontFamily: MONO, fontSize: 22, color: "#9a2a2a", letterSpacing: 2 }}>THE ECONOMIST · 6 DE MAYO DE 2017</div>
            <div style={{ fontFamily: "serif", fontWeight: 700, fontSize: 50, color: "#1a1a1a", lineHeight: 1.15, marginTop: 8 }}>
              «El recurso más valioso del mundo ya no es el petróleo, sino los datos»
            </div>
            <div style={{ fontFamily: MONO, fontSize: 20, color: "#555", marginTop: 10 }}>título traducido · reconstrucción del titular, no la portada</div>
          </div>
        </Aparece>
      )}
    </Stage>
  );
};

// ───────────────────────── Mito ─────────────────────────

const Barril: React.FC = () => (
  <div style={{ width: 170, height: 230, borderRadius: "24px / 16px", background: "linear-gradient(90deg,#3b2a1c,#7a5532 45%,#3b2a1c)", position: "relative", boxShadow: "0 18px 40px #000a" }}>
    {[30, 115, 200].map((y) => (
      <div key={y} style={{ position: "absolute", left: 0, right: 0, top: y - 6, height: 12, background: "#2a1d12" }} />
    ))}
    <div style={{ position: "absolute", top: 70, left: 0, right: 0, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 24, color: "#f0d9b5" }}>PETRÓLEO</div>
  </div>
);

const Cubo: React.FC = () => (
  <div style={{ width: 210, height: 210, display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 4, padding: 8, borderRadius: 18, background: "#0b1426", border: `3px solid ${CIAN}`, boxShadow: `0 0 40px ${CIAN}55` }}>
    {Array.from({ length: 36 }).map((_, i) => (
      <div key={i} style={{ fontFamily: MONO, fontWeight: 700, fontSize: 22, color: (i * 7) % 5 ? CIAN : MAGENTA, textAlign: "center" }}>
        {((i * 37 + 11) * 73) % 7 > 3 ? 1 : 0}
      </div>
    ))}
  </div>
);

const Mito: React.FC<EscenaProps> = ({ lineas }) => {
  const [m1, m2] = lineas;
  const frame = useCurrentFrame();
  const filas: { t: string; a: boolean; b: boolean; at: number }[] = [
    { t: "se gasta al usarlo", a: true, b: false, at: m1.at + m1.frames * 0.4 },
    { t: "se copia sin costo", a: false, b: true, at: m1.at + m1.frames * 0.65 },
    { t: "vale mucho en bruto", a: false, b: false, at: m2.at + m2.frames * 0.15 },
  ];
  const marca = (ok: boolean) => <span style={{ color: ok ? C.green : C.coral, fontSize: 56, fontWeight: 900 }}>{ok ? "✔" : "✘"}</span>;
  return (
    <Stage gap={26}>
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <Sticker bg={C.coral} color={C.ink} size={40}>
          MITO
        </Sticker>
        <Words text="«Los datos son el nuevo *petróleo*»" size={58} delay={m1.at} accent={C.yellow} />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 60 }}>
        <Barril />
        <div style={{ display: "flex", flexDirection: "column", gap: 12, width: 760 }}>
          <div style={{ display: "flex", fontFamily: MONO, fontSize: 26, color: C.dim }}>
            <div style={{ flex: 1 }} />
            <div style={{ width: 150, textAlign: "center" }}>petróleo</div>
            <div style={{ width: 150, textAlign: "center" }}>datos</div>
          </div>
          {filas.map((f) =>
            frame >= f.at ? (
              <Aparece key={f.t} at={f.at}>
                <div style={{ display: "flex", alignItems: "center", background: "#0b1426d9", borderRadius: 16, padding: "8px 20px", border: "2px solid #ffffff18" }}>
                  <div style={{ flex: 1, fontFamily: FONT, fontWeight: 800, fontSize: 36, color: C.ink }}>{f.t}</div>
                  <div style={{ width: 150, textAlign: "center" }}>{marca(f.a)}</div>
                  <div style={{ width: 150, textAlign: "center" }}>{marca(f.b)}</div>
                </div>
              </Aparece>
            ) : (
              <div key={f.t} style={{ height: 82 }} />
            ),
          )}
        </div>
        <Cubo />
      </div>
      <div style={{ height: 90, display: "flex", alignItems: "center" }}>
        {frame >= m1.at + 10 && frame < m2.at + m2.frames * 0.35 && (
          <Sticker bg={C.yellow} size={44} rotate={-4} delay={m1.at + 10}>
            MEDIO CIERTO
          </Sticker>
        )}
        {frame >= m2.at + m2.frames * 0.35 && (
          <Aparece at={m2.at + m2.frames * 0.35}>
            <Panel color={C.green}>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.ink }}>
                petróleo → <span style={{ color: C.yellow }}>refinarlo</span> · datos → <span style={{ color: C.green }}>analizarlos</span>
              </div>
            </Panel>
          </Aparece>
        )}
      </div>
    </Stage>
  );
};

// ───────────────────────── 1.2 Industria 4.0 ─────────────────────────

const REVOLUCIONES: [string, string, string][] = [
  ["1.ª", "vapor", "siglo XVIII"],
  ["2.ª", "electricidad", "siglo XIX"],
  ["3.ª", "computadoras", "siglo XX"],
  ["4.ª", "máquinas conectadas", "2011 · Industrie 4.0"],
];

const Industria: React.FC<EscenaProps> = ({ lineas, frames }) => {
  const [i1, i2, i3] = lineas;
  const frame = useCurrentFrame();
  const s = frame / 30;
  const dur = frames / 30;
  const t2 = i2.at / 30;
  const t3 = i3.at / 30;
  const cam = camaraEn(
    [
      [0, { pos: [-7.5, 3.4, 8.5], mira: [0, 1.0, 0], fov: 40 }],
      [t2, { pos: [-3.5, 2.6, 7.0], mira: [0, 1.2, -0.5], fov: 40 }],
      [t3, { pos: [1.5, 2.4, 6.8], mira: [0, 1.8, -1], fov: 40 }],
      [t3 + (dur - t3) * 0.6, { pos: [2.6, 3.4, 8.2], mira: [1.0, 2.4, -1.5], fov: 40 }],
      [dur, { pos: [3.6, 4.0, 8.6], mira: [1.8, 2.4, -1.8], fov: 40 }],
    ],
    s,
  );
  const encendidas = [i1.at + 15, i1.at + i1.frames * 0.4, i1.at + i1.frames * 0.7, i2.at + i2.frames * 0.3];
  const atNube = i3.at + i3.frames * 0.35;
  const atGemelo = i3.at + i3.frames * 0.68;
  const datos = Math.min(1, p0(frame, i2.at + i2.frames * 0.55, 40) * 0.35 + p0(frame, atNube, 40) * 0.65);
  const gemelo = suave(p0(frame, atGemelo, 30));
  const chips: [string, number][] = [
    ["📡 Sensores (IoT)", i3.at + 10],
    ["☁️ Nube", atNube],
    ["🧠 Inteligencia artificial", i3.at + i3.frames * 0.5],
    ["🦾 Robots", i3.at + i3.frames * 0.58],
    ["🪞 Gemelo digital", atGemelo],
  ];
  const temp = 71 + Math.sin(s * 2.3) * 1.4;
  const vib = 2.1 + Math.sin(s * 5.1) * 0.3;
  const rpm = 1450 + Math.round(Math.sin(s * 1.7) * 20);
  return (
    <>
      <Lienzo cam={cam} fondo="#05070c" ambiente={0.25} luz={{ pos: [-4, 7, 5], intensidad: 0.9, color: "#cfe0ff" }} cine={{ exposicion: 1.35, rayos: 0.15, bloom: 0.3, umbral: 1.0, negros: 0.4 }} bruma={{ color: "#05070c", densidad: 0.035 }}>
        <Fabrica s={s} datos={datos} gemelo={gemelo} />
      </Lienzo>
      {/* línea del tiempo arriba (se retira cuando sube la nube) */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 120, display: "flex", justifyContent: "center", gap: 16, opacity: 1 - p0(frame, i3.at + 15, 15) }}>
        {REVOLUCIONES.map(([n, t, a], i) => {
          const on = frame >= encendidas[i];
          const cuarta = i === 3;
          return (
            <div key={n} style={{ width: cuarta ? 430 : 300, padding: "10px 16px", borderRadius: 16, background: on ? (cuarta ? CIAN : "#0b1426e6") : "#0b142699", border: `3px solid ${on ? (cuarta ? CIAN : C.yellow) : "#ffffff22"}`, opacity: on ? 1 : 0.45, color: on && cuarta ? C.bg : C.ink, textAlign: "center", scale: on && cuarta ? "1.05" : "1" }}>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 30 }}>
                {n} {t}
              </div>
              <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 20, opacity: 0.85 }}>{a}</div>
            </div>
          );
        })}
      </div>
      {frame >= i3.at + 30 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 120, display: "flex", justifyContent: "center" }}>
          <Aparece at={i3.at + 30}>
            <Chip bg={CIAN} color={C.bg} size={26}>
              4.ª REVOLUCIÓN · INDUSTRIA 4.0
            </Chip>
          </Aparece>
        </div>
      )}
      {frame >= i3.at && (
        <div style={{ position: "absolute", left: 70, top: 260, display: "flex", flexDirection: "column", gap: 12 }}>
          {chips.map(([t, at]) =>
            frame >= at ? (
              <Aparece key={t} at={at}>
                <Chip bg="#070d1ce6" color={C.ink} size={30}>
                  {t}
                </Chip>
              </Aparece>
            ) : null,
          )}
        </div>
      )}
      {frame >= i3.at + 10 && (
        <div style={{ position: "absolute", right: 70, top: 270 }}>
          <Aparece at={i3.at + 10}>
            <Panel style={{ padding: "12px 20px" }}>
              <div style={{ fontFamily: MONO, fontSize: 20, color: C.dim }}>sensor · motor 3</div>
              <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 30, color: C.ink, fontVariantNumeric: "tabular-nums" }}>🌡 {temp.toFixed(1)} °C</div>
              <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 30, color: C.ink, fontVariantNumeric: "tabular-nums" }}>〰 {vib.toFixed(2)} mm/s</div>
              <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 30, color: C.ink, fontVariantNumeric: "tabular-nums" }}>⟳ {fmt(rpm)} rpm</div>
              <div style={{ fontFamily: MONO, fontSize: 18, color: C.dim }}>Ejemplo simplificado</div>
            </Panel>
          </Aparece>
        </div>
      )}
      {frame >= atGemelo + 10 && (
        <div style={{ position: "absolute", right: 90, top: 740 }}>
          <Sticker bg={CIAN} color={C.bg} size={32} delay={atGemelo + 10}>
            gemelo digital: copia virtual
          </Sticker>
        </div>
      )}
      <FuenteBD>
        {frame >= i2.at ? "Industrie 4.0: Kagermann, Lukas y Wahlster, VDI nachrichten (2011), Hannover Messe" : "Fábrica: ilustración 3D"}
      </FuenteBD>
    </>
  );
};

// ───────────────────────── 1.3 Sectores pioneros ─────────────────────────

const Sectores: React.FC<EscenaProps> = ({ lineas }) => {
  const [p1, p2, p3] = lineas;
  const frame = useCurrentFrame();
  const tarjetas: { k: string; ico: string; cifra: string; d: string; f: string; at: number; c: string }[] = [
    { k: "CIENCIA", ico: "⚛️", cifra: "115 PB+", d: "nuevos en 2018 · CERN", f: "CERN Data Centre", at: p1.at + p1.frames * 0.35, c: CIAN },
    { k: "COMERCIO", ico: "🛒", cifra: "2.5 PB / hora", d: "Walmart (estimación)", f: "McAfee y Brynjolfsson, HBR, 2012", at: p2.at + 10, c: C.yellow },
    { k: "INTERNET", ico: "🔎", cifra: "5.9 M / min", d: "búsquedas en Google", f: "Domo, 2024", at: p3.at + 10, c: C.green },
    { k: "FINANZAS", ico: "💳", cifra: "milisegundos", d: "revisión contra fraude en cada compra", f: "sin cifra", at: p3.at + p3.frames * 0.2, c: MAGENTA },
  ];
  const atUnion = p3.at + p3.frames * 0.55;
  const atNace = p3.at + p3.frames * 0.85;
  return (
    <>
      <FondoCiudad blur={12} oscuro={0.62} />
      <Stage gap={34}>
        <Words text="Los *pioneros*" size={70} accent={CIAN} delay={p1.at} />
        <div style={{ display: "flex", gap: 24, position: "relative" }}>
          {frame >= atUnion && <div style={{ position: "absolute", left: 60, right: 60, top: "50%", height: 6, background: `linear-gradient(90deg, ${CIAN}, ${C.yellow}, ${C.green}, ${MAGENTA})`, boxShadow: `0 0 30px ${CIAN}`, opacity: p0(frame, atUnion, 20) }} />}
          {tarjetas.map((t) => (
            <div key={t.k} style={{ width: 380, opacity: frame >= t.at ? 1 : 0.12, zIndex: 1 }}>
              <Aparece at={t.at}>
                <div style={{ background: "#0b1426ee", border: `3px solid ${t.c}`, borderRadius: 24, padding: "22px 22px", textAlign: "center", minHeight: 330 }}>
                  <div style={{ fontSize: 60 }}>{t.ico}</div>
                  <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 26, color: t.c }}>{t.k}</div>
                  <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: t.cifra.length > 11 ? 42 : 48, color: C.ink, marginTop: 6 }}>{t.cifra}</div>
                  <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 26, color: C.ink, lineHeight: 1.25 }}>{t.d}</div>
                  <div style={{ fontFamily: MONO, fontSize: 17, color: C.dim, marginTop: 10 }}>{t.f}</div>
                </div>
              </Aparece>
            </div>
          ))}
        </div>
        <div style={{ height: 80 }}>
          {frame >= atUnion && frame < atNace && (
            <Sticker bg={C.ink} color={C.bg} size={38} delay={atUnion}>
              sus datos ya no cabían en una sola computadora
            </Sticker>
          )}
          {frame >= atNace && (
            <Sticker bg={CIAN} color={C.bg} size={46} delay={atNace}>
              ahí nació el Big Data
            </Sticker>
          )}
        </div>
      </Stage>
    </>
  );
};

// ───────────────────────── Problemas y oportunidades ─────────────────────────

const Tiendita: React.FC<{ at: number }> = ({ at }) => {
  const frame = useCurrentFrame();
  const v = [2, 5, 9, 6, 4, 3, 5, 8, 7, 3];
  const p = p0(frame, at, 30);
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 5, height: 70 }}>
      {v.map((x, i) => (
        <div key={i} style={{ width: 18, height: x * 7 * p, background: i === 2 || i === 7 ? C.yellow : `${CIAN}aa`, borderRadius: 3 }} />
      ))}
    </div>
  );
};

const Retos: React.FC<EscenaProps> = ({ lineas }) => {
  const [r1, r2] = lineas;
  const frame = useCurrentFrame();
  const problemas: [string, number][] = [
    ["🔒 ¿Quién es dueño de tus datos?", r1.at + r1.frames * 0.2],
    ["🏢 Pocas empresas con casi todos", r1.at + r1.frames * 0.5],
    ["🧪 Datos sucios o con sesgos", r1.at + r1.frames * 0.78],
  ];
  const opor: [string, string, number][] = [
    ["🏪", "una tienda sabe cuándo resurtir", r2.at + r2.frames * 0.15],
    ["🏥", "un hospital anticipa cuántas camas necesitará", r2.at + r2.frames * 0.35],
    ["🚦", "una ciudad ajusta sus semáforos", r2.at + r2.frames * 0.55],
  ];
  return (
    <Stage direction="row" gap={60}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 18 }}>
        <Aparece at={r1.at}>
          <Chip bg={C.coral} color={C.ink} size={32}>
            PROBLEMAS
          </Chip>
        </Aparece>
        {problemas.map(([t, at]) =>
          frame >= at ? (
            <Aparece key={t} at={at}>
              <Card accent={C.coral} style={{ padding: "18px 24px" }}>
                <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 34, color: C.ink }}>{t}</div>
              </Card>
            </Aparece>
          ) : null,
        )}
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 18, opacity: frame >= r2.at ? 1 : 0 }}>
        <Aparece at={r2.at}>
          <Chip bg={CIAN} color={C.bg} size={32}>
            OPORTUNIDADES
          </Chip>
        </Aparece>
        {opor.map(([ico, t, at], i) =>
          frame >= at ? (
            <Aparece key={t} at={at}>
              <Card accent={CIAN} style={{ padding: "16px 24px", display: "flex", alignItems: "center", gap: 18 }}>
                <div style={{ fontSize: 50 }}>{ico}</div>
                <div style={{ flex: 1, fontFamily: FONT, fontWeight: 800, fontSize: 32, color: C.ink }}>{t}</div>
                {i === 0 && <Tiendita at={at + 10} />}
              </Card>
            </Aparece>
          ) : null,
        )}
        {frame >= r2.at + r2.frames * 0.75 && (
          <Aparece at={r2.at + r2.frames * 0.75}>
            <Sticker bg={C.green} color={C.bg} size={34}>
              encontrarlas = el trabajo de quien sabe de datos
            </Sticker>
          </Aparece>
        )}
      </div>
      {frame >= r2.at && <Nota>Ejemplos simplificados</Nota>}
    </Stage>
  );
};

// ───────────────────────── Quiz y cierre ─────────────────────────

const Quiz: React.FC<EscenaProps> = ({ lineas }) => {
  const [q1, q2] = lineas;
  return (
    <RetoResumen
      etiqueta="RETO"
      atReto={q1.at}
      atResumen={q2.at}
      durResumen={q2.frames - 20}
      reto={
        <Card accent={CIAN} style={{ padding: "26px 44px", maxWidth: 1200, textAlign: "center" }}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 54, color: C.ink, lineHeight: 1.25 }}>
            ¿Cuántos datos crees que generas <span style={{ color: CIAN }}>tú</span> en un día?
          </div>
          <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 36, color: C.dim, marginTop: 14 }}>📷 fotos · 💬 mensajes · 🗺️ mapas · ▶️ videos…</div>
        </Card>
      }
      ideas={["El mundo crea zettabytes de datos cada año", "El valor está en la cadena: dato → información → decisión", "Industria 4.0: las máquinas generan y comparten datos"]}
    />
  );
};

const CierreBD: React.FC<EscenaProps> = (p) => {
  const frame = useCurrentFrame();
  const [, x2] = p.lineas;
  return (
    <>
      {frame < x2.at && <FondoCiudad blur={6} oscuro={0.7} />}
      <CierreCurso {...p} n={2} etiqueta="PRÓXIMO · BIG DATA #2" titulo="De los archivos al *data lake*" sub="cómo se guardaban los datos antes" />
    </>
  );
};

export const BD01 = leerGuion(guion);

export const BD01QueEsBigData: React.FC = () => (
  <VideoLargo
    guion={BD01}
    escenas={{
      gancho: Gancho,
      serie: ({ frames }) => <SerieBigData n={1} unidad="PUA Datos Masivos · Unidad I · temas 1.1 a 1.3" frames={frames} />,
      escala: Escala,
      economia: Economia,
      mito: Mito,
      industria: Industria,
      sectores: Sectores,
      retos: Retos,
      quiz: Quiz,
      cierre: CierreBD,
    }}
  />
);
