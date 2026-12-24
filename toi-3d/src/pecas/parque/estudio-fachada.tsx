// estúdio da casa dos espelhos por fora: ALVO=src/pecas/parque/estudio-fachada.tsx src/pecas/estudio/ver.sh frente,nua,porta folha.jpg
import React from "react";
import { Plano, Saida } from "../../v4/palco";
import { Dir } from "../../v4/luz";
import { V3 } from "../../v4/num";
import { dePlanos } from "../estudio/planos";
import { Caixa } from "../formas";
import { Ambiente } from "../luz";
import { CasaFora, Fora, Ultimo } from "./fachada";
type Q = { p: V3; l: V3; fov?: number; c?: Fora; u?: boolean; t?: number };
const S: Record<string, Q> = {
  frente: { p: [2.8, 1.9, 10.4], l: [0, 2.7, -1], fov: 38, c: {} }, nua: { p: [-2.6, 1.6, 10.2], l: [0, 2.8, -1], fov: 38, c: { pano: null, porta: 0, olho: 0.45 } }, porta: { p: [0.8, 1.5, 5.2], l: [-0.1, 1.5, 0], fov: 40, c: { pano: null, porta: 0 } }, aberta: { p: [0.5, 1.4, 5.2], l: [0, 1.5, 0], fov: 40, c: { pano: null, dentro: 0.3 } },
  guiche: { p: [-2.4, 1.5, 3.0], l: [-2.7, 1.45, 0], fov: 44, c: { pano: null } }, olho: { p: [-1.6, 2.6, 3.4], l: [-1.9, 3.5, 0], fov: 42, c: { pano: null, olho: 0.2 } }, cimo: { p: [1.4, 3.6, 3.8], l: [0.6, 5.1, 0], fov: 40, c: { pano: null } }, cartaz: { p: [2.3, 1.4, 3.0], l: [2.6, 1.35, 0], fov: 44, c: { pano: null } },
  lona: { p: [2.6, 2.4, 6.4], l: [1.2, 2.6, 0], fov: 46, c: {} }, costura: { p: [0.9, 1.9, 2.5], l: [0.5, 1.75, 0.3], fov: 40, c: {} }, infla: { p: [4.4, 2.0, 11], l: [0.6, 2.8, 0], fov: 38, c: { pano: 0.22 } }, solta: { p: [4.4, 2.0, 11], l: [0.6, 2.4, 0], fov: 38, c: { pano: 0.72 } }, chao: { p: [3.4, 1.8, 7.6], l: [2.2, 1.0, 0], fov: 40, c: { pano: 1 } }, sopro: { p: [0.35, 1.2, 4.3], l: [0, 1.18, 0], fov: 40, c: { vento: 3.2, dentro: 0.35 } },
  lado: { p: [11, 2.3, 3.0], l: [2.6, 2.3, -2.7], fov: 38, c: { pano: null } }, ladop: { p: [8.6, 1.9, -1.6], l: [3.9, 1.9, -3.1], fov: 44, c: { pano: null } }, ladoe: { p: [-13, 2.6, 2.4], l: [-2.6, 2.4, -2.7], fov: 38, c: {} }, fundo: { p: [3.9, 2.4, -16.4], l: [0, 2.5, -5], fov: 38, c: {} }, fundop: { p: [0.4, 1.8, -11.4], l: [0.3, 1.7, -5.8], fov: 46, c: {} }, alto: { p: [6, 12, 9], l: [0, 1.5, -2.5], fov: 40, c: {} },
  cai1: { p: [0.5, 1.4, 11.6], l: [0.05, 2.2, 0], fov: 47, c: { pano: null, cai: 0.35 } }, cai2: { p: [0.5, 1.4, 11.6], l: [0.05, 2.2, 0], fov: 47, c: { pano: null, cai: 1.0 } }, cai3: { p: [0.5, 1.4, 11.6], l: [0.05, 2.2, 0], fov: 47, c: { pano: null, cai: 1.6 } }, cai4: { p: [0.5, 1.4, 11.6], l: [0.05, 2.2, 0], fov: 47, c: { pano: null, cai: 2.8 } },
  ultimo: { p: [0.7, 1.15, 3.0], l: [0.05, 1.05, -0.9], fov: 40, c: { pano: null, cai: 9 }, u: true }, pedo: { p: [0.5, 0.75, 0.9], l: [0.2, 0.22, -0.8], fov: 42, c: { pano: null, cai: 9 }, u: true },
  escombro: { p: [1.3, 1.8, 8.8], l: [0, 1.05, -1.4], fov: 40, c: { pano: null, cai: 9 }, u: true }, monte: { p: [2.4, 1.6, 4.0], l: [2.8, 0.9, -1.8], fov: 46, c: { pano: null, cai: 9 }, u: true }, montee: { p: [-2.2, 1.6, 4.0], l: [-2.8, 0.9, -1.8], fov: 46, c: { pano: null, cai: 9 }, u: true }, chaop: { p: [0.6, 0.95, 2.6], l: [0.7, 0.2, -0.3], fov: 46, c: { pano: null, cai: 9 }, u: true },
};
const plano = (q: Q): Saida => { const costas = q.p[2] < -6; return { arte: 2, cam: { p: q.p, l: q.l, fov: q.fov ?? 40, near: 0.05 }, foco: q.l, faixa: 14, boke: 0.4, ao: 0.6, ceu: "#8fbdf0", luz: <><hemisphereLight args={["#cfe0ff", "#c08a70", 1.15]} /><Dir dir={[-0.7, 0.9, costas ? -0.75 : 0.75]} alvo={[0, 2, -2]} c="#ffe6c4" i={2.3} r={8.5} far={40} sombra mole={0.1} /><Dir dir={[0.9, 0.3, costas ? 0.5 : -0.5]} alvo={[0, 2, 0]} c="#8fa2ff" i={0.6} /><Ambiente a="rua" /></>,
  nos: <><Caixa s={[80, 0.1, 80]} p={[0, -0.05, 0]} m="terra" c="#b98f68" /><CasaFora t={q.t ?? 0.4} {...q.c} />{q.u ? <Ultimo t={0.4} /> : null}</> } as any; };
const PL: Plano[] = Object.entries(S).map(([id, q], i) => ({ id, t0: i, f: () => plano(q) }));
export const estudio = dePlanos(PL);
