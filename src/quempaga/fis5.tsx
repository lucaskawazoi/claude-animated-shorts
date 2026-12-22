// «O fiscal de graça» (QP1912, 19/12) · capítulo 5: 60,445 → 75,903 (p6 inteiro). Linha 5 do plano.md.
// sG · o guichê (cen-reparticao-guiche, frio), A5 → T_CUT:
//   60,45  entra no guichê em z = 0, sem ninguém (o cap. 4 mergulha num vidro que mostra isto); a câmera pousa 0,3 s.
//   60,77  K (a patroa, com o crachá «FISCAL DA RECEITA» e o celular) entra pela esquerda e pára na fila; F (o governo) entra
//          pela direita. «multa»: F carimba (f-carimba) e a guia vermelha aparece no chão, debaixo do carimbo; «tamanho»: a
//          guia sobe e vira o papel «MULTA: | 100% | DO IMPOSTO» (até «nota.», 2,3 s). Curtida até 62,4: nada em y 11–29%.
//   64,30  «A Receita não disse…»: o papel sai; o cartão literal «A RECEITA NÃO DISSE | SE VAI COBRAR | DE QUEM CONTRATA |
//          EM CASA» pula no alto (2,8 s); F lê (f-le); «cobrar»: a caneta sublinha; «contrata»: K paga (k-paga), marca-texto
//          em «EM CASA».
//   67,09  «Mas»: chicote com borrão para a esquerda; «porta»: uma porta (por código) pula atrás do balcão; «aberta.» (impacto):
//          a folha abre uma fresta e sai a luz quente da rua; F sai pela direita.
//   68,69  «Você»: chicote para K, de perto (k-cracha: olha o próprio peito); o crachá ganha «SEM CONCURSO» («concurso,») e
//          «SEM SALÁRIO» («salário,»). 71,00 «mas»: a câmera recua (a porta à esquerda, K à direita); 71,37 «fiscal.»: o
//          carimbo «FISCAL SEM SALÁRIO» bate na folha da porta do guichê (som na pausa de 0,49 s).
//   72,34  «É como»: mergulho na fresta; a folha abre de vez, a luz baixa e a rua enche o quadro no instante T_CUT.
// sR · a rua (cen-rua-bairro, quente), T_CUT → FIM5 (consertos do crítico do filme inteiro, 18/12):
//   72,87  a rua em z = 0 (a mesma imagem do vão da porta): K na calçada com o celular e o crachá; semáforo verde; faixa de
//          pedestres por código no asfalto. O carro de aplicativo entra pela esquerda devagar; «motorista»: K aponta para ele;
//          «aplicativo»: amarelo; «porque»: vermelho. 74,75–75,15 a câmera segura: o carro INTEIRO atravessa a faixa no
//          vermelho e, em «furou» (74,95), o radar do poste dá um flash branco curto (sem o impacto invertido do motor).
//   74,98  a multa sai do radar e pousa inteira na mão de K (k-susto) em 75,10; legível até o mergulho (0,52 s).
//   75,62  mergulho na janela (por código, grande: ≈ 5× de zoom em 0,28 s, não 18×) da casa verde, que mostra a cozinha
//          (abertura do cap. 6): no instante 75,903 ela enche o quadro.
import React from "react";
import { Img, staticFile } from "remotion";
import { FRAME, camAt } from "./motor";
import type { Key, Layer, Mv, Shot } from "./motor";
import { t, fim, SEC } from "./fis-base";
import { F, K, clamp, outC, mergulhoJanela } from "./kit";
import { cena, fatias, nitido, Wc, useNow, lin, DIM, asp, janelaL, Janela, pxc, FONT } from "./camadas";
import type { Cena, V2 } from "./camadas";
import { BALOO, Doc, pw, mira, mvW, Hw } from "./pix-pecas";
import BORDAS from "./bordas.json";

// =====================================================================================================================
// tempos (palavras da narração; fixos só o começo e o fim do capítulo)
// =====================================================================================================================
export const A5 = SEC.p6.start, FIM5 = SEC.p6.end;
const FR = (x: number) => Math.round(x * 30) / 30;
const T_MULTA = t("p6", "multa"), T_TAM = t("p6", "tamanho"), T_IMP = t("p6", "imposto"), T_QUEM = t("p6", "quem"), T_SERV = t("p6", "serviço");
const F_NOTA = fim("p6", "nota."), T_COBRAR = t("p6", "cobrar"), T_NAO = t("p6", "não"), T_DISSE = t("p6", "disse"), T_CONTR = t("p6", "contrata");
const T_MAS = t("p6", "Mas"), T_PORTA = t("p6", "porta"), T_ABERTA = t("p6", "aberta.");
const T_VOCE = t("p6", "Você"), T_CONC = t("p6", "concurso,"), T_SAL = t("p6", "salário,"), T_MAS2 = t("p6", "mas", 2);
const T_FISCAL = t("p6", "fiscal."), T_E = t("p6", "É", 2);
const T_MOT = t("p6", "motorista"), T_APP = t("p6", "aplicativo"), T_PORQUE = t("p6", "porque"), T_FUROU = t("p6", "furou");
// coreografia
const T_ENTRA = A5 + 0.32;                    // F entra (ninguém nos primeiros 0,3 s)
const T_K_IN = T_QUEM - 0.08;                 // «quem toma serviço sem nota»: K entra na fila
const T_SOBE = fim("p6", "imposto");          // o papel da multa sobe para o alto (a curtida já saiu)
const T_BATE = T_MULTA + 0.08;                // o carimbo de F bate; a guia aparece no chão
const T_GUIA = T_TAM;                         // a guia sobe e vira o papel
const T_REC = F_NOTA + 0.03;                  // o cartão da Receita
const T_DOOR = T_PORTA + 0.04;                // a porta pula no balcão
const T_SAI_F = T_MAS + 0.05;                 // F sai pela direita
const T_CUT = FR(T_E + 0.52);                 // corte para a rua: o vão da porta enche o quadro no quadro anterior
const T_DV0 = T_E + 0.005, T_DVF = T_CUT - 1 / 30;
const T_AMAR = T_APP + 0.12, T_VERM = T_PORQUE; // o semáforo
const T_DV1 = FIM5 - 0.28, T_FDV = FIM5 - 1 / 30; // mergulho na janela (grande: ≈ 5× de zoom em 0,28 s)
const T_PEGA = T_FUROU + 0.45, T_VOA = T_FUROU + 0.03; // a multa sai do radar no flash e pousa inteira na mão de K 0,52 s antes
const T_SEGURA0 = T_FUROU - 0.2, T_SEGURA1 = T_FUROU + 0.2; // a câmera segura no carro furando o sinal

// =====================================================================================================================
// cenas e contas de tela
// =====================================================================================================================
const REP = cena("cen-reparticao-guiche", [40, 28.42, 19.14, 14.19, 6.0], 1024, 1536);
const RUA = cena("cen-rua-bairro", [40, 30.71, 19.28, 10.63, 6.0], 1024, 1536);
const COZ = cena("cen-cozinha", [40, 30.1, 15.07, 9.5, 6.0], 1024, 1536);

// limites da câmera para nenhuma beirada de fatia aparecer (bordas.json); cópia do trz4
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
type C3 = [number, number, number];
const cam = (c: Cena, p: V2, d: number, z: number, fx = 0.5, fy = 0.5): C3 => [...cabe(c, mira(p, d, z, fx, fy), z), z] as C3;
const kc = (tt: number, C: C3, e?: Key[5], dx = 0, dy = 0, dz = 0): Key => K(tt, [C[0] + dx, C[1] + dy], C[2] + dz, 0, e);

// onde um ponto de mundo (profundidade d) cai na tela com a câmera do instante tt: centro e px de tela por unidade de mundo
const tela = (keys: Key[], p: V2, d: number, tt: number) => {
  const c = camAt(keys, tt), s = F / Math.max(0.3, d - c[3]);
  return { sx: FRAME.W2 + (p[0] - c[1]) * s, sy: FRAME.H2 + (p[1] - c[2]) * s, s };
};
// camada HTML presa à tela: centro (sx, sy) e tamanho w × h em px do quadro (× k(tt)), apesar da câmera (cópia do trz4)
type Tela = { sx: number; sy: number; k?: number; o?: number; rot?: number };
const hud = (keys: Key[], el: React.ReactNode, w: number, h: number, d: number, from: number, to: number | undefined, f: (tt: number) => Tela): Layer => ({
  html: el, w, h, x: 0, y: 0, d, sharp: true, from, to,
  mv: (tt): Mv => {
    const c = camAt(keys, tt), dist = Math.max(0.3, d - c[3]), s = F / dist, q = f(tt);
    return { dx: ((c[1] + (q.sx - FRAME.W2) / s) * F) / d, dy: ((c[2] + (q.sy - FRAME.H2) / s) * F) / d, s: (dist / d) * (q.k ?? 1), o: q.o ?? 1, rot: q.rot ?? 0 };
  },
});
// pulo curto de quem aparece (0,55 → 1,08 → 1)
const pulo = (u: number) => (u < 0 ? 0 : u < 0.12 ? 0.55 + 0.53 * outC(u / 0.12) : u < 0.24 ? 1.08 - 0.08 * outC((u - 0.12) / 0.12) : 1);
const hop = (tt: number, t0: number, h: number) => Math.sin(Math.PI * lin(tt, t0, t0 + 0.22)) * h;

// borrão de chicote (cópia do min1): filtro SVG horizontal no plano inteiro + a fonte
const FONTE = `@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`;
const FonteFiltro: React.FC<{ id: string; borrao: (tt: number) => number }> = ({ id, borrao: b }) => {
  const NOW = useNow(), bx = b(NOW);
  return (
    <>
      <style>{FONTE}</style>
      <svg width={1} height={1} style={{ position: "absolute", overflow: "hidden" }}>
        <filter id={id} x="-40%" y="-40%" width="180%" height="180%" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation={`${Math.max(0, bx).toFixed(1)} 0`} />
        </filter>
      </svg>
    </>
  );
};
const segue = (keys: Key[], d: number) => (tt: number): Mv => { const c = camAt(keys, tt); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d }; };
const filtroL = (id: string, keys: Key[], b: (tt: number) => number): Layer =>
  ({ html: <FonteFiltro id={id} borrao={b} />, w: 1, h: 1, x: 0, y: 0, d: 60, sharp: true, mv: segue(keys, 60) });
const sino = (tt: number, a: number, b: number, c: number, pico: number) =>
  tt < a || tt > c ? 0 : tt < b ? pico * Math.sin((Math.PI / 2) * lin(tt, a, b)) : pico * Math.cos((Math.PI / 2) * lin(tt, b, c));

// =====================================================================================================================
// gente: a cabeça fica no x da âncora (a troca de pose não pula); pé no ponto (P[0], P[1]) da pintura; altura P[2] px da pintura
// =====================================================================================================================
type P3 = [number, number, number];
type Anda = (tt: number) => { dx?: number; dy?: number; rot?: number; s?: number }; // dx, dy em px da pintura
const hx = (src: string, flip = false) => { const v = DIM[src].head?.[0] ?? 0.5; return flip ? 1 - v : v; };
const pessoa = (c: Cena, P: P3, d: number, src: string, from: number | undefined, to: number | undefined, anda: Anda,
  o: { flip?: boolean; ph?: number; vivo?: number } = {}): Layer => {
  const ph = o.ph ?? P[2], flip = !!o.flip, XY = Wc(c, P[0], P[1], d), Hh = pw(c, ph, d), cab = -(hx(src, flip) - 0.5) * Hh * asp(src);
  return {
    src: src + ".png", x: (XY[0] * F) / d, y: (XY[1] * F) / d, h: (Hh * F) / d, d, base: true, life: 0, shadow: true, from, to, flip,
    mv: mvW(d, (tt) => {
      const m = anda(tt), v = o.vivo === undefined ? 1 : lin(tt, o.vivo, o.vivo + 0.7);
      return { dx: cab + pw(c, m.dx ?? 0, d), dy: pw(c, m.dy ?? 0, d), rot: (m.rot ?? 0) + v * 1.1 * Math.sin(tt * 2.6 + P[0]),
        s: (m.s ?? 1) * (1 + v * 0.012 * Math.sin(tt * 5.2 + P[0])) };
    }),
  };
};
// ponto (fx, fy da imagem) de quem está em P com a pose src, em mundo, na profundidade d (sem o andar)
const naPessoa = (c: Cena, P: P3, d: number, src: string, fx: number, fy: number, o: { flip?: boolean; ph?: number } = {}): V2 => {
  const ph = o.ph ?? P[2], flip = !!o.flip, w = ph * asp(src), x = flip ? 1 - fx : fx;
  return Wc(c, P[0] + (x - hx(src, flip)) * w, P[1] - ph + fy * ph, d);
};
// o peito de K em cada pose (fração da imagem): onde fica o crachá
// o peito esquerdo dela (à direita no quadro), como no cap. 1: 0,066 da altura à direita da cabeça e 0,365 abaixo do topo
const PEITO: Record<string, [number, number]> = Object.fromEntries(["k-celular", "k-paga", "k-cracha", "k-aponta", "k-susto"].map((s) =>
  [s, [(DIM[s].head?.[0] ?? 0.5) + 0.066 / asp(s), 0.365]])) as Record<string, [number, number]>;
type Pose = [string, number, number | undefined, boolean?];
const poseEm = (poses: Pose[], tt: number) => poses.find(([, a, b]) => tt >= a && (b === undefined || tt < b)) ?? poses[0];

// =====================================================================================================================
// peças por código
// =====================================================================================================================
// cartão branco que pula na palavra (cópia do trz4); some = sai encolhendo no lugar
const Cartao: React.FC<{ t0: number; t1: number; w: number; h: number; children: React.ReactNode; rot?: number; some?: boolean }> = ({ t0, t1, w, h, children, rot = -2, some }) => {
  const NOW = useNow(), p = clamp((NOW - t0) / 0.2), sai = clamp((NOW - t1) / 0.18);
  const k = p < 1 ? 0.55 + 0.6 * outC(p) - 0.15 * Math.sin(Math.PI * p) : 1;
  return (
    <div style={{ width: w, height: h, position: "relative", ...BALOO, transform: `translateY(${some ? 0 : -900 * sai * sai}px) rotate(${rot}deg) scale(${k * (1 - (some ? 0.3 : 0.1) * sai)})`, opacity: clamp(p * 5) * (some ? 1 - sai : 1) }}>
      <div style={{ position: "absolute", inset: 0, background: "#fbf8ef", borderRadius: 18, border: "6px solid #1c1a17", boxShadow: "0 18px 34px rgba(0,0,0,.5)" }} />
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#1c1a17", textAlign: "center" }}>{children}</div>
    </div>
  );
};

// o crachá de K: o mesmo do cap. 1 (fis1.tsx: cartão deitado 300 × 210, faixa verde, «FISCAL / DA RECEITA», no peito
// esquerdo dela); aqui ganha dois adesivos vermelhos, mais largos que ele, «SEM CONCURSO» e «SEM SALÁRIO» (legíveis de perto)
const Cracha: React.FC = () => {
  const NOW = useNow();
  const linha = (t0: number, txt: string, top: number) => {
    const u = lin(NOW, t0, t0 + 0.16);
    if (u <= 0) return null;
    const k = u < 1 ? 1.7 - 0.7 * outC(u) : 1, treme = NOW > t0 + 0.16 && NOW < t0 + 0.16 + 2 / 30 ? 5 : 0;
    return (
      <div style={{ position: "absolute", left: -150, right: -150, top, height: 104, border: "8px solid #c81e1e", borderRadius: 16, background: "#fff4f1",
        boxShadow: "0 6px 12px rgba(0,0,0,.35)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 82, lineHeight: 1, color: "#c81e1e",
        paddingTop: 6, whiteSpace: "nowrap", transform: `translateX(${treme}px) rotate(-3deg) scale(${k})`, opacity: clamp(u * 5) }}>{txt}</div>
    );
  };
  return (
    <div style={{ position: "absolute", inset: 0, ...BALOO }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 300, height: 210, transform: "rotate(-5deg)" }}>
        <div style={{ position: "absolute", left: 128, top: 0, width: 44, height: 34, background: "#9aa0a8", borderRadius: 7, border: "4px solid #2a2f36" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 24, bottom: 0, background: "#fbf8ef", border: "6px solid #1c1a17", borderRadius: 14, borderTop: "26px solid #1f5a3a",
          boxShadow: "0 8px 16px rgba(0,0,0,.4)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", paddingTop: 4, color: "#1c1a17" }}>
          <div style={{ fontSize: 76, lineHeight: 0.95 }}>FISCAL</div>
          <div style={{ fontSize: 38, lineHeight: 1.05, color: "#1f5a3a" }}>DA RECEITA</div>
        </div>
      </div>
      {linha(T_CONC, "SEM CONCURSO", 150)}
      {linha(T_SAL, "SEM SALÁRIO", 262)}
    </div>
  );
};
const CR_DW = 300, CR_DH = 210, CR_FR = 0.11;    // projeto e largura do crachá como fração da altura de K
// a camada do crachá no peito de quem está em P (segue a pose e o andar)
const cracha = (c: Cena, P: P3, d: number, poses: Pose[], anda: Anda, from: number, to?: number): Layer => {
  const dc = d - 0.03, wpx = CR_FR * P[2], hpx = (wpx * CR_DH) / CR_DW;
  const peito = (s: string, fl?: boolean) => naPessoa(c, P, dc, s, PEITO[s][0], PEITO[s][1], { flip: fl });
  const base = peito(poses[0][0], poses[0][3]);
  return Hw(<Cracha />, base, dc, pw(c, wpx, dc), pw(c, hpx, dc), CR_DW, CR_DH, {
    from, to, sharp: false,
    mv: mvW(dc, (tt) => {
      const [s, , , fl] = poseEm(poses, tt), p = peito(s, fl), m = anda(tt);
      return { dx: p[0] - base[0] + pw(c, m.dx ?? 0, dc), dy: p[1] - base[1] + pw(c, m.dy ?? 0, dc), rot: s === "k-cracha" ? -2 : 2 };
    }),
  });
};

// a guia da multa (projeto 560 × 480); deitada = ângulo de rotateX (no chão ≈ 66°, de pé 0°)
// (no chão o texto não aparece: cairia na faixa da legenda; ele surge quando a guia levanta)
const GuiaMulta: React.FC<{ deitada: (tt: number) => number; pop?: number }> = ({ deitada, pop }) => {
  const NOW = useNow(), rx = deitada(NOW), k = pop === undefined ? 1 : pulo(NOW - pop), txt = clamp((52 - rx) / 22);
  return (
    <div style={{ position: "absolute", inset: 0, perspective: 1100, ...BALOO }}>
      <div style={{ position: "absolute", inset: 0, transform: `rotateX(${rx}deg) scale(${k})`, transformOrigin: "50% 50%",
        background: "#fff1ee", border: "9px solid #b3121b", borderRadius: 16, boxShadow: "0 16px 30px rgba(0,0,0,.45)", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 134, background: "#c81e1e", color: "#fff", display: "flex", alignItems: "center",
          justifyContent: "center", fontSize: 104, lineHeight: 1, paddingTop: 10, letterSpacing: 6 }}><span style={{ opacity: txt }}>MULTA:</span></div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 146, textAlign: "center", fontSize: 196, lineHeight: 1, color: "#9e0f17", letterSpacing: -4, opacity: txt }}>100%</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 360, textAlign: "center", fontSize: 86, lineHeight: 1, color: "#1c1a17", opacity: txt }}>DO IMPOSTO</div>
      </div>
    </div>
  );
};

// a porta (projeto 596 × 1008: o vão 528 × 940 e o batente de 34 em volta). Folha presa à direita; abre para dentro
// (a beirada da esquerda se afasta) e mostra, pela fresta da esquerda, a luz e a rua (a Janela, camada atrás).
const PV_W = 528, PV_H = 940, JB = 34, PD_W = PV_W + 2 * JB, PD_H = PV_H + 2 * JB;
const anguloFolha = (tt: number) => (tt < T_ABERTA ? 0 : tt < T_DV0 ? 30 * outC(lin(tt, T_ABERTA, T_ABERTA + 0.24)) + 1.5 * Math.sin((tt - T_ABERTA) * 7) * lin(tt, T_ABERTA + 0.2, T_ABERTA + 0.5)
  : 30 + 140 * Math.pow(lin(tt, T_DV0, T_DVF - 0.12), 1.3));
const luzDaFresta = (tt: number) => (tt < T_ABERTA ? 0 : clamp(lin(tt, T_ABERTA, T_ABERTA + 0.12)) * (0.92 + 0.08 * Math.sin(tt * 23)) * (1 - lin(tt, T_DV0 + 0.05, T_DVF - 0.06)));
const Porta: React.FC = () => {
  const NOW = useNow(), k = pulo(NOW - T_DOOR), th = anguloFolha(NOW), luz = luzDaFresta(NOW);
  const barra = (st: React.CSSProperties) => <div style={{ position: "absolute", background: "linear-gradient(90deg, #26313a, #4d5d69 45%, #33404a)", ...st }} />;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `scale(${k})`, transformOrigin: "50% 100%" }}>
      {barra({ left: 0, top: 0, width: JB, height: PD_H })}
      {barra({ right: 0, top: 0, width: JB, height: PD_H })}
      {barra({ left: 0, top: 0, width: PD_W, height: JB })}
      {barra({ left: 0, bottom: 0, width: PD_W, height: JB / 2 })}
      <div style={{ position: "absolute", left: JB, top: JB, width: PV_W, height: PV_H, overflow: "hidden", perspective: 1600, perspectiveOrigin: "50% 50%" }}>
        {luz > 0.01 ? <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse 60% 70% at 14% 55%, rgba(255,244,214,${0.96 * luz}), rgba(255,210,140,${0.7 * luz}) 45%, rgba(255,190,110,${0.35 * luz}) 100%)` }} /> : null}
        <div style={{ position: "absolute", inset: 0, transformOrigin: "100% 50%", transform: `rotateY(${-th}deg)`, background: "linear-gradient(90deg, #6d8077, #5c6e66 60%, #4e5f58)",
          border: "6px solid #2f3a35", boxSizing: "border-box", boxShadow: "inset 0 0 30px rgba(0,0,0,.35)" }}>
          <div style={{ position: "absolute", left: 60, right: 60, top: 70, height: 330, border: "8px solid #485951", borderRadius: 8, boxShadow: "inset 0 4px 10px rgba(0,0,0,.25)" }} />
          <div style={{ position: "absolute", left: 60, right: 60, top: 480, height: 380, border: "8px solid #485951", borderRadius: 8, boxShadow: "inset 0 4px 10px rgba(0,0,0,.25)" }} />
          <div style={{ position: "absolute", left: 30, top: 430, width: 22, height: 90, borderRadius: 10, background: "linear-gradient(90deg, #d9dde2, #8d949c)", border: "3px solid #3a3f45" }} />
          {NOW >= T_FISCAL - 0.01 ? <div style={{ position: "absolute", left: 0, right: 0, top: 70, height: 300 }}><CarimboFiscal /></div> : null}
        </div>
      </div>
    </div>
  );
};
// a luz que sai da fresta e se espalha no chão (px da pintura do guichê, caixa x 100–500, y 280–1240)
const LZ = { x: 100, y: 280, w: 400, h: 960 };
const LuzChao: React.FC = () => {
  const NOW = useNow(), luz = luzDaFresta(NOW);
  if (luz < 0.01) return null;
  const X = (x: number) => x - LZ.x, Y = (y: number) => y - LZ.y;
  return (
    <svg width={LZ.w} height={LZ.h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: luz }}>
      <defs>
        <linearGradient id="fis5chao" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="rgba(255,226,160,.85)" />
          <stop offset="1" stopColor="rgba(255,206,130,0)" />
        </linearGradient>
        <radialGradient id="fis5halo"><stop offset="0" stopColor="rgba(255,236,190,.55)" /><stop offset="1" stopColor="rgba(255,210,140,0)" /></radialGradient>
      </defs>
      <ellipse cx={X(222)} cy={Y(553)} rx={80} ry={260} fill="url(#fis5halo)" />
      <polygon points={`${X(170)},${Y(1000)} ${X(300)},${Y(1000)} ${X(490)},${Y(1235)} ${X(105)},${Y(1235)}`} fill="url(#fis5chao)" />
    </svg>
  );
};

// o carimbo «FISCAL SEM SALÁRIO» (projeto 460 × 250): cai, bate, treme 2 quadros
const CarimboFiscal: React.FC = () => {
  const NOW = useNow(), u = (NOW - T_FISCAL) / 0.12, k = 1 + 1.3 * (1 - outC(u));
  const tr = NOW > T_FISCAL + 0.12 && NOW < T_FISCAL + 0.12 + 2 / 30 ? 7 : 0;
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", ...BALOO }}>
      <div style={{ padding: "10px 18px 2px", border: "11px solid #c81e1e", borderRadius: 22, background: "rgba(255,250,244,.94)", color: "#c81e1e", textAlign: "center",
        transform: `translate(${tr}px, ${-tr / 2}px) rotate(-8deg) scale(${k})`, opacity: clamp(u * 3), boxShadow: "0 10px 24px rgba(0,0,0,.35)" }}>
        <div style={{ fontSize: 116, lineHeight: 0.95, letterSpacing: 4 }}>FISCAL</div>
        <div style={{ fontSize: 64, lineHeight: 1.05, whiteSpace: "nowrap" }}>SEM SALÁRIO</div>
      </div>
    </div>
  );
};

// o semáforo com o radar (projeto 140 × 1280; na pintura, 70 × 640 com o pé no chão): verde, amarelo em «aplicativo»,
// vermelho em «porque»; o radar acende em «furou»
const SM_DW = 140, SM_DH = 1280;
const Semaforo: React.FC = () => {
  const NOW = useNow(), cor = NOW < T_AMAR ? 2 : NOW < T_VERM ? 1 : 0, fl = NOW >= T_FUROU ? 1 - lin(NOW, T_FUROU, T_FUROU + 0.3) : 0;
  const LUZ = ["#ff2a1a", "#ffc21a", "#26e060"], APAG = ["#4a1612", "#4a3a10", "#123a1e"];
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div style={{ position: "absolute", left: 57, top: 330, width: 26, bottom: 0, background: "linear-gradient(90deg, #34383e, #6f7680, #34383e)", borderRadius: 6 }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: SM_DW, height: 340, background: "#1d2024", border: "7px solid #0c0d0f", borderRadius: 24, boxSizing: "border-box" }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ position: "absolute", left: 17, top: 14 + i * 104, width: 92, height: 92, borderRadius: "50%", background: cor === i ? LUZ[i] : APAG[i],
            boxShadow: cor === i ? `0 0 46px 16px ${LUZ[i]}` : "inset 0 6px 10px rgba(0,0,0,.6)" }} />
        ))}
      </div>
      <div style={{ position: "absolute", left: 70, top: 560, width: 70, height: 54, background: "#c9ccd1", border: "5px solid #3a3e44", borderRadius: 9, boxSizing: "border-box" }}>
        <div style={{ position: "absolute", left: 10, top: 9, width: 28, height: 28, borderRadius: "50%", background: fl > 0 ? "#fff" : "#20242a",
          boxShadow: fl > 0 ? `0 0 ${70 * fl}px ${36 * fl}px rgba(255,255,255,${fl})` : "none" }} />
      </div>
    </div>
  );
};

// a multa que sai do radar (projeto 300 × 220)
const MultaPapel: React.FC = () => (
  <div style={{ position: "absolute", inset: 0, ...BALOO, background: "#fbf8ef", border: "7px solid #1c1a17", borderRadius: 14, overflow: "hidden", boxShadow: "0 10px 20px rgba(0,0,0,.45)" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 108, background: "#c81e1e", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: 88, lineHeight: 1, paddingTop: 8, letterSpacing: 4 }}>MULTA</div>
    {[130, 160, 190].map((y, i) => <div key={i} style={{ position: "absolute", left: 30, right: i === 2 ? 120 : 30, top: y, height: 12, borderRadius: 6, background: "#b9b2a4" }} />)}
  </div>
);

// flash branco do radar (projeto 2400 × 2400, centrado no radar)
// (sem o impacto invertido do motor em «furou»: o carro e o sinal vermelho ficam à vista no flash)
const Flash: React.FC = () => {
  const NOW = useNow(), o = Math.pow(1 - lin(NOW, T_FUROU, T_FUROU + 0.16), 1.5);
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div style={{ position: "absolute", inset: 0, background: `rgba(255,255,255,${0.3 * o})` }} />
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 50% 50%, rgba(255,255,255,${o}), rgba(255,255,255,${0.75 * o}) 4%, rgba(255,255,255,${0.2 * o}) 11%, rgba(255,255,255,0) 17%)` }} />
    </div>
  );
};

// =====================================================================================================================
// sG · o guichê
// =====================================================================================================================
const D_P = 14.0;                             // gente no chão da fatia p3 (d = 14,19)
const K_G: P3 = [540, 1085, 430];             // K: a cabeça em x 540, o pé em y 1085, 430 px de altura
const F_G: P3 = [770, 1080, 440];
const PH_CARIMBA = 350;                       // f-carimba está curvado: a mesma pessoa tem menos altura de imagem
const kAnda: Anda = (tt) => {
  const u = lin(tt, T_K_IN, T_K_IN + 0.5), andando = u > 0 && u < 1;
  return { dx: -320 * (1 - outC(u)), dy: (andando ? -Math.abs(Math.sin((tt - T_K_IN) * 13)) * 9 : 0) - hop(tt, T_COBRAR, 12) - hop(tt, T_CONTR, 8) - hop(tt, T_VOCE, 10) - hop(tt, T_FISCAL, 6),
    rot: andando ? 2.5 * Math.sin((tt - T_K_IN) * 13) : 4 * Math.sin(Math.PI * lin(tt, T_COBRAR, T_COBRAR + 0.9)) };   // «se vai cobrar»: ela se inclina para ler o papel dele
};
const K_POSES: Pose[] = [["k-celular", T_K_IN, T_CONTR], ["k-paga", T_CONTR, T_VOCE], ["k-cracha", T_VOCE, undefined]];
const kG = K_POSES.map(([s, a, b]) => pessoa(REP, K_G, D_P, s, a, b, kAnda));
const crachaG = cracha(REP, K_G, D_P, K_POSES, kAnda, T_K_IN);

const fAnda: Anda = (tt) => {
  const u = lin(tt, T_ENTRA + 0.06, T_ENTRA + 0.56), andando = u > 0 && u < 1;
  const s = lin(tt, T_SAI_F, T_SAI_F + 0.55), saindo = s > 0 && s < 1;
  const aperta = tt < T_MULTA ? 0 : tt < T_BATE ? lin(tt, T_MULTA, T_BATE) : 1 - lin(tt, T_BATE, T_BATE + 0.2);
  return { dx: 320 * (1 - outC(u)) + 460 * s * s, dy: (andando || saindo ? -Math.abs(Math.sin(tt * 13)) * 9 : 0) - hop(tt, T_DISSE, 12),
    rot: andando || saindo ? 2.5 * Math.sin(tt * 13) : 3.2 * Math.sin(Math.PI * 4 * lin(tt, T_NAO, T_NAO + 0.8)),   // «não disse»: ele nega com o corpo
    s: 1 - 0.05 * aperta };
};
const F_POSES: [string, number, number, number][] = [
  ["f-linha", T_ENTRA + 0.06, T_MULTA, 440], ["f-carimba", T_MULTA, T_SERV, PH_CARIMBA], ["f-linha", T_SERV, T_REC, 440],
  ["f-le", T_REC, T_SAI_F, 440], ["f-linha", T_SAI_F, T_SAI_F + 0.6, 440],
];
const fG = F_POSES.map(([s, a, b, ph]) => pessoa(REP, F_G, D_P, s, a, b, fAnda, { ph }));

// a guia: no chão, debaixo do carimbo de F (em «multa»), e sobe para virar o papel (em «tamanho»)
const D_GU = D_P + 0.02, GU_W = 200;          // largura em px da pintura
const GUIA_P: V2 = naPessoa(REP, F_G, D_GU, "f-carimba", 0.47, 0.975, { ph: PH_CARIMBA });
const RX = 66;
const guiaChao: Layer = Hw(<GuiaMulta deitada={() => RX} pop={T_BATE} />, GUIA_P, D_GU, pw(REP, GU_W, D_GU), pw(REP, (GU_W * 480) / 560, D_GU), 560, 480,
  { from: T_BATE, to: T_GUIA + 0.01, sharp: false });

// o portal: a porta no fundo, atrás dos guichês 1 e 2, com o vão de 262 × 466 px da pintura (9:16); o pé fica escondido atrás
// do balcão (y 786: a beirada do balcão, na fatia p3 da frente, começa em 788 e não cruza o vão no fim do mergulho)
const D_PORTA = 18.95, PORTA = { x: 330, y: 553, h: 466 };
const D_JAN_P = D_PORTA + 0.005, PORTA_C: V2 = Wc(REP, PORTA.x, PORTA.y, D_PORTA), JANP_C: V2 = Wc(REP, PORTA.x, PORTA.y, D_JAN_P);
const PORTA_HP = PORTA.h * pxc(REP);          // altura do vão vista em z = 0 (px)
const porta: Layer = Hw(<Porta />, PORTA_C, D_PORTA - 0.01, pw(REP, (PORTA.h * PD_W) / PV_H, D_PORTA - 0.01), pw(REP, (PORTA.h * PD_H) / PV_H, D_PORTA - 0.01), PD_W, PD_H,
  { from: T_DOOR });
const luzChao: Layer = Hw(<LuzChao />, Wc(REP, LZ.x + LZ.w / 2, LZ.y + LZ.h / 2, 14.1), 14.1, pw(REP, LZ.w, 14.1), pw(REP, LZ.h, 14.1), LZ.w, LZ.h, { from: T_ABERTA, to: T_CUT });
// o carimbo do canal bate na folha da porta do guichê (Porta, acima): sai com ela quando a folha abre no mergulho
const CB_C: V2 = Wc(REP, PORTA.x, PORTA.y - 0.24 * PORTA.h, D_PORTA);

// ---------------------------------------------------------------------------------------------------------------------
// a rua do outro lado da porta: K (pé em x 660, y 1020), o semáforo (pé em x 440, y 1065) e a janela da casa verde com a
// cozinha. Desenhados em px da pintura dentro da Janela da porta e, no plano sR, como camadas (iguais no corte).
// ---------------------------------------------------------------------------------------------------------------------
const D_KR = 10.55, K_R: P3 = [560, 1020, 470];
const D_SEM = 10.5, SEM = { x: 440, y: 1065, w: 70, h: 640 };
const JAN = { px: 705, py: 452, ph: 220, a: 0.565 }, D_JAN = 30.6; // janela por código na fachada verde (x 643–767, y 342–562),
// na frente da fatia p1 (30,71: as bordas dela cobririam os cantos da janela; o mergulho pára antes dela, em z ≈ 25),
// por cima da janelinha pintada (691–733 × 404–470): grande, o mergulho final dá ≈ 5× de zoom em vez de 18×
const MOLDURA: React.FC = () => (
  <div style={{ position: "absolute", inset: 0 }}>
    <div style={{ position: "absolute", left: "-11%", right: "-11%", top: "-7%", bottom: "-7%", border: "14px solid #f1e6cf", borderRadius: 6,
      boxShadow: "0 6px 14px rgba(40,25,10,.45), inset 0 0 0 4px #b9a27a" }} />
    <div style={{ position: "absolute", left: "-18%", right: "-18%", bottom: "-12%", height: "6%", background: "#e7d8b8", borderRadius: 4, boxShadow: "0 5px 8px rgba(40,25,10,.4)" }} />
  </div>
);
const MOL_W = JAN.ph * JAN.a, MOL_H = JAN.ph;
// a faixa de pedestres por código, no asfalto (px da pintura, caixa x 400–760, y 1100–1536)
const FX = { x: 400, y: 1100, w: 360, h: 436 };
const Faixa: React.FC = () => {
  const lis = Array.from({ length: 9 }, (_, i) => { const a = Math.pow(i / 9, 1.25), b = Math.pow((i + 0.55) / 9, 1.25); return [a * FX.h, (b - a) * FX.h]; });
  return (
    <svg width={FX.w} height={FX.h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: 0.82 }}>
      <defs><clipPath id="fis5fx"><polygon points={`${130},0 ${215},0 ${300},${FX.h} ${40},${FX.h}`} /></clipPath></defs>
      <g clipPath="url(#fis5fx)">{lis.map(([y, h], i) => <rect key={i} x={0} y={y + 8} width={FX.w} height={h} fill="#efe9dc" />)}</g>
    </svg>
  );
};
const k0 = "k-celular", K0_W = K_R[2] * asp(k0), K0_X = K_R[0] - (hx(k0) - 0.5) * K0_W;  // centro da imagem de K no corte
const crW = CR_FR * K_R[2], crH = (crW * CR_DH) / CR_DW;
const K0_PEITO = { x: K_R[0] + (PEITO[k0][0] - hx(k0)) * K0_W, y: K_R[1] - K_R[2] + PEITO[k0][1] * K_R[2] };
const RuaDentro: React.FC = () => (
  <>
    <div style={{ position: "absolute", left: FX.x, top: FX.y, width: FX.w, height: FX.h }}><Faixa /></div>
    <div style={{ position: "absolute", left: JAN.px - MOL_W / 2, top: JAN.py - MOL_H / 2, width: MOL_W, height: MOL_H }}><Doc w={MOL_W} h={MOL_H} dw={300} dh={300 / JAN.a}><MOLDURA /></Doc></div>
    <div style={{ position: "absolute", left: JAN.px - (JAN.ph * JAN.a) / 2, top: JAN.py - JAN.ph / 2 }}>
      <Janela c={COZ} figs={[]} w={JAN.ph * JAN.a} h={JAN.ph} moldura="nenhuma" />
    </div>
    <div style={{ position: "absolute", left: SEM.x - SEM.w / 2, top: SEM.y - SEM.h, width: SEM.w, height: SEM.h }}>
      <Doc w={SEM.w} h={SEM.h} dw={SM_DW} dh={SM_DH}><Semaforo /></Doc>
    </div>
    <div style={{ position: "absolute", left: K0_X - K_R[2] * 0.21, top: K_R[1] - K_R[2] * 0.03, width: K_R[2] * 0.42, height: K_R[2] * 0.05,
      background: "radial-gradient(ellipse, rgba(20,10,5,.45), rgba(20,10,5,0) 70%)" }} />
    <Img src={staticFile(`${FRAME.dir}${k0}.png`)} maxRetries={10} style={{ position: "absolute", left: K0_X - K0_W / 2, top: K_R[1] - K_R[2], width: K0_W, height: K_R[2] }} />
    <div style={{ position: "absolute", left: K0_PEITO.x - crW / 2, top: K0_PEITO.y - crH / 2, width: crW, height: crH, transform: "rotate(2deg)" }}>
      <Doc w={crW} h={crH} dw={CR_DW} dh={CR_DH}><Cracha /></Doc>
    </div>
  </>
);
const janelaRua: Layer = janelaL(RUA, [], JANP_C[0], JANP_C[1], D_JAN_P, PORTA_HP, 9 / 16, { moldura: "nenhuma", dentro: <RuaDentro />, from: T_ABERTA - 0.02 });

// ---------------------------------------------------------------------------------------------------------------------
// câmera do guichê
// ---------------------------------------------------------------------------------------------------------------------
const F_CORPO = naPessoa(REP, F_G, D_P, "f-linha", 0.5, 0.55);
const C_F: C3 = cam(REP, F_CORPO, D_P, 2.4, 0.66, 0.56);                      // F carimba; o papel à esquerda
const C_F2: C3 = cam(REP, F_CORPO, D_P, 2.75, 0.64, 0.56);
const C_W: C3 = cam(REP, Wc(REP, 650, 880, D_P), D_P, 1.75, 0.5, 0.6);         // K e F inteiros, o papel no alto
const C_R: C3 = cam(REP, Wc(REP, 650, 880, D_P), D_P, 2.0, 0.5, 0.6);          // «A Receita»: o cartão no alto
const C_R2: C3 = cam(REP, Wc(REP, 600, 900, D_P), D_P, 2.3, 0.5, 0.6);
const C_D: C3 = cam(REP, PORTA_C, D_PORTA, 5.8, 0.5, 0.5);                    // a porta, de frente
const K_PEITO = naPessoa(REP, K_G, D_P, "k-cracha", PEITO["k-cracha"][0], PEITO["k-cracha"][1]);
const C_K: C3 = cam(REP, K_PEITO, D_P, 8.8, 0.5, 0.55);                       // K de perto: rosto e crachá
const C_K2: C3 = cam(REP, K_PEITO, D_P, 9.0, 0.5, 0.52);
const C_M: C3 = [...cabe(REP, [-120, -96], 2.1), 2.1] as C3;                  // a porta à esquerda (topo abaixo de 12%), K à direita
const camG0: Key[] = [
  K(A5, [0, 0], 0, 0),
  K(A5 + 0.3, [0, 3], 0.05, 0, "l"),                                // pousa (ninguém nos primeiros 0,3 s)
  kc(T_MULTA + 0.05, C_F, "o"),                                     // anda até F: o carimbo
  kc(T_SOBE - 0.05, C_F2, "l"),                                    // segura, chegando um pouco mais perto
  kc(T_SOBE + 0.5, C_W, "io"),                                      // «pra quem toma»: abre; o papel sobe, K entra
  kc(T_REC, C_W, "l", -4, -3, 0.1),
  kc(T_REC + 0.5, C_R, "io"),                                       // «A Receita»: chega um pouco
  kc(T_CONTR, C_R, "l", 6, -2, 0.1),
  kc(T_CONTR + 0.5, C_R2, "io"),                                    // «contrata»: anda para K
  kc(T_MAS, C_R2, "l", 3, 0, 0.05),
  K(T_MAS + 0.2, cabe(REP, [-300, 40], 5.75), 5.75, 0, "i"),        // «Mas a porta»: chicote para a porta (avança antes de
  kc(T_MAS + 0.4, C_D, "o"),                                        //   ir para a esquerda: a fatia do chão da frente não aparece)
  kc(T_VOCE - 0.02, C_D, "l", 0, -4, 0.25),
  kc(T_VOCE + 0.4, C_K, "io"),                                      // «Você»: chicote para K
  kc(T_SAL - 0.05, C_K, "l", 0, -3, 0.15),
  kc(T_SAL + 0.35, C_K2, "io"),                                     // «salário»: mais perto do crachá
  kc(T_MAS2, C_K2, "l", 0, -2, 0.05),
  kc(T_FISCAL - 0.04, C_M, "io"),                                   // «mas virou»: recua; a porta e K
  kc(T_DV0, C_M, "l", -6, -4, 0.2),
];
const LAST_G = camG0[camG0.length - 1];
const camG: Key[] = [...camG0, ...mergulhoJanela(T_DV0 + 0.005, T_DVF, [LAST_G[1], LAST_G[2]], LAST_G[3], JANP_C, D_JAN_P, PORTA_HP).slice(1)];
camG.push([T_CUT, ...camG[camG.length - 1].slice(1)] as Key);

// o que é preso à tela no guichê
const D_HUD = 12.0;
const CARD_M = { x: 395, y: 0.45 * 1920 };   // o papel da multa (curtida até 62,4: fica abaixo de 29%); em «imposto» sobe
const CARD_M2 = { x: 540, y: 0.24 * 1920 };
const guiaVoa = hud(camG, <GuiaMulta deitada={(tt) => RX * (1 - outC(lin(tt, T_GUIA, T_GUIA + 0.38)))} />, 560, 480, D_HUD, T_GUIA, T_REC + 0.35, (tt) => {
  const A = tela(camG, GUIA_P, D_GU, tt), kA = (pw(REP, GU_W, D_GU) * A.s) / 560;
  const u = outC(lin(tt, T_GUIA, T_GUIA + 0.38)), sai = lin(tt, T_REC, T_REC + 0.3), v = outC(lin(tt, T_SOBE, T_SOBE + 0.4));
  const cx = CARD_M.x + (CARD_M2.x - CARD_M.x) * v, cy = CARD_M.y + (CARD_M2.y - CARD_M.y) * v;
  return { sx: A.sx + (cx - A.sx) * u - 1000 * sai * sai, sy: A.sy + (cy - A.sy) * u - Math.sin(Math.PI * u) * 140, k: (kA + (0.82 - kA) * u) * (1 + 0.12 * v), rot: -3 * u + 1.5 * v - 30 * sai };
});
const Receita: React.FC = () => {
  const NOW = useNow(), sub = lin(NOW, T_COBRAR, T_COBRAR + 0.3), gri = outC(lin(NOW, T_CONTR, T_CONTR + 0.35));
  return (
    <Cartao t0={T_REC} t1={T_MAS} w={720} h={390} rot={-1.5}>
      <div style={{ fontSize: 58, lineHeight: 1.08 }}>A RECEITA NÃO DISSE</div>
      <div style={{ position: "relative", fontSize: 58, lineHeight: 1.08 }}>
        SE VAI COBRAR
        <svg width={400} height={20} style={{ position: "absolute", left: 0, right: 0, margin: "0 auto", bottom: -10, overflow: "visible" }}>
          <path d="M 10 10 C 120 2, 260 18, 390 6" fill="none" stroke="#e01b1b" strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - sub} />
        </svg>
      </div>
      <div style={{ fontSize: 58, lineHeight: 1.08 }}>DE QUEM CONTRATA</div>
      <div style={{ position: "relative", fontSize: 108, lineHeight: 1.0, color: "#b3121b", padding: "0 18px", marginTop: 4 }}>
        <div style={{ position: "absolute", left: 0, top: 14, height: 92, width: `${100 * gri}%`, background: "rgba(255,222,40,.92)", borderRadius: 8, transform: "skewX(-8deg)" }} />
        <span style={{ position: "relative" }}>EM CASA</span>
      </div>
    </Cartao>
  );
};
const cartaoRec = hud(camG, <Receita />, 720, 390, D_HUD, T_REC - 0.01, T_MAS + 0.3, () => ({ sx: 540, sy: 0.245 * 1920 }));

const BLUR_G = (tt: number) => sino(tt, T_MAS + 0.02, T_MAS + 0.2, T_MAS + 0.38, 42) + sino(tt, T_VOCE, T_VOCE + 0.2, T_VOCE + 0.4, 42);
const fundoG: Layer[] = [
  ...nitido(fatias(REP)).map((l) => ({ ...l, to: A5 + 0.35 })),
  ...fatias(REP).map((l) => ({ ...l, from: A5 + 0.1, mv: (tt: number) => ({ o: clamp(lin(tt, A5 + 0.12, A5 + 0.34)) }) })),
];
const focoG = (tt: number) => (tt < T_MULTA ? 40 - (40 - D_P) * lin(tt, A5 + 0.3, T_ENTRA + 0.7)
  : tt < T_MAS ? D_P
    : tt < T_VOCE ? D_P + (D_PORTA - D_P) * lin(tt, T_MAS, T_MAS + 0.38)
      : tt < T_DV0 ? D_PORTA - (D_PORTA - D_P) * lin(tt, T_VOCE, T_VOCE + 0.4)
        : D_P + (D_PORTA - D_P) * lin(tt, T_DV0, T_DV0 + 0.25));
const sG: Shot = {
  a: A5, b: T_CUT, fade: 0, cam: camG, hits: [T_ABERTA], tone: "url(#fis5g)", focus: focoG,
  atmos: { poeira: 10, seed: 605, de: A5 },
  layers: [filtroL("fis5g", camG, BLUR_G), ...fundoG, janelaRua, porta, luzChao, guiaChao, ...fG, ...kG, crachaG, guiaVoa, cartaoRec],
};

// =====================================================================================================================
// sR · a rua
// =====================================================================================================================
const KR_POSES: Pose[] = [["k-celular", T_CUT, T_MOT, false], ["k-aponta", T_MOT, T_FUROU, true], ["k-susto", T_FUROU, undefined, false]];
const krAnda: Anda = (tt) => ({ dy: -hop(tt, T_MOT, 8) - hop(tt, T_FUROU, 24) });
const kR = KR_POSES.map(([s, a, b, fl]) => pessoa(RUA, K_R, D_KR, s, a, b, krAnda, { flip: fl, vivo: T_CUT }));
const crachaR = cracha(RUA, K_R, D_KR, KR_POSES, krAnda, T_CUT);
const SEM_C: V2 = Wc(RUA, SEM.x, SEM.y - SEM.h / 2, D_SEM);
const semaforo: Layer = Hw(<Semaforo />, SEM_C, D_SEM, pw(RUA, SEM.w, D_SEM), pw(RUA, SEM.h, D_SEM), SM_DW, SM_DH, { from: T_CUT });
// o radar (no poste, x 0,79 y 0,457 do semáforo) e a mão de K (k-susto: a mão de cima à esquerda da imagem)
const RADAR: V2 = Wc(RUA, SEM.x - SEM.w / 2 + 0.79 * SEM.w, SEM.y - SEM.h + 0.457 * SEM.h, D_SEM);
const D_MAO = D_KR - 0.05, MAO: V2 = naPessoa(RUA, K_R, D_MAO, "k-susto", 0.12, 0.26);
const JAN_C: V2 = Wc(RUA, JAN.px, JAN.py, D_JAN), JAN_HP = JAN.ph * pxc(RUA);
const janelaCoz: Layer = janelaL(COZ, [], JAN_C[0], JAN_C[1], D_JAN, JAN_HP, JAN.a, { moldura: "nenhuma", from: T_CUT });
const D_MOL = D_JAN + 0.02;   // a moldura fica por fora do vidro (atrás dele, mais larga): no fim do mergulho sai do quadro
const moldura: Layer = Hw(<MOLDURA />, Wc(RUA, JAN.px, JAN.py, D_MOL), D_MOL, pw(RUA, MOL_W, D_MOL), pw(RUA, MOL_H, D_MOL), 300, 300 / JAN.a, { from: T_CUT });
const D_FX = 5.97, faixa: Layer = Hw(<Faixa />, Wc(RUA, FX.x + FX.w / 2, FX.y + FX.h / 2, D_FX), D_FX, pw(RUA, FX.w, D_FX), pw(RUA, FX.h, D_FX), FX.w, FX.h, { from: T_CUT });

// o carro de aplicativo: na rua (fatia p4, d = 6; ele em 5,9, na frente dela), rodas em y 1258, 270 px de altura
const D_CAR = 5.9, CAR_Y = 1262, CAR_PH = 200;
// centro do carro (px da pintura) por tempo: entra devagar, pára quase no sinal, e no vermelho atravessa a faixa (x 470–690)
// inteiro no quadro no instante do flash; depois arranca para a direita
const CAR_K: [number, number][] = [[T_CUT, -330], [T_PORQUE - 0.3, 250], [T_SEGURA0, 360], [T_FUROU, 470], [T_SEGURA1, 600], [T_SEGURA1 + 0.45, 1500]];
const carX = (tt: number) => {
  if (tt <= CAR_K[0][0]) return CAR_K[0][1];
  for (let i = 1; i < CAR_K.length; i++) if (tt < CAR_K[i][0]) {
    const [t0, x0] = CAR_K[i - 1], [t1, x1] = CAR_K[i], u = (tt - t0) / (t1 - t0);
    return x0 + (x1 - x0) * (i === 1 ? outC(u) : i === CAR_K.length - 1 ? u * u : u);
  }
  return CAR_K[CAR_K.length - 1][1];
};
const CAR0 = Wc(RUA, 0, CAR_Y, D_CAR), CAR_HW = pw(RUA, CAR_PH, D_CAR);
const carro: Layer = {
  src: "obj-carro-app.png", x: (CAR0[0] * F) / D_CAR, y: (CAR0[1] * F) / D_CAR, h: (CAR_HW * F) / D_CAR, d: D_CAR, base: true, life: 0, shadow: false, sharp: true,
  from: T_CUT, to: T_SEGURA1 + 0.5,
  mv: mvW(D_CAR, (tt) => ({ dx: pw(RUA, carX(tt), D_CAR), dy: -Math.abs(Math.sin(tt * 9)) * pw(RUA, 1.5, D_CAR), rot: tt > T_SEGURA1 && tt < T_SEGURA1 + 0.4 ? -1.6 : 0 })),
};

// câmera da rua
const C_S1: C3 = [...cabe(RUA, [-20, -20], 0.35), 0.35] as C3;  // o carro inteiro, o semáforo e K
const C_S2: C3 = cam(RUA, Wc(RUA, K_R[0], K_R[1] - 0.66 * K_R[2], D_KR), D_KR, 3.9, 0.52, 0.44);    // K com a multa na mão e a janela por cima
const camR0: Key[] = [
  K(T_CUT, [0, 0], 0, 0),
  kc(T_CUT + 0.75, C_S1, "o"),                                     // avança um pouco: o carro entra pela esquerda
  kc(T_SEGURA0, C_S1, "l", -4, 0, 0.04),
  kc(T_SEGURA1, C_S1, "l", -4, 0, 0.05),                           // segura 0,4 s no carro furando o vermelho (flash)
  kc(T_SEGURA1 + 0.3, C_S2, "io"),                                 // a multa pousou: chega em K e na janela
  kc(T_DV1, C_S2, "l", 3, -4, 0.06),
];
const LAST_R = camR0[camR0.length - 1];
const camR: Key[] = [...camR0, ...mergulhoJanela(T_DV1 + 0.005, T_FDV, [LAST_R[1], LAST_R[2]], LAST_R[3], JAN_C, D_JAN, JAN_HP).slice(1)];
camR.push([FIM5, ...camR[camR.length - 1].slice(1)] as Key);

// a multa: sai do radar e voa para a mão de K (presa à tela no voo), depois fica na mão (camada no mundo)
const MT_W = 130, MT_DW = 300, MT_DH = 220;
const multaVoa = hud(camR, <MultaPapel />, MT_DW, MT_DH, 8.0, T_VOA, T_PEGA + 0.01, (tt) => {
  const u = outC(lin(tt, T_VOA, T_PEGA)), A = tela(camR, RADAR, D_SEM, tt), B = tela(camR, MAO, D_MAO, tt);
  const kB = (pw(RUA, MT_W, D_MAO) * B.s) / MT_DW;
  return { sx: A.sx + (B.sx - A.sx) * u, sy: A.sy + (B.sy - A.sy) * u - Math.sin(Math.PI * u) * 150, k: kB * (0.35 + 0.65 * u), rot: -360 * (1 - u) - 10 };
});
const multaMao: Layer = Hw(<MultaPapel />, MAO, D_MAO, pw(RUA, MT_W, D_MAO), pw(RUA, (MT_W * MT_DH) / MT_DW, D_MAO), MT_DW, MT_DH, {
  from: T_PEGA, mv: mvW(D_MAO, (tt) => ({ dy: -pw(RUA, hop(tt, T_FUROU, 24), D_MAO), rot: -10 + 4 * Math.sin((tt - T_PEGA) * 18) * Math.exp(-(tt - T_PEGA) * 5) })),
});
const flash = hud(camR, <Flash />, 2400, 2400, 3.0, T_FUROU, T_FUROU + 0.17, (tt) => { const R = tela(camR, RADAR, D_SEM, tt); return { sx: R.sx, sy: R.sy }; });

const fundoR: Layer[] = nitido(fatias(RUA));
const sR: Shot = {
  a: T_CUT, b: FIM5, fade: 0, cam: camR, hits: [], focus: (tt) => (tt < T_DV1 ? D_KR : D_KR + (D_JAN - D_KR) * outC(lin(tt, T_DV1, FIM5 - 0.1))),
  atmos: { poeira: 12, seed: 77, de: T_CUT, raios: { x: 0.82, ang: 22, forca: 0.45 } },
  layers: [FONT, ...fundoR, moldura, janelaCoz, faixa, semaforo, ...kR, crachaR, carro, multaMao, multaVoa, flash],
};

export const SHOTS: Shot[] = [sG, sR];
export const SONDA = { carX, camG, camR, PORTA_C, JANP_C, PORTA_HP, K_G, F_G, K_R, GUIA_P, CB_C, RADAR, MAO, JAN_C, T_CUT, C_F, C_R, C_D, C_K, C_M, C_S1, C_S2 };
