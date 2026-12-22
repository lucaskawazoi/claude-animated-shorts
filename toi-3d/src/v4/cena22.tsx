// CENA 22 · o número do meio (736,19–771,92 s). Direção: ep1/v4/direcao-cenas-05-31.md. Parte A: o quarto e a rua (22.1 a 22.8).
import React from "react";
import * as THREE from "three";
import { Cam, Ctx, Plano, Saida, Vivo } from "./palco";
import { F, M, P, Pose, PoseP, World, naCabeca, seq, solve } from "./cena-util";
import { HEROI, TURMA } from "./elenco";
import { PI, V3, add3, cl, ease, kf, kick, mix, mix3, rnd, sm, win } from "./num";
import { GEO, Seg, TM, Traco, desenho, toonM } from "./malha";
import { Poeira, tremor } from "./efeitos";
import { Sol } from "./luz";
import { Cx } from "./mundo";
import { Despertador, Halo, casa, emis, noRelogio } from "./coisas";
import { Janela, LuzQuarto, ParedeVao, QH, Quarto } from "./quarto";
import { CK, COLO, CY, CZ, RB, RRY, Rachas, SB } from "./cena4";
import { Sombra } from "./cena3";
import { At, both, mundo } from "./util-l2";
import { Gente } from "./coisas-l2";
import { Esquina } from "./lugar-esquina";
import { CapaceteObra, DaFila, GuardaChuva, Quem, VIZINHO } from "./gente-fila";
import { Batente } from "./lugar-cozinha";
import { txt } from "../paint";

// ---------------- açúcar da festa no cabelo ----------------
const GRAOS = Array.from({ length: 26 }, (_, i): V3 => { const a = rnd(i * 3.1 + 2) * PI * 2, e = 0.62 + 0.86 * rnd(i * 7.3 + 1), r = 0.575; return [Math.cos(a) * Math.cos(e) * r, Math.sin(e) * r + 0.02, Math.sin(a) * Math.cos(e) * r * 0.95]; });
const CUBO = new THREE.BoxGeometry(1, 1, 1);
const verdeDe = (b: number) => `#${new THREE.Color("#ffffff").lerp(new THREE.Color("#7dffb0"), Math.round(cl(b) * 8) / 8).getHexString()}`;
/** grãos e um torrão presos no cabelo dele (vai em `cabeca`); `brilho` = verde do relógio */
export const Acucar: React.FC<{ torrao?: boolean; brilho?: number }> = ({ torrao = true, brilho = 0 }) => (<>{GRAOS.map((p, i) => <mesh key={i} geometry={CUBO} material={brilho > 0.05 ? emis(verdeDe(brilho)) : toonM("#ffffff", "skin")} position={p} rotation={[i, i * 2, i * 3]} scale={0.026 + 0.016 * rnd(i * 5)} />)}{torrao ? <Cx s={[0.14, 0.12, 0.13]} p={[-0.2, 0.52, 0.24]} r={[0.35, 0.5, 0.25]} c={brilho > 0.05 ? verdeDe(brilho) : "#ffffff"} rd={0.02} mk="skin" ol={0.8} /> : null}</>);

// ---------------- na cama, com o relógio no colo ----------------
const CS = 0.155, CR: V3 = [-0.32, 0.06, 0];
const SENTADO: PoseP = { ag: 0.92, cp: 0.1, f0: [0.62, 0.05, 0.62], f1: [0.62, 0.05, 0.62], m0: [-0.05, -0.35, 0.72], m1: [-0.05, -0.35, 0.72], h0: "aberta", h1: "aberta" };
const lado = (k: number): V3 => [COLO[0] + k * 0.2, COLO[1] + 0.19, COLO[2] - 0.02];
const BOTAO: V3 = [COLO[0] + 0.01, COLO[1] + 0.385, COLO[2] - 0.125];
const naCama = (o: Partial<World> = {}): World => ({ pos: [-0.9, CY - 0.04, CZ - 0.06], ry: 0.04, k: 0.58, ...o });
/** 1,38 m no mostrador: um risco sozinho entre dois bonequinhos */
export const C138 = 3.35;
const RT = 0.6;
/** o risquinho verde do mostrador, no mesmo lugar e com a mesma cor da linha do batente */
const Risquinho: React.FC<{ b?: number }> = ({ b = 0 }) => { const a = casa(C138); return (<group position={COLO} rotation={new THREE.Euler(CR[0], CR[1], CR[2], "YXZ")} scale={CS}><group position={[Math.sin(a) * RT, 1.28 + Math.cos(a) * RT, 0.532]} rotation={[0, 0, -a]}><mesh geometry={GEO.capo} material={toonM("#0f8f7d", "skin", undefined, { em: "#0f8f7d", ei: 0.25 + 0.5 * Math.round(b * 5) / 5 })} rotation={[0, 0, PI / 2]} scale={[0.0085, 0.05, 0.004]} /></group></group>); };
/** onde o risquinho está no mundo */
const PT138 = (() => { const a = casa(C138), v = new THREE.Vector3(Math.sin(a) * RT, 1.28 + Math.cos(a) * RT, 0.532).multiplyScalar(CS).applyEuler(new THREE.Euler(CR[0], CR[1], CR[2], "YXZ")); return add3(COLO, [v.x, v.y, v.z]); })();
const NDIAL = (() => { const v = new THREE.Vector3(0, 0, 1).applyEuler(new THREE.Euler(CR[0], CR[1], CR[2], "YXZ")); return [v.x, v.y, v.z] as V3; })();

// ---------------- 22.1 · ele já estava acordado ----------------
const p221 = (c: Ctx): Saida => {
  const { t, tt } = c, toca = 2.93, para = 3.13, trim = 3.36, v = ease("io", (tt - 0.34) / 1.3), dedo = (u: number) => kf(u, [[1.86, 0.3], [2.2, 0.13], [para - 0.1, 0.13], [para, 0.0, "in"], [para + 0.2, 0.0], [para + 0.42, 0.09, "sm"]]);
  const cam: Cam = { p: mix3([-0.72, 1.32, -0.34], [0.3 - 0.04 * sm(1.7, 3.6, tt), 1.3, 0.42], v), l: mix3([-0.72, 2.5, -0.62], [-0.86, 1.0, -0.98], v), fov: mix(54, 39, v), roll: 0.05 * (1 - v) };
  const at: At = (u) => ({ p: seq(u, [[0, [F.tedio, SENTADO, { bags: 0.8, o0: 0.66, o1: 0.66, np: 0.2, gy: -0.8 }]], [1.5, { o0: 0, o1: 0 }, 0.08], [1.66, { o0: 0.66, o1: 0.66 }, 0.1], [1.9, { m1: [0.2, 0.42, 0.62], h1: "aponta", np: 0.12, sh: 0.3 }, 0.22], [2.4, { sh: 0.05, mc: -0.3 }, 0.2], [toca, { o0: 0.85, o1: 0.85, b0: 0.35, b1: 0.35 }, 0.06], [para, { np: 0.24, o0: 0.6, o1: 0.6 }, 0.07], [trim, [F.desconfia, { bags: 0.8, np: 0.14, nr: 0.16, gy: -0.8 }], 0.1]]), w: naCama({ ry: 0.3, w0: [lado(-1), 1], w1: [mix3(lado(1), add3(BOTAO, [0.1, 0.07 + dedo(u), 0.12]), sm(1.86, 2.1, u)), 1] }) });
  const bate = win(tt, toca, para + 0.02, 0.02) + 0.45 * win(tt, trim, trim + 0.17, 0.03), ap = tt > para - 0.03 && tt < para + 0.3 ? 1 : 0;
  return { cam, luz: <LuzQuarto hora="aurora" alvo={[-0.9, 0.95, -0.9]} r={1.7} />, foco: v < 0.5 ? [-0.72, QH, -0.86] : [-0.9, 0.98, -0.72], faixa: 0.8, boke: 1.7, vin: 0.42, tremor: tremor(tt, [[toca, 0.012]]),
    nos: (<><Quarto t={t} hora="aurora" amassa={0.3} criado={false} semLuminaria teto={<Rachas u={1} p={[-0.72, -0.86]} marca />} /><Vivo d={{ ...HEROI, arm: 0.9 }} at={at} t={tt} t0={0} cam={cam.p} q={1152} seed={2} cabeca={<Acucar />} /><Despertador p={COLO} r={[CR[0], CR[1], 0.05 * bate * Math.sin(t * 62)]} s={CS} t={t} ponteiro={casa(3)} brilho={0.3} toca={bate} aperta={ap} cam={cam.p} /></>) };
};
// ---------------- 22.2 · a chave, devagar ----------------
const GIRO22 = (u: number) => kf(u, [[0.16, 0], [0.5, 0.6, "io"], [0.64, 0.6], [1.0, 1.22, "io"], [1.12, 1.22], [1.5, 1.85, "io"]]);
const asa22 = (g: number): V3 => noRelogio(RB, RRY, SB, [Math.cos(-g) * 0.62 * CK, Math.sin(-g) * 0.62 * CK, -0.5 - 0.4 * CK]);
const p222 = (c: Ctx): Saida => {
  const { t, tt } = c, g = GIRO22(tt), b = sm(0.5, 1.4, tt) * (0.9 + 0.1 * Math.sin(t * 9)), v = ease("io", (tt - 0.15) / 1.3), cam: Cam = { p: mix3([-1.08, 0.9, 0.06], [-0.98, 1.1, 0.62], v), l: mix3([-0.86, 0.79, -0.6], [-0.86, 0.95, -0.8], v), fov: mix(33, 39, v) };
  const at: At = (u) => ({ p: seq(u, [[0, [F.neutro, { ag: 0.9, cp: 0.12, np: 0.16, ny: 0.15, gx: 0.4, gy: -0.9, bags: 0.7, o0: 0.8, o1: 0.8, mc: -0.1, mw: 0.42, f0: [0.55, 0.1, 0.6], f1: [0.55, 0.1, 0.6], h0: "aberta", h1: "punho" }]], [0.7, { o0: 1.12, o1: 1.12, mo: 0.24, mr: 0.8, b0: 0.45, b1: 0.45, np: 0.12 }, 0.2], [1.24, [F.determinado, { bags: 0.7, mo: 0, mc: -0.05, mw: 0.42, la: 0.35, o0: 0.84, o1: 0.84, gx: 0.4, gy: -0.8, np: 0.08 }], 0.22, "sm"]]), w: { pos: [RB[0] - 0.12, CY - 0.1, CZ - 0.1], ry: 0.18, k: 0.58, w0: [noRelogio(RB, RRY, SB, [0.86, 0.95, -0.1]), 1], w1: [asa22(GIRO22(u)), 1] } });
  return { cam, luz: <><LuzQuarto hora="aurora" para="noite" q={0.7 * cl(b)} alvo={[-0.9, 0.9, -0.8]} r={1.4} k={mix(1, 0.7, cl(b))} /><pointLight position={[-0.78, 1.02, -0.46]} color="#4dffa0" intensity={0.17 * b} distance={1.6} decay={1.5} /></>, foco: v < 0.45 ? RB : [-0.86, 0.95, -0.6], faixa: 0.7, boke: 1.9, vin: 0.36 + 0.24 * b,
    nos: (<><Quarto t={t} hora="aurora" amassa={0.3} criado={false} /><Vivo d={HEROI} at={at} t={tt} t0={0} cam={cam.p} q={1280} seed={1} cabeca={<Acucar brilho={b} />} /><Despertador p={RB} r={[0, RRY, 0]} s={SB} t={t} chave={-g} chaveB={b} chaveK={CK} cam={cam.p} />{b > 0.02 ? <pointLight position={noRelogio(RB, RRY, SB, [0, 0.5, -1.7])} color="#5dffa8" intensity={0.34 * b} distance={1.3} decay={1.6} /> : null}
      {Array.from({ length: 16 }, (_, i) => { const u = (t * 0.2 + rnd(i)) % 1; return <mesh key={i} geometry={GEO.sphL} material={emis("#c8ffd9")} position={[RB[0] + (rnd(i * 3) - 0.5) * 0.7, 0.75 + 0.75 * u, -0.4 + (rnd(i * 5) - 0.5) * 0.5]} scale={0.011 * b * Math.sin(u * PI)} />; })}</>) };
};
// ---------------- 22.3 · a fila dobra a esquina e volta ----------------
const ROTA: [number, number][] = [[-1.7, 5.0], [0.7, 5.2], [4.9, 0.6], [4.9, -14], [-4.9, -14], [-4.9, -0.2], [-14, -0.2]];
const naRota = (s: number): [number, number] => { let r = s; for (let i = 0; i + 1 < ROTA.length; i++) { const a = ROTA[i], b = ROTA[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (r <= L) return [mix(a[0], b[0], r / L), mix(a[1], b[1], r / L)]; r -= L; } return ROTA[ROTA.length - 1]; };
const FILA22: [Quem, number][] = [["sofa2", 0], ["capitao", 1.55], ["noiva", 2.75], ["capitao2", 3.8], ["padre", 5.2], ["vizinho", 7.0], ...Array.from({ length: 34 }, (_, i): [Quem, number] => ["comum", 8.2 + i * 1.26])];
/** a fila inteira na rua da esquina, olhando para a janela. `clap` = começo da palma; `para` = a palma morre */
export const FilaDaRua: React.FC<{ t: number; tt: number; cam: V3; clap?: number; para?: number; sem?: Quem[]; ate?: number; cara?: PoseP; olha?: [number, number] }> = ({ t, tt, cam, clap = 1e9, para = 1e9, sem = [], ate = 99, cara, olha = [0.9, 9] }) => (<>{FILA22.filter(([q, s]) => s < ate && !sem.includes(q)).map(([quem, s], i) => { const [x, z] = naRota(s), y = Math.abs(x) > 4.25 ? 0.125 : 0; return (<React.Fragment key={i}><DaFila quem={quem} i={i} x={x + 0.12 * Math.sin(i * 2.3)} z={z + 0.1 * Math.sin(i * 3.7)} y={y} olha={olha} t={t} tt={tt} clap={clap + 0.014 * s} para={para + 0.008 * s} cam={cam} lod={s < 9 ? 1 : 2} q={s < 9 ? 320 : 128} cara={cara} senha={i < 9 ? String(i + 1) : undefined} />
  {quem === "padre" ? [[-0.42, 0.34, 2], [0.44, 0.26, 6], [0.02, -0.44, 7]].map(([dx, dz, n]) => <Vivo key={n} d={TURMA[n]} at={(u) => ({ p: seq(1, [[0, [n === 2 ? F.forca : F.esperanca, { vein: 0, m0: M.alto, m1: M.alto, h0: "punho", h1: "punho", np: -0.35, ag: 0.06 + 0.05 * Math.sin(u * 6 + n) }]]]), w: { pos: [x + dx, y, z + dz], ry: Math.atan2(-dx, -dz) * 0.35 + Math.atan2(olha[0] - x, olha[1] - z) * 0.65, k: 0.42 } })} t={t} t0={t - tt} cam={cam} lod={1} q={256} seed={n} semMola />) : null}</React.Fragment>); })}</>);
const solRua = (alvo: V3, r: number) => <Sol alvo={alvo} r={r} far={44} dir={[-0.95, 0.62, 0.2]} i={2.5} amb={1.62} cor="#ffd48a" ceu="#ffe6c8" chao="#e2b08e" />;
const p223a = (c: Ctx): Saida => {
  const { t, tt } = c, v = ease("io", (tt - 0.1) / 1.5), cam: Cam = { p: mix3([0.7, 2.5, 9.95], [0.72, 2.72, 8.8], v), l: mix3([0.86, 2.2, 7.4], [0.75, 1.42, 2.4], v), fov: mix(44, 50, v) };
  return { cam, luz: solRua([0.8, 1.0, 2.6], 7.5), foco: 6.5, faixa: 9, boke: 0.7, vin: 0.36, ao: 0.4,
    nos: (<><Esquina t={t} /><FilaDaRua t={t} tt={tt} cam={cam.p} clap={0.5} />{v < 0.98 ? <Traco.Provider value={0.012}><Janela p={[0.9, 2.42, 8.34]} hora="aurora" t={t} vazada semFolha /><ParedeVao x0={-3.5} x1={5.5} h={5} z={8.36} vao={[0.9, 2.42, 1.1, 1.2]} c="#8a6f9c" /></Traco.Provider> : null}</>) };
};
const p223b = (c: Ctx): Saida => {
  const { t, tt } = c, cam: Cam = { p: [-0.6, 1.18, 0.56 - 0.05 * tt], l: [-0.86, 1.1, -0.95], fov: 34 };
  const at: At = (u) => ({ p: seq(u, [[0, [F.neutro, SENTADO, { bags: 0.7, ny: 0.62, gx: 0.8, gy: 0.1, np: -0.02, o0: 0.95, o1: 0.95, mc: 0, mw: 0.4 }]], [0.22, { mc: 0.7, ms: 0.9, mw: 0.52, b1: 0.5 }, 0.16], [0.62, { mc: -0.15, ms: 0, mw: 0.38, b0: 0.1, b1: 0.1, a0: 0.4, a1: 0.4, gx: 0.2, gy: -0.6, ny: 0.3, np: 0.1 }, 0.2, "sm"]]), w: naCama({ w0: [lado(-1), 1], w1: [lado(1), 1] }) });
  return { cam, luz: <><LuzQuarto hora="aurora" alvo={[-0.9, 0.95, -0.9]} r={1.5} /><pointLight position={[-0.1, 1.3, -0.45]} color="#ffb04a" intensity={1.0} distance={2.4} decay={1.2} /></>, foco: [-0.9, 1.0, -0.72], faixa: 0.7, boke: 2, vin: 0.4,
    nos: (<><Quarto t={t} hora="aurora" amassa={0.3} criado={false} /><Vivo d={{ ...HEROI, arm: 0.86 }} at={at} t={tt} t0={0} cam={cam.p} q={1280} seed={3} cabeca={<Acucar />} /><Despertador p={COLO} r={CR} s={CS} t={t} ponteiro={casa(3)} brilho={0.4} cam={cam.p} /></>) };
};
// ---------------- 22.4 · a maior e a menor sombra ----------------
/** a sombra na parede do fundo que dobra no teto; `h` = altura em relação a 1,38 m */
const SombraDobra: React.FC<{ x: number; h: number; op?: number; z?: number }> = ({ x, h, op = 0.6, z = -1.684 }) => (<><group position={[x, 0.08 * h, z]} scale={h}><Sombra op={op} /></group>{1.34 * h > QH ? <group position={[x, QH - 0.013, z + 0.08 * h - QH]} rotation={[PI / 2, 0, 0]} scale={h}><Sombra op={op} /></group> : null}</>);
const Janela22: React.FC<{ k?: number }> = ({ k = 1 }) => <pointLight position={[1.05, 1.4, -1.2]} color="#ffb04a" intensity={0.7 * k} distance={2.6} decay={1.5} />;
const p224a = (c: Ctx): Saida => {
  const { t, tt } = c, pon = kf(tt, [[0, 3], [0.3, 3.8, "io"], [0.92, 5.2, "lin"], [1.18, 6.12, "out"], [1.3, 6], [1.66, 6], [1.92, 5.3, "in"], [2.22, 4, "lin"]]), h = kf(tt, [[0, 0.95], [0.3, 1.2], [0.95, 2.0, "in"], [1.24, 2.95, "back"], [1.66, 2.95], [2.22, 1.4, "io"]]), v = ease("io", (tt - 0.3) / 0.72);
  const cam: Cam = { p: mix3([-0.72, 1.14, 0.5], [0.42, 0.86, 1.72], v), l: mix3([-0.86, 1.02, -0.8], [-0.42, 1.42, -1.5], v), fov: mix(38, 54, v) };
  const at: At = (u) => ({ p: seq(u, [[0, [F.neutro, SENTADO, { bags: 0.6, np: 0.2, gy: -0.8, o0: 0.9, o1: 0.9 }]], [0.7, { ny: 0.42, np: -0.12, gx: 0.6, gy: 0.4 }, 0.18], [1.18, [F.espanto, { bags: 0.6, ny: 0.4, np: -0.42, gy: 0.8, gx: 0.3, mo: 0.34, sh: 0.4 }], 0.12], [1.62, [F.murcha, { bags: 0.6, ny: 0.1, np: 0.24, gy: -0.8, sh: -0.2 }], 0.2, "sm"]]), w: naCama({ w0: [lado(-1), 1], w1: [add3(lado(1), [0, 0.03 * Math.sin(pon * 5), 0]), 1] }) });
  return { cam, luz: <><LuzQuarto hora="aurora" alvo={[-0.6, 1.0, -0.9]} r={2.4} /><Janela22 /></>, foco: v < 0.5 ? [-0.86, 0.9, -0.72] : 3.2, faixa: v < 0.5 ? 0.8 : 3, boke: 1.4, vin: 0.44, tremor: tremor(tt, [[1.2, 0.03]]),
    nos: (<><Quarto t={t} hora="aurora" amassa={0.3} criado={false} limpo semLuminaria /><SombraDobra x={-0.12} h={h} op={0.6 * sm(0.05, 0.3, tt)} /><Vivo d={{ ...HEROI, arm: 0.86 }} at={at} t={tt} t0={0} cam={cam.p} q={1024} seed={1} cabeca={<Acucar />} /><Despertador p={COLO} r={CR} s={CS} t={t} ponteiro={casa(pon)} salta={pon} brilho={0.6} cam={cam.p} /></>) };
};
const p224b = (c: Ctx): Saida => {
  const { t, tt } = c, X = 0.32, h = kf(tt, [[0, 1.4], [0.26, 0.5, "in"], [0.44, 0.08, "out"], [0.52, 0.115, "sm"], [0.62, 0.095]]), pon = kf(tt, [[0, 1.2], [0.3, 0.1, "io"], [0.42, 0]]), v = ease("io", (tt - 0.08) / 0.5), cam: Cam = { p: mix3([0.55, 0.86, 1.25], [0.52, 0.66, 0.72], v), l: mix3([-0.25, 0.9, -1.6], [-0.2, 0.66, -1.5], v), fov: 46 };
  const at: At = (u) => ({ p: seq(u, [[0, [F.murcha, SENTADO, { bags: 0.6, ny: 0.5, np: 0.0, gx: 0.6 }]], [0.24, [F.espanto, { bags: 0.6, mo: 0.12, mw: 0.34, ny: 0.62, np: 0.42, gx: 0.6, gy: -0.7, cr: 0.16, cp: 0.24 }], 0.14], [0.78, [F.nervoso, { bags: 0.6, sweat: 0.5, ny: 0.5, np: 0.34, gx: 0.6, gy: -0.7, m1: [-0.3, -0.1, 0.5], h1: "punho", sh: 0.6 }], 0.14]]), w: naCama({ pos: [-0.72, CY - 0.04, CZ - 0.06], w0: [add3(lado(-1), [0.18, 0, 0]), 1] }) });
  return { cam, luz: <><LuzQuarto hora="aurora" alvo={[-0.3, 0.6, -1.2]} r={1.6} /><Janela22 /></>, foco: [-0.55, 0.95, -0.9], faixa: 1.2, boke: 1.4, vin: 0.44,
    nos: (<><Quarto t={t} hora="aurora" amassa={0.3} criado={false} limpo semLuminaria /><SombraDobra x={X} h={h} z={-1.642} op={0.68} /><Vivo d={{ ...HEROI, arm: 0.86 }} at={at} t={tt} t0={0} cam={cam.p} q={1024} seed={1} cabeca={<Acucar />} /><Despertador p={add3(COLO, [0.18, 0, 0])} r={CR} s={CS} t={t} ponteiro={casa(pon)} salta={pon} brilho={0.6} cam={cam.p} /></>) };
};
// ---------------- 22.5 · o risco sem boneco ----------------
const p225a = (c: Ctx): Saida => {
  const { t, tt } = c, chega = 1.14, cai = 1.4, pon = kf(tt, [[0, 0.6], [0.3, 1.8, "io"], [0.42, 1.8], [0.74, 2.8, "io"], [chega, C138, "io"]]), v = ease("io", (tt - 1.46) / 0.72), a = casa(C138);
  const cam: Cam = { p: mix3([-0.8, 1.14, 0.42], add3(PT138, NDIAL, 0.05), v), l: mix3([-0.86, 1.0, -0.76], PT138, v), fov: mix(37, 30, v), roll: -a * v, near: 0.004 };
  const at: At = (u) => ({ p: seq(u, [[0, [F.desconfia, SENTADO, { bags: 0.6, np: 0.26, gy: -0.9, gx: -0.3 }]], [0.5, { gx: 0.1, b0: 0.3, b1: -0.4 }, 0.16], [chega - 0.04, [F.espanto, { bags: 0.6, mo: 0.08, mw: 0.3, np: 0.3, gy: -0.9, gx: 0.2, o0: 1.05, o1: 1.05 }], 0.1], [chega + 0.24, [F.esperanca, { bags: 0.6, mc: 0.3, mw: 0.4, np: 0.26, gy: -0.9, gx: 0.2 }], 0.16]]), w: naCama({ w0: [lado(-1), 1], w1: [lado(1), 1] }) });
  const q = cl((tt - cai) / 0.2), grao: V3 = [PT138[0] + 0.05, mix(1.06, PT138[1] + 0.012, q * q) + (tt > cai + 0.2 ? 0.018 * Math.max(0, kick(tt - cai - 0.2, 22, 9)) : 0), mix(-0.68, PT138[2] + 0.004, q)];
  return { cam, luz: <LuzQuarto hora="aurora" alvo={[-0.88, 0.9, -0.8]} r={1.2} />, foco: v > 0.4 ? PT138 : [-0.86, 0.95, -0.72], faixa: v > 0.4 ? 0.05 : 0.7, boke: 1.6, ao: mix(0.3, 0.004, v), vin: 0.4 * (1 - v) + 0.2,
    nos: (<Traco.Provider value={mix(0.012, 0.0008, v)}><Quarto t={t} hora="aurora" amassa={0.3} criado={false} /><Vivo d={{ ...HEROI, arm: 0.86 }} at={at} t={tt} t0={0} cam={cam.p} q={1152} seed={2} cabeca={<Acucar />} /><Despertador p={COLO} r={CR} s={CS} t={t} ponteiro={casa(pon)} salta={pon > 3.2 ? 9 : pon} brilho={0.5} cam={cam.p} /><Risquinho b={sm(chega, chega + 0.2, tt)} />{tt > cai ? <mesh geometry={CUBO} material={toonM("#ffffff", "skin")} position={grao} rotation={[tt * 9 * (1 - q), 1, 0.4]} scale={0.0085} /> : null}</Traco.Provider>) };
};
/** pedaço do batente em volta de 1,38 m, desenhado de perto: x −0,17…0,17, y 1,29…1,47 */
const L138 = { x0: 0.012, x1: 0.155, y: 1.38 };
const linhaT = () => desenho("batente-138", 0.34, 0.13, 5000, (g) => { g.fillStyle = "#ffffff"; g.fillRect(-0.17, -0.065, 0.34, 0.13); g.save(); g.translate(0, 0.03); g.strokeStyle = "rgba(190,140,80,.34)"; g.lineWidth = 0.0012; for (let i = 0; i < 15; i++) { let x = -0.165 + 0.33 * rnd(i + 3); g.beginPath(); g.moveTo(x, -0.09); for (let k = 1; k <= 6; k++) { x += 0.0035 * (rnd(i * 9 + k) - 0.5); g.lineTo(x, -0.09 + 0.03 * k); } g.stroke(); }
  g.strokeStyle = "rgba(190,140,80,.3)"; g.beginPath(); g.ellipse(-0.1, 0.03, 0.01, 0.02, 0, 0, 7); g.stroke(); g.beginPath(); g.ellipse(-0.1, 0.03, 0.005, 0.011, 0, 0, 7); g.stroke();
  const c = "#0f8f7d", tr = (dy: number, w: number, cor: string) => { g.strokeStyle = cor; g.lineCap = "round"; g.lineWidth = w; g.beginPath(); g.moveTo(L138.x0, dy + 0.0012); g.quadraticCurveTo((L138.x0 + L138.x1) / 2, dy - 0.002, L138.x1, dy); g.stroke(); }; tr(0.0012, 0.0074, "rgba(255,255,255,.9)"); tr(-0.0008, 0.0066, "rgba(120,84,40,.45)"); tr(0, 0.0052, c);
  txt(g, "138", 0.104, -0.011, 0.05, { color: c, align: "center" }); const ix = 0.035, iy = -0.026; g.fillStyle = c; g.beginPath(); g.moveTo(ix + 0.004, iy - 0.018); g.lineTo(ix - 0.01, iy + 0.003); g.lineTo(ix - 0.001, iy + 0.003); g.lineTo(ix - 0.005, iy + 0.018); g.lineTo(ix + 0.011, iy - 0.004); g.lineTo(ix + 0.002, iy - 0.004); g.closePath(); g.fill(); g.restore(); });
export const XL = (u: number) => 0.85 + mix(L138.x0, L138.x1, u), YL = (u: number) => 1.38 - 0.0012 * (1 - u) + 0.0016 * Math.sin(u * PI), ZB = -1.9;
/** a linha dele em tamanho de macro; `nova` 0..1 = o lápis passando por cima, dentro do sulco */
export const Linha138: React.FC<{ nova?: number }> = ({ nova = 0 }) => (<><mesh position={[0.85, 1.41, ZB + 0.0018]} receiveShadow><planeGeometry args={[0.34, 0.13]} /><primitive object={toonM("#fff0cc", "soft", linhaT())} attach="material" /></mesh>{Array.from({ length: 30 }, (_, i) => { const u = i / 29; return u > nova ? null : <mesh key={i} position={[XL(u), YL(u) + 0.0006 * (rnd(i) - 0.5), ZB + 0.0026]} rotation={[0, 0, 0.12 * (rnd(i * 3) - 0.5)]}><planeGeometry args={[0.0068, 0.0076 + 0.0022 * rnd(i * 7)]} /><meshBasicMaterial color={i % 3 ? "#0a6b5e" : "#0d7768"} /></mesh>; })}</>);
const luzBat = (r = 0.5, k = 1) => <Sol alvo={[0.9, 1.38, -1.9]} r={r} far={8} dir={[-0.7, 0.55, 0.9]} i={2.1 * k} amb={1.65} cor="#fff3d4" ceu="#e6ecff" chao="#f0cfb8" />;
/** lápis pendurado no barbante, balançando rente à tábua */
export const LapisPreso: React.FC<{ a: V3; ang: number; l?: number }> = ({ a, ang, l = 0.26 }) => { const q = (d: number): V3 => [a[0] + Math.sin(ang) * d, a[1] - Math.cos(ang) * d, a[2] + 0.012]; return (<Traco.Provider value={0.0016}><Seg a={a} b={q(l)} r={0.0016} c="#f4eee0" /><TM geo={GEO.sphL} c="#b9c0d4" p={a} s={0.012} /><group position={q(l)} rotation={[0, 0, ang]}><TM geo={GEO.cyl} c="#ff8a2a" p={[0, -0.065, 0]} s={[0.011, 0.12, 0.011]} /><TM geo={GEO.cone} c="#ffe2b0" p={[0, -0.137, 0]} r={[PI, 0, 0]} s={[0.011, 0.026, 0.011]} /><TM geo={GEO.sphL} c="#2b2440" p={[0, -0.148, 0]} s={0.0045} noOl /><TM geo={GEO.sphL} c="#ff8fb0" p={[0, 0.0, 0]} s={[0.012, 0.014, 0.012]} /></group></Traco.Provider>); };
const p225b = (c: Ctx): Saida => {
  const { t, tt } = c, v = ease("io", (tt - 0.5) / 1.3), X = 0.85 + (L138.x0 + L138.x1) / 2, cam: Cam = { p: [mix(X, 0.87, v), mix(1.38, 1.34, v), ZB + mix(0.441, 0.92, v)], l: [mix(X, 0.87, v), mix(1.38, 1.335, v), ZB], fov: 30, near: 0.01 };
  const sol = cl((tt - 0.55) / 0.9), brilha = win(tt, 1.02, 1.5, 0.14);
  return { cam, luz: luzBat(0.7), foco: [X, 1.38, ZB], faixa: 0.3, boke: 1.2, ao: 0.01, vin: 0.22,
    nos: (<Traco.Provider value={0.004}><Batente novo={1} /><Linha138 /><Cx s={[1.6, 3, 0.02]} p={[-0.15, 1.4, ZB - 0.1]} c="#f4c65a" rd={0.004} noOl /><Cx s={[1.6, 3, 0.02]} p={[1.86, 1.4, ZB - 0.9]} c="#7fb4c8" rd={0.004} noOl /><LapisPreso a={[0.74, 1.52, ZB + 0.004]} ang={0.22 * Math.sin(tt * 4.4) * Math.exp(-tt * 0.5)} />
      <mesh position={[mix(0.55, 1.16, sol), 1.38, ZB + 0.004]} rotation={[0, 0, -0.32]}><planeGeometry args={[0.14, 1.2]} /><meshBasicMaterial color="#fff3b8" transparent opacity={0.34 * Math.sin(sol * PI)} depthWrite={false} blending={THREE.AdditiveBlending} /></mesh>
      {brilha > 0 ? [[0.889, 1.416, 0], [0.99, 1.43, 0.5]].map(([x, y, f], i) => <group key={i} position={[x, y, ZB + 0.012]} rotation={[0, 0, tt * 2 + f]} scale={0.02 * brilha * (1 - 0.35 * i)}>{[0, PI / 2].map((r) => <mesh key={r} geometry={GEO.sphL} material={emis("#ffffff")} rotation={[0, 0, r]} scale={[1.9, 0.16, 0.05]} />)}</group>) : null}</Traco.Provider>) };
};
// ---------------- 22.6 · clique, e nada acontece ----------------
const p226 = (c: Ctx): Saida => {
  const { t, tt } = c, cli = 0.1, cam: Cam = { p: [0.42, 1.24, 0.98], l: [-0.42, 0.98, -1.5], fov: 42 }, ap = ease("in", (tt - cli + 0.07) / 0.07);
  const at: At = (u) => ({ p: seq(u, [[0, [F.dor, SENTADO, { mo: 0, te: 0, mc: -0.1, mv: 0.35, mw: 0.45, line: 0, bags: 0.6, np: 0.16, ny: 0.2, sh: 0.8, m1: [0.2, 0.42, 0.62], h1: "aponta" }]], [0.34, { o1: 0.95, b1: 0.6, la: 0, gx: 0.7, ny: 0.4, np: 0.02 }, 0.08], [0.54, [F.esperanca, { bags: 0.6, mc: 0.25, mw: 0.4, ny: 0.4, gx: 0.6, sh: 0.1 }], 0.12]]), w: naCama({ ry: 0.3, w0: [lado(-1), 1], w1: [add3(BOTAO, [0.1, 0.07 + 0.08 * (1 - ap), 0.12]), 1] }) });
  return { cam, luz: <><LuzQuarto hora="aurora" alvo={[-0.6, 0.95, -0.9]} r={1.8} /><Janela22 /></>, foco: [-0.5, 1.0, -1.2], faixa: 2, boke: 0.8, vin: 0.44, tremor: tremor(tt, [[cli, 0.02]]),
    nos: (<><Quarto t={t} hora="aurora" amassa={0.3} criado={false} limpo semLuminaria /><SombraDobra x={0.06} h={1} op={0.62} /><Vivo d={{ ...HEROI, arm: 0.9 }} at={at} t={tt} t0={0} cam={cam.p} q={1024} seed={4} cabeca={<Acucar />} /><Despertador p={COLO} r={CR} s={CS} t={t} ponteiro={casa(C138)} brilho={0.5} aperta={cl(ap)} cam={cam.p} /></>) };
};
// ---------------- 22.7 · a cortina ----------------
/** duas folhas de pano com pregas que correm no varão: `f` 0 aberta, 1 fechada */
export const Cortina: React.FC<{ p: V3; w?: number; h?: number; f: number; t: number; c?: string }> = ({ p, w = 1.3, h = 1.6, f, t, c = "#ff6f5e" }) => (<group position={p}>{[-1, 1].map((k) => Array.from({ length: 8 }, (_, i) => { const L = mix(0.2, w / 2 + 0.015, f), x = k * (w / 2 - L + (L * (i + 0.5)) / 8), bal = 0.012 * Math.sin(t * 6 + i) * (f < 1 ? 1 : 0.4); return <React.Fragment key={`${k}${i}`}><TM geo={GEO.capo} c={i % 2 ? c : "#f2604f"} p={[x + bal, -h / 2, 0.02 * (i % 2)]} s={[(L / 8) * 1.34, h / 1.9, 0.09]} ol={0.8} /><TM geo={GEO.tor} c="#ffd23f" p={[x, 0.02, 0.01]} r={[0, PI / 2, 0]} s={[0.07, 0.08, 0.08]} ol={0.6} /></React.Fragment>; }))}</group>);
const p227a = (c: Ctx): Saida => {
  const { t, tt } = c, fecha = 0.26, f = ease("io", tt / fecha), gira = 0.26, cam: Cam = { p: [1.42, 1.18, 1.0 - 0.06 * tt], l: [1.1, 1.08, -1.3], fov: 40 };
  const at: At = (u) => { const g = ease("back", (u - gira) / 0.2), mx = mix(0.46, 0.05, ease("io", u / fecha)); return { p: seq(u, [[0, [F.neutro, { bags: 0.5, np: -0.05, h0: "punho", h1: "punho", ...both([0.1, 0.2, 0.8], "punho") }]], [gira - 0.02, [F.esperanca, { bags: 0.5, o0: 0, o1: 0, mc: 0.4, mw: 0.42, mo: 0, np: -0.18, sh: 0.7, ...both([0.42, -0.7, -0.25], "aberta") }], 0.14], [0.56, [F.esperanca, { bags: 0.5, o0: 0.9, o1: 0.9, mc: 0.5, mw: 0.46, np: 0.02, sh: -0.2 }], 0.16, "sm"]]), w: { pos: [1.12, 0, -1.2], ry: mix(PI, 0.1, g), k: 0.58, w0: [[1.12 + mx, 1.32, -1.46], u < gira ? 1 : 0], w1: [[1.12 - mx, 1.32, -1.46], u < gira ? 1 : 0] } }; };
  return { cam, luz: <><LuzQuarto hora="aurora" para="manha" q={0.8 * f} alvo={[1.1, 1.0, -1.3]} r={1.7} k={mix(1, 0.92, f)} />{f < 0.96 ? <pointLight position={[1.12, 1.4, -1.45]} color="#ffb04a" intensity={1.5 * (1 - f)} distance={2.6} decay={1.3} /> : null}</>, foco: [1.12, 1.1, -1.1], faixa: 0.9, boke: 1.6, vin: 0.4,
    nos: (<><Quarto t={t} hora="aurora" amassa={0.3} criado={false} cortina={0} /><Cortina p={[1.15, 2.2, -1.49]} h={1.72} f={f} t={tt} /><TM geo={GEO.cyl} c="#c76a18" p={[1.15, 2.24, -1.48]} r={[0, 0, PI / 2]} s={[0.045, 1.85, 0.045]} /><Vivo d={HEROI} at={at} t={tt} t0={0} cam={cam.p} q={1152} seed={2} cabeca={<Acucar />} /></>) };
};
const p227b = (c: Ctx): Saida => {
  const { t, tt } = c, fecha = 0.3, X = -0.5, Z = 6.3, cam: Cam = { p: [0.2 - 0.06 * tt, 1.4, 8.9], l: [0.16, 1.24, 4], fov: 38 };
  const at: At = (u) => ({ p: seq(u, [[0, [F.esperanca, { np: -0.4, gy: 0.9, m1: [0.14, 0.0, 0.42], h1: "punho", m0: M.baixo }]], [0.16, [F.murcha, { np: 0.12, gy: -0.2, ny: 0.1 }], 0.14], [fecha, { m1: [0.05, -0.25, 0.5] }, 0.12]]), w: { pos: [X, 0, Z], ry: -0.1 } }), s = at(tt), m = mundo(solve(VIZINHO, s.p, s.w), 1), ab = 1 - ease("io", (tt - fecha) / 0.16);
  return { cam, luz: solRua([X, 1, Z], 4.5), foco: [X, 1.3, Z], faixa: 2.4, boke: 1.2, ao: 0.4,
    nos: (<><Esquina t={t} /><FilaDaRua t={t} tt={tt} cam={cam.p} sem={["vizinho"]} ate={26} cara={P(F.murcha, { np: 0.1 })} olha={[0.4, 9]} /><Vivo d={VIZINHO} at={at} t={tt} t0={0} cam={cam.p} q={896} seed={5} cabeca={<CapaceteObra />} /><Traco.Provider value={0.008}><group position={m} rotation={[mix(0.1, 0.12, ab), 0, mix(-0.75, 0.06, ab)]}><GuardaChuva abre={Math.max(0.02, ab)} /></group></Traco.Provider><Poeira p={[m[0], m[1] + 0.75, m[2]]} t={tt - fecha - 0.12} s={0.07} n={5} dur={0.25} /></>) };
};
// ---------------- 22.8 · o bolso aceso ----------------
/** bolso do moletom com o relógio dentro (espaço do boneco, para `corpo` da Gente): `cheio` 0..1, `b` = luz verde através do pano */
export const BolsoCheio: React.FC<{ j: ReturnType<typeof solve>; cheio?: number; b?: number; aneis?: number }> = ({ j, cheio = 1, b = 0, aneis = 0 }) => { const q = j.qp.clone(), up = new THREE.Vector3(0, 1, 0).applyQuaternion(q), fr = new THREE.Vector3(0, 0, 1).applyQuaternion(q), at = (x: number, y: number, z: number): V3 => { const v = j.pel.clone().addScaledVector(up, y).addScaledVector(fr, z); return [v.x + x, v.y, v.z]; }, e = Math.round(3.6 * b) / 10; if (cheio < 0.02) return null;
  return (<><TM geo={GEO.sph} c="#0d7466" mat={toonM("#0d7466", "body", undefined, { em: "#25e07c", ei: e })} p={at(0, 0.24, 0.2)} q={q} s={[0.54 + 0.08 * cheio, 0.32 + 0.06 * cheio, 0.24 + 0.17 * cheio]} />{[-1, 1].map((k) => <Seg key={k} a={at(k * 0.3, 0.2, 0.27 + 0.03 * cheio)} b={at(k * 0.2, 0.38, 0.27 + 0.04 * cheio)} r={0.012} c="#075348" ol={0.4} />)}{aneis > 0 ? Array.from({ length: 5 }, (_, i) => i / 5 >= aneis ? null : <TM key={i} geo={GEO.tor} c={["#f2a33c", "#ff7f5a", "#ffc83a", "#ff9db0", "#e98a3a"][i]} p={at(-0.17 + 0.085 * i, 0.44 + 0.02 * (i % 2), 0.25)} r={[0.5 * i, 0.6 * i, i]} s={[0.12, 0.12, 0.2]} ol={0.7} />) : null}</>); };
const p228 = (c: Ctx): Saida => {
  const { t, tt } = c, entra = 0.86, v = ease("io", (tt - 1.25) / 0.7), tic = Math.max(0, Math.sin(tt * PI * 4)) ** 8, cam: Cam = { p: [mix(1.04, 1.0, v), mix(0.8, 0.99, v), mix(0.5 - 0.1 * sm(0, 1.2, tt), 0.1, v)], l: [mix(1.11, 1.11, v), mix(0.8, 0.98, v), -1.3], fov: 38 };
  const rel = (u: number): V3 => kf(u, [[0, 0], [0.3, 0], [entra, 1, "io"]]) < 1 ? mix3([1.12, 0.62, -0.9], [1.12, 0.46, -1.06], kf(u, [[0.3, 0], [entra, 1, "io"]])) : [1.12, 0.46, -1.06];
  const at: At = (u) => { const r = rel(u), so = sm(entra, entra + 0.12, u), pat: V3 = [1.12 + 0.03, 0.56 - 0.02 * win(u, 1.12, 1.24, 0.04), -0.97]; return { p: seq(u, [[0, [F.neutro, { bags: 0.45, np: 0.36, gy: -0.9, mc: 0.05, mw: 0.4, ...both([-0.2, -0.45, 0.5], "aberta") }]], [entra + 0.1, [F.esperanca, { bags: 0.45, np: 0.4, gy: -0.9, mc: 0.2, mw: 0.4 }], 0.16], [1.66, [F.determinado, { bags: 0.4, np: 0.26, gy: -0.7, mc: 0.1, mw: 0.44, la: 0.3 }], 0.2, "sm"], [2.02, { np: -0.05, gy: 0.1, gx: 0.2, mc: 0.25, sh: 0.2 }, 0.2]]), w: { pos: [1.12, 0, -1.3], ry: 0.02, k: 0.58, w0: [mix3([r[0] - 0.15, r[1] + 0.02, r[2] + 0.02], [1.12 - 0.15, 0.44, -1.0], so), 1], w1: [mix3([r[0] + 0.15, r[1] + 0.02, r[2] + 0.02], pat, so), 1] } }; };
  const r = rel(tt), q = kf(tt, [[0.3, 0], [entra, 1, "io"]]), b = sm(entra - 0.1, entra + 0.1, tt) * (0.7 + 0.3 * tic);
  return { cam, luz: <><LuzQuarto hora="aurora" para="manha" q={0.8} alvo={[1.1, 0.8, -1.2]} r={1.4} k={0.9} /><pointLight position={[1.12, 0.6, -0.72]} color="#4dffa0" intensity={0.12 * b} distance={1.1} decay={1.5} /></>, foco: v < 0.5 ? [1.12, 0.55, -1.0] : [1.12, 1.05, -1.05], faixa: 0.6, boke: 1.8, vin: 0.38,
    nos: (<><Quarto t={t} hora="aurora" amassa={0.3} criado={false} cortina={0} /><Cortina p={[1.15, 2.2, -1.49]} h={1.72} f={1} t={tt} /><TM geo={GEO.cyl} c="#c76a18" p={[1.15, 2.24, -1.48]} r={[0, 0, PI / 2]} s={[0.045, 1.85, 0.045]} /><Gente d={HEROI} at={at} t={tt} t0={0} cam={cam.p} q={1152} seed={1} cabeca={<Acucar />} corpo={(j) => <BolsoCheio j={j} cheio={sm(entra - 0.12, entra + 0.04, tt) * (1 + 0.05 * tic)} b={b} />} />
      {tt < entra + 0.03 ? <Despertador p={[r[0], r[1] - 0.12 * mix(1, 0.7, q), r[2]]} r={[mix(-0.5, 0, q), 0, 0]} s={mix(0.13, 0.085, q)} t={t} ponteiro={casa(C138)} brilho={0.6} aperta={1} cam={cam.p} /> : <Halo p={[1.12, 0.46, -0.96]} s={0.66 * b} c="#25e07c" op={0.42 * b} cam={cam.p} />}</>) };
};
export const CENA22A: Plano[] = [
  { id: "22.1", t0: 736.19, f: p221 }, { id: "22.2", t0: 739.86, f: p222 }, { id: "22.3a", t0: 741.77, f: p223a }, { id: "22.3b", t0: 743.5, f: p223b }, { id: "22.4a", t0: 744.52, f: p224a }, { id: "22.4b", t0: 746.74, f: p224b }, { id: "22.5a", t0: 748.03, f: p225a }, { id: "22.5b", t0: 750.22, f: p225b },
  { id: "22.6", t0: 752.02, f: p226 }, { id: "22.7a", t0: 752.72, f: p227a }, { id: "22.7b", t0: 753.42, f: p227b }, { id: "22.8", t0: 754.07, f: p228 },
];
void P; void naCabeca; void Pose0; type Pose0T = Pose; function Pose0(): Pose0T | null { return null; }
