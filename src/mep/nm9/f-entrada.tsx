// «Nesse mundo» 9 · blocos E/F (montador E+F): o que os dois portais mostram.
// - Portal do E (o para-brisa da Kombi desenhada no recibo) = o 1º quadro do F1: dentro da Kombi à noite, câmera [0, 0] z 0,
//   com a rua da janela lateral, as três pessoas, o painel sem o volante da pintura, o desfoque de cada fatia (DentroF).
// - Portal do F1 (a folha da esquerda da janela lateral da Kombi) = o 1º quadro do F2: a cena da porta do plano A vista de
//   dentro da rua (câmera funda, só a fatia do fundo à vista), escurecida (porta fechada). Durante o F1 a mesma rua passa
//   na janela (a Kombi andando) e para no lugar certo antes do mergulho (Rua).
import React from "react";
import { Img, staticFile } from "remotion";
import { FRAME } from "../motor";
import type { Layer } from "../motor";
import { F } from "../kit";
import { cena, figP, pxc, platec, asp, Wc, H, useNow } from "../camadas";
import type { Cena, Fig, V2 } from "../camadas";
import { PORTA } from "./a-porta";

// ---------- a cena da Kombi (prof/cen-kombi-dentro-prof.json: 40 · 34,85 · 21,98 · 16,46 · 6) ----------
// Os bancos da frente saíram metade na p2 e metade na p3: as duas em 16,46 (em d diferentes o banco rasgava, como o chão
// da sala no plano C). p0 = vidros, rua e o fundo; p1 = teto, banco de trás, caixilho e barra da janela, a santinha;
// p4 = painel e volante (o volante da pintura sai: PAINEL).
// h 1920 (não os 2400 de sempre): em z 0 a pintura inteira de alto a baixo cabe no quadro, e o 1º quadro do F1 (o mesmo do
// portal do recibo) já é o plano dos dois, os dois rostos inteiros e o do Dudu à esquerda da coluna de botões (x < 920).
// Em compensação a câmera do F1 só anda para a frente de z 0 (para trás, a borda de cima da p2, o teto, apareceria).
export const KOMBI_F: Cena = cena("cen-kombi-dentro", [40, 34.85, 16.46, 16.46, 6.0], 1024, 1536, 1920);
const D_PAINEL = 6.0;
export const D_BANCO = 16.2, D_TRAS = 34.8; // quem senta nos bancos da frente / no banco de trás
// bordas das fatias (fatias.py bordas; a Kombi ainda não está no bordas.json comum): cima, direita, baixo, esquerda
const BORDA_K = [[1, 1, 1, 1], [0, 0.08, 0, 0.352], [1, 0.388, 0, 0.369], [0.006, 0.203, 0, 0.337]];
export const fatiasK = (): Layer[] => KOMBI_F.ds.slice(0, 4).map((d, i) => ({
  src: `prof/${KOMBI_F.nome}-p${i}.png`, x: 0, y: 0, h: KOMBI_F.h, d,
  fatia: { i, a: KOMBI_F.W / KOMBI_F.H, borda: BORDA_K[i], nome: `${KOMBI_F.nome}-p${i}` }, ...(i === 0 ? { cover: KOMBI_F.W / KOMBI_F.H } : {}),
}));

// ---------- quem está (sentados sem banco desenhado: o assento é o da pintura) ----------
// a sogra no banco da esquerda (assento em y ≈ 1218), o rapaz do carreto ao volante no da direita (≈ 1228): o pé fica
// abaixo do painel, que esconde as pernas; o Wesley no banco de trás (assento ≈ 800), as pernas no vão entre os bancos.
// Os dois da frente um pouco para o meio (205 → 265, 745 → 660): cabeças em x 108–352 e 517–798 da pintura, dentro do
// quadro em z 0 (x 80–944) com o rosto do Dudu antes de x = 920 da tela
export const F_CLEIDE: Fig = figP(KOMBI_F, "cleide-kombi", 265, 1363, D_BANCO, 725);
export const F_DUDU: Fig = figP(KOMBI_F, "dudu-dirige", 660, 1540, D_BANCO, 892);
export const F_WESLEY: Fig = figP(KOMBI_F, "wesley-dorme", 410, 926, D_TRAS, 370);

// ---------- desfoque no 1º quadro do F1 (foco nos bancos da frente, câmera em z 0) ----------
// o motor: |1/dist − 1/(foco − z)| · 60 px de tela; no portal o mesmo em px da pintura (÷ pxc, 1,25)
const desf = (d: number) => Math.abs(1 / d - 1 / D_BANCO) * 60;
const BL = (d: number) => { const b = desf(d) / pxc(KOMBI_F); return b > 0.4 / pxc(KOMBI_F) ? `blur(${b.toFixed(2)}px)` : undefined; };

// ---------- o painel (p4) sem o volante da pintura ----------
// o volante da pintura (arco de (663, 1253) a (1024, 1090)) e o do rapaz do carreto brigavam: a p4 fica só da linha de cima
// do painel para baixo (y ≈ 1285 − 0,0405·x, medido no alfa), e o volante que se vê é o que ele segura. Espelhada para os
// lados (512 px da pintura de cada lado): com a câmera na sogra o painel, perto (d 6), andava mais que a folga e mostrava
// as pernas dela.
const PX0 = -512, PX1 = 1536, PY0 = 1236, PY1 = 1536;
const linha = (x: number) => { const u = x < 0 ? -x : x > 1024 ? 2048 - x : x; return 1285 - 0.0405 * u + 3; };
const CLIP_PAINEL = `polygon(${[...Array.from({ length: 33 }, (_, i) => PX0 + (i * (PX1 - PX0)) / 32).map((x) => `${(((x - PX0) / (PX1 - PX0)) * 100).toFixed(3)}% ${(((linha(x) - PY0) / (PY1 - PY0)) * 100).toFixed(3)}%`),
  "100% 100%", "0% 100%"].join(", ")})`;
// e = px por px da pintura; desenha a faixa do painel com origem em (PX0, PY0)
export const Painel: React.FC<{ e: number; filtro?: string }> = ({ e, filtro }) => {
  const src = staticFile(`${FRAME.dir}prof/${KOMBI_F.nome}-p4.png`);
  const peca = (x0: number, flip: boolean) => (
    <Img src={src} maxRetries={10} style={{ position: "absolute", left: (x0 - PX0) * e, top: -PY0 * e, width: 1024 * e, height: 1536 * e, transform: flip ? "scaleX(-1)" : undefined }} />
  );
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: (PX1 - PX0) * e, height: (PY1 - PY0) * e, overflow: "hidden", clipPath: CLIP_PAINEL, filter: filtro }}>
      {peca(-1024, true)}{peca(0, false)}{peca(1024, true)}
    </div>
  );
};
const [pa0, pb0] = Wc(KOMBI_F, PX0, PY0, D_PAINEL), [pa1, pb1] = Wc(KOMBI_F, PX1, PY1, D_PAINEL);
export const PAINEL: Layer = {
  ...H((w) => <Painel e={w / (PX1 - PX0)} />, (pa0 + pa1) / 2, (pb0 + pb1) / 2, D_PAINEL, pa1 - pa0, pb1 - pb0),
  sharp: false, fatia: { i: 4, a: (PX1 - PX0) / (PY1 - PY0), borda: [0, 1, 1, 1], nome: `${KOMBI_F.nome}-p4 (painel)` },
};

// ---------- a rua na janela lateral (portal do F1) ----------
// A rua é a fatia do fundo da cena da porta (a casa amarela do outro lado da rua do Robson), escurecida como no começo do
// F2 (porta fechada), repetida em espelho para os lados (a Kombi anda: a rua passa da frente para trás, da direita para a
// esquerda) e PARA no lugar em T_PARA. Camada em d 37 (entre o vidro, p0 40, e o caixilho, p1 34,85).
export const TOM_F2 = "brightness(0.5) saturate(0.85)"; // F2 antes de a porta abrir (o F2a usa o mesmo tom)
export const RUA_D = 37;
// o vidro (as duas folhas e a barra; a barra e o caixilho estão na p1, na frente) e a janelinha de trás (atrás do terço)
const VIDRO: V2[] = [[741, 343], [870, 311], [1034, 260], [1034, 732], [900, 679], [766, 624]];
const JANELINHA: V2[] = [[634, 366], [719, 356], [723, 596], [656, 569]];
const RX0 = 628, RX1 = 1036, RY0 = 252, RY1 = 742; // caixa da camada (px da pintura)
// o portal do mergulho F1 → F2: retângulo 9:16 dentro da folha da esquerda (o vão entre o caixilho inclinado e a barra)
export const PORTAL_K = { cx: 809, cy: 480.5, w: 84, h: (84 * 16) / 9 };
// o que o portal mostra no fim: a fatia p0 da cena da porta, centro (CXP, CYP), WP px de largura
export const CXP = 555, CYP = 520, WP = 250;
const SG = PORTAL_K.w / WP; // px da pintura da Kombi por px da pintura da porta
// câmera do 1º quadro do F2 que vê exatamente isso: p0 (d 40) com WP px de pintura na largura do quadro
export const CAM_F2: V2 = Wc(PORTA, CXP, CYP, PORTA.ds[0]);
export const Z_F2 = PORTA.ds[0] * (1 - (WP * pxc(PORTA)) / (2 * FRAME.W2));
// deslize: px da pintura da porta que a rua ainda tem de andar até parar em T_PARA (velocidade V, freia em T_FREIA s)
export const T_PARA = 82.5;
const V_RUA = 360, T_FREIA = 2.2;
export const deslize = (t: number) => { const u = Math.max(0, T_PARA - t); return u <= T_FREIA ? (V_RUA * u * u) / (2 * T_FREIA) : V_RUA * (u - T_FREIA / 2); };
const CEU = "linear-gradient(#0a1534, #16285a 60%, #1d2f5e)";
const caminho = (pts: V2[], e: number) => "M " + pts.map(([x, y]) => `${((x - RX0) * e).toFixed(2)} ${((y - RY0) * e).toFixed(2)}`).join(" L ") + " Z";
// e = px por px da pintura da Kombi; desenha a caixa (RX0, RY0)–(RX1, RY1)
export const Rua: React.FC<{ e: number; t: number }> = ({ e, t }) => {
  const s = deslize(t), src = staticFile(`${FRAME.dir}prof/${PORTA.nome}-p0.png`);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: (RX1 - RX0) * e, height: (RY1 - RY0) * e, overflow: "hidden",
      clipPath: `path('${caminho(VIDRO, e)} ${caminho(JANELINHA, e)}')`, filter: TOM_F2 }}>
      <div style={{ position: "absolute", inset: 0, background: CEU }} />
      {[-3, -2, -1, 0, 1].map((k) => (
        <Img key={k} src={src} maxRetries={10} style={{ position: "absolute",
          left: (PORTAL_K.cx + (k * 1024 - CXP + s) * SG - RX0) * e, top: (PORTAL_K.cy - CYP * SG - RY0) * e,
          width: 1024 * SG * e, height: 1536 * SG * e, transform: k % 2 ? "scaleX(-1)" : undefined }} />
      ))}
    </div>
  );
};
// no fim do mergulho o retângulo do portal tem 1920 px de altura: a camada é desenhada nessa escala e reduzida (como a
// janelaG do plano B), para a ampliação final ser 1×
const E_FIM = (2 * FRAME.H2) / PORTAL_K.h;
const RuaG: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, transform: `scale(${w / ((RX1 - RX0) * E_FIM)})`, transformOrigin: "0 0" }}>
        <Rua e={E_FIM} t={t} />
      </div>
    </div>
  );
};
const [ra0, rb0] = Wc(KOMBI_F, RX0, RY0, RUA_D), [ra1, rb1] = Wc(KOMBI_F, RX1, RY1, RUA_D);
export const RUA: Layer = H((w, h) => <RuaG w={w} h={h} />, (ra0 + ra1) / 2, (rb0 + rb1) / 2, RUA_D, ra1 - ra0, rb1 - rb0);
// alvo do mergulho F1 → F2 (mundo) e a altura do portal vista em z = 0
export const PORTAL_W: V2 = Wc(KOMBI_F, PORTAL_K.cx, PORTAL_K.cy, RUA_D);
export const PORTAL_HP = PORTAL_K.h * pxc(KOMBI_F);

// ---------- o 1º quadro do F1 em px da pintura (o «dentro» da Janela do recibo, plano E) ----------
const Fatia: React.FC<{ i: number; filtro?: string }> = ({ i, filtro }) => (
  <Img src={staticFile(`${FRAME.dir}prof/${KOMBI_F.nome}-p${i}.png`)} maxRetries={10}
    style={{ position: "absolute", left: 0, top: 0, width: KOMBI_F.W, height: KOMBI_F.H, filter: filtro }} />
);
// gente na pintura com a sombra do pé, como a camada do motor (cópia da FigPintura de b-fachada.tsx, com desfoque)
const FigK: React.FC<{ f: Fig; filtro?: string }> = ({ f, filtro }) => {
  const [px, py] = platec(KOMBI_F, f.x, f.yF, f.d), ph = (f.hw * F) / f.d / pxc(KOMBI_F), pw = ph * asp(f.src);
  return (
    <>
      <div style={{ position: "absolute", left: px - ph * 0.21, top: py - ph * 0.03, width: ph * 0.42, height: ph * 0.05, filter: filtro,
        background: "radial-gradient(ellipse, rgba(20,10,5,.45), rgba(20,10,5,0) 70%)" }} />
      <Img src={staticFile(`${FRAME.dir}${f.src}.png`)} maxRetries={10}
        style={{ position: "absolute", left: px - pw / 2, top: py - ph, height: ph, width: pw, filter: filtro, transform: f.flip ? "scaleX(-1)" : undefined }} />
    </>
  );
};
export const DentroF: React.FC = () => {
  const t = useNow();
  return (
    <>
      <Fatia i={0} filtro={BL(40)} />
      <div style={{ position: "absolute", left: RX0, top: RY0 }}><Rua e={1} t={t} /></div>
      <Fatia i={1} filtro={BL(34.85)} />
      <FigK f={F_WESLEY} filtro={BL(D_TRAS)} />
      <Fatia i={2} filtro={BL(16.46)} />
      <Fatia i={3} filtro={BL(16.46)} />
      <FigK f={F_CLEIDE} />
      <FigK f={F_DUDU} />
      <div style={{ position: "absolute", left: PX0, top: PY0 }}><Painel e={1} filtro={BL(D_PAINEL)} /></div>
    </>
  );
};
