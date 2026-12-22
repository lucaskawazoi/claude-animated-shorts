// «De 2 centímetros a 30 metros»: sete dele em fila, cada um do lado de uma coisa conhecida; a câmera recua de um para o outro.
// O chão muda de azul (centímetros) para laranja (metros), as mesmas cores dos arcos do mostrador.
import React from "react";
import * as THREE from "three";
import { Ator } from "./ator";
import { B, F, M, P, Pose, PoseP, World, naCabeca, seq, solve, viva } from "./cena-util";
import { HEROI, LIA, TEO } from "./elenco";
import { PI, V3, cl, mix, sm } from "./num";
import { Arvore, Bola, Casa, NuvemFofa, chaoM } from "./mundo";
import { Joaninha } from "./cabine";
import { Traco, desenho } from "./malha";
import { Passarinho, emis } from "./coisas";
import { txt } from "../paint";
import type { Cam } from "./palco";

const H = [0.02, 0.2, 0.8, 1, 3, 10, 30], NUM = ["2", "20", "80", "1", "3", "10", "30"], ALTO = 2.46; // altura do boneco em escala 1
const X = [0, 0.1, 0.56, 1.4, 4.3, 12.4, 33], LIM = (X[2] + X[3]) / 2;
const numT = (n: string, c: string) => desenho(`chao-num-${n}`, 1, 0.7, 300, (g) => { g.save(); g.translate(0, 0.24); g.scale(0.0062, 0.0062); g.font = "800 100px Baloo"; g.textAlign = "center"; g.lineJoin = "round"; g.lineWidth = 16; g.strokeStyle = "#1a1530"; g.strokeText(n, 0, 0); g.fillStyle = c; g.fillText(n, 0, 0); g.restore(); void txt; });
/** q = 0..6: qual deles está no quadro */
export const camRegua = (q: number): Cam & { h: number } => { const i = Math.min(5, Math.floor(cl(q, 0, 6))), h = Math.exp(mix(Math.log(H[i]), Math.log(H[i + 1]), cl(q, 0, 6) - i)), x = mix(X[i], X[i + 1], (h - H[i]) / (H[i + 1] - H[i])), v = (1.72 - 0.32 * sm(5.3, 6, q)) * h, D = v / (2 * Math.tan((34 * PI) / 360)); return { p: [x - 0.14 * v, 0.44 * v, D], l: [x - 0.14 * v, (0.355 - 0.02 * sm(5, 6, q)) * v, 0], fov: 34, near: D * 0.05, far: D * 60, h }; };
const ESC = H.map((h) => h / ALTO);
/** `t` corre desde o corte; `passa[i]` = instante em que a câmera chega nele */
export const Regua7: React.FC<{ t: number; q: number; passa: number[]; cam: V3 }> = ({ t, q, passa, cam }) => {
  const h = camRegua(q).h, laranja = sm(2.2, 3.4, q), fundo = Math.round(laranja * 10) / 10, cor = "#" + new THREE.Color("#8fdcff").lerp(new THREE.Color("#ffc06a"), fundo).getHexString();
  const jt = solve(TEO, POSE_TEO, { pos: [X[4] - 1.2, 0, 0.15], ry: 0.25 }), ombro = naCabeca(TEO, jt, [0.1, 0.62, 0]);
  const pose = (i: number): { p: Pose; w: World } => { const u = t - passa[i], base: World = { pos: [X[i], 0, 0], ry: 0, k: ESC[i] }; const s: [Parameters<typeof seq>[1], World] = (() => { switch (i) {
    case 0: return [[[0, [F.sorriso, { ny: -0.7, m0: [0.6, 0.1, 0.4], h0: "aberta" }]], [0.34, [F.alegre, { ny: 0, m1: M.aceno, h1: "aberta", m0: M.quadril, h0: "punho", y: 0.1 }], 0.12, "back"], [0.5, { y: 0 }, 0.1], [0.66, { m1: [0.36, 0.86, 0.1] }, 0.12], [0.8, { m1: M.aceno }, 0.12]], base];
    case 1: return [[[0, [F.forca, { pit: 0.25, ...both([-0.05, 0.12, 0.9], "aberta"), ny: 0.0, f0: [0.1, 0, 0.35], f1: [0.1, 0, -0.45] }]]], { ...base, ry: -1.05 }];
    case 2: return [[[-0.2, [F.esperanca, B.quadril, { p0: 0.6, p1: 0.6, y: 0.06, nk: 0.08, sq: 0.05 }]], [0.1, [F.desconfia, { p0: 0, p1: 0, y: 0, nk: 0, sq: 0, ny: 0.5 }], 0.14]], base];
    case 3: return [[[0, [F.sagaz, B.cruz, { ny: 0.55 }]]], base];
    case 4: return [[[0, [F.prosa, { rol: -0.16, cr: -0.06, m1: M.quadril, h1: "punho", ny: -0.2 }]]], { ...base, w0: [ombro, 1] }];
    case 5: return [[[0, [F.gargalha, { m0: [0.62, 0.05, 0.25], h0: "solta", m1: M.altoV, h1: "aberta", rol: -0.08 }]]], base];
    default: return [[[-0.4, [F.espanto, B.quadril, { np: -0.1 }]], [-0.02, [F.sorriso, { np: 0.1 }], 0.16], [0.16, [F.gargalha, { cp: 0.42, pp: 0.16, np: 0.12, m1: [0.3, 0.25, 0.85], h1: "aberta", ag: 0.1 }], 0.26, "back"]], base]; } })(); return { p: viva(seq(u, s[0]), t, i + 2, 0.7), w: s[1] }; };
  return (<><mesh rotation={[-PI / 2, 0, 0]} position={[LIM - 400 * h, 0, 0]} material={chaoM("#4fb4ee")} receiveShadow><planeGeometry args={[800 * h, 800 * h, 140, 140]} /></mesh><mesh rotation={[-PI / 2, 0, 0]} position={[LIM + 400 * h, 0, 0]} material={chaoM("#ff9a45")} receiveShadow><planeGeometry args={[800 * h, 800 * h, 140, 140]} /></mesh>
    <mesh position={[0, 0, -30 * h]} material={emis(cor)}><planeGeometry args={[400 * h, 200 * h, 80, 40]} /></mesh>
    {H.map((hh, i) => (Math.abs(Math.log(hh / h)) > 4.2 ? null : <mesh key={`n${i}`} rotation={[-PI / 2 + 0.27, 0, 0]} position={[X[i], 0.05 * hh, 0.44 * hh]} material={numM(NUM[i], i < 3 ? "#d8f3ff" : "#fff3d6")} renderOrder={2}><planeGeometry args={[0.42 * hh, 0.294 * hh]} /></mesh>))}
    {H.map((hh, i) => { if (hh > h * 14 || hh < h * 0.012) return null; const s = pose(i); return <Ator key={i} d={{ ...HEROI, id: `heroi-r${i}` }} p={s.p} w={s.w} t={t} cam={cam} q={hh > h * 0.4 ? 1024 : 384} lod={hh < h * 0.08 ? 1 : 0} />; })}
    {q < 2.4 ? <Joaninha p={[-0.0215, 0, 0.002]} ry={PI / 2 - 0.5} s={0.0165} t={t} cam={cam} agacha={0.4 * Math.max(0, Math.sin(t * 9))} olha={0.2} /> : null}
    {q > 0.3 && q < 4.6 ? <Bola p={[X[1] - 0.2, 0.125, 0.09]} giro={[0, 0, 0.4]} /> : null}
    {q > 1.2 && q < 6 ? <Ator d={{ ...LIA, id: "lia-regua", k: 0.44 }} p={viva(seq(0, [[0, [F.bravo, { ny: -0.75, ...both(M.quadril, "punho"), np: -0.04 }]]]), t, 9, 0.7)} w={{ pos: [X[3] + 0.6, 0, 0.05], ry: -0.1, k: 0.44 }} t={t} cam={cam} q={640} /> : null}
    {q > 2.2 ? <Ator d={{ ...TEO, id: "teo-regua" }} p={viva(POSE_TEO, t, 4, 0.7)} w={{ pos: [X[4] - 1.2, 0, 0.15], ry: 0.25 }} t={t} cam={cam} q={640} /> : null}
    {q > 3.2 ? <Traco.Provider value={0.02}><Casa p={[X[5] - 5.4, 0, -4.4]} s={1.75} c="#fff1d0" tel="#e8694a" /><Arvore p={[X[5] + 3.8, 0, -2.5]} s={1.5} n={2} t={t} /></Traco.Provider> : null}
    {q > 4.2 ? <Traco.Provider value={0.03}>{[-12.5, 15.5].map((x, i) => <React.Fragment key={x}><Casa p={[X[6] + x, 0, -4]} s={2.1} c={["#ffd9e8", "#d9f0ff"][i]} tel="#5b78d8" /><Arvore p={[X[6] + x * 1.32, 0, -3]} s={2.0} n={i + 4} t={t} /></React.Fragment>)}</Traco.Provider> : null}
    {q > 4.2 ? <>{([[-15.5, 25.5, -12, 2.1], [14.5, 21, -9, 1.9], [23, 29.5, -20, 2.6]] as [number, number, number, number][]).map(([x, y, z, s], i) => <NuvemFofa key={i} p={[X[6] + x + 0.5 * t, y, z]} s={s} n={i * 2} />)}{[0, 1, 2].map((i) => { const a = t * 1.9 + i * 2.1; return <Passarinho key={i} p={[X[6] + 11.5 * Math.cos(a), 27.5 + 1.5 * Math.sin(a * 2 + i), -8.5 + 2 * Math.sin(a)]} ry={-Math.sin(a) > 0 ? PI / 2 - 0.4 : -PI / 2 + 0.4} s={9} t={t + i * 0.13} voa={1} c={["#4fb4ff", "#ff7f6a", "#8fd46a"][i]} />; })}</> : null}</>);
};
const both = (m: V3, h: any): PoseP => ({ m0: m, m1: m, h0: h, h1: h });
const POSE_TEO: Pose = seq(1, [[0, P(F.tedio, { bags: 0, ny: 0.35, np: 0.06, ag: 0.12, sh: 0.4 })]]);
const NM = new Map<string, THREE.MeshBasicMaterial>();
const numM = (n: string, c: string) => { let m = NM.get(n); if (!m) { m = new THREE.MeshBasicMaterial({ map: numT(n, c), transparent: true, depthWrite: false, fog: false }); NM.set(n, m); } return m; };
