// Coisas do TP12 que ainda não são peça: carrinho de mão (dublê: a peça é da ff5507df), pedaços soltos de cidade, a pilha dele correndo com o carrinho.
import React from "react";
import { arvore } from "../cidade/lugares/casa-coisas";
import { Peca } from "../cidade/lugares/rio-coisas";
import * as THREE from "three";
import { PI, V3, cl, ease, mix, rnd } from "../v4/num";
import { corre } from "../v4/cena-util";
import type { Obra } from "../cidade/obra";
import { Onde, Repete } from "../cidade/malhas";
import { casinha2, predio2 } from "../pecas/rua/fachada";
import { banca, caixaCorreio, posteNovo, semaforo } from "../pecas/rua/mobilia";
import { carroParado } from "../pecas/rua/veiculo";
import { Caixa, Cano, P, superficie } from "../pecas/formas";
import { TapeteQ } from "../pecas/quarto/chao";
import { VistaQ } from "../pecas/quarto/quarto";
import { VasoFora } from "../pecas/fora/plantas";
import { Copias } from "../pecas/formas";
import { VasoAvo } from "../pecas/quarto/mesinha";
import { GEO } from "../v4/malha";
import { ColeiraNova } from "../pecas/oficio/coleira";

/** onde a coleira grande mora: a parede ao lado da porta do quarto */
export const GAN: V3 = [-2.62, 1.12, -0.16];
export const Gancho: React.FC = () => <><P geo={GEO.sphM} p={[-2.725, 1.41, GAN[2]]} s={[0.02, 0.07, 0.05]} m="latao" c="#e2b04a" /><Cano pts={[[-2.72, 1.41, GAN[2]], [-2.6, 1.392, GAN[2]], [-2.545, 1.4, GAN[2]], [-2.53, 1.44, GAN[2]]]} d={0.02} m="latao" c="#e2b04a" /></>;
/** pendurada: o aro em pé, a medalha para baixo. `solta` 0 no gancho (aro rente à parede) .. 1 de frente para a sala */
export const ColeiraPendura: React.FC<{ p?: V3; solta?: number; raio?: number; larg?: number; gira?: number }> = ({ p = GAN, solta = 0, raio = 0.3, larg = 0.11, gira = 0 }) => <group position={p} rotation={[0, (PI / 2) * (1 - solta), gira]}><ColeiraNova p={[0, 0, 0]} r={[PI / 2, 0, 0]} raio={raio} larg={larg} cai={PI / 2} gira={-gira} /></group>;

const cacamba = superficie("carr12-cacamba", (u, w) => { const a = u * PI * 2, c = Math.cos(a), s = Math.sin(a), q = (v: number) => Math.sign(v) * Math.abs(v) ** 0.55, k = w < 0.5 ? mix(0.72, 1, w * 2) : mix(1, 0.7, (w - 0.5) * 2), y = w < 0.5 ? w * 0.56 : (1 - w) * 0.56 + 0.02 * (w - 0.5) * 2; return [q(c) * 0.36 * k, y, q(s) * 0.52 * k - 0.05 * y]; }, 48, 12, 0.008);
/** carrinho de mão. Zero no chão, no meio da caçamba; a roda aponta para −z, os cabos para +z (mãos em `CABO`). `lev` 0 parado .. 1 erguido */
export const CABO: [V3, V3] = [[-0.27, 0.5, 0.98], [0.27, 0.5, 0.98]];
export const Carrinho: React.FC<{ p?: V3; ry?: number; lev?: number; anda?: number; tapete?: boolean; children?: React.ReactNode }> = ({ p = [0, 0, 0], ry = 0, lev = 0, anda = 0, tapete = true, children }) => (<group position={p} rotation={[0, ry, 0]}><group position={[0, 0.17, -0.66]} rotation={[-0.2 * lev, 0, 0]}><group position={[0, -0.17, 0.66]}>
  <P geo={cacamba} p={[0, 0.27, 0]} m="metalPintado" c="#e8623a" o={{ lado: THREE.DoubleSide, gasto: 0.9 }} />
  {[-1, 1].map((k) => <React.Fragment key={k}><Cano pts={[[k * 0.05, 0.17, -0.66], [k * 0.2, 0.25, -0.2], [k * 0.26, 0.34, 0.5], [k * 0.27, 0.5, 1.02]]} d={0.035} m="madeira" c="#c98a4a" /><Cano pts={[[k * 0.22, 0.29, 0.3], [k * 0.26, 0.01, 0.42]]} reto d={0.03} m="ferro" c="#5a5670" /><Caixa p={[k * 0.27, 0.5, 0.98]} s={[0.045, 0.045, 0.14]} rd={0.02} m="borracha" c="#3a3350" /></React.Fragment>)}
  <group position={[0, 0.17, -0.66]} rotation={[-anda / 0.17, 0, 0]}><P geo={GEO.cyl} r={[0, 0, PI / 2]} s={[0.34, 0.08, 0.34]} m="borracha" c="#3a3350" /><P geo={GEO.cyl} r={[0, 0, PI / 2]} s={[0.17, 0.1, 0.17]} m="metalPintado" c="#ffd35a" /><Caixa s={[0.11, 0.04, 0.24]} rd={0.01} m="metalPintado" c="#ffd35a" /></group>
  {tapete ? <group position={[0, 0.42, 0]} scale={[0.29, 0.4, 0.42]}><TapeteQ /></group> : null}{children}</group></group></group>);
/** ele empurrando o carrinho que está em `z` (carrinho virado para −z): corpo, giro e mãos nos cabos */
export const empurra = (t: number, z: number, x = 0, vel = 13): { p: any[]; w: any } => ({ p: [corre(t * vel, 1)], w: { pos: [x, 0, z + 1.32] as V3, ry: PI, w0: [[x + CABO[0][0], 0.6, z + CABO[0][2]], 1], w1: [[x + CABO[1][0], 0.6, z + CABO[1][2]], 1] } });

/** o que o gigante carrega e solta: [nome, desenho, largura] */
export const PEDACO: Record<string, (o: Obra) => void> = {
  padaria: (o) => predio2(o, 8, 7, 2, "#ffb27a", 3.2, { loja: true }), acougue: (o) => predio2(o, 7, 7, 1, "#ff8f8f", 8.4, { loja: true }), predioA: (o) => predio2(o, 9, 8, 4, "#ffd58a", 1.7), predioB: (o) => predio2(o, 8, 8, 3, "#9fd8ff", 5.1), predioC: (o) => predio2(o, 9, 8, 5, "#ffb0c8", 7.7),
  casaA: (o) => casinha2(o, 6, 6, 2, "#fff0c9", 2.2), casaB: (o) => casinha2(o, 6, 6, 1, "#c9e8ff", 4.9), poste: (o) => posteNovo(o), carro: (o) => carroParado(o, "#e8453b", 2), carroB: (o) => carroParado(o, "#2f7df0", 5), banca: (o) => banca(o), correio: (o) => caixaCorreio(o), semaforo: (o) => semaforo(o) };
export const Pedaco: React.FC<{ k: string; onde: Onde[]; sombra?: boolean }> = ({ k, onde, sombra }) => <Repete nome={`tp12-${k}`} f={PEDACO[k]} n={onde.length} onde={(i) => onde[i]} sombra={sombra} />;
/** uma coisa que cai do céu e pousa com peso: some antes de `t0`, toca o chão em `t0 + d`, afunda e volta */
export const cai = (t: number, t0: number, p: V3, o: { d?: number; h?: number; ry?: number; torto?: number; k?: number; sem?: number } = {}): Onde => { const { d = 0.9, h = 40, ry = 0, torto = 1, k = 1, sem = p[0] * 3.7 + p[2] } = o, u = cl((t - t0) / d), dep = Math.max(0, t - t0 - d), a = 1 - u; if (t < t0 - 0.02) return null; const q = 0.16 * Math.exp(-dep * 7) * Math.sin(dep * 24); return { p: [p[0], p[1] + h * (1 - ease("in", u)) + (u >= 1 ? 0.9 * Math.max(0, q) : 0), p[2]], ry: ry + torto * a * (rnd(sem) - 0.5) * 3, rx: torto * a * (rnd(sem + 2) - 0.5) * 1.6, rz: torto * a * (rnd(sem + 5) - 0.5) * 1.6, k }; };

// ------------------------------------------------ miúdos da casa
/** pote de guardar comida: corpo fosco, tampa colorida que levanta `sobe` metros. Zero na base */
export const Potinho: React.FC<{ p?: V3; r?: V3; s?: number; c?: string; tampa?: boolean; sobe?: number; q?: number }> = ({ p, r, s = 1, c = "#2fa8e0", tampa = true, sobe = 0, q = 1 }) => <group position={p} rotation={r} scale={s}><Caixa s={[0.17 * q, 0.085, 0.13]} p={[0, 0.0425, 0]} rd={0.02} m="plastico" c="#e6f0ee" o={{ gasto: 0.4 }} />{tampa ? <TampaPote p={[0, 0.09 + sobe, 0]} c={c} q={q} /> : null}</group>;
export const TampaPote: React.FC<{ p?: V3; r?: V3; s?: number; c?: string; q?: number }> = ({ p, r, s = 1, c = "#e8453b", q = 1 }) => <group position={p} rotation={r} scale={s}><Caixa s={[0.186 * q, 0.016, 0.146]} rd={0.007} m="plasticoBrilho" c={c} /><Caixa s={[0.12 * q, 0.006, 0.08]} p={[0, 0.01, 0]} rd={0.003} m="plasticoBrilho" c={c} o={{ gasto: 0.5 }} /></group>;
/** cueca de brinquedo: frente em +z, cós em cima */
const cuecaG = () => { const s = new THREE.Shape(); s.moveTo(-0.2, 0.13); s.lineTo(0.2, 0.13); s.quadraticCurveTo(0.22, 0, 0.235, -0.09); s.lineTo(0.06, -0.12); s.quadraticCurveTo(0, -0.06, -0.06, -0.12); s.lineTo(-0.235, -0.09); s.quadraticCurveTo(-0.22, 0, -0.2, 0.13); return new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: true, bevelSize: 0.014, bevelThickness: 0.014, bevelSegments: 3, curveSegments: 14 }); };
let CG: THREE.ExtrudeGeometry | null = null;
export const Cueca: React.FC<{ p?: V3; r?: V3; s?: number }> = ({ p, r, s = 1 }) => <group position={p} rotation={r} scale={s}><P geo={(CG ??= cuecaG())} p={[0, 0, -0.015]} m="malha" c="#8fd0ff" /><Caixa s={[0.42, 0.04, 0.07]} p={[0, 0.13, 0]} rd={0.015} m="malha" c="#e8453b" />{[[-0.1, 0.03], [0.02, 0.05], [0.12, -0.01], [-0.03, -0.03]].map(([x, y], i) => <P key={i} geo={GEO.sphM} p={[x, y, 0.032]} s={[0.035, 0.035, 0.008]} m="malha" c="#fff6e0" />)}</group>;
/** o vaso da avó com `n` emendas de cola: as costuras claras somam a cada queda */
export const VasoColado: React.FC<{ n?: number } & React.ComponentProps<typeof VasoAvo>> = ({ n = 4, p, r, s = 1.12, ...q }) => <group position={p} rotation={r}><VasoAvo p={[0, 0, 0]} s={s} curativo={false} {...q} />{Array.from({ length: n }, (_, i) => { const a = i * 2.4 + 0.3, y0 = 0.05 + 0.1 * rnd(i * 3), L: V3[] = Array.from({ length: 9 }, (_, j) => { const b = a + (j - 4) * 0.17, y = y0 + 0.09 * (j / 8) + (j % 2 ? 0.014 : -0.012), R = (0.068 + 0.042 * Math.sin(Math.min(1, y / 0.2) * PI)) * 1.0; return [Math.cos(b) * R * s, y * s, Math.sin(b) * R * s]; }); return <Cano key={i} pts={L} d={0.008} m="cera" c="#fff0c2" />; })}</group>;
/** mesa redonda de jantar, com toalha: tampo a 0,5 m. `puxa` 0..1 = a toalha indo embora com o cachorro */
const saiaG = superficie("mesa12-saia", (u, w) => { const a = u * PI * 2, k = 0.46 + 0.1 * w + 0.022 * w * Math.sin(a * 11); return [Math.cos(a) * k, 0.505 - 0.2 * w, Math.sin(a) * k]; }, 132, 8, 0.006);
export const MesaFesta: React.FC<{ p?: V3; puxa?: number; children?: React.ReactNode }> = ({ p, puxa = 0, children }) => <group position={p}><P geo={GEO.cyl} p={[0, 0.482, 0]} s={[0.88, 0.036, 0.88]} m="madeira" c="#c9803e" /><Cano pts={[[0, 0.02, 0], [0, 0.48, 0]]} reto d={0.09} m="madeira" c="#b06a30" />{[0, 1, 2].map((i) => <Cano key={i} pts={[[0, 0.14, 0], [0.2 * Math.cos(i * 2.09), 0.07, 0.2 * Math.sin(i * 2.09)], [0.34 * Math.cos(i * 2.09), 0.02, 0.34 * Math.sin(i * 2.09)]]} d={0.05} m="madeira" c="#b06a30" />)}
  <group position={[0.22 * puxa, 0, 0.16 * puxa]} rotation={[0, 0.5 * puxa, 0]}><P geo={saiaG} m="algodao" c="#ff7f8f" o={{ lado: THREE.DoubleSide }} /><P geo={GEO.cyl} p={[0, 0.505, 0]} s={[0.92, 0.006, 0.92]} m="algodao" c="#ffe9d0" /></group>{children}</group>;
/** dentadura inteira, sorrindo para +z; zero no meio da boca, ≈ 0,5 de largura. `abre` separa as duas arcadas */
const arcada = (n: number, rx: number, rz: number, a1: number) => Array.from({ length: n }, (_, i) => { const a = mix(-a1, a1, (i + 0.5) / n); return { a, x: rx * Math.sin(a), z: rz * Math.cos(a) }; });
export const Dentadura: React.FC<{ p?: V3; r?: V3; q?: THREE.Quaternion; s?: number; abre?: number }> = ({ p, r, q, s = 1, abre = 0.03 }) => <group position={p} rotation={q ? undefined : r} quaternion={q} scale={s}>{([[1, 10, 0.25, 0.17, 0.092], [-1, 8, 0.225, 0.155, 0.074]] as const).map(([k, n, rx, rz, h]) => <group key={k} position={[0, k * abre, 0]}>
  <Cano pts={arcada(15, rx, rz - 0.012, 1.5).map((d) => [d.x, k * (h + 0.012), d.z] as V3)} d={0.075} m="plasticoBrilho" c="#ef7f8b" />
  {arcada(n, rx, rz, 1.38).map((d, i) => { const w = (2.76 * (rx + rz) * 0.5) / n, c = 1 - 0.22 * Math.abs(d.a); return <Caixa key={i} p={[d.x, k * h * 0.5, d.z]} r={[0, d.a, 0]} s={[w * 0.97, h * (0.94 + 0.12 * c), 0.05]} rd={0.016} m="ceramica" c="#fffaf0" o={{ gasto: 0.1 }} />; })}</group>)}</group>;

/** o que se vê pela porta da frente aberta, de dia: caminho de pedra, grama, cerca e as casas. Zero na sala (porta em z 1,7) */
const gramaG = new THREE.PlaneGeometry(26, 12, 1, 1), ripaG = new THREE.BoxGeometry(0.11, 0.86, 0.03);
export const Jardim12: React.FC<{ t: number }> = ({ t }) => <group><group position={[0, -0.4, 0]} rotation={[0, PI, 0]}><VistaQ hora="manha" /></group>{/* a porta também é vista de esguelha: céu e árvores para o lado da avenida */}<mesh position={[40, 12, 30.6]} rotation={[0, PI, 0]}><planeGeometry args={[150, 60]} /><meshBasicMaterial color="#a5dcff" toneMapped={false} /></mesh><Peca nome="tp12-arvores" f={(o) => { arvore(o, 9.6, 11.2, 1.3, 1); arvore(o, 14.5, 13.5, 1.6, 2); arvore(o, 13.0, 19.0, 1.5, 3); }} /><P geo={gramaG} p={[0, -0.03, 7.9]} r={[-PI / 2, 0, 0]} m="grama" c="#7cc65a" />
  {Array.from({ length: 6 }, (_, i) => <P key={i} geo={GEO.cyl} p={[0.95 + 0.1 * Math.sin(i * 2.3), -0.015, 2.35 + i * 0.72]} r={[0, i, 0]} s={[0.62 + 0.1 * rnd(i), 0.05, 0.46]} m="pedra" c={i % 2 ? "#cfc4b4" : "#bdb2a4"} />)}
  <Copias geo={ripaG} m="madeiraPintada" c="#fff4e0" ms={Array.from({ length: 74 }, (_, i) => i).filter((i) => Math.abs(-5.6 + i * 0.16 - 0.95) > 0.5).map((i) => [[-5.6 + i * 0.16, 0.42 + 0.02 * rnd(i), 6.9], [0, 0, 0.05 * (rnd(i * 3) - 0.5)], [1, 1, 1]] as [V3, V3, V3])} />{[-1, 1].map((k) => <Caixa key={k} p={[0.95 + k * 3.35, 0.5, 6.94]} s={[5.7, 0.07, 0.04]} rd={0.01} m="madeiraPintada" c="#fff4e0" />)}
  <VasoFora p={[0.2, 0, 2.15]} s={1} flor="#ff7fae" t={t} sem={2} /><VasoFora p={[1.8, 0, 2.1]} s={0.9} flor="#ffc42e" t={t} sem={5} /></group>;
