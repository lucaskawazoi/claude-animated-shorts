// COISAS DA CENA 11 · o gigante que se levanta (igual ao da 1.1), a janela do seu quarto, a coberta jogada, o pijama e a janela da Duda, a escada de telhados.
import React from "react";
import * as THREE from "three";
import { alto } from "../cidade/terreno";
import { Pose, seq } from "../v4/atuar";
import type { Def } from "../v4/atuar";
import { F } from "./caras8";
import { GEO, Seg, TM, Traco, toonM } from "../v4/malha";
import { colchaT } from "../v4/lugar-lia";
import { Cx } from "../v4/mundo";
import { PI, V3, kf, mix, sm } from "../v4/num";
import type { Cam, Ctx } from "../v4/palco";
import { both } from "../v4/util-l2";
import { sola } from "./miudos-arte";
import { tecido } from "../elenco/panos";
import { ENCOLHIDO, GIG, Gigante, KGIG } from "./gigante";
import { Pano8 } from "./coisas-c08";
import { arte2 } from "../pecas/arte";
import { CobertaJogada2, CopoCanudo2 } from "./miudos-arte2";
import { Janela112, JanelaDuda2 } from "./lugares-arte2";
import { DUDA, S } from "./util8";

// ---------------- o gigante se levanta: a mesma pose da 1.1 (de costas para a cidade)
const DOR = { ...F.triste, tears: 0 }, EM: V3 = [-322, -2, -13], O = -PI / 2;
const CHAO_G = (x: number, z = EM[2]) => alto(x, z) - 1.5;
/** `u` = segundos desde o primeiro estalo do joelho; em pé a partir de 2,9 */
export const levanta11 = (u: number): S => ({ p: seq(u, [[0, ENCOLHIDO()], [0.3, [DOR, { np: 0.1, cp: 0.5, ag: 1.02 }], 0.35, "out"], [0.85, [DOR, { ag: 0.62, cp: 0.72, np: 0.3, f0: [0.1, 0, 0.3], f1: [0.1, 0, 0.3], ...both([0.1, -0.75, 0.35], "aberta") }], 0.75, "io"], [1.75, [DOR, { ag: 0.05, cp: 0.12, np: 0.22, sh: -0.15, f0: [0.06, 0, 0.0], f1: [0.06, 0, 0.0], ...both([0.14, -0.94, 0.1], "solta") }], 1.15, "io"]]) as Pose, w: { pos: [EM[0], mix(EM[1], CHAO_G(EM[0]), sm(0.85, 2.6, u)), EM[2]], ry: O, k: KGIG } });

/** de longe e contra a lua, a pele dele é sombra: nada de bochecha, orelha ou mão clara contando quem é */
const GIG_SOMBRA: Def = { ...GIG, id: "gigante-sombra", skin: "#3f4a86" };
export const Go11: React.FC<{ c: Ctx; cam: Cam; f: (u: number) => S; cai?: number; mato?: number; casas?: number }> = ({ c, cam, f, ...r }) => <Gigante c={c} cam={cam.p} d={GIG_SOMBRA} at={(t) => { const s = f(t - (c.t - c.tt)); return { ...s, p: { ...s.p, np: s.p.np + 0.16, sh: s.p.sh + 0.3 } }; }} {...r} />;

// ---------------- a janela do seu quarto (a mesma da 13.16), presa à lente
export const Janela11: React.FC<{ cam: Cam }> = ({ cam }) => { const g = [cam.l[0] - cam.p[0], cam.l[1] - cam.p[1], cam.l[2] - cam.p[2]], ry = Math.atan2(-g[0], -g[2]), rx = Math.atan2(g[1], Math.hypot(g[0], g[2])); if (arte2()) return <Janela112 p={cam.p} r={[rx, ry, 0, "YXZ"]} />; return <Traco.Provider value={0.012}><group position={cam.p} rotation={[rx, ry, 0, "YXZ"]}><group position={[0, 0, -2]}><pointLight position={[0.4, 0.4, 1.2]} color="#b9c4ff" intensity={1.3} distance={4} />
  {[-1, 1].map((k) => <Cx key={k} s={[0.09, 1.5, 0.09]} p={[k * 0.83, 0, 0]} c="#fff4e2" rd={0.015} />)}<Cx s={[1.8, 0.09, 0.09]} p={[0, 0.52, 0]} c="#fff4e2" rd={0.015} /><Cx s={[0.045, 1.2, 0.05]} p={[0.2, 0, 0]} c="#fff4e2" rd={0.01} /><Cx s={[1.9, 0.07, 0.3]} p={[0, -0.53, 0.05]} c="#fff4e2" rd={0.015} />{[-1, 1].map((k) => [0, 1, 2].map((i) => <TM key={`${k}${i}`} geo={GEO.capo} c={i % 2 ? "#ff8f7a" : "#e8604f"} p={[k * (0.93 + 0.1 * i), 0.02, 0.12]} s={[0.12, 0.62, 0.1]} />))}
  <group position={[0.56, -0.43, 0.08]} rotation={[0, -0.6, 0]}><TM geo={GEO.sph} c="#ffd23f" p={[0, 0, 0]} s={[0.17, 0.12, 0.2]} /><TM geo={GEO.sph} c="#ffd23f" p={[0, 0.1, 0.06]} s={0.12} /><TM geo={GEO.cone} c="#ff8a2a" p={[0, 0.095, 0.14]} r={[PI / 2, 0, 0]} s={[0.06, 0.06, 0.03]} />{[-1, 1].map((k) => <TM key={k} geo={GEO.sphL} c="#2a1b3d" p={[k * 0.032, 0.12, 0.11]} s={0.018} noOl />)}</group></group></group></Traco.Provider>; };

// ---------------- a coberta da Lia, jogada: metade na cama, metade no chão (coordenadas do quarto)
/** um pano só: sai do colchão, escorre pela beira e se esparrama no chão. `z0` = até onde ela cobre, do lado do travesseiro */
export const CobertaJogada: typeof CobertaJogadaV = (p) => (arte2() ? <CobertaJogada2 {...p} /> : <CobertaJogadaV {...p} />);
const CobertaJogadaV: React.FC<{ z0?: number }> = ({ z0 = 0.86 }) => <Traco.Provider value={0.01}><Pano8 N={44} M={40} mat={toonM("#ffffff", "body", colchaT(), { side: THREE.DoubleSide })} uv={(u, v) => [u, 1 - v]} f={(u, v) => { const x = kf(v, [[0, 1.86], [0.38, 1.16], [0.5, 1.07], [0.66, 1.0], [1, 0.56]]), y = kf(v, [[0, 0.53], [0.38, 0.54], [0.5, 0.36], [0.66, 0.07], [1, 0.03]]), o = Math.abs(Math.sin(u * 7.5 + v * 2.6)), cai = sm(0.34, 0.46, v) * (1 - sm(0.6, 0.7, v)); return [x - 0.07 * o * cai + 0.05 * Math.sin(u * 5) * v, y + 0.075 * o * (1 - cai) + 0.03 * Math.sin(v * 11 + u * 3) * (1 - cai), mix(z0 + 0.1 * Math.sin(v * 5), 1.56, u) - 0.2 * v * v]; }} /></Traco.Provider>;

// ---------------- a Duda de pijama: listra verde de canudo; a gola alta e o cabelo são os dela
const lona = (g: CanvasRenderingContext2D) => { g.fillStyle = "#606060"; g.fillRect(-1, -0.5, 2, 1); };
const listra = (w: number) => (g: CanvasRenderingContext2D) => { g.fillStyle = "#fff6df"; g.fillRect(-w / 2, -0.5, w, 1); g.fillStyle = "#53c07a"; for (let x = -w / 2; x < w / 2; x += 0.125) g.fillRect(x, -0.5, 0.045, 1); };
const liso = (c: string) => (g: CanvasRenderingContext2D) => { g.fillStyle = c; g.fillRect(-1, -0.5, 2, 1); };
export const DUDA_PJ: Def = { ...DUDA, id: "duda-pj8", top: "#fff6df", topD: "#38b45a", legs: "#fff6df", paint: undefined, pessoa: { ...DUDA.pessoa!, blusa: () => tecido("tp8-pj-duda", 2, 1, 700, listra(2), lona, 0.5), manga: () => tecido("tp8-pj-duda-m", 1, 1, 700, listra(1), lona, 0.5), punho: () => tecido("tp8-pj-duda-p", 1, 1, 700, liso("#38b45a"), lona, 0.5), perna: () => tecido("tp8-pj-duda-c", 1, 1, 700, listra(1), lona, 0.5), Peito: undefined, Barra: undefined } };

// ---------------- a escada de telhados, do elevador (leste) até a beira de onde se vê o gigante (oeste)
export const A2 = 16.49, A1 = 16.49, C3 = 13.39, C2 = 10.29, ZF = -11.7;
/** de onde se salta, onde se cai, altura de lá e de cá, folga do salto */
const SALTOS: [number, number, number, number, number][] = [[-132.8, -137.8, A2, A1, 1.4], [-145.8, -150.2, A1, C3, 1.5], [-159.2, -163.6, C3, C2, 1.5]];
/** 0..1 dentro de um salto; −1 no chão */
export const noSalto = (x: number): number => { for (const [a, b] of SALTOS) if (x <= a && x >= b) return (a - x) / (a - b); return -1; };
/** altura do pé de quem corre pelos telhados em `x` */
export const telha = (x: number): number => { for (const [a, b, ya, yb, H] of SALTOS) if (x <= a && x >= b) { const q = (a - x) / (a - b); return mix(ya, yb, q * q) + 4 * H * q * (1 - q); } return x > -135 ? A2 : x > -148 ? A1 : x > -161 ? C3 : C2; };

// ---------------- a janela da Duda, na empena oeste da casa ao lado. `luz` 0..1. Origem no meio do vão, a frente em +z
export const JD: { p: V3; ry: number } = { p: [-160.62, 11.72, -13.2], ry: O };
export const JanelaDuda: React.FC<{ luz: number; t: number; perto?: boolean }> = ({ luz, t, perto }) => { if (arte2()) return <JanelaDuda2 luz={luz} t={t} perto={perto} p={JD.p} ry={JD.ry} />; const w = 1.24, h = 1.3; return <group position={JD.p} rotation={[0, JD.ry, 0]}><Traco.Provider value={0.012}>
  <Cx s={[w + 0.5, h + 0.5, 0.1]} p={[0, 0.02, -0.06]} c="#ffe9c9" rd={0.02} mk="body" /><mesh position={[0, 0, 0.0]}><planeGeometry args={[w, h]} /><meshBasicMaterial color={luz > 0.5 ? "#ffcf6a" : "#2b2768"} toneMapped={false} /></mesh>
  {luz > 0.5 ? <><mesh position={[-0.32, 0.26, 0.004]} rotation={[0, 0, 0.05]}><planeGeometry args={[0.34, 0.42]} /><meshBasicMaterial color="#ff9f6e" toneMapped={false} /></mesh><mesh position={[0.36, 0.16, 0.004]}><planeGeometry args={[0.36, 0.72]} /><meshBasicMaterial color="#f2b04c" toneMapped={false} /></mesh></> : null}
  {[-1, 1].map((k) => <React.Fragment key={k}><Cx s={[0.09, h + 0.12, 0.24]} p={[k * (w / 2 + 0.03), 0, 0.08]} c="#ffffff" rd={0.02} />{[0, 1].map((i) => <TM key={i} geo={GEO.capo} c={i ? "#7fd6a2" : "#53c07a"} p={[k * (w / 2 - 0.08 - 0.11 * i), 0.06 + 0.01 * Math.sin(t * 1.7 + i), 0.04]} s={[0.13, 0.54, 0.07]} />)}</React.Fragment>)}<Cx s={[w + 0.24, 0.1, 0.26]} p={[0, h / 2 + 0.04, 0.09]} c="#ffffff" rd={0.02} />
  {/* o peitoril largo, com a caixa de flor: ela se debruça atrás dele */}<Cx s={[w + 0.3, 0.09, 0.72]} p={[0, -0.4, 0.34]} c="#ffffff" rd={0.02} /><Cx s={[w + 0.16, 0.86, 0.6]} p={[0, -0.87, 0.3]} c="#ffb98a" rd={0.03} mk="body" />{[-0.5, -0.3, 0.32, 0.52].map((x, i) => <TM key={x} geo={GEO.sphM} c={["#3fae5a", "#57c062"][i % 2]} p={[x, -0.32, 0.6]} s={[0.24, 0.2, 0.2]} />)}</Traco.Provider>
  {luz > 0.02 ? <pointLight position={[0, 0.55, 0.95]} color="#ffd08a" intensity={(perto ? 0.7 : 3.2) * luz} distance={5} /> : null}</group>; };
/** o copo com canudo. `p` = a mão; `b` = a boca */
export const CopoCanudo: typeof CopoCanudoV = (p) => (arte2() ? <CopoCanudo2 {...p} /> : <CopoCanudoV {...p} />);
const CopoCanudoV: React.FC<{ p: V3; b: V3 }> = ({ p, b }) => <Traco.Provider value={0.006}><TM geo={GEO.cyl} c="#dff6ff" p={[p[0], p[1] + 0.03, p[2]]} s={[0.1, 0.17, 0.1]} /><TM geo={GEO.cyl} c="#ff9f43" p={[p[0], p[1], p[2]]} s={[0.104, 0.1, 0.104]} noOl /><Seg a={[p[0], p[1] + 0.04, p[2]]} b={b} r={0.012} c="#38b45a" /></Traco.Provider>;
/** onde o chinelo ficava: a poeira em volta guardou a forma dos dois (a poeira some para fora; o meio é tábua limpa) */
const PO_MARCA = (() => { let g: THREE.BufferGeometry | null = null; return () => { if (g) return g; const N = 96, M = 7, p: number[] = [], c: number[] = [], ix: number[] = []; for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) { const a = (i / N) * 2 * PI, [x, z] = sola(a), v = j / M, r = 1 + v * (0.5 + 0.14 * Math.sin(a * 3 + 1) + 0.08 * Math.sin(a * 7)), gr = 0.8 + 0.2 * Math.sin(i * 12.9 + j * 78.2); p.push(x * (1 + (r - 1) * 1.7), 0, z * r); c.push(1, 0.9, 0.78, (j ? (1 - v) ** 1.3 * gr : 0.95) * 0.8); if (i < N && j < M) { const q = j * (N + 1) + i; ix.push(q, q + 1, q + N + 1, q + 1, q + N + 2, q + N + 1); } } g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(c, 4)); g.setIndex(ix); g.computeVertexNormals(); return g; }; })();
const PO_M = new THREE.MeshStandardMaterial({ color: "#e9d3b4", roughness: 1, vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide });
export const Marca: React.FC<{ p: V3 }> = ({ p }) => <group position={p} rotation={[0, -PI / 2 + 0.12, 0]}>{[-1, 1].map((k) => <mesh key={k} geometry={PO_MARCA()} material={PO_M} position={[k * 0.085, 0.012, k * 0.012]} rotation={[0, -0.06 * k, 0]} scale={[k * 1.3, 1, 1.3]} receiveShadow />)}</group>;
