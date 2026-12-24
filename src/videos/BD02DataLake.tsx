import React from "react";
import { useCurrentFrame } from "remotion";
import { Card, Sticker, Stage, Words } from "../kit/kit";
import { enPalabra, leerGuion, VideoLargo, type EscenaProps, type LineaPlan } from "../kit/largo";
import { Aparece, Chip } from "../kit/futbol";
import { CierreCurso, Nota } from "../kit/curso";
import { CIAN, FondoCiudad, FuenteBD, MAGENTA, Panel, SerieBigData } from "../kit/bigdata";
import { Lienzo } from "../kit/three/Lienzo";
import { camaraEn } from "../kit/three/Camara";
import { AlmacenDatos, COLORES_ALMACEN, DiscoRAMAC, LagoDatos, MicroSD, TIPOS_LAGO } from "../kit/three/BigData3D";
import { C, FONT, MONO } from "../kit/theme";
import guion from "../guiones/bd02-data-lake.json";

// Big Data #2 · De los archivos al data lake (PUA Datos Masivos, Unidad I: 1.4).
// Fondo rejilla + subtítulos karaoke. 3D con look de cine: disco IBM 350, almacén de datos y lago de datos.
// Todo lo que aparece en pantalla se sincroniza con la palabra que dice Alex (enPalabra).

const p0 = (frame: number, a: number, dur: number) => Math.max(0, Math.min(1, (frame - a) / Math.max(1, dur)));
const W = (l: LineaPlan, p: string, n = 0) => enPalabra(l, p, n);

const Titulo: React.FC<{ children: React.ReactNode; color?: string; size?: number }> = ({ children, color = C.ink, size = 34 }) => (
  <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: size, color, lineHeight: 1.15 }}>{children}</div>
);
const Sub: React.FC<{ children: React.ReactNode; color?: string; size?: number }> = ({ children, color = C.dim, size = 24 }) => (
  <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: size, color }}>{children}</div>
);

// ───────────────────────── Gancho: el disco de 1956 ─────────────────────────

const Gancho: React.FC<EscenaProps> = ({ lineas, frames }) => {
  const [r1, r2] = lineas;
  const frame = useCurrentFrame();
  const s = frame / 30;
  const dur = frames / 30;
  const tSD = W(r2, "microSD") / 30;
  const cam = camaraEn(
    [
      [0, { pos: [3.2, 3.4, 5.6], mira: [0.2, 1.2, 0], fov: 40 }],
      [tSD - 0.5, { pos: [4.2, 2.4, 4.6], mira: [0.4, 1.3, 0], fov: 40 }],
      [tSD + 2.5, { pos: [3.6, 1.6, 3.6], mira: [1.4, 1.0, 0.8], fov: 40 }],
      [dur, { pos: [4.8, 2.6, 5.2], mira: [0.8, 1.2, 0.4], fov: 40 }],
    ],
    s,
  );
  const sd = p0(frame, W(r2, "microSD") - 10, 20);
  return (
    <>
      <Lienzo cam={cam} fondo="#05070d" ambiente={0.45} luz={{ pos: [5, 5, 4], intensidad: 2.4, color: "#ffe2c0" }} cine={{ exposicion: 1.55, rayos: 0, bloom: 0.25, umbral: 1.0, negros: 0.3 }} bruma={{ color: "#05070d", densidad: 0.04 }}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[30, 30]} />
          <meshStandardMaterial color="#10141d" roughness={0.7} />
        </mesh>
        <DiscoRAMAC s={s} />
        {sd > 0 && (
          <group position={[2.4, 0.9, 2.2]} scale={1.3 * sd}>
            <MicroSD pos={[0, 0, 0]} brillo={sd} />
          </group>
        )}
      </Lienzo>
      <div style={{ position: "absolute", left: 80, top: 140, display: "flex", flexDirection: "column", gap: 16, width: 640 }}>
        <Aparece at={r1.at}>
          <Panel color="#d9a45b">
            <Sub color="#d9a45b">1956 · IBM 350</Sub>
            <Titulo size={44}>el primer disco duro</Titulo>
          </Panel>
        </Aparece>
        {frame >= W(r1, "caracteres") && (
          <Aparece at={W(r1, "caracteres")}>
            <Panel color="#d9a45b">
              <Titulo>5 millones de caracteres</Titulo>
              <Sub>≈ 3.75 MB · 50 platos</Sub>
            </Panel>
          </Aparece>
        )}
        {frame >= W(r1, "tonelada") && (
          <Aparece at={W(r1, "tonelada")}>
            <Panel color={C.coral}>
              <Titulo color={C.coral} size={44}>≈ 1 tonelada</Titulo>
            </Panel>
          </Aparece>
        )}
      </div>
      {frame >= W(r2, "microSD") && (
        <div style={{ position: "absolute", right: 80, top: 150, width: 520 }}>
          <Aparece at={W(r2, "microSD")}>
            <Panel>
              <Sub color={CIAN}>HOY · microSD</Sub>
              <Titulo size={48}>1 TB · menos de 1 g</Titulo>
              <Sub size={18}>tarjeta agrandada en la escena (mide 15 × 11 mm)</Sub>
            </Panel>
          </Aparece>
        </div>
      )}
      {frame >= W(r2, "organizamos") && (
        <div style={{ position: "absolute", right: 80, top: 380, display: "flex", justifyContent: "flex-end" }}>
          {frame < W(r2, "pasamos") ? (
            <Sticker bg={C.yellow} size={40} delay={W(r2, "organizamos")}>
              el gran cambio: cómo organizamos los datos
            </Sticker>
          ) : (
            <Sticker bg={CIAN} size={42} delay={W(r2, "pasamos")}>
              ¿del archivero al lago de datos?
            </Sticker>
          )}
        </div>
      )}
      <FuenteBD>Reconstrucción 3D simplificada · Fuente: IBM y Computer History Museum</FuenteBD>
    </>
  );
};

// ───────────────────────── Antes: papel y archivos ─────────────────────────

const Archivo: React.FC<{ nombre: string; dir: string; color: string; ok?: boolean | null }> = ({ nombre, dir, color, ok }) => (
  <div style={{ width: 560, background: "#0b1426ee", border: `3px solid ${color}`, borderRadius: 18, overflow: "hidden" }}>
    <div style={{ background: `${color}33`, padding: "8px 18px", fontFamily: MONO, fontWeight: 700, fontSize: 26, color: C.ink }}>📄 {nombre}</div>
    <div style={{ padding: "14px 18px", fontFamily: MONO, fontSize: 28, color: C.ink, display: "flex", justifyContent: "space-between" }}>
      <span>Ana López</span>
      <span style={{ color: ok === true ? C.green : ok === false ? C.coral : C.ink }}>{dir}</span>
    </div>
  </div>
);

const Archivos: React.FC<EscenaProps> = ({ lineas }) => {
  const [a1, a2] = lineas;
  const frame = useCurrentFrame();
  if (frame < a2.at) {
    const papel: [string, string, string][] = [
      ["📒", "libros de cuentas", "cuentas"],
      ["🗂️", "fichas", "fichas"],
      ["🗄️", "archiveros", "archiveros"],
    ];
    const atCinta = W(a1, "cinta");
    const atProg = W(a1, "programa");
    return (
      <Stage gap={40}>
        <Words text="Antes de las bases de datos" size={64} accent={CIAN} delay={a1.at} />
        <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
          {papel.map(([ico, t, w]) => (
            <div key={t} style={{ opacity: frame >= W(a1, w) ? 1 : 0, textAlign: "center", width: 220 }}>
              <Aparece at={W(a1, w)}>
                <div style={{ fontSize: 90 }}>{ico}</div>
                <Titulo size={28}>{t}</Titulo>
              </Aparece>
            </div>
          ))}
          <div style={{ fontSize: 70, color: CIAN, opacity: frame >= atCinta ? 1 : 0 }}>→</div>
          <div style={{ opacity: frame >= atCinta ? 1 : 0 }}>
            <Aparece at={atCinta}>
              <Panel style={{ textAlign: "center", width: 520 }}>
                <div style={{ fontSize: 70 }}>📼</div>
                <Titulo size={30}>archivos en cinta</Titulo>
                <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 12, opacity: frame >= atProg ? 1 : 0 }}>
                  {["VENTAS.DAT", "COBRANZA.DAT", "ENVIOS.DAT"].map((f) => (
                    <Chip key={f} bg="#ffffff14" color={C.ink} size={20}>
                      {f}
                    </Chip>
                  ))}
                </div>
                <Sub size={20}>{frame >= atProg ? "cada programa, sus propios archivos" : " "}</Sub>
              </Panel>
            </Aparece>
          </div>
        </div>
      </Stage>
    );
  }
  const atMuda = W(a2, "mudaba");
  const atOlvida = W(a2, "olvidaba");
  const atNo = W(a2, "coincidían");
  const atRed = W(a2, "redundancia");
  return (
    <Stage gap={30}>
      <Words text="El mismo cliente, en *dos* archivos" size={60} accent={CIAN} delay={a2.at} />
      <div style={{ display: "flex", gap: 40 }}>
        <Archivo nombre="VENTAS.DAT" color={CIAN} dir={frame >= atMuda + 15 ? "Calle Nueva 12" : "Calle Vieja 3"} ok={frame >= atMuda + 15 ? true : null} />
        <Archivo nombre="COBRANZA.DAT" color={C.yellow} dir="Calle Vieja 3" ok={frame >= atOlvida ? false : null} />
      </div>
      <div style={{ height: 90, display: "flex", gap: 20, alignItems: "center" }}>
        {frame >= atMuda && frame < atNo && (
          <Aparece at={atMuda}>
            <Chip bg="#ffffff14" color={C.ink} size={30}>
              🚚 Ana se muda…
            </Chip>
          </Aparece>
        )}
        {frame >= atNo && frame < atRed && (
          <Sticker bg={C.coral} color={C.ink} size={48} rotate={-4} delay={atNo}>
            NO COINCIDEN
          </Sticker>
        )}
        {frame >= atRed && (
          <>
            <Aparece at={atRed}>
              <Chip bg={C.yellow} color={C.bg} size={34}>
                REDUNDANCIA
              </Chip>
            </Aparece>
            <Aparece at={W(a2, "inconsistencia")}>
              <Chip bg={C.coral} color={C.ink} size={34}>
                INCONSISTENCIA
              </Chip>
            </Aparece>
          </>
        )}
      </div>
      <Nota>Ejemplo simplificado</Nota>
    </Stage>
  );
};

// ───────────────────────── Árboles y redes ─────────────────────────

type Nodo = { x: number; y: number; t: string };
const Grafo: React.FC<{ nodos: Nodo[]; aristas: [number, number][]; at: number; color: string; camino?: number[]; pCamino?: number; w: number; h: number }> = ({ nodos, aristas, at, color, camino = [], pCamino = 0, w, h }) => {
  const frame = useCurrentFrame();
  const nVis = Math.floor(p0(frame, at, 40) * nodos.length + 0.001);
  const enCamino = (i: number) => camino.indexOf(i) >= 0 && camino.indexOf(i) <= pCamino * (camino.length - 1) + 0.01;
  return (
    <svg width={w} height={h}>
      {aristas.map(([a, b], k) =>
        a < nVis && b < nVis ? (
          <line key={k} x1={nodos[a].x} y1={nodos[a].y} x2={nodos[b].x} y2={nodos[b].y} stroke={enCamino(a) && enCamino(b) ? C.yellow : `${color}aa`} strokeWidth={enCamino(a) && enCamino(b) ? 8 : 4} />
        ) : null,
      )}
      {nodos.slice(0, nVis).map((n, i) => (
        <g key={i}>
          <rect x={n.x - 95} y={n.y - 30} width={190} height={60} rx={14} fill="#0b1426" stroke={enCamino(i) ? C.yellow : color} strokeWidth={4} />
          <text x={n.x} y={n.y + 10} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill="#fff">
            {n.t}
          </text>
        </g>
      ))}
    </svg>
  );
};

const Arboles: React.FC<EscenaProps> = ({ lineas }) => {
  const [j1, j2] = lineas;
  const frame = useCurrentFrame();
  if (frame < j2.at) {
    const atBD = W(j1, "base");
    const atIMS = W(j1, "IMS");
    return (
      <Stage direction="row" gap={70}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {["Ventas", "Cobranza", "Envíos"].map((p, i) => (
            <Aparece key={p} at={j1.at + i * 6}>
              <Chip bg="#ffffff14" color={C.ink} size={32}>
                ⚙️ {p}
              </Chip>
            </Aparece>
          ))}
        </div>
        <div style={{ fontSize: 70, color: CIAN, opacity: frame >= atBD ? 1 : 0 }}>→</div>
        <div style={{ opacity: frame >= atBD ? 1 : 0 }}>
          <Aparece at={atBD}>
            <Panel style={{ textAlign: "center", width: 380 }}>
              <div style={{ fontSize: 90 }}>🛢️</div>
              <Titulo size={38} color={CIAN}>BASE DE DATOS</Titulo>
              <Sub>un solo lugar, compartido</Sub>
            </Panel>
          </Aparece>
        </div>
        {frame >= atIMS && (
          <Aparece at={atIMS}>
            <Panel color={C.yellow} style={{ width: 460 }}>
              <div style={{ fontSize: 70 }}>🚀</div>
              <Titulo size={40}>IMS de IBM</Titulo>
              <Sub>años 60 · programa Apolo</Sub>
              <Sub size={20}>seguir las piezas del cohete</Sub>
            </Panel>
          </Aparece>
        )}
        <FuenteBD>Fuente: IBM, historia de IMS</FuenteBD>
      </Stage>
    );
  }
  const arbol: Nodo[] = [
    { x: 380, y: 50, t: "Cohete" },
    { x: 200, y: 170, t: "Etapa 1" },
    { x: 560, y: 170, t: "Etapa 2" },
    { x: 110, y: 290, t: "Motor" },
    { x: 330, y: 290, t: "Tanque" },
    { x: 110, y: 410, t: "Válvula" },
  ];
  const red: Nodo[] = [
    { x: 130, y: 60, t: "Cliente" },
    { x: 430, y: 60, t: "Proveedor" },
    { x: 280, y: 230, t: "Pedido" },
    { x: 130, y: 400, t: "Factura" },
    { x: 430, y: 400, t: "Producto" },
  ];
  const atRed = W(j2, "red");
  const atCam = W(j2, "camino");
  const pCam = p0(frame, W(j2, "programar") - 10, 40);
  return (
    <Stage direction="row" gap={50}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
        <Chip bg={C.yellow} color={C.bg} size={28}>
          JERÁRQUICO · árbol
        </Chip>
        <Grafo nodos={arbol} aristas={[[0, 1], [0, 2], [1, 3], [1, 4], [3, 5]]} at={W(j2, "árbol")} color={C.yellow} camino={frame >= atCam - 30 ? [0, 1, 3, 5] : []} pCamino={pCam} w={760} h={460} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, opacity: frame >= atRed ? 1 : 0 }}>
        <Chip bg={MAGENTA} color={C.bg} size={28}>
          RED · Charles Bachman
        </Chip>
        <Grafo nodos={red} aristas={[[0, 2], [1, 2], [2, 3], [2, 4], [1, 4]]} at={atRed} color={MAGENTA} w={560} h={460} />
        {frame >= W(j2, "padres") && <Sub color={MAGENTA}>«Pedido» tiene 2 padres</Sub>}
      </div>
      {frame >= atCam && (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 210, display: "flex", justifyContent: "center" }}>
          <Sticker bg={C.coral} color={C.ink} size={36} delay={atCam}>
            pregunta nueva = programar el camino
          </Sticker>
        </div>
      )}
      <Nota>Ejemplo simplificado</Nota>
    </Stage>
  );
};

// ───────────────────────── El modelo relacional ─────────────────────────

const Tabla: React.FC<{ titulo: string; cols: string[]; filas: string[][]; at: number; color: string; resalta?: number; on?: boolean }> = ({ titulo, cols, filas, at, color, resalta = -1, on }) => {
  const frame = useCurrentFrame();
  const n = Math.floor(p0(frame, at + 6, 30) * filas.length + 0.001);
  return (
    <div style={{ background: "#0b1426ee", border: `3px solid ${color}`, borderRadius: 16, overflow: "hidden", minWidth: 480 }}>
      <div style={{ background: `${color}33`, padding: "6px 16px", fontFamily: MONO, fontWeight: 700, fontSize: 26, color: C.ink }}>{titulo}</div>
      <table style={{ borderCollapse: "collapse", fontFamily: MONO, fontSize: 26, color: C.ink, width: "100%" }}>
        <thead>
          <tr>
            {cols.map((c, i) => (
              <th key={c} style={{ padding: "6px 16px", textAlign: "left", color: i === resalta && on ? C.yellow : C.dim, borderBottom: "2px solid #ffffff22" }}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filas.slice(0, n).map((f, r) => (
            <tr key={r}>
              {f.map((v, i) => (
                <td key={i} style={{ padding: "6px 16px", color: i === resalta && on ? C.yellow : C.ink, fontWeight: i === resalta && on ? 700 : 400 }}>
                  {v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const Relacional: React.FC<EscenaProps> = ({ lineas }) => {
  const [l1, l2, l3] = lineas;
  const frame = useCurrentFrame();
  const atLlave = W(l1, "llaves");
  const llave = frame >= atLlave;
  const hitos: [string, string, number][] = [
    ["1970", "modelo relacional · Codd", l1.at],
    ["1974", "SQL", W(l2, "SQL")],
    ["1979", "primera base relacional comercial · Oracle", W(l2, "comercial")],
  ];
  return (
    <Stage gap={28}>
      <div style={{ display: "flex", alignItems: "center", gap: 40, position: "relative" }}>
        <Tabla titulo="CLIENTES" cols={["id", "nombre", "ciudad"]} filas={[["1", "Ana", "Tijuana"], ["2", "Luis", "Mexicali"], ["3", "Sofía", "Ensenada"]]} at={W(l1, "tablas")} color={CIAN} resalta={0} on={llave} />
        <div style={{ fontFamily: MONO, fontSize: 30, color: C.yellow, opacity: llave ? 1 : 0, textAlign: "center" }}>
          🔑
          <div style={{ width: 120, height: 6, background: C.yellow, boxShadow: `0 0 20px ${C.yellow}`, borderRadius: 3, marginTop: 6 }} />
          llave
        </div>
        <Tabla titulo="VENTAS" cols={["id_venta", "id_cliente", "total"]} filas={[["101", "1", "$250"], ["102", "3", "$80"], ["103", "1", "$120"]]} at={W(l1, "filas")} color={C.green} resalta={1} on={llave} />
      </div>
      <div style={{ display: "flex", gap: 20, alignItems: "stretch" }}>
        {hitos.map(([a, t, at]) =>
          frame >= at ? (
            <Aparece key={a} at={at}>
              <Panel color={C.yellow} style={{ padding: "10px 20px", maxWidth: 520 }}>
                <Titulo size={34} color={C.yellow}>{a}</Titulo>
                <Sub color={C.ink}>{t}</Sub>
              </Panel>
            </Aparece>
          ) : null,
        )}
        {frame >= W(l2, "querías") && frame < l3.at && (
          <Aparece at={W(l2, "querías")}>
            <Panel color={CIAN} style={{ padding: "10px 20px" }}>
              <Titulo size={30}>dices <span style={{ color: CIAN }}>QUÉ</span> quieres,</Titulo>
              <Titulo size={30}>no <span style={{ color: C.coral }}>CÓMO</span> buscarlo</Titulo>
            </Panel>
          </Aparece>
        )}
        {frame >= l3.at && (
          <Aparece at={l3.at}>
            <Panel color={C.green} style={{ padding: "10px 20px" }}>
              <div style={{ fontSize: 44 }}>🏦 🛒 🏫</div>
              <Sub color={C.ink}>operaciones del día a día</Sub>
            </Panel>
          </Aparece>
        )}
      </div>
      <FuenteBD>E. F. Codd (1970) · D. Chamberlin y R. Boyce, SEQUEL (1974) · Oracle (1979) · tablas: ejemplo simplificado</FuenteBD>
    </Stage>
  );
};

// ───────────────────────── Almacén de datos (3D) ─────────────────────────

const Almacen: React.FC<EscenaProps> = ({ lineas, frames }) => {
  const [w1, w2] = lineas;
  const frame = useCurrentFrame();
  const s = frame / 30;
  const dur = frames / 30;
  const cam = camaraEn(
    [
      [0, { pos: [-1.5, 5.0, 10.5], mira: [0.2, 0.9, -0.6], fov: 46 }],
      [w2.at / 30, { pos: [0.0, 4.4, 10.0], mira: [0.4, 1.0, -0.6], fov: 46 }],
      [dur, { pos: [1.5, 4.0, 9.4], mira: [1.0, 1.1, -0.8], fov: 46 }],
    ],
    s,
  );
  const pasos: [string, number, string][] = [
    ["EXTRAER", W(w2, "copiar"), CIAN],
    ["LIMPIAR", W(w2, "limpiarlos"), C.yellow],
    ["ORDENAR", W(w2, "ordenarlos"), C.green],
  ];
  return (
    <>
      <Lienzo cam={cam} fondo="#05070c" ambiente={0.35} luz={{ pos: [-3, 8, 6], intensidad: 1.3, color: "#dfe8ff" }} cine={{ exposicion: 1.35, rayos: 0, bloom: 0.3, umbral: 1.0, negros: 0.3 }} bruma={{ color: "#05070c", densidad: 0.03 }}>
        <AlmacenDatos s={s} />
      </Lienzo>
      <div style={{ position: "absolute", left: 70, top: 120, display: "flex", flexDirection: "column", gap: 14, width: 620 }}>
        {frame < w2.at ? (
          <>
            <Aparece at={w1.at}>
              <Panel color={C.green}>
                <Sub color={C.green}>BASE DEL DÍA A DÍA</Sub>
                <Titulo size={32}>registrar operaciones rápido</Titulo>
              </Panel>
            </Aparece>
            {frame >= W(w1, "analizar") && (
              <Aparece at={W(w1, "analizar")}>
                <Panel color={C.coral}>
                  <Titulo size={32}>¿analizar años de historia? ✘</Titulo>
                </Panel>
              </Aparece>
            )}
            {frame >= W(w1, "almacén") && (
              <Aparece at={W(w1, "almacén")}>
                <Panel color={CIAN}>
                  <Sub color={CIAN}>AÑOS 90</Sub>
                  <Titulo size={40}>almacén de datos</Titulo>
                  <Sub>data warehouse</Sub>
                </Panel>
              </Aparece>
            )}
          </>
        ) : (
          <>
            <div style={{ display: "flex", gap: 10 }}>
              {pasos.map(([t, at, c], i) => (
                <div key={t} style={{ opacity: frame >= at ? 1 : 0.25, fontFamily: MONO, fontWeight: 700, fontSize: 26, color: frame >= at ? C.bg : C.ink, background: frame >= at ? c : "#0b1426cc", borderRadius: 12, padding: "6px 14px" }}>
                  {t}
                  {i < 2 ? " →" : ""}
                </div>
              ))}
            </div>
            {frame >= W(w2, "región") && (
              <Aparece at={W(w2, "región")}>
                <Panel color={C.yellow}>
                  <Titulo size={30}>¿cuánto vendimos por región en los últimos 5 años?</Titulo>
                </Panel>
              </Aparece>
            )}
            {frame >= W(w2, "estructura") && (
              <Aparece at={W(w2, "estructura")}>
                <Panel color={CIAN}>
                  <Titulo size={30}>1.º la estructura, 2.º los datos</Titulo>
                  <Sub color={CIAN}>esquema al escribir</Sub>
                </Panel>
              </Aparece>
            )}
          </>
        )}
      </div>
      <div style={{ position: "absolute", right: 60, top: 130, display: "flex", flexDirection: "column", gap: 8 }}>
        {["Ventas", "Inventario", "Clientes"].map((t, i) => (
          <Chip key={t} bg="#070d1ce6" color={COLORES_ALMACEN[i]} size={24}>
            ■ {t}
          </Chip>
        ))}
      </div>
      <FuenteBD>
        {frame >= W(w1, "Inmon") ? "W. H. Inmon, Building the Data Warehouse (1992) · almacén: ilustración 3D" : "Almacén: ilustración 3D"}
      </FuenteBD>
    </>
  );
};

// ───────────────────────── Lago de datos (3D) ─────────────────────────

const Lago: React.FC<EscenaProps> = ({ lineas, frames }) => {
  const [k1, k2, k3] = lineas;
  const frame = useCurrentFrame();
  const s = frame / 30;
  const dur = frames / 30;
  const ang = 0.6 + s * 0.05;
  const alto = 6.5 - 1.5 * Math.min(1, s / dur);
  const cam = { pos: [Math.sin(ang) * 10, alto, Math.cos(ang) * 10] as [number, number, number], mira: [0, 0, 0] as [number, number, number], fov: 42 };
  const llegan: [string, string, number][] = [
    ["imágenes", "fotos y videos", W(k1, "fotos")],
    ["documentos", "mensajes", W(k1, "mensajes")],
    ["sensores", "sensores", W(k1, "sensores")],
    ["tablas", "registros web", W(k1, "registros")],
  ];
  return (
    <>
      <Lienzo cam={cam} fondo="#02040a" ambiente={0.15} luz={{ pos: [-4, 8, 3], intensidad: 0.6, color: "#bcd4ff" }} cine={{ exposicion: 1.35, rayos: 0, bloom: 0.4, umbral: 0.8, negros: 0.2 }} bruma={{ color: "#02040a", densidad: 0.03 }}>
        <LagoDatos s={s} />
      </Lienzo>
      <div style={{ position: "absolute", left: 70, top: 120, display: "flex", flexDirection: "column", gap: 10 }}>
        {llegan.map(([tipo, t, at]) => {
          const col = TIPOS_LAGO.find((x) => x.nombre === tipo)!.color;
          return frame >= at ? (
            <Aparece key={t} at={at}>
              <Chip bg="#070d1ce6" color={col} size={26}>
                ● {t}
              </Chip>
            </Aparece>
          ) : null;
        })}
        {frame >= W(k1, "Hadoop") && (
          <Aparece at={W(k1, "Hadoop")}>
            <Panel color={C.yellow} style={{ marginTop: 10 }}>
              <Titulo size={34} color={C.yellow}>2006 · Hadoop</Titulo>
              <Sub>archivos enormes en muchas computadoras</Sub>
            </Panel>
          </Aparece>
        )}
      </div>
      {frame >= W(k2, "embotellada") && frame < k3.at && (
        <div style={{ position: "absolute", right: 70, top: 130, width: 620, display: "flex", flexDirection: "column", gap: 12 }}>
          <Aparece at={W(k2, "embotellada")}>
            <Panel color={C.dim}>
              <Titulo size={34}>🍶 agua embotellada</Titulo>
              <Sub>= almacén: limpia y lista</Sub>
            </Panel>
          </Aparece>
          {frame >= W(k2, "natural") && (
            <Aparece at={W(k2, "natural")}>
              <Panel color={CIAN}>
                <Titulo size={34}>🏞️ agua en estado natural</Titulo>
                <Sub color={CIAN}>= lago: llega de muchos ríos</Sub>
              </Panel>
            </Aparece>
          )}
          <Sub size={18}>James Dixon (Pentaho), 14 de octubre de 2010 · paráfrasis</Sub>
        </div>
      )}
      {frame >= k3.at && (
        <div style={{ position: "absolute", right: 70, top: 130, width: 620, display: "flex", flexDirection: "column", gap: 12 }}>
          <Aparece at={k3.at}>
            <Panel>
              <Titulo size={34}>todo en bruto, formato original</Titulo>
            </Panel>
          </Aparece>
          {frame >= W(k3, "leerlo") && (
            <Aparece at={W(k3, "leerlo")}>
              <Panel color={C.yellow}>
                <Titulo size={32}>la estructura se decide al leer</Titulo>
                <Sub color={C.yellow}>esquema al leer</Sub>
              </Panel>
            </Aparece>
          )}
          {frame >= W(k3, "orden") && (
            <Sticker bg={C.coral} color={C.ink} size={34} delay={W(k3, "orden")}>
              …pero exige orden
            </Sticker>
          )}
        </div>
      )}
      <FuenteBD>{frame >= k2.at ? "J. Dixon, «Pentaho, Hadoop, and Data Lakes» (2010) · lago: ilustración 3D" : "Apache Hadoop (2006) · lago: ilustración 3D"}</FuenteBD>
    </>
  );
};

// ───────────────────────── Mito: pantano de datos ─────────────────────────

const Mito: React.FC<EscenaProps> = ({ lineas }) => {
  const [m1, m2] = lineas;
  const frame = useCurrentFrame();
  const atFalso = W(m1, "Falso");
  const atPantano = W(m1, "pantano");
  if (frame < m2.at) {
    const turbio = p0(frame, W(m1, "nadie"), atPantano - W(m1, "nadie"));
    const archivos = ["data_final_v2.csv", "???.json", "copia (3).xlsx", "img_0001.png", "sin_nombre.log", "data_final_v2 (1).csv"];
    return (
      <Stage gap={30}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <Sticker bg={C.coral} color={C.ink} size={40}>
            MITO
          </Sticker>
          <div style={{ position: "relative" }}>
            <Words text="«Un data lake es guardar todo y ya»" size={56} delay={m1.at} />
            {frame >= atFalso && <div style={{ position: "absolute", left: -10, right: -10, top: "50%", height: 8, background: C.coral, rotate: "-2deg" }} />}
          </div>
        </div>
        <div style={{ width: 1300, minHeight: 300, borderRadius: 30, padding: 30, background: `linear-gradient(180deg, rgb(${10 + 60 * turbio},${40 + 20 * turbio},${80 - 50 * turbio}), rgb(${5 + 40 * turbio},${20 + 15 * turbio},${45 - 30 * turbio}))`, display: "flex", flexWrap: "wrap", gap: 16, alignContent: "flex-start", border: `3px solid ${turbio > 0.5 ? "#8a7a3a" : CIAN}` }}>
          {archivos.map((a, i) =>
            frame >= W(m1, "nadie") + i * 8 ? (
              <div key={i} style={{ fontFamily: MONO, fontSize: 26, color: "#e8e2c8", background: "#00000055", borderRadius: 10, padding: "8px 14px", rotate: `${(i % 3) - 1}deg` }}>
                📄 {a} <span style={{ color: C.yellow }}>¿?</span>
              </div>
            ) : null,
          )}
        </div>
        <div style={{ height: 90 }}>
          {frame >= atPantano && (
            <Sticker bg="#8a7a3a" color={C.ink} size={52} delay={atPantano}>
              PANTANO DE DATOS
            </Sticker>
          )}
        </div>
        <Nota>Ejemplo simplificado</Nota>
      </Stage>
    );
  }
  const piezas: [string, string, number][] = [
    ["📚", "Catálogo", W(m2, "catálogo")],
    ["🏷️", "Metadatos", W(m2, "metadatos")],
    ["🔐", "Permisos", W(m2, "reglas")],
  ];
  const atLH = W(m2, "lakehouse");
  return (
    <Stage gap={36}>
      <Words text="Para que el lago *sirva*" size={64} accent={CIAN} delay={m2.at} />
      <div style={{ display: "flex", gap: 24 }}>
        {piezas.map(([ico, t, at]) => (
          <div key={t} style={{ opacity: frame >= at ? 1 : 0.15 }}>
            <Card accent={CIAN} style={{ width: 300, textAlign: "center", padding: "20px 20px" }}>
              <div style={{ fontSize: 64 }}>{ico}</div>
              <Titulo size={36}>{t}</Titulo>
            </Card>
          </div>
        ))}
      </div>
      {frame >= atLH && (
        <Aparece at={atLH}>
          <div style={{ display: "flex", alignItems: "center", gap: 20, fontFamily: FONT, fontWeight: 900, fontSize: 48, color: C.ink }}>
            <Chip bg={CIAN} color={C.bg} size={40}>
              LAGO
            </Chip>
            +
            <Chip bg={C.yellow} color={C.bg} size={40}>
              ALMACÉN
            </Chip>
            =
            <Chip bg={C.green} color={C.bg} size={44}>
              LAKEHOUSE
            </Chip>
          </div>
        </Aparece>
      )}
      <FuenteBD>Lakehouse: Databricks (2020)</FuenteBD>
    </Stage>
  );
};

// ───────────────────────── Reto y resumen ─────────────────────────

const LINEA: [string, string][] = [
  ["papel", "siglos"],
  ["archivos", "años 50"],
  ["árbol y red", "años 60"],
  ["relacional", "1970"],
  ["almacén", "años 90"],
  ["lago", "2010"],
  ["lakehouse", "2020"],
];

const Quiz: React.FC<EscenaProps> = ({ lineas }) => {
  const [q1, q2] = lineas;
  const frame = useCurrentFrame();
  if (frame < q2.at) {
    const cosas: [string, string, string][] = [
      ["🧾", "ventas del día", "ventas"],
      ["🖼️", "fotos de productos", "fotos"],
      ["💬", "comentarios de clientes", "comentarios"],
    ];
    return (
      <Stage gap={30}>
        <Aparece at={q1.at}>
          <Chip bg={C.yellow} size={34}>
            RETO
          </Chip>
        </Aparece>
        <Titulo size={46}>Una tienda en línea guarda:</Titulo>
        <div style={{ display: "flex", gap: 24 }}>
          {cosas.map(([ico, t, w]) => (
            <div key={t} style={{ opacity: frame >= W(q1, w) ? 1 : 0.15 }}>
              <Card accent={C.yellow} style={{ width: 380, textAlign: "center", padding: "18px 20px" }}>
                <div style={{ fontSize: 60 }}>{ico}</div>
                <Titulo size={32}>{t}</Titulo>
              </Card>
            </div>
          ))}
        </div>
        {frame >= W(q1, "relacional") && (
          <Aparece at={W(q1, "relacional")}>
            <Titulo size={40}>
              ¿<span style={{ color: C.green }}>base relacional</span>, <span style={{ color: C.yellow }}>almacén</span> o <span style={{ color: CIAN }}>lago</span>?
            </Titulo>
          </Aparece>
        )}
        {frame >= W(q1, "Déjalo") && (
          <Sticker bg={CIAN} color={C.bg} size={34} delay={W(q1, "Déjalo")}>
            Déjalo en los comentarios
          </Sticker>
        )}
      </Stage>
    );
  }
  const t = p0(frame, q2.at + 10, q2.frames * 0.85);
  const on = Math.floor(t * LINEA.length + 0.001);
  return (
    <Stage gap={40}>
      <Words text="En *resumen*" size={76} accent={C.green} delay={q2.at} />
      <div style={{ position: "relative", width: 1640, height: 200 }}>
        <div style={{ position: "absolute", left: 60, right: 60, top: 30, height: 8, borderRadius: 4, background: "#2a3352" }} />
        <div style={{ position: "absolute", left: 60, top: 30, height: 8, borderRadius: 4, width: 1520 * t, background: `linear-gradient(90deg, #d9a45b, ${CIAN})`, boxShadow: `0 0 18px ${CIAN}` }} />
        {LINEA.map(([n, a], i) => {
          const x = 60 + (i / (LINEA.length - 1)) * 1520;
          const ok = i < on;
          return (
            <div key={n} style={{ position: "absolute", left: x, top: 14, translate: "-50% 0", textAlign: "center", width: 220 }}>
              <div style={{ width: 40, height: 40, borderRadius: 20, margin: "0 auto", background: ok ? CIAN : "#1b2440", border: `4px solid ${ok ? CIAN : "#ffffff44"}`, boxShadow: ok ? `0 0 22px ${CIAN}` : "none" }} />
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 30, color: ok ? C.ink : C.dim, marginTop: 10 }}>{n}</div>
              <div style={{ fontFamily: MONO, fontSize: 20, color: ok ? CIAN : C.dim }}>{a}</div>
            </div>
          );
        })}
      </div>
      <Card accent={C.green} style={{ padding: "14px 30px" }}>
        <Titulo size={32}>cada paso resolvió el problema del anterior</Titulo>
      </Card>
    </Stage>
  );
};

const Cierre: React.FC<EscenaProps> = (p) => {
  const frame = useCurrentFrame();
  const [, x2] = p.lineas;
  return (
    <>
      {frame < x2.at && <FondoCiudad blur={6} oscuro={0.7} />}
      <CierreCurso {...p} n={3} etiqueta="PRÓXIMO · BIG DATA #3" titulo="Las *V* del Big Data" sub="volumen, velocidad, variedad… verdades y mitos" />
    </>
  );
};

export const BD02 = leerGuion(guion);

export const BD02DataLake: React.FC = () => (
  <VideoLargo
    guion={BD02}
    escenas={{
      gancho: Gancho,
      serie: ({ frames }) => <SerieBigData n={2} unidad="PUA Datos Masivos · Unidad I · tema 1.4" frames={frames} />,
      archivos: Archivos,
      arboles: Arboles,
      relacional: Relacional,
      almacen: Almacen,
      lago: Lago,
      mito: Mito,
      quiz: Quiz,
      cierre: Cierre,
    }}
  />
);
