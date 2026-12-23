// TP2 · cena 1 (0–35,6 s): a ponte à noite. Uma pessoa = mochila; um milhão = ponte; a irmã na última janela; e as pessoas parando de acreditar.
import React from "react";
import { Cam, Ctx, Plano, Saida, Vivo } from "../v4/palco";
import { F, Pose, World, naCabeca, seq, solve, soma } from "../v4/cena-util";
import { V3, ease, kick, mix, mix3, ns, sm } from "../v4/num";
import { At, P0, both } from "../v4/util-l2";
import { Alunos, JAN, OnibusA } from "../v4/coisas-10";
import { tremor } from "../v4/efeitos";
import { HEROI } from "./gente";
import { Aceso } from "./coisas";
import { Fitas, Halo, OURO, Pulsos } from "./fios";
import { Cidade, LuzPonte, PISO, PISTA, Pilar, Ponte, VIGA, fiosCidade } from "./lugar-ponte";

export const VERM: [string, string, string] = ["#f0483e", "#b92a2c", "#ff7a66"];
const BUS: V3 = [0.5, PISTA, -2.9];
/** ele segurando a viga: mãos coladas na face de baixo, `cai` = quanto o vão desceu */
export const segura = (p: Pose, u: number, cai = 0, treme = 1): { p: Pose; w: World } => ({ p: soma(p, { x: 0.012 * treme * ns(u * 17, 3), cr: 0.02 * treme * ns(u * 13, 5) }), w: { pos: [0, PISO, 0.34], ry: 0, k: 0.56, w0: [[-0.42, VIGA - 0.04 - cai, 0.0], 1], w1: [[0.42, VIGA - 0.04 - cai, 0.0], 1] } });
const POSE = { ...both([0.5, 0.9, 0.02], "aberta"), f0: [0.3, 0, 0] as V3, f1: [0.3, 0, 0] as V3, ag: 0.1, sh: 0.5, np: -0.08 };
const PF = P0(F.forca, POSE, { sweat: 1 });
export const TOPO: V3 = (() => { const s = segura(PF, 0, 0, 0); return naCabeca(HEROI, solve(HEROI, s.p, s.w), [0.03, 0.74, 0.12]); })();
const CARAS = [F.susto, F.grito, F.panico, F.espanto, F.panico, F.grito, F.susto, F.panico, F.espanto, F.grito];
/** ônibus em cima da ponte, com a turma nas janelas (a última é da Lia) */
const Onibus: React.FC<{ t: number; cam: V3; pende?: number; q?: number; children?: React.ReactNode }> = ({ t, cam, pende = 0, q = 256, children }) => (<group position={BUS} rotation={[0.05 * pende, 0, 0.03 * pende + 0.006 * Math.sin(t * 5)]}><OnibusA p={[0, 0, 0]} olho={1} cor={VERM} bal={Math.sin(t * 11)}>
  <Alunos n={8} de={2} tt={t} cam={cam} q={q} at={(i): At => (u) => ({ p: P0(CARAS[i], both(i % 3 ? [0.42, 0.42, 0.62] : [0.5, 0.85, 0.3], "aberta"), { ny: 0.1 * Math.sin(u * 3 + i), tears: 0, y: 0.03 * Math.abs(Math.sin(u * 7 + i)) }), w: { pos: [JAN(Math.floor(i / 2)) + (i % 2 ? 0.27 : -0.25), 0.74 + 0.03 * (i % 3), 0.5], ry: 0.1, k: 0.56 } })} />{children}</OnibusA></group>);
const F900 = fiosCidade(900, TOPO), F260 = fiosCidade(260, TOPO, [0.05, 0.16]);

// b1.1 · mergulho: da cidade inteira até a cara dele, correndo pelos fios
const p1 = (c: Ctx): Saida => { const { t, tt } = c, e = ease("io", tt / 2.7), perto = sm(0.7, 1, e), d = 50 * (2.15 / 50) ** e, az = mix(0.62, 0.1, e), el = mix(0.2, -0.05, e), l = mix3([0, 11.4, -2], [0, PISO + 1.0, 0.1], sm(0, 0.8, e));
  const cam: Cam = { p: [l[0] + d * Math.sin(az) * Math.cos(el), l[1] + d * Math.sin(el), l[2] + d * Math.cos(az) * Math.cos(el)], l, fov: 38 };
  const at: At = (u) => segura(seq(u, [[0, [F.forca, POSE, { sweat: 1 }]], [2.75, [F.forcaUm, { nr: 0.1, sweat: 1 }], 0.16], [3.3, [F.sagaz, { nr: -0.08, sweat: 1, sh: 0.4 }], 0.2]]), u);
  return { cam, luz: <LuzPonte alvo={l} r={mix(16, 2, e)} T={TOPO} brilho={mix(3, 1, e)} />, faixa: d * 0.8, boke: mix(0.5, 1.8, e), ao: 0.25, sat: 0.12, contraste: 0.1, vin: 0.24, nevoa: ["#2a2080", 40, 190], borra: { zoom: 0.02 * Math.sin(Math.PI * Math.min(1, tt / 2.7)) },
    nos: (<><Cidade t={t} /><Pilar /><Ponte><Onibus t={t} cam={cam.p} pende={1} q={192} /></Ponte><Fitas L={F900} cam={cam.p} c={OURO} op={mix(0.55, 0.22, perto)} afina={0.8} /><Pulsos L={F260} t={t} n={420} k={0.34} /><Halo p={TOPO} s={mix(9, 1.3, e)} cam={cam.p} op={mix(0.95, 0.4, e)} o={12} /><Vivo d={HEROI} at={at} t={tt} t0={0} cam={cam.p} q={1600} seed={1} cabeca={<Aceso s={1.35} />} /></>) };
};
// b1.3 · a mesma pose da mochila, agora com a ponte; a câmera recua até ele virar um pontinho de luz
const p3 = (c: Ctx): Saida => { const { t, tt } = c, e = ease("io", (tt - 0.25) / 2.3), perto = 1 - sm(0, 0.4, e), d = 3.3 * (64 / 3.3) ** e, l = mix3([0, PISO + 0.85, 0], [0, 11, -4], sm(0, 1, e)), az = mix(0, -0.5, e), el = mix(0.03, 0.14, e);
  const cam: Cam = { p: [l[0] + d * Math.sin(az), l[1] + d * Math.sin(el), l[2] + d * Math.cos(az)], l, fov: 36 };
  return { cam, luz: <LuzPonte alvo={l} r={mix(2.5, 20, e)} T={TOPO} brilho={mix(1, 3, e)} />, faixa: d, boke: 1, ao: 0.25, sat: 0.12, contraste: 0.1, vin: 0.24, nevoa: ["#2a2080", 40, 200], tremor: tremor(tt, [[0.02, 0.05]]),
    nos: (<><Cidade t={t} /><Pilar /><Ponte cai={0.05 * kick(tt, 20, 6)}><Onibus t={t} cam={cam.p} pende={1} q={192} /></Ponte><Fitas L={F900} cam={cam.p} c={OURO} op={mix(0.55, 0.22, perto)} afina={0.8} /><Pulsos L={F260} t={t} n={420} k={0.34} /><Halo p={TOPO} s={mix(1.5, 11, e)} cam={cam.p} op={0.9} o={12} /><Vivo d={HEROI} at={(u) => segura(PF, u)} t={tt} t0={0} cam={cam.p} q={1024} seed={1} cabeca={<Aceso s={1.35} />} /></>) };
};
export const C01: Plano[] = [{ id: "b1.1", t0: 0, f: p1 }, { id: "b1.3", t0: 6.36, f: p3 }];
