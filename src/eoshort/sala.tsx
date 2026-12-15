// A sala de despacho e o QUADRO 0: o primeiro quadro do Short e, idêntico, o último (o fim emenda no começo).
// eo1 abre aqui; eo3 volta aqui no veredito; eo4 termina aqui. Ninguém mais define a sala.
import React from "react";
import type { Key, Layer } from "../quempaga/motor";
import { F, K } from "../quempaga/kit";
import { cena, fatias, figP, Pg, Wc, pxc, H } from "../quempaga/camadas";
import type { Fig, V2 } from "../quempaga/camadas";
import { t, fim, SEC } from "./base";
import { COR } from "./pecas";
import type { NumDef } from "./pecas";

// ---------- costuras (da voz) ----------
// T1: fim do mergulho no monitor (cerca-v enche o quadro), na palavra «truck» da pista
// T2: fim do mergulho no relógio de pulso (triagem-v enche o quadro), na palavra «hub» da janela
// T3: fim do mergulho na janela (doca-v enche o quadro), logo depois de «Next morning»
export const T1 = t("pista-a", "truck");
export const T2 = t("janela", "hub");
export const T3 = fim("dilema", "morning") + 0.15;
export const FIM = SEC.dilema.end;

// ---------- a sala ----------
// ds = 4º número de cada faixa de public/eoshort/prof/dispatch-v-prof.json
export const SALA = cena("dispatch-v", [40, 20.56, 11.49, 7.46, 6], 1024, 1536);
// pintura (1024 × 1536): janela x 65–790 y 50–610; o cargueiro x 267–660 y 322–502 (porta aberta ≈ 395, 410–450);
// parede de monitores x 815–1024 y 50–590; mesa à esquerda x 0–310 y 680–1230 (monitor da mesa x 0–145 y 515–650)
export const D_OP = 6;               // fatia do chão em (600, 1330): p4 (fatias.py ponto)
export const D_MON = 20.56;          // fatia da parede de monitores em (850, 380): p1 (a porta do avião (395, 430) também)
// a despachante do quadro 0: pé em (600, 1330) da pintura, 860 px de pintura de altura, palma de «pare»
export const OP0: Fig = figP(SALA, "op-pare", 600, 1330, D_OP, 860);
// a câmera do quadro 0: centro no ponto (610, 600) da pintura, na profundidade dela, 18% avançada
export const Z0 = 0.18 * D_OP;
export const C0: V2 = Wc(SALA, 610, 600, D_OP);
export const CAM0 = (tt: number, e?: Key[5]): Key => K(tt, C0, Z0, 0, e);

// o monitor da parede com a rota: linha tracejada (a cerca) e o pontinho âmbar FORA dela (a pista, sem destaque)
const Rota: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg width={w} height={h} viewBox="0 0 100 130" style={{ overflow: "visible" }}>
    <rect x="18" y="30" width="56" height="64" rx="6" fill="none" stroke="rgba(120,220,255,.85)" strokeWidth="2.2" strokeDasharray="5 4" />
    <circle cx="46" cy="62" r="3.2" fill="rgba(120,220,255,.9)" />
    <circle cx="84" cy="104" r="4.2" fill={COR.ouro} />
    <circle cx="84" cy="104" r="8" fill="none" stroke={COR.ouro} strokeOpacity=".45" strokeWidth="1.6" />
  </svg>
);
// camada da rota: centro (850, 380) da pintura, 110 × 143 px de pintura, na profundidade da parede
const naPintura = (px: number, py: number, d: number, pw: number, ph: number): [number, number, number, number] => {
  const [x, y] = Wc(SALA, px, py, d);
  return [x, y, (pw * pxc(SALA) * d) / F, (ph * pxc(SALA) * d) / F];
};
export const MON: [number, number, number, number] = naPintura(850, 380, D_MON, 110, 143);
export const rota = (extra: Partial<Layer> = {}): Layer => H((w, h) => <Rota w={w} h={h} />, MON[0], MON[1], D_MON, MON[2], MON[3], extra);

// as camadas do quadro 0 (a despachante parada, sem respiração: o 1º e o último quadro têm de sair iguais)
export const despachante = (src = "op-pare", extra: Partial<Layer> = {}): Layer => Pg(src, OP0.x, OP0.yF, OP0.d, OP0.hw, { sharp: true, ...extra });
// sem a rota: no quadro 0 a parede de monitores fica no desfoque, na beirada; a rota aparece quando a câmera vai ao monitor
export const quadro0 = (): Layer[] => [...fatias(SALA), despachante()];

// o carimbo «FIRE HER?»: bate no gancho (eo1) e volta NO MESMO LUGAR da tela no veredito (eo3), onde é riscado
export const FIRE_HER = { x: 540, y: 430, s: 150, rot: -8 };

// ---------- a manchete do quadro 0 (por cima do filme, no céu desfocado; o avião fica atrás dela, fora de foco) ----------
// impacto = false no começo (o quadro 0 já a mostra parada); no fim do filme ela bate com impacto e para em 1,0 no último quadro
export const MANCHETE = (t0: number, corte: number, impacto: boolean): NumDef[] => [
  { id: `manchete-a-${t0}`, plano: "sala", tipo: "rotulo", t0, corte, txt: "SHE SAID NO TO", s: 92, x: 540, y: 268, ancora: "centro", impacto },
  { id: `manchete-b-${t0}`, plano: "sala", tipo: "numero", t0, corte, txt: "$12,000", s: 250, x: 540, y: 350, ancora: "centro", impacto },
];
