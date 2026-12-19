import "./medidas";
// Capítulo 1 do ECR3 «Garbo» (41,05 → 92,77 s, «el hombre que nadie quiso»). Uma câmera só, quatro planos:
// P0 · a porta de Madri: SEM CORTE no último plano do capítulo 0 (as mesmas camadas de sPuerta e a câmera CAM_E até 42,3);
//      «JUAN PUJOL GARCÍA» preso nele; cartão da foto real; a ficha «BARCELONA · 1912» entra pela frente e a câmera
//      mergulha na foto presa nela, que é a trincheira;
// TR · a trincheira do Ebro fatiada: os dois lados em cor no chão e na parede («REPUBLICANOS» | «BANDO DE FRANCO»);
//      o Juan se esconde, vira soldado do lado de cá, cruza agachado a terra de ninguém, «BALAS DISPARADAS: 0 · SEGÚN ÉL»
//      (IMPACTO no «bala»); fumaça; o Juan de terno entre dois megafones-sombra; abaixa as mãos e a frase dele se escreve
//      palavra a palavra num papel preso num poste (IMPACTO no «enemigo»); o papel voa até a lente;
// MP · do outro lado da lente o papel vira o cartão «NEUTRAL» e pousa na Espanha; o alfinete de Madri, as fichas de
//      chapéu «ALEMANES» e «BRITÁNICOS»; mergulho na ficha britânica, que vira a porta;
// PD · a porta de novo: o Juan chega com o cartão estendido; «MADRID Y LISBOA · 1941»; três «NO» carimbados na porta;
//      IMPACTO no «no»: o cartão cai; o Juan vai embora pequeno; a câmera desce até o cartão no chão («JUAN PUJOL ·
//      experiencia: ninguna») e mergulha nele: no instante 92,77 o cartão é o escritório alemão de Madri, inteiro e vazio.
// Nenhum símbolo, bandeira ou insígnia: os dois lados da guerra são cor e palavra. Ver ../../../../../videos/ecos-camadas/MONTAGEM.md.
import React from "react";
import { Img, staticFile } from "remotion";
import { camAt } from "../../ponzi/motor";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import type { Card } from "../evidencias";
import { BGP, F, K, T, clamp, mergulho, outC } from "../kit";
import { PX, Wp, pt, Pg, H, useNow, lin, nitido, portalL, Stamp, Fumaca, SIGN } from "../camadas";
import type { V2 } from "../camadas";
import { mapa, pino, mapaW } from "./mapa";
import {
  DIR, io, proj, unproj, esc, desl, pop, hud, Ttela, Htela, longe, FONTES, TINTA, SERIF, MAQ, Letreiro, etiqueta, Pino,
  Pos, Voo, mix, vira, Brillo, Hojas, sPuerta, CAM_E, J5_D, J5_P, J5_HW, DS_PUE, POSTE,
} from "./cap0";
import type { Ret } from "./cap0";

export const A1 = 41.05, T_TR = 45.9, T_MP = 74.15, T_PD = 81.0, B1 = 92.77;
export const HITS1 = { bala: 58.52, enemigo: 71.43, no: 88.31 };
// fração do impacto que ainda resta (o empurrão de 12% decai; os 3% ficam até o fim do plano)
const sobra = (t: number, hit: number) => 1.03 + 0.12 * Math.exp(-(t - hit) / 0.17);
// altura em px da pintura → altura em mundo na profundidade d
const hwP = (px: number, d: number) => (px * PX * d) / F;
// altura de um portal (px vistos com a câmera em z = 0) que aparece com hpx na tela no instante t
const hpAt = (cam: Key[], t: number, d: number, hpx: number) => (hpx * (d - camAt(cam, t)[3])) / d;
const RED = "#e8483c", BLUE = "#4f86ea";
const PAPEL1 = "linear-gradient(172deg, #f6efdc, #e9dfc4 60%, #dccfae)";

// =====================================================================================================================
// P0 · a porta (41,05 → 45,9). As camadas de sPuerta, na mesma ordem (a respiração do Juan depende do lugar dele na
// pilha): o título sai antes do cartão da foto real entrar no canto; tudo o que é novo fica na frente do Juan (d < 14,3).
// =====================================================================================================================
// y baixo: a calçada da frente (fatia d 6) sobe na tela quando a câmera desce e cobria os pés dele (quadro de escala 1, 43,2 s)
export const CAM_P0: Key[] = [...CAM_E, K(43.3, [-250, 130], 2.4, 0, "io"), K(T_TR + 0.05, [-262, 135], 2.7, 0, "l")]; // x ≥ −54 − 96z, y ≤ 96 + 54z
const capasP0: Layer[] = sPuerta.layers.map((L) =>
  L.from === 40.3 ? { ...L, to: 41.97, mv: (t: number) => ({ o: 1 - lin(t, 41.75, 41.95) }) } :          // «EL HOMBRE QUE NADIE QUISO»
  L.from === 38.95 ? { ...L, to: 43.62, mv: (t: number) => ({ o: 1 - lin(t, 43.4, 43.6) }) } : L);        // «MADRID · 1941»
// a etiqueta presa nele (o fio chega ao ombro esquerdo), em «Juan»
const etJuan = etiqueta("JUAN PUJOL GARCÍA", CAM_P0, 42.3, [430, 555], J5_D - 0.1, 62, 41.89, [448, 23],
  { to: 43.56, mv: (t: number) => ({ o: 1 - lin(t, 43.36, 43.55) }) });

// a ficha (600 × 400 unidades): o nome, a foto presa com clipe (a trincheira, em sépia) e «BARCELONA · 1912»
const FI_W = 600, FI_H = 400, FI_PH = { x: 195, y: 110, w: 210, h: 140 }, FI_COR = "#efe6cf";
const FI_OFF: V2 = [FI_PH.x + FI_PH.w / 2 - FI_W / 2, FI_PH.y + FI_PH.h / 2 - FI_H / 2]; // centro da foto − centro da ficha
const T_FI0 = 43.55, T_FI1 = 44.0, T_DIVE0 = 45.05, U_END = 2100 / FI_PH.w;            // no fim a foto tem 2100 × 1400
const FI_IN: Ret = { x: 1560, y: 1480, u: 1.05, rot: 14 }, FI_REST: Ret = { x: 1290, y: 480, u: 1.27, rot: 2.5 };
const rotP = (r: number, v: V2): V2 => { const a = (r * Math.PI) / 180; return [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)]; };
const fichaRet = (t: number): Ret => {
  if (t < T_FI1) return mix(FI_IN, FI_REST, outC(clamp((t - T_FI0) / (T_FI1 - T_FI0))));
  if (t < T_DIVE0) return FI_REST;
  // mergulho: a escala cresce em progressão geométrica e o centro da foto chega ao centro do quadro junto com ela
  const p = Math.pow(clamp((t - T_DIVE0) / (T_TR - T_DIVE0)), 1.35), u = FI_REST.u * Math.pow(U_END / FI_REST.u, p);
  const k = (u - FI_REST.u) / (U_END - FI_REST.u), rot = FI_REST.rot * (1 - k);
  const f0 = rotP(FI_REST.rot, [FI_OFF[0] * FI_REST.u, FI_OFF[1] * FI_REST.u]);
  const foto: V2 = [FI_REST.x + f0[0] + (960 - FI_REST.x - f0[0]) * k, FI_REST.y + f0[1] + (540 - FI_REST.y - f0[1]) * k];
  const o = rotP(rot, [FI_OFF[0] * u, FI_OFF[1] * u]);
  return { x: foto[0] - o[0], y: foto[1] - o[1], u, rot };
};
const Clipe: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <svg viewBox="0 0 30 70" style={{ position: "absolute", left: x, top: y, width: 30, height: 70, overflow: "visible" }}>
    <path d="M 8 60 L 8 12 Q 8 4 15 4 Q 22 4 22 12 L 22 52 Q 22 58 17 58 Q 12 58 12 52 L 12 18" fill="none" stroke="#8c8f93" strokeWidth={3.2} strokeLinecap="round" />
  </svg>
);
const FotoTrinchera: React.FC<{ sepia: number }> = ({ sepia }) => (
  <div style={{ position: "relative", width: FI_PH.w, height: FI_PH.h }}>
    <div style={{ position: "absolute", inset: -7, background: "#f7f2e6", boxShadow: "0 3px 7px rgba(0,0,0,.35)" }} />
    <Img src={staticFile(DIR + "cen-trinchera-1938.jpg")} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: FI_PH.w, height: FI_PH.h,
      filter: sepia > 0.01 ? `sepia(${sepia.toFixed(3)}) contrast(${(1 + 0.1 * sepia).toFixed(3)}) brightness(${(1 - 0.06 * sepia).toFixed(3)})` : undefined }} />
  </div>
);
const FichaTextos: React.FC<{ NOW: number }> = ({ NOW }) => {
  const b = clamp((NOW - 44.0) / 0.3), y = clamp((NOW - 44.45) / 0.25);
  return (
    <>
      <div style={{ position: "absolute", left: 0, right: 0, top: 26, textAlign: "center", fontFamily: MAQ, fontWeight: 700, fontSize: 36, letterSpacing: 2, color: "#2a2018" }}>JUAN PUJOL GARCÍA</div>
      <div style={{ position: "absolute", left: 60, top: 78, width: 480, height: 2, background: "#5a4a3a" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 284, textAlign: "center", fontFamily: "Baloo", fontSize: 58, lineHeight: 1, color: "#2a2018", whiteSpace: "nowrap" }}>
        <span style={{ clipPath: `inset(-20% ${(1 - b) * 100}% -20% 0)`, display: "inline-block" }}>BARCELONA</span>
        <span style={{ opacity: y, display: "inline-block", transform: `scale(${0.7 + 0.3 * outC(y)})` }}>&nbsp;·&nbsp;1912</span>
      </div>
      <Clipe x={FI_PH.x + 22} y={FI_PH.y - 30} />
    </>
  );
};
const FichaVoo: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(); if (NOW < T_FI0 || NOW > T_TR + 0.001) return null;
  const r = fichaRet(NOW), sp = 1 - lin(NOW, 45.35, 45.82);
  // a partir de u = 4 o corpo da ficha cobre o quadro inteiro: um fundo liso no lugar do papel ampliado (camada pequena)
  const tela = r.u >= 4, textos = r.u < 6;
  const o = rotP(r.rot, [FI_OFF[0] * r.u, FI_OFF[1] * r.u]), rf: Ret = { x: r.x + o[0], y: r.y + o[1], u: r.u, rot: r.rot };
  return (
    <div style={{ width: w, height: h, position: "relative", overflow: "hidden" }}>
      {tela ? <div style={{ position: "absolute", inset: 0, background: FI_COR }} /> : null}
      {!tela ? <Pos r={r} pw={FI_W} ph={FI_H}><div style={{ position: "absolute", inset: 0, background: `linear-gradient(170deg, #f4ecd8, ${FI_COR} 55%, #e2d6b8)`,
        border: "2px solid #b7a27a", boxShadow: "0 10px 26px rgba(0,0,0,.5)" }} /></Pos> : null}
      <Pos r={rf} pw={FI_PH.w} ph={FI_PH.h}><FotoTrinchera sepia={sp} /></Pos>
      {textos ? <Pos r={r} pw={FI_W} ph={FI_H}><FichaTextos NOW={NOW} /></Pos> : null}
    </div>
  );
};
const fichaHud: Layer = hud(CAM_P0, 4, (w, h) => <FichaVoo w={w} h={h} />, { from: T_FI0 - 0.01 });
export const sP0: Shot = { a: A1, b: T_TR, fade: 0, atmos: sPuerta.atmos, focus: sPuerta.focus, layers: [...capasP0, etJuan, fichaHud], cam: CAM_P0 };

// =====================================================================================================================
// TR · a trincheira (45,9 → 74,15). Fatias nítidas (o plano sai de uma foto nítida). Chão em 9,05: pés na pintura y 640–820.
// Bordas: com a fatia da frente (d 6) à vista, |x| ≤ 54 + 96z; senão |x| ≤ 81 + 96z (fatia do chão, d 9,05).
// =====================================================================================================================
const DS_TR = [40, 40, 14, 9.05, 6], CHAO = 9.05;
const JE_P = Wp(395, 668, CHAO), JE_HW = hwP(270, CHAO), JS_HW = hwP(345, CHAO);   // escondido / soldado do lado de cá
const JR_P = Wp(1040, 705, CHAO);                                                  // soldado do lado de lá
const RUN0 = Wp(440, 690, CHAO), RUN1 = Wp(1010, 705, CHAO), JC_HW = hwP(300, CHAO), T_RUN: [number, number] = [54.25, 55.7];
const JH_P = Wp(768, 712, CHAO), JH_HW = hwP(350, CHAO);                             // no meio, de terno
const T_SWAP = 59.32, T_SERIO = 64.07;
export const CAM_TR: Key[] = [
  K(T_TR, [0, 0], 0, 0), K(48.3, [-40, -20], 0.8, 0, "io"),               // «le tocó de todo»: os dois lados
  K(48.95, [-300, 40], 2.6, 0, "io"), K(51.3, [-306, 42], 2.7, 0, "l"),     // «se escondió»
  K(51.85, [-290, 20], 2.4, 0, "io"), K(53.95, [-294, 22], 2.5, 0, "l"),    // «terminó en sus filas»
  K(55.7, [200, 45], 2.0, 0, "io"),                                         // acompanha a travessia
  K(56.75, [250, 60], 3.0, 0, "io"), K(58.45, [255, 62], 3.05, 0, "l"),     // «según él, sin disparar»
  K(58.75, [262, 44], 3.3, 0, "o"), K(59.05, [263, 44], 3.32, 0, "l"),      // crava no «bala»
  K(59.75, [0, 40], 1.8, 0, "io"), K(63.85, [0, 38], 2.0, 0, "l"),          // (debaixo da fumaça) entre os megafones
  K(64.85, [262, 45], 2.5, 0, "io"), K(T_MP + 0.05, [262, 45], 2.78, 0, "l"), // a frase dele: pousa e segura
];
const juanTR: Layer[] = [
  { ...Pg("c1-juan-esconde", JE_P[0], JE_P[1], CHAO, JE_HW, { life: 0.6 }), from: 48.45, to: 51.5, mv: (t: number) => desl(CHAO, -420 * (1 - outC(lin(t, 48.45, 48.95))), 0) },
  { ...Pg("c1-juan-soldado", JE_P[0], JE_P[1], CHAO, JS_HW, { life: 0.7 }), from: 51.5, to: T_RUN[0], mv: (t: number) => ({ s: pop(t, 51.5, 0.25) }) },
  { ...Pg("c1-juan-cruza", RUN0[0], RUN0[1], CHAO, JC_HW, { life: 0 }), from: T_RUN[0], to: T_RUN[1], mv: (t: number) => {
    const u = io(lin(t, T_RUN[0], T_RUN[1])), bob = Math.abs(Math.sin((t - T_RUN[0]) * 11)) * 14;
    return desl(CHAO, (RUN1[0] - RUN0[0]) * u, (RUN1[1] - RUN0[1]) * u - bob); } },
  { ...Pg("c1-juan-soldado", JR_P[0], JR_P[1], CHAO, JS_HW, { life: 0.6, flip: true }), from: T_RUN[1], to: T_SWAP, mv: (t: number) => ({ s: pop(t, T_RUN[1], 0.2) }) },
  { ...Pg("c1-juan-harto", JH_P[0], JH_P[1], CHAO, JH_HW, { life: 0.9 }), from: T_SWAP, to: T_SERIO,
    mv: (t: number) => ({ rot: t > 59.7 && t < 63.85 ? 1.1 * Math.sin(t * 38) : 0 }) },             // treme com o barulho
  { ...Pg("c8-juan-serio", JH_P[0], JH_P[1], CHAO, JH_HW, { life: 0 }), from: T_SERIO },            // parado enquanto a frase se escreve
];
// os dois lados pintados no chão (camada na profundidade do chão, desenhada em px da pintura)
const Zonas: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), a = io(lin(NOW, 46.9, 47.4)), b = io(lin(NOW, 47.45, 47.95)), fim = 1 - lin(NOW, 59.1, 59.4);
  return (
    <svg viewBox="0 0 1536 1024" style={{ width: w, height: h, overflow: "visible" }}>
      <defs>
        <linearGradient id="c1zf" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.6" stopColor="#000" /><stop offset="0.655" stopColor="#fff" /><stop offset="0.785" stopColor="#fff" /><stop offset="0.83" stopColor="#000" />
        </linearGradient>
        <mask id="c1zm"><rect x={0} y={0} width={1536} height={1024} fill="url(#c1zf)" /></mask>
        <filter id="c1zb" x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur stdDeviation="16" /></filter>
      </defs>
      <g mask="url(#c1zm)" opacity={fim}>
        <g filter="url(#c1zb)">
          <path d="M 0 630 L 730 630 L 655 840 L 0 840 Z" fill={`rgba(214,52,40,${(0.2 * a).toFixed(3)})`} />
          <path d="M 836 630 L 1536 630 L 1536 840 L 920 840 Z" fill={`rgba(52,96,214,${(0.2 * b).toFixed(3)})`} />
        </g>
        <path d="M 738 620 L 650 850" stroke={`rgba(250,246,236,${(0.8 * a).toFixed(3)})`} strokeWidth={5} strokeDasharray="16 12" fill="none" />
        <path d="M 828 620 L 925 850" stroke={`rgba(250,246,236,${(0.8 * b).toFixed(3)})`} strokeWidth={5} strokeDasharray="16 12" fill="none" />
      </g>
    </svg>
  );
};
const zonas: Layer = H((w, h) => <Zonas w={w} h={h} />, 0, 0, 9.04, 1536 * PX * 0.904, 1024 * PX * 0.904, { from: 46.9, to: 59.45 });
// cada rótulo some enquanto a câmera pousa do outro lado (senão fica cortado na borda do quadro) e volta na sua vez
const lado = (txt: string, px: number, py: number, from: number, color: string, vis: (t: number) => number): Layer => {
  const p = Wp(px, py, 13.95);
  return { ...T(txt, p[0], p[1], 13.95, 48, from, { color, WebkitTextStroke: "8px #000", paintOrder: "stroke fill", letterSpacing: 2 }, 0.35, 59.4), mv: (t: number) => ({ o: vis(t) * (1 - lin(t, 59.1, 59.35)) }) };
};
const ladosTR: Layer[] = [
  lado("REPUBLICANOS", 230, 465, 47.2, RED, (t) => 1 - lin(t, 54.6, 54.9)),
  lado("BANDO DE FRANCO", 1222, 520, 47.7, BLUE, (t) => 1 - lin(t, 48.4, 48.7) + lin(t, 54.9, 55.2)),   // volta no «bando» (54,96)
];
const letreiroTR: Layer = H((w, h) => <Letreiro w={w} h={h} l1="GUERRA CIVIL" l2="ESPAÑA · 1936–1939" from={46.1} />, Wp(768, 225, 40)[0], Wp(768, 225, 40)[1], 40, 2240, 747,
  { from: 46.1, to: 48.75, mv: (t: number) => ({ o: 1 - lin(t, 48.45, 48.72) }) });
// o contador do fuzil (com fio até a arma) e o «SEGÚN ÉL»
const CONT_TC = 57.5, CONT_S: V2 = [690, 470], CONT_W = 470, CONT_H = 190;
const FUZIL: V2 = pt("c1-juan-soldado", JR_P[0], 0.42, 0.62, JS_HW, JR_P[1], true);
const Contador: React.FC<{ w: number; h: number; fio: V2 }> = ({ w, h, fio }) => {
  const NOW = useNow(), k = pop(NOW, 56.45, 0.28), soco = NOW > HITS1.bala ? 1 + 0.55 * Math.exp(-(NOW - HITS1.bala) * 7) : 1;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <svg style={{ position: "absolute", left: 0, top: 0, width: 1, height: 1, overflow: "visible" }}>
        <path d={`M ${w * 0.97} ${h * 0.5} L ${fio[0]} ${fio[1]}`} stroke="#f1e8cf" strokeWidth={5} fill="none" opacity={clamp((NOW - 56.6) / 0.2)} />
        <circle cx={fio[0]} cy={fio[1]} r={7} fill="#f1e8cf" opacity={clamp((NOW - 56.6) / 0.2)} />
      </svg>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${k})`, background: "#1f1a14", border: `${h * 0.03}px solid #c9a24a`, borderRadius: h * 0.1,
        boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "space-between", padding: `0 ${h * 0.14}px 0 ${h * 0.16}px`, boxShadow: "0 8px 18px rgba(0,0,0,.5)" }}>
        <div style={{ fontFamily: "Baloo", fontSize: h * 0.22, lineHeight: 1.05, color: "#f4ecd6", letterSpacing: h * 0.008 }}>BALAS<br />DISPARADAS:</div>
        <div style={{ width: h * 0.62, height: h * 0.74, background: "#0c0a08", border: `${h * 0.025}px solid #6d5a36`, borderRadius: h * 0.06, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ fontFamily: "Baloo", fontSize: h * 0.62, lineHeight: 1, color: "#ffd84a", transform: `scale(${soco})`, marginTop: h * 0.06 }}>0</div>
        </div>
      </div>
    </div>
  );
};
const contFio: V2 = (() => { const s = proj(CAM_TR, CONT_TC, FUZIL, CHAO); return [s[0] - (CONT_S[0] - CONT_W / 2), s[1] - (CONT_S[1] - CONT_H / 2)]; })();
const contadorTR: Layer[] = [
  Htela((w, h) => <Contador w={w} h={h} fio={[(contFio[0] * w) / CONT_W, (contFio[1] * h) / CONT_H]} />, CAM_TR, CONT_TC, CONT_S, 9.0, CONT_W, CONT_H,
    { from: 56.45, to: 59.3, mv: (t: number) => ({ o: 1 - lin(t, 59.05, 59.3) }) }),
  { ...Ttela("SEGÚN ÉL", CAM_TR, CONT_TC, [690, 640], 8.98, 64, 56.86, { fontFamily: "Caveat", color: "#ffd84a", WebkitTextStroke: "8px #000", paintOrder: "stroke fill" }, 0.3, 59.3),
    mv: (t: number) => ({ o: 1 - lin(t, 59.05, 59.3) }) },
];
// a fumaça da guerra cruza a lente: esconde a troca do soldado pelo homem de terno e a viagem da câmera
const fumacaTR: Layer = hud(CAM_TR, 4.5, (w, h) => <Fumaca w={w} h={h} t0={59.05} />, { from: 59.05, to: 59.86 });
// megafones-sombra, um de cada lado, gritando para ele (vermelho e azul: as cores dos dois lados)
const Megafono: React.FC<{ w: number; h: number; cor: string; dir: 1 | -1; from: number }> = ({ w, h, cor, dir, from }) => {
  const NOW = useNow(), k = pop(NOW, from, 0.25), grita = NOW > from + 0.2 && NOW < 63.85;
  return (
    <div style={{ width: w, height: h, transform: `scaleX(${dir}) scale(${k})` }}>
      <svg viewBox="0 0 300 180" style={{ width: w, height: h, overflow: "visible", transform: "rotate(9deg)" }}>
        <rect x={58} y={104} width={14} height={90} fill="#1a130d" />
        <rect x={20} y={80} width={34} height={20} rx={5} fill="#1a130d" />
        <polygon points="50,76 50,104 196,152 196,28" fill="#1a130d" />
        <path d="M 196 28 L 196 152" stroke={cor} strokeWidth={9} />
        {grita ? [0, 1, 2].map((i) => { const r = 30 + ((NOW * 150 + i * 45) % 135), o = 1 - (r - 30) / 135;
          return <path key={i} d={`M ${196 + r * 0.55} ${90 - r * 0.84} A ${r} ${r} 0 0 1 ${196 + r * 0.55} ${90 + r * 0.84}`} stroke={cor} strokeWidth={10} fill="none" opacity={o} strokeLinecap="round" />; }) : null}
      </svg>
    </div>
  );
};
const MEG_D = 13.9;
const megafones: Layer[] = ([[372, 392, RED, 1, 59.45], [1180, 410, BLUE, -1, 59.6]] as const).map(([px, py, cor, dir, from]) => {
  const p = Wp(px, py, MEG_D);
  return H((w, h) => <Megafono w={w} h={h} cor={cor} dir={dir} from={from} />, p[0], p[1], MEG_D, 440, 266, { from, to: 64.3, mv: (t: number) => ({ o: 1 - lin(t, 63.9, 64.25) }) });
});
const fanaticos: Layer[] = ([[372, 492, RED, 61.59], [1130, 510, BLUE, 62.61]] as const).map(([px, py, cor, from]) => {
  const p = Wp(px, py, MEG_D - 0.05);
  return { ...T("FANÁTICOS", p[0], p[1], MEG_D - 0.05, 36, from, { color: cor, WebkitTextStroke: "7px #000", paintOrder: "stroke fill", letterSpacing: 2 }, 0.3, 64.3),
    mv: (t: number) => ({ o: 1 - lin(t, 63.9, 64.25) }) };
});
// a frase dele, palavra a palavra (tempos da voz), num papel preso num poste da terra de ninguém
const CITA: [string, number][] = [["«Mi", 65.18], ["padre", 65.49], ["nos", 65.83], ["educó", 66.01], ["en", 66.33], ["un", 66.45], ["clima", 66.56], ["de", 66.92],
  ["libertad,", 67.02], ["de", 67.9], ["tolerancia", 68.04], ["y", 68.66], ["de", 68.75], ["amor", 68.86], ["a", 69.18], ["los", 69.25], ["demás.", 69.52],
  ["El", 70.44], ["nazismo", 70.71], ["era", 71.2], ["el", 71.33], ["enemigo", 71.43], ["implacable", 71.84], ["de", 72.51], ["toda", 72.64], ["aquella", 72.85], ["bondad»", 73.22]];
const CitaPapel: React.FC = () => {
  const NOW = useNow();
  return (
    <div style={{ width: 1000, height: 676, position: "relative", background: PAPEL1, boxShadow: "0 12px 30px rgba(0,0,0,.5), inset 0 0 60px rgba(110,80,30,.22)" }}>
      <div style={{ position: "absolute", left: 70, top: 56, width: 860, fontFamily: SERIF, fontSize: 52, lineHeight: "66px", color: TINTA }}>
        {CITA.map(([w, t]) => {
          const o = clamp((NOW - t + 0.03) / 0.1), mal = w === "enemigo" && NOW >= HITS1.enemigo;
          return <span key={w + t} style={{ display: "inline-block", marginRight: 13, opacity: o, color: mal ? "#b3241b" : undefined, fontWeight: mal ? 700 : undefined,
            borderBottom: mal ? "5px solid #b3241b" : "5px solid transparent", lineHeight: "56px" }}>{w}</span>;
        })}
      </div>
      <div style={{ position: "absolute", right: 70, top: 468, fontFamily: "Caveat", fontSize: 70, color: "#2a2018" }}>— Juan Pujol</div>
      <div style={{ position: "absolute", right: 72, top: 574, fontFamily: MAQ, fontSize: 28, letterSpacing: 2, color: "#5a4a3a" }}>CITA · El País, 1984</div>
      {[60, 940].map((x) => <div key={x} style={{ position: "absolute", left: x - 11, top: 18, width: 22, height: 22, borderRadius: "50%", background: "radial-gradient(circle at 35% 35%, #c9c4b8, #6d6a63)" }} />)}
    </div>
  );
};
const Verso: React.FC = () => <div style={{ width: 1000, height: 676, background: "linear-gradient(170deg, #efe6cf, #e2d6b8)" }} />;
const CITA_TC = 66.0, CITA_S: V2 = [1340, 380], CITA_WPX = 860, CITA_D = 8.9, T_VOA = 73.85;
const CW: V2 = unproj(CAM_TR, CITA_TC, CITA_S, CITA_D), CITA_WW = CITA_WPX / esc(CAM_TR, CITA_TC, CITA_D), CITA_HH = (CITA_WW * 676) / 1000;
const citaMundo: Layer = H((w, h) => <div style={{ width: 1000, height: 676, transform: `scale(${w / 1000})`, transformOrigin: "0 0" }}><CitaPapel /></div>, CW[0], CW[1], CITA_D, CITA_WW, CITA_HH,
  { from: 64.3, to: T_VOA, mv: (t: number) => { const u = outC(lin(t, 64.3, 64.7)), b = t > 64.7 ? Math.exp(-(t - 64.7) * 12) * Math.abs(Math.sin((t - 64.7) * 30)) * 14 : 0;
    return desl(CITA_D, 0, -700 * (1 - u) - b); } });
// os dois postes (surgem logo antes do papel cair neles em «lo explicó así»; antes eram um pau solto no quadro dos fanáticos)
const CHAO_Q = 250, POSTE_TOP = CW[1] + 0.3 * CITA_HH;
const postes: Layer[] = [-0.33, 0.33].map((f) => H((w, h) => <div style={{ width: w, height: h, background: "linear-gradient(90deg, #4a3020, #8a6240 45%, #5a3a24)", borderRadius: w * 0.2, boxShadow: "inset 0 -6px 8px rgba(0,0,0,.35)" }} />,
  CW[0] + f * CITA_WW, (POSTE_TOP + CHAO_Q) / 2, CITA_D + 0.02, CITA_WW * 0.035, CHAO_Q - POSTE_TOP, { from: 63.9, mv: (t: number) => ({ o: lin(t, 63.9, 64.15) }) }));
// o papel solta e voa até a lente, virando para o verso liso (do outro lado do corte ele vira o cartão da Espanha)
const COBRE_Q: Ret = { x: 960, y: 540, u: 2.05, rot: 4, sk: 0 }; // 2050 × 1386 px: cobre o quadro girado
const citaRet = (t: number): Ret => { const c = proj(CAM_TR, t, CW, CITA_D); return { x: c[0], y: c[1], u: (esc(CAM_TR, t, CITA_D) * CITA_WW) / 1000, rot: 0, sk: 0 }; };
const vooCita: Layer = hud(CAM_TR, 4.5, (w, h) => <Voo w={w} h={h} t0={T_VOA} t1={T_MP} de={citaRet} para={() => COBRE_Q} ease={(p) => Math.pow(p, 1.8)} arco={50} pw={1000} ph={676}
  face={(t, p) => { const v = vira(p, 0.2, 0.6); return { node: v.depois ? <Verso /> : <CitaPapel />, fx: v.fx }; }} />, { from: T_VOA - 0.01 });
export const sTR: Shot = { a: T_TR, b: T_MP, fade: 0, hits: [HITS1.bala, HITS1.enemigo], atmos: { poeira: 10, seed: 23 }, focus: CHAO,
  layers: [FONTES, ...nitido(BGP("prof/cen-trinchera-1938", DS_TR)), zonas, ...ladosTR, letreiroTR, ...juanTR, ...contadorTR, fumacaTR, ...megafones, ...fanaticos,
    ...postes, citaMundo, vooCita],
  cam: CAM_TR };

// =====================================================================================================================
// MP · o mapa (74,15 → 81,0): o papel desce da lente e vira o cartão «NEUTRAL» na Espanha; Madri, as duas fichas de
// chapéu; mergulho na ficha britânica (a face dela vira a porta da embaixada). Sem poeira (a câmera atravessa as camadas).
// =====================================================================================================================
const [MESA, FOLHA] = mapa("mapa-europa");
const SP_C: V2 = mapaW("mapa-europa", 1513, 2241), MAD = pino("mapa-europa", "madrid"), MP_D = 19.9;
export const CAM_MP0: Key[] = [
  K(T_MP, SP_C, 2.6, 0), K(75.9, [SP_C[0] + 12, SP_C[1] - 14], 2.9, 0, "l"),                           // a Península inteira
  K(76.75, [MAD[0], MAD[1] + 66], 7.0, 0, "io"), K(77.25, [MAD[0] - 2, MAD[1] + 68], 7.1, 0, "l"),      // «Madrid»
  K(77.75, [MAD[0] - 40, MAD[1] + 80], 7.2, 0, "io"), K(78.95, [MAD[0] - 42, MAD[1] + 81], 7.25, 0, "l"), // «espías alemanes»
  K(79.45, [MAD[0] + 42, MAD[1] + 81], 7.3, 0, "io"), K(80.3, [MAD[0] + 44, MAD[1] + 82], 7.35, 0, "l"),  // «y también británicos»
];
const NeutralFrente: React.FC = () => (
  <div style={{ width: 1000, height: 676, position: "relative", background: "linear-gradient(172deg, #fbf6e8, #efe5cc)", boxShadow: "0 10px 24px rgba(0,0,0,.45)" }}>
    <div style={{ position: "absolute", inset: 34, border: "14px solid #b3241b", borderRadius: 18 }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 104, textAlign: "center", fontFamily: "Baloo", fontSize: 130, lineHeight: 1, letterSpacing: 10, color: "#2a1a0e" }}>ESPAÑA</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 300, textAlign: "center", fontFamily: "Baloo", fontSize: 200, lineHeight: 1, letterSpacing: 6, color: "#b3241b" }}>NEUTRAL</div>
  </div>
);
const NEU_TC = 75.0, NEU_D = 19.92, NEU_C: V2 = unproj(CAM_MP0, NEU_TC, [1180, 300], NEU_D), NEU_WW = 330 / esc(CAM_MP0, NEU_TC, NEU_D);
const neutral: Layer = H((w, h) => <div style={{ width: 1000, height: 676, transform: `scale(${w / 1000})`, transformOrigin: "0 0" }}><NeutralFrente /></div>, NEU_C[0], NEU_C[1], NEU_D, NEU_WW, (NEU_WW * 676) / 1000,
  { from: NEU_TC, to: 80.9, mv: () => ({ rot: -4 }) });
const vooNeutral: Layer = hud(CAM_MP0, 8, (w, h) => <Voo w={w} h={h} t0={T_MP} t1={NEU_TC} de={() => COBRE_Q}
  para={(t) => { const c = proj(CAM_MP0, t, NEU_C, NEU_D); return { x: c[0], y: c[1], u: (esc(CAM_MP0, t, NEU_D) * NEU_WW) / 1000, rot: -4, sk: 0 }; }}
  ease={(p) => 1 - Math.pow(1 - p, 2.2)} arco={-40} pw={1000} ph={676}
  face={(t, p) => { const v = vira(p, 0.3, 0.75); return { node: v.depois ? <NeutralFrente /> : <Verso />, fx: v.fx }; }} />, { to: NEU_TC });
// as fichas de chapéu (1,5 : 1): chapéu de feltro cinza para os alemães, chapéu-coco para os britânicos
const Chapeu: React.FC<{ tipo: "feltro" | "coco" }> = ({ tipo }) => (
  <svg viewBox="0 0 200 110" style={{ width: "100%", height: "100%", overflow: "visible" }}>
    {tipo === "feltro" ? <>
      <ellipse cx={100} cy={88} rx={92} ry={16} fill="#3d4044" />
      <path d="M 52 86 L 60 30 Q 100 14 140 30 L 148 86 Z" fill="#55595e" />
      <path d="M 78 26 Q 100 40 122 26" stroke="#3d4044" strokeWidth={6} fill="none" />
      <rect x={54} y={68} width={92} height={13} fill="#24262a" />
    </> : <>
      <path d="M 18 88 Q 100 74 182 88 Q 186 98 172 98 Q 100 88 28 98 Q 14 98 18 88 Z" fill="#2b2622" />
      <path d="M 46 86 Q 44 22 100 20 Q 156 22 154 86 Z" fill="#3b342e" />
      <path d="M 46 74 Q 100 66 154 74 L 154 84 Q 100 76 46 84 Z" fill="#6b1f1a" />
    </>}
  </svg>
);
const FichaChapeu: React.FC<{ w: number; h: number; tipo: "feltro" | "coco"; txt: string; cor: string; from: number; porta?: [number, number] }> = ({ w, h, tipo, txt, cor, from, porta }) => {
  const NOW = useNow(), k = pop(NOW, from, 0.28), d = porta ? lin(NOW, porta[0], porta[1]) : 0;
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${k})` }}>
      <div style={{ position: "absolute", inset: -h * 0.05, background: "#f7f0de", borderRadius: h * 0.06, boxShadow: `0 ${h * 0.05}px ${h * 0.1}px rgba(0,0,0,.45)` }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, background: cor, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: w * 0.2, top: h * 0.06, width: w * 0.6, height: h * 0.56 }}><Chapeu tipo={tipo} /></div>
        <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.64, textAlign: "center", fontFamily: "Baloo", fontSize: h * 0.24, lineHeight: 1, color: "#fff",
          WebkitTextStroke: `${h * 0.04}px #000`, paintOrder: "stroke fill", letterSpacing: h * 0.01 }}>{txt}</div>
        {d > 0 ? <Img src={staticFile(DIR + "cen-puerta-madrid.jpg")} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: w, height: h, opacity: d }} /> : null}
      </div>
    </div>
  );
};
const FA_TC = 78.3, FB_TC = 79.7, FICHA_HPX = 160;
const FA_C: V2 = unproj(CAM_MP0, FA_TC, [700, 655], MP_D), FA_HP = hpAt(CAM_MP0, FA_TC, MP_D, FICHA_HPX);
const FB_C: V2 = unproj(CAM_MP0, FB_TC, [1220, 655], MP_D), FB_HP = hpAt(CAM_MP0, FB_TC, MP_D, FICHA_HPX);
export const CAM_MP: Key[] = [...CAM_MP0, ...mergulho(80.3, T_PD, [MAD[0] + 44, MAD[1] + 82], 7.35, FB_C, MP_D, FB_HP).slice(1)];
const fichasMP: Layer[] = [
  portalL((w, h) => <FichaChapeu w={w} h={h} tipo="feltro" txt="ALEMANES" cor="#7d8790" from={77.31} />, FA_C[0], FA_C[1], MP_D, FA_HP, { from: 77.31, to: 80.9 }),
  portalL((w, h) => <FichaChapeu w={w} h={h} tipo="coco" txt="BRITÁNICOS" cor="#b8915e" from={79.06} porta={[80.55, 80.86]} />, FB_C[0], FB_C[1], MP_D, FB_HP, { from: 79.06 }),
];
const madridMP: Layer[] = [
  H((w, h) => <Pino w={w} h={h} from={76.46} />, MAD[0], MAD[1], MP_D - 0.05, 44, 44, { from: 76.46, to: 80.9 }),
  { ...Ttela("MADRID", CAM_MP0, 77.0, [828, 489], MP_D - 0.06, 40, 76.6, { color: "#2a1a0e", WebkitTextStroke: "6px #f6efdc", paintOrder: "stroke fill", letterSpacing: 3 }, 0.3), to: 80.9 },
];
export const sMP: Shot = { a: T_MP, b: T_PD, fade: 0, focus: MP_D,
  layers: [FONTES, { ...MESA, to: 80.3 }, FOLHA, neutral, ...madridMP, ...fichasMP, vooNeutral], cam: CAM_MP };

// =====================================================================================================================
// PD · a porta de novo (81,0 → 92,77). Fatias nítidas (sai de um portal). Bordas: x ≥ −54 − 96z e y ≤ 96 + 54z enquanto a
// fatia da frente (d 6) está à vista; ela some quando a câmera passa a 1,0 dela (então já está abaixo do quadro). E y baixo o
// bastante para essa fatia (topo em y ≈ 255 de mundo) ficar abaixo dos pés do Juan: (255 − y)/(6 − z) > (455,6 − y)/(14,3 − z).
// =====================================================================================================================
const JO = "c1-juan-ofrece";
const T_ENTRA: [number, number] = [81.05, 82.3], ENTRA_DX = 1838;
const T_VAI: [number, number] = [89.1, 90.45];
const TJ_D = 14.25, TJ_WW = 70, TJ_HH = TJ_WW / 1.5, TJ_C: V2 = [-330, 462 - TJ_HH / 2], TJ_HP = (TJ_HH * F) / TJ_D;  // o cartão (grande, para ler)
const TJ_MAO: V2 = pt(JO, J5_P[0], 0.95, 0.43, J5_HW, J5_P[1], true);
const T_CAI: [number, number] = [HITS1.no + 0.02, 88.85], T_LEVANTA: [number, number] = [90.35, 91.0];
export const SC_PD = sobra(B1, HITS1.no);
export const CAM_PD0: Key[] = [
  K(T_PD, [0, 0], 0, 0),
  K(82.35, [-360, 150], 3.4, 0, "io"), K(83.95, [-364, 152], 3.5, 0, "l"),     // ele chega e estende o cartão
  K(84.55, [-300, 160], 2.7, 0, "io"), K(85.85, [-302, 162], 2.75, 0, "l"),    // «en Madrid, y en Lisboa»
  K(86.25, [-390, 175], 3.7, 0, "io"), K(88.2, [-392, 177], 3.8, 0, "l"),      // «tres veces»: a porta e os três NO
  K(88.45, [-400, 185], 5.2, 0, "o"), K(88.95, [-401, 186], 5.25, 0, "l"),     // crava no «no» (y 230→185: o «NO» de cima saía pelo alto com o empurrão)
  K(89.5, [-150, 100], 1.4, 0, "io"), K(90.3, [-152, 102], 1.5, 0, "l"),       // ele vai embora pequeno
  K(90.8, [-300, 175], 6.4, 0, "io"),                                          // desce (alto o bastante: a calçada da frente não sobe)
  K(91.05, TJ_C, 12.2, 0, "io"), K(92.05, TJ_C, 12.3, 0, "l"),                // o cartão no chão, legível
];
export const CAM_PD: Key[] = [...CAM_PD0, ...mergulho(92.05, B1, TJ_C, 12.3, TJ_C, TJ_D, TJ_HP * SC_PD).slice(1)];
const juanPD: Layer[] = [
  { ...Pg(JO, J5_P[0], J5_P[1], J5_D, J5_HW, { flip: true, life: 0.5 }), from: T_PD, to: HITS1.no, mv: (t: number) => {
    const p = clamp((t - T_ENTRA[0]) / (T_ENTRA[1] - T_ENTRA[0])), u = 1 - Math.pow(1 - p, 2), bob = p < 1 ? Math.abs(Math.sin(p * Math.PI * 5)) * 12 : 0;
    return desl(J5_D, ENTRA_DX * (1 - u), -bob); } },
  { ...Pg("c8-juan-serio", J5_P[0], J5_P[1], J5_D, J5_HW, { life: 0.4 }), from: HITS1.no, to: T_VAI[0] },
  { ...Pg("c0-juan-espera", J5_P[0], J5_P[1], J5_D, J5_HW, { life: 0 }), from: T_VAI[0], to: 91.2, mv: (t: number) => {
    const p = clamp((t - T_VAI[0]) / (T_VAI[1] - T_VAI[0])), bob = p > 0 && p < 1 ? Math.abs(Math.sin(p * Math.PI * 6)) * 10 : 0;
    return { ...desl(J5_D, 1250 * p, -18 * p - bob), s: 1 - 0.22 * p }; } },
];
// o cartão de visita: cai da mão no «no», fica deitado no chão, «levanta» quando a câmera desce sobre ele e, no fim do
// mergulho, a face dele é o escritório alemão (o portal que enche o quadro em 92,77)
const tjSq = (t: number) => (t < T_CAI[1] ? 1 : t < T_LEVANTA[0] ? 1 - 0.55 * outC(lin(t, T_CAI[1], T_CAI[1] + 0.1)) : 0.45 + 0.55 * io(lin(t, T_LEVANTA[0], T_LEVANTA[1])));
const tjRot = (t: number) => { if (t < T_CAI[1]) { const p = clamp((t - T_CAI[0]) / (T_CAI[1] - T_CAI[0])); return 32 * Math.sin(p * 7) * (1 - p) - 5 * p; }
  return -5 * (1 - io(lin(t, T_LEVANTA[0], T_LEVANTA[1]))); };
const Tarjeta: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), sq = tjSq(NOW), esc1 = lin(NOW, 92.3, 92.65);
  return (
    <div style={{ width: w, height: h, transform: `scaleY(${sq.toFixed(3)})`, transformOrigin: "50% 100%", position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(170deg, #fdfaf1, #efe8d6)", boxShadow: sq < 0.99 ? `0 ${h * 0.04}px ${h * 0.06}px rgba(0,0,0,.35)` : undefined }} />
      <div style={{ position: "absolute", inset: h * 0.06, border: `${h * 0.012}px solid #8a7a5e` }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.24, textAlign: "center", fontFamily: SERIF, fontWeight: 700, fontSize: h * 0.2, letterSpacing: h * 0.012, color: "#1d1813" }}>JUAN PUJOL</div>
      <div style={{ position: "absolute", left: w * 0.3, top: h * 0.5, width: w * 0.4, height: h * 0.01, background: "#8a7a5e" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.58, textAlign: "center", fontFamily: SERIF, fontStyle: "italic", fontSize: h * 0.135, color: "#3a2f24" }}>experiencia: ninguna</div>
      {esc1 > 0 ? <Img src={staticFile(DIR + "cen-oficina-madrid.jpg")} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: w, height: h, opacity: esc1 }} /> : null}
    </div>
  );
};
const tarjeta: Layer = portalL((w, h) => <Tarjeta w={w} h={h} />, TJ_C[0], TJ_C[1], TJ_D, TJ_HP, { from: HITS1.no, mv: (t: number) => {
  let x = TJ_C[0], y = TJ_C[1];
  if (t < T_CAI[1]) { const p = clamp((t - T_CAI[0]) / (T_CAI[1] - T_CAI[0])); x = TJ_MAO[0] + (TJ_C[0] - TJ_MAO[0]) * p + Math.sin(p * 8) * 20 * (1 - p); y = TJ_MAO[1] + (TJ_C[1] - TJ_MAO[1]) * p * p; }
  return { ...desl(TJ_D, x - TJ_C[0], y - TJ_C[1]), rot: tjRot(t) }; } });
// três «NO» carimbados na porta, um por vez, em «Tres veces»
const noPorta: Layer[] = ([[[600, 250], 86.06, -12], [[830, 150], 86.5, 7], [[690, 430], 86.95, -4]] as const).map(([s, from, rot]) =>
  Htela((w, h) => <Stamp txt="NO" from={from} rot={rot} w={w} h={h} />, CAM_PD, 86.6, [s[0], s[1]], 19.9, 260, 150, { from, to: 90.9 }));
const entra = (t: number) => lin(t, T_PD, T_PD + 0.6); // brilho e folhas entram devagar (o portal era a pintura limpa)
export const sPD: Shot = { a: T_PD, b: B1, fade: 0, hits: [HITS1.no], focus: J5_D,
  layers: [FONTES, ...nitido(BGP("prof/cen-puerta-madrid", DS_PUE)).flatMap((L) => (L.d === 6 ? longe(L, CAM_PD, T_PD, B1, 1.0) : [L])),
    H((w, h) => <Brillo w={w} h={h} />, POSTE[0], POSTE[1], 19.85, 520, 520, { mv: (t: number) => ({ o: entra(t) }) }),
    H((w, h) => <Hojas w={w} h={h} n={9} seed={5} />, 0, -100, 16, 2600, 1500, { to: 86.1, mv: (t: number) => ({ o: entra(t) * (1 - lin(t, 85.75, 86.05)) }) }),   // param antes dos «NO» (uma folha passava sobre o carimbo)
    { ...Ttela("MADRID Y LISBOA · 1941", CAM_PD, 84.6, [1430, 150], 14.0, 50, 84.25, SIGN, 0.45, 88.25), mv: (t: number) => ({ o: 1 - lin(t, 88.0, 88.25) }) },
    ...noPorta, ...juanPD, tarjeta],
  cam: CAM_PD };

export const SHOTS: Shot[] = [sP0, sTR, sMP, sPD];
// cartão da foto real (canto de cima à direita): entra quando o título do capítulo 0 já saiu, sai antes da ficha pousar
export const CARDS: Card[] = [{ src: "pujol-1941", a: 42.0, b: 44.0, w: 300, titulo: "FOTO REAL · 1941", sub: "Juan Pujol García", rot: 3 }];
