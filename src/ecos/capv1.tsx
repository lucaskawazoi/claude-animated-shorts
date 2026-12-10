// MACRO DA CHAVEZINHA (o cap. 7 repete em 337,96): `layers: [FONT, ...macroChave(cam, t0)]` (import de ./capv1) — fundo escuro preso à câmera, bokeh,
// chave.png a 860 px numa camada HTML em d = 9 girando em Y (±40°, para em t0 + 1,25), brilho diagonal mascarado pelo png, estrelas; câmera empurra devagar.
//
// Capítulo 1 do roteiro v2 (0 → 32,16 s, «la llave»), ver PLANO-v2.md linha V1 e MONTAGEM-v2.md. Uma câmera contínua:
// rua de Nova York 1935 fatiada (agentes cercam o Conde, Rubano com a placa, «5 AÑOS») → a carteira de Rubano (um paletó
// cruza a lente) → macro da carteira, «SIN ARMAS», a chave sobe e gira → mergulho no disco da chave, que reflete a torre →
// a torre «VENDIDA» → fumaça de charuto → escritório do Capone em sépia (lenda, película velha) → a câmera recua e a cena
// é uma foto no quadro de investigação do Serviço Secreto → nome que não para («?»), 3 perguntas penduradas (Capone, nome,
// chave) → calendário que volta 1935 → 1925 → mergulho na gravura de maio de 1925, o café de Paris (cap. 2).
import React from "react";
import { Img, staticFile } from "remotion";
import { camAt } from "../ponzi/motor";
import type { Key, Layer, Mv, Shot } from "../ponzi/motor";
import { BG, BGP, F, K, O, T, YELLOW, LABEL, STAMP, clamp, mergulho, outC } from "./kit";
import { PX, Wp, pt, face, Pg, H, useNow, lin, nitido, FONT, DS_ESC, Retrato, portalL, STAMPL, Fumaca, SIGN } from "./camadas";
import type { Fig, V2 } from "./camadas";

const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
const fr = (n: number) => n / 30;                       // cortes no quadro exato
const T12 = fr(361), T23 = fr(494), T34 = fr(564), T45 = fr(659), T56 = fr(879), FIM = 32.16, ULT = fr(964);

// pessoa de pé num ponto da pintura (px, py) na fatia de profundidade d, com altura ph em px da pintura
type Pos = { x: number; y: number; d: number; hw: number };
const pos = (px: number, py: number, d: number, ph: number): Pos => { const [x, y] = Wp(px, py, d); return { x, y, d, hw: ph * PX * d / F }; };
const em = (src: string, p: Pos, extra: Partial<Layer> = {}) => Pg(src, p.x, p.y, p.d, p.hw, extra);
const rosto = (src: string, p: Pos, flip = false, fx?: number, fy?: number): V2 =>
  fx === undefined ? face(src, p.x, p.hw, p.y, flip) : pt(src, p.x, fx, fy!, p.hw, p.y, flip);

// camada presa à câmera (cobre a tela inteira com o mesmo desenho, qualquer que seja a câmera): w × h px de tela
const hud = (cam: Key[], d: number, node: (w: number, h: number) => React.ReactNode, w = 2200, h = 1300, extra: Partial<Layer> = {}): Layer => ({
  html: node(w, h), w, h, x: 0, y: 0, d, sharp: true, ...extra,
  mv: (t) => { const c = camAt(cam, t); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d, s: (d - c[3]) / d }; },
});

// ---------- cores sob o filtro sépia do plano do Capone (o mesmo desenho tem de sair igual dos dois lados do corte) ----------
const TOM = "sepia(1) contrast(1.1) brightness(0.94)";
const tom = ([r, g, b]: number[]) => {
  const s = [0.393 * r + 0.769 * g + 0.189 * b, 0.349 * r + 0.686 * g + 0.168 * b, 0.272 * r + 0.534 * g + 0.131 * b];
  return s.map((v) => Math.round(Math.max(0, Math.min(255, ((v / 255 - 0.5) * 1.1 + 0.5) * 255 * 0.94))));
};
const FUMO_A = [150, 140, 125], FUMO_B = [176, 166, 150];
const rgba = (c: number[], a: number) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

// fumaça de charuto que enche a tela: sobe de 0 a 1 entre t0 e t1 e se desfaz entre t2 e t3. sepia = desenha a cor que o
// filtro do plano sépia produziria (lado de fora do corte), para os dois lados ficarem idênticos com a tela coberta.
const Nuvem: React.FC<{ w: number; h: number; t0: number; t1: number; t2: number; t3: number; pre: boolean }> = ({ w, h, t0, t1, t2, t3, pre }) => {
  const NOW = useNow();
  const k = Math.min(lin(NOW, t0, t1), 1 - lin(NOW, t2, t3));
  if (k <= 0) return null;
  const A = pre ? tom(FUMO_A) : FUMO_A, B = pre ? tom(FUMO_B) : FUMO_B;
  const base = clamp((k - 0.55) / 0.45);
  return (
    <div style={{ width: w, height: h, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: rgba(A, base) }} />
      {Array.from({ length: 9 }, (_, i) => {
        const r = w * (0.22 + 0.12 * r01(i, 3)) * (0.5 + 0.9 * k);
        const cx = w * (-0.25 + 1.5 * r01(i, 1)) + (NOW - t0) * w * 0.12 * (r01(i, 5) - 0.3);
        const cy = h * (0.15 + 0.7 * r01(i, 2)) - (NOW - t0) * h * 0.05;
        return <div key={i} style={{ position: "absolute", left: cx - r, top: cy - r, width: r * 2, height: r * 2, borderRadius: "50%", opacity: clamp(k * 1.6),
          background: `radial-gradient(circle, ${rgba(B, 0.95)} 0, ${rgba(A, 0.75)} 42%, ${rgba(A, 0)} 70%)`, filter: `blur(${w * 0.015}px)` }} />;
      })}
    </div>
  );
};

// um agente passa colado à lente (paletó azul-marinho), cobrindo a tela inteira no meio da passagem (centro em t)
const Casaco: React.FC<{ w: number; h: number; t: number }> = ({ w, h, t }) => {
  const NOW = useNow(), p = (NOW - t) / 0.3; // -1 → entra pela direita, 0 → cobre, 1 → sai pela esquerda
  if (Math.abs(p) > 1.05) return null;
  const x = -p * w * 0.95;
  return (
    <div style={{ width: w, height: h, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: w / 2 + x - w * 0.62, top: -h * 0.2, width: w * 1.24, height: h * 1.4, borderRadius: w * 0.12,
        background: "linear-gradient(90deg, #121826, #1f2840 30%, #253150 50%, #1f2840 70%, #121826)", filter: `blur(${w * 0.012}px)` }} />
      <Img src={staticFile("ecos/v1-agente-costas.png")} maxRetries={10} style={{ position: "absolute", left: w / 2 + x - h * 2.3 * 0.475 / 2, top: -h * 0.85,
        height: h * 2.3, filter: `blur(${w * 0.008}px) brightness(.8)` }} />
    </div>
  );
};

// flash de fotógrafo de jornal (lâmpada de magnésio): estoura branco e some em ≈ 0,25 s
const Flash: React.FC<{ w: number; h: number; ts: number[]; cx: number; cy: number }> = ({ w, h, ts, cx, cy }) => {
  const NOW = useNow();
  let k = 0;
  for (const t of ts) if (NOW >= t) k = Math.max(k, Math.exp(-(NOW - t) / 0.07));
  if (k < 0.02) return null;
  return <div style={{ width: w, height: h, mixBlendMode: "screen", opacity: k,
    background: `radial-gradient(circle at ${cx * 100}% ${cy * 100}%, rgba(255,255,255,1) 0, rgba(255,250,235,.9) 18%, rgba(255,245,225,.55) 55%, rgba(255,240,220,.35) 100%)` }} />;
};

// película velha (lenda): riscos verticais, pontinhos, tremor de luz, cantos escuros; a força entra e sai
const Pelicula: React.FC<{ w: number; h: number; a: number; b: number }> = ({ w, h, a, b }) => {
  const NOW = useNow(), f = Math.floor(NOW * 30);
  const o = Math.min(lin(NOW, a, a + 0.3), 1 - lin(NOW, b - 0.45, b - 0.05));
  if (o <= 0) return null;
  const fl = 0.06 + 0.07 * r01(f, 9);
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: o }}>
      <div style={{ position: "absolute", inset: 0, background: `rgba(20,10,0,${fl})` }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 55%, rgba(30,15,0,.55) 100%)" }} />
      {[0, 1, 2].map((i) => r01(f >> 1, i + 20) > 0.35 ? (
        <div key={i} style={{ position: "absolute", left: w * (0.1 + 0.8 * r01(f >> 1, i + 30)), top: 0, width: 2 + 2 * r01(f, i), height: h,
          background: "rgba(255,245,220,.35)" }} />) : null)}
      {Array.from({ length: 10 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: w * r01(f, i + 40), top: h * r01(f, i + 60), width: 3 + 6 * r01(f, i + 80), height: 3 + 6 * r01(f, i + 90),
          borderRadius: "50%", background: r01(f, i + 70) > 0.5 ? "rgba(255,250,230,.5)" : "rgba(30,20,10,.5)" }} />
      ))}
    </div>
  );
};

// balão de fala que estoura
const Balao: React.FC<{ txt: string; from: number; w: number; h: number }> = ({ txt, from, w, h }) => {
  const NOW = useNow();
  const k = 0.3 + 0.7 * outC((NOW - from) / 0.14) + 0.08 * Math.sin(clamp((NOW - from) / 0.3) * Math.PI);
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${k})`, transformOrigin: "20% 100%" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h * 0.78, background: "#fffdf6", border: `${h * 0.05}px solid #1d140e`,
        borderRadius: h * 0.39, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "Baloo", fontSize: h * 0.4, color: "#22170f", whiteSpace: "nowrap" }}>{txt}</div>
      <div style={{ position: "absolute", left: w * 0.16, top: h * 0.72, width: 0, height: 0, borderLeft: `${h * 0.1}px solid transparent`,
        borderRight: `${h * 0.1}px solid transparent`, borderTop: `${h * 0.24}px solid #1d140e` }} />
    </div>
  );
};

// estrela de brilho (4 pontas) que pisca em t
const Estrela: React.FC<{ w: number; h: number; ts: number[] }> = ({ w, h, ts }) => {
  const NOW = useNow();
  let k = 0;
  for (const t of ts) if (NOW >= t - 0.12) k = Math.max(k, Math.sin(clamp((NOW - t + 0.12) / 0.5) * Math.PI));
  if (k < 0.02) return null;
  return (
    <svg viewBox="-50 -50 100 100" style={{ width: w, height: h, transform: `scale(${0.3 + 0.9 * k}) rotate(${k * 40}deg)`, opacity: k, filter: "drop-shadow(0 0 6px rgba(255,236,170,.95))" }}>
      <path d="M0 -48 C4 -6 6 -4 48 0 C6 4 4 6 0 48 C-4 6 -6 4 -48 0 C-6 -4 -4 -6 0 -48 Z" fill="#fffbe8" />
    </svg>
  );
};

// etiqueta vermelha com «?», presa por um alfinete; pula em from e pulsa em cada batida de bate
const Interroga: React.FC<{ w: number; h: number; from: number; bate?: number[] }> = ({ w, h, from, bate = [] }) => {
  const NOW = useNow();
  let pulse = 0;
  for (const b of bate) if (NOW >= b) pulse = Math.max(pulse, Math.exp(-(NOW - b) / 0.2));
  const k = (0.4 + 0.6 * outC((NOW - from) / 0.18) + 0.1 * Math.sin(clamp((NOW - from) / 0.35) * Math.PI)) * (1 + 0.35 * pulse);
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${k}) rotate(${6 * Math.sin(NOW * 2.2 + from)}deg)` }}>
      <div style={{ width: h * 0.86, height: h * 0.86, borderRadius: "50%", background: "radial-gradient(circle at 40% 35%, #f05a4a, #c21d1d 60%, #8e1010)",
        border: `${h * 0.05}px solid #fff3e6`, boxShadow: "0 6px 14px rgba(0,0,0,.55)", display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "Baloo", fontSize: h * 0.68, lineHeight: 1, color: "#fff", paddingTop: h * 0.08, boxSizing: "border-box" }}>?</div>
    </div>
  );
};

// =====================================================================================================================
// A · rua de Nova York, maio de 1935 (0 → 12,03): a câmera entra pelo ombro de um agente, o círculo se fecha, o Conde ajeita
// a gravata («elegante»), Rubano levanta a placa («5 AÑOS»), algemas, a carteira; um paletó cruza a lente.
// =====================================================================================================================
const DS_NY = [40, 29.42, 15.3, 9.8, 6.0];
const CO = pos(760, 850, 9.8, 362), RU = pos(955, 866, 9.8, 378), AGA = pos(470, 788, 9.8, 292), AGB = pos(1115, 790, 9.8, 292);
const MUL = pos(1330, 772, 15.3, 272), FOT = pos(1395, 860, 9.8, 371), COSTAS = pos(455, 1000, 6.0, 527);
const coFace = rosto("conde-calmo", CO), coGrav = rosto("c1-conde-gravata", CO, false, 0.48, 0.19);
const ruFace = rosto("v1-rubano-placa", RU), carteiraRu = rosto("v1-rubano-carteira", RU, false, 0.27, 0.43);
const placaNY = Wp(580, 400, 15.3);
// os agentes da direita entram andando (desloca em mundo, com o balanço do passo) e param em 4,3
const andaB = (t: number): Mv => { const e = outC(lin(t, 2.55, 4.3)), bob = t < 4.3 ? Math.abs(Math.sin(t * 8)) * 9 : 0; return { dx: ((1 - e) * 900 * F) / AGB.d, dy: (-bob * F) / AGB.d }; };
const camA: Key[] = [
  K(0, [coFace[0] - 95, coFace[1] + 70], 3.0, -4), K(1.25, [coFace[0] - 30, coFace[1] + 55], 4.4, -1, "o"),
  K(2.45, [coFace[0] + 70, coFace[1] + 30], 3.4, 1.5, "io"), K(3.5, [40, 110], 0.7, 0, "io"), K(4.55, [20, 105], 0.9, 0, "l"),
  K(5.5, [-60, 95], 1.5, -1.5, "io"), K(6.05, [coGrav[0], coGrav[1] + 25], 6.0, 0, "o"), K(6.95, [coGrav[0] + 8, coGrav[1] + 30], 6.3, 1, "l"),
  K(7.85, [ruFace[0] + 30, ruFace[1] + 40], 5.2, 0, "o"), K(9.2, [ruFace[0] + 40, ruFace[1] - 10], 5.3, -1, "l"),
  K(9.5, [ruFace[0] + 20, ruFace[1] - 45], 5.8, 0, "o"), K(10.3, [(ruFace[0] + coFace[0]) / 2, coFace[1] + 70], 4.0, 1.5, "io"),
  K(11.35, [carteiraRu[0] + 20, carteiraRu[1]], 5.6, 0, "io"), K(T12, carteiraRu, 7.0, 0, "i"), K(T12 + 0.3, carteiraRu, 7.2, 0, "l"),
];
const sA: Shot = { a: 0, b: T12, atmos: { poeira: 24, seed: 5, raios: { x: 0.3, ang: -24, forca: 0.4 } },
  focus: (t) => (t < 1.3 ? 9.8 : 9.8),
  layers: [FONT, ...BGP("prof/cen-rua-ny-1935", DS_NY),
    T("NUEVA YORK · 1935", placaNY[0], placaNY[1], 15.3, 44, 0.45, SIGN, 0.55),
    em("v1-multidao", MUL, { life: 0.6 }),
    em("v1-agentes-b", AGB, { flip: true, life: 0.4, mv: andaB }),
    em("v1-agentes-a", AGA, { life: 0.6 }),
    em("conde-calmo", CO, { swap: [[5.95, "c1-conde-gravata.png"], [10.9, "conde-algemado.png"]] }),
    em("v1-rubano-aponta", RU, { flip: true, to: 7.8 }),
    em("v1-rubano-placa", RU, { from: 7.8, swap: [[11.15, "v1-rubano-carteira.png"]] }),
    em("v1-fotografo", FOT, { flip: true, life: 0.5 }),
    em("v1-agente-costas", COSTAS, { life: 0.5 }),
    T("PETER RUBANO", ruFace[0] - 5, ruFace[1] - 140, 9.75, 40, 7.85, LABEL, 0, 9.3),
    T("5 AÑOS", ruFace[0], ruFace[1] - 150, 9.7, 50, 9.33, YELLOW, 0, 10.6), // em cima do chapéu do Rubano (não ao lado de outro agente)
    H((w, h) => <Estrela w={w} h={h} ts={[6.35]} />, coGrav[0] + 6, coGrav[1] + 95, 9.7, 60, 60, { from: 6.1, to: 7.0 }),
    H((w, h) => <Estrela w={w} h={h} ts={[8.15]} />, pt("v1-rubano-placa", RU.x, 0.12, 0.43, RU.hw, RU.y)[0], pt("v1-rubano-placa", RU.x, 0.12, 0.43, RU.hw, RU.y)[1], 9.7, 70, 70, { from: 7.9, to: 8.7 }),
    // flashes de jornal (a camada presa à câmera tem de ficar à frente de tudo o que se vê: d entre a câmera e a 1ª camada)
    hud(camA, 5.5, (w, h) => <Flash w={w} h={h} ts={[2.44]} cx={0.92} cy={0.4} />, 2200, 1300, { from: 2.4, to: 3.0 }),
    hud(camA, 7.6, (w, h) => <Flash w={w} h={h} ts={[6.97]} cx={0.9} cy={0.35} />, 2200, 1300, { from: 6.9, to: 7.5 }),
    hud(camA, 7.5, (w, h) => <Casaco w={w} h={h} t={T12} />, 2200, 1300, { from: T12 - 0.32 })],
  cam: camA };

// =====================================================================================================================
// B · macro (12,03 → 16,47): a carteira aberta («SIN ARMAS»), a chave sobe dela, gira devagar com o brilho e mergulha no
// disco da etiqueta, que reflete a torre (o reflexo enche a tela exatamente como o plano C começa).
// =====================================================================================================================
export const KEY_D = 9;
const KEY_W = 300, KEY_H = 880, KIMG_H = 860, KIMG_W = (KIMG_H * 307) / 913;
// disco da etiqueta em chave.png (307×913): centro (144, 292), raio ≈ 140 px; aqui em px da camada (= px de tela em z = 0)
const DISC_X = (KEY_W - KIMG_W) / 2 + (144 / 307) * KIMG_W, DISC_Y = (KEY_H - KIMG_H) / 2 + (292 / 913) * KIMG_H, DISC_R = ((140 / 913) * KIMG_H) * 0.92;
export const REFL_H = 2 * DISC_R;                                         // altura da foto refletida (enche o disco); no mergulho o círculo abre até 0,8 × ela
const ChaveMacro: React.FC<{ w: number; h: number; t0: number; reflexo?: { src: string; de: number; abre: [number, number] } }> = ({ w, h, t0, reflexo }) => {
  const NOW = useNow(), u = NOW - t0;
  const amort = 1 - lin(NOW, t0 + 0.35, t0 + 1.25);              // a rotação para em t0 + 1,25 (pronta para um mergulho)
  const ry = 40 * amort * Math.sin(u * 3.3 + 0.6), rz = 5 * amort * Math.sin(u * 2.1);
  const brilho = lin(NOW, t0 + 0.25, t0 + 0.8);                     // faixa de luz que atravessa a chave da esquerda para a direita
  const ro = reflexo ? lin(NOW, reflexo.de, reflexo.de + 0.4) : 0, ouro = reflexo ? 1 - lin(NOW, reflexo.de + 0.3, reflexo.de + 0.75) : 1;
  const R = DISC_R * (1 + (reflexo ? 0.6 * lin(NOW, reflexo.abre[0], reflexo.abre[1]) : 0)); // no fim R = 0,8 × REFL_H: cobre o quadro
  const mask = { WebkitMaskImage: `url(${staticFile("ecos/chave.png")})`, WebkitMaskSize: "100% 100%", maskImage: `url(${staticFile("ecos/chave.png")})`, maskSize: "100% 100%" };
  return (
    <div style={{ width: w, height: h, perspective: 1600 }}>
      <div style={{ position: "absolute", left: (w - KIMG_W) / 2, top: (h - KIMG_H) / 2, width: KIMG_W, height: KIMG_H, transform: `rotateY(${ry}deg) rotateZ(${rz}deg)`,
        transformOrigin: `${(144 / 307) * 100}% ${(292 / 913) * 100}%`, filter: "drop-shadow(0 18px 30px rgba(0,0,0,.6))" }}>
        <Img src={staticFile("ecos/chave.png")} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: KIMG_W, height: KIMG_H }} />
        {brilho > 0 && brilho < 1 ? <div style={{ position: "absolute", inset: 0, ...mask, mixBlendMode: "screen",
          background: `linear-gradient(115deg, rgba(255,255,255,0) ${brilho * 160 - 45}%, rgba(255,250,225,.95) ${brilho * 160 - 30}%, rgba(255,255,255,0) ${brilho * 160 - 15}%)` }} /> : null}
        {reflexo && ro > 0 ? (
          <div style={{ position: "absolute", left: DISC_X - (w - KIMG_W) / 2 - R, top: DISC_Y - (h - KIMG_H) / 2 - R, width: R * 2, height: R * 2,
            borderRadius: "50%", overflow: "hidden", opacity: ro, boxShadow: R > DISC_R * 1.02 ? "0 0 0 6px rgba(255,226,150,.6)" : undefined }}>
            <Img src={staticFile(`ecos/${reflexo.src}.jpg`)} maxRetries={10}
              style={{ position: "absolute", left: R - REFL_H * 0.75, top: R - REFL_H / 2, width: REFL_H * 1.5, height: REFL_H }} />
            <div style={{ position: "absolute", inset: 0, borderRadius: "50%", opacity: ouro,
              background: "radial-gradient(circle at 35% 30%, rgba(255,236,170,.55), rgba(190,130,30,.55) 60%, rgba(120,70,10,.7))" }} />
          </div>) : null}
      </div>
    </div>
  );
};
const Escuro: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, background: "radial-gradient(ellipse at 50% 45%, #3a2414 0, #1d110a 45%, #090504 85%)" }} />
);
// bolhas de luz desfocadas atrás do objeto (camada de mundo: a câmera dá paralaxe)
const Bokeh: React.FC<{ w: number; h: number; seed: number }> = ({ w, h, seed }) => {
  const NOW = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {Array.from({ length: 16 }, (_, i) => {
        const r = w * (0.012 + 0.03 * r01(i, seed + 1));
        return <div key={i} style={{ position: "absolute", left: w * r01(i, seed + 2) - r, top: h * r01(i, seed + 3) - r + Math.sin(NOW * 0.6 + i) * h * 0.01, width: 2 * r, height: 2 * r,
          borderRadius: "50%", opacity: 0.25 + 0.35 * Math.abs(Math.sin(NOW * 0.8 + i * 1.3)), filter: `blur(${r * 0.25}px)`,
          background: "radial-gradient(circle, rgba(255,214,140,.9), rgba(255,190,110,.35) 60%, rgba(255,190,110,0) 72%)" }} />;
      })}
    </div>
  );
};
// O macro inteiro para reaproveitar (cap. 7, 337,96 s): camadas de um plano com a chave no centro do mundo em d = 9.
// t0 = quando a chave aparece já grande e girando; cam = as chaves de câmera do plano (o fundo escuro é preso a ela).
// Para mergulhar no disco depois de t0 + 1,25: mergulho(tA, tB, de, z0, DISCO_CHAVE, KEY_D, REFL_H) com reflexo no disco.
export const DISCO_CHAVE: V2 = [((DISC_X - KEY_W / 2) * KEY_D) / F, ((DISC_Y - KEY_H / 2) * KEY_D) / F];
export const macroChave = (cam: Key[], t0: number, extra: Partial<Layer> = {}, reflexo?: { src: string; de: number; abre: [number, number] }): Layer[] => [
  hud(cam, 40, (w, h) => <Escuro w={w} h={h} />, 2200, 1300),
  H((w, h) => <Bokeh w={w} h={h} seed={7} />, 0, 0, 26, 5200, 3400),
  H((w, h) => <ChaveMacro w={w} h={h} t0={t0} reflexo={reflexo} />, 0, 0, KEY_D, (KEY_W * KEY_D) / F, (KEY_H * KEY_D) / F, extra),
  H((w, h) => <Estrela w={w} h={h} ts={[t0 + 0.1, t0 + 0.75]} />, DISCO_CHAVE[0] + 31, DISCO_CHAVE[1] - 171, KEY_D - 0.05, 80, 80, { from: t0 - 0.1, to: t0 + 1.3 }),
];
// a chave sobe do bolso direito da carteira (13,9 → 14,95) e para no centro
const CART: V2 = [205, 150];
const sobe = (t: number): Mv => {
  const e = outC(lin(t, 14.38, 14.95));
  return { dx: ((1 - e) * CART[0] * F) / KEY_D, dy: ((1 - e) * CART[1] * F) / KEY_D, s: 0.28 + 0.72 * e, rot: (1 - e) * 70, o: lin(t, 14.34, 14.5) };
};
const camB: Key[] = [
  K(T12 - 0.3, [0, 40], 1.6, 5), K(T12, [0, 50], 2.0, 4, "l"), K(13.0, [-80, 60], 3.2, 0, "io"), K(13.95, [-170, 110], 4.3, -2, "o"),
  K(14.5, [150, 60], 3.0, 1, "io"), K(14.95, [0, -40], 2.4, 0, "o"), K(15.55, [DISCO_CHAVE[0], DISCO_CHAVE[1] + 120], 3.4, 0, "l"),
  ...mergulho(15.92, T23, [DISCO_CHAVE[0], DISCO_CHAVE[1] + 60], 4.0, DISCO_CHAVE, KEY_D, REFL_H),
];
const sB: Shot = { a: T12, b: T23, fade: 0,
  focus: (t) => (t < 14.4 ? 10 : 9),
  layers: [FONT, ...macroChave(camB, 14.9, { mv: sobe, from: 14.3 }, { src: "v1-cen-torre", de: 15.55, abre: [16.05, T23 - 0.04] }),
    // Rubano debruçado sobre a carteira, grande e desfocado atrás dela (personagem agindo no macro); some quando a chave sobe
    O("v1-rubano-carteira", 120, 133, 16, 1750, { life: 0.6, mv: (t) => ({ o: 0.92 * (1 - lin(t, 14.2, 14.8)), dy: lin(t, 14.2, 14.8) * 60 }) }),
    O("v1-carteira", 0, 150, 10, 430, { mv: (t) => ({ o: 1 - 0.75 * lin(t, 14.5, 15.3), dy: lin(t, 14.4, 15.5) * 140 }) }),
    T("SIN ARMAS", -200, 130, 9.9, 56, 14.1, { ...STAMP, fontSize: 56 }, 0, 15.0),
    hud(camB, 7.5, (w, h) => <Casaco w={w} h={h} t={T12} />, 2200, 1300, { to: T12 + 0.35 })],
  cam: camB };

// =====================================================================================================================
// C · a torre (16,47 → 18,8): começa idêntica ao reflexo; «VENDIDA» bate no «vendió»; o Conde entra apresentando a
// torre como um vendedor; a fumaça do charuto do Capone sobe e enche a tela.
// =====================================================================================================================
const CT = pos(1125, 885, 8, 300);
const ctFace = rosto("conde-apresenta", CT);
const SELO: V2 = Wp(768, 400, 9.9);
const camC: Key[] = [K(T23, [0, 0], 0, 0), K(16.62, [SELO[0], SELO[1] + 10], 1.7, 0, "o"), K(17.15, [SELO[0] + 15, SELO[1] + 15], 1.9, 1, "l"),
  K(17.8, [(SELO[0] + ctFace[0]) / 2 + 30, 110], 0.5, 0, "io"), K(18.3, [(SELO[0] + ctFace[0]) / 2 + 60, 120], 0.7, -1, "l"),
  K(18.8, [ctFace[0] - 60, ctFace[1] + 90], 2.2, -2, "io"), K(19.0, [ctFace[0] - 65, ctFace[1] + 90], 2.3, -2, "l")];
const sC: Shot = { a: T23, b: T34, fade: 0, hits: [16.54],
  focus: 8.5,
  layers: [FONT, BG("v1-cen-torre"),
    STAMPL("VENDIDA", SELO[0], SELO[1], 9.9, 660, 16.54, -8),
    // o Conde entra andando pela direita quando a câmera recua (antes disso o pé dele ficaria fora do quadro)
    em("conde-apresenta", CT, { from: 17.15, mv: (t) => ({ dx: ((1 - outC(lin(t, 17.15, 17.85))) * 800 * F) / CT.d, dy: t < 17.85 ? (-Math.abs(Math.sin(t * 9)) * 10 * F) / CT.d : 0 }) }),
    hud(camC, 4.5, (w, h) => <Nuvem w={w} h={h} t0={18.55} t1={fr(563)} t2={99} t3={100} pre />, 2200, 1300, { from: 18.5 })],
  cam: camC };

// =====================================================================================================================
// D · a lenda do Capone (18,8 → 21,97), em sépia com película velha: o maço, o soco no «Capone», a fumaça cobre a troca
// para o aperto de mão, «¡GRACIAS!», e a câmera recua até a pintura inteira (= a foto presa no quadro do plano E).
// =====================================================================================================================
const ESC_CONDE: Fig = { src: "conde-apresenta", x: Wp(680, 880, 10.81)[0], yF: Wp(680, 880, 10.81)[1], d: 10.81, hw: 508, flip: true };
const ESC_CAPO: Fig = { src: "c1-capone-serio", x: Wp(880, 880, 10.81)[0], yF: Wp(880, 880, 10.81)[1], d: 10.81, hw: 520 };
const PAR: Fig = { src: "c1-capone-aperto", x: (ESC_CONDE.x + ESC_CAPO.x) / 2, yF: ESC_CONDE.yF, d: 10.81, hw: 560 };
const capFace = face("c1-capone-serio", ESC_CAPO.x, ESC_CAPO.hw, ESC_CAPO.yF);
const parCapo = pt(PAR.src, PAR.x, 0.741, 0.238, PAR.hw, PAR.yF);
const maco = pt("c1-capone-serio", ESC_CAPO.x, 0.12, 0.4, ESC_CAPO.hw, ESC_CAPO.yF);
// respiração que entra depois do corte e sai antes do fim (no fim a cena tem de ser a foto, parada)
const vivo = (a: number, b: number, k: number) => (t: number): Mv => { const v = Math.min(lin(t, a, a + 0.5), 1 - lin(t, b - 0.5, b - 0.05)); return { rot: v * 1.1 * Math.sin(t * 2.6 + k), s: 1 + v * 0.01 * Math.sin(t * 5.2 + k) }; };
const fig = (f: Fig, extra: Partial<Layer>) => Pg(f.src, f.x, f.yF, f.d, f.hw, { flip: f.flip, life: 0, ...extra });
const camD: Key[] = [K(T34 - 0.2, [40, 210], 1.4, -2), K(T34, [40, 205], 1.6, -2, "l"), K(19.4, [110, 175], 3.2, 0, "io"), K(19.66, capFace, 5.2, 0, "o", 12),
  K(20.15, [capFace[0] + 10, capFace[1] + 15], 5.0, -1, "l"), K(20.5, [60, 205], 3.4, 0, "io"), K(21.15, [parCapo[0] + 40, parCapo[1] + 30], 5.0, 1, "o"),
  K(21.45, [parCapo[0] + 45, parCapo[1] + 35], 4.9, 0, "l"), K(T45, [0, 0], 0, 0, "io")];
const sD: Shot = { a: T34, b: T45, fade: 0, hits: [19.53], tone: TOM,
  focus: 10.81,
  layers: [FONT, ...nitido(BGP("prof/cen-capone-escritorio", DS_ESC)),
    fig(ESC_CONDE, { to: 20.45, mv: vivo(T34, 99, 0.4) }), fig(ESC_CAPO, { to: 20.45, mv: vivo(T34, 99, 1.9) }),
    fig(PAR, { from: 20.45, mv: vivo(20.45, T45, 0.8) }),
    H((w, h) => <Fumaca w={w} h={h} t0={20.22} />, maco[0] + 20, maco[1] - 60, 8.6, 700, 480, { from: 20.2, to: 21.05 }),
    H((w, h) => <Balao txt="¡GRACIAS!" from={21.12} w={w} h={h} />, parCapo[0] + 150, parCapo[1] - 125, 10.5, 300, 112, { from: 21.12, to: 21.72 }),
    hud(camD, 5.7, (w, h) => <Pelicula w={w} h={h} a={T34} b={T45} />, 2200, 1300),
    hud(camD, 5.7, (w, h) => <Nuvem w={w} h={h} t0={18.55} t1={fr(563)} t2={T34} t3={19.0} pre={false} />, 2200, 1300, { to: 19.05 })],
  cam: camD };

// =====================================================================================================================
// E/F · o quadro de investigação do Serviço Secreto (21,97 → 32,16): a câmera sai da foto do Capone («?»), o nome que não
// para de trocar («?» no «verdad»), as três perguntas penduradas, a chave («?» no «llave»), Rubano olha o calendário, as
// folhas voltam 1935 → 1925 e a câmera mergulha na gravura de maio de 1925 (o café de Paris do cap. 2).
// =====================================================================================================================
const DB = 9.96;                                   // o quadro (mapa) na parede
const FOTO: V2 = Wp(700, 335, 9.95), FOTO_HP = 120 * PX;
const BOARD_C: V2 = Wp(905, 335, DB), BW = 600 * PX, BHh = 270 * PX; // camada do quadro: 600 × 270 px da pintura em torno de (905, 335)
const bpx = (px: number, py: number): V2 => [(px - 905) * PX + BW / 2, (py - 335) * PX + BHh / 2]; // ponto da pintura → px da camada
const MUG = bpx(905, 285), NOME = bpx(905, 405), CHV = bpx(1105, 335), FOTOb = bpx(700, 335);
const NOME_W = 200 * PX, NOME_H = 50 * PX;
const LETRAS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const Quadro: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), f = Math.floor(NOW * 30), certo = NOW >= 24.68;
  const fio = (a: V2, b: V2, i: number) => <path key={i} d={`M ${a[0]} ${a[1]} Q ${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + 26} ${b[0]} ${b[1]}`} stroke="#c01818" strokeWidth={4} fill="none" />;
  const mugW = 105 * PX, mugH = 125 * PX, kh = 150 * PX, kw = (kh * 307) / 913;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <svg viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", inset: 0, width: w, height: h, filter: "drop-shadow(0 3px 2px rgba(0,0,0,.45))" }}>
        {fio(MUG, FOTOb, 0)}{fio(MUG, [CHV[0], CHV[1] - kh * 0.25], 1)}{fio([MUG[0], MUG[1] + mugH / 2], NOME, 2)}
      </svg>
      {/* ficha do Conde: a foto de frente com a régua de altura */}
      <div style={{ position: "absolute", left: MUG[0] - mugW / 2, top: MUG[1] - mugH / 2, width: mugW, height: mugH, background: "#f3ecdc", boxShadow: "0 6px 14px rgba(0,0,0,.5)",
        transform: "rotate(-2deg)" }}>
        <div style={{ position: "absolute", left: mugW * 0.07, top: mugW * 0.07, width: mugW * 0.86, height: mugH * 0.8, overflow: "hidden",
          background: "repeating-linear-gradient(#9aa0a0 0 2px, #c9cdc8 2px 18px)" }}>
          <Img src={staticFile("ecos/conde-calmo.png")} maxRetries={10} style={{ position: "absolute", height: mugH * 2.2, left: "50%", top: mugH * 0.04, transform: "translateX(-50%)", filter: "grayscale(.6) contrast(1.05)" }} />
        </div>
      </div>
      {/* cartão do nome: as letras não param até o «verdad» */}
      <div style={{ position: "absolute", left: NOME[0] - NOME_W / 2, top: NOME[1] - NOME_H / 2, width: NOME_W, height: NOME_H, background: "linear-gradient(#f6eed8, #e7d9b6)",
        border: "3px solid #6d5435", borderRadius: 6, boxShadow: "0 5px 12px rgba(0,0,0,.5)", display: "flex", alignItems: "center", padding: "0 10px", boxSizing: "border-box",
        fontFamily: "'Courier New', monospace", fontWeight: 700, color: "#2a2a30", transform: "rotate(1.5deg)" }}>
        <span style={{ fontSize: NOME_H * 0.36, marginRight: 8 }}>NOMBRE:</span>
        {Array.from({ length: 7 }, (_, i) => (
          <span key={i} style={{ fontSize: NOME_H * 0.52, width: NOME_H * 0.34, textAlign: "center", color: certo ? "#c01818" : "#2a2a30" }}>
            {certo ? "?" : LETRAS[Math.floor(r01(i, Math.floor(f / 2)) * 26)]}
          </span>
        ))}
      </div>
      {/* a chavezinha presa com tachinha */}
      <Img src={staticFile("ecos/chave.png")} maxRetries={10} style={{ position: "absolute", left: CHV[0] - kw / 2, top: CHV[1] - kh / 2, width: kw, height: kh,
        transform: `rotate(${-14 + 3 * Math.sin(NOW * 1.7)}deg)`, transformOrigin: "47% 5%", filter: "drop-shadow(0 5px 6px rgba(0,0,0,.55))" }} />
      {[MUG, [CHV[0] - 2, CHV[1] - kh * 0.47] as V2, [NOME[0] - NOME_W * 0.4, NOME[1] - NOME_H * 0.4] as V2].map((p, i) => (
        <div key={i} style={{ position: "absolute", left: p[0] - 7, top: (i === 0 ? p[1] - mugH / 2 : p[1]) - 7, width: 14, height: 14, borderRadius: "50%",
          background: "radial-gradient(circle at 35% 35%, #ff6a5a, #b01010)", boxShadow: "0 2px 3px rgba(0,0,0,.5)" }} />
      ))}
    </div>
  );
};
// o calendário de parede: maio, ano por ano, de 1935 a 1925; cada folha tem uma gravura (a história ao contrário)
const ANOS = [1935, 1934, 1933, 1932, 1931, 1930, 1929, 1928, 1927, 1926, 1925];
const GRAV = ["cen-rua-ny-1935", "cen-metro-armarios", "cen-oficina-falsificacao", "cen-banco-caixa", "cen-chicago-rua", "cen-capone-escritorio",
  "cen-texas-xerife", "cen-navio-salao", "cen-oceano", "cen-estacao-noite", "cen-cafe-paris"];
const RASGA = [30.42, 30.6, 30.76, 30.89, 31.0, 31.09, 31.16, 31.22, 31.27, 31.31];  // folha k (ano ANOS[k]) sai em RASGA[k]
// cabeçalho «MAYO 1935» em cima, gravura no meio, os dias embaixo (no mergulho, só os pontinhos dos dias cruzam a faixa da legenda)
const CAL_W = 150 * PX, CAL_H = 205 * PX, CAL_M = 12 * PX, CAL_HDR = 0.2 * CAL_H, PIC_W = CAL_W - 2 * CAL_M, PIC_H = PIC_W / 1.5, PIC_TOP = CAL_M + CAL_HDR;
const Folha: React.FC<{ k: number }> = ({ k }) => (
  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(#fbf6ea, #efe5cf)", borderRadius: 3, boxShadow: "0 3px 8px rgba(0,0,0,.35)", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: CAL_M * 0.9, height: CAL_HDR, display: "flex", alignItems: "center", justifyContent: "center", gap: CAL_W * 0.05,
      fontFamily: "Baloo", lineHeight: 1, whiteSpace: "nowrap" }}>
      <span style={{ fontSize: CAL_H * 0.085, letterSpacing: 2, color: "#8e1d16" }}>MAYO</span>
      <span style={{ fontSize: CAL_H * 0.13, color: "#2b211a" }}>{ANOS[k]}</span>
    </div>
    <Img src={staticFile(`ecos/${GRAV[k]}.jpg`)} maxRetries={10} style={{ position: "absolute", left: CAL_M, top: PIC_TOP, width: PIC_W, height: PIC_H }} />
    <div style={{ position: "absolute", left: CAL_M, right: CAL_M, bottom: CAL_M * 0.8, height: CAL_H - PIC_TOP - PIC_H - CAL_M * 1.8,
      backgroundImage: "radial-gradient(circle, rgba(60,40,30,.55) 1.6px, rgba(0,0,0,0) 2.2px)", backgroundSize: `${PIC_W / 7}px ${CAL_H * 0.035}px` }} />
  </div>
);
const Calendario: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  const n = RASGA.filter((r) => NOW >= r).length;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: w / 2 - 6, top: -CAL_M * 1.6, width: 12, height: 12, borderRadius: "50%", background: "#3a2a1c" }} />
      <div style={{ position: "absolute", left: w * 0.08, right: w * 0.08, top: -CAL_M * 0.6, height: CAL_M * 1.2, background: "#6b2e1e", borderRadius: 4 }} />
      {n < ANOS.length - 1 ? <div style={{ position: "absolute", inset: 0, transform: "translate(3px, 4px)" }}><Folha k={Math.min(n + 1, ANOS.length - 1)} /></div> : null}
      <div style={{ position: "absolute", inset: 0 }}><Folha k={n} /></div>
      {RASGA.map((r, k) => {
        const p = (NOW - r) / 0.34;
        if (p < 0 || p > 1) return null;
        const e = outC(p), lado = k % 2 ? 1 : -1;
        return <div key={k} style={{ position: "absolute", inset: 0, opacity: 1 - p * p, transformOrigin: "50% 0%",
          transform: `translate(${lado * w * (1.1 + 0.5 * r01(k, 4)) * e}px, ${-h * (0.9 + 0.4 * r01(k, 6)) * e}px) rotate(${lado * (35 + 40 * r01(k, 5)) * e}deg) scale(${1 + 0.3 * e})` }}><Folha k={k} /></div>;
      })}
    </div>
  );
};
const CAL: V2 = Wp(470, 175, 9.95), CAL_PIC: V2 = [CAL[0], CAL[1] + ((PIC_TOP + PIC_H / 2 - CAL_H / 2) * 9.95) / F];
const RU2 = pos(600, 760, 9.6, 340), CO2 = pos(1190, 775, 9.6, 345);
const ru2Face = rosto("v1-rubano-pensa", RU2), co2Face = rosto("conde-algemado", CO2);
const W2 = (p: V2): V2 => [BOARD_C[0] + ((p[0] - BW / 2) * DB) / F, BOARD_C[1] + ((p[1] - BHh / 2) * DB) / F]; // px da camada → mundo
const nomeW = W2(NOME), chaveW = W2(CHV), mugW = W2(MUG);
// a câmera sai da foto: o mergulho ao contrário (começa com a foto enchendo a tela, como o plano D termina)
const volta = (ks: Key[], t0: number, t1: number): Key[] => ks.map((k) => [t0 + t1 - k[0], k[1], k[2], k[3], k[4], "l"] as Key).reverse();
const camE: Key[] = [
  ...volta(mergulho(T45, 22.65, [FOTO[0] + 60, FOTO[1] + 40], 3.6, FOTO, 9.95, FOTO_HP), T45, 22.65),
  K(23.35, [nomeW[0] + 40, nomeW[1] - 10], 4.6, 0, "io"), K(24.55, [nomeW[0] + 60, nomeW[1] - 15], 5.0, 1, "l"),
  K(24.78, [nomeW[0] + 20, nomeW[1] - 5], 6.0, 0, "o"), K(25.3, [nomeW[0] + 30, nomeW[1]], 5.7, -1, "l"),
  K(26.1, [200, -70], 1.1, 0, "io"), K(27.0, [240, -60], 1.4, 1, "l"),
  K(27.9, [chaveW[0] - 30, chaveW[1] + 20], 4.2, 0, "io"), K(28.5, [chaveW[0] - 20, chaveW[1] + 15], 4.6, 0, "l"),
  K(28.66, [chaveW[0], chaveW[1] + 10], 6.0, 0, "o"), K(29.15, [chaveW[0] + 5, chaveW[1] + 10], 5.8, 1, "l"),
  K(30.05, [(CAL[0] + ru2Face[0]) / 2 + 40, (CAL[1] + ru2Face[1]) / 2 + 40], 2.3, -1.5, "io"), K(30.7, [CAL_PIC[0] + 30, CAL_PIC[1] + 60], 3.5, 0, "io"),
  K(31.2, [CAL_PIC[0] + 20, CAL_PIC[1] + 40], 4.0, 0, "l"),
  ...mergulho(31.2, ULT, [CAL_PIC[0] + 20, CAL_PIC[1] + 40], 4.0, CAL_PIC, 9.95, PIC_H).slice(1), K(FIM + 0.1, CAL_PIC, 9.95 * (1 - PIC_H / 1400), 0, "l"),
];
const quadroLayers: Layer[] = [FONT, BG("cen-servico-secreto"),
  H((w, h) => <Quadro w={w} h={h} />, BOARD_C[0], BOARD_C[1], DB, (BW * DB) / F, (BHh * DB) / F),
  portalL((w, h) => <Retrato bg="cen-capone-escritorio" figs={[PAR]} w={w} h={h} moldura="foto" sepia={[1e6, 1e6 + 1]} />, FOTO[0], FOTO[1], 9.95, FOTO_HP),
  H((w, h) => <Interroga w={w} h={h} from={22.35} />, FOTO[0] + 125, FOTO[1] - 95, 9.94, 80, 80, { from: 22.35 }),
  H((w, h) => <Interroga w={w} h={h} from={24.68} />, nomeW[0] + 165, nomeW[1] - 5, 9.94, 80, 80, { from: 24.68 }),
  H((w, h) => <Interroga w={w} h={h} from={25.75} bate={[28.53]} />, chaveW[0] + 70, chaveW[1] - 85, 9.94, 80, 80, { from: 25.75 }),
  H((w, h) => <Calendario w={w} h={h} />, CAL[0], CAL[1], 9.95, (CAL_W * 9.95) / F, (CAL_H * 9.95) / F),
  em("v1-rubano-pensa", RU2, { to: 27.25 }), em("v1-rubano-aponta", RU2, { from: 27.25, to: 29.55 }), em("v1-rubano-pensa", RU2, { from: 29.55, flip: true }),
  em("conde-algemado", CO2),
  H((w, h) => <Estrela w={w} h={h} ts={[28.62]} />, chaveW[0] - 15, chaveW[1] - 30, 9.93, 70, 70, { from: 28.4, to: 29.2 }),
];
// três planos com a mesma cena e a mesma câmera: só a atmosfera muda (no corte casado com a foto e no mergulho final ela
// não pode existir: poeira perto da lente e raios por cima mudariam o quadro que tem de ser idêntico)
const sE: Shot = { a: T45, b: 22.7, fade: 0, focus: 9.8, layers: quadroLayers, cam: camE };
const sE2: Shot = { a: 22.7, b: T56, fade: 0.4, hits: [24.68, 28.53], atmos: { poeira: 18, seed: 13, raios: { x: 0.12, ang: -28, forca: 0.35 } },
  focus: 9.8, layers: quadroLayers, cam: camE };
const sF: Shot = { a: T56, b: FIM, fade: 0.4, focus: 9.8, layers: quadroLayers, cam: camE };

export const SHOTS: Shot[] = [sA, sB, sC, sD, sE, sE2, sF];
