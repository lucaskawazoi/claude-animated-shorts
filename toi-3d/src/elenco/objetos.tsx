// O objeto que cada um carrega (fichas): a mochila de pedras da Lia, o celular do Teo, o suco da Duda. Medidas em unidades do boneco quando vão em `costas`/`mao1`; em metros quando soltos.
import React from "react";
import * as THREE from "three";
import { GEO, TM, useTubo } from "../v4/malha";
import { Cx } from "../v4/mundo";
import { V3 } from "../v4/num";
import { Celular, telaT } from "../v4/coisas-l4b";
import { Def, Pose, World, solve } from "../v4/atuar";
import { mundo } from "../v4/util-l2";

const Alca: React.FC<{ s: number }> = ({ s }) => { const tb = useTubo(14, 8), c = new THREE.CatmullRomCurve3([[0.17, 0.2, 0.02], [0.185, 0.33, 0.13], [0.19, 0.27, 0.36], [0.2, 0.08, 0.47], [0.24, -0.1, 0.36], [0.24, -0.2, 0.12]].map(([x, y, z]) => new THREE.Vector3(s * x, y, z))); tb.set(c.getPoints(13), () => [0.045, 0.02], new THREE.Vector3(0, 0, 1)); return <TM geo={tb.g} c="#c93b73" ol={0.7} />; };
/** a mochila maior que ela, cheia de pedra. Vai em `costas` da Lia; `pula` = tranco do passo; `pedras` = quantas aparecem em cima */
export const MochilaLia: React.FC<{ pula?: number; pedras?: number }> = ({ pula = 0, pedras = 5 }) => (<><Alca s={1} /><Alca s={-1} /><group position={[0, 0.0 + 0.05 * pula, -0.3]} rotation={[-0.06 - 0.1 * pula, 0, 0]}>
  <TM geo={GEO.esf} c="#ff5f9e" p={[0, -0.02, 0]} s={[0.86, 0.98, 0.6]} /><Cx s={[0.74, 0.8, 0.46]} p={[0, -0.05, 0]} c="#ff5f9e" rd={0.16} mk="body" /><Cx s={[0.56, 0.36, 0.16]} p={[0, -0.2, -0.25]} c="#e0457f" rd={0.08} mk="body" /><TM geo={GEO.capo} c="#ffd23f" p={[0.06, -0.06, -0.345]} r={[0, 0, Math.PI / 2]} s={[0.03, 0.12, 0.03]} ol={0.5} /><TM geo={GEO.sphL} c="#b3b6d2" p={[0.19, -0.13, -0.36]} s={[0.075, 0.09, 0.06]} ol={0.6} />
  <TM geo={GEO.tor} c="#c93b73" p={[0, 0.41, 0]} r={[1.45, 0, 0]} s={[0.62, 0.42, 0.7]} />{([[-0.16, 0.45, 0.02, 0.2, "#c9cbe0"], [0.06, 0.48, -0.05, 0.24, "#aeb2d0"], [0.21, 0.44, 0.03, 0.17, "#dcdcf0"], [-0.02, 0.43, 0.11, 0.17, "#bfc3dc"], [0.02, 0.6, 0.0, 0.16, "#e6e2f4"]] as const).slice(0, pedras).map(([x, y, z, r, c], i) => <TM key={i} geo={GEO.sphM} c={c} p={[x, y + 0.04 * pula * (1 + (i % 3)), z]} r={[0.4 * i, i, 0.3]} s={[r, r * 0.76, r * 0.9]} ol={0.8} />)}</group></>);
/** o suco de caixinha com o canudo mordido (metros). Origem na base */
export const Suco: React.FC<{ p?: V3; q?: THREE.Quaternion; r?: V3; s?: number; murcho?: number }> = ({ p = [0, 0, 0], q, r, s = 1, murcho = 0 }) => (<group position={p} quaternion={q} rotation={r} scale={s}><Cx s={[0.085 * (1 - 0.25 * murcho), 0.12, 0.055 * (1 - 0.45 * murcho)]} p={[0, 0.06, 0]} c="#7ad66b" rd={0.008} /><Cx s={[0.087, 0.045, 0.057]} p={[0, 0.045, 0]} c="#ffffff" rd={0.004} noOl /><TM geo={GEO.sphL} c="#ff8a1f" p={[0, 0.05, 0.027]} s={[0.045, 0.045, 0.014]} noOl />
  <TM geo={GEO.capo} c="#ffffff" p={[0.02, 0.15, 0]} s={[0.012, 0.04, 0.012]} ol={0.5} /><TM geo={GEO.capo} c="#ff5f5f" p={[0.004, 0.196, 0.012]} r={[0.5, 0, 0.6]} s={[0.012, 0.025, 0.012]} ol={0.5} /></group>);
/** olha de `de` para `para`: +z local aponta para lá */
export const olha = (de: V3, para: V3) => new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(new THREE.Vector3(...para), new THREE.Vector3(...de), new THREE.Vector3(0, 1, 0)));
/** o celular do Teo na mão 1, com a tela virada para o rosto dele e a capinha rachada para fora */
export const Fone: React.FC<{ d: Def; s: { p: Pose; w: World }; tela?: number }> = ({ d, s, tela = 2 }) => { const j = solve(d, s.p, s.w), m = mundo(j, 1, 0.08), h = j.head.clone().applyMatrix4(j.root); const q = olha(m, [h.x, h.y, h.z]); return <><Celular p={m} q={q} s={1.35} tela={telaT(tela)} /><group position={m} quaternion={q} scale={1.35}><Cx s={[0.09, 0.164, 0.01]} p={[0, 0, -0.006]} c="#4fb4ff" rd={0.008} /><mesh position={[0.024, 0.056, -0.0125]} rotation={[0, Math.PI, 0]}><circleGeometry args={[0.012, 16]} /><meshBasicMaterial color="#1a1530" /></mesh>{[[0.3, 0.05], [-0.5, 0.035], [1.2, 0.04]].map(([r, l], i) => <mesh key={i} position={[-0.012 + 0.01 * i, -0.02 - 0.012 * i, -0.0124]} rotation={[0, Math.PI, r]}><planeGeometry args={[0.003, l]} /><meshBasicMaterial color="#ffffff" /></mesh>)}</group></>; };
/** o suco na mão 1, em pé */
export const SucoNaMao: React.FC<{ d: Def; s: { p: Pose; w: World }; murcho?: number; dy?: number }> = ({ d, s, murcho, dy = 0 }) => { const m = mundo(solve(d, s.p, s.w), 1, 0.03); return <Suco p={[m[0], m[1] - 0.05 + dy, m[2]]} r={[-0.25, s.w.ry ?? 0, 0]} murcho={murcho} />; };
