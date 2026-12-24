// A ESTRELA DOURADA de colar: folha metalizada prensada em cinco pontas com faceta, dourado craquelado, uma ponta que descolou e um risco de caneta vermelha do professor.
// Olha para +z, raio ≈ 1 (como a velha). Quem usa dá a escala.
import React from "react";
import * as THREE from "three";
import { G } from "../../paint";
import { PI, V3, cl, mix, rnd } from "../../v4/num";
import { desenho } from "../../v4/malha";
import { P } from "../formas";
import { mat } from "../materia";
import { P2, g2, rui } from "../aula/comum";
import { gs, pele, veste } from "./forma";

const S = Math.sin, C = Math.cos, RI = 0.5, SOLTA = -PI / 10; // a ponta da direita, embaixo do meio
/** raio do contorno da estrela no ângulo `a` (ponta para cima), com a ponta um pouco redonda */
const raio = (a: number) => { const p = 2 * PI / 5, q = Math.abs((((a - PI / 2) % p) + p * 1.5) % p - p / 2), Rp = 1.04, bx = RI * C(p / 2), by = RI * S(p / 2), t = S(q), c = C(q); const k = (Rp * by) / (t * (Rp - bx) + c * by); return k * (1 - 0.055 * gs(q, 0.05)); };
const forma = (u: number, v: number, dz: number): V3 => { const a = PI / 2 - 2 * PI * u, R = raio(a), r = v * R; let x = r * C(a), y = r * S(a), z = 0.075 + dz; const m = cl((1 - v) / 0.86); z += 0.2 * m + 0.018 * gs(v - 0.9, 0.035) + 0.008 * (rui(x * 5 + 9, y * 5 + 9, 2) - 0.5); const d = Math.max(0, x * C(SOLTA) + y * S(SOLTA) - 0.42), e = d * d; z += 1.5 * e; x -= 0.62 * e * C(SOLTA) ; y -= 0.62 * e * S(SOLTA); const d2 = Math.max(0, -x * 0.59 - y * 0.81 - 0.66); z += 0.7 * d2 * d2; return [x, y, z]; };
const NU = 200, NV = 34;
const folha = (k: string, dz: number) => pele(`estrela-${k}`, (u, v) => { const a = PI / 2 - 2 * PI * u, r = v * raio(a); return [forma(u, v, dz), [1, 1, 1], [0.5 + (r * C(a)) / 2.2, 0.5 + (r * S(a)) / 2.2]]; }, NU, NV);
/** a beira do adesivo: papel branco grosso */
const beira = () => pele("estrela-beira", (u, v) => { const [x, y, z] = forma(u, 1, mix(0, -0.045, v)); return [[x, y, z], [1, 1, 1]]; }, NU, 2);
const estT = () => desenho("giz-estrela", 2.2, 2.2, 480, (g: G) => { const x = g2(g); x.fillStyle = "#ffc22e"; x.fillRect(-1.1, -1.1, 2.2, 2.2); for (let i = 0; i < 5; i++) { const a = -PI / 2 + (i * 2 * PI) / 5; for (const s of [-1, 1]) { x.fillStyle = s > 0 ? "#ffd65c" : "#f5a91c"; x.globalAlpha = 0.6; x.beginPath(); x.moveTo(0, 0); x.lineTo(1.1 * C(a), 1.1 * S(a)); x.lineTo(RI * C(a + (s * PI) / 5), RI * S(a + (s * PI) / 5)); x.fill(); } }
  const fora = document.createElement("canvas"); fora.width = fora.height = x.canvas.width; const y = fora.getContext("2d")!; y.setTransform(x.getTransform()); y.lineCap = y.lineJoin = "round"; y.strokeStyle = y.fillStyle = "#fff";
  // o dourado craquelou: trinca que ramifica e floco que caiu
  const trinca = (a: number, b: number, q: number, n: number, w: number, s: number) => { let X = a, Y = b, A = q; for (let i = 0; i < n; i++) { const l = 0.05 + 0.07 * rnd(s + i * 3), X2 = X + l * C(A), Y2 = Y + l * S(A); y.lineWidth = w * (1 - (0.7 * i) / n); y.beginPath(); y.moveTo(X, Y); y.lineTo(X2, Y2); y.stroke(); if (n > 3 && rnd(s + i * 7) > 0.55) trinca(X2, Y2, A + (rnd(s + i) > 0.5 ? 1.2 : -1.2), Math.floor(n * 0.5), w * 0.7, s + i * 13 + 1); X = X2; Y = Y2; A += 1.1 * (rnd(s + i * 5) - 0.5); } }; for (let i = 0; i < 6; i++) { const a = 2 * PI * rnd(i * 3 + 1), r = 0.15 + 0.6 * rnd(i * 5 + 2); trinca(r * C(a), r * S(a), 6 * rnd(i + 3), 9, 0.012, i * 31 + 5); }
  for (let i = 0; i < 20; i++) { const a = 2 * PI * rnd(i * 7 + 2), r = i < 12 ? 0.25 + 0.4 * rnd(i) : 0.62 + 0.4 * rnd(i + 3), s = 0.018 + 0.05 * rnd(i + 5) ** 2; y.beginPath(); for (let k = 0; k <= 7; k++) { const b = (k / 7) * 2 * PI; y.lineTo(r * C(a) + s * (0.5 + 0.9 * rnd(i * 3 + k)) * C(b), r * S(a) + s * (0.5 + 0.9 * rnd(i + k * 5)) * S(b)); } y.fill(); }
  { const p: P2 = [C(-SOLTA), S(-SOLTA)]; for (let i = 0; i < 16; i++) { const d = 0.56 + 0.44 * rnd(i + 40), l = 0.2 * (1.05 - d); y.lineWidth = 0.011; y.beginPath(); y.moveTo(p[0] * d - p[1] * l * 1.3, p[1] * d + p[0] * l * 1.3); y.quadraticCurveTo(p[0] * (d + 0.03), p[1] * (d + 0.03), p[0] * d + p[1] * l * 1.3, p[1] * d - p[0] * l * 1.3); y.stroke(); } }
  const pap = document.createElement("canvas"); pap.width = pap.height = fora.width; const z = pap.getContext("2d")!; z.drawImage(fora, 0, 0); z.globalCompositeOperation = "source-in"; z.fillStyle = "#fff4d8"; z.fillRect(0, 0, 4096, 4096); x.globalAlpha = 0.9; x.drawImage(pap, -1.1, -1.1, 2.2, 2.2);
  x.lineCap = "round"; x.strokeStyle = "#e23b3b"; x.lineWidth = 0.05; x.globalAlpha = 0.85; x.beginPath(); x.moveTo(-0.72, 0.38); x.quadraticCurveTo(-0.46, 0.44, -0.18, 0.62); x.stroke(); for (let i = 0; i < 40; i++) { x.globalAlpha = 0.35 * rnd(i); x.strokeStyle = "#fff3b0"; x.lineWidth = 0.006; const a = 6 * rnd(i * 3), r = 0.8 * rnd(i * 5); x.beginPath(); x.moveTo(r * C(a), r * S(a)); x.lineTo(r * C(a) + 0.3 * (rnd(i) - 0.5), r * S(a) + 0.3 * (rnd(i + 1) - 0.5)); x.stroke(); }
  x.globalCompositeOperation = "destination-out"; x.globalAlpha = 0.5; x.drawImage(fora, -1.1, -1.1, 2.2, 2.2); x.globalCompositeOperation = "source-over"; x.globalAlpha = 1; });
export const EstrelaNova: React.FC<{ p: V3; r?: V3; s?: number; /** 0 a 4: qual ponta descolou (numa fileira, passe o índice para não saírem iguais) */ i?: number }> = ({ p, r = [0, 0, 0], s = 0.02, i = 0 }) => <group position={p} rotation={r} scale={s}><group rotation={[0, 0, ((i % 5) * 2 * PI) / 5]}><P geo={folha("frente", 0)} m={veste(mat("ouro", "#ffffff", { map: estT(), sem: 0.9133, m: 0.05, gasto: 0, mancha: 0.3, cf: 0.1, nf: 0.12, r: [0.2, 0.34], vz: [0.4, 0.12], em: "#ff9d12", ei: 0.32 }), { alfa: 0.85 })} /><P geo={folha("verso", -0.045)} m={mat("papel", "#fff6e2", { lado: THREE.BackSide, m: 0.05, sem: 0.17 })} sh={false} /><P geo={beira()} m={mat("papel", "#fffaf0", { lado: THREE.DoubleSide, m: 0.05, sem: 0.18 })} sh={false} /></group></group>;
