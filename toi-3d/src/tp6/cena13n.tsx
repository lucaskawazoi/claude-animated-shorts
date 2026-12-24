// TP6 · cena 13, falas novas: depois do puxão, o silêncio. Pela primeira vez no filme ele não tem sono: olha as duas mãos e entende. E lá embaixo a cidade acorda: uma janela, dez, todas.
import React from "react";
import * as THREE from "three";
import { EU } from "./gente6";
import { F, PoseP, seq, soma } from "../v4/cena-util";
import { PI, V3, cl, ease, mix, ring, rnd, sm } from "../v4/num";
import type { Cam } from "../v4/palco";
import { At, SENTA } from "../v4/util-l2";
import { GEO, TM, Traco } from "../v4/malha";
import { Ciscos, Poeira } from "../v4/efeitos";
import type { SaidaC } from "../cidade/cena";
import { NINGUEM } from "../cidade/cena";
import { PASSANTES, VELHINHO } from "../cidade/moradores";
import { A, C6, PAL, Plano6, pc } from "./t6";
import { Rocha } from "./arte/serra";
import { Gato6 } from "./arte/gato";
import { senta } from "./cena11";
import { NAPEDRA, PK, Pedra } from "./cena13";
import { Halo7 } from "./cena07";
import { Ele, leva } from "./u6";

const SERRA13 = { ...NAPEDRA, /** o gavião já foi embora: aqui não há ninguém além dele */ deixas: { "gaviao.desvia": -4 } }, fora = (cam: Cam, nos: React.ReactNode, o: Partial<SaidaC> = {}): SaidaC => ({ cam, nos, faixa: 2.4, boke: 1.0, exp: 1.3, ar: 0.6, sol: [84, 3.4], rastro: 0, ...o }) as SaidaC;
/** passarinho de longe: duas penas que batem */
const Aves: React.FC<{ t: number; p: (i: number) => V3; n?: number; s?: number; c?: string }> = ({ t, p, n = 9, s = 1, c = "#2f2a58" }) => (<Traco.Provider value={0}>{Array.from({ length: n }, (_, i) => <group key={i} position={p(i)} rotation={[0, 0.5, 0]} scale={s * (0.8 + 0.5 * rnd(i * 3))}>{[-1, 1].map((k) => <TM key={k} geo={GEO.mecha} c={c} p={[k * 0.35, 0.1, 0]} r={[0, 0, k * (-1.15 + 0.7 * Math.sin(t * 17 + i * 1.9))]} s={[0.2, 0.9, 0.1]} noOl />)}</group>)}</Traco.Provider>);

// ---------------- 13n1 · pela primeira vez, você sente a força que tem ----------------
/** o plano mais comprido do filme: as palmas, os punhos que fecham sozinhos, e o rosto acordado. O sol, do lado dele, chega junto */
const NOCHAO = senta(EU, 0.02, -1.7, -0.4, -PI / 2), DESPERTO: PoseP = { ...F.neutro, bags: 0, o0: 1.12, o1: 1.12, es: 1.05, b0: 0.35, b1: 0.35, a0: 0.4, a1: 0.4, mw: 0.32 };
const p13n1 = (c: C6): SaidaC => { const { tt, t, x } = c, FO = x(PAL("13.18a", "forca")) + 0.02, AB = FO + 1.3, OL = FO + 1.75, luz = sm(0.2, OL + 0.7, tt), pulso = ring(tt - FO - 0.22, 7, 2.6) * (tt > FO + 0.22 ? 1 : 0), treme = 1 - sm(0, FO + 0.2, tt), cam: Cam = leva(cl(tt / c.d), { p: [-3.1, 1.04, 0.32], l: [-1.86, 0.74, -0.4], fov: 48 }, { p: [-2.86, 0.96, 0.18], l: [-1.78, 0.86, -0.4], fov: 43 });
  const at: At = (u) => ({ p: soma(seq(u, [[0, [DESPERTO, SENTA, { m0: [0.02, -0.08, 0.66], m1: [0.02, -0.08, 0.66], h0: "aberta", h1: "aberta", np: 0.3, gy: -0.75, mo: 0.16, mr: 0.6, sh: 0.35, cp: 0.12 }]], [FO, [{ h0: "punho", h1: "punho", m0: [0.02, 0.0, 0.62], m1: [0.02, 0.0, 0.62], mo: 0.02, sh: 0.1, cp: 0.02, np: 0.24 }], 0.34, "io"], [AB, [{ h0: "aberta", h1: "aberta", m0: [0.06, -0.1, 0.62], m1: [0.06, -0.1, 0.62] }], 0.4, "io"], [OL, [{ np: -0.05, gy: 0.12, gx: 0.1, ny: 0.1, o0: 1.2, o1: 1.2, es: 1.1, b0: 0.5, b1: 0.5, mc: 0.55, mw: 0.42, tears: 0.3, sh: 0, cp: -0.05 }], 0.6, "io"]]),
    { m0: [0, 0.012 * treme * Math.sin(u * 43), 0], m1: [0, 0.012 * treme * Math.sin(u * 47 + 1), 0], tu: 0.25 + 0.5 * pulso + 0.12 * Math.sin(u * 5), br: 0.03 * Math.sin(u * 3.2) }), w: NOCHAO });
  return fora(cam, <><Pedra t={t} /><Ele at={at} c={c} cam={cam} q={1700} vida={0.5} />
    {/* as pedrinhas em volta dão um pulinho quando os punhos fecham: é o corpo dele que elas sentem */}{Array.from({ length: 12 }, (_, i) => { const u = tt - FO - 0.24 - 0.02 * i, y = u > 0 && u < 0.5 ? 0.13 * Math.sin((u / 0.5) * PI) * (0.6 + 0.6 * rnd(i)) : 0, a = i * 2.4; return <Rocha key={i} i={i} p={[-2.35 + 0.55 * Math.cos(a) * (0.6 + rnd(i * 3)), 0.02 + y, -0.35 + 0.8 * Math.sin(a)]} r={[i + y * 9, i * 2, y * 7]} s={0.035 + 0.03 * rnd(i * 7)} />; })}
    <Poeira p={[-2.05, 0.02, -0.4]} t={tt - FO - 0.24} s={0.12} n={12} dur={1.1} c="#ffe3c4" abre={2.4} /><Ciscos p={[-2.3, 0.9, -0.3]} s={[2.2, 1.6, 2.2]} t={t * 0.6} n={46} k={0.02} c="#ffe6a0" op={0.4 + 0.5 * luz} /><Aves t={t} p={(i) => [9 + 3 * i - 2.2 * tt, 6 + 1.6 * rnd(i * 5) + 0.3 * tt, -26 - 5 * rnd(i * 9)]} n={7} /></>, { foco: [-1.95, 0.66, -0.36], faixa: 0.75, boke: 1.3, exp: mix(1.2, 1.36, luz), sol: [84, mix(3.2, 4.6, luz)], sombra: { p: [-1.7, 0.4, -0.4], r: 3 }, luz: (<><pointLight position={[-2.5, 1.25, 0.75]} color="#ffc873" intensity={mix(0.5, 2.6, luz)} distance={4} decay={1.4} /><pointLight position={[-3.2, 0.7, -1.4]} color="#8fa0ff" intensity={1.1} distance={4} decay={1.4} /></>) }); };

// ---------------- 13n2 · uma janela acende ----------------
/** a primeira janela (mundo): sobrado da primeira rua ao pé da serra */
const JAN: V3 = [100.29, 5.44, -129.04], VISTA = { hora: 5.62, sem: ["transito", "passeio", "casa-dele"], semGente: NINGUEM }, naPedra = (p: V3): V3 => [PK[0] + p[0], PK[1] + p[1], PK[2] + p[2]];
const vista = (cam: Cam, nos: React.ReactNode, o: Partial<SaidaC> = {}): SaidaC => ({ cam, nos, foco: 300, faixa: 900, boke: 0, exp: 1.05, ar: 0.45, sol: [84, 0.8], rastro: 0.25, acesa: -0.03, ...o }) as SaidaC;
/** luz de janela feita à mão: o vidro aceso e o clarão */
const Acende: React.FC<{ p: V3; k: number; cam: V3; s?: number }> = ({ p, k, cam, s = 1 }) => (k < 0.01 ? null : <><mesh position={p} rotation={[0, PI, 0]}><planeGeometry args={[1.35, 1.5]} /><meshBasicMaterial color={new THREE.Color(1.6 * k, 1.12 * k, 0.5 * k)} toneMapped={false} /></mesh><Halo7 p={[p[0], p[1], p[2] - 1.2]} s={15 * s * k} cam={cam} c="#ffb85a" op={0.85 * k} /><Halo7 p={[p[0], p[1], p[2] - 1.4]} s={5 * s * k} cam={cam} c="#fff0c0" op={0.9 * k} /></>);
const p13n2 = (c: C6): SaidaC => { const { tt, t, x } = c, AC = x(PAL("13.18b", "acende")) - 0.02, k = ease("back", cl((tt - AC) / 0.16)), vai = ease("io", cl(tt / (c.d + 0.1))), cam: Cam = leva(vai, { p: naPedra([0.6, 2.4, 3.4]), l: [60, 40, -120], fov: 44 }, { p: [80, 62, -246], l: [98.5, 9, -128], fov: 27 });
  return vista(cam, <><group position={PK}><Pedra t={t} /></group><Acende p={JAN} k={k} cam={cam.p} s={1.15} /><Aves t={t} p={(i) => [70 + 7 * i - 5 * tt, 118 - 3 * i + 1.5 * tt, -270 - 6 * rnd(i * 9)]} n={6} s={2.2} c="#4a4a86" /></>); };

// ---------------- 13n3 · depois, dez ----------------
/** as outras nove, na ordem em que acendem: [x, y, z] do vidro, vistas do gramado */
const DEZ13: V3[] = [[94.92, 5.44, -129.04], [82.78, 5.44, -129.29], [97.6, 2.34, -129.04], [77.51, 2.34, -129.29], [80.15, 5.44, -129.29], [85.42, 5.44, -129.29], [82.78, 2.34, -129.29], [94.92, 2.34, -129.04], [77.51, 5.44, -129.29]];
/** a primeira rua ao pé da serra: dez janelas, uma atrás da outra; quem dormia sai na calçada e olha para cima, para nós. O gato já sabia */
const RUA13 = [{ d: VELHINHO, x: 83.4, z: -147.5, e: 0.0 }, { d: PASSANTES[3], x: 87.2, z: -149, e: 0.16 }, { d: PASSANTES[6], x: 92.4, z: -146.4, e: 0.3 }];
const p13n3 = (c: C6): SaidaC => { const { tt, t, x } = c, DZ = x(PAL("13.18b", "dez")) - 0.12, a = mix(-0.03, 0.232, cl((tt - DZ + 0.1) / 0.5)), cam: Cam = leva(cl(tt / c.d), { p: [86.0, 2.3, -157.4], l: [87.6, 4.6, -128], fov: 50 }, { p: [86.6, 2.0, -155.2], l: [87.4, 4.2, -128], fov: 50 }), aco = sm(DZ, DZ + 0.12, tt);
  return vista(cam, <><Acende p={JAN} k={1} cam={cam.p} s={0.3} />{DEZ13.map((p, i) => <Acende key={i} p={p} k={ease("back", cl((tt - DZ + 0.08 - 0.055 * i) / 0.12))} cam={cam.p} s={0.3} />)}{RUA13.map((q, i) => { const at: At = (u) => { const g = DZ + q.e; return { p: soma(seq(u, [[0, [F.tedio, { np: 0.1, nr: 0.14 * (i % 2 ? 1 : -1), m0: [-0.2, 0.62, 0.45], h0: "punho", bags: 0.5 }]], [g, [F.espanto, { np: -0.34, gy: 0.85, nr: 0, m0: [0.4, -0.35, 0.4], m1: [0.4, -0.3, 0.4], h0: "aberta", h1: "aberta", mo: 0.6, sh: 0.4 }], 0.14, "back"]]), { y: 0.1 * ring(u - g, 13, 5) * (u > g ? 1 : 0), nr: 0.04 * Math.sin(u * 2.4 + i) }), w: { pos: [q.x, 0.05, q.z], ry: PI + 0.12 * (i - 1) } }; }; return <Ele key={i} d={q.d} at={at} c={c} cam={cam} q={760} seed={i + 4} />; })}
    <Gato6 p={[84.4, 1.3 + 0.14 * ring(tt - DZ, 12, 6) * aco, -151.6]} ry={2.5} s={1.4} t={t} dorme={tt < DZ} /><MuroGato /></>, { acesa: a, foco: [87, 1.3, -147.5], faixa: 60, boke: 0.6, exp: 1.25, ar: 0.7, sol: [84, 1.2], luz: (<><pointLight position={[87, 3.2, -151.5]} color="#ffbf6a" intensity={mix(2, 26, sm(DZ, DZ + 0.6, tt))} distance={13} decay={1.4} /><directionalLight position={[-0.4, 0.7, -1]} color="#8fa2ff" intensity={0.9} /></>) }); };
/** muro baixo de jardim, com vaso, onde o gato dorme */
const MuroGato: React.FC = () => (<group position={[84.1, 0, -151.4]}><Traco.Provider value={0.012}>{Array.from({ length: 7 }, (_, i) => <Rocha key={i} i={i} p={[-1.5 + 0.55 * i, 0.52, 0.1 * (rnd(i) - 0.5)]} r={[0.1 * rnd(i), rnd(i * 3) * 3, 0]} s={[0.66, 0.7, 0.55]} />)}{Array.from({ length: 6 }, (_, i) => <Rocha key={`b${i}`} i={i + 2} p={[-1.3 + 0.58 * i, 1.0, 0.08 * (rnd(i * 5) - 0.5)]} r={[0, rnd(i * 7) * 3, 0.1]} s={[0.64, 0.56, 0.5]} />)}</Traco.Provider></group>);

// ---------------- 13n4 · depois, todas ----------------
/** a cidade inteira, do alto da pedra: a luz sai do pé da serra e corre até o mar */
const p13n4 = (c: C6): SaidaC => { const { tt, t, x } = c, TO = x(PAL("13.18b", "todas")) - 0.04, u = cl((tt - TO) / 0.75), a = mix(0.232, 1.2, ease("in", u)), sobe = ease("io", cl(tt / (c.d + 0.2))), cam: Cam = leva(sobe, { p: naPedra([-1.6, 1.9, 1.2]), l: [22, 60, 0], fov: 46 }, { p: naPedra([-3.2, 4.2, -3.6]), l: [10, 66, 60], fov: 43 });
  return vista(cam, <><group position={PK}><Pedra t={t} /></group><Acende p={JAN} k={1} cam={cam.p} s={0.7} /><Aves t={t} p={(i) => { const v = Math.max(0, tt - TO - 0.05 * i); return [10 + 7 * i + 9 * v * (i % 2 ? 1 : -1), 150 + 26 * v + 4 * rnd(i), -330 + 16 * rnd(i * 5) - 12 * v]; }} n={tt > TO ? 14 : 0} s={2.6} c="#3b3670" />
    {/* o ar em cima da cidade esquenta */}{[-150, -70, 20, 110, 190].map((q, i) => <Halo7 key={q} p={[q, 24, -40 + 30 * (i % 2)]} s={260} cam={cam.p} c="#ff9a3c" op={0.3 * sm(0.1 + 0.05 * i, 1.0, u)} />)}</>, { acesa: a, exp: mix(1.0, 1.12, u), sol: [84, 0.8] }); };

// ---------------- 13n5 · foi você ----------------
/** a cidade toda acesa no rosto dele; ele olha as mãos, olha a cidade, e esconde as mãos nas costas */
const p13n5 = (c: C6): SaidaC => { const { tt, t } = c, cam: Cam = leva(cl(tt / c.d), { p: [-1.5, 0.98, 1.35], l: [-1.72, 0.74, -0.4], fov: 43 }, { p: [-1.52, 0.94, 1.2], l: [-1.72, 0.75, -0.4], fov: 42 }), S = senta(EU, 0.02, -1.7, -0.4, 0.06);
  const at: At = (u) => ({ p: soma(seq(u, [[0, [DESPERTO, SENTA, { m0: [0.02, -0.1, 0.62], m1: [0.02, -0.1, 0.62], h0: "aberta", h1: "aberta", np: 0.02, gy: 0, o0: 1.28, o1: 1.28, mo: 0.32, mr: 0.8, b0: 0.8, b1: 0.8 }]], [0.3, [{ np: 0.2, gy: -0.8 }], 0.12], [0.56, [F.vergonha, { bags: 0, np: 0, gy: 0.05, gx: -0.75, m0: [0.3, -0.62, -0.5], m1: [0.3, -0.62, -0.5], sh: 0.75, mo: 0, mw: 0.4, blush: 0.8 }], 0.14]]), { tu: 0.3 + 0.12 * Math.sin(u * 6) }), w: S });
  return fora(cam, <><Pedra t={t} /><Ele at={at} c={c} cam={cam} q={1500} vida={0.6} /><Ciscos p={[-1.6, 0.9, 0.2]} s={[2.2, 1.4, 1.6]} t={t} n={34} k={0.02} c="#ffd98a" op={0.9} /><Aves t={t} p={(i) => [-16 + 4 * i + 4 * tt, 8 + 1.4 * rnd(i * 5), -34]} n={6} /></>, { foco: [-1.7, 0.75, -0.1], faixa: 0.8, boke: 1.2, exp: 1.25, sol: [84, 4.4], sombra: { p: [-1.7, 0.4, -0.4], r: 3 }, luz: <pointLight position={[-1.4, 0.25, 1.1]} color="#ffb04a" intensity={3.0 + 0.3 * Math.sin(t * 9)} distance={4.5} decay={1.3} /> }); };

export const C13N: Plano6[] = [
  pc("13n1", PAL("13.18a", "sente") - 0.12, SERRA13, p13n1), pc("13n2", A("13.18b") - 0.12, VISTA, p13n2), pc("13n3", PAL("13.18b", "Depois") - 0.1, VISTA, p13n3), pc("13n4", PAL("13.18b", "Depois", 2) - 0.1, VISTA, p13n4), pc("13n5", PAL("13.18b", "todas") + 1.25, SERRA13, p13n5),
];
