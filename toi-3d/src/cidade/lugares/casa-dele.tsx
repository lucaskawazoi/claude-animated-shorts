// A CASA DELE, separada da rua: `sem: ["casa-dele"]` tira só ela (ficam jardim, pedras, correio, cerca e galinhas) e `<CasaSolta>` a leva para qualquer lugar.
// `<TerrenoDaCasa>` é o que sobra no chão quando ela vai embora: terra, cano pingando, capacho e a chave de luz em pé.
import React from "react";
import { Fachada } from "../../v4/quarto";
import { GEO, TM, Traco } from "../../v4/malha";
import { Cx } from "../../v4/mundo";
import { PORTA7 } from "../../v4/lugar-rua";
import * as THREE from "three";
import { PI, V3, mix, sm } from "../../v4/num";
import type { LugarDef, PV } from "../lugar";
import { ENCAIXE } from "../mapa";
import { M, Obra, mescla, rnd } from "../obra";
import { Fumaca, bol, cone, roda } from "./casa-coisas";
import { Cozinha, JW, casaCorpo, casaUso } from "./casa";
import { Peca } from "./rio-coisas";

const A = ENCAIXE.rua;
/** clarão redondo da lâmpada · o quarto dele visto da rua à noite: parede, prateleira com brinquedos, a sombra do abajur (nada escrito) */
const tela = (w: number, h: number, f: (g: CanvasRenderingContext2D) => void) => { let T: THREE.CanvasTexture | undefined; return () => { if (!T) { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d")!); T = new THREE.CanvasTexture(c); T.colorSpace = THREE.SRGBColorSpace; } return T; }; };
const claroT = tela(128, 128, (g) => { const q = g.createRadialGradient(64, 64, 2, 64, 64, 64); q.addColorStop(0, "#ffffff"); q.addColorStop(0.25, "#8a8a8a"); q.addColorStop(1, "#000000"); g.fillStyle = q; g.fillRect(0, 0, 128, 128); });
const quartoT = tela(256, 256, (g) => { const q = g.createRadialGradient(176, 120, 8, 176, 120, 190); q.addColorStop(0, "#fff3cf"); q.addColorStop(0.5, "#ffd08a"); q.addColorStop(1, "#c9743f"); g.fillStyle = q; g.fillRect(0, 0, 256, 256); g.fillStyle = "#8a4a34"; g.fillRect(52, 118, 92, 7); for (const [x, w, h, c] of [[58, 12, 26, "#b8433a"], [72, 10, 32, "#2f7f8a"], [84, 14, 22, "#d99a2e"]] as const) { g.fillStyle = c; g.fillRect(x, 118 - h, w, h); } g.fillStyle = "#7a4a8a"; g.beginPath(); g.arc(120, 104, 14, 0, 7); g.arc(110, 92, 6, 0, 7); g.arc(130, 92, 6, 0, 7); g.fill(); g.fillStyle = "#fff8e0"; g.beginPath(); g.moveTo(160, 128); g.lineTo(192, 128); g.lineTo(184, 104); g.lineTo(168, 104); g.fill(); g.fillStyle = "#8a4a34"; g.fillRect(173, 128, 6, 40); });
/** a frente: janela do quarto, porta (`porta` 0..1 abre para dentro), degrau e capacho. `aberta` = cortina e janela, como na `Fachada` da v4 */
export const Frente: React.FC<{ t: number; porta?: number; aberta?: number; dentro?: string; semCapacho?: boolean; /** luz de dentro e da varanda, 0 a 1 (noite) */ acesa?: number }> = ({ t, porta = 0, aberta = 1, dentro = "#ffd58a", semCapacho, acesa = 0 }) => { const { x, w, h } = PORTA7; return (<Traco.Provider value={0.014}><Fachada t={t} aberta={aberta} semArb />{acesa > 0.02 ? <><mesh position={[0, 1.5, -0.44]}><planeGeometry args={[1.9, 1.9]} /><meshBasicMaterial map={quartoT()} color={new THREE.Color("#ffd58a").multiplyScalar(0.25 + 0.75 * acesa)} /></mesh><mesh position={[x + 0.98, 2.18, 0.2]}><sphereGeometry args={[0.1, 16, 12]} /><meshBasicMaterial color="#fff0b8" /></mesh><TM geo={GEO.cone} c="#2f8f8a" p={[x + 0.98, 2.33, 0.18]} s={[0.36, 0.2, 0.36]} /><mesh position={[x + 0.98, 1.95, 0.1]} renderOrder={6}><planeGeometry args={[3.4, 3.4]} /><meshBasicMaterial map={claroT()} color="#ff9d3c" transparent opacity={0.5 * acesa} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh><mesh position={[x + 0.6, 0.06, 1.5]} rotation={[-PI / 2, 0, 0]} renderOrder={6}><planeGeometry args={[4.4, 3.6]} /><meshBasicMaterial map={claroT()} color="#ff9d3c" transparent opacity={0.45 * acesa} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh></> : null}
  <group position={[x, 0, 0]}><mesh position={[0, h / 2, 0.012]}><planeGeometry args={[w, h]} /><meshBasicMaterial color={dentro} /></mesh>{[-1, 1].map((k) => <Cx key={k} s={[0.1, h + 0.06, 0.18]} p={[k * (w / 2 + 0.05), h / 2, 0.03]} c="#ffffff" rd={0.02} />)}<Cx s={[w + 0.3, 0.12, 0.2]} p={[0, h + 0.06, 0.04]} c="#ffffff" rd={0.02} />
    <group position={[-w / 2, 0, 0.03]} rotation={[0, 1.5 * porta, 0]}><Cx s={[w, h - 0.03, 0.06]} p={[w / 2, h / 2, 0]} c="#ff6f5e" rd={0.02} mk="body" /><Cx s={[0.56, 0.5, 0.02]} p={[w / 2, 1.42, 0.035]} c="#ffd9a0" rd={0.04} /><Cx s={[0.56, 0.62, 0.02]} p={[w / 2, 0.58, 0.035]} c="#ff8a75" rd={0.03} /><TM geo={GEO.sph} c="#ffd23f" p={[w - 0.1, 0.95, 0.07]} s={0.07} /></group>
    <Cx s={[1.3, 0.12, 0.62]} p={[0, 0.06, 0.36]} c="#fff0dc" rd={0.02} />{semCapacho ? null : <Cx s={[0.72, 0.03, 0.42]} p={[0, 0.135, 0.38]} c="#4fb0a8" rd={0.01} />}</group></Traco.Provider>); };

/** por baixo da casa arrancada: laje, torrão de terra, raiz, cano partido, minhoca. Só se vê quando ela sai do chão */
const fundo = (o: Obra) => { o.cx([-0.2, -0.09, -1.5], [6.7, 0.2, 3.3], "#c9b8a8", { m: M.pedra, ol: 0.03 }); o.cx([0.65, -0.09, -5.3], [5.9, 0.2, 4.5], "#c9b8a8", { m: M.pedra, ol: 0.03 });
  for (let i = 0; i < 46; i++) { const f = i < 20, x = f ? mix(-3.1, 2.8, rnd(i * 3.1)) : mix(-1.9, 3.2, rnd(i * 3.1)), z = f ? mix(-2.9, -0.2, rnd(i * 5.7)) : mix(-7.2, -3.2, rnd(i * 5.7)), k = 0.5 + 0.8 * rnd(i * 7.9); o.esf([x, -0.32 - 0.16 * k, z], [1.1 * k, 0.75 * k, 1.0 * k], ["#6b4630", "#7d5438", "#5a3a28"][i % 3], { ol: 0.022 }); if (i % 3 === 0) { const y0 = -0.45 - 0.3 * k, y1 = y0 - 0.35 - 0.5 * rnd(i * 2.3), a = i * 2.4; o.barra([x, y0, z], [x + 0.25 * Math.cos(a), y1, z + 0.25 * Math.sin(a)], 0.03, "#b98a5e", { ol: 0.008 }, 5); } }
  o.barra([1.9, -0.2, -5.6], [1.9, -1.35, -5.6], 0.09, "#8f97ad", { m: M.metal, ol: 0.016 }); roda(o, [1.9, -1.35, -5.6], 0.24, "#8f97ad", { m: M.metal, r: [PI / 2, 0, 0] }, true); o.barra([-0.6, -0.2, -4.4], [-0.5, -1.1, -4.3], 0.05, "#e07a3a", { m: M.metal, ol: 0.012 });
  for (let i = 0; i < 5; i++) o.esf([-2.0 + 0.09 * i, -1.06 + 0.05 * Math.sin(i * 1.4), -1.7], [0.13, 0.1, 0.1], i === 2 ? "#ffb0b8" : "#ff8f9f", { ol: 0.008 }); };
/** a casa inteira, solta: zero no chão, no meio da frente, que olha para +z (corpo de z 0 a −7,5; 7,4 m de largura, 4,9 m até a chaminé). `p`, `r` e `s` são do espaço do plano; `luz` = quanto ela brilha na própria sombra */
export const CasaSolta: React.FC<{ t: number; p?: V3; r?: V3; s?: number; porta?: number; aberta?: number; luz?: number; semCapacho?: boolean; acesa?: number }> = ({ t, p = [0, 0, 0], r = [0, 0, 0], s = 1, luz, ...f }) => (<group position={p} rotation={r} scale={s}><Peca nome={`casa-solta-${luz ?? ""}`} f={(o) => { casaCorpo(o); casaUso(o); fundo(o); }} luz={luz} /><Frente t={t} {...f} /></group>);

/** onde a casa estava: sem `p`, no lugar dela (plano sem `lugar`). A chave de luz ficou em pé na lasca de parede; o capacho, no lugar dele */
export const TerrenoDaCasa: React.FC<{ p?: V3 }> = ({ p = A.p }) => (<Peca nome="terreno-casa" p={p} f={(o) => { for (const [x, z, w, d] of [[-0.2, -1.5, 6.9, 3.5], [0.65, -5.3, 6.1, 4.7]]) o.esf([x, -0.02, z], [w * 1.12, 0.14, d * 1.12], "#7d5438", { ol: 0.02 }, true);
  for (let i = 0; i < 38; i++) { const a = (i / 38) * 2 * PI, rx = 3.5 + 0.4 * rnd(i), rz = 3.95 + 0.35 * rnd(i * 3), k = 0.3 + 0.35 * rnd(i * 5); o.esf([0.1 + rx * Math.cos(a), 0.05, -3.7 + rz * Math.sin(a)], [k * 1.3, k * 0.8, k], ["#6b4630", "#8a5f40", "#5a3a28"][i % 3], { ol: 0.014 }); }
  // marcas limpas dos móveis, um pé de meia, o pato que caiu atrás do sofá
  for (const [x, z, w, d] of [[-1.9, -1.6, 1.5, 0.8], [0.6, -5.6, 1.1, 1.5], [2.3, -5.0, 0.7, 0.7]]) o.cx([x, 0.055, z], [w, 0.02, d], "#a87a55", { ol: 0 }); o.esf([-2.0, 0.17, -1.4], [0.34, 0.22, 0.24], "#ffd43a", { ol: 0.012 }); o.esf([-1.86, 0.33, -1.4], 0.18, "#ffd43a", { ol: 0.01 }); o.esf([-1.75, 0.32, -1.4], [0.1, 0.05, 0.09], "#ff8a3c", { ol: 0.006 }); o.cx([0.5, 0.08, -2.4], [0.3, 0.05, 0.12], "#ffffff", { ol: 0.01 }); o.cx([0.62, 0.08, -2.33], [0.12, 0.05, 0.2], "#e8453b", { ol: 0.01 });
  // cano partido com poça, e a lasca de parede com a chave de luz
  o.barra([1.9, 0, -5.6], [1.9, 0.55, -5.6], 0.09, "#8f97ad", { m: M.metal, ol: 0.016 }); roda(o, [1.9, 0.55, -5.6], 0.24, "#8f97ad", { m: M.metal, r: [PI / 2, 0, 0] }, true); o.esf([2.1, 0.05, -5.4], [1.3, 0.04, 0.9], "#7cc4f0", { ol: 0.01 }); cone(o, [1.9, 0.72, -5.6], [0.12, 0.3, 0.12], "#bfe8ff", { ol: 0.006 });
  o.cx([1.2, 0.62, -0.5], [0.42, 1.24, 0.12], "#ffcf7a", { m: M.madeira, ol: 0.022 }); for (const [dx, h] of [[-0.14, 0.2], [0.02, 0.34], [0.15, 0.14]]) cone(o, [1.2 + dx, 1.24 + h / 2, -0.5], [0.15, h, 0.12], "#ffcf7a", { m: M.madeira, ol: 0.014 }); o.cx([1.2, 0.98, -0.425], [0.2, 0.28, 0.04], "#ffffff", { ol: 0.012 }); o.cx([1.2, 1.0, -0.39], [0.07, 0.12, 0.05], "#fff0c4", { r: [-0.4, 0, 0], ol: 0.008 }); bol(o, [1.2, 0.87, -0.4], 0.03, mescla("#ffffff", "#2b2440", 0.4), { ol: 0 });
  o.cx([PORTA7.x, 0.07, 0.38], [0.72, 0.04, 0.42], "#4fb0a8", { ol: 0.012 }); }} />);

const Vivo: React.FC<PV> = (p) => (<><group position={A.p}><Frente t={p.t} acesa={p.hora > 12 ? sm(17.8, 18.6, p.hora) * sm(23.4, 23.2, p.hora) : 0} /></group><Cozinha {...p} /><Fumaca p={[A.p[0] - 1.1, 5.0, A.p[2] - 5.9]} t={p.t} s={1} /></>);
export const LUGAR: LugarDef = { nome: "casa-dele", segue: "casa", oco: true, dorme: [23.4, 5], centro: [A.p[0], 0, A.p[2] - 3], raio: 105, fixo: (o) => void o.em(A.p, 0, () => { casaCorpo(o); casaUso(o); }), Vivo, quem: { avo: () => [JW[0], 1.5, JW[2]] } };
