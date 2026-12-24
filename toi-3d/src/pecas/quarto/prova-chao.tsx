// PROVA do chão, prateleira, lustre e desenhos, com closes. Não passa pela bancada geral: só depende destas peças
import React from "react";
import type { Saida } from "../../v4/palco";
import { Dir } from "../../v4/luz";
import { V3 } from "../../v4/num";
import { Caixa } from "../formas";
import { Ambiente } from "../luz";
import type { Peca } from "../Bancada";
import { S6 } from "./medidas";
import * as V from "./velho";
import { BrinquedosQ, TapeteQ } from "./chao";
import { LustreQ, PrateleiraQ, RabiscoQ } from "./prateleira";

const em = (p: V3, n: React.ReactNode) => <group position={p}>{n}</group>, T: V3 = [-0.1, 0, -0.62], PR: V3 = [1.55, -1.86, -S6.z - 0.13], N = "noite";
const parede = { parede: true, luz: N, nova: () => <PrateleiraQ />, hoje: () => em(PR, <V.Miudezas semChao />) }, desenhos = (C: React.FC<any>, x: object = {}) => <>{[0, 1, 2].map((k) => <C key={k} k={k} p={[(k - 1) * 0.38, 0, 0]} rz={0.05 * (k - 1)} {...x} />)}</>;
const MINHAS: Peca[] = [
  { nome: "tapete-trapo", cx: [2, 0.05, 2], alto: 0.6, luz: N, nova: () => em(T, <TapeteQ />), hoje: () => em(T, <V.Tapete6 />) },
  { nome: "tapete-enrugado", cx: [2, 0.12, 2], alto: 0.22, luz: N, nova: () => em(T, <TapeteQ enruga={0.75} />), hoje: () => em(T, <V.Tapete6 enruga={0.75} />) },
  { nome: "tapete-ponta", cx: [0.4, 0.06, 0.4], c: [0.42, 0.01, 0.88], alto: 0.4, ry: 0.1, luz: N, nova: () => em(T, <TapeteQ />), hoje: () => em(T, <V.Tapete6 />) },
  { nome: "tapete-rente", cx: [0.3, 0.05, 0.3], c: [0.1, 0.02, 0.5], alto: 0.24, ry: -0.2, luz: N, nova: () => em(T, <TapeteQ />), hoje: () => em(T, <V.Tapete6 />) },
  { nome: "bola-chao", cx: [0.24, 0.22, 0.24], c: [0, 0.11, 0], alto: 0.3, ry: 0.2, luz: N, nova: () => em([0.95, 0, -0.95], <BrinquedosQ />), hoje: () => em([0.95, 0, -0.95], <V.Miudezas />) },
  { nome: "caminhao-chao", cx: [0.36, 0.2, 0.3], c: [0, 0.09, 0.03], alto: 0.45, ry: 0, luz: N, nova: () => em([-1.62, 0, -0.35], <BrinquedosQ />), hoje: () => em([-1.62, 0, -0.35], <V.Miudezas />) },
  { nome: "blocos-chao", cx: [0.36, 0.26, 0.3], c: [-0.05, 0.12, 0.05], alto: 0.35, ry: -0.1, luz: N, nova: () => em([-1.98, 0, 0.2], <BrinquedosQ />), hoje: () => em([-1.98, 0, 0.2], <V.Miudezas />) },
  { nome: "brinquedos-chao", cx: [3.2, 0.3, 1.6], c: [0.5, 0.12, 0.4], alto: 0.4, luz: N, nova: () => <BrinquedosQ />, hoje: () => <V.Miudezas /> },
  { nome: "prateleira-quarto", cx: [1.4, 0.5, 0.26], c: [0, 0.18, 0], ry: 0.35, ...parede },
  { nome: "prateleira-livros", cx: [0.5, 0.34, 0.26], c: [-0.38, 0.13, 0], ry: 0.12, alto: 0.12, ...parede },
  { nome: "prateleira-dino", cx: [0.36, 0.34, 0.26], c: [0.08, 0.15, 0.02], ry: 0.1, alto: 0.12, ...parede },
  { nome: "prateleira-foguete", cx: [0.42, 0.4, 0.26], c: [0.42, 0.1, 0.02], ry: 0.05, alto: 0.05, ...parede },
  { nome: "prateleira-ano0", cx: [1.4, 0.5, 0.26], c: [0, 0.14, 0], ry: -0.3, alto: -0.2, ...parede, nova: () => <PrateleiraQ ano={0} />, hoje: () => em(PR, <V.Miudezas semChao ano={0} />) },
  { nome: "lustre-quarto", cx: [0.62, 0.5, 0.62], c: [0, -0.22, 0], ry: 0.3, alto: -0.1, luz: N, nova: () => <LustreQ p={[0, 0, 0]} acesa />, hoje: () => <V.Lustre p={[0, 0, 0]} acesa /> },
  { nome: "lustre-perto", cx: [0.36, 0.3, 0.36], c: [0.05, -0.33, 0.08], ry: 0.25, alto: 0.05, luz: N, nova: () => <LustreQ p={[0, 0, 0]} bal={0.12} />, hoje: () => <V.Lustre p={[0, 0, 0]} bal={0.12} /> },
  { nome: "lustre-teto", cx: [0.4, 0.3, 0.4], c: [0.1, -0.1, 0.1], ry: 0.4, alto: -0.75, luz: N, nova: () => <LustreQ p={[0, 0, 0]} acesa />, hoje: () => <V.Lustre p={[0, 0, 0]} acesa /> },
  { nome: "rabiscos-lia", cx: [1.1, 0.35, 0.02], c: [0, 0, 0], parede: true, ry: 0.2, nova: () => desenhos(RabiscoQ, { fundo: 0.008 }), hoje: () => desenhos(V.Rabisco) },
  { nome: "rabisco-perto", cx: [0.36, 0.28, 0.02], c: [0, 0, 0], parede: true, ry: 0.25, nova: () => <RabiscoQ k={1} p={[0, 0, 0]} fundo={0.008} />, hoje: () => <V.Rabisco k={1} p={[0, 0, 0]} /> },
];
/** escreve no registro do estúdio quantos triângulos a peça tem */
const Conta: React.FC<{ n: string; children: React.ReactNode }> = ({ n, children }) => { const r = React.useRef<any>(null); React.useLayoutEffect(() => { let t = 0; const M = new Map<string, number>(); r.current?.traverse((o: any) => { const g = o.geometry; if (!g) return; const k = Math.round(((g.index?.count ?? g.attributes.position.count) / 3) * (o.isInstancedMesh ? o.count : 1)), c = [k, o.material?.name || "#" + (o.material?.color?.getHexString?.() ?? "?")].join(" "); t += k; M.set(c, (M.get(c) ?? 0) + 1); }); const L = [...M].map(([c, v]) => [+c.split(" ")[0] * v, `${v}x${c}`] as const).sort((a, b) => b[0] - a[0]); console.log(`>> triangulos ${n} ${t}: ${L.slice(0, 26).map((x) => x[1]).join(" · ")}`); }); return <group ref={r}>{children}</group>; };
/** a mesma câmera e a mesma luz da `Bancada` */
const plano = (q: Peca, k: number, v: 1 | 2): Saida => { const [w, h, d] = q.cx, c = q.c ?? [0, h / 2, 0], R = Math.max(w, h, d) * 0.62 + 0.02, ry = (q.ry ?? 0.5) + [0, 0, 0.35][k], el = q.alto ?? 0.32, fov = 30, D = (R / Math.tan((fov * Math.PI) / 360)) * [2.6, 1.25, 0.42][k], al: V3 = k === 2 ? [c[0] + 0.18 * w, c[1] + 0.2 * h, c[2] + 0.3 * d] : c, p: V3 = [al[0] + D * Math.sin(ry) * Math.cos(el), al[1] + D * Math.sin(el), al[2] + D * Math.cos(ry) * Math.cos(el)], C = v === 2 ? q.nova : q.hoje ?? (() => null), teto = q.nome.startsWith("lustre");
  return { arte: v, cam: { p, l: al, fov, near: 0.004 }, foco: al, faixa: R * 2.2, boke: 0.8, ao: R * 0.5, luz: <><hemisphereLight args={["#cdd6ff", "#c08a70", 1.05]} /><Dir dir={[-0.7, teto ? -0.5 : 0.9, 0.75]} alvo={c} c="#ffe6c4" i={2.2} r={R * 1.6} far={R * 9} sombra mole={0.28} /><Dir dir={[0.9, 0.3, -0.5]} alvo={c} c="#8fa2ff" i={0.7} />{v === 2 ? <Ambiente a={q.luz ?? "neutro"} /> : null}</>,
    nos: <>{q.parede ? <Caixa s={[R * 40, R * 40, 0.1]} p={[c[0], c[1], (q.nome.startsWith("rab") ? -0.01 : -0.13) - 0.05]} m="parede" c="#e9cfa8" rs /> : teto ? <><Caixa s={[6, 0.1, 6]} p={[0, 0.0505, 0]} m="gesso" c="#f3dfc4" /><Caixa s={[8, 6, 0.1]} p={[0, -2, -2]} m="parede" c="#dcb98f" /></> : <><Caixa s={[R * 40, 0.1, R * 40]} p={[0, -0.05, 0]} m="taco" c="#c89058" /><Caixa s={[R * 60, R * 30, 0.1]} p={[0, R * 15 - 0.05, -R * 3.6]} m="parede" c="#dcb98f" /></>}<Conta n={q.nome}><C t={0.4} /></Conta></> }; };
/** ALVO=src/pecas/quarto/prova-chao.tsx src/pecas/estudio/ver.sh lustre-perto@12,rabisco-perto@2 <folha.jpg> */
export const estudio = (ids: string[], o: { hoje?: number }) => ids.flatMap((x) => { const [nome, ks] = x.split("@"), q = MINHAS.find((p) => p.nome === nome); if (!q) throw new Error(`não achei ${nome} em: ${MINHAS.map((p) => p.nome).join(" ")}`); return (o.hoje ? [1, 2] : [2]).flatMap((v) => (ks ? ks.split("").map(Number) : [0, 1, 2]).map((k) => ({ id: `${nome}-${v === 1 ? "hoje" : "nova"}-${k}`, s: () => plano(q, k, v as 1 | 2) }))); });
