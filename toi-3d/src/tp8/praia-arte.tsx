// ROUPA DE PISCINA (arte 2): camisa de lycra de malha fina com a faixa costurada, selo bordado de cada um, gola e punho canelados, bermuda de tactel até o joelho e perna de fora.
// `praia2` devolve a roupa que `praia` (roupas.tsx) já usa por ficha; `bermuda2` só a parte de baixo, para quem está de moletom.
import React from "react";
import * as THREE from "three";
import type { G } from "../paint";
import { PI, rnd } from "../v4/num";
import { GEO, TM, toonM } from "../v4/malha";
import type { Roupa2, SobreP } from "../pecas/roupa/Corpo";
import { Pontos, Ponto, Quadril, Retalho, V2, adensa, caseado, corta, encurta, pano, ponta } from "../pecas/roupa/costura";
import { Corre } from "../pecas/roupa/costurados";
import { linha, mancha, pesponto } from "../pecas/roupa/moletom";
import { jersey } from "../pecas/roupa/tecidos";
import { Pano, gs } from "../pecas/roupa/pano";
import { mat } from "../pecas/materia";

const TAU = PI * 2, tom = (c: string, k: number) => `#${new THREE.Color(c).lerp(new THREE.Color(k > 0 ? "#ffffff" : "#1a1030"), Math.abs(k)).getHexString()}`;
const ESC = "26,16,48";
// tronco: x −1..1 = a volta (0 = frente, ±1 = costas), y 0,5 = barra, −0,375 = pescoço
const CAMISA = (c: string, f: string, sem: number) => (rel: boolean) => (g: G) => { g.fillStyle = rel ? "#8c8c8c" : c; g.fillRect(-1, -0.5, 2, 1); if (!rel) { mancha(g, 0, -0.42, 0.7, "255,255,255", 0.16); for (const x of [-1, 1]) mancha(g, x, -0.4, 0.6, "255,255,255", 0.2); }
  // a faixa do peito, com vivo branco dos dois lados
  if (!rel) { g.fillStyle = f; g.fillRect(-1, -0.08, 2, 0.16); g.fillStyle = "#fffaf2"; g.fillRect(-1, -0.098, 2, 0.02); g.fillRect(-1, 0.078, 2, 0.02); } else { g.fillStyle = "#b4b4b4"; g.fillRect(-1, -0.1, 2, 0.2); }
  jersey(g, 2, 1, 0.0128, 0.0145, "255,255,255", ESC, rel, 0.85); for (const y of [-0.108, 0.108]) pesponto(g, [[-1, y], [1, y]], rel, 0.0048, tom(c, 0.45));
  // recortes do lado e costura chata em curva
  for (const s of [-1, 1]) { const r: [number, number][] = [[s * 0.4, -0.5], [s * 0.43, -0.2], [s * 0.4, 0.1], [s * 0.37, 0.5]]; linha(g, r, rel ? "#1c1c1c" : `rgba(${ESC},0.3)`, 0.007); pesponto(g, r.map(([x, y]) => [x + s * 0.014, y]), rel, 0.0045, tom(c, 0.4)); }
  if (!rel) { for (const s of [-1, 1]) mancha(g, s * 0.47, -0.2, 0.16, ESC, 0.14); for (let i = 0; i < 22; i++) { const x = 1.9 * (rnd(i * 3 + sem) - 0.5), y = 0.1 + 0.36 * rnd(i * 7 + sem); mancha(g, x, y, 0.012 + 0.03 * rnd(i * 5 + sem), ESC, 0.17); } }
  for (const y of [0.45, 0.466]) pesponto(g, [[-1, y], [1, y]], rel, 0.0045, tom(c, 0.4)); };
const MANGA = (c: string, f: string) => (rel: boolean) => (g: G) => { g.fillStyle = rel ? "#8c8c8c" : c; g.fillRect(-0.5, -0.5, 1, 1); jersey(g, 1, 1, 0.026, 0.046, "255,255,255", ESC, rel, 0.85); if (!rel) { g.fillStyle = f; g.fillRect(-0.5, -0.5, 1, 0.19); g.fillStyle = "#fffaf2"; g.fillRect(-0.5, -0.315, 1, 0.022); } for (let k = 0; k < 52; k++) linha(g, [[k / 52 - 0.5, -0.5], [k / 52 - 0.5, -0.34]], rel ? "#262626" : `rgba(${ESC},0.15)`, 0.008); pesponto(g, [[-0.5, -0.27], [0.5, -0.27]], rel, 0.012, tom(c, 0.4)); };
// bermuda: y 0,5 = cintura, −0,5 = boca (joelho); lado de fora em x = ±0,25
const BERMUDA = (c: string, i: number) => (rel: boolean) => (g: G) => { const s = i ? 1 : -1; g.fillStyle = rel ? "#909090" : c; g.fillRect(-0.5, -0.5, 1, 1); for (let k = 0; k < 150; k++) linha(g, [[k / 150 - 0.5, -0.5], [k / 150 - 0.49, 0.5]], rel ? "rgba(255,255,255,0.3)" : "rgba(255,255,255,0.07)", 0.003); if (!rel) { mancha(g, -s * 0.25, 0.15, 0.4, ESC, 0.15); mancha(g, s * 0.1, -0.1, 0.4, "255,255,255", 0.12); }
  // as duas ondas brancas, agora de fita costurada
  for (const y of [-0.2, -0.3]) { const o: [number, number][] = Array.from({ length: 61 }, (_, k) => [k / 60 - 0.5, y + 0.03 * Math.sin((k / 60) * TAU * 6)]); linha(g, o, rel ? "#f2f2f2" : "#fffaf2", 0.04); if (!rel) linha(g, o.map(([x, q]) => [x, q + 0.013]), `rgba(${ESC},0.12)`, 0.008); }
  // bolso do lado, vivo claro e barra
  linha(g, [[s * 0.25 - 0.07, 0.42], [s * 0.25 + 0.05, 0.1]], rel ? "#101010" : `rgba(${ESC},0.45)`, 0.012); pesponto(g, [[s * 0.25 - 0.045, 0.42], [s * 0.25 + 0.075, 0.1]], rel, 0.01, tom(c, 0.45)); linha(g, [[s * 0.25, -0.5], [s * 0.25, 0.08]], rel ? "#2a2a2a" : `rgba(${ESC},0.25)`, 0.01); for (const y of [-0.42, -0.445]) pesponto(g, [[-0.5, y], [0.5, y]], rel, 0.011, tom(c, 0.45)); };

/** calção de tactel até o joelho, perna de fora com o joelho desenhado, e a sombra dentro da boca do pano */
const Pernas: React.FC<SobreP & { fim: number }> = ({ pernas, d, j, fim }) => <>{([0, 1] as const).map((i) => { const P = pernas[i], A = encurta(P, j, d, i, fim, (u) => d.lR * (1.3 + 0.34 * u), 0.3); return <Canela key={i} A={A} d={d} po={ponta(P)} />; })}</>;
const Canela: React.FC<{ A: THREE.Vector3[]; d: SobreP["d"]; po: { p: THREE.Vector3; q: THREE.Quaternion } }> = ({ A, d, po }) => { const pele = React.useMemo(() => new Pano(20, 28, 0, 1, [false, false]), []), rk = d.lR * 0.9; pele.eixo(corta(A, 0, 1, 20), new THREE.Vector3(0, 0, 1)).pele((u) => { const r = rk * (1.03 - 0.16 * u + 0.07 * gs(u - 0.42, 0.16)); return [r, r]; }, (_i, _j, u, an) => (0.008 * gs(u - 0.12, 0.09) - 0.006 * gs(u - 0.24, 0.04)) * Math.max(0, Math.cos(an))); return <><TM geo={pele.g} c={d.skin} mk="skin" /><group position={po.p} quaternion={po.q}><mesh geometry={GEO.cyl} material={toonM(tom(d.legs, -0.62))} position={[0, -0.02, 0]} scale={[d.lR * 3.05, 0.004, d.lR * 3.05]} /></group></>; };

const berm = (c: string) => (i: number) => pano(`tp8-berm-${c}-${i}`, 1, 1, 520, BERMUDA(c, i), "algodao", 0.0014, { uv: [0.6, 0.3], m: 0.07, r: [0.55, 0.78] }, 0.2);
export const bermuda2 = (short: string, base: Roupa2 | undefined, dePerna: Roupa2["dePerna"]): Roupa2 => { const S = base?.Sobre; return { ...base, dePerna, perna: berm(short), folga: [base?.folga?.[0] ?? 1.12, 1.1], Sobre: (s) => <><Quadril j={s.j} d={s.d} c={short} mat={mat("algodao", short, { uv: [0.9, 0.3], m: 0.08, gasto: 0 })} y={0} /><Pernas {...s} fim={0.62} />{S ? <S {...s} /> : null}</> }; };

// o selo de cada um, bordado no peito: raio, pato, sol, peixe, estrela, gota
const roda = (n: number, a0: number, r: (i: number) => number): V2[] => Array.from({ length: n }, (_, i): V2 => { const a = a0 + (i / n) * TAU; return [r(i) * Math.cos(a), r(i) * Math.sin(a)]; });
const SELOS: V2[][] = [[[0.012, 0.062], [-0.036, -0.004], [-0.007, -0.002], [-0.016, -0.062], [0.036, 0.012], [0.008, 0.01]], [[-0.05, 0.008], [-0.028, -0.036], [0.026, -0.036], [0.042, -0.006], [0.036, 0.018], [0.058, 0.026], [0.036, 0.034], [0.024, 0.054], [0.002, 0.05], [-0.002, 0.018]], roda(16, 0, (i) => (i % 2 ? 0.034 : 0.056)), [[-0.056, 0.03], [-0.032, 0.006], [0, 0.03], [0.034, 0.024], [0.056, 0], [0.034, -0.024], [0, -0.03], [-0.032, -0.006], [-0.056, -0.03], [-0.046, 0]], roda(10, PI / 2, (i) => (i % 2 ? 0.025 : 0.058)), [[0, 0.06], [0.03, 0.004], [0.034, -0.024], [0.018, -0.046], [-0.018, -0.046], [-0.034, -0.024], [-0.03, 0.004]]];
const SELOC = ["#ffd23f", "#ffd23f", "#ff9f43", "#5fc7f0", "#fff3dc", "#8fdcff"], EM: V2 = [0.085, 0.75];
const Selo: React.FC<{ q: Pano; d: SobreP["d"]; n: number }> = ({ q, d, n }) => { const med: V2 = [(TAU * 0.4736 * d.girth * (0.5 + 0.5 * d.depth)) / 0.94, 1.06 * d.torso], C = React.useMemo(() => adensa(SELOS[n], 0.009), [n]), c = SELOC[n], pts = React.useMemo(() => caseado(C, EM, med, 0, 0.013, 0.011), [C]); return <><Retalho q={q} C={C} em={EM} med={med} alto={() => 0.009} c={c} mat={mat("moletom", c, { uv: [0.12, 0.12], m: 0.05, gasto: 0 })} ol={0.22} /><Pontos q={q} pts={pts} c={tom(c, -0.4)} w={0.005} off={0.008} /></>; };
const golaU = (x: number) => 0.945 - 0.035 * Math.max(0, Math.cos(x * TAU));
const VOLTA = Array.from({ length: 13 }, (_, i): [number, number] => [i / 12 - 0.5, golaU(i / 12 - 0.5)]), CANELADO = Array.from({ length: 70 }, (_, i): Ponto => [i / 70 - 0.5, golaU(i / 70 - 0.5), PI / 2, 0.026]);
const GolaR: React.FC<{ q: Pano; c: string }> = ({ q, c }) => <><Corre q={q} c={c} off={0.014} r={0.021} chata={0.62} m="malha" ol={0.4} pts={VOLTA} /><Pontos q={q} pts={CANELADO} c={tom(c, -0.24)} w={0.004} off={0.0255} /></>;

const feitas = new Map<string, Roupa2>();
export const praia2 = (k: string, cam: string, faixa: string, short: string, deBlusa: Roupa2["deBlusa"], dePerna: Roupa2["dePerna"]): Roupa2 => { const ja = feitas.get(k); if (ja) return ja; const n = k === "eu" ? 0 : k === "lia" ? 1 : 2 + (Math.abs([...k].reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 7)) % 4), fio = { r: [0.5, 0.72] as V2, vz: [0.1, 0.4] as V2, m: 0.07 };
  const r: Roupa2 = { ...bermuda2(short, { blusa: () => pano(`tp8-lycra-${k}`, 2, 1, 1000, CAMISA(cam, faixa, n * 9), "algodao", 0.0026, { uv: [1.15, 0.45], ...fio }, 0.3), manga: () => pano(`tp8-lycram-${k}`, 1, 1, 420, MANGA(cam, faixa), "algodao", 0.0026, { uv: [0.55, 0.2], ...fio }, 0.3), ribs: [0, 0], dobra: [0.72, 0.6, 0.9], g: 0.45, folga: [1.12, 1.1], semCordao: true, Gola: () => null, Sobre: (s) => <><GolaR q={s.tronco} c={faixa === "#ffffff" ? tom(cam, -0.18) : faixa} /><Selo q={s.tronco} d={s.d} n={n} /></> }, dePerna), deBlusa }; feitas.set(k, r); return r; };
