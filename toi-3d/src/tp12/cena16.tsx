// 16 · Quintal e rua, sete da manhã (740,40 a 754,33) · 19 · Quarto, dez da noite (807,20 a 842,88) · e as duas lembranças do gramado que a 13 usa (13q, 13r). ESBOÇO
import React from "react";
import * as THREE from "three";
import { Cam, Ctx, Saida, Vivo } from "../v4/palco";
import { B, F, M, seq } from "../v4/cena-util";
import { PI, V3, cl, ease, kf, kf3, mix, sm } from "../v4/num";
import { P0, both, fala } from "../v4/util-l2";
import { GEO } from "../v4/malha";
import { LIA } from "../elenco/gente";
import { AvoE, GilE } from "../elenco/objetos-adultos";
import { HEROI_PIJAMA as HP } from "../pecas/roupa/pijama";
import { SaidaC } from "../cidade/cena";
import { PONTOS } from "../cidade/pontos";
import { Quase } from "../pecas/cachorro/quase";
import { GiganteNovo, MaoPapel } from "../pecas/oficio/gigante";
import { PeMeia } from "../pecas/miudos/miudos";
import { P, superficie } from "../pecas/formas";
import { JN, TAP } from "../pecas/quarto/medidas";
import { retalhosT } from "../pecas/quarto/cama-dele";
import { mat } from "../pecas/materia";
import { TampaPote } from "./coisas12";
import { RUA4 } from "./cena04";
import { Digno, LuzDigno, GRAMA, p02i2, p02i3 } from "./cena02";
import { Buraco, Pe, volta } from "./cena05";
import { PAPEL } from "./papel";
import { AVESSO, CHAO_Y, NOCHAO, cena, noQuarto, salta, CARA_TURMA } from "./util";

const SQ = 0.72;
// ------------------------------------------------ 16
/** a câmera da 4: as janelas abrem em onda */
const p16a = (c: Ctx): SaidaC => ({ arte: 2, cam: RUA4, acesa: 0.7 * ease("io", cl((c.tt - 0.2) / 1.8)), nos: null });
/** alguém estranha: mede com a mão aberta, inclina a cabeça */
const p16a2 = (c: Ctx): SaidaC => { const m = PONTOS.prefeitura.marcas[0].p, cam: Cam = { p: [m[0] + 1.7, 1.35, m[2] + 1.5], l: [m[0] - 0.1, 1.5, m[2] - 1.2], fov: 42 }; return { arte: 2, cam, foco: [m[0], 1.3, m[2]], faixa: 4, nos: <GilE at={(u) => ({ p: seq(u, [[0, [F.desconfia, { np: -0.25, nr: 0 }]], [0.35, [F.vesgo, { np: -0.25, nr: 0.35, m1: [0.1, 0.45, 0.9], h1: "aberta" }], 0.25], ...salta(0.95, 9, CARA_TURMA.gil[1], { m1: [0.1, 0.45, 0.9], h1: "aberta", nr: 0.3 })]), w: { pos: m, ry: PI - 0.55 } })} t={c.tt} t0={0} cam={cam.p} q={768} /> }; };
const H: V3 = [-175, 0, -80], GI: V3 = [H[0] + 0.4, 0, H[2] - 3.0]; // à esquerda da piscina, os pés em volta do buraco
/** o gigante sentado, joelhos no queixo */
const Sentado: React.FC<{ t: number; cab?: V3; m1?: [V3, V3] }> = ({ t, cab = [0.35, 0, 0.08], m1 = [[1.9, 2.2, 1.4], [0.9, 1.6, 2.5]] }) => <group position={GI} rotation={[0, -0.35, 0]}><GiganteNovo s={1.05} p={[0, -0.55, 0]} cab={[cab[0] + 0.02 * Math.sin(t * 1.3), cab[1], cab[2]]} m0={[[-1.9, 2.2, 1.4], [-0.75, 1.9, 2.3]]} m1={m1} />{[-1, 1].map((k) => <group key={k}><P geo={GEO.capo} p={[k * 0.75, 0.85, 1.85]} r={[0.35, 0, k * 0.1]} s={[0.95, 0.95, 0.95]} m="papel" c="#ffffff" /><P geo={GEO.sphM} p={[k * 0.8, 0.18, 2.35]} s={[0.8, 0.4, 1.2]} m="papel" c="#ffffff" /></group>)}</group>;
const p16b = (c: Ctx): SaidaC => { const { tt, t } = c, cam: Cam = { p: [-177.0 + 0.1 * tt, 1.8, -74.5], l: [-174.7, 2.0, -82], fov: 52 }; return { arte: 2, cam, foco: [-175, 2.2, -81], faixa: 10, nos: <><Buraco p={H} /><Sentado t={t} /><Vivo d={LIA} at={(u) => ({ p: seq(u, [[0, [F.alegre, { m1: [0.45, 0.7 + 0.12 * Math.sin(u * 13), 0.2], h1: "aberta" }]]]), w: { pos: [-176.1, 0, -78.2], ry: 2.2 } })} t={tt} t0={0} cam={cam.p} q={512} seed={2} /></> }; };
/** a mão de papel: fechada 0 .. 1 aberta, palma para cima; os dedos abrem um a um */
const MaoAbre: React.FC<{ a: number; children?: React.ReactNode }> = ({ a, children }) => <group><P geo={GEO.sphM} s={[0.8, 0.36, 0.72]} m="papel" c="#ffffff" />{[-0.27, -0.09, 0.09, 0.27].map((x, i) => { const k = ease("io", cl(a * 4 - i * 0.8)); return <group key={i} position={[x, 0.02, 0.28]} rotation={[mix(-2.5, -0.15, k), x * 0.5, 0]}><P geo={GEO.capo} p={[0, 0, 0.17]} r={[PI / 2, 0, 0]} s={[0.17, 0.2, 0.17]} m="papel" c="#ffffff" /></group>; })}<group position={[0.36, 0.04, 0]} rotation={[0, 0.9, mix(1.5, 0.2, cl(a * 2))]}><P geo={GEO.capo} p={[0.1, 0, 0]} r={[0, 0, PI / 2]} s={[0.17, 0.16, 0.17]} m="papel" c="#ffffff" /></group>{children}</group>;
const p16c = (c: Ctx): SaidaC => { const { tt, t } = c, a = cl((tt - 2.0) / 1.1), perto = tt > 2.6, mao: V3 = [-175.6, 0.72, -78.1], cam: Cam = perto ? { p: [mao[0] + 0.05, 1.45, mao[2] + 2.0], l: [mao[0] - 0.05, 0.86, mao[2]], fov: 40 } : { p: [mao[0] - 2.8, 1.0, mao[2] + 1.8], l: [mao[0] + 0.15, 0.95, mao[2] - 0.4], fov: 40 }; return { arte: 2, cam, foco: [mao[0], 0.85, mao[2]], faixa: perto ? 1.2 : 3, nos: <><Buraco p={H} /><Sentado t={t} cab={[0.6, 0.3, 0.1]} m1={[[1.5, 1.9, 2.4], [0.6, 1.0, 4.3]]} /><group position={mao} rotation={[0.1, -0.3, 0]} scale={1.1}><MaoAbre a={a}>{a > 0.25 ? <TampaPote p={[0, 0.2, 0.02]} r={[0, 0.4, 0]} s={2.0} /> : null}</MaoAbre></group>
  <Vivo d={AVESSO} {...fala((u) => ({ p: seq(u, [[0, [F.desconfia, { np: 0.1, nr: 0.15 }]], [2.7, [F.vesgo, { np: 0.35, nr: 0.15 }], 0.15]]), w: { pos: [mao[0] - 1.1, 0, mao[2] - 0.7], ry: 1.0 } }), c, [751.28, 752.15])} cam={cam.p} q={1024} seed={1} /><Quase p={[mao[0] + 1.0, 0, mao[2] + 0.1]} ry={-1.5} s={SQ} t={t} pose="senta" cab={[0.1, 0, 0.18]} f={{ sorri: -0.1, vesgo: tt > 2.7 ? 0.6 : 0 } as any} ore={[0.5, -0.3]} /></> }; };
const Y = { cidade: true, hora: 7.2, semGente: ["casa", "transito", "passeio"] };
export const CENA16 = cena([["16a1", 740.4, p16a, { cidade: true, hora: 7 }], ["16a2", 742.9, p16a2, { cidade: true, hora: 7 }], ["16b", 744.59, p16b, Y], ["16c", 749.48, p16c, Y]]);

// ------------------------------------------------ 13q, 13r · a hora do cocô, vista do lado de cá
const Gr = { cidade: true, lugar: "rua" as any, hora: 16, semGente: ["casa", "transito", "passeio"] };
/** de trás dele: o menino de costas, a rua, tudo que ele não está olhando */
const p13q1 = (c: Ctx): SaidaC => { const cam: Cam = { p: [7.7, 1.2, -3.3 + 0.05 * c.tt], l: [6.6, 0.74, -0.2], fov: 48 }; return { arte: 2, cam, foco: [6.6, 0.8, -0.3], faixa: 3, nos: <><Digno t={c.t} p={[7.05, 0, -0.3]} ry={-0.15} cab={[-0.1, -0.35, 0]} /><Vivo d={AVESSO} at={() => ({ p: P0(F.neutro, { np: -0.45, m0: M.lado }), w: { pos: [5.95, 0, -0.35], ry: 0.35 } })} t={c.tt} t0={0} cam={cam.p} q={768} seed={1} /></> }; };
const p13q2 = (c: Ctx): SaidaC => { const cam: Cam = { p: [7.2, 0.5, -2.1 - 0.04 * c.tt], l: [7.6, 0.8, -4.2], fov: 46 }; return { arte: 2, cam, foco: GRAMA, faixa: 2, luz: <LuzDigno />, nos: <Digno t={c.t} ry={-0.2} cab={[-0.16, -0.05, 0]} /> }; };
const p13r1 = (c: Ctx): SaidaC => p02i3(c, [[0, [F.neutro, { np: -0.45, ny: 0.35, m0: M.queixo, h0: "punho" }]], [1.9, [F.neutro, { np: -0.05, ny: 0.75, gy: -0.6, gx: 0.6, m0: M.queixo, h0: "punho" }], 0.18]]);
export const CENA13B = cena([["13q1", 612, p13q1, Gr], ["13q2", 615.6, p13q2, Gr], ["13r1", 619.17, p13r1, Gr], ["13r2", 621.75, p02i2, Gr]]);

// ------------------------------------------------ 19
const EL: V3 = [-0.62, 0, 0.72];
/** a colcha dele nos ombros: gola enrolada, ombro, queda com onda até o chão (o corpo sentado tem uns 27 cm; a cabeça fica de fora) */
const PERFIL: [number, number][] = [[0.128, 0.235], [0.122, 0.272], [0.15, 0.292], [0.19, 0.283], [0.225, 0.245], [0.252, 0.17], [0.29, 0.08], [0.345, 0.018], [0.375, 0.012]];
const manta = (() => { const g = superficie("manta12b", (u, w) => { const a = mix(-2.5, 2.5, u) + PI / 2 + PI, x = w * (PERFIL.length - 1), i = Math.min(PERFIL.length - 2, Math.floor(x)), k = x - i, s = k * k * (3 - 2 * k), r = mix(PERFIL[i][0], PERFIL[i + 1][0], mix(k, s, 0.5)) + (0.02 * Math.sin(u * 31) + 0.012 * Math.sin(u * 17 + 2)) * w * w; return [Math.cos(a) * r, mix(PERFIL[i][1], PERFIL[i + 1][1], mix(k, s, 0.5)) + 0.006 * Math.sin(u * 23) * (1 - w), Math.sin(a) * r * 0.95]; }, 110, 48, 0.014), U = g.attributes.uv as THREE.BufferAttribute; for (let i = 0; i < U.count; i++) U.setXY(i, U.getX(i) * 2.1, U.getY(i) * 0.5); return g; })();
/** ele no chão, de coberta nos ombros */
const noChao = (c: Ctx, cam: Cam, L: any[], ry = 0.9, q = 768, w: any = {}, diz?: [number, number]) => <><Vivo d={HP} {...fala((u) => ({ p: seq(u, L.map(([t0, ps, d]) => [t0, [...ps, NOCHAO], d]) as any), w: { pos: [EL[0], CHAO_Y, EL[2]] as V3, ry, ...w } }), c, diz)} cam={cam.p} q={q} seed={1} /><group position={EL} rotation={[0, ry, 0]}><P geo={manta} m={mat("algodao", "#ffffff", { map: retalhosT(), varia: 0.1, gasto: 0.2 })} /></group></>;
const DEITA = (t: number, x: any = {}) => <Quase p={[0.12, 0.02, 0.62]} ry={-0.75} s={SQ} t={t} pose="deita" cab={[0.2, -0.2, 0]} cabP={[0, -0.1, 0]} {...x} />;
const PENS = { m0: M.queixo, h0: "punho" as const };
/** a câmera da 5b: porta, janela… e, em «você», o olhar desce: a cama está vazia */
const p19a = (c: Ctx): Saida => { const { tt } = c, L = kf3(tt, [[0, [0.6, 0.9, 1.8]], [2.8, [0.6, 0.9, 1.8]], [3.3, [-2.7, 0.98, 1.12], "io"], [3.75, [-2.7, 0.98, 1.12]], [4.1, [JN.x, 1.3, -1.9], "io"], [4.6, [JN.x, 1.3, -1.9]], [4.95, [-1.7, 0.86, -1.2], "io"], [5.2, [-1.7, 0.86, -1.2]], [5.5, [EL[0], 0.62, EL[2]], "io"], [9, [EL[0], 0.62, EL[2]]]]), n = 3 * ease("io", cl(tt / 2.75)), gira = tt < 2.75, v = volta(n, 0.17, [0.56, 0, 0.6]), cam: Cam = gira ? { p: [-0.35, 2.55, 1.5], l: [0.14, 0, 0.12], fov: 47, roll: 0.06 } : { p: [TAP[0] + 0.25, 0.72, TAP[2] - 0.05], l: L, fov: kf(tt, [[2.8, 44], [3.3, 26], [3.75, 26], [4.1, 38], [4.95, 38], [5.5, 46]]) }; return noQuarto(c, cam, <>{gira ? <Quase p={v.p} ry={v.ry} s={SQ} t={c.t} pose="quatro" passo={[n * 22, 0.7]} cab={[0.25, 0.3, 0]} rabo={0.2} /> : null}{noChao(c, cam, [[0, [F.determinado]]], 1.4, 768, gira ? { pos: [EL[0] - 0.1, CHAO_Y, EL[2] + 0.04] } : {})}</>, { hora: "noite", q: { frente: !gira }, faixa: 3, boke: 0.6 }); };
const p19b = (c: Ctx): Saida => { const { tt, t } = c, cam: Cam = { p: [-0.15 + 0.03 * tt, 0.6, 2.85], l: [-0.2, 0.55, 0.65], fov: 39 }; return noQuarto(c, cam, <>{noChao(c, cam, [[0, [F.esperanca, { ny: 0.5 }]], [1.6, [F.determinado, { ny: 0.1, sh: 0.2 }], 0.3]], 0.5, 1024)}<Quase p={[0.25, 0.02, 0.62]} ry={-0.6} s={SQ} t={t} pose="senta" cab={[0, -0.3, 0.05]} ore={[0, -0.25]} rabo={0.2} /><Pe p={[-0.12, 0.09, 1.05]} r={[0, 0.7, 0]} /></>, { hora: "noite", foco: [-0.2, 0.6, 0.7], faixa: 1.1 }); };
const p19c = (c: Ctx): Saida => { const { tt, t } = c, cam: Cam = { p: [-0.27, 0.62, 2.45], l: [-0.16, 0.59, 0.68], fov: 37 }, h: V3 = [0.15 + 0.02 * Math.sin(tt * 3), 0.93, 0.76]; return noQuarto(c, cam, <>{noChao(c, cam, [[0, [F.fofo, { ny: 0.55, np: 0.05 }]]], 0.75, 1280, { w1: [h, 1] }, [816.5, 819.7])}<Quase p={[0.26, 0.02, 0.62]} ry={-0.75} s={SQ} t={t} pose="senta" cab={[0.12, -0.15, 0]} f={{ palp: 0.3, sorri: 0.4 }} ore={[0.2, -0.1]} /><Pe p={[-0.18, 0.09, 1.12]} r={[0, 0.7, 0]} /></>, { hora: "noite", foco: [-0.15, 0.7, 0.75], faixa: 0.8 }); };
/** o olho do risco verde: fecha, abre, mede, aceita */
const p19d = (c: Ctx): Saida => { const { tt, t } = c, pa = kf(tt, [[0, 0.1], [0.9, 0.2], [1.6, 1, "io"], [2.15, 1], [2.3, 0.05, "out"], [3.0, 0.05], [3.4, 1, "io"]]), cam: Cam = { p: [0.62, 0.46, 1.95], l: [-0.12, 0.34, 1.1], fov: 19 }; return noQuarto(c, cam, DEITA(t, { ry: 0.35, cab: [0.1, 0.15, 0], f: { palp: pa, gx: tt > 2.3 ? -0.5 : 0 } as any }), { hora: "noite", foco: [0.12, 0.4, 1.15], faixa: 0.35, boke: 1.6 }); };
/** do teto, igual a 01f: agora com o cachorro no tapete, e com o menino */
const p19e = (c: Ctx): Saida => { const { tt, t } = c, cam: Cam = { p: [0.0, 2.5 - 0.09 * tt, 1.15], l: [-0.1, 0, 0.55], fov: 44 }; return noQuarto(c, cam, <>{noChao(c, cam, [[0, [F.determinado, { np: 0.1, ny: 0.4 * Math.sin(tt * 0.9) }]]], 0.9)}{DEITA(t, { p: [0.12, 0.02 + 0.006 * Math.sin(t * 2), 0.62], f: { palp: 1, sorri: 0.4 } })}<Pe p={[-0.18, 0.09, 1.2]} r={[0, 0.7, 0]} /></>, { hora: "noite", foco: 2.3, faixa: 1.5 }); };
/** a ronda, agora nos olhos do menino: porta, janela, ele */
const p19f = (c: Ctx): Saida => { const { tt, t } = c, L = kf3(tt, [[0, [-2.7, 0.9, 0.9]], [0.8, [-2.7, 0.9, 0.9]], [1.2, [JN.x, 1.35, -1.9], "io"], [1.95, [JN.x, 1.35, -1.9]], [2.4, [0.2, 0.2, 0.9], "io"], [5, [0.2, 0.2, 0.9]]]), cam: Cam = { p: [EL[0] + 0.05, 0.72, EL[2] + 0.05], l: L, fov: kf(tt, [[0, 32], [0.8, 32], [1.2, 40], [1.95, 34], [2.4, 48]]) }; return noQuarto(c, cam, DEITA(t, { p: [0.35, 0.02, 0.75], f: { palp: 1, sorri: 0.4 } }), { hora: "noite", faixa: 3, boke: 0.6 }); };
/** o canto vazio, com um palmo de rodapé recortado */
const C19: V3 = [2.55, 0, 1.52];
const RASGO = superficie("rasgo19", (u, w) => { const x = mix(-0.17, 0.17, u) * (1 + 0.1 * Math.sin(w * 9)), topo = 0.25 + 0.022 * Math.sin(u * 19) + 0.014 * Math.sin(u * 47 + 1); return [x + (u < 0.5 ? -1 : 1) * 0.012 * Math.sin(w * 31), w * topo, 0]; }, 40, 24);
const Vao: React.FC = () => <mesh geometry={RASGO} position={[2.655, 0.004, C19[2]]} rotation={[0, -PI / 2, 0]}><meshBasicMaterial color={PAPEL} toneMapped={false} side={THREE.DoubleSide} /></mesh>;
const p19g = (c: Ctx): Saida => { const { tt, t } = c, canto = tt < 1.7, cam: Cam = canto ? { p: [0.7, 0.55, 1.62], l: [C19[0], 0.28, C19[2]], fov: 34 } : { p: [0.62, 0.62, 1.42], l: [EL[0] + 0.02, 0.6, EL[2]], fov: 30 }, late = tt > 2.78 && tt < 3.3; return noQuarto(c, cam, <><Vao />{noChao(c, cam, [[0, [F.neutro]], [1.75, [F.desconfia, { nr: 0 }]], [2.0, [F.desconfia, { nr: 0.4, np: 0.05 }], 0.3], [2.78, [F.determinado, { nr: 0.1, np: -0.15, mo: 0.9, mr: 0.6 }], 0.06], [3.1, [F.determinado, { nr: 0.1, np: 0 }], 0.1]], 1.15, 1280)}{DEITA(t, { f: { palp: 1 } })}</>, { hora: "noite", foco: canto ? C19 : [EL[0], 0.65, EL[2]], faixa: canto ? 1.4 : 0.8 }); void late; };
const p19h = (c: Ctx): Saida => { const { tt, t } = c, abana = tt > 2.2 && tt < 3.0 ? 1.2 : 0, cam: Cam = { p: [1.6, 0.5, 2.2 - 0.05 * tt], l: [-0.15, 0.42, 0.65], fov: 36 }; return noQuarto(c, cam, <>{noChao(c, cam, [[0, [F.determinado, { ny: 0.1 }]]], 1.2, 1024)}{DEITA(t, { rabo: abana, f: { palp: 1, sorri: 0.5 } })}<Pe p={[-0.18, 0.09, 1.2]} r={[0, 0.7, 0]} /></>, { hora: "noite", foco: [-0.2, 0.5, 0.75], faixa: 1.1 }); };
/** do branco do rodapé sai a mão pequena e põe no chão a outra meia */
const p19i = (c: Ctx): Saida => { const { tt } = c, u = ease("io", cl((tt - 0.2) / 0.75)), pousa = sm(0.85, 1.1, tt), v = ease("io", cl((tt - 1.2) / 0.45)), z = C19[2], xm = mix(mix(2.86, 2.27, u), 2.86, v), ym = mix(0.235, 0.205, pousa) + 0.02 * Math.sin(v * PI), xs = v > 0 ? 2.24 : xm - 0.03, cam: Cam = { p: [1.35, 0.4, 1.72], l: [2.42, 0.15, z - 0.02], fov: 32 }; return noQuarto(c, cam, <><Vao /><P geo={GEO.cyl} p={[(xm + 2.95) / 2 + 0.03, ym + 0.02, z - 0.01]} r={[0, 0, PI / 2]} s={[0.062, Math.max(0.04, 2.95 - xm), 0.062]} m="papel" c="#ffffff" /><group position={[xm, ym, z]} rotation={[0, 0, PI / 2 + 0.35]}><MaoPapel p={[0, 0, 0]} s={0.17} /></group><PeMeia p={[xs, v > 0 ? 0.035 : ym - 0.17, z + 0.03]} r={[PI / 2, 0, 0.2 + 0.12 * (1 - pousa) * Math.sin(tt * 9)]} s={0.17} /></>, { hora: "noite", foco: [2.3, 0.12, z], faixa: 0.7 }); };
export const CENA19 = cena([["19a", 807.2, p19a], ["19b", 812.84, p19b], ["19c", 816.51, p19c], ["19d", 820.22, p19d], ["19e", 823.65, p19e], ["19f", 829.38, p19f], ["19g", 832.89, p19g], ["19h", 837.53, p19h], ["19i", 841.1, p19i]]);
void AvoE; void B; void both;
