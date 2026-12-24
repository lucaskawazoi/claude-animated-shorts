// PROVAS: um quadro por lugar e por gesto, para conferir medida antes de filmar. Não entram no filme (ficam depois do fim).
import React from "react";
import type { Plano9 } from "./ep9";
import { FIM9 } from "./tempo";
import { V3 } from "../v4/num";
import { Alguem, Avo9, BENTO, BOLO, BRENO, COBRADOR, DUDA9, EU, Gente, Gil9, LIA9, Mae9, NOIVA9, NOIVO9, Nora9, SALA_POVO, SOLUCO, TEO9, chapeu, senta } from "./gente9";
import { CHAO, SERIO, engole, olhada, pergunta, pfff, riEu, riLia, segura, serio, serioPovo } from "./atua9";
import { ArcoIgreja, CarrinhoCob, CofreDuda, MesaBolo, Palanque, Placar, Sofa, TenisVelho, Violao } from "./coisas9";
import { NA_AVENIDA, NA_CANTINA, NA_IGREJA, NA_PADARIA, NA_PONTE, NA_RUA, NA_SUBIDA, NO_ALTO, NO_CAMPO, NO_PATIO, PredioNoAlto, SENTA_SOFA, degrau, naAr, naCozinha, naEscada, naRua, naSala, noCorredor, noQuarto, sobe } from "./lugar9";
import { ESPERA } from "../pecas/comida/ar-planta";
import { seq } from "../v4/atuar";
import { capa9 } from "./capa9";
const cam = (p: V3, l: V3, fov = 38) => ({ p, l, fov });
const POVO_SENTADO: Alguem[] = SALA_POVO.map((d, i) => ({ d, ...senta(d, [ESPERA[i][0], 0.46, ESPERA[i][1]], ESPERA[i][2], serioPovo(i)), q: 500 }));
const L: [string, Partial<Plano9>, Plano9["f"]][] = [
  ["capa", { ...NA_RUA, hora: 10 }, capa9(false)], ["capab", { ...NA_AVENIDA, hora: 10 }, capa9(true)],
  ["elenco", {}, (c) => { const k = cam([0, 1.1, 5.2], [0, 0.85, 0], 36); return naAr(k, <Gente c={c} cam={k} q={900} G={[{ d: EU, p: [-1.9, 0, 0], at: serio() }, { d: LIA9, p: [-1.25, 0, 0], at: riLia() }, { d: BRENO, p: [-0.55, 0, 0], costas: <Violao p={[0, 0, -0.3]} r={[0, Math.PI, 0.5]} s={2} /> }, { d: COBRADOR, p: [0.2, 0, 0], cab: chapeu("cobrador") }, { d: BENTO, p: [0.8, 0, 0] }, { d: DUDA9, p: [1.35, 0, 0] }, { d: NOIVA9, p: [2.0, 0, 0] }]} />, { sala: { frente: false } }); }],
  ["elenco2", {}, (c) => { const k = cam([0, 1.1, 5.2], [0, 0.85, 0], 36); return naAr(k, <Gente c={c} cam={k} q={900} G={[{ d: TEO9, p: [-1.9, 0, 0] }, { d: Mae9, p: [-1.25, 0, 0] }, { d: Avo9, p: [-0.6, 0, 0] }, { d: Gil9, p: [0.1, 0, 0] }, { d: Nora9, p: [0.75, 0, 0] }, { d: NOIVO9, p: [1.35, 0, 0] }, { d: SOLUCO, p: [2.0, 0, 0] }]} />, { sala: { frente: false } }); }],
  ["gestos", {}, (c) => { const k = cam([0, 1.0, 3.6], [0, 0.8, 0], 38); return naAr(k, <Gente c={c} cam={k} q={1200} G={[{ d: EU, p: [-1.5, 0, 0], at: () => pergunta(1)(0.32) }, { d: EU, p: [-0.75, 0, 0], at: () => engole(0)(0.25) }, { d: EU, p: [0, 0, 0], at: () => pfff(0, SERIO)(0.15), cab: BOLO() }, { d: EU, p: [0.75, 0, 0], at: () => riEu(1)(0.6) }, { d: EU, p: [1.5, 0.0, 0], at: () => seq(0, [[0, [SERIO, CHAO]]]) }]} />, { sala: { frente: false, esconde: ["bancos"] } }); }],
  ["gestos2", {}, (c) => { const k = cam([0, 1.0, 3.6], [0, 0.7, 0], 38); return naAr(k, <Gente c={c} cam={k} q={1200} G={[{ d: LIA9, p: [-1.5, 0, 0], at: () => segura([0, 9, 9])(0.6) }, { d: LIA9, p: [-0.75, 0, 0], at: () => segura([0, 1, 9])(1.6) }, { d: LIA9, p: [0, 0, 0], at: () => segura([0, 1, 2])(2.6) }, { d: LIA9, p: [0.75, 0, 0], at: () => riLia(1)(0.45) }, { d: LIA9, p: [1.5, 0, 0], at: () => olhada(-1)(1.6) }]} />, { sala: { frente: false, esconde: ["bancos"] } }); }],
  ["ar", {}, (c) => { const k = cam([1.5, 1.5, 2.3], [-0.2, 0.85, -1.4], 52); return naAr(k, <Gente c={c} cam={k} G={[...POVO_SENTADO, { d: LIA9, p: [0, 0.22, -1.93], ry: 0.3, at: segura([0, 1, 2]) }, { d: COBRADOR, p: [0, 0, -3.05], cab: chapeu("guiche") }, { d: EU, p: [0.9, 0, -1.3], ry: 3.6, at: serio(), cab: BOLO() }]} />); }],
  ["quarto", {}, (c) => { const k = cam([0.3, 1.5, 4.6], [0, 0.95, -1], 42); return noQuarto(k, <><Gente c={c} cam={k} G={[{ d: EU, p: [-0.4, 0, 0.3], at: serio() }, { d: LIA9, p: [0.6, 0, 0.3] }]} /><TenisVelho p={[-0.1, 0, 0.8]} r={[0, 0.9, 0]} cheio={1} /></>); }],
  ["sala", {}, (c) => { const k = cam([0.2, 1.3, 4.4], [0, 0.75, -0.8], 42); return naSala(k, <Gente c={c} cam={k} G={[{ d: Avo9, ...senta(SOLUCO, SENTA_SOFA(-0.65), 0, serio()) }, { d: EU, p: [0.6, 0, 0.3], at: serio() }, { d: LIA9, p: [-0.4, 0, 0.5], at: riLia() }, { d: COBRADOR, p: [1.5, 0, 0.4], ry: -0.5, cab: chapeu("carregador") }]} />); }],
  ["escada", {}, (c) => { const k = cam([2.6, 1.6, 2.2], [0, 1.2, -1.4], 46); return naEscada(k, <Gente c={c} cam={k} G={[{ d: EU, p: degrau(9), at: serio() }, { d: LIA9, p: [0.9, 0, 0.4], ry: 2.6 }]} />); }],
  ["cozinha", {}, (c) => { const k = cam([0.2, 1.4, 3.9], [0, 0.75, -0.5], 44); return naCozinha(k, <Gente c={c} cam={k} G={[{ d: EU, p: [-0.9, 0, 1.0], at: serio() }, { d: LIA9, p: [1.1, 0, 0.8] }]} />); }],
  ["corredor", {}, (c) => { const k = cam([0.3, 1.3, 7.4], [0, 1.0, 2.6], 40); return noCorredor(k, <Gente c={c} cam={k} G={[{ d: Mae9, p: [0.2, 0, 3.0], ry: 2.6 }]} />); }],
  ["rua", NA_RUA, (c) => { const k = cam([-0.5, 1.5, 6.5], [0.3, 0.9, 0], 42); return naRua(k, <><CarrinhoCob p={[1.6, 0, 0]}><Sofa p={[0, 0, 0]} /></CarrinhoCob><Gente c={c} cam={k} G={[{ d: COBRADOR, p: [-0.15, 0, 0], ry: 1.4, cab: chapeu("cobrador") }, { d: EU, p: [-2.4, 0, 0], ry: 1.2, at: serio() }]} /></>); }],
  ["padaria", NA_PADARIA, (c) => { const k = cam([1.5, 1.8, 7], [0, 1.4, 0], 48); return naRua(k, <Gente c={c} cam={k} G={[{ d: EU, p: [0, 0, 1], at: serio() }, { d: BENTO, p: [0.8, 0, 1.2] }]} />); }],
  ["padaria2", NA_PADARIA, (c) => { const k = cam([-1.5, 1.7, -2], [2, 1.2, 8], 52); return naRua(k, <><Palanque p={[3.4, 0, 6]} r={[0, -1.2, 0]} /><Gente c={c} cam={k} G={[{ d: EU, p: [0, 0, 2], ry: 3, at: serio() }]} /></>); }],
  ["avenida", NA_AVENIDA, (c) => { const k = cam([0, 1.5, 7], [0, 1.0, 0], 44); return naRua(k, <Gente c={c} cam={k} G={[{ d: COBRADOR, p: [0.7, 0, 0], ry: 1.2, cab: chapeu("cobrador") }, { d: EU, p: [-0.7, 0, 0], ry: 1.2, at: serio() }]} />); }],
  ["subida", NA_SUBIDA, (c) => { const x = 8, k = cam([x - 1, sobe(x) + 1.3, 7.5], [x + 0.5, sobe(x) + 1.0, 0], 44); return naRua(k, <><CarrinhoCob p={[x + 1.4, sobe(x + 1.4), 0]} r={[0, 0, 0.115]}><Sofa /></CarrinhoCob><Gente c={c} cam={k} G={[{ d: EU, p: [x - 1, sobe(x - 1), 0], ry: 1.2, at: serio() }]} /></>); }],
  ["subida2", NA_SUBIDA, (c) => { const x = -8, k = cam([x - 6, sobe(x - 6) + 1.2, 2.2], [x + 14, sobe(x + 14) + 2.6, -1], 40); return naRua(k, <Gente c={c} cam={k} G={[{ d: EU, p: [x, sobe(x), 0], ry: 1.9, at: serio() }]} />); }],
  ["alto", NO_ALTO, (c) => { const k = cam([3, 1.7, 9], [0, 3.0, -1.5], 56); return naRua(k, <><PredioNoAlto t={c.t} /><Gente c={c} cam={k} G={[{ d: EU, p: [0.4, 0, 2], ry: 3, at: serio() }, { d: COBRADOR, p: [-0.8, 0, 1.4], cab: chapeu("porteiro") }]} /></>); }],
  ["alto2", NO_ALTO, (c) => { const k = cam([26, 3, 16], [0, 3.2, -1.5], 50); return naRua(k, <PredioNoAlto t={c.t} />); }],
  ["igreja", NA_IGREJA, (c) => { const k = cam([1.5, 1.6, 9], [0, 1.6, 0], 46); return naRua(k, <><ArcoIgreja p={[0, 0, -3]} /><MesaBolo p={[1.7, 0, 0.6]} /><Gente c={c} cam={k} G={[{ d: NOIVA9, p: [-0.4, 0, 0.8] }, { d: NOIVO9, p: [0.5, 0, 0.3] }]} /></>); }],
  ["ponte", NA_PONTE, (c) => { const k = cam([4.4, 1.6, -6.5], [0, 1.1, 0], 50); return naRua(k, <Gente c={c} cam={k} G={[{ d: EU, p: [0, 0, 0], ry: 2.6, at: serio() }, { d: DUDA9, p: [-0.9, 0, 0], ry: 2.6 }]} />); }],
  ["patio", NO_PATIO, (c) => { const k = cam([0, 1.4, 5], [0, 0.9, 0], 42); return naRua(k, <><Gente c={c} cam={k} G={[{ d: TEO9, p: [-0.8, 0, 0], w: () => ({}) }, { d: DUDA9, p: [0.7, 0, 0] }]} /><Placar p={[0, 0.8, 0.5]} n={10} s={1.4} /><CofreDuda p={[1.4, 0, 0.6]} t={c.t} /></>); }],
  ["cantina", NA_CANTINA, (c) => { const k = cam([0.4, 1.3, 2.8], [0, 0.9, -0.5], 46); return naRua(k, <Gente c={c} cam={k} G={[{ d: Nora9, p: [0, 0, -0.4] }, { d: DUDA9, p: [-0.9, 0, 0] }]} />, { exp: 1.3 }); }],
  ["campo", NO_CAMPO, (c) => { const k = cam([0, 1.7, 9], [0, 0.9, 0], 44); return naRua(k, <Gente c={c} cam={k} G={[{ d: TEO9, p: [-0.8, 0, 0] }, { d: BRENO, p: [0.8, 0, 0], ry: -1 }]} />); }],
];
export const PROVAS: Plano9[] = L.map(([id, o, f], i) => ({ id: `z-${id}`, t0: FIM9 + 10 + i * 2, ...o, f }));
