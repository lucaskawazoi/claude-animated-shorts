// Küster Konrad ep. 8 «Stand Reinkarnation früher in der Bibel?»: medidas e peças comuns aos oito capítulos.
// Só o dono do episódio edita este arquivo, COM UMA EXCEÇÃO: o bloco «quadro 0» (abertura) é do montador do capítulo 1.
// Os outros capítulos importam daqui e não o mudam.
import React from "react";
import type { Key, Layer } from "../../ponzi/motor";
import { AMBAR, BGP, DS, F, FACE, FOLHA, H, PLACA, PX, RUBI, T, TINTA, Wp, nitido, useNow } from "../kit";
import type { V2 } from "../kit";
import { Img, staticFile } from "remotion";
import { boneco, pose } from "../boneco";
import type { Chave, Rig } from "../boneco";

// ---------- costuras entre capítulos (quadro do filme; segundo = quadro / 30) ----------
// O capítulo N vai de Q[N-1] a Q[N]: o 1º plano começa em a = Q[N-1]/30 e o último termina em b = Q[N]/30, sem buraco.
// O que há no ÚLTIMO quadro de um capítulo é o que há no PRIMEIRO do seguinte (fade: 0 no plano que abre):
//   Q[1] cap1→cap2  papel chapado FOLHA: o Konrad abre a Bíblia velha do embrulho e a câmera mergulha na página
//   Q[2] cap2→cap3  preto chapado TINTA: o buraco da página que se desfaz («ein Stück») enche a lente
//   Q[3] cap3→cap4  vermelho chapado RUBI: a câmera entra no fio vermelho do quadro de cortiça («Folgen wir der Spur»)
//   Q[4] cap4→cap5  preto chapado TINTA: depois de «Keine alte Schuld.» a luz apaga; o cap. 5 abre com as luzes do estúdio
//   Q[5] cap5→cap6  papel chapado FACE: o pergaminho (a balança «umstritten» vira papel velho) enche a lente
//   Q[6] cap6→cap7  âmbar chapado AMBAR: a luz do templo / do anjo enche a lente
//   Q[7] cap7→cap8  vermelho chapado RUBI: o fogo do carro de Elias (Doré) enche a lente
//   Q[8] fim        o quadro 0 exato: abertura() sem argumentos, câmera [0, 0], z = 0
export const Q = [0, 581, 1296, 1940, 2593, 3174, 3712, 4289, 5018] as const;
// 0 · 19,37 · 43,20 · 64,67 · 86,43 · 105,80 · 123,73 · 142,97 · 167,27 s (meio das pausas da voz alinhada)

export const pxw = (px: number, d: number) => (px * d) / F;            // px de tela (z = 0) → mundo na profundidade d

// ---------- o vale (a peça do episódio): «GUTSCHEIN» da irmã ----------
// Cartão marfim 3:2 com borda preta. Frente: GUTSCHEIN / Rückführung in ein / früheres Leben / 3 Std. · 360 €.
// Verso, à mão (Fraktur): «Früher stand die Reinkarnation in der Bibel.» / «Dann hat die Kirche sie gestrichen.»;
// riscado = 0…1, um traço vermelho que risca «Bibel» (o impacto «gestrichen»). Sem nome de clínica, cidade nem pessoa.
export const Gutschein: React.FC<{ w: number; seite?: "vorne" | "hinten"; riscado?: number }> = ({ w, seite = "vorne", riscado = 0 }) => {
  const h = w / 1.5, b = Math.max(4, w * 0.014);
  const caixa: React.CSSProperties = { width: w, height: h, boxSizing: "border-box", background: FOLHA, border: `${b}px solid ${TINTA}`,
    display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", color: TINTA };
  if (seite === "vorne") return (
    <div style={caixa}>
      <div style={{ fontFamily: "Anton", fontSize: w * 0.13, letterSpacing: w * 0.006, color: RUBI }}>GUTSCHEIN</div>
      <div style={{ fontFamily: "Anton", fontSize: w * 0.075, lineHeight: 1.15, marginTop: w * 0.02 }}>Rückführung in ein<br />früheres Leben</div>
      <div style={{ fontFamily: "Anton", fontSize: w * 0.07, marginTop: w * 0.03 }}>3 Std. · 360 €</div>
    </div>
  );
  const linha = (s: string) => <div style={{ fontFamily: "Fraktur", fontSize: w * 0.072, lineHeight: 1.25 }}>{s}</div>;
  return (
    <div style={{ ...caixa, padding: w * 0.05 }}>
      {linha("Früher stand die Reinkarnation")}
      <div style={{ position: "relative", fontFamily: "Fraktur", fontSize: w * 0.072, lineHeight: 1.25 }}>
        in der <span style={{ position: "relative" }}>Bibel.
          <span style={{ position: "absolute", left: -w * 0.01, top: "52%", height: w * 0.014, width: `${riscado * 108}%`, background: RUBI,
            transform: "rotate(-6deg)", borderRadius: w * 0.01 }} /></span>
      </div>
      {linha("Dann hat die Kirche sie gestrichen.")}
    </div>
  );
};

// ---------- o quadro 0 (e o último quadro): a sala com a árvore de Natal (`wohnzimmer`) ----------
// ⚠️ ESTE BLOCO É DO MONTADOR DO CAPÍTULO 1 (ele mede, posiciona e confere o quadro 0; os outros só chamam abertura()).
// Quadro 0 (conserto 0, 15/12: o espectador novo leu o irmão deitado como «desmaiado ou morto»): noite, árvore acesa; o IRMÃO
// (figur "bruder") AJOELHADO no chão da fatia p3 (joelho em y 1678 de tela, canelas no chão para a direita), tronco em pé
// (giro de −10°), o BRAÇO ESQUERDO estendido para debaixo da árvore com a mão no canto direito do envelope pintado (pintura
// ≈ 307–442 × 939–979, fatia p2; mão em ≈ (421, 1279) de tela), que fica inteiro à vista; a Bíblia velha meio embrulhada ao
// lado (já na pintura); a placa «GESTRICHEN?» no alto (y 380). Rosto em ≈ (595, 1268): alto da cabeça em y ≈ 1141, abaixo da
// legenda (980–1130), ≥ 30 px das bordas; ninguém mais.
// O boneco não deita sozinho: `bruderL` gira o desenho inteiro em volta do JOELHO DIREITO (`Corpo`: giro th e onde o joelho fica,
// em px de tela com a câmera em z = 0 e origem no centro do quadro) e acha mão, cabeça etc. com `telaBruder`.
export const D_BRUDER0 = 10.5, D_PLACA0 = 9.5;                  // irmão logo à frente da fatia p3 (10,53); placa entre p3 e p2
export const US_BRUDER = 1.05;                                    // px de tela por unidade do desenho (câmera em z = 0)
export const HW_BRUDER0 = pxw(627 * US_BRUDER, D_BRUDER0);        // altura de pé (sola → alto da cabeça), mundo
export type Corpo = { th: number; jx: number; jy: number };
export const CORPO0: Corpo = { th: -10, jx: 120, jy: 718 };
export const BRUDER0: Rig = { expr: "nachdenklich", olhar: [-16, 6], cab: 6, bd1: -6, bd2: -4, be1: 150, be2: 0, pd1: 10, pd2: -90, pe1: 18, pe2: -90 };

const rad = (g: number) => (g * Math.PI) / 180;
const gira = ([x, y]: V2, th: number): V2 => [x * Math.cos(rad(th)) - y * Math.sin(rad(th)), x * Math.sin(rad(th)) + y * Math.cos(rad(th))];
const seg = ([x, y]: V2, a: number, L: number): V2 => [x - L * Math.sin(rad(a)), y + L * Math.cos(rad(a))];
// pontos do desenho do boneco (unidades, sola em y = 19, pescoço em −380): joelho direito, mão s (+1 direita, −1 esquerda), rosto
export const joelhoD = (r: Rig): V2 => seg([22, -190], r.pd1 ?? 0, 100);
export const maoD = (r: Rig, s: 1 | -1): V2 => { const a1 = (s > 0 ? r.bd1 : r.be1) ?? 0, a2 = (s > 0 ? r.bd2 : r.be2) ?? 0; return seg(seg([s * 50, -330], a1, 105), a1 + a2, 101); };
export const rostoD = (r: Rig): V2 => { const [x, y] = gira([0, -110], r.cab ?? 0); return [x, -380 + y]; };
// ponto P do desenho → px de tela com a câmera em z = 0 (origem no centro do quadro); mundo = isso × D_BRUDER0 / F
export const telaBruder = (r: Rig, c: Corpo, P: V2): V2 => {
  const K = joelhoD(r), [kx, ky] = gira([K[0], K[1] + 300], c.th), [px, py] = gira([P[0], P[1] + 300], c.th);
  return [c.jx + (px - kx) * US_BRUDER, c.jy + (py - ky) * US_BRUDER];
};
// o irmão girado (sem sombra: deitado ou de joelhos, a sombra dos pés cairia no ar)
export const bruderL = (rig: (t: number) => Rig, corpo: (t: number) => Corpo = () => CORPO0, extra: Partial<Layer> = {}): Layer =>
  boneco("bruder", 0, (19 + 300) * (HW_BRUDER0 / 627), D_BRUDER0, HW_BRUDER0, rig, { sharp: true, sombra: false, ...extra, mv: (t) => {
    const c = corpo(t), [dx, dy] = telaBruder(rig(t), c, [0, -300]);
    return { dx, dy, rot: c.th };
  } });
// abertura() sem argumentos = o quadro 0 exato. bruder = chaves de pose por cima de BRUDER0; corpo = giro/joelho por instante.
export const abertura = (bruder: Chave[] = [], extra: Layer[] = [], corpo: (t: number) => Corpo = () => CORPO0): Layer[] => [
  ...nitido(BGP("wohnzimmer")),
  bruderL(pose(bruder, BRUDER0), corpo),
  T("GESTRICHEN?", 0, pxw(380 - 960, D_PLACA0), D_PLACA0, 92, -1, PLACA),
  ...extra,
];

// O envelope fora do chão: quem o tira (cap. 1) ou o devolve (cap. 8) cobre o envelope PINTADO com esta tampa (tábuas do chão da
// própria pintura, 52 px abaixo, bordas macias; fatia p2) entre `from` e `to`, e desenha o seu `Umschlag` na mão.
export const tampaEnvelope = (from: number, to?: number): Layer => {
  const d = (DS.wohnzimmer?.[2] ?? 16.14) - 0.02, x0 = 286, y0 = 922, pw = 178, ph = 76, desce = 52, k = PX;
  const [xc, yc] = Wp(x0 + pw / 2, y0 + ph / 2, d);
  const mask = "radial-gradient(ellipse 50% 50% at 50% 50%, #000 70%, rgba(0,0,0,0) 100%)";
  return H((w, h) => (
    <div style={{ width: w, height: h, overflow: "hidden", position: "relative", WebkitMaskImage: mask, maskImage: mask }}>
      <Img src={staticFile("glaube/wohnzimmer.jpg")} maxRetries={10} style={{ position: "absolute", maxWidth: "none", width: 1024 * k, height: 1536 * k,
        left: -x0 * k, top: -(y0 + desce) * k }} />
    </div>
  ), xc, yc, d, pxw(pw * k, d), pxw(ph * k, d), { from, to });
};
// Envelope de frente (marfim, aba em V, borda preta). aberto 0…1: a tira de cima rasgada some (borda em zigue-zague);
// rotulo: «VON DEINER / SCHWESTER» à mão no meio.
export const Umschlag: React.FC<{ w: number; aberto?: number; rotulo?: boolean }> = ({ w, aberto = 0, rotulo = false }) => {
  const h = w * 0.62, b = Math.max(3, w * 0.018), topo = aberto > 0 ? h * 0.16 : 0;
  const zz = Array.from({ length: 13 }, (_, i) => `${(i / 12) * w},${topo + (i % 2 ? -h * 0.03 : h * 0.02)}`).join(" ");
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ display: "block", overflow: "visible" }}>
      <polygon points={aberto > 0 ? `${zz} ${w},${h} 0,${h}` : `0,0 ${w},0 ${w},${h} 0,${h}`} fill={FOLHA} stroke={TINTA} strokeWidth={b} strokeLinejoin="round" />
      {aberto > 0 ? null : <polyline points={`0,0 ${w / 2},${h * 0.52} ${w},0`} fill="none" stroke={TINTA} strokeWidth={b * 0.8} />}
      <polyline points={`0,${h} ${w * 0.36},${h * 0.56}`} fill="none" stroke={TINTA} strokeWidth={b * 0.6} opacity={0.5} />
      <polyline points={`${w},${h} ${w * 0.64},${h * 0.56}`} fill="none" stroke={TINTA} strokeWidth={b * 0.6} opacity={0.5} />
      {rotulo ? <>
        <text x={w / 2} y={h * 0.5} textAnchor="middle" fontFamily="Anton" fontSize={w * 0.1} fill={TINTA}>VON DEINER</text>
        <text x={w / 2} y={h * 0.8} textAnchor="middle" fontFamily="Anton" fontSize={w * 0.19} fill={RUBI}>SCHWESTER</text>
      </> : null}
    </svg>
  );
};

// Saída do laço (cap. 8): a câmera chega ao quadro 0 e segura. `de` e `z0` = onde a câmera está em t0; em t1 está em [0, 0], z = 0.
export const saida = (t0: number, t1: number, de: [number, number], z0: number): Key[] => [
  [t0, de[0], de[1], z0, 0, "io"], [t1, 0, 0, 0, 0, "o"],
];
export { AMBAR, FACE, FOLHA, RUBI, TINTA, useNow };
