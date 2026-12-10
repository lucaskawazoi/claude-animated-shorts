import { t, fim, SEC } from "./pix-base";
// Capítulo 2 do «Pix no CPF» (Quem Paga?, em pé, filme em camadas): fim do capítulo 1 (≈21,7 s na voz v5.3) → FIM. Duas pistas, cada uma num lugar mais fundo e
// mais frio, com o mecanismo desenhado no mundo e a prova como papel na cena.
// 1 · O Pix por dentro (A0 → T_PL): a câmera sobe ao longo do tubo até a placa «PISTA 1»; quem narra sobe de baixo lendo a
//     folha e ergue a caneta em «razão». Um tubo de vidro passa rente à lente (varrida) e revela o aparelho: o papelzinho
//     «PIX · R$ 150» corre no tubo e passa sob um carimbo que NÃO desce (luz verde); desce pela boca «PIX» e cai no funil
//     «VENDA» em «venda» (impacto), onde o carimbo «IMPOSTO» bate. A folha da lei entra e a caneta fecha o círculo em
//     «serviços». As bocas PIX, DINHEIRO e CARTÃO acendem na palavra e despejam no mesmo funil. «tanto faz»: ele dá de ombros,
//     e a câmera mergulha na boca de saída do funil, que é a janela para o plenário.
// 2 · O plenário (T_PL → FIM): «PISTA 2»; os senadores sobem de trás das bancadas; o crachá «CPF» com a manicure desce em
//     «quem»; o calendário «1º JAN 2027» desce numa corda em «entra»; em «imposto» a lista (papel) e a manchete da Agência
//     Senado; «+ CBS · NOVO» carimbado em «pagava»; a câmera avança devagar, um senador baixa o braço e, em «dez», ergue de
//     novo quando o painel acende «10,5%» (impacto); depois da fala a câmera mergulha no painel, que vira a janela para a
//     repartição (cen-reparticao-guiche), cheia em FIM.
// Peças que faltavam no kit (Doc/Hw/Hz, aparelho, folha, crachá, senador atrás da bancada, painel-telão) estão aqui embaixo.
import React from "react";
import { Img, staticFile } from "remotion";
import { camAt, FRAME } from "./motor";
import type { Key, Layer, Mv, Shot } from "./motor";
import { F, K, mergulhoJanela, outC, clamp } from "./kit";
import { cena, Wc, pxc, fatias, nitido, FONT, H, useNow, lin, Janela, STAMPL, SIGN, DIM, asp } from "./camadas";
import type { V2, Cena } from "./camadas";

// ---------- tempos (todos da narração; fixos só o começo e o fim) ----------
const A0 = SEC.p4.end + 0.11;                         // = FIM1 do capítulo 1
const FIM = SEC.p6.end + 0.85;
const T_RAZAO = t("p5", "razão"), F_COISA = fim("p5", "coisa");
const T_A = t("p5", "A"), T_COBRA1 = t("p5", "cobra"), T_PIX1 = t("p5", "Pix"), T_COBRA2 = t("p5", "cobra", 2);
const T_VENDA = t("p5", "venda"), F_VENDA = fim("p5", "venda"), T_SERV = t("p5", "serviço");
const T_PIX2 = t("p5", "Pix", 2), T_DIN = t("p5", "dinheiro"), T_CAR = t("p5", "cartão"), T_TANTO = t("p5", "tanto");
const T_PL = (SEC.p5.end + SEC.p6.start) / 2;           // corte tubos → plenário, na pausa entre os parágrafos
const T_PISTA2 = t("p6", "Pista"), T_QUEM = t("p6", "quem"), F_CPF = fim("p6", "CPF"), T_ENTRA = t("p6", "Ano-Novo"); // a folha vira em «ganha de Ano-Novo»
const T_IMP = t("p6", "imposto"), T_PAG = t("p6", "pagava"), T_DEZ = t("p6", "dez");
const T_FALA = SEC.p6.end + 0.12;                         // painel e manchete legíveis até aqui; depois, o mergulho

// ---------- cenas fatiadas ----------
const PIX = cena("cen-dentro-do-pix", [40, 33.55, 14.94, 8.79, 6.0], 1024, 1536);
const PLEN = cena("cen-plenario", [40, 38.73, 18.94, 9.07, 6.0], 1024, 1536);
const REP = cena("cen-reparticao-guiche", [40, 28.42, 19.14, 14.19, 6.0], 1024, 1536);
// chão de quem pisa (fatias.py ponto): o chão de quem narra (640, 1150) e o tubo da placa (600, 305) estão na p2 do Pix;
// as bancadas dos senadores (280, 731) e (745, 724) na p2 do plenário; o painel (502, 275) na p0 (a parede)
const D_PIX = 14.94 - 0.01, D_SEN = 18.94 - 0.01;
// fatias nítidas até `t` (o corte de entrada mostra a pintura como a janela do plano anterior); depois, as mesmas com o
// desfoque do foco (só o mergulho usa)
const fundo = (c: Cena, t: number): Layer[] => [...nitido(fatias(c)).map((l) => ({ ...l, to: t })), ...fatias(c).map((l) => ({ ...l, from: t, sharp: false }))];
const pw = (c: Cena, px: number, d: number) => (px * pxc(c) * d) / F; // px da pintura → mundo, na profundidade d

// ---------- utilitários ----------
// câmera [cx, cy] para o ponto p (profundidade d) cair na fração (fx, fy) do quadro com a câmera em z
const mira = (p: V2, d: number, z: number, fx = 0.5, fy = 0.5): V2 =>
  [p[0] - ((fx - 0.5) * 2 * FRAME.W2 * (d - z)) / F, p[1] - ((fy - 0.5) * 2 * FRAME.H2 * (d - z)) / F];
// ponto de mundo, na profundidade d, que a câmera [cx, cy, z] vê na fração (fx, fy) do quadro
const ponto = (c: [number, number, number], d: number, fx: number, fy: number): V2 =>
  [c[0] + ((fx - 0.5) * 2 * FRAME.W2 * (d - c[2])) / F, c[1] + ((fy - 0.5) * 2 * FRAME.H2 * (d - c[2])) / F];
const soma = (a: V2, b: V2): V2 => [a[0] + b[0], a[1] + b[1]];
// deslocamento em mundo (dx, dy) → unidades da camada na profundidade d
const mvW = (d: number, f: (tt: number) => Mv) => (tt: number): Mv => { const m = f(tt); return { ...m, dx: ((m.dx ?? 0) * F) / d, dy: ((m.dy ?? 0) * F) / d }; };
// HTML desenhado em px de projeto (dw × dh) e escalado para a camada
const Doc: React.FC<{ w: number; h: number; dw: number; dh: number; children?: React.ReactNode }> = ({ w, h, dw, dh, children }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: dw, height: dh, transform: `scale(${w / dw}, ${h / dh})`, transformOrigin: "0 0" }}>{children}</div>
  </div>
);
// camada HTML com centro p e tamanho de mundo ww × hw na profundidade d
const Hw = (el: React.ReactNode, p: V2, d: number, ww: number, hw: number, dw: number, dh: number, extra: Partial<Layer> = {}): Layer =>
  H((w, h) => <Doc w={w} h={h} dw={dw} dh={dh}>{el}</Doc>, p[0], p[1], d, ww, hw, extra);
// a mesma, em tamanho real (1 px de projeto = 1 px de tela) com a câmera em zRef
const Hz = (el: React.ReactNode, p: V2, d: number, dw: number, dh: number, zRef: number, extra: Partial<Layer> = {}): Layer =>
  Hw(el, p, d, (dw * (d - zRef)) / F, (dh * (d - zRef)) / F, dw, dh, extra);
const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
const BALOO: React.CSSProperties = { fontFamily: "Baloo", fontWeight: 800 };

// placa pendurada por duas correntes (cai de cima, balança, e pode subir de volta em `sai`)
const Placa: React.FC<{ txt: string; t0: number; sai?: number }> = ({ txt, t0, sai }) => {
  const NOW = useNow(), a = Math.max(0, NOW - t0);
  const desce = (1 - outC(lin(NOW, t0, t0 + 0.3))) * -420 - (sai ? Math.pow(lin(NOW, sai, sai + 0.3), 2) * 1800 : 0);
  const rot = 11 * Math.exp(-2.6 * a) * Math.sin(8.5 * a);
  return (
    <div style={{ width: 420, height: 300, position: "relative", transform: `translateY(${desce}px) rotate(${rot}deg)`, transformOrigin: "50% 0" }}>
      <svg width={420} height={300} style={{ position: "absolute", left: 0, top: 0 }}>
        <line x1={120} y1={0} x2={140} y2={128} stroke="#9a7a3a" strokeWidth={7} strokeDasharray="12 6" />
        <line x1={300} y1={0} x2={280} y2={128} stroke="#9a7a3a" strokeWidth={7} strokeDasharray="12 6" />
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 120, display: "flex", justifyContent: "center" }}>
        <div style={{ ...SIGN, ...BALOO, fontSize: 82, lineHeight: 1.25, whiteSpace: "nowrap" }}>{txt}</div>
      </div>
    </div>
  );
};

// =====================================================================================================================
// 1 · O PIX POR DENTRO
// =====================================================================================================================
// quem narra, de pé no chão da pintura (640, 1150), sobe de baixo; a troca de pose mantém a cabeça no lugar
const NAR_P = Wc(PIX, 640, 1150, D_PIX), NAR_H = pw(PIX, 500, D_PIX), T_SOBE = A0 + 0.32;
const cab = (src: string) => -(DIM[src].head![0] - 0.5) * NAR_H * asp(src); // desloca para a cabeça ficar no x da âncora
const poseDx = (tt: number) => (tt >= T_TANTO ? cab("a-tantofaz") : tt >= T_RAZAO ? cab("a-aponta") : cab("a-le"));
const NAR_CAB: V2 = [NAR_P[0], NAR_P[1] - NAR_H + 0.161 * NAR_H];
// some na varrida (no aparelho a cabeça dele cairia atrás das placas das bocas) e sobe de baixo de novo em «Cobra da venda»
const T_VOLTA = t("p5", "cobra", 2) - 0.05;
const narrador = (sobe: number, de: number, ate?: number): Layer => ({
  src: "a-le.png", x: (NAR_P[0] * F) / D_PIX, y: (NAR_P[1] * F) / D_PIX, h: (NAR_H * F) / D_PIX, d: D_PIX, base: true, life: 1, shadow: true,
  from: de, to: ate, swap: [[T_RAZAO, "a-aponta.png"], [T_TANTO, "a-tantofaz.png"]],
  mv: mvW(D_PIX, (tt) => ({ dx: poseDx(tt), dy: (1 - outC(lin(tt, sobe, sobe + 0.45))) * 1300 })),
});
// «PISTA 1» pendurada no tubo de cima da pintura (centro (600, 400); as correntes começam no tubo, y ≈ 305)
const T_PLACA1 = t("p5", "Pista") - 0.02;
const PLACA1 = Hw(<Placa txt="PISTA 1" t0={T_PLACA1} />, Wc(PIX, 600, 400, D_PIX), D_PIX, pw(PIX, 269, D_PIX), pw(PIX, 192, D_PIX), 420, 300, { from: T_PLACA1 });

// ---------- o aparelho (HTML/SVG em px do aparelho; 1 px = 1 px de tela com a câmera em z = 3) ----------
const DM = 6, RS = (DM - 3) / F;
const RO: V2 = [-40, -60];
const R = (x: number, y: number): V2 => [RO[0] + x * RS, RO[1] + y * RS];
const RX0 = -2100, RY0 = -1800, RW = 2600, RH = 2550;
const TUBO_Y = -620, CURVA_X = -400, BOCA_Y = -200, BOCAS = [-250, 0, 250], CARIMBO_X = -760, FUNIL_Y = -80;
const VENDA_Y = 70, IMPOSTO_Y = 192, SAIDA_Y = 520;
const NOMES = ["PIX", "DINHEIRO", "CARTÃO"], LARG = [150, 250, 210], ACENDE = [T_PIX2, T_DIN, T_CAR], T_APAGA = T_TANTO - 0.2;

// o papelzinho: entra pela esquerda, passa sob o carimbo em «cobra», faz a curva, desce e cai no funil em «venda»
const papel = (tt: number) => {
  const t0 = T_A - 0.05, t1 = T_COBRA1, t2 = T_PIX1 + 0.05, t3 = t2 + 0.25, t4 = t3 + 0.32, t5 = T_VENDA - 0.03;
  if (tt < t0 || tt > t5 + 0.04) return null;
  if (tt < t1) return { x: -1750 + (CARIMBO_X + 1750) * lin(tt, t0, t1), y: TUBO_Y, r: 0, s: 1 };
  if (tt < t2) return { x: CARIMBO_X + (CURVA_X - CARIMBO_X) * lin(tt, t1, t2), y: TUBO_Y, r: 0, s: 1 };
  if (tt < t3) { const a = (Math.PI / 2) * lin(tt, t2, t3); return { x: CURVA_X + 150 * Math.sin(a), y: TUBO_Y + 150 - 150 * Math.cos(a), r: (a * 180) / Math.PI, s: 1 }; }
  if (tt < t4) return { x: -250, y: -470 + 260 * lin(tt, t3, t4), r: 90, s: 1 };
  const p = lin(tt, t4, t5);
  return { x: -250 + 210 * p, y: BOCA_Y + 10 + 170 * p * p, r: 90 + 75 * p, s: 1 - 0.3 * p };
};

const item = (j: number, k: number) => {
  if (j === 0) return <g><rect x={-27} y={-17} width={54} height={34} rx={4} fill="#f4f6f2" stroke="#8aa0a8" strokeWidth={2} />
    <rect x={-18} y={-7} width={36} height={4} fill="#9db0b8" /><rect x={-18} y={3} width={24} height={4} fill="#9db0b8" /></g>;
  if (j === 1) return k % 3 === 0
    ? <g><circle r={15} fill="#e2b33c" stroke="#8a6414" strokeWidth={3} /><circle r={8} fill="none" stroke="#b88a20" strokeWidth={2} /></g>
    : <g><rect x={-31} y={-15} width={62} height={30} rx={3} fill="#4f9a5a" stroke="#2c5e33" strokeWidth={2} /><ellipse rx={9} ry={8} fill="#8fd09a" /></g>;
  return <g><rect x={-27} y={-17} width={54} height={34} rx={5} fill={k % 2 ? "#2556b0" : "#c79a2c"} stroke="#11203a" strokeWidth={2} />
    <rect x={-17} y={-6} width={12} height={9} rx={2} fill="#f1d27a" /></g>;
};

const PapelPix: React.FC<{ p: { x: number; y: number; r: number; s: number } }> = ({ p }) => (
  <g transform={`translate(${p.x} ${p.y}) rotate(${p.r}) scale(${p.s})`}>
    <rect x={-152} y={-47} width={304} height={94} rx={8} fill="#fbfbf6" stroke="#7d97a1" strokeWidth={3} />
    <text x={0} y={4} textAnchor="middle" dominantBaseline="central" style={{ ...BALOO, fontSize: 46 }} fill="#10303d">PIX · R$ 150</text>
  </g>
);

const Aparelho: React.FC = () => {
  const NOW = useNow();
  const pap = papel(NOW);
  const venda = NOW >= T_VENDA, kv = venda ? Math.exp(-(NOW - T_VENDA) / 0.25) : 0;
  const dtC = NOW - T_COBRA1, treme = Math.abs(dtC) < 0.3 ? Math.sin(dtC * 60) * 5 * (1 - Math.abs(dtC) / 0.3) : 0;
  const verde = 0.75 + 0.25 * Math.sin(NOW * 7) + (Math.abs(dtC) < 0.35 ? 0.6 : 0);
  // o que cai das bocas acesas, e o que desce dentro dos tubos de dinheiro e de cartão
  const cai: React.ReactNode[] = [];
  BOCAS.forEach((bx, j) => {
    if (NOW < ACENDE[j]) return;
    for (let k = 0; k < 40; k++) {
      const a = NOW - (ACENDE[j] + k * 0.085);
      if (a < 0 || a > 0.36) continue;
      const p = a / 0.36, jit = r01(k, j) - 0.5;
      cai.push(<g key={`c${j}-${k}`} transform={`translate(${bx * (1 - 0.6 * p) + jit * 50} ${BOCA_Y + 12 + 165 * p * p}) rotate(${jit * 160 + p * 240 * (k % 2 ? 1 : -1)})`}>{item(j, k)}</g>);
    }
  });
  const dentro: React.ReactNode[] = [];
  [1, 2].forEach((j) => {
    for (let k = 0; k < 6; k++) {
      const y = RY0 + (((k * 270 + NOW * (NOW >= ACENDE[j] ? 520 : 90)) % 1560)), x = BOCAS[j] + (r01(k, j + 7) - 0.5) * 50;
      if (y > BOCA_Y - 30) continue;
      dentro.push(<g key={`d${j}-${k}`} opacity={0.8} transform={`translate(${x} ${y}) rotate(${(r01(k, j) - 0.5) * 90})`}>{item(j, k + 1)}</g>);
    }
  });
  const latao = "url(#c2-latao)", lataoV = "url(#c2-lataoV)";
  return (
    <svg width="100%" height="100%" viewBox={`${RX0} ${RY0} ${RW} ${RH}`} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <defs>
        <linearGradient id="c2-latao" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5e3f10" /><stop offset=".28" stopColor="#e9c76c" /><stop offset=".55" stopColor="#a0712a" />
          <stop offset=".8" stopColor="#f2d88e" /><stop offset="1" stopColor="#5e3f10" />
        </linearGradient>
        <linearGradient id="c2-lataoV" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2d88e" /><stop offset=".45" stopColor="#b8862b" /><stop offset="1" stopColor="#5e3f10" />
        </linearGradient>
        <linearGradient id="c2-vidroH" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="rgba(175,250,255,.62)" /><stop offset=".2" stopColor="rgba(90,220,245,.20)" />
          <stop offset=".75" stopColor="rgba(50,180,225,.18)" /><stop offset="1" stopColor="rgba(15,110,140,.55)" />
        </linearGradient>
        <linearGradient id="c2-vidroV" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="rgba(15,110,140,.55)" /><stop offset=".22" stopColor="rgba(175,250,255,.55)" />
          <stop offset=".45" stopColor="rgba(90,220,245,.18)" /><stop offset="1" stopColor="rgba(15,110,140,.55)" />
        </linearGradient>
        <linearGradient id="c2-funil" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#4a3210" /><stop offset=".3" stopColor="#c8994a" /><stop offset=".5" stopColor="#f0d590" />
          <stop offset=".75" stopColor="#9c6c26" /><stop offset="1" stopColor="#3e2a0c" />
        </linearGradient>
        <radialGradient id="c2-luz"><stop offset="0" stopColor="rgba(255,214,110,.95)" /><stop offset="1" stopColor="rgba(255,200,80,0)" /></radialGradient>
        <radialGradient id="c2-verde"><stop offset="0" stopColor="rgba(120,255,150,.95)" /><stop offset="1" stopColor="rgba(80,255,120,0)" /></radialGradient>
        <clipPath id="c2-acima"><rect x={RX0} y={RY0} width={RW} height={FUNIL_Y - RY0} /><ellipse cx={0} cy={FUNIL_Y} rx={284} ry={40} /></clipPath>
      </defs>

      {/* tubos de dinheiro e de cartão (vêm do teto) */}
      {[1, 2].map((j) => (
        <g key={`tubo${j}`}>
          <rect x={BOCAS[j] - 65} y={RY0} width={130} height={BOCA_Y - RY0} fill="url(#c2-vidroV)" />
        </g>
      ))}
      {dentro}
      {[1, 2].map((j) => (
        <g key={`brilho${j}`}>
          <rect x={BOCAS[j] - 50} y={RY0} width={10} height={BOCA_Y - RY0} fill="rgba(255,255,255,.4)" />
          {[-1350, -950].map((y) => <rect key={y} x={BOCAS[j] - 78} y={y} width={156} height={36} rx={6} fill={latao} />)}
        </g>
      ))}

      {/* o tubo do Pix: horizontal, curva e descida até a boca PIX */}
      <rect x={RX0} y={TUBO_Y - 65} width={CURVA_X - RX0} height={130} fill="url(#c2-vidroH)" />
      <path d={`M ${CURVA_X} ${TUBO_Y} A 150 150 0 0 1 -250 -470`} stroke="rgba(110,225,250,.32)" strokeWidth={130} fill="none" />
      <rect x={-315} y={-470} width={130} height={270} fill="url(#c2-vidroV)" />
      {pap && pap.r <= 90 ? <PapelPix p={pap} /> : null}
      <rect x={RX0} y={TUBO_Y - 65} width={CURVA_X - RX0} height={130} fill="rgba(120,230,255,.09)" />
      <rect x={RX0} y={TUBO_Y - 54} width={CURVA_X - RX0} height={10} fill="rgba(255,255,255,.45)" />
      <path d={`M ${CURVA_X} ${TUBO_Y - 52} A 202 202 0 0 1 -198 -470`} stroke="rgba(255,255,255,.35)" strokeWidth={10} fill="none" />
      <rect x={-302} y={-470} width={10} height={270} fill="rgba(255,255,255,.4)" />
      {[-1950, -1550, -1150, -480].map((x) => <rect key={x} x={x} y={TUBO_Y - 80} width={38} height={160} rx={6} fill={lataoV} />)}

      {/* o carimbo que NÃO desce: haste do teto, caixa de latão, luz vermelha apagada e luz verde acesa */}
      <rect x={CARIMBO_X - 14} y={RY0} width={28} height={-930 - RY0} fill="#36414b" />
      <rect x={CARIMBO_X - 110} y={-930} width={220} height={152} rx={16} fill={latao} stroke="#4a3210" strokeWidth={4} />
      <circle cx={CARIMBO_X - 52} cy={-854} r={19} fill="#4a1616" stroke="#2a0c0c" strokeWidth={4} />
      <circle cx={CARIMBO_X + 52} cy={-854} r={60} fill="url(#c2-verde)" opacity={clamp(verde * 0.8)} />
      <circle cx={CARIMBO_X + 52} cy={-854} r={19} fill="#6dff95" stroke="#1d5a2c" strokeWidth={4} />
      <rect x={CARIMBO_X - 80} y={-780 + treme} width={160} height={62} rx={6} fill="#5a3a1c" stroke="#2a1a0a" strokeWidth={4} />
      <rect x={CARIMBO_X - 86} y={-722 + treme} width={172} height={16} rx={4} fill="#7a1c1c" />

      {/* bocas: colar de latão, luz e placa; acendem na palavra */}
      {BOCAS.map((bx, j) => {
        // a placa só mostra o nome aceso, na palavra; apaga antes de «tanto faz» (a câmera sai e elas sairiam cortadas)
        const on = NOW >= ACENDE[j] && NOW < T_APAGA, k = on ? Math.exp(-(NOW - ACENDE[j]) / 0.2) : 0;
        return (
          <g key={`boca${j}`}>
            {on ? <polygon points={`${bx - 60},${BOCA_Y} ${bx + 60},${BOCA_Y} ${bx + 120},${BOCA_Y + 150} ${bx - 120},${BOCA_Y + 150}`} fill="rgba(255,225,130,.22)" /> : null}
            <rect x={bx - 82} y={BOCA_Y - 34} width={164} height={34} rx={6} fill={lataoV} />
            <ellipse cx={bx} cy={BOCA_Y} rx={74} ry={16} fill="#06110f" />
            {on ? <circle cx={bx} cy={-400} r={70 + 40 * k} fill="url(#c2-luz)" /> : null}
            <circle cx={bx} cy={-400} r={16} fill={on ? "#ffe27a" : "#26343e"} stroke="#4a3210" strokeWidth={4} />
            <rect x={bx - LARG[j] / 2} y={-366} width={LARG[j]} height={72} rx={10} fill={on ? "#3d2c08" : "#16212a"} stroke={latao} strokeWidth={6} />
            {on ? <text x={bx} y={-328} textAnchor="middle" dominantBaseline="central" style={{ ...BALOO, fontSize: 44 }} fill="#ffd75e">{NOMES[j]}</text> : null}
          </g>
        );
      })}

      {/* o funil VENDA: boca escura, o que cai, corpo de latão, placa, e a saída que vira a boca do portal */}
      <ellipse cx={0} cy={FUNIL_Y} rx={300} ry={48} fill="#120d06" />
      <g clipPath="url(#c2-acima)">
        {cai}
        {pap && pap.r > 90 ? <PapelPix p={pap} /> : null}
      </g>
      <path d={`M -300 ${FUNIL_Y} A 300 48 0 0 0 300 ${FUNIL_Y} L 70 260 L 70 420 L -70 420 L -70 260 Z`} fill="url(#c2-funil)" stroke="#3e2a0c" strokeWidth={5} />
      <ellipse cx={0} cy={FUNIL_Y} rx={300} ry={48} fill="none" stroke={latao} strokeWidth={16} />
      {Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (0.08 + 0.84 * (i / 8)); return <circle key={i} cx={-300 * Math.cos(a)} cy={FUNIL_Y + 48 * Math.sin(a) + 18} r={7} fill="#5e3f10" />; })}
      {venda ? <ellipse cx={0} cy={VENDA_Y} rx={260 + 80 * kv} ry={110 + 30 * kv} fill="url(#c2-luz)" opacity={0.55 + 0.45 * kv} /> : null}
      <rect x={-168} y={VENDA_Y - 56} width={336} height={112} rx={14} fill={venda ? "#3d0e0e" : "#1d2530"} stroke={latao} strokeWidth={7} />
      {venda ? <text x={0} y={VENDA_Y + 4} textAnchor="middle" dominantBaseline="central" style={{ ...BALOO, fontSize: 84 }} fill="#ffe6a0">VENDA</text> : null}
      <circle cx={0} cy={SAIDA_Y} r={150} fill={latao} stroke="#3e2a0c" strokeWidth={5} />
      <circle cx={0} cy={SAIDA_Y} r={124} fill="#03080a" />
    </svg>
  );
};

// ---------- a folha da lei, com o círculo da caneta medido na própria palavra ----------
const T_FOLHA = F_VENDA + 0.03, T_SAI_FOLHA = T_PIX2 + 0.25, T_CIRC = T_SERV + 0.12, CIRC_DUR = 0.5;
const Circulo: React.FC = () => {
  const NOW = useNow(), p = clamp((NOW - T_CIRC) / CIRC_DUR);
  if (p <= 0) return null;
  // ponto da elipse no ângulo φ (a partir do alto, horário), para a ponta da caneta; a caixa tem proporção ≈ 2,8 : 1
  const fi = ((200 + 360 * p) * Math.PI) / 180, A = 2.8, rr = 1 / Math.sqrt(Math.pow(Math.sin(fi) / A, 2) + Math.pow(Math.cos(fi), 2));
  const ux = 50 + 50 * (rr * Math.sin(fi)) / A, uy = 50 - 50 * rr * Math.cos(fi);
  return (
    <>
      <div style={{ position: "absolute", left: "-7%", top: "-20%", width: "112%", height: "140%", borderRadius: "50%", border: "7px solid #d41e1e",
        boxSizing: "border-box", transform: "rotate(-4deg)", WebkitMaskImage: `conic-gradient(from 200deg, #000 ${p * 360}deg, transparent 0)`,
        maskImage: `conic-gradient(from 200deg, #000 ${p * 360}deg, transparent 0)` }} />
      {p < 1 ? (
        <div style={{ position: "absolute", left: `${-7 + 1.12 * ux}%`, top: `${-20 + 1.4 * uy}%`, width: 0, height: 0 }}>
          <svg width={40} height={170} viewBox="0 0 40 170" style={{ position: "absolute", left: -6, top: -164, transform: "rotate(28deg)", transformOrigin: "6px 164px" }}>
            <polygon points="6,164 0,140 12,140" fill="#2a1a1a" />
            <rect x={0} y={20} width={14} height={120} rx={4} fill="#c81e1e" stroke="#5a0a0a" strokeWidth={2} />
            <rect x={0} y={4} width={14} height={20} rx={3} fill="#efe6cf" />
          </svg>
        </div>
      ) : null}
    </>
  );
};
const FolhaLei: React.FC = () => (
  <div style={{ ...BALOO, width: 900, height: 350, boxSizing: "border-box", padding: "22px 40px", background: "linear-gradient(#fbf8f0, #efe9da)",
    borderRadius: 8, boxShadow: "0 22px 50px rgba(0,0,0,.6), inset 0 0 0 2px rgba(120,100,60,.25)", color: "#1c1a17" }}>
    <div style={{ fontSize: 44, lineHeight: 1.08, textAlign: "center", letterSpacing: 0.5, whiteSpace: "nowrap" }}>LEI COMPLEMENTAR Nº 214, DE 2025</div>
    <div style={{ height: 4, background: "#1c1a17", margin: "11px 0 13px" }} />
    <div style={{ fontSize: 56, lineHeight: 1.2, whiteSpace: "nowrap" }}>
      <div>Art. 4º O IBS e a CBS incidem</div>
      <div>sobre operações onerosas com</div>
      <div>bens ou com <span style={{ position: "relative", display: "inline-block" }}>serviços<Circulo /></span>.</div>
    </div>
  </div>
);

// ---------- câmera do capítulo 1 ----------
// com fatias, a da frente (p4, d 6) tem pintura encostada nos dois lados: |cx| ≤ 156 + 54 z; a varrida para no tubo à
// direita do carimbo (antes ia até −1150) e deixa quem narra inteiro na beirada direita, olhando o aparelho
const PLACA_C = Wc(PIX, 600, 400, D_PIX);
const cB0 = R(-630, -660), cB1 = R(-610, -660), cB2 = R(-470, -640), cB3 = R(-290, -460), cB4 = R(-160, -190);
const cC = R(0, 80), cD = R(0, 150), cE0 = R(-50, 40), cE1 = R(60, 30);
const PORT_D = DM - 0.004, PORT = R(0, SAIDA_Y), PORT_DW = 300, JAN_H = 196, JAN_W = (JAN_H * 9) / 16;
// «tanto faz»: quem narra à direita (cabeça em x 0,7) e a boca do funil a 32 % da altura, à esquerda, pronta para o mergulho
const Z_F = 2.4, cF: V2 = [mira(NAR_CAB, D_PIX, Z_F, 0.7, 0.31)[0], mira(PORT, PORT_D, Z_F, 0.3, 0.32)[1]], cF2 = soma(cF, [-6, -4]);
const PORT_HP = (JAN_H * RS * F) / PORT_D;           // altura da janela (px) vista com a câmera em z = 0
const T_MERG1 = T_TANTO + 0.43;
const cam1: Key[] = [
  K(A0, [0, 0], 0, 0),
  K(A0 + 0.9, mira(PLACA_C, D_PIX, 1.65, 0.518, 0.263), 1.65, -1.2, "io"),     // sobe ao longo do tubo até a placa; ele sobe de baixo
  K(T_RAZAO + 0.15, mira(NAR_CAB, D_PIX, 3.0, 0.517, 0.533), 3.0, 0.8, "o"),  // «razão»: aproxima de quem ergue a caneta
  K(F_COISA - 0.2, mira(NAR_CAB, D_PIX, 3.36, 0.53, 0.548), 3.36, 0, "l"),
  K(T_A - 0.07, cB0, 2.95, 0, "io"),                   // varrida: um tubo de vidro passa rente à lente
  K(T_COBRA1, cB1, 3.2, 0, "l"),                       // o papel chega voando ao carimbo que não desce
  K(T_PIX1 + 0.05, cB2, 3.1, 0.6, "l"),
  K(T_PIX1 + 0.35, cB3, 3.0, 0, "io"),
  K(T_COBRA2, cB4, 3.05, -0.6, "io"),                  // «Cobra da venda»: desce com o papel até o funil
  K(T_VENDA, cC, 3.35, 0, "o"),
  K(F_VENDA, soma(cC, [0, 6]), 3.4, 0, "l"),
  K(F_VENDA + 0.3, cD, 3.25, 0, "io"),                 // a folha em cima, o funil embaixo
  K(T_SAI_FOLHA, soma(cD, [3, 4]), 3.3, 0.6, "l"),
  K(T_SAI_FOLHA + 0.3, cE0, 3.0, 0, "o"),              // as três bocas e o funil
  K(T_CAR + 0.3, cE1, 2.95, -0.5, "l"),
  K(T_TANTO + 0.1, cF, Z_F, 0, "o"),                   // «tanto faz»
  K(T_MERG1, cF2, Z_F + 0.05, 0, "l"),
  ...mergulhoJanela(T_MERG1, T_PL, cF2, Z_F + 0.05, PORT, PORT_D, PORT_HP, 9).slice(1),
];
// a varrida: tubo de vidro desfocado, centrado na câmera no meio do movimento (cobre o quadro inteiro por ≈ 3 quadros)
const T_COVER = (F_COISA - 0.2 + T_A - 0.07) / 2, cw = camAt(cam1, T_COVER), VARRE_D = cw[3] + 0.85;
const TuboVarre: React.FC = () => (
  <div style={{ width: 510, height: 1040, position: "relative", background: "linear-gradient(90deg, rgba(18,90,110,.97) 0%, rgba(110,225,245,.98) 24%, rgba(225,255,255,1) 38%, rgba(120,230,250,.98) 55%, rgba(40,150,175,.98) 82%, rgba(12,70,90,.98) 100%)" }}>
    {[180, 520, 860].map((y) => <div key={y} style={{ position: "absolute", left: -10, right: -10, top: y, height: 70, background: "linear-gradient(90deg, #5e3f10, #e9c76c 30%, #a0712a 55%, #f2d88e 80%, #5e3f10)" }} />)}
    {[300, 640].map((y, i) => <div key={y} style={{ position: "absolute", left: 120 + i * 90, top: y, width: 150, height: 90, background: "#eef3f0", transform: `rotate(${i ? -14 : 9}deg)` }} />)}
  </div>
);
const VARRE = Hw(<TuboVarre />, [cw[1], cw[2]], VARRE_D, 255, 520, 510, 1040, { from: T_COVER - 0.3, to: T_COVER + 0.3, sharp: false });

// a boca de saída do funil: anel de latão, túnel escuro e, no fundo, a janela para o plenário (ninguém dentro)
const BocaPortal: React.FC = () => (
  <div style={{ width: PORT_DW, height: PORT_DW, position: "relative" }}>
    <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "radial-gradient(circle, #f2d88e 0, #b8862b 72%, #5e3f10 100%)" }} />
    <div style={{ position: "absolute", left: 26, top: 26, width: 248, height: 248, borderRadius: "50%", background: "radial-gradient(circle, #0d3140 0%, #06141a 55%, #010405 100%)" }} />
    {[214, 176].map((d) => <div key={d} style={{ position: "absolute", left: (PORT_DW - d) / 2, top: (PORT_DW - d) / 2, width: d, height: d, borderRadius: "50%", border: "3px solid rgba(90,210,235,.22)", boxSizing: "border-box" }} />)}
    <div style={{ position: "absolute", left: (PORT_DW - JAN_W) / 2, top: (PORT_DW - JAN_H) / 2, width: JAN_W, height: JAN_H, boxShadow: "0 0 26px 8px rgba(90,140,255,.35)" }}>
      <Janela c={PLEN} figs={[]} w={JAN_W} h={JAN_H} moldura="nenhuma" />
    </div>
  </div>
);

// raios frios da janela alta da pintura (somem antes do mergulho: a foto do plenário não tem raios)
const RaiosFrios: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative", mixBlendMode: "screen" }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i} style={{ position: "absolute", right: w * (0.02 + i * 0.075), top: -h * 0.08, width: w * (0.05 + 0.03 * (i % 2)), height: h * 1.3,
          transform: `rotate(${34 + i * 3}deg)`, transformOrigin: "50% 0", filter: `blur(${w * 0.014}px)`, opacity: 0.45 + 0.18 * Math.sin(NOW * 1.1 + i * 1.7),
          background: "linear-gradient(rgba(190,240,255,.7), rgba(150,220,255,.22) 55%, rgba(150,220,255,0))" }} />
      ))}
    </div>
  );
};

// foco: no chão de quem narra (as fatias são nítidas até o mergulho); no mergulho, um borrão leve que cresce no meio e
// some no corte (o motor aplica o desfoque de camada HTML antes da escala da camada, d/(d − z): divide-se por ela para o
// borrão na tela ser b)
const borrao = (keys: Key[], d: number, t0: number, t1: number, b: number) => (tt: number) => {
  const z = camAt(keys, tt)[3], dist = Math.max(0.3, d - z), u = lin(tt, t0, t1), bb = (b * Math.sin(Math.PI * u) * dist) / d;
  return z + 1 / Math.max(0.02, 1 / dist - bb / 60);
};
const foco1 = (tt: number) => (tt >= T_MERG1 ? borrao(cam1, D_PIX, T_MERG1, T_PL, 2.5)(tt) : D_PIX);

const sPix: Shot = {
  a: A0, b: T_PL, fade: 0, hits: [T_VENDA], focus: foco1,
  atmos: { poeira: 22, seed: 21, de: A0 },
  layers: [FONT, ...fundo(PIX, T_MERG1),
    H((w, h) => <RaiosFrios w={w} h={h} />, 60, -180, 9.2, 1500, 2300, { mv: (tt) => ({ o: clamp(lin(tt, A0, A0 + 0.6)) * (1 - lin(tt, T_TANTO, T_MERG1)) }) }),
    { ...PLACA1, to: T_COVER },
    narrador(T_SOBE, T_SOBE, T_COVER), narrador(T_VOLTA, T_VOLTA),
    Hw(<Aparelho />, R(RX0 + RW / 2, RY0 + RH / 2), DM, RW * RS, RH * RS, RW, RH, { from: T_COVER }),
    STAMPL("IMPOSTO", R(0, IMPOSTO_Y)[0], R(0, IMPOSTO_Y)[1], DM - 0.001, 330 * RS, F_VENDA, -7),
    Hw(<BocaPortal />, PORT, PORT_D, PORT_DW * RS, PORT_DW * RS, PORT_DW, PORT_DW, { from: T_COVER }),
    Hz(<FolhaLei />, ponto([cD[0], cD[1], 3.25], 4.35, 0.5, 0.22), 4.35, 900, 350, 3.3, {
      from: T_FOLHA, to: T_SAI_FOLHA + 0.3,
      mv: mvW(4.35, (tt) => {
        // entra voando da direita e assenta; sai para cima, esmaecendo (não fica texto cortado parado na borda)
        const q = 1 - outC(lin(tt, T_FOLHA, T_FOLHA + 0.2)), e = Math.pow(lin(tt, T_SAI_FOLHA, T_SAI_FOLHA + 0.28), 2);
        return { dx: q * 95 - e * 40, dy: q * 70 - e * 120, rot: q * 16 - e * 12, o: 1 - clamp(lin(tt, T_SAI_FOLHA, T_SAI_FOLHA + 0.2)) };
      }) }),
    VARRE],
  cam: cam1,
};

// =====================================================================================================================
// 2 · O PLENÁRIO
// =====================================================================================================================
// senador de pé atrás da bancada: a janela da camada termina na borda de cima da mesa (y da pintura), o resto fica escondido.
// O de h-vota baixa o braço depois de «pagava» e ergue de novo em «dez»: o braço é um recorte da própria imagem (px da
// imagem 606 × 1338) que gira no ombro; um ombro desenhado cobre o corte enquanto o braço está baixo.
const ESCONDE = 0.42;
const CORPO = [[0, 0], [485, 0], [485, 150], [446, 300], [446, 350], [548, 450], [606, 450], [606, 1338], [0, 1338]];
const BRACO = [[485, 0], [606, 0], [606, 450], [548, 450], [446, 350], [446, 300], [485, 150]];
const pct = (p: number[][]) => `polygon(${p.map(([x, y]) => `${(x / 606) * 100}% ${(y / 1338) * 100}%`).join(", ")})`;
const T_BAIXA = T_PAG + 0.2;
const giro = (tt: number) => {
  if (tt < T_BAIXA) return 0;
  if (tt < T_DEZ) { const u = lin(tt, T_BAIXA, T_BAIXA + 0.4); return 158 * u * u * (3 - 2 * u); }
  const a = Math.max(0, tt - T_DEZ - 0.13);
  return 158 * (1 - outC(lin(tt, T_DEZ, T_DEZ + 0.13))) - 14 * Math.exp(-7 * a) * Math.sin(16 * a);
};
const Senador: React.FC<{ src: string; ph: number; dw: number; dh: number; t0: number; k: number; braco?: boolean }> = ({ src, ph, dw, dh, t0, k, braco }) => {
  const NOW = useNow();
  const sobe = 1 - outC(lin(NOW, t0, t0 + 0.42)), festa = NOW >= T_DEZ ? Math.exp(-(NOW - T_DEZ) / 0.6) : 0;
  const bob = Math.sin(NOW * 5 + k) * 2.5 - festa * 18 * Math.abs(Math.sin((NOW - T_DEZ) * 14));
  const w = ph * asp(src), img = staticFile(FRAME.dir + src + ".png"), g = braco ? giro(NOW) : 0;
  const cheio: React.CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%" };
  return (
    <div style={{ width: dw, height: dh, overflow: "hidden", position: "relative" }}>
      <div style={{ position: "absolute", left: (dw - w) / 2, top: dh - ph * (1 - ESCONDE) + sobe * ph + bob, width: w, height: ph,
        transform: `rotate(${Math.sin(NOW * 2.3 + k) * 1.4}deg)`, transformOrigin: "50% 100%" }}>
        {braco ? (
          <>
            <Img src={img} maxRetries={10} style={{ ...cheio, clipPath: pct(CORPO) }} />
            <svg viewBox="0 0 606 1338" style={{ ...cheio, opacity: clamp(g / 40) }}>
              <path d="M 446 352 C 480 335, 545 360, 556 452 L 548 452 Z" fill="rgb(47,56,87)" />
              <path d="M 446 352 C 480 335, 545 360, 556 452" fill="none" stroke="#141414" strokeWidth={10} strokeLinecap="round" />
            </svg>
            <Img src={img} maxRetries={10} style={{ ...cheio, clipPath: pct(BRACO), transform: `rotate(${g}deg)`, transformOrigin: `${(497 / 606) * 100}% ${(400 / 1338) * 100}%` }} />
          </>
        ) : <Img src={img} maxRetries={10} style={cheio} />}
      </div>
    </div>
  );
};
// centro x da pintura, linha da mesa (y da pintura), altura da pessoa (px da pintura); a janela tem folga dos lados para o
// braço que gira não sair cortado
const senador = (src: string, px: number, mesa: number, ph: number, t0: number, k: number, braco = false): Layer => {
  const dw = Math.round(ph * asp(src) + 200), dh = Math.round(ph * (1 - ESCONDE) + 24);
  return Hw(<Senador src={src} ph={ph} dw={dw} dh={dh} t0={t0} k={k} braco={braco} />, Wc(PLEN, px, mesa - dh / 2, D_SEN), D_SEN, pw(PLEN, dw, D_SEN), pw(PLEN, dh, D_SEN), dw, dh, { from: t0 });
};

// o crachá «CPF» com a manicure, que desce numa fita em «quem» e balança
const Cracha: React.FC = () => {
  const NOW = useNow(), a = NOW - T_QUEM;
  const sw = 8 * Math.exp(-2.2 * Math.max(0, a - 0.25)) * Math.cos(6.5 * a) + 1.2 * Math.sin(NOW * 1.7);
  return (
    <div style={{ width: 460, height: 640, position: "relative", transform: `rotate(${sw}deg)`, transformOrigin: "50% -1300px" }}>
      <div style={{ position: "absolute", left: 150, top: -1500, width: 44, height: 1520, background: "#1d4f7a", transform: "rotate(-3deg)", transformOrigin: "50% 100%" }} />
      <div style={{ position: "absolute", left: 266, top: -1500, width: 44, height: 1520, background: "#1d4f7a", transform: "rotate(3deg)", transformOrigin: "50% 100%" }} />
      <div style={{ position: "absolute", left: 190, top: -34, width: 80, height: 60, borderRadius: 10, background: "linear-gradient(#e8e8ea, #9a9ca2)", border: "3px solid #5a5c62" }} />
      <div style={{ position: "absolute", inset: 0, borderRadius: 30, background: "#fbfbf8", boxShadow: "0 24px 50px rgba(0,0,0,.55)", overflow: "hidden" }}>
        <div style={{ height: 78, background: "linear-gradient(90deg, #127a6e, #1aa38f)" }} />
        <div style={{ position: "absolute", left: 172, top: 22, width: 116, height: 22, borderRadius: 11, background: "#0d4d45" }} />
        <div style={{ position: "absolute", left: 120, top: 104, width: 220, height: 262, borderRadius: 14, background: "linear-gradient(#cfe0ea, #a9c3d2)", overflow: "hidden" }}>
          <Img src={staticFile(FRAME.dir + "g-comemora.png")} maxRetries={10} style={{ position: "absolute", left: 110 - (250 * asp("g-comemora")) / 2, top: 20, height: 250, width: 250 * asp("g-comemora") }} />
        </div>
        <div style={{ ...BALOO, position: "absolute", left: 0, right: 0, top: 368, textAlign: "center", fontSize: 196, lineHeight: 1.1, color: "#12304a", letterSpacing: 6 }}>CPF</div>
      </div>
    </div>
  );
};

// o calendário desce numa corda quando o crachá sobe, vira a folha antes de «janeiro» e sobe de novo em «imposto»
// (na parede não cabe: as fatias da frente seguram a câmera longe da cortina, e embaixo do painel ele ficaria atrás da
// manchete com a faixa cortada)
const T_CAL = F_CPF + 0.02, T_FLIP = Math.max(T_ENTRA + 0.12, T_CAL + 0.3), T_SAI_CAL = T_IMP - 0.2;
// a página: a faixa ganha «1º JAN 2027» num virar de folha, e o dia 1 é circulado (px da imagem 845 × 1187)
const PaginaCal: React.FC = () => {
  const NOW = useNow(), p = clamp((NOW - T_FLIP) / 0.14), c = clamp((NOW - T_FLIP - 0.18) / 0.3);
  return (
    <div style={{ width: 845, height: 1187, position: "relative" }}>
      <div style={{ position: "absolute", left: 50, top: 275, width: 740, height: 170, display: "flex", alignItems: "center", justifyContent: "center",
        transform: `perspective(600px) rotateX(${(1 - p) * 90}deg)`, transformOrigin: "50% 0", opacity: p > 0 ? 1 : 0, background: "#26545e", borderRadius: 6 }}>
        <div style={{ ...BALOO, fontSize: 108, lineHeight: 1, color: "#fff", whiteSpace: "nowrap", letterSpacing: 1 }}>1º JAN 2027</div>
      </div>
      <div style={{ position: "absolute", left: 50, top: 470, width: 130, height: 120, borderRadius: "50%", border: "12px solid #d41e1e", boxSizing: "border-box",
        WebkitMaskImage: `conic-gradient(from 200deg, #000 ${c * 360}deg, transparent 0)`, maskImage: `conic-gradient(from 200deg, #000 ${c * 360}deg, transparent 0)` }} />
    </div>
  );
};
const Calendario: React.FC = () => {
  const NOW = useNow(), a = NOW - T_CAL, sw = 2.2 * Math.exp(-2.5 * Math.max(0, a - 0.3)) * Math.sin(7 * a);
  return (
    <div style={{ width: 845, height: 1187, position: "relative", transform: `rotate(${sw}deg)`, transformOrigin: "400px -2400px" }}>
      <div style={{ position: "absolute", left: 392, top: -3000, width: 16, height: 3020, background: "linear-gradient(90deg, #6b4a2a, #c49a5c 45%, #6b4a2a)" }} />
      <Img src={staticFile(FRAME.dir + "obj-calendario.png")} maxRetries={10} style={{ position: "absolute", inset: 0, width: 845, height: 1187 }} />
      <PaginaCal />
    </div>
  );
};

// a lista (papel de caderno) e a manchete (recorte de jornal); as duas entram em «imposto»
const T_LISTA = T_IMP + 0.12, T_MANCH = T_IMP + 0.04, T_NOVO = T_PAG;
const Lista: React.FC = () => {
  const NOW = useNow(), k = 1 + 1.2 * (1 - outC((NOW - T_NOVO) / 0.12));
  return (
    <div style={{ ...BALOO, width: 560, height: 236, boxSizing: "border-box", padding: "18px 24px 0 62px", position: "relative", color: "#1d2733",
      background: "repeating-linear-gradient(#fdfdf8 0 56px, #9cc3e0 56px 58px)", backgroundPosition: "0 10px", borderRadius: 6,
      boxShadow: "0 18px 40px rgba(0,0,0,.55)" }}>
      <div style={{ position: "absolute", left: 50, top: 0, bottom: 0, width: 3, background: "#e07070" }} />
      <div style={{ fontSize: 44, lineHeight: "58px", whiteSpace: "nowrap" }}>No CPF já se devia:</div>
      <div style={{ fontSize: 48, lineHeight: "58px", whiteSpace: "nowrap" }}>INSS · ISS</div>
      {NOW >= T_NOVO ? (
        <div style={{ fontSize: 50, lineHeight: "60px", whiteSpace: "nowrap", color: "#c81e1e", display: "inline-block", border: "5px solid #c81e1e", borderRadius: 10,
          padding: "0 14px", marginTop: 2, transform: `rotate(-3deg) scale(${k})`, transformOrigin: "30% 50%", opacity: clamp((NOW - T_NOVO) / 0.04) }}>+ CBS · NOVO</div>
      ) : null}
    </div>
  );
};
const Manchete: React.FC = () => (
  <div style={{ ...BALOO, width: 760, height: 252, boxSizing: "border-box", padding: "16px 34px", color: "#161616", background: "linear-gradient(#f5f1e6, #e9e3d3)",
    boxShadow: "0 18px 40px rgba(0,0,0,.55)", clipPath: "polygon(0 3%, 6% 0, 18% 2%, 33% 0, 51% 2%, 68% 0, 84% 2%, 100% 0, 99% 30%, 100% 62%, 99% 100%, 80% 98%, 61% 100%, 42% 98%, 24% 100%, 7% 98%, 0 100%, 1% 55%)" }}>
    <div style={{ fontSize: 46, lineHeight: 1.08, color: "#0b4a8b", whiteSpace: "nowrap" }}>Agência Senado · 09/12/2026</div>
    <div style={{ height: 3, background: "#0b4a8b", margin: "6px 0 10px" }} />
    <div style={{ fontSize: 42, lineHeight: 1.12 }}>Senado fixa em 10,5% a alíquota de referência da CBS, novo tributo, para 2027</div>
  </div>
);

// o painel de votação, por cima do pintado (pintura 245–757 × 183–366, quase todo na p1): mesma largura, mais alto (a
// borda de baixo para antes do busto), logo à frente da p1. LED escuro; em «dez» acende; depois da fala o LED se apaga e
// mostra a repartição em pé no meio (com a mesma imagem desfocada dos lados), na escala do plano seguinte
const PAN_DW = 712, PAN_DH = 303, BEZ = 12, DISP_W = PAN_DW - 2 * BEZ, DISP_H = PAN_DH - 2 * BEZ;
const PAN_PW = 524, PAN_K = (PAN_PW * pxc(PLEN)) / PAN_DW;  // px de tela por px de projeto, com a câmera em z = 0
const D_PAN = 38.73 - 0.01, PAN_C = Wc(PLEN, 502, 296, D_PAN);
const Painel: React.FC = () => {
  const NOW = useNow();
  const aceso = NOW >= T_DEZ, pop = 1 + 0.25 * (1 - outC((NOW - T_DEZ) / 0.14));
  const led = 1 - lin(NOW, T_FALA + 0.12, FIM - 0.14), txt = 1 - lin(NOW, T_FALA + 0.26, FIM - 0.07);
  const k = (DISP_H * REP.h) / (2 * FRAME.H2) / REP.H, iw = REP.W * k, ih = REP.H * k;
  const linha = (d: number): React.CSSProperties => ({ opacity: clamp((NOW - T_DEZ - d) / 0.06), whiteSpace: "nowrap" });
  return (
    <div style={{ width: PAN_DW, height: PAN_DH, position: "relative", background: "#0b0f16", borderRadius: 6, boxShadow: "inset 0 0 0 3px #3a4656" }}>
      <div style={{ position: "absolute", left: BEZ, top: BEZ, width: DISP_W, height: DISP_H, overflow: "hidden" }}>
        <Img src={staticFile(FRAME.dir + REP.nome + ".jpg")} maxRetries={10} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "blur(9px) brightness(.55)" }} />
        <Img src={staticFile(FRAME.dir + REP.nome + ".jpg")} maxRetries={10} style={{ position: "absolute", left: (DISP_W - iw) / 2, top: (DISP_H - ih) / 2, width: iw, height: ih }} />
        <div style={{ position: "absolute", inset: 0, opacity: led, background: "#0a1838",
          backgroundImage: "linear-gradient(rgba(80,120,200,.18) 2px, transparent 2px), linear-gradient(90deg, rgba(80,120,200,.18) 2px, transparent 2px)", backgroundSize: "66px 56px" }} />
        {aceso ? (
          // o bloco fica no pé do LED: o alto do quadro em pé é da interface do Shorts
          <div style={{ ...BALOO, position: "absolute", inset: 0, opacity: txt, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", gap: 2, paddingBottom: 8 }}>
            <div style={{ fontSize: 112, lineHeight: 0.98, color: "#ffd23f", textShadow: "0 0 18px rgba(255,190,40,.9), 0 0 40px rgba(255,160,20,.6)", transform: `scale(${pop})`, whiteSpace: "nowrap" }}>10,5%</div>
            <div style={{ ...linha(0.08), fontSize: 34, lineHeight: 1.12, color: "#7dff9c", textShadow: "0 0 10px rgba(80,255,130,.7)" }}>APROVADO · SENADO · 9 DEZ 2026</div>
            <div style={{ ...linha(0.16), fontSize: 36, lineHeight: 1.04, color: "#dde8ff", textAlign: "center" }}>10,4% União +<br />0,1% estados e municípios</div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

// ---------- câmera do plenário ----------
const CAM_CR: V2 = [0, -150], Z_CR = 2.0;
const CR_P = ponto([CAM_CR[0], CAM_CR[1], Z_CR], 7, 0.5, 0.37);
// o calendário pendurado no ar, à direita do meio, 360 px de largura com a câmera em Z_CAL
const CAM_CAL: V2 = [20, -320], Z_CAL = 3.0, CAL_D = 9.7, CAL_W = 360;  // atrás dos papéis que entram em «imposto»
const CAL_P = ponto([CAM_CAL[0], CAM_CAL[1], Z_CAL], CAL_D, 0.6, 0.33);
// quadro final: o teto da p2 do plenário tem pintura encostada em cima, então a câmera não olha mais alto que
// cy = −455 − 96 z; o painel fica no alto e os papéis (d 9 a 9,5: crescem pouco no avanço lento) embaixo dele
const Z5 = 2.35, CAM5: V2 = [0, -455 - 96 * Z5 + 18];
const MAN_D = 9.5, MAN_P = ponto([CAM5[0], CAM5[1], Z5], MAN_D, 0.5, 0.393), LIS_D = 9.0, LIS_P = ponto([CAM5[0], CAM5[1], Z5], LIS_D, 0.556, 0.545);
const Z_FALA = 2.95, CAM_FALA = soma(CAM5, [4, -20]);
// chega um pouco antes de FIM: o último quadro (FIM − 1/30) já é a janela cheia
const mergulho2 = mergulhoJanela(T_FALA, FIM - 0.03, CAM_FALA, Z_FALA, PAN_C, D_PAN, DISP_H * PAN_K, 11)
  .map((k, i, a) => { const u = i / (a.length - 1); return [k[0], k[1], k[2], k[3], 2.6 * Math.sin(Math.PI * u), "l"] as Key; });
const cam2: Key[] = [
  K(T_PL, [0, 0], 0, 0),
  K(T_PISTA2 + 0.55, [0, 60], 0.9, -1, "io"),        // avança pelo corredor; os senadores sobem
  K(T_QUEM, [0, -40], 1.3, 0, "io"),
  K(T_QUEM + 0.45, CAM_CR, Z_CR, 0.7, "o"),           // o crachá desce no meio
  K(F_CPF - 0.12, soma(CAM_CR, [10, -25]), 2.3, -0.6, "l"),
  K(T_ENTRA + 0.22, CAM_CAL, Z_CAL, 0, "io"),          // o calendário vira a folha
  K(T_IMP - 0.2, soma(CAM_CAL, [8, -6]), Z_CAL + 0.15, 0.6, "l"),
  K(T_IMP + 0.3, CAM5, Z5, 0, "io"),                   // painel, manchete e lista
  K(T_DEZ, soma(CAM5, [-5, -10]), 2.62, -0.4, "l"),   // avanço lento; o senador baixa o braço
  K(T_DEZ + 0.22, soma(CAM5, [-3, -14]), 2.78, 0, "o"),  // soco no número; o braço sobe
  K(T_FALA, CAM_FALA, Z_FALA, 0.3, "l"),
  ...mergulho2.slice(1),                               // mergulho no painel, acelerando, com giro e borrão leves
];
const foco2 = (tt: number) => (tt >= T_FALA ? borrao(cam2, D_PAN, T_FALA, FIM - 0.03, 3)(tt) : D_PAN);
// papel nítido até o mergulho; no mergulho, a cópia desfocada (passa rente à lente)
const duas = (L: Layer): Layer[] => [{ ...L, to: T_FALA }, { ...L, from: T_FALA, sharp: false }];

const sPlen: Shot = {
  a: T_PL, b: FIM, fade: 0, hits: [T_DEZ], focus: foco2,
  atmos: { poeira: 14, seed: 33, de: T_PL },
  layers: [FONT, ...fundo(PLEN, T_FALA),
    Hw(<Painel />, PAN_C, D_PAN, pw(PLEN, PAN_PW, D_PAN), pw(PLEN, (PAN_PW * PAN_DH) / PAN_DW, D_PAN), PAN_DW, PAN_DH, { sharp: false, mv: (tt) => ({ o: clamp(lin(tt, T_PL + 0.35, T_PL + 0.85)) }) }),
    // «PISTA 2» pendurada no ar do plenário, entre a mesa da presidência (p2) e as cadeiras (p1)
    Hw(<Placa txt="PISTA 2" t0={T_PISTA2 - 0.02} sai={T_QUEM - 0.15} />, Wc(PLEN, 512, 470, 30), 30, pw(PLEN, 269, 30), pw(PLEN, 192, 30), 420, 300, { from: T_PISTA2 - 0.02, to: T_QUEM + 0.2 }),
    Hw(<Calendario />, CAL_P, CAL_D, (CAL_W * (CAL_D - Z_CAL)) / F, (CAL_W * (1187 / 845) * (CAL_D - Z_CAL)) / F, 845, 1187, {
      from: T_CAL, to: T_SAI_CAL + 0.45,
      mv: mvW(CAL_D, (tt) => ({ dy: -(1 - outC(lin(tt, T_CAL, T_CAL + 0.3))) * 700 - Math.pow(lin(tt, T_SAI_CAL, T_SAI_CAL + 0.4), 2) * 800 })) }),
    senador("h-vota", 280, 731, 350, T_PL + 0.32, 0.3, true),
    senador("i-vota", 745, 726, 350, T_PL + 0.42, 1.9),
    Hz(<Cracha />, CR_P, 7, 460, 640, Z_CR, { from: T_QUEM, to: F_CPF + 0.45, mv: mvW(7, (tt) => ({ dy: -(1 - outC(lin(tt, T_QUEM, T_QUEM + 0.38))) * 520 + Math.pow(lin(tt, F_CPF + 0.05, F_CPF + 0.4), 2) * -500 })) }),
    ...duas(Hz(<Lista />, LIS_P, LIS_D, 640, 236, Z5, { from: T_LISTA, mv: mvW(LIS_D, (tt) => { const q = 1 - outC(lin(tt, T_LISTA, T_LISTA + 0.28)); return { dx: -q * 160, dy: q * 30, rot: -2 - q * 14 }; }) })),
    ...duas(Hz(<Manchete />, MAN_P, MAN_D, 760, 252, Z5, { from: T_MANCH, mv: mvW(MAN_D, (tt) => { const q = 1 - outC(lin(tt, T_MANCH, T_MANCH + 0.3)); return { dx: q * 190, rot: 1.5 + q * 10 }; }) })),
  ],
  cam: cam2,
};

export const SHOTS: Shot[] = [sPix, sPlen];
