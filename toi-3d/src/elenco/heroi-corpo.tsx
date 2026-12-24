// O CORPO DO HERÓI · a cara, o topete e a silhueta aprovados (V5) não mudam: de frente ele é o mesmo. Muda a matéria e o uso.
// O moletom era do pai: mescla felpuda, bolinhas de tanto lavar, capuz de verdade com ilhós, cordão mordido, mancha de pasta de dente e um rasgo que a Lia costurou com linha laranja.
// A palma vive rosada de tanto tentar a tampa do pote. A calça já desceu a barra uma vez (a dobra antiga ficou marcada) e os joelhos têm o pó do chão da ponte.
// O tênis esquerdo tem nó duplo; o direito está sempre meio solto, porque é o que ele finge amarrar para não ser o último escolhido.
import React from "react";
import * as THREE from "three";
import { G, ell, rrect } from "../paint";
import { V3, cl, rnd, sm } from "../v4/num";
import type { Def, Pessoa } from "../v4/atuar";
import { Bola, Mao as MaoComum, Nuca, Raio, domo } from "../v4/ator";
import { canela, gau, tecido, varia, DOBRA_ORELHA, C_ORELHA } from "./panos";
import { GEO, INK, TM, desenho, toonM } from "../v4/malha";

import { MOLETOM } from "../pecas/roupa/moletom";
import { TenisNovo } from "../pecas/oficio/tenis";
import { arte2 } from "../pecas/arte";

const VERDE = "#17a38f", VERDE_E = "#0d7466", CLARO = "#5fd0bb", LAR = "#f5892a", OSSO = "#fff3dc", CAB = "#2b2764", CAB_L = "#6a61d2", CAB_E = "#1b1848";

// ---------------- moletom: mescla de fios e felpa; no relevo, a malha miúda ----------------
const felpa = (g: G, W: number, H: number, rel: boolean, n: number, s0 = 0) => { if (rel) { g.fillStyle = "#808080"; g.fillRect(-W / 2, -H / 2, W, H); }
  for (let i = 0; i < n; i++) { const x = (rnd(i * 3 + s0) - 0.5) * W, y = (rnd(i * 7 + s0) - 0.5) * H, L = 0.008 + 0.011 * rnd(i * 11), a = 1.57 + 0.5 * (rnd(i * 5) - 0.5), k = rnd(i * 13 + s0); if (rel) { const b = Math.round(70 + 170 * k); g.strokeStyle = `rgb(${b},${b},${b})`; } else g.strokeStyle = k > 0.78 ? "rgba(140,232,212,0.3)" : k > 0.4 ? "rgba(6,70,64,0.2)" : "rgba(40,190,168,0.3)"; g.lineWidth = rel ? 0.007 : 0.0045; g.beginPath(); g.moveTo(x, y); g.lineTo(x + L * Math.cos(a), y + L * Math.sin(a)); g.stroke(); } };
const ponto = (g: G, c: string, w = 0.008, d: [number, number] = [0.02, 0.014]) => { g.strokeStyle = c; g.lineWidth = w; g.setLineDash(d); g.stroke(); g.setLineDash([]); };
const bolso = (g: G, e = 0) => { g.beginPath(); g.moveTo(-0.17 - e, 0.1 - e); g.lineTo(0.17 + e, 0.1 - e); g.quadraticCurveTo(0.21 + e, 0.18, 0.27 + e, 0.24); g.lineTo(0.27 + e, 0.355 + e * 0.4); g.lineTo(-0.27 - e, 0.355 + e * 0.4); g.lineTo(-0.27 - e, 0.24); g.quadraticCurveTo(-0.21 - e, 0.18, -0.17 - e, 0.1 - e); g.closePath(); };
const CORPO_D = (rel: boolean) => (g: G) => { g.fillStyle = rel ? "#808080" : VERDE; g.fillRect(-1, -0.5, 2, 1); felpa(g, 2, 1, rel, 5200);
  if (!rel) { // dobras largas do pano, em duas batidas de sombra
    g.fillStyle = "rgba(7,74,70,0.32)"; for (const [x, y, a, b, r] of [[-0.42, -0.12, 0.05, 0.16, 0.5], [0.43, -0.08, 0.05, 0.17, -0.5], [0.36, 0.05, 0.03, 0.1, -0.7], [-0.62, 0.12, 0.04, 0.15, 0.3], [0.7, 0.16, 0.04, 0.14, -0.25], [-0.32, 0.26, 0.022, 0.09, 0.9]]) { g.beginPath(); ell(g, x, y, a, b, r); g.fill(); }
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 0.5, -0.5); g.lineTo(s * 0.5, 0.38); g.strokeStyle = "rgba(6,60,58,0.7)"; g.lineWidth = 0.011; g.stroke(); g.beginPath(); g.moveTo(s * 0.475, -0.5); g.lineTo(s * 0.475, 0.38); ponto(g, "rgba(150,240,220,0.55)", 0.005, [0.016, 0.012]); } }
  else for (const s of [-1, 1]) { g.fillStyle = "#101010"; g.fillRect(s * 0.5 - 0.006, -0.5, 0.012, 0.9); }
  // bolso canguru, com a beirada gasta da mão
  bolso(g, 0); g.fillStyle = rel ? "#a8a8a8" : "#0c8072"; g.fill(); g.strokeStyle = rel ? "#000000" : INK; g.lineWidth = 0.011; g.stroke();
  if (!rel) { g.save(); bolso(g, 0); g.clip(); g.translate(0, 0.0); felpa(g, 0.6, 1, false, 900, 400); for (const s of [-1, 1]) { const gr = g.createLinearGradient(s * 0.27, 0.2, s * 0.17, 0.24); gr.addColorStop(0, "rgba(160,240,222,0.75)"); gr.addColorStop(1, "rgba(160,240,222,0)"); g.fillStyle = gr; g.fillRect(-0.3, 0.09, 0.6, 0.17); } g.restore();
    bolso(g, -0.014); ponto(g, "rgba(170,246,228,0.85)", 0.006, [0.018, 0.012]);
    for (const s of [-1, 1]) { g.strokeStyle = LAR; g.lineWidth = 0.011; g.lineCap = "round"; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(s * 0.17 + (i - 1.5) * 0.011, 0.09); g.lineTo(s * 0.17 + (i - 1.5) * 0.011 + 0.004, 0.117); g.stroke(); } }
    // o rasgo que a Lia costurou, sete pontos tortos
    g.save(); g.translate(0.4, 0.17); g.rotate(-0.35); g.strokeStyle = "#07504c"; g.lineWidth = 0.009; g.beginPath(); g.moveTo(-0.06, 0); g.quadraticCurveTo(0, 0.012, 0.062, -0.004); g.stroke(); g.strokeStyle = LAR; g.lineWidth = 0.0095; for (let i = 0; i < 7; i++) { const x = -0.055 + i * 0.0185; g.beginPath(); g.moveTo(x - 0.006 * rnd(i), -0.017 - 0.01 * rnd(i * 3)); g.lineTo(x + 0.008 * rnd(i * 5), 0.019 + 0.008 * rnd(i * 7)); g.stroke(); } g.restore();
    // pasta de dente que secou: um pingo e o borrão de quem tentou limpar com a mão
    g.fillStyle = "rgba(226,250,246,0.34)"; g.beginPath(); g.moveTo(-0.32, -0.015); g.bezierCurveTo(-0.27, -0.04, -0.2, -0.03, -0.17, -0.005); g.bezierCurveTo(-0.2, 0.012, -0.27, 0.02, -0.32, -0.015); g.fill(); g.fillStyle = "rgba(240,254,252,0.85)"; g.beginPath(); ell(g, -0.305, -0.013, 0.019, 0.015); g.fill(); g.beginPath(); ell(g, -0.327, 0.016, 0.008, 0.007); g.fill();
    // bolinhas de tanto lavar
    for (let i = 0; i < 70; i++) { const x = (rnd(i * 17) - 0.5) * 1.9, y = -0.3 + 0.62 * rnd(i * 19); if (Math.abs(x) < 0.05) continue; g.fillStyle = rnd(i) > 0.4 ? "rgba(140,232,214,0.7)" : "rgba(5,62,60,0.45)"; g.beginPath(); ell(g, x, y, 0.0055, 0.0045); g.fill(); }
    // zíper: trilho, dentes e o puxador laranja
    g.fillStyle = "#0b6158"; g.fillRect(-0.026, -0.5, 0.052, 0.385); g.beginPath(); g.moveTo(-0.032, -0.5); g.lineTo(-0.032, -0.1); g.lineTo(0.032, -0.1); g.lineTo(0.032, -0.5); ponto(g, "rgba(170,246,228,0.8)", 0.005, [0.016, 0.01]); for (let y = -0.5; y < -0.125; y += 0.0145) { g.fillStyle = "#e9eef7"; g.fillRect(-0.011, y, 0.022, 0.0062); }
    g.strokeStyle = INK; g.lineWidth = 0.006; g.fillStyle = "#cfd6e6"; g.beginPath(); rrect(g, -0.014, -0.142, 0.028, 0.03, 0.006); g.fill(); g.stroke(); g.fillStyle = LAR; g.beginPath(); rrect(g, -0.012, -0.112, 0.024, 0.058, 0.01); g.fill(); g.stroke(); }
  else { g.fillStyle = "#e0e0e0"; for (let y = -0.5; y < -0.125; y += 0.0145) g.fillRect(-0.012, y, 0.024, 0.007); for (let i = 0; i < 70; i++) { g.fillStyle = "#ffffff"; g.beginPath(); ell(g, (rnd(i * 17) - 0.5) * 1.9, -0.3 + 0.62 * rnd(i * 19), 0.0055, 0.0045); g.fill(); } }
  canela(g, 2, 0.395, 0.5, 92, "#0f8274", "#07504a", rel); if (!rel) { g.fillStyle = INK; g.fillRect(-1, 0.389, 2, 0.008); } };
const blusaM = () => tecido("moletom", 2, 1, 1000, CORPO_D(false), CORPO_D(true), 1.5);
const MANGA_D = (rel: boolean) => (g: G) => { g.fillStyle = rel ? "#808080" : VERDE; g.fillRect(-0.5, -0.5, 1, 1); felpa(g, 1, 1, rel, 2600, 90); if (rel) return;
  // o cotovelo já ficou mais claro e cheio de bolinha; um risco de caneta que ele não sabe de quando é
  const gr = g.createRadialGradient(0, 0.0, 0.02, 0, 0.0, 0.2); gr.addColorStop(0, "rgba(140,226,208,0.62)"); gr.addColorStop(1, "rgba(140,226,208,0)"); g.fillStyle = gr; g.fillRect(-0.3, -0.3, 0.6, 0.6); for (let i = 0; i < 46; i++) { g.fillStyle = rnd(i) > 0.4 ? "rgba(200,250,238,0.9)" : "rgba(5,62,60,0.5)"; g.beginPath(); ell(g, 0.22 * (rnd(i * 3) - 0.5) * 1.6, 0.36 * (rnd(i * 5) - 0.5), 0.008, 0.006); g.fill(); }
  g.strokeStyle = "rgba(5,66,62,0.55)"; g.lineCap = "round"; for (const [x, y, w] of [[-0.3, 0.03, 0.014], [0.3, 0.0, 0.014], [-0.33, -0.05, 0.01], [0.34, -0.08, 0.01], [0.3, 0.3, 0.012], [-0.28, 0.33, 0.012], [0.24, 0.37, 0.009]]) { g.lineWidth = w; g.beginPath(); g.moveTo(x - 0.13, y - 0.018 * Math.sign(x)); g.quadraticCurveTo(x, y + 0.028, x + 0.13, y + 0.018 * Math.sign(x)); g.stroke(); }
  g.beginPath(); g.moveTo(0.5, -0.5); g.lineTo(0.5, 0.5); g.moveTo(-0.5, -0.5); g.lineTo(-0.5, 0.5); g.strokeStyle = "rgba(6,60,58,0.7)"; g.lineWidth = 0.02; g.stroke(); };
const mangaM = () => tecido("moletom-manga", 1, 1, 800, MANGA_D(false), MANGA_D(true), 1.3);
const punhoM = () => tecido("moletom-punho", 1, 0.25, 900, (g) => { canela(g, 1, -0.125, 0.125, 22, "#0f8274", "#07504a", false); const gr = g.createLinearGradient(0, -0.125, 0, 0.0); gr.addColorStop(0, "rgba(60,50,60,0.45)"); gr.addColorStop(1, "rgba(60,50,60,0)"); g.fillStyle = gr; g.fillRect(-0.5, -0.125, 1, 0.13); }, (g) => canela(g, 1, -0.125, 0.125, 22, "", "", true), 1.5);
const capuzM = (k: "fora" | "dentro") => tecido(`capuz-${k}`, 2, 0.5, 700, (g) => { g.fillStyle = k === "fora" ? VERDE : "#0b6158"; g.fillRect(-1, -0.25, 2, 0.5); felpa(g, 2, 0.5, false, 1700, k === "fora" ? 20 : 60); if (k === "fora") { for (const y of [-0.13, -0.155]) { g.beginPath(); g.moveTo(-1, y); g.lineTo(1, y); ponto(g, "rgba(170,246,228,0.85)", 0.0065, [0.02, 0.013]); } } }, (g) => felpa(g, 2, 0.5, true, 1700, k === "fora" ? 20 : 60), 1.4);

// ---------------- capuz: aba grossa que cruza na frente, forro escuro e o saco pendurado nas costas, com a costura no meio ----------------
const giro = (P: [number, number][], f: (a: number, i: number) => [number, number, number], n = 72) => { const pos: number[] = [], uv: number[] = [], idx: number[] = []; P.forEach(([r, y], i) => { for (let j = 0; j <= n; j++) { const a = -Math.PI + (j / n) * Math.PI * 2, [kr, dy, dz] = f(a, i), q = r * kr; pos.push(Math.sin(a) * q, y + dy, Math.cos(a) * q * 0.96 + dz); uv.push(j / n, i / (P.length - 1)); if (i && j < n) { const b = i * (n + 1) + j, c = b - n - 1; idx.push(c, c + 1, b, b, c + 1, b + 1); } } }); const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g; };
/** a aba desce num bico na frente (a = 0) e sobe atrás */
const abaG = giro([[0.268, -0.135], [0.3, -0.1], [0.316, -0.045], [0.312, 0.015], [0.29, 0.058], [0.262, 0.066], [0.236, 0.045], [0.225, -0.01]], (a, i) => [1 + 0.02 * Math.sin(a * 3 + i) - 0.03 * gau(a, 0.16), -0.055 * gau(a, 0.42) + 0.028 * (1 - Math.cos(a)) * 0.5 - 0.02 * gau(a, 0.09), 0.012 * gau(a, 0.5)]);
const sacoG = giro([[0.02, -0.215], [0.13, -0.2], [0.205, -0.14], [0.225, -0.06], [0.205, 0.02], [0.15, 0.062], [0.07, 0.07], [0.012, 0.055]], (a) => [1 - 0.06 * gau(Math.abs(a) - Math.PI, 0.12) + 0.03 * Math.sin(a * 2 + 1), -0.02 * gau(Math.abs(a) - Math.PI, 0.4), 0]);
const Gola: NonNullable<Pessoa["Gola"]> = ({ p, lod, sx, sz }) => { const e = cl(p.sh); return (<group position={[0, 0.012 + 0.03 * e, -0.012]}>
  <TM geo={abaG} c={VERDE} mat={capuzM("fora")} s={[0.93, 1.02 + 0.2 * e, 0.93]} />
  <mesh geometry={GEO.cyl} material={toonM("#07504a")} position={[0, -0.015, 0]} scale={[0.43, 0.02, 0.41]} />
  <group position={[0, -0.055, -0.245]} rotation={[0.32 + 0.25 * sz, 0, 0.12 * sx]}><TM geo={sacoG} c={VERDE_E} mat={capuzM("dentro")} s={[1.02, 1, 0.62]} />{lod < 2 ? <mesh geometry={GEO.capo} material={toonM("#07504a")} position={[0, -0.075, -0.137]} rotation={[0.04, 0, 0]} scale={[0.014, 0.115, 0.014]} /> : null}</group>
  {/* ilhós por onde o cordão sai */}
  {lod < 2 ? [-1, 1].map((s) => <group key={s} position={[s * 0.0755, -0.128, 0.283]} rotation={[-0.2, s * 0.25, 0]}><TM geo={GEO.torF} c="#f2c27a" s={[0.04, 0.034, 0.14]} ol={0.35} /><mesh geometry={GEO.sphL} material={toonM(LAR)} scale={[0.026, 0.02, 0.014]} /></group>) : null}
</group>); };

// ---------------- cabeça: esfera do V5; o queixo desce um nada quando a boca abre ----------------
const forma: Pessoa["forma"] = (x, y, z, p, o) => { const t = cl(-y), abre = cl(p.mo) * 0.035; o[0] = x * 0.5; o[1] = y * 0.5 - abre * sm(0.15, 0.8, t) * cl(z + 0.4); o[2] = z * 0.5; };
/** orelha e nariz nascem quando ele vira: de frente ele é o mesmo de sempre */
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, az }) => { const v = Math.abs(az), nar = sm(0.8, 1.2, v) * sm(2.15, 1.85, v), ore = sm(0.3, 0.7, v) * sm(3.0, 2.7, v), s = Math.sign(az) || 1; return (<>
  {nar > 0.03 ? <TM geo={GEO.sphM} c="#ffffff" mk="skin" p={[0, -0.095 + 0.008 * cl(p.mc), 0.47 + 0.012 * nar]} s={[0.085 * nar, 0.075 * nar, 0.1 * nar]} ol={0.85 * nar} /> : null}
  {ore > 0.03 && lod < 2 ? <group position={[s * 0.512, -0.055, -0.03]} rotation={[0.08, s * 0.42, s * 0.1]} scale={0.6 + 0.4 * ore}><TM geo={GEO.sphM} c="#ffffff" mk="skin" s={[0.075, 0.185, 0.14]} ol={0.85} /><mesh geometry={DOBRA_ORELHA} material={toonM("#b3a2d6")} position={[s * 0.035, 0.008, 0.004]} rotation={C_ORELHA} scale={[0.07, 0.1, 0.12]} /></group> : null}</>); };
/** cabelo penteado com água: o sulco do pente, o brilho em dentes e o relevo do fio */
const FIO = (n: number, pente: boolean) => (g: G) => { g.fillStyle = CAB; g.fillRect(-2, -0.5, 4, 1); if (pente) { const gr = g.createLinearGradient(0, -0.5, 0, 0.1); gr.addColorStop(0, "rgba(90,80,190,0.5)"); gr.addColorStop(1, "rgba(43,39,100,0)"); g.fillStyle = gr; g.fillRect(-2, -0.5, 4, 0.6); } g.lineCap = "round";
  for (let i = 0; i < n; i++) { const x = -2 + (i / n) * 4 + 0.02 * rnd(i), k = rnd(i * 3), y0 = -0.5 + 0.5 * rnd(i * 5), L = 0.25 + 0.6 * rnd(i * 7); g.strokeStyle = k > (pente ? 0.62 : 0.8) ? "rgba(122,112,232,0.5)" : `rgba(12,8,40,${0.16 + 0.2 * rnd(i * 9)})`; g.lineWidth = 0.006 + 0.012 * rnd(i * 11); g.beginPath(); g.moveTo(x, y0); g.quadraticCurveTo(x + 0.03 * (rnd(i * 13) - 0.5), y0 + L * 0.5, x + 0.02 * (rnd(i * 17) - 0.5), Math.min(0.5, y0 + L)); g.stroke(); }
  if (pente) { g.fillStyle = "rgba(150,142,255,0.62)"; g.beginPath(); const m = 64; for (let i = 0; i <= m; i++) g.lineTo(-2 + (4 * i) / m, -0.06 - 0.02 * rnd(i)); for (let i = m; i >= 0; i--) g.lineTo(-2 + (4 * i) / m, -0.01 + (i % 2 ? 0.11 : 0) * (0.35 + 0.8 * rnd(i * 3))); g.closePath(); g.fill(); } };
const FIO_R = (g: G) => { g.fillStyle = "#808080"; g.fillRect(-2, -0.5, 4, 1); for (let i = 0; i < 260; i++) { const x = -2 + (i / 260) * 4, b = Math.round(50 + 190 * rnd(i)); g.strokeStyle = `rgb(${b},${b},${b})`; g.lineWidth = 0.016; g.beginPath(); g.moveTo(x, 0.5); g.lineTo(x + 0.02, -0.5); g.stroke(); } };
const fioM = (k: "topo" | "nuca") => tecido(`fio-heroi-${k}`, 4, 1, 300, FIO(k === "topo" ? 130 : 90, k === "topo"), FIO_R, 0.9);
/** cada cacho da franja: um caracol que se lê de perto */
const cachoM = () => tecido("cacho-heroi", 2, 1, 300, (g) => { g.fillStyle = CAB; g.fillRect(-1, -0.5, 2, 1); g.lineCap = "round"; for (let i = 0; i < 26; i++) { const y = -0.5 + i / 26; g.strokeStyle = i % 4 === 0 ? CAB_L : i % 2 ? CAB_E : "rgba(70,62,160,0.8)"; g.lineWidth = 0.014 + 0.012 * rnd(i); g.beginPath(); g.moveTo(-1, y); g.bezierCurveTo(-0.5, y + 0.2, 0.3, y - 0.22, 1, y + 0.06); g.stroke(); } }, (g) => { g.fillStyle = "#606060"; g.fillRect(-1, -0.5, 2, 1); for (let i = 0; i < 26; i++) { const y = -0.5 + i / 26; g.strokeStyle = i % 2 ? "#202020" : "#f0f0f0"; g.lineWidth = 0.02; g.beginPath(); g.moveTo(-1, y); g.bezierCurveTo(-0.5, y + 0.2, 0.3, y - 0.22, 1, y + 0.06); g.stroke(); } }, 1.1);
const Cabelo: NonNullable<Pessoa["Cabelo"]> = ({ sx, sz, tu, lod, gira = 0 }) => (<><TM geo={domo(1.16)} c={CAB} mat={lod < 2 ? fioM("topo") : undefined} r={[-0.2, 0, 0]} /><Nuca c={CAB} sx={sx} sz={sz} lod={lod} mat={lod < 2 ? fioM("nuca") : undefined} />
  {[-0.25, -0.085, 0.085, 0.25].map((x, i) => { const P: V3 = [x, 0.275 - Math.abs(x) * 0.13, Math.sqrt(0.2 - x * x) + 0.012], R: V3 = [-0.5, x * 1.2, (i % 2 ? -1 : 1) * 0.3]; return <React.Fragment key={i}><TM geo={GEO.sphM} c={CAB} mat={lod < 2 ? cachoM() : undefined} p={P} r={R} s={[0.215, 0.165, 0.115]} ol={0.9} pz={1.7} />{lod < 2 ? <mesh geometry={GEO.sphL} material={toonM("#a29bff")} position={[P[0] - 0.035, P[1] + 0.046, P[2] + 0.041]} rotation={[-0.7, 0, 0.5]} scale={[0.052, 0.017, 0.012]} /> : null}</React.Fragment>; })}
  <group rotation={[0, gira, 0]}><Raio p={[0.02, 0.485, -0.01]} r={[sz * 0.6, 0, -0.14 - sx * 0.7]} c={CAB} b={0.25 + sx * 1.5 + tu} /></group></>);

// ---------------- mão: a mesma de sempre, com a palma rosada de tanta tampa ----------------
const palmaT = desenho("palma-heroi", 0.5, 0.5, 300, (g) => { const r = g.createRadialGradient(0, 0, 0.02, 0, 0, 0.22); r.addColorStop(0, "rgba(255,150,160,0.75)"); r.addColorStop(0.55, "rgba(255,160,170,0.5)"); r.addColorStop(1, "rgba(255,170,180,0)"); g.fillStyle = r; g.fillRect(-0.25, -0.25, 0.5, 0.5); });
const Mao: NonNullable<Pessoa["Mao"]> = ({ h, s, k = 1, lod }) => (<><MaoComum h={h} s={s} c="#ffffff" k={k} lod={lod} />{lod < 1 && (h === "aberta" || h === "solta") ? <mesh position={[0, 0.092 * k, -0.0655 * k]} rotation={[0, Math.PI, 0]} material={toonM("#ffffff", "skin", palmaT, { op: 0.999 })} renderOrder={4}><planeGeometry args={[0.13 * k, 0.13 * k]} /></mesh> : null}</>);

// ---------------- calça: sarja azul, joelho com pó, a barra que a mãe já desceu uma vez ----------------
const calcaM = (i: number) => { const f = (rel: boolean) => (g: G) => { g.fillStyle = rel ? "#808080" : "#33407a"; g.fillRect(-0.5, -0.5, 1, 1); g.lineWidth = 0.007; for (let k = -1; k < 1.6; k += 0.021) { const o = Math.round(k / 0.021) % 2; g.strokeStyle = rel ? (o ? "#c0c0c0" : "#404040") : o ? "rgba(120,140,210,0.4)" : "rgba(18,22,66,0.4)"; g.beginPath(); g.moveTo(-0.5, -k * 0.9 + 0.5); g.lineTo(0.5, -k * 0.9 - 0.02); g.stroke(); } if (rel) return;
    for (const x of [-0.5, 0.5]) { const gr = g.createRadialGradient(x, 0.02, 0.01, x, 0.02, 0.2); gr.addColorStop(0, i ? "rgba(214,196,160,0.75)" : "rgba(160,176,226,0.7)"); gr.addColorStop(1, "rgba(160,176,226,0)"); g.fillStyle = gr; g.fillRect(-0.5, -0.3, 1, 0.6); if (i) { g.fillStyle = "rgba(236,214,170,0.6)"; for (let n = 0; n < 16; n++) { g.beginPath(); ell(g, x + 0.26 * (rnd(n * 3) - 0.5), 0.02 + 0.2 * (rnd(n * 5) - 0.5), 0.012 + 0.014 * rnd(n), 0.008); g.fill(); } } }
    for (const x of [-0.25, 0.25]) { g.strokeStyle = "rgba(14,18,54,0.8)"; g.lineWidth = 0.012; g.beginPath(); g.moveTo(x, -0.5); g.lineTo(x, 0.5); g.stroke(); g.beginPath(); g.moveTo(x + 0.022, -0.5); g.lineTo(x + 0.022, 0.5); ponto(g, "rgba(150,170,236,0.8)", 0.008); }
    // a dobra antiga: um friso claro com os furinhos da costura que saiu
    g.fillStyle = "rgba(150,170,236,0.55)"; g.fillRect(-0.5, -0.31, 1, 0.022); g.fillStyle = "rgba(14,18,54,0.8)"; for (let x = -0.5; x < 0.5; x += 0.035) g.fillRect(x, -0.302, 0.009, 0.007); g.fillStyle = "#3d4d92"; g.fillRect(-0.5, -0.5, 1, 0.19); g.beginPath(); g.moveTo(-0.5, -0.4); g.lineTo(0.5, -0.4); ponto(g, "#ffab4a", 0.012, [0.03, 0.018]); }; return tecido(`calca-heroi${i}`, 1, 1, 700, f(false), f(true), 0.9); };

// ---------------- tênis branco: biqueira gasta, sola laranja, um nó duplo e um nó que ele finge amarrar ----------------
const lonaM = () => tecido("lona-heroi", 1, 1, 500, (g) => { g.fillStyle = "#ffffff"; g.fillRect(-0.5, -0.5, 1, 1); g.lineWidth = 0.006; for (let k = -0.5; k < 0.5; k += 0.02) { g.strokeStyle = "rgba(120,120,170,0.16)"; g.beginPath(); g.moveTo(-0.5, k); g.lineTo(0.5, k); g.moveTo(k, -0.5); g.lineTo(k, 0.5); g.stroke(); } for (let i = 0; i < 16; i++) { g.fillStyle = "rgba(150,128,110,0.26)"; g.beginPath(); ell(g, rnd(i) - 0.5, -0.2 + 0.5 * rnd(i * 5), 0.03 + 0.05 * rnd(i * 3), 0.012); g.fill(); } }, (g) => { g.fillStyle = "#606060"; g.fillRect(-0.5, -0.5, 1, 1); for (let a = 0; a < 50; a++) for (let b = 0; b < 50; b++) { g.fillStyle = (a + b) % 2 ? "#e0e0e0" : "#404040"; g.fillRect(-0.5 + a * 0.02, -0.5 + b * 0.02, 0.016, 0.016); } }, 0.5);
/** na arte 2, o tênis de lona de todo mundo (src/pecas/oficio/tenis.tsx) */
const Pe: NonNullable<Pessoa["Pe"]> = (q) => (arte2() ? <TenisNovo d={q.d} lod={q.lod} pe={q.i ? 1 : -1} /> : <PeV {...q} />);
const PeV: NonNullable<Pessoa["Pe"]> = ({ d, lod, i }) => { const k = d.lR / 0.095; return (<group scale={k}>
  <TM geo={GEO.sph} c="#ffffff" mat={lod > 1 ? undefined : lonaM()} p={[0, -0.015, 0.075]} s={[0.21, 0.17, 0.36]} />
  <TM geo={GEO.sph} c={LAR} p={[0, -0.075, 0.08]} s={[0.235, 0.075, 0.4]} ol={0.8} />
  <TM geo={GEO.sph} c="#26305e" p={[0, -0.1, 0.08]} s={[0.2, 0.045, 0.36]} noOl />
  {lod < 2 ? <><TM geo={GEO.sph} c={OSSO} p={[0, -0.036, 0.186]} s={[0.2, 0.108, 0.17]} ol={0.75} />
    {[-0.045, 0.0, 0.05].map((x, n) => <mesh key={n} geometry={GEO.capo} material={toonM("#b9a48c")} position={[x, -0.004 - 0.018 * n, 0.252 - 0.004 * n]} rotation={[0.9, 0, 0.7 - 0.5 * n]} scale={[0.008, 0.022, 0.008]} />)}
    <TM geo={GEO.tor} c="#ffffff" p={[0, 0.045, 0.0]} r={[Math.PI / 2, 0, 0]} s={[0.18, 0.18, 0.28]} ol={0.7} /><TM geo={GEO.sphM} c="#e8ecf8" p={[0, 0.07, 0.062]} r={[-0.5, 0, 0]} s={[0.1, 0.12, 0.035]} ol={0.7} />
    <mesh geometry={GEO.sphL} material={toonM(VERDE)} position={[0, 0.05, -0.098]} scale={[0.05, 0.06, 0.02]} />
    {[0, 1, 2].map((n) => <mesh key={n} geometry={GEO.capo} material={toonM(LAR)} position={[0, 0.069 - n * 0.013, 0.084 + n * 0.036]} rotation={[0.35, 0, Math.PI / 2 + (n % 2 ? 0.24 : -0.24)]} scale={[0.022, 0.056, 0.022]} />)}
    {i ? /* o direito: laço frouxo, uma ponta arrastando no chão */ <group position={[0.012, 0.078, 0.118]} rotation={[0.5, 0.3, 0]} scale={1.25}>{[-1, 1].map((q) => <TM key={q} geo={GEO.torF} c={LAR} p={[q * 0.062, -0.002, 0.01]} r={[1.35, 0, q * 0.7]} s={[0.1, 0.05, 0.18]} ol={0.4} />)}<TM geo={GEO.capo} c={LAR} p={[0.098, -0.07, 0.03]} r={[0.3, 0, 0.5]} s={[0.015, 0.085, 0.015]} ol={0.4} /><TM geo={GEO.capo} c={LAR} p={[-0.05, -0.012, 0.06]} r={[1.25, 0, 0.5]} s={[0.015, 0.05, 0.015]} ol={0.4} /><TM geo={GEO.sphL} c={LAR} s={[0.03, 0.022, 0.03]} ol={0.4} /></group>
      : [0, 1].map((n) => <group key={n} position={[0, 0.076 + 0.022 * n, 0.114 - 0.01 * n]} rotation={[0.5, n * 0.5, 0]} scale={1.2}>{[-1, 1].map((q) => <React.Fragment key={q}><TM geo={GEO.torF} c={LAR} p={[q * 0.052, 0.006, 0]} r={[1.25, 0, q * 0.35]} s={[0.088, 0.056, 0.2]} ol={0.45} /><TM geo={GEO.capo} c={LAR} p={[q * 0.038, -0.008, 0.045]} r={[1.2, 0, q * -0.7]} s={[0.016, 0.04, 0.016]} ol={0.4} /></React.Fragment>)}<TM geo={GEO.sphL} c={LAR} s={[0.034, 0.026, 0.034]} ol={0.45} /></group>)}</> : null}
</group>); };

export const CORPO: Pessoa = { roupa2: { ...MOLETOM, deBlusa: blusaM, dePerna: calcaM }, forma, perfil: 0.4, Cabelo, Extras, Gola, Mao, Pe, blusa: blusaM, manga: mangaM, punho: punhoM, perna: calcaM,
  /** o pano junta no punho e quebra no cotovelo quando ele fecha o braço */
  ruga: (u, dobra) => 1 + 0.05 * Math.sin((u - 0.72) * 60) * sm(0.7, 0.86, u) + 0.13 * dobra * Math.sin((u - 0.5) * 58) * gau(u - 0.5, 0.11) + 0.03 * sm(0.7, 0.95, u) };
/** o que muda na ficha do boneco: nada no rosto nem nas medidas */
export const NOVO: Partial<Def> = {};
void varia; void CLARO; void Bola;
