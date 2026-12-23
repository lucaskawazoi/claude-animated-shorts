// TP2 · folha de conferência do elenco e dos objetos (quadro N = prancha N)
import React from "react";
import { useCurrentFrame } from "remotion";
import { Ctx, Filme, Plano, Saida } from "../v4/palco";
import { F, M, P, PoseP, seq } from "../v4/cena-util";
import { V as Vv, dia } from "../v4/l1-util";
import { HEROI } from "../v4/elenco";
import { Ceu, chaoM } from "../v4/mundo";
import { PI, V3 } from "../v4/num";
import { Bebe, Cinco, Doze, Menina, MOCAS, Quarenta, Rosa, Setenta, Vo } from "./gente";
import { Andador, Bolo, CameraTV, Fosforos, Mamadeira, Micro, Prova, Vela } from "./coisas";
import { tchau } from "./uau";
import { Praca2, LuzPraca, JAN } from "./praca";
import { Costura } from "./costura";
import { AVO } from "../v4/coisas-l2"; void AVO;
const chao = <><Ceu nuvens={false} /><mesh rotation={[-PI / 2, 0, 0]} receiveShadow material={chaoM("#ffd9a0")}><planeGeometry args={[60, 60]} /></mesh></>;
const em = (x: number, z: number, ry: number, ...ps: PoseP[]) => () => ({ p: seq(1, [[0, P(...ps)]]), w: { pos: [x, 0, z] as V3, ry } });
const pranchas: ((c: Ctx) => Saida)[] = [
  (c) => { const p: V3 = [0, 1.05, 5.4]; return { cam: { p, l: [0, 0.78, 0], fov: 32 }, luz: dia([0, 0.8, 0], 4), nos: <>{chao}<Bebe c={c} cam={p} chup at={em(-2.3, 0, 0.2, F.fofo)} /><Cinco c={c} cam={p} at={em(-1.45, 0, 0.1, F.alegre, { m1: M.altoV, h1: "aberta" })} /><Vv c={c} d={HEROI} cam={p} at={em(-0.55, 0, 0.05, F.sorriso)} /><Doze c={c} cam={p} at={em(0.45, 0, 0, F.prosa)} /><Quarenta c={c} cam={p} at={em(1.45, 0, -0.1, F.desconfia, { m0: M.quadril, m1: M.quadril, h0: "punho", h1: "punho" })} /><Setenta c={c} cam={p} at={em(2.45, 0, -0.15, F.sagaz)} /></> }; },
  (c) => { const p: V3 = [0, 1.05, 4.2]; return { cam: { p, l: [0, 0.78, 0], fov: 32 }, luz: dia([0, 0.8, 0], 4), nos: <>{chao}<Vo c={c} cam={p} at={(u) => ({ ...em(-1.5, 0, 0.1, F.sorriso)(), p: { ...em(-1.5, 0, 0.1, F.sorriso)().p, ...tchau(u) } })} /><Rosa c={c} cam={p} at={(u) => ({ ...em(-0.4, 0, 0.05, F.alegre)(), p: { ...em(0, 0, 0, F.alegre)().p, ...tchau(u) } })} /><Menina c={c} cam={p} at={em(0.6, 0, 0, F.gargalha)} /><Vv c={c} d={MOCAS[0]} cam={p} at={em(1.6, 0, -0.1, F.neutro)} /><Vv c={c} d={MOCAS[3]} cam={p} at={em(2.4, 0, -0.1, F.tedio)} /></> }; },
  (c) => { const p: V3 = [0, 1.0, 2.2]; return { cam: { p, l: [0, 0.45, 0], fov: 34 }, luz: dia([0, 0.4, 0], 2), nos: <>{chao}{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => <Vela key={n} n={n} p={[-1.0 + n * 0.21, 0.55, -0.4]} h={0.18} t={c.t} cam={p} aceso={1} base />)}<Bolo p={[-0.75, 0.0, 0.3]}><Vela n={1} p={[-0.05, 0.16, 0]} h={0.12} t={c.t} cam={p} aceso={1} /><Vela n={1} p={[0.05, 0.16, 0]} h={0.12} t={c.t} cam={p} aceso={1} /></Bolo><Fosforos p={[-0.25, 0.05, 0.6]} r={[0.7, 0.2, 0]} L={0.3} /><Mamadeira p={[0.15, 0.12, 0.5]} s={0.24} /><Prova p={[0.05, 0.36, 0.0]} r={[-0.4, 0, 0]} s={0.5} baba={1} /><Andador p={[0.6, 0, 0.2]} /><CameraTV p={[1.15, 0, -0.5]} ry={-0.5} s={0.7} /><Micro p={[0.95, 0.2, 0.6]} /></> }; },
  (c) => { const p: V3 = [0, 9, 34]; return { cam: { p: [6, 7, 30], l: [-1, 1.5, 0], fov: 46, far: 800 }, luz: <LuzPraca alvo={[0, 2, 12]} r={24} />, nos: <Praca2 t={c.t} cam={p} semMercado /> }; },
  (c) => { const p: V3 = [0, 9, 34]; return { cam: { p: [6, 7, 30], l: [-1, 1.5, 0], fov: 46, far: 800 }, luz: <LuzPraca alvo={[0, 2, 12]} r={24} g={1} />, nos: <Praca2 t={c.t} cam={p} ep={() => 1} g={1} semMercado /> }; },
  (c) => { const p: V3 = [2, 3, 12]; return { cam: { p, l: [0, 4.4, 36], fov: 40, far: 800 }, luz: <LuzPraca alvo={[0, 4, 33]} r={12} dir={[-0.5, 0.9, -0.8]} />, nos: <Praca2 t={c.t} cam={p} janela={{ escura: true }} /> }; },
  (c) => { const p: V3 = [3.4, 5.75, 40.5]; return { cam: { p, l: [-1.6, 5.2, 38.2], fov: 44, far: 800 }, luz: <LuzPraca alvo={[-1, 5, 39]} r={6} dir={[0.3, 0.6, -0.95]} />, nos: <Praca2 t={c.t} cam={p}><Costura t={c.t} /></Praca2> }; },
];
void JAN;
export const N_FOLHA2 = pranchas.length;
export const Folha2: React.FC = () => { const f = useCurrentFrame(); const pl: Plano[] = [{ id: `folha-${f}`, t0: 0, f: (c) => pranchas[Math.min(f, pranchas.length - 1)]({ ...c, t: 1, tt: 1 }) }]; return <Filme planos={pl} fim={99} />; };
