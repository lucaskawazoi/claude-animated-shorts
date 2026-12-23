// Capas do episódio 1. Quadro próprio (ou plano do filme com a câmera refeita) + rótulo de tamanho: só número e unidade, porque o vídeo é dublado.
// Composição CNVcapa: um conceito por quadro. Régua: a capa do vídeo de 16 mi do TOI (dois rótulos com seta, um rosto grande) lida a 168 px.
import React, { useEffect, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Cam, Ctx, Saida, Tela, Vivo, planoEm } from "./palco";
import { F, corre, naCabeca, solve } from "./cena-util";
import { Def, PoseP } from "./atuar";
import { HEROI, LIA, TEO, TURMA } from "./elenco";
import { V3, add3 } from "./num";
import { P0, both } from "./util-l2";
import { MAO, MangaSolta, MaoGigante, qMao } from "./mao-gigante";
import { giga } from "./cena07";
import { Praca15, luzT } from "./cena15";
import { Ceu7, Predio, Rua7 } from "./lugar-rua";
import { NuvemFofa } from "./mundo";
import { EP_FIM, TODOS } from "./Ep";

type Tom = "verm" | "verde" | "azul";
const TOM: Record<Tom, [string, string]> = { verm: ["#ff6a4d", "#d30f1d"], verde: ["#8dff5c", "#0fa33a"], azul: ["#5cd0ff", "#1255e0"] };
/** número gordo inclinado com contorno branco e sombra escura; `seta` = [x0, y0, x1, y1, curva] em px do quadro de 1920 */
export const Rotulo: React.FC<{ x: number; y: number; num: string; un: string; tom: Tom; s?: number; rot?: number; seta?: [number, number, number, number, number] }> = ({ x, y, num, un, tom, s = 1, rot = -4, seta }) => {
  const [a, b] = TOM[tom], id = `g${tom}${Math.round(x)}${Math.round(y)}`, T = { fontFamily: "Mont9", fontWeight: 900, fontSize: 250 * s, letterSpacing: -10 * s } as const;
  let S: React.ReactNode = null;
  if (seta) { const [x0, y0, x1, y1, k] = seta, mx = (x0 + x1) / 2 - (y1 - y0) * k, my = (y0 + y1) / 2 + (x1 - x0) * k, an = Math.atan2(y1 - my, x1 - mx), L = 92 * s, w = 58 * s, bx = x1 - Math.cos(an) * L * 0.8, by = y1 - Math.sin(an) * L * 0.8, d = `M${x0} ${y0} Q${mx} ${my} ${bx} ${by}`, P = [[x1, y1], [x1 - Math.cos(an) * L - Math.sin(an) * w, y1 - Math.sin(an) * L + Math.cos(an) * w], [x1 - Math.cos(an) * L + Math.sin(an) * w, y1 - Math.sin(an) * L - Math.cos(an) * w]].map((q) => q.map((v) => v.toFixed(1)).join(" ")).join("L");
    S = <>{[["#1a1033", 66], ["#ffffff", 46], [b, 24]].map(([c, e], i) => <g key={i}><path d={d} fill="none" stroke={c as string} strokeWidth={(e as number) * s} strokeLinecap="round" /><path d={`M${P}Z`} fill={c as string} stroke={c as string} strokeWidth={Math.max(1, ((e as number) - 24) * s)} strokeLinejoin="round" /></g>)}</>; }
  const texto = (p: React.SVGProps<SVGTextElement>) => <text x={0} y={0} style={T} strokeLinejoin="round" {...p}>{num}<tspan dx={26 * s} style={{ fontSize: 190 * s }}>{un}</tspan></text>;
  return (<svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}><defs><linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop offset="0.15" stopColor={a} /><stop offset="0.95" stopColor={b} /></linearGradient></defs>{S}
    <g transform={`translate(${x} ${y}) rotate(${rot}) skewX(-9)`}>{texto({ stroke: "#1a1033", strokeWidth: 74 * s, fill: "#1a1033", transform: `translate(${7 * s} ${10 * s})` })}{texto({ stroke: "#ffffff", strokeWidth: 48 * s, fill: "#ffffff" })}{texto({ fill: `url(#${id})` })}</g></svg>);
};
/** tracinhos amarelos de susto em volta da cabeça */
const Risquinhos: React.FC<{ p: number[][] }> = ({ p }) => <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>{["#1a1033", "#ffe23d"].map((c, i) => p.map((q, k) => <path key={`${i}${k}`} d={`M${q[0]} ${q[1]} L${q[2]} ${q[3]}`} stroke={c} strokeWidth={i ? 15 : 27} strokeLinecap="round" />))}</svg>;
/** um plano do filme parado no segundo t, com outra câmera e os rótulos */
const doFilme = (t: number, dom: React.ReactNode, o: (s: Saida) => Partial<Saida> = () => ({})) => (): Saida => { const [p, c] = planoEm(TODOS, t, EP_FIM), s = p.f(c); return { ...s, tremor: [0, 0, 0], borra: undefined, sat: 0.2, contraste: 0.08, vin: 0.12, ...o(s), dom }; };

// ---------------- 1 · os dois tamanhos: o mesmo menino, de 30 m e de 2 cm, cara a cara ----------------
const capa1 = (c: Ctx): Saida => {
  const g = { p: P0(F.sagaz, { ny: -0.36, gx: -0.75, gy: -0.35, nr: 0.07, np: 0.08, sh: 0.1 }), w: giga({ pos: [0, 0, 0], ry: -0.05 }) }, H = naCabeca(HEROI, solve(HEROI, g.p, g.w), [0, 0, 0]);
  const cam: Cam = { p: add3(H, [-7.3, -0.1, 27.6]), l: add3(H, [-7.3, 0.85, 0]), fov: 35, far: 900 }, PE = add3(H, [-13.6, -5.75, 6.5]);
  const q = qMao([-0.97, 0.1, 0.2], [0.04, -1, 0.12]), mini = { p: P0(F.panico, { ...both([0.78, 0.6, 0.25], "aberta"), ny: 0.3, np: -0.12, gx: 0.5, gy: 0.3 }), w: { pos: PE, ry: 0.2, k: 2.7 } };
  return { cam, luz: luzT(add3(H, [-3, 0, 3]), 12, [-0.18, 0.85, 0.95]), foco: 26, faixa: 18, boke: 1.2, ao: 0.6, sat: 0.2, contraste: 0.08, vin: 0.1, nevoa: ["#e6f4ff", 34, 118],
    nos: (<><Ceu7 hora="manha" t={c.t} nuvens={false} /><group position={[0, 4, 0]}><Praca15 t={c.t} semCeu />{[[-26, -46, 7, "#ffd9b0"], [-12, -60, 9, "#e4ccff"], [8, -56, 6, "#ffc7dc"], [30, -50, 8, "#bfe3ff"], [-44, -52, 6, "#ffe98f"]].map(([x, z, n, k], i) => <Predio key={i} p={[x as number, 0, z as number]} n={n as number} w={11} d={8} c={k as string} />)}</group><NuvemFofa p={add3(H, [-17, 5.5, -30])} s={4.2} n={2} /><NuvemFofa p={add3(H, [2, 8.5, -34])} s={3.6} n={4} /><Vivo d={HEROI} at={() => g} t={c.t} t0={0} cam={cam.p} q={2048} seed={1} semMola vida={0} ol={0.7} />
      <MaoGigante pose={MAO.plataforma} lado={-1} p={add3(PE, [3.1, -0.62, -0.3])} q={q} s={4.4} semManga /><MangaSolta a={add3(PE, [3.1, -0.62, -0.3])} b={add3(PE, [10, -8, -2])} s={4.4} />
      <Vivo d={HEROI} at={() => mini} t={c.t} t0={0} cam={cam.p} q={1536} seed={2} semMola vida={0} ol={0.8} /></>),
    dom: <><Risquinhos p={[[262, 606, 200, 572], [306, 540, 268, 480], [606, 540, 644, 480], [650, 606, 712, 572]]} /><Rotulo x={56} y={246} num="2" un="cm" tom="verde" s={0.94} seta={[250, 296, 372, 452, 0.2]} /><Rotulo x={640} y={236} num="30" un="m" tom="verm" s={0.86} rot={-3} seta={[1000, 270, 1130, 372, -0.22]} /></> };
};
// ---------------- 3 · corre! o gigante por cima das casas e a turma fugindo para a câmera ----------------
const capa3 = (c: Ctx): Saida => {
  const g0 = { p: P0(F.sagaz, { ny: -0.12, gx: -0.2, gy: -0.6, np: 0.16, nr: 0.05 }), w: giga({ pos: [0, 0, 0], ry: 0 }) }, h0 = naCabeca(HEROI, solve(HEROI, g0.p, g0.w), [0, 0, 0]), ALVO: V3 = [3.3, 8.75, -4.6], g = { p: g0.p, w: giga({ pos: [ALVO[0] - h0[0], ALVO[1] - h0[1], ALVO[2] - h0[2]], ry: 0 }) };
  const cam: Cam = { p: [0, 0.78, 19.2], l: [0, 5.05, 0], fov: 47.5, far: 900 }, K: [Def, number, number, PoseP, number, number][] = [[TEO, -1.3, 15.9, F.panico, 0.4, 0.12], [LIA, 0.15, 16.5, F.grito, 2.0, -0.05], [TURMA[2], 1.55, 15.9, F.panico, 1.2, -0.2], [TURMA[6], -2.9, 14.2, F.susto, 2.7, 0.2], [TURMA[4], 3.0, 14.0, F.susto, 0.1, -0.25], [TURMA[8], -0.35, 13.2, F.panico, 1.7, 0]];
  return { cam, luz: luzT([0, 3, 8], 16, [-0.3, 0.8, 0.8]), foco: 6, faixa: 30, boke: 0.6, ao: 0.4, sat: 0.2, contraste: 0.08, vin: 0.12,
    nos: (<><Rua7 t={c.t} hora="manha" /><Vivo d={HEROI} at={() => g} t={c.t} t0={0} cam={cam.p} q={2048} seed={1} semMola vida={0} ol={0.7} />
      {K.map(([d, x, z, f, fase, ry], i) => <Vivo key={i} d={d} at={() => ({ p: P0(f, corre(fase, 1), { ...both([0.7, 0.75, 0.2], "aberta"), np: -0.1 }), w: { pos: [x, 0.04, z], ry } })} t={c.t} t0={0} cam={cam.p} q={1024} seed={i + 3} semMola vida={0} />)}</>),
    dom: <Rotulo x={70} y={250} num="30" un="m" tom="verm" s={0.95} seta={[600, 190, 850, 270, -0.18]} /> };
};
// ---------------- foto do canal: a cabeça dele de frente, o topete inteiro, fundo que se vê a 32 px (o centro 1080×1080 vira o círculo) ----------------
const foto = (c: Ctx): Saida => {
  const g = { p: P0(F.sagaz, { ny: 0.2, gx: 0.25, gy: 0.1, nr: -0.05, np: -0.02, sh: 0.1 }), w: { pos: [0, 0, 0] as V3, ry: 0, k: 1 } }, H = naCabeca(HEROI, solve(HEROI, g.p, g.w), [0, 0, 0]), cam: Cam = { p: add3(H, [0, 0.1, 4.3]), l: add3(H, [0, 0.13, 0]), fov: 26 };
  return { cam, luz: luzT(H, 6, [-0.3, 0.9, 1]), foco: 4.3, faixa: 6, boke: 0, ao: 0.06, sat: 0.2, contraste: 0.08, vin: 0, nos: (<><mesh position={add3(H, [0, 0, -3])}><planeGeometry args={[30, 20]} /><meshBasicMaterial color="#ffc81f" toneMapped={false} /></mesh>
    {Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * 2 * Math.PI, b = a + Math.PI / 14, R = 9, z = -2.9, v = new Float32Array([0, 0, 0, Math.cos(a) * R, Math.sin(a) * R, 0, Math.cos(b) * R, Math.sin(b) * R, 0]); return <mesh key={i} position={add3(H, [0, 0.05, z])}><bufferGeometry><bufferAttribute attach="attributes-position" args={[v, 3]} /></bufferGeometry><meshBasicMaterial color="#ffe168" toneMapped={false} side={2} /></mesh>; })}
    <Vivo d={HEROI} at={() => g} t={c.t} t0={0} cam={cam.p} q={3072} seed={1} semMola vida={0} ol={1.25} /></>) };
};
// ---------------- faixa do canal: TOPETE, com a cabeça dele no lugar do O; tudo o que importa cabe na faixa do meio (1160×317 no quadro de 1920) ----------------
const RAIOS = (H: V3, z: number) => (<><mesh position={add3(H, [0, 0, z - 0.1])}><planeGeometry args={[90, 60]} /><meshBasicMaterial color="#ffc81f" toneMapped={false} /></mesh>{Array.from({ length: 18 }, (_, i) => { const a = (i / 18) * 2 * Math.PI, b = a + Math.PI / 18, R = 40, v = new Float32Array([0, 0, 0, Math.cos(a) * R, Math.sin(a) * R, 0, Math.cos(b) * R, Math.sin(b) * R, 0]); return <mesh key={i} position={add3(H, [0, 0, z])}><bufferGeometry><bufferAttribute attach="attributes-position" args={[v, 3]} /></bufferGeometry><meshBasicMaterial color="#ffe168" toneMapped={false} side={2} /></mesh>; })}</>);
const LETRAS = () => { const px = 244, cv = document.createElement("canvas").getContext("2d")!; cv.font = `900 ${px}px Mont9`; const w = (t: string) => cv.measureText(t).width - 6, D = px * 0.86, g = 14, tot = w("T") + g + D + g + w("PETE"), x0 = 960 - tot / 2; return { px, D, xT: x0, xO: x0 + w("T") + g + D / 2, xP: x0 + w("T") + g + D + g, base: 574 + px * 0.35, w }; };
const faixa = (c: Ctx): Saida => {
  const L = LETRAS(), fov = 20, DC = 12, h = DC * Math.tan((fov * Math.PI) / 360), M = (x: number, y: number, z = 0): V3 => { const k = (DC - z) / DC; return [((x - 960) / 540) * h * k, ((540 - y) / 540) * h * k, z]; };
  const cam: Cam = { p: [0, 0, DC], l: [0, 0, 0], fov }, kO = ((L.D / 540) * h) / 1.0, alvo = M(L.xO, 581), g0 = { p: P0(F.sagaz, { ny: 0.16, gx: 0.2, gy: 0.05, nr: -0.04 }), w: { pos: [0, 0, 0] as V3, ry: 0, k: kO } }, o0 = naCabeca(HEROI, solve(HEROI, g0.p, g0.w), [0, 0, 0]), cabO = { p: g0.p, w: { pos: [alvo[0] - o0[0], alvo[1] - o0[1], alvo[2] - o0[2]] as V3, ry: 0, k: kO } };
  // quem espia por trás das letras: a cabeça no ponto dado, o corpo some atrás da letra
  const espia = (d: Def, o: PoseP[], x: number, y: number, k: number, ry: number) => { const p = P0(...o), q = naCabeca(d, solve(d, p, { pos: [0, 0, 0], ry, k }), [0, 0, 0]), a = M(x, y, -0.6); return { p, w: { pos: [a[0] - q[0], a[1] - q[1], a[2] - q[2]] as V3, ry, k } }; };
  const G: [Def, { p: any; w: any }][] = [[LIA, espia(LIA, [F.alegre, { ...both([0.5, 0.75, 0.3], "aberta"), ny: -0.2 }], L.xP + L.w("P") * 0.95 + 56, 451, 0.39, -0.1)], [TEO, espia(TEO, [F.sorriso, { ny: -0.35, gx: -0.5 }], L.xP + L.w("PETE") - 88, 447, 0.41, -0.15)], [HEROI, espia(HEROI, [F.espanto, { ...both([0.7, 0.8, 0.2], "aberta"), ny: 0.2, gx: 0.4 }], L.xT + L.w("T") * 0.5, 460, 0.15, 0.1)]];
  const T = (t: string, x: number) => ["#14102b", "#ffffff"].map((k, i) => <text key={t + i} x={x} y={L.base} style={{ fontFamily: "Mont9", fontWeight: 900, fontSize: L.px, letterSpacing: -2 }} fill={i ? "#ffffff" : "#14102b"} stroke={i ? "none" : "#14102b"} strokeWidth={i ? 0 : 44} strokeLinejoin="round" transform={i ? undefined : "translate(0 9)"}>{t}</text>);
  return { cam, luz: luzT([0, 0, 0], 8, [-0.3, 0.9, 1]), foco: DC, faixa: 20, boke: 0, ao: 0.05, sat: 0.2, contraste: 0.08, vin: 0, nos: (<>{RAIOS([0, 0, 0], -4)}<Vivo d={HEROI} at={() => cabO} t={c.t} t0={0} cam={cam.p} q={2048} seed={1} semMola vida={0} soCabeca ol={1.3} />{G.map(([d, s], i) => <Vivo key={i} d={d} at={() => s} t={c.t} t0={0} cam={cam.p} q={1536} seed={i + 2} semMola vida={0} soCabeca={i === 1} ol={1.2} />)}</>),
    dom: <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>{T("T", L.xT)}{T("PETE", L.xP)}</svg> };
};
export const CAPAS: ((c: Ctx) => Saida)[] = [
  capa1,
  doFilme(165.66, <Rotulo x={1330} y={236} num="2" un="cm" tom="verde" s={0.9} rot={3} seta={[1560, 280, 1440, 372, -0.2]} />),
  capa3,
  doFilme(464.6, <Rotulo x={80} y={260} num="30" un="m" tom="verm" />),
  foto,
  faixa,
];
export const Capas: React.FC = () => {
  const fr = useCurrentFrame(), { width, height } = useVideoConfig(), [h] = useState(() => delayRender("fonte da capa")), [ok, poe] = useState(false);
  useEffect(() => { const f = new FontFace("Mont9", `url(${staticFile("fonts/Montserrat.ttf")})`, { weight: "100 900" }), b = new FontFace("Baloo", `url(${staticFile("fonts/Baloo2-800.ttf")})`); Promise.all([f.load(), b.load()]).then((L) => { L.forEach((x) => document.fonts.add(x)); poe(true); continueRender(h); }); }, [h]);
  const i = Math.min(fr, CAPAS.length - 1); return ok ? <Tela s={CAPAS[i]({ t: 3, tt: 3, d: 6, f: 75 })} chave={`capa${i}`} w={width} h={height} /> : <AbsoluteFill />;
};
export type { V3 };
