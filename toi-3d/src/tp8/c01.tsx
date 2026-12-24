// CENA 1 · avenida, três da manhã · a montanha fica em pé; do seu lado, todos os medos que você já teve. O escuro é o único que olha para trás.
import { arte2 } from "../pecas/arte";
import { EstanteXic, XicaraArte } from "./miudos-arte3";
import { hora } from "../cidade/horas";
import React from "react";
import * as THREE from "three";
import { alto } from "../cidade/terreno";
import { Peca, carro } from "../cidade/lugares/rio-coisas";
import { NINGUEM, SaidaC } from "../cidade/cena";
import { REST, anda, soma, seq } from "../v4/atuar";
import { B, M } from "../v4/cena-util";
import { F } from "./caras8";
import { Gato } from "./troca";
import { Poeira, tremor } from "../v4/efeitos";
import { GEO, TM, desenho } from "../v4/malha";
import { Cx } from "../v4/mundo";
import { PI, V3, cl, kf, kick, mix, rnd, sm } from "../v4/num";
import { P0, both } from "../v4/util-l2";
import type { Cam, Ctx } from "../v4/palco";
import type { Plano8 } from "./Ep";
import { ENCOLHIDO, Gigante, KGIG } from "./gigante";
import { duroG } from "./gigante-pano";
import { Lugar, Muitos } from "./gigante-pe";
import { Quarto8, Manta8 } from "./lugar-casa";
import { Cabide, Escuro, Trovao } from "./medos";
import { FILA, Fila, Medinho, NaFila, Pao, Um, largura } from "./medos2";
import { T, Tf } from "./tempo";
import { EuCasa, EuRua as Eu, HEROI, S, de, deNoite, mao, pc, pl } from "./util8";
void Cabide; void Pao; void B;

export const O = -PI / 2, L0 = PI / 2, Y = 0.02;
/** você, no meio da avenida, olhando para o oeste */
export const EU1: V3 = [-206, Y, -2.8], ESC1: V3 = [-205.0, Y, -4.75], TRO1: V3 = [-205.7, Y, -1.15];
export const noite = { hora: 3, semGente: NINGUEM };
/** a rua dorme: só poste; uma janela aqui e ali */
export const ESCURA = 0.12;

// ---------------- a lua grande atrás dele (a da cidade fica fora do quadro, ao norte)
const luaT = () => desenho("tp8-lua", 2, 2, 256, (g) => { const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, "#fffbe6"); q.addColorStop(0.62, "#fff0bd"); q.addColorStop(0.66, "rgba(255,240,189,0.55)"); q.addColorStop(0.72, "rgba(190,200,255,0.26)"); q.addColorStop(1, "rgba(150,165,255,0)"); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.fillStyle = "rgba(226,200,140,0.5)"; for (const [x, y, r] of [[-0.2, 0.16, 0.13], [0.18, -0.12, 0.17], [0.26, 0.24, 0.07], [-0.3, -0.22, 0.08], [0.02, 0.4, 0.06], [-0.05, -0.4, 0.09]]) { g.beginPath(); g.ellipse(x, y, r, r * 0.92, 0, 0, PI * 2); g.fill(); } });
/** uma nuvem na frente da lua pequena da cidade: no céu deste filme só há uma lua, a grande */
const nuvemT = () => desenho("tp8-nuvem", 2.4, 1.2, 200, (g) => { for (const [x, y, r, a] of [[0, 0, 0.42, 1], [-0.34, 0.05, 0.36, 0.9], [0.36, -0.03, 0.38, 0.9], [-0.68, 0.08, 0.26, 0.7], [0.7, 0.04, 0.28, 0.7], [0.12, -0.2, 0.26, 0.8]]) { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(150,158,226,${a})`); q.addColorStop(0.55, `rgba(126,134,210,${0.85 * a})`); q.addColorStop(1, "rgba(110,118,200,0)"); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, PI * 2); g.fill(); } });
const DIR_LUA = hora(3).dir as V3;
export const TapaLua: React.FC<{ cam: V3 }> = ({ cam }) => { const m = React.useMemo(() => { const q = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.2), new THREE.MeshBasicMaterial({ map: nuvemT(), transparent: true, depthWrite: false, toneMapped: false, fog: false })); q.renderOrder = -19; q.frustumCulled = false; return q; }, []), D = 1500; m.position.set(cam[0] + D * DIR_LUA[0], cam[1] + D * DIR_LUA[1], cam[2] + D * DIR_LUA[2]); m.lookAt(...cam); m.scale.setScalar(D * 0.13); return <primitive object={m} />; };
/** `p` = ponto do céu (longe), `r` = raio do disco com halo. Desenhada junto do céu: tudo passa na frente dela e a névoa não a apaga */
export const Lua8: React.FC<{ cam: V3; az: number; el: number; r?: number }> = ({ cam, az, el, r = 0.17 }) => { const m = React.useMemo(() => { const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ map: luaT(), transparent: true, depthWrite: false, toneMapped: false, fog: false })); q.renderOrder = -20; q.frustumCulled = false; return q; }, []), D = 1500, d: V3 = [Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az)]; m.position.set(cam[0] + D * d[0], cam[1] + D * d[1], cam[2] + D * d[2]); m.lookAt(...cam); m.scale.setScalar(D * Math.tan(r) / 0.64); return <><primitive object={m} /><TapaLua cam={cam} /></>; };
/** para onde a lua fica (azimute a partir do leste, +sul): logo atrás da cabeça do gigante visto da avenida */
export const AZ = PI + 0.09;

// ---------------- o gigante
const DOR = { ...F.triste, tears: 0 }, EM: V3 = [-322, -2, -13];
/** os pés dele seguem o morro */
const CHAO_G = (x: number, z = EM[2]) => alto(x, z) - 1.5;
/** `u` = segundos desde o primeiro estalo: levanta em dois tempos (o joelho, a coluna) */
const levanta = (u: number): S => ({ p: seq(u, [[0, ENCOLHIDO()], [0.3, [DOR, { np: 0.1, cp: 0.5, ag: 1.02 }], 0.35, "out"], [0.85, [DOR, { ag: 0.62, cp: 0.72, np: 0.3, f0: [0.1, 0, 0.3], f1: [0.1, 0, 0.3], ...both([0.1, -0.75, 0.35], "aberta") }], 0.75, "io"], [1.75, [DOR, { ag: 0.05, cp: 0.12, np: 0.22, sh: -0.15, f0: [0.06, 0, 0.0], f1: [0.06, 0, 0.0], ...both([0.14, -0.94, 0.1], "solta") }], 1.15, "io"]]), w: { pos: [EM[0], mix(EM[1], CHAO_G(EM[0]), sm(0.85, 2.6, u)), EM[2]], ry: O, k: KGIG } });
/** passo de gigante: `x` = quantos metros já andou (um passo ≈ 20 m) */
export const PASSO_G = PI / 20;
export const caminha = (x: number, em: V3 = EM): S => ({ p: soma({ ...REST, ...DOR, ...anda(x * PASSO_G, 0.72) }, { np: 0.24, cp: 0.1, sh: -0.2, tu: 0.25 }), w: { pos: [em[0] - x, CHAO_G(em[0] - x, em[2]), em[2]], ry: O, k: KGIG } });
export const Go: React.FC<{ c: Ctx; cam: Cam; f: (u: number) => S; cai?: number; casas?: number; mato?: number }> = ({ c, cam, f, ...r }) => <Gigante c={c} cam={cam.p} at={(T) => f(T - (c.t - c.tt))} {...r} />;

// ---------------- a fila: sai de trás de você pela avenida e dobra a esquina para o sul (todos de frente para quem filma do sudoeste)
const ESQ = -176, POS = (() => { let s = 0; return FILA.map((f, i) => { const l = largura(f) * 0.94, c = s + l / 2; s += l; void i; return c; }); })();
/** ponto da fila a `s` metros do começo; `vira` 0..1 = o corpo se virando para o oeste */
const rota = (s: number, vira = 0): { p: V3; ry: number } => { const a = ESQ + 201.6, R = 1.6; if (s < a - R) return { p: [-201.6 + s, Y, -2.8], ry: -0.95 * vira }; if (s < a + R * 0.571) { const q = (s - (a - R)) / R; return { p: [ESQ - R + R * Math.sin(q), Y, -2.8 + R * (1 - Math.cos(q))], ry: -q - 0.0 * vira }; } return { p: [ESQ, Y, -2.8 + R + (s - (a + R * 0.571))], ry: -PI / 2 }; };
export const tique = (i: number, t: number) => 0.05 * Math.abs(Math.sin(t * (3.2 + 1.7 * rnd(i)) + i * 2.1));
const naFila = (t: number, vira: (i: number) => number = () => 0, quica: (i: number) => number = () => 0) => (i: number) => { const q = rota(POS[i], vira(i)); return { p: [q.p[0], q.p[1] + tique(i, t) + quica(i), q.p[2]] as V3, ry: q.ry }; };

/** o pó que o pé dele levanta do mato: abre em roda e assenta. `t` = segundos desde a pisada. Dá chão a ele nos planos de longe */
const GOMO = new THREE.SphereGeometry(0.5, 14, 9);
const PoGig: React.FC<{ p: V3; t: number; k?: number }> = ({ p, t, k = 1 }) => { if (t < 0 || t > 3.4) return null; const L: Lugar[] = [], ab = 1 - Math.exp(-t * 1.9), some = sm(0, 0.18, t) * sm(3.4, 1.7, t); for (let i = 0; i < 24; i++) { const a = i * 2.39996, R = mix(12, 34, ab) * (0.45 + 0.62 * rnd(i * 3)), e = mix(5, 11, ab) * (0.6 + 0.6 * rnd(i * 7)) * some * k, x = p[0] + R * Math.cos(a), y = p[1] + 4 + 5 * ab * rnd(i * 5), z = p[2] + R * Math.sin(a); if (e < 0.05) continue;
  for (let g = 0; g < 7; g++) { const w = g * 1.9 + i, q = g ? e * 0.62 : 0, r = e * (g ? 0.5 + 0.35 * rnd(i * 13 + g * 3) : 1.1); L.push({ p: new THREE.Vector3(x + Math.cos(w) * q * 1.35, y + (g ? e * 0.42 * (rnd(i * 5 + g * 7) - 0.3) : 0), z + Math.sin(w) * q), q: new THREE.Quaternion(), s: [r * 1.2, r * 0.9, r * 1.15], c: ["#6f74ae", "#8a8fc4", "#7c81b8"][(i + g) % 3] }); } } return <Muitos geo={GOMO} mat={duroG("algodao", "#ffffff", { m: 0.9, cf: 0.1, nf: 0.2 })} L={L} max={24 * 7} sombra={false} />; };

// 1.1 · do chão da avenida: você, pequeno; a silhueta estala o joelho, levanta e tapa a lua
const a1 = (c: Ctx): SaidaC => { const cam: Cam = { p: [-198.9, 0.42, -1.05], l: [-240, 11.4, -5.2], fov: 44 }, g = (u: number): S => ({ p: seq(u, [[0, [F.espanto, { np: -0.22, ...both([0.12, -0.92, 0.06], "aberta") }]], [0.95, { np: -0.34, sh: 0.4, ag: 0.05, ...both([0.24, -0.84, 0.0], "aberta") }, 0.4]]), w: { pos: EU1, ry: O } }); return { cam, foco: 7.4, faixa: 400, boke: 0, acesa: ESCURA, exp: 1.12, sombra: { p: EU1, r: 9 }, tremor: tremor(c.tt, [[0.3, 0.03], [0.85, 0.045]]),
  nos: <><Lua8 cam={cam.p} az={AZ} el={0.39} /><Go c={c} cam={cam} f={levanta} cai={c.tt - 0.7} /><Eu c={c} cam={cam} f={g} /></> }; };
// 1.1b · da serra oposta: a cidade inteira e ele, em pé
const a2 = (c: Ctx): SaidaC => { const u0 = T("1.1", "montanha") - T("1.1"), cam: Cam = { p: [-128 + 2.2 * c.tt, 33 + 0.8 * c.tt, 47], l: [-318, 48, -22], fov: 40 }; return { cam, faixa: 900, boke: 0, acesa: 0.24, exp: 1.42, tremor: tremor(c.tt, [[2.7 - u0, 0.03]]),
  nos: <><Lua8 cam={cam.p} az={PI + 0.27} el={0.29} r={0.15} /><Go c={c} cam={cam} f={(u) => levanta(u + u0)} cai={c.tt + u0 - 0.7} /><PoGig p={levanta(3).w.pos} t={c.tt + u0 - 1.0} k={0.8} /></> }; };
// 1.2 · «indo embora, de costas para você»: o primeiro passo, visto por cima do seu ombro
const a3 = (c: Ctx): SaidaC => { const cam: Cam = { p: [-202.9, 0.72, -1.9], l: [-240, 14.2, -7.0], fov: 44 }, g = (u: number): S => ({ p: seq(u, [[0, [F.espanto, { np: -0.3, ...both([0.12, -0.92, 0.06], "aberta") }]], [0.5, { m1: [0.34, 0.0, 0.7], np: -0.34 }, 0.5]]), w: { pos: [EU1[0], Y, -3.5], ry: O - 0.12 } }); return { cam, foco: 3.8, faixa: 400, boke: 0, acesa: ESCURA, exp: 1.12, sombra: { p: EU1, r: 7 }, tremor: tremor(c.tt, [[0.85, 0.05]]),
  nos: <><Lua8 cam={cam.p} az={AZ + 0.12} el={0.42} r={0.15} /><Go c={c} cam={cam} f={(u) => caminha(4 + 13 * u)} mato={0.35} casas={7} /><Eu c={c} cam={cam} f={g} q={700} /></> }; };
// 1.2b · na barra do moletom ainda há casinhas de luz acesa
const a4 = (c: Ctx): SaidaC => { const x = 24 + 13 * c.tt, G: V3 = [EM[0] - x, 0, EM[2]], cam: Cam = { p: [G[0] + 50, CHAO_G(G[0]) + 21, G[2] + 26], l: [G[0] + 2, CHAO_G(G[0]) + 25, G[2] - 1], fov: 42 }; return { cam, faixa: 900, boke: 0, acesa: ESCURA, exp: 1.12, nos: <><Lua8 cam={cam.p} az={PI + 0.66} el={0.3} r={0.2} /><Go c={c} cam={cam} f={(u) => caminha(24 + 13 * u)} mato={0.5} casas={9} /></> }; };

// 1.3 · três pulos. O armário de alguém: seis xícaras no ar, o pires que gira
const XIC = ["#ff6f5e", "#ffd23f", "#5fb8e8", "#ff9fc0", "#8fd06a", "#ffffff"];
const Xicara: React.FC<{ p: V3; r?: V3; c: string }> = ({ p, r, c }) => arte2() ? <XicaraArte p={p} r={r} c={c} /> : <group position={p} rotation={r}><TM geo={GEO.cyl} c="#ffffff" p={[0, 0.008, 0]} s={[0.17, 0.014, 0.17]} ol={0.7} /><TM geo={GEO.cyl} c={c} p={[0, 0.065, 0]} s={[0.105, 0.1, 0.105]} ol={0.8} /><mesh position={[0, 0.116, 0]} rotation={[-PI / 2, 0, 0]}><circleGeometry args={[0.044, 24]} /><meshBasicMaterial color="#6a3a52" /></mesh><TM geo={GEO.tor} c={c} p={[0.064, 0.065, 0]} s={[0.06, 0.065, 0.06]} ol={0.7} /></group>;
const BAQUE = 0.34;
const a5 = (c: Ctx): SaidaC => { const u = c.tt - BAQUE, cam: Cam = { p: [0.16, 1.62, 1.34], l: [0, 1.52, 0], fov: 34 }, alto = (i: number) => (u < 0 ? 0 : Math.max(0, 1.25 * (u - 0.012 * i) - 4.2 * (u - 0.012 * i) ** 2) * (0.75 + 0.5 * rnd(i * 3))); return deNoite(cam, <>
  {arte2() ? <EstanteXic pula={alto(8)} /> : <><Cx s={[2.4, 2.2, 0.06]} p={[0, 1.5, -0.24]} c="#4fb8a4" rd={0.01} />{[1.28, 1.8].map((y) => <Cx key={y} s={[1.5, 0.045, 0.34]} p={[0, y, -0.06]} c="#e0a05a" rd={0.012} />)}{[-0.76, 0.76].map((x) => <Cx key={x} s={[0.05, 1.0, 0.34]} p={[x, 1.6, -0.06]} c="#c97f3c" rd={0.012} />)}</>}
  {XIC.map((k, i) => <Xicara key={i} c={k} p={[-0.55 + (i % 4) * 0.36 + (i > 3 ? 0.2 : 0), (i > 3 ? 1.825 : 1.303) + alto(i), 0]} r={[0.5 * Math.sin(u * 7 + i) * cl(alto(i) * 8), i, 0.5 * Math.cos(u * 6 + i) * cl(alto(i) * 8)]} />)}
  {arte2() ? null : <Cx s={[0.2, 0.26, 0.12]} p={[-0.52, 1.955 + alto(8) * 0.6, -0.04]} r={[0, 0.2, 0.15 * cl(alto(8) * 6)]} c="#ff9f43" rd={0.02} />}</>, { alvo: [0, 1.5, 0], r: 1.4, foco: 1.35, faixa: 0.9, tremor: tremor(c.tt, [[BAQUE, 0.07]]), frente: 1.5 }); };
// o gato, dormindo no teto do carro: as quatro patas no ar
const CAR: V3 = [-196.4, 0.03, -6.9];
const a6 = (c: Ctx): SaidaC => { const u = c.tt - BAQUE, h = u < 0 ? 0 : Math.max(0, 3.4 * u - 5.4 * u * u), cam: Cam = { p: [-200.6, 1.35, -3.6], l: [-196.6, 1.62, -6.8], fov: 34 }; return { cam, foco: 5.2, faixa: 3, acesa: ESCURA + 0.15, exp: 1.15, sombra: { p: CAR, r: 6 }, tremor: tremor(c.tt, [[BAQUE, 0.06]]),
  nos: <><group position={[0, 0.09 * Math.max(0, kick(u, 14, 5)), 0]}><Peca nome="carro6" f={(o) => carro(o, 6)} p={CAR} r={[0, PI, 0.03 * kick(u, 18, 6)]} /></group><Gato p={[CAR[0] - 0.05, CAR[1] + 1.5 + h, CAR[2] + 0.1]} ry={-0.7} s={1.15} t={c.t} sus={u > 0 ? 1 : 0} dorme={u < 0} r={[0, -0.7, 0.35 * cl(h * 3)]} />{[0, 1, 2].map((i) => <Poeira key={i} p={[CAR[0] - 1 + i, 0.05, CAR[2] + 0.8]} t={u} s={0.25} />)}</> }; };
// a cidade inteira, de cima, dá um pulo; as janelas começam a acender
const a7 = (c: Ctx): SaidaC => { const u = c.tt - BAQUE, x = 50 + 13 * c.tt, h = u < 0 ? 0 : Math.max(0, 9 * u - 22 * u * u), cam: Cam = { p: [-104, 62 - h, 60], l: [-280, 35 - h, -18], fov: 41 }; return { cam, faixa: 900, boke: 0, acesa: mix(0.22, 0.6, sm(0.5, 1.4, u)), exp: 1.45, tremor: tremor(c.tt, [[BAQUE + 0.42, 0.06]]),
  nos: <><Lua8 cam={cam.p} az={PI + 0.5} el={0.3} r={0.13} /><Go c={c} cam={cam} f={() => caminha(x)} mato={0.3} casas={5} /><PoGig p={caminha(50 + 13 * BAQUE).w.pos} t={u} /></> }; };

// 1.4 · a mão enorme do escuro fecha ao lado da sua orelha
const RE = O + 0.12;
const olhaLa = (u: number): S => ({ p: seq(u, [[0, [F.determinado, { np: -0.12, gy: 0.35, ...both([0.16, -0.86, 0.1], "punho") }]], [0.82, [F.determinado, { gx: 0.6, gy: 0.05, ny: 0.22, mc: 0.75 }], 0.12], [1.25, [F.determinado, { gx: 0, gy: 0.35, ny: 0 }], 0.2]]), w: { pos: EU1, ry: O } });
const punho = (u: number): V3 => [EU1[0] - 0.12, 1.16 + 0.025 * Math.sin(u * 7) - 0.03 * sm(0.5, 0.8, u), EU1[2] - 0.92];
const a8 = (c: Ctx): SaidaC => { const f = sm(0.6, 0.86, c.tt), cam: Cam = { p: [-208.75, 1.18, -2.98], l: [-206, 1.06, -3.2], fov: 34 }; return { cam, foco: 2.75, faixa: 1.4, acesa: ESCURA, exp: 1.18, sombra: { p: EU1, r: 5 }, nos: <><pointLight position={[-209.6, 2.4, -1.6]} color="#dfe4ff" intensity={9} distance={7} /><Eu c={c} cam={cam} f={olhaLa} q={1500} />
  <Escuro p={ESC1} ry={RE} t={c.t} manga={6} ol={[0, 0.2]} m1={de(punho(c.tt), ESC1, RE)} h1={f > 0.5 ? "punho" : "aberta"} m0={[-0.8, 0.95, 0.4]} h0="punho" treme={0.35 * f} /></> }; };
// …e o rosto dele, lá em cima, não está bravo: está preocupado
const a9 = (c: Ctx): SaidaC => { const cam: Cam = { p: [-209.1, 1.75 + 0.05 * c.tt, -3.7], l: [-205.1, 2.56, -4.7], fov: 27 }, z = sm(0.55, 0.8, c.tt); return { cam, foco: 3.9, faixa: 1.4, acesa: ESCURA, exp: 1.18, sombra: { p: ESC1, r: 5 }, nos: <><pointLight position={[-209, 3.4, -2.4]} color="#dfe4ff" intensity={9} distance={7} /><Escuro p={ESC1} ry={RE + 0.12} t={c.t} manga={6} br={0.85} ab={0.95} ol={[mix(0, 0.75, z), mix(0.35, -0.5, z)]} cab={[0.05 * z, 0, 0.35 * z]} m1={de(punho(c.tt + 1.2), ESC1, RE + 0.12)} h1="punho" m0={[-0.62, 1.35, 0.55]} h0="punho" treme={0.3} /></> }; };
// 1.5 · o trovão late; a juba acende a rua; ele mesmo se assusta
const a10 = (c: Ctx): SaidaC => { const b = T("1.5", "late") - (c.t - c.tt), u = c.tt - b, lz = u < 0 ? 0 : Math.exp(-u * 3.4) * (0.75 + 0.25 * Math.cos(u * 38)), s = sm(0.42, 0.52, u), cam: Cam = { p: [-209.2, 0.95, -0.35], l: [-205.4, 0.98, -1.35], fov: 32 }; return { cam, foco: 3.8, faixa: 2.4, acesa: ESCURA, exp: 1.15, sombra: { p: TRO1, r: 5 }, tremor: tremor(c.tt, [[b, 0.07]]),
  nos: <><pointLight position={[-206.6, 1.8, -0.6]} color="#ffe89a" intensity={1.5 + 24 * lz} distance={14} /><Trovao p={[TRO1[0] - 0.12 * cl(u * 9) * (1 - s), Y + 0.32 * Math.max(0, kick(u, 13, 6)), TRO1[2]]} ry={O + 0.32} t={c.t} luz={lz} bo={u < -0.12 ? 0.25 : u < 0 ? 0.05 : mix(1, 0.12, s)} br={mix(-0.7, 0.8, s)} ab={mix(0.9, 1.2, s)} ol={[mix(-0.1, 0.5 * Math.sin(u * 16), s), mix(0.3, 0, s)]} />
    <Eu c={c} cam={cam} q={700} f={(q) => ({ p: seq(q, [[0, [F.determinado, both([0.16, -0.86, 0.1], "punho")]], [b, [F.susto, { np: -0.1, y: 0.05, sh: 0.7, ...both([0.4, -0.5, 0.3], "aberta") }], 0.07, "out"], [b + 0.6, [F.sorriso, { gx: 0.7, ny: 0.35, y: 0, sh: 0, ...both([0.16, -0.86, 0.1], "punho") }], 0.2]]), w: { pos: [EU1[0] + 0.5, Y, -2.95], ry: O + 0.1 } })} /></> }; };
// 1.6 · de mão em mão, rente à fila
const a11 = (c: Ctx): SaidaC => { const x = mix(-200.6, -188.2, sm(-0.25, c.d + 0.3, c.tt)), cam: Cam = { p: [x - 1.3, 0.98, 2.1], l: [x + 0.7, 0.92, -2.8], fov: 40 }; return { cam, foco: 5.0, faixa: 3.4, acesa: ESCURA + 0.1, exp: 1.2, sombra: { p: [x, 0, -2.8], r: 9 }, nos: <><pointLight position={[x - 2, 3.6, 2.4]} color="#e6e2ff" intensity={14} distance={11} /><Fila t={c.t} onde={naFila(c.t)} some={(i) => Math.abs(rota(POS[i]).p[0] - x) > 7} ol={(i) => [0.5 * Math.sin(c.t * 0.9 + i * 1.9) - 0.3, 0.1]} bo={(i) => 0.2 + 0.5 * rnd(i)} /></> }; };
// …que dobra a esquina
const a12 = (c: Ctx): SaidaC => { const cam: Cam = { p: [-188.4 + 0.6 * c.tt, 7.4 + 0.4 * c.tt, -1.6], l: [-177.6, 0.3, 1.9], fov: 46 }; return { cam, faixa: 80, boke: 0, acesa: ESCURA + 0.12, exp: 1.2, sombra: { p: [-181, 0, 3], r: 18 }, nos: <><pointLight position={[-184, 7, 1]} color="#cfd4ff" intensity={60} distance={30} /><Fila t={c.t} onde={naFila(c.t)} some={(i) => rota(POS[i]).p[0] < -199} ol={(i) => [0.5 * Math.sin(c.t * 0.9 + i * 1.9), 0.1]} bo={(i) => 0.2 + 0.5 * rnd(i)} /></> }; };
// …e o último, o pãozinho, correndo para alcançar a meia
const FIM_F = rota(POS[POS.length - 1]).p;
const a13 = (c: Ctx): SaidaC => { const u = sm(0.0, 0.95, c.tt), z = mix(FIM_F[2] + 3.1, FIM_F[2] + 0.72, u), y = 0.07 * Math.abs(Math.sin(c.tt * 17)) * (1 - 0.7 * u), n = FILA.length - 1, cam: Cam = { p: [ESQ - 2.5, 0.46, FIM_F[2] + 1.75], l: [ESQ, 0.34, FIM_F[2] + 0.75], fov: 38 }, mm: V3 = [ESQ - 0.05, 0.27, FIM_F[2] + 0.42], pr = u > 0.9; return { cam, foco: 2.6, faixa: 1.2, acesa: ESCURA + 0.1, exp: 1.2, sombra: { p: FIM_F, r: 4 }, nos: <><pointLight position={[ESQ - 2.6, 1.8, FIM_F[2] + 2.4]} color="#ffe9cf" intensity={5} distance={6} />
  <Fila t={c.t} onde={naFila(c.t)} some={(i) => i < n - 4} ol={(i) => (i === n ? [0.8, -0.6] : [0, 0.1])} ate={mm} /><Pao p={[ESQ - 0.02, Y + y, z]} s={1.5} ry={mix(-PI + 0.9, -PI / 2, u)} t={c.t} m1={pr ? undefined : [0.12, 0.24, 0.2]} m0={pr ? de(mm, [ESQ - 0.02, Y, z], -PI / 2, 1.5) : [-0.14, 0.26, 0.2]} ol={[0.2, 0.7]} bo={0.5 * (1 - u)} vapor={1} /></> }; };

// 1.7 · «todos os medos que você já teve»: um dente mole, um telefone que toca
const retrato = (q: string, k = 0) => (c: Ctx) => { const i = FILA.findIndex((f, n) => n > 3 && f.q === q && rota(POS[n]).p[0] < ESQ - 3), P = rota(POS[i]).p, h = q === "telefone" ? 0.56 : 0.62, cam: Cam = { p: [P[0] - 0.35 + 0.1 * c.tt, h + 0.16, P[2] + 2.05 - 0.12 * c.tt], l: [P[0] + 0.03, h + 0.02, P[2]], fov: 36 }; return { cam, foco: 2.0, faixa: 1.0, boke: 2, acesa: ESCURA + 0.1, exp: 1.22, sombra: { p: P, r: 4 }, nos: <><pointLight position={[P[0] - 1.6, 1.9, P[2] + 2.2]} color="#fff0dc" intensity={6} distance={6} /><Fila t={c.t} onde={(n) => { const w = naFila(c.t)(n); return n === i ? { p: [w.p[0], Y + (k ? 0.05 * Math.abs(Math.sin(c.tt * 26)) : 0), w.p[2]], ry: 0.05 } : w; }} some={(n) => Math.abs(n - i) > 3} ol={(n) => (n === i ? [0.7 * Math.sin(c.tt * 5), 0] : [n < i ? 0.8 : -0.8, -0.1])} bo={(n) => (n === i ? 0.4 + 0.5 * Math.abs(Math.sin(c.tt * 9)) : 0.15)} br={0.25} /></> }; };

// 1.8 · «muda de lado»: um a um, eles se viram para o gigante
export const TROPA: { q: NaFila; p: [number, number] }[] = [{ q: { q: "ralo", s: 0.95 }, p: [2.2, -7.6] }, { q: { q: "elevador", s: 0.9 }, p: [2.6, 2.4] }, { q: { q: "olhos", s: 0.95 }, p: [3.6, 5.3] }, { q: { q: "aranha", s: 1.0 }, p: [1.2, 4.1] }, ...Array.from({ length: 26 }, (_, i) => ({ q: { q: FILA[4 + i].q, s: FILA[4 + i].s } as NaFila, p: [5.4 + Math.floor(i / 7) * 2.0 + 0.5 * rnd(i), -7.6 + (i % 7) * 1.75 + (Math.floor(i / 7) % 2) * 0.8 - 0.2] as [number, number] }))];
export const Tropa: React.FC<{ c: Ctx; vira: (i: number) => number; pula?: (i: number) => number; ol?: [number, number]; bravo?: number }> = ({ c, vira, pula = () => 0, ol = [0, 0.1], bravo = 0 }) => <>{TROPA.map(({ q, p }, i) => { const v = vira(i); return <Um key={i} f={q} p={[EU1[0] + p[0], Y + tique(i, c.t) + pula(i), EU1[2] + p[1]]} ry={mix(O + (i % 2 ? 1.9 : -1.9), O, v)} t={c.t + i * 0.37} ol={v > 0.6 ? ol : [i % 2 ? -0.9 : 0.9, -0.1]} br={-0.6 * bravo} bo={0.2 + 0.7 * bravo} />; })}</>;
const a14 = (c: Ctx): SaidaC => { const v0 = T("1.8", "muda") - (c.t - c.tt), vv = (d: number) => sm(v0 + d, v0 + d + 0.24, c.tt), cam: Cam = { p: [-212.6 + 0.25 * c.tt, 2.35, -1.2], l: [-204.5, 1.15, -2.9], fov: 40 }; return { cam, foco: 8.5, faixa: 9, boke: 0.6, acesa: ESCURA + 0.1, exp: 1.2, sombra: { p: [-203, 0, -2.8], r: 11 }, nos: <><pointLight position={[-211, 5, 0]} color="#dfe2ff" intensity={46} distance={24} /><Tropa c={c} vira={(i) => vv(0.12 + i * 0.045)} ol={[0, 0.5]} />
  <Escuro p={ESC1} ry={mix(O + 1.2, O, vv(0))} t={c.t} manga={6} ol={[0, 0.4]} br={0.5} /><Trovao p={TRO1} ry={mix(O - 1.4, O, vv(0.06))} t={c.t} ol={[0, 0.5]} bo={0.3} /><Eu c={c} cam={cam} f={(u) => ({ p: P0(F.sorriso, { np: -0.12, gy: 0.4, ...both([0.3, -0.62, 0.14], "punho") }), w: { pos: EU1, ry: O + 0.02 * Math.sin(u) } })} q={1000} /></> }; };
// «eles lutam por você»: o exército avança para a câmera, um pisão só
const a15 = (c: Ctx): SaidaC => { const b = T("1.8", "lutam") - (c.t - c.tt), u = c.tt - b, cam: Cam = { p: [-211.6 + 0.12 * c.tt, 0.62, -2.6], l: [-204, 1.95, -2.9], fov: 46 }; return { cam, foco: 5.6, faixa: 9, boke: 0.5, acesa: ESCURA + 0.12, exp: 1.22, sombra: { p: [-204, 0, -2.8], r: 11 }, tremor: tremor(c.tt, [[b, 0.06]]), nos: <><pointLight position={[-210.4, 3.2, -1.2]} color="#ffe9cf" intensity={26} distance={16} /><Tropa c={c} vira={() => 1} ol={[0, 0.05]} bravo={sm(-0.1, 0.1, u)} pula={(i) => 0.34 * Math.max(0, kick(u + 0.26 - 0.006 * i, 11, 4)) * (u > -0.26 ? 1 : 0) * (u < 0.14 ? 1 : 0)} />
  <Escuro p={ESC1} ry={O + 0.1} t={c.t} manga={6} ol={[0.1, 0]} br={-0.3 * sm(-0.1, 0.1, u)} m0={[-0.95, mix(1.05, 2.1, sm(-0.2, 0.02, u)), 0.55]} m1={[0.95, mix(1.05, 2.1, sm(-0.2, 0.02, u)), 0.55]} h0="punho" h1="punho" /><Trovao p={[TRO1[0], TRO1[1] + 0.25 * Math.max(0, kick(u, 13, 6)), TRO1[2]]} ry={O + 0.2} t={c.t} bo={mix(0.3, 1, sm(-0.05, 0.05, u))} luz={u > 0 ? Math.exp(-u * 3) : 0} />
  <Eu c={c} cam={cam} q={1400} f={(q) => ({ p: seq(q, [[0, [F.sagaz, both([0.3, -0.62, 0.14], "punho")]], [b, [F.fogo, { ...both([0.3, -0.62, 0.14], "punho"), ag: 0.12, cp: 0.08, tu: -0.1 }], 0.1, "out"]]), w: { pos: EU1, ry: O } })} />{[0, 1, 2, 3, 4].map((i) => <Poeira key={i} p={[-206.6 + 0.4 * (i % 2), 0.05, -5.6 + i * 1.4]} t={u} s={0.45} />)}</> }; };

// 1.9 · o campeão, de cara cheia
export const CARA: Cam = { p: [-208.0, 0.7, -2.48], l: [-206, 1.2, -2.9], fov: 37 };
const campeao = (u: number): S => ({ p: seq(u, [[0, [F.sagaz, B.quadril, { np: -0.06, tu: 0.1 }]], [0.55, [F.alegre, B.quadril, { o0: 0.7, o1: 0.7, fe: 0.4, mc: 1, mw: 0.95, np: -0.16, cp: -0.16, tu: -0.12, nr: 0.05 }], 0.2], [1.5, { nr: -0.05, b0: 0.7, b1: 0.2 }, 0.2]]), w: { pos: EU1, ry: O + 0.1 } });
const a16 = (c: Ctx): SaidaC => ({ cam: CARA, foco: 1.75, faixa: 0.9, boke: 2.2, acesa: ESCURA + 0.1, exp: 1.2, sombra: { p: EU1, r: 5 }, nos: <><pointLight position={[-208.4, 1.9, -1.4]} color="#ffe9cf" intensity={3.4} distance={5} /><Eu c={c} cam={CARA} f={campeao} q={2000} /><Escuro p={[ESC1[0] + 1.3, Y, ESC1[2] - 0.05]} ry={O + 0.1} t={c.t} manga={6} ol={[0, 0.3]} br={0.5} /><Um f={{ q: "aranha", s: 0.9 }} p={[-203.2, Y, -0.7]} ry={O} t={c.t} /></> });
// 1.10 · o mesmo quadro; o foco vai para o escuro, que olha para o lado errado: a rua de trás, vazia
const a17 = (c: Ctx): SaidaC => { const f = sm(0.25, 0.6, c.tt), v = sm(0.05, 0.4, c.tt), n = c.tt + T("1.10") - T("1.9"); return { cam: CARA, foco: mix(1.75, 4.6, f), faixa: mix(0.9, 1.6, f), boke: 2.4, acesa: ESCURA + 0.1, exp: 1.2, sombra: { p: EU1, r: 5 }, nos: <><pointLight position={[-208.4, 1.9, -1.4]} color="#ffe9cf" intensity={3.4} distance={5} /><pointLight position={[-206.2, 3.6, -3.2]} color="#dfe4ff" intensity={6} distance={6} /><Eu c={c} cam={CARA} f={(u) => campeao(u + n - c.tt)} q={2000} /><Escuro p={[ESC1[0] + 1.3, Y, ESC1[2] - 0.05]} ry={mix(O + 0.1, O + 1.75, v)} t={c.t} manga={6} ol={[mix(0, 0.75, v), 0.05]} br={0.95} ab={1.05} cab={[0.06 * v, 0, 0]} /><Um f={{ q: "aranha", s: 0.9 }} p={[-203.2, Y, -0.7]} ry={O} t={c.t} /></> }; };

// 1.11 · um mês antes: a mesma cara, embaixo do cobertor
const CB: V3 = [-1.42, 0.5, -1.0], wB = { pos: CB, ry: 0.42, k: 0.56 };
const noCobertor = (perto: boolean) => (c: Ctx) => { const cam: Cam = perto ? { p: [-0.72, 1.06, 0.62], l: [-1.4, 1.13, -1.0], fov: 35 } : { p: [1.5, 1.35, 1.95], l: [-0.55, 0.85, -0.7], fov: 44 }, p0 = perto ? 0 : 1.9, tr = 0.012 * Math.sin(c.t * 57); return deNoite(cam, <><Quarto8 t={c.t} corpo={1} semEdre /><Manta8 p={[CB[0] + tr, 0.52, CB[2]]} ry={0.42} s={0.92} sobe={1} t={c.t} /><EuCasa c={c} cam={cam} q={perto ? 2000 : 900} f={(u) => ({ p: seq(u + p0, [[0, [F.nervoso, { ag: 0.96, f0: [0.12, 0.3, 0.6], f1: [0.12, 0.3, 0.6], m0: [-0.3, 0.02, 0.5], m1: [-0.3, 0.02, 0.5], h0: "punho", h1: "punho", sh: 0.9, tu: 0.75, gx: 0, gy: 0.05, np: 0.06 }]], [0.75, { gx: 0.85, ny: 0.1 }, 0.12], [1.5, { gx: -0.8, ny: -0.12 }, 0.12], [2.3, { gx: 0.9, gy: -0.1, ny: 0.35 }, 0.2]]), w: { ...wB, pos: [CB[0] + tr, CB[1], CB[2]] } })} /></>, { alvo: [-1.3, 0.7, -0.9], r: 2.2, foco: perto ? 1.75 : 3.6, faixa: perto ? 0.8 : 3, frente: 1.5 }); };

export const C01: Plano8[] = [
  pl("1.1", 0, a1, noite), pl("1.1b", T("1.1", "montanha"), a2, noite), pl("1.2", T("1.2") - 0.14, a3, noite), pl("1.2b", T("1.2", "costas") - 0.35, a4, noite),
  pc("1.3", T("1.3") - 0.14, a5), pl("1.3b", T("1.3", "cidade") - BAQUE + 0.05, a6, noite), pl("1.3c", T("1.3", "pulo") - BAQUE, a7, noite),
  pl("1.4", T("1.4") - 0.14, a8, noite), pl("1.4b", T("1.4", "fecha") + 0.1, a9, noite), pl("1.5", T("1.5") - 0.2, a10, noite),
  pl("1.6", T("1.6") - 0.2, a11, noite), pl("1.6b", T("1.6", "fila") - 0.1, a12, noite), pl("1.6c", Tf("1.6") - 0.5, a13, noite), pl("1.7", T("1.7") - 0.14, retrato("dente"), noite), pl("1.7b", T("1.7", "medos") + 0.1, retrato("telefone", 1), noite),
  pl("1.8", T("1.8") - 0.14, a14, noite), pl("1.8b", T("1.8", "agora") - 0.25, a15, noite), pl("1.9", T("1.9") - 0.14, a16, noite), pl("1.10", T("1.10") - 0.14, a17, noite),
  pc("1.11", T("1.11") - 0.14, noCobertor(true)), pc("1.11b", T("1.11", "banheiro") - 0.1, noCobertor(false))];
void HEROI; void mao; void kf; void Medinho; void M; void L0;
