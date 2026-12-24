// O QUARTO DOS IRMÃOS (arte 2), montado: mesmos `props` do `Quarto6` do filme (quem já filmou troca só o nome). Casca em `sala.tsx`, cada móvel no seu arquivo, planta em `medidas.ts`.
import React from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { G, ell } from "../../paint";
import { PI, V3, rnd } from "../../v4/num";
import { Ciscos } from "../../v4/efeitos";
import { GEO, desenho } from "../../v4/malha";
import { Cano, Copias, P, geo } from "../formas";
import { HoraQ, JN, MV, S6 } from "./medidas";
import * as V from "./velho";
import { Assoalho, DaFrente, Direita, Esquerda, Fundo, LuzDaJanela, Teto } from "./sala";
import { CamaDele } from "./cama-dele";
import { CamaDaLia } from "./cama-dela";
import { CortinaQ, JanelaQ, VaraoQ } from "./janela";
import { Mesinha, VasoAvo } from "./mesinha";
import { PortaQ } from "./porta";
import { GuardaQ } from "./guarda";
import { BrinquedosQ, TapeteQ } from "./chao";
import { LustreQ, PrateleiraQ, RabiscoQ } from "./prateleira";
import { EscrivaninhaQ } from "./escrivaninha";
import { MoletomNoGancho } from "./moletom-gancho";

// ================= O QUE SE VÊ PELA JANELA (quando a cena não traz a rua de verdade) =================
const CEU: Record<HoraQ, { a: string; b: string; casa: number; jan: number }> = { noite: { a: "#121a58", b: "#6a5fd0", casa: 0.42, jan: 0.34 }, madruga: { a: "#5a4fc0", b: "#ffb0b4", casa: 0.62, jan: 0.2 }, manha: { a: "#62bdfb", b: "#e6f7ff", casa: 1, jan: 0 }, tarde: { a: "#ff9a58", b: "#ffe3a8", casa: 0.85, jan: 0.16 } };
const pintaCeu = (h: HoraQ) => (g: G) => { const { a, b } = CEU[h], gr = g.createLinearGradient(0, -10, 0, 6); gr.addColorStop(0, a); gr.addColorStop(1, b); g.fillStyle = gr; g.fillRect(-20, -10, 40, 20);
  if (h === "noite" || h === "madruga") for (let i = 0; i < (h === "noite" ? 170 : 40); i++) { const x = 38 * (rnd(i * 7 + 2) - 0.5), y = -9.5 + 12 * rnd(i * 5 + 1), k = 0.03 + 0.08 * rnd(i * 3) ** 3; g.fillStyle = `rgba(255,246,214,${0.5 + 0.5 * rnd(i)})`; g.beginPath(); ell(g, x, y, k, k); g.fill(); }
  else for (const [x, y, k] of [[-7, -4, 1.6], [6, -2, 1.2], [1, -6, 1]]) for (const [q, d, r] of [[0, 0, 1], [0.95, 0.12, 0.72], [-0.95, 0.14, 0.76], [0.4, -0.35, 0.8], [-0.4, -0.25, 0.7]]) { const r0 = r * k, w = g.createRadialGradient(x + q * k, y + d * k, r0 * 0.3, x + q * k, y + d * k, r0); w.addColorStop(0, "rgba(255,255,255,0.9)"); w.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = w; g.fillRect(x - 3 * k, y - 2 * k, 6 * k, 4 * k); } };
const basico = new Map<string, THREE.MeshBasicMaterial>(), luzM = (k: string, f: () => THREE.MeshBasicMaterialParameters) => { let m = basico.get(k); if (!m) { m = new THREE.MeshBasicMaterial({ fog: false, ...f() }); basico.set(k, m); } return m; };
const cubo = () => geo("q2cubo", () => new THREE.BoxGeometry(1, 1, 1)), empena = () => geo("q2telhado", () => { const s = new THREE.Shape([new THREE.Vector2(-0.5, 0), new THREE.Vector2(0.5, 0), new THREE.Vector2(0, 0.93)]), g = new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false }); g.translate(0, 0, -0.5); return g; });
/** água da frente em fiadas de telha, cada uma um pouco fora do lugar; a de trás, lisa. Cumeeira em x */
const aguaX = () => geo("q3aguax", () => { const L: THREE.BufferGeometry[] = [], th = Math.atan2(1, 0.6), n = Math.hypot(1, 0.6), N = 9, M = 15, w = 1.16 / M; for (let r = 0; r < N; r++) for (let c = 0; c < M; c++) { const q = r * 31 + c * 7, u = (r + 0.5) / N, g = new THREE.CylinderGeometry(w * 0.52, w * 0.56, (n / N) * 1.3, 6, 1, true, -PI / 2, PI); g.scale(1, 1, 0.75); g.rotateZ(0.05 * (rnd(q) - 0.5)); g.rotateX(th - PI / 2 + 0.05 + 0.04 * rnd(q + 1)); g.translate((c + 0.5) * w - 0.58, u + 0.012 * rnd(q + 2), 0.6 * (1 - u)); L.push(g); } for (let c = 0; c < 9; c++) { const g = new THREE.CylinderGeometry(0.05, 0.055, 0.145, 7); g.rotateZ(PI / 2 + 0.03 * (rnd(c) - 0.5)); g.translate((c - 4) * 0.129, 1.0 + 0.008 * rnd(c * 3), 0); L.push(g); } const t = new THREE.BoxGeometry(1.16, 0.03, n); t.rotateX(-th); t.translate(0, 0.5, -0.3); L.push(t); return mergeGeometries(L.map((g) => g.toNonIndexed()))!; });
/** duas águas de lado, com a beira grossa que se vê de frente */
const aguaZ = () => geo("q3aguaz", () => { const L: THREE.BufferGeometry[] = [], n = Math.hypot(1, 0.6), th = Math.atan2(1, 0.6); for (const k of [-1, 1]) for (let r = 0; r < 7; r++) { const u = (r + 0.5) / 7, g = new THREE.BoxGeometry((n / 7) * 1.12, 0.055, 1.16 + 0.02 * rnd(r * 3 + k)); g.rotateZ(-k * (th - 0.1)); g.translate(k * 0.6 * (1 - u), u + 0.012, 0.01 * (rnd(r * 5 + k) - 0.5)); L.push(g); } const c = new THREE.BoxGeometry(0.1, 0.07, 1.18); c.translate(0, 1.02, 0); L.push(c); return mergeGeometries(L.map((g) => g.toNonIndexed()))!; });
type Casa = { p: V3; s: V3; c: string; t: string; h: number; ry: number };
const CASAS: Casa[] = Array.from({ length: 17 }, (_, i) => { const f = i < 7 ? 0 : 1, k = f ? i - 7 : i, w = 3 + 1.4 * rnd(i * 3), topo = (f ? 0.9 : -0.5) + 1.3 * rnd(i * 7), z = f ? -17 - 3 * rnd(i) : -9.5 - 1.5 * rnd(i); return { p: [(k - (f ? 4.5 : 3)) * (f ? 4.6 : 4.3) + 0.8 * rnd(i * 11), (topo - 8) / 2, z], s: [w, topo + 8, 3.4], c: ["#f2b38a", "#e9d5a6", "#a9c7d6", "#d98d86", "#c5b6de", "#f0cf8e"][i % 6], t: ["#c9583c", "#a8482e", "#b8654a", "#7a4a6a"][i % 4], h: 1.2 + 0.7 * rnd(i * 13), ry: 0.12 * (rnd(i * 5) - 0.5) }; });
const topo = (c: Casa) => c.p[1] + c.s[1] / 2;
/** a rua deles vista do segundo andar: telhado, chaminé, antena, uma janela ou outra acesa */
export const VistaQ: React.FC<{ hora: HoraQ }> = ({ hora }) => { const k = CEU[hora], e = (c: string) => `#${new THREE.Color(c).multiplyScalar(k.casa).lerp(new THREE.Color(k.a), k.casa < 0.7 ? 0.28 : 0).getHexString()}`, J = CASAS.flatMap((c, i) => [0, 1, 2, 3].map((q) => ({ p: [c.p[0] + (q % 2 ? 0.23 : -0.23) * c.s[0], topo(c) - 0.75 - 1.5 * Math.floor(q / 2), c.p[2] + 1.72] as V3, ac: rnd(i * 17 + q * 5) < k.jan, c: i }))), O: V3 = [0, 0, 0]; return (<group position={[JN.x, 0, S6.z]}>
  <mesh position={[0, 4.5, -30]} scale={1.5} material={luzM(`ceu-${hora}`, () => ({ map: desenho(`q2-ceu-${hora}`, 40, 20, 50, pintaCeu(hora), 2048) }))}><planeGeometry args={[40, 20]} /></mesh>{hora === "noite" ? <mesh position={[5.4, 8.2, -29]} material={luzM("lua", () => ({ color: "#fff3c8" }))} geometry={GEO.sphL} scale={2.1} /> : null}
  <Copias geo={cubo()} m="parede" o={{ m: 3.2, mancha: 1, varia: 0.2, cf: 0.8 }} sh={false} ms={CASAS.map((c) => [c.p, [0, c.ry, 0], c.s, e(c.c)] as [V3, V3, V3, string])} />
  {[0, 1].map((k) => { const Q = CASAS.filter((_, i) => i % 2 === k); return <React.Fragment key={k}><Copias geo={empena()} m="parede" o={{ m: 3.2, mancha: 1, varia: 0.2 }} sh={false} ms={Q.map((c) => [[c.p[0], topo(c) - 0.01, c.p[2]], [0, c.ry + (k ? 0 : PI / 2), 0], k ? [c.s[0], c.h, c.s[2] * 0.98] : [c.s[2], c.h, c.s[0] * 0.98], e(c.c)] as [V3, V3, V3, string])} /><Copias geo={k ? aguaZ() : aguaX()} m="barro" o={{ m: 1.6, varia: 0.3, lado: THREE.DoubleSide }} sh={false} ms={Q.map((c) => [[c.p[0], topo(c), c.p[2]], [0, c.ry, 0], [c.s[0] * (k ? 0.98 : 1), c.h * 1.02, c.s[2] * (k ? 1 : 0.98)], e(c.t)] as [V3, V3, V3, string])} /></React.Fragment>; })}
  <Copias geo={cubo()} m="gesso" sh={false} ms={CASAS.map((c) => [[c.p[0], topo(c) - 0.09, c.p[2]], [0, c.ry, 0], [c.s[0] * 1.03, 0.16, c.s[2] * 1.05], e("#fff1dc")] as [V3, V3, V3, string])} />
  <Copias geo={cubo()} m="madeiraPintada" o={{ m: 0.8 }} sh={false} ms={J.flatMap(({ p: [x, y, z], c }, i) => [-1, 1].map((q) => [[x + q * (0.53 + (i % 7 === 3 && q > 0 ? 0.06 : 0)), y, z + 0.05], [0, i % 5 === 2 ? q * 0.5 : 0, i % 7 === 3 && q > 0 ? -0.07 : 0], [0.32, 0.98, 0.05], e(["#4f9d8c", "#c9604a", "#5b7fc4", "#8a5aa8"][c % 4])] as [V3, V3, V3, string]))} />
  {/* o gato da vizinha, no telhado de sempre */}{(() => { const c = CASAS[2]; return <group position={[c.p[0] + 0.5, topo(c) + c.h * 1.05, c.p[2]]} rotation={[0, 0.4, 0]}>{([[[0, 0.17, 0], [0.24, 0.32, 0.22]], [[0.02, 0.4, 0.06], [0.19, 0.17, 0.17]], [[-0.04, 0.5, 0.06], [0.05, 0.1, 0.04]], [[0.08, 0.5, 0.06], [0.05, 0.1, 0.04]]] as [V3, V3][]).map(([p, q], i) => <P key={i} geo={i > 1 ? GEO.capo : GEO.sph} m="moletom" c={e("#3a3350")} p={p} s={q} sh={false} />)}<Cano pts={[[-0.1, 0.06, 0], [-0.26, 0.02, 0.05], [-0.34, 0.12, 0.06], [-0.3, 0.24, 0.05]]} d={0.05} m="moletom" c={e("#3a3350")} /></group>; })()}
  <Copias geo={cubo()} m="tijolo" sh={false} ms={CASAS.filter((_, i) => i % 3 !== 1).map((c, i) => [[c.p[0] + 0.25 * c.s[0], topo(c) + 0.55 * c.h + 0.3, c.p[2] + 0.3], O, [0.42, 1.1 + 0.4 * rnd(i), 0.42], e("#a65a44")] as [V3, V3, V3, string])} />
  {J.map((j, i) => (j.ac ? <mesh key={i} position={j.p} material={luzM("acesa", () => ({ color: "#ffd27a" }))}><planeGeometry args={[0.72, 0.95]} /></mesh> : null))}<Copias geo={cubo()} m="liso" c={e("#5a6a9a")} sh={false} ms={J.filter((j) => !j.ac).map((j) => [j.p, O, [0.72, 0.95, 0.05]] as [V3, V3, V3])} />
  <Copias geo={cubo()} m="liso" c={e("#fff6e6")} sh={false} ms={J.flatMap(({ p: [x, y, z] }) => [[[x, y, z + 0.04], O, [0.05, 0.95, 0.05]], [[x, y, z + 0.04], O, [0.72, 0.05, 0.05]], [[x, y - 0.52, z + 0.08], O, [0.9, 0.08, 0.18]]] as [V3, V3, V3][])} />
  {CASAS.filter((_, i) => i % 3 === 1).map((c, i) => <group key={i} position={[c.p[0], topo(c) + c.h * 0.92, c.p[2]]} rotation={[0, 0.5 * i, 0.05 * (i - 1)]}><Cano pts={[[0, 0, 0], [0, 1.5, 0]]} d={0.05} m="aluminio" c={e("#c9ced6")} />{[1.42, 1.2, 1.0].map((h, q) => <Cano key={q} pts={[[-0.5 + 0.1 * q, h, 0], [0.5 - 0.1 * q, h, 0]]} d={0.035} m="aluminio" c={e("#c9ced6")} />)}</group>)}</group>); };

export type QuartoP = Omit<V.Quarto6P, "porta" | "guarda" | "lustre" | "vaso" | "mesa" | "cama"> & { porta?: React.ComponentProps<typeof PortaQ>; guarda?: React.ComponentProps<typeof GuardaQ>; lustre?: React.ComponentProps<typeof LustreQ> | null; vaso?: (Omit<React.ComponentProps<typeof VasoAvo>, "p"> & { p?: V3 }) | null; mesa?: React.ComponentProps<typeof Mesinha>; cama?: React.ComponentProps<typeof CamaDele> | null };
export const Quarto: React.FC<QuartoP> = ({ t, hora = "noite", ano = 1, sem = [], frente, fora, janela = 0, vento = 0, abreCort = 0.42, porta, guarda, lustre, vaso, mesa, cama, camaLia, enruga = 0, semChao, luar = 1, ciscos = 1 }) => { const a = V.AR[hora], { z } = S6; return (<>
  <Assoalho hora={hora} />
  {sem.includes("fundo") ? null : <><Fundo hora={hora} /><JanelaQ p={[JN.x, JN.y, z]} w={JN.w} h={JN.h} hora={a.v4} t={t} aberta={janela} cortina={0} vazada />{fora ?? <VistaQ hora={hora} />}
    <group position={[JN.x, 0, z + 0.13]}><group position={[0, JN.y, -0.13]}><VaraoQ w={JN.w} /></group>{[-1, 1].map((k) => <group key={k} position={[k * (JN.w / 2 + 0.26), 2.5, 0.02]}><CortinaQ k={k as 1 | -1} t={t} vento={vento} abre={abreCort} hora={hora} janela={{ w: JN.w, h: JN.h, aberta: janela }} /></group>)}</group></>}
  {sem.includes("esq") ? null : <><Esquerda hora={hora} /><PortaQ hora={hora} {...porta} /></>}
  {sem.includes("dir") ? null : <><Direita hora={hora} /><GuardaQ {...guarda} /></>}
  {sem.includes("teto") ? null : <Teto hora={hora} />}{frente ? <><DaFrente hora={hora} /><EscrivaninhaQ p={[-0.9, 0, S6.d / 2 - 0.05]} ry={PI} /><MoletomNoGancho p={[0.9, 1.62, S6.d / 2 + 0.248]} ry={PI} /><RabiscoQ fundo={0.018} k={1} ry={PI} p={[1.7, 1.5, S6.d / 2 + 0.23]} s={0.4} rz={0.05} /></> : null}
  <TapeteQ enruga={enruga} />{cama === null ? null : <CamaDele {...cama} />}{camaLia === undefined ? <CamaDaLia /> : camaLia}<Mesinha {...mesa} />{vaso === null ? null : <VasoAvo p={[MV[0], MV[1] + 0.005, MV[2]]} {...vaso} />}
  {lustre === null ? null : <LustreQ {...lustre} />}<group position={[-1.55, 1.86, z + 0.13]}><PrateleiraQ ano={ano} /></group>
  {ano ? <><RabiscoQ fundo={0.018} k={0} p={[2.52, 1.3, z + 0.02]} rz={-0.05} s={0.3} /><RabiscoQ fundo={0.018} k={1} p={[0.12, 1.92, z + 0.02]} rz={0.06} /><RabiscoQ fundo={0.018} k={2} p={[0.1, 1.55, z + 0.02]} rz={-0.04} s={0.3} /></> : <RabiscoQ fundo={0.018} k={1} p={[0.12, 1.75, z + 0.02]} rz={0.04} />}
  {/* gancho do móbile, vazio desde que ela cresceu */}<Cano pts={[[1.25, 2.7, -1.12], [1.25, 2.635, -1.12], [1.268, 2.612, -1.12], [1.262, 2.584, -1.12], [1.238, 2.58, -1.12], [1.226, 2.6, -1.12]]} d={0.006} m="latao" c="#d9a441" /><P geo={GEO.cyl} m="latao" c="#d9a441" p={[1.25, 2.696, -1.12]} s={[0.04, 0.008, 0.04]} />
  {semChao ? null : <BrinquedosQ ano={ano} />}<LuzDaJanela hora={hora} k={luar * (fora ? 0.2 : 1)} />{ciscos ? <Ciscos p={[0.5, 1.1, -0.2]} s={[2.4, 2, 2.2]} t={t} n={Math.round(40 * ciscos)} k={0.018} c={a.ar} op={0.7} /> : null}</>); };
