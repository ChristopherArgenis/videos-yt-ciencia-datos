import React from "react";
import { useCurrentFrame } from "remotion";
import { Card, Sticker, Stage, Words } from "../kit/kit";
import { enPalabra, leerGuion, VideoLargo, type EscenaProps, type LineaPlan } from "../kit/largo";
import { Aparece, Chip } from "../kit/futbol";
import { CierreCurso, Nota } from "../kit/curso";
import { CIAN, FondoCiudad, FuenteBD, Panel, SerieBigData } from "../kit/bigdata";
import { Lienzo } from "../kit/three/Lienzo";
import { camaraEn } from "../kit/three/Camara";
import { COLORES_NOSQL, ESTACION_X, FamiliasNoSQL, Haz, PisoBD, TablaVidrio, TorreConsultas } from "../kit/three/BigData3D";
import { C, FONT, MONO } from "../kit/theme";
import guion from "../guiones/bd04-sql-nosql.json";

// Big Data #4 · SQL vs NoSQL: 4 formas de guardar datos (PUA Datos Masivos: II 2.2 + IV 4.1).
// Rejilla + karaoke + voz_c. 3D con look de cine: torre relacional (gancho), tablas con JOIN y las 4 familias NoSQL.
// Cada máquina tiene un ciclo fijo; lo que aparece se sincroniza con la palabra dicha (enPalabra).

const p0 = (frame: number, a: number, dur: number) => Math.max(0, Math.min(1, (frame - a) / Math.max(1, dur)));
const suave = (t: number) => t * t * (3 - 2 * t);
const W = (l: LineaPlan, p: string, n = 0) => enPalabra(l, p, n);
type V3 = [number, number, number];

const Titulo: React.FC<{ children: React.ReactNode; color?: string; size?: number }> = ({ children, color = C.ink, size = 34 }) => (
  <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: size, color, lineHeight: 1.15 }}>{children}</div>
);
const Sub: React.FC<{ children: React.ReactNode; color?: string; size?: number }> = ({ children, color = C.dim, size = 24 }) => (
  <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: size, color }}>{children}</div>
);
const CINE = { exposicion: 1.35, rayos: 0, bloom: 0.5, umbral: 0.8, negros: 0.25 };
const NOMBRES_NOSQL = ["LLAVE-VALOR", "DOCUMENTOS", "COLUMNAS ANCHAS", "GRAFOS"];

// ───────────────────────── Gancho: la torre que hacía trabajo de casillero ─────────────────────────

const Gancho: React.FC<EscenaProps> = ({ lineas, frames }) => {
  const [g1, g2] = lineas;
  const frame = useCurrentFrame();
  const s = frame / 30;
  const at70 = W(g2, "70");
  const cam = camaraEn(
    [
      [0, { pos: [-6, 5, 13], mira: [0, 1.8, 0], fov: 40 }],
      [g2.at / 30, { pos: [-3.5, 3.2, 9.5], mira: [0, 1.9, 0], fov: 40 }],
      [frames / 30, { pos: [2.5, 2.8, 9], mira: [0.5, 1.9, 0], fov: 40 }],
    ],
    s,
  );
  const cuenta = Math.round(70 * suave(p0(frame, at70 - 10, 30)));
  return (
    <>
      <Lienzo cam={cam} fondo="#03050b" ambiente={0.2} luz={{ pos: [-3, 8, 6], intensidad: 0.7, color: "#cfe0ff" }} cine={CINE} bruma={{ color: "#03050b", densidad: 0.03 }}>
        <TorreConsultas s={s} />
      </Lienzo>
      <div style={{ position: "absolute", left: 80, top: 120, display: "flex", flexDirection: "column", gap: 14 }}>
        <Aparece at={g1.at}>
          <Chip bg={C.yellow} color={C.bg} size={30}>
            Amazon · temporada navideña 2004
          </Chip>
        </Aparece>
        {frame >= W(g1, "fallas") && (
          <Aparece at={W(g1, "fallas")}>
            <Chip bg={C.coral} color={C.ink} size={28}>
              ⚠ fallas en la base de datos
            </Chip>
          </Aparece>
        )}
      </div>
      {frame >= at70 - 10 && (
        <div style={{ position: "absolute", right: 90, top: 130, width: 560 }}>
          <Panel color={C.yellow}>
            <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 110, color: C.yellow, lineHeight: 1 }}>{cuenta} %</div>
            <Titulo size={32}>de las operaciones:</Titulo>
            <div style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 8 }}>
              <Chip bg={C.yellow} color={C.bg} size={26}>
                🔑 1 llave
              </Chip>
              <Titulo size={32}>→</Titulo>
              <Chip bg={CIAN} color={C.bg} size={26}>
                1 fila
              </Chip>
            </div>
          </Panel>
        </div>
      )}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 230, display: "flex", justifyContent: "center" }}>
        {frame >= W(g2, "casillero") && frame < W(g2, "forma") && (
          <Sticker bg={C.coral} color={C.ink} size={40} delay={W(g2, "casillero")}>
            una base capaz de todo… para un trabajo de casillero
          </Sticker>
        )}
        {frame >= W(g2, "forma") && (
          <Sticker bg={CIAN} color={C.bg} size={40} delay={W(g2, "forma")}>
            ¿hay una forma mejor para cada tipo de dato?
          </Sticker>
        )}
      </div>
      <FuenteBD>W. Vogels, «A Decade of Dynamo», All Things Distributed (2017) · ilustración 3D</FuenteBD>
    </>
  );
};

// ───────────────────────── Tipos de datos ─────────────────────────

const TablaMini: React.FC = () => (
  <div style={{ fontFamily: MONO, fontSize: 22, display: "grid", gridTemplateColumns: "70px 120px 100px", gap: 4 }}>
    {["id", "cliente", "total", "101", "42", "$350", "102", "17", "$90", "103", "42", "$1 200"].map((t, i) => (
      <div key={i} style={{ padding: "4px 8px", borderRadius: 6, background: i < 3 ? CIAN : "#ffffff10", color: i < 3 ? C.bg : C.ink, fontWeight: 700 }}>
        {t}
      </div>
    ))}
  </div>
);

const JsonMini: React.FC = () => (
  <pre style={{ fontFamily: MONO, fontSize: 21, color: C.ink, margin: 0, lineHeight: 1.35, textAlign: "left" }}>
    <span style={{ color: C.dim }}>{"{"}</span>
    {"\n  "}
    <span style={{ color: COLORES_NOSQL[1] }}>"cliente"</span>: 42,
    {"\n  "}
    <span style={{ color: COLORES_NOSQL[1] }}>"productos"</span>: [{"\n    "}
    {"{ "}
    <span style={{ color: COLORES_NOSQL[0] }}>"nombre"</span>: "audífonos",{"\n      "}
    <span style={{ color: COLORES_NOSQL[0] }}>"color"</span>: "negro" {"},"}
    {"\n    "}
    {"{ "}
    <span style={{ color: COLORES_NOSQL[0] }}>"nombre"</span>: "libro" {"}"}
    {"\n  ]\n"}
    <span style={{ color: C.dim }}>{"}"}</span>
  </pre>
);

const Tipos: React.FC<EscenaProps> = ({ lineas }) => {
  const [t1, t2, t3] = lineas;
  const frame = useCurrentFrame();
  const atSemi = W(t2, "semiestructurados");
  const atNo = W(t2, "estructurados", 1);
  const tarjetas: [string, string, number, React.ReactNode][] = [
    ["ESTRUCTURADOS", CIAN, W(t1, "estructurados"), <TablaMini key="t" />],
    ["SEMIESTRUCTURADOS", COLORES_NOSQL[1], atSemi, <JsonMini key="j" />],
    [
      "NO ESTRUCTURADOS",
      COLORES_NOSQL[2],
      atNo,
      <div key="n" style={{ fontSize: 76, display: "flex", gap: 18, justifyContent: "center" }}>
        <span>🖼️</span>
        <span>🎧</span>
        <span>✉️</span>
      </div>,
    ],
  ];
  return (
    <Stage gap={30}>
      <div style={{ display: "flex", gap: 24, alignItems: "stretch" }}>
        {tarjetas.map(([n, col, at, cont]) => (
          <div key={n} style={{ opacity: frame >= at ? 1 : 0.12 }}>
            <Card accent={col} style={{ width: 520, height: 400, padding: "20px 24px", display: "flex", flexDirection: "column", gap: 18 }}>
              <Chip bg={col} color={C.bg} size={26}>
                {n}
              </Chip>
              <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>{cont}</div>
            </Card>
          </div>
        ))}
      </div>
      <div style={{ height: 90 }}>
        {frame >= W(t3, "redes") && (
          <Aparece at={W(t3, "redes")}>
            <Panel color={C.coral}>
              <Titulo size={34}>
                📱 redes sociales · celulares · sensores → <span style={{ color: C.coral }}>muchos datos ya no caben en una tabla</span>
              </Titulo>
            </Panel>
          </Aparece>
        )}
      </div>
      <Nota>Ejemplo simplificado</Nota>
    </Stage>
  );
};

// ───────────────────────── SQL: tablas, JOIN, todo o nada ─────────────────────────

// Pedido f → fila del cliente que lo hizo (para el JOIN)
const JOIN = [1, 0, 1, 3, 2, 0];
const POS_CLI: V3 = [-3.2, 0.3, 0];
const POS_PED: V3 = [3.2, 0.3, 0];
const filaY = (filas: number, f: number) => POS_CLI[1] + (filas - 1 - f) * 0.48;

const SQL: React.FC<EscenaProps> = ({ lineas, frames }) => {
  const [q1, q2, q3, q4] = lineas;
  const frame = useCurrentFrame();
  const s = frame / 30;
  const atJoin = W(q2, "unir");
  // un haz por pedido cada 0.5 s, en orden
  const haces = JOIN.map((_, f) => suave(p0(frame, atJoin + f * 15, 12)));
  const luzPed = haces.map((h) => (h > 0.99 ? 1 : 0));
  const luzCli = [0, 1, 2, 3, 4].map((c) => (JOIN.some((cc, f) => cc === c && haces[f] > 0.99) ? 1 : 0));
  const cam = camaraEn(
    [
      [0, { pos: [0, 3.5, 12], mira: [0, 1.4, 0], fov: 42 }],
      [q2.at / 30, { pos: [0, 2.8, 10], mira: [0, 1.4, 0], fov: 42 }],
      [q3.at / 30, { pos: [-1.5, 2.4, 9], mira: [0, 1.3, 0], fov: 42 }],
      [frames / 30, { pos: [1.5, 3.4, 11], mira: [0, 1.3, 0], fov: 42 }],
    ],
    s,
  );
  const atTransf = W(q3, "100");
  const atFalla = W(q3, "falla");
  const atTodo = W(q3, "todo");
  const enTransf = frame >= atTransf && frame < q4.at;
  const mitad = frame >= atFalla;
  const vuelve = frame >= atTodo;
  const saldoA = vuelve ? 500 : frame >= atTransf + 20 ? 400 : 500;
  const saldoB = 200;
  return (
    <>
      <Lienzo cam={cam} fondo="#03050b" ambiente={0.25} luz={{ pos: [-3, 8, 6], intensidad: 0.7, color: "#cfe0ff" }} cine={CINE} bruma={{ color: "#03050b", densidad: 0.03 }}>
        <PisoBD />
        <TablaVidrio filas={5} cols={3} col="#38c8ff" luz={luzCli} pos={POS_CLI} />
        <TablaVidrio filas={6} cols={3} col="#c792ea" luz={luzPed} pos={POS_PED} />
        {JOIN.map((c, f) => (
          <Haz key={f} a={[POS_PED[0] - 1.45, filaY(6, f) , 0.1]} b={[POS_CLI[0] + 1.45, filaY(5, c), 0.1]} p={haces[f]} />
        ))}
      </Lienzo>
      <div style={{ position: "absolute", left: 300, top: 150 }}>
        <Chip bg={CIAN} color={C.bg} size={28}>
          CLIENTES
        </Chip>
      </div>
      <div style={{ position: "absolute", right: 300, top: 150 }}>
        <Chip bg="#c792ea" color={C.bg} size={28}>
          PEDIDOS
        </Chip>
      </div>
      {frame >= W(q1, "esquema") && frame < q2.at && (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 220, display: "flex", justifyContent: "center" }}>
          <Aparece at={W(q1, "esquema")}>
            <Panel>
              <Titulo size={32}>
                esquema fijo: <span style={{ color: CIAN }}>primero las columnas</span>, después los datos
              </Titulo>
            </Panel>
          </Aparece>
        </div>
      )}
      {frame >= atJoin && frame < q3.at && (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 220, display: "flex", justifyContent: "center" }}>
          <Aparece at={atJoin}>
            <Panel color={C.yellow}>
              <Titulo size={32}>
                <span style={{ color: C.yellow }}>JOIN</span>: cada pedido encuentra a su cliente
              </Titulo>
            </Panel>
          </Aparece>
        </div>
      )}
      {enTransf && (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 210, display: "flex", justifyContent: "center", gap: 26, alignItems: "center" }}>
          <Panel color={vuelve ? C.green : C.ink}>
            <Sub>cuenta A</Sub>
            <Titulo size={52}>${saldoA}</Titulo>
          </Panel>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 40, color: mitad && !vuelve ? C.coral : CIAN }}>{mitad && !vuelve ? "✕ falla" : "→ $100 →"}</div>
          <Panel color={vuelve ? C.green : C.ink}>
            <Sub>cuenta B</Sub>
            <Titulo size={52}>${saldoB}</Titulo>
          </Panel>
          {vuelve && (
            <Sticker bg={C.green} color={C.bg} size={40} rotate={-6} delay={atTodo}>
              TODO O NADA
            </Sticker>
          )}
        </div>
      )}
      {frame >= q4.at && (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 210, display: "flex", justifyContent: "center", gap: 24 }}>
          <Aparece at={W(q4, "arriba")}>
            <Panel color={C.green}>
              <Titulo size={32}>⬆ crecer hacia arriba</Titulo>
              <Sub>una computadora más grande</Sub>
            </Panel>
          </Aparece>
          {frame >= W(q4, "lados") && (
            <Aparece at={W(q4, "lados")}>
              <Panel color={C.coral}>
                <Titulo size={32}>⬌ crecer hacia los lados</Titulo>
                <Sub>repartir entre muchas computadoras</Sub>
              </Panel>
            </Aparece>
          )}
        </div>
      )}
      <Nota>Ejemplo simplificado · ilustración 3D</Nota>
    </>
  );
};

// ───────────────────────── Las 4 familias NoSQL ─────────────────────────

const TEXTOS_NOSQL: [string, string, string][] = [
  ["das la llave, te entrega el valor", "carritos de compra · sesiones", "Redis · DynamoDB"],
  ["cada registro, una carpeta completa", "registros con forma variable", "MongoDB"],
  ["filas enormes, columnas por familias", "muchísimas escrituras", "Bigtable (Google, 2006) · Cassandra (Facebook, 2008)"],
  ["las relaciones son tan importantes como los datos", "amigos de mis amigos", "Neo4j"],
];

const NoSQL: React.FC<EscenaProps> = ({ lineas, frames }) => {
  const [n1, ...ns] = lineas;
  const frame = useCurrentFrame();
  const s = frame / 30;
  const dur = frames / 30;
  const on = ns.map((_, i) => suave(p0(frame, n1.at + 10 + i * 12, 30)));
  const foco = ns.reduce((acc, l, i) => (frame >= l.at ? i : acc), -1);
  const cerca = (i: number) => ({ pos: [ESTACION_X[i] + 1.2, 3.0, 9.5] as V3, mira: [ESTACION_X[i], 1.9, 0] as V3, fov: 40 });
  const claves: [number, { pos: V3; mira: V3; fov: number }][] = [
    [0, { pos: [18, 14, 30], mira: [18, 1, 0], fov: 40 }],
    [ns[0].at / 30 - 1.2, { pos: [18, 10, 24], mira: [18, 1.2, 0], fov: 42 }],
  ];
  ns.forEach((l, i) => {
    const sig = ns[i + 1]?.at ?? frames;
    claves.push([l.at / 30 + 0.2, cerca(i)]);
    claves.push([sig / 30 - 1.0, { ...cerca(i), pos: [ESTACION_X[i] - 1.2, 2.8, 8.8] }]);
  });
  claves.push([dur, { ...cerca(3), pos: [ESTACION_X[3] - 1.6, 2.8, 8.6] }]);
  const cam = camaraEn(claves, s);
  return (
    <>
      <Lienzo cam={cam} fondo="#03050b" ambiente={0.22} luz={{ pos: [10, 10, 8], intensidad: 0.7, color: "#cfe0ff" }} cine={CINE} bruma={{ color: "#03050b", densidad: 0.02 }}>
        <FamiliasNoSQL s={s} on={on} />
      </Lienzo>
      <div style={{ position: "absolute", left: 0, right: 0, top: 120, display: "flex", justifyContent: "center", gap: 14 }}>
        {NOMBRES_NOSQL.map((n, i) => {
          const act = foco === i;
          return (
            <div
              key={n}
              style={{
                fontFamily: MONO,
                fontWeight: 700,
                fontSize: 26,
                padding: "6px 16px",
                borderRadius: 12,
                color: act ? C.bg : on[i] > 0.5 ? COLORES_NOSQL[i] : "#ffffff44",
                background: act ? COLORES_NOSQL[i] : "#070d1ccc",
                border: `2px solid ${COLORES_NOSQL[i]}${on[i] > 0.5 ? "" : "44"}`,
                boxShadow: act ? `0 0 24px ${COLORES_NOSQL[i]}88` : "none",
              }}
            >
              {i + 1} · {n}
            </div>
          );
        })}
      </div>
      {foco < 0 && frame >= W(n1, "NoSQL") && (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 230, display: "flex", justifyContent: "center" }}>
          <Aparece at={W(n1, "NoSQL")}>
            <Panel color={CIAN}>
              <Titulo size={34}>
                <span style={{ color: CIAN }}>NoSQL</span>: otras formas de guardar, pensadas para repartirse entre muchas computadoras
              </Titulo>
            </Panel>
          </Aparece>
        </div>
      )}
      {foco >= 0 && (
        <div style={{ position: "absolute", left: 80, bottom: 220, width: 660 }}>
          <Panel color={COLORES_NOSQL[foco]} key={foco}>
            <Titulo size={40} color={COLORES_NOSQL[foco]}>
              {NOMBRES_NOSQL[foco]}
            </Titulo>
            <Sub color={C.ink}>{TEXTOS_NOSQL[foco][0]}</Sub>
            <div style={{ marginTop: 10, display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Chip bg="#ffffff14" color={C.ink} size={22}>
                úsalo para: {TEXTOS_NOSQL[foco][1]}
              </Chip>
            </div>
            <Sub color={COLORES_NOSQL[foco]} size={22}>
              {TEXTOS_NOSQL[foco][2]}
            </Sub>
          </Panel>
        </div>
      )}
      {foco === 1 && frame >= W(ns[1], "pedido") && (
        <div style={{ position: "absolute", right: 80, bottom: 220 }}>
          <Aparece at={W(ns[1], "pedido")}>
            <Panel color={COLORES_NOSQL[1]}>
              <JsonMini />
            </Panel>
          </Aparece>
        </div>
      )}
      <FuenteBD>Ilustración 3D · ejemplos de bases de datos reales de cada familia</FuenteBD>
    </>
  );
};

// ───────────────────────── Código: la misma pregunta, 4 veces ─────────────────────────

const LINEAS_COD: [string, string, string][] = [
  ["SQL", CIAN, "SELECT * FROM pedidos WHERE cliente = 42;"],
  ["LLAVE-VALOR · Redis", COLORES_NOSQL[0], "GET carrito:42"],
  ["DOCUMENTOS · MongoDB", COLORES_NOSQL[1], "db.pedidos.find({ cliente: 42 })"],
  ["GRAFOS · Cypher (Neo4j)", COLORES_NOSQL[3], "MATCH (:Cliente {id: 42})-[:COMPRO]->(p) RETURN p"],
];

const Codigo: React.FC<EscenaProps> = ({ lineas }) => {
  const [c1, c2] = lineas;
  const frame = useCurrentFrame();
  const ats = [W(c1, "SQL", 0), W(c1, "llave"), W(c1, "documentos"), W(c1, "grafos")];
  const resalta = frame >= c2.at ? (frame >= W(c2, "grafos") ? 3 : frame >= W(c2, "llave") ? 1 : -1) : -1;
  return (
    <Stage gap={28}>
      <Words text="La misma pregunta, *4 veces*" size={64} accent={CIAN} delay={c1.at} />
      <Aparece at={c1.at}>
        <Chip bg="#ffffff14" color={C.ink} size={28}>
          los pedidos del cliente 42
        </Chip>
      </Aparece>
      <Card accent={CIAN} style={{ padding: "26px 34px", display: "flex", flexDirection: "column", gap: 18, width: 1480 }}>
        {LINEAS_COD.map(([n, col, cod], i) => (
          <div key={n} style={{ display: "flex", alignItems: "center", gap: 22, opacity: frame >= ats[i] ? (resalta >= 0 && resalta !== i ? 0.35 : 1) : 0.08 }}>
            <div style={{ width: 360, flexShrink: 0 }}>
              <Chip bg={col} color={C.bg} size={22}>
                {n}
              </Chip>
            </div>
            <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 34, color: resalta === i ? col : C.ink, whiteSpace: "pre" }}>{cod}</div>
          </div>
        ))}
      </Card>
      <Sub size={22}>Cassandra usa CQL, casi igual a SQL · ejemplo simplificado</Sub>
    </Stage>
  );
};

// ───────────────────────── Mitos ─────────────────────────

const Barra: React.FC<{ nombre: string; pct: number; col: string; p: number }> = ({ nombre, pct, col, p }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
    <div style={{ width: 200, fontFamily: MONO, fontWeight: 700, fontSize: 26, color: C.ink }}>{nombre}</div>
    <div style={{ width: 640, height: 40, background: "#ffffff10", borderRadius: 8 }}>
      <div style={{ width: `${(pct / 60) * 100 * p}%`, height: "100%", background: col, borderRadius: 8, boxShadow: `0 0 18px ${col}88` }} />
    </div>
    <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: col, width: 110 }}>{Math.round(pct * p)} %</div>
  </div>
);

const Mitos: React.FC<EscenaProps> = ({ lineas }) => {
  const [m1, m2, m3] = lineas;
  const frame = useCurrentFrame();
  const mitos: [string, string, LineaPlan, string][] = [
    ["NoSQL = no usar SQL", "«Not only SQL»: no solo SQL", m1, "Falso"],
    ["NoSQL reemplazó a SQL", "las 2 bases más usadas son relacionales", m2, "Falso"],
    ["NoSQL no tiene esquema", "el esquema se mueve al programa", m3, "Tampoco"],
  ];
  const actual = frame < m2.at ? 0 : frame < m3.at ? 1 : 2;
  return (
    <Stage gap={30}>
      <div style={{ display: "flex", gap: 22 }}>
        {mitos.map(([mito, verdad, l, clave], i) => {
          const volteo = frame >= W(l, clave);
          const activo = i === actual;
          return (
            <div key={i} style={{ opacity: frame >= l.at ? 1 : 0.2, scale: activo ? "1.03" : "0.97" }}>
              <Card accent={volteo ? C.green : C.coral} style={{ width: 520, minHeight: 200, padding: "18px 24px" }}>
                <Chip bg={volteo ? C.green : C.coral} color={C.bg} size={24}>
                  {volteo ? "VERDAD" : `MITO ${i + 1}`}
                </Chip>
                <div style={{ marginTop: 12, fontFamily: FONT, fontWeight: 900, fontSize: 32, color: volteo ? C.dim : C.ink, textDecoration: volteo ? "line-through" : "none" }}>{mito}</div>
                {volteo && <div style={{ marginTop: 8, fontFamily: FONT, fontWeight: 800, fontSize: 30, color: C.green }}>{verdad}</div>}
              </Card>
            </div>
          );
        })}
      </div>
      <div style={{ height: 280, display: "flex", alignItems: "center", justifyContent: "center" }}>
        {actual === 0 && frame >= W(m1, "San") && (
          <Aparece at={W(m1, "San")}>
            <Panel color={CIAN}>
              <Titulo size={34}>📍 San Francisco · 11 de junio de 2009</Titulo>
              <Sub>reunión sobre bases de datos «no relacionales» · el nombre se popularizó ahí</Sub>
              {frame >= W(m1, "solo") && (
                <Titulo size={40} color={CIAN}>
                  NoSQL = <span style={{ color: C.ink }}>Not only SQL</span>
                </Titulo>
              )}
            </Panel>
          </Aparece>
        )}
        {actual === 1 && frame >= W(m2, "Stack") && (
          <Aparece at={W(m2, "Stack")}>
            <Panel color={C.yellow} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <Titulo size={30}>Bases de datos más usadas · encuesta de Stack Overflow 2024</Titulo>
              <Barra nombre="PostgreSQL" pct={49} col={CIAN} p={suave(p0(frame, W(m2, "PostgreSQL"), 30))} />
              <Barra nombre="MySQL" pct={40} col="#c792ea" p={suave(p0(frame, W(m2, "MySQL"), 30))} />
              {frame >= W(m2, "relacionales") && <Sub color={C.green}>las dos son relacionales (SQL)</Sub>}
            </Panel>
          </Aparece>
        )}
        {actual === 2 && frame >= W(m3, "programa") && (
          <Aparece at={W(m3, "programa")}>
            <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
              <Panel color={COLORES_NOSQL[1]}>
                <Titulo size={30}>📄 {"{ cliente: 42 }"}</Titulo>
                <Titulo size={30}>📄 {"{ client: \"42\" }"}</Titulo>
                <Titulo size={30}>📄 {"{ id_cliente: 42 }"}</Titulo>
              </Panel>
              {frame >= W(m3, "distinta") && (
                <Sticker bg={C.coral} color={C.ink} size={34} rotate={-5} delay={W(m3, "distinta")}>
                  cada documento con su propia forma
                </Sticker>
              )}
            </div>
          </Aparece>
        )}
      </div>
      <FuenteBD>
        {actual === 1
          ? "Stack Overflow Developer Survey 2024 · todos los encuestados: PostgreSQL 48.7 %, MySQL 40.3 %"
          : actual === 0
            ? "M. Fowler, «NosqlDefinition» (2012) · reunión organizada por Johan Oskarsson, San Francisco, 2009"
            : "Ejemplo simplificado"}
      </FuenteBD>
    </Stage>
  );
};

// ───────────────────────── ¿Cuál conviene? ─────────────────────────

const GUIA: [string, string, string, string, string][] = [
  ["💵", "dinero o cruzar tablas", "SQL", CIAN, "dinero"],
  ["🔑", "leer y escribir por llave, muy rápido", "LLAVE-VALOR", COLORES_NOSQL[0], "llave"],
  ["📁", "cada registro con forma distinta", "DOCUMENTOS", COLORES_NOSQL[1], "documentos"],
  ["🌎", "escribir muchísimo, en todo el mundo", "COLUMNAS ANCHAS", COLORES_NOSQL[2], "columnas"],
  ["🕸️", "lo importante son las relaciones", "GRAFOS", COLORES_NOSQL[3], "grafos"],
];

const Cual: React.FC<EscenaProps> = ({ lineas }) => {
  const [k1, k2] = lineas;
  const frame = useCurrentFrame();
  return (
    <Stage gap={22}>
      <Words text="¿Cuál *conviene*?" size={68} accent={CIAN} delay={k1.at} />
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {GUIA.map(([ico, caso, modelo, col, pal]) => {
          const at = W(k1, pal);
          return (
            <div key={modelo} style={{ opacity: frame >= at ? 1 : 0.1, display: "flex", alignItems: "center", gap: 20, background: "#070d1cd9", border: `2px solid ${col}55`, borderRadius: 14, padding: "8px 22px", width: 1200 }}>
              <div style={{ fontSize: 44 }}>{ico}</div>
              <div style={{ flex: 1, fontFamily: FONT, fontWeight: 800, fontSize: 32, color: C.ink }}>{caso}</div>
              <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 26 }}>→</div>
              <Chip bg={col} color={C.bg} size={26}>
                {modelo}
              </Chip>
            </div>
          );
        })}
      </div>
      <div style={{ height: 80 }}>
        {frame >= W(k2, "políglota") && (
          <Sticker bg={C.yellow} color={C.bg} size={38} delay={W(k2, "políglota")}>
            persistencia políglota: varias a la vez
          </Sticker>
        )}
        {frame >= k2.at && frame < W(k2, "políglota") && (
          <Aparece at={k2.at}>
            <Panel>
              <Titulo size={32}>las grandes empresas usan varias, cada una para lo que hace mejor</Titulo>
            </Panel>
          </Aparece>
        )}
      </div>
    </Stage>
  );
};

// ───────────────────────── Reto y resumen ─────────────────────────

const Quiz: React.FC<EscenaProps> = ({ lineas }) => {
  const [r1, r2] = lineas;
  const frame = useCurrentFrame();
  if (frame < r2.at) {
    const datos: [string, string, string][] = [
      ["👤", "la sesión de cada usuario", "sesión"],
      ["🎵", "las canciones con todos sus datos", "canciones"],
      ["🔗", "quién sigue a quién", "sigue"],
    ];
    return (
      <Stage gap={28}>
        <Aparece at={r1.at}>
          <Chip bg={C.yellow} size={34}>
            RETO · app de música
          </Chip>
        </Aparece>
        <div style={{ display: "flex", gap: 22 }}>
          {datos.map(([ico, t, pal]) => (
            <div key={t} style={{ opacity: frame >= W(r1, pal) ? 1 : 0.12 }}>
              <Card accent={C.yellow} style={{ width: 440, textAlign: "center", padding: "20px 18px" }}>
                <div style={{ fontSize: 70 }}>{ico}</div>
                <Titulo size={34}>{t}</Titulo>
              </Card>
            </div>
          ))}
        </div>
        {frame >= W(r1, "modelo") && (
          <Aparece at={W(r1, "modelo")}>
            <div style={{ display: "flex", gap: 12 }}>
              {["SQL", ...NOMBRES_NOSQL].map((n, i) => (
                <Chip key={n} bg={i === 0 ? CIAN : COLORES_NOSQL[i - 1]} color={C.bg} size={26}>
                  {n}
                </Chip>
              ))}
            </div>
          </Aparece>
        )}
        {frame >= W(r1, "Déjalo") && (
          <Sticker bg={CIAN} color={C.bg} size={36} delay={W(r1, "Déjalo")}>
            ¿Qué modelo usarías para cada uno? Déjalo en los comentarios
          </Sticker>
        )}
      </Stage>
    );
  }
  const fam: [string, string, string][] = [
    ["LLAVE-VALOR", COLORES_NOSQL[0], "llave"],
    ["DOCUMENTOS", COLORES_NOSQL[1], "documentos"],
    ["COLUMNAS ANCHAS", COLORES_NOSQL[2], "columnas"],
    ["GRAFOS", COLORES_NOSQL[3], "grafos"],
  ];
  return (
    <Stage gap={30}>
      <Words text="En *resumen*" size={72} accent={C.green} delay={r2.at} />
      <div style={{ opacity: frame >= W(r2, "SQL") ? 1 : 0.12 }}>
        <Card accent={CIAN} style={{ padding: "14px 30px", textAlign: "center" }}>
          <Titulo size={36} color={CIAN}>
            SQL
          </Titulo>
          <Sub color={C.ink}>tablas · reglas estrictas · el estándar</Sub>
        </Card>
      </div>
      <div style={{ display: "flex", gap: 14 }}>
        {fam.map(([n, col, pal]) => (
          <div key={n} style={{ opacity: frame >= W(r2, pal) ? 1 : 0.12 }}>
            <Card accent={col} style={{ width: 330, textAlign: "center", padding: "16px 10px" }}>
              <Titulo size={30} color={col}>
                {n}
              </Titulo>
            </Card>
          </div>
        ))}
      </div>
      <div style={{ height: 80 }}>
        {frame >= W(r2, "Ninguna") && (
          <Aparece at={W(r2, "Ninguna")}>
            <Panel color={C.yellow}>
              <Titulo size={32}>ninguna es mejor en todo: cada una responde mejor un tipo de pregunta</Titulo>
            </Panel>
          </Aparece>
        )}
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
      <CierreCurso {...p} n={5} etiqueta="PRÓXIMO · BIG DATA #5" titulo="Sistemas distribuidos y *HDFS*" sub="qué pasa cuando los datos no caben en una computadora" />
    </>
  );
};

export const BD04 = leerGuion(guion);

export const BD04SqlNoSql: React.FC = () => (
  <VideoLargo
    guion={BD04}
    escenas={{
      gancho: Gancho,
      serie: ({ frames }) => <SerieBigData n={4} unidad="PUA Datos Masivos · Unidad II tema 2.2 · Unidad IV tema 4.1" frames={frames} />,
      tipos: Tipos,
      sql: SQL,
      nosql: NoSQL,
      codigo: Codigo,
      mitos: Mitos,
      cual: Cual,
      quiz: Quiz,
      cierre: Cierre,
    }}
  />
);
