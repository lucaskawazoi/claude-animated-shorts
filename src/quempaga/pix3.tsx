import { t, fim, SEC } from "./pix-base";
// Capítulo 3 do «Pix no CPF» (Quem Paga?, em pé, filme em camadas): SEC.p6.end + 0,85 → SEC.p9.end + 0,12. Tudo na repartição
// (fria), com a câmera que MOVE, POUSA E SEGURA em quem atua (decisão do Lucas, 10/12 16h21: pousa 0,5–3,5 s, travada no
// desfecho). Três planos colados no mesmo cenário (limite de camadas por plano), câmera única.
// A · pista 3 (p7): «PISTA 3» cai; quem narra sobe de baixo. Em «linha» a barra amarela e preta desce do teto e trava em
//     «corte» (impacto) acima da cabeça de todos; em «quatro» a placa «≈ R$ 4.583 por mês» acende em cima dela, e em «média»
//     a faixa diz «R$ 55 mil de faturamento no ano». Em «outubro» o carimbo «MUDOU EM OUTUBRO». «O que tão te passando»: entra
//     o papel da corrente («Encaminhada com frequência · R$ 3.375 por mês») e a caneta risca o número em «velho» (impacto).
//     «Abaixo da linha»: a manicure passa por baixo da barra sem parar; a etiqueta pendurada diz «psicólogo, advogado e médico
//     não têm essa linha» e vira «sem CNPJ até 31/12/2028» em «sem».
// B · a objeção (p8): chicote para o rapaz do moletom, que grita «é justo, a loja já paga» (placa); a câmera sobe às três
//     plaquinhas dos guichês, que acendem na palavra: «SIMPLES», «MEI · valor fixo», «CPF»; em «dez» o atendente bate o
//     carimbo e «10,5%» cai na placa do CPF (impacto), com a letra pequena no balcão. «Se você pode ser MEI…»: quem narra, de
//     perto, entrega a pergunta a quem assiste.
// C · quem paga (p9): plano aberto; «Você.»: a manicure olha as notas; a etiqueta «R$ 150» sobe em «subir» e o carimbo
//     «VOCÊ OU SEU CLIENTE» bate (impacto); «recebe: GOVERNO FEDERAL» cai no guichê do CPF; quem narra diz a tese de frente;
//     em «Imposto novo» a luz atrás do vidro do CPF apaga e mostra a escada do arquivo; em «existe» a câmera mergulha nela
//     (cen-escada, ninguém dentro), cheia em FIM3.
import React from "react";
import type { Key, Layer, Shot } from "./motor";
import { F, K, mergulhoJanela, outC, clamp } from "./kit";
import { cena, Wc, fatias, nitido, FONT, H, useNow, lin, janelaL, STAMPL, DIM, asp, pxc } from "./camadas";
import type { V2, Cena } from "./camadas";
import { BALOO, pw, mira, ponto, soma, mvW, Hw, Hz, Placa, borrao, duas } from "./pix-pecas";

// ---------- tempos (todos da narração; fixos só o começo e o fim) ----------
const A3 = SEC.p6.end + 0.85;
export const FIM3 = SEC.p9.end + 0.12;
const T_LINHA = t("p7", "linha"), T_CORTE = t("p7", "corte"), F_CORTE = fim("p7", "corte"), T_QUATRO = t("p7", "quatro");
const T_MEDIA = t("p7", "média"), T_FOI = t("p7", "Foi"), F_OUT = fim("p7", "outubro"), T_O = t("p7", "O");
const T_VELHO = t("p7", "velho"), F_VELHO = fim("p7", "velho"), T_ABAIXO = t("p7", "Abaixo"), T_FORA = t("p7", "fora");
const T_SEM = t("p7", "sem");
const T_B = SEC.p8.start, T_JUSTO = t("p8", "justo"), F_PAGA = fim("p8", "paga"), T_MAS = t("p8", "mas");
const T_SIMPLES = t("p8", "Simples"), T_MEI8 = t("p8", "MEI"), T_DEZ8 = t("p8", "dez"), F_MEIO8 = fim("p8", "meio");
const T_SE8 = t("p8", "Se"), T_AGORA = t("p8", "agora");
const T_C = SEC.p9.start, T_VOCE9 = t("p9", "Você"), T_PRECO = t("p9", "preço"), F_SUBIR = fim("p9", "subir");
const T_RECEBE = t("p9", "recebe"), T_IMP1 = t("p9", "Imposto"), T_IMP2 = t("p9", "Imposto", 2), T_EXISTE2 = t("p9", "existe", 2);
const T_DIVE = T_EXISTE2 - 0.15;

// ---------- cenas ----------
const REP = cena("cen-reparticao-guiche", [40, 28.42, 19.14, 14.19, 6.0], 1024, 1536);
const ESC = cena("cen-escada", [], 1024, 1536);
// fatias nítidas até o mergulho (o corte de entrada mostra a pintura como o painel do plenário mostrava); no mergulho, desfoque
const fundo = (c: Cena, tt: number): Layer[] => [...nitido(fatias(c)).map((l) => ({ ...l, to: tt })), ...fatias(c).map((l) => ({ ...l, from: tt, sharp: false }))];
// chão de quem pisa (fatias.py ponto): (300–744, 1040–1250) é a p3 (d 14,19); a parede dos guichês é a p0 (d 40)
const D_CH = 14.19 - 0.01;

// ---------- gente ----------
type Pose = [number, string][];
// pessoa de pé no ponto (px, py) da pintura; a troca de pose mantém a cabeça no x da âncora; sobe de baixo em `sobe`
const gente = (poses: Pose, px: number, py: number, ph: number, extra: Partial<Layer> & { sobe?: number; anda?: (tt: number) => number } = {}): Layer => {
  const { sobe, anda, ...resto } = extra;
  const P = Wc(REP, px, py, D_CH), Hh = pw(REP, ph, D_CH);
  const cab = (src: string) => -(DIM[src].head![0] - 0.5) * Hh * asp(src);
  const qual = (tt: number) => { let s = poses[0][1]; for (const [a, n] of poses) if (tt >= a) s = n; return s; };
  return {
    src: poses[0][1] + ".png", x: (P[0] * F) / D_CH, y: (P[1] * F) / D_CH, h: (Hh * F) / D_CH, d: D_CH, base: true, life: 1, shadow: true,
    swap: poses.slice(1).map(([a, n]) => [a, n + ".png"] as [number, string]),
    mv: mvW(D_CH, (tt) => ({ dx: cab(qual(tt)) + (anda ? anda(tt) : 0), dy: sobe !== undefined ? (1 - outC(lin(tt, sobe, sobe + 0.45))) * 1300 : 0 })),
    ...resto,
  };
};
const cabeca = (px: number, py: number, ph: number, fy = 0.16): V2 => Wc(REP, px, py - ph * (1 - fy), D_CH);
// quem narra (à esquerda), a manicure, o rapaz do moletom e o atendente (em frente ao guichê 4, o do CPF)
const NAR = { px: 330, py: 1180, ph: 470 }, MAN = { px: 560, py: 1150, ph: 430 }, MOL = { px: 800, py: 1185, ph: 490 };
const FUN = { px: 880, py: 1062, ph: 400 };
const NAR_POSES: Pose = [[0, "a-anda"], [T_LINHA, "a-aponta"], [T_O, "a-encara"], [T_SE8, "a-pergunta"], [T_IMP1, "a-encara"]];
const narrador = (de: number, ate: number, sobe?: number) => gente(NAR_POSES, NAR.px, NAR.py, NAR.ph, { from: de, to: ate, sobe });
// a manicure entra pela esquerda em «Abaixo» andando sem parar até o meio (balança a cada passo)
const MAN_X0 = -260, MAN_FIM = T_FORA + 0.5;
const andaMan = (tt: number) => -pw(REP, (MAN.px - MAN_X0) * (1 - outC(lin(tt, T_ABAIXO - 0.1, MAN_FIM))), D_CH);
const passo = (t0: number, t1: number) => (tt: number) => (tt > t0 && tt < t1 ? -Math.abs(Math.sin((tt - t0) * 9)) * 14 : 0);

// ---------- a linha de corte: barra amarela e preta pendurada do teto, com a placa do número e a etiqueta ----------
// px de projeto 2600 × 1100; com a câmera em z = 0, 1 px de projeto = 1 px de tela e o centro do projeto (1300, 550) cai em
// (540, 452) do quadro: a barra fica em 602–666 (31–35 % da altura, acima da cabeça de todos), a placa em 352–602, a
// etiqueta em 666–846
const D_BAR = 12, KB = D_BAR / F, BAR_C: V2 = [0, (452 - 960) * KB];
const bar = (x: number, y: number): V2 => [BAR_C[0] + (x - 1300) * KB, BAR_C[1] + (y - 550) * KB];
const Linha: React.FC = () => {
  const NOW = useNow();
  const cai = (1 - outC(lin(NOW, T_LINHA, T_CORTE + 0.02))) * -900, a = Math.max(0, NOW - T_CORTE);
  const sw = NOW >= T_CORTE ? 1.6 * Math.exp(-3 * a) * Math.sin(11 * a) : 0;
  const pop = (t0: number) => 1 + 0.25 * (1 - outC((NOW - t0) / 0.14));
  const tag = NOW >= T_ABAIXO, cnpj = NOW >= T_SEM, aTag = Math.max(0, NOW - T_ABAIXO), aC = Math.max(0, NOW - T_SEM);
  const rTag = 9 * Math.exp(-3 * aTag) * Math.sin(9 * aTag) + 6 * Math.exp(-3 * aC) * Math.sin(10 * aC) * (cnpj ? 1 : 0);
  const listra = "repeating-linear-gradient(-45deg, #ffd23f 0 46px, #161616 46px 92px)";
  return (
    <div style={{ width: 2600, height: 1100, position: "relative", transform: `translateY(${cai}px) rotate(${sw}deg)`, transformOrigin: "1300px -2000px" }}>
      {[260, 2340].map((x) => <div key={x} style={{ position: "absolute", left: x - 6, top: -1400, width: 12, height: 2100, background: "repeating-linear-gradient(#8a8f96 0 22px, #3c4046 22px 30px)" }} />)}
      {/* a placa em cima da barra: acende em «quatro»; a 2ª linha da faixa em «média» */}
      <div style={{ position: "absolute", left: 980, top: 448, width: 640, height: 252, borderRadius: 16, background: "#0d1a2a", border: "8px solid #ffd23f",
        boxShadow: "0 16px 40px rgba(0,0,0,.6)", boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        {NOW >= T_QUATRO ? (
          <div style={{ ...BALOO, textAlign: "center", color: "#ffe27a", transform: `scale(${pop(T_QUATRO)})`, textShadow: "0 0 18px rgba(255,200,60,.7)" }}>
            <div style={{ fontSize: 124, lineHeight: 1, whiteSpace: "nowrap" }}>≈ R$ 4.583</div>
            <div style={{ fontSize: 62, lineHeight: 1.1, color: "#ffffff", whiteSpace: "nowrap" }}>por mês</div>
          </div>
        ) : null}
      </div>
      <div style={{ position: "absolute", left: 0, top: 700, width: 2600, height: 64, background: listra, boxShadow: "0 10px 24px rgba(0,0,0,.55)", borderTop: "4px solid #111", borderBottom: "4px solid #111" }} />
      {NOW >= T_MEDIA ? (
        <div style={{ ...BALOO, position: "absolute", left: 870, top: 696, width: 860, height: 72, background: "#fff8de", border: "5px solid #161616", borderRadius: 10,
          boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44, color: "#161616", whiteSpace: "nowrap",
          opacity: clamp((NOW - T_MEDIA) / 0.08) }}>R$ 55 mil de faturamento no ano</div>
      ) : null}
      {/* a etiqueta pendurada: «psicólogo…» em «Abaixo», vira «sem CNPJ até 31/12/2028» em «sem» */}
      {tag ? (
        <div style={{ position: "absolute", left: 1230, top: 764, width: 420, height: 200, transform: `rotate(${rTag}deg)`, transformOrigin: "210px 0" }}>
          <svg width={420} height={50} style={{ position: "absolute", left: 0, top: 0 }}><line x1={210} y1={0} x2={210} y2={50} stroke="#3c4046" strokeWidth={6} /></svg>
          <div style={{ ...BALOO, position: "absolute", left: 0, top: 44, width: 420, height: 150, background: cnpj ? "#e8fff0" : "#fffdf4", border: `5px solid ${cnpj ? "#1a7a3e" : "#7a6a4a"}`,
            borderRadius: 12, boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#1c1a17",
            boxShadow: "0 12px 26px rgba(0,0,0,.5)", transform: `scale(${cnpj ? pop(T_SEM) : pop(T_ABAIXO)})` }}>
            {cnpj ? (
              <>
                <div style={{ fontSize: 64, lineHeight: 1, color: "#14692f", whiteSpace: "nowrap" }}>sem CNPJ</div>
                <div style={{ fontSize: 42, lineHeight: 1.15, whiteSpace: "nowrap" }}>até 31/12/2028</div>
              </>
            ) : (
              <>
                <div style={{ fontSize: 36, lineHeight: 1.15, whiteSpace: "nowrap" }}>psicólogo, advogado e médico</div>
                <div style={{ fontSize: 36, lineHeight: 1.15, whiteSpace: "nowrap" }}>não têm essa linha</div>
              </>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
};
const LINHA = Hw(<Linha />, BAR_C, D_BAR, 2600 * KB, 1100 * KB, 2600, 1100, { from: T_LINHA - 0.05 });
const T_SAI_LINHA = T_MAS + 0.35;   // a barra sobe na objeção (os guichês precisam do alto do quadro)
const LINHA_A = { ...LINHA, to: T_B };
const LINHA_B = { ...LINHA, from: T_B, to: T_SAI_LINHA + 0.5, mv: mvW(D_BAR, (tt) => ({ dy: -Math.pow(lin(tt, T_SAI_LINHA, T_SAI_LINHA + 0.45), 2) * 1600 })) };
const MUDOU = STAMPL("MUDOU EM OUTUBRO", bar(1300, 600)[0], bar(1300, 600)[1], D_BAR - 0.02, 560 * KB, F_OUT + 0.02, -7, { to: T_O + 0.3, mv: (tt) => ({ o: 1 - lin(tt, T_O, T_O + 0.25) }) }, 0.2);

// ---------- o papel da corrente, riscado em «velho» ----------
const Corrente: React.FC = () => {
  const NOW = useNow(), p = clamp((NOW - T_VELHO - 0.05) / 0.28);
  return (
    <div style={{ ...BALOO, width: 600, height: 300, boxSizing: "border-box", padding: "24px 34px", background: "#e7fbe1", borderRadius: 26, color: "#1b2a1f",
      boxShadow: "0 20px 46px rgba(0,0,0,.6)", position: "relative" }}>
      <div style={{ fontSize: 36, lineHeight: 1.1, color: "#5b6e62", whiteSpace: "nowrap" }}>↪↪ Encaminhada com frequência</div>
      <div style={{ fontSize: 40, lineHeight: 1.3, color: "#33443a", whiteSpace: "nowrap", marginTop: 10 }}>Limite no CPF:</div>
      <div style={{ fontSize: 92, lineHeight: 1.05, whiteSpace: "nowrap", position: "relative", display: "inline-block" }}>
        R$ 3.375<span style={{ fontSize: 50 }}> por mês</span>
        <div style={{ position: "absolute", left: -12, top: "50%", height: 14, width: `${p * 105}%`, background: "#d41e1e", borderRadius: 7, transform: "rotate(-4deg)" }} />
      </div>
    </div>
  );
};

// ---------- as plaquinhas dos guichês (penduradas na frente do vidro, na altura do balcão) ----------
const D_GUI = 19.0;
const GUI = [
  { px: 270, big: "SIMPLES", sub: "", on: T_SIMPLES },
  { px: 512, big: "MEI", sub: "valor fixo", on: T_MEI8 },
  { px: 744, big: "CPF", sub: "", on: T_DEZ8 },
];
const Guiche: React.FC<{ big: string; sub: string; on: number }> = ({ big, sub, on }) => {
  const NOW = useNow(), aceso = NOW >= on, k = aceso ? Math.exp(-(NOW - on) / 0.25) : 0;
  return (
    <div style={{ width: 300, height: 170, position: "relative" }}>
      <svg width={300} height={60} style={{ position: "absolute", left: 0, top: -60, overflow: "visible" }}>
        <line x1={70} y1={-900} x2={70} y2={60} stroke="#555c66" strokeWidth={5} /><line x1={230} y1={-900} x2={230} y2={60} stroke="#555c66" strokeWidth={5} />
      </svg>
      <div style={{ ...BALOO, position: "absolute", inset: 0, borderRadius: 14, background: aceso ? "#123a5e" : "#1a222c", border: `7px solid ${aceso ? "#ffd23f" : "#46505c"}`,
        boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: aceso ? "#fff" : "#7c8794",
        boxShadow: aceso ? `0 0 ${30 + 40 * k}px rgba(255,210,63,${0.5 + 0.4 * k}), 0 12px 30px rgba(0,0,0,.5)` : "0 12px 30px rgba(0,0,0,.5)",
        transform: `scale(${1 + 0.18 * k})` }}>
        <div style={{ fontSize: sub ? 70 : 76, lineHeight: 1, whiteSpace: "nowrap" }}>{big}</div>
        {sub ? <div style={{ fontSize: 40, lineHeight: 1.15, whiteSpace: "nowrap", color: aceso ? "#ffe27a" : "#7c8794" }}>{sub}</div> : null}
      </div>
    </div>
  );
};
const GUI_Y = 470;
const guiche = (g: (typeof GUI)[number]) => Hw(<Guiche big={g.big} sub={g.sub} on={g.on} />, Wc(REP, g.px, GUI_Y, D_GUI), D_GUI, pw(REP, 210, D_GUI), pw(REP, 119, D_GUI), 300, 170);
const CPF_P = Wc(REP, 744, GUI_Y, D_GUI);
const DEZ = STAMPL("10,5%", CPF_P[0] + pw(REP, 70, D_GUI), CPF_P[1] + pw(REP, 46, D_GUI), D_GUI - 0.02, pw(REP, 150, D_GUI), F_MEIO8 - 0.1, -10, {}, 0.42);
// a letra pequena, num papel colado na frente do balcão, embaixo do guichê do CPF
const Letrinha: React.FC = () => (
  <div style={{ ...BALOO, width: 380, height: 230, boxSizing: "border-box", padding: "16px 20px", background: "#fffdf4", borderRadius: 6, color: "#1c1a17",
    boxShadow: "0 10px 24px rgba(0,0,0,.55)", fontSize: 38, lineHeight: 1.2, textAlign: "center", whiteSpace: "nowrap" }}>
    <div>menos o imposto do que</div><div>comprar com nota;</div><div>algumas profissões com</div><div>30% ou 60% a menos</div>
  </div>
);
const LETRINHA = Hw(<Letrinha />, Wc(REP, 744, 880, 19.1), 19.1, pw(REP, 262, 19.1), pw(REP, 159, 19.1), 380, 230, { from: F_MEIO8 + 0.1 });

// ---------- p9: etiqueta de preço, carimbo, placa do governo, e o vidro do CPF que apaga (o portal) ----------
const Etiqueta: React.FC = () => {
  const NOW = useNow(), s = clamp((NOW - T_PRECO) / 0.35);
  return (
    <div style={{ width: 300, height: 260, position: "relative" }}>
      <div style={{ ...BALOO, position: "absolute", left: 0, top: 120, width: 300, height: 130, borderRadius: "16px 60px 60px 16px", background: "#fff3c4",
        border: "6px solid #8a6414", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 84, color: "#1c1a17",
        transform: `translateY(${-90 * outC(s)}px)` }}>R$ 150</div>
      {s > 0 ? <svg width={120} height={150} style={{ position: "absolute", left: 250, top: 70 - 90 * outC(s), opacity: s }}>
        <polygon points="60,0 115,70 80,70 80,150 40,150 40,70 5,70" fill="#d41e1e" stroke="#5a0a0a" strokeWidth={5} />
      </svg> : null}
    </div>
  );
};
// a janela do guichê do meio (pintura 380–644 × 516–770; o vidro e o que se vê por ele são a p1, d 28,42; o do CPF fica longe demais para a câmera chegar sem
// mostrar a beirada da fatia da frente): a luz de trás apaga em «Imposto novo» e no meio dela fica a escada do arquivo, numa
// janela em pé (9:16) na escala do plano seguinte. A plaquinha «MEI» já subiu; a manicure foi pagar no guichê do CPF.
const D_PORT = 28.42 - 0.03, PORT_C = Wc(REP, 512, 643, D_PORT), PORT_HP = 254 * pxc(REP) * (D_PORT / 28.42), T_APAGA = T_IMP2 + 0.1;
const Vidro: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), o = 0.97 * outC(lin(NOW, T_APAGA, T_APAGA + 0.45));
  return <div style={{ width: w, height: h, background: `rgba(2,5,10,${o})`, boxShadow: `0 0 ${40 * o}px ${12 * o}px rgba(60,110,200,${0.35 * o})` }} />;
};

// ---------- câmera ----------
// limites medidos das fatias (bordas.json): a p4 (d 6) encosta embaixo e dos lados, a p2 (d 19,14) e a p1 (d 28,42) em cima:
// |cx| ≤ 156 + 54 z e −460 − 96 z ≤ cy ≤ 144 + 96 z enquanto z < 5,7 (com 6 px de folga). Toda chave passa por cabe(): a
// interpolação entre duas chaves dentro desses limites fica dentro deles (região convexa, mesma curva nos três eixos)
const cabe = ([x, y]: V2, z: number): V2 => z >= 5.7 ? [x, y] : [Math.max(-150 - 54 * z, Math.min(150 + 54 * z, x)), Math.max(-454 - 96 * z, Math.min(138 + 96 * z, y))];
const KC = (tt: number, p: V2, z: number, r = 0, e?: Key[5]) => K(tt, cabe(p, z), z, r, e);
const NAR_CAB = cabeca(NAR.px, NAR.py, NAR.ph), MAN_CAB = cabeca(MAN.px, MAN.py, MAN.ph, 0.23), MOL_CAB = cabeca(MOL.px, MOL.py, MOL.ph, 0.1);
const PLACA3 = Wc(REP, 600, 400, 26), C_PLACA = mira(PLACA3, 26, 0.9, 0.6, 0.3);
const SIGN_P = bar(1300, 575);
const Z_SIGN = 1.8, C_SIGN = mira(SIGN_P, D_BAR, Z_SIGN, 0.56, 0.3);
const Z_CARIMBO = 2.6, C_CARIMBO = mira(SIGN_P, D_BAR, Z_CARIMBO, 0.5, 0.34);
const Z_FLY = 2.2, C_FLY = mira(NAR_CAB, D_CH, Z_FLY, 0.27, 0.42), D_FLY = 11, FLY_P = ponto([C_FLY[0], C_FLY[1], Z_FLY], D_FLY, 0.64, 0.47);
const Z_MAN = 1.3, C_MAN0 = mira(Wc(REP, 150, 900, D_CH), D_CH, Z_MAN, 0.5, 0.45), C_MAN1 = mira(soma(MAN_CAB, [0, 120]), D_CH, Z_MAN, 0.45, 0.47);
const Z_CNPJ = 1.9, C_CNPJ = mira(MAN_CAB, D_CH, Z_CNPJ, 0.42, 0.52);
const Z_MOL = 1.6, C_MOL = mira(MOL_CAB, D_CH, Z_MOL, 0.6, 0.38);
const Z_GUI = 1.4, gui = (px: number) => mira(Wc(REP, px, GUI_Y, D_GUI), D_GUI, Z_GUI, 0.5, 0.3);
const Z_CPF = 2.0, C_CPF = mira(Wc(REP, 760, 640, D_GUI), D_GUI, Z_CPF, 0.5, 0.42);
const Z_N8 = 2.7, C_N8 = mira(NAR_CAB, D_CH, Z_N8, 0.42, 0.36);
const Z_WIDE = 0.35, C_WIDE: V2 = [0, 30];
const Z_M9 = 2.0, C_M9 = mira(MAN_CAB, D_CH, Z_M9, 0.4, 0.5);
const Z_GOV = 1.5, C_GOV = mira(Wc(REP, 800, 600, D_GUI), D_GUI, Z_GOV, 0.5, 0.4);
const Z_N9 = 2.5, C_N9 = mira(NAR_CAB, D_CH, Z_N9, 0.45, 0.36);
const Z_PORT = 1.2, C_PORT = mira(PORT_C, D_PORT, Z_PORT, 0.5, 0.42);
export const cam3: Key[] = [
  KC(A3, [0, 0], 0, 0),
  KC(A3 + 0.9, C_PLACA, 0.9, -0.8, "io"),         // «PISTA 3»; quem narra sobe de baixo
  KC(T_LINHA, soma(C_PLACA, [0, 20]), 1.0, 0, "l"),
  KC(T_CORTE + 0.25, soma(C_SIGN, [0, 40]), Z_SIGN - 0.3, 0.6, "o"),       // a barra desce e trava em «corte»
  KC(T_QUATRO, C_SIGN, Z_SIGN, 0, "io"),                                    // pousa na placa e em quem aponta
  KC(T_FOI - 0.05, soma(C_SIGN, [4, -3]), Z_SIGN + 0.05, 0, "l"),
  KC(T_FOI + 0.45, C_CARIMBO, Z_CARIMBO, 0, "o"),                           // aproxima: o carimbo de outubro
  KC(T_O - 0.1, soma(C_CARIMBO, [3, 2]), Z_CARIMBO + 0.05, 0, "l"),
  KC(T_O + 0.4, C_FLY, Z_FLY, -0.5, "o"),                                    // o papel da corrente e quem encara
  KC(F_VELHO + 0.3, soma(C_FLY, [-4, 0]), Z_FLY + 0.05, 0, "l"),
  KC(T_ABAIXO + 0.15, C_MAN0, Z_MAN, 0, "io"),                              // segue a manicure por baixo da barra
  KC(MAN_FIM, C_MAN1, Z_MAN, 0, "io"),
  KC(T_SEM + 0.2, C_CNPJ, Z_CNPJ, 0, "o"),                                   // pousa: «sem CNPJ»
  KC(T_B + 0.05, soma(C_CNPJ, [3, 2]), Z_CNPJ + 0.05, 0, "l"),
  KC(T_B + 0.45, C_MOL, Z_MOL, 1.2, "o"),                                     // chicote para o rapaz do moletom
  KC(F_PAGA + 0.2, soma(C_MOL, [-3, 0]), Z_MOL + 0.05, 0, "l"),
  KC(T_SIMPLES, gui(270), Z_GUI, 0, "io"),                                     // sobe aos guichês, que acendem na palavra
  KC(T_MEI8 + 0.1, gui(512), Z_GUI, 0, "io"),
  KC(T_DEZ8, C_CPF, Z_CPF, 0, "io"),                                           // pousa: o carimbo do CPF
  KC(T_SE8 - 0.3, soma(C_CPF, [3, 2]), Z_CPF + 0.05, 0, "l"),
  KC(T_SE8 + 0.15, C_N8, Z_N8, 0, "o"),                                        // quem narra entrega a pergunta
  KC(T_C - 0.05, soma(C_N8, [-2, 0]), Z_N8 + 0.05, 0, "l"),
  KC(T_C + 0.6, C_WIDE, Z_WIDE, 0, "io"),                                      // «Então, quem paga?»: aberto
  KC(T_VOCE9 + 0.25, C_M9, Z_M9, 0, "o"),                                      // pousa: a manicure, o preço, o carimbo
  KC(T_RECEBE - 0.15, soma(C_M9, [3, 0]), Z_M9 + 0.05, 0, "l"),
  KC(T_RECEBE + 0.4, C_GOV, Z_GOV, 0, "o"),                                    // «recebe: GOVERNO FEDERAL»
  KC(T_IMP1 - 0.2, soma(C_GOV, [-3, 0]), Z_GOV + 0.05, 0, "l"),
  KC(T_IMP1 + 0.25, C_N9, Z_N9, 0, "o"),                                       // a tese, de frente
  KC(T_IMP2, soma(C_N9, [2, 0]), Z_N9 + 0.05, 0, "l"),
  KC(T_IMP2 + 0.5, C_PORT, Z_PORT, 0, "io"),                                    // o vidro do CPF apaga
  KC(T_DIVE, soma(C_PORT, [0, 4]), Z_PORT + 0.1, 0, "l"),
  ...mergulhoJanela(T_DIVE, FIM3 - 0.03, soma(C_PORT, [0, 4]), Z_PORT + 0.1, PORT_C, D_PORT, PORT_HP, 11)
    .slice(1).map((k, i, a) => [k[0], k[1], k[2], k[3], 2.2 * Math.sin((Math.PI * (i + 1)) / (a.length + 1)), "l"] as Key),
];
const foco = (tt: number) => (tt >= T_DIVE ? borrao(cam3, D_PORT, T_DIVE, FIM3 - 0.03, 3)(tt) : D_CH);

// ---------- planos ----------
const T_AB = T_B, T_BC = T_C;
const sA: Shot = {
  a: A3, b: T_AB, fade: 0, hits: [T_CORTE, T_VELHO], focus: foco, cam: cam3,
  atmos: { poeira: 16, seed: 41, de: A3 },
  layers: [FONT, ...fundo(REP, T_DIVE),
    Hw(<Placa txt="PISTA 3" t0={A3 + 0.03} sai={T_LINHA - 0.35} />, PLACA3, 26, pw(REP, 269, 26), pw(REP, 192, 26), 420, 300, { from: A3 + 0.03, to: T_LINHA + 0.1 }),
    LINHA_A, MUDOU,
    narrador(A3 + 0.35, T_AB, A3 + 0.35),
    Hz(<Corrente />, FLY_P, D_FLY, 600, 300, Z_FLY, {
      from: T_O, to: T_ABAIXO,
      mv: mvW(D_FLY, (tt) => { const q = 1 - outC(lin(tt, T_O, T_O + 0.22)), e = Math.pow(lin(tt, T_ABAIXO - 0.35, T_ABAIXO), 2); return { dx: q * 160 + e * 200, dy: q * 60 - e * 160, rot: -3 + q * 14 - e * 10, o: 1 - e }; }) }),
    gente([[0, "g-comemora"]], MAN.px, MAN.py, MAN.ph, { from: T_ABAIXO - 0.1, to: T_AB, anda: andaMan, life: 0,
      mv: mvW(D_CH, (tt) => ({ dx: -(DIM["g-comemora"].head![0] - 0.5) * pw(REP, MAN.ph, D_CH) * asp("g-comemora") + andaMan(tt), dy: passo(T_ABAIXO - 0.1, MAN_FIM)(tt) })) }),
  ],
};
const sB: Shot = {
  a: T_AB, b: T_BC, fade: 0, hits: [T_JUSTO, T_DEZ8], focus: foco, cam: cam3,
  atmos: { poeira: 16, seed: 41, de: A3 },
  layers: [FONT, ...fundo(REP, T_DIVE), LINHA_B,
    narrador(T_AB, T_BC),
    gente([[0, "g-comemora"], [T_MAS, "g-hesita"], [T_AGORA, "g-comemora"]], MAN.px, MAN.py, MAN.ph, { from: T_AB, to: T_BC }),
    gente([[0, "c-grita"]], MOL.px, MOL.py, MOL.ph, { from: T_B - 0.15, to: T_SIMPLES, life: 1,
      mv: mvW(D_CH, (tt) => ({ dx: -(DIM["c-grita"].head![0] - 0.5) * pw(REP, MOL.ph, D_CH) * asp("c-grita") + pw(REP, 420, D_CH) * (1 - outC(lin(tt, T_B - 0.15, T_B + 0.3))) + pw(REP, 600, D_CH) * Math.pow(lin(tt, T_MAS + 0.3, T_SIMPLES), 2) })) }),
    Hw(<Placa txt="A LOJA JÁ PAGA" sub="É JUSTO:" t0={T_JUSTO - 0.12} sai={T_MAS + 0.2} fs={74} />, soma(MOL_CAB, [-pw(REP, 250, D_CH), -pw(REP, 140, D_CH)]), D_CH - 0.3,
      pw(REP, 269, D_CH - 0.3), pw(REP, 192, D_CH - 0.3), 420, 300, { from: T_JUSTO - 0.12, to: T_MAS + 0.6 }),
    gente([[0, "f-linha"], [T_DEZ8 - 0.08, "f-carimba"]], FUN.px, FUN.py, FUN.ph, { from: T_MAS, to: T_BC, sobe: T_MAS }),
    ...GUI.map(guiche), DEZ, LETRINHA,
  ],
};
const sC: Shot = {
  a: T_BC, b: FIM3, fade: 0, hits: [F_SUBIR], focus: foco, cam: cam3,
  atmos: { poeira: 16, seed: 41, de: A3 },
  layers: [FONT, ...fundo(REP, T_DIVE),
    narrador(T_BC, FIM3),
    gente([[0, "g-comemora"], [T_VOCE9 - 0.05, "g-sobra"]], MAN.px, MAN.py, MAN.ph, { from: T_BC, anda: (tt) => pw(REP, 230, D_CH) * outC(lin(tt, T_RECEBE - 0.2, T_RECEBE + 0.9)) }),
    gente([[0, "f-carimba"]], FUN.px, FUN.py, FUN.ph, {}),
    ...GUI.map(guiche).map((L) => ({ ...L, to: T_IMP2 })), { ...DEZ, to: T_IMP2 },
    Hz(<Etiqueta />, ponto([C_M9[0], C_M9[1], Z_M9], 12.5, 0.72, 0.5), 12.5, 300, 260, Z_M9, { from: T_VOCE9 + 0.2, to: T_RECEBE + 0.2,
      mv: mvW(12.5, (tt) => ({ o: clamp(lin(tt, T_VOCE9 + 0.2, T_VOCE9 + 0.4)) * (1 - lin(tt, T_RECEBE - 0.1, T_RECEBE + 0.2)) })) }),
    STAMPL("VOCÊ OU SEU CLIENTE", ...ponto([C_M9[0], C_M9[1], Z_M9], 10.5, 0.5, 0.25), 10.5, ((10.5 - Z_M9) * 900) / F, F_SUBIR, -8, { to: T_RECEBE + 0.3, mv: (tt) => ({ o: 1 - lin(tt, T_RECEBE, T_RECEBE + 0.3) }) }, 0.16),
    Hw(<Placa txt="GOVERNO FEDERAL" sub="recebe:" t0={T_RECEBE} sai={T_IMP1 - 0.1} fs={64} />, Wc(REP, 800, 380, 17), 17, pw(REP, 269, 17), pw(REP, 192, 17), 420, 300, { from: T_RECEBE, to: T_IMP1 + 0.3 }),
    H((w, h) => <Vidro w={w} h={h} />, PORT_C[0], PORT_C[1], D_PORT + 0.01, pw(REP, 264, D_PORT + 0.01), pw(REP, 254, D_PORT + 0.01), { from: T_APAGA }),
    ...duas(janelaL(ESC, [], PORT_C[0], PORT_C[1], D_PORT, PORT_HP, 9 / 16, { moldura: "nenhuma", from: T_APAGA,
      mv: (tt) => ({ o: clamp(lin(tt, T_APAGA + 0.1, T_APAGA + 0.45)) }) }), T_DIVE),
  ],
};

export const SHOTS: Shot[] = [sA, sB, sC];
