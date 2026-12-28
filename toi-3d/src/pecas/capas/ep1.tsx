// Capa nova do episódio 1 («E se você pudesse escolher o seu TAMANHO toda manhã?»), na arte 2 e na cidade nova: o mesmo menino, de 30 m e de 2 cm. Sem letra nem número.
// Foto: ALVO=src/pecas/capas/ep1.tsx COLS=3 src/pecas/estudio/ver.sh piscada,susto,tarde folha.jpg   (CHEIO=1 W=1920 H=1080 para a final)
import React from "react";
import * as THREE from "three";
import { Vivo } from "../../v4/palco";
import type { Cam, Ctx } from "../../v4/palco";
import { F, M, naCabeca, solve } from "../../v4/cena-util";
import type { PoseP } from "../../v4/cena-util";
import { PI, V3, add3 } from "../../v4/num";
import { P0, both } from "../../v4/util-l2";
import { MAO, MaoGigante, mixMao, qMao } from "../../v4/mao-gigante";
import type { MaoP, PoseMao } from "../../v4/mao-gigante";
import { HEROI } from "../../elenco/gente";
import { FilmeCidade } from "../../cidade/cena";
import type { PlanoC, SaidaC } from "../../cidade/cena";
import { ancora } from "../../cidade/mapa";
import { P, superficie } from "../formas";
import { amacia, mat } from "../materia";
import { vestePele } from "../pele";

// a mão de close com a pele da arte nova (veio do TP6) e a manga de tricô (veio do TP8)
const vestidas = new Map<THREE.Material, THREE.Material>(), vestida = (m: THREE.Material): THREE.Material => { let v = vestidas.get(m); if (!v) { v = m.clone(); v.onBeforeCompile = m.onBeforeCompile; v.customProgramCacheKey = m.customProgramCacheKey; amacia(vestePele(v), "toon2"); vestidas.set(m, v); } return v; };
export const MaoMacia: React.FC<MaoP & { /** sol rasteiro pinta uma costura falsa nos dedos: sem receber sombra ela some */ lisa?: boolean }> = ({ lisa, ...p }) => { const r = React.useRef<THREE.Group>(null); React.useLayoutEffect(() => { r.current?.traverse((o) => { const q = o as THREE.Mesh, m = q.material as THREE.Material | undefined; if (m?.customProgramCacheKey?.() === "mao-vinco") q.material = vestida(m); if (lisa) q.receiveShadow = false; }); }); return <group ref={r}><MaoGigante {...p} /></group>; };
export const MangaMao: React.FC = () => <group position={[0, 0.05, 0]} scale={[1, 1, 0.82]}>
  <P geo={superficie("capa-manga-mao", (u, v) => { const a = u * 2 * PI, l = 0.3 + 4.7 * v, r = 0.45 + 0.12 * Math.min(1, v * 3) + 0.026 * Math.sin(v * 38 + 1.6 * Math.sin(a + 0.8)) * Math.exp(-v * 2) + 0.016 * Math.sin(a * 3 + v * 9); return [r * Math.cos(a), -l, r * Math.sin(a)]; }, 60, 110)} m={mat("malha", "#17a38f", { m: 4, gasto: 0.2, lado: THREE.DoubleSide })} traco={0.9} />
  <P geo={superficie("capa-punho-mao", (u, v) => { const a = u * 2 * PI, r = 0.375 + 0.065 * Math.sin(v * PI) + 0.014 * Math.abs(Math.cos(a * 17)); return [r * Math.cos(a), 0.03 - 0.42 * v, r * Math.sin(a)]; }, 204, 12)} m={mat("malha", "#0f8273", { m: 3, lado: THREE.DoubleSide })} traco={0.9} /></group>;

const KG = 30 / 2.46, seco: PoseP = { sweat: 0, tears: 0, shk: 0 };
type Op = { /** onde ele pisa na cidade, e para onde o quadro olha (giro) */ pe: V3; giro?: number; /** névoa: mais que 1 apaga o fundo atrás dos rótulos */ ar?: number; sem?: string[]; hora?: number; /** cara do grande e do pequeno */ g: PoseP; m: PoseP; /** câmera e olhar, a partir do meio da cabeça dele */ cam: V3; olha: V3; fov: number; /** pés do pequeno, a partir do meio da cabeça dele */ em: V3; k: number; ry?: number; /** mão: pose, pulso a partir dos pés do pequeno, dedos, costas, tamanho */ mao: MaoP["pose"]; pulso: V3; dedos: V3; costas: V3; s: number; /** dobra o punho para a manga sair do quadro por baixo, e não atravessar o peito */ pulsoDobra?: number; lado?: 1 | -1; ryG?: number };
const capa = (o: Op) => (c: Ctx): SaidaC => {
  const g = { p: P0({ ...o.g, ...seco }), w: { pos: [0, 0, 0] as V3, ry: o.ryG ?? -0.05, k: KG } }, H = naCabeca(HEROI, solve(HEROI, g.p, g.w), [0, 0, 0]), cam: Cam = { p: add3(H, o.cam), l: add3(H, o.olha), fov: o.fov, far: 1200 }, E = add3(H, o.em);
  const mini = { p: P0({ ...seco, ...o.m, tears: 0 }), w: { pos: E, ry: o.ry ?? 0.2, k: o.k } };
  return { arte: 2, cam, foco: H, faixa: 40, boke: 0, ao: 1.2, sat: 0.38, exp: 1.14, vin: 0.06, contraste: 0.08, ar: o.ar ?? 0.55, sombra: { p: add3(H, [-4, -2, 4]), r: 16 }, nos: <>
    <Vivo d={HEROI} at={() => g} t={c.t} t0={0} cam={cam.p} q={3072} seed={1} semMola vida={0} ol={0.75} />
    <MaoMacia pose={o.mao} lado={o.lado ?? -1} p={add3(E, o.pulso)} q={qMao(o.dedos, o.costas)} s={o.s} semManga semUnha ol={0.8} lisa={(o.hora ?? 10) > 17}><group rotation={[o.pulsoDobra ?? 0, 0, 0]}><MangaMao /></group></MaoMacia>
    <Vivo d={HEROI} at={() => mini} t={c.t} t0={0} cam={cam.p} q={2048} seed={2} semMola vida={0} ol={0.85} /></> };
};
const olhaPara = (x: number, y: number, ny: number, np = 0.08): PoseP => ({ gx: x, gy: y, ny, np });
const sagaz: PoseP = { ...F.sagaz, o0: 0.85, o1: 0.95, b1: 0.75, mc: 0.95, mw: 0.78 };
const QUADRO = { olha: [-6.8, 0.9, 0] as V3, fov: 35 }, /** dedos um pouco fechados para cima e inteiros no quadro: de longe tem de ler como mão, não como braço */ PALMA = { mao: { ...mixMao(MAO.plataforma, MAO.tigela, 0.5), d: [[0.4, 0.35, 0.25, -0.26], [0.42, 0.4, 0.28, 0], [0.42, 0.4, 0.25, 0.3]] } as PoseMao, pulso: [2.7, -0.9, 0.3] as V3, dedos: [-0.92, 0.12, 0.16] as V3, costas: [-0.1, -1, -0.45] as V3, s: 4.1, pulsoDobra: -0.24 };
/** só a mão e o punho no quadro: a manga desce reto e não lê como um bloco solto na frente do peito */ const SO_MAO = { pulso: [2.5, -1.0, 0.3] as V3, dedos: [-0.92, 0.2, 0.16] as V3, s: 3.9, pulsoDobra: -1.15 };
const LIVRE = { pe: [-34, 0, 74] as V3, giro: 0.32, ar: 1.7, sem: ["praca"], cam: [-8.3, -2.2, 30] as V3, olha: [-8.3, 0.9, 0] as V3, fov: 35 };
const ID: [string, Op][] = [
  // 1 · a piscada: o pequeno comemora na mão; ele pisca para nós, com a roda-gigante e os prédios embaixo
  ["piscada", { pe: [-42, 0, 50], giro: 0.36, g: { ...sagaz, ...olhaPara(-0.15, -0.05, -0.2), nr: 0.08, sh: 0.1, o0: 1.05, o1: 0, b0: 0.5, b1: -0.1 }, m: { ...F.esperanca, mo: 0.5, mw: 0.85, te: 0.6, ...both([0.5, 0.85, 0.15], "aberta"), ny: 0.05, gx: 0.1 }, cam: [-6.4, -2.2, 30], olha: [-6.4, 0.5, 0], fov: 33, em: [-12.7, -5.0, 9], k: 2.95, ...PALMA, pulso: [2.7, -1.0, 0.3] }],
  // 2 · o susto: o pequeno grita, ele acha graça
  ["susto", { pe: [-34, 0, 74], giro: 0.32, g: { ...sagaz, ...olhaPara(-0.75, -0.25, -0.34), nr: 0.07, sh: 0.1, mo: 0.35, te: 0.6 }, m: { ...F.espanto, ...both([0.78, 0.6, 0.25], "aberta"), ny: 0.25, np: -0.12, gx: 0.5, gy: 0.3 }, cam: [-6.8, -2.2, 30], ...QUADRO, em: [-13.2, -5.3, 9], k: 3.5, ...PALMA }],
  // 3 · o susto no fim da tarde, com as janelas acendendo
  ["tarde", { pe: [-34, 0, 74], giro: 0.32, hora: 17.8, g: { ...sagaz, ...olhaPara(-0.75, -0.25, -0.34), nr: 0.07, sh: 0.1, mo: 0.35, te: 0.6 }, m: { ...F.espanto, ...both([0.78, 0.6, 0.25], "aberta"), ny: 0.25, np: -0.12, gx: 0.5, gy: 0.3 }, cam: [-6.8, -2.2, 30], ...QUADRO, em: [-13.2, -5.3, 9], k: 3.5, ...PALMA }],
  // 4 e 5 · com «2 cm» e «30 m» no meio (entram depois, por `rotulos.py`): o pequeno 20% maior, à esquerda; ele à direita; céu e névoa atrás dos rótulos
  ["susto2", { ...LIVRE, g: { ...sagaz, ...olhaPara(-0.8, -0.1, -0.32), nr: 0.07, sh: 0.1, o0: 1, o1: 1.05, b0: 0.1, b1: 0.85 }, m: { ...F.espanto, sweat: 1, mo: 0.58, mw: 0.56, a0: 0.55, a1: 0.55, ...both([0.6, 0.68, 0.2], "aberta"), ny: 0.14, np: -0.06, gx: 0.3, gy: 0.15 }, em: [-15.8, -5.1, 9], k: 3.85, ...PALMA, ...SO_MAO }],
  ["piscada2", { ...LIVRE, g: { ...sagaz, ...olhaPara(-0.15, -0.05, -0.2), nr: 0.08, sh: 0.1, o0: 1.05, o1: 0, b0: 0.5, b1: -0.1 }, m: { ...F.esperanca, mo: 0.55, mw: 0.9, te: 0.6, ...both([0.4, 0.88, 0.12], "aberta"), ny: 0.08, gx: 0.1 }, em: [-15.8, -5.0, 9], k: 3.7, ...PALMA, ...SO_MAO }],
];
const SEM = ["mercado", "lago", "escola", "casa", "casa-dele", "estacao-plataforma", "passeio-oeste"];
export const CAPAS1: PlanoC[] = ID.map(([id, o], i) => ({ id, t0: i * 4, f: capa(o), lugar: ancora(o.pe, o.giro ?? 0), hora: o.hora ?? 10, sem: [...SEM, ...(o.sem ?? [])] }));
(globalThis as any).__filme ??= 1; // sem isto a página remonta a cidade inteira a cada foto
export const estudio = ((ids: string[]) => ids.map((x) => { const id = x.split("@")[0], p = CAPAS1.find((q) => q.id === id); if (!p) throw new Error("capa não existe: " + id); return { id: x, s: () => { throw new Error("a cidade tem tela própria"); }, tela: (_w: number, _h: number, leve: boolean) => <FilmeCidade planos={CAPAS1} fim={ID.length * 4} leve={leve} lista={[p.t0 + 1]} base={40} /> }; })) as any;
