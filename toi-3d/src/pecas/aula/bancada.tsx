import React from "react";
import * as THREE from "three";
import type { Peca } from "../Bancada";
import { PI, V3 } from "../../v4/num";
import { Caderno, JY0, JY1, JYM, JW, LH, LOUSA, Lousa, MAPA, MESA, MesaGil, Sala } from "../../v4/lugar-sala";
import { AquarioAula, ArmarioAula, CabideAula, CartoesDeContar, CasacoCrianca, EsquadroAula, GirafaDeMedir, GloboAula, Lambri, Lixeira, PortaAula, RelogioAula } from "./detalhes";
import { JanelaAula } from "./janela";
import { LousaNova } from "./lousa";
import { CadeiraGil, LataDeLapis, MesaGilNova, PilhaCadernos } from "./mesa";
import { MuralAula } from "./mural";
import { ParedeAula, SalaNova } from "./sala";

/** um pedaço da sala de hoje, girado para a bancada: leva o ponto `c` à origem com o giro `ry` */
const Hoje: React.FC<{ c: V3; ry?: number; o?: any }> = ({ c, ry = 0, o }) => <group rotation={[0, ry, 0]}><group position={[-c[0], -c[1], -c[2]]}><Sala t={0.4} semMesa semOsso semTeto semFrente semFundo semDir semEsq {...o} /></group></group>;
const Ceu = () => <group position={[0, 0, -0.7]}><mesh><planeGeometry args={[6, 5]} /><meshBasicMaterial color="#a9dcf6" /></mesh><mesh position={[0, -1.9, 0.02]}><circleGeometry args={[2.1, 60]} /><meshBasicMaterial color="#8fd07a" side={THREE.DoubleSide} /></mesh><mesh position={[1.5, -1.6, 0.03]}><circleGeometry args={[1.6, 60]} /><meshBasicMaterial color="#76c064" /></mesh></group>;
export const Fora = () => <group><mesh position={[-16, 5, 0]} rotation={[0, PI / 2, 0]}><planeGeometry args={[70, 24]} /><meshBasicMaterial color="#a9dcf6" /></mesh>{[[-13, -9, 3.2], [-12, -4, 2.4], [-13.5, 1, 3.4], [-12, 5.5, 2.6], [-13, 10, 3.2]].map(([x, z, r], i) => <mesh key={i} position={[x, 0.4, z]} scale={[r, r * 0.8, r]}><sphereGeometry args={[1, 24, 16]} /><meshBasicMaterial color={["#7cc865", "#8fd276", "#6fbd5c"][i % 3]} /></mesh>)}</group>;
/** uma linha por peça: { nome, cx: [largura, altura, fundo], nova: () => <Nova />, hoje: () => <Velha /> } */
export const PECAS: Peca[] = [
  { nome: "lousa", cx: [5.5, 2.1, 0.2], c: LOUSA, parede: true, ry: 0.18, alto: 0.05, nova: () => <LousaNova e={MAPA} t={0.4} />, hoje: () => <Lousa e={MAPA} t={0.4} /> },
  { nome: "canaleta", cx: [1.1, 0.4, 0.2], c: [LOUSA[0] + 0.9, LOUSA[1] - LH / 2 - 0.02, LOUSA[2] + 0.05], parede: true, ry: 0.3, alto: 0.45, nova: () => <LousaNova t={0.4} />, hoje: () => <Lousa t={0.4} /> },
  { nome: "mesagil", cx: [2.7, 1, 1.2], c: [0.1, 0.48, 0], ry: 0.42, alto: 0.32, nova: () => <MesaGilNova noLugar={false} />, hoje: () => <group position={[-MESA[0], -MESA[1], -MESA[2]]}><MesaGil /></group> },
  { nome: "mesagil-tras", cx: [1.9, 0.9, 0.9], c: [0, 0.45, 0], ry: 0.5, alto: 0.35, nova: () => <group rotation={[0, PI, 0]}><MesaGilNova noLugar={false} cadeira={false} /></group>, hoje: () => <group rotation={[0, PI, 0]}><group position={[-MESA[0], -MESA[1], -MESA[2]]}><MesaGil /></group></group> },
  { nome: "cadeiragil", cx: [0.6, 0.95, 0.6], c: [0, 0.55, 0], ry: 0.5, alto: 0.3, nova: () => <CadeiraGil /> },
  { nome: "lata-e-cadernos", cx: [0.55, 0.26, 0.3], c: [0, 0.1, 0], ry: 0.3, alto: 0.5, nova: () => <><LataDeLapis p={[0.17, 0, 0]} r={[0, 0.7, 0]} /><PilhaCadernos p={[-0.1, 0, 0]} /></>, hoje: () => <><Caderno p={[-0.1, 0, 0]} /><group position={[0.17 - MESA[0] - 0.7, -MESA[1] - 0.835, -MESA[2] + 0.12]}><MesaGil /></group></> },
  { nome: "janela-aula", cx: [2.9, 2.3, 1.6], c: [0, 0.05, 0], parede: true, ry: 0.3, alto: 0.12, luz: "manha", nova: () => <><Ceu /><ParedeAula k="banca" w={4.2} p={[0, -JYM, 0]} ry={0} vaos={[[0, JYM, JW, JY1 - JY0]]} /><JanelaAula n={0} t={0.4} /></>, hoje: () => <><Ceu /><Hoje c={[-5, JYM, 0]} ry={-PI / 2} o={{ semEsq: false }} /></> },
  { nome: "peitoril", cx: [1.1, 0.5, 0.3], c: [0, JY0 - JYM + 0.14, 0.05], parede: true, ry: 0.25, alto: 0.2, luz: "manha", nova: () => <JanelaAula n={0} t={0.4} semCortina /> },
  { nome: "mural", cx: [3.6, 1.55, 0.1], parede: true, c: [0, 0, 0.02], ry: 0.25, alto: 0.05, nova: () => <MuralAula />, hoje: () => <Hoje c={[-0.9, 1.98, 4.47]} ry={PI} o={{ semFundo: false }} /> },
  { nome: "relogio", cx: [0.54, 0.54, 0.08], c: [0, 0, 0], parede: true, ry: 0.4, alto: 0.15, nova: () => <RelogioAula t={12} />, hoje: () => <Hoje c={[3.35, 2.75, -4.42]} o={{ semFrente: false }} /> },
  { nome: "lixeira", cx: [0.5, 0.42, 0.5], c: [0.05, 0.18, 0.05], ry: 0.5, alto: 0.5, nova: () => <Lixeira /> },
  { nome: "globo", cx: [0.42, 0.5, 0.42], ry: 0.3, alto: 0.2, nova: () => <GloboAula t={0.4} />, hoje: () => <Hoje c={[3.6, 1.25, 4.2]} ry={PI} o={{ semFundo: false }} /> },
  { nome: "cabide", cx: [2.8, 0.85, 0.35], c: [0, -0.2, 0.15], parede: true, ry: 0.25, alto: 0.12, nova: () => <CabideAula />, hoje: () => <Hoje c={[5, 1.28, -0.04]} ry={PI / 2} o={{ semDir: false }} /> },
  { nome: "casaco", cx: [0.5, 0.66, 0.2], c: [0, -0.3, 0.06], parede: true, ry: 0.35, alto: 0.12, nova: () => <CasacoCrianca /> },
  { nome: "lambri", cx: [2.4, 1.1, 0.1], c: [0, 0.5, 0], parede: true, ry: 0.4, alto: 0.15, nova: () => <Lambri w={3.9} /> },
  { nome: "porta", cx: [1.2, 2.2, 0.15], c: [0, 1.1, 0], ry: 0.45, alto: 0.08, nova: () => <PortaAula p={[0.56, 0, 0]} />, hoje: () => <Hoje c={[4.96, 0, 2.7]} ry={PI / 2} o={{ semDir: false, porta: 0.02 }} /> },
  { nome: "armario", cx: [2.5, 1.75, 0.5], c: [0, 0.85, 0], ry: 0.35, alto: 0.2, nova: () => <ArmarioAula><GloboAula p={[-0.7, 1.25, 0]} t={0.4} /><AquarioAula p={[0.55, 1.25, 0.02]} t={0.4} /></ArmarioAula>, hoje: () => <Hoje c={[2.9, 0, 4.2]} ry={PI} o={{ semFundo: false }} /> },
  { nome: "cartoes", cx: [4.2, 0.6, 0.1], c: [1.8, 0, 0], parede: true, ry: 0.15, alto: 0.02, nova: () => <><CartoesDeContar /><EsquadroAula p={[0.4, -0.5, 0]} /></> },
  { nome: "girafa", cx: [0.8, 2, 0.1], c: [0, 1, 0.02], parede: true, ry: 0.3, alto: 0.08, nova: () => <GirafaDeMedir /> },
  { nome: "sala-fundo", cx: [6.5, 3, 5], c: [-0.3, 1.5, -1.6], ry: 0.12, alto: 0.05, luz: "manha", nova: () => <group rotation={[0, PI, 0]} position={[0, 0.012, 0]}><SalaNova t={0.4} e={MAPA} semFrente fora={<Fora />} /></group>, hoje: () => <group rotation={[0, PI, 0]} position={[0, 0.012, 0]}><Sala t={0.4} semFrente /></group> },
  { nome: "sala", cx: [6.5, 3, 5], c: [0.3, 1.5, -1.6], ry: 0.12, alto: 0.05, luz: "manha", nova: () => <group position={[0, 0.012, 0]}><SalaNova t={0.4} e={MAPA} semFundo fora={<Fora />} /></group>, hoje: () => <group position={[0, 0.012, 0]}><Sala t={0.4} e={MAPA} semFundo /></group> },
];
