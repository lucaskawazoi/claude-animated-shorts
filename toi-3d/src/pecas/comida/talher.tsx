// TALHER da casa: aço estampado barato, com cabo de plástico colorido e dois rebites, cada um de um jogo que se perdeu.
import React from "react";
import * as THREE from "three";
import { PI, V3 } from "../../v4/num";
import { P, geo, superficie } from "../formas";
import { OpM } from "../materia";
import { Est, lamina } from "./base";

/** ponta de cada dente do garfo (o mesmo encaixe do garfo velho) */
export const DENTE = (i: number): V3 => [0.084, 0.0075, (i - 1.5) * 0.0058];
const ACO = "#dfe4ea", O: OpM = { m: 0.09, r: [0.12, 0.34], gasto: 0.5, mancha: 1 };
const rebite = () => geo("rebite", () => new THREE.SphereGeometry(1, 20, 12));
/** cabo de plástico que abraça a espiga de aço; queimado na ponta que ficou perto da boca do fogão */
const CaboT: React.FC<{ a: number; b: number; y0: number; y1: number; c: string; k: string; larg?: number; aco?: string; queimado?: boolean }> = ({ a, b, y0, y1, c, k, larg = 0.0135, aco = ACO, queimado = true }) => { const at = (t: number): [number, number] => [a + (b - a) * t, y0 + (y1 - y0) * t]; const q = (t: number, w: number, e: number): Est => [...at(t), 0, w, e] as Est;
  return <><P geo={lamina(`espiga${k}`, [q(-0.14, 0.0042, 0.0022), q(0.3, 0.0046, 0.002), q(0.75, 0.0052, 0.002), q(0.985, 0.0058, 0.0019)], 30)} m="inox" c={aco} o={O} />
    {[1, -1].map((s) => <P key={s} geo={lamina(`cabo${k}${s}`, ([[0, 0.0078, 0.0026], [0.06, 0.0098, 0.0036], [0.35, 0.0104, 0.0038], [0.75, larg, 0.0042], [0.96, larg * 0.92, 0.0036], [1, larg * 0.6, 0.0026]] as V3[]).map(([t, w, e]) => { const [x, y] = at(t); return [x, y + s * (e / 2 + 0.0002), 0, w, e] as Est; }), 44, 0.72)} m="plasticoBrilho" c={s < 0 ? new THREE.Color(c).multiplyScalar(0.8).getStyle() : c} o={{ gasto: 0.32, m: 0.12, sem: s * 0.2 + k.length * 0.1 }} />)}
    {[0.24, 0.72].map((t) => { const [x, y] = at(t); return <P key={t} geo={rebite()} p={[x, y + 0.0046, 0]} s={[0.0021, 0.0007, 0.0021]} m="latao" c="#d9b25a" o={{ m: 0.05 }} />; })}
    {queimado ? <P geo={rebite()} p={[at(0.95)[0], at(0.95)[1] + 0.0036, larg * 0.24]} s={[0.0042, 0.0014, 0.003]} r={[0.25, 0, 0]} m="borracha" c="#4a2a24" o={{ m: 0.03 }} /> : null}</>; };
/** GARFO de 17 cm deitado: dentes para +x, cabo para −x, y = 0 é o tampo. `torto` = um dente que alguém usou para abrir alguma coisa */
export const GarfoNovo: React.FC<{ p?: V3; r?: V3; s?: number; c?: string; cabo?: string; torto?: number }> = ({ p, r, s = 1, c = ACO, cabo = "#e0463c", torto = 1 }) => <group position={p} rotation={r} scale={s}>
  {[0, 1, 2, 3].map((i) => { const [x, y, z] = DENTE(i), k = i === 3 ? torto : 0, z0 = (i - 1.5) * 0.0057; return <P key={i} geo={lamina(`dente${i}${k}`, [[0.041, 0.0021, z0, 0.0036, 0.0015], [0.052, 0.0021, z0, 0.0031, 0.0016], [0.066, 0.0032 + 0.0004 * k, z0, 0.0028, 0.0015], [0.077, 0.0052 + 0.0016 * k, z + 0.0006 * k, 0.0023, 0.0013], [x, y + 0.0042 * k, z + 0.0016 * k, 0.0011, 0.0009]], 30)} m="inox" c={c} o={O} />; })}
  <P geo={lamina("palma", [[-0.024, 0.0066, 0, 0.0052, 0.0022], [0.0, 0.0072, 0, 0.0054, 0.0021], [0.015, 0.0062, 0, 0.0082, 0.0018, 0.0002], [0.027, 0.0042, 0, 0.0198, 0.0015, 0.0011], [0.037, 0.0027, 0, 0.0222, 0.0014, 0.0011], [0.0455, 0.0021, 0, 0.0212, 0.0013, 0.0004]], 60)} m="inox" c={c} o={O} />
  <CaboT k="garfo" a={-0.012} b={-0.086} y0={0.0072} y1={0.0046} c={cabo} aco={c} /></group>;
const COLHERG = (e: number) => superficie(`concha${e}`, (u, v) => { const a = -u * PI * 2, c = Math.cos(a), s = Math.sin(a), q = v, larg = 0.0182 * (1 - 0.1 * c); return [0.0258 * q * c, -0.0098 * (1 - q ** 2.3), larg * q * s]; }, 72, 22, e);
/** COLHER: a concha centrada na origem (3,6 × 5 cm, borda em y = 0), cabo para −x. `leite` 0..1 enche */
export const ColherNova: React.FC<{ p?: V3; r?: V3; s?: number; leite?: number; cabo?: number; c?: string; cor?: string }> = ({ p, r, s = 1, leite = 0, cabo = 0.13, c = ACO, cor = "#2f9e86" }) => <group position={p} rotation={r} scale={s}><P geo={COLHERG(0.0011)} m="inox" c={c} o={{ ...O, lado: THREE.DoubleSide }} />
  <P geo={lamina(`hastec${cabo}`, [[-0.02, -0.0022, 0, 0.0105, 0.0014], [-0.0262, 0.0006, 0, 0.0078, 0.0019], [-0.036, 0.0062, 0, 0.0052, 0.0024], [-0.052, 0.0112, 0, 0.0048, 0.0023], [-0.064, 0.0122, 0, 0.005, 0.0022]], 40)} m="inox" c={c} o={O} />
  <CaboT k={`colher${cabo}`} a={-0.056} b={-0.023 - cabo} y0={0.0122} y1={0.0092} c={cor} aco={c} larg={0.0142} queimado={false} />
  {leite > 0 ? <P geo={superficie("leitec", (u, v) => { const a = -u * PI * 2; return [v * Math.cos(a), 0.05 * v ** 12, v * Math.sin(a)]; }, 48, 12)} p={[0, -0.0072 + 0.0066 * leite, 0]} s={[0.018 + 0.0066 * leite, 0.01, 0.0122 + 0.0054 * leite]} m="cera" c="#fffaf0" o={{ r: [0.06, 0.2], vz: [1, 0.05] }} /> : null}</group>;
/** FACA de mesa (20 cm), lâmina para +x, fio para +z */
export const FacaNova: React.FC<{ p?: V3; r?: V3; s?: number; c?: string; cabo?: string }> = ({ p, r, s = 1, c = ACO, cabo = "#e0a92c" }) => <group position={p} rotation={r} scale={s}><P geo={lamina("lamf", [[-0.012, 0.0026, 0, 0.0086, 0.0022], [0.0, 0.0024, 0.0006, 0.0118, 0.0018], [0.02, 0.0022, 0.0012, 0.0162, 0.0013], [0.07, 0.0021, 0.0016, 0.0178, 0.0012], [0.094, 0.0021, 0.0008, 0.0142, 0.0011], [0.104, 0.0021, -0.0022, 0.0062, 0.0009]], 60, 0.5)} m="inox" c={c} o={{ ...O, eixo: 0 }} /><CaboT k="faca" a={-0.006} b={-0.096} y0={0.0044} y1={0.0052} c={cabo} aco={c} larg={0.0156} /></group>;
