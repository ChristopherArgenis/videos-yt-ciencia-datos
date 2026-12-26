import React from "react";
import { useCurrentFrame } from "remotion";
import { Card, Sticker, Stage, Words } from "../kit/kit";
import { enPalabra, leerGuion, VideoLargo, type EscenaProps, type LineaPlan } from "../kit/largo";
import { Aparece, Chip } from "../kit/futbol";
import { CierreCurso } from "../kit/curso";
import { CIAN, FondoCiudad, FuenteBD, Panel, SerieBigData } from "../kit/bigdata";
import { Lienzo } from "../kit/three/Lienzo";
import { camaraEn } from "../kit/three/Camara";
import { ClusterHDFS, COLORES_BLOQUE, FilaRacks, NODO_CAE, nombreNodo, PasilloRacks, RECOPIA, REPLICAS } from "../kit/three/BigData3D";
import { C, FONT, MONO } from "../kit/theme";
import guion from "../guiones/bd05-hdfs.json";

// Big Data #5 · Sistemas distribuidos y HDFS (PUA Datos Masivos: II 2.1.2.1 + III 3.1, 3.2.2, 3.2.4).
// Rejilla + karaoke + voz_c. 3D con look de cine: pasillo de racks que fallan (gancho), clúster HDFS con bloques
// y réplicas, latidos y recuperación, y una fila de racks que crece. Cada pieza tiene un ciclo fijo y lo que
// aparece se sincroniza con la palabra dicha (enPalabra).

const p0 = (frame: number, a: number, dur: number) => Math.max(0, Math.min(1, (frame - a) / Math.max(1, dur)));
const suave = (t: number) => t * t * (3 - 2 * t);
const W = (l: LineaPlan, p: string, n = 0) => enPalabra(l, p, n);

const Titulo: React.FC<{ children: React.ReactNode; color?: string; size?: number }> = ({ children, color = C.ink, size = 34 }) => (
  <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: size, color, lineHeight: 1.15 }}>{children}</div>
);
const Sub: React.FC<{ children: React.ReactNode; color?: string; size?: number }> = ({ children, color = C.dim, size = 24 }) => (
  <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: size, color }}>{children}</div>
);
const CINE = { exposicion: 1.35, rayos: 0, bloom: 0.5, umbral: 0.8, negros: 0.25 };
const ORO = "#ffd166";
const nombreBloque = (b: number) => `B${b + 1}`;

// ───────────────────────── Gancho: mil máquinas que fallan ─────────────────────────

const Gancho: React.FC<EscenaProps> = ({ lineas, frames }) => {
  const [g1, g2] = lineas;
  const frame = useCurrentFrame();
  const s = frame / 30;
  const atRack = W(g1, "racks");
  const cam = camaraEn(
    [
      [0, { pos: [0, 1.9, 5], mira: [0, 1.5, -10], fov: 50 }],
      [atRack / 30, { pos: [0.6, 1.8, -1], mira: [-1.6, 1.5, -7], fov: 48 }],
      [frames / 30, { pos: [0.3, 1.9, -5], mira: [0, 1.5, -18], fov: 50 }],
    ],
    s,
  );
  const cifras: [string, number, string][] = [
    ["~1 000 máquinas", W(g1, "1"), C.coral],
    ["miles de discos duros", W(g1, "discos"), C.coral],
    ["~20 racks completos", atRack, C.coral],
  ];
  return (
    <>
      <Lienzo cam={cam} fondo="#03050b" ambiente={0.2} luz={{ pos: [0, 6, 4], intensidad: 0.5, color: "#cfe0ff" }} cine={CINE} bruma={{ color: "#03050b", densidad: 0.05 }}>
        <PasilloRacks s={s} tRack={atRack / 30} />
      </Lienzo>
      <div style={{ position: "absolute", left: 80, top: 120 }}>
        <Aparece at={g1.at}>
          <Chip bg={CIAN} color={C.bg} size={30}>
            Google · primer año de un clúster nuevo
          </Chip>
        </Aparece>
      </div>
      <div style={{ position: "absolute", right: 90, top: 120, display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-end" }}>
        {cifras.map(([t, at, col]) =>
          frame >= at ? (
            <Aparece key={t} at={at}>
              <Panel color={col} style={{ padding: "10px 22px" }}>
                <Titulo size={40} color={col}>
                  ✕ {t}
                </Titulo>
              </Panel>
            </Aparece>
          ) : null,
        )}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 230, display: "flex", justifyContent: "center" }}>
        {frame >= W(g2, "funcionando") && frame < W(g2, "Cómo") && (
          <Sticker bg={C.green} color={C.bg} size={40} delay={W(g2, "funcionando")}>
            …y el sistema sigue funcionando, sin perder nada
          </Sticker>
        )}
        {frame >= W(g2, "Cómo") && (
          <Sticker bg={CIAN} color={C.bg} size={40} delay={W(g2, "Cómo")}>
            ¿cómo guardas datos en máquinas que se rompen?
          </Sticker>
        )}
      </div>
      <FuenteBD>J. Dean, «Designs, Lessons and Advice from Building Large Distributed Systems», LADIS (2009) · ilustración 3D</FuenteBD>
    </>
  );
};

// ───────────────────────── ¿Por qué repartir? ─────────────────────────

const reloj = (seg: number) => {
  if (seg >= 3600) {
    // con horas se redondea al minuto: 10 000 s se lee «2 h 47 min», como la fórmula
    const tot = Math.round(seg / 60);
    return `${Math.floor(tot / 60)} h ${String(tot % 60).padStart(2, "0")} min`;
  }
  return `${Math.floor(seg / 60)} min ${String(Math.floor(seg % 60)).padStart(2, "0")} s`;
};

const BarraLectura: React.FC<{ p: number; w: number; h?: number }> = ({ p, w, h = 14 }) => (
  <div style={{ width: w, height: h, background: "#ffffff14", borderRadius: h / 2 }}>
    <div style={{ width: `${100 * p}%`, height: "100%", background: CIAN, borderRadius: h / 2, boxShadow: `0 0 12px ${CIAN}88` }} />
  </div>
);

const Disco: React.FC<{ size: number; p: number }> = ({ size, p }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle cx={50} cy={50} r={46} fill="#0d1a30" stroke={CIAN} strokeWidth={4} />
    <circle cx={50} cy={50} r={12} fill={CIAN} fillOpacity={0.4} />
    <path d={`M50 50 L${50 + 40 * Math.cos(p * 12 * Math.PI)} ${50 + 40 * Math.sin(p * 12 * Math.PI)}`} stroke={ORO} strokeWidth={5} strokeLinecap="round" />
  </svg>
);

const Elefante: React.FC = () => (
  <svg width={150} height={110} viewBox="0 0 150 110" style={{ overflow: "visible" }}>
    <g fill="none" stroke={ORO} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M30 80 C20 40 50 20 85 25 C120 30 135 55 125 80" />
      <path d="M45 80 V100 M70 82 V100 M100 82 V100 M120 80 V100" />
      <path d="M30 60 C10 62 5 80 12 98" />
      <path d="M50 40 C60 30 75 38 70 52" />
      <circle cx={40} cy={48} r={2.5} fill={ORO} />
    </g>
  </svg>
);

const Repartir: React.FC<EscenaProps> = ({ lineas }) => {
  const [d1, d2, d3, d4, d5] = lineas;
  const frame = useCurrentFrame();
  if (frame < d3.at) {
    const a1 = W(d1, "Leer");
    const p1 = suave(p0(frame, a1, d2.at - a1));
    const a2 = W(d2, "100");
    const p2 = suave(p0(frame, a2, 45));
    return (
      <Stage gap={30}>
        <div style={{ display: "flex", gap: 60, alignItems: "stretch" }}>
          <Card accent={CIAN} style={{ width: 640, padding: "22px 30px", display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
            <Sub color={CIAN}>1 DISCO</Sub>
            <Disco size={190} p={p1} />
            <BarraLectura p={p1} w={540} />
            <Titulo size={64} color={p1 >= 0.999 ? C.coral : C.ink}>
              {reloj(10000 * p1)}
            </Titulo>
          </Card>
          <div style={{ opacity: frame >= a2 ? 1 : 0.1 }}>
            <Card accent={C.green} style={{ width: 640, padding: "22px 30px", display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
              <Sub color={C.green}>100 DISCOS A LA VEZ</Sub>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 46px)", gap: 6 }}>
                {Array.from({ length: 100 }).map((_, i) => (
                  <div key={i} style={{ height: 14, background: "#ffffff14", borderRadius: 4 }}>
                    <div style={{ width: `${100 * p2}%`, height: "100%", background: C.green, borderRadius: 4 }} />
                  </div>
                ))}
              </div>
              <BarraLectura p={p2} w={540} />
              <Titulo size={64} color={C.green}>
                {reloj(100 * p2)}
              </Titulo>
            </Card>
          </div>
        </div>
        <Panel color={ORO}>
          <Titulo size={34}>
            1 TB ÷ 100 MB/s = 10 000 s ≈ 2 h 47 min
            {frame >= a2 && <span style={{ color: C.green }}> · ÷ 100 discos = 100 s</span>}
          </Titulo>
        </Panel>
        <FuenteBD>Ejemplo simplificado · idea de T. White, «Hadoop: The Definitive Guide» (O'Reilly)</FuenteBD>
      </Stage>
    );
  }
  if (frame < d4.at) {
    const n = 6;
    const pts = Array.from({ length: n }, (_, i) => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
      return [450 + 300 * Math.cos(a), 230 + 170 * Math.sin(a)];
    });
    const atUna = W(d3, "sola");
    const una = suave(p0(frame, atUna, 20));
    // un paquete recorre la red: un salto cada 0.5 s, siempre en el mismo orden
    const k = Math.floor((frame - d3.at) / 15);
    const pk = ((frame - d3.at) % 15) / 15;
    const [ax, ay] = pts[k % n];
    const [bx, by] = pts[(k + 1) % n];
    return (
      <Stage gap={24}>
        <Words text="Sistema *distribuido*" size={66} accent={CIAN} delay={d3.at} />
        <svg width={900} height={460}>
          <rect x={90} y={30} width={720} height={400} rx={30} fill="none" stroke={CIAN} strokeWidth={4} strokeDasharray="14 10" opacity={una} />
          {pts.map(([x, y], i) => pts.slice(i + 1).map(([x2, y2], j) => <line key={`${i}-${j}`} x1={x} y1={y} x2={x2} y2={y2} stroke="#1d5a8a" strokeWidth={2} />))}
          <circle cx={ax + (bx - ax) * pk} cy={ay + (by - ay) * pk} r={9} fill={ORO} />
          {pts.map(([x, y], i) => (
            <g key={i} transform={`translate(${x - 50},${y - 35})`}>
              <rect width={100} height={64} rx={10} fill="#0d1a30" stroke={CIAN} strokeWidth={3} />
              <rect x={14} y={14} width={72} height={8} rx={3} fill={CIAN} opacity={0.6} />
              <rect x={14} y={30} width={72} height={8} rx={3} fill={CIAN} opacity={0.6} />
              <circle cx={80} cy={50} r={4} fill={C.green} />
            </g>
          ))}
          {una > 0 && (
            <text x={450} y={240} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} fill={CIAN} opacity={una}>
              = 1 sola
            </text>
          )}
        </svg>
        {frame >= W(d3, "lados") && (
          <Aparece at={W(d3, "lados")}>
            <Chip bg="#ffffff14" color={C.ink} size={28}>
              crecer hacia los lados (episodio 4)
            </Chip>
          </Aparece>
        )}
      </Stage>
    );
  }
  if (frame < d5.at) {
    return (
      <Stage gap={30}>
        <Aparece at={d4.at}>
          <Chip bg={C.coral} color={C.ink} size={32}>
            con miles de máquinas, algo siempre falla
          </Chip>
        </Aparece>
        {frame >= W(d4, "2003") && (
          <Aparece at={W(d4, "2003")}>
            <Card accent={CIAN} style={{ width: 1300, padding: "30px 44px" }}>
              <Sub color={CIAN}>GOOGLE · 2003 · «THE GOOGLE FILE SYSTEM»</Sub>
              <div style={{ marginTop: 14, fontFamily: FONT, fontWeight: 900, fontSize: 60, color: C.ink, lineHeight: 1.15 }}>
                «Las fallas son <span style={{ color: C.coral }}>la norma</span>, no la excepción»
              </div>
              {frame >= W(d4, "GFS") && <Sub color={C.ink}>→ su sistema de archivos, GFS, se diseñó pensando en eso</Sub>}
            </Card>
          </Aparece>
        )}
        <FuenteBD>S. Ghemawat, H. Gobioff y S.-T. Leung, «The Google File System», SOSP (2003)</FuenteBD>
      </Stage>
    );
  }
  const hitos: [string, string, string, number][] = [
    ["2003", "GFS", "el artículo de Google", d5.at],
    ["2004", "Nutch", "Cutting y Cafarella: versión libre", W(d5, "libre")],
    ["2006", "Hadoop", "su sistema de archivos: HDFS", W(d5, "HDFS")],
  ];
  return (
    <Stage gap={36}>
      <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
        {hitos.map(([anio, n, t, at], i) => (
          <React.Fragment key={anio}>
            {i > 0 && <Titulo size={50} color={frame >= at ? CIAN : "#ffffff22"}>→</Titulo>}
            <div style={{ opacity: frame >= at ? 1 : 0.12 }}>
              <Card accent={i === 2 ? ORO : CIAN} style={{ width: 420, textAlign: "center", padding: "20px 18px" }}>
                <Sub color={i === 2 ? ORO : CIAN} size={30}>
                  {anio}
                </Sub>
                <Titulo size={52}>{n}</Titulo>
                <Sub color={C.ink}>{t}</Sub>
              </Card>
            </div>
          </React.Fragment>
        ))}
      </div>
      <div style={{ height: 130 }}>
        {frame >= W(d5, "elefante") && (
          <Aparece at={W(d5, "elefante")}>
            <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
              <Elefante />
              <Titulo size={34} color={ORO}>
                «Hadoop»: el elefante de peluche del hijo de Doug Cutting
              </Titulo>
            </div>
          </Aparece>
        )}
      </div>
      <FuenteBD>Historia de Apache Hadoop (Apache Software Foundation) · dibujo ilustrativo</FuenteBD>
    </Stage>
  );
};

// ───────────────────────── Cómo funciona HDFS ─────────────────────────

const Hdfs: React.FC<EscenaProps> = ({ lineas, frames }) => {
  const [h1, h2, h3, h4, h5] = lineas;
  const frame = useCurrentFrame();
  const s = frame / 30;
  const envio = (h3.at + 10) / 30;
  const cam = camaraEn(
    [
      [0, { pos: [-1.2, 3.4, 14], mira: [-1.4, 1.6, 0], fov: 40 }],
      [h2.at / 30, { pos: [-0.6, 3.8, 12.5], mira: [-0.6, 2.0, 0], fov: 40 }],
      [h4.at / 30, { pos: [0.4, 3.2, 13], mira: [0, 1.5, 0], fov: 40 }],
      [h5.at / 30, { pos: [0.6, 3.4, 15], mira: [0.4, 1.5, 0], fov: 40 }],
      [frames / 30, { pos: [1.2, 3.2, 14.5], mira: [0.6, 1.5, 0], fov: 40 }],
    ],
    s,
  );
  const listos = REPLICAS.map((_, k) => frame >= (envio + k * 0.5 + 1.2) * 30);
  const nListos = listos.filter(Boolean).length;
  const atCae = W(h4, "cae");
  return (
    <>
      <Lienzo cam={cam} fondo="#03050b" ambiente={0.25} luz={{ pos: [-3, 8, 6], intensidad: 0.7, color: "#cfe0ff" }} cine={CINE} bruma={{ color: "#03050b", densidad: 0.02 }}>
        <ClusterHDFS s={s} t={{ corte: W(h2, "corta") / 30, envio, rackCae: atCae / 30, lee: h5.at / 30 }} />
      </Lienzo>
      {/* qué es cada máquina */}
      <div style={{ position: "absolute", left: 80, top: 120, display: "flex", flexDirection: "column", gap: 12 }}>
        {frame >= W(h1, "NameNode") && (
          <Aparece at={W(h1, "NameNode")}>
            <Chip bg={ORO} color={C.bg} size={28}>
              NameNode = el índice: qué hay y dónde
            </Chip>
          </Aparece>
        )}
        {frame >= W(h1, "DataNodes") && (
          <Aparece at={W(h1, "DataNodes")}>
            <Chip bg={CIAN} color={C.bg} size={28}>
              DataNodes = guardan los bloques
            </Chip>
          </Aparece>
        )}
        {frame >= W(h2, "8") && frame < h4.at && (
          <Aparece at={W(h2, "8")}>
            <Chip bg="#ffffff18" color={C.ink} size={28}>
              video.mp4 · 1 GB → 8 bloques × 128 MB
            </Chip>
          </Aparece>
        )}
      </div>
      {/* índice del NameNode: una línea por bloque cuando sus 3 copias ya llegaron */}
      {frame >= h3.at && frame < h5.at && (
        <div style={{ position: "absolute", right: 70, top: 120, width: 420 }}>
          <Panel color={ORO} style={{ padding: "12px 20px" }}>
            <Sub color={ORO} size={22}>
              ÍNDICE DEL NAMENODE
            </Sub>
            {REPLICAS.map((r, k) => (
              <div key={k} style={{ fontFamily: MONO, fontWeight: 700, fontSize: 22, color: listos[k] ? C.ink : "#ffffff22", display: "flex", gap: 10 }}>
                <span style={{ color: listos[k] ? COLORES_BLOQUE[k] : "#ffffff22", width: 40 }}>{nombreBloque(k)}</span>→ {r.map(nombreNodo).join(" · ")}
              </div>
            ))}
          </Panel>
        </div>
      )}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 225, display: "flex", justifyContent: "center" }}>
        {frame >= W(h3, "24") && frame < h4.at && (
          <Aparece at={W(h3, "24")}>
            <Panel color={CIAN}>
              <Titulo size={40}>
                8 bloques × 3 = <span style={{ color: CIAN }}>{Math.min(24, nListos * 3)} copias</span> · 3 GB de disco
              </Titulo>
            </Panel>
          </Aparece>
        )}
        {frame >= W(h4, "guarda") && frame < atCae && (
          <Aparece at={W(h4, "guarda")}>
            <Panel color={CIAN}>
              <Titulo size={36}>1 copia en un rack · 2 copias en otro rack</Titulo>
            </Panel>
          </Aparece>
        )}
        {frame >= atCae && frame < h5.at && (
          <Aparece at={atCae}>
            <Panel color={C.coral}>
              <Titulo size={36}>
                <span style={{ color: C.coral }}>RACK 2 caído</span> → cada bloque aún tiene copia en el RACK 1
              </Titulo>
            </Panel>
          </Aparece>
        )}
        {frame >= h5.at && (
          <Aparece at={h5.at}>
            <Panel color={ORO}>
              <Titulo size={34}>
                el NameNode solo dice <span style={{ color: ORO }}>dónde</span>
                {frame >= W(h5, "directo") && <span> · los datos van directo, de varios DataNodes a la vez</span>}
              </Titulo>
            </Panel>
          </Aparece>
        )}
      </div>
      <FuenteBD>Apache Hadoop, «HDFS Architecture»: bloques de 128 MB y 3 réplicas por defecto · ilustración 3D</FuenteBD>
    </>
  );
};

// ───────────────────────── Cuando un servidor cae ─────────────────────────

const Falla: React.FC<EscenaProps> = ({ lineas, frames }) => {
  const [f1, f2, f3] = lineas;
  const frame = useCurrentFrame();
  const s = frame / 30;
  const atMuere = W(f1, "deja");
  const atMarca = W(f1, "muerto");
  const atPide = W(f2, "pide");
  const finRecopia = atPide + (RECOPIA.length - 1) * 30 + 24;
  const cam = camaraEn(
    [
      [0, { pos: [1.0, 3.4, 15], mira: [1.4, 1.6, 0], fov: 40 }],
      [atMuere / 30, { pos: [1.6, 3.1, 13.5], mira: [1.6, 1.6, 0], fov: 40 }],
      [frames / 30, { pos: [0.6, 3.5, 15], mira: [1.2, 1.6, 0], fov: 40 }],
    ],
    s,
  );
  const perdidos = RECOPIA.map(([b]) => b);
  const relojMin = Math.min(10, 10 * p0(frame, atMuere, atMarca - atMuere));
  return (
    <>
      <Lienzo cam={cam} fondo="#03050b" ambiente={0.25} luz={{ pos: [-3, 8, 6], intensidad: 0.7, color: "#cfe0ff" }} cine={CINE} bruma={{ color: "#03050b", densidad: 0.02 }}>
        <ClusterHDFS s={s} t={{ corte: -100, envio: -100, latido: true, muere: atMuere / 30, marca: atMarca / 30, recopia: atPide / 30 }} />
      </Lienzo>
      <div style={{ position: "absolute", left: 80, top: 120, display: "flex", flexDirection: "column", gap: 12 }}>
        {frame >= W(f1, "latido") && (
          <Aparece at={W(f1, "latido")}>
            <Chip bg={CIAN} color={C.bg} size={28}>
              latido cada 3 s: «sigo vivo»
            </Chip>
          </Aparece>
        )}
      </div>
      {frame >= atMuere && (
        <div style={{ position: "absolute", right: 60, top: 120, width: 470 }}>
          <Panel color={frame >= finRecopia ? C.green : frame >= atMarca ? ORO : C.coral}>
            <Sub color={C.coral} size={22}>
              {nombreNodo(NODO_CAE)} · sin latido
            </Sub>
            <Titulo size={56} color={frame >= atMarca ? C.coral : C.ink}>
              {Math.floor(relojMin)}:{String(Math.floor((relojMin % 1) * 60)).padStart(2, "0")} min
            </Titulo>
            <Sub size={18}>tiempo acelerado</Sub>
            {frame >= atMarca && (
              <div style={{ marginTop: 10 }}>
                <Titulo size={30} color={C.coral}>
                  ✕ dado por muerto
                </Titulo>
                {frame >= f2.at && (
                  <div style={{ display: "flex", gap: 10, marginTop: 8, flexWrap: "wrap" }}>
                    {perdidos.map((b, k) => {
                      const ok = frame >= atPide + k * 30 + 24;
                      return (
                        <Chip key={b} bg={ok ? C.green : ORO} color={C.bg} size={24}>
                          {nombreBloque(b)}: {ok ? "3" : "2"} de 3
                        </Chip>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </Panel>
        </div>
      )}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 225, display: "flex", justifyContent: "center" }}>
        {frame >= finRecopia && frame < f3.at && (
          <Aparece at={finRecopia}>
            <Panel color={C.green}>
              <Titulo size={36}>
                <span style={{ color: C.green }}>✓</span> todo vuelve a tener 3 copias, sin que nadie haga nada
              </Titulo>
            </Panel>
          </Aparece>
        )}
        {frame >= W(f3, "asume") && (
          <Sticker bg={ORO} color={C.bg} size={40} delay={W(f3, "asume")}>
            no evita las fallas: asume que van a pasar
          </Sticker>
        )}
      </div>
      <FuenteBD>Apache Hadoop, «HDFS Architecture» y hdfs-default.xml (latido cada 3 s) · ilustración 3D</FuenteBD>
    </>
  );
};

// ───────────────────────── Almacenamiento escalable ─────────────────────────

const Escalar: React.FC<EscenaProps> = ({ lineas, frames }) => {
  const [e1, e2, e3] = lineas;
  const frame = useCurrentFrame();
  const s = frame / 30;
  const atAgrega = W(e1, "Agregas");
  // un rack nuevo cada 0.4 s (12 cuadros), de 2 a 12
  const n = Math.min(12, 2 + Math.max(0, (frame - atAgrega) / 12));
  const lleno = Math.floor(n);
  const cam = camaraEn(
    [
      [0, { pos: [0, 3, 10], mira: [0, 1.8, 0], fov: 40 }],
      [atAgrega / 30, { pos: [0, 3.2, 11], mira: [0, 1.8, 0], fov: 40 }],
      [atAgrega / 30 + 5, { pos: [0, 7, 36], mira: [0, 1.5, 0], fov: 40 }],
      [frames / 30, { pos: [-3, 7, 38], mira: [0, 1.5, 0], fov: 40 }],
    ],
    s,
  );
  const tarjetas = frame >= e2.at;
  return (
    <>
      <Lienzo cam={cam} fondo="#03050b" ambiente={0.25} luz={{ pos: [-3, 8, 6], intensidad: 0.7, color: "#cfe0ff" }} cine={CINE} bruma={{ color: "#03050b", densidad: 0.015 }}>
        <FilaRacks s={s} n={n} />
      </Lienzo>
      {!tarjetas && (
        <>
          <div style={{ position: "absolute", left: 80, top: 120, width: 520 }}>
            <Panel color={CIAN}>
              <Sub color={CIAN} size={22}>
                CAPACIDAD DEL CLÚSTER
              </Sub>
              <div style={{ display: "flex", gap: 5, marginTop: 10, alignItems: "flex-end", height: 120 }}>
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} style={{ width: 34, height: 10 * (i + 1), borderRadius: 4, background: i < lleno ? CIAN : "#ffffff12", boxShadow: i < lleno ? `0 0 10px ${CIAN}66` : "none" }} />
                ))}
              </div>
              <Sub color={C.ink}>{lleno} racks · crecer hacia los lados</Sub>
            </Panel>
          </div>
          {frame >= W(e1, "2010") && (
            <div style={{ position: "absolute", right: 80, top: 120 }}>
              <Aparece at={W(e1, "2010")}>
                <Panel color={ORO}>
                  <Sub color={ORO}>YAHOO · 2010</Sub>
                  <Titulo size={64}>
                    {Math.round(25 * suave(p0(frame, W(e1, "25") - 8, 24)))} <span style={{ color: ORO }}>PB</span>
                  </Titulo>
                  <Sub color={C.ink}>en HDFS</Sub>
                </Panel>
              </Aparece>
            </div>
          )}
          <FuenteBD>K. Shvachko, H. Kuang, S. Radia y R. Chansler, «The Hadoop Distributed File System», IEEE MSST (2010) · ilustración 3D</FuenteBD>
        </>
      )}
      {tarjetas && (
        <>
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #03050bcc 0%, #03050bee 60%, #03050bf5 100%)" }} />
          <Stage gap={28}>
            <Words text="HDFS *no sirve para todo*" size={60} accent={C.coral} delay={e2.at} />
            <div style={{ display: "flex", gap: 30 }}>
              <div style={{ opacity: frame >= W(e2, "enormes") ? 1 : 0.15 }}>
                <Card accent={CIAN} style={{ width: 720, padding: "22px 28px", minHeight: 330 }}>
                  <Titulo size={36} color={CIAN}>
                    Escribe una vez, lee muchas
                  </Titulo>
                  <svg width={640} height={150} style={{ marginTop: 14 }}>
                    {Array.from({ length: 8 }).map((_, i) => (
                      <rect key={i} x={10 + i * 62} y={40} width={56} height={60} rx={8} fill={COLORES_BLOQUE[i]} fillOpacity={0.85} />
                    ))}
                    {/* bloque nuevo que se agrega al final, cada 1 s */}
                    <rect x={10 + 8 * 62} y={40} width={56} height={60} rx={8} fill={C.green} opacity={frame >= W(e2, "final") ? 0.4 + 0.6 * (((frame - W(e2, "final")) % 30) / 30) : 0} />
                    {frame >= W(e2, "editar") && (
                      <g transform="translate(225,70)">
                        <circle r={34} fill="#03050b" stroke={C.coral} strokeWidth={5} />
                        <path d="M-12 -2 V-10 A12 12 0 0 1 12 -10 V-2" fill="none" stroke={C.coral} strokeWidth={5} />
                        <rect x={-16} y={-3} width={32} height={22} rx={4} fill={C.coral} />
                      </g>
                    )}
                  </svg>
                  <Sub color={C.ink}>no se edita a la mitad · solo se agrega al final</Sub>
                </Card>
              </div>
              <div style={{ opacity: frame >= W(e3, "pequeños") ? 1 : 0.15 }}>
                <Card accent={C.coral} style={{ width: 720, padding: "22px 28px", minHeight: 330 }}>
                  <Titulo size={36} color={C.coral}>
                    Archivos pequeños
                  </Titulo>
                  <div style={{ marginTop: 14, display: "grid", gridTemplateColumns: "repeat(20, 24px)", gap: 6 }}>
                    {Array.from({ length: 60 }).map((_, i) => (
                      <div key={i} style={{ height: 18, borderRadius: 3, background: frame >= W(e3, "pequeños") + i * 1.5 ? C.coral : "#ffffff12" }} />
                    ))}
                  </div>
                  <div style={{ marginTop: 16 }}>
                    <Sub color={ORO} size={22}>
                      memoria del NameNode
                    </Sub>
                    <div style={{ width: 640, height: 26, background: "#ffffff12", borderRadius: 8, marginTop: 6 }}>
                      <div style={{ width: `${92 * suave(p0(frame, W(e3, "10"), 40))}%`, height: "100%", background: ORO, borderRadius: 8 }} />
                    </div>
                  </div>
                  <Sub color={C.ink}>~150 bytes por archivo y por bloque · 10 millones ≈ 3 GB</Sub>
                </Card>
              </div>
            </div>
            <FuenteBD>T. White, «The Small Files Problem», blog de Cloudera (2009) · ejemplo simplificado</FuenteBD>
          </Stage>
        </>
      )}
    </>
  );
};

// ───────────────────────── Mitos ─────────────────────────

const Mitos: React.FC<EscenaProps> = ({ lineas }) => {
  const [m1, m2, m3] = lineas;
  const frame = useCurrentFrame();
  const mitos: [string, string, LineaPlan, string, string][] = [
    ["3 copias = respaldo", "protege de discos rotos, no de errores humanos", m1, "Falso", "VERDAD"],
    ["si cae el NameNode, se pierden los datos", "los bloques siguen · NameNode de reserva (Hadoop 2)", m2, "Tampoco", "VERDAD"],
    ["HDFS ya no importa", "la nube usa las mismas ideas", m3, "Media", "MEDIA VERDAD"],
  ];
  const actual = frame < m2.at ? 0 : frame < m3.at ? 1 : 2;
  const atBorra = W(m1, "borras");
  const borrado = suave(p0(frame, W(m1, "borran"), 15));
  return (
    <Stage gap={30}>
      <div style={{ display: "flex", gap: 22 }}>
        {mitos.map(([mito, verdad, l, clave, chip], i) => {
          const volteo = frame >= W(l, clave);
          const activo = i === actual;
          return (
            <div key={i} style={{ opacity: frame >= l.at ? 1 : 0.2, scale: activo ? "1.03" : "0.97" }}>
              <Card accent={volteo ? (i === 2 ? ORO : C.green) : C.coral} style={{ width: 520, minHeight: 210, padding: "18px 24px" }}>
                <Chip bg={volteo ? (i === 2 ? ORO : C.green) : C.coral} color={C.bg} size={24}>
                  {volteo ? chip : `MITO ${i + 1}`}
                </Chip>
                <div style={{ marginTop: 12, fontFamily: FONT, fontWeight: 900, fontSize: 32, color: volteo ? C.dim : C.ink, textDecoration: volteo ? "line-through" : "none" }}>{mito}</div>
                {volteo && <div style={{ marginTop: 8, fontFamily: FONT, fontWeight: 800, fontSize: 30, color: i === 2 ? ORO : C.green }}>{verdad}</div>}
              </Card>
            </div>
          );
        })}
      </div>
      <div style={{ height: 260, display: "flex", alignItems: "center", justifyContent: "center" }}>
        {actual === 0 && frame >= atBorra && (
          <Aparece at={atBorra}>
            <Panel color={C.coral} style={{ display: "flex", alignItems: "center", gap: 30 }}>
              <Titulo size={34}>🗑️ borrar «ventas.csv»</Titulo>
              <div style={{ display: "flex", gap: 14 }}>
                {["1-1", "2-2", "2-3"].map((n) => (
                  <div key={n} style={{ textAlign: "center" }}>
                    <div style={{ width: 80, height: 60, borderRadius: 10, background: CIAN, opacity: 1 - 0.85 * borrado, border: `3px solid ${CIAN}` }} />
                    <Sub size={20}>{n}</Sub>
                  </div>
                ))}
              </div>
              {borrado > 0.5 && (
                <Titulo size={34} color={C.coral}>
                  → las 3 copias, borradas
                </Titulo>
              )}
            </Panel>
          </Aparece>
        )}
        {actual === 1 && frame >= W(m2, "Hadoop") && (
          <Aparece at={W(m2, "Hadoop")}>
            <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
              {[
                ["NameNode activo", frame >= W(m2, "control") ? C.coral : ORO, frame >= W(m2, "control") ? "✕ cae" : "trabajando"],
                ["NameNode de reserva", frame >= W(m2, "control") ? C.green : "#8a7a50", frame >= W(m2, "control") ? "✓ toma el control" : "en espera"],
              ].map(([n, col, est]) => (
                <Panel key={n} color={col}>
                  <Titulo size={32} color={col}>
                    {n}
                  </Titulo>
                  <Sub color={C.ink}>{est}</Sub>
                </Panel>
              ))}
            </div>
          </Aparece>
        )}
        {actual === 2 && frame >= W(m3, "S3") && (
          <Aparece at={W(m3, "S3")}>
            <Panel color={ORO}>
              <Titulo size={34}>☁️ almacenamiento de objetos en la nube (p. ej. Amazon S3)</Titulo>
              {frame >= W(m3, "mismas") && <Sub color={C.ink}>mismas ideas: bloques · réplicas · máquinas que fallan</Sub>}
              {frame >= W(m3, "8") && <Sub color={ORO}>→ Big Data #8: Big Data en la nube</Sub>}
            </Panel>
          </Aparece>
        )}
      </div>
      <FuenteBD>
        {actual === 1 ? "Apache Hadoop, «HDFS High Availability» (Hadoop 2.x)" : actual === 0 ? "Apache Hadoop, «HDFS Architecture» · ejemplo simplificado" : "Ejemplo simplificado"}
      </FuenteBD>
    </Stage>
  );
};

// ───────────────────────── Reto y resumen ─────────────────────────

const Quiz: React.FC<EscenaProps> = ({ lineas }) => {
  const [r1, r2] = lineas;
  const frame = useCurrentFrame();
  if (frame < r2.at) {
    const con = [1, 4, 8]; // servidores con copia del bloque
    const atServ = W(r1, "10");
    const atCopias = W(r1, "3");
    return (
      <Stage gap={28}>
        <Aparece at={r1.at}>
          <Chip bg={ORO} size={34}>
            RETO · un clúster de 10 servidores
          </Chip>
        </Aparece>
        <div style={{ display: "flex", gap: 14 }}>
          {Array.from({ length: 10 }).map((_, i) => {
            const tiene = frame >= atCopias && con.includes(i);
            return (
              <div key={i} style={{ opacity: frame >= atServ + i * 2 ? 1 : 0.1 }}>
                <div style={{ width: 120, height: 160, borderRadius: 14, background: "#0d1a30", border: `3px solid ${tiene ? COLORES_BLOQUE[1] : "#1d5a8a"}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>
                  {tiene && <div style={{ width: 60, height: 44, borderRadius: 8, background: COLORES_BLOQUE[1], boxShadow: `0 0 18px ${COLORES_BLOQUE[1]}` }} />}
                  <Sub size={22}>S{i + 1}</Sub>
                </div>
              </div>
            );
          })}
        </div>
        {frame >= W(r1, "Cuántos") && (
          <Aparece at={W(r1, "Cuántos")}>
            <Panel color={ORO}>
              <Titulo size={38}>¿Cuántos servidores pueden fallar a la vez sin perder ningún bloque, pase lo que pase?</Titulo>
            </Panel>
          </Aparece>
        )}
        {frame >= W(r1, "Déjalo") && (
          <Sticker bg={CIAN} color={C.bg} size={36} delay={W(r1, "Déjalo")}>
            Déjalo en los comentarios
          </Sticker>
        )}
      </Stage>
    );
  }
  const ideas: [string, string, string][] = [
    ["muchas máquinas = 1 sistema", CIAN, "distribuido"],
    ["bloques de 128 MB × 3 copias en racks distintos", ORO, "bloques"],
    ["si una cae, se vuelve a copiar", C.green, "cae"],
  ];
  return (
    <Stage gap={30}>
      <Words text="En *resumen*" size={72} accent={C.green} delay={r2.at} />
      <div style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "center" }}>
        {ideas.map(([t, col, pal]) => (
          <div key={t} style={{ opacity: frame >= W(r2, pal) ? 1 : 0.12 }}>
            <Card accent={col} style={{ width: 1100, textAlign: "center", padding: "16px 20px" }}>
              <Titulo size={40} color={col}>
                {t}
              </Titulo>
            </Card>
          </div>
        ))}
      </div>
    </Stage>
  );
};

const Cierre: React.FC<EscenaProps> = (p) => {
  const frame = useCurrentFrame();
  const [, x2] = p.lineas;
  return (
    <>
      {frame < x2.at && <FondoCiudad blur={6} oscuro={0.7} />}
      <CierreCurso {...p} n={6} etiqueta="PRÓXIMO · BIG DATA #6" titulo="MapReduce y *Spark*" sub="procesar los datos en mil máquinas a la vez" />
    </>
  );
};

export const BD05 = leerGuion(guion);

export const BD05Hdfs: React.FC = () => (
  <VideoLargo
    guion={BD05}
    escenas={{
      gancho: Gancho,
      serie: ({ frames }) => <SerieBigData n={5} unidad="PUA Datos Masivos · Unidad II tema 2.1.2.1 · Unidad III temas 3.1, 3.2.2 y 3.2.4" frames={frames} />,
      repartir: Repartir,
      hdfs: Hdfs,
      falla: Falla,
      escalar: Escalar,
      mitos: Mitos,
      quiz: Quiz,
      cierre: Cierre,
    }}
  />
);
