// O PÁTIO DO TP15: mesa de pedra embaixo da torre do relógio. Zero = chão, no meio da mesa. +z é o largo (de onde a câmera olha); a frente da torre fica em z −0,95, e o eixo dela em x −2,2.
import React from "react";
import * as THREE from "three";
import type { SaidaC } from "../cidade/cena";
import { ancora } from "../cidade/mapa";
import { TorreSolta } from "../cidade/lugares/escola-torre";
import { MESA_PEDRA, MesaPedra } from "../pecas/parque/serio";
import { Caixa, Copias, P, Torno, geo } from "../pecas/formas";
import { PI, V3, cl, mix, rnd, sm } from "../v4/num";
import type { Cam, Ctx } from "../v4/palco";

/** o meio da mesa no mundo */
export const MESA15: V3 = [152.2, 0.05, -32.72];
export const PATIO = ancora(MESA15, 0);
/** tampo, no zero do pátio; o ponto da queda de braço fica um pouco para a câmera */
export const TAMPO_P = MESA_PEDRA.y, O_PATIO: V3 = [0, TAMPO_P, 0.14], BANCO_P = 0.56;
/** raiz de quem senta no banco de pedra */
export const RAIZ_P = 0.33;
/** a frente da torre, em z do pátio */
export const FRENTE = -34 - MESA15[2];
/** o tombo inteiro: a frente da torre encosta na mão dele a 1,2 m do chão */
export const TOMBO = 0.7;
export const DO_MUNDO = (p: V3): V3 => [p[0] - MESA15[0], p[1] - MESA15[1], p[2] - MESA15[2]];
/** ponto da frente da torre (x do pátio, altura na parede em pé, quanto sai da parede) com ela tombada em `cai` */
export const naTorre = (x: number, h: number, cai: number, fora = 0): V3 => [x, -0.05 + h * Math.cos(cai) - fora * Math.sin(cai), FRENTE + h * Math.sin(cai) + fora * Math.cos(cai)];

// ---------------- a rachadura ----------------
/** o caminho dela: sai do pé da mesa, dá a volta no largo e sobe a parede da torre até o relógio. `CHAO15` em [x, z]; `PAREDE15` em [x, altura] */
export const CHAO15: [number, number][] = [[0.1, 0.15], [0.9, 0.9], [2.2, 1.9], [3.3, 4.1], [2.4, 6.6], [0.4, 8.6], [-2.6, 9.6], [-5.8, 8.7], [-7.6, 6.1], [-7.2, 3.2], [-5.9, 1.2], [-4.62, FRENTE + 0.02]];
export const PAREDE15: [number, number][] = [[-4.62, 0], [-4.5, 1.3], [-4.66, 2.6], [-4.3, 3.9], [-4.45, 5.2], [-4.0, 6.3], [-3.9, 7.4], [-3.35, 8.2], [-3.0, 8.9]];
const quebra = (P: [number, number][], n: number, tr: number) => { const o: [number, number][] = []; for (let i = 0; i + 1 < P.length; i++) for (let k = 0; k < n; k++) { const u = k / n, s = i * n + k; o.push([mix(P[i][0], P[i + 1][0], u) + (s ? tr * (rnd(s * 3.7) - 0.5) : 0), mix(P[i][1], P[i + 1][1], u) + (s ? tr * (rnd(s * 5.3) - 0.5) : 0)]); } o.push(P[P.length - 1]); return o; };
const CH = quebra(CHAO15, 9, 0.3), PA = quebra(PAREDE15, 7, 0.24);
/** onde a ponta da rachadura do chão está em `k` 0..1 (para a câmera seguir) */
export const pontaChao = (k: number): V3 => { const f = cl(k) * (CHAO15.length - 1), i = Math.min(CHAO15.length - 2, Math.floor(f)), u = f - i; return [mix(CHAO15[i][0], CHAO15[i + 1][0], u), 0, mix(CHAO15[i][1], CHAO15[i + 1][1], u)]; };
export const pontaParede = (k: number): [number, number] => { const f = cl(k) * (PAREDE15.length - 1), i = Math.min(PAREDE15.length - 2, Math.floor(f)), u = f - i; return [mix(PAREDE15[i][0], PAREDE15[i + 1][0], u), mix(PAREDE15[i][1], PAREDE15[i + 1][1], u)]; };
const fita = (nome: string, L: [number, number][], w: number, plano: (a: number, b: number) => V3) => geo(nome, () => { const p: number[] = [], ix: number[] = []; L.forEach(([a, b], i) => { const q = L[Math.min(L.length - 1, i + 1)], r = L[Math.max(0, i - 1)], dx = q[0] - r[0], dy = q[1] - r[1], n = Math.hypot(dx, dy) || 1, h = w * (0.45 + 0.9 * rnd(i * 2.1)) * (i === L.length - 1 ? 0.1 : 1) * mix(1.25, 0.6, i / L.length); p.push(...plano(a - (dy / n) * h, b + (dx / n) * h), ...plano(a + (dy / n) * h, b - (dx / n) * h)); if (i) { const k = 2 * i; ix.push(k - 2, k - 1, k, k - 1, k + 1, k); } }); const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); return g; });
const ESC = new THREE.MeshBasicMaterial({ color: "#2a1d3a", side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4 }), CLA = new THREE.MeshStandardMaterial({ color: "#fff1d6", side: THREE.DoubleSide, roughness: 0.9, polygonOffset: true, polygonOffsetFactor: -3 });
const Fita: React.FC<{ n: string; L: [number, number][]; k: number; w: number; plano: (a: number, b: number) => V3 }> = ({ n, L, k, w, plano }) => { const N = 6 * Math.max(0, Math.round(cl(k) * (L.length - 1))); if (!N) return null; return <>{([["b", 1.9, CLA], ["a", 1, ESC]] as const).map(([q, f, m]) => { const g = fita(`tp15-${n}${q}`, L, w * f, plano).clone(); g.setDrawRange(0, N); return <mesh key={q} geometry={g} material={m} receiveShadow />; })}</>; };
/** `k` 0..1 cresce pelo chão */
export const RachaChao: React.FC<{ k: number; w?: number }> = ({ k, w = 0.028 }) => <group position={[0, 0.034, 0]}><Fita n="racha-chao" L={CH} k={k} w={w} plano={(a, b) => [a, 0, b]} /></group>;
/** idem pela parede; vai dentro da `Torre15` */
const RachaParede: React.FC<{ k: number; w?: number }> = ({ k, w = 0.03 }) => <group position={[MESA15[0], 0, -33.94]}><Fita n="racha-parede" L={PA} k={k} w={w} plano={(a, b) => [a, b, 0]} /></group>;

// ---------------- a torre deste filme ----------------
/** a janela baixa, bem em cima da mesa: é por ela que a Duda sai. Coordenada do mundo, na frente da torre em pé. O peitoril dela é onde a mão dele encosta (`PEGA`) */
export const JANELA15 = { x: 152.0, y: 2.5, w: 0.6, h: 1.26, peitoril: 1.74, fora: 0.36 };
/** o meio da frente do peitoril com a torre tombada em `cai` (0..1): a «mão» da torre. `dx` anda para o lado */
export const PEGA = (cai = 1, dx = 0): V3 => naTorre(JANELA15.x - MESA15[0] + dx, JANELA15.peitoril, TOMBO * cai, JANELA15.fora);
/** quem segura a torre: raiz, giro e braço. `sobe` 0..1 a mão vai do tampo até o peitoril; a cabeça fica fora da parede (sem inclinar o corpo) */
export const seguraW = (cai = 1, sobe = 1): any => { const m = PEGA(1, 0.06), y = naTorre(0, JANELA15.peitoril, TOMBO * cai, JANELA15.fora)[1]; return { pos: [-0.06, RAIZ_P, m[2] + 0.72], ry: PI - 0.3, w0: [[m[0], mix(TAMPO_P + 0.12, y - 0.05, sobe), m[2] + 0.1], 1], pl0: [0, -1, 0.3], al0: 1.35 }; };
export const BANCO15: V3 = [-0.06, 0, PEGA(1)[2] + 0.74];
const Janela: React.FC<{ abre?: number; luz?: number }> = ({ abre = 0 }) => { const { x, y, w, h } = JANELA15, Z = -33.95; return <group position={[x, y, Z]}><Caixa s={[w, h, 0.06]} p={[0, 0, 0.0]} rd={0.004} m="liso" c="#2b1f45" />{[-1, 1].map((k) => <Caixa key={k} s={[0.13, h + 0.08, 0.2]} p={[k * (w / 2 + 0.05), 0, 0.06]} rd={0.02} torta={0.4} m="pedra" c={k < 0 ? "#f0dab6" : "#e8cfa8"} o={{ gasto: 0.8 }} />)}<Caixa s={[w + 0.34, 0.14, 0.24]} p={[0, h / 2 + 0.08, 0.07]} rd={0.02} torta={0.4} m="pedra" c="#f3dfbd" o={{ gasto: 0.7 }} /><Caixa s={[w + 0.28, 0.15, JANELA15.fora + 0.05]} p={[0, JANELA15.peitoril - y, (JANELA15.fora - 0.05) / 2 - 0.02]} rd={0.03} torta={0.5} m="pedra" c="#ecd6b2" o={{ gasto: 1 }} />{[-1, 1].map((k) => <Caixa key={k} s={[0.1, 0.16, 0.2]} p={[k * 0.26, JANELA15.peitoril - y - 0.15, 0.08]} r={[0.35, 0, 0]} rd={0.02} torta={0.5} m="pedra" c="#dfc7a0" o={{ gasto: 1 }} />)}
  {[-1, 1].map((k) => <group key={k} position={[k * (w / 2 - 0.01), 0, 0.09]} rotation={[0, k * mix(0.02, 3.0, abre), 0]}><Caixa s={[w / 2 - 0.02, h - 0.04, 0.035]} p={[-k * (w / 4 - 0.01), 0, 0]} rd={0.006} m="madeiraPintada" c="#38a0a8" o={{ gasto: 0.8 }} />{[-0.26, 0.26].map((q) => <Caixa key={q} s={[w / 2 - 0.05, 0.06, 0.02]} p={[-k * (w / 4 - 0.01), q, 0.025]} rd={0.004} m="madeiraPintada" c="#2f8a92" o={{ gasto: 1 }} />)}</group>)}</group>; };
/** o pé da torre, partido: dentes de tijolo dos dois lados e entulho, para o vão do tombo não ficar oco. `k` = quanto ela tombou (0..1) */
const Toco: React.FC<{ k: number }> = ({ k }) => { const L: [V3, V3, V3 | number, string][] = [], C = ["#d9a05a", "#c98a4a", "#e8c07a", "#fff0c9"]; for (const s of [-1, 1]) for (let i = 0; i < 20; i++) { const d = i * 0.29, alt = k * (0.12 + 0.4 * d * rnd(i * 3 + s)), n = Math.max(1, Math.ceil(alt / 0.115)); for (let j = 0; j < n; j++) L.push([[s * 2.66 + 0.05 * (rnd(i * 7 + j) - 0.5), 0.06 + j * 0.115, -d - 0.25], [0, 0.12 * (rnd(i + j * 5) - 0.5), 0], 1, C[(i * 3 + j) % 4]]); }
  for (let i = 0; i < 54; i++) { const a = rnd(i * 1.7) * 6.28, r = 0.3 + 1.1 * rnd(i * 3.1), lado = i % 3; L.push([[lado === 0 ? -3.1 - r * 0.7 : lado === 1 ? 3.0 + r * 0.5 : mix(-2.6, 2.6, rnd(i * 5.1)), 0.05 + 0.04 * rnd(i), lado === 2 ? -5.9 - r * 0.4 : -0.4 - 4.6 * rnd(i * 9.1)], [rnd(i) * 0.8, a, rnd(i * 2) * 0.7], (0.7 + 0.7 * rnd(i * 11)) * sm(0, 0.35, k), C[i % 4]]); }
  return k < 0.02 ? null : <group position={[150 - MESA15[0], -MESA15[1], FRENTE]}><Copias geo={geo("tp15-tijolo", () => new THREE.BoxGeometry(0.17, 0.1, 0.27))} ms={L} m="tijolo" o={{ gasto: 0.8, varia: 0.3 }} /><mesh position={[0, 0.03, -3]} rotation={[-PI / 2, 0, 0]} receiveShadow><planeGeometry args={[5.4, 5.8]} /><meshStandardMaterial color="#5a4336" roughness={1} /></mesh></group>; };
/** a torre: `cai` 0..1 (1 = `TOMBO`), `treme` em rad, `racha` 0..1 na parede, `janela` 0..1 aberta */
export const Torre15: React.FC<{ t: number; cai?: number; treme?: number; racha?: number; janela?: number; hora?: [number, number]; toca?: number; /** torta para o lado (rad, + = leste): de frente, só isto se vê */ lado?: number; children?: React.ReactNode }> = ({ t, lado = 0, cai = 0, treme = 0, racha = 0, janela = 0, hora = [14, 0], toca, children }) => <><group position={[-MESA15[0], -MESA15[1], -MESA15[2]]}><TorreSolta t={t} cai={cai * TOMBO + treme} lado={0.5 * treme + lado} h={hora[0]} m={hora[1]} toca={toca} lampioes={[-1]}><Janela abre={janela} /><RachaParede k={racha} />{children}</TorreSolta></group><Toco k={cai} /></>;

/** banco de pedra redondo, o mesmo da mesa do recreio */
export const Banco15: React.FC<{ p: V3 }> = ({ p }) => <Torno pts={[[0, 0], [0.17, 0], [0.165, 0.03], [0.1, 0.07], [0.085, 0.3], [0.14, 0.38], [0.215, 0.392], [0.222, 0.41], [0.215, 0.436], [0.19, 0.442], [0, 0.434]]} rd={0.012} p={p} s={[1, BANCO_P / 0.44, 1]} m="concreto" c="#d3c7b6" o={{ gasto: 1, mancha: 1 }} />;
/** a mesa com um banco de cada lado (x ±0,62) */
export const Mesa15: React.FC<{ bancos?: V3[] }> = ({ bancos = [[-0.62, 0, 0], [0.62, 0, 0]] }) => <><MesaPedra r={[0, PI / 2, 0]} p={[0, 0, 0]} bancos={false} />{bancos.map((b, i) => <Banco15 key={i} p={b} />)}</>;

type T15 = Partial<React.ComponentProps<typeof Torre15>>;
/** um plano no pátio: torre, mesa e rachadura prontas. Junte `PAT` às opções do plano */
export const noPatio = (c: Ctx, cam: Cam, nos: React.ReactNode, o: Partial<SaidaC> & { torre?: T15; chao?: number; bancos?: V3[]; semMesa?: boolean } = {}): SaidaC => { const { torre, chao = 0, bancos, semMesa, ...s } = o; return { arte: 2, cam, foco: [0, 1.0, 0], faixa: 6, boke: 0.7, sombra: { p: [0, 0.8, 0], r: 6 }, nos: <><Torre15 t={c.t} {...torre} />{semMesa ? null : <Mesa15 bancos={bancos} />}<RachaChao k={chao} />{nos}</>, ...s }; };
/** as opções de cidade de todo plano do pátio: sem a torre da cidade (a nossa entra no lugar), sem trânsito passando na lente */
export const PAT = { cidade: true, hora: 14.5, lugar: PATIO, sem: ["escola-torre", "passeio"], semGente: ["escola"] };
void P;
