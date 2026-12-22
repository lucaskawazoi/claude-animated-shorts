// Efeitos da v4: poeira, estalo, riscos de velocidade, impacto em tela cheia, borrão. Tudo por função do tempo (sem estado).
import React from "react";
import * as THREE from "three";
import { G, ell } from "../paint";
import { PI, V3, cl, ease, mix, rnd, sm } from "./num";
import { GEO, INK, Placa, TM, Traco, desenho, toonM } from "./malha";

/** nuvenzinhas de poeira saindo de `p` (pouso, derrapada, arranque). `t` = segundos desde o evento */
export const Poeira: React.FC<{ p: V3; t: number; s?: number; n?: number; c?: string; dur?: number; dir?: V3; abre?: number }> = ({ p, t, s = 0.3, n = 9, c = "#fff3e2", dur = 0.6, dir = [0, 0, 0], abre = 1 }) => {
  if (t < 0 || t > dur) return null; const u = t / dur, e = ease("out", u);
  // cada tufo são três bolas grudadas (nuvenzinha), não uma pérola solta
  return (<Traco.Provider value={s * 0.035}><group position={p}>{Array.from({ length: Math.max(3, Math.round(n * 0.7)) }, (_, i, ar = Math.max(3, Math.round(n * 0.7))) => { const a = (i / ar) * PI * 2 + rnd(i) * 0.7, r = s * (0.85 + 1.35 * rnd(i + 3)) * e * abre, k = s * (0.46 + 0.3 * rnd(i * 5)) * Math.sin(Math.min(1, u * 1.02 + 0.2) * PI), b = rnd(i * 11) * 6; if (k < 0.01 * s) return null; const q: V3 = [Math.cos(a) * r + dir[0] * e * s * 3 * (0.5 + rnd(i * 7)), s * (0.24 + 0.7 * e * rnd(i * 9)), Math.sin(a) * r * 0.75 + dir[2] * e * s * 3 * (0.5 + rnd(i * 7))];
    return <React.Fragment key={i}><TM geo={GEO.sphL} c={c} mk="soft" sh={false} p={q} s={[k, k * 0.88, k]} />{[[0.52, 0.06, 0.74], [-0.5, -0.02, 0.62]].map(([dx, dy, f], j) => <TM key={j} geo={GEO.sphL} c={c} mk="soft" sh={false} p={[q[0] + dx * k * Math.cos(b * 0.2), q[1] + dy * k + 0.1 * k * Math.sin(b + j), q[2] + dx * k * Math.sin(b * 0.2)]} s={[k * f, k * f * 0.9, k * f]} />)}</React.Fragment>; })}</group></Traco.Provider>);
};
const estaloT = (seed: number, c: string) => desenho(`estalo-${seed}-${c}`, 2, 2, 256, (g: G) => { const n = 14; g.fillStyle = c; g.strokeStyle = INK; g.lineWidth = 0.04; g.lineJoin = "round"; g.beginPath(); for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * PI * 2 + seed, r = i % 2 ? 0.42 + 0.08 * rnd(i + seed) : 0.72 + 0.24 * rnd(i * 3 + seed); g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fill(); g.stroke(); });
/** estrela de estalo (troca de tamanho, pancada) */
export const Estalo: React.FC<{ p: V3; t: number; s: number; cam: V3; c?: string; dur?: number; o?: number; /** atrás de quem apanha: respeita a profundidade */ tras?: boolean }> = ({ p, t, s, cam, c = "#ffffff", dur = 0.2, o = 18, tras }) => (t < 0 || t > dur ? null : <Placa t={estaloT(Math.floor(t * 25) % 2, c)} p={p} s={s * (0.55 + 0.6 * ease("out", t / dur))} cam={cam} op={1 - sm(0.6, 1, t / dur)} o={o} dt={!!tras} rot={t * 3} />);
const starT = desenho("estrelinha", 1, 1, 200, (g) => { g.beginPath(); for (let i = 0; i < 8; i++) { const a = (i / 8) * PI * 2 - PI / 2, r = i % 2 ? 0.13 : 0.46; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fillStyle = "#fff3a0"; g.fill(); g.lineJoin = "round"; g.lineWidth = 0.055; g.strokeStyle = INK; g.stroke(); });
/** estrelinhas soltas (brilho, tontura girando em volta) */
export const Estrelas: React.FC<{ p: V3; t: number; s: number; cam: V3; n?: number; r?: number; gira?: boolean; op?: number }> = ({ p, t, s, cam, n = 3, r = 0.4, gira = true, op = 1 }) => (<>{Array.from({ length: n }, (_, i) => { const a = (i / n) * PI * 2 + (gira ? t * 5.5 : 0); return <Placa key={i} t={starT} p={[p[0] + Math.cos(a) * r, p[1] + 0.12 * r * Math.sin(a * 2), p[2] + Math.sin(a) * r * 0.55]} s={s * (0.8 + 0.2 * Math.sin(t * 13 + i * 2))} cam={cam} rot={t * 2 + i} op={op} o={14} />; })}</>);

// ---------------- impacto: fundo de anime que cobre a tela TODA atrás de quem age ----------------
const PAL: Record<string, [string, string, string]> = { quente: ["#ff8a3c", "#ffd98a", "#7a1c10"], frio: ["#5b46d8", "#cfc6ff", "#1c1150"], rosa: ["#ff5f9a", "#ffd9e8", "#7a1040"], verde: ["#12b886", "#c9ffe6", "#064a3a"], sol: ["#ffc42e", "#fff3c0", "#b5570f"] };
const raiosT = (k: string, seed: number) => desenho(`raios-${k}-${seed}`, 2, 2, 700, (g) => { const [a, b, c] = PAL[k]; g.fillStyle = b; g.fillRect(-1, -1, 2, 2); const n = 26; for (let i = 0; i < n; i++) { const x = (i / n) * PI * 2 + seed * 0.12, w = (PI / n) * (0.75 + 0.5 * rnd(i + seed)); g.fillStyle = a; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1.6, x - w / 2, x + w / 2); g.closePath(); g.fill(); }
  const gr = g.createRadialGradient(0, 0, 0.05, 0, 0, 0.9); gr.addColorStop(0, "rgba(255,255,255,0.95)"); gr.addColorStop(0.45, "rgba(255,255,255,0.2)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(-1, -1, 2, 2);
  g.fillStyle = c; for (let i = 0; i < 54; i++) { const x = rnd(i + seed * 31) * PI * 2, r0 = 0.42 + 0.35 * rnd(i * 3 + seed), L = 0.15 + 0.5 * rnd(i * 7 + seed), w = 0.004 + 0.009 * rnd(i * 5); const ca = Math.cos(x), sa = Math.sin(x); g.beginPath(); g.moveTo(ca * r0, sa * r0); g.lineTo(ca * (r0 + L) - sa * w, sa * (r0 + L) + ca * w); g.lineTo(ca * (r0 + L) + sa * w, sa * (r0 + L) - ca * w); g.closePath(); g.fill(); } });
/** plano perpendicular à câmera, `d` metros atrás de `at`, sempre maior que o quadro */
export const Impacto: React.FC<{ k: string; at: V3; cam: V3; fov: number; t: number; d?: number; op?: number }> = ({ k, at, cam, fov, t, d = 0.6, op = 1 }) => {
  const C = new THREE.Vector3(...cam), A = new THREE.Vector3(...at), dir = A.clone().sub(C), L = dir.length(); dir.normalize(); const P = A.clone().addScaledVector(dir, d), D = L + d, h = 2 * D * Math.tan((fov * PI) / 360), S = h * 16 / 9 * 1.55;
  const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(C, P, new THREE.Vector3(0, 1, 0))), tx = raiosT(k, Math.floor(t * 12.5) % 2);
  const m = React.useMemo(() => new THREE.MeshBasicMaterial({ map: tx, fog: false, transparent: true }), [tx]); m.opacity = cl(op);
  return op <= 0 ? null : <mesh position={P} quaternion={q} material={m} renderOrder={-15}><planeGeometry args={[S, S]} /></mesh>;
};

// ---------------- em cima da imagem (DOM, coordenadas 1920×1080) ----------------
/** riscos de velocidade: `lado` (−1 correm para a esquerda, +1 direita) ou `foco` (convergem no ponto x,y) */
export const Riscos: React.FC<{ t: number; tipo?: "lado" | "foco"; op?: number; c?: string; dir?: number; x?: number; y?: number; n?: number; r0?: number }> = ({ t, tipo = "foco", op = 1, c = "#ffffff", dir = 1, x = 960, y = 540, n = 46, r0 = 420 }) => { const s = Math.floor(t * 12.5); if (op <= 0.01) return null; return (
  <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: op }}>{Array.from({ length: n }, (_, i) => { if (tipo === "lado") { const yy = rnd(i + s * 7) * 1080, L = 260 + 700 * rnd(i * 3 + s), xx = rnd(i * 5 + s * 3) * 2300 - 300, w = 2 + 7 * rnd(i * 11 + s); return <polygon key={i} points={dir > 0 ? `${xx},${yy} ${xx + L},${yy - w / 2} ${xx + L},${yy + w / 2}` : `${xx + L},${yy} ${xx},${yy - w / 2} ${xx},${yy + w / 2}`} fill={c} />; }
    const a = (i / n) * PI * 2 + 0.12 * rnd(i + s), R0 = r0 * (0.85 + 0.6 * rnd(i * 3 + s)), R1 = 1300, w = 5 + 13 * rnd(i * 7 + s), ca = Math.cos(a), sa = Math.sin(a); return <polygon key={i} points={`${x + ca * R0},${y + sa * R0} ${x + ca * R1 - sa * w},${y + sa * R1 + ca * w} ${x + ca * R1 + sa * w},${y + sa * R1 - ca * w}`} fill={c} />; })}</svg>); };
export const Clarao: React.FC<{ op: number; c?: string }> = ({ op, c = "#ffffff" }) => (op <= 0.003 ? null : <div style={{ position: "absolute", inset: 0, background: c, opacity: op }} />);
/** folha seca / papel ao vento */
export const Folhinha: React.FC<{ p: V3; t: number; s?: number; c?: string }> = ({ p, t, s = 0.2, c = "#e8902e" }) => (<group position={p} rotation={[0.5 * Math.sin(t * 6), 0.5 * Math.sin(t * 4.1), t * 5]} scale={s}><TM geo={GEO.mecha} c={c} s={[0.66, 1, 0.1]} /><TM geo={GEO.capo} c="#9a4f14" p={[0, -0.03, 0.05]} s={[0.04, 0.34, 0.02]} noOl /><TM geo={GEO.capo} c="#9a4f14" p={[0.03, -0.6, 0]} r={[0, 0, 0.25]} s={[0.06, 0.14, 0.06]} ol={0.8} /></group>);
/** tufo seco de faroeste: rola quando não sobrou ninguém */
export const Tufo: React.FC<{ p: V3; giro: number; s?: number }> = ({ p, giro, s = 0.36 }) => (<group position={p} rotation={[0, 0, -giro]} scale={s}>{Array.from({ length: 11 }, (_, i) => <TM key={i} geo={GEO.torF} c={["#c08a45", "#a06d30", "#d6a45c"][i % 3]} r={[rnd(i) * PI, rnd(i * 3) * PI, rnd(i * 5) * PI]} s={[0.78 + 0.22 * rnd(i * 7), 0.7 + 0.3 * rnd(i * 9), 0.7]} ol={0.55} />)}</group>);
/** tremor de câmera por pancadas [[instante, força], …] */
export const tremor = (t: number, ps: [number, number][]): [number, number, number] => { let x = 0, y = 0, r = 0; ps.forEach(([a, f], i) => { const u = t - a; if (u < 0 || u > 0.7) return; const e = f * Math.exp(-u * 8.5); x += e * Math.sin(u * 95 + i); y += e * Math.cos(u * 83 + i * 2) * 1.15; r += e * 0.4 * Math.sin(u * 71 + i); }); return [x, y, r]; };
void ell; void mix; void toonM;
