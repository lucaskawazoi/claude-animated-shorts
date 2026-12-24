// O VESTIDO DE CANTAR DA LIA (arte 2): festa da escola, feito em casa. Cetim de algodão com brilho contido e estrelinha tecida, gola redonda creme, manga bufante no elástico, saia de pregas, faixa amarela e laço atrás.
// A forma da saia, da manga, da faixa e do laço é a de `saias.tsx`; aqui está o que é só dela. Uso: ela cresceu e a barra já foi descida duas vezes (dois vincos velhos, o pano mais vivo embaixo de cada um) e continua alta; metade do alinhavo laranja
// ainda está lá; o elástico de uma manga cansou; quem deu o laço foi o irmão, torto. O pato veio junto: ela não canta sem ele, e a mãe o prendeu com dois alfinetes. Segredo: a música tem sete notas, e o vestido, sete botões. O último falta; ficou a linha.
import React from "react";
import * as THREE from "three";
import { G, ell } from "../../paint";
import { PI, cl, rnd, sm } from "../../v4/num";
import type { Def } from "../../v4/atuar";
import { GEO, TM } from "../../v4/malha";
import { LIA } from "../../elenco/gente";
import { OpM, mat } from "../materia";
import { type Pano, gs } from "./pano";
import { ATRAS, type Roupa2, type SobreP } from "./Corpo";
import { Preso, quat } from "./costura";
import { Anel, Pato, Quadril, assenta } from "./lia";
import { Botao, golaRedonda } from "./lia-pijama";
import { linha, mancha } from "./moletom";
import { desenhado, tece } from "./ponto";
import { Fita, Fofa, Laco, Saia } from "./saias";

const ROSA = "#f0669c", ROSA_V = "#e84a88", ROSA_E = "#b92f68", CREME = "#fff3dd", AM = "#ffcb3d", ROXO = "#6a5bd8", LAR = "#f0862c", TAU = PI * 2;
// ---------------- cetim de algodão: brilho contido, estrelinha da mesma cor tecida no pano ----------------
const CET: OpM & { nome: "algodao"; penugem: string } = { nome: "algodao", r: [0.4, 0.58], nf: 0.4, cf: 0.22, m: 0.1, vz: [0.1, 0.42], penugem: "#ffc4dc" };
const estrela = (g: G, r: number) => { g.beginPath(); for (let k = 0; k < 10; k++) { const a = (k * PI) / 5, l = (k % 2 ? 0.45 : 1) * r; k ? g.lineTo(l * Math.sin(a), -l * Math.cos(a)) : g.moveTo(0, -l); } g.closePath(); g.fill(); };
/** `ux`, `uy` = unidades do boneco por unidade de desenho */
const cetim = (g: G, W: number, H: number, rel: boolean, ux: number, uy: number, s = 0) => { g.fillStyle = rel ? "#808080" : ROSA; g.fillRect(-W / 2, -H / 2, W, H); const n = Math.round((W * ux) / 0.02); for (let i = 0; i < n; i++) { g.fillStyle = rel ? `rgba(${rnd(i + s) > 0.5 ? "255,255,255" : "0,0,0"},0.07)` : rnd(i * 3 + s) > 0.5 ? "rgba(255,214,230,0.1)" : "rgba(170,24,86,0.08)"; g.fillRect(-W / 2 + (W * i) / n, -H / 2, (W / n) * (0.4 + rnd(i * 5)), H); }
  const d = 0.078, nx = Math.max(2, Math.round((W * ux) / d)), ny = Math.ceil((H * uy) / (d * 0.72)); for (let j = 0; j <= ny; j++) for (let i = 0; i < nx; i++) { const x = -W / 2 + ((i + (j & 1 ? 0.75 : 0.25)) * W) / nx, y = -H / 2 + (j * d * 0.72) / uy; g.save(); g.translate(x, y); g.scale(1 / ux, 1 / uy); g.rotate(0.5 * (rnd(i * 7 + j * 13 + s) - 0.5)); g.fillStyle = rel ? "#b4b4b4" : "rgba(255,200,222,0.62)"; estrela(g, 0.0155); g.restore(); } };
/** franzido: risco macio que nasce na costura e some no pano. `y0` costura, `dir` para onde some */
const franzido = (g: G, W: number, n: number, y0: number, dir: number, l: number, rel: boolean, s = 0) => { for (let i = 0; i < n; i++) { const x = -W / 2 + ((i + 0.6 * rnd(i + s)) * W) / n, h = l * (0.4 + 0.8 * rnd(i * 3 + s)), gr = g.createLinearGradient(0, y0, 0, y0 + dir * h); gr.addColorStop(0, rel ? "rgba(0,0,0,0.75)" : "rgba(150,20,76,0.42)"); gr.addColorStop(1, rel ? "rgba(0,0,0,0)" : "rgba(150,20,76,0)"); g.fillStyle = gr; g.beginPath(); g.moveTo(x - (0.26 * W) / n, y0); g.lineTo(x + (0.26 * W) / n, y0); g.lineTo(x + (0.1 * W * (rnd(i * 5) - 0.5)) / n, y0 + dir * h); g.closePath(); g.fill(); } };
const pesp = (g: G, a: [number, number], b: [number, number], rel: boolean, w = 0.005, c = "#ffd0e2") => { linha(g, [a, b], rel ? "#404040" : "rgba(140,16,70,0.35)", w * 2.2); linha(g, [a, b], rel ? "#e8e8e8" : c, w * 0.9, [w * 2.8, w * 1.4]); };
const corpoM = () => desenhado("lia2v-corpo", { w: 2048, h: 900, tam: [2, 1], f: (rel) => (g) => { cetim(g, 2, 1, rel, 0.86, 0.66); const yc = 0.5 - 0.17 * 0.875; franzido(g, 2, 74, yc, -1, 0.16, rel); if (!rel) { for (const s of [-1, 1]) mancha(g, s * 0.5, -0.1, 0.2, "150,20,76", 0.35); mancha(g, 0.3, -0.25, 0.3, "255,220,234", 0.35); mancha(g, -0.35, -0.2, 0.3, "255,220,234", 0.3); }
  // a vista dos botões, e a costura do lado
  for (const x of [-0.042, 0.042]) { linha(g, [[x, -0.5], [x, yc]], rel ? "#303030" : "rgba(140,16,70,0.5)", 0.005); pesp(g, [x * 0.82, -0.5], [x * 0.82, yc], rel, 0.0036); } for (const s of [-1, 1]) linha(g, [[s * 0.5, -0.5], [s * 0.5, 0.5]], rel ? "#000000" : "rgba(140,16,70,0.5)", 0.006); } }, { ...CET, uv: [1.72, 0.58], forca: 0.012 });
const mangaM = (i: number) => desenhado(`lia2v-manga${i}`, { w: 900, h: 640, tam: [1, 1], f: (rel) => (g) => { cetim(g, 1, 1, rel, 0.95, 0.34, 3 + i); franzido(g, 1, 34, -0.42, 1, 0.36, rel, i); franzido(g, 1, 26, 0.5, -1, 0.3, rel, 9 + i); if (!rel) mancha(g, 0.1, 0.05, 0.3, "255,224,236", 0.45); } }, { ...CET, uv: [0.95, 0.34], forca: 0.03 });
const fofaM = () => mangaM(0);
/** a saia: cintura embaixo no desenho, barra em cima, frente nas duas pontas. Dois vincos de barra descida, o pano que o sol não viu, e metade do alinhavo */
const VINCOS = [-0.2, -0.31], saiaM = () => desenhado("lia2v-saia", { w: 3072, h: 640, tam: [3, 1], f: (rel) => (g) => { cetim(g, 3, 1, rel, 0.84, 0.32, 11); franzido(g, 3, 100, 0.5, -1, 0.5, rel, 4);
  if (!rel) { mancha(g, 0.7, 0.0, 0.5, "255,214,230", 0.3); mancha(g, -0.8, -0.05, 0.5, "255,214,230", 0.3); for (const y of VINCOS) { g.fillStyle = "rgba(222,34,112,0.3)"; g.fillRect(-1.5, -0.5, 3, y + 0.5); } }
  VINCOS.forEach((y, k) => { linha(g, [[-1.5, y], [1.5, y]], rel ? "#ffffff" : `rgba(255,226,238,${k ? 0.95 : 0.7})`, 0.013); linha(g, [[-1.5, y - 0.016], [1.5, y - 0.016]], rel ? "#202020" : "rgba(130,14,66,0.42)", 0.011); for (let i = 0; i < 120; i++) { g.fillStyle = rel ? "#000000" : "rgba(110,10,54,0.6)"; g.beginPath(); ell(g, -1.5 + i * 0.025, y + 0.026, 0.0024, 0.006); g.fill(); } });
  pesp(g, [-1.5, -0.42], [1.5, -0.42], rel, 0.008); linha(g, [[-1.5, -0.485], [1.5, -0.485]], rel ? "#404040" : "rgba(130,14,66,0.35)", 0.016);
  for (let i = 0; i < 20; i++) { const x = 1.08 + 0.042 * i, X = x > 1.5 ? x - 3 : x, y = -0.45 + 0.016 * (rnd(i) - 0.5); linha(g, [[X, y], [X + 0.024, y + 0.012 * (rnd(i * 3) - 0.5)]], rel ? "#ffffff" : LAR, 0.017); } } }, { ...CET, uv: [2.5, 0.32], forca: 0.018 });
/** meia-calça de fio: canelada fina, joelho que cedeu, um cerzido roxo que não é do mesmo roxo */
const pernaM = (i: number) => tece(`lia2v-perna${i}`, { w: 1024, h: 768, nx: 40, ny: 34, ra: 0.86, cano: true, fundo: "#4436a4", cor: (c, r) => (i && Math.abs(((c + 20) % 40) - 20) < 4 && r > 13 && r < 20 ? "#a99cff" : ROXO), abre: (u, v) => { const x = Math.min(u, 1 - u), k = 0.05 * gs(x, 0.12) * gs(v - 0.48, 0.12); return [u + (u < 0.5 ? -1 : 1) * k * 0.6 * x * 4, v - (v - 0.48) * k * 6]; }, tam: [1, 1], pinta: (g) => { for (const x of [-0.5, 0.5]) mancha(g, x, -0.02, 0.2, "150,138,255", 0.35); mancha(g, 0, 0.3, 0.4, "50,36,140", 0.3); } }, { uv: [0.5, 0.4], forca: 0.014, penugem: "#a79dff" });
const quadrilM = () => mat("malha", ROXO, { uv: [1.4, 0.3], m: 0.08, gasto: 0, cf: 0.4, nf: 0.6 });
const fita = (c: string, s = 0, lado?: THREE.Side) => mat("algodao", c, { r: [0.36, 0.55], vz: [0.14, 0.4], nf: 0.5, cf: 0.25, m: 0.07, gasto: 0, sem: 0.2 + s, lado }), li = (c: string) => mat("algodao", c, { m: 0.03, gasto: 0 }), aco = () => mat("aluminio", "#e8ecf2", { m: 0.05, gasto: 0 });

/** alfinete de segurança: duas hastes, a mola e a cabecinha */
const Alfinete: React.FC<{ r?: number }> = ({ r = 0 }) => <group rotation={[0, 0, r]}>{[-0.006, 0.006].map((y) => <mesh key={y} geometry={GEO.capo} material={aco()} position={[0, y, 0]} rotation={[0, 0, PI / 2 + y * 6]} scale={[0.0045, 0.03, 0.0045]} castShadow />)}<mesh geometry={GEO.torF} material={aco()} position={[-0.034, 0, 0]} scale={[0.016, 0.016, 0.05]} castShadow /><mesh geometry={GEO.capo} material={aco()} position={[0.032, 0, 0]} scale={[0.012, 0.008, 0.009]} castShadow /></group>;

/** sete lugares, do queixo à cintura; no último ficou só a linha */
const BOTOES = Array.from({ length: 7 }, (_, i) => 0.8 - 0.08 * i);
/** elástico e babadinho no fim da manga; o de um lado cansou, desceu e abriu */
const Babado: React.FC<{ q: Pano; i: number }> = ({ q, i }) => { const el = React.useMemo(() => new Anel(5, 72), []), ba = React.useMemo(() => new Anel(7, 110), []), fr = (a: number, s = 1) => 0.004 * s * Math.cos(a * TAU * 20 + 1.4 * Math.sin(a * TAU * 3 + i)); el.set(q, (b, a) => [0.9 + 0.07 * b, (b < 0.01 || b > 0.99 ? -0.004 : 0.003 + 0.005 * Math.sin(PI * b)) + fr(a, 0.7) + (i ? 0 : 0.024), i ? 0 : 0.034]); ba.set(q, (b, a) => [Math.min(1, 0.955 + 0.08 * b), b < 0.01 ? -0.004 : 0.001 + (i ? 0.026 : 0.034) * b + (i ? 0 : 0.024) + fr(a, 1 + 2 * b), (i ? 0 : 0.034) + 0.034 * b - (b > 0.99 ? 0.004 : 0)]); return <><TM geo={ba.g} c={ROSA} mat={fita(ROSA, 3 + i, THREE.DoubleSide)} ol={0.6} rs pz={-1.4} /><TM geo={el.g} c={ROSA_E} mat={fita(ROSA_V, 4)} ol={0.3} rs pz={-1.6} /></>; };
/** meia curta com babado, por cima da meia-calça: é ela que assenta no tênis */
const Soquete: React.FC<{ q: Pano; i: number }> = ({ q, i }) => { const an = React.useMemo(() => new Anel(12, 120), []); an.set(q, (b, a) => { const o = Math.sin(a * TAU * 9 + i) * sm(0.2, 1, b); return [0.6 + 0.4 * sm(0, 0.72, b), (b < 0.01 ? -0.004 : 0.012 + 0.012 * gs(b - 0.12, 0.1) + 0.044 * sm(0.15, 0.7, b)) + 0.0085 * o - (b > 0.98 ? 0.006 : 0), 0.03 * sm(0.62, 1, b) + 0.004 * o]; }); return <TM geo={an.g} c={CREME} mat={soqueteM()} ol={0.7} rs pz={ATRAS} />; };
const soqueteM = () => tece("lia2v-soquete", { w: 1024, h: 320, nx: 54, ny: 14, ra: 0.8, fundo: "#d9c39a", cor: (c, r) => (r === 2 ? (c % 2 ? AM : CREME) : r === 0 ? "#ff9cc2" : CREME) }, { uv: [0.8, 0.2], forca: 0.045, penugem: "#ffffff" });

const Sobre: React.FC<SobreP> = (s) => { const { tronco: q, mangas, pernas, j, d, sx, sz, t, lod } = s, a = assenta(q, -0.105, 0.03), falta = q.em(BOTOES[6], 0, 0.006);
  return (<><Quadril j={j} d={d} m={quadrilM()} c={ROXO} /><Saia {...s} m={saiaM()} c={ROSA} comp={0.41} roda={0.85} n={13} amp={0.04} />
    <Fofa {...s} m={fofaM()} c={ROSA} ate={0.93} />{mangas.map((m, i) => <Babado key={i} q={m} i={i} />)}{pernas.map((m, i) => <Soquete key={i} q={m} i={i} />)}
    <Fita q={q} c={AM} u={0.095} h={0.075} /><Preso q={q} x={0.505} u={0.17} off={0.075} r={[-0.2, 0, 0.3]}>{/* +1,4: as pontas descem por cima da roda da saia, não por dentro */}<Laco c={AM} s={1.08} sx={sx} sz={sz + 1.4} /></Preso>
    <group position={a.p} quaternion={a.q}><group rotation={[0, 0, 0.08]} scale={0.7}><Pato sx={sx} sz={sz} t={t} /></group>{lod > 1 ? null : <><group position={[-0.092, 0.07, 0.012]} scale={1.3}><Alfinete r={0.5} /></group><group position={[0.07, 0.112, 0.016]} scale={1.3}><Alfinete r={-0.35} /></group></>}</group>
    {lod > 1 ? null : <>{BOTOES.slice(0, 6).map((u, i) => { const e = q.em(u, 0, 0.012); return <group key={i} position={e.p} quaternion={quat(e)}><group rotation={[0, 0, rnd(i + 5) * 1.5]}><Botao d={0.038} c={AM} l={ROSA_E} /></group></group>; })}
      <group position={falta.p} quaternion={quat(falta)}>{[-0.5, 0.35, 0.9].map((r, i) => <mesh key={i} geometry={GEO.capo} material={li(ROSA_E)} position={[0.007 * (i - 1), -0.008 * i, 0.008]} rotation={[0.5, 0, r]} scale={[0.0045, 0.014 + 0.005 * i, 0.0045]} castShadow />)}</group></>}</>); };

export const VESTIDO_LIA: Roupa2 = { blusa: corpoM, manga: mangaM, perna: pernaM, ribs: [0, 0], dobra: [0.3, 0.3, 0.35], g: 0.5, folga: [1.1, 0.98], reta: false, Sobre, semCordao: true, Gola: golaRedonda(CREME, ROSA_V, "#f6e2bd") };
export const LIA_VESTIDO: Def = { ...LIA, id: "lia-vestido", top: ROSA, topD: ROSA_E, legs: ROXO, kind: "shirt", pessoa: { ...LIA.pessoa!, Gola: VESTIDO_LIA.Gola, Peito: undefined, Barra: undefined, folga: (u) => 0.5 * Math.max(0, 1 - u / 0.35), roupa2: VESTIDO_LIA } };
