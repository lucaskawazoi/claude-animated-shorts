// PROVA da janela e da cortina, sem depender das outras peças. ALVO=src/pecas/quarto/prova-janela.tsx src/pecas/estudio/ver.sh inteira,peitoril folha.jpg
import React from "react";
import type { Saida } from "../../v4/palco";
import { Dir } from "../../v4/luz";
import type { V3 } from "../../v4/num";
import { Caixa } from "../formas";
import { Ambiente } from "../luz";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { JanelaNaBancada as J } from "./janela";

/** diz no fim do pedido quantos triângulos a cena tem */
const Conta: React.FC = () => { const { scene } = useThree(); React.useEffect(() => { let n = 0; scene.traverse((o) => { const m = o as THREE.InstancedMesh; if (m.isMesh) n += ((m.geometry.index ?? m.geometry.attributes.position).count / 3) * (m.isInstancedMesh ? m.count : 1); }); console.log(`>> triângulos ${Math.round(n)}`); }); return null; };

type Q = { p: V3; l: V3; fov?: number; luz?: string; dir?: V3; n: React.ReactNode };
const Q: Record<string, Q> = {
  inteira: { p: [1.1, 0.35, 3.6], l: [0, 0.08, 0], n: <J t={0.4} aberta={0.3} /> },
  frontal: { p: [0.15, 0.1, 3.1], l: [0, 0.08, 0], n: <J t={0.4} /> },
  peitoril: { p: [-0.3, -0.36, 0.72], l: [-0.42, -0.64, 0.08], n: <J t={0.4} cortina={false} /> },
  cotovelo: { p: [0.3, -0.25, 0.75], l: [0.27, -0.66, 0.1], n: <J t={0.4} cortina={false} /> },
  nariz: { p: [0.55, -0.6, 0.62], l: [0.4, -0.69, 0.18], n: <J t={0.4} cortina={false} /> },
  ferrolho: { p: [0.16, 0.05, 0.62], l: [0, -0.04, 0.04], n: <J t={0.4} cortina={false} /> },
  testa: { p: [0.62, -0.26, 0.62], l: [0.68, -0.3, 0], n: <J t={0.4} cortina={false} /> },
  curativo: { p: [-0.72, -0.34, 0.62], l: [-0.76, -0.38, 0], n: <J t={0.4} cortina={false} /> },
  roseta: { p: [0.62, 0.42, 0.72], l: [0.93, 0.56, 0.03], n: <J t={0.4} cortina={false} /> },
  remendo: { p: [0.75, -0.05, 0.95], l: [0.98, -0.14, 0.17], n: <J t={0.4} /> },
  cabeca: { p: [0.95, 0.8, 0.62], l: [1.05, 0.76, 0.16], n: <J t={0.4} /> },
  ponta: { p: [-1.1, 0.85, 0.8], l: [-1.25, 0.79, 0.12], n: <J t={0.4} /> },
  colher: { p: [1.3, 0.9, 0.7], l: [1.4, 0.8, 0.13], n: <J t={0.4} /> },
  barra: { p: [1.0, -0.35, 1.0], l: [0.98, -0.66, 0.16], n: <J t={0.4} /> },
  aberta: { p: [1.4, 0.5, 3.4], l: [0, 0, 0.2], luz: "manha", n: <J t={0.4} aberta={0.8} hora="manha" vento={0.4} /> },
  estreita: { p: [0.5, 0.2, 2.4], l: [0, 0, 0], luz: "manha", n: <J t={0.4} w={0.8} h={0.95} aberta={0.12} hora="tarde" /> },
  alta: { p: [-0.7, 0.3, 4.6], l: [0, 0, 0], luz: "manha", n: <J t={0.4} w={1.3} h={2.1} hora="dia" vento={0.5} /> },
  fora: { p: [0.5, 0.15, -1.9], l: [0, -0.1, 0], dir: [0.5, 0.9, -0.9], n: <J t={0.4} cortina={false} vazada /> },
  fechada: { p: [0.4, 0.1, 3.2], l: [0, 0, 0], n: <J t={0.4} abre={0.98} vento={0} /> },
};
const plano = ({ p, l, fov = 36, luz = "noite", dir = [-0.7, 0.9, 0.75], n }: Q): Saida => { const D = Math.hypot(p[0] - l[0], p[1] - l[1], p[2] - l[2]), R = Math.max(0.35, D * 0.5); return { arte: 2, cam: { p, l, fov, near: 0.02 }, foco: l, faixa: R * 2.4, boke: 0.6, ao: R * 0.4, luz: <><hemisphereLight args={["#cdd6ff", "#c08a70", 1.05]} /><Dir dir={dir} alvo={l} c="#ffe6c4" i={2.2} r={R * 1.7} far={R * 9} sombra mole={0.28} /><Dir dir={[0.9, 0.3, -0.5]} alvo={l} c="#8fa2ff" i={0.7} /><Ambiente a={luz} /></>, nos: <>{p[2] > 0 ? <Caixa s={[60, 60, 0.1]} p={[0, 0, -0.75]} m="parede" c="#e9cfa8" /> : <Caixa s={[60, 60, 0.1]} p={[0, 0, 2.6]} m="parede" c="#9d9bd8" />}{n}<Conta /></> }; };
export const estudio = (ids: string[]) => ids.map((id) => { if (!Q[id]) throw new Error(`não achei ${id} em: ${Object.keys(Q).join(" ")}`); return { id, s: () => plano(Q[id]) }; });
