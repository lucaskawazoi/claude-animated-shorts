// ECS10: o quadro 0 (= o último, laço). A mulher à mesa segura a mão de uma menina que é só linha; a cozinha de hoje repete a
// mesma pose no mesmo lugar, com o filho feito de quadradinhos.
import "./medidas";
import React from "react";
import type { Layer } from "./motor";
import type { Cena, V2 } from "../vertical/camadas";
import { Img } from "remotion";
import { asp, outC } from "../vertical/kit";
import { lin, useNow } from "../vertical/camadas";
import { L, Hc, ptP } from "./pecas";
import type { Pc } from "./pecas";
import { CEN, CH, D, DF, fundo, Gv, img, peDe, sombra } from "./comum";
import { Jul, ptJ } from "./tinta";
import type { Passo } from "./tinta";

export const COC = CEN("cen-cocina-1910"), HOY = CEN("cen-cocina-hoy");
export const MESA: Pc = { src: "obj-mesa", px: 235, py: 1345, ph: 300, d: DF, base: true };
export const MESAH: Pc = { ...MESA, src: "obj-mesa-hoy", ph: 312 };
export const BARE: Pc = { src: "bare-mesa", px: 378, py: 1072, ph: 430, d: D, base: true };
export const MAE: Pc = { ...BARE, src: "hoy-mesa" };
export const MAO = ptP(BARE, 0.95, 0.69), MAOH = ptP(MAE, 0.95, 0.695);
export const JPH = 560, JD = CH - 0.12;
export const JPE: V2 = peDe("jul-mano", MAO, JPH, 0.27, 0.285);
export const FPH = 640, FPE: V2 = peDe("hijo", MAOH, FPH, 0.215, 0.335);
// claridade atrás da menina: o contorno fino precisa de papel claro para ser lido no celular
export const halo = (c: Cena, [px, py]: V2, w: number, h: number, extra: Partial<Layer> = {}, cor = "255,244,214", f = 0.8): Layer =>
  Hc(c, (a, b) => <div style={{ width: a, height: b, borderRadius: "50%", background: `radial-gradient(ellipse, rgba(${cor},${f}) 0, rgba(${cor},${f * 0.55}) 42%, rgba(${cor},0) 70%)` }} />, [px, py], CH + 0.05, w, h, extra);

export const mesa1910 = (cut: number, swap: [number, string][] = [], ps: Passo[] = [[-1, "t3"]], extra: Partial<Layer> = {}): Layer[] => [
  halo(COC, [JPE[0], JPE[1] - JPH * 0.52], 470, 860),
  sombra(COC, [JPE[0], JPE[1]], 250, {}, 0.28),
  Gv(COC, BARE, cut, 1, { swap, shadow: false }),
  Jul(COC, "jul-mano", JPE, JPH, JD, ps, { life: 0, ...extra }),
  L(COC, MESA), L(COC, { src: "obj-plato", px: 452, py: 1062, ph: 62, d: DF - 0.02 }),
];


// ---------- o escritório do golpista ----------
export const OFI = CEN("cen-escritorio");
export const ESCR: Pc = { src: "obj-escritorio", px: 512, py: 1405, ph: 380, d: DF, base: true };
export const EST: Pc = { src: "est-escribe", px: 500, py: 1072, ph: 500, d: D, base: true };

// ---------- o xale de verdade nos ombros de tinta (jul-parada, jul-parada-b, jul-triste) ----------
export const chal = (c: Cena, nome: string, pe: V2, ph: number, d: number, extra: Partial<Layer> = {}): Layer => {
  const [x, y] = ptJ(nome, pe, ph, 0.5, 0.265);
  return L(c, { src: "obj-chal", px: x, py: y + ph * 0.135, ph: ph * 0.36, d }, extra);
};

// ---------- documento verdadeiro: papel, crédito e trechos marcados ----------
// marcas = [x, y, w, h, t0] em frações do documento; o crédito vai numa tira embaixo
export type Marca = [number, number, number, number, number];
const Prova: React.FC<{ w: number; h: number; n: string; marcas: Marca[] }> = ({ w, h, n, marcas }) => {
  const NOW = useNow(), hi = h * 0.945, m = w * 0.018, wi = w - 2 * m;
  return (
    <div style={{ width: w, height: h, background: "#f4efe3", boxShadow: "0 18px 40px rgba(0,0,0,.6)", position: "relative" }}>
      <div style={{ position: "absolute", left: m, top: m, width: wi, height: hi - m, overflow: "hidden" }}>
        <Img src={img(`arquivo/${n}.jpg`)} maxRetries={10} style={{ width: "100%", height: "100%" }} />
        {marcas.map(([x, y, a, b, t0], i) => <div key={i} style={{ position: "absolute", left: x * wi, top: y * (hi - m), height: b * (hi - m), width: a * wi * outC(lin(NOW, t0, t0 + 0.35)), background: "rgba(255,214,40,.55)", mixBlendMode: "multiply", borderRadius: 4 }} />)}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: h * 0.055, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Courier New', Courier, monospace", fontWeight: 700, fontSize: Math.min(h * 0.026, w * 0.034), color: "#2a2018", whiteSpace: "nowrap" }}>Denver Public Library · Papeles Bare, M34</div>
    </div>
  );
};
export const provaL = (n: string, ph: number) => ph * 0.945 * asp(`arquivo/${n}`);
export const prova = (c: Cena, n: string, [px, py]: V2, ph: number, d: number, extra: Partial<Layer> = {}, marcas: Marca[] = []): Layer =>
  Hc(c, (a, b) => <Prova w={a} h={b} n={n} marcas={marcas} />, [px, py], d, provaL(n, ph), ph, extra);

// a carta verdadeira, em pé atrás da menina: ela sai do papel (e volta para ele)
export const CARTA0 = { p: [624, 960] as V2, ph: 760, rot: 2.5 };
export const carta0 = (extra: Partial<Layer> = {}): Layer => prova(COC, "bare-4", CARTA0.p, CARTA0.ph, CH - 0.03, { mv: () => ({ rot: CARTA0.rot }), ...extra });
export const CartaDentro: React.FC = () => { const w = provaL("bare-4", CARTA0.ph);
  return <div style={{ position: "absolute", left: CARTA0.p[0] - w / 2, top: CARTA0.p[1] - CARTA0.ph / 2, transform: `rotate(${CARTA0.rot}deg)` }}><Prova w={w} h={CARTA0.ph} n="bare-4" marcas={[]} /></div>; };
// a mão de quem a inventa, vinda do alto, com a pena no cabelo dela; tremor do traço de 0 a 2 s e sobe em `sai`
const PONTA0: V2 = [764, 812], ROT0 = -118;
export const MANO0: Pc = (() => { const ph = 330, w = (ph * 846) / 908, r = (ROT0 * Math.PI) / 180, vx = -0.49 * w, vy = -0.48 * ph;
  return { src: "mano-pluma", px: PONTA0[0] - (vx * Math.cos(r) - vy * Math.sin(r)), py: PONTA0[1] - (vx * Math.sin(r) + vy * Math.cos(r)), ph, d: JD - 0.08, rot: ROT0 }; })();
export const mano0 = (sai = 999, extra: Partial<Layer> = {}): Layer => L(COC, MANO0, { mv: (t) => { const e = Math.min(1, t / 0.15), k = lin(t, sai, sai + 0.55) ** 2;
  return { dx: e * 13 * Math.sin(t * 9) + k * 300, dy: e * 10 * Math.sin(t * 21) - k * 1100 }; }, ...extra });
export const hoy0 = (): Layer[] => [...fundo(COC), carta0(), ...mesa1910(999), mano0()];
