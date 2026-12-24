import React from "react";
import * as THREE from "three";
import { G } from "../../paint";
import { desenho } from "../../v4/malha";
import { V3, rnd } from "../../v4/num";
import { Dir } from "../../v4/luz";
import type { Plano, Saida } from "../../v4/palco";
import { dePlanos } from "../estudio/planos";
import { Caixa } from "../formas";
import type { Peca } from "../Bancada";
import { Amb, Ambiente } from "../luz";
import { Onibus as Velho } from "../../v4/coisas-l3";
import { Banco, GuardaChuva, JAN, LUGAR, Onibus, Onibus10, OnibusP, PORTA_X, paraTP4 } from "./onibus";
import { useThree } from "@react-three/fiber";
/** a rua que a lataria devolve: céu largo em cima, linha das casas, asfalto */
const RUA: Amb = { ceu: "#9fd0ff", meio: "#f4ead8", chao: "#7a6c70", luzes: [[[-0.5, 0.8, 0.5], [0.22, 0.22], "#fff2cf", 24], [[-1, 0.55, 0.2], [1.6, 0.5], "#eaf5ff", 2.4], [[0.5, 0.5, 1], [1.6, 0.45], "#eaf5ff", 2]], i: 0.55 };
const { PI } = Math;
/** uma rua qualquer lá fora, só para a janela ter o que mostrar na foto */
const ruaT = () => desenho("on7-rua-foto", 40, 9, 100, (g: G) => { const q = g.createLinearGradient(0, -4.5, 0, 2.5); q.addColorStop(0, "#7fbdf5"); q.addColorStop(0.7, "#dff0f8"); q.addColorStop(1, "#f6e6c8"); g.fillStyle = q; g.fillRect(-20, -4.5, 40, 9); const C = ["#e9a48e", "#a9c4e0", "#f1cf86", "#b9a3d2", "#9fcfb8", "#eab0bc"]; for (let i = 0; i < 15; i++) { const x = -20 + i * 2.7, h = 3 + 1.8 * rnd(i * 5 + 2); g.fillStyle = C[i % 6]; g.fillRect(x, 3.2 - h, 2.6, h + 1); g.fillStyle = "#b8604e"; g.fillRect(x - 0.06, 3.1 - h, 2.72, 0.22); for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) { g.fillStyle = "#fff6e4"; g.fillRect(x + 0.32 + a * 1.16, 3.7 - h + b * 1.2, 0.8, 0.86); g.fillStyle = "#6f93bd"; g.fillRect(x + 0.4 + a * 1.16, 3.78 - h + b * 1.2, 0.64, 0.7); } } for (let i = 0; i < 9; i++) { const x = -19 + i * 4.6; for (let k = 0; k < 16; k++) { g.fillStyle = k % 2 ? "#5fa35a" : "#7fbd62"; g.beginPath(); g.arc(x + (rnd(i * 9 + k) - 0.5) * 1.5, 0.9 + (rnd(i * 7 + k * 3) - 0.5) * 1.5, 0.32, 0, 2 * PI); g.fill(); } g.fillStyle = "#7a5238"; g.fillRect(x - 0.07, 1.4, 0.14, 2); } g.fillStyle = "#d9c3ae"; g.fillRect(-20, 3.2, 40, 1.4); }, 4096);
const Rua = () => <mesh position={[0, 3.4, 4]}><cylinderGeometry args={[8.8, 8.8, 9, 64, 1, true]} /><meshBasicMaterial map={ruaT()} side={THREE.BackSide} toneMapped={false} /></mesh>;
/** uma linha por peça: { nome, cx: [largura, altura, fundo], nova: () => <Nova />, hoje: () => <Velha /> } */
export const ONIBUS: Peca[] = [
  { nome: "onibus-fora", cx: [2.4, 2.9, 8], c: [0, 1.35, -4.05], ry: -0.8, alto: 0.17, luz: "rua", nova: ({ t }) => <><Ambiente a={RUA} /><Onibus t={t} farol={1} porta={1} baixa={1} /></>, hoje: () => <Velho p={[0, 0, 0]} /> },
  { nome: "onibus-frente", cx: [2.4, 2.9, 2.4], c: [0, 1.4, -0.6], ry: 0.42, alto: 0.1, luz: "rua", nova: ({ t }) => <><Ambiente a={RUA} /><Onibus t={t} farol={1} seta={1} /></>, hoje: () => <Velho p={[0, 0, 0]} /> },
  // por dentro: o ônibus vem de costas para a câmera (a parede da bancada fica no fundo, em −z)
  { nome: "onibus-dentro", cx: [2.1, 1.9, 2.2], c: [-0.15, 1.5, 1.2], ry: 0, alto: 0.05, luz: "rua", nova: ({ t }) => <><Rua /><Onibus ry={PI} t={t} farol={1} luz={0.8} /></>, hoje: () => <Velho p={[0, 0, 0]} ry={PI} /> },
  // a 4ª fileira vista do corredor, da frente para trás
  { nome: "onibus-fileira", cx: [2.2, 1.9, 2.2], c: [-0.12, 0.87, -0.11], ry: -0.5, alto: 0.2, luz: "rua", nova: ({ t }) => <><Rua /><Onibus p={[0, 0, 6]} t={t} farol={1} luz={0.8} /></>, hoje: () => <Velho p={[0, 0, 6]} /> },
  { nome: "onibus-banco", cx: [1.9, 1.25, 0.9], c: [0, 0.55, 0], ry: 0.35, alto: 0.24, luz: "rua", nova: ({ t }) => <><group position={[0.5, -0.6, 0]}><Banco p={[0, 0, 0]} sem={0.2} remendo={3} remX={0.2} /></group><group position={[-0.5, -0.6, 0]} rotation={[0, PI + 0.5, 0]}><Banco p={[0, 0, 0]} sem={0.6} remendo={1} remX={0.2} costas={0} /><GuardaChuva p={[-0.28, 1.812, -0.445]} ry={PI} bal={0.05 * Math.sin(t * 2.2)} /></group></> },
];

// PLANOS do ônibus na rua, com sol de verdade entrando pela janela: `ALVO=src/pecas/parque/bancada-onibus.tsx src/pecas/estudio/ver.sh fora,frente,tras,corredor,catraca,fileira,rasgo,motorista folha.jpg`
const Calcada = () => <><Caixa s={[60, 0.1, 60]} p={[0, -0.05, 0]} rd={0.01} m="asfalto" c="#8d8794" /><Caixa s={[9, 0.13, 60]} p={[-6.15, 0.065, 0]} rd={0.02} m="concreto" c="#d9c8b6" /><Caixa s={[0.16, 0.15, 60]} p={[-1.62, 0.07, 0]} rd={0.03} m="pedra" c="#cfc6c0" />{Array.from({ length: 9 }, (_, i) => <Caixa key={i} s={[0.13, 0.012, 1.6]} p={[2.9, 0.002, -14 + i * 3.2]} rd={0.004} m="metalPintado" c="#f4ead6" o={{ gasto: 1, lasca: 0.4, sob: "#8d8794" }} />)}</>;
const Longe = () => <mesh position={[0, 4.4, -4]}><cylinderGeometry args={[17, 17, 11.5, 64, 1, true]} /><meshBasicMaterial map={ruaT()} side={THREE.BackSide} toneMapped={false} /></mesh>;
const V: Record<string, [V3, V3, number, Partial<OnibusP>?]> = {
  fora: [[-5.1, 1.75, 4.9], [-0.1, 1.28, -2.7], 34, { porta: 1, baixa: 1 }], frente: [[3.9, 1.5, 4.3], [0.25, 1.32, -1.5], 34, { seta: -1 }], tras: [[3.9, 1.8, -12.2], [0.1, 1.35, -6.8], 34, { freia: 0.5 }],
  corredor: [[0.03, 1.66, -7.15], [0, 1.4, -1], 52], catraca: [[0.24, 1.86, -3.75], [-0.16, 1.22, -1.5], 46], fileira: [[-0.06, 1.62, -3.05], [0.42, 1.2, -5.5], 48], rasgo: [[0.02, 1.62, -3.35], [-0.54, 1.1, -4.2], 36], motorista: [[-0.02, 1.78, -1.75], [0.42, 1.38, -0.5], 48] };
const plano = (k: string): Saida => { const [p, l, fov, x] = V[k], fora = x !== undefined; return { arte: 2, cam: { p, l, fov, near: 0.02 }, foco: l, faixa: fora ? 9 : 3.2, boke: fora ? 0.7 : 1, ao: 0.3, luz: <><hemisphereLight args={["#d5e4fa", "#c39a86", fora ? 1.15 : 1.0]} /><Dir dir={fora ? (k === "tras" ? [0.75, 0.8, -0.5] : k === "frente" ? [0.7, 0.85, 0.6] : [-0.75, 0.85, 0.55]) : [0.8, 0.62, 0.1]} alvo={[0, 1, -4]} c="#ffe9c6" i={2.7} r={7} far={44} sombra mole={0.05} /><Dir dir={[-0.4, 0.4, -0.8]} alvo={[0, 1, -4]} c="#a9bcff" i={0.45} /><Ambiente a={RUA} /></>, nos: <><Calcada /><Longe /><Onibus t={0.4} farol={1} luz={fora ? 0.3 : 0.7} {...x} /></> }; };
/** prova do jeito do TP4: bola vermelha no centro de cada `JAN`, na soleira (`PORTA_X`) e no lugar do motorista; atrás, a versão de longe, só casca */
const Conta = () => { const cena = useThree((x) => x.scene); React.useEffect(() => { let n = 0, m = 0; cena.traverse((o) => { const q = o as THREE.InstancedMesh; if (q.isMesh) { m++; n += ((q.geometry.index?.count ?? q.geometry.attributes.position.count) / 3) * (q.isInstancedMesh ? q.count : 1); } }); console.log(`>> onibus: ${Math.round(n)} triângulos em ${m} malhas`); }); return null; };
const tp4 = (): Saida => ({ ...plano("fora"), cam: { p: [2.6, 1.9, 8.6], l: [0.6, 1.25, 0], fov: 40, near: 0.02 }, foco: [0.6, 1.25, 1], nos: <><Calcada /><Conta /><Onibus10 t={0.4} porta={1} baixa={1} aberta={[3]} pisca={1} />{[...[0, 1, 2, 3, 4].map((i) => [JAN(i), 1.87, 1.06] as V3), [PORTA_X, 0.36, 1.1] as V3, paraTP4(LUGAR.motorista)].map((p, i) => <mesh key={i} position={p}><sphereGeometry args={[0.07, 16, 12]} /><meshBasicMaterial color="#ff2020" /></mesh>)}<Onibus p={[-3.4, 0, -4.6]} ry={PI / 2 - 0.2} t={0.4} dentro={0} longe farol={0} /></> });
export const PLANOS_ONIBUS: Plano[] = [...Object.keys(V).map((k, i) => ({ id: k, t0: i, f: () => plano(k) })), { id: "tp4", t0: 20, f: tp4 }];
export const estudio = dePlanos(PLANOS_ONIBUS);
