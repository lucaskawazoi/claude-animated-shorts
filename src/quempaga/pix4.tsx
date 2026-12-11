import { t, fim, SEC } from "./pix-base";
// Capítulo 4 do «Pix no CPF» (Quem Paga?, em pé, filme em camadas): FIM3 → fim da voz, e o laço de volta ao quadro 0.
// D · o arquivo (p10–p12), quase escuro (cen-escada, sem fatias). Quem narra sobe de baixo em «parte». O tubo do Pix desce até
//     o facho de luz; em «dedo-duro» ele cospe uma ficha e a lanterna acende em quem narra (impacto). «Faz anos que o banco diz
//     pra Receita…»: fichas «SOMA DO MÊS» (sem a palavra Pix) caem na gaveta «RECEITA FEDERAL», com a letra pequena. «Agora
//     adivinha onde ela vai olhar primeiro»: a lanterna vira para a gaveta, e acima dela aparece a frase da própria Receita,
//     «Movimentação financeira NÃO é sinônimo de renda!». p11: a avó e o rapaz do moletom entram pelos lados; «JUSTO» cai em
//     cima dele e «ROUBO» em cima dela, cada placa na sua palavra; a seta aponta os comentários em «Comenta» e a curtida em
//     «curte». p12: «Manda pra quem trabalha no CPF»: quem narra, de perto, aponta para quem assiste.
// L · o laço (de «antes» ao fim): corte para a tela do celular do salão, cheia; a câmera recua até a posição e a velocidade do
//     quadro 0, com o salão congelado no quadro 0 (Freeze nas camadas HTML, clock 0 nas outras). O último quadro emenda no 1º.
import React from "react";
import { Freeze } from "remotion";
import type { Key, Layer, Shot } from "./motor";
import { BG, K, outC, clamp } from "./kit";
import { cena, Wc, Pf, H, useNow, lin, FONT } from "./camadas";
import type { V2 } from "./camadas";
import { BALOO, pw, Hw, mvW, Placa as Pendurada } from "./pix-pecas";
import { FIM3 } from "./pix3";
import { LACO } from "./pix1";

// ---------- tempos ----------
const A4 = FIM3;
export const FIM4 = Math.round((SEC.p12.end + 0.1) * 30) / 30;
const T_PARTE = t("p10", "parte"), T_NINGUEM = t("p10", "ninguém"), T_DEDO = t("p10", "dedo-duro"), T_FAZ = t("p10", "Faz");
const F_MES = fim("p10", "mês"), T_AGORA = t("p10", "Agora"), T_ADIV = t("p10", "adivinha"), T_OLHAR = t("p10", "olhar");
const T_EAI = SEC.p11.start, T_JUSTO = t("p11", "justo"), T_ROUBO = t("p11", "roubo"), T_COMENTA = t("p11", "Comenta");
const T_CURTE = t("p11", "curte"), T_MANDA = t("p12", "Manda"), T_LOOP = t("p12", "antes") - 0.1;

// ---------- cena: a pintura inteira em d = 10 (1 unidade de mundo = 1 px de tela com a câmera em z = 0) ----------
const ESC = cena("cen-escada", [], 1024, 1536);
const D = 10, DG = 9.98; // a pintura fica em D; quem pisa, em DG (o tubo e a gaveta ficam entre as duas)
const P = (px: number, py: number, d = D): V2 => Wc(ESC, px, py, d);
// camada do tamanho da pintura, desenhada em px da pintura (viewBox 1024 × 1536)
const naPintura = (el: React.ReactNode, d: number, extra: Partial<Layer> = {}): Layer =>
  Hw(el, P(512, 768, d), d, pw(ESC, 1024, d), pw(ESC, 1536, d), 1024, 1536, { sharp: true, ...extra });
// a pintura cobre o quadro só com a câmera dentro destes limites (HB: 1600 × 2400 de tela em z = 0; o quadro, 1080 × 1920).
// Em z = 0,1 o quadro mostra da coluna 170 à 854 da pintura: tudo o que precisa ser lido fica nessa faixa
const lim = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const cabe = ([x, y]: V2, z: number): V2 => [lim(x, -260 - 54 * z, 260 + 54 * z), lim(y, -240 - 96 * z, 240 + 96 * z)];
const KC = (tt: number, p: V2, z: number, r = 0, e?: Key[5]) => K(tt, cabe(p, z), z, r, e);

// ---------- gente ----------
const NAR: [number, number, number] = [400, 1330, 620], AVO: [number, number, number] = [290, 1360, 440], MOL: [number, number, number] = [680, 1365, 470];
const sobe = (t0: number) => (tt: number) => ({ dy: (1 - outC(lin(tt, t0, t0 + 0.45))) * 1300 });
// entram pelo lado em t0 e saem pelo mesmo lado em «Manda» (quem narra fica sozinho apontando para quem assiste)
const entraDoLado = (t0: number, dir: number) => (tt: number) => ({ dx: dir * ((1 - outC(lin(tt, t0, t0 + 0.45))) + Math.pow(lin(tt, T_MANDA - 0.1, T_MANDA + 0.3), 2)) * 700 });
// em «E aí» quem narra anda até o meio (coluna 490) para os três caberem no quadro aberto
const NAR_X2 = 490, anda = (tt: number) => (NAR_X2 - NAR[0]) * 1.5625 * outC(lin(tt, T_EAI, T_EAI + 0.5));
const narrador = Pf(ESC, "a-anda", NAR[0], NAR[1], DG, NAR[2], { from: T_PARTE - 0.1, life: 1, shadow: true,
  mv: (tt) => ({ ...sobe(T_PARTE - 0.1)(tt), dx: anda(tt) }),
  swap: [[T_NINGUEM, "a-olhatras.png"], [T_DEDO, "a-aponta.png"], [T_FAZ + 0.2, "a-le.png"], [T_ADIV, "a-olhatras.png"], [T_EAI + 0.3, "a-pergunta.png"]] });
const avo = Pf(ESC, "d-grita", AVO[0], AVO[1], DG - 0.005, AVO[2], { from: T_EAI, to: T_MANDA + 0.35, life: 1, shadow: true, mv: entraDoLado(T_EAI, -1) });
const moletom = Pf(ESC, "c-grita", MOL[0], MOL[1], DG - 0.005, MOL[2], { from: T_EAI, to: T_MANDA + 0.35, life: 1, shadow: true, mv: entraDoLado(T_EAI, 1) });

// ---------- o tubo do Pix e as fichas ----------
const NOZ: V2 = [560, 560], GAV: V2 = [700, 950];
const Tubo: React.FC = () => {
  // o 1º quadro do capítulo é o último do mergulho (sem tubo): ele entra se desenhando do canto até o bico
  const NOW = useNow(), k = NOW >= T_DEDO ? Math.exp(-(NOW - T_DEDO) / 0.3) : 0, p = outC(lin(NOW, A4 + 0.15, T_PARTE + 0.45));
  const traco = { pathLength: 1, strokeDasharray: "1 1", strokeDashoffset: 1 - p };
  return (
    <svg width={1024} height={1536} viewBox="0 0 1024 1536">
      <path d={`M -40 160 C 260 150, 560 260, ${NOZ[0]} ${NOZ[1] - 40}`} fill="none" stroke="rgba(90,230,255,.35)" strokeWidth={70} strokeLinecap="round" {...traco} />
      <path d={`M -40 160 C 260 150, 560 260, ${NOZ[0]} ${NOZ[1] - 40}`} fill="none" stroke="#7befff" strokeWidth={34} strokeLinecap="round" opacity={0.85} {...traco} />
      <path d={`M -40 160 C 260 150, 560 260, ${NOZ[0]} ${NOZ[1] - 40}`} fill="none" stroke="#ffffff" strokeWidth={8} strokeLinecap="round" opacity={0.7} {...traco} />
      <rect x={NOZ[0] - 34} y={NOZ[1] - 46} width={68} height={52} rx={10} fill="#2c3946" stroke="#7befff" strokeWidth={6} opacity={clamp((p - 0.9) / 0.1)} transform={`scale(1) translate(0 ${-6 * k})`} />
      <circle cx={NOZ[0]} cy={NOZ[1] + 8} r={60 * k} fill="rgba(160,245,255,.55)" />
    </svg>
  );
};
// fichas: a 1ª sai em «dedo-duro»; as outras durante «Faz anos … no mês», cada uma em 0,6 s do bico à gaveta
const SAIDAS = [T_DEDO, ...[0, 1, 2, 3, 4].map((i) => T_FAZ + 0.35 + i * ((F_MES - T_FAZ - 0.9) / 4))];
const VALORES = ["R$ 6.240", "R$ 3.180", "R$ 9.870", "R$ 4.515", "R$ 7.300", "R$ 5.060"];
const Fichas: React.FC = () => {
  const NOW = useNow();
  return (
    <svg width={1024} height={1536} viewBox="0 0 1024 1536" style={{ overflow: "visible" }}>
      {SAIDAS.map((t0, i) => {
        const u = lin(NOW, t0, t0 + 0.6);
        if (NOW < t0 || u >= 1) return null;
        const x = NOZ[0] + (GAV[0] - NOZ[0]) * u, y = NOZ[1] + (GAV[1] - NOZ[1]) * u - 260 * Math.sin(Math.PI * u), r = -20 + 60 * u + i * 7;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
            <rect x={-82} y={-50} width={164} height={100} rx={8} fill="#fffdf4" stroke="#1c1a17" strokeWidth={3} />
            <text x={0} y={-12} textAnchor="middle" style={{ ...BALOO, fontSize: 26 }} fill="#5b6e62">SOMA DO MÊS</text>
            <text x={0} y={28} textAnchor="middle" style={{ ...BALOO, fontSize: 36 }} fill="#1c1a17">{VALORES[i]}</text>
          </g>
        );
      })}
    </svg>
  );
};

// ---------- a gaveta da Receita (atrás de quem pisa), a frase da Receita e a lanterna ----------
const Gaveta: React.FC = () => {
  const NOW = useNow(), n = SAIDAS.filter((t0) => NOW >= t0 + 0.6).length;
  return (
    <svg width={1024} height={1536} viewBox="0 0 1024 1536">
      <g transform={`translate(${GAV[0]} ${GAV[1]})`}>
        {Array.from({ length: n }, (_, i) => <rect key={i} x={-130 + i * 6} y={-28 - i * 9} width={250} height={60} rx={6} fill="#fffdf4" stroke="#7a6a4a" strokeWidth={3} transform={`rotate(${(i % 2 ? 3 : -4)})`} />)}
        <rect x={-170} y={0} width={340} height={200} rx={10} fill="#243530" stroke="#0d1512" strokeWidth={6} />
        <rect x={-130} y={30} width={260} height={84} rx={8} fill="#e8e2cf" stroke="#0d1512" strokeWidth={4} />
        <text x={0} y={70} textAnchor="middle" style={{ ...BALOO, fontSize: 38 }} fill="#1c1a17">RECEITA</text>
        <text x={0} y={104} textAnchor="middle" style={{ ...BALOO, fontSize: 38 }} fill="#1c1a17">FEDERAL</text>
        <text x={0} y={150} textAnchor="middle" style={{ ...BALOO, fontSize: 21 }} fill="#d9d2bd">acima de R$ 2.000 no mês</text>
        <text x={0} y={176} textAnchor="middle" style={{ ...BALOO, fontSize: 21 }} fill="#d9d2bd">bancos desde 2015 · fintechs desde 2025</text>
      </g>
    </svg>
  );
};
const Frase: React.FC = () => {
  const NOW = useNow(), k = clamp((NOW - T_ADIV - 0.1) / 0.15);
  return (
    <div style={{ ...BALOO, width: 1024, height: 1536, position: "relative" }}>
      <div style={{ position: "absolute", left: GAV[0] - 260, top: GAV[1] - 270, width: 400, boxSizing: "border-box", padding: "16px 20px", background: "#fffdf4", borderRadius: 6,
        color: "#1c1a17", boxShadow: "0 14px 30px rgba(0,0,0,.6)", textAlign: "center", opacity: k, transform: `rotate(-3deg) scale(${1 + 0.2 * (1 - outC(k))})` }}>
        <div style={{ fontSize: 34, lineHeight: 1.15 }}>«Movimentação financeira</div>
        <div style={{ fontSize: 34, lineHeight: 1.15 }}><span style={{ color: "#c0161b" }}>NÃO</span> é sinônimo de renda!»</div>
        <div style={{ fontSize: 22, lineHeight: 1.3, color: "#5b6e62", marginTop: 6 }}>Receita Federal, perguntas da e-Financeira</div>
      </div>
    </div>
  );
};
// lanterna: acende em quem narra em «dedo-duro», vira para a gaveta em «adivinha», apaga em «E aí»
const Lanterna: React.FC = () => {
  const NOW = useNow(), u = outC(lin(NOW, T_ADIV + 0.1, T_ADIV + 0.5)), o = clamp((NOW - T_DEDO) / 0.08) * (1 - clamp((NOW - T_EAI) / 0.3));
  const x = 400 + (GAV[0] + 10 - 400) * u, y = 1000 + (GAV[1] - 60 - 1000) * u;
  return (
    <div style={{ width: 1024, height: 1536, opacity: o, mixBlendMode: "screen",
      background: `radial-gradient(ellipse 300px 420px at ${x}px ${y}px, rgba(255,232,160,.62), rgba(255,220,140,.28) 55%, rgba(255,220,140,0) 100%)` }} />
  );
};

// ---------- p11: as duas placas e a seta ----------
const DP = DG - 0.03;
const placa = (txt: string, px: number, t0: number) =>
  Hw(<Pendurada txt={txt} t0={t0} sai={T_MANDA - 0.1} fs={84} />, P(px, 640, DP), DP, pw(ESC, 336, DP), pw(ESC, 240, DP), 420, 300, { from: t0, to: T_MANDA + 0.3 });
// a seta fica em ≈ 55 % (curtida) e 63 % (comentários) da altura, na borda direita, como os botões do Shorts
const Seta: React.FC = () => {
  const NOW = useNow(), curte = NOW >= T_CURTE, t0 = curte ? T_CURTE : T_COMENTA, y = curte ? 800 : 860, pulsa = 1 + 0.12 * Math.abs(Math.sin((NOW - t0) * 7));
  const k = outC(clamp((NOW - t0) / 0.2));
  return (
    <svg width={1024} height={1536} viewBox="0 0 1024 1536">
      <g transform={`translate(${690 + 30 * k} ${y}) scale(${0.72 * pulsa})`} opacity={k}>
        <polygon points="-80,-26 20,-26 20,-58 92,0 20,58 20,26 -80,26" fill="#ffd23f" stroke="#161616" strokeWidth={7} strokeLinejoin="round" />
        <text x={0} y={-74} textAnchor="middle" style={{ ...BALOO, fontSize: 46 }} fill="#ffffff" stroke="#000" strokeWidth={8} paintOrder="stroke">{curte ? "curte" : "comenta"}</text>
      </g>
    </svg>
  );
};

// ---------- câmera ----------
const N_CORPO = P(NAR[0], NAR[1] - NAR[2] * 0.55), N_CAB = P(NAR[0], NAR[1] - NAR[2] * 0.8), MEIO = P(590, 1040), N_CAB2 = P(NAR_X2, NAR[1] - NAR[2] * 0.8), C_ABERTO = P(512, 820), C_GAV = P(GAV[0] - 20, GAV[1] + 40); // a placa da gaveta fica acima da faixa da legenda (66–76 %)
const cam4: Key[] = [
  KC(A4, [0, 0], 0, 0),
  KC(T_NINGUEM + 0.3, N_CORPO, 0.8, 0, "io"),           // «a parte que ninguém vê»: chega perto
  KC(T_DEDO - 0.08, N_CORPO, 0.9, 0, "l"),
  KC(T_DEDO + 0.22, N_CAB, 2.1, -1.2, "o"),              // «dedo-duro»: soco, a lanterna e a ficha
  KC(T_FAZ - 0.05, N_CAB, 2.15, 0, "l"),
  KC(T_FAZ + 0.5, MEIO, 0.7, 0, "io"),                    // as fichas: do tubo para a gaveta
  KC(T_AGORA, MEIO, 0.75, 0, "l"),
  KC(T_ADIV + 0.4, C_GAV, 2.4, 0.6, "io"),               // «adivinha onde ela vai olhar»: a gaveta e a frase
  KC(T_EAI - 0.05, C_GAV, 2.45, 0, "l"),
  KC(T_EAI + 0.45, C_ABERTO, 0.1, 0, "io"),              // «E aí»: os três, as placas, a seta
  KC(T_MANDA - 0.05, C_ABERTO, 0.15, 0, "l"),
  KC(T_MANDA + 0.45, N_CAB2, 2.2, 0, "io"),               // «Manda pra quem trabalha no CPF»
  KC(T_LOOP + 0.05, N_CAB2, 2.3, 0, "l"),
];
const sD: Shot = {
  // o impacto vem depois de «dedo-duro», junto com o som
  a: A4, b: T_LOOP, fade: 0, hits: [fim("p10", "dedo-duro")], focus: D, cam: cam4, atmos: { poeira: 14, seed: 61 },
  layers: [FONT, { ...BG(ESC.nome, D, ESC.h, 0, ESC.W / ESC.H), sharp: true },
    naPintura(<Tubo />, D - 0.005), naPintura(<Gaveta />, D - 0.01, { from: T_FAZ - 0.3, to: T_EAI + 0.45, mv: (tt) => ({ o: 1 - clamp((tt - T_EAI) / 0.15) }) }),
    narrador, avo, moletom,
    naPintura(<Fichas />, DG - 0.05, { from: T_DEDO, to: F_MES + 0.2 }),
    naPintura(<Frase />, DG - 0.04, { from: T_ADIV, to: T_EAI + 0.3, mv: mvW(DG - 0.04, (tt) => ({ o: 1 - clamp((tt - T_EAI) / 0.15) })) }),
    placa("ROUBO", AVO[0] + 45, T_ROUBO), placa("JUSTO", MOL[0], T_JUSTO),
    naPintura(<Seta />, DG - 0.06, { from: T_COMENTA, to: T_MANDA }),
    naPintura(<Lanterna />, DG - 0.08, { from: T_DEDO, to: T_EAI + 0.35 })],
};

// ---------- o laço: o salão do quadro 0 ----------
// as camadas HTML leem o quadro do Remotion (useNow): o Freeze as segura no quadro 0; as outras usam o clock do plano
const congela = (L: Layer): Layer => (L.html ? { ...L, html: <Freeze frame={0}>{L.html}</Freeze> } : L);
const k0 = LACO.camS1;
const sL: Shot = {
  a: T_LOOP, b: FIM4, fade: 0, focus: 7.5, atmos: LACO.s1.atmos, clock: () => 0,
  cam: [K(T_LOOP, LACO.TELA_C, LACO.zTela, 0),
    // termina no mesmo trecho de câmera que abre o filme (chaves de −0,15 e 0,95 do salão), deslocado para FIM4: no último
    // quadro a câmera está onde e como estará no quadro 0
    K(FIM4 + k0[0][0], [k0[0][1], k0[0][2]], k0[0][3], k0[0][4], "io"), K(FIM4 + k0[1][0], [k0[1][1], k0[1][2]], k0[1][3], k0[1][4], k0[1][5])],
  // sem o tom do salão: o filtro dele (borrão 0 no quadro 0) segue a câmera do salão e sairia do quadro aqui
  layers: LACO.s1.layers.filter((L) => !(L.d === 60 && L.w === 1 && L.h === 1)).map(congela),
};

export const SHOTS: Shot[] = [sD, sL];
