// PROVISÓRIO: closes da cama da Lia, do berço e do móbile (apagar no fim). ALVO=src/pecas/quarto/prova-cama-dela.tsx src/pecas/estudio/ver.sh pe,roxa,canto folha.jpg
import React from "react";
import * as THREE from "three";
import { Plano, Saida } from "../../v4/palco";
import { dePlanos } from "../estudio/planos";
import { Dir } from "../../v4/luz";
import { V3 } from "../../v4/num";
import { Caixa } from "../formas";
import { Ambiente } from "../luz";
import { CLI } from "./medidas";
import { BercoQ, CamaDaLia, MobileQ } from "./cama-dela";

const Conta: React.FC<{ nome: string; children: React.ReactNode }> = ({ nome, children }) => { const r = React.useRef<THREE.Group>(null); React.useEffect(() => { let t = 0, m = 0; r.current?.traverse((o: any) => { if (!o.isMesh) return; m++; const g = o.geometry; t += ((g.index ? g.index.count : g.attributes.position.count) / 3) * (o.isInstancedMesh ? o.count : 1); }); console.log(`>> tri ${nome}: ${Math.round(t)} em ${m} malhas`); }); return <group ref={r}>{children}</group>; };
const n = (p: V3) => [-p[0], -p[1], -p[2]] as V3, G = (x: React.ReactNode) => <group position={n(CLI.p)}>{x}</group>;
const fundo = (R: number) => <><Caixa s={[R * 40, 0.1, R * 40]} p={[0, -0.05, 0]} m="taco" c="#c89058" /><Caixa s={[R * 60, R * 30, 0.1]} p={[0, R * 15 - 0.05, -R * 3.6]} m="parede" c="#dcb98f" /></>;
const luz = (c: V3, R: number, v: 1 | 2) => <><hemisphereLight args={["#cdd6ff", "#c08a70", 1.05]} /><Dir dir={[-0.7, 0.9, 0.75]} alvo={c} c="#ffe6c4" i={2.2} r={R * 1.6} far={R * 9} sombra mole={0.28} /><Dir dir={[0.9, 0.3, -0.5]} alvo={c} c="#8fa2ff" i={0.7} />{v === 2 ? <Ambiente a="noite" /> : null}</>;
const cama = <Conta nome="cama">{G(<CamaDaLia />)}</Conta>, berco = <Conta nome="berco">{G(<BercoQ />)}</Conta>, mob = <Conta nome="mobile"><group position={[0, 1, 0]}><MobileQ gira={0.4} /></group></Conta>;
/** closes: [câmera, alvo, fov, peça, raio da luz] */
const C: [V3, V3, number, React.ReactNode, number?][] = [
  [[0.0, 1.12, 0.95], [0.8, 0.8, 0.02], 32, cama], [[0.52, 1.08, 1.0], [0.87, 0.97, 0.41], 24, cama], [[-1.95, 0.75, 0.75], [-0.88, 0.38, 0.02], 32, cama], [[0.2, 1.05, 0.62], [0.58, 0.63, 0.0], 34, cama], [[-0.05, 1.75, 0.75], [-0.08, 0.55, 0.05], 40, cama], [[0.0, 0.75, 1.75], [-0.05, 0.42, 0.42], 34, cama], [[-0.42, 0.4, 1.25], [-0.42, 0.3, 0.43], 28, cama], [[0.62, 0.72, 1.15], [0.62, 0.38, 0.42], 28, cama],
  [[-1.4, 1.45, 1.7], [0, 0.5, 0], 32, G(<CamaDaLia cor="roxa" />)], [[-0.7, 1.35, 1.9], [0, 0.45, 0], 34, G(<CamaDaLia semCob />)],
  [[0.2, 1.25, 1.0], [0.1, 0.95, 0.33], 26, berco], [[-0.75, 1.1, 1.1], [-0.35, 0.7, 0.33], 30, berco], [[-1.75, 1.0, 0.75], [-0.62, 0.72, 0], 32, berco], [[-0.35, 1.45, 0.9], [-0.35, 0.45, 0.05], 36, berco], [[0.9, 1.25, 1.05], [0.6, 0.98, 0.3], 26, berco], [[-1.2, 1.7, 1.5], [0, 0.5, 0], 34, G(<BercoQ semTras desce={1} />)],
  [[0.2, 0.68, 0.72], [0, 0.58, 0], 36, mob, 0.5], [[-0.62, 0.65, 0.2], [0, 0.58, 0], 36, mob, 0.5], [[0.1, 0.65, -0.7], [0, 0.60, 0], 36, mob, 0.5], [[0.62, 0.60, 0.1], [0, 0.58, 0], 36, <group position={[0, 1, 0]}><MobileQ gira={2.1} bal={0.1} /></group>, 0.5], [[0.08, 0.55, 0.34], [0, 0.44, 0], 34, mob, 0.4], [[0.16, 0.90, 0.42], [0, 0.83, 0], 40, mob, 0.4],
  [[-0.05, 1.75, 0.75], [-0.08, 0.55, 0.05], 40, G(<CamaDaLia cor="roxa" />)], [[-1.5, 0.3, 0.95], [-0.86, 0.1, 0.42], 26, cama], [[0.45, 1.05, 0.75], [0.58, 0.6, 0.05], 22, cama], [[0.1, 0.62, 0.45], [0, 0.56, -0.02], 36, mob, 0.4]];
const NOMES = "cabeca mordida pe travesseiro cima fila emenda trinco roxa sem-colcha roida vassoura fora canto quina aberto mob-frente mob-lado mob-costas mob-giro pompom gancho roxa-cima calco cabelo lua".split(" ");
const PLANOS: Plano[] = C.map(([p, l, fov, nos, R = 1.2], i) => ({ id: NOMES[i], t0: i, f: (): Saida => ({ arte: 2, cam: { p, l, fov, near: 0.004 }, foco: l, faixa: 1.2, boke: 0.5, ao: 0.3, luz: luz([0, R > 1 ? 0.5 : 0.62, 0], R, 2), nos: <>{fundo(1.2)}{nos}</> }) }));
export const estudio = dePlanos(PLANOS);
