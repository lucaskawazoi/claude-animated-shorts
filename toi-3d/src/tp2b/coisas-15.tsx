// TP2 · cena 15, objetos e mundo: a noite da ponte da cena 1 com um botão de ouro (`dia`), o ônibus do coral, o povo que pula no mesmo compasso, a chapa que perde parafuso, o cabo que chicoteia e a mãe na corda.
// Coordenadas da cena 1 (água em 0, asfalto em 9,96). A festa é da cidade (asfalto em 6,96): entra dentro de `<group position={[0, 3, 0]}>`.
import React from "react";
import * as THREE from "three";
import { Cam, Ctx, Saida, Vivo } from "../v4/palco";
import { Def, F, Pose, World, naCabeca, seq, solve, viva } from "../v4/cena-util";
import { PI, V3, cl, ease, kf, kick, mix, mix3, ns, ring, rnd as rr, sm } from "../v4/num";
import { P0, V } from "../v4/l1-util";
import { SENTA } from "../v4/util-l2";
import { JAN } from "../v4/coisas-10";
import { GEO, Seg, TM, Traco, desenho, useTubo } from "../v4/malha";
import { Sol } from "../v4/luz";
import { Cor7, Onibus10 } from "../pecas/parque/onibus";
import { Caixa, Cano, Chapa, P } from "../pecas/formas";
import { mat } from "../pecas/materia";
import { cabecaG } from "../pecas/ferro/chave";
import { LIA_VESTIDO } from "../pecas/roupa/lia-vestido";
import { CordaMae, Preso } from "../elenco/objetos-adultos";
import { Cidade, apagaEm, janela } from "../cidade/fundo";
import { Multidao } from "../cidade/gente";
import { TOPO } from "./cena01";
import { Aceso } from "./coisas";
import { FURO } from "./coisas-09";
import { ABERTO } from "./coisas-11";
import { Fita, Fitas, Halo, OURO, Pulsos } from "./fios";
import { COLEGAS, DUDA, GIL, HEROI, LIA, MAE } from "./gente";
import { MAE_PRETA } from "./mae-graxa";
import { PISO, PISTA, Pilar, Ponte, VIGA, fiosCidade } from "./lugar-ponte";
import { PY, ZC, sentaY } from "./lugar-13";
import { PePilar, PilarVivo, VigaUso } from "./pilar-vivo";

export type St = { p: Pose; w: World };
export const cor = (a: string, b: string, k: number) => `#${new THREE.Color(a).lerp(new THREE.Color(b), cl(k)).getHexString()}`;

// ================= O COMPASSO =================
/** três mil pessoas caem no chão a cada 0,6 s; `pulo` = altura do pé, `queda(t)` = segundos desde a última batida */
export const BAT = 0.6, BAT0 = 830.9;
export const queda = (t: number) => ((((t - BAT0) / BAT) % 1) + 1) % 1 * BAT;
export const pulo = (t: number, h = 0.24) => { const q = queda(t) / BAT; return q < 0.3 ? 0 : h * 4 * ((q - 0.3) / 0.7) * (1 - (q - 0.3) / 0.7); };
/** as batidas de dentro do plano, para o tremor: [segundo do plano, força] */
export const batidas = (c: Ctx, f: number): [number, number][] => { const t0 = c.t - c.tt, o: [number, number][] = []; for (let k = Math.ceil((t0 - 0.5 - BAT0) / BAT); BAT0 + k * BAT < t0 + c.d; k++) o.push([BAT0 + k * BAT - t0, f]); return o; };

// ================= O TEMPO DA PONTE =================
/** quanto o vão desceu, em metros, no tempo do filme. No fim da cena ela está no lugar */
export const caiT = (t: number) => kf(t, [[845.6, 0], [845.74, 0.28, "cai"], [863.3, 0.3], [864.3, 0.4, "in"], [864.42, 0.42], [864.72, 0.1, "out"], [865.5, 0.12], [867.6, 0.36, "sm"], [882.75, 0.38], [883.3, 0.16, "io"], [904.87, 0.16], [905.65, 0, "io"]] as any) + (t < 860 ? 0.05 * ring(t - 845.74, 24, 5) : 0) + (t > 864.3 && t < 866 ? 0.02 * ring(t - 864.42, 30, 7) : 0);
/** quanto a mãe, a corda e as chapas subiram com a ponte desde que ele começou a levantar */
export const dyT = (t: number) => 0.38 - caiT(t);
/** 0 = a noite da cena 1; 1 = para ele, a noite virou dia */
export const diaT = (t: number) => 0.28 * sm(867.6, 870.3, t) + 0.72 * sm(870.45, 871.7, t);

// ================= OS FIOS =================
type FioE = Fita & { em: number };
let G9: FioE[] | null = null, SR: Fita[] | null = null;
/** das janelas da cidade até o topete (os mesmos da cena 1) */
export const F900 = (): FioE[] => (G9 ??= fiosCidade(900, TOPO, [0.03, 0.12]).map((f, i) => ({ ...f, a: janela(i), em: apagaEm(i) })));
/** os que vêm de trás dos morros: do país inteiro */
export const SERRA = (): Fita[] => (SR ??= Array.from({ length: 420 }, (_, i) => { const r = (k: number) => rr(i * 5.3 + k * 11.9 + 2), a = -PI * (0.03 + 0.94 * r(1)), R = 240 + 190 * r(2), p: V3 = [R * Math.cos(a), 18 + 40 * r(3), R * Math.sin(a) * 0.9]; return { a: p, m: [p[0] * 0.5 + 12 * (r(4) - 0.5), 52 + 46 * r(5), p[2] * 0.5] as V3, b: [TOPO[0] + 0.1 * (r(6) - 0.5), TOPO[1] + 0.08 * (r(7) - 0.5), TOPO[2]] as V3, w: 0.16 + 0.5 * r(8) ** 3 }; }));
/** a lista nascendo: cada fio sai na sua vez; `k` 0..1 */
export const nasce = (L: Fita[], k: number, dur = 0.45): Fita[] => (k >= 1 ? L : k <= 0 ? [] : L.flatMap((f, i) => { const u = cl((k - (1 - dur) * rr(i * 3.7 + 5)) / dur); return u < 0.01 ? [] : [{ ...f, u1: u }]; }));
const q2 = (f: Fita, u: number): V3 => [0, 1, 2].map((k) => (1 - u) ** 2 * f.a[k] + 2 * u * (1 - u) * f.m[k] + u * u * f.b[k]) as V3;
/** fio que passa rente à lente vira uma viga de luz: some */
export const longe = (L: Fita[], C: V3, R = 2.5): Fita[] => (Math.hypot(TOPO[0] - C[0], TOPO[1] - C[1], TOPO[2] - C[2]) <= 6 ? L : L.filter((f) => ![0, 0.15, 0.3, 0.45, 0.6, 0.75].some((u) => { const p = q2(f, u), n = q2(f, u + 0.15), d: V3 = [n[0] - p[0], n[1] - p[1], n[2] - p[2]], k = cl(((C[0] - p[0]) * d[0] + (C[1] - p[1]) * d[1] + (C[2] - p[2]) * d[2]) / (d[0] ** 2 + d[1] ** 2 + d[2] ** 2)); return Math.hypot(p[0] + d[0] * k - C[0], p[1] + d[1] * k - C[1], p[2] + d[2] * k - C[2]) < R; })));

// ================= A LUZ E O MUNDO =================
/** a luz da ponte da cena 1; `d` 0..1 = quanto ela virou ouro */
export const Luz15: React.FC<{ alvo: V3; r?: number; k?: number; T?: V3; brilho?: number; d?: number }> = ({ alvo, r = 3, k = 1, T, brilho = 1, d = 0 }) => (<><Sol alvo={alvo} r={r} far={90} dir={[-0.4, 0.75, 0.9]} cor={cor("#c9ccff", "#fff0d6", d)} i={mix(1.7, 2.3, d) * k} amb={mix(1.45, 1.35, d) * k} ceu={cor("#a9b0ff", "#fff1e0", d)} chao={cor("#7a66e0", "#e8b98a", d)} />{T ? <pointLight position={[T[0], T[1] + 0.35, T[2] + 0.75]} color={cor("#ffc94a", "#ffe9bc", d)} intensity={mix(3.4, 2.2, d) * brilho} distance={5 + 4 * d} /> : null}</>);
export type E15 = Partial<Saida> & { r?: number; k?: number; brilho?: number; luzes?: number; cai?: number; rol?: number; semFrente?: boolean; bus?: Partial<BusP> | null; fios?: Fita[] | null; op?: number; afina?: number; halo?: number; semPulso?: boolean; semT?: boolean; alvo?: V3; dia?: number; hora?: number; racha?: number; treme?: number; semPilar?: boolean; semPonte?: boolean; transito?: boolean; /** em cima do tabuleiro, desce com ele */ tabuleiro?: React.ReactNode };
/** a noite da ponte: cidade, pilar, vão, ônibus. `fios` só entram quando o plano manda */
export const N15 = (c: Ctx, cam: Cam, nos: React.ReactNode, o: E15 = {}): Saida => { const { r = 3, k = 1, brilho = 1, luzes = 1, cai = caiT(c.t), rol = 0, semFrente, bus = null, fios = null, op = 0.4, afina = 0.8, halo = 0, semPulso, semT, alvo = cam.l, dia = diaT(c.t), hora, racha, treme = 0, semPilar, semPonte, transito, tabuleiro, ...resto } = o, L = fios ? longe(fios, cam.p) : null, perto = Math.hypot(cam.p[0], cam.p[1] - PISO, cam.p[2]) < 26;
  return { cam, luz: <Luz15 alvo={alvo} r={r} k={k} T={semT ? undefined : TOPO} brilho={brilho} d={dia} />, ao: 0.25, sat: 0.12, contraste: 0.1, vin: 0.24, nevoa: [cor("#2a2080", "#c98a4e", 0.8 * dia), 60, 700], ...resto,
    nos: (<><Cidade t={c.t} cam={cam.p} luz={luzes} hora={hora ?? mix(20, 18.15, dia)} tinta={cor("#8a8ad0", "#ffd9a0", dia)} sem={transito ? ["ponte", "passeio"] : ["ponte", "passeio", "transito", "avenida"]} />
      {semPilar ? null : <><Pilar racha={racha} />{cam.p[1] > 10.5 || Math.hypot(cam.p[0], cam.p[2]) > 14 ? <PePilar t={c.t} /> : null}{perto ? <PilarVivo t={c.t} cam={cam.p} cai={cai} treme={0.5} foge={c.t < 845.7 ? -1 : c.t - 845.7} /> : null}</>}
      {semPonte ? null : <Ponte cai={cai} rol={rol} semFrente={semFrente} t={c.t} treme={treme}>{semFrente ? null : <VigaUso t={c.t} />}{bus === null ? null : <Onibus15 t={c.t} tt={c.tt} cam={[cam.p[0], cam.p[1] + cai, cam.p[2]]} pende={0.6} q={192} {...bus} />}{tabuleiro}</Ponte>}
      {L && L.length ? <Fitas L={L} cam={cam.p} c={OURO} op={op} afina={afina} /> : null}{semPulso || !L || !L.length ? null : <Pulsos L={L.filter((_, i) => i % 3 === 0)} t={c.t} n={420} k={0.34} />}{halo ? <Halo p={TOPO} s={halo} cam={cam.p} op={0.55} o={12} /> : null}{nos}</>) }; };
/** ele debaixo da ponte: o topete de sempre, aceso */
export const Heroi15: React.FC<{ c: Ctx; cam: Cam; at: (u: number) => St; q?: number; aceso?: number; diz?: [number, number]; vida?: number }> = ({ c, cam, at, q = 1024, aceso = 1.35, diz, vida }) => <V c={c} d={HEROI} at={at} cam={cam.p} q={q} seed={1} diz={diz} vida={vida} cabeca={aceso > 0.05 ? <Aceso s={aceso} /> : undefined} />;
export const FORCA: any = { m0: [0.5, 0.9, 0.02], m1: [0.5, 0.9, 0.02], h0: "aberta", h1: "aberta", f0: [0.3, 0, 0], f1: [0.3, 0, 0], ag: 0.1, sh: 0.5, np: -0.08, sweat: 1 };

// ================= O ÔNIBUS DO CORAL =================
const VERM7: Cor7 = { lata: "#e23b30", faixa: "#ffe9c4", fio: "#ffc21f", teto: "#ffe9c4", remendo: "#c8584a" };
export const BUS: V3 = [0.5, PISTA, -2.9], LX = JAN(4), JY = BUS[1] + 1.86, jx = (x: number) => BUS[0] + x;
const altura = (d: Def) => { const p = P0(F.neutro); return naCabeca(d, solve(d, p, { pos: [0, 0, 0], ry: 0 }), [0, 0, 0])[1]; }, HL = new Map<string, number>();
/** altura do pé para a cabeça ficar em 1,86 (o meio do vidro) */
export const yJ = (d: Def) => { let y = HL.get(d.id); if (y === undefined) HL.set(d.id, (y = 1.86 - altura(d))); return y; };
const DENTRO = [1, 2, 5, 6, 7, 8, 0, 3].map((i) => COLEGAS[i]);
/** o Gil ao volante, virado para a frente do ônibus (−x). Pontos no espaço do ônibus: volante em [−4.08, 1.46, 0.41] */
export const VOL: V3 = [-4.06, 1.5, 0.41], gilGuia = (u: number, buz = 0, extra: any[] = [[0, [F.sorriso]]]): St => ({ p: seq(u, extra.map((k: any) => [k[0], [SENTA, { h0: "punho", h1: "punho" }, ...k[1]], ...k.slice(2)]) as any), w: { pos: [-3.5, sentaY(GIL, 0, 1.02), 0.41], ry: -PI / 2, w0: [[VOL[0] + 0.05, VOL[1] + 0.03, VOL[2] + 0.2], 1], w1: [[VOL[0] + 0.05 * (1 - buz), VOL[1] + 0.05 + 0.07 * (1 - buz) * (buz > 0 ? 1 : 0), VOL[2] - 0.2 * (1 - buz)], 1], ...ABERTO } });
export type BusP = { t: number; cam: V3; pende?: number; q?: number; tt?: number; anda?: number; semLia?: boolean; semTurma?: boolean; semDuda?: boolean; semGil?: boolean; /** lugares da turma que ficam vazios */ pula?: number[]; lia?: (u: number) => St; duda?: (u: number) => St; gil?: (u: number) => St; turma?: (i: number, u: number) => any; porta?: number; volante?: number; luz?: number; farol?: number; sem?: ("frente" | "teto" | "tras" | "motorista" | "bola")[]; children?: React.ReactNode };
const liaCalma = (u: number): St => ({ p: seq(u, [[0, [F.esperanca, { m0: [-0.2, 0.1, 0.62], m1: [-0.2, 0.1, 0.62], h0: "aberta", h1: "aberta", np: 0.05 }]]]), w: { pos: [LX - 0.08, yJ(LIA), 0.42], ry: 0.05, w0: [[LX - 0.21, 1.49, 0.93], 1], w1: [[LX + 0.05, 1.49, 0.93], 1] } });
const dudaCalma = (u: number): St => ({ p: seq(u, [[0, [F.nervoso, { m0: [-0.2, 0.1, 0.62], m1: [-0.2, 0.1, 0.62], h0: "aberta", h1: "aberta", ny: -0.3, gx: -0.4 }]]]), w: { pos: [LX + 0.42, yJ(DUDA), 0.1], ry: 0.02 } });
/** o ônibus do coral parado em cima da ponte, com a turma na janela. `anda` = metros que ainda falta andar */
export const Onibus15: React.FC<BusP> = ({ t, tt = t, cam: cw, pende = 0, q = 256, anda = 0, semLia, semTurma, semDuda, semGil, pula = [], lia = liaCalma, duda = dudaCalma, gil = (u) => gilGuia(u), turma, porta = 0, volante = 0, luz = 0.7, farol = 1, sem, children }) => { const cam: V3 = [cw[0] - BUS[0] - anda, cw[1] - BUS[1], cw[2] - BUS[2]]; return (<group position={[BUS[0] + anda, BUS[1], BUS[2]]} rotation={[0.05 * pende, 0, 0.03 * pende + 0.006 * Math.sin(t * 5)]}>
  <group scale={[1, 1, 0.935]}><Onibus10 p={[-0.92, 0, 0]} ry={PI} t={t} cor={VERM7} abertaM={[0, 1, 2, 3, 4]} semVidro luz={luz} farol={farol} porta={porta} volante={volante} rodou={-anda} sem={sem} treme={Math.sin(t * 11)} lod={Math.hypot(cam[0], cam[1] - 1.8, cam[2]) > 11 ? 2 : 1} /></group>
  {semTurma ? null : DENTRO.map((d, i) => pula.includes(i) ? null : <Vivo key={d.id} d={d} t={tt} t0={0} cam={cam} q={q} seed={30 + i} at={(u) => ({ p: P0(...(turma?.(i, u) ?? [[F.sorriso, F.espanto, F.alegre, F.neutro][i % 4], { m0: [0.1, -0.5, 0.5], m1: [0.1, -0.5, 0.5], ny: 0.12 * Math.sin(u * 2 + i), nr: 0.06 * Math.sin(u * 3 + i * 2) }])), w: { pos: [JAN(Math.floor(i / 2)) + (i % 2 ? 0.27 : -0.25), yJ(d) - 0.02 + 0.04 * (i % 3), 0.5 - 0.3 * (i % 2)], ry: 0.1 } })} />)}
  <pointLight position={[-0.5, 2.35, 0.35]} color="#ffdfa0" intensity={5} distance={5} />{semGil ? null : <><Vivo d={GIL} at={gil} t={tt} t0={0} cam={cam} q={Math.max(q, 512)} seed={5} /><pointLight position={[-3.9, 2.2, 0.1]} color="#ffdfa0" intensity={2.2} distance={2.6} /></>}
  {semLia ? null : <Vivo d={LIA_VESTIDO} at={lia} t={tt} t0={0} cam={cam} q={Math.max(q, 512)} seed={3} />}{semDuda ? null : <Vivo d={DUDA} at={duda} t={tt} t0={0} cam={cam} q={Math.max(q, 512)} seed={8} />}{children}</group>); };

// ---------------- o vapor do vidro (o desenho da cena 1) ----------------
const DX = LX + 0.17, DY = 1.82, RAIO: [number, number][] = [[-0.05, 0.14], [0.07, 0.31], [0.0, 0.28], [0.1, 0.42], [0.03, 0.27], [0.09, 0.29], [0.03, 0.14]], ROSTO: [number, number][] = Array.from({ length: 23 }, (_, i) => { const a = 1.25 + (i / 22) * 5.9; return [0.16 * Math.cos(a), 0.155 * Math.sin(a) - 0.01]; }), RISO: [number, number][] = Array.from({ length: 8 }, (_, i) => { const a = 3.6 + (i / 7) * 2.2; return [0.07 * Math.cos(a), 0.06 * Math.sin(a) - 0.02]; });
/** o contorno já estava lá; na cena 15 ela só acrescenta o topete, de `a` a `b` */
const TR: { P: [number, number][]; a: number; b: number }[] = [{ P: ROSTO, a: -9, b: -8 }, { P: [[-0.055, 0.05], [-0.055, 0.015]], a: -9, b: -8 }, { P: [[0.055, 0.05], [0.055, 0.015]], a: -9, b: -8 }, { P: RISO, a: -9, b: -8 }, { P: RAIO, a: 0.2, b: 1.15 }];
const ate = (Q: [number, number][], u: number): [number, number][] => { if (u <= 0) return []; const n = (Q.length - 1) * Math.min(1, u), i = Math.floor(n), f = n - i, R = Q.slice(0, i + 1); if (f > 0.001) R.push([mix(Q[i][0], Q[i + 1][0], f), mix(Q[i][1], Q[i + 1][1], f)]); return R; };
let BT: THREE.Texture | null = null;
const bafoT = () => { if (BT) return BT; const cv = document.createElement("canvas"); cv.width = cv.height = 256; const g = cv.getContext("2d")!; for (const [x, y, r] of [[128, 118, 96], [92, 150, 66], [168, 104, 70], [134, 70, 60], [150, 160, 60]]) { const q = g.createRadialGradient(x, y, r * 0.2, x, y, r); q.addColorStop(0, "rgba(255,255,255,0.62)"); q.addColorStop(0.7, "rgba(255,255,255,0.4)"); q.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } return (BT = new THREE.CanvasTexture(cv)); };
/** vapor e desenho, no espaço do ônibus. `tt` ≥ 2 = pronto */
export const Vapor: React.FC<{ tt: number; op?: number; c?: string }> = ({ tt, op = 0.6, c = "#3a2fa8" }) => (<><mesh position={[DX - 0.02, 1.88, 0.94]} renderOrder={7}><planeGeometry args={[0.66, 0.86]} /><meshBasicMaterial map={bafoT()} color="#dbe6ff" transparent opacity={op} depthWrite={false} fog={false} side={THREE.DoubleSide} /></mesh>{TR.flatMap(({ P: Q, a, b }, k) => { const q = ate(Q, (tt - a) / (b - a)); return q.slice(1).map((r, i) => <Seg key={`${k}${i}`} a={[DX + q[i][0], DY + q[i][1], 0.955]} b={[DX + r[0], DY + r[1], 0.955]} r={0.0125} c={c} noOl />); })}</>);
export const maoVapor = (u: number): V3 => { const { P: Q, a, b } = TR[4], r = ate(Q, Math.max(0.001, (u - a) / (b - a))), q = r[r.length - 1]; return [DX + q[0] + 0.02, DY + q[1] - 0.055, 0.9]; };

// ================= O POVO QUE PULA =================
/** em coordenadas da cidade: sete fileiras dos dois lados dele, x de −26 a 26. `corre(i)` = todo mundo para a margem de −x há `corre` segundos */
type Vao = [number, number, number];
const LUG: [number, number, number][] = Array.from({ length: 455 }, (_, i) => { const l = i % 7, f = Math.floor(i / 7); return [-26 + 0.8 * f + (l % 2) * 0.38 + 0.3 * (rr(i * 3.1) - 0.5), -4.86 + (4.2 * l) / 6 + 0.2 * (rr(i * 5.3) - 0.5), rr(i * 7.7)]; });
/** quem foge não sorri nem acena */
const FUGA = [{ ...F.susto, ...{ mo: 0.4, sweat: 0.5 } }, { ...F.nervoso, ...{ sweat: 0.7 } }, { ...F.espanto, ...{ mo: 0.45 } }, { ...F.determinado, ...{ mo: 0.15 } }];
export const Povo15: React.FC<{ t: number; cam: V3; olho?: V3; vao?: Vao[]; bus?: number; perto?: number; n?: number; corre?: number; longeDaCam?: number; h?: number; /** quem nasce atrás deste x (com `corre` = 0,8 s) corre junto da câmera, a 3,5 m/s no máximo: ninguém a ultrapassa nem some */ atras?: number; so?: (x: number, z: number) => boolean }> = ({ t, cam, olho = [-6, PY, ZC], vao = [], bus, perto = 0, n = 455, corre = 0, longeDaCam = 1.5, h = 0.24, so, atras }) => (<Multidao n={n} t={t} cam={cam} v={corre > 0 ? 0.01 : 130} caras={corre > 0 ? FUGA : undefined} ate={160} perto={perto} semente={11} anda={(i, T) => { const [x0, z, r] = LUG[i], v = atras === undefined ? 3.4 + 1.8 * r : 3.1 + 0.4 * r, x = corre > 0 ? x0 - v * Math.max(0, corre + T - t - 0.25 * rr(i * 9)) : x0; if (atras !== undefined ? x0 - v * Math.max(0, 0.8 - 0.25 * rr(i * 9)) < atras : x < -31) return null; if (Math.hypot(x - cam[0], z - cam[2]) < longeDaCam && cam[1] < PY + 3) return null; if (bus !== undefined && x > -4.75 && x < 8.3 && z > -4.35 && z < -1.45) return null; for (const [a, b, R] of vao) if (Math.hypot(x - a, z - b) < R) return null; if (so && !so(x, z)) return null;
  return corre > 0 ? { p: [x, PY, z], ry: -PI / 2 + 0.2 * (r - 0.5), fase: -x * 4.2, anda: 1.35 } : { p: [x, PY + pulo(t + 0.03 * (r - 0.5), h * (0.75 + 0.5 * r)), z], ry: Math.atan2(olho[0] - x, olho[2] - z) + 0.4 * (r - 0.5), fase: 0, anda: 0 }; }} />);

// ================= A CHAPA QUE PERDE PARAFUSO (a mesma da cena 9) =================
/** os sete lugares de parafuso; o 6 é o `FURO` da cena 9 */
export const PARS: [number, number][] = [[-0.3, 0.52], [0.0, 0.52], [0.3, 0.52], [-0.3, 0.2], [0.0, 0.2], [0.42, 0.2], [FURO[0], FURO[1]]];
/** `falta` = furos vazios; `treme` = os que ainda dançam no lugar */
export const Chapa15: React.FC<{ falta: number[]; t: number; treme?: number }> = ({ falta, t, treme = 0 }) => { const c = "#c65fb2"; return (<><Caixa s={[7, 0.44, 0.1]} p={[0, 0.21, -0.1]} rd={0.01} m="metalPintado" c="#b553a4" o={{ gasto: 0.6 }} />{[-1, 1].map((k) => <Caixa key={k} s={[0.2, 2.4, 0.07]} p={[k * 0.98, 1.1, -0.07]} r={[0, 0, -k * 0.62]} rd={0.01} m="metalPintado" c="#c65fb2" o={{ gasto: 0.8 }} />)}<Chapa pts={[[-0.52, 0.06], [0.62, 0.06], [0.62, 0.36], [0.44, 0.66], [-0.36, 0.66], [-0.52, 0.44]]} e={0.05} ch={0.008} rd={0.04} p={[0, 0, -0.022]} m="metalPintado" c={c} o={{ gasto: 1 }} /><Caixa s={[7, 0.07, 0.34]} p={[0, -0.035, 0.12]} rd={0.014} m="metalPintado" c="#d877c4" o={{ gasto: 1, lasca: 0.5 }} /><Caixa s={[7, 0.18, 0.04]} p={[0, -0.13, 0.26]} rd={0.01} m="metalPintado" c={c} />
  {PARS.map(([x, y], i) => falta.includes(i) ? <React.Fragment key={i}><P geo={GEO.cyl} s={[0.05, 0.012, 0.05]} p={[x, y, 0.001]} r={[PI / 2, 0, 0]} m="ferro" c="#1e1222" /><mesh position={[x, y - 0.085, 0.0055]}><planeGeometry args={[0.045, 0.12]} /><meshStandardMaterial color="#8a4a2e" transparent opacity={0.45} roughness={1} /></mesh></React.Fragment> : i === 6 ? null : <P key={i} geo={cabecaG()} p={[x, y, 0.004 + 0.006 * treme * Math.abs(Math.sin(t * 60 + i))]} r={[PI / 2, 0.25 * treme * Math.sin(t * 40 + i * 2), 0]} m="metalPintado" c="#e6a03c" o={{ gasto: 1, sob: "#ffe6a0" }} />)}
  {Array.from({ length: 9 }, (_, i) => <P key={`r${i}`} geo={GEO.hemi} s={0.05} p={[-1.5 + i * 0.36, 0, 0.23]} m="metalPintado" c="#e08fcb" />)}</>); };
/** teia de aranha no furo mais antigo: cinco noites */
export const Teia: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => { const R = 0.075 * s, A = Array.from({ length: 9 }, (_, i) => (i / 9) * 2 * PI + 0.2), z = (k: number) => 0.004 + 0.003 * Math.sin(t * 2 + k), q = (a: number, r: number): V3 => [r * Math.cos(a), r * Math.sin(a) * 0.94, z(r * 40)]; return <group position={p}>{A.map((a, i) => <Cano key={i} pts={[[0, 0, z(0)], q(a, R * (0.9 + 0.3 * rr(i)))]} reto d={0.0016} m="algodao" c="#f2f0ff" />)}{[0.35, 0.6, 0.85].map((k) => <Cano key={k} pts={A.map((a, i) => q(a, R * k * (i % 2 ? 1 : 0.94)))} fecha d={0.0014} m="algodao" c="#f2f0ff" />)}</group>; };
/** marca do tênis dele na poeira do parapeito: o terceiro passo */
const solaT = () => desenho("tp15-sola2", 1, 0.5, 400, (g) => { g.fillStyle = "rgba(236,214,190,0.62)"; g.fillRect(-0.5, -0.25, 1, 0.5); g.globalCompositeOperation = "destination-out"; g.fillStyle = "#000"; const o = (x: number, y: number, a: number, b: number) => { g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); }; o(0.14, 0, 0.2, 0.125); o(-0.24, 0, 0.115, 0.1); g.globalCompositeOperation = "source-over"; g.fillStyle = "rgba(236,214,190,0.75)"; for (let i = 0; i < 6; i++) { g.save(); g.translate(0.0 + i * 0.058, 0); g.rotate(0.22); g.fillRect(-0.007, -0.1, 0.014, 0.2); g.restore(); } for (let i = 0; i < 3; i++) g.fillRect(-0.3 + i * 0.055, -0.08, 0.014, 0.16); for (let i = 0; i < 90; i++) { g.globalAlpha = 0.5 * rr(i); o(-0.5 + rr(i * 3), -0.25 + 0.5 * rr(i * 7), 0.006, 0.006); } g.globalAlpha = 1; g.globalCompositeOperation = "destination-in"; g.save(); g.scale(1, 0.5); const q = g.createRadialGradient(0, 0, 0.3, 0, 0, 0.5); q.addColorStop(0, "rgba(0,0,0,1)"); q.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = q; g.fillRect(-0.5, -0.5, 1, 1); g.restore(); g.globalCompositeOperation = "source-over"; });
export const Pegada: React.FC<{ p: V3; ry?: number; s?: number }> = ({ p, ry = 0, s = 1 }) => <mesh position={p} rotation={[-PI / 2, 0, ry]} scale={s}><planeGeometry args={[0.6, 0.3]} /><meshStandardMaterial map={solaT()} transparent depthWrite={false} roughness={1} /></mesh>;

// ================= O CABO =================
/** cabo de aço por uma lista de pontos. `r` = raio */
export const CaboP: React.FC<{ P: V3[]; r?: number; c?: string; m?: "inox" | "corda" }> = ({ P: Q, r = 0.042, c, m = "inox" }) => { const n = 64, tb = useTubo(n, 10), C = new THREE.CatmullRomCurve3(Q.map((v) => new THREE.Vector3(...v)), false, "centripetal"); return <Traco.Provider value={0.012}><TM geo={tb.set(C.getPoints(n - 1), () => [r, r], new THREE.Vector3(0.1, 0.3, 1))} c={c ?? "#c6cedd"} mat={mat(m, c ?? "#c6cedd", { m: 0.12 })} /></Traco.Provider>; };
/** chicote: preso em `a`, comprimento `L`; `ang(s)` = ângulo de cada pedaço no plano da tela (0 = para baixo, + = para a direita), s 0 na raiz … 1 na ponta */
export const chicote = (a: V3, L: number, ang: (s: number) => number, zz: (s: number) => number = () => 0, n = 22): V3[] => { const o: V3[] = [a]; let [x, y] = a; for (let i = 1; i <= n; i++) { const s = i / n, k = ang(s); x += (Math.sin(k) * L) / n; y -= (Math.cos(k) * L) / n; o.push([x, y, a[2] + zz(s)]); } return o; };
/** fagulhas que caem de um ponto; `t` desde a batida */
export const Fagulhas: React.FC<{ p: V3; t: number; n?: number; s?: number; dir?: V3; dur?: number }> = ({ p, t, n = 26, s = 1, dir = [0, 0.6, 0], dur = 0.75 }) => (t < 0 || t > dur ? null : <>{Array.from({ length: n }, (_, i) => { const a = rr(i * 3.3) * 2 * PI, v = (1.2 + 2.6 * rr(i * 5.1)) * s, u = t * (0.8 + 0.4 * rr(i)), q: V3 = [p[0] + (Math.cos(a) * v + dir[0] * 2) * u, p[1] + (Math.sin(a) * v * 0.7 + dir[1] * 2) * u - 4.4 * u * u, p[2] + (rr(i * 7) - 0.4) * v * 0.6 * u], w: V3 = [Math.cos(a) * v + dir[0] * 2, Math.sin(a) * v * 0.7 + dir[1] * 2 - 8.8 * u, 0], k = 0.03 * (1 - t / dur); return <mesh key={i} geometry={GEO.capo} position={q} rotation={[0, 0, Math.atan2(w[1], w[0]) - PI / 2]} scale={[0.02 * s * (1 - t / dur), (0.05 + k * 2.2) * s, 0.02 * s]} renderOrder={6}><meshBasicMaterial color={i % 3 ? "#ffd25a" : "#fff6d0"} toneMapped={false} fog={false} /></mesh>; })}</>);
let LT: THREE.Texture | null = null;
const luaT = () => { if (LT) return LT; const cv = document.createElement("canvas"); cv.width = cv.height = 512; const g = cv.getContext("2d")!; g.fillStyle = "#fff7dc"; g.beginPath(); g.arc(256, 256, 250, 0, 7); g.fill(); g.save(); g.clip(); for (let i = 0; i < 16; i++) { g.fillStyle = "rgba(226,206,176,0.5)"; g.beginPath(); g.ellipse(512 * rr(i * 3 + 1), 512 * rr(i * 7 + 2), 22 + 56 * rr(i * 5), 18 + 44 * rr(i * 9), rr(i) * 3, 0, 7); g.fill(); } g.restore(); return (LT = new THREE.CanvasTexture(cv)); };
/** a lua, grande e baixa sobre o rio */
export const Lua: React.FC<{ p: V3; s: number; cam: V3; op?: number }> = ({ p, s, cam, op = 1 }) => { const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(new THREE.Vector3(...cam), new THREE.Vector3(...p), new THREE.Vector3(0, 1, 0))); return <><Halo p={p} s={s * 2.6} cam={cam} c="#b9b4ff" op={0.5 * op} o={1} /><mesh position={p} quaternion={q} scale={s} renderOrder={2}><circleGeometry args={[0.5, 64]} /><meshBasicMaterial map={luaT()} transparent opacity={op} fog={false} toneMapped={false} /></mesh></>; };

// ================= A MÃE =================
/** as mãos dela no turno: pretas de graxa (a mesma mão da cena 5c) */
export const MAE15: Def = MAE_PRETA;
/** ela na corda do lado do pilar: pés em `MP`, virada para ele e um pouco para a lente */
export const MP: V3 = [3.72, 7.74, 0.24], MRY = -1.12;
/** o parafuso que ela aperta, na chapa do nó (face da frente da treliça) */
export const PV: V3 = [3.0, 9.5, -0.17], PV2: V3 = [3.04, 9.196, -0.2];
/** a corda sai do cinto, sobe por trás da cabeça e dá a volta no banzo de cima */
export const Corda: React.FC<{ p?: V3; bal?: number; y1?: number }> = ({ p = MP, bal = 0, y1 = 13.05 }) => { const b: V3 = [p[0] + 0.33, p[1] + 0.86, p[2] - 0.05]; return (<><CaboP P={[[p[0] + 0.12, p[1] + 0.8, p[2] - 0.02], b, [b[0] + 0.05, b[1] + 0.5, b[2] - 0.02], [b[0] + 0.02 - bal * 0.5, (b[1] + y1) / 2, 0.1], [b[0] - bal, y1, 0.02]]} r={0.026} c="#edca86" m="corda" /><CaboP P={[[p[0] + 0.12, p[1] + 0.8, p[2] - 0.02], [p[0] + 0.26, p[1] + 0.5, p[2] - 0.02], [p[0] + 0.3 + bal * 0.4, p[1] + 0.05, p[2]], [p[0] + 0.3 + bal, p[1] - 0.42, p[2] + 0.02]]} r={0.026} c="#edca86" m="corda" /></>); };
/** a chave no parafuso `v`, cabo no ângulo `a` (rad, no plano da chapa); devolve também onde vai a mão */
export const punho = (v: V3, a: number, L = 0.4): V3 => [v[0] + L * Math.cos(a), v[1] + L * Math.sin(a), v[2] + 0.09];
export const chaveQ = (a: number) => new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, a + PI / 2));
/** ângulo da chave trabalhando: puxa com peso, volta leve; 1,1 s por volta */
export const roda = (t: number, T = 1.1) => { const q = (((t / T) % 1) + 1) % 1; return mix(-0.35, -1.25, sm(0.05, 0.5, q) - sm(0.62, 0.95, q)); };
export const MaeV: React.FC<{ c: Ctx; cam: Cam; at: (u: number) => St; q?: number; diz?: [number, number]; d?: Def; bal?: number; vida?: number; semCorda?: boolean }> = ({ c, cam, at, q = 1400, diz, d = MAE15, bal = 0, vida = 0.7, semCorda }) => { const s = at(c.tt); return <><V c={c} d={d} at={at} cam={cam.p} q={q} seed={2} vida={vida} diz={diz} /><Preso d={d} at={() => at(c.tt)} t={c.t} seed={2} vida={vida}>{(j) => <CordaMae d={d} j={j} bal={bal} semChave />}</Preso>{semCorda ? null : <Corda p={s.w.pos} bal={bal} />}</>; };
export { ns, kick, mix3, ease, viva, VIGA };
