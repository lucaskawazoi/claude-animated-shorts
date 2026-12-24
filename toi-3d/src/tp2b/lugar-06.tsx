// TP2 · cena 6, lugares: o fim do corredor com a porta de ferro (parede em x = FX, de frente para +x; corredor até x 13, z 0 a 3,2; janelas em z 3,2)
// e o depósito das bolas por dentro (porta em z = 0, de frente para +z; o monte sobe para os lados).
import React from "react";
import { PI, V3, cl, rnd, sm } from "../v4/num";
import { GEO } from "../v4/malha";
import { Caixa, Cano, Copias, P, Parafuso, superficie } from "../pecas/formas";
import { JanelasCorredor, ParedeCorredor, PisoCorredor, PontasCorredor, TetoCorredor } from "../pecas/cantina/corredor";
import { Armario } from "./lugar-banheiro";
import { Bola, Bola1, Bolas, MONTE } from "./bolas";

export const FX = 1.2, PF = { w: 1.5, h: 2.1, z: 1.6 };
/** a folha de ferro, pé no y 0, meio em x 0, face para +z. Estufada: cada bola que empurra por dentro deixou um calombo */
const CALO: [number, number, number, number][] = [[-0.38, 1.62, 0.11, 0.2], [0.12, 1.5, 0.13, 0.24], [0.46, 1.72, 0.08, 0.18], [-0.2, 1.05, 0.14, 0.25], [0.36, 1.02, 0.12, 0.22], [-0.48, 0.62, 0.09, 0.2], [0.05, 0.55, 0.12, 0.23], [0.5, 0.5, 0.07, 0.17]];
const estufa = (x: number, y: number) => { const b = Math.min(1, (0.75 - Math.abs(x)) / 0.14, y / 0.14, (PF.h - y) / 0.14); return cl(b) * (0.05 * Math.cos((x / 1.5) * PI) * Math.sin((y / PF.h) * PI) + CALO.reduce((a, [cx, cy, h, r]) => a + h * 0.62 * Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / (r * r * 0.5)), 0)); };
const folhaG = () => superficie("tp2-porta-ferro", (u, v) => { const x = (u - 0.5) * PF.w, y = v * PF.h; return [x, y, 0.028 + estufa(x, y)]; }, 60, 84);
const FERRO = { gasto: 1, lasca: 0.5, sob: "#8a5238", mancha: 1, varia: 0.12 };
export const PortaFerro: React.FC<{ /** 0 em pé · PI/2 no chão, para a frente */ cai?: number; treme?: number; gomo?: boolean; dentro?: boolean }> = ({ cai = 0, treme = 0, gomo = true, dentro }) => (<group position={[treme, 0, 0.02]} rotation={[cai, 0, 0]}>
  <P geo={folhaG()} m="metalPintado" c="#5d86a3" o={FERRO} /><Caixa s={[PF.w - 0.01, PF.h, 0.04]} p={[0, PF.h / 2, 0]} m="metalPintado" c="#4f748f" o={FERRO} rd={0.008} />
  {[0.05, PF.h - 0.05].map((y) => <Caixa key={y} s={[PF.w, 0.09, 0.02]} p={[0, y, 0.036]} m="metalPintado" c="#48697f" o={FERRO} />)}{[-1, 1].map((k) => <Caixa key={k} s={[0.09, PF.h, 0.02]} p={[k * (PF.w / 2 - 0.045), PF.h / 2, 0.037]} m="metalPintado" c="#48697f" o={FERRO} />)}
  <Copias geo={GEO.sphL} m="ferro" c="#b9c2cc" ms={[-1, 1].flatMap((k) => Array.from({ length: 11 }, (_, i) => [[k * (PF.w / 2 - 0.045), 0.1 + i * 0.19, 0.05], [0, 0, 0], [0.034, 0.034, 0.02]] as [V3, V3, V3]))} />
  {/* fechadura grande demais, gasta em volta do buraco; puxador; as duas dobradiças da direita */}<Caixa s={[0.16, 0.26, 0.05]} p={[-0.6, 1.02, 0.06]} m="latao" c="#d2a04a" rd={0.02} o={{ mancha: 1 }} /><mesh position={[-0.6, 1.05, 0.0868]}><circleGeometry args={[0.022, 24]} /><meshBasicMaterial color="#1d1720" /></mesh><mesh position={[-0.6, 1.015, 0.0868]}><planeGeometry args={[0.018, 0.06]} /><meshBasicMaterial color="#1d1720" /></mesh>
  <Cano pts={[[-0.6, 1.24, 0.05], [-0.6, 1.25, 0.12], [-0.6, 1.42, 0.12], [-0.6, 1.43, 0.05]]} d={0.03} m="ferro" c="#c9ced6" /><Copias geo={GEO.cyl} m="ferro" c="#7f8a96" ms={[0.35, 1.78].map((y) => [[PF.w / 2 + 0.005, y, 0.03], [0, 0, 0], [0.07, 0.22, 0.07]] as [V3, V3, V3])} />{[0.35, 1.78].flatMap((y) => [-0.06, 0.06].map((d) => <Parafuso key={`${y}${d}`} p={[PF.w / 2 - 0.06, y + d, 0.05]} d={0.026} giro={y + d} />))}
  {/* o gomo de couro que escapou pela fresta */}{gomo ? <group position={[-PF.w / 2 - 0.005, 1.3, 0.055]}><Bola1 k={7} s={0.13} p={[0, 0, 0]} r={[0.6, 0.4, 0.2]} /><group position={[0, -0.6, -0.02]} scale={[0.5, 1, 0.8]}><Bola1 k={5} s={0.12} r={[1, 0.5, 0]} /></group></group> : null}
  {dentro ? <>{[0.5, 1.05, 1.6].map((y) => <Caixa key={y} s={[PF.w - 0.12, 0.08, 0.05]} p={[0, y, -0.04]} m="metalPintado" c="#48697f" o={FERRO} />)}</> : null}</group>);

const CREME = "#fff0d2", VERDE = "#63c4b0", LAR = "#ff9a45";
/** pedaço de parede da escola: creme em cima, lambri verde-água, barra laranja. x de `a` a `b`, face em z 0 */
const Pano: React.FC<{ a: number; b: number; alt?: number }> = ({ a, b, alt = 2.9 }) => { const w = b - a, m = (a + b) / 2, n = Math.max(1, Math.round(w / 0.1)); return (<><Caixa sh={false} s={[w, alt, 0.16]} p={[m, alt / 2, -0.082]} m="parede" c={CREME} rd={0.004} />
  <Caixa sh={false} s={[w, 0.87, 0.012]} p={[m, 0.435, 0.004]} m="madeiraPintada" c={VERDE} rd={0.003} />{Array.from({ length: n - 1 }, (_, i) => <Caixa sh={false} key={i} s={[0.006, 0.86, 0.004]} p={[a + ((i + 1) * w) / n, 0.43, 0.011]} m="madeiraPintada" c="#3f9c8c" rd={0.001} />)}<Caixa sh={false} s={[w, 0.08, 0.034]} p={[m, 0.91, 0.012]} m="madeiraPintada" c={LAR} rd={0.012} /><Caixa sh={false} s={[w, 0.1, 0.03]} p={[m, 0.05, 0.01]} m="madeiraPintada" c="#2f9486" rd={0.008} /></>); };
/** a parede do fundo com o batente vazio (a porta entra à parte) */
const Fundo6: React.FC = () => { const a = PF.w / 2, LADO = 1.6; return (<group position={[FX, 0, PF.z]} rotation={[0, PI / 2, 0]}><Pano a={-LADO} b={-a - 0.09} /><Pano a={a + 0.09} b={LADO} /><Caixa sh={false} s={[PF.w + 0.4, 2.9 - PF.h - 0.09, 0.16]} p={[0, (2.9 + PF.h + 0.09) / 2, -0.082]} m="parede" c={CREME} />
  {[-1, 1].map((k) => <Caixa sh={false} key={k} s={[0.1, PF.h + 0.09, 0.24]} p={[k * (a + 0.045), (PF.h + 0.09) / 2, -0.06]} m="metalPintado" c="#e88a3a" o={{ gasto: 1, lasca: 0.5, sob: "#8a5238" }} />)}<Caixa sh={false} s={[PF.w + 0.2, 0.1, 0.24]} p={[0, PF.h + 0.045, -0.06]} m="metalPintado" c="#e88a3a" o={{ gasto: 1, lasca: 0.5, sob: "#8a5238" }} />
  {/* rachadura no reboco, dos dois lados do batente: seis anos empurrando */}{[-1, 1].map((k) => <Cano key={k} pts={[[k * (a + 0.1), 1.9, 0.001], [k * (a + 0.24), 2.02, 0.001], [k * (a + 0.3), 2.2, 0.001], [k * (a + 0.46), 2.28, 0.001], [k * (a + 0.5), 2.5, 0.001]]} d={0.007} reto m="liso" c="#9a7f6a" sh={false} />)}</group>); };
/** o cômodo atrás da porta: três paredes de reboco escuro */
const Oco: React.FC = () => (<group><Caixa sh={false} s={[2.6, 0.06, 2.9]} p={[-0.1, -0.024, 1.6]} m="concreto" c="#a08c7c" /><Caixa sh={false} s={[0.1, 2.9, 2.9]} p={[-1.4, 1.45, 1.6]} m="parede" c="#a89a8e" />{[0.12, 3.08].map((z) => <Caixa sh={false} key={z} s={[2.6, 2.9, 0.1]} p={[-0.1, 1.45, z]} m="parede" c="#b5a598" />)}<Caixa sh={false} s={[2.6, 0.1, 2.9]} p={[-0.1, 2.85, 1.6]} m="parede" c="#8f8378" /></group>);
const LONGE: V3 = [6, 1, 1.6];
/** o corredor inteiro. `cai` = tombo da porta (rad); `semPorta` = o vão já vazio */
export const Corredor6: React.FC<{ t: number; cai?: number; treme?: number; gomo?: boolean; semPorta?: boolean; oco?: boolean; de?: number; ate?: number; armarios?: boolean; banco?: boolean; teto?: boolean; children?: React.ReactNode }> = ({ t, cai = 0, treme = 0, gomo, semPorta, oco, de = -1, ate = 13, armarios = true, banco = true, teto = true, children }) => { return (<><PisoCorredor de={de} ate={ate} /><ParedeCorredor de={Math.min(de, -4.5)} ate={Math.max(ate, 7)} /><JanelasCorredor de={de} ate={ate} t={t} />{teto ? <TetoCorredor de={de} ate={ate} /> : null}<PontasCorredor de={-20} ate={ate} /><Fundo6 />{oco ? <Oco /> : null}
  {semPorta ? null : <group position={[FX, 0, PF.z]} rotation={[0, PI / 2, 0]}><PortaFerro cai={cai} treme={treme} gomo={gomo} /></group>}
  {armarios ? [3.05, 3.51, 3.97, 6.4, 6.86, 7.32, 7.78].map((x, i) => <Armario key={x} x={x} i={i + 2} t={t} cam={LONGE} />) : null}
  {banco ? <Banco6 x={6.3} L={3.2} /> : null}{children}</>); };
/** banco comprido encostado nas janelas: é onde os pequenos sobem */
export const BANCO_Y = 0.42;
export const Banco6: React.FC<{ x: number; L: number }> = ({ x, L }) => (<group position={[x, 0, 2.95]}>{[-0.12, 0, 0.12].map((z, i) => <Caixa key={i} s={[L, 0.035, 0.105]} p={[0, BANCO_Y - 0.0175, z]} m="madeira" c="#d08a4a" torta={0.4} />)}{[-1, 0, 1].map((k) => <Caixa key={k} s={[0.05, BANCO_Y - 0.035, 0.32]} p={[k * (L / 2 - 0.2), (BANCO_Y - 0.035) / 2, 0]} m="metalPintado" c="#e88a3a" />)}</group>);

// ---------------- o depósito por dentro ----------------
/** altura do monte em (x, z): vale no meio (quem segura a porta), encosta dos dois lados e um pé de monte na câmera */
const ALTO = (x: number, z: number) => Math.max(2.75 * sm(0.95, 2.35, Math.abs(x) + 0.1 * Math.sin(z * 3)), 1.35 * sm(1.7, 3.6, z), 0.02);
const MONTE_D: Bola[] = (() => { const L: Bola[] = []; let n = 0; for (let ix = -10; ix <= 10; ix++) for (let iz = 0; iz < 15; iz++) { const x = ix * 0.245 + 0.12 * (iz % 2) + 0.05 * (rnd(n * 1.3) - 0.5), z = 0.2 + iz * 0.235 + 0.05 * (rnd(n * 2.1) - 0.5), h = ALTO(x, z); n++; if (h < 0.1) { if (z > 1.05 && rnd(n * 4.4) < 0.4) { const m = MONTE(n); L.push({ ...m, p: [x, m.s * 0.95, z] }); } continue; } for (const d of [0, 0.23]) { const m = MONTE(n + (d ? 500 : 0)), y = Math.max(m.s, h - d); L.push({ ...m, p: [x + d * 0.4, y, z + d * 0.3] }); } } return L; })();
/** o miolo do monte, para não ver buraco entre as bolas de cima */
const miolo = () => superficie("tp2-miolo", (u, v) => { const x = -2.6 + 5.2 * u, z = 0.05 + 3.8 * v; return [x, Math.max(-0.05, ALTO(x, z) - 0.26), z]; }, 40, 30);
export const Deposito6: React.FC<{ t: number; treme?: number }> = ({ t, treme = 0 }) => (<><Caixa sh={false} s={[5.4, 0.06, 5]} p={[0, -0.03, 2.3]} m="concreto" c="#b39c88" /><Caixa sh={false} s={[(5.4 - PF.w) / 2, 3.1, 0.16]} p={[-(5.4 + PF.w) / 4, 1.55, -0.08]} m="parede" c="#cdb9a4" /><Caixa sh={false} s={[(5.4 - PF.w) / 2, 3.1, 0.16]} p={[(5.4 + PF.w) / 4, 1.55, -0.08]} m="parede" c="#cdb9a4" /><Caixa sh={false} s={[PF.w, 1.0, 0.16]} p={[0, PF.h + 0.5, -0.08]} m="parede" c="#cdb9a4" />{[-1, 1].map((k) => <Caixa sh={false} key={k} s={[0.14, 3.1, 5]} p={[k * 2.7, 1.55, 2.3]} m="parede" c="#bfa994" />)}
  <group position={[treme, 0, -0.04]} rotation={[0, PI, 0]}><PortaFerro dentro gomo={false} /></group><P geo={miolo()} m="liso" c="#4a3b34" sh={false} /><Bolas L={MONTE_D} />
  {/* a lâmpada pelada do teto balança com a força deles */}<group position={[0.15, 3.0, 1.5]} rotation={[0, 0, 0.12 * Math.sin(t * 3.1)]}><Cano pts={[[0, 0, 0], [0, -0.3, 0], [0, -0.52, 0]]} d={0.012} m="borracha" c="#2a2430" /><Caixa s={[0.05, 0.07, 0.05]} p={[0, -0.55, 0]} m="latao" c="#d2a04a" /><mesh position={[0, -0.64, 0]} geometry={GEO.sph} scale={0.12}><meshBasicMaterial color="#fff1b8" toneMapped={false} /></mesh></group></>);
