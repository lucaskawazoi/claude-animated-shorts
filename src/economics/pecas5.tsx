// Peças do capítulo 5 do episódio da lavanderia (pista 4, «o que você é dono lá dentro»): o corte do chão da sala dos fundos
// (laje, terra, os canos da loja que viram ouro, a ligação da cidade e o esgoto), o recibo da ligação que sai da caixa da
// cidade, o papel de San José, a etiqueta da lavadora usada, a sombra do senhorio, a placa «PAID» e o relógio do contrato.
// Tudo desenhado por código no tamanho da camada (w × h) e animado pelo relógio do filme (useNow). Coordenadas em px da
// PINTURA (1536 × 1024) convertidas para a camada por (p − origem)·PX. Sem drop-shadow (lição da amostra) e sem <text> em SVG.
import React from "react";
import { Img } from "remotion";
import { clamp, outC } from "./kit";
import { useNow, lin, PX } from "./camadas";
import { src, r01, VERMELHO, CREME, OURO, PETROLEO, PETROLEO_E } from "./pecas";

const BAL = "Baloo", MONO = "'Courier New', Courier, monospace";
const bate = (NOW: number, t0: number, k = 1.3, dur = 0.12) => 1 + k * (1 - outC((NOW - t0) / dur));

// ---------- geometria do corte (px da pintura) ----------
export const CORTE = {
  X0: -220, Y0: 760, X1: 1760, Y1: 1460,
  LAJE: 812, LAJE_B: 850, BRITA_B: 862,                  // piso onde pisam (fatia p3), laje e brita
  COL_Y: 886, COL_D: 24, COL_X0: 420, COL_X1: 1020,      // coletor da loja (horizontal)
  RIS: [470, 640, 800], RIS_D: 18,                       // ralos que descem da laje ao coletor
  DESCE_X: 1020,                                         // descida do coletor até a caixa da cidade
  CX0: 990, CX1: 1280, CY0: 1090, CY1: 1180,             // caixa da cidade
  FENDA: [1075, 1265] as [number, number],               // fenda do recibo, em cima da caixa
  SAI_X: 1140, MAIN_Y0: 1220, MAIN_Y1: 1320,             // saída para o esgoto da cidade e o esgoto
  VALV: [1140, 1200] as [number, number],
};
export type TempoCorte = {
  meia: number; meiaFim: number; dinheiro: number; abre: number; ouro: number; parafusa: number; enche: number;
  cano?: number; canoX?: number;
};

// caminho (polilinha) → ponto na fração u do comprimento, com o ângulo do trecho
const naLinha = (pts: [number, number][], u: number): [number, number, number] => {
  const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  let L = seg.reduce((a, b) => a + b, 0) * clamp(u);
  for (let i = 0; i < seg.length; i++) {
    if (L <= seg[i] || i === seg.length - 1) {
      const k = seg[i] ? Math.min(1, L / seg[i]) : 0, [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
      return [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k, Math.atan2(y1 - y0, x1 - x0)];
    }
    L -= seg[i];
  }
  return [pts[pts.length - 1][0], pts[pts.length - 1][1], 0];
};

// cano desenhado como faixa com brilho (horizontal ou vertical), com o «miolo» escuro do corte; ouro = 0…1
const COBRE = (dir: string) => `linear-gradient(${dir}, #6b3415 0%, #c8743a 22%, #f3b27a 40%, #b35e28 62%, #5a2a10 100%)`;
const OURO_G = (dir: string) => `linear-gradient(${dir}, #7a5208 0%, #e8b53e 22%, #fff3b8 40%, #d9a21f 62%, #6a4706 100%)`;
const Cano: React.FC<{ x0: number; y0: number; x1: number; y1: number; d: number; X: (v: number) => number; Y: (v: number) => number; ouro?: number; cresce?: number }> =
  ({ x0, y0, x1, y1, d, X, Y, ouro = 0, cresce = 1 }) => {
    const hor = Math.abs(y1 - y0) < Math.abs(x1 - x0);
    const L = (hor ? Math.abs(x1 - x0) : Math.abs(y1 - y0)) * clamp(cresce);
    if (L <= 0.5) return null;
    const D = d * PX, LL = L * PX;
    const box: React.CSSProperties = hor
      ? { left: x1 >= x0 ? X(x0) : X(x0) - LL, top: Y(y0) - D / 2, width: LL, height: D }
      : { left: X(x0) - D / 2, top: y1 >= y0 ? Y(y0) : Y(y0) - LL, width: D, height: LL };
    const dir = hor ? "180deg" : "90deg";
    return (
      <div style={{ position: "absolute", ...box, borderRadius: D * 0.25 }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: D * 0.25, background: COBRE(dir) }} />
        {ouro > 0 ? <div style={{ position: "absolute", inset: 0, borderRadius: D * 0.25, background: OURO_G(dir), opacity: ouro }} /> : null}
        {/* miolo cortado: o que passa por dentro aparece por cima */}
        <div style={{ position: "absolute", ...(hor ? { left: 0, right: 0, top: D * 0.36, height: D * 0.28 } : { top: 0, bottom: 0, left: D * 0.36, width: D * 0.28 }),
          background: "rgba(40,18,6,.32)" }} />
      </div>
    );
  };
const Brilho: React.FC<{ x: number; y: number; r: number; o: number }> = ({ x, y, r, o }) => (
  <div style={{ position: "absolute", left: x - r, top: y - r, width: 2 * r, height: 2 * r, opacity: o,
    background: "radial-gradient(circle, #fffbe0 0, rgba(255,236,150,.9) 12%, rgba(255,220,120,0) 60%)" }}>
    <div style={{ position: "absolute", left: r - r * 0.06, top: 0, width: r * 0.12, height: 2 * r, background: "linear-gradient(rgba(255,250,220,0), #fffbe8, rgba(255,250,220,0))" }} />
    <div style={{ position: "absolute", top: r - r * 0.06, left: 0, height: r * 0.12, width: 2 * r, background: "linear-gradient(90deg, rgba(255,250,220,0), #fffbe8, rgba(255,250,220,0))" }} />
  </div>
);
// a meia (só HTML: cano listrado + pé arredondado), centrada em (0, 0)
const Meia: React.FC<{ s: number; rot: number }> = ({ s, rot }) => (
  <div style={{ position: "absolute", left: -s * 0.35, top: -s * 0.5, width: s * 0.7, height: s, transform: `rotate(${rot}deg)` }}>
    <div style={{ position: "absolute", left: s * 0.12, top: 0, width: s * 0.36, height: s * 0.7, background: "#fbf7ee", borderRadius: `${s * 0.05}px ${s * 0.05}px 0 0`,
      boxShadow: `inset 0 ${s * 0.08}px 0 #c8323a, inset 0 ${s * 0.16}px 0 #fbf7ee, inset 0 ${s * 0.22}px 0 #1f6f6a` }} />
    <div style={{ position: "absolute", left: s * 0.12, top: s * 0.56, width: s * 0.58, height: s * 0.3, background: "#fbf7ee", borderRadius: `0 ${s * 0.2}px ${s * 0.2}px ${s * 0.12}px` }} />
    <div style={{ position: "absolute", left: s * 0.5, top: s * 0.6, width: s * 0.2, height: s * 0.24, background: "#c8323a", borderRadius: `0 ${s * 0.14}px ${s * 0.14}px 0` }} />
  </div>
);

// ---------- o corte do chão ----------
export const Corte: React.FC<{ w: number; h: number; T: TempoCorte }> = ({ w, h, T }) => {
  const NOW = useNow(), C = CORTE;
  const X = (px: number) => (px - C.X0) * PX, Y = (py: number) => (py - C.Y0) * PX, S = (v: number) => v * PX;
  const ouro = outC(lin(NOW, T.ouro, T.ouro + 0.25));
  const flashOuro = NOW >= T.ouro ? Math.exp(-(NOW - T.ouro) / 0.25) : 0;
  const aberto = NOW >= T.abre;
  // caminhos: de cada ralo, pelo coletor, desce até a caixa
  const caminho = (rx: number): [number, number][] => [[rx, C.LAJE - 4], [rx, C.COL_Y], [C.DESCE_X, C.COL_Y], [C.DESCE_X, C.CY0 + 10]];
  // a meia: desce pelo ralo da direita, corre até a caixa e espera; com a ligação paga, sai no esgoto e vai embora
  let meia: [number, number, number] | null = null;
  if (NOW >= T.meia && NOW < T.abre + 1.3) {
    if (NOW < T.meiaFim) meia = naLinha(caminho(C.RIS[2]), lin(NOW, T.meia, T.meiaFim));
    else if (NOW >= T.abre + 0.05) meia = naLinha([[C.SAI_X, C.CY1 - 10], [C.SAI_X, (C.MAIN_Y0 + C.MAIN_Y1) / 2], [C.X1 + 60, (C.MAIN_Y0 + C.MAIN_Y1) / 2]], lin(NOW, T.abre + 0.05, T.abre + 1.25));
  }
  // dinheiro entrando nos ralos e descendo até a caixa da cidade
  const notas = Array.from({ length: 16 }, (_, i) => {
    const t0 = T.dinheiro + i * 0.16, dur = 1.25 + 0.2 * r01(i, 3);
    if (NOW < t0 || NOW > t0 + dur) return null;
    const [x, y, a] = naLinha(caminho(C.RIS[i % 3]), (NOW - t0) / dur);
    const moeda = i % 4 === 3, s = moeda ? S(16) : S(32);
    return (
      <Img key={i} src={src(moeda ? "moeda.png" : "nota-dolar.png")} maxRetries={10} style={{ position: "absolute", left: X(x) - s / 2, top: Y(y) - s * 0.27,
        width: s, transform: `rotate(${(a * 180) / Math.PI + (moeda ? NOW * 500 : Math.sin(NOW * 9 + i) * 14)}deg)` }} />
    );
  });
  // canos novos («fill it with pipes»): crescem um depois do outro
  const novos: [number, number, number, number][] = [
    [250, 975, 1180, 975], [300, C.LAJE, 300, 1065], [250, 1065, 980, 1065], [740, C.LAJE, 740, 975],
    [900, C.COL_Y + 12, 900, 1065], [560, 975, 560, 1065],
  ];
  const cresce = (i: number) => outC(lin(NOW, T.enche + i * 0.07, T.enche + i * 0.07 + 0.3));
  const BRAC = [C.RIS[0] + 50, C.RIS[1] + 40, C.RIS[2] + 50];
  const brac = (x: number, i: number) => {
    const t0 = T.parafusa + i * 0.06, p = outC(lin(NOW, t0 - 0.05, t0 + 0.08));
    if (NOW < t0 - 0.05) return null;
    const dy = (1 - p) * -S(40), cw = S(C.COL_D + 14);
    const aco = "linear-gradient(90deg,#3a4448,#9aa6ab,#3a4448)";
    return (
      <div key={"br" + i} style={{ position: "absolute", left: X(x) - cw / 2, top: Y(C.LAJE_B) + dy, width: cw, height: Y(C.COL_Y + C.COL_D / 2 + 6) - Y(C.LAJE_B), opacity: p }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: S(6), bottom: 0, background: aco, borderRadius: S(2) }} />
        <div style={{ position: "absolute", right: 0, top: 0, width: S(6), bottom: 0, background: aco, borderRadius: S(2) }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: S(7), background: "linear-gradient(#9aa6ab,#3a4448)", borderRadius: `0 0 ${S(10)}px ${S(10)}px` }} />
        {[0, 1].map((k) => <div key={k} style={{ position: "absolute", top: -S(4), left: k ? cw - S(11) : -S(3), width: S(14), height: S(8), background: "radial-gradient(circle at 40% 35%, #e3e8ea, #59656a)", borderRadius: S(2) }} />)}
      </div>
    );
  };
  // parafuso visto da sala, cravado na laje (cabeça sextavada no piso)
  const cabeca = (x: number, i: number) => {
    const t0 = T.parafusa + i * 0.06;
    if (NOW < t0 - 0.03) return null;
    const s = bate(NOW, t0, 1.6, 0.1), r = S(12);
    return <div key={"cb" + i} style={{ position: "absolute", left: X(x) - r, top: Y(C.LAJE) - r * 0.8, width: 2 * r, height: r * 1.1, transform: `scale(${s})`,
      background: "radial-gradient(ellipse at 45% 35%, #f1f4f5, #8c979b 55%, #3f484c)", clipPath: "polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%)" }} />;
  };
  const valvAng = aberto ? -360 * outC(lin(NOW, T.abre, T.abre + 0.45)) : 6 * Math.sin(NOW * 3);
  const valvCor = aberto ? "#2fae5f" : "#c22a22";
  const cano = (x0: number, y0: number, x1: number, y1: number, d: number, extra: { ouro?: number; cresce?: number } = {}, key?: string) =>
    <Cano key={key} x0={x0} y0={y0} x1={x1} y1={y1} d={d} X={X} Y={Y} {...extra} />;
  return (
    <div style={{ width: w, height: h, position: "relative", overflow: "hidden" }}>
      {/* terra (abaixo da laje) */}
      <div style={{ position: "absolute", left: 0, right: 0, top: Y(C.LAJE_B), bottom: 0,
        background: "linear-gradient(#7a5434, #5a3a22 30%, #3e2716 75%, #2c1b0f)" }} />
      {Array.from({ length: 44 }, (_, i) => {
        const x = r01(i, 11) * w, y = Y(C.BRITA_B + 30) + r01(i, 12) * (h - Y(C.BRITA_B + 30)), r = S(6 + r01(i, 13) * 12);
        return <div key={"p" + i} style={{ position: "absolute", left: x - r, top: y - r * 0.7, width: 2 * r, height: 1.4 * r, borderRadius: "50%",
          background: "radial-gradient(circle at 35% 30%, #a08a70, #5e4b38 70%)", opacity: 0.55 }} />;
      })}
      {/* brita e laje de concreto, com o piso polido em cima */}
      <div style={{ position: "absolute", left: 0, right: 0, top: Y(C.LAJE_B), height: Y(C.BRITA_B) - Y(C.LAJE_B),
        background: "radial-gradient(circle, #9c8f7c 2.5px, rgba(0,0,0,0) 3.5px) 0 0/11px 9px, #5f5244" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: Y(C.LAJE), height: Y(C.LAJE_B) - Y(C.LAJE),
        background: "linear-gradient(#cdbb9c 0, #cdbb9c 12%, #a69d90 16%, #8d857a 70%, #6f685e)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: Y(C.LAJE) - S(2), height: S(4), background: "linear-gradient(90deg, #e9cf9f, #f6e2b8 50%, #e9cf9f)" }} />
      {/* esgoto da cidade */}
      <div style={{ position: "absolute", left: 0, right: 0, top: Y(C.MAIN_Y0), height: Y(C.MAIN_Y1) - Y(C.MAIN_Y0),
        background: "linear-gradient(#45494a, #8e9496 18%, #c3c9ca 34%, #7d8385 60%, #3d4142)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: Y(C.MAIN_Y0 + 38), height: S(24), background: "rgba(20,24,25,.55)" }} />
      {Array.from({ length: 9 }, (_, i) => <div key={"j" + i} style={{ position: "absolute", left: X(-140 + i * 230), top: Y(C.MAIN_Y0) - S(4), width: S(16), height: Y(C.MAIN_Y1) - Y(C.MAIN_Y0) + S(8),
        background: "linear-gradient(90deg,#4a4f50,#a3a9aa,#4a4f50)", borderRadius: S(3) }} />)}
      {Array.from({ length: 8 }, (_, i) => (
        <div key={"s" + i} style={{ position: "absolute", left: X(-200 + ((i * 260 + NOW * 120) % 2080)), top: Y(C.MAIN_Y0 + 44), width: S(22), height: S(12),
          background: "rgba(220,230,230,.45)", clipPath: "polygon(0 0, 60% 0, 100% 50%, 60% 100%, 0 100%, 40% 50%)" }} />
      ))}
      {/* canos novos (atrás dos da loja) */}
      {novos.map(([x0, y0, x1, y1], i) => cano(x0, y0, x1, y1, 18, { cresce: cresce(i) }, "n" + i))}
      {/* canos da loja: ralos, coletor e descida (viram ouro) */}
      {C.RIS.map((x, i) => cano(x, C.LAJE - 6, x, C.COL_Y, C.RIS_D, { ouro }, "r" + i))}
      {cano(C.COL_X0, C.COL_Y, C.COL_X1 + C.COL_D / 2, C.COL_Y, C.COL_D, { ouro })}
      {cano(C.DESCE_X, C.COL_Y - C.COL_D / 2, C.DESCE_X, C.CY0 + 4, C.COL_D, { ouro })}
      {cano(C.SAI_X, C.CY1 - 4, C.SAI_X, C.MAIN_Y0 + 6, C.COL_D + 6)}
      {T.cano !== undefined && T.canoX !== undefined ? cano(T.canoX, C.LAJE - 30, T.canoX, C.COL_Y, 16, { cresce: outC(lin(NOW, T.cano, T.cano + 0.2)), ouro }) : null}
      {/* grelhas dos ralos na laje */}
      {C.RIS.map((x, i) => <div key={"g" + i} style={{ position: "absolute", left: X(x) - S(17), top: Y(C.LAJE) - S(3), width: S(34), height: S(7), borderRadius: S(3),
        background: "repeating-linear-gradient(90deg, #2b2b2b 0, #2b2b2b 3px, #8b8f90 3px, #8b8f90 6px)" }} />)}
      {/* brilho do ouro */}
      {ouro > 0 ? (
        <>
          <div style={{ position: "absolute", left: X(C.COL_X0 - 60), top: Y(C.LAJE), width: X(C.COL_X1 + 80) - X(C.COL_X0 - 60), height: Y(C.COL_Y + 70) - Y(C.LAJE),
            background: "radial-gradient(ellipse, rgba(255,214,90,.55) 0, rgba(255,214,90,0) 68%)", mixBlendMode: "screen", opacity: Math.min(1, 0.55 * ouro + 0.45 * flashOuro) }} />
          {Array.from({ length: 9 }, (_, i) => {
            const x = i < 3 ? C.RIS[i] : C.COL_X0 + 30 + r01(i, 21) * (C.COL_X1 - C.COL_X0 - 40), y = i < 3 ? C.LAJE + 20 + r01(i, 22) * 40 : C.COL_Y - 6 + r01(i, 23) * 10;
            const o = ouro * clamp(0.5 + 0.5 * Math.sin(NOW * 5 + i * 1.9)) + flashOuro;
            return <Brilho key={"b" + i} x={X(x)} y={Y(y)} r={S(14 + 12 * r01(i, 24))} o={Math.min(1, o)} />;
          })}
        </>
      ) : null}
      {/* braçadeiras parafusadas («bolted») e as cabeças dos parafusos no piso */}
      {BRAC.map(brac)}
      {BRAC.map(cabeca)}
      {/* caixa da cidade */}
      <div style={{ position: "absolute", left: X(C.CX0), top: Y(C.CY0), width: X(C.CX1) - X(C.CX0), height: Y(C.CY1) - Y(C.CY0), borderRadius: S(8),
        background: "linear-gradient(135deg, #6e4d12, #d6a845 30%, #8a6418 55%, #e2b85a 80%, #6a490e)", border: `${S(3)}px solid #4a3208`, boxSizing: "border-box" }}>
        <div style={{ position: "absolute", left: S(18), top: S(12), right: S(70), bottom: S(12), background: `linear-gradient(${PETROLEO}, ${PETROLEO_E})`, borderRadius: S(5),
          border: `${S(2)}px solid ${OURO}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: BAL, lineHeight: 1 }}>
          <div style={{ fontSize: S(26), color: CREME, letterSpacing: S(2) }}>CITY SEWER</div>
          <div style={{ fontSize: S(14), color: OURO, letterSpacing: S(2), marginTop: S(3) }}>HOOKUP</div>
        </div>
        <div style={{ position: "absolute", right: S(22), top: S(22), width: S(26), height: S(46), borderRadius: S(5), background: "#2a2a2a" }}>
          <div style={{ position: "absolute", left: S(10), top: S(6), width: S(6), height: S(34), background: "#050505", borderRadius: S(3) }} />
        </div>
        {[[0.03, 0.1], [0.97, 0.1], [0.03, 0.9], [0.97, 0.9]].map(([fx, fy], i) => <div key={i} style={{ position: "absolute", left: `${fx * 100}%`, top: `${fy * 100}%`,
          width: S(7), height: S(7), marginLeft: -S(3.5), marginTop: -S(3.5), borderRadius: "50%", background: "radial-gradient(circle at 35% 35%, #fff2c0, #7a5a14)" }} />)}
      </div>
      {/* fenda do recibo */}
      <div style={{ position: "absolute", left: X(C.FENDA[0]), top: Y(C.CY0) - S(3), width: X(C.FENDA[1]) - X(C.FENDA[0]), height: S(6), background: "#141414", borderRadius: S(3) }} />
      {/* registro da saída: vermelho fechado → verde aberto */}
      <div style={{ position: "absolute", left: X(C.VALV[0]) - S(26), top: Y(C.VALV[1]) - S(26), width: S(52), height: S(52), transform: `rotate(${valvAng}deg)` }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: `${S(7)}px solid ${valvCor}`, boxSizing: "border-box" }} />
        <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: S(6), marginLeft: -S(3), background: valvCor }} />
        <div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: S(6), marginTop: -S(3), background: valvCor }} />
        <div style={{ position: "absolute", left: "50%", top: "50%", width: S(12), height: S(12), margin: -S(6), borderRadius: "50%", background: "#222" }} />
      </div>
      {/* o que passa por dentro */}
      {notas}
      {meia ? <div style={{ position: "absolute", left: X(meia[0]), top: Y(meia[1]) }}><Meia s={S(40)} rot={NOW * 220} /></div> : null}
    </div>
  );
};

// ---------- o recibo da ligação: sobe da fenda da caixa (o corte na borda de baixo é a boca da fenda) ----------
// Layout em px da PINTURA a partir do topo do papel; a camada tem a largura do papel e a altura L (px da pintura) × PX.
export const Recibo: React.FC<{ w: number; h: number; sobe: [number, number]; total: number; foto: number; desce: number; L: number }> =
  ({ w, h, sobe, total, foto, desce, L }) => {
    const NOW = useNow();
    const u = outC(lin(NOW, sobe[0], sobe[1])) * (1 - outC(lin(NOW, desce, desce + 0.45)));
    if (u <= 0.001) return null;
    const t = (v: number) => v * PX, dy = (1 - u) * t(L);
    const linha = (top: number) => <div style={{ position: "absolute", left: t(10), right: t(10), top: t(top), borderTop: `${t(1.6)}px dashed #8a8170` }} />;
    const sTot = NOW >= total ? bate(NOW, total, 0.9, 0.14) : 0;
    const sFoto = NOW >= foto ? bate(NOW, foto, 0.8, 0.12) : 0;
    const lav = Array.from({ length: 40 }, (_, i) => {
      const on = NOW >= sobe[0] + 0.9 + i * 0.012;
      return <div key={i} style={{ position: "absolute", left: t(14 + (i % 20) * 8.1), top: t(88 + Math.floor(i / 20) * 9), width: t(6.5), height: t(7.5), borderRadius: t(1.2),
        background: on ? "#b9c2c5" : "transparent", border: `${t(0.8)}px solid ${on ? "#4d5a5e" : "transparent"}`, boxSizing: "border-box" }}>
        <div style={{ position: "absolute", left: t(1), top: t(2.2), width: t(3.4), height: t(3.4), borderRadius: "50%", background: on ? "#3d6f86" : "transparent" }} /></div>;
    });
    const dentes = Array.from({ length: 21 }, (_, i) => `${(i / 20) * 100}% ${i % 2 ? t(5) : 0}px`).join(", ");
    return (
      <div style={{ width: w, height: h, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: dy, width: w, height: t(L),
          background: "linear-gradient(90deg, #efe8d6, #fbf8ef 20%, #fdfbf4 80%, #ece4cf)", fontFamily: MONO, fontWeight: 700, color: "#22303a",
          clipPath: `polygon(${dentes}, 100% 100%, 0 100%)` }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: t(10), textAlign: "center", fontSize: t(18), letterSpacing: t(1), color: "#0d3f3c" }}>SEWER HOOKUP</div>
          <div style={{ position: "absolute", left: 0, right: 0, top: t(33), textAlign: "center", fontSize: t(11.5) }}>new laundromat</div>
          <div style={{ position: "absolute", left: 0, right: 0, top: t(47), textAlign: "center", fontSize: t(12.5) }}>Roseville, California</div>
          {linha(66)}
          <div style={{ position: "absolute", left: t(14), top: t(71), fontSize: t(13) }}>40 washers</div>
          {lav}
          <div style={{ position: "absolute", left: t(14), top: t(110), fontSize: t(12) }}>× ⅔ sewer unit each</div>
          {linha(130)}
          <div style={{ position: "absolute", left: t(14), top: t(136), fontSize: t(12) }}>TOTAL, about</div>
          {sTot > 0 ? <div style={{ position: "absolute", left: 0, right: 0, top: t(150), textAlign: "center", fontSize: t(34), color: "#0d3f3c", letterSpacing: t(0.5),
            transform: `scale(${sTot})` }}>$280,000</div> : null}
          {sFoto > 0 ? (
            <div style={{ position: "absolute", left: t(10), top: t(196), width: t(170), height: t(58), transform: `scale(${sFoto}) rotate(-3deg)` }}>
              <div style={{ position: "absolute", left: 0, top: 0, width: t(78), height: t(54), background: "#fbf8ef", border: `${t(3)}px solid #fbf8ef`, boxSizing: "border-box",
                boxShadow: "0 3px 6px rgba(0,0,0,.35)", overflow: "hidden" }}>
                <Img src={src("cen-lav-fachada.jpg")} maxRetries={10} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <div style={{ position: "absolute", left: t(30), top: -t(4), width: t(18), height: t(5), background: "#b9bec0", borderRadius: t(1) }} />
              <div style={{ position: "absolute", left: t(84), top: t(2), width: t(90), fontFamily: "Caveat, Baloo", fontWeight: 700, fontSize: t(19), lineHeight: 0.95, color: VERMELHO }}>
                = a whole laundromat</div>
            </div>
          ) : null}
          {linha(262)}
          <div style={{ position: "absolute", left: t(12), right: t(10), top: t(268), fontSize: t(10.6), lineHeight: 1.18, fontWeight: 700, color: "#3a4650" }}>
            City fee schedules: Jasper, GA ($550 per machine); Roseville, CA (⅔ sewer unit per washer)</div>
        </div>
      </div>
    );
  };

// ---------- o papel de San José (prova real, tipografado, sem brasão) ----------
export const PapelSJ: React.FC<{ w: number; h: number; from: number; ate: number }> = ({ w, h, from, ate }) => {
  const NOW = useNow(), p = outC(lin(NOW, from, from + 0.2)), o = 1 - lin(NOW, ate, ate + 0.3);
  if (NOW < from || o <= 0) return null;
  const fs = h * 0.075;
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: o, transform: `scale(${0.6 + 0.4 * p}) rotate(${1.5 - 1.5 * p}deg)` }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(#fdfaf1, #f1e9d4)", boxShadow: "0 10px 20px rgba(0,0,0,.5)" }} />
      <div style={{ position: "absolute", left: w * 0.06, right: w * 0.06, top: h * 0.07, fontFamily: MONO, fontWeight: 700, fontSize: fs * 1.05, color: "#0d3f3c",
        borderBottom: `${h * 0.008}px solid #0d3f3c`, paddingBottom: h * 0.02, lineHeight: 1.1 }}>SAN JOSÉ, CA · SEWER FEES</div>
      <div style={{ position: "absolute", left: w * 0.06, right: w * 0.06, top: h * 0.25, fontFamily: "Georgia, 'Times New Roman', serif", fontSize: fs * 1.12,
        color: "#1f2a33", lineHeight: 1.25 }}>“If a previous tenant has paid sewage fees for the space, then a new tenant pays the difference.”</div>
      <div style={{ position: "absolute", left: w * 0.06, right: w * 0.06, top: h * 0.8, fontFamily: MONO, fontWeight: 700, fontSize: fs * 0.72, color: "#55606a", lineHeight: 1.2 }}>
        Source: City of San José, Public Works, “Sewer Fees”</div>
      <div style={{ position: "absolute", left: w * 0.47, top: -h * 0.03, width: h * 0.07, height: h * 0.07, borderRadius: "50%",
        background: "radial-gradient(circle at 35% 35%, #ffe08a, #b8860b)", boxShadow: "0 3px 5px rgba(0,0,0,.5)" }} />
    </div>
  );
};

// ---------- etiqueta pendurada na lavadora usada: «USED» e, no «cheap», o marcador escreve ----------
export const TagUsado: React.FC<{ w: number; h: number; from: number; barato: number }> = ({ w, h, from, barato }) => {
  const NOW = useNow(), p = outC(lin(NOW, from, from + 0.2)), q = clamp((NOW - barato) / 0.25);
  if (NOW < from) return null;
  const sw = Math.sin((NOW - from) * 3.2) * 6 * Math.exp(-(NOW - from) * 0.8) + (NOW >= barato ? 9 * Math.exp(-(NOW - barato) * 3) * Math.sin((NOW - barato) * 20) : 0);
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `rotate(${sw}deg)`, transformOrigin: "50% 0", opacity: p }}>
      <div style={{ position: "absolute", left: w * 0.49, top: 0, width: w * 0.02, height: h * 0.22, background: "#6b5a44" }} />
      <div style={{ position: "absolute", left: w * 0.08, top: h * 0.2, width: w * 0.84, height: h * 0.78, background: "linear-gradient(#f7efd8, #e8dcbc)", borderRadius: h * 0.06,
        border: `${h * 0.02}px solid #b9a77f`, boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", lineHeight: 1 }}>
        <div style={{ position: "absolute", left: w * 0.38, top: h * 0.04, width: w * 0.08, height: w * 0.08, borderRadius: "50%", background: "#6b5a44" }} />
        <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: h * 0.2, color: "#2b3640", letterSpacing: 2 }}>USED</div>
        {q > 0 ? <div style={{ fontFamily: "Caveat, Baloo", fontWeight: 700, fontSize: h * 0.3, color: VERMELHO, marginTop: h * 0.02, clipPath: `inset(0 ${(1 - q) * 100}% 0 0)` }}>cheap ↓</div> : null}
      </div>
    </div>
  );
};

// ---------- «CLUE 4» (o mesmo vermelho do «CLUE 1» da amostra) ----------
export const Pista: React.FC<{ w: number; h: number; from: number; ate: number; n: number }> = ({ w, h, from, ate, n }) => {
  const NOW = useNow(), o = 1 - lin(NOW, ate, ate + 0.25);
  if (NOW < from || o <= 0) return null;
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", opacity: o }}>
      <div style={{ fontFamily: BAL, fontSize: h * 0.62, color: "#fff", background: VERMELHO, borderRadius: h * 0.14, padding: `${h * 0.06}px ${h * 0.22}px 0`, lineHeight: 1.05,
        border: `${h * 0.05}px solid #fff3e6`, transform: `rotate(-5deg) scale(${bate(NOW, from, 0.9, 0.13)})`, whiteSpace: "nowrap", letterSpacing: h * 0.03 }}>CLUE {n}</div>
    </div>
  );
};

// ---------- a sombra do senhorio na parede (silhueta de terno, chapéu e chaveiro) ----------
export const SombraSenhorio: React.FC<{ w: number; h: number; de: number; ate: number }> = ({ w, h, de, ate }) => {
  const NOW = useNow(), o = Math.min(lin(NOW, de, de + 0.25), 1 - lin(NOW, ate, ate + 0.4));
  if (o <= 0) return null;
  const dx = (1 - outC(lin(NOW, de, de + 0.5))) * -w * 0.35, cor = "rgba(3,12,12,.78)";
  const ab = (l: number, t: number, ww: number, hh: number, st: React.CSSProperties = {}): React.CSSProperties =>
    ({ position: "absolute", left: w * l, top: h * t, width: w * ww, height: h * hh, background: cor, ...st });
  const giro = Math.sin(NOW * 9) * 30;
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: o, transform: `translateX(${dx}px)`, filter: `blur(${w * 0.012}px)` }}>
      <div style={ab(0.3, 0.0, 0.4, 0.05, { borderRadius: "40% 40% 10% 10%" })} />
      <div style={ab(0.2, 0.045, 0.6, 0.025, { borderRadius: 8 })} />
      <div style={ab(0.34, 0.055, 0.32, 0.14, { borderRadius: "45%" })} />
      <div style={ab(0.42, 0.17, 0.16, 0.05)} />
      <div style={ab(0.12, 0.2, 0.76, 0.5, { borderRadius: "38% 38% 12% 12% / 22% 22% 8% 8%" })} />
      <div style={ab(0.24, 0.66, 0.22, 0.34, { borderRadius: "0 0 10% 10%" })} />
      <div style={ab(0.54, 0.66, 0.22, 0.34, { borderRadius: "0 0 10% 10%" })} />
      {/* braço erguido girando o chaveiro */}
      <div style={ab(0.78, 0.14, 0.13, 0.32, { borderRadius: 30, transform: "rotate(18deg)", transformOrigin: "50% 100%" })} />
      <div style={{ position: "absolute", left: w * 0.86, top: h * 0.1, width: w * 0.22, height: w * 0.22, transform: `rotate(${giro}deg)`, transformOrigin: "20% 20%" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: w * 0.1, height: w * 0.1, borderRadius: "50%", border: `${w * 0.02}px solid ${cor}` }} />
        <div style={{ position: "absolute", left: w * 0.06, top: w * 0.07, width: w * 0.035, height: w * 0.14, background: cor, transform: "rotate(-25deg)" }} />
        <div style={{ position: "absolute", left: w * 0.1, top: w * 0.05, width: w * 0.035, height: w * 0.13, background: cor, transform: "rotate(15deg)" }} />
      </div>
    </div>
  );
};

// ---------- placa «SEWER FEE · PAID ✓» na parede (rebites no «stays») ----------
export const PlacaPaga: React.FC<{ w: number; h: number; from: number; rebite: number }> = ({ w, h, from, rebite }) => {
  const NOW = useNow();
  if (NOW < from) return null;
  const s = bate(NOW, from, 0.9, 0.13);
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${s}) rotate(-2deg)` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: h * 0.1, background: "linear-gradient(135deg, #7a5a14, #e7c15e 35%, #a77d22 60%, #f0cf74 85%, #6e4f10)",
        border: `${h * 0.04}px solid #4a3208`, boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", lineHeight: 1, fontFamily: BAL }}>
        <div style={{ fontSize: h * 0.2, color: "#3a2606", letterSpacing: 2 }}>SEWER FEE</div>
        <div style={{ fontSize: h * 0.36, color: "#0f5b33", letterSpacing: 2, marginTop: h * 0.03 }}>PAID ✓</div>
      </div>
      {[[0.06, 0.12], [0.94, 0.12], [0.06, 0.88], [0.94, 0.88]].map(([fx, fy], i) => {
        const t0 = rebite + i * 0.07;
        return NOW >= t0 ? <div key={i} style={{ position: "absolute", left: w * fx - h * 0.06, top: h * fy - h * 0.06, width: h * 0.12, height: h * 0.12, borderRadius: "50%",
          background: "radial-gradient(circle at 35% 35%, #f4f6f7, #59656a)", transform: `scale(${bate(NOW, t0, 1.2, 0.1)})` }} /> : null;
      })}
    </div>
  );
};

// ---------- canos da parede que acendem no «walls» (traços por cima dos canos pintados), em px da pintura a partir de (X0, Y0) ----------
export const CanosParede: React.FC<{ w: number; h: number; segs: [number, number, number, number][]; X0: number; Y0: number; de: number; ate: number }> =
  ({ w, h, segs, X0, Y0, de, ate }) => {
    const NOW = useNow(), o = Math.min(lin(NOW, de, de + 0.2), 1 - lin(NOW, ate, ate + 0.4)) * (0.75 + 0.25 * Math.sin(NOW * 8));
    if (o <= 0) return null;
    return (
      <div style={{ width: w, height: h, position: "relative", opacity: o, mixBlendMode: "screen" }}>
        {segs.map(([x0, y0, x1, y1], i) => {
          const hor = Math.abs(x1 - x0) > Math.abs(y1 - y0), d = 10;
          const L = (hor ? Math.abs(x1 - x0) : Math.abs(y1 - y0)) * outC(lin(NOW, de + i * 0.05, de + i * 0.05 + 0.3));
          const st: React.CSSProperties = hor ? { left: (Math.min(x0, x1) - X0) * PX, top: (y0 - Y0) * PX - d, width: L * PX, height: 2 * d }
            : { left: (x0 - X0) * PX - d, top: (Math.min(y0, y1) - Y0) * PX, width: 2 * d, height: L * PX };
          return <div key={i} style={{ position: "absolute", ...st, borderRadius: d,
            background: `linear-gradient(${hor ? "180deg" : "90deg"}, rgba(255,170,60,0), rgba(255,205,105,.95) 50%, rgba(255,170,60,0))` }} />;
        })}
      </div>
    );
  };

// ---------- o relógio do contrato: o vermelho (tempo que resta) corre até zero ----------
export const Relogio: React.FC<{ w: number; h: number; from: number; zero: number; treme: number }> = ({ w, h, from, zero, treme }) => {
  const NOW = useNow();
  if (NOW < from) return null;
  const s = bate(NOW, from, 1.0, 0.14), resta = 0.92 * (1 - lin(NOW, from + 0.05, zero));
  const tr = NOW >= treme ? Math.sin((NOW - treme) * 70) * 5 * Math.exp(-(NOW - treme) * 4) : 0;
  const r = w / 2, face = r * 0.84, ang = 360 * resta;
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `scale(${s}) rotate(${tr}deg)` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "linear-gradient(135deg, #6e4d12, #f0cf74 35%, #9c7220 60%, #f6d77c 85%, #6a490e)" }} />
      <div style={{ position: "absolute", left: r - face, top: r - face, width: 2 * face, height: 2 * face, borderRadius: "50%", background: CREME, overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: `conic-gradient(rgba(200,30,30,.85) 0deg ${ang}deg, rgba(0,0,0,0) ${ang}deg 360deg)` }} />
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} style={{ position: "absolute", left: face - face * 0.03, top: face * 0.06, width: face * 0.06, height: face * 0.14, background: "#173b3a",
            transformOrigin: `50% ${face * 0.94}px`, transform: `rotate(${i * 30}deg)` }} />
        ))}
        <div style={{ position: "absolute", left: 0, right: 0, top: face * 0.42, textAlign: "center", fontFamily: BAL, fontSize: face * 0.36, color: "#173b3a", letterSpacing: 2, lineHeight: 1 }}>LEASE</div>
        <div style={{ position: "absolute", left: face - face * 0.035, top: face * 0.12, width: face * 0.07, height: face * 0.88, background: "#1b2626", borderRadius: face * 0.03,
          transformOrigin: "50% 100%", transform: `rotate(${ang}deg)` }} />
        <div style={{ position: "absolute", left: face - face * 0.1, top: face - face * 0.1, width: face * 0.2, height: face * 0.2, borderRadius: "50%", background: OURO,
          border: `${face * 0.03}px solid #7a5316`, boxSizing: "border-box" }} />
      </div>
    </div>
  );
};

// ---------- texto na placa do Brody (sentado na cadeira), em linhas ----------
export const TextoPlaca2: React.FC<{ w: number; h: number; rot: number; from: number; linhas: string[] }> = ({ w, h, rot, from, linhas }) => {
  const NOW = useNow();
  if (NOW < from) return null;
  return (
    <div style={{ width: w, height: h, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      transform: `rotate(${rot}deg) scale(${bate(NOW, from, 0.6, 0.12)})`, fontFamily: BAL, color: "#c81e1e", lineHeight: 0.95, whiteSpace: "nowrap" }}>
      {linhas.map((l, i) => <div key={i} style={{ fontSize: Math.min((h / linhas.length) * 0.82, w / (Math.max(...linhas.map((x) => x.length)) * 0.62)) }}>{l}</div>)}
    </div>
  );
};
