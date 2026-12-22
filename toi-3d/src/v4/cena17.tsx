// Cena 17 «ninguém», lado de fora, primeira metade (580,62 → 589,40 e 595,82): o cobertor vira deserto, o boné vira navio, o dedo vira trampolim, o ouvido no relógio.
// 17.1b em unidades do herói (1 = a altura dele / 1,38; 59,6 por metro). O resto em metros, com ele a 2,3 cm (k .0094).
import React from "react";
import * as THREE from "three";
import { Cam, Ctx, Plano, Saida } from "./palco";
import { G } from "../paint";
import { PI, V3, add3, cl, ease, kf, kf3, mix, mix3, nrm3, rnd, sm, sub3, win } from "./num";
import { Def, F, M, PoseP, World, anda, corre, naCabeca, seq, solve, viva } from "./cena-util";
import { GEO, Seg, TM, Traco, desenho, toonM } from "./malha";
import { HEROI, TEO } from "./elenco";
import { Ceu, NuvemFofa } from "./mundo";
import { Despertador, Halo } from "./coisas";
import { Estalo, Estrelas, Poeira, Tufo, tremor } from "./efeitos";
import { Fio } from "./cabine";
import { Luz7, Rua7 } from "./lugar-rua";
import { CaminhaoLeite, Cone, Pirulito } from "./coisas-l4";
import { Conversivel } from "./coisas-l4b";
import { mantaT } from "./coisas-l4c";
import { AVO, Avo } from "./coisas-l2";
import { Lupa } from "./coisas-l5";
import { comum } from "./gente-fila";
import { MAO, MaoGigante, mixMao, qMao } from "./mao-gigante";
import { EscadaL, Pombo, calota, espalha, noMundo } from "./coisas-l1";
import { Rua } from "./cena08";
import { Tiques, paredeT } from "./cena08b";
import { FURO, FURO_R, PORTAO } from "./lugar-escola";
import { BoneTampa } from "./cena18b";
import { AT, Gil, P0, V, W, both, dia } from "./l1-util";
import { Confete, Enfeite, Povo, PovoLonge, grade } from "./praca-l1";

const X = (g: G) => g as unknown as CanvasRenderingContext2D;
const MINI = 0.0094;

// ---------------- 17.1a: o cobertor no meio da faixa ----------------
const MW = 5.2, MD = 2.9, MZ = 7.6;
const altM = (x: number, z: number, m: number) => { const r = Math.hypot(x / 1.08, z + 0.1), b = cl((MW / 2 - Math.abs(x)) / 0.4) * cl((MD / 2 - Math.abs(z)) / 0.35); return 0.022 + b * (0.05 * Math.abs(Math.sin(x * 2.3 + z * 1.1 + 0.8 * Math.sin(z * 2.4))) * sm(0.3, 0.9, r) + 0.03 * Math.abs(Math.sin(z * 3.7 - x * 1.4)) * sm(0.3, 0.9, r) + mix(0.2, 0.02, m) * Math.exp(-(((r - 0.9) / 0.22) ** 2))); };
const beira = (x: number, z: number): [number, number] => [x + 0.05 * Math.sin(z * 4.3) * (Math.abs(x) / (MW / 2)) ** 6, z + 0.05 * Math.sin(x * 3.1 + 1) * (Math.abs(z) / (MD / 2)) ** 6];
/** o cobertor dos cem cobertores depois que o gigante encolheu: caído na faixa, com o ninho em volta dele; `m` 0..1 murcha o ninho */
const MantaCaida: React.FC<{ m: number }> = ({ m }) => { const g = React.useMemo(() => { const g = new THREE.PlaneGeometry(MW, MD, 90, 52); g.rotateX(-PI / 2); const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), [a, b] = beira(x, z); uv.setXY(i, x / 10.5 + 0.5, z / 5.2 + 0.5); p.setXYZ(i, a, altM(x, z, m), b); } g.computeVertexNormals(); return g; }, [m]);
  const barra = React.useMemo(() => { const o: THREE.Vector3[] = [], poe = (x: number, z: number) => { const [a, b] = beira(x, z); o.push(new THREE.Vector3(a, 0.035, b)); }, n = 26; for (let i = 0; i < n; i++) poe(mix(-MW / 2, MW / 2, i / n), MD / 2); for (let i = 0; i < 14; i++) poe(MW / 2, mix(MD / 2, -MD / 2, i / 14)); for (let i = 0; i < n; i++) poe(mix(MW / 2, -MW / 2, i / n), -MD / 2); for (let i = 0; i < 14; i++) poe(-MW / 2, mix(-MD / 2, MD / 2, i / 14)); return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(o, true), 260, 0.045, 8, true); }, []);
  return <group position={[0, 0, MZ]}><mesh geometry={g} material={toonM("#ffffff", "soft", mantaT())} castShadow receiveShadow /><TM geo={barra} c="#ffe6d6" mk="soft" ol={0.7} /></group>; };
/** carro com motorista, andando ao longo da rua */
const Carro: React.FC<{ c: Ctx; x: number; z: number; ry?: number; cor: string; i: number; cam: V3; cara?: PoseP }> = ({ c, x, z, ry = 0, cor, i, cam, cara = F.sorriso }) => <group position={[x, 0, z]} rotation={[0, ry, 0]}><Conversivel p={[0, 0, 0]} c={cor} /><V c={c} at={() => ({ p: P0(cara, { ag: 0.7, f0: [0.05, 0.02, 0.7], f1: [0.05, 0.02, 0.7], ...both([-0.12, -0.12, 0.66], "punho"), ny: 0.5 }), w: { pos: [-0.2, 0.36, 0.05], ry: PI / 2 } })} d={comum(i)} cam={sub3(cam, [x, 0, z])} lod={2} q={256} seed={i} semMola /></group>;

const p171a = (c: Ctx): Saida => {
  const { t, tt } = c, senta = 0.16, boceja = 0.34, pega = 0.6, gira = 0.76, some = 1.14, fim = 1.38;
  const v = ease("io", cl((tt - 0.05) / 0.85)), cam: Cam = { p: mix3([1.1, 5.9, 13.6], [0.28, 1.8, 10.75], v), l: mix3([0.1, 0.1, 7.45], [0.2, 0.74, 7.6], v), fov: 38 };
  const k = kf(tt, [[0, 0.56], [some, 0.56], [some + 0.06, 0.6, "out"], [fim, MINI, "in"]]), e = k / 0.56, m = sm(some + 0.06, fim + 0.1, tt), g0: V3 = [0, 0.05, MZ], enc = (p: V3): V3 => add3(g0, sub3(p, g0), e);
  const bri = sm(gira, gira + 0.26, tt) * (0.86 + 0.14 * Math.sin(t * 50)) * (1 - sm(fim - 0.05, fim + 0.06, tt)), giro = kf(tt, [[gira, 0], [gira + 0.1, 0.8, "back"], [gira + 0.17, 0.7], [gira + 0.29, 1.7, "back"]]);
  const rel = enc(kf3(tt, [[0, [0.56, 0.2, 7.86]], [pega - 0.04, [0.56, 0.2, 7.86]], [pega + 0.1, [0, 0.36, 7.88], "out"]])), rr = kf(tt, [[pega - 0.04, -0.35], [pega + 0.1, PI - 0.42, "io"]]), segura = sm(pega + 0.02, pega + 0.12, tt) * (1 - sm(fim, fim + 0.04, tt)), chaveP = enc([-0.075, 0.36, 8.02]);
  const at: AT = (u) => ({ w: { pos: [0, kf(u, [[senta - 0.02, -0.17], [senta + 0.16, 0.04, "out"]]), MZ], ry: 0, k, w0: [enc([-0.1, 0.33, 8.05]), segura], w1: [enc([0.16, 0.36, 7.88]), segura] }, p: seq(u, [
    [0, [F.dormindo, { fx: -PI / 2, np: 0.75, m0: [0.9, 0.35, 0.02], m1: [0.86, 0.55, 0.02], h0: "solta", h1: "solta", f0: [0.16, 0, 0.02], f1: [0.12, 0.02, 0.04], tu: -0.3 }]],
    [0.06, [{ o0: 0.7, mo: 0.08, b0: 0.6 }], 0.08],
    [senta, [F.tedio, { fx: 0, np: 0.1, ag: 0.8, f0: [0.05, 0.02, 0.8], f1: [0.05, 0.02, 0.8], ...both([0.3, -0.5, 0.3], "solta") }], 0.18, "back"],
    [boceja, [{ mo: 0.92, mw: 0.1, ms: 0, o0: 0.03, o1: 0.03, b0: 0.6, b1: 0.6, np: -0.2, m0: [0.5, 0.82, 0], m1: [0.62, 0.7, 0], h0: "punho", h1: "punho", cp: -0.12 }], 0.14],
    [pega, [F.sagaz, { np: 0.14, cp: 0.12, ...both(M.frente), h0: "pinca", h1: "aberta", gy: -0.6, gx: -0.1 }], 0.12],
    [gira + 0.1, [F.determinado, { gy: -0.4, np: 0.06, blush: 0.4 }], 0.1],
    [some - 0.06, [F.alegre, { np: -0.12, gy: 0.1, sq: -0.07 }], 0.1],
    [some + 0.05, [F.gargalha, { sq: 0.1 }], 0.08],
  ]) });
  const cx = -3.6 + 11.5 * tt, avo: AT = (u) => ({ w: W(1.75, 4.95, -0.12, undefined, 0.1), p: seq(u, [[0, [F.prosa, { m1: [0.28, 0.86, 0.12], h1: "punho", m0: [0.5, -0.1, 0.5], h0: "aberta", ny: -0.3, gx: -0.6 }]], [0.3, { m0: [0.75, 0.05, 0.3], nr: 0.08 }, 0.18], [0.6, [F.sorriso, { m0: [0.4, -0.15, 0.55], ny: 0.35, gx: 0.6 }], 0.18], [some + 0.14, [F.espanto, { ny: -0.25, np: 0.22, gy: -0.7, gx: -0.5, m0: M.boca }], 0.14]]) });
  return { cam, luz: <Luz7 alvo={[0.2, 0.4, 7.3]} hora="manha" r={3.4} />, foco: [0, 0.6, MZ], faixa: 3, boke: 0.9, ao: 0.2, tremor: tremor(tt, [[some + 0.05, 0.01]]), nos: (<><Rua7 t={t} hora="manha" filas={2} /><MantaCaida m={Math.round(m * 40) / 40} />
    {([[-2.95, 9.2], [2.95, 9.2], [-2.95, 6.45], [2.95, 6.45]] as const).map(([x, z], i) => <Cone key={i} p={[x, 0, z]} r={[0, i, 0]} s={1.15} />)}
    <CaminhaoLeite p={[-5.5, 0, 7.55]} t={t} anda={0.15} /><Carro c={c} x={cx} z={10.05} ry={0.05} cor="#4fb4ff" i={2} cam={cam.p} />
    <Avo at={(u) => avo(u - (t - tt))} t={t} t0={t - tt} cam={cam.p} q={512} seed={4} mao1={<group position={[0, 0.12, 0]}><Pirulito s={1.55} /></group>} />
    <V c={c} at={at} d={HEROI} cam={cam.p} q={1024} seed={1} />
    <Despertador p={rel} r={[0, rr, 0]} s={0.13 * e} t={t} cam={cam.p} chave={-giro} chaveB={bri} chaveK={1.5} />
    {bri > 0.02 ? <><pointLight position={add3(chaveP, [0.02, 0.1, 0.12])} color="#5dffa8" intensity={0.5 * bri} distance={1.5} decay={1.6} /><Halo p={chaveP} s={0.85} c="#4dffa0" op={0.75 * bri} cam={cam.p} /></> : null}
    <Poeira p={[0, 0.12, MZ + 0.1]} t={tt - fim + 0.06} s={0.4} n={12} c="#ffe9d6" dur={0.5} /><Estrelas p={[0, 0.2, MZ + 0.1]} t={t} s={0.14} cam={cam.p} n={1} r={0.01} op={win(tt, fim + 0.02, 1.6, 0.05)} /></>) }; };

// ---------------- 17.1b: o cobertor é um deserto ----------------
const bossa = (z: number, c0: number, l: number, a: number) => a * Math.exp(-(((z - c0) / l) ** 2));
const duna = (x: number, z: number) => bossa(z, -2.4 - 0.16 * x, 4.6, 2.35 + 0.3 * Math.sin(x * 0.33 + 0.6)) + bossa(z, -26 + 0.22 * x, 7, 3.4 + 0.7 * Math.sin(x * 0.12)) + bossa(z, -52 - 0.3 * x, 11, 5.2 + 1.1 * Math.sin(x * 0.07 + 2)) + bossa(z, -92 + 0.12 * x, 16, 8 + 1.2 * Math.sin(x * 0.05 + 1)) + 0.1 * Math.sin(x * 0.9 + z * 0.7);
const panoD = () => { const t = desenho("tecido-deserto", 8, 8, 128, (g) => { g.fillStyle = "#ffffff"; g.fillRect(-4, -4, 8, 8); const n = 32, w = 8 / n; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = -4 + i * w, y = -4 + j * w, h = (i + j) % 2; g.fillStyle = h ? "rgba(120,8,40,0.2)" : "rgba(255,236,214,0.26)"; g.beginPath(); if (h) g.roundRect(x + 0.02, y + 0.07, w - 0.04, w - 0.14, 0.05); else g.roundRect(x + 0.07, y + 0.02, w - 0.14, w - 0.04, 0.05); g.fill(); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const RET = ["#e23b45", "#ff5a55", "#f4694e", "#d63d6a", "#ff7a63", "#c92f46"];
const LIN = (x: number) => 4.4 - 0.36 * (x + 7);
let dG: THREE.BufferGeometry | undefined, dM: THREE.Material | undefined;
const dunaG = () => { if (dG) return dG; const g = new THREE.PlaneGeometry(220, 170, 240, 200); g.rotateX(-PI / 2); g.translate(0, 0, -72); const p = g.attributes.position, uv = g.attributes.uv, cor = new Float32Array(p.count * 3), C = new THREE.Color(); for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, duna(x, z)); uv.setXY(i, x / 8, z / 8); C.set(z > -9 && z > LIN(x) ? "#ffb06a" : RET[(((Math.floor((x + 31) / 44) + 2 * Math.floor((z + 11) / 34)) % 6) + 6) % 6]); cor.set([C.r, C.g, C.b], i * 3); } g.setAttribute("color", new THREE.BufferAttribute(cor, 3)); g.computeVertexNormals(); return (dG = g); };
const dunaM = () => { if (dM) return dM; const m = (toonM("#ffffff", "soft", panoD()) as THREE.MeshToonMaterial).clone(); m.vertexColors = true; return (dM = m); };
/** costura entre dois retalhos: a estrada do deserto */
const Costura: React.FC<{ z: number; x0: number; x1: number; w?: number }> = ({ z, x0, x1, w = 0.13 }) => <Traco.Provider value={0.05}>{espalha(Math.floor((x1 - x0) / 2.5), (i) => { const x = x0 + i * 2.5, a: V3 = [x, duna(x, z) + 0.05, z], b: V3 = [x + 1.6, duna(x + 1.6, z) + 0.05, z]; return <Seg key={i} a={a} b={b} r={w} c="#ffeedd" />; })}</Traco.Provider>;
/** a costura da frente, em linha reta sobre a duna, e o coração estampado no retalho */
const CosturaR: React.FC = () => <Traco.Provider value={0.03}>{espalha(13, (i) => { const x = -8 + i * 1.5, P = (u: number): V3 => [u, duna(u, LIN(u)) + 0.04, LIN(u)]; return <Seg key={i} a={P(x)} b={P(x + 0.95)} r={0.1} c="#ffeedd" />; })}</Traco.Provider>;
const coraT = () => desenho("coracao-manta", 1, 1, 512, (g) => { const x = X(g); x.clearRect(-0.5, -0.5, 1, 1); const f = (k: number, c: string) => { x.fillStyle = c; x.beginPath(); x.moveTo(0, 0.4 * k); x.bezierCurveTo(-0.62 * k, 0, -0.42 * k, -0.52 * k, 0, -0.2 * k); x.bezierCurveTo(0.42 * k, -0.52 * k, 0.62 * k, 0, 0, 0.4 * k); x.fill(); }; f(1.06, "#fff1df"); f(0.9, "#e23b45"); x.strokeStyle = "#ffd9c4"; x.lineWidth = 0.014; x.setLineDash([0.045, 0.03]); x.beginPath(); x.moveTo(0, 0.29); x.bezierCurveTo(-0.44, 0, -0.3, -0.36, 0, -0.12); x.bezierCurveTo(0.3, -0.36, 0.44, 0, 0, 0.29); x.stroke(); });
const CoracaoDuna: React.FC<{ x: number; z: number; s: number; a: number }> = ({ x, z, s, a }) => { const g = React.useMemo(() => { const g = new THREE.PlaneGeometry(s, s, 24, 24), p = g.attributes.position; g.rotateX(-PI / 2); g.rotateY(a); for (let i = 0; i < p.count; i++) { const X = p.getX(i) + x, Z = p.getZ(i) + z; p.setXYZ(i, X, duna(X, Z) + 0.03, Z); } g.computeVertexNormals(); return g; }, [x, z, s, a]); return <mesh geometry={g} receiveShadow><meshToonMaterial map={coraT()} transparent alphaTest={0.4} /></mesh>; };
const trilha = (s: number): [number, number] => [mix(-6.4, 0.55, s), mix(-2.5, 0.35, s)];
const p171b = (c: Ctx): Saida => {
  const { t, tt } = c, para = 0.72, longe = 0.86, sombra = 1.16, v = ease("io", tt / 1.5), cam: Cam = { p: mix3([0, 1.5, 9], [0.3, 1.62, 7.2], v), l: mix3([0, 3.15, -4], [0.3, 3.3, -4], v), fov: 38, near: 0.1 };
  const s = 0.74 + 0.26 * cl(tt / para), [hx, hz] = trilha(s), an = 1 - sm(para - 0.1, para + 0.04, tt), desce = kf(tt, [[sombra, 0], [1.6, 1, "io"]]);
  const at: AT = (u) => { const q = 0.74 + 0.26 * cl(u / para), [x, z] = trilha(q), a = 1 - sm(para - 0.1, para + 0.04, u), p = seq(u, [
    [0, [F.determinado, { m1: M.olhos, h1: "aberta", np: -0.08, ny: -0.5, gx: -0.3 }]],
    [para, [F.esperanca, { np: -0.1, ny: -0.35, gy: 0.2, m0: M.quadril, h0: "punho" }], 0.12],
    [longe + 0.06, [F.murcha, { m1: M.baixo, m0: M.baixo, h0: "solta", h1: "solta", sh: -0.4, np: 0.14, ag: 0.16, mo: 0.16, mw: 0.07, gy: 0.1, tu: 0.9 }], 0.18],
    [sombra + 0.12, [F.espanto, { np: -0.42, gy: 0.9, sh: 0.1, tu: 0 }], 0.12],
    [sombra + 0.28, [F.alegre, { np: -0.46, m1: M.aceno, h1: "aberta", ag: 0.04 }], 0.12],
  ]); return { w: W(x, z, 1.12, undefined, duna(x, z) - 0.02), p: a > 0.01 ? { ...p, ...Object.fromEntries(Object.entries(anda(x * 5.2, 0.8 * a)).filter(([i]) => !/^[mh]1|^np|^ny/.test(i))) } as typeof p : p }; };
  const kA = 31.6, av = (u: number) => { const x = u - (t - tt); return { p: P0(F.desconfia, { m1: [-0.2, 0.42, 0.62], h1: "punho", np: 0.34, ny: kf(x, [[0, -0.35], [0.5, -0.3], [1.1, 0.35, "io"]]), cy: kf(x, [[0, -0.1], [1.1, 0.12, "io"]]), gy: -0.7 }), w: { pos: [-36, -26, -96], ry: 0.36, k: kA } as World }; }, sa = av(t), ja = solve(AVO, sa.p, sa.w), olhoA = naCabeca(AVO, ja, [0.15, -0.05, 0.86]), frente = Math.atan2(naCabeca(AVO, ja, [0, 0, 1])[0] - naCabeca(AVO, ja, [0, 0, 0])[0], naCabeca(AVO, ja, [0, 0, 1])[2] - naCabeca(AVO, ja, [0, 0, 0])[2]);
  const sol: V3 = [50 + 0.5 * Math.sin(t * 13), 41, -150], yB = mix(17, 6.4, desce);
  return { cam, luz: dia([hx, hz + 0.5, -1], 9, { far: 90, dir: [0.35, 0.8, 0.75], cor: "#ffe2b8", ceu: "#ffe3cf", chao: "#d98a8a" }), foco: [hx, 2.6, hz], faixa: 60, boke: 0.5, ao: 0.25, nevoa: ["#ffd9bd", 45, 260], vin: 0.12 * desce, sat: 0, nos: (<><Ceu t={t} alto="#4fa9ec" baixo="#ffe6c4" nuvens={false} />
    <mesh geometry={dunaG()} material={dunaM()} receiveShadow castShadow /><CosturaR /><CoracaoDuna x={-2.7} z={4.1} s={2.7} a={0.3} /><Costura z={-29} x0={-70} x1={70} w={0.2} />
    <mesh position={sol} scale={[17 + 0.5 * Math.sin(t * 21), 17 - 0.5 * Math.sin(t * 21), 1]}><circleGeometry args={[0.5, 48]} /><meshBasicMaterial color="#fff6cf" fog={false} /></mesh><Halo p={add3(sol, [0, 0, -14])} s={54} c="#ffd98a" op={0.7} cam={cam.p} />
    <Avo at={av} t={t} t0={t - tt} cam={cam.p} q={768} seed={4} oculos={0} /><Lupa p={olhoA} r={[0.1, frente, 0]} s={44} t={t} f={P0(F.espanto, { shk: 0, o0: 1, o1: 1, la: 0, lb: 0, gy: -0.35, gx: 0.35 * Math.sin(tt * 4) })} d={AVO.face} lado={1} zoom={0.42} />
    {espalha(13, (i) => { const u = s - 0.035 - i * 0.036; if (u < 0) return null; const [x, z] = trilha(u), l = i % 2 ? 0.1 : -0.1; return <mesh key={i} position={[x - 0.35 * l, duna(x, z + l) + 0.02, z + l]} rotation={[-PI / 2 + 0.32, 0, 1.12]} scale={[0.15, 0.24, 1]}><circleGeometry args={[0.5, 20]} /><meshBasicMaterial color="#8f1531" /></mesh>; })}
    <Tufo p={[mix(3.4, 6.6, tt / 1.6), duna(4.5, 1.2) + 0.32 + 0.2 * Math.abs(Math.sin(tt * 5)), 1.2]} giro={tt * 5} s={0.34} /><V c={c} at={at} d={HEROI} cam={cam.p} q={1024} seed={6} />
    <Poeira p={[hx - 0.3, duna(hx, hz) + 0.05, hz]} t={(tt * 1.6) % 0.6} s={0.16 * an} n={5} c="#ffb7a6" />
    {desce > 0 ? <group scale={59.6} position={[2, yB, 0]}><BoneTampa x={0} z={-0.5} y={0} incl={-0.12} /></group> : null}</>) }; };

// ---------------- 17.2a: o capitão no botão do boné ----------------
const convesT = () => desenho("conves-bone", 1, 1, 2048, (g) => { const x = X(g); x.fillStyle = "#e63b2e"; x.fillRect(-0.5, -0.5, 1, 1); x.lineWidth = 0.0016; for (let i = 0; i < 190; i++) { const u = -0.5 + i / 190; x.strokeStyle = i % 2 ? "rgba(255,150,120,0.35)" : "rgba(120,12,20,0.3)"; x.beginPath(); x.moveTo(u, -0.5); x.lineTo(u, 0.5); x.stroke(); x.beginPath(); x.moveTo(-0.5, u); x.lineTo(0.5, u); x.stroke(); } x.strokeStyle = "#a8231b"; x.lineWidth = 0.009; for (let i = 0; i < 6; i++) { const a = (i * PI) / 3 + 0.26; x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.cos(a), Math.sin(a)); x.stroke(); } }, 2048);
/** o botão do boné forrado de pano: pregas até o meio e uma volta de pesponto (u = em volta, v = do alto à beirada) */
const botaoT = () => desenho("botao-bone", 4, 1, 512, (g) => { const x = X(g); x.fillStyle = "#c62a1f"; x.fillRect(-2, -0.5, 4, 1); for (let i = 0; i < 40; i++) { const u = -2 + i * 0.1; x.fillStyle = i % 2 ? "rgba(255,132,104,0.55)" : "rgba(120,10,18,0.42)"; x.beginPath(); x.moveTo(u, -0.5); x.quadraticCurveTo(u + 0.05, -0.1, u + 0.018, 0.5); x.lineTo(u + 0.05, 0.5); x.quadraticCurveTo(u + 0.075, -0.1, u + 0.07, -0.5); x.closePath(); x.fill(); } x.strokeStyle = "#ffe0c8"; x.lineCap = "round"; x.lineWidth = 0.028; for (let i = 0; i < 34; i++) { const u = -2 + (i + 0.2) * (4 / 34); x.beginPath(); x.moveTo(u, -0.16); x.lineTo(u + 0.066, -0.16); x.stroke(); } });
/** o alto do boné do Teo visto de perto (vai em `cabeca`): pano com trama, gomos costurados, ilhoses de latão */
const Conves: React.FC = () => <group rotation={[-0.14, 0, 0]}><mesh geometry={GEO.sph} material={toonM("#ffffff", "soft", botaoT())} position={[0, 0.572, 0]} scale={[0.1212, 0.0606, 0.1212]} receiveShadow /><mesh geometry={calota(0.5)} material={toonM("#ffffff", "soft", convesT())} position={[0, 0.572, 0]} rotation={[-PI / 2, 0, 0]} scale={1.118} receiveShadow />
  <Traco.Provider value={0.0007}>{espalha(6, (i) => { const a = (i * PI) / 3 + 0.26; return espalha(9, (j) => [-1, 1].map((k) => { const r = 0.085 + j * 0.024, x = Math.cos(a) * r - Math.sin(a) * k * 0.0105, z = -(Math.sin(a) * r + Math.cos(a) * k * 0.0105); return <TM key={`${j}${k}`} geo={GEO.capo} c="#ffd9c4" p={[x, Math.sqrt(0.312 - r * r) + 0.014, z]} q={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(Math.cos(a), -r / 0.56, -Math.sin(a)).normalize())} s={[0.0058, 0.009, 0.0058]} ol={0.5} />; })); })}
    {[-1, 1].map((k) => <TM key={k} geo={GEO.torF} c="#f0b93a" p={[k * 0.03, 0.569, 0.085]} r={[-PI / 2 + 0.16, 0, 0]} s={[0.026, 0.026, 0.05]} ol={0.8} />)}</Traco.Provider></group>;
const ilhos = (k: 1 | -1): V3 => { const y = 0.569, z = 0.085, c = Math.cos(-0.14), s = Math.sin(-0.14); return [k * 0.03, y * c - z * s, y * s + z * c]; };
const TX = (tt: number) => 3.5 - 2.5 * tt, ABA = (u: number) => win(u, 0.42, 0.74, 0.1), DES = (u: number) => win(u, 0.98, 1.3, 0.1);
const teoCorre = (u: number): ReturnType<AT> => { const x = TX(u), d = DES(u), p = seq(u, [[0, [F.sorriso, { gx: 0 }]], [0.38, [F.espanto], 0.1], [0.75, [F.alegre], 0.1], [0.96, [F.espanto], 0.1], [1.3, [F.gargalha], 0.1]]); return { w: W(x, 5.2, -PI / 2, undefined, 0.1), p: { ...p, ...corre(x * 5.4, 0.62), ag: 0.12 + 0.5 * ABA(u), rol: 0.26 * d, hx: 0.12 * d, np: 0, ny: 0 } as typeof p }; };
const PlacaDesvio = () => desenho("placa-rotatoria", 1, 1, 640, (g) => { const x = X(g); x.clearRect(-0.5, -0.5, 1, 1); x.fillStyle = "#ffffff"; x.beginPath(); x.arc(0, 0, 0.5, 0, 7); x.fill(); x.fillStyle = "#2f73e0"; x.beginPath(); x.arc(0, 0, 0.455, 0, 7); x.fill(); x.strokeStyle = "#ffffff"; x.fillStyle = "#ffffff"; x.lineWidth = 0.075; for (let i = 0; i < 3; i++) { x.save(); x.rotate((i * 2 * PI) / 3 - 0.5); x.beginPath(); x.arc(0, 0, 0.345, 0, 1.45); x.stroke(); x.rotate(1.45); x.beginPath(); x.moveTo(0.345 - 0.085, -0.01); x.lineTo(0.345 + 0.085, -0.01); x.lineTo(0.33, 0.14); x.closePath(); x.fill(); x.restore(); } });
/** galho sem sombra: a dele passava escura por cima do boné por dois quadros */
const Galho: React.FC<{ a: V3; b: V3; r: number }> = ({ a, b, r }) => { const d = new THREE.Vector3(...sub3(b, a)), L = d.length(); return <TM geo={GEO.cone} c="#8a5a34" p={mix3(a, b, 0.5)} q={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())} s={[2 * r, L, 2 * r]} sh={false} />; };
const p172a = (c: Ctx): Saida => {
  const { t, tt } = c, topoEm = (u: number) => { const a = teoCorre(u), j = solve(TEO, viva(a.p, t - tt + u, 4), a.w); return { j, topo: naCabeca(TEO, j, [0, 0.594, -0.084]) }; }, { j, topo } = topoEm(tt), atras = topoEm(tt - 0.05).topo, o = sm(0, 1.3, tt), lag: V3 = [0, 0.05 * (atras[1] - topo[1]), 0.05 * (atras[2] - topo[2])];
  const cam: Cam = { p: add3(topo, [mix(-0.095, -0.08, o), 0.0105 + lag[1], mix(0.034, 0.028, o) + lag[2]]), l: add3(topo, [0.01, 0.0125, -0.002]), fov: 36, near: 0.004, roll: -0.22 * DES(tt - 0.04) };
  const heroi: AT = (u) => ({ w: { pos: add3(topoEm(u).topo, [0, -0.0003, 0]), ry: -PI / 2, k: MINI }, p: { ...seq(u, [
    [0, [F.determinado, { ...both([0.42, -0.2, 0.56], "punho"), f0: [0.16, 0, 0.1], f1: [0.16, 0, -0.12], ag: 0.12, ny: 0.2, gx: 0.1, np: -0.04, tu: 0.5 }]],
    [0.2, [F.espanto, { ny: 0.16, gy: 0.5, np: -0.12 }], 0.08],
    [0.36, [F.grito, { ...both([0.5, 0.36, 0.12], "punho"), ny: 0.2, gy: 0.2, ag: 0.42, np: 0.06, tu: 1.4 }], 0.1],
    [0.74, [F.sagaz, { ...both([0.42, -0.2, 0.56], "punho"), ag: 0.12, ny: 0.26, gx: 0, gy: 0, tu: 0.5 }], 0.12],
    [0.88, [F.grito, { m1: [0.8, 0.42, 0.1], m0: [0.2, -0.05, 0.7], ny: 0.1, gx: -0.7, ag: 0.26, tu: 1.2 }], 0.1],
    [1.3, [F.alegre, { m0: [-0.02, 0.6, 0.34], h0: "aberta", m1: M.quadril, h1: "punho", ny: 0.3, gx: 0.1, np: -0.1, ag: 0, cp: -0.1, tu: 0.4 }], 0.12],
  ]), fz: -0.34 * DES(u - 0.03) } as ReturnType<AT>["p"] });
  const ph = heroi(tt), jh = solve(HEROI, viva(ph.p, t, 2), ph.w), mao = (i: 0 | 1) => noMundo(jh, jh.wri[i]), solta = cl((tt - 1.28) / 0.1);
  const xr = TX(0.56), xp = TX(1.12), zp = 4.83, redea = (i: 0 | 1): V3 => { const b = naCabeca(TEO, j, ilhos(i ? 1 : -1)); return solta ? mix3(mao(i), add3(b, [-0.012, 0.004, 0]), solta) : mao(i); };
  return { cam, luz: <Luz7 alvo={topo} r={0.4} hora="manha" dir={[-0.6, 0.75, 0.55]} />, foco: add3(topo, [0, 0.013, 0]), faixa: 0.09, boke: 1.5, ao: 0.008, nos: (<><Rua7 t={t} hora="manha" filas={2} nuvens={false} /><NuvemFofa p={[234, 47, 9]} s={11} n={0.83} /><NuvemFofa p={[292, 40, 62]} s={13} n={0.83} /><NuvemFofa p={[290, 95, -50]} s={12} n={0.83} />
    <V c={c} at={teoCorre} d={TEO} cam={cam.p} q={256} seed={4} semMola ol={0.12} cabeca={<Conves />} />
    <Traco.Provider value={0.00018}>{([1, 0] as const).map((i) => { const a = naCabeca(TEO, j, ilhos(i ? 1 : -1)), b = redea(i); return <Fio key={i} a={a} b={add3(b, sub3(b, a), 1 / 16)} tenso={0.8 + 0.12 * Math.max(win(tt, 0.3, 0.72, 0.07), i ? win(tt, 0.86, 1.26, 0.07) : 0)} r={0.0008} r1={0.0008} />; })}</Traco.Provider>
    <V c={c} at={heroi} d={HEROI} cam={cam.p} q={1024} seed={2} semMola />
    <Traco.Provider value={0.006}><Galho a={[xr + 0.3, 2.05, 3.7]} b={[xr, 1.76, 5.6]} r={0.05} /><Galho a={[xr + 0.12, 1.9, 4.7]} b={[xr - 0.12, 1.7, 5.15]} r={0.022} /><Galho a={[xr + 0.1, 1.88, 4.6]} b={[xr, 2.0, 5.6]} r={0.022} />{[[1.76, 5.6], [1.79, 5.44], [1.995, 5.58], [1.7, 5.15]].map(([y, z], i) => <TM key={i} geo={GEO.sph} c={["#58b947", "#3fa24c"][i % 2]} p={[xr - (i === 3 ? 0.12 : 0.02 * i), y, z]} r={[0.5 - i, 0.4 * i, 0.5]} s={[0.12, 0.04, 0.17]} sh={false} />)}{espalha(20, (i) => <TM key={i} geo={GEO.sph} c={["#58b947", "#6fcf57", "#3fa24c"][i % 3]} p={[xr + 0.24 * (rnd(i) - 0.5), 1.77 + 0.16 * (rnd(i * 3) - 0.5) + 0.012 * (20 - i), 5.56 - i * 0.07]} r={[rnd(i) * 3, i, 0.5]} s={[0.16, 0.035, 0.09]} sh={false} />)}
      <Seg a={[xp, 0, zp - 0.38]} b={[xp, 2.15, zp - 0.38]} r={0.028} c="#d9dcea" /><TM geo={GEO.cyl} c="#c7cbe0" p={[xp, 1.74, zp]} r={[0, 0, PI / 2]} s={[0.6, 0.03, 0.6]} /><mesh position={[xp - 0.017, 1.74, zp]} rotation={[0, -PI / 2, 0]} material={toonM("#ffffff", "skin", PlacaDesvio())}><circleGeometry args={[0.285, 40]} /></mesh><Seg a={[xp, 1.74, zp - 0.28]} b={[xp, 1.74, zp - 0.38]} r={0.02} c="#d9dcea" /></Traco.Provider></>) }; };

// ---------------- 17.2b: a escola em festa, «toc» ----------------
const TEOM: Def = { ...TEO, id: "teo-mao", hand: 0.01 }, NAPALMA = new THREE.Vector3(0, 0.55, -0.165).multiplyScalar(0.123);
const p172b = (c: Ctx): Saida => {
  const { t, tt } = c, pula = 0.18, pousa = 0.44, vira = 0.52, toc = 0.86, v = ease("io", cl((tt - 0.22) / 0.6)), cam: Cam = { p: mix3([2.6, 1.0, 4.4], [0.74, 1.105, 0.7], v), l: mix3([-0.3, 2.3, 0.3], [0.02, 1.214, 0.52], v), fov: mix(54, 53, v), near: 0.02 };
  const teo: AT = (u) => ({ w: { ...W(0, kf(u, [[0, 1.05], [0.18, 0.84, "out"], [vira, 0.8], [toc, 0.5, "in"], [toc + 0.12, 0.58, "out"]]), kf(u, [[0, 0.75], [vira - 0.02, 0.85], [toc - 0.06, PI - 0.32, "io"]]), undefined, 0), w0: [[0.529, 1.0615 + 0.008 * Math.exp(-Math.max(0, u - toc) * 9) * Math.sin(Math.max(0, u - toc) * 40), 0.662], sm(vira, toc - 0.1, u)] }, p: { ...seq(u, [
    [0, [F.alegre, { m0: [0.75, 0.5, 0.3], h0: "aberta", m1: [0.5, -0.2, 0.4], h1: "aberta", ny: -0.1, gy: 0.4 }]],
    [pousa - 0.1, [F.alegre, { m0: [0.98, 0.16, 0.1], h0: "aberta", m1: M.baixo, ny: -0.6, gx: -0.6, gy: -0.3, np: 0.04 }], 0.12],
    [vira, [F.gargalha, { ny: -0.8, np: 0, cp: 0.05 }], 0.14],
    [toc, [F.espanto, { ny: -0.62, np: 0.16, o0: 0.05, o1: 0.05, mw: 0.12, mo: 0.2, sq: -0.08, sh: 0.4 }], 0.06],
    [toc + 0.14, [F.dor, { m1: [-0.3, 0.62, 0.5], h1: "aberta", ny: -0.72, np: -0.06, nr: -0.14, sq: 0, sh: 0.1, tears: 0.3 }], 0.12],
  ]), ag: 0.05 + 0.1 * Math.abs(Math.sin(u * 14)) * (win(u, -1, 0.18) + win(u, vira + 0.06, toc)) } as ReturnType<AT>["p"] });
  const ACENA: V3 = [-0.45, 0, -0.9], palmaEm = (u: number) => { const a = teo(u), j = solve(TEOM, a.p, a.w), W = noMundo(j, j.wri[0]), deita = sm(pousa - 0.18, pousa - 0.04, u), q = qMao(sub3(W, noMundo(j, j.elb[0])), ACENA).slerp(qMao([0.55, 0, 0.83], [0, -1, 0]), deita), v3 = NAPALMA.clone().applyQuaternion(q); return { j, W, q, deita, botao: naCabeca(TEOM, j, [0, 0.594, -0.084]), palma: add3(W, [v3.x, v3.y, v3.z]) }; };
  const { palma, j: jt, W: P0m, q: q0, deita } = palmaEm(tt), P1m = noMundo(jt, jt.wri[1]), q1 = qMao(sub3(P1m, noMundo(jt, jt.elb[1])), mix3(ACENA, nrm3(sub3(P1m, noMundo(jt, jt.head))), sm(toc, toc + 0.14, tt))), arco = (x: number): V3 => { const q = cl((x - pula) / (pousa - pula)), { botao: b, palma: a } = palmaEm(x); return add3(mix3(b, a, q), [0, 0.5 * q * (1 - q), 0]); };
  const cap: AT = (x) => ({ w: { pos: arco(x), ry: mix(0.6, 1.5, v), k: MINI }, p: seq(x, [
    [0, [F.alegre, { ag: 0.5, ...both(M.tras) }]], [pula, [F.gargalha, { ag: 0, ...both(M.aviao), f0: [0.2, 0.2, 0.3], f1: [0.2, 0.05, -0.3] }], 0.08],
    [pousa, [F.sorriso, { ag: 0.4, ...both(M.aviao) }], 0.08], [vira, [F.sagaz, { ag: 0, m1: M.aceno, h1: "aberta", m0: M.quadril, h0: "punho", ny: 0.3 }], 0.12],
    [toc - 0.05, [F.espanto, { ny: 0.75, gx: 0.6, m1: [0.5, 0.1, 0.5] }], 0.08], [toc + 0.08, [F.dor, { ny: 0.35, nr: 0.16, sh: 0.7, ...both([0.12, 0.72, 0.2], "aberta"), ag: 0.24 }], 0.1],
  ]) });
  return { cam, luz: dia([0.2, 1.2, 0.6], 1.6, { far: 60, dir: [0.75, 0.8, 0.62] }), foco: tt < 0.4 ? [0, 1.4, 0.9] : palma, faixa: mix(6, 1.1, v), boke: 0.9, ao: 0.04, tremor: tremor(tt, [[toc, 0.012]]), nos: (<><Rua c={c} h={7} m={24} portao={1} nova={1} treme={0.022 * Math.exp(-Math.max(0, tt - toc) * 11) * Math.sin(Math.max(0, tt - toc) * 44)} /><Enfeite t={t} cam={cam.p} />
    <Confete c={[-0.4, 2.4, 1.4]} s={[5, 3.4, 3]} t={t} n={44} k={0.06} /><V c={c} at={teo} d={TEOM} cam={cam.p} q={1024} seed={7} vida={0} semMola /><MaoGigante pose={mixMao(MAO.aberta, MAO.plataforma, deita)} p={P0m} q={q0} s={0.123} semManga semUnha /><MaoGigante pose={MAO.aberta} lado={-1} p={P1m} q={q1} s={0.123} semManga semUnha /><V c={c} at={cap} d={HEROI} cam={cam.p} q={768} seed={3} semMola />
    <Estalo p={[0, 1.36, PORTAO.z + 0.09]} t={tt - toc} s={0.5} cam={cam.p} dur={0.26} tras />
    {tt > pula && tt < pousa + 0.12 ? espalha(9, (i) => { const x = tt - 0.02 - i * 0.022, k = 1 - sm(pousa, pousa + 0.12, tt); return x > pula && x < pousa ? <mesh key={i} geometry={GEO.sphL} position={add3(arco(x), [0, 0.008, 0])} scale={0.026 * k * (1 - i / 10)}><meshBasicMaterial color="#ffffff" /></mesh> : null; }) : null}</>) }; };

// ---------------- 17.3: o dedo-trampolim e o furinho ----------------
const F0 = FURO as V3, noF = (x: number, y: number, z: number): V3 => [F0[0] + x, F0[1] + y, F0[2] + z];
const ParedePerto = () => <mesh material={toonM("#ffffff", "soft", paredeT())} position={noF(0, 0, 0.0004)} receiveShadow><planeGeometry args={[0.56, 0.36]} /></mesh>;
/** chapa de latão do furinho, para a câmera a 4 cm: escovada em roda, sol gravado, quatro parafusos, riscos de quem tentou antes */
const latao = () => desenho("latao17", 0.072, 0.072, 28000, (g0) => { const g = g0 as unknown as CanvasRenderingContext2D, T2 = PI * 2, f = g.createConicGradient(-0.5, 0, 0), aro = (r: number, w: number) => { g.strokeStyle = "#96590f"; g.lineWidth = w; g.beginPath(); g.arc(0, 0, r, 0, T2); g.stroke(); g.strokeStyle = "rgba(255,243,200,0.75)"; g.lineWidth = w * 0.5; g.beginPath(); g.arc(0, 0, r + w * 0.8, 0, T2); g.stroke(); };
  ([[0, "#dc9a2c"], [0.12, "#ffd878"], [0.25, "#dc9a2c"], [0.4, "#c98521"], [0.55, "#e9b044"], [0.64, "#ffe190"], [0.76, "#dfa033"], [1, "#dc9a2c"]] as [number, string][]).forEach(([u, c]) => f.addColorStop(u, c)); g.fillStyle = f; g.fillRect(-0.036, -0.036, 0.072, 0.072); g.lineCap = "round";
  for (let i = 0; i < 110; i++) { const r = 0.0085 + 0.027 * rnd(i), a = rnd(i * 3) * T2; g.strokeStyle = i % 2 ? "rgba(255,243,200,0.4)" : "rgba(140,80,10,0.24)"; g.lineWidth = 0.00008 + 0.00012 * rnd(i * 7); g.beginPath(); g.arc(0, 0, r, a, a + 0.15 + 0.6 * rnd(i * 5)); g.stroke(); }
  aro(0.0114, 0.0004); aro(0.0224, 0.0002); aro(0.0322, 0.0005);
  for (let i = 0; i < 24; i++) { g.save(); g.rotate((i / 24) * T2); g.fillStyle = "#a96716"; g.beginPath(); g.ellipse(0.0168, 0, i % 2 ? 0.0018 : 0.0036, i % 2 ? 0.0005 : 0.0008, 0, 0, T2); g.fill(); g.restore(); }
  for (let i = 0; i < 4; i++) { g.save(); g.rotate((i / 4) * T2 + 0.5); g.translate(0.0272, 0); g.fillStyle = "#fbd884"; g.strokeStyle = "#7c4a10"; g.lineWidth = 0.0004; g.beginPath(); g.arc(0, 0, 0.0024, 0, T2); g.fill(); g.stroke(); g.rotate(i * 1.3); g.lineWidth = 0.0006; g.beginPath(); g.moveTo(-0.0015, 0); g.lineTo(0.0015, 0); g.stroke(); g.restore(); }
  for (let i = 0; i < 16; i++) { const a = rnd(i * 13) * T2, r = 0.0088 + 0.002 * rnd(i * 17); g.strokeStyle = i % 3 ? "rgba(255,248,220,0.85)" : "rgba(110,60,8,0.6)"; g.lineWidth = 0.00016; g.beginPath(); g.moveTo(r * Math.cos(a), r * Math.sin(a)); g.lineTo((r + 0.0026) * Math.cos(a + 0.12), (r + 0.0026) * Math.sin(a + 0.12)); g.stroke(); } });
const Latao = () => <mesh material={toonM("#ffffff", "soft", latao())} position={noF(0, 0, 0.0024)} receiveShadow><ringGeometry args={[FURO_R, 0.036, 64]} /></mesh>;
const p173a = (c: Ctx): Saida => {
  const { tt } = c, salta = 0.36, entra = 0.62, v = ease("io", tt / 0.82), cam: Cam = { p: mix3(noF(0.19, 0.05, 0.17), noF(0.1, 0.022, 0.085), v), l: mix3(noF(0.0, 0.004, 0.055), noF(0.002, 0.003, 0.012), v), fov: 38, near: 0.004 };
  const dobra = 0.012 * win(tt, salta - 0.1, salta, 0.05) - 0.006 * Math.exp(-Math.max(0, tt - salta) * 7) * Math.sin(Math.max(0, tt - salta) * 55) * (tt > salta ? 1 : 0), ponta = noF(0.012, -0.02 - dobra, 0.052);
  const q = qMao([-0.16, 0.05 - 2.2 * dobra, -1], [0.05, 1, 0.1]), topoD = 0.0205;
  const at: AT = (u) => { const r = cl(u / salta), h = cl((u - salta) / (entra - salta)), ini = noF(0.028, -0.02 + topoD, 0.135), fimR = noF(0.013, -0.02 - (u < salta ? 0.012 * win(u, salta - 0.1, salta, 0.05) : 0) + topoD, 0.056), alvo = noF(0, -0.0052, 0.028 - 0.03 * sm(0.75, 1, h)); const pos = u < salta ? mix3(ini, fimR, r) : add3(mix3(fimR, alvo, h), [0, 0.09 * h * (1 - h), 0]);
    return { w: { pos, ry: PI - 0.16, k: MINI }, p: u < salta - 0.06 ? P0(F.determinado, corre(r * 11, 0.9), { ny: 0.5 }) : seq(u, [
      [0, [F.determinado, { ag: 0.7, ...both(M.tras), ny: 0.5 }]],
      [salta, [F.grito, { ag: 0, ...both(M.alto), sq: 0.12, f0: [0.04, -0.05, -0.2], f1: [0.04, -0.05, -0.1], ny: 0.4 }], 0.06],
      [salta + 0.09, [F.gargalha, { fx: PI / 2 + 0.3, ...both([0.04, 0.98, 0.06]), sq: 0.08, np: -0.4, ny: 0.2 }], 0.14],
      [entra - 0.04, [{ fx: PI / 2, np: 0 }], 0.06],
    ]) }; };
  return { cam, luz: dia(noF(0, 0, 0.05), 0.16, { far: 4, dir: [0.85, 0.12, 0.66] }), foco: noF(0.004, 0, 0.03), faixa: 0.09, boke: 1.6, ao: 0.008, nos: (<><Rua c={c} h={6} m={34} /><ParedePerto /><Latao /><V c={c} at={at} d={HEROI} cam={cam.p} q={1024} seed={2} semMola />
    <MaoGigante pose={mixMao(MAO.aponta, MAO.aberta, 0.06)} h={0.028} ol={0.6} s={0.123} q={q} ancora={{ dedo: 0, em: ponta }} manga={TEO.top} punho={TEO.topD} braco={[0.12, -0.35, 0.5]} />
    <Poeira p={noF(0.012, 0.002, 0.056)} t={tt - salta} s={0.006} n={8} dur={0.3} /></>) }; };

// pernas compridas: só elas aparecem, e as dele (4 mm) sumiam num furo de 16 mm
const PERNUDO: Def = { ...HEROI, leg: HEROI.leg * 2 }, KP = 0.0115;
const p173b = (c: Ctx): Saida => {
  const { t, tt } = c, mergulha = 0.28, chega = 0.72, para = 1.06, dedo = 1.24, ploc = 1.46;
  const v = kf(tt, [[mergulha, 0], [chega, 1, "io"]]), e = Math.pow(0.055, v), cam: Cam = { p: noF(0.04 + 0.2526 * (e - 0.055), 0.01 + 0.5021 * (e - 0.055), 0.0315 + 1.8328 * (e - 0.055)), l: noF(-0.0455 * (e - 0.055), -0.0012 + 0.44 * (e - 0.055), 0.0098), fov: 36 - 3 * v, near: 0.004 };
  // quadril a 7,5 mm da parede; o dedo encosta nas solas, as pernas dobram, «ploc»
  const entra = kf(tt, [[dedo + 0.04, 0], [ploc - 0.06, 0.0018, "out"], [ploc + 0.05, 0.03, "in"]]), qz = 0.0075 - entra, dz = kf(tt, [[dedo - 0.24, 0.07], [dedo, 0.0214, "io"], [ploc - 0.06, 0.0166, "io"], [ploc + 0.04, 0.0045, "in"], [ploc + 0.18, 0.0045], [1.9, 0.05, "io"]]);
  const chuta = 1 - sm(para - 0.1, para - 0.02, tt), mole = sm(para - 0.06, para + 0.05, tt) * (1 - sm(dedo - 0.06, dedo + 0.01, tt)), s = Math.sin(tt * 26);
  const pe = (i: number): V3 => { const f = tt * 26 + i * PI, a = 0.62 * chuta * Math.sin(f) - (1.12 + 0.07 * Math.sin(tt * 19 + i)) * mole, L = 0.0101 * (1 - 0.2 * chuta * (0.5 + 0.5 * Math.cos(f))); return noF((i ? -1 : 1) * 0.0029, -0.0004 + L * Math.sin(a), Math.min(qz + L * Math.cos(a), dz - 0.0019)); };
  const at: AT = () => ({ w: { pos: noF(0, -0.0119, qz), ry: PI, k: KP, wf0: [pe(0), 1], wf1: [pe(1), 1] }, p: P0({ fx: PI / 2, ...both([0.04, 0.98, 0.06]), p0: 0.5 * chuta, p1: 0.5 * chuta }) });
  const pt: V3 = noF(0.0004, -0.0006, dz), brilho = sm(ploc + 0.06, ploc + 0.3, tt), some = tt > ploc + 0.06;
  return { cam, luz: dia(noF(0, 0.02, 0.02), mix(0.5, 0.05, v), { far: 5, dir: [0.85, 0.06, 0.75] }), foco: v < 0.5 ? noF(-0.1, 0.45, 0.2) : noF(0, 0, 0.01), faixa: mix(1.4, 0.05, v), boke: 1.4, ao: 0.01, tremor: tremor(tt, [[ploc, 0.006]]), nos: (<><Rua c={c} h={6} m={34} /><ParedePerto /><Latao />
    <Pombo p={[-0.14, 6.27, 0.8]} ry={0.25} rx={0.42} s={0.8} t={t} cab={[0.2, 0.85, tt < 0.2 ? 0.1 : -0.35]} palp={0.15} penacho={0.2} seed={3} />
    <Traco.Provider value={0.00016}><TM geo={GEO.torF} c="#ffd76a" p={noF(0, 0, 0.0028)} s={[0.0188, 0.0188, 0.024]} />{some ? null : <><TM geo={GEO.sph} c={HEROI.top} p={noF(0, -0.0002, 0.0026 - 0.4 * Math.min(entra, 0.003))} s={[0.0172 + 0.0005 * s * chuta, 0.0166 - 0.0004 * s * chuta, 0.0082]} /><TM geo={GEO.torF} c={HEROI.topD} p={noF(0, -0.0002, 0.0058 - Math.min(entra, 0.004))} s={[0.0112, 0.0104, 0.016]} /><TM geo={GEO.sph} c={HEROI.legs} p={noF(0, -0.0002, qz - 0.0004)} s={[0.0102, 0.0092, 0.0082]} /></>}</Traco.Provider>
    {some ? <mesh position={noF(0, 0, 0.0034)} scale={FURO_R * 1.02}><circleGeometry args={[1, 40]} /><meshBasicMaterial color={new THREE.Color("#140f26").lerp(new THREE.Color("#ffd35a"), brilho)} /></mesh> : <V c={c} at={at} d={PERNUDO} cam={cam.p} q={256} seed={2} vida={0} semMola />}
    {brilho > 0.02 ? <Halo p={noF(0, 0, 0.006)} s={0.05} c="#ffcf5a" op={0.8 * brilho} cam={cam.p} /> : null}
    {tt > dedo - 0.26 ? <MaoGigante pose={MAO.aponta} h={0.028} ol={0.5} s={0.123} q={qMao([-0.1, 0.12, -1], [0.1, 1, 0.12])} ancora={{ dedo: 0, em: pt }} manga={TEO.top} punho={TEO.topD} braco={[0.12, -0.35, 0.5]} /> : null}
    <Poeira p={noF(0, 0, 0.007)} t={tt - ploc} s={0.005} n={10} dur={0.32} dir={[0, 0, 0.012]} /></>) }; };

// ---------------- 17.6a: o ouvido no relógio, a praça dançando lá embaixo ----------------
const LIVRE = (x: number, z: number) => Math.hypot(x + 0.35, z - 2.3) > 1.1 && Math.hypot(x + 3.2, z - 26) > 1.6;
const PERTO = grade(-8, 1, 3.4, 11, 1.35, LIVRE), LONGE = grade(-14, 4, 12, 30, 1.2, LIVRE, 200);
const p176a = (c: Ctx): Saida => {
  const { t, tt } = c, cam: Cam = { p: [1.7 - 0.05 * tt, 7.0, 1.35 + 0.04 * tt], l: [-0.9, 5.0, 2.0], fov: 48 }, bate = 0.5 + 0.5 * Math.sin(t * PI * 2 * 1.05);
  const at: AT = (u) => ({ w: { ...W(-0.36, 1.33, PI / 2 - 0.12, undefined, 4.5), wf0: [[-0.28, 4.57, 1.31], 1], wf1: [[-0.46, 4.57, 1.28], 1], w1: [[0.1, 6.1, 0.92], 1] }, p: { ...seq(u, [
    [0, [F.fofo, { o0: 0.02, o1: 0.02, fe: -1, np: 0.02, nr: 0.3, ny: 0.05, mc: 0.2, m0: M.quadril, m1: M.alto, h0: "punho", h1: "aberta", rol: 0.05 }]],
    [0.5, [{ b0: 0.5, b1: 0.5, mc: 0.7, blush: 0.4 }], 0.16],
    [0.95, [{ o0: 0.8, o1: 0.14, gx: 0.5, gy: 0.3, mc: 1, b0: 0.7 }], 0.14],
  ]), y: 0.012 * bate } });
  return { cam, luz: dia([-0.5, 5.4, 1.2], 2.6, { far: 60, dir: [0.7, 0.9, 0.62] }), foco: [-0.3, 5.9, 0.9], faixa: 5, boke: 0.9, ao: 0.2, nos: (<><Rua c={c} h={7} m={9} /><EscadaL a={[-0.35, 0, 2.6]} b={[-0.35, 5.92, 0.9]} /><Seg a={[-0.63, 4.5, 1.3]} b={[-0.07, 4.5, 1.3]} r={0.03} c="#e0a05a" /><Tiques p={[-0.05, 6.32, 1.06]} r={0.16 + 0.05 * bate} u={(t * 1.05) % 1} n={5} c="#ffffff" ry={PI / 2} /><Enfeite t={t} cam={cam.p} portao={false} faixa={false} baloes={false} />
    <Povo t={t} cam={cam.p} g={PERTO} modo="galope" olha={[-3, 22]} q={160} /><PovoLonge t={t} g={LONGE} olha={[-3, 40]} /><Confete c={[-3.5, 3.4, 7]} s={[10, 6, 9]} t={t} n={70} k={0.11} />
    <Gil c={c} at={at} cam={cam.p} q={1024} seed={5} cab={{ tufos: [0.55 + 0.12 * bate, 0.35], sobe: 0.2 * sm(0.5, 0.7, tt) }} /></>) }; };

export const CENA17A: Plano[] = [{ id: "17.1a", t0: 580.62, f: p171a }, { id: "17.1b", t0: 582.2, f: p171b }, { id: "17.2a", t0: 583.79, f: p172a }, { id: "17.2b", t0: 585.37, f: p172b }, { id: "17.3a", t0: 586.68, f: p173a }, { id: "17.3b", t0: 587.5, f: p173b }, { id: "17.6a", t0: 595.82, f: p176a }];
