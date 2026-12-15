import { t, fim, SEC } from "./mega-base";
// Capítulo 4 de «A Mega e as bets» (Quem Paga?, em pé, filme em camadas): SEC.p10.start → SEC.p13.end + 0,39 (o laço).
// A · lotérica (p10, «A parte que ninguém vê» → «treze»): entra na pintura em z = 0 (o portal do capítulo 3), o painel
//     acende «MEGA DA VIRADA · MAIS DE R$ 1 BILHÃO»; o tio B entra andando até o balcão e a câmera voa por cima das
//     colunas da fila até ele. «seis reais»: a fita da calculadora dele imprime «R$ 6,00», «× 2,11%», «≈ R$ 0,13»; duas
//     moedas escorregam do volante da Mega-Sena COMUM, no balcão, e somem na fenda; a câmera desce até a fenda.
// B · a foto (≈ 4 s, «treze» → «Virada»): o balcão vira fotografia em macro (real-moedas, impacto em «treze»), com a
//     etiqueta «R$ 6 × 2,11% ≈ R$ 0,13 · conta nossa»; em «Se a regra valesse» a câmera desce pela fenda escura e uma moeda
//     cruza a lente.
// C · o cofre (o mais escuro, «Virada passada» → «sessenta»): a moeda cai no escuro e as luzes do cofre voltam; quem narra
//     sobe de baixo com a folha da Exposição de Motivos (§ 8) e a caneta circula «R$ 12,8 milhões» e «R$ 8,3 milhões»; em
//     «três bilhões» a etiqueta da arrecadação da Virada 2025 (Caixa); a câmera avança para a coluna de dinheiro.
// D · o palete (≈ 1,2 s, «sessenta» → «esporte»): corte seco no impacto para a foto real do palete, com «+ de R$ 63 milhões
//     · conta nossa · se valesse na Virada de 2025».
// E · os cofres (→ «E quem joga»): um maço de notas cruza a lente e devolve o desenho: os cofrinhos «COB · CPB · CBC ·
//     CBDE · CBDU · CBCP · EMBRATUR» se enchem, o da Embratur na palavra; a luz do teto cresce até encher o quadro.
// F · lotérica (→ «E o governo?»): a luz vira o painel aceso «MAIS DE R$ 1 BILHÃO» (só na tela) em «painel»; a câmera
//     desce para a fila e para em cada rosto (G em «Você», E em «também», a avó D em «lotérica»); chicote com borrão.
// G · a máquina de divisão (p11): os canos do governo cheios e intactos, cada um com a etiqueta e o percentual; o único
//     estreitado é o «PRÊMIOS»; F de pé ao lado; em «terço» (impacto) a conta «= 33,56% de cada aposta (conta nossa)»; a folha
//     do § 6 com «Permanecem inalterados» circulado em «ninguém mexeu»; em «Ministério do Esporte» (impacto) a caneta de
//     quem narra bate na etiqueta desse cano. Chicote com borrão de volta à lotérica.
// H · lotérica (p12–p13): E e a avó D, sérios, com placas que acendem na palavra, «JUSTO» e «ROUBO» (impacto); «Seu tio»:
//     a câmera vai ao tio B, cujo celular vibra com o vídeo que chegou («1 vídeo novo», o envio só na imagem); em «ainda não
//     sabe» a câmera recua e desce até o balcão: o último quadro é o quadro 0 do filme (a avó atrás do balcão empurrando o
//     volante comum, o painel piscando, duas moedinhas começando a soltar). Ver LACO4 no fim do arquivo.
// Impactos: «treze», «sessenta», «terço», «Esporte», «roubo» (≥ 3,4 s entre eles).
import React from "react";
import { Freeze, Img, staticFile, useCurrentFrame } from "remotion";
import { FPS, FRAME, camAt } from "./motor";
import type { Key, Layer, Mv, Shot } from "./motor";
import { BG, F, K, clamp, outC } from "./kit";
import { cena, fatias, nitido, Wc, H, useNow, lin, DIM, asp } from "./camadas";
import type { Cena, V2 } from "./camadas";
import { BALOO, pw, mira, ponto, soma, mvW, Hw, Hz } from "./pix-pecas";
import BORDAS from "./bordas.json";
import { LACO } from "./mega1";

// =====================================================================================================================
// tempos (todos da narração; fixos só o começo e o fim)
// =====================================================================================================================
const A4 = SEC.p10.start;
export const FIM4 = SEC.p13.end + 0.39;
const T_PARTE = t("p10", "parte"), F_VE = fim("p10", "vê"), T_SEIS = t("p10", "seis"), T_CORTE = t("p10", "corte"), T_DA = t("p10", "dá");
const T_TREZE = t("p10", "treze"), F_CENT1 = fim("p10", "centavos"), T_TREZE2 = t("p10", "treze", 2), F_CENT2 = fim("p10", "centavos", 2);
const T_SE = t("p10", "Se"), T_VIRADA = t("p10", "Virada"), F_PASSADA = fim("p10", "passada"), T_ARREC = t("p10", "arrecadou");
const T_TRES = t("p10", "três"), F_BILHOES = fim("p10", "bilhões"), T_SERIAM = t("p10", "seriam"), T_SESS = t("p10", "sessenta");
const F_MILHOES = fim("p10", "milhões"), T_ESPORTE = t("p10", "esporte"), T_EMBRATUR = t("p10", "Embratur"), F_EMBRATUR = fim("p10", "Embratur");
const T_QUEM = t("p10", "quem"), T_PAINEL = t("p10", "painel"), F_PAINEL = fim("p10", "painel");
const T_P11 = SEC.p11.start, T_VOCE = t("p11", "Você"), T_TAMBEM = t("p11", "também"), T_LOTERICA = t("p11", "lotérica");
const T_GOVERNO = t("p11", "governo"), T_TERCO = t("p11", "terço"), F_ELE = fim("p11", "ele"), T_NINGUEM11 = t("p11", "ninguém");
const T_MEXEU = t("p11", "mexeu"), F_MEXEU = fim("p11", "mexeu"), T_NEM = t("p11", "Nem"), T_MINIST = t("p11", "Ministério");
const T_ESP11 = t("p11", "Esporte"), F_ESP11 = fim("p11", "Esporte");
const T_P12 = SEC.p12.start, T_JUSTO = t("p12", "justo"), T_ROUBO = t("p12", "roubo"), F_ROUBO = fim("p12", "roubo");
const T_P13 = SEC.p13.start, T_FEZ = t("p13", "fez"), T_FEZINHA = t("p13", "fezinha"), T_AINDA = t("p13", "ainda");
// cortes entre os planos
const T_AB = T_TREZE;                 // desenho → foto (dissolve curto + impacto)
const T_BC = T_VIRADA;                // foto escura → cofre escuro
const T_CD = T_SESS;                  // cofre → palete (corte seco no impacto)
const T_DE = T_ESPORTE + 0.2;         // palete → cofres (o maço cruza a lente)
const T_EF = T_QUEM + 0.15;           // luz do teto → painel
const T_FG = T_GOVERNO + 0.1;         // chicote → máquina de divisão
const T_GH = T_P12 + 0.06;            // chicote → lotérica
const T_DESCE = T_AINDA - 0.05;       // a câmera recua e desce até o quadro 0

// =====================================================================================================================
// cenas (fatias e profundidades: <cen>-prof.json, 4º número de cada faixa)
// =====================================================================================================================
const LOT = cena("cen-loterica", [40, 35.54, 24.98, 9.72, 6.0], 1024, 1536);
const COF = cena("cen-cofre", [40, 38.65, 29.9, 15.99, 6.0], 1024, 1536);
const DIV = cena("cen-divisao", [40, 36.85, 22.32, 13.87, 6.0], 1024, 1536);
// fatias nítidas até tt (o 1º quadro é a pintura do portal do capítulo 3, nítida); depois, com o desfoque do foco
const fundo = (c: Cena, tt?: number): Layer[] =>
  tt === undefined ? fatias(c) : [...nitido(fatias(c)).map((l) => ({ ...l, to: tt })), ...fatias(c).map((l) => ({ ...l, from: tt, sharp: false }))];

// limites da câmera para nenhuma beirada de fatia aparecer (bordas.json): para cada fatia na frente da câmera e cada lado
// em que a pintura encosta, a beirada fica 8 px para fora do quadro. São lineares em (x, y, z): a reta entre duas chaves
// dentro dos limites fica dentro deles (a mesma curva nos três eixos)
const BD = BORDAS as Record<string, number[]>;
const lims = (c: Cena, z: number) => {
  let x0 = -1e9, x1 = 1e9, y0 = -1e9, y1 = 1e9;
  c.ds.forEach((d, i) => {
    const dist = d - z;
    if (dist < 0.3) return;
    const b = i === 0 ? [1, 1, 1, 1] : BD[`${c.nome}-p${i}`] ?? [1, 1, 1, 1], hh = (c.h * d) / 2, ww = (c.h * (c.W / c.H) * d) / 2, m = 8 * dist;
    if (b[0] > 0.02) y0 = Math.max(y0, (FRAME.H2 * dist + m - hh) / F);
    if (b[2] > 0.02) y1 = Math.min(y1, (hh - FRAME.H2 * dist - m) / F);
    if (b[3] > 0.02) x0 = Math.max(x0, (FRAME.W2 * dist + m - ww) / F);
    if (b[1] > 0.02) x1 = Math.min(x1, (ww - FRAME.W2 * dist - m) / F);
  });
  return { x0, x1, y0, y1 };
};
const cabe = (c: Cena, [x, y]: V2, z: number): V2 => { const L = lims(c, z); return [Math.max(L.x0, Math.min(L.x1, x)), Math.max(L.y0, Math.min(L.y1, y))]; };
const KC = (c: Cena) => (tt: number, p: V2, z: number, r = 0, e?: Key[5]): Key => K(tt, cabe(c, p, z), z, r, e);
const KL = KC(LOT), KF = KC(COF), KD = KC(DIV);

// =====================================================================================================================
// peças que faltam no kit
// =====================================================================================================================
const FONTE = `@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`;
const W = () => 2 * FRAME.W2, HQ = () => 2 * FRAME.H2;
// fonte + filtro do borrão horizontal do chicote (o tom do plano aponta para ele: tone "url(#id)"), numa camada só
const FonteFiltro: React.FC<{ id: string; borrao: (tt: number) => number }> = ({ id, borrao }) => {
  const NOW = useNow(), b = Math.max(0, borrao(NOW));
  return (
    <>
      <style>{FONTE}</style>
      <svg width={1} height={1} style={{ position: "absolute", overflow: "hidden" }}>
        <filter id={id} x="-40%" y="-10%" width="180%" height="120%" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation={`${b.toFixed(1)} ${(b * 0.05).toFixed(2)}`} />
        </filter>
      </svg>
    </>
  );
};
// a camada segue a câmera (nunca sai do quadro, então o motor nunca deixa de desenhá-la)
const segue = (keys: Key[], d: number) => (tt: number): Mv => { const c = camAt(keys, tt); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d }; };
const fonteL = (id: string, keys: Key[], borrao: (tt: number) => number = () => 0, off = 0): Layer =>
  ({ html: <FonteFiltro id={id} borrao={borrao} />, w: 1, h: 1, x: 0, y: 0, d: 60, sharp: true, mv: (lt) => segue(keys, 60)(lt + off) });
// sino do borrão: sobe de a até o pico em b e desce até c
const sino = (tt: number, a: number, b: number, c: number, pico: number) =>
  tt < a || tt > c ? 0 : tt < b ? pico * Math.sin((Math.PI / 2) * lin(tt, a, b)) : pico * Math.cos((Math.PI / 2) * lin(tt, b, c));
// camada presa na tela: centro (x, y) em px do quadro e altura h, qualquer que seja a câmera (véu, moeda e maço que cruzam a lente)
const presa = (keys: Key[], L: Layer, path: (tt: number) => { x: number; y: number; h: number; o?: number; rot?: number }, off = 0): Layer => ({
  ...L, sharp: true, mv: (lt: number) => {
    const tt = lt + off, c = camAt(keys, tt), s = F / (L.d - c[3]), p = path(tt);
    const wx = (p.x - FRAME.W2) / s + c[1], wy = (p.y - FRAME.H2) / s + c[2];
    return { dx: (wx * F) / L.d - L.x, dy: (wy * F) / L.d - L.y, s: p.h / (((L.h * L.d) / F) * s), o: p.o, rot: p.rot };
  } });
// véu do tamanho do quadro (cor e opacidade por tempo), preso na tela logo à frente da câmera
const Veu: React.FC<{ cor: string; op: (tt: number) => number; radial?: boolean }> = ({ cor, op, radial }) => {
  const NOW = useNow(), o = clamp(op(NOW));
  return <div style={{ width: 1200, height: 2100, opacity: o, background: radial ? `radial-gradient(ellipse at 50% 40%, ${cor} 0%, ${cor} 35%, rgba(0,0,0,0) 75%)` : cor }} />;
};
// profundidade logo à frente da lente durante [a, b] (o maior z da câmera nesse trecho + folga): fica na frente de tudo
const rente = (keys: Key[], a: number, b: number, folga: number) => {
  let z = -1e9;
  for (let tt = a; tt <= b + 1e-6; tt += 1 / 60) z = Math.max(z, camAt(keys, tt)[3]);
  return z + folga;
};
const veu = (keys: Key[], a: number, b: number, cor: string, op: (tt: number) => number, radial = false): Layer =>
  presa(keys, { html: <Veu cor={cor} op={op} radial={radial} />, w: 1200, h: 2100, x: 0, y: 0, d: rente(keys, a, b, 0.5), from: a, to: b },
    () => ({ x: W() / 2, y: HQ() / 2, h: 2100 }));

// ---------- gente ----------
// pessoa com o pé no ponto (px, py) da pintura c, na profundidade d, com ph px de pintura de altura; a troca de pose mantém a
// cabeça no x da âncora (px); sobe de baixo em `sobe`; `anda` (px de pintura) e `treme` (o celular vibrando)
type Pose = [number, string][];
// `off`: o plano tem relógio deslocado (clock = t − off, o plano do laço): todos os tempos aqui são do episódio, e a
// respiração é feita aqui (no tempo do episódio), para a pessoa não pular quando passa de um plano para o outro
type Gente = Partial<Layer> & { sobe?: number; anda?: (tt: number) => number; treme?: [number, number]; pula?: (tt: number) => number; off?: number };
type P3 = [number, number, number];
const gente = (c: Cena, poses: Pose, [px, py, ph]: P3, d: number, o: Gente = {}): Layer => {
  const { sobe, anda, treme, pula, off = 0, ...resto } = o;
  const P = Wc(c, px, py, d), Hh = pw(c, ph, d), k = (px * 0.37 + py * 0.11) % 6.28;
  const cab = (src: string) => { const hx = DIM[src].head?.[0] ?? 0.5; return -((resto.flip ? 1 - hx : hx) - 0.5) * Hh * asp(src); };
  const qual = (tt: number) => { let s = poses[0][1]; for (const [a, n] of poses) if (tt >= a) s = n; return s; };
  return {
    src: poses[0][1] + ".png", x: (P[0] * F) / d, y: (P[1] * F) / d, h: (Hh * F) / d, d, base: true, life: 0, shadow: true,
    swap: poses.slice(1).map(([a, n]) => [a - off, n + ".png"] as [number, string]),
    mv: mvW(d, (lt) => {
      const tt = lt + off, vib = treme && tt >= treme[0] && tt < treme[1] ? Math.sin(tt * 95) * pw(c, 3, d) : 0;
      return { dx: cab(qual(tt)) + (anda ? pw(c, anda(tt), d) : 0) + vib,
        dy: (sobe !== undefined ? (1 - outC(lin(tt, sobe, sobe + 0.45))) * 1300 : 0) - (pula ? pw(c, pula(tt), d) : 0),
        rot: 1.1 * Math.sin(tt * 2.6 + k), s: 1 + 0.012 * Math.sin(tt * 5.2 + k) };
    }),
    ...resto,
  };
};
// ponto (fx, fy) da imagem de quem está em gente(c, [[0, src]], [px, py, ph], d) (mundo)
const naImg = (c: Cena, src: string, [px, py, ph]: P3, d: number, fx: number, fy: number): V2 => {
  const hx = DIM[src].head?.[0] ?? 0.5, w = ph * asp(src);
  return Wc(c, px + (fx - hx) * w, py - ph + fy * ph, d);
};
const rosto = (c: Cena, src: string, P: P3, d: number): V2 => naImg(c, src, P, d, DIM[src].head?.[0] ?? 0.5, DIM[src].head?.[1] ?? 0.2);
// andar: balanço vertical de passo entre t0 e t1
const passo = (t0: number, t1: number) => (tt: number) => (tt > t0 && tt < t1 ? Math.abs(Math.sin((tt - t0) * 9)) * 9 : 0);

// ---------- o círculo da caneta vermelha (desenha em dur s a partir de t0, com a ponta da caneta seguindo o traço) ----------
const Circulo: React.FC<{ t0: number; dur?: number; rot?: number }> = ({ t0, dur = 0.45, rot = -4 }) => {
  const NOW = useNow(), p = clamp((NOW - t0) / dur);
  if (p <= 0) return null;
  const fi = ((200 + 360 * p) * Math.PI) / 180, A = 3.2, rr = 1 / Math.sqrt(Math.pow(Math.sin(fi) / A, 2) + Math.pow(Math.cos(fi), 2));
  const ux = 50 + 50 * (rr * Math.sin(fi)) / A, uy = 50 - 50 * rr * Math.cos(fi);
  const mask = `conic-gradient(from 200deg, #000 ${p * 360}deg, transparent 0)`;
  return (
    <>
      <div style={{ position: "absolute", left: "-8%", top: "-24%", width: "116%", height: "148%", borderRadius: "50%", border: "6px solid #d41e1e",
        boxSizing: "border-box", transform: `rotate(${rot}deg)`, WebkitMaskImage: mask, maskImage: mask }} />
      {p < 1 ? (
        <div style={{ position: "absolute", left: `${-8 + 1.16 * ux}%`, top: `${-24 + 1.48 * uy}%`, width: 0, height: 0 }}>
          <svg width={40} height={170} viewBox="0 0 40 170" style={{ position: "absolute", left: -6, top: -164, transform: "rotate(28deg)", transformOrigin: "6px 164px" }}>
            <polygon points="6,164 0,140 12,140" fill="#2a1a1a" />
            <rect x={0} y={20} width={14} height={120} rx={4} fill="#c81e1e" stroke="#5a0a0a" strokeWidth={2} />
            <rect x={0} y={4} width={14} height={20} rx={3} fill="#efe6cf" />
          </svg>
        </div>
      ) : null}
    </>
  );
};
const Circ: React.FC<{ t0: number; children: React.ReactNode; dur?: number }> = ({ t0, children, dur }) => (
  <span style={{ position: "relative", display: "inline-block" }}>{children}<Circulo t0={t0} dur={dur} /></span>
);
// folha de prova (papel claro, cabeçalho e a frase exata), entra girando de lado e sai pelo mesmo lado
const FOLHA: React.CSSProperties = { ...BALOO, boxSizing: "border-box", background: "linear-gradient(#fbf8f0, #efe9da)", borderRadius: 8, color: "#1c1a17",
  boxShadow: "0 22px 50px rgba(0,0,0,.65), inset 0 0 0 2px rgba(120,100,60,.25)" };
const voa = (d: number, t0: number, t1: number, dir = 1) => mvW(d, (tt) => {
  const q = 1 - outC(lin(tt, t0, t0 + 0.25)), e = Math.pow(lin(tt, t1 - 0.25, t1), 2);
  return { dx: dir * (q * 300 + e * 420), dy: q * 80 - e * 60, rot: dir * (q * 14 + e * 12) - 2, o: 1 - e };
});
// etiqueta «conta nossa» (papel amarelo com barbante): linhas [texto, corpo]; a última leva o selo
const Etiqueta: React.FC<{ linhas: [string, number, string?][]; w: number; t0: number; selo?: string }> = ({ linhas, w, t0, selo = "conta nossa" }) => {
  const NOW = useNow(), k = outC(clamp((NOW - t0) / 0.18));
  return (
    <div style={{ ...BALOO, width: w, boxSizing: "border-box", padding: "18px 26px 16px", background: "#fff3c4", border: "5px solid #8a6414", borderRadius: 14,
      color: "#1c1a17", textAlign: "center", boxShadow: "0 14px 30px rgba(0,0,0,.55)", transform: `rotate(-2deg) scale(${0.8 + 0.2 * k})`, opacity: k }}>
      {linhas.map(([txt, fs, cor], i) => <div key={i} style={{ fontSize: fs, lineHeight: 1.12, whiteSpace: "nowrap", color: cor ?? "#1c1a17" }}>{txt}</div>)}
      <div style={{ display: "inline-block", marginTop: 8, fontSize: 30, lineHeight: 1.2, padding: "2px 14px", borderRadius: 8, background: "#c0161b", color: "#fff", whiteSpace: "nowrap" }}>{selo}</div>
    </div>
  );
};

// ---------- o painel da lotérica (o retângulo dourado liso da pintura): acende em `on` e pisca, com a fileira de lâmpadas ----------
// área clara medida na pintura: x 490–643, y 222–460 (centro 566, 341); a parede é a p0 (d 40)
const PAI = { x: 566, y: 341, w: 153, h: 238 }, D_PAI = 39.9;
const Painel: React.FC<{ on: number }> = ({ on }) => {
  const NOW = useNow(), a = clamp((NOW - on) / 0.3), pisca = 0.5 + 0.5 * Math.sin(NOW * 9);
  const lamp = (i: number) => ((Math.floor(NOW * 6) + i) % 2 === 0 ? 1 : 0.25);
  const n = 9, bulbs: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const f = (i + 0.5) / n;
    bulbs.push(<circle key={`t${i}`} cx={30 + f * 552} cy={26} r={11} fill="#fff6c8" opacity={lamp(i)} />, <circle key={`b${i}`} cx={30 + f * 552} cy={926} r={11} fill="#fff6c8" opacity={lamp(i + 1)} />);
  }
  for (let i = 0; i < 14; i++) {
    const f = (i + 0.5) / 14;
    bulbs.push(<circle key={`l${i}`} cx={22} cy={40 + f * 872} r={11} fill="#fff6c8" opacity={lamp(i)} />, <circle key={`r${i}`} cx={590} cy={40 + f * 872} r={11} fill="#fff6c8" opacity={lamp(i + 1)} />);
  }
  return (
    <div style={{ ...BALOO, width: 612, height: 952, position: "relative", opacity: a }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 18, background: "radial-gradient(ellipse at 50% 55%, #fffbe8 0%, #fff0b0 45%, #f6cf62 100%)",
        boxShadow: `0 0 ${40 + 40 * pisca}px rgba(255,214,110,${0.55 + 0.3 * pisca}), inset 0 0 40px rgba(170,110,20,.55)` }} />
      <svg width={612} height={952} style={{ position: "absolute", left: 0, top: 0 }}>{bulbs}</svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 300, textAlign: "center", color: "#0d5c2e" }}>
        <div style={{ fontSize: 62, lineHeight: 1.1, whiteSpace: "nowrap", letterSpacing: 1 }}>MEGA DA VIRADA</div>
        <div style={{ fontSize: 92, lineHeight: 1.1, whiteSpace: "nowrap", marginTop: 14 }}>MAIS DE</div>
        <div style={{ fontSize: 196, lineHeight: 0.95, whiteSpace: "nowrap", color: "#b3141b", textShadow: `0 0 ${10 + 18 * pisca}px rgba(255,120,60,.55)` }}>R$ 1</div>
        <div style={{ fontSize: 128, lineHeight: 1.0, whiteSpace: "nowrap", color: "#b3141b" }}>BILHÃO</div>
      </div>
    </div>
  );
};
// o painel é o do capítulo 1 (o mesmo desenho do quadro 0 e da emenda); este fica de reserva se o de lá mudar de lugar.
// Acende em `on` (o 1º quadro é a pintura lisa do portal do capítulo 3); `nitido: false` = desfoca com a profundidade
// (fundo, quando o assunto é a fila)
const PAINEL1 = LACO.s1.layers.find((L) => L.d === D_PAI && L.html) as Layer | undefined;
const painel = (on: number, nitido = true): Layer => ({
  ...(PAINEL1 ?? Hw(<Painel on={on} />, Wc(LOT, PAI.x, PAI.y, D_PAI), D_PAI, pw(LOT, PAI.w, D_PAI), pw(LOT, PAI.h, D_PAI), 612, 952)),
  sharp: nitido, mv: (tt: number) => ({ o: clamp((tt - on) / 0.3) }) });

// ---------- moedas desenhadas (cobre e dourada) ----------
const Moeda: React.FC<{ r: number; ouro?: boolean }> = ({ r, ouro }) => (
  <g>
    <circle r={r} fill={ouro ? "url(#mOuro)" : "url(#mCobre)"} stroke={ouro ? "#7a5a10" : "#6a3010"} strokeWidth={r * 0.09} />
    <circle r={r * 0.74} fill="none" stroke={ouro ? "rgba(255,240,170,.7)" : "rgba(255,200,160,.55)"} strokeWidth={r * 0.06} />
    <ellipse cx={-r * 0.3} cy={-r * 0.35} rx={r * 0.32} ry={r * 0.16} fill="rgba(255,255,255,.55)" transform="rotate(-30)" />
  </g>
);
const GRAD = (
  <defs>
    <radialGradient id="mOuro" cx="35%" cy="30%" r="75%"><stop offset="0" stopColor="#fff2b0" /><stop offset=".45" stopColor="#e7b93c" /><stop offset="1" stopColor="#8a6414" /></radialGradient>
    <radialGradient id="mCobre" cx="35%" cy="30%" r="75%"><stop offset="0" stopColor="#ffd2a8" /><stop offset=".45" stopColor="#c8743a" /><stop offset="1" stopColor="#6a3010" /></radialGradient>
  </defs>
);
// o volante comum sobre o balcão, a fenda e as moedas que escorregam dele: projeto 800 × 560; a fenda em y = FY
// moedas: [início, x de saída, ouro]; cada uma escorrega 0,35 s até a fenda e cai nela em 0,22 s (some pela borda)
type Queda = [number, number, boolean];
const FY = 470;
const Fenda: React.FC<{ quedas: Queda[]; volante: { x: number; y: number; w: number; rot: number; empurra?: [number, number, number] } }> = ({ quedas, volante }) => {
  const NOW = useNow(), FX0 = 560, FX1 = 760, r = 30;
  const emp = volante.empurra ? outC(lin(NOW, volante.empurra[0], volante.empurra[1])) * volante.empurra[2] : 0;
  return (
    <div style={{ width: 800, height: 560, position: "relative" }}>
      {/* a fenda: boca escura com aro de latão, no tampo */}
      <svg width={800} height={560} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {GRAD}
        <rect x={FX0 - 14} y={FY - 18} width={FX1 - FX0 + 28} height={40} rx={10} fill="#b88a3a" stroke="#5a3a10" strokeWidth={4} />
        <rect x={FX0} y={FY - 8} width={FX1 - FX0} height={20} rx={6} fill="#050302" />
      </svg>
      <Img src={staticFile(`${FRAME.dir}obj-volante.png`)} maxRetries={10}
        style={{ position: "absolute", left: volante.x + emp * 0.4, top: volante.y + emp, width: volante.w, height: volante.w * (661 / 534), transform: `rotate(${volante.rot}deg)` }} />
      <svg width={800} height={560} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {GRAD}
        <clipPath id="acimaDaFenda"><rect x={-400} y={-400} width={1600} height={FY + 400 + 2} /></clipPath>
        <g clipPath="url(#acimaDaFenda)">
          {quedas.map(([t0, x0, ouro], i) => {
            if (NOW < t0 - 2) return null;
            const s = lin(NOW, t0, t0 + 0.35), q = lin(NOW, t0 + 0.35, t0 + 0.57);
            const xa = x0 + (FX0 + 40 + i * 70 - x0) * outC(s), y = FY - r - 4 + 2 * r * q * q + (s > 0 && s < 1 ? -Math.abs(Math.sin(s * 9)) * 6 : 0);
            return <g key={i} transform={`translate(${xa} ${y}) rotate(${s * 220 + q * 80})`}><Moeda r={r} ouro={ouro} /></g>;
          })}
        </g>
        <rect x={FX0 - 14} y={FY + 2} width={FX1 - FX0 + 28} height={20} rx={6} fill="#b88a3a" stroke="#5a3a10" strokeWidth={4} />
      </svg>
    </div>
  );
};

// =====================================================================================================================
// A · lotérica (A4 → T_AB): o tio no balcão
// =====================================================================================================================
// o tio pisa na frente do balcão (chão da p2, d 24,98); o volante, a fenda e as moedas na beirada do tampo, à direita dele
const D_TIO = 24.85, TIO: P3 = [430, 905, 330];
const TIO_POSES: Pose = [[0, "b-volante"], [T_SEIS - 0.05, "b-conta"]];
const T_TIO_IN = A4 + 0.32, T_TIO_OK = A4 + 1.0;
const tio = gente(LOT, TIO_POSES, TIO, D_TIO, { from: T_TIO_IN, to: T_AB + 0.3,
  anda: (tt) => -420 * (1 - outC(lin(tt, T_TIO_IN, T_TIO_OK))), pula: passo(T_TIO_IN, T_TIO_OK) });
const ROSTO_TIO = rosto(LOT, "b-conta", TIO, D_TIO);
// tampo do balcão na pintura: y ≈ 693 (a beirada da frente); a peça fica logo à frente da fatia do balcão (p2)
const D_FEN = 24.9, FEN_C = Wc(LOT, 560, 660, D_FEN), FEN_W = pw(LOT, 160, D_FEN), FEN_H = FEN_W * (560 / 800);
const QUEDAS_A: Queda[] = [[T_CORTE + 0.05, 420, false], [T_DA + 0.02, 400, true]];
const fendaA = Hw(<Fenda quedas={QUEDAS_A} volante={{ x: 200, y: 175, w: 240, rot: -6 }} />, FEN_C, D_FEN, FEN_W, FEN_H, 800, 560, { from: A4 + 0.15,
  mv: (tt) => ({ o: clamp((tt - A4 - 0.15) / 0.3) }) });
// a fita da calculadora: as linhas saem uma a uma na palavra
const Fita: React.FC = () => {
  const NOW = useNow();
  const L: [number, string, string?][] = [[T_SEIS, "R$ 6,00"], [T_CORTE, "× 2,11%"], [T_DA, "≈ R$ 0,13", "#c0161b"]];
  const n = L.filter(([a]) => NOW >= a).length, sobe = n * 86 - 86 * (1 - outC(clamp((NOW - (L[n - 1]?.[0] ?? 0)) / 0.15)));
  return (
    <div style={{ ...BALOO, width: 420, height: 420, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 40, right: 40, bottom: 0, height: 40 + sobe, background: "linear-gradient(90deg, #f3efe3, #fffdf6 40%, #ece6d4)",
        boxShadow: "0 10px 24px rgba(0,0,0,.45)", borderRadius: "6px 6px 0 0", overflow: "hidden" }}>
        {L.slice(0, n).map(([, txt, cor], i) => (
          <div key={i} style={{ position: "absolute", right: 22, bottom: 20 + (n - 1 - i) * 86, fontSize: 64, lineHeight: 1, color: cor ?? "#1c1a17", whiteSpace: "nowrap" }}>{txt}</div>
        ))}
      </div>
    </div>
  );
};
// câmera: entra na pintura em z = 0, voa por cima das colunas da fila até o tio (o painel inteiro no alto, com o texto
// abaixo de 10 %), aproxima do volante na fenda
const Z_TIO = 8, C_TIO = cabe(LOT, mira(ROSTO_TIO, D_TIO, Z_TIO, 0.4, 0.57), Z_TIO);
const Z_FEN = 13.5, C_FEN = mira(FEN_C, D_FEN, Z_FEN, 0.5, 0.56);
const camA: Key[] = [
  KL(A4, [0, 0], 0, 0),
  KL(A4 + 0.45, [-20, -6], 0.6, 0, "i"),
  KL(F_VE + 0.1, C_TIO, Z_TIO, 0, "o"),                        // «A parte que ninguém vê»: voa até o tio
  KL(T_SEIS - 0.1, soma(C_TIO, [10, -4]), Z_TIO + 0.3, 0, "l"),
  KL(T_CORTE - 0.1, soma(C_TIO, [40, 6]), Z_TIO + 1.0, 0, "io"),  // a fita imprime
  KL(T_AB + 0.25, C_FEN, Z_FEN, 0, "io"),                       // aproxima do volante: as moedas caem na fenda
];
// a fita, à direita do rosto do tio (acima da faixa da legenda), no tamanho real com a câmera em Z_TIO + 0,3
const FITA = Hz(<Fita />, ponto([C_TIO[0], C_TIO[1], Z_TIO + 0.3], D_TIO - 0.3, 0.68, 0.43), D_TIO - 0.3, 420, 420, Z_TIO + 0.3, { from: T_SEIS - 0.1 });
const sA: Shot = {
  a: A4, b: T_AB, fade: 0, cam: camA, focus: (tt) => (tt < T_CORTE ? D_TIO : D_FEN), atmos: { poeira: 22, seed: 404, de: A4, raios: { x: 0.12, ang: -24, forca: 0.4 } },
  layers: [fonteL("chA", camA), ...fundo(LOT, T_CORTE), painel(A4 + 0.12), fendaA, tio, FITA],
};

// =====================================================================================================================
// B · a foto das moedas (T_AB → T_BC): ≈ 4 s de ultra-realismo; desce pela fenda escura
// =====================================================================================================================
// real-moedas (1024 × 1536): moedas no volante (205–490, 450–625), a que cai (557, 800–1000), a fenda escura embaixo
const FOTO = (px: number, py: number): V2 => [(px - 512) * 1.5625, (py - 768) * 1.5625];
const camB: Key[] = [
  K(T_AB - 0.1, FOTO(470, 600), 1.25, 0),
  K(F_CENT1, FOTO(500, 700), 1.55, 0, "l"),                     // segura nas moedas, devagar
  K(F_CENT2, FOTO(560, 860), 1.95, 0, "io"),                     // segue a que cai
  K(T_SE + 0.35, FOTO(575, 960), 2.3, 0, "io"),
  K(T_BC, FOTO(610, 1330), 8.6, 0, "i"),                         // «Se a regra valesse na Virada»: desce pela fenda
];
// etiqueta presa na tela, centro em fy da altura (a foto e a câmera andam por baixo); some em `sai` se dado
const etq = (keys: Key[], el: React.ReactNode, w: number, h: number, fy: number, a: number, b: number, sai?: number): Layer =>
  presa(keys, { html: el, w, h, x: 0, y: 0, d: rente(keys, a, b, 0.4), from: a, to: b },
    (tt) => ({ x: W() / 2, y: HQ() * fy, h, o: sai === undefined ? 1 : 1 - clamp((tt - sai) / 0.3) }));
const ETQ_B = etq(camB, <Etiqueta w={560} t0={T_AB + 0.25} linhas={[["R$ 6 × 2,11%", 54], ["≈ R$ 0,13", 92, "#c0161b"]]} />, 560, 300, 0.2, T_AB + 0.2, T_SE + 0.6, T_SE);
// uma moeda cruza a lente, de cima para baixo, já no escuro da fenda
const MoedaGrande: React.FC = () => <svg width={400} height={400} viewBox="-200 -200 400 400" style={{ filter: "blur(6px)" }}>{GRAD}<Moeda r={180} ouro /></svg>;
const moedaLente = (keys: Key[], a: number, b: number) =>
  presa(keys, { html: <MoedaGrande />, w: 400, h: 400, x: 0, y: 0, d: rente(keys, a, b, 0.3), from: a, to: b },
    (tt) => ({ x: W() * 0.56, y: -500 + (HQ() + 1000) * lin(tt, a, b), h: 900, rot: 300 * lin(tt, a, b) }));
const sB: Shot = {
  a: T_AB, b: T_BC, fade: 0.2, hits: [T_AB], cam: camB, focus: 10, atmos: { poeira: 10, seed: 77, de: T_AB },
  layers: [fonteL("chB", camB), { ...BG("real-moedas", 10, 2400, 0, 1024 / 1536), sharp: true }, ETQ_B,
    veu(camB, T_SE + 0.4, T_BC + 0.1, "#000", (tt) => Math.pow(lin(tt, T_SE + 0.4, T_BC - 0.05), 1.6)),
    moedaLente(camB, T_BC - 0.3, T_BC + 0.1)],
};

// =====================================================================================================================
// C · o cofre (T_BC → T_CD): quem narra e a folha do § 8
// =====================================================================================================================
// chão da p3 do cofre (d 15,99) em (250–800, 1100–1200); o anel do cofre e a coluna de dinheiro ao centro (p0/p1)
const D_CO = 15.98, NAR_C: P3 = [300, 1190, 560];
const NAR_C_POSES: Pose = [[0, "a-le"], [T_SERIAM, "a-aponta"]];
const narC = gente(COF, NAR_C_POSES, NAR_C, D_CO, { from: T_ARREC - 0.4, sobe: T_ARREC - 0.4 });
const ROSTO_NC = rosto(COF, "a-le", NAR_C, D_CO);
const COLUNA = Wc(COF, 512, 600, 40);
// quem narra embaixo à esquerda (rosto em 60 % da altura); a folha em cima, no meio; a etiqueta da Caixa acima dela
const Z_CO = 2.6, C_CO = cabe(COF, mira(ROSTO_NC, D_CO, Z_CO, 0.3, 0.6), Z_CO);
const Z_COL = 9, C_COL = mira(COLUNA, 40, Z_COL, 0.5, 0.5);
const camC: Key[] = [
  KF(T_BC - 0.1, [40, 120], 1.2, 0),
  KF(T_ARREC, [10, 80], 1.6, 0, "l"),                           // o escuro clareia; moedas caem no cofre
  KF(T_ARREC + 0.55, C_CO, Z_CO, 0, "o"),                       // quem narra sobe com a folha
  KF(T_SERIAM - 0.05, soma(C_CO, [6, -4]), Z_CO + 0.15, 0, "l"),
  KF(T_CD + 0.02, C_COL, Z_COL, 0, "i"),                         // «seriam mais de…»: avança para a coluna de dinheiro
];
const T_C8a = T_ARREC + 0.45, T_C8b = T_TRES + 0.15, T_F8_SAI = T_SERIAM + 0.3;
const Folha8: React.FC = () => (
  <div style={{ ...FOLHA, width: 780, padding: "22px 30px 26px" }}>
    <div style={{ fontSize: 28, lineHeight: 1.1, color: "#5b6e62", whiteSpace: "nowrap", textAlign: "center" }}>EXPOSIÇÃO DE MOTIVOS Nº 2569/2026 · § 8</div>
    <div style={{ height: 4, background: "#1c1a17", margin: "10px 0 14px" }} />
    <div style={{ fontSize: 40, lineHeight: 1.24, whiteSpace: "nowrap" }}>
      <div>«Para cada R$ 1 bilhão arrecadado</div>
      <div>na modalidade, <Circ t0={T_C8a}>R$ 12,8 milhões</Circ></div>
      <div>passam a ser destinados às</div>
      <div>entidades esportivas e</div>
      <div><Circ t0={T_C8b}>R$ 8,3 milhões</Circ> à Embratur.»</div>
    </div>
  </div>
);
const D_F8 = 11.5, F8_P = ponto([C_CO[0], C_CO[1], Z_CO], D_F8, 0.5, 0.33);
const FOLHA8 = Hz(<Folha8 />, F8_P, D_F8, 780, 380, Z_CO, { from: T_ARREC + 0.05, to: T_F8_SAI, mv: voa(D_F8, T_ARREC + 0.05, T_F8_SAI) });
const ETQ_C = etq(camC, <Etiqueta w={720} t0={T_TRES} selo="Caixa" linhas={[["Virada 2025:", 44], ["+ de R$ 3 bilhões arrecadados", 44]]} />,
  720, 210, 0.16, T_TRES - 0.05, T_CD);
// moedas caindo do teto no cofre (presas à tela, em três profundidades de borrão), do corte até «arrecadou»
const Chuva: React.FC<{ a: number; n: number }> = ({ a, n }) => {
  const NOW = useNow();
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      {GRAD}
      {Array.from({ length: n }, (_, i) => {
        const r0 = ((Math.sin(i * 12.99 + 7) * 43758.5) % 1 + 1) % 1, r1 = ((Math.sin(i * 78.23 + 3) * 43758.5) % 1 + 1) % 1;
        const t0 = a + i * 0.09, y = -80 + (NOW - t0) * (1300 + r1 * 700), r = 16 + r0 * 26;
        if (NOW < t0 || y > 2000) return null;
        return <g key={i} transform={`translate(${160 + r0 * 760} ${y}) rotate(${(NOW - t0) * 400})`} opacity={0.9}><Moeda r={r} ouro={i % 3 === 0} /></g>;
      })}
    </svg>
  );
};
const chuvaL = (keys: Key[], a: number, b: number, n: number) =>
  presa(keys, { html: <Chuva a={a} n={n} />, w: 1080, h: 1920, x: 0, y: 0, d: rente(keys, a, b, 0.8), from: a, to: b },
    () => ({ x: W() / 2, y: HQ() / 2, h: HQ() }));
const sC: Shot = {
  a: T_BC, b: T_CD, fade: 0, cam: camC, focus: (tt) => (tt < T_SERIAM ? D_F8 : 40), atmos: { poeira: 18, seed: 91, de: T_BC, raios: { x: 0.5, ang: 0, cor: "rgba(150,190,255,.45)", forca: 0.4 } },
  layers: [fonteL("chC", camC), ...fundo(COF), narC, FOLHA8, ETQ_C, chuvaL(camC, T_BC - 0.1, T_ARREC + 0.6, 10),
    veu(camC, T_BC, T_BC + 0.7, "#000", (tt) => 1 - lin(tt, T_BC + 0.05, T_BC + 0.6))],
};

// =====================================================================================================================
// D · o palete (T_CD → T_DE): corte seco no impacto
// =====================================================================================================================
const camD: Key[] = [K(T_CD, FOTO(512, 700), 0.9, 0), K(T_DE + 0.2, FOTO(512, 640), 1.9, 0, "l")];
const ETQ_D = etq(camD, <Etiqueta w={760} t0={T_CD + 0.04} linhas={[["+ de R$ 60 milhões", 70, "#0d5c2e"], ["R$ 3 bi × 2,11% · se valesse", 38], ["na Virada de 2025", 38]]} />,
  760, 330, 0.21, T_CD, T_DE + 0.2);
const NotasLente: React.FC = () => <Img src={staticFile(`${FRAME.dir}obj-cedulas.png`)} style={{ width: 1800, height: 1800 * (614 / 899), filter: "blur(5px)" }} maxRetries={10} />;
const notasLente = (keys: Key[], a: number, b: number) =>
  presa(keys, { html: <NotasLente />, w: 1800, h: 1800 * (614 / 899), x: 0, y: 0, d: rente(keys, a, b, 0.3), from: a, to: b },
    (tt) => ({ x: W() * 0.5 + 200 - 400 * lin(tt, a, b), y: -900 + (HQ() + 1800) * lin(tt, a, b), h: 1700, rot: -25 + 30 * lin(tt, a, b) }));
const sD: Shot = {
  a: T_CD, b: T_DE, fade: 0, hits: [T_CD], cam: camD, focus: 10,
  layers: [fonteL("chD", camD), { ...BG("real-palete", 10, 2400, 0, 1024 / 1536), sharp: true }, ETQ_D, notasLente(camD, T_DE - 0.16, T_DE + 0.1)],
};

// =====================================================================================================================
// E · os cofrinhos se enchem (T_DE → T_EF); a luz do teto enche o quadro
// =====================================================================================================================
// pirâmide de cofrinhos (obj-cofre, placa por código) no chão da p3 do cofre, 4 + 2 + 1; câmera em z 7,2 (a fatia do chão
// da frente, d 6, fica atrás dela): a pirâmide com ≈ 970 px de largura
const NOMES = ["COB", "CPB", "CBC", "EMBRATUR", "CBDE", "CBDU", "CBCP"];
const ENCHE = [T_DE + 0.15, T_DE + 0.3, T_DE + 0.45, T_EMBRATUR, T_DE + 0.6, T_DE + 0.75, T_DE + 0.9];
const COFRE = { w: 240, h: 240 * (832 / 698) }, PLACA_W = 216;
const POS = [[-375, 0], [-125, 0], [125, 0], [375, 0], [-250, -272], [0, -272], [250, -272]] as V2[];
const Cofres: React.FC = () => {
  const NOW = useNow();
  return (
    <div style={{ ...BALOO, width: 1060, height: 640, position: "relative" }}>
      {POS.map(([x, y], i) => {
        const on = NOW >= ENCHE[i], k = on ? Math.exp(-(NOW - ENCHE[i]) / 0.3) : 0, emb = NOMES[i] === "EMBRATUR";
        return (
          <div key={i} style={{ position: "absolute", left: 530 + x - COFRE.w / 2, top: 640 - COFRE.h + y, width: COFRE.w, height: COFRE.h, transform: `scale(${1 + 0.08 * k})`, transformOrigin: "50% 100%" }}>
            <Img src={staticFile(`${FRAME.dir}obj-cofre.png`)} style={{ width: COFRE.w, height: COFRE.h, filter: `brightness(${0.75 + 0.35 * (on ? 1 : 0) + 0.4 * k})` }} maxRetries={10} />
            <div style={{ position: "absolute", left: (COFRE.w - PLACA_W) / 2, top: COFRE.h * 0.36, width: PLACA_W, height: 68, display: "flex", alignItems: "center",
              justifyContent: "center", background: emb ? "#ffe27a" : "#f3e2b0", border: "4px solid #3a2608", borderRadius: 8, fontSize: emb ? 38 : 52, color: "#1c1a17",
              whiteSpace: "nowrap", boxSizing: "border-box", boxShadow: on ? `0 0 ${12 + 30 * k}px rgba(255,214,90,${0.5 + 0.5 * k})` : "0 4px 8px rgba(0,0,0,.45)" }}>{NOMES[i]}</div>
            {on && NOW - ENCHE[i] < 0.6 ? <svg width={COFRE.w} height={COFRE.h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{GRAD}
              {[0, 1, 2].map((j) => { const u = clamp((NOW - ENCHE[i] - j * 0.08) / 0.3); return u > 0 && u < 1 ? <g key={j} transform={`translate(${COFRE.w * (0.4 + 0.1 * j)} ${-160 + 260 * u})`}><Moeda r={16} ouro={j === 1} /></g> : null; })}
            </svg> : null}
          </div>
        );
      })}
    </div>
  );
};
const D_COF = 15.97, COF_C = Wc(COF, 512, 1100, D_COF), COF_W = pw(COF, 340, D_COF), COF_H = pw(COF, 205, D_COF);
const COF_M = soma(COF_C, [0, -COF_H / 2]);
const COFRES = Hw(<Cofres />, COF_M, D_COF, COF_W, COF_H, 1060, 640);
// o da Embratur: 4º da fileira de baixo (centro do projeto 905, 497 = 375, 177 do centro da pirâmide)
const EMB = soma(COF_M, [(375 / 1060) * COF_W, (177 / 640) * COF_H]);
const Z_E = 7.2, C_E = mira(COF_M, D_COF, Z_E, 0.5, 0.5), C_EMB = mira(EMB, D_COF, Z_E + 1.0, 0.55, 0.5);
const camE: Key[] = [
  KF(T_DE - 0.2, soma(C_E, [-30, 20]), Z_E - 0.7, 0),
  KF(T_EMBRATUR - 0.12, C_E, Z_E, 0, "o"),
  KF(F_EMBRATUR + 0.02, C_EMB, Z_E + 1.0, 0, "io"),               // pousa no da Embratur
  KF(T_EF + 0.1, soma(C_E, [0, -300]), Z_E + 1.4, 0, "i"),           // «E quem joga»: sobe para a luz
];
const sE: Shot = {
  a: T_DE, b: T_EF, fade: 0, cam: camE, focus: D_COF, atmos: { poeira: 18, seed: 93, raios: { x: 0.5, ang: 0, cor: "rgba(150,190,255,.45)", forca: 0.45 } },
  layers: [fonteL("chE", camE), ...fundo(COF), COFRES, notasLente(camE, T_DE - 0.16, T_DE + 0.1),
    veu(camE, T_QUEM - 0.35, T_EF + 0.1, "#fff4d6", (tt) => Math.pow(lin(tt, T_QUEM - 0.35, T_EF - 0.02), 1.5), false)],
};

// =====================================================================================================================
// F · lotérica (T_EF → T_FG): o painel aceso; a fila, rosto a rosto
// =====================================================================================================================
// a fila, no chão da p3 (d 9,72), à direita das colunas da corda: G, E, a avó D (de trás para a frente)
const D_FI = 9.7;
const G_: P3 = [420, 1060, 520], E_: P3 = [580, 1130, 600], DV: P3 = [740, 1215, 640];
const filaG = gente(LOT, [[0, "g-volante"]], G_, D_FI + 0.01);
const filaE = gente(LOT, [[0, "e-volante"]], E_, D_FI);
const filaD = gente(LOT, [[0, "d-volante"]], DV, D_FI - 0.01);
const PAI_W = Wc(LOT, PAI.x, PAI.y, D_PAI);
const Z_P1 = 17, C_P1 = mira(PAI_W, D_PAI, Z_P1, 0.5, 0.38);
const Z_FA = 2.8;
const C_G = mira(rosto(LOT, "g-volante", G_, D_FI), D_FI, Z_FA, 0.5, 0.36);
const C_EE = mira(rosto(LOT, "e-volante", E_, D_FI), D_FI, Z_FA, 0.5, 0.36);
const C_DD = mira(rosto(LOT, "d-volante", DV, D_FI), D_FI, Z_FA + 0.2, 0.5, 0.36);
const camF: Key[] = [
  KL(T_EF - 0.05, soma(C_P1, [0, -60]), Z_P1 + 2.5, 0),
  KL(T_PAINEL - 0.05, C_P1, Z_P1, 0, "o"),                       // «só olha o painel»: recua até o painel inteiro
  KL(T_P11 + 0.1, soma(C_P1, [4, 10]), Z_P1 - 0.4, 0, "l"),        // segura no painel
  KL(T_VOCE + 0.05, C_G, Z_FA, 0, "io"),                         // «Quem paga? Você»: desce para a fila
  KL(T_TAMBEM - 0.05, soma(C_G, [4, 0]), Z_FA + 0.05, 0, "l"),
  KL(T_TAMBEM + 0.22, C_EE, Z_FA, 0, "o"),                        // «também»
  KL(T_LOTERICA - 0.1, soma(C_EE, [4, 0]), Z_FA + 0.05, 0, "l"),
  KL(T_LOTERICA + 0.2, C_DD, Z_FA + 0.2, 0, "o"),                 // «lotérica»: a avó
  KL(T_FG - 0.28, soma(C_DD, [6, 2]), Z_FA + 0.3, 0, "l"),
  KL(T_FG + 0.05, soma(C_DD, [640, 0]), Z_FA + 0.3, 3, "i"),       // «E o governo?»: chicote para a direita
];
const sF: Shot = {
  a: T_EF, b: T_FG, fade: 0, cam: camF, focus: (tt) => (tt < T_P11 + 0.3 ? D_PAI : D_FI),
  tone: "url(#chF)", atmos: { poeira: 22, seed: 405, raios: { x: 0.12, ang: -24, forca: 0.4 } },
  layers: [fonteL("chF", camF, (tt) => sino(tt, T_FG - 0.3, T_FG, T_FG + 1, 46)), ...fundo(LOT), painel(T_EF - 1, false), filaG, filaE, filaD,
    veu(camF, T_EF - 0.05, T_EF + 0.6, "#fff4d6", (tt) => 1 - lin(tt, T_EF, T_EF + 0.5))],
};

// =====================================================================================================================
// G · a máquina de divisão (T_FG → T_GH): os canos do governo, F e quem narra embaixo, a conta, a folha do § 6, a caneta
// =====================================================================================================================
// os canos (projeto 980 × 760): saem da coluna da máquina (à esquerda) e correm para a direita; os cinco do governo grossos
// e cheios, o dos prêmios estreitado por um aperto; etiqueta em cada um
const CANOS: [string, string][] = [["SEGURIDADE", "17,32%"], ["SEGURANÇA", "6,80%"], ["PRESÍDIOS", "3,00%"], ["CULTURA", "2,91%"], ["MIN. DO ESPORTE", "3,53%"]];
const T_ACENDE = T_ESP11, T_BATE = F_ESP11 + 0.01;
const CW = 980, CH = 760, linha = (i: number) => 60 + i * 120;
const Canos: React.FC = () => {
  const NOW = useNow(), fluxo = (NOW * 260) % 120;
  const acende = NOW >= T_ACENDE, pulso = acende ? Math.exp(-(NOW - T_ACENDE) / 0.3) : 0, bate = NOW >= T_BATE ? Math.exp(-(NOW - T_BATE) / 0.2) : 0;
  // a caneta de quem narra: sobe em «Ministério», encosta na etiqueta e bate no fim de «Esporte»
  const ce = outC(clamp((NOW - T_MINIST - 0.1) / 0.3)), kt = NOW < T_BATE ? clamp((NOW - (T_BATE - 0.1)) / 0.1) : 1 - clamp((NOW - T_BATE) / 0.15);
  const px = 640 + 30 * (1 - kt), py = linha(4) + 60 - 44 * kt + (1 - ce) * 600;
  return (
    <div style={{ ...BALOO, width: CW, height: CH, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 90, height: CH, borderRadius: 18, background: "linear-gradient(90deg, #5a4316, #d9b25a 40%, #8a6a24 75%, #4a360f)",
        boxShadow: "0 0 0 4px #2a1e08" }} />
      {CANOS.map(([nome, pct], i) => {
        const y = linha(i), esp = nome.startsWith("MIN");
        return (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", left: 70, top: y - 40, width: 880, height: 80, borderRadius: 40, overflow: "hidden", boxShadow: "inset 0 0 0 5px rgba(20,40,50,.8)",
              background: `repeating-linear-gradient(90deg, #4f8f63 ${fluxo}px, #6fb07f ${fluxo + 30}px, #3d7a51 ${fluxo + 60}px, #79b98a ${fluxo + 90}px, #4f8f63 ${fluxo + 120}px)` }}>
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(rgba(255,255,255,.45), rgba(255,255,255,0) 35%, rgba(0,0,0,0) 65%, rgba(0,0,0,.35))" }} />
            </div>
            <div style={{ position: "absolute", left: 150, top: y - 33, height: 66, padding: "0 18px", display: "flex", alignItems: "center", gap: 18, boxSizing: "border-box",
              background: esp && acende ? "#ffe27a" : "#fffdf4", border: "4px solid #1c1a17", borderRadius: 10, fontSize: 48, color: "#1c1a17", whiteSpace: "nowrap",
              transform: `scale(${1 + (esp ? 0.12 * pulso + 0.08 * bate : 0)})`, transformOrigin: "0 50%",
              boxShadow: esp && acende ? `0 0 ${20 + 40 * Math.max(pulso, bate)}px rgba(255,214,90,.9)` : "0 6px 12px rgba(0,0,0,.4)" }}>
              <span>{nome}</span><span style={{ color: "#0d5c2e" }}>{pct}</span>
            </div>
          </React.Fragment>
        );
      })}
      {/* o dos prêmios: estreitado no meio por um aperto */}
      <svg width={CW} height={CH} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <path d={`M 70 ${linha(5) - 40} L 470 ${linha(5) - 40} C 540 ${linha(5) - 40}, 540 ${linha(5) - 12}, 600 ${linha(5) - 12} L 950 ${linha(5) - 12} L 950 ${linha(5) + 12} L 600 ${linha(5) + 12} C 540 ${linha(5) + 12}, 540 ${linha(5) + 40}, 470 ${linha(5) + 40} L 70 ${linha(5) + 40} Z`}
          fill="#c9a24a" stroke="#3a2a08" strokeWidth={5} />
        <rect x={505} y={linha(5) - 58} width={70} height={116} rx={10} fill="#7a7f88" stroke="#24272c" strokeWidth={5} />
        <rect x={520} y={linha(5) - 70} width={40} height={20} rx={4} fill="#24272c" />
      </svg>
      <div style={{ position: "absolute", left: 120, top: linha(5) - 33, height: 66, padding: "0 16px", display: "flex", alignItems: "center", background: "#fffdf4", border: "4px solid #1c1a17",
        borderRadius: 10, fontSize: 48, color: "#1c1a17", whiteSpace: "nowrap", boxSizing: "border-box" }}>PRÊMIOS</div>
      <div style={{ position: "absolute", left: 380, top: linha(5) + 46, fontSize: 44, lineHeight: 1, color: "#ffe27a", whiteSpace: "nowrap", WebkitTextStroke: "8px #1c1a17", paintOrder: "stroke fill" }}>43,79 → 41,68%</div>
      {ce > 0 ? (
        <div style={{ position: "absolute", left: px, top: py, width: 0, height: 0 }}>
          <svg width={68} height={289} viewBox="0 0 40 170" style={{ position: "absolute", left: -10.2, top: -278.8, transform: "rotate(120deg)", transformOrigin: "10.2px 278.8px", overflow: "visible" }}>
            <polygon points="6,164 0,140 12,140" fill="#2a1a1a" />
            <rect x={0} y={20} width={14} height={120} rx={4} fill="#c81e1e" stroke="#5a0a0a" strokeWidth={2} />
            <rect x={0} y={4} width={14} height={20} rx={3} fill="#efe6cf" />
          </svg>
        </div>
      ) : null}
    </div>
  );
};
const D_CA = 13.8, D_CH_DIV = 13.86;
const CANOS_P = Wc(DIV, 520, 600, D_CA), CANOS_W = pw(DIV, 560, D_CA), CK = CANOS_W / CW;
const CANOS_L = Hw(<Canos />, CANOS_P, D_CA, CANOS_W, CANOS_W * (CH / CW), CW, CH);
const noCano = (x: number, i: number): V2 => soma(CANOS_P, [(x - CW / 2) * CK, (linha(i) - CH / 2) * CK]);
// quem narra (à esquerda) e F (à direita, de braços cruzados) embaixo dos canos, atrás deles: a cabeça logo abaixo do último
const N_G: P3 = [330, 1330, 500], F_G: P3 = [720, 1330, 500];
const funG = gente(DIV, [[0, "f-linha"]], F_G, D_CH_DIV, { flip: true });
const narG = gente(DIV, [[0, "a-anda"], [T_TERCO - 0.1, "a-explica"], [T_NEM - 0.05, "a-aponta"]], N_G, D_CH_DIV - 0.01,
  { from: T_FG, anda: (tt) => -300 * (1 - outC(lin(tt, T_FG, T_FG + 0.6))), pula: passo(T_FG, T_FG + 0.6) });
// a conta (em «terço») e a folha do § 6 (em «ele», até «Nem»)
const Z_G = 0.9, C_G0 = mira(Wc(DIV, 520, 797, D_CA), D_CA, Z_G, 0.5, 0.5);
const T_F6 = F_ELE - 0.2, T_F6_SAI = T_NEM + 0.35, T_C6 = T_NINGUEM11 - 0.05;
const Folha6: React.FC = () => (
  <div style={{ ...FOLHA, width: 780, padding: "22px 30px 26px" }}>
    <div style={{ fontSize: 28, lineHeight: 1.1, color: "#5b6e62", whiteSpace: "nowrap", textAlign: "center" }}>EXPOSIÇÃO DE MOTIVOS Nº 2569/2026 · § 6</div>
    <div style={{ height: 4, background: "#1c1a17", margin: "10px 0 14px" }} />
    <div style={{ fontSize: 36, lineHeight: 1.24, whiteSpace: "nowrap" }}>
      <div>«<Circ t0={T_C6} dur={0.55}>Permanecem inalterados</Circ> os percentuais</div>
      <div>destinados à seguridade social, ao</div>
      <div>Fundo Nacional da Cultura, ao Fundo</div>
      <div>Penitenciário Nacional, ao Fundo</div>
      <div>Nacional de Segurança Pública, ao</div>
      <div>Ministério do Esporte e ao custeio e</div>
      <div>manutenção do agente operador.»</div>
    </div>
  </div>
);
const Z_G6 = 1.3, C_G6 = cabe(DIV, soma(C_G0, [0, -30]), Z_G6);
const D_F6 = 9.5, F6_P = ponto([C_G6[0], C_G6[1], Z_G6], D_F6, 0.5, 0.33);
const FOLHA6 = Hz(<Folha6 />, F6_P, D_F6, 780, 440, Z_G6, { from: T_F6, to: T_F6_SAI, mv: voa(D_F6, T_F6, T_F6_SAI) });
const Z_ESP = 2.6, C_ESP = mira(noCano(454, 4), D_CA, Z_ESP, 0.5, 0.42);
const camG: Key[] = [
  KD(T_FG - 0.05, soma(C_G0, [-520, 0]), Z_G - 0.2, -3),
  KD(T_FG + 0.4, C_G0, Z_G, 0, "o"),                              // chega na máquina: canos, quem narra e F
  KD(T_TERCO - 0.1, soma(C_G0, [6, -6]), Z_G + 0.1, 0, "l"),
  KD(T_TERCO + 0.3, soma(C_G0, [0, 10]), Z_G + 0.4, 0, "o"),       // «Um terço»: aproxima (a conta)
  KD(T_F6 - 0.05, soma(C_G0, [4, 14]), Z_G + 0.5, 0, "l"),
  KD(T_F6 + 0.3, C_G6, Z_G6, 0, "o"),                             // a folha do § 6
  KD(T_NEM, soma(C_G6, [4, 0]), Z_G6 + 0.1, 0, "l"),
  KD(T_MINIST + 0.15, C_ESP, Z_ESP, 0, "io"),                     // «Ministério do Esporte»: a etiqueta e a caneta
  KD(T_GH - 0.1, soma(C_ESP, [6, 2]), Z_ESP + 0.1, 0, "l"),
  KD(T_GH + 0.1, soma(C_ESP, [-560, 0]), Z_ESP + 0.1, -3, "i"),    // chicote de volta à lotérica
];
const CONTA = etq(camG, <Etiqueta w={620} t0={T_TERCO} selo="conta nossa · Lei 13.756, art. 16"
  linhas={[["17,32 + 6,80 + 3,00", 50], ["+ 2,91 + 3,53", 50], ["= 33,56%", 80, "#c0161b"], ["de cada aposta", 44]]} />, 620, 360, 0.21, T_TERCO - 0.05, T_F6 + 0.3, T_F6);
const sG: Shot = {
  a: T_FG, b: T_GH, fade: 0, hits: [T_TERCO, T_ESP11], cam: camG, focus: D_CA, tone: "url(#chG)",
  atmos: { poeira: 16, seed: 406, raios: { x: 0.85, ang: 18, cor: "rgba(170,210,255,.4)", forca: 0.35 } },
  layers: [fonteL("chG", camG, (tt) => sino(tt, T_FG - 1, T_FG, T_FG + 0.35, 46) + sino(tt, T_GH - 0.12, T_GH, T_GH + 1, 46)), ...fundo(DIV),
    CANOS_L, funG, narG, CONTA, FOLHA6],
};

// =====================================================================================================================
// H · lotérica (T_GH → T_L): JUSTO e ROUBO; «Seu tio»: o celular. L (T_L → FIM4): o recuo até o quadro 0 do capítulo 1
// =====================================================================================================================
// Os dois planos usam o relógio do capítulo 1 (clock = t − T_LAST): no último quadro do filme as camadas estão no tempo 0,
// o do quadro 0. As camadas HTML do capítulo 1 leem o quadro do Remotion: vão atrasadas pelo Freeze (Atrasa). Os raios
// do motor usam o tempo do episódio; aqui vêm como camada no tempo do capítulo 1 (RaiosR), e a poeira é a dele.
const N_LAST = Math.round(FIM4 * FPS) - 1, T_LAST = N_LAST / FPS;
const Atrasa: React.FC<{ children: React.ReactNode }> = ({ children }) => <Freeze frame={useCurrentFrame() - N_LAST}>{children}</Freeze>;
const c1 = (L: Layer): Layer => (L.html ? { ...L, html: <Atrasa>{L.html}</Atrasa> } : L);
const L1 = LACO.s1.layers.filter((L) => !(L.d === 60 && L.w === 1 && L.h === 1)).map(c1);
const L1H = L1.filter((L) => L.html && (L.d === D_PAI || L.d === 20)); // o painel e a porta das bets, ao fundo
const ATM1 = { ...LACO.s1.atmos, raios: undefined };
const R1 = LACO.s1.atmos?.raios ?? { x: 0.1, ang: -24, forca: 0.5 };
const foco1 = (lt: number) => (typeof LACO.s1.focus === "number" ? LACO.s1.focus : LACO.s1.focus(lt));
const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
// os raios do motor (Raios), no relógio do capítulo 1. Ficam dentro de uma camada (sem o blend screen do motor): a cor
// padrão vem clareada para dar a mesma luz num fundo médio
const RaiosR: React.FC = () => {
  const t = useNow() - T_LAST, g = Math.sqrt(Math.max(1, FRAME.H2 / FRAME.W2));
  return (
    <div style={{ position: "relative", width: W(), height: HQ(), opacity: (R1.forca ?? 0.5) * (0.85 + 0.15 * Math.sin(t * 1.3)) }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i} style={{ position: "absolute", left: `${R1.x * 100 + (i - 2) * 7 * g + Math.sin(t * 0.5 + i) * 1.5}%`, top: "-20%", width: `${(5 + r01(i, 7) * 9) * g}%`,
          height: "150%", transform: `rotate(${R1.ang}deg)`, transformOrigin: "50% 0%", filter: "blur(18px)",
          background: `linear-gradient(${R1.cor ?? "rgba(255,241,213,.55)"}, rgba(255,226,170,0) 85%)` }} />
      ))}
    </div>
  );
};
const raiosL = (keys: Key[], a: number, b: number, d: number): Layer =>
  presa(keys, { html: <RaiosR />, w: W(), h: HQ(), x: 0, y: 0, d, from: a - T_LAST, to: b - T_LAST }, () => ({ x: W() / 2, y: HQ() / 2, h: HQ() }), T_LAST);

// E e a avó D lado a lado (chão da p3), o tio B à direita; E e D saem da fila em «Seu tio»
const E_H: P3 = [260, 1195, 690], D_H: P3 = [450, 1180, 640], B_H: P3 = [620, 1140, 640];
const SAI_E = T_P13 - 0.02, SAI_D = T_P13 + 0.05;
const sai = (t0: number) => (tt: number) => -560 * Math.pow(lin(tt, t0, t0 + 0.42), 2);
const eH = gente(LOT, [[0, "e-volante"]], E_H, D_FI, { to: SAI_E + 0.45 - T_LAST, anda: sai(SAI_E), pula: passo(SAI_E, SAI_E + 0.42), off: T_LAST });
const dH = gente(LOT, [[0, "d-volante"]], D_H, D_FI - 0.01, { to: SAI_D + 0.45 - T_LAST, anda: sai(SAI_D), pula: passo(SAI_D, SAI_D + 0.42), off: T_LAST });
const tioB = () => gente(LOT, [[0, "b-celular"]], B_H, D_FI + 0.01, { treme: [T_FEZ, T_FEZINHA + 0.55], off: T_LAST });
// placas (obj-placa, tábua lisa) acima da cabeça de cada um, atrás dela (a haste some atrás da cabeça); acendem na palavra
const TABUA = { x: 0.07, y: 0.075, w: 0.86, h: 0.34 };
const Placa: React.FC<{ txt: string; on: number; cor: string }> = ({ txt, on, cor }) => {
  const NOW = useNow(), aceso = NOW >= on, k = aceso ? Math.exp(-(NOW - on) / 0.25) : 0;
  return (
    <div style={{ ...BALOO, width: 715, height: 949, position: "relative" }}>
      <Img src={staticFile(`${FRAME.dir}obj-placa.png`)} style={{ position: "absolute", left: 0, top: 0, width: 715, height: 949, filter: aceso ? `brightness(${1.05 + 0.3 * k})` : "brightness(.8)" }} maxRetries={10} />
      <div style={{ position: "absolute", left: TABUA.x * 715, top: TABUA.y * 949, width: TABUA.w * 715, height: TABUA.h * 949, display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 170, lineHeight: 1, color: cor, opacity: aceso ? 1 : 0, transform: `rotate(-2deg) scale(${1 + 0.2 * k})`, whiteSpace: "nowrap",
        textShadow: aceso ? `0 0 ${16 + 40 * k}px ${cor}` : undefined }}>{txt}</div>
    </div>
  );
};
const PL_W = 170; // largura da placa em px de pintura
const placaSobre = (txt: string, cor: string, on: number, p: P3, src: string) => {
  const cab = rosto(LOT, src, p, D_FI), d = D_FI + 0.03, hw = pw(LOT, PL_W, d) * (949 / 715);
  const m = mvW(d, (tt) => ({ dy: -pw(LOT, 24, d) * outC(lin(tt, on - 0.1, on + 0.12)) - Math.pow(lin(tt, T_P13 - 0.1, T_P13 + 0.5), 2) * 1600 }));
  return Hw(<Placa txt={txt} on={on} cor={cor} />, soma(cab, [0, -pw(LOT, 150, d)]), d, pw(LOT, PL_W, d), hw, 715, 949,
    { to: T_P13 + 0.5 - T_LAST, mv: (lt) => m(lt + T_LAST) });
};
const placaE = placaSobre("JUSTO", "#0d5c2e", T_JUSTO, E_H, "e-volante");
const placaD = placaSobre("ROUBO", "#c0161b", T_ROUBO, D_H, "d-volante");
// a notificação no celular do tio (o vídeo chegou): balão acima da cabeça dele, a ponta para o celular
const Aviso: React.FC = () => {
  const NOW = useNow(), k = outC(clamp((NOW - T_FEZ) / 0.2)), pul = 1 + 0.06 * Math.abs(Math.sin((NOW - T_FEZ) * 8)) * (NOW < T_FEZINHA + 0.5 ? 1 : 0);
  return (
    <div style={{ ...BALOO, width: 520, height: 210, position: "relative", opacity: k, transform: `translateY(${(1 - k) * 40}px) scale(${(0.7 + 0.3 * k) * pul})` }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 520, height: 170, borderRadius: 26, background: "#fffdf4", border: "5px solid #1c1a17", boxShadow: "0 14px 30px rgba(0,0,0,.5)",
        display: "flex", alignItems: "center", gap: 22, padding: "0 26px", boxSizing: "border-box" }}>
        <svg width={92} height={92} viewBox="0 0 92 92"><rect x={2} y={2} width={88} height={88} rx={20} fill="#c0161b" /><polygon points="34,24 70,46 34,68" fill="#fff" /></svg>
        <div style={{ lineHeight: 1.05 }}>
          <div style={{ fontSize: 50, color: "#1c1a17", whiteSpace: "nowrap" }}>1 vídeo novo</div>
          <div style={{ fontSize: 30, color: "#5b6e62", whiteSpace: "nowrap" }}>Quem Paga?</div>
        </div>
      </div>
      <svg width={60} height={40} style={{ position: "absolute", left: 360, top: 162 }}><polygon points="0,0 60,0 44,36" fill="#fffdf4" stroke="#1c1a17" strokeWidth={5} /></svg>
    </div>
  );
};
const FACE_E = rosto(LOT, "e-volante", E_H, D_FI), FACE_D = rosto(LOT, "d-volante", D_H, D_FI);
const CH_A = mira([(FACE_E[0] + FACE_D[0]) / 2, (FACE_E[1] + FACE_D[1]) / 2], D_FI, 1.9, 0.5, 0.42);
const ROSTO_B = rosto(LOT, "b-celular", B_H, D_FI);
const Z_CEL = 4.0, C_CEL = cabe(LOT, mira(ROSTO_B, D_FI, Z_CEL, 0.42, 0.42), Z_CEL);
const T_L = T_P13 + 0.5;
const camH: Key[] = [
  KL(T_GH - 0.05, soma(CH_A, [560, 0]), 1.7, 3),
  KL(T_GH + 0.4, CH_A, 1.9, 0, "o"),                              // «Tirar do seu prêmio»: E e a avó, sérios
  KL(T_JUSTO - 0.1, soma(CH_A, [4, -10]), 2.4, 0, "l"),
  KL(T_JUSTO + 0.2, soma(CH_A, [-16, -12]), 2.55, 0, "o"),          // «justo»
  KL(T_ROUBO + 0.15, soma(CH_A, [16, -12]), 2.6, 0, "o"),           // «roubo»
  KL(T_P13 - 0.05, soma(CH_A, [18, -10]), 2.65, 0, "l"),
  KL(T_P13 + 0.45, C_CEL, Z_CEL, 0, "io"),                          // «Seu tio»: o tio e o celular
];
const sH: Shot = {
  a: T_GH, b: T_L, fade: 0, hits: [T_ROUBO], cam: camH, tone: "url(#chH)", focus: D_FI, clock: (tt) => tt - T_LAST, atmos: ATM1,
  layers: [fonteL("chH", camH, (tt) => sino(tt, T_GH - 1, T_GH, T_GH + 0.35, 46), T_LAST), ...fundo(LOT), ...L1H, eH, dH, tioB(), placaE, placaD,
    raiosL(camH, T_GH - 0.1, T_L + 0.1, rente(camH, T_GH, T_L, 0.4))],
};

// o recuo: sai de perto do celular, passa por cima do balcão do capítulo 1 (d 3,4) com a beira dele ainda abaixo do quadro
// (P_X, z 3), e entra no trecho de câmera que abre o filme (chaves de −0,4 e 0,42 do capítulo 1) deslocado para T_LAST:
// no último quadro a câmera está onde e como está no quadro 0
const k0 = LACO.camS1;
const T_X = T_AINDA + 0.65, P_X: V2 = [170, -400];
const camL: Key[] = [
  KL(T_P13 + 0.45, C_CEL, Z_CEL, 0),
  KL(T_DESCE, soma(C_CEL, [-6, 4]), Z_CEL + 0.12, 0, "l"),
  K(T_X, P_X, 3.0, 0, "io"),
  K(T_LAST + k0[0][0], [k0[0][1], k0[0][2]], k0[0][3], k0[0][4], "io"),
  K(T_LAST + k0[1][0], [k0[1][1], k0[1][2]], k0[1][3], k0[1][4], k0[1][5]),
];
const T_K0 = T_LAST + k0[0][0];
const AV_P = ponto([C_CEL[0], C_CEL[1], Z_CEL], D_FI - 0.3, 0.5, 0.2);
const AVISO = Hz(<Aviso />, AV_P, D_FI - 0.3, 520, 210, Z_CEL, { from: T_FEZ - 0.02 - T_LAST, to: T_DESCE + 0.9 - T_LAST });
const sL: Shot = {
  a: T_L, b: FIM4, fade: 0, cam: camL, clock: (tt) => tt - T_LAST, atmos: ATM1,
  focus: (tt) => (tt >= T_K0 ? foco1(tt - T_LAST) : D_FI + (foco1(T_K0 - T_LAST) - D_FI) * outC(lin(tt, T_DESCE + 0.3, T_K0))),
  layers: [fonteL("chL", camL, () => 0, T_LAST), ...L1, tioB(), AVISO,
    raiosL(camL, T_L, T_X - 1e-4, rente(camL, T_L, T_X, 0.3)), raiosL(camL, T_X, FIM4 + 0.1, 3.3)],
};

export const SHOTS: Shot[] = [sA, sB, sC, sD, sE, sF, sG, sH, sL];
