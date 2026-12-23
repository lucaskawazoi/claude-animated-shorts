// O gol do campo, para a espiada do passeio: o goleiro vê a câmera, dá tchau com o braço inteiro, a bola entra nas costas dele, a rede balança e só depois ele entende.
import React from "react";
import { F, M as MAO, Pose, corre, seq } from "../../v4/atuar";
import { P0, both } from "../../v4/util-l2";
import { V3, add3, cl, mix, sm } from "../../v4/num";
import { Alguem, noLugar } from "../gente";
import type { PV } from "../lugar";
import { Repete } from "../malhas";
import { casaDe } from "../mapa";
import { GOLEIRO } from "../moradores";
const A = casaDe("campo"), GX = -25.2, PI = Math.PI;
export const GOL: V3 = A.em([GX, 1.1, 0.2]);
/** a bola do gol: `u` = segundos desde que ele viu a câmera; antes de 0,5 vem de longe, em 0,86 bate na rede, pinga e para */
const ENTRA = 0.86, bolaG = (u: number): V3 => { const k = cl((u - 0.36) / (ENTRA - 0.36)); if (k < 1) return [mix(-9, -27.3, k), 0.4 + 1.35 * Math.sin(k * PI * 0.72), mix(7, 1.25, k)]; const v = u - ENTRA, q = Math.abs(Math.cos(v * 7)) * Math.exp(-v * 3.2); return [-27.3 + 0.35 * (1 - Math.exp(-v * 4)), 0.25 + 1.0 * q * sm(0, 0.05, v) * (v < 0.02 ? 1 : 1), 1.25 - 0.3 * (1 - Math.exp(-v * 3))]; };
/** quando a bola do jogo cede a vez à do gol */
export const naRede = (u: number) => u > 0.36 && u < 5;
export const CampoGol: React.FC<PV> = ({ t, cam, desde }) => { const u0 = desde("goleiro", "distrai");
  const at = noLugar(A, (q) => { const u = q - t + u0, ry = PI / 2, olha = { ny: 0, np: -0.02 }, salto = u > 0.2 && u < 0.86 ? 0.1 * Math.abs(Math.sin((u - 0.2) * 9.5)) : 0;
    const p: Pose = seq(u, [
      [-9, [P0(F.determinado, both([0.62, -0.1, 0.62], "aberta"), { ag: 0.42, pit: 0.22, f0: [0.32, 0, 0], f1: [0.32, 0, 0], hx: 0.09 * Math.sin(q * 5) }) as any]],
      [0, [F.susto, both([0.6, -0.2, 0.5], "aberta"), { ag: 0.2, pit: 0, f0: [0.24, 0, 0], f1: [0.24, 0, 0], ...olha }], 0.1],
      [0.2, [F.gargalha, { m0: MAO.quadril, h0: "punho", m1: [0.5 + 0.34 * Math.sin(q * 15), 0.92, 0.1], h1: "aberta", ag: 0, sq: 0.08, cr: 0.08, nr: 0.12, f0: [0.16, 0, 0], f1: [0.16, 0, 0], ...olha }], 0.14],
      [ENTRA + 0.06, [F.gargalha, { m0: MAO.quadril, h0: "punho", m1: [0.5, 0.92, 0.1], h1: "aberta", ag: 0, sq: -0.05, nr: 0.12, ...olha }], 0.05],
      [ENTRA + 0.24, [F.nervoso, { m0: MAO.quadril, h0: "punho", m1: [0.46, 0.6, 0.1], h1: "solta", ag: 0.1, sq: -0.06, ...olha }], 0.1],
      [ENTRA + 0.44, [F.nervoso, both(MAO.baixo, "solta"), { ag: 0.12, ny: -1.25, py: -0.4, cy: -0.35 }], 0.16],
      [ENTRA + 0.95, [F.tedio, both(MAO.cabeca, "aberta"), { ag: 0.24, ny: -1.1, py: -0.5, cy: -0.4, pit: -0.06 }], 0.16]]);
    return { p: { ...p, y: p.y + salto }, w: { pos: [GX, 0.05, 0.2 + 0.05 * Math.sin(q * 2.2)], ry } }; });
  void corre; const v = u0 - ENTRA, bojo = v > 0 ? 0.55 * Math.exp(-v * 3) * Math.cos(v * 13) + 0.12 : 0;
  return <><Alguem d={GOLEIRO} at={at} t={t} cam={cam} seed={77} ate={170} />
    {naRede(u0) && <Repete nome="bola-campo" f={() => undefined} n={1} onde={() => ({ p: A.em(bolaG(u0)), rx: -t * (v < 0 ? 16 : 4 * Math.exp(-v * 2)), ry: 0.4 })} />}
    {/* a rede que estufa: uma malha de fios no fundo do gol */}<Repete nome="fio-rede" f={(o) => o.barra([0, 0, 0], [0, 0, 1], 0.012, "#ffffff", { ol: 0 }, 4)} n={150} sombra={false} onde={(i) => { const NZ = 12, NY = 6, h = i < 72; const q = h ? i : i - 72; if (!h && q >= 78) return null; const w = (z: number, y: number): V3 => { const d = Math.hypot(z - 1.25, y - 1.35), b = bojo * Math.exp(-d * d * 0.7); return [-27.05 - b, y, z]; }, a = h ? w(-2.2 + ((q % NZ) * 4.4) / NZ, 0.1 + Math.floor(q / NZ) * 0.42) : w(-2.2 + ((q % 13) * 4.4) / 12, 0.1 + Math.floor(q / 13) * 0.36), c = h ? w(-2.2 + (((q % NZ) + 1) * 4.4) / NZ, 0.1 + Math.floor(q / NZ) * 0.42) : w(-2.2 + ((q % 13) * 4.4) / 12, 0.1 + (Math.floor(q / 13) + 1) * 0.36); void NY; const d: V3 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], L = Math.hypot(...d); return { p: A.em(a), ry: A.ry + Math.atan2(d[0], d[2]), rx: -Math.asin(d[1] / L), k: L }; }} />
  </>; };
void add3;
