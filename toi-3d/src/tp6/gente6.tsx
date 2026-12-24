// TP6 · quem dorme naquele quarto: ele de pijama (onze e três anos) e a Lia (oito anos, dois anos, recém-chegada).
// O corpo, a cara e o cabelo são os do elenco; aqui só muda a roupa de dormir.
import { CapuzUrsoN, ROUPA_URSO } from "./arte/urso";
import { PeMeiaQ } from "../pecas/quarto/miudezas";
import { troca } from "./arte/troca";
import { arte2 } from "../pecas/arte";
import { PIJAMA } from "../pecas/roupa/pijama";
import { PIJAMA_LIA, Pantufa as PantufaQ } from "../pecas/roupa/lia-pijama";
import { vesteUrso } from "../pecas/roupa/urso";
import React from "react";
import * as THREE from "three";
import { G, ell } from "../paint";
import { PI, V3, rnd } from "../v4/num";
import type { Def, Pessoa } from "../v4/atuar";
import { GEO, INK, TM, toonM } from "../v4/malha";
import { Raio } from "../v4/ator";
import { canela, tecido } from "../elenco/panos";
import { HEROI, LIA } from "../elenco/gente";

const LAR = "#f5892a", CREME = "#fff3dc";
const flanela = (g: G, W: number, H: number, n: number) => { for (let i = 0; i < n; i++) { const x = (rnd(i * 3) - 0.5) * W, y = (rnd(i * 7) - 0.5) * H, a = rnd(i * 5) * 6.28; g.strokeStyle = rnd(i) > 0.5 ? "rgba(255,255,255,0.16)" : "rgba(10,20,60,0.14)"; g.lineWidth = 0.005; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 0.014 * Math.cos(a), y + 0.014 * Math.sin(a)); g.stroke(); } };
const FELPA_R = (W: number, H: number) => (g: G) => { g.fillStyle = "#808080"; g.fillRect(-W / 2, -H / 2, W, H); for (let i = 0; i < 1500 * W * H; i++) { const b = Math.round(90 + 130 * rnd(i)); g.fillStyle = `rgb(${b},${b},${b})`; g.fillRect((rnd(i * 3) - 0.5) * W, (rnd(i * 7) - 0.5) * H, 0.009, 0.009); } };
const espalha = (W: number, H: number, d: number, f: (x: number, y: number, i: number) => void) => { let i = 0; const ny = Math.round(H / d), nx = Math.round(W / d); for (let r = 0; r <= ny; r++) for (let c = 0; c < nx; c++) f(-W / 2 + (c + (r % 2 ? 0.75 : 0.25)) * (W / nx), -H / 2 + r * (H / ny), i++); };
const lua = (g: G, x: number, y: number, r: number, a: number) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = CREME; g.beginPath(); g.arc(0, 0, r, 0.6, 2 * PI - 0.6); g.arc(r * 0.52, 0, r * 0.74, 2 * PI - 0.95, 0.95, true); g.closePath(); g.fill(); g.restore(); };
const ponto = (g: G, x: number, y: number, r: number, c: string) => { g.fillStyle = c; g.beginPath(); ell(g, x, y, r, r); g.fill(); };
const costura = (g: G, c: string, P: [number, number][], w = 0.006) => { g.strokeStyle = c; g.lineWidth = w; g.setLineDash([0.018, 0.013]); g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); g.setLineDash([]); };

// ---------------- ele, onze anos: o pijama do pai cortado, com luas, debrum laranja, botão que não é do par ----------------
const VE = "#1a8f86", VE_E = "#0d6a68";
const luas = (g: G, W: number, H: number) => { g.fillStyle = VE; g.fillRect(-W / 2, -H / 2, W, H); flanela(g, W, H, 2600 * W * H); espalha(W, H, 0.2, (x, y, i) => { if (i % 2) lua(g, x, y, 0.042, 0.4 + rnd(i) * 0.9); else { ponto(g, x, y, 0.011, "#ffd98a"); ponto(g, x + 0.05, y + 0.03, 0.006, CREME); } }); };
const euBlusa = () => tecido("eu6-blusa", 2, 1, 900, (g) => { luas(g, 2, 1);
  // frente aberta com debrum, quatro botões (um é o amarelo da Lia) e o bolso com a ponta de um lenço
  g.fillStyle = VE_E; g.fillRect(-0.05, -0.5, 0.1, 1); g.fillStyle = LAR; g.fillRect(0.044, -0.5, 0.013, 1); g.fillRect(-1, 0.43, 2, 0.014); g.fillStyle = "rgba(6,60,58,0.35)"; for (const s of [-1, 1]) { g.beginPath(); ell(g, s * 0.45, 0.02, 0.03, 0.2, s * 0.3); g.fill(); }
  [-0.27, -0.08, 0.11, 0.3].forEach((y, i) => { ponto(g, -0.004, y, 0.03, INK); ponto(g, -0.004, y, 0.024, i === 2 ? "#ffd23f" : CREME); for (const [a, b] of [[-0.007, -0.007], [0.007, 0.007], [-0.007, 0.007], [0.007, -0.007]]) ponto(g, -0.004 + a, y + b, 0.0035, INK); });
  g.fillStyle = VE_E; g.strokeStyle = INK; g.lineWidth = 0.008; g.beginPath(); g.rect(0.13, -0.17, 0.16, 0.17); g.fill(); g.stroke(); g.fillStyle = LAR; g.fillRect(0.13, -0.17, 0.16, 0.022); g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(0.16, -0.17); g.lineTo(0.2, -0.225); g.lineTo(0.235, -0.18); g.lineTo(0.25, -0.17); g.closePath(); g.fill(); g.stroke(); }, FELPA_R(2, 1), 0.7);
const euManga = () => tecido("eu6-manga", 1, 1, 700, (g) => { luas(g, 1, 1); costura(g, "rgba(255,243,220,0.4)", [[0.48, -0.5], [0.48, 0.5]]); }, FELPA_R(1, 1), 0.7);
const euPunho = () => tecido("eu6-punho", 1, 0.25, 700, (g) => { g.fillStyle = LAR; g.fillRect(-0.5, -0.125, 1, 0.25); g.fillStyle = VE_E; g.fillRect(-0.5, -0.125, 1, 0.03); costura(g, CREME, [[-0.5, 0.05], [0.5, 0.05]], 0.012); }, FELPA_R(1, 0.25), 0.5);
const euPerna = (i: number) => tecido(`eu6-perna${i}`, 1, 1, 700, (g) => { luas(g, 1, 1); if (i) { // joelho remendado de tanto cair no tapete
  for (const x of [-0.5, 0.5]) { g.fillStyle = "#e8574c"; g.strokeStyle = INK; g.lineWidth = 0.012; g.beginPath(); g.rect(x - 0.15, -0.07, 0.3, 0.19); g.fill(); g.stroke(); costura(g, CREME, [[x - 0.13, -0.05], [x + 0.13, -0.05], [x + 0.13, 0.1], [x - 0.13, 0.1], [x - 0.13, -0.05]], 0.01); } } g.fillStyle = LAR; g.fillRect(-0.5, -0.34, 1, 0.02); }, FELPA_R(1, 1), 0.7);
/** gola de pijama: duas abas com debrum */
const abaG = (() => { const s = new THREE.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(0.09, 0.03, 0.15, 0.1); s.lineTo(0.165, -0.02); s.quadraticCurveTo(0.09, -0.13, 0.035, -0.15); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: 0.02, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.01, bevelSegments: 3 }); g.computeVertexNormals(); return g; })();
const golaPJ = (c: string, e: string, deb: string): NonNullable<Pessoa["Gola"]> => ({ p }) => (<group position={[0, 0.0 + 0.03 * p.sh, 0]}><TM geo={GEO.tor} c={e} r={[PI / 2 - 0.12, 0, 0]} s={[0.29, 0.27, 0.62]} /><TM geo={GEO.torF} c={deb} p={[0, 0.026, 0.004]} r={[PI / 2 - 0.12, 0, 0]} s={[0.292, 0.274, 0.4]} ol={0.4} />
  {[-1, 1].map((s) => <group key={s} position={[s * 0.012, -0.022, 0.212]} rotation={[-0.42, s * 0.5, 0]} scale={[s, 1, 1]}><mesh geometry={abaG} material={toonM(c, "body", undefined, { side: THREE.DoubleSide })} castShadow /><mesh geometry={abaG} material={toonM(deb, "body", undefined, { side: THREE.DoubleSide })} position={[-0.004, -0.007, -0.012]} scale={[1.06, 1.08, 0.7]} /></group>)}</group>);
/** a meia listrada; a direita tem um furo e o dedão sai por ele (é ele que ganha a meia de bebê no fim) */
const PeMeiaV: React.FC<{ furo?: boolean; c?: string; k?: number; nu?: boolean }> = ({ furo, c = LAR, k = 1, nu }) => { const m = nu ? undefined : tecido(`meia-${c}`, 1, 1, 400, (g) => { g.fillStyle = CREME; g.fillRect(-0.5, -0.5, 1, 1); g.fillStyle = c; for (let y = -0.5; y < 0.5; y += 0.17) g.fillRect(-0.5, y, 1, 0.085); }, (g) => canela(g, 1, -0.5, 0.5, 30, "", "", true), 0.9); return (<group scale={k}>
  <TM geo={GEO.sph} c={nu ? "#ffffff" : CREME} mk={nu ? "skin" : "body"} mat={m} p={[0, -0.05, 0.065]} s={[0.19, 0.145, 0.34]} />{nu ? null : <><TM geo={GEO.tor} c={c} p={[0, 0.055, -0.004]} r={[PI / 2, 0, 0]} s={[0.2, 0.2, 0.42]} ol={0.7} /><TM geo={GEO.sph} c={c} p={[0, -0.052, 0.17]} s={[0.176, 0.125, 0.125]} ol={0.7} /></>}
  {nu ? [-0.062, -0.022, 0.018, 0.054].map((x, i) => <TM key={i} geo={GEO.sphM} c="#ffffff" mk="skin" p={[x, -0.066, 0.215 - 0.013 * i]} s={[0.054 - 0.005 * i, 0.058, 0.08]} ol={0.6} />) : null}
  {furo ? <><TM geo={GEO.torF} c={CREME} p={[-0.045, -0.035, 0.222]} r={[0.1, -0.2, 0]} s={[0.085, 0.08, 0.2]} ol={0.6} /><TM geo={GEO.sphM} c="#ffffff" mk="skin" p={[-0.047, -0.032, 0.235]} s={[0.07, 0.07, 0.085]} ol={0.8} /></> : null}</group>); };
export const PeMeia = troca(PeMeiaV, PeMeiaQ);
const PeEu: NonNullable<Pessoa["Pe"]> = ({ d, i }) => <PeMeia furo={i === 1} k={d.lR / 0.095} />;
const HP = HEROI.pessoa!, LP = LIA.pessoa!;
/** ele hoje: onze anos. A manga ficou curta */
export const EU: Def = { ...HEROI, id: "eu6", hood: false, cord: undefined, segredos: false, nos: false, top: VE, topD: VE_E, legs: VE, manga: 0.86, pessoa: { ...HP, Gola: golaPJ(VE, VE_E, LAR), Extras: HP.Extras, Pe: PeEu, blusa: euBlusa, manga: euManga, punho: euPunho, perna: euPerna, Barra: undefined, roupa2: PIJAMA } };

// ---------------- ele, três anos: o pijama de urso com capuz ----------------
const URSO = "#b9763a", URSO_E = "#8a5226", BARR = "#ffe2b0";
const pelucia = (k: string, c: string, W = 1, H = 1, extra?: (g: G) => void) => tecido(`urso-${k}`, W, H, 700, (g) => { g.fillStyle = c; g.fillRect(-W / 2, -H / 2, W, H); g.lineCap = "round"; for (let i = 0; i < 2600 * W * H; i++) { const x = (rnd(i * 3) - 0.5) * W, y = (rnd(i * 7) - 0.5) * H, a = rnd(i * 5) * 6.28; g.strokeStyle = rnd(i) > 0.5 ? "rgba(255,226,176,0.32)" : "rgba(80,38,10,0.3)"; g.lineWidth = 0.008; g.beginPath(); g.arc(x, y, 0.012, a, a + 3.6); g.stroke(); } extra?.(g); }, (g) => { g.fillStyle = "#808080"; g.fillRect(-W / 2, -H / 2, W, H); for (let i = 0; i < 2600 * W * H; i++) { const b = Math.round(60 + 190 * rnd(i)); g.fillStyle = `rgb(${b},${b},${b})`; g.beginPath(); ell(g, (rnd(i * 3) - 0.5) * W, (rnd(i * 7) - 0.5) * H, 0.013, 0.011); g.fill(); } }, 1.6);
const ursoBlusa = () => pelucia("corpo", URSO, 2, 1, (g) => { g.fillStyle = BARR; g.beginPath(); ell(g, 0, 0.12, 0.27, 0.33); g.fill(); g.strokeStyle = "rgba(138,82,38,0.9)"; g.lineWidth = 0.012; g.setLineDash([0.03, 0.02]); g.beginPath(); ell(g, 0, 0.12, 0.285, 0.345); g.stroke(); g.setLineDash([]); g.strokeStyle = "rgba(200,140,80,0.8)"; g.lineWidth = 0.008; g.beginPath(); ell(g, 0, 0.22, 0.02, 0.026); g.stroke(); });
/** capuz: casca aberta na cara, com orelhas de urso; o topete escapa por baixo da aba */
const casca = (() => { const P: THREE.Vector2[] = []; for (let i = 0; i <= 30; i++) { const a = PI - (PI - 0.888) * (i / 30); P.push(new THREE.Vector2(0.6 * Math.sin(a), 0.6 * Math.cos(a))); } const g = new THREE.LatheGeometry(P, 72); g.rotateX(PI / 2); g.computeVertexNormals(); return g; })();
const orlaG = new THREE.TorusGeometry(0.466, 0.047, 14, 72);
const CapuzUrso: NonNullable<Pessoa["Cabelo"]> = ({ sx, sz, tu, gira = 0 }) => (<><TM geo={casca} c="#ffffff" mat={pelucia("capuz", URSO, 2, 1)} p={[0, 0.02, -0.085]} /><mesh geometry={casca} material={toonM(URSO_E, "body", undefined, { side: THREE.BackSide })} position={[0, 0.02, -0.087]} scale={0.985} /><TM geo={orlaG} c={URSO_E} p={[0, 0.02, 0.3]} />
  {[-1, 1].map((s) => <group key={s} position={[s * 0.36, 0.46, 0.03]} rotation={[0.1 + 0.25 * sz, 0, -s * 0.5 - sx * 0.3]}><TM geo={GEO.sphM} c="#ffffff" mat={pelucia("capuz", URSO, 2, 1)} s={[0.29, 0.29, 0.15]} /><mesh geometry={GEO.sphM} material={toonM("#ffb3a0")} position={[0, -0.01, 0.045]} scale={[0.17, 0.17, 0.09]} /></group>)}
  <group rotation={[0, gira * 0.5, 0]}><Raio p={[0.03, 0.32, 0.395]} r={[0.35 + sz * 0.5, 0, -0.18 - sx * 0.6]} s={0.62} c="#2b2764" b={0.35 + sx + tu} /></group></>);
const golaUrso: NonNullable<Pessoa["Gola"]> = () => <TM geo={GEO.tor} c={URSO_E} r={[PI / 2 - 0.12, 0, 0]} s={[0.34, 0.31, 1.1]} />;
/** o pijama de urso é o da diretora do elenco (`src/pecas/roupa/urso.tsx`); o de antes ficou aqui embaixo só para o desenho antigo */
const EU3V: Def = { ...HEROI, id: "eu6b", k: 0.415, headK: 1.12, leg: 0.34, torso: 0.56, sh: 0.235, hip: 0.13, arm: 0.54, aR: 0.088, lR: 0.1, girth: 0.82, depth: 0.88, hand: 0.86, maoMin: 0.3, hood: false, cord: undefined, segredos: false, nos: false, top: URSO, topD: URSO_E, legs: URSO, face: { ...HEROI.face, rx: (HEROI.face.rx ?? 0.08) * 1.12, ry: (HEROI.face.ry ?? 0.13) * 1.06, blush: 0.45, plaster: false },
  pessoa: { ...HP, Cabelo: (p) => (arte2() ? <CapuzUrsoN {...p} /> : <CapuzUrso {...p} />), roupa2: ROUPA_URSO, Extras: undefined, Gola: golaUrso, Pe: ({ i }) => <PeMeia nu={i === 0} c="#4f9df0" k={1.02} />, blusa: ursoBlusa, manga: () => pelucia("manga", URSO), punho: () => pelucia("punho", URSO_E, 1, 0.25), perna: () => pelucia("perna", URSO), Barra: undefined } };
export const EU3: Def = { ...vesteUrso(EU3V), id: "eu6u" };

// ---------------- a Lia: pijama de nuvem azul com debrum rosa, pantufa de pato ----------------
const CEU = "#8fd0ff";
const nuvens = (g: G, W: number, H: number) => { g.fillStyle = CEU; g.fillRect(-W / 2, -H / 2, W, H); flanela(g, W, H, 1800 * W * H); espalha(W, H, 0.25, (x, y, i) => { g.fillStyle = "#ffffff"; if (i % 3 === 2) return ponto(g, x, y, 0.014, "#ffd23f"); for (const [a, b, r] of [[0, 0, 0.034], [-0.04, 0.012, 0.024], [0.04, 0.012, 0.026]]) { g.beginPath(); ell(g, x + a, y + b, r, r * 0.8); g.fill(); } g.fillRect(x - 0.055, y + 0.01, 0.112, 0.022); }); };
const liaBlusa = () => tecido("lia6-blusa", 2, 1, 900, (g) => { nuvens(g, 2, 1); g.fillStyle = "#ff8fc0"; g.fillRect(-0.016, -0.5, 0.032, 0.95); g.fillRect(-1, 0.42, 2, 0.02); [-0.24, -0.06, 0.12].forEach((y) => { ponto(g, 0, y, 0.032, INK); ponto(g, 0, y, 0.026, "#ffd23f"); }); }, FELPA_R(2, 1), 0.7);
const liaPano = (k: string) => () => tecido(`lia6-${k}`, 1, 1, 700, (g) => nuvens(g, 1, 1), FELPA_R(1, 1), 0.7);
/** pantufa de pato: 1 = o tamanho do pé dela */
const PantufaV: React.FC<{ k?: number; p?: V3; r?: V3 }> = ({ k = 1, p, r }) => (<group position={p} rotation={r} scale={k}><TM geo={GEO.sph} c="#ffd23f" p={[0, -0.03, 0.06]} s={[0.24, 0.17, 0.38]} /><TM geo={GEO.sph} c="#fff6e6" p={[0, -0.095, 0.06]} s={[0.25, 0.06, 0.4]} ol={0.8} /><TM geo={GEO.sph} c="#ffd23f" p={[0, 0.055, 0.17]} s={[0.17, 0.16, 0.16]} /><TM geo={GEO.sph} c="#ff8a2a" p={[0, 0.035, 0.265]} s={[0.12, 0.045, 0.11]} ol={0.7} />{[-1, 1].map((s) => <React.Fragment key={s}><mesh geometry={GEO.sphL} material={toonM(INK)} position={[s * 0.042, 0.082, 0.236]} scale={[0.026, 0.034, 0.02]} /><TM geo={GEO.sph} c="#ffbe2e" p={[s * 0.115, -0.01, 0.02]} r={[0, 0, s * 0.3]} s={[0.05, 0.09, 0.17]} ol={0.7} /></React.Fragment>)}<TM geo={GEO.tor} c="#fff6e6" p={[0, 0.04, -0.03]} r={[PI / 2, 0, 0]} s={[0.21, 0.2, 0.42]} ol={0.7} /></group>);
export const Pantufa: React.FC<React.ComponentProps<typeof PantufaV>> = (p) => (arte2() ? <PantufaQ {...p} /> : <PantufaV {...p} />);
const PJL: Partial<Pessoa> = { Gola: golaPJ(CEU, "#5fb0ea", "#ff8fc0"), Peito: undefined, blusa: liaBlusa, manga: liaPano("manga"), perna: liaPano("perna"), punho: () => tecido("lia6-punho", 1, 0.2, 500, (g) => { g.fillStyle = "#ff8fc0"; g.fillRect(-0.5, -0.1, 1, 0.2); }, FELPA_R(1, 0.2), 0.4), Barra: undefined, roupa2: PIJAMA_LIA };
const LBASE: Def = { ...LIA, top: CEU, topD: "#5fb0ea", legs: CEU, face: { ...LIA.face, plaster: false } };
/** hoje, oito anos, de pantufa */
export const LI: Def = { ...LBASE, id: "lia6", pessoa: { ...LP, ...PJL, Pe: ({ d }) => <Pantufa k={d.lR / 0.088} /> } };
/** descalça (na cama, no colo dele, na serra) */
export const LID: Def = { ...LI, id: "lia6d", pessoa: { ...LI.pessoa!, Pe: ({ d }) => <PeMeia nu k={(d.lR / 0.095) * 0.92} /> } };
/** dois anos, em pé no berço */
export const LI2: Def = { ...LID, id: "lia6b", k: 0.35, headK: 1.2, leg: 0.27, arm: 0.5, torso: 0.5, maoMin: 0.24 };
export { HEROI as EUDIA, LIA as LIADIA } from "../elenco/gente";
