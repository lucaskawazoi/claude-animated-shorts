import React from "react";
import type { Peca } from "../Bancada";
import type { Def } from "../../v4/atuar";
import { AVO, DUDA, GIL, HEROI, LIA, MAE, NORA, TEO, TURMA } from "../../elenco/gente";
import * as M from "../../cidade/moradores";
import { PECAS as mae } from "./bancada-mae";
import { PECAS as casacos } from "./bancada-casacos";
import { Boneco, DOBRA, Dobras, Fila } from "./boneco";
import { HEROI_PIJAMA } from "./pijama";
import { vestePijama } from "./pijamas";
import { Pulseiras, vesteOficio } from "./oficios";
import { PoteNovo } from "./Pote";
import { MOLETOM } from "./moletom";
import { MOLETOM_AVESSO } from "./avesso";
import { BARRO, MOLHADO, desbotado, emEstado, junta, tinta } from "./estado";
import { curativos, glace, rasgado } from "./estragos";
import { CapaceteArte, deObra } from "./obra";
import { MACACAO } from "./mae";
import { Buque, vestirDeNoiva } from "./noiva";
import { AVENTAL46, BORDO46, Boina, Bobes, CAMISOLA, CREME46, de1946, deVestido } from "./saias";
import type { Roupa2 } from "./Corpo";
import { PECAS as lia } from "./bancada-lia";
import { PECAS as teo } from "./bancada-teo";
import { PECAS as rivais } from "./bancada-rivais";
/** o herói com outra roupa: é assim que um filme troca (o id muda junto) */
const eu = (k: string, roupa2: Roupa2): Def => ({ ...HEROI, id: `heroi-${k}`, pessoa: { ...HEROI.pessoa, roupa2: { ...HEROI.pessoa!.roupa2, ...roupa2 } } });
const ESTADOS = [eu("molhado", emEstado(MOLETOM, MOLHADO)), eu("tinta", emEstado(MOLETOM, tinta("#2f6fe0", 0.55))), eu("barro", emEstado(MOLETOM, BARRO)), eu("desbotado", emEstado(MOLETOM, desbotado(0.6)))], AVESSO = eu("avesso", MOLETOM_AVESSO);
import { PECAS as nora } from "./bancada-nora";
import { PECAS as avoHeroi } from "./bancada-avo-heroi";
const PIJ = [vestePijama(M.VELHINHO, "avo"), vestePijama(M.PREFEITO, "prefeito"), vestePijama(LIA, "pato"), vestePijama(HEROI, "azul"), vestePijama(DUDA, "canudo"), vestePijama(TEO, "xadrez"), vestePijama(MAE, "bola")];
import { PECAS as time } from "./bancada-time";
let PULS: any;
const comE = (d: Def, e: Parameters<typeof emEstado>[1]): Def => ({ ...d, id: `${d.id}-${e.k}`, pessoa: { ...d.pessoa!, roupa2: emEstado(d.pessoa!.roupa2!, e) } });
const GLACE = eu("glace", emEstado(MOLETOM, glace(0.6)));
const MAE_OBRA: Def = { ...MAE, id: "mae-obra", pessoa: { ...MAE.pessoa!, roupa2: deObra(MACACAO), Extras: (q) => <>{MAE.pessoa?.Extras ? <MAE.pessoa.Extras {...q} /> : null}<CapaceteArte sx={q.sx} /></> } };
const G46 = [de1946(LIA, BORDO46), de1946(M.MAE_BEBE, CREME46), de1946(M.VARAL_ELA, AVENTAL46), ...([["#8f2f48", "#6a5a4a", "#7a4a34"], ["#5b4636", "#5b5244", "#6b1f34"]] as const).map(([a, b, c], i): Def => { const B = [M.PIPOQUEIRO, M.MOTORISTA][i], d = de1946({ ...B, hair: "liso", hairC: "#5a3018", hairD: "#3b1d0d" }, a, b); return { ...d, pessoa: { ...d.pessoa!, Cabelo: undefined, Extras: (q) => <>{B.pessoa?.Extras ? <B.pessoa.Extras {...q} /> : null}<Boina c={c} /></> } }; })];
const VO_NOITE: Def = (() => { const d = deVestido(AVO, CAMISOLA), E = AVO.pessoa?.Extras; return { ...d, pessoa: { ...d.pessoa!, Extras: (q) => <>{E ? <E {...q} /> : null}<Bobes /></> } }; })();
const NOIVA2 = vestirDeNoiva(M.VARAL_ELA), NOIVA3 = vestirDeNoiva({ ...M.VARAL_ELA, id: "noiva-corre" }, { suja: 1, voa: 1 });
const SEXTA = eu("sexta", emEstado(MOLETOM, junta(tinta("#2f6fe0", 0.55), rasgado(1), curativos(10)))), RASGO = eu("rasgo", emEstado(MOLETOM, junta(rasgado(1), curativos(3))));
const OF1 = [vesteOficio(M.DORRY, "medico"), vesteOficio(M.BROGY, "cobrador"), vesteOficio(M.VARAL_ELE, "noivo"), vesteOficio(M.MOTORISTA, "guarda"), vesteOficio(M.PINTOR, "sineiro"), vesteOficio(M.CARTEIRO, "banda")];
/** uma linha por peça: { nome, cx: [largura, altura, fundo], nova: () => <Nova />, hoje: () => <Velha /> } */
export const PECAS: Peca[] = [
  { nome: "pote", cx: [0.27, 0.34, 0.27], nova: () => <PoteNovo p={[0, 0, 0]} /> },
  { nome: "moletom", cx: [0.62, 0.6, 0.5], c: [0, 0.52, 0], ry: 0.3, alto: 0.12, nova: ({ t }) => <Boneco d={HEROI} t={t} />, hoje: ({ t }) => <Boneco d={HEROI} t={t} /> },
  { nome: "moletom-dobra", cx: [1.9, 1.3, 0.6], c: [0, 0.68, 0], ry: 0.12, alto: 0.1, nova: ({ t }) => <Dobras d={HEROI} t={t} />, hoje: ({ t }) => <Dobras d={HEROI} t={t} /> },
  ...([["festa", 0], ["agacha", 1], ["torce", 2]] as [string, number][]).map(([n, i]): Peca => ({ nome: `moletom-${n}`, cx: [0.8, 0.9, 0.5], c: [0, i ? 0.52 : 0.72, 0], ry: 0.2, alto: 0.1, nova: ({ t }) => <Boneco d={HEROI} p={DOBRA[i]} t={t} />, hoje: ({ t }) => <Boneco d={HEROI} p={DOBRA[i]} t={t} /> })),
  { nome: "os-oito", cx: [1.5, 0.8, 0.6], c: [0, 0.6, 0], ry: 0.06, alto: 0.08, nova: ({ t }) => <Fila ds={[GIL, NORA, MAE, HEROI, LIA, AVO, DUDA, TEO]} t={t} passo={0.6} />, hoje: ({ t }) => <Fila ds={[GIL, NORA, MAE, HEROI, LIA, AVO, DUDA, TEO]} t={t} passo={0.6} /> },
  { nome: "pijama", cx: [0.62, 0.6, 0.5], c: [0, 0.46, 0], ry: 0.3, alto: 0.12, nova: ({ t }) => <Boneco d={HEROI_PIJAMA} t={t} />, hoje: ({ t }) => <Boneco d={HEROI} t={t} /> },
  ...teo, ...time,
  { nome: "turma-1", cx: [1.9, 1.1, 0.6], c: [0, 0.62, 0], ry: 0.12, alto: 0.08, nova: ({ t }) => <Fila ds={[TURMA[0], TURMA[1], TURMA[3], TURMA[4], TURMA[5]]} t={t} />, hoje: ({ t }) => <Fila ds={[TURMA[0], TURMA[1], TURMA[3], TURMA[4], TURMA[5]]} t={t} /> },
  { nome: "turma-2", cx: [1.9, 1.1, 0.6], c: [0, 0.62, 0], ry: 0.12, alto: 0.08, nova: ({ t }) => <Fila ds={TURMA.slice(6)} t={t} />, hoje: ({ t }) => <Fila ds={TURMA.slice(6)} t={t} /> },
  ...([["moradores-1", [M.PADEIRO, M.MOTORISTA, M.MAQUINISTA, M.PREFEITO, M.BOMBEIROS[0]]], ["moradores-2", [M.PINTOR, M.PIPOQUEIRO, M.MAGICO, M.CARTEIRO, M.VELHINHO]], ["moradores-3", [M.DORRY, M.BROGY, M.DONA_GATO, M.MAE_TEO, M.DONA_PEDALINHO]], ["moradores-4", [M.GOLEIRO, M.CORREDORA, M.VARAL_ELA, M.VARAL_ELE, M.MAE_BEBE]]] as [string, Def[]][]).map(([nome, ds]): Peca => ({ nome, cx: [1.9, 1.3, 0.6], c: [0, 0.78, 0], ry: 0.12, alto: 0.08, nova: ({ t }) => <Fila ds={ds} t={t} passo={0.7} />, hoje: ({ t }) => <Fila ds={ds} t={t} passo={0.7} /> })),
  ...([["passantes-1", M.PASSANTES.slice(0, 4), 0.1], ["passantes-2", M.PASSANTES.slice(4), 0.1], ["passantes-costas", M.PASSANTES, 3.0]] as [string, Def[], number][]).map(([nome, ds, ry]): Peca => ({ nome, cx: [ds.length > 4 ? 3 : 1.7, 1.3, 0.6], c: [0, 0.78, 0], ry: 0.12, alto: 0.08, nova: ({ t }) => <Fila ds={ds} t={t} passo={0.74} ry={ry} />, hoje: ({ t }) => <Fila ds={ds} t={t} passo={0.74} ry={ry} /> })),
  { nome: "moletom-estados", cx: [1.7, 1.2, 0.6], c: [0, 0.64, 0], ry: 0.12, alto: 0.08, nova: ({ t }) => <Fila ds={ESTADOS} t={t} /> },
  { nome: "moletom-arregacado", cx: [1.1, 0.7, 0.6], c: [0, 0.52, 0], ry: 0.1, alto: 0.1, nova: ({ t }) => <><Boneco d={{ ...HEROI, id: "heroi-arr", manga: 0.66 }} x={-0.34} t={t} /><Boneco d={{ ...HEROI, id: "heroi-arr2", manga: 0.66 }} x={0.34} p={DOBRA[2]} t={t} /></> },
  ...[M.PADEIRO, M.MOTORISTA, M.MAQUINISTA, M.PREFEITO, M.BOMBEIROS[0], M.PINTOR, M.PIPOQUEIRO, M.MAGICO, M.CARTEIRO, M.VELHINHO, M.MAE_BEBE, M.DONA_GATO, M.VARAL_ELA, ...OF1].map((d): Peca => ({ nome: `of-${d.id.slice(2).split(/-(?!b|e|g)/)[0]}`, cx: [0.72, 0.62, 0.5], c: [0, d.leg * d.k * 0.62 + 0.36, 0], ry: 0.15, alto: 0.08, nova: ({ t }) => <Boneco d={d} t={t} /> })),
  ...([["oficios-1", [M.PADEIRO, M.MOTORISTA, M.MAQUINISTA]], ["oficios-2", [M.PREFEITO, M.BOMBEIROS[0], M.PINTOR]], ["oficios-3", [M.PIPOQUEIRO, M.MAGICO, M.CARTEIRO]], ["oficios-4", [M.VELHINHO, M.MAE_BEBE, M.DONA_GATO]], ["oficios-5", [M.VARAL_ELA, M.CORREDORA, M.MAE_TEO]], ["oficios-6", OF1.slice(0, 3)], ["oficios-7", OF1.slice(3)]] as [string, Def[]][]).map(([nome, ds]): Peca => ({ nome, cx: [1.3, 0.8, 0.6], c: [0, 0.6, 0], ry: 0.08, alto: 0.08, nova: ({ t }) => <Fila ds={ds} t={t} passo={0.72} /> })),
  ...([["oficios-costas-1", [M.PADEIRO, M.MOTORISTA, M.MAQUINISTA, M.PREFEITO, M.BOMBEIROS[0], M.PINTOR]], ["oficios-costas-2", [M.PIPOQUEIRO, M.MAGICO, M.CARTEIRO, M.VELHINHO, M.MAE_BEBE, M.DONA_GATO]], ["oficios-costas-3", OF1]] as [string, Def[]][]).map(([nome, ds]): Peca => ({ nome, cx: [2.2, 0.9, 0.6], c: [0, 0.62, 0], ry: 0.08, alto: 0.08, nova: ({ t }) => <Fila ds={ds} t={t} passo={0.72} ry={2.95} /> })),
  { nome: "noiva", cx: [1.5, 1.35, 0.8], c: [0, 0.72, 0], ry: 0.05, alto: 0.08, nova: ({ t }) => <><Fila ds={[NOIVA2]} t={t} /><Boneco d={{ ...NOIVA2, id: "noiva-c" }} x={1.1} ry={2.9} t={t} /><group position={[-0.8, 0.5, 0]} scale={2.4}><Buque /></group></> },
  { nome: "noiva-perto", cx: [0.6, 0.55, 0.5], c: [0, 0.78, 0], ry: 0.15, alto: 0.08, nova: ({ t }) => <Boneco d={NOIVA2} t={t} /> },
  { nome: "noiva-dobra", cx: [2.2, 1.4, 0.8], c: [0, 0.7, 0], ry: 0.2, alto: 0.1, nova: ({ t }) => <Dobras d={NOIVA3} t={t} /> },
  { nome: "ano46", cx: [2.0, 1.3, 0.7], c: [0, 0.7, 0], ry: 0.05, alto: 0.08, nova: ({ t }) => <Fila ds={G46} t={t} passo={0.74} /> },
  { nome: "ano46-costas", cx: [2.0, 1.3, 0.7], c: [0, 0.7, 0], ry: 0.05, alto: 0.08, nova: ({ t }) => <Fila ds={G46} t={t} passo={0.74} ry={2.9} /> },
  { nome: "camisola", cx: [1.5, 1.2, 0.7], c: [0, 0.66, 0], ry: 0.05, alto: 0.08, nova: ({ t }) => <><Boneco d={VO_NOITE} x={-0.4} t={t} /><Boneco d={VO_NOITE} x={0.4} ry={2.7} t={t} /></> },
  { nome: "glace", cx: [1.1, 0.72, 0.6], c: [0, 0.5, 0], ry: 0.05, alto: 0.08, nova: ({ t }) => <><Boneco d={GLACE} x={-0.32} t={t} /><Boneco d={GLACE} x={0.32} ry={2.6} t={t} /></> },
  { nome: "mae-obra", cx: [1.3, 1.25, 0.7], c: [0, 0.72, 0], ry: 0.05, alto: 0.08, nova: ({ t }) => <><Boneco d={MAE_OBRA} x={-0.4} t={t} /><Boneco d={MAE_OBRA} x={0.4} ry={2.6} t={t} /></> },
  ...([["todos-molhados", MOLHADO], ["todos-tinta", tinta("#2f6fe0", 0.55)], ["todos-barro", BARRO]] as const).map(([nome, e]): Peca => ({ nome, cx: [2.6, 1.3, 0.7], c: [0, 0.62, 0], ry: 0.05, alto: 0.08, nova: ({ t }) => <Fila ds={[HEROI, LIA, TEO, DUDA, MAE, AVO, NORA, GIL].map((d) => comE(d, e))} t={t} passo={0.62} /> })),
  { nome: "lia-molhada", cx: [1.4, 0.8, 0.6], c: [0, 0.45, 0], ry: 0.05, alto: 0.08, nova: ({ t }) => <Fila ds={[comE(LIA, MOLHADO), comE(LIA, BARRO), comE(LIA, tinta("#2f6fe0", 0.55))]} t={t} passo={0.5} /> },
  { nome: "sexta", cx: [1.1, 0.72, 0.6], c: [0, 0.5, 0], ry: 0.05, alto: 0.08, nova: ({ t }) => <Fila ds={[RASGO, SEXTA]} t={t} passo={0.62} /> },
  { nome: "sexta-perna", cx: [0.34, 0.3, 0.3], c: [0, 0.2, 0], ry: 0.2, alto: 0.08, nova: ({ t }) => <Boneco d={SEXTA} t={t} /> },
  { nome: "sexta-dobra", cx: [1.9, 1.3, 0.6], c: [0, 0.68, 0], ry: 0.12, alto: 0.1, nova: ({ t }) => <Dobras d={SEXTA} t={t} /> },
  { nome: "pulseiras", cx: [0.62, 0.5, 0.5], c: [0, 0.42, 0], ry: 0.1, alto: 0.1, nova: ({ t }) => { const M9 = HEROI.pessoa!.roupa2!, SM = M9.Sobre!; const d = { ...HEROI, id: "heroi-puls", manga: 0.66, pessoa: { ...HEROI.pessoa, roupa2: PULS ??= { ...M9, Sobre: (p: any) => <><SM {...p} /><Pulseiras {...p} n={8} /><Pulseiras {...p} braco={0} n={3} cores={["#d8453b"]} /></> } } }; return <Boneco d={d as Def} t={t} />; } },
  { nome: "pijamas", cx: [2.2, 1.0, 0.6], c: [0, 0.6, 0], ry: 0.1, alto: 0.08, nova: ({ t }) => <Fila ds={PIJ} t={t} passo={0.62} /> },
  { nome: "moletom-avesso", cx: [1.1, 0.7, 0.6], c: [0, 0.52, 0], ry: 0.1, alto: 0.1, nova: ({ t }) => <><Boneco d={AVESSO} x={-0.34} t={t} /><Boneco d={{ ...AVESSO, id: "heroi-avesso2" }} x={0.34} ry={2.8} t={t} /></> },
  { nome: "moletom-costas", cx: [0.62, 0.6, 0.5], c: [0, 0.52, 0], ry: 0.3, alto: 0.2, nova: ({ t }) => <Boneco d={HEROI} ry={2.9} t={t} />, hoje: ({ t }) => <Boneco d={HEROI} ry={2.9} t={t} /> },
  ...lia,
  ...mae,
  ...casacos,
  ...nora,
  ...avoHeroi,
  ...rivais,
];
