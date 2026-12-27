// A QUEDA DE BRAÇO DO PÁTIO (cenas 6, 8, 12, 14 a 17): a câmera C2 e os dois nos bancos de pedra, a porta da escola e a janela baixa da torre atrás. É o `Duelo` da cozinha no espelho: ele à ESQUERDA, no lugar da avó, com a mesma calma.
import React from "react";
import { HEROI, TURMA } from "../elenco/gente";
import { PROFESSOR } from "../elenco/gil";
import { GilE } from "../elenco/objetos-adultos";
import { F, type Def, type PoseP } from "../v4/atuar";
import { PI, mix, sm, type V3 } from "../v4/num";
import type { Joga } from "./familia";
import { O_PATIO, RAIZ_P, TAMPO_P } from "./patio";
import { Aperto, Eu, FORCA, JOGA, P0, joga, maoDe, type At, type Cam, type Ctx } from "./util";

/** a câmera do pátio, a C1 no espelho. `z` chega perto (m; negativo abre), `dx` anda para o lado. Dos dois rostos até o tampo; atrás, a porta da escola e, no meio dos dois, a janela baixa de veneziana azul */
export const C2 = (z = 0, dx = 0, o: Partial<Cam> = {}): Cam => ({ p: [0.02 + dx, 0.86, 2.3 - z], l: [dx * 0.6, 1.1, -0.4], fov: 42, ...o });
/** a mesma, do chão e aberta: a mesa embaixo, a torre inteira e o mostrador do relógio em cima (na C2 o relógio, a 9 m, não cabe) */
export const C2T = (z = 0, o: Partial<Cam> = {}): Cam => ({ p: [0.7, 0.5, 4.4 - z], l: [-0.75, 3.3, -1], fov: 78, ...o });
/** a calma dele no pátio: a cara exata da avó na cozinha */
export const CALMA: PoseP = { o0: 0, o1: 0, fe: 1, mc: 0.7, mw: 0.45, np: -0.12, ny: -0.1 };
/** onde a outra mão dele descansa no tampo (a da lição) */
export const MAO_LIC: V3 = [-0.46, TAMPO_P + 0.05, 0.2];
/** raiz de quem senta no banco de pedra, para qualquer ficha: o quadril fica onde fica o dele */
const quadril = (d: Def, f = 1) => d.k * f * (d.foot + d.leg * 0.985);
export const raizP = (d: Def, f = 1) => RAIZ_P + quadril(HEROI) - quadril(d, f);
/** quem joga no pátio. `f` = fator de tamanho; `y` manda na raiz; `pega` 0..1 = a mão chega (0 aberta no seu lado da mesa, 1 agarrada) */
export const atP = (lado: 1 | -1, cai: number, j: Joga & { pega?: number }, o: V3 = O_PATIO): At => { const d = (j.quem as Def) ?? HEROI, w = joga(lado, o, cai, j.y ?? raizP(d, j.f), { dx: 0.06 + (j.dx ?? 0), dz: 0.1 + (j.dz ?? 0) }) as any, m = lado < 0 ? "0" : "1", f = lado < 0 ? "1" : "0", g = j.pega ?? 1; w.k = d.k * (j.f ?? 1); if (g < 1) { const q = w["w" + f][0] as V3, s: V3 = [o[0] + lado * 0.24, o[1] + 0.3, o[2] + 0.02]; w["w" + f] = [[mix(s[0], q[0], g), mix(s[1], q[1], g), mix(s[2], q[2], g)], 1]; } if (j.al) w["al" + f] = j.al; if (j.outra) { w["w" + m] = [j.outra, 1]; w["pl" + m] = [lado * 0.6, -1, 0]; } return () => ({ p: P0(F.neutro, JOGA(lado), g < 0.9 ? { ["h" + f]: "aberta" } : {}, j.pose ?? {}), w }); };
/** a `FORCA` para quem não é ele: com a boca virada para baixo, o rosto do Teo, do goleiro e de outros desenha dente em grade; assim fica fechada e torta */
export const FORCA_D = (u: number, k = 1): PoseP => ({ ...FORCA(u, k), mc: 0.24, ms: 0.85, mw: 0.42 });
type JP = Joga & { pega?: number };
/** A QUEDA DE BRAÇO DO PÁTIO. `cai` −1..1: 1 = quem está à DIREITA (o adversário) perdeu; a mão que ganha fica por cima e deita para a câmera. `esq` = ele, calmo por padrão; `dir` = quem desafia, fazendo força. `null` = banco vazio */
export const DueloPatio: React.FC<{ c: Ctx; cam: Cam; cai: number; esq?: JP | null; dir?: JP | null; forca?: number; o?: V3; /** cor da pele do adversário nos dedos */ pele?: string }> = ({ c, cam, cai, esq = {}, dir = {}, forca = 1, o = O_PATIO, pele }) => {
  const E: JP | null = esq && { outra: MAO_LIC, ...esq, pose: { ...CALMA, h0: "solta", ...esq.pose } }, D: JP | null = dir && { outra: [0.52, TAMPO_P + 0.04, 0.2], ...dir, pose: { ...FORCA_D(c.tt, forca), h1: "aberta", ...dir.pose } };
  const B = (j: JP, lado: 1 | -1, seed: number) => <Eu d={(j.quem as Def) ?? HEROI} at={atP(lado, cai, j, o)} c={c} cam={cam} q={j.q ?? 1300} seed={j.seed ?? seed} {...j.x} />, g = E && D ? sm(0.9, 1, Math.min(E.pega ?? 1, D.pega ?? 1)) : 0;
  return <>{E ? B(E, -1, 1) : null}{D ? B(D, 1, 3) : null}{g > 0 ? <Aperto o={o} cai={cai} c1="#fff4ea" c2={pele ?? "#ffece4"} s={g} /> : null}</>; };
/** onde está a mão `i` (0 direita, 1 esquerda) de quem joga, para grudar coisa */
export const maoP = (lado: 1 | -1, cai: number, j: JP, i: 0 | 1, dy = 0): V3 => maoDe((j.quem as Def) ?? HEROI, atP(lado, cai, j)(0) as any, i, dy);
/** quem está sempre no pátio, com assunto próprio: o Gil na porta com o relógio e dois da turma no jogo de mão. `nada` tira os dois da turma */
export const FundoPatio: React.FC<{ c: Ctx; cam: Cam; so?: boolean }> = ({ c, cam, so }) => { const u = c.t, bate = 0.5 + 0.5 * Math.sin(u * 5); return <>
  <GilE at={() => ({ p: P0(PROFESSOR.mania.hora ? (PROFESSOR.mania.hora(u % 4) as any) : F.neutro), w: { pos: [-1.75, 0, -2.2], ry: 0.45 } })} t={c.tt} t0={0} cam={cam.p} q={700} />
  {so ? null : [0, 5].map((i, k) => <Eu key={i} d={TURMA[i]} c={c} cam={cam} q={600} lod={1} seed={i + 2} at={() => ({ p: P0(k ? F.alegre : F.sorriso, { sq: 0.02 * bate, h0: "aberta", h1: "aberta", m0: [-0.1, 0.05 + 0.25 * bate, 0.75], m1: [-0.1, 0.3 - 0.25 * bate, 0.75] }), w: { pos: [2.05 + 0.6 * k, 0, -2.5 + 0.06 * k], ry: k ? -PI / 2 + 0.45 : PI / 2 - 0.45 } })} />)}</>; };
