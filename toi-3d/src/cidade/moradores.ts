// Quem mora na cidade e não é um dos oito principais (esses são da diretora: `src/elenco/gente`). O corpo (orelha, nariz, tricô, sarja) vem de `corpoTurma`. Silhueta e duas cores de cada um; a mania de cada um está no lugar onde ele vive.
// Cabelos do motor: liso bob afro cachos rabo topo gorro coque maluco chiquinhas bone raio. Roupas: liso faixa listras bolinhas estrela coracao goleiro nora gil teo.
import type { Def } from "../v4/atuar";
import { GIL, NORA, TEO, TURMA } from "../v4/elenco";
import { corpoTurma } from "../elenco/turma-corpo";
import { morador } from "../elenco/rosto/povo";
import "../elenco/cabelo";
type O = Omit<Partial<Def>, "face"> & { face?: Partial<Def["face"]> };
const [BIA, DAVI, NINA, RAVI, CORA, LEO, MEL, GUI, YUKI, BETO] = TURMA;
const de = (b: Def, id: string, o: O): Def => morador(id, { ...b, id: `m-${id}`, pessoa: corpoTurma(id), ...o, face: { ...b.face, ...(o.face ?? {}) } });
/** adulto: perna e tronco compridos, cabeça do mesmo tamanho das crianças */
const adulto = (b: Def, id: string, o: O): Def => de(b, id, { k: 0.58, leg: 0.92, torso: 0.98, sh: 0.33, arm: 0.98, aR: 0.086, lR: 0.1, girth: 0.92, neck: 0.04, ...o });
export const PADEIRO = adulto(GUI, "padeiro", { girth: 1.28, depth: 0.95, leg: 0.7, top: "#ffffff", topD: "#ff7fae", legs: "#d9e4ff", shoe: "#ff7fae", hair: "gorro", hairC: "#ffffff", band: "#ffffff", hairD: "#5a3018", kind: "shirt", paint: "faixa", face: { stache: "#5a3018", blush: 0.5 } });
export const DORRY = adulto(GIL, "dorry", { k: 0.55, leg: 0.66, torso: 0.84, girth: 1.12, top: "#2f7df0", topD: "#1c4fa8", legs: "#d9c08c", hair: "bone", hairC: "#eceefa", hairD: "#b4bad6", capC: "#2f7df0", capD: "#1c4fa8", glasses: "redondo", kind: "sweater", paint: "listras" });
export const BROGY = adulto(GIL, "brogy", { k: 0.55, leg: 0.92, torso: 0.92, girth: 0.78, top: "#e8453b", topD: "#a8231b", legs: "#5a4a7c", hair: "bone", hairC: "#eceefa", hairD: "#b4bad6", capC: "#e8453b", capD: "#a8231b", glasses: undefined, kind: "sweater", paint: "bolinhas" });
export const MAE_TEO = adulto(MEL, "mae-teo", { top: "#ffc42e", topD: "#c98a10", legs: "#27509a", hair: "cachos", hairC: "#5a3018", hairD: "#3b1d0d", band: "#e63b2e", paint: "bolinhas" });
export const MOTORISTA = adulto(DAVI, "motorista", { girth: 1.14, top: "#3f7fd6", topD: "#27509a", legs: "#27345f", hood: false, cord: undefined, kind: "shirt", hair: "bone", capC: "#27345f", capD: "#161f3d", paint: "faixa", face: { stache: "#2a2140" } });
export const MAQUINISTA = adulto(BETO, "maquinista", { top: "#33508a", topD: "#1f3260", legs: "#1f3260", hood: false, cord: undefined, kind: "jacket", hair: "bone", capC: "#e63b2e", capD: "#8f1f18", hairC: "#c6ccdf", hairD: "#8b93b0", paint: "gil", face: { stache: "#e4e7f4", nose: 1.2 } });
export const PREFEITO = adulto(GIL, "prefeito", { girth: 1.2, leg: 0.72, top: "#3b3560", topD: "#241f40", legs: "#3b3560", hair: "topo", hairC: "#3a2c24", hairD: "#1f1712", glasses: undefined, face: { stache: undefined, wr: false, bags: 0.1, blush: 0.3 } });
export const BOMBEIROS = [0, 1, 2, 3].map((i) => adulto([DAVI, RAVI, LEO, GUI][i], `bombeiro${i}`, { girth: [1.1, 0.82, 1.24, 0.96][i], leg: [0.92, 1.05, 0.72, 0.86][i], top: "#e63b2e", topD: "#ffd23f", legs: "#3b2f4a", hood: false, cord: undefined, kind: "jacket", hair: "bone", capC: "#ffd23f", capD: "#d69c1c", glasses: undefined, paint: "faixa" }));
export const PINTOR = adulto(RAVI, "pintor", { leg: 1.04, girth: 0.78, top: "#f7f5ff", topD: "#79b4d6", legs: "#79b4d6", hair: "bone", capC: "#f7f5ff", capD: "#b9c6e8", hairC: "#7a4524", paint: "bolinhas" });
export const MAE_BEBE = adulto(BIA, "mae-bebe", { top: "#56b3a6", topD: "#2f7f75", legs: "#3b3f78", hair: "liso", hairC: "#6d3616", hairD: "#4a2812", paint: "liso" });
export const DONA_GATO = de(NORA, "dona-gato", { top: "#4fae52", topD: "#2f7d4f", hairC: "#e58ca4", hairD: "#b8607c", glasses: "redondo", girth: 0.9, leg: 0.6 });
export const PIPOQUEIRO = adulto(GUI, "pipoqueiro", { girth: 1.16, top: "#e63b4e", topD: "#ffffff", legs: "#33407a", hair: "gorro", hairC: "#ffffff", band: "#e63b4e", paint: "listras", face: { stache: "#1f1712" } });
export const MAGICO = adulto(BETO, "magico", { girth: 0.76, leg: 1.06, top: "#4a2f77", topD: "#2f1c52", legs: "#241f40", hood: false, cord: undefined, kind: "jacket", hair: "topo", hairC: "#15121f", hairD: "#37314f", paint: "gil", face: { stache: "#15121f", bags: 0 } });
export const DONA_PEDALINHO = adulto(CORA, "pedalinho", { girth: 1.1, top: "#7fd0f0", topD: "#3f9fc8", legs: "#ffffff", hairC: "#f0762a", paint: "listras" });
export const CARTEIRO = adulto(LEO, "carteiro", { girth: 0.8, leg: 1.0, top: "#ffc42e", topD: "#2f7df0", legs: "#2f7df0", hair: "bone", capC: "#2f7df0", capD: "#1c4fa8", hairC: "#a35a2a", paint: "faixa" });
export const CORREDORA = adulto(YUKI, "corredora", { girth: 0.76, leg: 1.08, top: "#ff7a4d", topD: "#d4500a", legs: "#2b2840", hair: "rabo", hairC: "#15121f", band: "#ffd23f", paint: "liso" });
export const VELHINHO = adulto(GIL, "velhinho", { k: 0.5, leg: 0.56, torso: 0.76, girth: 0.88, top: "#8a5a3c", topD: "#5f3a24", legs: "#5f3a24", hair: "topo", hairC: "#eceefa", hairD: "#b4bad6" });
export const VARAL_ELA = adulto(NINA, "varal-ela", { top: "#b99be0", topD: "#8a5fd0", legs: "#5a4a7c", hair: "coque", hairC: "#5a3018", hairD: "#3b1d0d", glasses: undefined, paint: "bolinhas" });
export const VARAL_ELE = adulto(DAVI, "varal-ele", { top: "#f3d7a0", topD: "#c9a25a", legs: "#4a6fc4", hood: false, cord: undefined, kind: "shirt", paint: "listras", face: { stache: "#2a2140" } });
export const GOLEIRO = adulto(GUI, "goleiro", { k: 0.6, girth: 1.02, leg: 0.96, top: "#ffc42e", topD: "#e07a10", legs: "#2b2840", shoe: "#ff7a4d", hood: false, cord: undefined, hair: "cachos", hairC: "#a35a2a", hairD: "#6d3616", band: "#e63b2e", paint: "goleiro", glasses: undefined });
/** passantes sem nome, para calçada e fila */
export const PASSANTES: Def[] = [adulto(BIA, "p0", { top: "#1f9e8f", topD: "#126b60", girth: 0.86 }), adulto(DAVI, "p1", { top: "#8a55dd", topD: "#6337ae", hood: false, cord: undefined }), adulto(MEL, "p2", { top: "#ffb52e", topD: "#d98a14", girth: 1.05 }), adulto(BETO, "p3", { top: "#3d7be0", topD: "#2a5bb0", girth: 0.84, leg: 1.02 }), adulto(YUKI, "p4", { top: "#e58ca4", topD: "#b8607c" }), adulto(LEO, "p5", { top: "#38c06a", topD: "#1f8f4b", girth: 1.16, leg: 0.8 }), adulto(CORA, "p6", { top: "#e8453b", topD: "#b52c25" }), adulto(TEO, "p7", { top: "#79b4d6", topD: "#3f7fb0", hair: "topo", hairC: "#3a2c24", hood: false, cord: undefined, paint: "listras" })];
