import "./medidas";
// Capítulo 6 do ECR3 «Garbo» (338,75 → 409,22 s, «Araceli»): o mais delicado do filme. Sem humor, sem impacto de anime,
// câmera lenta, de longe e com objetos; nenhum boneco balançando.
// A · a mesa do arquivo (aberta pelo capítulo 5): o cartaz da versão heroica é afastado, a pasta «ARACELI», «ABIERTO EN
//     2016»; a pasta se abre na foto real dela e a câmera entra no rosto dela, que se dissolve no desenho dela →
// B · a sala de Hendon: sentada, o menino dormindo na poltrona; «SIN INGLÉS» (o jornal), «SIN AMIGOS ESPAÑOLES» (a porta),
//     «CASI SIN MARIDO» (a cadeira vazia com o chapéu); cartão da casa real; «MEDIADOS DE 1943»: de pé, mala na mão, os dois
//     caminhos a giz no chão; o calendário «1943 → DÍA D · 1944»; a rede inteira de papel presa por um fio só ao dedo dela;
//     as algemas cruzam a lente →
// C · o escritório inglês: o Juan propõe, algemas na mão; o Tomás anota; «TRANSCRIPCIÓN · archivo británico»: «PLAN: fingir
//     que lo han arrestado», «por culpa de ella»; a câmera entra na margem do papel →
// D1 · Hendon: o recado «SU MARIDO ESTÁ PRESO» chega ao colo dela; a venda cruza a lente →
// D2 · o campo de interrogatórios: ela, vendada, de costas; a venda cai; ele «preso» do outro lado da mesa; atrás do vidro o
//     Tomás e o chefe olham (é teatro); a «DECLARACIÓN»; ele «liberado», de pé com as algemas abertas; a câmera abre até a
//     pintura inteira, que é uma foto →
// E · a mesa do arquivo: as duas fotos lado a lado (o espionagem alemão lendo | ela assinando) e a mesma tesoura; a foto
//     real dela; a frase do arquivo britânico; a folha do calendário vira para 1944 e é o mapa (mergulho → capítulo 7).
// Nenhum símbolo nazista; «HITLER» só como palavra escrita. Ver videos/ecos-camadas/MONTAGEM.md e ecr3-garbo/PLANO.md.
import React from "react";
import { Img, staticFile } from "remotion";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { BGP, F, K, O, T, clamp, mergulho, outC, portal } from "../kit";
import { PX, Wp, pt, face, Pg, H, useNow, lin, nitido, Retrato, portalL, Stamp } from "../camadas";
import type { Fig, V2 } from "../camadas";
import type { Card } from "../evidencias";
import { DIR, asp, io, proj, esc, desl, pop, kfoco, segura, hud, longe, FONTES, PAPEL, TINTA, SERIF, MAQ, Relleno, Regua, etiqueta, Letreiro, boneco, Voo, vira, FUNDO, MEIO, FRENTE, ALE, ALE_P, ALE_D, ALE_HW } from "./cap0";
import type { Ret } from "./cap0";
import W from "./palavras.json";

// ---------------------------------------------------------------------------------------------------------------------
// utilidades do capítulo
// ---------------------------------------------------------------------------------------------------------------------
type Pal = { text: string; start: number; end: number };
const PAL = W as Pal[];
// os tempos de n palavras da voz a partir da primeira que começa em a (o texto na tela entra junto com a voz)
const tempos = (a: number, n: number) => { const i = PAL.findIndex((p) => p.start >= a - 0.02); return PAL.slice(i, i + n).map((p) => p.start); };
// pessoa de pé num ponto da pintura (px, py = pés), altura em px da pintura
const wp = (px: number, py: number, d: number) => Wp(px, py, d);
const hwP = (hpx: number, d: number) => (hpx * PX * d) / F;
const pessoa = (src: string, px: number, py: number, d: number, hpx: number, extra: Partial<Layer> = {}): Layer => { const p = wp(px, py, d); return Pg(src, p[0], p[1], d, hwP(hpx, d), extra); };
const fig = (src: string, px: number, py: number, d: number, hpx: number, flip = false): Fig => { const p = wp(px, py, d); return { src, x: p[0], yF: p[1], d, hw: hwP(hpx, d), flip }; };
const ptP = (src: string, px: number, py: number, d: number, hpx: number, fx: number, fy: number, flip = false): V2 => { const p = wp(px, py, d); return pt(src, p[0], fx, fy, hwP(hpx, d), p[1], flip); };
const faceP = (src: string, px: number, py: number, d: number, hpx: number, flip = false): V2 => { const p = wp(px, py, d); return face(src, p[0], hwP(hpx, d), p[1], flip); };
// z da câmera para mostrar, em d, uma faixa da pintura de largura lp (px da pintura)
const zLarg = (d: number, lp: number) => d * (1 - (lp * PX) / 1920);
// etiqueta cujo fio chega exatamente ao alvo: centro da etiqueta = alvo na tela + off (px), no instante tc
const etq = (txt: string, cam: Key[], tc: number, alvo: V2, dAlvo: number, off: V2, dTag: number, hpx: number, from: number, extra: Partial<Layer> = {}): Layer => {
  const A = proj(cam, tc, alvo, dAlvo), s: V2 = [A[0] + off[0], A[1] + off[1]], w = hpx * (txt.length * 0.33 + 1.0);
  const ini: V2 = [s[0] - w / 2 + 0.3 * hpx, s[1]];
  return etiqueta(txt, cam, tc, s, dTag, hpx, from, [A[0] - ini[0], A[1] - ini[1]], extra);
};
const sai = (a: number, b: number) => (t: number) => ({ o: 1 - lin(t, a, b) });
// palavras que entram com a voz (cada uma em seu tempo)
const Frase: React.FC<{ txt: string; t0: number; style?: React.CSSProperties }> = ({ txt, t0, style }) => {
  const NOW = useNow(), ws = txt.split(" "), ts = tempos(t0, ws.length);
  return <span style={style}>{ws.map((w, i) => <span key={i} style={{ opacity: clamp((NOW - (ts[i] ?? t0) + 0.04) / 0.1) }}>{w}{i < ws.length - 1 ? " " : ""}</span>)}</span>;
};
// uma folha em unidades próprias (uw × uh), escalada para a camada
const Folha: React.FC<{ w: number; uw: number; uh: number; bg?: string; children?: React.ReactNode; sombra?: boolean }> = ({ w, uw, uh, bg, children, sombra = true }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: uw, height: uh, transform: `scale(${w / uw})`, transformOrigin: "0 0",
    background: bg ?? `linear-gradient(172deg, #f6f0de, ${PAPEL} 60%, #ddd1b4)`, boxShadow: sombra ? "0 6px 14px rgba(0,0,0,.45)" : undefined }}>{children}</div>
);
const ROTULO: React.CSSProperties = { position: "absolute", fontFamily: MAQ, fontWeight: 700, color: "#8a1f14", border: "2px solid #8a1f14", background: "#fbf7ea", whiteSpace: "nowrap" };
const RED = "#a8261b";
const CAV = "Caveat, 'Liberation Serif', serif";
const LABEL_B: React.CSSProperties = { color: "#f4ecd6", fontFamily: "Baloo", WebkitTextStroke: "8px #000", paintOrder: "stroke fill" };

// cortes e tempos
const A0 = 338.75, T_AB = 347.16, T_BC = 374.15, T_CD = 379.63, T_DD = 381.95, T_DE = 396.54, FIM = 409.22;

// ---------------------------------------------------------------------------------------------------------------------
// peças de papel
// ---------------------------------------------------------------------------------------------------------------------
// o cartaz da versão heroica (250 × 330): «EL ESPÍA QUE ENGAÑÓ A HITLER» (a palavra, nunca o rosto) e o Juan de braços abertos
const CZ_UW = 250, CZ_UH = 330, T_HEROICA = 340.92;
const Cartaz: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), k = pop(NOW, T_HEROICA, 0.28), jh = 196, jw = jh * asp("c0-juan-presenta");
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <Folha w={w} uw={CZ_UW} uh={CZ_UH} bg="linear-gradient(170deg, #84261b, #561109)">
        <svg viewBox={`0 0 ${CZ_UW} ${CZ_UH}`} style={{ position: "absolute", left: 0, top: 0, width: CZ_UW, height: CZ_UH }}>
          {Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2; return <path key={i} d={`M 125 222 L ${125 + 330 * Math.cos(a)} ${222 + 330 * Math.sin(a)} L ${125 + 330 * Math.cos(a + 0.17)} ${222 + 330 * Math.sin(a + 0.17)} Z`} fill="rgba(245,196,96,.2)" />; })}
        </svg>
        <div style={{ position: "absolute", inset: 5, border: "3px solid #e9d6a2" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 16, textAlign: "center", fontFamily: SERIF, fontWeight: 700, color: "#f6e7c2", fontSize: 26, lineHeight: "28px", letterSpacing: 1.5 }}>EL ESPÍA QUE<br />ENGAÑÓ<br />A HITLER</div>
        <Img src={staticFile(DIR + "c0-juan-presenta.png")} maxRetries={10} style={{ position: "absolute", left: CZ_UW / 2 - jw / 2, top: CZ_UH - jh - 8, width: jw, height: jh }} />
      </Folha>
      {k > 0.01 ? <div style={{ position: "absolute", left: -w * 0.06, top: -h * 0.04, transform: `rotate(-5deg) scale(${k})`, transformOrigin: "10% 50%" }}>
        <div style={{ ...ROTULO, position: "relative", fontSize: w * 0.066, padding: `${w * 0.012}px ${w * 0.03}px`, boxShadow: "0 3px 6px rgba(0,0,0,.35)" }}>LA VERSIÓN HEROICA</div></div> : null}
    </div>
  );
};
// a pasta «ARACELI» (aberta: 460 × 200; fechada: a capa cobre a metade direita); dentro, a foto real dela presa com clipe
const CP_UW = 460, CP_UH = 200, T_SELO = 343.95, T_ABRE: [number, number] = [344.7, 345.3];
const FOTO_U = { x: 230 + 8 + 10, y: 8 + 8, w: 112, h: 158 }; // a foto, em unidades da pasta
const MANILA = "linear-gradient(172deg, #e3c88f, #cba86a)";
const Carpeta: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), u = io(clamp((NOW - T_ABRE[0]) / (T_ABRE[1] - T_ABRE[0]))), fx = Math.cos(Math.PI * u), aberta = fx < 0;
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <Folha w={w} uw={CP_UW} uh={CP_UH} bg="transparent" sombra={false}>
        <div style={{ position: "absolute", left: 230, top: 0, width: 230, height: 200, background: MANILA, boxShadow: "0 6px 14px rgba(0,0,0,.45)" }}>
          <div style={{ position: "absolute", left: 8, top: 8, width: 214, height: 184, background: "linear-gradient(175deg, #f5efdf, #e5dbc1)" }}>
            <Img src={staticFile(DIR + "arquivo/araceli-1941.jpg")} maxRetries={10} style={{ position: "absolute", left: 10, top: 8, width: FOTO_U.w, height: FOTO_U.h, filter: "sepia(.15) contrast(1.05)", boxShadow: "0 1px 3px rgba(0,0,0,.35)" }} />
            <div style={{ position: "absolute", left: 56, top: 2, width: 9, height: 30, border: "2.5px solid #8d8a84", borderRadius: 5 }} />
            <div style={{ position: "absolute", left: 132, top: 12, fontFamily: MAQ, fontWeight: 700, fontSize: 13, color: TINTA, letterSpacing: 1 }}>ARACELI</div>
            <Regua x={132} y={30} w={70} e={1} />
            <div style={{ position: "absolute", left: 130, top: 38, width: 78, fontFamily: MAQ, fontWeight: 700, fontSize: 10, lineHeight: "13px", color: "#8a1f14", border: "1.5px solid #8a1f14", padding: "2px 3px", boxSizing: "border-box" }}>FOTO REAL<br />1941</div>
            <Relleno x={132} y={80} w={72} n={6} lh={14} seed={61} />
          </div>
        </div>
        {/* a capa, presa pela borda esquerda da metade direita */}
        <div style={{ position: "absolute", left: 230, top: 0, width: 230, height: 200, transformOrigin: "0 50%", transform: `scaleX(${Math.abs(fx) < 0.02 ? 0.02 : fx})` }}>
          {aberta ? <div style={{ position: "absolute", inset: 0, background: "linear-gradient(172deg, #ecd6a6, #d9bb82)", boxShadow: "0 4px 10px rgba(0,0,0,.35)" }} /> : <>
            <div style={{ position: "absolute", left: 140, top: -16, width: 80, height: 22, background: MANILA, borderRadius: "6px 6px 0 0" }} />
            <div style={{ position: "absolute", inset: 0, background: MANILA, boxShadow: "0 4px 10px rgba(0,0,0,.35)" }} />
            <div style={{ position: "absolute", left: 40, top: 30, width: 150, height: 40, background: "#fbf7ea", border: "1.5px solid #6a5636", display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: MAQ, fontWeight: 700, fontSize: 24, letterSpacing: 3, color: TINTA }}>ARACELI</div>
            {NOW >= T_SELO ? <div style={{ position: "absolute", left: 15, top: 98, width: 200, height: 70 }}><Stamp txt="ABIERTO EN 2016" from={T_SELO} rot={-7} w={200} h={70} /></div> : null}
          </>}
        </div>
      </Folha>
    </div>
  );
};
// a transcrição do plano (300 × 400): metade de baixo em branco (a câmera entra por ela)
const PL_UW = 300, PL_UH = 400;
const PapelPlan: React.FC<{ w: number; h: number }> = ({ w }) => (
  <Folha w={w} uw={PL_UW} uh={PL_UH}>
    <div style={{ ...ROTULO, left: 18, top: 16, fontSize: 12.5, padding: "3px 7px" }}>TRANSCRIPCIÓN · archivo británico</div>
    <div style={{ position: "absolute", left: 22, top: 62, width: 262, fontFamily: MAQ, fontSize: 21, lineHeight: "29px", color: TINTA }}>
      <Frase txt="PLAN: fingir que lo han arrestado." t0={375.9} style={{ fontWeight: 700 }} />
    </div>
    <div style={{ position: "absolute", left: 30, top: 140, width: 250, fontFamily: CAV, fontWeight: 700, fontSize: 34, lineHeight: "36px", color: RED, transform: "rotate(-3deg)" }}>
      <Frase txt="por culpa de ella." t0={378.2} />
    </div>
  </Folha>
);
// o recado (220 × 150)
const RC_UW = 220, RC_UH = 150;
const Recado: React.FC<{ verso?: boolean }> = ({ verso }) => (
  <div style={{ width: RC_UW, height: RC_UH, position: "relative", background: `linear-gradient(172deg, #f6f0de, ${PAPEL} 60%, #ddd1b4)` }}>
    {verso ? null : <>
      <Regua x={0} y={52} w={RC_UW} e={0.6} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 22, textAlign: "center", fontFamily: MAQ, fontWeight: 700, fontSize: 28, lineHeight: "36px", color: TINTA, letterSpacing: 1 }}>SU MARIDO<br />ESTÁ PRESO</div>
    </>}
  </div>
);
// a declaração (300 × 400)
const DC_UW = 300, DC_UH = 400, T_FIRMA = 394.32;
const Declaracion: React.FC<{ w: number; h: number }> = ({ w }) => {
  const NOW = useNow(), f = lin(NOW, T_FIRMA, T_FIRMA + 0.5);
  return (
    <Folha w={w} uw={DC_UW} uh={DC_UH}>
      <div style={{ ...ROTULO, left: 14, top: 14, fontSize: 10.5, padding: "3px 6px" }}>TRANSCRIPCIÓN · archivo británico (resumen)</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 54, textAlign: "center", fontFamily: SERIF, fontWeight: 700, fontSize: 27, letterSpacing: 3, color: TINTA }}>DECLARACIÓN</div>
      <Regua x={70} y={92} w={160} e={1.2} />
      <div style={{ position: "absolute", left: 24, top: 108, width: 252, fontFamily: MAQ, fontSize: 19, lineHeight: "27px", color: TINTA }}>
        <Frase txt="Toda la culpa es suya." t0={389.85} /><br />
        <Frase txt="No volverá a poner en peligro el trabajo." t0={391.86} />
      </div>
      <Regua x={150} y={338} w={120} e={1} />
      <svg viewBox="0 0 120 50" style={{ position: "absolute", left: 152, top: 296, width: 120, height: 50, overflow: "visible" }}>
        <path d="M 4 34 C 14 6, 22 44, 30 26 S 44 8, 50 30 S 62 40, 70 22 S 86 12, 92 30 L 116 26" fill="none" stroke="#1d2a5a" strokeWidth={2.6} strokeLinecap="round"
          pathLength={1} strokeDasharray={`${f} 1`} />
      </svg>
    </Folha>
  );
};
// a frase final (330 × 250)
const CI_UW = 330, CI_UH = 250;
const Cita: React.FC<{ w: number; h: number }> = ({ w }) => {
  const NOW = useNow(), at = clamp((NOW - 401.95) / 0.3);
  return (
    <Folha w={w} uw={CI_UW} uh={CI_UH}>
      <div style={{ position: "absolute", left: 22, top: 22, width: 286, fontFamily: SERIF, fontSize: 25, lineHeight: "33px", color: TINTA }}>
        <Frase txt="«Quien pagó el precio más alto por el trabajo de Garbo fue su esposa.»" t0={405.2} />
      </div>
      <div style={{ position: "absolute", right: 20, top: 178, textAlign: "right", fontFamily: SERIF, fontStyle: "italic", fontSize: 15.5, lineHeight: "20px", color: "#3a2e22", opacity: at }}>
        — Archivos Nacionales británicos, 2016<br /><span style={{ fontSize: 12.5 }}>(traducido)</span></div>
    </Folha>
  );
};
// a foto real dela, solta na mesa (moldura branca e o rótulo), 1 de largura × 1,6 de altura
const FotoReal: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative", background: "#f3eee2", boxShadow: "0 6px 14px rgba(0,0,0,.45)" }}>
    <Img src={staticFile(DIR + "arquivo/araceli-1941.jpg")} maxRetries={10} style={{ position: "absolute", left: w * 0.07, top: w * 0.07, width: w * 0.86, height: w * 0.86 * (1184 / 841), filter: "sepia(.15) contrast(1.05)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: w * 0.07 + w * 0.86 * (1184 / 841) + w * 0.025, textAlign: "center", fontFamily: MAQ, fontWeight: 700, fontSize: w * 0.075, color: "#2a2018", whiteSpace: "nowrap" }}>FOTO REAL · 1941</div>
  </div>
);
const FR_RAZ = 0.07 * 2 + 0.86 * (1184 / 841) + 0.16; // altura ÷ largura da foto solta
// calendário de parede (150 × 190): «1943»; em «Día D», a lápis vermelho «→ DÍA D · 1944»
const CalParede: React.FC<{ w: number; h: number; dia: number }> = ({ w, dia }) => {
  const NOW = useNow(), k = clamp((NOW - dia) / 0.45);
  return (
    <Folha w={w} uw={150} uh={190} bg="linear-gradient(175deg, #f7f2e4, #e8dfc8)">
      <div style={{ position: "absolute", left: 0, top: 0, width: 150, height: 26, background: "#7a2a1e" }} />
      {[30, 75, 120].map((x) => <div key={x} style={{ position: "absolute", left: x - 4, top: -8, width: 8, height: 20, borderRadius: 4, background: "#5a5550" }} />)}
      <div style={{ position: "absolute", left: 0, right: 0, top: 30, textAlign: "center", fontFamily: SERIF, fontWeight: 700, fontSize: 60, lineHeight: "70px", color: TINTA }}>1943</div>
      <Relleno x={22} y={108} w={106} n={2} lh={12} seed={71} />
      <div style={{ position: "absolute", left: 8, top: 140, width: 140, fontFamily: CAV, fontWeight: 700, fontSize: 21, color: RED, whiteSpace: "nowrap", clipPath: `inset(-20% ${(1 - k) * 100}% -20% 0)` }}>→ DÍA D · 1944</div>
    </Folha>
  );
};
// calendário de mesa (180 × 150): a folha «1943» cobre a de «1944», cuja figura é o mapa (o portal é uma camada à parte)
const CM_UW = 180, CM_UH = 150, CM_HEAD = 30, T_VIRA: [number, number] = [408.6, 408.82];
const CalMesa: React.FC<{ w: number; h: number }> = ({ w }) => (
  <Folha w={w} uw={CM_UW} uh={CM_UH} bg="#efe7d2">
    <div style={{ position: "absolute", left: 0, top: 0, width: CM_UW, height: CM_HEAD, background: "#7a2a1e", color: "#f6e7c2", fontFamily: SERIF, fontWeight: 700, fontSize: 22, lineHeight: `${CM_HEAD}px`, textAlign: "center", letterSpacing: 3 }}>1944</div>
  </Folha>
);
const Hoja1943: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), u = clamp((NOW - T_VIRA[0]) / (T_VIRA[1] - T_VIRA[0]));
  if (u >= 1) return null;
  return (
    <div style={{ width: w, height: h, transformOrigin: "50% 0", transform: `scaleY(${Math.max(0.02, Math.cos((Math.PI / 2) * u))})` }}>
      <Folha w={w} uw={CM_UW} uh={CM_UH} bg="linear-gradient(175deg, #f7f2e4, #e8dfc8)">
        <div style={{ position: "absolute", left: 0, top: 0, width: CM_UW, height: 22, background: "#7a2a1e" }} />
        {[40, 90, 140].map((x) => <div key={x} style={{ position: "absolute", left: x - 4, top: -8, width: 8, height: 18, borderRadius: 4, background: "#5a5550" }} />)}
        <div style={{ position: "absolute", left: 0, right: 0, top: 30, textAlign: "center", fontFamily: SERIF, fontWeight: 700, fontSize: 64, lineHeight: "76px", color: TINTA }}>1943</div>
        <Relleno x={30} y={118} w={120} n={2} lh={11} seed={73} />
      </Folha>
    </div>
  );
};
// as algemas (recortadas da pose do Juan) cruzam a lente: esconde a passagem de Hendon para o escritório inglês
const T_ALG: [number, number] = [373.92, 374.46];
const AlgemasVoo: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), p = (NOW - T_ALG[0]) / (T_ALG[1] - T_ALG[0]); if (p <= 0 || p >= 1) return null;
  const Hh = 2400, Ww = Hh * asp("c6-esposas"), x = 140 + 2300 - 3000 * p, y = 110 + 560 + 140 * Math.sin(Math.PI * p);
  return <div style={{ width: w, height: h, position: "relative" }}><Img src={staticFile(DIR + "c6-esposas.png")} maxRetries={10}
    style={{ position: "absolute", left: x - Ww / 2, top: y - Hh / 2, width: Ww, height: Hh, transform: `rotate(${-74 + 26 * p}deg)`, filter: "blur(6px) brightness(.8)" }} /></div>;
};
// a venda cruza a lente devagar (a passagem de Hendon para o campo, dissolvida por baixo)
const T_VEN: [number, number] = [381.7, 382.5];
const VendaVoo: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), p = (NOW - T_VEN[0]) / (T_VEN[1] - T_VEN[0]); if (p <= 0 || p >= 1) return null;
  const Ww = 3600, Hh = Ww / asp("venda"), x = 140 + 960 + 200 * (p - 0.5), y = 110 - 500 + 1700 * io(p);
  return <div style={{ width: w, height: h, position: "relative" }}><Img src={staticFile(DIR + "venda.png")} maxRetries={10}
    style={{ position: "absolute", left: x - Ww / 2, top: y - Hh / 2, width: Ww, height: Hh, transform: `rotate(${-8 + 6 * p}deg)`, filter: "blur(7px)", opacity: 0.95 }} /></div>;
};

// ---------------------------------------------------------------------------------------------------------------------
// A · a mesa do arquivo (A0 → T_AB): o cartaz e a pasta chegam devagar pela beira de baixo; o cartaz é afastado; «ABIERTO EN
// 2016»; a pasta abre; a câmera entra na foto real dela (o desenho dela entra dissolvido por cima, no plano B)
// ---------------------------------------------------------------------------------------------------------------------
export const DS_ARC = [40, 33.61, 11.86, 8.33, 6];
const arquivo = () => BGP("prof/cen-archivo-mesa", DS_ARC);
// a pasta e o cartaz ficam de pé no meio do mapa: o pé deles em y 740 da pintura, acima da fatia da frente (p4, y ≥ 746)
const CP_D = 8.2, CP_PX = 460, CP_C: V2 = wp(930 - 115, 640, CP_D), CP_WW = hwP(CP_PX, CP_D), CP_HH = (CP_WW * CP_UH) / CP_UW;
const capa: V2 = wp(930, 640, CP_D);                                         // centro da capa fechada
const cpU = (ux: number, uy: number): V2 => [CP_C[0] + (ux / CP_UW - 0.5) * CP_WW, CP_C[1] + (uy / CP_UH - 0.5) * CP_HH];
const FOTO_C = cpU(FOTO_U.x + FOTO_U.w / 2, FOTO_U.y + FOTO_U.h / 2), ROSTO_A = cpU(FOTO_U.x + FOTO_U.w * 0.5, FOTO_U.y + FOTO_U.h * 0.44);
const CZ_D = 8.15, CZ_C: V2 = wp(930, 575, CZ_D), CZ_WW = hwP(250, CZ_D), CZ_HH = (CZ_WW * CZ_UH) / CZ_UW;
const T_CHEGA = 339.05, T_AFASTA: [number, number] = [341.8, 342.55];
const chega = (d: number) => (t: number) => { const e = outC(lin(t, T_CHEGA, T_CHEGA + 0.6)); return desl(d, 0, 520 * (1 - e)); };
const zFoto = (hpx: number) => CP_D - (FOTO_U.h * (CP_WW / CP_UW) * F) / hpx; // z para a foto ficar com hpx de altura
const CAM_A: Key[] = [
  K(A0, [0, 0], 0, 0), K(339.3, [0, 0], 0.15, 0, "l"),
  ...segura(340.35, 341.75, [CZ_C[0], CZ_C[1] - 8], 2.55, 0, "io"),           // o cartaz da versão heroica
  ...segura(342.6, 344.6, [capa[0], capa[1] - 4], 3.05, 0, "io"),              // a pasta, o carimbo
  K(345.5, [FOTO_C[0] + 20, FOTO_C[1]], zFoto(560), 0, "io"),                  // a pasta aberta, a foto
  K(346.4, FOTO_C, zFoto(760), 0, "l"),
  K(347.3, ROSTO_A, zFoto(1450), 0, "io"),
  K(347.6, ROSTO_A, zFoto(1600), 0, "l"),                                      // entra no rosto (o plano B dissolve por cima)
];
const sArquivo: Shot = { a: A0, b: T_AB, fade: 0, atmos: { poeira: 8, seed: 61 },
  focus: (t) => kfoco(t, [[A0, 11.86], [339.4, 11.86], [340.3, CZ_D], [400, CP_D]]),
  layers: [FONTES, ...nitido(arquivo()).flatMap((L) => longe(L, CAM_A, A0, 347.6)),
    H((w, h) => <Carpeta w={w} h={h} />, CP_C[0], CP_C[1], CP_D, CP_WW, CP_HH, { from: T_CHEGA, mv: chega(CP_D) }),
    H((w, h) => <Cartaz w={w} h={h} />, CZ_C[0], CZ_C[1], CZ_D, CZ_WW, CZ_HH, { from: T_CHEGA, to: T_AFASTA[1],
      mv: (t) => { const e = io(lin(t, T_AFASTA[0], T_AFASTA[1])), c = chega(CZ_D)(t); return { dx: c.dx - (620 * e * F) / CZ_D, dy: c.dy, rot: -6 * e, o: 1 - lin(t, T_AFASTA[1] - 0.25, T_AFASTA[1]) }; } })],
  cam: CAM_A };

// ---------------------------------------------------------------------------------------------------------------------
// B · a sala de Hendon (T_AB → T_BC). Fatias: p1 mesinha/jornal/berço (34,06), p2 poltrona/lareira/janela (18,56), p3 chão
// e a cadeira com o chapéu (11,17). Gente no chão da p3.
// ---------------------------------------------------------------------------------------------------------------------
export const DS_HEN = [40, 34.06, 18.56, 11.17, 6];
const HP = 11.17, HB = 18.56, HT = 34.06, HW0 = 39.8;
const hendon = (cam: Key[], a: number, b: number, extra: Layer[]) => [...BGP("prof/cen-cuarto-hendon", DS_HEN), ...extra].flatMap((L) => longe(L, cam, a, b));
const AS = "c6-araceli-sola", AS_X = 735, AS_Y = 712, AS_H = 420;           // sentada (a cadeira está no recorte)
const AA = "c6-araceli-amenaza", AA_X = 600, AA_Y = 724, AA_H = 560;        // de pé, mala na mão, aponta para a direita
const NI = "c6-nino-dormido", NI_W = 178, NI_C: V2 = wp(420, 528, HB - 0.05); // o menino dormindo na poltrona
const NI_HW = hwP(NI_W / asp(NI), HB - 0.05);
const asFace = faceP(AS, AS_X, AS_Y, HP, AS_H), aaFace = faceP(AA, AA_X, AA_Y, HP, AA_H);
const DEDO = ptP(AA, AA_X, AA_Y, HP, AA_H, 0.99, 0.255);
const T_SWAP_A = 359.0;
const araceliB: Layer[] = [
  pessoa(AS, AS_X, AS_Y, HP, AS_H, { life: 0.35, to: T_SWAP_A }),
  pessoa(AA, AA_X, AA_Y, HP, AA_H, { life: 0.35, from: T_SWAP_A }),
];
const ninoL = (extra: Partial<Layer> = {}): Layer => O(NI, NI_C[0], NI_C[1], HB - 0.05, NI_HW, { sharp: true, mv: (t) => ({ s: 1 + 0.012 * Math.sin(t * 1.9) }), ...extra }); // nítido: desfocado lia como mancha // respira devagar
// os alvos das etiquetas e o que há na sala
const JORNAL = wp(585, 436, HT), PORTA = wp(788, 236, HW0), CHAPEU = wp(1390, 538, HP), CADEIRA = wp(1400, 600, HP);
// a rede de papel no tapete, à direita dela; cada um preso por um fio a um nó, e do nó um fio só até o dedo dela
const REDE = [
  { y: 745, hp: 110, x0: 905, dx: 42, n: 8, srcs: FUNDO, tom: 0.8 },
  { y: 775, hp: 120, x0: 890, dx: 44, n: 8, srcs: MEIO, tom: 0.9 },
  { y: 806, hp: 132, x0: 880, dx: 42, n: 9, srcs: FRENTE, tom: 1 },
].flatMap((f, fi) => Array.from({ length: f.n }, (_, i) => {
  const p = wp(f.x0 + i * f.dx, f.y, HP), hw = hwP(f.hp, HP);
  return { src: f.srcs[i], x: p[0], y: p[1], hw, tom: f.tom, flip: (i + fi) % 2 === 1, k: fi * 8 + i };
}));
const NO: V2 = wp(1010, 560, HP), T_REDE = 370.05, T_FIOS = 370.95;
const redeL: Layer[] = REDE.map((b) => boneco(b.src, b.x, b.y, HP - 0.02 * (b.y / 1000), b.hw, { flip: b.flip, tom: b.tom },
  { from: T_REDE + b.k * 0.025, mv: (t) => desl(HP, 260 * (1 - outC(lin(t, T_REDE + b.k * 0.025, T_REDE + b.k * 0.025 + 0.4))), 0) }));
const Fios: React.FC<{ w: number; h: number; cam: Key[] }> = ({ w, h, cam }) => {
  const NOW = useNow(), p = clamp((NOW - T_FIOS) / 0.55), q = clamp((NOW - T_FIOS - 0.45) / 0.4);
  const N = proj(cam, NOW, NO, HP), D = proj(cam, NOW, DEDO, HP), s = esc(cam, NOW, HP);
  const linha = (A: V2, B: V2, u: number, k: number) => <path key={k} d={`M ${A[0] + 140} ${A[1] + 110} L ${A[0] + (B[0] - A[0]) * u + 140} ${A[1] + (B[1] - A[1]) * u + 110}`} stroke="rgba(244,236,214,.9)" strokeWidth={Math.max(1.2, 0.012 * s * 60)} fill="none" />;
  return <svg style={{ position: "absolute", left: 0, top: 0, width: w, height: h, overflow: "visible" }}>
    {REDE.map((b, i) => linha(proj(cam, NOW, [b.x, b.y - 0.97 * b.hw], HP), N, p, i))}
    {q > 0 ? linha(N, D, q, 99) : null}
    {p > 0.9 ? <circle cx={N[0] + 140} cy={N[1] + 110} r={Math.max(3, 0.05 * s * 60)} fill="#efe6cf" /> : null}
  </svg>;
};
// os dois caminhos a giz no chão, a partir dos pés dela
const CH_C: V2 = wp(660, 725, HP - 0.05), CH_WW = hwP(680, HP - 0.05), CH_HH = hwP(70, HP - 0.05);
const Caminhos: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), a = lin(NOW, 365.3, 365.85), b = lin(NOW, 366.15, 366.7), o = 1 - lin(NOW, 368.1, 368.4);
  // em px da pintura relativos ao canto (320, 737) da faixa 680 × 70
  const seta = (pts: string, head: string, u: number) => <><path d={pts} pathLength={1} strokeDasharray={`${u} 1`} stroke="rgba(250,248,240,.92)" strokeWidth={4.5} fill="none" strokeLinecap="round" />
    {u > 0.96 ? <path d={head} stroke="rgba(250,248,240,.92)" strokeWidth={4.5} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null}</>;
  return <svg viewBox="0 0 680 70" style={{ width: w, height: h, overflow: "visible", opacity: o, filter: "drop-shadow(0 0 3px rgba(255,255,255,.35))" }}>
    {seta("M 262 12 Q 190 40 72 52", "M 92 38 L 72 52 L 94 62", a)}
    {seta("M 318 12 Q 420 40 590 52", "M 568 38 L 590 52 L 566 62", b)}
  </svg>;
};
const CAL_P = wp(787, 255, HW0 - 0.1), CAL_WW = hwP(150, HW0 - 0.1), CAL_HH = (CAL_WW * 190) / 150, T_CAL = 368.45;
const CAM_B: Key[] = [
  K(T_AB - 0.36, asFace, 5.6, 0), K(347.55, [asFace[0], asFace[1] + 4], 5.4, 0, "l"),     // o rosto dela (dissolvido sobre a foto)
  ...segura(348.85, 349.95, wp(720, 520, HP), 1.2, 0, "io"),                              // «Londres»: a sala inteira
  ...segura(350.45, 351.5, wp(590, 470, HP), 4.4, 0, "io"),                               // «un niño pequeño»: ela e o menino
  ...segura(351.85, 352.85, wp(660, 430, HP), 4.9, 0, "io"),                              // «sin hablar inglés»: o jornal
  ...segura(353.55, 357.55, wp(745, 380, HP), 3.9, 0, "io"),                              // «sin amigos españoles»: a porta
  ...segura(358.35, 359.85, wp(1240, 520, HP), 6.6, 0, "io"),                             // «casi sin ver a su marido»: a cadeira vazia
  ...segura(360.9, 361.95, wp(760, 470, HP), 2.0, 0, "io"),                               // «a mediados de 1943»: de pé, mala feita
  ...segura(362.45, 363.65, [aaFace[0] + 40, aaFace[1] + 150], 3.6, 0, "io"),             // «no puede más»
  ...segura(364.1, 364.55, [aaFace[0] + 50, aaFace[1] + 70], 5.0, 0, "io"),               // «amenaza»
  ...segura(365.15, 368.2, [0, 0], 0, 0, "io"),            // a sala inteira: ela de corpo inteiro, os dois caminhos no chão
  ...segura(368.85, 369.95, wp(745, 330, HP), 4.2, 0, "io"),                              // «faltaba un año para el Día D»: o calendário
  ...segura(370.6, 371.95, wp(860, 560, HP), 1.5, 0, "io"),                               // a rede inteira presa por um fio
  ...segura(372.55, T_BC + 0.4, [DEDO[0] - 70, DEDO[1] + 40], 4.9, 0, "io"),               // «todo dependía de que ella callara»
];
const hendonB = (cam: Key[]) => [
  ninoL(),
  ...araceliB,
  ...redeL,
  H((w, h) => <Caminhos w={w} h={h} />, CH_C[0], CH_C[1], CH_C ? HP - 0.05 : HP, CH_WW, CH_HH, { from: 365.2, to: 368.45 }),
  H((w, h) => <CalParede w={w} h={h} dia={369.44} />, CAL_P[0], CAL_P[1], HW0 - 0.1, CAL_WW, CAL_HH, { from: T_CAL, mv: (t) => ({ ...desl(HW0 - 0.1, 0, -60 * (1 - outC(lin(t, T_CAL, T_CAL + 0.35)))), o: lin(t, T_CAL, T_CAL + 0.2) }) }),
];
const sHendon: Shot = { a: T_AB, b: T_BC, fade: 0.7, atmos: { poeira: 10, seed: 63 },
  focus: (t) => kfoco(t, [[T_AB, HP], [351.6, HP], [351.95, HT], [352.95, HT], [353.5, 36], [357.5, 36], [358.0, HP], [368.6, HP], [368.9, 30], [369.95, 30], [370.4, HP]]), // o foco vai ao jornal e à porta (o que as etiquetas nomeiam)
  layers: [FONTES, ...hendon(CAM_B, T_AB - 0.4, T_BC + 0.4, hendonB(CAM_B)),
    hud(CAM_B, 6.5, (w, h) => <Fios w={w} h={h} cam={CAM_B} />, { from: T_FIOS }),
    // as três etiquetas da solidão, presas ao que nomeiam; as duas primeiras saem antes de a câmera ir à cadeira (senão cortadas na borda)
    etq("SIN INGLÉS", CAM_B, 352.4, JORNAL, HT, [-250, -150], HT - 0.3, 56, 352.07, { to: 357.85, mv: sai(357.55, 357.85) }),
    etq("SIN AMIGOS ESPAÑOLES", CAM_B, 355.0, PORTA, HW0, [420, -40], HW0 - 0.3, 56, 354.31, { to: 357.85, mv: sai(357.55, 357.85) }),
    etq("CASI SIN MARIDO", CAM_B, 359.0, CHAPEU, HP, [-330, -250], HP - 0.3, 56, 358.05, { to: 359.8, mv: sai(359.55, 359.8) }),
    H((w, h) => <Letreiro w={w} h={h} l1="LONDRES" l2="MEDIADOS DE 1943" from={360.7} />, wp(1000, 235, HT - 0.2)[0], wp(1000, 235, HT - 0.2)[1], HT - 0.2, hwP(420, HT - 0.2), hwP(140, HT - 0.2), { from: 360.7, to: 362.45, mv: sai(362.2, 362.45) }),
    T("VOLVER A ESPAÑA", wp(330, 700, HP - 0.05)[0], wp(330, 700, HP - 0.05)[1], HP - 0.05, 40, 365.42, { ...LABEL_B, fontFamily: "Baloo" }, 0.4, 368.4),
    T("LA EMBAJADA", wp(965, 700, HP - 0.05)[0], wp(965, 700, HP - 0.05)[1], HP - 0.05, 40, 366.3, { ...LABEL_B, fontFamily: "Baloo" }, 0.35, 368.4),
    hud(CAM_B, 6.5, (w, h) => <AlgemasVoo w={w} h={h} />, { from: T_ALG[0] })],
  cam: CAM_B };
void CADEIRA;

// ---------------------------------------------------------------------------------------------------------------------
// C · o escritório inglês (T_BC → T_CD): as algemas acabam de cruzar; o Juan propõe; «GARBO»; o Tomás anota; a transcrição
// se escreve com a voz; «por culpa de ella»; a câmera entra na margem em branco do papel.
// Fatias: p2 tampo da mesa, abajur, cadeira (18,74); p3 frente da mesa e o tapete (12,77). ⚠ a p1 tem uma 2ª mesa inventada
// atrás da verdadeira: câmera quase sem ir de lado.
// ---------------------------------------------------------------------------------------------------------------------
export const DS_DES = [40, 33.84, 18.74, 12.77, 6];
const DP = 12.77;
const JP = "c6-juan-propone", JP_X = 440, JP_Y = 748, JP_H = 540;
const TO = "c0-tomas-anota", TO_X = 1190, TO_Y = 750, TO_H = 600;
const jpFace = faceP(JP, JP_X, JP_Y, DP, JP_H), jpPeito = ptP(JP, JP_X, JP_Y, DP, JP_H, 0.5, 0.36);
const PL_D = 18.6, PL_PX = 172, PL_C: V2 = wp(800, 360, PL_D), PL_WW = hwP(PL_PX, PL_D), PL_HH = (PL_WW * PL_UH) / PL_UW;
const plU = (ux: number, uy: number): V2 => [PL_C[0] + (ux / PL_UW - 0.5) * PL_WW, PL_C[1] + (uy / PL_UH - 0.5) * PL_HH];
const zPl = (lpx: number) => PL_D - (PL_WW * F) / lpx; // z para o papel ter lpx de largura na tela
const CAM_C: Key[] = [
  K(T_BC - 0.1, [jpPeito[0] + 60, jpPeito[1] - 10], 4.6, 0), K(374.6, [jpPeito[0] + 50, jpPeito[1] - 12], 4.8, 0, "l"),
  ...segura(375.0, 375.55, [jpPeito[0] + 40, jpPeito[1] - 14], 5.0, 0, "io"),       // «el propio Garbo… propone»
  ...segura(376.05, 379.2, plU(150, 150), zPl(560), 0, "io"),                         // o papel se escreve (nada se mexe)
  K(T_CD + 0.2, plU(150, 330), zPl(2600), 0, "i"),                                    // entra na margem em branco
];
const sDespacho: Shot = { a: T_BC, b: T_CD, fade: 0, atmos: { poeira: 14, seed: 65, raios: { x: 0.62, ang: 18, cor: "rgba(210,220,235,.4)", forca: 0.25 } },
  focus: (t) => kfoco(t, [[T_BC, DP], [375.6, DP], [376.0, PL_D], [400, PL_D]]),
  layers: [FONTES, ...[...BGP("prof/cen-despacho-britanico", DS_DES),
    pessoa(JP, JP_X, JP_Y, DP, JP_H, { life: 0.4 }),
    pessoa(TO, TO_X, TO_Y, DP, TO_H, { life: 0.4, flip: true }),
    H((w, h) => <PapelPlan w={w} h={h} />, PL_C[0], PL_C[1], PL_D, PL_WW, PL_HH)].flatMap((L) => longe(L, CAM_C, T_BC, T_CD + 0.3)),
    etq("GARBO", CAM_C, 375.2, jpFace, DP, [-330, -60], DP - 0.2, 60, 374.88, { to: 375.85, mv: sai(375.6, 375.85) }),
    hud(CAM_C, 6.5, (w, h) => <AlgemasVoo w={w} h={h} />, { to: T_ALG[1] })],
  cam: CAM_C };

// ---------------------------------------------------------------------------------------------------------------------
// D1 · Hendon (T_CD → T_DD): o papel do outro lado da lente vira o recado e pousa no colo dela; a venda cruza a lente
// ---------------------------------------------------------------------------------------------------------------------
const RC_D = HP - 0.15, RC_C = ptP(AS, AS_X, AS_Y, HP, AS_H, 0.42, 0.62), RC_WW = hwP(150, RC_D), RC_HH = (RC_WW * RC_UH) / RC_UW;
const CAM_D1: Key[] = [...segura(T_CD, 380.15, [RC_C[0] + 30, RC_C[1] - 110], 4.7, 0, "l"), ...segura(380.6, T_DD + 0.5, [RC_C[0] + 20, RC_C[1] - 95], 5.1, 0, "io")];
const COBRE_P: Ret = { x: 960, y: 540, u: 10.6, rot: 2, sk: 0 };
const vooRecado: Layer = hud(CAM_D1, 6.5, (w, h) => <Voo w={w} h={h} t0={T_CD} t1={380.3} de={() => COBRE_P}
  para={(t) => { const c = proj(CAM_D1, t, RC_C, RC_D); return { x: c[0], y: c[1], u: (esc(CAM_D1, t, RC_D) * RC_WW) / RC_UW, rot: -4, sk: 0 }; }}
  ease={(p) => 1 - Math.pow(1 - p, 2.4)} arco={-30} pw={RC_UW} ph={RC_UH}
  face={(t, p) => { const v = vira(p, 0.3, 0.72); return { node: <Recado verso={!v.depois} />, fx: v.fx }; }} />, { to: 380.3 });
const recadoMao: Layer = H((w) => <div style={{ transform: `scale(${w / RC_UW}) rotate(-4deg)`, transformOrigin: "0 0" }}><Recado /></div>, RC_C[0], RC_C[1], RC_D, RC_WW, RC_HH, { from: 380.3 });
const sRecado: Shot = { a: T_CD, b: T_DD, fade: 0, atmos: { poeira: 12, seed: 67 }, focus: HP,
  layers: [FONTES, ...hendon(CAM_D1, T_CD, T_DD + 0.5, [ninoL(), pessoa(AS, AS_X, AS_Y, HP, AS_H, { life: 0.3 })]), recadoMao, vooRecado,
    hud(CAM_D1, 6.5, (w, h) => <VendaVoo w={w} h={h} />, { from: T_VEN[0] })],
  cam: CAM_D1 };

// ---------------------------------------------------------------------------------------------------------------------
// D2 · o campo de interrogatórios (T_DD → T_DE), fatias nítidas (acaba na pintura inteira, que vira uma foto). Fatias: p2
// janela, radiador, porta (23,43); p3 a mesa, as cadeiras e o chão (13,94); o vidro escuro no fundo (40).
// ⚠ a mesa e as cadeiras estão na p2 E na p3 (e um pedaço da luminária na p3): câmera quase sem ir de lado.
// ---------------------------------------------------------------------------------------------------------------------
export const DS_CAM = [40, 36.76, 23.43, 13.94, 6];
const CP = 13.94;
const JS = "c6-juan-preso", JS_X = 1023, JS_Y = 713, JS_H = 390;     // a cadeira do recorte por cima da cadeira pintada
const JL_X = 1000, JL_Y = 716, JL_H = 470;                            // «liberado»: de pé, algemas abertas na mão
const AV = "c6-araceli-vendada", AV_X = 455, AV_Y = 770, AV_H = 520;
const AF = "c6-araceli-firma", AF_X = 440, AF_Y = 768, AF_H = 520;
const T_VE = 385.15, T_SWAP_F = 385.7, T_LIB = 395.46;
const jsPeito = ptP(JS, JS_X, JS_Y, CP, JS_H, 0.42, 0.45), afPeito = ptP(AF, AF_X, AF_Y, CP, AF_H, 0.5, 0.33);
// o interior do vidro (px da pintura) e quem olha por trás dele (pequenos, escurecidos pelo vidro)
const VID = { x0: 512, y0: 206, x1: 1032, y1: 442 };
const VIDRO_G = [{ src: "c0-tomas-anota", x: 700, y: 640, hp: 400, flip: false }, { src: "c3-jefe-lee", x: 872, y: 640, hp: 392, flip: false }];
const VidrioGente: React.FC<{ o: number }> = ({ o }) => (
  <div style={{ position: "absolute", left: VID.x0, top: VID.y0, width: VID.x1 - VID.x0, height: VID.y1 - VID.y0, overflow: "hidden" }}>
    <div style={{ position: "absolute", inset: 0, opacity: o, filter: "brightness(.6) saturate(.75)" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 55% 60%, rgba(120,130,120,.35), rgba(0,0,0,0) 70%)" }} />
      {VIDRO_G.map((g) => { const w = g.hp * asp(g.src); return <Img key={g.src} src={staticFile(DIR + g.src + ".png")} maxRetries={10}
        style={{ position: "absolute", left: g.x - VID.x0 - w / 2, top: g.y - VID.y0 - g.hp, width: w, height: g.hp, transform: g.flip ? "scaleX(-1)" : undefined }} />; })}
    </div>
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(115deg, rgba(170,195,210,.12) 0, rgba(170,195,210,.04) 30%, rgba(0,0,0,0) 44%, rgba(170,195,210,.06) 58%, rgba(0,0,0,0) 72%)" }} />
  </div>
);
const VidroLuz: React.FC<{ w: number; h: number }> = ({ w }) => {
  const NOW = useNow(), o = io(lin(NOW, 386.1, 386.6)), k = w / (VID.x1 - VID.x0);
  return <div style={{ width: w, height: "100%", position: "relative", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: -VID.x0 * k, top: -VID.y0 * k, width: 1536, height: 1024, transform: `scale(${k})`, transformOrigin: "0 0" }}><VidrioGente o={o} /></div></div>;
};
const VD_D = 39.9, VD_C: V2 = wp((VID.x0 + VID.x1) / 2, (VID.y0 + VID.y1) / 2, VD_D), VD_WW = hwP(VID.x1 - VID.x0, VD_D), VD_HH = hwP(VID.y1 - VID.y0, VD_D);
const vidroL: Layer = H((w, h) => <VidroLuz w={w} h={h} />, VD_C[0], VD_C[1], VD_D, VD_WW, VD_HH);
// a declaração na mesa, perto dela
const DC_D = CP - 0.1, DC_PX = 142, DC_C: V2 = wp(645, 395, DC_D), DC_WW = hwP(DC_PX, DC_D), DC_HH = (DC_WW * DC_UH) / DC_UW;
const zDc = (lpx: number) => DC_D - (DC_WW * F) / lpx;
const VE_D = CP - 0.05, VE_W = 190, VE_C: V2 = wp(505, 772, VE_D);
const CAM_D2: Key[] = [
  K(T_DD - 0.25, wp(590, 470, CP), 3.0, 0), K(384.85, wp(600, 475, CP), 3.3, 0, "l"),   // x ≥ 590: a borda esquerda das fatias não aparece     // ela entra vendada, devagar
  ...segura(385.55, 386.1, [jsPeito[0], jsPeito[1] - 25], 4.6, 0, "io"),   // z ≤ 4,6: mais perto, o chão da fatia do fundo (mesa fantasma) aparece no vão                                         // «y ahí lo ve»: ele, «preso»
  ...segura(386.95, 387.3, wp(768, 440, CP), 0.9, 0, "io"),                                // «"preso"»: recua; atrás do vidro, o Tomás e o chefe
  ...segura(387.95, 389.45, wp(720, 470, CP), 2.4, 0, "io"),                              // ela, o papel e ele sentado (antes: meio rosto dele cortado na borda)             // «después la obligan a firmar»
  ...segura(389.95, 394.4, DC_C, zDc(560), 0, "io"),                                       // a declaração (nada se mexe)
  ...segura(395.35, T_DE + 0.3, [0, 0], 0, 0, "io"),                                       // «liberan»: a pintura inteira (vira foto)
];
const vendadaMv = (t: number) => { const u = lin(t, T_DD, 384.9), e = u < 0.45 ? 0.62 * outC(u / 0.45) : 0.62 + 0.38 * outC((u - 0.45) / 0.55); return desl(CP, -230 * (1 - e), 0); };
const campoD2: Layer[] = [
  vidroL,
  pessoa(JS, JS_X, JS_Y, CP, JS_H, { life: 0.3, to: T_LIB }),
  pessoa(JP, JL_X, JL_Y, CP, JL_H, { life: 0.3, from: T_LIB }),
  { ...pessoa(AV, AV_X, AV_Y, CP, AV_H, { life: 0, to: T_SWAP_F }), mv: vendadaMv },
  pessoa(AF, AF_X, AF_Y, CP, AF_H, { life: 0.3, from: T_SWAP_F }),
  O("venda", VE_C[0], VE_C[1] - hwP(VE_W / asp("venda"), VE_D) / 2, VE_D, hwP(VE_W / asp("venda"), VE_D), { from: T_SWAP_F, to: 395.3, mv: sai(395.0, 395.3) }),
  H((w, h) => <Declaracion w={w} h={h} />, DC_C[0], DC_C[1], DC_D, DC_WW, DC_HH, { from: 388.7, to: 395.3,
    mv: (t) => ({ ...desl(DC_D, 160 * (1 - outC(lin(t, 388.7, 389.1))), 0), o: lin(t, 388.7, 388.85) * (1 - lin(t, 394.95, 395.3)) }) }),
];
const sCampo: Shot = { a: T_DD, b: T_DE, fade: 0.45,
  focus: (t) => kfoco(t, [[T_DD, CP], [400, CP]]),
  layers: [FONTES, ...[...nitido(BGP("prof/cen-campo-interrogatorio", DS_CAM)), ...campoD2].flatMap((L) => longe(L, CAM_D2, T_DD - 0.3, T_DE + 0.3)),
    H((w, h) => <Letreiro w={w} h={h} l1="CAMPO DE INTERROGATORIOS" l2="1943" from={382.9} />, wp(960, 195, 36.6)[0], wp(960, 195, 36.6)[1], 36.6, hwP(860, 36.6), hwP(95, 36.6), { from: 382.9, to: 385.3, mv: sai(385.0, 385.3) }),
    hud(CAM_D2, 6.5, (w, h) => <VendaVoo w={w} h={h} />, { to: T_VEN[1] }),
    etq("SERVICIO SECRETO BRITÁNICO", CAM_D2, 387.1, wp(790, 300, VD_D), VD_D, [420, -215], 33, 50, 386.95, { to: 387.75, mv: sai(387.5, 387.75) })],
  cam: CAM_D2 };

// ---------------------------------------------------------------------------------------------------------------------
// E · a mesa do arquivo de novo (T_DE → FIM): a câmera sai de dentro da foto (a pintura inteira do campo) e mostra as duas
// fotos lado a lado; «ESPIONAJE DE HITLER» | «ARACELI · 1943»; a mesma tesoura; a foto real dela; a frase final; a folha do
// calendário vira para 1944, que é o mapa: mergulho no portal (o capítulo 7 abre no mapa).
// ---------------------------------------------------------------------------------------------------------------------
const FT_D = 8.2, FT_HP = 190;                                       // as duas fotos (altura em px de tela com a câmera em z = 0)
const FL_P = wp(728, 700, FT_D), FR_P = wp(1132, 700, FT_D);
const FIG_R: Fig[] = [fig(JP, JL_X, JL_Y, CP, JL_H), fig(AF, AF_X, AF_Y, CP, AF_H)];
const FIG_L: Fig[] = [{ src: ALE, x: ALE_P[0], yF: ALE_P[1], d: ALE_D, hw: ALE_HW }];
const Legenda: React.FC<{ w: number; h: number; txt: string; from: number; children: React.ReactNode }> = ({ w, h, txt, from, children }) => {
  const NOW = useNow(), o = clamp((NOW - from) / 0.25);
  return <div style={{ width: w, height: h, position: "relative" }}>{children}
    <div style={{ position: "absolute", left: -h * 0.07, right: -h * 0.07, top: h * 1.006, textAlign: "center", fontFamily: MAQ, fontWeight: 700, fontSize: h * 0.052, color: "#2a2018", opacity: o, whiteSpace: "nowrap" }}>{txt}</div></div>;
};
const T_SAI_F: [number, number] = [401.55, 402.15];
const saiFoto = (dir: number) => (t: number) => { const e = io(lin(t, T_SAI_F[0], T_SAI_F[1])); return { ...desl(FT_D, dir * 260 * e, 520 * e), o: 1 - lin(t, T_SAI_F[1] - 0.2, T_SAI_F[1]) }; };
const fotoL: Layer = portalL((w, h) => <Legenda w={w} h={h} txt="ESPIONAJE DE HITLER" from={397.62}><Retrato bg="cen-oficina-madrid" figs={FIG_L} w={w} h={h} moldura="foto" /></Legenda>,
  FL_P[0], FL_P[1], FT_D, FT_HP, { to: T_SAI_F[1], mv: saiFoto(-1) });
const fotoR: Layer = portalL((w, h) => <Legenda w={w} h={h} txt="ARACELI · 1943" from={398.2}><Retrato bg="cen-campo-interrogatorio" figs={FIG_R} w={w} h={h} moldura="foto" dentro={<VidrioGente o={1} />} /></Legenda>,
  FR_P[0], FR_P[1], FT_D, FT_HP, { to: T_SAI_F[1], mv: saiFoto(1) });
const TJ_D = 8.17, TJ_W = 118, TJ_C: V2 = wp(930, 742, TJ_D), T_TIJ = 398.72;
const tijeras: Layer = O("tijeras", TJ_C[0], TJ_C[1], TJ_D, hwP(TJ_W / asp("tijeras"), TJ_D), { from: T_TIJ, to: T_SAI_F[1],
  mv: (t) => { const u = clamp((t - T_TIJ) / 0.3), b = t > T_TIJ + 0.3 ? Math.exp(-(t - T_TIJ - 0.3) * 10) * Math.abs(Math.sin((t - T_TIJ - 0.3) * 22)) * 14 : 0, e = io(lin(t, T_SAI_F[0], T_SAI_F[1]));
    return { ...desl(TJ_D, 0, -520 * (1 - u * u) - b + 520 * e), rot: -28 + 14 * (1 - u), o: 1 - lin(t, T_SAI_F[1] - 0.2, T_SAI_F[1]) }; } });
// a foto real dela entra na palavra «mujer» e fica até o fim
const FRL_D = 8.15, FRL_W = 112, FRL_C: V2 = wp(1365, 712, FRL_D), FRL_WW = hwP(FRL_W, FRL_D), FRL_HH = FRL_WW * FR_RAZ, T_FREAL = 399.3;
const fotoReal: Layer = H((w, h) => <FotoReal w={w} h={h} />, FRL_C[0], FRL_C[1], FRL_D, FRL_WW, FRL_HH, { from: T_FREAL,
  mv: (t) => ({ ...desl(FRL_D, 0, 420 * (1 - outC(lin(t, T_FREAL, T_FREAL + 0.45)))), rot: 3, o: lin(t, T_FREAL, T_FREAL + 0.15) }) });
// a frase final e o calendário de mesa
const CI_D = 8.18, CI_PX = 330, CI_C: V2 = wp(915, 700, CI_D), CI_WW = hwP(CI_PX, CI_D), CI_HH = (CI_WW * CI_UH) / CI_UW, T_CITA = 401.62;
const CM_D = 8.2, CM_PX = 172, CM_C: V2 = wp(640, 670, CM_D), CM_WW = hwP(CM_PX, CM_D), CM_HH = (CM_WW * CM_UH) / CM_UW, T_CAL2 = 401.75;
const cmU = (ux: number, uy: number, d = CM_D): V2 => { const c = wp(640, 670, d), ww = hwP(CM_PX, d), hh = (ww * CM_UH) / CM_UW; return [c[0] + (ux / CM_UW - 0.5) * ww, c[1] + (uy / CM_UH - 0.5) * hh]; };
const MAPA_D = CM_D - 0.01, MAPA_C = cmU(CM_UW / 2, CM_HEAD + (CM_UH - CM_HEAD) / 2, MAPA_D);
const MAPA_HP = ((CM_UH - CM_HEAD) / CM_UH) * CM_PX * (CM_UH / CM_UW) * PX;       // a figura (1,5 : 1) vista com a câmera em z = 0
const entra = (d: number, a: number) => (t: number) => ({ ...desl(d, 0, 480 * (1 - outC(lin(t, a, a + 0.5)))), o: lin(t, a, a + 0.15) });
const PERTO: V2 = wp(930, 700, CI_D);
const CAM_E: Key[] = (() => {
  const zIn = FT_D * (1 - FT_HP / 1400);
  const MG = mergulho(408.62, 409.15, PERTO, zLarg(CI_D, 1060), MAPA_C, MAPA_D, MAPA_HP, 9).slice(1);
  // sai da foto da direita (o reverso de um mergulho) até as duas fotos lado a lado
  const out = mergulho(T_DE, 397.75, wp(930, 690, FT_D), zLarg(FT_D, 830), FR_P, FT_D, FT_HP, 8).map((k) => k);
  const rev = out.map((k, i) => [T_DE + 397.75 - out[out.length - 1 - i][0], ...out[out.length - 1 - i].slice(1)] as unknown as Key);
  rev[0] = K(T_DE, FR_P, zIn, 0);
  return [
    ...rev.map((k, i) => (i === 0 ? k : ([k[0], k[1], k[2], k[3], 0, "l"] as unknown as Key))),
    ...segura(398.15, 399.35, [wp(930, 690, FT_D)[0], wp(930, 690, FT_D)[1] - 4], zLarg(FT_D, 820), 0, "io"), // as duas fotos; «EL MISMO TRUCO»; a tesoura cai (nada se mexe)
    ...segura(399.95, 401.45, wp(1235, 706, FT_D), zLarg(FT_D, 520), 0, "io"),                      // «la mujer que le había abierto la puerta»
    ...segura(402.3, 408.62, PERTO, zLarg(CI_D, 1060), 0, "io"),                                    // a frase do arquivo (nada se mexe)
    ...MG,                                                                                            // a folha vira: 1944 é o mapa
    [FIM + 0.3, ...MG[MG.length - 1].slice(1, 5), "l"] as unknown as Key,                              // o mapa já cheio no último quadro (409,2)
  ];
})();
const sArquivoFim: Shot = { a: T_DE, b: FIM, fade: 0, atmos: { poeira: 14, seed: 69 },
  focus: (t) => kfoco(t, [[T_DE, FT_D], [408.6, FT_D], [FIM, MAPA_D]]),
  layers: [FONTES, ...arquivo().flatMap((L) => longe(L, CAM_E, T_DE, FIM)),
    fotoL, fotoR, tijeras, fotoReal,
    { ...T("EL MISMO TRUCO", wp(930, 590, 8.16)[0], wp(930, 590, 8.16)[1], 8.16, 30, 398.82, LABEL_B, 0.4, 399.5), mv: sai(399.3, 399.5) },   // sai antes de a câmera andar (senão cortado na borda)
    H((w, h) => <Cita w={w} h={h} />, CI_C[0], CI_C[1], CI_D, CI_WW, CI_HH, { from: T_CITA, mv: entra(CI_D, T_CITA) }),
    H((w, h) => <CalMesa w={w} h={h} />, CM_C[0], CM_C[1], CM_D, CM_WW, CM_HH, { from: T_CAL2, mv: entra(CM_D, T_CAL2) }),
    portal("cen-mapa-europa", MAPA_C[0], MAPA_C[1], MAPA_D, MAPA_HP, { from: T_CAL2, mv: entra(MAPA_D, T_CAL2) }),
    H((w, h) => <Hoja1943 w={w} h={h} />, cmU(CM_UW / 2, CM_UH / 2, CM_D - 0.02)[0], cmU(CM_UW / 2, CM_UH / 2, CM_D - 0.02)[1], CM_D - 0.02, hwP(CM_PX, CM_D - 0.02), hwP(CM_PX, CM_D - 0.02) * (CM_UH / CM_UW),
      { from: T_CAL2, to: T_VIRA[1] + 0.02, mv: entra(CM_D - 0.02, T_CAL2) })],
  cam: CAM_E };

export const SHOTS: Shot[] = [sArquivo, sHendon, sDespacho, sRecado, sCampo, sArquivoFim];
// a casa real (foto de 2020, de longe: o número da casa não aparece); canto de cima à direita livre enquanto está no ar
export const CARDS: Card[] = [
  { src: "casa-hendon-c6", a: 348.7, b: 350.4, w: 430, titulo: "FOTO REAL · 2020", sub: "su casa de Londres, hoy", rot: 2 },
];
void CP_HH; void PL_HH; void afPeito;
