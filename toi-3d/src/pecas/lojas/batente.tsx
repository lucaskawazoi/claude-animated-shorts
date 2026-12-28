// O BATENTE DA COZINHA (TP10, cenas 12 e 17): passagem sem folha, 0,92 × 2,1 m, a mesma marcenaria da porta laranja do quarto, com o risco de altura que caiu um ano inteiro no mesmo lugar.
//   <BatenteCozinha p={[0.32, 0, 1.9]} />              origem: meio do vão, no chão; a face do risco olha para +z (o corredor), a cozinha fica atrás, em −z
//   <BatenteCozinha novo={k} />                        `novo` 0..1: o risco fino da quarta-feira, da esquerda para a direita, um dedo acima
//   <LuzBatente p={…} hora="noite" />                  uma lâmpada só, no corredor, em cima dos dois; a cozinha atrás no luar ("dia": o sol da cozinha entra pelo vão)
//   Na cozinha: p={[0.33, 0, 4.2]} (onde ela acaba) e a `Cozinha` sem a parede da frente; a câmera fica no corredor e olha para −z.
//   RISCO = meio do risco (somar `p`) · parede = metros à esquerda e à direita do vão (false = sem parede) · chao = tábua do corredor para a frente
// História: a folha saiu há anos (duas cavas de dobradiça pintadas por cima); a quina que a mão agarra perdeu a tinta; embaixo do risco, o encosto lustroso do cabelo de quem se mede toda noite; acima dele, madeira limpa.
import React from "react";
import * as THREE from "three";
import { PI, V3, cl, mix, rnd, sm } from "../../v4/num";
import { desenho } from "../../v4/malha";
import { Copias, P, geo, macio, superficie } from "../formas";
import { Foco } from "../cozinha/luz";
import { Ambiente } from "../luz";
import { LUME, PELE } from "../materia";
import { AZ, VD, VM, borrao, caixaG, camadas, frisoG, marca, mascara, tornoG, une } from "../quarto/porta";

type P2 = [number, number];
const W = 0.92, H = 2.1, ZB = 0.075, LG = 0.165, XO = W / 2 + 0.156, HB = H + 0.155, FUNDO = 0.12, XR = W / 2 + 0.061, YR = 1.235, CX: [number, number, number, number] = [-0.65, 0, 0.65, 2.3];
/** o meio do risco, com o batente na origem; `dedo` = quanto o novo fica acima */
export const RISCO: V3 = [XR, YR, ZB], DEDO = 0.052, VAO: P2 = [W, H];

// ---------------- a madeira ----------------
const guarn = (l: number): P2[] => macio([[0, 0], [0, 0.0835], [0.004, 0.0885], [0.0155, 0.0885], [0.0205, 0.0855], [0.0235, 0.0795], [0.027, 0.0757], [0.0305, ZB], [l - 0.007, ZB], [l - 0.0018, 0.0732], [l, 0.068], [l, 0.04]], 0.0018, 3);
const emPe = () => geo("bt-v", () => une([-1, 1].flatMap((k) => [caixaG([0.06, H + 0.05, FUNDO + 0.03], [k * (W / 2 + 0.03), (H + 0.05) / 2, -FUNDO / 2 + 0.005], 0.004), caixaG([0.171, 0.2, 0.094], [k * (W / 2 + 0.0755), 0.1, 0.047], 0.005), caixaG([0.168, 0.139, 0.093], [k * (W / 2 + 0.0755), H + 0.0905, 0.0465], 0.005),
  k > 0 ? frisoG([[XO, 0.185], [XO, H + 0.03]], guarn(LG), false) : frisoG([[-XO, H + 0.03], [-XO, 0.185]], guarn(LG), false)]), CX));
const deitado = () => geo("bt-h", () => une([caixaG([W, 0.06, FUNDO + 0.03], [0, H + 0.03, -FUNDO / 2 + 0.005], 0.004), frisoG([[W / 2 - 0.008, HB], [-W / 2 + 0.008, HB]], guarn(0.135), false), caixaG([1.273, 0.017, 0.112], [0, HB + 0.0125, 0.056], 0.008), caixaG([1.248, 0.012, 0.1], [0, HB + 0.0005, 0.05], 0.004)], CX));
const mk = () => mascara("bt", 1.3, 2.3, 420, (g) => { g.translate(0.65, 0); const i = W / 2;
  borrao(g, i, 0.98, 0.018, 0.12, VM, 0.62); borrao(g, i, 0.64, 0.013, 0.15, VM, 0.45); borrao(g, -i, 0.86, 0.022, 0.26, VM, 0.55); // a quina onde a mão vira
  for (const k of [-1, 1]) { borrao(g, k * (i + 0.146), 0.03, 0.05, 0.05, VM, 0.66); borrao(g, k * i, 0.02, 0.04, 0.045, VM, 0.7); borrao(g, k * (i + 0.07), 0.2, 0.06, 0.012, VM, 0.5); borrao(g, k * (i + 0.07), 0.02, 0.16, 0.09, VD, 0.6); g.fillStyle = `rgba(${VD},0.5)`; g.fillRect(k * (i + 0.13) - 0.004, 0.2, 0.008, 1.9); }
  borrao(g, XR, YR, 0.062, 0.017, VM, 0.72); borrao(g, XR - 0.004, YR - 0.13, 0.075, 0.13, VD, 0.26, 0, 0.05); borrao(g, XR + 0.012, YR - 0.2, 0.05, 0.12, VD, 0.16, 0, 0.05); // o grafite cavou a tinta; o cabelo encosta logo abaixo
  borrao(g, -i - 0.13, 2.16, 0.03, 0.03, VM, 0.7); g.fillStyle = `rgba(${VD},0.35)`; g.fillRect(-i, H + 0.045, 2 * i, 0.008);
  for (let k = 0; k < 7; k++) { const s = k % 2 ? 1 : -1, x = s * (i + 0.03 + 0.1 * rnd(k * 3)), y = 0.045 + 0.02 * k + 0.02 * rnd(k); g.strokeStyle = `rgba(${AZ},${0.35 + 0.25 * rnd(k * 5)})`; g.lineWidth = 0.004 + 0.005 * rnd(k * 7); g.beginPath(); g.moveTo(x - 0.022, y); g.lineTo(x + 0.02, y + 0.008); g.stroke(); } });
const TINTA = (eixo: 0 | 1) => camadas("madeiraPintada", "#fff4e0", { eixo, sem: 0.31, sob: "#c4dfc9", gasto: 0.42, lasca: 0, cf: 0.26 }, { mk: mk(), c1: "#8fcdb0", c2: "#d29a64" });

// ---------------- o risco ----------------
const RW = 0.135, RH = 0.06, HW = 0.0095;
/** um traço de lápis: treme pouco, afina e escapa no fim */
const traco = (g: CanvasRenderingContext2D, s: number, y: number, x0: number, x1: number, w: number) => { g.lineWidth = w; g.beginPath(); for (let i = 0; i <= 12; i++) { const u = i / 12, x = mix(x0, x1, u), v = y + 0.0009 * Math.sin(u * 5 + s * 2.1) + 0.0004 * Math.sin(u * 17 + s) + (rnd(s) - 0.5) * 0.0022 * u; i ? g.lineTo(x, v) : g.moveTo(x, v); } g.stroke(); };
/** trezentas noites no mesmo lugar. `cor`: grafite com brilho cinza, o veio da madeira aparecendo e o pó arrastado por baixo · `alt`: canal fundo de beiço levantado */
const riscoT = (alt: boolean) => { const t = desenho(`bt-risco${alt}`, RW, RH, 9000, (g0) => { const g = g0 as unknown as CanvasRenderingContext2D; g.lineCap = "round";
  if (alt) { g.fillStyle = "rgb(120,120,120)"; g.fillRect(-RW, -RH, 2 * RW, 2 * RH); g.filter = "blur(9px)"; g.strokeStyle = "rgb(215,215,215)"; traco(g, 1, 0, -0.05, 0.05, 0.026); g.filter = "blur(4px)"; g.strokeStyle = "rgb(34,34,34)"; traco(g, 1, 0, -0.05, 0.05, 0.0165); g.filter = "none"; for (let i = 0; i < 90; i++) { g.strokeStyle = `rgba(${i % 2 ? "90,90,90" : "10,10,10"},0.4)`; traco(g, i, (rnd(i * 3) - 0.5) * 2 * HW, -0.05 - 0.004 * rnd(i * 5), 0.047 + 0.009 * rnd(i * 7), 0.0007 + 0.0008 * rnd(i)); } return; }
  for (let i = 0; i < 16; i++) borrao(g0, (rnd(i * 3) - 0.45) * 0.09, 0.006 + 0.017 * rnd(i * 7), 0.012 + 0.018 * rnd(i), 0.004 + 0.006 * rnd(i * 5), "44,38,56", 0.09, (rnd(i * 11) - 0.5) * 0.5, 0.1); // o pó: neste desenho y cresce para baixo
  // beiço da madeira esmagada: sombra em cima, luz embaixo
  g.filter = "blur(3px)"; g.strokeStyle = "rgba(96,58,50,0.55)"; traco(g, 1, -HW - 0.0006, -0.047, 0.045, 0.0036); g.strokeStyle = "rgba(255,240,208,0.95)"; traco(g, 1, HW + 0.0016, -0.047, 0.046, 0.0032); g.filter = "none";
  for (let k = 0; k < 3; k++) { g.strokeStyle = "rgba(24,18,31,0.93)"; traco(g, 1, (k - 1) * 0.0048, -0.047 + 0.003 * rnd(k * 3), 0.041 + 0.005 * rnd(k * 7), 0.0066); }
  for (let i = 0; i < 150; i++) { const e = (rnd(i * 3.3) + rnd(i * 5.7) - 1) * 1.12; g.strokeStyle = `rgba(${i % 4 ? "25,19,32" : "52,46,66"},${0.4 + 0.45 * rnd(i * 2.9)})`; traco(g, i, e * HW, -0.044 - 0.013 * rnd(i * 5) ** 1.6, 0.038 + 0.023 * rnd(i * 7) ** 1.8, 0.0009 + 0.0011 * rnd(i * 1.7)); }
  g.filter = "blur(5px)"; g.strokeStyle = "rgba(118,112,146,0.42)"; traco(g, 1, 0.0042, -0.04, 0.036, 0.004); g.strokeStyle = "rgba(6,3,10,0.6)"; traco(g, 1, -0.0068, -0.045, 0.043, 0.003); g.filter = "none";
  for (let i = 0; i < 26; i++) { g.strokeStyle = `rgba(150,146,176,${0.1 + 0.16 * rnd(i)})`; const a = -0.045 + 0.07 * rnd(i * 9); traco(g, i + 40, (rnd(i * 13) - 0.5) * 1.5 * HW, a, a + 0.012 + 0.02 * rnd(i * 3), 0.0005); }
  g.globalCompositeOperation = "destination-out"; for (let i = 0; i < 70; i++) { g.strokeStyle = `rgba(0,0,0,${0.12 + 0.3 * rnd(i * 3)})`; g.lineWidth = 0.0002 + 0.0004 * rnd(i * 5); const x = (rnd(i * 7) - 0.5) * 0.12, y = (rnd(i * 11) - 0.5) * 0.03; g.beginPath(); g.moveTo(x, y - 0.006); g.lineTo(x + 0.0008 * (rnd(i) - 0.5), y + 0.006); g.stroke(); } }); if (alt) t.colorSpace = THREE.NoColorSpace; return t; };
const riscoG = () => superficie("bt-riscoG", (u, v) => { const x = (u - 0.5) * RW, y = (v - 0.5) * RH, f = sm(0.062, 0.05, Math.abs(x)); return [x, y, 0.0004 + 0.0022 * f * Math.exp(-(((Math.abs(y) - HW - 0.0018) / 0.0026) ** 2))]; }, 44, 40);
/** o da quarta-feira: três passadas leves de lápis */
const NW = 0.112, NH = 0.014, novoT = () => desenho("bt-novo", NW, NH, 9000, (g0) => { const g = g0 as unknown as CanvasRenderingContext2D; g.lineCap = "round"; for (let i = 0; i < 9; i++) { g.strokeStyle = `rgba(34,27,44,${i < 3 ? 0.92 : 0.4})`; traco(g, i * 3, (rnd(i * 5) - 0.5) * 0.0026, -0.052 + 0.003 * rnd(i), 0.049 + 0.004 * rnd(i * 3), i < 3 ? 0.0019 : 0.0009); } });
const Novo: React.FC<{ k: number }> = ({ k }) => { const g = React.useMemo(() => { const q = new THREE.PlaneGeometry(NW * k, NH), u = q.attributes.uv; for (let i = 0; i < u.count; i++) u.setX(i, u.getX(i) * k); return q; }, [k]); return <mesh geometry={g} position={[XR - (NW * (1 - k)) / 2, YR + DEDO, ZB + 0.0005]} rotation={[0, 0, 0.012]} material={marca(novoT(), { r: [0.35, 0.55] })} renderOrder={3} receiveShadow />; };

// ---------------- a parede do corredor ----------------
const LAMB = 0.9, muro = (a: number, b: number, alt: number) => geo(`bt-muro${a}|${b}|${alt}`, () => { const v = W / 2 + 0.02, s = new THREE.Shape(([[-a, 0], [-v, 0], [-v, H + 0.02], [v, H + 0.02], [v, 0], [b, 0], [b, alt], [-a, alt]] as P2[]).map(([x, y]) => new THREE.Vector2(x, y))), g = new THREE.ExtrudeGeometry(s, { depth: FUNDO, bevelEnabled: false }); g.translate(0, 0, -FUNDO); return g; });
const BR = { gasto: 0.7, sob: "#8fc7ab", lasca: 0.1, poeira: 0.5 };
/** lambri de tábua, friso e rodapé, iguais aos do corredor da casa, de xa a xb */
const Lambri: React.FC<{ xa: number; xb: number }> = ({ xa, xb }) => { const n = Math.max(1, Math.round((xb - xa) / 0.108)), w = (xb - xa) / n, m = (xa + xb) / 2, L = xb - xa; return <><Copias geo={geo(`bt-tab${w.toFixed(3)}`, () => caixaG([w - 0.0014, LAMB - 0.1, 0.014], [0, 0.1 + (LAMB - 0.1) / 2, 0.007], 0.0034))} ms={Array.from({ length: n }, (_, i): [V3, V3, V3, string] => [[xa + w * (i + 0.5), 0, 0.0012 * rnd(i * 7 + xa)], [0, 0, 0], [1, 1, 1], ["#fdeecd", "#fbe9c8", "#fff2d6"][Math.floor(3 * rnd(i * 3 + 1))]])} m="madeiraPintada" c="#ffffff" o={{ ...BR, eixo: 1 }} />
  <Copias geo={geo("bt-cana", () => caixaG([0.0125, LAMB - 0.15, 0.008], [0, 0.12 + (LAMB - 0.15) / 2, 0.015], 0.0036))} ms={Array.from({ length: n }, (_, i): [V3, V3] => [[xa + w * (i + 1) - 0.0135, 0, 0], [0, 0, 0]])} m="madeiraPintada" c="#fdeecd" o={{ ...BR, eixo: 1 }} />
  <P geo={geo(`bt-friso${L}`, () => caixaG([L, 0.044, 0.04], [0, LAMB, 0.02], 0.014))} p={[m, 0, 0]} m="madeiraPintada" c="#fbeed8" o={{ ...BR, eixo: 0, gasto: 0.9 }} /><P geo={geo(`bt-roda${L}`, () => caixaG([L, 0.13, 0.026], [0, 0.065, 0.013], 0.007))} p={[m, 0, 0]} m="madeiraPintada" c="#fff3d8" o={{ ...BR, eixo: 0, poeira: 0.8 }} /></>; };

export type BatenteP = { p?: V3; ry?: number; /** 0..1 o risco novo */ novo?: number; /** o risco grosso; false = madeira lisa */ risco?: boolean; /** metros de parede à esquerda e à direita do meio do vão */ parede?: P2 | false; alt?: number; /** tábua do corredor, metros para +z */ chao?: number };
export const BatenteCozinha: React.FC<BatenteP> = ({ p = [0, 0, 0], ry = 0, novo = 0, risco = true, parede = [1.6, 1.6], alt = 2.7, chao = 0 }) => (<group position={p} rotation={[0, ry, 0]}>
  <mesh geometry={emPe()} material={TINTA(1)} castShadow receiveShadow /><mesh geometry={deitado()} material={TINTA(0)} castShadow receiveShadow />
  {[-1, 1].map((k) => <P key={k} geo={tornoG("roseta", [[0, 0], [0.056, 0], [0.056, 0.0035], [0.052, 0.0065], [0.047, 0.0055], [0.043, 0.0015], [0.036, 0.0008], [0.031, 0.0035], [0.025, 0.0095], [0.016, 0.0125], [0.012, 0.0095], [0.008, 0.0105], [0, 0.0135]], 0.0022, 40)} p={[k * (W / 2 + 0.0755), H + 0.0905, 0.0925]} r={[PI / 2, k, 0]} m="madeiraPintada" c="#fff4e0" o={{ sob: "#8fc7ab", gasto: 0.6, lasca: 0.1, sem: 0.4 + k * 0.2 }} />)}
  {/* as cavas da porta que saiu, pintadas por cima, com um parafuso esquecido */}<Copias geo={geo("bt-cava", () => caixaG([0.0024, 0.1, 0.034], [0, 0, 0], 0.001))} ms={[0.3, 1.8].map((y): [V3, V3] => [[-W / 2 + 0.0004, y, -0.075], [0, 0, 0]])} m="madeiraPintada" c="#e9dcc2" o={{ gasto: 1, sob: "#b98a55" }} /><P geo={tornoG("bt-paraf", [[0, 0], [0.0045, 0], [0.0036, 0.0016], [0, 0.0022]], 0.0006, 14)} p={[-W / 2 + 0.0014, 1.828, -0.075]} r={[0, 0, -PI / 2]} m="ferro" c="#8a7f86" />
  <P geo={geo("bt-sol", () => caixaG([W - 0.002, 0.016, FUNDO + 0.06], [0, 0.007, -FUNDO / 2 + 0.01], 0.006))} m="madeira" c="#a9602f" o={{ eixo: 0, gasto: 1, sob: "#e0b27c", mancha: 1 }} />
  {risco ? <mesh geometry={riscoG()} position={RISCO} rotation={[0, 0, 0.01]} material={marca(riscoT(false), { bump: riscoT(true), r: [0.34, 0.6] })} renderOrder={3} receiveShadow /> : null}{novo > 0.01 ? <Novo k={cl(novo)} /> : null}
  {parede ? <><P geo={muro(parede[0], parede[1], alt)} m="parede" c="#7fd6c2" o={{ gasto: 0, lasca: 0, poeira: 0.3 }} />{([[-parede[0], -XO], [XO, parede[1]]] as P2[]).map(([a, b]) => (b - a > 0.03 ? <Lambri key={a} xa={a} xb={b} /> : null))}</> : null}
  {parede && chao > 0 ? <P geo={geo(`bt-chao${parede}|${chao}`, () => new THREE.PlaneGeometry(parede[0] + parede[1], chao).rotateX(-PI / 2) as THREE.BufferGeometry)} p={[(parede[1] - parede[0]) / 2, 0.003, chao / 2]} m="taco" c="#c98a54" sh={false} /> : null}</group>);
/** a luz do corredor: a lâmpada de cima (sombra nítida no risco), um banho fraco de frente para o rosto, e o que sobra na cozinha atrás */
export const LuzBatente: React.FC<{ p?: V3; hora?: "noite" | "dia"; k?: number; /** cor da lâmpada de noite */ cor?: string }> = ({ p: [x, y, z] = [0, 0, 0], hora = "noite", k = 1, cor = "#ffd59a" }) => { const d = hora === "dia"; PELE.value.set(d ? 1.05 : 0.92, 1, d ? 0 : 1); LUME.value.set(x + 0.1, y + 2.35, z + 1.1, 1); return <>
  <hemisphereLight args={[d ? "#e8efff" : "#7484d6", d ? "#e6c49c" : "#d9a07a", (d ? 0.8 : 0.62) * k]} /><Foco p={[x - 0.15, y + 2.62, z + 1.35]} alvo={[x + 0.3, y + 0.95, z + 0.1]} c={d ? "#fff1d8" : cor} i={(d ? 1.3 : 2.5) * k} ang={0.8} pen={0.9} dec={0.5} tam={0.12} longe={7} />
  <Foco p={[x - 0.9, y + 1.5, z + 3]} alvo={[x + 0.3, y + 1, z]} c="#ffe9cc" i={(d ? 0.8 : 0.5) * k} ang={0.7} pen={1} dec={0} sombra={false} /><pointLight position={[x - 0.6, 2.1, z - 2.6]} color={d ? "#ffe2ae" : "#7f9cff"} intensity={d ? 2.2 : 2.6} distance={7} decay={1.5} /><Ambiente a={d ? "manha" : "noite"} i={d ? 0.5 : 0.4} /></>; };
