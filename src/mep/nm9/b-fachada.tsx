// «Nesse mundo» 9 · plano B · fachada de dia (10,2 → 16,75). Montador A+B.
// Abre no quadro da foto presa no romaneio (fim do mergulho do plano A: câmera [0,0], z 0); faixa «CHÁ DE CASA NOVA» na
// faixa branca pintada sobre o portão; os donos da casa (Tiago e Lívia) recebendo atrás da faixa; na calçada, a fila (a
// visita e o Robson, de olho no janelão); na rua, a Kombi e o rapaz do carreto, que ergue o carimbo a cada «Que…» e desiste
// no desvio. Em ≈ 15,9 a câmera sobe ao janelão e mergulha na sala (corte em T_BC).
import React from "react";
import { Img, staticFile } from "remotion";
import { FRAME } from "../motor";
import type { Key, Layer, Shot } from "../motor";
import { BG, K, mergulhoJanela } from "../kit";
import { cena, pxc, Wc, figP, figura, Pg, H, FONT, Janela, janelaL, platec, asp, fatias, nitido, vida, lin } from "../camadas";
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
// os donos da casa no caminho de dentro (p1): a faixa (p2) os esconde do peito para baixo
// (para a direita do janelão: em x 490 o Tiago ficava logo embaixo dele e o mergulho passava por ele, grande e nítido)
export const F_TIAGO = figP(FACH, "tiago-recebe", 560, 835, D_CASA, 280);
export const F_LIVIA = figP(FACH, "livia-anfitria", 655, 830, D_CASA, 270);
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
const TX = 526, TY = 750, TW = 300, TH = 76;
const Letreiro: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const fs = h * 0.44;
  const linha = (t: string, cor: string): React.ReactNode => (
    <div style={{ fontFamily: "Baloo", fontWeight: 800, fontSize: fs, lineHeight: 0.92, color: cor, letterSpacing: fs * 0.04, whiteSpace: "nowrap",
      WebkitTextStroke: `${fs * 0.035}px ${cor}` }}>{t}</div>
  );
  return (
    <div style={{ width: w, height: h, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", mixBlendMode: "multiply" }}>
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
// plano B; o remendo só vale para o cenário inteiro), letreiro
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
    {naPintura(TX - TW / 2, TY - TH / 2, TW, TH, <Letreiro w={TW} h={TH} />, "l")}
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
// camada do mundo com a caixa (px0, py0)–(px1, py1) da pintura, na profundidade d
const caixa = (px0: number, py0: number, px1: number, py1: number, d: number, render: (w: number, h: number) => React.ReactNode, extra: Partial<Layer> = {}): Layer => {
  const [xa, ya] = Wc(FACH, px0, py0, d), [xb, yb] = Wc(FACH, px1, py1, d);
  return H(render, (xa + xb) / 2, (ya + yb) / 2, d, xb - xa, yb - ya, extra);
};

// ---------- tempos (voz gravada, words.json) ----------
const T_QUE1 = 13.42, T_CASA = 13.64, T_COM = 14.27, T_FIM_VA = 15.07;
const T_QUE2 = 15.38, T_MARROM = 16.41; // «sofá…» vai até 16,35
const T_SOFA_BALAO = 15.95; // o balão sai antes do empurrão do mergulho (senão voa para fora pela borda)
const T_MERG = 15.9;

// ---------- camadas ----------
const vivo = (f: Fig, k: number, extra: Partial<Layer> = {}) => figura(f, T_AB, k, extra);
const VISITA = vivo(F_VISITA, 0.3, { swap: [[T_CASA, "visita-trava.png"], [T_COM, "visita-fala.png"]] });
const ROBSON = vivo(F_ROBSON, 1.1, { swap: [[T_QUE2, "robson-trava.png"]] });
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

// câmera em mundo; gente na calçada em d 10,23 (rosto da visita ≈ (350, −29), do Robson (−396, −43), do rapaz (−104, 150))
const C_VA: V2 = [190, 118], Z_VA = 2.9;      // visita à direita (rosto em ≈ (817, 760) de tela) e o rapaz do carreto à esquerda
const C_VA_ROSTO: V2 = [335, 0], Z_ROSTO = 4.8; // empurrão no rosto travado da visita («casa…»)
const C_RO: V2 = [-250, 60], Z_RO = 2.9;      // Robson à esquerda, o rapaz à direita
const DE: V2 = [-300, -73], Z_DE = 2.8;       // o rosto do Robson embaixo, o janelão inteiro em cima: daí mergulha
const camB: Key[] = [
  K(T_AB, [0, 0], 0),
  K(10.75, [20, -30], 0.6, 0, "o"),                   // aterrissa: continua o avanço do mergulho do plano A e assenta
  K(11.95, [25, -40], 0.75, 0, "io"),                 // a faixa parada e legível; a câmera só respira
  K(13.38, C_VA, Z_VA, 0, "io"),                      // a visita e o rapaz do carreto (ele avança com o carimbo em «Que»)
  K(13.66, [C_VA[0] + 6, C_VA[1] - 4], Z_VA + 0.1, 0, "l"),
  K(14.18, C_VA_ROSTO, Z_ROSTO, 0, "o"),              // ela trava em «casa…»: a câmera vai no rosto
  K(14.6, [C_VA[0] - 10, C_VA[1] + 6], Z_VA, 0, "o"), // «com parede»: recua e mostra o rapaz desistindo
  K(15.12, [C_VA[0] - 20, C_VA[1] + 10], Z_VA + 0.1, 0, "l"),
  K(15.48, C_RO, Z_RO, 0, "io"),                      // o Robson (o rapaz avança com o carimbo de novo)
  K(T_MERG, DE, Z_DE, 0, "io"),                       // sobe para o janelão
  // a janela enche o quadro exatamente no último quadro do plano (502, 16,733 s): o 503 já é o C, sem salto nem peitoril
  ...mergulhoJanela(T_MERG, (Math.ceil(T_BC * 30) - 1) / 30, DE, Z_DE, WIN, WIN_D, WIN_HP, 24).slice(1),
];
const sB: Shot = { a: T_AB, b: T_BC, fade: 0, focus: 10,
  atmos: { poeira: 10, seed: 3, de: T_AB },
  layers: [FONT, ...(FATIADA ? nitido(fatias(FACH)) : [{ ...BG(FACH.nome, 10, FACH.h, 0, FACH.W / FACH.H), sharp: true }]),
    vivo(F_TIAGO, 0.6, { sharp: true }), vivo(F_LIVIA, 1.7, { sharp: true }), // nítidos como na foto do corte (o fundo fatiado é nítido)
    ...(FATIADA ? [] : [caixa(FX0, FY0, FX1, FY1, 9.99, (w, h) => <Remendo w={w} h={h} />)]),
    caixa(TX - TW / 2, TY - TH / 2, TX + TW / 2, TY + TH / 2, D_FAIXA - 0.01, (w, h) => <Letreiro w={w} h={h} />),
    janelaG(SALA, C_NO_CORTE, WIN[0], WIN[1], WIN_D, WIN_HP, WIN_A, { moldura: "nenhuma" }),
    VISITA, ROBSON, KOMBI, DUDU,
    Balao("Que casa…", sobreCabeca(VISITA, { pose: "visita-trava" }), VISITA.d, T_QUE1, T_COM - 0.05, { lado: "dir", tamanho: 50 }),
    Balao("…com parede.", sobreCabeca(VISITA), VISITA.d, T_COM, T_FIM_VA + 0.12, { lado: "dir", tamanho: 54 }),
    Balao("Que sofá…", sobreCabeca(ROBSON, { pose: "robson-trava" }), ROBSON.d, T_QUE2, T_SOFA_BALAO, { lado: "esq" })],
  cam: camB };

export const SHOTS_B: Shot[] = [sB];
export const SHOTS = SHOTS_B; // para o conferidor de bordas
