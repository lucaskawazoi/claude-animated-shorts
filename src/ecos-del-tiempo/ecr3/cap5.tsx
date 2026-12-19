import "./medidas";
// Capítulo 5 do ECR3 «Garbo» (258,65 → 338,75 s, «la cuenta»): o mecanismo do dinheiro é a estrela. Uma câmera só.
// A · Madri (o escritório fatiado, como o capítulo 4 o deixou no portal): a lista «GASTOS DE LA RED» desenrola da mesa, o
//     alemão entra com o maço; IMPACTO no «Alemania»: «PAGA: ALEMANIA»; a câmera sobe ao mapa da parede, que vira o nosso
//     mapa (portal) →
// B · o mapa da Europa na mesa: o caminho do dinheiro em quatro passos numerados que ficam: 1 Londres, o comerciante de
//     fruta quer mandar dinheiro à Espanha; 2 Madri, os alemães depositam pesetas no caixote dele; 3 Londres, ele entrega
//     as libras ao «señor Wills»; 4 a etiqueta vira «OFICIAL DEL SERVICIO SECRETO BRITÁNICO» (IMPACTO). Nenhuma nota cruza
//     o mar. O diagrama inteiro segura 2 s; o papel do informe a Churchill (225.000 pesetas → £2.373, «GARBO» circulado);
//     a pilha de libras de Nigel West se divide em duas (Pujol | os ingleses); IMPACTO no «mentira»: o maço de pesetas
//     do alemão se desdobra em bonecos de papel que voam para a Inglaterra, e a seta «contra ella» volta para ele; a
//     câmera mergulha na foto do escritório presa ao lado dele →
// C · Madri: a pasta «?» (plantada no capítulo 2) se abre: o que Pujol não sabia em Lisboa; «SEGÚN LOS BRITÁNICOS», as
//     fichas de espião alemão caem em PRESO | MUERTO | TRABAJA PARA LONDRES; o alemão compara dois informes, e só nós vemos
//     a marca-d'água «HECHO EN LONDRES» nos dois (IMPACTO no «mentía»); mergulho no mapinha do informe de Garbo →
// D · o mapa: «1942», Garbo escreve; o comboio sai do Clyde e se pinta com as cores do Mediterrâneo; a carta ganha o clipe
//     «RETENIDA»; o comboio desce até a África; a carta chega a Madri depois: «VERDAD», IMPACTO no «TARDE»; a câmera segura
//     no clipe em «A propósito»; a carta voa até a lente →
// E · Madri: a carta pousa na mão do alemão, encantado; a resposta alemã se escreve palavra a palavra («traducido»), e a
//     câmera mergulha nela: o papel vira a mesa do arquivo (capítulo 6).
// Nenhum símbolo nazista em quadro. Números e frases na tela: roteiro-filme.txt e FATOS.md (§ 1 e § 12).
import React from "react";
import { Img, staticFile } from "remotion";
import { camAt } from "../../ponzi/motor";
import type { Key, Layer, Mv, Shot } from "../../ponzi/motor";
import { BGP, F, K, O, T, YELLOW, clamp, mergulho, outC, portal } from "../kit";
import { FACE, PX, Wp, pt, Pg, H, useNow, lin, Retrato, portalL, Stamp, figura, nitido, SIGN } from "../camadas";
import type { Fig, V2 } from "../camadas";
import { MAPA_D, mapa, mapaW } from "./mapa";
import { PastaIncognita } from "./cap2";
import { DIR, fr, r01, asp, io, proj, esc, pop, kfoco, segura, hud, longe, FONTES, PAPEL, MAQ, Relleno, Regua, Etiqueta, boneco, Voo, Pino,
  DS_MAD, A2, A2_D, A2_HW, A2_P, FRENTE, MEIO, FUNDO } from "./cap0";
import type { Ret } from "./cap0";

// a cabeça medida do alemão encantado é o envelope; o rosto fica aqui (elenco.md)
FACE["c5-aleman-admira"] = [0.37, 0.17];

// ---------------------------------------------------------------------------------------------------------------------
// tempos (absolutos do filme) e utilidades
// ---------------------------------------------------------------------------------------------------------------------
const A5 = 258.65, B5 = 338.75;
const T_A2 = fr(7853), T_B1 = fr(7908), T_B2 = fr(8366), T_B3 = fr(8958), T_C1 = fr(9002), T_C2 = fr(9477), T_D1 = fr(9507), T_D2 = fr(9891), T_E = fr(9948);
export const HITS5 = { alemania: 261.22, britanico: 278.35, mentira: 298.05, mentia: 315.36, tarde: 329.16 };
// o impacto deixa a imagem ampliada (1,03 + o resto do soco): o plano seguinte compensa com o z da câmera
const scHit = (T: number, h: number) => 1.03 + 0.12 * Math.exp(-(T - h) / 0.17);
const zComp = (dP: number, z: number, sc: number) => dP - (dP - z) / sc;
const sg = (s: number) => (1 - Math.cos(Math.PI * clamp(s))) / 2;

// escritório de Madri: ponto da pintura → mundo; camada HTML por px da pintura
const MD = 10.7;                                                   // plano da mesa (na frente da fatia da mesa, 10,82)
const WP = (px: number, py: number, d = MD): V2 => Wp(px, py, d);
const HP = (render: (w: number, h: number) => React.ReactNode, px: number, py: number, d: number, wpx: number, hpx: number, extra: Partial<Layer> = {}): Layer => {
  const p = Wp(px, py, d); return H(render, p[0], p[1], d, (wpx * PX * d) / F, (hpx * PX * d) / F, extra);
};
const madrid = () => BGP("prof/cen-oficina-madrid", DS_MAD);

// o mapa da Europa: ponto da imagem (px) → mundo na profundidade d; câmera por ponto e ampliação f (px de tela por px do mapa)
const MP = "mapa-europa" as const;
const md = (px: number, py: number, d: number): V2 => { const w = mapaW(MP, px, py); return [(w[0] * d) / MAPA_D, (w[1] * d) / MAPA_D]; };
const fz = (f: number) => MAPA_D - MAPA_D / f;
const camM = (t: number, px: number, py: number, f: number, e?: Key[5]) => K(t, mapaW(MP, px, py), fz(f), 0, e);
// no mapa, 1 unidade de camada (dx, dy) = 1 px do mapa; tamanhos em px do mapa
const HM = (render: (w: number, h: number) => React.ReactNode, px: number, py: number, wm: number, hm: number, d: number, extra: Partial<Layer> = {}): Layer => {
  const p = md(px, py, d); return H(render, p[0], p[1], d, (wm * d) / F, (hm * d) / F, extra);
};
const TM = (txt: string, px: number, py: number, size: number, from: number, style: React.CSSProperties, write = 0, to?: number, d = 19.6, extra: Partial<Layer> = {}): Layer => {
  const p = md(px, py, d); return { ...T(txt, p[0], p[1], d, size, from, style, write, to), ...extra };
};
const OM = (src: string, px: number, py: number, hm: number, d: number, extra: Partial<Layer> = {}): Layer => { const p = md(px, py, d); return O(src, p[0], p[1], d, (hm * d) / F, extra); };
const PM = (src: string, px: number, py: number, hm: number, d: number, extra: Partial<Layer> = {}): Layer => { const p = md(px, py, d); return Pg(src, p[0], p[1], d, (hm * d) / F, extra); };
type Pup = { src: string; x: number; y: number; h: number; flip?: boolean };
const ptM = (p: Pup, fx: number, fy: number): V2 => { const w = p.h * asp(p.src); return [p.x - w / 2 + (p.flip ? 1 - fx : fx) * w, p.y - p.h + fy * p.h]; };
const qb = (a: V2, c: V2, b: V2, u: number): V2 => [(1 - u) * (1 - u) * a[0] + 2 * (1 - u) * u * c[0] + u * u * b[0], (1 - u) * (1 - u) * a[1] + 2 * (1 - u) * u * c[1] + u * u * b[1]];

// rótulo no mundo: letra clara com contorno escuro proporcional ao corpo
const ROT = (size: number, cor = "#fff6e0"): React.CSSProperties => ({ color: cor, fontFamily: "Baloo", WebkitTextStroke: `${Math.max(3, size * 0.2)}px #1d1813`, paintOrder: "stroke fill", letterSpacing: size * 0.03 });
const AMA = (size: number): React.CSSProperties => ({ ...YELLOW, WebkitTextStroke: `${Math.max(4, size * 0.22)}px #000` });

// vida dos bonecos no mapa; parados enquanto os números se escrevem (pedido do dono do canal)
const vivo = (t: number) => (t < 284.3 ? 1 : t < 284.6 ? 1 - lin(t, 284.3, 284.6) : t < 296.6 ? 0 : lin(t, 296.6, 296.9));
const vida = (k: number, extra?: (t: number) => Mv) => (t: number): Mv => {
  const m = extra?.(t) ?? {}, g = vivo(t);
  return { ...m, rot: (m.rot ?? 0) + g * 0.9 * Math.sin(t * 2.6 + k), s: (m.s ?? 1) * (1 + g * 0.01 * Math.sin(t * 5.2 + k)) };
};
const some = (t0: number, t1: number) => (t: number) => 1 - lin(t, t0, t1);
// na vista do diagrama inteiro (Londres e Madri juntos) números, palavras e bonecos crescem para se lerem
const ov = (t: number) => io(lin(t, 278.95, 279.45)) * (1 - io(lin(t, 281.5, 282.1)));
const cresce = (k: number) => (t: number) => 1 + k * ov(t);

// ---------------------------------------------------------------------------------------------------------------------
// peças em HTML
// ---------------------------------------------------------------------------------------------------------------------
// carimbo de qualquer cor (o do kit é só vermelho)
const Selo: React.FC<{ w: number; h: number; txt: string; from: number; cor: string; rot?: number }> = ({ w, h, txt, from, cor, rot = -9 }) => {
  const NOW = useNow(); if (NOW < from) return null;
  const k = 1 + 1.3 * (1 - outC((NOW - from) / 0.12)), fs = h * 0.55;
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: "Baloo", fontSize: fs, lineHeight: 1.05, color: cor, border: `${fs * 0.1}px solid ${cor}`, borderRadius: fs * 0.16, padding: `${fs * 0.04}px ${fs * 0.22}px 0`,
        transform: `rotate(${rot}deg) scale(${k})`, opacity: clamp((NOW - from) / 0.04), whiteSpace: "nowrap", letterSpacing: fs * 0.03, background: "rgba(255,252,240,.55)" }}>{txt}</div>
    </div>
  );
};
// número do passo (fica na tela)
const Num: React.FC<{ w: number; h: number; n: string; from: number }> = ({ w, h, n, from }) => {
  const NOW = useNow(); if (NOW < from) return null;
  return (
    <div style={{ width: w, height: h, borderRadius: "50%", background: "#1d1813", border: `${w * 0.09}px solid #ffd84a`, boxSizing: "border-box", display: "flex", alignItems: "center",
      justifyContent: "center", transform: `scale(${pop(NOW, from, 0.25)})`, boxShadow: `0 ${w * 0.06}px ${w * 0.12}px rgba(0,0,0,.45)` }}>
      <div style={{ fontFamily: "Baloo", fontSize: w * 0.62, lineHeight: 1, color: "#ffd84a", marginTop: w * 0.1 }}>{n}</div>
    </div>
  );
};
// seta curva que se desenha (coordenadas locais da caixa = px do mapa)
const Seta: React.FC<{ w: number; h: number; p0: V2; c: V2; p1: V2; a: number; b: number; cor: string; e: number }> = ({ w, h, p0, c, p1, a, b, cor, e }) => {
  const NOW = useNow(); if (NOW < a) return null;
  const p = io(clamp((NOW - a) / (b - a))), ang = Math.atan2(p1[1] - c[1], p1[0] - c[0]), L = e * 3.2;
  const head = `M ${p1[0]} ${p1[1]} L ${p1[0] - L * Math.cos(ang - 0.45)} ${p1[1] - L * Math.sin(ang - 0.45)} L ${p1[0] - L * Math.cos(ang + 0.45)} ${p1[1] - L * Math.sin(ang + 0.45)} Z`;
  return (
    <svg width={w} height={h} style={{ overflow: "visible" }}>
      <path d={`M ${p0[0]} ${p0[1]} Q ${c[0]} ${c[1]} ${p1[0]} ${p1[1]}`} fill="none" stroke="#1d1813" strokeWidth={e * 1.9} strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 1`} />
      <path d={`M ${p0[0]} ${p0[1]} Q ${c[0]} ${c[1]} ${p1[0]} ${p1[1]}`} fill="none" stroke={cor} strokeWidth={e} strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 1`} />
      {p > 0.92 ? <path d={head} fill={cor} stroke="#1d1813" strokeWidth={e * 0.45} strokeLinejoin="round" /> : null}
    </svg>
  );
};
const setaM = (p0: V2, c: V2, p1: V2, a: number, b: number, cor: string, e: number, d: number, extra: Partial<Layer> = {}): Layer => {
  const xs = [p0[0], c[0], p1[0]], ys = [p0[1], c[1], p1[1]], pad = 50;
  const x0 = Math.min(...xs) - pad, y0 = Math.min(...ys) - pad, x1 = Math.max(...xs) + pad, y1 = Math.max(...ys) + pad;
  const loc = (q: V2): V2 => [q[0] - x0, q[1] - y0];
  return HM((w, h) => <Seta w={w} h={h} p0={loc(p0)} c={loc(c)} p1={loc(p1)} a={a} b={b} cor={cor} e={e} />, (x0 + x1) / 2, (y0 + y1) / 2, x1 - x0, y1 - y0, d, { from: a, ...extra });
};
// etiqueta de preço com fio, posta em px do mapa
const etqM = (txt: string, px: number, py: number, hm: number, from: number, d: number, fio?: V2, extra: Partial<Layer> = {}): Layer => {
  const wm = hm * (txt.length * 0.33 + 1.0);
  return HM((w, h) => <Etiqueta w={w} h={h} txt={txt} from={from} fio={fio ? [(fio[0] * h) / hm, (fio[1] * h) / hm] : undefined} />, px, py, wm, hm, d, { from, ...extra });
};
// balão de pensamento
const Balao: React.FC<{ w: number; h: number; txt: string; from: number }> = ({ w, h, txt, from }) => {
  const NOW = useNow(); if (NOW < from) return null;
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${pop(NOW, from, 0.3)})`, transformOrigin: "20% 100%" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h * 0.72, borderRadius: h * 0.36, background: "#fffaf0", border: `${h * 0.05}px solid #1d1813`, boxSizing: "border-box",
        display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Baloo", fontSize: h * 0.3, color: "#1d1813", whiteSpace: "nowrap", paddingTop: h * 0.04 }}>{txt}</div>
      {[[0.22, 0.8, 0.13], [0.12, 0.93, 0.08]].map(([x, y, r], i) => <div key={i} style={{ position: "absolute", left: w * x - h * r, top: h * y - h * r, width: 2 * h * r, height: 2 * h * r,
        borderRadius: "50%", background: "#fffaf0", border: `${h * 0.04}px solid #1d1813`, boxSizing: "border-box" }} />)}
    </div>
  );
};
// o caixote de laranjas do comerciante, em Madri (onde caem as pesetas)
const Caixote: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  const NOW = useNow(); if (NOW < from) return null;
  return (
    <svg viewBox="0 0 110 72" width={w} height={h} style={{ overflow: "visible", transform: `scale(${pop(NOW, from, 0.25)})`, transformOrigin: "50% 100%" }}>
      {[[22, 18], [40, 14], [58, 17], [76, 13], [92, 18], [31, 8], [67, 7]].map(([x, y], i) => <circle key={i} cx={x} cy={y + 6} r={10} fill={i % 2 ? "#f08a1c" : "#f5a02e"} stroke="#7a3b06" strokeWidth={1.6} />)}
      <rect x={4} y={22} width={102} height={48} rx={3} fill="#c48a4a" stroke="#4a2a10" strokeWidth={2.4} />
      {[34, 46, 58].map((y) => <line key={y} x1={6} x2={104} y1={y} y2={y} stroke="#8a5a2a" strokeWidth={2} />)}
      <rect x={4} y={22} width={10} height={48} fill="#a87038" stroke="#4a2a10" strokeWidth={2} /><rect x={96} y={22} width={10} height={48} fill="#a87038" stroke="#4a2a10" strokeWidth={2} />
    </svg>
  );
};
// a etiqueta do «señor Wills», que vira no «oficial»
const TagWills: React.FC<{ w: number; h: number; from: number; vira: number }> = ({ w, h, from, vira: tv }) => {
  const NOW = useNow(); if (NOW < from) return null;
  const u = clamp((NOW - tv) / 0.3), sy = Math.max(0.03, Math.abs(Math.cos(Math.PI * u))), depois = u >= 0.5;
  const k = pop(NOW, from, 0.28);
  return (
    <div style={{ width: w, height: h, transform: `scale(${k}) scaleY(${sy})`, transformOrigin: "50% 50%" }}>
      <div style={{ width: w, height: h, background: depois ? "linear-gradient(170deg, #fff4d2, #f1dfae)" : "linear-gradient(170deg, #fbf5e2, #ecdfbf)", border: `${h * 0.05}px solid ${depois ? "#8a1f14" : "#3a2617"}`,
        borderRadius: h * 0.1, boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "Baloo", color: depois ? "#6e150c" : "#2a1a0e",
        boxShadow: "0 3px 6px rgba(0,0,0,.35)", lineHeight: 1.0, paddingTop: h * 0.05 }}>
        {depois ? <><div style={{ fontSize: h * 0.34, letterSpacing: h * 0.01 }}>OFICIAL DEL SERVICIO</div><div style={{ fontSize: h * 0.34, letterSpacing: h * 0.01 }}>SECRETO BRITÁNICO</div></>
          : <div style={{ fontSize: h * 0.46, letterSpacing: h * 0.02 }}>SEÑOR WILLS</div>}
      </div>
    </div>
  );
};
// escrita à mão que aparece da esquerda para a direita
const Escrita: React.FC<{ txt: string; from: number; dur: number; style: React.CSSProperties }> = ({ txt, from, dur, style }) => {
  const NOW = useNow(); if (NOW < from) return null;
  const p = clamp((NOW - from) / dur);
  return <div style={{ whiteSpace: "nowrap", clipPath: `inset(-20% ${(1 - p) * 100}% -20% -5%)`, ...style }}>{txt}</div>;
};

// a lista dos gastos da rede (desenrola da beira da mesa; 27 linhas; «PAGA: ALEMANIA» no impacto)
const LS_X = 590, LS_TOP = 531, LS_WP = 150, LS_HP = 240, LS_A = 258.95, LS_B = 260.1;
const LIS_W = 600, LIS_H = 960;
const Lista: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(); if (NOW < LS_A) return null;
  const p = io(clamp((NOW - LS_A) / (LS_B - LS_A))), s = w / LIS_W;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h * p, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: LIS_W, height: LIS_H, transform: `scale(${s})`, transformOrigin: "0 0",
          background: `linear-gradient(178deg, #f7f0dc, ${PAPEL} 70%, #ddd1b4)`, boxShadow: "inset 0 0 40px rgba(110,80,30,.25)" }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 20, textAlign: "center", fontFamily: MAQ, fontWeight: 700, fontSize: 52, lineHeight: "56px", color: "#2a2018", letterSpacing: 2 }}>GASTOS<br />DE LA RED</div>
          <Regua x={40} y={140} w={520} e={3} />
          {Array.from({ length: 27 }, (_, i) => (
            <React.Fragment key={i}>
              <div style={{ position: "absolute", left: 30, top: 150 + i * 24.5, width: 56, fontFamily: MAQ, fontWeight: 700, fontSize: 19, lineHeight: "22px", color: "#3a2e22", textAlign: "right" }}>{i + 1}</div>
              <div style={{ position: "absolute", left: 104, top: 157 + i * 24.5, height: 8, borderRadius: 2, width: 250 + 120 * r01(i, 31), background: "rgba(45,36,28,.42)" }} />
              <div style={{ position: "absolute", left: 478, top: 157 + i * 24.5, height: 8, width: 72, borderRadius: 2, background: "rgba(45,36,28,.55)" }} />
            </React.Fragment>
          ))}
          <Regua x={40} y={818} w={520} e={3} />
          <div style={{ position: "absolute", left: 40, top: 846, fontFamily: MAQ, fontWeight: 700, fontSize: 42, color: "#2a2018" }}>PAGA:</div>
          {NOW >= HITS5.alemania ? <div style={{ position: "absolute", left: 170, top: 826, width: 420, height: 118 }}><Stamp txt="ALEMANIA" from={HITS5.alemania} rot={-8} w={420} h={118} /></div> : null}
        </div>
      </div>
      {p < 1 ? <div style={{ position: "absolute", left: -w * 0.03, top: h * p - w * 0.05, width: w * 1.06, height: w * 0.1, borderRadius: w * 0.05,
        background: "linear-gradient(#fbf5e2, #d8caa6 60%, #b8a67e)", boxShadow: "0 3px 5px rgba(0,0,0,.35)" }} /> : null}
    </div>
  );
};

// o papel do informe mensal a Churchill (transcrição traduzida; os números no lápis vermelho)
const INF_W = 1000, INF_H = 738;
const CIRC_G = (() => { const pts = Array.from({ length: 48 }, (_, i) => { const a = -2.4 + (i / 47) * (Math.PI * 2 + 0.6);
  return `${(735 + 82 * Math.cos(a) * (1 + 0.03 * Math.sin(a * 3))).toFixed(1)},${(206 + 34 * Math.sin(a)).toFixed(1)}`; }); return "M " + pts.join(" L "); })();
const Informe: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), s = w / INF_W, circ = lin(NOW, 285.9, 286.3);
  const linha: React.CSSProperties = { position: "absolute", left: 50, fontFamily: MAQ, fontSize: 34, lineHeight: "40px", color: "#1d1813", whiteSpace: "nowrap" };
  const lapis: React.CSSProperties = { fontFamily: "Caveat", fontWeight: 700, fontSize: 96, lineHeight: 1, color: "#b3211a" };
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: INF_W, height: INF_H, transform: `scale(${s})`, transformOrigin: "0 0",
        background: "linear-gradient(174deg, #fbf8ee, #efe8d4 60%, #e2d8bc)", boxShadow: "0 18px 40px rgba(0,0,0,.55), inset 0 0 50px rgba(110,80,30,.18)" }}>
        <div style={{ position: "absolute", left: 40, top: 28, width: 920, height: 92, border: "4px solid #8a1f14", boxSizing: "border-box", background: "#fbf7ea",
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: MAQ, color: "#8a1f14", lineHeight: 1.05 }}>
          <div style={{ fontWeight: 700, fontSize: 30, letterSpacing: 2 }}>TRANSCRIPCIÓN</div>
          <div style={{ fontWeight: 700, fontSize: 30 }}>informe mensual a CHURCHILL</div>
        </div>
        <div style={{ position: "absolute", right: 42, top: 128, fontFamily: MAQ, fontSize: 22, color: "#5a4a3a" }}>(traducido)</div>
        <div style={{ ...linha, top: 186 }}>£2.373 han sido transferidas a GARBO</div>
        <div style={{ ...linha, top: 232 }}>por el servicio secreto alemán. Para</div>
        <div style={{ ...linha, top: 278 }}>obtener esa cantidad, los alemanes</div>
        <div style={{ ...linha, top: 324 }}>entregaron 225.000 pesetas.</div>
        <svg viewBox={`0 0 ${INF_W} ${INF_H}`} style={{ position: "absolute", left: 0, top: 0, width: INF_W, height: INF_H, overflow: "visible" }}>
          {circ > 0 ? <path d={CIRC_G} fill="none" stroke="rgba(179,33,26,.9)" strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={`${circ} 1`} /> : null}
        </svg>
        <Regua x={50} y={395} w={900} e={1.5} />
        <div style={{ position: "absolute", left: 60, top: 418 }}><Escrita txt="225.000 pesetas" from={284.82} dur={0.6} style={lapis} /></div>
        <div style={{ position: "absolute", left: 596, top: 418 }}><Escrita txt="→ £2.373" from={287.15} dur={0.45} style={lapis} /></div>
      </div>
    </div>
  );
};

// a pasta «?» (a do capítulo 2) e o que há dentro: o que Pujol não sabia; o quadro dos espiões alemães
const PS_W = 1100, PS_H = 725, T_ABRE = 301.0;
const FICHAS: { x: number; y: number; chega: number; cai: number; caixa: number }[] = [
  { x: 20, y: 92, chega: 305.45, cai: 308.42, caixa: 0 }, { x: 187, y: 92, chega: 305.8, cai: 309.39, caixa: 1 }, { x: 354, y: 92, chega: 306.15, cai: 310.37, caixa: 2 },
  { x: 20, y: 208, chega: 306.5, cai: 308.85, caixa: 0 }, { x: 187, y: 208, chega: 306.85, cai: 309.85, caixa: 1 }, { x: 354, y: 208, chega: 307.2, cai: 310.85, caixa: 2 },
];
const CX_X = [92, 257, 422], CX_Y = 400, CX_W = 494, CX_H = 494 / (1314 / 462);
const ROT_CX: [string, string?][] = [["PRESO"], ["MUERTO"], ["TRABAJA PARA", "LONDRES"]], T_CX = [308.42, 309.39, 310.37];
const Ficha: React.FC = () => (
  <div style={{ width: 140, height: 95, background: "linear-gradient(170deg, #fdfbf4, #ece5d2)", border: "2px solid #6a5a48", borderRadius: 4, boxShadow: "0 4px 8px rgba(0,0,0,.3)", position: "relative" }}>
    <div style={{ position: "absolute", left: 12, top: 14, width: 30, height: 30, borderRadius: "50%", background: "#1d1813" }} />
    <div style={{ position: "absolute", left: 4, top: 44, width: 46, height: 40, borderRadius: "23px 23px 4px 4px", background: "#1d1813" }} />
    <div style={{ position: "absolute", left: 56, top: 18, fontFamily: "Baloo", fontSize: 21, lineHeight: "24px", color: "#2a1a0e" }}>ESPÍA<br />ALEMÁN</div>
    <div style={{ position: "absolute", left: 58, top: 72, width: 70, height: 5, background: "rgba(45,36,28,.35)", borderRadius: 2 }} />
  </div>
);
const Tablero: React.FC = () => {
  const NOW = useNow();
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 514, height: 689 }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 18, textAlign: "center" }}>
        <div style={{ display: "inline-block" }}><Escrita txt="SEGÚN LOS BRITÁNICOS" from={304.27} dur={0.5} style={{ fontFamily: "Baloo", fontSize: 40, color: "#8a1f14", letterSpacing: 1 }} /></div>
      </div>
      {FICHAS.map((f, i) => {
        if (NOW < f.chega) return null;
        const u = outC(clamp((NOW - f.chega) / 0.35)), q = clamp((NOW - f.cai) / 0.38);
        const tx = CX_X[f.caixa] - 70, x = q > 0 ? f.x + (tx - f.x) * io(q) : f.x - (1 - u) * 520, y = q > 0 ? f.y + (465 - f.y) * q * q : f.y;
        return <div key={i} style={{ position: "absolute", left: x, top: y, transform: `rotate(${q > 0 ? 8 * q * (i % 2 ? 1 : -1) : -2 + (i % 3)}deg)` }}><Ficha /></div>;
      })}
      <Img src={staticFile(DIR + "cajas.png")} maxRetries={10} style={{ position: "absolute", left: 10, top: CX_Y, width: CX_W, height: CX_H }} />
      {ROT_CX.map(([a, b], i) => NOW >= T_CX[i] ? (
        <div key={i} style={{ position: "absolute", left: CX_X[i] - 80, top: CX_Y + CX_H * 0.52, width: 160, textAlign: "center", fontFamily: "Baloo", fontSize: b ? 21 : 29, lineHeight: 1.0,
          color: "#2a1608", transform: `scale(${pop(NOW, T_CX[i], 0.22)})` }}>{a}{b ? <><br />{b}</> : null}</div>) : null)}
    </div>
  );
};
const JL: Fig = { src: "c2-juan-escribe", x: Wp(760, 935, 10)[0], yF: Wp(760, 935, 10)[1], d: 10, hw: (640 * PX * 10) / F };
// o título e a legenda da foto somem quando a câmera vai ao quadro (cortados na borda, liam-se «ABÍA» e «LISBOA» na faixa)
const Dentro: React.FC = () => { const o = 1 - lin(useNow(), 303.85, 304.2); return (
  <div style={{ position: "absolute", left: 0, top: 0, width: 550, height: 725, background: "linear-gradient(170deg, #d9b47c, #c79b5e)", boxShadow: "inset 0 0 30px rgba(80,50,10,.35)" }}>
    <div style={{ position: "absolute", left: 36, top: 30, opacity: o }}><Escrita txt="LO QUE PUJOL" from={302.47} dur={0.45} style={{ fontFamily: "Caveat", fontWeight: 700, fontSize: 70, lineHeight: 1, color: "#2a1608" }} /></div>
    <div style={{ position: "absolute", left: 36, top: 104, opacity: o }}><Escrita txt="NO SABÍA" from={302.95} dur={0.35} style={{ fontFamily: "Caveat", fontWeight: 700, fontSize: 70, lineHeight: 1, color: "#2a1608" }} /></div>
    <div style={{ position: "absolute", left: 70, top: 236, transform: "rotate(-3deg)" }}><Retrato bg="cen-lisboa-cuarto" figs={[JL]} w={405} h={270} moldura="foto" /></div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 548, textAlign: "center", fontFamily: MAQ, fontWeight: 700, fontSize: 30, color: "#2a1608", letterSpacing: 1, opacity: o }}>PUJOL · LISBOA, 1941</div>
  </div>
); };
const Pasta: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), u = clamp((NOW - T_ABRE) / 0.42), s = w / PS_W, sx = Math.max(0.02, Math.abs(Math.cos(Math.PI * io(u))));
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: PS_W, height: PS_H, transform: `scale(${s})`, transformOrigin: "0 0" }}>
        {u >= 0.5 ? <div style={{ position: "absolute", left: 550, top: 0, width: 550, height: 725, background: "#b48444", borderRadius: "0 10px 10px 0", boxShadow: "4px 6px 12px rgba(0,0,0,.35)" }}>
          <div style={{ position: "absolute", left: 18, top: 18, width: 514, height: 689, background: "linear-gradient(172deg, #fbf8ee, #ece4cf)" }}><Tablero /></div>
        </div> : null}
        {u < 0.5 ? <div style={{ position: "absolute", left: 55, top: 0, width: 989, height: 725, transformOrigin: "50% 50%", transform: `scaleX(${sx})` }}><PastaIncognita w={989} h={725} /></div>
          : <div style={{ position: "absolute", left: 0, top: 0, width: 550, height: 725, transformOrigin: "100% 50%", transform: `scaleX(${sx})` }}><Dentro /></div>}
      </div>
    </div>
  );
};

// os dois informes que o alemão compara; só nós vemos a marca-d'água
const RP_W = 460, RP_H = 620;
const Reporte: React.FC<{ w: number; h: number; nome: string; de: number; marca: number; mapa?: boolean; seed: number }> = ({ w, h, nome, de, marca, mapa: comMapa, seed }) => {
  const NOW = useNow(), s = w / RP_W, mo = clamp((NOW - marca) / 0.15) * (1 - lin(NOW, 315.95, 316.2));
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: RP_W, height: RP_H, transform: `scale(${s})`, transformOrigin: "0 0", overflow: "hidden",
        background: "linear-gradient(174deg, #fbf8ee, #ece4cf)", boxShadow: "0 8px 16px rgba(0,0,0,.45)" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 22, textAlign: "center", fontFamily: MAQ, fontWeight: 700, fontSize: 36, letterSpacing: 4, color: "#3a2e22" }}>INFORME</div>
        <Regua x={40} y={74} w={380} e={2} />
        {NOW >= de ? <div style={{ position: "absolute", left: 0, right: 0, top: 92, textAlign: "center", fontFamily: "Baloo", fontSize: nome.length > 6 ? 56 : 74, lineHeight: 1, color: "#1d1813",
          transform: `scale(${pop(NOW, de, 0.25)})` }}>{nome}</div> : null}
        <Relleno x={40} y={comMapa ? 196 : 200} w={380} n={comMapa ? 6 : 15} lh={22} seed={seed} />
        {comMapa ? <div style={{ position: "absolute", left: 32, top: 334, width: 396, height: 268, border: "3px solid #3a2e22", background: "#cbbd9f" }} /> : null}
        {mo > 0 ? <div style={{ position: "absolute", left: -40, top: comMapa ? 150 : 240, width: 540, textAlign: "center", transform: "rotate(-24deg)", opacity: 0.82 * mo, fontFamily: "Baloo",
          fontSize: 66, lineHeight: 1.0, color: "rgba(40,120,220,.85)", textShadow: "0 0 14px rgba(120,190,255,.95), 0 0 3px #fff" }}>HECHO EN<br />LONDRES</div> : null}
      </div>
    </div>
  );
};

// a carta de Garbo com o clipe «RETENIDA» (volta no capítulo 7: `<CartaRetenida w h clipe verdad tarde />`, 300 × 220)
export const CR_W = 300, CR_H = 220;
export const CartaRetenida: React.FC<{ w: number; h: number; clipe?: number; verdad?: number; tarde?: number }> = ({ w, h, clipe, verdad, tarde }) => {
  const NOW = useNow(), s = w / CR_W, comClipe = clipe !== undefined && NOW >= clipe;
  const kc = comClipe ? 1 + 0.25 * (1 - outC((NOW - (clipe as number)) / 0.18)) : 1;
  const mao: React.CSSProperties = { position: "absolute", left: 26, fontFamily: "Caveat", fontWeight: 700, fontSize: 30, lineHeight: 1, color: "#1f2a4a", whiteSpace: "nowrap" };
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: CR_W, height: CR_H, transform: `scale(${s})`, transformOrigin: "0 0" }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(172deg, #fcf9ef, #eee6d0)", boxShadow: "0 8px 16px rgba(0,0,0,.45)", borderRadius: 3 }} />
        <div style={{ ...mao, top: 40 }}>CONVOY ALIADO</div>
        <div style={{ ...mao, top: 76, fontSize: 25 }}>colores del Mediterráneo</div>
        <Relleno x={26} y={118} w={248} n={3} lh={20} seed={51} />
        <div style={{ ...mao, top: 182, left: 190, fontSize: 26 }}>— Garbo</div>
        {verdad !== undefined && NOW >= verdad ? <div style={{ position: "absolute", left: 70, top: 92, width: 210, height: 70 }}><Selo txt="VERDAD" from={verdad} cor="#1f7a2e" rot={-7} w={210} h={70} /></div> : null}
        {tarde !== undefined && NOW >= tarde ? <div style={{ position: "absolute", left: 92, top: 138, width: 200, height: 74 }}><Selo txt="TARDE" from={tarde} cor="#c81e1e" rot={6} w={200} h={74} /></div> : null}
        {comClipe ? (
          <div style={{ position: "absolute", left: 16, top: -30, width: 120, height: 120, transform: `scale(${kc})`, transformOrigin: "30% 30%" }}>
            <svg viewBox="0 0 40 90" style={{ position: "absolute", left: 6, top: 0, width: 34, height: 78, overflow: "visible" }}>
              <path d="M 12 70 L 12 14 A 8 8 0 0 1 28 14 L 28 76 A 12 12 0 0 1 4 76 L 4 24" fill="none" stroke="#9a2a20" strokeWidth={4.5} strokeLinecap="round" />
            </svg>
            <div style={{ position: "absolute", left: 30, top: 48, padding: "4px 10px 1px", background: "#c8281e", color: "#fff8ec", fontFamily: "Baloo", fontSize: 24, lineHeight: 1.05,
              letterSpacing: 1, borderRadius: 4, transform: "rotate(-10deg)", boxShadow: "0 3px 6px rgba(0,0,0,.4)", whiteSpace: "nowrap" }}>RETENIDA</div>
          </div>) : null}
      </div>
    </div>
  );
};

// a resposta alemã, palavra a palavra; no mergulho o papel vira a mesa do arquivo (portal do capítulo 6)
const RS_W = 900, RS_H = 600;
const RESP: [string, number, number][] = [["«Lamentamos", 332.93, 0], ["que", 333.67, 0], ["hayan", 333.76, 0], ["llegado", 333.99, 1], ["demasiado", 334.45, 1], ["tarde,", 335.0, 1],
  ["pero", 335.41, 2], ["sus", 335.63, 2], ["últimos", 335.81, 2], ["informes", 336.25, 2], ["fueron", 336.98, 3], ["magníficos».", 337.27, 3]];
const Respuesta: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), s = w / RS_W, arq = io(lin(NOW, 338.12, 338.6));
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: RS_W, height: RS_H, transform: `scale(${s})`, transformOrigin: "0 0", overflow: "hidden",
        background: "linear-gradient(174deg, #fbf8ee, #ede5cf 60%, #e2d8bc)", boxShadow: "inset 0 0 40px rgba(110,80,30,.18)" }}>
        <div style={{ position: "absolute", left: 40, top: 26, width: 820, height: 70, border: "3px solid #8a1f14", boxSizing: "border-box", background: "#fbf7ea", display: "flex", alignItems: "center",
          justifyContent: "center", gap: 18, fontFamily: MAQ, color: "#8a1f14" }}>
          <span style={{ fontWeight: 700, fontSize: 30, letterSpacing: 1 }}>TRANSCRIPCIÓN · RESPUESTA ALEMANA</span><span style={{ fontSize: 22 }}>(traducido)</span>
        </div>
        {[0, 1, 2, 3].map((l) => (
          <div key={l} style={{ position: "absolute", left: 50, top: 140 + l * 104, fontFamily: MAQ, fontWeight: 700, fontSize: 50, lineHeight: "60px", color: "#1d1813", whiteSpace: "nowrap" }}>
            {RESP.filter((r) => r[2] === l).map(([p, t], i) => <span key={i} style={{ opacity: NOW >= t - 0.02 ? 1 : 0 }}>{p} </span>)}
          </div>
        ))}
        {arq > 0 ? <Img src={staticFile(DIR + "cen-archivo-mesa.jpg")} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: RS_W, height: RS_H, opacity: arq }} /> : null}
      </div>
    </div>
  );
};

// navio do comboio (ficha de navio pintada): cinza; depois, com as cores do Mediterrâneo
const T_PINTA = 321.2;
const Barco: React.FC<{ w: number; h: number; k: number; dir: (t: number) => number }> = ({ w, h, k, dir }) => {
  const NOW = useNow(), p = clamp((NOW - T_PINTA - k * 0.18) / 0.5), flip = dir(NOW) < 0;
  const casco = p < 0.5 ? "#6b6f73" : "#e9eef0", faixa = p < 0.5 ? "#55595d" : "#5c8fc4", sup = p < 0.5 ? "#7d8186" : "#a8c8e4";
  return (
    <svg viewBox="0 0 60 24" width={w} height={h} style={{ overflow: "visible", transform: `${flip ? "scaleX(-1) " : ""}scale(${p > 0 && p < 1 ? 1 + 0.15 * Math.sin(Math.PI * p) : 1})` }}>
      <path d="M 2 14 L 58 14 L 52 22 L 7 22 Z" fill={casco} stroke="#1d1813" strokeWidth={1.4} />
      <path d="M 10 17 L 22 14 L 34 19 L 46 14 L 54 16 L 52 19 L 8 19 Z" fill={faixa} opacity={0.9} />
      <rect x={18} y={6} width={20} height={8} fill={sup} stroke="#1d1813" strokeWidth={1.2} /><rect x={26} y={1} width={5} height={6} fill={faixa} stroke="#1d1813" strokeWidth={1} />
    </svg>
  );
};
// rastro tracejado do comboio (polilinha até onde o navio da frente está)
const Estela: React.FC<{ w: number; h: number; x0: number; y0: number; pts: (t: number) => V2[] }> = ({ w, h, x0, y0, pts }) => {
  const NOW = useNow(), P = pts(NOW); if (P.length < 2) return null;
  return <svg width={w} height={h} style={{ overflow: "visible" }}><polyline points={P.map((q) => `${q[0] - x0},${q[1] - y0}`).join(" ")} fill="none" stroke="rgba(29,24,19,.55)" strokeWidth={5} strokeDasharray="14 10" strokeLinecap="round" /></svg>;
};
// extensão do mar à esquerda da folha (as vistas largas passam da borda do mapa; sem ela aparecia a mesa)
const MarExt: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative", background: "rgb(203,189,160)" }}>
    {[439, 822].map((x) => <div key={x} style={{ position: "absolute", left: x, top: 0, width: 2, height: h, background: "rgba(150,132,102,.22)" }} />)}
    {[555, 1111, 1666, 2222, 2777].map((y) => <div key={y} style={{ position: "absolute", left: 0, top: y, width: w, height: 2, background: "rgba(150,132,102,.22)" }} />)}
  </div>
);
const marExt = (): Layer => HM((w, h) => <MarExt w={w} h={h} />, -446, 1500, 900, 3000, MAPA_D + 0.04);

// ---------------------------------------------------------------------------------------------------------------------
// A · Madri (258,65 → T_A2 → T_B1): a lista desenrola; o alemão entra; IMPACTO «Alemania»; subida ao mapa da parede
// ---------------------------------------------------------------------------------------------------------------------
const lista: Layer = HP((w, h) => <Lista w={w} h={h} />, LS_X, LS_TOP + LS_HP / 2, MD, LS_WP, LS_HP, { from: LS_A });
const alemanA: Layer = { ...Pg(A2, A2_P[0], A2_P[1], A2_D, A2_HW, { life: 0.6 }), from: 260.0,
  mv: (t) => { const u = outC(lin(t, 260.0, 260.75)); return { dx: 900 * (1 - u), dy: u < 1 ? -Math.abs(Math.sin((t - 260) * 11)) * 14 : 0 }; } };
const CAM_A1: Key[] = [
  K(A5, [0, 0], 0, 0),
  ...segura(259.85, 260.35, WP(LS_X, 690), 4.8, 0, "io"),       // a lista: «GASTOS DE LA RED», 27 linhas
  ...segura(260.95, HITS5.alemania, WP(745, 590), 1.25, 0, "io"), // o alemão com o maço, a lista inteira
  K(261.5, WP(705, 600), 1.9, 0, "o"), K(T_A2, WP(705, 600), 1.9, 0, "l"),
];
const sA1: Shot = { a: A5, b: T_A2, fade: 0, hits: [HITS5.alemania], atmos: { poeira: 16, seed: 51 },
  focus: (t) => kfoco(t, [[259.0, MD], [260.4, MD], [260.9, 10.0]]),
  layers: [FONTES, ...nitido(madrid()), lista, alemanA], cam: CAM_A1 };

// o mapa da parede (fatia p1) ganha a nossa folha: portal para o mapa da mesa
// (na metade direita do mapa pintado: na esquerda, os quadros da parede, que estão na fatia da frente, tapavam o portal)
const MPAR_D = 33.8, MPAR_W = 200, MPAR_HP = (MPAR_W / 1.5) * PX, MPAR_C: V2 = Wp(478, 262, MPAR_D);
const zA2 = zComp(MD, 1.9, scHit(T_A2, HITS5.alemania));
const CAM_A2: Key[] = [
  ...segura(T_A2, 262.2, WP(705, 600), zA2, 0, "l"),
  K(262.85, MPAR_C, 14.6, 0, "io"),                               // z ≥ 14,3: a borda de cima da fatia p2 não aparece
  ...mergulho(262.85, T_B1, MPAR_C, 14.6, MPAR_C, MPAR_D, MPAR_HP).slice(1),
];
const sA2: Shot = { a: T_A2, b: T_B1, fade: 0, atmos: { poeira: 16, seed: 51 },
  focus: (t) => kfoco(t, [[262.2, MD], [262.8, MPAR_D]]),
  layers: [FONTES, ...[...madrid(), lista, alemanA].flatMap((L) => longe(L, CAM_A2, T_A2, T_B1)),
    portal("cen-mapa-europa", MPAR_C[0], MPAR_C[1], MPAR_D, MPAR_HP, { mv: (t) => ({ o: Math.max(0.001, io(lin(t, 262.3, 262.75))) }) })],
  cam: CAM_A2 };

// ---------------------------------------------------------------------------------------------------------------------
// B · o mapa (T_B1 → T_B3 → T_C1): o caminho do dinheiro, o informe a Churchill, a pilha de West, a mentira paga
// ---------------------------------------------------------------------------------------------------------------------
const DPU = 19.8, DOB = 19.7, DTX = 19.6;
const FR: Pup = { src: "c5-frutero", x: 1660, y: 995, h: 200, flip: true };      // espelhado: entrega à direita
const WI: Pup = { src: "c5-wills-recibe", x: 1880, y: 995, h: 205 };
const AL: Pup = { src: A2, x: 1553, y: 2176, h: 200 };                           // em Madri, estende o maço à esquerda
const JP: Pup = { src: "c0-juan-presenta", x: 1640, y: 995, h: 200 };
const FR_MAO = ptM(FR, 0.11, 0.62), WI_MAO = ptM(WI, 0.04, 0.47), AL_MAO = ptM(AL, 0.07, 0.42);
const T_DIAG_FIM = 287.9;                                        // o diagrama sai quando a fala passa ao total
const fimDiag = (t: number) => 1 - lin(t, T_DIAG_FIM, T_DIAG_FIM + 0.35);
const CXT: V2 = [1400, 2045];                                    // caixote de laranjas (em Madri, à esquerda do alemão)
const T_SETA2: [number, number] = [269.11, 269.6], T_SETA3: [number, number] = [272.2, 272.75];
const S2: [V2, V2, V2] = [[AL_MAO[0] - 8, AL_MAO[1] + 6], [1462, 1992], [CXT[0] + 22, CXT[1] - 30]];
const S3: [V2, V2, V2] = [[FR_MAO[0] + 8, FR_MAO[1] - 12], [1768, 852], [WI_MAO[0] - 8, WI_MAO[1] - 2]];
const ESPOT: V2[] = [[1540, 1045], [1630, 1035], [1720, 1030], [1810, 1055], [1510, 1120], [1600, 1115], [1690, 1110], [1780, 1115], [1870, 1135], [1560, 1195], [1660, 1200], [1760, 1193]];
const ESRC = [...FRENTE.slice(0, 5), ...MEIO.slice(0, 4), ...FUNDO.slice(0, 3)];
const FOTO_M: V2 = [1380, 1900], FOTO_MHP = 120, FOTO_MD = DOB;   // foto do escritório presa no mapa, ao lado do alemão
// pessoas do escritório no começo do plano C (dentro da foto e no plano, iguais)
const DU = "c2-aleman-duda", DU_D = 12.5, DU_HW = (451 * PX * DU_D) / F, DU_P: V2 = Wp(390, 747, DU_D);
const PASTA_C: [number, number] = [590, 458.5], PASTA_WP = 220, PASTA_HP = 145;
const FotoOficina: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  // a foto: a pintura, o alemão (atrás da mesa: a fatia da mesa por cima dele, como no plano) e a pasta fechada
  const ph = (DU_HW * F) / DU_D / PX, pw = ph * asp(DU), px = 390, py = 747;
  const dentro = (
    <>
      <Img src={staticFile(DIR + DU + ".png")} maxRetries={10} style={{ position: "absolute", left: px - pw / 2, top: py - ph, width: pw, height: ph }} />
      <Img src={staticFile(DIR + "prof/cen-oficina-madrid-p3.png")} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024 }} />
      <Img src={staticFile(DIR + "prof/cen-oficina-madrid-p4.png")} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: 1536, height: 1024 }} />
      <div style={{ position: "absolute", left: PASTA_C[0] - PASTA_WP / 2, top: PASTA_C[1] - PASTA_HP / 2 }}><Pasta w={PASTA_WP} h={PASTA_HP} /></div>
    </>
  );
  return <Retrato bg="cen-oficina-madrid" figs={[]} w={w} h={h} moldura="foto" dentro={dentro} />;
};

const mapaB = (): Layer[] => [
  ...mapa(MP), marExt(),
  // passo 1 · Londres: o comerciante de fruta quer mandar dinheiro à Espanha
  HM((w, h) => <Pino w={w} h={h} from={263.85} />, 1826, 943, 22, 22, 19.9, { from: 263.85, to: 288.4, mv: (t) => ({ o: fimDiag(t) }) }),
  TM("LONDRES", 1795, 1042, 36, 263.9, ROT(36), 0.3, 288.4, DTX, { mv: (t) => ({ o: fimDiag(t) * (1 - lin(t, 278.3, 278.4) * (1 - lin(t, 279.0, 279.3))), s: cresce(0.6)(t) }) }), // some no empurrão do impacto (cairia na faixa)
  { ...PM(FR.src, FR.x, FR.y, FR.h, DPU, { flip: true, life: 0 }), from: 263.95, to: 288.5,
    mv: vida(0.3, (t) => ({ s: pop(t, 263.95, 0.3) * cresce(0.25)(t), dx: -260 * io(lin(t, T_DIAG_FIM, 288.4)), o: 1 - lin(t, 288.1, 288.4) })) },
  HM((w, h) => <Num w={w} h={h} n="1" from={264.0} />, 1545, 842, 52, 52, DTX, { from: 264.0, to: 288.4, mv: (t) => ({ o: fimDiag(t), s: cresce(0.9)(t) }) }),
  etqM("COMERCIANTE DE FRUTA", 1440, 935, 36, 264.9, DTX, [310, -4], { to: 288.4, mv: (t) => ({ o: fimDiag(t), s: cresce(0.2)(t), dx: -40 * ov(t) }) }),
  HM((w, h) => <Balao w={w} h={h} txt="DINERO → ESPAÑA" from={266.09} />, 1600, 712, 270, 100, DTX, { from: 266.09, to: 268.2, mv: (t) => ({ o: 1 - lin(t, 267.85, 268.15) }) }),
  // passo 2 · Madri: os alemães depositam pesetas para ele
  HM((w, h) => <Pino w={w} h={h} from={268.3} />, 1553, 2176, 22, 22, 19.9, { from: 268.3 }),
  { ...PM(AL.src, AL.x, AL.y, AL.h, DPU, { life: 0 }), from: 268.35, to: T_C1, mv: vida(1.1, (t) => ({ s: pop(t, 268.35, 0.3) * cresce(0.25)(t) })) },
  HM((w, h) => <Caixote w={w} h={h} from={268.6} />, CXT[0], CXT[1], 110, 72, DOB, { from: 268.6, to: 288.4, mv: (t) => ({ o: fimDiag(t) }) }),
  setaM(S2[0], S2[1], S2[2], T_SETA2[0], T_SETA2[1], "#e8c25a", 9, DOB + 0.02, { to: 288.4, mv: (t) => ({ o: fimDiag(t) }) }),
  OM("fajo", AL_MAO[0], AL_MAO[1], 22, DOB - 0.02, { from: 269.0, to: 270.15,
    mv: (t) => { const u = io(clamp((t - T_SETA2[0]) / (T_SETA2[1] - T_SETA2[0] + 0.3))), q = qb(S2[0], S2[1], S2[2], u); return { dx: q[0] - AL_MAO[0], dy: q[1] - AL_MAO[1] + 14 * u, o: 1 - lin(t, 269.9, 270.15), rot: -10 * u }; } }),
  TM("PESETAS", 1440, 1952, 34, 269.65, AMA(34), 0.35, 288.4, DTX, { mv: (t) => ({ o: fimDiag(t), s: cresce(0.6)(t) }) }),
  TM("MADRID", 1720, 2030, 32, 270.29, ROT(32), 0.35, 288.4, DTX, { mv: (t) => ({ o: fimDiag(t), s: cresce(0.6)(t) }) }),
  HM((w, h) => <Num w={w} h={h} n="2" from={268.6} />, 1645, 1945, 52, 52, DTX, { from: 268.6, to: 288.4, mv: (t) => ({ o: fimDiag(t), s: cresce(0.9)(t) }) }),
  // passo 3 · Londres: ele entrega o mesmo em libras ao «señor Wills»
  { ...PM(WI.src, WI.x, WI.y, WI.h, DPU, { life: 0 }), from: 271.2, to: 296.9,
    mv: vida(2.2, (t) => ({ dx: 260 * (1 - outC(lin(t, 271.2, 271.65))), o: 1 - lin(t, 296.5, 296.85), s: cresce(0.25)(t) })) },
  setaM(S3[0], S3[1], S3[2], T_SETA3[0], T_SETA3[1], "#e8c25a", 8, DOB + 0.02, { to: 288.4, mv: (t) => ({ o: fimDiag(t) }) }),
  OM("libras", FR_MAO[0], FR_MAO[1], 22, DOB - 0.02, { from: 271.6, to: 288.4,
    mv: (t) => { const u = io(clamp((t - 272.38) / 0.62)), q = qb(S3[0], S3[1], S3[2], u); return { dx: q[0] - FR_MAO[0], dy: q[1] - FR_MAO[1] + (WI_MAO[1] - S3[2][1]) * u, o: fimDiag(t) * clamp((t - 271.6) / 0.12) }; } }),
  TM("LIBRAS", 1752, 952, 30, 272.38, AMA(30), 0.35, 288.4, DTX, { mv: (t) => ({ o: fimDiag(t), s: cresce(0.6)(t) }) }),
  HM((w, h) => <Num w={w} h={h} n="3" from={271.6} />, 1770, 808, 50, 50, DTX, { from: 271.6, to: 288.4, mv: (t) => ({ o: fimDiag(t), s: cresce(0.9)(t) }) }),
  // passo 4 · o «señor Wills» era um oficial do serviço secreto britânico
  HM((w, h) => <TagWills w={w} h={h} from={274.12} vira={276.84} />, 2108, 852, 335, 84, DTX, { from: 274.12, to: 288.4, mv: (t) => ({ o: fimDiag(t), s: cresce(0.35)(t), dx: 70 * ov(t) }) }),
  HM((w, h) => <Num w={w} h={h} n="4" from={276.84} />, 1975, 770, 52, 52, DTX - 0.01, { from: 276.84, to: 288.4, mv: (t) => ({ o: fimDiag(t), s: cresce(0.9)(t), dy: 12 * ov(t) }) }),
  // o total de Nigel West e a divisão (números parados, bonecos parados)
  TM("SEGÚN EL HISTORIADOR NIGEL WEST", 1770, 690, 26, 288.61, ROT(26), 0.6, 296.6, DTX, { mv: (t) => ({ o: some(296.3, 296.6)(t) }) }),
  TM("£31.000", 1772, 748, 56, 291.05, AMA(56), 0.45, 296.6, DTX, { mv: (t) => ({ o: some(296.3, 296.6)(t) }) }),
  ...[[1745, 0], [1745, 1], [1745, 2], [1745, 3], [1801, 0], [1801, 1], [1801, 2]].map(([x, k], i) => {
    const esq = i < 4, ch = 288.6 + i * 0.07, sai = esq ? 293.33 : 295.01, dx = esq ? -68 : 50;
    return OM("libras", x, 995 - 12 - k * 23, 23, DOB - 0.01 * i, { from: ch, to: 296.9,
      mv: (t) => ({ dy: -420 * Math.pow(1 - clamp((t - ch) / 0.28), 2), dx: dx * io(clamp((t - sai - (esq ? 0 : 0) - k * 0.04) / 0.45)), o: 1 - lin(t, 296.5, 296.85) }) });
  }),
  { ...PM(JP.src, JP.x, JP.y, JP.h, DPU, { life: 0 }), from: 292.3, to: 296.9, mv: vida(0.7, (t) => ({ s: pop(t, 292.3, 0.3), o: 1 - lin(t, 296.5, 296.85) })) },
  TM("£17.554 · PUJOL", 1610, 1045, 30, 293.33, AMA(30), 0.85, 296.6, DTX, { mv: (t) => ({ o: some(296.3, 296.6)(t) }) }),
  TM("EL RESTO · INGLESES", 1925, 1045, 30, 295.01, AMA(30), 0.7, 296.6, DTX, { mv: (t) => ({ o: some(296.3, 296.6)(t) }) }),
  // a mentira paga: o maço do alemão vira bonecos de papel que voam para a Inglaterra; a seta «contra ella» volta para ele
  ...ESPOT.map((p, i) => {
    const t0 = HITS5.mentira + i * 0.035, dur = 0.62 + 0.04 * (i % 4), hm = 70, wf = md(p[0], p[1], 19.75), ws = md(AL_MAO[0], AL_MAO[1] + 20, 19.75);
    return boneco(ESRC[i], wf[0], wf[1], 19.75, (hm * 19.75) / F, {}, { from: t0, to: T_C1,
      mv: (t) => { const u = clamp((t - t0) / dur), e = 1 - Math.pow(1 - u, 2); return { dx: ((ws[0] - wf[0]) * (1 - e) * F) / 19.75, dy: ((ws[1] - wf[1]) * (1 - e) * F) / 19.75 - 260 * Math.sin(Math.PI * u), rot: (1 - u) * 540 * (i % 2 ? 1 : -1), s: 0.5 + 0.5 * e }; } });
  }),
  OM("fajo", AL_MAO[0], AL_MAO[1] + 4, 24, DOB - 0.03, { from: 297.0, to: HITS5.mentira + 0.12, mv: (t) => ({ s: pop(t, 297.0, 0.25) * (1 + 0.6 * lin(t, HITS5.mentira - 0.05, HITS5.mentira + 0.1)), o: 1 - lin(t, HITS5.mentira, HITS5.mentira + 0.12) }) }),
  TM("LA MENTIRA", 1700, 1275, 54, 298.1, AMA(54), 0, T_C1),
  setaM([1745, 1315], [1820, 1700], [1600, 1960], 299.16, 299.5, "#d8322a", 14, DOB + 0.03, { to: T_C1 }),
  portalL((w, h) => <FotoOficina w={w} h={h} />, md(FOTO_M[0], FOTO_M[1], FOTO_MD)[0], md(FOTO_M[0], FOTO_M[1], FOTO_MD)[1], FOTO_MD, FOTO_MHP,
    { from: 298.85, mv: (t) => ({ dy: -700 * Math.pow(1 - clamp((t - 298.85) / 0.3), 2), rot: -8 * (1 - clamp((t - 298.85) / 0.3)) }) }),
];

const zB1hit = fz(2.3);
const CAM_B1: Key[] = [
  K(T_B1, [0, 0], 0, 0),
  ...segura(264.45, 265.75, mapaW(MP, 1690, 900), fz(1.9), 0, "io"),   // 1 · o comerciante em Londres
  ...segura(266.35, 267.62, mapaW(MP, 1680, 900), fz(1.95), 0, "io"),                                  // o balão
  ...segura(268.55, 270.82, mapaW(MP, 1560, 2060), fz(2.0), 0, "io"),                                 // 2 · Madri
  ...segura(271.5, 273.3, mapaW(MP, 1768, 895), fz(1.9), 0, "io"),                                    // 3 · a entrega
  ...segura(274.0, 275.65, mapaW(MP, 1862, 880), fz(1.72), 0, "io"),                                    // «señor Wills»
  ...segura(276.4, HITS5.britanico, mapaW(MP, 1990, 912), fz(2.12), 0, "io"),                          // 4 · a etiqueta vira
  K(278.62, mapaW(MP, 1992, 910), zB1hit, 0, "o"), K(T_B2, mapaW(MP, 1992, 910), zB1hit, 0, "l"),
];
const sB1: Shot = { a: T_B1, b: T_B2, fade: 0, hits: [HITS5.britanico], focus: MAPA_D, layers: [FONTES, ...mapaB()], cam: CAM_B1 };

// o diagrama inteiro, o papel do informe à esquerda (no mar), a pilha de West em Londres, a mentira
const OVD: V2 = [1530, 1738];                                   // vista dos bonecos: Madri acima da legenda
const OV: V2 = [1530, 1568], F_OV = 0.635, Z_OV = fz(F_OV);
const zB2 = zComp(MAPA_D, zB1hit, scHit(T_B2, HITS5.britanico));
const C_OV = mapaW(MP, OV[0], OV[1]);
const INF_D = 15, INF_S: V2 = [480, 470], INF_WPX = 830, INF_HPX = (830 * INF_H) / INF_W;
const INF_C: V2 = [C_OV[0] + ((INF_S[0] - 960) * (INF_D - Z_OV)) / F, C_OV[1] + ((INF_S[1] - 540) * (INF_D - Z_OV)) / F];
const INF_K = F / (INF_D - Z_OV);
const informe: Layer = H((w, h) => <Informe w={w} h={h} />, INF_C[0], INF_C[1], INF_D, INF_WPX / INF_K, INF_HPX / INF_K, { from: 281.15, to: 288.45,
  mv: (t) => ({ dx: -1700 * Math.pow(1 - outC(clamp((t - 281.15) / 0.45)), 1) - 1900 * Math.pow(clamp((t - 287.95) / 0.45), 2), rot: -3 * (1 - outC(clamp((t - 281.15) / 0.45))) - 2 }) });
const zInf = (k: number) => INF_D - (INF_D - Z_OV) / k;
const CAM_B2: Key[] = [
  ...segura(T_B2, 278.95, mapaW(MP, 1992, 910), zB2, 0, "l"),
  ...segura(279.4, 281.4, C_OV, Z_OV, 0, "io"),                                                         // o diagrama completo: 2 s
  ...segura(282.25, 284.75, [INF_C[0] + 20, INF_C[1] - 30], zInf(1.42), 0, "io"),                       // o informe a Churchill
  ...segura(285.2, 287.9, [INF_C[0] + 10, INF_C[1] + 60], zInf(1.6), 0, "io"),                          // os números
  ...segura(288.6, 290.75, mapaW(MP, 1770, 880), fz(1.6), 0, "io"),                                     // a pilha, «según Nigel West»
  ...segura(291.3, 292.45, mapaW(MP, 1772, 852), fz(1.85), 0, "io"),                                    // £31.000
  ...segura(293.0, 294.65, mapaW(MP, 1700, 905), fz(1.72), 0, "io"),                                    // a metade de Pujol
  ...segura(295.2, 296.35, mapaW(MP, 1840, 905), fz(1.72), 0, "io"),                                    // o resto, os ingleses
  ...segura(296.95, HITS5.mentira, mapaW(MP, 1565, 2075), fz(1.9), 0, "io"),                           // «Alemania estaba pagando»: o maço
  K(298.55, mapaW(MP, OVD[0], OVD[1]), fz(0.64), 0, "o"), K(T_B3, mapaW(MP, OVD[0], OVD[1]), fz(0.64), 0, "l"), // os bonecos voam
];
const sB2: Shot = { a: T_B2, b: T_B3, fade: 0, hits: [HITS5.mentira], focus: MAPA_D, layers: [FONTES, ...mapaB(), informe], cam: CAM_B2 };
const zB3 = zComp(MAPA_D, fz(0.64), scHit(T_B3, HITS5.mentira));
const FOTO_W = md(FOTO_M[0], FOTO_M[1], FOTO_MD);
const CAM_B3: Key[] = [
  ...segura(T_B3, 299.35, mapaW(MP, OVD[0], OVD[1]), zB3, 0, "l"),
  ...mergulho(299.35, T_C1, mapaW(MP, OVD[0], OVD[1]), zB3, FOTO_W, FOTO_MD, FOTO_MHP).slice(1),
];
const sB3: Shot = { a: T_B3, b: T_C1, fade: 0, focus: MAPA_D, layers: [FONTES, ...mapaB()], cam: CAM_B3 };

// ---------------------------------------------------------------------------------------------------------------------
// C · Madri (T_C1 → T_C2 → T_D1): a pasta «?» se abre; o quadro dos britânicos; os dois informes; mergulho no mapinha
// ---------------------------------------------------------------------------------------------------------------------
const DU_FIG: Fig = { src: DU, x: DU_P[0], yF: DU_P[1], d: DU_D, hw: DU_HW };
const pasta: Layer = HP((w, h) => <Pasta w={w} h={h} />, PASTA_C[0], PASTA_C[1], MD, PASTA_WP, PASTA_HP,
  { to: 312.35, mv: (t) => ({ dy: 260 * Math.pow(lin(t, 311.85, 312.3), 2), o: 1 - lin(t, 311.95, 312.3) }) });
const R1_C: V2 = [545, 451], R2_C: V2 = [682, 451], R_WP = 115, R_HP = 155;
const INSET_C: V2 = [545, 490.5], INSET_D = 10.66, INSET_HP = 64 * PX, INSET_W = Wp(INSET_C[0], INSET_C[1], INSET_D);
const surge = (t0: number) => (t: number) => ({ dy: 40 * (1 - outC(clamp((t - t0) / 0.3))), o: clamp((t - t0) / 0.15) });
const reportes: Layer[] = [
  HP((w, h) => <Reporte w={w} h={h} nome="GARBO" de={313.28} marca={HITS5.mentia} mapa seed={61} />, R1_C[0], R1_C[1], 10.68, R_WP, R_HP, { from: 312.3, mv: surge(312.3) }),
  HP((w, h) => <Reporte w={w} h={h} nome="OTRO ESPÍA" de={313.98} marca={HITS5.mentia + 0.05} seed={62} />, R2_C[0], R2_C[1], 10.67, R_WP, R_HP, { from: 312.45, mv: surge(312.45) }),
  portal("cen-mapa-europa", INSET_W[0], INSET_W[1], INSET_D, INSET_HP, { from: 312.3, mv: surge(312.3) }),
];
const Z_SPREAD = MD * (1 - 1 / 4.9), Z_PAG = MD * (1 - 1 / 5.4);
const CAM_C1: Key[] = [
  K(T_C1, [0, 0], 0, 0),
  ...segura(300.85, 301.4, WP(520, 445), 3.3, 0, "io"),                         // o alemão desconfiado e a pasta
  ...segura(302.15, 303.4, WP(590, 458.5), Z_SPREAD, 0, "io"),                  // a pasta aberta: o que Pujol não sabia
  ...segura(304.05, 305.35, WP(645, 456), Z_PAG, 0, "io"),                      // «según los británicos»
  ...segura(305.75, 307.95, WP(645, 446), Z_PAG + 0.12, 0, "io"),               // as fichas chegam
  ...segura(308.25, 311.55, WP(645, 464), Z_PAG + 0.06, 0, "io"),               // preso, muerto, trabajando para ellos
  ...segura(312.45, HITS5.mentia, WP(540, 440), 3.4, 0, "io"),                  // o alemão compara dois informes
  K(315.62, WP(585, 452), 4.3, 0, "o"), K(T_C2, WP(585, 452), 4.3, 0, "l"),
];
// o alemão (perto da lente) sai de quadro enquanto a câmera está colada na pasta e volta para comparar os informes
const duSome = (L: Layer): Layer => ({ ...L, mv: (t) => { const m = L.mv ? L.mv(t) : {}; return { ...m, o: (m.o ?? 1) * (1 - lin(t, 301.6, 302.0) * (1 - lin(t, 311.7, 312.1))) }; } });
const sC1: Shot = { a: T_C1, b: T_C2, fade: 0, hits: [HITS5.mentia], atmos: { poeira: 14, seed: 53 },
  focus: (t) => kfoco(t, [[T_C1, DU_D], [300.9, 11.4], [301.3, MD], [311.7, MD], [312.4, 11.2]]),
  layers: [FONTES, ...nitido(madrid()), duSome(figura(DU_FIG, T_C1, 0.9)), pasta, ...reportes], cam: CAM_C1 };
const zC2 = zComp(10.68, 4.3, scHit(T_C2, HITS5.mentia));
const CAM_C2: Key[] = [
  ...segura(T_C2, 316.0, WP(585, 452), zC2, 0, "l"),
  ...mergulho(316.0, T_D1, WP(585, 452), zC2, INSET_W, INSET_D, INSET_HP).slice(1),
];
const sC2: Shot = { a: T_C2, b: T_D1, fade: 0, atmos: { poeira: 14, seed: 53 }, focus: (t) => kfoco(t, [[316.0, 11.2], [316.5, INSET_D]]),
  layers: [FONTES, ...[...madrid(), figura(DU_FIG, T_C1, 0.9), ...reportes].flatMap((L) => longe(L, CAM_C2, T_C2, T_D1, 0.6))], cam: CAM_C2 };

// ---------------------------------------------------------------------------------------------------------------------
// D · o mapa (T_D1 → T_D2 → T_E): 1942, o comboio pintado, a carta retida, a África, «VERDAD», «TARDE», o clipe
// ---------------------------------------------------------------------------------------------------------------------
const JE: Pup = { src: "c2-juan-escribe", x: 1826, y: 995, h: 200 };
const AL2: Pup = { src: "c0-aleman-lee", x: 1553, y: 2176, h: 200 };
const CARTA_L: V2 = [1950, 930], CARTA_M: V2 = [1405, 2180], CARTA_WM = 150, CARTA_HM = 110, CARTA_D = 19.6;
const T_CLIPE = 322.55, T_VOA: [number, number] = [326.35, 327.0], T_VERDAD = 327.28;
const ROTA: V2[] = [[1470, 520], [1415, 545], [1340, 500], [1180, 495], [1000, 560], [880, 760], [860, 1150], [900, 1650], [960, 2150], [1050, 2500], [1250, 2640], [1430, 2665], [1720, 2630], [2010, 2585]];
const SEGS = ROTA.slice(1).map((p, i) => Math.hypot(p[0] - ROTA[i][0], p[1] - ROTA[i][1])), ROTA_L = SEGS.reduce((a, b) => a + b, 0);
const naRota = (s: number): V2 => {
  let r = Math.max(0, Math.min(ROTA_L, s));
  for (let i = 0; i < SEGS.length; i++) { if (r <= SEGS[i]) { const u = r / SEGS[i]; return [ROTA[i][0] + (ROTA[i + 1][0] - ROTA[i][0]) * u, ROTA[i][1] + (ROTA[i + 1][1] - ROTA[i][1]) * u]; } r -= SEGS[i]; }
  return ROTA[ROTA.length - 1];
};
const T_ZARPA = 323.1, T_LLEGA = 326.1;
const sLead = (t: number) => sg((t - T_ZARPA) / (T_LLEGA - T_ZARPA)) * ROTA_L;
const NAV: [number, number, number][] = [[0, 0, 0], [-1, -21, 15], [-2, 18, 18], [-3, -9, -18], [-4, 12, -12]]; // [atraso na rota, dx, dy]
const sNav = (k: number, t: number) => Math.max(0, sLead(t) - k * 44);
const navios: Layer[] = NAV.map(([k, ox, oy], i) => {
  const dir = (t: number) => { const s = sNav(-k, t); if (s <= 0) return 1; const a = naRota(s - 4), b = naRota(s + 4); return b[0] - a[0] >= 0 ? 1 : -1; };
  return HM((w, h) => <Barco w={w} h={h} k={i} dir={dir} />, ROTA[0][0] + ox, ROTA[0][1] + oy, 84, 34, DOB - 0.01 * i, { from: 320.24 + i * 0.08,
    mv: (t) => { const p = naRota(sNav(-k, t)); return { dx: p[0] - ROTA[0][0], dy: p[1] - ROTA[0][1] + Math.sin(t * 3 + i) * 1.5, s: pop(t, 320.24 + i * 0.08, 0.25) }; } });
});
const ESTX0 = 820, ESTY0 = 460, ESTX1 = 2060, ESTY1 = 2700;
const estelaPts = (t: number): V2[] => { const s = sLead(t); if (s <= 0) return []; const out: V2[] = [ROTA[0]]; let acc = 0;
  for (let i = 0; i < SEGS.length; i++) { if (acc + SEGS[i] < s) { out.push(ROTA[i + 1]); acc += SEGS[i]; } else { out.push(naRota(s)); break; } } return out; };
const cartaMv = (t: number): Mv => {
  const u = clamp((t - T_VOA[0]) / (T_VOA[1] - T_VOA[0])), e = io(u), off: V2 = [CARTA_L[0] - CARTA_M[0], CARTA_L[1] - CARTA_M[1]];
  return { dx: off[0] * (1 - e), dy: off[1] * (1 - e) - 220 * Math.sin(Math.PI * u), rot: u < 1 ? -6 * Math.sin(Math.PI * u) : 0, s: t < T_VOA[0] ? pop(t, 319.64, 0.3) : 1 };
};
const clampV = (p: V2, f: number): V2 => { const hw = 960 / f, hh = 540 / f; return [Math.max(-890 + hw, Math.min(3059 - hw, p[0])), Math.max(hh, Math.min(3000 - hh, p[1]))]; };
const segue = (t: number, f: number, e: Key[5]) => { const c = clampV(naRota(sLead(t)), f); return camM(t, c[0], c[1], f, e); };
const ARG_F: V2 = [1720, 2360];
const zD1hit = fz(1.6);
const CAM_D1: Key[] = [
  K(T_D1, [0, 0], 0, 0),
  ...segura(317.6, 318.95, mapaW(MP, 1790, 925), fz(1.35), 0, "io"),           // Garbo escreve em Londres
  ...segura(319.65, 320.1, mapaW(MP, 1860, 900), fz(1.42), 0, "io"),           // «avisa»: a carta
  ...segura(320.9, 323.2, mapaW(MP, 1650, 720), fz(0.92), 0, "io"),            // o comboio no Clyde, a carta, o clipe
  segue(323.95, 0.75, "io"), segue(324.65, 0.75, "l"), segue(325.35, 0.75, "l"),
  ...segura(326.25, 327.65, mapaW(MP, ARG_F[0], ARG_F[1]), fz(1.0), 0, "io"), // África; a carta chega a Madri; VERDAD
  ...segura(328.55, HITS5.tarde, mapaW(MP, 1480, 2110), fz(1.45), 0, "io"),         // «llega tarde»: a carta e o alemão
  K(329.42, mapaW(MP, 1500, 2140), zD1hit, 0, "o"), K(T_D2, mapaW(MP, 1500, 2140), zD1hit, 0, "l"),
];
const carta = (): Layer => HM((w, h) => <CartaRetenida w={w} h={h} clipe={T_CLIPE} verdad={T_VERDAD} tarde={HITS5.tarde} />, CARTA_M[0], CARTA_M[1], CARTA_WM, CARTA_HM, CARTA_D,
  { from: 319.64, to: 331.0, mv: cartaMv }) ;
const mapaD = (): Layer[] => [
  ...mapa(MP), marExt(),
  { ...PM(JE.src, JE.x, JE.y, JE.h, DPU, { life: 0 }), from: 316.95, mv: vida(0.5, (t) => ({ s: pop(t, 316.95, 0.3) })) },
  etqM("GARBO", 1700, 905, 34, 317.05, DTX, [118, -6], { to: 320.6 }),
  TM("1942", 1380, 760, 74, 318.26, { ...SIGN, fontFamily: "Baloo" }, 0.35, 323.4),
  TM("CONVOY ALIADO", 1470, 452, 32, 320.3, ROT(32), 0.4, 323.3),
  TM("COLORES DEL MEDITERRÁNEO", 1440, 612, 28, 321.3, AMA(28), 0.55, 323.3),
  HM((w, h) => <Estela w={w} h={h} x0={ESTX0} y0={ESTY0} pts={estelaPts} />, (ESTX0 + ESTX1) / 2, (ESTY0 + ESTY1) / 2, ESTX1 - ESTX0, ESTY1 - ESTY0, DOB + 0.05, { from: T_ZARPA }),
  ...navios,
  TM("ÁFRICA", 2210, 2650, 46, 326.13, AMA(46), 0.35, 328.0),
  HM((w, h) => <Pino w={w} h={h} from={325.9} />, 2070, 2583, 22, 22, 19.9, { from: 325.9 }),   // Argel: onde o comboio desembarca
  HM((w, h) => <Pino w={w} h={h} from={320.0} />, 1553, 2176, 22, 22, 19.9, {}),
  { ...PM(AL2.src, AL2.x, AL2.y, AL2.h, DPU, { life: 0 }), mv: vida(1.6) },
];
const sD1: Shot = { a: T_D1, b: T_D2, fade: 0, hits: [HITS5.tarde], focus: MAPA_D, layers: [FONTES, ...mapaD(), carta()], cam: CAM_D1 };
const zD2 = zComp(MAPA_D, zD1hit, scHit(T_D2, HITS5.tarde));
const CAM_D2: Key[] = [
  ...segura(T_D2, 329.85, mapaW(MP, 1500, 2140), zD2, 0, "l"),
  ...segura(330.35, 331.0, mapaW(MP, 1420, 2130), fz(2.6), 0, "io"),               // «A propósito»: o clipe RETENIDA e o alemão que lê
  K(T_E, mapaW(MP, 1424, 2127), fz(2.5), 0, "l"),
];
// a carta se solta do mapa e voa até tapar a lente; do outro lado pousa na mão do alemão
const CR_WW = (CARTA_WM * CARTA_D) / F, CR_C: V2 = md(CARTA_M[0], CARTA_M[1], CARTA_D);
const COBRE5: Ret = { x: 960, y: 540, u: 7.0, rot: 4, sk: 0 };
const noMapa = (t: number): Ret => { const c = proj(CAM_D2, t, CR_C, CARTA_D); return { x: c[0], y: c[1], u: (esc(CAM_D2, t, CARTA_D) * CR_WW) / CR_W, rot: 0, sk: 0 }; };
const cartaFace = () => ({ node: <CartaRetenida w={CR_W} h={CR_H} clipe={0} verdad={0} tarde={0} />, fx: 1 });
const vooCartaD: Layer = hud(CAM_D2, 15.0, (w, h) => <Voo w={w} h={h} t0={331.0} t1={T_E} de={noMapa} para={() => COBRE5} ease={(p) => Math.pow(p, 2.0)} arco={50}
  pw={CR_W} ph={CR_H} face={cartaFace} />, { from: 330.99 });
const sD2: Shot = { a: T_D2, b: T_E, fade: 0, focus: MAPA_D, layers: [FONTES, ...mapaD(), carta(), vooCartaD], cam: CAM_D2 };

// ---------------------------------------------------------------------------------------------------------------------
// E · Madri (T_E → 338,75): a carta na mão do alemão encantado; a resposta se escreve; mergulho nela → o arquivo
// ---------------------------------------------------------------------------------------------------------------------
const AD = "c5-aleman-admira", AD_D = 9.4, AD_HW = (600 * PX * AD_D) / F, AD_P: V2 = Wp(860, 885, AD_D);
const ENV_W: V2 = pt(AD, AD_P[0], 0.86, 0.075, AD_HW, AD_P[1]), ENV_D = AD_D - 0.05, CM_WW = (66 * PX * ENV_D) / F, CM_ROT = -8;
const CARD_C: V2 = [430, 444], CARD_D = 10.6, CARD_WP = 260, CARD_HP = (CARD_WP / 1.5) * PX, CARD_W: V2 = Wp(CARD_C[0], CARD_C[1], CARD_D);
const E1: V2 = WP(650, 430), E2: V2 = WP(560, 440), E3: V2 = WP(520, 445);
const CAM_E: Key[] = [
  ...segura(T_E, 332.6, E1, 2.6, 0, "l"),                      // «Los alemanes contestan»: ele, encantado, com a carta no alto
  ...segura(333.3, 335.25, E2, 3.5, 0, "io"),                  // a resposta se escreve (ninguém se mexe)
  ...segura(335.85, 337.75, E3, 4.0, 0, "io"),
  ...mergulho(337.75, B5 - 0.1, E3, 4.0, CARD_W, CARD_D, CARD_HP).slice(1),
  K(B5, CARD_W, CARD_D * (1 - CARD_HP / 1400), 0, "l"),     // o arquivo já enche o quadro nos últimos 3 quadros (costura)
];
const naMao = (t: number): Ret => { const c = proj(CAM_E, t, ENV_W, ENV_D); return { x: c[0], y: c[1], u: (esc(CAM_E, t, ENV_D) * CM_WW) / CR_W, rot: CM_ROT, sk: 0 }; };
const vooCartaE: Layer = hud(CAM_E, 5.5, (w, h) => <Voo w={w} h={h} t0={T_E} t1={332.45} de={() => COBRE5} para={naMao} ease={(p) => 1 - Math.pow(1 - p, 2.2)} arco={-40}
  pw={CR_W} ph={CR_H} face={cartaFace} />, { to: 332.45 });
const cartaMao: Layer = H((w, h) => <CartaRetenida w={w} h={h} clipe={0} verdad={0} tarde={0} />, ENV_W[0], ENV_W[1], ENV_D, CM_WW, (CM_WW * CR_H) / CR_W, { from: 332.45, mv: () => ({ rot: CM_ROT }) });
const sE: Shot = { a: T_E, b: B5, fade: 0, atmos: { poeira: 16, seed: 57 },
  focus: (t) => kfoco(t, [[T_E, 10.0], [333.3, CARD_D], [337.8, CARD_D]]),
  layers: [FONTES, ...[...madrid(), Pg(AD, AD_P[0], AD_P[1], AD_D, AD_HW, { life: 0 }), cartaMao].flatMap((L) => longe(L, CAM_E, T_E, B5)),
    portalL((w, h) => <Respuesta w={w} h={h} />, CARD_W[0], CARD_W[1], CARD_D, CARD_HP), vooCartaE],
  cam: CAM_E };

void camAt;
export const SHOTS: Shot[] = [sA1, sA2, sB1, sB2, sB3, sC1, sC2, sD1, sD2, sE];
