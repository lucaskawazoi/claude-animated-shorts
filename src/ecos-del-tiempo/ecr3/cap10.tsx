import "./medidas";
// Capítulo 10 do ECR3 «Garbo» («lo que quería oír», 641,57 → 710,00 s; a voz acaba em 706,81 e de 692,0 a 710,0 é a tela
// final). Um lugar só, a mesa do arquivo da série (o cap. 9 chega mergulhando num portal dela, câmera em [0, 0]), e o Juan de
// pé atrás da mesa, mexendo nos papéis que complicam a história:
// A · ele sobe de trás da mesa, orgulhoso, e cai na mesa a manchete «ENGAÑÓ A HITLER Y SALVÓ EL DÍA D», «LA VERSIÓN FAMOSA»;
//     dois contornos vazios, «1» e «2» (IMPACTO em «papeles»);
// B · o papel 1 cai no contorno 1: a transcrição da página do serviço secreto britânico (que o chama «the greatest double
//     agent»), a frase de Calais grifada; no mapa pequeno ao lado, a seta vermelha para Calais e, por baixo, outra igual, mais
//     velha: «DESDE EL PRINCIPIO» (IMPACTO em «principio»); a nota em espanhol;
// C · o papel 2 cai no contorno 2: «CITA · ABC, 1984», a frase escrita com a voz, o Juan tapa os ouvidos; «BULO = mentira»;
// D · a virada: o Juan estende um boneco de papel «CALAIS» a uma sombra de costas («HITLER»), que já segura um igual: «=»
//     (IMPACTO em «confirmó»);
// E · os 27 se levantam na mesa; a conta do capítulo 0 desce no espeto; IMPACTO em «pagó»: o maço bate na mesa, «PAGADO»,
//     «PESETAS», «27»; «CUÉNTASELO A ALGUIEN» pendurada na conta; 26 caem para trás e só o Gerbers fica de pé;
// F · a pergunta escrita, nada se mexe;
// G · tela final (692,0 → 710,0, câmera travada, metade direita escura e livre para o YouTube): o Gerbers tomba, a cabeça
//     falsa de Alcatraz (foto real do FBI) cai ao lado, «ALCATRAZ, 1962», a seta para a direita em 705,3.
// Nenhum símbolo nazista; Hitler é só a palavra escrita (manchete, transcrição, etiqueta da sombra).
// Ver ../../../../../videos/ecos-camadas/MONTAGEM.md e ecr3-garbo/PLANO.md (Capítulo 10).
import React from "react";
import { Img, staticFile } from "remotion";
import { camAt } from "../../ponzi/motor";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { BGP, F, K, O, YELLOW, LABEL, clamp, outC } from "../kit";
import { PX, Wp, pt, Pg, H, useNow, lin, SIGN, nitido } from "../camadas";
import type { V2 } from "../camadas";
import type { Card } from "../evidencias";
import { DIR, asp, io, proj, esc, pop, kfoco, hud, Ttela, Htela, longe, FONTES, PAPEL, TINTA, SERIF, MAQ, Relleno, Regua, etiqueta, Etiqueta, Cuenta, CU_W, CU_H,
  anguloQueda, FUNDO, MEIO, FRENTE } from "./cap0";
import MAPAS from "./mapas.json";

// ---------------------------------------------------------------------------------------------------------------------
// tempo, lugar, câmera
// ---------------------------------------------------------------------------------------------------------------------
const A = 641.57, B = 710.0, T_FIM = 692.0;
const HITS = { papeles: 646.32, principio: 655.95, confirmo: 678.71, pago: 682.58 };
const DS = [40, 33.61, 11.86, 8.33, 6]; // cen-archivo-mesa (veio do ECR2)
const DD = 7.95;  // papéis em pé na mesa (à frente da fatia do mapa, 8,33)
const DJ = 14;    // o Juan, de pé atrás da mesa (a borda de trás da mesa, fatia 11,86, esconde as pernas)
const pw = (p: number, d: number) => (p * PX * d) / F; // px da pintura → mundo na profundidade d
type Q = { c: V2; z: number };
// enquadra o ponto (px, py) da pintura na profundidade d com `larg` px dessa profundidade na largura do quadro
const cq = (px: number, py: number, d: number, larg: number): Q => ({ c: Wp(px, py, d), z: d - (PX * d * larg) / 1920 });
// põe o ponto de mundo w (profundidade d) no ponto (sx, sy) da tela, com a câmera em z
const naTela = (w: V2, d: number, sx: number, sy: number, z: number): Q => { const k = (d - z) / F; return { c: [w[0] - (sx - 960) * k, w[1] - (sy - 540) * k], z }; };
const dz = (q: Q, z: number, x = 0, y = 0): Q => ({ c: [q.c[0] + x, q.c[1] + y], z: q.z + z });
const KQ = (t: number, q: Q, e?: Key[5]): Key => K(t, q.c, q.z, 0, e);
const pousa = (t0: number, t1: number, q: Q, e: Key[5] = "io", q2?: Q): Key[] => [KQ(t0, q, e), KQ(t1, q2 ?? q, "l")];

// ---------------------------------------------------------------------------------------------------------------------
// o Juan atrás da mesa (sobe no começo, sai em 681,65 enquanto a câmera está na conta)
// ---------------------------------------------------------------------------------------------------------------------
const J_HP = 600, J_PX = 880, J_PY = 840;                       // altura e pés em px da pintura (a cintura cai na borda da mesa)
const JHW = pw(J_HP, DJ), JW: V2 = Wp(J_PX, J_PY, DJ);
const JO = "c10-juan-ofrece-papel";
const T_SOBE = 642.1, T_SAI = 681.65;
// troca de pose na palavra: orgulhoso (a versão famosa) → sério («deja escapar») → tapa os ouvidos («desconfió») → oferece o
// boneco («Quizá») → apresenta os 27 («Lo que nadie discute»)
const J_SWAP: [number, string][] = [[653.52, "c8-juan-serio.png"], [666.41, "c1-juan-harto.png"], [673.82, JO + ".png"], [680.43, "c0-juan-presenta.png"]];
// parado enquanto um texto se escreve ao lado dele, e na virada (o «CALAIS» do boneco é uma camada à parte)
const jParado = (t: number) => (t > 643.1 && t < 645.2) || (t > 667.1 && t < 672.5) || (t > 673.7 && t < 680.5);
const juan: Layer = { ...Pg("c0-juan-presenta", JW[0], JW[1], DJ, JHW, { life: 0, shadow: false }), swap: J_SWAP, from: T_SOBE, to: T_SAI + 0.5,
  mv: (t) => {
    const up = 520 * (1 - outC(lin(t, T_SOBE, T_SOBE + 0.5))) + 560 * io(lin(t, T_SAI, T_SAI + 0.45));
    const v = jParado(t) ? 0 : 1;
    return { dy: up, rot: v * 1.0 * Math.sin(t * 2.6 + 0.4), s: 1 + v * 0.01 * Math.sin(t * 5.2 + 0.4) };
  } };
// o boneco de papel na mão dele (medido no recorte: corpo em 0,893 × 0,40 da imagem; 0,148 da altura)
const JDOLL: V2 = pt(JO, JW[0], 0.893, 0.398, JHW, JW[1]), JDOLL_H = 0.148 * JHW;
const Calais: React.FC<{ w: number; h: number; fs: number }> = ({ w, h, fs }) => (
  <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
    <div style={{ fontFamily: "Caveat", fontWeight: 700, fontSize: fs, color: "#c81e1e", transform: "rotate(-9deg)", whiteSpace: "nowrap", letterSpacing: 1 }}>CALAIS</div>
  </div>
);
const calaisJuan: Layer = H((w, h) => <Calais w={w} h={h} fs={h * 0.62} />, JDOLL[0], JDOLL[1], DJ - 0.02, JDOLL_H * 0.9, JDOLL_H * 0.32, { from: 673.82, to: 680.43 });

// ---------------------------------------------------------------------------------------------------------------------
// A · a manchete famosa e os dois contornos vazios
// ---------------------------------------------------------------------------------------------------------------------
const MN_W = 600, MN_H = 480;
const MAN_C: V2 = Wp(520, 610, DD), MAN_W = pw(300, DD), MAN_H = pw(240, DD);
const Manchete: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  const l1 = lin(NOW, 643.25, 644.0), l2 = lin(NOW, 644.09, 645.1), q = lin(NOW, 647.59, 647.95), lab = pop(NOW, 642.26, 0.3);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: MN_W, height: MN_H, transform: `scale(${w / MN_W})`, transformOrigin: "0 0",
        background: `linear-gradient(172deg, #f0e7d0, ${PAPEL} 55%, #dcd0b2)`, boxShadow: "0 8px 20px rgba(0,0,0,.45), inset 0 0 50px rgba(110,80,30,.25)" }}>
        <Regua x={24} y={34} w={552} e={2} /><Regua x={24} y={40} w={552} e={1} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 58, textAlign: "center", fontFamily: SERIF, fontWeight: 700, fontSize: 56, lineHeight: "66px", color: TINTA, whiteSpace: "nowrap" }}>
          <div style={{ clipPath: `inset(-10% ${(1 - l1) * 100}% -10% -10%)` }}>ENGAÑÓ A HITLER</div>
          <div style={{ clipPath: `inset(-10% ${(1 - l2) * 100}% -10% -10%)` }}>Y SALVÓ EL DÍA D</div>
        </div>
        <Regua x={24} y={206} w={552} e={1.5} />
        <Relleno x={24} y={226} w={170} n={12} seed={51} />
        <Relleno x={214} y={226} w={170} n={12} seed={52} />
        <Relleno x={404} y={226} w={170} n={12} seed={53} />
        {q > 0 ? <div style={{ position: "absolute", left: 524, top: 106, fontFamily: "Caveat", fontWeight: 700, fontSize: 78, color: "#c81e1e",
          clipPath: `inset(-20% ${(1 - q) * 100}% -20% -20%)`, transform: "rotate(8deg)" }}>¿?</div> : null}
        {/* o rótulo é nosso, não do jornal */}
        {lab > 0.01 ? <div style={{ position: "absolute", left: 300, top: -34, transform: `translate(-50%, 0) rotate(-2.5deg) scale(${lab})`, background: "#fbf7ea",
          border: "3px solid #8a1f14", padding: "4px 18px 2px", fontFamily: MAQ, fontWeight: 700, fontSize: 30, letterSpacing: 2, color: "#8a1f14", whiteSpace: "nowrap",
          boxShadow: "0 3px 6px rgba(0,0,0,.3)" }}>LA VERSIÓN FAMOSA</div> : null}
      </div>
    </div>
  );
};
// papel que cai em pé na mesa (de cima, girando um pouco) e para reto
const cai = (t: number, t0: number, t1: number, rot0: number, rotF = 0, alto = 900) => {
  const u = clamp((t - t0) / (t1 - t0)), b = t > t1 ? Math.exp(-(t - t1) * 10) * Math.abs(Math.sin((t - t1) * 24)) * 18 : 0;
  return { dy: -alto * (1 - u * u) - b, rot: rot0 * (1 - u) + rotF };
};
// os papéis serviram às falas: deitam no tampo (giram para trás e somem) quando a câmera sobe para o Juan («Quizá»)
const T_DEITA_P = 673.85, T_PAPEIS_SAEM = 674.35;
const Deita: React.FC<{ w: number; h: number; t0: number; children: React.ReactNode }> = ({ w, h, t0, children }) => {
  const NOW = useNow(), f = io(lin(NOW, t0, t0 + 0.3)), ax = 88 * f;
  if (ax > 87.5) return null;
  return <div style={{ width: w, height: h, transformOrigin: "50% 100%", transform: f > 0 ? `perspective(${(h * 3).toFixed(0)}px) rotateX(${ax.toFixed(2)}deg)` : undefined,
    filter: f > 0 ? `brightness(${(1 - 0.3 * f).toFixed(3)})` : undefined }}>{children}</div>;
};
const manchete: Layer = H((w, h) => <Deita w={w} h={h} t0={T_DEITA_P}><Manchete w={w} h={h} /></Deita>, MAN_C[0], MAN_C[1], DD, MAN_W, MAN_H, { from: 642.05, to: T_PAPEIS_SAEM, mv: (t) => cai(t, 642.05, 642.38, 9, -1.5) });
// contornos a lápis onde os dois papéis vão cair
const Contorno: React.FC<{ w: number; h: number; n: string; from: number }> = ({ w, h, n, from }) => {
  const NOW = useNow(), k = pop(NOW, from, 0.3);
  return (
    <div style={{ width: w, height: h, transform: `scale(${k})`, border: `${w * 0.012}px dashed rgba(240,232,214,.85)`, borderRadius: w * 0.03, boxSizing: "border-box",
      display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(20,14,8,.25)" }}>
      <div style={{ fontFamily: "Baloo", fontSize: Math.min(w, h) * 0.6, color: "rgba(244,236,214,.92)", textShadow: `0 ${h * 0.008}px ${h * 0.02}px rgba(0,0,0,.6)` }}>{n}</div>
    </div>
  );
};
const P1_C: V2 = Wp(815, 610, DD), P1_W = pw(300, DD), P1_H = pw(370, DD);
const P2_C: V2 = Wp(1110, 590, DD), P2_W = pw(300, DD), P2_H = pw(210, DD);
const T_P1 = 649.1, T_P2 = 659.85;
const contornos: Layer[] = [
  H((w, h) => <Contorno w={w} h={h} n="1" from={646.02} />, P1_C[0], P1_C[1], DD + 0.02, P1_W, P1_H, { from: 646.02, to: T_P1 + 0.4 }),
  H((w, h) => <Contorno w={w} h={h} n="2" from={HITS.papeles} />, P2_C[0], P2_C[1], DD + 0.02, P2_W, P2_H, { from: HITS.papeles, to: T_P2 + 0.4 }),
];

// ---------------------------------------------------------------------------------------------------------------------
// B · o papel 1: transcrição da página do serviço secreto britânico (texto do site do MI5, «Agent GARBO», lido na captura do
// web.archive.org de 26/08/2026), a frase de Calais grifada; o mapa pequeno com as duas setas
// ---------------------------------------------------------------------------------------------------------------------
const TR_W = 500, TR_H = 600;
const PARENT = "(which Hitler had thought was the most likely arrival point all along).".split(" ");
const Transcripcion: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  const ouro = lin(NOW, 651.49, 651.85), marca = lin(NOW, 654.95, 655.75), anel = lin(NOW, 654.91, 655.15);
  const n1 = lin(NOW, 656.85, 657.75), n2 = lin(NOW, 658.2, 659.15);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: TR_W, height: TR_H, transform: `scale(${w / TR_W})`, transformOrigin: "0 0",
        background: "linear-gradient(174deg, #f8f4e8, #ece4cf)", boxShadow: "0 8px 20px rgba(0,0,0,.45)" }}>
        <div style={{ position: "absolute", left: 24, top: 16, fontFamily: MAQ, fontWeight: 700, fontSize: 24, letterSpacing: 2, color: "#8a1f14" }}>TRANSCRIPCIÓN</div>
        <div style={{ position: "absolute", left: 24, top: 46, fontFamily: MAQ, fontSize: 17, color: "#5a1a12" }}>página del servicio secreto británico</div>
        <Regua x={24} y={72} w={452} e={1.5} />
        <div style={{ position: "absolute", left: 24, top: 82, fontFamily: SERIF, fontWeight: 700, fontSize: 34, color: TINTA }}>Agent GARBO</div>
        <div style={{ position: "absolute", left: 24, top: 126, fontFamily: SERIF, fontStyle: "italic", fontSize: 19, color: TINTA, whiteSpace: "nowrap" }}>
          'The greatest double agent of the Second World War'
          <div style={{ position: "absolute", left: 0, bottom: -5, height: 4, width: `${ouro * 100}%`, background: "#c9962a", borderRadius: 2 }} />
        </div>
        <div style={{ position: "absolute", left: 24, top: 168, width: 452, fontFamily: SERIF, fontSize: 21, lineHeight: "29px", color: TINTA }}>
          …to persuade the Germans that the invasion force would actually land much further to the north, in the area of the{" "}
          <span style={{ whiteSpace: "nowrap", borderRadius: "45%", boxShadow: anel > 0 ? `0 0 0 ${3 * anel}px rgba(200,30,30,.9)` : undefined, padding: "0 4px" }}>Pas de Calais</span>{" "}
          {PARENT.map((p, i) => <span key={i} style={{ background: marca > i / PARENT.length ? "rgba(255,222,60,.78)" : undefined }}>{p}{i < PARENT.length - 1 ? " " : ""}</span>)}
        </div>
        <div style={{ position: "absolute", left: 30, top: 332, fontFamily: "Caveat", fontWeight: 700, fontSize: 34, lineHeight: "40px", color: "#b3121b", whiteSpace: "nowrap" }}>
          <div style={{ clipPath: `inset(-20% ${(1 - n1) * 100}% -20% -5%)` }}>= donde Hitler creía</div>
          <div style={{ clipPath: `inset(-20% ${(1 - n2) * 100}% -20% -5%)`, paddingLeft: 18 }}>más probable la invasión</div>
        </div>
        <Relleno x={24} y={440} w={452} n={7} lh={20} seed={62} />
      </div>
    </div>
  );
};
const papel1: Layer = H((w, h) => <Deita w={w} h={h} t0={T_DEITA_P + 0.05}><Transcripcion w={w} h={h} /></Deita>, P1_C[0], P1_C[1], DD - 0.01, P1_W, P1_H, { from: T_P1, to: T_PAPEIS_SAEM, mv: (t) => cai(t, T_P1, T_P1 + 0.33, -8, 1) });
// o mapa pequeno: um recorte do mesmo contorno real (mapa-europa.jpg), os lugares tirados de mapas.json
const MP = { x0: 1600, y0: 800, w: 560, h: 440 };
const pinoMini = (l: string): V2 => { const p = (MAPAS as Record<string, { pinos: Record<string, number[]> }>)["mapa-europa"].pinos[l]; return [p[0] - MP.x0, p[1] - MP.y0]; };
const CAL = pinoMini("calais"), NOR = pinoMini("normandia"), LON = pinoMini("londres");
const SETA = (dx: number, dy: number) => `M ${LON[0] - 10 + dx} ${LON[1] - 28 + dy} Q ${(LON[0] + CAL[0]) / 2 + dx} ${LON[1] - 60 + dy} ${CAL[0] - 10 + dx} ${CAL[1] - 14 + dy}`;
const PONTA = (dx: number, dy: number, s: number) => { const x = CAL[0] - 10 + dx, y = CAL[1] - 14 + dy; return `M ${x} ${y} L ${x - 30 * s} ${y - 14 * s} L ${x - 12 * s} ${y - 32 * s} Z`; };
const MapaMini: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), nova = lin(NOW, 654.95, 655.45), velha = lin(NOW, HITS.principio, HITS.principio + 0.3), rot = lin(NOW, 656.1, 656.5);
  const B0 = 14; // borda de papel
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: MP.w + 2 * B0, height: MP.h + 2 * B0, transform: `scale(${w / (MP.w + 2 * B0)})`, transformOrigin: "0 0",
        background: "#efe6cf", boxShadow: "0 6px 16px rgba(0,0,0,.45)" }}>
        <div style={{ position: "absolute", left: B0, top: B0, width: MP.w, height: MP.h, overflow: "hidden" }}>
          <Img src={staticFile(DIR + "mapa-europa.jpg")} maxRetries={10} style={{ position: "absolute", left: -MP.x0, top: -MP.y0, width: 3059, height: 3000, maxWidth: "none" }} />
          <svg viewBox={`0 0 ${MP.w} ${MP.h}`} style={{ position: "absolute", inset: 0, width: MP.w, height: MP.h, overflow: "visible" }}>
            {/* a seta velha, por baixo (já estava lá): lápis azul-acinzentado, gasto */}
            {velha > 0 ? <g opacity={0.9}>
              <path d={SETA(0, 34)} pathLength={1} strokeDasharray={`${velha} 1`} stroke="rgba(62,74,110,.85)" strokeWidth={13} strokeLinecap="round" fill="none" />
              {velha > 0.85 ? <path d={PONTA(0, 34, 1)} fill="rgba(62,74,110,.85)" /> : null}
            </g> : null}
            {/* a seta nova, vermelha e grossa */}
            {nova > 0 ? <g>
              <path d={SETA(0, 0)} pathLength={1} strokeDasharray={`${nova} 1`} stroke="#c81e1e" strokeWidth={15} strokeLinecap="round" fill="none" />
              {nova > 0.85 ? <path d={PONTA(0, 0, 1.1)} fill="#c81e1e" /> : null}
            </g> : null}
            <circle cx={CAL[0]} cy={CAL[1]} r={9} fill="#c81e1e" stroke="#3a0a06" strokeWidth={2} />
            <circle cx={NOR[0]} cy={NOR[1]} r={7} fill="#2a2018" />
          </svg>
          <div style={{ position: "absolute", left: CAL[0] + 14, top: CAL[1] + 4, fontFamily: "Baloo", fontSize: 34, color: "#2a1a0e" }}>CALAIS</div>
          <div style={{ position: "absolute", left: NOR[0] - 70, top: NOR[1] - 52, fontFamily: "Baloo", fontSize: 24, color: "#2a1a0e" }}>NORMANDÍA</div>
          {rot > 0 ? <div style={{ position: "absolute", left: CAL[0] - 250, top: CAL[1] + 44, fontFamily: "Caveat", fontWeight: 700, fontSize: 36, color: "rgb(52,62,96)",
            clipPath: `inset(-20% ${(1 - rot) * 100}% -20% -5%)`, whiteSpace: "nowrap" }}>desde el principio</div> : null}
        </div>
      </div>
    </div>
  );
};
const MAPA_D = 7.7, MAPA_C: V2 = Wp(980, 735, MAPA_D), MAPA_W = pw(190, MAPA_D), MAPA_H = (MAPA_W * (MP.h + 28)) / (MP.w + 28);
// deita quando o papel 2 chega: nos enquadramentos do cartão os rótulos do mapa cairiam na faixa da legenda
const mapaMini: Layer = H((w, h) => <Deita w={w} h={h} t0={T_P2 - 0.15}><MapaMini w={w} h={h} /></Deita>, MAPA_C[0], MAPA_C[1], MAPA_D, MAPA_W, MAPA_H, { from: T_P1 + 0.25, to: T_PAPEIS_SAEM, mv: (t) => cai(t, T_P1 + 0.25, T_P1 + 0.55, 10, -2) });

// ---------------------------------------------------------------------------------------------------------------------
// C · o papel 2: cartão de citação nosso («CITA · ABC, 1984»; só a frase, sem imitar o jornal), escrita junto com a voz
// ---------------------------------------------------------------------------------------------------------------------
const CI_W = 580, CI_H = 400;
// «bulos» no fim da 2ª linha: a etiqueta fica ao lado dela, sem fio por cima de outra palavra
const L_CITA: [string, number, number][] = [["«No está muy demostrado", 667.28, 668.59], ["que los bulos", 668.65, 669.19], ["de Pujol a los alemanes", 669.25, 670.46], ["alterasen el curso de la guerra»", 670.53, 672.33]];
const CitaABC: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), sub = lin(NOW, 664.45, 665.0), anel = lin(NOW, 672.4, 672.62);
  const linha = (i: number) => lin(NOW, L_CITA[i][1], L_CITA[i][2]);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: CI_W, height: CI_H, transform: `scale(${w / CI_W})`, transformOrigin: "0 0",
        background: "repeating-linear-gradient(180deg, #fbf8ee 0 43px, #d9e2ea 43px 45px)", boxShadow: "0 8px 20px rgba(0,0,0,.45)" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: CI_W, height: 92, background: "#fbf8ee", borderBottom: "3px solid #c86a6a" }} />
        <div style={{ position: "absolute", left: 28, top: 14, fontFamily: MAQ, fontWeight: 700, fontSize: 32, letterSpacing: 2, color: "#8a1f14" }}>CITA · ABC, 1984</div>
        <div style={{ position: "absolute", left: 28, top: 56, fontFamily: MAQ, fontSize: 19, color: "#3a2a1c", clipPath: `inset(-20% ${(1 - sub) * 100}% -20% -5%)`, whiteSpace: "nowrap" }}>corresponsal de un periódico de Madrid</div>
        {/* linhas apertadas: a 4ª termina acima do mapa pequeno, que fica na frente do canto de baixo à esquerda */}
        <div style={{ position: "absolute", left: 30, top: 104, fontFamily: SERIF, fontStyle: "italic", fontSize: 35, lineHeight: "54px", color: TINTA, whiteSpace: "nowrap" }}>
          {L_CITA.map(([txt], i) => (
            <div key={i} style={{ clipPath: `inset(-30% ${(1 - linha(i)) * 100}% -30% -5%)`, position: "relative" }}>
              {i === 1 ? <>que los{" "}
                <span style={{ position: "relative", display: "inline-block", borderRadius: "45%", boxShadow: anel > 0 ? `0 0 0 ${4 * anel}px rgba(200,30,30,.9)` : undefined, padding: "0 6px" }}>bulos</span></> : txt}
            </div>
          ))}
        </div>
        {/* «BULO = mentira», ao lado da palavra, na mesma linha (fora do recorte das linhas, para a etiqueta não ser cortada) */}
        <div style={{ position: "absolute", left: 292, top: 162 }}>
          <Etiqueta w={46 * (14 * 0.33 + 1)} h={46} txt="BULO = mentira" from={672.42} fio={[-58, 2]} />
        </div>
      </div>
    </div>
  );
};
const papel2: Layer = H((w, h) => <Deita w={w} h={h} t0={T_DEITA_P + 0.15}><CitaABC w={w} h={h} /></Deita>, P2_C[0], P2_C[1], DD - 0.01, P2_W, P2_H, { from: T_P2, to: T_PAPEIS_SAEM, mv: (t) => cai(t, T_P2, T_P2 + 0.33, 7, -1) });

// ---------------------------------------------------------------------------------------------------------------------
// D · a virada: a sombra de costas (sem rosto, sem uniforme, sem símbolo) com um boneco «CALAIS» igual ao do Juan
// ---------------------------------------------------------------------------------------------------------------------
const DOLL = "M 30 45 L 70 45 L 95 70 L 85 81 L 70 68 L 70 106 L 82 156 L 60 156 L 50 116 L 40 156 L 18 156 L 30 106 L 30 68 L 15 81 L 5 70 Z";
const SB_W = 700, SB_H = 1000, SB_DOLL: V2 = [150, 300]; // tamanho autorado e centro do boneco na mão dela
const Sombra: React.FC<{ w: number; h: number; dollH: number }> = ({ w, h, dollH }) => {
  const k = dollH / 160; // o boneco desenhado tem 160 de altura
  return (
    <div style={{ width: w, height: h }}>
      <svg viewBox={`0 0 ${SB_W} ${SB_H}`} style={{ width: w, height: h, overflow: "visible" }}>
        <defs>
          <linearGradient id="sbCorpo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1d1611" /><stop offset="1" stopColor="#070504" /></linearGradient>
        </defs>
        {/* braço erguido (o da esquerda, do lado do Juan) */}
        <path d="M 190 610 C 150 520 120 430 128 352 L 178 346 C 184 420 214 500 262 580 Z" fill="url(#sbCorpo)" />
        <ellipse cx={152} cy={348} rx={34} ry={30} fill="#110c09" />
        {/* tronco, ombros e nuca */}
        <path d="M 60 1000 C 70 760 120 600 250 560 C 300 545 330 520 345 470 L 515 470 C 530 520 560 545 610 560 C 680 590 700 700 700 1000 Z" fill="url(#sbCorpo)" />
        <path d="M 345 480 C 340 430 345 400 360 390 L 500 390 C 515 400 520 430 515 480 Z" fill="#0d0907" />
        <ellipse cx={430} cy={270} rx={118} ry={138} fill="url(#sbCorpo)" />
        <ellipse cx={316} cy={292} rx={16} ry={30} fill="#0d0907" />
        {/* contraluz da luminária, só um fio quente na borda */}
        <path d="M 520 190 C 548 240 552 300 536 352" stroke="rgba(255,196,120,.38)" strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d="M 615 562 C 668 590 694 660 698 760" stroke="rgba(255,196,120,.3)" strokeWidth={6} fill="none" strokeLinecap="round" />
        {/* o boneco de papel que ela já segurava */}
        <g transform={`translate(${SB_DOLL[0] - 50 * k} ${SB_DOLL[1] - 80 * k}) scale(${k})`}>
          <circle cx={50} cy={24} r={20} fill="#f6f2e8" stroke="#bfb29a" strokeWidth={2} />
          <path d={DOLL} fill="#f6f2e8" stroke="#bfb29a" strokeWidth={2} strokeLinejoin="round" />
          <text x={50} y={96} textAnchor="middle" transform="rotate(-9 50 96)" style={{ fontFamily: "Caveat", fontWeight: 700, fontSize: 22, fill: "#c81e1e" }}>CALAIS</text>
        </g>
        {/* a mão por cima do pé do boneco */}
        <ellipse cx={SB_DOLL[0] + 4} cy={SB_DOLL[1] + 62 * k} rx={30} ry={26} fill="#120d0a" />
      </svg>
    </div>
  );
};

// ---------------------------------------------------------------------------------------------------------------------
// E · os 27 na mesa (25 de pé do capítulo 0 + Gerbers + viúva), a conta do capítulo 0 no espeto, o maço
// ---------------------------------------------------------------------------------------------------------------------
type Fila = { py: number; d: number; hp: number; x0: number; dx: number; tom: number; srcs: string[] };
const FILAS: Fila[] = [
  { py: 650, d: 11.2, hp: 100, x0: 600, dx: 54, tom: 0.8, srcs: [...FUNDO, FRENTE[8]] },
  { py: 690, d: 10.6, hp: 108, x0: 575, dx: 57, tom: 0.9, srcs: ["pd-gerbers", ...MEIO] },
  { py: 730, d: 10.0, hp: 116, x0: 592, dx: 60, tom: 1, srcs: ["pd-viuda", ...FRENTE.slice(0, 8)] },
];
const T_LEVANTA = 680.55, T_DEITA = 687.03;
const GER_CAI: [number, number] = [692.13, 692.48]; // o Gerbers tomba em «no existían» (692,13), já na tela final
// boneco de papel: levanta da mesa (giro para trás ao contrário), cai para trás chapado (some no tampo) ou tomba de lado
const BonecoF: React.FC<{ w: number; h: number; src: string; flip?: boolean; tom: number; up: number; deita?: number; cai?: [number, number] }> = ({ w, h, src, flip, tom, up, deita, cai: cq2 }) => {
  const NOW = useNow();
  const u = outC(lin(NOW, up, up + 0.22)), f = deita !== undefined ? io(lin(NOW, deita, deita + 0.24)) : 0;
  const ax = 86 * (1 - u) + 86 * f;
  if (ax > 85.5) return null;
  const a = anguloQueda(NOW, undefined, cq2), sobe = cq2 ? w * 0.42 * Math.sin((clamp(a / 90) * Math.PI) / 2) : 0;
  const br = tom * (1 - 0.35 * Math.max(1 - u, f)) * (1 - 0.12 * clamp((a - 30) / 60));
  return (
    <div style={{ width: w, height: h }}>
      <Img src={staticFile(DIR + src + ".png")} maxRetries={10} style={{ width: w, height: h, display: "block", transformOrigin: "50% 97%",
        transform: `translateY(${(-sobe).toFixed(2)}px) perspective(${(h * 2.5).toFixed(0)}px) rotateX(${ax.toFixed(2)}deg) ${flip ? "scaleX(-1) " : ""}rotate(${a.toFixed(2)}deg)`,
        filter: Math.abs(br - 1) > 0.002 ? `brightness(${br.toFixed(3)})` : undefined }} />
    </div>
  );
};
type Bon = { src: string; px: number; py: number; d: number; hp: number; flip: boolean; tom: number; up: number; deita?: number; cai?: [number, number] };
const BONS: Bon[] = FILAS.flatMap((f, r) => f.srcs.map((src, i) => {
  const ger = src === "pd-gerbers";
  return { src, px: f.x0 + i * f.dx, py: f.py, d: f.d, hp: f.hp, flip: !ger && r !== 2 && (i + r) % 2 === 1, tom: f.tom,
    up: T_LEVANTA + 0.03 * (i * 3 + r), deita: ger ? undefined : T_DEITA + 0.012 * (i + 9 * r), cai: ger ? GER_CAI : undefined };
}));
const bonecoF = (b: Bon): Layer => {
  const hw = pw(b.hp, b.d), p = Wp(b.px, b.py, b.d);
  return H((w, h) => <BonecoF w={w} h={h} src={b.src} flip={b.flip} tom={b.tom} up={b.up} deita={b.deita} cai={b.cai} />, p[0], p[1] - hw / 2, b.d, hw * asp(b.src), hw,
    { from: b.up - 0.01, to: b.deita !== undefined ? b.deita + 0.3 : undefined });
};
const bonecos: Layer[] = BONS.map(bonecoF);
const GER = BONS.find((b) => b.src === "pd-gerbers")!;
const GER_PE: V2 = Wp(GER.px, GER.py, GER.d), GER_HW = pw(GER.hp, GER.d);
// a conta «PAGADO» do capítulo 0, espetada à direita das fileiras; o maço cai em «pagó»
const CU_D = 10.4, CU_WW = pw(110, CU_D), CU_HH = (CU_WW * CU_H) / CU_W, CU_C: V2 = Wp(1150, 598, CU_D), CU_BASE = Wp(0, 712, CU_D)[1];
const T_CONTA = 681.0, T_PAGADO = 682.87, T_LIMPA = 686.95;
// sai pela direita, deslizando no tampo (o que serviu à fala sai quando a fala acaba)
const desliza = (t: number, t0: number) => ({ dx: 1400 * io(lin(t, t0, t0 + 0.4)) });
const limpa = (t: number) => desliza(t, T_LIMPA);
const espeto: Layer = H((w, h) => <svg viewBox="0 0 40 200" style={{ width: w, height: h, overflow: "visible" }}>
  <ellipse cx={20} cy={194} rx={18} ry={5} fill="#2a2420" /><rect x={18.5} y={8} width={3} height={186} fill="#8d8a84" /><path d="M 18.5 8 L 20 0 L 21.5 8 Z" fill="#b8b4ac" /></svg>,
  CU_C[0], (CU_C[1] - CU_HH * 0.42 + CU_BASE) / 2, CU_D + 0.03, CU_WW * 0.2, CU_BASE - (CU_C[1] - CU_HH * 0.42), { from: T_CONTA - 0.3, to: T_LIMPA + 0.45, mv: (t) => ({ ...limpa(t), o: clamp((t - T_CONTA + 0.3) / 0.2) }) });
const conta: Layer = H((w, h) => <div style={{ transform: `scale(${w / CU_W})`, transformOrigin: "0 0" }}><Cuenta selo={T_PAGADO} /></div>, CU_C[0], CU_C[1], CU_D, CU_WW, CU_HH,
  { from: T_CONTA, to: T_LIMPA + 0.45, mv: (t) => ({ dy: -520 * (1 - outC(lin(t, T_CONTA, T_CONTA + 0.45))), dx: limpa(t).dx, rot: -4 }) });
// o maço à direita da conta, na faixa do tampo que o mapa (fatia d 8,33, borda em y ≈ 683 aqui) não cobre: em x 1040 ficava
// atrás da fileira da frente e, em y 728, atrás do mapa
const FJ_D = 11.0, FJ_W = pw(140, FJ_D), FJ_H = FJ_W / asp("fajo"), FJ_B: V2 = Wp(1290, 670, FJ_D);
const fajo: Layer = O("fajo", FJ_B[0], FJ_B[1] - FJ_H / 2, FJ_D, FJ_H, { from: HITS.pago - 0.28, to: T_LIMPA + 0.45,
  mv: (t) => { const u = clamp((t - HITS.pago + 0.28) / 0.28), b = t > HITS.pago ? Math.exp(-(t - HITS.pago) * 10) * Math.abs(Math.sin((t - HITS.pago) * 26)) * 40 : 0;
    return { dx: -40 * (1 - u) + limpa(t).dx, dy: -1100 * (1 - u * u) - b, rot: -16 * (1 - u) }; } });

// ---------------------------------------------------------------------------------------------------------------------
// G · a tela final: a cabeça falsa de Alcatraz (foto real do FBI, 1962; recorte do ECR2) e a metade direita escura
// ---------------------------------------------------------------------------------------------------------------------
const T_CABEZA = 696.27, T_ALCATRAZ = 700.1, T_SETA = 705.3;
const TelaFinal: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), o = lin(NOW, 691.5, 692.2), sx = 140, sy = 110; // (sx, sy) = canto (0, 0) do quadro
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: sx, top: sy, width: 1920, height: 1080, opacity: o,
        background: "linear-gradient(90deg, rgba(10,6,4,0) 0%, rgba(10,6,4,0) 47%, rgba(10,6,4,.88) 55%, rgba(10,6,4,.95) 100%)" }} />
    </div>
  );
};
const Seta: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), k = pop(NOW, T_SETA, 0.3), dx = w * 0.12 * Math.max(0, Math.sin((NOW - T_SETA) * 4));
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", transform: `translateX(${dx}px) scale(${k})` }}>
      <svg viewBox="0 0 120 80" style={{ width: w * 0.9, height: h * 0.9, overflow: "visible" }}>
        <path d="M 6 30 L 70 30 L 70 8 L 116 40 L 70 72 L 70 50 L 6 50 Z" fill="#ffd84a" stroke="#000" strokeWidth={6} strokeLinejoin="round" />
      </svg>
    </div>
  );
};

// ---------------------------------------------------------------------------------------------------------------------
// enquadramentos (pintura 1536 × 1024: a borda de trás da mesa em y ≈ 545; a fatia da frente, d 6, cobre y > 742 à esquerda
// e y > 852 à direita; nas fatias inteiras, |x da câmera| ≤ 9d + 96z)
// ---------------------------------------------------------------------------------------------------------------------
const Q0: Q = { c: [0, 0], z: 0 };
// nos planos dos papéis a câmera fica em z ≈ 3: o texto se lê e a cabeça do Juan (atrás da mesa) cabe no alto do quadro
const QA = cq(700, 480, DD, 1150);              // o Juan orgulhoso e a manchete
const QO = cq(815, 545, DD, 1010);              // a manchete com o «¿?» e os dois contornos
const QP1 = cq(830, 520, DD, 900);              // o papel 1: cabeçalho, título e o elogio
const QP1b = cq(840, 535, DD, 874);             // o parágrafo
const QP1m = cq(950, 688, DD, 690);            // o parágrafo e o mapa pequeno
const QP1n = cq(820, 540, DD, 910);             // a nota em espanhol
const QC1 = cq(1050, 520, DD, 900);             // o papel 2 cai
const QC2 = cq(980, 500, DD, 1150);             // mais aberto, o canto de cima à direita livre (foto real do Juan)
const QC3 = cq(1000, 505, DD, 950);             // o Juan tapa os ouvidos e o cartão
const QC4 = cq(1110, 530, DD, 840);             // linhas 1 e 2 da frase
const QC5 = cq(1110, 543, DD, 874);             // linhas 3 e 4
const QC6 = cq(1100, 530, DD, 900);             // «BULO = mentira»
const QD1 = cq(1000, 410, DJ, 885);             // o Juan oferece o boneco
const QD2 = cq(1058, 420, DJ, 905);             // e a sombra
const QD3 = cq(1040, 440, DJ, 813);             // «confirmó»
const QE1 = cq(840, 520, 10, 1334);             // aberto: o Juan apresenta, os 27 se levantam
const QE2 = cq(1180, 625, 10.3, 660);           // a conta e o maço
const QE3 = cq(870, 595, 10.6, 1080);           // os 27, a conta, o maço e o «27»
const QF = cq(760, 560, 10.6, 1000);            // a pergunta
// tela final: os pés do Gerbers em (280, 790) da tela, com ≈ 300 px de altura; tudo nosso à esquerda de x ≈ 900
const Z_FIM = GER.d - (GER_HW * F) / 300;
const QG = naTela(GER_PE, GER.d, 280, 790, Z_FIM);

const CAM: Key[] = [
  KQ(A, Q0), KQ(642.05, Q0, "l"),
  // «La versión famosa dice que Garbo engañó a Hitler y salvó el Día D.»
  ...pousa(642.75, 645.2, QA, "io", dz(QA, 0.08)),
  // «Pero faltan dos papeles. Y complican la historia.»
  ...pousa(645.95, 646.2, QO, "io"),
  KQ(HITS.papeles, dz(QO, 0.4), "o"), KQ(648.85, dz(QO, 0.5, 6, 0), "l"),
  // «El primero: en la misma página donde lo celebra, el servicio secreto británico deja escapar un detalle.»
  ...pousa(649.65, 651.95, QP1, "io", dz(QP1, 0.08)),
  ...pousa(652.55, 654.45, QP1b, "io", dz(QP1b, 0.1)),
  // «Calais era, desde el principio, el lugar donde Hitler creía más probable la invasión.»
  // segura no parágrafo e no mapa enquanto o marcador corre; só em 655,75 empurra para o impacto (o texto sai pelo alto)
  ...pousa(655.0, 655.75, QP1m, "io"), KQ(HITS.principio, dz(QP1m, 0.45, 40, 30), "o"), KQ(656.55, dz(QP1m, 0.5, 40, 30), "l"),
  ...pousa(657.1, 659.6, QP1n, "io", dz(QP1n, 0.1)),
  // «El segundo es de 1984. Cuando España supo quién era Garbo, el corresponsal de un periódico de Madrid desconfió:»
  ...pousa(660.4, 662.3, QC1, "io", dz(QC1, 0.08)),
  ...pousa(662.95, 664.3, QC2, "io"),
  ...pousa(664.85, 667.05, QC3, "io", dz(QC3, 0.08)),
  // «"No está muy demostrado que los bulos de Pujol a los alemanes alterasen el curso de la guerra". Bulos: mentiras.»
  ...pousa(667.5, 669.75, QC4, "io", dz(QC4, 0.06)),
  ...pousa(670.15, 672.25, QC5, "io", dz(QC5, 0.06)),
  ...pousa(672.7, 673.75, QC6, "io"),
  // «Quizá el mejor mentiroso de la guerra no le vendió a Hitler una mentira nueva. Le confirmó la que ya tenía.»
  ...pousa(674.5, 675.8, QD1, "io", dz(QD1, 0.1)),
  ...pousa(676.45, 678.45, QD2, "io", dz(QD2, 0.1)),
  KQ(HITS.confirmo, QD3, "o"), KQ(680.3, dz(QD3, 0.08), "l"),
  // «Lo que nadie discute es esto: Alemania pagó, en pesetas, por veintisiete espías que no existían. Cuéntaselo a alguien.»
  ...pousa(681.15, 681.62, QE1, "io"),
  KQ(682.25, QE2, "io"), KQ(HITS.pago, dz(QE2, 0.3), "o"), KQ(683.0, dz(QE2, 0.32), "l"),
  ...pousa(683.65, 685.55, QE3, "io", dz(QE3, 0.1)),
  KQ(686.15, dz(QE3, 0.35, 30, -5), "io"), KQ(686.95, dz(QE3, 0.4, 30, -5), "l"),
  // «Y dime tú: ¿lo engañó, o le dijo exactamente lo que quería oír?»
  ...pousa(687.75, 691.0, QF, "io"),
  // «Garbo engañó con espías que no existían. …» a tela final, travada
  KQ(T_FIM, QG, "io"), KQ(B, QG, "l"),
];
// a câmera de um plano: a mesma do capítulo; logo depois de um impacto, compensa os 3% de zoom que o empurrão deixa
const trecho = (a: number, hit?: number, dRef?: number): Key[] => {
  const c = camAt(CAM, a); let z = c[3];
  if (hit !== undefined && dRef !== undefined) { const sc = 1.03 + 0.12 * Math.exp(-(a - hit) / 0.17); z = dRef - (dRef - z) / sc; }
  return [[a, c[1], c[2], z, 0, "l"], ...CAM.filter((k) => k[0] > a + 0.001)];
};

// ---------------------------------------------------------------------------------------------------------------------
// camadas que dependem da câmera (posição pela tela num instante de pouso)
// ---------------------------------------------------------------------------------------------------------------------
// a sombra: entra pela direita em «no le vendió», fica, e sai antes da câmera recuar
const T_SB = 675.55, T_SB_SAI = 680.12;
const sombra = (cam: Key[]): Layer[] => {
  const tc = 677.4, dS = 9.6, jd = proj(cam, tc, JDOLL, DJ), dollPx = JDOLL_H * esc(cam, tc, DJ);
  const sbDoll: V2 = [jd[0] + 440, jd[1] - 10], wpx = 820, hpx = (wpx * SB_H) / SB_W, k = wpx / SB_W;
  const ctr: V2 = [sbDoll[0] - (SB_DOLL[0] - SB_W / 2) * k, sbDoll[1] - (SB_DOLL[1] - SB_H / 2) * k];
  const mvS = (t: number) => ({ dx: 900 * (1 - outC(lin(t, T_SB, T_SB + 0.6))) + 1100 * io(lin(t, T_SB_SAI, T_SB_SAI + 0.4)) });
  const head: V2 = [ctr[0] + (430 - SB_W / 2) * k, ctr[1] + (270 - SB_H / 2) * k];
  const mid: V2 = [(jd[0] + sbDoll[0]) / 2, (jd[1] + sbDoll[1]) / 2 - 10];
  return [
    Htela((w, h) => <Sombra w={w} h={h} dollH={(dollPx / k) * 1.0} />, cam, tc, ctr, dS, wpx, hpx, { from: T_SB, to: T_SB_SAI + 0.45, mv: mvS }),
    // o nome é só a palavra, num papel
    etiqueta("HITLER", cam, tc, [head[0] - 40, head[1] - 250], dS - 0.05, 58, 676.61, [96, 150], { to: 678.6 }),
    Ttela("=", cam, 678.9, mid, 9.4, 190, HITS.confirmo, { ...YELLOW, WebkitTextStroke: "12px #000" }, 0, T_SB_SAI),
  ];
};
// «PESETAS» no maço, «27» sobre as fileiras, «CUÉNTASELO A ALGUIEN» pendurada na conta
const textosE = (cam: Key[]): Layer[] => {
  const fj = proj(cam, 682.9, [FJ_B[0], FJ_B[1] - FJ_H / 2], FJ_D), cu = proj(cam, 686.5, [CU_C[0], CU_C[1] - CU_HH * 0.5], CU_D);
  const tag = (txt: string, h: number) => h * (txt.length * 0.33 + 1);
  const wC = tag("CUÉNTASELO A ALGUIEN", 62), cC: V2 = [cu[0] - 120 - wC / 2, cu[1] - 150];
  return [
    etiqueta("PESETAS", cam, 682.9, [fj[0] + 152, fj[1] - 200], FJ_D - 0.1, 56, 682.98, [-77, 120], { to: T_LIMPA, mv: limpa }),
    Ttela("27", cam, 684.6, [960, 215], 10.0, 250, 683.73, { ...YELLOW, WebkitTextStroke: "14px #000" }, 0.3, 685.6),
    etiqueta("CUÉNTASELO A ALGUIEN", cam, 686.5, cC, CU_D - 0.05, 62, 685.69, [cu[0] - (cC[0] - wC / 2 + 0.3 * 62), cu[1] - cC[1]], { to: T_LIMPA + 0.45, mv: limpa }),
  ];
};
// a pergunta, escrita com a voz; nada se mexe enquanto ela se escreve
const pergunta = (cam: Key[]): Layer[] => {
  // inteira de 690,48 a 691,45 (a câmera só sai em 691,0): dá para ler a pergunta toda antes da tela final
  const SOME = (t: number) => ({ o: 1 - lin(t, 691.45, 691.75) });
  return [
    { ...Ttela("¿LO ENGAÑÓ…", cam, 689.0, [960, 205], 9.2, 118, 688.08, YELLOW, 0.45, 691.76), mv: SOME },
    { ...Ttela("O LE DIJO EXACTAMENTE", cam, 689.0, [960, 340], 9.2, 80, 688.68, { ...LABEL, color: "#fff" }, 1.15, 691.76), mv: SOME },
    { ...Ttela("LO QUE QUERÍA OÍR?", cam, 689.0, [960, 470], 9.2, 118, 689.88, YELLOW, 0.6, 691.76), mv: SOME },
  ];
};
// tela final: a cabeça cai ao lado do Gerbers deitado; «ALCATRAZ, 1962» e a seta, à esquerda de x ≈ 900
const telaFinal = (cam: Key[]): Layer[] => {
  const camF: Key[] = [KQ(T_FIM, QG), KQ(B, QG, "l")];
  const hW = 300, hH = (hW * 769) / 959;
  return [
    hud(cam, 5.9, (w, h) => <TelaFinal w={w} h={h} />, { from: 691.5 }),
    Htela((w, h) => <Img src={staticFile(DIR + "cabeza-falsa.png")} maxRetries={10} style={{ width: w, height: h, display: "block" }} />, camF, 700, [790, 760 - hH / 2], 10.35, hW, hH,
      { from: T_CABEZA - 0.3, mv: (t) => { const u = clamp((t - T_CABEZA + 0.3) / 0.3), b = t > T_CABEZA ? Math.exp(-(t - T_CABEZA) * 9) * Math.abs(Math.sin((t - T_CABEZA) * 22)) * 60 : 0;
        return { dy: -900 * (1 - u * u) - b, rot: 14 * (1 - u) - 4 }; } }),
    etiqueta("FOTO REAL · FBI", camF, 700, [620, 530], 10.3, 44, 696.9, [176, 96]),
    Ttela("ALCATRAZ, 1962", camF, 700, [420, 235], 9.0, 66, T_ALCATRAZ, SIGN, 0.5),
    Htela((w, h) => <Seta w={w} h={h} />, camF, 700, [820, 238], 9.0, 120, 90, { from: T_SETA }),
  ];
};

// ---------------------------------------------------------------------------------------------------------------------
// planos
// ---------------------------------------------------------------------------------------------------------------------
const mesa = (cam: Key[], a: number, b: number) => BGP("prof/cen-archivo-mesa", DS).flatMap((L) => longe(L, cam, a, b));
const FOCO: [number, number][] = [[A, 10], [642.7, 9.6], [645.3, 9.6], [645.9, DD], [673.85, DD], [674.4, DJ], [676.0, 11.5], [680.4, 11.5], [681.0, 10.6], [681.8, 10.4],
  [683.2, 10.6], [B, 10.6]];
const foco = (t: number) => kfoco(t, FOCO);
// tudo o que é posto pela tela usa a câmera do capítulo (a mesma posição de mundo em todos os planos)
const OBJETOS: Layer[] = [juan, calaisJuan, manchete, ...contornos, papel1, mapaMini, papel2, ...bonecos, espeto, conta, fajo,
  ...sombra(CAM), ...textosE(CAM), ...pergunta(CAM)];
const ATMOS = { poeira: 12, seed: 9 };
const plano = (a: number, b: number, cam: Key[], hits: number[] = [], fade = 0, extra: Layer[] = []): Shot =>
  ({ a, b, fade, cam, focus: foco, hits, atmos: ATMOS, layers: [FONTES, ...mesa(cam, a, b), ...OBJETOS, ...extra] });
const C1 = trecho(642.05), C2 = trecho(646.9, HITS.papeles, DD), C3 = trecho(656.55, HITS.principio, DD), C4 = trecho(679.3, HITS.confirmo, 12),
  C5 = trecho(683.15, HITS.pago, 10.3), C6: Key[] = [KQ(T_FIM, QG), KQ(B, QG, "l")];
// o primeiro plano é a costura: a mesa nítida, exatamente como o portal do capítulo 9 a mostra, ninguém em quadro
const s0: Shot = { a: A, b: 642.05, fade: 0, cam: [KQ(A, Q0), KQ(642.05, Q0, "l")], focus: 10, layers: [FONTES, ...nitido(BGP("prof/cen-archivo-mesa", DS))] };
export const SHOTS: Shot[] = [
  s0,
  plano(642.05, 646.9, C1, [HITS.papeles], 0.35),
  plano(646.9, 656.55, C2, [HITS.principio]),
  plano(656.55, 679.3, C3, [HITS.confirmo]),
  plano(679.3, 683.15, C4, [HITS.pago]),
  plano(683.15, T_FIM, C5, [], 0, telaFinal(C5).slice(0, 1)),
  { a: T_FIM, b: B, fade: 0, cam: C6, focus: GER.d, atmos: ATMOS, layers: [FONTES, ...mesa(C6, T_FIM, B), ...bonecos.filter((_, i) => BONS[i].src === "pd-gerbers"), ...telaFinal(C6)] },
];

// Prova real em cartão (public/edt/ecr3/arquivo/, licenças em ~/.local/share/my-hub/ecos-camadas/ecr3-garbo/arquivo/LICENCAS.md):
// em «Cuando España supo quién era Garbo» (o enquadramento deixa o canto de cima à direita livre).
export const CARDS: Card[] = [
  { src: "pujol-1941", a: 662.5, b: 665.2, w: 300, titulo: "FOTO REAL · 1941", sub: "Juan Pujol García", rot: 3 },
];
void Pg;
