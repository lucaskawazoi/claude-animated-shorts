// Capítulo 6 de «O 13º e o governo» (QP1812 v4, 18/12): 64,2526 → 73,131 (p6 de «Ninguém» a «lei.» + a pausa). Linha 7 do
// plano.md. Um plano só, no cofre (cen-cofre, o mais escuro). A lente: o governo tira, todo mundo perde; nada de «roubo».
//   64,25  entra no cofre em z = 0, sem ninguém (o cap. 5 mergulha num portal que mostra isto); a câmera pousa 0,3 s.
//   64,56  F (o governo) sobe ao lado da boca do cofre com uma cédula de R$ 20 (por código, cobre a nota verde do recorte);
//          a câmera vai até ele. 64,84 «perguntou»: E, o motoboy, chega pela esquerda protestando (e-grita), tarde: 64,95 F
//          joga a cédula no tubo de dinheiro e 65,2 a porta redonda de dentro (por código) começa a girar para fechar.
//   65,77  «queria»: F lê o papel dele (f-le).  66,39 «parte.»: a porta bate e o volante dela gira (tranca).
//   66,88  «Se fosse»: F sai pela direita; a câmera recua para E (à esquerda) e o envelope «2ª PARCELA · 13º» sobe para a
//          lente (preso à tela, 42–62% da altura); E olha o holerite (q-e-holerite).
//   O MESMO GESTO, DOIS RÓTULOS (a mão por código vem do alto à direita, pinça a cédula na boca do envelope, sobe, arranca):
//   67,37  «vizinho»: manga xadrez (vermelha, não a azul do patrão B) com a etiqueta «VIZINHO»; 67,84 «tirando»: puxa a
//          cédula e E protesta (e-grita); 68,56 «salário,»: arranca e sai.  69,19 «você chamava»: E liga (e-celular);
//          69,79 «polícia.»: o cartão «POLÍCIA · 190» pula acima de E e o giroflex pisca azul e vermelho na tela.
//   70,33  respiro: a imagem para inteira (a sirene curta toca), até 70,84.
//   70,84  «Quando»: o cartão e a luz somem; E volta ao holerite; a mesma mão volta de terno cinza com a etiqueta «GOVERNO»;
//          71,24 «governo,»: puxa a cédula (E protesta igual); 71,72 arranca.  71,74 «chamam»: o papel «LEI» cai em cima do
//          envelope; o carimbo de madeira desce e 72,12 «lei.» (impacto) bate «CHAMAM DE LEI» em vermelho (47–60% da
//          altura), parado e legível até 72,83.
//   72,50  a porta redonda do cofre se abre e mostra o caixa do mercado (cen-mercado-caixa) no buraco do cofre;
//   72,83  mergulho no buraco, ancorado no fim; o papel e o envelope caem pela lente; no último quadro (73,10) a janela enche
//          o quadro = cen-mercado-caixa em z = 0, sem gente (abertura do cap. 7).
import React from "react";
import { Img, staticFile } from "remotion";
import { FRAME, camAt } from "./motor";
import type { Key, Layer, Mv, Shot } from "./motor";
import { PALAVRAS } from "./trz-base";
import { F, K, clamp, outC, mergulhoJanela } from "./kit";
import { cena, fatias, nitido, Wc, useNow, lin, DIM, asp, FONT } from "./camadas";
import type { Cena, V2 } from "./camadas";
import { BALOO, pw, mira, mvW, Hw } from "./pix-pecas";
import BORDAS from "./bordas.json";

// =====================================================================================================================
// tempos
// =====================================================================================================================
export const A6 = 64.2526, FIM6 = 73.131;
// as palavras deste trecho (a 1ª vez depois do começo do capítulo: «parte», «salário», «governo» e «lei» já aparecem
// antes no p6, e o t() do trz-base contaria aquelas)
const limpa = (w: string) => w.toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "");
const pal = (p: string, n = 1) => {
  const w = PALAVRAS.filter((x) => x.start >= 64.2526 - 0.01 && x.start < 73.131 && limpa(x.text) === limpa(p))[n - 1];
  if (!w) throw new Error(`trz6: «${p}» (${n}ª) não está no capítulo`);
  return w;
};
const t = (p: string, n = 1) => pal(p, n).start, fim = (p: string, n = 1) => pal(p, n).end;
const T_NING = t("Ninguém"), T_PERG = t("perguntou"), T_QUERIA = t("queria"), T_PARTE = t("parte.");
const T_SE = t("Se", 2), T_VIZ = t("vizinho"), T_TIR = t("tirando"), T_SAL = t("salário,");
const T_CHAMAVA = t("você", 2), T_POL = t("polícia."), F_POL = fim("polícia.");
const T_QUANDO = t("Quando"), T_GOV = t("governo,"), F_GOV = fim("governo,"), T_CHAMAM = t("chamam"), T_LEI = t("lei.");
// a coreografia
const T_F = A6 + 0.31;                 // F sobe (depois dos 0,3 s vazios)
const T_E = T_PERG;                    // E chega pela esquerda
const T_JOGA = T_NING + 0.58;          // a cédula sai da mão de F e voa para o tubo
const T_CAI = T_JOGA + 0.45;           // chega ao tubo e some
const T_FECHA = T_JOGA + 0.25;         // a porta de dentro começa a girar para fechar
const T_BATE = T_PARTE;                // a porta bate em «parte.» e o volante tranca
const T_SAI = T_SE;                    // F sai pela direita; a câmera recua; o envelope sobe
const T_ENV = T_SE, T_ENV1 = T_SE + 0.36;
const R0 = F_POL + 0.03, R1 = T_QUANDO; // o respiro: a imagem para inteira
const T_PAPEL = T_CHAMAM, T_ABRE = T_LEI + 0.38;     // o papel «LEI» cai; a porta do cofre se abre
const T_FDV = Math.floor(FIM6 * 30) / 30;           // o mergulho termina no último quadro do capítulo (73,100)
const T_DV0 = T_FDV - 0.27;                         // e começa ≈ 0,3 s antes do fim (o carimbo ficou ≥ 0,6 s parado)
// tempo das peças HTML no respiro (as camadas leem o relógio do plano, que também para)
const congela = (tt: number) => (tt >= R0 && tt < R1 ? R0 : tt);

// =====================================================================================================================
// cenas e limites da câmera (fatias: 4º número de cada faixa do <cen>-prof.json)
// =====================================================================================================================
const COF = cena("cen-cofre", [40, 38.65, 29.9, 15.99, 6.0], 1024, 1536);
const MER = cena("cen-mercado-caixa", [40, 30.86, 11.55, 7.29, 6.0], 1024, 1536);
const fundo = (c: Cena, tt: number): Layer[] => [...nitido(fatias(c)).map((l) => ({ ...l, to: tt })), ...fatias(c).map((l) => ({ ...l, from: tt, sharp: false }))];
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
// câmera para o ponto (px, py) da pintura, na profundidade d, cair na fração (fx, fy) do quadro, com a câmera em z
const kc = (tt: number, px: number, py: number, d: number, z: number, fx = 0.5, fy = 0.5, e?: Key[5]): Key =>
  K(tt, cabe(COF, mira(Wc(COF, px, py, d), d, z, fx, fy), z), z, 0, e);

// =====================================================================================================================
// gente (cópia do dec6, com entrada pela esquerda e saída andando): pé no ponto (px, py) da pintura, ph px de pintura de
// altura; a troca de pose mantém a cabeça no x da âncora
// =====================================================================================================================
const hx = (src: string) => DIM[src].head?.[0] ?? 0.5;
type Pose = [number, string][];
type P3 = [number, number, number];
type Gente = Partial<Layer> & { pop?: number; entra?: [number, number]; sai?: [number, number] };
const popDy = (c: Cena, ph: number, d: number, pop: number, tt: number) => {
  const pu = lin(tt, pop, pop + 0.32);
  return (1 - outC(pu)) * pw(c, ph * 0.5, d) - Math.sin(Math.PI * pu) * pw(c, 30, d);
};
const gente = (c: Cena, poses: Pose, [px, py, ph]: P3, d: number, o: Gente = {}): Layer => {
  const { pop, entra, sai, ...resto } = o;
  const P = Wc(c, px, py, d), Hh = pw(c, ph, d), k = (px * 0.37 + py * 0.11) % 6.28;
  const cab = (src: string) => -((resto.flip ? 1 - hx(src) : hx(src)) - 0.5) * Hh * asp(src);
  const qual = (tt: number) => { let s = poses[0][1]; for (const [a, n] of poses) if (tt >= a) s = n; return s; };
  return {
    src: poses[0][1] + ".png", x: (P[0] * F) / d, y: (P[1] * F) / d, h: (Hh * F) / d, d, base: true, life: 0, shadow: true,
    swap: poses.slice(1).map(([a, n]) => [a, n + ".png"] as [number, string]),
    mv: mvW(d, (tt) => {
      const en = entra ? 1 - outC(lin(tt, entra[0], entra[0] + 0.34)) : 0;
      const sa = sai ? Math.pow(lin(tt, sai[0], sai[0] + 0.6), 1.5) : 0;
      const anda = (en > 0 && en < 1) || (sa > 0 && sa < 1);
      return {
        dx: cab(qual(tt)) + (entra ? pw(c, entra[1], d) * en : 0) + (sai ? pw(c, sai[1], d) * sa : 0),
        dy: (pop !== undefined ? popDy(c, ph, d, pop, tt) : 0) - (anda ? Math.abs(Math.sin(tt * 22)) * pw(c, 9, d) : 0),
        rot: 1.1 * Math.sin(tt * 2.6 + k) + (anda ? 3 : 0), s: 1 + 0.012 * Math.sin(tt * 5.2 + k),
        o: pop !== undefined ? clamp((tt - pop) / 0.08) : 1,
      };
    }),
    ...resto,
    ...(pop !== undefined ? { from: pop } : entra ? { from: entra[0] } : {}),
  };
};
// ponto (fx, fy) da imagem src de quem está com o pé em (px, py), ph de altura, na profundidade d (cabeça na âncora)
const naImg = (c: Cena, src: string, [px, py, ph]: P3, d: number, fx: number, fy: number): V2 => {
  const w = ph * asp(src);
  return Wc(c, px + (fx - hx(src)) * w, py - ph + fy * ph, d);
};

// F ao lado da boca do cofre (à direita do buraco, na frente da porta pintada); E entra pela esquerda
const D_F = 15.95, F_P: P3 = [700, 1072, 430];
const D_E = 15.96, E_P: P3 = [300, 1102, 444];
const fC = gente(COF, [[0, "f-pega"], [T_JOGA, "f-linha"], [T_QUERIA, "f-le"]], F_P, D_F, { pop: T_F, sai: [T_SAI, 460], to: T_SAI + 0.75 });
const eC = gente(COF, [[0, "e-grita"], [T_SE, "q-e-holerite"], [T_TIR, "e-grita"], [T_CHAMAVA, "e-celular"], [T_QUANDO, "q-e-holerite"], [T_GOV, "e-grita"]],
  E_P, D_E, { entra: [T_E, -380] });

// =====================================================================================================================
// peças
// =====================================================================================================================
// a cédula de R$ 20 (por código: a nota do recorte f-pega é verde e parece dólar); projeto 100 × 200, em pé (cópia do dec5)
const Nota20: React.FC = () => (
  <div style={{ position: "absolute", inset: 0, ...BALOO, borderRadius: 8, border: "5px solid #6a3d08", background: "linear-gradient(160deg, #ffd36a, #f4a63a 55%, #e2832a)", boxShadow: "0 6px 10px rgba(0,0,0,.35)", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 12, top: 14, fontSize: 34, lineHeight: 1, color: "#5a2f04" }}>R$</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 58, textAlign: "center", fontSize: 70, lineHeight: 1, color: "#5a2f04" }}>20</div>
    <div style={{ position: "absolute", left: 22, top: 132, width: 56, height: 56, borderRadius: "50%", background: "radial-gradient(circle at 40% 40%, #ffb347, #c45f10)", border: "4px solid #6a3d08" }} />
  </div>
);
// a cédula na mão de F (por cima da nota verde do recorte: centro 0,186 × 0,452 do f-pega), sobe junto com ele
const D_NM = D_F - 0.02;
const NOTA_C = naImg(COF, "f-pega", F_P, D_NM, 0.186, 0.452), NOTA_H = pw(COF, F_P[2] * 0.16, D_NM);
const notaMao: Layer = Hw(<Nota20 />, NOTA_C, D_NM, NOTA_H / 2, NOTA_H, 100, 200, {
  from: T_F, to: T_JOGA, sharp: false,
  mv: mvW(D_NM, (tt) => ({ dy: popDy(COF, F_P[2], D_NM, T_F, tt), rot: 24, o: clamp((tt - T_F) / 0.08) })),
});

// a porta redonda de dentro do cofre (por código): oval de aço com rebites e um volante de quatro raios; gira para fechar
// pela dobradiça da direita (de T_FECHA até bater em T_BATE), o volante tranca, e em T_ABRE ela se abre de novo
const Porta: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = congela(useNow());
  const fecha = Math.pow(lin(NOW, T_FECHA, T_BATE), 2.2), quica = NOW > T_BATE && NOW < T_BATE + 0.22 ? 5 * Math.sin(((NOW - T_BATE) / 0.22) * Math.PI) : 0;
  const abre = outC(lin(NOW, T_ABRE, T_ABRE + 0.3) * 1.0);
  const ang = NOW < T_ABRE ? 86 * (1 - fecha) + quica : 86 * abre;
  const vol = 360 * outC(lin(NOW, T_BATE, T_BATE + 0.5)) - 300 * outC(lin(NOW, T_ABRE - 0.12, T_ABRE + 0.2));
  const r = w * 0.17, rebites = Array.from({ length: 18 }, (_, i) => (i / 18) * Math.PI * 2);
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `perspective(${w * 3.5}px) rotateY(${ang}deg)`, transformOrigin: "100% 50%", backfaceVisibility: "hidden" }}>
      <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <defs>
          <radialGradient id="trz6-aco" cx="42%" cy="38%" r="70%">
            <stop offset="0" stopColor="#3f4d66" /><stop offset="0.55" stopColor="#252f42" /><stop offset="1" stopColor="#10151f" />
          </radialGradient>
        </defs>
        <ellipse cx={w / 2} cy={h / 2} rx={w / 2 - 4} ry={h / 2 - 4} fill="url(#trz6-aco)" stroke="#0d121b" strokeWidth={10} />
        <ellipse cx={w / 2} cy={h / 2} rx={w * 0.4} ry={h * 0.4} fill="none" stroke="#56647c" strokeWidth={6} opacity={0.6} />
        {rebites.map((a, i) => <circle key={i} cx={w / 2 + Math.cos(a) * w * 0.45} cy={h / 2 + Math.sin(a) * h * 0.45} r={w * 0.016} fill="#6f7d93" stroke="#141a24" strokeWidth={3} />)}
        <rect x={w * 0.08} y={h / 2 - w * 0.025} width={w * 0.84} height={w * 0.05} rx={w * 0.02} fill="#2a3446" stroke="#0d121b" strokeWidth={4} />
        <g transform={`rotate(${vol} ${w / 2} ${h / 2})`}>
          {[0, 45, 90, 135].map((a) => <rect key={a} x={w / 2 - r} y={h / 2 - w * 0.018} width={2 * r} height={w * 0.036} rx={w * 0.018} fill="#8592a6" stroke="#141a24" strokeWidth={4} transform={`rotate(${a} ${w / 2} ${h / 2})`} />)}
          <circle cx={w / 2} cy={h / 2} r={r} fill="none" stroke="#95a2b5" strokeWidth={w * 0.03} />
          <circle cx={w / 2} cy={h / 2} r={w * 0.045} fill="#6b7789" stroke="#141a24" strokeWidth={4} />
        </g>
      </svg>
    </div>
  );
};
// a porta e a janela ficam no buraco da parede do fundo (fatia p1, 38,65): o maior círculo livre do buraco tem raio 225 px
// de pintura em (440, 590); a porta cobre o buraco inteiro (oval 540 × 680 em (440, 645)), atrás do aro (p1) e na frente
// do tubo de dinheiro (p0)
const D_PORTA = 39.3, PORTA_C = Wc(COF, 440, 645, D_PORTA), PORTA_W = 540 * (2400 / 1536), PORTA_H = 680 * (2400 / 1536);
const porta: Layer = { html: <Porta w={PORTA_W} h={PORTA_H} />, w: PORTA_W, h: PORTA_H, x: (PORTA_C[0] * F) / D_PORTA, y: (PORTA_C[1] * F) / D_PORTA,
  d: D_PORTA, sharp: true, from: T_FECHA - 0.02, to: T_ABRE + 0.4 };

// a janela do mercado (o portal): vale HP px de altura em z = 0 (no fim do mergulho, 1920 = o quadro inteiro, a pintura do
// mercado em z = 0); a caixa é maior que isso para encher o buraco redondo (o aro da p1 corta o resto), com cópias
// espelhadas da mesma pintura em volta (ficam fora do quadro no fim do mergulho). HP ≤ 0,574 × raio do buraco
// (225 px de pintura = 352 de tela) × (38,65 / 39,4) para o aro sair do quadro antes do fim.
const HP = 580, D_JAN = 39.4, JAN_C = Wc(COF, 440, 600, D_JAN), JAN_W = 560 * (2400 / 1536), JAN_H = 820 * (2400 / 1536);
const Portal: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const k = (HP * MER.h) / (2 * FRAME.H2) / MER.H, pw_ = MER.W * k, ph_ = MER.H * k, src = staticFile(`${FRAME.dir}${MER.nome}.jpg`);
  // 3 × 3 cópias espelhadas (a do meio, nítida e exata; as de volta, espelhadas e um pouco borradas: a emenda é contínua)
  const x0 = w / 2 - pw_ / 2, y0 = h / 2 - ph_ / 2;
  return (
    <div style={{ width: w, height: h, position: "relative", overflow: "hidden", background: "#c98f45" }}>
      {[-1, 0, 1].flatMap((i) => [-1, 0, 1].map((j) => (i === 0 && j === 0 ? null : (
        <Img key={`${i}${j}`} src={src} maxRetries={10} style={{ position: "absolute", left: x0 + i * pw_, top: y0 + j * ph_, width: pw_, height: ph_,
          transform: `scale(${i ? -1 : 1}, ${j ? -1 : 1})`, filter: `blur(${w * 0.004}px) brightness(.93)` }} />
      ))))}
      <Img src={src} maxRetries={10} style={{ position: "absolute", left: x0, top: y0, width: pw_, height: ph_ }} />
    </div>
  );
};
const janela: Layer = { html: <Portal w={JAN_W} h={JAN_H} />, w: JAN_W, h: JAN_H, x: (JAN_C[0] * F) / D_JAN, y: (JAN_C[1] * F) / D_JAN, d: D_JAN, sharp: true,
  from: T_ABRE - 0.05 };

// =====================================================================================================================
// câmera
// =====================================================================================================================
// CMP: o enquadramento da comparação. O buraco do cofre (a porta fechada) no alto, E à esquerda; o envelope, os cartões e o
// papel ficam presos à tela (abaixo). A câmera olha o mais baixo que a fatia do chão deixa.
const Z_A = 1.7, Z_A2 = 1.1, Z_C = 0.35;
const camA: Key[] = [
  K(A6, [0, 0], 0, 0),
  K(A6 + 0.3, [0, 0], 0.05, 0, "l"),                                      // o cofre vazio (pousa)
  kc(T_JOGA - 0.02, 575, 790, D_F, Z_A, 0.5, 0.42, "io"),                 // até F e a boca do cofre
  kc(T_JOGA + 0.5, 470, 805, D_F, Z_A2 + 0.35, 0.5, 0.44, "io"),          // a cédula voa para o tubo; E já está lá
  kc(T_QUERIA + 0.2, 455, 820, D_F, Z_A2, 0.5, 0.46, "io"),               // E e a porta girando
  kc(T_BATE, 455, 820, D_F, Z_A2 + 0.12, 0.5, 0.46, "l"),
  kc(T_BATE + 0.3, 450, 800, D_F, Z_A2 + 0.42, 0.5, 0.44, "o"),           // a porta bate: um passo à frente
  kc(T_SE, 450, 800, D_F, Z_A2 + 0.48, 0.5, 0.44, "l"),
  kc(T_ENV1 + 0.05, 445, 720, D_F, Z_C, 0.49, 0.36, "io"),                // recua para a comparação
  kc(T_SAL, 445, 720, D_F, Z_C + 0.3, 0.49, 0.36, "l"),                   // «vizinho … salário»: anda devagar
  kc(T_CHAMAVA + 0.05, 445, 720, D_F, Z_C + 0.33, 0.49, 0.36, "l"),
  kc(T_POL - 0.05, 420, 730, D_F, Z_C + 0.55, 0.5, 0.36, "io"),           // «você chamava a polícia»: um passo para E
  kc(R0, 420, 730, D_F, Z_C + 0.6, 0.5, 0.36, "l"),
  kc(R1, 420, 730, D_F, Z_C + 0.6, 0.5, 0.36, "l"),                       // respiro: parada
  kc(T_GOV - 0.05, 445, 720, D_F, Z_C + 0.25, 0.49, 0.36, "io"),          // «Quando é o governo»: volta à comparação
  kc(T_CHAMAM, 445, 720, D_F, Z_C + 0.3, 0.49, 0.36, "l"),
  kc(T_LEI + 0.05, 450, 720, D_F, Z_C + 0.55, 0.49, 0.36, "io"),          // «chamam de lei»: um passo para o papel
  kc(T_DV0, 450, 720, D_F, Z_C + 0.6, 0.49, 0.36, "l"),                   // o carimbo parado
];
const LAST = camA[camA.length - 1];
const DIVE = mergulhoJanela(T_DV0 + 0.005, T_FDV, [LAST[1], LAST[2]], LAST[3], JAN_C, D_JAN, HP, 9).slice(1);
const CAM: Key[] = [...camA, ...DIVE, [FIM6, ...DIVE[DIVE.length - 1].slice(1)] as Key];

// a cédula que F joga no tubo: sai da mão dele e cai no meio do tubo (o ponto da tela onde o tubo estará na chegada),
// encolhendo como quem vai para o fundo; some na chegada
const D_VOO = D_F - 0.05;
const naProf = (tt: number, sx: number, sy: number, d: number): V2 => { const c = camAt(CAM, tt), s = F / (d - c[3]); return [c[1] + (sx - FRAME.W2) / s, c[2] + (sy - FRAME.H2) / s]; };
const naTelaP = (tt: number, p: V2, d: number): V2 => { const c = camAt(CAM, tt), s = F / (d - c[3]); return [FRAME.W2 + (p[0] - c[1]) * s, FRAME.H2 + (p[1] - c[2]) * s]; };
const voo: Layer = (() => {
  const ini = naTelaP(T_JOGA, NOTA_C, D_NM), tubo = naTelaP(T_CAI, Wc(COF, 478, 640, 40), 40);
  return H0(<Nota20 />, D_VOO, NOTA_H / 2, NOTA_H, 100, 200, T_JOGA, T_CAI + 0.02, (tt) => {
    const u = lin(tt, T_JOGA, T_CAI), e = outC(u), sx = ini[0] + (tubo[0] - ini[0]) * e, sy = ini[1] + (tubo[1] - ini[1]) * u - Math.sin(Math.PI * u) * 170;
    const p = naProf(tt, sx, sy, D_VOO);
    return { x: p[0], y: p[1], s: 1 - 0.62 * u, rot: 24 - 300 * u, o: 1 - lin(tt, T_CAI - 0.12, T_CAI) };
  });
})();
// camada HTML na profundidade d cujo centro (mundo) e escala vêm de f(tt)
function H0(el: React.ReactNode, d: number, ww: number, hw: number, dw: number, dh: number, from: number, to: number, f: (tt: number) => { x: number; y: number; s?: number; rot?: number; o?: number }): Layer {
  const L = Hw(el, [0, 0], d, ww, hw, dw, dh, { from, to, sharp: true });
  return { ...L, mv: (tt): Mv => { const q = f(tt); return { dx: (q.x * F) / d, dy: (q.y * F) / d, s: q.s ?? 1, rot: q.rot ?? 0, o: q.o ?? 1 }; } };
}

// =====================================================================================================================
// o que fica preso à tela (desenhado em px do quadro, 1080 × 1920): o envelope de E, a mão que puxa a cédula, o cartão
// «190» com o giroflex, o papel «LEI» e o carimbo
// =====================================================================================================================
const ENV = { x: 650, y: 1002, w: 540, h: 372 };                  // centro e tamanho do envelope (42–62% da altura)
const BOCA: V2 = [600, ENV.y - ENV.h / 2 + 6];                    // onde a mão pinça (a boca do envelope)
const PAPEL = { x: 640, y: 928, w: 600, h: 470 };                 // o papel «LEI» (36–61%)
const MARCA: V2 = [640, 994];                                     // o carimbo «CHAMAM DE LEI» (45–58%)
const CARTAO: V2 = [330, 410];                                    // o cartão «190» acima da cabeça de E (16–28%)

// a mão por código: pinça em (0, 0), o braço sai para +x (a camada gira); manga xadrez (vizinho) ou de terno (governo)
const Mao: React.FC<{ xadrez: boolean }> = ({ xadrez }) => (
  <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <defs>
      <pattern id="trz6-xadrez" width={56} height={56} patternUnits="userSpaceOnUse">
        <rect width={56} height={56} fill="#b2272a" />
        <rect x={0} y={20} width={56} height={14} fill="#5a1214" opacity={0.75} />
        <rect x={20} y={0} width={14} height={56} fill="#5a1214" opacity={0.75} />
        <rect x={0} y={44} width={56} height={4} fill="#f1d9b0" opacity={0.6} />
        <rect x={44} y={0} width={4} height={56} fill="#f1d9b0" opacity={0.6} />
      </pattern>
    </defs>
    <rect x={44} y={-48} width={900} height={96} rx={24} fill={xadrez ? "url(#trz6-xadrez)" : "#5b5f66"} stroke="#1d1f22" strokeWidth={6} />
    {xadrez ? null : <path d="M 320 -42 L 320 42" stroke="#1d1f22" strokeWidth={4} opacity={0.35} />}
    {xadrez ? <rect x={36} y={-44} width={30} height={88} rx={8} fill="#7a1517" stroke="#1d1f22" strokeWidth={5} />
      : <rect x={26} y={-43} width={34} height={86} rx={10} fill="#f5f2ea" stroke="#1d1f22" strokeWidth={5} />}
    <ellipse cx={4} cy={0} rx={38} ry={35} fill="#f3d3b3" stroke="#3a2418" strokeWidth={5} />
    <ellipse cx={-26} cy={-22} rx={17} ry={12} fill="#f3d3b3" stroke="#3a2418" strokeWidth={5} />
    <ellipse cx={-31} cy={-3} rx={17} ry={12} fill="#f3d3b3" stroke="#3a2418" strokeWidth={5} />
    <ellipse cx={-27} cy={15} rx={16} ry={11} fill="#f3d3b3" stroke="#3a2418" strokeWidth={5} />
    <ellipse cx={-14} cy={28} rx={11} ry={16} fill="#f3d3b3" stroke="#3a2418" strokeWidth={5} transform="rotate(35 -14 28)" />
  </svg>
);
// o gesto (igual nas duas vezes): entra do alto à direita até a boca (0,3 s), a pinça desce para dentro, em `sobe` puxa a
// cédula meio para fora, em `arranca` leva a cédula embora pelo alto à direita
const ANG = -34;
const gesto = (NOW: number, entra: number, sobe: number, arranca: number) => {
  const FORA: V2 = [1330, 300], DENTRO: V2 = [BOCA[0], BOCA[1] + 64], ALTO: V2 = [BOCA[0] + 14, BOCA[1] - 150], EMBORA: V2 = [1420, 120];
  const a = outC(lin(NOW, entra, entra + 0.3)), dentro = outC(lin(NOW, entra + 0.28, entra + 0.42)), s = outC(lin(NOW, sobe, sobe + 0.3)), z = Math.pow(lin(NOW, arranca, arranca + 0.36), 1.6);
  const treme = NOW > sobe + 0.3 && NOW < arranca ? Math.sin(NOW * 40) * 3 : 0;
  let x = FORA[0] + (BOCA[0] - FORA[0]) * a, y = FORA[1] + (BOCA[1] - FORA[1]) * a;
  y += (DENTRO[1] - BOCA[1]) * dentro;
  x += (ALTO[0] - DENTRO[0]) * s; y += (ALTO[1] - DENTRO[1]) * s + treme;
  x += (EMBORA[0] - ALTO[0]) * z; y += (EMBORA[1] - ALTO[1]) * z;
  return { x, y, nota: NOW >= sobe - 0.02, visivel: NOW >= entra && NOW < arranca + 0.4 };
};
const GESTOS = [
  { entra: T_VIZ, sobe: T_TIR, arranca: T_SAL, xadrez: true, nome: "VIZINHO" },
  { entra: T_QUANDO, sobe: T_GOV, arranca: F_GOV, xadrez: false, nome: "GOVERNO" },
];
// etiqueta na manga (texto horizontal, no terço do meio da largura)
const Etiqueta: React.FC<{ nome: string; x: number; y: number; xadrez: boolean; o: number }> = ({ nome, x, y, xadrez, o }) => (
  <div style={{ position: "absolute", left: x - 140, top: y - 42, width: 280, height: 84, display: "flex", alignItems: "center", justifyContent: "center", opacity: o }}>
    <div style={{ ...BALOO, fontSize: 58, lineHeight: 1, padding: "10px 20px 4px", background: "#fffdf6", color: xadrez ? "#8e1a1d" : "#2b2f36", border: "6px solid #1c1a17", borderRadius: 12,
      boxShadow: "0 8px 16px rgba(0,0,0,.5)", transform: "rotate(-4deg)", whiteSpace: "nowrap", letterSpacing: 2 }}>{nome}</div>
  </div>
);

// o envelope da 2ª parcela (desenhado em px de tela): emagrece a cada cédula arrancada
const Envelope: React.FC<{ magro: number }> = ({ magro }) => {
  const { w, h } = ENV;
  return (
    <div style={{ position: "absolute", left: ENV.x - w / 2, top: ENV.y - h / 2, width: w, height: h, transform: `scale(1, ${magro})`, transformOrigin: "50% 100%", ...BALOO }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 16, border: "6px solid #3a2616", background: "linear-gradient(170deg, #dcae6c, #c99a5b 55%, #b7864a)", boxShadow: "0 16px 30px rgba(0,0,0,.6)" }} />
      <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0 }}>
        <polygon points={`6,6 ${w / 2},${h * 0.4} ${w - 6},6`} fill="#c08e50" stroke="#3a2616" strokeWidth={6} strokeLinejoin="round" />
      </svg>
      <div style={{ position: "absolute", left: w * 0.08, right: w * 0.08, top: h * 0.5, height: h * 0.32, background: "#fbf8ef", border: "5px solid #2a221a", borderRadius: 10, transform: "rotate(-2deg)",
        display: "flex", alignItems: "center", justifyContent: "center", fontSize: 50, lineHeight: 1, color: "#1c1a17", paddingTop: 6, whiteSpace: "nowrap" }}>2ª PARCELA · 13º</div>
    </div>
  );
};
// marca de carimbo que bate em t0: cresce, assenta em 0,12 s e treme 2 quadros (cópia do dec5)
const Marca: React.FC<{ txt: React.ReactNode; t0: number; fs: number; cor: string; rot?: number; NOW: number }> = ({ txt, t0, fs, cor, rot = -8, NOW }) => {
  if (NOW < t0) return null;
  const k = 1 + 1.3 * (1 - outC((NOW - t0) / 0.12)), tr = NOW - t0 > 0.1 && NOW - t0 < 0.17 ? 7 * Math.sin((NOW - t0) * 300) : 0;
  return (
    <div style={{ ...BALOO, fontSize: fs, lineHeight: 1.0, color: cor, border: `${fs * 0.1}px solid ${cor}`, borderRadius: fs * 0.16, padding: `${fs * 0.14}px ${fs * 0.24}px ${fs * 0.04}px`,
      transform: `translate(${tr}px, ${-tr * 0.6}px) rotate(${rot}deg) scale(${k})`, opacity: clamp((NOW - t0) / 0.04), whiteSpace: "nowrap", textAlign: "center",
      background: "rgba(255,250,240,.96)", boxShadow: "0 8px 18px rgba(0,0,0,.35)" }}>{txt}</div>
  );
};
// o carimbo de madeira descendo até `bate` e subindo depois (cópia do dec5)
const Carimbo: React.FC<{ bate: number; larg: number; desceEm: number; sobeEm: number; NOW: number }> = ({ bate, larg, desceEm, sobeEm, NOW }) => {
  const u = NOW - bate, desce = u < 0 ? 1 - Math.pow(clamp((u + desceEm) / desceEm), 2) : 0, sobe = u > 0.07 ? outC((u - 0.07) / sobeEm) : 0;
  const y = -900 * desce - 1300 * sobe, o = u > 0.4 ? 1 - clamp((u - 0.4) / 0.1) : 1;
  if (o <= 0 || u < -desceEm - 0.05) return null;
  return (
    <div style={{ position: "absolute", left: -larg / 2, top: y - 300, width: larg, height: 300, opacity: o }}>
      <div style={{ position: "absolute", left: larg * 0.36, top: 0, width: larg * 0.28, height: larg * 0.28, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #c98a4a, #7a4316)", border: "5px solid #2a1406" }} />
      <div style={{ position: "absolute", left: larg * 0.44, top: larg * 0.24, width: larg * 0.12, height: 300 - larg * 0.24 - 110, background: "linear-gradient(90deg, #7a4316, #b5763a, #7a4316)", border: "4px solid #2a1406" }} />
      <div style={{ position: "absolute", left: 0, bottom: 22, width: larg, height: 90, borderRadius: 10, background: "linear-gradient(#b5763a, #8a5222)", border: "5px solid #2a1406" }} />
      <div style={{ position: "absolute", left: larg * 0.04, bottom: 0, width: larg * 0.92, height: 26, background: "#b81818", border: "4px solid #2a1406", borderRadius: 4 }} />
    </div>
  );
};
// o giroflex (azul e vermelho que se alternam) e o cartão «POLÍCIA · 190»
const Policia: React.FC<{ NOW: number }> = ({ NOW }) => {
  if (NOW < T_POL) return null;
  const p = clamp((NOW - T_POL) / 0.2), k = p < 1 ? 0.55 + 0.6 * outC(p) - 0.15 * Math.sin(Math.PI * p) : 1, sai = clamp((NOW - T_QUANDO) / 0.16);
  if (sai >= 1) return null;
  const azul = Math.floor((NOW - T_POL) / 0.13) % 2 === 0;
  const [cx, cy] = CARTAO;
  return (
    <>
      <div style={{ position: "absolute", inset: 0, opacity: 0.55 * (1 - sai),
        background: azul ? "radial-gradient(ellipse at 0% 30%, rgba(40,110,255,.75), rgba(40,110,255,0) 55%)" : "radial-gradient(ellipse at 100% 30%, rgba(255,40,40,.75), rgba(255,40,40,0) 55%)" }} />
      <div style={{ position: "absolute", left: cx - 150, top: cy - 135, width: 300, height: 270, transform: `translateY(${-700 * sai * sai}px) rotate(-3deg) scale(${k})`, opacity: clamp(p * 5), ...BALOO }}>
        <div style={{ position: "absolute", left: 105, top: -62, width: 90, height: 62, borderRadius: "45px 45px 8px 8px", border: "5px solid #1c1a17",
          background: azul ? "#2f6bff" : "#e32626", boxShadow: azul ? "0 0 60px 26px rgba(60,120,255,.85)" : "0 0 60px 26px rgba(255,50,50,.85)" }} />
        <div style={{ position: "absolute", inset: 0, background: "#fbf8ef", borderRadius: 18, border: "6px solid #1c1a17", boxShadow: "0 18px 34px rgba(0,0,0,.55)" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 26, textAlign: "center", fontSize: 50, lineHeight: 1, color: "#1d3f8f", letterSpacing: 2 }}>POLÍCIA</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 86, textAlign: "center", fontSize: 158, lineHeight: 1, color: "#b3121b" }}>190</div>
      </div>
    </>
  );
};
// o papel da lei que cai em cima do envelope (texto por código, sem brasão nem número)
const PapelLei: React.FC<{ NOW: number }> = ({ NOW }) => {
  if (NOW < T_PAPEL) return null;
  const u = lin(NOW, T_PAPEL, T_PAPEL + 0.16), pousa = NOW > T_PAPEL + 0.16 && NOW < T_PAPEL + 0.3 ? 1 + 0.03 * Math.sin(((NOW - T_PAPEL - 0.16) / 0.14) * Math.PI) : 1;
  const { x, y, w, h } = PAPEL;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `translateY(${-1300 * (1 - u) * (1 - u)}px) rotate(${-3 + 8 * (1 - u)}deg) scale(${pousa})`, ...BALOO }}>
      <div style={{ position: "absolute", inset: 0, background: "#fdfbf4", border: "6px solid #1c1a17", borderRadius: 10, boxShadow: "0 22px 40px rgba(0,0,0,.6)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 26, textAlign: "center", fontSize: 128, lineHeight: 1, color: "#1c1a17", letterSpacing: 14 }}>LEI</div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 162, height: 8, background: "#1c1a17", borderRadius: 4 }} />
      {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{ position: "absolute", left: 60, width: i === 4 ? 260 : 480, top: 200 + i * 46, height: 16, background: "#b9b4a8", borderRadius: 8 }} />)}
      <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0 }}>
        <path d={`M ${w - 230} ${h - 46} q 30 -50 60 -8 t 60 -6 t 70 -16`} fill="none" stroke="#1d3f8f" strokeWidth={6} strokeLinecap="round" />
      </svg>
    </div>
  );
};
const Perto: React.FC = () => {
  const NOW = congela(useNow());
  const sobe = outC(lin(NOW, T_ENV, T_ENV1)), arco = Math.sin(Math.PI * lin(NOW, T_ENV, T_ENV1)) * 40;
  const magro = 1 - 0.07 * outC(lin(NOW, T_SAL, T_SAL + 0.2)) - 0.07 * outC(lin(NOW, F_GOV, F_GOV + 0.2));
  const cai = lin(NOW, T_DV0, T_DV0 + 0.11);                  // no mergulho, envelope e papel caem pela lente
  const mesa = `translateY(${900 * (1 - sobe) + 1500 * cai * cai - arco}px) rotate(${6 * (1 - sobe) + 8 * cai}deg) scale(${1 + 0.7 * cai})`;
  const maos = GESTOS.map((g) => ({ ...g, ...gesto(NOW, g.entra, g.sobe, g.arranca) })).filter((g) => g.visivel);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, transform: mesa, transformOrigin: "50% 52%", opacity: 1 - cai }}>
        {maos.map((m) => (
          <React.Fragment key={m.nome}>
            {m.nota ? <div style={{ position: "absolute", left: m.x - 60, top: m.y - 18, width: 100, height: 200, transform: `scale(1.2) rotate(-8deg)`, transformOrigin: "50% 9%" }}><Nota20 /></div> : null}
            <div style={{ position: "absolute", left: m.x, top: m.y, transform: `rotate(${ANG}deg)` }}><Mao xadrez={m.xadrez} /></div>
          </React.Fragment>
        ))}
        <Envelope magro={magro} />
        {maos.map((m) => <Etiqueta key={m.nome} nome={m.nome} xadrez={m.xadrez} x={m.x + 108} y={m.y - 98} o={(1 - lin(NOW, m.arranca, m.arranca + 0.12)) * lin(NOW, m.entra + 0.17, m.entra + 0.27)} />)}
        <PapelLei NOW={NOW} />
        <div style={{ position: "absolute", left: MARCA[0] - 300, top: MARCA[1] - 150, width: 600, height: 300, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Marca txt={<>CHAMAM<br />DE LEI</>} t0={T_LEI} fs={104} cor="#c81e1e" rot={-7} NOW={NOW} />
        </div>
        <div style={{ position: "absolute", left: MARCA[0], top: MARCA[1] + 40 }}><Carimbo bate={T_LEI} larg={360} desceEm={T_LEI - T_PAPEL - 0.12} sobeEm={0.2} NOW={NOW} /></div>
      </div>
      <Policia NOW={NOW} />
    </div>
  );
};
// camada presa à tela (cópia do dec5): centro (sx, sy) e escala k em px do quadro, apesar da câmera
type Tela = { sx: number; sy: number; k?: number; o?: number; rot?: number };
const hud = (keys: Key[], el: React.ReactNode, w: number, h: number, d: number, from: number, to: number | undefined, f: (tt: number) => Tela): Layer => ({
  html: el, w, h, x: 0, y: 0, d, sharp: true, from, to,
  mv: (tt): Mv => {
    const c = camAt(keys, tt), dist = Math.max(0.3, d - c[3]), s = F / dist, q = f(tt);
    return { dx: ((c[1] + (q.sx - FRAME.W2) / s) * F) / d, dy: ((c[2] + (q.sy - FRAME.H2) / s) * F) / d, s: (dist / d) * (q.k ?? 1), o: q.o ?? 1, rot: q.rot ?? 0 };
  },
});
const D_HUD = 12.0;
const perto = hud(CAM, <Perto />, 1080, 1920, D_HUD, T_ENV - 0.01, T_DV0 + 0.12, () => ({ sx: 540, sy: 960 }));

// =====================================================================================================================
// o plano
// =====================================================================================================================
const sC: Shot = {
  a: A6, b: FIM6, fade: 0, cam: CAM, hits: [T_LEI],
  clock: congela,
  // foco: o fundo (z = 0, a foto do portal do cap. 5) → F e E; no mergulho, a janela do mercado
  focus: (tt) => (tt < T_DV0 ? 40 - (40 - D_F) * lin(tt, A6 + 0.3, A6 + 0.9) : D_F + (D_JAN - D_F) * lin(tt, T_DV0, T_DV0 + 0.12)),
  atmos: { poeira: 12, seed: 641, de: A6 },
  layers: [FONT, ...fundo(COF, A6 + 0.3), janela, porta, voo, fC, notaMao, eC, perto],
};

export const SHOTS: Shot[] = [sC];
export const SONDA = { CAM, JAN_C, PORTA_C, NOTA_C, F_P, E_P, T_DV0, T_FDV, T_ABRE, R0, R1, fC, eC, janela, porta };
