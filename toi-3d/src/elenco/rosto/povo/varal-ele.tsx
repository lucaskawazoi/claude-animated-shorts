// O VIZINHO DO VARAL · estende a camisa do avesso quando ela olha. Emicida (o olho sério que escuta), Alexandre Nero (a sobrancelha que não disfarça), Chico César (o riso que escapa e ele tenta recolher).
// Nenhum é ele. Misturados, viram um tímido de barba bem feita: o rosto inteiro diz «nada», e a orelha entrega.
import React from "react";
import * as THREE from "three";
import type { Def, Pessoa, Pose } from "../../../v4/atuar";
import { V3, cl, mix, sm } from "../../../v4/num";
import { TM, fioLiso } from "../../../v4/malha";
import { gau } from "../../panos";
import { Frente, Nariz, Orelhas, cabeca, desvio, peleDe } from "../volume";
import { Cara, Rosto, cara, pesos, proprio, vai } from "../traco";
import { Fios, polo } from "./velho";

const forma = polo(cabeca({ l: 1.03, cima: 0.99, baixo: 1.03, z: 0.99, fino: 0.1, de: 0.25, quina: 0.3, boch: [0.016, -0.36, 0.5], queixo: [0.01, -0.96, 0.4], abre: 0.045 }));
export const ROSTO: Rosto = {
  olho: { th: 0.335, y: 0.0, w: 0.092, h: 0.108, ci: -0.006, co: 0.018, pico: -0.08, cheio: 0.9, fundo: 0.86, fcheio: 0.95, irx: 0.078, iry: 0.104, ix: -0.02, cor: "#7a4a26", lc: 0.031, lb: 0, capuz: 0.12, feliz: [0.95, 0.3] },
  sobr: { l: 0.185, g: [0.034, 0.05, 0.018], arco: 0.014, pico: 0.5, y: -0.168, x: 0.004, cai: 0.1, cor: "#2f2645", mov: 0.8, d: { y: -0.176, cai: 0.16 } },
  boca: { w: 0.84, lw: 0.027, afina: 0.45, x: -0.01, y: 0.03, canto: [0.018, 0], labio: [0.044, 0.034, 0.0085], dente: { h: 1.1, n: 7 } },
  rubor: [0.63, 0.145, 0.088, 0.054, 0.4],
  jeito: (c, w) => { const ra = w.ra * (1 - cl(c.mc * 1.5)), calma = (1 - w.ri) * (1 - w.su) * (1 - ra) * (1 - w.me) * (1 - w.ve) * (1 - w.tr) * (1 - 0.8 * w.te);
    // parado: sério, olhando para o pregador
    c.gy -= 0.42 * calma; c.gx += 0.22 * calma; c.o0 *= 1 - 0.1 * calma; c.o1 *= 1 - 0.1 * calma; c.ms += 0.25 * calma; c.mc += 0.32 * calma; c.mw *= 1 - 0.14 * calma; c.a0 += 0.18 * calma; c.a1 += 0.18 * calma;
    // sorriso: escapa por um lado, e ele olha para baixo para recolher
    const abre = w.ri * (1 - w.gar); vai(c, "ms", 0.12, abre); c.mc *= 1 - 0.42 * w.ri; c.mo = Math.max(c.mo, 0.2 * abre); c.te = Math.max(c.te, 0.65 * w.ri); vai(c, "mw", 0.66, abre); vai(c, "gy", -0.5, abre * 0.8); vai(c, "gx", 0.4, abre * 0.8); vai(c, "lb", 0.26, w.ri * sm(0.1, 0.4, c.o0)); vai(c, "a0", 0.55, abre); vai(c, "a1", 0.45, abre); c.mo *= 1 - 0.46 * w.gar; c.boch = w.ri;
    // susto: ela falou o nome dele
    vai(c, "shk", 0.3, w.su); vai(c, "o0", 1.26, w.su); vai(c, "o1", 1.26, w.su); vai(c, "mo", 0.16, w.su); vai(c, "mr", 1, w.su); vai(c, "mw", 0.38, w.su); vai(c, "a0", 0.6, w.su); vai(c, "a1", 0.6, w.su); c.blush = Math.max(c.blush, 0.4 * w.su);
    // raiva: engole
    vai(c, "o0", 0.76, ra); vai(c, "o1", 0.76, ra); vai(c, "la", 0.5, ra); vai(c, "mw", 0.5, ra); vai(c, "mc", -0.5, ra); vai(c, "a0", -0.8, ra); vai(c, "a1", -0.7, ra); vai(c, "b0", -0.7, ra); vai(c, "b1", -0.6, ra); c.aperta = 0.4 * ra;
    // mentira («só vim ver a roupa»): uma sobrancelha sobe sozinha e conta tudo
    vai(c, "gx", -0.8, w.me); vai(c, "gy", 0.5, w.me); vai(c, "mc", 0.15, w.me); vai(c, "ms", -0.4, w.me); vai(c, "mw", 0.42, w.me); vai(c, "b0", 0.0, w.me); vai(c, "b1", 0.95, w.me); vai(c, "a0", 0.3, w.me); vai(c, "a1", 0.65, w.me);
    // vergonha: o chão nunca foi tão interessante
    vai(c, "gx", 0.25, w.ve); vai(c, "gy", -1, w.ve); vai(c, "o0", 0.5, w.ve); vai(c, "o1", 0.5, w.ve); vai(c, "mv", 0, w.ve); vai(c, "mc", 0.55, w.ve); vai(c, "ms", 0.35, w.ve); vai(c, "mw", 0.44, w.ve); c.aperta = Math.max(c.aperta, 0.4 * w.ve); vai(c, "a0", 0.9, w.ve); vai(c, "a1", 0.9, w.ve); c.blush *= 1 - 0.2 * w.ve; },
};
const jeito = cara(ROSTO), pele = peleDe(forma), el = (y: number) => Math.asin(cl(-y / 0.507, -1, 1));
/** barba curta: uma folha de pelo com espessura, de orelha a orelha por baixo da boca. Redesenhada a cada quadro: abre lugar quando a boca abre */
const NU = 72, NV = 12;
class Barba { g = new THREE.BufferGeometry(); P = new Float32Array((NU + 1) * (NV + 1) * 3);
  constructor() { const U: number[] = [], I: number[] = []; for (let i = 0; i <= NV; i++) for (let j = 0; j <= NU; j++) { U.push((j / NU) * 1.0, 1 - i / NV); if (i < NV && j < NU) { const a = i * (NU + 1) + j, b = a + NU + 1; I.push(a, b, a + 1, b, b + 1, a + 1); } } this.g.setAttribute("position", new THREE.BufferAttribute(this.P, 3)); this.g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); this.g.setIndex(I); this.g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6); }
  set(p: Pose, c: Cara, az: number) { const ds = desvio(az, 0.38) * 0.6, yBoca = 0.268 + 0.016 + Math.max(0.075, 0.31 * c.mo * mix(0.56, 0.98, cl(c.mc)) * 1.02 + 0.034); let k = 0;
    for (let i = 0; i <= NV; i++) for (let j = 0; j <= NU; j++) { const a = mix(-1.46, 1.46, j / NU), b = Math.abs(a), v = i / NV, meio = gau(a, 0.3), dente = 0.012 * Math.sin(a * 41) + 0.008 * Math.sin(a * 67);
      const lado = mix(-0.84, -0.06, sm(0.5, 1.4, b)), topo = mix(lado, el(Math.min(0.492, yBoca + 0.022)), sm(0.6, 0.2, b)) + dente, fundo = Math.min(mix(-1.38, -0.66, sm(0.7, 1.46, b)) + dente * 2, topo - 0.12), beira = Math.min(v, 1 - v, (1.46 - b) / 2.9 * 3), f = beira <= 0 ? -0.014 : 0.026 * Math.sin(Math.min(1, beira * 4.5) * Math.PI / 2) + 0.012 * meio * Math.sin(v * Math.PI);
      const q = pele(a + ds * cl(1.2 - b * 0.7), mix(topo, fundo, v), f, p); this.P[k++] = q.x; this.P[k++] = q.y; this.P[k++] = q.z; }
    this.g.attributes.position.needsUpdate = true; this.g.computeVertexNormals(); return this.g; } }
const CORA = ["#ffffff", "#ffeef0", "#ffdde1", "#ffccd3", "#ffbbc5"];
/** a barba sai do cabelo de quem veste este rosto (passantes também usam), um tom mais clara */
const extras = (COR: string): NonNullable<Pessoa["Extras"]> => ({ p, lod, az }) => { const c = jeito(p), w = pesos(p), barba = React.useMemo(() => new Barba(), []), cora = CORA[Math.round(4 * cl(0.25 + 0.4 * w.ri + 0.5 * w.su + 0.5 * w.me + w.ve))]; return (<>
  <Nariz lod={lod} az={az} ri={c.boch} fun={0.6 * w.ra} n={{ y: -0.108, p: [0.12, 0.094, 0.112], asa: [0.036, 0.052, -0.02], sobe: 0.1, ol: [0.45, 0.88], risco: [0.036, 0.006] }} />
  <Orelhas lod={lod} cor={cora} o={{ x: 0.515, y: -0.04, s: [0.095, 0.25, 0.19], abano: 0.95 }} />
  <TM geo={barba.set(p, c, az)} c={COR} mat={fioLiso(COR)} ol={0.6} />
  <Frente p={p} fino><Fios forma={forma} p={p} az={az} cor={COR} ol={0.5} anda={0.6} fios={() => [{ w: 0.056, th: 0.04, ini: 0.62, pico: 0.36, fim: 0.08, cam: (q) => [0.008 + 0.44 * q * (1 + 0.06 * w.ri), 0.194 + 0.004 * Math.sin(q * 3) + (0.066 - 0.022 * w.ri) * q ** 1.6, 0.01 + 0.012 * Math.sin(q * Math.PI) - 0.006 * q] as V3 }]} /></Frente></>); };
export const vestir = (d: Def): Def => ({ ...d, pessoa: { ...d.pessoa!, forma, Extras: extras(`#${new THREE.Color(d.hairC).lerp(new THREE.Color("#a48fd6"), 0.2).getHexString()}`) }, face: { ...d.face, lashes: false, bags: 0, pesada: undefined, wr: false, stache: undefined, nose: undefined, freckles: undefined, blush: 0, proprio: proprio(ROSTO) } });
