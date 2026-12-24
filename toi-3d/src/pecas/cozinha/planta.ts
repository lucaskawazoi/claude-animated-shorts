// A PLANTA da cozinha: medidas que as peças, a sala e os filmes dividem. Metros, chão 0, fundo em −z. Iguais às de `tp7/casa7.tsx` (que passa a ler daqui quando voltar).
import type { V3 } from "../../v4/num";
const PI = Math.PI;
export const TAMPO = 0.52, FUNDO = -1.9;
/** os cinco lugares: raiz de quem senta (x, z, giro, altura da raiz) e o centro do prato */
export const LUGAR = { eu: { x: 0.4, z: -0.82, ry: 0, y: 0.11, prato: [0.4, TAMPO, -0.27] as V3, c: "#1fa694" }, vo: { x: -0.4, z: -0.82, ry: 0, y: -0.05, prato: [-0.42, TAMPO, -0.27] as V3, c: "#ee8240" }, avo: { x: -1.36, z: 0.04, ry: PI / 2, y: 0.14, prato: [-0.8, TAMPO, 0.1] as V3, c: "#c33a4c" }, lia: { x: 1.2, z: 0.04, ry: -PI / 2, y: 0.28, prato: [0.8, TAMPO, 0.08] as V3, c: "#f583ad" }, mae: { x: 0, z: 0.98, ry: PI, y: -0.22, prato: [0.02, TAMPO, 0.28] as V3, c: "#4d4a94" } };
export type Quem = keyof typeof LUGAR;
/** onde cada peça grande fica */
export const ONDE = { janela: [0, 1.7, FUNDO], pia: [0.1, 0, FUNDO], geladeira: [1.98, 0, FUNDO + 0.34], relogio: [-1.12, 2.12, FUNDO], gancho: [1.22, 1.92, FUNDO], lustre: [0, 2.7, -0.1] } satisfies Record<string, V3>;
