import React from "react";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import duracionesJson from "../voz-duraciones.json";
import karaokeJson from "../karaoke.json";
import tiempos from "./tiempos.json";
import { Bg, Handle, Rejilla, Sfx, Stage, useIn, Words } from "./kit";
import { C, FONT, MONO } from "./theme";

// Motor de videos largos.
// Un video = un guion JSON (src/guiones/<id>.json) + un componente por escena.
// La duración de cada escena sale de la voz de Alex: primero se genera la voz
// (scripts/make_voice.py) y el video se acomoda solo a esos tiempos.

export type EscenaGuion = {
  id: string;
  /** Si la escena abre un capítulo, su nombre (sale en la barra y en la descripción). */
  capitulo?: string;
  /** Qué se ve en pantalla (solo para revisar el guion). */
  pantalla?: string;
  /** Frases de Alex en orden: { id: texto }. Los ids no se repiten en el video. */
  voz: Record<string, string>;
  /** Texto del subtítulo cuando debe verse distinto a lo que dice Alex (cifras con números). */
  sub?: Record<string, string>;
  /** Segundos de silencio al final de la escena. */
  pausa?: number;
  /** Duración mínima de la escena en segundos. */
  min?: number;
  /** Segundos mínimos desde que empieza la última frase hasta el final de la escena (cierre: 10). */
  finalSeg?: number;
};

export type Guion = {
  id: string;
  titulo: string;
  aprobado: boolean;
  musica: string;
  acento?: string;
  subtitulos?: boolean;
  /** Subtítulos karaoke: la palabra que dice Alex se ilumina con el acento (tiempos de scripts/karaoke.py). */
  karaoke?: boolean;
  /** Fondo de las escenas 2D: "puntos" (el de siempre) o "rejilla" (piso de cuadrícula en perspectiva que avanza). */
  fondo?: "puntos" | "rejilla";
  escenas: EscenaGuion[];
};

export type LineaPlan = {
  id: string;
  texto: string;
  /** Lo que se lee en el subtítulo. */
  subtitulo: string;
  /** Frame de inicio, relativo a la escena. */
  at: number;
  frames: number;
  /** true si ya existe el audio de Alex (si no, la duración es estimada). */
  real: boolean;
  /** [inicio, fin] en segundos de cada palabra del subtítulo (karaoke), si existen. */
  palabras?: [number, number][];
};

export type EscenaPlan = {
  id: string;
  capitulo?: string;
  from: number;
  frames: number;
  lineas: LineaPlan[];
};

export type Plan = { escenas: EscenaPlan[]; total: number; vozCompleta: boolean };

const duraciones = duracionesJson as Record<string, Record<string, number>>;
const karaokeT = karaokeJson as unknown as Record<string, Record<string, [number, number][]>>;

const segAFrames = (s: number) => Math.ceil(s * tiempos.fps);

const estimar = (texto: string) =>
  Math.max(1, texto.split(/\s+/).filter(Boolean).length / tiempos.palabrasPorSegundo);

/** Calcula en qué frame empieza cada escena y cada frase. */
export const planificar = (g: Guion): Plan => {
  const dur = duraciones[g.id] ?? {};
  const vistos = new Set<string>();
  let from = 0;
  let vozCompleta = true;
  const escenas = g.escenas.map((e) => {
    let t = segAFrames(tiempos.inicio);
    const ids = Object.keys(e.voz);
    const lineas = ids.map((id, i) => {
      if (vistos.has(id)) throw new Error(`Frase repetida en ${g.id}: ${id}`);
      vistos.add(id);
      const real = dur[id] !== undefined;
      if (!real) vozCompleta = false;
      const frames = segAFrames(real ? dur[id] : estimar(e.voz[id]));
      const subtitulo = e.sub?.[id] ?? e.voz[id];
      const pal = karaokeT[g.id]?.[id];
      const palabras = real && pal && pal.length === subtitulo.split(/\s+/).filter(Boolean).length ? pal : undefined;
      const l: LineaPlan = { id, texto: e.voz[id], subtitulo, at: t, frames, real, palabras };
      t += frames + (i < ids.length - 1 ? segAFrames(tiempos.entre) : 0);
      return l;
    });
    t += segAFrames(e.pausa ?? tiempos.pausa);
    // `finalSeg`: la última frase (el «¿Te sirvió?…» del cierre) se queda en pantalla al menos esos segundos.
    const ultima = lineas[lineas.length - 1];
    const finalMin = e.finalSeg && ultima ? ultima.at + segAFrames(e.finalSeg) : 0;
    const frames = Math.max(t, segAFrames(e.min ?? 0), finalMin);
    const plan: EscenaPlan = { id: e.id, capitulo: e.capitulo, from, frames, lineas };
    from += frames;
    return plan;
  });
  return { escenas, total: from, vozCompleta };
};

/** Lo que recibe cada componente de escena. */
export type EscenaProps = { lineas: LineaPlan[]; frames: number };
export type Escenas = Record<string, React.FC<EscenaProps>>;

// ---------- Audio ----------

const Narracion: React.FC<{ id: string; plan: Plan }> = ({ id, plan }) => (
  <>
    {plan.escenas.flatMap((e) =>
      e.lineas
        .filter((l) => l.real)
        .map((l) => (
          <Sequence key={l.id} from={e.from + l.at} layout="none" name={`Voz ${l.id}`}>
            <Audio src={staticFile(`voz/${id}/${l.id}.wav`)} volume={1} />
          </Sequence>
        )),
    )}
  </>
);

/** Música en bucle: baja cuando habla Alex, sube en los silencios, entra y sale suave. */
const MusicaFondo: React.FC<{ src: string; plan: Plan; alto?: number; bajo?: number }> = ({
  src,
  plan,
  alto = 0.16,
  bajo = 0.045,
}) => {
  const { fps } = useVideoConfig();
  const tramos = plan.escenas.flatMap((e) =>
    e.lineas.map((l) => [e.from + l.at, e.from + l.at + l.frames] as const),
  );
  return (
    <Audio
      name="Música"
      src={staticFile(src)}
      loop
      volume={(f) => {
        let k = 0;
        for (const [a, b] of tramos) {
          if (f < a - 12 || f > b + 15) continue;
          k = Math.max(
            k,
            interpolate(f, [a - 12, a, b, b + 15], [0, 1, 1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          );
        }
        const entra = interpolate(f, [0, fps], [0, 1], { extrapolateRight: "clamp" });
        const sale = interpolate(f, [plan.total - 2.5 * fps, plan.total], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (alto - (alto - bajo) * k) * entra * sale;
      }}
    />
  );
};

// ---------- Subtítulos ----------

/** Corta una frase en trozos de hasta `max` palabras, prefiriendo cortar en comas y puntos. */
const trozos = (texto: string, max = 8) => {
  const palabras = texto.split(/\s+/).filter(Boolean);
  const out: string[] = [];
  let cur: string[] = [];
  for (const p of palabras) {
    cur.push(p);
    const corte = /[,.;:?!…]$/.test(p) && cur.length >= 3;
    if (cur.length >= max || corte) {
      out.push(cur.join(" "));
      cur = [];
    }
  }
  if (cur.length) out.push(cur.join(" "));
  return out;
};

const estiloSub: React.CSSProperties = {
  maxWidth: 1500,
  textAlign: "center",
  fontFamily: FONT,
  fontWeight: 800,
  fontSize: 46,
  lineHeight: 1.2,
  color: "#ffffff",
  WebkitTextStroke: "8px #000000",
  paintOrder: "stroke fill",
};

const Subtitulos: React.FC<{ plan: Plan; karaoke?: boolean; acento: string }> = ({ plan, karaoke, acento }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  let texto = "";
  let kar: { ps: string[]; t: [number, number][]; s: number } | null = null;
  for (const e of plan.escenas) {
    if (frame < e.from || frame >= e.from + e.frames) continue;
    for (const l of e.lineas) {
      const a = e.from + l.at;
      if (frame < a || frame >= a + l.frames) continue;
      const partes = trozos(l.subtitulo);
      if (karaoke && l.palabras) {
        // el trozo es el de la palabra que suena (o la última que sonó)
        const s = (frame - a) / fps;
        let i0 = 0;
        for (const p of partes) {
          const n = p.split(/\s+/).filter(Boolean).length;
          const fin = l.palabras[i0 + n - 1][1];
          if (s < fin + 0.05 || i0 + n >= l.palabras.length) {
            kar = { ps: p.split(/\s+/).filter(Boolean), t: l.palabras.slice(i0, i0 + n), s };
            break;
          }
          i0 += n;
        }
        continue;
      }
      const total = partes.reduce((s, p) => s + p.length, 0);
      let acc = 0;
      for (const p of partes) {
        acc += p.length;
        if (frame - a < (acc / total) * l.frames) {
          texto = p;
          break;
        }
      }
    }
  }
  if (!texto && !kar) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 58, display: "flex", justifyContent: "center" }}>
      {kar ? (
        <div style={estiloSub}>
          {kar.ps.map((p, i) => {
            // una sola palabra encendida: la última que empezó a sonar (hasta 0.3 s después de terminar)
            let idx = -1;
            kar!.t.forEach(([t0], j) => {
              if (kar!.s >= t0) idx = j;
            });
            const t1 = kar!.t[i][1];
            const ahora = i === idx && kar!.s < t1 + 0.3;
            const dicha = i < idx || (i === idx && !ahora);
            return (
              <React.Fragment key={i}>
                <span
                  style={{
                    margin: "0 0.17em",
                    color: ahora ? acento : dicha ? "#ffffff" : "#9aa3c2",
                    display: "inline-block",
                    scale: ahora ? "1.05" : "1",
                  }}
                >
                  {p}
                </span>
              </React.Fragment>
            );
          })}
        </div>
      ) : (
        <div style={estiloSub}>{texto}</div>
      )}
    </div>
  );
};

// ---------- Capítulos ----------

type Cap = { nombre: string; from: number; to: number };

export const capitulos = (plan: Plan): Cap[] => {
  const caps: Cap[] = [];
  for (const e of plan.escenas) {
    if (e.capitulo || caps.length === 0)
      caps.push({ nombre: e.capitulo ?? "Inicio", from: e.from, to: plan.total });
    if (caps.length > 1) caps[caps.length - 2].to = caps[caps.length - 1].from;
  }
  return caps;
};

/** Barra de progreso por capítulos (arriba) + nombre del capítulo actual. */
const BarraCapitulos: React.FC<{ plan: Plan; acento: string }> = ({ plan, acento }) => {
  const frame = useCurrentFrame();
  const caps = capitulos(plan);
  const i = Math.max(0, caps.findIndex((c) => frame >= c.from && frame < c.to));
  const actual = caps[i];
  const enCap = frame - actual.from;
  const chip = interpolate(enCap, [0, 12], [0, 1], { extrapolateRight: "clamp" });
  return (
    <>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 8, display: "flex", gap: 6 }}>
        {caps.map((c, k) => {
          const p = interpolate(frame, [c.from, c.to], [0, 100], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <div key={k} style={{ flex: c.to - c.from, background: `${C.dim}33` }}>
              <div style={{ width: `${p}%`, height: "100%", background: acento }} />
            </div>
          );
        })}
      </div>
      {caps.length > 1 && (
        <div
          style={{
            position: "absolute",
            top: 36,
            left: 64,
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: 26,
            color: C.ink,
            opacity: chip,
            translate: `${interpolate(chip, [0, 1], [-20, 0])}px 0px`,
          }}
        >
          <span
            style={{
              fontFamily: MONO,
              fontSize: 22,
              background: acento,
              color: C.bg,
              borderRadius: 10,
              padding: "4px 12px",
            }}
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          {actual.nombre}
        </div>
      )}
    </>
  );
};

// ---------- Escenas comunes ----------

/** Tarjeta grande al inicio de un capítulo. */
export const TituloCapitulo: React.FC<{ n: number; nombre: string; acento?: string }> = ({
  n,
  nombre,
  acento = C.yellow,
}) => {
  const p = useIn(0);
  return (
    <Stage gap={20}>
      <div
        style={{
          fontFamily: MONO,
          fontSize: 40,
          color: acento,
          opacity: interpolate(p, [0, 0.4], [0, 1], { extrapolateRight: "clamp" }),
        }}
      >
        CAPÍTULO {n}
      </div>
      <Words text={nombre} size={120} delay={6} />
      <Sfx src="whoosh.wav" at={0} volume={0.35} />
    </Stage>
  );
};

/**
 * Cierre estándar del canal. Deja libre la mitad derecha para la pantalla
 * final de YouTube (2 videos + botón de suscribirse), que pide 5–20 s al final.
 */
export const Cierre: React.FC<EscenaProps> = () => (
  <AbsoluteFill style={{ padding: "150px 120px 210px 120px", display: "flex", flexDirection: "row" }}>
    <div style={{ flex: 0.46, display: "flex", flexDirection: "column", justifyContent: "center", gap: 30 }}>
      <Words text="¿Te *sirvió?*" size={110} align="left" />
      <Words text="Ve más videos en" size={54} weight={800} align="left" delay={18} stagger={2} />
      <Words
        text="*@UniversoCienciaDatos*"
        size={50}
        weight={800}
        align="left"
        delay={28}
        accent={C.green}
        style={{ fontFamily: MONO }}
      />
      <Words text="Suscríbete y sigue aprendiendo →" size={38} weight={600} color={C.dim} align="left" delay={45} />
      <Sfx src="ding.wav" at={18} volume={0.4} />
    </div>
    <div style={{ flex: 0.54 }} />
  </AbsoluteFill>
);

// ---------- Video completo ----------

const Entrada: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ opacity: interpolate(frame, [0, 8], [0, 1], { extrapolateRight: "clamp" }) }}>
      {children}
    </AbsoluteFill>
  );
};

export const VideoLargo: React.FC<{
  guion: Guion;
  escenas: Escenas;
  /** Capa fija sobre todas las escenas (por ejemplo, el crédito de la fuente de datos). */
  extra?: React.ReactNode;
}> = ({ guion, escenas, extra }) => {
  const plan = planificar(guion);
  const acento = guion.acento ?? C.blue;
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      {guion.fondo === "rejilla" ? <Rejilla accent={acento} /> : <Bg accent={acento} />}
      {plan.escenas.map((e) => {
        const Comp = escenas[e.id];
        if (!Comp) throw new Error(`Falta el componente de la escena "${e.id}" en ${guion.id}`);
        return (
          <Sequence key={e.id} from={e.from} durationInFrames={e.frames} name={e.id}>
            <Entrada>
              <Comp lineas={e.lineas} frames={e.frames} />
            </Entrada>
          </Sequence>
        );
      })}
      {extra}
      <Handle />
      <BarraCapitulos plan={plan} acento={acento} />
      {guion.subtitulos !== false && <Subtitulos plan={plan} karaoke={guion.karaoke} acento={acento} />}
      <Narracion id={guion.id} plan={plan} />
      <MusicaFondo src={guion.musica} plan={plan} />
    </AbsoluteFill>
  );
};

/** Convierte el JSON importado de src/guiones/ al tipo Guion. */
export const leerGuion = (json: unknown) => json as Guion;

/**
 * Frame (relativo a la escena) en que Alex empieza a decir la palabra del subtítulo que contiene `palabra`
 * (sin mayúsculas ni signos; `n` = cuál aparición). Usa los tiempos del karaoke; si no hay, estima por posición.
 * Sirve para que lo que aparece en pantalla coincida con lo que se dice.
 */
export const enPalabra = (l: LineaPlan, palabra: string, n = 0): number => {
  const norm = (x: string) => x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9ñ]/g, "");
  const ps = l.subtitulo.split(/\s+/).filter(Boolean);
  const buscada = norm(palabra);
  let vistos = 0;
  for (let i = 0; i < ps.length; i++) {
    // los números se comparan exactos ("1" no debe encontrar "10")
    if (/^[0-9]+$/.test(buscada) ? norm(ps[i]) === buscada : norm(ps[i]).includes(buscada)) {
      if (vistos === n) {
        if (l.palabras) return l.at + Math.round(l.palabras[i][0] * 30);
        return l.at + Math.round((i / ps.length) * l.frames);
      }
      vistos++;
    }
  }
  return l.at;
};
