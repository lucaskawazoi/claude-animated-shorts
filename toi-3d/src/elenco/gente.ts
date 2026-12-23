// O elenco do TOPETE com os detalhes de cada ficha (`videos/cnv-ep2-acredita/elenco/fichas.md`, no my-hub). Quem usa: todo episódio.
import { Def } from "../v4/atuar";
import * as V from "../v4/elenco";
/** você: laço duplo da mãe, fio verde solto, tubo de pasta no bolso. Cara e silhueta são as aprovadas: não mudar */
export const HEROI: Def = { ...V.HEROI, nos: true, segredos: true };
/** a Lia: chiquinhas tortas (fez sozinha), elásticos diferentes, e um curativo igual ao dele, sem machucado embaixo */
export const LIA: Def = { ...V.LIA, torta: "#4fd0ff", face: { ...V.LIA.face, plaster: true } };
/** o Teo: cresceu e a manga ficou; curativo no boné, onde ele bate em todas as portas */
export const TEO: Def = { ...V.TEO, manga: 0.8, remendo: true };
/** a Duda: a mecha que esconde um olho, manga que tapa a mão, estrela torta que ela mesma costurou */
export const DUDA: Def = { ...V.TURMA[2], id: "duda", k: 0.535, leg: 0.64, sh: 0.275, girth: 0.8, hair: "mechao", hairC: "#ffcf4a", hairD: "#d1911a", manga: 1.3, top: "#e2352f", topD: "#a81f22", paint: "estrelaTorta", face: { ...V.TURMA[2].face, lashes: false, blush: 0.3, rx: 0.077, ry: 0.122, bw: 0.034, bl: 0.13, brow: "#a8761a" } };
