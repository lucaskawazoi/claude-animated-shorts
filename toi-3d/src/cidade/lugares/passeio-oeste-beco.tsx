// O PÉ DO MURO: a senhora termina de pendurar, com muito capricho, o lençol mais branco da rua, atravessado no beco; ele vem correndo e passa por dentro. O lençol voa e pousa nela. Mundo: x de oeste para leste, ele corre em z ≈ 21,8.
// varal-beco.fura: 0 = o instante em que ele fura (na CORRIDA o relógio continua sozinho: `desde` ali vale −9). Sem deixa, o lençol está no varal e ela o alisa.
import React from "react";
import * as THREE from "three";
import { Def, F, M as MAO, seq, soma } from "../../v4/atuar";
import { Poeira } from "../poeira";
import { toonM } from "../../v4/malha";
import { PI, V3, cl, mix, sm } from "../../v4/num";
import { Alguem, At } from "../gente";
import type { PV } from "../lugar";
import { DONA_GATO } from "../moradores";
import { M, Obra, rnd } from "../obra";
import { BASE } from "../voos/passeio";
import { lixeira, vaso } from "./casa-coisas";
import { Corda, Pano, estampa } from "./mercado-coisas";
import { Peca } from "./rio-coisas";
import { Vida, galinha } from "./lago-gente";
import { florSolta } from "../../pecas/rua/mobilia";
import { beco2, pregador2 } from "../../pecas/rua/oeste-miudo";
/** ele encosta no lençol 0,66 s antes da CORRIDA começar (o boneco nasce em −0,7, atrás dele) */
export const FURA = 0.66;
const X = -161.2, YV = 2.42, Z0 = 21.0, Z1 = 22.62, H = 1.86, ELA: V3 = [-160.75, 0.03, 23.06], TOPO = 1.4;
const VIUVA: Def = { ...DONA_GATO, id: "dona-lencol", top: "#8a55dd", topD: "#6337ae", hairC: "#eceefa", hairD: "#b4bad6", glasses: "gatinho" };
export const becoF = (o: Obra) => { if (o.v2) { beco2(o, X); lixeira(o, -157.6, 25.4, "#3fae6a", 0.02, 2.9); lixeira(o, -156.7, 25.6, "#2f9df0", 0.02, 3.3); vaso(o, -155.3, 0.02, 25.6, 1.3, "#ff7ab8"); vaso(o, -151.6, 0.02, 25.5, 1.1, "#ffd23f"); return; } o.cil([X, 0, 24.5], 0.09, 0.07, 2.7, "#e8a04a", { m: M.madeira, ol: 0.02 }, 10); o.barra([X, 2.5, 24.2], [X, 2.5, 24.8], 0.04, "#e8a04a", { ol: 0.012 }); o.barra([X, 2.52, 20.98], [X, 2.52, 21.15], 0.05, "#5b5680", { ol: 0.012 });
  o.em([-159.9, 0.03, 24.35], 0.3, () => { o.cil([0, 0, 0], 0.3, 0.4, 0.34, "#e0a24e", { m: M.madeira, ol: 0.02 }, 16); for (let i = 0; i < 6; i++) florSolta(o, [0.18 * Math.cos(i), 0.36 + 0.06 * rnd(i), 0.18 * Math.sin(i)], [0.32, 0.18, 0.28], ["#ff9ab8", "#ffffff", "#8fc0ff"][i % 3], { ol: 0.012 }); }); lixeira(o, -157.6, 25.4, "#3fae6a", 0.02, 2.9); lixeira(o, -156.7, 25.6, "#2f9df0", 0.02, 3.3); vaso(o, -155.3, 0.02, 25.6, 1.3, "#ff7ab8"); vaso(o, -151.6, 0.02, 25.5, 1.1, "#ffd23f"); for (const [x, h, c] of [[-154.2, 0, "#e0a24e"], [-153.55, 0, "#c9793a"], [-153.9, 0.56, "#e0a24e"]] as const) o.cx([x, 0.3 + h, 25.7], [0.6, 0.54, 0.6], c, { m: M.madeira, ol: 0.018, r: [0, h, 0] }); };
export const VivoBeco: React.FC<PV> = ({ t, cam, desde }) => { const D = Math.hypot(cam[0] - X, cam[2] - 22); if (D > 60) return null; const d = desde("varal-beco", "fura"), u = d < -98.5 ? -9 : d === -9 ? t - BASE + FURA : d, dv = (tt: number) => tt - t + u, fora = cl((u - 0.17) / 0.54), cai = fora * fora * (3 - 2 * fora);
  const pano = (a: number, b: number): V3 => { const z = mix(Z0, Z1, a), on = 0.05 * Math.sin(a * 8 + u * 2.2) * b + 0.03 * Math.sin(b * 6 + u * 3), /* o pano segue a testa dele (13 m/s, z 21,68): do varal até a testa vai esticado, dali cai reto na frente do rosto, e escorrega para cima até ele sair por baixo */ onde = 0.3 + 0.7 * Math.exp(-(((z - 21.68) / 0.75) ** 4)), dx = Math.max(0, -160.79 + 13 * Math.min(u, 0.2) - X) * onde, fi = Math.atan2(dx, 0.62), sc = Math.hypot(dx, 0.62), s = H * b, y0 = YV - 0.05 * 4 * a * (1 - a), p0: V3 = s < sc ? [X + on + s * Math.sin(fi), y0 - s * Math.cos(fi), z] : [X + on + dx, y0 - 0.62 - (s - sc), z]; if (fora <= 0) return p0; const r = 1.7, x1 = ELA[0] + (b - 0.5) * r, z1 = ELA[2] + (a - 0.5) * r, q = Math.hypot(x1 - ELA[0], z1 - ELA[2]), an = Math.atan2(z1 - ELA[2], x1 - ELA[0]), raio = q < 0.3 ? q : 0.3 + (q - 0.3) * 0.22, h1 = q < 0.3 ? TOPO - 0.35 * (q / 0.3) ** 3 * 0.6 : TOPO - 0.21 - (q - 0.3) * 1.45, p1: V3 = [ELA[0] + raio * Math.cos(an) * (1 + 0.1 * Math.sin(an * 7)), Math.max(0.06, h1) + (u > 0.9 ? 0.02 * Math.sin(u * 14 + an * 2) : 0), ELA[2] + raio * Math.sin(an) * (1 + 0.1 * Math.cos(an * 6))]; return [mix(p0[0], p1[0], cai) + 0.5 * Math.sin(PI * fora) * (1 - b * 0.5), mix(p0[1], p1[1], cai) + 1.25 * Math.sin(PI * fora) * (0.6 + 0.4 * Math.sin(a * 5 + u * 9)), mix(p0[2], p1[2], cai) + 0.25 * Math.sin(PI * fora) * Math.sin(b * 6 + u * 8)]; };
  const ela: At = (tt) => { const v = dv(tt), s = Math.sin(tt * 3.4), alisa = v < 0 ? 1 - sm(-0.82, -0.66, v) : 0, vira = sm(-0.84, -0.56, v); return { p: soma(seq(v, [[-90, [F.sorriso, { h0: "aberta", h1: "aberta", m0: [0.1, 0.3, 0.7], m1: [0.1, 0.3, 0.7], np: -0.05 }]], [-0.8, [F.alegre, { m0: MAO.quadril, m1: MAO.quadril, h0: "punho", h1: "punho", cp: -0.16, np: -0.14, nr: 0.14 }], 0.24], [-0.02, [F.espanto, { np: 0, nr: 0, ny: 0.9 }], 0.08], [0.12, [F.susto, { ny: 0.9, m0: [0.6, 0.4, 0.3], m1: [0.6, 0.4, 0.3], h0: "aberta", h1: "aberta", cp: -0.1 }], 0.08], [0.62, [F.tonto, { ny: 0, m0: MAO.baixo, m1: MAO.baixo, h0: "solta", h1: "solta", ag: 0.12, cp: 0 }], 0.1]]), { nr: v > 0.7 ? 0.1 * Math.sin(tt * 7) : 0 }), w: { pos: ELA, ry: mix(PI - 0.5, PI / 2 + 0.1, vira), w0: [[X + 0.22, 0.98 + 0.16 * s, 22.66], alisa], w1: [[X + 0.3, 0.98 - 0.16 * s, 22.56], alisa] } }; };
  const branco = toonM("#ffffff", "soft", estampa("flor"), { side: THREE.DoubleSide });
  return <><Pano f={pano} m={[Z1 - Z0, H]} mat={branco} nx={36} ny={36} /><Corda a={[X, YV + 0.08, 21.0]} b={[X, YV + 0.04 + (u > 0 ? 0.1 * Math.exp(-u * 3) * Math.sin(u * 40) : 0), 22.4]} /><Corda a={[X, YV + 0.04 + (u > 0 ? 0.1 * Math.exp(-u * 3) * Math.sin(u * 40) : 0), 22.4]} b={[X, YV + 0.08, 24.5]} />
    {[0, 1, 2, 3].map((i) => { const v = u - 0.12, z = mix(Z0 + 0.08, Z1 - 0.08, i / 3); return <Peca key={i} nome="pregador" f={(o) => { if (o.v2) return pregador2(o); for (const s of [-1, 1]) o.cx([s * 0.02, 0, 0], [0.026, 0.17, 0.05], "#ff8a3c", { r: [0, 0, s * 0.1], ol: 0.008 }); }} p={v > 0 ? [X + 2.2 * v + 0.3 * i * v, Math.max(0.05, YV + 2.2 * v - 4.9 * v * v), z + (i - 1.5) * v] : [X, YV + 0.03, z]} r={v > 0 && v < 1 ? [v * 14, v * 9, 0] : [0, 0, 0]} />; })}
    <Poeira p={[X + 0.4, 0.1, 21.9]} t={u} s={0.4} n={12} dur={0.8} dir={[0.8, 0, 0]} />
    {[0, 1, 2].map((i) => { const v = u - 0.12 - 0.09 * i, k = cl(v / 0.7); return <Vida bicho key={i} nome={`galinha-beco${i}`} f={(o) => galinha(o, ["#ffffff", "#e8a04a", "#fff2dc"][i])} p={[-156.4 + i * 1.5 + 1.2 * k, 0.03 + (v > 0 ? 0.9 * Math.abs(Math.sin(PI * k)) + 0.04 * Math.abs(Math.sin(t * 20)) * (k < 1 ? 1 : 0) : 0), 23.9 + 0.3 * i + 0.7 * k]} ry={v > 0 ? 0.9 : 2 + 0.4 * Math.sin(t * 0.8 + i)} rx={v > 0 ? 0 : 0.35 * Math.max(0, Math.sin(t * 5 + i * 2)) ** 3} s={0.8} cam={cam} />; })}
    <Alguem d={VIUVA} at={ela} t={t} cam={cam} seed={51} /></>; };
export const QUEM_BECO = { "varal-beco": () => [X + 0.4, 1.5, 22.6] as V3, "dona-lencol": () => [ELA[0], 1.2, ELA[2]] as V3 };
