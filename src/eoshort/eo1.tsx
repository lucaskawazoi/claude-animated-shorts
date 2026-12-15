// Capítulo 1 do Short da despachante (The Economics Of, terça 15/12/2026, em pé): 0 → T1 (17,56 s na voz definitiva).
// S1 · a sala, do QUADRO 0 (CAM0, quadro0(), MANCHETE) ao porão: «Not tonight.» parada, palma erguida; a câmera empurra
//      devagar para ela; em «cargo» a manchete sai, a câmera sobe para a janela e o foco puxa dela (6) para o avião (20,56);
//      a porta de carga aberta acende (é a janela do porão) e a câmera mergulha nela.
// S2 · o porão vazio (hold-v), câmera pousada: «FLYING HOME / EMPTY». Recua no fim (começo da puxada).
// S3 · a sala de novo: puxada para fora da porta e da janela até ela, cintura para cima; impacto em «fire», ela troca para
//      o telefone, e o carimbo «FIRE HER?» bate em FIRE_HER depois de «her?». Luzes de Natal acendem no peitoril em
//      «Christmas», neve fina lá fora. A câmera vai à mesa: «OFFER» em «offers», «$12,000» em «twelve», câmera parada, ela
//      parada ao telefone fora das caixas. Em «space» chicote para a janela: o montante da vidraça cruza a lente.
// S4 · o pátio (apron-v): o cargueiro de porta aberta esperando na neve, a carregadora com uma caixa de presente na
//      frente; a câmera pousa e avança devagar para a porta em «that empty flight home»; chicote de volta pelo montante.
// S5 · a sala, na mesa: «$12,000» de novo, «−$2,000» (extra fuel & handling) em «extra», «= $10,000» em «ten» com impacto;
//      ela parada com a caneta. Em «screen» ela aponta para a parede de monitores; a câmera vai até lá, chega perto do
//      monitor da rota e mergulha no pontinho âmbar: a janela do cerca-v enche o quadro no instante T1.
// Impactos: «fire» (6,56) e «ten» (15,02). Números em NUMS (por cima, câmera parada atrás, ninguém se mexendo ao lado).
import React from "react";
import { staticFile } from "remotion";
import { FRAME, camAt } from "../quempaga/motor";
import type { Key, Layer, Mv, Shot } from "../quempaga/motor";
import { F, K, clamp, mergulhoJanela } from "../quempaga/kit";
import { cena, fatias, nitido, Wc, pxc, H, Pg, useNow, lin, janelaL, FONT } from "../quempaga/camadas";
import type { Cena, V2 } from "../quempaga/camadas";
import { t, fim } from "./base";
import { SALA, OP0, CAM0, D_MON, rota, quadro0, MANCHETE, FIRE_HER, T1 } from "./sala";
import { COR } from "./pecas";
import type { NumDef } from "./pecas";

// =====================================================================================================================
// tempos (todos da voz)
// =====================================================================================================================
const T_CARGO = t("gancho-b", "cargo"), T_FLIES = t("gancho-b", "flies"), T_WOULD = t("gancho-b", "Would");
const T_FIRE = t("gancho-b", "fire"), T_HERF = fim("gancho-b", "her");
const T_CHRIS = t("oferta", "Christmas"), T_OFFERS = t("oferta", "offers"), T_TWELVE = t("oferta", "twelve");
const T_SPACEF = fim("oferta", "space"), T_HOMEF = fim("oferta", "home"), T_EXTRA = t("oferta", "extra"), T_TEN = t("oferta", "ten");
const T_SCREEN = t("pista-a", "screen"), T_SCREENF = fim("pista-a", "screen");

const T_SUBIDA = T_CARGO - 0.13;          // a câmera sai dela para a janela (a manchete sai em «cargo»)
const T_AVIAO = T_CARGO + 0.32;           // pousa no avião, nítido
const T_MERG = T_AVIAO + 0.05;            // mergulho na porta de carga
const T_HOLD = T_FLIES + 0.03;            // corte: o porão enche o quadro
const T_OUT = T_WOULD + 0.07;             // corte de volta: a porta enche o quadro e a câmera recua
const T_RECUA = T_OUT + 0.16;             // fim do recuo geométrico (de novo no enquadramento do avião)
const T_LAND = T_FIRE + 0.06;             // pousa nela, cintura para cima
const T_SAI_FOGO = T_HERF + 1.22;         // o carimbo «FIRE HER?» ficou 1,2 s parado; a câmera vai à mesa
const T_MESA = T_SAI_FOGO + 0.55;
const T_W1 = T_SPACEF + 0.08;             // chicote sala → pátio (o montante cobre o quadro)
const T_W1A = T_W1 - 0.22;                // a câmera sai da mesa
const T_APRON = T_W1 + 0.43;              // pousa no pátio
const T_W2 = T_HOMEF + 0.22;              // chicote pátio → sala
const T_W2A = T_W2 - 0.2;
const T_MESA2 = T_W2 + 0.16;              // pousa de novo na mesa
const T_NUMF = T_TEN + 1.22;              // o «= $10,000» ficou 1,2 s parado; os números saem
const T_VOO = T_SCREEN + 0.09;            // ela já apontou (em «screen», câmera parada): a câmera voa até o monitor
const T_PERTO = T1 - 0.32;                // perto do monitor (já atrás da coluna de monitores da fatia p2): mergulho
// todos os tempos acima, para a sonda
const TEMPOS = { T_SUBIDA, T_AVIAO, T_MERG, T_HOLD, T_OUT, T_RECUA, T_LAND, T_SAI_FOGO, T_MESA, T_W1A, T_W1, T_APRON, T_W2A, T_W2, T_MESA2, T_NUMF, T_VOO, T_PERTO, T1 };

// =====================================================================================================================
// cenários (ds = 4º número de cada faixa do <nome>-prof.json)
// =====================================================================================================================
const HOLD = cena("hold-v", [40, 31.59, 16.35, 9.41, 6], 1024, 1536);
// p4 (chão da frente) na mesma profundidade de p3: a 6 ela descolava de p3 no avanço para a porta e abria uma faixa do
// fundo borrado entre as duas (11,3–12,2 s da v1; crítica quadro a quadro de 15/12).
const APRON = cena("apron-v", [40, 31.13, 24.31, 9.23, 9.23], 1024, 1536);
const CERCA = cena("cerca-v", [40, 30.58, 15.48, 9.34, 6], 1024, 1536);
// coisa presa na pintura: centro (px, py) e tamanho em px da pintura → [x, y, largura, altura] de mundo
const naPintura = (c: Cena, px: number, py: number, d: number, pw: number, ph: number): [number, number, number, number] => {
  const [x, y] = Wc(c, px, py, d);
  return [x, y, (pw * pxc(c) * d) / F, (ph * pxc(c) * d) / F];
};
// câmera [x, y] para o ponto p (profundidade d) cair na fração (fx, fy) do quadro com a câmera em z
const mira = (p: V2, d: number, z: number, fx = 0.5, fy = 0.5): V2 =>
  [p[0] - ((fx - 0.5) * 2 * FRAME.W2 * (d - z)) / F, p[1] - ((fy - 0.5) * 2 * FRAME.H2 * (d - z)) / F];
const soma = (a: V2, b: V2): V2 => [a[0] + b[0], a[1] + b[1]];
// as chaves de um mergulho tocadas de trás para a frente (a puxada para fora de um portal)
const reverso = (keys: Key[]): Key[] => {
  const a = keys[0][0], b = keys[keys.length - 1][0];
  return keys.map((k) => [a + b - k[0], k[1], k[2], k[3], k[4] ?? 0, "l"] as Key).reverse();
};
const ioC = (p: number) => { const q = clamp(p); return q < 0.5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2; };

// =====================================================================================================================
// peças que faltam no kit
// =====================================================================================================================
const BALOO = `@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`;
const LW = () => 2 * FRAME.W2, LH = () => 2 * FRAME.H2;

// fonte + filtro de borrão horizontal do chicote (o tom do plano aponta para ele: tone "url(#id)"), como no pix1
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
// camada presa na tela: centro (x, y) em px do quadro e altura h, qualquer que seja a câmera
const presa = (keys: Key[], L: Layer, path: (tt: number) => { x: number; y: number; h: number }): Layer => ({
  ...L, mv: (tt: number) => {
    const c = camAt(keys, tt), s = F / (L.d - c[3]), p = path(tt);
    const wx = (p.x - FRAME.W2) / s + c[1], wy = (p.y - FRAME.H2) / s + c[2];
    return { dx: (wx * F) / L.d - L.x, dy: (wy * F) / L.d - L.y, s: p.h / (((L.h * L.d) / F) * s) };
  } });

// o montante de alumínio escuro da vidraça que cruza a lente no chicote (cobre o quadro inteiro no corte)
const Montante: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative",
    background: "linear-gradient(90deg, #04060a 0%, #121a26 14%, #3c4859 27%, #8a97a8 31%, #2b3544 37%, #141b26 60%, #0a0e15 84%, #020305 100%)" }}>
    <div style={{ position: "absolute", left: "29%", top: 0, width: "3%", height: "100%", background: "linear-gradient(rgba(255,214,150,.0), rgba(255,214,150,.45) 40%, rgba(255,214,150,.0))" }} />
  </div>
);
const MON_W = 1500, MON_H = 2700;
// o montante atravessa o quadro entre a e b (dir = -1: da direita para a esquerda), no centro no meio do caminho
const montante = (keys: Key[], a: number, b: number, dir: 1 | -1, d = 2.6): Layer => {
  const base: Layer = { html: <Montante w={MON_W} h={MON_H} />, w: MON_W, h: MON_H, x: 0, y: 0, d, sharp: true, from: a, to: b };
  const ini = LW() / 2 - dir * (LW() / 2 + MON_W / 2 + 40), fimx = LW() / 2 + dir * (LW() / 2 + MON_W / 2 + 40);
  return presa(keys, base, (tt) => ({ x: ini + (fimx - ini) * lin(tt, a, b), y: LH() / 2, h: MON_H }));
};

// luzes de Natal penduradas no peitoril da vidraça: fio que faz barriga e lâmpadas âmbar, vermelhas e brancas quentes.
// Acendem em cascata a partir de `liga` e piscam devagar (nunca apagam de todo).
const CORES_LUZ = ["#FFB547", "#FF3B30", "#FFE9B8", "#FF8A1F", "#FF3B30", "#FFD27A"];
const Luzes: React.FC<{ w: number; h: number; liga: number; n: number }> = ({ w, h, liga, n }) => {
  const NOW = useNow();
  const vaos = 4, pts = Array.from({ length: n }, (_, i) => {
    const u = (i + 0.5) / n, v = (u * vaos) % 1;                       // posição no vão (barriga entre os ganchos)
    return { x: u * w, y: h * (0.18 + 0.62 * Math.sin(Math.PI * v)), c: CORES_LUZ[i % CORES_LUZ.length], i };
  });
  const fio = Array.from({ length: 81 }, (_, k) => { const u = k / 80, v = (u * vaos) % 1; return `${(u * w).toFixed(1)},${(h * (0.12 + 0.62 * Math.sin(Math.PI * v))).toFixed(1)}`; }).join(" ");
  return (
    <svg width={w} height={h} style={{ overflow: "visible" }}>
      <polyline points={fio} fill="none" stroke="#1a1410" strokeWidth={h * 0.05} />
      {pts.map((p) => {
        const on = clamp((NOW - liga - p.i * 0.012) / 0.06), pisca = 0.72 + 0.28 * Math.sin(NOW * 2.1 + p.i * 1.7);
        const a = on * pisca, r = h * 0.13;
        return (
          <g key={p.i}>
            <circle cx={p.x} cy={p.y} r={r * 3.2} fill={p.c} opacity={0.22 * a} />
            <circle cx={p.x} cy={p.y} r={r} fill={on > 0 ? p.c : "#3a2a20"} opacity={0.35 + 0.65 * a} />
          </g>
        );
      })}
    </svg>
  );
};

// neve fina caindo, sorteio fixo; cai dentro da caixa w × h (o que passa da beirada some)
const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
const Neve: React.FC<{ w: number; h: number; n: number; seed: number; vel: number; tam: number; o?: number }> = ({ w, h, n, seed, vel, tam, o = 0.85 }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative", overflow: "hidden" }}>
      {Array.from({ length: n }, (_, i) => {
        const v = vel * (0.7 + 0.6 * r01(i, seed + 1)), y = ((r01(i, seed + 2) * h + NOW * v) % (h + 40)) - 20;
        const x = r01(i, seed + 3) * w + Math.sin(NOW * 1.3 + i) * tam * 1.5, s = tam * (0.6 + 0.8 * r01(i, seed + 4));
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: s, height: s, borderRadius: "50%", background: "rgba(240,246,255,.95)", opacity: o * (0.5 + 0.5 * r01(i, seed + 5)) }} />;
      })}
    </div>
  );
};

// o papel da oferta na mesa (deitado, em perspectiva): o pedido de espaço do cliente; os valores vêm por cima (NUMS)
const Papel: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, perspective: w * 2.2 }}>
    <div style={{ width: w, height: h, transform: "rotateX(52deg) rotateZ(-7deg)", transformOrigin: "50% 100%", background: "linear-gradient(#f6f1e4, #e9e1cf)",
      boxShadow: "0 18px 30px rgba(0,0,0,.55)", borderRadius: w * 0.012, padding: `${h * 0.07}px ${w * 0.08}px`, boxSizing: "border-box", fontFamily: "Baloo", color: "#2b2118" }}>
      <div style={{ fontSize: w * 0.07, lineHeight: 1.1, letterSpacing: w * 0.003 }}>SPACE REQUEST</div>
      <div style={{ fontSize: w * 0.04, lineHeight: 1.3, color: "#6b5a46" }}>RETURN LEG · TONIGHT</div>
      <div style={{ height: 4, background: "#c8341f", margin: `${h * 0.04}px 0`, width: "38%" }} />
      {[0.9, 0.72, 0.8, 0.55, 0.68].map((k, i) => <div key={i} style={{ height: h * 0.022, width: `${k * 100}%`, background: "#b9ad97", margin: `${h * 0.045}px 0`, borderRadius: 3 }} />)}
      <div style={{ fontSize: w * 0.05, color: "#c8341f", marginTop: h * 0.03 }}>OFFER: ________</div>
    </div>
  </div>
);

// moldura âmbar do pontinho que vira janela (o monitor da rota): brilho em volta da janela do cerca-v
const AnelAmbar: React.FC<{ w: number; h: number; de: number }> = ({ w, h, de }) => {
  const NOW = useNow(), p = clamp((NOW - de) / 0.25), pul = 0.75 + 0.25 * Math.sin(NOW * 9);
  return <div style={{ width: w, height: h, borderRadius: w * 0.08, border: `${w * 0.06}px solid ${COR.ouro}`, boxSizing: "border-box",
    boxShadow: `0 0 ${w * 0.4}px ${w * 0.12}px rgba(242,179,61,${(0.55 * pul * p).toFixed(3)})`, opacity: p }} />;
};

// a despachante fora do quadro 0: respira só quando nenhum número está na tela (enquanto um número se lê, fica parada)
const PARADA: [number, number][] = [];
const respira = (k: number) => (tt: number): Mv => {
  let a = 1;
  for (const [p, q] of PARADA) a = Math.min(a, tt < p - 0.25 || tt > q + 0.25 ? 1 : tt < p ? lin(tt, p, p - 0.25) : tt > q ? lin(tt, q, q + 0.25) : 0);
  return { rot: a * 1.1 * Math.sin(tt * 2.6 + k), s: 1 + a * 0.01 * Math.sin(tt * 5.2 + k) };
};
// pose da despachante no lugar do quadro 0 (pé em (600, 1330) da pintura, 860 px de altura); x da pintura do centro da imagem
const ela = (src: string, px: number, extra: Partial<Layer> = {}): Layer => {
  const [x] = Wc(SALA, px, 1330, OP0.d);
  return Pg(src, x, OP0.yF, OP0.d, OP0.hw, { sharp: true, life: 0, mv: respira(0.8), ...extra });
};

// =====================================================================================================================
// geometria da sala
// =====================================================================================================================
const D_P = OP0.d;                                   // 6: o chão onde ela pisa
// As fatias da sala com o fundo limpo: o preenchimento do fatiador inventou um segundo cargueiro no p0 (acima e à esquerda
// do avião de verdade, que é da p1); com a câmera subindo para o avião, a paralaxe mostrava os dois. eo1-sala-p0.png é o
// dispatch-v-p0 com a vidraça preenchida pelo horizonte (receita: tmp/eo1/limpa_p0.py do ajudante). Só neste capítulo,
// e nunca no 1º quadro (o quadro 0 usa quadro0() intacto).
const salaF = (): Layer[] => fatias(SALA).map((l, i) => (i === 0 ? { ...l, src: "prof/eo1-sala-p0.png" } : l));
// a porta de carga aberta do cargueiro, na pintura: vão escuro x 381–414, y 404–440 (o carregador com paletes embaixo)
const D_PORTA = D_MON - 0.004, A_PORTA = 0.75, PORTA_PH = 30;
const PORTA_C: V2 = Wc(SALA, 397, 419, D_PORTA), HP_PORTA = PORTA_PH * pxc(SALA);
// o avião nítido na janela (a porta um pouco à esquerda do centro)
// (mira em y 525: o alto do quadro não passa do topo da pintura, onde a fatia p1 acaba e o céu do fundo apareceria)
const Z_AV = 3.85, C_AV: V2 = Wc(SALA, 430, 525, D_MON);
// cintura para cima: o alto da cabeça (pintura y 470) abaixo da caixa do carimbo «FIRE HER?» + 60 px
const Z_FOGO = 2.0, C_FOGO: V2 = Wc(SALA, 596, 602, D_P);
// a mesa: a parede de vidro com o avião em cima, a mesa à esquerda, ela à direita fora da coluna dos números
const Z_MESA = 0.5, C_MESA: V2 = Wc(SALA, 362, 690, D_P);
// a mesa um pouco mais perto (entre o «−$2,000» lido e o «= $10,000»): enquadramento novo sem tirar ninguém do lugar
const Z_MESA_B = 0.85, C_MESA_B: V2 = Wc(SALA, 352, 700, D_P);
// o pontinho âmbar da rota (sala.tsx: Rota, círculo em (84, 104) da caixa 100 × 130, centro (850, 380), 110 × 143 px)
const DOT_PX = 850 - 55 + 0.84 * 110, DOT_PY = 380 - 71.5 + (104 / 130) * 143;
const D_DOT = D_MON - 0.006, DOT_C: V2 = Wc(SALA, DOT_PX, DOT_PY, D_DOT), DOT_PH = 26, HP_DOT = DOT_PH * pxc(SALA);
// O voo da mesa ao monitor, em mundo [x, y, z]. A parede de monitores fica na beirada direita da pintura, e a coluna de
// monitores da direita (pintura x ≥ 900) é da fatia p2 (d 11,49), na frente do monitor da rota (p1). Regras do caminho:
// · as beiradas direitas de p4 (d 6), p3 (7,46) e p2 (11,49) fora do quadro: x ≤ 480 − 54·(6 − z), ≤ 596,8 − 54·(7,46 − z),
//   ≤ 919 − 54·(11,49 − z) (mundo; meia largura do quadro = 54·distância);
// · a coluna de p2 (x de mundo ≥ 696) sai pela direita: x < 682 até z passar de 11,24 (aí p2 já está atrás da câmera);
// · ela (op-tela espelhada, mundo x −67…307, alto da cabeça y −279) fica fora da lente quando a câmera passa z ≈ 4–6;
// · perto do monitor, o lado direito do quadro não passa da pintura x ≈ 955 (dali em diante p1 é transparente).
// Chaves lineares entre pontos que cumprem as regras (as regras são lineares em x e z, então o caminho todo cumpre).
const VOO: [number, number, number][] = [[300, -420, 3.0], [440, -640, 5.8], [585, -850, 7.3], [670, -1050, 11.3]];
const Z_PERTO = 12.2, C_PERTO: V2 = Wc(SALA, 800, DOT_PY + 8, D_MON);

// =====================================================================================================================
// S1 · sala, do quadro 0 ao porão (0 → T_HOLD)
// =====================================================================================================================
// A ordem das camadas deixa a despachante na posição 6 (o sorteio da respiração), como no quadro 0 do eo4: sem FONT aqui,
// a janela do porão (d 20,556) entra no lugar dela. Nada de atmosfera neste plano (o 1º quadro é o quadro 0).
// S1a (0 → T_SUBIDA) é exatamente o quadro 0 do eo4: CAM0, foco 6, [FONT, ...quadro0()], sem atmosfera, tom nem relógio.
// S1b (T_SUBIDA → T_HOLD, corte sem dissolução) acrescenta a janela do porão na porta do avião (opacidade 0 no corte);
// sem o FONT (só um <style>), a janela (d 20,556) ocupa o lugar dele na ordem e a despachante continua na posição 6 do
// sorteio da respiração, então ela não pula no corte.
const camS1: Key[] = [
  CAM0(0),
  K(T_SUBIDA, Wc(SALA, 600, 604, D_P), 1.45, 0, "io"),                         // empurra devagar para ela
  K(T_AVIAO, C_AV, Z_AV, 0, "io"),                                               // sobe para a janela: o avião
  K(T_MERG, soma(C_AV, [-2, 0]), Z_AV + 0.08, 0, "l"),
  ...mergulhoJanela(T_MERG, T_HOLD, soma(C_AV, [-2, 0]), Z_AV + 0.08, PORTA_C, D_PORTA, HP_PORTA, 9).slice(1),
];
const portaPorao = (extra: Partial<Layer> = {}): Layer => janelaL(HOLD, [], PORTA_C[0], PORTA_C[1], D_PORTA, HP_PORTA, A_PORTA, { moldura: "nenhuma", sharp: false, ...extra });
const focoS1 = (tt: number) => (tt < T_SUBIDA ? 6 : 6 + (D_MON - 6) * ioC(lin(tt, T_SUBIDA, T_AVIAO - 0.05)));
const s1a: Shot = { a: 0, b: T_SUBIDA, cam: camS1, focus: 6, layers: [FONT, ...quadro0()] };
const s1b: Shot = {
  a: T_SUBIDA, b: T_HOLD, fade: 0, cam: camS1, focus: focoS1,
  layers: [
    ...salaF(),
    portaPorao({ from: T_SUBIDA, mv: (tt) => ({ o: clamp(lin(tt, T_SUBIDA, T_SUBIDA + 0.3)) }) }),
    quadro0()[5],
  ],
};

// =====================================================================================================================
// S2 · o porão vazio (T_HOLD → T_OUT): câmera pousada, o rótulo; recua no fim
// =====================================================================================================================
// chega em [0, 0], z = 0 (a janela da porta encheu o quadro), quase parada (deriva 0,12 em 1,1 s) e recua nos últimos 0,16 s
const camS2: Key[] = [
  K(T_HOLD, [0, 0], 0), K(T_OUT - 0.16, [0, 0], 0.12, 0, "l"), K(T_OUT, [0, 0], 0, 0, "i"),
];
const s2: Shot = { a: T_HOLD, b: T_OUT, fade: 0, cam: camS2, focus: 10, atmos: { poeira: 10, seed: 17, de: T_HOLD + 0.1 },
  layers: [...nitido(fatias(HOLD))] };

// =====================================================================================================================
// S3 · sala (T_OUT → T_W1): puxada até ela, «FIRE HER?», a mesa e a oferta, chicote para a janela
// =====================================================================================================================
// luzes no peitoril (pintura x 60–785, y ≈ 575–612) e neve atrás do vidro (entre o céu p0 e a parede de vidro p1)
const LUZ = naPintura(SALA, 422, 592, D_MON - 0.02, 730, 34);
const luzes = (): Layer => H((w, h) => <Luzes w={w} h={h} liga={T_CHRIS} n={34} />, LUZ[0], LUZ[1], D_MON - 0.02, LUZ[2], LUZ[3], { sharp: false });
const D_NEVE = 30, NEVE = naPintura(SALA, 422, 330, D_NEVE, 740, 560);
const neve = (): Layer => H((w, h) => <Neve w={w} h={h} n={70} seed={4} vel={h * 0.22} tam={w * 0.0045} />, NEVE[0], NEVE[1], D_NEVE, NEVE[2], NEVE[3], { sharp: false });
// o papel na mesa (pintura ≈ (170, 700), em cima da mesa da fatia p3, d 7,46)
const D_PAPEL = 7.4, PAPEL = naPintura(SALA, 172, 702, D_PAPEL, 190, 120);
const papel = (): Layer => H((w, h) => <Papel w={w} h={h} />, PAPEL[0], PAPEL[1], D_PAPEL, PAPEL[2], PAPEL[3]);

const camS3: Key[] = [
  ...reverso(mergulhoJanela(T_OUT, T_RECUA, soma(C_AV, [-2, 0]), Z_AV + 0.08, PORTA_C, D_PORTA, HP_PORTA, 7)),
  K(T_LAND, C_FOGO, Z_FOGO, 0, "o"),                                             // pousa nela: «fire»
  K(T_SAI_FOGO, soma(C_FOGO, [0, 1]), Z_FOGO + 0.02, 0, "l"),                   // parada: o carimbo
  K(T_MESA, C_MESA, Z_MESA, 0, "io"),                                            // a mesa
  K(T_W1A, soma(C_MESA, [2, 0]), Z_MESA + 0.03, 0, "l"),                         // parada: «OFFER», «$12,000»
  K(T_W1 + 0.04, soma(C_MESA, [330, -260]), Z_MESA + 1.1, 6, "i"),              // chicote para a janela
];
const s3: Shot = {
  a: T_OUT, b: T_W1, fade: 0, cam: camS3, hits: [T_FIRE], tone: "url(#chS3)",
  focus: (tt) => (tt < T_OUT + 0.02 ? D_MON : tt < T_LAND ? D_MON + (6.2 - D_MON) * ioC(lin(tt, T_OUT + 0.02, T_LAND)) : tt < T_SAI_FOGO ? 6.2 : 6.6),
  atmos: { poeira: 12, seed: 23, de: T_OUT + 0.3 },
  layers: [
    FONT, filtroL("chS3", camS3, (tt) => sino(tt, T_W1A + 0.05, T_W1, T_W1 + 0.3, 46)),
    ...salaF(), neve(), rota(), portaPorao(), luzes(), papel(),
    ela("op-pare", 600, { to: T_FIRE }),
    ela("op-telefone", 600, { from: T_FIRE }),
    montante(camS3, T_W1 - 0.13, T_W1 + 0.13, -1),
  ],
};

// =====================================================================================================================
// S4 · o pátio (T_W1 → T_W2): o cargueiro esperando de porta aberta, a carregadora com a caixa de presente
// =====================================================================================================================
// a carregadora (char-load-2, caixa com fita vermelha) de pé no asfalto molhado da frente (fatia p3, d 9,23)
const D_LOAD = APRON.ds[3];
const CARREG = Pg("char-load-2", Wc(APRON, 235, 985, D_LOAD)[0], Wc(APRON, 235, 985, D_LOAD)[1], D_LOAD, (320 * pxc(APRON) * D_LOAD) / F,
  { sharp: true, life: 1 });
const NEVE_A = 13, NEVEA = naPintura(APRON, 512, 600, NEVE_A, 1300, 1500);
// Limites do pátio: a beirada esquerda de p4 (d 6, 20% pintada) pede x ≥ −480 + 54·(6 − z); olhar para cima pede
// −y ≤ 960 + 96·z (senão o topo do céu p0 entra no quadro). A porta fica alta na pintura: avançar para ela empurra a
// carregadora (na frente, embaixo) para fora do quadro, com paralaxe.
const C_APRON: V2 = [-40, -200], Z_APRON = 0.3;
const C_PORTA_A: V2 = Wc(APRON, 470, 640, APRON.ds[1]), Z_PORTA_A = 1.35;
const camS4: Key[] = [
  K(T_W1 - 0.04, soma(C_APRON, [-100, 60]), Z_APRON + 0.3, -5),
  K(T_APRON, C_APRON, Z_APRON, 0, "o"),                                          // pousa: o avião, a porta, a carregadora
  K(T_W2A, C_PORTA_A, Z_PORTA_A, 0, "io"),                                       // avança devagar para a porta
  K(T_W2 + 0.04, soma(C_PORTA_A, [-20, 40]), Z_PORTA_A + 0.3, -6, "i"),         // chicote de volta (o giro cobre)
];
const s4: Shot = {
  a: T_W1, b: T_W2, fade: 0, cam: camS4, tone: "url(#chS4)", focus: 26,
  atmos: { poeira: 8, seed: 31 },
  layers: [
    FONT, filtroL("chS4", camS4, (tt) => sino(tt, T_W1 - 0.3, T_W1, T_W1 + 0.32, 46) + sino(tt, T_W2A + 0.05, T_W2, T_W2 + 0.3, 46)),
    // a pintura inteira num plano só, na profundidade da carregadora: fatiada, o chão (p3/p4) se separava do avião no avanço
    // e abria uma faixa do fundo borrado entre eles (v1, 11,3–12,2 s; nem p4 a 9,23 nem um avanço mais curto fecharam)
    { src: "apron-v.png", x: 0, y: 0, h: APRON.h, d: D_LOAD, cover: APRON.W / APRON.H, sharp: true }, CARREG,
    H((w, h) => <Neve w={w} h={h} n={90} seed={9} vel={h * 0.2} tam={w * 0.004} />, NEVEA[0], NEVEA[1], NEVE_A, NEVEA[2], NEVEA[3], { sharp: false }),
    montante(camS4, T_W1 - 0.13, T_W1 + 0.13, -1),
    montante(camS4, T_W2 - 0.13, T_W2 + 0.13, 1),
  ],
};

// =====================================================================================================================
// S5 · sala (T_W2 → T1): a conta na mesa, ela aponta, a câmera vai ao monitor e mergulha no pontinho âmbar
// =====================================================================================================================
const camS5: Key[] = [
  K(T_W2 - 0.04, soma(C_MESA, [380, -180]), Z_MESA + 0.9, 6),
  K(T_MESA2, C_MESA, Z_MESA, 0, "o"),                                            // pousa na mesa
  K(T_EXTRA + 1.26, soma(C_MESA, [2, 0]), Z_MESA + 0.03, 0, "l"),               // parada: «−$2,000» lido (1,2 s)
  K(T_TEN - 0.08, C_MESA_B, Z_MESA_B, 0, "io"),                                  // chega mais perto da mesa e pousa
  K(T_VOO, soma(C_MESA_B, [1, 0]), Z_MESA_B + 0.02, 0, "l"),                     // parada: «= $10,000»; ela aponta em «screen»
  // voa: passa por ela, sobe para a parede de monitores (pontos de VOO), fica atrás da coluna de p2 e chega perto
  K(T_VOO + 0.34, [VOO[0][0], VOO[0][1]], VOO[0][2], 0, "i"),
  K(T_VOO + 0.5, [VOO[1][0], VOO[1][1]], VOO[1][2], 0, "l"),
  K(T_VOO + 0.59, [VOO[2][0], VOO[2][1]], VOO[2][2], 0, "l"),
  K(T_VOO + 0.72, [VOO[3][0], VOO[3][1]], VOO[3][2], 0, "l"),
  K(T_PERTO, C_PERTO, Z_PERTO, 0, "l"),
  ...mergulhoJanela(T_PERTO, T1, C_PERTO, Z_PERTO, DOT_C, D_DOT, HP_DOT, 8).slice(1),
];
const janelaCerca = (): Layer[] => {
  const de = T_SCREEN - 0.05, A = 9 / 16;
  return [
    H((w, h) => <AnelAmbar w={w} h={h} de={de} />, DOT_C[0], DOT_C[1], D_DOT + 0.002, (HP_DOT * A * 1.22 * D_DOT) / F, (HP_DOT * 1.12 * D_DOT) / F,
      { from: de, sharp: false }),
    janelaL(CERCA, [], DOT_C[0], DOT_C[1], D_DOT, HP_DOT, A, { moldura: "nenhuma", sharp: false, from: de, mv: (tt) => ({ o: clamp(lin(tt, de, de + 0.25)) }) }),
  ];
};
const s5: Shot = {
  a: T_W2, b: T1, fade: 0, cam: camS5, hits: [T_TEN], tone: "url(#chS5)",
  focus: (tt) => (tt < T_VOO ? 6.6 : 6.6 + (D_MON - 6.6) * ioC(lin(tt, T_VOO, T_VOO + 0.6))),
  atmos: { poeira: 12, seed: 29 },
  layers: [
    FONT, filtroL("chS5", camS5, (tt) => sino(tt, T_W2 - 0.3, T_W2, T_W2 + 0.28, 46)),
    ...salaF(), neve(), rota(), portaPorao(), ...janelaCerca(), luzes(), papel(),
    ela("op-caneta", 600, { to: T_SCREEN }),
    ela("op-tela", 640, { from: T_SCREEN, flip: true }),
    montante(camS5, T_W2 - 0.13, T_W2 + 0.13, 1),
  ],
};

export const SHOTS: Shot[] = [s1a, s1b, s2, s3, s4, s5];

// =====================================================================================================================
// números e carimbos por cima do filme (px de tela)
// =====================================================================================================================
const T_FH = T_HERF;
// coluna dos valores à esquerda, abaixo do avião na janela; ela fica à direita, parada
const X0 = 60;
const NUM_Y = { offer: 630, doze: 690, menos: 870, apoio: 996, dez: 1062 };
export const NUMS: NumDef[] = [
  ...MANCHETE(0, T_CARGO, false),
  { id: "porao-a", plano: "porao", tipo: "numero", t0: T_HOLD + 0.06, corte: T_OUT, txt: "FLYING HOME", s: 112, x: 540, y: 330, ancora: "centro" },
  { id: "porao-b", plano: "porao", tipo: "numero", t0: T_HOLD + 0.06, corte: T_OUT, txt: "EMPTY", s: 230, x: 540, y: 440, ancora: "centro", cor: COR.laranja },
  { id: "fire-her", plano: "fogo", tipo: "carimbo", t0: T_FH, corte: T_SAI_FOGO, txt: "FIRE HER?", s: FIRE_HER.s, x: FIRE_HER.x, y: FIRE_HER.y, rot: FIRE_HER.rot },
  { id: "offer-1", plano: "mesa", tipo: "numero", t0: T_OFFERS, corte: T_W1A, txt: "OFFER", s: 78, x: X0, y: NUM_Y.offer, impacto: false, cor: COR.laranja },
  { id: "doze-1", plano: "mesa", tipo: "numero", t0: T_TWELVE, corte: T_W1A, txt: "$12,000", s: 146, x: X0, y: NUM_Y.doze },
  { id: "offer-2", plano: "mesa2", tipo: "numero", t0: T_MESA2, corte: T_NUMF, txt: "OFFER", s: 78, x: X0, y: NUM_Y.offer, impacto: false, cor: COR.laranja },
  { id: "doze-2", plano: "mesa2", tipo: "numero", t0: T_MESA2, corte: T_NUMF, txt: "$12,000", s: 146, x: X0, y: NUM_Y.doze, impacto: false },
  { id: "menos", plano: "mesa2", tipo: "numero", t0: T_EXTRA, corte: T_NUMF, txt: "−$2,000", s: 120, x: X0, y: NUM_Y.menos, cor: "#FF5A4E",
    apoio: { txt: "extra fuel & handling", s: 40, dy: NUM_Y.apoio - NUM_Y.menos, cor: "#FFD9B0" } },
  { id: "dez", plano: "mesa2", tipo: "numero", t0: T_TEN, corte: T_NUMF, txt: "= $10,000", s: 118, x: X0, y: NUM_Y.dez, cor: "#5BE38A" },
];
export const CLARAO: number[] = [T_FIRE, T_TEN];
// quando ela fica parada (um número na tela enquanto ela está no quadro)
PARADA.push([T_FH, T_SAI_FOGO], [T_OFFERS, T_W1A], [T_MESA2, T_NUMF]);

// para a sonda de conferência (o filme não usa)
export const SONDA = { TEMPOS, C_AV, Z_AV, C_FOGO, Z_FOGO, C_MESA, Z_MESA, VOO, C_PERTO, Z_PERTO, DOT_C, PORTA_C, HP_PORTA, HP_DOT, CARREG, camS1, camS3, camS5 };
