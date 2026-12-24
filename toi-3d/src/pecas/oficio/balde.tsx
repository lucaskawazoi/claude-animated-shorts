// O BALDE e o REGADOR da casa, os dois de lata e com a mesma tinta azul de histórias.
// BALDE: lata esmaltada (nervuras, pé recravado, aba enrolada no arame, orelha rebitada, alça de arame com pegador de madeira). Já foi goteira (o anel de calcário por dentro, a ferrugem que escorre),
//   lata de tinta (o azul que derramou na aba; a mão da Lia carimbada na frente) e tambor (as pancadas da baqueta em volta do pé e no fundo). O Quase mordeu o pegador, que rachou; a mãe amarrou com linha laranja.
//   Só com ele vazio e visto de cima: a Lia pintou um peixe no fundo.
// REGADOR: lata pintada e soldada (emenda, meia-tampa, alça em arco que termina em caracol, bico com reforço, crivo furado). A solda do reforço soltou: linha laranja de novo. A flor é da Lia, a dedo;
//   do outro lado, o Quase pisou na tinta e assinou. Num furo entupido de terra nasceu um brotinho.
import React from "react";
import * as THREE from "three";
import { PI, V3, cl, mix, rnd, sm } from "../../v4/num";
import { GEO, Traco, desenho, inkM } from "../../v4/malha";
import { Gente } from "../arte";
import { Cano, Copias, P, Torno, geo, junta, macio, superficie } from "../formas";
import type { OpM } from "../materia";

type XY = [number, number]; type G2 = CanvasRenderingContext2D;
/** superfície de uma peça: dois parâmetros e quanto sai dela → ponto */
type Pele = (u: number, v: number, sai: number) => V3;
const TAU = PI * 2, AMAR = "#ffc42e", ABA = "#2b3a80", TINTA = "#2f7df0", LARANJA = "#ff7a1f", PRATA = "#d3d9e2", CREME = "#fff0d2";
const gau = (x: number, s: number) => Math.exp(-((x / s) ** 2)), volta = (a: number) => a - TAU * Math.round(a / TAU);
/** ponto em volta do eixo y: `a` = giro a partir de +z, crescendo para +x */
const no = (r: number, a: number, y: number): V3 => [r * Math.sin(a), y, r * Math.cos(a)];
const v3 = (p: V3) => new THREE.Vector3(...p);

// ================ ferramentas ================
/** casca de revolução que pode fugir do redondo: `f(giro, 0..1)` → [raio, y]. Emenda lisa atrás (giro π); `uv(giro, y)` para o desenho */
const casca = (k: string, f: (a: number, v: number) => XY, nu: number, nv: number, uv?: (r: number, a: number, y: number) => XY) => geo(`bl-${k}`, () => {
  const g = superficie(`bl-${k}`, (u, v) => { const [r, y] = f(PI + u * TAU, v); return no(r, PI + u * TAU, y); }, nu, nv).clone(), n = g.attributes.normal;
  for (let j = 0; j <= nv; j++) { const i = j * (nu + 1), q = i + nu, v = new THREE.Vector3(n.getX(i) + n.getX(q), n.getY(i) + n.getY(q), n.getZ(i) + n.getZ(q)).normalize(); n.setXYZ(i, v.x, v.y, v.z); n.setXYZ(q, v.x, v.y, v.z); }
  if (uv) for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const a = -PI + (i / nu) * TAU, [r, y] = f(a, j / nv); g.attributes.uv.setXY(j * (nu + 1) + i, ...uv(r, a, y)); }
  return g; });
/** perfil [raio, y][] por comprimento: v 0..1 anda igual por ele inteiro */
const perfil = (pts: XY[], rd: number) => { const q = macio(pts, rd, 6), L = [0]; for (let i = 1; i < q.length; i++) L.push(L[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1])); return (v: number): XY => { const s = v * L[L.length - 1]; let i = 1; while (i < q.length - 1 && L[i] < s) i++; const u = cl((s - L[i - 1]) / (L[i] - L[i - 1] || 1)); return [mix(q[i - 1][0], q[i][0], u), mix(q[i - 1][1], q[i][1], u)]; }; };
/** vira a malha se ela nasceu do avesso (`f` = direção de fora no vértice `i`) */
const paraFora = (g: THREE.BufferGeometry, i: number, f: V3) => { const n = g.attributes.normal, ix = g.index!.array; if (n.getX(i) * f[0] + n.getY(i) * f[1] + n.getZ(i) * f[2] < 0) { for (let k = 0; k < ix.length; k += 3) { const t = ix[k + 1]; ix[k + 1] = ix[k + 2]; ix[k + 2] = t; } g.computeVertexNormals(); } return g; };
/** borrão, lasca, pingo ou dedada que segue a peça: `borda(giro)` = até onde vai em [u, v]; `alto(0..1)` = perfil da grossura do meio à beira */
const colado = (k: string, S: Pele, c: XY, borda: (f: number) => XY, alto: (v: number) => number, nf = 40, nv = 6) => geo(`bl-c${k}`, () => {
  const g = superficie(`bl-c${k}`, (u, v) => { const [x, y] = borda(u * TAU); return S(c[0] + x * v, c[1] + y * v, alto(v)); }, nf, nv).clone(), a = S(c[0], c[1], 0), b = S(c[0], c[1], 0.01); return paraFora(g, nf + 2, [b[0] - a[0], b[1] - a[1], b[2] - a[2]]); });
/** contorno torto de coisa que lascou ou pingou, em volta de 1 */
const torto = (f: number, s: number, k = 1) => 1 + k * (0.2 * Math.sin(2 * f + s * 1.7) + 0.17 * Math.sin(3 * f + s * 2.9) + 0.12 * Math.sin(5 * f + s * 4.3) + 0.08 * Math.sin(9 * f + s * 7.1) + 0.05 * Math.sin(14 * f + s * 3.3));
/** fio torcido de duas pernas */
const fio = (k: string, pts: () => V3[], d: number, passo = 0.0025) => geo(`bl-f${k}`, () => { const cv = new THREE.CatmullRomCurve3(pts().map(v3), false, "centripetal"); cv.arcLengthDivisions = 1200; const L = cv.getLength(), N = Math.round(L / passo), M = 7, F = cv.computeFrenetFrames(N, false), pos: number[] = [], ix: number[] = [], w = ((L / (d * 2.6)) * TAU) / N;
  for (let i = 0; i <= N; i++) { const c = cv.getPointAt(i / N), e = i === 0 || i === N ? 0.2 : 1; for (let j = 0; j <= M; j++) { const a = (j / M) * TAU, r = (d / 2) * e * (0.86 + 0.24 * Math.abs(Math.cos(a + w * i))), n = F.normals[i], q = F.binormals[i]; pos.push(c.x + r * (Math.cos(a) * n.x + Math.sin(a) * q.x), c.y + r * (Math.cos(a) * n.y + Math.sin(a) * q.y), c.z + r * (Math.cos(a) * n.z + Math.sin(a) * q.z)); if (i < N && j < M) { const o = i * (M + 1) + j; ix.push(o, o + 1, o + M + 1, o + 1, o + M + 2, o + M + 1); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(ix); g.computeVertexNormals(); return g; });
/** na mão, o contorno sai de um casco liso (o traço de cada parte entraria nas nervuras) */
const Risco: React.FC<{ geo: THREE.BufferGeometry; k?: number }> = ({ geo: g, k = 1 }) => { const w = React.useContext(Traco); return React.useContext(Gente) ? <mesh geometry={g} material={inkM(w * 0.8 * k)} /> : null; };
const Linha: React.FC<{ geo: THREE.BufferGeometry }> = ({ geo: g }) => <P geo={g} m="algodao" c={LARANJA} o={{ m: 0.03, cf: 0.35, varia: 0.12 }} traco={false} />;
const Rebite: React.FC<{ p: V3; q?: THREE.Quaternion; r?: V3; d?: number; c?: string }> = ({ p, q, r, d = 0.011, c = "#e2b34c" }) => <P geo={geo("bl-rebite", () => new THREE.SphereGeometry(0.5, 16, 7, 0, TAU, 0, PI / 2))} p={p} q={q} r={r} s={[d, d * 0.62, d]} m="latao" c={c} o={{ m: 0.1, gasto: 0.5 }} traco={false} />;

/** o pincel das telas: tudo em metros, y para cima, mesmo dado para o mesmo desenho */
const pincel = (g: G2, sem: number) => { let n = sem; const z = () => rnd(++n);
  const nuvem = (X: number, Y: number, r: number, c: string, a: number, ey = 1) => { g.save(); g.translate(X, Y); g.scale(1, ey); const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(0.5, `rgba(${c},${a * 0.5})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(-r, -r, 2 * r, 2 * r); g.restore(); };
  const mancha = (X: number, Y: number, rx: number, ry: number, s: number, c: string, k = 1) => { g.fillStyle = c; g.beginPath(); for (let i = 0; i < 48; i++) { const f = (i / 48) * TAU, e = torto(f, s, k); g.lineTo(X + Math.sin(f) * rx * e, Y + Math.cos(f) * ry * e); } g.closePath(); g.fill(); };
  /** água suja que desceu: fio que afina e some */
  const desce = (X: number, Y: number, L: number, w: number, c: string, a: number) => { const s = z() * 9, q = g.createLinearGradient(0, Y, 0, Y - L); q.addColorStop(0, `rgba(${c},0)`); q.addColorStop(0.1, `rgba(${c},${a * 0.3})`); q.addColorStop(0.45, `rgba(${c},${a * 0.2})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; const lado = (u: number, e: number, k: number) => X + k * w * e * (0.5 + 0.16 * Math.sin(u * 9 + s + k)) * (1 - 0.6 * u) * sm(-0.05, 0.12, u) + 0.0012 * Math.sin(u * 5 + s); for (const e of [1.35, 1.05, 0.78, 0.52, 0.28]) { g.beginPath(); for (let i = 0; i <= 14; i++) g.lineTo(lado(i / 14, e, -1), Y - (L * i) / 14); for (let i = 14; i >= 0; i--) g.lineTo(lado(i / 14, e, 1), Y - (L * i) / 14); g.closePath(); g.fill(); } };
  const riscos = (N: number, X: [number, number], Y: [number, number], c: string, a: number, L = 0.02) => { for (let i = 0; i < N; i++) { const x = mix(...X, z()), y = mix(...Y, z()), t = (z() - 0.5) * 1.6 + (z() < 0.3 ? PI / 2 : 0), l = L * (0.2 + z() ** 2), q = 1 + Math.floor(z() * 3); g.strokeStyle = `rgba(${c},${a * (0.3 + 0.7 * z())})`; g.lineWidth = 0.0003 + 0.0005 * z(); for (let j = 0; j < q; j++) { const e = j * 0.0016; g.beginPath(); g.moveTo(x - Math.sin(t) * e, y + Math.cos(t) * e); g.lineTo(x + Math.cos(t) * l - Math.sin(t) * e, y + Math.sin(t) * l + Math.cos(t) * e); g.stroke(); } } };
  return { z, nuvem, mancha, desce, riscos }; };
/** tela em metros com o meio em (cx, cy) e y para cima */
const tela = (k: string, w: number, h: number, cx: number, cy: number, px: number, f: (g: G2) => void) => desenho(`bl-${k}`, w, h, px / w, (g) => { g.scale(1, -1); g.translate(-cx, -cy); f(g as G2); }, px);

// ================ O BALDE ================
const NERV = [0.052, 0.08, 0.255, 0.282], RM = 0.21, rCone = (y: number) => 0.17 + 0.175 * y;
/** a queda: amassou a boca do lado esquerdo */
const QUEDA = -0.66, afunda = (a: number, y: number) => 0.0125 * gau(volta(a - QUEDA), 0.24) * sm(0.2, 0.4, y);
/** a baqueta que errou o fundo: [giro, y, raio, fundura] */
const BAQUETA: [number, number, number, number][] = [[-0.58, 0.028, 0.011, 0.0046], [-0.2, 0.0245, 0.009, 0.0034], [0.13, 0.036, 0.0125, 0.0058], [0.3, 0.025, 0.0095, 0.0038], [0.78, 0.031, 0.0115, 0.005], [1.6, 0.03, 0.011, 0.004], [2.5, 0.03, 0.012, 0.0045], [-1.7, 0.028, 0.01, 0.004], [-2.6, 0.034, 0.01, 0.0036]];
const rBalde = (a0: number, y: number) => { const a = volta(a0); let r = rCone(y) - afunda(a, y); for (const n of NERV) r += 0.0046 * gau(y - n, 0.0062); if (y < 0.06) for (const [b, c, q, k] of BAQUETA) { const d = Math.hypot(volta(a - b) * 0.176, y - c); if (d < q * 3) r += -k * gau(d, q) + k * 0.22 * gau(d - q * 1.7, q * 0.5); }
  const x = Math.abs(volta(a - PI)) * r; return r + 0.0024 * (1 - sm(0.0062, 0.0084, x)); };
const parede: Pele = (a, y, sai) => no(rBalde(a, y) + sai, a, y);
/** linhas da malha: apertadas onde há nervura e pancada */
const YS = (() => { const L = [0.0135]; while (L[L.length - 1] < 0.3895) { const y = L[L.length - 1], d = Math.min(...NERV.map((n) => Math.abs(y + 0.002 - n))); L.push(Math.min(0.39, y + (d < 0.013 ? 0.0024 : y < 0.045 ? 0.0036 : 0.0105))); } return L; })();
const foraG = () => casca("fora", (a, v) => { const y = YS[Math.round(v * (YS.length - 1))]; return [rBalde(a, y), y]; }, 192, YS.length - 1, (_, a, y) => [a / TAU + 0.5, y / 0.4]);
const dentroG = () => casca("dentro", (a, v) => { const y = mix(0.391, 0.026, v); return [rBalde(a, y) - 0.0026, y]; }, 112, 32, (_, a, y) => [a / TAU + 0.5, y / 0.4]);
/** o fundo, visto de dentro: as pancadas da baqueta viraram calombos */
const PANCADA: [number, number, number, number][] = [[0.03, 0.05, 0.016, 0.0042], [-0.062, 0.018, 0.014, 0.0036], [0.076, -0.036, 0.013, 0.0034], [-0.02, -0.088, 0.016, 0.0044], [-0.094, -0.058, 0.012, 0.003], [0.018, 0.108, 0.013, 0.0034]];
const pFundo = perfil([[0.1735, 0.03], [0.1712, 0.0165], [0.155, 0.0145], [0, 0.0145]], 0.009);
const fundoG = () => casca("fundo", (a, v) => { const [r, y] = pFundo(v), x = r * Math.sin(a), z = r * Math.cos(a); return [Math.max(r, 1e-5), y + PANCADA.reduce((s, [p, q, w, k]) => s + k * gau(Math.hypot(x - p, z - q), w), 0)]; }, 72, 24, (r, a) => [0.5 + (r * Math.sin(a)) / 0.36, 0.5 - (r * Math.cos(a)) / 0.36]);
const RB = 0.0088, YB = 0.3917, abaR = (a: number) => rCone(0.392) + 0.0018 - afunda(a, 0.4), abaY = (a: number) => YB - 0.0038 * gau(volta(a - QUEDA - 0.05), 0.2);
/** a aba: a lata dá a volta num arame */
const abaG = () => casca("aba", (a, v) => { const f = -2.5 + v * 6.5, k = RB + 0.0004 * Math.sin(a * 11) * Math.sin(a * 4 + 1); return [abaR(a) + k * Math.cos(f), abaY(a) + k * Math.sin(f)]; }, 176, 13);

/** lascas do esmalte: [giro, y, meia largura, meia altura, dado] */
const LASCAS: [number, number, number, number, number][] = [
  [-0.6, 0.35, 0.0125, 0.0095, 1.1], [-0.76, 0.327, 0.005, 0.0065, 2.7], [-0.45, 0.362, 0.006, 0.004, 3.9], [0.14, 0.036, 0.0115, 0.0088, 5.2], [0.31, 0.024, 0.0046, 0.0042, 0.4], [-0.57, 0.0285, 0.0072, 0.0052, 6.6], [0.79, 0.032, 0.0062, 0.0074, 7.4],
  [0.4, 0.2835, 0.0105, 0.0042, 8.3], [0.44, 0.255, 0.004, 0.0028, 9.8], [-0.24, 0.081, 0.0085, 0.0036, 1.9], [1.62, 0.031, 0.0085, 0.0068, 3.3], [1.86, 0.2, 0.012, 0.0095, 4.6], [2.42, 0.283, 0.012, 0.0045, 5.9], [2.5, 0.031, 0.009, 0.007, 7.9], [-1.7, 0.03, 0.008, 0.0066, 8.8], [-1.98, 0.17, 0.0085, 0.0115, 2.2], [-2.55, 0.256, 0.0095, 0.004, 6.1], [-2.6, 0.035, 0.0075, 0.006, 9.1]];
const ORELHA = PI / 2;
/** a mão da Lia, em mm a partir do meio da palma: cinco dedos bem abertos [x, y na base, x, y na ponta, grossura] */
const DEDOS: [number, number, number, number, number][] = [[-15, -8, -37, 8, 13.5], [-13, 14, -25, 44, 12.5], [-1.5, 17, -3.5, 53, 13], [10, 15, 18, 46, 12.5], [18, 6, 34, 30, 11]];
const MAO: [number, number, number] = [0.07, 0.158, -0.16];
/** o que o tempo fez no esmalte de fora. `rel` = o mesmo desenho em altura */
const paredeT = (rel = false) => tela(`parede-${rel}`, TAU * RM, 0.4, 0, 0.2, 4096, (g) => { const { z, nuvem, mancha, desce, riscos } = pincel(g, 40), W = PI * RM, X = (a: number) => a * RM;
  g.fillStyle = rel ? "#808080" : AMAR; g.fillRect(-W, 0, 2 * W, 0.4);
  if (!rel) { const q = g.createLinearGradient(0, 0, 0, 0.4); q.addColorStop(0, "rgba(240,134,16,0.5)"); q.addColorStop(0.24, "rgba(250,160,20,0.12)"); q.addColorStop(0.62, "rgba(255,222,96,0.1)"); q.addColorStop(1, "rgba(255,206,64,0.28)"); g.fillStyle = q; g.fillRect(-W, 0, 2 * W, 0.4);
    // sujeira parada debaixo de cada nervura e da aba
    for (const n of [...NERV, 0.392]) for (let i = 0; i < 150; i++) nuvem(mix(-W, W, z()), n - 0.0085 - 0.002 * z(), 0.006 + 0.014 * z(), "128,66,20", 0.09 + 0.1 * z(), 0.3);
    for (let i = 0; i < 26; i++) nuvem(mix(-W, W, z()), 0.4 * z(), 0.02 + 0.04 * z(), z() < 0.6 ? "214,118,20" : "255,236,150", 0.14);
    // goteira: água que transbordou e secou
    for (let i = 0; i < 46; i++) desce(mix(-W, W, z()), 0.384 - 0.02 * z(), 0.05 + 0.24 * z() ** 1.6, 0.002 + 0.006 * z(), z() < 0.55 ? "255,246,214" : "168,92,30", 0.16 + 0.2 * z());
    riscos(150, [-W, W], [0.02, 0.38], "255,246,206", 0.6); riscos(90, [-W, W], [0.02, 0.38], "132,70,24", 0.4); }
  // ferrugem que chorou dos rebites e das lascas
  if (!rel) { for (const s of [-1, 1]) for (const d of [-0.02, 0, 0.02]) desce(X(s * ORELHA) + d, 0.312 + (d ? 0 : 0.01), 0.1 + 0.1 * z(), 0.007, "150,62,18", 0.62); for (const [a, y, w, h] of LASCAS) { nuvem(X(a), y, w * 2.7, "168,74,18", 0.6, 1.1); desce(X(a) + w * 0.2, y - h * 0.5, Math.min(y - 0.012, 0.03 + w * 7 * (0.5 + z())), w * 1.1, "150,62,18", 0.7); } }
  for (const [a, y, w, h, s] of LASCAS) { if (!rel) mancha(X(a), y, w * 1.42, h * 1.45, s, "#fff3cf"); mancha(X(a), y, w * 1.26, h * 1.28, s, rel ? "#303030" : "#2a1c2b"); if (!rel) mancha(X(a), y, w * 0.98, h * 0.98, s, "#8a4322"); }
  for (let i = 0; i < 90; i++) { const x = mix(-W, W, z()), y = z() < 0.5 ? 0.015 + 0.05 * z() : 0.37 * z(), r = 0.0007 + 0.0022 * z() ** 3, s = z() * 9; if (!rel) mancha(x, y, r * 1.7, r * 1.7, s, "rgba(168,74,18,0.45)"); mancha(x, y, r * 1.2, r, s, rel ? "#383838" : "#3a2020"); }
  // tinta azul: respingo miúdo em volta do derrame e um esfregão de pano
  if (!rel) for (let i = 0; i < 26; i++) { const u = i / 26, x = X(1.36 + 0.26 * u) + 0.002 * z(), y = 0.215 + 0.03 * Math.sin(u * 3) + 0.004 * z(); g.strokeStyle = `rgba(47,125,240,${0.34 * (1 - u) * z()})`; g.lineWidth = 0.003 + 0.003 * z(); g.beginPath(); g.moveTo(x, y - 0.018 + 0.01 * z()); g.quadraticCurveTo(x + 0.018, y, x + 0.03, y + 0.022 + 0.012 * z()); g.stroke(); }
  const pinga = (x: number, y: number, r: number, s: number) => { mancha(x, y, r, r * (1 + 0.5 * z()), s, rel ? "#c4c4c4" : z() < 0.7 ? TINTA : "#4a92f7", 0.5); if (!rel) { g.fillStyle = "rgba(190,222,255,0.5)"; g.beginPath(); g.arc(x - r * 0.3, y + r * 0.35, r * 0.22, 0, 7); g.fill(); } };
  for (let i = 0; i < 74; i++) { const d = z() ** 1.7, a = z() * TAU, x = X(1.0) + Math.cos(a) * d * 0.22, y = 0.15 + Math.sin(a) * d * 0.17; if (y > 0.02 && y < 0.37) pinga(x, y, 0.0009 + 0.0034 * z() ** 2.6, z() * 9); }
  for (let i = 0; i < 34; i++) pinga(mix(-W, W, z()), mix(0.03, 0.37, z()), 0.0008 + 0.0026 * z() ** 3, z() * 9);
  // a mão: tinta grossa na beira, falhada no meio, com as dobras da palma
  g.save(); g.translate(X(MAO[0]), MAO[1]); g.rotate(MAO[2]); g.scale(0.00112, 0.00112); const C = rel ? "#c2c2c2" : TINTA, forma = (k: number) => { g.lineCap = "round"; g.beginPath(); for (let i = 0; i < 60; i++) { const f = (i / 60) * TAU, e = 1 + 0.05 * Math.sin(3 * f + 1) + 0.035 * Math.sin(7 * f); g.lineTo(Math.cos(f) * (22 * e + k), Math.sin(f) * (20.5 * e + k) - 2); } g.closePath(); g.fill(); DEDOS.forEach(([a, b, c, d, w], i) => { const u = i ? 0.34 : 0.2; for (const [p, q, e] of [[u, 0.6, 0.92], [0.7, 1, 1]]) { g.lineWidth = w * e + 2 * k; g.beginPath(); g.moveTo(mix(a, c, p), mix(b, d, p)); g.lineTo(mix(a, c, q), mix(b, d, q)); g.stroke(); } }); };
  g.strokeStyle = g.fillStyle = rel ? "#d8d8d8" : "#1f63d2"; forma(0.7); g.strokeStyle = g.fillStyle = C; forma(-0.5);
  for (let i = 0; i < 900; i++) { const x = mix(-46, 44, z()), y = mix(-26, 62, z()), r = 0.25 + 0.95 * z() ** 2; g.fillStyle = rel ? "#8a8a8a" : z() < 0.7 ? "rgba(255,196,46,0.9)" : "rgba(150,196,255,0.7)"; g.beginPath(); g.ellipse(x, y, r * 1.4, r * 0.8, z() * 3, 0, 7); g.fill(); }
  g.strokeStyle = rel ? "#8a8a8a" : "rgba(255,200,60,0.85)"; g.lineWidth = 1.1; for (const L of [[[-19, 6], [-6, 9], [6, 4], [16, 9]], [[-17, -1], [-4, 1], [8, -6], [15, -12]], [[-13, 2], [-9, -8], [-10, -20]]]) { g.beginPath(); L.forEach(([x, y]) => g.lineTo(x, y)); g.stroke(); }
  nuvem(3, -6, 13, rel ? "128,128,128" : "255,190,40", 0.55); g.restore();
  if (!rel) for (const [d, L] of [[-0.011, 0.034], [0.006, 0.05], [0.014, 0.024]]) { g.strokeStyle = TINTA; g.lineCap = "round"; g.lineWidth = 0.0024; g.beginPath(); g.moveTo(X(MAO[0]) + d, MAO[1] - 0.018); g.lineTo(X(MAO[0]) + d + 0.0006, MAO[1] - 0.02 - L * 0.8); g.stroke(); g.fillStyle = TINTA; g.beginPath(); g.ellipse(X(MAO[0]) + d + 0.0006, MAO[1] - 0.02 - L * 0.8, 0.0019, 0.0028, 0, 0, 7); g.fill(); }
});
/** por dentro: anel de calcário da goteira, anel azul da tinta */
const dentroT = () => tela("dentro", TAU * RM, 0.4, 0, 0.2, 2048, (g) => { const { z, nuvem, mancha, desce, riscos } = pincel(g, 700), W = PI * RM; g.fillStyle = CREME; g.fillRect(-W, 0, 2 * W, 0.4);
  const faixa = (y0: number, y1: number, c: string, k: number, s: number) => { g.fillStyle = c; g.beginPath(); for (let i = 0; i <= 200; i++) { const a = mix(-PI, PI, i / 200); g.lineTo(a * RM, y1 + k * (Math.sin(a * 5 + s) + 0.6 * Math.sin(a * 13 + s) + 0.3 * Math.sin(a * 29))); } for (let i = 200; i >= 0; i--) { const a = mix(-PI, PI, i / 200); g.lineTo(a * RM, y0 + k * (Math.sin(a * 4 + s * 2) + 0.5 * Math.sin(a * 17))); } g.closePath(); g.fill(); };
  faixa(-0.01, 0.3, "rgba(196,176,120,0.16)", 0.0008, 1); for (const [y, h, a] of [[0.298, 0.005, 0.5], [0.287, 0.0022, 0.34], [0.274, 0.0016, 0.28], [0.246, 0.003, 0.3], [0.21, 0.0016, 0.2]]) faixa(y, y + h, `rgba(150,112,60,${a})`, 0.0009, y * 90); faixa(0.302, 0.3055, "rgba(255,255,255,0.85)", 0.0007, 3);
  faixa(-0.01, 0.124, "rgba(74,146,247,0.3)", 0.0016, 2); faixa(0.12, 0.132, TINTA, 0.0016, 2); faixa(0.1, 0.123, "rgba(47,125,240,0.45)", 0.003, 5); for (let i = 0; i < 60; i++) desce(mix(-W, W, z()), 0.128, 0.03 + 0.07 * z(), 0.004 + 0.008 * z(), "47,125,240", 0.5);
  for (let i = 0; i < 40; i++) desce(mix(-W, W, z()), 0.388, 0.03 + 0.1 * z(), 0.004 + 0.005 * z(), "150,72,24", 0.3 * z()); for (let i = 0; i < 60; i++) { const x = mix(-W, W, z()), y = mix(0.14, 0.38, z()), r = 0.001 + 0.003 * z() ** 3; mancha(x, y, r, r * 1.2, z() * 9, TINTA, 0.5); }
  for (let i = 0; i < 16; i++) { const x = mix(-W, W, z()), y = mix(0.14, 0.385, z()), r = 0.002 + 0.005 * z() ** 2; nuvem(x, y, r * 3, "160,72,20", 0.6); mancha(x, y, r, r * 0.8, z() * 9, "#40232a"); mancha(x, y, r * 0.7, r * 0.55, z() * 9, "#8a4322"); } riscos(120, [-W, W], [0.02, 0.38], "150,120,90", 0.4); });
/** o fundo: o peixe que a Lia pintou, e o esmalte estrelado nas pancadas */
const fundoT = () => tela("fundo", 0.36, 0.36, 0, 0, 1024, (g) => { const { z, nuvem, mancha, riscos } = pincel(g, 900); g.fillStyle = CREME; g.fillRect(-0.2, -0.2, 0.4, 0.4); for (let i = 0; i < 420; i++) { const a = z() * TAU, d = 0.17 - 0.006 * z(); nuvem(Math.cos(a) * d, Math.sin(a) * d, 0.012 + 0.022 * z() ** 2, z() < 0.62 ? "47,125,240" : "150,84,34", 0.09); } for (let i = 0; i < 12; i++) nuvem((z() - 0.5) * 0.26, (z() - 0.5) * 0.26, 0.03 + 0.03 * z(), "190,164,110", 0.22); riscos(60, [-0.15, 0.15], [-0.15, 0.15], "150,120,90", 0.45);
  // o canvas olha de cima, com +z do balde para baixo
  for (const [x, zz, w] of PANCADA) { const y = -zz; nuvem(x, y, w * 1.5, "150,72,24", 0.5); g.strokeStyle = "rgba(58,30,34,0.85)"; g.lineWidth = 0.0006; for (let i = 0; i < 7; i++) { const a = (i / 7) * TAU + z(), l = w * (0.6 + 0.8 * z()); g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l * 0.5, y + Math.sin(a) * l * 0.5); g.lineTo(x + Math.cos(a + 0.3 * (z() - 0.5)) * l, y + Math.sin(a + 0.3 * (z() - 0.5)) * l); g.stroke(); } mancha(x, y, w * 0.3, w * 0.26, z() * 9, "#40232a"); mancha(x, y, w * 0.19, w * 0.17, z() * 9, "#8a4322"); }
  g.save(); g.translate(0.004, 0.042); g.rotate(0.2); g.scale(0.00148, 0.00148); g.lineCap = g.lineJoin = "round"; const corpo = () => { g.beginPath(); g.moveTo(-62, 2); g.bezierCurveTo(-46, 40, 12, 46, 44, 6); g.lineTo(74, 34); g.bezierCurveTo(66, 12, 66, -10, 78, -30); g.lineTo(44, -4); g.bezierCurveTo(16, -42, -44, -40, -62, 2); g.closePath(); }; corpo(); g.fillStyle = "#58b8ff"; g.fill(); g.save(); corpo(); g.clip(); g.strokeStyle = "rgba(255,255,255,0.4)"; g.lineWidth = 3; for (let i = 0; i < 16; i++) { g.beginPath(); g.moveTo(-60 + i * 9, -44); g.quadraticCurveTo(-52 + i * 9, 0, -58 + i * 9 + 5 * z(), 44); g.stroke(); } g.restore(); g.strokeStyle = "#1f63d2"; g.lineWidth = 6.5; corpo(); g.stroke();
  g.strokeStyle = "#ff8a2a"; g.lineWidth = 6; for (const x of [-12, 6, 23]) { g.beginPath(); g.moveTo(x + 4, 21 - Math.abs(x) * 0.2); g.quadraticCurveTo(x - 9, 0, x + 4, -19 + Math.abs(x) * 0.2); g.stroke(); } g.fillStyle = "#ffffff"; g.beginPath(); g.arc(-38, 9, 8.5, 0, 7); g.fill(); g.fillStyle = "#241f33"; g.beginPath(); g.arc(-39.5, 8.5, 4.2, 0, 7); g.fill(); g.strokeStyle = "#241f33"; g.lineWidth = 3.4; g.beginPath(); g.moveTo(-55, -6); g.quadraticCurveTo(-46, -15, -36, -10); g.stroke(); g.strokeStyle = "#1f63d2"; g.lineWidth = 3.6; for (const [x, y, r] of [[-74, 22, 5], [-84, 38, 7], [-78, 58, 4]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); } g.restore(); });

// ---------------- a tinta que derramou por cima da aba ----------------
const DERR: [number, number] = [1.0, 0.27];
/** [giro, até onde desceu, meia largura, grossura] */
const FIOS: [number, number, number, number][] = [[0.765, 0.262, 0.0068, 0.003], [0.845, 0.108, 0.0108, 0.0042], [0.925, 0.302, 0.006, 0.0028], [1.018, 0.021, 0.0128, 0.0048], [1.118, 0.222, 0.0074, 0.0034], [1.215, 0.148, 0.0094, 0.0038]];
const derrameG = () => geo("bl-derrame", () => { const g = superficie("bl-derrame", (u, v) => { const w = DERR[1] * (1 + 0.07 * Math.sin(v * 8 + 1) + 0.05 * Math.sin(v * 19)), a = DERR[0] + (0.5 - u) * 2 * w, b = Math.abs(2 * u - 1), e = 0.0017 * (1 - b ** 9) * sm(0, 0.03, v) * (1 - 0.7 * sm(0.8, 1, v)) + 0.0001, c = abaR(a), y0 = abaY(a);
  if (v < 0.25) { const y = mix(0.338 + 0.012 * Math.sin(a * 17) + 0.006 * Math.sin(a * 41), y0 - 0.006, v / 0.25); return no(rBalde(a, y) - 0.0026 - e, a, y); }
  if (v < 0.68) { const f = mix(PI + 0.55, -0.95, (v - 0.25) / 0.43); return no(c + (RB + e) * Math.cos(f), a, y0 + (RB + e) * Math.sin(f)); }
  const y = mix(y0 - 0.0076, 0.3735 + 0.0014 * Math.sin(a * 23) + 0.008 * b ** 6, (v - 0.68) / 0.32), k = sm(0.66, 0.84, v); return no(mix(c + (RB + e) * Math.cos(-0.95), rBalde(a, y) + e * (1 + 0.5 * k), k), a, y); }, 72, 44).clone(); return paraFora(g, 36 + 20 * 73, no(0.3, DERR[0], 1)); });
const escorre = (i: number) => { const [a0, y1, w, e] = FIOS[i]; return geo(`bl-es${i}`, () => { const y0 = 0.3815, L = y0 - y1, s1 = 1 - (1.7 * w) / L, g = superficie(`bl-es${i}`, (u, v0) => { const v = 1 - (1 - v0) ** 1.55, d = v * L, fim = v > s1 ? Math.sqrt(Math.max(0, 1 - ((v - s1) / (1 - s1)) ** 2)) : 1, gota = gau((v - s1) * L, w * 1.5), hw = fim * (w * (0.6 + 0.4 * gota + 0.07 * Math.sin(d * 90 + i)) + 0.0165 * Math.exp(-d / 0.0115)), q = 2 * u - 1, h = mix(0.003, e * (0.55 + 0.75 * gota), sm(0.01, 0.04, d)) * Math.max(0, 1 - Math.abs(q) ** mix(9, 2, sm(0.006, 0.034, d))) ** 0.5 * Math.max(fim, 0.02), a = a0 + 0.012 * Math.sin(d * 30 + i * 2) * v, y = y0 - d; return no(rBalde(a, y) + h - 0.0002, a - (q * hw) / rCone(y), y); }, 14, Math.round(20 + L * 170)).clone(); return paraFora(g, 7 + 15 * 6, no(1, a0, 0)); }); };

// ---------------- a orelha e a alça ----------------
const YP = 0.361, orelhaF = (y: number) => 0.0014 + 0.0105 * sm(0.327, 0.343, y);
const orelhaG = (s: 1 | -1) => geo(`bl-orelha${s}`, () => superficie(`bl-orelha${s}`, (u, v) => { const y = mix(0.2965, 0.3815, v), w = mix(0.0335, 0.0205, sm(0.3, 0.62, v)) * Math.sqrt(Math.max(0, 1 - Math.abs(2 * v - 1) ** 4.5)), x = (2 * u - 1) * w, b = Math.max(Math.abs(2 * u - 1) ** 10, Math.abs(2 * v - 1) ** 14); return no(rCone(y) + orelhaF(y) + 0.0024 * (1 - 0.7 * b), s * ORELHA + x / 0.235, y); }, 26, 40, 0.0024));
/** meia alça no plano dela: [x, altura] a partir do pino */
const MEIA: XY[] = [[0.236, 0], [0.25, 0], [0.2615, 0.0035], [0.2658, 0.015], [0.2648, 0.045], [0.26, 0.078], [0.249, 0.116], [0.228, 0.155], [0.195, 0.189], [0.152, 0.215], [0.104, 0.231], [0.06, 0.2358]];
const ALTO = 0.236, aramePts: V3[] = [...MEIA.map(([x, h]): V3 => [-x, h, 0]), [0, ALTO, 0], ...MEIA.slice().reverse().map(([x, h]): V3 => [x, h + 0.0014 * Math.sin(x * 40), 0])];
const arameG = () => geo("bl-arame", () => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(aramePts.map(v3), false, "centripetal"), 132, 0.0039, 10));
/** o pegador, deitado em x: torneado, gasto no meio, com a dentada do Quase: [x em mm, giro, raio, fundura] */
const MORDE: [number, number, number, number][] = [[29, 0.3, 2.3, 3], [34.5, 0.52, 1.5, 1.9], [38.5, 0.86, 1.4, 1.8], [40, 1.24, 1.4, 1.7], [38.2, 1.62, 1.4, 1.8], [34, 1.95, 1.5, 1.9], [28.5, 2.16, 2.3, 3], [31, -0.6, 2.2, 2.8], [37, -0.85, 1.5, 1.8], [39.5, -1.25, 1.4, 1.7], [36.5, -1.7, 1.5, 1.8], [30.5, -1.95, 2.2, 2.7]];
const pPau = perfil([[0.005, -0.0585], [0.0105, -0.0582], [0.0128, -0.0555], [0.0132, -0.051], [0.0116, -0.0488], [0.0132, -0.0462], [0.0152, -0.036], [0.0162, -0.014], [0.0162, 0.014], [0.0152, 0.036], [0.0132, 0.0462], [0.0116, 0.0488], [0.0132, 0.051], [0.0128, 0.0555], [0.0105, 0.0582], [0.005, 0.0585]], 0.0016);
const rPau = (a: number, x: number) => MORDE.reduce((s, [m, b, q, k]) => { const d = Math.hypot((x - m * 0.001) * 0.62, volta(a - b) * 0.0148) * 1000; return s - 0.001 * k * gau(d, q); }, 0) - 0.0011 * gau(volta(a - RACHA(x)), 0.05) * sm(-0.05, -0.02, x) * sm(0.03, 0.01, x);
const raioPau = (x: number) => { let a = 0, b = 1; for (let k = 0; k < 14; k++) { const m = (a + b) / 2; if (pPau(m)[1] < x) a = m; else b = m; } return pPau(a)[0]; };
const RACHA = (x: number) => 0.62 + 0.14 * Math.sin(x * 90) + 0.05 * Math.sin(x * 330);
const pauG = () => casca("pau", (a, v) => { const [r, x] = pPau(v); return [r + rPau(a, x), x]; }, 80, 88);
const DEITA = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(1, 0, 0));
/** linha laranja: `n` voltas em torno de um eixo y, com nó e duas pontas */
const enrola = (r: (a: number, y: number) => number, y0: number, y1: number, n: number, a0: number, d: number): V3[] => { const N = n * 16; return Array.from({ length: N + 1 }, (_, i) => { const a = a0 + (i / 16) * TAU, y = mix(y0, y1, i / N) + d * 0.22 * Math.sin(i * 0.9) * rnd(Math.floor(i / 16) + 3); return no(r(a, y) + d * 0.42, a, y); }); };
const noG = (r: number) => geo(`bl-no${r}`, () => new THREE.TorusKnotGeometry(r, r * 0.46, 64, 8, 2, 3));

const Alca: React.FC<{ u: number }> = ({ u }) => { const t = mix(0.246, PI / 2, cl(u)); return <group position={[0, YP, 0]} rotation={[PI / 2 - t, 0, 0]}>
  <P geo={arameG()} m="aluminio" c={PRATA} o={{ m: 0.12, r: [0.2, 0.46], gasto: 0.5 }} traco={false} /><Risco geo={arameG()} k={0.7} />
  <group position={[0, ALTO, 0]} quaternion={DEITA}>
    <P geo={pauG()} m="madeira" c="#e3a765" o={{ m: 0.16, cf: 1, nf: 0.7, gasto: 0.26, sob: "#b9743c", mancha: 1, r: [0.34, 0.62], eixo: 1 }} traco={false} /><Risco geo={pauG()} k={0.8} />
    {/* o escuro da racha, que corre por baixo da linha */}
    <P geo={geo("bl-racha", () => superficie("bl-racha", (p, q) => { const x = mix(-0.047, 0.026, q), w = 0.05 * Math.sin(q * PI) ** 0.6 * (0.7 + 0.3 * Math.sin(q * 40)); return no(0.0002 + raioPau(x) + rPau(RACHA(x), x) * 0.6, RACHA(x) + (p - 0.5) * 2 * w, x); }, 4, 60))} m="borracha" c="#3a1f1a" traco={false} sh={false} />
    <Linha geo={fio("pau", () => [...enrola(() => 0.0162, -0.0235, 0.0025, 9, 0.2, 0.0031), no(0.0195, 0.75, 0.0042)], 0.0031)} />
    <P geo={noG(0.0022)} p={no(0.0192, 0.8, 0.0035)} r={[0, 0.8, 0]} m="algodao" c={LARANJA} o={{ m: 0.03, cf: 0.35 }} traco={false} />
    <Linha geo={fio("pau1", () => [no(0.019, 0.8, 0.004), no(0.023, 0.95, 0.0085), no(0.0235, 1.25, 0.0125), no(0.0195, 1.5, 0.017), no(0.0178, 1.62, 0.0235)], 0.0026)} />
    <Linha geo={fio("pau2", () => [no(0.019, 0.8, 0.004), no(0.024, 0.6, 0.007), no(0.0262, 0.32, 0.006), no(0.0268, 0.12, 0.0105)], 0.0026)} />
  </group></group>; };
const Orelha: React.FC<{ s: 1 | -1 }> = ({ s }) => { const R = (x: number, y: number, d: number) => { const a = s * ORELHA + x / 0.235; return <Rebite key={`${x}${y}`} p={no(rCone(y) + orelhaF(y) + 0.0022, a, y)} q={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), v3(no(1, a, -0.12)).normalize())} d={d} c={PRATA} />; };
  return <><P geo={orelhaG(s)} m="aluminio" c="#c3cad6" o={{ m: 0.14, r: [0.24, 0.52], gasto: 0.7, lado: THREE.DoubleSide, sem: s * 0.2 + 0.3 }} traco={false} />{R(-0.0185, 0.3145, 0.0125)}{R(0.0185, 0.3145, 0.0125)}
    <group position={no(rCone(YP) + orelhaF(YP) + 0.0026, s * ORELHA, YP)} rotation={[PI / 2, 0, -s * ORELHA]}><Torno pts={[[0.0046, -0.001], [0.0052, 0.0013], [0.0075, 0.0018], [0.0092, 0.0007], [0.0095, -0.001]]} rd={0.0008} seg={32} m="latao" c="#e2b34c" o={{ m: 0.1 }} traco={false} /></group></>; };

/** água ou tinta: espelho com um anel do último pingo e a beira que sobe na lata */
const nivelG = () => casca("nivel", (a, v) => { const y = 0.3, r = Math.max(1e-5, (rBalde(a, y) - 0.0026) * (1 - v)), x = r * Math.sin(a) - 0.05, z = r * Math.cos(a) + 0.03, d = Math.hypot(x, z); return [r, y + 0.0022 * gau(v, 0.018) + 0.00085 * Math.cos(d * 210) * Math.exp(-d * 13)]; }, 72, 40);
/** a lata clara espelhada na beira da água: um véu que some para o meio (recebe a luz da cena) */
const ESPELHO = new THREE.MeshLambertMaterial({ vertexColors: true, transparent: true, depthWrite: false });
const reflexoG = () => geo("bl-reflexo", () => { const pos: number[] = [], C: number[] = [], ix: number[] = [], N = 72, M = 8; for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) { const a = (i / N) * TAU, k = j / M, r = (rBalde(a, 0.3) - 0.0036) * mix(0.62 + 0.03 * Math.sin(a * 6) + 0.02 * Math.sin(a * 11 + 1), 1, k); pos.push(...no(r, a, 0.3016)); C.push(1, 0.95, 0.84, 0.62 * sm(0, 1, k) ** 1.2); if (i < N && j < M) { const o = j * (N + 1) + i; ix.push(o, o + N + 1, o + 1, o + 1, o + N + 1, o + N + 2); } } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(C, 4)); g.setIndex(ix); g.computeVertexNormals(); return paraFora(g, 200, [0, 1, 0]); });
const cascoB = () => geo("bl-casco", () => new THREE.LatheGeometry(([[0, 0], [0.176, 0], [0.178, 0.012], [0.247, 0.388], [0.2465, 0.398], [0, 0.4]] as XY[]).map(([x, y]) => new THREE.Vector2(Math.max(x, 1e-5), y)), 72));

/** o balde. Origem no centro do fundo, no chão; 0,40 de altura. `alca` 0 = deitada na aba, 1 = em pé (o meio do pegador fica em y = 0,597); `cheio` = cor do que tem dentro */
export const BaldeNovo: React.FC<{ p?: V3; r?: V3; s?: number; /** cor do que tem dentro; sem cor = vazio */ cheio?: string; /** 0 = alça deitada na borda, 1 = em pé (na mão) */ alca?: number }> = ({ p, r, s = 1, cheio, alca = 0 }) => {
  const esm: OpM = { sob: "#7a4426", gasto: 0.32, lasca: 0.07, mancha: 0.7, r: [0.13, 0.4], sem: 0.21 };
  return <group position={p} rotation={r} scale={s}>
    <Risco geo={cascoB()} />
    <P geo={foraG()} m="esmalte" o={{ ...esm, map: paredeT(), bump: paredeT(true), poeira: 0.5 }} traco={false} />
    <Torno pts={[[0.152, 0.012], [0.16, 0], [0.1735, 0], [0.1778, 0.0062], [0.1766, 0.0128], [0.1715, 0.0158]]} rd={0.004} seg={96} m="esmalte" c="#f5b01c" o={{ ...esm, gasto: 0.9, lasca: 0.34, poeira: 0.6, sem: 0.7 }} traco={false} />
    <P geo={dentroG()} m="esmalte" o={{ ...esm, map: dentroT(), gasto: 0, lasca: 0, sem: 0.5 }} traco={false} />
    <P geo={fundoG()} m="esmalte" o={{ ...esm, map: fundoT(), gasto: 0, lasca: 0, sem: 0.9 }} traco={false} />
    <P geo={abaG()} m="esmalte" c={ABA} o={{ ...esm, sob: "#8b93a3", gasto: 0.5, lasca: 0.17, m: 0.4, sem: 0.33 }} traco={false} />
    {LASCAS.map(([a, y, w, h, k], i) => <P key={i} geo={colado(`l${i}`, parede, [a, y], (f) => [(Math.sin(f) * w * 0.86 * torto(f, k)) / rCone(y), Math.cos(f) * h * 0.86 * torto(f, k)], (v) => 0.00035 - 0.0002 * v ** 6, 28, 3)} m="ferrugem" c={i % 3 ? "#c06a34" : "#a8552c"} o={{ m: 0.09, sem: i * 0.17 }} traco={false} sh={false} />)}
    <P geo={derrameG()} m="plasticoBrilho" c={TINTA} o={{ m: 0.14, nf: 0.4, r: [0.14, 0.4], gasto: 0.1, varia: 0.16, vz: [0.55, 0.14] }} traco={false} />
    {FIOS.map((_, i) => <P key={i} geo={escorre(i)} m="plasticoBrilho" c={TINTA} o={{ m: 0.14, nf: 0.4, r: [0.14, 0.4], gasto: 0, varia: 0.16, vz: [0.55, 0.14] }} traco={false} />)}
    <Orelha s={1} /><Orelha s={-1} />
    <Alca u={alca} />
    {cheio ? <><P geo={nivelG()} m="liso" c={cheio} o={{ r: [0.02, 0.07], vz: [1, 0.02], cf: 0, nf: 0, gasto: 0, varia: 0.04, mancha: 0, op: 0.9 }} traco={false} sh={false} ordem={1} /><mesh geometry={reflexoG()} material={ESPELHO} renderOrder={2} /></> : null}
  </group>; };

// ================ O REGADOR ================
const AZUL = "#3fa4f5", FAIXA = "#1f6fc4", CRIVO = "#ffc92f", ROSA = "#ff6fa3", ZINCO = "#aeb7c5", LATA = "#9fa8b6", YR = 0.38, RR = 0.12;
const EMENDA = -0.62;
/** o corpo: y de −0,38 a −0,14; a faixa é estampada para fora */
const rReg = (a: number, y: number) => { const e = Math.abs(volta(a - EMENDA)) * RR, d = Math.hypot(volta(a + 0.05) * RR, y + 0.352); return RR - 0.0012 * sm(-0.36, -0.14, y) + 0.0036 * gau(y + 0.349, 0.005) + 0.0036 * gau(y + 0.161, 0.005) + 0.0031 * sm(-0.2205, -0.2175, y) * sm(-0.1795, -0.1825, y) + 0.0017 * (1 - sm(0.0058, 0.0074, e)) - 0.0052 * gau(d, 0.024) - 0.004 * gau(Math.hypot(volta(a - 2.4) * RR, y + 0.27), 0.026); };
const lataR: Pele = (a, y, sai) => no(rReg(a, y) + sai, a, y);
const YR2 = (() => { const L = [-0.372]; while (L[L.length - 1] < -0.1435) { const y = L[L.length - 1], d = Math.min(Math.abs(y + 0.349), Math.abs(y + 0.161), Math.abs(y + 0.219) + 0.005, Math.abs(y + 0.181) + 0.005); L.push(Math.min(-0.143, y + (d < 0.011 ? 0.0017 : 0.0068))); } return L; })();
const uvR = (_: number, a: number, y: number): XY => [a / TAU + 0.5, (y + YR) / 0.24];
const corpoR = () => casca("reg", (a, v) => { const y = YR2[Math.round(v * (YR2.length - 1))]; return [rReg(a, y), y]; }, 180, YR2.length - 1, uvR);
/** onde a tinta saiu e aparece a lata zincada: [giro, y, meia largura, meia altura, dado] */
const GASTO: [number, number, number, number, number][] = [[-0.1, -0.349, 0.011, 0.0035, 1.4], [0.16, -0.345, 0.004, 0.0052, 3.1], [1.0, -0.348, 0.008, 0.003, 5.4], [0.85, -0.222, 0.0075, 0.0036, 2.2], [-0.25, -0.179, 0.0065, 0.003, 6.7], [0.55, -0.161, 0.0095, 0.0032, 8.1], [-0.95, -0.27, 0.0062, 0.0085, 4.4], [1.95, -0.3, 0.009, 0.007, 7.2], [2.4, -0.268, 0.009, 0.0075, 9.3], [3.02, -0.349, 0.0095, 0.0036, 0.9], [-2.3, -0.219, 0.008, 0.0035, 5.8], [-1.9, -0.161, 0.009, 0.0032, 2.9]];
const corpoT = () => tela("reg", TAU * RR, 0.24, 0, -0.26, 3072, (g) => { const { z, nuvem, mancha, desce, riscos } = pincel(g, 2100), W = PI * RR, X = (a: number) => a * RR; g.fillStyle = AZUL; g.fillRect(-W, -0.38, 2 * W, 0.24);
  const q = g.createLinearGradient(0, -0.38, 0, -0.14); q.addColorStop(0, "rgba(16,76,170,0.5)"); q.addColorStop(0.35, "rgba(30,110,210,0.12)"); q.addColorStop(0.8, "rgba(150,216,255,0.16)"); q.addColorStop(1, "rgba(186,232,255,0.36)"); g.fillStyle = q; g.fillRect(-W, -0.38, 2 * W, 0.24);
  for (let i = 0; i < 30; i++) nuvem(mix(-W, W, z()), mix(-0.38, -0.14, z()), 0.015 + 0.03 * z(), z() < 0.5 ? "20,92,196" : "166,224,255", 0.16);
  // a faixa, repassada a pincel: a beira não é reta
  g.fillStyle = FAIXA; g.beginPath(); for (let i = 0; i <= 160; i++) { const a = mix(-PI, PI, i / 160); g.lineTo(X(a), -0.1818 + 0.0007 * Math.sin(a * 9) + 0.0005 * Math.sin(a * 31)); } for (let i = 160; i >= 0; i--) { const a = mix(-PI, PI, i / 160); g.lineTo(X(a), -0.2182 + 0.0007 * Math.sin(a * 7 + 1) + 0.0005 * Math.sin(a * 27)); } g.closePath(); g.fill(); for (let i = 0; i < 120; i++) { const x = mix(-W, W, z()), y = mix(-0.216, -0.184, z()); g.strokeStyle = z() < 0.5 ? "rgba(70,150,235,0.3)" : "rgba(12,58,130,0.3)"; g.lineWidth = 0.0006 + 0.0008 * z(); g.beginPath(); g.moveTo(x, y); g.lineTo(x + 0.03 + 0.05 * z(), y + 0.001 * (z() - 0.5)); g.stroke(); }
  // água dura que desce da boca, limo que sobe do pé
  for (let i = 0; i < 34; i++) desce(mix(-W, W, z()), -0.14 - 0.03 * z(), 0.03 + 0.12 * z() ** 1.5, 0.003 + 0.007 * z() ** 2, z() < 0.7 ? "232,248,255" : "120,86,50", 0.22 + 0.2 * z());
  for (let i = 0; i < 130; i++) { const u = z(), x = z() < 0.5 ? X(EMENDA) + (z() - 0.5) * 0.09 : mix(-W, W, z()), k = gau(x - X(EMENDA), 0.07); nuvem(x, -0.378 + (0.012 + 0.03 * k) * u, 0.005 + 0.012 * z(), z() < 0.75 ? "74,128,44" : "104,70,40", 0.3 + 0.25 * k); } for (let i = 0; i < 40; i++) nuvem(X(EMENDA) + (z() < 0.5 ? -1 : 1) * (0.007 + 0.003 * z()), -0.375 + 0.12 * z() ** 1.8, 0.004 + 0.005 * z(), "66,120,42", 0.5);
  // barro que a rega espirrou
  for (let i = 0; i < 150; i++) { const x = mix(-W, W, z()), y = -0.378 + 0.075 * z() ** 2.2, r = 0.0006 + 0.0026 * z() ** 3; mancha(x, y, r, r * (1 + z()), z() * 9, z() < 0.6 ? "rgba(112,70,42,0.85)" : "rgba(146,96,58,0.7)", 0.7); }
  riscos(130, [-W, W], [-0.375, -0.145], "214,240,255", 0.55, 0.016); riscos(60, [-W, W], [-0.375, -0.145], "14,60,130", 0.45, 0.016);
  for (const [a, y, w, h, s] of GASTO) { desce(X(a), y, 0.02 + 0.02 * z(), w * 0.8, "150,84,40", 0.45); mancha(X(a), y, w * 1.3, h * 1.36, s, "#154f97"); mancha(X(a), y, w * 1.06, h * 1.1, s, "#8d7a78"); } for (let i = 0; i < 60; i++) { const x = mix(-W, W, z()), y = mix(-0.375, -0.145, z()), r = 0.0005 + 0.0013 * z() ** 2; mancha(x, y, r * 1.4, r * 1.2, z() * 9, "#1a5aa6"); mancha(x, y, r, r * 0.8, z() * 9, "#aeb8c6"); }
  // a Lia limpou o dedo
  for (const [a, y, r] of [[0.93, -0.292, 0.1], [0.99, -0.281, 0.35]]) { g.strokeStyle = "rgba(255,111,163,0.6)"; for (let i = 0; i < 6; i++) { g.lineWidth = 0.0011; g.beginPath(); g.moveTo(X(a) + i * 0.0016, y); g.lineTo(X(a) + i * 0.0016 + 0.02 * (0.6 + 0.4 * z()), y + r * 0.02 + 0.001 * z()); g.stroke(); } } });
/** dedada: beira grossa, meio fino, como tinta empurrada com o dedo */
const dedada = (e: number) => (v: number) => e * (0.74 + 0.26 * gau(v - 0.74, 0.26)) * (v > 0.99 ? 0.1 : 1);
const toque = (k: string, a: number, y: number, rx: number, ry: number, giro: number, s: number, e = 0.0016, alto?: (v: number) => number) => colado(k, lataR, [a, y], (f) => { const t = torto(f, s, 0.32), x = Math.sin(f) * rx * t, w = Math.cos(f) * ry * t; return [(x * Math.cos(giro) - w * Math.sin(giro)) / RR, x * Math.sin(giro) + w * Math.cos(giro)]; }, alto ?? dedada(e), 32, 7);
const Toque: React.FC<{ g: THREE.BufferGeometry; c: string }> = ({ g, c }) => <P geo={g} m="plasticoBrilho" c={c} o={{ m: 0.06, r: [0.24, 0.5], gasto: 0.1, nf: 0.3, varia: 0.12, vz: [0.35, 0.2] }} traco={false} sh={false} />;
/** a flor da Lia no lado +z; no lado −z, a pata do Quase com a mesma tinta */
const FLOR: XY = [0.42, -0.264], PATA: XY = [PI - 0.1, -0.272];
const Pinturas: React.FC = () => { const pt = (k: string, c: XY, dx: number, dy: number, rx: number, ry: number, g: number, s: number, cor: string) => <Toque key={k} g={toque(k, c[0] + dx / RR, c[1] + dy, rx, ry, g, s, 0.0016, rx < 0.0055 ? (v) => 0.0013 * (1 - 0.92 * v ** 5) : undefined)} c={cor} />;
  return <>
    {[[0.001, -0.052, 0.0031, 0.02, 0.05], [0.0036, -0.079, 0.0028, 0.013, 0.12]].map(([x, y, a, b, g], i) => pt(`caule${i}`, FLOR, x, y, a, b, g, i + 2, "#35a853"))}
    {pt("fl1", FLOR, 0.015, -0.064, 0.0052, 0.0125, -0.95, 1.2, "#4cc065")}{pt("fl2", FLOR, -0.0115, -0.071, 0.0048, 0.0115, 1.05, 4.1, "#4cc065")}
    {Array.from({ length: 6 }, (_, i) => { const g = (i / 6) * TAU + 0.12 + 0.12 * (rnd(i + 5) - 0.5), d = 0.0225 + 0.002 * rnd(i); return pt(`pet${i}`, FLOR, -Math.sin(g) * d, Math.cos(g) * d, 0.0094 + 0.001 * rnd(i + 9), 0.0135, g, i * 1.3, i === 4 ? "#ff87b3" : ROSA); })}
    {pt("miolo", FLOR, 0, 0, 0.0105, 0.0102, 0, 7, "#ffd23f")}
    {pt("pata", PATA, 0, -0.008, 0.0165, 0.0135, 0, 1.9, ROSA)}{([[-0.0205, 0.009, 0.3], [-0.0075, 0.019, 0.1], [0.0075, 0.019, -0.1], [0.0205, 0.009, -0.3]] as const).map(([x, y, g], i) => pt(`dedo${i}`, PATA, x, y, 0.0058, 0.0082, g, i * 2.2, ROSA))}
  </>; };

// ---------------- alça em arco com volta ----------------
const ARCO: XY[] = [[0.084, -0.122], [0.0865, -0.1], [0.078, -0.062], [0.054, -0.024], [0.02, -0.003], [-0.02, 0.001], [-0.066, -0.01], [-0.11, -0.042], [-0.142, -0.092], [-0.155, -0.15], [-0.148, -0.205], [-0.13, -0.246], [-0.1235, -0.272], [-0.128, -0.298], [-0.144, -0.309], [-0.1585, -0.3], [-0.159, -0.2845], [-0.149, -0.279]];
const arcoC = new THREE.CatmullRomCurve3(ARCO.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, "centripetal");
/** fita de lata dobrada: beiras enroladas, larga e chata nos pés, grossa onde a mão pega. t = 0..1, q = giro da seção (0 = lado de fora do arco) */
const fita: Pele = (t0, q, sai) => { const t = cl(t0, 0, 1), c = arcoC.getPointAt(t), T = arcoC.getTangentAt(t), pe = Math.max(gau(t, 0.05), gau(t - 0.845, 0.035)), fim = 1 - 0.45 * sm(0.87, 1, t), L = (0.0245 + 0.007 * pe) * fim * 0.5, e = (0.0135 - 0.0075 * pe) * mix(1, 0.62, sm(0.7, 0.9, t)) * 0.5, s = Math.sin(q), k = Math.cos(q), h = Math.sign(k) * Math.abs(k) ** 0.7 * e * (0.72 + 0.42 * Math.abs(s) ** 3) + k * sai, w = Math.sign(s) * Math.abs(s) ** 0.8 * L + s * sai; return [c.x + T.y * h, c.y - T.x * h, w]; };
const fitaG = () => geo("bl-fita", () => { const g = superficie("bl-fita", (u, v) => { const t = (v * 98 - 1) / 96; if (t < 0 || t > 1) { const c = arcoC.getPointAt(cl(t)); return [c.x, c.y, 0]; } return fita(t, u * TAU, 0); }, 22, 98).clone(), a = fita(0.3, 0, 0), b = fita(0.3, 0, 0.01); return paraFora(g, 23 * 30, [b[0] - a[0], b[1] - a[1], 0]); });

// ---------------- bico, crivo ----------------
const RZ = Math.atan2(0.26, 0.22), BI: V3 = [0.1, -0.32, 0], LB = 0.324, cR = Math.cos(RZ), sR = Math.sin(RZ);
/** do bico para o regador: y corre pelo bico; x aponta para baixo */
const doBico = ([x, y, z]: V3): V3 => [BI[0] + x * cR + y * sR, BI[1] - x * sR + y * cR, z];
const rBico = (a: number, s: number) => mix(0.0285, 0.0192, cl(s / LB)) + 0.009 * Math.exp(-Math.max(0, s - 0.028) / 0.011) + 0.0013 * gau(volta(a - 0.9), 0.13) + 0.0016 * gau(s - 0.3, 0.004) - 0.0028 * gau(volta(a + 0.5), 0.5) * gau(s - 0.13, 0.017);
const bicoP: Pele = (a, s, sai) => no(rBico(a, s) + sai, a, s);
const bicoG = () => casca("bico", (a, v) => { const s = LB * v; return [rBico(a, s), s]; }, 48, 50);
/** a solda: o cordão torto onde o bico encontra o corpo */
const solda = () => geo("bl-solda", () => { const n = 48, M = 7, pts = Array.from({ length: n }, (_, i) => { const a = (i / n) * TAU; let s0 = -0.02, s1 = 0.12; for (let k = 0; k < 26; k++) { const s = (s0 + s1) / 2, p = doBico(no(rBico(a, s) + 0.001, a, s)); if (Math.hypot(p[0], p[2]) < RR + 0.0014) s0 = s; else s1 = s; } return v3(doBico(no(rBico(a, s0) + 0.0008, a, s0))); }), cv = new THREE.CatmullRomCurve3(pts, true, "centripetal"), N = 130, pos: number[] = [], ix: number[] = []; for (let i = 0; i <= N; i++) { const c = cv.getPointAt((i % N) / N), T = cv.getTangentAt((i % N) / N), R0 = new THREE.Vector3(c.x, 0, c.z).normalize(), B = T.clone().cross(R0).normalize(), k = (i % N) * 0.9, r = 0.0038 * (1 + 0.09 * Math.sin(k * 0.8) + 0.24 * Math.sin((i / N) * TAU * 7 + 1) * Math.sin((i / N) * TAU * 3) + 0.1 * rnd(i % N)); for (let j = 0; j <= M; j++) { const a = (j / M) * TAU; pos.push(c.x + r * (Math.cos(a) * R0.x + Math.sin(a) * B.x), c.y + r * (Math.cos(a) * R0.y + Math.sin(a) * B.y), c.z + r * (Math.cos(a) * R0.z + Math.sin(a) * B.z)); if (i < N && j < M) { const o = i * (M + 1) + j; ix.push(o, o + 1, o + M + 1, o + 1, o + M + 2, o + M + 1); } } } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(ix); g.computeVertexNormals(); const c = cv.getPointAt(0); return paraFora(g, 0, [c.x, 0, c.z]); });
/** torrão, tufo: bolinha torta, em escala 1 */
const bolota = () => geo("bl-bolota", () => { const g = new THREE.SphereGeometry(1, 12, 9), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i), z = a.getZ(i), k = 1 + 0.17 * Math.sin(x * 5 + y * 3) + 0.15 * Math.sin(z * 6 + x * 2) + 0.1 * Math.sin(y * 9 + z * 7); a.setXYZ(i, x * k, y * k, z * k); } g.computeVertexNormals(); return g; });
const RC = 0.0452, domo = (r: number) => 0.0172 + 0.0082 * (1 - (r / RC) ** 2), RF = 0.0027;
const FUROS: XY[] = [[0, 0], ...[[6, 0.0118], [12, 0.0234], [18, 0.0352]].flatMap(([n, r], j) => Array.from({ length: n }, (_, i): XY => { const a = (i / n) * TAU + j * 0.26; return [r * Math.cos(a) + 0.0006 * (rnd(i + j * 20) - 0.5), r * Math.sin(a) + 0.0006 * (rnd(i + j * 20 + 7) - 0.5)]; }))];
/** o furo de onde nasceu o broto: o mais alto do crivo, um pouco para +z */
const BROTO = FUROS.reduce((m, [x, z], i) => (Math.hypot(x + 0.03, z - 0.017) < Math.hypot(FUROS[m][0] + 0.03, FUROS[m][1] - 0.017) ? i : m), 0), TAPADO = [BROTO, 3, 9, 10, 22, 23, 24, 33].filter((x, i, l) => l.indexOf(x) === i);
/** a chapa furada: domo com furos de verdade (dá para ver o escuro dentro) */
const chapaG = () => geo("bl-crivo", () => { const roda = (r: number, n: number, x = 0, y = 0, s = 1) => Array.from({ length: n }, (_, i) => new THREE.Vector2(x + r * Math.cos((s * i * TAU) / n), y + r * Math.sin((s * i * TAU) / n))), sh = new THREE.Shape(roda(RC, 72)); FUROS.forEach(([x, z]) => sh.holes.push(new THREE.Path(roda(RF, 12, x, -z, -1)))); const g = new THREE.ShapeGeometry(sh), a = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < a.count; i++) { const x = a.getX(i), z = -a.getY(i), k = (2 * 0.0082) / RC ** 2, v = new THREE.Vector3(x * k, 1, z * k).normalize(); a.setXYZ(i, x, domo(Math.hypot(x, z)), z); n.setXYZ(i, v.x, v.y, v.z); } return g; });
/** a rebarba de cada furo, virada para fora, e a parede dele */
const rebarbas = () => geo("bl-rebarba", () => junta(FUROS.map(([x, z]) => { const r = Math.hypot(x, z), g = new THREE.LatheGeometry([[RF * 1.7, -0.0003], [RF * 1.42, 0.0009], [RF * 1.16, 0.0013], [RF, 0.0006], [RF * 0.97, -0.0004]].map(([p, q]) => new THREE.Vector2(p, q)), 12); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3((x * 2 * 0.0082) / RC ** 2, 1, (z * 2 * 0.0082) / RC ** 2).normalize())); g.translate(x, domo(r), z); return g; })));
const pCrivo = perfil([[0.0202, -0.034], [0.0228, -0.032], [0.0228, -0.0205], [0.0262, -0.0135], [0.0435, 0.0075], [0.0478, 0.0105], [0.0506, 0.012], [0.0514, 0.0158], [0.0502, 0.0198], [0.0476, 0.0212], [0.0452, 0.0186], [0.0445, 0.0165]], 0.0022);
const crivoG = () => casca("cone", (a, v) => { const [r, y] = pCrivo(v), g = sm(0.0112, 0.0128, y) * (r > 0.0485 ? 1 : 0); return [r - 0.0011 * g * (0.5 - 0.5 * Math.cos(a * 28)) ** 2 - 0.0034 * gau(volta(a - 0.5), 0.3) * sm(0.03, 0.05, r), y]; }, 168, 28);
/** duas folhinhas abertas, ainda com cara de semente */
const folhinha = () => geo("bl-folhinha", () => superficie("bl-folhinha", (u, v) => { const w = 0.0074 * Math.sqrt(Math.max(0.0004, 1 - (1.93 * v - 0.94) ** 2)), x = (2 * u - 1) * w; return [x, 0.0052 * Math.sin(v * 2.4) + 12 * x * x - 0.003 * v * v, 0.0215 * v]; }, 10, 14, 0.0007));
const Crivo: React.FC = () => { const [bx, bz] = FUROS[BROTO], by = domo(Math.hypot(bx, bz)); return <group position={[0.375, -0.085, 0]} rotation={[0, 0, -RZ]}>
  <P geo={crivoG()} m="metalPintado" c={CRIVO} o={{ m: 0.3, gasto: 0.34, lasca: 0.2, sob: "#b08a5a", sem: 0.44 }} traco={false} /><Risco geo={geo("bl-crivoc", () => new THREE.LatheGeometry(([[0, -0.034], [0.0228, -0.032], [0.0228, -0.0205], [0.0435, 0.0075], [0.0512, 0.0125], [0.0505, 0.0205], [0, 0.026]] as XY[]).map(([x, y]) => new THREE.Vector2(Math.max(x, 1e-5), y)), 48))} />
  <P geo={chapaG()} m="metalPintado" c={CRIVO} o={{ m: 0.2, gasto: 0.4, lasca: 0.26, sob: "#a89a8c", sem: 0.13, lado: THREE.DoubleSide }} traco={false} />
  <P geo={rebarbas()} m="latao" c="#f0b638" o={{ m: 0.06, r: [0.24, 0.5], lado: THREE.DoubleSide }} traco={false} sh={false} />
  <Torno pts={[[0.0444, 0.0148], [0.034, 0.0175], [0.02, 0.0205], [0, 0.0218]]} rd={0.006} seg={48} m="borracha" c="#120d16" o={{ gasto: 0, mancha: 0 }} traco={false} sh={false} />
  <Copias geo={bolota()} ms={TAPADO.map((i, k): [V3, V3, V3, string] => { const [x, z] = FUROS[i]; return [[x, domo(Math.hypot(x, z)) - 0.0002, z], [k, k * 2.1, 0], [0.0031 + 0.0008 * rnd(k), 0.0021 + 0.001 * rnd(k + 4), 0.0032], k % 2 ? "#ffffff" : "#d8c0ac"]; })} m="terra" c="#7a4a30" o={{ m: 0.12 }} />
  {/* o broto: o caule sobe reto para o céu, seja qual for a inclinação do crivo */}
  <group position={[bx, by, bz]} rotation={[0, 0, RZ]}><Cano pts={[[0, -0.001, 0], [0.0012, 0.006, 0.0006], [-0.0008, 0.0155, 0.0022], [0.0012, 0.0265, 0.0022]]} d={0.0025} m="folha" c="#a6d65a" o={{ m: 0.05 }} traco={false} />{[1.05, 1.05 + PI - 0.4].map((a, i) => <P key={i} geo={folhinha()} p={[0.0012, 0.0258, 0.0022]} r={[0, a, 0]} s={i ? 0.82 : 1} m="folha" c={i ? "#6cc644" : "#5dbb3c"} o={{ m: 0.05, lado: THREE.DoubleSide }} traco={false} />)}</group>
</group>; };

// ---------------- meia-tampa, reforço, limo ----------------
const XT = -0.004, tampaF = (x: number, z: number) => -0.1405 + 0.0275 * Math.max(0, 1 - (x * x + z * z) / 0.1175 ** 2) ** 0.75;
const tampaP = (u: number, v: number): V3 => { const z = 0.1174 * Math.sin((u - 0.5) * PI * 0.985), x0 = XT + 0.022 * (1 - (z / 0.1174) ** 2), x = mix(x0, Math.sqrt(Math.max(0, 0.1175 ** 2 - z * z)), v); return [x, tampaF(x, z), z]; };
const tampaG = () => geo("bl-tampa", () => { const g = superficie("bl-tampa", (u, v) => tampaP(u, v), 40, 14, 0).clone(); return paraFora(g, 20 + 41 * 5, [0, 1, 0]); });
/** a barrinha que segura o bico: chapa dobrada em S, da boca do corpo até o meio do bico */
const REF: V3[] = [[0.112, -0.152, 0], [0.13, -0.147, 0], [0.16, -0.153, 0], [0.196, -0.163, 0], [0.222, -0.1665, 0], [0.24, -0.1645, 0]];
const SREF = 0.205;
/** limo: [giro, y, tamanho] ao pé e subindo pela emenda; e na solda do bico */
const limo = (() => { const L: [V3, V3, V3, string][] = []; const poe = (p: V3, a: number, s: number, i: number) => L.push([p, [0.7 * (rnd(i + 5) - 0.5), a, 0.9 * (rnd(i + 6) - 0.5)], [s * (0.8 + 1.1 * rnd(i)), s * (0.6 + 0.7 * rnd(i + 1)), s * (0.45 + 0.4 * rnd(i + 2))], ["#4c8030", "#5f9336", "#3b6a28", "#7aa644", "#33592a"][Math.floor(rnd(i + 3) * 5)]]);
  // tufos: cada um tem um meio e se espalha em volta; onde não há tufo, não há limo
  [[EMENDA + 0.02, 1.5], [EMENDA - 0.3, 0.9], [EMENDA + 0.34, 0.8], [EMENDA - 0.62, 0.55], [EMENDA + 0.8, 0.45], [2.7, 0.8], [-2.35, 0.6]].forEach(([m, k], t) => { for (let i = 0; i < 30 * k; i++) { const n = t * 60 + i, d = (rnd(n * 3) - rnd(n * 5 + 1)) * 0.27 * k, y = -0.3712 + 0.016 * k * rnd(n + 9) ** 2.2 * gau(d, 0.13); poe(no(rReg(m + d, y) + (y < -0.368 ? 0.0052 : 0.0008), m + d, y), m + d, 0.0016 + 0.0027 * rnd(n + 70) ** 2, n); } });
  for (let i = 0; i < 54; i++) { const h = rnd(i * 7 + 2) ** 1.7, y = -0.369 + 0.08 * h, l = i % 3 ? 1 : -1, a = EMENDA + l * (0.07 + 0.03 * rnd(i + 4) * (1 - h)); poe(no(rReg(a, y) + 0.0005, a, y), a, (0.0014 + 0.0024 * rnd(i + 90) ** 2) * (1 - 0.4 * h), i + 700); }
  for (let i = 0; i < 40; i++) { const a = PI / 2 + [-0.85, 0.15, 0.75][i % 3] + (rnd(i * 3 + 9) - rnd(i * 5 + 2)) * 0.45; let s = -0.02; for (let k = 0; k < 90; k++) { const p = doBico(no(rBico(a, s) + 0.003, a, s)); if (Math.hypot(p[0], p[2]) > RR + 0.0042) break; s += 0.0013; } poe(doBico(no(rBico(a, s) + 0.0014, a, s + 0.004 * rnd(i + 8))), PI / 2, 0.0013 + 0.0026 * rnd(i + 30) ** 2, i + 900); } return L; })();
const cascoR = () => geo("bl-cascor", () => new THREE.LatheGeometry(([[0, -0.38], [0.123, -0.38], [0.124, -0.37], [0.1225, -0.14], [0.08, -0.124], [0, -0.115]] as XY[]).map(([x, y]) => new THREE.Vector2(Math.max(x, 1e-5), y)), 56));

/** o regador. Origem = a mão no alto da alça; +x é o bico; o crivo fica em (0,375; −0,085; 0) e o fundo em y = −0,38 */
export const RegadorNovo: React.FC<{ p?: V3; r?: V3; s?: number }> = ({ p, r, s = 1 }) => { const tinta: OpM = { m: 0.3, gasto: 0.5, lasca: 0.12, sob: "#b9c2cf" }, zin: OpM = { m: 0.12, r: [0.3, 0.6], gasto: 0.3 }, /** zinco velho, fosco: não estoura na luz */ nua: OpM = { m: 0.1, r: [0.42, 0.7], gasto: 0, lasca: 0, varia: 0.24, cf: 0.5, vz: [0.1, 0.4] }, tR = v3([0, 1, 0]), pe = (t: number, z: number, d = 0.0105) => { const a = fita(t, 0, 0), b = fita(t, 0, 0.01), n = v3([b[0] - a[0], b[1] - a[1], 0]).normalize(); return <Rebite key={`${t}${z}`} p={[a[0], a[1], z]} q={new THREE.Quaternion().setFromUnitVectors(tR, n)} d={d} c={PRATA} />; };
  return <group position={p} rotation={r} scale={s}>
    <Risco geo={cascoR()} />
    <P geo={corpoR()} m="metalPintado" o={{ ...tinta, map: corpoT(), lasca: 0.05, poeira: 0.4, sem: 0.27 }} traco={false} />
    {GASTO.map(([a, y, w, h, k], i) => <P key={i} geo={colado(`g${i}`, lataR, [a, y], (f) => [(Math.sin(f) * w * 0.92 * torto(f, k)) / RR, Math.cos(f) * h * 0.92 * torto(f, k)], (v) => 0.0003 - 0.0002 * v ** 6, 28, 3)} m={i % 4 === 2 ? "ferrugem" : "metalPintado"} c={i % 4 === 2 ? "#b8683a" : LATA} o={i % 4 === 2 ? { m: 0.1, sem: i * 0.13 } : { ...nua, sem: i * 0.13 }} traco={false} sh={false} />)}
    {/* pé recravado e a boca enrolada no arame */}
    <Torno pts={[[0.108, -0.374], [0.1175, -0.3795], [0.1215, -0.38], [0.1252, -0.3778], [0.126, -0.3735], [0.1244, -0.3702], [0.1198, -0.3692]]} rd={0.0016} seg={72} m="aluminio" c="#b4bdcb" o={{ ...zin, r: [0.3, 0.6], poeira: 0.5 }} traco={false} />
    <P geo={casca("boca", (_, v) => { const f = -2.4 + v * 6.4; return [0.1188 + 0.0044 * Math.cos(f), -0.1405 + 0.0044 * Math.sin(f)]; }, 96, 10)} m="metalPintado" c={AZUL} o={{ ...tinta, gasto: 0.45, lasca: 0.2, sem: 0.6 }} traco={false} />
    <P geo={casca("dentror", (_, v) => (v < 0.7 ? [0.1165, mix(-0.1395, -0.37, v / 0.7)] : [Math.max(1e-5, 0.1165 * (1 - (v - 0.7) / 0.3)), -0.37]), 48, 10)} m="aluminio" c="#8f98a8" o={{ m: 0.25, r: [0.4, 0.7] }} traco={false} />
    <P geo={casca("aguar", (a, v) => { const q = 0.1163 * (1 - v); return [Math.max(1e-5, q), -0.212 + 0.0016 * gau(v, 0.03) + 0.0006 * Math.sin(q * 160 + a * 2) * v]; }, 48, 12)} m="liso" c="#3d8fa8" o={{ r: [0.02, 0.08], vz: [1, 0.03], cf: 0, nf: 0, gasto: 0, mancha: 0, op: 0.86 }} traco={false} sh={false} ordem={1} />
    {/* o cordão de solda da emenda do corpo */}
    <Cano pts={Array.from({ length: 34 }, (_, i): V3 => { const y = mix(-0.367, -0.146, i / 33), a = EMENDA + 0.058 + 0.004 * Math.sin(i * 1.7); return no(rReg(a, y) + 0.0002, a, y); })} d={0.0034} seg={110} m="aluminio" c="#dfe5ee" o={{ ...zin, m: 0.05, nf: 0.8 }} traco={false} sh={false} />
    <P geo={tampaG()} m="metalPintado" c={AZUL} o={{ ...tinta, sem: 0.81, lado: THREE.DoubleSide }} traco={false} />
    <Cano pts={Array.from({ length: 21 }, (_, i) => tampaP(i / 20, 0))} d={0.0062} seg={48} m="metalPintado" c={AZUL} o={{ ...tinta, gasto: 0.45, sem: 0.35 }} traco={false} />
    <P geo={fitaG()} m="metalPintado" c={FAIXA} o={{ ...tinta, gasto: 0.4, m: 0.2, sem: 0.52 }} traco={false} /><Risco geo={fitaG()} k={0.8} />
    {/* onde a mão pega, a tinta foi embora */}
    {([[0.262, 0.1, 0.05, 0.75, 1.3], [0.225, -0.55, 0.012, 0.3, 4.2], [0.332, 0.5, 0.01, 0.28, 6.4], [0.505, 0.1, 0.012, 0.5, 2.6]] as const).map(([t, q, w, h, k], i) => <P key={i} geo={colado(`m${i}`, fita, [t, q], (f) => [Math.sin(f) * w * torto(f, k, 0.8), Math.cos(f) * h * torto(f, k, 0.8)], (v) => 0.00035 - 0.0002 * v ** 6, 40, 5)} m="aluminio" c={ZINCO} o={{ ...zin, r: [0.2, 0.42], sem: i * 0.2 }} traco={false} sh={false} />)}
    {pe(0.022, 0.0068, 0.009)}{pe(0.022, -0.0068, 0.009)}{pe(0.846, 0.0072)}{pe(0.846, -0.0072)}
    <P geo={GEO.sphL} p={[0.0835, -0.1238, 0]} r={[0, 0, -0.5]} s={[0.026, 0.009, 0.041]} m="aluminio" c="#dfe5ee" o={{ ...zin, m: 0.05, nf: 1 }} traco={false} />
    <group position={BI} rotation={[0, 0, -RZ]}>
      <P geo={bicoG()} m="metalPintado" c={AZUL} o={{ ...tinta, lasca: 0.2, sem: 0.17 }} traco={false} /><Risco geo={bicoG()} />
      {([[-0.5, 0.13, 0.4, 0.007, 2.1], [0.25, 0.075, 0.16, 0.0035, 5.3], [1.1, 0.24, 0.2, 0.0052, 3.7]] as const).map(([a, y, w, h, k], i) => <P key={i} geo={colado(`b${i}`, bicoP, [a, y], (f) => [Math.sin(f) * w * 0.6 * torto(f, k), Math.cos(f) * h * torto(f, k)], (v) => 0.0003 - 0.0002 * v ** 6, 28, 3)} m="metalPintado" c={LATA} o={{ ...nua, sem: i * 0.3 }} traco={false} sh={false} />)}
      <Linha geo={fio("bico", () => enrola((a, y) => rBico(a, y) + 0.0068 * gau(volta(a + PI / 2), 0.3), SREF - 0.008, SREF + 0.012, 6, 0.4, 0.0032), 0.0032)} />
      <P geo={noG(0.0023)} p={no(rBico(0.45, SREF) + 0.0032, 0.45, SREF + 0.012)} r={[0, 0.45, 0]} m="algodao" c={LARANJA} o={{ m: 0.03, cf: 0.35 }} traco={false} />
      {[[[0.0032, 0.45, 0.012], [0.0075, 0.55, 0.016], [0.0088, 0.75, 0.0165], [0.0075, 0.98, 0.013], [0.0068, 1.15, 0.0145]], [[0.0032, 0.45, 0.012], [0.007, 0.3, 0.018], [0.0062, 0.12, 0.0245], [0.003, 0.05, 0.031]]].map((l, i) => <Linha key={i} geo={fio(`bico${i}`, () => l.map(([d, a, y]) => no(rBico(a, SREF) + d, a, SREF + y)), 0.0027)} />)}
    </group>
    <P geo={solda()} m="aluminio" c="#c2cad6" o={{ ...zin, m: 0.05, nf: 1, gasto: 0.2, r: [0.3, 0.6] }} traco={false} />
    {/* o reforço: chapinha dobrada; a solda velha ficou no bico, quebrada */}
    <P geo={geo("bl-ref", () => { const cv = new THREE.CatmullRomCurve3(REF.map(v3), false, "centripetal"), g = superficie("bl-ref", (u, v) => { const c = cv.getPointAt(v), T = cv.getTangentAt(v), q = u * TAU, b = v < 0.004 || v > 0.996 ? 0.05 : 1, w = 0.0085 * Math.sign(Math.sin(q)) * Math.abs(Math.sin(q)) ** 0.6 * b, h = 0.0022 * Math.sign(Math.cos(q)) * Math.abs(Math.cos(q)) ** 0.6 * b * (1 - 0.5 * gau(w, 0.004)); return [c.x - T.y * h, c.y + T.x * h, w]; }, 20, 40).clone(); return paraFora(g, 21 * 20, [0, 1, 0]); })} m="aluminio" c="#b9c2cf" o={{ ...zin, r: [0.28, 0.56] }} traco={false} />
    <Rebite p={[0.1285, -0.1452, 0]} d={0.0085} c={PRATA} />
    <Crivo />
    <Pinturas />
    <Copias geo={bolota()} ms={limo} m="grama" o={{ m: 0.07, cf: 0.5 }} />
  </group>; };
