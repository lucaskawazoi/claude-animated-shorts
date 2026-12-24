// TP2 · A TAMPA DO ÔNIBUS: a saída de emergência é de rosca, e a tampa é a mesma do pote (amarela, 36 caneluras, os mesmos anéis em cima, o mesmo amassado do alicate), do tamanho de uma roda.
//   <TampaOnibus p={NO_TETO} gira={rad} />                 por dentro: aro no teto, a tampa virada para baixo e, atrás dela, a rosca que não acaba
//   <TampaOnibus p={EM_CIMA} fora gira={rad} />            por fora: o aro na lataria, a mesma tampa virada para cima; `gira` afunda até abrir o buraco
// Uma volta inteira (2π) desce PASSO_T (0,2 m): três entradas de rosca, então o fio fica parado no aro enquanto a tampa anda, como parafuso de verdade. `desce` sozinho sobrepõe a conta.
// Origem = centro do buraco, no nível do teto (de dentro) ou da lataria (de fora). Raio da tampa: RAIO_T. As mãos pegam em `naTampa(p, gira, ângulo)`.
import React from "react";
import * as THREE from "three";
import { G } from "../paint";
import { PI, V3, sm } from "../v4/num";
import { desenho } from "../v4/malha";
import { Copias, P, Torno, geo, macio, superficie } from "../pecas/formas";
import { mat } from "../pecas/materia";

export const PASSO_T = 0.2, RAIO_T = 0.281;
/** onde ela mora no `Onibus` de `pecas/parque`: centro do corredor, em cima do segundo banco */
export const NO_TETO: V3 = [-0.1, 2.672, -3.27];
const E = 2.1, R0 = 0.198, ALTO = 0.028, FIOS = 3, LONGO = 1.1, ARO = 0.03;
// ---------------- a lata: o mesmo desenho da tampa do pote (`pecas/roupa/Pote.tsx`), em medida de roda ----------------
const sino = (x: number, s: number) => Math.exp(-((x / s) ** 2)), volta = (a: number) => Math.atan2(Math.sin(a), Math.cos(a)), ALIC = 0.62, COLH = -0.95;
const LADO: [number, number][] = [[0.1272, 0.2632], [0.1278, 0.2606], [0.1302, 0.2594], [0.1334, 0.2598], [0.135, 0.2618], [0.1344, 0.2644], [0.1326, 0.266], [0.1322, 0.2682], [0.1322, 0.2702], [0.1322, 0.2725], [0.1322, 0.284], [0.1322, 0.2985], [0.1322, 0.3107], [0.1321, 0.3132], [0.1318, 0.388], [0.1304, 0.3205], [0.1274, 0.3248], [0.123, 0.3272]];
const CIMA: [number, number][] = macio([[0.123, 0.3272], [0.1165, 0.3284], [0.1115, 0.3278], [0.1075, 0.3246], [0.1, 0.3238], [0.072, 0.324], [0.0675, 0.3262], [0.0635, 0.3264], [0.0595, 0.3242], [0.043, 0.3238], [0.0395, 0.3252], [0.036, 0.3246], [0.0325, 0.3222], [0.02, 0.3205], [0, 0.3198]], 0.0025, 2);
const DENTRO: [number, number][] = macio([[0, 0.3165], [0.1, 0.319], [0.104, 0.316], [0.1115, 0.316], [0.115, 0.32], [0.124, 0.3215], [0.1272, 0.314], [0.1272, 0.2632]], 0.0025, 1);
const amassa = (r: number, y: number, a: number): [number, number] => { const fora = sm(0.118, 0.128, r), c = (1 - 0.85 * sino(volta(a - ALIC), 0.1)) * sm(0.2668, 0.2722, y) * (1 - sm(0.3085, 0.385, y)) * (r > 0.125 ? 1 : 0), d = volta(a - ALIC), beira = 1 - sm(0.262, 0.272, y), e = volta(a - COLH); let R = r + c * 0.0026 * (Math.cos(a * 36) - 0.18 * Math.cos(a * 72)), Y = y;
  R -= fora * (0.0088 * sino(d, 0.07) * sino(y - 0.292, 0.024) + 0.0026 * sino(volta(a - 2.3), 0.2) * sino(y - 0.31, 0.02) + 0.0016 * sino(volta(a + 1.7), 0.25) * sino(y - 0.28, 0.03)); R += fora * 0.0022 * (sino(Math.abs(d) - 0.15, 0.05) * sino(y - 0.292, 0.03)) + fora * beira * 0.0042 * sino(e, 0.075); Y += fora * beira * 0.0034 * sino(e, 0.09);
  if (y > 0.3185) for (const [t, q, p, s] of [[0.95, 0.074, 0.0026, 0.017], [-1.4, 0.092, 0.002, 0.014], [2.6, 0.05, 0.0016, 0.012], [ALIC, 0.126, 0.0028, 0.016]]) Y -= p * sino(Math.hypot(r * Math.sin(a) - q * Math.sin(t), r * Math.cos(a) - q * Math.cos(t)), s); return [R, Y]; };
/** torno com a boca em y 0 e o topo em +y, na medida da roda */
const torna = (k: string, L: [number, number][], n: number, f = true) => geo(`tampa-${k}`, () => { const pos: number[] = [], uv: number[] = [], ix: number[] = [], m = L.length; for (let j = 0; j < m; j++) for (let i = 0; i <= n; i++) { const a = ((i % n) / n) * 2 * PI, [r, y] = f ? amassa(L[j][0], L[j][1], a) : L[j]; pos.push(r * E * Math.sin(a), (y - 0.2594) * E, r * E * Math.cos(a)); uv.push(i / n, j / (m - 1)); }
  for (let j = 0; j < m - 1; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + 1, c = a + n + 1, d = c + 1; ix.push(a, b, c, b, d, c); } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals();
  const N = g.attributes.normal; for (let j = 0; j < m; j++) { const a = j * (n + 1), b = a + n, v = new THREE.Vector3(N.getX(a) + N.getX(b), N.getY(a) + N.getY(b), N.getZ(a) + N.getZ(b)).normalize(); N.setXYZ(a, v.x, v.y, v.z); N.setXYZ(b, v.x, v.y, v.z); } return g; });
const TOPO = (0.3284 - 0.2594) * E;
/** a tampa solta, boca em y 0 e topo em +y */
export const TampaGrande: React.FC = () => { const M = mat("metalPintado", "#ffca20", { sob: "#efe0b4", gasto: 0.55, lasca: 0.05, mancha: 0.35, cf: 0.08, nf: 0.12, varia: 0.05, r: [0.24, 0.46], vz: [0.6, 0.12] });
  return (<><P geo={torna("lado", LADO, 288)} m={M} /><P geo={torna("cima", CIMA, 96)} m={M} /><P geo={torna("dentro", DENTRO, 64, false)} m="esmalte" c="#f3ead2" o={{ gasto: 0.3, mancha: 1, sob: "#b9a57c", lado: THREE.DoubleSide }} />
    {/* os dois anéis verdes impressos, iguais aos do pote */}{([[0.0829, 0.0901], [0.0929, 0.0948]] as const).map(([a, b]) => <mesh key={a} geometry={geo(`tampa-anel${a}`, () => { const g = new THREE.RingGeometry(a * E, b * E, 96, 1); g.rotateX(-PI / 2); return g; })} material={mat("metalPintado", "#4c9a22", { gasto: 0.7, sob: "#ffca20", r: [0.3, 0.5] })} position={[0, (0.3239 - 0.2594) * E + 0.0014, 0]} />)}</>); };

// ---------------- a rosca ----------------
const perfil = (f: number) => sm(0.1, 0.34, f) * (1 - sm(0.6, 0.86, f));
/** cilindro com três fios de rosca direita; y de 0 a L */
const roscaG = (L: number) => superficie(`tampa-rosca${L}`, (u, v) => { const a = u * 2 * PI, y = v * L, f = ((((y - (PASSO_T * a) / (2 * PI)) * FIOS) / PASSO_T) % 1 + 1) % 1, r = R0 + ALTO * perfil(f); return [r * Math.sin(a), y, r * Math.cos(a)]; }, 108, Math.round((L / PASSO_T) * FIOS * 11));
/** ponto do mundo onde a mão pega na borda (por dentro): `ang` gira junto com a tampa se você somar o `gira`; `sai` = quanto a mão se afasta */
export const naTampa = (p: V3, desce: number, ang: number, sai = 0): V3 => [p[0] + (RAIO_T + 0.012 + sai) * Math.sin(ang), p[1] - ARO - desce - TOPO * 0.52, p[2] + (RAIO_T + 0.012 + sai) * Math.cos(ang)];
const setaT = () => desenho("tampa-setas", 0.8, 0.8, 512, (g: G) => { const x = g as unknown as CanvasRenderingContext2D; x.strokeStyle = "#ffffff"; x.fillStyle = "#ffffff"; x.lineWidth = 0.02; x.lineCap = "round"; for (const s of [0.5, 0.5 + 2 * PI / 3, 0.5 + 4 * PI / 3]) { x.beginPath(); x.arc(0, 0, 0.38, s, s + 0.8); x.stroke(); const a = s + 0.86; x.save(); x.translate(0.38 * Math.cos(a), 0.38 * Math.sin(a)); x.rotate(a + PI / 2); x.beginPath(); x.moveTo(0.034, 0); x.lineTo(-0.02, -0.027); x.lineTo(-0.02, 0.027); x.closePath(); x.fill(); x.restore(); } });
/** aro vermelho de alumínio pintado com oito parafusos e as setas de girar */
const Aro: React.FC = () => (<><Torno pts={[[0.234, 0.002], [0.234, ARO], [0.245, ARO + 0.004], [0.3, ARO + 0.002], [0.356, 0.012], [0.362, 0]]} rd={0.004} seg={96} m="metalPintado" c="#e8453b" o={{ gasto: 0.8, lasca: 0.12, sob: "#d9c9a8", lado: THREE.DoubleSide }} />
  <Copias geo={GEO8()} ms={Array.from({ length: 8 }, (_, i) => { const a = (i * PI) / 4 + 0.2; return [[0.337 * Math.sin(a), 0.017, 0.337 * Math.cos(a)] as V3, [0, i * 1.3, 0] as V3]; })} m="aluminio" c="#e6eaf2" /><mesh rotation={[-PI / 2, 0, 0]} position={[0, ARO + 0.0062, 0]}><ringGeometry args={[0.29, 0.332, 72]} /><meshBasicMaterial map={setaT()} transparent depthWrite={false} opacity={0.9} /></mesh></>);
const GEO8 = () => geo("tampa-paraf", () => new THREE.CylinderGeometry(0.011, 0.012, 0.012, 6));
export type TampaP = { p?: V3; r?: V3; /** radianos já girados no sentido de abrir */ gira?: number; /** metros que ela já andou (padrão: `gira` × passo) */ desce?: number; /** vista de cima do ônibus */ fora?: boolean; /** a cor do céu que se vê quando o buraco abre (de dentro) ou do escuro lá embaixo (de fora) */ furo?: string; /** sem a tampa: só o buraco */ sem?: boolean };
export const TampaOnibus: React.FC<TampaP> = ({ p = [0, 0, 0], r, gira = 0, desce, fora, furo, sem }) => { const d = desce ?? (gira / (2 * PI)) * PASSO_T, F = furo ?? (fora ? "#241d38" : "#bfe6ff"), aberto = sem || d > (fora ? TOPO + 0.02 : LONGO);
  return (<group position={p} rotation={r}><group rotation={[fora ? 0 : PI, 0, 0]}><Aro /></group>
    {aberto ? <mesh position={[0, fora ? 0.001 : -0.001, 0]} rotation={[fora ? -PI / 2 : PI / 2, 0, 0]}><circleGeometry args={[0.236, 64]} /><meshBasicMaterial color={F} toneMapped={false} /></mesh> : null}
    {sem ? null : fora ? <group position={[0, ARO - d, 0]} rotation={[0, gira, 0]}><group scale={[0.985, 1, 0.985]}><TampaGrande /></group><P geo={roscaG(0.4)} p={[0, -0.4, 0]} m="inox" c="#dfe4ee" o={{ gasto: 0.4 }} /></group>
      : <group position={[0, -ARO - d, 0]} rotation={[0, -gira, 0]}><group rotation={[PI, 0, 0]}><TampaGrande /></group>
        <P geo={roscaG(LONGO)} p={[0, -0.02, 0]} m="inox" c="#e4e8f0" o={{ gasto: 0.5, mancha: 0.8, r: [0.16, 0.4], sob: "#c9b58a" }} /><mesh geometry={geo("tampa-graxa", () => new THREE.CylinderGeometry(R0 + 0.005, R0 + 0.005, LONGO, 72, 1, true))} position={[0, LONGO / 2 - 0.02, 0]} material={mat("metalPintado", "#7a6f88", { gasto: 0.5, r: [0.2, 0.4] })} receiveShadow /></group>}
  </group>); };
/** plaquinha verde de saída: boneco que corre e seta (ícone, sem letra). Frente = +z, 0,34 × 0,17 */
const saidaT = () => desenho("tampa-saida", 0.34, 0.17, 1200, (g: G) => { const x = g as unknown as CanvasRenderingContext2D; x.fillStyle = "#12a05c"; x.fillRect(-0.17, -0.085, 0.34, 0.17); x.strokeStyle = "#ffffff"; x.fillStyle = "#ffffff"; x.lineWidth = 0.005; x.strokeRect(-0.16, -0.075, 0.32, 0.15); x.lineCap = "round"; x.lineJoin = "round"; x.lineWidth = 0.017;
  const L = (...q: number[]) => { x.beginPath(); for (let i = 0; i < q.length; i += 2) i ? x.lineTo(q[i], q[i + 1]) : x.moveTo(q[i], q[i + 1]); x.stroke(); }; x.beginPath(); x.arc(-0.062, -0.046, 0.0125, 0, 7); x.fill(); L(-0.074, -0.022, -0.086, 0.012); L(-0.086, 0.012, -0.06, 0.026, -0.068, 0.056); L(-0.086, 0.012, -0.104, 0.034, -0.13, 0.034); x.lineWidth = 0.012; L(-0.074, -0.02, -0.05, -0.006, -0.032, -0.014); L(-0.076, -0.02, -0.102, -0.014, -0.112, 0.006);
  x.lineWidth = 0.02; L(0.075, 0.044, 0.075, -0.03); x.beginPath(); x.moveTo(0.075, -0.062); x.lineTo(0.113, -0.012); x.lineTo(0.037, -0.012); x.closePath(); x.fill(); });
export const PlacaSaida: React.FC<{ p?: V3; r?: V3 }> = ({ p, r }) => (<group position={p} rotation={r}><P geo={geo("placa-saida", () => new THREE.BoxGeometry(0.35, 0.18, 0.012))} m="plasticoBrilho" c="#0d7a46" /><mesh position={[0, 0, 0.0065]} material={mat("plasticoBrilho", "#ffffff", { map: saidaT(), gasto: 0.3 })}><planeGeometry args={[0.34, 0.17]} /></mesh></group>);
