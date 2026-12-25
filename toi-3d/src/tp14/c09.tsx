// CENA 9 · A palavra. Sem a pecinha, a palavra chega inteira: ele procura o robô atrás dele, a arquibancada estuda um teto que não existe, tudo volta com a palavra certa e a chuva dentro,
// e a mãe, do outro lado do campo, abre e fecha a boca. Ele trava com um pé no ar; a luz do olho e a chuva acabam no mesmo segundo.
import React from "react";
import { type Cam, type Ctx, type Saida, voz } from "../v4/palco";
import { Def, F, PoseP, World, seq, soma } from "../v4/atuar";
import { PI, V3, kf, kick, mix, rnd, sm } from "../v4/num";
import { P0, W, both, loc } from "../v4/util-l2";
import { Halo } from "../v4/coisas";
import { Lapis } from "../v4/coisas-l2";
import { DUDA, HEROI, LIA, TEO } from "../elenco/gente";
import { VOCE } from "../elenco/heroi";
import { POSTURA_RIVAL } from "../elenco/rivais";
import { AVO, GIL, MAE, NORA } from "../elenco/adultos";
import { AvoE, GilE, Mae, NoraE } from "../elenco/objetos-adultos";
import * as R from "../cidade/moradores";
import { ColherNova } from "../pecas/comida/talher";
import { Xicara } from "../pecas/comida/servir";
import { RegadorNovo } from "../pecas/oficio/balde";
import { CABINE } from "../pecas/campo/planta";
import { Caixa } from "../pecas/formas";
import type { Plano14, Saida14 } from "./Ep";
import { C02 } from "./c02";
import { C03B, rachaMesa } from "./c03b";
import { C04 } from "./c04";
import { C05 } from "./c05";
import { Bola14 } from "./lugar-patio";
import { AMARELO, AZUL, Bolinha, CadeiraPano, GUARDADAS, mesaDeCima } from "./lugar02";
import { CasacoVermelho, MAE_PRETA, PlantaPlastico, VIZINHO14 } from "./lugar04";
import { CAIO_JOGO, EmVolta, Estadio, EstadioP, Grama, OlhoFixo, SemPeca, luzCampo } from "./estadio";
import { BENTO_JOGO, Campo7 } from "./lugar07";
import { Chuva, EU8, Eu8, Respingos } from "./lugar08";
import { CasacoColo, LuzOlho, Motor, Pinga, Some, Respingos as Pisada, Trico, dobra, giroAte, lembra, palmaM } from "./lugar09";
import { Adulto, Gente, L, LuzCara, S, naCara, pl } from "./util14";
import { T, Tf, fala } from "./tempo";

// ---------------- onde cada um está ----------------
/** ele, a três passos do gol que acabou de fazer; ela, na linha do outro lado, saída do portão */
const HP: V3 = [23.6, 0, 0.5], MP: V3 = [3.4, 0, 16.4], DX = MP[0] - HP[0], DZ = MP[2] - HP[2], DD = Math.hypot(DX, DZ);
/** um passo dele para ela, no chão; e a direita de quem olha dele para ela */
const EX = DX / DD, EZ = DZ / DD, RYM = Math.atan2(EX, EZ), RYH = Math.atan2(-EX, -EZ);
/** o segundo em que a luz do olho e a chuva acabam */
const APAGA = T("9.20", "apaga") + 0.26, TRAVA = T("9.19", "trava") + 0.02;
const GIRO = (t: number) => giroAte(t - 398, 2.4, TRAVA - 398, APAGA - TRAVA);
const e = (...p: any[]): PoseP => Object.assign({}, ...p);
/** a chuva acaba com a luz: as últimas gotas chegam ao chão em um terço de segundo */
const CHOVE = (t: number) => 1 - sm(APAGA - 0.02, APAGA + 0.3, t);
/** encharcado: topete caído, sem gota de suor de nervoso */
const MOLHA: PoseP = { tu: 0.9, sweat: 0 }, SOLTO: PoseP = { m0: [0.14, -0.92, 0.1], m1: [0.14, -0.92, 0.1], h0: "solta", h1: "solta" };

type EleP = { c: Ctx; cam: V3; f: (u: number) => S; q?: number; diz?: [number, number]; vida?: number; k?: number; giro?: number; luz?: number; porta?: number; /** engrenagem na cabeça: só de costas ou de lado, nunca em cima do rosto */ cabeca?: boolean };
/** ele depois do raio: a portinha aberta, o motor aceso; `k` < 1 deixa ver por dentro */
const Ele: React.FC<EleP> = ({ c, cam, f, q = 1500, diz, vida = 1, k = 1, giro = GIRO(c.t), luz = 1, porta = 0.5, cabeca = true }) => <><Some k={k}><Eu8 c={c} cam={cam} f={f} q={q} diz={diz} vida={vida} treme={0} abre={porta} giro={giro} luz={luz} /></Some>{k < 0.985 ? <Motor d={EU8} c={c} cam={cam} f={f} giro={giro} luz={luz} vida={vida} cabeca={cabeca} /> : null}</>;
type CampoP = Omit<Partial<Saida14>, "cam" | "nos"> & { em: V3; r?: number; lances: EstadioP["lances"]; ceu?: number; pe?: number; chao?: number; perto?: V3; mato?: boolean; cara?: number; de?: V3; bate?: EstadioP["bate"]; tira?: ("golD" | "banco" | "alambrado")[] };
/** o campo na chuva. `mato: false` = sem a grama fina em volta da ação. `em` = onde está a ação; `perto` = de onde se mede quem do público é elenco (longe = só cópias) */
const campo = (c: Ctx, cam: Cam, nos: React.ReactNode, { em, r = 5, lances, ceu = 1, pe = 1, chao = 2.6, mato = true, bate, tira, perto, cara = 0.4, de, ...o }: CampoP): Saida14 => { const grama: [number, number] | undefined = !mato || cam.p[1] > 2.2 ? undefined : r > 10 ? [mix(cam.p[0], cam.l[0], 0.13), mix(cam.p[2], cam.l[2], 0.13)] : [em[0], em[2]], est: EstadioP = { t: c.t, mo: 1, pe, ceu, placar: [3, 4], lances, bate }; return { cam, luz: <>{luzCampo("chuva", em, r)}<LuzCara de={de ?? [cam.p[0], cam.p[1] + 1.4, cam.p[2]]} a={em} c="#e9eeff" k={cara} /></>, boke: 1.6, ao: 0.16, vin: 0.3, sat: -0.04, nevoa: ["#a4b0c8", 26, 270], ...o,
  nos: <><EmVolta.Provider value={{ cam: cam.p, semCeu: true, hora: 16, tinta: "#a9b4cc" }}><OlhoFixo.Provider value={perto ?? null}>{tira ? <Grama.Provider value={grama ?? null}><SemPeca.Provider value={tira}><Estadio {...est} /></SemPeca.Provider></Grama.Provider> : <Campo7 {...est} furo grama={grama} />}</OlhoFixo.Provider></EmVolta.Provider>{nos}<Chuva T={c.t} cam={cam} forca={CHOVE(c.t)} vento={-0.7} />{chao ? <Respingos T={c.t} cam={cam} em={[em[0], em[2]]} r={chao + 4.5} op={0.55 * CHOVE(c.t - 0.12)} /> : null}</> }; };
/** água no cabelo, na manga e na barra dele */
const aguaDele = (s: S, i = 2): V3[] => [naCara(HEROI, s, [0.02, 0.3, 0.62]), palmaM(HEROI, s, 0, 0.08), palmaM(HEROI, s, 1, 0.08), naCara(HEROI, s, [-0.1, -0.5, 0.36])].slice(0, 2 + i);
const LONGE: V3 = [0, 60, 0];

// ---------------- 9.1 a 9.5 · que robô? ----------------
// 9.1 · contente do gol, a chuva na cara, e a palavra chega inteira. Anel de luz nenhum
const euVira = (p: PoseP, ry: number, y = 0, x = HP[0], z = HP[2]): S => ({ p: P0(MOLHA, p), w: W(x, z, ry, undefined, y) });
const ROBO1 = T("9.1", "robo") - T("9.1") + 0.14;
const a1 = (c: Ctx): Saida14 => { const cam: Cam = { p: [25.35 - 0.05 * c.tt, 1.0, 1.72 - 0.03 * c.tt], l: [23.62, 0.9, 0.5], fov: 33 }, f = (u: number): S => ({ p: seq(u, [[0, [F.sorriso, MOLHA, SOLTO, { ny: 0.08, mc: 0.8 }]], [0.1, [F.esperanca, { mc: 0.5, nr: 0.12, np: -0.04, b1: 0.75 }], 0.12], [ROBO1 + 0.5, [F.sorriso, { ny: -0.35, gx: -0.75, nr: 0.05, b1: 0.6, b0: 0.3 }], 0.18], [1.35, [F.neutro, { ny: 0.4, gx: 0.8, b0: 0.5, b1: 0.5, nr: -0.04 }], 0.2]]), w: W(HP[0], HP[2], 0.92) });
  return campo(c, cam, <><Ele c={c} cam={cam.p} f={f} q={2000} diz={[T("9.1"), Tf("9.1", "robo")]} /><Pinga t={c.t} de={aguaDele(f(c.tt))} /></>, { em: HP, r: 3, lances: ["principal", "golE"], ceu: 0.4, foco: [HP[0] + 0.15, 0.98, HP[2] + 0.1], faixa: 0.7, boke: 2.2, chao: 1.6 }); };
// 9.2a · olha para trás: as costas dele, para nós. A portinha aberta, o motor aceso
const a2 = (c: Ctx): Saida14 => { const cam: Cam = { p: [26.05, 1.05, 2.95 - 0.05 * c.tt], l: [23.62, 0.74, 0.5], fov: 35 }, gira = (u: number) => sm(0.22, 0.86, u), f = (u: number): S => { const k = gira(u), an = k > 0.02 && k < 0.98; return { p: soma(seq(u, [[0, [F.neutro, MOLHA, SOLTO, { ny: 0.3, gx: 0.6, b0: 0.5, b1: 0.5 }]], [0.14, [{ ny: 0.85, gx: 0.9 }], 0.16], [0.86, [F.neutro, MOLHA, { ny: -0.55, gx: -0.7 }], 0.2], [1.24, [{ ny: 0.6, gx: 0.7, cp: 0.08 }], 0.24]]), an ? ({ f0: [0, 0.09 * Math.sin(k * PI), 0], f1: [0, 0.06 * Math.sin(k * 2 * PI) ** 2, 0] } as PoseP) : {}), w: W(HP[0], HP[2], mix(0.85, 0.85 + PI + 0.12, k)) }; };
  return campo(c, cam, <><Ele c={c} cam={cam.p} f={f} q={1500} k={mix(1, 0.8, sm(0.5, 0.95, c.tt))} porta={0.62} luz={1.1} /><Pinga t={c.t} de={aguaDele(f(c.tt), 1)} /></>, { em: HP, r: 3.4, lances: ["principal", "golE"], ceu: 0.4, foco: [HP[0], 0.85, HP[2]], faixa: 1, boke: 1.9, chao: 2.2 }); };
// 9.2b · procura de verdade: um lado, o outro, embaixo do pé. Mostra as mãos: ninguém
const NAO2 = T("9.2", "nao") - 0.13, NENHUM = T("9.2", "nenhum") - NAO2;
const a3 = (c: Ctx): Saida14 => { const RY = 0.85 + PI + 0.12, s = Math.sin(RY), co = Math.cos(RY), cam: Cam = { p: [HP[0] + 2.75 * s - 0.35 * co, 0.98, HP[2] + 2.75 * co + 0.35 * s], l: [HP[0], 0.78, HP[2]], fov: 34 }, f = (u: number): S => { const pe = sm(0.32, 0.46, u) * (1 - sm(0.62, 0.74, u)); return { p: soma(seq(u, [[0, [F.neutro, MOLHA, SOLTO, { ny: 0.7, gx: 0.8, b0: 0.5, b1: 0.5 }]], [0.3, [{ ny: 0.1, np: 0.34, gy: -0.7, gx: 0.2, cp: 0.14, m0: [0.4, -0.5, 0.2], m1: [0.4, -0.5, 0.2], h0: "aberta", h1: "aberta" }], 0.16], [NENHUM - 0.1, [F.sorriso, { np: -0.03, gy: 0, gx: 0, ny: -0.05, cp: 0, sh: 0.6, nr: 0.14, b0: 0.6, b1: 0.6, a0: 0.4, a1: 0.4, m0: [0.42, -0.36, 0.5], m1: [0.42, -0.36, 0.5] }], 0.18], [NENHUM + 0.45, [{ sh: 0.1, nr: 0.05 }], 0.2]]), { f1: [0, 0.3 * pe, 0.12 * pe], p1: -0.4 * pe, rol: -0.06 * pe }), w: W(HP[0], HP[2], RY) }; };
  return campo(c, cam, <><Ele c={c} cam={cam.p} f={f} q={1800} /><Pinga t={c.t} de={aguaDele(f(c.tt))} /></>, { em: HP, r: 3.4, lances: ["frente"], ceu: 0.4, foco: [HP[0], 0.9, HP[2]], faixa: 1.1, boke: 1.8, chao: 2, perto: LONGE }); };
// 9.3 · olha para a arquibancada. O sorriso ainda está lá quando o olho entende
const RYA = Math.atan2(-15.6, -21.4), ARQ = T("9.3", "arquibancada") - T("9.3") + 0.14;
const a4 = (c: Ctx): Saida14 => { const s = Math.sin(RYA), co = Math.cos(RYA), cam: Cam = { p: [HP[0] + 1.62 * s - 0.5 * co, 1.02, HP[2] + 1.62 * co + 0.5 * s], l: [HP[0], 1.02, HP[2]], fov: 33 }, f = (u: number): S => ({ p: seq(u, [[0, [F.sorriso, MOLHA, SOLTO, { ny: 0.55, gx: 0.7, np: 0.03, b0: 0.4, b1: 0.4 }]], [0.2, [{ ny: 0.05, gx: 0.1, np: -0.1, gy: 0.35 }], 0.24], [0.62, [{ gx: -0.6, ny: -0.18, mc: 0.5 }], 0.2], [ARQ - 0.05, [F.neutro, { gx: 0.5, ny: 0.14, np: -0.12, gy: 0.4, b0: 0.55, b1: 0.55, a0: 0.35, a1: 0.35, mo: 0.06, mr: 0.6 }], 0.22]]), w: W(HP[0], HP[2], mix(RYA + 0.35, RYA, sm(0.05, 0.4, u))) });
  return campo(c, cam, <><Ele c={c} cam={cam.p} f={f} q={2100} /><Pinga t={c.t} de={aguaDele(f(c.tt))} /></>, { em: HP, r: 2.6, lances: ["frente"], ceu: 1, foco: [HP[0] + 0.12 * s, 0.98, HP[2] + 0.12 * co], faixa: 0.6, boke: 2.3, chao: 0, perto: LONGE }); };
// 9.4a · A IMAGEM: duas mil pessoas olhando para um teto que não existe. Ele, de costas, pequeno na beira. O plano dura
const T4A = 405.02, T4B = 407.14;
const a5 = (c: Ctx): Saida14 => { const cam: Cam = { p: [HP[0] + 4.4 - 0.16 * c.tt, 1.1, HP[2] + 7.85 - 0.28 * c.tt], l: [9.6, 2.95, -23.5], fov: 17.5 }, f = (u: number): S => ({ p: seq(u, [[0, [F.neutro, MOLHA, SOLTO, { ny: 0.1, np: -0.08 }]], [0.75, [{ ny: 0.34, np: -0.1 }], 0.4], [1.5, [{ ny: -0.24 }], 0.45]]), w: W(HP[0], HP[2], RYA) });
  return campo(c, cam, <><Ele c={c} cam={cam.p} f={f} q={900} k={0.84} porta={0.62} luz={1.15} /><Pinga t={c.t} de={aguaDele(f(c.tt), 1)} />
    <Gente c={c} cam={cam.p} d={TEO} seed={11} q={500} f={() => ({ p: P0(F.nervoso, { puff: 1, mo: 0, np: -0.5, gy: 0.9, m0: [0.02, -0.5, 0.5], m1: [0.02, -0.5, 0.5], h0: "punho", h1: "punho" }), w: W(CABINE.p[0] - 0.05, CABINE.p[2] - 0.02, 0.3, undefined, CABINE.p[1]) })} /></>, { em: [HP[0], 0.4, HP[2]], r: 4, lances: ["principal", "golE"], ceu: mix(0.35, 1, sm(0.05, 0.62, c.tt)), foco: 30, faixa: 26, boke: 0.8, chao: 3.4, cara: 0.25, de: [30, 9, 10], vin: 0.26 }); };
// 9.4b · a primeira fila: cada um com o seu disfarce, sempre o mesmo, todos ao mesmo tempo, com a chuva na cara
const FX = 9.6, FZ = -16.9;
/** a cara de quem estuda um teto debaixo de chuva: olho apertado, piscando a água */
const CIMA = (k: number, u: number, np = -0.5): PoseP => ({ np: np - 0.16 - 0.05 * rnd(k * 3), gy: 1.15, gx: 0.22 * Math.sin(u * 0.9 + k), ny: 0.22 * (rnd(k * 7) - 0.5), nr: 0.05 * Math.sin(u * 1.3 + k * 2), cp: -0.12, sweat: 0, o0: 0.72, o1: 0.72, b0: 0.35, b1: 0.35, a0: 0.4, a1: 0.4 });
type Um = { d: Def; x: number; z: number; ry?: number; seed: number; q?: number; p: (u: number) => PoseP; w?: Partial<World>; de?: React.FC<any>; a?: any; com?: (s: S, u: number) => React.ReactNode };
const FILA: Um[] = [
  { d: VIZINHO14, x: -2.7, z: 0, seed: 21, q: 1000, p: (u) => e(F.nervoso, { mo: 0 }, CIMA(1, u), { m0: [-0.08, 0.02 + 0.03 * Math.sin(u * 3), 0.7], h0: "punho", m1: [-0.16, -0.42, 0.62], h1: "punho" }), com: (s, u) => { const a = palmaM(VIZINHO14, s, 0), b = palmaM(VIZINHO14, s, 1); return <><RegadorNovo p={a} r={[0, -0.25, -0.42 - 0.05 * Math.sin(u * 3)]} s={0.6} /><PlantaPlastico p={[b[0] + 0.02, b[1] - 0.06, b[2] + 0.05]} s={0.62} /></>; } },
  { d: NORA, x: -1.52, z: 0, seed: 8, q: 1000, de: NoraE, a: () => ({ pano: "mao" }), p: (u) => e(F.mentira, CIMA(2, u), { gx: 0.2, m0: [-0.2 + 0.05 * Math.sin(u * 17), -0.1, 0.62], h0: "punho", m1: [-0.2, -0.12, 0.62], h1: "punho" }), com: (s) => { const b = palmaM(NORA, s, 1); return <ColherNova p={[b[0] - 0.02, b[1] + 0.05, b[2] + 0.04]} r={[0.5, 0, PI / 2 + 0.7]} s={1.5} />; } },
  { d: R.PREFEITO, x: -0.42, z: 0.05, seed: 33, q: 1000, p: (u) => e(F.mentira, CIMA(3, u, -0.44), { gx: -0.2, m0: [-0.3, -0.02 + 0.04 * Math.sin(u * 9), 0.46], m1: [-0.36, -0.16 - 0.04 * Math.sin(u * 9), 0.5], h0: "punho", h1: "punho" }), com: (s, u) => { const j = palmaM(R.PREFEITO, s, 0), k = palmaM(R.PREFEITO, s, 1); return <Caixa s={[0.085, 0.3, 0.014]} rd={0.006} p={[(j[0] + k[0]) / 2, (j[1] + k[1]) / 2 - 0.05, Math.min(j[2], k[2]) - 0.015]} r={[0.12, 0, 0.05 * Math.sin(u * 9)]} m="algodao" c="#ffc42a" />; } },
  { d: GIL, x: 0.76, z: 0, seed: 9, q: 1000, de: GilE, p: (u) => e(F.tedio, CIMA(4, u, -0.42), { o0: 0.7, o1: 0.7, m0: [-0.1, -0.16, 0.64], h0: "punho", m1: [0.14, -0.9, 0.1], h1: "solta" }), com: (s, u) => { const a = palmaM(GIL, s, 0), p: V3 = [a[0], a[1] + 0.05, a[2] + 0.06]; return <><Xicara p={p} s={2.1} t={u} /><Pinga t={u + 40} de={[[p[0] - 0.09, p[1] + 0.03, p[2] + 0.06], [p[0] + 0.1, p[1] + 0.02, p[2] + 0.05], [p[0], p[1], p[2] + 0.12]]} s={1.3} /></>; } },
  { d: CAIO_JOGO, x: 1.72, z: 0.02, seed: 60, q: 1000, p: (u) => e(POSTURA_RIVAL.caio, F.espanto, CIMA(5, u, -0.4), { mo: 0.16, m1: [-0.2, 0.5, 0.6], h1: "aberta", m0: [0.16, -0.85, 0.05], h0: "solta" }) },
  { d: AVO, x: -1.98, z: 0.78, seed: 3, q: 1100, de: AvoE, p: (u) => e(F.sorriso, CIMA(6, u, -0.42), { mc: 1, mw: 0.62, m0: [-0.06, -0.3 + 0.03 * Math.sin(u * 19), 0.6], m1: [-0.06, -0.3 - 0.03 * Math.sin(u * 19), 0.6], h0: "punho", h1: "punho" }), com: (s, u) => <Trico a={palmaM(AVO, s, 0)} b={palmaM(AVO, s, 1)} t={u} /> },
  { d: BENTO_JOGO, x: -0.95, z: 0.82, seed: 53, q: 1200, p: (u) => e(seq(u, [[0, [F.triste, { tears: 0.2, ny: 0.85, gx: 0.9, np: 0, ...both([-0.24, -0.3, 0.6], "punho") }]], [1.05, [F.nervoso, { mo: 0, sweat: 0, np: -0.62, gy: 1.1, ny: 0.05, gx: 0 }], 0.18]])) },
  { d: DUDA, x: 0.06, z: 0.86, seed: 61, q: 1200, p: (u) => e(F.nervoso, CIMA(7, u, -0.36), { mv: 0, mo: 0.16, te: 0.9, mw: 0.44, m1: [-0.3, 0.26, 0.64], h1: "pinca", m0: [0.12, -0.9, 0.12], h0: "punho" }), com: (s) => { const b = naCara(DUDA, s, [0.02, -0.27, 0.58]); return <Lapis p={b} r={[0, 0.25, PI / 2 + 0.12]} s={1.5} />; } },
  { d: LIA, x: 1.18, z: 0.84, seed: 4, q: 1200, p: (u) => e(F.shh, CIMA(8, u, -0.52), { mo: 0.5, mr: 0.4, mw: 0.5, li: 1, o0: 0.4, o1: 0.4, ...both([0.05, -0.62, -0.42], "solta") }) },
];
const a6 = (c: Ctx): Saida14 => { const x = FX - 0.62 + 0.11 * c.tt, cam: Cam = { p: [x + 0.1, 1.32, FZ + 5.35], l: [x, 1.1, FZ + 0.2], fov: 32 };
  return campo(c, cam, FILA.map((g, k) => { const f = (u: number): S => ({ p: P0(g.p(u)), w: { ...W(FX + g.x, FZ + g.z, g.ry ?? 0.03 * (k % 3) - 0.03), ...g.w } }), r = { c, cam: cam.p, f, seed: g.seed, q: g.q }; return <React.Fragment key={k}>{g.de ? <Adulto de={g.de} a={g.a} {...r} /> : <Gente d={g.d} {...r} />}{g.com?.(f(c.tt), c.t)}<Pinga t={c.t + k} de={[naCara(g.d, f(c.tt), [0.1, -0.44, 0.4])]} s={0.9} /></React.Fragment>; }), { em: [FX, 0.8, FZ + 0.4], r: 4.4, mato: false, lances: ["principal"], foco: [x, 1.2, FZ + 0.5], faixa: 1.6, boke: 1.5, chao: 3, perto: [FX, 1, 2], cara: 0.5, de: [FX + 1, 4.5, FZ + 9] }); };
// 9.5 · do teto que não tem: só ele, procurando também. A câmera sobe e não acha onde parar
const a7 = (c: Ctx): Saida14 => { const k = c.tt, cam: Cam = { p: [HP[0] + 0.35, 4.5 + 1.5 * k, HP[2] + 0.95], l: [HP[0] + 0.02, 0.9, HP[2] - 0.16], fov: 36 }, f = (u: number): S => ({ p: seq(u, [[0, [F.espanto, MOLHA, { mo: 0.12, o0: 1, o1: 1, np: -0.98, gy: 0.95, m0: [0.2, -0.86, 0.14], m1: [0.2, -0.86, 0.14], h0: "aberta", h1: "aberta", cp: -0.12 }]], [0.42, [F.neutro, { gx: 0.5, np: -0.94, b0: 0.5, b1: 0.5, a0: 0.4, a1: 0.4, mc: -0.1 }], 0.24], [0.86, [{ gx: -0.2, np: -0.8, a0: 0.6, a1: 0.6 }], 0.3]]), w: W(HP[0], HP[2], 0.3) });
  return campo(c, cam, <Ele c={c} cam={cam.p} f={f} q={1700} />, { em: HP, r: 4, lances: ["frente"], foco: [HP[0], 1.1, HP[2]], faixa: 2.4, boke: 1.2, chao: 3.6, cara: 0.6 }); };

// ---------------- 9.6 · a palavra certa ----------------
/** as palavras que ele guardou em amarelo viram azul, uma por palavra da voz */
const VIRA = [T("9.6", "tudo"), T("9.6", "volta"), T("9.6", "com"), T("9.6", "a"), T("9.6", "palavra"), T("9.6", "certa")], T6 = T("9.6") - 0.1;
const BOLAS: [number, number, number][] = [[-0.62, 0.34, 0.12], [0.6, 0.5, 0.05], [-0.5, -0.16, 0.36], [0.64, 0.06, 0.26], [-0.3, 0.72, 0.0], [0.42, -0.24, 0.42]];
const a8 = (c: Ctx): Saida14 => { const RY = RYA + 0.1, s = Math.sin(RY), co = Math.cos(RY), cam: Cam = { p: [HP[0] + (1.72 - 0.1 * c.tt) * s, 1.02, HP[2] + (1.72 - 0.1 * c.tt) * co], l: [HP[0], 1.03, HP[2]], fov: 34 }, entra = T("9.6", "certa") + 0.2;
  const f = (u: number): S => { return { p: seq(u, [[0, [F.neutro, MOLHA, SOLTO, { b0: 0.4, b1: 0.4, a0: 0.3, a1: 0.3, np: -0.02 }]], ...VIRA.map((q, i) => [q - T6 + 0.05, [{ gx: -BOLAS[i][0] * 1.2, gy: BOLAS[i][1] * 0.9, ny: -BOLAS[i][0] * 0.3, mo: 0.03 * i, mr: 0.6, o0: 1 + 0.03 * i, o1: 1 + 0.03 * i }], 0.12] as any), [entra - T6 + 0.1, [F.espanto, { gx: 0, gy: 0, ny: 0, np: 0.02, mo: 0.14, o0: 1.12, o1: 1.12, a0: 0.5, a1: 0.5, b0: 0.6, b1: 0.6 }], 0.12]]), w: W(HP[0], HP[2], RY) }; };
  const cen = naCara(HEROI, f(c.tt), [0, 0, 0]), ore0 = naCara(HEROI, f(c.tt), [-0.6, -0.02, -0.05]), ore1 = naCara(HEROI, f(c.tt), [0.6, -0.02, -0.05]), k = sm(entra, entra + 0.3, c.t) ** 1.6;
  return campo(c, cam, <><Ele c={c} cam={cam.p} f={f} q={2100} /><Pinga t={c.t} de={aguaDele(f(c.tt))} />{BOLAS.map(([x, y, z], i) => { const ore = x < 0 ? ore0 : ore1, a = i * 1.7 + c.t * 0.8, nasce = sm(-0.05 + 0.05 * i, 0.22 + 0.05 * i, c.tt), v = c.t - VIRA[i], az = v >= 0, X = x * 0.62 + 0.03 * Math.sin(a), Y = y * 0.62 + 0.03 * Math.cos(a * 1.3), Z = z + 0.2, q: V3 = [cen[0] + X * co + Z * s, cen[1] + Y, cen[2] - X * s + Z * co], de: V3 = [mix(ore[0], q[0], nasce), mix(ore[1], q[1], nasce), mix(ore[2], q[2], nasce)], p: V3 = [mix(de[0], ore[0], k), mix(de[1], ore[1], k), mix(de[2], ore[2], k)]; return <React.Fragment key={i}><Bolinha p={p} cam={cam.p} c={az ? AZUL : AMARELO} r={0.036 * nasce * (1 - 0.75 * k) * (1 + 0.5 * kick(v, 14, 7) * (az ? 1 : 0))} brilho={az ? 0.6 : 0.4} />{az && v < 0.3 ? <Halo p={p} s={0.5 * (0.4 + 2 * v)} c="#7fc8ff" op={0.8 * (1 - v / 0.3)} cam={cam.p} /> : null}</React.Fragment>; })}</>, { em: HP, r: 2.6, lances: ["frente"], foco: [HP[0] + 0.15 * s, 1.0, HP[2] + 0.15 * co], faixa: 0.6, boke: 2.4, chao: 0, perto: LONGE, vin: 0.36 }); };

// ---------------- 9.7 a 9.11 · tudo volta, do mesmo ângulo, com a boca de sempre ----------------
/** «Esse robô é de pilha ou de tomada?» em cima de «Esse menino é de pilha ou de tomada?» */
const P7: [number, number][] = [[T("9.7"), T("2.2")], [T("9.7", "robo"), T("2.2", "menino")], [T("9.7", "e", 1), T("2.2", "e", 1)], [T("9.7", "pilha"), T("2.2", "pilha")], [T("9.7", "tomada"), T("2.2", "tomada")], [Tf("9.7"), Tf("2.2", "tomada")]];
const b1 = (c: Ctx): Saida14 => lembra(C02, "2.2a", c, dobra(P7, c.t), { some: 0.86, chao: [-2.0, 0, -2.0] });
const V7 = T("4.7", "um"), P8: [number, number][] = [[T("9.8"), V7], [T("9.8", "quarto"), T("4.7", "quarto")], [T("9.8", "volta"), T("4.7", "volta")], [T("9.8", "e"), T("4.7", "e", 1)], [T("9.8", "robo"), T("4.7", "menino")], [T("9.8", "obedece"), T("4.7", "obedece")], [Tf("9.8"), Tf("4.7") - 0.04], [Tf("9.8") + 0.4, Tf("4.7") + 0.02]];
const b2 = (c: Ctx): Saida14 => lembra(C04, "4.7b", c, dobra(P8, c.t));
/** ele não ri por educação desta vez: escuta, e olha para o chão */
const b3 = (c: Ctx): Saida14 => { const t0 = T("4.7", "e", 1) - 0.08, ob = T("4.7", "obedece") - t0; return lembra(C04, "4.7c", c, dobra(P8, c.t), { some: 0.74, cabeca: false, f: (f) => (u) => { const s = f(u), k = sm(ob - 0.1, ob + 0.35, u); return { ...s, p: soma(s.p, { np: 0.16 * k, gy: -0.7 * k, a0: 1 * k, a1: 1 * k, b0: 0.3 * k, b1: 0.3 * k, mc: -0.45 * k }) }; }, chao: [0.9, 0, 1.6] }); };
const T9A = T("9.9") - 0.1, T9B = T("9.9", "a", 1) - 0.1, T9C = T("9.9", "os") - 0.1, T10 = T("9.10") - 0.1, T10B = T("9.10", "nao", 1) - 0.08, T11 = T("9.11") - 0.1, T12 = T("9.12") - 0.12, RAC = T("3.22", "racha"), MAIS = T("5.11", "mais") - 0.08;
const b4 = (c: Ctx): Saida14 => lembra(C03B.map((p) => p.id === "q3.22" ? { ...p, f: rachaMesa([0, 1, 8]) } : p), "3.22", c, dobra([[T9A, RAC - 0.16], [T9B, RAC + 0.74]], c.t), { some: 0.64, luz: 1.2, cabeca: false });
const b5 = (c: Ctx): Saida14 => lembra(C05, "5.11", c, dobra([[T9B, MAIS - 0.12], [T9C, MAIS + 0.62]], c.t), { some: 0.54, luz: 1.2, cabeca: false, frio: 1.6 });
// 9.9c · os quatro gols, vistos de dentro da rede: quatro vezes ele, cada vez menos
const GOLS: [number, number, number, number][] = [[-1.7, -1.35, 1.7, 0.86], [1.5, 1.2, 0.62, 0.72], [-0.5, -0.35, 1.25, 0.6], [0.75, 0.55, 0.95, 0.5]], PASSO9 = 0.265, chute = (p: PoseP = {}): PoseP => e(F.determinado, MOLHA, { te: 0, f1: [0.04, 0.42, 0.72], p1: 0.5, f0: [0.04, 0.04, -0.06], p0: 0.5, pit: -0.16, cp: 0.1, cy: -0.25, m0: [0.7, -0.1, 0.4], m1: [0.62, -0.3, -0.45], h0: "aberta", h1: "aberta", np: 0.06 }, p);
const b6 = (c: Ctx): Saida14 => { const cam: Cam = { p: [30.6, 1.45, 0.35], l: [23.2, 0.86, 0], fov: 40 }, i0 = Math.min(3, Math.floor(c.tt / PASSO9)), u0 = c.tt - i0 * PASSO9 - 0.13, g = GOLS[i0], fo = u0 > 0 ? 0.75 * Math.exp(-u0 * 7) * (0.7 + 0.3 * Math.cos(u0 * 26)) : 0;
  return campo(c, cam, GOLS.map(([z, zb, y, k], i) => { const u = c.tt - i * PASSO9; if (u < 0) return null; const f = (v: number): S => ({ p: P0(chute()), w: { ...W(23.4 - 0.15 * i, z, PI / 2 + 0.1 * (zb - z)) } }), b = Math.min(1, u / 0.13), q = Math.max(0, u - 0.13), bx = mix(24.1, 28.0, b) - (q > 0 ? 0.35 * Math.min(1, q * 4) : 0), by = q > 0 ? Math.max(0.13, y - 4.9 * q * q) : mix(0.25, y, b); return <React.Fragment key={i}><Ele c={c} cam={cam.p} f={f} q={900} vida={0} k={k * (i === i0 ? 1 : 0.7)} luz={i === i0 ? 1 : 0.6} porta={0.1} cabeca={false} /><Bola14 p={[bx, by, mix(z, zb, b)]} s={0.23} r={[u * 9, u * 7, u * 12]} /></React.Fragment>; }), { em: [23.4, 0, 0], r: 5, tira: ["alambrado"], lances: ["golE", "principal"], ceu: 0, pe: 1, bate: [(g[1] + 2.2) / 4.4, 1 - g[2] / 2.3, fo], foco: 7.2, faixa: 3.4, boke: 1.2, chao: 4, perto: LONGE, vin: 0.36, sat: -0.16 }); };
const b7 = (c: Ctx): Saida14 => lembra(C03B, "3.25", c, dobra([[T10, T("3.25") + 0.12], [T10B, T("3.25") + 0.92]], c.t), { some: 0.44, luz: 1.25, cabeca: false });
const b8 = (c: Ctx): Saida14 => lembra(C05, "5.24", c, dobra([[T10B, T("5.24") + 1.02], [T11, T("5.24") + 1.92]], c.t), { some: 0.34, luz: 1.25, cabeca: false, frio: 1.6 });
// 9.11 · as cadeiras vão embora de nove em nove. Foi o motor: sobra só ele, girando; e nem isso
const FORA9 = [T("9.11", "nao"), T("9.11", "foi"), T("9.11", "voce")], MOTOR = T("9.11", "motor");
const sala = (c: Ctx): Saida => { const n = 27 - 9 * FORA9.filter((q) => c.t >= q + 0.16).length, indo = FORA9.findIndex((q) => c.t >= q - 0.02 && c.t < q + 0.16), k = indo < 0 ? 1 : 1 - sm(0, 0.18, c.t - FORA9[indo] + 0.02), fixo = indo < 0 ? n : n - 9, ele = (u: number): S => ({ p: seq(u, [[0, [F.neutro, MOLHA, SOLTO, { np: 0.06 }]], [0.3, [{ ny: 0.75, gx: 0.8 }], 0.2], [0.62, [{ ny: -0.75, gx: -0.8 }], 0.24], [1.0, [F.murcha, { ny: 0, gx: 0, np: 0.24 }], 0.24]]), w: W(0, 1.95, PI) });
  return mesaDeCima(c, fixo, { alto: 0.92, ele, filhos: indo < 0 ? null : <Some k={k}>{GUARDADAS.slice(fixo, fixo + 9).map(([x, z, r], i) => <CadeiraPano key={i} i={fixo + i} p={[x, 0.06 * (1 - k), z]} ry={r} />)}</Some> }); };
const b9 = (c: Ctx): Saida14 => lembra([{ id: "qsala", t0: T11, f: sala }], "sala", c, c.t, { some: 0.26 * (1 - sm(MOTOR - 0.05, MOTOR + 0.3, c.t)), giro: giroAte(c.t - 398, 3.2, MOTOR + 0.55 - 398, 0.6), luz: 0.9 * (1 - sm(MOTOR + 0.85, MOTOR + 1.3, c.t)), chao: [0, 0, 1.7], chuva: 1 });

// ---------------- 9.12 a 9.14 · a frase da mãe ----------------
// O corpo dela, debruçado, é o guarda-chuva: na cama não chove
const naCama = (x: number, _y: number, z: number) => x > -2.5 && x < -0.45 && z < -0.36, T2V = T("4.2") - 0.14, BOAV = T("4.2", "boa"), MENV = T("4.2", "menino"), T13 = T("9.13") - 0.1, T14 = T("9.14") - 0.1, DEITA: PoseP = { fx: -PI / 2, np: 0.5, ag: 0, ny: 0.32, m0: [0.04, -0.95, 0.02], m1: [0.04, -0.95, 0.02], tu: 0.4 };
const P12: [number, number][] = [[T12, T2V + 1.12], [T13 + 0.1, BOAV - 0.02], [T("9.13", "noite"), T("4.2", "noite", 1)], [T("9.13", "meu"), T("4.2", "meu")], [T("9.13", "menino"), MENV], [Tf("9.13"), Tf("4.2", "menino")], [T14 + 4, Tf("4.2", "menino") + 1]];
/** o olho não sai da boca dela */
const espera = (u: number): PoseP => seq(u, [[0, [F.esperanca, DEITA, { mc: 0, mw: 0.42, gx: -0.5, gy: 0.4, ny: -0.12, a0: 0.5, a1: 0.5, b0: 0.4, b1: 0.4, o0: 1.1, o1: 1.1 }]], [1.1, [{ nr: 0.05, b0: 0.6, b1: 0.6 }], 0.3], [2.1, [{ nr: -0.03, sh: 0.3 }], 0.3]]);
const d1 = (c: Ctx): Saida14 => { const k = sm(0, 2.9, c.tt); return lembra(C04, "4.2a", c, dobra(P12, c.t), { some: 0.42, cabeca: false, giro: GIRO(c.t), luz: 1.2, seco: naCama, frio: 0.8, cam: (s) => ({ ...s, p: [mix(0.42, 0.14, k), mix(1.66, 1.56, k), mix(-0.98, -0.97, k)], l: [mix(-1.8, -1.84, k), mix(1.02, 0.96, k), mix(-0.86, -0.92, k)] }), f: (f) => (u) => ({ p: { ...f(u).p, ...espera(c.tt) }, w: f(u).w }) }); };
// 9.13 · só ela, da altura do travesseiro. Boa noite, meu… menino. A boca é a mesma
const d2 = (c: Ctx): Saida14 => lembra(C04, "4.2a", c, dobra(P12, c.t), { frente: true, some: 0, luz: 0, seco: naCama, frio: 0.55, cam: (s) => ({ ...s, p: CAM13.p, l: CAM13.l, fov: 42 - 1.2 * c.tt }) });
const CAM13: { p: V3; l: V3 } = { p: [-0.72, 1.02, -1.62], l: [-1.3, 1.32, -0.79] };
// 9.14 · essa não muda. E ele volta inteiro
const SEMPRE = T("9.14", "menino") - T14, d3 = (c: Ctx): Saida14 => { const k = mix(0.42, 1, sm(0.5, SEMPRE + 0.2, c.tt)); return lembra(C04, "4.2a", c, dobra(P12, c.t), { sem: MAE, cabeca: false, some: k, luz: 1.2 * (1 - sm(SEMPRE - 0.4, SEMPRE + 0.3, c.tt)), giro: GIRO(c.t), seco: naCama, frio: 0.55 * (1 - 0.8 * sm(0.4, SEMPRE, c.tt)), cam: (s) => ({ ...s, p: CAM14.p, l: CAM14.l, fov: 38 - 0.8 * c.tt }), f: (f) => (u) => ({ p: { ...f(u).p, ...seq(c.tt, [[0, [F.esperanca, DEITA, { mc: 0, mw: 0.42, gx: 0.4, gy: 0.4, a0: 0.5, a1: 0.5, b0: 0.5, b1: 0.5 }]], [0.7, [F.sorriso, { mc: 0.45, mw: 0.46, a0: 0.5, a1: 0.5, b0: 0.35, b1: 0.35, blush: 0.4 }], 0.4], [SEMPRE - 0.1, [F.sorriso, { mc: 0.8, mw: 0.5, o0: 0.62, o1: 0.62, lb: 0.25, a0: 0.4, a1: 0.4, blush: 0.6, np: 0.44 }], 0.4]]) }, w: f(u).w }) }); };
const CAM14: { p: V3; l: V3 } = { p: [-1.16, 1.62, -0.86], l: [-2.04, 0.92, -1.29] };

// ---------------- 9.15 a 9.18 · um em cada ponta ----------------
/** ela, virada para ele: o casaco pendurado nas duas mãos, `y` = altura dos ombros do casaco */
const maeCom = (p: PoseP, y = 0.9, f = 0.44, a = 0.22): S => { const [px, , pz] = MP; return { p: P0(p, { h0: "punho", h1: "punho", bags: 0.45 }), w: { ...W(px, pz, RYH), w0: [loc(px, pz, RYH, [-a, y + 0.01, f]), 1], w1: [loc(px, pz, RYH, [a, y + 0.01, f]), 1] } }; };
type MaeP = { c: Ctx; cam: V3; f: (u: number) => S; q?: number; casaco: (u: number) => { o: V3; r: V3 }; pinga?: boolean };
const MaeC: React.FC<MaeP> = ({ c, cam, f, q = 1500, casaco, pinga = true }) => { const k = casaco(c.tt), p = loc(MP[0], MP[2], RYH, k.o), b = (o: V3) => loc(MP[0], MP[2], RYH, o); return <><Mae d={MAE_PRETA} at={L(c, f)} t={c.t} t0={c.t - c.tt} cam={cam} q={q} seed={2} a={() => ({ solta: 0.95 })} /><group position={p} rotation={[0, RYH, 0]}><CasacoVermelho r={k.r} bal={0.05 * Math.sin(c.t * 2.2)} /></group>
  {pinga ? <Pinga t={c.t} para={APAGA + 0.4} de={[[-0.15, k.o[1] - 0.56, k.o[2] + 0.06], [0.02, k.o[1] - 0.57, k.o[2] + 0.12], [0.17, k.o[1] - 0.56, k.o[2] + 0.05], [-0.27, k.o[1] - 0.4, k.o[2]], [0.28, k.o[1] - 0.42, k.o[2]]].map((o) => b(o as V3)).concat([naCara(MAE_PRETA, f(c.tt), [0.06, -0.5, 0.3])])} s={1.15} /> : null}</>; };
const PENDE = (y: number, f = 0.47) => () => ({ o: [0, y, f] as V3, r: [0.03, 0, 0] as V3 });
/** ele, virado para ela, parado na chuva */
const euPara = (p: PoseP | PoseP[]): S => ({ p: P0(MOLHA, SOLTO, ...([] as PoseP[]).concat(p)), w: W(HP[0], HP[2], RYM) });
// 9.15a · o campo inteiro no meio
const e1 = (c: Ctx): Saida14 => { const mx = (HP[0] + MP[0]) / 2, mz = (HP[2] + MP[2]) / 2, D = 29.6 - 0.16 * c.tt, cam: Cam = { p: [mx + EZ * -D, 2.7, mz + EX * D], l: [mx, 1.5, mz], fov: 33 };
  return campo(c, cam, <><Ele c={c} cam={cam.p} f={() => euPara([F.neutro])} q={500} k={0.85} /><MaeC c={c} cam={cam.p} f={() => maeCom({ ...F.triste, tears: 0 })} q={500} casaco={PENDE(0.9)} /></>, { em: [mx, 0, mz], r: 17, lances: ["frente"], foco: 29, faixa: 40, boke: 0.5, chao: 9, cara: 0.3, de: [mx - 12, 9, mz - 16] }); };
// 9.15b · pingando
const e2 = (c: Ctx): Saida14 => { const cam: Cam = { p: loc(MP[0], MP[2], RYH, [0.55, 1.12, 2.65 - 0.06 * c.tt]), l: loc(MP[0], MP[2], RYH, [0.02, 1.03, 0]), fov: 37 }, f = (u: number): S => maeCom(seq(u, [[0, [F.neutro, { a0: 0.45, a1: 0.45, o0: 0.95, o1: 0.95, np: 0.02 }]], [0.7, [F.triste, { tears: 0.1, np: 0.1, gy: -0.5, mc: -0.2 }], 0.3], [1.1, [F.neutro, { a0: 0.6, a1: 0.6, np: 0 }], 0.2]]), 0.92);
  return campo(c, cam, <MaeC c={c} cam={cam.p} f={f} q={1800} casaco={PENDE(0.92)} />, { em: MP, r: 3, lances: ["frente"], foco: loc(MP[0], MP[2], RYH, [0, 1.1, 0.25]), faixa: 0.9, boke: 2, chao: 2.2, perto: [MP[0] + 9, 1, -6] }); };
// 9.16 · «Mãe.» E a pergunta
/** ele fala baixo: a boca abre pouco. O volume vem da voz */
const baixinho = (t: number, d: [number, number]): PoseP => { const v = t >= d[0] && t <= d[1] ? voz(t) : 0; return v < 0.04 ? {} : { mo: 0.07 + 0.3 * Math.min(1, v * 1.15), mr: 0.35, mw: 0.38, mc: 0 }; };
const T16 = T("9.16") - 0.12, MAEQ = T("9.16", "robo") - T16;
const e3 = (c: Ctx): Saida14 => { const d = 1.95 - 0.07 * c.tt, cam: Cam = { p: [HP[0] + EX * d - EZ * 0.28, 1.0, HP[2] + EZ * d + EX * 0.28], l: [HP[0] + EX * 0.05, 0.98, HP[2] + EZ * 0.05], fov: 34 }, f = (u: number): S => euPara([seq(u, [[0, [F.neutro, { mc: -0.05, mw: 0.44, a0: 0.8, a1: 0.8, b0: 0.45, b1: 0.45, np: -0.03 }]], [0.75, [{ mc: 0, np: 0.06, gy: -0.55, a0: 0.9, a1: 0.9 }], 0.3], [1.3, [{ np: 0.12, gy: -0.8, m1: [-0.16, -0.36, 0.5], h1: "aberta" }], 0.4], [MAEQ - 0.12, [F.esperanca, { mc: 0.1, np: -0.05, gy: 0.05, o0: 1.06, o1: 1.06, a0: 0.9, a1: 0.9, b0: 0.6, b1: 0.6, nr: 0.05 }], 0.26], [MAEQ + 1.05, [{ mc: 0, mw: 0.42 }], 0.3]]) as PoseP, baixinho(T16 + u, u < MAEQ - 0.3 ? fala("9.16", "mae", "mae") : fala("9.16", "robo"))]);
  return campo(c, cam, <><Ele c={c} cam={cam.p} f={f} q={2200} /><Pinga t={c.t} de={aguaDele(f(c.tt))} /></>, { em: HP, r: 2.6, lances: ["frente"], foco: [HP[0] + EX * 0.16, 0.98, HP[2] + EZ * 0.16], faixa: 0.6, boke: 2.4, chao: 1.6, perto: LONGE }); };
// 9.17 e 9.18a · a boca dela abre, e fecha; abre, e fecha. Ela não sabe mentir
const T17 = T("9.17") - 0.1, QUER = T("9.17", "dizer") - T17, SABE = T("9.18", "nao") - T17, MENTE9 = T("9.18", "mentir") - T17;
const e4 = (c: Ctx): Saida14 => { const cam: Cam = { p: loc(MP[0], MP[2], RYH, [0.22, 1.36, 1.5 - 0.07 * c.tt]), l: loc(MP[0], MP[2], RYH, [0.0, 1.32, 0.05]), fov: 33 }, f = (u: number): S => maeCom(soma(seq(u, [[0, [F.neutro, { a0: 0.6, a1: 0.6, b0: 0.35, b1: 0.35, tears: 0.15 }]], [QUER, [F.esperanca, { mo: 0.34, mr: 0.35, mc: 0.35, np: -0.06, sh: 0.45, a0: 0.7, a1: 0.7, tears: 0.2 }], 0.22], [QUER + 0.55, [F.triste, { mo: 0, mc: -0.15, mw: 0.4, np: 0.02, sh: 0.1, tears: 0.3 }], 0.2], [SABE, [F.esperanca, { mo: 0.24, mr: 0.5, mc: 0.1, sh: 0.4, np: -0.03, tears: 0.35, a0: 0.8, a1: 0.8 }], 0.2], [MENTE9, [F.triste, { mo: 0, mc: -0.3, mw: 0.36, mv: 0.25, np: 0.1, gy: -0.3, tears: 0.5, sh: 0.1 }], 0.24]]), { y: 0 }), 0.94, 0.4);
  return campo(c, cam, <MaeC c={c} cam={cam.p} f={f} q={2200} casaco={PENDE(0.94, 0.43)} />, { em: MP, r: 2.4, lances: ["frente"], foco: loc(MP[0], MP[2], RYH, [0, 1.35, 0.25]), faixa: 0.6, boke: 2.4, chao: 0, perto: [MP[0] + 9, 1, -6] }); };
// 9.18b · numa caixa: sem perceber, ela deita o casaco nos braços, como quem segura quem acabou de chegar
const T18B = T("9.18", "e", 1) - 0.1;
const e5 = (c: Ctx): Saida14 => { const cam: Cam = { p: loc(MP[0], MP[2], RYH, [-0.3, 1.36, 1.86 - 0.05 * c.tt]), l: loc(MP[0], MP[2], RYH, [0.0, 1.17, 0.08]), fov: 37 }, k = (u: number) => sm(-0.1, 0.45, u), ba = (u: number) => 0.075 * Math.sin((u - 0.3) * 3.4) * sm(0.3, 0.55, u), m = (o: V3) => loc(MP[0], MP[2], RYH, o), o = (u: number): V3 => [0.01 + 0.35 * ba(u), mix(0.92, 1.01, k(u)), mix(0.42, 0.35, k(u))];
  const f = (u: number): S => { const [x, y, z] = o(u), b = ba(u); return { p: soma(P0(seq(u, [[0, [F.triste, { mo: 0, mc: -0.2, tears: 0.4, np: 0.12, gy: -0.4 }]], [0.3, [F.sorriso, { mc: 0.4, mw: 0.42, a0: 0.8, a1: 0.8, b0: 0.3, b1: 0.3, o0: 0.68, o1: 0.68, np: 0.3, gy: -0.8, gx: 0.3, ny: 0.2, nr: -0.12, tears: 0.45 }], 0.35]]) as PoseP, { bags: 0.45, h0: "aberta", h1: "aberta" }), { rol: b * 0.6, cr: b * 0.5 }), w: { ...W(MP[0], MP[2], RYH), w0: [m([x - 0.13, y - 0.11, z + 0.06]), 1], w1: [m([x + 0.09, y - 0.1, z + 0.09]), 1] } }; }, [x, y, z] = o(c.tt);
  return campo(c, cam, <><Mae d={MAE_PRETA} at={L(c, f)} t={c.t} t0={c.t - c.tt} cam={cam.p} q={2000} seed={2} a={() => ({ solta: 0.95 })} /><group position={m([x, y, z])} rotation={[0, RYH, 0]}><CasacoColo r={[-0.1, 0, 0.3 * k(c.tt) + ba(c.tt)]} s={1.12} bal={0.06 * Math.sin(c.t * 2.6)} /></group><Pinga t={c.t} de={[m([x - 0.07, y - 0.36, z + 0.12]), m([x - 0.24, y - 0.16, z + 0.02])]} s={1.15} /></>, { em: MP, r: 2.4, lances: ["frente"], foco: m([0, 1.25, 0.25]), faixa: 0.7, boke: 2.2, chao: 0, perto: [MP[0] + 9, 1, -6] }); };
// 9.18c · ela nunca teve certeza: ele de costas, enorme, com a portinha aberta; ela lá longe, o vermelho pequeno
const e6 = (c: Ctx): Saida14 => { const D = 4.3 - 0.1 * c.tt, cam: Cam = { p: [HP[0] - EX * D - EZ * 0.62, 1.2, HP[2] - EZ * D + EX * 0.62], l: [mix(HP[0], MP[0], 0.7) - EZ * 0.12, 1.0, mix(HP[2], MP[2], 0.7) + EX * 0.12], fov: 20 };
  return campo(c, cam, <><Ele c={c} cam={cam.p} f={(u) => euPara(seq(u, [[0, [F.neutro, { np: -0.02 }]], [0.8, [{ np: 0.08, nr: -0.08 }], 0.4]]) as PoseP)} q={900} k={0.82} porta={0.62} luz={1.1} /><MaeC c={c} cam={cam.p} f={(u) => maeCom(soma(seq(u, [[0, [F.triste, { mo: 0.3, mc: 0, tears: 0.3 }]], [0.5, [{ mo: 0, mc: -0.4, np: 0.2, gy: -0.5 }], 0.3]]), { y: 0 }), 0.92)} q={700} casaco={PENDE(0.92)} /></>, { em: HP, r: 5, lances: ["frente"], foco: 9, faixa: 16, boke: 1.3, chao: 1.6, cara: 0.3 }); };

// ---------------- 9.19 e 9.20 · um pé no ar ----------------
/** só neste plano ele anda 30° mais para fora: assim o gol fica à esquerda, e não atrás do rosto que deixa ver por dentro */
const A19 = Math.atan2(EZ, EX) + PI / 6, X19 = Math.cos(A19), Z19 = Math.sin(A19), RY19 = Math.atan2(X19, Z19);
const T19 = T("9.19") - 0.14, UT = TRAVA - T19, anda9 = (u: number) => -0.62 + 0.62 * Math.min(u, UT) / UT;
/** o passo que não termina */
const NOAR9: PoseP = { ...F.neutro, ...MOLHA, a0: 0.85, a1: 0.85, b0: 0.5, b1: 0.5, mo: 0.1, mr: 0.6, mc: -0.05, mw: 0.36, gx: 0, gy: 0, ny: 0, np: -0.02, pit: 0.05, f0: [0.02, 0, -0.02], p0: 0, f1: [0.02, 0.4, 0.4], p1: -0.2, m0: [0.16, -0.82, 0.38], m1: [0.16, -0.84, -0.32], h0: "solta", h1: "solta", cy: -0.12, py: 0.08, o0: 1.04, o1: 1.04 };
const passo9 = (u: number): S => { const k = sm(UT - 0.13, UT, u), s = anda9(u), an = VOCE.anda(s * VOCE.passo + 0.9), P = (a: number, b: number) => mix(a, b, k), v = (a: V3, b: V3): V3 => [P(a[0], b[0]), P(a[1], b[1]), P(a[2], b[2])], x = NOAR9 as any, y = an as any, tr = kick(u - UT, 30, 9); return { p: P0(NOAR9, { f0: v(y.f0, x.f0), f1: v(y.f1, x.f1), p0: P(y.p0, x.p0), p1: P(y.p1, x.p1), m0: v(y.m0, x.m0), m1: v(y.m1, x.m1), bob: P(y.bob ?? 0, 0), cy: P(y.cy ?? 0, x.cy), py: P(y.py ?? 0, x.py), np: -0.02 + 0.05 * tr, pit: 0.05 + 0.04 * tr }), w: W(HP[0] + X19 * s, HP[2] + Z19 * s, RY19) }; };
const g1 = (c: Ctx): Saida14 => { const d = 1.45, l = 2.35, cam: Cam = { p: [HP[0] + X19 * d - Z19 * l, 0.5, HP[2] + Z19 * d + X19 * l], l: [HP[0] - X19 * 0.08, 0.66, HP[2] - Z19 * 0.08], fov: 38 - 0.5 * c.tt }, pisa = c.tt - UT * 0.45;
  return campo(c, cam, <><Ele c={c} cam={cam.p} f={passo9} q={1700} vida={c.tt < UT ? 1 - c.tt / UT : 0} k={0.86} luz={1.1} /><Pinga t={c.t} de={[...aguaDele(passo9(c.tt)), [HP[0] + X19 * 0.16 - Z19 * 0.1, 0.24, HP[2] + Z19 * 0.16 + X19 * 0.1]]} s={1.2} />{pisa > 0 && pisa < 0.3 ? <Pisada t={c.t} em={[HP[0] - X19 * 0.1, 0, HP[2] - Z19 * 0.1]} r={0.22} n={26} s={1.8} /> : null}</>, { em: HP, r: 3, lances: ["principal", "frente"], foco: [HP[0], 0.8, HP[2]], faixa: 1.1, boke: 1.9, chao: 2.6, perto: LONGE }); };
// 9.20 · a luz pisca duas vezes e apaga. A chuva acaba no mesmo segundo. Uma gota, a última, escorre do topete e cai
const T20 = T("9.20") - 0.1, UA = APAGA - T20;
const g2 = (c: Ctx): Saida14 => { const d = 1.5, cam: Cam = { p: [HP[0] + EX * d - EZ * 0.05, 1.0, HP[2] + EZ * d + EX * 0.05], l: [HP[0], 1.03, HP[2]], fov: 33 }, f = (): S => ({ p: P0(NOAR9), w: W(HP[0], HP[2], RYM) }), k = kf(c.tt, [[0, 1], [UA - 0.72, 1], [UA - 0.68, 0.35], [UA - 0.6, 1], [UA - 0.3, 0.9], [UA - 0.25, 0.2], [UA - 0.14, 0.7], [UA, 0], [99, 0]]), top = naCara(HEROI, f(), [0.03, 0.34, 0.66]), q = c.tt - UA - 0.42, cresce = sm(UA + 0.02, UA + 0.4, c.tt), y = top[1] - 0.012 - (q > 0 ? 4.6 * q * q : 0);
  return campo(c, cam, <><Ele c={c} cam={cam.p} f={f} q={2200} vida={0} luz={k} /><LuzOlho c={c} cam={cam.p} f={f} k={k} vida={0} /><Pinga t={c.t} de={aguaDele(f()).slice(1)} para={APAGA + 0.1} />{cresce > 0 && y > 0.2 ? <Pingo p={[top[0], y, top[2]]} s={cresce * (1 + (q > 0 ? 3 * q : 0))} /> : null}</>, { em: HP, r: 2.6, lances: ["frente"], foco: [HP[0] + EX * 0.2, 0.98, HP[2] + EZ * 0.2], faixa: 0.6, boke: 2.4, chao: 1.6, perto: LONGE, vin: 0.3 + 0.12 * (1 - k), cara: 0.4 - 0.1 * (1 - k) }); };
const Pingo: React.FC<{ p: V3; s: number }> = ({ p, s }) => <mesh position={p} scale={[0.017 * Math.min(1, s), 0.024 * s, 0.017 * Math.min(1, s)]}><sphereGeometry args={[0.5, 16, 12]} /><meshPhysicalMaterial color="#e6f2ff" roughness={0.05} transparent opacity={0.9} clearcoat={1} emissive="#8fb4e8" emissiveIntensity={0.3} /></mesh>;

export const C09: Plano14[] = [
  pl("9.1", T("9.1") - 0.14, a1), pl("9.2a", T("9.2") - 0.12, a2), pl("9.2b", NAO2, a3), pl("9.3", T("9.3") - 0.14, a4), pl("9.4a", T4A, a5), pl("9.4b", T4B, a6), pl("9.5", T("9.5", "nao") - 0.2, a7),
  pl("9.6", T6, a8), pl("9.7", T("9.7") - 0.1, b1), pl("9.8a", T("9.8") - 0.1, b2), pl("9.8b", T("9.8", "e") - 0.08, b3), pl("9.9a", T9A, b4), pl("9.9b", T9B, b5), pl("9.9c", T9C, b6), pl("9.10a", T10, b7), pl("9.10b", T10B, b8), pl("9.11", T11, b9),
  pl("9.12", T12, d1), pl("9.13", T13, d2), pl("9.14", T14, d3), pl("9.15a", T("9.15") - 0.1, e1), pl("9.15b", T("9.15", "com") - 0.1, e2), pl("9.16", T16, e3), pl("9.17", T17, e4), pl("9.18b", T18B, e5), pl("9.18c", T("9.18", "ela", 1) - 0.1, e6), pl("9.19", T19, g1), pl("9.20", T20, g2)];
