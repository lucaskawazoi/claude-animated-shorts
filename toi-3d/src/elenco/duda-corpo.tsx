// O CORPO DA DUDA · o que é só dela: a cabeça (queixo fino, bochecha, nariz arrebitado, orelha com o canudo mordido atrás), o cabelo em mechas, a gola alta em que ela se esconde,
// o tricô que ela mesma remenda, a estrela com a ponta descosturada, a mão de unha amarela lascada (e a nota musical a caneta), o jeans gasto e o cano alto amarelo com sete tracinhos na sola (as sete notas da Lia).
import React from "react";
import * as THREE from "three";
import { G, ell } from "../paint";
import { V3, cl, mix, rnd, sm } from "../v4/num";
import { Def, Hand, Pessoa, Pose } from "../v4/atuar";
import { Mecha } from "../v4/ator";
import { canela, feltroM, gau, jeansM, tecido, trico, varia, DOBRA_ORELHA, C_ORELHA } from "./panos";
import { GEO, INK, TM, desenho, toonM } from "../v4/malha";
import { DUDA as ROUPA_DUDA } from "../pecas/roupa/duda";
import { peitoAntigo } from "../pecas/roupa/costura";

const LA = "#e2352f", LA_E = "#8f1a20", LA_C = "#ff6a58", AMAR = "#ffc93a", AMAR_E = "#d9961a", OSSO = "#fff3dc";
const F2 = (rel: boolean) => (g: G) => { g.fillStyle = rel ? "#303030" : LA_E; g.fillRect(-1, -0.5, 2, 1); // o corpo da blusa
  const remendo = (x: number, y: number) => ((x + 0.36) / 0.15) ** 2 + ((y - 0.2) / 0.1) ** 2 < 1 + 0.25 * Math.sin(x * 40) ; // outra lã, de outro novelo
  trico(g, 2, 1, 0.05, 0.043, (x, y, j) => varia(remendo(x, y) ? "#ff8a5c" : y > 0.27 && y < 0.312 ? AMAR : LA, j), rel, -0.5, 0.38);
  canela(g, 2, 0.385, 0.5, 74, "#c62a2a", "#7a151b", rel);
  if (!rel) { g.strokeStyle = "rgba(70,6,20,0.35)"; g.lineWidth = 0.02; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 0.44, -0.3); g.quadraticCurveTo(s * 0.33, -0.16, s * 0.36, 0.0); g.stroke(); } } };
const blusaM = () => tecido("blusa", 2, 1, 1000, F2(false), F2(true), 2.2);
const FM = (rel: boolean, ponta?: boolean) => (g: G) => { g.fillStyle = rel ? "#303030" : LA_E; g.fillRect(-0.5, -0.5, 1, 1); trico(g, 1, 1, 0.1, 0.05, (_x, _y, j) => varia(LA, j), rel);
  if (ponta) return;
  // cotoveleira de feltro amarelo, costurada à mão (x = 0 é atrás do braço)
  g.save(); g.translate(0.0, 0.02); g.rotate(0.1); g.beginPath(); ell(g, 0, 0, 0.2, 0.13); g.fillStyle = rel ? "#b0b0b0" : AMAR; g.fill(); if (!rel) { g.lineWidth = 0.012; g.strokeStyle = INK; g.stroke(); g.fillStyle = "rgba(255,255,255,0.25)"; g.beginPath(); ell(g, 0.02, 0.01, 0.1, 0.06); g.fill(); g.strokeStyle = OSSO; g.lineWidth = 0.013; for (let i = 0; i < 15; i++) { const a = (i / 15) * 6.283, c = Math.cos(a), s = Math.sin(a), k = 0.02 + 0.01 * rnd(i); g.beginPath(); g.moveTo(c * (0.2 - k), s * (0.13 - k)); g.lineTo(c * (0.2 + k * 0.7), s * (0.13 + k * 0.7)); g.stroke(); } } g.restore(); };
const mangaM = (ponta?: boolean) => tecido(ponta ? "manga-ponta" : "manga", 1, 1, 900, FM(false, ponta), FM(true, ponta), 1.8);
const punhoM = () => tecido("punho", 1, 0.25, 900, (g) => { canela(g, 1, -0.125, 0.125, 20, "#c62a2a", "#7a151b", false); g.fillStyle = AMAR; g.fillRect(-0.5, -0.125, 1, 0.05); g.strokeStyle = "rgba(120,60,0,0.4)"; g.lineWidth = 0.008; for (let x = -0.5; x < 0.5; x += 0.05) { g.beginPath(); g.moveTo(x, -0.125); g.lineTo(x, -0.075); g.stroke(); } }, (g) => canela(g, 1, -0.125, 0.125, 20, "", "", true), 1.6);
const golaM = () => tecido("gola", 2, 0.5, 700, (g) => canela(g, 2, -0.25, 0.25, 40, "#d23230", "#7a151b", false), (g) => canela(g, 2, -0.25, 0.25, 40, "", "", true), 1.6);

// ---------------- a estrela que ela costurou: presa por quatro pontas; a quinta soltou e bate ao vento ----------------
const estrela = (r0: number, r1: number, e: number, off = 0) => { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + (i / 10) * Math.PI * 2, r = (i % 2 ? r1 : r0) + off; i ? s.lineTo(Math.cos(a) * r, Math.sin(a) * r) : s.moveTo(Math.cos(a) * r, Math.sin(a) * r); } const g = new THREE.ExtrudeGeometry(s, { depth: e, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.006, bevelSegments: 2, curveSegments: 6 }); return g; };
const divide = (g: THREE.BufferGeometry, n: number) => { let q = g.index ? g.toNonIndexed() : g; for (let k = 0; k < n; k++) { const p = q.attributes.position, out: number[] = []; const V = (i: number) => new THREE.Vector3().fromBufferAttribute(p, i); for (let i = 0; i < p.count; i += 3) { const a = V(i), b = V(i + 1), c = V(i + 2), ab = a.clone().lerp(b, 0.5), bc = b.clone().lerp(c, 0.5), ca = c.clone().lerp(a, 0.5); for (const v of [a, ab, ca, ab, b, bc, ca, bc, c, ab, bc, ca]) out.push(v.x, v.y, v.z); } q = new THREE.BufferGeometry(); q.setAttribute("position", new THREE.Float32BufferAttribute(out, 3)); } const uv = new Float32Array(q.attributes.position.count * 2); for (let i = 0; i < q.attributes.position.count; i++) { uv[i * 2] = q.attributes.position.getX(i) * 2 + 0.5; uv[i * 2 + 1] = q.attributes.position.getY(i) * 2 + 0.5; } q.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); q.computeVertexNormals(); return q; };
const EST = divide(estrela(0.19, 0.092, 0.018), 2), ESTO = divide(estrela(0.19, 0.092, 0.012, 0.017), 2), PRETO = new THREE.MeshBasicMaterial({ color: INK });
const Estrela: React.FC<{ solta: number; R: number }> = ({ solta, R }) => { const [a, b] = React.useMemo(() => [EST.clone(), ESTO.clone()], []);
  for (const [g, o] of [[a, EST], [b, ESTO]] as const) { const P = g.attributes.position as THREE.BufferAttribute, Q = o.attributes.position as THREE.BufferAttribute; for (let i = 0; i < P.count; i++) { const x = Q.getX(i), y = Q.getY(i), u = cl((x * 0.951 + y * 0.309 - 0.085) / 0.12), c = u * u * (0.075 + 0.05 * solta), th = x / R; P.setXYZ(i, Math.sin(th) * (R + Q.getZ(i)) - c * 0.3, y, Math.cos(th) * (R + Q.getZ(i)) - R + c); } P.needsUpdate = true; g.computeVertexNormals(); }
  return <group rotation={[0, 0, -0.24]}><mesh geometry={b} material={PRETO} position={[0, 0, -0.012]} /><mesh geometry={a} material={feltroM(AMAR, AMAR_E)} castShadow />{Array.from({ length: 15 }, (_, i) => { const e = (i * 10) / 15, k = Math.floor(e), f = e - k, V = (q: number) => { const an = Math.PI / 2 + (q / 10) * Math.PI * 2, r = q % 2 ? 0.092 : 0.19; return [Math.cos(an) * r, Math.sin(an) * r]; }, A = V(k), B = V(k + 1), x = (A[0] + (B[0] - A[0]) * f) * 0.93, y = (A[1] + (B[1] - A[1]) * f) * 0.93, n = Math.atan2(y, x) + 0.6 * (rnd(i) - 0.5); if (x * 0.951 + y * 0.309 > 0.1) return null; const th = x / R; return <mesh key={i} geometry={GEO.capo} material={toonM(OSSO)} position={[Math.sin(th) * (R + 0.026), y, Math.cos(th) * (R + 0.026) - R]} rotation={[0, th, n + Math.PI / 2]} scale={[0.011, 0.018 + 0.008 * rnd(i * 5), 0.011]} />; })}</group>; };

// ---------------- cabeça ----------------
/** ponto da pele: queixo fino, bochecha que sobe no sorriso, cova dos olhos, mandíbula que desce quando a boca abre */
const forma: Pessoa["forma"] = (x, y, z, p, o) => { const t = cl(-y), az = Math.atan2(x, z), el = Math.asin(cl(y, -1, 1)), ri = cl(p.mc * 0.8 + 0.25 * p.mo), abre = cl(p.mo) * 0.075;
  const bo = 0.03 * (1 + 1.5 * ri) * (gau(az - 0.74, 0.3) + gau(az + 0.74, 0.3)) * gau(el + 0.36 - 0.12 * ri, 0.2), cova = 0.02 * (gau(az - 0.33, 0.2) + gau(az + 0.33, 0.2)) * gau(el - 0.06, 0.15), qx = 0.03 * gau(az, 0.36) * gau(el + 1.0, 0.24), testa = 0.012 * gau(az, 0.7) * gau(el - 0.6, 0.3), r = 1 + 2 * (bo - cova + qx + testa);
  o[0] = x * 0.5 * r * (1.03 - 0.14 * t ** 1.5); o[1] = y * 0.5 * r * (1 + 0.03 * t) - abre * sm(0.1, 0.75, t) * cl(z + 0.4); o[2] = z * 0.5 * r * (0.98 - 0.07 * t); };
const RAIZ = "#c4821c", MEIO = "#f8bf38", PONTA = "#ffdc6a";
const jubaM = (k: string, a = RAIZ, b = MEIO, c = PONTA) => tecido(`juba-${k}`, 2, 1, 420, (g) => { const gr = g.createLinearGradient(0, 0.5, 0, -0.5); gr.addColorStop(0, a); gr.addColorStop(0.3, b); gr.addColorStop(0.7, b); gr.addColorStop(1, c); g.fillStyle = gr; g.fillRect(-1, -0.5, 2, 1); g.lineCap = "round";
  for (let i = 0; i < 40; i++) { const x = -1 + (i / 40) * 2 + 0.02 * rnd(i), k = rnd(i * 3), y0 = 0.5 - 0.6 * rnd(i * 5), L = 0.3 + 0.5 * rnd(i * 7); g.strokeStyle = k > 0.6 ? "rgba(255,240,170,0.5)" : `rgba(120,58,10,${0.12 + 0.16 * rnd(i * 9)})`; g.lineWidth = 0.007 + 0.013 * rnd(i * 11); g.beginPath(); g.moveTo(x, y0); g.quadraticCurveTo(x + 0.04 * (rnd(i * 13) - 0.5), y0 - L * 0.5, x + 0.02, y0 - L); g.stroke(); }
  g.fillStyle = "rgba(255,244,180,0.62)"; g.beginPath(); const n = 18; for (let i = 0; i <= n; i++) g.lineTo(-1 + (2 * i) / n, 0.055 + 0.02 * rnd(i)); for (let i = n; i >= 0; i--) g.lineTo(-1 + (2 * i) / n, 0.012 - (i % 2 ? 0.075 : 0) * (0.4 + 0.8 * rnd(i * 3))); g.closePath(); g.fill(); }, (g) => { g.fillStyle = "#808080"; g.fillRect(-1, -0.5, 2, 1); for (let i = 0; i < 120; i++) { const x = -1 + (i / 120) * 2, b = Math.round(50 + 190 * rnd(i)); g.strokeStyle = `rgb(${b},${b},${b})`; g.lineWidth = 0.02; g.beginPath(); g.moveTo(x, 0.5); g.lineTo(x + 0.02, -0.5); g.stroke(); } }, 0.7);
const COCO: [number, number] = [-0.42, 1.18], capG = new THREE.SphereGeometry(0.512, 64, 40, 0, Math.PI * 2, 0, 1.62);
const Cabelo: NonNullable<Pessoa["Cabelo"]> = ({ sx, sz, tu, lod }) => { const L = (k: string, b: [number, number], w: number, o: any = {}, a: [number, number] = COCO) => <Mecha key={k} a={a} b={b} w={w} c={MEIO} d={PONTA} th={0.075} r={0.52} alto={0.05} bal={[sx * 0.2, 0, sz * 0.15]} mat={jubaM(`${Math.abs(Math.round(b[0] * 10)) % 3}`)} {...o} />, B: V3 = [sx * 0.34, 0.05 * tu, sz * 0.2 + 0.06 * tu], V = cl(tu, -0.3, 1.1);
  return (<><mesh geometry={capG} material={jubaM("raiz", "#c98a1e", "#d99a26", "#c98a1e")} rotation={[-0.8, 0, 0]} castShadow />
    {/* nuca curta, virada para fora, em duas camadas */}
    {([[1.7, -0.62], [2.05, -0.74], [2.4, -0.66], [2.75, -0.8], [3.1, -0.7], [-2.85, -0.82], [-2.5, -0.68], [-2.16, -0.7]] as const).map(([az, el], i) => L(`b${i}`, [az, el], 0.27, { alto: 0.06 + 0.04 * (i % 2), r: 0.527, th: 0.07 }))}
    {([[1.55, -0.2], [2.0, -0.34], [2.5, -0.22], [2.98, -0.36], [-2.75, -0.24], [-2.3, -0.3]] as const).map(([az, el], i) => L(`c${i}`, [az, el], 0.36, { alto: 0.09, r: 0.55, th: 0.085 }))}
    {/* do lado do canudo o cabelo passa por trás da orelha */}
    {L("o0", [-1.96, -0.44], 0.22, { alto: 0.05, r: 0.53 })}{L("o1", [-1.72, 0.24], 0.3, { alto: 0.02, r: 0.535 })}{L("o2", [-1.24, 0.24], 0.24, { alto: 0.03, r: 0.54 })}{lod < 2 ? L("o3", [-1.14, -0.24], 0.055, { th: 0.025, alto: 0.05, r: 0.515, ol: 0.6 }, [-1.3, 0.5]) : null}
    {/* do outro lado ele cai na frente da orelha */}
    {L("d0", [1.18, -0.5], 0.3, { alto: 0.06, r: 0.525, bal: [sx * 0.3, 0, sz * 0.22] })}
    {/* franja curta do lado do olho que ela mostra */}
    {L("f4", [-0.86, 0.3], 0.24, { r: 0.54 })}{L("f5", [-0.5, 0.42], 0.2, { r: 0.545 })}
    {/* a mecha: três ondas que caem em cima do outro olho */}
    {L("g0", [1.04, -0.14 + 0.5 * V], 0.34, { th: 0.09, r: 0.545, alto: 0.05 + 0.1 * V, bal: B })}{L("g1", [0.78 + 0.1 * V, -0.18 + 0.85 * V], 0.28, { th: 0.1, r: 0.56, alto: 0.07 + 0.3 * V, bal: B })}{L("g2", [0.4 + 0.1 * V, 0.17 + 0.35 * V], 0.2, { th: 0.09, r: 0.565, alto: 0.05 + 0.2 * V, bal: B })}
    {lod < 2 ? <>{L("h0", [-1.5, 0.95], 0.08, { th: 0.03, r: 0.56, alto: 0.17, bal: [sx * 0.6, 0, sz * 0.5], ol: 0.7 })}{L("h1", [2.6, 0.85], 0.07, { th: 0.028, r: 0.56, alto: 0.14, bal: [sx * 0.6, 0, sz * 0.5], ol: 0.7 })}{L("h2", [0.58 + 0.15 * V, -0.32 + 1.1 * V], 0.05, { th: 0.022, r: 0.575, alto: 0.08 + 0.4 * V, bal: [sx * 0.7, 0, 0.04 + 0.3 * sz], ol: 0.55 })}</> : null}</>); };
const canudoT = desenho("canudo-duda", 0.4, 1, 260, (g) => { g.fillStyle = "#ffffff"; g.fillRect(-0.2, -0.5, 0.4, 1); g.strokeStyle = "#38b45a"; g.lineWidth = 0.07; for (let i = -4; i < 8; i++) { g.beginPath(); g.moveTo(-0.24, i * 0.16 - 0.5); g.lineTo(0.24, i * 0.16 - 0.34); g.stroke(); } });
/** nariz arrebitado, orelha e o canudo mordido que ela guarda atrás dela */
const Extras: NonNullable<Pessoa["Extras"]> = ({ p, lod, sx, az }) => { const ri = cl(p.mc * 0.8), lado = sm(0.75, 1.15, Math.abs(az)) * sm(2.2, 1.9, Math.abs(az)); return (<><TM geo={GEO.sphM} c="#ffffff" mk="skin" p={[0, -0.115 + 0.008 * ri, 0.436]} s={[0.1 + 0.014 * ri, 0.085, 0.205]} r={[-0.28, 0, 0]} ol={0.85} noOl={lado < 0.05} />
  <group position={[-0.512, -0.06, -0.01]} rotation={[0.05, -0.36, -0.12]}><TM geo={GEO.sphM} c="#ffffff" mk="skin" s={[0.07, 0.2, 0.145]} ol={0.85} />{lod < 2 ? <mesh geometry={DOBRA_ORELHA} material={toonM("#b3a2d6")} position={[-0.034, 0.008, 0.004]} rotation={C_ORELHA} scale={[0.075, 0.11, 0.12]} /> : null}</group>
  {lod < 2 ? <group position={[-0.545, 0.075, 0.0]} rotation={[1.18 + 0.1 * sx, 0.1, 0.02]}><TM geo={GEO.cyl} c="#ffffff" mat={toonM("#ffffff", "body", canudoT)} s={[0.036, 0.42, 0.036]} ol={0.55} /><group position={[0, 0.235, -0.006]} rotation={[0.5, 0, 0]}><TM geo={GEO.sphL} c="#e9f7ea" s={[0.058, 0.075, 0.016]} ol={0.5} />{[-0.012, 0.014].map((y) => <mesh key={y} geometry={GEO.capo} material={toonM("#7aa886")} position={[0, y, 0.007]} rotation={[0, 0, Math.PI / 2 + y * 9]} scale={[0.007, 0.022, 0.006]} />)}</group></group> : null}</>); };

// ---------------- gola alta: quando ela encolhe os ombros, o queixo some dentro ----------------
const golaG = (() => { const P: [number, number][] = [[0.345, -0.085], [0.335, -0.02], [0.305, 0.04], [0.285, 0.085], [0.3, 0.12], [0.292, 0.146], [0.262, 0.14], [0.245, 0.08], [0.24, 0.0]], n = 96, pos: number[] = [], uv: number[] = [], idx: number[] = []; P.forEach(([r, y], i) => { for (let j = 0; j <= n; j++) { const a = (j / n) * Math.PI * 2, q = r + 0.006 * Math.cos(a * 24); pos.push(Math.sin(a) * q, y + 0.012 * Math.sin(a * 2 + 0.8) * (i > 2 && i < 7 ? 1 : 0), Math.cos(a) * q * 0.94); uv.push(j / n, i / (P.length - 1)); if (i && j < n) { const b = i * (n + 1) + j, c = b - n - 1; idx.push(c, c + 1, b, b, c + 1, b + 1); } } }); const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g; })();
const Gola: NonNullable<Pessoa["Gola"]> = ({ p }) => <TM geo={golaG} c={LA} mat={golaM()} s={[1, 1 + 0.35 * cl(p.sh), 1]} />;
/** no peito: a estrela e um fio puxado */
const Peito: NonNullable<Pessoa["Peito"]> = ({ sx, sz, t, r }) => <group position={[0.015, -0.03, r + 0.004]}><Estrela solta={cl(0.5 + 2.2 * Math.abs(sx) + 1.5 * Math.abs(sz) + 0.2 * Math.sin(t * 3.1), 0, 2.4)} R={r * 1.15} /></group>;

// ---------------- mão: dedo fino, unha amarela lascada, uma nota musical a caneta nas costas da esquerda ----------------
const DF = new THREE.CapsuleGeometry(0.0265, 0.086, 6, 14), DL = new THREE.CapsuleGeometry(0.0265, 0.13, 6, 14);
const notaT = desenho("nota-caneta", 0.5, 0.5, 300, (g) => { g.strokeStyle = g.fillStyle = "#3b4fd0"; g.lineWidth = 0.03; g.beginPath(); ell(g, -0.07, 0.11, 0.065, 0.048, -0.4); g.fill(); g.beginPath(); g.moveTo(-0.01, 0.1); g.lineTo(0.02, -0.15); g.quadraticCurveTo(0.12, -0.12, 0.1, -0.0); g.stroke(); });
const Unha: React.FC<{ y: number; i: number }> = ({ y, i }) => <mesh geometry={GEO.sphL} material={toonM(i === 1 ? "#ffd95c" : AMAR)} position={[0, y, 0.02]} scale={[0.036, i === 1 ? 0.034 : 0.046, 0.022]} />;
const Mao: NonNullable<Pessoa["Mao"]> = ({ h, s, k = 1, lod }) => { if (lod > 1) return <TM geo={GEO.sphL} c="#ffffff" mk="skin" p={[0, 0.075, 0]} s={[0.15 * k, 0.21 * k, 0.13 * k]} />;
  const fist = h === "punho" || h === "aponta" || h === "joia" || h === "pinca", ab = h === "aberta";
  const dedo = (i: number) => { const x = (i - 1) * 0.049, est = h === "aponta" && i === (s > 0 ? 0 : 2); if (fist && !est) return <group key={i} position={[x, 0.128, -0.022]}><TM geo={GEO.sphL} c="#ffffff" mk="skin" s={[0.06, 0.085, 0.09]} ol={0.75} /></group>; const g = est ? DL : DF, sp = ab ? 0.27 : 0.08, b = est || ab ? -0.06 : -0.46; return <group key={i} position={[x * 1.1 + (i - 1) * sp * 0.05, 0.178 + (i === 1 ? 0.014 : 0) + (est ? 0.03 : 0), b * 0.06]} rotation={[b, 0, -(i - 1) * sp]}><TM geo={g} c="#ffffff" mk="skin" ol={0.8} /><Unha y={est ? 0.074 : 0.052} i={i} /></group>; };
  const th: { p: V3; r: V3 } = h === "joia" ? { p: [-s * 0.07, 0.09, 0.115], r: [Math.PI / 2, 0, 0] } : fist ? { p: [-s * 0.04, 0.085, -0.07], r: [0, 0, s * 1.25] } : ab ? { p: [-s * 0.112, 0.08, 0], r: [0, 0, s * 0.95] } : { p: [-s * 0.086, 0.095, -0.02], r: [-0.2, 0, s * 0.5] };
  return (<group scale={k}><TM geo={GEO.sphM} c="#ffffff" mk="skin" p={[0, 0.065, 0]} s={fist ? [0.165, 0.18, 0.155] : [0.155, 0.185, 0.115]} />{[0, 1, 2].map(dedo)}<group position={th.p} rotation={th.r}><TM geo={h === "joia" ? DL : DF} c="#ffffff" mk="skin" ol={0.8} /><Unha y={h === "joia" ? 0.074 : 0.052} i={0} /></group>
    {s < 0 ? <mesh position={[0, 0.075, fist ? 0.079 : 0.0595]} material={toonM("#ffffff", "skin", notaT, { op: 0.999 })} renderOrder={4}><planeGeometry args={[0.1, 0.1]} /></mesh> : null}</group>); };

// ---------------- cano alto amarelo, biqueira de borracha, cadarço vermelho ----------------
const lonaM = () => tecido("lona", 1, 1, 500, (g) => { g.fillStyle = AMAR; g.fillRect(-0.5, -0.5, 1, 1); g.lineWidth = 0.006; for (let k = -0.5; k < 0.5; k += 0.02) { g.strokeStyle = "rgba(150,90,0,0.22)"; g.beginPath(); g.moveTo(-0.5, k); g.lineTo(0.5, k); g.moveTo(k, -0.5); g.lineTo(k, 0.5); g.stroke(); } for (let i = 0; i < 7; i++) { g.fillStyle = "rgba(140,96,40,0.2)"; g.beginPath(); ell(g, rnd(i) - 0.5, rnd(i * 5) - 0.5, 0.05 + 0.05 * rnd(i * 3), 0.02); g.fill(); } }, (g) => { g.fillStyle = "#606060"; g.fillRect(-0.5, -0.5, 1, 1); for (let a = 0; a < 50; a++) for (let b = 0; b < 50; b++) { g.fillStyle = (a + b) % 2 ? "#e0e0e0" : "#404040"; g.fillRect(-0.5 + a * 0.02, -0.5 + b * 0.02, 0.016, 0.016); } }, 0.5);
const solaT = desenho("sola-duda", 2, 1, 512, (g) => { g.fillStyle = OSSO; g.fillRect(-1, -0.5, 2, 1); g.fillStyle = "#e2352f"; g.fillRect(-1, -0.075, 2, 0.05); g.fillStyle = "rgba(120,96,80,0.4)"; for (let i = 0; i < 24; i++) { g.beginPath(); ell(g, -1 + 2 * rnd(i), 0.06 + 0.12 * rnd(i * 3), 0.03 + 0.04 * rnd(i * 5), 0.012); g.fill(); } g.strokeStyle = "#3b4fd0"; g.lineWidth = 0.014; for (let i = 0; i < 7; i++) for (const x0 of [0.12, -0.38]) { g.beginPath(); g.moveTo(x0 + i * 0.034, 0.02 - 0.02 * (i % 2)); g.lineTo(x0 + i * 0.034 + 0.008, 0.12 - 0.03 * rnd(i)); g.stroke(); } });
const Pe: NonNullable<Pessoa["Pe"]> = ({ d, lod, i }) => { const k = d.lR / 0.078; return (<group scale={k}>
  <TM geo={GEO.sph} c={OSSO} mat={toonM("#ffffff", "body", solaT)} p={[0, -0.066, 0.082]} s={[0.2, 0.1, 0.385]} />
  <TM geo={GEO.sph} c={AMAR} mat={lod > 1 ? undefined : lonaM()} p={[0, -0.012, 0.07]} s={[0.178, 0.16, 0.345]} />
  <TM geo={GEO.sph} c={OSSO} p={[0, -0.036, 0.19]} s={[0.176, 0.104, 0.166]} ol={0.8} />
  <TM geo={GEO.cyl} c={AMAR} mat={lod > 1 ? undefined : lonaM()} p={[0, 0.062, -0.012]} r={[-0.05, 0, 0]} s={[0.176, 0.15, 0.19]} />
  {lod < 2 ? <><TM geo={GEO.tor} c={AMAR_E} p={[0, 0.137, -0.016]} r={[Math.PI / 2 - 0.05, 0, 0]} s={[0.17, 0.182, 0.2]} ol={0.7} /><TM geo={GEO.sphM} c={OSSO} p={[0, 0.115, 0.082]} r={[-0.35, 0, 0]} s={[0.1, 0.15, 0.035]} ol={0.7} />
    {[0, 1, 2, 3].map((n) => <mesh key={n} geometry={GEO.capo} material={toonM("#e2352f")} position={[0, 0.03 + n * 0.029, 0.118 - n * 0.013 - (n ? 0 : -0.012)]} rotation={[0, 0, Math.PI / 2 + (n % 2 ? 0.28 : -0.28)]} scale={[0.017, 0.047, 0.017]} />)}
    {[-1, 1].map((q) => <TM key={q} geo={GEO.torF} c="#e2352f" p={[q * 0.045, 0.128, 0.09]} r={[0.9, 0, q * 0.5]} s={[0.075, 0.045, 0.18]} ol={0.35} />)}{i ? <TM geo={GEO.capo} c="#e2352f" p={[0.095, 0.03, 0.1]} r={[0.5, 0, 0.25]} s={[0.013, 0.09, 0.013]} ol={0.3} /> : null}</> : null}
</group>); };
/** a barra dobrada do jeans: pano do avesso, mais claro */
const Barra: NonNullable<Pessoa["Barra"]> = ({ r }) => <><TM geo={GEO.cyl} c="#b9cdf2" s={[r * 2.62, 0.075, r * 2.62]} /><mesh geometry={GEO.cyl} material={toonM("#ffab4a")} position={[0, -0.022, 0]} scale={[r * 2.64, 0.007, r * 2.64]} /></>;

export const CORPO_DUDA: Pessoa = { roupa2: { ...ROUPA_DUDA, deBlusa: blusaM, dePerna: jeansM }, forma, Cabelo, Extras, Gola, Peito: peitoAntigo(Peito), Mao, Pe, Barra, perfil: 0.42, blusa: blusaM, manga: mangaM, punho: punhoM, perna: jeansM,
  prof: [0.425, 0.478, 0.482, 0.468, 0.448, 0.428, 0.408, 0.384, 0.352, 0.314, 0.268, 0.205, 0.13],
  /** manga: sanfona no punho (ela é comprida demais) e dobra no cotovelo que aparece quando ele fecha */
  ruga: (u, dobra) => 1 + 0.15 * Math.sin((u - 0.6) * 74) * sm(0.6, 0.74, u) + 0.16 * dobra * Math.sin((u - 0.5) * 62) * gau(u - 0.5, 0.1) + 0.06 * sm(0.55, 0.95, u) };
void mix;
export type { Def, Hand, Pose };
