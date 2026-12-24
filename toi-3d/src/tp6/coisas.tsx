// TP6 · objetos do filme: o chinelo da avó.
import { arte2 } from "../pecas/arte";
import { ChineloAvo } from "../pecas/quarto/mesinha";
import React from "react";
import * as THREE from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { G } from "../paint";
import { V3 } from "../v4/num";
import { TM, Traco, Tubo, desenho, toonM } from "../v4/malha";

const FORMA = (() => { const s = new THREE.Shape(); s.moveTo(0, -0.5); s.bezierCurveTo(0.17, -0.5, 0.18, -0.34, 0.15, -0.16); s.bezierCurveTo(0.13, 0, 0.21, 0.12, 0.21, 0.27); s.bezierCurveTo(0.21, 0.43, 0.12, 0.5, 0, 0.5); s.bezierCurveTo(-0.14, 0.5, -0.2, 0.4, -0.2, 0.25); s.bezierCurveTo(-0.2, 0.1, -0.14, 0, -0.155, -0.16); s.bezierCurveTo(-0.18, -0.34, -0.17, -0.5, 0, -0.5); return s; })();
const solaG = (() => { const g = new THREE.ExtrudeGeometry(FORMA, { depth: 0.05, bevelEnabled: true, bevelSize: 0.018, bevelThickness: 0.018, bevelSegments: 3, curveSegments: 24 }); g.translate(0, 0, -0.025); g.deleteAttribute("uv"); g.deleteAttribute("normal"); const m = mergeVertices(g, 1e-4); m.computeVertexNormals(); return m; })();
/** palmilha com o pé dela marcado e a borracha riscada de uso */
const palmaT = () => desenho("palmilha-tp6", 0.5, 1.1, 512, (g: G) => { g.fillStyle = "#ffe08a"; g.fillRect(-0.25, -0.55, 0.5, 1.1); g.fillStyle = "rgba(196,120,40,0.38)"; g.beginPath(); g.ellipse(0, -0.22, 0.12, 0.16, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(0, 0.32, 0.085, 0.12, 0, 0, 7); g.fill(); for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(-0.1 + i * 0.05, -0.43 + Math.abs(i - 1) * 0.018, 0.024, 0.03, 0, 0, 7); g.fill(); } g.strokeStyle = "rgba(255,255,255,0.5)"; g.lineWidth = 0.006; for (let y = -0.5; y < 0.5; y += 0.04) { g.beginPath(); g.moveTo(-0.22, y); g.lineTo(0.22, y); g.stroke(); } });
const palmaG = (() => { const g = new THREE.ShapeGeometry(FORMA, 24), P = g.attributes.position, U = g.attributes.uv; for (let i = 0; i < P.count; i++) U.setXY(i, P.getX(i) / 0.5 + 0.5, P.getY(i) / 1.1 + 0.5); return g; })();
const tira = (lado: number) => { const t = new Tubo(12, 10), a = new THREE.Vector3(0, 0.3, 0.03), b = new THREE.Vector3(lado * 0.17, 0.2, 0.17), c = new THREE.Vector3(lado * 0.165, -0.06, 0.03); return t.set(Array.from({ length: 12 }, (_, i) => { const u = i / 11, k = 1 - u; return a.clone().multiplyScalar(k * k).addScaledVector(b, 2 * u * k).addScaledVector(c, u * u); }), (u) => [0.022 + 0.014 * Math.sin(u * Math.PI), 0.014], new THREE.Vector3(0, 0, 1)); };
const TIRAS = [tira(-1), tira(1)];
/** o chinelo de dedo da avó: 1 de comprimento em y (dedos em +y), sola em −z. `s` em metros: 0,27 */
const ChineloV: React.FC<{ p?: V3; r?: V3; q?: THREE.Quaternion; s?: number }> = ({ p, r, q, s = 0.27 }) => (<group position={p} scale={s} {...(q ? { quaternion: q } : { rotation: r })}><Traco.Provider value={0.022 * s}><TM geo={solaG} c="#ff5a3c" /><mesh geometry={palmaG} position={[0, 0, 0.0455]} scale={[0.95, 0.965, 1]} material={toonM("#ffffff", "body", palmaT())} />{TIRAS.map((g, i) => <TM key={i} geo={g} c="#ffffff" mk="skin" ol={0.8} />)}</Traco.Provider></group>);
export const Chinelo: React.FC<React.ComponentProps<typeof ChineloV>> = (p) => (arte2() ? <ChineloAvo {...p} /> : <ChineloV {...p} />);
