// TP8 · os medos na ARTE 2 (4): a coisinha de cada figurante da fila (`Medinho`). Uma por boneco, pequena, longe do rosto.
import React from "react";
import * as THREE from "three";
import { G } from "../paint";
import { PI, V3, rnd } from "../v4/num";
import { GEO, INK, Tubo, desenho } from "../v4/malha";
import { geo } from "../pecas/formas";
import { mat } from "../pecas/materia";
import { LINHA, Q, cola, crava } from "./medos-arte";
import { Barra, K, caixaG } from "./medos-arte2";
import type { Tipo } from "./medos2";

const CC = (c: string) => new THREE.Color(c), V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z), EY = V(0, 1, 0);
const tubo = (k: string, n: number, r: number, f: (s: number) => THREE.Vector3, m = 4) => geo(`tp8-x-${k}`, () => new Tubo(n, m).set(Array.from({ length: n }, (_, i) => f(i / (n - 1))), () => [r, r], new THREE.Vector3(0.1, 0.2, 1)));
/** muitas bolinhas (ou palitos) numa malha só */
const GRAO = new THREE.OctahedronGeometry(0.5, 0); GRAO.setIndex(Array.from({ length: 24 }, (_, k) => k)); { const p = GRAO.attributes.position, n = GRAO.attributes.normal; for (let i = 0; i < p.count; i++) n.setXYZ(i, p.getX(i) * 2, p.getY(i) * 2, p.getZ(i) * 2); }
const conta = (k: string, L: () => { p: THREE.Vector3; s: V3 | number; c?: string; d?: THREE.Vector3; g?: THREE.BufferGeometry }[]) => geo(`tp8-x-${k}`, () => cola(L().map(({ p, s, c = "#ffffff", d = EY, g = GRAO }) => ({ g, m: crava(p, d, 0, s), c: CC(c) }))));
const roda = (n: number, f: (a: number, i: number) => THREE.Vector3) => Array.from({ length: n }, (_, i) => f((i / n) * 2 * PI, i));
/** o desenho de criança preso na geladeira: casa, sol e um geladeirão sorrindo */
const papelT = () => desenho("tp8-x-papel", 1, 1, 192, (g: G) => { g.fillStyle = "#fffaf0"; g.fillRect(-0.5, -0.5, 1, 1); g.lineWidth = 0.035; g.lineCap = "round"; g.strokeStyle = "#e2352f"; g.beginPath(); g.moveTo(-0.34, 0.3); g.lineTo(-0.34, 0); g.lineTo(-0.14, -0.2); g.lineTo(0.06, 0); g.lineTo(0.06, 0.3); g.closePath(); g.stroke(); g.strokeStyle = "#3d6cf5"; g.strokeRect(0.16, -0.08, 0.2, 0.38); g.beginPath(); g.arc(0.26, 0.04, 0.045, 0.2, PI - 0.2); g.stroke(); g.fillStyle = "#ffc42e"; g.beginPath(); g.arc(0.3, -0.32, 0.09, 0, 7); g.fill(); g.strokeStyle = "#5fc24f"; g.beginPath(); g.moveTo(-0.44, 0.36); for (let i = 0; i < 9; i++) g.lineTo(-0.44 + i * 0.11, 0.36 + (i % 2) * 0.05); g.stroke(); });
/** pato de borracha que surfa a onda */
const Pato: React.FC<{ p: V3; r: V3; s: number }> = ({ p, r, s }) => <group position={p} rotation={r} scale={s}><K g={GEO.sphM} m="borracha" c="#ffd23f" o={{ vz: [0.7, 0.15], gasto: 0 }} s={[0.9, 0.62, 0.7]} /><K g={GEO.sphM} m="borracha" c="#ffd23f" o={{ vz: [0.7, 0.15], gasto: 0 }} p={[0.24, 0.42, 0]} s={0.5} /><K g={GEO.mecha} m="borracha" c="#ffc42e" p={[-0.46, 0.18, 0]} r={[0, 0, 0.8]} s={[0.24, 0.3, 0.3]} tr={2} /><K g={GEO.sphL} m="borracha" c="#ff7a2e" p={[0.52, 0.38, 0]} s={[0.24, 0.1, 0.22]} tr={2} />{[-1, 1].map((k) => <K key={k} g={GEO.sphL} m="louca" c={INK} p={[0.38, 0.5, k * 0.17]} s={0.09} tr={0} />)}</group>;

const COISA: Partial<Record<Tipo, React.FC<{ a: number; w: number }>>> = {
  // fio enrolado que vai do fone à base
  telefone: ({ a }) => <K g={tubo("fio", 42, 0.02, (s) => { const w = s * 2 * PI * 6, y = 0.72 - 0.52 * s + 0.1 * Math.sin(s * PI) * -1; return V(0.46 + 0.1 * Math.sin(s * PI) + 0.036 * Math.cos(w), y + 0.02 * Math.sin(w), 0.02 + 0.036 * Math.sin(w)); }, 3)} m="borracha" c="#8f1a1c" r={[0, 0, 0.02 * Math.sin(a * 5)]} tr={0} />,
  // barbante amarrado no bico, com laço; duas perninhas; a janela no brilho
  balao: () => <>{[-1, 1].map((k) => <Barra key={k} a={[k * 0.05, 0.2, 0.02]} b={[k * 0.12, 0.08, 0.05]} r={0.024} m="borracha" c="#ffc078" tr={2} />)}<K g={GEO.torF} m="borracha" c="#e07a1e" p={[0, 0.245, 0]} r={[PI / 2, 0, 0]} s={[0.12, 0.12, 0.5]} tr={0} /><mesh geometry={GRAO} material={mat("vidro", "#ffffff", { op: 0.55 })} position={[0.27, 0.92, 0.3]} rotation={[0, 0.7, -0.5]} scale={[0.05, 0.16, 0.02]} /><K g={tubo("barbante", 12, 0.012, (s) => V(0.02 + 0.3 * s + 0.03 * Math.sin(s * 14), 0.17 - 0.13 * Math.sin(Math.min(1, s * 1.6) * PI * 0.5) + 0.03 * Math.sin(s * 9) * s, 0.1 + 0.16 * s), 3)} m="algodao" c="#fff4e2" tr={2} w={0.4} />{[-1, 1].map((k) => <K key={k} g={GEO.torF} m="algodao" c="#fff4e2" p={[k * 0.05, 0.19, 0.08]} r={[0.2, 0, k * 0.7]} s={[0.09, 0.055, 0.2]} tr={1} w={0.4} />)}</>,
  // risquinhos de medida
  injecao: () => <Q geo={conta("medida", () => Array.from({ length: 9 }, (_, i) => { const y = 0.46 + i * 0.062, L = i % 2 ? 0.045 : 0.08, an = 0.95; return { p: V(Math.sin(an) * 0.201, y, Math.cos(an) * 0.201), d: V(Math.cos(an), 0, -Math.sin(an)), s: [0.012, L, 0.012] as V3, c: "#1f7f78" }; }))} m={LINHA()} tr={0} />,
  // uma obturação de ouro e um fio dental largado
  dente: () => <><K g={GEO.sphM} m="latao" c="#e9b83a" p={[0.21, 0.9, 0.15]} r={[-0.7, 0.4, 0]} s={[0.17, 0.05, 0.14]} tr={1} w={0.5} /><K g={tubo("fiodental", 12, 0.011, (s) => V(-0.31 - 0.07 * Math.sin(s * PI), 0.5 - 0.42 * s, 0.2 + 0.05 * Math.sin(s * 9)), 3)} m="algodao" c="#7fe0d0" tr={1} w={0.4} /></>,
  // desenho preso com ímã, e mais dois ímãs
  geladeira: () => <><K g={caixaG([0.2, 0.2, 0.006], 0.002, 1)} m="papel" o={{ map: papelT(), gasto: 0 }} p={[-0.02, 0.42, 0.316]} r={[-0.05, 0, 0.09]} tr={1} w={0.4} /><K g={GEO.sphL} m="plasticoBrilho" c="#e2352f" p={[-0.03, 0.51, 0.325]} s={[0.05, 0.05, 0.035]} tr={1} w={0.4} /><K g={GEO.mecha} m="plasticoBrilho" c="#5fc24f" p={[0.24, 0.36, 0.325]} r={[0, 0, 2.6]} s={[0.07, 0.12, 0.035]} tr={1} w={0.5} />{[0.82, 1.32].map((y) => <K key={y} g={GEO.capo} m="aluminio" c="#dfe6f2" p={[0.36, y, 0.28]} s={[0.05, 0.05, 0.05]} tr={1} w={0.5} />)}</>,
  // gola de babado e manivela da caixa
  palhaco: ({ a }) => <><Q geo={conta("babado", () => roda(16, () => EY.clone()).map((_, i) => { const q = (i / 16) * 2 * PI; return { p: V(Math.sin(q) * 0.2, 0.76, Math.cos(q) * 0.2), d: V(Math.sin(q), -0.25, Math.cos(q)), s: [0.11, 0.2, 0.05] as V3, c: i % 2 ? "#ffffff" : "#5f9bff" }; }))} m={LINHA()} tr={2} w={0.5} /><group position={[0.29, 0.18, 0]} rotation={[a * 1.3, 0, 0]}><Barra a={[0, 0, 0]} b={[0.08, 0, 0]} r={0.018} m="latao" c="#d9a64a" /><Barra a={[0.08, 0, 0]} b={[0.08, 0.13, 0]} r={0.016} m="latao" c="#d9a64a" /><K g={GEO.capo} m="madeiraPintada" c="#e2352f" p={[0.12, 0.13, 0]} r={[0, 0, PI / 2]} s={[0.045, 0.05, 0.045]} tr={2} w={0.6} /></group>{([[-1, -1], [1, -1], [-1, 1], [1, 1]] as const).map(([x, y], i) => <K key={i} g={GEO.sphL} m="latao" c="#ffd23f" p={[x * 0.21, 0.17 + y * 0.1, 0.28]} s={[0.05, 0.05, 0.025]} tr={0} />)}</>,
  // argolas no varão, uma solta
  cortina: () => <>{Array.from({ length: 4 }, (_, j) => j * 2).map((i) => <K key={i} g={GEO.torF} m="inox" c="#e4eaf6" p={[-0.36 + i * 0.12, i === 4 ? 1.36 : 1.395, 0.01]} r={[0, PI / 2 + (i === 4 ? 0.7 : 0.1), 0]} s={[0.1, 0.12, 0.2]} tr={2} w={0.5} />)}<Q geo={conta("gotas", () => Array.from({ length: 11 }, (_, i) => ({ p: V(-0.4 + 0.8 * rnd(i * 3), 0.34 + 0.4 * rnd(i * 5), 0.105 + 0.012 * rnd(i)), s: [0.02, 0.032, 0.012] as V3, c: "#dff6ff" })))} m={LINHA()} tr={0} /></>,
  // laço no cabelo, botões e um remendo no vestido
  boneca: () => <><group position={[0.17, 1.08, 0.1]} rotation={[0.1, 0.3, -0.45]}>{[-1, 1].map((k) => <K key={k} g={GEO.cone} m="algodao" c="#5f9bff" p={[k * 0.065, 0, 0]} r={[0, 0, k * PI / 2]} s={[0.12, 0.12, 0.06]} tr={2} w={0.6} />)}<K g={GEO.sphL} m="algodao" c="#3d6cf5" s={0.055} tr={1} w={0.5} /></group>{[0.44, 0.34].map((y, i) => <K key={y} g={GEO.sphL} m="plasticoBrilho" c="#ffd23f" p={[0, y, 0.15 + (0.44 - y) * 0.4]} s={[0.05, 0.05, 0.025]} tr={1} w={0.4} r={[-0.4, 0, i]} />)}<K g={caixaG([0.13, 0.12, 0.012], 0.004, 1)} m="brim" c="#7fb0ff" p={[0.12, 0.17, 0.2]} r={[-0.4, 0.42, 0.12]} tr={1} w={0.4} /></>,
  // moldura de contas e duas perninhas torneadas
  espelho: () => <>{[-1, 1].map((k) => <React.Fragment key={k}><Barra a={[k * 0.13, 0.36, 0.01]} b={[k * 0.16, 0.08, 0.04]} r={0.04} m="madeira" c="#c98a3a" tr={3} /><K g={GEO.sphL} m="latao" c="#ffd98a" p={[k * 0.148, 0.19, 0.025]} s={[0.11, 0.055, 0.11]} tr={0} /></React.Fragment>)}<Q geo={conta("moldura", () => roda(22, (q) => V(Math.sin(q) * 0.375, 0.82 + Math.cos(q) * 0.512, 0.062)).map((p, i) => ({ p, s: i % 5 ? 0.044 : 0.066, c: i % 5 ? "#e0a24a" : "#ffd98a" })))} m={mat("latao", "#ffc94a", { gasto: 0.3 })} tr={0} /></>,
  // pregador de roupa na beirada
  meia: () => <group position={[0.12, 0.86, -0.02]} rotation={[0, 0.2, -0.16]}>{[-1, 1].map((k) => <K key={k} g={caixaG([0.06, 0.25, 0.034], 0.012)} m="madeira" c="#d9a05a" p={[0, 0.02, k * 0.024]} r={[k * 0.09, 0, 0]} tr={2} w={0.6} />)}<K g={GEO.torF} m="inox" c="#dfe6f2" p={[0, 0.03, 0]} r={[0, 0, PI / 2]} s={[0.075, 0.075, 0.5]} tr={1} w={0.4} /></group>,
  // folhas e um bilhete rodando
  vento: ({ a }) => <>{Array.from({ length: 6 }, (_, i) => { const q = a * 1.6 + i * 1.05, y = 0.22 + 0.15 * i, R = 0.3 + 0.075 * i; return <K key={i} g={GEO.mecha} m="folha" c={["#ff9f43", "#8fd06a", "#e2703f"][i % 3]} p={[Math.sin(q) * R, y + 0.05 * Math.sin(q * 2), Math.cos(q) * R * 0.95]} r={[q, q * 0.7, 1.1]} s={[0.075, 0.15, 0.014]} tr={2} w={0.5} />; })}</>,
  onda: ({ a }) => <Pato p={[-0.2, 0.79 + 0.015 * Math.sin(a * 2), 0.06]} r={[0.05, 2.7, 0.18 + 0.08 * Math.sin(a * 2)]} s={0.21} />,
  // fita de não escorregar, uma descolando
  escada: () => <>{[0, 1, 2, 3].map((i) => <K key={i} g={caixaG([0.62, 0.012, 0.05], 0.004, 1)} m="borracha" c={i % 2 ? "#ffc42e" : "#3a3158"} p={[i === 1 ? 0.02 : 0, 0.247 + i * 0.2, 0.385 - i * 0.2]} r={[i === 1 ? 0.1 : 0, i === 1 ? 0.05 : 0, 0]} tr={0} />)}</>,
  // risquinhos das horas, martelo e chave de corda
  despertador: ({ a }) => <><Q geo={conta("horas", () => roda(12, (q) => V(Math.sin(q) * 0.285, 0.58 + Math.cos(q) * 0.285, 0.194)).map((p, i) => ({ p, d: V(p.x, p.y - 0.58, 0), s: (i % 3 ? [0.014, 0.034, 0.01] : [0.022, 0.056, 0.012]) as V3, c: "#3a2a50" })))} m={LINHA()} tr={0} /><group position={[0, 0.97, 0]} rotation={[0, 0, 0.5 * Math.sin(a * 13)]}><Barra a={[0, 0, 0]} b={[0, 0.17, 0]} r={0.016} m="inox" c="#dfe6f2" tr={2} /><K g={GEO.sphL} m="inox" c="#dfe6f2" p={[0, 0.19, 0]} s={[0.1, 0.07, 0.07]} tr={2} w={0.6} /></group></> };
/** quem balança o corpo inteiro (`Medinho`) leva a coisinha junto */
const GIRO: Partial<Record<Tipo, (a: number, w: number) => number>> = { dente: (_, w) => 0.12 * w, geladeira: (a) => 0.025 * Math.sin(a * 11), onda: (_, w) => 0.06 * w, despertador: (a) => 0.05 * Math.sin(a * 13) };
export const Coisa2: React.FC<{ k: Tipo; a: number; w: number }> = ({ k, a, w }) => { const C = COISA[k]; return C ? <group rotation={[0, 0, GIRO[k]?.(a, w) ?? 0]}><C a={a} w={w} /></group> : null; };
