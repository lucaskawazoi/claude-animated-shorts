// Fotos da arquibancada e da cabine no lugar delas, com o gramado: ALVO=src/pecas/campo/estudio.tsx src/pecas/estudio/ver.sh campo,perto,cabine,dentro <saida.jpg>
import React from "react";
import * as THREE from "three";
import type { Saida } from "../../v4/palco";
import { Dir } from "../../v4/luz";
import type { V3 } from "../../v4/num";
import { Ambiente } from "../luz";
import { Arquibancadas } from "./arquibancada";
import { AlambradoNovo, BancoReserva, CabineNova, PlacarNovo } from "./cabine";
import { Cantos, GolNovo, Gramado, Refletores } from "./gramado";
import { POSTES, W } from "./planta";
/** nome: posição, alvo, abertura, chuva, raio da sombra */
const C: Record<string, [V3, V3, number, number?, number?]> = {
  campo: [[13, 1.7, 5], [-1.5, 3.3, -26], 44, 0, 34], chuva: [[7, 2.0, -13.6], [-1.6, 3.7, -27], 46, 1, 16],
  perto: [[-4.5, 1.72, -19.9], [-5.35, 0.92, -21.7], 36, 0, 5], embaixo: [[-7.5, 2.5, -34.5], [0.4, 3.9, -28.6], 46, 0, 12],
  molhada: [[-4.5, 1.72, -19.9], [-5.35, 0.92, -21.7], 36, 1, 5], cabinechuva: [[-3.2, 7.4, -23.2], [0.1, 6.7, -28.4], 34, 1, 7], luzes: [[35.6, 5.9, -6.3], [37.95, 5.95, -7.0], 40, 0, 4], tela: [[0.9, 1.2, 19.4], [0.45, 0.72, 18], 40, 0, 4],
  refletor: [[POSTES[0][0] * 0.86, 9.9, POSTES[0][2] * 0.86], [POSTES[0][0], 10.6, POSTES[0][2]], 40, 1, 8], canto: [[-24.6, 1.0, 13.2], [-27, 0.6, 16], 42, 0, 6],
  golseco: [[-20.4, 1.0, 4.6], [-26.4, 0.75, 0.2], 44, 0, 10], golmolhado: [[-20.4, 1.0, 4.6], [-26.4, 0.75, 0.2], 44, 1, 10],
  cabine: [[2.9, 5.9, -21.4], [0.05, 6.55, -28.4], 34, 0, 7], dentro: [[-0.85, 7.05, -29.72], [0.35, 5.98, -27.75], 60, 0, 6],
  portao: [[1.75, 1.45, 20.9], [0.05, 0.62, 17.9], 40, 0, 7], placar: [[29.5, 2.6, -2.4], [38, 5.7, -6], 34, 0, 10], banco: [[-5.6, 1.45, 13.3], [-8, 0.95, 17.4], 42, 0, 7],
};
const uma = (id: string): Saida => { const [p, l, fov, mo = 0, r = 8] = C[id], ch = mo > 0; return { arte: 2, cam: { p, l, fov, near: 0.05, far: 400 }, foco: l, faixa: r, boke: 0.4, ao: 0.5,
  luz: <><hemisphereLight args={ch ? ["#c6d0e6", "#7c7f8e", 1.35] : ["#cfe2ff", "#b9a27c", 1.15]} /><Dir dir={[-0.55, 0.85, 0.6]} alvo={l} c={ch ? "#dfe6f8" : "#ffe9c4"} i={ch ? 0.7 : 2.5} r={r} far={r * 8} sombra mole={ch ? 0.6 : 0.08} /><Ambiente a={ch ? "chuva" : "rua"} /></>,
  nos: <><mesh><sphereGeometry args={[190, 24, 16]} /><meshBasicMaterial color={ch ? "#a9b4c8" : "#9fd2f5"} side={THREE.BackSide} fog={false} /></mesh><mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} receiveShadow><planeGeometry args={[380, 380]} /><meshStandardMaterial color={ch ? "#5d8a50" : "#79b45c"} roughness={1} /></mesh><Gramado t={0.4} molhado={mo} {...(id.startsWith("gol") ? { foco: [-21.7, 3.6] as [number, number], raio: 2.7 } : {})} /><GolNovo p={[W, 0, 0]} t={0.4} molhado={mo} /><GolNovo p={[-W, 0, 0]} lado={-1} t={0.4} molhado={mo} />
    <Arquibancadas t={0.4} molhado={mo} /><CabineNova t={0.4} aberta={1} molhado={mo} /><AlambradoNovo t={0.4} molhado={mo} /><PlacarNovo a={3} b={2} t={0.4} molhado={mo} /><BancoReserva molhado={mo} /><Refletores liga={mo} t={0.4} /><Cantos t={0.4} /></> }; };
export const estudio = (ids: string[], _o?: unknown) => ids.map((x) => { const id = x.split("@")[0]; if (!C[id]) throw new Error(`não achei ${id} em: ${Object.keys(C).join(" ")}`); return { id, s: () => uma(id) }; });
