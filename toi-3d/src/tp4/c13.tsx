// CENA 13 · a foto. Casa cheia de blá-blá-blá; o Teo sozinho na avenida, com dois chapéus; a família inteira sai atrás do cachorro.
import React from "react";
import { arte2 } from "../pecas/arte";
import { Enfeites } from "../pecas/festa/festa";
import { CopoNovo, PratoNovo } from "../pecas/comida/louca";
import { CoxinhaNova, PernilNovo, PratoFeito } from "../pecas/comida/feita";
import { ColherPauNova, TenisNovo } from "../pecas/noite/coisas";
import { Alguem } from "./util4";
import { PASSANTES, VELHINHO } from "../cidade/moradores";
import { AVO } from "../elenco/adultos";
import { VO } from "../elenco/avo";
import { DUDA, HEROI, LIA, TEO, TURMA } from "../elenco/gente";
import { MAE } from "../elenco/adultos";
import { AvoE, Mae } from "../elenco/objetos-adultos";
import { NaMao } from "../tp2b/coisas-c02";
import { Def, F, M, Pose, PoseP, REST, World, anda, corre, seq, soma } from "../v4/atuar";
import { Celular } from "../v4/coisas-l4b";
import { Poeira, tremor } from "../v4/efeitos";
import { Cozinha, LuzCozinha, MESA } from "./cozinha4";
import { PORTA7 } from "../v4/lugar-rua";
import { ell } from "../v4/coisas-l2";
import { GEO, Seg, TM, desenho } from "../v4/malha";
import { Cx } from "../v4/mundo";
import { PI, V3, cl, kick, mix, rnd, sm } from "../v4/num";
import { Cam, Ctx, Vivo } from "../v4/palco";
import type { Plano4, Saida4 } from "./Ep";
import { Bolhas, COR, TODAS, UmaBolha, enxame, falaBolhas } from "./bolha";
import { Noite, TeoFesta } from "./c01";
import { CasaFrente, LE, Y } from "./c02f";
import { Balsa } from "./c16";
import { Chapeu } from "./coisas";
import { S_REAL } from "./corre";
import { cabecaEm } from "./duplas";
import { Fogo, Fogos } from "./fogos";
import { Voa } from "./pombos";
import { Quase } from "./quase";
import { T, Tf } from "./tempo";
import { BALSA, CidadeQuieta, L, LuzCara, S, VIRADA, ZA, chaoAv, naCara, naRua, pl } from "./util4";

const TIO: Def = { ...PASSANTES[3], id: "tio-tp4" } as Def, TIA: Def = { ...PASSANTES[2], id: "tia-tp4" } as Def;
/** boca que não para: cada um no seu ritmo */
const fala = (t: number, i: number) => Math.max(0, Math.sin(t * (7.5 + 1.3 * rnd(i)) + i * 2)) * (0.65 + 0.35 * Math.sin(t * 1.1 + i));

// ---------------- 13.1 e 13.2 · a cozinha
/** perna de porco assada na travessa */
const Pernil1: React.FC<{ p: V3; s?: number; r?: V3 }> = ({ p, s = 1, r = [0, 0, 0] }) => <group position={p} rotation={r} scale={s}><TM geo={GEO.cyl} c="#f4efff" p={[0, 0.012, 0]} s={[0.46, 0.024, 0.34]} /><TM geo={GEO.sphM} c="#a8542a" p={[-0.02, 0.12, 0]} r={[0, 0, -0.18]} s={[0.32, 0.21, 0.22]} /><TM geo={GEO.sphM} c="#d98a4a" p={[-0.05, 0.16, 0.04]} s={[0.16, 0.1, 0.13]} noOl /><Seg a={[0.12, 0.11, 0]} b={[0.24, 0.17, 0]} r={0.022} c="#fff4dc" ol={0.8} />{[-1, 1].map((k) => <TM key={k} geo={GEO.sphM} c="#fff4dc" p={[0.25, 0.175, 0.018 * k]} s={0.045} ol={0.7} />)}{[0, 1, 2, 3].map((i) => <TM key={i} geo={GEO.sphM} c={i % 2 ? "#5fb84a" : "#ffb52e"} p={[-0.17 + 0.11 * i, 0.035, i % 2 ? 0.12 : -0.12]} s={0.05} ol={0.6} />)}</group>;
const Pernil: React.FC<{ p: V3; s?: number; r?: V3 }> = (p) => arte2() ? <PernilNovo {...p} /> : <Pernil1 {...p} />;
const Prato1: React.FC<{ p: V3; k: number }> = ({ p, k }) => <group position={p}><TM geo={GEO.cyl} c="#ffffff" p={[0, 0.008, 0]} s={[0.22, 0.016, 0.22]} />{k === 0 ? <><TM geo={GEO.sphM} c="#fff1c4" p={[-0.03, 0.035, 0]} s={[0.1, 0.06, 0.1]} ol={0.6} /><TM geo={GEO.sphM} c="#8a4a2a" p={[0.045, 0.028, 0.02]} s={[0.07, 0.04, 0.06]} ol={0.6} /></> : k === 1 ? [0, 1, 2, 3, 4].map((i) => <TM key={i} geo={GEO.sphM} c={["#a83a6a", "#5fb84a"][i % 2]} p={[0.05 * Math.cos(i * 1.26), 0.035, 0.05 * Math.sin(i * 1.26)]} s={0.045} ol={0.6} />) : <TM geo={GEO.capo} c="#e8a24a" p={[0, 0.04, 0]} r={[0, 0, PI / 2]} s={[0.06, 0.07, 0.06]} ol={0.7} />}</group>;
const Prato: React.FC<{ p: V3; k: number }> = (p) => arte2() ? <group position={p.p}>{p.k === 0 ? <PratoFeito s={1.1} ry={p.p[0] * 5} sem={Math.round(p.p[0] * 10) + 9} c={p.p[0] < 0 ? "#e8386a" : "#2f6fd0"} /> : <><PratoNovo s={1.1} c={p.k === 1 ? "#f0a020" : "#8a4fd0"} />{p.k === 1 ? <PratoFeito s={0.95} cheio={0.45} ovo={false} prato={false} ry={p.p[0] * 9} sem={4} /> : <CoxinhaNova p={[0, 0.012, 0]} r={[0, 0.6, 0]} s={1} mordida farelo />}</>}</group> : <Prato1 {...p} />;
type Pes = { d: Def; x: number; z: number; ry: number; i: number; o: (t: number) => PoseP; k?: number };
const FAM: Pes[] = [{ d: LIA, x: -1.3, z: 0.05, ry: PI / 2, i: 1, o: (t) => ({ ...F.alegre, m0: M.altoV, h0: "aberta", m1: [-0.2, -0.1, 0.6], ny: 0.3 * Math.sin(t * 1.4) }) }, { d: TIO, x: -0.62, z: -0.98, ry: 0.35, i: 2, o: (t) => ({ ...F.gargalha, m0: [-0.12, 0.62, 0.42], m1: [-0.12, 0.62, 0.42], h0: "aberta", h1: "aberta", np: -0.1 }) }, { d: TIA, x: 1.18, z: -0.9, ry: -0.55, i: 4, o: (t) => ({ ...F.prosa, m0: [0.4, 0.1 + 0.15 * Math.sin(t * 5), 0.5], h0: "aberta", m1: M.quadril, h1: "punho" }) }, { d: VELHINHO, x: 1.42, z: 0.1, ry: -PI / 2, i: 5, o: (t) => ({ ...F.sorriso, m1: [-0.1, -0.1, 0.62], h1: "punho", ny: 0.25 * Math.sin(t) }) }, { d: TURMA[6], x: -0.95, z: 0.85, ry: 2.3, i: 6, o: (t) => ({ ...F.alegre, m0: [0.3, 0.2 + 0.2 * Math.sin(t * 6), 0.5], h0: "aberta" }) }];
const festa = (c: Ctx, cam: Cam, nos: React.ReactNode, o: Partial<Saida4> = {}): Saida4 => ({ cam, luz: <><LuzCozinha hora="noite" alvo={[0, 0.7, 0]} r={2.8} amb={1.15} />{arte2() ? null : <pointLight position={[0, 1.75, 0.1]} intensity={3} decay={1.2} distance={5} color="#ffd9a0" />}</>, nos: <><Cozinha t={c.t} hora="noite" cam={cam.p} mesa="toalha" festa relogio={11.5} />{arte2() ? <Enfeites t={c.t} /> : null}{nos}</>, vin: 0.24, boke: 1.6, ...o });
const Gente: React.FC<{ c: Ctx; cam: Cam; q?: number; sem?: number[] }> = ({ c, cam, q = 700, sem = [] }) => <>{FAM.filter((g) => !sem.includes(g.i)).map((g) => <Alguem key={g.i} d={g.d} at={(t) => ({ p: soma({ ...seq(1, [[0, [g.o(t)]]]), mo: 0.08 + 0.6 * fala(t, g.i) } as Pose, { nr: 0.07 * Math.sin(t * 2.2 + g.i * 2), cr: 0.04 * Math.sin(t * 1.6 + g.i) }), w: { pos: [g.x, 0, g.z], ry: g.ry } })} t={c.t} cam={cam.p} seed={g.i + 3} q={q} />)}
  <AvoE at={(t) => ({ p: soma({ ...seq(1, [[0, [F.sorriso, { m0: [0.15, 0.25 + 0.1 * Math.sin(t * 5), 0.6], h0: "punho", m1: M.quadril, h1: "punho" }]]]), mo: 0.08 + 0.55 * fala(t, 3) } as Pose, { nr: 0.06 * Math.sin(t * 2.6) }), w: { pos: [0.3, 0, -1.02], ry: -0.1 } })} t={c.t} t0={c.t - c.tt} cam={cam.p} q={q} />
  {([[-0.74, 0.12, 0], [-0.3, -0.26, 1], [0.32, -0.22, 0], [0.76, 0.1, 2], [0.2, 0.28, 1]] as const).map(([x, z, k], i) => <Prato key={i} p={[x, MESA + 0.002, z]} k={k} />)}{[-0.5, 0.05, 0.55].map((x, i) => <Chapeu key={i} p={[x, MESA + 0.005, 0.1 - 0.12 * i]} s={0.2} cor={i as 0 | 1 | 2} />)}</>;
const cheia = (t: number, seed = 1, n = 110) => enxame(t, n, [[-2.3, 0.85, -1.7], [2.3, 2.42, 1.0]], TODAS, { r: [0.07, 0.19], sobe: 0.16, seed });
// de debaixo da mesa até o teto: ele, os pés de todo mundo, a mesa, a família, as bolhas
const a1 = (c: Ctx) => { const u = sm(0.9, c.d - 0.25, c.tt), cam: Cam = { p: [mix(0.15, 0.25, u), mix(0.3, 1.62, u), mix(1.75, 2.62, u)], l: [mix(0.05, 0, u), mix(0.27, 1.0, u), -0.2], fov: mix(36, 48, u) }, tm = T("13.1", "comida") - (c.t - c.tt), pr = sm(tm - 1.3, tm + 0.3, c.tt); return festa(c, cam, <><Gente c={c} cam={cam} /><Quase t={c.t} s={S_REAL.quase} pose="deita" p={[-0.12, 0, 0.18]} ry={0.3} rabo={0.4} cab={[0.08, 0.25 * Math.sin(c.t * 0.9), 0.05]} f={{ palp: 0.35, sorri: 0.35, gx: 0.6 * Math.sin(c.t * 1.3), gy: 0.3, sb: 0.4 }} />
  <Pernil p={[mix(-0.55, 0.5, pr), 1.5 + 0.12 * Math.sin(pr * PI), mix(-0.55, -0.35, pr)]} r={[0, 0.3, 0.08 * Math.sin(c.t * 7)]} /><Bolhas t={c.t} lista={cheia(c.t)} /></>, { foco: mix(1.6, 2.9, u), faixa: mix(1.2, 3.2, u) }); };
/** a foto na tela do celular, miúda: ele, a rua escura e os dois chapéus */
const fotoT = () => desenho("tp4-foto", 0.07, 0.14, 2600, (g) => { g.fillStyle = "#2a2f78"; g.fillRect(-0.035, -0.07, 0.07, 0.14); g.fillStyle = "#4a4470"; g.beginPath(); g.moveTo(-0.035, 0.07); g.lineTo(-0.006, 0.0); g.lineTo(0.012, 0.0); g.lineTo(0.035, 0.05); g.lineTo(0.035, 0.07); g.fill(); g.fillStyle = "#ffd27a"; for (const [x, y] of [[-0.026, -0.02], [-0.016, -0.012], [0.026, -0.024], [0.018, -0.014]]) { ell(g, x, y, 0.0022, 0.0022); g.fill(); }
  const cone = (x: number, y: number, a: string, b: string) => { g.fillStyle = a; g.strokeStyle = "#1a1530"; g.lineWidth = 0.0012; g.beginPath(); g.moveTo(x, y - 0.03); g.lineTo(x + 0.011, y); g.lineTo(x - 0.011, y); g.closePath(); g.fill(); g.stroke(); g.fillStyle = b; ell(g, x, y - 0.03, 0.004, 0.004); g.fill(); };
  g.fillStyle = "#e8453b"; g.strokeStyle = "#1a1530"; g.lineWidth = 0.0014; g.beginPath(); g.ellipse(0.008, 0.062, 0.017, 0.02, 0, 0, PI * 2); g.fill(); g.stroke(); g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(0.008, 0.026, 0.018, 0.018, 0, 0, PI * 2); g.fill(); g.stroke(); g.fillStyle = "#1a1530"; for (const x of [0.002, 0.014]) { ell(g, x, 0.025, 0.002, 0.003); g.fill(); } g.beginPath(); g.arc(0.008, 0.031, 0.005, 0.2, PI - 0.2); g.stroke(); cone(0.008, 0.01, "#ffc42e", "#e63b2e"); cone(-0.021, 0.012, "#17a38f", "#ffe88a"); });
// 13.2 · o celular treme, anda sozinho até a beira, e cai na sua mão
const a2 = (c: Ctx) => { const treme = [0.1, 0.62, 1.14].reduce((s, b) => s + (c.tt > b && c.tt < b + 0.34 ? 1 : 0), 0), an = [0.1, 0.62, 1.14].reduce((s, b) => s + cl((c.tt - b) / 0.34), 0) / 3, q = sm(1.55, 1.72, c.tt), B: V3 = [0.62, MESA + 0.012, 0.18], pf: V3 = [0.62 + 0.012 * treme * Math.sin(c.tt * 160), B[1], mix(0.18, 0.485, an)], ps: V3 = q > 0 ? [0.62, mix(B[1], 0.62, sm(1.72, 2.0, c.tt)) - 0.1 * Math.sin(q * PI) * (1 - sm(1.72, 1.8, c.tt)), mix(0.485, 0.62, q)] : pf, rx = -PI / 2 + 0.9 * q - 0.35 * Math.sin(q * PI), cam: Cam = { p: [1.02, 0.98, 1.24 - 0.03 * c.tt], l: [0.6, 0.53, 0.36], fov: 34 };
  const at = L(c, (u) => ({ p: seq(u, [[0, [F.espanto, { np: 0.35, gy: 0.5, mo: 0.06 }]]]), w: { pos: [0.5, 0, 1.12], ry: PI - 0.25, w1: [[ps[0] - 0.01, ps[1] - 0.12, ps[2] - 0.01], sm(1.3, 1.6, u)] } as World }));
  return festa(c, cam, <><Gente c={c} cam={cam} q={400} sem={[6]} /><Celular p={ps} r={[rx, 0.05 * treme * Math.sin(c.tt * 130), 0.12]} s={1.5} tela={fotoT()} /><pointLight position={[ps[0], ps[1] + 0.2, ps[2]]} intensity={0.5 + 0.4 * treme} distance={0.9} color="#9ad0ff" /><Copo2 p={[0.86, MESA, 0.3 + 0.004 * treme * Math.sin(c.tt * 150)]} /><Alguem d={HEROI} at={at} t={c.t} cam={cam.p} seed={7} q={1200} /><Bolhas t={c.t} lista={cheia(c.t, 7, 50)} /></>, { foco: [ps[0], ps[1], ps[2]], faixa: 0.45, boke: 2.4, tremor: [0, 0.0025 * treme * Math.sin(c.tt * 150), 0] }); };
const Copo21: React.FC<{ p: V3 }> = ({ p }) => <group position={p}><TM geo={GEO.cyl} c="#ff8a3d" p={[0, 0.045, 0]} s={[0.075, 0.09, 0.075]} /><TM geo={GEO.cyl} c="#fff4e0" p={[0, 0.095, 0]} s={[0.082, 0.014, 0.082]} ol={0.6} /></group>;
const Copo2: React.FC<{ p: V3 }> = (p) => arte2() ? <CopoNovo p={p.p} s={1.05} liq="suco" cheio={0.8} /> : <Copo21 {...p} />;

// ---------------- 13.3 · a foto: parada no tempo. O outro chapéu está na altura de alguém que não está
const XT = -121, YT = chaoAv(XT), TF = 96.4; // o instante congelado do piscar e do vento
const HAT2: V3 = [XT - 0.02, YT + 1.4, ZA - 0.82];
const teoFoto = (cam: Cam): S => ({ p: seq(1, [[0, [F.alegre, { mc: 0.8, mw: 0.62, mo: 0, o0: 1, o1: 1, fe: 0, b0: -0.05, b1: 0.25, np: -0.04, ny: -0.06, nr: -0.08, m1: M.frente, h1: "punho", h0: "pinca", cr: 0.05 }]]]), w: { pos: [XT, YT, ZA + 0.12], ry: -PI / 2, w0: [[HAT2[0], HAT2[1] + 0.02, HAT2[2]], 1], w1: [[cam.p[0] + 0.05, cam.p[1] - 0.5, cam.p[2] + 0.75], 1] } });
const CAMF: Cam = { p: [XT - 1.72, YT + 1.46, ZA - 0.18], l: [XT, YT + 1.24, ZA - 0.3], fov: 52 };
/** moldura do celular e a marca de foto (nenhuma letra) */
const Moldura: React.FC<{ k: number; flash: number }> = ({ k, flash }) => <><div style={{ position: "absolute", inset: 0, border: `${mix(46, 0, k)}px solid #17132c`, borderRadius: 90, boxShadow: `0 0 0 400px #17132c`, boxSizing: "border-box", opacity: k < 1 ? 1 : 0 }} /><div style={{ position: "absolute", inset: 0, background: "#fff", opacity: flash }} /></>;
const foto = (cam: Cam, k0: number, k1: number) => (c: Ctx): Saida4 => { const k = mix(k0, k1, sm(0, c.d, c.tt)), at = () => teoFoto(CAMF); return naRua({ p: [mix(CAMF.p[0], cam.p[0], k), mix(CAMF.p[1], cam.p[1], k), mix(CAMF.p[2], cam.p[2], k)], l: [mix(CAMF.l[0], cam.l[0], k), mix(CAMF.l[1], cam.l[1], k), mix(CAMF.l[2], cam.l[2], k)], fov: mix(CAMF.fov, cam.fov, k) }, <><CidadeQuieta cam={CAMF.p} t={TF} /><LuzCara de={[XT - 4, 2.4, ZA + 0.6]} a={[XT, 1.1, ZA]} k={1.35} c="#fff4e4" /><TeoFesta at={at} t={TF} cam={CAMF.p} q={1700} segura={false} fone={false} /><Chapeu p={HAT2} r={[0.05, 0, -0.06]} s={0.5} cor={1} /></>, { foco: 1.8, faixa: 1.6, boke: 1.8, vin: 0.3, dom: <Moldura k={k0 === 0 && k1 === 0 ? 0 : 1} flash={k0 === 0 && k1 === 0 ? 0.85 * Math.exp(-c.tt * 7) : 0} />, rua: { sombra: { p: [XT, 1, ZA], r: 3 } } }); };
const CAB: Cam = { p: [XT - 1.55, YT + 1.6, ZA + 0.2], l: [XT, YT + 1.42, ZA + 0.12], fov: 32 }, MAO: Cam = { p: [XT - 1.7, YT + 1.32, ZA - 0.7], l: [XT, YT + 1.2, ZA - 0.86], fov: 33 };

// 13.4 · foto, você entende: as duas bolhas de terça passam na sua frente, com os dois chapéus dentro
const a4 = (c: Ctx) => { const o = c.t - c.tt, pr = T("13.4", "prometeu") - o, v = sm(1.2, pr, c.tt), ce = sm(pr - 0.1, pr + 0.15, c.tt), cam: Cam = { p: [0.36 + 0.02 * c.tt, 1.12, -0.42], l: [0.5, 1.05, 1.12], fov: 36 };
  const at = L(c, (u) => ({ p: soma(seq(u, [[0, [F.sorriso, { np: 0.32, gy: 0.7, m1: [-0.1, -0.05, 0.62], h1: "punho", m0: [0.1, -0.6, 0.4], mw: 0.3 }]], [1.15, [F.neutro, { np: 0.12, gy: 0.1, ny: 0.1, m1: [-0.1, -0.15, 0.6], h1: "punho" }], 0.3], [pr - 0.12, [F.espanto, { np: -0.02, gy: -0.1, mo: 0.18, mw: 0.3, a0: 0.4, a1: 0.4, o0: 1.3, o1: 1.3 }], 0.14]]), { nr: 0.02 * Math.sin(u * 2) }), w: { pos: [0.5, 0, 1.12], ry: PI + 0.05 } })), s = at(c.t);
  const b = (k: number): UmaBolha => ({ p: [0.5 + (k ? 0.36 : -0.36) - (k ? 1 : -1) * 0.12 * v, 1.0 + 0.3 * v + 0.02 * Math.sin(c.t * 2 + k * 2), 0.42 + 0.03 * k], r: 0.17 * sm(0.8 + 0.15 * k, 1.4 + 0.15 * k, c.tt), c1: (k ? COR.teoV : COR.teoA)[0], c2: (k ? COR.teoV : COR.teoA)[1], seed: 5 + k * 3, pop: cl((c.tt - pr - 0.42 - 0.1 * k) / 0.16) }), bb = [b(0), b(1)];
  return festa(c, cam, <><Alguem d={HEROI} at={at} t={c.t} cam={cam.p} seed={7} q={2000} />{<NaMao d={HEROI} s={s} i={1} t={c.t} seed={7} r={[-0.6, PI, 0]}><Celular p={[0, 0.06, 0]} s={1.35} tela={fotoT()} /></NaMao>}<pointLight position={[0.5, 0.9, 0.75]} intensity={0.55} distance={0.9} color="#9ad0ff" />{bb.map((q, k) => ((q.pop ?? 0) > 0 || q.r < 0.03 ? null : <Chapeu key={k} p={[q.p[0], q.p[1] - 0.075 * (q.r / 0.17), q.p[2]]} r={[0.1, c.t, 0.08 * Math.sin(c.t * 3 + k)]} s={0.15 * (q.r / 0.17)} cor={k as 0 | 1} />))}<Bolhas t={c.t} lista={[...bb, ...cheia(c.t, 3, 24).map((q) => ({ ...q, p: [q.p[0], q.p[1] + 0.35, Math.max(1.7, q.p[2] + 2.2)] as V3 }))]} /></>, { foco: [0.5, 1.05, 0.9], faixa: 0.6, boke: 2.2, tremor: tremor(c.tt, [[pr, 0.008]]) }); void ce; };

// ---------------- 13.5 · a porta: você, o Quase atrás, e a família inteira atrás do Quase
const PX = -172 + PORTA7.x, ZR = -61.0, V5 = 3.1;
/** da porta à calçada e pela calçada para o leste, em metros andados */
const trilha = (m: number): { p: V3; ry: number } => { const R = 1.0, a = -66 + 0.7, reto = ZR - R - a, arco = (R * PI) / 2; if (m < reto) return { p: [PX, Y * sm(-62.5, -62.1, a + m), a + m], ry: 0 }; if (m < reto + arco) { const g = (m - reto) / R; return { p: [PX + R - R * Math.cos(g), Y, ZR - R + R * Math.sin(g)], ry: g }; } return { p: [PX + R + m - reto - arco, Y, ZR], ry: PI / 2 }; };
const Sapato1: React.FC = () => <group><Cx s={[0.09, 0.03, 0.2]} p={[0, 0, 0.02]} c="#ffffff" rd={0.012} /><TM geo={GEO.sphM} c="#2f7fd6" p={[0, 0.045, -0.02]} s={[0.1, 0.1, 0.15]} /><TM geo={GEO.sphM} c="#2f7fd6" p={[0, 0.03, 0.08]} s={[0.09, 0.06, 0.1]} /></group>;
const Sapato: React.FC = (p) => arte2() ? <TenisNovo /> : <Sapato1 {...p} />;
const ColherPau1: React.FC = () => <group><Seg a={[0, -0.06, 0]} b={[0, 0.24, 0]} r={0.014} c="#c98a4a" ol={0.8} /><TM geo={GEO.sphM} c="#c98a4a" p={[0, 0.29, 0]} s={[0.075, 0.1, 0.03]} /></group>;
const ColherPau: React.FC = (p) => arte2() ? <ColherPauNova /> : <ColherPau1 {...p} />;
const run = (m: number, a = 0.9, o: PoseP = {}): Pose => ({ ...REST, ...corre(m * 5.6, a), ...o }) as Pose;
/** a fila inteira; `m(i)` = metros que cada um já andou */
const Fila: React.FC<{ c: Ctx; cam: Cam; m: (i: number) => number }> = ({ c, cam, m }) => { const t = c.t, w = (i: number): World => { const q = trilha(m(i)); return { pos: q.p, ry: q.ry }; }, on = (i: number) => m(i) > 0, f = (i: number, p: Pose): S => ({ p: { ...p, mo: 0.1 + 0.6 * fala(t, i + 11) }, w: w(i) });
  const eu: S = { p: { ...run(m(0), 1), ...F.determinado, mo: 0.2, fe: 0, tu: 0.4, bags: 0 } as Pose, w: w(0) }, av = f(2, { ...REST, ...VO.anda(m(2) * VO.passo * 0.6), ...F.alegre, m0: [0.3, 0.75 + 0.06 * Math.sin(t * 14), 0.3], h0: "punho" } as Pose), li = f(3, { ...run(m(3), 1), ...F.alegre } as Pose), ma = f(4, { ...run(m(4), 0.8), ...F.espanto, m1: [0.2, 0.7 + 0.08 * Math.sin(t * 12), 0.35], h1: "punho" } as Pose), ti = f(5, { ...REST, ...anda(m(5) * 7, 1), ...F.forca, m0: [-0.1, 0.72, 0.4], m1: [-0.1, 0.72, 0.4], h0: "aberta", h1: "aberta" } as Pose), qQ = trilha(m(1)), hT = trilha(m(5)), at = (s: S) => () => s;
  return <>{on(0) ? <Alguem d={HEROI} at={at(eu)} t={t} cam={cam.p} seed={7} q={1000} /> : null}{on(1) ? <Quase t={t} s={S_REAL.quase} pose="quatro" p={[qQ.p[0], qQ.p[1] + 0.05 * Math.abs(Math.sin(m(1) * 4)), qQ.p[2]]} ry={qQ.ry} passo={[m(1) * 8, 1]} rabo={0.8} cab={[-0.08, 0, 0.05 * Math.sin(m(1) * 8)]} balanco={0.35 * Math.sin(m(1) * 8)} f={{ sorri: 0.9, abre: 0.3, sb: 0.4 }} /> : null}
    {on(2) ? <><AvoE at={at(av)} t={t} cam={cam.p} q={900} /><NaMao d={AVO} s={av} i={0} t={t} vida={0}><ColherPau /></NaMao></> : null}{on(3) ? <Alguem d={LIA} at={at(li)} t={t} cam={cam.p} seed={2} q={900} cabeca={<Chapeu p={[0, 0.5, -0.05]} r={[-0.1, 0, -0.15]} s={0.42} cor={2} />} /> : null}
    {on(4) ? <><Mae at={at(ma)} t={t} cam={cam.p} q={900} /><NaMao d={MAE} s={ma} i={1} t={t} vida={0} r={[0, 0.6, 0.3]}><Sapato /></NaMao></> : null}{on(5) ? <><Alguem d={TIO} at={at(ti)} t={t} cam={cam.p} seed={5} q={900} vida={0} /><Pernil p={[hT.p[0] + 0.3 * Math.sin(hT.ry), cabecaEm(TIO, ti)[1] + 0.34 + 0.02 * Math.sin(t * 14), hT.p[2] + 0.3 * Math.cos(hT.ry)]} r={[0, hT.ry, 0.12 * Math.sin(t * 7)]} s={1.15} /></> : null}
    <Bolhas t={t} lista={[[2, AVO, av, COR.avo], [3, LIA, li, COR.lia], [4, MAE, ma, COR.mae], [5, TIO, ti, COR.nora]].flatMap(([i, d, s, k]: any) => { const n = Math.floor(t * 5 + i), L0: UmaBolha[] = []; for (let j = 0; j < 7; j++) { const t0 = (n - j - i) / 5, u = t - t0, m0 = m(i) - V5 * u; if (m0 < 0.4 || u < 0) continue; const q = trilha(m0), h = naCara(d, s, [0, -0.2, 0.6])[1]; L0.push({ p: [q.p[0] + 0.4 * Math.sin(q.ry), h + 0.45 * u, q.p[2] + 0.4 * Math.cos(q.ry) + 0.1 * Math.sin(j + i)], r: (0.07 + 0.05 * rnd(n - j + i * 7)) * sm(0, 0.15, u), c1: k[0], c2: k[1], seed: n - j + i * 9, pop: cl((u - 1.0) / 0.2) }); } return L0; })} /></>; };
const noiteRua = (cam: Cam, c: Ctx, nos: React.ReactNode, alvo: V3, r = 6, porta = 1): Saida4 => naRua(cam, <><CidadeQuieta cam={cam.p} t={c.t} hora={23.6} /><CasaFrente t={c.t} porta={porta} /><LuzCara de={[cam.p[0] + 0.5, 3.4, cam.p[2] + 1]} a={alvo} k={0.95} c="#ffe2bd" /><pointLight position={[PX, 1.4, -65.2]} intensity={4} decay={1.3} distance={6} color="#ffcf8a" />{nos}</>, { hora: 23.6, foco: alvo, faixa: 3, boke: 1.4, rua: { sombra: { p: alvo, r } } });
const a5 = (c: Ctx) => { const cam: Cam = { p: [PX + 1.0, 1.0, -57.9], l: [PX + mix(0.05, 0.5, sm(0.9, 2.2, c.tt)), 1.0, -64], fov: 38 }, m = (i: number) => V5 * (c.tt - [0.12, 0.5, 0.95, 1.3, 1.66, 2.05][i]); return noiteRua(cam, c, <><Fila c={c} cam={cam} m={m} /><Poeira p={[PX, Y, -65]} t={c.tt - 0.12} s={0.4} n={14} /></>, [PX, 0.9, -62.6], 5, sm(0, 0.12, c.tt)); };
const a5b = (c: Ctx) => { const M0 = 13, DM = [0, 1.05, 2.35, 3.25, 4.25, 5.6], x0 = trilha(M0 - 2.7).p[0] + V5 * c.tt, cam: Cam = { p: [x0 + 0.5, 1.02, ZR + 5.3], l: [x0 - 0.1, 0.98, ZR], fov: 41 }; return noiteRua(cam, c, <><group position={[0, 0, -0.42]}>{/* por trás das lixeiras, não por dentro */}<Fila c={c} cam={cam} m={(i) => M0 - DM[i] + V5 * c.tt + 0.12 * Math.sin(c.t * 2 + i)} /></group>{([0, 1, 2] as const).map((i) => <Voa key={i} i={i} p={[x0 + 1.9 - 0.75 * i, 2.02 + 0.14 * Math.sin(c.t * 3 + i * 2), ZR - 0.35 + 0.2 * i]} ry={PI / 2} t={c.t + i * 0.3} s={0.24} />)}</>, [x0, 0.9, ZR], 6); };
// 13.6 · a balsa vazia. Um risco sobe
const S6 = () => T("13.6", "sobe"), F6 = (): Fogo[] => [{ t0: S6() + 0.15, de: [BALSA[0], BALSA[1], BALSA[2]], em: [-34, 41, -4], cor: "#ff4d6a", cor2: "#ffc93c", r: 24, tipo: "dupla", seed: 5, sobe: T("14.1") - 0.1 - S6() - 0.15, n: 220 }];
const a6 = (c: Ctx) => { const v = sm(S6() + 0.1 - (c.t - c.tt), S6() + 1.2 - (c.t - c.tt), c.tt), cam: Cam = { p: [13.5 - 0.5 * c.tt, -1.2, -17], l: [mix(-1, -14, v), mix(-0.6, 15, v), mix(-31, -24, v)], fov: 46 }; return naRua(cam, <><CidadeQuieta cam={cam.p} t={c.t} /><Fogos fs={F6()} t={c.t} g={1.3} /><Balsa t={c.t} u={c.t - S6() + 0.05} lamp={0} /></>, { faixa: 400, rua: { sombra: { p: [0, -2, -30], r: 10 } } }); };

export const C13: Plano4[] = [pl("13.1", T("13.1") - 0.14, a1), pl("13.2", T("13.2") - 0.14, a2), pl("13.3", T("13.3") - 0.12, foto(CAMF, 0, 0)), pl("13.3b", T("13.3", "um") - 0.06, foto(CAB, 0.75, 1)), pl("13.3c", T("13.3", "o", 0) - 0.06, foto(MAO, 0.7, 1)), pl("13.4", T("13.4") - 0.12, a4), pl("13.5", T("13.5") - 0.14, a5), pl("13.5b", T("13.5", "familia") - 0.45, a5b), pl("13.6", T("13.6") - 0.12, a6)];
void DUDA; void TEO; void Vivo; void falaBolhas; void VIRADA; void Tf; void Noite; void kick; void LE;
