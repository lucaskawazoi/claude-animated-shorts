import "./medidas";
// Capítulo 4 do ECR3 «Garbo» (202,33 → 258,65 s, «los veintisiete»). Uma câmera só:
// A · o escritório do sobrado de Londres (abre vazio, como o portal do capítulo 3): o Juan e o Tomás entram por trás da
//     poltrona; «se sientan a escribir»: o Juan dita (close), o Tomás datilografa; «Ya no es un hombre solo» (os dois);
//     «la red empieza a crecer»: da folha da máquina saltam bonecos de papel, um a um, e pousam em fila no chão;
// B · a câmera sobe à parede: o organograma real é pregado ali («DOCUMENTO REAL · Archivos Nacionales británicos»), um
//     anel marca GARBO no centro, outros 27 marcam as caixas; IMPACTO no «veintisiete» («27»); nada se mexe por cima;
// C · a chamada, rente à fila: cada boneco desliza à frente na sua frase, com o rótulo (texto do roteiro); o venezolano
//     ganha a fita «ACUÉRDATE» (planta do capítulo 8: FitaAcuerdate / fitaAcuerdate, exportadas); IMPACTO no «Ninguno»:
//     a câmera recua e os 27 tombam em onda (o Juan apresenta, de braços abertos);
// D · «¿Por qué tantos?»: mergulho no mapinha pregado no quadro → o mapa da Europa: o Juan em Londres, a rede de bonecos
//     espetados pelo país, fios até ele, cones de visão que cobrem a ilha; «la culpa» aponta para o marinheiro; IMPACTO
//     no «Nunca»: «NUNCA DE GARBO»;
// E · Liverpool: o Gerbers, a frota que sai do porto, «ENFERMO», IMPACTO no «muere» (tomba de lado); o jornal do
//     capítulo 0 cai no mapa (a mesma página, com «PÁGINA RECONSTRUIDA», o círculo a lápis em «esquela»); o recorte se
//     solta em «recorte» e voa até Madri, à mão do alemão; o recorte real do organograma («2 Died 19-11-42», «Widow 2(1)
//     Rec. 10-3-43»); a viúva entra; a folha de gastos dela vira o escritório de Madri (portal do capítulo 5).
// Nenhum símbolo nazista; Hitler não aparece. Ver ../../../../../videos/ecos-camadas/MONTAGEM.md e ecr3-garbo/PLANO.md.
import React from "react";
import { Img, Sequence, staticFile } from "remotion";
import { camAt } from "../../ponzi/motor";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { BGP, F, K, T, YELLOW, clamp, mergulho, outC, portal } from "../kit";
import { PX, Wp, pt, face, Pg, H, useNow, lin, GOLD, SIGN } from "../camadas";
import type { V2 } from "../camadas";
import type { Card } from "../evidencias";
import { mapa } from "./mapa";
import {
  DIR, asp, io, proj, esc, pop, kfoco, segura, Ttela, Htela, longe, FONTES, etiqueta, anguloQueda, Organigrama, Pagina, Recorte,
  RC_W, RC_H, RC_Y0, PG_W, PG_H, DS_LON, FUNDO, MEIO, DOC_D, DOC_W, DOC_H, DOC_C, DOC_T, Z_DOC, MAQ, Relleno, Regua,
} from "./cap0";

// =====================================================================================================================
// tempos (palavras.json) e cortes
// =====================================================================================================================
export const A4 = 202.33, B4 = 258.65;
const ULT = 7759 / 30;                                     // último quadro do capítulo: o portal enche a tela exatamente aqui
export const HITS4 = { veintisiete: 214.93, ninguno: 228.97, nunca: 239.44, muere: 250.37 };
const T_1B = 202.8, T_2 = 215.45, T_3 = 229.5, T_MAPA = 6939 / 30, T_5 = 239.95, T_6 = 250.9;
// escala que o impacto ainda deixa no corte (o motor soma 3% enquanto houver batida no plano): o plano seguinte compensa
const sobra = (h: number, ts: number) => 1.03 + 0.12 * Math.exp(-(ts - h) / 0.17);
const zComp = (D: number, z: number, h: number, ts: number) => D - (D - z) / sobra(h, ts);
const hpw = (hp: number, d: number) => (hp * PX * d) / F;  // altura na pintura (px) → altura em mundo na profundidade d

// =====================================================================================================================
// a fita «ACUÉRDATE» (planta aqui, paga no capítulo 8). Caixa w × h ≈ 4:1; o alfinete fica na ponta esquerda, no meio da
// altura. Desenrola da esquerda para a direita em 0,25 s a partir de `from`.
// =====================================================================================================================
export const FitaAcuerdate: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  const NOW = useNow(); if (NOW < from) return null;
  const p = clamp((NOW - from) / 0.25), k = pop(NOW, from, 0.22);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: -h * 0.2, width: w, height: h * 1.4, clipPath: `inset(0 ${((1 - p) * 100).toFixed(1)}% 0 0)` }}>
        <div style={{ position: "absolute", left: 0, top: h * 0.2, width: w, height: h, background: "linear-gradient(#e0443a, #a8170f 55%, #c8281e)",
          clipPath: "polygon(0 0, 100% 0, 91% 50%, 100% 100%, 0 100%)", display: "flex", alignItems: "center", justifyContent: "center",
          paddingRight: w * 0.07, boxSizing: "border-box", fontFamily: "Baloo", fontSize: h * 0.64, lineHeight: 1, color: "#fff3d2",
          letterSpacing: h * 0.03, whiteSpace: "nowrap", textShadow: `0 ${h * 0.03}px 0 rgba(60,8,4,.7)` }}>ACUÉRDATE</div>
      </div>
      <div style={{ position: "absolute", left: -h * 0.2, top: h * 0.3, width: h * 0.4, height: h * 0.4, borderRadius: "50%", transform: `scale(${k})`,
        background: "radial-gradient(circle at 35% 32%, #fff0b0, #d4a017 45%, #7a5208)", boxShadow: `${h * 0.04}px ${h * 0.06}px ${h * 0.05}px rgba(0,0,0,.45)` }} />
    </div>
  );
};
// lugar da fita no boneco do venezolano, em frações da altura dele (o alfinete no peito, a fita saindo para a direita)
export const FITA = { x: 0.36, y: 0.33, w: 0.6, h: 0.15, rot: -9 } as const;
// a fita como camada própria, sobre um pd-venezolano de pé em P/boneco(x, yF, d, hw) sem espelhar (para o capítulo 8)
export const fitaAcuerdate = (x: number, yF: number, d: number, hw: number, from: number, extra: Partial<Layer> = {}): Layer => {
  const w = hw * asp("pd-venezolano"), fw = hw * FITA.w, fh = hw * FITA.h;
  const pinX = x - w / 2 + FITA.x * w, pinY = yF - hw + FITA.y * hw + fh / 2;
  return H((ww, hh) => <div style={{ width: ww, height: hh, transform: `rotate(${FITA.rot}deg)`, transformOrigin: "0 50%" }}><FitaAcuerdate w={ww} h={hh} from={from} /></div>,
    pinX + fw / 2, pinY, d - 0.01, fw, fh, { from, ...extra });
};

// =====================================================================================================================
// peças deste capítulo
// =====================================================================================================================
// boneco de papel (o mesmo de cap0) com o que este capítulo pede: surge (sobe do chão do mapa como cartão que se
// desdobra), tremor (doente), a fita «ACUÉRDATE» presa nele (cai junto quando ele tomba)
const Boneco4: React.FC<{ w: number; h: number; src: string; bal?: number; cai?: [number, number]; tom?: number; fita?: number; surge?: number; tremor?: [number, number] }> =
  ({ w, h, src, bal, cai, tom = 1, fita, surge, tremor }) => {
    const NOW = useNow();
    let a = anguloQueda(NOW, bal, cai);
    if (tremor && NOW > tremor[0] && NOW < tremor[1] && !(cai && NOW >= cai[0])) a += 2.4 * Math.sin(NOW * 92) * Math.min(1, (NOW - tremor[0]) / 0.15);
    const sobe = cai ? w * 0.42 * Math.sin((clamp(a / 90) * Math.PI) / 2) : 0;
    let sy = 1;
    if (surge !== undefined) { const u = clamp((NOW - surge) / 0.3); sy = NOW < surge ? 0.001 : u < 0.6 ? 0.05 + 1.07 * outC(u / 0.6) : 1.12 - 0.12 * outC((u - 0.6) / 0.4); }
    const br = tom * (1 - 0.12 * clamp((a - 30) / 60));
    return (
      <div style={{ width: w, height: h }}>
        <div style={{ position: "relative", width: w, height: h, transformOrigin: "50% 97%", transform: `translateY(${(-sobe).toFixed(2)}px) rotate(${a.toFixed(2)}deg) scaleY(${sy.toFixed(3)})`,
          filter: br < 0.999 ? `brightness(${br.toFixed(3)})` : undefined }}>
          <Img src={staticFile(DIR + src + ".png")} maxRetries={10} style={{ width: w, height: h, display: "block" }} />
          {fita !== undefined ? <div style={{ position: "absolute", left: w * FITA.x, top: h * FITA.y, width: h * FITA.w, height: h * FITA.h, transform: `rotate(${(FITA.rot - 1.4 * a).toFixed(2)}deg)`, transformOrigin: "0 50%" }}>{/* caído (a=90) a fita aponta para o alto, a 45°: não entra no chão nem cobre o rosto */}
            <FitaAcuerdate w={h * FITA.w} h={h * FITA.h} from={fita} /></div> : null}
        </div>
      </div>
    );
  };
type BonOpt = { bal?: number; cai?: [number, number]; tom?: number; fita?: number; surge?: number; tremor?: [number, number] };
const bon4 = (src: string, x: number, yF: number, d: number, hw: number, o: BonOpt = {}, extra: Partial<Layer> = {}): Layer =>
  H((w, h) => <Boneco4 w={w} h={h} src={src} {...o} />, x, yF - hw / 2, d, hw * asp(src), hw, extra);

// rótulo da chamada: cartão de duas linhas pendurado por um fio vertical até o alto da cabeça (fio em px abaixo do cartão)
const Rotulo: React.FC<{ w: number; h: number; l1: string; l2: string; from: number; fio: number }> = ({ w, h, l1, l2, from, fio }) => {
  const NOW = useNow(); if (NOW < from) return null;
  const k = pop(NOW, from, 0.28), ang = 3 * Math.sin((NOW - from) * 2.1) * Math.exp(-(NOW - from) * 0.9), f1 = h * 0.44, f2 = h * 0.25;
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `rotate(${ang}deg) scale(${k})`, transformOrigin: `50% ${100 + (fio / h) * 100}%` }}>
      <svg style={{ position: "absolute", left: w / 2, top: h - 2, width: 1, height: 1, overflow: "visible" }}>
        <path d={`M 0 0 L 0 ${fio + 2}`} stroke="#f1e8cf" strokeWidth={h * 0.05} /><path d={`M 0 0 L 0 ${fio + 2}`} stroke="rgba(60,40,20,.55)" strokeWidth={h * 0.016} />
      </svg>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(170deg, #fbf5e2, #ecdfbf)", border: `${h * 0.04}px solid #3a2617`, borderRadius: h * 0.12,
        boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", boxShadow: "0 3px 7px rgba(0,0,0,.4)" }}>
        <div style={{ fontFamily: "Baloo", fontSize: f1, lineHeight: 1, color: "#2a1a0e", letterSpacing: f1 * 0.04, whiteSpace: "nowrap", marginTop: h * 0.04 }}>{l1}</div>
        <div style={{ fontFamily: "Baloo", fontSize: f2, lineHeight: 1.15, color: "#6a4422", whiteSpace: "nowrap" }}>{l2}</div>
      </div>
      <div style={{ position: "absolute", left: w / 2 - h * 0.06, top: h * 0.86, width: h * 0.12, height: h * 0.12, borderRadius: "50%", background: "#3a2617" }} />
    </div>
  );
};
const rotuloW = (l1: string, l2: string, h: number) => Math.max(l1.length * 0.6 * h * 0.44, l2.length * 0.5 * h * 0.25) + h * 0.7;

// o anel em GARBO e as 27 caixas marcadas, por cima do organograma (coordenadas da imagem 1278 × 908)
const CAIXAS: V2[] = [
  [565, 205], [680, 215], [795, 205], [908, 205], [1025, 200],            // J(1)…J(5)
  [1128, 565], [1020, 565], [1155, 683], [1018, 683], [890, 688],          // 7(6), 7(7), 7(5), 7, 7(1)
  [1135, 797], [1020, 808], [905, 800], [775, 690],                        // 7(4), 7(3), 7(2), 6
  [657, 805], [655, 680], [530, 812], [525, 683], [420, 805], [395, 690],  // 5(1), 5, 4(3), 4, 4(2), 4(1)
  [270, 800], [140, 790], [135, 683], [270, 683],                          // 3(3), 3(2), 3(1), 3
  [315, 385], [430, 390], [455, 268],                                      // 2(1) viúva, 2 Gerbers, 1
];
const T_ANEL = 212.63, T_CAIXAS: [number, number] = [214.23, 214.86];
const Aneis: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), a = lin(NOW, T_ANEL, T_ANEL + 0.4);
  return (
    <svg viewBox="0 0 1278 908" style={{ width: w, height: h, overflow: "visible" }}>
      {NOW >= T_ANEL ? <ellipse cx={647} cy={385} rx={150} ry={64} fill="none" stroke="#ffd23a" strokeWidth={9} strokeLinecap="round"
        pathLength={1} strokeDasharray={`${a} 1`} transform="rotate(-3 647 385)" style={{ filter: "drop-shadow(0 0 4px rgba(0,0,0,.6))" }} /> : null}
      {CAIXAS.map(([x, y], i) => {
        const t0 = T_CAIXAS[0] + (i / CAIXAS.length) * (T_CAIXAS[1] - T_CAIXAS[0]); if (NOW < t0) return null;
        const k = pop(NOW, t0, 0.18);
        return <circle key={i} cx={x} cy={y} r={46 * k} fill="none" stroke="#ffd23a" strokeWidth={6} />;
      })}
    </svg>
  );
};

// o recorte real do organograma: «Widow 2(1) Rec. 10-3-43» e «2 Died 19-11-42» (imagem 270–480 × 348–424)
const RZ = { x: 268, y: 346, w: 214, h: 80 };
const Retazo: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  const NOW = useNow(); if (NOW < from) return null;
  const k = pop(NOW, from, 0.25), b = h * 0.07, s = (w - 2 * b) / RZ.w;
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `rotate(-2deg) scale(${k})`, background: "#efece4", boxShadow: "0 5px 12px rgba(0,0,0,.45)",
      clipPath: "polygon(0 3%, 12% 0, 30% 2%, 52% 0, 76% 2.5%, 100% 0, 99% 30%, 100% 64%, 99% 100%, 70% 98%, 44% 100%, 20% 98%, 0 100%, 1% 62%, 0 30%)" }}>
      <div style={{ position: "absolute", left: b, top: b, width: w - 2 * b, height: h - 2 * b, overflow: "hidden" }}>
        <Img src={staticFile(DIR + "arquivo/organigrama.jpg")} maxRetries={10} style={{ position: "absolute", left: -RZ.x * s, top: -RZ.y * s, width: 1278 * s, height: 908 * s, filter: "contrast(1.25)" }} />
      </div>
      <div style={{ position: "absolute", left: w / 2 - h * 0.06, top: h * 0.02, width: h * 0.12, height: h * 0.12, borderRadius: "50%", background: "radial-gradient(circle at 35% 35%, #ff7a6a, #a51410)" }} />
    </div>
  );
};

// fichas de navio (de pé no mapa, como os bonecos): casco, ponte e chaminé, sem bandeira
const Barco: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg viewBox="0 0 220 100" style={{ width: w, height: h, overflow: "visible" }}>
    <path d="M 8 62 L 212 62 L 190 94 L 26 94 Z" fill="#4a4e57" stroke="#1d1f24" strokeWidth={4} />
    <rect x={70} y={36} width={80} height={27} fill="#d9d2c0" stroke="#1d1f24" strokeWidth={4} />
    <rect x={92} y={10} width={20} height={28} fill="#2a2a2e" stroke="#1d1f24" strokeWidth={4} />
    <rect x={92} y={16} width={20} height={6} fill="#a8352a" />
    <path d="M 8 62 L 212 62" stroke="#c9c2ae" strokeWidth={5} />
  </svg>
);

// seta vermelha «LA CULPA» que desce e aponta para baixo
const Culpa: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  const NOW = useNow(); if (NOW < from) return null;
  const u = clamp((NOW - from) / 0.28), dy = (1 - outC(u)) * -h * 0.9, b = NOW > from + 0.28 ? Math.sin((NOW - from - 0.28) * 7) * h * 0.03 : 0;
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `translateY(${dy + b}px)`, opacity: clamp(u * 3) }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, textAlign: "center", fontFamily: "Baloo", fontSize: h * 0.27, lineHeight: 1, color: "#e2271b",
        WebkitTextStroke: `${h * 0.045}px #fff6e6`, paintOrder: "stroke fill", whiteSpace: "nowrap" }}>LA CULPA</div>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: "absolute", left: w / 2 - h * 0.2, top: h * 0.32, width: h * 0.4, height: h * 0.68 }}>
        <path d="M 35 0 L 65 0 L 65 55 L 92 55 L 50 100 L 8 55 L 35 55 Z" fill="#e2271b" stroke="#fff6e6" strokeWidth={5} />
      </svg>
    </div>
  );
};

// os cones de visão e os fios da rede, desenhados em px da imagem do mapa (uma camada em cima da folha)
type Ponto = { p: V2; hp: number };
const REDE_BOX = { x0: 1150, y0: 150, w: 1000, h: 1150 };
const Rede: React.FC<{ w: number; h: number; de: V2; pts: Ponto[]; fios: number; cones: [number, number]; culpa?: { i: number; t: number } }> = ({ w, h, de, pts, fios, cones, culpa }) => {
  const NOW = useNow(), fo = clamp((NOW - cones[0]) / 0.4) * (1 - lin(NOW, cones[1], cones[1] + 0.3));
  const X = (x: number) => x - REDE_BOX.x0, Y = (y: number) => y - REDE_BOX.y0;
  return (
    <svg viewBox={`0 0 ${REDE_BOX.w} ${REDE_BOX.h}`} style={{ width: w, height: h, overflow: "visible" }}>
      {fo > 0.01 ? pts.map((q, i) => {
        const ox = X(q.p[0]), oy = Y(q.p[1] - q.hp * 0.8), dir = -90 + 70 * Math.sin(NOW * 0.9 + i * 1.7) + (i % 2 ? 180 : 0), r = 165, ab = 34;
        const a0 = ((dir - ab) * Math.PI) / 180, a1 = ((dir + ab) * Math.PI) / 180, red = culpa && culpa.i === i && NOW >= culpa.t;
        return <path key={i} d={`M ${ox} ${oy} L ${ox + r * Math.cos(a0)} ${oy + r * Math.sin(a0)} A ${r} ${r} 0 0 1 ${ox + r * Math.cos(a1)} ${oy + r * Math.sin(a1)} Z`}
          fill={red ? "rgba(226,39,27,.45)" : "rgba(255,214,90,.34)"} stroke={red ? "rgba(170,20,10,.8)" : "rgba(160,110,20,.55)"} strokeWidth={2} opacity={fo} />;
      }) : null}
      {pts.map((q, i) => {
        const t0 = fios + i * 0.06, p = clamp((NOW - t0) / 0.35) * (1 - lin(NOW, cones[1], cones[1] + 0.3)); if (p <= 0) return null;
        const ax = X(de[0]), ay = Y(de[1] - 80), bx = X(q.p[0]), by = Y(q.p[1] - q.hp * 0.55);
        return <path key={`f${i}`} d={`M ${ax} ${ay} L ${ax + (bx - ax) * p} ${ay + (by - ay) * p}`} stroke="rgba(178,30,24,.9)" strokeWidth={3.5} fill="none" />;
      })}
    </svg>
  );
};

// a folha de gastos da viúva (3:2, como o portal por baixo dela): some durante o mergulho e deixa ver o escritório de Madri
const FOLHA_DISS: [number, number] = [258.18, 258.5];
const Folha: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  const NOW = useNow(); if (NOW < from) return null;
  const o = 1 - lin(NOW, FOLHA_DISS[0], FOLHA_DISS[1]), s = w / 300;
  return (
    <div style={{ width: w, height: h, position: "relative", opacity: o }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 300, height: 200, transform: `scale(${s})`, transformOrigin: "0 0", background: "linear-gradient(172deg, #fbf6e6, #ece1c4)",
        boxShadow: "inset 0 0 18px rgba(110,80,30,.25)" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 12, textAlign: "center", fontFamily: MAQ, fontWeight: 700, fontSize: 34, letterSpacing: 2, color: "#2a2018" }}>GASTOS</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 52, textAlign: "center", fontFamily: MAQ, fontSize: 17, letterSpacing: 2, color: "#5a3a1e" }}>LA VIUDA</div>
        <Regua x={24} y={80} w={252} e={1.2} />
        <Relleno x={26} y={92} w={248} n={5} lh={19} seed={31} />
      </div>
    </div>
  );
};

// =====================================================================================================================
// A · o escritório de Londres
// =====================================================================================================================
const londres4 = (limpa: boolean): Layer[] => {
  const L = BGP("prof/cen-casa-londres", DS_LON);
  if (!limpa) return L;
  // o fatiador pintou cópias atrás de objetos que estão em outra fatia; com a câmera andando elas apareciam em dobro:
  // uma 2ª máquina de escrever e papéis na p1 (atrás da mesa), um 2º abajur na p2 (canto de cima à direita), a estante
  // da esquerda repetida na p3. Recorte por máscara só neste capítulo (os arquivos das fatias não mudam).
  const corta: Record<number, string> = {
    1: "polygon(0 0, 100% 0, 100% 100%, 0 100%, 0 54.7%, 39.1% 54.7%, 39.1% 33.7%, 12.4% 33.7%, 12.4% 54.7%, 0 54.7%)",
    2: "polygon(0 0, 87.9% 0, 87.9% 29.3%, 100% 29.3%, 100% 100%, 0 100%)",
    3: "polygon(6.2% 0, 100% 0, 100% 100%, 0 100%, 0 41.5%, 6.2% 41.5%)",
  };
  return L.map((l, i) => (corta[i] ? { ...l, src: undefined, w: l.h * 1.5,
    html: <Img src={staticFile(DIR + l.src)} maxRetries={10} style={{ width: "100%", height: "100%", display: "block", clipPath: corta[i] }} /> } : l));
};
// a fatia da frente (tapete, cômoda, baú; d 6) some antes de a câmera chegar perto dela: senão sobe e tapa a fila
const someFrente = (L: Layer, cam: Key[]): Layer => (L.d > 6.5 ? L : { ...L, mv: (t) => ({ o: clamp((6 - camAt(cam, t)[3] - 1.6) / 0.8) }) });
const sala = (cam: Key[], a: number, b: number, limpa: boolean, extra: Layer[]) =>
  [...londres4(limpa).map((L) => someFrente(L, cam)), ...extra].flatMap((L) => longe(L, cam, a, b));

// gente (logo atrás da fatia do chão, d 12,73: a poltrona tapa quem passa por trás dela)
const PD = 13.0;
const JU = "c4-juan-dicta", JU_P = Wp(700, 705, PD), JU_HW = hpw(476, PD);
const JL = "c3-juan-llega", JL_HW = JU_HW * 1.1;          // o chapéu erguido sobe acima da cabeça
const JP = "c0-juan-presenta", JP_HW = JU_HW * 1.02;
const TO_P = Wp(1010, 712, PD), TA = "c0-tomas-anota", TA_HW = hpw(514, PD);
const TT = "c4-tomas-teclea", TT_HW = hpw(467, PD);
const JU_ENTRA: [number, number] = [202.63, 203.42], TO_ENTRA: [number, number] = [203.0, 203.78];
const T_JDITA = 204.3, T_TSENTA = 204.5, T_JAPRES = HITS4.ninguno;
const passo = (t: number, [t0, t1]: [number, number], dx: number, d: number) => {
  const u = clamp((t - t0) / (t1 - t0)), e = 1 - Math.pow(1 - u, 1.6), bob = u > 0 && u < 1 ? Math.abs(Math.sin(u * Math.PI * 5)) * 16 : 0;
  return { dx: ((1 - e) * dx * F) / d, dy: (-bob * F) / d };
};
const gente: Layer[] = [
  { ...Pg(JL, JU_P[0], JU_P[1], PD, JL_HW, { flip: true, life: 0 }), from: JU_ENTRA[0], to: T_JDITA, mv: (t) => passo(t, JU_ENTRA, Wp(1440, 0, PD)[0] - JU_P[0], PD) },
  { ...Pg(JU, JU_P[0], JU_P[1], PD, JU_HW, { life: 0.8 }), from: T_JDITA, to: T_JAPRES },
  { ...Pg(JP, JU_P[0], JU_P[1], PD, JP_HW, { life: 0.6 }), from: T_JAPRES },
  { ...Pg(TA, TO_P[0], TO_P[1], PD, TA_HW, { life: 0 }), from: TO_ENTRA[0], to: T_TSENTA, mv: (t) => passo(t, TO_ENTRA, Wp(1480, 0, PD)[0] - TO_P[0], PD) },
  { ...Pg(TT, TO_P[0], TO_P[1], PD, TT_HW, { life: 0.5 }), from: T_TSENTA },
];
const JU_FACE = face(JU, JU_P[0], JU_HW, JU_P[1]);
const PAPEL_TT = pt(TT, TO_P[0], 0.22, 0.36, TT_HW, TO_P[1]);  // a folha na máquina do Tomás

// as três fileiras (27 bonecos de papel diferentes, ninguém espelhado: todos tombam para a direita, em dominó)
const FILA_D = 12.6;
const FRENTE4 = ["pd-sargento", "pd-gales", "pd-marinero", "pd-secretaria", "pd-operador", "pd-primo", "pd-venezolano", "pd-wren", "pd-aviador"];
const MEIO4 = [MEIO[0], MEIO[1], MEIO[2], "pd-gerbers", MEIO[3], MEIO[4], MEIO[5], MEIO[6], MEIO[7]];
const FUNDO4 = [FUNDO[0], FUNDO[1], FUNDO[2], FUNDO[3], "pd-viuda", FUNDO[4], FUNDO[5], FUNDO[6], FUNDO[7]];
type B4 = { src: string; x: number; yF: number; hw: number; px: number; tom: number };
const fila = (srcs: string[], y: number, hp: number, x0: number, dx: number, tom: number): B4[] => srcs.map((src, i) => {
  const p = Wp(x0 + i * dx, y, FILA_D); return { src, x: p[0], yF: p[1], hw: hpw(hp, FILA_D), px: x0 + i * dx, tom };
});
const FR = fila(FRENTE4, 782, 150, 470, 87.5, 1), ME = fila(MEIO4, 752, 138, 440, 91, 0.88), FU = fila(FUNDO4, 724, 126, 452, 90, 0.78);
const VEN = FR[6];
const queda = (px: number): [number, number] => { const t0 = 229.03 + ((px - 430) / 760) * 0.72; return [t0, t0 + 0.28]; };
// a chamada: quem, quando, o rótulo (texto do roteiro) e o pouso da câmera
const CHAMADA = [
  { i: 0, t: 216.81, l1: "SARGENTO", l2: "estadounidense que habla de más", ch: 216.98, sai: 218.62, z: 6.5 },
  { i: 1, t: 218.95, l1: "NACIONALISTA", l2: "galés", ch: 219.0, sai: 219.98, z: 6.9 },
  { i: 2, t: 220.13, l1: "MARINERO", l2: "desertor", ch: 220.3, sai: 221.4, z: 6.4 },
  { i: 3, t: 221.69, l1: "SECRETARIA", l2: "del Ministerio de Guerra", ch: 221.75, sai: 223.48, z: 6.8 },
  { i: 4, t: 223.68, l1: "OPERADOR", l2: "de radio", ch: 223.82, sai: 224.86, z: 6.5 },
  { i: 5, t: 225.01, l1: "PRIMO", l2: "en Búfalo", ch: 225.15, sai: 226.02, z: 6.9 },
  { i: 6, t: 226.26, l1: "VENEZOLANO", l2: "estudió en Glasgow", ch: 226.36, sai: 227.6, z: 6.6 },
];
const T_FITA = 228.0;
const AVANCA = 20.7, AVANCA_S = 1.035;                    // o chamado desliza 12 px da pintura à frente
const chamado = (i: number) => CHAMADA.find((c) => c.i === i);
// os nove da frente saem da folha da máquina, um a um, e pousam na fila
const T_SAI0 = 207.08, T_SAI_DT = 0.13, VOO = 0.5;
const frenteLayers: Layer[] = FR.map((b, i) => {
  const t0 = T_SAI0 + i * T_SAI_DT, t1 = t0 + VOO, c = chamado(i);
  return bon4(b.src, b.x, b.yF, FILA_D, b.hw, { bal: c ? c.t : t1, cai: queda(b.px), tom: b.tom, fita: b === VEN ? T_FITA : undefined }, {
    from: t0,
    mv: (t) => {
      if (t < t1) { // da folha (pequeno) até o lugar na fila, em arco, girando
        const u = clamp((t - t0) / VOO), e = io(u), s = 0.22 + 0.78 * outC(u);
        const bx = PAPEL_TT[0] + (b.x - PAPEL_TT[0]) * e, by = PAPEL_TT[1] + (b.yF - PAPEL_TT[1]) * e - 260 * Math.sin(Math.PI * u);
        return { dx: ((bx - b.x) * F) / FILA_D, dy: ((by - b.yF + (b.hw * (1 - s)) / 2) * F) / FILA_D, s, rot: (1 - u) * (i % 2 ? 300 : -300) };
      }
      const k = c ? outC(lin(t, c.t, c.t + 0.25)) : 0;
      return { dy: ((k * AVANCA - (b.hw * (AVANCA_S - 1) * k) / 2) * F) / FILA_D, s: 1 + (AVANCA_S - 1) * k };
    },
  });
});
const T_FILAS = 209.6; // as outras duas fileiras chegam enquanto a câmera está no documento (de trás para a frente: a de trás desenha primeiro)
const filasLayers: Layer[] = [...FU, ...ME].map((b) => bon4(b.src, b.x, b.yF, FILA_D, b.hw, { cai: queda(b.px), tom: b.tom }, { from: T_FILAS }));
// o venezolano desenha por último: a fita «ACUÉRDATE» passa por cima da vizinha da direita
const bonecosSala = [...filasLayers, ...frenteLayers.filter((_, i) => FR[i] !== VEN), frenteLayers[FR.indexOf(VEN)]];
// pé e alto da cabeça do chamado depois de deslizar
const peChamado = (b: B4): V2 => [b.x, b.yF + AVANCA];
const topoChamado = (b: B4): V2 => [b.x, b.yF + AVANCA - b.hw * AVANCA_S];

// o mapinha da Europa pregado no quadro (portal da parte D): aparece enquanto a câmera está rente à fila
const CARD_D = 33.2, CARD_HP = 104, CARD = Wp(300, 108, CARD_D), T_CARD = 217.2;
const cardLayers: Layer[] = [
  H((w, h) => <div style={{ width: w, height: h, background: "#f4efe2", boxShadow: "0 4px 10px rgba(0,0,0,.5)" }} />, CARD[0], CARD[1], CARD_D + 0.02,
    ((CARD_HP * 1.5 + 14) * CARD_D) / F, ((CARD_HP + 14) * CARD_D) / F, { from: T_CARD }),
  portal("cen-mapa-europa", CARD[0], CARD[1], CARD_D, CARD_HP, { from: T_CARD }),
  H((w, h) => <div style={{ width: w, height: h, borderRadius: "50%", background: "radial-gradient(circle at 35% 35%, #ff7a6a, #a51410)" }} />,
    CARD[0], CARD[1] - ((CARD_HP / 2 + 3) * CARD_D) / F, CARD_D - 0.03, (9 * CARD_D) / F, (9 * CARD_D) / F, { from: T_CARD }),
];

// ---------------------------------------------------------------------------------------------------------------------
// B · o organograma (o mesmo enquadramento de cap0: 1120 px de largura centrado em (690, 448)); é pregado na parede
// enquanto a câmera sobe (a pintura do portal do capítulo 3 não o tem)
// ---------------------------------------------------------------------------------------------------------------------
const T_DOC: [number, number] = [208.78, 209.18];
const docMv = (t: number) => { const u = clamp((t - T_DOC[0]) / (T_DOC[1] - T_DOC[0])), b = t > T_DOC[1] ? Math.exp(-(t - T_DOC[1]) * 7) * Math.sin((t - T_DOC[1]) * 22) : 0;
  return { dy: (-(1 - outC(u)) * 520 * F) / DOC_D, rot: -6 * (1 - outC(u)) + 1.2 * b, o: clamp(u * 4) }; };
// posições do rótulo e do «27» calculadas sempre com a câmera do plano B (o plano seguinte compensa o empurrão do
// impacto e herda as mesmas posições de mundo)
const docLayers = (cam: Key[]): Layer[] => [
  H((w, h) => <Organigrama w={w} h={h} />, DOC_C[0], DOC_C[1], DOC_D, DOC_W, DOC_H, { from: T_DOC[0], mv: docMv }),
  H((w, h) => <Aneis w={w} h={h} />, DOC_C[0], DOC_C[1], DOC_D - 0.05, DOC_W, DOC_H, { from: T_ANEL }),
  Ttela("DOCUMENTO REAL", cam, 210.0, [1530, 560], DOC_D - 0.1, 52, 210.07, { color: "#f4ecd6", fontFamily: "Baloo", WebkitTextStroke: "8px #000", paintOrder: "stroke fill" }, 0, 216.5),
  Ttela("Archivos Nacionales británicos", cam, 210.0, [1530, 630], DOC_D - 0.1, 34, 211.13, { color: "#f4ecd6", fontFamily: "Baloo", WebkitTextStroke: "7px #000", paintOrder: "stroke fill" }, 0, 216.5),
  Ttela("27", cam, 214.6, [1530, 300], DOC_D - 0.1, 300, HITS4.veintisiete, { ...YELLOW, WebkitTextStroke: "14px #000" }, 0.32, 216.5),
];
const GARBO_T: V2 = [DOC_C[0] + ((647 - 639) / 1278) * DOC_W, DOC_C[1] + ((385 - 454) / 908) * DOC_H];

// ---------------------------------------------------------------------------------------------------------------------
// câmera A e B (um plano de 202,8 a 215,45; antes dele, 0,47 s com as fatias nítidas como no portal)
// ---------------------------------------------------------------------------------------------------------------------
const DUO: V2 = [175, -207];                                   // os dois da cintura para cima, a máquina acima da faixa da legenda
const ROW_WIDE: V2 = [62, 92];                                 // a sala inteira com as fileiras e as cabeças
const CAM_1: Key[] = [
  K(A4, [0, 0], 0, 0), K(203.05, [70, 40], 0.9, 0, "io"),
  ...segura(203.8, 204.12, [150, 28], 2.4, 0, "io"),           // «Garbo y Harris»: os dois de corpo inteiro
  ...segura(204.45, 204.82, [-300, -290], 8.5, 0, "o"),        // «se sientan»: o Juan dita (o Tomás senta fora do quadro)
  ...segura(205.35, 206.78, DUO, 6.4, 0, "io"),                // «a escribir. Ya no es un hombre solo»
  ...segura(207.12, 207.62, [PAPEL_TT[0] - 60, PAPEL_TT[1] + 40], 7.9, 0, "io"), // a folha da máquina: os bonecos saltam
  ...segura(208.2, 208.66, ROW_WIDE, 0.5, 0, "io"),            // «crecer»: a fila no chão
  ...segura(209.25, 211.95, DOC_T, Z_DOC, 0, "o"),             // o organograma inteiro, o rótulo
  ...segura(212.45, 214.05, GARBO_T, 26.2, 0, "io"),           // «Garbo, en el centro»
  ...segura(214.5, T_2 + 0.05, DOC_T, Z_DOC, 0, "io"),         // «alrededor, veintisiete»: as caixas, o «27»
];
const DOC_LAYERS = docLayers(CAM_1);
const room1 = (cam: Key[], a: number, b: number): Layer[] => [FONTES, ...sala(cam, a, b, true, [...gente, ...bonecosSala]), ...DOC_LAYERS];
// o primeiro meio segundo: as fatias nítidas e inteiras, iguais à pintura do portal do capítulo 3, sem poeira; o plano
// seguinte entra por dissolução de 0,3 s (só muda o desfoque de profundidade e a poeira)
const s1a: Shot = { a: A4, b: T_1B, fade: 0, focus: PD,
  layers: [FONTES, ...sala(CAM_1, A4, T_1B + 0.2, false, []).map((l) => ({ ...l, sharp: true })), ...gente], cam: CAM_1 };
const s1b: Shot = { a: T_1B, b: T_2, fade: 0.3, hits: [HITS4.veintisiete], atmos: { poeira: 16, seed: 41 },
  focus: (t) => kfoco(t, [[208.0, PD], [208.25, FILA_D], [208.7, FILA_D], [209.1, DOC_D]]),
  layers: room1(CAM_1, T_1B, T_2), cam: CAM_1 };

// ---------------------------------------------------------------------------------------------------------------------
// C · a chamada (215,45 → 229,5)
// ---------------------------------------------------------------------------------------------------------------------
const Z_DOC2 = zComp(DOC_D, Z_DOC, HITS4.veintisiete, T_2);
const CY_FILA = 330;                                           // o pé do chamado fica em ≈ 800 na tela (acima da legenda)
const alvoFila = (b: B4): V2 => [b.x, CY_FILA];
const VEN_T: V2 = [VEN.x + 30, 250], Z_VEN = 8.7;              // «Acuérdate de él»: mais perto, a fita no peito
const CAM_2: Key[] = [
  ...segura(T_2, 216.42, DOC_T, Z_DOC2, 0, "l"),
  ...CHAMADA.flatMap((c) => segura(c.ch, c.sai, alvoFila(FR[c.i]), c.z, 0, "io")),
  ...segura(227.95, 228.95, VEN_T, Z_VEN, 0, "io"),
  K(229.28, ROW_WIDE, 0.5, 0, "o"), K(T_3 + 0.05, ROW_WIDE, 0.5, 0, "l"),
];
const tagsChamada: Layer[] = CHAMADA.map((c, k) => {
  const b = FR[c.i], hpx = 92, fio = 22, w = rotuloW(c.l1, c.l2, hpx), tc = (c.ch + c.sai) / 2, top = proj(CAM_2, tc, topoChamado(b), FILA_D);
  const fim = k < CHAMADA.length - 1 ? CHAMADA[k + 1].t + 0.12 : HITS4.ninguno + 0.05;
  return Htela((ww, hh) => <Rotulo w={ww} h={hh} l1={c.l1} l2={c.l2} from={c.t} fio={(fio * hh) / hpx} />, CAM_2, tc, [top[0], top[1] - fio - hpx / 2], FILA_D - 0.05, w, hpx,
    { from: c.t, to: fim, mv: (t) => ({ o: 1 - lin(t, fim - 0.12, fim) }) });
});
const s2: Shot = { a: T_2, b: T_3, fade: 0, hits: [HITS4.ninguno], atmos: { poeira: 16, seed: 43 },
  focus: (t) => kfoco(t, [[216.45, DOC_D], [216.95, FILA_D]]),
  layers: [...room1(CAM_2, T_2, T_3), ...cardLayers.flatMap((L) => longe(L, CAM_2, T_2, T_3)), ...tagsChamada], cam: CAM_2 };
void peChamado;

// ---------------------------------------------------------------------------------------------------------------------
// D1 · os 27 no chão; «¿Por qué tantos?»: mergulho no mapinha pregado no quadro (229,5 → 231,3)
// ---------------------------------------------------------------------------------------------------------------------
const Z_W3 = zComp(FILA_D, 0.5, HITS4.ninguno, T_3);
const CAM_3: Key[] = [
  ...segura(T_3, 230.22, ROW_WIDE, Z_W3, 0, "l"),
  ...mergulho(230.22, T_MAPA, ROW_WIDE, Z_W3, CARD, CARD_D, CARD_HP, 10).slice(1),
];
const s3: Shot = { a: T_3, b: T_MAPA, fade: 0, atmos: { poeira: 16, seed: 43 },
  focus: (t) => kfoco(t, [[230.25, FILA_D], [230.9, CARD_D]]),
  layers: [FONTES, ...sala(CAM_3, T_3, T_MAPA, true, [...gente, ...bonecosSala, ...cardLayers]), ...DOC_LAYERS.slice(0, 2)], cam: CAM_3 };

// =====================================================================================================================
// D2 · o mapa (231,3 → 239,95): a rede, os cones, a culpa, «NUNCA DE GARBO»
// =====================================================================================================================
const MB_D = 19.85;                                            // bonecos e gente de pé na folha
const mw = (px: number, py: number, d: number): V2 => [((px - 1759) * d) / F, ((py - 1044) * d) / F]; // px da imagem do mapa → mundo (alinha com a folha em z = 0)
const MB_HP = 112, MB_HW = (MB_HP * MB_D) / F;                 // bonecos: 112 px com a câmera em z = 0
const LON_PX: V2 = [1826, 943], LIV_PX: V2 = [1607, 732], MAD_PX: V2 = [1553, 2176];
const JM_HW = (140 * MB_D) / F, JM_P = mw(LON_PX[0], LON_PX[1], MB_D);
type MB = { src: string; px: V2; t: number };
const MAPA_BON: MB[] = [
  { src: "pd-venezolano", px: [1511, 460], t: 231.62 },       // Glasgow
  { src: "pd-wren", px: [1560, 330], t: 231.78 },
  { src: "pd-secretaria", px: [1722, 622], t: 231.94 },
  { src: "pd-gerbers", px: LIV_PX, t: 232.1 },                // Liverpool
  { src: "pd-operador", px: [1720, 820], t: 232.26 },
  { src: "pd-aviador", px: [1840, 800], t: 232.42 },
  { src: "pd-gales", px: [1530, 880], t: 232.58 },
  { src: "pd-sargento", px: [1682, 990], t: 232.74 },
  { src: "pd-marinero", px: [1519, 1070], t: 232.9 },         // Plymouth
];
const I_GER = 3, I_MAR = 8;
const T_FIOS = 233.0, T_CONES: [number, number] = [233.62, 239.44], T_MAL = 236.63, T_CULPA = 237.32, T_NUNCA_TXT = 239.66;
const T_GER_TREME: [number, number] = [248.9, HITS4.muere], GER_CAI: [number, number] = [250.4, 250.68];
const mapaBon = (q: MB, i: number): Layer => {
  const p = mw(q.px[0], q.px[1], MB_D), ger = i === I_GER;
  return bon4(q.src, p[0], p[1], MB_D, MB_HW, {
    surge: q.t, fita: q.src === "pd-venezolano" ? T_FITA : undefined,
    bal: i === I_MAR ? T_CULPA + 0.25 : undefined, tremor: ger ? T_GER_TREME : undefined, cai: ger ? GER_CAI : undefined,
  }, { from: q.t });
};
const juanMapa: Layer = Pg(JU, JM_P[0], JM_P[1], MB_D, JM_HW, { life: 0.6, from: 231.45, mv: (t) => ({ s: pop(t, 231.45, 0.3) }) });
const MAR_P = mw(1519, 1070, MB_D), GER_P = mw(LIV_PX[0], LIV_PX[1], MB_D);
const JM_FACE = face(JU, JM_P[0], JM_HW, JM_P[1]);
const GBC: V2 = mw(1640, 700, MB_D);
const GER_FACE = face("pd-gerbers", GER_P[0], MB_HW, GER_P[1]);
const CAM_4: Key[] = [
  K(T_MAPA, [0, 0], 0, 0), ...segura(232.45, 233.5, GBC, -1.7, 0, "io"),        // a ilha inteira: a rede aparece
  K(235.42, [GBC[0] + 20, GBC[1] + 30], -0.9, 0, "l"),                           // «ve todo el país» (deriva lenta)
  ...segura(236.05, 237.05, [MAR_P[0] + 40, MAR_P[1] - 120], 9.0, 0, "io"),      // «si algo sale mal»: o marinheiro
  ...segura(237.45, 239.3, [MAR_P[0] + 30, MAR_P[1] - 230], 7.6, 0, "io"),       // «la culpa es de uno de ellos»
  K(239.64, [JM_FACE[0] + 70, JM_FACE[1] + 20], 12.2, 0, "o"), K(T_5 + 0.05, [JM_FACE[0] + 70, JM_FACE[1] + 20], 12.2, 0, "l"), // «Nunca de Garbo»
];
const tagGarbo = (cam: Key[], tc: number, from: number, to?: number): Layer =>
  etiqueta("GARBO", cam, tc, [proj(cam, tc, JM_FACE, MB_D)[0] + 230, proj(cam, tc, JM_FACE, MB_D)[1] + 60], MB_D - 0.03, 46, from, [-150, 0], to !== undefined ? { to } : {});
const redeLayer: Layer = H((w, h) => <Rede w={w} h={h} de={LON_PX} pts={MAPA_BON.map((q) => ({ p: q.px, hp: MB_HP }))} fios={T_FIOS} cones={T_CONES} culpa={{ i: I_MAR, t: T_MAL }} />,
  mw(REDE_BOX.x0 + REDE_BOX.w / 2, 0, 19.92)[0], mw(0, REDE_BOX.y0 + REDE_BOX.h / 2, 19.92)[1], 19.92, (REDE_BOX.w * 19.92) / F, (REDE_BOX.h * 19.92) / F, { from: T_FIOS, to: T_CONES[1] + 0.35 });
const mapaComum = (cam: Key[]): Layer[] => [FONTES, ...mapa("mapa-europa"), juanMapa, ...MAPA_BON.map(mapaBon)];
const s4: Shot = { a: T_MAPA, b: T_5, fade: 0, hits: [HITS4.nunca], focus: MB_D,
  layers: [...mapaComum(CAM_4), redeLayer,
    T("¿POR QUÉ TANTOS?", mw(1060, 330, 19.9)[0], mw(1060, 330, 19.9)[1], 19.9, 60, 232.1, SIGN, 0.4, 235.5),
    Htela((w, h) => <Culpa w={w} h={h} from={T_CULPA} />, CAM_4, 238.3, [proj(CAM_4, 238.3, MAR_P, MB_D)[0], proj(CAM_4, 238.3, MAR_P, MB_D)[1] - 330], MB_D - 0.05, 300, 300, { from: T_CULPA, to: 239.62 }),   // a rede e a culpa somem no impacto do «Nunca»: o letreiro escreve sozinho
    tagGarbo(CAM_4, 233.0, 231.75, 236.0),
    Ttela("NUNCA DE GARBO", CAM_4, 239.8, [960, 150], MB_D - 0.06, 66, T_NUNCA_TXT, GOLD, 0.38, 240.85)], cam: CAM_4 };

// =====================================================================================================================
// E · Liverpool, o jornal, Madri (239,95 → 258,65)
// =====================================================================================================================
const Z_J5 = zComp(MB_D, 12.2, HITS4.nunca, T_5);
const LIV_LAB = mw(1655, 680, 19.88);
const BARCOS = Array.from({ length: 7 }, (_, i) => ({ t0: 245.05 + i * 0.3, lado: (i % 3) * 16 - 16 }));
const ROTA: V2[] = [[1600, 744], [1478, 742], [1418, 640], [1400, 470]];
const naRota = (u: number): V2 => {
  const seg = Math.min(2, Math.floor(u * 3)), v = u * 3 - seg, a = ROTA[seg], b = ROTA[seg + 1];
  return [a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v];
};
const barcoLayers: Layer[] = BARCOS.map((bc, i) => {
  const d = 19.87, base = mw(ROTA[0][0], ROTA[0][1], d), hh = (34 * d) / F, ww = hh * 2.2;
  return H((w, h) => <Barco w={w} h={h} />, base[0], base[1] - hh / 2, d, ww, hh, {
    from: bc.t0, to: bc.t0 + 2.9,
    mv: (t) => { const u = clamp((t - bc.t0) / 2.6), q = naRota(u), p = mw(q[0], q[1] + bc.lado * 0.4, d); return { dx: ((p[0] - base[0]) * F) / d, dy: ((p[1] - base[1]) * F) / d, o: clamp((t - bc.t0) / 0.15) * (1 - lin(t, bc.t0 + 2.6, bc.t0 + 2.9)), s: 0.9 + 0.1 * Math.sin(t * 3 + i) }; },
  });
});
const GER_DEITADO: V2 = [GER_P[0] + MB_HW * 0.45, GER_P[1] - MB_HW * 0.18];
const CAM_5: Key[] = [
  ...segura(T_5, 240.82, [JM_FACE[0] + 70, JM_FACE[1] + 20], Z_J5, 0, "l"),
  ...segura(241.6, 243.3, [GER_FACE[0] + 60, GER_FACE[1] + 40], 11.2, 0, "io"), // «"muere" William Gerbers»
  ...segura(243.85, 244.5, [GER_P[0] + 40, GER_P[1] - 150], 8.6, 0, "io"),      // «Vivía en Liverpool»
  ...segura(245.2, 247.95, mw(1500, 670, MB_D), 6.0, 0, "io"),                  // a frota sai do porto
  ...segura(248.55, 250.3, [GER_FACE[0] + 50, GER_FACE[1] + 50], 12.0, 0, "io"), // «La excusa: estaba enfermo»
  K(250.55, GER_DEITADO, 12.6, 0, "o"), K(T_6 + 0.05, GER_DEITADO, 12.6, 0, "l"), // «"muere"»
];
const s5: Shot = { a: T_5, b: T_6, fade: 0, hits: [HITS4.muere], focus: MB_D,
  layers: [...mapaComum(CAM_5), ...barcoLayers,
    Ttela("NUNCA DE GARBO", CAM_4, 239.8, [960, 150], MB_D - 0.06, 66, T_NUNCA_TXT, GOLD, 0.38, 240.85),
    etiqueta("WILLIAM GERBERS", CAM_5, 242.5, [proj(CAM_5, 242.5, GER_FACE, MB_D)[0] + 300, proj(CAM_5, 242.5, GER_FACE, MB_D)[1] + 40], MB_D - 0.03, 50, 242.04, [-160, 10], { to: 243.72 }),   // sai antes do «LIVERPOOL», que nasce no mesmo lugar
    Ttela("LIVERPOOL", CAM_5, 244.2, [proj(CAM_5, 244.2, LIV_LAB, 19.88)[0] + 150, proj(CAM_5, 244.2, LIV_LAB, 19.88)[1] - 40], 19.88, 44, 243.79, SIGN, 0.35, 248.0),
    etiqueta("ENFERMO", CAM_5, 249.4, [proj(CAM_5, 249.4, GER_FACE, MB_D)[0] + 250, proj(CAM_5, 249.4, GER_FACE, MB_D)[1] - 10], MB_D - 0.03, 52, 248.92, [-110, 30], { to: 250.37 })], cam: CAM_5 };

// o jornal do capítulo 0 (a mesma camada, com «PÁGINA RECONSTRUIDA»), deslocado no tempo: o rótulo entra em 253,25, o
// lápis circula em «esquela» (253,54–253,94) e o recorte se solta em «recorte» (255,25)
const PG_SHIFT = 249.8, PG_FROM = Math.round(PG_SHIFT * 30);
const PGD = 19.8, PG_PX = 560, PGW4 = (PG_PX * PGD) / F, PGH4 = PGW4 * (PG_H / PG_W);
const PG_C4 = mw(1180, 770, PGD);
const pg4 = (u: number, v: number): V2 => [PG_C4[0] + (u / PG_W - 0.5) * PGW4, PG_C4[1] + (v / PG_H - 0.5) * PGH4];
const T_PG: [number, number] = [251.05, 251.5], T_SOLTA4 = 5.45 + PG_SHIFT;
const pgMv = (t: number) => { const u = clamp((t - T_PG[0]) / (T_PG[1] - T_PG[0])), b = t > T_PG[1] ? Math.exp(-(t - T_PG[1]) * 9) * Math.abs(Math.sin((t - T_PG[1]) * 20)) * 60 : 0;
  return { dy: ((-(1 - u * u) * 1700 - b) * F) / PGD, rot: -9 * (1 - u), o: clamp(u * 5) }; };
const paginaLayer: Layer = H((w, h) => <div style={{ width: w, height: h, overflow: "hidden" }}><Sequence from={PG_FROM} layout="none"><Pagina w={w} h={h} /></Sequence></div>,
  PG_C4[0], PG_C4[1], PGD, PGW4, PGH4, { from: T_PG[0], mv: pgMv });
// o recorte que voa da página à mão do alemão em Madri
const ALE = "c0-aleman-lee", ALE_HW = (150 * MB_D) / F, ALE_P = mw(MAD_PX[0], MAD_PX[1], MB_D);
const ALE_MAO = pt(ALE, ALE_P[0], 0.807, 0.251, ALE_HW, ALE_P[1]);
const RC4_C = pg4(670 + RC_W / 2, 160 + RC_Y0 + RC_H / 2), RC4_W = (RC_W / PG_W) * PGW4, RC4_H = (RC_H / PG_W) * PGW4;
const MAO_W = 0.2 * ALE_HW * asp(ALE) * 1.04, T_POUSA4 = 256.2;
const RCD = 19.7;
const RecorteVoa: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), sk = -16 * lin(NOW, T_POUSA4 - 0.25, T_POUSA4);
  return <div style={{ width: w, height: h, transform: `skewX(${sk}deg)` }}><div style={{ transform: `scale(${w / RC_W})`, transformOrigin: "0 0" }}><Recorte /></div></div>;
};
const recorteVoo: Layer = H((w, h) => <RecorteVoa w={w} h={h} />, RC4_C[0], RC4_C[1], RCD, RC4_W, RC4_H, {
  from: T_SOLTA4,
  mv: (t) => {
    const u = clamp((t - T_SOLTA4) / (T_POUSA4 - T_SOLTA4)), e = io(u);
    const x = RC4_C[0] + (ALE_MAO[0] - RC4_C[0]) * e, y = RC4_C[1] + (ALE_MAO[1] - RC4_C[1]) * e;
    const s = Math.exp(Math.log(MAO_W / RC4_W) * outC(u)) * (1 + 0.9 * Math.sin(Math.PI * u));
    return { dx: ((x - RC4_C[0]) * F) / RCD, dy: ((y - RC4_C[1]) * F) / RCD, s, rot: -10 * Math.sin(Math.PI * u) };
  },
});
const alemanMapa: Layer = Pg(ALE, ALE_P[0], ALE_P[1], MB_D, ALE_HW, { life: 0, from: 254.0 });
// no fim do mergulho a câmera chega a ≈ 1 da folha: quem está de pé some antes (dissolução curta) em vez de sumir seco
const T_SOME: [number, number] = [258.3, 258.47];
const someNoFim = (L: Layer): Layer => ({ ...L, mv: (t) => { const m = L.mv?.(t) ?? {}; return { ...m, o: (m.o ?? 1) * (1 - lin(t, T_SOME[0], T_SOME[1])) }; } });
// a viúva entra em Madri (na mesa do alemão, como no capítulo 0) com a folha de gastos; o recorte real do organograma
const VIU_P = mw(1662, 2180, MB_D), T_VIU: [number, number] = [257.3, 257.62];
const viudaMapa: Layer = bon4("pd-viuda", VIU_P[0], VIU_P[1], MB_D, MB_HW, {}, { from: T_VIU[0], mv: (t) => ({ dx: ((1 - outC(lin(t, T_VIU[0], T_VIU[1]))) * 520 * F) / MB_D }) });
const FOLHA_D = 19.76, FOLHA_HP = 62, FOLHA_C = mw(1606, 2228, FOLHA_D), T_FOLHA: [number, number] = [257.55, 257.85];
const folhaMv = (t: number) => { const u = clamp((t - T_FOLHA[0]) / (T_FOLHA[1] - T_FOLHA[0])); const k = 1 - outC(u); return { dx: (k * 160 * F) / FOLHA_D, dy: (k * 320 * F) / FOLHA_D, rot: 12 * k, o: clamp(u * 5) }; }; // entra por baixo, onde o mapa está vazio (de cima cruzava o rosto do alemão)
const RET_P = mw(1372, 2104, 19.84), T_RET = 256.38;
const MAD_T: V2 = mw(1528, 2140, MB_D), Z_MAD = 12.0;
const Z_G6 = zComp(MB_D, 12.6, HITS4.muere, T_6);
const PG_LER: V2 = pg4(645, 335), PG_TODA: V2 = pg4(500, 640), MEIO_JP: V2 = mw(1470, 800, MB_D);
const CAM_6: Key[] = [
  ...segura(T_6, 251.02, GER_DEITADO, Z_G6, 0, "l"),
  ...segura(251.85, 252.55, PG_TODA, 6.4, 0, "io"),           // a página cai no mapa: «un periódico de verdad»
  ...segura(253.2, 254.4, PG_LER, 15.7, 0, "io"),              // «publique su esquela»: o rótulo, o círculo a lápis
  ...segura(254.95, 255.32, MEIO_JP, 0.4, 0, "io"),            // «Y Garbo manda el recorte»: Garbo e a página
  ...segura(T_POUSA4, 257.92, MAD_T, Z_MAD, 0, "io"),          // «a Madrid. Meses después, la viuda…»
  ...mergulho(257.92, ULT, MAD_T, Z_MAD, FOLHA_C, FOLHA_D, FOLHA_HP, 9).slice(1),
];
const s6: Shot = { a: T_6, b: B4, fade: 0, focus: (t) => kfoco(t, [[253.0, MB_D], [253.2, PGD], [254.5, PGD], [254.9, MB_D]]),
  layers: [FONTES, ...mapa("mapa-europa"),
    ...[juanMapa, ...MAPA_BON.map(mapaBon), paginaLayer, alemanMapa, recorteVoo, viudaMapa,
      tagGarbo(CAM_6, 255.1, 254.51, 255.9),
      Ttela("MADRID", CAM_6, 257.0, [proj(CAM_6, 257.0, RET_P, 19.84)[0], proj(CAM_6, 257.0, RET_P, 19.84)[1] - 205], 19.88, 46, 255.73, SIGN, 0.35),
      H((w, h) => <Retazo w={w} h={h} from={T_RET} />, RET_P[0], RET_P[1], 19.84, (236 * 19.84) / F, (236 * 19.84 * (RZ.h / RZ.w + 0.1)) / F, { from: T_RET }),
      Ttela("DOCUMENTO REAL", CAM_6, 257.0, [proj(CAM_6, 257.0, RET_P, 19.84)[0], proj(CAM_6, 257.0, RET_P, 19.84)[1] + 185], 19.83, 34, T_RET + 0.25,
        { color: "#f4ecd6", fontFamily: "Baloo", WebkitTextStroke: "6px #000", paintOrder: "stroke fill" }),
      etiqueta("LA VIUDA", CAM_6, 257.6, [proj(CAM_6, 257.6, face("pd-viuda", VIU_P[0], MB_HW, VIU_P[1]), MB_D)[0] + 210, proj(CAM_6, 257.6, face("pd-viuda", VIU_P[0], MB_HW, VIU_P[1]), MB_D)[1] - 20], MB_D - 0.03, 46, 257.5, [-110, 25]),
    ].map(someNoFim).flatMap((L) => longe(L, CAM_6, T_6, B4)),
    portal("cen-oficina-madrid", FOLHA_C[0], FOLHA_C[1], FOLHA_D, FOLHA_HP, { from: T_FOLHA[0], mv: folhaMv }),
    H((w, h) => <Folha w={w} h={h} from={T_FOLHA[0]} />, FOLHA_C[0], FOLHA_C[1], FOLHA_D - 0.01, (FOLHA_HP * 1.5 * (FOLHA_D - 0.01)) / F, (FOLHA_HP * (FOLHA_D - 0.01)) / F,
      { from: T_FOLHA[0], mv: (t) => { const m = folhaMv(t); return { ...m, dx: (m.dx * FOLHA_D) / (FOLHA_D - 0.01), dy: (m.dy * FOLHA_D) / (FOLHA_D - 0.01) }; } })], cam: CAM_6 };

export const SHOTS: Shot[] = [s1a, s1b, s2, s3, s4, s5, s6];
export const CARDS: Card[] = [];
void Z_J5; void JL; void JU_FACE; void lin; void esc;
