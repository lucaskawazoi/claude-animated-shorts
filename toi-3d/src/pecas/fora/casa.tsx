// A CASA DELES vista de fora, montada com as peças desta pasta. Mesmas props e mesmo lugar de `CasaDeles` (v4/lugar-rua.tsx): a parede da frente em z 0, a casa para trás.
//   <CasaFora t={t} />                a casa de sempre
//   <CasaFora t={t} hera semCorreio />  a do TP3: oitenta anos sem ninguém pisar no chão, e a hera tomou a porta
import React from "react";
import type { Peca } from "../Bancada";
import { rnd } from "../../v4/num";
import { GEO, TM, Traco } from "../../v4/malha";
import { Caixa, Copias, P, geo } from "../formas";
import { ParedeFora, PortaFora, VAO_JANELA, VAO_PORTA } from "./parede";
import { JanelaFora } from "./janela";
import { ChamineFora, TelhadoFora, naAgua } from "./telhado";
import { HeraFora, VasoFora, bolasVelhas } from "./plantas";
import { EscadaVoFora } from "./escada";
import { CasaDeles, EscadaVoHoje } from "./hoje";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

// terraço: da água da frente fica só uma saia de telha de 55 cm (o beiral não sai do lugar); em cima dela uma platibanda de tábua e o piso que a cidade usa como rua
const DT = 0.55, PT = naAgua(0, -1.2 + DT / 2), TOPO_LAJE = 3.61, Z0 = naAgua(0, -1.2 + DT)[2] - 0.05;
const Laje: React.FC<{ f: number }> = ({ f }) => { const n = Math.round(f / 0.19); return <><Copias geo={geo("tabua-terraco", () => new RoundedBoxGeometry(1, 0.04, 0.18, 2, 0.006))} m="madeiraCrua" c="#ffffff" o={{ eixo: 0, gasto: 0.7, nf: 1.1, sob: "#f0d3a6" }} ms={Array.from({ length: n * 2 }, (_, i) => { const j = i >> 1, L = i % 2, c = -0.2 + 1.6 * (rnd(j * 7) - 0.5), a = L ? c : -3.6, b = L ? 3.2 : c; return [[(a + b) / 2, TOPO_LAJE - 0.02 - 0.004 * rnd(i * 3), Z0 - 0.1 - j * 0.19], [0, 0.003 * (rnd(i) - 0.5), 0.002 * (rnd(i * 5) - 0.5)], [b - a - 0.006, 1, 1], ["#c9a27c", "#b98f69", "#d7b592", "#a98465", "#bf9a78"][Math.floor(rnd(i * 11) * 5)]]; })} />
  <Copias geo={GEO.hemi} m="ferro" c="#8a5a42" ms={Array.from({ length: n * 6 }, (_, i) => [[[-3.52, -3.44, -1.2, 1.1, 3.05, 3.13][i % 6], TOPO_LAJE - 0.002, Z0 - 0.1 - Math.floor(i / 6) * 0.19 + 0.05 * (rnd(i) - 0.5)], [0, 0, 0], [0.013, 0.005, 0.013]])} />
  {[0, 1, 2, 3, 4].map((i) => <Caixa key={i} s={[6.42, 0.128, 0.022]} p={[-0.2, 3.02 + i * 0.112, Z0 + 0.014]} r={[0.09, 0, 0]} rd={0.005} m="madeiraPintada" c={["#ffcf7a", "#ffca70", "#ffd488"][i % 3]} o={{ eixo: 0, gasto: 0.5, sob: "#d9b27a" }} />)}<Caixa s={[6.72, 0.13, 0.05]} p={[-0.2, 3.56, Z0 + 0.03]} m="madeiraPintada" c="#fbf3e4" /><Caixa s={[6.4, 0.82, f]} p={[-0.2, 3.16, Z0 - f / 2]} m="madeiraPintada" c="#ffcf7a" o={{ eixo: 2 }} /><Caixa s={[6.86, 0.14, 0.05]} p={[-0.2, 3.55, Z0 - f - 0.01]} m="madeiraPintada" c="#fbf3e4" />{[-1, 1].map((k) => <Caixa key={k} s={[0.05, 0.14, f]} p={[-0.2 + k * 3.42, 3.55, Z0 - f / 2]} m="madeiraPintada" c="#fbf3e4" />)}</>; };
const lajeG = () => geo("laje-caminho", () => { const g = new THREE.CylinderGeometry(0.5, 0.52, 1, 40, 1), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const t = Math.atan2(a.getZ(i), a.getX(i)), k = 1 + 0.07 * Math.sin(t * 3 + 1) + 0.04 * Math.sin(t * 7); a.setX(i, a.getX(i) * k); a.setZ(i, a.getZ(i) * k); } g.computeVertexNormals(); return g; });
export const CasaFora: React.FC<{ t?: number; porta?: number; aberta?: number; dentro?: string; luz?: number; hera?: boolean; semCorreio?: boolean; semVasos?: boolean; /** só o que se vê de longe */ longe?: boolean; /** o telhado que se usa como rua (TP3): a água de telha para num parapeito baixo e atrás dela há uma laje de tábua em y 3,61, onde ficam a porta deitada e quem anda. Fundo da laje em metros */ terraco?: number }> = ({ terraco, t = 0, porta = 0, aberta = 1, dentro = "#ffd58a", luz = 0, hera, semCorreio, semVasos, longe }) => <>
  <ParedeFora x0={-3.4} x1={3.0} h={2.8} vaos={[VAO_JANELA, VAO_PORTA]} lateral={terraco ? [terraco + 0.2, terraco + 0.2] : 4} />{terraco ? <Caixa s={[6.4, 2.8, 0.06]} p={[-0.2, 1.4, Z0 - terraco + 0.03]} m="madeiraPintada" c="#ffcf7a" o={{ eixo: 0 }} /> : null}
  <Caixa s={[6.3, 2.7, 0.04]} p={[-0.2, 1.37, -0.62]} m="parede" c="#5a3f7a" sh={false} />
  <JanelaFora p={[VAO_JANELA[0], VAO_JANELA[1], 0]} t={t} aberta={aberta} luz={luz} />
  <group position={[VAO_PORTA[0], 0, 0]}><PortaFora porta={porta} dentro={dentro} /></group>
  {terraco ? <><TelhadoFora d={DT} p={PT} /><Laje f={terraco} /></> : <TelhadoFora atras />}{longe ? null : <ChamineFora />}
  {semVasos ? null : <><VasoFora p={[1.36, 0, 0.42]} s={0.55} t={t} sem={2} /><VasoFora p={[2.95, 0, 0.42]} s={0.55} t={t} flor="#ffd23f" sem={3} /></>}
  {hera ? <HeraFora t={t} longe={longe} /> : <><HeraFora t={t} ramos={7} x={[-3.3, -1.5]} h={2.2} bolas={[[-2.4, 0.33, 0.5, 1, 0.8, 0.8], [-1.85, 0.25, 0.6, 0.72, 0.6, 0.55], [-2.95, 0.27, 0.55, 0.78, 0.62, 0.6]].map(([x, y, z, a, b, c]) => ({ x, y, z, s: [a, b, c] }))} foge={[]} longe={longe} />
    <Copias geo={lajeG()} m="pedra" c="#ffffff" ms={Array.from({ length: 6 }, (_, i) => [[VAO_PORTA[0] + 0.12 * Math.sin(i * 2), 0.0, 1.0 + i * 0.62], [0, i * 1.7, 0], [0.66, 0.05, 0.44], ["#e9dcc6", "#dccbb2", "#efe5d2"][i % 3]])} /></>}
  {semCorreio ? null : <group position={[3.25, 0, 4.0]}><Caixa s={[0.08, 0.86, 0.08]} p={[0, 0.43, 0]} m="madeira" c="#8a5a34" torta={0.6} o={{ poeira: 1 }} /><Caixa s={[0.26, 0.24, 0.42]} rd={0.1} p={[0, 0.96, 0]} m="metalPintado" c="#3f7fe0" /><Caixa s={[0.024, 0.18, 0.045]} p={[0.145, 1.06, 0.1]} m="metalPintado" c="#e8453b" /><P geo={GEO.sph} p={[0, 0.98, 0.212]} s={[0.03, 0.03, 0.02]} m="latao" c="#e0b040" /></group>}
</>;
const Hoje: React.FC<{ t: number }> = ({ t }) => <Traco.Provider value={0.014}><CasaDeles t={t} semCorreio />{bolasVelhas().map((b, i) => <TM key={i} geo={GEO.sph} c={["#4fae52", "#3f9c5a", "#62bd4e"][i % 3]} p={[b.x, b.y, b.z]} s={b.s} ol={0.8} />)}<group position={[-3.2, 0.62, 4.1]}><EscadaVoHoje /></group></Traco.Provider>;
void rnd;
export const B: Record<string, Omit<Peca, "nome">> = {
  casafora: { cx: [5.2, 3.6, 2], c: [-0.6, 1.9, 1], ry: -0.4, alto: 0.12, luz: "rua", nova: ({ t }) => <><CasaFora t={t} hera semCorreio /><group position={[-3.2, 0.62, 4.1]}><EscadaVoFora t={t} /></group></>, hoje: Hoje },
  casaterraco: { cx: [5.2, 3.6, 3], c: [-0.2, 3.1, -1.2], ry: -0.45, alto: 0.42, luz: "rua", nova: ({ t }) => <><CasaFora t={t} hera semCorreio terraco={5} /><group position={[-3.2, 0.62, 4.1]}><EscadaVoFora t={t} /></group></>, hoje: Hoje },
};
