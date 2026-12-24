// TP6 · cena 16, a recompensa: o jornal com a foto tremida, o topete que cada um fez em casa, a medalha do guarda-noturno.
// Nada tem letra: as manchetes são riscos de tinta. Na foto, a única coisa nítida é o topete.
import React from "react";
import * as THREE from "three";
import { G, ell } from "../../paint";
import { PI, V3, rnd } from "../../v4/num";
import { GEO, TM, desenho } from "../../v4/malha";
import { Raio } from "../../v4/ator";
import type { Def } from "../../v4/cena-util";
import { NaMao } from "../../pecas/arte";
import { Chapa, P, geo, superficie } from "../../pecas/formas";

type C2 = CanvasRenderingContext2D;
/** o perfil do topete dele: a onda para trás, três pontas e o raio no meio. Unidade = raio da cabeça 0,5, origem no alto da testa */
export const PERFIL: [number, number][] = [[-0.34, -0.1], [-0.4, 0.06], [-0.3, 0.22], [-0.1, 0.31], [0.13, 0.46], [0.08, 0.3], [0.36, 0.4], [0.22, 0.24], [0.46, 0.22], [0.26, 0.1], [0.24, -0.08]];
const RAIO2: [number, number][] = [[-0.055, -0.03], [0.012, 0.15], [-0.045, 0.14], [0.07, 0.36], [0.047, 0.185], [0.108, 0.2], [0.04, -0.03]];

// ================= A FOTO =================
export const FW = 1.5, FH = 1.05;
/** onde está o topete na foto (unidades da foto, y para cima) */
export const FTOP: [number, number] = [-0.32, 0.02];
const poli = (g: C2, P2: [number, number][], x: number, y: number, s: number) => { g.beginPath(); P2.forEach(([a, b], i) => (i ? g.lineTo(x + a * s, y - b * s) : g.moveTo(x + a * s, y - b * s))); g.closePath(); g.fill(); };
export const fotoT = () => desenho("t16-foto", FW, FH, 1800, (g0: G) => { const g = g0 as unknown as C2, E = (x: number, y: number, a: number, b: number, r = 0) => { g.beginPath(); ell(g0, x, y, a, b, r); g.fill(); };
  const q = g.createLinearGradient(0, -FH / 2, 0, FH / 2); q.addColorStop(0, "#57505f"); q.addColorStop(0.55, "#8f8690"); q.addColorStop(1, "#b9aea6"); g.fillStyle = q; g.fillRect(-FW / 2, -FH / 2, FW, FH);
  // o clarão do poste e a rua
  const l = g.createRadialGradient(-0.3, 0.1, 0.02, -0.3, 0.1, 0.75); l.addColorStop(0, "rgba(255,246,222,0.95)"); l.addColorStop(0.4, "rgba(240,226,200,0.5)"); l.addColorStop(1, "rgba(240,226,200,0)"); g.fillStyle = l; g.fillRect(-FW / 2, -FH / 2, FW, FH);
  g.fillStyle = "#f2e8d2"; E(-0.56, -0.36, 0.07, 0.07); g.fillStyle = "#6d6470"; for (let i = 0; i < 7; i++) { const x = -0.75 + i * 0.24, h = 0.16 + 0.12 * rnd(i * 3); g.fillRect(x, 0.32 - h, 0.17, h); g.beginPath(); g.moveTo(x - 0.02, 0.32 - h); g.lineTo(x + 0.085, 0.24 - h); g.lineTo(x + 0.19, 0.32 - h); g.fill(); } g.fillStyle = "#a79c98"; g.fillRect(-0.75, 0.32, 1.5, 0.21);
  // tudo tremeu: três vezes o mesmo vulto
  for (const [dx, dy, a] of [[0.06, 0.012, 0.28], [-0.05, -0.012, 0.3], [0.025, 0.004, 0.5], [0, 0, 0.75]] as const) { g.save(); g.translate(dx, dy); g.globalAlpha = a; g.fillStyle = "#2b2530";
    // o monstro: um morro de pelo, orelha e meia
    E(0.33, 0.12, 0.3, 0.36); E(0.31, -0.18, 0.22, 0.2); for (let i = 0; i < 30; i++) { const an = (i / 30) * 2 * PI; g.beginPath(); g.moveTo(0.33 + 0.29 * Math.cos(an), 0.12 + 0.35 * Math.sin(an)); g.lineTo(0.33 + 0.35 * Math.cos(an + 0.09), 0.12 + 0.41 * Math.sin(an + 0.09)); g.lineTo(0.33 + 0.29 * Math.cos(an + 0.18), 0.12 + 0.35 * Math.sin(an + 0.18)); g.fill(); }
    g.beginPath(); g.moveTo(0.14, -0.27); g.quadraticCurveTo(0.1, -0.48, 0.2, -0.5); g.quadraticCurveTo(0.27, -0.42, 0.26, -0.3); g.fill(); E(0.18, 0.42, 0.1, 0.07); E(0.48, 0.42, 0.1, 0.07); g.lineWidth = 0.11; g.strokeStyle = "#2b2530"; g.lineCap = "round"; g.beginPath(); g.moveTo(0.12, 0.02); g.quadraticCurveTo(-0.05, -0.02, -0.08, 0.1); g.stroke();
    // a casa no ombro
    g.save(); g.translate(0.52, -0.3); g.rotate(0.16); g.fillRect(-0.15, -0.09, 0.3, 0.22); g.beginPath(); g.moveTo(-0.2, -0.08); g.lineTo(0, -0.24); g.lineTo(0.2, -0.08); g.fill(); g.fillRect(0.07, -0.24, 0.05, 0.1); g.restore();
    // alguém de pijama: calça larga, chinelo na mão
    E(-0.32, 0.12, 0.078, 0.078); g.beginPath(); g.moveTo(-0.38, 0.19); g.lineTo(-0.26, 0.19); g.lineTo(-0.23, 0.36); g.lineTo(-0.25, 0.46); g.lineTo(-0.31, 0.46); g.lineTo(-0.32, 0.38); g.lineTo(-0.34, 0.46); g.lineTo(-0.4, 0.46); g.lineTo(-0.41, 0.36); g.fill(); g.lineWidth = 0.034; g.beginPath(); g.moveTo(-0.27, 0.22); g.lineTo(-0.18, 0.14); g.stroke(); g.save(); g.translate(-0.165, 0.09); g.rotate(0.4); E(0, 0, 0.026, 0.06); g.restore(); g.restore(); }
  g.fillStyle = "#fff6da"; for (const [x, y, a, b] of [[0.24, -0.2, 0.034, 0.042], [0.36, -0.19, 0.036, 0.044]]) E(x, y, a, b); g.fillStyle = "#2b2530"; E(0.232, -0.195, 0.012, 0.018); E(0.352, -0.185, 0.012, 0.018); g.save(); g.translate(0.52, -0.3); g.rotate(0.16); g.strokeStyle = "rgba(255,246,222,0.75)"; g.lineWidth = 0.007; g.beginPath(); g.moveTo(-0.15, 0.12); g.lineTo(-0.15, -0.08); g.lineTo(-0.2, -0.08); g.lineTo(0, -0.24); g.lineTo(0.07, -0.184); g.lineTo(0.07, -0.24); g.lineTo(0.12, -0.24); g.lineTo(0.12, -0.144); g.lineTo(0.2, -0.08); g.lineTo(0.15, -0.08); g.lineTo(0.15, 0.12); g.stroke(); g.fillStyle = "#fff0c0"; g.fillRect(-0.07, -0.03, 0.1, 0.09); g.fillStyle = "#2b2530"; g.fillRect(-0.024, -0.03, 0.008, 0.09); g.restore();
  // retícula de jornal
  g.fillStyle = "rgba(34,26,40,0.2)"; for (let j = 0, y = -FH / 2; y < FH / 2; y += 0.0105, j++) for (let x = -FW / 2 + (j % 2 ? 0.00525 : 0); x < FW / 2; x += 0.0105) { g.beginPath(); g.arc(x, y, 0.0031, 0, 7); g.fill(); }
  // a única coisa nítida da noite
  const [tx, ty] = FTOP; g.shadowColor = "rgba(255,250,235,1)"; g.shadowBlur = 26; g.fillStyle = "#17121f"; poli(g, PERFIL, tx, -ty + 0.045, 0.19); g.shadowBlur = 0; g.fillStyle = "#4a4356"; poli(g, RAIO2, tx + 0.006, -ty + 0.045, 0.19); g.strokeStyle = "rgba(255,250,235,0.6)"; g.lineWidth = 0.0035; for (const k of [0, 1, 2]) { g.beginPath(); g.moveTo(tx - 0.05 + 0.012 * k, -ty + 0.02 - 0.012 * k); g.quadraticCurveTo(tx - 0.02, -ty - 0.03 - 0.008 * k, tx + 0.03 + 0.01 * k, -ty - 0.022 - 0.01 * k); g.stroke(); }
});

// ================= O JORNAL =================
export const PW = 0.66, PH = 0.47, FOTO_S = 0.27 / FW, FOTO_P: V3 = [0.085, -0.03, 0];
const capaT = () => desenho("t16-capa", PW, PH, 2600, (g0: G) => { const g = g0 as unknown as C2, T = "#3b3442"; g.fillStyle = "#efe6d0"; g.fillRect(-PW / 2, -PH / 2, PW, PH); for (let i = 0; i < 500; i++) { g.fillStyle = i % 2 ? "rgba(120,96,60,0.06)" : "rgba(255,255,255,0.2)"; g.fillRect((rnd(i) - 0.5) * PW, (rnd(i * 3) - 0.5) * PH, 0.012 * rnd(i * 5), 0.0015); }
  // cabeçalho: um sol entre dois fios, e a manchete em riscos grossos
  g.fillStyle = T; g.fillRect(-0.305, -0.222, 0.61, 0.003); g.fillRect(-0.305, -0.176, 0.61, 0.002); g.beginPath(); g.arc(0, -0.198, 0.011, 0, 7); g.fill(); for (let i = 0; i < 10; i++) { const a = (i / 10) * 2 * PI; g.save(); g.translate(0.0165 * Math.cos(a), -0.198 + 0.0165 * Math.sin(a)); g.rotate(a); g.fillRect(-0.003, -0.0012, 0.006, 0.0024); g.restore(); }
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) g.fillRect(s > 0 ? 0.05 : -0.29, -0.207 + i * 0.008, 0.24, 0.0022);
  const risco = (x0: number, x1: number, y: number, h: number, sd: number) => { for (let x = x0, i = 0; x < x1; i++) { const w = Math.min(x1 - x, h * (0.7 + 2.0 * rnd(sd + i * 7))); g.save(); g.translate(x, y); g.beginPath(); (g as any).roundRect?.(0, 0, w, h, h * 0.24); g.fill(); g.restore(); x += w + h * 0.42; } };
  risco(-0.3, 0.3, -0.162, 0.03, 3); g.fillStyle = "rgba(59,52,66,0.7)"; for (let c = 0; c < 2; c++) for (let j = 0; j < 34; j++) { const x = -0.302 + c * 0.089, y = -0.112 + j * 0.0096; g.fillRect(x, y, 0.08 * (j % 9 === 8 ? 0.5 : 0.93 + 0.07 * rnd(j + c * 31)), 0.0036); } for (let c = 0; c < 4; c++) for (let j = 0; j < 7; j++) g.fillRect(-0.05 + c * 0.0895, 0.147 + j * 0.0096, 0.08 * (j === 6 ? 0.6 : 0.95), 0.0036); g.fillStyle = "rgba(90,70,60,0.14)"; g.fillRect(-0.0015, -PH / 2, 0.003, PH);
  g.strokeStyle = "rgba(150,92,40,0.35)"; g.lineWidth = 0.004; g.beginPath(); g.arc(-0.24, 0.17, 0.034, 0.4, 5.9); g.stroke(); });
const dobra = (x: number, y: number) => 0.028 * Math.abs(x / (PW / 2)) ** 1.4 + 0.004 * Math.sin(x * 19 + y * 7) - 0.006 * Math.cos(y * 9);
const folhaG = (i: number) => superficie(`t16-folha${i}`, (u, v) => { const x = (u - 0.5) * PW * (1 - 0.006 * i), y = (v - 0.5) * PH * (1 - 0.01 * i); return [x + 0.004 * i, y - 0.003 * i, dobra(x, y) - 0.0025 * i]; }, 40, 20);
const fotoG = () => superficie("t16-fotog", (u, v) => { const x = (u - 0.5) * FW * FOTO_S, y = (v - 0.5) * FH * FOTO_S; return [x, y, dobra(x + FOTO_P[0], y + FOTO_P[1]) + 0.0012]; }, 40, 28);
/** o jornal aberto, a primeira página para +z. Origem no meio. A foto fica em `FOTO_P`, na escala `FOTO_S` */
export const JornalN: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r, s = 1 }) => (<group position={p} rotation={r} scale={s}>{[3, 2, 1].map((i) => <P key={i} geo={folhaG(i)} m="papel" c="#ddd2b8" o={{ lado: THREE.DoubleSide }} />)}<P geo={folhaG(0)} m="papel" c="#ffffff" o={{ map: capaT(), lado: THREE.DoubleSide }} /><group position={FOTO_P}><P geo={fotoG()} m="papel" c="#ffffff" o={{ map: fotoT() }} sh={false} /></group></group>);

// ================= O TOPETE FEITO EM CASA =================
/** quanto o cabelo (ou gorro) de cada um levanta o topete */
const ALTO: Record<string, number> = { afro: 0.13, gorro: 0.07, cachos: 0.08, bob: 0.03, rabo: 0.03, liso: 0.02, topo: 0.04, mechao: 0.03, bone: 0.07, chiquinhas: 0.03 };
const tomba = (sx = 0, t = 0, i = 0): V3 => [0, 0.12 * Math.sin(i * 2.1), 0.05 * Math.sin(t * 6 + i * 1.7) - sx];
/** `jeito`: 0 gel · 1 papelão com elástico · 2 meia recheada · 3 folha de caderno dobrada · 4 ramo da árvore · 5 balão torcido. Vai em `cabeca`. `mole` = quanto balança agora */
export const TopeteCasa: React.FC<{ d: Def; j: number; t: number; mole?: number; s?: number }> = ({ d, j, t, mole = 1, s = 1 }) => { const y = 0.47 + (ALTO[d.hair] ?? 0.03), c = d.hair === "gorro" || d.hair === "bone" ? d.hairD : d.hairC, r = tomba(0, t * mole, j + d.k * 40); return (<group position={[0.02, y, 0.06]} rotation={r} scale={s}>
  {j === 0 ? <><Raio p={[0.02, 0.0, 0.04]} r={[0, 0, -0.14]} s={1.05} c={c} b={0.3} />{([[-0.17, 0.1, 0.06, 0.75, 0.34], [0.12, 0.13, -0.04, -0.6, 0.4], [0.2, 0.05, 0.05, -1.05, 0.38], [-0.05, 0.16, -0.05, 0.1, 0.36]] as const).map(([x, h, z, a, l], i) => <TM key={i} geo={GEO.mecha} c={c} p={[x, h, z]} r={[0.1, 0, a - 0.35]} s={[0.17, l, 0.13]} />)}{([[-0.15, 0.0, 0.17, 0.05], [0.09, -0.03, 0.2, 0.07], [0.2, 0.02, 0.13, 0.045]] as const).map(([x, h, z, q], i) => <P key={i} geo={GEO.sphM} p={[x, h - 0.03 * ((t * 0.4 + i * 0.3) % 1), z]} s={[q, q * 1.5, q * 0.8]} m="cera" c="#6fe3d0" o={{ r: [0.08, 0.2], vz: [1, 0.05] }} />)}</> : null}
  {j === 1 ? <><NaMao><Chapa pts={PERFIL.map(([a, b]) => [a * 1.05, b * 1.12] as [number, number])} e={0.026} rd={0.006} p={[0, 0.0, 0.05]} m="papelao" c="#cf9a5c" /><Chapa pts={RAIO2.map(([a, b]) => [a * 1.05, b * 1.05] as [number, number])} e={0.012} rd={0.003} p={[0.02, 0.0, 0.074]} m="papel" c="#5a4ec0" /></NaMao><P geo={GEO.torF} p={[0, -0.12, -0.06]} r={[PI / 2 - 0.25, 0, 0]} s={[0.92, 0.9, 0.35]} m="borracha" c="#ff5f6d" /></> : null}
  {j === 2 ? <group rotation={[0, 0, -0.12]}><P geo={GEO.capo} p={[0, 0.13, 0.02]} s={[0.19, 0.17, 0.17]} m="toalha" c="#fff3dc" traco={0.8} />{[0.03, 0.12, 0.21].map((h, i) => <P key={i} geo={GEO.cyl} p={[0, h, 0.02]} s={[0.197, 0.042, 0.177]} m="toalha" c={i % 2 ? "#ff5f6d" : "#3f7fe0"} />)}<group position={[0, 0.3, 0.02]} rotation={[0, 0, -0.95 - 0.25 * Math.sin(t * 7 * mole + d.k * 30)]}><P geo={GEO.capo} p={[0, 0.09, 0]} s={[0.175, 0.13, 0.16]} m="toalha" c="#fff3dc" traco={0.8} /><P geo={GEO.sphM} p={[0, 0.24, 0]} s={[0.172, 0.13, 0.157]} m="toalha" c="#ff5f6d" /></group></group> : null}
  {j === 3 ? <NaMao><Chapa pts={PERFIL.map(([a, b]) => [a * 0.95, b * 1.05] as [number, number])} e={0.008} rd={0.002} p={[0, 0, 0.06]} r={[-0.1, 0.12, 0]} m="papel" c="#fdf8ea" />{[0.02, 0.09, 0.16, 0.23].map((h, i) => <P key={i} geo={GEO.cyl} p={[0.0 + 0.03 * i, h, 0.068 + 0.002 * i]} r={[0, 0, PI / 2]} s={[0.007, 0.42 - 0.07 * i, 0.004]} m="liso" c="#8fc4ff" />)}<P geo={GEO.capo} p={[-0.02, -0.06, 0.1]} r={[0, 0, 1.2]} s={[0.05, 0.07, 0.03]} m="plastico" c="#ffd23f" /></NaMao> : null}
  {j === 4 ? <>{([[-0.12, 0.13, 0.85, 0.36], [0.02, 0.22, 0.1, 0.42], [0.15, 0.17, -0.55, 0.38], [0.24, 0.08, -1.05, 0.34]] as const).map(([x, h, a, l], i) => <P key={i} geo={GEO.sphM} p={[x, h, 0.03 + 0.02 * (i % 2)]} r={[0.15, 0.3 * (i % 2 ? 1 : -1), a]} s={[0.14, l, 0.035]} m="folha" c={["#4fb04a", "#6cc94f", "#3f9d46", "#5fbd55"][i]} traco={0.7} />)}<P geo={GEO.cyl} p={[0.02, 0.0, 0.05]} r={[0, 0, 0.1]} s={[0.035, 0.16, 0.035]} m="madeiraCrua" c="#8a5a34" /></> : null}
  {j === 5 ? <group rotation={[0, 0, -0.1]}>{([[-0.02, 0.07, -0.42, 0.085], [0.0, 0.19, 1.25, 0.06], [0.06, 0.32, -0.42, 0.1]] as const).map(([x, h, a, l], i) => <P key={i} geo={GEO.capo} p={[x, h, 0.04]} r={[0, 0, a]} s={[0.1, l, 0.1]} m="plasticoBrilho" c="#ffc42e" traco={0.8} />)}<P geo={GEO.sphL} p={[0.13, 0.47, 0.04]} s={[0.035, 0.05, 0.035]} m="borracha" c="#ffc42e" /></group> : null}
</group>); };
/** o do Caio: um fiozinho, com o prendedor da irmã */
export const TopetinhoCaio: React.FC<{ t: number; tu?: number }> = ({ t, tu = 0 }) => <group position={[0.03, 0.7, 0.17]} rotation={[0.15, 0, -0.1 + 0.08 * Math.sin(t * 5) + tu]} scale={1.7}><Raio p={[0, 0, 0]} s={0.55} c="#3a2622" b={0.35} /><TM geo={GEO.mecha} c="#3a2622" p={[-0.05, 0.06, 0]} r={[0, 0, 0.4]} s={[0.07, 0.16, 0.06]} /><group position={[0.0, 0.015, 0.045]}><NaMao><P geo={GEO.sphM} p={[-0.035, 0, 0]} r={[0, 0, 0.4]} s={[0.07, 0.05, 0.025]} m="plasticoBrilho" c="#ff8fc0" /><P geo={GEO.sphM} p={[0.035, 0, 0]} r={[0, 0, -0.4]} s={[0.07, 0.05, 0.025]} m="plasticoBrilho" c="#ff8fc0" /><P geo={GEO.sphL} p={[0, 0, 0.008]} s={0.028} m="plasticoBrilho" c="#ffd23f" /></NaMao></group></group>;

// ================= A MEDALHA =================
const discoG = () => geo("t16-medalha", () => { const g = new THREE.LatheGeometry([[0, -0.006], [0.044, -0.006], [0.049, -0.003], [0.05, 0.003], [0.046, 0.0075], [0.041, 0.006], [0.039, 0.003], [0, 0.003]].map(([a, b]) => new THREE.Vector2(a, b)), 56); g.rotateX(PI / 2); return g; });
const casinha: [number, number][] = [[-0.018, -0.02], [-0.018, 0.002], [-0.025, 0.002], [0, 0.024], [0.025, 0.002], [0.018, 0.002], [0.018, -0.02]];
/** fita de duas cores e disco de ouro com uma casinha em relevo. Origem no alfinete, no alto da fita; frente +z. `bal` = balanço; `luz` 0..1 = brilho que passa */
export const MedalhaN: React.FC<{ p: V3; q?: THREE.Quaternion; r?: V3; s?: number; bal?: number; luz?: number }> = ({ p, q, r, s = 1, bal = 0, luz = 0 }) => (<group position={p} {...(q ? { quaternion: q } : { rotation: r ?? [0, 0, 0] })} scale={s}><NaMao><P geo={GEO.capo} r={[0, 0, PI / 2]} s={[0.012, 0.022, 0.01]} m="latao" c="#ffcf5e" /><group rotation={[0, 0, bal]}>{[[-0.011, "#e2352f"], [0.011, "#2f7df0"]].map(([x, c], i) => <Chapa key={i} pts={[[-0.011, 0], [0.011, 0], [0.011, -0.052], [0, -0.06], [-0.011, -0.052]]} e={0.004} rd={0.001} p={[x as number, 0, 0]} m="algodao" c={c as string} />)}<P geo={GEO.torF} p={[0, -0.063, 0]} s={[0.02, 0.02, 0.04]} m="ouro" c="#ffd23f" /><group position={[0, -0.112, 0.002]}><P geo={discoG()} m="ouro" c="#ffcf3f" o={{ m: 0.08, gasto: 0.4 }} /><Chapa pts={casinha} e={0.006} rd={0.002} p={[0, 0.001, 0.005]} m="ouro" c="#ffe27a" />{luz > 0 ? <mesh position={[-0.05 + 0.1 * luz, 0.02 - 0.03 * luz, 0.013]} rotation={[0, 0, -0.5]} renderOrder={12}><planeGeometry args={[0.012, 0.09]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.75 * Math.sin(PI * luz)} depthWrite={false} toneMapped={false} /></mesh> : null}</group></group></NaMao></group>);
