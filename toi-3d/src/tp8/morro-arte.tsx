// TP8 · O MORRO DE DIA na ARTE 2 (8.26, 6.18 e a montanha da avenida, 9): mata fechada, copa por copa, a ponta laranja que cai para o lado e as casinhas da barra.
// Mesma silhueta e mesmas medidas do `MorroDia` velho: é o gigante de costas, e ninguém sabe ainda. A frente é +z.
import React from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { V3, mix, rnd, sm } from "../v4/num";
import { Caixa, Cano, Chapa, Copias, P, Torno, geo } from "../pecas/formas";

type Lote = [V3, V3, V3, string][];
const VERDES = ["#4f9a56", "#63ad58", "#3f8a58", "#86bd5c", "#569f58", "#74b35c", "#48915f"], OUTONO = ["#e8983a", "#d9742c", "#f0b04a", "#c96424", "#e2862f"];
const LOMBO: [V3, V3, boolean][] = [[[0, 0, 0], [34, 23, 24], false], [[-8, 1, 2], [17, 16, 16], false], [[8.5, 0.5, 2], [17, 15, 16], false], [[1.2, 10.2, -1], [13.5, 11.5, 12], true]];
const CASAS: V3[] = [[-9, 7.6, 9.2], [-3.5, 8.3, 10.4], [9.5, 6.9, 9.4]];
const FOLHA = { m: 1.1, cf: 0.9, nf: 1.3, r: [0.7, 0.95] as [number, number], vz: [0, 1] as [number, number] };

/** copa: gomos amarrotados, cada faceta uma folhagem virada para um lado; ≈ 2 de largura */
const GOMOS = [[0, 0.1, 0, 0.74], [0.5, -0.12, 0.22, 0.5], [-0.48, -0.08, 0.16, 0.52], [0.08, 0.5, 0.1, 0.5], [-0.12, -0.05, 0.52, 0.48], [0.3, 0.3, -0.35, 0.44]] as const;
export const copaG = (k: number) => geo(`tp8-copa${k}`, () => mergeGeometries(GOMOS.map(([x, y, z, r], n) => {
  const g = new THREE.IcosahedronGeometry(r * (0.88 + 0.24 * rnd(k * 7 + n)), n ? 2 : 3), a = g.attributes.position;
  for (let i = 0; i < a.count; i++) { const X = a.getX(i), Y = a.getY(i), Z = a.getZ(i), q = 0.86 + 0.32 * rnd(Math.round(X * 997) * 1.3 + Math.round(Y * 997) * 2.7 + Math.round(Z * 997) * 5.1 + k); a.setXYZ(i, X * q + x, Y * q * 0.92 + y, Z * q + z); }
  g.computeVertexNormals(); return g; })));
const pinhoG = () => geo("tp8-pinho", () => mergeGeometries([0, 1, 2, 3].map((n) => {
  const g = new THREE.ConeGeometry(0.74 - 0.15 * n, 0.95, 11, 2, true).toNonIndexed(), a = g.attributes.position;
  for (let i = 0; i < a.count; i++) { const q = 0.84 + 0.34 * rnd(Math.round(a.getX(i) * 997) * 1.7 + Math.round(a.getZ(i) * 997) * 3.1 + n); a.setXYZ(i, a.getX(i) * q, a.getY(i) + 0.5 * n - (q - 1) * 0.3, a.getZ(i) * q); }
  g.computeVertexNormals(); return g; })));

/** fora dos outros lombos; e, se há casa, longe da porta dela */
const fora = (v: V3, menos: number, casas: boolean) => LOMBO.every(([c, d], k) => k === menos || ((v[0] - c[0]) / d[0]) ** 2 + ((v[1] - c[1]) / d[1]) ** 2 + ((v[2] - c[2]) / d[2]) ** 2 > 0.243) && (!casas || CASAS.every((q) => Math.hypot(v[0] - q[0], v[1] - q[1] - 0.6, (v[2] - q[2]) * 0.5) > 1.75));
type M = { copas: Lote[]; pinhos: Lote; ponta: Lote[] };
const MT: Partial<Record<"com" | "sem", M>> = {};
const mata = (casas: boolean): M => {
  const copas: Lote[] = [[], [], []], pinhos: Lote = [], ponta: Lote[] = [[], [], []];
  LOMBO.forEach(([c, d, topo], k) => { const N = [330, 170, 170, 150][k]; for (let i = 0; i < N; i++) {
    const y = -0.02 + (i + 0.5) / N, a = i * 2.39996 + k, rr = Math.sqrt(Math.max(0, 1 - y * y)), v: V3 = [c[0] + 0.5 * d[0] * rr * Math.cos(a), c[1] + 0.5 * d[1] * y, c[2] + 0.5 * d[2] * rr * Math.sin(a)];
    if (Math.sin(a) < -0.35 || !fora(v, k, casas)) continue;
    const n = k * 400 + i, e = (topo ? 1.05 : 0.98) * (0.72 + 0.72 * rnd(n * 11) ** 1.4);
    if (!topo && rnd(n * 17) > 0.9) pinhos.push([[v[0], v[1] + 0.3, v[2]], [0, n, 0], [e * 1.1, e * 1.35, e * 1.1], ["#2f7a58", "#38855a", "#2a6d55"][n % 3]]);
    else copas[n % 3].push([[v[0], v[1] + 0.12 * e, v[2]], [0.3 * (rnd(n) - 0.5), n * 1.7, 0], [e * (0.95 + 0.3 * rnd(n * 5)), e * (0.85 + 0.4 * rnd(n * 7)), e], (topo ? OUTONO : VERDES)[Math.floor(rnd(n * 3.3) * (topo ? 5 : 7))]]); } });
  // a ponta: copas miúdas dentro do desenho de uma mecha, grossa embaixo e fina em cima, que cai para o lado
  for (let i = 0; i < 74; i++) { const u = (i + 0.5) / 74, a = i * 2.39996, L = 1.95 * (1 - u) ** 0.62 * (0.55 + 0.45 * sm(0, 0.12, u)), e = mix(0.95, 0.42, u) * (0.8 + 0.4 * rnd(i * 7)); if (Math.sin(a) < -0.5) continue; ponta[i % 3].push([[L * 0.92 * Math.cos(a) + 1.5 * u ** 2.2, -0.9 + 6.2 * u, L * 0.7 * Math.sin(a)], [0, i, 0.2 * (rnd(i) - 0.5)], [e, e * 1.1, e], OUTONO[i % 5]]); }
  return { copas, pinhos, ponta }; };
const daVez = (casas: boolean) => (MT[casas ? "com" : "sem"] ??= mata(casas));

const Mata = React.memo(({ casas }: { casas: boolean }) => { const q = daVez(casas); return <>
  {LOMBO.map(([c, d, topo], i) => <P key={i} geo={geo("tp8-lombo", () => new THREE.SphereGeometry(0.5, 40, 26))} p={c} s={[d[0] * 0.985, d[1] * 0.985, d[2] * 0.985]} m="folha" c={topo ? "#a85a26" : "#35704a"} o={FOLHA} />)}
  {q.copas.map((ms, k) => <Copias key={k} geo={copaG(k)} ms={ms} m="folha" o={FOLHA} />)}
  <Copias geo={pinhoG()} ms={q.pinhos} m="folha" o={{ ...FOLHA, lado: THREE.DoubleSide }} /></>; });
const Ponta = React.memo(() => <>{daVez(true).ponta.map((ms, k) => <Copias key={k} geo={copaG(k)} ms={ms} m="folha" o={FOLHA} />)}<Cano pts={[[0, -1.4, 0], [0, 1.2, -0.1], [0.3, 3.4, 0]]} d={0.5} m="casca" c="#8a5a34" /></>);

/** casinha da barra: reboco, telha, porta, janela com luz e chaminé */
const CASA_C = ["#ffe2ad", "#ffc4a8", "#d8f0ff"], OITAO: [number, number][] = [[-0.98, 0], [0.98, 0], [0, 0.86]];
const Casinha = React.memo(({ i }: { i: number }) => <>
  <Caixa s={[1.5, 1.3, 1.2]} p={[0, 0.45, 0]} rd={0.03} m="parede" c={CASA_C[i]} o={{ m: 0.9 }} /><Caixa s={[1.54, 0.3, 1.24]} p={[0, -0.05, 0]} rd={0.02} m="pedra" c="#b8a594" /><Chapa pts={OITAO} e={1.24} p={[0, 1.08, -0.62]} m="parede" c={CASA_C[i]} />
  {[-1, 1].map((k) => <group key={k} position={[k * 0.54, 1.53, 0]} rotation={[0, 0, -k * 0.72]}>{Array.from({ length: 5 }, (_, j) => <Caixa key={j} s={[0.32, 0.05, 1.56 + 0.03 * rnd(j + i * 5)]} p={[k * (-0.56 + 0.28 * j), 0.015 * (4 - j) - 0.03, 0]} r={[0, 0, k * 0.1]} rd={0.02} m="barro" c={["#d9693f", "#c95a36", "#e07a4c"][(j + i) % 3]} />)}</group>)}
  <Caixa s={[0.3, 0.7, 0.3]} p={[0.42, 1.95, -0.2]} rd={0.03} m="tijolo" c="#c46a4a" /><Torno pts={[[0.13, 0], [0.16, 0.12], [0.13, 0.2], [0, 0.2]]} p={[0.42, 2.3, -0.2]} m="barro" c="#a9553a" />
  <Caixa s={[0.36, 0.72, 0.06]} p={[-0.38, 0.2, 0.61]} rd={0.02} m="madeiraPintada" c={["#4a86c4", "#3f9a80", "#d9604e"][i]} /><Caixa s={[0.5, 0.5, 0.05]} p={[0.3, 0.5, 0.605]} rd={0.02} m="madeiraPintada" c="#fff4e2" />
  <mesh position={[0.3, 0.5, 0.634]}><planeGeometry args={[0.38, 0.38]} /><meshBasicMaterial color="#ffd986" /></mesh><Caixa s={[0.03, 0.4, 0.03]} p={[0.3, 0.5, 0.64]} rd={0.008} m="madeiraPintada" c="#fff4e2" /><Caixa s={[0.4, 0.03, 0.03]} p={[0.3, 0.5, 0.64]} rd={0.008} m="madeiraPintada" c="#fff4e2" /></>);

/** `casas={false}`: na avenida o morro é seis vezes maior, e casinha viraria prédio */
export const MorroArte: React.FC<{ p: V3; t: number; s?: number; vento?: number; casas?: boolean }> = ({ p, t, s = 1, vento = 0, casas = true }) => <group position={p} scale={s}><Mata casas={casas} />
  <group position={[1.8, 14.6, -1]} rotation={[0, 0, -0.42 + 0.05 * Math.sin(t * 0.9) + 0.12 * vento]}><Ponta /></group>
  {casas ? CASAS.map((q, i) => <group key={i} position={q} rotation={[0, 0.3 * (i - 1), 0]}><Casinha i={i} /></group>) : null}</group>;

// ---------------- o que se vê da janela dele, de noite (6.18): colinas de mata, pinheiros e os telhados da rua de trás
const MORROS18 = [[7.6, -7.4, -43.6, 22, 10.4], [-7, -8.2, -47, 26, 13], [23, -8.4, -47, 26, 14], [1.5, -8, -52, 40, 15]] as const, NOITE18 = ["#2f7f6e", "#2a6c74", "#37907a", "#275f72", "#3a8a70"];
let L18: { copas: Lote[]; pinhos: Lote } | null = null;
const lote18 = () => { const copas: Lote[] = [[], [], []], pinhos: Lote = []; MORROS18.forEach(([x, y, z, a, b], k) => { const N = k === 3 ? 90 : 120; for (let i = 0; i < N; i++) { const v = 0.25 + 0.75 * ((i + 0.5) / N), q = i * 2.39996 + k, r = Math.sqrt(1 - v * v); if (Math.sin(q) < -0.2) continue; const n = k * 200 + i, e = 1.0 + 0.7 * rnd(n * 11); copas[n % 3].push([[x + 0.5 * a * r * Math.cos(q), y + 0.5 * b * v, z + 4.5 * r * Math.sin(q)], [0, n, 0], [e * 1.2, e, e], NOITE18[Math.floor(5 * rnd(n * 3.3))]]); } });
  for (let i = 0; i < 26; i++) { const x = -10 + 36 * rnd(i * 3 + 1), n = Math.abs(x - 7.5); if (n < 4.4) continue; const h = 1.05 + 0.4 * rnd(i); pinhos.push([[x, -3.4 + 0.1 * Math.min(8, n) - 0.8 * rnd(i * 5), -42.2], [0, i, 0], [h, 1.15 * h, h], i % 3 ? "#245f5c" : "#2f7a66"]); } return { copas, pinhos }; };
export const Fundo18 = React.memo(() => { L18 ??= lote18(); return <>{MORROS18.map(([x, y, z, a, b], i) => <P key={i} geo={geo("tp8-lombo", () => new THREE.SphereGeometry(0.5, 40, 26))} p={[x, y, z]} s={[a, b, 9]} m="folha" c={["#286f62", "#235b66", "#20566a", "#244f72"][i]} o={FOLHA} />)}{L18!.copas.map((ms, k) => <Copias key={k} geo={copaG(k)} ms={ms} m="folha" o={FOLHA} sh={false} />)}<Copias geo={pinhoG()} ms={L18!.pinhos} m="folha" o={{ ...FOLHA, lado: THREE.DoubleSide }} sh={false} />
  {Array.from({ length: 15 }, (_, i) => { const h = 2.6 + 2.6 * rnd(i * 3); return <group key={i} position={[-30 + i * 5.2, -10.6, -25 - 4.5 * (i % 3)]}><Caixa s={[4.3, h + 2.4, 3.4]} p={[0, (h + 2.4) / 2, 0]} rd={0.04} m="parede" c={["#8f93d8", "#9a8cd0", "#7f9ad6", "#a894cc"][i % 4]} o={{ m: 2 }} /><group position={[0, h + 0.8, 0]} scale={2.93}><Casinha i={i % 3} /></group></group>; })}</>; });
