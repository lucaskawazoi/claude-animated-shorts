// PROVA da cama da Lia, do berço e do móbile, sem depender das outras peças. Mesma luz e câmera da bancada (0 a 17) e closes (20 em diante)
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Filme, Plano, Saida } from "../../v4/palco";
import { Dir } from "../../v4/luz";
import { V3 } from "../../v4/num";
import { Caixa } from "../formas";
import { Ambiente } from "../luz";
import { CLI } from "./medidas";
import * as V from "./velho";
import { BercoQ, CamaDaLia, MobileQ } from "./cama-dela";

const n = (p: V3) => [-p[0], -p[1], -p[2]] as V3, G = (x: React.ReactNode) => <group position={n(CLI.p)}>{x}</group>;
const fundo = (R: number) => <><Caixa s={[R * 40, 0.1, R * 40]} p={[0, -0.05, 0]} m="taco" c="#c89058" /><Caixa s={[R * 60, R * 30, 0.1]} p={[0, R * 15 - 0.05, -R * 3.6]} m="parede" c="#dcb98f" /></>;
const luz = (c: V3, R: number, v: 1 | 2) => <><hemisphereLight args={["#cdd6ff", "#c08a70", 1.05]} /><Dir dir={[-0.7, 0.9, 0.75]} alvo={c} c="#ffe6c4" i={2.2} r={R * 1.6} far={R * 9} sombra mole={0.28} /><Dir dir={[0.9, 0.3, -0.5]} alvo={c} c="#8fa2ff" i={0.7} />{v === 2 ? <Ambiente a="noite" /> : null}</>;
type Q = { cx: V3; c?: V3; ry: number; nova: React.ReactNode; hoje?: React.ReactNode };
const P: Q[] = [
  { cx: [1.9, 1.07, 0.95], ry: -0.55, nova: G(<CamaDaLia />), hoje: G(<V.CamaLia />) },
  { cx: [1.32, 1.16, 0.75], ry: 0.5, nova: G(<BercoQ />), hoje: G(<V.Berco />) },
  { cx: [0.6, 0.7, 0.6], c: [0, -0.35, 0], ry: 0.5, nova: <MobileQ gira={0.4} /> }];
const plano = (q: Q, k: number, v: 1 | 2): Saida => { const [w, h, d] = q.cx, c = q.c ?? [0, h / 2, 0], R = Math.max(w, h, d) * 0.62 + 0.02, ry = q.ry + [0, 0, 0.35][k], el = 0.32, fov = 30, D = (R / Math.tan((fov * Math.PI) / 360)) * [2.6, 1.25, 0.42][k], al: V3 = k === 2 ? [c[0] + 0.18 * w, c[1] + 0.2 * h, c[2] + 0.3 * d] : c, p: V3 = [al[0] + D * Math.sin(ry) * Math.cos(el), al[1] + D * Math.sin(el), al[2] + D * Math.cos(ry) * Math.cos(el)]; return { arte: v, cam: { p, l: al, fov, near: 0.004 }, foco: al, faixa: R * 2.2, boke: 0.8, ao: R * 0.5, luz: luz(c, R, v), nos: <>{fundo(R)}{v === 2 ? q.nova : q.hoje}</> }; };
const cama = G(<CamaDaLia />), berco = G(<BercoQ />), mob = <MobileQ gira={0.4} />;
/** closes: [câmera, alvo, fov, peça, raio da luz] */
const C: [V3, V3, number, React.ReactNode, number?][] = [
  [[0.0, 1.12, 0.95], [0.8, 0.8, 0.02], 32, cama], [[0.52, 1.08, 1.0], [0.87, 0.97, 0.41], 24, cama], [[-1.95, 0.75, 0.75], [-0.88, 0.38, 0.02], 32, cama], [[0.2, 1.05, 0.62], [0.58, 0.63, 0.0], 34, cama], [[-0.05, 1.75, 0.75], [-0.08, 0.55, 0.05], 40, cama], [[0.0, 0.75, 1.75], [-0.05, 0.42, 0.42], 34, cama], [[-0.42, 0.4, 1.25], [-0.42, 0.3, 0.43], 28, cama], [[0.62, 0.72, 1.15], [0.62, 0.38, 0.42], 28, cama],
  [[-1.4, 1.45, 1.7], [0, 0.5, 0], 32, G(<CamaDaLia cor="roxa" />)], [[-0.7, 1.35, 1.9], [0, 0.45, 0], 34, G(<CamaDaLia semCob />)],
  [[0.2, 1.25, 1.0], [0.1, 0.95, 0.33], 26, berco], [[-0.75, 1.1, 1.1], [-0.35, 0.7, 0.33], 30, berco], [[-1.75, 1.0, 0.75], [-0.62, 0.72, 0], 32, berco], [[-0.35, 1.45, 0.9], [-0.35, 0.45, 0.05], 36, berco], [[0.9, 1.25, 1.05], [0.6, 0.98, 0.3], 26, berco], [[-1.2, 1.7, 1.5], [0, 0.5, 0], 34, G(<BercoQ semTras desce={1} />)],
  [[0.2, -0.32, 0.72], [0, -0.42, 0], 36, mob, 0.5], [[-0.62, -0.35, 0.2], [0, -0.42, 0], 36, mob, 0.5], [[0.1, -0.35, -0.7], [0, -0.4, 0], 36, mob, 0.5], [[0.62, -0.4, 0.1], [0, -0.42, 0], 36, <MobileQ gira={2.1} bal={0.1} />, 0.5], [[0.08, -0.45, 0.34], [0, -0.56, 0], 34, mob, 0.4], [[0.16, -0.1, 0.42], [0, -0.17, 0], 40, mob, 0.4]];
const PLANOS: Plano[] = [...P.flatMap((q, i) => [0, 1, 2, 3, 4, 5].map((k) => ({ id: `p${i}-${k}`, t0: i * 6 + k, f: () => plano(q, k % 3, k < 3 ? 1 : 2) }))), ...C.map(([p, l, fov, nos, R = 1.2], i) => ({ id: `c${i}`, t0: 20 + i, f: (): Saida => ({ arte: 2, cam: { p, l, fov, near: 0.004 }, foco: l, faixa: 1.2, boke: 0.5, ao: 0.3, luz: luz([0, R > 1 ? 0.5 : -0.35, 0], R, 2), nos: <>{fundo(1.2)}{nos}</> }) }))];
const Ep: React.FC<{ lista?: number[] }> = ({ lista }) => <Filme planos={PLANOS} fim={60} lista={lista} />, conta = ({ props }: { props: any }) => ({ durationInFrames: Math.max(1, props.lista?.length ?? 1) });
registerRoot(() => <><Composition id="CAMADELA" component={Ep as any} durationInFrames={1500} fps={25} width={1920} height={1080} /><Composition id="CAMADELAlista" component={Ep as any} calculateMetadata={conta} durationInFrames={1} fps={25} width={1920} height={1080} /></>);
