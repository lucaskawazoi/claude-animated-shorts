// O que as cenas do TP12 têm em comum: luz do branco, quarto com o nada na janela, e atalhos de plano.
import React from "react";
import { Cam, Ctx, Plano, Saida } from "../v4/palco";
import { LuzQuarto } from "../v4/quarto";
import { V3 } from "../v4/num";
import { Dir } from "../v4/luz";
import { Ambiente } from "../pecas/luz";
import { Quarto, QuartoP } from "../pecas/quarto/quarto";
import { Branco, PAPEL } from "./papel";

export const AR_BRANCO: Partial<Saida> = { arte: 2, nevoa: [PAPEL, 60, 400], vin: 0.2, sat: 0.12, contraste: 0.04, ao: 0.3 };
/** luz do branco: vem de todo lado, com um pouco mais de cima; a sombra é lilás e macia */
export const LuzBranco: React.FC<{ alvo?: V3; r?: number; k?: number }> = ({ alvo = [0, 0.5, 0], r = 3, k = 1 }) => (<><hemisphereLight args={["#fffaf0", "#d9cfe6", 1.5 * k]} /><Dir dir={[-0.4, 1, 0.55]} alvo={alvo} c="#fff3df" i={1.5 * k} r={r} far={Math.max(14, r * 6)} sombra mole={0.35} /><Ambiente a="neutro" /></>);
/** plano no mundo em branco */
export const noBranco = (cam: Cam, nos: React.ReactNode, o: Partial<Saida> & { alvo?: V3; r?: number; chao?: React.ComponentProps<typeof Branco> } = {}): Saida => { const { alvo, r, chao, ...s } = o; return { ...AR_BRANCO, cam, luz: <LuzBranco alvo={alvo ?? cam.l} r={r ?? 3} />, nos: <><Branco {...chao} />{nos}</>, ...s }; };
/** plano dentro do quarto; `nada` = pela janela só se vê papel */
export const noQuarto = (c: Ctx, cam: Cam, nos: React.ReactNode, o: Partial<Saida> & { q?: Partial<QuartoP>; hora?: "manha" | "noite" | "madruga"; nada?: boolean; alvo?: V3; r?: number; antes?: React.ReactNode } = {}): Saida => { const { q, hora = "manha", nada, alvo, r, antes, ...s } = o; return { arte: 2, vin: 0.3, ao: 0.3, cam, luz: <><LuzQuarto hora={hora === "madruga" ? "noite" : hora} alvo={alvo ?? cam.l} r={r ?? 2.6} dir={nada ? [0.35, 0.9, -0.55] : undefined} /><Ambiente a={hora === "manha" ? "neutro" : "noite"} /></>, nos: <>{antes}<Quarto t={c.t} hora={hora} ciscos={nada ? 0 : 1} fora={nada ? <Branco y={-3.4} semPauta /> : undefined} {...q} />{nos}</>, ...s }; };
/** planos com o começo tirado da fala: `[id, t0, f]` */
export const cena = (L: [string, number, (c: Ctx) => Saida][]): Plano[] => L.map(([id, t0, f]) => ({ id, t0, f }));
