// Coisas do TP10 em ESBOÇO: servem para a câmera e a atuação. A peça boa (src/pecas/lojas/vigia.tsx, src/pecas/**) entra com o mesmo nome.
import React from "react";
import { CadeiraCozinha, MesaCozinha, MesaNua } from "../pecas/cozinha/mesa";
import type { Quem } from "../pecas/cozinha/planta";
import { Cozinha } from "../pecas/cozinha/sala";
import { LapisUsado } from "../pecas/aula/mesa";
import { Enfeites } from "../pecas/festa/festa";
import { BatenteCozinha, LuzBatente } from "../pecas/lojas/batente";
import { ApitoVigia, BaldeVigia, CornetaVigia, PlacarPedras } from "../pecas/lojas/vigia";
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
export const Balde10: React.FC<{ p: V3; t: number; s?: number }> = ({ p, t, s = 1 }) => <BaldeVigia p={p} t={t} s={s * 1.1} alca={0} />;

/** placar de pedrinhas: `vo` 0..1 = o morro do avô (com a plantinha) · o do neto é só o lugar alisado. Zero no chão */
export const Placar10: React.FC<{ p: V3; ry?: number }> = ({ p, ry = 0 }) => <PlacarPedras p={p} r={[0, ry, 0]} s={1.1} />;

/** apito de latão com cordão. Zero no bocal, corpo para −z */
export const Apito10: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r = [0, 0, 0], s = 1 }) => <group position={p} rotation={r} scale={s}><ApitoVigia p={[0, 0, -0.037]} r={[0, -Math.PI / 2, 0]} s={1.35} cordao={false} /></group>;
/** corneta: zero no bocal, boca para −z (0,42) */
export const Corneta10: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r = [0, 0, 0], s = 1 }) => <group position={p} rotation={r} scale={s}><CornetaVigia p={[-0.02, -0.04, -0.215]} /></group>;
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
