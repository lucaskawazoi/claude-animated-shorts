// Folha do lugar: TMPDIR=/tmp/claude-1500 apoio bash -c "HOME=/tmp ENTRADA=src/pecas/lojas/prova-beira.tsx ESC=0.5 ABAS=4 node src/cidade/ferramentas/render.mjs fotos BEIRA 0,1,2,3,4,5 <pasta>"
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Filme, Plano, Saida } from "../../v4/palco";
import { Dir } from "../../v4/luz";
import { V3 } from "../../v4/num";
import { Ambiente } from "../luz";
import { BeiraLago, BeiraP, POSTE } from "./beira";
type Q = { n: string; p: V3; l: V3; fov: number; foco?: V3; faixa?: number; b: Omit<BeiraP, "t">; luz: "dia" | "tarde" | "noite" | "estrelas" | "manha"; t?: number };
const LZ: Record<Q["luz"], { a: string; hemi: [string, string, number]; c: string; i: number; d: V3; nev?: [string, number, number] }> = {
  dia: { a: "rua", hemi: ["#cfe4ff", "#a8b86a", 1.3], c: "#fff0cc", i: 2.6, d: [-0.6, 0.9, 0.5] }, tarde: { a: "manha", hemi: ["#c9b4ff", "#d08a6a", 1.05], c: "#ffb868", i: 2.6, d: [0.35, 0.34, -0.9], nev: ["#ffc79a", 30, 160] },
  noite: { a: "abajur", hemi: ["#6f7be0", "#3a3a7c", 0.95], c: "#8fa0ff", i: 0.9, d: [-0.5, 0.8, -0.4], nev: ["#4a3a90", 24, 150] }, estrelas: { a: "abajur", hemi: ["#4a62c8", "#1c2458", 0.62], c: "#9fb8ff", i: 0.55, d: [-0.4, 0.8, -0.6], nev: ["#14235a", 24, 170] },
  manha: { a: "manha", hemi: ["#ffe6f0", "#b9b89a", 1.25], c: "#ffd9b0", i: 1.9, d: [0.5, 0.34, -0.8], nev: ["#ffd9dc", 14, 120] } };
const Qs: Q[] = [
  { n: "sentados, noite", p: [1.1, 1.62, 5.4], l: [-0.15, 1.25, -6], fov: 40, foco: [0, 0.8, 1.6], b: { hora: "noite", acesas: 1 }, luz: "noite" },
  { n: "da agua, tarde", p: [2.2, 1.35, -3.9], l: [-0.4, 1.15, 2.2], fov: 40, foco: [0, 0.8, 1.6], b: { hora: "tarde" }, luz: "tarde" },
  { n: "a cidade apagando", p: [0.6, 1.9, 4.2], l: [2, 4.6, -40], fov: 46, foco: [2, 4, -46], faixa: 60, b: { hora: "noite", acesas: 0.45, poste: 0 }, luz: "noite" },
  { n: "todas as estrelas", p: [0.2, 1.75, 6.2], l: [0, 4.2, -30], fov: 50, foco: [0, 1, 1.6], faixa: 14, b: { hora: "noite", acesas: 0, poste: 0 }, luz: "estrelas" },
  { n: "manha, banco vazio", p: [-2.6, 1.15, 4.3], l: [1.4, 0.75, -4], fov: 36, foco: [0, 0.8, 1.6], b: { hora: "manha" }, luz: "manha" },
  { n: "do alto, dia", p: [-9, 7.5, 13], l: [1.5, 0, -12], fov: 44, foco: [0, 0.5, 0], faixa: 40, b: { hora: "dia" }, luz: "dia" } ];
const plano = (q: Q): Saida => { const L = LZ[q.luz]; return { arte: 2, cam: { p: q.p, l: q.l, fov: q.fov, near: 0.05, far: 260 } as Saida["cam"], foco: q.foco, faixa: q.faixa ?? 9, boke: 0.8, ao: 0.4, nevoa: L.nev, luz: <><hemisphereLight args={L.hemi} /><Dir dir={L.d} alvo={[0, 0.6, 0.6]} c={L.c} i={L.i} r={9} far={60} sombra mole={q.luz === "dia" ? 0.08 : 0.3} />{q.b.poste !== 0 && q.luz === "noite" ? <pointLight position={[POSTE[0] + 0.2, POSTE[1] + 2.9, POSTE[2] + 0.2]} color="#ffbf74" intensity={14} distance={9} decay={1.8} /> : null}<Ambiente a={L.a} /></>, nos: <BeiraLago t={(q.t ?? 4)} {...q.b} luz={false} /> }; };
const PLANOS: Plano[] = Qs.map((q, i) => ({ id: q.n, t0: i, f: () => plano(q) }));
const Ep: React.FC<{ lista?: number[] }> = ({ lista }) => <Filme planos={PLANOS} fim={PLANOS.length} lista={lista} />;
registerRoot(() => <><Composition id="BEIRA" component={Ep as any} durationInFrames={Qs.length * 25} fps={25} width={1920} height={1080} /><Composition id="BEIRAlista" component={Ep as any} calculateMetadata={({ props }: { props: any }) => ({ durationInFrames: Math.max(1, props.lista?.length ?? 1) })} durationInFrames={6} fps={25} width={1920} height={1080} /></>);
