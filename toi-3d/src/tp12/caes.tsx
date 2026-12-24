// Os quarenta: um cachorro por telhado. De longe são silhueta com dois olhos acesos (três malhas para todos); de perto a cena põe um `Quase` com a raça.
import React from "react";
import * as THREE from "three";
import { PI, V3, mix, rnd } from "../v4/num";
import { junta } from "../pecas/formas";
import { Quase } from "../pecas/cachorro/quase";
import { RACAS } from "../pecas/cachorro/racas";

/** [x, laje, z] na cidade. Os 15 primeiros cercam a escola, 10 cercam a casa dele, o resto é o centro */
export const TELHADOS: V3[] = [[152, 16.5, 5.6], [140.3, 19.6, 5.6], [168.7, 13.4, 5.6], [127, 19.6, 5.6], [182, 10.3, 5.6], [109, 13.4, -36], [109, 10.3, -50], [108, 10.3, -69], [184, 10.3, -80], [205, 10.3, -70], [125.5, 19.6, 20], [98, 19.6, -18], [92, 16.5, -38.5], [96, 10.3, -52], [138.5, 13.5, 30],
  [-185.8, 10.3, -35], [-166.5, 10.3, -32.6], [-154.6, 13.4, -20], [-197, 13.4, -20], [-141.8, 16.5, -20], [-127.7, 16.5, -32], [-111, 16.5, -67], [-111, 19.6, -47], [-111, 19.6, -34], [-102.9, 13.4, -101],
  [-68.9, 16.6, 27], [-71, 28.9, 9], [-58, 12, -31], [-64.3, 28.9, -15], [-78.7, 25.8, -31], [-52.8, 19.6, -64], [62, 14.4, 34], [83, 16.6, 34], [73.9, 10.3, 60], [56.5, 19.6, 9], [106, 16.5, 41], [-122.5, 10.3, 68], [-166, 13.4, 26], [-165.9, 10.3, 40], [-107.2, 13.4, -76]];
const E = (x: number, y: number, z: number, sx: number, sy: number, sz: number, rx = 0) => { const g = new THREE.SphereGeometry(0.5, 14, 10); g.scale(sx, sy, sz); g.rotateX(rx); g.translate(x, y, z); return g; };
let G: { corpo: THREE.BufferGeometry; cab: THREE.BufferGeometry; ore: THREE.BufferGeometry; olhos: THREE.BufferGeometry } | null = null;
const geos = () => (G ??= { corpo: junta([E(0, 0.5, -0.05, 0.62, 0.95, 0.66, -0.35), E(-0.28, 0.24, 0.05, 0.36, 0.46, 0.6), E(0.28, 0.24, 0.05, 0.36, 0.46, 0.6), E(-0.15, 0.32, 0.36, 0.2, 0.68, 0.2), E(0.15, 0.32, 0.36, 0.2, 0.68, 0.2), E(-0.16, 0.05, 0.44, 0.22, 0.12, 0.3), E(0.16, 0.05, 0.44, 0.22, 0.12, 0.3), E(0, 0.3, -0.52, 0.16, 0.6, 0.16, -0.8)]), cab: junta([E(0, 0.14, 0.05, 0.62, 0.56, 0.58), E(0, 0.02, 0.36, 0.32, 0.26, 0.42), E(0, 0.08, 0.57, 0.13, 0.1, 0.1)]), ore: junta([E(-0.32, 0.12, 0, 0.13, 0.46, 0.26), E(0.32, 0.12, 0, 0.13, 0.46, 0.26)]), olhos: junta([E(-0.14, 0.2, 0.31, 0.13, 0.16, 0.05), E(0.14, 0.2, 0.31, 0.13, 0.16, 0.05)]) });
const CORES = ["#c98a48", "#8a5a34", "#e9d6b4", "#5f6576", "#b5653a", "#f2ece0", "#3f3a4a", "#d8a860"];
const corM = () => new THREE.MeshStandardMaterial({ roughness: 0.9 }), olhoM = () => new THREE.MeshBasicMaterial({ color: "#ffe58a", toneMapped: false });
export type CaesP = { /** onde sentam (padrão: todos os telhados) */ onde?: V3[]; /** para onde cada um olha, no mundo; o corpo fica virado para `frente(i)` */ olha: (i: number) => V3; frente?: (i: number) => number; /** 0 .. 1 focinho para a lua */ uiva?: (i: number) => number; /** 0 fechado .. 1 aberto */ olho?: (i: number) => number; k?: number; /** quem está a menos de `perto` m da câmera é cachorro de verdade, com pelo */ cam?: V3; perto?: number; t?: number };
const DE_PERTO = [RACAS.pirata, RACAS.dalmata, RACAS.farofa, RACAS.preto, RACAS.caramelo, RACAS.poodle];
/** quarenta de longe */
export const Caes: React.FC<CaesP> = ({ onde = TELHADOS, olha, frente, uiva, olho, k = 1.5, cam, perto = 22, t = 0 }) => { const n = onde.length, m = React.useMemo(() => { const g = geos(), f = (q: THREE.BufferGeometry, M: THREE.Material, s = true) => { const x = new THREE.InstancedMesh(q, M, n); x.frustumCulled = false; x.castShadow = s; return x; }, r = { corpo: f(g.corpo, corM()), cab: f(g.cab, corM()), ore: f(g.ore, corM()), olhos: f(g.olhos, olhoM(), false) }; const c = new THREE.Color(); for (let i = 0; i < n; i++) { const q = CORES[Math.floor(rnd(i * 3.7) * CORES.length)]; r.corpo.setColorAt(i, c.set(q)); r.cab.setColorAt(i, c.set(q)); r.ore.setColorAt(i, c.set(q).multiplyScalar(0.55)); } const o = new THREE.Group(); o.add(r.corpo, r.cab, r.ore, r.olhos); return { ...r, o }; }, [n]);
  const M = new THREE.Matrix4(), N = new THREE.Matrix4(), Q = new THREE.Quaternion(), Eu = new THREE.Euler(0, 0, 0, "YXZ"), P = new THREE.Vector3(), S = new THREE.Vector3(), de: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) { const p = onde[i], a = olha(i), kk = k * (0.85 + 0.35 * rnd(i * 5.3)), dx = a[0] - p[0], dy = a[1] - p[1] - 1.1 * kk, dz = a[2] - p[2], y = Math.atan2(dx, dz), up = uiva?.(i) ?? 0, bf = frente ? frente(i) : y;
    if (cam && Math.hypot(p[0] - cam[0], p[1] - cam[1], p[2] - cam[2]) < perto) { M.makeScale(0, 0, 0); for (const x of [m.corpo, m.cab, m.ore, m.olhos]) x.setMatrixAt(i, M); const g = Math.atan2(Math.sin(y - bf), Math.cos(y - bf)), q = Math.max(-1.1, Math.min(1.1, g)); de.push(<Quase key={i} raca={DE_PERTO[i % DE_PERTO.length]} p={p} s={kk * 0.92} ry={bf + (g - q)} t={t} seed={i} pose="senta" cab={[mix(-0.6 * Math.atan2(dy, Math.hypot(dx, dz)), -1.0, up), q, 0]} f={{ palp: 0.9 * up, abre: 0.6 * up }} />); continue; }
    M.compose(P.set(...p), Q.setFromEuler(Eu.set(0, bf, 0)), S.setScalar(kk)); m.corpo.setMatrixAt(i, M);
    M.compose(P.set(p[0] + 0.12 * kk * Math.sin(bf), p[1] + 1.02 * kk, p[2] + 0.12 * kk * Math.cos(bf)), Q.setFromEuler(Eu.set(mix(-Math.atan2(dy, Math.hypot(dx, dz)), -1.15, up), y, 0)), S.setScalar(kk)); m.cab.setMatrixAt(i, M); m.ore.setMatrixAt(i, M);
    const o = Math.max(0.05, (olho?.(i) ?? 1) * (1 - 0.9 * up)); N.copy(M).multiply(new THREE.Matrix4().makeTranslation(0, 0.2 * (1 - o), 0)).scale(new THREE.Vector3(1, o, 1)); m.olhos.setMatrixAt(i, N); }
  for (const x of [m.corpo, m.cab, m.ore, m.olhos]) x.instanceMatrix.needsUpdate = true; return <><primitive object={m.o} dispose={null} />{de}</>; };
void PI;
