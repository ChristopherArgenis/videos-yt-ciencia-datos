import { PruebaCine, PruebaCineSin } from "./videos/PruebaCine";
import { PruebaCiudad } from "./videos/PruebaCiudad";
import { Composition, Folder, Still } from "remotion";
import { FPS, H, W } from "./kit/theme";
import { planificar } from "./kit/largo";
import { MINI_H, MINI_W } from "./kit/miniatura";
import { Plantilla, PLANTILLA } from "./videos/Plantilla";
import {
  MiniFutbol01,
  MiniFutbol02,
  MiniFutbol03,
  MiniFutbol04,
  MiniFutbol05,
  MiniFutbol06,
  MiniFutbol07,
  MiniFutbol08,
  MiniFutbol09,
  MiniFutbol10,
  MiniCalculo01,
  MiniCalculo02,
  MiniCalculo03,
  MiniCalculo04,
  MiniCalculo05,
  MiniCalculo06,
  MiniCalculo07,
  MiniCalculo08,
  MiniCalculo09,
  MiniCalculo10,
  MiniCalculo11,
  MiniCalculo12,
  MiniHistoria01,
  MiniHistoria02,
  MiniHistoria03,
  MiniHistoria04,
  MiniHistoria05,
  MiniHistoria06,
  MiniHistoria07,
  MiniHistoria07A,
  MiniHistoria08,
  MiniHistoria08A,
  MiniHistoria08B,
  MiniHistoria08C,
  MiniHistoria08C1,
  MiniHistoria08C2,
  MiniHistoria08C3, MiniBigData01,
  MiniBigData02,
  MiniBigData03A,
  MiniBigData03B,
  MiniBigData03C, MiniBigData04, MiniBigData05, MiniBigData06, MiniBigData07, MiniBigData08, MiniBigData09, MiniBigData10, MiniIntegral01,
  MiniHistoria07B,
  MiniHistoria07C,
  MiniHistoria07D,
  MiniEntropia,
  MiniPlantilla,
} from "./miniaturas/Miniaturas";
import { V01, V01FutbolDatos } from "./videos/V01FutbolDatos";
import { V02, V02Xg } from "./videos/V02Xg";
import { V03, V03MapaTiros } from "./videos/V03MapaTiros";
import { V04, V04RedPases } from "./videos/V04RedPases";
import { V05, V05Presion } from "./videos/V05Presion";
import { V06, V06MapasCalor } from "./videos/V06MapasCalor";
import { V07, V07Xa } from "./videos/V07Xa";
import { V08, V08Radares } from "./videos/V08Radares";
import { V09, V09Scouting } from "./videos/V09Scouting";
import { V10, V10Final } from "./videos/V10Final";
import { C01, C01Funcion } from "./videos/C01Funcion";
import { C02, C02Limites } from "./videos/C02Limites";
import { C03, C03Continuidad } from "./videos/C03Continuidad";
import { C04, C04Derivada } from "./videos/C04Derivada";
import { C05, C05Reglas } from "./videos/C05Reglas";
import { C06, C06ExpLog } from "./videos/C06ExpLog";
import { C07, C07Producto } from "./videos/C07Producto";
import { C08, C08Cadena } from "./videos/C08Cadena";
import { C09, C09MaxMin } from "./videos/C09MaxMin";
import { C10, C10Segunda } from "./videos/C10Segunda";
import { C11, C11Gradiente } from "./videos/C11Gradiente";
import { C12, C12Descenso } from "./videos/C12Descenso";
import { PruebaKit } from "./kit/three/PruebaKit";
import { H01, H01Antiguedad } from "./videos/H01Antiguedad";
import { H02, H02Algoritmos } from "./videos/H02Algoritmos";
import { H03, H03Babbage } from "./videos/H03Babbage";
import { H04, H04Boole } from "./videos/H04Boole";
import { H05, H05Generaciones } from "./videos/H05Generaciones";
import { H06, H06Software } from "./videos/H06Software";
import { H07, H07Internet } from "./videos/H07Internet";
import { H08, H08IADatos } from "./videos/H08IADatos";
import { BD01, BD01QueEsBigData } from "./videos/BD01QueEsBigData";
import { BD02, BD02DataLake } from "./videos/BD02DataLake";
import { BD03, BD03LasV } from "./videos/BD03LasV";
import { BD04, BD04SqlNoSql } from "./videos/BD04SqlNoSql";
import { BD05, BD05Hdfs } from "./videos/BD05Hdfs";
import { BD06, BD06MapReduce } from "./videos/BD06MapReduce";
import { BD07, BD07Etl } from "./videos/BD07Etl";
import { BD08, BD08Nube } from "./videos/BD08Nube";
import { BD09, BD09Gobernanza } from "./videos/BD09Gobernanza";
import { BD10, BD10Decisiones } from "./videos/BD10Decisiones";
import { CI01, CI01Riemann } from "./videos/CI01Riemann";
import { E01, E01Entropia } from "./videos/E01Entropia";

// Cada video largo: <Composition id="NN-Nombre"> con la duración que sale de su guion.
// Cada miniatura: <Still id="Mini-NN-Nombre"> de 1280×720.

export const RemotionRoot: React.FC = () => (
  <>
    <Folder name="Videos">
      <Composition
        id="00-Plantilla"
        component={Plantilla}
        durationInFrames={planificar(PLANTILLA).total}
        fps={FPS}
        width={W}
        height={H}
      />
      <Composition
        id="01-FutbolDatos"
        component={V01FutbolDatos}
        durationInFrames={planificar(V01).total}
        fps={FPS}
        width={W}
        height={H}
      />
      <Composition
        id="02-Xg"
        component={V02Xg}
        durationInFrames={planificar(V02).total}
        fps={FPS}
        width={W}
        height={H}
      />
      <Composition
        id="03-MapaTiros"
        component={V03MapaTiros}
        durationInFrames={planificar(V03).total}
        fps={FPS}
        width={W}
        height={H}
      />
      <Composition
        id="04-RedPases"
        component={V04RedPases}
        durationInFrames={planificar(V04).total}
        fps={FPS}
        width={W}
        height={H}
      />
      <Composition
        id="05-Presion"
        component={V05Presion}
        durationInFrames={planificar(V05).total}
        fps={FPS}
        width={W}
        height={H}
      />
      <Composition
        id="06-MapasCalor"
        component={V06MapasCalor}
        durationInFrames={planificar(V06).total}
        fps={FPS}
        width={W}
        height={H}
      />
      <Composition
        id="07-Xa"
        component={V07Xa}
        durationInFrames={planificar(V07).total}
        fps={FPS}
        width={W}
        height={H}
      />
      <Composition
        id="08-Radares"
        component={V08Radares}
        durationInFrames={planificar(V08).total}
        fps={FPS}
        width={W}
        height={H}
      />
      <Composition
        id="09-Scouting"
        component={V09Scouting}
        durationInFrames={planificar(V09).total}
        fps={FPS}
        width={W}
        height={H}
      />
      <Composition
        id="10-Final"
        component={V10Final}
        durationInFrames={planificar(V10).total}
        fps={FPS}
        width={W}
        height={H}
      />
    </Folder>
    <Folder name="Calculo">
      <Composition
        id="C01-Funcion"
        component={C01Funcion}
        durationInFrames={planificar(C01).total}
        fps={FPS}
        width={W}
        height={H}
      />
      <Composition
        id="C02-Limites"
        component={C02Limites}
        durationInFrames={planificar(C02).total}
        fps={FPS}
        width={W}
        height={H}
      />
      <Composition
        id="C03-Continuidad"
        component={C03Continuidad}
        durationInFrames={planificar(C03).total}
        fps={FPS}
        width={W}
        height={H}
      />
      <Composition
        id="C04-Derivada"
        component={C04Derivada}
        durationInFrames={planificar(C04).total}
        fps={FPS}
        width={W}
        height={H}
      />
      <Composition
        id="C05-Reglas"
        component={C05Reglas}
        durationInFrames={planificar(C05).total}
        fps={FPS}
        width={W}
        height={H}
      />
      <Composition
        id="C06-ExpLog"
        component={C06ExpLog}
        durationInFrames={planificar(C06).total}
        fps={FPS}
        width={W}
        height={H}
      />
      <Composition
        id="C07-Producto"
        component={C07Producto}
        durationInFrames={planificar(C07).total}
        fps={FPS}
        width={W}
        height={H}
      />
      <Composition
        id="C08-Cadena"
        component={C08Cadena}
        durationInFrames={planificar(C08).total}
        fps={FPS}
        width={W}
        height={H}
      />
      <Composition
        id="C09-MaxMin"
        component={C09MaxMin}
        durationInFrames={planificar(C09).total}
        fps={FPS}
        width={W}
        height={H}
      />
      <Composition
        id="C10-Segunda"
        component={C10Segunda}
        durationInFrames={planificar(C10).total}
        fps={FPS}
        width={W}
        height={H}
      />
      <Composition
        id="C11-Gradiente"
        component={C11Gradiente}
        durationInFrames={planificar(C11).total}
        fps={FPS}
        width={W}
        height={H}
      />
      <Composition
        id="C12-Descenso"
        component={C12Descenso}
        durationInFrames={planificar(C12).total}
        fps={FPS}
        width={W}
        height={H}
      />
    </Folder>
    <Folder name="Historia">
      <Composition id="H01-Antiguedad" component={H01Antiguedad} durationInFrames={planificar(H01).total} fps={FPS} width={W} height={H} />
      <Composition id="H02-Algoritmos" component={H02Algoritmos} durationInFrames={planificar(H02).total} fps={FPS} width={W} height={H} />
      <Composition id="H03-Babbage" component={H03Babbage} durationInFrames={planificar(H03).total} fps={FPS} width={W} height={H} />
      <Composition id="H04-Boole" component={H04Boole} durationInFrames={planificar(H04).total} fps={FPS} width={W} height={H} />
      <Composition id="H05-Generaciones" component={H05Generaciones} durationInFrames={planificar(H05).total} fps={FPS} width={W} height={H} />
      <Composition id="H06-Software" component={H06Software} durationInFrames={planificar(H06).total} fps={FPS} width={W} height={H} />
      <Composition id="H07-Internet" component={H07Internet} durationInFrames={planificar(H07).total} fps={FPS} width={W} height={H} />
      <Composition id="H08-IA-Datos" component={H08IADatos} durationInFrames={planificar(H08).total} fps={FPS} width={W} height={H} />
      <Composition id="BD01-Que-Es-Big-Data" component={BD01QueEsBigData} durationInFrames={planificar(BD01).total} fps={FPS} width={W} height={H} />
      <Composition id="BD02-Data-Lake" component={BD02DataLake} durationInFrames={planificar(BD02).total} fps={FPS} width={W} height={H} />
      <Composition id="BD03-Las-V" component={BD03LasV} durationInFrames={planificar(BD03).total} fps={FPS} width={W} height={H} />
      <Composition id="BD04-SQL-NoSQL" component={BD04SqlNoSql} durationInFrames={planificar(BD04).total} fps={FPS} width={W} height={H} />
      <Composition id="BD05-HDFS" component={BD05Hdfs} durationInFrames={planificar(BD05).total} fps={FPS} width={W} height={H} />
      <Composition id="BD06-MapReduce-Spark" component={BD06MapReduce} durationInFrames={planificar(BD06).total} fps={FPS} width={W} height={H} />
      <Composition id="BD07-ETL" component={BD07Etl} durationInFrames={planificar(BD07).total} fps={FPS} width={W} height={H} />
      <Composition id="BD08-Nube" component={BD08Nube} durationInFrames={planificar(BD08).total} fps={FPS} width={W} height={H} />
      <Composition id="BD09-Gobernanza" component={BD09Gobernanza} durationInFrames={planificar(BD09).total} fps={FPS} width={W} height={H} />
      <Composition id="BD10-Decisiones" component={BD10Decisiones} durationInFrames={planificar(BD10).total} fps={FPS} width={W} height={H} />
      <Composition id="CI01-Riemann" component={CI01Riemann} durationInFrames={planificar(CI01).total} fps={FPS} width={W} height={H} />
    </Folder>
    <Folder name="Pruebas3D">
      <Composition id="PruebaKit3D" component={PruebaKit} durationInFrames={240} fps={FPS} width={W} height={H} />
      <Composition id="PruebaCine" component={PruebaCine} durationInFrames={180} fps={FPS} width={W} height={H} />
      <Composition id="PruebaCineSin" component={PruebaCineSin} durationInFrames={180} fps={FPS} width={W} height={H} />
      <Composition id="PruebaCiudad" component={PruebaCiudad} durationInFrames={150} fps={FPS} width={W} height={H} />
    </Folder>
    <Folder name="Especiales">
      <Composition
        id="E01-Entropia"
        component={E01Entropia}
        durationInFrames={planificar(E01).total}
        fps={FPS}
        width={W}
        height={H}
      />
    </Folder>
    <Folder name="Miniaturas">
      <Still
        id="Mini-00-Plantilla"
        component={MiniPlantilla}
        width={MINI_W}
        height={MINI_H}
      />
      <Still
        id="Mini-01-FutbolDatos"
        component={MiniFutbol01}
        width={MINI_W}
        height={MINI_H}
      />
      <Still
        id="Mini-02-Xg"
        component={MiniFutbol02}
        width={MINI_W}
        height={MINI_H}
      />
      <Still
        id="Mini-03-MapaTiros"
        component={MiniFutbol03}
        width={MINI_W}
        height={MINI_H}
      />
      <Still
        id="Mini-04-RedPases"
        component={MiniFutbol04}
        width={MINI_W}
        height={MINI_H}
      />
      <Still
        id="Mini-05-Presion"
        component={MiniFutbol05}
        width={MINI_W}
        height={MINI_H}
      />
      <Still
        id="Mini-06-MapasCalor"
        component={MiniFutbol06}
        width={MINI_W}
        height={MINI_H}
      />
      <Still
        id="Mini-07-Xa"
        component={MiniFutbol07}
        width={MINI_W}
        height={MINI_H}
      />
      <Still
        id="Mini-08-Radares"
        component={MiniFutbol08}
        width={MINI_W}
        height={MINI_H}
      />
      <Still
        id="Mini-09-Scouting"
        component={MiniFutbol09}
        width={MINI_W}
        height={MINI_H}
      />
      <Still
        id="Mini-10-Final"
        component={MiniFutbol10}
        width={MINI_W}
        height={MINI_H}
      />
      <Still
        id="Mini-C01-Funcion"
        component={MiniCalculo01}
        width={MINI_W}
        height={MINI_H}
      />
      <Still
        id="Mini-C02-Limites"
        component={MiniCalculo02}
        width={MINI_W}
        height={MINI_H}
      />
      <Still
        id="Mini-C03-Continuidad"
        component={MiniCalculo03}
        width={MINI_W}
        height={MINI_H}
      />
      <Still
        id="Mini-C04-Derivada"
        component={MiniCalculo04}
        width={MINI_W}
        height={MINI_H}
      />
      <Still
        id="Mini-E01-Entropia"
        component={MiniEntropia}
        width={MINI_W}
        height={MINI_H}
      />
      <Still
        id="Mini-C05-Reglas"
        component={MiniCalculo05}
        width={MINI_W}
        height={MINI_H}
      />
      <Still
        id="Mini-C06-ExpLog"
        component={MiniCalculo06}
        width={MINI_W}
        height={MINI_H}
      />
      <Still
        id="Mini-C07-Producto"
        component={MiniCalculo07}
        width={MINI_W}
        height={MINI_H}
      />
      <Still
        id="Mini-C08-Cadena"
        component={MiniCalculo08}
        width={MINI_W}
        height={MINI_H}
      />
      <Still
        id="Mini-C09-MaxMin"
        component={MiniCalculo09}
        width={MINI_W}
        height={MINI_H}
      />
      <Still
        id="Mini-C10-Segunda"
        component={MiniCalculo10}
        width={MINI_W}
        height={MINI_H}
      />
      <Still
        id="Mini-C11-Gradiente"
        component={MiniCalculo11}
        width={MINI_W}
        height={MINI_H}
      />
      <Still
        id="Mini-C12-Descenso"
        component={MiniCalculo12}
        width={MINI_W}
        height={MINI_H}
      />
      <Still
        id="Mini-H01-Antiguedad"
        component={MiniHistoria01}
        width={MINI_W}
        height={MINI_H}
      />
      <Still
        id="Mini-H02-Algoritmos"
        component={MiniHistoria02}
        width={MINI_W}
        height={MINI_H}
      />
      <Still
        id="Mini-H03-Babbage"
        component={MiniHistoria03}
        width={MINI_W}
        height={MINI_H}
      />
      <Still
        id="Mini-H04-Boole"
        component={MiniHistoria04}
        width={MINI_W}
        height={MINI_H}
      />
      <Still
        id="Mini-H05-Generaciones"
        component={MiniHistoria05}
        width={MINI_W}
        height={MINI_H}
      />
      <Still
        id="Mini-H06-Software"
        component={MiniHistoria06}
        width={MINI_W}
        height={MINI_H}
      />
      <Still
        id="Mini-H07-Internet"
        component={MiniHistoria07}
        width={MINI_W}
        height={MINI_H}
      />
      <Still id="Mini-H07-Internet-A" component={MiniHistoria07A} width={MINI_W} height={MINI_H} />
      <Still id="Mini-H07-Internet-B" component={MiniHistoria07B} width={MINI_W} height={MINI_H} />
      <Still id="Mini-H07-Internet-C" component={MiniHistoria07C} width={MINI_W} height={MINI_H} />
      <Still id="Mini-H07-Internet-D" component={MiniHistoria07D} width={MINI_W} height={MINI_H} />
      <Still id="Mini-H08-IA-Datos" component={MiniHistoria08} width={MINI_W} height={MINI_H} />
      <Still id="Mini-H08-IA-Datos-A" component={MiniHistoria08A} width={MINI_W} height={MINI_H} />
      <Still id="Mini-H08-IA-Datos-B" component={MiniHistoria08B} width={MINI_W} height={MINI_H} />
      <Still id="Mini-H08-IA-Datos-C" component={MiniHistoria08C} width={MINI_W} height={MINI_H} />
      <Still id="Mini-H08-IA-Datos-C1" component={MiniHistoria08C1} width={MINI_W} height={MINI_H} />
      <Still id="Mini-H08-IA-Datos-C2" component={MiniHistoria08C2} width={MINI_W} height={MINI_H} />
      <Still id="Mini-H08-IA-Datos-C3" component={MiniHistoria08C3} width={MINI_W} height={MINI_H} />
      <Still id="Mini-BD01-Que-Es-Big-Data" component={MiniBigData01} width={MINI_W} height={MINI_H} />
      <Still id="Mini-BD02-Data-Lake" component={MiniBigData02} width={MINI_W} height={MINI_H} />
      <Still id="Mini-BD03-A" component={MiniBigData03A} width={MINI_W} height={MINI_H} />
      <Still id="Mini-BD03-B" component={MiniBigData03B} width={MINI_W} height={MINI_H} />
      <Still id="Mini-BD04" component={MiniBigData04} width={MINI_W} height={MINI_H} />
      <Still id="Mini-BD05" component={MiniBigData05} width={MINI_W} height={MINI_H} />
      <Still id="Mini-BD06" component={MiniBigData06} width={MINI_W} height={MINI_H} />
      <Still id="Mini-BD07" component={MiniBigData07} width={MINI_W} height={MINI_H} />
      <Still id="Mini-BD08" component={MiniBigData08} width={MINI_W} height={MINI_H} />
      <Still id="Mini-BD09" component={MiniBigData09} width={MINI_W} height={MINI_H} />
      <Still id="Mini-BD10" component={MiniBigData10} width={MINI_W} height={MINI_H} />
      <Still id="Mini-CI01" component={MiniIntegral01} width={MINI_W} height={MINI_H} />
      <Still id="Mini-BD03-C" component={MiniBigData03C} width={MINI_W} height={MINI_H} />
    </Folder>
  </>
);
