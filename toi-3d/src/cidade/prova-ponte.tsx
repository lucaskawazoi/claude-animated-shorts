// Prova: a ponte da diretora com a cidade nova atrás, na tela e com as luzes dela. `PONTEN` (foto a cada segundo muda de câmera).
import React from "react";
import { Filme, Plano, Vivo } from "../v4/palco";
import { F } from "../v4/atuar";
import { P0, both } from "../v4/util-l2";
import { HEROI } from "../tp2b/gente";
import { LuzPonte, Pilar, Ponte, fiosCidade } from "../tp2b/lugar-ponte";
import { Fitas, OURO } from "../tp2b/fios";
import { TOPO, segura } from "../tp2b/cena01";
import { V3 } from "../v4/num";
import { Cidade, janela } from "./fundo";
const F300 = fiosCidade(300, TOPO).map((f, i) => ({ ...f, a: janela(i) })), PF = P0(F.forca, { ...both([0.5, 0.9, 0.02], "aberta"), ag: 0.1, sh: 0.5 });
const CAMS: [V3, V3, number, number][] = [[[3, 9.4, 12], [0, 10, -2], 38, 1], [[22, 13, 40], [0, 11, -2], 40, 1], [[0.4, 8.9, 3.2], [0, 9.2, 0], 34, 1], [[-6, 4, 26], [0, 12, -40], 46, 0.35]];
const P: Plano[] = CAMS.map(([p, l, fov, luz], i) => ({ id: `n${i}`, t0: i, f: ({ t, tt }) => ({ cam: { p, l, fov }, luz: <LuzPonte alvo={[0, 9, 0]} r={6} T={TOPO} />, ao: 0.25, sat: 0.12, contraste: 0.1, foco: [0, 9, 0] as V3, faixa: 30, boke: 0.6, nevoa: ["#2a2080", 60, 700] as [string, number, number], nos: <><Cidade t={t} cam={p} luz={luz} /><Pilar /><Ponte /><Fitas L={F300} cam={p} c={OURO} op={0.4} afina={0.8} /><Vivo d={HEROI} at={(u) => segura(PF, u)} t={tt} t0={0} cam={p} q={1024} seed={1} /></> }) }));
export const ProvaPonte: React.FC<{ leve?: boolean; lista?: number[] }> = ({ leve, lista }) => <Filme planos={P} fim={4} leve={leve} lista={lista} />;
