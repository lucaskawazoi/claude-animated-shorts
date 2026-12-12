import "./medidas";
// Capítulo 0 do ECR3 «Garbo» (0 → 42,3 s, «la esquela»): a abertura, que é a amostra. Uma câmera só, cinco lugares.
// A · a rua do porto de Liverpool fatiada → a câmera mergulha no jornal pendurado na banca e fica dentro da página: o aviso
//     de GERBERS, o lápis que circula, o boneco de papel preso com alfinete como retratinho, «RECONSTRUCCIÓN»; o recorte
//     se solta da página e voa até a lente;
// B · Madri: o mesmo recorte pousa na mão do alemão; o mapa (alfinete em Liverpool, fio até o boneco de papel na mesa),
//     a fita preta, a viúva desliza; IMPACTO no «nunca»: os dois bonecos balançam e tombam chapados, «NO EXISTIÓ»; a
//     tesoura cruza a lente;
// C · Londres: os dois caídos estão na mesa do Juan; recua até ele (tesoura, aparas), «JUAN PUJOL», o Tomás entra; voa até
//     o organograma real (IMPACTO no «veintisiete», «27», nada se mexe), recua até as três fileiras de bonecos no tapete com
//     o Juan atrás; HISTORIA, OFICIO, GASTOS; a etiqueta de preço voa até a lente e, do outro lado,
// D · em Madri vira «LA CUENTA» no espeto; IMPACTO no «pagó» (o maço bate na mesa), «PAGADO»; as três perguntas a giz no
//     mesmo escritório; as duas medalhas; IMPACTO no «muerte»: a esquela do Juan cai, a câmera mergulha na foto dela →
// E · a porta da embaixada, Madri 1941: o Juan de costas ao pé da escada, a câmera recua, «EL HOMBRE QUE NADIE QUISO».
// Nenhum símbolo nazista em quadro: a Cruz de Ferro é a foto real com o centro pintado de esmalte (c0-cruz.png).
// Ver ../../../../../videos/ecos-camadas/MONTAGEM.md e ecr3-garbo/PLANO.md.
import React from "react";
import { Img, staticFile } from "remotion";
import { camAt } from "../../ponzi/motor";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { BGP, F, K, O, T, CHALK, YELLOW, clamp, mergulho, outC } from "../kit";
import { DIM, PX, Wp, pt, face, Pg, H, useNow, lin, GOLD, SIGN, Retrato, portalL, Stamp } from "../camadas";
import type { Fig, V2 } from "../camadas";

// ---------------------------------------------------------------------------------------------------------------------
// utilidades
// ---------------------------------------------------------------------------------------------------------------------
export const DIR = "edt/ecr3/"; // FRAME.dir só vale depois do setFrame do índice, e o render de H roda antes
export const fr = (n: number) => n / 30;
export const r01 = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
export const asp = (s: string) => DIM[s].w / DIM[s].h;
export const io = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
// ponto de mundo (p, profundidade d) → tela e o inverso, com a câmera de um plano no tempo t (sem o tremor do impacto)
export const proj = (cam: Key[], t: number, p: V2, d: number): V2 => { const c = camAt(cam, t); const k = F / (d - c[3]); return [960 + (p[0] - c[1]) * k, 540 + (p[1] - c[2]) * k]; };
export const unproj = (cam: Key[], t: number, s: V2, d: number): V2 => { const c = camAt(cam, t); const k = (d - c[3]) / F; return [c[1] + (s[0] - 960) * k, c[2] + (s[1] - 540) * k]; };
export const esc = (cam: Key[], t: number, d: number) => F / (d - camAt(cam, t)[3]); // px de tela por unidade de mundo em d
export const desl = (d: number, x: number, y: number) => ({ dx: (x * F) / d, dy: (y * F) / d });
// aparece com um exagero e assenta
export const pop = (t: number, a: number, dur = 0.25) => { if (t < a) return 0.001; const u = clamp((t - a) / dur); return u < 0.6 ? 0.2 + 0.95 * outC(u / 0.6) : 1.15 - 0.15 * outC((u - 0.6) / 0.4); };
// foco por chaves [t, d] com interpolação linear
export const kfoco = (t: number, k: [number, number][]) => { if (t <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (t < k[i][0]) return k[i - 1][1] + (k[i][1] - k[i - 1][1]) * lin(t, k[i - 1][0], k[i][0]); return k[k.length - 1][1]; };
// chega em t0 e fica travada no mesmo enquadramento até t1
export const segura = (t0: number, t1: number, p: V2, z: number, r: number, e: Key[5]): Key[] => [K(t0, p, z, r, e), K(t1, p, z, r, "l")];
// camada presa à câmera: um quadro de 2200 × 1300 px centrado na tela (tela (x, y) = quadro (x − 140, y − 110))
export const hud = (cam: Key[], d: number, node: (w: number, h: number) => React.ReactNode, extra: Partial<Layer> = {}): Layer => ({
  html: node(2200, 1300), w: 2200, h: 1300, x: 0, y: 0, d, sharp: true, ...extra,
  mv: (t) => { const c = camAt(cam, t); return { dx: (c[1] * F) / d, dy: (c[2] * F) / d, s: (d - c[3]) / d }; },
});
// texto e HTML postos por posição e tamanho NA TELA, com a câmera do plano no instante tc
export const Ttela = (txt: string, cam: Key[], tc: number, s: V2, d: number, px: number, from: number, style: React.CSSProperties, write = 0, to?: number): Layer => {
  const p = unproj(cam, tc, s, d); return T(txt, p[0], p[1], d, px / ((esc(cam, tc, d) * d) / F), from, style, write, to);
};
export const Htela = (render: (w: number, h: number) => React.ReactNode, cam: Key[], tc: number, s: V2, d: number, wpx: number, hpx: number, extra: Partial<Layer> = {}): Layer => {
  const p = unproj(cam, tc, s, d), k = esc(cam, tc, d); return H(render, p[0], p[1], d, wpx / k, hpx / k, extra);
};
// some a camada enquanto a câmera está a menos de m da profundidade dela (atravessando: ampliada demais, render pesado)
export const longe = (L: Layer, cam: Key[], a: number, b: number, m = 1.5): Layer[] => {
  const f0 = Math.floor(a * 30), f1 = Math.ceil(b * 30), ok = (f: number) => L.d - camAt(cam, f / 30)[3] >= m;
  const segs: [number, number][] = []; let s = -1;
  for (let f = f0; f <= f1; f++) { if (ok(f)) { if (s < 0) s = f; } else if (s >= 0) { segs.push([s, f - 1]); s = -1; } }
  if (s >= 0) segs.push([s, f1]);
  if (segs.length === 1 && segs[0][0] === f0 && segs[0][1] === f1) return [L];
  return segs.map(([x, y]) => ({ ...L, from: Math.max(L.from ?? -1e9, x === f0 ? -1e9 : x / 30 - 0.001), to: Math.min(L.to ?? 1e9, y === f1 ? 1e9 : y / 30 + 0.001) }));
};
export const FONTES: Layer = { html: <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; } @font-face { font-family: Caveat; src: url(${staticFile("fonts/Caveat-700.woff2")}); font-weight: 700; }`}</style>,
  w: 1, x: 0, y: 0, h: 1, d: 60, sharp: true };
export const GIZ: React.CSSProperties = { ...CHALK, fontFamily: "Baloo" };

// cortes no quadro exato
export const T_AB = fr(179), T_S2B = fr(435), T_BC = fr(489), T_S3B = fr(651), T_CD = fr(771), T_S4B = fr(792), T_S4C = fr(1125), T_EF = fr(1161), FIM = 42.3;
export const HITS = { nunca: 13.96, veintisiete: 21.16, pago: 25.91, muerte: 36.88 };

// ---------------------------------------------------------------------------------------------------------------------
// peças de papel
// ---------------------------------------------------------------------------------------------------------------------
export const PAPEL = "#e8dec6", TINTA = "#1d1813";
export const SERIF = "'Liberation Serif', 'Times New Roman', serif", MASTER = "'Playfair Display', 'Liberation Serif', serif", MAQ = "'Liberation Mono', 'Courier New', monospace";
// linhas de texto miúdo (ilegíveis de propósito: só o aviso de GERBERS é texto de verdade)
export const Relleno: React.FC<{ x: number; y: number; w: number; n: number; lh?: number; seed: number }> = ({ x, y, w, n, lh = 17, seed }) => (
  <>{Array.from({ length: n }, (_, i) => <div key={i} style={{ position: "absolute", left: x, top: y + i * lh, height: lh * 0.42, borderRadius: 2,
    width: w * (i === n - 1 ? 0.3 + 0.35 * r01(i, seed) : 0.86 + 0.14 * r01(i, seed)), background: "rgba(45,36,28,.42)" }} />)}</>
);
export const Regua: React.FC<{ x: number; y: number; w: number; e?: number }> = ({ x, y, w, e = 1.5 }) => <div style={{ position: "absolute", left: x, top: y, width: w, height: e, background: TINTA }} />;
// um aviso fúnebre qualquer (ilegível): sobrenome em negrito + três linhas
export const Avisito: React.FC<{ y: number; seed: number }> = ({ y, seed }) => (
  <>
    <div style={{ position: "absolute", left: 0, top: y, width: 70 + 40 * r01(1, seed), height: 11, background: "rgba(30,24,18,.75)", borderRadius: 2 }} />
    <Relleno x={90 + 30 * r01(2, seed)} y={y + 1} w={300 - 95 - 30 * r01(2, seed)} n={1} seed={seed} />
    <Relleno x={0} y={y + 18} w={300} n={3} seed={seed + 7} />
  </>
);
// o aviso de verdade (texto citado em Pujol & West, 1985); a página é reconstrução e diz isso
export const AVISO_Y = 176; // topo do aviso na coluna (na página: 336)
export const Aviso: React.FC = () => (
  <div style={{ position: "absolute", left: 0, top: AVISO_Y, width: 300, fontFamily: SERIF, fontSize: 26, lineHeight: "32px", color: TINTA, whiteSpace: "nowrap" }}>
    <div><b style={{ letterSpacing: 1 }}>GERBERS</b> — Nov. 19, at</div>
    <div>Bootle, after a long</div>
    <div>illness, WILLIAM…</div>
  </div>
);
// a terceira coluna da página (avisos), em coordenadas próprias: 300 de largura, y = 0 é o y 160 da página
export const Col3: React.FC = () => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 300, height: 1140 }}>
    <div style={{ position: "absolute", left: 0, top: 10, width: 300, textAlign: "center", fontFamily: SERIF, fontWeight: 700, fontSize: 17, lineHeight: "21px", color: TINTA, letterSpacing: 1 }}>BIRTHS, MARRIAGES<br />AND DEATHS</div>
    <Regua x={40} y={58} w={220} />
    <div style={{ position: "absolute", left: 0, top: 63, width: 300, textAlign: "center", fontFamily: SERIF, fontSize: 24, letterSpacing: 7, color: TINTA }}>DEATHS</div>
    <Avisito y={100} seed={1} />
    <Regua x={110} y={166} w={80} e={1} />
    <Aviso />
    <Regua x={110} y={280} w={80} e={1} />
    {[290, 366, 442, 518, 594, 670, 746, 822, 898, 974, 1050].map((y, i) => <React.Fragment key={y}><Avisito y={y} seed={i + 2} /><Regua x={110} y={y + 70} w={80} e={1} /></React.Fragment>)}
  </div>
);
// o recorte: o pedaço da coluna 3 entre y 76 e 536 (o aviso no terço de cima), com borda de tesoura
export const RC_Y0 = 76, RC_W = 300, RC_H = 460;
export const BORDA = "polygon(0.6% 1.2%, 18% 0%, 41% 0.8%, 63% 0.2%, 86% 1%, 99.4% 0%, 100% 24%, 99.2% 51%, 100% 77%, 99.3% 99.2%, 77% 100%, 52% 99.1%, 29% 100%, 7% 99.4%, 0% 98.6%, 0.8% 73%, 0% 47%, 0.7% 22%)";
export const Recorte: React.FC = () => (
  <div style={{ width: RC_W, height: RC_H, position: "relative", overflow: "hidden", clipPath: BORDA, background: `linear-gradient(170deg, #efe6cf, ${PAPEL} 60%, #e1d6bb)` }}>
    <div style={{ position: "absolute", left: 0, top: -RC_Y0 }}><Col3 /></div>
  </div>
);
// a página do jornal (1000 × 1300 unidades): cabeçalho, três colunas, o boneco de papel preso, o rótulo, o lápis
export const PG_W = 1000, PG_H = 1300;
export const CIRC = (() => { const pts = Array.from({ length: 64 }, (_, i) => { const a = -2.6 + (i / 63) * (Math.PI * 2 + 0.75), k = 1 + 0.035 * Math.sin(a * 3) + 0.04 * (i / 63);
  return `${(812 + 168 * k * Math.cos(a)).toFixed(1)},${(381 + 100 * k * Math.sin(a)).toFixed(1)}`; }); return "M " + pts.join(" L "); })();
export const circPt = (p: number): V2 => { const a = -2.6 + p * (Math.PI * 2 + 0.75), k = 1 + 0.035 * Math.sin(a * 3) + 0.04 * p; return [812 + 168 * k * Math.cos(a), 381 + 100 * k * Math.sin(a)]; };
export const T_CIRC: [number, number] = [3.74, 4.14], T_SOLTA = 5.45;
export const Lapis: React.FC<{ p: number; sai: number }> = ({ p, sai }) => {
  const [x, y] = circPt(p);
  return (
    <div style={{ position: "absolute", left: x + sai * 260, top: y - sai * 330, width: 0, height: 0, transform: "rotate(-52deg)" }}>
      <div style={{ position: "absolute", left: 0, top: -9, width: 34, height: 18, background: "linear-gradient(90deg, #3a2a1c 0 22%, #e9c99a 22%)", clipPath: "polygon(0 50%, 100% 0, 100% 100%)" }} />
      <div style={{ position: "absolute", left: 34, top: -9, width: 230, height: 18, background: "linear-gradient(#c8342a, #9c2018)", borderRadius: "0 3px 3px 0" }} />
    </div>
  );
};
export const Pagina: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), s = w / PG_W;
  const circ = lin(NOW, T_CIRC[0], T_CIRC[1]), lab = pop(NOW, 3.45, 0.3);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {/* o varal e os dois prendedores da banca */}
      {[0.2, 0.8].map((x) => <div key={x} style={{ position: "absolute", left: w * x - w * 0.025, top: -h * 0.036, width: w * 0.05, height: h * 0.05, background: "linear-gradient(90deg, #8a6a44, #c9a777 50%, #7a5a36)", borderRadius: w * 0.008, zIndex: 2 }} />)}
      <div style={{ position: "absolute", left: 0, top: 0, width: PG_W, height: PG_H, transform: `scale(${s})`, transformOrigin: "0 0", overflow: "hidden",
        background: `linear-gradient(172deg, #f0e7d0, ${PAPEL} 55%, #dcd0b2)`, boxShadow: "inset 0 0 70px rgba(110,80,30,.28)" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 24, textAlign: "center", fontFamily: MASTER, fontWeight: 700, fontSize: 72, lineHeight: 1, color: TINTA, letterSpacing: 1 }}>LIVERPOOL DAILY POST</div>
        <Regua x={30} y={114} w={940} e={2} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 120, textAlign: "center", fontFamily: SERIF, fontSize: 19, letterSpacing: 3, color: TINTA }}>LIVERPOOL, TUESDAY, NOVEMBER 24, 1942</div>
        <Regua x={30} y={149} w={940} e={2} /><Regua x={30} y={154} w={940} e={1} />
        <div style={{ position: "absolute", left: 340, top: 164, width: 1, height: 1120, background: "rgba(30,24,18,.5)" }} />
        <div style={{ position: "absolute", left: 660, top: 164, width: 1, height: 1120, background: "rgba(30,24,18,.5)" }} />
        {/* coluna 1 */}
        <div style={{ position: "absolute", left: 30, top: 170, width: 300, textAlign: "center", fontFamily: SERIF, fontWeight: 700, fontSize: 26, color: TINTA, letterSpacing: 2 }}>SHIPPING</div>
        <Regua x={110} y={206} w={140} e={1} />
        <Relleno x={30} y={218} w={300} n={21} seed={11} />
        <div style={{ position: "absolute", left: 30, top: 590, width: 300, textAlign: "center", fontFamily: SERIF, fontWeight: 700, fontSize: 24, color: TINTA, letterSpacing: 2 }}>LOCAL NEWS</div>
        <Relleno x={30} y={628} w={300} n={37} seed={12} />
        {/* coluna 2 */}
        <div style={{ position: "absolute", left: 350, top: 170, width: 300, textAlign: "center", fontFamily: SERIF, fontWeight: 700, fontSize: 19, color: TINTA, letterSpacing: 1 }}>CITY AND DISTRICT</div>
        <Relleno x={350} y={300} w={300} n={58} seed={13} />
        {/* coluna 3 (a dos avisos) */}
        <div style={{ position: "absolute", left: 670, top: 160 }}><Col3 /></div>
        {/* o buraco que o recorte deixa quando se solta */}
        {NOW >= T_SOLTA ? <div style={{ position: "absolute", left: 670, top: 160 + RC_Y0, width: RC_W, height: RC_H, clipPath: BORDA, background: "radial-gradient(ellipse at 50% 40%, #3b2c1d, #1d140c)" }} /> : null}
        {/* o boneco de papel pousado na página, como um retratinho (o alfinete no chapéu lia como pompom) */}
        <Img src={staticFile(DIR + "pd-gerbers.png")} maxRetries={10} style={{ position: "absolute", left: 590 - 42, top: 290, height: 192, width: 84, transform: "rotate(-3deg)" }} />
        {/* o rótulo de reconstrução (nossa etiqueta, não é do jornal) */}
        {lab > 0.01 ? (
          <div style={{ position: "absolute", left: 352, top: 194, width: 296, height: 88, transform: `rotate(-1.2deg) scale(${lab})`, background: "#fbf7ea", border: "2.5px solid #8a1f14",
            boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: MAQ, color: "#2a2018", boxShadow: "0 3px 6px rgba(0,0,0,.25)" }}>
            <div style={{ fontWeight: 700, fontSize: 20, letterSpacing: 1, color: "#8a1f14", lineHeight: "28px" }}>PÁGINA RECONSTRUIDA</div>
            <div style={{ fontSize: 16.5, lineHeight: "20px" }}>la esquela real salió el</div>
            <div style={{ fontSize: 16.5, lineHeight: "20px" }}>24 de noviembre de 1942</div>
          </div>) : null}
        {/* o lápis que circula o aviso em «esquela» */}
        <svg viewBox={`0 0 ${PG_W} ${PG_H}`} style={{ position: "absolute", left: 0, top: 0, width: PG_W, height: PG_H, overflow: "visible" }}>
          <path d={CIRC} fill="none" stroke="rgba(178,34,28,.85)" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${circ} 1`} />
        </svg>
        {NOW > T_CIRC[0] - 0.12 && NOW < T_CIRC[1] + 0.4 ? <Lapis p={circ} sai={io(lin(NOW, T_CIRC[1], T_CIRC[1] + 0.35))} /> : null}
      </div>
    </div>
  );
};
// a conta do restaurante (200 × 280): frente com «LA CUENTA» e o carimbo «PAGADO»; o verso é papel liso
export const CU_W = 200, CU_H = 280;
export const Cuenta: React.FC<{ verso?: boolean; selo?: number }> = ({ verso, selo }) => {
  const NOW = useNow();
  return (
    <div style={{ width: CU_W, height: CU_H, position: "relative", background: verso ? "linear-gradient(170deg, #fbf5e2, #ecdfbf)" : "linear-gradient(175deg, #fbf7ec, #efe7d4)" }}>
      {verso ? null : <>
        <div style={{ position: "absolute", left: 0, right: 0, top: 18, textAlign: "center", fontFamily: MAQ, fontWeight: 700, fontSize: 31, letterSpacing: 1, color: "#2a2018" }}>LA CUENTA</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 60, textAlign: "center", fontFamily: MAQ, fontSize: 13, letterSpacing: 2, color: "#4a3d30" }}>GASTOS DE LA RED</div>
        <Regua x={20} y={84} w={160} e={1} />
        <Relleno x={22} y={96} w={156} n={7} lh={18} seed={21} />
        <Regua x={20} y={228} w={160} e={1.5} />
        <div style={{ position: "absolute", left: 22, top: 236, fontFamily: MAQ, fontWeight: 700, fontSize: 17, color: "#2a2018" }}>TOTAL</div>
        <div style={{ position: "absolute", left: 120, top: 243, width: 58, height: 8, background: "rgba(45,36,28,.6)", borderRadius: 2 }} />
        <div style={{ position: "absolute", left: 92, top: 30 - 22, width: 16, height: 16, borderRadius: "50%", background: "#3a3530", opacity: 0.85 }} />
        {selo !== undefined && NOW >= selo ? <div style={{ position: "absolute", left: 6, top: 112, width: 188, height: 78 }}><Stamp txt="PAGADO" from={selo} rot={-13} w={188} h={78} /></div> : null}
      </>}
    </div>
  );
};
// a etiqueta de preço do «GASTOS» (verso liso para o voo)
export const Etiqueta: React.FC<{ w: number; h: number; txt: string; from: number; fio?: V2; verso?: boolean; parada?: boolean }> = ({ w, h, txt, from, fio, verso, parada }) => {
  const NOW = useNow(), k = parada ? 1 : pop(NOW, from, 0.28), ang = parada ? 0 : 4 * Math.sin((NOW - from) * 2.1) * Math.exp(-(NOW - from) * 0.8);
  if (!parada && NOW < from) return null;
  const fs = h * 0.5;
  return (
    <div style={{ width: w, height: h, position: "relative", transform: `rotate(${ang}deg) scale(${k})` }}>
      {fio ? <svg style={{ position: "absolute", left: h * 0.3, top: h * 0.5, width: 1, height: 1, overflow: "visible" }}>
        <path d={`M 0 0 Q ${fio[0] * 0.5} ${fio[1] * 0.5 + h * 0.5} ${fio[0]} ${fio[1]}`} stroke="#f1e8cf" strokeWidth={h * 0.05} fill="none" />
        <path d={`M 0 0 Q ${fio[0] * 0.5} ${fio[1] * 0.5 + h * 0.5} ${fio[0]} ${fio[1]}`} stroke="rgba(60,40,20,.5)" strokeWidth={h * 0.015} fill="none" /></svg> : null}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(170deg, #fbf5e2, #ecdfbf)", border: verso ? "none" : `${h * 0.05}px solid #3a2617`, borderRadius: h * 0.14,
        boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", paddingLeft: h * 0.42, fontFamily: "Baloo", fontSize: fs, color: "#2a1a0e",
        whiteSpace: "nowrap", letterSpacing: fs * 0.04, boxShadow: verso ? undefined : "0 3px 6px rgba(0,0,0,.35)" }}>{verso ? null : txt}</div>
      {verso ? null : <div style={{ position: "absolute", left: h * 0.22, top: h * 0.42, width: h * 0.16, height: h * 0.16, borderRadius: "50%", background: "#3a2617" }} />}
    </div>
  );
};
export const etiqueta = (txt: string, cam: Key[], tc: number, s: V2, d: number, hpx: number, from: number, fio?: V2, extra: Partial<Layer> = {}): Layer => {
  const w = hpx * (txt.length * 0.33 + 1.0);
  return Htela((ww, hh) => <Etiqueta w={ww} h={hh} txt={txt} from={from} fio={fio ? [fio[0] * hh / hpx, fio[1] * hh / hpx] : undefined} />, cam, tc, s, d, w, hpx, { from, ...extra });
};
// letreiro do lugar (placa escura com borda dourada, duas linhas), escrito da esquerda à direita
export const Letreiro: React.FC<{ w: number; h: number; l1: string; l2?: string; from: number }> = ({ w, h, l1, l2, from }) => {
  const NOW = useNow(), p = clamp((NOW - from) / 0.45);
  return (
    <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", clipPath: `inset(-10% ${(1 - p) * 100}% -10% -10%)` }}>
      <div style={{ ...SIGN, fontFamily: "Baloo", textAlign: "center", lineHeight: 1.0, padding: `${h * 0.07}px ${h * 0.2}px ${h * 0.04}px`, border: `${h * 0.05}px solid #c9a24a`, borderRadius: h * 0.08 }}>
        <div style={{ fontSize: h * (l2 ? 0.4 : 0.6), letterSpacing: h * 0.03 }}>{l1}</div>
        {l2 ? <div style={{ fontSize: h * 0.21, letterSpacing: h * 0.025, marginTop: h * 0.02 }}>{l2}</div> : null}
      </div>
    </div>
  );
};
// o boneco de papel: de pé, sem vida (é papel); depois de um tranco balança (bal) e TOMBA DE LADO girando na aba do pé
// (cai = [começo, pouso]), e fica deitado inteiro em cima da mesa, legível. (Antes caía de costas e virava uma lasca
// achatada: o leitor de fora viu «borrão» e «inseto», 12/12.) Sobe meia largura na queda para deitar sobre o tampo.
export const anguloQueda = (NOW: number, bal?: number, cai?: [number, number]) => {
  let a = 0;
  if (bal !== undefined && NOW > bal) { const u = NOW - bal; a = 10 * Math.exp(-u * 2.4) * Math.sin(u * 16); }
  if (cai) {
    const [t0, t1] = cai;
    if (NOW >= t0) { const u = clamp((NOW - t0) / (t1 - t0)); a = Math.max(a, 90 * u * u); }
    if (NOW >= t1) { const v = NOW - t1; a = 90 - 9 * Math.exp(-v * 9) * Math.abs(Math.sin(v * 18)); }
  }
  return a;
};
export const Boneco: React.FC<{ w: number; h: number; src: string; bal?: number; cai?: [number, number]; flip?: boolean; tom?: number }> = ({ w, h, src, bal, cai, flip, tom = 1 }) => {
  const NOW = useNow(), a = anguloQueda(NOW, bal, cai), sobe = cai ? (w * 0.42) * Math.sin((clamp(a / 90) * Math.PI) / 2) : 0;
  return (
    <div style={{ width: w, height: h }}>
      <Img src={staticFile(DIR + src + ".png")} maxRetries={10} style={{ width: w, height: h, display: "block", transformOrigin: "50% 97%",
        transform: `translateY(${(-sobe).toFixed(2)}px) ${flip ? "scaleX(-1) " : ""}rotate(${a.toFixed(2)}deg)`, filter: tom !== 1 || a > 30 ? `brightness(${(tom * (1 - 0.12 * clamp((a - 30) / 60))).toFixed(3)})` : undefined }} />
    </div>
  );
};
export const boneco = (src: string, x: number, yF: number, d: number, hw: number, o: { bal?: number; cai?: [number, number]; flip?: boolean; tom?: number } = {}, extra: Partial<Layer> = {}): Layer =>
  H((w, h) => <Boneco w={w} h={h} src={src} bal={o.bal} cai={o.cai} flip={o.flip} tom={o.tom} />, x, yF - hw / 2, d, hw * asp(src), hw, extra);
// papel voando presa à câmera: retângulo de tela {x, y, u = px por unidade, rot, sk}
export type Ret = { x: number; y: number; u: number; rot: number; sk?: number };
export const mix = (a: Ret, b: Ret, p: number, arco = 0): Ret => ({ x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p - arco * Math.sin(Math.PI * p),
  u: Math.exp(Math.log(a.u) + (Math.log(b.u) - Math.log(a.u)) * p), rot: a.rot + (b.rot - a.rot) * p, sk: (a.sk ?? 0) + ((b.sk ?? 0) - (a.sk ?? 0)) * p });
export const Pos: React.FC<{ r: Ret; pw: number; ph: number; fx?: number; children: React.ReactNode }> = ({ r, pw, ph, fx = 1, children }) => (
  <div style={{ position: "absolute", left: r.x + 140, top: r.y + 110, width: 0, height: 0 }}>
    <div style={{ position: "absolute", left: -pw / 2, top: -ph / 2, width: pw, height: ph, transformOrigin: "50% 50%",
      transform: `rotate(${r.rot}deg) skewX(${r.sk ?? 0}deg) scale(${r.u * fx}, ${r.u})` }}>{children}</div>
  </div>
);
export const Voo: React.FC<{ w: number; h: number; t0: number; t1: number; de: (t: number) => Ret; para: (t: number) => Ret; ease: (p: number) => number; arco?: number;
  pw: number; ph: number; face: (t: number, p: number) => { node: React.ReactNode; fx: number } }> = ({ w, h, t0, t1, de, para, ease, arco = 0, pw, ph, face: fc }) => {
  const NOW = useNow(); if (NOW < t0 - 0.001 || NOW > t1 + 0.001) return null;
  const p = ease(clamp((NOW - t0) / (t1 - t0))), r = mix(de(NOW), para(NOW), p, arco), f = fc(NOW, p);
  return <div style={{ width: w, height: h, position: "relative" }}><Pos r={r} pw={pw} ph={ph} fx={f.fx}>{f.node}</Pos></div>;
};
// virar o papel: entre a e b gira em torno do eixo vertical; antes mostra «antes», depois «depois»
export const vira = (p: number, a: number, b: number) => { const u = clamp((p - a) / (b - a)); return { fx: Math.max(0.04, Math.abs(Math.cos(Math.PI * u))), depois: u >= 0.5 }; };
// a tesoura enorme que cruza a lente (esconde a passagem de Madri para Londres), igual nos dois planos
export const TesouraVoo: React.FC<{ w: number; h: number; t0: number; t1: number }> = ({ w, h, t0, t1 }) => {
  const NOW = useNow(), p = (NOW - t0) / (t1 - t0); if (p <= 0 || p >= 1) return null;
  const W = 2600, Hh = W / 1.321, x = 140 + 3000 - 4200 * p, y = 110 + 620 - 260 * Math.sin(Math.PI * p);
  return <div style={{ width: w, height: h, position: "relative" }}><Img src={staticFile(DIR + "tijeras.png")} maxRetries={10}
    style={{ position: "absolute", left: x - W / 2, top: y - Hh / 2, width: W, height: Hh, transform: `rotate(${-28 + 34 * p}deg)`, filter: "blur(3px)" }} /></div>;
};
// aparas de papel caindo da tesoura do Juan
export const Aparas: React.FC<{ w: number; h: number; a: number; b: number }> = ({ w, h, a, b }) => {
  const NOW = useNow();
  return <div style={{ width: w, height: h, position: "relative" }}>{Array.from({ length: 22 }, (_, i) => {
    const t0 = a + i * ((b - a) / 22), u = NOW - t0; if (u < 0 || u > 1.6) return null;
    const x = w * (0.45 + 0.2 * (r01(i, 3) - 0.5)) + Math.sin(u * 5 + i) * w * 0.06, y = h * 0.04 + h * 0.6 * u * u * 0.9 + u * h * 0.1, s = w * (0.03 + 0.03 * r01(i, 5));
    return <div key={i} style={{ position: "absolute", left: x, top: y, width: s, height: s * (0.4 + 0.5 * r01(i, 6)), background: "#f6f0de", boxShadow: "0 0 0 1px rgba(80,60,30,.25)",
      transform: `rotate(${u * 300 * (r01(i, 7) > 0.5 ? 1 : -1)}deg) scaleY(${Math.cos(u * 7 + i)})` }} />;
  })}</div>;
};
// folhas secas (a porta ao entardecer)
export const Hojas: React.FC<{ w: number; h: number; n: number; seed: number }> = ({ w, h, n, seed }) => {
  const NOW = useNow();
  return <div style={{ width: w, height: h, position: "relative" }}>{Array.from({ length: n }, (_, i) => {
    const per = 4.5 + 3 * r01(i, seed), ph = r01(i, seed + 1) * per, u = ((NOW + ph) % per) / per;
    const x = w * (0.05 + 0.9 * r01(i, seed + 2)) + Math.sin((NOW + ph) * 1.6) * w * 0.05 - u * w * 0.08, y = -h * 0.08 + u * h * 1.16, s = h * (0.022 + 0.014 * r01(i, seed + 3));
    return <div key={i} style={{ position: "absolute", left: x, top: y, width: s * 1.7, height: s, borderRadius: "50% 0 50% 0", background: r01(i, seed + 4) > 0.5 ? "#9c5a24" : "#c98a3c",
      transform: `rotate(${(NOW + ph) * 150 * (r01(i, seed + 5) > 0.5 ? 1 : -1)}deg) scaleX(${Math.cos((NOW + ph) * 3)})` }} />;
  })}</div>;
};
// neblina à deriva (fim da rua do porto)
export const Neblina: React.FC<{ w: number; h: number; o: number }> = ({ w, h, o }) => {
  const NOW = useNow();
  return <div style={{ width: w, height: h, position: "relative", opacity: o }}>{Array.from({ length: 7 }, (_, i) => {
    const r = h * (0.35 + 0.25 * r01(i, 5));
    return <div key={i} style={{ position: "absolute", left: w * r01(i, 6) - r + NOW * w * 0.015 * (0.5 + r01(i, 7)), top: h * 0.5 - r * 0.6 + Math.sin(NOW * 0.7 + i) * h * 0.05,
      width: 2.4 * r, height: 1.2 * r, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(170,185,205,.5), rgba(150,165,190,0) 70%)", filter: `blur(${h * 0.05}px)` }} />;
  })}</div>;
};
// alfinete de mapa e a fita de luto que cruza ele
export const Pino: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  const NOW = useNow(), k = pop(NOW, from, 0.2);
  return <div style={{ width: w, height: h, borderRadius: "50%", transform: `scale(${k})`, background: "radial-gradient(circle at 35% 32%, #ffb0a0, #e0281c 40%, #8c0d08)", boxShadow: `${w * 0.12}px ${w * 0.18}px ${w * 0.1}px rgba(0,0,0,.45)` }} />;
};
// (sem uso desde 12/12: a fita em cima do alfinete lia como risco preto)
export const Fita: React.FC<{ w: number; h: number; from: number }> = ({ w, h, from }) => {
  const NOW = useNow(), p = clamp((NOW - from) / 0.22);
  // fita de luto com as pontas em V (um retângulo preto lia como «bastão»)
  return <div style={{ width: w, height: h, transform: "rotate(-28deg)", clipPath: `inset(0 ${(1 - p) * 100}% 0 0)` }}>
    <div style={{ width: w, height: h, background: "linear-gradient(#34343a, #0a0a0c 45%, #222228)", clipPath: "polygon(0 0, 100% 0, 91% 50%, 100% 100%, 0 100%, 9% 50%)" }} /></div>;
};
// fio vermelho do alfinete (no mapa, longe) até a mão do boneco (na mesa, perto): desenhado na tela a cada quadro
export const Fio: React.FC<{ w: number; h: number; cam: Key[]; a: V2; da: number; b: V2; db: number; from: number }> = ({ w, h, cam, a, da, b, db, from }) => {
  const NOW = useNow(), p = clamp((NOW - from) / 0.35);
  const A = proj(cam, NOW, a, da), B = proj(cam, NOW, b, db), E: V2 = [A[0] + (B[0] - A[0]) * p, A[1] + (B[1] - A[1]) * p], sag = 30 * p;
  return <svg style={{ position: "absolute", left: 0, top: 0, width: w, height: h, overflow: "visible" }}>
    <path d={`M ${A[0] + 140} ${A[1] + 110} Q ${(A[0] + E[0]) / 2 + 140} ${(A[1] + E[1]) / 2 + 110 + sag} ${E[0] + 140} ${E[1] + 110}`} stroke="rgba(190,30,26,.9)" strokeWidth={3.2} fill="none" />
  </svg>;
};
export const Luva: React.FC<{ w: number; h: number }> = ({ w, h }) => <div style={{ width: w, height: h, borderRadius: "50%", background: "radial-gradient(circle at 38% 32%, #4a2c1e, #24130b 70%)", border: `${w * 0.07}px solid #170c06`, boxSizing: "border-box" }} />;
// o organograma real (arquivo britânico, WO 208/4374): a imagem como ela é, presa com duas tachinhas
// Fica na penumbra até a câmera voar para ele (20,6 → 20,95): assim não rouba o olho nem «entrega» a revelação do 27.
export const Organigrama: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), luz = 0.38 + 0.62 * io(lin(NOW, 20.6, 20.95));
  return (
    <div style={{ width: w, height: h, position: "relative", background: "#efece4", outline: `${h * 0.004}px solid rgba(0,0,0,.35)`, filter: luz < 0.999 ? `brightness(${luz.toFixed(3)})` : undefined }}>
      <Img src={staticFile(DIR + "arquivo/organigrama.jpg")} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: w, height: h }} />
      {[0.035, 0.965].map((x) => <div key={x} style={{ position: "absolute", left: w * x - h * 0.022, top: h * 0.012, width: h * 0.044, height: h * 0.044, borderRadius: "50%", background: "radial-gradient(circle at 35% 35%, #ff7a6a, #a51410)" }} />)}
    </div>
  );
};
// a esquela do Juan (280 × 380 unidades): borda preta, cruz, o nome; a foto (portal) é uma camada à parte por cima
export const ES_W = 280, ES_H = 380, ES_FOTO = { x: 50, y: 196, w: 180, h: 120 };
export const Esquela: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: ES_W, height: ES_H, transform: `scale(${w / ES_W})`, transformOrigin: "0 0", background: "linear-gradient(172deg, #f8f3e6, #ebe2cc)", boxShadow: "0 8px 18px rgba(0,0,0,.5)" }}>
      <div style={{ position: "absolute", left: 12, top: 12, right: 12, bottom: 12, border: "9px solid #141110" }} />
      <div style={{ position: "absolute", left: 136.5, top: 36, width: 7, height: 56, background: "#141110" }} /><div style={{ position: "absolute", left: 122, top: 51, width: 36, height: 7, background: "#141110" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 114, textAlign: "center", fontFamily: SERIF, fontWeight: 700, fontSize: 19, letterSpacing: 0.3, color: "#141110" }}>JUAN PUJOL GARCÍA</div>
      <Regua x={90} y={156} w={100} e={1.5} />
      <Relleno x={60} y={330} w={160} n={2} lh={15} seed={41} />
    </div>
  </div>
);
export const Brillo: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), o = 0.75 + 0.12 * Math.sin(NOW * 9) * Math.sin(NOW * 2.3) + 0.08 * Math.sin(NOW * 23);
  return <div style={{ width: w, height: h, opacity: o, mixBlendMode: "screen", background: "radial-gradient(circle, rgba(255,214,140,.75), rgba(255,190,110,.25) 35%, rgba(255,180,100,0) 68%)" }} />;
};

// ---------------------------------------------------------------------------------------------------------------------
// A · Liverpool (0 → T_AB): a rua do porto fatiada já andando, o letreiro, a banca; mergulho no jornal pendurado no varal
// da banca; a câmera fica dentro da página (o lápis, o retratinho, o rótulo) e o recorte voa até a lente.
// ---------------------------------------------------------------------------------------------------------------------
export const DS_LIV = [40, 21.93, 13.83, 9.53, 6];
export const PG_D = 9.45, PG_W0 = 164;                                  // largura da página em px com a câmera em z = 0
export const PGW = (PG_W0 * PG_D) / F, PGH = PGW * 1.3;                 // tamanho da página em mundo
export const PG_C: V2 = Wp(1340, 438, PG_D);                            // no varal da janela da banca
export const pg = (u: number, v: number): V2 => [PG_C[0] + (u / PG_W - 0.5) * PGW, PG_C[1] + (v / PG_H - 0.5) * PGH];
export const zpg = (largura: number) => PG_D - (PG_W0 * PG_D) / largura; // z da câmera para a página ter essa largura na tela
export const T_FILL = 3.1;
export const CAM_A: Key[] = [
  K(0, [0, 0], 0, 0), K(1.3, [-70, 10], 1.6, 0, "o"),
  K(2.5, [470, PG_C[1] - 10], 4.4, 0, "io"), K(2.62, [478, PG_C[1] - 14], 4.55, 0, "l"),  // x ≤ 9d + 96z: a borda direita das fatias não aparece
  ...mergulho(2.62, T_FILL, [478, PG_C[1] - 14], 4.55, pg(500, 290), PG_D, 1400 * (1 - zpg(2000) / PG_D)).slice(1),
  K(3.42, pg(506, 298), zpg(2040), 0, "l"),
  // dentro da página o enquadramento nunca passa da borda dela (atrás só há o fundo escuro): x ≤ 1000 − 960/k
  K(3.8, pg(580, 370), zpg(2300), 0, "io"), K(4.42, pg(584, 372), zpg(2340), 0, "l"),
  K(4.8, pg(640, 380), zpg(2700), 0, "io"), K(T_SOLTA, pg(642, 382), zpg(2760), 0, "l"),
  K(T_AB, pg(668, 430), zpg(2950), 0, "io"),
];
// o recorte que se solta: do lugar dele na página até tapar a lente (o outro lado do corte começa igual)
export const COBRE_1: Ret = { x: 960, y: 560, u: 7.4, rot: -6, sk: 0 }; // 2220 × 3404 px: cobre o quadro girado e fica abaixo de ~4000
export const naPagina = (t: number): Ret => { const c = proj(CAM_A, t, pg(820, 160 + RC_Y0 + RC_H / 2), PG_D); return { x: c[0], y: c[1], u: (esc(CAM_A, t, PG_D) * PGW) / PG_W, rot: 0, sk: 0 }; };
export const vooRecorteA: Layer = hud(CAM_A, 9.25, (w, h) => <Voo w={w} h={h} t0={T_SOLTA} t1={T_AB} de={naPagina} para={() => COBRE_1} ease={(p) => Math.pow(p, 2.1)} arco={40}
  pw={RC_W} ph={RC_H} face={() => ({ node: <Recorte />, fx: 1 })} />, { from: T_SOLTA - 0.01 });
export const sLiverpool: Shot = { a: 0, b: T_AB, fade: 0, atmos: { poeira: 12, seed: 5 },
  focus: (t) => (t < 1.3 ? 21.9 : t < 2.6 ? 21.9 + (PG_D - 21.9) * io(lin(t, 1.3, 2.5)) : PG_D),
  layers: [FONTES, ...BGP("prof/cen-liverpool-1942", DS_LIV).flatMap((L) => longe({ ...L, to: T_FILL }, CAM_A, 0, T_FILL, 0.5)),
    // só no fim da rua (entre os prédios): com 2600 de largura a névoa passava por cima dos sacos de areia e dos barris e a
    // fatia da frente a cortava em linha reta (duas manchas retangulares)
    H((w, h) => <Neblina w={w} h={h} o={0.5} />, -100, Wp(0, 600, 21)[1], 21, 1250, 380, { to: T_FILL }),
    H((w, h) => <Letreiro w={w} h={h} l1="LIVERPOOL" l2="NOVIEMBRE DE 1942" from={0.3} />, Wp(470, 260, 21.8)[0], Wp(470, 260, 21.8)[1], 21.8, 900, 300, { from: 0.3, to: 2.78, mv: (t) => ({ o: 1 - lin(t, 2.5, 2.76) }) }),
    H((w, h) => <Pagina w={w} h={h} />, PG_C[0], PG_C[1], PG_D, PGW, PGH),
    vooRecorteA],
  cam: CAM_A };

// ---------------------------------------------------------------------------------------------------------------------
// B · Madri (T_AB → T_BC): o recorte pousa na mão do alemão; «MADRID»; pousa no mapa (alfinete em Liverpool, fio até o
// boneco de papel na mesa, «AGENTE N.º 2»); a fita preta; a viúva desliza («LA VIUDA»); o alemão levanta os olhos;
// IMPACTO no «nunca»: o Gerbers balança e tomba, «NO EXISTIÓ»; a viúva tomba; a tesoura cruza a lente.
// Dividido no fim do impacto (14,5): o segundo plano compensa os 3% do empurrão com o z da câmera no plano dos bonecos.
// ---------------------------------------------------------------------------------------------------------------------
export const DS_MAD = [40, 33.84, 23.87, 10.82, 6];
export const madrid = () => BGP("prof/cen-oficina-madrid", DS_MAD);
export const ALE = "c0-aleman-lee", ALE_D = 9.0, ALE_HW = (560 * PX * ALE_D) / F;
export const ALE_P: V2 = Wp(905, 800, ALE_D);
// balanço do alemão com fase explícita (o recorte na mão acompanha); em 11,2 levanta os olhos do recorte, conformado
export const aleRot = (t: number) => 0.9 * Math.sin(t * 2.6 + 0.7) - 2.4 * io(lin(t, 11.15, 11.6));
export const aleS = (t: number) => 1 + 0.01 * Math.sin(t * 5.2 + 0.7);
export const naAle = (fx: number, fy: number, t: number): V2 => {
  const p = pt(ALE, ALE_P[0], fx, fy, ALE_HW, ALE_P[1]), vx = p[0] - ALE_P[0], vy = p[1] - ALE_P[1], a = (aleRot(t) * Math.PI) / 180, s = aleS(t);
  return [ALE_P[0] + s * (vx * Math.cos(a) - vy * Math.sin(a)), ALE_P[1] + s * (vx * Math.sin(a) + vy * Math.cos(a))];
};
export const aleman: Layer = { ...Pg(ALE, ALE_P[0], ALE_P[1], ALE_D, ALE_HW, { life: 0 }), mv: (t) => ({ rot: aleRot(t), s: aleS(t) }) };
// o recorte na mão (por cima do que está desenhado; inclinado como o desenho) e a luva por cima dele
export const CL_D = ALE_D - 0.03, CL_W = 0.2 * ALE_HW * asp(ALE) * 1.04, CL_H = (CL_W * RC_H) / RC_W, CL_SK = -16, T_POUSA = 6.5;
export const CL_C: V2 = pt(ALE, ALE_P[0], 0.807, 0.251, ALE_HW, ALE_P[1]);
export const recorteMao: Layer = H((w, h) => <div style={{ width: w, height: h, transform: `skewX(${CL_SK}deg)` }}><div style={{ transform: `scale(${w / RC_W})`, transformOrigin: "0 0" }}><Recorte /></div></div>,
  CL_C[0], CL_C[1], CL_D, CL_W, CL_H, { from: T_POUSA, mv: (t) => { const q = naAle(0.807, 0.251, t); return { ...desl(CL_D, q[0] - CL_C[0], q[1] - CL_C[1]), rot: aleRot(t) }; } });
export const LV_C: V2 = pt(ALE, ALE_P[0], 0.871, 0.284, ALE_HW, ALE_P[1]), LV_R = 0.029 * ALE_HW;
export const luva: Layer = H((w, h) => <Luva w={w} h={h} />, LV_C[0], LV_C[1], CL_D - 0.02, 2 * LV_R, 2 * LV_R,
  { mv: (t) => { const q = naAle(0.871, 0.284, t); return desl(CL_D - 0.02, q[0] - LV_C[0], q[1] - LV_C[1]); } });
// bonecos de papel na mesa, o alfinete em Liverpool no mapa
export const MESA_D = 10.78, MESA_Y = Wp(0, 531, MESA_D)[1], BON_HW = (122 * PX * MESA_D) / F;
export const PIN_D = 33.7, PIN: V2 = Wp(386, 337, PIN_D);
export const MAPA_T: V2 = [-280, -150], MAPA_Z = 2.6;                   // pousa no mapa em «Inglaterra»
export const GER_X = MAPA_T[0] + ((960 + (PIN[0] - MAPA_T[0]) * (F / (PIN_D - MAPA_Z)) - 960) * (MESA_D - MAPA_Z)) / F; // o boneco embaixo do alfinete
export const VIU_X = GER_X + 1.32 * BON_HW; // longe o bastante para o Gerbers deitar entre os dois
// tombam NA PALAVRA: o Gerbers em «existió» (14,3) e a viúva em «tampoco» (15,54); antes era 14,5 e 15,8 (tarde)
export const GER_CAI: [number, number] = [14.28, 14.6], VIU_CAI: [number, number] = [15.56, 15.86];
export const viuMv = (t: number) => desl(MESA_D, 420 * (1 - outC(lin(t, 10.36, 10.75))), 0);
export const gerMao: V2 = [GER_X, MESA_Y - 0.965 * BON_HW]; // o fio do alfinete acaba no alto do chapéu (na mão, cruzava o rosto)
export const GER_PE: V2 = [GER_X, MESA_Y], VIU_PE: V2 = [VIU_X, MESA_Y];
export const GER_MID: V2 = [(GER_X + VIU_X) / 2, MESA_Y - 0.35 * BON_HW];
export const TWO_T: V2 = [-40, -60];
export const CRAVA: V2 = [GER_MID[0], MESA_Y - 0.36 * BON_HW], Z_CRAVA = 6.4;
export const CAM_B: Key[] = [
  K(T_AB, [(face(ALE, ALE_P[0], ALE_HW, ALE_P[1])[0] + CL_C[0]) / 2, (face(ALE, ALE_P[0], ALE_HW, ALE_P[1])[1] + CL_C[1]) / 2 + 20], 4.2, 0),
  K(T_POUSA + 0.05, [(face(ALE, ALE_P[0], ALE_HW, ALE_P[1])[0] + CL_C[0]) / 2 + 4, (face(ALE, ALE_P[0], ALE_HW, ALE_P[1])[1] + CL_C[1]) / 2 + 22], 4.3, 0, "l"),
  K(7.3, [120, -90], 1.9, 0, "io"), K(7.9, [110, -95], 2.0, 0, "l"),          // recua: o alemão inteiro e «MADRID»
  ...segura(8.42, 9.95, MAPA_T, MAPA_Z, 0, "io"),                              // «Inglaterra»: o mapa, o alfinete, o boneco
  ...segura(10.45, 11.05, [MAPA_T[0] + 40, MAPA_T[1] + 10], MAPA_Z + 0.2, 0, "io"), // a viúva chega
  ...segura(11.6, 12.85, TWO_T, 0.6, 0, "io"),                                  // o alemão levanta os olhos; os dois de papel
  K(HITS.nunca, [GER_MID[0], GER_MID[1] - 10], 5.4, 0, "io"),
  ...segura(14.2, T_S2B, CRAVA, Z_CRAVA, 0, "o"),    // crava nos dois: o Gerbers tomba para o lado da viúva, as duas etiquetas cabem
];
export const sc1 = 1.03 + 0.12 * Math.exp(-(T_S2B - HITS.nunca) / 0.17);           // escala que o impacto ainda deixa em T_S2B
export const Z_B2 = MESA_D - (MESA_D - Z_CRAVA) / sc1;
export const CAM_B2: Key[] = [...segura(T_S2B, 15.05, CRAVA, Z_B2, 0, "l"), ...segura(15.5, T_BC + 0.1, [GER_MID[0] + 0.3 * BON_HW, MESA_Y - 0.3 * BON_HW], 6.2, 0, "io")];
export const camBAll = (t: number) => (t < T_S2B ? camAt(CAM_B, t) : camAt(CAM_B2, t));
export const madridB = (cam: Key[], a: number, b: number) => madrid().flatMap((L) => longe(L, cam, a, b));
export const bonecosB: Layer[] = [
  boneco("pd-gerbers", GER_X, MESA_Y, MESA_D, BON_HW, { bal: HITS.nunca, cai: GER_CAI }, { from: 8.26, mv: (t) => ({ s: pop(t, 8.26, 0.3) }) }),
  { ...boneco("pd-viuda", VIU_X, MESA_Y, MESA_D, BON_HW, { bal: 15.1, cai: VIU_CAI }), from: 10.36, mv: viuMv },
];
export const T_MAPA = 8.6;
export const ALE_FACE: V2 = face(ALE, ALE_P[0], ALE_HW, ALE_P[1]);
export const extrasB: Layer[] = [
  T("MADRID", Wp(905, 190, 33.6)[0], Wp(905, 190, 33.6)[1], 33.6, 66, 6.35, SIGN, 0.4),
  H((w, h) => <Pino w={w} h={h} from={8.22} />, PIN[0], PIN[1], PIN_D, 84, 84, { from: 8.22 }),
  // o nome na etiqueta (quem vê pela primeira vez não liga «agente n.º 2» ao Gerbers da fala); somem no close da queda,
  // onde sairiam cortadas pela borda
  etiqueta("AGENTE GERBERS", CAM_B, T_MAPA, [proj(CAM_B, T_MAPA, GER_PE, MESA_D)[0] - 230, proj(CAM_B, T_MAPA, GER_PE, MESA_D)[1] - 150], MESA_D - 0.05, 54, 8.36, [333, 18], { to: 13.25, mv: (t) => ({ o: 1 - lin(t, 13.0, 13.25) }) }),
  etiqueta("LA VIUDA", CAM_B, 10.8, [proj(CAM_B, 10.8, VIU_PE, MESA_D)[0] + 230, proj(CAM_B, 10.8, VIU_PE, MESA_D)[1] - 110], MESA_D - 0.05, 54, 10.62, [-150, 10], { to: 13.25, mv: (t) => ({ o: 1 - lin(t, 13.0, 13.25) }) }),
  // quem é o homem de cinza: dito na tela enquanto a fala diz «el espionaje alemán»
  etiqueta("OFICIAL ALEMÁN", CAM_B, 7.6, [proj(CAM_B, 7.6, ALE_FACE, ALE_D)[0] - 440, proj(CAM_B, 7.6, ALE_FACE, ALE_D)[1] + 30], ALE_D - 0.1, 64, 6.95, [483, -5], { to: 11.5, mv: (t) => ({ o: 1 - lin(t, 11.25, 11.5) }) }), // o fio sai da etiqueta e chega à cabeça dele
];
export const fioB: Layer = hud(CAM_B, 7.0, (w, h) => <Fio w={w} h={h} cam={CAM_B} a={PIN} da={PIN_D} b={gerMao} db={MESA_D} from={8.3} />, { from: 8.3, to: HITS.nunca });
export const vooRecorteB: Layer = hud(CAM_B, 5.5, (w, h) => <Voo w={w} h={h} t0={T_AB} t1={T_POUSA} de={() => COBRE_1}
  para={(t) => { const c = proj(CAM_B, t, naAle(0.807, 0.251, t), CL_D); return { x: c[0], y: c[1], u: (esc(CAM_B, t, CL_D) * CL_W) / RC_W, rot: aleRot(t), sk: CL_SK }; }}
  ease={(p) => 1 - Math.pow(1 - p, 2.1)} arco={-30} pw={RC_W} ph={RC_H} face={() => ({ node: <Recorte />, fx: 1 })} />, { to: T_POUSA });
// o carimbo cai EM CIMA do Gerbers deitado, logo depois do pouso (antes ficava solto no ar, na cara da viúva)
export const noExiste = (cam: Key[]) => { const s = proj(cam, 15.0, [GER_X + 0.16 * BON_HW, MESA_Y - 0.32 * BON_HW], MESA_D);
  return Htela((w, h) => <Stamp txt="NO EXISTIÓ" from={14.8} rot={-8} w={w} h={h} />, cam, 15.0, s, MESA_D - 0.1, 440, 140, { from: 14.8, to: 16.05 }); }; // meio em cima dele, sem tapar o rosto; o som do carimbo é em 14,86
export const tesouraB: Layer = hud(CAM_B2, 6.75, (w, h) => <TesouraVoo w={w} h={h} t0={16.06} t1={16.6} />, { from: 16.06 });
export const sMadrid1: Shot = { a: T_AB, b: T_S2B, fade: 0, hits: [HITS.nunca], atmos: { poeira: 22, seed: 7, raios: { x: 0.84, ang: 26, forca: 0.4 } },
  focus: (t) => (t < 7.3 ? ALE_D : t < 8.0 ? ALE_D + (21 - ALE_D) * io(lin(t, 7.3, 7.9)) : t < 8.4 ? 21 - (21 - MESA_D) * io(lin(t, 8.0, 8.4)) : t < 11.2 ? MESA_D : t < 12.9 ? ALE_D + 0.8 : MESA_D),
  layers: [FONTES, ...madridB(CAM_B, T_AB, T_S2B), aleman, recorteMao, luva, ...bonecosB, ...extrasB, fioB, vooRecorteB], cam: CAM_B };
export const sMadrid2: Shot = { a: T_S2B, b: T_BC, fade: 0, atmos: { poeira: 22, seed: 7, raios: { x: 0.84, ang: 26, forca: 0.4 } }, focus: MESA_D,
  layers: [FONTES, ...madridB(CAM_B2, T_S2B, T_BC), aleman, recorteMao, luva, ...bonecosB, ...extrasB.slice(1), noExiste(CAM_B2), tesouraB], cam: CAM_B2 };
void camBAll;

// ---------------------------------------------------------------------------------------------------------------------
// C · Londres (T_BC → T_CD): os dois caídos na mesa do Juan (mesmo lugar e tamanho na tela que em Madri, sob a tesoura);
// recua até o Juan com a tesoura e as aparas, «JUAN PUJOL» (cartão da foto real no canto de cima à direita 16,6–19,6);
// o Tomás entra em «británicos»; a câmera voa até o organograma real na parede: IMPACTO no «veintisiete», «27» e o
// rótulo, nada se mexe; recua até as três fileiras de bonecos no tapete com o Juan atrás; HISTORIA, OFICIO, GASTOS; a
// etiqueta de preço se solta e voa até a lente. Dividido no fim do impacto (21,7), compensado no plano do papel.
// ---------------------------------------------------------------------------------------------------------------------
export const DS_LON = [40, 33.33, 20, 12.73, 6];
export const londres = () => BGP("prof/cen-casa-londres", DS_LON);
export const MESA3_D = 19.9, Z3 = 11.5;
// o casamento com Madri: pés e alturas dos dois caídos na tela em T_BC
export const peTela = (pe: V2): V2 => proj(CAM_B2, T_BC, pe, MESA_D);
export const H_TELA = BON_HW * esc(CAM_B2, T_BC, MESA_D);
export const MID_TELA: V2 = [(peTela(GER_PE)[0] + peTela(VIU_PE)[0]) / 2, (peTela(GER_PE)[1] + peTela(VIU_PE)[1]) / 2];
export const L0: V2 = (() => { const w = Wp(640, 446, MESA3_D); return [w[0] - ((MID_TELA[0] - 960) * (MESA3_D - Z3)) / F, w[1] - ((MID_TELA[1] - 540) * (MESA3_D - Z3)) / F]; })();
export const JU = "c0-juan-tijeras", JU_D = 12.73, JU_HW = (560 * PX * JU_D) / F, JU_P: V2 = Wp(865, 775, JU_D);
export const TO = "c0-tomas-anota", TO_D = 12.7, TO_HW = (615 * PX * TO_D) / F, TO_P: V2 = Wp(1075, 790, TO_D);
export const TO_FACE: V2 = face(TO, TO_P[0], TO_HW, TO_P[1]);
// o organograma na parede de anotações (fatia p1) e o enquadramento que o deixa com 1120 px de largura
export const DOC_D = 33.25, DOC_W = (420 * PX * DOC_D) / F, DOC_H = DOC_W / (1278 / 908), DOC_C: V2 = Wp(612, 192, DOC_D);
export const DOC_SX = 690, DOC_SY = 448, Z_DOC = DOC_D - (DOC_W * F) / 1120;
export const DOC_T: V2 = [DOC_C[0] + ((960 - DOC_SX) * (DOC_D - Z_DOC)) / F, DOC_C[1] + ((540 - DOC_SY) * (DOC_D - Z_DOC)) / F];
export const sc3 = 1.03 + 0.12 * Math.exp(-(T_S3B - HITS.veintisiete) / 0.17), Z_DOC2 = DOC_D - (DOC_D - Z_DOC) / sc3;
// três fileiras de bonecos de papel no chão entre a mesa e o tapete (25 de pé; os dois caídos estão na mesa: 27). Tudo
// no plano do chão (fatia p3, d 12,73): a câmera não desce para perto do chão porque a fatia da frente (o tapete, d 6)
// sobe na tela e taparia as fileiras; por isso o plano é aberto e a câmera só anda de lado e avança pouco (z ≤ 1,9).
export type Fila = { y: number; hp: number; xs: number[]; tom: number };
export const FILA_D = 12.6;
export const FILAS: Fila[] = [
  { y: 724, hp: 126, xs: [505, 597, 689, 781, 873, 965, 1057, 1149], tom: 0.78 },
  { y: 752, hp: 138, xs: [460, 552, 644, 736, 828, 920, 1012, 1104], tom: 0.88 },
  { y: 782, hp: 150, xs: [470, 557, 645, 732, 820, 907, 995, 1082, 1170], tom: 1 },
];
export const FUNDO = ["pd-teniente", "pd-pariente", "pd-griego", "pd-tesorero", "pd-minero", "pd-buffalo", "pd-lobo", "pd-sudafricano"];
export const MEIO = ["pd-correo", "pd-funcionario", "pd-censor", "pd-camarero", "pd-guardia", "pd-poeta", "pd-canada", "pd-tanquista"];
export const FRENTE = ["pd-sargento", "pd-venezolano", "pd-gales", "pd-secretaria", "pd-operador", "pd-marinero", "pd-primo", "pd-wren", "pd-aviador"];
export const filaBon = (f: Fila, fi: number) => f.xs.map((x, i) => {
  const src = [FUNDO, MEIO, FRENTE][fi][i], hw = (f.hp * PX * FILA_D) / F, p = Wp(x, f.y, FILA_D);
  return { src, x: p[0], y: p[1], d: FILA_D, hw, flip: fi !== 2 && (i + fi) % 2 === 1, tom: f.tom };
});
export const BON_FILAS = FILAS.flatMap((f, fi) => filaBon(f, fi));
export const frente = (i: number) => BON_FILAS[16 + i];
// o Juan de braços abertos atrás das fileiras (troca de pose e de lugar enquanto a câmera está no documento)
export const JP = "c0-juan-presenta", JP_HW = (460 * PX * JU_D) / F, JP_P: V2 = Wp(1000, 700, JU_D); // a cabeça fica fora do organograma
export const ROW_W: V2 = [90, 110], ROW_4: V2 = [frente(4).x, 112], ROW_6: V2 = [frente(4).x + 14, 104]; // x ≤ 9d + 96z (borda direita da fatia d 6)
export const CAM_C: Key[] = [
  ...segura(T_BC, 16.42, L0, Z3, 0, "l"),
  K(17.35, [JU_P[0] - 280, JU_P[1] - 0.5 * JU_HW], 1.9, 0, "io"), K(18.6, [JU_P[0] - 270, JU_P[1] - 0.5 * JU_HW - 6], 2.05, 0, "l"),
  K(19.3, [JU_P[0] - 120, JU_P[1] - 0.52 * JU_HW], 1.5, 0, "io"), K(20.55, [JU_P[0] - 110, JU_P[1] - 0.52 * JU_HW - 5], 1.62, 0, "l"),
  K(20.98, DOC_T, Z_DOC, 0, "o"), K(T_S3B, DOC_T, Z_DOC, 0, "l"),
];
export const CAM_C2: Key[] = [
  ...segura(T_S3B, 22.5, DOC_T, Z_DOC2, 0, "l"),
  ...segura(23.0, 23.3, ROW_W, 0.9, 0, "io"),     // aberto: o Juan apresenta as fileiras; HISTORIA
  ...segura(23.62, 24.2, ROW_4, 1.6, 0, "io"),    // OFICIO
  ...segura(24.5, 25.1, ROW_6, 1.8, 0, "io"),     // GASTOS
  K(T_CD, [ROW_6[0] + 4, ROW_6[1] + 1], 1.9, 0, "l"),
];
// os dois somem (0,2 s) quando a câmera arranca para o documento: senão viram duas cabeças enormes e desfocadas na frente dele
export const some = (t: number) => 1 - lin(t, 20.52, 20.72);
export const juanC: Layer[] = [
  { ...Pg(JU, JU_P[0], JU_P[1], JU_D, JU_HW, { flip: true }), to: 20.74, mv: (t) => ({ o: some(t) }) },
  { ...Pg(JP, JP_P[0], JP_P[1], JU_D, JP_HW), from: 22.2 },
];
// entra só depois de 19,55, quando o cartão da foto real (canto de cima à direita, até 19,6) já está saindo
export const tomasC: Layer = { ...Pg(TO, TO_P[0], TO_P[1], TO_D, TO_HW, { from: 19.03, to: 20.74 }),
  mv: (t) => ({ ...desl(TO_D, 1000 * (1 - outC(lin(t, 19.05, 19.5))), -(t < 19.5 ? Math.abs(Math.sin((t - 19.05) * 10)) * 18 : 0)), o: some(t) }) };
// e continua na sala quando o Juan apresenta as fileiras (antes sumia sem explicação): de pé à direita, junto da poltrona
export const TO2_P: V2 = Wp(1300, 800, TO_D);
export const tomasFilas: Layer = { ...Pg(TO, TO2_P[0], TO2_P[1], TO_D, TO_HW * 0.82, { life: 0.5 }), from: 22.2 };
export const CAIDOS_DX = 290;
export const caidosC: Layer[] = [[GER_PE, "pd-gerbers", GER_CAI] as const, [VIU_PE, "pd-viuda", VIU_CAI] as const].map(([pe, src, cai]) => {
  const w = unproj(CAM_C, T_BC, peTela(pe), MESA3_D), hw = H_TELA / esc(CAM_C, T_BC, MESA3_D);
  return boneco(src, w[0], w[1], MESA3_D, hw, { cai }, { mv: (t) => desl(MESA3_D, -CAIDOS_DX * io(lin(t, 16.42, 17.2)), 0) });
});
export const tesouraC: Layer = hud(CAM_C, 12.3, (w, h) => <TesouraVoo w={w} h={h} t0={16.06} t1={16.6} />, { to: 16.62 });
export const tesouraPt = pt(JU, JU_P[0], 0.92, 0.3, JU_HW, JU_P[1]);
export const aparasC: Layer = H((w, h) => <Aparas w={w} h={h} a={16.5} b={19.2} />, tesouraPt[0], tesouraPt[1] + 0.2 * JU_HW, JU_D - 0.1, 0.35 * JU_HW, 0.55 * JU_HW, { from: 16.5, to: 21.0 });
// o «27» e o rótulo do documento, à direita do papel (nada passa por cima)
export const docLayers: Layer[] = [
  H((w, h) => <Organigrama w={w} h={h} />, DOC_C[0], DOC_C[1], DOC_D, DOC_W, DOC_H),
  Ttela("27", CAM_C, 21.0, [1545, 330], DOC_D - 0.1, 330, HITS.veintisiete, { ...YELLOW, WebkitTextStroke: "14px #000" }, 0.32, 22.6),
  Ttela("DOCUMENTO REAL", CAM_C, 21.0, [1545, 590], DOC_D - 0.1, 50, 21.35, { color: "#f4ecd6", fontFamily: "Baloo", WebkitTextStroke: "8px #000", paintOrder: "stroke fill" }, 0, 22.6),
  Ttela("Archivos Nacionales británicos", CAM_C, 21.0, [1545, 660], DOC_D - 0.1, 36, 21.45, { color: "#f4ecd6", fontFamily: "Baloo", WebkitTextStroke: "7px #000", paintOrder: "stroke fill" }, 0, 22.6),
];
// as etiquetas penduradas nas fileiras (texto em espanhol, dentro do mundo)
export const TAG_D = 12.5, TAG_PX = 46;
export const TAG_I = 4, TAG_TC = 24.7, TAG_DY = [-170, -116, -62]; // o furo das três fica na vertical do alto da cabeça dele
export const tagTopo = (cam: Key[]) => { const b = frente(TAG_I); return proj(cam, TAG_TC, [b.x, b.y - b.hw], TAG_D); };
export const tagFila = (txt: string, k: number, from: number, cam: Key[]) => {
  const s = tagTopo(cam), w = TAG_PX * (txt.length * 0.33 + 1.0);
  return etiqueta(txt, cam, TAG_TC, [s[0] + w / 2 - 0.3 * TAG_PX, s[1] + TAG_DY[k]], TAG_D, TAG_PX, from, [0, -TAG_DY[k] + 8]);
};
export const tagsC: Layer[] = [
  tagFila("HISTORIA", 0, 23.04, CAM_C2),
  tagFila("OFICIO", 1, 23.73, CAM_C2),
  { ...tagFila("GASTOS", 2, 24.45, CAM_C2), to: 25.16 },
];
// a etiqueta GASTOS do primo se solta e voa até a lente, virando para o verso liso
export const TAG_RET = (() => { const s = tagTopo(CAM_C2), hpx = TAG_PX, wpx = hpx * (6 * 0.33 + 1.0); return { s: [s[0] + wpx / 2 - 0.3 * hpx, s[1] + TAG_DY[2]] as V2, hpx, wpx }; })();
export const TAG_W = TAG_RET.wpx, TAG_H = TAG_RET.hpx; // unidades do papel no voo = px de tela em 24,7
export const TAG_WORLD = unproj(CAM_C2, 24.7, TAG_RET.s, TAG_D);
export const COBRE_2: Ret = { x: 960, y: 540, u: 28, rot: 4, sk: 0 }; // 3836 × 1288 px: cobre o quadro girado
export const vooTag: Layer = hud(CAM_C2, 4.6, (w, h) => <Voo w={w} h={h} t0={25.16} t1={T_CD}
  de={(t) => { const c = proj(CAM_C2, t, TAG_WORLD, TAG_D); return { x: c[0], y: c[1], u: esc(CAM_C2, t, TAG_D) / esc(CAM_C2, 24.7, TAG_D), rot: 0, sk: 0 }; }}
  para={() => COBRE_2} ease={(p) => Math.pow(p, 1.8)} arco={60} pw={TAG_W} ph={TAG_H}
  face={(t, p) => { const v = vira(p, 0.25, 0.65); return { node: <Etiqueta w={TAG_W} h={TAG_H} txt="GASTOS" from={0} verso={v.depois} parada />, fx: v.fx }; }} />, { from: 25.15 });
export const filasC: Layer[] = BON_FILAS.map((b) => boneco(b.src, b.x, b.y, b.d, b.hw, { flip: b.flip, tom: b.tom }, { from: 22.2 }));
export const londresC = (cam: Key[], a: number, b: number, extra: Layer[]) => [...londres(), ...extra].flatMap((L) => longe(L, cam, a, b));
export const sLondres1: Shot = { a: T_BC, b: T_S3B, fade: 0, hits: [HITS.veintisiete], atmos: { poeira: 18, seed: 9 },
  focus: (t) => (t < 16.42 ? MESA3_D : t < 17.3 ? MESA3_D + (JU_D - MESA3_D) * io(lin(t, 16.42, 17.2)) : t < 20.6 ? JU_D : DOC_D),
  layers: [FONTES, ...londresC(CAM_C, T_BC, T_S3B, [...juanC, tomasC, aparasC, ...caidosC]), ...docLayers, tesouraC,
    // a etiqueta presa NELE (o fio chega ao braço), abaixo da mesa; sai antes do voo para o documento
    etiqueta("JUAN PUJOL", CAM_C, 17.4, [proj(CAM_C, 17.4, JU_P, JU_D)[0] - 370, proj(CAM_C, 17.4, [JU_P[0], JU_P[1] - 0.42 * JU_HW], JU_D)[1]], JU_D - 0.15, 58, 16.85, [300, -60], { to: 20.5 }),
    etiqueta("OFICIAL BRITÁNICO", CAM_C, 20.2, [proj(CAM_C, 20.2, TO_FACE, TO_D)[0] + 318, proj(CAM_C, 20.2, TO_FACE, TO_D)[1] + 250], TO_D - 0.15, 54, 19.45, [-150, -40], { to: 20.5 })],
  cam: CAM_C };
export const sLondres2: Shot = { a: T_S3B, b: T_CD, fade: 0, atmos: { poeira: 18, seed: 9 },
  focus: (t) => (t < 22.5 ? DOC_D : FILA_D),
  layers: [FONTES, ...londresC(CAM_C2, T_S3B, T_CD, [...juanC, tomasFilas, ...caidosC, ...filasC]), ...docLayers, ...tagsC, vooTag], cam: CAM_C2 };

// ---------------------------------------------------------------------------------------------------------------------
// D · Madri de novo (T_CD → T_EF): o papel liso do outro lado da lente vira «LA CUENTA» e pousa no espeto da mesa; o
// alemão estende o maço; IMPACTO no «pagó»: o maço grande bate na mesa; «PAGADO». As três perguntas no mesmo escritório:
// 1 · o Juan pequeno atrás da mesa sob o mapa enorme; 2 · o alemão lendo, e atrás dele, na mesa, um boneco de papel que ele
// não vê; 3 · o Juan de braços abertos, uma medalha de cada lado; IMPACTO no «muerte»: cai a esquela dele, «¿?» a giz; a
// câmera mergulha na foto da esquela, que é a porta da embaixada.
// ---------------------------------------------------------------------------------------------------------------------
// Arrumação da mesa (x da pintura): abajur 220–280 · Cruz 255 · Juan atrás da mesa 400 · esquela 470 · conta no espeto 530 ·
// medalha inglesa 600 · maço 700; o alemão de pé à direita (pés em 900, onde lia o recorte), a mão do dinheiro sobre a ponta
// da mesa. Nada da mesa fica atrás do corpo dele (x ≥ 590 na pintura é coberto por ele só acima da mesa).
export const A2 = "c0-aleman-paga", A2_D = 9.4, A2_HW = (600 * PX * A2_D) / F, A2_P: V2 = Wp(928, 885, A2_D);
export const CU_D = 10.74, CU_WW = (66 * PX * CU_D) / F, CU_HH = (CU_WW * CU_H) / CU_W, CU_C: V2 = Wp(530, 458, CU_D);
export const T_CONTA = 25.88, T_PAGADO = 26.87;
export const J4_D = 12.5, J4_HW = (451 * PX * J4_D) / F, J4_P: V2 = Wp(400, 747, J4_D); // de pé logo atrás da mesa, na frente da cadeira; as mãos abertas ficam acima do tampo
export const PES_D = 10.7, PES_W = (132 * PX * PES_D) / F, PES_H = PES_W / asp("fajo"), PES_B: V2 = Wp(652, 533, PES_D); // inteiro em cima do tampo (em 700 passava da quina e parecia flutuar)
// a conta, o espeto e o maço saem da mesa quando a primeira pergunta acaba: cada pergunta fica com uma imagem só
export const limpa = (t: number) => 1 - lin(t, 29.98, 30.22), T_LIMPA = 30.24;
export const CAM_D: Key[] = [
  ...segura(T_CD, T_CONTA, [CU_C[0] + 70, CU_C[1] + 10], 4.6, 0, "l"),
  K(HITS.pago, [CU_C[0] + 40, CU_C[1] + 25], 4.8, 0, "o"), K(T_S4B, [CU_C[0] + 40, CU_C[1] + 25], 4.8, 0, "l"),
];
export const sc4 = 1.03 + 0.12 * Math.exp(-(T_S4B - HITS.pago) / 0.17), Z_D2 = CU_D - (CU_D - 4.8) / sc4;
// enquadramentos das perguntas (x ≥ −97 − 96z: a borda esquerda da fatia da mesa não aparece)
export const Q1_T: V2 = [-212, -60], Q2_T: V2 = [-20, -110], Q3_T: V2 = [-327, -110], QM_T: V2 = [-262, -40];
export const CAM_D2: Key[] = [
  ...segura(T_S4B, 26.95, [CU_C[0] + 40, CU_C[1] + 25], Z_D2, 0, "l"),
  ...segura(27.6, 29.95, Q1_T, 1.2, 0, "io"),     // 1 · ¿CÓMO? (o Juan pequeno atrás da mesa, o alemão grande)
  ...segura(30.45, 32.35, Q2_T, 3.0, 0, "io"),    // 2 · ¿POR QUÉ NUNCA? (o alemão lendo; o boneco na mesa atrás dele)
  ...segura(32.95, 34.05, Q3_T, 2.4, 0, "io"),    // 3 (o Juan de braços abertos)
  ...segura(34.55, 36.5, QM_T, 1.9, 0, "io"),     // uma medalha de cada lado
];
// a esquela cai na mesa na frente do Juan e a foto dela é a porta da embaixada (portal)
export const ES_D = 10.7, ES_HP = 270, ES_WW = (ES_HP * (ES_W / ES_H) * PX * ES_D) / F, ES_HH = (ES_WW * ES_H) / ES_W;
export const ES_B: V2 = Wp(470, 530, ES_D), ES_C: V2 = [ES_B[0], ES_B[1] - ES_HH / 2];
export const esMv = (t: number) => { const u = clamp((t - 36.5) / (HITS.muerte - 36.5)); const b = t > HITS.muerte ? 0.035 * Math.exp(-(t - HITS.muerte) * 8) * Math.sin((t - HITS.muerte) * 30) : 0;
  return { ...desl(ES_D, 60 * (1 - u), -1500 * (1 - u * u)), rot: -14 * (1 - u) + b * 40 }; }; // pousa reta: a foto tem de casar com o plano seguinte
export const FOTO_C: V2 = [ES_C[0] + ((ES_FOTO.x + ES_FOTO.w / 2) / ES_W - 0.5) * ES_WW, ES_C[1] + ((ES_FOTO.y + ES_FOTO.h / 2) / ES_H - 0.5) * ES_HH];
export const FOTO_HP = ((ES_FOTO.h / ES_H) * ES_HH * F) / (ES_D - 0.02);
export const DS_PUE = [40, 27.52, 19.98, 14.45, 6];
export const J5_D = 14.3, J5_HW = (200 * PX * J5_D) / F, J5_P: V2 = Wp(560, 745, J5_D); // ao pé da escada (na frente da fatia dos degraus, d 14,45), pés acima da faixa da legenda
export const J5: Fig = { src: "c0-juan-espera", x: J5_P[0], yF: J5_P[1], d: J5_D, hw: J5_HW };
export const DIVE_T: V2 = FOTO_C;
export const sc5 = 1.03 + 0.12 * Math.exp(-(T_S4C - HITS.muerte) / 0.17), Z_D3 = ES_D - (ES_D - 2.6) / sc5;
export const CAM_D3: Key[] = [
  ...segura(T_S4C, 37.9, [-335, ES_C[1] + 10], Z_D3, 0, "l"),
  ...mergulho(37.9, T_EF, [-335, ES_C[1] + 10], Z_D3, DIVE_T, ES_D - 0.02, FOTO_HP).slice(1),
];
CAM_D2.push(K(HITS.muerte, [-330, ES_C[1] - 20], 2.3, 0, "io"), K(T_S4C, [-335, ES_C[1] + 10], 2.6, 0, "o"));
export const camD = (t: number) => (t < T_S4B ? CAM_D : t < T_S4C ? CAM_D2 : CAM_D3);
void camD;
export const alemanD: Layer[] = [
  { ...Pg(A2, A2_P[0], A2_P[1], A2_D, A2_HW, { life: 0.6 }), to: 30.24 },
  { ...Pg(ALE, Wp(900, 885, A2_D)[0] + 20, A2_P[1], A2_D, (A2_HW * 1.0), { life: 0.6 }), from: 30.24 },
];
export const juanD: Layer[] = [
  { ...Pg(JU, J4_P[0], J4_P[1], J4_D, J4_HW, { life: 0.8, flip: true }), to: 32.45 },
  { ...Pg(JP, J4_P[0], J4_P[1], J4_D, J4_HW, { life: 0.8 }), from: 32.45 },
];
export const espeto: Layer = H((w, h) => <svg viewBox="0 0 40 200" style={{ width: w, height: h, overflow: "visible" }}>
  <ellipse cx={20} cy={194} rx={18} ry={5} fill="#2a2420" /><rect x={18.5} y={8} width={3} height={186} fill="#8d8a84" /><path d="M 18.5 8 L 20 0 L 21.5 8 Z" fill="#b8b4ac" /></svg>,
  CU_C[0], (CU_C[1] - CU_HH * 0.42 + MESA_Y + 3) / 2, CU_D + 0.03, CU_WW * 0.2, MESA_Y + 3 - (CU_C[1] - CU_HH * 0.42), { to: T_LIMPA, mv: (t) => ({ o: limpa(t) }) });
export const contaMesa: Layer = H((w, h) => <div style={{ transform: `scale(${w / CU_W})`, transformOrigin: "0 0" }}><Cuenta selo={T_PAGADO} /></div>, CU_C[0], CU_C[1], CU_D, CU_WW, CU_HH,
  { from: T_CONTA, to: T_LIMPA, mv: (t) => ({ rot: -4, o: limpa(t) }) });
export const vooConta: Layer = hud(CAM_D, 7.0, (w, h) => <Voo w={w} h={h} t0={T_CD} t1={T_CONTA} de={() => ({ x: 960, y: 540, u: 10.5, rot: 4, sk: 0 })}
  para={(t) => { const c = proj(CAM_D, t, CU_C, CU_D); return { x: c[0], y: c[1], u: (esc(CAM_D, t, CU_D) * CU_WW) / CU_W, rot: -4, sk: 0 }; }}
  ease={(p) => 1 - Math.pow(1 - p, 2.4)} arco={-40} pw={CU_W} ph={CU_H}
  face={(t, p) => { const v = vira(p, 0.3, 0.75); return { node: <Cuenta verso={!v.depois} />, fx: v.fx }; }} />, { to: T_CONTA });
export const pesetas: Layer = O("fajo", PES_B[0], PES_B[1] - PES_H / 2, PES_D, PES_H, { from: 25.62, to: T_LIMPA,
  mv: (t) => { const u = clamp((t - 25.62) / (HITS.pago - 25.62)), b = t > HITS.pago ? Math.exp(-(t - HITS.pago) * 10) * Math.abs(Math.sin((t - HITS.pago) * 26)) * 40 : 0;
    return { ...desl(PES_D, -40 * (1 - u), -1100 * (1 - u * u) - b), rot: -18 * (1 - u), o: limpa(t) }; } });
export const B2_X = Wp(610, 531, MESA_D)[0];
export const bonecoQ2: Layer = boneco("pd-marinero", B2_X, MESA_Y, MESA_D, BON_HW * 1.05, {}, { from: 30.24, to: 32.45 });
// as duas medalhas pousam na mesa, uma de cada lado do Juan
export const MED_D = 10.76, MED_HP = 128;
export const medalha = (src: string, px: number, a: number, k = 1) => { const hw = (k * MED_HP * PX * MED_D) / F, p = Wp(px, 529, MED_D);
  return O(src, p[0], p[1] - hw / 2, MED_D, hw, { from: a, sharp: true, mv: (t) => { const u = clamp((t - a) / 0.32), b = t > a + 0.32 ? Math.exp(-(t - a - 0.32) * 9) * Math.abs(Math.sin((t - a - 0.32) * 24)) * 30 : 0;
    return { ...desl(MED_D, 0, -900 * (1 - u * u) - b), rot: 10 * (1 - u) * (px < 560 ? -1 : 1) }; } }); };
export const medalhas: Layer[] = [medalha("c0-cruz", 255, 34.27, 0.8), medalha("c0-medalla-britanica", 600, 34.36)]; // a cruz é mais larga: menor, para as duas pesarem igual
export const tagsMed = (): Layer[] => [
  etiqueta("ALEMANIA", CAM_D2, 35.2, [proj(CAM_D2, 35.2, Wp(255, 400, MED_D), MED_D)[0], proj(CAM_D2, 35.2, Wp(255, 529, MED_D), MED_D)[1] - 330], MED_D - 0.05, 52, 34.8, [80, 166], { to: 36.6 }),   // o fio chega ao aro da cruz
  etiqueta("REINO UNIDO", CAM_D2, 35.2, [proj(CAM_D2, 35.2, Wp(600, 400, MED_D), MED_D)[0], proj(CAM_D2, 35.2, Wp(600, 529, MED_D), MED_D)[1] - 360], MED_D - 0.05, 52, 35.0, [105, 148], { to: 36.6 }), // o fio chega ao alto da fita
];
export const gizD = (): Layer[] => [
  Ttela("1 · ¿CÓMO?", CAM_D2, 28.0, [760, 190], 12.0, 92, 27.25, GIZ, 0.45, 30.3),
  Ttela("2 · ¿POR QUÉ NO LO DESCUBRIERON?", CAM_D2, 31.0, [600, 190], 12.0, 58, 30.3, GIZ, 0.55, 32.6), // «¿por qué nunca?» não se entendia sozinha
  Ttela("3 · ¿POR QUÉ «MORIR»?", CAM_D2, 33.5, [1030, 170], 12.0, 76, 32.55, GIZ, 0.5, 36.5),
];
export const esquela: Layer = H((w, h) => <Esquela w={w} h={h} />, ES_C[0], ES_C[1], ES_D, ES_WW, ES_HH, { from: 36.45, mv: esMv });
export const fotoEsquela: Layer = portalL((w, h) => <Retrato bg="cen-puerta-madrid" figs={[J5]} w={w} h={h} moldura="foto" sepia={[37.95, 38.6]} />, FOTO_C[0], FOTO_C[1], ES_D - 0.02, FOTO_HP,
  { from: 36.45, mv: (t) => { // gira junto com o papel em volta do centro dele (a foto fica abaixo do centro)
    const m = esMv(t), r = (m.rot * Math.PI) / 180, oy = FOTO_C[1] - ES_C[1], dF = ES_D - 0.02;
    return { dx: (m.dx * ES_D) / dF + (-Math.sin(r) * oy * F) / dF, dy: (m.dy * ES_D) / dF + ((Math.cos(r) - 1) * oy * F) / dF, rot: m.rot }; } });
export const interroga = (cam: Key[]) => Ttela("¿?", cam, T_S4C, [proj(cam, T_S4C, ES_C, ES_D)[0] + 250, proj(cam, T_S4C, ES_C, ES_D)[1] - 150], ES_D - 0.1, 150, 37.05, GIZ, 0.3);
export const madridD = (cam: Key[], a: number, b: number, extra: Layer[]) => [...madrid(), ...extra].flatMap((L) => longe(L, cam, a, b));
export const pessoasD: Layer[] = [...alemanD, ...juanD, bonecoQ2];
export const coisasD: Layer[] = [espeto, contaMesa, pesetas, ...medalhas];
export const sMadrid3: Shot = { a: T_CD, b: T_S4B, fade: 0, hits: [HITS.pago], atmos: { poeira: 22, seed: 13, raios: { x: 0.84, ang: 26, forca: 0.4 } }, focus: CU_D,
  layers: [FONTES, ...madridD(CAM_D, T_CD, T_S4B, [...pessoasD, ...coisasD]), vooConta], cam: CAM_D };
export const sMadrid4: Shot = { a: T_S4B, b: T_S4C, fade: 0, hits: [HITS.muerte], atmos: { poeira: 22, seed: 13, raios: { x: 0.84, ang: 26, forca: 0.4 } },
  // o foco anda junto com a câmera (no 1 fica entre o alemão e o Juan, os dois quase nítidos)
  focus: (t) => kfoco(t, [[26.95, CU_D], [27.55, 13], [30.2, 13], [30.45, A2_D], [32.45, A2_D], [32.95, J4_D], [34.3, J4_D], [34.55, MED_D], [36.4, MED_D], [36.88, ES_D]]),
  layers: [FONTES, ...madridD(CAM_D2, T_S4B, T_S4C, [...pessoasD, ...coisasD]), ...gizD(), ...tagsMed(), esquela, fotoEsquela, interroga(CAM_D2)], cam: CAM_D2 };
export const sMadrid5: Shot = { a: T_S4C, b: T_EF, fade: 0, atmos: { poeira: 22, seed: 13, raios: { x: 0.84, ang: 26, forca: 0.4 } }, focus: (t) => (t < 37.9 ? ES_D : ES_D + 18 * lin(t, 38.0, T_EF)),
  layers: [FONTES, ...madridD(CAM_D3, T_S4C, T_EF, [...pessoasD, ...coisasD]), ...gizD().slice(2), ...tagsMed(), esquela, fotoEsquela, interroga(CAM_D2)], cam: CAM_D3 };

// ---------------------------------------------------------------------------------------------------------------------
// E · a porta da embaixada, Madri 1941 (T_EF → 42,3): sai da foto (sépia → cor); «MADRID · 1941»; o Juan de costas ao pé da
// escada; a câmera chega nele e, em «nadie», recua devagar; «EL HOMBRE QUE NADIE QUISO»; folhas e a luz do poste.
// ---------------------------------------------------------------------------------------------------------------------
export const J5_FACE = face("c0-juan-espera", J5_P[0], J5_HW, J5_P[1]);
export const POSTE: V2 = Wp(1097, 150, 19.9);
export const CAM_E: Key[] = [
  // a calçada da frente (fatia d 6) sobe na tela se a câmera desce: y baixo o bastante para ela ficar abaixo dos pés do Juan;
  // x ≥ −9d − 96z (borda esquerda dessa fatia)
  K(T_EF, [0, 0], 0, 0), ...segura(39.45, 39.56, [-240, 120], 2.0, 0, "io"),
  K(FIM, [-80, 90], 0.3, 0, "io"),
];
export const sPuerta: Shot = { a: T_EF, b: FIM, fade: 0, atmos: { poeira: 14, seed: 19, raios: { x: 0.72, ang: 22, cor: "rgba(255,190,120,.5)", forca: 0.35 } },
  focus: J5_D,
  layers: [FONTES, ...BGP("prof/cen-puerta-madrid", DS_PUE),
    H((w, h) => <Brillo w={w} h={h} />, POSTE[0], POSTE[1], 19.85, 520, 520),
    Ttela("MADRID · 1941", CAM_E, 39.5, [420, 150], 14.0, 54, 38.95, SIGN, 0.45),
    Pg("c0-juan-espera", J5_P[0], J5_P[1], J5_D, J5_HW, { life: 0.5 }),
    H((w, h) => <Hojas w={w} h={h} n={9} seed={3} />, 0, -100, 16, 2600, 1500, { from: T_EF + 0.05 }),
    H((w, h) => <Hojas w={w} h={h} n={5} seed={8} />, 0, -60, 8, 2000, 1150, { from: T_EF + 0.3 }),
    Ttela("EL HOMBRE QUE NADIE QUISO", CAM_E, 41.2, [1240, 175], 14.0, 60, 40.3, GOLD, 0.6)],
  cam: CAM_E };

export const SHOTS: Shot[] = [sLiverpool, sMadrid1, sMadrid2, sLondres1, sLondres2, sMadrid3, sMadrid4, sMadrid5, sPuerta];
