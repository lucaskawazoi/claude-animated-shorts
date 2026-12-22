// Dentro do relógio da torre (cenas 8 e 17): rodas dentadas, mostrador contra a luz visto de dentro (números ao contrário).
import React from "react";
import * as THREE from "three";
import { PI, V3 } from "./num";
import { GEO, TM, Traco, desenho } from "./malha";
import { Ponteiros, pintaMostrador } from "./coisas-l1";

const rodas = new Map<string, THREE.BufferGeometry>();
const rodaG = (n: number, f: number, e: number) => { const k = `${n}|${f}|${e}`; let g = rodas.get(k); if (!g) { const s = new THREE.Shape(), b = 0.84, q = (PI * 2) / n;
  for (let i = 0; i < n; i++) { const a = i * q, P = (r: number, x: number): [number, number] => [Math.cos(a + x * q) * r, Math.sin(a + x * q) * r]; if (!i) s.moveTo(...P(b, -0.5)); s.lineTo(...P(b, -0.27)); s.lineTo(...P(1, -0.15)); s.lineTo(...P(1, 0.15)); s.lineTo(...P(b, 0.27)); s.lineTo(...P(b, 0.5)); }
  s.closePath(); for (let i = 0; i < f; i++) { const a = (i / f) * PI * 2, h = new THREE.Path(); h.absarc(Math.cos(a) * 0.46, Math.sin(a) * 0.46, 0.17, 0, PI * 2, true); s.holes.push(h); }
  g = new THREE.ExtrudeGeometry(s, { depth: e, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 1 }); g.translate(0, 0, -e / 2); rodas.set(k, g); } return g; };
/** roda dentada de raio 1 no plano xy, eixo com botão */
export const Roda: React.FC<{ p?: V3; r?: V3; s?: number; n?: number; furos?: number; e?: number; giro?: number; c?: string; cE?: string; ol?: number }> = ({ p, r, s = 1, n = 14, furos = 5, e = 0.22, giro = 0, c = "#f0b93a", cE = "#c98a2a", ol = 1 }) => (<Traco.Provider value={0.022 * s}><group position={p} rotation={r} scale={s}><group rotation={[0, 0, giro]}><TM geo={rodaG(n, furos, e)} c={c} ol={ol} rs /></group><TM geo={GEO.cyl} c={cE} r={[PI / 2, 0, 0]} s={[0.32, e * 1.5, 0.32]} ol={ol} /></group></Traco.Provider>);

const paredeM = new THREE.MeshBasicMaterial({ color: "#2c2146", side: THREE.DoubleSide }), aroM = new THREE.MeshBasicMaterial({ color: "#6b4a2e" });
let vidroM: THREE.MeshBasicMaterial | undefined;
const vidro = () => (vidroM ??= new THREE.MeshBasicMaterial({ map: desenho("mostrador-contraluz2", 2.02, 2.02, 1000, (g) => { const k = g.createRadialGradient(0, 0, 0.5, 0, 0, 0.74); k.addColorStop(0, "rgba(255,238,190,0.05)"); k.addColorStop(1, "rgba(255,238,190,0.78)"); pintaMostrador(g, k as any); }), transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
/** o mostrador visto de DENTRO (câmera olhando para +z): vidro claro, números ao contrário, parede escura em volta. `p` = centro, `r` = raio */
export const MostradorDentro: React.FC<{ p: V3; r: number; h: number; m: number; children?: React.ReactNode }> = ({ p, r, h, m, children }) => (<group position={p} scale={r}>
  <mesh material={paredeM}><ringGeometry args={[1, 7, 72]} /></mesh><mesh material={aroM} position={[0, 0, -0.03]}><torusGeometry args={[1.0, 0.055, 12, 72]} /></mesh>
  <mesh material={vidro()} position={[0, 0, 0.02]} renderOrder={3}><planeGeometry args={[2.02, 2.02]} /></mesh><Ponteiros h={h} m={m} z={0.05} c="#2a1c40" />{children}</group>);
