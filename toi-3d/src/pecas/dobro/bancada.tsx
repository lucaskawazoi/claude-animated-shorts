import React from "react";
import type { Peca } from "../Bancada";
import { Cx } from "../../v4/mundo";
import { GEO, Seg, TM } from "../../v4/malha";
import { Bicicleta as Velha } from "../../v4/cena11";
import { Carteira as CarteiraVelha } from "../../v4/lugar-sala";
import { Bicicleta } from "./bicicleta";
import { CarrinhoDeMao } from "./carrinho";
import { Carteira } from "./carteira";
import { Sofa } from "./sofa";
const SofaVelho: React.FC = () => <group position={[0, 0, 0.3]}><Cx s={[1.86, 0.3, 0.74]} c="#1fa58f" p={[0, 0.17, -0.3]} rd={0.06} /><Cx s={[1.86, 0.62, 0.22]} c="#1fa58f" p={[0, 0.52, -0.62]} rd={0.09} />{[-1, 1].map((s) => <Cx key={s} s={[0.24, 0.42, 0.76]} c="#178a78" p={[s * 0.98, 0.32, -0.3]} rd={0.09} />)}{[-0.42, 0.42].map((x) => <Cx key={x} s={[0.8, 0.12, 0.62]} c="#35c0a8" p={[x, 0.33, -0.24]} rd={0.05} />)}</group>;
const CarrinhoVelho: React.FC = () => <><Cx s={[0.6, 0.26, 0.74]} p={[0, 0.46, 0.05]} c="#3f8fe0" rd={0.06} /><TM geo={GEO.cyl} c="#2a2440" p={[0, 0.17, 0.52]} r={[0, 0, Math.PI / 2]} s={[0.34, 0.09, 0.34]} />{[-1, 1].map((k) => <React.Fragment key={k}><Seg a={[k * 0.06, 0.17, 0.52]} b={[k * 0.25, 0.55, -0.66]} r={0.02} c="#7a4a20" /><Seg a={[k * 0.2, 0.36, -0.18]} b={[k * 0.2, 0.0, -0.24]} r={0.02} c="#7a4a20" /></React.Fragment>)}</>;
/** as peças do teste de esforço (quatro objetos, duas versões cada; aqui está a que os leitores escolheram) */
export const PECAS: Peca[] = [
  { nome: "sofa", cx: [2.2, 0.85, 0.8], ry: 0.45, nova: () => <Sofa />, hoje: () => <SofaVelho /> },
  { nome: "bicicleta", cx: [0.56, 1.02, 1.7], ry: 1.12, alto: 0.24, nova: () => <Bicicleta acesa={1} dirige={0.18} giro={0.7} />, hoje: () => <Velha p={[0, 0, 0]} /> },
  { nome: "carrinho", cx: [0.66, 0.64, 1.4], ry: 0.95, alto: 0.38, nova: () => <CarrinhoDeMao giro={0.4} />, hoje: () => <CarrinhoVelho /> },
  { nome: "carteira", cx: [0.8, 0.76, 1.12], c: [-0.2, 0.38, -0.09], ry: 0.45, alto: 0.42, nova: () => <Carteira ry={-2} i={0} />, hoje: () => <CarteiraVelha p={[0, 0, 0]} ry={-2} raio vazia /> },
];
