// «Nesse mundo» 9 · plano B · fachada de dia (10,2 → 17,4). Montador A+B.
// v2 (vídeo v1 + crítico): a câmera anda, POUSA e SEGURA no boneco que atua (regra do formato, Lucas 16h21); mergulho no fim.
// Abre no quadro da foto presa no romaneio (fim do mergulho do plano A: câmera [0,0], z 0); faixa «CHÁ DE CASA NOVA» na
// faixa branca pintada sobre o portão; os donos da casa (Tiago e Lívia) recebendo atrás da faixa; na calçada, a fila (a
// visita e o Robson, de olho no janelão); na rua, a Kombi e o rapaz do carreto, que ergue o carimbo a cada «Que…» e desiste
// no desvio. Segura no Robson até o fim de «marrom.» (16,92) e só então sobe ao janelão e mergulha (16,95 → corte em T_BC).
import React from "react";
import { Img, staticFile } from "remotion";
import { FRAME } from "../motor";
import type { Key, Layer, Shot } from "../motor";
import { BG, K } from "../kit";
import { cena, pxc, Wc, figP, figura, Pg, H, FONT, Janela, janelaL, platec, asp, fatias, nitido, vida, lin, useNow } from "../camadas";
import { F } from "../kit";
import type { Cena, Fig, V2 } from "../camadas";
import { Balao, sobreCabeca } from "../balao";
import { T_AB, T_BC } from "./tempos";
import { SALA, C_NO_CORTE } from "./c-entrada";

// ---------- a cena (fatiada: prof/cen-fachada-dia-prof.json) ----------
// p0 40 (céu e o vão do janelão) · p1 29,68 (a casa: parede, janelão, porta, o caminho de dentro) · p2 15,81 (muro, portão e
// a faixa) · p3 10,23 (calçada e rua até y ≈ 1220) · p4 6 (a rua da frente). Em z = 0 as fatias coincidem com a pintura.
export const FACH: Cena = cena("cen-fachada-dia", [40, 29.68, 15.81, 10.23, 6.0], 1024, 1536);
const D_CASA = 29.68, D_FAIXA = 15.81, D_RUA = 10.23; // fatias.py ponto nos pés de cada um

// ---------- quem está (pintura 1024×1536; pé na calçada em y ≈ 1045, 360–370 px de altura = a escala do muro) ----------
// os donos da casa no portão, logo atrás da faixa (d da faixa + 0,04): andam junto com ela, que os esconde do peito para
// baixo em qualquer movimento de câmera (na v1, na casa, a faixa descia no mergulho e mostrava o corpo e o braço do Tiago:
// «uma mão solta na borda»). A Lívia (mãos juntas) fica NA FRENTE do braço estendido do Tiago.
const D_DONOS = 15.85;
export const F_TIAGO = figP(FACH, "tiago-recebe", 580, 835, D_DONOS, 280);
export const F_LIVIA = figP(FACH, "livia-anfitria", 490, 830, D_DONOS, 270);
// a visita na calçada da direita (olha para o portão); o Robson na da esquerda, embaixo do janelão; na rua, a Kombi (nariz
// para dentro do quadro) e o rapaz do carreto em frente ao portão, entre os dois (o boné logo abaixo da faixa)
export const F_VISITA = figP(FACH, "visita-fala", 735, 1045, D_RUA, 360, true);
export const F_ROBSON = figP(FACH, "robson-plano", 262, 1052, D_RUA, 370);
export const F_KOMBI = figP(FACH, "kombi-dia", 190, 1176, D_RUA, 300);
export const F_DUDU = figP(FACH, "dudu-encostado", 462, 1186, D_RUA, 400, true);
// na foto do romaneio (plano A) e no quadro do corte: de trás para a frente
export const FIGS_B: Fig[] = [F_VISITA, F_ROBSON, F_KOMBI, F_DUDU];

// ---------- a faixa ----------
// pano branco: topo de (343, 670) a (710, 673), mais baixo no meio (712); barra de baixo de 762 a 792. A corda das
// bandeirinhas passa por (330, 652) … (500, 700) … (722, 655). O remendo (a pintura recortada no contorno da faixa) fica na
// frente dos donos da casa: eles aparecem atrás da faixa, do peito para cima.
const FX0 = 322, FY0 = 640, FX1 = 728, FY1 = 818; // caixa do remendo na pintura
const CONTORNO: [number, number][] = [[326, 648], [360, 664], [400, 680], [450, 694], [500, 700], [560, 702], [610, 694], [660, 680],
  [700, 664], [726, 652], [722, 770], [700, 790], [640, 806], [580, 814], [520, 814], [460, 810], [400, 798], [350, 780], [326, 764]];
const clip = CONTORNO.map(([x, y]) => `${(((x - FX0) / (FX1 - FX0)) * 100).toFixed(2)}% ${(((y - FY0) / (FY1 - FY0)) * 100).toFixed(2)}%`).join(", ");
// o remendo desenhado na caixa (w × h px): a pintura inteira deslocada, recortada no contorno
const Remendo: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const k = w / (FX1 - FX0);
  return (
    <div style={{ width: w, height: h, position: "relative", overflow: "hidden", clipPath: `polygon(${clip})` }}>
      <Img src={staticFile(`${FRAME.dir}${FACH.nome}.jpg`)} maxRetries={10}
        style={{ position: "absolute", left: -FX0 * k, top: -FY0 * k, width: FACH.W * k, height: FACH.H * k }} />
    </div>
  );
};
// o letreiro: duas linhas, pintadas no pano (multiply), caixa (TX, TY) ± (TW/2, TH/2) na pintura
// (TY 750, letra 0,44 e o traço engrossado: em 740 / 0,5 o acento do «Á» caía nas bandeirinhas e sumia no celular)
// v2: a faixa começa em branco e o letreiro entra com um pulinho em «chá» (10,88): cresce passando do tamanho e assenta, 0,3 s
const TX = 526, TY = 750, TW = 300, TH = 76, T_CHA = 10.88;
const Letreiro: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow();
  if (t < T_CHA) return null;
  const p = Math.min(1, (t - T_CHA) / 0.3), esc = 1 + 0.18 * Math.sin(Math.PI * p) - 0.45 * (1 - p) ** 2, dy = -0.35 * h * Math.sin(Math.PI * p);
  const fs = h * 0.44;
  const linha = (t: string, cor: string): React.ReactNode => (
    <div style={{ fontFamily: "Baloo", fontWeight: 800, fontSize: fs, lineHeight: 0.92, color: cor, letterSpacing: fs * 0.04, whiteSpace: "nowrap",
      WebkitTextStroke: `${fs * 0.035}px ${cor}` }}>{t}</div>
  );
  return (
    <div style={{ width: w, height: h, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", mixBlendMode: "multiply",
      transform: `translateY(${dy}px) scale(${esc})` }}>
      {linha("CHÁ DE", "#d23a2a")}{linha("CASA NOVA", "#1f5fae")}
    </div>
  );
};
// as mesmas peças em px da pintura (para dentro da foto do plano A, que desenha a pintura em px dela)
const naPintura = (x0: number, y0: number, w: number, h: number, el: React.ReactNode, key: string) =>
  <div key={key} style={{ position: "absolute", left: x0, top: y0, width: w, height: h }}>{el}</div>;
const FigPintura: React.FC<{ c: Cena; f: Fig }> = ({ c, f }) => {
  const [px, py] = platec(c, f.x, f.yF, f.d), ph = (f.hw * F) / f.d / pxc(c), pw = ph * asp(f.src);
  return (
    <>
      <div style={{ position: "absolute", left: px - ph * 0.21, top: py - ph * 0.03, width: ph * 0.42, height: ph * 0.05,
        background: "radial-gradient(ellipse, rgba(20,10,5,.45), rgba(20,10,5,0) 70%)" }} />
      <Img src={staticFile(`${FRAME.dir}${f.src}.png`)} maxRetries={10}
        style={{ position: "absolute", left: px - pw / 2, top: py - ph, height: ph, width: pw, transform: f.flip ? "scaleX(-1)" : undefined }} />
    </>
  );
};
// o que fica atrás da gente da calçada, na ordem: donos da casa, a fatia do muro e da faixa (p2, a mesma que os esconde no
// plano B; o remendo só vale para o cenário inteiro). Sem letreiro: no corte a faixa ainda está em branco (ele entra em «chá»)
const FATIADA = FACH.ds.length > 1;
// o janelão (as contas de WIN, mais abaixo): na foto ele já mostra a sala do plano C, senão o 1º quadro do B troca o miolo
const WIN_PX = 351.5, WIN_PY = 478.5, WIN_HPX = 200, WIN_A = (SALA.W / SALA.H) * (SALA.h / 1920);
export const DENTRO_B: React.ReactNode = (
  <>
    {naPintura(WIN_PX - (WIN_HPX * WIN_A) / 2, WIN_PY - WIN_HPX / 2, WIN_HPX * WIN_A, WIN_HPX,
      <Janela c={SALA} figs={C_NO_CORTE} w={WIN_HPX * WIN_A} h={WIN_HPX} moldura="nenhuma" />, "j")}
    <FigPintura c={FACH} f={F_TIAGO} />
    <FigPintura c={FACH} f={F_LIVIA} />
    {FATIADA
      ? <Img key="p2" src={staticFile(`${FRAME.dir}prof/${FACH.nome}-p2.png`)} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: FACH.W, height: FACH.H }} />
      : naPintura(FX0, FY0, FX1 - FX0, FY1 - FY0, <Remendo w={FX1 - FX0} h={FY1 - FY0} />, "r")}
  </>
);
// ponytail: contorno de defeito do kit. A janelaL desenha a Janela no tamanho dela visto em z = 0 (a foto do romaneio tem
// ≈ 68 px, o janelão ≈ 312) e o motor amplia até 1920 no fim do mergulho (28× e 6×): o meio px que o navegador arredonda
// por dentro vira 12–14 px e a foto não batia com o 1º quadro do plano seguinte (r5: 305 → 306, dy ≈ 14 px). Desenhada em
// 1920 de altura e reduzida aqui, a ampliação final volta a 1×. Mesmos argumentos da janelaL.
export const janelaG = (c: Cena, figs: Fig[], xw: number, yw: number, d: number, hp: number, a: number,
  o: { moldura?: "foto" | "ouro" | "nenhuma"; dentro?: React.ReactNode } = {}): Layer => ({
  ...janelaL(c, figs, xw, yw, d, hp, a, o),
  html: (
    <div style={{ width: hp * a, height: hp, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, transform: `scale(${hp / 1920})`, transformOrigin: "0 0" }}>
        <Janela c={c} figs={figs} w={1920 * a} h={1920} moldura={o.moldura} dentro={o.dentro} />
      </div>
    </div>
  ),
});
const io3 = (s: number) => (s <= 0 ? 0 : s >= 1 ? 1 : s < 0.5 ? 4 * s ** 3 : 1 - (-2 * s + 2) ** 3 / 2);
// Mergulho com saída suave (o do kit acaba no mais rápido, ≈ 10 %/quadro, e a borda da foto sumia num quadro só): a distância
// ao portal cai em log por uma cúbica de Hermite que parte parada e chega com a fração m da velocidade média (m 0,2 ≈ 1,4 %
// por quadro no plano A), para a câmera do plano seguinte continuar andando. Uma chave por quadro (linear entre elas).
// xyAte (0–1): a câmera centra no portal nessa fração do tempo (sobe primeiro, depois só avança); sem ele, junto com o avanço.
// zAtraso (0–1): o avanço só começa nessa fração (primeiro sobe por cima das cabeças, depois mergulha).
export const mergulhoSuave = (t0: number, t1: number, de: V2, z0: number, alvo: V2, d: number, hp: number, m = 0.2, hFim = 1920, xyAte = 0, zAtraso = 0): Key[] => {
  const zEnd = d * (1 - hp / hFim), d0 = d - z0, d1 = d - zEnd, L = Math.log(d0 / d1), n = Math.max(2, Math.round((t1 - t0) * 30) + 1);
  return Array.from({ length: n }, (_, i) => {
    const s = i / (n - 1), sz = Math.max(0, (s - zAtraso) / (1 - zAtraso)), f = (m - 2) * sz ** 3 + (3 - m) * sz ** 2;
    const dist = d0 * Math.exp(-L * f), p = xyAte ? io3(s / xyAte) : (d0 - dist) / (d0 - d1);
    return [t0 + s * (t1 - t0), de[0] + (alvo[0] - de[0]) * p, de[1] + (alvo[1] - de[1]) * p, d - dist, 0, "l"] as Key;
  });
};
// viagem parada → parada (cúbica entra-e-sai), com um recuo no meio (z − recuo·sen²): a câmera abre enquanto atravessa.
// adianta: a fração do tempo em que o lado (x, y) chega antes e o avanço (z) começa depois (atravessa aberto, avança centrado)
export const viagem = (t0: number, t1: number, a: [number, number, number], b: [number, number, number], recuo = 0, adianta = 0): Key[] => {
  const n = Math.max(2, Math.round((t1 - t0) * 30) + 1);
  return Array.from({ length: n }, (_, i) => {
    const s = i / (n - 1), exy = io3(s / (1 - adianta)), ez = io3((s - adianta) / (1 - adianta));
    return [t0 + s * (t1 - t0), a[0] + (b[0] - a[0]) * exy, a[1] + (b[1] - a[1]) * exy, a[2] + (b[2] - a[2]) * ez - recuo * Math.sin(Math.PI * s) ** 2, 0, "l"] as Key;
  });
};
// último quadro de um plano que termina em T (o corte seco cai no 1º quadro ≥ T)
export const ultimo = (T: number) => (Math.ceil(T * 30 - 1e-6) - 1) / 30;
// camada do mundo com a caixa (px0, py0)–(px1, py1) da pintura, na profundidade d
const caixa = (px0: number, py0: number, px1: number, py1: number, d: number, render: (w: number, h: number) => React.ReactNode, extra: Partial<Layer> = {}): Layer => {
  const [xa, ya] = Wc(FACH, px0, py0, d), [xb, yb] = Wc(FACH, px1, py1, d);
  return H(render, (xa + xb) / 2, (ya + yb) / 2, d, xb - xa, yb - ya, extra);
};

// ---------- tempos (voz gravada, words.json) ----------
const T_QUE1 = 13.42, T_CASA = 13.64, T_COM = 14.27, T_FIM_VA = 15.07;
const T_QUE2 = 15.38, T_SOFA = 16.35, T_MARROM = 16.41;
const T_MERG = 16.95; // depois de «marrom.»: o balão já saiu, ninguém fala

// ---------- camadas ----------
const vivo = (f: Fig, k: number, extra: Partial<Layer> = {}) => figura(f, T_AB, k, extra);
// a visita leva a mão à boca em «casa…» (olhos arregalados: quase elogiou) e volta a falar em «com»
const VISITA = vivo(F_VISITA, 0.3, { swap: [[T_CASA, "visita-tapa-boca.png"], [T_COM, "visita-fala.png"]] });
// o Robson: dedo para cima em «Que» e o desvio sem graça (polegar) em «marrom»
const ROBSON = vivo(F_ROBSON, 1.1, { swap: [[T_QUE2, "robson-trava.png"], [T_MARROM, "robson-desvia.png"]] });
// o rapaz do carreto: em cada «Que» avança com o carimbo (dudu-carimba tem os tracinhos de impacto desenhados: só o
// instante do gesto, 0,32 s) e volta a segurá-lo no alto, pronto (encostado); no desvio («com parede», «marrom») murcha:
// inclina para trás e afunda um pouco (não há pose de braço baixo)
const GESTO = 0.32, vidaDudu = vida(T_AB, 2.2);
const murcha = (t: number) => Math.max(lin(t, T_COM, T_COM + 0.3) * (1 - lin(t, T_QUE2 - 0.15, T_QUE2)), lin(t, T_MARROM, T_MARROM + 0.3));
const DUDU = vivo(F_DUDU, 2.2, {
  swap: [[T_QUE1, "dudu-carimba.png"], [T_QUE1 + GESTO, "dudu-encostado.png"], [T_QUE2, "dudu-carimba.png"], [T_QUE2 + GESTO, "dudu-encostado.png"]],
  mv: (t) => { const v = vidaDudu(t), m = murcha(t); return { rot: (v.rot ?? 0) + 4 * m, s: (v.s ?? 1) * (1 - 0.025 * m), dy: 10 * m }; } });
// a Kombi não respira: o motor ligado treme de leve
const KOMBI = Pg(F_KOMBI.src, F_KOMBI.x, F_KOMBI.yF, F_KOMBI.d, F_KOMBI.hw, { life: 0, shadow: false,
  mv: (t) => ({ dy: Math.max(0, Math.min(1, (t - T_AB) / 0.6)) * 1.3 * Math.sin(t * 43) }) });

// o janelão: vão entre as cortinas pintadas x 256–447, y 378–579 (as contas de teste.tsx); a Janela mostra a sala do plano C
const WIN_D = D_CASA - 0.01, WIN: V2 = Wc(FACH, WIN_PX, WIN_PY, WIN_D), WIN_HP = WIN_HPX * pxc(FACH);

// câmera em mundo; gente na calçada em d 10,23 (rosto da visita ≈ (350, −29), do Robson (−396, −43), do rapaz (−104, 150)).
// v2: anda, POUSA e SEGURA (deriva lenta) no boneco que atua; os movimentos começam e terminam parados (sem tranco), exceto
// o primeiro, que já sai andando do corte na velocidade do fim do mergulho do plano A.
const C_FILA: V2 = [170, 40], Z_FILA = 1.9;   // empurrão na fila: a visita e o rapaz, a faixa inteira em cima (o Robson sai pela esquerda)
const C_VA: V2 = [190, 118], Z_VA = 2.9;      // visita à direita e o rapaz do carreto à esquerda (ele avança com o carimbo em «Que»)
const C_VA2: V2 = [390, 60], Z_VA2 = 4.4;     // o empurrão único: a mão na boca dela em «casa…» (a mão do rapaz já fora, à esquerda)
const C_RO: V2 = [-250, 40], Z_RO = 4.4;      // o Robson (rosto ≈ 13 %) e o rapaz do carreto à direita; o janelão em cima
const camB: Key[] = [
  // a 1ª chave um quadro antes do corte: o 305 (fim do mergulho do A) é este enquadramento, e o 306 já é o passo seguinte
  // (com a chave em T_AB, 305 e 306 saíam iguais: um quadro parado no meio do avanço)
  K(T_AB - 1 / 30, [0, 0], 0),
  K(11.0, C_FILA, Z_FILA, 0, "o"),                                   // sai andando do corte e pousa na fila (letreiro pula em 10,88)
  K(12.95, [C_FILA[0] + 10, C_FILA[1] - 6], Z_FILA + 0.25, 0, "io"),  // segura: a faixa legível, «visita boa não elogia nada»
  K(13.42, C_VA, Z_VA, 0, "io"),                                     // pousa na visita e no rapaz em «Que»
  K(13.64, [C_VA[0] + 4, C_VA[1] - 3], Z_VA + 0.04, 0, "l"),
  K(14.15, C_VA2, Z_VA2, 0, "io"),                                   // um empurrão só, na reação dela
  K(15.05, [C_VA2[0] + 8, C_VA2[1] - 4], Z_VA2 + 0.12, 0, "l"),     // segura até o fim de «parede.»
  K(15.32, C_RO, Z_RO, 0, "io"),                                     // chicote até o Robson, pousa antes de «Que»
  K(T_MERG, [C_RO[0] - 8, C_RO[1] - 6], Z_RO + 0.15, 0, "io"),      // segura nele até o fim de «marrom.»
  // sobe por cima das cabeças e entra no janelão: enche o quadro no último quadro do plano (o 1º do C é a mesma imagem)
  // (sobe e centra no janelão até 55 % do tempo, o avanço começa em 15 % (em 25 % a beirada da rua da frente aparecia, confere.ts): o Robson e o rapaz saem por baixo, os donos da
  // casa pela direita, inteiros e pequenos, antes do mergulho)
  ...mergulhoSuave(T_MERG, ultimo(T_BC), [C_RO[0] - 8, C_RO[1] - 6], Z_RO + 0.15, WIN, WIN_D, WIN_HP, 0.2, 1920, 0.55, 0.15).slice(1),
];
const sB: Shot = { a: T_AB, b: T_BC, fade: 0, focus: 10,
  atmos: { poeira: 10, seed: 3, de: T_AB },
  layers: [FONT, ...(FATIADA ? nitido(fatias(FACH)) : [{ ...BG(FACH.nome, 10, FACH.h, 0, FACH.W / FACH.H), sharp: true }]),
    vivo(F_TIAGO, 0.6, { sharp: true }), vivo(F_LIVIA, 1.7, { sharp: true }), // nítidos como na foto do corte; a Lívia na frente do braço dele
    ...(FATIADA ? [] : [caixa(FX0, FY0, FX1, FY1, 9.99, (w, h) => <Remendo w={w} h={h} />)]),
    caixa(TX - TW / 2, TY - TH / 2, TX + TW / 2, TY + TH / 2, D_FAIXA - 0.01, (w, h) => <Letreiro w={w} h={h} />),
    janelaG(SALA, C_NO_CORTE, WIN[0], WIN[1], WIN_D, WIN_HP, WIN_A, { moldura: "nenhuma" }),
    VISITA, ROBSON, KOMBI, DUDU,
    // em duas linhas: no empurrão o balão cresce com o mundo e, numa linha só, saía pela borda («OM PAREDE.»); o 2º vai à
    // direita dela, onde há lugar depois do empurrão
    Balao("Que casa…", sobreCabeca(VISITA, { pose: "visita-tapa-boca" }), VISITA.d, T_QUE1, T_COM - 0.05, { lado: "dir", tamanho: 54, largura: 5 }),
    Balao("…com parede.", sobreCabeca(VISITA), VISITA.d, T_COM, T_FIM_VA + 0.05, { lado: "esq", tamanho: 54, largura: 7 }),
    // o Robson em duas etapas, como a visita; o 2º balão sai antes do mergulho
    Balao("Que sofá…", sobreCabeca(ROBSON, { pose: "robson-trava" }), ROBSON.d, T_QUE2, T_SOFA + 0.03, { lado: "esq", tamanho: 54 }),
    Balao("…marrom.", sobreCabeca(ROBSON, { pose: "robson-desvia" }), ROBSON.d, T_MARROM, T_MERG, { lado: "esq", tamanho: 58 })],
  cam: camB };

export const SHOTS_B: Shot[] = [sB];
export const SHOTS = SHOTS_B; // para o conferidor de bordas
