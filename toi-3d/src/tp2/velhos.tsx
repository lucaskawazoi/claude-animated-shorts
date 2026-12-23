// TP2 · os dois velhinhos do dominó: empatados há cinquenta anos. Zeca (chapéu de palha) e Tonico (cartola).
import React from "react";
import { Def } from "../v4/atuar";
import { HEROI } from "../v4/elenco";
import { GEO, TM } from "../v4/malha";
import { PI } from "../v4/num";
import { Cartola } from "../v4/coisas-l5";
import { Gente } from "../v4/coisas-l2";
import { SETENTA, type BP } from "./gente";
const base = { ...SETENTA, paint: undefined, hood: false, cord: undefined, kind: "jacket", face: { ...HEROI.face, rx: 0.06, ry: 0.09, my: 0.29, wr: true, bags: 0.8, plaster: false, stache: "#f0f1fa", brow: "#dfe3f2", bw: 0.06, nose: 1.25 } } as any;
export const ZECA: Def = { ...base, id: "tp2-zeca", girth: 1.16, top: "#4f9a6a", topD: "#33704a", legs: "#7a6248", hair: "careca", glasses: undefined };
export const TONICO: Def = { ...base, id: "tp2-tonico", girth: 0.9, torso: 0.94, top: "#5a6fd0", topD: "#3c4b9c", legs: "#4a4668", glasses: "redondo", face: { ...base.face, stache: undefined, lip: undefined, bags: 1 } };
export const ChapeuPalha: React.FC = () => (<group position={[0, 0.27, -0.02]} rotation={[-0.12, 0, 0.05]}><TM geo={GEO.cyl} c="#f0c25a" s={[1.7, 0.05, 1.7]} /><TM geo={GEO.torF} c="#f0c25a" r={[PI / 2, 0, 0]} s={[1.7, 1.7, 1]} /><TM geo={GEO.cyl} c="#f5cf74" p={[0, 0.2, 0]} s={[1.02, 0.38, 1.02]} /><TM geo={GEO.cyl} c="#e8453b" p={[0, 0.08, 0]} s={[1.05, 0.14, 1.05]} ol={0.7} /></group>);
const faz = (d: Def, chapeu: React.ReactNode): React.FC<BP> => ({ c, at, cabeca, ...r }) => { const t0 = c.t - c.tt; return <Gente {...r} t={c.t} t0={t0} at={(x: number) => at(x - t0)} d={d} cabeca={<>{chapeu}{cabeca}</>} />; };
export const Zeca = faz(ZECA, <ChapeuPalha />), Tonico = faz(TONICO, <Cartola y={0.24} inc={0.06} />);
