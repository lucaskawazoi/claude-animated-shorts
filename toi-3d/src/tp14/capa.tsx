// Capas do TP14 «E se TODO MUNDO soubesse que você é um ROBÔ… menos VOCÊ?»: você acena, todo contente, com a portinha da cabeça aberta e as colheres grudadas; atrás, a turma com a mão na boca.
import React, { useEffect, useState } from "react";
import * as THREE from "three";
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Cam, Ctx, Saida, Tela, Vivo } from "../v4/palco";
import { F, M, naCabeca, solve } from "../v4/cena-util";
import type { Def, PoseP } from "../v4/cena-util";
import { W3 } from "../v4/atuar";
import { V3 } from "../v4/num";
import { P0, both } from "../v4/util-l2";
import { Halo } from "../tp2b/fios";
import { Cantina, LuzCantina } from "../tp2b/lugar-cantina";
import { DUDA, HEROI, LIA, TEO, TURMA } from "../elenco/gente";
import { GilE, NoraE, mira } from "../elenco/objetos-adultos";
import { Fio, Grudada } from "./pecas";
import { PortinhaNova } from "../pecas/ferro/robo";

type Quem = [React.FC<any> | Def, V3, number, PoseP, any?];
const Povo: React.FC<{ G: Quem[]; cam: V3; t: number }> = ({ G, cam, t }) => <>{G.map(([d, p, ry, ex, w], i) => { const q = { p: P0(ex), w: { pos: p, ry, ...w } }, C = typeof d === "function" ? d : null; return C ? <C key={i} at={() => q} t={t} t0={0} cam={cam} q={1400} seed={i} vida={0} /> : <Vivo key={i} d={d as Def} at={() => q} t={t} t0={0} cam={cam} q={1800} seed={i} semMola vida={0} />; })}</>;
const seco: PoseP = { sweat: 0, tears: 0 };
const boca = (gx: number, ny = 0, h: any = "aberta"): PoseP => ({ ...F.espanto, ...seco, gx, gy: 0.05, ny, m0: [-0.36, 0.4, 0.66], m1: [-0.36, 0.4, 0.66], h0: h, h1: h });

/** `porta`, `colheres`, `fio`: o que aparece */
const capa = ({ porta = 1, fio = 1, perto = 0, tp = [-0.86, 0.34, 0.4], vira = 0, ps = 0.27, giro = 0.3, pr = 0.445, brilho = 0.4, rosto = 1 }: { porta?: number; fio?: number; perto?: number; /** onde a tampa fica na cabeça */ tp?: V3; /** quanto a cabeça vira para mostrar a tampa */ vira?: number; ps?: number; giro?: number; /** a que distância do meio da cabeça ela fica: menos que 0,6 e o cabelo tapa as engrenagens */ pr?: number; brilho?: number; /** colheres no rosto */ rosto?: number }) => (c: Ctx): Saida => {
  const cam: Cam = { p: [0, 1.42, 5.0 - 0.35 * perto], l: [0, 1.46, 0], fov: 29 };
  const pH = P0({ ...F.esperanca, ...seco, mo: 0.4, mc: 1, mw: 0.85, te: 0.6, blush: 0.4, b0: 0.35, b1: 0.55, gx: 0.05 - vira, ny: 0.06 + vira, nr: 0.08, cr: 0.04, m0: M.quadril, h0: "punho", m1: [0.86, 0.34, 0.3], h1: "aberta", tu: 0.12 }), wH = { pos: [-0.12, -0.36, 1.0] as V3, ry: 0.34, k: 1.06 };
  const j = solve(HEROI, pH, wH), na = (p: V3) => naCabeca(HEROI, j, p), dir = new THREE.Vector3(...tp).normalize(), qR = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().extractRotation(j.root));
  const zP = dir.clone().applyQuaternion(j.qh).applyQuaternion(qR), pP = na([dir.x * pr, dir.y * pr, dir.z * pr]);
  const ombro = (i: number, dx: number, dy: number, dz: number): V3 => { const [x, y, z] = W3(j, j.sho[i]); return [x + dx, y + dy, z + dz]; }, cot = (i: number, dx: number, dy: number, dz: number): V3 => { const [x, y, z] = W3(j, j.elb[i]); return [x + dx, y + dy, z + dz]; };
  const G: Quem[] = [
    [HEROI, wH.pos, wH.ry, pH, { k: wH.k }],
    [TEO, [1.72, 0.12, -0.35], -0.5, boca(-0.6, -0.2)],
    [DUDA, [1.0, 0.4, -0.55], -0.35, boca(-0.6, -0.15)],
    [LIA, [1.12, 0.0, 0.55], -0.55, boca(-0.7, -0.15)],
    [NoraE, [-1.5, 0.2, -0.7], 0.45, boca(0.6, 0.2)],
    rosto ? [GilE, [-2.02, 0.62, -1.7], 0.4, boca(0.5, 0.15)] : [GilE, [1.42, 0.78, -1.75], -0.4, boca(-0.5, -0.15)],
    [TURMA[4], [-2.42, 0.2, -0.3], 0.6, boca(0.6, 0.2)],
    [TURMA[3], [2.45, 0.25, -0.9], -0.6, boca(-0.6, -0.2)],
  ];
  // colheres: pontos da cabeça (raio 0,5) e dos ombros; o ângulo é para onde o cabo aponta
  const C: [V3, number, number?][] = [[na([-0.47, -0.12, 0.1]), 2.95], [na([-0.42, -0.3, 0.1]), 3.5], [na([0.34, 0.4, 0.08]), 0.75], [na([0.45, 0.24, 0.05]), 0.35], [na([0.15, 0.49, 0.0]), 1.15],
    [ombro(0, -0.02, 0.02, 0.1), 2.7], [ombro(0, -0.08, -0.12, 0.1), 3.35], [ombro(1, 0.1, 0.02, 0.06), 0.5], [cot(0, -0.04, 0.02, 0.08), 3.0], [cot(1, -0.12, 0.05, 0.1), 1.05], [cot(1, 0.1, -0.02, 0.12), -1.9]];
  return { cam, luz: <LuzCantina alvo={[0, 1.2, 0.5]} r={3.4} facho={0} dir={[-0.4, 0.8, 1]} />, foco: 4.0, faixa: 5, boke: 1.0, ao: 0.16, sat: 0.18, contraste: 0.08, vin: 0.08,
    nos: <><Cantina c={c} cam={cam} cheia={0} semNora semGil semPedra planta={0} /><Povo G={G} cam={cam.p} t={c.t} />
      {C.map(([p, a], i) => !rosto && i < 5 ? null : <Grudada key={i} p={p} ang={a} i={i} s={2.1} />)}
      {porta ? <><Halo p={[pP[0] - 0.05, pP[1] + 0.05, pP[2] + 0.3]} s={1.0} cam={cam.p} c="#ffd86a" op={brilho} o={3} /><group position={pP} quaternion={mira(zP)}><PortinhaNova s={ps} giro={giro} luz={1} /></group></> : null}
      {fio ? <Fio pts={[ombro(0, -0.05, -0.62, 0.3), ombro(0, -0.35, -0.72, 0.42), ombro(0, -0.62, -0.5, 0.45), ombro(0, -0.78, -0.62, 0.5), ombro(0, -0.92, -0.42, 0.5)]} r={0.026} /> : null}</>, dom: null };
};
export const CAPAS = [capa({ porta: 1, fio: 0 }), capa({ porta: 0, fio: 1 }), capa({ porta: 1, fio: 0, perto: 1 }),
  /* a que vale: as engrenagens à mostra, sem colher no rosto */ capa({ porta: 1, fio: 0, perto: 1, tp: [-0.84, 0.23, 0.47], vira: 0.29, ps: 0.265, pr: 0.64, brilho: 0.16, rosto: 0 })];
export const N_CAPAS14 = CAPAS.length;
export const Capas14: React.FC = () => {
  const fr = useCurrentFrame(), { width, height } = useVideoConfig(), [h] = useState(() => delayRender("fonte da capa")), [ok, poe] = useState(false);
  useEffect(() => { const f = new FontFace("Mont9", `url(${staticFile("fonts/Montserrat.ttf")})`, { weight: "100 900" }), b = new FontFace("Baloo", `url(${staticFile("fonts/Baloo2-800.ttf")})`); Promise.all([f.load(), b.load()]).then((L) => { L.forEach((x) => document.fonts.add(x)); poe(true); continueRender(h); }); }, [h]);
  const i = Math.min(fr, CAPAS.length - 1); return ok ? <Tela key={i} s={CAPAS[i]({ t: 3, tt: 3, d: 6, f: 75 })} chave={`tp14${i}`} w={width} h={height} /> : <AbsoluteFill />;
};
