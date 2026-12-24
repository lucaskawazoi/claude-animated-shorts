// O elenco do TOPETE com os detalhes de cada ficha (`videos/cnv-ep2-acredita/elenco/fichas.md`, no my-hub). Quem usa: todo episódio.
import "./cabelo";
import { Def } from "../v4/atuar";
import * as V from "../v4/elenco";
import { CORPO_DUDA } from "./duda-corpo";
import { novo } from "./adultos";
import * as cT from "./teo-corpo";
import * as cL from "./lia-corpo";
import * as cH from "./heroi-corpo";
import { CARA, corpoTurma } from "./turma-corpo";
import { vestir as rosto } from "./rosto/quem";
import { vestirHeroi } from "./rosto/heroi";
/** você: laço duplo da mãe, fio verde solto, tubo de pasta no bolso. Cara e silhueta são as aprovadas: não mudar */
export const HEROI0: Def = { ...V.HEROI, nos: true, segredos: true, id: "heroi0" };
export const HEROI_ANTES: Def = { ...novo(HEROI0, cH), id: "heroi-antes" };
export const HEROI: Def = vestirHeroi(novo({ ...HEROI0, id: V.HEROI.id }, cH));
/** a Lia: chiquinhas tortas (fez sozinha), elásticos diferentes, e um curativo igual ao dele, sem machucado embaixo */
export const LIA0: Def = { ...V.LIA, torta: "#4fd0ff", face: { ...V.LIA.face, plaster: true }, id: "lia0" };
export const LIA_ANTES: Def = { ...novo(LIA0, cL), id: "lia-antes" };
export const LIA: Def = rosto("lia", novo({ ...LIA0, id: V.LIA.id }, cL));
/** o Teo: cresceu e a manga ficou; curativo no boné, onde ele bate em todas as portas */
export const TEO0: Def = { ...V.TEO, manga: 0.8, remendo: true, id: "teo0" };
export const TEO_ANTES: Def = { ...novo(TEO0, cT), id: "teo-antes" };
export const TEO: Def = rosto("teo", novo({ ...TEO0, id: V.TEO.id }, cT));
/** a Duda: a mecha que esconde um olho, manga que tapa a mão, estrela torta que ela mesma costurou */
/** como ela era até 23/12, 16h (para a comparação) */
export const DUDA0: Def = { ...V.TURMA[2], id: "duda0", k: 0.535, leg: 0.64, sh: 0.275, girth: 0.8, hair: "mechao", hairC: "#ffcf4a", hairD: "#d1911a", manga: 1.3, top: "#e2352f", topD: "#a81f22", paint: "estrelaTorta", face: { ...V.TURMA[2].face, lashes: false, blush: 0.3, rx: 0.077, ry: 0.122, bw: 0.034, bl: 0.13, brow: "#a8761a" } };
export const DUDA_ANTES: Def = { ...DUDA0, id: "duda-antes", pessoa: CORPO_DUDA, manga: 1.22, k: 0.53, leg: 0.7, lR: 0.078, aR: 0.08, sh: 0.26, girth: 0.82, hand: 1.08, legs: "#4a69b4", face: { ...DUDA0.face, amendoa: true, rx: 0.086, ry: 0.122, th: 0.345, ey: 0.045, my: 0.242, bx: -0.12, bw: 0.036, bl: 0.15, brow: "#8a5414", falha: -1, pinta: [-0.66, 0.135], pesada: 0.84, covinha: true, gap: false, blush: 0.32, iris: "#a85a14" } };
export const DUDA: Def = rosto("duda", { ...DUDA_ANTES, id: "duda" });
export * from "./adultos";
/** a turma: rosto, orelha, nariz e tecido para cada um. Quem deriva (`{ ...TURMA[6], top }`) leva o corpo junto */
export const TURMA0 = V.TURMA;
/** com o rosto comum, para comparar */
export const TURMA_ANTES: Def[] = V.TURMA.map((d, i) => (i === 2 ? DUDA_ANTES : { ...d, face: { ...d.face, ...CARA[d.id] }, pessoa: corpoTurma(d.id) }));
export const TURMA: Def[] = TURMA_ANTES.map((d, i) => (i === 2 ? DUDA : rosto(d.id, d)));
