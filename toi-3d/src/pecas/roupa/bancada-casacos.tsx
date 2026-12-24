// Casacos na bancada: o do Escuro no corpo dele (só um vulto de noite, para vestir) e no herói, longe, perto, de costas e nas poses.
import React from "react";
import type { Def } from "../../v4/atuar";
import { AVO, MAE } from "../../elenco/adultos";
import { DUDA, HEROI, LIA, TEO } from "../../elenco/gente";
import { V3 } from "../../v4/num";
import { GEO, TM } from "../../v4/malha";
import type { Peca } from "../Bancada";
import { mat } from "../materia";
import { Boneco, Dobras } from "./boneco";
import { CascoEscuro, GolaEscuro, MangaLa, capaDeChuva, casacao, casaco, frio, xale } from "./casacos";
import type { Roupa2 } from "./Corpo";

const veste = (d: Def, id: string, r: Roupa2): Def => ({ ...d, id, hood: false, cord: undefined, segredos: false, nos: false, pessoa: { ...d.pessoa!, Peito: undefined, Barra: undefined, roupa2: r } as Def["pessoa"] });
const DELE = veste(HEROI, "heroi-casaco", casaco({ manga: 0.8 }));
const ABERTO = veste(HEROI, "heroi-casaco-aberto", casaco({ manga: 0.5, aberto: 0.7 }));
const FRIO = veste(HEROI, "heroi-frio", frio()), FRIO_D = veste(DUDA, "duda-frio", frio({ c: "#7a5bd0", forro: "#ffc7dc", puxa: "estrela", faixa: ["#ffc7dc", "#ffc42e"], aberto: 0.45, luvas: ["#ffc42e", "#ffc42e"] })), GRANDE = veste(MAE, "mae-casacao", casacao()), GRANDE_A = veste(MAE, "mae-casacao-a", casacao({ aberto: 0.45, cheio: 1 })), GRANDE_T = veste(MAE, "mae-casacao-t", casacao({ aberto: 1 }));
const chuva = (d: Def, id: string, o: Parameters<typeof capaDeChuva>[0] = {}) => veste(d, id, capaDeChuva({ por: d.pessoa?.roupa2, ...o }));
const CH_T = chuva(TEO, "teo-chuva", { largo: 1.3, vies: "#e2352f" }), CH_D = chuva(DUDA, "duda-chuva", { largo: 1.44 }), CH_L = chuva(LIA, "lia-chuva", { vies: "#ff6fa8" }), CH_A = chuva(DUDA, "duda-chuva-aberta", { capuz: false, aberto: 0.8, molhado: 0.2 }), XALE: Def = { ...AVO, id: "avo-xale", pessoa: { ...AVO.pessoa!, roupa2: xale(AVO.pessoa!.roupa2!) } as Def["pessoa"] };
/** vulto: só para o casaco ter em quem cair */
const Vulto: React.FC<{ t: number; ry?: number; aberto?: number }> = ({ t, ry = 0, aberto = 0 }) => { const N = mat("veludo", "#3a2c8a", { gasto: 0, em: "#20146a", ei: 0.25 }), B: V3[][] = [-1, 1].map((k) => [[k * 0.42, 2.02, 0], [k * 0.7, 1.75, 0.06], [k * 0.84, 1.38, 0.2]]); return <group rotation={[0, ry, 0]} scale={0.62}><TM geo={GEO.sph} c="#3a2c8a" mat={N} p={[0, 1.4, 0]} s={[1.02, 1.9, 1.0]} /><TM geo={GEO.sph} c="#3a2c8a" mat={N} p={[0, 2.66, 0.05]} s={[0.98, 0.84, 0.86]} />{[-1, 1].map((k) => <mesh key={k} geometry={GEO.sph} material={mat("plasticoBrilho", "#ffffff", { em: "#ffffff", ei: 0.4 })} position={[k * 0.2, 2.68, 0.42]} scale={[0.26, 0.3, 0.14]} />)}<CascoEscuro t={t} aberto={aberto} oco={aberto > 0} /><GolaEscuro />{B.map((p, i) => <React.Fragment key={i}><MangaLa pts={p} lado={i ? 1 : -1} remendo={!!i} /><TM geo={GEO.sph} c="#5a49bd" mat={mat("veludo", "#5a49bd", { gasto: 0 })} p={[p[2][0] * 1.04, 1.28, 0.24]} s={0.3} /></React.Fragment>)}</group>; };
const um = (nome: string, d: Def, ry?: number, cx: V3 = [0.8, 1.0, 0.5], c: V3 = [0, 0.56, 0]): Peca => ({ nome, cx, c, ry: 0.25, alto: 0.1, nova: ({ t }) => <Boneco d={d} t={t} {...(ry === undefined ? {} : { ry })} /> });
export const PECAS: Peca[] = [
  { nome: "casaco-escuro", cx: [1.3, 1.75, 0.8], c: [0, 0.92, 0], ry: 0.25, alto: 0.06, nova: ({ t }) => <Vulto t={t} /> },
  { nome: "casaco-escuro-costas", cx: [1.3, 1.75, 0.8], c: [0, 0.92, 0], ry: 0.25, alto: 0.06, nova: ({ t }) => <Vulto t={t} ry={Math.PI + 0.3} /> },
  um("casaco-dele", DELE), um("casaco-dele-costas", DELE, Math.PI + 0.35), um("casaco-dele-lado", DELE, 1.35),
  { nome: "casaco-aberto", cx: [1.7, 1.2, 0.6], c: [0, 0.85, 0], ry: 0.15, alto: 0.06, nova: ({ t }) => <><group position={[-0.55, 0, 0]}><Vulto t={t} aberto={1} /></group><Boneco d={ABERTO} x={0.5} t={t} /></> },
  { nome: "casaco-passo", cx: [1.5, 0.8, 0.5], c: [-0.12, 0.56, 0], ry: 0.12, alto: 0.1, nova: ({ t }) => <><Boneco d={DELE} x={-0.6} ry={0.9} p={[{ f0: [0, 0.02, 0.34], f1: [0, 0.1, -0.3], m0: [0.05, -0.4, -0.3], m1: [0.05, -0.3, 0.4] }]} t={t} /><Boneco d={DELE} x={0.35} ry={0.1} p={[{ f0: [0, 0.02, 0.3], f1: [0, 0.08, -0.3], m0: [0.15, 0.1, 0.5], m1: [0.4, 0.0, 0.1] }]} t={t} /></> },
  { nome: "casaco-dele-poses", cx: [3.2, 1.3, 0.6], c: [0, 0.62, 0], ry: 0.12, alto: 0.1, nova: ({ t }) => <Dobras d={DELE} t={t} /> },
  um("frio", FRIO), um("frio-costas", FRIO, Math.PI + 0.35), um("frio-duda", FRIO_D), { nome: "frio-poses", cx: [3.2, 1.3, 0.6], c: [0, 0.62, 0], ry: 0.12, alto: 0.1, nova: ({ t }) => <Dobras d={FRIO} t={t} /> },
  um("casacao", GRANDE, undefined, [0.9, 1.3, 0.5], [0, 0.72, 0]), um("casacao-costas", GRANDE, Math.PI + 0.35, [0.9, 1.3, 0.5], [0, 0.72, 0]), { nome: "casacao-abre", cx: [1.6, 1.3, 0.5], c: [0, 0.72, 0], ry: 0.1, alto: 0.08, nova: ({ t }) => <><Boneco d={GRANDE_A} x={-0.45} t={t} /><Boneco d={GRANDE_T} x={0.45} t={t} /></> },
  { nome: "casacao-poses", cx: [3.2, 1.4, 0.6], c: [0, 0.7, 0], ry: 0.12, alto: 0.1, nova: ({ t }) => <Dobras d={GRANDE} t={t} /> },
  um("chuva", CH_D), um("chuva-costas", CH_D, Math.PI + 0.35), { nome: "chuva-turma", cx: [2.2, 1.1, 0.5], c: [0, 0.56, 0], ry: 0.12, alto: 0.08, nova: ({ t }) => <><Boneco d={CH_T} x={-0.9} t={t} /><Boneco d={CH_L} x={-0.05} t={t} /><Boneco d={CH_A} x={0.8} t={t} /></> }, { nome: "chuva-poses", cx: [3.2, 1.3, 0.6], c: [0, 0.62, 0], ry: 0.12, alto: 0.1, nova: ({ t }) => <Dobras d={CH_D} t={t} /> },
  um("xale", XALE), um("xale-costas", XALE, Math.PI + 0.35), { nome: "xale-poses", cx: [3.2, 1.3, 0.6], c: [0, 0.62, 0], ry: 0.12, alto: 0.1, nova: ({ t }) => <Dobras d={XALE} t={t} /> },
];
