import { t, fim, SEC } from "./pix-base";
// Capítulo 1 do «Pix no CPF» (Quem Paga?, em pé, 0 → ≈21,7 s na voz v5.3): do celular à briga e de volta ao celular.
// S1 · salão (0 → fim de «cento»): o celular enorme no balcão, «Pix recebido · R$ 150,00» já entrando no quadro 0; sobe
//      para a placa do salão («“Não existe tributação de PIX”») em «não ia taxar o Pix. E não vai»; o calendário vira
//      «JAN 2027» em «janeiro»; desce para a manicure com o celular em «o seu trabalho»; avança no aviso e o carimbo «10,5%?»
//      bate em «dez» (ela troca seco para o susto); chicote com borrão para a porta, e o batente verde cruza a lente.
// S2 · rua (→ «Os dois caíram no papo»), em dois planos colados (o limite de camadas): o batente sai da lente direto na
//      etiqueta da banca, que gira para «R$ ?.???» em «mudou»; recua para a banca e o entregador em «decide se você paga»;
//      a placa «IMPOSTO / É ROUBO» cai em «Imposto» e trava em «roubo»; os times chegam em «A novidade é o disfarce»; a avó grita (impacto em
//      «taxar»), chicote com borrão em «A outra», o rapaz do moletom grita (impacto em «fake»), todos congelam de boca
//      aberta e quem narra sobe pelo meio com a caneta no alto, apontando em «caíram».
// S4 · salão de novo (→ fim de «lei» + 0,11): chicote de volta pela porta até o celular do quadro 0; em «ler» o aviso cresce e
//      vira a tela inteira, que é a janela para «o Pix por dentro» (cen-dentro-do-pix, ninguém dentro); a câmera mergulha até
//      a largura da tela encher o quadro (a tela é mais estreita que 9:16), exatamente o 1º quadro do capítulo 2.
// Impactos: «dez», «roubo», «taxar», «fake» (nunca dois a menos de 2 s: 5,0 · 4,2 · 3,1 s entre eles).
import React from "react";
import { Img, staticFile } from "remotion";
import { FRAME, camAt, naTela } from "./motor";
import type { Key, Layer, Mv, Shot } from "./motor";
import { BG, F, K, clamp, outC, mergulho } from "./kit";
import { cena, fatias, Pf, H, useNow, lin, pt, Wc, pxc, DIM } from "./camadas";
import { ponto, Hz, Placa as Pendurada } from "./pix-pecas";
import type { Cena, V2 } from "./camadas";

// =====================================================================================================================
// tempos (todos da narração; só o fim do capítulo é fixo)
// =====================================================================================================================
// voz v5.3 (10/12): «O governo jurou que não ia taxar o Pix. E não vai. Em janeiro ele taxa o seu trabalho: dez e meio por
// cento.» · «Um número que mudou em outubro decide se você paga. Imposto é roubo, a gente já sabe. A novidade é o disfarce.»
// · «Metade grita: vão taxar o Pix! A outra repete o governo: é fake, …» · «Os dois caíram no papo. Eu fui ler a lei.»
const T_NAO = t("p1", "não"), T_TAXA = t("p1", "taxar"), T_VAIF = fim("p1", "vai"), T_TAXA2 = t("p1", "taxa"), T_SEU = t("p1", "seu");
const T_DEZ = t("p1", "dez"), T_JAN = t("p1", "janeiro"), T_TODO = SEC.p2.start;
const T_NUM = t("p2", "número"), T_MUDOU = t("p2", "mudou"), T_OUTF = fim("p2", "outubro"), T_DECIDE = t("p2", "decide");
const T_IMP2 = t("p2", "Imposto"), T_ROUBO = t("p2", "roubo"), T_QUASE = t("p2", "novidade"), T_AVISOU = t("p2", "disfarce");
const T_LADO = SEC.p3.start, T_VAO = t("p3", "vão"), T_TAXAR = t("p3", "taxar"), T_PIX1F = fim("p3", "Pix");
const T_DO = t("p3", "outra"), T_E = t("p3", "é"), T_FAKE = t("p3", "fake"), T_IMPOSTO = t("p3", "imposto"), T_FIM3 = SEC.p3.end;
const T_QUEM = SEC.p4.start, T_CERTO = t("p4", "caíram"), T_CERTOF = fim("p4", "papo"), T_LER = t("p4", "ler");
const FIM1 = SEC.p4.end + 0.11;
// cortes: o batente cobre o quadro no instante do corte (chicote para a rua e de volta); o limite S2a/S2b é invisível.
// A rua entra logo depois de «cento»: «Um número» abre o parágrafo 2 e a etiqueta precisa estar no quadro em «mudou»
const T_S12 = SEC.p1.end + 0.06, T_S2B = T_LADO - 0.05, T_S24 = T_CERTOF + 0.18;

// =====================================================================================================================
// cenários: inteiros enquanto as fatias não chegam (ds vazio); com fatias, ds = 4º número de cada faixa do <cen>-prof.json
// =====================================================================================================================
const SAL = cena("cen-salao", [], 1024, 1536);
const RUA = cena("cen-rua-bairro", [], 1024, 1536);
const PIXC = cena("cen-dentro-do-pix", [], 1024, 1536);
const fundo = (c: Cena): Layer[] => (c.ds.length ? fatias(c) : [BG(c.nome, 10, c.h, 0, c.W / c.H)]);
// profundidade da fatia do chão em que cada pessoa pisa (fatias.py ponto); sem fatias, tudo no plano da pintura
const PISO: Record<string, number> = {};
const piso = (c: Cena, px: number, py: number) => (c.ds.length ? PISO[`${c.nome}@${px},${py}`] ?? 10 : 10);
// coisa pendurada na pintura (placa, calendário, etiqueta): centro (px, py) e tamanho em px da pintura → [x, y, largura, altura] de mundo
const naPintura = (c: Cena, px: number, py: number, d: number, pw: number, ph: number): [number, number, number, number] => {
  const [x, y] = Wc(c, px, py, d);
  return [x, y, (pw * pxc(c) * d) / F, (ph * pxc(c) * d) / F];
};

// =====================================================================================================================
// peças que faltam no kit
// =====================================================================================================================
const BALOO = `@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`;
const W = () => 2 * FRAME.W2, HQ = () => 2 * FRAME.H2;

// fonte + filtro de borrão horizontal do chicote (o tom do plano aponta para ele: tone "url(#id)"); o desvio muda por quadro
const FonteFiltro: React.FC<{ id: string; borrao: (tt: number) => number }> = ({ id, borrao }) => {
  const NOW = useNow(), b = Math.max(0, borrao(NOW));
  return (
    <>
      <style>{BALOO}</style>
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
const filtroL = (id: string, keys: Key[], borrao: (tt: number) => number): Layer =>
  ({ html: <FonteFiltro id={id} borrao={borrao} />, w: 1, h: 1, x: 0, y: 0, d: 60, sharp: true, mv: segue(keys, 60) });
// sino do borrão: sobe de a até o pico em b e desce até c
const sino = (tt: number, a: number, b: number, c: number, pico: number) =>
  tt < a || tt > c ? 0 : tt < b ? pico * Math.sin((Math.PI / 2) * lin(tt, a, b)) : pico * Math.cos((Math.PI / 2) * lin(tt, b, c));

// camada presa na tela: centro (x, y) em px do quadro e altura h, qualquer que seja a câmera (o batente que cruza a lente)
const presa = (keys: Key[], L: Layer, path: (tt: number) => { x: number; y: number; h: number }): Layer => ({
  ...L, mv: (tt: number) => {
    const c = camAt(keys, tt), s = F / (L.d - c[3]), p = path(tt);
    const wx = (p.x - FRAME.W2) / s + c[1], wy = (p.y - FRAME.H2) / s + c[2];
    return { dx: (wx * F) / L.d - L.x, dy: (wy * F) / L.d - L.y, s: p.h / (((L.h * L.d) / F) * s) };
  } });

// quanto um retângulo da camada (frações da caixa) está dentro da faixa que se lê (10–80% da altura, bordas laterais):
// 1 com folga, 0 encostando. Texto que a câmera leva para a borda some antes de ser cortado.
type R4 = [number, number, number, number];
const visivel = (L: Layer, keys: Key[], tt: number, r: R4 = [0, 0, 1, 1], folga = 36) => {
  const p = naTela(L, tt, camAt(keys, tt));
  if (!p) return 0;
  const w = (L.w ?? L.h) * (p.h / L.h), x0 = p.sx - w / 2, y0 = L.base ? p.sy - p.h : p.sy - p.h / 2;
  const m = Math.min(x0 + r[0] * w - 12, W() - 12 - (x0 + r[2] * w), y0 + r[1] * p.h - 0.1 * HQ(), 0.8 * HQ() - (y0 + r[3] * p.h));
  return clamp(m / folga);
};
// a camada recebe a própria função de visibilidade (para o texto dentro dela)
const comVis = (keys: Key[], mk: (vis: (r: R4) => (tt: number) => number) => Layer): Layer => {
  let L: Layer | null = null;
  const vis = (r: R4) => (tt: number) => (L ? visivel(L, keys, tt, r) : 1);
  L = mk(vis);
  return L;
};
// texto inteiro que some perto da borda
const guarda = (L: Layer, keys: Key[]): Layer => {
  const base = { ...L }, mv0 = L.mv;
  return { ...L, mv: (tt: number) => { const m = mv0?.(tt) ?? {}; return { ...m, o: (m.o ?? 1) * visivel(base, keys, tt) }; } };
};

// ---------- o celular (obj-celular, tela lisa) com o aviso do Pix, o carimbo e, no fim, a janela para o Pix por dentro ----------
// tela medida no recorte: x 112–547 de 660, y 37–1014 de 1237
const CEL = { a: 660 / 1237, tx: 112 / 660, ty: 37 / 1237, tw: 436 / 660, th: 978 / 1237 };
const CARD = { x: 0.04, y: 0.055, w: 0.92, h: 0.24 }; // o aviso, em frações da tela
const CARIMBO = { x: 0.1, y: 0.42, w: 0.8, h: 0.3 }; // o carimbo, em frações da largura do celular (x, w, h) e da altura (y)
// carimbo que bate com um pulo menor que o do kit (o do kit começa 2,3× maior e, com o soco do impacto, saía do quadro)
const Carimbo: React.FC<{ txt: string; from: number; rot: number; w: number; h: number }> = ({ txt, from, rot, w, h }) => {
  const NOW = useNow(), k = 1 + 0.5 * (1 - outC((NOW - from) / 0.1)), fs = h * 0.55;
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: "Baloo", fontSize: fs, lineHeight: 1.05, color: "#c81e1e", border: `${fs * 0.1}px solid #c81e1e`, borderRadius: fs * 0.16,
        padding: `${fs * 0.04}px ${fs * 0.22}px 0`, transform: `rotate(${rot}deg) scale(${k})`, opacity: clamp((NOW - from) / 0.04), mixBlendMode: "multiply",
        whiteSpace: "nowrap", letterSpacing: fs * 0.03, background: "rgba(255,255,255,.25)" }}>{txt}</div>
    </div>
  );
};
type Vis = (tt: number) => number;
const Celular: React.FC<{ w: number; h: number; entra: number; carimbo: number; abre?: number; vCard: Vis; vCar: Vis }> =
  ({ w, h, entra, carimbo, abre, vCard, vCar }) => {
    const NOW = useNow();
    const sx = CEL.tx * w, sy = CEL.ty * h, sw = CEL.tw * w, sh = CEL.th * h, rr = sw * 0.12;
    const cw = CARD.w * sw, ch = CARD.h * sh, cx = CARD.x * sw, cy = CARD.y * sh, rc = ch * 0.16;
    // entra deslizando do alto da tela em 0,15 s, com um quique
    const pe = clamp((NOW - entra) / 0.15), desce = (1 - outC(pe)) * -ch * 1.15 + Math.sin(Math.PI * clamp((NOW - entra - 0.15) / 0.18)) * ch * 0.05;
    const pa = abre === undefined ? 0 : (() => { const p = clamp((NOW - abre) / 0.34); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; })();
    const face = 1 - (abre === undefined ? 0 : lin(NOW, abre, abre + 0.2));
    const brilho = 0.5 + 0.5 * Math.sin(NOW * 7);
    // o valor ocupa a largura do aviso: «R$» menor, como nos apps de banco (Baloo ≈ 0,5 em por algarismo)
    const fsV = Math.min(ch * 0.52, (cw * 0.9) / 3.8), fsL = Math.min(fsV * 0.42, (cw * 0.8) / (13 * 0.5));
    // a janela: a pintura na escala em que o capítulo 2 a mostra (2400 de altura) quando a tela tiver a largura do quadro
    const pw = (sw * 1600) / 1080, ph = (sw * 2400) / 1080;
    const clip = `inset(${cy * (1 - pa)}px ${(sw - cx - cw) * (1 - pa)}px ${(sh - cy - ch) * (1 - pa)}px ${cx * (1 - pa)}px round ${rc + (rr - rc) * pa}px)`;
    return (
      <div style={{ width: w, height: h, position: "relative" }}>
        <Img src={staticFile(`${FRAME.dir}obj-celular.png`)} style={{ position: "absolute", left: 0, top: 0, width: w, height: h }} maxRetries={10} />
        <div style={{ position: "absolute", left: sx, top: sy, width: sw, height: sh, borderRadius: rr, overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(160deg, rgba(255,255,255,.35), rgba(255,255,255,0) 40%, rgba(0,90,80,.12))" }} />
          {abre !== undefined && NOW >= abre - 0.02 ? (
            <div style={{ position: "absolute", inset: 0, clipPath: clip }}>
              <Img src={staticFile(`${FRAME.dir}${PIXC.nome}.jpg`)} style={{ position: "absolute", left: 0, top: 0, width: sw, height: sh, objectFit: "cover" }} maxRetries={10} />
              <Img src={staticFile(`${FRAME.dir}${PIXC.nome}.jpg`)} style={{ position: "absolute", left: (sw - pw) / 2, top: (sh - ph) / 2, width: pw, height: ph }} maxRetries={10} />
            </div>
          ) : null}
          {face > 0.01 && NOW >= entra ? (
            <div style={{ position: "absolute", left: cx, top: cy + desce, width: cw, height: ch, borderRadius: rc, background: "rgba(255,255,255,.97)",
              boxShadow: `0 ${ch * 0.05}px ${ch * 0.14}px rgba(0,40,30,.35)`, opacity: face * vCard(NOW), display: "flex", flexDirection: "column",
              justifyContent: "center", padding: `0 ${cw * 0.05}px`, boxSizing: "border-box", fontFamily: "Baloo" }}>
              <div style={{ display: "flex", alignItems: "center", gap: fsL * 0.4, fontSize: fsL, lineHeight: 1.05, color: "#2b3a36" }}>
                <div style={{ width: fsL * 0.8, height: fsL * 0.8, background: "#2fb5a2", transform: "rotate(45deg)", borderRadius: fsL * 0.14, flex: "none" }} />
                <span>Pix recebido</span>
              </div>
              <div style={{ fontSize: fsV, lineHeight: 1.0, color: "#0d8a5f", whiteSpace: "nowrap", marginTop: ch * 0.03,
                textShadow: `0 0 ${fsV * 0.25 * brilho}px rgba(40,220,150,.55)` }}><span style={{ fontSize: fsV * 0.6 }}>R$ </span>150,00</div>
            </div>
          ) : null}
        </div>
        {face > 0.01 && NOW >= carimbo ? (
          <div style={{ position: "absolute", left: CARIMBO.x * w, top: CARIMBO.y * h, opacity: face * vCar(NOW) }}>
            <Carimbo txt="10,5%?" from={carimbo} rot={-10} w={CARIMBO.w * w} h={CARIMBO.h * w} />
          </div>
        ) : null}
      </div>
    );
  };
const R_CARD: R4 = [CEL.tx + CARD.x * CEL.tw, CEL.ty + CARD.y * CEL.th, CEL.tx + (CARD.x + CARD.w) * CEL.tw, CEL.ty + (CARD.y + CARD.h) * CEL.th];

// balcão da frente, onde o celular está em pé (tampo de madeira, frente de ripas verdes como o balcão pintado no salão)
const Balcao: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", left: 0, top: h * 0.08, width: w, height: h * 0.92,
      background: "repeating-linear-gradient(90deg, #2c5a3a 0 44px, #1f4029 44px 50px, #3a6d48 50px 58px)" }} />
    <div style={{ position: "absolute", left: 0, top: h * 0.08, width: w, height: h * 0.92, background: "linear-gradient(rgba(0,0,0,.45), rgba(0,0,0,.05) 25%, rgba(0,0,0,.35))" }} />
    <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h * 0.09, borderRadius: 14, boxShadow: "0 10px 18px rgba(0,0,0,.45)",
      background: "linear-gradient(#f0bd85, #c98a4b 45%, #9a6230)" }} />
  </div>
);

// a placa do salão (pintada em branco na parede) ganha a frase do governo, escrita da esquerda para a direita
const Citacao: React.FC<{ w: number; h: number; de: number }> = ({ w, h, de }) => {
  const NOW = useNow(), p = clamp((NOW - de) / 0.4);
  const fs = Math.min(h * 0.34, (w * 0.96) / (18 * 0.5));
  return (
    <div style={{ width: w, height: h, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "Baloo",
      color: "#5a2410", clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`, textAlign: "center" }}>
      <div style={{ fontSize: fs, lineHeight: 1.0, whiteSpace: "nowrap" }}>“Não existe</div>
      <div style={{ fontSize: fs, lineHeight: 1.0, whiteSpace: "nowrap" }}>tributação de PIX”</div>
      <div style={{ fontSize: fs * 0.56, lineHeight: 1.3, whiteSpace: "nowrap", color: "#7a4a2a" }}>Receita Federal, 14/01/2026</div>
    </div>
  );
};

// calendário de parede: em «janeiro» a folha vira para cima e a de baixo mostra «JAN 2027» na faixa do cabeçalho
const FAIXA = { x: 0.035, y: 0.235, w: 0.93, h: 0.15 }; // faixa azul medida no recorte
const R_FAIXA: R4 = [FAIXA.x, FAIXA.y, FAIXA.x + FAIXA.w, FAIXA.y + FAIXA.h];
const Calendario: React.FC<{ w: number; h: number; vira: number; vis: Vis }> = ({ w, h, vira, vis }) => {
  const NOW = useNow(), p = clamp((NOW - vira) / 0.24), img = staticFile(`${FRAME.dir}obj-calendario.png`);
  const fs = Math.min(FAIXA.h * h * 0.82, (FAIXA.w * w * 0.9) / (8 * 0.58));
  const topo = 0.215 * h, q = clamp((NOW - vira) / 0.5);
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `rotate(${Math.sin(q * Math.PI * 3) * (1 - q) * 4}deg)`, transformOrigin: "50% 3%" }}>
      <Img src={img} style={{ position: "absolute", left: 0, top: 0, width: w, height: h }} maxRetries={10} />
      {NOW >= vira ? (
        <div style={{ position: "absolute", left: FAIXA.x * w, top: FAIXA.y * h, width: FAIXA.w * w, height: FAIXA.h * h, display: "flex", alignItems: "center",
          justifyContent: "center", fontFamily: "Baloo", fontSize: fs, lineHeight: 1, color: "#fff", whiteSpace: "nowrap", opacity: vis(NOW),
          WebkitTextStroke: `${fs * 0.1}px #1f3b44`, paintOrder: "stroke fill", transform: `scale(${0.7 + 0.3 * outC((NOW - vira - 0.1) / 0.15)})` }}>JAN 2027</div>
      ) : null}
      {p < 1 ? (
        <div style={{ position: "absolute", left: 0, top: topo, width: w, height: h - topo, transformOrigin: "50% 0%", backfaceVisibility: "hidden",
          transform: `perspective(${w * 2.5}px) rotateX(${p * 175}deg)`, backgroundImage: `url(${img})`, backgroundSize: `${w}px ${h}px`,
          backgroundPosition: `0px ${-topo}px`, filter: `brightness(${1 - 0.35 * Math.sin(p * Math.PI)})` }} />
      ) : null}
    </div>
  );
};

// etiqueta de preço espetada nas frutas: gira como placa de posto, de um número borrado para «R$ ?.???»
const Etiqueta: React.FC<{ w: number; h: number; gira: number; vis: Vis }> = ({ w, h, gira, vis }) => {
  const NOW = useNow(), p = clamp((NOW - gira) / 0.6), ang = 540 * outC(p), bh = h * 0.62;
  const fs = Math.min(bh * 0.6, (w * 0.86) / (8 * 0.56));
  const lado = (txt: string, borra: boolean, rot: number) => (
    <div style={{ position: "absolute", left: 0, top: 0, width: w, height: bh, background: "#fff6dc", border: `${bh * 0.07}px solid #2b1a0e`, boxSizing: "border-box",
      borderRadius: bh * 0.1, display: "flex", alignItems: "center", justifyContent: "center", backfaceVisibility: "hidden", transform: `rotateY(${rot}deg)`,
      boxShadow: "0 6px 14px rgba(0,0,0,.4)" }}>
      <div style={{ fontFamily: "Baloo", fontSize: fs, lineHeight: 1, color: "#c81e1e", whiteSpace: "nowrap", filter: borra ? `blur(${fs * 0.16}px)` : undefined,
        opacity: borra ? 1 : vis(NOW) }}>{txt}</div>
    </div>
  );
  return (
    <div style={{ width: w, height: h, position: "relative", perspective: w * 3 }}>
      <div style={{ position: "absolute", left: w * 0.47, top: bh * 0.9, width: w * 0.06, height: h - bh * 0.9, background: "linear-gradient(90deg, #6b4423, #a8743f, #6b4423)" }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: bh, transformStyle: "preserve-3d" }}>
        {lado("R$ 8.888", true, ang)}
        {lado("R$ ?.???", false, ang + 180)}
      </div>
    </div>
  );
};

// placa de protesto (obj-placa, tábua lisa): o texto é por código, nas cores de cada time
const TABUA = { x: 0.07, y: 0.075, w: 0.86, h: 0.34 }; // área útil da tábua no recorte
const R_TABUA: R4 = [TABUA.x, TABUA.y, TABUA.x + TABUA.w, TABUA.y + TABUA.h];
const Placa: React.FC<{ w: number; h: number; linhas: string[]; cor: string; vis: Vis }> = ({ w, h, linhas, cor, vis }) => {
  const NOW = useNow(), n = Math.max(...linhas.map((l) => l.length));
  const fs = Math.min((TABUA.h * h) / (linhas.length * 1.02), (TABUA.w * w) / (n * 0.6));
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <Img src={staticFile(`${FRAME.dir}obj-placa.png`)} style={{ position: "absolute", left: 0, top: 0, width: w, height: h }} maxRetries={10} />
      <div style={{ position: "absolute", left: TABUA.x * w, top: TABUA.y * h, width: TABUA.w * w, height: TABUA.h * h, display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", fontFamily: "Baloo", fontSize: fs, lineHeight: 1.0, color: cor, opacity: vis(NOW), transform: "rotate(-2deg)" }}>
        {linhas.map((l) => <div key={l} style={{ whiteSpace: "nowrap" }}>{l}</div>)}
      </div>
    </div>
  );
};

// batente verde da porta do salão que cruza a lente no chicote (cobre o quadro no corte)
const Batente: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative",
    background: "linear-gradient(90deg, #0b1d12 0%, #1d4630 9%, #2f6a46 22%, #4d8f61 30%, #2c6142 40%, #23503a 68%, #163522 88%, #08160d 100%)" }}>
    <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(90deg, rgba(0,0,0,0) 0 37px, rgba(0,0,0,.14) 37px 41px)" }} />
  </div>
);
const BAT_W = 1400, BAT_H = 2600;
// o batente atravessa o quadro entre a e b (dir = -1: da direita para a esquerda) e está no centro no meio do caminho
// d: entre a câmera (z + 0,25) e tudo o que está no quadro
const batente = (keys: Key[], a: number, b: number, dir: 1 | -1, d = 2.2): Layer => {
  const base: Layer = { html: <Batente w={BAT_W} h={BAT_H} />, w: BAT_W, h: BAT_H, x: 0, y: 0, d, sharp: true, from: a, to: b };
  const ini = W() / 2 - dir * (W() / 2 + BAT_W / 2 + 40), fimx = W() / 2 + dir * (W() / 2 + BAT_W / 2 + 40);
  return presa(keys, base, (tt) => ({ x: ini + (fimx - ini) * lin(tt, a, b), y: HQ() / 2, h: BAT_H }));
};

// ---------- gente: movimento próprio (respiração que pode congelar, entrar andando, subir de baixo, tremer gritando) ----------
type Mov = { entra?: [number, number, number]; sobe?: [number, number, number]; grita?: [number, number][]; para?: number; k?: number };
const mexe = (o: Mov) => (tt: number): Mv => {
  const k = o.k ?? 0, vivo = o.para === undefined || tt < o.para;
  let dx = 0, dy = 0, rot = vivo ? 1.1 * Math.sin(tt * 2.6 + k) : 0;
  const s = vivo ? 1 + 0.012 * Math.sin(tt * 5.2 + k) : 1;
  if (o.entra) {
    const [a, b, d0] = o.entra, p = lin(tt, a, b);
    dx += d0 * (1 - outC(p));
    if (p > 0 && p < 1) { dy -= Math.abs(Math.sin(tt * 12 + k)) * 16; rot += 3 * Math.sin(tt * 12 + k); }
  }
  if (o.sobe) { const [a, b, d0] = o.sobe; dy += d0 * (1 - outC(lin(tt, a, b))); }
  for (const [a, b] of o.grita ?? []) if (vivo && tt >= a && tt < b) {
    dx += Math.sin(tt * 61.7 + k) * 5 + Math.sin(tt * 23.3) * 3; dy += Math.sin(tt * 47.1 + k) * 4; rot += 1.6 * Math.sin(tt * 31 + k);
  }
  return { dx, dy, rot, s };
};
const gente = (c: Cena, src: string, px: number, py: number, ph: number, o: Mov, extra: Partial<Layer> = {}, dd = 0) =>
  Pf(c, src, px, py, piso(c, px, py) + dd, ph, { life: 0, mv: mexe(o), ...extra });
// rosto de quem está em gente(c, src, px, py, ph) (mundo). A cabeça medida do c-grita (0,861 × 0,091) caiu na mão com o
// celular erguido; o rosto dele está em 0,485 × 0,18 (medido na folha)
const ROSTO: Record<string, V2> = { "c-grita": [0.485, 0.18] };
const rosto = (c: Cena, src: string, px: number, py: number, ph: number, flip = false): V2 => {
  const d = piso(c, px, py), [x, yF] = Wc(c, px, py, d), [fx, fy] = ROSTO[src] ?? DIM[src].head ?? [0.5, 0.2];
  return pt(src, x, fx, fy, (ph * pxc(c) * d) / F, yF, flip);
};

// =====================================================================================================================
// S1 · salão (0 → T_S12)
// =====================================================================================================================
// celular em pé no balcão da frente (d = 4): centro (-90, -66) de mundo, 420 de altura; tela entre 12% e 60% do quadro em z ≈ 0,3
const PD = 4, PX = -90, PY = -66, PHW = 420, PWW = PHW * CEL.a;
const TELA_C: V2 = [PX + (CEL.tx + CEL.tw / 2 - 0.5) * PWW, PY + (CEL.ty + CEL.th / 2 - 0.5) * PHW]; // centro da tela (mundo)
const BAL_Y = PY + PHW / 2 - 17; // tampo do balcão (mundo, d = 4): a base do suporte assenta no meio do tampo
// manicure atrás, de pé entre o balcão pintado e as cadeiras (pintura 690 × 1060, 560 px de altura)
const MAN: [number, number, number] = [690, 1060, 560];
const manicure = (src: string, swap: [number, string][] = []) => gente(SAL, src, MAN[0], MAN[1], MAN[2], { k: 0.7 }, { swap, shadow: false });
// placa pintada acima do balcão (área clara 425–640 × 160–262 da pintura) e calendário na parede da direita
const CIT = naPintura(SAL, 532, 211, 9.98, 215, 102);
const CAL = naPintura(SAL, 800, 340, 9.95, 320 * (845 / 1187), 320);
const balcao = () => H((w, h) => <Balcao w={w} h={h} />, PX + 260, BAL_Y + 160, PD, 1000, 320);
const celular = (keys: Key[], abre?: number) => comVis(keys, (vis) => H((w, h) => <Celular w={w} h={h} entra={-0.1} carimbo={T_DEZ} abre={abre}
  vCard={vis(R_CARD)} vCar={vis([CARIMBO.x, CARIMBO.y, CARIMBO.x + CARIMBO.w, CARIMBO.y + (CARIMBO.h * CEL.a)])} />, PX, PY, PD, PWW, PHW));
const calendario = (keys: Key[]) => comVis(keys, (vis) => H((w, h) => <Calendario w={w} h={h} vira={T_JAN} vis={vis(R_FAIXA)} />, CAL[0], CAL[1], 9.95, CAL[2], CAL[3]));

const camS1: Key[] = [
  K(-0.15, [-60, 10], 0.05, -4), K(0.95, [-75, -55], 0.85, 0, "o"),
  K(T_NAO + 0.6, [44, -560], 3.4, 1, "io"), K(T_VAIF + 0.15, [60, -575], 3.95, -0.5, "l"),         // sobe para a placa
  K(T_JAN + 0.1, [262, -380], 1.6, 0, "io"), K(T_TAXA2, [266, -390], 1.75, -0.5, "l"),          // o calendário vira em «janeiro»
  K(T_SEU + 0.3, [10, 20], 0.15, -1.5, "io"),                                                  // desce: manicure e celular
  K(T_DEZ - 0.05, [-80, -92], 1.45, 0.5, "io"), K(T_DEZ + 0.5, [-76, -94], 1.55, 0, "l"),     // avança no aviso: carimbo
  K(T_DEZ + 0.85, [0, -40], 0.7, 1.5, "o"), K(T_S12 - 0.3, [20, -60], 0.8, 0, "l"),            // o susto dela com o celular
  K(T_S12 + 0.02, [340, -360], 2.3, 6, "i"),                                                   // chicote para a porta
];
const s1: Shot = { a: 0, b: T_S12, hits: [T_DEZ], tone: "url(#chS1)", cam: camS1,
  focus: (tt) => (tt < T_NAO ? 7.5 : tt < T_NAO + 0.5 ? 7.5 + 2.5 * lin(tt, T_NAO, T_NAO + 0.5) : tt < T_SEU ? 10 : 7.5),
  atmos: { poeira: 22, seed: 3, raios: { x: 0.88, ang: 22, forca: 0.45 } },
  layers: [filtroL("chS1", camS1, (tt) => sino(tt, T_S12 - 0.3, T_S12, T_S12 + 1, 48)),
    ...fundo(SAL),
    guarda(H((w, h) => <Citacao w={w} h={h} de={T_TAXA} />, CIT[0], CIT[1], 9.98, CIT[2], CIT[3], { from: T_TAXA }), camS1),
    calendario(camS1),
    manicure("g-comemora", [[T_DEZ, "g-susto.png"]]),
    balcao(), celular(camS1),
    batente(camS1, T_S12 - 0.14, T_S12 + 0.14, -1, 3.0)] };

// =====================================================================================================================
// S2 · rua (T_S12 → T_S24): a banca, os dois times, a briga, quem narra
// =====================================================================================================================
// quem está onde (pintura: pé x, pé y, altura em px da pintura)
type P3 = [number, number, number];
const AVO: P3 = [330, 1165, 440], TIO: P3 = [440, 1010, 380], MOL: P3 = [712, 1165, 470], ENT: P3 = [606, 1000, 390], NAR: P3 = [512, 1290, 560];
const ETQ_D = 10, ETQ = naPintura(RUA, 432, 668, ETQ_D, 160, 160 / 2.3 / 0.62); // etiqueta espetada nas frutas (atrás de todos)
const fAvo = rosto(RUA, "d-grita", ...AVO), fMol = rosto(RUA, "c-grita", ...MOL);
const pMol = Wc(RUA, MOL[0], MOL[1], piso(RUA, MOL[0], MOL[1]));
const ENTRA_A: P3 = [T_QUASE - 0.25, T_QUASE + 0.75, -1100], ENTRA_B: P3 = [T_QUASE - 0.15, T_QUASE + 0.85, 1100];
const GRITA_A: [number, number][] = [[T_LADO, T_PIX1F + 0.25]], GRITA_B: [number, number][] = [[T_E - 0.1, T_FIM3]];
// placas acima de cada time, atrás de todos (a haste some atrás dos corpos); a tábua (0,03–0,46 da altura do recorte) fica
// inteira acima da cabeça mais alta do time, para nenhuma cabeça tapar o texto
const PLW = 380, PLH = PLW / (715 / 949);
const placa = (keys: Key[], linhas: string[], cor: string, x: number, baseTabua: number, entra: P3, grita: [number, number][], k: number, d: number) =>
  comVis(keys, (vis) => H((w, h) => <Placa w={w} h={h} linhas={linhas} cor={cor} vis={vis(R_TABUA)} />,
    x, baseTabua - 0.46 * PLH + PLH / 2, d, PLW, PLH, {
      mv: (tt) => {
        const m = mexe({ entra, k })(tt);
        let dy = (m.dy ?? 0) * 0.6;
        for (const [a, b] of grita) if (tt >= a && tt < b) dy += -26 * Math.abs(Math.sin((tt - a) * 9));
        return { dx: m.dx ?? 0, dy, rot: 2.5 * Math.sin(tt * 3.1 + k) };
      } }));
const xMundo = (p: P3) => Wc(RUA, p[0], p[1], 10)[0], topo = (p: P3) => Wc(RUA, p[0], p[1] - p[2], 10)[1];
// ordem de trás para a frente: placas, quem está atrás (tio, entregador), quem está na frente (avó, moletom); sem fatias
// tudo fica no plano da pintura (d = 10, a pintura vem antes na lista) com diferenças mínimas só para a ordem
const ruaGente = (keys: Key[]): Layer[] => [
  placa(keys, ["VÃO TAXAR", "O PIX!"], "#c0161b", (xMundo(AVO) + xMundo(TIO)) / 2 - 10, topo(TIO) - 28, ENTRA_A, [[T_VAO, T_PIX1F + 0.2]], 0.4,
    piso(RUA, TIO[0], TIO[1]) + (RUA.ds.length ? 0.05 : 0)),
  placa(keys, ["É FAKE!"], "#13306e", (xMundo(MOL) + xMundo(ENT)) / 2 + 10, topo(ENT) - 28, ENTRA_B, [[T_E, T_FIM3]], 1.7,
    piso(RUA, ENT[0], ENT[1]) + (RUA.ds.length ? 0.05 : 0)),
  gente(RUA, "b-grita", ...TIO, { entra: ENTRA_A, grita: GRITA_A, para: T_FIM3, k: 1.3 }, {}, -0.01),
  gente(RUA, "e-conta", ...ENT, { grita: GRITA_B, para: T_FIM3, k: 2.1 }, { flip: true, swap: [[T_AVISOU, "e-grita.png"]] }, -0.01),
  gente(RUA, "d-grita", ...AVO, { entra: ENTRA_A, grita: GRITA_A, para: T_FIM3, k: 0.2 }, {}, -0.02),
  gente(RUA, "c-grita", ...MOL, { entra: ENTRA_B, grita: GRITA_B, para: T_FIM3, k: 0.9 }, {}, -0.02),
];
// a etiqueta some enquanto o tio passa na frente dela (na briga ela só disputaria a atenção com as placas)
const etiqueta = (keys: Key[]) => comVis(keys, (vis) => H((w, h) => <Etiqueta w={w} h={h} gira={T_MUDOU} vis={vis([0.06, 0.06, 0.94, 0.56])} />, ETQ[0], ETQ[1], ETQ_D, ETQ[2], ETQ[3],
  { to: T_QUASE + 0.4, mv: (tt) => ({ o: 1 - lin(tt, T_QUASE + 0.05, T_QUASE + 0.35) }) }));

// «Imposto é roubo»: a placa cai na frente da rua, com a câmera parada na banca e no entregador
const C_RUA: [number, number, number] = [66, 42, 1.8], D_ROUBO = 3.3; // na frente de todos (o entregador pisa antes de d 6)
const camS2a: Key[] = [
  K(T_S12 - 0.05, [-300, 60], 1.3, -5), K(T_S12 + 0.5, [ETQ[0] + 100, ETQ[1] + 20], 4.0, -1, "o"),            // chicote direto na etiqueta
  K(T_OUTF + 0.1, [ETQ[0] + 108, ETQ[1] + 24], 4.3, 0.5, "l"),                                                  // ela gira em «mudou»
  K(T_DECIDE + 0.45, [70, 40], 1.7, 0.8, "io"), K(T_ROUBO - 0.05, [C_RUA[0], C_RUA[1]], C_RUA[2], 0, "l"),        // a banca e o entregador
  K(T_ROUBO + 0.25, [70, 30], 2.0, -1.5, "o"), K(T_QUASE, [72, 28], 2.05, 0, "l"),                              // a placa
  K(T_QUASE + 0.45, [-10, 150], 0.35, 0, "o"), K(T_S2B, [-60, 130], 0.55, -0.5, "l"),                            // os times chegam
];
// a placa cai do alto em «Imposto», balança e trava em «roubo» (impacto); sobe de volta quando os times chegam
const ROUBO = Hz(<Pendurada sub="IMPOSTO" txt="É ROUBO" t0={T_IMP2 - 0.05} sai={T_QUASE} fs={120} />, ponto(C_RUA, D_ROUBO, 0.5, 0.2), D_ROUBO, 420, 300, C_RUA[2],
  { from: T_IMP2 - 0.05, to: T_QUASE + 0.35 });
const camS2b: Key[] = [
  K(T_S2B, [-60, 130], 0.55, -0.5), K(T_LADO + 0.5, [-190, 150], 1.6, -1, "o"),                                  // «De um lado»
  K(T_VAO + 0.12, [fAvo[0] + 10, fAvo[1] - 65], 3.2, 0, "o"), K(T_DO - 0.06, [fAvo[0] + 15, fAvo[1] - 75], 3.35, 1, "l"),   // a avó
  K(T_DO + 0.22, [pMol[0] - 120, 110], 2.4, 3, "io"), K(T_DO + 0.42, [pMol[0] - 90, 95], 2.0, 0, "o"),          // chicote: «A outra»
  K(T_E - 0.15, [pMol[0] - 86, 92], 2.1, 0, "l"),                                                                // «repete o governo»: segura
  K(T_FAKE + 0.2, [fMol[0] - 16, fMol[1] - 28], 3.2, 0, "o"), K(T_IMPOSTO, [fMol[0] - 10, fMol[1] - 36], 3.35, -1, "l"),     // o moletom
  K(T_FIM3 - 0.2, [pMol[0] - 60, 60], 2.6, 0, "io"),
  K(T_QUEM + 0.12, [0, 170], 0.3, 0, "o"), K(T_CERTOF, [0, 160], 0.45, 0, "l"),                                  // «Quem tá certo?»
  K(T_S24 + 0.02, [-260, 140], 1.1, -6, "i"),                                                                    // chicote de volta
];
const ATM_RUA = { poeira: 10, seed: 5, raios: { x: 0.82, ang: 26, forca: 0.35 } };
const s2a: Shot = { a: T_S12, b: T_S2B, fade: 0, hits: [T_ROUBO], tone: "url(#chS2a)", cam: camS2a, focus: 10, atmos: ATM_RUA,
  layers: [filtroL("chS2a", camS2a, (tt) => sino(tt, T_S12 - 1, T_S12, T_S12 + 0.32, 48)), ...fundo(RUA), etiqueta(camS2a), ...ruaGente(camS2a), ROUBO,
    batente(camS2a, T_S12 - 0.14, T_S12 + 0.14, -1)] };
const s2b: Shot = { a: T_S2B, b: T_S24, fade: 0, hits: [T_TAXAR, T_FAKE], tone: "url(#chS2b)", cam: camS2b, focus: 10, atmos: ATM_RUA,
  layers: [filtroL("chS2b", camS2b, (tt) => sino(tt, T_DO - 0.06, T_DO + 0.12, T_DO + 0.4, 40) + sino(tt, T_CERTOF, T_S24, T_S24 + 1, 48)),
    ...fundo(RUA), ...ruaGente(camS2b),
    gente(RUA, "a-anda", ...NAR, { sobe: [T_QUEM - 0.08, T_QUEM + 0.3, 1000], k: 0.5 }, { swap: [[T_CERTO, "a-aponta.png"]], from: T_QUEM - 0.1 }, -0.04),
    batente(camS2b, T_S24 - 0.14, T_S24 + 0.14, 1)] };

// =====================================================================================================================
// S4 · salão de novo (T_S24 → FIM1): o celular do quadro 0 e o mergulho na tela
// =====================================================================================================================
// a tela tem a largura do quadro no fim: zFim = PD·(1 − largura da tela em z = 0 / 1080); o mergulho acaba 1 quadro antes do
// corte (o quadro 602, 20,067 s, já é a tela inteira)
const TELA_W0 = (CEL.tw * PWW * F) / PD, T_ABRE = T_LER, T_MERG = T_LER + 0.16, T_CHEIO = FIM1 - 0.03;
const camS4: Key[] = [
  K(T_S24 - 0.05, [190, -70], 0.9, 6), K(T_S24 + 0.36, [TELA_C[0] + 10, TELA_C[1] + 30], 0.85, 0, "o"), K(T_MERG, [TELA_C[0] + 4, TELA_C[1] + 26], 0.95, 0, "l"),
  ...mergulho(T_MERG, T_CHEIO, [TELA_C[0] + 4, TELA_C[1] + 26], 0.95, TELA_C, PD, TELA_W0, 9, W()).slice(1),
  K(FIM1 + 0.2, TELA_C, PD * (1 - TELA_W0 / W()), 0, "l"),
];
const s4: Shot = { a: T_S24, b: FIM1, fade: 0, tone: "url(#chS4)", cam: camS4, focus: (tt) => (tt < T_MERG ? 7.5 : 4), atmos: { poeira: 18, seed: 9 },
  layers: [filtroL("chS4", camS4, (tt) => sino(tt, T_S24 - 1, T_S24, T_S24 + 0.32, 48)),
    ...fundo(SAL), calendario(camS4), manicure("g-susto"), balcao(), celular(camS4, T_ABRE),
    batente(camS4, T_S24 - 0.14, T_S24 + 0.14, 1)] };

export const SHOTS: Shot[] = [s1, s2a, s2b, s4];
// para a sonda de conferência (o filme não usa)
export const SONDA = { T_S12, T_S2B, T_S24, TELA_C, TELA_W0, PD, PX, PY, PHW, PWW, CAL, CIT, ETQ, fAvo, fMol };
// o laço (capítulo 4): o plano do salão congelado no quadro 0, a câmera que começa com a tela do celular cheia e a do quadro 0
export const LACO = { s1, camS1, TELA_C, zTela: PD * (1 - TELA_W0 / W()) };
