// PROVISÓRIO: câmeras de perto da cama dele (apagar no fim). ALVO=src/pecas/quarto/prova-cama.tsx src/pecas/estudio/ver.sh racha,colcha folha.jpg
import React from "react";
import * as THREE from "three";
import { Plano, Saida } from "../../v4/palco";
import { dePlanos } from "../estudio/planos";
import { Dir } from "../../v4/luz";
import { V3 } from "../../v4/num";
import { Corpo } from "../../v4/cobertor";
import { Caixa } from "../formas";
import { Ambiente } from "../luz";
import { CamaEle, Quarto6 } from "./velho";
import { CE } from "./medidas";
import { CamaDele, CamaDeleP } from "./cama-dele";

/** conta os triângulos do que está dentro (por filho direto) */
const Conta: React.FC<{ children: React.ReactNode }> = ({ children }) => { const r = React.useRef<any>(null); React.useEffect(() => { let T = 0; const por: Record<string, number> = {}; r.current?.traverse((o: any) => { if (!o.isMesh) return; const g = o.geometry, k = ((g.index?.count ?? g.attributes.position.count) / 3) * (o.isInstancedMesh ? o.count : 1); T += k; let q = o, d = 0; while (q.parent && q.parent !== r.current.children[0]) { q = q.parent; d++; } const nome = String(q.parent ? q.parent.children.indexOf(q) : -1); por[nome] = (por[nome] ?? 0) + k; void d; }); console.log(">> triangulos", Math.round(T), JSON.stringify(por)); }); return <group ref={r}>{children}</group>; };
const n: V3 = [-CE.p[0], 0, -CE.p[2]];
/** câmera e alvo no sistema da cama (origem no chão, centro) */
const est = (p: V3, l: V3, fov: number, c: CamaDeleP = {}, faixa = 0.6): Saida => ({ arte: 2, cam: { p, l, fov, near: 0.01 }, foco: l, faixa, boke: 0.5, ao: 0.3, luz: <><hemisphereLight args={["#cdd6ff", "#c08a70", 1.05]} /><Dir dir={[-0.7, 0.9, 0.75]} alvo={[0, 0.5, 0]} c="#ffe6c4" i={2.2} r={2.2} far={12} sombra mole={0.28} /><Dir dir={[0.9, 0.3, -0.5]} alvo={[0, 0.5, 0]} c="#8fa2ff" i={0.7} /><Ambiente a="noite" /></>,
  nos: <><Caixa s={[40, 0.1, 40]} p={[0, -0.05, 0]} m="taco" c="#c89058" /><Caixa s={[60, 30, 0.1]} p={[0, 14.95, -0.62]} m="parede" c="#dcb98f" /><group position={n}><Conta><CamaDele {...c} /></Conta></group></> });
const quarto = (p: V3, l: V3, fov: number, c: CamaDeleP = {}): Saida => ({ arte: 2, cam: { p, l, fov }, foco: l, faixa: 3, boke: 0.5, luz: <><hemisphereLight args={["#aab4ff", "#a07a9a", 0.8]} /><Dir dir={[0.1, 1, 0.35]} alvo={[-0.6, 0.6, -0.8]} c="#ffd9a0" i={1.7} r={3} far={14} sombra mole={0.28} /><Ambiente a="noite" /></>, nos: <><Quarto6 t={0.4} cama={null} ciscos={0} /><CamaDele {...c} /></> });
const DEITADO: Corpo[] = [[0, -0.55, 0, 0.1, 0.17, 0.2], [-0.09, 0.1, -0.12, 0.75, 0.08, 0.13], [0.09, 0.1, 0.1, 0.72, 0.08, 0.13]];
const L: [string, () => Saida][] = [
  ["inteira", () => est([2.1, 1.7, 3.3], [0, 0.52, 0], 34, {}, 3)],
  ["travesseiro", () => est([0.05, 1.35, 0.95], [-0.82, 0.8, 0.08], 34)],
  ["riscos", () => est([-0.62, 0.95, 0.72], [-1.02, 0.77, 0.3], 30, {}, 0.4)],
  ["racha", () => est([0.45, 0.42, 1.35], [0.33, 0.4, 0.48], 32, {}, 0.4)],
  ["macaneta", () => est([1.55, 0.98, 1.15], [1.0, 0.68, 0.4], 32, {}, 0.6)],
  ["colcha", () => est([0.1, 1.45, 1.05], [-0.02, 0.7, 0.18], 34)],
  ["roxa", () => est([0.05, 1.02, 0.7], [-0.02, 0.71, 0.24], 30, {}, 0.3)],
  ["embaixo", () => est([0.3, 0.13, 1.6], [-0.1, 0.24, 0.1], 40, {}, 1.4)],
  ["pe", () => est([1.0, 0.25, 1.35], [0.97, 0.24, 0.45], 32, {}, 0.6)],
  ["quarto-noite", () => quarto([0.6, 1.25, 2.6], [-1.3, 0.55, -1.2], 34)],
  ["deitado", () => est([1.3, 1.5, 2.2], [-0.05, 0.6, 0], 34, { cs: DEITADO }, 2)],
  ["ambar", () => quarto([-0.4, 0.35, 1.5], [-1.4, 0.4, -1.1], 40, { luzE: 1, sobe: 0.06 })],
  ["semcob", () => est([0.9, 1.7, 1.8], [-0.35, 0.62, 0], 36, { semCob: true }, 2)],
  ["puxada", () => est([1.2, 1.4, 2.0], [-0.1, 0.6, 0], 36, { dobra: 0.4 }, 2)],
];
const PL: Plano[] = L.map(([id, f], i) => ({ id, t0: i, f }));
/** diagnóstico: 1 = só o lençol · 2 = tudo menos o lençol · 3 = lençol em material simples */
const So: React.FC<{ k: number; children: React.ReactNode }> = ({ k, children }) => { const r = React.useRef<any>(null); React.useLayoutEffect(() => { r.current?.traverse((o: any) => { if (!o.isMesh) return; const e = !!o.geometry.elastico; if (k === 1) o.visible = e; if (k === 2) o.visible = !e; if (k === 3 && e) o.material = new THREE.MeshStandardMaterial({ color: "#bcd6ff", side: THREE.DoubleSide }); }); }); return <group ref={r}>{children}</group>; };
const diag = (k: number) => { const s = est([0.9, 1.7, 1.8], [-0.35, 0.62, 0], 36, { semCob: true }, 2); return { ...s, nos: <So k={k}>{s.nos}</So> }; };
/** a mesma conta da bancada, só para a cama: hoje em cima, nova embaixo (a bancada desta árvore não compila sem src/tp7) */
const folha = (k: number, v: 1 | 2): Saida => { const [w, h, d]: V3 = [2.25, 1.26, 1.1], c: V3 = [0, h / 2, 0], R = Math.max(w, h, d) * 0.62 + 0.02, ry = 0.55 + [0, 0, 0.35][k], el = 0.32, D = (R / Math.tan((30 * Math.PI) / 360)) * [2.6, 1.25, 0.42][k], al: V3 = k === 2 ? [0.18 * w, c[1] + 0.2 * h, 0.3 * d] : c, p: V3 = [al[0] + D * Math.sin(ry) * Math.cos(el), al[1] + D * Math.sin(el), al[2] + D * Math.cos(ry) * Math.cos(el)];
  return { arte: v, cam: { p, l: al, fov: 30, near: 0.004 }, foco: al, faixa: R * 2.2, boke: 0.8, ao: R * 0.5, luz: <><hemisphereLight args={["#cdd6ff", "#c08a70", 1.05]} /><Dir dir={[-0.7, 0.9, 0.75]} alvo={c} c="#ffe6c4" i={2.2} r={R * 1.6} far={R * 9} sombra mole={0.28} /><Dir dir={[0.9, 0.3, -0.5]} alvo={c} c="#8fa2ff" i={0.7} />{v === 2 ? <Ambiente a="noite" /> : null}</>, nos: <><Caixa s={[R * 40, 0.1, R * 40]} p={[0, -0.05, 0]} m="taco" c="#c89058" /><Caixa s={[R * 60, R * 30, 0.1]} p={[0, R * 15 - 0.05, -R * 3.6]} m="parede" c="#dcb98f" /><group position={n}>{v === 1 ? <CamaEle /> : <CamaDele />}</group></> }; };
export const estudio = (ids: string[], o: { arte?: 1 | 2; hoje?: number }) => ids.flatMap((x) => (x.startsWith("diag") ? [{ id: x, s: () => diag(Number(x[4])) }] : x === "folha" ? [1, 2].flatMap((v) => [0, 1, 2].map((k) => ({ id: `folha${v}${k}`, s: () => folha(k, v as 1 | 2) }))) : dePlanos(PL)([x], o)));
