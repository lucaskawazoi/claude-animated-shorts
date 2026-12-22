// Cena 19 · a festa, segunda parte (19.8 a 19.15): a cor do vestido, os fios, a canela e um dedo do leite
import React from "react";
import * as THREE from "three";
import { Def, F, M, P, Pose, PoseP, World, corre, seq, solve } from "./cena-util";
import { HEROI } from "./elenco";
import { PI, V3, add3, cl, ease, kf, kf3, kick, mix, mix3, ring, sm, win } from "./num";
import { Cam, Ctx, Plano, Saida, Vivo } from "./palco";
import { GEO, Seg, TM, desenho, toonM } from "./malha";
import { Estalo, Impacto, NaLente, Poeira, tremor } from "./efeitos";
import { Cx } from "./mundo";
import { Cadeira, Cozinha, JANELA, Lustre, LuzCozinha, MESA, camJanela } from "./lugar-cozinha";
import { Avo, Cao, Fino, FitaCaida, MaoG, ell, maoLapis, maoPlana } from "./coisas-l2";
import { At, H, Heroi, P0, W, both, fala, kH, mundo, olha } from "./util-l2";
import { AMIGOS, BROGY, Biscoito, CADF, ChapeuFesta, DORRY, Enfeites, LIAV, LiaV, Monte, PBAND, Velho } from "./festa-l2";
import { Micro, Sala, Turma } from "./turma-l2";

const LIAM = { ...LIAV, arm: 1.12 }, MANGA = { manga: "#c8434f", punho: "#8f2438" };

/* ==== a prova do vestido (19.8 a 19.10): quem manda na luz manda na cor ==== */
/** Lia de pé num banquinho na frente da mesa: z dela e altura dos pés */
const ZL = 0.78, YL = 0.3, ZLAMP = 0.72;
/** 1 = lâmpada amarela acesa e persiana aberta; 0 = lâmpada apagada e persiana fechada. Troca em cada instante de `ks`, a partir de `de` */
const quente = (ks: number[], t: number, de = 0) => ks.reduce((v, a, i) => mix(v, (i + de) % 2 === 0 ? 1 : 0, cl((t - a) / 0.07)), de);
const LuzProva: React.FC<{ q: number; alvo?: V3; r?: number }> = ({ q, alvo = [0, 0.9, 0.7], r = 2.4 }) => <LuzCozinha hora={q > 0.5 ? "festa" : "lua"} alvo={alvo} r={r} dir={[0.75, 0.85, 0.95]} k={q > 0.5 ? 0.95 : 1.25} amb={q > 0.5 ? 1 : 1.25} />;
const Banquinho: React.FC = () => (<><TM geo={GEO.cyl} c="#ffd23f" p={[0, YL - 0.02, ZL]} s={[0.4, 0.04, 0.4]} />{[0, 1, 2].map((i) => { const a = i * 2.094 + 0.52, x = Math.cos(a), z = Math.sin(a); return <Seg key={i} a={[0.12 * x, YL - 0.03, ZL + 0.12 * z]} b={[0.18 * x, 0, ZL + 0.18 * z]} r={0.02} c="#e09a12" />; })}</>);
/** persiana da janela: f 0 = recolhida, 1 = fechada; a cordinha vai até a mão de quem puxa */
const Persiana: React.FC<{ f: number; mao: V3 }> = ({ f, mao }) => { const h = mix(0.16, 1.04, f); return (<><Cx s={[1.66, 0.09, 0.08]} p={[JANELA.x, 2.04, -1.92]} c="#e09a12" />{Array.from({ length: 9 }, (_, i) => <Cx key={i} s={[1.56, 0.1, 0.025]} rd={0.01} p={[JANELA.x, 2.0 - (h * (i + 0.5)) / 9, -1.92 + 0.004 * (i % 3)]} r={[0.25, 0, 0]} c={i % 2 ? "#ffd98a" : "#ffe9b8"} />)}<Seg a={[0.05, 1.98, -1.9]} b={mao} r={0.012} c="#35c4b0" /></>); };
const ORG: PoseP = P(F.sorriso, { o0: 0.55, o1: 0.55, b0: 0.35, b1: 0.35, cp: -0.12 }), RAIVA: PoseP = P(F.bravo, { cp: 0.12 });
/** ponto da mão i de um boneco no instante u */
const maoDe = (d: Def, at: At, i: number, u: number): V3 => { const a = at(u); return mundo(solve(d, a.p, a.w), i); };
/** um dos velhinhos, abaixado ao lado dela: puxa a cordinha com a mão de longe na vez dele, e muda de juiz satisfeito para bravo a cada troca de luz */
const velho = (q: "dorry" | "brogy", x: number, z: number, ry: number, corda: V3, ks: number[], de: number, y = -0.55, alvo: (u: number) => V3 = () => [0, 0.7, ZL + 0.2]): At => (u) => {
  const meu = (i: number) => ((i + de) % 2 === 0) === (q === "dorry"), w = W(x, z, ry, undefined, y);
  const p = seq(u, [[0, [(de === 1) === (q === "dorry") ? ORG : RAIVA]], ...ks.map((k, i) => [k, [meu(i) ? ORG : RAIVA], 0.1, "back"])] as any);
  const puxa = ks.reduce((v, k, i) => v + (meu(i) ? win(u, k - 0.1, k + 0.12, 0.06) : 0), 0), m: [V3, number] = [[corda[0], corda[1] - 0.13 * puxa, corda[2]], 1];
  if (q === "dorry") w.w1 = m; else w.w0 = m;
  return { p: P0(p as PoseP, olha(x, z, ry, y + 1.37, alvo(u), 0.9), { [q === "dorry" ? "h1" : "h0"]: "punho" } as PoseP), w };
};
/** a Lia do começo ao fim: segura a saia, longe dali, olhando para a porta */
const LIA8: At = (u) => { const s = win(u, 0.85, 1.25, 0.16); return { p: P0(F.tedio, { bags: 0, o0: 0.78, o1: 0.78, mc: -0.18, mw: 0.4, ny: 0.55, gx: 0.8, gy: 0.2, sh: 0.14 * s, np: 0.04 - 0.1 * s }, both([0.34, -0.74, 0.18], "pinca")), w: W(0, ZL, 0.12, undefined, YL) }; };
const Prova: React.FC<{ c: Ctx; cam: V3; q: number; bal?: number; D?: At; B?: At; L?: At; dizD?: [number, number]; dizB?: [number, number]; so?: string; cordas?: boolean; children?: React.ReactNode }> = ({ c, cam, q, bal = 0, D, B, L = LIA8, dizD, dizB, so = "01", cordas = true, children }) => {
  const tint = q > 0.5 ? "#fff0cc" : "#d6e2ff", lx = Math.sin(bal) * 1.12, ly = 2.5 - Math.cos(bal) * 1.12;
  return (<><Sala c={c} cam={cam} lustre={false} /><Turma c={c} cam={cam} so={so} tint={tint} olhar={() => [0, 0.9, ZL]} pos={{ "0": [-0.5, -0.75, 0], "1": [0.5, -0.75, 0] }} />
    <Lustre p={[0, 1.46, ZLAMP]} acesa={q > 0.5} bal={bal} /><pointLight position={[lx, ly - 0.05, ZLAMP + 0.1]} color="#ffcf6a" intensity={1.6 * q} distance={2.4} decay={1.2} />
    <Persiana f={1 - q} mao={B && cordas ? maoDe(BROGY, B, 0, c.tt) : [0.05, 1.1, -1.88]} /><Seg a={[lx, ly, ZLAMP]} b={D && cordas ? maoDe(DORRY, D, 1, c.tt) : [lx * 1.3, ly - 0.3, ZLAMP]} r={0.012} c="#e8483f" />
    <Banquinho /><LiaV d={undefined} branco={q > 0.5} {...fala(L, c)} cam={cam} q={900} seed={6} tint={tint} />
    {D ? <Velho quem="dorry" {...fala(D, c, dizD)} cam={cam} q={900} seed={3} tint={tint} /> : null}{B ? <Velho quem="brogy" {...fala(B, c, dizB)} cam={cam} q={900} seed={8} tint={tint} /> : null}{children}</>);
};
/** olho de um boneco no mundo (s −1 esquerdo, 1 direito da tela), um pouco abaixo do brilho */
const olhoDe = (d: Def, p: Pose, w: World, s: number): V3 => { const j = solve(d, p, w), f = d.face, v = new THREE.Vector3(s * 0.5 * Math.sin(f.th), -f.ey - 0.25 * f.ry, 0.5 * Math.cos(f.th)).multiplyScalar(d.headK).applyQuaternion(j.qh).add(j.head).applyMatrix4(j.root); return [v.x, v.y, v.z]; };
/** a tela vista de dentro de um olho: a 1 = aberto, 0 = fechado */
const Palpebra: React.FC<{ a: number }> = ({ a }) => { const h = 1100 * cl(a); return <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}><path fillRule="evenodd" fill="#1a1530" d={`M0 0H1920V1080H0Z M-420 540 Q960 ${540 - 2 * h} 2340 540 Q960 ${540 + 2 * h} -420 540Z`} /></svg>; };

/* ---- 19.8a · um acende a lâmpada, o outro fecha a persiana, e o vestido muda de cor ---- */
const K8A = [0.4, 0.95, 1.45];
const p198a = (c: Ctx): Saida => {
  const { tt } = c, cam: Cam = { p: [0, 0.95, 3.55], l: [0, 0.9, 0], fov: 36 }, q = quente(K8A, tt);
  const D = velho("dorry", -0.8, 1.0, 1.1, [-0.42, 1.08, 0.9], K8A, 0), B = velho("brogy", 0.8, 1.0, -1.1, [0.42, 1.08, 0.9], K8A, 0);
  return { cam, luz: <LuzProva q={q} />, foco: [0, 0.9, 0.85], faixa: 1.1, boke: 1.6, nos: <Prova c={c} cam={cam.p} q={q} bal={-0.16 * (kick(tt - 0.4, 9, 2.6) + kick(tt - 1.45, 9, 2.6))} D={D} B={B} /> };
};
/* ---- 19.8b · as duas cabeças apertam a dela; a câmera entra no olho do seu Dorry ---- */
const K8B = [0.3, 0.72];
const p198b = (c: Ctx): Saida => {
  const { tt } = c, q = quente(K8B, tt, 1), C0: V3 = [0, 1.02, 2.2], L0: V3 = [0, 0.96, 0.78];
  const D = velho("dorry", -0.57, 0.86, 0.8, [-0.3, 1.02, 0.7], K8B, 1, -0.5, (u) => (u < 0.78 ? [0, 0.7, 1] : C0)), B = velho("brogy", 0.57, 0.86, -0.8, [0.3, 1.02, 0.7], K8B, 1, -0.5);
  const a = D(Math.min(tt, 1.0)), e = olhoDe(DORRY, a.p, a.w, 1), n = mix3(e, C0, 1), v = new THREE.Vector3(n[0] - e[0], n[1] - e[1], n[2] - e[2]).normalize(), u = ease("in", cl((tt - 0.9) / 0.32));
  const cam: Cam = { p: mix3(C0, [e[0] + v.x * 0.03, e[1] + v.y * 0.03, e[2] + v.z * 0.03], u), l: mix3(L0, e, ease("out", cl((tt - 0.88) / 0.26))), fov: 36, near: u > 0 ? 0.006 : 0.05 };
  const L: At = (s) => { const l = LIA8(s); return { p: P0(l.p as PoseP, { puff: 0.5, mw: 0.26, o0: 0.7, o1: 0.7 }), w: l.w }; };
  return { cam, luz: <LuzProva q={q} />, foco: [e[0], e[1], e[2]], faixa: 0.9, boke: 1.5, nos: <Prova c={c} cam={cam.p} q={q} bal={-0.14 * kick(tt - 0.72, 9, 2.6)} D={D} B={B} L={L} /> };
};
/* ---- 19.9a / 19.10a · o que cada um vê, pelo próprio olho ---- */
const visto = (lado: 1 | -1, q: number) => (c: Ctx): Saida => {
  const { tt } = c, u = ease("io", cl(tt / 0.55)), cam: Cam = { p: mix3([-0.5 * lado, 0.94, 1.42], [-0.42 * lado, 0.86, 1.26], u), l: [0, 0.7, ZL], fov: 40 }, a = ease("out", cl(tt / 0.16)) * (1 - 0.62 * win(tt, 0.26, 0.7, 0.07));
  return { cam, luz: <LuzProva q={q} />, foco: [0, 0.7, ZL + 0.2], faixa: 0.8, boke: 1.8, dom: <Palpebra a={a} />, nos: <Prova c={c} cam={cam.p} q={q} so="" bal={0.1 * lado * Math.cos(tt * 7)} /> };
};
/* ---- 19.9b · «Branco e dourado.» ---- */
const p199b = (c: Ctx): Saida => {
  const { tt } = c, cam: Cam = { p: [-1.32, 1.02, 2.45], l: [-0.4, 0.95, 0.88], fov: 32 };
  const D: At = (u) => { const p = seq(u, [[0, [ORG, { o0: 0.3, o1: 0.62, lb: 0.3, cp: 0.08, ny: 0.5, gx: 0.8, m0: M.quadril, h0: "punho", m1: [0.42, -0.2, 0.66], h1: "aberta" }]], [0.26, [F.sorriso, { o0: 0, o1: 0, fe: 1, lb: 0, np: -0.22, cp: -0.16, ny: -0.1, gx: 0, m1: [0.62, 0.42, 0.5], h1: "pinca" }], 0.16, "back"], [0.74, [{ fe: 0, o0: 0.12, o1: 0.95, b1: 0.7, ny: 0.1, gx: 0.2 }], 0.1]]); return { p, w: W(-0.74, 0.88, 0.4, undefined, -0.55) }; };
  const B: At = (u) => { const p = seq(u, [[0, [RAIVA, { ny: -0.5 }]], [0.3, [F.susto, { pit: -0.34, ny: -0.5, np: -0.1 }, both([0.8, 0.35, 0.2], "aberta")], 0.13, "back"]]); return { p, w: W(0.78, 0.86, -0.6, undefined, -0.55) }; };
  return { cam, luz: <LuzProva q={1} alvo={[-0.3, 0.9, 0.8]} r={1.8} />, foco: [-0.74, 0.9, 1.15], faixa: 0.8, boke: 2, nos: <Prova c={c} cam={cam.p} q={1} so="0" cordas={false} D={D} B={B} dizD={[658.16, 659.44]} bal={0.12 * Math.cos(tt * 5)} /> };
};
/* ---- 19.10b · nariz com nariz, e a avó mede os dois ---- */
const p1910b = (c: Ctx): Saida => {
  const { tt } = c, d = c.d, desce = ease("in", cl((tt - (d - 0.24)) / 0.24)), cam: Cam = { p: mix3([0, 1.2, 2.9], [0, 0.66, 1.62], desce), l: mix3([0, 1.24, 0.8], [0, 0.58, 0.7], desce), fov: 36 };
  const sobe = (x: number, s: 1 | -1): At => (u) => {
    const y = kf(u, [[0, -0.55], [0.07, -0.61, "out"], [0.36, 0, "back"]]), k = sm(0.12, 0.38, u), t = 0.02 * ring(u - 0.38, 40, 9);
    const p = P0(F.furia, { fire: 0, vein: 0, line: 0.7, pit: 0.36 * k + t, ny: 0.34 * -s, gx: -0.1 * s, np: 0.05 }, both(M.quadril, "punho"));
    return { p, w: W(x, 0.9, 1.22 * s, undefined, y) };
  };
  const D = sobe(-0.75, 1), B = sobe(0.75, -1), av: At = (u) => { const w = W(1.12, 0.5, -0.7, undefined, 0.37); w.w0 = [[0.86, 1.52, 0.62], 1]; w.w1 = [[1.02, 1.12, 0.72], 1]; return { p: P0(seq(u, [[0, [F.neutro, { o0: 0.8, o1: 0.8 }]], [0.42, [QUE], 0.12]]) as PoseP, { ny: -0.35, gx: -0.7, gy: 0.3 }, { h0: "punho", h1: "punho" }), w }; };
  return { cam, luz: <LuzProva q={0} alvo={[0, 1.1, 0.8]} />, foco: [0, 1.25, 1.1], faixa: 1.1, boke: 1.6, tremor: tremor(tt, [[0.38, 0.05]]),
    nos: (<Prova c={c} cam={cam.p} q={0} cordas={false} D={D} B={B} dizB={[659.84, 661.05]} so="0" bal={0.1 * Math.cos(tt * 5 + 1)}>
      <Cadeira p={[1.12, 0, 0.5]} ry={-0.7} c="#35c4b0" /><Avo {...fala(av, c)} cam={cam.p} q={640} seed={12} tint="#d6e2ff" semFita /><FitaCaida cam={cam.p} larg={0.045} pts={[[-0.72, 1.62 + 0.1 * sm(0.1, 0.38, tt), 1.0], [-0.3, 1.78, 0.98], [0.3, 1.74, 0.9], [0.86, 1.54, 0.64], [0.9, 1.2, 0.7]]} />
      <Estalo p={[0, 1.5, 1.15]} t={tt - 0.38} s={0.34} cam={cam.p} c="#fff3c4" dur={0.2} /></Prova>) };
};
const QUE: PoseP = { ...F.neutro, b0: 0.95, b1: -0.15, o0: 1.12, o1: 0.82, mo: 0.16, mr: 0.6, mw: 0.42 };

/* ==== 19.11 · a parede de cordas ==== */
const cordaTex = (k: string, base: string, escuro: string, claro: string) => { const tx = desenho(`fio-l2-${k}`, 1, 4, 72, (g) => {
  g.fillStyle = base; g.fillRect(-0.5, -2, 1, 4); g.lineCap = "butt";
  for (let i = -7; i <= 7; i++) { g.strokeStyle = escuro; g.lineWidth = 0.13; g.beginPath(); g.moveTo(-0.5, i * 0.5 + 0.25); g.quadraticCurveTo(0, i * 0.5 + 0.06, 0.5, i * 0.5 - 0.25); g.stroke(); g.strokeStyle = claro; g.lineWidth = 0.07; g.beginPath(); g.moveTo(-0.5, i * 0.5 + 0.44); g.quadraticCurveTo(0, i * 0.5 + 0.25, 0.5, i * 0.5 - 0.06); g.stroke(); } });
  tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(1, 18); tx.needsUpdate = true; return tx; };
const FIO_A = cordaTex("azul", "#2f63d8", "#1d3f9e", "#6b9bff"), FIO_P = cordaTex("preto", "#231d3d", "#0d0a1c", "#4a4170");
/** o vestido da Lia a 2 cm: 36 cordas deitadas, faixas de 5 azuis e 3 pretas. `vibra(i)` empurra uma corda */
const NF = 36, YF = (i: number) => -0.008 + 0.0021 * i;
const ParedeFios: React.FC<{ z?: number; t: number; vibra?: (i: number) => number }> = ({ z = 0.503, t, vibra }) => (<Fino v={0.00028}>{Array.from({ length: NF }, (_, i) => <TM key={i} geo={GEO.cyl} c="#ffffff" mk="soft" map={i % 8 > 4 ? FIO_P : FIO_A} p={[i % 2 ? 0.006 : 0, MESA + YF(i), z + 0.25 * YF(i) + 0.0003 * Math.sin(t * 2.2 + i * 0.5) + (vibra?.(i) ?? 0)]} r={[0, 0, PI / 2]} s={[0.0025, 0.5, 0.0025]} />)}</Fino>);
/** a ponta de fio solta da barra, com um cachinho */
const FioSolto: React.FC<{ a: V3; b: V3; c?: string }> = ({ a, b, c = "#5b9dff" }) => (<Fino v={0.00026}><Seg a={a} b={b} r={0.00074} c={c} /></Fino>);
const ZH = 0.4965, luzFios = <LuzCozinha hora="festa" alvo={[0, MESA + 0.01, 0.48]} r={0.16} dir={[0.55, 0.8, -0.75]} />;
/* ---- 19.11a · uma azul, uma preta: ele descobre ---- */
const p1911a = (c: Ctx): Saida => {
  const { tt } = c, cam: Cam = { p: [0.022, MESA + 0.0145, mix(0.434, 0.429, sm(0, 1.3, tt))], l: [0.002, MESA + 0.0135, ZH], fov: 34, near: 0.003 };
  const he: At = (s) => {
    const p = seq(s, [[0, [P(F.espanto), { np: -0.38, gy: 0.6, ny: -0.72, gx: 0.6, m0: [0.3, -0.5, 0.35], h0: "aberta" }]], [0.36, [F.esperanca, { np: -0.05, gy: 0.1, ny: -0.8, gx: 0.85 }], 0.1], [0.5, [{ o0: 1.2, o1: 1.2, mo: 0.35, sq: -0.06 }], 0.06], [0.64, [{ np: -0.25, gy: 0.5, y: 0.05, p0: 0.7, p1: 0.7, sq: 0.04 }], 0.08], [0.72, [F.espanto, { ny: -0.8, gx: 0.85, np: -0.2 }], 0.06], [0.96, [F.alegre, { fe: 0, o0: 1.2, o1: 1.2, y: 0, p0: 0, p1: 0, sq: 0, ny: -1.15, np: -0.22, gy: 0.4, gx: 0 }, { m0: [0.15, 0.25, 0.95], h0: "aberta" }], 0.12, "back"]]);
    const w = H(0.011, ZH, -1.92), n = sm(0.3, 0.46, s) * (1 - sm(0.92, 1.04, s)); w.w1 = [mix3([0.0085, MESA + 0.0122, 0.5032], [0.007, MESA + 0.0185, 0.5046], sm(0.56, 0.7, s)), n]; return { p, w };
  };
  const v = (i: number) => (i === 10 || i === 9 ? 0.0011 * kick(tt - 0.48, 70, 6) : i === 13 || i === 12 ? 0.0011 * kick(tt - 0.72, 80, 6) : 0);
  return { cam, luz: luzFios, foco: [0.008, MESA + 0.014, 0.498], faixa: 0.05, boke: 2.2, ao: 0.006,
    nos: (<Micro c={c} cam={cam} pano={[0, 0, 0.46]} cad={[]} tr={0.001} sem="tl"><ParedeFios t={c.t} vibra={v} /><FioSolto a={[-0.016, MESA + 0.0262, 0.5075]} b={[-0.0185 + 0.0012 * Math.sin(tt * 3), MESA + 0.0125, 0.4995]} /><Heroi at={he} c={c} cam={cam} /></Micro>) };
};
/* ---- 19.11b · puxa o fio com o corpo inteiro, aponta e grita ---- */
const p1911b = (c: Ctx): Saida => {
  const { tt } = c, cam: Cam = { p: [-0.038, MESA + 0.0135, 0.428], l: [0.003, MESA + 0.0128, 0.482], fov: 36, near: 0.003 };
  const anda = (s: number) => mix(0, 1, ease("io", cl((s - 0.24) / 0.7))) + 0.05 * Math.sin(cl((s - 0.24) / 0.7) * PI * 5), solta = (s: number) => sm(1.0, 1.12, s);
  const pos = (s: number): V3 => [mix(0.006, 0.0005, anda(s)), 0, mix(0.4925, 0.4805, anda(s))];
  const he: At = (s) => {
    const g = seq(s, [[0, [P(F.determinado), { ny: 0.1, m0: [-0.1, 0.12, 0.42], m1: [-0.2, 0.0, 0.45], h0: "punho", h1: "punho" }]], [0.22, [F.forca, { pit: 0.42, cp: 0.12, np: -0.3, ny: 0.1 }], 0.12], [1.02, [F.grito, { pit: 0, cp: -0.16, np: -0.34, ny: 0.3, gy: 0.6, gx: 0.4, m0: [0.3, -0.3, 0.4], m1: [0.2, 0.35, -0.7], h1: "aponta" }], 0.13, "back"], [1.34, [{ m1: [0.3, 0.9, -0.5], sq: 0.06 }], 0.08]]);
    const u = cl((s - 0.24) / 0.7), P1 = pos(s), w = H(P1[0], P1[2], mix(-2.66, -1.95, solta(s)));
    return { p: u > 0 && u < 1 ? P0(g as PoseP, { f0: [0.04, 0.12 * Math.max(0, Math.sin(u * 16)), 0.55 * Math.cos(u * 16) - 0.25], f1: [0.04, 0.12 * Math.max(0, -Math.sin(u * 16)), -0.55 * Math.cos(u * 16) - 0.25] }) : g, w };
  };
  const a = he(tt), j = solve(HEROI, a.p, a.w), m = mundo(j, 0), A: V3 = [-0.004, MESA + 0.0212 + 0.0012 * kick(tt - 0.3, 60, 3), 0.5064 - 0.0035 * win(tt, 0.3, 1.02, 0.08)], S = new THREE.Vector3(...(j.sho[0].toArray() as V3)).applyMatrix4(j.root), ombro: V3 = [S.x, S.y + 0.0011, S.z + 0.0004];
  return { cam, luz: luzFios, foco: [0.002, MESA + 0.012, 0.487], faixa: 0.05, boke: 2.2, ao: 0.006,
    nos: (<Micro c={c} cam={cam} pano={[0, 0, 0.47]} cad={[]} tr={0.001} sem="tl"><ParedeFios t={c.t} vibra={(i) => (i > 11 && i < 15 ? -0.0016 * win(tt, 0.3, 1.02, 0.08) * (1 + 0.2 * Math.sin(tt * 70)) : 0)} />
      <FioSolto a={A} b={ombro} /><FioSolto a={ombro} b={m} /><FioSolto a={m} b={[m[0] - 0.001, Math.max(MESA + 0.0012, m[1] - 0.006), m[2] - 0.002]} /><Heroi at={he} c={c} cam={cam} seed={4} />
      {[0.3, 0.46, 0.62, 0.78].map((k, i) => { const q = pos(k); return <Poeira key={i} p={[q[0], MESA + 0.001, q[2] + 0.002]} t={tt - k} s={0.0042} n={5} dur={0.4} dir={[0.004, 0.003, 0.012]} />; })}</Micro>) };
};
/* ---- 19.11c · «xô», com as costas da mão ---- */
const p1911c1 = (c: Ctx): Saida => {
  const { tt } = c, cam: Cam = { p: [0.02, MESA + 0.012, 0.33], l: [0, 0.8, 0.776], fov: 78, near: 0.004 }, T = 0.28;
  const hm = kf3(tt, [[0, [0.2, MESA + 0.1, 0.66]], [T, [0.004, MESA + 0.044, 0.47], "in"], [0.44, [-0.2, MESA + 0.12, 0.52], "out"]]);
  const L: At = (u) => { const w = W(0, ZL, 1.15, undefined, YL); w.w1 = [[hm[0] + 0.012, hm[1] + 0.02, hm[2] + 0.07], 1]; return { p: P0(F.tedio, { bags: 0, o0: 0.62, o1: 0.62, la: 0.35, mc: -0.3, mw: 0.42, np: 0.5, ny: 1.25, gx: 0.2, gy: -0.5, yaw: 0.25 }, both([0.34, -0.74, 0.18], "pinca"), { h1: "punho" }), w }; }; // por cima do ombro: a mão que espanta não olha direito
  const he: At = (s) => { const v = Math.max(0, s - T), p = seq(s, [[0, [P(F.alegre), { np: -0.5, ny: 0.2 }, both([0.4, 0.86, 0.1], "aberta")]], [0.1, [F.susto, { np: -0.4, sq: -0.06 }, both([0.7, 0.3, 0.2], "aberta")], 0.07]]); const w = H(0.012 - 0.35 * v, 0.462 - 0.75 * v, -2.7 + 14 * v, 0.34 * v); return { p: v > 0 ? P0(p as PoseP, { fz: 16 * v, hs: 0.25 }) : p, w }; };
  const mg = maoPlana([0, 0, 0], 1);
  return { cam, luz: <LuzCozinha hora="festa" alvo={[0, 0.8, 0.6]} r={1.2} dir={[0.55, 0.8, -0.6]} />, foco: [0, MESA + 0.02, 0.5], faixa: 0.6, boke: 1.2, tremor: tremor(tt, [[T, 0.02]]),
    nos: (<Micro c={c} cam={cam} pano={[0, 0, 0.42]} cad={[]} tr={0.002} sem="l" lustre={false}><Banquinho /><LiaV {...fala(L, c)} d={LIAM} cam={cam.p} q={900} seed={6} /><Lustre p={[0, 1.7, ZLAMP]} />
      <group position={hm} rotation={[-PI / 2, 0, 0.25 * sm(T, 0.44, tt)]} scale={1.5}><MaoG {...mg} braco={[[0.034, -0.004, -0.002], [0.044, -0.03, 0.006]]} manga="#2f63d8" punho="#17132c" ol={0.0014} /></group>
      <Heroi at={he} c={c} cam={cam} /><Estalo p={[0.012, MESA + 0.014, 0.45]} t={tt - T} s={0.05} cam={cam.p} c="#fff3c4" dur={0.16} /></Micro>) };
};
/** nuvem de canela colada na lente: a 1 cobre a tela, 0 some pelos lados */
const NuvemLente: React.FC<{ cam: Cam; a: number }> = ({ cam, a }) => (a <= 0.01 ? null : <NaLente cam={cam} d={0.014}>{[[-1.35, 0.5], [-0.45, 0.55], [0.45, 0.5], [1.35, 0.55], [-1.35, -0.5], [-0.45, -0.55], [0.45, -0.5], [1.35, -0.55]].map(([x, y], i) => { const r = 1.62 * Math.pow(a, 0.8) * (1 + 0.12 * Math.sin(i * 2.3)), f = 1 + 0.9 * (1 - a); return <TM key={i} geo={GEO.sphM} c={["#d9a066", "#c98a4e", "#e6b985"][i % 3]} mk="soft" noOl p={[x * f, y * f, -0.3 * (i % 2)]} s={r} />; })}</NaLente>);
const SL: V3 = [PBAND[0] + 0.0786, MESA, 0.02], PUF = 0.2;
const p1911c2 = (c: Ctx): Saida => {
  const { tt } = c, cam: Cam = { p: [0.66, MESA + 0.03, 0.14], l: [0.545, MESA + 0.012, 0.02], fov: 38, near: 0.004 }, k = sm(PUF, PUF + 0.06, tt);
  const he: At = (s) => { const u = cl(s / PUF), q = mix3([0.44, MESA + 0.034, 0.2], [SL[0], MESA + 0.0105, SL[2] + 0.002], u); return { p: P0(F.panico, both([0.6, 0.8, 0.1], "aberta"), { fx: -PI * 2.5 * u, fz: 0.6 * u, hs: 0.25 }), w: W(q[0], q[2], 0.8, kH, q[1] + 0.012 * Math.sin(u * PI) - 0.0052) }; };
  return { cam, luz: <LuzCozinha hora="festa" alvo={[0.545, MESA, 0.02]} r={0.16} dir={[-0.5, 0.9, 0.7]} />, foco: SL, faixa: 0.09, boke: 2, ao: 0.006, tremor: tremor(tt, [[PUF, 0.05]]),
    nos: (<Micro c={c} cam={cam} pano={[0.5, 0, 0.05]} cad={[]} tr={0.001} sem="l"><Monte p={[SL[0], MESA + 0.006, SL[2]]} s={0.022 * (1 + 0.5 * k)} h={mix(0.62, 0.2, k)} c="#a8622c" />{tt < PUF + 0.05 ? <Heroi at={he} c={c} cam={cam} /> : null}
      {[0, 1, 2].map((i) => <Poeira key={i} p={[SL[0] + 0.006 * (i - 1), MESA + 0.012, SL[2] + 0.004]} t={tt - PUF - 0.03 * i} s={0.03 + 0.012 * i} n={9} c={["#d9a066", "#e6b985", "#c98a4e"][i]} dur={0.9} dir={[0.02 * (i - 1), 0.05, 0.05]} abre={1.4} />)}<NuvemLente cam={cam} a={ease("in", cl((tt - PUF - 0.04) / 0.3))} /></Micro>) };
};

/* ==== 19.12 · o biscoito mais bem fingido da bandeja ==== */
/** o herói coberto de canela, com n pingos de glacê de botão */
const HC: Def[] = [0, 1, 2, 3].map((n) => { const d: Def = { ...HEROI, id: `heroi-canela${n}`, skin: "#d9965a", top: "#c98242", topD: "#fff6e6", legs: "#b8743a", shoe: "#c98242", shoeD: "#fff6e6", cord: "#c98242", hairC: "#6b3a1c", hairD: "#a8622c" };
  for (const q of [640, 256]) desenho(`roupa-${d.id}-${d.top}`, 2, 1, q, (g) => { g.fillStyle = "#c98242"; g.fillRect(-1, -0.5, 2, 1); g.fillStyle = "#a8622c"; for (let i = 0; i < 46; i++) { g.globalAlpha = 0.5; ell(g, ((i * 0.377) % 2) - 1, ((i * 0.231) % 1) - 0.5, 0.012 + 0.006 * (i % 3), 0.012); g.fill(); } g.globalAlpha = 1; g.strokeStyle = "#fff6e6"; g.lineWidth = 0.045; g.beginPath(); for (let i = 0; i <= 80; i++) { const x = -1 + i / 40; g.lineTo(x, 0.4 + 0.035 * Math.sin(x * PI * 8)); } g.stroke(); g.fillStyle = "#fff6e6"; for (let i = 0; i < n; i++) { ell(g, 0.01 * (i - 1), [-0.24, -0.02, 0.2][i], 0.062, 0.058); g.fill(); } });
  return d; });
/** pinça de verdade da mão gigante com `v` metros de folga a mais de cada lado (os dedos fecham em z) */
const pinca2 = (v: number, lado: 1 | -1) => { const m = maoLapis([0, 0, 0], lado); return { ...m, dedos: m.dedos.map((f, i) => { const s = i === 1 ? v : -v, z = (p: V3, a: number): V3 => [p[0], p[1], p[2] + a * s]; return { ...f, p: [z(f.p[0], 0.3), z(f.p[1], 0.7), z(f.p[2], 1)] as [V3, V3, V3] }; }) }; };
/** deitado na forminha dele, de braços abertos como os outros */
const DEITA: PoseP = { fx: -PI / 2, m0: [0.94, 0.12, 0.05], m1: [0.94, 0.12, 0.05], h0: "aberta", h1: "aberta", f0: [0.2, 0, 0], f1: [0.2, 0, 0] };
const FINGE: PoseP = P(F.sorriso, { o0: 0, o1: 0, fe: 0, mc: 0.9, mw: 0.62, te: 0 }), Wbis = H(SL[0], SL[2] + 0.0053, 0, 0.0036);
const PING = [0.34, 0.48, 0.62], ZP = [0.0205, 0.0228, 0.0252];
const p1912a = (c: Ctx): Saida => {
  const { tt } = c, q = ease("io", cl((tt - 0.62) / 0.42)), cam: Cam = { p: mix3([0.487, MESA + 0.215, 0.07], [0.53, MESA + 0.088, 0.052], q), l: mix3([0.487, MESA + 0.004, 0.015], [0.53, MESA + 0.004, 0.0165], q), fov: 34, near: 0.004 };
  const he: At = (s) => ({ p: seq(s, [[0, [FINGE, DEITA]], [0.98, [{ o1: 1.05 }], 0.05], [1.12, [{ o0: 1.15, o1: 1.15, mc: 0.1, mw: 0.4, b0: 0.6, b1: 0.6 }], 0.06], [1.2, [{ gx: -1 }], 0.05], [1.36, [{ gx: 1 }], 0.05], [1.5, [F.susto, { sweat: 0, gx: 0, gy: 0.6 }], 0.05], [1.62, [FINGE, { te: 0.9, mo: 0.3, mc: 1, b0: 0.5, b1: 0.5 }], 0.05]]), w: Wbis });
  const n = PING.filter((k) => tt >= k).length, i = Math.min(2, n), zb = kf(tt, [[0, ZP[0]], [PING[0], ZP[0]], [PING[1], ZP[1]], [PING[2], ZP[2]], [0.95, 0.0]]), yb = MESA + 0.0185 + 0.09 * ease("in", cl((tt - 0.68) / 0.3)), k = i < 3 ? PING[i] - tt : 1;
  return { cam, luz: <LuzCozinha hora="festa" alvo={[0.47, MESA, 0.02]} r={mix(0.2, 0.12, q)} dir={[-0.5, 0.9, 0.7]} />, foco: [cam.l[0], MESA + 0.008, 0.02], faixa: 0.08, boke: 1.6, ao: 0.006,
    nos: (<Micro c={c} cam={cam} pano={[0.47, 0, 0.04]} cad={[]} tr={0.001} sem="l"><Monte p={[SL[0], MESA + 0.0055, SL[2] + 0.004]} s={0.026} h={0.07} c="#a8622c" /><Heroi d={HC[n]} at={he} c={c} cam={cam} seed={3} />
      {tt < 1 ? <Fino v={0.0006}><group position={[SL[0], yb, zb]} rotation={[0.95, 0, -0.15]}><TM geo={GEO.cone} c="#cfd8ea" p={[0, 0.008, 0]} r={[PI, 0, 0]} s={[0.011, 0.016, 0.011]} /><TM geo={GEO.cone} c="#ff9ac0" p={[0, 0.044, 0]} r={[PI, 0, 0]} s={[0.036, 0.062, 0.036]} /><TM geo={GEO.sph} c="#ff9ac0" p={[0, 0.082, 0]} s={[0.046, 0.05, 0.046]} /></group>{k > 0 && k < 0.05 ? <TM geo={GEO.sph} c="#fff6e6" p={[SL[0], MESA + 0.0125 + k * 0.1, ZP[i]]} s={0.0016} /> : null}</Fino> : null}
      {tt > 1.4 ? <mesh position={[0.5, MESA + 0.0142, mix(-0.02, 0.012, ease("out", cl((tt - 1.42) / 0.4)))]} rotation={[-PI / 2, 0, 0.3]} scale={[0.09, 0.028, 1]}><circleGeometry args={[0.5, 32]} /><meshBasicMaterial color="#2a1a5e" transparent opacity={0.38 * sm(1.4, 1.6, tt)} depthWrite={false} /></mesh> : null}<NuvemLente cam={cam} a={1 - ease("out", cl(tt / 0.42))} /></Micro>) };
};
/* ---- 19.12b · os dedos escolhem, trocam de ideia e pegam o sétimo ---- */
const p1912b = (c: Ctx): Saida => {
  const { tt } = c, cam: Cam = { p: [0.562, MESA + 0.075, 0.13], l: [0.53, MESA + 0.0135, 0.012], fov: 36, near: 0.004 }, WZ = 0.0205;
  const mao = (s: number): V3 => kf3(s, [[0, [0.474, MESA + 0.034, 0.012]], [0.12, [0.4962, MESA + 0.0205, 0.016], "in"], [0.22, [0.506, MESA + 0.03, 0.016], "out"], [0.34, [0.5224, MESA + 0.0205, 0.016], "in"], [0.44, [0.5224, MESA + 0.034, 0.016], "out"], [0.55, [SL[0], MESA + 0.026, WZ]], [0.62, [SL[0], MESA + 0.0125, WZ], "in"], [0.68, [SL[0], MESA + 0.0125, WZ]], [0.92, [SL[0] + 0.012, MESA + 0.062, 0.004], "in"]]), v = kf(tt, [[0, 0.0045], [0.55, 0.0075], [0.63, 0.0026, "in"]]), g = mao(tt);
  const he: At = (s) => { const a = mao(Math.max(s, 0.68)); return { p: seq(s, [[0, [FINGE, DEITA, { te: 0.9, mo: 0.3 }]], [0.36, [{ o1: 0.5, mo: 0.1, te: 0, mc: 0.2 }], 0.08], [0.46, [FINGE], 0.06], [0.62, [F.espanto, { es: 1.2, gy: 0 }], 0.05], [0.74, [F.panico, both([0.9, 0.5, 0.2], "aberta")], 0.08]]), w: H(SL[0] + a[0] - SL[0], SL[2] + 0.0053 + a[2] - WZ, 0, 0.0036 + a[1] - MESA - 0.0125) }; };
  const cai = ease("in", cl((tt - 0.72) / 0.12)), qk = kick(tt - 0.84, 40, 10);
  return { cam, luz: <LuzCozinha hora="festa" alvo={[0.53, MESA, 0.02]} r={0.14} dir={[-0.5, 0.9, 0.7]} />, foco: [0.54, MESA + 0.012, 0.018], faixa: 0.07, boke: 1.8, ao: 0.006, tremor: tremor(tt, [[0.12, 0.014], [0.34, 0.014], [0.62, 0.03]]),
    nos: (<Micro c={c} cam={cam} pano={[0.5, 0, 0.05]} cad={[]} tr={0.001} sem="l" mf={{ semBisc: [5, 6] } as any}><Monte p={[SL[0], MESA + 0.0055, SL[2] + 0.004]} s={0.026} h={0.07} c="#a8622c" /><Biscoito semPerna p={[PBAND[0] + 0.0524 + 0.019 * cai, MESA + 0.0068 + 0.004 * Math.sin(cai * PI), 0.0305]} r={[-PI / 2, 0.12 * qk, 0.08 - 0.62 * cai]} />
      <Heroi d={HC[3]} at={he} c={c} cam={cam} seed={3} /><group position={g} rotation={[0, PI / 2, 0]}><MaoG {...pinca2(v, 1)} {...MANGA} ol={0.0006} /></group><Estalo p={[SL[0], MESA + 0.016, 0.018]} t={tt - 0.62} s={0.03} cam={cam.p} c="#fff3c4" dur={0.14} tras /></Micro>) };
};
/** o herói preso pela cintura na mão da avó. G = cintura; th = −π/2 deitado de costas → 0 em pé; ry = para onde ele está virado; v = folga dos dedos */
const Pincado: React.FC<{ c: Ctx; cam: Cam; G: V3; th?: number; ry?: number; v?: number; pose: (s: number) => PoseP; seed?: number }> = ({ c, cam, G, th = 0, ry = 0, v = 0.0016, pose, seed = 3 }) => (<><Heroi d={HC[3]} c={c} cam={cam} seed={seed} at={(s) => ({ p: P0(pose(s), { fx: th }), w: W(G[0], G[2], ry, kH, G[1] - 0.0052) })} /><group position={G} rotation={[th, 0, 0]}><group position={[0.002, -0.003, 0]}><MaoG {...pinca2(v, -1)} {...MANGA} ol={0.0006} /></group></group></>);
/** perninhas balançando no ar */
const PENDE = (s: number, a = 1): PoseP => ({ f0: [0.04, 0.1 + 0.1 * a * Math.sin(s * 13), 0.22 * a * Math.sin(s * 13)], f1: [0.04, 0.1 - 0.1 * a * Math.sin(s * 13), -0.22 * a * Math.sin(s * 13)], p0: 0.4, p1: 0.4 });
const GX = 0.72, GZ = -0.055, luzCopo = <LuzCozinha hora="festa" alvo={[GX, MESA + 0.1, GZ]} r={0.14} dir={[-0.5, 0.9, 0.7]} />;
const p1912c = (c: Ctx): Saida => {
  const { tt } = c, q = ease("io", cl(tt / 1.05)), cam: Cam = { p: [0.716, MESA + mix(0.285, 0.215, q), -0.05], l: [0.72, MESA + 0.0885, -0.056], fov: 34, near: 0.004 };
  const G: V3 = [GX, MESA + mix(0.16, 0.138, q), GZ], th = mix(-PI / 2, -0.35, ease("io", cl((tt - 0.86) / 0.27)));
  return { cam, luz: luzCopo, foco: G, faixa: 0.07, boke: 2, ao: 0.006,
    nos: (<Micro c={c} cam={cam} pano={[0.72, 0, -0.03]} cad={[]} tr={0.0011} sem=""><Pincado c={c} cam={cam} G={G} th={th} pose={(s) => P0(seq(s, [[0, [FINGE, { m0: [0.94, 0.12, 0.05], m1: [0.94, 0.12, 0.05], h0: "aberta", h1: "aberta", te: 0.9, mo: 0.3, b0: 0.5, b1: 0.5 }]], [0.24, [{ o1: 0.9, te: 0, mo: 0.05, mc: 0.1, gx: 0.6 }], 0.06], [0.38, [{ o0: 1.1, o1: 1.1, ny: 0.8, gx: 0.9, gy: -0.4 }], 0.1], [0.58, [F.panico, { ny: 0.5, gx: 0.6, gy: -0.3 }], 0.06], [0.8, [{ ny: 0, gx: 0 }], 0.1]]) as PoseP, tt > 0.56 ? { ...PENDE(s), ...both([0.8 + 0.12 * Math.sin(s * 23), 0.4 + 0.3 * Math.sin(s * 19), 0.1], "aberta") } : {})} /></Micro>) };
};

/* ==== 19.13 e 19.14 · só o cachorro sabe ==== */
const LAT = [1.05, 1.4];
const p1913a = (c: Ctx): Saida => {
  const { tt } = c, cam = camJanela(), viu = sm(0.5, 0.62, tt), b = Math.max(...LAT.map((a) => win(tt, a, a + 0.17, 0.035))), en = Math.max(...LAT.map((a) => win(tt, a - 0.16, a - 0.01, 0.05))), tr = LAT.reduce((s, a) => s + ring(tt - a, 70, 9), 0), bobo = 1 - viu;
  return { cam, luz: <LuzCozinha hora="festa" alvo={[-0.7, 1, -1.6]} r={2.2} />, foco: [-0.75, 1.4, -2.2], faixa: 1, boke: 1.9, tremor: tremor(tt, LAT.map((a) => [a, 0.09])),
    nos: (<><Cozinha t={c.t} hora="festa" cam={cam.p} mesa="toalha" cadeiras={CADF} festa porta={1} novo={1} relogio={16} embaca={mix(0.34 + 0.3 * Math.abs(Math.sin(tt * 3.1)), 0.22, viu)} treme={0.014 * tr} /><Enfeites t={c.t} />
      <Cao p={[-0.75, 0.02 * Math.sin(tt * 3.1) * bobo + 0.05 * viu + 0.05 * b, -2.95]} s={0.92} t={c.t} boca={Math.max(b, 0.3 * bobo)} olho={mix(0.8, 1.2, viu) - 0.4 * b} sobr={viu} olhar={[mix(-0.1, 0.85, viu), mix(0.1, -0.75, viu)]} orelha={mix(0, 0.5, viu) + ring(tt - 0.52, 20, 5) * 0.3 + 0.9 * b} cab={[mix(0.02, 0.16 * en - 0.28 * b, viu), 0.14 * viu, -0.16 * bobo]} rabo={mix(1, 0.4, viu)} sus={en - 0.4 * b} />
      {LAT.map((a, i) => <Estalo key={i} p={[-0.8, 1.62, -2.95]} t={tt - a} s={1.5} cam={cam.p} c="#fff3c4" dur={0.24} o={3} tras />)}</>) };
};
const p1913b = (c: Ctx): Saida => {
  const { tt } = c, cam: Cam = { p: [0.72, MESA + 0.108, 0.035], l: [0.72, MESA + 0.112, -0.06], fov: 34, near: 0.004 }, G: V3 = [GX, MESA + 0.1102, GZ];
  return { cam, luz: luzCopo, foco: G, faixa: 0.06, boke: 2, ao: 0.006, tremor: tremor(tt, [[0.04, 0.03]]),
    nos: (<Micro c={c} cam={cam} pano={[0.72, 0, 0]} cad={[]} tr={0.0011} sem="" mf={{ ondas: [cl(tt * 1.5), cl((tt - 0.12) * 1.5), cl((tt - 0.24) * 1.5)] } as any}><Turma c={c} cam={cam.p} so="a" pos={{ a: [0.62, -0.8, 0] }} olhar={() => [-0.75, 1.4, -2]} ol={0.6} /><Pincado c={c} cam={cam} G={G} pose={(s) => P0(seq(s, [[0, [F.panico, { np: 0.35, gy: -0.8 }]], [0.24, [F.espanto, { np: -0.25, ny: -0.5, gx: -0.8, gy: 0.4 }], 0.08], [0.42, [F.esperanca, { np: -0.25, ny: -0.5, gx: -0.8, gy: 0.3 }], 0.1]]) as PoseP, { ...PENDE(s, 0.7), ...both([0.86, 0.3, 0.2], "aberta") })} /></Micro>) };
};
/* ---- 19.14 · ganhou um chapéu ---- */
const p1914a = (c: Ctx): Saida => {
  const { tt } = c, cam: Cam = { p: [0.636, MESA + 0.137, 0.026], l: [1.4, MESA + 0.19, 0.02], fov: 40, near: 0.004 }, G: V3 = [GX, MESA + 0.128, -0.012], T = 0.42, ch = ease("in", cl((tt - 0.14) / (T - 0.14)));
  const cab: V3 = [2.12, 0.79, -0.1], alvo: V3 = [2.13, 1.06 + 0.2 * (1 - ch), -0.1], larga = sm(T + 0.08, T + 0.25, tt);
  const poe: At = (u) => { const w = W(2.42, 0.24, -PI / 2 - 0.35, undefined, 0.36); w.w0 = [[alvo[0] + 0.05, alvo[1] + 0.05, alvo[2] - 0.05], 1 - larga]; w.w1 = [[alvo[0] + 0.05, alvo[1] + 0.05, alvo[2] + 0.13], 1 - larga]; return { p: P0(u < T ? P(F.sorriso, { fg: 1 }) : F.gargalha, both([0.5, 0.8, 0.4], "aberta"), { np: 0.12 }), w }; };
  const da: At = (u) => { const w = W(1.98, 0.74, -2.5); w.w0 = [[1.88, 0.5 + 0.012 * Math.sin(u * 15), 0.36], 1]; return { p: P0(F.alegre, { h0: "pinca", m1: M.peito }, olha(1.98, 0.74, -2.5, 0.7, cab)), w }; };
  return { cam, luz: <LuzCozinha hora="festa" alvo={[0.76, MESA + 0.1, 0]} r={1.6} dir={[-0.6, 0.85, 0.6]} />, foco: [1.5, MESA + 0.2, -0.05], faixa: 1.6, boke: 0.9, tremor: tremor(tt, [[T, 0.004]]),
    nos: (<Micro c={c} cam={cam} pano={[0.8, 0, 0]} cad={[]} tr={0.0016} sem="lay"><Cao p={[2.24, 0, -0.1]} ry={-PI / 2} s={0.62} t={c.t} pose="sentado" olho={1.1} sobr={mix(0.2, -0.5, sm(T, T + 0.1, tt))} olhar={[0.12, 0.05]} orelha={0.2 + 0.5 * kick(tt - T, 30, 8)} cab={[0.1 + 0.16 * kick(tt - T, 26, 8), 0.05, 0]} rabo={0.3} chapeu={tt >= T ? <ChapeuFesta c="#ff5f9a" c2="#ffd23f" s={0.62} inc={0.12 * ring(tt - T, 30, 7)} /> : undefined} />
      {tt < T ? <group position={alvo} scale={0.384}><group position={[0, -0.43, 0]}><ChapeuFesta c="#ff5f9a" c2="#ffd23f" /></group></group> : null}
      <Vivo d={AMIGOS[1]} at={poe} t={tt} t0={0} cam={cam.p} q={512} seed={5} ol={0.8} cabeca={<ChapeuFesta c="#35c4b0" c2="#ffd23f" />} /><Vivo d={AMIGOS[3]} at={da} t={tt} t0={0} cam={cam.p} q={512} seed={9} ol={0.8} cabeca={<ChapeuFesta c="#ff9a3c" c2="#ffffff" />} /><group position={[1.86, 0.5 + 0.012 * Math.sin(tt * 15), 0.33]} rotation={[0, -PI / 2, 0]} scale={5}><Biscoito p={[0, 0, 0]} /></group>
      <Heroi d={HC[3]} c={c} cam={cam} seed={3} at={(s) => ({ p: P0(F.alegre, { fe: 0, o0: 1.2, o1: 1.2, ny: -0.5, np: -0.08, gx: 0.7, gy: 0.15 }, { ...PENDE(s, 0.8), m0: [0.4, 0.5, 0.5], h0: "aberta", m1: [0.55 + 0.2 * Math.sin(s * 21), 0.82, 0.2], h1: "aberta" }), w: W(G[0], G[2], 0.25, kH, G[1] - 0.0052) })} />
      <group position={G} rotation={[0, 0.5, 0]}><group position={[-0.002, -0.004, 0]}><MaoG {...pinca2(0.0022, 1)} {...MANGA} ol={0.0006} /></group></group></Micro>) };
};
const p1914b = (c: Ctx): Saida => {
  const { tt } = c, cam: Cam = { p: [0.803, MESA + 0.136, 0.012], l: [0.72, MESA + 0.1295, -0.013], fov: 34, near: 0.004 }, G: V3 = [GX, MESA + 0.128, -0.012];
  return { cam, luz: <LuzCozinha hora="festa" alvo={[0.72, MESA + 0.12, 0]} r={0.14} dir={[0.8, 0.8, 0.5]} />, foco: G, faixa: 0.06, boke: 2.4, ao: 0.006,
    nos: (<Micro c={c} cam={cam} pano={[0.6, 0, 0]} cad={CADF.slice(0, 2)} tr={0.0011} sem="la"><Turma c={c} cam={cam.p} so="l" olhar={() => [2.6, 1, -0.2]} ol={0.6} /><Pincado c={c} cam={cam} G={G} ry={PI / 2 + 0.12} v={0.0022} pose={(s) => P0(seq(s, [[0, [F.alegre, { fe: 0, o0: 1.2, o1: 1.2, np: -0.05 }, { m0: [0.1, 0.1, 0.9], m1: [0.1, 0.1, 0.9], h0: "aponta", h1: "aponta" }]], [0.34, [F.tedio, { bags: 0, np: 0.12, mc: -0.3, m0: [0.3, -0.7, 0.1], m1: [0.3, -0.7, 0.1], h0: "solta", h1: "solta" }], 0.16]]) as PoseP, PENDE(s, 0.6 * (1 - sm(0.3, 0.45, s))))} /></Micro>) };
};

/* ==== 19.15 · um dedo do leite ==== */
const LEITE = MESA + 0.0885;
const Grao: React.FC<{ de: V3; t: number }> = ({ de, t }) => { if (t < 0) return null; const y = de[1] - 0.6 * t * t; return y < LEITE ? null : <TM geo={GEO.sphL} c="#a8622c" mk="skin" p={[de[0], y, de[2]]} s={0.0012} ol={0.4} />; };
/** meio copo visto por dentro: só a parede do fundo, para o vão entre a sola e o leite ficar limpo */
const MEIO_COPO = new THREE.CylinderGeometry(0.0347, 0.0347, 0.032, 28, 1, true, PI, PI);
/** o herói pendurado pelo capuz: a mão da avó fica toda atrás dele. yS = altura das solas */
const PeloCapuz: React.FC<{ yS: number }> = ({ yS }) => { const m = pinca2(0.0003, -1); return <group position={[GX - 0.006, yS + 0.015, -0.06]}><MaoG {...m} dedos={m.dedos.slice(0, 2)} {...MANGA} ol={0.0006} /></group>; };
const p1915a = (c: Ctx): Saida => {
  const { tt } = c, C: V3 = [GX, LEITE + 0.0135, -0.06], cam: Cam = { p: [GX + 0.108, C[1] + 0.003, -0.06], l: C, fov: 30, near: 0.004 }, imp = win(tt, 0.2, 0.66, 0.07), sai = ease("in", cl((tt - 1.3) / 0.3));
  const yS = LEITE + 0.0085 + 0.02 * (1 - ease("out", cl(tt / 0.2))) - 0.0012 * kick(tt - 0.18, 34, 9) + 0.03 * sai, rim = (i: number): V3 => [GX - 0.0345 * Math.sin((i * PI) / 14), LEITE + 0.0125, -0.06 + 0.0345 * Math.cos((i * PI) / 14)];
  const anel = (k: number) => { const u = (tt - k) * 1.1; return u > 0 && u < 0.75 ? <mesh key={k} geometry={GEO.torF} position={[GX, LEITE + 0.0002, -0.06]} rotation={[PI / 2, 0, 0]} scale={[0.0664 * cl(0.1 + 1.3 * u, 0, 0.96), 0.0664 * cl(0.1 + 1.3 * u, 0, 0.96), 0.02 * (1 - u)]} material={toonM("#a9c6f2", "skin")} /> : null; };
  return { cam, luz: <LuzCozinha hora="festa" alvo={C} r={0.12} dir={[0.8, 0.9, 0.35]} />, foco: C, faixa: 0.05, boke: 2.1, ao: 0.006, tremor: [0.02 * imp * Math.sin(tt * 88), 0.02 * imp * Math.cos(tt * 71), 0],
    nos: (<Micro c={c} cam={cam} pano={[0.6, 0, 0]} cad={CADF.slice(0, 2)} tr={0.0009} sem="l">{imp > 0.02 ? <Impacto k="frio" at={cam.l} cam={cam.p} fov={cam.fov} t={c.t} op={imp} /> : null}
      <mesh geometry={MEIO_COPO} position={[GX, LEITE - 0.0035, -0.06]} material={toonM("#bfe6ff", "skin", undefined, { op: 0.35, em: "#cfeeff", ei: 0.55, side: THREE.DoubleSide })} renderOrder={3} /><TM geo={GEO.cyl} c="#ffffff" mk="skin" p={[GX, LEITE - 0.02, -0.06]} s={[0.0664, 0.04, 0.0664]} ol={0.5} />{anel(1.06)}{anel(1.18)}
      <Fino v={0.0003}>{Array.from({ length: 14 }, (_, i) => <Seg key={i} a={rim(i)} b={rim(i + 1)} r={0.00055} c="#eefaff" />)}{[0, 14].map((i) => <Seg key={i} a={rim(i)} b={[rim(i)[0], LEITE - 0.03, rim(i)[2]]} r={0.00055} c="#eefaff" />)}</Fino>
      <PeloCapuz yS={yS} /><Heroi d={HC[3]} c={c} cam={cam} seed={3} at={(s) => ({ p: P0(F.panico, { np: 0.1, gy: -0.7, f0: [0.05, 0.12 + 0.02 * Math.sin(s * 60), 0.16], f1: [0.05, 0.16 + 0.02 * Math.sin(s * 57 + 1), 0.05], p0: -0.5, p1: -0.5 }, both([0.8, 0.5, 0.1], "aberta")), w: W(GX, -0.06, PI / 2 - 0.15, kH, yS) })} /><Grao de={[GX + 0.0014, LEITE + 0.0085, -0.058]} t={tt - 0.9} /></Micro>) };
};
const p1915b = (c: Ctx): Saida => {
  const { tt } = c, cam: Cam = { p: [-0.45, MESA + 0.024, 0], l: [-0.5, MESA + 0.099, -0.4], fov: 48, near: 0.004 }, Q: V3 = [-0.48, MESA + 0.0152, -0.108], limpo = tt > 0.62;
  const L: At = (u) => ({ p: P0(F.tedio, { bags: 0, o0: 0.85, o1: 0.85, mc: -0.3, mw: 0.42, ny: 0.4, gx: 0.8, cp: 0.22, np: 0.04 + 0.03 * Math.sin(u * 2), f0: [0.02, 0.48, 0.5], f1: [0.02, 0.48, 0.5] }, both(M.baixo)), w: W(-0.5, -0.72, 0, undefined, 0.115) });
  const he: At = (s) => ({ p: seq(s, [[0, [FINGE, { te: 0.9, mo: 0.3, m0: [0.94, 0.12, 0.05], m1: [0.94, 0.12, 0.05], h0: "aberta", h1: "aberta" }]], [0.44, [{ o1: 0.9, te: 0, mo: 0.05, mc: 0 }], 0.06], [0.56, [F.neutro, { o0: 0, o1: 0, puff: 0, mo: 0.5, mr: 1, mw: 0.4, cp: 0.24, np: 0.15 }, both(M.baixo)], 0.07], [0.72, [F.espanto, { cp: -0.1, np: -0.55, ny: 0.2, gy: 0.8, sh: 0 }], 0.12, "back"]]), w: H(Q[0], Q[2], mix(0, PI - 0.75, ease("io", cl((s - 0.68) / 0.16))), 0.0152 - 0.0006) });
  const mo: V3 = add3([Q[0], Q[1] + 0.0052, Q[2]], [-0.02, 0.09, -0.06], ease("in", cl((tt - 0.3) / 0.24)));
  return { cam, luz: <LuzCozinha hora="festa" alvo={[-0.48, MESA + 0.03, -0.12]} r={0.6} dir={[0.5, 0.85, 0.8]} />, foco: Q, faixa: 0.16, boke: 1.4, ao: 0.01,
    nos: (<Micro c={c} cam={cam} pano={[-0.46, 0, -0.03]} cad={[]} tr={0.0011} sem="i"><LiaV {...fala(L, c)} cam={cam.p} q={900} seed={6} ol={0.6} /><Heroi d={limpo ? HEROI : HC[3]} at={he} c={c} cam={cam} />{tt < 0.56 ? <group position={mo}><group position={[0.002, -0.003, 0]}><MaoG {...pinca2(mix(0.0016, 0.007, sm(0.24, 0.34, tt)), -1)} {...MANGA} ol={0.0006} /></group></group> : null}
      <Poeira p={[Q[0], Q[1] + 0.012, Q[2] + 0.004]} t={tt - 0.56} s={0.02} n={10} c="#d9a066" dur={0.5} dir={[0.004, 0.006, 0.012]} /></Micro>) };
};

export const CENA19B: Plano[] = [
  { id: "19.8a", t0: 655.08, f: p198a }, { id: "19.8b", t0: 656.9, f: p198b }, { id: "19.9a", t0: 658.16, f: visto(1, 1) }, { id: "19.9b", t0: 658.75, f: p199b }, { id: "19.10a", t0: 659.84, f: visto(-1, 0) }, { id: "19.10b", t0: 660.35, f: p1910b },
  { id: "19.11a", t0: 661.39, f: p1911a }, { id: "19.11b", t0: 662.74, f: p1911b }, { id: "19.11c1", t0: 664.39, f: p1911c1 }, { id: "19.11c2", t0: 664.85, f: p1911c2 }, { id: "19.12a", t0: 665.49, f: p1912a }, { id: "19.12b", t0: 667.44, f: p1912b }, { id: "19.12c", t0: 668.34, f: p1912c },
  { id: "19.13a", t0: 669.47, f: p1913a }, { id: "19.13b", t0: 671.07, f: p1913b }, { id: "19.14a", t0: 671.68, f: p1914a }, { id: "19.14b", t0: 672.45, f: p1914b }, { id: "19.15a", t0: 673.13, f: p1915a }, { id: "19.15b", t0: 674.75, f: p1915b },
];
