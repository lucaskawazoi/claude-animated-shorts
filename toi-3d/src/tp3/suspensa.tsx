// A cidade do TOPETE oitenta anos sem ninguém pisar: as ruas viraram prado, e tudo anda por cima. Monta em volta da cidade fixa (`src/cidade`, só leitura): tira rua, carro e gente do chão; põe tapete verde, flor, ponte de tábua, varal e cabo entre os telhados.
import React from "react";
import * as THREE from "three";
import { Agua } from "../cidade/Cidade";
import { caixas, teto, telhados } from "../cidade/alturas";
import { LUGARES } from "../cidade/lugares/indice";
import { RIO, RUAS } from "../cidade/mapa";
import { Fixo, Plantacao, obra } from "../cidade/malhas";
import { LuzDeRua } from "../cidade/noite";
import { M, Obra, rnd } from "../cidade/obra";
import { ARV, LOTES, bairro, copaG } from "../cidade/quarteirao";
import { alto, chao, mato, pico, pinheiros, pinhoG } from "../cidade/terreno";
import { V3 } from "../v4/num";
import { toonM } from "../v4/malha";
import { Mato, campoT } from "./prado";

export type Ponte = { a: V3; b: V3; l: number; s: number };
const VP = ["#2f7d4f", "#3a8a4c", "#256b52", "#4c9a50", "#1f5f4c"], VC = ["#4fae52", "#62bd4e", "#3f9c5a", "#7cc24e", "#58b06a", "#e58fa6"];
type Laje = { p: V3; larg: number; prof: number; ry: number };
let PO: Ponte[] | null = null;
/** beira da laje `q` olhando para `alvo`: ponto na borda, 0,3 m para dentro, e quanto de laje há ali */
const beira = (q: Laje, x: number, z: number): V3 => { const c = Math.cos(q.ry), s = Math.sin(q.ry), a = x - q.p[0], b = z - q.p[2], u = a * c - b * s, w = a * s + b * c, hx = q.larg / 2 - 0.1, hz = q.prof / 2 - 0.1, k = Math.min(hx / Math.max(1e-3, Math.abs(u)), hz / Math.max(1e-3, Math.abs(w))), lu = Math.max(-hx, Math.min(hx, u * k)), lw = Math.max(-hz, Math.min(hz, w * k)); return [q.p[0] + lu * c + lw * s, q.p[1], q.p[2] - lu * s + lw * c]; };
/** todas as pontes da cidade: cada telhado liga com os vizinhos a menos de 24 m, se o degrau couber e nada estiver no caminho */
export const pontes = (): Ponte[] => (PO ??= (() => { const L = telhados(0, 0, 420) as Laje[], O: Ponte[] = [], tem = new Set<string>();
  L.forEach((q, i) => { const V = L.map((r, j) => ({ j, r, d: Math.hypot(r.p[0] - q.p[0], r.p[2] - q.p[2]) })).filter((v) => v.j !== i && v.d < 46).sort((a, b) => a.d - b.d); let n = 0;
    for (const { j, r } of V) { if (n >= 3) break; const ch = i < j ? `${i}-${j}` : `${j}-${i}`; if (tem.has(ch)) { n++; continue; } const a = beira(q, r.p[0], r.p[2]), b = beira(r, a[0], a[2]), a2 = beira(q, b[0], b[2]), L2 = Math.hypot(a2[0] - b[0], a2[2] - b[2]), dy = Math.abs(a2[1] - b[1]); if (L2 < 1.2 || L2 > 24 || dy > L2 * 0.42) continue;
      let livre = true; for (let u = 0.12; u < 0.9 && livre; u += 0.13) { const x = a2[0] + (b[0] - a2[0]) * u, z = a2[2] + (b[2] - a2[2]) * u, y = a2[1] + (b[1] - a2[1]) * u; if (teto(x, z) > y - 0.5) livre = false; } if (!livre) continue; tem.add(ch); n++; O.push({ a: a2, b, l: 1.1 + 0.5 * rnd(i * 7 + j), s: i * 31 + j }); } });
  return O; })());
/** ponto da ponte: `u` ao longo, `v` de lado (−1..1); a tábua cede no meio */
export const naPonte = (q: Ponte, u: number, v = 0): V3 => { const L = Math.hypot(q.b[0] - q.a[0], q.b[2] - q.a[2]) || 1, dx = (q.b[0] - q.a[0]) / L, dz = (q.b[2] - q.a[2]) / L; return [q.a[0] + (q.b[0] - q.a[0]) * u - dz * v * q.l * 0.5, q.a[1] + (q.b[1] - q.a[1]) * u - 0.035 * L * 4 * u * (1 - u) + 0.05, q.a[2] + (q.b[2] - q.a[2]) * u + dx * v * q.l * 0.5]; };
const TA = ["#c98d56", "#b97a45", "#d9a066", "#a96c3c", "#c2a184"], FITA = ["#e8453b", "#2f7df0", "#ffc42e", "#38c06a", "#ff7fc0", "#f7f5ff"];
/** uma ponte: tábuas de restos (porta, prateleira, placa), corda dos dois lados, um remendo colorido de vez em quando */
export const fazPonte = (o: Obra, q: Ponte) => { const L = Math.hypot(q.b[0] - q.a[0], q.b[1] - q.a[1], q.b[2] - q.a[2]), n = Math.max(3, Math.round(L / 0.36)), ry = -Math.atan2(q.b[2] - q.a[2], q.b[0] - q.a[0]);
  for (let i = 0; i < n; i++) { const r = rnd(q.s + i * 3.3), p = naPonte(q, (i + 0.5) / n), p2 = naPonte(q, Math.min(1, (i + 0.6) / n)), inc = Math.atan2(p2[1] - p[1], Math.hypot(p2[0] - p[0], p2[2] - p[2])); o.em(p, ry + 0.06 * (r - 0.5), () => o.cx([0, 0, 0.12 * (rnd(q.s + i) - 0.5)], [(L / n) * 0.86, 0.07, q.l * (0.94 + 0.2 * rnd(q.s * 3 + i))], r > 0.93 ? FITA[Math.floor(r * 911) % 6] : TA[Math.floor(r * 997) % 5], { m: M.madeira, ol: 0.014, r: [0.05 * (rnd(i * 5) - 0.5), 0, inc] })); }
  const k = Math.max(2, Math.round(L / 1.5)); for (const v of [-1, 1]) for (let i = 0; i < k; i++) { const a = naPonte(q, i / k, v), b = naPonte(q, (i + 1) / k, v), h = (u: number) => 0.92 - 0.1 * Math.sin(u * Math.PI), a1: V3 = [a[0], a[1] + h(i / k), a[2]], b1: V3 = [b[0], b[1] + h((i + 1) / k), b[2]], m: V3 = [(a1[0] + b1[0]) / 2, (a1[1] + b1[1]) / 2 - 0.09, (a1[2] + b1[2]) / 2]; o.barra(a1, m, 0.026, "#e6c17c", { ol: 0.01 }, 5); o.barra(m, b1, 0.026, "#e6c17c", { ol: 0.01 }, 5); o.barra(a, a1, 0.02, "#d1a763", { ol: 0.008, perto: true }, 5); if (i === k - 1) o.barra(b, b1, 0.02, "#d1a763", { ol: 0.008, perto: true }, 5); }
  if (rnd(q.s * 1.9) > 0.55) for (let i = 1; i < k * 2; i++) { const u = i / (k * 2), p = naPonte(q, u, 1), t = 0.16; o.quad([p[0] - t, p[1] + 0.82, p[2]], [p[0] + t, p[1] + 0.82, p[2]], [p[0] + 0.01, p[1] + 0.5, p[2]], [p[0] - 0.01, p[1] + 0.5, p[2]], FITA[(i + Math.floor(q.s)) % 6], { ol: 0 }); } };
/** a rua que ninguém usa: hera subindo do chão pelas paredes até o primeiro andar, e o que caiu e ficou */
const abandono = (o: Obra) => { for (const l of LOTES) o.em([l.x, 0, l.z], l.ry, () => { const D = Math.min(l.d, 9) / 2; for (let i = 0; i < 9; i++) { const r = rnd(l.s * 7 + i), x = (rnd(l.s * 3 + i * 1.3) - 0.5) * (l.w + 1), h = 0.6 + 2.2 * r; o.esf([x, h * 0.45, D + 0.15 + 0.5 * rnd(i + l.s)], [1.0 + r, h, 0.7 + 0.5 * r], ["#4fae52", "#3f9c5a", "#62bd4e"][i % 3], { m: M.folha, ol: 0.03 }); if (r > 0.5) o.esf([x + 0.3, h * 0.8, D + 0.6], 0.24, ["#ff7fc0", "#ffffff", "#ffd23f"][i % 3], { ol: 0.012, perto: true }); } }); };
/** as ruas em faixas de prado, um dedo acima do chão da cidade */
const Faixas: React.FC = () => { const G = React.useMemo(() => { const g = new THREE.Group(), m = toonM("#ffffff", "soft", campoT()); for (const r of RUAS) { const vert = r.a[0] === r.b[0], L = Math.abs(vert ? r.b[1] - r.a[1] : r.b[0] - r.a[0]) + r.w, w = r.w + 7, q = new THREE.PlaneGeometry(vert ? w : L, vert ? L : w); q.rotateX(-Math.PI / 2); const u = q.attributes.uv, X = vert ? w : L, Z = vert ? L : w; for (let i = 0; i < u.count; i++) u.setXY(i, (u.getX(i) * X) / 24, (u.getY(i) * Z) / 24); const k = new THREE.Mesh(q, m); k.position.set((r.a[0] + r.b[0]) / 2, 0.1 + 0.004 * (vert ? 1 : 0), (r.a[1] + r.b[1]) / 2); k.receiveShadow = true; g.add(k); } return g; }, []); return <primitive object={G} dispose={null} />; };
/** onde o mato nasce: em todo chão da cidade que não é prédio, água nem encosta. Guarda por quadradinho de 0,5 m */
const CX = new Map<number, ReturnType<typeof caixas>>(), nasc = (x: number, z: number): number | null => { if (Math.abs(x) < RIO + 3) return null; const k = Math.floor(x / 12) * 4096 + Math.floor(z / 12); let L = CX.get(k); if (!L) { const cx = (Math.floor(x / 12) + 0.5) * 12, cz = (Math.floor(z / 12) + 0.5) * 12; L = caixas().filter((c) => c.p[1] - c.s[1] / 2 < 1.5 && Math.hypot(c.p[0] - cx, c.p[2] - cz) < 9 + Math.hypot(c.s[0], c.s[2]) / 2); CX.set(k, L); }
  for (const c of L) { const a = x - c.p[0], b = z - c.p[2], q = Math.cos(c.ry), w = Math.sin(c.ry); if (Math.abs(a * q - b * w) < c.s[0] / 2 + 0.15 && Math.abs(a * w + b * q) < c.s[2] / 2 + 0.15) return null; } const y = alto(x, z); return y < -0.4 || y > 9 ? null : y + 0.08; };
export { nasc as chaoDoMato };
/** normal de comprimento zero vira NaN na luz, e o brilho espalha o NaN num bloco preto do tamanho da tela (visto do alto, no lago): aponta para cima */
const sas = new Set<string>(), sara = (nome: string, f: (o: Obra) => void) => { if (sas.has(nome)) return; sas.add(nome); obra(nome, f).G.traverse((m) => { const N = (m as THREE.Mesh).geometry?.attributes.normal; if (!N) return; for (let i = 0; i < N.count; i++) if (Math.hypot(N.getX(i), N.getY(i), N.getZ(i)) < 1e-3) N.setXYZ(i, 0, 1, 0); }); };
export type SuspensaP = { cam: V3; t: number; hora: number; noite?: number; /** lugares fixos que a cena traz por conta própria */ sem?: string[]; semPontes?: boolean; /** centro do mato cheio (padrão: embaixo da câmera) e quem o empurra */ mato?: { em?: [number, number]; perto?: number; longe?: number; abre?: [number, number, number, number]; onda?: [number, number, number, number]; rastro?: [number, number, number, number][]; clareira?: V3[] } | null };
export const Suspensa: React.FC<SuspensaP> = ({ cam, t, noite = 0, sem = [], semPontes, mato: mt }) => (<>{mt === null ? null : <Mato em={mt?.em ?? [cam[0], cam[2]]} t={t} chao={nasc} {...mt} />}<Fixo nome="chao" f={(o: Obra) => { chao(o); pico(o); }} cam={cam} lado={160} /><Agua /><Fixo nome="bairro" f={bairro} cam={cam} /><Faixas />
  <Plantacao nome="pinheiros" pes={pinheiros} g={pinhoG} cor={(r) => VP[Math.floor(r * 4.99)]} cam={cam} longe={620} /><Plantacao nome="mato" pes={mato} g={copaG} cor={(r) => VC[Math.floor(r * 5.15)]} cam={cam} longe={260} canteiro={80} /><Plantacao nome="copas" pes={() => ARV} g={copaG} cor={(r) => VC[Math.floor(r * 5.4)]} cam={cam} />
  <Fixo nome="tp3-abandono" f={abandono} cam={cam} />{semPontes ? null : <Fixo nome="tp3-pontes" f={(o: Obra) => pontes().forEach((q) => fazPonte(o, q))} cam={cam} />}<LuzDeRua cam={cam} noite={noite} />
  {LUGARES.filter((l) => !sem.includes(l.nome)).map((l) => (l.fixo ? (sara(`l-${l.nome}`, l.fixo), <Fixo key={l.nome} nome={`l-${l.nome}`} f={l.fixo} cam={cam} />) : null))}</>);
