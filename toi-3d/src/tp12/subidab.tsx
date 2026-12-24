// As falas novas das cenas 7, 10, 11, 12, 16 e 18. Relógio NOVO (`voz/tempos2.json`): cada trecho entra 0,3 s antes da fala e o plano antigo volta sozinho
import React from "react";
import * as THREE from "three";
import { Cam, Ctx, Saida } from "../v4/palco";
import type { SaidaC } from "../cidade/cena";
import { NINGUEM } from "../cidade/cena";
import { poeHora } from "../cidade/materia";
import { Cidade } from "../cidade/Cidade";
import { CARTEIRO, DORRY, MAE_TEO, PADEIRO, PASSANTES } from "../cidade/moradores";
import { B, F, M, anda, corre, seq } from "../v4/cena-util";
import type { Pose } from "../v4/cena-util";
import { PI, V3, cl, ease, kf, mix, sm } from "../v4/num";
import { both } from "../v4/util-l2";
import { Luz7 } from "../v4/lugar-rua";
import { Carteira, DELE, LUGAR, Sala, TAB, senta } from "../v4/lugar-sala";
import { Fora, NA_MESA, Turma, luzSala, quieto } from "../v4/cena09";
import { DUDA, HEROI, TEO, TURMA } from "../elenco/gente";
import { GIL } from "../elenco/gente";
import { TADEU } from "../elenco/rivais";
import { GEO } from "../v4/malha";
import { Caixa, P } from "../pecas/formas";
import { PomboDorme } from "../pecas/bichos/aves";
import { HEROI_PIJAMA as HP } from "../pecas/roupa/pijama";
import { Quase } from "../pecas/cachorro/quase";
import { RACAS } from "../pecas/cachorro/racas";
import { CadernoTadeu } from "../pecas/parque/serio";
import { Onibus } from "../pecas/parque/onibus";
import { Caes } from "./caes";
import { Folha } from "./cena14";
import { Tomba } from "./cena05";
import { Carrinho, empurra } from "./coisas12";
import { Branco, Corta } from "./papel";
import { BoneDoTeo, Brinco, LuvaGoleiro, REGUA, ZELADOR } from "./patio6";
import { Escondido, Poste, camPoste } from "./subida";
import { Brilho, Gente, JD, JanelaDuda, Portao, QuaseCom, TapeteErguido, VAO, Via, arco, beira, doAvesso } from "./subidab-pecas";
import { AR_BRANCO, AVESSO, cena, noBranco, noQuarto } from "./util";

type R = keyof typeof RACAS;
const S = 0.72, V0: V3 = [0, 0, 0];
const [EX, EZ] = LUGAR(DELE);
/** a sala inteira; `semEu` tira o dono da carteira 6 */
const aula = (c: Ctx, cam: Cam, { nos, at, sem = [], de = "turma", eu, o }: { nos?: React.ReactNode; at?: (i: number, u: number) => Pose; sem?: number[]; de?: "frente" | "turma"; eu?: React.ReactNode; o?: Partial<Saida> }): Saida => ({ arte: 2, cam, vin: 0.24, ao: 0.3, luz: luzSala(cam.l, 5, de), ...o, nos: <><Sala t={c.t} fora={<Fora t={c.t} />} /><Turma c={c} cam={cam} at={at} sem={sem} q={320} />{eu}{nos}</> });
/** para onde vira a cabeça de quem senta em `i` e olha para `[x, z]` */
const vira = (i: number, x = EX, z = EZ): number => { const [a, b] = LUGAR(i); let y = Math.atan2(-(x - a), -(z - b)); if (y > PI) y -= 2 * PI; return cl(y, -1.25, 1.25); };
const olhar = (k: number) => ({ ny: k, cy: 0.35 * k });

// ================================================ 7
/** nem no tapete: ele ergue a beira, e embaixo só tem chão */
const p07x1 = (c: Ctx): Saida => { const { tt, t } = c, a = ease("out", cl((tt - 0.05) / 0.5)) * (1 - 0.12 * sm(1.35, 1.8, tt)), cam: Cam = { p: [-0.12, 0.6, 2.95 - 0.05 * tt], l: [-0.2, 0.6, 0.5], fov: 40 };
  return noQuarto(c, cam, <><TapeteErguido a={a} /><Gente d={AVESSO} c={c} cam={cam} q={1024} pos={[-1.22, 0, 0.66]} ry={PI / 2 - 0.12} w={{ w0: [beira(a, 0.17), 1], w1: [beira(a, -0.17), 1] }} L={[[0, [F.esperanca, { ag: 0.95, cp: 0.45, np: 0.35, nr: 0.1, gy: -0.8, h0: "punho", h1: "punho" }]], [0.7, [F.esperanca, { np: 0.5, nr: 0.3 }], 0.2], [1.25, [F.murcha, { np: 0.3, nr: 0.05, ny: 0.25, sh: -0.2 }], 0.25]]} />
    <Quase p={[0.82, 0.02, -0.1]} ry={-0.95} s={S} t={t} pose="senta" cab={[0.2, kf(tt, [[0, -0.15], [1.2, -0.15], [1.45, 0.95, "io"], [3, 0.95]]), 0.06]} f={{ gx: tt > 1.2 ? 0.7 : 0 }} ore={[-0.2, -0.2]} rabo={0.1} /></>, { hora: "manha", foco: [-0.75, 0.55, 0.7], faixa: 1.8, q: { sem: ["tapete"] } }); };
/** logo ele, que acha tudo: a fila de quem perdeu alguma coisa vai da carteira até a porta */
const RAVI0 = { ...TURMA[3], id: "ravi-sem", glasses: undefined };
const p07x2 = (c: Ctx): Saida => { const { tt } = c, cam: Cam = { p: [EX - 0.75, 1.3, EZ - 1.95 + 0.05 * tt], l: [EX + 1.35, 0.92, EZ + 1.0], fov: 45 };
  const L: [typeof TEO, number, number, any, any?][] = [[TEO, EX + 1.15, EZ + 0.35, [F.triste, { tears: 0, m0: [0.1, 0.55, 0.1], h0: "aberta", m1: [0.3, -0.2, 0.75], h1: "aberta" }], { semBone: true }], [RAVI0, EX + 1.95, EZ + 0.62, [F.vesgo, { m0: [0.1, 0.1, 0.95], m1: [0.05, -0.05 + 0.08 * Math.sin(tt * 6), 0.9], h0: "aberta", h1: "aberta" }]], [TURMA[5], EX + 2.7, EZ + 0.85, [F.murcha, { m1: [0.5, 0.45, 0.6], h1: "aberta" }]], [TURMA[0], EX + 3.4, EZ + 1.0, [F.esperanca, { m0: [0.0, 0.42, 0.12], h0: "pinca" }]], [TURMA[8], EX + 4.15, EZ + 1.15, [F.prosa, {}]], [TURMA[9], EX + 4.95, EZ + 1.35, [F.tedio, {}]], [TURMA[6], EX + 5.75, EZ + 1.6, [F.esperanca, { np: -0.15 }]]];
  return aula(c, cam, { sem: [1, 2, 3, 7, 8, 9, 13, 14], at: (i, u) => seq(u, [[0, [quieto(i), olhar(vira(i) * 0.7)]]]), o: { foco: [EX + 0.3, 1.0, EZ + 0.2], faixa: 2.6 },
    eu: <Gente d={AVESSO} c={c} cam={cam} q={1024} pos={V0} w={() => senta(EX, EZ, PI, { t: c.t, i: 6 })} L={[[0, [F.nervoso, NA_MESA, { ny: -1.0, cy: -0.25, np: -0.15, gx: -0.4, sweat: 0 }]], [1.0, [F.vergonha, NA_MESA, { ny: -0.1, cy: 0, np: 0, gx: 0.2, gy: 0, m0: [0.3, -0.15, 0.7], m1: [0.3, -0.15, 0.7], h0: "aberta", h1: "aberta", sh: 0.5 }], 0.3]]} />,
    nos: L.map(([d, x, z, p, e], i) => <Gente key={i} d={d} c={c} cam={cam} q={i < 3 ? 640 : 384} seed={i + 21} pos={[x, 0, z]} ry={-PI / 2 - 0.35 + 0.05 * Math.sin(i * 5)} L={[[0, [p[0], p[1], { nr: i > 3 ? 0.22 * (i % 2 ? 1 : -1) : 0 }]]]} {...e} />) }); };
const NO_PATIO = { cidade: true, semGente: ["escola"], hora: 12.2 };
/** o mesmo esconderijo: certo de que sumiu, espia um lado, espia o outro, e o topete cai */
const p07x3 = (c: Ctx): SaidaC => { const cam = camPoste(c.tt); return { arte: 2, cam, exp: 1.12, foco: [150, 0.9, -30.1], faixa: 1.6, nos: <><Poste /><Escondido c={c} cam={cam} L={[[0, [F.determinado, { gx: 0 }]], [0.6, [F.esperanca, { ny: 0.5, gx: 0.6 }], 0.15], [1.2, [F.murcha, { ny: -0.35, np: 0.12, tu: 1, sh: -0.2 }], 0.3]]} /></> }; };
/** de longe e do alto: um pátio inteiro, um poste, e ninguém */
const p07x4 = (c: Ctx): SaidaC => { const cam: Cam = { p: [142.6 - 0.1 * c.tt, 6.2, -16.5], l: [150.3, 0.9, -30.3], fov: 33 }; return { arte: 2, cam, exp: 1.12, foco: 16, faixa: 14, boke: 0.6, nos: <><Poste /><Gente d={AVESSO} c={c} cam={cam} q={384} pos={[150.02, 0, -30.32]} ry={0.06} L={[[0, [F.murcha, both([0.06, 0.3, 0.6], "aberta"), { tu: 1, f0: [0.03, 0, 0], f1: [0.03, 0, 0] }]], [0.9, [{ np: 0.3 }], 0.4]]} /><PomboDorme p={[150, 3.52, -29.9]} s={0.7} t={c.t} /></> }; };

// ================================================ 10
const CP: V3 = [-163.2, 0.05, -60.4], DUAS: V3[] = [[-172, -66, 9.5], [-156, -69.5, 8.5]];
const cachorrao = (c: Ctx, cam: Cam, d: any, nos: React.ReactNode, o: Partial<Saida> & { r?: number }): Saida => { const { r = 6, ...s } = o; poeHora(8, 40, { molha: 0 }); return { ...AR_BRANCO, cam, ao: 0.6, luz: <Luz7 hora="manha" alvo={[CP[0], 1.2, CP[2] + 1]} r={r} far={120} k={1} dir={[0.5, 0.9, 0.6]} />, nos: <><Branco y={-0.3} linha={3} longe={260} /><Corta discos={[...DUAS, [CP[0], CP[2], 1.7], [CP[0] + 0.1, CP[2] + 2.3, 1.15]]} jag={0.25} passo={1.0} filete={0.1}><Cidade cam={cam.p} t={40 + c.t} hora={8} semGente={NINGUEM} /></Corta><Quase raca={RACAS.sao} p={CP} s={1.5} t={c.t} pose="senta" seed={3} {...d} />{nos}</>, ...s }; };
/** nunca deixou ninguém chegar perto: o tamanho dos dois, e a mão que para no meio do caminho */
const p10x1 = (c: Ctx): Saida => { const { tt } = c, cam: Cam = { p: [CP[0] + 4.3, 1.05, CP[2] + 2.0 - 0.06 * tt], l: [CP[0], 1.25, CP[2] + 1.15], fov: 42 };
  return cachorrao(c, cam, { cab: [0.24, 0.05, 0], f: { palp: 0.18, sb: 0.2, si: 0.2 }, ore: [0.35, 0.35] }, <Gente d={HP} c={c} cam={cam} q={896} pos={[CP[0], 0.05, CP[2] + 2.75]} ry={PI} L={[[0, [F.nervoso, { sweat: 0, np: -0.35, cp: -0.05, m1: [0.2, -0.6, 0.3], h1: "aberta" }]], [0.3, [F.esperanca, { cp: 0.08, m1: [0.1, 0.05, 0.85] }], 0.9, "io"], [1.65, [F.nervoso, { sweat: 0, cp: -0.02, m1: [0.12, -0.02, 0.62] }], 0.25]]} />, { foco: [CP[0], 1.2, CP[2] + 1.8], faixa: 4, boke: 1.0 }); };
/** hoje, abaixa a cabeça: até o peito dele, e fecha os olhos */
const p10x2 = (c: Ctx): Saida => { const { tt } = c, u = ease("io", cl((tt - 0.1) / 1.25)), cam: Cam = { p: [CP[0] + 3.1, 0.95, CP[2] + 1.75 - 0.05 * tt], l: [CP[0] + 0.05, 0.86, CP[2] + 1.5], fov: 38 }, nz = CP[2] + mix(1.0, 1.76, u), ny = mix(1.55, 0.7, u);
  return cachorrao(c, cam, { cab: [mix(0.24, 0.3, u), 0.05, 0], cabP: [0, -0.68 * u, 0.42 * u], f: { palp: kf(tt, [[0, 0.18], [1.1, 0.25], [1.75, 1, "io"], [4, 1]]), vesgo: 0, sorri: 0.15 * u }, ore: [mix(0.35, -0.25, u), mix(0.35, -0.25, u)] }, <Gente d={HP} c={c} cam={cam} q={1024} pos={[CP[0], 0.05, CP[2] + 2.34]} ry={PI} w={{ w0: [[CP[0] + 0.2, Math.min(0.95, ny + 0.12), nz + 0.02], sm(0.55, 1.2, tt)], w1: [[CP[0] - 0.2, Math.min(0.95, ny + 0.12), nz + 0.02], sm(0.55, 1.2, tt)] }} L={[[0, [F.espanto, { np: -0.2, ...both([0.12, 0.05, 0.6], "aberta") }]], [1.2, [F.neutro, { np: 0.2, gy: -0.4, mc: 0.25, a0: 0.4, a1: 0.4, ...both([0.05, 0.05, 0.65], "aberta") }], 0.5, "io"]]} />, { foco: [CP[0] + 0.1, 0.8, CP[2] + 1.9], faixa: 1.3, boke: 1.5, r: 4 }); };

// ================================================ 11
/** a beira da janela dela, borrada na frente da lente: madeira embaixo, cortina de um lado */
const Peitoril: React.FC<{ cam: Cam; t: number }> = ({ cam, t }) => { const p = new THREE.Vector3(...cam.p), q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(p, new THREE.Vector3(...cam.l), new THREE.Vector3(0, 1, 0))), h = 1.5 * Math.tan((cam.fov * PI) / 360); return <group position={cam.p} quaternion={q}><Caixa s={[1.2, 0.07, 0.12]} p={[0, -h - 0.012, -1.5]} rd={0.015} m="madeiraPintada" c="#fff0d8" />{[0, 1, 2].map((i) => <P key={i} geo={GEO.cyl} p={[-h * 1.78 - 0.012 + i * 0.026 + 0.004 * Math.sin(t * 1.3 + i), 0, -1.48 - 0.012 * (i % 2)]} s={[0.036, 0.8, 0.036]} m="algodao" c="#ffb45e" />)}</group>; };
/** da janela dela, no terceiro andar: a rua cedo, e o que ele traz na boca */
const volta11 = (c: Ctx, z0: number, o: { boca?: React.ReactNode; naCabeca?: React.ReactNode; cab?: V3 }): SaidaC => { const z = z0 - 1.5 * c.tt, cam: Cam = { p: [46.4, 12.6, -37.4], l: [36.6, 0.95, z0 - 0.55 - 1.2 * c.tt], fov: 12.5 }; return { arte: 2, cam, exp: 1.2, foco: [36.6, 0.9, z], faixa: 6, boke: 1.4, nos: <><Peitoril cam={cam} t={c.t} /><QuaseCom p={[36.6, 0.05, z]} s={1.1} ry={PI} t={c.t} pose="quatro" passo={[c.t * 6.4, 0.6]} cab={o.cab ?? [-0.1, -0.5, 0]} rabo={0.35} ore={[0.1, 0.1]} f={{ sorri: 0.2 }} boca={o.boca} naCabeca={o.naCabeca} /></> }; };
const p11x1 = (c: Ctx) => volta11(c, -27.6, { boca: <LuvaGoleiro p={[0, 0.02, 0.05]} r={[0.35, 0, PI - 0.12 + 0.1 * Math.sin(c.t * 6)]} s={0.95} /> });
const p11x2 = (c: Ctx) => volta11(c, -28.4, { naCabeca: <BoneDoTeo p={[0.03, 0.14, -0.03]} r={[-0.12, 0.35, -0.16]} s={1.02} />, cab: [-0.05, -0.55, 0.06] });
/** «com o meu brinco»: a orelha dela, e o brinco de volta no lugar */
const ORELHA: V3 = [-0.55, -0.22, 0.02];
const p11x3 = (c: Ctx): Saida => { const { tt } = c, cam: Cam = { p: [0.62, 1.55, 0.6 - 0.04 * tt], l: [JD[0] - 0.08, JD[1] - 0.04, JD[2] + 0.1], fov: 24 }, k = Math.max(0, Math.sin(cl((tt - 0.55) / 0.5) * PI)); return noBranco(cam, <JanelaDuda c={c} cam={cam} q={1280} diz={[569.69, 570.83]} w={{ w0: [[-0.33, -0.2, -0.12], 1] }} cabeca={<group position={ORELHA}><Brinco s={2.1} r={[0, -0.5, 0.12 * Math.sin(c.t * 5)]} /><Brilho p={[-0.02, -0.14, 0.05]} k={k} /></group>} L={[[0, [F.sorriso, { ny: 0.35, np: 0.05, nr: 0.12, gx: -0.2, gy: -0.3, h0: "pinca", m1: [0.2, -0.34, 0.6], h1: "solta" }]], [0.9, [F.sagaz, { ny: 0.25, gx: -0.3, gy: -0.4 }], 0.25]]} />, { foco: [JD[0] - 0.2, JD[1], JD[2] + 0.1], faixa: 0.8, r: 2.4, alvo: JD, chao: { y: -0.1 } }); };
/** na terça ela já sabia: o pátio inteiro olha para um lado, e ela olha para nós */
const p11x4 = (c: Ctx): SaidaC => { const { tt } = c, cam: Cam = { p: [149.0, 1.12, -26.3 - 0.12 * tt], l: [149.45, 1.0, -30], fov: 38 }, L: [number, number, number][] = [[0, 148.05, -29.9], [1, 147.35, -30.7], [5, 148.75, -31.2], [6, 150.55, -30.7], [3, 151.25, -30.1], [9, 149.75, -31.9], [4, 151.0, -31.6]];
  return { arte: 2, cam, exp: 1.12, foco: [149.35, 1.0, -29.1], faixa: 1.4, boke: 1.3, nos: <><Poste />{L.map(([k, x, z], i) => <Gente key={k} d={TURMA[k]} c={c} cam={cam} q={448} seed={i + 31} pos={[x, 0, z]} ry={0.75 + 0.12 * Math.sin(i * 7)} L={[[0, [[F.espanto, F.desconfia, F.espanto, F.prosa, F.desconfia, F.espanto, F.desconfia][i], { ny: 0.45, np: -0.05 }, i % 3 === 0 ? { m1: M.boca, h1: "aberta" } : i % 3 === 1 ? { m0: M.cruz, m1: M.cruzB, h0: "punho", h1: "punho" } : {}]]]} />)}
    <Gente d={DUDA} c={c} cam={cam} q={1024} seed={4} pos={[149.4, 0, -29.0]} ry={-0.1} w={{ w0: [[149.03, 0.86, -28.86], 1] }} cabeca={<group position={ORELHA}><Brinco s={2.1} r={[0, -0.4, 0.1 * Math.sin(c.t * 5)]} /></group>} L={[[0, [F.neutro, { ny: 0.75, gx: 0.6, h0: "pinca" }]], [0.55, [F.sagaz, { ny: 0, gx: 0, nr: 0.08 }], 0.3, "io"]]} /></> }; };
// ---- o buraco do tamanho de um ônibus
/** o carrinho quase na horizontal: o cabo sobe até onde a mão dele chega */
const LEV = 0.35, CY = 0.614, CZ = 0.953;
const empurraJa = (t: number, z: number) => { const b = empurra(t, z); return { p: b.p, w: { ...b.w, w0: [[-0.27, CY, z + CZ], 1], w1: [[0.27, CY, z + CZ], 1] } }; };
const LUZ_VIA = { r: 18, faixa: 24, boke: 0.5, chao: { y: -2.2, linha: 2.6, longe: 210 } };
/** as duas margens: serrilha de tesoura nas pontas */
const Margens: React.FC = () => <><Corta dir={[0, 0, -1]} ate={0} jag={0.3} passo={0.7} filete={0.05}><Via z0={-0.8} z1={44} /></Corta><Corta dir={[0, 0, 1]} ate={-VAO} jag={0.3} passo={0.7} filete={0.05}><Via z0={-60} z1={-VAO + 0.8} /></Corta></>;
const Onib: React.FC<{ t: number }> = ({ t }) => <Onibus p={[0, 0.02, -0.55]} s={1.13} t={t} dentro={0} longe linha={0} farol={0} />;
/** falta um pedaço: some a rua com o ônibus em cima; o lápis mede o vão */
const p11x5 = (c: Ctx): Saida => { const { tt, t } = c, z = 21 - 5 * tt, e = empurraJa(t, z), some = cl((tt - 0.55) / 0.5), mede = cl((tt - 1.75) / 0.75), cam: Cam = { p: [2.7, 3.9, z + 5.4], l: [-0.35, 0.75, z - 3.4], fov: 44 };
  return noBranco(cam, <><Margens />{some < 1 ? <Corta u={some} dir={[0, 0, 1]} de={-VAO - 0.5} ate={0.5} jag={0.3} passo={0.7} filete={0.06}><Via z0={-VAO - 0.4} z1={0.4} /><Onib t={t} /></Corta> : null}{mede > 0 ? <Corta volta u={mede} tom={0.4} dir={[0, 0, -1]} de={0} ate={VAO} jag={0.2} passo={0.6} filete={0}><Onib t={t} /></Corta> : null}
    <Carrinho p={[0, 0.03 * Math.abs(Math.sin(t * 13)), z]} lev={LEV} anda={-z} /><Gente d={AVESSO} c={c} cam={cam} q={512} pos={V0} w={e.w} L={[[0, [...e.p, F.determinado]]]} />{NA_LAJE.slice(0, 5).map((q, i) => <CaoLaje key={i} q={q} t={t} de={0} />)}</>, { alvo: [0, 0.5, z - 6], foco: [0, 0.8, z - 2], ...LUZ_VIA }); };
/** ele não freia */
const p11x6 = (c: Ctx): Saida => { const { tt, t } = c, z = 14 - 7 * tt, e = empurraJa(t, z), y = 0.03 * Math.abs(Math.sin(t * 13)), cam: Cam = { p: [0.62, 1.12, z - 1.55], l: [0.02, 0.92, z + 1.2], fov: 34 };
  return noBranco(cam, <><Margens /><Carrinho p={[0, y, z]} lev={LEV} anda={-z} /><Gente d={AVESSO} c={c} cam={cam} q={1280} pos={V0} w={e.w} L={[[0, [...e.p, F.nervoso, { sweat: 0, gy: -0.5, np: 0.1 }]], [0.3, [F.determinado, { gy: 0, np: 0.02, cp: 0.16 }], 0.15]]} /></>, { alvo: [0, 0.8, z + 1], foco: [0, 1.0, z + 1.2], ...LUZ_VIA, r: 5, faixa: 1.0, boke: 1.8 }); };
/** quem espera no alto: [raça, x, altura da laje, z, tamanho] */
const NA_LAJE: [R, number, number, number, number][] = [["farofa", -7.4, 1.9, -2.6, 1.5], ["sao", -8.6, 3.2, -6.6, 1.75], ["dalmata", -7.2, 2.2, -10.4, 1.45], ["caramelo", -10.4, 4.6, -14.4, 1.6], ["poodle", -8.0, 2.5, 1.6, 1.4], ["lobo", -11.6, 5.4, -0.6, 1.6], ["preto", -12.6, 6.2, -9.4, 1.6], ["pirata", -10.6, 3.6, 5.4, 1.5]];
/** um cachorro na laje dele: sentado até `de`, depois de pé num pulinho */
const CaoLaje: React.FC<{ q: (typeof NA_LAJE)[number]; t: number; de?: number; tt?: number; ry?: number; cab?: V3 }> = ({ q: [r, x, y, z, s], t, de = 0, tt = 9, ry = PI / 2, cab = [0.15, 0, 0] }) => { const u = tt - de, pe = u > 0; return <group position={[x, y, z]}><Quase raca={RACAS[r]} p={[0, 0.34 * Math.sin(cl(u / 0.28) * PI), 0]} s={s} ry={ry} t={t} pose={pe ? "quatro" : "senta"} cab={cab} ore={pe ? [0.6, 0.6] : [0, 0]} f={{ sb: pe ? 0.8 : 0, abre: pe ? 0.35 : 0, sorri: 0.1 }} rabo={0} seed={x} /><P geo={GEO.cyl} p={[0, -0.14, 0]} s={[3.1, 0.28, 3.1]} m="concreto" c="#d9d2c6" /><P geo={GEO.cyl} p={[0, -0.42, 0]} s={[2.7, 0.3, 2.7]} m="tijolo" c="#e0a184" /></group>; };
/** quarenta cachorros ficam de pé, em onda; lá embaixo, pequeno, ele corre */
const FUNDO: V3[] = Array.from({ length: 34 }, (_, i) => [-19 + (i % 12) * 3.5 + 0.9 * Math.sin(i * 5), 6.4 + 3.0 * Math.floor(i / 12) + 0.8 * Math.sin(i * 3), -30 - 7 * Math.floor(i / 12)]);
const p11x7 = (c: Ctx): Saida => { const { tt, t } = c, z = 2.6 - 5 * tt, e = empurraJa(t, z), cam: Cam = { p: [1.5, 0.95, 8.4 - 0.2 * tt], l: [0.2, 3.5, -8], fov: 42 }, FR: (typeof NA_LAJE)[number][] = [["sao", -4.9, 1.5, -5.0, 2.1], ["farofa", -1.7, 3.7, -9.5, 2.0], ["lobo", 1.9, 4.3, -11, 2.1], ["dalmata", 4.5, 2.2, -6.4, 1.9], ["caramelo", 7.5, 0.9, -4.0, 1.8], ["poodle", 6.0, 6.0, -12.5, 2.2], ["preto", -6.6, 5.4, -11.5, 2.2]];
  return noBranco(cam, <><group position={[0, 0, -13]}><Margens /></group>{FR.map((q, i) => <CaoLaje key={i} q={q} t={t} tt={tt} de={0.22 + 0.13 * i} ry={-0.05 * q[1]} cab={[0.38, 0, 0]} />)}<Caes onde={FUNDO.map(([x, y, w], i) => [x, y + 0.7 * Math.sin(cl((tt - 0.5 - i * 0.028) / 0.26) * PI) + (tt > 0.6 + i * 0.028 ? 0.45 : 0), w])} olha={() => [0, 0, 6]} k={2.1} />{FUNDO.map(([x, y, w], i) => <P key={i} geo={GEO.cyl} p={[x, y - 0.14, w]} s={[3, 0.28, 3]} m="concreto" c="#d9d2c6" />)}
    <Carrinho p={[0, 0, z]} lev={LEV} anda={-z} /><Gente d={AVESSO} c={c} cam={cam} q={512} pos={V0} w={e.w} L={[[0, [...e.p, F.determinado, { np: -0.25 }]]]} /></>, { alvo: [0, 3, -7], foco: [0, 4, -9], ...LUZ_VIA, r: 16 }); };
/** a rua nasce no ar, debaixo da roda, e ele atravessa */
const p11x8 = (c: Ctx): Saida => { const { tt, t } = c, z = 1.9 - 5.6 * tt, h = (q: number) => (q < 0 && q > -VAO ? arco(q) : 0), yr = h(z - 0.66), yp = h(z + 1.32), a = Math.atan2(yr - yp, 1.98), y0 = mix(yp, yr, 2 / 3), mao = (k: number): V3 => { const cy = CY, cz = CZ; return [k * 0.27, y0 + cy * Math.cos(a) - cz * Math.sin(a), z + cy * Math.sin(a) + cz * Math.cos(a)]; }, frente = -(z - 0.66) + 1.5, u = cl((frente + 0.3) / (VAO + 2.6)), e = corre(t * 13, 1), cz0 = mix(-0.4, -10.4, tt / 2.5), cam: Cam = { p: [6.9, 0.45, cz0 - 0.7], l: [-0.4, 1.6, cz0], fov: 46 };
  return noBranco(cam, <><Margens />{frente > 0 ? <Corta volta u={u} dir={[0, 0, -1]} de={0} ate={VAO + 0.8} jag={0.24} passo={0.5} filete={0.05} faixas={[0.8, 0.9]}><Via k="arco" h={arco} z0={-VAO - 0.5} z1={0.5} /></Corta> : null}
    <group position={[0, y0, z]} rotation={[a, 0, 0]}><Carrinho lev={LEV} anda={-z} /></group><Gente d={AVESSO} c={c} cam={cam} q={1024} pos={[0, yp, z + 1.32]} ry={PI} w={{ w0: [mao(-1), 1], w1: [mao(1), 1] }} L={[[0, [e, F.determinado, { cp: 0.2 }]], [0.85, [F.alegre, { cp: 0.05, np: -0.12, ny: -0.35 }], 0.25], [2.0, [F.determinado, { np: 0, ny: 0 }], 0.2]]} />
    {NA_LAJE.map((q, i) => <CaoLaje key={i} q={q} t={t} tt={tt + 1} cab={[0.18, cl(Math.atan2(z - q[3], 8) * -1, -0.7, 0.7), 0]} />)}</>, { alvo: [-2, 1, z], foco: [0, 1.4, z + 0.8], ...LUZ_VIA, faixa: 12 }); };

// ================================================ 12
/** onde nenhuma pessoa pisou: a rua acaba no calcanhar, e o primeiro passo amassa o papel */
const p12x1 = (c: Ctx): Saida => { const { tt } = c, u = ease("io", cl((tt - 1.25) / 0.6)), cam: Cam = { p: [3.6, 3.5 + 0.12 * tt, -7.4], l: [0.2, 0.25, 0.9], fov: 46 };
  return noBranco(cam, <><Corta dir={[0, 0, -1]} ate={-0.8} jag={0.4} passo={0.7} filete={0.06}><Via z0={-0.8} z1={30} /></Corta>
    {u > 0.85 ? <group position={[-0.09, 0.004, -0.72]}>{Array.from({ length: 11 }, (_, i) => { const a = (i / 11) * PI * 2, r = 0.2 + 0.035 * Math.sin(i * 7); return <Caixa key={i} p={[r * 0.75 * Math.cos(a), 0.008, r * Math.sin(a)]} s={[0.13, 0.012, 0.06]} r={[0.5 * Math.sin(a), -a, 0.5 * Math.cos(a)]} rd={0.004} m="papel" c="#fffdf6" />; })}</group> : null}
    <Gente d={AVESSO} c={c} cam={cam} q={768} pos={[0, mix(0, -0.02, u), mix(0.12, -0.32, u)]} ry={PI} L={[[0, [F.nervoso, { sweat: 0, np: 0.35, gy: -0.8, m0: M.lado, m1: M.lado, h0: "aberta", h1: "aberta", ny: 0 }]], [0.5, [F.espanto, { np: -0.05, ny: 0.35, gy: 0 }], 0.35], [1.25, [{ f0: [0.03, 0.14, 0.42] as V3, np: 0.3 }], 0.3], [1.65, [F.determinado, { f0: [0.03, 0, 0.12] as V3, np: 0.05, ny: 0.1 }], 0.3]]} /></>, { alvo: [0, 0.4, 0.5], r: 8, foco: [0, 0.8, 0], faixa: 9, boke: 0.8, chao: { y: -0.02, linha: 1.4, longe: 90 } }); };

// ================================================ 16
/** ele, o carrinho e o Quase de carona, andando para `ry` (0 = para −z); o zero é o meio do carrinho */
const Carona: React.FC<{ c: Ctx; cam: Cam; p: V3; ry?: number; anda: number; L: any[]; cab?: V3; q?: number; f?: any }> = ({ c, cam, p, ry = 0, anda: m, L, cab = [0.05, 0, 0], q = 768, f }) => { const e = empurraJa(c.t, 0); return <group position={p} rotation={[0, ry, 0]}><Carrinho lev={LEV} anda={m} /><Quase p={[0, 0.42, 0]} s={S} ry={PI} t={c.t} pose="senta" cab={cab} rabo={0.5} ore={[0.1, 0.1]} f={{ sorri: 0.4, ...f }} /><Gente d={AVESSO} c={c} cam={cam} q={q} pos={V0} w={e.w} L={L.map(([a, ps, ...r]: any[], i: number) => [a, i ? ps : [anda(m * 3.4, 0.9), ...ps], ...r])} /></group>; };
/** a cidade acordou e ninguém sabe: passam por ele, e por cima de um retalho de papel que ficou para trás */
const p16x1 = (c: Ctx): SaidaC => { const { tt } = c, x = -135.4 - 1.5 * tt, cam: Cam = { p: [-141.0, 1.4, 6.9], l: [-136.2, 0.95, 3.5], fov: 42 };
  const G: [any, number, number, number, any][] = [[PASSANTES[0], -138.3, 4.62, 1, [F.dormindo, { m1: [0.1, 0.35, 0.6], h1: "punho" }]], [PASSANTES[2], -132.6, 4.6, -1, [F.tedio, {}]], [PASSANTES[1], -131.6, 2.75, -1, [F.prosa, { ny: 0.2 }]], [CARTEIRO, -140.2, 2.6, 1, [F.sorriso, { ny: -0.2 }]]];
  return { arte: 2, cam, foco: [x + 0.6, 0.95, 3.8], faixa: 3, nos: <><Carona c={c} cam={cam} p={[x, 0, 3.75]} ry={PI / 2} anda={1.5 * tt} L={[[0, [F.sorriso, { ny: -0.35, gx: -0.4 }]], [0.8, [F.sagaz, { ny: 0.45, gx: 0.3 }], 0.3]]} q={896} />
    <group position={[-137.3, 0.02, 4.55]} rotation={[0, 0.6, 0]}><Corta discos={[[0, 0, 0.34]]} jag={0.06} passo={0.2} filete={0.02}><mesh rotation={[-PI / 2, 0, 0]} receiveShadow><planeGeometry args={[1, 1]} /><meshStandardMaterial color="#fffdf4" roughness={0.9} /></mesh></Corta></group>
    {G.map(([d, gx, gz, s, p], i) => <Gente key={i} d={d} c={c} cam={cam} q={512} seed={i + 41} pos={[gx + s * 1.25 * tt, 0, gz]} ry={(s * PI) / 2} L={[[0, [anda(tt * 7 + i * 2, 0.9), ...p]]]} />)}</> }; };
/** só a Duda, e os cachorros: as duas cabeças acompanham juntas */
const DP: V3 = [-161.7, 0.14, -53.35];
const p16x2 = (c: Ctx): SaidaC => { const { tt, t } = c, x = -160.9 - 3.1 * tt, cam: Cam = { p: [-162.3, 1.2, -59.7], l: [-161.3, 0.98, -53.3], fov: 22 }, a = Math.atan2(x + 0.7 - DP[0], -57.5 - DP[2]) - PI, k = cl(Math.atan2(Math.sin(a), Math.cos(a)), -0.95, 0.95);
  return { arte: 2, cam, foco: [DP[0], 1.0, DP[2]], faixa: 1.6, boke: 1.5, nos: <><Carona c={c} cam={cam} p={[x, 0.02, -57.5]} ry={PI / 2} anda={3.1 * tt} L={[[0, [F.determinado]]]} />
    <Gente d={DUDA} c={c} cam={cam} q={1024} seed={4} pos={DP} ry={PI} L={(u) => [[0, [F.espanto, { ny: 0.95 * k, cy: 0.2 * k, m1: M.peito, h1: "aberta" }]], [1.15, [F.fofo, { m1: M.peito }], 0.4], [1.75, [F.sagaz, { ny: 0.9 * k }], 0.3]]} cabeca={<group position={ORELHA}><Brinco s={2.1} r={[0, -0.4, 0.1 * Math.sin(t * 5)]} /></group>} />
    <Quase raca={RACAS.canudo} p={[DP[0] + 0.95, 0.14, DP[2] + 0.05]} ry={PI} s={0.62} t={t} pose="senta" cab={[-0.05, k, 0]} ore={[0.35, 0.35]} rabo={0.6} /></> }; };
/** em cada portão, um sentado, esperando: cada cabeça vira quando a roda passa */
const PORTOES: [R, number, number, number][] = [["farofa", -160.4, -61.3, 0.95], ["sao", -156.0, -61.2, 1.35], ["pirata", -151.2, -61.3, 0.95], ["dalmata", -146.4, -61.3, 1.0], ["lobo", -141.6, -61.3, 1.05], ["poodle", -136.6, -61.3, 1.0], ["caramelo", -157.4, -53.1, 1.0], ["preto", -152.2, -53.1, 1.0], ["pingo", -147.0, -53.1, 0.95], ["canudo", -141.8, -53.1, 0.95]];
const Guardas: React.FC<{ t: number; x: number; z?: number; so?: (i: number) => boolean }> = ({ t, x, z = -57.6, so = () => true }) => <>{PORTOES.map(([r, px, pz, s], i) => { if (!so(i)) return null; const sul = pz > -57, ry = sul ? PI : 0, a = Math.atan2(x - px, z - pz) - ry, y = cl(Math.atan2(Math.sin(a), Math.cos(a)), -1.05, 1.05); return <React.Fragment key={i}><Portao p={[px, 0.14, pz]} ry={ry} c={["#fff8ea", "#ffe0a8", "#d9ecff", "#ffd6d0"][i % 4]} /><Quase raca={RACAS[r]} p={[px, 0.14, pz]} ry={ry} s={s} t={t} pose="senta" cab={[-0.02, y, 0]} ore={[0.2, 0.2]} seed={i * 3} /></React.Fragment>; })}</>;
const p16x3 = (c: Ctx): SaidaC => { const { tt, t } = c, x = -152.6 - 1.75 * tt, cam: Cam = { p: [x - 4.5, 1.5, -54.95], l: [x + 1.3, 0.95, -58.4], fov: 50 }; return { arte: 2, cam, foco: [x + 0.4, 1.0, -57.6], faixa: 9, boke: 0.9, nos: <><Carona c={c} cam={cam} p={[x, 0.02, -57.6]} ry={PI / 2} anda={1.75 * tt} L={[[0, [F.sorriso, { ny: -0.6, gx: -0.4 }]], [1.3, [F.espanto, { ny: 0.7, gx: 0.5, mo: 0.15 }], 0.35], [2.5, [F.fofo, { ny: 0, gx: 0 }], 0.35]]} cab={[0.05, 0.5 * Math.sin(tt * 1.6), 0]} q={896} /><Guardas t={t} x={x} /></> }; };
/** «é para você», na orelha dele: o Quase fica parado, e fecha os olhos */
const CX: V3 = [-166, 0.02, -59.35];
const p16x4 = (c: Ctx): SaidaC => { const { tt, t } = c, cam: Cam = { p: [-168.75 + 0.05 * tt, 1.32, -58.85], l: [-166.0, 1.24, -59.7], fov: 29 }; return { arte: 2, cam, foco: [CX[0] - 0.2, 1.3, CX[2] - 0.3], faixa: 0.8, boke: 1.7, nos: <><group position={CX} rotation={[0, PI / 2, 0]}><Carrinho /><Quase p={[0, 0.42, 0]} s={S} ry={PI} t={t} pose="senta" cab={[kf(tt, [[0, 0.0], [0.5, 0.12, "io"], [9, 0.12]]), 0.12, kf(tt, [[0, 0], [0.7, 0.16, "io"], [9, 0.16]])]} cabP={[0, -0.05, 0]} ore={[kf(tt, [[0, 0], [0.35, 0.7, "out"], [9, 0.55]]), 0.05]} f={{ palp: kf(tt, [[0, 0.05], [1.7, 0.1], [2.5, 0.85, "io"], [3.3, 0.85], [3.7, 0.25, "io"]]), sorri: 0.15 }} rabo={0} /></group>
    <Gente d={AVESSO} c={c} cam={cam} q={1280} diz={[852.17, 853.54]} pos={[-166.05, 0.17, -60.2]} ry={0.05} w={{ w0: [[-166.22, 0.6, -59.74], 1], w1: [[-165.86, 1.12, -59.86], 1] }} L={[[0, [F.fofo, { cp: 0.1, np: 0.02, nr: 0.05, h0: "solta", h1: "aberta", o0: 0.7, o1: 0.7 }]], [1.75, [F.sorriso, { cp: 0.06 }], 0.4]]} /><Guardas t={t} x={-166} z={-59.4} so={(i) => i !== 9} /></> }; };

// ================================================ 18
const AV = (i: number) => doAvesso(TURMA[i]);
const DUDA_AV = doAvesso(DUDA, { c: "#ffb9a3", fio: "#fff6e2" }), TEO_AV = doAvesso(TEO, { c: "#ffe2a6", fio: "#e8453b" }), GIL_AV = doAvesso(GIL, { c: "#9a4a68", miolo: "#ef8a3c" }), ZEL_AV = doAvesso(ZELADOR, { c: "#bfe6c6", fio: "#ff8a1f" });
const NaCarteira: React.FC<{ c: Ctx; cam: Cam; i: number; d: typeof DUDA; L: any[]; q?: number }> = ({ c, cam, i, d, L, q = 512 }) => { const [x, z] = LUGAR(i); return <><Carteira p={[x, 0, z]} i={i} /><Gente d={d} c={c} cam={cam} q={q} seed={i * 1.7 + 1} pos={V0} w={() => senta(x, z, PI, { t: c.t, i, y: i === 13 ? -0.03 : 0.14 })} L={L} /></>; };
/** quem senta em cada lugar, agora do avesso */
const daCarteira = (i: number) => (i === 13 ? TEO_AV : i === 7 ? DUDA_AV : AV((i * 3 + 1) % 10));
/** a câmera do dia do zero, igual: a turma inteira vira, e ninguém ri */
const p18x1 = (c: Ctx): Saida => { const cam: Cam = { p: [EX + 0.25, 1.25, EZ - 0.5], l: [1.2, 0.8, 1.9], fov: 58 }, cara = (i: number) => [F.neutro, F.esperanca, { ...F.neutro, a0: 0.5, a1: 0.5, b0: 0.3, b1: 0.3, o0: 1.05, o1: 1.05 }, { ...F.triste, tears: 0.15, mc: -0.15 }][i % 4]; return aula(c, cam, { sem: [1, 7], at: (i, u) => { const k = vira(i); return seq(u, [[0, quieto(i)], [0.35, [cara(i), NA_MESA, olhar(k)], 0.12], [2.3, [{ np: i % 3 ? 0 : 0.12, mc: 0.3 }, i === 13 ? { m0: M.peito, h0: "aberta" } : {}], 0.5]]); }, o: { foco: 3, faixa: 4 }, nos: <NaCarteira c={c} cam={cam} i={7} d={DUDA_AV} q={768} L={[[0, [F.neutro, NA_MESA]], [0.35, [F.sorriso, NA_MESA, olhar(vira(7))], 0.12], [1.9, [F.sagaz], 0.4]]} /> }); };
/** ela lê em voz alta, escondida atrás da folha: só as orelhas, vermelhas. Na última linha, a folha desce */
const DL: V3 = [0.34, 0, -2.0];
const p18x2 = (c: Ctx): Saida => { const { tt } = c, d = ease("io", cl((tt - 2.75) / 0.45)), treme = 0.006 * Math.sin(c.t * 31) * (1 - d), y = mix(1.1, 0.68, d), z = DL[2] + mix(0.42, 0.46, d), cam: Cam = { p: [0.86, 1.22, 0.9 - 0.06 * tt], l: [0.26, 1.0, -2.0], fov: 30 }, FX = DL[0] + 0.12;
  return aula(c, cam, { de: "frente", sem: [3, 7, 8], at: (i, u) => seq(u, [[0, [quieto(i), olhar(vira(i, DL[0], DL[2]))]]]), o: { foco: [DL[0], 1.05, DL[2] + 0.2], faixa: 1.0, boke: 1.5 }, eu: <Gente d={HEROI} c={c} cam={cam} q={512} pos={V0} w={() => senta(EX, EZ, PI, { t: c.t, i: 6 })} L={[[0, [F.fofo, NA_MESA, olhar(-0.5)]]]} />,
    nos: <><Gente d={DUDA_AV} c={c} cam={cam} q={1280} seed={4} pos={DL} ry={0.12} w={{ w0: [[FX - 0.2, y - 0.12, z], 1], w1: [[FX + 0.2, y - 0.12, z - 0.03], 1] }} L={[[0, [F.vergonha, { np: 0.1, sh: 0.55, blush: 1, gy: -0.5, h0: "pinca", h1: "pinca" }]], [1.3, [{ nr: 0.06, gy: -0.2 }], 0.3], [2.8, [F.sorriso, { np: 0.02, sh: 0.25, blush: 1, gy: 0 }], 0.35]]} cabeca={[-1, 1].map((k) => <P key={k} geo={GEO.sphM} p={[k * 0.515, -0.06, 0.0]} s={[0.085, 0.215, 0.155]} m="pele" c="#ff6a5e" />)} /><Folha p={[FX + treme, y, z + 0.03]} r={[-0.12 - 0.5 * d, 0.1, 0.03 + treme * 3]} s={0.55} /></> }); };
/** depois do recreio, a turma inteira entra de blusa do avesso */
const p18x3 = (c: Ctx): Saida => { const { tt } = c, cam: Cam = { p: [1.15, 1.3, 0.75], l: [4.5, 0.95, 2.6], fov: 44 }, L = [0, 4, 9, 8, 5, 1, 6]; return aula(c, cam, { sem: [3, 4, 7, 8, 9, 12, 13, 14], at: (i, u) => seq(u, [[0, [quieto(i), olhar(vira(i, 4, 2.6))]]]), o: { foco: [3.4, 1.0, 2.3], faixa: 2.6 },
  nos: L.map((k, i) => { const s = 1.25 * tt - i * 0.92 + 1.15, x = 5.15 - s, z = 2.7 - 0.55 * sm(0.4, 2.8, s); return x > 7.6 ? null : <Gente key={k} d={AV(k)} c={c} cam={cam} q={i < 4 ? 768 : 448} seed={i + 51} pos={[x, 0, z]} ry={-PI / 2 - 0.28 * sm(0.2, 1.8, s)} L={[[0, [anda(s * 5.4 + i * 2, 0.9), [F.sagaz, F.sorriso, F.neutro, F.sorriso, F.sagaz, F.alegre, F.fofo][i], i % 3 === 1 ? { m1: M.nuca, h1: "aberta" } : {}, { ny: i % 2 ? 0.3 : -0.1 }]]]} />; }) }); };
/** no mesmo batente, um de cada vez */
const batente = (d: typeof TEO, y: number, L: any[], ex: any = {}) => (c: Ctx): Saida => { const { tt } = c, u = ease("out", cl((tt + 0.12) / 0.45)), cam: Cam = { p: [2.95, y + 0.02, 1.75], l: [4.62, y, 2.62], fov: ex.fov ?? 40 }; return aula(c, cam, { sem: [3, 4, 8, 9, 13, 14], o: { foco: [4.55, y, 2.55], faixa: 1.0, boke: 1.4 }, nos: <><Gente d={d} c={c} cam={cam} q={1280} seed={7} pos={[mix(5.6, 4.62, u), 0, 2.62]} ry={(v) => -PI / 2 - mix(0, 0.62, ease("io", cl((v - 0.05) / 0.4)))} L={L} />{ex.nos}</> }); };
const p18x4 = batente(TEO_AV, 1.32, [[0, [F.determinado, { m0: M.quadril, m1: M.quadril, h0: "punho", h1: "punho", cp: -0.06, np: -0.08 }]], [0.35, [F.sagaz], 0.2]]);
const p18x5 = batente(GIL_AV, 1.45, [[0, [F.neutro]], [0.4, [F.sagaz, { np: 0.05, m0: [0.0, -0.05, 0.42], h0: "punho", m1: [0.0, -0.05, 0.42], h1: "punho" }], 0.3]], { fov: 42 });
const p18x6 = batente(ZEL_AV, 1.4, [[0, [F.sorriso, {}]], [0.35, [F.alegre, { m1: [0.45, 0.62, 0.3], h1: "aberta", nr: 0.1 }], 0.25]], { fov: 42 });
/** ele avisa um por um, baixinho: a mão em concha, e o segredo passa adiante */
const p18x7 = (c: Ctx): Saida => { const { tt } = c, v = ease("io", cl((tt - 0.75) / 0.5)), [X1, Z1] = LUGAR(7), x = mix(X1 - 0.62, X1 + 0.98, v), z = Z1 - 0.02 - 0.42 * Math.sin(v * PI), cam: Cam = { p: [mix(0.15, 1.05, v), 1.35, -1.55], l: [mix(-0.1, 0.95, v), 1.05, 0.8], fov: 38 }, ouve = (t0: number, k: number) => [[0, [F.neutro, NA_MESA]], [t0, [F.espanto, NA_MESA, { nr: 0.1, ny: 0 }], 0.1], [t0 + 0.55, [F.neutro, { np: 0.4, gy: -0.8 }], 0.2], [t0 + 1.0, [k ? F.sagaz : F.sorriso, NA_MESA, { np: 0, gy: 0 }], 0.25]];
  return aula(c, cam, { sem: [1, 2, 3, 7, 8, 11, 12, 13], o: { foco: [x + 0.3, 1.1, Z1], faixa: 1.4 }, nos: <>{[7, 8].map((i) => <NaCarteira key={i} c={c} cam={cam} i={i} d={daCarteira(i)} q={896} L={ouve(i === 7 ? 0.05 : 1.1, i % 2)} />)}{[11, 12, 13].map((i) => <NaCarteira key={i} c={c} cam={cam} i={i} d={daCarteira(i)} L={[[0, [F.neutro, NA_MESA, olhar(vira(i, x, z))]]]} />)}
    <Gente d={HEROI} c={c} cam={cam} q={1024} pos={[x, 0, z]} ry={PI / 2 + 0.1} L={(u) => { const w = u > 0.75 && u < 1.25 ? 1 : 0; return [[0, [w ? anda(u * 12, 0.7) : {}, F.fofo, { cp: 0.22 - 0.2 * w, np: 0.05, mo: 0.14 * Math.abs(Math.sin(u * 15)) * (1 - w), m0: [-0.02, 0.3, 0.72], h0: "aberta", m1: [0.2, -0.4, 0.3], h1: "solta" }]]]; }} /></> }); };
/** ninguém desvira: o Teo responde por todos, e a fileira responde com ele */
const p18x8 = (c: Ctx): Saida => { const [X, Z] = LUGAR(13), cam: Cam = { p: [X - 0.5, 1.4, Z - 2.75], l: [X - 0.3, 1.05, Z], fov: 46 }, n = 0.55 * Math.sin(cl((c.tt - 0.12) / 0.85) * 2 * PI) * (c.tt < 0.97 ? 1 : 0); return aula(c, cam, { sem: [6, 7, 8, 9, 2, 3, 4, 11, 12, 13, 14], o: { foco: [X, 1.15, Z], faixa: 1.2 }, nos: [11, 12, 13, 14].map((i) => <NaCarteira key={i} c={c} cam={cam} i={i} d={daCarteira(i)} q={i === 13 ? 1024 : 640} L={[[0, [i === 13 ? F.determinado : F.sagaz, i === 13 ? { m0: M.cruz, m1: M.cruzB, h0: "punho", h1: "punho", o0: 0.6, o1: 0.6 } : NA_MESA, { ny: n * (i === 13 ? 1 : 0.8) }]]]} />) }); };
/** na saída, tem fila no portão dele */
const FILA: [any, number?][] = [[TADEU], [TEO_AV], [DUDA_AV], [AV(0)], [GIL_AV], [AV(3)], [ZEL_AV], [AV(6)], [CARTEIRO], [AV(5)], [MAE_TEO], [AV(8)], [PADEIRO], [AV(9)], [DORRY]];
const PT: V3 = [-169.9, 0.14, -61.55];
const Fila: React.FC<{ c: Ctx; cam: Cam; x0: number; n?: number; de?: number }> = ({ c, cam, x0, n = FILA.length, de = 0 }) => <>{FILA.slice(de, n).map(([d], j) => { const i = j + de, espia = i % 3 === 1 ? 0.16 : i % 3 === 2 ? -0.14 : 0; return <Gente key={i} d={d} c={c} cam={cam} q={i < 3 ? 896 : i < 7 ? 512 : 320} lod={i > 6 ? 1 : 0} seed={i + 61} pos={[x0 + i * 0.86, 0.14, PT[2] + 0.1 + espia]} ry={-PI / 2 + 0.12 * Math.sin(i * 5)} L={i ? [[0, [[F.sorriso, F.esperanca, F.alegre, F.sagaz][i % 4], { nr: espia * 1.4, ny: 0.15 * Math.sin(i * 3 + c.tt * 0.8), sh: 0.2 }, i % 4 === 2 ? both(M.peito, "aberta") : {}]]] : [[0, [REGUA, F.neutro]]]} />; })}</>;
const p18x9 = (c: Ctx): SaidaC => { const { tt, t } = c, cam: Cam = { p: [-171.5 + 0.1 * tt, 1.6, -58.3], l: [-167.7, 1.0, -61.75], fov: 44 }; return { arte: 2, cam, foco: [-167.6, 1.1, -61.3], faixa: 9, boke: 0.8, nos: <><Fila c={c} cam={cam} x0={-168.75} /><Quase raca={RACAS.sao} p={[-168.75 + 15.4 * 0.86, 0.14, PT[2] + 0.1]} ry={-PI / 2} s={1.35} t={t} pose="senta" cab={[-0.05, 0.25, 0]} rabo={0.8} /><group position={[PT[0] - 0.6, PT[1], PT[2] + 0.1]} rotation={[0, PI / 2, 0]}><Tomba t={t} olha={0.5} q={{ passo: [t * 9, 0.25] }} /></group><Gente d={HEROI} c={c} cam={cam} q={640} pos={[-169.55, 0.14, PT[2] - 0.75]} ry={0.5} L={[[0, [F.espanto, { ny: 0.6, gx: 0.5, m1: M.nuca, h1: "aberta" }]], [1.2, [F.fofo, { ny: 0.5 }], 0.4]]} /></> }; };
/** a barriga dele, no sol: pata no ar, língua de fora, e a perna que chuta sozinha */
const p18x10 = (c: Ctx): SaidaC => { const { tt, t } = c, b: V3 = [PT[0], PT[1], PT[2] + 0.15], cam: Cam = { p: [b[0] - 0.1, 1.3, b[2] + 2.6 - 0.05 * tt], l: [b[0] + 0.3, 0.76, b[2] - 0.2], fov: 40 }, g = 0.07 * Math.sin(tt * 15), top = b[1] + 0.66; return { arte: 2, cam, foco: [b[0], 0.85, b[2]], faixa: 1.3, boke: 1.3, nos: <><group position={b} rotation={[0, PI / 2, 0]}><Tomba t={t} olha={0.75} q={{ passo: [t * 24, 0.3], rabo: 1 }} /></group>
    <Gente d={HEROI} c={c} cam={cam} q={1024} pos={[b[0] - 0.12, 0.14, b[2] - 0.72]} ry={0.05} w={{ w0: [[b[0] - 0.2 + g, top, b[2] - 0.12], 1], w1: [[b[0] + 0.02 - g, top, b[2] - 0.08], 1] }} L={[[0, [F.alegre, { ag: 0.3, cp: 0.2, np: 0.2, h0: "aberta", h1: "aberta" }]], [1.1, [F.fofo, { np: 0.12, ny: 0.4 }], 0.3]]} /><Fila c={c} cam={cam} x0={-168.3} n={6} /></> }; };
/** o Tadeu é o primeiro: coça com uma mão, segura a tabela com a outra, e a sobrancelha entrega */
const p18x11 = (c: Ctx): SaidaC => { const { tt, t } = c, b: V3 = [PT[0], PT[1], PT[2] + 0.15], cam: Cam = { p: [b[0] + 0.5 - 0.04 * tt, 1.4, b[2] + 2.35], l: [b[0] + 0.05, 0.95, b[2] - 0.5], fov: 38 }, g = 0.05 * Math.sin(tt * 9), top = b[1] + 0.67, cad: V3 = [b[0] + 0.5, 1.0, b[2] - 0.36]; return { arte: 2, cam, foco: [b[0] + 0.1, 1.2, b[2] - 0.65], faixa: 1.1, boke: 1.4, nos: <><group position={b} rotation={[0, PI / 2, 0]}><Tomba t={t} olha={0.75} q={{ passo: [t * 24, 0.25], rabo: 1 }} /></group>
    <Gente d={TADEU} c={c} cam={cam} q={1280} seed={5} pos={[b[0] + 0.12, 0.14, b[2] - 0.86]} ry={0.05} w={{ w0: [[b[0] - 0.12 + g, top, b[2] - 0.14], 1], w1: [[cad[0] + 0.02, cad[1] - 0.05, cad[2] - 0.05], 1] }} L={[[0, [F.neutro, { ag: 0.35, cp: 0.2, np: 0.3, h0: "aberta", h1: "aberta" }]], [0.9, [F.neutro, { ny: 0.5, np: 0.35, gx: 0.4 }], 0.25], [1.75, [F.sorriso, { ny: -0.05, np: 0.12, gx: 0, mc: 0.55, mw: 0.5 }], 0.5, "io"]]} /><CadernoTadeu p={cad} r={[0.75, -0.25, 0]} s={1.05} aberto lapis={false} />
    <Gente d={HEROI} c={c} cam={cam} q={768} pos={[b[0] - 0.95, 0.14, b[2] - 0.55]} ry={0.75} L={[[0, [F.sorriso, { ny: 0.4, np: 0.05 }]], [1.7, [F.fofo, {}], 0.3]]} /><Fila c={c} cam={cam} x0={-168.9} de={1} n={7} /></> }; };
void B;

const DIA = { cidade: true, semGente: ["casa", "transito", "passeio"] }, TARDE = { ...DIA, hora: 16.4 }, SETE = { ...DIA, hora: 7.3 };
export const SUBIDAB = cena([
  ["07x1", 410.5, p07x1], ["07x2", 415.5, p07x2], ["07x3", 430.0, p07x3, NO_PATIO], ["07x4", 431.75, p07x4, NO_PATIO],
  ["10x1", 513.5, p10x1], ["10x2", 515.95, p10x2],
  ["11x1", 565.4, p11x1, { cidade: true, hora: 6.5, semGente: NINGUEM }], ["11x2", 568.2, p11x2, { cidade: true, hora: 7.4, semGente: NINGUEM }], ["11x3", 569.55, p11x3], ["11x4", 571.1, p11x4, NO_PATIO],
  ["11x5", 616.4, p11x5], ["11x6", 620.05, p11x6], ["11x7", 621.3, p11x7], ["11x8", 623.2, p11x8], ["12x1", 634.75, p12x1],
  ["16x1", 844.1, p16x1, { cidade: true, hora: 7.3 }], ["16x2", 846.0, p16x2, SETE], ["16x3", 848.3, p16x3, SETE], ["16x4", 852.0, p16x4, SETE],
  ["18x1", 913.35, p18x1], ["18x2", 921.95, p18x2], ["18x3", 925.6, p18x3], ["18x4", 929.15, p18x4], ["18x5", 930.05, p18x5], ["18x6", 931.25, p18x6], ["18x7", 932.8, p18x7], ["18x8", 934.8, p18x8],
  ["18x9", 936.0, p18x9, TARDE], ["18x10", 938.5, p18x10, TARDE], ["18x11", 940.4, p18x11, TARDE],
]);
void TAB;
