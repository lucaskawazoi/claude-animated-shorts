import "./medidas";
// Capítulo 3 do ECR3 «Garbo» (152,05 → 202,33 s, «la puerta»). Uma câmera só; cada troca de lugar é um papel que voa até a
// lente ou o mergulho numa foto.
// 1 · Londres, o escritório do serviço secreto (abre na pintura, vazia por 0,3 s): tiras «INTERCEPTADO» caem na mesa; o
//     chefe entra lendo uma; «GUY LIDDELL · MI5»; a página do diário dele sai do livro e vem à frente («tan burdamente
//     inexactos que no valen nada», transcrição traduzida, sublinhado em «nada»); a página vira e voa até a lente →
// 2 · Lisboa, o quarto da pensão: Araceli de casaco e bolsa (IMPACTO em «Araceli», cartão da foto real), Juan ao fundo
//     escrevendo sem ver; um envelope na mão dela voa até a lente →
// 3 · o mapa: o envelope pousa em Lisboa; a ficha de pé da Araceli o leva a pé até Madri, ao espião alemão; volta a Lisboa,
//     onde a ficha do Juan escreve sem saber; a foto do escritório do agregado, presa no mapa, voa até a lente →
// 4 · Lisboa, o escritório do agregado naval: ela entra; «AGREGADO NAVAL DE EE. UU.»; «LISBOA · 1942» na janela; IMPACTO em
//     «cree»: ele estende a mão; a pasta «PUJOL» aparece na mão dele e voa até a lente →
// 5 · o mapa: a pasta sai de Lisboa, bate em dois «NO», pousa em Londres e abre: a ficha do Juan, «ESPÍA DE LOS ALEMANES»,
//     carimbo «DE CONFIANZA»; a câmera recua: «INGLATERRA · ABRIL DE 1942», o hidroavião sobe de Lisboa e pousa em Plymouth,
//     a ficha do Juan desce com a mala; a foto do escritório inglês presa na pasta voa até a lente →
// 6 · o escritório inglês de novo: Juan entra erguendo o chapéu; a pasta do MI5 cai na mesa, IMPACTO e carimbo «GARBO»; o
//     letreiro de cinema «GRETA GARBO» desce aceso (lâmpadas por código); Juan faz a reverência; Tomás entra com a mão
//     estendida («TOMÁS HARRIS», cartão da foto real); na mesa, a foto real da casa de Hendon; a câmera passa entre os dois
//     e mergulha na janela do andar de cima da foto: do outro lado, o escritório do sobrado (abertura do capítulo 4).
// Nenhum símbolo nazista: o espião alemão é o boneco à paisana do capítulo 0. Hitler não aparece.
// Ver ../../../../../videos/ecos-camadas/MONTAGEM.md e ecr3-garbo/PLANO.md («Capítulo 3»).
import React from "react";
import { Img, staticFile } from "remotion";
import { camAt } from "../../ponzi/motor";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { BGP, F, K, O, clamp, mergulho, outC, portal } from "../kit";
import { PX, Wp, pt, face, Pg, H, useNow, lin, SIGN, Retrato, Stamp, STAMPL, nitido, figura, portalL } from "../camadas";
import type { Fig, V2 } from "../camadas";
import type { Card } from "../evidencias";
import { mapa, pino, mapaW } from "./mapa";
import { DIR, fr, r01, asp, io, proj, esc, desl, pop, kfoco, hud, Ttela, Htela, longe, FONTES, MAQ, Relleno, etiqueta, Letreiro, Voo, vira, Pino } from "./cap0";
import type { Ret } from "./cap0";

// ---------------------------------------------------------------------------------------------------------------------
// cortes (no quadro exato) e utilidades
// ---------------------------------------------------------------------------------------------------------------------
const A3 = 152.05, FIM = 202.33, T_FIM = fr(6069);           // último quadro do capítulo: o portal enche a tela
const T_S2 = fr(4843), T_S3 = fr(4949), T_S4 = fr(5109), T_S5 = fr(5279), T_S6 = fr(5682), T_S6B = fr(5820);
export const HITS3 = { araceli: 162.80, cree: 175.24, garbo: 193.44 };
// etiqueta com o fio calculado até um alvo NA TELA (no instante tc)
const etq = (txt: string, cam: Key[], tc: number, s: V2, d: number, hpx: number, from: number, alvo: V2, extra: Partial<Layer> = {}) => {
  const w = hpx * (txt.length * 0.33 + 1.0), furo: V2 = [s[0] - w / 2 + 0.3 * hpx, s[1]];
  return etiqueta(txt, cam, tc, s, d, hpx, from, [alvo[0] - furo[0], alvo[1] - furo[1]], extra);
};
// entra andando (desloca de dx0 a 0 em mundo, com o balanço do passo)
const anda = (d: number, t0: number, t1: number, dx0: number, bob = 14) => (t: number) => {
  const u = outC(lin(t, t0, t1));
  return desl(d, dx0 * (1 - u), t > t0 && t < t1 ? -Math.abs(Math.sin((t - t0) * 10)) * bob : 0);
};
const surge = (t: number, a: number, dur = 0.15) => ({ o: clamp((t - a) / dur) });
const LEGENDA: React.CSSProperties = { color: "#f4ecd6", fontFamily: "Baloo", WebkitTextStroke: "7px #000", paintOrder: "stroke fill" };
const MAPTXT: React.CSSProperties = { fontFamily: "Baloo", color: "#2b1d10", WebkitTextStroke: "8px #f4ead0", paintOrder: "stroke fill", letterSpacing: 2 };
// prefixo de uma polilinha até a fração k do comprimento
const corta = (pts: V2[], k: number): V2[] => {
  const seg = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1])), tot = seg.reduce((a, b) => a + b, 0);
  let falta = tot * clamp(k); const out: V2[] = [pts[0]];
  for (let i = 0; i < seg.length; i++) {
    if (falta >= seg[i]) { out.push(pts[i + 1]); falta -= seg[i]; continue; }
    const u = seg[i] ? falta / seg[i] : 0; out.push([pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u]); break;
  }
  return out;
};
const bez = (a: V2, c: V2, b: V2, u: number): V2 => [(1 - u) * (1 - u) * a[0] + 2 * (1 - u) * u * c[0] + u * u * b[0], (1 - u) * (1 - u) * a[1] + 2 * (1 - u) * u * c[1] + u * u * b[1]];
// rastro tracejado no mapa (pontos em mundo, desenhado num retângulo de mundo box = [x0, y0, w, h])
const Rastro: React.FC<{ w: number; h: number; box: [number, number, number, number]; pts: V2[]; k: (t: number) => number; esp: number; cor: string }> = ({ w, h, box, pts, k, esp, cor }) => {
  const NOW = useNow(), p = k(NOW); if (p <= 0.001) return null;
  const q = corta(pts, p), d = "M " + q.map((v) => `${v[0].toFixed(1)} ${v[1].toFixed(1)}`).join(" L ");
  return (
    <svg viewBox={`${box[0]} ${box[1]} ${box[2]} ${box[3]}`} preserveAspectRatio="none" style={{ width: w, height: h, overflow: "visible", display: "block" }}>
      <path d={d} fill="none" stroke="rgba(250,244,226,.85)" strokeWidth={esp * 1.9} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${esp * 2.4} ${esp * 1.7}`} />
      <path d={d} fill="none" stroke={cor} strokeWidth={esp} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${esp * 2.4} ${esp * 1.7}`} />
    </svg>
  );
};
const rastro = (pts: V2[], k: (t: number) => number, d: number, esp: number, cor: string, extra: Partial<Layer> = {}): Layer => {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), m = 60;
  const box: [number, number, number, number] = [Math.min(...xs) - m, Math.min(...ys) - m, Math.max(...xs) - Math.min(...xs) + 2 * m, Math.max(...ys) - Math.min(...ys) + 2 * m];
  return H((w, h) => <Rastro w={w} h={h} box={box} pts={pts} k={k} esp={esp} cor={cor} />, box[0] + box[2] / 2, box[1] + box[3] / 2, d, box[2], box[3], extra);
};

// ---------------------------------------------------------------------------------------------------------------------
// peças de papel deste capítulo
// ---------------------------------------------------------------------------------------------------------------------
// tira de mensagem interceptada (300 × 96): linhas datilografadas e o carimbo; depois de pousar, fica deitada na mesa
const TIRA_W = 300, TIRA_H = 96;
const Tira: React.FC<{ w: number; h: number; seed: number; t1: number }> = ({ w, h, seed, t1 }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, transformOrigin: "50% 100%", transform: NOW >= t1 ? "scaleY(0.22)" : undefined }}>
      <div style={{ width: TIRA_W, height: TIRA_H, transform: `scale(${w / TIRA_W})`, transformOrigin: "0 0", position: "relative",
        background: "linear-gradient(175deg, #f8f2e1, #e6dbbf)", boxShadow: "0 3px 8px rgba(0,0,0,.35)" }}>
        <Relleno x={14} y={12} w={272} n={4} lh={20} seed={seed} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 22, display: "flex", justifyContent: "center" }}>
          <div style={{ fontFamily: "Baloo", fontSize: 34, lineHeight: 1.12, color: "#c81e1e", border: "4px solid #c81e1e", borderRadius: 6, padding: "3px 10px 0",
            background: "rgba(255,255,255,.55)", transform: `rotate(${seed % 2 ? -6 : 5}deg)`, letterSpacing: 1 }}>INTERCEPTADO</div>
        </div>
      </div>
    </div>
  );
};
// a página do diário (1000 × 680): o rótulo de onde ela vem (nosso), a data, a frase escrita à mão na hora da fala e o
// sublinhado vermelho em «nada»; o verso é papel liso (para o voo até a lente)
const DIA_W = 1000, DIA_H = 680, CAV = "Caveat";
const Diario: React.FC<{ verso?: boolean }> = ({ verso }) => {
  const NOW = useNow();
  const base: React.CSSProperties = { width: DIA_W, height: DIA_H, position: "relative", overflow: "hidden", boxShadow: "0 12px 30px rgba(0,0,0,.55)", borderRadius: 6 };
  if (verso) return <div style={{ ...base, background: "linear-gradient(170deg, #efe5ca, #dccfab)" }} />;
  const w1 = clamp((NOW - 158.95) / 0.95), w2 = clamp((NOW - 160.05) / 0.8), sub = clamp((NOW - 160.9) / 0.24);
  const linha: React.CSSProperties = { position: "absolute", left: 120, fontFamily: CAV, fontSize: 64, lineHeight: "66px", color: "#1d2850", whiteSpace: "nowrap" };
  return (
    <div style={{ ...base, background: "linear-gradient(172deg, #f7efd9, #ebdfc0 70%, #dfd2b0)" }}>
      {Array.from({ length: 8 }, (_, i) => <div key={i} style={{ position: "absolute", left: 0, right: 0, top: 236 + i * 64, height: 2, background: "rgba(90,110,150,.26)" }} />)}
      <div style={{ position: "absolute", left: 92, top: 140, bottom: 0, width: 2, background: "rgba(180,60,50,.4)" }} />
      <div style={{ position: "absolute", left: 40, top: 24, right: 40, height: 100, background: "#fbf7ea", border: "3px solid #8a1f14", boxSizing: "border-box", display: "flex",
        flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: MAQ, color: "#2a2018", boxShadow: "0 3px 6px rgba(0,0,0,.2)" }}>
        <div style={{ fontWeight: 700, fontSize: 32, letterSpacing: 1, color: "#8a1f14", lineHeight: "40px" }}>DIARIO DE GUY LIDDELL · MI5</div>
        <div style={{ fontSize: 23, lineHeight: "29px" }}>jefe del espionaje inglés · TRANSCRIPCIÓN, traducida</div>
      </div>
      <div style={{ position: "absolute", left: 120, top: 150, fontFamily: CAV, fontSize: 50, color: "#22305a" }}>30 de enero de 1942</div>
      <div style={{ ...linha, top: 262, clipPath: `inset(-30% ${(1 - w1) * 100}% -30% 0)` }}>Informes tan burdamente inexactos</div>
      <div style={{ ...linha, top: 390, clipPath: `inset(-30% ${(1 - w2) * 100}% -30% 0)` }}>que no valen nada.</div>
      {sub > 0 ? <svg viewBox={`0 0 ${DIA_W} ${DIA_H}`} style={{ position: "absolute", inset: 0, width: DIA_W, height: DIA_H }}>
        <path d="M 222 462 C 330 456, 450 468, 590 458" fill="none" stroke="rgba(190,30,26,.92)" strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={`${sub} 1`} />
      </svg> : null}
    </div>
  );
};
// envelope (160 × 105)
const SB_W = 160, SB_H = 105;
const Sobre: React.FC = () => (
  <div style={{ width: SB_W, height: SB_H, position: "relative", background: "linear-gradient(170deg, #f4ecd6, #ddd0ae)", boxShadow: "0 3px 6px rgba(0,0,0,.35)", border: "2px solid #b9a77f", boxSizing: "border-box" }}>
    <svg viewBox="0 0 160 105" style={{ position: "absolute", left: -2, top: -2, width: SB_W, height: SB_H }}>
      <path d="M 3 3 L 80 60 L 157 3" fill="none" stroke="#a8946a" strokeWidth={3} /><path d="M 3 102 L 62 50 M 157 102 L 98 50" fill="none" stroke="#c3b28a" strokeWidth={2} />
    </svg>
    <div style={{ position: "absolute", left: 68, top: 46, width: 22, height: 22, borderRadius: "50%", background: "radial-gradient(circle at 40% 35%, #d8453a, #8c160f)" }} />
  </div>
);
const SobreL: React.FC<{ w: number; h: number }> = ({ w, h }) => <div style={{ width: w, height: h }}><div style={{ transform: `scale(${w / SB_W})`, transformOrigin: "0 0" }}><Sobre /></div></div>;
// a pasta do caso (920 × 600 de desenho = 460 × 300 de mundo): fechada, só a capa cobre a metade direita; ao abrir, a capa
// gira na lombada (centro) e mostra por dentro a ficha do Juan; a metade direita tem a foto do escritório inglês presa com
// clipe (até fotoAte: depois ela voa até a lente)
const CP_W = 920, CP_H = 600, MANILA = "linear-gradient(165deg, #e2c587, #cfae6c)";
const Capa: React.FC = () => (
  <div style={{ position: "absolute", inset: 0, background: MANILA, borderRadius: "4px 14px 14px 4px", boxShadow: "0 6px 14px rgba(0,0,0,.4)", border: "3px solid #9b7b3e", boxSizing: "border-box" }}>
    <div style={{ position: "absolute", right: 40, top: -38, width: 170, height: 46, background: "#d9b977", borderRadius: "12px 12px 0 0", border: "3px solid #9b7b3e", borderBottom: "none" }} />
    <div style={{ position: "absolute", left: 70, top: 110, width: 320, height: 92, background: "#f7f1e1", border: "2px solid #8a6a36", display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: MAQ, fontWeight: 700, fontSize: 52, letterSpacing: 4, color: "#2a2018" }}>PUJOL</div>
  </div>
);
const CarpetaCerrada: React.FC = () => <div style={{ width: 460, height: CP_H, position: "relative" }}><Capa /></div>;
const CABECA = "c0-juan-presenta";
const Ficha: React.FC<{ nome: number; linha: [number, number]; selo: number }> = ({ nome, linha, selo }) => {
  const NOW = useNow(), p = clamp((NOW - linha[0]) / (linha[1] - linha[0])), ks = 0.55, iw = DIM_W(CABECA) * ks, ih = DIM_H(CABECA) * ks;
  return (
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(170deg, #ead09a, #d8b878)", borderRadius: "14px 4px 4px 14px" }}>
      <div style={{ position: "absolute", left: 34, top: 44, width: 392, height: 512, background: "#fbf8ef", transform: "rotate(-1.5deg)", boxShadow: "0 3px 8px rgba(0,0,0,.3)" }}>
        <div style={{ position: "absolute", left: 26, top: 28, width: 150, height: 180, overflow: "hidden", background: "#d9d2c2", border: "3px solid #3a2a1c" }}>
          <Img src={staticFile(DIR + CABECA + ".png")} maxRetries={10} style={{ position: "absolute", width: iw, height: ih, left: 75 - 0.483 * iw, top: 92 - 0.142 * ih }} />
        </div>
        <div style={{ position: "absolute", left: 196, top: 50, fontFamily: MAQ, fontWeight: 700, fontSize: 44, lineHeight: "50px", color: "#2a2018", opacity: NOW >= nome ? 1 : 0 }}>JUAN<br />PUJOL</div>
        <div style={{ position: "absolute", left: 26, top: 246, width: 340, height: 2, background: "#8a7a64" }} />
        <div style={{ position: "absolute", left: 26, top: 262, fontFamily: MAQ, fontWeight: 700, fontSize: 36, lineHeight: "46px", color: "#2a2018", whiteSpace: "nowrap", clipPath: `inset(-10% ${(1 - clamp(p * 2)) * 100}% -10% 0)` }}>ESPÍA DE</div>
        <div style={{ position: "absolute", left: 26, top: 308, fontFamily: MAQ, fontWeight: 700, fontSize: 36, lineHeight: "46px", color: "#2a2018", whiteSpace: "nowrap", clipPath: `inset(-10% ${(1 - clamp(p * 2 - 1)) * 100}% -10% 0)` }}>LOS ALEMANES</div>
        {NOW >= selo ? <div style={{ position: "absolute", left: 6, top: 380, width: 380, height: 116 }}><Stamp txt="DE CONFIANZA" from={selo} rot={-8} w={380} h={116} /></div> : null}
      </div>
    </div>
  );
};
const Clipe: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <svg viewBox="0 0 40 110" style={{ position: "absolute", left: x, top: y, width: 40, height: 110, overflow: "visible" }}>
    <path d="M 12 100 L 12 18 Q 12 6 22 6 Q 32 6 32 18 L 32 88 Q 32 98 24 98 Q 17 98 17 88 L 17 26" fill="none" stroke="#8d8a84" strokeWidth={5} strokeLinecap="round" />
  </svg>
);
const DIM_W = (s: string) => asp(s) * 1000, DIM_H = (_s: string) => 1000;
const PH_AW = 360, PH_AH = 240, PH_AX = 690, PH_AY = 290; // a foto na metade direita (desenho)
const Carpeta: React.FC<{ w: number; h: number; abre: [number, number]; fotoAte: number }> = ({ w, h, abre, fotoAte }) => {
  const NOW = useNow(), a = 180 * io(clamp((NOW - abre[0]) / (abre[1] - abre[0]))), c = Math.cos((a * Math.PI) / 180);
  return (
    <div style={{ width: w, height: h }}>
      <div style={{ width: CP_W, height: CP_H, transform: `scale(${w / CP_W})`, transformOrigin: "0 0", position: "relative" }}>
        {a > 1 ? (
          <div style={{ position: "absolute", left: 460, top: 0, width: 460, height: CP_H, background: "linear-gradient(170deg, #e6cb93, #d4b474)", borderRadius: "4px 14px 14px 4px", boxShadow: "0 6px 14px rgba(0,0,0,.4)" }}>
            {NOW < fotoAte ? <div style={{ position: "absolute", left: PH_AX - 460 - PH_AW / 2, top: PH_AY - PH_AH / 2 }}>
              <Retrato bg="cen-despacho-britanico" figs={[]} w={PH_AW} h={PH_AH} moldura="foto" /></div> : null}
            <Clipe x={PH_AX - 460 - PH_AW / 2 + 40} y={PH_AY - PH_AH / 2 - 44} />
          </div>) : null}
        {a < 90 ? <div style={{ position: "absolute", left: 460, top: 0, width: 460, height: CP_H, transformOrigin: "0 50%", transform: `scaleX(${Math.max(0.02, c)})` }}><Capa /></div>
          : <div style={{ position: "absolute", left: 0, top: 0, width: 460, height: CP_H, transformOrigin: "100% 50%", transform: `scaleX(${Math.max(0.02, -c)})` }}>
            <Ficha nome={180.4} linha={[182.55, 183.75]} selo={185.02} /></div>}
      </div>
    </div>
  );
};
// a pasta do MI5 de pé na mesa inglesa (240 × 176)
const EX_W = 240, EX_H = 176;
const Expediente: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h }}>
    <div style={{ width: EX_W, height: EX_H, transform: `scale(${w / EX_W})`, transformOrigin: "0 0", position: "relative", background: MANILA, border: "3px solid #8f7038", boxSizing: "border-box",
      borderRadius: 6, boxShadow: "0 4px 10px rgba(0,0,0,.45)" }}>
      <div style={{ position: "absolute", left: 14, top: 12, fontFamily: MAQ, fontWeight: 700, fontSize: 28, color: "#2a2018", letterSpacing: 2 }}>MI5</div>
      <div style={{ position: "absolute", right: 14, top: 14, fontFamily: MAQ, fontWeight: 700, fontSize: 17, color: "#8a1f14", border: "2px solid #8a1f14", padding: "1px 6px 0", letterSpacing: 1 }}>SECRETO</div>
      <div style={{ position: "absolute", left: 14, top: 62, fontFamily: MAQ, fontWeight: 700, fontSize: 19, color: "#2a2018", letterSpacing: 1 }}>NOMBRE EN CLAVE:</div>
      <div style={{ position: "absolute", left: 14, right: 14, top: 140, height: 2, background: "#6d5532" }} />
    </div>
  </div>
);
// o letreiro de cinema (860 × 300): placa escura com moldura dourada, lâmpadas em volta acendendo em corrente, «GRETA GARBO»
// em letras de lâmpadas (pontinhos acesos), letra por letra na palavra, e a linha de baixo na sua palavra
const Marquesina: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), aceso = NOW >= 194.45;
  const pts: V2[] = [];
  for (let x = 24; x <= 836; x += 41) { pts.push([x, 16]); pts.push([x, 284]); }
  for (let y = 57; y <= 243; y += 41) { pts.push([16, y]); pts.push([844, y]); }
  const passo = Math.floor(NOW * 9);
  const letra = (c: string, i: number, t0: number, brilho: boolean) => {
    const on = NOW >= t0 + i * 0.045;
    return <span key={i} style={brilho ? { color: on ? "rgba(255,186,70,.9)" : "transparent" } : {
      color: "transparent", WebkitBackgroundClip: "text", backgroundClip: "text",
      backgroundImage: on ? "radial-gradient(circle, #fffbe6 0 34%, #ffd36a 46%, rgba(255,180,60,0) 60%)" : "radial-gradient(circle, #8a6a3a 0 30%, rgba(0,0,0,0) 40%)",
      backgroundSize: "11px 11px" }}>{c}</span>;
  };
  const titulo = (brilho: boolean) => <>{"GRETA".split("").map((c, i) => letra(c, i, 194.5, brilho))}<span> </span>{"GARBO".split("").map((c, i) => letra(c, i, 194.82, brilho))}</>;
  const tit: React.CSSProperties = { position: "absolute", left: 0, right: 0, top: 50, textAlign: "center", fontFamily: "Baloo", fontSize: 112, lineHeight: 1.05, letterSpacing: 10, whiteSpace: "nowrap" };
  return (
    <div style={{ width: w, height: h }}>
      <div style={{ width: 860, height: 300, transform: `scale(${w / 860})`, transformOrigin: "0 0", position: "relative" }}>
        {[150, 710].map((x) => <div key={x} style={{ position: "absolute", left: x, top: -900, width: 4, height: 900, background: "#2a2420" }} />)}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(#3e1612, #1d0705)", border: "10px solid #c9a24a", borderRadius: 18, boxShadow: "0 10px 30px rgba(0,0,0,.6)" }} />
        {pts.map(([x, y], i) => { const on = aceso && (i + passo) % 3 !== 0;
          return <div key={i} style={{ position: "absolute", left: x - 9, top: y - 9, width: 18, height: 18, borderRadius: "50%", background: on ? "radial-gradient(circle at 40% 35%, #fffbe6, #ffd36a 60%, #e09a2a)" : "#5e4026",
            boxShadow: on ? "0 0 12px 4px rgba(255,200,90,.65)" : undefined }} />; })}
        <div style={{ ...tit, filter: "blur(9px)" }}>{titulo(true)}</div>
        <div style={tit}>{titulo(false)}</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 206, textAlign: "center", fontFamily: "Baloo", fontSize: 38, letterSpacing: 6, color: "#f5cf6e", opacity: clamp((NOW - 195.28) / 0.15),
          textShadow: "0 0 14px rgba(255,190,80,.7)" }}>LA ESTRELLA DE CINE</div>
      </div>
    </div>
  );
};
// o hidroavião visto de cima (300 × 240), apontando para cima; sombra à parte
const Avion: React.FC<{ w: number; h: number; sombra?: boolean }> = ({ w, h, sombra }) => {
  const f = sombra ? "rgba(20,12,4,.45)" : "#ece6d6", s = sombra ? "none" : "#2a2018";
  return (
    <svg viewBox="0 0 300 240" style={{ width: w, height: h, overflow: "visible", filter: sombra ? "blur(3px)" : undefined }}>
      <path d="M 150 6 C 162 6 166 30 166 60 L 164 200 C 163 214 158 226 150 232 C 142 226 137 214 136 200 L 134 60 C 134 30 138 6 150 6 Z" fill={f} stroke={s} strokeWidth={5} />
      <rect x={6} y={74} width={288} height={30} rx={14} fill={f} stroke={s} strokeWidth={5} />
      <rect x={98} y={196} width={104} height={16} rx={7} fill={f} stroke={s} strokeWidth={5} />
      {[58, 104, 196, 242].map((x) => <ellipse key={x} cx={x} cy={70} rx={11} ry={20} fill={sombra ? f : "#9a8f7a"} stroke={s} strokeWidth={4} />)}
      {[22, 278].map((x) => <ellipse key={x} cx={x} cy={112} rx={9} ry={15} fill={f} stroke={s} strokeWidth={4} />)}
    </svg>
  );
};

// ---------------------------------------------------------------------------------------------------------------------
// 1 · Londres, o escritório do serviço secreto (A3 → T_S2)
// ---------------------------------------------------------------------------------------------------------------------
const DS_BRI = [40, 33.84, 18.74, 12.77, 6];
const britan = (cam: Key[], a: number, b: number, extra: Layer[], m = 3) => [...nitido(BGP("prof/cen-despacho-britanico", DS_BRI)), ...extra].flatMap((L) => longe(L, cam, a, b, m));
const PD = 12.6;                                                          // gente no tapete, na frente da mesa
const JEFE = "c3-jefe-lee", JF_HW = (510 * PX * PD) / F, JF_P = Wp(560, 745, PD);
const JF_FACE = face(JEFE, JF_P[0], JF_HW, JF_P[1]);
const LIBRO = pt(JEFE, JF_P[0], 0.12, 0.47, JF_HW, JF_P[1]);           // o diário marrom debaixo do braço
const ST_T = Wp(880, 420, 18.74);
const JF_T: V2 = [JF_P[0] + 60, JF_P[1] - 0.76 * JF_HW], JF_T2: V2 = [JF_P[0] + 120, JF_P[1] - 0.7 * JF_HW];
const CAM1: Key[] = [
  K(A3, [0, 0], 0, 0),
  K(153.5, ST_T, 2.4, 0, "io"), K(154.75, [ST_T[0] + 10, ST_T[1] - 4], 2.5, 0, "l"),      // as tiras caindo na mesa
  K(155.3, JF_T, 5.0, 0, "io"), K(156.7, [JF_T[0] + 4, JF_T[1] + 2], 5.1, 0, "l"),       // «Y leían esos informes»
  K(157.3, JF_T2, 4.3, 0, "io"), K(T_S2, [JF_T2[0] + 6, JF_T2[1]], 4.45, 0, "l"),        // «Uno de sus jefes…»; o diário vem à frente
];
const TIRA_D = 18.5;
const tira = (i: number, px: number, t0: number) => {
  const ww = 560, hh = (ww * TIRA_H) / TIRA_W, p = Wp(px, 488, TIRA_D), t1 = t0 + 1.05, rf = (i % 2 ? -1 : 1) * (3 + 2 * r01(i, 4));
  return H((w, h) => <Tira w={w} h={h} seed={i + 30} t1={t1} />, p[0], p[1] - hh / 2, TIRA_D, ww, hh, { from: t0, to: 158.6,
    mv: (t) => { const u = clamp((t - t0) / (t1 - t0)), k = 1 - u;
      return { ...desl(TIRA_D, Math.sin((t - t0) * 4.2 + i) * 160 * k, -1300 * Math.pow(k, 1.5)), rot: Math.sin((t - t0) * 3.1 + i * 2) * 28 * k + rf }; } });
};
const tiras: Layer[] = [tira(0, 905, 152.45), tira(1, 800, 152.8), tira(2, 990, 153.15), tira(3, 855, 153.5)];
const jefe: Layer = { ...Pg(JEFE, JF_P[0], JF_P[1], PD, JF_HW, { life: 0.8 }), from: 152.36, mv: anda(PD, 152.36, 153.15, -800) };
// a página do diário sai do livro e para no meio da tela (uma camada só: chega em 158,5 e fica); depois vira e cobre a lente
const DIA_C: Ret = { x: 960, y: 452, u: 1.0, rot: -1.5 }, COBRE_DIA: Ret = { x: 960, y: 540, u: 2.6, rot: 5 };
const T_DIA0 = 157.95, T_DIA1 = 158.5, T_DIAV = 161.05;
const libroRet = (t: number): Ret => { const c = proj(CAM1, t, LIBRO, PD); return { x: c[0], y: c[1], u: (esc(CAM1, t, PD) * 0.16 * JF_HW * asp(JEFE)) / DIA_W, rot: -14 }; };
const vooDiario: Layer = hud(CAM1, 5.9, (w, h) => <Voo w={w} h={h} t0={T_DIA0} t1={T_DIAV} de={libroRet} para={() => DIA_C}
  ease={(p) => { const q = (p * (T_DIAV - T_DIA0)) / (T_DIA1 - T_DIA0); return q >= 1 ? 1 : 1 - Math.pow(1 - q, 2.2); }} arco={70} pw={DIA_W} ph={DIA_H} face={() => ({ node: <Diario />, fx: 1 })} />, { from: T_DIA0 - 0.01 });
const vooDiarioSai: Layer = hud(CAM1, 5.9, (w, h) => <Voo w={w} h={h} t0={T_DIAV} t1={fr(4842)} de={() => DIA_C} para={() => COBRE_DIA} ease={(p) => Math.pow(p, 1.7)} arco={30}
  pw={DIA_W} ph={DIA_H} face={(t, p) => { const v = vira(p, 0.0, 0.55); return { node: <Diario verso={v.depois} />, fx: v.fx }; }} />, { from: T_DIAV - 0.005 });
const s1: Shot = { a: A3, b: T_S2, fade: 0, atmos: { poeira: 18, seed: 31 },
  focus: (t) => kfoco(t, [[152.3, 16], [154.8, 16], [155.3, PD]]),
  layers: [FONTES, ...britan(CAM1, A3, T_S2, [jefe, ...tiras]),
    Ttela("LONDRES", CAM1, 153.5, [1530, 150], 33.0, 58, 152.55, SIGN, 0.4, 155.2),
    etq("GUY LIDDELL · MI5", CAM1, 157.45, [proj(CAM1, 157.45, JF_FACE, PD)[0] + 470, proj(CAM1, 157.45, JF_FACE, PD)[1] - 150], PD - 0.2, 60, 157.24,
      proj(CAM1, 157.45, pt(JEFE, JF_P[0], 0.7, 0.26, JF_HW, JF_P[1]), PD), { to: 158.45 }),
    vooDiario, vooDiarioSai],
  cam: CAM1 };

// ---------------------------------------------------------------------------------------------------------------------
// 2 · Lisboa, o quarto da pensão (T_S2 → T_S3)
// ---------------------------------------------------------------------------------------------------------------------
const DS_LIS = [40, 37.71, 19.28, 9.1, 6];
const ARA = "c3-araceli-decide", AR_D = 9.0, AR_HW = (540 * PX * AR_D) / F, AR_P = Wp(700, 742, AR_D);  // tapa a mesa fantasma da fatia p1
const arDx = (t: number) => 110 - 170 * lin(t, 161.3, 165.0);
const arMv = (t: number) => desl(AR_D, arDx(t), -Math.abs(Math.sin(t * 6.5)) * 6);
const arFace = (t: number): V2 => { const f = face(ARA, AR_P[0], AR_HW, AR_P[1]); return [f[0] + arDx(t), f[1]]; };
const araceli2: Layer = { ...Pg(ARA, AR_P[0], AR_P[1], AR_D, AR_HW, { life: 0.4 }), mv: arMv };
const JE = "c2-juan-escribe", JE_D = 19.0, JE_HW = (450 * PX * JE_D) / F, JE_P = Wp(960, 690, JE_D);
const juanEscribe: Layer = Pg(JE, JE_P[0], JE_P[1], JE_D, JE_HW, { life: 0.5 });
const TWO2: V2 = [150, -120];
const CAM2: Key[] = [
  K(T_S2, [arFace(161.45)[0] + 40, -70], 1.2, 0),
  K(162.55, [arFace(162.55)[0] + 60, -60], 2.0, 0, "io"), K(HITS3.araceli, [arFace(162.8)[0] + 58, -62], 2.05, 0, "l"),
  K(163.15, [arFace(163.15)[0] + 30, -200], 4.0, 0, "o"), K(163.7, [arFace(163.7)[0] + 28, -202], 4.05, 0, "l"),  // IMPACTO: o rosto dela
  K(164.35, TWO2, 1.8, 0, "io"), K(T_S3, [TWO2[0] + 6, TWO2[1]], 1.85, 0, "l"),                                    // «Su esposa»: Juan ao fundo
];
// o envelope aparece na mão dela (a da direita da tela) e voa até a lente
const ENV_D = AR_D - 0.05, ENV_W = 64;
const envMao = (t: number): V2 => { const p = pt(ARA, AR_P[0], 0.84, 0.64, AR_HW, AR_P[1]); return [p[0] + arDx(t), p[1]]; };
const COBRE_SB: Ret = { x: 960, y: 540, u: 15, rot: -8 };
const vooSobre1: Layer = hud(CAM2, 5.5, (w, h) => <Voo w={w} h={h} t0={164.55} t1={fr(4948)} de={(t) => { const c = proj(CAM2, t, envMao(t), ENV_D); return { x: c[0], y: c[1], u: (esc(CAM2, t, ENV_D) * ENV_W) / SB_W, rot: -10 }; }}
  para={() => COBRE_SB} ease={(p) => Math.pow(p, 1.9)} arco={50} pw={SB_W} ph={SB_H} face={() => ({ node: <Sobre />, fx: 1 })} />, { from: 164.545 });
const sobreMao: Layer = H((w, h) => <SobreL w={w} h={h} />, envMao(164.2)[0], envMao(164.2)[1], ENV_D, ENV_W, (ENV_W * SB_H) / SB_W,
  { from: 164.2, to: 164.55, mv: (t) => ({ ...desl(ENV_D, envMao(t)[0] - envMao(164.2)[0], 0), rot: -10, s: pop(t, 164.2, 0.25) }) });
// a página do diário (verso) cobre a lente e sai voando para o alto à esquerda
const vooDiarioChega: Layer = hud(CAM2, 5.5, (w, h) => <Voo w={w} h={h} t0={T_S2} t1={161.9} de={() => COBRE_DIA} para={() => ({ x: -700, y: -520, u: 1.4, rot: -38 })}
  ease={(p) => Math.pow(p, 1.5)} arco={0} pw={DIA_W} ph={DIA_H} face={() => ({ node: <Diario verso />, fx: 1 })} />, { to: 161.9 });
const ARC_T = 163.4, AR_FT = (): V2 => proj(CAM2, ARC_T, arFace(ARC_T), AR_D);
const s2: Shot = { a: T_S2, b: T_S3, fade: 0, hits: [HITS3.araceli], atmos: { poeira: 20, seed: 33, raios: { x: 0.36, ang: -18, cor: "rgba(255,214,150,.5)", forca: 0.32 } },
  focus: (t) => kfoco(t, [[161.4, 11], [162.4, AR_D], [163.9, AR_D], [164.4, 13]]),
  layers: [FONTES, ...[...BGP("prof/cen-lisboa-cuarto", DS_LIS), juanEscribe, araceli2].flatMap((L) => longe(L, CAM2, T_S2, T_S3)),
    etq("ARACELI · SU ESPOSA", CAM2, ARC_T, [AR_FT()[0] - 470, AR_FT()[1] + 60], AR_D - 0.1, 60, 162.86, proj(CAM2, ARC_T, [pt(ARA, AR_P[0], 0.3, 0.27, AR_HW, AR_P[1])[0] + arDx(ARC_T), pt(ARA, AR_P[0], 0.3, 0.27, AR_HW, AR_P[1])[1]], AR_D),
      { to: 164.5, mv: (t) => desl(AR_D - 0.1, arDx(t) - arDx(ARC_T), 0) }),
    sobreMao, vooSobre1, vooDiarioChega],
  cam: CAM2 };

// ---------------------------------------------------------------------------------------------------------------------
// 3 · o mapa (T_S3 → T_S4): o envelope pousa em Lisboa; a ficha da Araceli o leva a pé até Madri, ao espião alemão; volta
// a Lisboa, onde a ficha do Juan escreve sem saber; a foto do escritório do agregado, presa ali, voa até a lente
// ---------------------------------------------------------------------------------------------------------------------
const EU = "mapa-europa" as const;
const LIS = pino(EU, "lisboa"), MAD = pino(EU, "madrid"), LON = pino(EU, "londres"), PLY = pino(EU, "plymouth");
const TK = 19.9, PIN_D = 19.95;
const pinoL = (p: V2, from: number) => H((w, h) => <Pino w={w} h={h} from={from} />, p[0], p[1], PIN_D, 30, 30, { from });
const LIS_T: V2 = [LIS[0] + 130, LIS[1] - 120], MAD_T: V2 = [MAD[0] - 60, MAD[1] - 120], LIS_T2: V2 = [LIS[0] + 220, LIS[1] - 180];
const CAM3: Key[] = [
  K(T_S3, LIS_T, 13.0, 0), K(165.7, [LIS_T[0] + 6, LIS_T[1]], 13.05, 0, "l"),            // Lisboa: o envelope pousa, «en persona»
  K(167.75, MAD_T, 12.8, 0, "io"), K(168.3, [MAD_T[0] + 4, MAD_T[1]], 12.85, 0, "l"),   // segue a ficha até Madri; «a los alemanes»
  K(169.2, LIS_T2, 12.5, 0, "io"), K(T_S4, [LIS_T2[0] + 6, LIS_T2[1]], 12.55, 0, "l"),  // de volta: o marido escrevendo; a foto
];
const TK_AR = 180, TK_JU = 190, TK_AL = 200;
const AR0: V2 = [LIS[0] + 200, LIS[1] + 10], AR1: V2 = [MAD[0] - 80, MAD[1] + 10], AR2: V2 = [LIS[0] + 230, LIS[1] + 10];  // em terra, a leste de Lisboa
const arTok = (t: number): V2 => {
  if (t < 168.35) { const u = io(lin(t, 165.75, 167.85)); return [AR0[0] + (AR1[0] - AR0[0]) * u, AR0[1] + (AR1[1] - AR0[1]) * u]; }
  const u = io(lin(t, 168.35, 169.35)); return [AR1[0] + (AR2[0] - AR1[0]) * u, AR1[1] + (AR2[1] - AR1[1]) * u];
};
const andaTok = (t: number) => (t > 165.75 && t < 167.85) || (t > 168.35 && t < 169.35) ? -Math.abs(Math.sin(t * 11)) * 10 : 0;
const tokAr = (flip: boolean, from: number, to: number): Layer => ({ ...Pg(ARA, AR0[0], AR0[1], TK, TK_AR, { flip, life: 0.4 }), from, to,
  mv: (t) => desl(TK, arTok(t)[0] - AR0[0], arTok(t)[1] - AR0[1] + andaTok(t)) });
const JU_TK: V2 = [LIS[0] + 75, LIS[1] + 12], AL_TK: V2 = [MAD[0] + 85, MAD[1] + 10];
const ALE = "c0-aleman-lee";
// o envelope na mão da ficha dela, depois na do alemão
const ENV_TK = 46, ENV_TD = 19.87;
const maoAr = (t: number): V2 => { const p = pt(ARA, AR0[0], 0.84, 0.64, TK_AR, AR0[1], true); return [p[0] + arTok(t)[0] - AR0[0], p[1] + arTok(t)[1] - AR0[1] + andaTok(t)]; };
const maoAl: V2 = pt(ALE, AL_TK[0], 0.78, 0.3, TK_AL, AL_TK[1]);
const envTok = (t: number): V2 => { if (t < 167.95) return maoAr(t); const u = io(lin(t, 167.95, 168.15)), a = maoAr(167.95); return [a[0] + (maoAl[0] - a[0]) * u, a[1] + (maoAl[1] - a[1]) * u]; };
const T_POUSA_SB = 165.35;
const vooSobre2: Layer = hud(CAM3, 15, (w, h) => <Voo w={w} h={h} t0={T_S3} t1={T_POUSA_SB} de={() => COBRE_SB}
  para={(t) => { const c = proj(CAM3, t, envTok(t), ENV_TD); return { x: c[0], y: c[1], u: (esc(CAM3, t, ENV_TD) * ENV_TK) / SB_W, rot: -6 }; }}
  ease={(p) => 1 - Math.pow(1 - p, 2.2)} arco={-40} pw={SB_W} ph={SB_H} face={() => ({ node: <Sobre />, fx: 1 })} />, { to: T_POUSA_SB });
const sobreTok: Layer = H((w, h) => <SobreL w={w} h={h} />, envTok(T_POUSA_SB)[0], envTok(T_POUSA_SB)[1], ENV_TD, ENV_TK, (ENV_TK * SB_H) / SB_W,
  { from: T_POUSA_SB, mv: (t) => ({ ...desl(ENV_TD, envTok(t)[0] - envTok(T_POUSA_SB)[0], envTok(t)[1] - envTok(T_POUSA_SB)[1]), rot: -6 }) });
// a foto do escritório do agregado presa no mapa, com ele dentro; voa até a lente e vira o plano 4
const DS_AGR = [40, 31.14, 16.86, 10.28, 6];
const AG_D = 10.1, AG_HW = (465 * PX * AG_D) / F, AG_P = Wp(1010, 765, AG_D);
const AG_FIG: Fig = { src: "c3-agregado-escucha", x: AG_P[0], yF: AG_P[1], d: AG_D, hw: AG_HW, flip: true };
const FAG_C: V2 = [LIS[0] + 360, LIS[1] - 330], FAG_H = 150, FAG_D = 19.86, T_FAG = 169.7;
const fotoAgMapa: Layer = portalL((w, h) => <Retrato bg="cen-despacho-agregado" figs={[AG_FIG]} w={w} h={h} moldura="foto" />, FAG_C[0], FAG_C[1], FAG_D, (FAG_H * F) / FAG_D,
  { from: 169.1, to: T_FAG, mv: (t) => ({ s: pop(t, 169.1, 0.3), rot: 3 * (1 - clamp((t - 169.1) / 0.3)) }) });
const vooFotoAg: Layer = hud(CAM3, 15, (w, h) => <Voo w={w} h={h} t0={T_FAG} t1={fr(5108)}
  de={(t) => { const c = proj(CAM3, t, FAG_C, FAG_D); return { x: c[0], y: c[1], u: (esc(CAM3, t, FAG_D) * FAG_H) / 1000, rot: 0 }; }}
  para={() => ({ x: 960, y: 540, u: 1.4, rot: 0 })} ease={(p) => Math.pow(p, 1.6)} arco={0} pw={1500} ph={1000}
  face={() => ({ node: <Retrato bg="cen-despacho-agregado" figs={[AG_FIG]} w={1500} h={1000} moldura="foto" />, fx: 1 })} />, { from: T_FAG - 0.005 });
const RAS_LM = rastro([AR0, AR1], (t) => io(lin(t, 165.75, 167.85)), 19.94, 9, "rgba(150,30,24,.9)", { from: 165.7 });
const s3: Shot = { a: T_S3, b: T_S4, fade: 0, focus: TK,
  layers: [FONTES, ...mapa(EU), RAS_LM, pinoL(LIS, T_S3), pinoL(MAD, 166.5),
    Ttela("LISBOA", CAM3, 165.2, [proj(CAM3, 165.2, LIS, 20)[0] + 10, proj(CAM3, 165.2, LIS, 20)[1] + 62], 19.93, 38, 165.0, MAPTXT, 0.3),
    Ttela("MADRID", CAM3, 168.0, [proj(CAM3, 168.0, MAD, 20)[0] - 10, proj(CAM3, 168.0, MAD, 20)[1] + 62], 19.93, 38, 166.6, MAPTXT, 0.3),
    Pg("c2-juan-escribe", JU_TK[0], JU_TK[1], TK, TK_JU, { life: 0.5 }),
    Pg(ALE, AL_TK[0], AL_TK[1], TK, TK_AL, { life: 0.5, from: T_S3 }),
    etq("LOS ALEMANES", CAM3, 168.1, [proj(CAM3, 168.1, AL_TK, TK)[0] + 120, proj(CAM3, 168.1, AL_TK, TK)[1] - 330], TK - 0.05, 50, 167.55,
      proj(CAM3, 168.1, pt(ALE, AL_TK[0], 0.62, 0.12, TK_AL, AL_TK[1]), TK), { to: 168.7 }),
    tokAr(true, T_S3, 168.35), tokAr(false, 168.35, T_S4),
    sobreTok, vooSobre2, fotoAgMapa, vooFotoAg],
  cam: CAM3 };

// ---------------------------------------------------------------------------------------------------------------------
// 4 · Lisboa, o escritório do agregado naval (T_S4 → T_S5)
// ---------------------------------------------------------------------------------------------------------------------
const AR4_D = 10.05, AR4_HW = (450 * PX * AR4_D) / F, AR4_P = Wp(640, 772, AR4_D);
const AG2 = "c3-agregado-cree";
const agFace = face("c3-agregado-escucha", AG_P[0], AG_HW, AG_P[1], true);
const AG_T: V2 = [agFace[0] - 60, -120], TWO4: V2 = [80, -60];
const maoAg = pt(AG2, AG_P[0], 0.05, 0.47, AG_HW, AG_P[1]);
const SHAKE_T: V2 = [(AR4_P[0] + maoAg[0]) / 2 + 30, -150];
const CAM4: Key[] = [
  K(T_S4, [0, 0], 0, 0),
  K(171.25, [-30, 30], 0.9, 0, "io"),                                                        // ela entra
  K(171.95, AG_T, 3.2, 0, "io"), K(173.3, [AG_T[0] + 4, AG_T[1]], 3.25, 0, "l"),             // o agregado ouve
  K(173.95, TWO4, 1.4, 0, "io"), K(174.75, [TWO4[0] + 4, TWO4[1]], 1.45, 0, "l"),            // os dois; «Lisboa»
  K(HITS3.cree, SHAKE_T, 2.6, 0, "o"), K(T_S5, [SHAKE_T[0] + 4, SHAKE_T[1]], 2.7, 0, "l"),   // IMPACTO: «cree», a mão estendida
];
const araceli4: Layer = { ...Pg(ARA, AR4_P[0], AR4_P[1], AR4_D, AR4_HW, { flip: true, life: 0.5 }), from: 170.4, mv: anda(AR4_D, 170.4, 171.3, -520, 10) };
const agregado4: Layer[] = [{ ...figura(AG_FIG, T_S4, 0.7), to: HITS3.cree }, { ...Pg(AG2, AG_P[0], AG_P[1], AG_D, AG_HW, { life: 0.7 }), from: HITS3.cree }];
// a pasta do caso aparece na mão estendida e voa até a lente
const CPW_MAO = 64, CPD_MAO = AG_D - 0.1;
const COBRE_CP: Ret = { x: 960, y: 540, u: 4.6, rot: -6 };
const pastaMao: Layer = H((w, h) => <div style={{ width: w, height: h }}><div style={{ transform: `scale(${w / 460})`, transformOrigin: "0 0" }}><CarpetaCerrada /></div></div>,
  maoAg[0] - CPW_MAO * 0.35, maoAg[1], CPD_MAO, CPW_MAO, (CPW_MAO * CP_H) / 460, { from: 175.42, to: 175.62, mv: (t) => ({ s: pop(t, 175.42, 0.18), rot: -8 }) });
const vooPasta1: Layer = hud(CAM4, 5.5, (w, h) => <Voo w={w} h={h} t0={175.62} t1={fr(5278)}
  de={(t) => { const c = proj(CAM4, t, [maoAg[0] - CPW_MAO * 0.35, maoAg[1]], CPD_MAO); return { x: c[0], y: c[1], u: (esc(CAM4, t, CPD_MAO) * CPW_MAO) / 460, rot: -8 }; }}
  para={() => COBRE_CP} ease={(p) => Math.pow(p, 1.8)} arco={40} pw={460} ph={CP_H} face={() => ({ node: <CarpetaCerrada />, fx: 1 })} />, { from: 175.615 });
const agFaceTela = (tc: number) => proj(CAM4, tc, agFace, AG_D);
const s4: Shot = { a: T_S4, b: T_S5, fade: 0, hits: [HITS3.cree], atmos: { poeira: 16, seed: 37, raios: { x: 0.5, ang: 18, forca: 0.28 } },
  focus: AG_D,
  layers: [FONTES, ...[...nitido(BGP("prof/cen-despacho-agregado", DS_AGR)), araceli4, ...agregado4].flatMap((L) => longe(L, CAM4, T_S4, T_S5)),
    etq("AGREGADO NAVAL DE EE. UU.", CAM4, 172.6, [agFaceTela(172.6)[0] + 440, agFaceTela(172.6)[1] - 60], AG_D - 0.1, 54, 171.9,
      proj(CAM4, 172.6, pt("c3-agregado-escucha", AG_P[0], 0.3, 0.2, AG_HW, AG_P[1], true), AG_D), { to: 173.4 }),
    Ttela("LISBOA · 1942", CAM4, 174.3, [930, 150], 39.0, 54, 173.9, SIGN, 0.45, 175.0),
    pastaMao, vooPasta1],
  cam: CAM4 };

// ---------------------------------------------------------------------------------------------------------------------
// 5 · o mapa (T_S5 → T_S6): a pasta sai de Lisboa, bate em dois «NO», pousa em Londres e abre (a ficha do Juan, «DE
// CONFIANZA»); recua: «INGLATERRA · ABRIL DE 1942», o hidroavião pousa em Plymouth, a ficha do Juan desce; a foto do
// escritório inglês, presa na pasta, voa até a lente
// ---------------------------------------------------------------------------------------------------------------------
const CP_D = 19.88, CPW = 460, CPH = 300;                                  // a pasta aberta em mundo
const P_LON: V2 = [LON[0] + 40, LON[1] + 30];                             // onde a capa fechada pousa
const CARP_C: V2 = [P_LON[0] - CPW / 4, P_LON[1]];                         // a lombada (centro da camada)
const N1 = mapaW(EU, 1085, 1960), N2 = mapaW(EU, 1395, 1460);
// a pasta para com o alto encostando no «NO» (meia altura da capa 150 + meia do carimbo 61)
const P0: V2 = [LIS[0], LIS[1] - 190], C1: V2 = [N1[0], N1[1] + 215], C2: V2 = [N2[0] - 10, N2[1] + 215];
const B1: V2 = [C1[0] + (P0[0] - C1[0]) * 0.22, C1[1] + (P0[1] - C1[1]) * 0.22], B2: V2 = [C2[0] + (C1[0] - C2[0]) * 0.18, C2[1] + (C1[1] - C2[1]) * 0.18];
const lerp2 = (a: V2, b: V2, u: number): V2 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
const T_LAND = 176.35;
const pasta = (t: number): { p: V2; rot: number; s: number } => {
  if (t < T_LAND) return { p: P0, rot: -6, s: 1 };
  if (t < 176.62) return { p: lerp2(P0, C1, Math.pow(lin(t, T_LAND, 176.62), 1.6)), rot: -6, s: 1 };
  if (t < 176.85) { const u = lin(t, 176.62, 176.85); return { p: lerp2(C1, B1, Math.sin(u * Math.PI / 2)), rot: -6 - 26 * Math.sin(u * Math.PI), s: 1 }; }
  if (t < 177.2) return { p: lerp2(B1, C2, io(lin(t, 176.85, 177.2))), rot: -6 + 8 * Math.sin(lin(t, 176.85, 177.2) * 9), s: 1 };
  if (t < 177.42) { const u = lin(t, 177.2, 177.42); return { p: lerp2(C2, B2, Math.sin(u * Math.PI / 2)), rot: -6 + 30 * Math.sin(u * Math.PI), s: 1 }; }
  const u = io(lin(t, 177.42, 178.85)), q = bez(B2, [B2[0] + 300, B2[1] - 700], P_LON, u);
  return { p: q, rot: -6 * (1 - u), s: 1 + 0.22 * Math.sin(Math.PI * u) - (t > 178.85 ? 0 : 0) };
};
const PAS_RAS: V2[] = [P0, C1, B1, C2, B2, ...Array.from({ length: 12 }, (_, i) => bez(B2, [B2[0] + 300, B2[1] - 700], P_LON, (i + 1) / 12))];
const corrido = (t: number) => { // fração do rastro já percorrida (pelos trechos acima)
  if (t < T_LAND) return 0; if (t < 176.62) return 0.12 * lin(t, T_LAND, 176.62); if (t < 177.2) return 0.12 + 0.2 * lin(t, 176.62, 177.2);
  return 0.32 + 0.68 * io(lin(t, 177.42, 178.85));
};
const CAM5: Key[] = [
  K(T_S5, [P0[0], P0[1] + 40], 9.0, 0), K(T_LAND, [P0[0] + 4, P0[1] + 40], 9.0, 0, "l"),                   // a pasta pousa acima do alfinete
  K(176.7, [N1[0] + 60, N1[1] + 170], 8.4, 0, "io"), K(176.9, [N1[0] + 62, N1[1] + 170], 8.45, 0, "l"),      // primeiro «NO»
  K(177.25, [N2[0] + 50, N2[1] + 170], 8.4, 0, "io"), K(177.5, [N2[0] + 52, N2[1] + 170], 8.45, 0, "l"),     // segundo «NO»
  K(178.95, [P_LON[0] - 20, P_LON[1] + 10], 9.5, 0, "io"), K(179.55, [P_LON[0] - 18, P_LON[1] + 10], 9.6, 0, "l"),  // «llega por fin a los ingleses»
  K(180.05, CARP_C, 15.0, 0, "io"), K(182.3, [CARP_C[0] + 3, CARP_C[1]], 15.1, 0, "l"),                            // a pasta aberta: a ficha
  K(182.75, [CARP_C[0] - CPW / 4, CARP_C[1] + 40], 16.0, 0, "io"), K(185.3, [CARP_C[0] - CPW / 4 + 3, CARP_C[1] + 40], 16.1, 0, "l"), // «un espía… confían»
  K(185.85, [-400, 650], -2.0, 0, "io"), K(187.95, [-396, 646], -1.95, 0, "l"),                                    // recua: o hidroavião
  K(188.55, [(PLY[0] + LON[0]) / 2, (PLY[1] + LON[1]) / 2 + 20], 6.0, 0, "io"), K(T_S6, [(PLY[0] + LON[0]) / 2 + 3, (PLY[1] + LON[1]) / 2 + 20], 6.05, 0, "l"),
];
// a pasta: chega da lente fechada, anda pelo mapa, abre em Londres
const vooPasta2: Layer = hud(CAM5, 12.0, (w, h) => <Voo w={w} h={h} t0={T_S5} t1={T_LAND} de={() => COBRE_CP}
  para={(t) => { const c = proj(CAM5, t, P0, CP_D); return { x: c[0], y: c[1], u: (esc(CAM5, t, CP_D) * (CPW / 2)) / 460, rot: -6 }; }}
  ease={(p) => 1 - Math.pow(1 - p, 2.2)} arco={-40} pw={460} ph={CP_H} face={() => ({ node: <CarpetaCerrada />, fx: 1 })} />, { to: T_LAND });
const carpeta: Layer = H((w, h) => <Carpeta w={w} h={h} abre={[179.72, 180.05]} fotoAte={188.6} />, CARP_C[0], CARP_C[1], CP_D, CPW, CPH, { from: T_LAND,
  mv: (t) => { const q = pasta(t), off: V2 = [q.p[0] - P_LON[0], q.p[1] - P_LON[1]]; return { ...desl(CP_D, off[0], off[1]), rot: q.rot, s: q.s }; } });
// a foto do escritório inglês presa na pasta: o retângulo dela em mundo (para o voo)
const PH_C: V2 = [CARP_C[0] + ((PH_AX - 460) / CP_W) * CPW, CARP_C[1] + ((PH_AY - CP_H / 2) / CP_H) * CPH], PH_H = (PH_AH / CP_H) * CPH;
const vooFotoBr: Layer = hud(CAM5, 15, (w, h) => <Voo w={w} h={h} t0={188.6} t1={fr(5681)}
  de={(t) => { const c = proj(CAM5, t, PH_C, CP_D); return { x: c[0], y: c[1], u: (esc(CAM5, t, CP_D) * PH_H) / 1000, rot: 0 }; }}
  para={() => ({ x: 960, y: 540, u: 1.4, rot: 0 })} ease={(p) => Math.pow(p, 1.5)} arco={-80} pw={1500} ph={1000}
  face={() => ({ node: <Retrato bg="cen-despacho-britanico" figs={[]} w={1500} h={1000} moldura="foto" />, fx: 1 })} />, { from: 188.595 });
const NO1 = STAMPL("NO", N1[0], N1[1], 19.85, 360, 176.6, -10), NO2 = STAMPL("NO", N2[0], N2[1], 19.85, 360, 177.18, 8);
// o hidroavião: de Lisboa (fora do quadro, embaixo) a Plymouth, por cima do Atlântico
const AV_A: V2 = [LIS[0], LIS[1]], AV_C: V2 = mapaW(EU, 880, 1560), AV_B: V2 = [PLY[0] - 6, PLY[1] + 18];
const AV_T0 = 186.2, AV_T1 = 187.9;
const avU = (t: number) => io(lin(t, AV_T0, AV_T1));
const avPos = (t: number) => bez(AV_A, AV_C, AV_B, avU(t));
const avRot = (t: number) => { const u = Math.min(0.995, Math.max(0.005, avU(t))), a = bez(AV_A, AV_C, AV_B, u - 0.004), b = bez(AV_A, AV_C, AV_B, u + 0.004); return (Math.atan2(b[0] - a[0], -(b[1] - a[1])) * 180) / Math.PI; };
const AV_D = 19.7, AV_W = 270, AV_H = (AV_W * 240) / 300;
const avion = (sombra: boolean): Layer => H((w, h) => <Avion w={w} h={h} sombra={sombra} />, AV_A[0] + (sombra ? 26 : 0), AV_A[1] + (sombra ? 34 : 0), sombra ? 19.94 : AV_D, AV_W, AV_H, { from: AV_T0,
  mv: (t) => { const p = avPos(t), k = 1 - 0.18 * lin(t, 187.45, AV_T1), sk = sombra ? 1 - 0.7 * lin(t, 187.45, AV_T1) : 0;
    return { ...desl(sombra ? 19.94 : AV_D, p[0] - AV_A[0] - (sombra ? 0 : 0) - (sombra ? 26 * (1 - sk) : 0), p[1] - AV_A[1] - (sombra ? 34 * (1 - sk) : 0)), rot: avRot(t), s: k }; } });
const Onda: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const NOW = useNow(), u = clamp((NOW - t0) / 0.6); if (u <= 0 || u >= 1) return null;
  return <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
    <div style={{ width: w * (0.3 + 0.7 * u), height: h * (0.3 + 0.7 * u), borderRadius: "50%", border: `${w * 0.04}px solid rgba(245,250,255,${(0.9 * (1 - u)).toFixed(2)})` }} /></div>;
};
const AV_RAS = Array.from({ length: 30 }, (_, i) => bez(AV_A, AV_C, AV_B, i / 29));
const JU_PLY: V2 = [PLY[0] + 70, PLY[1] - 4];
const s5: Shot = { a: T_S5, b: T_S6, fade: 0, focus: TK,
  layers: [FONTES, ...mapa(EU),
    rastro(PAS_RAS, corrido, 19.945, 9, "rgba(150,30,24,.9)", { from: T_LAND, to: 185.4 }),
    pinoL(LIS, T_S5), pinoL(LON, 178.4),
    Ttela("LISBOA", CAM5, T_LAND, [proj(CAM5, T_LAND, LIS, 20)[0] - 30, proj(CAM5, T_LAND, LIS, 20)[1] + 60], 19.93, 34, T_S5, MAPTXT, 0, 176.9),
    Ttela("LONDRES", CAM5, 179.2, [proj(CAM5, 179.2, P_LON, 20)[0], proj(CAM5, 179.2, P_LON, 20)[1] - 195], 19.84, 44, 178.9, MAPTXT, 0.3, 179.75),
    NO1, NO2, carpeta, vooPasta2,
    // o recuo: «INGLATERRA · ABRIL DE 1942» (escrito antes de o avião andar), o rastro, o avião e a sombra, a onda do pouso
    Htela((w, h) => <Letreiro w={w} h={h} l1="INGLATERRA" l2="ABRIL DE 1942" from={185.75} />, CAM5, 186.5, [470, 250], 19.0, 600, 200, { from: 185.75, to: 187.72 }),
    Ttela("PLYMOUTH", CAM5, 187.0, [proj(CAM5, 187.0, PLY, 20)[0] - 150, proj(CAM5, 187.0, PLY, 20)[1] + 46], 19.93, 30, 187.75, MAPTXT, 0.3),
    rastro(AV_RAS, (t) => avU(t), 19.946, 10, "rgba(40,50,80,.85)", { from: AV_T0 }),
    avion(true), avion(false),
    H((w, h) => <Onda w={w} h={h} t0={187.85} />, AV_B[0], AV_B[1], 19.93, 260, 160, { from: 187.85, to: 188.5 }),
    { ...Pg("c3-juan-llega", JU_PLY[0], JU_PLY[1], TK, 150, { life: 0.5 }), from: 187.95, mv: (t) => ({ s: pop(t, 187.95, 0.3) }) },
    vooFotoBr],
  cam: CAM5 };

// ---------------------------------------------------------------------------------------------------------------------
// 6 · o escritório inglês de novo (T_S6 → FIM): Juan entra; «GARBO»; o letreiro; a reverência; Tomás; a foto da casa;
// mergulho na janela de cima da foto (o escritório do sobrado, abertura do capítulo 4). Dividido no fim do impacto.
// ---------------------------------------------------------------------------------------------------------------------
const JL = "c3-juan-llega", JL_HW = (470 * PX * PD) / F, JL_P = Wp(430, 745, PD);
const JL_FACE = face(JL, JL_P[0], JL_HW, JL_P[1]);
const JR = "c3-juan-reverencia", JR_HW = JL_HW * 0.66;
const EXP_D = 18.55, EXP_W = (120 * PX * EXP_D) / F, EXP_H = (EXP_W * EX_H) / EX_W, EXP_B = Wp(640, 487, EXP_D);
const EXP_C: V2 = [EXP_B[0], EXP_B[1] - EXP_H / 2];
const JL_T: V2 = [-300, 62], FOLD_T: V2 = [(JL_FACE[0] + EXP_C[0]) / 2 + 20, (JL_FACE[1] + EXP_C[1]) / 2], FOLD_T2: V2 = [EXP_C[0] - 50, EXP_C[1] - 10];
const CAM6: Key[] = [
  K(T_S6, [0, 0], 0, 0),
  K(190.55, JL_T, 2.0, 0, "io"), K(191.75, [JL_T[0] + 6, JL_T[1]], 2.05, 0, "l"),                // «Ahora sí, del lado que él quería»
  K(192.55, FOLD_T, 4.0, 0, "io"), K(HITS3.garbo, [FOLD_T[0] + 4, FOLD_T[1]], 4.05, 0, "l"),     // a pasta do MI5
  K(193.8, FOLD_T2, 4.5, 0, "o"), K(T_S6B, [FOLD_T2[0] + 2, FOLD_T2[1]], 4.52, 0, "l"),            // IMPACTO: «Garbo»
];
const juanEntra: Layer = { ...Pg(JL, JL_P[0], JL_P[1], PD, JL_HW, { life: 0.7 }), from: 189.5, mv: anda(PD, 189.5, 190.45, -950) };
const expediente: Layer = H((w, h) => <Expediente w={w} h={h} />, EXP_C[0], EXP_C[1], EXP_D, EXP_W, EXP_H,
  { from: 191.85, mv: (t) => { const u = clamp((t - 191.85) / 0.22), b = t > 192.07 ? Math.exp(-(t - 192.07) * 12) * Math.abs(Math.sin((t - 192.07) * 30)) * 18 : 0;
    return desl(EXP_D, 0, -700 * (1 - u * u) - b); } });
const selloGarbo: Layer = STAMPL("GARBO", EXP_C[0] + 0.02 * EXP_W, EXP_C[1] + 0.22 * EXP_H, EXP_D - 0.05, EXP_W * 0.86, HITS3.garbo, -10);
const s6a: Shot = { a: T_S6, b: T_S6B, fade: 0, hits: [HITS3.garbo], atmos: { poeira: 16, seed: 39 },
  focus: PD,
  layers: [FONTES, ...britan(CAM6, T_S6, T_S6B, [juanEntra], 1.5), expediente, selloGarbo],
  cam: CAM6 };

const Z6 = camAt(CAM6, T_S6B)[3], ZC = 15;                                // compensa o empurrão de 3% que o impacto deixa
const sc6 = 1.03 + 0.12 * Math.exp(-(T_S6B - HITS3.garbo) / 0.17), Z_6B = ZC - (ZC - Z6) / sc6;
// o letreiro pendurado acima da mesa, na frente da janela
const MQ_D = 19.4, MQ_W = (540 * PX * MQ_D) / F, MQ_H = (MQ_W * 300) / 860, MQ_C = Wp(800, 215, MQ_D);
const marquesina: Layer = H((w, h) => <Marquesina w={w} h={h} />, MQ_C[0], MQ_C[1], MQ_D, MQ_W, MQ_H, { from: T_S6B, to: 198.0,
  mv: (t) => { const u = outC(lin(t, 194.05, 194.42)), v = Math.pow(lin(t, 197.55, 197.95), 2), bal = t > 194.42 ? Math.exp(-(t - 194.42) * 3) * Math.sin((t - 194.42) * 9) * 2 : 0;
    return { ...desl(MQ_D, 0, -1000 * (1 - u) - 1300 * v), rot: bal }; } });
// a foto real da casa de Hendon (recorte sem os carros e sem o número), de pé na mesa; o detalhe da janela de cima substitui
// a foto quando ela fica grande demais (mesmos pixels), e o portal (o escritório do sobrado) fica na janela
// ponytail: o motor não desenha camada a menos de 0,25 da câmera; no fim do mergulho essa distância vale POR_H/140, então
// o portal precisa de ≥ 35 de altura em mundo — por isso a foto tem 400 de largura (com 330 o último quadro perdia o portal)
const HD_D = 18.6, HA_W = 400, HA_H = (HA_W * 469) / 900, KPX = HA_W / 900, BORDE = 9;
const HA_B = Wp(790, 487, HD_D), HA_C: V2 = [HA_B[0], HA_B[1] - BORDE - HA_H / 2];
const VEN: V2 = [HA_C[0] + (450 - 450) * KPX, HA_C[1] + (260.5 - 234.5) * KPX];
// o portal tem a altura do vidro da janela (90 px da foto)
const POR_D = 18.58, POR_H = 90 * KPX, POR_HP = (POR_H * F) / POR_D, HB_H = 220 * KPX;
const T_FOTO = 199.65;
const JR_P = JL_P, TS = "c3-tomas-saluda", TS_HW = (540 * PX * PD) / F, TS_P = Wp(1010, 745, PD);
const TS_FACE = face(TS, TS_P[0], TS_HW, TS_P[1]);
const MQ_T: V2 = [-150, -380], BOW_T: V2 = [-280, -250], TWO6: V2 = [0, -100];
const CAM6B: Key[] = [
  K(T_S6B, FOLD_T2.map((v, i) => v + (i === 0 ? 2 : 0)) as V2, Z_6B, 0),
  K(194.6, MQ_T, 1.8, 0, "io"), K(195.95, [MQ_T[0] + 5, MQ_T[1]], 1.85, 0, "l"),             // «Como Greta Garbo, la estrella de cine»
  K(196.55, BOW_T, 2.6, 0, "io"), K(197.55, [BOW_T[0] + 4, BOW_T[1]], 2.65, 0, "l"),          // «muy buen actor»: a reverência
  K(198.45, TWO6, 3.2, 0, "io"), K(200.45, [TWO6[0] + 4, TWO6[1]], 3.25, 0, "l"),             // Tomás Harris
  ...mergulho(200.5, T_FIM, [TWO6[0] + 4, TWO6[1]], 3.25, VEN, POR_D, POR_HP).slice(1),      // a janela da foto
];
// a foto cobre o quadro quando o portal passa de ≈ 300 px de altura: dali em diante só ela e o portal ficam (o resto do
// escritório chegaria ampliado demais); o detalhe da janela entra quando o portal passa de 640 px
const quando = (alt: number) => { for (let f = Math.ceil(200.5 * 30); f <= 6069; f++) if (POR_D - camAt(CAM6B, f / 30)[3] <= (POR_H * F) / alt) return f / 30 - 0.001; return T_FIM; };
const T_COBRE = quando(300), T_SW = quando(640);
const ate = (L: Layer): Layer => ({ ...L, to: Math.min(L.to ?? 1e9, T_COBRE) });
const juan6: Layer[] = [
  { ...Pg(JL, JL_P[0], JL_P[1], PD, JL_HW, { life: 0.7 }), to: 196.2 },
  { ...Pg(JR, JR_P[0] + 30, JR_P[1], PD, JR_HW, { life: 0.4 }), from: 196.2, to: 198.0 },
  { ...Pg(JL, JL_P[0], JL_P[1], PD, JL_HW, { life: 0.7 }), from: 198.0 },
];
const tomas6: Layer = { ...Pg(TS, TS_P[0], TS_P[1], PD, TS_HW, { life: 0.7 }), from: 197.7, mv: anda(PD, 197.7, 198.35, 900) };
// o foco de luz na reverência (do letreiro até ele)
const Foco: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), o = clamp((NOW - 196.2) / 0.2) * (1 - clamp((NOW - 197.5) / 0.3));
  return <div style={{ width: w, height: h, opacity: o * 0.55, mixBlendMode: "screen", clipPath: "polygon(38% 0, 62% 0, 100% 100%, 0 100%)",
    background: "linear-gradient(rgba(255,236,190,.15), rgba(255,226,170,.75))" }} />;
};
const fotoLayers: Layer[] = [
  ate(H((w, h) => <div style={{ width: w, height: h, background: "#f4efe2", boxShadow: "0 6px 14px rgba(0,0,0,.5)" }} />, HA_C[0], HA_C[1], HD_D + 0.005, HA_W + 2 * BORDE, HA_H + 2 * BORDE,
    { from: T_FOTO, mv: (t) => surge(t, T_FOTO) })),
  O("arquivo/c3-hendon.jpg", HA_C[0], HA_C[1], HD_D, HA_H, { sharp: true, from: T_FOTO, to: T_SW, mv: (t) => surge(t, T_FOTO) }),
  O("arquivo/c3-hendon-ventana.jpg", VEN[0], VEN[1], HD_D - 0.005, HB_H, { sharp: true, from: T_SW }),
  portal("cen-casa-londres", VEN[0], VEN[1], POR_D, POR_HP, { from: T_FOTO, mv: (t) => surge(t, T_FOTO) }),
  ate(Ttela("FOTO REAL · su casa en Hendon, hoy", CAM6B, 200.2, [proj(CAM6B, 200.2, HA_C, HD_D)[0], proj(CAM6B, 200.2, [HA_C[0], HA_C[1] - HA_H / 2 - BORDE], HD_D)[1] - 34],
    HD_D - 0.03, 32, 199.8, LEGENDA, 0, 200.95)),                         // sai antes de o mergulho a ampliar
];
const s6b: Shot = { a: T_S6B, b: FIM, fade: 0, atmos: { poeira: 16, seed: 39 },
  focus: (t) => kfoco(t, [[194.0, PD], [194.4, 16], [195.9, 16], [196.4, PD]]),
  layers: [FONTES, ...britan(CAM6B, T_S6B, FIM, [...juan6, tomas6], 1.5).map(ate),
    ate(expediente), ate(selloGarbo), marquesina,
    ate(H((w, h) => <Foco w={w} h={h} />, (MQ_C[0] + JL_P[0]) / 2 - 60, (MQ_C[1] + JL_P[1]) / 2 + 40, PD - 0.4, 900, 1150, { from: 196.2, to: 197.85 })),
    ate(etq("TOMÁS HARRIS", CAM6B, 199.3, [proj(CAM6B, 199.3, TS_FACE, PD)[0] + 300, proj(CAM6B, 199.3, TS_FACE, PD)[1] + 250], PD - 0.2, 62, 198.88,
      proj(CAM6B, 199.3, pt(TS, TS_P[0], 0.72, 0.3, TS_HW, TS_P[1]), PD), { to: 200.45 })),
    ...fotoLayers],
  cam: CAM6B };

export const SHOTS: Shot[] = [s1, s2, s3, s4, s5, s6a, s6b];
// Fotos reais (licenças em ~/.local/share/my-hub/ecos-camadas/ecr3-garbo/arquivo/LICENCAS.md): canto de cima à direita livre
export const CARDS: Card[] = [
  { src: "araceli-1941", a: 163.0, b: 166.0, w: 250, titulo: "FOTO REAL · 1941", sub: "Araceli González", rot: -3 },
  { src: "harris-1942", a: 199.0, b: 201.6, w: 175, titulo: "FOTO REAL · MI5", sub: "Tomás Harris", rot: 3 },
];
