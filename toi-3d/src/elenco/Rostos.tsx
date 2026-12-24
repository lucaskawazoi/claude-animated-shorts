// BANCADA DOS ROSTOS (composição ROSTOS): só a cabeça. Cada quadro é uma folha: linhas × colunas de cabeças. `quem`: avo, gil… (0 = as seis caras, antes em cima e depois embaixo; 1 = voltas; 2 = sem cabelo) ou `nus` (todos, sem cabelo nem roupa).
import React from "react";
import { useVideoConfig } from "remotion";
import { Cam, Ctx, Filme, Plano, Saida, Vivo } from "../v4/palco";
import { B, Def, F, PoseP } from "../v4/atuar";
import { V3 } from "../v4/num";
import { P0 } from "../v4/util-l2";
import { Sol } from "../v4/luz";
import * as G from "./gente";
import * as A from "./adultos";
import * as RV from "./rivais";
import { PROFA } from "../tp2b/gente";
import { corpoTurma } from "./turma-corpo";
import * as M from "../cidade/moradores";
import { morador } from "./rosto/povo";
import { ARTE, poeArte } from "../pecas/arte";
import { HSOFA, NOIVA, PADRE, VIZINHO, capitao, comum } from "../v4/gente-fila";
import { JEITOS, vestirHeroi } from "./rosto/heroi";
import { POSES, POSES_SONO } from "./rosto/caretas";
import { POSES_TURMA } from "./rosto/caretas/turma";
/** na arte 2 a amostra usa o tom da luz de cozinha: com o sol da rua a pele saía amarelada (24/12) */
export const ROSADA = { ceu: "#dcd8ff", chao: "#c98aa6", cor: "#ffece8" };
const CAR: typeof POSES = { ...POSES, ...POSES_SONO };
/** as seis caras de cada pessoa */
export const SEIS: [string, PoseP][] = [["neutro", F.neutro], ["sorriso", F.sorriso], ["susto", { ...F.susto, sweat: 0 }], ["raiva", F.bravo], ["mentira", F.mentira], ["vergonha", F.vergonha]];
/** todas as caras prontas do motor, para ver se nenhuma quebra no rosto próprio */
export const TODAS = Object.keys(F);
export type Cel = { d: Def; p?: PoseP; ry?: number; nu?: boolean; /** com o corpo (só em folha de uma linha) */ corpo?: boolean };
const Nada = () => null;
/** sem cabelo, sem óculos, sem nada na cabeça */
export const nu = (d: Def): Def => ({ ...d, id: `${d.id}-nu`, hair: "nenhum" as any, glasses: undefined, remendo: false, pessoa: d.pessoa ? { ...d.pessoa, Cabelo: Nada } : undefined });
export const folha = (cels: Cel[], cols: number, fundo = "#4b6fc4", passo = 1.32, asp = 16 / 9, alt = 1.36) => (c: Ctx): Saida => { const lins = Math.ceil(cels.length / cols), H = lins * alt, W = cols * passo, fov = 9, D = Math.max(H, W / asp) / 2 / Math.tan((fov * Math.PI) / 360), cam: Cam = { p: [0, 0, D], l: [0, 0, 0], fov };
  return { arte: ARTE.v, cam, luz: <Sol alvo={[0, 0, 0]} r={Math.max(W, H) * 0.62} {...(ARTE.v === 2 ? ROSADA : {})} />, faixa: 60, boke: 0, ao: 0.1, vin: 0, nos: (<><mesh position={[0, 0, -4]}><planeGeometry args={[60, 40]} /><meshBasicMaterial color={fundo} /></mesh>{cels.map(({ d, p, ry = 0, corpo }, i) => { const x = (i % cols - (cols - 1) / 2) * passo, y = ((lins - 1) / 2 - Math.floor(i / cols)) * alt - 0.06 - (alt - 1.36) / 2 + (corpo ? 0.73 : 0); return <Vivo key={i} soCabeca={!corpo} d={{ ...d, id: `${d.id}~${i}` }} at={() => ({ p: P0(p ?? F.neutro), w: { pos: [x, y - (d.foot + d.leg * 0.95 + d.torso + 0.48 * d.headK + d.neck), 0] as V3, ry, k: 1 } })} t={0} t0={0} cam={cam.p} q={900} seed={1} vida={0} />; })}</>) }; };
const T = (i: number): [Def, Def] => [{ ...G.TURMA_ANTES[i], id: `${G.TURMA_ANTES[i].id}-antes` }, G.TURMA[i]];
export const PARES: Record<string, [Def, Def]> = { heroi: [{ ...G.HEROI, id: "heroi-antes" }, G.HEROI], avo: [A.AVO_ANTES, A.AVO], gil: [A.GIL_ANTES, A.GIL], mae: [A.MAE_ANTES, A.MAE], nora: [A.NORA_ANTES, A.NORA], lia: [G.LIA_ANTES, G.LIA], teo: [G.TEO_ANTES, G.TEO], duda: [G.DUDA_ANTES, G.DUDA],
  caio: [RV.RIVAIS_ANTES.caio, RV.CAIO], breno: [RV.RIVAIS_ANTES.breno, RV.BRENO], tadeu: [RV.RIVAIS_ANTES.tadeu, RV.TADEU], iris: [RV.RIVAIS_ANTES.iris, RV.IRIS],
  bia: T(0), davi: T(1), ravi: T(3), cora: T(4), leo: T(5), mel: T(6), gui: T(7), yuki: T(8), beto: T(9), profa: [{ ...PROFA, id: "profa-antes", pessoa: corpoTurma("profa"), face: { ...PROFA.face, proprio: undefined } }, PROFA] };
const Z: Def = morador("zeladora", { ...PROFA, id: "zeladora", top: "#38a06a", topD: "#237048", legs: "#4b5b8a", hair: "coque", hairC: "#5a3018", hairD: "#3b1d0d", band: "#ffd23f" });
const sem = (d: Def): [Def, Def] => [{ ...d, id: `${d.id}-antes`, pessoa: corpoTurma(d.id.replace(/^m-/, "")), face: { ...d.face, ...(d.face.antes ?? {}), antes: undefined, proprio: undefined } }, d];
/** quem mora na cidade (`cidade/moradores.ts`): [com o rosto de antes, com o seu] */
export const POVO: Record<string, [Def, Def]> = Object.fromEntries(([["padeiro", M.PADEIRO], ["dorry", M.DORRY], ["brogy", M.BROGY], ["mae-teo", M.MAE_TEO], ["motorista", M.MOTORISTA], ["maquinista", M.MAQUINISTA], ["prefeito", M.PREFEITO], ["pintor", M.PINTOR], ["mae-bebe", M.MAE_BEBE], ["dona-gato", M.DONA_GATO], ["pipoqueiro", M.PIPOQUEIRO], ["magico", M.MAGICO], ["pedalinho", M.DONA_PEDALINHO], ["carteiro", M.CARTEIRO], ["corredora", M.CORREDORA], ["velhinho", M.VELHINHO], ["varal-ela", M.VARAL_ELA], ["varal-ele", M.VARAL_ELE], ["goleiro", M.GOLEIRO], ["zeladora", Z], ["velho", morador("velho", { ...G.HEROI, id: "m-velho", hairC: "#eceefa", hairD: "#b4bad6" })]] as [string, Def][]).map(([k, d]) => [k, sem(d)]));
/** folhas de uma pessoa: 0 as seis caras · 1 voltas · 2 sem cabelo · 3 de perto · 4 todas as caras do motor · 5 o cabelo em volta (frente, lado, costas). `tudo` = todas as pessoas em fila, na ordem de `PARES`, e no fim `nus` */
export const planos = (quem: string, asp: number): Plano[] => { if (quem === "tudo") return [...Object.keys(PARES), "nus"].flatMap((q) => planos(q, asp)).map((p, i) => ({ ...p, t0: i })); const L: ((c: Ctx) => Saida)[] = [];
  if (quem.startsWith("careta-em:")) { const [, k, q] = quem.split(":"), T = q.split(",").flatMap((x) => k.split(",").map((y) => ({ d: (PARES[x] ?? POVO[x])[1], corpo: true, p: CAR[y] }))); L.push(folha(T, k.split(",").length * 2, undefined, 2.4, asp, 2.5)); } // careta-em:bocejo,engole:avo,gil: a careta do herói na cara de outro
  if (quem === "fila") { const fila = [HSOFA, NOIVA, PADRE, capitao(0), VIZINHO, { ...VIZINHO, id: "noivo", hairC: "#4a2f22", face: { ...VIZINHO.face, stache: undefined, brow: "#3a241a" } }, ...Array.from({ length: 8 }, (_, i) => comum(i))]; for (const p of [{}, F.alegre, F.susto]) L.push(folha(fila.map((d) => ({ d: d as Def, p: { ...p, sweat: 0 } })), 7, undefined, 1.36, asp)); } // o elenco de `v4/gente-fila`
  if (quem.startsWith("careta-lado")) { const [, so, r = "0.5,-0.5"] = quem.split(":"), T = (so || "choque,feliz,raiva,tramando").split(",").flatMap((k) => r.split(",").map((ry) => ({ d: G.HEROI, corpo: true, ry: Number(ry), p: CAR[k] }))); for (let i = 0; i < T.length; i += 4) L.push(folha(T.slice(i, i + 4), 4, undefined, 1.75, asp, 2.5)); return L.map((f, i) => ({ id: `careta-lado-${i}`, t0: i, f })); } // careta-lado[:choque,feliz][:0.5,-0.9]: a mesma careta com o corpo virado
  if (quem.startsWith("careta-de")) { const [, so] = quem.split(":"), K = so ? so.split(",") : Object.keys(POSES_TURMA), n = 4, T = K.flatMap((k) => POSES_TURMA[k].map((p) => ({ d: (PARES[k] ?? POVO[k])[1], corpo: true, p }))); for (let i = 0; i < T.length; i += n) L.push(folha(T.slice(i, i + n), Math.min(n, T.length), undefined, 2.4, asp, 2.5)); return L.map((f, i) => ({ id: `careta-de-${i}`, t0: i, f })); } // careta-de[:lia,mae]: as duas de cada um da turma
  if (quem.startsWith("caretas")) { const [, so] = quem.split(":"), K = so ? so.split(",") : Object.keys(POSES), n = so ? K.length : 4; for (let i = 0; i < K.length; i += n) L.push(folha(K.slice(i, i + n).map((k) => ({ d: G.HEROI, corpo: true, p: CAR[k] })), Math.min(n, 4), undefined, 1.75, asp, 2.5)); L.push(folha(K.map((k) => ({ d: G.HEROI, p: CAR[k] })), 4, undefined, 1.75, asp, 1.9)); return L.map((f, i) => ({ id: `careta-${i}`, t0: i, f })); } // caretas[:nome,nome]: fileiras de quatro com o corpo; a última folha, só cabeças
  if (quem === "tres") { const T = (["hoje", "A", "B", "C"] as const).map((v) => ({ ...vestirHeroi(G.HEROI_ANTES, v), id: `heroi-${v}` })), lin = (p: PoseP, ry: number) => T.map((d) => ({ d, p: { ...p, sweat: 0 }, ry })); // o herói de hoje e os três: 0 a folha · 1 as caras · 2 as voltas · 3-6 cada um de perto
    L.push(folha([...lin(F.neutro, 0), ...lin(F.sorriso, 0), ...lin(F.neutro, 0.62), ...lin(F.sorriso, -0.62)], 4, undefined, 1.75, asp, 1.62), folha([F.susto, F.alegre, F.bravo, F.mentira, F.vergonha, JEITOS.pensa, JEITOS.entendeu, JEITOS.duvida].flatMap((p) => lin(p, 0)), 8, undefined, 1.6, asp, 1.62), folha([0, 0.7, 1.57, 2.4, 3.14].flatMap((r) => lin(F.neutro, r)), 5, undefined, 1.6, asp, 1.62), ...T.map((d) => folha([{ d }], 1, undefined, 1.8, asp, 1.75)), ...([[F.neutro, 0], [F.sorriso, 0], [F.neutro, 0.6], [F.sorriso, -0.6]] as [PoseP, number][]).map(([p, ry]) => folha(T.map((d) => ({ d, corpo: true, p: { ...p, sweat: 0 }, ry })), 4, undefined, 1.75, asp, 2.5)), folha((["A", "B", "C"] as const).flatMap((v, i) => [{ ...F.neutro, mo: 0.38, mc: 0.25, te: 0.4 }, { ...F.espanto, mo: 0.16, gx: -0.75, gy: 0.2 }, { ...F.alegre }, JEITOS.deuCerto].map((p) => ({ d: T[i + 1], p: { ...p, sweat: 0 } as PoseP, ry: 0.18 }))), 4, undefined, 1.75, asp, 1.6)); return L.map((f, i) => ({ id: `rosto-tres-${i}`, t0: i, f })); }
  if (quem.startsWith("so:")) { const [, q, cara = "neutro", v = "1"] = quem.split(":"); L.push(folha([{ d: (PARES[q] ?? POVO[q])[Number(v)], p: { ...F[cara], sweat: 0 } }], 1, undefined, 1.62, asp)); } // um retrato só: so:<quem>[:<cara>[:0 = antes]]
  else if (quem.startsWith("cara:")) { const [, k, g] = quem.split(":"), T = Object.values(g ? POVO : PARES); for (const v of [1, 0]) L.push(folha(T.map((x) => ({ d: x[v], p: { ...F[k], sweat: 0 } })), g ? 7 : 6, undefined, 1.5, asp)); } // todo mundo com a mesma cara: cara:<nome>[:povo] · 0 novo · 1 hoje
  else if (PARES[quem] ?? POVO[quem]) { const [a, b] = PARES[quem] ?? POVO[quem]; L.push(folha([a, b].flatMap((d) => SEIS.map(([, p]) => ({ d, p }))), 6, undefined, 1.32, asp), folha([a, b].flatMap((d) => [0, 0.6, 1.57, -0.9].map((ry, i) => ({ d, ry, p: i === 1 ? F.alegre : i === 3 ? F.tedio : F.neutro }))), 4, undefined, 1.4, asp), folha([a, b].flatMap((d) => [0, 0.6, 1.57].map((ry) => ({ d: nu(d), ry }))), 3, undefined, 1.32, asp), folha([{ d: a }, { d: b }], 2, undefined, 1.32, asp), folha(TODAS.map((k) => ({ d: b, p: { ...F[k], sweat: 0 } })), 9, undefined, 1.32, asp), folha([0, 0.7, 1.57, 2.4, 3.14, -1.57].map((ry) => ({ d: b, ry })), 3, undefined, 1.36, asp)); }
  else for (const f of [nu, (d: Def) => d]) for (const k of [1, 0]) L.push(folha([...Object.values(quem === "povo" ? POVO : PARES).map((x) => x[k])].map((d) => ({ d: f(d) })), quem === "povo" ? 7 : 6, undefined, 1.36, asp)); // nus (os 18) ou povo (os moradores): 0 sem cabelo, hoje · 1 sem cabelo, antes · 2 e 3 com cabelo
  return L.map((f, i) => ({ id: `rosto-${quem}-${i}`, t0: i, f })); };
export const Rostos: React.FC<{ quem: string; leve?: boolean; lista?: number[]; arte?: 1 | 2 }> = ({ quem, arte = 1, ...p }) => { poeArte(arte); const { width, height } = useVideoConfig(), L = React.useMemo(() => planos(quem, width / height), [quem, width, height]); return <Filme planos={L} fim={L.length} {...p} />; };
