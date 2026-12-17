import { PALAVRAS } from "./min-base";
// Capítulo 5 de «O mínimo de 2027» (Quem Paga?, em pé, filme em camadas): 71,441 → 90,703 s (p7 de «E repara:» ao fim).
// sG · o guichê do INSS (frio), 71,441 → T_KC: entra no vidro do guichê em z = 0, sem ninguém; F sobe atrás do vidro 3; em
//      «repara:» três pilhas de cédulas caem no balcão, cada uma com a bandeirinha «R$ 122»; em «cento e vinte e dois» o cartão
//      «AUMENTO DA DOMÉSTICA · + R$ 122»; em «INSS» F (f-pega) puxa uma cédula de cada pilha (as cédulas de R$ 20 são feitas
//      aqui, por código, por cima da nota verde do recorte); em «quase vinte» o cartão «≈ R$ 20 POR MÊS PRO INSS» (conta nossa),
//      no meio do quadro: o alto (11–29%) fica livre para a curtida animada (75,6–78,3); em «anuncia» F lê o papel (f-le); em
//      «pegar» volta com as três cédulas em leque; em «Pra mim» quem narra (A) entra à esquerda; em «imposto» o carimbo de
//      madeira desce e em «roubo» (impacto) bate «IMPOSTO É ROUBO» em vermelho no vidro. O vidro vira a cozinha (Janela) e a
//      câmera mergulha nele; o carimbo passa pela lente.
// sK · a cozinha (quente), T_KC → 90,703: entra na pintura em z = 0; a patroa (K), a aposentada (D), a doméstica (J) e a
//      manicure (G) entram uma a uma; em «Manda» o cartão «MANDA PRA: A DOMÉSTICA QUE VOCÊ CONHECE»; em «E você:» J cruza os
//      braços; «ganhou, ficou de fora ou pagou?»: três carimbos em fila (verde, preto, vermelho); em «Depende» J mostra o
//      holerite e a câmera mergulha nele: o carimbo «R$ 1.743 · JANEIRO» volta ao papel e sobe, para descer de novo no quadro 0.
// A emenda usa o LACO do min1.tsx quando ele existir (ver o fim do arquivo); sem ele, o último quadro é o close do holerite
// desenhado aqui (EMENDA5 exporta a câmera e o papel).
// Impacto: só «roubo.» (os carimbos do fecho não têm impacto). Curtida: 75,6–78,3, nada de texto nem rosto em y 11–29%.
import React from "react";
import { FRAME, FPS, camAt } from "./motor";
import { Img, staticFile } from "remotion";
import type { Key, Layer, Mv, Shot } from "./motor";
import { F, K, clamp, outC, mergulhoJanela } from "./kit";
import { cena, fatias, nitido, Wc, platec, pxc, useNow, lin, DIM, asp, janelaL, FONT } from "./camadas";
import type { Cena, V2 } from "./camadas";
import { BALOO, pw, mira, ponto, soma, mvW, Hw } from "./pix-pecas";
import BORDAS from "./bordas.json";
import { Freeze, useCurrentFrame } from "remotion";
import * as M1 from "./min1";

// =====================================================================================================================
// tempos (palavras da narração; fixos só o começo e o fim do capítulo)
// =====================================================================================================================
const limpa = (w: string) => w.toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "");
const pal = (p: string, depois: number) => {
  const w = PALAVRAS.find((x) => x.start >= depois - 0.01 && limpa(x.text) === limpa(p));
  if (!w) throw new Error(`min5: «${p}» depois de ${depois}`);
  return w;
};
// p7 regravado (17/12 ≈ 15h, comentário do Lucas na Ilha): o capítulo começa no «E» de «E cada real a mais no mínimo…»
export const A5 = 77.139, FIM5 = 95.866;
const T_REAL = pal("real", A5).start, T_QUAT = pal("quatrocentos", A5).start, F_GOV = pal("governo", A5).end;
const T_APOS = pal("aposentadorias", A5).start, T_BENEF = pal("benefícios", A5).start, T_AMARR = pal("amarrados", A5).start, F_NELE = pal("nele", A5).end;
const T_SAI = pal("Sai", A5).start, T_IMP1 = pal("imposto", A5).start, T_PRA = pal("Pra", A5).start;
const T_NOME = pal("nome", T_PRA).start, T_IMP = pal("imposto", T_NOME).start, T_ROUBO = pal("roubo", A5).start, F_ROUBO = pal("roubo", A5).end;
const T_AGORA = pal("Agora", F_ROUBO).start, T_MANDA = pal("Manda", F_ROUBO).start, T_DOM = pal("doméstica", T_MANDA).start;
const T_EVOCE = pal("você", pal("conhece", T_DOM).end).start, T_GANHOU = pal("ganhou", T_EVOCE).start, T_FICOU = pal("ficou", T_EVOCE).start;
const T_PAGOU = pal("pagou", T_EVOCE).start, T_DEPENDE = pal("Depende", T_EVOCE).start;
// cortes
const T_DV0 = T_AGORA + 0.1;   // o vidro já mostra a cozinha: começa o mergulho
const T_KC = T_DV0 + 0.52;     // guichê → cozinha (a Janela enche o quadro)

// =====================================================================================================================
// cenas (fatias: 4º número de cada faixa de public/quempaga/prof/<cen>-prof.json)
// =====================================================================================================================
const REP = cena("cen-reparticao-guiche", [40, 28.42, 19.14, 14.19, 6.0], 1024, 1536);
const COZ = cena("cen-cozinha", [40, 30.1, 15.07, 9.5, 6.0], 1024, 1536);
const fundo = (c: Cena, tt?: number): Layer[] =>
  tt === undefined ? fatias(c) : [...nitido(fatias(c)).map((l) => ({ ...l, to: tt })), ...fatias(c).map((l) => ({ ...l, from: tt, sharp: false }))];

// limites da câmera para nenhuma beirada de fatia aparecer (bordas.json); cópia do cinco4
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
const KG = KC(REP), KZ = KC(COZ);

// =====================================================================================================================
// peças comuns
// =====================================================================================================================
// pessoa com o pé no ponto (px, py) da pintura c, na profundidade d, ph px de pintura de altura; a troca de pose mantém a
// cabeça no x da âncora (HX corrige as medidas da J, que acharam a cabeça no papel)
const HX: Record<string, number> = { "j-holerite": 0.5, "j-comemora": 0.41, "j-desconfia": 0.53, "j-aponta": 0.38 };
const hx = (src: string) => HX[src] ?? DIM[src].head?.[0] ?? 0.5;
type Pose = [number, string][];
type P3 = [number, number, number];
type Gente = Partial<Layer> & { sobe?: number; desce?: number; anda?: [number, number]; quieto?: number; pop?: number };
const gente = (c: Cena, poses: Pose, [px, py, ph]: P3, d: number, o: Gente = {}): Layer => {
  const { sobe, anda, quieto, pop, ...resto } = o;
  const P = Wc(c, px, py, d), Hh = pw(c, ph, d), k = (px * 0.37 + py * 0.11) % 6.28;
  const cab = (src: string) => -((resto.flip ? 1 - hx(src) : hx(src)) - 0.5) * Hh * asp(src);
  const qual = (tt: number) => { let s = poses[0][1]; for (const [a, n] of poses) if (tt >= a) s = n; return s; };
  return {
    src: poses[0][1] + ".png", x: (P[0] * F) / d, y: (P[1] * F) / d, h: (Hh * F) / d, d, base: true, life: 0, shadow: true,
    swap: poses.slice(1).map(([a, n]) => [a, n + ".png"] as [number, string]),
    mv: mvW(d, (tt) => {
      const vivo = quieto !== undefined && tt >= quieto ? 0 : 1;
      const pu = pop !== undefined ? lin(tt, pop, pop + 0.32) : 1;
      return { dx: cab(qual(tt)) + (anda ? pw(c, anda[0], d) * (1 - outC(lin(tt, anda[1], anda[1] + 0.4))) : 0),
        dy: (sobe !== undefined ? (1 - outC(lin(tt, sobe, sobe + 0.4))) * pw(c, ph * 0.85, d) : 0)
          + (pop !== undefined ? (1 - outC(pu)) * pw(c, ph * 0.5, d) - Math.sin(Math.PI * pu) * pw(c, 30, d) : 0)
          - (anda && tt > anda[1] && tt < anda[1] + 0.4 ? Math.abs(Math.sin((tt - anda[1]) * 16)) * pw(c, 8, d) : 0),
        rot: vivo * 1.1 * Math.sin(tt * 2.6 + k), s: 1 + vivo * 0.012 * Math.sin(tt * 5.2 + k),
        o: pop !== undefined ? clamp((tt - pop) / 0.08) : 1 };
    }),
    ...resto,
    ...(pop !== undefined ? { from: pop } : {}),
  };
};
// ponto (fx, fy) da imagem de quem está em gente(c, [[0, src]], [px, py, ph], d), em mundo
const naImg = (c: Cena, src: string, [px, py, ph]: P3, d: number, fx: number, fy: number, flip = false): V2 => {
  const h = hx(src), w = ph * asp(src), x = flip ? 1 - fx : fx, hh = flip ? 1 - h : h;
  return Wc(c, px + (x - hh) * w, py - ph + fy * ph, d);
};
// câmera [x, y] para o ponto p (profundidade d) cair na fração (fx, fy) do quadro com a câmera em z
const kc = (c: Cena, tt: number, p: V2, d: number, z: number, fx = 0.5, fy = 0.5, e?: Key[5], r = 0): Key => KC(c)(tt, mira(p, d, z, fx, fy), z, r, e);

// cartão / carimbo / curtida: camada presa à tela (sx, sy = centro em px do quadro; w × h px), apesar da câmera
const hud = (keys: Key[], el: React.ReactNode, sx: number, sy: number, w: number, h: number, d: number, from: number, to: number): Layer => ({
  html: el, w, h, x: 0, y: 0, d, sharp: true, from, to,
  mv: (tt): Mv => {
    const c = camAt(keys, tt), dist = Math.max(0.3, d - c[3]), s = F / dist;
    return { dx: ((c[1] + (sx - FRAME.W2) / s) * F) / d, dy: ((c[2] + (sy - FRAME.H2) / s) * F) / d, s: dist / d, o: 1 - lin(tt, to - 0.2, to) };
  },
});
// papel branco que surge com um pulo curto em t0 e sai subindo em t1
const Cartao: React.FC<{ t0: number; t1: number; w: number; h: number; children: React.ReactNode; rot?: number }> = ({ t0, t1, w, h, children, rot = -2 }) => {
  const NOW = useNow(), p = clamp((NOW - t0) / 0.2), sai = clamp((NOW - t1) / 0.18);
  const k = p < 1 ? 0.55 + 0.6 * outC(p) - 0.15 * Math.sin(Math.PI * p) : 1;
  return (
    <div style={{ width: w, height: h, position: "relative", ...BALOO, transform: `translateY(${-260 * sai * sai}px) rotate(${rot}deg) scale(${k * (1 - 0.1 * sai)})`, opacity: clamp(p * 5) * (1 - sai) }}>
      <div style={{ position: "absolute", inset: 0, background: "#fbf8ef", borderRadius: 18, border: "6px solid #1c1a17", boxShadow: "0 18px 34px rgba(0,0,0,.5)" }} />
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#1c1a17", textAlign: "center" }}>{children}</div>
    </div>
  );
};
// marca de carimbo (texto com moldura) que bate em t0: cresce, assenta em 0,12 s e treme 2 quadros
const Marca: React.FC<{ txt: React.ReactNode; t0: number; fs: number; cor: string; rot?: number; ate?: number; style?: React.CSSProperties }> = ({ txt, t0, fs, cor, rot = -8, ate = 1e9, style }) => {
  const NOW = useNow();
  if (NOW < t0 || NOW > ate) return null;
  const k = 1 + 1.3 * (1 - outC((NOW - t0) / 0.12)), tr = NOW - t0 > 0.1 && NOW - t0 < 0.17 ? 7 * Math.sin((NOW - t0) * 300) : 0;
  return (
    <div style={{ ...BALOO, fontSize: fs, lineHeight: 1.0, color: cor, border: `${fs * 0.1}px solid ${cor}`, borderRadius: fs * 0.16, padding: `${fs * 0.12}px ${fs * 0.22}px ${fs * 0.03}px`,
      transform: `translate(${tr}px, ${-tr * 0.6}px) rotate(${rot}deg) scale(${k})`, opacity: clamp((NOW - t0) / 0.04) * 0.94, whiteSpace: "nowrap", textAlign: "center",
      background: "rgba(255,252,244,.82)", boxShadow: "0 8px 18px rgba(0,0,0,.35)", ...style }}>{txt}</div>
  );
};
// o carimbo de madeira descendo até `bate` e subindo depois (cópia do cinco1; tinta na cor dada)
const Carimbo: React.FC<{ bate: number; larg: number; tinta?: string; sobeAte?: number }> = ({ bate, larg, tinta = "#b81818", sobeAte }) => {
  const NOW = useNow(), u = NOW - bate;
  const desce = u < 0 ? 1 - Math.pow(clamp((u + 0.55) / 0.55), 2) : 0;
  const sobe = u > 0.12 ? outC((u - 0.12) / (sobeAte ?? 0.45)) : 0;
  const y = -900 * desce - 1100 * sobe, o = sobeAte !== undefined ? 1 : u > 0.5 ? 1 - clamp((u - 0.5) / 0.15) : 1;
  if (o <= 0 || u < -0.6) return null;
  return (
    <div style={{ position: "absolute", left: -larg / 2, top: y - 300, width: larg, height: 300, opacity: o }}>
      <div style={{ position: "absolute", left: larg * 0.36, top: 0, width: larg * 0.28, height: larg * 0.28, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #c98a4a, #7a4316)", border: "5px solid #2a1406" }} />
      <div style={{ position: "absolute", left: larg * 0.44, top: larg * 0.24, width: larg * 0.12, height: 300 - larg * 0.24 - 110, background: "linear-gradient(90deg, #7a4316, #b5763a, #7a4316)", border: "4px solid #2a1406" }} />
      <div style={{ position: "absolute", left: 0, bottom: 22, width: larg, height: 90, borderRadius: 10, background: "linear-gradient(#b5763a, #8a5222)", border: "5px solid #2a1406" }} />
      <div style={{ position: "absolute", left: larg * 0.04, bottom: 0, width: larg * 0.92, height: 26, background: tinta, border: "4px solid #2a1406", borderRadius: 4 }} />
    </div>
  );
};
// a cédula de R$ 20 (por código: a nota do recorte f-pega é verde e parece dólar); projeto 100 × 200, em pé
const Nota20: React.FC = () => (
  <div style={{ position: "absolute", inset: 0, ...BALOO, borderRadius: 8, border: "5px solid #6a3d08", background: "linear-gradient(160deg, #ffd36a, #f4a63a 55%, #e2832a)", boxShadow: "0 6px 10px rgba(0,0,0,.35)", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 12, top: 14, fontSize: 34, lineHeight: 1, color: "#5a2f04" }}>R$</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 58, textAlign: "center", fontSize: 70, lineHeight: 1, color: "#5a2f04" }}>20</div>
    <div style={{ position: "absolute", left: 22, top: 132, width: 56, height: 56, borderRadius: "50%", background: "radial-gradient(circle at 40% 40%, #ffb347, #c45f10)", border: "4px solid #6a3d08" }} />
  </div>
);
const fonte = (): Layer => FONT;

// =====================================================================================================================
// sG · o guichê do INSS (A5 → T_KC)
// =====================================================================================================================
const D_F = 20.0;                                   // F atrás do vidro 3 (entre o balcão, p2 19,14, e o fundo, p1 28,42)
const F_P: P3 = [514, 905, 385];
const T_SOBE = A5 + 0.32;
const fG = gente(REP, [[0, "f-linha"], [T_IMP1, "f-pega"]], F_P, D_F, { sobe: T_SOBE, quieto: T_IMP1, from: T_SOBE, shadow: false });
const ROSTO_F = naImg(REP, "f-pega", F_P, D_F, hx("f-pega"), 0.16);
// a nota do recorte f-pega: centro (0,186; 0,452) da imagem, 75 × 150 px de 565 × 1426, inclinada 34°
const NOTA_C = naImg(REP, "f-pega", F_P, D_F - 0.02, 0.186, 0.452);
const NOTA_H = pw(REP, F_P[2] * (190 / 1426), D_F - 0.02);
// as três pilhas no balcão (diante do vidro 3): o dinheiro de todo mundo; F tira uma cédula de cada
const D_PI = 18.9, PILHAS = [418, 514, 610], PI_W = 88, PI_PY = 800;
const T_CAI = F_NELE + 0.04;
const SAI_NOTA = [T_IMP1, T_IMP1 + 0.22, T_IMP1 + 0.44];   // cada pilha perde uma cédula
const pilha = (i: number): Layer => {
  const hw = pw(REP, PI_W / asp("obj-cedulas"), D_PI), c = Wc(REP, PILHAS[i], PI_PY, D_PI), t0 = T_CAI + 0.07 * i;
  return { src: "obj-cedulas.png", x: (c[0] * F) / D_PI, y: ((c[1] - hw / 2) * F) / D_PI, h: (hw * F) / D_PI, d: D_PI, from: t0 - 0.2, sharp: false,
    mv: mvW(D_PI, (tt) => {
      const u = tt - t0, cai = u < 0 ? -pw(REP, 260, D_PI) * Math.pow(-u / 0.2, 2) : -Math.abs(Math.sin(u * 18)) * Math.exp(-u * 9) * pw(REP, 10, D_PI);
      const perde = tt >= SAI_NOTA[i] ? 1 : 0;
      return { dy: cai, s: 1 - 0.07 * perde * outC(lin(tt, SAI_NOTA[i], SAI_NOTA[i] + 0.15)), o: clamp((u + 0.2) / 0.05) };
    }) };
};
// as cédulas de R$ 20 que saem das pilhas e chegam à mão de F (1ª já na mão em «INSS»)
const D_VOO = 19.6;
const voo = (i: number): Layer => {
  const de = Wc(REP, PILHAS[i], PI_PY - 50, D_VOO), ate: V2 = [(NOTA_C[0] * D_VOO) / (D_F - 0.02), (NOTA_C[1] * D_VOO) / (D_F - 0.02)];
  const t0 = SAI_NOTA[i], hh = pw(REP, 46, D_VOO);
  return Hw(<Nota20 />, de, D_VOO, hh / 2, hh, 100, 200, { from: t0, to: t0 + 0.24,
    mv: mvW(D_VOO, (tt) => { const u = outC(lin(tt, t0, t0 + 0.24)); return { dx: (ate[0] - de[0]) * u, dy: (ate[1] - de[1]) * u - Math.sin(Math.PI * u) * pw(REP, 40, D_VOO), rot: 34 * u - 20 * (1 - u) }; }) });
};
// as cédulas na mão de F (por cima da nota verde): 1 em «INSS», 3 em leque depois do último voo; some quando ele lê
const NaMao: React.FC = () => {
  const NOW = useNow(), n = NOW < SAI_NOTA[1] + 0.24 ? 1 : NOW < SAI_NOTA[2] + 0.24 ? 2 : 3;
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {Array.from({ length: n }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: 50, top: 40, width: 100, height: 200, transform: `rotate(${34 - (n - 1 - i) * 16}deg)`, transformOrigin: "55% 40%" }}><Nota20 /></div>
      ))}
    </div>
  );
};
// caixa 200 × 280 com o ponto de pega (fx 0,68 · fy 0,06 da nota) perto do topo
const naMao = (): Layer => Hw(<NaMao />, NOTA_C, D_F - 0.02, NOTA_H * 1.55 * (200 / 280), NOTA_H * 1.55, 200, 280,
  { from: T_IMP1 });

// quem narra (A), à frente do balcão, entra pela esquerda em «Pra mim»
const D_A = 14.0, Z_A = 8.0, C_A0: V2 = mira(Wc(REP, 514, 648, D_F), D_F, Z_A, 0.56, 0.36), C_Acl = cabe(REP, C_A0, Z_A);
const A_PE = platec(REP, ...ponto([C_Acl[0], C_Acl[1], Z_A], D_A, 0.2, 0.87), D_A);
const A_P: P3 = [A_PE[0], A_PE[1], (880 * (D_A - Z_A)) / (pxc(REP) * D_A)];
const aG = gente(REP, [[0, "a-bravo"], [T_ROUBO, "a-aponta"]], A_P, D_A, { from: T_PRA - 0.02, anda: [-300, T_PRA] });
// «IMPOSTO É ROUBO» no vidro do guichê 3, com o carimbo de madeira descendo
const D_ST = 19.0, ST_C = Wc(REP, 514, 645, D_ST), ST_W = pw(REP, 300, D_ST);
const Roubo: React.FC = () => (
  <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
    <Marca txt={<>IMPOSTO<br />É ROUBO</>} t0={T_ROUBO} fs={92} cor="#c81e1e" rot={-8} style={{ background: "rgba(255,250,240,.55)" }} />
    <div style={{ position: "absolute", left: 300, top: 150 }}><Carimbo bate={T_ROUBO} larg={300} /></div>
  </div>
);
const roubo = (): Layer => Hw(<Roubo />, ST_C, D_ST, ST_W, ST_W * 0.5, 600, 300, { from: T_IMP - 0.1,
  mv: (tt) => { const u = lin(tt, T_DV0, T_DV0 + 0.3); return { s: 1 + 1.4 * u * u, o: 1 - u }; } });
// a Janela da cozinha no vidro 3 (atrás do vidro, na frente de F): aparece no começo do mergulho
const D_JAN = 19.3, JAN_HP = pw(REP, 265, 10), JAN_A = 0.8, JAN_C = Wc(REP, 514, 648, D_JAN);
const janela = (): Layer => janelaL(COZ, [], JAN_C[0], JAN_C[1], D_JAN, JAN_HP, JAN_A,
  { moldura: "nenhuma", from: T_DV0 - 0.3, mv: (tt) => ({ o: clamp((tt - (T_DV0 - 0.3)) / 0.35) }) });

// câmeras do guichê
const ref = (px: number, py: number) => Wc(REP, px, py, D_F);
const C_W: [V2, number] = [mira(ref(514, 712), D_F, 9.2, 0.5, 0.5), 9.2];
const Z_Q = 9.6, C_Q: [V2, number] = [mira(ROSTO_F, D_F, Z_Q, 0.4, 0.37), Z_Q];
const Z_R = 11.4, C_R: [V2, number] = [mira(ROSTO_F, D_F, Z_R, 0.56, 0.36), Z_R];
const C_A: [V2, number] = [C_A0, Z_A];
const g = (tt: number, [p, z]: [V2, number], e?: Key[5], dx = 0, dy = 0, dz = 0): Key => KG(tt, [p[0] + dx, p[1] + dy], z + dz, 0, e);
const camG0: Key[] = [
  K(A5, [0, 0], 0, 0),
  K(A5 + 0.25, [0, 6], 0.15, 0, "l"),                     // pousa no vidro (ninguém nos primeiros 0,3 s)
  g(T_REAL + 0.1, C_W, "io"), g(T_QUAT - 0.04, C_W, "l", 10, -6, 0.3),   // F atrás do vidro; «CADA R$ 1 NO MÍNIMO»
  g(T_QUAT + 0.3, C_W, "o", 0, 20, 1.0), g(F_GOV - 0.08, C_W, "l", 6, 26, 1.2), // «quatrocentos» (impacto): ≈ R$ 413 milhões
  g(F_GOV + 0.3, C_W, "io"), g(T_SAI - 0.12, C_W, "l"),                    // pousa e segura: o peso «MÍNIMO», as cordas, D
  g(T_SAI + 0.35, C_Q, "io"), g(T_IMP1 + 0.6, C_Q, "l", 8, 4, 0.2),         // «Sai do imposto»: as pilhas, a mão de F
  g(T_IMP1 + 1.0, C_R, "o"), g(T_PRA, C_R, "l", 6, -4, 0.2),               // «que todo mundo paga»: F com as notas
  g(T_PRA + 0.45, C_A, "io"), g(T_IMP, C_A, "l", 6, 0, 0.15),            // «Pra mim»: A entra
  g(T_ROUBO - 0.02, C_A, "l", 0, -10, 0.45), g(T_DV0, C_A, "l", 0, -16, 0.6),     // «imposto é roubo»
];
const LAST_G = camG0[camG0.length - 1];
const camG: Key[] = [...camG0, ...mergulhoJanela(T_DV0 + 0.01, T_KC, [LAST_G[1], LAST_G[2]], LAST_G[3], JAN_C, D_JAN, JAN_HP).slice(1)];

// o cartão inteiro em «real» (o número pulsa em «quatrocentos»); sai antes de 81,2 (a curtida ocupa y 11–29%)
const Linha413: React.FC = () => {
  const NOW = useNow(), b = NOW >= T_QUAT ? Math.exp(-(NOW - T_QUAT) / 0.25) : 0;   // o número pulsa em «quatrocentos»
  return (
    <div style={{ transform: `scale(${1 + 0.16 * b})`, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ fontSize: 124, lineHeight: 1.0, color: "#b3121b", whiteSpace: "nowrap" }}>≈ R$ 413</div>
      <div style={{ fontSize: 52, lineHeight: 1.05, whiteSpace: "nowrap" }}>MILHÕES POR ANO</div>
      <div style={{ marginTop: 6, fontSize: 26, lineHeight: 1.2, color: "#5b6e62", whiteSpace: "nowrap" }}>PLDO 2027, via imprensa</div>
    </div>
  );
};
const cartao413 = hud(camG, (
  <Cartao t0={T_REAL} t1={F_GOV - 0.25} w={720} h={340}>
    <div style={{ fontSize: 52, lineHeight: 1.1, whiteSpace: "nowrap" }}>CADA R$ 1 NO MÍNIMO</div>
    <Linha413 />
  </Cartao>), 540, 0.2 * 1920, 720, 340, 12.6, T_REAL - 0.01, F_GOV - 0.05);
// o peso «MÍNIMO» no balcão com as cordas para as quatro etiquetas e D (a aposentada) segurando uma delas; tudo preso à
// tela (a câmera segura parada de F_GOV + 0,3 a «Sai»), abaixo de 30% da altura (a curtida passa por cima até 84,0)
const ETQ: [React.ReactNode, number, number, number][] = [   // texto, x, y (px do quadro), entra em
  ["APOSENTADORIAS", 395, 790, T_APOS], ["BPC", 790, 760, T_APOS + 0.35], ["ABONO", 800, 905, T_BENEF], [<>SEGURO-<br />DESEMPREGO</>, 330, 925, T_BENEF + 0.3],
];
const PESO = { x: 540, y: 1150 }, MAO_D = { x: 668, y: 1215 };
const Peso: React.FC = () => {
  const NOW = useNow(), cai = clamp((NOW - (F_GOV + 0.05)) / 0.22), tr = NOW > T_AMARR && NOW < T_AMARR + 0.3 ? Math.sin((NOW - T_AMARR) * 60) * 4 * (1 - (NOW - T_AMARR) / 0.3) : 0;
  const puxa = outC(clamp((NOW - T_AMARR) / 0.25)), sai = clamp((NOW - (T_SAI - 0.25)) / 0.2), dP = clamp((NOW - (T_APOS + 0.1)) / 0.25);
  const py = PESO.y - (1 - cai * cai) * 90;   // cai pouco, no balcão (não atravessa o rosto de F)
  return (
    <div style={{ position: "absolute", inset: 0, ...BALOO, opacity: (NOW < F_GOV ? 0 : 1) * (1 - sai) }}>
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {ETQ.map(([, x, y, t0], i) => { const o = clamp((NOW - t0) / 0.15); return o > 0 ? <path key={i} d={`M ${PESO.x + (x - PESO.x) * 0.25} ${py - 60} Q ${(x + PESO.x) / 2} ${(y + py) / 2 + 60 * (1 - puxa)} ${x} ${y + 28}`} fill="none" stroke="#c9a46a" strokeWidth={9 + 3 * puxa} strokeLinecap="round" opacity={o} /> : null; })}
        {dP > 0 ? <path d={`M ${PESO.x + 70} ${py} Q ${PESO.x + 120} ${py + 140 - 60 * puxa} ${MAO_D.x} ${MAO_D.y}`} fill="none" stroke="#c9a46a" strokeWidth={9 + 3 * puxa} strokeLinecap="round" opacity={dP} /> : null}
      </svg>
      {dP > 0 ? <Img src={staticFile(`${FRAME.dir}d-cartao.png`)} maxRetries={10} style={{ position: "absolute", left: 612, top: 1000 + 300 * (1 - outC(dP)), width: 568, height: 1100, opacity: clamp(dP * 3) }} /> : null}
      <div style={{ position: "absolute", left: PESO.x - 135 + tr, top: py - 170, width: 270, height: 180 }}>
        <div style={{ position: "absolute", left: 95, top: 0, width: 80, height: 60, opacity: clamp(cai * 3), borderRadius: "40px 40px 0 0", border: "16px solid #2b2f36", borderBottom: "none", boxSizing: "border-box" }} />
        <div style={{ position: "absolute", left: 0, top: 50, width: 270, height: 130, opacity: clamp(cai * 3), background: "linear-gradient(#5b636e, #2b2f36)", clipPath: "polygon(12% 0, 88% 0, 100% 100%, 0 100%)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 54, lineHeight: 1, paddingTop: 10 }}>MÍNIMO</div>
      </div>
      {ETQ.map(([txt, x, y, t0], i) => {
        const o = clamp((NOW - t0) / 0.12), k = 0.6 + 0.4 * outC(clamp((NOW - t0) / 0.16)), b = NOW >= T_AMARR ? Math.exp(-(NOW - T_AMARR) / 0.3) : 0;
        return o > 0 ? <div key={i} style={{ position: "absolute", left: x - 200, top: y - 40, width: 400, display: "flex", justifyContent: "center", opacity: o, transform: `scale(${k * (1 + 0.08 * b)}) rotate(${(i % 2 ? 3 : -3)}deg)` }}>
          <div style={{ background: "#fbf8ef", border: "5px solid #1c1a17", borderRadius: 12, padding: "6px 16px 2px", fontSize: 38, lineHeight: 1.05, color: "#1f3f6a", textAlign: "center", whiteSpace: "nowrap", boxShadow: "0 8px 16px rgba(0,0,0,.4)" }}>{txt}</div>
        </div> : null;
      })}
    </div>
  );
};
const peso = hud(camG, <Peso />, 540, 960, 1080, 1920, 12.6, F_GOV - 0.02, T_SAI);

const sG: Shot = {
  a: A5, b: T_KC, fade: 0, cam: camG, hits: [T_QUAT, T_ROUBO],
  focus: (tt) => (tt < T_PRA ? 40 - (40 - D_F) * lin(tt, A5 + 0.3, A5 + 0.9) : D_F - 1.5 * lin(tt, T_PRA, T_PRA + 0.4)),
  atmos: { poeira: 14, seed: 551, de: A5, raios: { x: 0.5, ang: 0, cor: "rgba(170,205,255,.4)", forca: 0.3 } },
  layers: [fonte(), ...fundo(REP, A5 + 0.3), fG, janela(), pilha(0), pilha(1), pilha(2),
    voo(1), voo(2), naMao(), roubo(), aG, cartao413, peso],
};

// =====================================================================================================================
// sK · a cozinha (T_KC → FIM5): as quatro, o cartão «MANDA PRA», os três carimbos e o mergulho no holerite de J
// =====================================================================================================================
const D_P = 9.48;
const T_ENTRA = T_KC + 0.15;
const J_P: P3 = [585, 1125, 550], D_JP = D_P - 0.04;
const T_HOL = T_DEPENDE - 0.12;
const kK = gente(COZ, [[0, "k-paga"], [T_PAGOU, "k-calculadora"]], [300, 1080, 520], D_P, { pop: T_ENTRA, flip: true });
const dK = gente(COZ, [[0, "d-cartao"]], [432, 1050, 500], D_P + 0.02, { pop: T_ENTRA + 0.24 });
const gK = gente(COZ, [[0, "g-esmalte"], [T_PAGOU, "g-hesita"]], [738, 1060, 520], D_P + 0.01, { pop: T_ENTRA + 0.72 });
const jK = gente(COZ, [[0, "j-holerite"], [T_DOM, "j-comemora"], [T_EVOCE + 0.15, "j-desconfia"], [T_HOL, "j-holerite"]], J_P, D_JP,
  { pop: T_ENTRA + 0.48, quieto: T_KC });

// o holerite de J (projeto 540 × 640), desenhado maior que o pintado, com os dedões por cima; o carimbo «R$ 1.743 ·
// JANEIRO» já está no papel e, nos últimos 0,6 s, o carimbo de madeira volta, encosta e sobe levando a marca
const HOL = { dw: 540, dh: 640 };
const T_VOLTA = FIM5 - 0.62, T_TOQUE = T_VOLTA + 0.22;
const Dedao: React.FC<{ x: number; y: number; flip?: boolean }> = ({ x, y, flip }) => (
  <svg width={70} height={100} viewBox="0 0 70 100" style={{ position: "absolute", left: x - 35, top: y - 50, transform: flip ? "scaleX(-1)" : undefined, overflow: "visible" }}>
    <path d="M10 95 C 4 60, 6 30, 22 12 C 34 0, 52 6, 54 24 C 56 44, 50 70, 46 95 Z" fill="#d79763" stroke="#1a1410" strokeWidth={6} strokeLinejoin="round" />
    <path d="M24 22 C 30 16, 42 16, 44 26" fill="none" stroke="#a96c42" strokeWidth={4} strokeLinecap="round" />
  </svg>
);
const Holerite: React.FC = () => {
  const NOW = useNow(), u = NOW - T_TOQUE, marca = u < 0.06 ? 1 : 1 - clamp((u - 0.06) / 0.18);
  return (
    <div style={{ position: "absolute", inset: 0, ...BALOO, color: "#1c1a17" }}>
      <div style={{ position: "absolute", inset: 0, background: "#fbf8ef", borderRadius: 8, boxShadow: "0 14px 30px rgba(0,0,0,.45)", border: "4px solid #2a221a" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 88, background: "#1f5a3a", borderRadius: "8px 8px 0 0", display: "flex", alignItems: "center", paddingLeft: 30 }}>
        <span style={{ color: "#fff", fontSize: 50, lineHeight: 1 }}>HOLERITE</span>
      </div>
      <div style={{ position: "absolute", left: 30, top: 112, fontSize: 38, lineHeight: 1 }}>EMPREGADA DOMÉSTICA</div>
      <div style={{ position: "absolute", left: 30, top: 186, fontSize: 32, lineHeight: 1, color: "#56625b" }}>SALÁRIO</div>
      <div style={{ position: "absolute", left: 26, top: 228, fontSize: 96, lineHeight: 1, color: marca > 0.5 ? "#8a8480" : "#1c1a17" }}>R$ 1.621</div>
      {marca > 0.02 ? <div style={{ position: "absolute", left: 20, top: 284, width: 400 * marca, height: 13, background: "#c81e1e", transform: "rotate(-5deg)", borderRadius: 6 }} /> : null}
      <div style={{ position: "absolute", left: 0, right: 0, top: 380, display: "flex", justifyContent: "center", opacity: marca }}>
        <div style={{ ...BALOO, fontSize: 70, lineHeight: 1.0, color: "#127a3a", border: "7px solid #127a3a", borderRadius: 12, padding: "10px 22px 2px", transform: "rotate(-6deg)", background: "rgba(240,255,240,.6)", whiteSpace: "nowrap", textAlign: "center" }}>R$ 1.743<br />· JANEIRO ·</div>
      </div>
      {[575, 605].map((y, i) => <div key={y} style={{ position: "absolute", left: 30, width: 280 + 90 * i, top: y, height: 14, borderRadius: 7, background: "rgba(60,60,50,.15)" }} />)}
      <div style={{ position: "absolute", left: 270, top: 545 }}><Carimbo bate={T_TOQUE} larg={300} tinta="#127a3a" sobeAte={1.9} /></div>
      <Dedao x={10} y={560} /><Dedao x={530} y={548} flip />
    </div>
  );
};
// o papel na mão de J: o desenho dela (x 232–388, y 403–512 de 501 × 1384) fica por baixo; o nosso, maior, com centro em
// (0,62; 0,345) da imagem e 0,26 da altura dela
// Com o LACO do capítulo 1: o MESMO papel (a camada HTML dele em D_HOL), já carimbado (o relógio aqui é o do episódio), nas
// mesmas proporções da mão de J (centro 0,609 × 0,375 do recorte; 0,264 da altura dela).
type Laco = { s1: Shot; camS1: Key[]; C0: [number, number, number]; D_HOL: number };
const LACO = (M1 as unknown as { LACO?: Laco }).LACO;
const ehFiltro = (L: Layer) => L.d === 60 && L.w === 1 && L.h === 1;
const HOL1L = LACO?.s1.layers.find((L) => L.html && !ehFiltro(L) && Math.abs(L.d - LACO.D_HOL) < 0.005);
const HOL1 = HOL1L ? (HOL1L.html as React.ReactElement<{ children: React.ReactNode }>).props.children : null;
const PAPEL = HOL1 ? { dw: 540, dh: 750, fx: 0.609, fy: 0.375, k: 0.264 } : { dw: HOL.dw, dh: HOL.dh, fx: 0.62, fy: 0.352, k: 0.25 };
const D_HOL5 = D_JP - 0.02;
const HOL_C = naImg(COZ, "j-holerite", J_P, D_HOL5, PAPEL.fx, PAPEL.fy), HOL_H = pw(COZ, J_P[2] * PAPEL.k, D_HOL5), HOL_W = HOL_H * (PAPEL.dw / PAPEL.dh);
// `laco`: o papel no relógio do capítulo 1 (t − T_LAST): em «Depende» o carimbo de madeira está encostado nele e sobe até o
// quadro 0 (o 1.621 ainda sem risco); assim, no corte, os dois papéis são o mesmo desenho no mesmo instante
const N_LAST = Math.round(FIM5 * FPS) - 1, T_LAST = N_LAST / FPS;
const Atrasa: React.FC<{ children: React.ReactNode }> = ({ children }) => <Freeze frame={useCurrentFrame() - N_LAST}>{children}</Freeze>;
const holerite = (de: number, ate?: number, laco = false): Layer => Hw(HOL1 ? (laco ? <Atrasa>{HOL1}</Atrasa> : <>{HOL1}</>) : <Holerite />, HOL_C, D_HOL5, HOL_W, HOL_H, PAPEL.dw, PAPEL.dh, { from: de, to: ate,
  mv: (tt) => ({ o: clamp((tt - de) / 0.06) }) });
// a emenda: o mergulho entra no papel (7000 px de altura: o motor não desenha camada a menos de 0,25 da câmera, então
// não dá para ir mais fundo), corta para as camadas do quadro 0 e recua até a câmera dele
const T_BC = FIM5 - 0.55;
const MX = 210, MY = 300, ALTO_M = 7000;
const noPapel = (C: V2, hw: number, xd: number, yd: number): V2 => soma(C, [((xd - PAPEL.dw / 2) / PAPEL.dh) * hw, ((yd - PAPEL.dh / 2) / PAPEL.dh) * hw]);
const zPapel = (hw: number, d: number, alto: number) => d - (hw * F) / alto;

// cartão «MANDA PRA» e os três carimbos (presos à tela, no alto: depois da curtida o alto é livre)
const Z_J = 2.1, Z_V = 0.85;
const ROSTO_J = naImg(COZ, "j-holerite", J_P, D_JP, 0.5, 0.16);
const MEIO: V2 = Wc(COZ, 505, 760, D_P);
// último quadro: o holerite com ≈ 0,39 da altura do quadro, centro a 0,45 (cozinha desfocada atrás)
const Z_FIM = (D_JP - 0.02) - (HOL_H * F) / (0.39 * 2 * FRAME.H2);
const C_FIM: V2 = mira(HOL_C, D_JP - 0.02, Z_FIM, 0.5, 0.45);
const camK: Key[] = [
  K(T_KC, [0, 0], 0, 0),
  KZ(T_ENTRA + 1.1, soma(MEIO, [0, 0]), 0.45, 0, "io"),               // as quatro entram
  KZ(T_MANDA - 0.05, soma(MEIO, [10, -6]), 0.6, 0, "l"),
  kc(COZ, T_MANDA + 0.4, ROSTO_J, D_JP, Z_J, 0.5, 0.42, "o"),          // «Manda pra doméstica»
  kc(COZ, T_EVOCE, ROSTO_J, D_JP, Z_J + 0.2, 0.5, 0.42, "l"),
  KZ(T_EVOCE + 0.42, soma(MEIO, [0, 20]), Z_V, 0, "io"),               // «E você: ganhou, ficou de fora ou pagou?»
  KZ(T_DEPENDE - 0.02, soma(MEIO, [6, 14]), Z_V + 0.25, 0, "l"),
  ...(LACO ? [K(T_BC - 0.07, noPapel(HOL_C, HOL_H, MX, MY), zPapel(HOL_H, D_HOL5, ALTO_M), 0, "i"),   // «Depende de uma coisa:» mergulho no papel
    K(T_BC, noPapel(HOL_C, HOL_H, MX, MY), zPapel(HOL_H, D_HOL5, ALTO_M), 0, "l")]
    : [K(FIM5 - 0.3, C_FIM, Z_FIM - 0.25, 0, "io"), K(FIM5, C_FIM, Z_FIM, 0, "l")]),
];
const D_HUD = 3.2;
const cartaoManda = hud(camK, (
  <Cartao t0={T_MANDA} t1={T_EVOCE - 0.05} w={720} h={270}>
    <div style={{ fontSize: 52, lineHeight: 1.1 }}>MANDA PRA:</div>
    <div style={{ fontSize: 96, lineHeight: 1.0, color: "#1f5a8a" }}>A DOMÉSTICA</div>
    <div style={{ fontSize: 52, lineHeight: 1.1 }}>QUE VOCÊ CONHECE</div>
  </Cartao>), 540, 0.18 * 1920, 720, 270, D_HUD, T_MANDA - 0.01, T_EVOCE + 0.2);
const CARIMBOS: [React.ReactNode, number, string, number, number][] = [
  ["GANHOU", T_GANHOU, "#127a3a", 0.25, -6], [<>FICOU<br />DE FORA</>, T_FICOU, "#1c1a17", 0.5, 4], ["PAGOU", T_PAGOU, "#c81e1e", 0.75, -5],
];
const carimbos = CARIMBOS.map(([txt, t0, cor, fx, rot]) => hud(camK,
  <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}><Marca txt={txt} t0={t0} fs={typeof txt === "string" ? 56 : 42} cor={cor} rot={rot} /></div>,
  fx * 1080, 0.2 * 1920, 270, 230, D_HUD, t0 - 0.01, T_DEPENDE + 0.3));
const sK: Shot = {
  a: T_KC, b: FIM5, fade: 0, cam: camK,
  focus: (tt) => 40 - (40 - D_P) * lin(tt, T_KC + 0.3, T_KC + 0.9),
  atmos: { poeira: 18, seed: 552, de: T_KC, raios: { x: 0.3, ang: 18, forca: 0.45 } },
  layers: [fonte(), ...fundo(COZ, T_KC + 0.3), kK, dK, gK, jK, holerite(T_ENTRA + 0.8, T_DOM), holerite(T_HOL, undefined, !!LACO), cartaoManda, ...carimbos],
};
if (LACO) sK.b = T_BC;

// =====================================================================================================================
// sL · a emenda (T_BC → FIM5): as camadas do 1º plano do capítulo 1 no relógio dele (clock = t − T_LAST: no último
// quadro, o tempo 0 do filme); as camadas HTML dele leem o quadro do Remotion, então vão atrasadas pelo Freeze. A câmera sai
// de dentro do papel dele (o mesmo pedaço, no mesmo tamanho) e assenta na câmera do quadro 0.
// =====================================================================================================================
const sL: Shot | null = LACO && HOL1L ? (() => {
  const L1 = LACO.s1.layers.filter((L) => !ehFiltro(L)).map((L) => (L.html ? { ...L, html: <Atrasa>{L.html}</Atrasa> } : L));
  const mvH = HOL1L.mv?.(T_BC - T_LAST) ?? {};
  const PU_C: V2 = [((HOL1L.x + (mvH.dx ?? 0)) * HOL1L.d) / F, ((HOL1L.y + (mvH.dy ?? 0)) * HOL1L.d) / F], PU_H = (HOL1L.h * HOL1L.d) / F;
  const c0 = camAt(LACO.camS1, 0);
  const foco1 = (lt: number) => (typeof LACO.s1.focus === "number" ? LACO.s1.focus : LACO.s1.focus(lt));
  return {
    a: T_BC, b: FIM5, fade: 0, clock: (tt: number) => tt - T_LAST, focus: (tt: number) => foco1(tt - T_LAST), atmos: LACO.s1.atmos,
    cam: [K(T_BC, noPapel(PU_C, PU_H, MX, MY), zPapel(PU_H, HOL1L.d, ALTO_M), 0), K(T_BC + 0.07, noPapel(PU_C, PU_H, MX, MY), zPapel(PU_H, HOL1L.d, ALTO_M), 0, "l"),
      K(T_LAST, [c0[1], c0[2]], c0[3], c0[4] ?? 0, "o")],
    layers: [fonte(), ...L1],
  };
})() : null;

export const SHOTS: Shot[] = sL ? [sG, sK, sL] : [sG, sK];
// a emenda sem o LACO do capítulo 1: câmera e papel do último quadro (FIM5), para o capítulo 1 começar igual
export const EMENDA5 = { laco: !!sL, cam: sL ? camAt(sL.cam, FIM5) : camAt(camK, FIM5), HOL_C, HOL_H, HOL_W, D_HOL: D_HOL5, T_BC, T_LAST };
export const SONDA = { C_W, C_Q, C_R, C_A, JAN_C, JAN_HP, ROSTO_F, NOTA_C, NOTA_H, HOL_C, HOL_H, T_KC, T_DV0 };
