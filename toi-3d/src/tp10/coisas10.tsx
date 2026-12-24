// Coisas do TP10 em ESBOÇO: servem para a câmera e a atuação. A peça boa (src/pecas/lojas/vigia.tsx, src/pecas/**) entra com o mesmo nome.
import React from "react";
import { CadeiraCozinha, MesaCozinha, MesaNua } from "../pecas/cozinha/mesa";
import type { Quem } from "../pecas/cozinha/planta";
import { Cozinha } from "../pecas/cozinha/sala";
import { LapisUsado } from "../pecas/aula/mesa";
import { Enfeites } from "../pecas/festa/festa";
import { BatenteCozinha, LuzBatente } from "../pecas/lojas/batente";
import * as THREE from "three";
import { V3, cl, mix, rnd, sm } from "../v4/num";
import { GEO, Seg, TM, toonM } from "../v4/malha";
import { Cx } from "../v4/mundo";


/** janela vista da rua, com cortina acesa e uma sombra atrás. Zero no centro; 1 × 1,2. `acesa` 0..1 */
export const Janela10: React.FC<{ p: V3; acesa?: number; quem?: "dente" | "conta" | "saudade" | "bebe"; t?: number; cor?: string }> = ({ p, acesa = 1, quem, t = 0, cor = "#ffd98a" }) => { const luz = React.useMemo(() => new THREE.MeshBasicMaterial(), []), S = "#7a4a3a"; luz.color.set("#2a2c5a").lerp(new THREE.Color(cor), acesa); const b = Math.sin(t * 1.9), so = (x: number, y: number, sx: number, sy: number, rz = 0, k = 0) => <mesh key={`${x}${y}${k}`} geometry={GEO.sph} material={toonM(S, "skin", undefined, { op: acesa })} position={[x, y, 0.012 + 0.002 * k]} rotation={[0, 0, rz]} scale={[sx, sy, 0.004]} />;
  return (<group position={p}><mesh position={[0, 0, 0]} material={luz}><planeGeometry args={[0.96, 1.16]} /></mesh>{[-0.36, -0.24, 0.24, 0.36].map((x) => <mesh key={x} position={[x, 0, 0.006]}><planeGeometry args={[0.03, 1.16]} /><meshBasicMaterial color="#e8b060" transparent opacity={0.45 * acesa} /></mesh>)}
    {acesa > 0.05 && quem === "dente" ? <group rotation={[0, 0, 0.05 * b]}>{so(0, -0.36, 0.5, 0.5)}{so(0.02, 0.05, 0.38, 0.42, 0, 1)}{so(0.2, -0.02, 0.2, 0.2, 0, 2)}{so(-0.07, 0.33, 0.16, 0.07, 0.5, 3)}{so(0.1, 0.33, 0.16, 0.07, -0.5, 4)}{so(0.23, -0.16, 0.13, 0.3, 0.3, 5)}</group> : null}
    {acesa > 0.05 && quem === "conta" ? <group>{so(-0.12, -0.36, 0.46, 0.46)}{so(-0.02, 0 + 0.012 * b, 0.32, 0.34, 0.3, 1)}{so(0.16, -0.14, 0.09, 0.34, -0.3, 2)}{[0, 1, 2, 3].map((i) => <mesh key={i} position={[0.3 + 0.012 * (i % 2), -0.4 + 0.075 * i, 0.02]} rotation={[0, 0, 0.12 * Math.sin(i * 7)]} material={toonM(S, "skin", undefined, { op: acesa })}><planeGeometry args={[0.24, 0.05]} /></mesh>)}</group> : null}
    {acesa > 0.05 && quem === "saudade" ? <group>{[[-0.14, -0.38, 0.045, 0.34], [0.14, -0.38, 0.045, 0.34], [0, -0.2, 0.36, 0.06], [-0.15, 0.06, 0.05, 0.5], [0.15, 0.06, 0.05, 0.5], [0, 0.22, 0.32, 0.07], [0, 0.06, 0.32, 0.05]].map(([x, y, w, h], i) => <mesh key={i} position={[x, y, 0.012]} material={toonM(S, "skin", undefined, { op: acesa })}><planeGeometry args={[w, h]} /></mesh>)}{so(0.15, 0.34, 0.2, 0.06, 0.12, 1)}{so(0.15, 0.38, 0.12, 0.12, 0.12, 2)}</group> : null}
    {acesa > 0.05 && quem === "bebe" ? <group position={[0.1 * b, 0.02 * Math.abs(Math.cos(t * 1.9)), 0]} rotation={[0, 0, 0.09 * b]}>{so(-0.04, -0.34, 0.42, 0.56)}{so(-0.08, 0.12, 0.3, 0.33, 0, 1)}{so(0.16, -0.1, 0.3, 0.2, 0.4, 2)}{so(0.24, 0.02, 0.16, 0.17, 0, 3)}</group> : null}
    {([[0, 0.62, 1.12, 0.09], [0, -0.64, 1.2, 0.12], [-0.52, 0, 0.09, 1.24], [0.52, 0, 0.09, 1.24], [0, 0, 0.04, 1.16], [0, 0.12, 0.96, 0.04]] as const).map(([x, y, w, h], i) => <Cx key={i} s={[w, h, i === 1 ? 0.2 : 0.1]} p={[x, y, i === 1 ? 0.09 : 0.05]} c={i === 1 ? "#ffffff" : "#e9f0ff"} rd={0.02} />)}</group>); };

/** o balde que ele nunca usou: três peixinhos dando a volta. Zero no chão */
export const Balde10: React.FC<{ p: V3; t: number; s?: number }> = ({ p, t, s = 1 }) => { const g = React.useMemo(() => new THREE.CylinderGeometry(0.2, 0.15, 0.32, 36, 1, true), []); return (<group position={p} scale={s}><mesh geometry={g} material={React.useMemo(() => new THREE.MeshStandardMaterial({ color: "#b8c4d8", metalness: 0.35, roughness: 0.45, side: THREE.DoubleSide }), [])} position={[0, 0.16, 0]} castShadow /><TM geo={GEO.torF} c="#dbe4f2" p={[0, 0.32, 0]} r={[Math.PI / 2, 0, 0]} s={[0.41, 0.41, 0.2]} /><mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.265, 0]}><circleGeometry args={[0.185, 40]} /><meshStandardMaterial color="#4fb8e8" transparent opacity={0.55} roughness={0.08} /></mesh><mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.06, 0]}><circleGeometry args={[0.16, 32]} /><meshStandardMaterial color="#2f7fb0" /></mesh>
  {[0, 1, 2].map((i) => { const a = -t * (0.9 + 0.12 * i) + i * 2.1, R = 0.105 - 0.018 * i, y = 0.225 - 0.022 * i; return <group key={i} position={[R * Math.cos(a), y, R * Math.sin(a)]} rotation={[0, -a - Math.PI / 2 + Math.PI, 0.0]}><TM geo={GEO.sph} c={["#ff8a2e", "#ffb02e", "#ff6a3c"][i]} noOl p={[0, 0, 0]} s={[0.034, 0.036, 0.085]} /><TM geo={GEO.cone} c="#ffd08a" noOl p={[0.012 * Math.sin(t * 11 + i), 0, -0.055]} r={[Math.PI / 2, 0, 0]} s={[0.012, 0.045, 0.05]} /></group>; })}</group>); };

/** placar de pedrinhas: `vo` 0..1 = o morro do avô (com a plantinha) · o do neto é só o lugar alisado. Zero no chão */
const PEDRA = ["#c9c2d4", "#a9a6c0", "#e0d6cc", "#8f93b0", "#d6b8a8"];
export const Placar10: React.FC<{ p: V3; ry?: number }> = ({ p, ry = 0 }) => (<group position={p} rotation={[0, ry, 0]}>{Array.from({ length: 74 }, (_, i) => { const n = Math.floor(Math.sqrt(i)), v = i * 2.399, k = 1 - i / 74, R = 0.17 * Math.sqrt(1 - k * k * 0.92) * (0.75 + 0.35 * Math.abs(Math.sin(i * 5.1))); void n; return <TM key={i} geo={GEO.sph} c={PEDRA[i % 5]} p={[-0.24 + R * Math.cos(v), 0.02 + 0.17 * k * k, R * Math.sin(v)]} r={[0, v, 0.3 * Math.sin(i)]} s={[0.066, 0.042, 0.052]} />; })}
  <Seg a={[-0.24, 0.18, 0]} b={[-0.235, 0.29, 0.01]} r={0.007} c="#4fa84a" />{[-1, 1].map((k) => <TM key={k} geo={GEO.sph} c="#6cc65a" p={[-0.235 + 0.035 * k, 0.29 + 0.01 * k, 0.01]} r={[0, 0, 0.5 * k]} s={[0.075, 0.018, 0.04]} />)}<Seg a={[0.02, 0.012, -0.2]} b={[0.0, 0.012, 0.2]} r={0.011} r2={0.008} c="#8a5a34" /><mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.24, 0.006, 0]}><circleGeometry args={[0.15, 36]} /><meshStandardMaterial color="#c9a274" roughness={1} /></mesh></group>);

/** apito de latão com cordão. Zero no bocal, corpo para −z */
export const Apito10: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r = [0, 0, 0], s = 1 }) => (<group position={p} rotation={r} scale={s}><Cx s={[0.026, 0.016, 0.04]} p={[0, 0, -0.02]} c="#ffcf4a" rd={0.006} /><TM geo={GEO.cyl} c="#f2b52e" p={[0, -0.008, -0.052]} r={[0, 0, Math.PI / 2]} s={[0.042, 0.03, 0.042]} /><TM geo={GEO.torF} c="#d99a1c" p={[0, -0.03, -0.064]} s={[0.016, 0.016, 0.02]} /></group>);
/** corneta: zero no bocal, boca para −z (0,42) */
const SINO_C = new THREE.LatheGeometry([[0.012, 0], [0.012, 0.2], [0.018, 0.28], [0.036, 0.35], [0.075, 0.41], [0.082, 0.42]].map(([x, y]) => new THREE.Vector2(x, y)), 32);
export const Corneta10: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r = [0, 0, 0], s = 1 }) => (<group position={p} rotation={r} scale={s}><TM geo={SINO_C} c="#ffc53a" r={[-Math.PI / 2, 0, 0]} /><TM geo={GEO.torF} c="#ffc53a" p={[0, -0.05, -0.16]} r={[0, Math.PI / 2, 0]} s={[0.17, 0.11, 0.17]} /><TM geo={GEO.torF} c="#e08a12" p={[0, 0, -0.42]} s={[0.165, 0.165, 0.1]} /></group>);
/** o batente do TP10 por cima do de sempre: madeira lisa e um risco só, grosso, preto, de um ano no mesmo lugar. `novo` 0..1 = o risco fino da quarta-feira, um dedo acima */
export const BATENTE: V3 = [0.85, 1.235, -1.876];
/** o batente fica onde a cozinha acaba (z 4,2 dela). As cenas foram marcadas com o risco em z −1,876; aqui é a cozinha que anda, e a marcação não muda. A câmera está no corredor e vê a cozinha pelo vão */
const VAO10: V3 = [0.33, 0, -1.951];
export const LuzVao: React.FC<{ dia?: boolean; k?: number }> = ({ dia, k }) => <LuzBatente p={VAO10} hora={dia ? "dia" : "noite"} k={k} />;
export const NoBatente: React.FC<{ t: number; novo?: number; dia?: boolean }> = ({ t, novo = 0, dia }) => <><group position={[0, 0, VAO10[2] - 4.2]}><Cozinha t={t} dia={dia ? 1 : 0} luz={dia ? 0 : 0.12} semFrente semVapor aceso={0} /><MesaCozinha t={t} semPao semCadeira={["mae"]} />{dia ? <Enfeites t={t} /> : null}</group><BatenteCozinha p={VAO10} parede={[2.93, 2.27]} chao={4} novo={novo} /></>;
/** a cozinha de casa, inteira, com a mesa nua e as cadeiras de `quem`. Geladeira à DIREITA (x 1,98 · z −1,56, frente em −1,25), fogão à esquerda, janela no meio */
export const Coz10: React.FC<Omit<React.ComponentProps<typeof Cozinha>, "semVapor"> & { quem?: Quem[]; mesa?: boolean }> = ({ dia = 0, luz = 1, aceso = 0, quem = ["eu", "vo"], mesa = true, ...o }) => <><Cozinha {...o} dia={dia} luz={dia ? 0 : luz} aceso={aceso} semVapor />{mesa ? <MesaNua /> : null}{quem.map((q) => <CadeiraCozinha key={q} q={q} />)}</>;
/** onde a geladeira fica, e o olho de quem mora dentro dela: atrás do pudim, na prateleira do meio, olhando para a porta (`Coz10 abre`) */
export const GEL10: V3 = [1.98, 0, -1.56];
export const dentroGel = (u = 0): { p: V3; l: V3; fov: number; near: number; far: number } => ({ p: [GEL10[0] + 0.1 - 0.03 * u, 0.835, GEL10[2] - 0.2], l: [GEL10[0] - 0.05, 0.8, GEL10[2] + 1], fov: 60, near: 0.02, far: 60 });
/** o lápis dele: sextavado, vermelho, mordido. Ponta em −x; `toco` 1..0 = quanto sobra */
export const Lapis10: React.FC<{ p: V3; r?: V3; s?: number; toco?: number }> = ({ p, r = [0, 0, 0], s = 1, toco = 1 }) => (<group position={p} rotation={r} scale={s}><LapisUsado p={[0.02 + 0.13 * toco, 0, 0]} r={[0, 0, -Math.PI / 2]} c="#e8453b" mordido uso={(0.16 - Math.max(0.016, 0.13 * toco - 0.028)) / 0.08} /></group>);
void mix; void sm;

/** o céu da cidade apagada: estrelas até o chão, em volta da câmera (o céu da cidade não tem nenhuma). `k` 0..1 = quantas já nasceram, das maiores para as menores */
const N_EST = 1500, D_EST = 240, COR_EST = ["#ffffff", "#dfe9ff", "#fff1cf", "#c9dcff"].map((x) => new THREE.Color(x));
export const Estrelas10: React.FC<{ k?: number; t: number; em?: V3 }> = ({ k = 1, t, em = [0, 0, 0] }) => {
  const m = React.useMemo(() => new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshBasicMaterial({ toneMapped: false, fog: false }), N_EST), []), M = new THREE.Matrix4(), q = new THREE.Quaternion(), c = new THREE.Color(), n = Math.floor(N_EST * cl(k));
  for (let i = 0; i < n; i++) { const a = rnd(i * 3 + 1) * 6.2832, h = 0.03 + 0.97 * rnd(i * 5 + 2) ** 1.6, r = Math.sqrt(1 - h * h), g = Math.pow(1 - i / N_EST, 2), s = 0.13 + 0.5 * g; M.compose(new THREE.Vector3(em[0] + D_EST * r * Math.cos(a), em[1] + D_EST * h, em[2] + D_EST * r * Math.sin(a)), q, new THREE.Vector3(s, s, s)); m.setMatrixAt(i, M); m.setColorAt(i, c.copy(COR_EST[i % 4]).multiplyScalar((0.9 + 1.6 * g) * (0.8 + 0.2 * Math.sin(t * 2.3 + i * 1.7)))); }
  m.count = n; m.frustumCulled = false; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; return <primitive object={m} dispose={null} />; };
