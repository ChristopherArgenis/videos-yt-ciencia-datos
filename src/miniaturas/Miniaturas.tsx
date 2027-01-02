import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { C, FONT, MONO } from "../kit/theme";
import { ChipMini, FondoMini, Grande, MiniSplit } from "../kit/miniatura";
import { Lienzo } from "../kit/three/Lienzo";
import { COLORES_NOSQL, COLORES_V, CuboDimension } from "../kit/three/BigData3D";
import { Anticitera, CircuitoShannon, MotorDiferencias, PilaListados, SalaENIAC, TableroChino } from "../kit/three/Historia3D";
import { Humanoide } from "../kit/three/Humanoide";
import { DE_PIE, SENALA_FRENTE } from "../kit/three/poses";

// Miniaturas 1280×720, una por video.
// Exportar: npx remotion still <id> out/miniaturas/<id>.png

const Personas: React.FC = () => {
  const colores = [C.green, C.blue, C.purple];
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(5, 80px)",
        gap: 22,
      }}
    >
      {Array.from({ length: 15 }).map((_, i) => (
        <svg key={i} width={80} height={90} viewBox="0 0 80 90">
          <circle
            cx={40}
            cy={24}
            r={20}
            fill={i === 3 || i === 11 ? C.yellow : colores[i % 3]}
          />
          <path
            d="M8 90 Q8 52 40 52 Q72 52 72 90 Z"
            fill={i === 3 || i === 11 ? C.yellow : colores[i % 3]}
          />
        </svg>
      ))}
    </div>
  );
};

export const MiniPlantilla: React.FC = () => (
  <FondoMini accent={C.yellow}>
    <MiniSplit
      texto={
        <>
          <ChipMini bg={C.coral} color={C.ink}>
            PROBABILIDAD
          </ChipMini>
          <Grande size={170}>¿SOLO</Grande>
          <Grande size={210} color={C.yellow}>
            23?
          </Grande>
        </>
      }
      visual={<Personas />}
    />
  </FondoMini>
);

// ---------- Fútbol con Datos ----------
import { Cancha } from "../kit/cancha";
import datosEp01 from "../datos/privado/ep01.json";
import datosEp02 from "../datos/privado/ep02.json";
import datosEp04 from "../datos/privado/ep04.json";
import { Red } from "../videos/V04RedPases";
import { ESP, FRA, FRA_TEXTO, JPN, MAR } from "../kit/futbol";
import datosEp05 from "../datos/privado/ep05.json";
import datosEp06 from "../datos/privado/ep06.json";
import { Calor } from "../kit/calor";
import datosEp07 from "../datos/privado/ep07.json";
import datosEp08 from "../datos/privado/ep08.json";
import { Radar } from "../videos/V08Radares";
import { Formula } from "../kit/curso";

export const MiniFutbol01: React.FC = () => (
  <FondoMini accent={C.green}>
    <div
      style={{
        position: "absolute",
        right: -40,
        top: 90,
        rotate: "-4deg",
        opacity: 0.95,
      }}
    >
      <Cancha width={760} lineas={0.8}>
        {datosEp01.puntos.map(([x, y, t], i) => (
          <circle
            key={i}
            cx={x as number}
            cy={y as number}
            r={0.75}
            fill={
              t === "Pass"
                ? C.green
                : t === "Carry"
                  ? C.blue
                  : t === "Pressure"
                    ? C.coral
                    : "#ffffff"
            }
            opacity={0.8}
          />
        ))}
      </Cancha>
    </div>
    <div
      style={{
        position: "absolute",
        left: 60,
        top: 70,
        display: "flex",
        flexDirection: "column",
        gap: 18,
      }}
    >
      <ChipMini bg={C.green}>FÚTBOL CON DATOS #1</ChipMini>
      <Grande size={190} color={C.yellow}>
        4,407
      </Grande>
      <Grande size={150}>DATOS</Grande>
      <div
        style={{
          fontFamily: "Poppins, 'Inter Simbolos'",
          fontWeight: 800,
          fontSize: 40,
          color: C.ink,
          textShadow: "0 4px 12px #000",
        }}
      >
        en una sola final
      </div>
    </div>
  </FondoMini>
);

const probColor = (p: number) => {
  const t = Math.min(1, p / 0.45);
  const mix = (a: number[], b: number[], k: number) =>
    a.map((v, i) => Math.round(v + (b[i] - v) * k));
  const c =
    t < 0.5
      ? mix([40, 70, 160], [255, 209, 102], t / 0.5)
      : mix([255, 209, 102], [255, 70, 60], (t - 0.5) / 0.5);
  return `rgb(${c.join(",")})`;
};

export const MiniFutbol02: React.FC = () => {
  const mb = datosEp02.final.find(
    (t) => t.jugador === "Mbappé" && t.min === 81,
  )!;
  return (
    <FondoMini accent={C.coral}>
      <div style={{ position: "absolute", right: 40, top: 30 }}>
        <Cancha width={470} mitad lineas={0.9}>
          {datosEp02.rejilla.map((fila, i) =>
            fila.map((p, k) => (
              <rect
                key={`${i}-${k}`}
                x={60 + i * 2}
                y={k * 2}
                width={2.05}
                height={2.05}
                fill={probColor(p)}
                opacity={0.85}
              />
            )),
          )}
          <line
            x1={mb.x}
            y1={mb.y}
            x2={120}
            y2={40}
            stroke="#fff"
            strokeWidth={0.8}
            strokeDasharray="1.5 1"
          />
          <circle
            cx={mb.x}
            cy={mb.y}
            r={2.6}
            fill="#fff"
            stroke={C.bg}
            strokeWidth={0.6}
          />
        </Cancha>
      </div>
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 80,
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        <ChipMini bg={C.green}>FÚTBOL CON DATOS #2</ChipMini>
        <Grande size={250} color={C.yellow}>
          10 %
        </Grande>
        <Grande size={96}>¿GOL O</Grande>
        <Grande size={96} color={C.coral}>
          MILAGRO?
        </Grande>
      </div>
    </FondoMini>
  );
};

// Rivalidad: pantalla partida en diagonal, el 10 de fondo (los dos llevaban el 10),
// rayo con "VS" en el centro. Sin fotos ni escudos (regla del canal).
const CELESTE = "#7cc6f2";
const MARINO = "#1d2f6e"; // camiseta de Francia
const MARINO_TEXTO = "#e8edff";

/**
 * Silueta de futbolista de perfil, mirando a la derecha (sin rostro: es una figura genérica,
 * no un retrato). `rayas` dibuja la camiseta a rayas verticales.
 */
const Jugador: React.FC<{
  color: string;
  halo?: string;
  rayas?: boolean;
  espejo?: boolean;
  alto?: number;
  numero?: string;
}> = ({
  color,
  halo,
  rayas = false,
  espejo = false,
  alto = 460,
  numero = "10",
}) => {
  const id = `torso-${color.replace("#", "")}`;
  const piel = "#0b1020";
  const borde = "#ffffff55";
  const torso =
    "M 74 106 Q 110 90 146 106 L 156 168 Q 154 212 144 242 L 78 242 Q 68 204 68 160 Z";
  return (
    <svg
      width={(alto * 230) / 440}
      height={alto}
      viewBox="0 0 230 440"
      style={{
        overflow: "visible",
        transform: espejo ? "scaleX(-1) rotate(5deg)" : "rotate(5deg)",
        transformOrigin: "50% 95%",
      }}
    >
      <defs>
        <clipPath id={id}>
          <path d={torso} />
        </clipPath>
        <filter
          id={`brillo-${id}`}
          x="-30%"
          y="-30%"
          width="160%"
          height="160%"
        >
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>
      {/* Halo del color del equipo */}
      <ellipse
        cx={112}
        cy={230}
        rx={110}
        ry={210}
        fill={halo ?? color}
        opacity={0.35}
        filter={`url(#brillo-${id})`}
      />
      {/* Pierna de atrás */}
      <line
        x1={100}
        y1={258}
        x2={82}
        y2={336}
        stroke={piel}
        strokeWidth={30}
        strokeLinecap="round"
      />
      <line
        x1={82}
        y1={336}
        x2={70}
        y2={404}
        stroke={color}
        strokeWidth={25}
        strokeLinecap="round"
      />
      <ellipse cx={80} cy={414} rx={24} ry={11} fill="#f5f5f5" />
      {/* Brazo de atrás */}
      <polyline
        points="80,118 66,180 76,236"
        fill="none"
        stroke={piel}
        strokeWidth={22}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Short */}
      <path
        d="M 76 236 L 146 236 L 156 292 L 124 296 L 111 268 L 98 296 L 68 292 Z"
        fill={rayas ? "#111a3a" : "#f5f5f5"}
        stroke={borde}
        strokeWidth={2}
      />
      {/* Pierna de adelante */}
      <line
        x1={120}
        y1={260}
        x2={152}
        y2={332}
        stroke={piel}
        strokeWidth={31}
        strokeLinecap="round"
      />
      <line
        x1={152}
        y1={332}
        x2={164}
        y2={400}
        stroke={color}
        strokeWidth={25}
        strokeLinecap="round"
      />
      <ellipse cx={178} cy={410} rx={26} ry={11} fill="#f5f5f5" />
      {/* Camiseta */}
      <path d={torso} fill={color} stroke={borde} strokeWidth={2} />
      {rayas && (
        <g clipPath={`url(#${id})`}>
          {[78, 104, 130].map((x) => (
            <rect key={x} x={x} y={80} width={13} height={180} fill="#ffffff" />
          ))}
        </g>
      )}
      {/* Manga y brazo de adelante */}
      <polyline
        points="140,116 172,160 198,140"
        fill="none"
        stroke={piel}
        strokeWidth={22}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx={202}
        cy={137}
        r={14}
        fill={piel}
        stroke={borde}
        strokeWidth={2}
      />
      <path d="M 128 108 Q 152 110 160 140 L 140 150 Z" fill={color} />
      {/* Cuello y cabeza */}
      <rect x={100} y={78} width={22} height={26} fill={piel} />
      <path
        d="M 114 25 A 31 31 0 1 0 128 84 L 136 78 Q 142 72 140 66 L 152 62 L 143 48 Q 141 34 130 28 Q 122 25 114 25 Z"
        fill={piel}
        stroke={borde}
        strokeWidth={2}
      />
      {/* El 10 */}
      <text
        x={112}
        y={198}
        textAnchor="middle"
        fontFamily="Poppins, 'Inter Simbolos'"
        fontWeight={900}
        fontSize={64}
        fill="#ffd166"
        stroke="#0b1020"
        strokeWidth={6}
        paintOrder="stroke"
        transform={espejo ? "translate(224 0) scale(-1 1)" : undefined}
      >
        {numero}
      </text>
    </svg>
  );
};

/** Balón sencillo. */
const Balon: React.FC<{ size?: number }> = ({ size = 90 }) => (
  <svg width={size} height={size} viewBox="-50 -50 100 100">
    <circle r={46} fill="#ffffff" stroke="#0b1020" strokeWidth={4} />
    <polygon points="0,-16 15,-5 9,13 -9,13 -15,-5" fill="#0b1020" />
    {[0, 72, 144, 216, 288].map((a) => (
      <g key={a} transform={`rotate(${a})`}>
        <line
          x1={0}
          y1={-16}
          x2={0}
          y2={-30}
          stroke="#0b1020"
          strokeWidth={3}
        />
        <path d="M -10 -44 L 0 -30 L 10 -44" fill="#0b1020" />
      </g>
    ))}
  </svg>
);

const Nombre: React.FC<{
  children: React.ReactNode;
  color: string;
  size?: number;
}> = ({ children, color, size = 128 }) => (
  <div
    style={{
      fontFamily: "Poppins, 'Inter Simbolos'",
      fontWeight: 900,
      fontSize: size,
      lineHeight: 0.9,
      color,
      letterSpacing: -3,
      WebkitTextStroke: "6px #0b1020",
      paintOrder: "stroke fill",
      textShadow: "0 10px 0 rgba(0,0,0,0.45), 0 0 40px rgba(0,0,0,0.5)",
    }}
  >
    {children}
  </div>
);

export const MiniFutbol03: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0b1020", overflow: "hidden" }}>
    {/* Mitades en diagonal */}
    <svg width={1280} height={720} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="izq" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4aa8e8" />
          <stop offset="1" stopColor="#14466f" />
        </linearGradient>
        <linearGradient id="der" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a3f8f" />
          <stop offset="1" stopColor="#0a1233" />
        </linearGradient>
      </defs>
      <polygon points="0,0 720,0 560,720 0,720" fill="url(#izq)" />
      <polygon points="720,0 1280,0 1280,720 560,720" fill="url(#der)" />
      {/* "10" gigante de fondo en cada lado */}
      <text
        x={300}
        y={600}
        textAnchor="middle"
        fontFamily="Poppins, 'Inter Simbolos'"
        fontWeight={900}
        fontSize={560}
        fill="#ffffff"
        opacity={0.08}
      >
        10
      </text>
      <text
        x={1000}
        y={600}
        textAnchor="middle"
        fontFamily="Poppins, 'Inter Simbolos'"
        fontWeight={900}
        fontSize={560}
        fill="#ffffff"
        opacity={0.08}
      >
        10
      </text>
      {/* Rayo en la línea divisoria */}
      <polyline
        points="720,0 660,250 700,250 620,470 665,470 560,720"
        fill="none"
        stroke="#ffd166"
        strokeWidth={22}
        opacity={0.35}
      />
      <polyline
        points="720,0 660,250 700,250 620,470 665,470 560,720"
        fill="none"
        stroke="#fff6d5"
        strokeWidth={8}
      />
    </svg>

    {/* Lado Messi */}
    <div
      style={{
        position: "absolute",
        left: 40,
        top: 40,
        display: "flex",
        flexDirection: "column",
        gap: 4,
      }}
    >
      <Nombre color={CELESTE}>MESSI</Nombre>
      <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
        <Nombre color="#ffd166" size={110}>
          7
        </Nombre>
        <span
          style={{
            fontFamily: "Poppins, 'Inter Simbolos'",
            fontWeight: 900,
            fontSize: 40,
            color: "#fff",
            textShadow: "0 4px 10px #000",
          }}
        >
          GOLES
        </span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 255, bottom: -24 }}>
      <Jugador color={CELESTE} rayas />
    </div>

    {/* Lado Mbappé */}
    <div
      style={{
        position: "absolute",
        right: 40,
        top: 40,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        gap: 4,
      }}
    >
      <Nombre color={MARINO_TEXTO}>MBAPPÉ</Nombre>
      <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
        <span
          style={{
            fontFamily: "Poppins, 'Inter Simbolos'",
            fontWeight: 900,
            fontSize: 40,
            color: "#fff",
            textShadow: "0 4px 10px #000",
          }}
        >
          GOLES
        </span>
        <Nombre color="#ffd166" size={110}>
          8
        </Nombre>
      </div>
    </div>
    <div style={{ position: "absolute", right: 255, bottom: -24 }}>
      <Jugador color={MARINO} halo="#5b7cff" espejo />
    </div>

    {/* Balón entre los dos */}
    <div style={{ position: "absolute", left: 640 - 42, bottom: 22 }}>
      <Balon size={84} />
    </div>

    {/* Insignia VS en el centro */}
    <div
      style={{
        position: "absolute",
        left: 640 - 95,
        top: 360 - 95,
        width: 190,
        height: 190,
        borderRadius: 95,
        background:
          "radial-gradient(circle at 35% 30%, #fff3c4, #ffd166 45%, #e0a422)",
        border: "8px solid #0b1020",
        boxShadow: "0 0 60px #ffd166cc, 0 14px 30px #000c",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        rotate: "-8deg",
      }}
    >
      <span
        style={{
          fontFamily: "Poppins, 'Inter Simbolos'",
          fontWeight: 900,
          fontSize: 92,
          color: "#0b1020",
          letterSpacing: -4,
        }}
      >
        VS
      </span>
    </div>

    {/* Sello de la serie */}
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 470,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          fontFamily: "Poppins, 'Inter Simbolos'",
          fontWeight: 900,
          fontSize: 26,
          background: C.green,
          color: "#0b1020",
          padding: "6px 18px",
          borderRadius: 12,
          boxShadow: "0 8px 20px #0008",
        }}
      >
        FÚTBOL CON DATOS #3
      </div>
    </div>
  </AbsoluteFill>
);

export const MiniFutbol04: React.FC = () => (
  <FondoMini accent={FRA}>
    <div style={{ position: "absolute", right: 30, top: 150, opacity: 0.95 }}>
      <Red red={datosEp04.francia_antes} width={700} color={FRA} />
    </div>
    <div
      style={{
        position: "absolute",
        left: 60,
        top: 60,
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      <ChipMini bg={C.green}>FÚTBOL CON DATOS #4</ChipMini>
      <Grande size={230} color={C.yellow}>
        41&apos;
      </Grande>
      <Grande size={84}>¿POR QUÉ</Grande>
      <Grande size={84} color={FRA_TEXTO}>
        LOS SACÓ?
      </Grande>
    </div>
  </FondoMini>
);

/** Chip de marcador para miniaturas. */
const MarcadorMini: React.FC<{ texto: string; color: string }> = ({
  texto,
  color,
}) => (
  <div
    style={{
      fontFamily: "Poppins, 'Inter Simbolos'",
      fontWeight: 900,
      fontSize: 34,
      color: "#fff",
      background: "#0b1020cc",
      border: `4px solid ${color}`,
      borderRadius: 14,
      padding: "6px 18px",
      boxShadow: "0 8px 20px #0008",
    }}
  >
    {texto}
  </div>
);

export const MiniFutbol05: React.FC = () => {
  const jap = datosEp05.equipos.find((e) => e.en === "Japan")!;
  return (
    <AbsoluteFill style={{ backgroundColor: "#0b1020", overflow: "hidden" }}>
      <svg width={1280} height={720} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="jap" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2b5fd8" />
            <stop offset="1" stopColor="#0b1d4d" />
          </linearGradient>
        </defs>
        <polygon points="0,0 760,0 620,720 0,720" fill="url(#jap)" />
        <text
          x={320}
          y={640}
          textAnchor="middle"
          fontFamily="Poppins, 'Inter Simbolos'"
          fontWeight={900}
          fontSize={420}
          fill="#ffffff"
          opacity={0.07}
        >
          #1
        </text>
        <polyline
          points="760,0 700,250 740,250 660,470 705,470 620,720"
          fill="none"
          stroke="#ffd166"
          strokeWidth={20}
          opacity={0.3}
        />
        <polyline
          points="760,0 700,250 740,250 660,470 705,470 620,720"
          fill="none"
          stroke="#fff6d5"
          strokeWidth={7}
        />
      </svg>
      <div
        style={{
          position: "absolute",
          left: 44,
          top: 40,
          display: "flex",
          flexDirection: "column",
          gap: 6,
        }}
      >
        <Nombre color="#ffffff" size={150}>
          JAPÓN
        </Nombre>
        <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
          <Nombre color="#ffd166" size={150}>
            {Math.round(jap.pres90)}
          </Nombre>
          <span
            style={{
              fontFamily: "Poppins, 'Inter Simbolos'",
              fontWeight: 900,
              fontSize: 44,
              color: "#fff",
              textShadow: "0 4px 10px #000",
              lineHeight: 1,
            }}
          >
            PRESIONES
            <br />
            POR PARTIDO
          </span>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 12,
            marginTop: 14,
          }}
        >
          <MarcadorMini texto="Japón 2–1 Alemania" color={C.ink} />
          <MarcadorMini texto="Japón 2–1 España" color={ESP} />
        </div>
      </div>
      <div style={{ position: "absolute", right: 330, bottom: -24 }}>
        <Jugador color={JPN} halo="#5b8cff" numero="" />
      </div>
      <div
        style={{ position: "absolute", right: 30, bottom: -24, opacity: 0.8 }}
      >
        <Jugador color="#9aa0b8" halo="#444" espejo alto={430} numero="" />
      </div>
      <div style={{ position: "absolute", right: 245, bottom: 22 }}>
        <Balon size={70} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 22,
          display: "flex",
          justifyContent: "center",
          paddingRight: 420,
        }}
      >
        <ChipMini bg={C.green}>FÚTBOL CON DATOS #5</ChipMini>
      </div>
    </AbsoluteFill>
  );
};

export const MiniFutbol06: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0b1020", overflow: "hidden" }}>
    <div
      style={{
        position: "absolute",
        right: -60,
        top: 120,
        rotate: "-5deg",
        opacity: 0.95,
      }}
    >
      <Calor grid={datosEp06.espana.calor} width={860} />
    </div>
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(90deg, #0b1020 30%, #0b102000 70%)",
      }}
    />
    <div
      style={{
        position: "absolute",
        left: 50,
        top: 40,
        display: "flex",
        flexDirection: "column",
        gap: 4,
      }}
    >
      <ChipMini bg={C.green}>FÚTBOL CON DATOS #6</ChipMini>
      <Nombre color={ESP} size={230}>
        75 %
      </Nombre>
      <Nombre color="#ffffff" size={100}>
        DEL BALÓN…
      </Nombre>
      <Nombre color="#ffd166" size={120}>
        Y PERDIÓ
      </Nombre>
    </div>
    <div
      style={{
        position: "absolute",
        right: 40,
        top: 30,
        display: "flex",
        gap: 14,
      }}
    >
      <MarcadorMini texto="España 0–0 Marruecos" color={ESP} />
    </div>
    <div style={{ position: "absolute", right: 140, bottom: 40 }}>
      <MarcadorMini texto="Penales 0–3" color={MAR} />
    </div>
  </AbsoluteFill>
);

export const MiniFutbol07: React.FC = () => {
  const g = datosEp07.ranking.find((r) => r.jugador === "Griezmann")!;
  return (
    <AbsoluteFill style={{ backgroundColor: "#0b1020", overflow: "hidden" }}>
      <svg width={1280} height={720} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="fra7" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2a3f8f" />
            <stop offset="1" stopColor="#0a1233" />
          </linearGradient>
        </defs>
        <polygon points="800,0 1280,0 1280,720 690,720" fill="url(#fra7)" />
        <text
          x={980}
          y={640}
          textAnchor="middle"
          fontFamily="Poppins, 'Inter Simbolos'"
          fontWeight={900}
          fontSize={600}
          fill="#ffffff"
          opacity={0.08}
        >
          7
        </text>
        <polyline
          points="800,0 750,250 790,250 720,470 760,470 690,720"
          fill="none"
          stroke="#ffd166"
          strokeWidth={20}
          opacity={0.3}
        />
        <polyline
          points="800,0 750,250 790,250 720,470 760,470 690,720"
          fill="none"
          stroke="#fff6d5"
          strokeWidth={7}
        />
      </svg>
      <div
        style={{
          position: "absolute",
          left: 50,
          top: 50,
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        <ChipMini bg={C.green}>FÚTBOL CON DATOS #7</ChipMini>
        <Nombre color={MARINO_TEXTO} size={110}>
          GRIEZMANN
        </Nombre>
        <Nombre color={C.coral} size={165}>
          {g.goles} GOLES
        </Nombre>
        <Nombre color="#ffd166" size={110}>
          #1 EN CREAR
        </Nombre>
      </div>
      <div style={{ position: "absolute", right: 110, bottom: -24 }}>
        <Jugador color={MARINO} halo="#5b7cff" numero="7" />
      </div>
      <div style={{ position: "absolute", right: 60, top: 60 }}>
        <MarcadorMini
          texto={`xA ${g.xa.toFixed(2)} · ${g.kp} pases a tiro`}
          color={FRA_TEXTO}
        />
      </div>
    </AbsoluteFill>
  );
};

export const MiniFutbol08: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0b1020", overflow: "hidden" }}>
    <svg width={1280} height={720} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="arg8" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4aa8e8" />
          <stop offset="1" stopColor="#14466f" />
        </linearGradient>
        <linearGradient id="fra8" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a3f8f" />
          <stop offset="1" stopColor="#0a1233" />
        </linearGradient>
      </defs>
      <polygon points="0,0 720,0 560,720 0,720" fill="url(#arg8)" />
      <polygon points="720,0 1280,0 1280,720 560,720" fill="url(#fra8)" />
      <text
        x={290}
        y={640}
        textAnchor="middle"
        fontFamily="Poppins, 'Inter Simbolos'"
        fontWeight={900}
        fontSize={600}
        fill="#ffffff"
        opacity={0.08}
      >
        9
      </text>
      <text
        x={1010}
        y={640}
        textAnchor="middle"
        fontFamily="Poppins, 'Inter Simbolos'"
        fontWeight={900}
        fontSize={600}
        fill="#ffffff"
        opacity={0.08}
      >
        9
      </text>
    </svg>
    <div
      style={{
        position: "absolute",
        left: 40,
        top: 40,
        display: "flex",
        flexDirection: "column",
        gap: 4,
      }}
    >
      <Nombre color={CELESTE} size={120}>
        JULIÁN
      </Nombre>
      <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
        <Nombre color="#ffd166" size={110}>
          4
        </Nombre>
        <span
          style={{
            fontFamily: "Poppins, 'Inter Simbolos'",
            fontWeight: 900,
            fontSize: 40,
            color: "#fff",
            textShadow: "0 4px 10px #000",
          }}
        >
          GOLES
        </span>
      </div>
    </div>
    <div
      style={{
        position: "absolute",
        right: 40,
        top: 40,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        gap: 4,
      }}
    >
      <Nombre color={MARINO_TEXTO} size={120}>
        GIROUD
      </Nombre>
      <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
        <span
          style={{
            fontFamily: "Poppins, 'Inter Simbolos'",
            fontWeight: 900,
            fontSize: 40,
            color: "#fff",
            textShadow: "0 4px 10px #000",
          }}
        >
          GOLES
        </span>
        <Nombre color="#ffd166" size={110}>
          4
        </Nombre>
      </div>
    </div>
    <div
      style={{
        position: "absolute",
        left: 640 - 230,
        top: 200,
        width: 460,
        height: 460,
        borderRadius: 230,
        background: "#0b1020ee",
        border: "8px solid #ffd166",
        boxShadow: "0 0 60px #ffd16688",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Radar
        series={[
          {
            pct: datosEp08.giroud.pct,
            color: MARINO_TEXTO,
            p: 1,
            relleno: `${FRA}cc`,
          },
          { pct: datosEp08.julian.pct, color: CELESTE, p: 1 },
        ]}
        size={420}
        etiquetas={false}
      />
    </div>
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 20,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <ChipMini bg={C.green}>FÚTBOL CON DATOS #8</ChipMini>
    </div>
  </AbsoluteFill>
);

const ROJO_CRO = "#d8262f"; // Croacia: rojo de su camiseta a cuadros

/** Fondo partido en diagonal con dos degradados. */
const FondoDuelo: React.FC<{ id: string; a: [string, string]; b: [string, string] }> = ({ id, a, b }) => (
  <svg width={1280} height={720} style={{ position: "absolute", inset: 0 }}>
    <defs>
      <linearGradient id={`${id}a`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={a[0]} />
        <stop offset="1" stopColor={a[1]} />
      </linearGradient>
      <linearGradient id={`${id}b`} x1="1" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={b[0]} />
        <stop offset="1" stopColor={b[1]} />
      </linearGradient>
    </defs>
    <polygon points="0,0 720,0 560,720 0,720" fill={`url(#${id}a)`} />
    <polygon points="720,0 1280,0 1280,720 560,720" fill={`url(#${id}b)`} />
  </svg>
);

/** #9 Scouting: "€121M" contra su gemelo estadístico (siluetas genéricas, sin rostros). */
export const MiniFutbol09: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0b1020", overflow: "hidden" }}>
    <FondoDuelo id="g9" a={["#4aa8e8", "#14466f"]} b={["#e0414a", "#5a0d14"]} />
    <div style={{ position: "absolute", left: 40, bottom: -30 }}>
      <Jugador color={CELESTE} rayas numero="24" alto={500} />
    </div>
    <div style={{ position: "absolute", right: 40, bottom: -30 }}>
      <Jugador color={ROJO_CRO} halo="#ffffff" espejo numero="8" alto={500} />
    </div>
    <div style={{ position: "absolute", left: 40, top: 36, display: "flex", flexDirection: "column", gap: 6 }}>
      <Nombre color="#ffd166" size={130}>
        €121M
      </Nombre>
      <Nombre color={CELESTE} size={64}>
        ENZO
      </Nombre>
    </div>
    <div style={{ position: "absolute", right: 40, top: 36, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
      <Nombre color="#ffffff" size={100}>
        ¿SU
      </Nombre>
      <Nombre color="#ffffff" size={100}>
        GEMELO?
      </Nombre>
    </div>
    <div
      style={{
        position: "absolute",
        left: 640 - 150,
        top: 300,
        width: 300,
        height: 300,
        borderRadius: 150,
        background: "#0b1020ee",
        border: "8px solid #ffd166",
        boxShadow: "0 0 60px #ffd16688",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <span style={{ fontFamily: "Poppins, 'Inter Simbolos'", fontWeight: 900, fontSize: 110, color: "#ffd166", lineHeight: 1 }}>0.67</span>
      <span style={{ fontFamily: "Poppins, 'Inter Simbolos'", fontWeight: 800, fontSize: 30, color: "#fff" }}>similitud</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 20, display: "flex", justifyContent: "center" }}>
      <ChipMini bg={C.green}>FÚTBOL CON DATOS #9</ChipMini>
    </div>
  </AbsoluteFill>
);

/** #10 La final: 3–3 y la pregunta, con las dos siluetas frente a frente. */
export const MiniFutbol10: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0b1020", overflow: "hidden" }}>
    <FondoDuelo id="g10" a={["#4aa8e8", "#14466f"]} b={["#2a3f8f", "#0a1233"]} />
    <div style={{ position: "absolute", left: 20, bottom: -40 }}>
      <Jugador color={CELESTE} rayas alto={520} />
    </div>
    <div style={{ position: "absolute", right: 20, bottom: -40 }}>
      <Jugador color={MARINO} halo="#5b7cff" espejo alto={520} />
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 40, display: "flex", flexDirection: "column", alignItems: "center", gap: 0 }}>
      <Nombre color="#ffffff" size={250}>
        3–3
      </Nombre>
      <Nombre color="#ffd166" size={88}>
        ¿QUIÉN MERECÍA?
      </Nombre>
    </div>
    <div style={{ position: "absolute", left: 640 - 210, top: 440, display: "flex", gap: 20 }}>
      <MarcadorMini texto="xG 2.76" color={CELESTE} />
      <MarcadorMini texto="xG 2.27" color="#5b7cff" />
    </div>
    <div style={{ position: "absolute", left: 640 - 42, top: 525 }}>
      <Balon size={84} />
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 20, display: "flex", justifyContent: "center" }}>
      <ChipMini bg={C.green}>FÚTBOL CON DATOS #10 · FINAL</ChipMini>
    </div>
  </AbsoluteFill>
);

// ---------- Curso Cálculo Diferencial ----------
// Formato fijo: número del episodio gigante, el símbolo del tema y 2–3 palabras.

/** Mapeo flechas (entradas → salidas) para la miniatura del #1. */
const Mapeo: React.FC<{ de: string[]; a: string[]; ok: boolean }> = ({ de, a, ok }) => {
  const color = ok ? C.blue : "#c792ea";
  return (
    <div
      style={{
        background: "#0b1020ee",
        border: `7px solid ${color}`,
        borderRadius: 26,
        padding: "16px 26px",
        display: "flex",
        alignItems: "center",
        gap: 18,
        fontFamily: "Poppins, 'Inter Simbolos'",
        fontWeight: 900,
        fontSize: 64,
        boxShadow: `0 0 40px ${color}55`,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", color: C.blue, lineHeight: 1.05 }}>
        {de.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
      <span style={{ color: "#a3abd6" }}>→</span>
      <div style={{ display: "flex", flexDirection: "column", color: C.green, lineHeight: 1.05 }}>
        {a.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
      <span style={{ fontSize: 96, color: "#ffd166", marginLeft: 10 }}>?</span>
    </div>
  );
};

export const MiniCalculo01: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0b1020", overflow: "hidden" }}>
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage: "radial-gradient(circle at 30% 40%, #1c3a8a 0%, #0b1020 60%)",
      }}
    />
    <div style={{ position: "absolute", left: 50, top: 120 }}>
      <Formula tex={"\\ent{f}(\\ent{x})"} size={230} style={{ textShadow: "0 10px 0 rgba(0,0,0,0.45)" }} />
    </div>
    <div style={{ position: "absolute", right: 50, top: 40, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 26 }}>
      <Nombre color="#ffd166" size={120}>
        ¿CUÁL SÍ?
      </Nombre>
      <Mapeo de={["3", "−3"]} a={["9"]} ok />
      <Mapeo de={["9"]} a={["3", "−3"]} ok={false} />
    </div>
    <div style={{ position: "absolute", left: 50, bottom: 30 }}>
      <ChipMini bg={C.blue} color="#ffffff">
        CÁLCULO DIFERENCIAL #1
      </ChipMini>
    </div>
  </AbsoluteFill>
);

export const MiniCalculo02: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0b1020", overflow: "hidden" }}>
    <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 28% 45%, #1c3a8a 0%, #0b1020 62%)" }} />
    <div style={{ position: "absolute", left: 60, top: 130 }}>
      <Formula tex={"\\lim_{\\ent{x} \\to 2} \\dfrac{\\der{0}}{\\der{0}}"} size={125} style={{ textShadow: "0 10px 0 rgba(0,0,0,0.45)" }} />
    </div>
    <div style={{ position: "absolute", right: 60, top: 60, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 10 }}>
      <Nombre color={C.coral} size={150}>
        ¿ERROR
      </Nombre>
      <Nombre color="#ffd166" size={150}>
        O 4?
      </Nombre>
    </div>
    <svg width={520} height={230} viewBox="0 0 520 230" style={{ position: "absolute", right: 70, bottom: 110 }}>
      <line x1={10} y1={210} x2={510} y2={210} stroke={C.blue} strokeWidth={5} />
      <line x1={40} y1={220} x2={40} y2={10} stroke={C.green} strokeWidth={5} />
      <line x1={40} y1={190} x2={255} y2={105} stroke="#ffd166" strokeWidth={9} strokeLinecap="round" />
      <line x1={295} y1={89} x2={500} y2={10} stroke="#ffd166" strokeWidth={9} strokeLinecap="round" />
      <circle cx={275} cy={97} r={20} fill="#0b1020" stroke="#ffd166" strokeWidth={8} />
    </svg>
    <div style={{ position: "absolute", left: 50, bottom: 30 }}>
      <ChipMini bg={C.blue} color="#ffffff">
        CÁLCULO DIFERENCIAL #2
      </ChipMini>
    </div>
  </AbsoluteFill>
);

export const MiniCalculo03: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0b1020", overflow: "hidden" }}>
    <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 30% 55%, #1c3a8a 0%, #0b1020 62%)" }} />
    <svg width={640} height={460} viewBox="0 0 640 460" style={{ position: "absolute", left: 40, top: 150 }}>
      <line x1={30} y1={430} x2={620} y2={430} stroke={C.blue} strokeWidth={6} />
      <line x1={40} y1={440} x2={40} y2={10} stroke={C.green} strokeWidth={6} />
      {[0, 1, 2, 3].map((k) => (
        <g key={k}>
          <line x1={40 + k * 140} y1={350 - k * 95} x2={180 + k * 140} y2={350 - k * 95} stroke="#ffd166" strokeWidth={14} strokeLinecap="round" />
          <circle cx={40 + k * 140} cy={350 - k * 95} r={15} fill="#0b1020" stroke="#ffd166" strokeWidth={7} />
        </g>
      ))}
      <line x1={180} y1={335} x2={180} y2={270} stroke={C.coral} strokeWidth={8} strokeDasharray="14 10" />
      <circle cx={180} cy={302} r={60} fill="none" stroke={C.coral} strokeWidth={8} />
    </svg>
    <div style={{ position: "absolute", right: 50, top: 50, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
      <Nombre color="#ffffff" size={130}>
        ¿POR QUÉ
      </Nombre>
      <Nombre color={C.coral} size={150}>
        SALTA?
      </Nombre>
    </div>
    <div style={{ position: "absolute", right: 60, top: 400, display: "flex", gap: 20 }}>
      <MarcadorMini texto="59 min · $20" color={C.green} />
      <MarcadorMini texto="61 min · $40" color={C.coral} />
    </div>
    <div style={{ position: "absolute", left: 50, bottom: 30 }}>
      <ChipMini bg={C.blue} color="#ffffff">
        CÁLCULO DIFERENCIAL #3
      </ChipMini>
    </div>
  </AbsoluteFill>
);

export const MiniCalculo04: React.FC = () => {
  // Parábola y su tangente en un punto (pendiente 2a en x = a).
  const X = (x: number) => 40 + x * 110;
  const Y = (y: number) => 430 - y * 40;
  const pts = Array.from({ length: 41 }, (_, i) => -0.2 + (i * 3.4) / 40).map((x) => `${X(x)},${Y(x * x)}`);
  const a = 2;
  return (
    <AbsoluteFill style={{ backgroundColor: "#0b1020", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 70% 50%, #1c3a8a 0%, #0b1020 62%)" }} />
      <div style={{ position: "absolute", left: 50, top: 70 }}>
        <Formula tex={"\\der{f'}(\\ent{x})"} size={210} style={{ textShadow: "0 10px 0 rgba(0,0,0,0.45)" }} />
      </div>
      <div style={{ position: "absolute", left: 60, top: 400, display: "flex", flexDirection: "column", gap: 4 }}>
        <Nombre color="#ffffff" size={92}>
          ¿EN UN
        </Nombre>
        <Nombre color="#ffd166" size={92}>
          INSTANTE?
        </Nombre>
      </div>
      <svg width={560} height={470} viewBox="0 0 560 470" style={{ position: "absolute", right: 40, top: 90 }}>
        <line x1={20} y1={430} x2={540} y2={430} stroke={C.blue} strokeWidth={6} />
        <line x1={40} y1={445} x2={40} y2={0} stroke={C.green} strokeWidth={6} />
        <polyline points={pts.join(" ")} fill="none" stroke="#ffd166" strokeWidth={12} strokeLinecap="round" />
        <line x1={X(a - 1.3)} y1={Y(a * a + 2 * a * -1.3)} x2={X(a + 1.3)} y2={Y(a * a + 2 * a * 1.3)} stroke={C.coral} strokeWidth={10} strokeLinecap="round" />
        <circle cx={X(a)} cy={Y(a * a)} r={20} fill="#ffffff" stroke="#0b1020" strokeWidth={6} />
      </svg>
      <div style={{ position: "absolute", right: 50, bottom: 30 }}>
        <ChipMini bg={C.blue} color="#ffffff">
          CÁLCULO DIFERENCIAL #4
        </ChipMini>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Especiales ----------

export const MiniEntropia: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0b1020", overflow: "hidden" }}>
    <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(110deg, #13366e 0%, #0b1020 50%, #5a1a1a 100%)" }} />
    {/* Cubo de hielo */}
    <svg width={250} height={250} viewBox="0 0 330 330" style={{ position: "absolute", left: 40, top: 300 }}>
      <rect x={40} y={40} width={250} height={250} rx={40} fill="#dff3ff" stroke="#9fd3f5" strokeWidth={12} />
      <path d="M 80 90 L 150 90" stroke="#ffffff" strokeWidth={18} strokeLinecap="round" />
      <path d="M 80 130 L 115 130" stroke="#ffffff" strokeWidth={18} strokeLinecap="round" />
    </svg>
    {/* Vapor */}
    <svg width={250} height={290} viewBox="0 0 330 360" style={{ position: "absolute", right: 40, top: 270 }}>
      {[60, 150, 240].map((x, i) => (
        <path
          key={x}
          d={`M ${x} 330 C ${x - 50} 270, ${x + 50} 220, ${x} 160 S ${x - 50} 60, ${x} 20`}
          fill="none"
          stroke="#ffb3a7"
          strokeWidth={22}
          strokeLinecap="round"
          opacity={0.9 - i * 0.15}
        />
      ))}
    </svg>
    <div style={{ position: "absolute", left: 0, right: 0, top: 40, display: "flex", justifyContent: "center" }}>
      <Nombre color="#ffffff" size={118}>
        HIELO → VAPOR
      </Nombre>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 230, display: "flex", justifyContent: "center" }}>
      <Formula tex={"\\Delta S = ?"} size={165} color={C.green} style={{ textShadow: "0 10px 0 rgba(0,0,0,0.5)" }} />
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 30, display: "flex", justifyContent: "center" }}>
      <ChipMini bg="#ffd166">EJERCICIO RESUELTO · FISICOQUÍMICA</ChipMini>
    </div>
  </AbsoluteFill>
);

/** Fondo de pizarra: cuadrícula de puntos + resplandor de color. */
const Pizarra: React.FC<{ glow: string; x?: string; y?: string }> = ({ glow, x = "50%", y = "45%" }) => (
  <>
    <div style={{ position: "absolute", inset: 0, backgroundColor: "#070b18" }} />
    <div style={{ position: "absolute", inset: 0, backgroundImage: `radial-gradient(circle at ${x} ${y}, ${glow} 0%, #070b1800 58%)` }} />
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage: "radial-gradient(circle, #ffffff22 1.6px, transparent 1.8px)",
        backgroundSize: "36px 36px",
        opacity: 0.6,
      }}
    />
  </>
);

/** Tarjeta de respuesta con brillo (para la miniatura del #7). */
const Respuesta: React.FC<{ tex: string; color: string; rot: number; size?: number }> = ({ tex, color, rot, size = 190 }) => (
  <div
    style={{
      background: "#0b1020",
      border: `10px solid ${color}`,
      borderRadius: 40,
      padding: "18px 44px",
      rotate: `${rot}deg`,
      boxShadow: `0 0 70px ${color}88, 0 24px 0 rgba(0,0,0,0.5)`,
    }}
  >
    <Formula tex={tex} size={size} color={color} />
  </div>
);

/** #7 · Producto: duelo 6x³ vs 5x⁴ (uno está mal). */
export const MiniCalculo07: React.FC = () => (
  <AbsoluteFill style={{ overflow: "hidden" }}>
    <Pizarra glow="#2a3f9a" />
    {/* Mitades de color, sutiles */}
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(100deg, #ff6b5b22 0%, #ff6b5b00 45%, #3ddc8400 55%, #3ddc8422 100%)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 26, display: "flex", justifyContent: "center" }}>
      <Formula tex={"\\left(x^2 \\cdot x^3\\right)' ="} size={96} color="#ffffff" style={{ textShadow: "0 8px 0 rgba(0,0,0,0.6)" }} />
    </div>
    <div style={{ position: "absolute", left: 40, top: 178 }}>
      <Respuesta tex={"6x^3"} color={C.coral} rot={-5} />
    </div>
    <div style={{ position: "absolute", right: 40, top: 178 }}>
      <Respuesta tex={"5x^4"} color={C.green} rot={5} />
    </div>
    <div
      style={{
        position: "absolute",
        left: 640 - 85,
        top: 245,
        width: 170,
        height: 170,
        borderRadius: 85,
        background: "#ffd166",
        border: "10px solid #070b18",
        boxShadow: "0 0 60px #ffd16699",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Poppins, 'Inter Simbolos'",
        fontWeight: 900,
        fontSize: 74,
        color: "#070b18",
      }}
    >
      VS
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 92, display: "flex", justifyContent: "center" }}>
      <Nombre color="#ffd166" size={104}>
        UNO ESTÁ MAL
      </Nombre>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 22, display: "flex", justifyContent: "center" }}>
      <div style={{ fontFamily: "Poppins, 'Inter Simbolos'", fontWeight: 800, fontSize: 30, color: "#ffffff", background: C.blue, borderRadius: 14, padding: "4px 22px" }}>
        CÁLCULO DIFERENCIAL #7
      </div>
    </div>
  </AbsoluteFill>
);

/** Engranaje para miniaturas. */
const Rueda: React.FC<{ cx: number; cy: number; r: number; n: number; ang: number; color: string }> = ({ cx, cy, r, n, ang, color }) => {
  const ri = r * 0.8;
  const d: string[] = [];
  for (let i = 0; i < n; i++) {
    const a0 = (2 * Math.PI * i) / n;
    const w = Math.PI / n;
    const pts = [
      [ri, a0 - w * 0.6],
      [r, a0 - w * 0.32],
      [r, a0 + w * 0.32],
      [ri, a0 + w * 0.6],
    ];
    d.push(pts.map(([rr, a], k) => `${k === 0 && i === 0 ? "M" : "L"} ${(rr * Math.cos(a)).toFixed(1)} ${(rr * Math.sin(a)).toFixed(1)}`).join(" "));
  }
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${ang})`}>
      <path d={d.join(" ") + " Z"} fill={color} stroke="#070b18" strokeWidth={8} strokeLinejoin="round" />
      <circle r={r * 0.34} fill="#070b18" />
      <circle r={r * 0.16} fill={color} />
    </g>
  );
};

/** #8 · Cadena: tres engranajes, ×3 · ×2 = ×6. */
export const MiniCalculo08: React.FC = () => (
  <AbsoluteFill style={{ overflow: "hidden" }}>
    <Pizarra glow="#3b2f8f" x="68%" y="50%" />
    <svg width={1280} height={720} viewBox="0 0 1280 720" style={{ position: "absolute", inset: 0, filter: "drop-shadow(0 16px 0 rgba(0,0,0,0.45))" }}>
      <Rueda cx={790} cy={215} r={92} n={10} ang={10} color={C.blue} />
      <Rueda cx={960} cy={350} r={130} n={14} ang={4} color={C.green} />
      <Rueda cx={1190} cy={570} r={180} n={20} ang={6} color="#ffd166" />
    </svg>
    {/* Chips de los ritmos */}
    {[
      { t: "×3", x: 905, y: 150 },
      { t: "×2", x: 1110, y: 300 },
    ].map((c) => (
      <div
        key={c.t}
        style={{
          position: "absolute",
          left: c.x,
          top: c.y,
          fontFamily: "Poppins, 'Inter Simbolos'",
          fontWeight: 900,
          fontSize: 64,
          color: "#ffffff",
          background: C.coral,
          border: "6px solid #070b18",
          borderRadius: 22,
          padding: "0 22px",
          boxShadow: "0 10px 0 rgba(0,0,0,0.5)",
          rotate: "-4deg",
        }}
      >
        {c.t}
      </div>
    ))}
    <div style={{ position: "absolute", left: 50, top: 60, display: "flex", flexDirection: "column", gap: 0 }}>
      <Nombre color="#ffffff" size={92}>
        LOS RITMOS
      </Nombre>
      <Nombre color="#ffd166" size={92}>
        SE
      </Nombre>
      <Nombre color="#ffd166" size={92}>
        MULTIPLICAN
      </Nombre>
    </div>
    <div style={{ position: "absolute", left: 50, top: 420 }}>
      <div style={{ background: "#0b1020ee", border: `6px solid ${C.coral}`, borderRadius: 26, padding: "6px 26px", boxShadow: "0 0 40px #ff6b5b55" }}>
        <Formula tex={"\\times 3 \\cdot \\times 2 = \\times 6"} size={74} color="#ffffff" />
      </div>
    </div>
    <div style={{ position: "absolute", left: 50, bottom: 26 }}>
      <div style={{ fontFamily: "Poppins, 'Inter Simbolos'", fontWeight: 800, fontSize: 30, color: "#ffffff", background: C.blue, borderRadius: 14, padding: "4px 22px" }}>
        CÁLCULO DIFERENCIAL #8 · REGLA DE LA CADENA
      </div>
    </div>
  </AbsoluteFill>
);

/** #5 · Reglas: el camino largo (tachado) contra el atajo x¹⁰ → 10x⁹. */
export const MiniCalculo05: React.FC = () => (
  <AbsoluteFill style={{ overflow: "hidden" }}>
    <Pizarra glow="#2a3f9a" />
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(100deg, #ff6b5b1f 0%, #ff6b5b00 42%, #3ddc8400 58%, #3ddc8424 100%)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 26, display: "flex", justifyContent: "center" }}>
      <Formula tex={"\\left(x^{10}\\right)' ="} size={100} color="#ffffff" style={{ textShadow: "0 8px 0 rgba(0,0,0,0.6)" }} />
    </div>
    {/* Camino largo: tachado */}
    <div style={{ position: "absolute", left: 34, top: 190, width: 500, rotate: "-5deg" }}>
      <div
        style={{
          background: "#0b1020",
          border: `10px solid ${C.coral}`,
          borderRadius: 36,
          padding: "22px 24px",
          boxShadow: `0 0 60px ${C.coral}77, 0 22px 0 rgba(0,0,0,0.5)`,
          display: "flex",
          flexDirection: "column",
          gap: 4,
          position: "relative",
          opacity: 0.95,
        }}
      >
        {["x^{10} + 10x^9h + 45x^8h^2", "+\\,120x^7h^3 + 210x^6h^4", "+\\,252x^5h^5 + \\cdots"].map((t) => (
          <Formula key={t} tex={t} size={33} color="#a3abd6" />
        ))}
        <svg width={460} height={170} viewBox="0 0 460 170" style={{ position: "absolute", left: 10, top: 10 }}>
          <line x1={10} y1={10} x2={450} y2={160} stroke={C.coral} strokeWidth={14} strokeLinecap="round" />
          <line x1={450} y1={10} x2={10} y2={160} stroke={C.coral} strokeWidth={14} strokeLinecap="round" />
        </svg>
      </div>
      <div style={{ marginTop: 14, display: "flex", justifyContent: "center" }}>
        <div style={{ fontFamily: "Poppins, 'Inter Simbolos'", fontWeight: 900, fontSize: 34, color: "#ffffff", background: C.coral, borderRadius: 14, padding: "2px 18px" }}>
          11 términos
        </div>
      </div>
    </div>
    {/* Atajo */}
    <div style={{ position: "absolute", right: 36, top: 196 }}>
      <Respuesta tex={"10x^{9}"} color={C.green} rot={4} size={150} />
    </div>
    {/* Rayo central */}
    <div
      style={{
        position: "absolute",
        left: 640 - 85,
        top: 250,
        width: 170,
        height: 170,
        borderRadius: 85,
        background: "#ffd166",
        border: "10px solid #070b18",
        boxShadow: "0 0 60px #ffd16699",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width={96} height={110} viewBox="0 0 100 100">
        <polygon points="58,4 16,58 46,58 36,98 84,38 54,38" fill="#070b18" />
      </svg>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 92, display: "flex", justifyContent: "center" }}>
      <Nombre color="#ffd166" size={110}>
        ¡EN 1 PASO!
      </Nombre>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 22, display: "flex", justifyContent: "center" }}>
      <div style={{ fontFamily: "Poppins, 'Inter Simbolos'", fontWeight: 800, fontSize: 30, color: "#ffffff", background: C.blue, borderRadius: 14, padding: "4px 22px" }}>
        CÁLCULO DIFERENCIAL #5
      </div>
    </div>
  </AbsoluteFill>
);

/** #6 · Exponencial: eˣ que se deriva y vuelve a sí misma. */
export const MiniCalculo06: React.FC = () => (
  <AbsoluteFill style={{ overflow: "hidden" }}>
    <Pizarra glow="#5a4a12" x="50%" y="48%" />
    <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 50% 46%, #2a3f9a66 0%, #070b1800 55%)" }} />
    {/* Flecha que da la vuelta: derivar */}
    <svg width={1280} height={720} viewBox="0 0 1280 720" style={{ position: "absolute", inset: 0, filter: "drop-shadow(0 10px 0 rgba(0,0,0,0.45))" }}>
      <defs>
        <marker id="punta6" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={C.coral} />
        </marker>
      </defs>
      <path d="M 850 300 C 1150 280, 1170 40, 640 40 C 110 40, 130 280, 425 300" fill="none" stroke={C.coral} strokeWidth={18} strokeLinecap="round" markerEnd="url(#punta6)" />
    </svg>
    <div
      style={{
        position: "absolute",
        left: 640 - 92,
        top: 18,
        fontFamily: "Poppins, 'Inter Simbolos'",
        fontWeight: 900,
        fontSize: 40,
        color: "#ffffff",
        background: C.coral,
        border: "6px solid #070b18",
        borderRadius: 18,
        padding: "0 20px",
        boxShadow: "0 8px 0 rgba(0,0,0,0.5)",
      }}
    >
      derivar
    </div>
    {/* Tarjeta central */}
    <div style={{ position: "absolute", left: 0, right: 0, top: 150, display: "flex", justifyContent: "center" }}>
      <div
        style={{
          background: "#0b1020",
          border: "12px solid #ffd166",
          borderRadius: 48,
          padding: "10px 70px 26px",
          boxShadow: "0 0 90px #ffd16699, 0 26px 0 rgba(0,0,0,0.5)",
        }}
      >
        <Formula tex={"e^{\\ent{x}}"} size={190} color="#ffd166" />
      </div>
    </div>
    <div style={{ position: "absolute", left: 40, top: 520 }}>
      <div style={{ fontFamily: "Poppins, 'Inter Simbolos'", fontWeight: 800, fontSize: 30, color: "#ffffff", background: "#0b1020ee", border: "4px solid #5b8cff", borderRadius: 16, padding: "4px 18px" }}>
        e = 2.71828…
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 86, display: "flex", justifyContent: "center" }}>
      <Nombre color="#ffffff" size={112}>
        ¡NO CAMBIA!
      </Nombre>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 22, display: "flex", justifyContent: "center" }}>
      <div style={{ fontFamily: "Poppins, 'Inter Simbolos'", fontWeight: 800, fontSize: 30, color: "#ffffff", background: C.blue, borderRadius: 14, padding: "4px 22px" }}>
        CÁLCULO DIFERENCIAL #6
      </div>
    </div>
  </AbsoluteFill>
);

/** Chip de la serie del curso. */
const ChipCurso: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ position: "absolute", left: 50, bottom: 26 }}>
    <div style={{ fontFamily: "Poppins, 'Inter Simbolos'", fontWeight: 800, fontSize: 30, color: "#ffffff", background: C.blue, borderRadius: 14, padding: "4px 22px" }}>
      {children}
    </div>
  </div>
);

/** Carita dibujada en SVG (centro cx, cy). */
const CaraSvg: React.FC<{ cx: number; cy: number; r: number; feliz: boolean; color: string }> = ({ cx, cy, r, feliz, color }) => {
  const w = r * 0.5;
  const yb = feliz ? cy + r * 0.22 : cy + r * 0.5;
  const ctrl = feliz ? cy + r * 0.62 : cy + r * 0.12;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#0b1020" stroke={color} strokeWidth={r * 0.14} />
      <circle cx={cx - r * 0.35} cy={cy - r * 0.25} r={r * 0.12} fill={color} />
      <circle cx={cx + r * 0.35} cy={cy - r * 0.25} r={r * 0.12} fill={color} />
      <path d={`M ${cx - w} ${yb} Q ${cx} ${ctrl} ${cx + w} ${yb}`} fill="none" stroke={color} strokeWidth={r * 0.14} strokeLinecap="round" />
    </g>
  );
};

/** #9 · Máximos y mínimos: la cima de la colina, donde la tangente es plana. */
export const MiniCalculo09: React.FC = () => {
  // Parábola y = 600 − 0.0042 (x − 900)^2 en píxeles (cima en x=900, y=150)
  const X0 = 900;
  const Y0 = 175;
  const k = 0.0042;
  const pts: string[] = [];
  for (let x = 560; x <= 1280; x += 8) pts.push(`${x},${(Y0 + k * (x - X0) ** 2).toFixed(1)}`);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Pizarra glow="#1f6b4a" x="70%" y="28%" />
      <svg width={1280} height={720} viewBox="0 0 1280 720" style={{ position: "absolute", inset: 0 }}>
        <polygon points={`560,720 ${pts.join(" ")} 1280,720`} fill="#ffd16614" />
        <polyline points={pts.join(" ")} fill="none" stroke="#ffd166" strokeWidth={16} strokeLinecap="round" style={{ filter: "drop-shadow(0 0 18px #ffd16688)" }} />
        {/* Tangente horizontal en la cima */}
        <line x1={690} y1={Y0} x2={1110} y2={Y0} stroke={C.coral} strokeWidth={12} strokeLinecap="round" />
        <circle cx={X0} cy={Y0} r={58} fill={C.green} opacity={0.25} />
        <circle cx={X0} cy={Y0} r={30} fill={C.green} stroke="#070b18" strokeWidth={8} style={{ filter: "drop-shadow(0 0 30px #3ddc84)" }} />
      </svg>
      <div style={{ position: "absolute", left: 980, top: 76, rotate: "4deg", fontFamily: "Poppins, 'Inter Simbolos'", fontWeight: 900, fontSize: 40, color: "#fff", background: C.coral, border: "6px solid #070b18", borderRadius: 18, padding: "0 18px", boxShadow: "0 10px 0 rgba(0,0,0,0.5)" }}>
        pendiente 0
      </div>
      <div style={{ position: "absolute", left: 50, top: 60, display: "flex", flexDirection: "column" }}>
        <Nombre color="#ffffff" size={118}>
          LA CIMA
        </Nombre>
        <Nombre color="#ffd166" size={118}>
          EXACTA
        </Nombre>
      </div>
      <div style={{ position: "absolute", left: 60, top: 350 }}>
        <Respuesta tex={"f'(x) = 0"} color={C.green} rot={-4} size={120} />
      </div>
      <ChipCurso>CÁLCULO DIFERENCIAL #9 · MÁXIMOS Y MÍNIMOS</ChipCurso>
    </AbsoluteFill>
  );
};

/** #10 · Segunda derivada: la curva que sonríe y la que está triste. */
export const MiniCalculo10: React.FC = () => {
  // Cúbica: colina a la izquierda (triste) y valle a la derecha (feliz)
  const f = (x: number) => x ** 3 - 3 * x;
  const X = (x: number) => 900 + x * 165;
  const Y = (y: number) => 380 - y * 95;
  const pts: string[] = [];
  for (let x = -2.15; x <= 2.15; x += 0.03) pts.push(`${X(x).toFixed(1)},${Y(f(x)).toFixed(1)}`);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Pizarra glow="#3b2f8f" x="70%" y="50%" />
      <svg width={1280} height={720} viewBox="0 0 1280 720" style={{ position: "absolute", inset: 0 }}>
        <polyline points={pts.join(" ")} fill="none" stroke="#ffd166" strokeWidth={16} strokeLinecap="round" style={{ filter: "drop-shadow(0 0 18px #ffd16688)" }} />
        <circle cx={X(-1)} cy={Y(2)} r={22} fill={C.coral} stroke="#070b18" strokeWidth={7} />
        <circle cx={X(1)} cy={Y(-2)} r={22} fill={C.green} stroke="#070b18" strokeWidth={7} />
        <circle cx={X(0)} cy={Y(0)} r={40} fill="#ffffff" opacity={0.18} />
        <circle cx={X(0)} cy={Y(0)} r={18} fill="#ffffff" stroke="#070b18" strokeWidth={6} />
        <CaraSvg cx={X(-1)} cy={Y(2) - 110} r={68} feliz={false} color={C.coral} />
        <CaraSvg cx={X(1) - 150} cy={Y(-2) + 40} r={68} feliz color={C.green} />
      </svg>
      <div style={{ position: "absolute", left: 50, top: 60, display: "flex", flexDirection: "column" }}>
        <Nombre color={C.green} size={112}>
          ¿FELIZ
        </Nombre>
        <Nombre color="#ffffff" size={112}>
          O <span style={{ color: C.coral }}>TRISTE?</span>
        </Nombre>
      </div>
      <div style={{ position: "absolute", left: 60, top: 350 }}>
        <Respuesta tex={"f''(x)"} color="#ffd166" rot={-4} size={130} />
      </div>
      <ChipCurso>CÁLCULO DIFERENCIAL #10 · SEGUNDA DERIVADA</ChipCurso>
    </AbsoluteFill>
  );
};

/** Flecha SVG simple en píxeles. */
const FlechaSvg: React.FC<{ x0: number; y0: number; x1: number; y1: number; color: string; ancho: number; glow?: boolean }> = ({ x0, y0, x1, y1, color, ancho, glow }) => {
  const L = Math.hypot(x1 - x0, y1 - y0);
  const ux = (x1 - x0) / L;
  const uy = (y1 - y0) / L;
  const s = ancho * 2.6;
  const cx = x1 - ux * s;
  const cy = y1 - uy * s;
  return (
    <g style={glow ? { filter: `drop-shadow(0 0 22px ${color})` } : undefined}>
      <line x1={x0} y1={y0} x2={cx} y2={cy} stroke={color} strokeWidth={ancho} strokeLinecap="round" />
      <polygon points={`${x1},${y1} ${cx - uy * s * 0.65},${cy + ux * s * 0.65} ${cx + uy * s * 0.65},${cy - ux * s * 0.65}`} fill={color} />
    </g>
  );
};

/** #11 · Gradiente: mapa de nivel con la flecha que sube más rápido (no es al este). */
export const MiniCalculo11: React.FC = () => {
  const cx = 1240;
  const cy = 60;
  const px = 840;
  const py = 470;
  const d = Math.hypot(cx - px, cy - py);
  const L = 330;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Pizarra glow="#2f5f3a" x="85%" y="15%" />
      <svg width={1280} height={720} viewBox="0 0 1280 720" style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: 16 }).map((_, i) => (
          <ellipse
            key={i}
            cx={cx}
            cy={cy}
            rx={70 + i * 62}
            ry={50 + i * 44}
            transform={`rotate(-38 ${cx} ${cy})`}
            fill="none"
            stroke={i % 4 === 0 ? "#ffd16688" : "#9fb2ff44"}
            strokeWidth={i % 4 === 0 ? 5 : 3}
          />
        ))}
        <FlechaSvg x0={px} y0={py} x1={px + 230} y1={py} color="#5b6a9a" ancho={14} />
        <FlechaSvg x0={px} y0={py} x1={px} y1={py - 210} color="#5b6a9a" ancho={14} />
        <FlechaSvg x0={px} y0={py} x1={px + ((cx - px) / d) * L} y1={py + ((cy - py) / d) * L} color="#ffd166" ancho={26} glow />
        <circle cx={px} cy={py} r={26} fill="#ffffff" stroke="#070b18" strokeWidth={8} />
      </svg>
      <div style={{ position: "absolute", left: 960, top: 520, rotate: "3deg", whiteSpace: "nowrap", fontFamily: "Poppins, 'Inter Simbolos'", fontWeight: 900, fontSize: 40, color: "#fff", background: C.coral, border: "6px solid #070b18", borderRadius: 18, padding: "0 18px", boxShadow: "0 10px 0 rgba(0,0,0,0.5)" }}>
        ¿al este? NO
      </div>
      <div style={{ position: "absolute", left: 50, top: 60, display: "flex", flexDirection: "column" }}>
        <Nombre color="#ffffff" size={104}>
          ¿HACIA DÓNDE
        </Nombre>
        <Nombre color="#ffd166" size={104}>
          SUBE?
        </Nombre>
      </div>
      <div style={{ position: "absolute", left: 60, top: 330 }}>
        <Respuesta tex={"\\nabla f"} color="#ffd166" rot={-4} size={150} />
      </div>
      <ChipCurso>CÁLCULO DIFERENCIAL #11 · GRADIENTE</ChipCurso>
    </AbsoluteFill>
  );
};

/** #12 · Descenso de gradiente: la bolita bajando al valle paso a paso. Final del curso. */
export const MiniCalculo12: React.FC = () => {
  const X = (w: number) => 700 + w * 85;
  const Y = (l: number) => 660 - l * 60;
  const Lf = (w: number) => 0.55 * (w - 3.4) ** 2;
  const curva: string[] = [];
  for (let w = 0; w <= 6.6; w += 0.05) curva.push(`${X(w).toFixed(1)},${Y(Lf(w)).toFixed(1)}`);
  const ws = [0.15];
  for (let i = 0; i < 5; i++) ws.push(ws[i] - 0.4 * (ws[i] - 3.4));
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Pizarra glow="#1f6b4a" x="72%" y="80%" />
      <svg width={1280} height={720} viewBox="0 0 1280 720" style={{ position: "absolute", inset: 0 }}>
        <polygon points={`${X(0)},720 ${curva.join(" ")} ${X(6.6)},720`} fill="#3ddc8418" />
        <polyline points={curva.join(" ")} fill="none" stroke={C.green} strokeWidth={14} strokeLinecap="round" style={{ filter: "drop-shadow(0 0 18px #3ddc8488)" }} />
        {ws.slice(0, -1).map((w, i) => (
          <FlechaSvg key={i} x0={X(w)} y0={Y(Lf(w)) - 30} x1={X(ws[i + 1])} y1={Y(Lf(ws[i + 1])) - 30} color="#ffd166" ancho={9} />
        ))}
        {ws.map((w, i) => (
          <circle key={i} cx={X(w)} cy={Y(Lf(w))} r={i === ws.length - 1 ? 30 : 14} fill={i === ws.length - 1 ? "#ffffff" : "#ffd166"} stroke="#070b18" strokeWidth={6} />
        ))}
      </svg>
      <div style={{ position: "absolute", right: 40, top: 40, rotate: "4deg", fontFamily: "Poppins, 'Inter Simbolos'", fontWeight: 900, fontSize: 40, color: "#070b18", background: C.green, border: "6px solid #070b18", borderRadius: 18, padding: "0 18px", boxShadow: "0 10px 0 rgba(0,0,0,0.5)" }}>
        FINAL DEL CURSO
      </div>
      <div style={{ position: "absolute", left: 50, top: 60, display: "flex", flexDirection: "column" }}>
        <Nombre color="#ffffff" size={112}>
          ASÍ APRENDE
        </Nombre>
        <Nombre color="#ffd166" size={112}>
          LA IA
        </Nombre>
      </div>
      <div style={{ position: "absolute", left: 60, top: 330 }}>
        <Respuesta tex={"w - \\eta\\,\\nabla L"} color={C.green} rot={-4} size={96} />
      </div>
      <ChipCurso>CÁLCULO DIFERENCIAL #12 · DESCENSO DE GRADIENTE</ChipCurso>
    </AbsoluteFill>
  );
};

/** Historia de la Computación #1: los engranajes de Anticitera (3D) y la pregunta que da curiosidad. */
export const MiniHistoria01: React.FC = () => (
  <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#120d08" }}>
    <Lienzo cam={{ pos: [3.6, 0.9, 5.4], mira: [1.4, 0.0, 0], fov: 30 }} fondo="#0b0805" ambiente={0.55} luz={{ pos: [6, 4, 6], intensidad: 3.4, color: "#ffd9a0" }}>
      <Anticitera s={2.3} caja="#1d140c" luna={false} />
    </Lienzo>
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, #070b18f5 0%, #070b18d0 34%, #070b1800 56%)" }} />
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 78% 45%, #ffb02033, transparent 45%)" }} />
    <div style={{ position: "absolute", left: 50, top: 70, display: "flex", flexDirection: "column" }}>
      <Nombre color="#ffffff" size={84}>
        ¿UNA
      </Nombre>
      <Nombre color="#ffffff" size={84}>
        COMPUTADORA
      </Nombre>
      <Nombre color="#d9a45b" size={84}>
        DE HACE
      </Nombre>
      <Nombre color="#d9a45b" size={84}>
        2,000 AÑOS?
      </Nombre>
    </div>
    <div
      style={{
        position: "absolute",
        right: 46,
        top: 40,
        rotate: "5deg",
        fontFamily: "Poppins, 'Inter Simbolos'",
        fontWeight: 900,
        fontSize: 44,
        color: "#070b18",
        background: "#ffd166",
        border: "6px solid #070b18",
        borderRadius: 18,
        padding: "0 20px",
        boxShadow: "0 10px 0 rgba(0,0,0,0.5)",
      }}
    >
      ¡EXISTE!
    </div>
    <div style={{ position: "absolute", left: 50, bottom: 26 }}>
      <div style={{ fontFamily: "Poppins, 'Inter Simbolos'", fontWeight: 800, fontSize: 30, color: "#070b18", background: "#d9a45b", borderRadius: 14, padding: "4px 22px" }}>
        HISTORIA DE LA COMPUTACIÓN #1
      </div>
    </div>
  </AbsoluteFill>
);

/** Historia de la Computación #2: el tablero chino de varillas (3D) y la eliminación "antes de Gauss". */
export const MiniHistoria02: React.FC = () => (
  <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#0b0805" }}>
    <Lienzo cam={{ pos: [-1.6, 3.4, 3.0], mira: [-0.5, 0, 0.1], fov: 34 }} fondo="#0b0805" ambiente={0.6} luz={{ pos: [3, 6, 2], intensidad: 3, color: "#ffe2b0" }}>
      <TableroChino s={20} columnas={[[3, 2, 1, 39], [2, 3, 1, 34], [1, 2, 3, 26]]} />
    </Lienzo>
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, #070b18f5 0%, #070b18d8 38%, #070b1800 62%)" }} />
    <div style={{ position: "absolute", left: 50, top: 80, display: "flex", flexDirection: "column" }}>
      <Nombre color="#ffffff" size={108}>
        GAUSS
      </Nombre>
      <Nombre color="#ffffff" size={108}>
        LLEGÓ
      </Nombre>
      <Nombre color="#d9a45b" size={108}>
        TARDE
      </Nombre>
    </div>
    <div
      style={{
        position: "absolute",
        left: 60,
        top: 470,
        rotate: "-4deg",
        fontFamily: "Poppins, 'Inter Simbolos'",
        fontWeight: 900,
        fontSize: 44,
        color: "#ffffff",
        background: "#c8402e",
        border: "6px solid #070b18",
        borderRadius: 18,
        padding: "0 22px",
        boxShadow: "0 10px 0 rgba(0,0,0,0.5)",
        whiteSpace: "nowrap",
      }}
    >
      por 1,800 años
    </div>
    <div style={{ position: "absolute", left: 50, bottom: 26 }}>
      <div style={{ fontFamily: "Poppins, 'Inter Simbolos'", fontWeight: 800, fontSize: 30, color: "#070b18", background: "#d9a45b", borderRadius: 14, padding: "4px 22px" }}>
        HISTORIA DE LA COMPUTACIÓN #2
      </div>
    </div>
  </AbsoluteFill>
);

/** Historia de la Computación #3: las ruedas del motor de diferencias de Babbage (3D) y la pregunta. */
export const MiniHistoria03: React.FC = () => (
  <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#0b0805" }}>
    <Lienzo cam={{ pos: [2.6, 0.9, 3.4], mira: [0.5, 0.2, 0], fov: 32 }} fondo="#0b0805" ambiente={0.6} luz={{ pos: [4, 5, 5], intensidad: 3.2, color: "#ffe2b0" }}>
      <MotorDiferencias pasos={[[113, 18, 2], [131, 20, 2]]} k={0} s={0.6} />
    </Lienzo>
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, #070b18f5 0%, #070b18d5 36%, #070b1800 60%)" }} />
    <div style={{ position: "absolute", left: 50, top: 90, display: "flex", flexDirection: "column" }}>
      <Nombre color="#ffffff" size={92}>
        ¿FUNCIONABA?
      </Nombre>
    </div>
    <div
      style={{
        position: "absolute",
        left: 56,
        top: 240,
        rotate: "-4deg",
        fontFamily: "Poppins, 'Inter Simbolos'",
        fontWeight: 900,
        fontSize: 40,
        lineHeight: 1.15,
        color: "#070b18",
        background: "#ffd166",
        border: "6px solid #070b18",
        borderRadius: 18,
        padding: "8px 22px",
        boxShadow: "0 10px 0 rgba(0,0,0,0.5)",
      }}
    >
      la armaron casi
      <br />
      150 años después
    </div>
    <div style={{ position: "absolute", left: 50, bottom: 26 }}>
      <div style={{ fontFamily: "Poppins, 'Inter Simbolos'", fontWeight: 800, fontSize: 30, color: "#070b18", background: "#d9a45b", borderRadius: 14, padding: "4px 22px" }}>
        HISTORIA DE LA COMPUTACIÓN #3
      </div>
    </div>
  </AbsoluteFill>
);

/** Historia de la Computación #4: el circuito de Shannon con el foco encendido y "1 + 1 = 10". */
export const MiniHistoria04: React.FC = () => (
  <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#0b0805" }}>
    <Lienzo cam={{ pos: [3.4, 3.0, 3.0], mira: [1.3, 0.2, -0.2], fov: 34 }} fondo="#0b0805" ambiente={0.45} luz={{ pos: [3, 6, 2], intensidad: 2.2 }}>
      <CircuitoShannon modo="paralelo" a={1} b={1} />
    </Lienzo>
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 63% 52%, #ffd16677 0%, #ffb02033 14%, transparent 34%)" }} />
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, #070b18f5 0%, #070b18d5 40%, #070b1800 64%)" }} />
    <div style={{ position: "absolute", left: 50, top: 90 }}>
      <div style={{ fontFamily: "Poppins, 'Inter Simbolos'", fontWeight: 900, fontSize: 150, lineHeight: 1, color: "#ffffff", letterSpacing: -4, textShadow: "0 10px 0 rgba(0,0,0,0.55)" }}>
        1 + 1
      </div>
      <div style={{ fontFamily: "Poppins, 'Inter Simbolos'", fontWeight: 900, fontSize: 170, lineHeight: 1, color: "#ffd166", letterSpacing: -4, textShadow: "0 0 40px #ffb02088, 0 10px 0 rgba(0,0,0,0.55)" }}>
        = 10
      </div>
    </div>
    <div
      style={{
        position: "absolute",
        left: 60,
        top: 470,
        rotate: "-4deg",
        fontFamily: "Poppins, 'Inter Simbolos'",
        fontWeight: 900,
        fontSize: 42,
        color: "#ffffff",
        background: "#c8402e",
        border: "6px solid #070b18",
        borderRadius: 18,
        padding: "0 22px",
        boxShadow: "0 10px 0 rgba(0,0,0,0.5)",
        whiteSpace: "nowrap",
      }}
    >
      y no es un error
    </div>
    <div style={{ position: "absolute", left: 50, bottom: 26 }}>
      <div style={{ fontFamily: "Poppins, 'Inter Simbolos'", fontWeight: 800, fontSize: 30, color: "#070b18", background: "#d9a45b", borderRadius: 14, padding: "4px 22px" }}>
        HISTORIA DE LA COMPUTACIÓN #4
      </div>
    </div>
  </AbsoluteFill>
);

/** Historia de la Computación #5: la sala de ENIAC (3D) y "27 TONELADAS". */
export const MiniHistoria05: React.FC = () => (
  <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#15110c" }}>
    <Lienzo cam={{ pos: [1.2, 1.7, 3.6], mira: [-0.6, 1.4, -3.0], fov: 52 }} fondo="#15110c" ambiente={0.55} luz={{ pos: [2, 6, 4], intensidad: 1.8, color: "#ffe2b0" }}>
      <SalaENIAC>
        <Humanoide pose={{ ...SENALA_FRENTE, pos: [-0.8, 0.925, -2.6], rotY: Math.PI }} aspecto={{ piel: "#e8c1a0", torso: "#3d5a80", brazos: "#3d5a80", cuello: "#f1f1f1", pantalon: "#2b2d42", zapatos: "#1b1b1b", cabello: "#3b2a22", peinado: "chongo" }} />
      </SalaENIAC>
    </Lienzo>
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, #070b18f2 0%, #070b18c8 38%, #070b1800 62%)" }} />
    <div style={{ position: "absolute", left: 50, top: 80 }}>
      <div style={{ fontFamily: "Poppins, 'Inter Simbolos'", fontWeight: 900, fontSize: 190, lineHeight: 0.95, color: "#ffd166", letterSpacing: -6, textShadow: "0 0 40px #ff8a1e66, 0 10px 0 rgba(0,0,0,0.55)" }}>
        27
      </div>
      <Nombre color="#ffffff" size={92}>
        TONELADAS
      </Nombre>
    </div>
    <div
      style={{
        position: "absolute",
        left: 60,
        top: 430,
        rotate: "-4deg",
        fontFamily: "Poppins, 'Inter Simbolos'",
        fontWeight: 900,
        fontSize: 42,
        color: "#ffffff",
        background: "#3d6cff",
        border: "6px solid #070b18",
        borderRadius: 18,
        padding: "0 22px",
        boxShadow: "0 10px 0 rgba(0,0,0,0.5)",
        whiteSpace: "nowrap",
      }}
    >
      y tu celular le gana
    </div>
    <div style={{ position: "absolute", left: 50, bottom: 26 }}>
      <div style={{ fontFamily: "Poppins, 'Inter Simbolos'", fontWeight: 800, fontSize: 30, color: "#070b18", background: "#d9a45b", borderRadius: 14, padding: "4px 22px" }}>
        HISTORIA DE LA COMPUTACIÓN #5
      </div>
    </div>
  </AbsoluteFill>
);

// Historia #6: Margaret Hamilton junto a su código impreso del Apollo (maniquí sin rostro).
export const MiniHistoria06: React.FC = () => (
  <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#141821" }}>
    <Lienzo cam={{ pos: [0.2, 1.2, 3.5], mira: [0.0, 0.92, 0], fov: 40 }} fondo="#141821" ambiente={0.6} luz={{ pos: [3, 5, 4], intensidad: 2.3, color: "#fff0d0" }}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial color="#3a3f4a" roughness={0.9} />
      </mesh>
      <Humanoide pose={{ ...DE_PIE, pos: [0.95, 0.925 * 0.97, 0], rotY: -0.35 }} aspecto={{ piel: "#f0cfb3", torso: "#5a4a3a", brazos: "#5a4a3a", cuello: "#f1f1f1", pantalon: "#3a3a3a", zapatos: "#1b1b1b", cabello: "#4a2f1f", peinado: "chongo", lentes: true }} />
      <PilaListados alto={1.68} p={1} pos={[1.75, 0, 0]} />
    </Lienzo>
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, #070b18f5 0%, #070b18d0 40%, #070b1800 62%)" }} />
    <div style={{ position: "absolute", left: 50, top: 90 }}>
      <Nombre color="#ffffff" size={120}>
        TODO ESTO
      </Nombre>
      <div style={{ fontFamily: "Poppins, 'Inter Simbolos'", fontWeight: 900, fontSize: 150, lineHeight: 0.95, color: "#ffd166", letterSpacing: -5, textShadow: "0 0 40px #ff8a1e66, 0 10px 0 rgba(0,0,0,0.55)" }}>
        ES CÓDIGO
      </div>
    </div>
    <div
      style={{
        position: "absolute",
        left: 60,
        top: 420,
        rotate: "-4deg",
        fontFamily: "Poppins, 'Inter Simbolos'",
        fontWeight: 900,
        fontSize: 42,
        color: "#ffffff",
        background: "#3d6cff",
        border: "6px solid #070b18",
        borderRadius: 18,
        padding: "0 22px",
        boxShadow: "0 10px 0 rgba(0,0,0,0.5)",
        whiteSpace: "nowrap",
      }}
    >
      y llevó al Apollo 11 a la Luna
    </div>
    <div style={{ position: "absolute", left: 50, bottom: 26 }}>
      <div style={{ fontFamily: "Poppins, 'Inter Simbolos'", fontWeight: 800, fontSize: 30, color: "#070b18", background: "#d9a45b", borderRadius: 14, padding: "4px 22px" }}>
        HISTORIA DE LA COMPUTACIÓN #6
      </div>
    </div>
  </AbsoluteFill>
);

// Historia #7: el teletipo de 1969 y el primer mensaje de internet, «LO».
export const MiniHistoria07: React.FC = () => (
  <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#15110c" }}>
    <Img src={staticFile("historia/h07/teletipo.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", scale: "1.15", translate: "60px 20px" }} />
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, #070b18f2 0%, #070b18cc 42%, #070b1833 75%)" }} />
    <div style={{ position: "absolute", left: 60, top: 40, display: "flex", gap: 22 }}>
      {["L", "O"].map((l) => (
        <div key={l} style={{ width: 230, height: 290, borderRadius: 22, background: "#f1e6cc", border: "8px solid #070b18", boxShadow: "0 16px 0 rgba(0,0,0,0.5), 0 0 60px #ffd16655", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'JetBrains Mono', monospace", fontWeight: 900, fontSize: 230, color: "#2b1d0e" }}>
          {l}
        </div>
      ))}
    </div>
    <div style={{ position: "absolute", left: 60, top: 370 }}>
      <Nombre color="#ffd166" size={84}>
        1969
      </Nombre>
    </div>
    <div
      style={{
        position: "absolute",
        left: 60,
        top: 480,
        rotate: "-4deg",
        fontFamily: "Poppins, 'Inter Simbolos'",
        fontWeight: 900,
        fontSize: 42,
        color: "#ffffff",
        background: "#ff5d5d",
        border: "6px solid #070b18",
        borderRadius: 18,
        padding: "0 22px",
        boxShadow: "0 10px 0 rgba(0,0,0,0.5)",
        whiteSpace: "nowrap",
      }}
    >
      …y el sistema se cayó
    </div>
    <div style={{ position: "absolute", left: 50, bottom: 26 }}>
      <div style={{ fontFamily: "Poppins, 'Inter Simbolos'", fontWeight: 800, fontSize: 30, color: "#070b18", background: "#d9a45b", borderRadius: 14, padding: "4px 22px" }}>
        HISTORIA DE LA COMPUTACIÓN #7
      </div>
    </div>
    <div style={{ position: "absolute", right: 14, bottom: 10, fontFamily: "monospace", fontSize: 14, color: "#ffffffaa" }}>Ilustración generada con IA</div>
  </AbsoluteFill>
);

// ── Historia #7: alternativas más llamativas (Internet) ──

/** Globo de red en SVG: puntos sobre una esfera (Fibonacci), arcos brillantes y paquetes. */
const GloboRed: React.FC<{ r?: number; rotY?: number; color?: string; arco?: string; n?: number }> = ({ r = 300, rotY = 0.6, color = "#3d9bff", arco = "#ffd166", n = 900 }) => {
  const pts: { x: number; y: number; z: number }[] = [];
  const inc = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const a = i * inc + rotY;
    pts.push({ x: Math.cos(a) * rad, y, z: Math.sin(a) * rad });
  }
  const tilt = -0.35;
  const P = (p: { x: number; y: number; z: number }) => {
    const y = p.y * Math.cos(tilt) - p.z * Math.sin(tilt);
    const z = p.y * Math.sin(tilt) + p.z * Math.cos(tilt);
    return { x: p.x * r, y: -y * r, z };
  };
  const pr = pts.map(P);
  // nodos repartidos por la cara visible: una rejilla de direcciones, el punto más cercano a cada una
  const dirs: [number, number][] = [[-0.6, -0.5], [0.1, -0.7], [0.65, -0.35], [-0.75, 0.1], [-0.15, -0.1], [0.5, 0.2], [-0.45, 0.6], [0.2, 0.65], [0.75, 0.55]];
  const nodos = dirs.map(([dx, dy]) => pr.reduce((m, p) => (p.z > 0.2 && Math.hypot(p.x / r - dx, p.y / r - dy) < Math.hypot(m.x / r - dx, m.y / r - dy) ? p : m), pr.find((p) => p.z > 0.5)!));
  const arcos: [number, number][] = [[0, 4], [4, 2], [1, 5], [3, 4], [4, 7], [5, 8], [6, 7], [3, 6], [2, 5], [0, 1], [4, 5], [7, 8]];
  return (
    <svg width={r * 2.6} height={r * 2.6} viewBox={`${-r * 1.3} ${-r * 1.3} ${r * 2.6} ${r * 2.6}`} style={{ overflow: "visible" }}>
      <defs>
        <radialGradient id="globoFondo" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#173a7a" />
          <stop offset="70%" stopColor="#0a1530" />
          <stop offset="100%" stopColor="#050a18" />
        </radialGradient>
        <filter id="brilloRed" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <circle r={r * 1.18} fill={`${color}22`} />
      <circle r={r} fill="url(#globoFondo)" stroke={`${color}aa`} strokeWidth={3} />
      {pr.map((p, i) => (p.z > 0 ? <circle key={i} cx={p.x} cy={p.y} r={1.2 + p.z * 2.4} fill={color} opacity={0.25 + p.z * 0.75} /> : null))}
      <g filter="url(#brilloRed)">
        {arcos.map(([a, b], k) => {
          const A = nodos[a];
          const B = nodos[b];
          const mx = (A.x + B.x) / 2;
          const my = (A.y + B.y) / 2;
          const d = Math.hypot(mx, my) || 1;
          const lift = 0.35 * Math.hypot(A.x - B.x, A.y - B.y);
          const cx = mx + (mx / d) * lift;
          const cy = my + (my / d) * lift - lift * 0.3;
          return <path key={k} d={`M ${A.x} ${A.y} Q ${cx} ${cy} ${B.x} ${B.y}`} stroke={arco} strokeWidth={4} fill="none" opacity={0.9} />;
        })}
        {nodos.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={9} fill="#ffffff" stroke={arco} strokeWidth={4} />
        ))}
      </g>
    </svg>
  );
};

const ChipSerie7: React.FC = () => (
  <div style={{ position: "absolute", left: 50, bottom: 26 }}>
    <div style={{ fontFamily: "Poppins, 'Inter Simbolos'", fontWeight: 800, fontSize: 30, color: "#070b18", background: "#d9a45b", borderRadius: 14, padding: "4px 22px" }}>HISTORIA DE LA COMPUTACIÓN #7</div>
  </div>
);

const Etiqueta: React.FC<{ children: React.ReactNode; bg: string; top: number; left?: number; rot?: number; size?: number }> = ({ children, bg, top, left = 60, rot = -4, size = 44 }) => (
  <div style={{ position: "absolute", left, top, rotate: `${rot}deg`, fontFamily: "Poppins, 'Inter Simbolos'", fontWeight: 900, fontSize: size, color: "#ffffff", background: bg, border: "6px solid #070b18", borderRadius: 18, padding: "0 22px", boxShadow: "0 10px 0 rgba(0,0,0,0.5)", whiteSpace: "nowrap" }}>
    {children}
  </div>
);

/** A · «2 LETRAS» sobre el planeta conectado. */
export const MiniHistoria07A: React.FC = () => (
  <AbsoluteFill style={{ overflow: "hidden", background: "radial-gradient(circle at 75% 50%, #0d2a5e 0%, #070b18 60%)" }}>
    <div style={{ position: "absolute", right: -170, top: -40 }}>
      <GloboRed r={330} />
    </div>
    <div style={{ position: "absolute", left: 60, top: 60 }}>
      <Nombre color="#ffffff" size={96}>
        EMPEZÓ CON
      </Nombre>
      <div style={{ fontFamily: "Poppins, 'Inter Simbolos'", fontWeight: 900, fontSize: 190, lineHeight: 0.95, color: "#ffd166", letterSpacing: -6, textShadow: "0 0 50px #ff8a1e88, 0 10px 0 rgba(0,0,0,0.55)" }}>2 LETRAS</div>
    </div>
    <Etiqueta bg="#3d6cff" top={420}>
      y hoy conecta al planeta
    </Etiqueta>
    <ChipSerie7 />
  </AbsoluteFill>
);

/** B · 1969 «LO» contra hoy: el teletipo frente al celular saturado. */
export const MiniHistoria07B: React.FC = () => {
  const burbujas = ["📷", "💬", "❤️", "🎮", "📍", "🎵", "✉️", "📹", "🛒", "💬", "❤️", "📷"];
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#070b18" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 640, height: 720, overflow: "hidden" }}>
        <Img src={staticFile("historia/h07/teletipo.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "sepia(0.6) brightness(0.55)" }} />
      </div>
      <div style={{ position: "absolute", left: 640, top: 0, width: 640, height: 720, background: "radial-gradient(circle at 50% 50%, #1d4ed8 0%, #0a1a4a 55%, #070b18 100%)" }} />
      {/* celular con notificaciones */}
      <div style={{ position: "absolute", left: 830, top: 175, width: 260, height: 470, borderRadius: 40, border: "10px solid #e8ecf5", background: "#0b1020", boxShadow: "0 0 80px #3d9bff99" }} />
      {burbujas.map((e, i) => {
        const a = (i / burbujas.length) * Math.PI * 2;
        const x = 960 + Math.cos(a) * 235;
        const y = 410 + Math.sin(a) * 245;
        return (
          <div key={i} style={{ position: "absolute", left: x - 42, top: y - 42, width: 84, height: 84, borderRadius: 42, background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 46, boxShadow: "0 8px 0 rgba(0,0,0,0.4)", border: "4px solid #070b18" }}>
            {e}
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 850, top: 200, width: 220, display: "flex", flexDirection: "column", gap: 14 }}>
        {[150, 110, 170, 90, 140, 120].map((w, i) => (
          <div key={i} style={{ alignSelf: i % 2 ? "flex-end" : "flex-start", width: w, height: 34, borderRadius: 17, background: i % 2 ? "#3d9bff" : "#2a3352" }} />
        ))}
      </div>
      <div style={{ position: "absolute", left: 1040, top: 120, minWidth: 110, height: 70, borderRadius: 35, background: "#ff5d5d", border: "6px solid #070b18", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Poppins", fontWeight: 900, fontSize: 40, color: "#fff", padding: "0 14px" }}>+999</div>
      {/* lado 1969 */}
      <div style={{ position: "absolute", left: 70, top: 150, display: "flex", gap: 18 }}>
        {["L", "O"].map((l) => (
          <div key={l} style={{ width: 200, height: 250, borderRadius: 20, background: "#f1e6cc", border: "8px solid #070b18", boxShadow: "0 14px 0 rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'JetBrains Mono', monospace", fontWeight: 900, fontSize: 200, color: "#2b1d0e" }}>
            {l}
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 60, top: 34 }}>
        <Nombre color="#ffd166" size={100}>
          1969
        </Nombre>
      </div>
      <div style={{ position: "absolute", left: 680, top: 34 }}>
        <Nombre color="#7cc4ff" size={100}>
          HOY
        </Nombre>
      </div>
      <div style={{ position: "absolute", left: 640, top: 360, translate: "-50% -50%", width: 130, height: 130, borderRadius: 65, background: "#ff5d5d", border: "8px solid #070b18", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Poppins", fontWeight: 900, fontSize: 56, color: "#fff", boxShadow: "0 10px 0 rgba(0,0,0,0.5)" }}>VS</div>
      <Etiqueta bg="#ff5d5d" top={455} left={70} size={40}>
        el 1.er mensaje… y se cayó
      </Etiqueta>
      <ChipSerie7 />
      <div style={{ position: "absolute", left: 470, bottom: 8, fontFamily: "monospace", fontSize: 13, color: "#ffffffaa" }}>Ilustración generada con IA</div>
    </AbsoluteFill>
  );
};

/** C · «INTERNET ≠ WEB»: la confusión que casi todos tienen. */
export const MiniHistoria07C: React.FC = () => (
  <AbsoluteFill style={{ overflow: "hidden", background: "radial-gradient(circle at 80% 55%, #0d2a5e 0%, #070b18 62%)" }}>
    <div style={{ position: "absolute", right: -120, top: 60, opacity: 0.95 }}>
      <GloboRed r={270} rotY={2.1} arco="#45ff8a" />
    </div>
    <div style={{ position: "absolute", left: 60, top: 70 }}>
      <Nombre color="#ffffff" size={150}>
        INTERNET
      </Nombre>
      <div style={{ display: "flex", alignItems: "center", gap: 24, marginTop: 10 }}>
        <div style={{ fontFamily: "Poppins", fontWeight: 900, fontSize: 170, lineHeight: 0.9, color: "#ff5d5d", textShadow: "0 0 40px #ff5d5d88, 0 10px 0 rgba(0,0,0,0.55)" }}>≠</div>
        <div style={{ fontFamily: "Poppins, 'Inter Simbolos'", fontWeight: 900, fontSize: 170, lineHeight: 0.9, color: "#45ff8a", letterSpacing: -5, textShadow: "0 0 50px #45ff8a77, 0 10px 0 rgba(0,0,0,0.55)" }}>WEB</div>
      </div>
    </div>
    <Etiqueta bg="#3d6cff" top={470}>
      ¿sabes la diferencia?
    </Etiqueta>
    <ChipSerie7 />
  </AbsoluteFill>
);

/** D · fusión de B y C: Internet (1969, el teletipo y «LO») ≠ la Web (1991, la red neón). */
export const MiniHistoria07D: React.FC = () => (
  <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#070b18" }}>
    {/* mitad izquierda: 1969 */}
    <div style={{ position: "absolute", left: 0, top: 0, width: 640, height: 720, overflow: "hidden" }}>
      <Img src={staticFile("historia/h07/teletipo.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "sepia(0.65) brightness(0.5)" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #070b1800 40%, #070b18cc 100%)" }} />
    </div>
    {/* mitad derecha: la Web, moderna: degradado, rejilla neón, ventana de navegador de vidrio y el globo */}
    <div style={{ position: "absolute", left: 640, top: 0, width: 640, height: 720, overflow: "hidden", background: "radial-gradient(circle at 70% 35%, #5b2bd6 0%, #1d1460 38%, #0a0f2e 70%, #070b18 100%)" }}>
      {/* rejilla en perspectiva */}
      <div style={{ position: "absolute", left: -320, right: -320, bottom: -40, height: 330, transform: "perspective(420px) rotateX(62deg)", transformOrigin: "50% 100%", backgroundImage: "linear-gradient(#3dd6ff66 2px, transparent 2px), linear-gradient(90deg, #3dd6ff66 2px, transparent 2px)", backgroundSize: "60px 60px", maskImage: "linear-gradient(0deg, #000 30%, transparent 100%)" }} />
      {/* halo */}
      <div style={{ position: "absolute", left: 210, top: 200, width: 520, height: 520, borderRadius: 260, background: "radial-gradient(circle, #3dd6ff55 0%, #3dd6ff00 65%)" }} />
      {/* ventana de navegador de vidrio */}
      <div style={{ position: "absolute", left: 120, top: 215, width: 470, height: 300, borderRadius: 26, background: "linear-gradient(135deg, #ffffff30, #ffffff0c)", border: "2px solid #ffffff66", boxShadow: "0 30px 60px #0009, inset 0 1px 0 #ffffff88", backdropFilter: "blur(6px)", rotate: "-6deg" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 18px" }}>
          {["#ff5d5d", "#ffd166", "#45ff8a"].map((c) => (
            <span key={c} style={{ width: 16, height: 16, borderRadius: 8, background: c, display: "inline-block" }} />
          ))}
          <div style={{ marginLeft: 10, flex: 1, height: 34, borderRadius: 17, background: "#0b1020aa", border: "1px solid #ffffff44", display: "flex", alignItems: "center", padding: "0 14px", fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: 20, color: "#bfeeff" }}>🔒 https://www</div>
        </div>
      </div>
      {/* globo encima, más chico */}
      <div style={{ position: "absolute", left: 175, top: 215 }}>
        <GloboRed r={200} rotY={2.1} arco="#3dd6ff" color="#7cf5c4" />
      </div>
      {/* chips flotantes */}
      {[
        ["</>", 92, 455, "#c084fc", -8],
        ["🔗 link", 470, 600, "#3dd6ff", 6],
        ["HTTP", 500, 235, "#45ff8a", 8],
      ].map(([t, x, y, c, r]) => (
        <div key={t as string} style={{ position: "absolute", left: x as number, top: y as number, rotate: `${r}deg`, fontFamily: "'JetBrains Mono', monospace", fontWeight: 900, fontSize: 30, color: "#ffffff", background: `${c}33`, border: `3px solid ${c}`, borderRadius: 16, padding: "4px 16px", boxShadow: `0 0 24px ${c}88` }}>
          {t}
        </div>
      ))}
      {/* cursor */}
      <svg width={70} height={80} viewBox="0 0 24 28" style={{ position: "absolute", left: 420, top: 470, filter: "drop-shadow(0 6px 4px #0008)" }}>
        <path d="M 2 2 L 2 22 L 8 16 L 12 26 L 16 24 L 12 15 L 20 15 Z" fill="#ffffff" stroke="#070b18" strokeWidth={1.6} strokeLinejoin="round" />
      </svg>
    </div>
    {/* línea divisoria marcada: borde oscuro + núcleo brillante (sepia arriba → cian abajo) */}
    <div style={{ position: "absolute", left: 640, top: 0, translate: "-50% 0", width: 34, height: 720, background: "#070b18", boxShadow: "0 0 30px #000" }} />
    <div style={{ position: "absolute", left: 640, top: 0, translate: "-50% 0", width: 16, height: 720, background: "linear-gradient(180deg, #ffd166 0%, #ff5d5d 50%, #3dd6ff 100%)", boxShadow: "0 0 24px #ff5d5daa, 0 0 50px #3dd6ff66" }} />
    {/* títulos */}
    <div style={{ position: "absolute", left: 40, top: 40 }}>
      <Nombre color="#ffffff" size={112}>
        INTERNET
      </Nombre>
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 900, fontSize: 44, color: "#ffd166", marginTop: 8, textShadow: "0 4px 0 #000" }}>1969</div>
    </div>
    <div style={{ position: "absolute", left: 770, top: 34 }}>
      <div style={{ fontFamily: "Poppins, 'Inter Simbolos'", fontWeight: 900, fontSize: 160, lineHeight: 0.9, letterSpacing: -4, color: "transparent", backgroundImage: "linear-gradient(100deg, #3dd6ff 0%, #45ff8a 45%, #c084fc 100%)", WebkitBackgroundClip: "text", backgroundClip: "text", filter: "drop-shadow(0 8px 0 #070b18) drop-shadow(0 0 26px #3dd6ffaa)" }}>WEB</div>
      <div style={{ display: "inline-block", fontFamily: "'JetBrains Mono', monospace", fontWeight: 900, fontSize: 36, color: "#070b18", background: "linear-gradient(90deg, #3dd6ff, #45ff8a)", borderRadius: 12, padding: "0 14px", marginTop: 10, boxShadow: "0 0 24px #3dd6ff88" }}>1991</div>
    </div>
    {/* teclas LO */}
    <div style={{ position: "absolute", left: 70, top: 270, display: "flex", gap: 16 }}>
      {["L", "O"].map((l) => (
        <div key={l} style={{ width: 170, height: 210, borderRadius: 18, background: "#f1e6cc", border: "8px solid #070b18", boxShadow: "0 12px 0 rgba(0,0,0,0.5), 0 0 40px #ffd16644", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'JetBrains Mono', monospace", fontWeight: 900, fontSize: 170, color: "#2b1d0e" }}>
          {l}
        </div>
      ))}
    </div>
    {/* el ≠ al centro */}
    <div style={{ position: "absolute", left: 640, top: 330, translate: "-50% -50%", width: 170, height: 170, borderRadius: 85, background: "#ff5d5d", border: "10px solid #070b18", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Poppins", fontWeight: 900, fontSize: 130, lineHeight: 1, color: "#fff", boxShadow: "0 12px 0 rgba(0,0,0,0.5), 0 0 60px #ff5d5d88", paddingBottom: 12 }}>≠</div>
    <ChipSerie7 />
    <div style={{ position: "absolute", left: 400, bottom: 4, fontFamily: "monospace", fontSize: 13, color: "#ffffffaa" }}>Ilustración generada con IA</div>
  </AbsoluteFill>
);

/** Red neuronal en SVG con brillo neón (miniatura del #8). */
const RedNeon: React.FC<{ capas: number[]; w: number; h: number }> = ({ capas, w, h }) => {
  const pts = capas.map((n, c) => Array.from({ length: n }).map((_, i) => [40 + (c / (capas.length - 1)) * (w - 80), h / 2 + (i - (n - 1) / 2) * (h / (Math.max(...capas) + 0.5))]));
  const col = ["#3dd6ff", "#c084fc", "#ffd166", "#c084fc", "#45ff8a"];
  return (
    <svg width={w} height={h} style={{ filter: "drop-shadow(0 0 10px #3dd6ffaa)" }}>
      {pts.slice(0, -1).flatMap((capa, c) => capa.flatMap((a, i) => pts[c + 1].map((b, j) => <line key={`${c}-${i}-${j}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={col[c]} strokeOpacity={(i + j) % 3 === 0 ? 0.85 : 0.25} strokeWidth={(i + j) % 3 === 0 ? 3 : 1.5} />)))}
      {pts.flatMap((capa, c) => capa.map(([x, y], i) => <circle key={`n${c}-${i}`} cx={x} cy={y} r={15} fill="#0b1020" stroke={col[c]} strokeWidth={5} />))}
    </svg>
  );
};

/** Historia #8: «IA DE 1958» · el Perceptrón en sepia contra la red neón de hoy. */
export const MiniHistoria08: React.FC = () => (
  <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#070b18" }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 640, height: 720, overflow: "hidden" }}>
      <Img src={staticFile("historia/h08/rosenblatt.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "35% 50%", filter: "sepia(0.7) brightness(0.55)" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, #070b1800 55%, #070b18 100%), linear-gradient(180deg, #070b1800 45%, #070b18dd 100%)" }} />
    </div>
    <div style={{ position: "absolute", left: 560, top: 0, width: 720, height: 720, background: "radial-gradient(circle at 60% 55%, #5b2bd6aa 0%, #1d146066 40%, #070b1800 75%)" }} />
    <div style={{ position: "absolute", left: 640, top: 250 }}>
      <RedNeon capas={[4, 6, 6, 6, 3]} w={600} h={430} />
    </div>
    <div style={{ position: "absolute", left: 56, top: 40, display: "flex", alignItems: "baseline", gap: 30 }}>
      <div style={{ fontFamily: "Poppins, 'Inter Simbolos'", fontWeight: 900, fontSize: 250, lineHeight: 0.9, color: "#ffffff", textShadow: "0 10px 0 #000a, 0 0 40px #3dd6ff88", WebkitTextStroke: "4px #070b18" }}>IA</div>
      <div style={{ fontFamily: "Poppins, 'Inter Simbolos'", fontWeight: 900, fontSize: 150, lineHeight: 0.9, color: "#ffd166", textShadow: "0 10px 0 #000a", WebkitTextStroke: "4px #070b18" }}>DE 1958</div>
    </div>
    <div style={{ position: "absolute", left: 60, top: 300, rotate: "-4deg", fontFamily: "Poppins, 'Inter Simbolos'", fontWeight: 900, fontSize: 44, color: "#ffffff", background: "#ff5d5d", border: "6px solid #070b18", borderRadius: 18, padding: "0 22px", boxShadow: "0 10px 0 rgba(0,0,0,0.5)" }}>¿por qué tardó tanto?</div>
    <div style={{ position: "absolute", left: 24, bottom: 92, fontFamily: "'JetBrains Mono', monospace", fontSize: 18, color: "#fff", background: "#000a", padding: "2px 10px", borderRadius: 6 }}>Ilustración generada con IA</div>
    <div style={{ position: "absolute", left: 50, bottom: 26 }}>
      <div style={{ fontFamily: "Poppins, 'Inter Simbolos'", fontWeight: 800, fontSize: 30, color: "#070b18", background: "#d9a45b", borderRadius: 14, padding: "4px 22px" }}>HISTORIA DE LA COMPUTACIÓN #8 · FINAL</div>
    </div>
  </AbsoluteFill>
);

const P8 = "Poppins, 'Inter Simbolos'";
const M8 = "'JetBrains Mono', monospace";
const Rotulo8: React.FC<{ children: React.ReactNode; left?: number; right?: number; bottom?: number }> = ({ children, left, right, bottom = 92 }) => (
  <div style={{ position: "absolute", left, right, bottom, fontFamily: M8, fontSize: 18, color: "#fff", background: "#000a", padding: "2px 10px", borderRadius: 6 }}>{children}</div>
);
const ChipSerie8: React.FC = () => (
  <div style={{ position: "absolute", left: 50, bottom: 26, fontFamily: P8, fontWeight: 800, fontSize: 30, color: "#070b18", background: "#d9a45b", borderRadius: 14, padding: "4px 22px" }}>HISTORIA DE LA COMPUTACIÓN #8 · FINAL</div>
);

/** A · «LO PROMETIERON EN 1958»: el recorte de periódico contra la burbuja de chat de hoy. */
export const MiniHistoria08A: React.FC = () => (
  <AbsoluteFill style={{ overflow: "hidden", background: "radial-gradient(circle at 78% 55%, #2b1a6e 0%, #0b0f2a 45%, #070b18 80%)" }}>
    <div style={{ position: "absolute", left: 60, top: 40, fontFamily: P8, fontWeight: 900, fontSize: 112, lineHeight: 0.95, color: "#fff", textShadow: "0 8px 0 #000a", WebkitTextStroke: "3px #070b18" }}>
      LO PROMETIERON
      <br />
      EN <span style={{ color: "#ffd166" }}>1958</span>
    </div>
    {/* recorte de periódico */}
    <div style={{ position: "absolute", left: 70, top: 300, width: 560, padding: "20px 26px", background: "#efe2c2", rotate: "-5deg", boxShadow: "0 24px 50px #000c", clipPath: "polygon(0 3%, 4% 0, 30% 2%, 60% 0, 100% 2%, 98% 40%, 100% 100%, 70% 98%, 35% 100%, 0 97%)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: M8, fontSize: 18, color: "#3b2a14" }}>
        <span>1958</span>
        <span>NUEVA YORK</span>
      </div>
      <div style={{ height: 3, background: "#3b2a14", margin: "6px 0 10px" }} />
      <div style={{ fontFamily: "serif", fontWeight: 700, fontSize: 34, lineHeight: 1.1, color: "#1d1407" }}>Una máquina que podrá…</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 12 }}>
        {["CAMINAR", "HABLAR", "VER", "ESCRIBIR"].map((p, i) => (
          <span key={p} style={{ fontFamily: P8, fontWeight: 900, fontSize: 30, color: "#1d3f9a", border: "4px solid #1d3f9a", borderRadius: 8, padding: "0 10px", rotate: `${i % 2 ? 2 : -2}deg` }}>{p}</span>
        ))}
      </div>
    </div>
    {/* flecha */}
    <div style={{ position: "absolute", left: 640, top: 390, fontFamily: P8, fontWeight: 900, fontSize: 110, color: "#ffd166", textShadow: "0 0 30px #ffd16688" }}>→</div>
    {/* teléfono con chat */}
    <div style={{ position: "absolute", left: 800, top: 200, width: 380, height: 460, borderRadius: 48, background: "#0b1020", border: "8px solid #c084fc", boxShadow: "0 0 60px #c084fc88, 0 30px 60px #000c", rotate: "5deg", padding: "50px 22px" }}>
      <div style={{ marginLeft: "auto", width: "fit-content", maxWidth: 260, background: "#3b5bdb", color: "#fff", fontFamily: P8, fontWeight: 700, fontSize: 26, padding: "10px 16px", borderRadius: "20px 20px 4px 20px" }}>¿Me explicas la IA?</div>
      <div style={{ marginTop: 16, width: 280, background: "#1f2a48", color: "#fff", fontFamily: P8, fontWeight: 700, fontSize: 26, padding: "10px 16px", borderRadius: "20px 20px 20px 4px", border: "2px solid #45ff8a" }}>¡Claro! Todo empezó en 1958…</div>
      <div style={{ marginTop: 16, width: 120, background: "#1f2a48", color: "#45ff8a", fontFamily: P8, fontWeight: 900, fontSize: 34, padding: "0 16px", borderRadius: 20 }}>• • •</div>
    </div>
    <ChipSerie8 />
  </AbsoluteFill>
);

/** B · «¿IA NUEVA?» con sello de MITO sobre el ajedrez contra la máquina. */
export const MiniHistoria08B: React.FC = () => (
  <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#070b18" }}>
    <Img src={staticFile("historia/h08/fotograma-ajedrez.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "60% 50%", filter: "brightness(0.8) saturate(1.2)" }} />
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, #070b18f0 0%, #070b18c0 42%, #070b1800 75%)" }} />
    <div style={{ position: "absolute", left: 60, top: 70, fontFamily: P8, fontWeight: 900, fontSize: 170, lineHeight: 0.92, color: "#fff", textShadow: "0 10px 0 #000a", WebkitTextStroke: "4px #070b18" }}>
      ¿IA
      <br />
      <span style={{ color: "#3dd6ff" }}>NUEVA?</span>
    </div>
    <div style={{ position: "absolute", left: 120, top: 400, rotate: "-12deg", fontFamily: P8, fontWeight: 900, fontSize: 96, color: "#ff5d5d", border: "10px solid #ff5d5d", borderRadius: 20, padding: "0 30px", background: "#070b18aa", boxShadow: "0 0 30px #ff5d5d66", letterSpacing: 6 }}>MITO</div>
    <div style={{ position: "absolute", left: 520, top: 440, rotate: "4deg", fontFamily: P8, fontWeight: 900, fontSize: 46, color: "#070b18", background: "#ffd166", border: "6px solid #070b18", borderRadius: 18, padding: "0 22px", boxShadow: "0 10px 0 rgba(0,0,0,0.5)" }}>tiene 70 años</div>
    <Rotulo8 right={24} bottom={26}>Imagen de video generado con IA</Rotulo8>
    <ChipSerie8 />
  </AbsoluteFill>
);

/** C · «DE TARJETAS A LA IA»: la tarjeta perforada de 1890 se convierte en red neuronal. */
export const MiniHistoria08C: React.FC = () => {
  const hoyos = [2, 5, 9, 13, 16, 20, 23, 27, 31, 34, 38, 41, 45, 48, 52, 55, 59, 62, 66, 70];
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#070b18" }}>
      <Img src={staticFile("historia/h08/fotograma-cientifico.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.45) blur(2px)" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #070b18ee 0%, #070b1855 45%, #070b18dd 100%)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 30, textAlign: "center", whiteSpace: "nowrap", fontFamily: P8, fontWeight: 900, fontSize: 104, lineHeight: 1, color: "#fff", textShadow: "0 10px 0 #000a", WebkitTextStroke: "4px #070b18" }}>
        DE <span style={{ color: "#d9a45b" }}>TARJETAS</span> A LA <span style={{ color: "#3dd6ff" }}>IA</span>
      </div>
      {/* tarjeta perforada */}
      <div style={{ position: "absolute", left: 60, top: 250, width: 470, height: 270, background: "#f1e6cc", borderRadius: 10, rotate: "-6deg", boxShadow: "0 24px 50px #000c", clipPath: "polygon(0 14%, 7% 0, 100% 0, 100% 100%, 0 100%)" }}>
        {hoyos.map((h, i) => (
          <div key={i} style={{ position: "absolute", left: 34 + (h % 10) * 42, top: 46 + Math.floor(h / 10) * 28, width: 16, height: 22, background: "#2a1d0e", borderRadius: 3 }} />
        ))}
        <div style={{ position: "absolute", right: 18, bottom: 10, fontFamily: M8, fontWeight: 800, fontSize: 40, color: "#7a5527" }}>1890</div>
      </div>
      <div style={{ position: "absolute", left: 545, top: 330, fontFamily: P8, fontWeight: 900, fontSize: 110, color: "#ffd166", textShadow: "0 0 30px #ffd16699" }}>→</div>
      <div style={{ position: "absolute", left: 690, top: 215, width: 560, height: 420, borderRadius: 30, background: "radial-gradient(circle, #5b2bd655 0%, #070b1800 70%)" }}>
        <RedNeon capas={[4, 5, 5, 3]} w={540} h={380} />
      </div>
      <div style={{ position: "absolute", left: 1010, top: 600, fontFamily: M8, fontWeight: 800, fontSize: 40, color: "#3dd6ff" }}>HOY</div>
      <Rotulo8 right={24} bottom={26}>Fondo: video generado con IA</Rotulo8>
      <ChipSerie8 />
    </AbsoluteFill>
  );
};

// ── Variantes de la C (avance en el tiempo con objetos representativos) ──
const HOYOS8 = [2, 5, 9, 13, 16, 20, 23, 27, 31, 34, 38, 41, 45, 48, 52, 55, 59, 62, 66, 70];
const Tarjeta8: React.FC<{ w: number; h: number; rot?: number; año?: string }> = ({ w, h, rot = -6, año = "1890" }) => (
  <div style={{ position: "relative", width: w, height: h, background: "#f1e6cc", borderRadius: 10, rotate: `${rot}deg`, boxShadow: "0 24px 50px #000c", clipPath: "polygon(0 14%, 7% 0, 100% 0, 100% 100%, 0 100%)" }}>
    {HOYOS8.map((n, i) => (
      <div key={i} style={{ position: "absolute", left: w * 0.07 + (n % 10) * (w * 0.089), top: h * 0.17 + Math.floor(n / 10) * (h * 0.104), width: w * 0.034, height: h * 0.081, background: "#2a1d0e", borderRadius: 3 }} />
    ))}
    {año && <div style={{ position: "absolute", right: 16, bottom: 8, fontFamily: M8, fontWeight: 800, fontSize: h * 0.15, color: "#7a5527" }}>{año}</div>}
  </div>
);
const Titulo8: React.FC<{ size?: number; top?: number }> = ({ size = 104, top = 30 }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top, textAlign: "center", whiteSpace: "nowrap", fontFamily: P8, fontWeight: 900, fontSize: size, lineHeight: 1, color: "#fff", textShadow: "0 10px 0 #000a", WebkitTextStroke: "4px #070b18" }}>
    DE <span style={{ color: "#d9a45b" }}>TARJETAS</span> A LA <span style={{ color: "#3dd6ff" }}>IA</span>
  </div>
);
const Año8: React.FC<{ children: React.ReactNode; color: string; left: number; top: number }> = ({ children, color, left, top }) => (
  <div style={{ position: "absolute", left, top, translate: "-50% 0", fontFamily: M8, fontWeight: 900, fontSize: 44, color, background: "#070b18dd", border: `3px solid ${color}`, borderRadius: 14, padding: "0 16px", boxShadow: `0 0 20px ${color}66` }}>{children}</div>
);

/** C1 · tres paradas: tarjeta 1890 → Perceptrón 1958 → red neuronal hoy, sobre una línea del tiempo que se enciende. */
export const MiniHistoria08C1: React.FC = () => (
  <AbsoluteFill style={{ overflow: "hidden", background: "linear-gradient(90deg, #2a1d0e 0%, #14102a 45%, #1d1460 75%, #0a0f2e 100%)" }}>
    <Titulo8 />
    {/* línea del tiempo */}
    <div style={{ position: "absolute", left: 80, right: 80, top: 560, height: 12, borderRadius: 6, background: "linear-gradient(90deg, #d9a45b, #ffd166 50%, #3dd6ff)", boxShadow: "0 0 24px #ffd16688" }} />
    {/* 1890: tarjeta */}
    <div style={{ position: "absolute", left: 40, top: 230 }}>
      <Tarjeta8 w={360} h={210} año="" />
    </div>
    {/* 1958: el Perceptrón (ilustración) */}
    <div style={{ position: "absolute", left: 450, top: 175, width: 360, height: 300, padding: 12, background: "#f1e6cc", rotate: "3deg", boxShadow: "0 24px 50px #000c" }}>
      <Img src={staticFile("historia/h08/rosenblatt.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "30% 50%", filter: "sepia(0.4)" }} />
    </div>
    {/* hoy: red */}
    <div style={{ position: "absolute", left: 850, top: 165, width: 400, height: 340, borderRadius: 30, background: "radial-gradient(circle, #5b2bd666 0%, #070b1800 70%)" }}>
      <RedNeon capas={[3, 5, 5, 2]} w={400} h={330} />
    </div>
    <div style={{ position: "absolute", left: 410, top: 300, fontFamily: P8, fontWeight: 900, fontSize: 70, color: "#ffd166" }}>›</div>
    <div style={{ position: "absolute", left: 818, top: 300, fontFamily: P8, fontWeight: 900, fontSize: 70, color: "#ffd166" }}>›</div>
    <Año8 color="#d9a45b" left={220} top={535}>1890</Año8>
    <Año8 color="#ffd166" left={630} top={535}>1958</Año8>
    <Año8 color="#3dd6ff" left={1050} top={535}>HOY</Año8>
    <Rotulo8 right={24} bottom={26}>Ilustración generada con IA</Rotulo8>
    <ChipSerie8 />
  </AbsoluteFill>
);

/** C2 · la tarjeta se convierte en red: los agujeros de la derecha se vuelven neuronas encendidas. */
export const MiniHistoria08C2: React.FC = () => {
  const W = 1100;
  const H = 400;
  const cols = 14;
  const filas = 5;
  const corte = 6; // columnas de papel; el resto es red
  const nodos: [number, number, number][] = [];
  for (let c = corte; c < cols; c++) for (let f = 0; f < filas; f++) if ((c * 7 + f * 3) % 4 !== 0 || c === cols - 1) nodos.push([90 + c * 72, 70 + f * 66, c]);
  const neon = (c: number) => ["#ffd166", "#ffd166", "#c084fc", "#c084fc", "#3dd6ff", "#3dd6ff", "#45ff8a", "#45ff8a"][c - corte];
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#070b18" }}>
      <Img src={staticFile("historia/h08/fotograma-cientifico.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.35) blur(3px)" }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 70% 60%, #5b2bd644 0%, #070b18cc 70%)" }} />
      <Titulo8 />
      <div style={{ position: "absolute", left: 90, top: 210, width: W, height: H, rotate: "-3deg" }}>
        {/* papel que se deshace */}
        <div style={{ position: "absolute", left: 0, top: 0, width: 90 + corte * 72 + 40, height: H, background: "#f1e6cc", boxShadow: "0 24px 50px #000c", clipPath: "polygon(0 12%, 6% 0, 100% 0, 88% 18%, 100% 35%, 86% 52%, 100% 70%, 90% 86%, 100% 100%, 0 100%)" }}>
          {Array.from({ length: corte * filas }).map((_, i) => {
            const c = Math.floor(i / filas);
            const f = i % filas;
            return (c * 5 + f * 3) % 3 === 0 ? null : <div key={i} style={{ position: "absolute", left: 80 + c * 72, top: 52 + f * 66, width: 22, height: 34, background: "#2a1d0e", borderRadius: 3 }} />;
          })}
          <div style={{ position: "absolute", left: 30, bottom: 14, fontFamily: M8, fontWeight: 900, fontSize: 48, color: "#7a5527" }}>1890</div>
        </div>
        {/* red que nace de los agujeros */}
        <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", filter: "drop-shadow(0 0 10px #3dd6ffaa)" }}>
          {nodos.flatMap(([x, y, c], i) =>
            nodos
              .filter(([, , c2]) => c2 === c + 1)
              .map(([x2, y2], j) => <line key={`${i}-${j}`} x1={x} y1={y} x2={x2} y2={y2} stroke={neon(c)} strokeOpacity={(i + j) % 3 ? 0.25 : 0.8} strokeWidth={(i + j) % 3 ? 1.5 : 3} />),
          )}
          {nodos.map(([x, y, c], i) => (
            <circle key={i} cx={x} cy={y} r={c === corte ? 11 : 15} fill="#0b1020" stroke={neon(c)} strokeWidth={5} />
          ))}
        </svg>
        <div style={{ position: "absolute", left: 960, top: H + 10, fontFamily: M8, fontWeight: 900, fontSize: 48, color: "#3dd6ff", textShadow: "0 0 20px #3dd6ff" }}>HOY</div>
      </div>
      <Rotulo8 right={24} bottom={26}>Fondo: video generado con IA</Rotulo8>
      <ChipSerie8 />
    </AbsoluteFill>
  );
};

/** C3 · pantalla partida en diagonal: la tabuladora de 1890 en sepia contra la ciudad de datos de hoy. */
export const MiniHistoria08C3: React.FC = () => (
  <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#070b18" }}>
    <div style={{ position: "absolute", inset: 0, clipPath: "polygon(0 0, 58% 0, 42% 100%, 0 100%)" }}>
      <Img src={staticFile("historia/h08/hollerith.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "30% 50%", filter: "sepia(0.8) brightness(0.55)" }} />
    </div>
    <div style={{ position: "absolute", inset: 0, clipPath: "polygon(58% 0, 100% 0, 100% 100%, 42% 100%)" }}>
      <Img src={staticFile("historia/h08/fotograma-cientifico.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.5) saturate(1.3)" }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 75% 60%, #5b2bd655 0%, #070b1800 60%)" }} />
    </div>
    {/* línea diagonal brillante */}
    <svg width={1280} height={720} style={{ position: "absolute", inset: 0 }}>
      <line x1={742} y1={0} x2={538} y2={720} stroke="#070b18" strokeWidth={30} />
      <line x1={742} y1={0} x2={538} y2={720} stroke="url(#g8)" strokeWidth={12} style={{ filter: "drop-shadow(0 0 12px #ffd166)" }} />
      <defs>
        <linearGradient id="g8" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9a45b" />
          <stop offset="0.5" stopColor="#ffd166" />
          <stop offset="1" stopColor="#3dd6ff" />
        </linearGradient>
      </defs>
    </svg>
    <Titulo8 size={100} />
    <div style={{ position: "absolute", left: 60, top: 230 }}>
      <Tarjeta8 w={420} h={240} />
    </div>
    <div style={{ position: "absolute", left: 760, top: 190 }}>
      <RedNeon capas={[4, 5, 5, 3]} w={480} h={360} />
    </div>
    <Año8 color="#3dd6ff" left={1010} top={560}>HOY</Año8>
    <Rotulo8 left={24} bottom={92}>Imágenes generadas con IA</Rotulo8>
    <ChipSerie8 />
  </AbsoluteFill>
);

// ───────── Big Data #1 · Qué es Big Data ─────────
// Ciudad de datos (Blender) + una sola cifra gigante: 149 ZB en un año.
export const MiniBigData01: React.FC = () => (
  <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#050913" }}>
    <Img src={staticFile("bigdata/ciudad.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 40%", filter: "brightness(0.8) saturate(1.2)" }} />
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, #050913f2 0%, #050913b0 45%, #05091320 75%)" }} />
    <div style={{ position: "absolute", left: 56, top: 40, fontFamily: MONO, fontWeight: 700, fontSize: 34, color: "#050913", background: "#38c8ff", borderRadius: 12, padding: "6px 18px" }}>BIG DATA #1</div>
    <div style={{ position: "absolute", left: 48, top: 150, fontFamily: FONT, fontWeight: 900, fontSize: 250, lineHeight: 0.95, color: "#38c8ff", textShadow: "0 0 50px #38c8ffaa, 0 10px 30px #000" }}>
      149
      <span style={{ fontSize: 170, color: "#ffffff" }}> ZB</span>
    </div>
    <div style={{ position: "absolute", left: 60, top: 420, fontFamily: FONT, fontWeight: 900, fontSize: 92, color: "#ffd166", textShadow: "0 8px 30px #000", rotate: "-2deg" }}>en 1 año</div>
    <div style={{ position: "absolute", left: 60, bottom: 26, fontFamily: MONO, fontSize: 20, color: "#dfe6ff" }}>datos creados en el mundo · IDC (estimación 2024)</div>
  </AbsoluteFill>
);

export const MiniBigData02: React.FC = () => (
  <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#050913" }}>
    <Img src={staticFile("bigdata/ciudad.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 40%", filter: "brightness(0.7) saturate(1.2) hue-rotate(-10deg)" }} />
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, #050913f2 0%, #050913b8 50%, #05091330 80%)" }} />
    <div style={{ position: "absolute", left: 56, top: 40, fontFamily: MONO, fontWeight: 700, fontSize: 34, color: "#050913", background: "#38c8ff", borderRadius: 12, padding: "6px 18px" }}>BIG DATA #2</div>
    <div style={{ position: "absolute", left: 50, top: 140, fontFamily: FONT, fontWeight: 900, fontSize: 260, lineHeight: 0.95, color: "#38c8ff", textShadow: "0 0 50px #38c8ffaa, 0 10px 30px #000" }}>5 MB</div>
    <div style={{ position: "absolute", left: 60, top: 410, fontFamily: FONT, fontWeight: 900, fontSize: 110, color: "#ffd166", textShadow: "0 8px 30px #000", rotate: "-2deg" }}>≈ 1 tonelada</div>
    <div style={{ position: "absolute", left: 60, bottom: 26, fontFamily: MONO, fontSize: 20, color: "#dfe6ff" }}>IBM 350 (1956): 5 millones de caracteres · casi 1 tonelada · IBM / Computer History Museum</div>
  </AbsoluteFill>
);

// ───────────── Big Data #3: tres diseños (fondo ciudad de datos / 3D, look HUD) ─────────────
const BD_CIAN = "#38c8ff";
const curvaGripe = (alto: number, w: number, h: number) => {
  const pts: string[] = [];
  for (let i = 0; i <= 80; i++) {
    const x = i / 80;
    const y = 0.1 * Math.exp(-((x - 0.28) ** 2) / 0.006) + alto * Math.exp(-((x - 0.74) ** 2) / 0.0045);
    pts.push(`${(x * w).toFixed(1)},${(h - y * h * 0.95).toFixed(1)}`);
  }
  return pts.join(" ");
};
/** Fondo de la serie: ciudad de datos + degradado + líneas de barrido. */
const FondoCiudadBD: React.FC<{ tono?: string; pos?: string }> = ({ tono = "-10deg", pos = "50% 40%" }) => (
  <>
    <Img src={staticFile("bigdata/ciudad.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, filter: `brightness(0.75) saturate(1.25) hue-rotate(${tono})` }} />
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, #050913f5 0%, #050913c0 42%, #05091340 78%, #05091380 100%)" }} />
    <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(0deg, #ffffff06 0 2px, transparent 2px 5px)" }} />
  </>
);
const ChipBD3: React.FC = () => (
  <div style={{ position: "absolute", left: 56, top: 40, display: "flex", gap: 12, alignItems: "center" }}>
    <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 34, color: "#050913", background: BD_CIAN, borderRadius: 12, padding: "6px 18px", boxShadow: `0 0 30px ${BD_CIAN}88` }}>BIG DATA #3</div>
  </div>
);
/** Esquinas tipo visor. */
const Esquinas: React.FC<{ color: string; t?: number }> = ({ color, t = 4 }) => (
  <>
    {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([x, y]) => (
      <div key={`${x}${y}`} style={{ position: "absolute", [x ? "right" : "left"]: -2, [y ? "bottom" : "top"]: -2, width: 34, height: 34,
        [`border${y ? "Bottom" : "Top"}`]: `${t}px solid ${color}`, [`border${x ? "Right" : "Left"}`]: `${t}px solid ${color}` }} />
    ))}
  </>
);

// A · «Google falló»: visor holográfico con las dos curvas
export const MiniBigData03A: React.FC = () => (
  <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#050913" }}>
    <FondoCiudadBD />
    <div style={{ position: "absolute", left: 690, top: 150, width: 540, height: 380, background: "linear-gradient(160deg, #0a1a30cc, #050913e6)", border: `2px solid ${BD_CIAN}55`, borderRadius: 18, boxShadow: `0 0 60px ${BD_CIAN}33, inset 0 0 40px ${BD_CIAN}18` }}>
      <Esquinas color={BD_CIAN} />
      <svg width={540} height={380} style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: 9 }, (_, i) => <line key={`v${i}`} x1={30 + i * 60} y1={30} x2={30 + i * 60} y2={340} stroke={BD_CIAN} strokeOpacity={0.12} />)}
        {Array.from({ length: 6 }, (_, i) => <line key={`h${i}`} x1={30} y1={40 + i * 60} x2={510} y2={40 + i * 60} stroke={BD_CIAN} strokeOpacity={0.12} />)}
        <g transform="translate(30,40)">
          <polygon points={`0,300 ${curvaGripe(0.95, 480, 300)} 480,300`} fill={BD_CIAN} fillOpacity={0.12} />
          <polyline points={curvaGripe(0.45, 480, 300)} fill="none" stroke="#ffffff" strokeWidth={6} strokeLinejoin="round" />
          <polyline points={curvaGripe(0.95, 480, 300)} fill="none" stroke={BD_CIAN} strokeWidth={8} strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 12px ${BD_CIAN})` }} />
          <line x1={355} y1={20} x2={355} y2={165} stroke="#ff6b6b" strokeWidth={4} strokeDasharray="10 8" />
          <circle cx={355} cy={17} r={9} fill="#ff6b6b" style={{ filter: "drop-shadow(0 0 10px #ff6b6b)" }} />
        </g>
      </svg>
      <div style={{ position: "absolute", left: 22, top: 16, fontFamily: MONO, fontSize: 18, color: "#9fb4d8" }}>
        <span style={{ color: BD_CIAN }}>━ Google</span>  <span style={{ color: "#fff" }}>━ médicos</span>
      </div>
      <div style={{ position: "absolute", right: 22, top: 40, fontFamily: FONT, fontWeight: 900, fontSize: 96, color: "#ffd166", textShadow: "0 0 30px #ffd16699, 0 6px 20px #000", rotate: "-4deg" }}>×2</div>
    </div>
    <ChipBD3 />
    <div style={{ position: "absolute", left: 50, top: 150, fontFamily: FONT, fontWeight: 900, fontSize: 168, lineHeight: 0.95, color: "#ffffff", textShadow: "0 10px 30px #000" }}>Google</div>
    <div style={{ position: "absolute", left: 50, top: 318, fontFamily: FONT, fontWeight: 900, fontSize: 168, lineHeight: 0.95, color: "#ff6b6b", textShadow: "0 0 50px #ff6b6baa, 0 10px 30px #000" }}>falló</div>
    <div style={{ position: "absolute", left: 60, bottom: 26, fontFamily: MONO, fontSize: 20, color: "#dfe6ff" }}>Google Flu Trends vs. médicos (CDC), 2013 · curvas simplificadas · Nature (2013)</div>
  </AbsoluteFill>
);

// B · «5 V»: anillo con las cinco V, cada una con su icono, sobre la ciudad de datos
const ICONOS_V: React.FC<{ i: number; c: string }> = ({ i, c }) => {
  const st = { fill: "none", stroke: c, strokeWidth: 5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (i === 0)
    // volumen: pila de discos de base de datos
    return (
      <g {...st}>
        {[-22, -4, 14].map((y) => (
          <g key={y}>
            <ellipse cx={0} cy={y} rx={26} ry={9} fill="#050913" />
            <path d={`M -26 ${y} v 14 a 26 9 0 0 0 52 0 v -14`} />
          </g>
        ))}
      </g>
    );
  if (i === 1)
    // velocidad: rayo
    return <path {...st} fill={c} fillOpacity={0.25} d="M 6 -32 L -20 4 L 0 4 L -6 32 L 22 -6 L 2 -6 Z" />;
  if (i === 2)
    // variedad: cuadrado, círculo y triángulo
    return (
      <g {...st}>
        <rect x={-30} y={-26} width={22} height={22} rx={3} />
        <circle cx={18} cy={-15} r={12} />
        <path d="M -8 28 L 8 4 L 24 28 Z" />
      </g>
    );
  if (i === 3)
    // veracidad: escudo con palomita
    return (
      <g {...st}>
        <path d="M 0 -32 L 26 -22 V 0 C 26 18 12 28 0 33 C -12 28 -26 18 -26 0 V -22 Z" fill={c} fillOpacity={0.15} />
        <path d="M -12 0 L -3 10 L 14 -10" strokeWidth={6} />
      </g>
    );
  // valor: diamante
  return (
    <g {...st}>
      <path d="M -28 -10 L -14 -26 H 14 L 28 -10 L 0 28 Z" fill={c} fillOpacity={0.15} />
      <path d="M -28 -10 H 28 M -14 -26 L -6 -10 L 0 28 L 6 -10 L 14 -26" strokeWidth={3.5} />
    </g>
  );
};
export const MiniBigData03B: React.FC = () => {
  const cx = 905, cy = 375, R = 225;
  const nombres = ["VOLUMEN", "VELOCIDAD", "VARIEDAD", "VERACIDAD", "VALOR"];
  const pts = nombres.map((_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    return [cx + R * Math.cos(a), cy + R * Math.sin(a)] as const;
  });
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#050913" }}>
      <Img src={staticFile("bigdata/ciudad.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 40%", filter: "brightness(0.6) saturate(1.2) hue-rotate(-10deg)" }} />
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at ${cx}px ${cy}px, #0b2a4a99 0%, #05091300 45%), linear-gradient(90deg, #050913f5 0%, #050913c8 38%, #05091350 62%, #05091390 100%)` }} />
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(0deg, #ffffff05 0 2px, transparent 2px 5px)" }} />
      <svg width={1280} height={720} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <filter id="brilloV" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="8" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        {/* anillos del visor */}
        <circle cx={cx} cy={cy} r={R} fill="none" stroke={BD_CIAN} strokeOpacity={0.55} strokeWidth={3} filter="url(#brilloV)" />
        <circle cx={cx} cy={cy} r={R + 34} fill="none" stroke={BD_CIAN} strokeOpacity={0.25} strokeWidth={2} strokeDasharray="4 12" />
        <circle cx={cx} cy={cy} r={R - 70} fill="none" stroke={BD_CIAN} strokeOpacity={0.2} strokeWidth={2} strokeDasharray="30 14" />
        {/* rayos hacia el centro */}
        {pts.map(([x, y], i) => (
          <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke={COLORES_V[i]} strokeOpacity={0.45} strokeWidth={2} strokeDasharray="6 8" />
        ))}
        {/* núcleo */}
        <circle cx={cx} cy={cy} r={78} fill="#050913" stroke={BD_CIAN} strokeWidth={4} filter="url(#brilloV)" />
        <text x={cx} y={cy - 4} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={36} fill="#ffffff">BIG</text>
        <text x={cx} y={cy + 34} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={36} fill={BD_CIAN}>DATA</text>
        {/* nodos */}
        {pts.map(([x, y], i) => (
          <g key={i} transform={`translate(${x},${y})`}>
            <circle r={58} fill="#071022" stroke={COLORES_V[i]} strokeWidth={5} filter="url(#brilloV)" />
            <circle r={58} fill={COLORES_V[i]} fillOpacity={0.1} />
            <ICONOS_V i={i} c={COLORES_V[i]} />
          </g>
        ))}
        {pts.map(([x, y], i) => {
          const abajo = y > cy - 10;
          return (
            <g key={`t${i}`} transform={`translate(${x},${y + (abajo ? 88 : -74)})`}>
              <rect x={-74} y={-20} width={148} height={30} rx={8} fill={COLORES_V[i]} />
              <text x={0} y={3} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={19} fill="#050913">{nombres[i]}</text>
            </g>
          );
        })}
      </svg>
      <ChipBD3 />
      <div style={{ position: "absolute", left: 40, top: 110, fontFamily: FONT, fontWeight: 900, fontSize: 290, lineHeight: 1, letterSpacing: -8,
        background: `linear-gradient(180deg, #ffffff 10%, ${BD_CIAN} 75%)`, WebkitBackgroundClip: "text", color: "transparent", filter: `drop-shadow(0 0 30px ${BD_CIAN}88)` }}>5 V</div>
      <div style={{ position: "absolute", left: 50, top: 450, fontFamily: FONT, fontWeight: 900, fontSize: 78, lineHeight: 1.05, color: "#ffd166", textShadow: "0 0 30px #ffd16677, 0 8px 24px #000", rotate: "-3deg" }}>¿verdad<br />o mito?</div>
      <div style={{ position: "absolute", left: 60, bottom: 22, fontFamily: MONO, fontSize: 20, color: "#dfe6ff" }}>las 5 V del Big Data · ilustración</div>
    </AbsoluteFill>
  );
};

// C · «Más datos ≠ mejor»: cubo de datos dispersos sobre la ciudad
export const MiniBigData03C: React.FC = () => (
  <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#03050b" }}>
    <AbsoluteFill>
      <Lienzo cam={{ pos: [6.5, 4.2, 9.5], mira: [-2.4, 0.2, 0], fov: 40 }} fondo="#03050b" ambiente={0.2} luz={{ pos: [-3, 8, 6], intensidad: 0.6 }} cine={{ exposicion: 1.4, rayos: 0, bloom: 0.8, umbral: 0.7, negros: 0.25 }} bruma={{ color: "#03050b", densidad: 0.02 }}>
        <CuboDimension y={1} z={1} disperso={1} />
      </Lienzo>
    </AbsoluteFill>
    <Img src={staticFile("bigdata/ciudad.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 60%", opacity: 0.35, mixBlendMode: "screen", filter: "hue-rotate(-10deg)" }} />
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, #03050bf2 0%, #03050bb8 40%, #03050b10 70%)" }} />
    <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(0deg, #ffffff05 0 2px, transparent 2px 5px)" }} />
    <ChipBD3 />
    <div style={{ position: "absolute", left: 50, top: 150, fontFamily: FONT, fontWeight: 900, fontSize: 150, lineHeight: 0.98, color: "#ffffff", textShadow: "0 10px 30px #000" }}>Más<br />datos</div>
    <div style={{ position: "absolute", left: 50, top: 455, fontFamily: FONT, fontWeight: 900, fontSize: 130, color: "#ff6b6b", textShadow: "0 0 50px #ff6b6baa, 0 10px 30px #000" }}>≠ mejor</div>
    <div style={{ position: "absolute", right: 60, top: 60, fontFamily: MONO, fontSize: 22, color: "#ffd166", border: "2px solid #ffd16688", background: "#0a0f1ccc", borderRadius: 10, padding: "8px 16px" }}>● 100 datos · 1 000 casillas</div>
    <div style={{ position: "absolute", left: 60, bottom: 26, fontFamily: MONO, fontSize: 20, color: "#dfe6ff" }}>maldición de la dimensionalidad · ejemplo simplificado</div>
  </AbsoluteFill>
);

// ---------- Big Data #4 · SQL vs NoSQL ----------
const ICONOS_NOSQL: React.FC<{ i: number; c: string }> = ({ i, c }) => {
  const st = { fill: "none", stroke: c, strokeWidth: 5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (i === 0)
    // llave-valor: llave
    return (
      <g {...st}>
        <circle cx={-14} cy={0} r={13} />
        <path d="M-1 0 H26 M16 0 V10 M24 0 V8" />
      </g>
    );
  if (i === 1)
    // documentos: hoja con esquina doblada y renglones
    return (
      <g {...st}>
        <path d="M-16 -24 H8 L18 -14 V24 H-16 Z M8 -24 V-14 H18" />
        <path d="M-9 -4 H11 M-9 6 H11 M-9 16 H4" />
      </g>
    );
  if (i === 2)
    // columnas anchas: filas de largo distinto
    return (
      <g {...st}>
        <path d="M-24 -16 H4 M-24 -4 H24 M-24 8 H12 M-24 20 H20" strokeWidth={7} />
      </g>
    );
  // grafos: nodos unidos
  return (
    <g {...st}>
      <path d="M-16 12 L0 -14 L18 8 Z M0 -14 L-2 22" strokeWidth={3} />
      {[[-16, 12], [0, -14], [18, 8], [-2, 22]].map(([x, y], k) => (
        <circle key={k} cx={x} cy={y} r={6} fill={c} stroke="none" />
      ))}
    </g>
  );
};

export const MiniBigData04: React.FC = () => {
  const cx = 930, cy = 385, R = 215;
  const nombres = ["LLAVE-VALOR", "DOCUMENTOS", "COLUMNAS", "GRAFOS"];
  const pts = nombres.map((_, i) => {
    const a = (-135 + i * 90) * (Math.PI / 180);
    return [cx + R * Math.cos(a), cy + R * Math.sin(a)] as const;
  });
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#050913" }}>
      <Img src={staticFile("bigdata/ciudad.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 40%", filter: "brightness(0.6) saturate(1.2) hue-rotate(-10deg)" }} />
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at ${cx}px ${cy}px, #0b2a4a99 0%, #05091300 45%), linear-gradient(90deg, #050913f5 0%, #050913c8 38%, #05091350 62%, #05091390 100%)` }} />
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(0deg, #ffffff05 0 2px, transparent 2px 5px)" }} />
      <svg width={1280} height={720} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <filter id="brilloN" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="8" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke={BD_CIAN} strokeOpacity={0.5} strokeWidth={3} filter="url(#brilloN)" />
        <circle cx={cx} cy={cy} r={R + 34} fill="none" stroke={BD_CIAN} strokeOpacity={0.25} strokeWidth={2} strokeDasharray="4 12" />
        <circle cx={cx} cy={cy} r={R - 75} fill="none" stroke={BD_CIAN} strokeOpacity={0.2} strokeWidth={2} strokeDasharray="30 14" />
        {pts.map(([x, y], i) => (
          <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke={COLORES_NOSQL[i]} strokeOpacity={0.5} strokeWidth={2} strokeDasharray="6 8" />
        ))}
        {/* núcleo: la tabla de SQL */}
        <g transform={`translate(${cx},${cy})`}>
          <rect x={-92} y={-74} width={184} height={148} rx={16} fill="#050913" stroke={BD_CIAN} strokeWidth={4} filter="url(#brilloN)" />
          <rect x={-70} y={-50} width={140} height={22} rx={4} fill={BD_CIAN} />
          {[0, 1, 2].map((r) => [0, 1, 2].map((c) => (
            <rect key={`${r}${c}`} x={-70 + c * 48} y={-20 + r * 22} width={44} height={18} rx={3} fill={BD_CIAN} fillOpacity={0.28} />
          )))}
          <text x={0} y={-33} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={17} fill="#050913">SQL</text>
        </g>
        {pts.map(([x, y], i) => (
          <g key={i} transform={`translate(${x},${y})`}>
            <circle r={58} fill="#071022" stroke={COLORES_NOSQL[i]} strokeWidth={5} filter="url(#brilloN)" />
            <circle r={58} fill={COLORES_NOSQL[i]} fillOpacity={0.1} />
            <ICONOS_NOSQL i={i} c={COLORES_NOSQL[i]} />
          </g>
        ))}
        {pts.map(([x, y], i) => {
          const abajo = y > cy;
          return (
            <g key={`t${i}`} transform={`translate(${x},${y + (abajo ? 88 : -74)})`}>
              <rect x={-80} y={-20} width={160} height={30} rx={8} fill={COLORES_NOSQL[i]} />
              <text x={0} y={3} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={19} fill="#050913">{nombres[i]}</text>
            </g>
          );
        })}
        <text x={cx} y={cy + R + 112} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={20} fill="#dfe6ff" fillOpacity={0.85}>NoSQL · 4 familias</text>
      </svg>
      <div style={{ position: "absolute", left: 56, top: 40 }}>
        <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 34, color: "#050913", background: BD_CIAN, borderRadius: 12, padding: "6px 18px", boxShadow: `0 0 30px ${BD_CIAN}88` }}>BIG DATA #4</div>
      </div>
      <div style={{ position: "absolute", left: 44, top: 140, fontFamily: FONT, fontWeight: 900, fontSize: 168, lineHeight: 0.95, letterSpacing: -5,
        background: `linear-gradient(180deg, #ffffff 15%, ${BD_CIAN} 85%)`, WebkitBackgroundClip: "text", color: "transparent", filter: `drop-shadow(0 0 30px ${BD_CIAN}88)` }}>¿Solo<br />tablas?</div>
      <div style={{ position: "absolute", left: 56, top: 495, fontFamily: FONT, fontWeight: 900, fontSize: 92, color: "#ffd166", textShadow: "0 0 30px #ffd16677, 0 8px 24px #000", rotate: "-3deg" }}>¡Hay 4 más!</div>
      <div style={{ position: "absolute", left: 60, bottom: 22, fontFamily: MONO, fontSize: 20, color: "#dfe6ff" }}>SQL vs NoSQL · ilustración</div>
    </AbsoluteFill>
  );
};

// Big Data #5: un bloque con 3 copias en un anillo de 6 servidores; uno cae y su copia se rehace en otro.
const ServidorMini: React.FC<{ c: string; caido?: boolean }> = ({ c, caido }) => (
  <g>
    {[0, 1, 2].map((k) => (
      <g key={k} transform={`translate(0,${-26 + k * 20})`}>
        <rect x={-34} y={-8} width={68} height={16} rx={4} fill={c} fillOpacity={caido ? 0.18 : 0.25} stroke={c} strokeWidth={2} />
        <circle cx={22} cy={0} r={3.5} fill={caido ? "#ff4d6d" : "#7dffb0"} />
        <rect x={-26} y={-2} width={30} height={4} rx={2} fill={c} fillOpacity={0.7} />
      </g>
    ))}
  </g>
);

export const MiniBigData05: React.FC = () => {
  const cx = 985, cy = 372, R = 212;
  const ROJO = "#ff4d6d", AMBAR = "#ffd166", VERDE = "#7dffb0";
  // 6 servidores; copias en 0, 2 y 4; cae el 2; la copia nueva va al 3
  const estado = ["copia", "", "caido", "nueva", "copia", ""];
  const pts = estado.map((_, i) => {
    const a = (-90 + i * 60) * (Math.PI / 180);
    return [cx + R * Math.cos(a), cy + R * Math.sin(a)] as const;
  });
  const colorDe = (e: string) => (e === "caido" ? ROJO : e === "nueva" ? AMBAR : e === "copia" ? VERDE : BD_CIAN);
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#050913" }}>
      <Img src={staticFile("bigdata/ciudad.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 40%", filter: "brightness(0.6) saturate(1.2) hue-rotate(-10deg)" }} />
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at ${cx}px ${cy}px, #0b2a4a99 0%, #05091300 45%), linear-gradient(90deg, #050913f5 0%, #050913c8 38%, #05091350 62%, #05091390 100%)` }} />
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(0deg, #ffffff05 0 2px, transparent 2px 5px)" }} />
      <svg width={1280} height={720} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <filter id="brillo5" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="8" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <marker id="punta5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill={AMBAR} />
          </marker>
        </defs>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke={BD_CIAN} strokeOpacity={0.45} strokeWidth={3} filter="url(#brillo5)" />
        <circle cx={cx} cy={cy} r={R + 36} fill="none" stroke={BD_CIAN} strokeOpacity={0.25} strokeWidth={2} strokeDasharray="4 12" />
        {pts.map(([x, y], i) => estado[i] === "copia" || estado[i] === "caido" ? (
          <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke={colorDe(estado[i])} strokeOpacity={estado[i] === "caido" ? 0.35 : 0.8} strokeWidth={4} strokeDasharray={estado[i] === "caido" ? "6 10" : undefined} filter="url(#brillo5)" />
        ) : null)}
        {/* la copia nueva: del servidor 4 (vivo) al 3 */}
        <path d={`M ${pts[4][0] + 20} ${pts[4][1] + 52} Q ${(pts[4][0] + pts[3][0]) / 2 - 40} ${pts[3][1] + 40} ${pts[3][0] - 58} ${pts[3][1] + 4}`} fill="none" stroke={AMBAR} strokeWidth={5} strokeDasharray="10 8" markerEnd="url(#punta5)" filter="url(#brillo5)" />
        {/* núcleo: el bloque */}
        <g transform={`translate(${cx},${cy})`}>
          <rect x={-70} y={-70} width={140} height={140} rx={18} fill="#050913" stroke={BD_CIAN} strokeWidth={5} filter="url(#brillo5)" />
          <rect x={-52} y={-52} width={104} height={104} rx={10} fill={BD_CIAN} fillOpacity={0.22} />
          <text x={0} y={14} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={46} fill="#ffffff">B1</text>
          <text x={0} y={46} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={16} fill={BD_CIAN}>128 MB</text>
        </g>
        {pts.map(([x, y], i) => {
          const c = colorDe(estado[i]);
          return (
            <g key={`s${i}`} transform={`translate(${x},${y})`}>
              <circle r={56} fill="#071022" stroke={c} strokeWidth={estado[i] ? 5 : 2} strokeOpacity={estado[i] ? 1 : 0.5} filter="url(#brillo5)" />
              <ServidorMini c={c} caido={estado[i] === "caido"} />
              {estado[i] === "caido" && (
                <g stroke={ROJO} strokeWidth={9} strokeLinecap="round" filter="url(#brillo5)">
                  <line x1={-30} y1={-30} x2={30} y2={30} /><line x1={30} y1={-30} x2={-30} y2={30} />
                </g>
              )}
            </g>
          );
        })}
        {[["COPIA 1", 0, -74], ["COPIA 3", 4, 88], ["CAÍDO", 2, 88], ["COPIA NUEVA", 3, 88]].map(([t, i, dy]) => {
          const [x, y] = pts[i as number];
          const c = colorDe(estado[i as number]);
          const w = String(t).length * 12 + 30;
          return (
            <g key={String(t)} transform={`translate(${x},${y + (dy as number)})`}>
              <rect x={-w / 2} y={-20} width={w} height={30} rx={8} fill={c} />
              <text x={0} y={3} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={19} fill="#050913">{t}</text>
            </g>
          );
        })}
      </svg>
      <div style={{ position: "absolute", left: 56, top: 40 }}>
        <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 34, color: "#050913", background: BD_CIAN, borderRadius: 12, padding: "6px 18px", boxShadow: `0 0 30px ${BD_CIAN}88` }}>BIG DATA #5</div>
      </div>
      <div style={{ position: "absolute", left: 44, top: 140, fontFamily: FONT, fontWeight: 900, fontSize: 168, lineHeight: 0.95, letterSpacing: -5,
        background: `linear-gradient(180deg, #ffffff 15%, ${BD_CIAN} 85%)`, WebkitBackgroundClip: "text", color: "transparent", filter: `drop-shadow(0 0 30px ${BD_CIAN}88)` }}>¿Y si<br />falla?</div>
      <div style={{ position: "absolute", left: 56, top: 495, fontFamily: FONT, fontWeight: 900, fontSize: 74, color: AMBAR, textShadow: "0 0 30px #ffd16677, 0 8px 24px #000", rotate: "-3deg" }}>Nada se pierde</div>
      <div style={{ position: "absolute", left: 60, bottom: 22, fontFamily: MONO, fontSize: 20, color: "#dfe6ff" }}>HDFS · 3 copias · ilustración</div>
    </AbsoluteFill>
  );
};

// Big Data #6: un archivo que se reparte en 3 máquinas (map) y se junta en un resultado (reduce).
export const MiniBigData06: React.FC = () => {
  const AMBAR = "#ffd166", VIOLETA = "#c792ea";
  const cols = [BD_CIAN, AMBAR, VIOLETA];
  const mx = 800, rx = 1130;
  const ys = [190, 370, 550];
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#050913" }}>
      <Img src={staticFile("bigdata/ciudad.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 40%", filter: "brightness(0.6) saturate(1.2) hue-rotate(-10deg)" }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 960px 370px, #0b2a4a99 0%, #05091300 45%), linear-gradient(90deg, #050913f5 0%, #050913c8 38%, #05091350 62%, #05091390 100%)" }} />
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(0deg, #ffffff05 0 2px, transparent 2px 5px)" }} />
      <svg width={1280} height={720} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <filter id="brillo6" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="8" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="brillo6l" filterUnits="userSpaceOnUse" x={0} y={0} width={1280} height={720}>
            <feGaussianBlur stdDeviation="6" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        {/* líneas de map → reduce (todas convergen) */}
        {ys.map((y, i) => (
          <path key={i} d={`M ${mx + 70} ${y} C ${mx + 170} ${y}, ${rx - 170} 370, ${rx - 80} 370`} fill="none" stroke={cols[i]} strokeWidth={5} strokeDasharray="12 9" strokeOpacity={0.85} filter="url(#brillo6l)" />
        ))}
        {/* 3 servidores map, cada uno con sus cubitos */}
        {ys.map((y, i) => (
          <g key={`m${i}`} transform={`translate(${mx},${y})`}>
            <rect x={-80} y={-55} width={160} height={110} rx={16} fill="#071022" stroke={BD_CIAN} strokeWidth={4} filter="url(#brillo6)" />
            {[0, 1, 2].map((k) => (
              <rect key={k} x={-58 + k * 42} y={-20} width={32} height={32} rx={6} fill={cols[(i + k) % 3]} filter="url(#brillo6)" />
            ))}
            <text x={0} y={42} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={15} fill="#dfe6ff">MÁQUINA {i + 1}</text>
          </g>
        ))}
        {/* reduce: el resultado */}
        <g transform={`translate(${rx},370)`}>
          <rect x={-85} y={-110} width={170} height={220} rx={20} fill="#050913" stroke={AMBAR} strokeWidth={5} filter="url(#brillo6)" />
          {[["data", 4, AMBAR], ["big", 3, BD_CIAN], ["nube", 2, VIOLETA]].map(([w, n, c], j) => (
            <g key={String(w)} transform={`translate(0,${-62 + j * 62})`}>
              <text x={-62} y={10} fontFamily={MONO} fontWeight={700} fontSize={26} fill={String(c)}>{w}</text>
              <text x={62} y={10} textAnchor="end" fontFamily={MONO} fontWeight={700} fontSize={30} fill="#ffffff">{n}</text>
            </g>
          ))}
        </g>
        <g transform={`translate(${mx},68)`}>
          <rect x={-55} y={-20} width={110} height={34} rx={8} fill={BD_CIAN} />
          <text x={0} y={5} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={22} fill="#050913">MAP</text>
        </g>
        <g transform={`translate(${rx},212)`}>
          <rect x={-75} y={-20} width={150} height={34} rx={8} fill={AMBAR} />
          <text x={0} y={5} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={22} fill="#050913">REDUCE</text>
        </g>
      </svg>
      <div style={{ position: "absolute", left: 56, top: 40 }}>
        <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 34, color: "#050913", background: BD_CIAN, borderRadius: 12, padding: "6px 18px", boxShadow: `0 0 30px ${BD_CIAN}88` }}>BIG DATA #6</div>
      </div>
      <div style={{ position: "absolute", left: 44, top: 140, fontFamily: FONT, fontWeight: 900, fontSize: 150, lineHeight: 0.95, letterSpacing: -5,
        background: `linear-gradient(180deg, #ffffff 15%, ${BD_CIAN} 85%)`, WebkitBackgroundClip: "text", color: "transparent", filter: `drop-shadow(0 0 30px ${BD_CIAN}88)` }}>6 años<br />en 1 día</div>
      <div style={{ position: "absolute", left: 56, top: 470, fontFamily: FONT, fontWeight: 900, fontSize: 80, color: AMBAR, textShadow: "0 0 30px #ffd16677, 0 8px 24px #000", rotate: "-3deg" }}>¿Cómo?</div>
      <div style={{ position: "absolute", left: 60, bottom: 22, fontFamily: MONO, fontSize: 20, color: "#dfe6ff" }}>MapReduce · ilustración</div>
    </AbsoluteFill>
  );
};

export const MiniBigData07: React.FC = () => {
  const AMBAR = "#ffd166", ROJO = "#ff4d4d", VERDE = "#3ddc84", VIOLETA = "#c792ea";
  // bloques "sucios": posiciones y giros fijos (sin azar, para que la miniatura sea siempre igual)
  const sucios: [number, number, number, string, boolean][] = [
    [735, 230, -14, AMBAR, false], [810, 300, 18, ROJO, true], [740, 360, 8, VIOLETA, false], [830, 420, -22, BD_CIAN, false],
    [745, 480, 25, ROJO, true], [820, 545, -8, AMBAR, false], [760, 600, 12, VIOLETA, false], [835, 190, 30, BD_CIAN, false],
  ];
  const tx = 985, ty = 390;
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#050913" }}>
      <Img src={staticFile("bigdata/ciudad.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 40%", filter: "brightness(0.6) saturate(1.2) hue-rotate(-10deg)" }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 985px 390px, #0b2a4a99 0%, #05091300 45%), linear-gradient(90deg, #050913f5 0%, #050913c8 38%, #05091350 62%, #05091390 100%)" }} />
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(0deg, #ffffff05 0 2px, transparent 2px 5px)" }} />
      <svg width={1280} height={720} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <filter id="brillo7" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="8" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="brillo7l" filterUnits="userSpaceOnUse" x={0} y={0} width={1280} height={720}>
            <feGaussianBlur stdDeviation="6" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        {sucios.map(([x, y, r, c, malo], i) => (
          <g key={i} transform={`translate(${x},${y}) rotate(${r})`}>
            <rect x={-26} y={-26} width={52} height={52} rx={8} fill={c} fillOpacity={malo ? 0.9 : 0.75} filter="url(#brillo7)" />
            {malo && <path d="M -14 -14 L 14 14 M 14 -14 L -14 14" stroke="#050913" strokeWidth={7} strokeLinecap="round" />}
          </g>
        ))}
        <circle cx={tx} cy={ty} r={82} fill="#050913" stroke={AMBAR} strokeWidth={14} filter="url(#brillo7)" />
        <text x={tx} y={ty + 34} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={96} fill={AMBAR}>T</text>
        {/* limpio: rejilla ordenada en verde */}
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x={1100 + (i % 3) * 52} y={ty - 135 + Math.floor(i / 3) * 70} width={42} height={42} rx={7} fill={VERDE} filter="url(#brillo7)" />
        ))}
        {[["E", BD_CIAN, 790], ["L", VERDE, 1152]].map(([l, c, x]) => (
          <g key={String(l)} transform={`translate(${x},120)`}>
            <rect x={-30} y={-24} width={60} height={42} rx={9} fill={String(c)} />
            <text x={0} y={8} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} fill="#050913">{l}</text>
          </g>
        ))}
      </svg>
      <div style={{ position: "absolute", left: 56, top: 40 }}>
        <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 34, color: "#050913", background: BD_CIAN, borderRadius: 12, padding: "6px 18px", boxShadow: `0 0 30px ${BD_CIAN}88` }}>BIG DATA #7</div>
      </div>
      <div style={{ position: "absolute", left: 44, top: 140, fontFamily: FONT, fontWeight: 900, fontSize: 150, lineHeight: 0.95, letterSpacing: -5,
        background: `linear-gradient(180deg, #ffffff 15%, ${BD_CIAN} 85%)`, WebkitBackgroundClip: "text", color: "transparent", filter: `drop-shadow(0 0 30px ${BD_CIAN}88)` }}>Datos<br />sucios</div>
      <div style={{ position: "absolute", left: 56, top: 470, fontFamily: FONT, fontWeight: 900, fontSize: 84, color: AMBAR, textShadow: "0 0 30px #ffd16677, 0 8px 24px #000", rotate: "-3deg" }}>→ ¡listos!</div>
      <div style={{ position: "absolute", left: 60, bottom: 22, fontFamily: MONO, fontSize: 20, color: "#dfe6ff" }}>ETL · ilustración</div>
    </AbsoluteFill>
  );
};

export const MiniBigData08: React.FC = () => {
  const AMBAR = "#ffd166", VERDE = "#3ddc84";
  // a la derecha: 1 rack solo (100 h) contra un bloque de 100 racks encendidos (1 h)
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#050913" }}>
      <Img src={staticFile("bigdata/ciudad.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 40%", filter: "brightness(0.6) saturate(1.2) hue-rotate(-10deg)" }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 1000px 380px, #0b2a4a99 0%, #05091300 45%), linear-gradient(90deg, #050913f5 0%, #050913c8 38%, #05091350 62%, #05091390 100%)" }} />
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(0deg, #ffffff05 0 2px, transparent 2px 5px)" }} />
      <svg width={1280} height={720} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <filter id="brillo8" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        {/* 1 rack */}
        <g transform="translate(770,300)">
          <rect x={-34} y={-70} width={68} height={140} rx={8} fill="#0c1424" stroke={AMBAR} strokeWidth={4} filter="url(#brillo8)" />
          {[0, 1, 2, 3].map((k) => <rect key={k} x={-18} y={-50 + k * 28} width={36} height={12} rx={3} fill={AMBAR} />)}
          <text x={0} y={112} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill={AMBAR}>100 h</text>
        </g>
        <text x={860} y={318} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} fill="#ffffff">=</text>
        {/* 100 racks (10 × 10) */}
        {Array.from({ length: 100 }, (_, i) => (
          <rect key={i} x={915 + (i % 10) * 31} y={170 + Math.floor(i / 10) * 29} width={23} height={22} rx={4} fill={BD_CIAN} filter="url(#brillo8)" />
        ))}
        <text x={1066} y={500} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill={VERDE}>1 h</text>
        <text x={1000} y={570} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={24} fill="#dfe6ff">mismo precio</text>
      </svg>
      <div style={{ position: "absolute", left: 56, top: 40 }}>
        <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 34, color: "#050913", background: BD_CIAN, borderRadius: 12, padding: "6px 18px", boxShadow: `0 0 30px ${BD_CIAN}88` }}>BIG DATA #8</div>
      </div>
      <div style={{ position: "absolute", left: 44, top: 140, fontFamily: FONT, fontWeight: 900, fontSize: 150, lineHeight: 0.95, letterSpacing: -5,
        background: `linear-gradient(180deg, #ffffff 15%, ${BD_CIAN} 85%)`, WebkitBackgroundClip: "text", color: "transparent", filter: `drop-shadow(0 0 30px ${BD_CIAN}88)` }}>Renta<br />100 PCs</div>
      <div style={{ position: "absolute", left: 56, top: 470, fontFamily: FONT, fontWeight: 900, fontSize: 80, color: AMBAR, textShadow: "0 0 30px #ffd16677, 0 8px 24px #000", rotate: "-3deg" }}>por 1 hora</div>
      <div style={{ position: "absolute", left: 60, bottom: 22, fontFamily: MONO, fontSize: 20, color: "#dfe6ff" }}>la nube · ejemplo simplificado</div>
    </AbsoluteFill>
  );
};

export const MiniBigData09: React.FC = () => {
  const AMBAR = "#ffd166", ROJO = "#ff4d4d";
  // a la derecha: una base de datos (3 discos) con candado y el sello rojo de la multa encima
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#050913" }}>
      <Img src={staticFile("bigdata/ciudad.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 40%", filter: "brightness(0.6) saturate(1.2) hue-rotate(-10deg)" }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 1010px 360px, #4a0b1a88 0%, #05091300 45%), linear-gradient(90deg, #050913f5 0%, #050913c8 40%, #05091350 64%, #05091390 100%)" }} />
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(0deg, #ffffff05 0 2px, transparent 2px 5px)" }} />
      <svg width={1280} height={720} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <filter id="brillo9" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <g transform="translate(1010,330)">
          {[90, 10, -70].map((y) => (
            <g key={y}>
              <rect x={-150} y={y - 30} width={300} height={60} fill="#0c1424" stroke={BD_CIAN} strokeWidth={4} />
              <ellipse cx={0} cy={y + 30} rx={150} ry={34} fill="#0c1424" stroke={BD_CIAN} strokeWidth={4} filter="url(#brillo9)" />
              <ellipse cx={0} cy={y - 30} rx={150} ry={34} fill="#13203a" stroke={BD_CIAN} strokeWidth={4} filter="url(#brillo9)" />
            </g>
          ))}
          <g transform="translate(0,40)">
            <path d="M -30 -20 V -45 A 30 30 0 0 1 30 -45 V -20" fill="none" stroke={AMBAR} strokeWidth={10} />
            <rect x={-46} y={-22} width={92} height={70} rx={10} fill={AMBAR} filter="url(#brillo9)" />
          </g>
          <g transform="translate(70,-170) rotate(-14)">
            <circle r={92} fill="none" stroke={ROJO} strokeWidth={10} filter="url(#brillo9)" />
            <circle r={74} fill="none" stroke={ROJO} strokeWidth={4} />
            <text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} fill={ROJO}>MULTA</text>
          </g>
        </g>
      </svg>
      <div style={{ position: "absolute", left: 56, top: 40 }}>
        <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 34, color: "#050913", background: BD_CIAN, borderRadius: 12, padding: "6px 18px", boxShadow: `0 0 30px ${BD_CIAN}88` }}>BIG DATA #9</div>
      </div>
      <div style={{ position: "absolute", left: 44, top: 140, fontFamily: FONT, fontWeight: 900, fontSize: 150, lineHeight: 0.95, letterSpacing: -5,
        background: `linear-gradient(180deg, #ffffff 15%, ${BD_CIAN} 85%)`, WebkitBackgroundClip: "text", color: "transparent", filter: `drop-shadow(0 0 30px ${BD_CIAN}88)` }}>Multa de<br />1 200 M€</div>
      <div style={{ position: "absolute", left: 56, top: 470, fontFamily: FONT, fontWeight: 900, fontSize: 80, color: AMBAR, textShadow: "0 0 30px #ffd16677, 0 8px 24px #000", rotate: "-3deg" }}>por tus datos</div>
      <div style={{ position: "absolute", left: 60, bottom: 22, fontFamily: MONO, fontSize: 20, color: "#dfe6ff" }}>gobernanza de datos · Meta, mayo 2023</div>
    </AbsoluteFill>
  );
};

export const MiniBigData10: React.FC = () => {
  const AMBAR = "#ffd166";
  const cols = [BD_CIAN, "#c792ea", AMBAR, "#3ddc84"];
  // a la derecha: escalera de 4 escalones (los 4 tipos de análisis) con un foco encendido arriba
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#050913" }}>
      <Img src={staticFile("bigdata/ciudad.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 40%", filter: "brightness(0.6) saturate(1.2) hue-rotate(-10deg)" }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 1080px 200px, #4a3a0b88 0%, #05091300 40%), linear-gradient(90deg, #050913f5 0%, #050913c8 40%, #05091350 64%, #05091390 100%)" }} />
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(0deg, #ffffff05 0 2px, transparent 2px 5px)" }} />
      <svg width={1280} height={720} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <filter id="brillo10" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="7" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        {cols.map((c, i) => (
          <rect key={i} x={790 + i * 110} y={560 - (i + 1) * 85} width={100} height={(i + 1) * 85} rx={8} fill={c} opacity={0.9} filter="url(#brillo10)" />
        ))}
        <g transform="translate(1170,118)" filter="url(#brillo10)">
          <circle r={50} fill="#fff6d0" />
          <rect x={-20} y={46} width={40} height={30} rx={6} fill="#9aa3b8" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => {
            const a = (k / 8) * Math.PI * 2;
            return <line key={k} x1={Math.cos(a) * 66} y1={Math.sin(a) * 66} x2={Math.cos(a) * 92} y2={Math.sin(a) * 92} stroke={AMBAR} strokeWidth={7} strokeLinecap="round" />;
          })}
        </g>
      </svg>
      <div style={{ position: "absolute", left: 56, top: 40 }}>
        <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 34, color: "#050913", background: BD_CIAN, borderRadius: 12, padding: "6px 18px", boxShadow: `0 0 30px ${BD_CIAN}88` }}>BIG DATA #10 · FINAL</div>
      </div>
      <div style={{ position: "absolute", left: 44, top: 140, fontFamily: FONT, fontWeight: 900, fontSize: 140, lineHeight: 0.95, letterSpacing: -5,
        background: `linear-gradient(180deg, #ffffff 15%, ${BD_CIAN} 85%)`, WebkitBackgroundClip: "text", color: "transparent", filter: `drop-shadow(0 0 30px ${BD_CIAN}88)` }}>Datos →<br />decisiones</div>
      <div style={{ position: "absolute", left: 56, top: 470, fontFamily: FONT, fontWeight: 900, fontSize: 80, color: AMBAR, textShadow: "0 0 30px #ffd16677, 0 8px 24px #000", rotate: "-3deg" }}>en 4 pasos</div>
      <div style={{ position: "absolute", left: 60, bottom: 22, fontFamily: MONO, fontSize: 20, color: "#dfe6ff" }}>analítica de datos · descriptivo → prescriptivo</div>
    </AbsoluteFill>
  );
};

/** Cálculo Integral #1: rectángulos de Riemann bajo y = x² y la pregunta por el área. */
export const MiniIntegral01: React.FC = () => {
  const X = (x: number) => 660 + x * 560;
  const Y = (y: number) => 660 - y * 560;
  const curva: string[] = [];
  for (let x = 0; x <= 1.0001; x += 0.01) curva.push(`${X(x).toFixed(1)},${Y(x * x).toFixed(1)}`);
  const n = 8;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Pizarra glow="#6b2a1f" x="75%" y="80%" />
      <svg width={1280} height={720} viewBox="0 0 1280 720" style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: n }, (_, i) => {
          const h = ((i + 1) / n) ** 2;
          return <rect key={i} x={X(i / n) + 3} y={Y(h)} width={560 / n - 6} height={Y(0) - Y(h)} fill={i % 2 ? "#ff6b5bcc" : "#ff6b5b99"} stroke="#070b18" strokeWidth={4} />;
        })}
        <polyline points={curva.join(" ")} fill="none" stroke={C.green} strokeWidth={14} strokeLinecap="round" style={{ filter: "drop-shadow(0 0 18px #3ddc8488)" }} />
        <line x1={X(0) - 10} y1={Y(0)} x2={X(1) + 30} y2={Y(0)} stroke={C.blue} strokeWidth={8} />
      </svg>
      <div style={{ position: "absolute", left: 50, top: 60, display: "flex", flexDirection: "column" }}>
        <Nombre color="#ffffff" size={118}>
          MIDE LO
        </Nombre>
        <Nombre color="#ff6b5b" size={118}>
          CURVO
        </Nombre>
      </div>
      <div style={{ position: "absolute", left: 70, top: 360 }}>
        <Respuesta tex={"\\tfrac{1}{3}"} color={C.green} rot={-5} size={130} />
      </div>
      <ChipCurso>CÁLCULO INTEGRAL #1 · SUMAS DE RIEMANN</ChipCurso>
    </AbsoluteFill>
  );
};
