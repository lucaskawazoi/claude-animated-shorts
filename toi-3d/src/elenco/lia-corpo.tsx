// O CORPO DA LIA · 8 anos, a menor e a mais valente. Tudo nela ela fez sozinha: a risca torta, a franja cortada com tesoura sem ponta, uma chiquinha em cada altura, o velcro que não pegou.
// Blusão de pelúcia de ovelha (rosa, com as duas faixas brancas de sempre), calça de veludo cotelê com joelho de quem ajoelha para catar pedra, uma perna dentro da meia e a outra arrastando no chão.
// Segredos: o pato é um BOLSO, e a pedra do dia espia por trás da asa, com o raio do irmão desenhado; o pato tem o mesmo curativo que os dois; a asa foi costurada com a linha laranja do rasgo dele;
// a pulseira tem sete contas, seis juntas e uma afastada, da cor dele (a última nota); a luzinha de um tênis queimou, de tanto ela bater o pé.
import React from "react";
import { arte2 } from "../pecas/arte";
import * as THREE from "three";
import { G, ell } from "../paint";
import { V3, cl, kf, mix, rnd, sm } from "../v4/num";
import type { Def, Pessoa } from "../v4/atuar";
import { LIA as BASE } from "../v4/elenco";
import { Raio } from "../v4/ator";
import { canela, gau, tecido, varia } from "./panos";
import { GEO, INK, TM, Traco, Tubo, inkM, toonM, useTubo } from "../v4/malha";
import { LIA_ROUPA, coxaLia, golaLia, patoDe } from "../pecas/roupa/lia";

const ROSA = "#ff7fae", ROSA_E = "#d9558a", ROSA_P = "#e0568a", LEITE = "#fff3f7", AMAR = "#ffd23f", AMAR_E = "#d99a16", CREME = "#fff6d8", ROXO = "#6a5bd8", ROXO_E = "#42369c", LARANJA = "#f5892a", AGUA = "#17a38f", PEDRA = "#aeb2d0";
const HK = 1.06, EY = 0.068, RY = 0.122;

// ---------------- pelúcia de ovelha: caracóis de lã, cada um para um lado (nada de fileira: fileira é tricô) ----------------
const ovelha = (g: G, W: number, H: number, dx: number, dy: number, cor: (x: number, y: number, i: number) => string, rel: boolean, y0 = -H / 2, y1 = H / 2) => {
  const nx = Math.round(W / (dx * 0.8)), sx = W / nx, sy = dy * 0.68, L: [number, number, number][] = []; let n = 0;
  for (let y = y0 - sy, r = 0; y < y1 + sy; y += sy, r++) for (let c = 0; c < nx; c++) { const i = n++; L.push([-W / 2 + (c + 0.5 * (r % 2) + 0.42 * (rnd(i * 3 + 1) - 0.5)) * sx, y + 0.4 * (rnd(i * 7 + 2) - 0.5) * sy, i]); }
  L.sort((a, b) => rnd(a[2] * 13) - rnd(b[2] * 13)); g.lineCap = "round";
  for (const [x0, y, i] of L) for (const x of x0 < -W / 2 + dx ? [x0, x0 + W] : x0 > W / 2 - dx ? [x0, x0 - W] : [x0]) { const k = 0.52 + 0.12 * rnd(i * 5), a = rnd(i * 11) * 6.28; g.save(); g.translate(x, y); g.scale(dx, dy); g.rotate(a);
    const tufo = () => { g.beginPath(); for (let q = 0; q <= 20; q++) { const an = (q / 20) * 6.2832, ra = k * (1.02 + 0.17 * Math.sin(an * 5 + i)); g.lineTo(Math.cos(an) * ra, Math.sin(an) * ra); } g.closePath(); g.fill(); };
    if (rel) { const r = g.createRadialGradient(0, 0, 0, 0, 0, k * 1.15); r.addColorStop(0, "#e8e8e8"); r.addColorStop(0.6, "#b4b4b4"); r.addColorStop(1, "#404040"); g.fillStyle = r; tufo(); }
    else { const q = cor(x0, y, i) === LEITE, r = g.createRadialGradient(0, 0, 0, 0, 0, k * 1.15); r.addColorStop(0, q ? "#ffffff" : "#ff92bb"); r.addColorStop(0.55, cor(x0, y, i)); r.addColorStop(1, q ? "#f3d3e0" : "#ec6699"); g.fillStyle = r; tufo(); }
    // cachinhos: dois escuros e um claro, cada um para um lado
    for (let q = 0; q < 3; q++) { const an = rnd(i * 23 + q) * 6.28, px = 0.26 * Math.cos(an * 3), py = 0.26 * Math.sin(an * 3), ra = 0.12 + 0.13 * rnd(i * 29 + q); g.strokeStyle = rel ? (q < 2 ? "#303030" : "#ffffff") : q < 2 ? `rgba(158,26,92,${cor(x0, y, i) === LEITE ? 0.17 : 0.3})` : "rgba(255,240,247,0.6)"; g.lineWidth = 0.075; g.beginPath(); g.arc(px, py, ra, an, an + 2.6 + 1.3 * rnd(i * 31 + q)); g.stroke(); }
    g.restore(); } };
const la = (j: number) => varia(ROSA, j, 0.045);
const FB = (rel: boolean) => (g: G) => { g.fillStyle = rel ? "#303030" : ROSA_E; g.fillRect(-1, -0.5, 2, 1);
  ovelha(g, 2, 0.94, 0.075, 0.098, (x, y, j) => { const o = 0.012 * Math.sin(x * 9.4); return (y > -0.215 + o && y < -0.105 + o) || (y > 0.205 - o && y < 0.31 - o) ? LEITE : la(j); }, rel, -0.5, 0.4);
  canela(g, 2, 0.4, 0.5, 46, ROSA_P, "#96285c", rel); };
const blusaM = () => tecido("lia-blusa", 2, 1, 1000, FB(false), FB(true), 2.4);
const FMa = (rel: boolean) => (g: G) => { g.fillStyle = rel ? "#303030" : ROSA_E; g.fillRect(-0.5, -0.5, 1, 1); ovelha(g, 1, 1, 0.128, 0.105, (_x, _y, j) => la(j), rel); };
const mangaM = () => tecido("lia-manga", 1, 1, 900, FMa(false), FMa(true), 2.2);
const punhoM = () => tecido("lia-punho", 1, 0.2, 700, (g) => canela(g, 1, -0.1, 0.1, 15, ROSA_P, "#96285c", false), (g) => canela(g, 1, -0.1, 0.1, 15, "", "", true), 1.8);
const golaM = () => tecido("lia-gola", 2.3, 0.44, 800, (g) => { g.fillStyle = ROSA_E; g.fillRect(-1.2, -0.3, 2.4, 0.6); ovelha(g, 2.3, 0.44, 0.066, 0.062, (_x, _y, j) => la(j), false); }, (g) => { g.fillStyle = "#303030"; g.fillRect(-1.2, -0.3, 2.4, 0.6); ovelha(g, 2.3, 0.44, 0.066, 0.062, () => "", true); }, 2.4);

/** a primeira e a última coluna são a mesma: sem isto a emenda vira um risco preto */
const emenda = (g: THREE.BufferGeometry, linhas: number, n: number) => { const N = g.attributes.normal as THREE.BufferAttribute, v = new THREE.Vector3(), w = new THREE.Vector3(); for (let i = 0; i < linhas; i++) { const a = i * (n + 1), b = a + n; v.fromBufferAttribute(N, a).add(w.fromBufferAttribute(N, b)).normalize(); N.setXYZ(a, v.x, v.y, v.z); N.setXYZ(b, v.x, v.y, v.z); } };

/** peça com relevo + contorno tirado de uma cópia lisa: o contorno do próprio relevo vira risco preto em cada vale */
const Fofo: React.FC<{ g: THREE.BufferGeometry; liso: THREE.BufferGeometry; mat: THREE.Material; pz?: number }> = ({ g, liso, mat, pz }) => { const w = React.useContext(Traco); return <><mesh geometry={g} material={mat} castShadow /><mesh geometry={liso} material={inkM(w * 0.95, undefined, undefined, pz)} /></>; };

// ---------------- cabeça de criança pequena: testa grande, tudo que é rosto mora na metade de baixo, bochecha que empurra o olho ----------------
const forma: NonNullable<Pessoa["forma"]> = (x, y, z, p, o) => { const az = Math.atan2(x, z), el = Math.asin(cl(y, -1, 1)), t = cl(-y), ri = cl(p.mc * 0.8 + 0.25 * p.mo), abre = cl(p.mo) * 0.07;
  const testa = 0.02 * gau(az, 0.95) * gau(el - 0.6, 0.42), bo = 0.036 * (1 + 0.9 * ri) * (gau(az - 0.8, 0.33) + gau(az + 0.8, 0.33)) * gau(el + 0.56 - 0.17 * ri, 0.26), cova = 0.012 * (gau(az - 0.36, 0.2) + gau(az + 0.36, 0.2)) * gau(el + 0.13, 0.17), quei = 0.014 * gau(az, 0.22) * gau(el + 0.98, 0.17), nuca = 0.018 * gau(Math.PI - Math.abs(az), 0.8) * gau(el - 0.1, 0.45), r = 1 + 2 * (testa + bo - cova + quei + nuca);
  o[0] = x * 0.5 * r * (1.05 - 0.08 * t * t); o[1] = y * 0.5 * r * (y > 0 ? 1 : 0.97) - abre * sm(0.15, 0.8, t) * cl(z + 0.4); o[2] = z * 0.5 * r * (0.99 - 0.05 * t); };
const PARADA: any = { mc: 0, mo: 0 }, dir = (az: number, el: number) => new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)), O = [0, 0, 0];
/** ponto a `h` acima da pele, na direção `d` */
const pele = (d: THREE.Vector3, h: number) => { forma(d.x, d.y, d.z, PARADA, O); const v = new THREE.Vector3(O[0], O[1], O[2]), l = v.length(); return v.multiplyScalar(1 + h / l); };

// ---------------- cabelo: puxado com força para dois elásticos; a risca ela fez sem espelho ----------------
const C_ESC = "#5f2a10", C = "#8f4720", C_LUZ = "#b4662f";
/** elástico amarelo: baixo e frouxo; azul: alto demais */
const EIXO = [dir(-2.0, 0.24), dir(1.84, 0.84)];
const riscaB = (b: number) => 0.045 + 0.105 * Math.sin(b * 2.5 + 0.35) + 0.03 * Math.sin(b * 6.1 + 0.4), risca = (d: THREE.Vector3) => riscaB(Math.atan2(d.z, d.y));
const testaCab = (a: number) => kf(a, [[0, 0.74], [0.45, 0.68], [0.85, 0.45], [1.12, 0.25], [1.34, 0.13], [1.62, 0.1], [1.84, -0.06], [2.1, -0.36], [2.6, -0.54], [3.2, -0.5]]);
const meia = (s: number, gomo: number) => { const E = EIXO[s < 0 ? 0 : 1], U = new THREE.Vector3(0, 1, 0).addScaledVector(E, -E.y).normalize(), Vv = new THREE.Vector3().crossVectors(E, U), N = 168, Mm = 26, pos: number[] = [], uv: number[] = [], idx: number[] = [], D = (a: number, v: number) => new THREE.Vector3().addScaledVector(E, Math.cos(v)).addScaledVector(U, Math.cos(a) * Math.sin(v)).addScaledVector(Vv, Math.sin(a) * Math.sin(v));
  const dentro = (d: THREE.Vector3) => s * (d.x - risca(d)) > 0.009 && Math.asin(cl(d.y, -1, 1)) > testaCab(Math.abs(Math.atan2(d.x, d.z)));
  for (let i = 0; i <= N; i++) { const a = (i / N) * Math.PI * 2; let v = 0.02; while (v < 2.8 && dentro(D(a, v))) v += 0.008;
    for (let j = 0; j <= Mm; j++) { const w = j / Mm, h = -0.014 + 0.046 * Math.sqrt(Math.max(0, 1 - w ** 7)) + 0.03 * gau(w, 0.1) + gomo * Math.sin(a * 13 + 2.2 * Math.sin(a * 3)) * Math.sin(Math.PI * w) ** 0.6, q = pele(D(a, v * w), h); pos.push(q.x, q.y, q.z); uv.push(i / N, w); if (i < N && j < Mm) { const b = i * (Mm + 1) + j, c = b + Mm + 1; idx.push(b, b + 1, c, c, b + 1, c + 1); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); const Q = g.attributes.normal as THREE.BufferAttribute; for (let j = 0; j <= Mm; j++) { const b = N * (Mm + 1) + j, v = new THREE.Vector3().fromBufferAttribute(Q, j).add(new THREE.Vector3().fromBufferAttribute(Q, b)).normalize(); Q.setXYZ(j, v.x, v.y, v.z); Q.setXYZ(b, v.x, v.y, v.z); } return g; };
let MEIAS: [THREE.BufferGeometry, THREE.BufferGeometry][] | null = null; const meias = () => (MEIAS ??= [[meia(-1, 0.007), meia(-1, 0)], [meia(1, 0.007), meia(1, 0)]]);
let COURO: THREE.BufferGeometry | null = null; const couro = () => (COURO ??= new Tubo(40, 8).set(Array.from({ length: 40 }, (_, i) => { const b = 0.86 - (i / 39) * 2.9, x = riscaB(b), q = Math.sqrt(1 - x * x); return pele(new THREE.Vector3(x, q * Math.cos(b), q * Math.sin(b)), 0.002); }), () => [0.02, 0.006], new THREE.Vector3(0, 0.6, 0.8)));
/** fios que correm para o elástico (embaixo do desenho = elástico) */
const fios = (g: G, W: number, n: number, rel: boolean) => { g.lineCap = "round"; for (let i = 0; i < n; i++) { const x = -W / 2 + (i / n) * W + 0.012 * rnd(i), k = rnd(i * 3), y0 = 0.5 - 0.55 * rnd(i * 5), L = 0.35 + 0.5 * rnd(i * 7), b = Math.round(60 + 170 * rnd(i * 9)); g.strokeStyle = rel ? `rgb(${b},${b},${b})` : k > 0.7 ? "rgba(214,136,74,0.5)" : `rgba(58,20,6,${0.14 + 0.2 * rnd(i * 9)})`; g.lineWidth = rel ? W * 0.016 : W * (0.004 + 0.006 * rnd(i * 11)); g.beginPath(); g.moveTo(x, y0); g.quadraticCurveTo(x + 0.03 * W * (rnd(i * 13) - 0.5), y0 - L / 2, x + 0.02 * W * (rnd(i * 17) - 0.5), y0 - L); g.stroke(); } };
const puxadoM = () => tecido("lia-puxado", 1, 1, 1000, (g) => { const r = g.createLinearGradient(0, 0.5, 0, -0.5); r.addColorStop(0, C_ESC); r.addColorStop(0.16, C); r.addColorStop(0.42, "#a0562a"); r.addColorStop(0.7, C); r.addColorStop(1, "#7a3917"); g.fillStyle = r; g.fillRect(-0.5, -0.5, 1, 1); fios(g, 1, 130, false); }, (g) => { g.fillStyle = "#808080"; g.fillRect(-0.5, -0.5, 1, 1); fios(g, 1, 110, true); }, 0.8);
const mechaM = () => tecido("lia-mecha", 1, 1, 500, (g) => { const r = g.createLinearGradient(0, 0.5, 0, -0.5); r.addColorStop(0, "#7a3917"); r.addColorStop(0.3, C); r.addColorStop(0.72, "#a0562a"); r.addColorStop(1, C_LUZ); g.fillStyle = r; g.fillRect(-0.5, -0.5, 1, 1); fios(g, 1, 34, false); }, (g) => { g.fillStyle = "#808080"; g.fillRect(-0.5, -0.5, 1, 1); fios(g, 1, 40, true); }, 0.7);
/** tufo sobre a pele, por pontos [az, el, altura]; `cega` = ponta reta, de tesoura escolar */
const Tufo: React.FC<{ P: [number, number, number][]; w: number; th?: number; bal?: V3; cega?: boolean; ol?: number }> = ({ P, w, th = 0.024, bal = [0, 0, 0], cega, ol = 0.95 }) => { const tb = useTubo(26, 18), c = new THREE.CatmullRomCurve3(P.map(([a, e, h]) => pele(dir(a, e), h))), B = new THREE.Vector3(...bal), pts = c.getPoints(25).map((v, i) => v.addScaledVector(B, (i / 25) ** 2));
  tb.set(pts, (u) => { const f = cega ? 0.5 + 0.5 * sm(0, 0.45, u) : (0.45 + 0.55 * sm(0, 0.3, u)) * Math.cos(cl((u - 0.35) / 0.65) * 1.5) ** 0.7; return [Math.max(0.004, w * 0.5 * f), Math.max(0.003, th * (0.4 + 0.6 * f))]; }, dir(P[0][0], P[0][1])); return <TM geo={tb.g} c={C} mat={mechaM()} ol={ol} pz={cega ? 0.9 : 1.2} />; };
/** uma mecha gorda da chiquinha: apertada no elástico, arqueia, cai, e cada ponta vira para o seu lado */
const Cacho: React.FC<{ s: number; f: number; L: number; g: number; w: number; vira: number; sx: number; sz: number }> = ({ s, f, L, g, w, vira, sx, sz }) => { const n = 26, tb = useTubo(n, 18), pts: THREE.Vector3[] = [], cf = Math.cos(f), sf = Math.sin(f);
  for (let i = 0; i < n; i++) { const u = i / (n - 1), q = 1 - u, bx = 3 * q * q * u * 0.13 + 3 * q * u * u * 0.34 + u * u * u * 0.25, by = 3 * q * q * u * 0.13 + 3 * q * u * u * 0.03 - u * u * u * 0.38, tx = 3 * q * q * 0.13 + 6 * q * u * 0.21 - 3 * u * u * 0.09, ty = 3 * q * q * 0.13 - 6 * q * u * 0.1 - 3 * u * u * 0.41, tl = Math.hypot(tx, ty), e = cl((u - 0.6) / 0.4), ro = 0.018 + g * (sm(0.17, 0.55, u) + 0.75 * vira * e * e);
    pts.push(new THREE.Vector3(s * (bx * L - (ty / tl) * cf * ro) - sx * 0.3 * u * u, by * L + (tx / tl) * cf * ro + 0.07 * vira * e ** 3, sf * ro + sz * 0.26 * u * u)); }
  tb.set(pts, (u) => { const r = w * (0.42 + 0.58 * sm(0.17, 0.5, u)) * (u > 0.62 ? Math.max(0.08, Math.cos(((u - 0.62) / 0.38) * 1.46) ** 0.85) : 1); return [r, r]; }, new THREE.Vector3(0, 0, 1)); return <TM geo={tb.g} c={C} mat={mechaM()} ol={0.9} pz={1.3} />; };
const Chiquinha: React.FC<{ s: number; sx: number; sz: number; tu: number; lod: number }> = ({ s, sx, sz, tu, lod }) => { const alta = s > 0, P = pele(EIXO[alta ? 1 : 0], 0.045), cor = alta ? "#4fd0ff" : AMAR;
  const K: [number, number, number, number, number][] = alta ? [[0.3, 0.92, 0.056, 0.07, 1.1], [2.1, 0.8, 0.062, 0.064, 0.8], [3.7, 0.98, 0.058, 0.068, 0.9], [5.3, 0.86, 0.064, 0.06, 1.3]] : [[0.1, 1.0, 0.07, 0.076, 0.9], [1.4, 1.08, 0.078, 0.07, 1.0], [2.6, 0.92, 0.07, 0.072, 0.7], [3.8, 1.12, 0.074, 0.072, 0.8], [5.0, 0.98, 0.078, 0.07, 1.2]], EX = new THREE.Vector3(s * 0.74, 0.67, 0), QE = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), EX);
  const bola = (x: number, y: number, z: number, k: string) => <React.Fragment key={k}><TM geo={GEO.sphM} c={cor} p={[x, y, z]} s={0.098} ol={0.8} pz={2} /><mesh geometry={GEO.sphL} material={toonM("#ffffff")} position={[x - 0.018, y + 0.022, z + 0.041]} scale={[0.026, 0.02, 0.012]} /></React.Fragment>;
  return (<group scale={arte2() ? 1.24 : 1} position={[P.x, P.y, P.z]} rotation={[sz * 0.9 + (alta ? 0.1 : -0.06), 0, s * ((alta ? 0.62 : -0.04) + 0.95 * tu) - sx * 1.1]}>
    {(lod > 1 ? K.slice(0, 2) : K).map(([f, L, g, w, v], i) => <Cacho key={i} s={s} f={f} L={L} g={lod > 1 ? 0.05 : g} w={lod > 1 ? w * 1.35 : w} vira={v} sx={sx} sz={sz} />)}
    {[0.056, 0.084].map((q, i) => <TM key={i} geo={GEO.tor} c={cor} p={[EX.x * q, EX.y * q, 0]} q={QE} s={[0.142 + 0.014 * i, 0.142 + 0.014 * i, 0.22]} ol={0.6} pz={1.5} />)}
    {/* o amarelo tem as duas bolinhas; do azul uma caiu */}
    {bola(s * 0.022, 0.112, 0.082, "a")}{alta ? null : bola(s * 0.108, 0.044, 0.096, "b")}
  </group>); };
const Cabelo: NonNullable<Pessoa["Cabelo"]> = ({ sx, sz, tu, lod }) => { const m = meias(), B: V3 = [sx * 0.1, 0, sz * 0.07], solta: V3 = [sx * 0.3, 0, sz * 0.24];
  return (<>{m.map(([g, l], i) => <Fofo key={i} g={g} liso={l} mat={puxadoM()} pz={1.1} />)}
    <mesh geometry={couro()} material={toonM("#dcc6da", "skin")} />
    {/* franja: cinco pedaços, e o que ela errou */}
    <Tufo P={[[-0.16, 1.08, 0.01], [-0.5, 0.78, 0.044], [-0.92, 0.36, 0.02]]} w={0.25} bal={B} cega /><Tufo P={[[0.1, 1.06, 0.01], [0.5, 0.78, 0.044], [0.89, 0.32, 0.024]]} w={0.27} bal={B} cega />
    <Tufo P={[[-0.05, 1.1, 0.012], [-0.26, 0.82, 0.056], [-0.52, 0.41, 0.026]]} w={0.23} bal={B} cega /><Tufo P={[[0.03, 1.1, 0.012], [0.3, 0.82, 0.052], [0.55, 0.47, 0.026]]} w={0.2} bal={B} cega />
    <Tufo P={[[0.0, 1.14, 0.016], [-0.08, 0.86, 0.066], [-0.17, 0.48, 0.034]]} w={0.2} bal={B} cega /><Tufo P={[[0.0, 1.12, 0.016], [0.1, 0.92, 0.062], [0.18, 0.69, 0.042]]} w={0.17} bal={B} cega />
    <Chiquinha s={-1} sx={sx} sz={sz} tu={tu} lod={lod} /><Chiquinha s={1} sx={sx} sz={sz} tu={tu} lod={lod} />
    {lod < 2 ? <>{/* a mecha que ela esqueceu, do lado azul, e os fiapos da nuca */}
      <Tufo P={[[1.2, 0.34, 0.0], [1.3, 0.06, 0.04], [1.24, -0.22, 0.045], [1.04, -0.4, 0.065]]} w={0.085} th={0.026} bal={solta} ol={0.8} />
      <Tufo P={[[-2.5, -0.44, 0.0], [-2.55, -0.6, 0.028], [-2.4, -0.74, 0.06]]} w={0.085} th={0.022} bal={solta} ol={0.7} /><Tufo P={[[2.75, -0.42, 0.0], [2.8, -0.6, 0.028], [3.0, -0.74, 0.06]]} w={0.09} th={0.022} bal={solta} ol={0.7} /><Tufo P={[[2.2, -0.34, 0.0], [2.2, -0.48, 0.026], [2.05, -0.6, 0.05]]} w={0.07} th={0.02} bal={solta} ol={0.65} /></> : null}</>); };
/** nariz de botão e orelha de abano, das que o cabelo preso mostra */
const Extras: NonNullable<Pessoa["Extras"]> = ({ lod, p, az }) => { const ri = cl(p.mc * 0.8), lado = sm(0.75, 1.15, Math.abs(az)) * sm(2.2, 1.9, Math.abs(az)); return (<>
  {/* nariz de botão: de frente é só uma sombra, de perfil entra no contorno */}<TM geo={GEO.sphM} c="#ffffff" mk="skin" p={[0, -0.142 + 0.006 * ri, 0.456]} s={[0.104 + 0.012 * ri, 0.088, 0.125]} r={[-0.25, 0, 0]} ol={0.85} noOl={lado < 0.05} />
  {[-1, 1].map((s) => { const P = pele(dir(s * 1.5, -0.16), -0.012); return <group key={s} position={[P.x, P.y, P.z]} rotation={[0.06, s * 0.42, s * -0.16]}><TM geo={GEO.sphM} c="#ffffff" mk="skin" p={[s * 0.035, 0, 0]} s={[0.17, 0.2, 0.085]} ol={0.85} />{lod < 2 ? <mesh geometry={GEO.sphL} material={toonM("#ffc4d4", "skin")} position={[s * 0.05, 0.004, 0.03]} rotation={[0, 0, s * 0.1]} scale={[0.09, 0.125, 0.036]} /> : null}</group>; })}</>); };

// ---------------- gola: um rolo de pelúcia que ela puxa até o olho ----------------
const GR: [number, number][] = [[0.3, -0.1], [0.34, -0.088], [0.366, -0.05], [0.374, -0.005], [0.364, 0.042], [0.336, 0.078], [0.3, 0.09], [0.272, 0.076], [0.258, 0.04], [0.25, 0.0]];
/** raio da cabeça dela em cada altura: a gola levantada nunca deixa o queixo furar o pano */
const CAB = Array.from({ length: 41 }, (_, i) => { const e = -Math.PI / 2 + (i / 40) * Math.PI; let r = 0, y = 0; for (let k = 0; k < 24; k++) { const P = pele(dir((k / 24) * Math.PI * 2, e), 0), q = Math.hypot(P.x, P.z) * HK; if (q >= r) { r = q; y = P.y * HK; } } return [y, r] as const; });
const rCab = (y: number) => { for (let i = 1; i < CAB.length; i++) { const [a, ra] = CAB[i - 1], [b, rb] = CAB[i]; if (y >= a && y <= b) return mix(ra, rb, (y - a) / Math.max(1e-6, b - a)); } return 0; };
const nG = 176, golaG = () => { const q = new THREE.BufferGeometry(), uv: number[] = [], idx: number[] = []; GR.forEach((_, i) => { for (let j = 0; j <= nG; j++) { uv.push(j / nG, i / (GR.length - 1)); if (i && j < nG) { const b = i * (nG + 1) + j, c = b - nG - 1; idx.push(c, c + 1, b, b, c + 1, b + 1); } } }); q.setAttribute("position", new THREE.BufferAttribute(new Float32Array(GR.length * (nG + 1) * 3), 3)); q.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); q.setIndex(idx); return q; };
const Gola: NonNullable<Pessoa["Gola"]> = ({ p }) => { const [g, liso] = React.useMemo(() => [golaG(), golaG()], []);
  const some = sm(0.5, 1.0, p.sh), cy = 0.04 + 0.46 * HK + p.nk, T = Math.max(0.09, cy - (EY + RY * 0.95) * HK), fundo = some * cl(-p.nk / 0.24), rc = rCab(T - cy) + 0.03;
  const G1: [number, number][] = [[0.3, -0.1 - 0.1 * fundo], [0.345, -0.08 - 0.05 * fundo], [mix(0.385, rc, 0.3), -0.02], [mix(0.36, rc, 0.42), T * 0.24], [mix(0.4, rc, 0.8), T * 0.5], [rc - 0.012, T * 0.74], [rc + 0.03, T * 0.9], [rc + 0.006, T + 0.004], [rc - 0.03, T - 0.004], [rc - 0.06, T * 0.7]];
  for (const [q, tufo] of [[g, 0.007], [liso, 0]] as const) { const A = q.attributes.position as THREE.BufferAttribute; GR.forEach(([r0, y0], i) => { const y = mix(y0, G1[i][1], some), r = Math.max(mix(r0, G1[i][0], some), i < 8 ? some * (rCab(y - cy) + 0.026 + 0.03 * fundo) : 0); for (let j = 0; j <= nG; j++) { const a = (j / nG) * Math.PI * 2, R = r + (i > 0 && i < 8 ? tufo * Math.sin(a * 19 + i * 1.9) : 0); A.setXYZ(i * (nG + 1) + j, Math.sin(a) * R, y + (i > 2 ? 0.014 * Math.sin(a + 2.2) + 0.006 * Math.sin(a * 5 + 1) - (1 - some) * 0.075 * cl(p.mo) * cl(Math.cos(a)) : 0), Math.cos(a) * R * mix(0.95, 1, some)); } }); A.needsUpdate = true; q.computeVertexNormals(); emenda(q, GR.length, nG); }
  return <Fofo g={g} liso={liso} mat={golaM()} />; };

// ---------------- o pato-bolso ----------------
const peloM = (c: string, e: string, k: string) => tecido(`lia-pelo-${k}`, 1, 1, 420, (g) => { g.fillStyle = c; g.fillRect(-0.5, -0.5, 1, 1); g.lineCap = "round"; for (let i = 0; i < 360; i++) { const x = rnd(i * 3) - 0.5, y = rnd(i * 7) - 0.5; g.strokeStyle = rnd(i) > 0.5 ? "rgba(255,255,255,0.4)" : e; g.globalAlpha = 0.5; g.lineWidth = 0.007; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 0.012 * (rnd(i * 5) - 0.5), y + 0.04); g.stroke(); } g.globalAlpha = 1; }, (g) => { g.fillStyle = "#808080"; g.fillRect(-0.5, -0.5, 1, 1); for (let i = 0; i < 500; i++) { const b = Math.round(70 + 170 * rnd(i)); g.strokeStyle = `rgb(${b},${b},${b})`; g.lineWidth = 0.012; const x = rnd(i * 3) - 0.5, y = rnd(i * 7) - 0.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 0.045); g.stroke(); } }, 0.8);
const Curativo: React.FC<{ p: V3; r: number; k: number }> = ({ p, r, k }) => <group position={p} rotation={[0, 0, r]} scale={k}><TM geo={GEO.capo} c="#f6c48e" r={[0, 0, Math.PI / 2]} s={[0.05, 0.056, 0.022]} ol={0.38} pz={1.2} /><mesh geometry={GEO.sphL} material={toonM("#ffffff")} position={[0, 0, 0.012]} scale={[0.044, 0.044, 0.014]} /></group>;
/** seixo: esfera amassada em faces */
const SEIXO = (() => { const g = new THREE.SphereGeometry(0.5, 40, 28), P = g.attributes.position as THREE.BufferAttribute, F = Array.from({ length: 9 }, (_, i) => { const y = 1 - (2 * i + 1) / 9, a = i * 2.4 + 0.5, r = Math.sqrt(1 - y * y); return new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r); }), v = new THREE.Vector3(); for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); F.forEach((f, k) => { const l = 0.4 + 0.05 * rnd(k + 2), d = v.dot(f); if (d > l) v.addScaledVector(f, (l - d) * 0.85); }); P.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); return g; })();
const seixoM = (c: string, k: string) => tecido(`lia-seixo-${k}`, 1, 1, 320, (g) => { g.fillStyle = c; g.fillRect(-0.5, -0.5, 1, 1); for (let i = 0; i < 46; i++) { g.fillStyle = rnd(i) > 0.45 ? "rgba(70,60,90,0.36)" : "rgba(255,255,255,0.55)"; g.beginPath(); ell(g, rnd(i * 3) - 0.5, rnd(i * 7) - 0.5, 0.008 + 0.012 * rnd(i * 5), 0.01 + 0.014 * rnd(i * 9)); g.fill(); } }, (g) => { g.fillStyle = "#808080"; g.fillRect(-0.5, -0.5, 1, 1); for (let i = 0; i < 160; i++) { const b = Math.round(40 + 200 * rnd(i)); g.fillStyle = `rgb(${b},${b},${b})`; g.beginPath(); ell(g, rnd(i * 3) - 0.5, rnd(i * 7) - 0.5, 0.02, 0.026); g.fill(); } }, 0.8);
const Peito: NonNullable<Pessoa["Peito"]> = ({ sx, sz, t, r }) => { const y = peloM(AMAR, AMAR_E, "pato"), bate = 0.9 * Math.abs(sx) + 0.7 * Math.abs(sz) + 0.05 * Math.sin(t * 2.7); return (<group position={[-0.012, -0.075, r + 0.006]} rotation={[-0.23, 0, -0.07]} scale={[1.08, 1.08, 0.74]}>
  {/* a pedra do dia, com o raio dele desenhado a caneta, e uma miúda que veio junto */}
  <group position={[-0.03, 0.082, -0.004]} rotation={[0, 0, -0.5]}><TM geo={SEIXO} c="#b98f6a" mat={seixoM("#bd9670", "b")} s={[0.062, 0.07, 0.05]} ol={0.65} /></group>
  <group position={[-0.092, 0.062, 0.004]} rotation={[0, -0.12, 0.3]}><TM geo={SEIXO} c={PEDRA} mat={seixoM("#b4b3c4", "a")} s={[0.128, 0.138, 0.064]} ol={0.75} /><group position={[0.0, 0.016, 0.03]}><Raio p={[0, -0.024, 0]} s={[0.21, 0.17, 0.05]} c="#2b2764" /></group></group>
  <TM geo={GEO.mecha} c={AMAR} mat={y} p={[-0.148, 0.012, 0.004]} r={[0, 0, 0.95]} s={[0.08, 0.13, 0.05]} ol={0.75} />
  <TM geo={GEO.sph} c={AMAR} mat={y} p={[0, -0.052, 0.006]} s={[0.3, 0.18, 0.092]} ol={0.85} />
  <TM geo={GEO.sph} c={AMAR} mat={y} p={[0.092, 0.06, 0.014]} s={[0.158, 0.156, 0.1]} ol={0.85} />
  <TM geo={GEO.sphM} c="#e8730f" p={[0.168, 0.034, 0.016]} r={[0, 0, -0.3]} s={[0.075, 0.034, 0.05]} ol={0.65} /><TM geo={GEO.sphM} c="#ff8a1f" p={[0.177, 0.057, 0.018]} r={[0, 0, 0.05]} s={[0.1, 0.042, 0.062]} ol={0.65} />
  <TM geo={GEO.sphL} c={INK} p={[0.108, 0.088, 0.058]} s={[0.034, 0.04, 0.018]} noOl /><mesh geometry={GEO.sphL} material={toonM("#ffffff")} position={[0.101, 0.096, 0.067]} scale={[0.013, 0.013, 0.008]} />
  <Curativo p={[0.064, 0.03, 0.062]} r={0.55} k={0.74} />
  {/* a asa é a tampa do bolso: três pontos de linha laranja seguram, e ela bate quando a Lia pula */}
  <group position={[0.034, -0.022, 0.048]} rotation={[0.0, -0.1 - 0.35 * Math.min(1, bate), -0.12 - 0.6 * Math.min(1.1, bate)]}><TM geo={GEO.sphM} c="#ffe07a" mat={peloM("#ffdf74", AMAR_E, "asa")} p={[-0.07, -0.012, 0.004]} r={[0, 0, 0.12]} s={[0.16, 0.095, 0.05]} ol={0.75} /><TM geo={GEO.sphM} c="#ffe07a" mat={peloM("#ffdf74", AMAR_E, "asa")} p={[-0.125, 0.016, 0.0]} r={[0, 0, -0.35]} s={[0.075, 0.05, 0.035]} ol={0.65} />{[0.03, 0, -0.03].map((v, i) => <mesh key={i} geometry={GEO.capo} material={toonM(LARANJA)} position={[-0.002 - 0.006 * (i % 2), v - 0.012, 0.022]} rotation={[0, 0, Math.PI / 2 + 0.4 * (i - 1)]} scale={[0.012, 0.018, 0.012]} />)}</group>
</group>); };

// ---------------- mão miúda e gordinha, com as covinhas; a pulseira das sete notas na da direita ----------------
const DG = new THREE.CapsuleGeometry(0.035, 0.042, 8, 16), PG = new THREE.CapsuleGeometry(0.037, 0.03, 8, 16);
const Mao: NonNullable<Pessoa["Mao"]> = ({ h, s, k = 1, lod }) => { if (lod > 1) return <TM geo={GEO.sphL} c="#ffffff" mk="skin" p={[0, 0.07, 0]} s={[0.17 * k, 0.18 * k, 0.14 * k]} />;
  // ela aponta com a mão inteira
  const fist = h === "punho" || h === "pinca" || h === "joia", ap = h === "aponta", ab = h === "aberta";
  const dedo = (i: number) => { const x = (i - 1) * 0.056, m = i === 1 ? 0.01 : 0; if (fist) return <TM key={i} geo={GEO.sphM} c="#ffffff" mk="skin" p={[x, 0.112 + m * 0.5, -0.034]} s={[0.07, 0.078, 0.088]} ol={0.75} />; const sp = ab ? 0.32 : ap ? 0.03 : 0.12, b = ab ? -0.05 : ap ? -0.02 : -0.34; return <TM key={i} geo={DG} c="#ffffff" mk="skin" p={[x * (ab ? 1.14 : 1.03), 0.15 + m, b * 0.05]} r={[b, 0, -(i - 1) * sp]} ol={0.8} />; };
  const th: { p: V3; r: V3 } = fist ? { p: [-s * 0.036, 0.074, -0.076], r: [0, 0, s * 1.3] } : ab ? { p: [-s * 0.108, 0.07, 0], r: [0, 0, s * 1.0] } : { p: [-s * 0.086, 0.078, -0.022], r: [-0.2, 0, s * 0.6] };
  return (<group scale={k}>{[0, 1, 2].map(dedo)}<TM geo={PG} c="#ffffff" mk="skin" p={th.p} r={th.r} ol={0.8} /><TM geo={GEO.sph} c="#ffffff" mk="skin" p={[0, 0.058, 0]} s={fist ? [0.186, 0.165, 0.165] : [0.186, 0.17, 0.142]} />
    {[0, 1, 2].map((i) => <mesh key={`c${i}`} geometry={GEO.sphL} material={toonM("#ddd0f0")} position={[(i - 1) * 0.046, 0.106 + (i === 1 ? 0.006 : 0), fist ? 0.063 : 0.053]} scale={[0.02, 0.009, 0.012]} />)}
    {s > 0 ? <group position={[0, 0.012, 0]} rotation={[0.1, 0, 0.12]}><mesh geometry={GEO.torF} material={toonM("#ff5f9e")} rotation={[Math.PI / 2, 0, 0]} scale={[0.186, 0.176, 0.12]} />{[-1.62, -1.14, -0.66, -0.18, 0.3, 0.78, 1.72].map((a, i) => <TM key={i} geo={GEO.sphL} c={i === 6 ? AGUA : i % 2 ? CREME : AMAR} p={[Math.sin(a) * 0.096, 0, Math.cos(a) * 0.092]} s={i === 6 ? 0.05 : 0.04} ol={0.5} />)}</group> : null}</group>); };

// ---------------- calça de veludo cotelê; tênis de velcro com luzinha ----------------
/** cotelê: gomos ao comprido (x = ±0,5 é a frente da perna; topo do desenho = tornozelo) */
const coteleM = (i: number) => { const f = (rel: boolean) => (g: G) => { const n = 15, d = 1 / n; for (let c = 0; c < n; c++) { const x = -0.5 + c * d, r = g.createLinearGradient(x, 0, x + d, 0); if (rel) { r.addColorStop(0, "#101010"); r.addColorStop(0.5, "#ffffff"); r.addColorStop(1, "#101010"); } else { r.addColorStop(0, ROXO_E); r.addColorStop(0.24, ROXO); r.addColorStop(0.5, "#8679ee"); r.addColorStop(0.76, ROXO); r.addColorStop(1, ROXO_E); } g.fillStyle = r; g.fillRect(x, -0.5, d + 0.002, 1); }
    if (rel) return;
    for (const x of [-0.5, 0.5]) { g.save(); g.translate(x, 0.0); g.scale(1, 0.62); const r = g.createRadialGradient(0, 0, 0.03, 0, 0, 0.25); r.addColorStop(0, "rgba(186,176,250,0.95)"); r.addColorStop(0.6, "rgba(170,160,246,0.6)"); r.addColorStop(1, "rgba(150,140,240,0)"); g.fillStyle = r; g.beginPath(); ell(g, 0, 0, 0.26, 0.26); g.fill(); g.restore();
      if (i) { g.fillStyle = "rgba(112,78,52,0.4)"; for (const [dx, dy, w, h, r] of [[0.0, 0.03, 0.13, 0.06, 0.15], [0.03, 0.045, 0.09, 0.045, -0.2], [-0.04, 0.0, 0.08, 0.035, 0.3]]) { g.beginPath(); ell(g, x + dx, dy, w, h, r); g.fill(); } g.lineCap = "round"; g.strokeStyle = "rgba(92,60,38,0.42)"; for (let k = 0; k < 8; k++) { const x0 = x + 0.2 * (rnd(k) - 0.6), y0 = 0.02 + 0.1 * (rnd(k * 3) - 0.5); g.lineWidth = 0.008 + 0.01 * rnd(k * 5); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + 0.05 + 0.05 * rnd(k * 7), y0 + 0.012); g.stroke(); } } // terra
      else { g.lineCap = "round"; g.fillStyle = "rgba(96,176,84,0.38)"; g.beginPath(); ell(g, x + 0.01, 0.02, 0.12, 0.06, -0.3); g.fill(); g.beginPath(); ell(g, x - 0.05, -0.03, 0.07, 0.035, 0.4); g.fill(); for (let k = 0; k < 9; k++) { const x0 = x + 0.18 * (rnd(k * 3) - 0.5), y0 = 0.0 + 0.13 * (rnd(k * 5) - 0.5); g.strokeStyle = k % 3 ? "rgba(84,170,74,0.75)" : "rgba(46,128,62,0.75)"; g.lineWidth = 0.009 + 0.006 * rnd(k); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + 0.05 * (rnd(k * 7) - 0.2), y0 + 0.045); g.stroke(); } } } }; return tecido(`lia-cotele${i}`, 1, 1, 800, f(false), f(true), 1.5); };
/** a barra comprida demais, amassada em cima do tênis e suja onde ela pisa */
const barraT = () => tecido("lia-barra", 2, 0.4, 600, (g) => { const n = 26, d = 2 / n; for (let c = 0; c < n; c++) { const x = -1 + c * d, r = g.createLinearGradient(x, 0, x + d, 0); r.addColorStop(0, ROXO_E); r.addColorStop(0.5, "#8679ee"); r.addColorStop(1, ROXO_E); g.fillStyle = r; g.fillRect(x, -0.2, d + 0.002, 0.4); } const r = g.createLinearGradient(0, 0.2, 0, 0.0); r.addColorStop(0, "rgba(150,112,80,0.85)"); r.addColorStop(1, "rgba(150,112,80,0)"); g.fillStyle = r; g.fillRect(-1, 0, 2, 0.2); }, (g) => { const n = 26, d = 2 / n; for (let c = 0; c < n; c++) { const x = -1 + c * d, r = g.createLinearGradient(x, 0, x + d, 0); r.addColorStop(0, "#101010"); r.addColorStop(0.5, "#ffffff"); r.addColorStop(1, "#101010"); g.fillStyle = r; g.fillRect(x, -0.2, d + 0.002, 0.4); } }, 1.4);
const volta = (P: [number, number][], dz: (a: number, i: number) => number, dy: (a: number, i: number) => number) => { const n = 60, pos: number[] = [], uv: number[] = [], idx: number[] = []; P.forEach(([r, y], i) => { for (let j = 0; j <= n; j++) { const a = (j / n) * Math.PI * 2, q = r + dz(a, i); pos.push(Math.sin(a) * q, y + dy(a, i), Math.cos(a) * q); uv.push(j / n, i / (P.length - 1)); if (i && j < n) { const b = i * (n + 1) + j, c = b - n - 1; idx.push(c, c + 1, b, b, c + 1, b + 1); } } }); const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); emenda(g, P.length, n); return g; };
const barraG = volta([[0.088, -0.035], [0.118, -0.03], [0.126, 0.0], [0.112, 0.022], [0.108, 0.036], [0.117, 0.052], [0.112, 0.074], [0.092, 0.09], [0.07, 0.096], [0.02, 0.09]], (a, i) => 0.005 * Math.sin(a * 3 + i * 2.1), (a, i) => (i < 5 ? -0.028 * cl(-Math.cos(a)) : 0) + 0.006 * Math.sin(a * 2 + i));
const meiaG = volta([[0.08, -0.02], [0.103, -0.012], [0.11, 0.012], [0.098, 0.028], [0.106, 0.042], [0.112, 0.058], [0.1, 0.074], [0.104, 0.086], [0.106, 0.1], [0.088, 0.11], [0.05, 0.106], [0.01, 0.1]], (a, i) => 0.004 * Math.sin(a * 2 + i * 1.7), (a, i) => 0.008 * Math.sin(a + i * 1.3));
const semDobra = () => 0, barraL = volta([[0.09, -0.04], [0.122, -0.02], [0.126, 0.004], [0.121, 0.05], [0.112, 0.078], [0.07, 0.096], [0.02, 0.09]], semDobra, (a, i) => (i < 3 ? -0.028 * cl(-Math.cos(a)) : 0)), meiaL = volta([[0.082, -0.02], [0.106, -0.006], [0.111, 0.02], [0.112, 0.06], [0.107, 0.098], [0.088, 0.111], [0.01, 0.1]], semDobra, semDobra);
const meiaM = () => tecido("lia-meia", 1, 0.3, 700, (g) => canela(g, 1, -0.15, 0.15, 20, AMAR, AMAR_E, false), (g) => canela(g, 1, -0.15, 0.15, 20, "", "", true), 1.5);
const couroM = () => tecido("lia-couro", 1, 1, 500, (g) => { g.fillStyle = CREME; g.fillRect(-0.5, -0.5, 1, 1); g.fillStyle = "rgba(186,160,120,0.42)"; for (let k = 0; k < 9; k++) { g.beginPath(); ell(g, -0.25 + 0.2 * (rnd(k) - 0.5), 0.0 + 0.16 * (rnd(k * 3) - 0.5), 0.018 + 0.026 * rnd(k * 5), 0.01 + 0.014 * rnd(k * 7), rnd(k * 9) * 3); g.fill(); } g.strokeStyle = "rgba(140,112,80,0.55)"; g.lineWidth = 0.006; for (let k = 0; k < 9; k++) { const x = -0.25 + 0.2 * (rnd(k * 11) - 0.5), y = 0.02 + 0.12 * (rnd(k * 13) - 0.5); g.beginPath(); g.moveTo(x, y); g.lineTo(x + 0.03, y + 0.02 * (rnd(k) - 0.5)); g.stroke(); } }, (g) => { g.fillStyle = "#808080"; g.fillRect(-0.5, -0.5, 1, 1); }, 0.1);
/** tira de velcro por cima do peito do pé, de um lado (φ0) ao outro (φ1) */
const tira = (z: number, f0: number, f1: number, fim: V3[] = []) => { const k = Math.sqrt(1 - ((z - 0.052) / 0.158) ** 2), pts: THREE.Vector3[] = []; for (let i = 0; i < 9; i++) { const f = f0 + ((f1 - f0) * i) / 8; pts.push(new THREE.Vector3((0.102 * k + 0.006) * Math.sin(f), -0.008 + (0.09 * k + 0.006) * Math.cos(f), z - 0.012 * Math.cos(f))); } const P = new THREE.CatmullRomCurve3([...pts, ...fim.map((v) => new THREE.Vector3(...v))]).getPoints(19); return new Tubo(20, 12).set(P, () => [0.026, 0.0095], new THREE.Vector3(Math.sin(f0), Math.cos(f0), 0)); };
const T1 = tira(0.115, -1.35, 1.35), T2 = tira(0.052, -1.4, 1.4), T2S = tira(0.052, 1.4, 0.1, [[-0.018, 0.118, 0.036], [-0.034, 0.16, 0.022], [-0.07, 0.184, 0.014]]);
const Pe: NonNullable<Pessoa["Pe"]> = ({ d, lod, i }) => { const k = d.lR / 0.088; return (<group scale={k}>
  <TM geo={GEO.sph} c={AMAR} p={[0, -0.063, 0.06]} s={[0.222, 0.085, 0.345]} ol={0.9} />
  <TM geo={GEO.sph} c={CREME} mat={lod > 1 ? undefined : couroM()} p={[0, -0.008, 0.052]} s={[0.204, 0.18, 0.316]} />
  <TM geo={GEO.sphM} c={CREME} p={[0, 0.02, -0.04]} s={[0.17, 0.13, 0.14]} ol={0.8} />
  {lod < 2 ? <>
    <TM geo={T1} c="#ff5f9e" ol={0.6} pz={1.2} /><TM geo={i ? T2S : T2} c="#ff5f9e" ol={0.6} pz={1.2} />{i ? <mesh geometry={GEO.sphL} material={toonM("#b8aa86")} position={[-0.012, 0.086, 0.044]} rotation={[0, 0, 0.1]} scale={[0.06, 0.012, 0.05]} /> : null}
    {/* a luzinha do calcanhar: a da esquerda acende, a da direita queimou */}
    <TM geo={GEO.sphM} c={i ? "#8d7f97" : "#ff4f86"} mat={i ? undefined : toonM("#ff4f86", "body", undefined, { em: "#ff2f6c", ei: 0.75 })} p={[0, -0.05, -0.078]} s={[0.196, 0.05, 0.11]} ol={0.65} />
    {i ? <group position={[0, 0.03, -0.004]}><Fofo g={barraG} liso={barraL} mat={barraT()} /></group> : <group position={[0, 0.034, -0.004]}><Fofo g={meiaG} liso={meiaL} mat={meiaM()} /></group>}</> : null}
</group>); };

export const CORPO: Pessoa = { roupa2: { ...LIA_ROUPA, Gola: golaLia(rCab, HK, EY + RY * 0.95), deBlusa: blusaM, dePerna: coteleM }, perfilPerna: coxaLia, forma, perfil: 0.42, Cabelo, Extras, Gola, Peito: patoDe(Peito), Mao, Pe, blusa: blusaM, manga: mangaM, punho: punhoM, perna: coteleM,
  /** barriga de criança: o blusão é redondo, a barra segura embaixo */
  prof: [0.35, 0.4, 0.43, 0.438, 0.432, 0.416, 0.396, 0.37, 0.342, 0.308, 0.264, 0.196, 0.12],
  /** manga fofa: gomos de lã no contorno, e a dobra do cotovelo quando fecha */
  ruga: (u, dobra) => 1.02 + 0.035 * Math.sin(u * 36) + 0.13 * dobra * Math.sin((u - 0.5) * 50) * gau(u - 0.5, 0.11) + 0.07 * gau(u - 0.84, 0.09) - 0.06 * sm(0.93, 1, u) };
/** cabeça 6% maior e perna e tronco mais curtos: a altura continua a mesma */
export const NOVO: Partial<Def> = { headK: HK, leg: 0.385, torso: 0.58, sh: 0.25, girth: 0.76, depth: 0.79, aR: 0.077, lR: 0.088, hand: 0.92,
  face: { veia: [0.82, -0.1], ...BASE.face, plaster: true, lashes: false, rx: 0.088, ry: RY, th: 0.35, ey: EY, my: 0.25, bw: 0.037, bl: 0.155, blush: 0.5, iris: "#5a3420" } };
