// O palco principal do TP3: a rua de casa. Mundo em metros (x leste, y cima, z sul): a rua corre em x, z −57,6; a casa dele fica ao norte, telhado a 3,6 m. A escada de corda pende da ponte; o cabo frouxo cruza a rua atrás dela; a cama cai a leste.
import React from "react";
import { Cx, Seg, TM } from "./t3";
import { CaboN, CasaN, EscadaVoN, PostesN, arte2 } from "./novo";
import { GEO, Traco, toonM } from "../v4/malha";
import { PI, V3, add3, cl, mix, rnd, sm } from "../v4/num";
import { AVO, GIL, MAE, NORA } from "../elenco/gente";
import { AvoE, GilE, Mae, NoraE } from "../elenco/objetos-adultos";
import { Def, F, Pose, PoseP, World, seq } from "../v4/atuar";
import { both } from "../v4/util-l2";
import { PADEIRO, PREFEITO } from "../cidade/moradores";
import { CasaDeles } from "../v4/lugar-rua";
import { CLX, CamaLia } from "../v4/lugar-lia";
import { EscadaCorda } from "./coisas";
import { Prado, Tapete } from "./prado";
import { Quem } from "./palco3";

/** o prefeito como a cidade o viu no domingo: pijama listrado, barra verde (ninguém repara) */
export const PREF_PIJ: Def = { ...PREFEITO, id: "tp3-prefeito", top: "#a9cbf7", topD: "#6f9be0", legs: "#a9cbf7", shoe: "#4fae52", kind: "pj", paint: "listras" };
export { PADEIRO };
export const CASA3: V3 = [-172, 0, -66], ESC: V3 = [-169.4, 0, -57.6], CAMA3: V3 = [-161.6, 0.08, -55.6], P1: V3 = [-178.6, 6.4, -61.6], P2: V3 = [-160.6, 6.4, -58.6];
/** onde o tênis do Teo (e quem mora nele) descansa, no meio do mato; aparece na cena 2 e é achado na 13 */
export const TENIS3: V3 = [-158.4, 0.16, -54.2];
/** ficha de corpo de quem é componente (para medir onde a mão chega) */
export const defDe = (d: Quem): Def => (typeof d !== "function" ? d : (d as unknown) === AvoE ? AVO : (d as unknown) === GilE ? GIL : (d as unknown) === NoraE ? NORA : MAE); void Mae;
/** ponto do cabo frouxo: `u` 0 (poste oeste) .. 1 (poste leste); `b` = barriga em metros */
export const noCabo = (u: number, t: number, b = 3.1): V3 => { const k = 1 - Math.abs(2 * u - 1) ** 2.6; return [mix(P1[0], P2[0], u), mix(P1[1], P2[1], u) - b * k + 0.03 * k * Math.sin(t * 2.3 + u * 5), mix(P1[2], P2[2], u) + 0.05 * k * Math.sin(t * 1.3)]; };
export const Cabo3: React.FC<{ t: number; b?: number; c?: string }> = ({ t, b, c = "#3a3560" }) => arte2() ? <CaboN no={(u) => noCabo(u, t, b)} /> : <Traco.Provider value={0.012}>{Array.from({ length: 26 }, (_, i) => <Seg key={i} a={noCabo(i / 26, t, b)} b={noCabo((i + 1) / 26, t, b)} r={0.036} c={c} />)}</Traco.Provider>;
/** os dois postes de madeira remendados, com degraus e um ninho */
export const Postes3: React.FC = () => arte2() ? <PostesN ps={[P1, P2]} /> : <Traco.Provider value={0.016}>{[P1, P2].map((p, k) => <group key={k} position={[p[0], 0, p[2]]}><Seg a={[0, 0, 0]} b={[0, p[1] + 0.35, 0]} r={0.13} c="#9a6237" /><Cx s={[1.7, 0.16, 0.18]} p={[0, p[1] + 0.02, 0]} c="#a96c3c" rd={0.03} mk="body" />{[-0.65, 0.65].map((x) => <TM key={x} geo={GEO.sph} c="#f3efe2" p={[x, p[1] + 0.19, 0]} s={[0.17, 0.22, 0.17]} />)}{Array.from({ length: 9 }, (_, i) => <Seg key={i} a={[0, 1.2 + i * 0.52, 0]} b={[i % 2 ? 0.36 : -0.36, 1.24 + i * 0.52, 0]} r={0.035} c="#d6924a" />)}{[1.7, 3.5].map((y, i) => <TM key={i} geo={GEO.tor} c={["#e8453b", "#ffc42e"][(i + k) % 2]} p={[0, y, 0]} r={[PI / 2, 0, 0]} s={[0.31, 0.31, 1.4]} />)}</group>)}</Traco.Provider>;
/** a frente da casa, com a porta de baixo tomada pela hera e um capacho no telhado */
export const Casa3: React.FC<{ t: number }> = ({ t }) => arte2() ? <CasaN p={CASA3} t={t} /> : (<Traco.Provider value={0.014}><group position={CASA3}><CasaDeles t={t} semCorreio />{Array.from({ length: 34 }, (_, i) => { const x = -3 + 5.8 * rnd(i * 3.1), h = 0.3 + 1.7 * rnd(i * 7.7) * (0.35 + 0.65 * Math.abs(Math.sin(x * 1.3))); return <TM key={i} geo={GEO.sph} c={["#4fae52", "#3f9c5a", "#62bd4e"][i % 3]} p={[x, h * 0.55, 0.14 + 0.1 * rnd(i)]} s={[0.55 + 0.4 * rnd(i * 5), h, 0.3]} ol={0.8} />; })}</group></Traco.Provider>);
/** a escada fixa da avó: do telhado até um palmo do mato; ela senta no último degrau. Origem = o último degrau, no mundo */
export const DEGRAU: V3 = [-175.2, 0.62, -61.9];
export const EscadaVo: React.FC<{ t?: number }> = ({ t = 0 }) => { if (arte2()) return <EscadaVoN p={DEGRAU} t={t} />; const T: V3 = [-175.2, 3.5, -65.6], n = 9; return <Traco.Provider value={0.013}>{[-0.5, 0.5].map((k) => <Seg key={k} a={[T[0] + k, T[1], T[2]]} b={[DEGRAU[0] + k, DEGRAU[1] - 0.04, DEGRAU[2] + 0.05]} r={0.055} c="#a96c3c" />)}{Array.from({ length: n + 1 }, (_, i) => { const u = i / n, p: V3 = [T[0], mix(T[1], DEGRAU[1], u), mix(T[2], DEGRAU[2], u)]; return <Cx key={i} s={[1.12, 0.06, 0.34]} p={p} c={["#d6924a", "#c67f3a", "#e2a45a"][i % 3]} r={[0, 0, 0.02 * (rnd(i * 3) - 0.5)]} rd={0.02} mk="body" />; })}{[-0.5, 0.5].map((k) => [0.25, 0.75].map((u) => <Seg key={`${k}${u}`} a={[T[0] + k, mix(T[1], DEGRAU[1], u), mix(T[2], DEGRAU[2], u)]} b={[T[0] + k, mix(T[1], DEGRAU[1], u) + 0.75, mix(T[2], DEGRAU[2], u)]} r={0.03} c="#d6924a" />))}{[-0.5, 0.5].map((k) => <Seg key={`c${k}`} a={[T[0] + k, T[1] + 0.7, T[2]]} b={[DEGRAU[0] + k, DEGRAU[1] + 1.0, DEGRAU[2] - 0.7]} r={0.03} c="#edca86" />)}</Traco.Provider>; };
/** a escada de corda que ele jogou da ponte; o último degrau fica a 1,36 m do chão */
export const TOPO: V3 = [-169.4, 5.15, -57.75], ULT = 1.36;
export const Escada3: React.FC<{ t: number; vento?: number; solta?: number }> = ({ t, vento = 0.03, solta }) => <EscadaCorda a={TOPO} b={[ESC[0], ULT - 0.06, ESC[2]]} t={t} vento={vento} solta={solta} l={0.6} passo={0.316} />;
/** a cama dela no meio das flores, com o lençol que serviu de paraquedas */
export const CamaDela: React.FC<{ p?: V3; ry?: number; corpo?: number; colcha?: boolean }> = ({ p = CAMA3, ry = -0.5, corpo = 1, colcha }) => <group position={p} rotation={[0, ry, 0]}><group position={[-CLX, 0, 0.75]}><CamaLia corpo={corpo} colcha={colcha} /></group></group>;

/** o chão embaixo da escada: trevo e capim curto, denso, para o pé descer num lugar que dá vontade */
export const Relva: React.FC<{ t: number; r?: number; em?: [number, number]; /** onde o capim fica rente (na frente da lente) */ limpa?: V3[] }> = ({ t, limpa, em = [ESC[0] + 0.5, ESC[2] + 1.4], r = 3.2 }) => { const x: [number, number] = [em[0] - r, em[0] + r], z: [number, number] = [em[1] - r, em[1] + r]; return <><Tapete p={[em[0], 0.03, em[1]]} s={[2 * r, 2 * r]} /><Prado t={t} c={{ x, z, y: 0.015, flores: Math.round(5 * r * r), capim: Math.round(190 * r * r), alt: [0.07, 0.14], altCapim: [0.05, 0.13], cabeca: 0.22, mistura: [0.1, 0.8, 0, 0, 0.1], seed: 5, traco: 0.004, clareira: limpa }} /></>; };
/** pétalas e folhinhas que sobem de um ponto que anda: `em(t)` = onde está a coisa agora */
export const Petalas: React.FC<{ t: number; em: (t: number) => V3; n?: number; vida?: number; h?: number; s?: number; /** centro da cabeça de quem está no meio: a pétala some antes de encostar no rosto */ foge?: V3 }> = ({ t, em, n = 26, vida = 0.9, h = 0.9, s: S0 = 1, foge }) => <>{Array.from({ length: n }, (_, i) => { const T = vida * (0.7 + 0.6 * rnd(i)), fase = t / T + rnd(i * 3.1), k = Math.floor(fase), u = fase - k, s = rnd(k * 13 + i * 7), o = em(t - u * T), a = s * 6.28, r = 0.25 + 0.75 * u * (0.4 + rnd(k + i)), P: V3 = [o[0] + r * Math.cos(a), 0.55 + h * (2.6 * u - 2.3 * u * u) * (0.6 + 0.7 * rnd(i + k)), o[2] + r * Math.sin(a)], S = S0 * (foge ? sm(0.42, 0.62, Math.hypot(P[0] - foge[0], P[1] - foge[1], P[2] - foge[2])) : 1); if (S < 0.02 || o[1] < -1) return null; return <TM key={i} geo={GEO.sphL} c={["#ffffff", "#ffd23f", "#ff7fc0", "#6fd05e", "#ff5f5f", "#a98bff"][(k * 3 + i) % 6 < 0 ? 0 : (k * 3 + i) % 6]} p={P} r={[t * 7 + i, t * 5 + i * 2, 0]} s={[0.11 * S * (1 - u * 0.5), 0.075 * S * (1 - u * 0.4), 0.016]} ol={0.35} />; })}</>;
export type S3p = { p: Pose; w: World };
export const TAPA: PoseP = { m1: [-0.36, 0.27, 0.66], h1: "aberta", e1: 0.3 };
/** pendurado no cabo no ponto `u`: a mão de fora (0) nunca solta; a outra segura até `tapa` e aí vai à boca. `gx` vira o olho; `chuta` agita a perna */
export const pendura = (d: Quem, u: number, o: { cara?: (t: number) => PoseP; b?: number; tapa?: number; solta1?: (t: number) => PoseP | null; chuta?: number; jeito?: PoseP; ry?: number; sobe?: number } = {}) => (t: number): S3p => { const f = defDe(d), k = f.k, m = 0.19, a = noCabo(u - m / 18, t, o.b), b = noCabo(u + m / 18, t, o.b), H = k * (f.foot + f.leg + f.torso * 0.92 + 0.5 * f.arm) - (o.sobe ?? 0), c = noCabo(u, t, o.b), s = u * 41, tp = o.tapa === undefined ? 0 : sm(o.tapa, o.tapa + 0.16, t), livre = o.solta1?.(t) ?? null, q = o.chuta ?? 0.35, bal = 0.1 * Math.sin(t * 2.1 + s);
  const p = seq(1, [[0, [F.grito, { h0: "punho", h1: "punho", f0: [0.12, 0.12 + 0.2 * q * (1 + Math.sin(t * 6.1 + s)), 0.12 + 0.3 * q * Math.sin(t * 6.1 + s)], f1: [0.12, 0.12 + 0.2 * q * (1 - Math.sin(t * 6.1 + s)), 0.12 - 0.3 * q * Math.sin(t * 6.1 + s)], p0: 0.5, p1: 0.4, np: 0.18, sh: 0.7, sweat: 0, shk: 0, pr: bal, cr: bal * 0.7, ...(o.jeito ?? {}), ...(o.cara?.(t) ?? {}), ...(livre ?? {}), ...(tp > 0.5 ? { ...TAPA, mo: 0.05 } : {}) }]]]);
  return { p, w: { pos: [c[0], c[1] - H, c[2] + 0.02], ry: o.ry ?? 0.1 * Math.sin(s), w0: [[a[0], a[1] - 0.03, a[2]], 1], w1: livre || tp > 0.5 ? undefined : [[b[0], b[1] - 0.03, b[2]], 1] } }; };
/** a cabeça de quem está pendurado, para a câmera achar o rosto */
export const cabeca = (d: Quem, u: number, t: number, b?: number): V3 => { const f = defDe(d), w = pendura(d, u, { b })(t).w.pos; return [w[0], w[1] + f.k * (f.foot + f.leg + f.torso + 0.42), w[2]]; };
/** a mãe no alto do poste leste, enrolada no nó que segura a rua; não grita */
export const maeNoPoste = (t: number): S3p => ({ p: seq(1, [[0, [F.determinado, { m0: [-0.05, 0.1, 0.6], m1: [-0.05, 0.1, 0.6], h0: "punho", h1: "punho", f0: [0.2, 0.3, 0.45], f1: [0.2, 0.24, 0.45], p0: 0.2, p1: 0.2, np: 0.3, gy: -0.8, gx: -0.5, cp: 0.2, sh: 0.4, cr: 0.03 * Math.sin(t * 1.3) }]]]), w: { pos: [P2[0] - 0.02, P2[1] - 0.72, P2[2] + 0.34], ry: -0.7 } });
void add3; void cl; void toonM; void both;
