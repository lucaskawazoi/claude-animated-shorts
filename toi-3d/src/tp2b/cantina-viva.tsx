// A CANTINA de quem usa. Cada colega tem o seu assunto (`assunto`), e a sala tem o dela: ventilador com sombra, folha na parede, pombo ladrão no peitoril, o pequeno que pula lá fora para ver o pote, a fila de formigas com a migalha, a goteira.
import React from "react";
import * as THREE from "three";
import { Cam, Ctx } from "../v4/palco";
import { F, P, PoseP, seq } from "../v4/cena-util";
import { PI, V3, cl, rnd, sm } from "../v4/num";
import { GEO, INK, Seg, TM, Traco, desenho } from "../v4/malha";
import { Cx } from "../v4/mundo";
import { V, W, both } from "../v4/l1-util";
import { Pombo } from "../v4/coisas-l1";
import { COLEGAS } from "./gente";
import { Pano } from "./pilar-vivo";
import { arte2 } from "../pecas/arte";
const Z = -4.6, H = 4.5, fr = (x: number) => x - Math.floor(x);

// ---------------- gente ----------------
/** o ciclo da ervilha: a Cora joga (0,16), ela bate na gelatina do Leo (0,42) */
export const ERV = 1.7;
/** 0 bia · 1 davi · 2 ravi · 3 cora · 4 leo · 5 mel · 6 gui · 7 yuki · 8 beto. Vem por cima da pose de quem come */
/** `v` = lado em que a Cora vê o Leo (+1 à esquerda dela, −1 à direita) */
export const assunto = (k: number, t: number, v = 1): PoseP => { const T = t + k * 0.7, s = Math.sin;
  if (k === 2) { const u = fr(t / 3.1), cai = sm(0, 0.72, u), ac = sm(0.74, 0.77, u) * (1 - sm(0.86, 1, u)), sono = u < 0.74; return P(sono ? F.dormindo : F.espanto, { np: 0.12 + 0.62 * cai * (sono ? 1 : 0) - 0.12 * ac, nr: 0.1 * s(t * 1.1) * (sono ? 1 : 0), cp: 0.1 + 0.16 * cai * (sono ? 1 : 0), hs: 0.05 * ac, sh: 0.5 * ac, ny: 0, m1: [-0.02, -0.12, 0.8] }); } // cochila e acorda num pulo
  if (k === 4) return P(F.vesgo, { mo: 0.05, gy: 1, np: -0.2 + 0.03 * s(t * 5), nr: 0.05 * s(t * 3.7), cr: 0.05 * s(t * 3.7 + 0.6), ny: 0, ...both([0.62, 0.16 + 0.08 * s(t * 4), 0.35]), h0: "aberta", h1: "aberta", sh: 0.4 }); // equilibra a gelatina no gorro
  if (k === 3) { const u = fr(t / ERV), j = sm(0, 0.12, u) * (1 - sm(0.14, 0.19, u)), ri = sm(0.44, 0.5, u) * (1 - sm(0.9, 1, u)); return P(ri > 0.4 ? F.gargalha : F.sagaz, { mo: ri > 0.4 ? 0.45 + 0.2 * s(t * 17) : 0, ny: 0.72 * v, gx: 0.5 * v, np: 0.04, cp: -0.06 * j + 0.1 * ri, cy: 0.12 * v, hs: 0.03 * ri * s(t * 17), m0: [-0.1, -0.24, 0.7], m1: j > 0.02 ? [-0.1, 0.5 * j - 0.1, 0.62 - 0.3 * j] : [0.02, 0.12, 0.86], h1: "pinca" }); } // artilheira de ervilha
  if (k === 7) return P(F.fofo, { o0: 0, o1: 0, fe: 1, nr: 0.2 * s(t * 5.6), np: 0.08 + 0.07 * Math.abs(s(t * 5.6)), cr: 0.1 * s(t * 2.8), cy: 0.18 * s(t * 2.8), ny: 0 }); // só ouve a música
  if (k === 8) { const u = fr(t * 1.5); return P(F.determinado, { m1: u < 0.45 ? [-0.2, 0.34, 0.66] : [-0.02, -0.12, 0.8], np: u < 0.45 ? 0.16 : 0.42, cp: 0.24, sh: 0.55, mo: u > 0.15 && u < 0.45 ? 0.5 : 0.1 * Math.abs(s(t * 14)), ny: 0 }); } // engole em dobro
  if (k === 5) return P(F.prosa, { m1: [-0.16, 0.34, 0.72], np: -0.02, nr: 0.24 * s(T * 0.9), ny: 0.2 * s(T * 0.9 + 0.4), mc: 0.8 * s(T * 1.7), ms: s(T * 1.3) }); // a colher é espelho
  if (k === 1) { const g = Math.max(0, s(T * 6.3)); return P(F.alegre, { mo: 0.25 + 0.35 * Math.abs(s(T * 11)), o0: 1, o1: 1, fe: 0, ny: -0.75, cy: -0.25, m0: [0.5, 0.2 + 0.5 * g, 0.4], h0: "aberta", hs: 0.03 * g, np: -0.04 }); } // conta vantagem para a Bia
  if (k === 0) return P(F.gargalha, { mo: 0.5 + 0.25 * s(T * 13), ny: 0.72, cy: 0.22, cp: -0.08 + 0.05 * s(T * 6.5), hs: 0.045 * Math.abs(s(T * 6.5)), np: -0.1, m0: [-0.24, 0.2, 0.72], h0: "aberta" }); // ri dele
  if (k === 6) { const u = fr(T / 2.6), v = sm(0.1, 0.45, u) * (1 - sm(0.55, 0.62, u)); return P(F.sagaz, { ny: -0.7 * v, gx: -0.8 * v, cr: 0.16 * v, m1: [0.5 * v, -0.1, 0.8 - 0.1 * v], h1: "pinca", np: 0.16 }); } // rouba a sobremesa do lado
  return {}; };
/** o que cada um tem na cabeça. A gelatina do Leo pula quando a ervilha acerta */
export const naCabecaDe = (k: number, t: number): React.ReactNode => { if (k !== 4) return null; const u = fr(t / ERV), b = Math.max(0, Math.sin((cl((u - 0.42) / 0.16)) * PI)), w = Math.exp(-Math.max(0, u - 0.42) * 6) * (u > 0.42 ? 1 : 0.15), j = Math.sin(t * 38) * w; return <group position={[0.02 * Math.sin(t * 3.7), 0.6 + 0.12 * b, 0.02]} rotation={[0, 0.4, 0.1 * Math.sin(t * 3.7) + 0.2 * j]} scale={[1 + 0.14 * j, 1 - 0.14 * j, 1]}><Cx s={[0.24, 0.02, 0.24]} p={[0, 0, 0]} c="#ffffff" rd={0.01} /><Cx s={[0.17, 0.15, 0.17]} p={[0, 0.085, 0]} c="#35c46a" rd={0.04} mk="skin" /><Cx s={[0.05, 0.03, 0.02]} p={[-0.03, 0.12, 0.086]} c="#c9ffdc" rd={0.01} noOl /></group>; };
/** a ervilha no ar, da mão da Cora até a gelatina do Leo; depois quica para o chão */
const Ervilha: React.FC<{ t: number; a: V3; b: V3 }> = ({ t, a, b }) => { const u = fr(t / ERV), v = cl((u - 0.16) / 0.26), w = cl((u - 0.42) / 0.34); if (u < 0.16 || w >= 1) return null; const p: V3 = w > 0 ? [b[0] - 0.55 * w, b[1] + 0.5 * w - 1.9 * w * w, b[2] + 0.42 * w] : [a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v + 0.9 * v * (1 - v), a[2] + (b[2] - a[2]) * v]; return p[1] < 0.02 ? null : <TM geo={GEO.sphM} c="#5cae4a" p={p} s={0.045} ol={0.8} />; };
/** o pequeno do lado de fora: pula para ver o pote por cima do peitoril */
const PULA = { ...COLEGAS[8], hairC: "#2aa65a", hairD: "#17703a", band: "#ffc42e", top: "#ff8a1f", topD: "#c4620c", k: 0.46 };
const Pequeno: React.FC<{ c: Ctx; cam: Cam }> = ({ c, cam }) => { const u = fr(c.t / 1.35 + 0.2), y = u < 0.62 ? 0.78 * 4 * (u / 0.62) * (1 - u / 0.62) : -0.06 * Math.sin(((u - 0.62) / 0.38) * PI); return <V c={c} d={PULA} cam={cam.p} q={384} lod={1} seed={3.3} vida={0} at={() => { const w = W(1.86, -5.2, 0.12); return { p: seq(0, [[0, P(F.esperanca, { np: -0.02, ny: -0.35, gx: -0.5, gy: -0.3, mo: 0.2 * cl(y), ...both([0.3, 0.6 * cl(y * 1.6), 0.5]), h0: "aberta", h1: "aberta" })]]), w: { ...w, pos: [w.pos[0], -0.1 + y, w.pos[2]] } }; }} />; };

// ---------------- a sala ----------------
const transp = (k: string, w: number, h: number, ppu: number, f: (g: any) => void, op = 1) => { let m = MATS.get(k); if (!m) { m = new THREE.MeshBasicMaterial({ map: desenho(k, w, h, ppu, f as any), transparent: true, opacity: op, depthWrite: false, toneMapped: false }); MATS.set(k, m); } return m; }, MATS = new Map<string, THREE.MeshBasicMaterial>();
/** galho de folhas em sombra (a árvore do pátio, pela janela atrás da câmera) */
const folhaS = (n: number) => transp(`cv-folha${n}`, 3, 2, 170, (g) => { g.fillStyle = "#8a3a72"; for (let i = 0; i < 30; i++) { const u = (i + 0.5) / 30, x = -1.35 + 2.6 * u, y0 = -0.82 + 0.85 * u * u, l = i % 2 ? 1 : -1, d = (0.12 + 0.5 * rnd(i * 7 + n * 5)) * l; g.beginPath(); g.ellipse(x + 0.1 * rnd(i + n), y0 + d, 0.17 + 0.05 * rnd(i), 0.062, l * (0.9 + 0.5 * rnd(i * 11 + n)), 0, 7); g.fill(); } g.strokeStyle = "#8a3a72"; g.lineWidth = 0.035; g.beginPath(); g.moveTo(-1.5, -0.9); g.quadraticCurveTo(0, -0.5, 1.4, 0.1); g.stroke(); }, 0.17);
const helice = () => transp("cv-helice", 2.8, 2.8, 120, (g) => { g.fillStyle = "rgba(120,60,90,0.2)"; for (let i = 0; i < 4; i++) { g.save(); g.rotate((i * PI) / 2); g.beginPath(); g.moveTo(0.1, -0.08); g.lineTo(1.25, -0.2); g.quadraticCurveTo(1.36, 0, 1.25, 0.16); g.lineTo(0.1, 0.08); g.fill(); g.restore(); } g.beginPath(); g.arc(0, 0, 0.2, 0, 7); g.fill(); });
/** marcas de uso no piso: molho pisado, arrasto de banco, chiclete, o canto gasto de quem corre para a porta */
const usoM = () => transp("cv-uso", 9, 7, 150, (g) => { g.lineCap = "round"; for (let i = 0; i < 40; i++) { const x = -4 + 8 * rnd(i * 3), y = -3 + 6 * rnd(i * 7), a = rnd(i * 11) * 3; g.strokeStyle = `rgba(110,70,90,${0.1 + 0.16 * rnd(i)})`; g.lineWidth = 0.014 + 0.02 * rnd(i * 5); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 0.2 * Math.cos(a), y + 0.2 * Math.sin(a), x + 0.42 * Math.cos(a + 0.3), y + 0.42 * Math.sin(a + 0.3)); g.stroke(); }
  g.fillStyle = "rgba(226,70,60,0.5)"; g.beginPath(); g.ellipse(-1.75, 1.1, 0.2, 0.13, 0.3, 0, 7); g.fill(); for (let i = 0; i < 5; i++) { g.globalAlpha = 0.5 - 0.09 * i; g.save(); g.translate(-1.5 + i * 0.26, 1.2 + (i % 2) * 0.17 + i * 0.05); g.rotate(1.7); g.beginPath(); g.ellipse(0, 0, 0.055, 0.1, 0, 0, 7); g.ellipse(0, 0.15, 0.045, 0.045, 0, 0, 7); g.fill(); g.restore(); } g.globalAlpha = 1;
  for (const [x, y, c] of [[1.9, 1.7, "#ff9fc4"], [-0.9, 2.0, "#9fd8ff"], [2.7, 0.2, "#c9f0a0"]] as const) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, 0.045, 0.036, 0.4, 0, 7); g.fill(); g.strokeStyle = "rgba(80,50,80,0.4)"; g.lineWidth = 0.008; g.stroke(); }
  g.fillStyle = "rgba(255,255,255,0.35)"; for (const [x, y] of [[-3, -1.35 + 0.8], [3.15, -0.9]]) { g.beginPath(); g.ellipse(x, y, 1.0, 0.16, 0, 0, 7); g.fill(); } });
/** azulejo que já foi trocado, dedo de molho na altura das crianças */
const paredeUso = () => transp("cv-parede", 4.2, 2.2, 200, (g) => { g.lineCap = "round"; for (const [x, y, c] of [[-1.5, 0.45, "#ffb52e"], [-1.3, 0.65, "#ff8fb4"], [1.1, 0.25, "#ffffff"], [0.3, 0.85, "#35c4b0"]] as const) { g.fillStyle = c; g.fillRect(x, y, 0.188, 0.188); g.strokeStyle = "rgba(40,40,90,0.35)"; g.lineWidth = 0.008; g.strokeRect(x, y, 0.188, 0.188); }
  g.strokeStyle = "rgba(200,60,60,0.45)"; g.lineWidth = 0.03; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-0.6 + i * 0.05, 0.16); g.lineTo(-0.5 + i * 0.05, 0.4 + 0.05 * (i % 2)); g.stroke(); }
});
const Formigas: React.FC<{ t: number }> = ({ t }) => <>{Array.from({ length: 12 }, (_, i) => { const u = fr(t * 0.035 + i / 12), x = -1.9 + 2.0 * u, z = 1.22 - 0.95 * u + 0.05 * Math.sin(u * 22); return <React.Fragment key={i}>{[-0.014, 0, 0.014].map((k) => <TM key={k} geo={GEO.sphL} c={INK} p={[x + k, 0.014 + 0.003 * Math.abs(Math.sin(t * 22 + i)), z - k * 0.4]} s={k ? 0.017 : 0.012} noOl />)}{i % 4 === 0 ? <TM geo={GEO.sphL} c="#ffe08a" p={[x + 0.01, 0.04, z]} s={0.034} ol={0.6} /> : null}</React.Fragment>; })}</>;
/** a cara que sobe na escotilha da porta vaivém, olha o pote e some. Duas crianças, cada uma no seu tempo */
const caraT = (k: number) => desenho(`cv-cara${k}`, 1, 1, 260, (g: any) => { g.lineWidth = 0.03; g.strokeStyle = INK; g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(0, 0.1, 0.3, 0.29, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = k ? "#7a3fd0" : "#2aa65a"; g.beginPath(); if (k) { g.moveTo(-0.33, 0.16); g.quadraticCurveTo(-0.34, -0.26, 0, -0.27); g.quadraticCurveTo(0.34, -0.26, 0.33, 0.16); g.lineTo(0.22, 0); g.lineTo(0.08, -0.05); g.lineTo(-0.02, 0.02); g.lineTo(-0.16, -0.04); } else { g.moveTo(-0.31, 0); g.quadraticCurveTo(-0.28, -0.32, 0, -0.32); g.quadraticCurveTo(0.28, -0.32, 0.31, 0); g.quadraticCurveTo(0, -0.12, -0.31, 0); } g.closePath(); g.fill(); g.stroke(); g.fillStyle = INK; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * 0.11, 0.12, 0.05, 0.075, 0, 0, 7); g.fill(); } g.fillStyle = "#fff"; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * 0.11 - 0.015, 0.09, 0.018, 0.024, 0, 0, 7); g.fill(); } g.fillStyle = INK; g.beginPath(); g.ellipse(0, 0.27, 0.03, 0.035, 0, 0, 7); g.fill(); });
const CARAS: THREE.MeshBasicMaterial[] = [];
const Espia: React.FC<{ k: number; t: number }> = ({ k, t }) => { const m = (CARAS[k] ??= (() => { const x = caraT(k).clone(); x.needsUpdate = true; return new THREE.MeshBasicMaterial({ map: x, transparent: true, depthWrite: false, toneMapped: false }); })()), u = fr(t / (3.7 + 1.3 * k) + 0.45 * k), y = sm(0.08, 0.2, u) * (1 - sm(0.72, 0.8, u)); m.map!.offset.set(0.16 * Math.sin(t * 1.9 + k * 2) * y, 0.95 * (1 - y)); return <mesh position={[1.6 + (k ? 0.52 : -0.52), 1.5, Z + 9.6 - 0.135]} rotation={[0, PI, 0]} material={m} renderOrder={2}><circleGeometry args={[0.195, 40]} /></mesh>; };
export const CantinaViva: React.FC<{ c: Ctx; cam: Cam; /** alguém tomou um susto: o pombo voa (segundo do plano) */ susto?: number; ervilha?: [V3, V3] | null }> = ({ c, cam, susto = 99, ervilha }) => { const t = c.t, v = c.tt - susto, foge = cl(v / 0.9), bica = Math.max(0, Math.sin(t * 6.5)) * (Math.sin(t * 1.1) > -0.2 ? 1 : 0), g = 2.4 * t;
  return (<Traco.Provider value={0.009}>
    <Pequeno c={c} cam={cam} />
    {foge < 1 ? <Pombo p={[4.42 + 1.2 * foge, 1.0 + 1.1 * foge, Z + 0.17 - 1.4 * foge]} ry={-0.5 - 1.4 * foge} s={0.62} t={t} voa={v > 0 ? 1 : 0} cab={[0.2 * Math.sin(t * 1.3), v > 0 ? 0 : 0.85 * bica, 0]} palp={0.15} /> : null}
    <TM geo={GEO.sphM} c="#ffd98a" p={[4.34, 1.01, Z + 0.32]} s={[0.06, 0.03, 0.05]} ol={0.7} />
    {/* ventilador de teto e a sombra dele (na arte 2 ele já vem no teto novo) */}{arte2() ? null : <><Seg a={[-0.9, H, -1.7]} b={[-0.9, 3.62, -1.7]} r={0.03} c="#ffffff" /><group position={[-0.9, 3.6, -1.7]} rotation={[0, g, 0]}><TM geo={GEO.cyl} c="#ffc42e" s={[0.3, 0.16, 0.3]} />{[0, 1, 2, 3].map((i) => <group key={i} rotation={[0, (i * PI) / 2, 0]}><Cx s={[0.95, 0.025, 0.24]} p={[0.62, 0, 0]} r={[0.2, 0, 0]} c={i % 2 ? "#ff7f6e" : "#ffffff"} rd={0.012} /></group>)}</group></>}
    <mesh position={[-1.35, 0.008, 0.75]} rotation={[-PI / 2, 0, g]} material={helice()} renderOrder={1}><planeGeometry args={[2.8, 2.8]} /></mesh>
    <Pano p={[0, 0.005, -0.4]} w={9} h={7} m={usoM()} rot={[-PI / 2, 0, 0]} />{arte2() ? null : <Pano p={[-0.1, 1.2, Z + 0.012]} w={4.2} h={2.2} m={paredeUso()} />}
    {[0, 1].map((n) => <mesh key={n} position={[-0.6 + n * 1.6 + 0.07 * Math.sin(t * (1.1 + 0.3 * n) + n * 2), 2.45 + 0.4 * n + 0.04 * Math.sin(t * 1.7 + n), Z + 0.02 + 0.004 * n]} rotation={[0, 0, 0.05 * Math.sin(t * 1.35 + n * 1.4) + n * 0.5]} material={folhaS(n)} renderOrder={1}><planeGeometry args={[4.2, 2.8]} /></mesh>)}
    <mesh position={[1.9 + 0.08 * Math.sin(t * 1.2), 0.009, 1.0]} rotation={[-PI / 2, 0, 0.6 + 0.05 * Math.sin(t * 1.5)]} material={folhaS(2)} renderOrder={1}><planeGeometry args={[4.4, 2.9]} /></mesh>
    {[0, 1].map((n) => <mesh key={`f${n}`} position={[-1.2 + n * 2.3 + 0.08 * Math.sin(t * (1.0 + 0.3 * n) + n), 2.35 + 0.35 * n, Z + 9.6 - 0.02 - 0.004 * n]} rotation={[0, PI, 0.06 * Math.sin(t * 1.3 + n * 1.7) + 0.3 * n]} material={folhaS(n)} renderOrder={1}><planeGeometry args={[4.4, 2.9]} /></mesh>)}<Espia k={0} t={t} /><Espia k={1} t={t} />
    <Formigas t={t} />{ervilha ? <Ervilha t={t} a={ervilha[0]} b={ervilha[1]} /> : null}
  </Traco.Provider>); };
