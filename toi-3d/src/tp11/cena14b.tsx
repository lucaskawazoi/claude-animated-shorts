// 14w · O minuto perfeito: 24 segundos sem fala, dez batidas. A câmera vai no caminhão; a cidade abre na frente dele, de oeste para leste, na ordem da rua: portão, patos, ponte, noiva, melancias, lençóis, pão, piano, gente, torre.
import React from "react";
import type { Cam, Ctx } from "../v4/palco";
import { Vivo } from "../v4/palco";
import { F, seq } from "../v4/cena-util";
import type { PoseP } from "../v4/cena-util";
import { P0 } from "../v4/l1-util";
import { blend } from "../v4/atuar";
import { PI, V3, cl, ease, mix, rnd, sm } from "../v4/num";
import type { SaidaC } from "../cidade/cena";
import { Multidao } from "../cidade/gente";
import { BOMBEIROS, PADEIRO } from "../cidade/moradores";
import { Peca } from "../cidade/lugares/rio-coisas";
import { AVO, NORA } from "../elenco/adultos";
import { HEROI } from "../elenco/gente";
import { Ave, PATO } from "../pecas/bichos/aves";
import { BandejaAluminio } from "../pecas/comida/servir";
import { PaoFrances } from "../pecas/lojas/padaria";
import { Melancia } from "../pecas/feira/fruta";
import { VaralFora } from "../pecas/fora/varal";
import { CaminhaoBombeiro, RODA_R } from "../pecas/lojas/bombeiro";
import { LuzQuartel, PLANTA_QUARTEL, Quartel } from "../pecas/lojas/quartel";
import { BRENO_TOCA, Gente, Nota } from "./coisas-04";
import { PianoDeRua } from "./piano";
import { ELE, OLHA, quadro, via } from "./cena01";
import { AVN, AVZ, Carro, LARGO, Noiva, REGE, S14, caixa } from "./cena14";
import { A, Z, cena } from "./util";

const seco: PoseP = { sweat: 0, tears: 0, shk: 0 };
/** altura da avenida: a ponte sobe a 6,98 entre −31 e 31 e desce até 91 */
const Y = (x: number) => 6.98 * cl((91 - Math.abs(x)) / 60);
const T0 = Z("14.31") + 0.55, T1 = A("14.32") - 0.1, B = (T1 - T0) / 10;
/** a câmera sentada no teto da cabine: o vermelho do carro embaixo do quadro, a rua inteira na frente */
const teto = (x: number, o: { h?: number; dz?: number; fov?: number; longe?: number } = {}): Cam => { const { h = 3.15, dz = 0.95, fov = 56, longe = 10 } = o; return { p: [x - 0.5, Y(x) + h, AVZ + dz], l: [x + longe, Y(x + longe) + 0.75, AVZ + dz * 0.2], fov }; };
/** a câmera correndo de costas na frente do para-choque: o caminhão enche o quadro */
const costas = (x: number, o: { d?: number; h?: number; dz?: number; fov?: number } = {}): Cam => { const { d = 7.6, h = 1.25, dz = 2.3, fov = 46 } = o; return { p: [x + d, Y(x + d) + h, AVZ + dz], l: [x + 0.6, Y(x) + 1.35, AVZ + 0.1], fov }; };
const treme = (t: number, k = 1): any => [0.012 * k * Math.sin(t * 47), 0.012 * k * Math.cos(t * 39), 0.002 * k * Math.sin(t * 31)];
const corre = (v: number, p: PoseP): any => ({ ...P0(p), pit: 0.22, f0: [0.06, 0.16 * Math.max(0, Math.sin(v)), 0.42 * Math.cos(v)], f1: [-0.06, 0.16 * Math.max(0, -Math.sin(v)), -0.42 * Math.cos(v)] });

/** 1 · o portão enrola e a luz da rua entra; o caminhão sai para dentro dela */
const portao = (c: Ctx): SaidaC => { const u = c.tt, V = PLANTA_QUARTEL.vaga, z = V[2] + 5.2 * Math.max(0, u - 1.0) ** 2 + 0.05 * Math.max(0, u - 0.8), ab = ease("io", cl((u - 0.05) / 1.0)), cam = via(u, [[0, [0.35, 0.95, -2.75], [2.35, 1.5, 3.2], 58], [B, [0.7, 1.0, -2.2], [2.5, 1.35, 4.4], 54, "io"]]);
  return { arte: 2, cam, vin: 0.25, ao: 0.3, exp: mix(0.95, 1.25, ab), foco: [2.6, 1.2, 1.5], faixa: 6, boke: 0.6, tremor: treme(c.t, sm(0.6, 1.2, u)), luz: <><LuzQuartel alvo={[1.6, 1, 0.8]} r={6} /><pointLight position={[2.7, 1.7, 5.4]} color="#fff0c4" intensity={60 * ab} distance={14} decay={1.3} /></>,
    nos: <><Quartel t={c.t} portao={ab} toca={0.9 * Math.sin(c.t * 16)} /><mesh position={[2.7, 2, 9]}><planeGeometry args={[14, 7]} /><meshBasicMaterial color="#ffe9b4" toneMapped={false} /></mesh><CaminhaoBombeiro p={[V[0], 0, z]} roda={z / RODA_R} luzes={0.7 + 0.3 * Math.sin(c.t * 9)} gira={c.t * 7} sino={0.7 * Math.sin(c.t * 9)} balanca={[-0.03 * sm(0.95, 1.2, u), 0]} />{[0, 1].map((i) => <Vivo key={i} d={BOMBEIROS[i]} at={() => ({ p: P0(F.alegre, seco, { m0: [0.2, 0.5, 0.5], m1: [0.2, 0.5, 0.5], h0: "punho", h1: "punho" }), w: { pos: [V[0] + (i ? 0.42 : -0.42), 0.53, z - 2.62] as V3, ry: 0 } })} t={c.t} t0={0} cam={cam.p} q={900} seed={i} />)}</> }; };

/** 2 · sete patos, já na faixa: a grande para a direita, os seis em leque, um para cada lado */
const XP = -118;
const patos = (c: Ctx): SaidaC => { const u = c.tt, x = XP - 15.5 + 9.2 * u, cam: Cam = u < 0 ? teto(x) : { p: [XP + 3.6, 0.62, AVZ + 1.9], l: [XP - 3.2, 0.85, AVZ + 0.1], fov: 52 }, k = (i: number) => ease("out", cl((u - 0.35 - 0.07 * i) / 0.75));
  return caixa(c, cam, <><Carro x={x} t={c.t} cam={cam.p} />{Array.from({ length: 7 }, (_, i) => { const l = i % 2 ? 1 : -1, z0 = AVZ - 1.6 + 0.52 * i, z1 = AVZ + l * (1.75 + 0.24 * i), q = k(i); return <Ave key={i} e={PATO} p={[XP + 0.12 * Math.sin(i * 2) + 0.5 * q, 0.03 + (0.32 * Math.sin(q * PI) + 0.04 * Math.abs(Math.sin(c.t * 11 + i))) * (q < 1 ? 1 : 0.3), mix(z0, z1, q)]} ry={l > 0 ? mix(0, 0.5, q) : mix(0, PI - 0.5, q)} s={i ? 0.56 : 1} t={c.t + 0.3 * i} seed={i} />; })}</>, [XP, 0.6, AVZ], { faixa: 9, tremor: treme(c.t, sm(0.6, 1.3, u)), rastro: 0.4 }); };

/** 3 · a ponte vista do rio: o caminhão em cima, ele de novo embaixo, na água */
const ponte = (c: Ctx): SaidaC => { const x = -17 + 11 * c.tt, cam: Cam = { p: [mix(-6, 3, c.tt / B), 1.6, AVZ + 27], l: [x * 0.8 + 1.5, 4.6, AVZ], fov: 40 }; return caixa(c, cam, <Carro x={x} y={6.98} t={c.t} cam={cam.p} gente={false} />, [x, 7.5, AVZ], { faixa: 26, boke: 0.2, rastro: 0.3 }); };

/** 4 · ela dança na beira; o véu passa por cima do vidro */
const noiva = (c: Ctx): SaidaC => { const u = c.tt, x = 9 + 9.5 * u, X = 24.5, cam = teto(x, { h: 3.0, dz: 0.2, fov: 54 }), v = cl((u - 0.75) / 1.05);
  return caixa(c, cam, <><Carro x={x} y={Y(x)} t={c.t} cam={cam.p} gente={false} /><Noiva t={c.t} cam={cam.p} p={[X, 6.98, AVZ + 2.7]} ry={-PI / 2 + 0.4} danca={1} />
    {v > 0 && v < 1 ? <Peca nome="tp11-veu" f={(o) => { for (let i = 0; i < 9; i++) o.esf([0.34 * (i - 4), 0.09 * Math.sin(i * 1.3), 0], [0.48, 0.07, 1.24 - 0.08 * Math.abs(i - 4)], "#fffaf2", { ol: 0 }); }} p={[mix(X - 0.6, x - 1.5, v), Y(x) + 1.7 + 2.1 * Math.sin(v * PI * 0.62), mix(AVZ + 2.4, AVZ - 1.6, v)] as any} r={[0.25 * Math.sin(u * 8), 0.5 + 0.6 * v, 0.2 * Math.sin(u * 6)] as any} /> : null}
    {[0, 1, 2].map((i) => <Nota key={i} p={[X - 1.2 + 0.5 * i, 8.2, AVZ + 2.3]} u={(u + 0.4 * i) % 1.6} cam={cam.p} c={["#ffd23f", "#ff7fae", "#4fd0f0"][i]} s={0.26} />)}</>, [X, 7.8, AVZ + 2], { faixa: 12, tremor: treme(c.t), rastro: 0.45 }); };

/** 5 · o goleiro vem correndo na frente e lança as três, uma a uma, por cima do capô */
const melancias = (c: Ctx): SaidaC => { const u = c.tt, x = 69 + 6.4 * u, bx = x + 6.2, TL = [0.35, 0.85, 1.35], cam: Cam = { p: [x + 9.6, Y(x + 9.6) + 1.5, AVZ + 2.9], l: [x + 2.6, Y(x + 2.6) + 1.75, AVZ + 0.2], fov: 50 };
  return caixa(c, cam, <><Carro x={x} y={Y(x)} t={c.t} cam={cam.p} sobe={0} />
    <Gente seed={17} d={BRENO_TOCA} c={c} cam={cam.p} q={2048} f={(t: number) => { const q = t - c.t + c.tt, bx0 = 69 + 6.4 * q + 6.2, n = TL.findIndex((a) => q < a + 0.22), pul = TL.reduce((s, a) => s + (q > a - 0.2 && q < a + 0.25 ? Math.sin(((q - a + 0.2) / 0.45) * PI) : 0), 0); return { p: { ...corre(q * 15, { ...(pul > 0.05 ? F.forca : F.alegre), ...seco }), m0: [0.2, pul > 0.05 ? 0.95 : -0.05, pul > 0.05 ? 0.2 : 0.6], m1: [0.2, pul > 0.05 ? 0.95 : -0.05, pul > 0.05 ? 0.2 : 0.6], h0: "aberta", h1: "aberta", np: -0.2 * pul }, w: { pos: [bx0, Y(bx0) + 0.22 * pul, AVZ + 1.75] as V3, ry: n < 0 ? PI / 2 : PI / 2 + 0.5 * pul } } as any; }} />
    {TL.map((a, i) => { const q = cl((u - a) / 0.85), so = u < a; if (q >= 1) return null; const p: V3 = so ? [bx + 0.42, Y(bx) + 0.62 + 0.34 * (i - TL.filter((b) => u >= b).length), AVZ + 1.75] : [mix(bx + 0.2, x + 0.6, q), Y(x) + 1.3 + 2.5 * Math.sin(q * PI) + 0.4 * q, mix(AVZ + 1.75, AVZ - 1.9, q)]; return <Melancia key={i} p={p} sem={i} r={[q * 5, i, q * 4]} />; })}</>, [x + 5, Y(x) + 1.6, AVZ + 1], { faixa: 7, rastro: 0.35 }); };

/** 6 · quatro varais atravessados; a vizinha puxa a corda e os lençóis sobem um a um, na frente do vidro */
const lencois = (c: Ctx): SaidaC => { const u = c.tt, x = 93.5 + 8 * u, cam = teto(x, { h: 2.95, dz: 0.5, fov: 58 }), CL = ["#fffaf2", "#ffd6e2", "#cfeaff", "#fff1b8"];
  return caixa(c, cam, <><Carro x={x} y={Y(x)} t={c.t} cam={cam.p} gente={false} />{[0, 1, 2, 3].map((i) => { const X = 101 + 4.6 * i, k = ease("out", cl((u - 0.2 - 0.46 * i) / 0.55)), h = mix(2.7, 6.6, k); return <group key={i}><VaralFora a={[X, h, AVZ - 4.3]} b={[X, h + 0.15, AVZ + 4.3]} t={c.t + i} sopro={0.4 + 0.5 * Math.sin(k * PI)} pecas={[1.4, 3.1, 4.9, 6.7].map((z, j) => ({ z, k: "lencol" as const, c: CL[(i + j) % 4], s: 1.15 }))} /><Peca nome="tp11-mastro" f={(o) => o.cil([0, 0, 0], 0.05, 0.06, 7.2, "#c98a4e", { ol: 0.012 })} p={[X, 3.55, AVZ - 4.35] as any} /><Peca nome="tp11-mastro" f={(o) => o.cil([0, 0, 0], 0.05, 0.06, 7.2, "#c98a4e", { ol: 0.012 })} p={[X, 3.55, AVZ + 4.35] as any} /></group>; })}
    {[AVO, NORA].map((d, i) => { const X = 101 + 9.2 * i + 0.5; return <Vivo key={i} d={d} at={(t) => { const q = (t * 2.2 + i) % 1; return { p: P0(F.alegre, seco, { m0: [0.1, 0.9 - 0.7 * q, 0.35], m1: [0.1, 0.3 + 0.6 * q, 0.35], h0: "punho", h1: "punho", np: -0.25 }), w: { pos: [X, i ? 0.12 : 0.02, AVZ - 3.7] as V3, ry: -PI / 2 + 0.7 } }; }} t={c.t} t0={0} cam={cam.p} q={900} seed={i} />; })}</>, [x + 7, 2.2, AVZ], { faixa: 9, tremor: treme(c.t), rastro: 0.45 }); };

/** 7 · os dois jogam a tábua de pão para o alto; o caminhão passa por baixo; ela volta para as mãos */
const RT = 2.02, tabua = (u: number) => u < 0.18 ? 1.15 : u < 0.36 ? mix(1.15, RT, ease("in", (u - 0.18) / 0.18)) : u < 2.2 ? RT + 2.0 * (1 - ((u - 1.28) / 0.92) ** 2) : RT;
const pao = (c: Ctx): SaidaC => { const u = c.tt, X = 121, x = 106.5 + 8.6 * u, k = ease("out", cl((u - 0.18) / 0.3)), yb = tabua(u), hy = Math.min(yb, RT) - 0.09, cam: Cam = { p: [X + 3.7, 1.5, AVZ + 4.7], l: [X - 0.6, 1.9, AVZ + 0.5], fov: 48 };
  return caixa(c, cam, <><Carro x={x} t={c.t} cam={cam.p} />{[1, -1].map((l) => <React.Fragment key={l}><Peca nome="tp11-caixote" f={(o) => { o.cx([0, 0.36, 0], [0.9, 0.72, 0.8], "#d99a5a", { ol: 0.012 }); for (const y of [0.16, 0.4, 0.62]) o.cx([0, y, 0.405], [0.92, 0.12, 0.02], "#e9b877", { ol: 0.006 }); }} p={[X, 0, AVZ + l * 2.05] as any} /><Vivo d={l > 0 ? PADEIRO : NORA} at={() => ({ p: blend(P0(F.determinado, seco, { h0: "aberta", h1: "aberta" }), P0(F.alegre, seco, { h0: "aberta", h1: "aberta", np: -0.35 }), k), w: { pos: [X, 0.72, AVZ + l * 2.05] as V3, ry: l > 0 ? PI : 0, w0: [[X + 0.28 * l, hy, AVZ + l * 1.75], 1], w1: [[X - 0.28 * l, hy, AVZ + l * 1.75], 1] } })} t={c.t} t0={0} cam={cam.p} q={1100} seed={3 + l} /></React.Fragment>)}
    <Peca nome="tp11-tabua" f={(o) => o.cx([0, 0, 0], [0.75, 0.05, 3.9], "#e2ab6b", { ol: 0.01 })} p={[X, yb - 0.05, AVZ] as any} />{Array.from({ length: 22 }, (_, i) => <PaoFrances key={i} p={[X + (i % 2 ? 0.17 : -0.17), yb + 0.03 + (0.3 + 0.12 * rnd(i + 5)) * Math.sin(PI * cl((u - 0.4) / 1.8)), AVZ - 1.75 + 0.33 * Math.floor(i / 2)]} r={[0, 0.2 * (rnd(i) - 0.5), 0]} s={1.15} sem={i + 1} />)}</>, [X, 1.8, AVZ + 1], { faixa: 7, rastro: 0.3 }); };

/** 8 · o piano roda uma volta inteira, a tampa abre, uma nota */
const piano = (c: Ctx): SaidaC => { const u = c.tt, X = 137, x = 121.5 + 8.4 * u, g = ease("io", cl((u - 0.15) / 1.25)), nt = u > 1.2 ? Math.exp(-(u - 1.2) * 3) : 0, cam: Cam = { p: [X + 4.6 - 0.5 * u, 1.35, AVZ + 4.4], l: [X - 0.9, 1.15, AVZ + 0.9], fov: 46 };
  return caixa(c, cam, <><Carro x={x} z={AVZ - 0.6} t={c.t} cam={cam.p} /><PianoDeRua p={[X, 0, mix(AVZ - 0.4, AVZ + 2.45, g)]} ry={0.25 + 2 * PI * g} t={c.t} cam={cam.p} anda={g < 1 ? 1 : 0} tampa={ease("out", cl((u - 0.95) / 0.35))} nota={nt > 0.02 ? [14, nt] : null} />{[0, 1, 2, 3].map((i) => <Nota key={i} p={[X - 0.5 + 0.35 * i, 1.35, AVZ + 2.6]} u={u - 1.2 - 0.09 * i} cam={cam.p} c={["#ffd23f", "#ff7fae", "#4fd0f0", "#8be36b"][i]} lado={i % 2 ? 1 : -1} s={0.34} />)}</>, [X, 1.1, AVZ + 1.4], { faixa: 5, rastro: 0.3 }); };

/** 9 · a praça cheia abre como um zíper; as dezessete crianças vão correndo dos dois lados */
const ziper = (c: Ctx): SaidaC => { const u = c.tt, zc = 33 - 6.6 * u, cam: Cam = { p: [0.55, 3.2, zc + 0.2], l: [0, 1.5, zc - 11], fov: 58 };
  return { arte: 2, cam, vin: 0.15, ao: 0.2, foco: [0, 1.2, zc - 8], faixa: 12, boke: 0.5, rastro: 0.45, tremor: treme(c.t), sombra: { p: [0, 0, zc - 9], r: 13 }, nos: <><Carro x={0} z={zc} ry={PI} t={c.t} cam={cam.p} gente={false} />
    <Multidao n={240} t={c.t} cam={cam.p} v={0.01} perto={6} semente={21} anda={(i) => { const l = i % 2 ? 1 : -1, z = 9.5 + 17.5 * rnd(i * 3 + 1), a0 = 0.18 + 3.4 * rnd(i * 7 + 2) ** 1.3, d = zc - 3 - z, ab = 1 - sm(3.2, 6.2, d), xx = a0 + 1.75 * ab * (1 - 0.32 * cl(a0 / 3.6)), pulo = 0.16 * Math.abs(Math.sin(c.t * 6.5 + i)); return { p: [l * xx, pulo * ab, z], ry: ab > 0.4 ? (l * -PI) / 2 : 0, fase: c.t * 9 + i, anda: ab > 0.05 && ab < 0.95 ? 1 : 0 }; }} />
    <Multidao n={17} t={c.t} cam={cam.p} v={0.01} perto={9} semente={31} anda={(i) => { const l = i % 2 ? 1 : -1; return { p: [l * (1.75 + 0.35 * (i % 3)), 0.1 * Math.abs(Math.sin(c.t * 7 + i * 1.7)), zc - 4.6 - 0.62 * i], ry: PI, fase: c.t * 13 + i, anda: 1 }; }} /></> }; };

/** 10 · do alto: o último compasso dela, e o caminhão entra na praça lá embaixo */
const compasso = (c: Ctx): SaidaC => { const u = c.tt, z = 27 - 7.2 * Math.min(u, 1.7) - 3.2 * ease("out", cl((u - 1.7) / 0.7)), cam = via(u, [[0, [1.75, 9.75, 0.35], [-1.2, 4.2, 17], 52], [B, [1.6, 9.6, 0.45], [-0.6, 3.4, 14], 50, "io"]]), fim = sm(1.55, 1.8, u);
  return quadro(c, cam, <><Vivo d={HEROI} at={(t) => ({ p: seq(t, [[-9, [F.determinado, seco, { mc: 0.3, ...REGE(t) }]]]), w: { pos: ELE, ry: 0.05 } })} t={c.t} t0={0} cam={cam.p} q={600} seed={1} /><Carro x={0.4} z={z} ry={PI} t={c.t} cam={cam.p} gente={false} /><Multidao n={200} t={c.t} cam={cam.p} v={0.01} perto={0} semente={21} anda={(i) => { const l = i % 2 ? 1 : -1, r = rnd(i * 7 + 2); return { p: [0.4 + l * (1.9 + 4.2 * r), 0.15 * Math.abs(Math.sin(c.t * 6.5 + i)), 12.5 + 15 * rnd(i * 3 + 1)], ry: (l * -PI) / 2, fase: c.t * 9 + i, anda: 0 }; }} /></>, { Sf: S14, foco: [0.8, 9, 0.8], faixa: 3, boke: 0.5, mae: { q: 2048, livre: { ...OLHA, bags: 0.6, gy: -0.6, np: 0.2, m0: [mix(0.7 + 0.25 * Math.sin(c.t * 5.2), 0.95, fim), mix(0.35 + 0.42 * Math.sin(c.t * 5.2), 0.75, fim), 0.5], h0: fim > 0.5 ? "punho" : "aberta" } }, sombra: { p: [0, 5, 10], r: 14 } }); };

const L: [string, (c: Ctx) => SaidaC, any?][] = [["1", portao], ["2", patos, AVN], ["3", ponte, AVN], ["4", noiva, AVN], ["5", melancias, AVN], ["6", lencois, AVN], ["7", pao, AVN], ["8", piano, AVN], ["9", ziper, LARGO], ["10", compasso, LARGO]];
export const CENA14B = cena(L.map(([n, f, o], i) => [`14w${n}`, T0 + B * i, f, o] as any));
