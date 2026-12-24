// O AVÔ · é VOCÊ, sessenta anos depois. A cara, o topete em raio e o riso para um lado só são os do herói (V5): muda o tempo.
// As duas cores dele são as do menino, trocadas: cardigã laranja, camisa verde-água. A cotoveleira é um pedaço do moletom velho, com o raio ainda bordado.
// Tênis branco igual ao dele, já creme, com dois nós. No pulso, o relógio parado às 4h12.
// Nome no motor: VELHO (a avó já é `AVO`). Quem desenha é o TP7; os outros filmes só importam.
import { arte2 } from "../pecas/arte";
import { RelogioPulso } from "../pecas/avos/pulso";
import React from "react";
import * as THREE from "three";
import { G, ell } from "../paint";
import { V3, cl, mix, rnd, sm } from "../v4/num";
import type { Def, Pessoa, Pose } from "../v4/atuar";
import { Mao as MaoComum, Mecha, Nuca, Raio, domo } from "../v4/ator";
import * as E8 from "../v4/elenco";
import { C_ORELHA, DOBRA_ORELHA, canela, gau, tecido, trico, varia } from "../elenco/panos";
import { GEO, INK, TM, desenho, toonM, useTubo } from "../v4/malha";

const PI = Math.PI, LAR = "#e8812c", LAR_E = "#a94c12", LAR_C = "#ffb066", VERDE = "#17a38f", VERDE_E = "#0d7466", VERDE_C = "#6fd6c3", OSSO = "#fff3dc", LILAS = "#8f7ab8";
const CAB = "#eef1ff", CAB_E = "#a3abd2", CAB_C = "#ffffff";
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

// ---------------- cardigã de tricô, aberto em V sobre a camisa verde-água (y −0,5 = gola, +0,5 = barra; x 0 = frente) ----------------
const vao = (y: number) => 0.15 * cl((0.02 - y) / 0.4); // meia abertura do V
const CARD = (rel: boolean) => (g: G) => { g.fillStyle = rel ? "#303030" : LAR_E; g.fillRect(-1, -0.5, 2, 1);
  trico(g, 2, 1, 0.046, 0.04, (x, y, j) => varia(((x - 0.55) / 0.1) ** 2 + ((y - 0.12) / 0.07) ** 2 < 1 ? "#ffb347" : LAR, j), rel, -0.5, 0.39); canela(g, 2, 0.385, 0.5, 70, "#d06c1c", "#8a3c0c", rel);
  // camisa no V, com a carcela e dois botões
  const V0 = () => { g.beginPath(); g.moveTo(-vao(-0.5), -0.5); for (let y = -0.5; y <= 0.021; y += 0.02) g.lineTo(-vao(y), y); for (let y = 0.02; y >= -0.5; y -= 0.02) g.lineTo(vao(y), y); g.closePath(); };
  V0(); g.fillStyle = rel ? "#808080" : VERDE; g.fill(); if (!rel) { g.save(); V0(); g.clip(); g.strokeStyle = "rgba(255,255,255,0.22)"; g.lineWidth = 0.006; for (let x = -0.16; x < 0.17; x += 0.026) { g.beginPath(); g.moveTo(x, -0.5); g.lineTo(x, 0.05); g.stroke(); } g.fillStyle = VERDE_E; g.fillRect(-0.004, -0.5, 0.008, 0.5); for (const y of [-0.31, -0.17]) { g.fillStyle = "#ffffff"; g.beginPath(); ell(g, 0, y, 0.014, 0.014); g.fill(); g.strokeStyle = INK; g.lineWidth = 0.005; g.stroke(); } g.restore(); }
  // barra canelada que contorna o V e desce até embaixo, com os botões de couro (um é de outra blusa)
  g.lineCap = "round"; g.lineJoin = "round"; for (const [w, c] of (rel ? [[0.058, "#d8d8d8"]] : [[0.066, INK], [0.05, "#c4601a"]]) as [number, string][]) { g.strokeStyle = c; g.lineWidth = w; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * (vao(-0.5) + 0.03), -0.5); for (let y = -0.48; y <= 0.02; y += 0.02) g.lineTo(s * (vao(y) + 0.03 * cl((0.02 - y) / 0.1)), y); g.lineTo(0, 0.5); g.stroke(); } }
  if (!rel) { g.strokeStyle = "rgba(90,34,6,0.55)"; g.lineWidth = 0.005; for (let y = 0.04; y < 0.5; y += 0.014) { g.beginPath(); g.moveTo(-0.022, y); g.lineTo(0.022, y); g.stroke(); } for (const s of [-1, 1]) { g.fillStyle = "rgba(110,44,8,0.3)"; g.beginPath(); ell(g, s * 0.43, -0.06, 0.035, 0.16, -s * 0.35); g.fill(); } }
  // bolsos chapados: num, a ponta de um lenço; no outro, um caroço de manga embrulhado
  for (const s of [-1, 1]) { g.save(); g.translate(s * 0.29, 0.25); g.beginPath(); g.rect(-0.095, -0.075, 0.19, 0.16); g.fillStyle = rel ? "#a0a0a0" : "#d9731f"; g.fill(); if (!rel) { g.strokeStyle = INK; g.lineWidth = 0.009; g.stroke(); g.fillStyle = "#b9560f"; g.fillRect(-0.09, -0.07, 0.18, 0.03); if (s < 0) { g.fillStyle = OSSO; g.beginPath(); g.moveTo(-0.05, -0.075); g.lineTo(-0.025, -0.125); g.lineTo(0.005, -0.085); g.lineTo(0.03, -0.12); g.lineTo(0.055, -0.075); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 0.007; g.stroke(); } } g.restore(); } };
const blusaM = () => tecido("velho-cardiga", 2, 1, 1000, CARD(false), CARD(true), 2);
const boltP: [number, number][] = [[-0.055, -0.03], [0.012, 0.15], [-0.045, 0.14], [0.07, 0.36], [0.047, 0.185], [0.108, 0.2], [0.04, -0.03]];
/** cotoveleira cortada do moletom que ele usava aos onze, com o raio laranja */
const MANGA = (rel: boolean) => (g: G) => { g.fillStyle = rel ? "#303030" : LAR_E; g.fillRect(-0.5, -0.5, 1, 1); trico(g, 1, 1, 0.09, 0.046, (_x, _y, j) => varia(LAR, j), rel); g.save(); g.translate(0, 0.02); g.beginPath(); ell(g, 0, 0, 0.22, 0.15); g.fillStyle = rel ? "#b8b8b8" : VERDE; g.fill();
  if (!rel) { g.strokeStyle = INK; g.lineWidth = 0.012; g.stroke(); g.fillStyle = LAR_C; g.beginPath(); boltP.forEach(([x, y], i) => { const X = (x - 0.02) * 0.5, Y = -(y - 0.16) * 0.42; i ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.closePath(); g.fill(); g.strokeStyle = OSSO; g.lineWidth = 0.013; for (let i = 0; i < 17; i++) { const a = (i / 17) * 2 * PI, c = Math.cos(a), s = Math.sin(a); g.beginPath(); g.moveTo(c * 0.195, s * 0.125); g.lineTo(c * 0.24, s * 0.168); g.stroke(); } } g.restore(); };
const mangaM = () => tecido("velho-manga", 1, 1, 800, MANGA(false), MANGA(true), 1.8);
const punhoM = () => tecido("velho-punho", 1, 0.25, 800, (g) => canela(g, 1, -0.125, 0.125, 20, "#d06c1c", "#8a3c0c", false), (g) => canela(g, 1, -0.125, 0.125, 20, "", "", true), 1.6);
/** veludo cotelê: risca grossa, joelho liso de tanto ajoelhar para amarrar o tênis dos outros */
const pernaM = (i: number) => { const f = (rel: boolean) => (g: G) => { canela(g, 1, -0.5, 0.5, 30, "#5d5a92", "#3b386c", rel); if (!rel) for (const x of [-0.5, 0.5]) { const r = g.createRadialGradient(x, 0.02, 0.01, x, 0.02, 0.2); r.addColorStop(0, "rgba(176,170,224,0.8)"); r.addColorStop(1, "rgba(176,170,224,0)"); g.fillStyle = r; g.fillRect(-0.5, -0.3, 1, 0.6); } }; return tecido(`velho-perna${i}`, 1, 1, 600, f(false), f(true), 1.1); };
/** colarinho da camisa e a gola xale do cardigã atrás da nuca */
const abaG = (() => { const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(0.135, 0.028); s.quadraticCurveTo(0.17, -0.05, 0.105, -0.125); s.lineTo(0, 0); const g = new THREE.ExtrudeGeometry(s, { depth: 0.014, bevelEnabled: true, bevelSize: 0.007, bevelThickness: 0.006, bevelSegments: 2 }); return g; })();
const Gola: NonNullable<Pessoa["Gola"]> = ({ lod }) => (<><TM geo={GEO.tor} c={VERDE_E} p={[0, 0.01, 0]} r={[PI / 2 - 0.1, 0, 0]} s={[0.31, 0.29, 0.75]} />
  <TM geo={GEO.tor} c="#d06c1c" mat={lod < 2 ? punhoM() : undefined} p={[0, -0.02, -0.05]} r={[PI / 2 - 0.34, 0, 0]} s={[0.42, 0.38, 0.9]} />
  {lod < 2 ? [-1, 1].map((s) => <group key={s} position={[s * 0.01, -0.005, 0.178]} rotation={[-0.72, s * 0.3, 0]} scale={[s, 1, 1]}><TM geo={abaG} c={VERDE_C} ol={0.7} /></group>) : null}</>);

// ---------------- cabeça: a bola do herói, com bochecha que desceu e queixo que amoleceu ----------------
const forma: NonNullable<Pessoa["forma"]> = (x, y, z, p, o) => { const t = cl(-y), az = Math.atan2(x, z), el = Math.asin(cl(y, -1, 1)), ri = cl(p.mc * 0.8 + 0.3 * p.mo), abre = cl(p.mo) * 0.05, dois = (c: number, s: number) => gau(az - c, s) + gau(az + c, s);
  const papo = 0.03 * (1 + 0.5 * ri) * dois(0.78, 0.34) * gau(el + 0.52 - 0.2 * ri, 0.2), mento = 0.02 * gau(az, 0.3) * gau(el + 0.95, 0.2), temp = 0.012 * dois(1.2, 0.25) * gau(el - 0.2, 0.2), r = 1 + 2 * (papo + mento - temp);
  o[0] = x * 0.5 * r; o[1] = y * 0.5 * r - abre * sm(0.1, 0.75, t) * cl(z + 0.4); o[2] = z * 0.5 * r; };
const dirc = (az: number, el: number) => V(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
/** ponto da pele, `f` para fora */
const pele = (az: number, el: number, f: number, p: Pose) => { const o = [0, 0, 0], d = dirc(az, el); forma(d.x, d.y, d.z, p, o); return V(o[0], o[1], o[2]).addScaledVector(d, f); };
const pelo = (k: string, a: string, b: string, n = 26) => tecido(`velho-${k}`, 2, 1, 420, (g) => { const r = g.createLinearGradient(0, 0.5, 0, -0.5); r.addColorStop(0, a); r.addColorStop(0.35, b); r.addColorStop(1, CAB_C); g.fillStyle = r; g.fillRect(-1, -0.5, 2, 1); g.lineCap = "round"; for (let i = 0; i < n * 2; i++) { const x = -1 + ((i + 0.5 * rnd(i)) / (n * 2)) * 2, y0 = 0.5 - 0.4 * rnd(i * 5), L = 0.4 + 0.5 * rnd(i * 7); g.strokeStyle = rnd(i * 3) > 0.55 ? "rgba(255,255,255,0.85)" : `rgba(86,94,160,${0.18 + 0.25 * rnd(i * 9)})`; g.lineWidth = 0.009 + 0.014 * rnd(i * 11); g.beginPath(); g.moveTo(x, y0); g.lineTo(x + 0.02 * (rnd(i * 13) - 0.5), y0 - L); g.stroke(); } }, (g) => { for (let i = 0; i < 60; i++) { const q = Math.round(60 + 180 * rnd(i)); g.fillStyle = `rgb(${q},${q},${q})`; g.fillRect(-1 + i / 30, -0.5, 1 / 30, 1); } }, 0.5);
const cabM = () => pelo("cab", "#c3caea", CAB), capaM = () => pelo("capa", "#cdd4ef", "#dfe4f8", 60), bigM = () => pelo("big", "#b4bce0", "#e6eafb", 18);
const N = 12;
/** um tufo de pelo: tubo chato que afina na ponta (o mesmo desenho dos fios do professor Gil) */
const Fio: React.FC<{ pts: THREE.Vector3[]; w: number; th: number; up: THREE.Vector3; ol?: number; pico?: number; pz?: number }> = ({ pts, w, th, up, ol = 0.7, pico = 0.35, pz = 0 }) => { const tb = useTubo(N, 14); return <TM geo={tb.set(pts, (u) => { const f = u < pico ? 0.62 + 0.38 * Math.sin((u / pico) * PI / 2) : Math.cos(((u - pico) / (1 - pico)) * PI / 2) ** 0.85; return [Math.max(0.003, w * 0.5 * f), Math.max(0.003, th * 0.5 * (0.3 + 0.7 * f))]; }, up)} c={CAB} mat={bigM()} ol={ol} pz={pz} />; };
const cacho = (x: number) => ({ p: [x, 0.392 - Math.abs(x) * 0.2, Math.sqrt(0.13 - x * x) + 0.004] as V3, r: [-0.85, x * 1.2, 0] as V3 });
const Cabelo: NonNullable<Pessoa["Cabelo"]> = ({ sx, sz, tu, lod, gira = 0 }) => (<>
  <TM geo={domo(1.1)} c={CAB} mat={lod < 2 ? capaM() : undefined} r={[-0.44, 0, 0]} /><Nuca c={CAB} sx={sx} sz={sz} lod={lod} mat={lod < 2 ? capaM() : undefined} matP={lod < 2 ? cabM() : undefined} />
  {/* os quatro cachos do menino, agora três: o do meio foi embora */}
  {[-0.24, -0.07, 0.22].map((x, i) => { const c = cacho(x); return <TM key={i} geo={GEO.sphM} c={CAB} mat={lod < 2 ? cabM() : undefined} p={c.p} r={[c.r[0], c.r[1], (i % 2 ? -1 : 1) * 0.35]} s={[0.175, 0.13, 0.09]} ol={0.8} pz={1.5} />; })}
  {/* tufos de lado: o cabelo que sobra vai todo para cima da orelha */}
  {lod < 2 ? [-1, 1].flatMap((s) => ([[1.25, 0.28, 1.5, -0.02, 0.2], [1.42, 0.42, 1.78, 0.1, 0.24], [1.6, 0.3, 2.0, -0.18, 0.24], [1.75, 0.5, 2.25, -0.05, 0.26]] as const).map(([a, e, b, f, w], i) => <Mecha key={`${s}${i}`} a={[s * a, e]} b={[s * b, f]} w={w} th={0.085} c={CAB} d={CAB_E} mat={cabM()} r={0.51} alto={0.085 + 0.03 * (i % 2)} bal={[sx * 0.25, 0, sz * 0.2]} ol={0.8} />)) : null}
  <group rotation={[0, gira, 0]}><Raio p={[0.02, 0.475, -0.01]} r={[sz * 0.6, 0, -0.14 - sx * 0.7]} s={[1.06, 1.06, 1.06]} c={CAB_C} b={0.34 + sx * 1.5 + tu} /></group></>);
const ruga = toonM("#b3a2d6");
const Ruga: React.FC<{ pts: THREE.Vector3[]; w?: number }> = ({ pts, w = 0.0042 }) => { const tb = useTubo(N, 6); return <mesh geometry={tb.set(pts, (u) => [w * Math.sin(PI * cl(u, 0.06, 0.94)) + 0.0012, 0.0035], V(0, 0, 1))} material={ruga} />; };
/** uma cicatriz: risco claro com três pontos. É por elas que o filme conta */
const cicT = (k: number) => desenho(k > 7 ? "cicatriz" : `cicatriz-${k}`, 0.3, 0.16, 500, (g) => { g.clearRect(-0.15, -0.08, 0.3, 0.16); g.beginPath(); g.rect(-0.13 * (k / 8), -0.08, 0.26 * (k / 8), 0.16); g.clip(); g.lineCap = "round"; g.strokeStyle = "#d9708a"; g.lineWidth = 0.018; g.beginPath(); g.moveTo(-0.11, 0.012); g.quadraticCurveTo(0, -0.018, 0.11, 0.01); g.stroke(); g.strokeStyle = "#b34a6a"; g.lineWidth = 0.012; for (const x of [-0.06, 0, 0.06]) { g.beginPath(); g.moveTo(x - 0.006, -0.036); g.lineTo(x + 0.006, 0.034); g.stroke(); } });
/** `k` 0..1: some das pontas para o meio, chega do meio para as pontas */
export const Cicatriz: React.FC<{ p: V3; q?: THREE.Quaternion; r?: V3; s?: number; k?: number }> = ({ p, q, r, s = 1, k = 1 }) => { const n = Math.round(cl(k) * 8); return n < 1 ? null : <mesh position={p} {...(q ? { quaternion: q } : { rotation: r })} scale={s} material={toonM("#ffffff", "skin", cicT(n), { op: 0.999 })} renderOrder={5}><planeGeometry args={[0.3, 0.16]} /></mesh>; };
const noRosto = (az: number, el: number, p: Pose, giro = 0) => { const P = pele(az, el, 0.012, p); return { p: [P.x, P.y, P.z] as V3, q: new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), dirc(az, el)).multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), giro)) }; };
/** quanto de cada cicatriz ele ainda tem, 0..1: rosto = [testa, queixo, bochecha]; mao = a das costas da mão. Use `<Vo tem={…}>` de `gente7.tsx` */
export const Marcas = React.createContext<{ rosto?: number[]; mao?: number }>({});
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, az, sx }) => { const mc = React.useContext(Marcas).rosto ?? [1, 1, 0], aa = Math.abs(az), ds = Math.sign(az) * 0.42 * sm(0.55, 1.35, aa), rir = cl(p.mc * 0.8 + 0.3 * p.mo), Lh = (n: number, f: (u: number) => THREE.Vector3) => Array.from({ length: n }, (_, i) => f(i / (n - 1)));
  return (<>
    {/* o nariz dele cresceu: é a batata da avó */}
    <TM geo={GEO.sphM} c="#ffffff" mk="skin" p={[0, -0.115, 0.505]} s={[0.165, 0.135, 0.15]} ol={0.8} />
    {lod < 2 ? <mesh geometry={GEO.sphL} material={toonM("#ffd9e0", "skin")} position={[-0.022, -0.098, 0.573]} scale={[0.036, 0.02, 0.012]} /> : null}
    {/* orelha de sessenta anos a mais */}
    {[-1, 1].map((s) => <group key={s} position={[s * 0.498, -0.075, -0.03]} rotation={[0.08, -s * 0.48, -s * 0.1]}><TM geo={GEO.sphM} c="#ffffff" mk="skin" s={[0.09, 0.285, 0.2]} ol={0.9} />{lod < 2 ? <mesh geometry={DOBRA_ORELHA} material={toonM(LILAS)} position={[s * 0.044, 0.012, 0.006]} rotation={C_ORELHA} scale={[0.16, 0.12, 0.28]} /> : null}</group>)}
    {/* rugas: duas na testa, o leque no canto do olho, a covinha que abre no sorriso */}
    {lod < 2 ? <>{[0, 1].map((k) => <Ruga key={k} pts={Lh(N, (u) => { const q = u - 0.5; return pele(ds * 0.8 + q * (0.62 - 0.16 * k), 0.5 + 0.12 * k + 0.05 * (q < 0 ? p.b0 : p.b1) + 0.025 * Math.cos(q * 8), 0.002, p); })} />)}
      {[-1, 1].flatMap((s) => [0, 1, 2].map((k) => <Ruga key={`${s}${k}`} w={0.0046} pts={Lh(N, (u) => pele(s * (0.6 + 0.15 * u) + ds, 0.06 - 0.105 * k + (0.13 - 0.13 * k) * u * (0.6 + 0.4 * rir), 0.002, p))} />))}
      {[-1, 1].map((s) => <Ruga key={`c${s}`} w={0.0055} pts={Lh(N, (u) => pele(s * (0.44 + 0.13 * Math.sin(u * PI)) + ds, -0.34 - 0.34 * u, 0.002, p))} />)}
      <Cicatriz {...noRosto(0.52 + ds, 0.55, p, 0.5)} s={0.5} k={mc[0]} /><Cicatriz {...noRosto(-0.34 + ds, -0.86, p, -0.3)} s={0.46} k={mc[1]} /><Cicatriz {...noRosto(-0.66 + ds, -0.42, p, 0.55)} s={0.5} k={mc[2] ?? 0} /></> : null}
    {/* sobrancelha de vassoura: quatro tufos por lado, sobe e tomba com a cara */}
    {[-1, 1].map((s) => { const b = s < 0 ? p.b0 : p.b1, a = s < 0 ? p.a0 : p.a1, yc = 0.128 + 0.13 * b + 0.03 * p.gy; if (aa > 1.1 && aa < 2.2 && s !== Math.sign(az)) return null;
      return <React.Fragment key={s}>{Array.from({ length: 5 }, (_, j) => { const x0 = -0.105 + 0.04 * j; return <Fio key={j} w={0.066} th={0.055} ol={0.5} up={dirc(s * 0.33 + ds, 0.3)} pts={Lh(N, (q) => { const X = x0 + (0.1 - 0.004 * j) * q, h = 0.034 * (1 - ((x0 + 0.02) / 0.14) ** 2) + 0.045 * Math.sin(q * 1.9) * (1 - 0.08 * j) - 0.014 * j * q; return pele(s * (0.33 + X / 0.46) + p.gx * 0.05 + ds, (yc + h - Math.tan(a * 0.55) * X) / 0.5, 0.022 + 0.034 * Math.sin(q * PI * 0.6), p); })} />; })}</React.Fragment>; })}
    {/* bigode: cada lado termina na ponta do raio; o da direita da tela sobe primeiro, porque ele ri para um lado só */}
    {[-1, 1].map((k) => { const l = 0.25 * rir + (k > 0 ? 0.2 : 0), d2 = ds * (k === Math.sign(az) ? 0.55 : 0.1); return <React.Fragment key={k}>{Array.from({ length: 5 }, (_, j) => <Fio key={j} w={0.088} th={0.07} ol={0.55} up={dirc(k * 0.25, -0.35)} pts={Lh(N, (q) => { const A2 = 0.02 + (0.5 - 0.07 * j) * q, e = -0.36 - 0.045 * j + 0.05 * Math.sin(q * PI) - 0.15 * sm(0.1, 0.8, q) + 0.06 * sm(0.65, 1, q) + l * (0.42 - 0.04 * j) * q ** 1.8; return pele(k * A2 + d2 * q, e, 0.05 - 0.005 * j + 0.02 * Math.sin(q * PI), p).add(V(sx * 0.02, 0, 0)); })} />)}</React.Fragment>; })}
  </>); };

// ---------------- mão: a mesma dele, com o relógio parado no pulso esquerdo ----------------
const mostT = (h: number, m: number) => desenho(`mostrador-${h}-${m}`, 0.2, 0.2, 900, (g) => { g.fillStyle = "#fffaf0"; g.beginPath(); ell(g, 0, 0, 0.094, 0.094); g.fill(); g.strokeStyle = INK; g.lineCap = "round"; for (let i = 0; i < 12; i++) { const a = (i / 12) * 2 * PI; g.lineWidth = i % 3 ? 0.005 : 0.01; g.beginPath(); g.moveTo(Math.sin(a) * 0.082, -Math.cos(a) * 0.082); g.lineTo(Math.sin(a) * (i % 3 ? 0.072 : 0.066), -Math.cos(a) * (i % 3 ? 0.072 : 0.066)); g.stroke(); }
  const am = (m / 60) * 2 * PI, ah = ((h % 12) / 12 + m / 720) * 2 * PI; g.lineWidth = 0.016; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.sin(ah) * 0.043, -Math.cos(ah) * 0.043); g.stroke(); g.strokeStyle = "#e23b46"; g.lineWidth = 0.011; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.sin(am) * 0.066, -Math.cos(am) * 0.066); g.stroke(); g.fillStyle = INK; g.beginPath(); ell(g, 0, 0, 0.009, 0.009); g.fill(); g.strokeStyle = "rgba(120,140,190,0.55)"; g.lineWidth = 0.004; g.beginPath(); g.moveTo(-0.05, -0.055); g.lineTo(-0.012, 0.004); g.lineTo(0.004, 0.05); g.stroke(); });
/** hora no mostrador: 4h12 até o minuto em que ele anda */
export const Hora = React.createContext<[number, number]>([4, 12]);
const RelogioHoje: React.FC<{ s?: number }> = ({ s = 1 }) => { const [h, m] = React.useContext(Hora); return (<group scale={s}><TM geo={GEO.cyl} c={VERDE} s={[0.2, 0.062, 0.2]} ol={0.7} /><group position={[0, 0, 0.1]}><TM geo={GEO.cyl} c="#f0b93a" r={[PI / 2, 0, 0]} s={[0.205, 0.045, 0.205]} ol={0.8} /><mesh position={[0, 0, 0.0245]} material={toonM("#ffffff", "soft", mostT(h, m))}><circleGeometry args={[0.093, 40]} /></mesh><TM geo={GEO.sphL} c="#f0b93a" p={[0.112, 0, 0]} s={0.034} ol={0.6} /></group></group>); };
const Mao: NonNullable<Pessoa["Mao"]> = ({ h, s, k = 1, lod }) => { const cic = React.useContext(Marcas).mao ?? 1; return (<><MaoComum h={h} s={s} c="#ffffff" k={k} lod={lod} />{lod < 2 ? <>{s > 0 ? <group position={[0, -0.075, 0]}><Relogio /></group> : null}<group position={[s * 0.03, 0.09 * k, (h === "aberta" || h === "solta" ? 0.069 : 0.086) * k]} rotation={[0, 0, 0.5]}><Cicatriz p={[0, 0, 0]} s={0.42} k={cic} /></group></> : null}</>); };

export const CORPO: Pessoa = { forma, perfil: 0.4, Cabelo, Extras, Gola, Mao, blusa: blusaM, manga: mangaM, punho: punhoM, perna: pernaM,
  prof: [0.385, 0.44, 0.455, 0.458, 0.45, 0.432, 0.41, 0.385, 0.355, 0.318, 0.27, 0.2, 0.12], ruga: (u, dobra) => 1 + 0.05 * Math.sin(u * 40) * sm(0.6, 0.86, u) + 0.12 * dobra * Math.sin((u - 0.5) * 52) * gau(u - 0.5, 0.1) };
/** a ficha dele nasce da do herói: mesmo rosto, mesma pele, mesma tinta */
export const VELHO: Def = { ...E8.HEROI, id: "velho", pessoa: CORPO, k: 0.6, leg: 0.7, torso: 0.9, sh: 0.32, arm: 0.92, aR: 0.092, lR: 0.094, girth: 0.92, depth: 0.86, hand: 1.08, manga: 0.88, hood: false, cord: undefined, kind: "sweater", nos: true, segredos: false, semRaio: false,
  top: LAR, topD: LAR_E, legs: "#5d5a92", shoe: "#fbeecb", shoeD: "#f5892a", hair: "nenhum" as any, hairC: CAB, hairD: CAB_E, paint: "liso", /* a íris é a do menino: é a mesma pessoa */ face: { ...E8.HEROI.face, iris: "#1f9c8c", rx: 0.069, ry: 0.112, my: 0.275, bags: 0.22, brow: "rgba(0,0,0,0)", bw: 0.001, blush: 0.25, plaster: true } };
export const Relogio: React.FC<{ s?: number }> = ({ s = 1 }) => { const [h, m] = React.useContext(Hora); if (h < 0) return null; /* o close traz o relógio grande dele */ return arte2() ? <RelogioPulso s={s} h={h} m={m} /> : <RelogioHoje s={s} />; };
