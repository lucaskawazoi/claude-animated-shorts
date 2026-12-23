// TP2 · a praça: o muro da escola (z 0), a rua, a praça e, do outro lado, o mercado (z 36) com a janela da sala de costura no andar de cima.
// Tudo tem duas épocas: `ep(z)` devolve 0 (hoje) … 1 (61 anos antes) para o que está na altura z da praça. Hoje: carro, poste, prédio, mangueira enorme.
// Antes: carroça, lampião, casinha, muda de mangueira. O muro, a janela e o céu são os mesmos.
import React from "react";
import * as THREE from "three";
import { GEO, INK, Seg, TM, Traco, desenho, toonM } from "../v4/malha";
import { Arbusto, Arvore, Casa, Ceu, Cx, Escola, NuvemFofa, Vaso, chaoM } from "../v4/mundo";
import { Carro } from "../v4/lugar-cozinha";
import { Predio, calc7, rep7 } from "../v4/lugar-rua";
import { Toldo } from "../v4/coisas";
import { Sol } from "../v4/luz";
import { PI, V3, cl, mix, rnd, sm } from "../v4/num";

export type Epoca = (z: number) => number;
/** a mangueira da praça */
export const MANGA_X = -6.4;
export const HOJE: Epoca = () => 0, ANTES: Epoca = () => 1;
export const cor = (a: string, b: string, u: number) => `#${new THREE.Color(a).lerp(new THREE.Color(b), Math.round(cl(u) * 12) / 12).getHexString()}`;
/** centro da janela, vão e piso da sala de costura */
export const JAN: V3 = [0, 5.78, 36], VAO: [number, number] = [2.1, 1.62], PISO = 4.3, MURO_Y = 2.4;
export const CAIXOTE: V3 = [-0.5, PISO, 37.62], CX_H = 0.34;

/** cresce/some a partir do chão: `u` 0..1, com um pulinho */
const Brota: React.FC<{ p: V3; u: number; children: React.ReactNode; ry?: number }> = ({ p, u, children, ry = 0 }) => { if (u <= 0.02) return null; const k = u >= 0.999 ? 1 : 1 - Math.exp(-u * 5) * Math.cos(u * 7); return <group position={p} rotation={[0, ry, 0]} scale={[Math.min(1, 0.4 + k * 0.6), Math.max(0.01, k), Math.min(1, 0.4 + k * 0.6)]}>{children}</group>; };
export const Troca: React.FC<{ p: V3; e: number; hoje: React.ReactNode; antes: React.ReactNode; ry?: number }> = ({ p, e, hoje, antes, ry }) => (<><Brota p={p} u={1 - cl(e / 0.5)} ry={ry}>{hoje}</Brota><Brota p={p} u={cl((e - 0.42) / 0.58)} ry={ry}>{antes}</Brota></>);

const PosteHoje: React.FC = () => (<><TM geo={GEO.cyl} c="#5d6f9c" p={[0, 2.3, 0]} s={[0.13, 4.6, 0.13]} /><TM geo={GEO.cyl} c="#46557c" p={[0, 0.15, 0]} s={[0.34, 0.3, 0.34]} /><Seg a={[0, 4.55, 0]} b={[0.9, 4.75, 0]} r={0.05} c="#5d6f9c" /><Cx s={[0.6, 0.12, 0.26]} c="#ffe9a8" p={[1.0, 4.72, 0]} rd={0.05} /></>);
const Lampiao: React.FC = () => (<><TM geo={GEO.cyl} c="#3f4a3c" p={[0, 1.35, 0]} s={[0.1, 2.7, 0.1]} /><TM geo={GEO.cyl} c="#3f4a3c" p={[0, 0.12, 0]} s={[0.36, 0.24, 0.36]} /><Cx s={[0.34, 0.44, 0.34]} c="#ffe08a" p={[0, 2.95, 0]} rd={0.03} /><TM geo={GEO.cone} c="#3f4a3c" p={[0, 3.3, 0]} s={[0.56, 0.28, 0.56]} /><TM geo={GEO.sphL} c="#3f4a3c" p={[0, 3.48, 0]} s={0.1} /></>);
const Roda: React.FC<{ p: V3; r: number; c?: string }> = ({ p, r, c = "#8a5a34" }) => (<group position={p}><TM geo={GEO.tor} c={c} s={[r * 1.85, r * 1.85, r * 1.2]} />{[0, 1, 2, 3].map((i) => <mesh key={i} geometry={GEO.cyl} material={toonM(c)} rotation={[0, 0, (i * PI) / 4]} scale={[r * 0.1, r * 1.8, r * 0.1]} />)}<TM geo={GEO.sphL} c="#5e3a20" s={[r * 0.4, r * 0.4, r * 0.4]} /></group>);
/** carroça de feira, com caixotes e abóboras */
export const Carroca: React.FC = () => (<><Cx s={[2.1, 0.12, 1.1]} c="#b9803f" p={[0, 0.82, 0]} /><Cx s={[2.1, 0.34, 0.07]} c="#c9924f" p={[0, 1.02, 0.52]} /><Cx s={[2.1, 0.34, 0.07]} c="#c9924f" p={[0, 1.02, -0.52]} /><Roda p={[-0.35, 0.6, 0.64]} r={0.6} /><Roda p={[-0.35, 0.6, -0.64]} r={0.6} /><Seg a={[1.0, 0.8, 0.4]} b={[2.3, 0.55, 0.3]} r={0.05} c="#8a5a34" /><Seg a={[1.0, 0.8, -0.4]} b={[2.3, 0.55, -0.3]} r={0.05} c="#8a5a34" />{[[-0.6, 0.1], [0.05, -0.15], [0.6, 0.12], [-0.2, 0.25], [0.3, 0.3]].map(([x, z], i) => <TM key={i} geo={GEO.sph} c={["#ff9a3c", "#e8743c", "#ffb84a"][i % 3]} p={[x, 1.08 + 0.06 * (i % 2), z]} s={[0.5, 0.38, 0.5]} />)}</>);
/** mesa de dominó com quatro cadeiras (ou bancos) */
export const MESA_D: V3 = [5.2, 0, 15];
export const MesaDomino: React.FC<{ p?: V3; pecas?: number }> = ({ p = MESA_D, pecas = 9 }) => (<group position={p}><TM geo={GEO.cyl} c="#7ad0b0" p={[0, 0.72, 0]} s={[1.15, 0.07, 1.15]} /><TM geo={GEO.cyl} c="#4a8f7a" p={[0, 0.36, 0]} s={[0.16, 0.7, 0.16]} /><TM geo={GEO.cyl} c="#4a8f7a" p={[0, 0.04, 0]} s={[0.6, 0.08, 0.6]} />{[0, 1, 2, 3].map((i) => { const a = (i * PI) / 2 + PI / 4; return <group key={i} position={[Math.cos(a) * 1.02, 0, Math.sin(a) * 1.02]}><TM geo={GEO.cyl} c="#ff8a5c" p={[0, 0.44, 0]} s={[0.46, 0.08, 0.46]} /><TM geo={GEO.cyl} c="#a8522f" p={[0, 0.21, 0]} s={[0.12, 0.42, 0.12]} /></group>; })}{Array.from({ length: pecas }, (_, i) => <Cx key={i} s={[0.1, 0.022, 0.05]} c="#fffaf0" p={[-0.3 + (i % 5) * 0.13, 0.768, -0.12 + Math.floor(i / 5) * 0.16 + 0.03 * rnd(i)]} r={[0, (i % 3) * 0.7, 0]} rd={0.006} />)}</group>);

const tijT = (c: string, d: string) => desenho(`tp2-tij-${c}`, 4, 2, 220, (g) => { g.fillStyle = c; g.fillRect(-2, -1, 4, 2); g.strokeStyle = d; g.lineWidth = 0.022; for (let r = 0; r < 8; r++) { const y = -1 + r * 0.25; g.beginPath(); g.moveTo(-2, y); g.lineTo(2, y); g.stroke(); for (let i = -4; i <= 4; i++) { const x = i * 0.5 + (r % 2 ? 0.25 : 0); g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 0.25); g.stroke(); } } });
/** o muro mais alto da rua */
export const Muro: React.FC<{ e?: number }> = ({ e = 0 }) => { const c = cor("#ff9d5c", "#efd9b4", e), d = cor("#d9713a", "#cdb084", e), m = React.useMemo(() => { const t = rep7(tijT(c, d), 7, 1.2); return toonM("#ffffff", "soft", t); }, [c, d]); return (<><mesh geometry={BX} material={m} position={[0, MURO_Y / 2 - 0.05, -0.2]} scale={[28, MURO_Y - 0.1, 0.4]} castShadow receiveShadow /><Cx s={[28.2, 0.15, 0.6]} c={cor("#fff1d8", "#d8bf94", e)} p={[0, MURO_Y - 0.075, -0.2]} rd={0.04} /></>); };
const BX = new THREE.BoxGeometry(1, 1, 1);

// ---------------- o mercado ----------------
const fachG = (() => { const s = new THREE.Shape(); s.moveTo(-10, 0); s.lineTo(10, 0); s.lineTo(10, 8.4); s.lineTo(-10, 8.4); s.closePath(); const furo = (x: number, y: number, w: number, h: number) => { const p = new THREE.Path(); p.moveTo(x - w / 2, y - h / 2); p.lineTo(x - w / 2, y + h / 2); p.lineTo(x + w / 2, y + h / 2); p.lineTo(x + w / 2, y - h / 2); p.closePath(); s.holes.push(p); }; for (const x of [0, -5.6, 5.6]) furo(x, JAN[1], VAO[0], VAO[1]); const g = new THREE.ExtrudeGeometry(s, { depth: 0.3, bevelEnabled: false }); return g; })();
/** uma janela de duas folhas com vaso. `cortina` 0..1 fechada; `vidro` opacidade */
export const Janela: React.FC<{ x?: number; c?: string; vidro?: number; cortina?: number; vaso?: boolean; escura?: boolean; bal?: number; /** folhas de madeira fechadas */ trancada?: boolean }> = ({ x = 0, c = "#2f7fd6", vidro = 0.16, cortina = 0, vaso, escura, bal = 0, trancada }) => { const [w, h] = VAO, y = JAN[1]; return (<group position={[x, y, 36.12]}><Traco.Provider value={0.012}>
  {[-1, 1].map((s) => <Cx key={`v${s}`} s={[0.14, h + 0.28, 0.22]} c={c} p={[s * (w / 2 + 0.03), 0, 0]} rd={0.02} />)}{[-1, 1].map((s) => <Cx key={`h${s}`} s={[w + 0.34, 0.14, 0.24]} c={c} p={[0, s * (h / 2 + 0.05), 0]} rd={0.02} />)}<Cx s={[0.09, h, 0.12]} c={c} rd={0.015} /><Cx s={[w + 0.6, 0.1, 0.5]} c="#fff1d8" p={[0, -h / 2 - 0.16, -0.16]} rd={0.03} />
  {[-1, 1].map((s) => <Cx key={`f${s}`} s={[0.62, h + 0.1, 0.07]} c={c} p={[s * (w / 2 + 0.44), 0, -0.2]} r={[0, s * 0.12, 0]} rd={0.02} />)}
  {escura ? <mesh position={[0, 0, 0.36]}><planeGeometry args={[w, h]} /><meshBasicMaterial color="#2c3260" side={THREE.DoubleSide} /></mesh> : null}
  {vidro > 0.01 ? <mesh position={[0, 0, 0.02]} renderOrder={4}><planeGeometry args={[w, h]} /><meshBasicMaterial color="#dff2ff" transparent opacity={vidro} depthWrite={false} side={THREE.DoubleSide} /></mesh> : null}
  {vidro > 0.01 ? [[-0.75, 0.1, 0.12], [-0.55, 0.05, 0.05], [0.4, 0.15, 0.12]].map(([a, b, l], i) => <mesh key={i} position={[a, b, 0.0]} rotation={[0, PI, 0.6]} renderOrder={5}><planeGeometry args={[l, 1.1]} /><meshBasicMaterial color="#ffffff" transparent opacity={vidro * 1.6} depthWrite={false} side={THREE.DoubleSide} /></mesh>) : null}
  {trancada ? [-1, 1].map((s) => <group key={`t${s}`} position={[s * w * 0.25, 0, -0.1]}><Cx s={[w / 2 - 0.02, h, 0.08]} c={c} rd={0.02} />{[-3, -2, -1, 0, 1, 2, 3].map((i) => <Cx key={i} s={[w / 2 - 0.2, 0.05, 0.03]} c="#1f5fae" p={[0, i * h * 0.12, -0.05]} rd={0.01} noOl />)}</group>) : [-1, 1].map((s) => { const L = mix(0.34, w / 2 - 0.02, cortina), n = 5; return Array.from({ length: n }, (_, i) => <TM key={`c${s}${i}`} geo={GEO.cyl} c={i % 2 ? "#e63b4e" : "#f04c5c"} p={[s * (w / 2 - (L * (i + 0.5)) / n) - s * bal * 0.11 * (i / n), 0, 0.2 + (i % 2) * 0.03]} r={[0, 0, s * bal * 0.05 * (i / n)]} s={[(L / n) * 1.35, h * 1.1, 0.12]} ol={0.35} />); })}
  {vaso ? <group position={[-w / 2 + 0.28, -h / 2 - 0.1, -0.24]}><Vaso p={[0, 0, 0]} s={0.52} flor="#ffd23f" /></group> : null}</Traco.Provider></group>); };
export const Mercado: React.FC<{ e?: number; t?: number; cam?: V3; janela?: Partial<React.ComponentProps<typeof Janela>>; semBaixo?: boolean }> = ({ e = 0, t = 0, janela, semBaixo }) => (<group>
  <TM geo={fachG} c={cor("#ffd55e", "#f0dcae", e)} mk="soft" p={[0, 0, 36.05]} noOl /><Cx s={[20.6, 0.5, 0.9]} c={cor("#fff4dc", "#d8c096", e)} p={[0, 8.5, 36.1]} /><Cx s={[20.2, 0.26, 0.5]} c={cor("#fff4dc", "#d8c096", e)} p={[0, 4.0, 36.0]} />
  <Janela vaso {...janela} /><Janela x={-5.6} trancada /><Janela x={5.6} trancada />
  {semBaixo ? null : <>{[-7.2, -2.4, 2.4, 7.2].map((x, i) => <group key={x} position={[x, 0, 0]}><Cx s={[3.6, 2.5, 0.1]} c="#5b3f6a" p={[0, 1.25, 36.02]} noOl /><Toldo p={[0, 2.9, 35.2]} w={4.2} d={1.7} c={cor(["#e63b4e", "#2fb5a0", "#ff8a3c", "#4f7fe0"][i], ["#b8584a", "#8fa07a", "#c98a4f", "#7f8fae"][i], e)} t={t} />{Array.from({ length: 6 }, (_, k) => <TM key={k} geo={GEO.sphL} c={["#ff5f5f", "#ffc42e", "#7ad66b", "#ff9a3c"][(k + i) % 4]} p={[-1.3 + k * 0.52, 1.02 + 0.1 * (k % 2), 34.9]} s={0.42} />)}<Cx s={[3.3, 0.86, 0.8]} c={["#b5743c", "#a8683a"][i % 2]} p={[0, 0.43, 34.9]} /></group>)}</>}
</group>);

// ---------------- a praça inteira ----------------
let CT: THREE.Texture;
const Plano: React.FC<{ s: [number, number]; p: V3; c: string; map?: THREE.Texture }> = ({ s, p, c, map }) => <mesh rotation={[-PI / 2, 0, 0]} position={p} receiveShadow material={chaoM(c, map)}><planeGeometry args={s} /></mesh>;
export type PracaP = { t: number; ep?: Epoca; cam: V3; /** céu e luz, 0 hoje … 1 antes */ g?: number; semMercado?: boolean; semEscola?: boolean; janela?: Partial<React.ComponentProps<typeof Janela>>; semMesa?: boolean; semCarros?: boolean; children?: React.ReactNode };
export const Praca2: React.FC<PracaP> = ({ t, ep = HOJE, cam, g = 0, semMercado, semEscola, janela, semMesa, semCarros, children }) => { CT ??= rep7(calc7(), 30, 2.2); void cam; const c = (z: number, a: string, b: string) => cor(a, b, ep(z)); return (<>
  <Ceu t={t} alto={cor("#3a90ee", "#e9b45e", g)} baixo={cor("#cfeaff", "#ffeec4", g)} nuvens={false} />{[[-70, 34, -120, 9], [40, 42, -140, 11], [95, 30, -90, 8], [-120, 40, -40, 9], [120, 44, 60, 10], [-100, 36, 90, 10]].map(([x, y, z, s], i) => <NuvemFofa key={i} p={[x + t * 0.3, y, z]} s={s} n={i} />)}
  <Plano s={[400, 400]} p={[0, -0.06, 0]} c={cor("#79cc5c", "#b9b562", g)} /><Plano s={[60, 2.8]} p={[0, 0, 1.4]} c={c(1.4, "#ffffff", "#e8cfa4")} map={CT} /><Cx s={[60, 0.12, 0.2]} c={c(3, "#e9e2f4", "#cdb184")} p={[0, 0, 2.85]} rd={0.02} noOl />
  <Plano s={[60, 5]} p={[0, -0.02, 5.4]} c={c(5, "#8f88b6", "#c39a68")} />{[-20, -14, -8, -2, 4, 10, 16, 22].map((x) => ep(5) > 0.6 ? null : <mesh key={x} rotation={[-PI / 2, 0, 0]} position={[x, 0.0, 5.4]}><planeGeometry args={[2.2, 0.16]} /><meshBasicMaterial color="#ffe9a8" /></mesh>)}
  <Plano s={[34, 26.5]} p={[0, 0, 21.2]} c={c(20, "#ffe4bf", "#dcb883")} /><Plano s={[34, 2]} p={[0, 0.004, 9]} c={c(9, "#ffffff", "#e8cfa4")} map={CT} />
  <Muro e={ep(0)} />{semEscola ? null : <Escola p={[-3, 0, -24]} t={t} lod={1} />}
  {[[-10, -4, 1.5, 1], [9.5, -5, 1.7, 2], [16, -3.6, 1.4, 3], [-17, -4.4, 1.5, 0]].map(([x, z, s, n]) => <Arvore key={x} p={[x, 0, z]} s={mix(s, s * 0.55, ep(z))} n={n} t={t} c={cor("#3da84a", "#7f9a42", ep(z))} />)}
  {/* a mangueira da praça */}<TM geo={GEO.cyl} c={c(17, "#ff8a5c", "#c98a5c")} p={[MANGA_X, 0.18, 17]} s={[4.6, 0.36, 4.6]} /><TM geo={GEO.cyl} c="#6b4a34" p={[MANGA_X, 0.34, 17]} s={[4.1, 0.08, 4.1]} noOl /><Arvore p={[MANGA_X, 0.3, 17]} s={mix(3.0, 0.42, sm(0, 1, ep(17)))} n={2} t={t} c={cor("#35a04a", "#8fb04a", ep(17))} />
  {[[-9, 9.4, 0.1], [9, 9.4, 2.9], [-9, 24, 0.1], [9, 24, 2.9], [3.3, 30.5, 2.9]].map(([x, z, r]) => <Troca key={`${x}${z}`} p={[x, 0, z]} ry={r} e={ep(z)} hoje={<PosteHoje />} antes={<Lampiao />} />)}
  {semCarros ? null : <>{[[-4.4, 5.0, "#e8453b"], [5.2, 5.8, "#ffc42e"]].map(([x, z, k]) => <Troca key={x as number} p={[x as number, 0, z as number]} e={ep(z as number)} hoje={<Carro p={[0, 0, 0]} c={k as string} />} antes={<Carroca />} />)}<Troca p={[8.6, 0, 27.5]} ry={0.5} e={ep(27)} hoje={<Carro p={[0, 0, 0]} c="#4fb4ff" />} antes={<Carroca />} /></>}
  {semMesa ? null : <Brota p={MESA_D} u={1 - cl(ep(15) / 0.6)}><MesaDomino p={[0, 0, 0]} /></Brota>}
  {[[-25, 8, 0, 7], [-26, 22, 1, 9], [25, 8, 2, 8], [26, 22, 3, 6], [-24, 34, 4, 5], [25, 35, 5, 8]].map(([x, z, i, n]) => <Troca key={`${x}${z}`} p={[x, 0, z]} ry={x < 0 ? PI / 2 : -PI / 2} e={ep(z)} hoje={<Predio p={[0, 0, 0]} n={n} w={11} d={9} c={["#ffb3a1", "#a9d8ff", "#ffe08a", "#d9c2ff", "#b8efc0", "#ffc7dc"][i]} />} antes={<Casa p={[0, 0, 0]} s={1.7} c={["#f0dcb4", "#e8d0a8", "#f4e2c0"][i % 3]} tel="#b5694a" />} />)}
  {[[-15, 12], [15.5, 13], [-15.5, 28], [15, 29]].map(([x, z], i) => <Arbusto key={i} p={[x, 0, z]} s={1.3} flor={["#ff8fb4", "#ffd23f"][i % 2]} c={cor("#46b153", "#9aa64a", ep(z))} />)}
  {semMercado ? null : <Mercado e={ep(33)} t={t} janela={janela} />}{children}</>); };
/** sol da praça: hoje branco e alto; antes, dourado e baixo */
export const LuzPraca: React.FC<{ alvo: V3; r?: number; g?: number; dir?: V3; far?: number; k?: number }> = ({ alvo, r = 8, g = 0, dir, far, k = 1 }) => <Sol alvo={alvo} r={r} far={far ?? Math.max(40, r * 6)} dir={dir ?? [mix(-0.62, -0.85, g), mix(0.95, 0.62, g), 0.62]} cor={cor("#fff5e0", "#ffd591", g)} i={mix(2.35, 2.5, g) * k} amb={mix(1.62, 1.35, g) * k} ceu={cor("#d5defa", "#ffe9c2", g)} chao={cor("#c3b4e6", "#d9a877", g)} />;
void Seg; void INK;
