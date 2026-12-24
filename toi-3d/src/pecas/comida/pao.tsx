// PÃO: o francês (com pestana), o mordido, a fatia de forma e a migalha.
import React from "react";
import * as THREE from "three";
import { G } from "../../paint";
import { desenho } from "../../v4/malha";
import { PI, V3 } from "../../v4/num";
import { Copias, P, superficie } from "../formas";
import { OpM } from "../materia";
import { Assento, cl, grumo, mix, nuvem, rnd, uvReto } from "./base";

const LP = 0.142, RL = 0.0355;
/** raio do pão ao longo do comprimento (0..1): pontas de bico, barriga fora do centro */
const barriga = (v: number, s: number) => { const x = 2 * v - 1; return Math.max(0, 1 - Math.abs(x) ** (2.5 + 0.5 * rnd(s))) ** 0.56 * (1 + 0.05 * Math.sin(v * 5 + s) + 0.03 * nuvem(v * 9, 1, s)); };
/** por onde corre o corte da gilete (ângulo) */
const corte = (v: number, s: number) => PI / 2 + 0.16 + 0.42 * (v - 0.5) * (rnd(s) > 0.5 ? 1 : -1) + 0.05 * Math.sin(v * 11 + s);
const paoP = (u: number, v: number, s: number, dentro = 0): V3 => { const a = -u * PI * 2, b = barriga(v, s), th = ((a % (PI * 2)) + PI * 2) % (PI * 2), D = Math.atan2(Math.sin(th - corte(v, s)), Math.cos(th - corte(v, s))) * RL, abre = Math.sqrt(cl(Math.sin(cl((v - 0.1) / 0.8) * PI))) , baixo = Math.sin(th) < 0 ? 0.72 + 0.28 * (1 - Math.abs(Math.sin(th))) ** 1.4 : 1;
  let r = b * (1 - dentro) + 0.012 * b * nuvem(v * 12, th * 2.2, s); // casca ondulada
  const vale = Math.exp(-((D / 0.0085) ** 2)), orelha = Math.exp(-(((D - 0.0105) / 0.0036) ** 2)), massa = Math.exp(-((D / 0.0058) ** 2));
  r += abre * (-0.17 * vale + 0.19 * orelha + 0.12 * massa * (0.8 + 0.5 * nuvem(v * 46, D * 420, s + 3)));
  return [(v - 0.5) * LP * (1 + 0.02 * rnd(s + 4)), 0.0225 + 0.031 * r * baixo * Math.sin(th) - 0.0006 * (1 - b), RL * r * Math.cos(th)]; };
/** a casca aberta como mapa: u = volta, v = comprimento */
const cascaT = (s: number) => desenho(`pc-pao-${s}`, 1, 1, 1024, (g: G) => {
  const N = 256, im = g.createImageData(1024, 1024), H = (h: string) => new THREE.Color(h), base = H("#f0cf98").convertLinearToSRGB(), ouro = H("#d8933e").convertLinearToSRGB(), forno = H("#a9602c").convertLinearToSRGB(), tosta = H("#7a3d1e").convertLinearToSRGB(), massa = H("#f4d69c").convertLinearToSRGB(), c = new THREE.Color(); void N;
  for (let j = 0; j < 1024; j++) for (let i = 0; i < 1024; i++) { const u = (i + 0.5) / 1024, v = 1 - (j + 0.5) / 1024, th = PI * 2 - u * PI * 2, alto = Math.sin(th), D = Math.atan2(Math.sin(th - corte(v, s)), Math.cos(th - corte(v, s))) * RL, abre = cl(Math.sin(cl((v - 0.1) / 0.8) * PI) * 3), n = nuvem(v * 14, th * 3, s), n2 = nuvem(v * 60, th * 13, s + 5);
    c.copy(base).lerp(ouro, cl(0.62 + alto * 1.5 + 0.2 * n)); c.lerp(forno, cl(cl(alto * 1.15 - 0.25 + 0.3 * n) * 0.8 + 0.6 * cl((Math.abs(2 * v - 1) - 0.72) * 3))); if (n2 > 0.35) c.lerp(ouro, (n2 - 0.35) * 0.55); // bolha
    const o = Math.exp(-(((D - 0.0115) / 0.0026) ** 2)) * abre; c.lerp(tosta, cl(o * (0.75 + 0.4 * n2)));
    const m = Math.exp(-((Math.abs(D + 0.0008) / 0.0078) ** 6)) * abre, fio = nuvem(v * 120, D * 900, s + 9); c.lerp(massa, cl(m * (0.93 + 0.25 * fio))); if (m > 0.4) c.lerp(ouro, cl(0.3 + 0.4 * fio));
    const far = cl(-alto * 0.9 + 0.35 * n2 - 0.15) * 0.55 + (rnd(i * 1.7 + j * 917.3) > 0.985 && alto > 0.1 ? 0.35 : 0); c.lerp(H("#fff6e2").convertLinearToSRGB(), cl(far)); // farinha
    const k = (j * 1024 + i) * 4; im.data[k] = cl(c.r) * 255; im.data[k + 1] = cl(c.g) * 255; im.data[k + 2] = cl(c.b) * 255; im.data[k + 3] = 255; }
  g.putImageData(im, 0, 0);
  // casca trincada: o que faz barulho
  g.strokeStyle = "rgba(110,50,20,.5)"; for (let i = 0; i < 26; i++) { let x = -0.5 + (0.08 + 0.36 * rnd(i + s)), y = rnd(i + 40 + s) - 0.5, a = rnd(i + 80) * 6; if (i % 2) x = 0.5 - (0.5 + x) * 0.9; g.lineWidth = 0.0011; g.beginPath(); g.moveTo(x, y); for (let j = 0; j < 5; j++) { a += (rnd(i * 5 + j) - 0.5) * 1.6; x += Math.cos(a) * 0.008; y += Math.sin(a) * 0.014; g.lineTo(x, y); } g.stroke(); }
}, 1024);
/** miolo: buracos de tamanhos diferentes, mais abertos no meio */
const mioloT = (s: number) => desenho(`pc-miolo-${s}`, 1, 1, 900, (g: G) => { g.fillStyle = "#fdf0d2"; g.fillRect(-0.5, -0.5, 1, 1); for (let i = 0; i < 420; i++) { const x = rnd(i + s) - 0.5, y = rnd(i + 500 + s) - 0.5, R = (0.004 + 0.03 * rnd(i + 900 + s) ** 4) * (1.3 - Math.hypot(x, y)), a = rnd(i) * 3; g.fillStyle = "#fffaf0"; g.beginPath(); g.ellipse(x + R * 0.15, y - R * 0.2, R * 1.35, R * 0.95, a, 0, 7); g.fill(); g.fillStyle = R > 0.014 ? "#e2bd84" : "#ecd0a0"; g.beginPath(); g.ellipse(x, y, R, R * 0.62, a, 0, 7); g.fill(); if (R > 0.012) { g.fillStyle = "#d2a466"; g.beginPath(); g.ellipse(x - R * 0.1, y - R * 0.12, R * 0.7, R * 0.34, a, 0, 7); g.fill(); } } }, 900);
/** onde a boca cortou: duas dentadas lado a lado, e o meio da altura sobra (os dentes vêm de cima e de baixo) */
const dentada = (y: number, z: number, ate: number) => { const arco = (c: number, w: number) => Math.sqrt(Math.max(0, 1 - ((z - c) / w) ** 2)); return (ate - 0.5) * LP - 0.01 * Math.cbrt(arco(-0.0165, 0.021) ** 3 + arco(0.0165, 0.02) ** 3) + 0.008 * (1 - ((y - 0.021) / 0.022) ** 2); };
/** PÃO FRANCÊS: 14 × 7 cm, deitado ao longo de x, fundo em y = 0. `ate` < 1 = mordido dali para +x. `sem` = outro pão */
export const PaoFrances: React.FC<{ p?: V3; r?: V3; s?: number; ate?: number; sem?: number; migalha?: boolean }> = ({ p, r, s = 1, ate = 1, sem = 1, migalha }) => { const m = ate < 1, fim = (u: number) => { if (!m) return 1; let v = ate; for (let i = 0; i < 9; i++) { const [, y, z] = paoP(u, v, sem); v = mix(v, dentada(y, z, ate) / (LP * (1 + 0.02 * rnd(sem + 4))) + 0.5, 0.8); } return v; };
  const casca = superficie(`paof${sem}|${ate}`, (u, v) => paoP(u, v * fim(u % 1), sem), 128, 96);
  return <group position={p} rotation={r} scale={s}>
    <P geo={casca} m="pao" c="#ffffff" o={{ map: cascaT(sem), cf: 0.35, nf: 0.55, r: [0.42, 0.8], gasto: 0, varia: 0.04, sem: sem * 0.17 }} />
    {m ? <P geo={React.useMemo(() => uvReto(superficie(`paom${sem}|${ate}`, (u, v) => { const [, y, z] = paoP(1 - u, fim((1 - u) % 1), sem), Y = 0.0215 + (y - 0.0215) * v * 0.995, Z = z * v * 0.995; return [dentada(Y, Z, ate) - 0.0004 * nuvem(Y * 130, Z * 130, sem) * (1 - v ** 8), Y, Z]; }, 128, 44), 0, 0.075, 0, 0.022), [sem, ate])} m="pao" c="#fff0d2" o={{ map: mioloT(sem), cf: 0.12, nf: 0.3, r: [0.88, 1], gasto: 0, mancha: 0, varia: 0.03, em: "#ffc477", ei: 0.36 }} sh={false} rs={false} /> : null}
    <Assento r={[m ? 0.05 * ate : 0.056, 0.022]} p={[(ate - 1) * 0.5 * LP - (m ? 0.009 : 0), 0, 0]} op={0.65} />
    {migalha ? <Migalhas sem={sem} n={16} R={0.07} p={[m ? 0.03 : 0, 0, 0.02]} /> : null}</group>; };
/** migalhas espalhadas num raio */
export const Migalhas: React.FC<{ p?: V3; n?: number; R?: number; sem?: number }> = ({ p = [0, 0, 0], n = 20, R = 0.08, sem = 1 }) => <group position={p}><Copias geo={grumo(2)} m="pao" o={{ gasto: 0, m: 0.05 }} ms={Array.from({ length: n }, (_, i) => { const a = rnd(i + sem * 9) * 6.28, q = R * Math.sqrt(rnd(i + 30 + sem)), k = 0.35 + 1.3 * rnd(i + 60) ** 2; return [[q * Math.cos(a), 0.0009 * k, q * Math.sin(a) * 0.7], [rnd(i) * 6, rnd(i + 3) * 6, 0], 0.0032 * k, ["#fbe6bd", "#e2983f", "#c47a35", "#fff3d6"][i % 4]] as [V3, V3, number, string]; })} /></group>;

// ---------------- fatia de forma ----------------
const contorno = (n: number, mord: boolean, k = 1): [number, number][] => Array.from({ length: n }, (_, i) => { const a = (i / n) * PI * 2, c = Math.cos(a), s = Math.sin(a), q = 0.5 * (Math.abs(c) ** 5 + Math.abs(s) ** 5) ** (-1 / 5); let x = c * q * 0.94, y = s * q * 0.92; if (y > 0.2) { x *= 1 + 0.13 * cl((y - 0.2) / 0.16) * (1 - cl((y - 0.4) / 0.1) * 0.5); y += 0.035 * (1 - (x / 0.5) ** 2); } if (mord) { const R0 = Math.hypot(x, y), dx = x / R0, dy = y / R0; let t = R0; for (const [bx, by, br] of [[0.47, 0.45, 0.2], [0.25, 0.54, 0.155], [0.57, 0.2, 0.155]]) { const pr = dx * bx + dy * by, d2 = bx * bx + by * by - pr * pr; if (pr > 0 && d2 < br * br) t = Math.min(t, pr - Math.sqrt(br * br - d2)); } x = dx * t; y = dy * t; } return [x * k, y * k]; });
/** FATIA DE PÃO de forma, em pé (z = espessura), 13 cm; `mordida` tira o canto. O mesmo lugar do `Pao` velho: s = tamanho */
export const FatiaPao: React.FC<{ p?: V3; r?: V3; s?: number; mordida?: boolean; torrada?: number }> = ({ p, r, s = 0.13, mordida, torrada = 0 }) => { const C = contorno(160, !!mordida), face = (z: number, k: number) => superficie(`fp${mordida}${z}`, (u, v) => { const i = Math.round((u % 1) * 160) % 160, [x, y] = C[i], q = v * k; return [x * q, y * q, z + Math.sign(z) * 0.012 * (1 - v ** 8) + 0.0012 * nuvem(x * q * 9, y * q * 9, z)]; }, 160, 24);
  const g1 = React.useMemo(() => { const a = face(0.062, 0.965), b = face(-0.062, 0.965); for (const g of [a, b]) { const P0 = g.attributes.position, U = g.attributes.uv; for (let i = 0; i < P0.count; i++) U.setXY(i, P0.getX(i) + 0.5, P0.getY(i) + 0.5); } return [a, b]; }, [mordida]);
  const cor = new THREE.Color("#f7e6cf").lerp(new THREE.Color("#d98f45"), torrada).getStyle();
  // a parede da fatia: casca em volta, miolo à mostra onde levou a mordida
  const L = contorno(160, false), bi = C.map((q, i) => i).filter((i) => Math.hypot(...C[i]) < Math.hypot(...L[i]) - 0.004), i0 = mordida ? bi[0] - 1 : 0, i1 = mordida ? bi[bi.length - 1] + 1 : 0;
  const parede = (k: string, de: number, ate: number) => superficie(`fc${mordida}${k}`, (u, v) => { const [x, y] = C[(Math.round(mix(de, ate, u)) + 160) % 160], t = v * 2 - 1, b = Math.sqrt(1 - t * t * 0.35); return [x * (0.955 + 0.045 * b), y * (0.955 + 0.045 * b), t * 0.066]; }, ate - de, 8);
  const MI: OpM = { lado: THREE.DoubleSide, gasto: 0, mancha: 0, varia: 0.03, cf: 0.07, nf: 0.25, r: [0.9, 1], em: "#ffc9a0", ei: 0.13 };
  return <group position={p} rotation={r} scale={s}><P geo={parede("c", i1, i0 + 160)} m="pao" c="#c47a35" o={{ lado: THREE.DoubleSide, gasto: 0.2, sob: "#e8b878", m: 0.12 }} />{mordida ? <P geo={parede("m", i0, i1)} m="pao" c="#f8dcab" o={{ ...MI, ei: 0.32 }} sh={false} rs={false} /> : null}{g1.map((g, i) => <P key={i} geo={g} m="pao" c={cor} o={{ ...MI, map: mioloT(i + 2) }} sh={false} rs={false} />)}</group>; };
