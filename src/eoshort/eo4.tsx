// Capítulo 4 do Short da despachante (The Economics Of, terça 15/12/2026, em pé): T3 → FIM, o dilema e a volta ao quadro 0.
// D · a doca ao amanhecer (doca-v fatiado). Abre em [0, 0], z = 0, só a pintura por 0,3 s (é o que a janela do eo3 mostra).
//     «that customer wants every flight home»: o caminhão branco da chuva entra pela esquerda, freia e para diante da doca;
//     a câmera chega perto e pousa. «all year»: a câmera desce até a mesa de recebimento da doca, que estava abaixo do quadro
//     (prancheta com o contrato em branco, a mão do dono com a caneta pairando), e segura parada 3,5 s: «12 MONTHS» em «year»,
//     «$12,000 / A NIGHT» no fim de «year», «WOULD YOU SIGN?» em «his». Impacto em «Sign»: a caneta desce e para a um dedo da
//     linha da assinatura (a sombra dela quase encosta na ponta). Atrás, o fundo desfocado (cópias desfocadas das fatias
//     entram no lugar das nítidas enquanto a câmera desce e saem na volta: no corte, a doca é a pintura nítida da janela).
//     «and on the nights…»: a câmera recua até [0, 0], z = 0 (a mesa afunda para fora do quadro).
// S · a sala, de dentro da janela do meio até o QUADRO 0 exato: a vidraça do meio mostra a doca (com o caminhão parado) e
//     enche o quadro no corte; a câmera recua (o mergulho do eo3 ao contrário, mesma velocidade de zoom na emenda), o
//     amanhecer some da vidraça (volta a noite com o cargueiro), a despachante sobe para o lugar e, no último quadro,
//     câmera, camadas, foco e manchete são os do quadro 0. O relógio das camadas (clock) põe o último quadro no t = 0 da
//     respiração dela, e a ordem das camadas deixa a despachante na mesma posição de sorteio (6) que tem no quadro 0.
import React from "react";
import { Img, staticFile } from "remotion";
import { FRAME } from "../quempaga/motor";
import type { Key, Layer, Shot } from "../quempaga/motor";
import { F, K, clamp, medidas, mergulhoJanela } from "../quempaga/kit";
import { cena, fatias, nitido, Pf, Wc, janelaL, useNow, lin } from "../quempaga/camadas";
import type { V2 } from "../quempaga/camadas";
import { t, fim } from "./base";
import { T3, FIM, SALA, C0, Z0, CAM0, MANCHETE, despachante } from "./sala";
import { COR, ioC, outC } from "./pecas";
import type { NumDef } from "./pecas";
import MED4 from "./medidas-cap4.json";

medidas(MED4);

// ---------- tempos (da voz) ----------
const T_LIVRE = T3 + 0.3;                                   // 0,3 s só de pintura
const T_PARA = t("dilema", "flight");                       // o caminhão para
const T_POUSA = T_PARA + 0.1;                               // a câmera pousa nele
const T_DESCE = fim("dilema", "home") - 0.12;               // desce para a mesa
const T_YEAR = t("dilema", "year"), F_YEAR = fim("dilema", "year");
const T_MESA = T_YEAR - 0.12;                               // pousada na mesa, antes de «12 MONTHS»
const T_HIS = t("dilema", "his");                           // «WOULD YOU SIGN?»
const T_SIGN = t("dilema", "Sign");                         // impacto: a caneta desce
const F_DEAL = fim("dilema", "deal");                       // fim da pousada (3,48 s); os números saem
const T_C = Math.round((F_DEAL + 0.45) * 30) / 30;          // corte doca → sala (num quadro: sem quadro repetido)
const T_LAST = (Math.round(FIM * 30) - 1) / 30;             // o último quadro do filme
const TF0 = 52.85, TF1 = 53.3;                              // o amanhecer some da vidraça

// ---------- a doca ----------
// ds = 4º número de cada faixa de public/eoshort/prof/doca-v-prof.json; chão: (200–450, 690–1000) = p2, (500, 1100) = p3,
// (500, 1300) = p4; a cerca e o caminhão pintado atrás dela = p1 (fatias.py ponto)
export const DOCA = cena("doca-v", [40, 36.53, 19.86, 9.11, 6], 1024, 1536);
// o caminhão: pé (centro de baixo do recorte) em (205, 720) da pintura, 240 px de pintura de altura, logo à frente de p2;
// parado, a cabine termina em x ≈ 440, à esquerda da porta iluminada
const CAM_PE: V2 = [205, 720], CAM_PH = 240, D_CAM = 19.8;
const ENTRA = 470;                                           // px de tela em z = 0: começa com a cabine fora do quadro
const caminhao: Layer = Pf(DOCA, "eo4-caminhao", CAM_PE[0], CAM_PE[1], D_CAM, CAM_PH, {
  life: 0, shadow: false,
  mv: (tt) => ({ dx: -ENTRA * (1 - outC(lin(tt, T_LIVRE + 0.02, T_PARA))), rot: 0.7 * Math.sin(Math.PI * lin(tt, T_PARA - 0.05, T_PARA + 0.35)) }),
});

// ---------- a mesa da doca (abaixo do quadro em z = 0; entra quando a câmera desce) ----------
// A câmera pousada na mesa: alvo CL, avanço ZL. Cada peça é posta pelo lugar em que cai NA TELA com essa câmera
// (centro sx, sy e altura hs em px de tela) numa profundidade d: na pousada fica exatamente ali; em z = 0 (o 1º quadro e o
// corte para a sala) fica abaixo do quadro. A borda de baixo de p4 aguenta cy ≤ 144 + 96·z: por isso CL e ZL.
const CL: V2 = [0, 350], ZL = 2.25;
const naMesa = (sx: number, sy: number, d: number, hs: number) => {
  const k = (d - ZL) / F;
  return { x: ((CL[0] + (sx - 540) * k) * F) / d, y: ((CL[1] + (sy - 960) * k) * F) / d, h: (hs * k * F) / d, d, k };
};
// px de tela na pousada → unidades de camada (mv.dx/dy) na profundidade d
const emCamada = (px: number, d: number) => (px * (d - ZL)) / d;
const D_POD = 3.0, D_PRA = 2.97, D_MAO = 2.9;
// o pódio de recebimento (812 × 970): borda de cima do tampo na tela em 850, o friso de baixo do tampo em ≈ 1245
const P_POD = naMesa(540, 1410, D_POD, 1144);
const podio: Layer = { src: "eo4-podio.png", x: P_POD.x, y: P_POD.y, h: P_POD.h, d: D_POD, sharp: true };
// a prancheta com o contrato: 700 × 875 px de tela (de 375 a 1250, presilha incluída), apoiada no friso do tampo
const PR = { x0: 190, y0: 375, w: 700, h: 875 };
const P_PRA = naMesa(PR.x0 + PR.w / 2, PR.y0 + PR.h / 2, D_PRA, PR.h);
// a caneta: ponta em (440, 1040) da tela na pousada; em «Sign» desce 70 px (e 14 para a esquerda) e para 30 px acima da
// linha da assinatura (y 1140)
const PENA: V2 = [440, 1040], DESCE: V2 = [-14, 70], LINHA_Y = 1140;
const BANDA: V2 = [455, 965];                                // faixa escura dos termos na folha (px de tela na pousada)
const desce = (tt: number) => outC(lin(tt, T_SIGN, T_SIGN + 0.2));
// a mão (847 × 911, pena no canto (1, 10), a manga sai pelo canto de baixo à direita), 1,03× na tela
const MAO_K = 1.03, P_MAO = naMesa(PENA[0] - 1 * MAO_K + (847 * MAO_K) / 2, PENA[1] - 10 * MAO_K + (911 * MAO_K) / 2, D_MAO, 911 * MAO_K);
const mao: Layer = { src: "eo4-mao.png", x: P_MAO.x, y: P_MAO.y, h: P_MAO.h, d: D_MAO, sharp: true,
  mv: (tt) => ({ dx: emCamada(DESCE[0] * desce(tt), D_MAO), dy: emCamada(DESCE[1] * desce(tt), D_MAO) }) };

// prancheta: madeira, presilha de aço, folha creme com a linha da assinatura (o texto do contrato vem por cima, em NUMS)
const Prancheta: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), p = desce(NOW);
  // sombra da caneta na folha: longe e clara pairando, perto e escura quando a ponta para a um dedo do papel
  const nx = PENA[0] + DESCE[0] * p - PR.x0, ny = PENA[1] + DESCE[1] * p - PR.y0, off = 46 - 32 * p;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${PR.w} ${PR.h}`}>
      <defs>
        <linearGradient id="eo4-madeira" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8a5c36" /><stop offset="0.55" stopColor="#6a4426" /><stop offset="1" stopColor="#4e301a" />
        </linearGradient>
        <linearGradient id="eo4-aco" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eef1f4" /><stop offset="0.5" stopColor="#aab3bd" /><stop offset="1" stopColor="#6d7782" />
        </linearGradient>
        <linearGradient id="eo4-termos" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#24305a" /><stop offset="1" stopColor="#141b33" />
        </linearGradient>
        <linearGradient id="eo4-aurora" x1="0" y1="0" x2="1" y2="0.3">
          <stop offset="0" stopColor="rgba(255,150,110,.30)" /><stop offset="0.6" stopColor="rgba(255,190,150,.08)" /><stop offset="1" stopColor="rgba(255,190,150,0)" />
        </linearGradient>
      </defs>
      {/* sombra dura da prancheta no tampo */}
      <rect x={16} y={38} width={PR.w - 10} height={PR.h - 34} rx={26} fill="rgba(24,10,26,.42)" />
      <rect x={3} y={20} width={PR.w - 10} height={PR.h - 24} rx={26} fill="url(#eo4-madeira)" stroke="#2a1608" strokeWidth={6} />
      <rect x={30} y={55} width={PR.w - 64} height={PR.h - 95} rx={4} fill="#f7f1e3" stroke="#cdbf9f" strokeWidth={2} />
      {/* a faixa escura dos termos (tela y 455–965): o texto do contrato vem por cima, em NUMS; creme sobre papel creme não se lia */}
      <rect x={30} y={BANDA[0] - PR.y0} width={PR.w - 64} height={BANDA[1] - BANDA[0]} fill="url(#eo4-termos)" />
      <line x1={30} y1={BANDA[1] - PR.y0} x2={PR.w - 34} y2={BANDA[1] - PR.y0} stroke="#c9a24a" strokeWidth={4} />
      <rect x={30} y={55} width={PR.w - 64} height={PR.h - 95} rx={4} fill="url(#eo4-aurora)" />
      {/* a linha da assinatura e o «X» (nada mais escrito) */}
      <line x1={100} y1={LINHA_Y - PR.y0} x2={600} y2={LINHA_Y - PR.y0} stroke="#2b2622" strokeWidth={4} strokeLinecap="round" />
      <path d={`M 66 ${LINHA_Y - PR.y0 - 44} L 92 ${LINHA_Y - PR.y0 - 12} M 92 ${LINHA_Y - PR.y0 - 44} L 66 ${LINHA_Y - PR.y0 - 12}`} stroke="#2b2622" strokeWidth={6} strokeLinecap="round" />
      {/* sombra da caneta */}
      <ellipse cx={nx + off + 70} cy={ny + off * 0.55 + 48} rx={78} ry={8} transform={`rotate(35 ${nx + off + 70} ${ny + off * 0.55 + 48})`} fill={`rgba(40,26,20,${0.16 + 0.18 * p})`} />
      <circle cx={nx + off} cy={ny + off * 0.55} r={6 - 2 * p} fill={`rgba(40,26,20,${0.18 + 0.22 * p})`} />
      {/* presilha */}
      <rect x={225} y={0} width={250} height={76} rx={16} fill="url(#eo4-aco)" stroke="#2a2f36" strokeWidth={5} />
      <rect x={265} y={50} width={170} height={22} rx={8} fill="#5b6570" stroke="#2a2f36" strokeWidth={3} />
      <circle cx={350} cy={26} r={11} fill="#3b434c" />
    </svg>
  );
};
const prancheta: Layer = { html: <Prancheta w={PR.w * P_PRA.k * F / D_PRA} h={P_PRA.h} />, w: (PR.w * P_PRA.k * F) / D_PRA, h: P_PRA.h,
  x: P_PRA.x, y: P_PRA.y, d: D_PRA, sharp: true };

// ---------- fundo nítido × desfocado ----------
// O corte do eo3 e o corte para a sala pedem a pintura nítida (a janela é nítida); na mesa, o fundo desfocado. As cópias
// trocam de opacidade enquanto a câmera desce e enquanto ela recua.
const u = (tt: number) => ioC(lin(tt, T_DESCE + 0.05, T_MESA - 0.05)) * (1 - ioC(lin(tt, F_DEAL, T_C - 0.06)));
const NIT = nitido(fatias(DOCA)).map((l) => ({ ...l, mv: (tt: number) => ({ o: 1 - u(tt) ** 2 }) }));
const DES = fatias(DOCA).map((l) => ({ ...l, mv: (tt: number) => ({ o: 1 - (1 - u(tt)) ** 2 }) }));
// foco: no caminhão (19,8) → na mesa (3) → no caminhão de novo no corte; interpolado em 1/d
const foco = (tt: number) => {
  const a = ioC(lin(tt, T_DESCE, T_MESA)) - ioC(lin(tt, F_DEAL, T_C));
  return 1 / (1 / D_CAM + (1 / D_POD - 1 / D_CAM) * a);
};

// ---------- câmera da doca ----------
// a volta (F_DEAL → T_C) recua acelerando (s = τ³: no corte, a velocidade de zoom é a da saída da vidraça na sala) e
// levanta o olhar antes de recuar (cy ∝ (1 − s)³): numa linha reta a presilha da prancheta ainda aparecia 18 px na beirada
// de baixo no último quadro antes do corte
const volta: Key[] = Array.from({ length: 8 }, (_, i) => {
  const tau = (i + 1) / 8, s = tau ** 3;
  return [F_DEAL + tau * (T_C - F_DEAL), CL[0] * (1 - s), CL[1] * (1 - s) ** 3, ZL * (1 - s), 0, "l"] as Key;
});
const camD: Key[] = [
  K(T3, [0, 0], 0),
  K(T_LIVRE, [0, 0], 0, 0, "l"),
  K(T_POUSA, [-50, -200], 1.6, 0, "io"),     // chega perto do caminhão e da porta iluminada enquanto ele entra e freia
  K(T_DESCE, [-50, -200], 1.65, 0, "l"),     // segura 0,5 s
  K(T_MESA, CL, ZL, 0, "io"),                // desce até a mesa
  K(F_DEAL, CL, ZL, 0, "l"),                 // parada: os números, «WOULD YOU SIGN?», o impacto
  ...volta.slice(0, -1),
  K(T_C, [0, 0], 0, 0, "l"),                 // a pintura inteira (= a vidraça da sala no corte)
];
const sDoca: Shot = { a: T3, b: T_C, fade: 0, focus: foco, hits: [T_SIGN], cam: camD, layers: [...NIT, ...DES, caminhao, podio, prancheta, mao] };

// ---------- a sala: de dentro da vidraça do meio até o quadro 0 ----------
// a vidraça do meio da janela da sala: x 261–587, y 55–606 da pintura (montantes = p1, 20,56); a doca entra nela em 20,5
export const JANELA_DOCA = { px: [424, 330.5] as V2, ph: 551, a: 326 / 551, d: 20.5 };
const HP_J = (JANELA_DOCA.ph * SALA.h) / SALA.H;
const JC = Wc(SALA, JANELA_DOCA.px[0], JANELA_DOCA.px[1], JANELA_DOCA.d);
// o caminhão parado dentro da pintura da janela (mesma conta do Pf: pé no centro de baixo, altura em px da pintura; sem a
// sombra de figura que a Janela põe nos figs, como na doca)
const CPW = (CAM_PH * 1511) / 771;
const dentro = <Img src={staticFile(`${FRAME.dir}eo4-caminhao.png`)} maxRetries={10}
  style={{ position: "absolute", left: CAM_PE[0] - CPW / 2, top: CAM_PE[1] - CAM_PH, width: CPW, height: CAM_PH }} />;
// relógio das camadas: 0 no último quadro (a respiração da despachante sai igual à do quadro 0)
const L = (tt: number) => tt - T_LAST;
const janela: Layer = janelaL(DOCA, [], JC[0], JC[1], JANELA_DOCA.d, HP_J, JANELA_DOCA.a, {
  moldura: "nenhuma", dentro, to: L(TF1) + 0.02, mv: (lt) => ({ o: 1 - clamp((lt + T_LAST - TF0) / (TF1 - TF0)) }),
});
// câmera: o mergulho na vidraça ao contrário (rápida na saída, freando até parar em CAM0 no último quadro)
const ida = mergulhoJanela(T_C, T_LAST, C0, Z0, JC, JANELA_DOCA.d, HP_J, 8);
const camS: Key[] = [...ida.slice(1).reverse().map((k) => [T_C + T_LAST - k[0], k[1], k[2], k[3], k[4], "l"] as Key), CAM0(T_LAST, "l"), CAM0(FIM, "l")];
// foco: na vidraça (20,5) → nela (6) um pouco antes do fim, em 1/d
const focoS = (tt: number) => 1 / (1 / JANELA_DOCA.d + (1 / 6 - 1 / JANELA_DOCA.d) * ioC(lin(tt, T_C, T_LAST - 0.25)));
// ordem por profundidade: p0, p1, janela (20,5), p2, p3, p4, despachante → ela é a 7ª (índice 6), como no quadro 0
// ([FONT, p0…p4, despachante]); sem FONT aqui de propósito. A p2 só entra em 52,6 s: antes, a câmera está a menos de 2
// unidades dela e o conferidor acusa a beirada de cima no meio do quadro, mas a pegada do quadro na p2 tem 0 px com tinta
// até 52,9 s (a tinta da linha de cima da p2 é só a parede de monitores, x 904–1023); ela segue na lista (o índice da
// despachante não muda) e está inteira no último quadro
const SALA_F = fatias(SALA).map((l) => (l.fatia?.i === 2 ? { ...l, from: L(52.6) } : l));
const sSala: Shot = { a: T_C, b: FIM, fade: 0, focus: focoS, cam: camS, clock: L, layers: [...SALA_F, janela, despachante()] };

export const SHOTS: Shot[] = [sDoca, sSala];

// ---------- números (por cima do filme; câmera parada na mesa de T_MESA a F_DEAL) ----------
export const NUMS: NumDef[] = [
  { id: "eo4-meses", plano: "doca", tipo: "numero", t0: T_YEAR, corte: F_DEAL, txt: "12 MONTHS", s: 92, x: 540, y: 476, ancora: "centro" },
  { id: "eo4-noite", plano: "doca", tipo: "numero", t0: F_YEAR, corte: F_DEAL, txt: "$12,000", s: 170, x: 540, y: 577, ancora: "centro",
    apoio: { txt: "A NIGHT", s: 72, dy: 177 } },
  { id: "eo4-assina", plano: "doca", tipo: "numero", t0: T_HIS, corte: F_DEAL, txt: "WOULD YOU SIGN?", s: 72, x: 540, y: 870, ancora: "centro", cor: COR.amarelo },
  // a manchete do quadro 0 bate nos últimos 5 quadros e para em 1,0 no último
  ...MANCHETE((Math.round(FIM * 30) - 5) / 30, FIM + 1, true),
];
export const CLARAO: number[] = [T_SIGN];
