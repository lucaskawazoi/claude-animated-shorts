// A ESCADA do TP13: o mesmo cachorro, do bolso à cidade inteira. Fotos de estúdio para o Lucas ver a progressão; esboço dos quadros-chave, não é o filme.
import React from "react";
import type { Ctx, Saida } from "../v4/palco";
import { Def, F, M, PoseP } from "../v4/atuar";
import { PI, V3, rnd } from "../v4/num";
import { GEO } from "../v4/malha";
import { both } from "../v4/util-l2";
import { Ceu7, Luz7 } from "../v4/lugar-rua";
import { Arvore, NuvemFofa } from "../v4/mundo";
import { NOIVA, Sofa, VIZINHO, capitao, comum } from "../v4/gente-fila";
import { mat } from "../pecas/materia";
import { DUDA, HEROI, LIA, TEO } from "../elenco/gente";
import { AVO, MAE } from "../elenco/adultos";
import { GilE } from "../elenco/objetos-adultos";
import { CaoMorro, Comprido } from "../pecas/cachorro/morro";
import { RACAS } from "../pecas/cachorro/racas";
import { Quase as CaoRaca, Raca } from "../pecas/cachorro/quase";
import { Povo, Quase, Quem, Rua, feliz, seco } from "./capa";
type Cam3 = { p: V3; l: V3; fov: number };
const c0: Ctx = { t: 3, tt: 3, d: 6, f: 75 } as Ctx;
const luz = (alvo: V3, r: number) => <Luz7 hora="manha" alvo={alvo} r={r} k={1} dir={[-0.4, 0.8, 1]} />;
const s1 = (cam: Cam3, G: Quem[], nos: React.ReactNode, alvo: V3, r: number, o: Partial<Saida> = {}): Saida => ({ cam, luz: luz(alvo, r), foco: alvo, faixa: 9 + r, boke: 0.6, ao: 0.3, sat: 0.15, contraste: 0.08, vin: 0.08, nevoa: ["#bfe6ff", 40, 160], arte: 2, nos: <>{nos}<Povo G={G} cam={cam.p} t={c0.t} /></>, ...o });
const Quarto: React.FC = () => <><mesh rotation={[-PI / 2, 0, 0]} receiveShadow material={mat("taco", "#e3a663")}><planeGeometry args={[14, 10]} /></mesh><mesh position={[0, 3, -1.6]} receiveShadow material={mat("parede", "#ffe2a0")}><planeGeometry args={[14, 6]} /></mesh></>;
const Campo: React.FC<{ s?: number }> = ({ s = 1 }) => <><Ceu7 hora="manha" t={2} nuvens={false} /><NuvemFofa p={[-26, 26, -60]} s={6} n={2} /><NuvemFofa p={[24, 23, -64]} s={5.4} n={4} /><mesh rotation={[-PI / 2, 0, 0]} receiveShadow material={mat("grama", "#74cf5e", { m: 3 })}><planeGeometry args={[400 * s, 400 * s, 8, 8]} /></mesh>{[[-60, -95, 34], [10, -120, 44], [75, -100, 36]].map(([x, z, r], i) => <mesh key={i} geometry={GEO.sph} material={mat("grama", ["#63b862", "#57aa66", "#6abf66"][i], { m: 6 })} position={[x, -2, z]} scale={[r * 2.4, r * 1.5, r]} />)}</>;
const sobe: PoseP = both([0.35, 0.9, 0.2], "aberta"), cima: PoseP = { gy: 0.7, np: -0.3 };
const plateia = (n: number, f: (i: number) => [V3, number], cara: PoseP = {}): Quem[] => Array.from({ length: n }, (_, i) => { const [p, ry] = f(i); return [comum(i), p, ry, { ...[F.alegre, F.espanto, F.alegre][i % 3], ...seco, ...cara, ...(i % 2 ? sobe : {}) }] as Quem; });
const FILA: V3[] = [[-0.55, 0, -0.9], [-2.0, 0, -1.15], [-3.6, 0, -1.0], [-5.4, 0, -1.35], [-7.4, 0, -1.2]];
/** a Íris, da oitava série: baixa, larga de ombro, verde-limão e roxo (rascunho; o desenho oficial é do elenco) */
export const IRIS: Def = { ...comum(2), id: "iris13", k: 0.6, girth: 1.14, hair: "rabo", hairC: "#3b241c", hairD: "#22130e", top: "#b9ea3c", topD: "#86b421", legs: "#7a4fc6", paint: "liso", face: { ...comum(2).face, stache: undefined, wr: false, bags: 0, lashes: true, brow: "#2a1812" } } as Def;
const VALE = ["preto", "sao", "caramelo", "lobo", "farofa", "poodle", "dalmata", "pirata", "pingo"];
const CENAS: Record<string, () => Saida> = {
  // 1 · o sofá: «Vai andando, filho. Você ficou grande.»
  1: () => s1({ p: [0.1, 1.15, 4.3], l: [0, 0.78, 0], fov: 30 }, [[MAE, [0.62, 0, 0.35], -0.5, { ...F.neutro, ...seco, gx: -0.6, gy: -0.5, np: 0.2, m0: M.tras, m1: M.frente }], [HEROI, [-0.42, 0, 0.45], 0.55, { ...F.neutro, ...seco, ...cima, gx: 0.5, ...both(M.baixo) }]], <><Quarto /><Sofa p={[-0.1, 0, -0.75]} s={1.25} /></>, [0, 0.8, 0.3], 2.6),
  // 2 · um quilo
  2: () => s1({ p: [0.05, 1.12, 2.35], l: [0, 0.86, 0], fov: 30 }, [[HEROI, [0, 0, 0], 0, { ...F.alegre, ...seco, gy: -0.7, np: 0.22, m0: [-0.16, -0.4, 0.62], m1: [-0.16, -0.4, 0.62], h0: "aberta", h1: "aberta" }]], <><Quarto /><Quase p={[0, 0.53, 0.42]} s={0.17} t={3} idade={0} pose="senta" f={{ ...feliz, gx: 0, abre: 0.3 }} rabo={0.5} topete={0.5} /></>, [0, 0.8, 0.3], 1.8),
  // 3 · a fila: o professor Gil, você com o Quase, a Duda com o Canudo até a esquina
  3: () => s1({ p: [-0.5, 1.35, 6.6], l: [-0.55, 0.82, 0], fov: 31 }, [[GilE, [2.0, 0, 0.1], -0.95, { ...F.neutro, ...seco, gx: -0.6, gy: 0 }], [HEROI, [0.75, 0, 0.35], 0.35, { ...F.forca, ...seco, sweat: 0.6, m0: [0.05, -0.5, 0.75], m1: [0.05, -0.5, 0.75], h0: "aberta", h1: "aberta" }], [DUDA, [-1.15, 0, 0.25], 0.3, { ...F.alegre, ...seco, gx: 0.4, m0: [0.0, -0.4, 0.6], m1: M.aceno, h1: "aberta" }], [TEO, [-2.6, 0, 0.5], 0.3, { ...F.espanto, ...seco, gx: 0.5 }]], <><Rua /><Quase p={[1.0, 0.18, 0.8]} ry={-0.3} s={0.4} t={3} pose="senta" f={feliz} rabo={0.6} topete={0.4} /><Comprido espinha={FILA} t={3} s={0.62} raca={RACAS.canudo} f={{ ...feliz, gx: 0.3 }} rabo={0.8} olha={0.2} /></>, [-0.4, 0.8, 0.3], 4.6),
  // 9 · dia cem, no pátio: a Íris e a oitava série não tiram o Quase do chão; ele tira, porque está na hora da janta
  9: () => s1({ p: [0.0, 1.15, 4.7], l: [-0.1, 0.72, 0], fov: 31 }, [[HEROI, [0.1, 0, 0.3], 0.3, { ...F.neutro, ...seco, gx: -0.4, gy: 0, pit: -0.12, m0: [0.1, -0.4, 0.75], m1: [0.1, -0.4, 0.75], h0: "aberta", h1: "aberta" }], [IRIS, [-0.95, 0, 0.6], 0.55, { ...F.alegre, ...seco, ag: 0.25, pit: 0.35, np: -0.35, sweat: 0.8, gx: 0.6, gy: 0.2, m0: [0.12, -0.75, 0.35], m1: [0.12, -0.75, 0.35], h0: "aberta", h1: "aberta" }], ...plateia(7, (i) => [[[-1.55, -2.3, -3.1, 1.5, 2.2, 2.9, 3.7][i], 0, [-1.1, -0.7, -1.4, -1.2, -0.7, -1.5, -0.9][i]], i < 3 ? 0.55 : -0.55]).map((q) => [q[0], q[1], q[2], { ...F.espanto, ...seco, gy: 0.1, gx: q[1][0] < 0 ? 0.6 : -0.6 }, { k: 0.72 }] as Quem)], <><Rua /><Quase p={[0.55, 0.16, 0.62]} ry={-0.2} s={0.46} t={3} pose="senta" f={{ ...feliz, gx: -0.5 }} rabo={0.8} topete={0.6} /></>, [0.2, 0.8, 0.3], 4.4),
  // 10 · a fila: «Só vou amarrar o tênis», com o ombro embaixo da cachorra do velhinho
  10: () => s1({ p: [-0.1, 1.05, 4.4], l: [0.1, 0.68, 0], fov: 31 }, [[GilE, [1.75, 0, -0.1], -0.9, { ...F.espanto, ...seco, gx: -0.5, gy: -0.8, np: 0.25 }], [VIZINHO, [0.72, 0, -0.1], -0.35, { ...F.espanto, ...seco, pit: 0.25, gx: 0.2, gy: -0.6, m0: [0.0, -0.35, 0.7], m1: [0.0, -0.35, 0.7], h0: "aberta", h1: "aberta" }], [HEROI, [-0.3, 0, 0.6], 0.75, { ...F.neutro, ...seco, ag: 0.7, pit: 0.45, np: -0.1, gx: -0.7, gy: 0.4, m0: M.segura, m1: M.segura, h0: "pinca", h1: "pinca" }], [DUDA, [-1.5, 0, -0.9], 0.6, { ...F.alegre, ...seco, gx: 0.7, gy: -0.3 }, { k: 0.74 }]], <><Rua /><CaoRaca raca={RACAS.dalmata} p={[0.2, 0.44, 0.42]} ry={0.1} s={0.36} t={3} pose="senta" f={{ gx: -0.4, gy: -0.6 }} rabo={0.4} /></>, [0, 0.8, 0.3], 3.6),
  // 4 · quinhentos quilos pedindo colo no meio da avenida
  4: () => s1({ p: [-2.2, 1.5, 11], l: [0.1, 1.9, 0], fov: 32 }, [[HEROI, [-1.75, 0, 1.9], 2.35, { ...F.espanto, ...seco, ...cima, ...both([0.75, 0.55, 0.3], "aberta") }], ...plateia(6, (i) => [[-4.6 + (i > 2 ? 5.4 : 0) + 1.0 * i, 0, -2.6 + 0.4 * (i % 2)], i > 2 ? -0.4 : 0.5], cima)], <><Rua /><Quase p={[0.5, 0, 0]} ry={-0.55} s={2.15} t={3} pose="senta" f={{ ...feliz, sb: 1 }} maos={[[-0.36, 1.0, 0.72], [0.36, 1.02, 0.72]]} rabo={0.8} topete={0.6} cab={[0.1, -0.12, 0.12]} /></>, [0, 1.8, 0.6], 6),
  // 5 · o casamento em cima do morro que abre um olho
  5: () => s1({ p: [2.5, 3.6, 21], l: [0.2, 2.9, 0], fov: 32 }, [], <><Campo /><CaoMorro p={[0, 0, 0]} ry={0.1} s={4.3} t={3} acorda={0.62} rabo={0.2} f={{ gx: 0.5, gy: 0.7 }}><Arvore p={[-2.1, -0.25, -0.4]} s={1.15} n={1} t={3} /><Povo cam={[2.5, 3.6, 21]} t={3} G={[[NOIVA, [0.15, -0.1, 0.7], 0.3, { ...F.alegre, ...seco, ...both(M.segura) }, { k: 0.8 }], [VIZINHO, [1.25, -0.2, 0.7], -0.3, { ...F.alegre, ...seco }, { k: 0.8 }], ...plateia(8, (i) => [[(i < 4 ? -1.7 - 0.85 * i : 2.3 + 0.8 * (i - 4)), -0.28 - 0.17 * (i % 4) ** 1.5, 0.5 - 0.5 * (i % 2)], i < 4 ? 0.5 : -0.5]).map((q) => [q[0], q[1], q[2], q[3], { k: 0.7 }] as Quem)]} /></CaoMorro></>, [0, 2.8, 0], 10),
  // 7 · o sítio: a Duda grita, e os morros acordam
  7: () => s1({ p: [-1.2, 4.4, 27], l: [0.6, 3.4, 0], fov: 34 }, [[DUDA, [-3.9, 0, 18.6], 2.75, { ...F.alegre, ...seco, m0: M.alto, m1: M.altoV, h0: "punho", h1: "aberta", np: -0.2 }, { k: 1.0 }], [HEROI, [-2.2, 0, 19.0], 2.9, { ...F.espanto, ...seco, ...both(M.ombros, "aberta") }, { k: 1.0 }]], <><Campo />{VALE.map((r, i) => { const fila = i % 3, x = [-15, 1.5, 17][i % 3] + 6 * (Math.floor(i / 3) % 2) - 2, z = -6 - Math.floor(i / 3) * 20 - 3 * fila; return <CaoMorro key={r} p={[x, 0, z]} ry={0.2 - 0.02 * x} s={3.6 + 1.2 * rnd(i + 2)} t={3 + i} raca={(RACAS as Record<string, Raca>)[r]} acorda={[1, 0.8, 1, 0, 1, 0.55, 0.9, 0, 1][i]} rabo={0.6} f={{ sorri: 1, abre: 0.4 }} seed={i}><Arvore p={[-0.6, -0.3, -0.6]} s={1.0} n={i} t={3} /></CaoMorro>; })}</>, [0, 3, 0], 26, { faixa: 60 }),
  // 8 · a cidade inteira sentada, com um cachorro só no colo
  8: () => s1({ p: [0, 3.0, 17.5], l: [0, 2.5, 0], fov: 34 }, [[HEROI, [-0.5, -0.38, 7.2], 0, { ...F.alegre, ...seco, ...sobe }, { k: 0.8 }], [DUDA, [0.85, -0.38, 7.2], 0, { ...F.alegre, ...seco, ...sobe }, { k: 0.76 }], [LIA, [-1.8, -0.3, 7.2], 0.1, { ...F.alegre, ...seco, ...sobe }, { k: 0.66 }], [MAE, [2.2, -0.42, 7.1], -0.1, { ...F.alegre, ...seco, ...sobe }, { k: 0.8 }], [AVO, [-3.1, -0.3, 7.0], 0.15, { ...F.alegre, ...seco, ...sobe }, { k: 0.76 }], [TEO, [3.5, -0.38, 7.0], -0.15, { ...F.alegre, ...seco, ...sobe }, { k: 0.76 }], [GilE, [-4.5, -0.4, 6.8], 0.2, { ...F.alegre, ...seco, ...sobe }, { k: 0.8 }], [capitao(0), [4.9, -0.4, 6.8], -0.2, { ...F.alegre, ...seco, ...sobe }, { k: 0.8 }], ...plateia(14, (i) => [[(i % 2 ? 1 : -1) * (4.2 + 0.62 * Math.floor(i / 2)), -0.38, 5.6 - 1.15 * Math.floor(i / 2)], (i % 2 ? -1 : 1) * 0.3]).map((q) => [q[0], q[1], q[2], q[3], { k: 0.74 }] as Quem)], <><Rua /><Quase p={[0, 0.75, 0]} s={4.6} t={3} pose="deita" f={{ palp: 1, sorri: 1 }} cabP={[0, -0.02, 0]} rabo={0.5} topete={0.4} /></>, [0, 2, 4], 11),
};
export const estudio = (ids: string[]) => ids.map((id) => ({ id: `esc${id}`, s: () => CENAS[id]() }));
