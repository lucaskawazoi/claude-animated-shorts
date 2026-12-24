// A PORTA DA FRENTE DO TP3: um alçapão de tábua no terraço. Mesma origem e mesmo `u` da `PortaTelhado` do filme: `p` = centro do vão no nível do piso, dobradiça ao norte, 0 fechada .. 1 aberta.
import React from "react";
import type { Peca } from "../Bancada";
import { V3, rnd } from "../../v4/num";
import { GEO } from "../../v4/malha";
import { Caixa, Chapa, Copias, Torno } from "../formas";
import { Capacho } from "./parede";
import { VasoFora } from "./plantas";
import { CasaFora } from "./casa";

const PI = Math.PI, VERM = ["#f2503f", "#e8453b", "#fb5f4c", "#dd3f36", "#f4574a", "#e54a3d"];
const macaneta: [number, number][] = [[0.034, 0], [0.034, 0.006], [0.016, 0.012], [0.014, 0.03], [0.022, 0.036], [0.042, 0.048], [0.046, 0.062], [0.038, 0.078], [0.016, 0.086], [0, 0.087]];
export const AlcapaoFora: React.FC<{ p?: V3; u?: number; t?: number; vasos?: boolean }> = ({ p = [0, 0, 0], u = 0, t = 0, vasos = true }) => (<group position={p}>
  {/* o vão, com a luz da casa subindo pela escada */}
  <mesh position={[0, 0.012, 0]} rotation={[-PI / 2, 0, 0]}><planeGeometry args={[1.02, 1.26]} /><meshBasicMaterial color="#7a3f22" /></mesh><mesh position={[0, 0.016, 0.08]} rotation={[-PI / 2, 0, 0]}><planeGeometry args={[0.78, 0.96]} /><meshBasicMaterial color="#ffb95e" /></mesh>
  {[0.3, 0.02, -0.26].map((z, i) => <Caixa key={z} s={[0.8, 0.024, 0.1]} p={[0, 0.034 - 0.006 * i, z]} m="madeiraCrua" c={["#d9a066", "#c98d56", "#a96c3c"][i]} o={{ eixo: 0, gasto: 1 }} />)}
  {/* marco de quatro peças, gasto na frente, onde todo mundo pisa */}
  {[-0.565, 0.565].map((x) => <Caixa key={x} s={[0.12, 0.115, 1.5]} p={[x, 0.056, 0]} rd={0.012} torta={0.5} m="madeiraPintada" c="#fbf3e4" o={{ eixo: 2, gasto: 0.6, sob: "#cdb290" }} />)}{[-0.685, 0.685].map((z) => <Caixa key={z} s={[1.0, 0.105, 0.12]} p={[0, 0.052, z]} rd={0.012} m="madeiraPintada" c="#fff6e6" o={{ eixo: 0, gasto: z > 0 ? 1 : 0.4, sob: "#cdb290" }} />)}
  <Copias geo={GEO.hemi} m="ferro" c="#7a5a4a" ms={[-1, 1].flatMap((a) => [-1, 1].flatMap((b) => [-0.022, 0.022].map((d, i) => [[a * (0.565 + d), 0.112, b * (0.685 + (i ? 0.02 : -0.02))], [0, 0, 0], [0.018, 0.008, 0.018]] as [V3, V3, V3])))} />
  <group position={[0, 0.135, -0.62]} rotation={[-1.92 * u, 0, 0]}>
    {VERM.map((c, i) => <Caixa key={i} s={[0.1655, 0.034, 1.25 + 0.012 * (rnd(i * 3) - 0.5)]} p={[-0.4175 + i * 0.167, 0.003 * (rnd(i * 5) - 0.5), 0.625]} rd={0.006} m="madeiraPintada" c={c} o={{ eixo: 2, gasto: 0.75, sob: "#d9a066" }} />)}
    {[0.2, 1.04].map((z) => <Caixa key={z} s={[0.9, 0.032, 0.12]} p={[0, -0.032, z]} rd={0.008} m="madeiraPintada" c="#c93a30" o={{ eixo: 0, gasto: 0.7, sob: "#c08a56" }} />)}
    {[-0.32, 0.32].map((x) => <React.Fragment key={x}><Chapa pts={[[-0.03, 0.03], [0.03, 0.03], [0.022, -0.36], [0.045, -0.4], [0, -0.47], [-0.045, -0.4], [-0.022, -0.36]]} e={0.005} ch={0.0015} rd={0.012} p={[x, 0.0175, 0]} r={[-PI / 2, 0, 0]} m="ferro" c="#5a5468" o={{ gasto: 0.9 }} /><Copias geo={GEO.hemi} m="ferro" c="#7a7288" ms={[0.05, 0.16, 0.28, 0.4].map((z) => [[x, 0.022, z], [0, 0, 0], [0.02, 0.011, 0.02]])} /><Caixa s={[0.075, 0.034, 0.034]} p={[x, 0.018, -0.012]} rd={0.016} m="ferro" c="#5a5468" /></React.Fragment>)}
    {[1, -1].map((k) => <Torno key={k} pts={macaneta} p={[0.36, k * 0.017, 1.06]} r={[k < 0 ? PI : 0, 0, 0]} m="latao" c="#e8b33e" o={{ gasto: 0.5 }} />)}
    <Chapa pts={[[-0.16, -0.05], [0.16, -0.05], [0.16, 0.05], [-0.16, 0.05]]} furos={[[[-0.115, -0.014], [0.115, -0.014], [0.115, 0.014], [-0.115, 0.014]]]} e={0.005} ch={0.0015} rd={0.012} p={[-0.02, 0.0175, 0.72]} r={[-PI / 2, 0, 0]} m="latao" c="#d9a441" o={{ gasto: 0.6 }} /><Copias geo={GEO.hemi} m="latao" c="#caa55a" ms={[-0.155, 0.115].map((x) => [[x - 0.0, 0.022, 0.72], [0, 0, 0], [0.014, 0.008, 0.014]])} />
  </group>
  <group position={[0, -0.112, 0.57]}><Capacho /></group>
  {vasos ? <><VasoFora p={[-0.9, 0, 0.5]} s={0.46} t={t} flor="#ff7fc0" sem={4} /><VasoFora p={[0.9, 0, 0.5]} s={0.46} t={t} flor="#ffd23f" sem={7} /></> : null}
</group>);
export const B: Record<string, Omit<Peca, "nome">> = {
  alcapao: { cx: [2.4, 1.5, 2.0], c: [0.9, 4.0, -1.2], ry: -0.5, alto: 0.5, luz: "rua", nova: ({ t }) => <><CasaFora t={t} hera semCorreio terraco={5} /><AlcapaoFora p={[0.9, 3.62, -1.35]} u={0.85} t={t} /></>, hoje: () => null },
};
