import "./medidas";
// Capítulo 9 do ECR3 «Garbo» (558,00 → 641,57 s, «morirse de mentira»): a elegia. Câmera lenta, vento e mar; os impactos
// são LEVES (um empurrão curto com tremor de giro, sem o clarão em negativo do impacto de anime).
// A · o mapa do Atlântico (abre só o mapa, como o portal do capítulo 8): a pasta «GARBO» fecha e some; a rota Espanha →
//     Venezuela leva o Juan e a família; a Araceli volta com os três filhos, ele fica; a notícia cai na Espanha: o aviso
//     fúnebre no MESMO desenho do de Gerbers (cap0), e o Juan de papel tomba ao lado dela; «ÚLTIMA MENTIRA»; os dois
//     papéis (versão oficial | o que ela não diz: o retrato com o buraco do pai, as marcas de altura); de volta à
//     Venezuela, 1945 → 1984; Maracaibo (foto real); mergulho numa foto da papelaria →
// B · a papelaria: o Juan atrás do balcão, tesoura e papel; a aliança; os outros três filhos; o papel de presente voa até
//     a lente →
// C · o arquivo: Nigel West ao telefone; a página da lista de Barcelona sai do livro, os PUJOL riscados um a um até o
//     sobrinho; a página vira e é a citação de Jorge (nada se mexe); vira de novo e é a foto do cemitério, que cresce →
// D · Normandia: o Juan velho de costas entre as cruzes; a citação dele; o cartão voa até a lente →
// E · o mapa em Choroní: Caracas 1988, três fotos reais, a lápide recomposta com o texto; em «Nada de Garbo» a etiqueta
//     «GARBO» cai ao lado da pedra; mergulho na inscrição, que é a mesa do arquivo do capítulo 10.
// Nada nazista em quadro: «nazi» é só palavra escrita; no cemitério, só cruzes brancas. Ver ../../../../../videos/ecos-camadas/MONTAGEM.md.
import React from "react";
import { Img, staticFile } from "remotion";
import type { Key, Layer, Shot } from "../../ponzi/motor";
import { BG, BGP, F, K, O, T, clamp, mergulho, outC } from "../kit";
import { PX, Wp, pt, face, Pg, H, useNow, lin, SIGN, Retrato, portalL, Stamp, nitido, vida } from "../camadas";
import type { Fig, V2 } from "../camadas";
import { MAPA_D, mapa, pino, mapaW } from "./mapa";
import { DIR, r01, asp, io, proj, unproj, esc, desl, pop, segura, hud, Ttela, Htela, longe, FONTES, PAPEL, TINTA, SERIF, MAQ, Relleno, Regua, Avisito, BORDA,
  etiqueta, Letreiro, boneco, Pino, Pos, mix } from "./cap0";
import type { Ret } from "./cap0";
import type { Card } from "../evidencias";

// ---------------------------------------------------------------------------------------------------------------------
// utilidades do capítulo
// ---------------------------------------------------------------------------------------------------------------------
const A = 558.0, Z = 641.57;
const T_PAP = 594.55, T_ARQ = 598.25, T_CEM = 616.55, T_CHO = 627.1;
// alvo da câmera para que o ponto p (profundidade d) fique na posição s da tela com a câmera em z
const alvo = (p: V2, d: number, z: number, s: V2 = [960, 540]): V2 => [p[0] - ((s[0] - 960) * (d - z)) / F, p[1] - ((s[1] - 540) * (d - z)) / F];
// impacto leve na batida t: chega empurrando (curva "o") com um tremor de giro e assenta 4,5% mais perto. O alvo (p, z) é o
// enquadramento base; a chave anterior tem de acabar antes de t + 0,1.
const leve = (t: number, p: V2, z: number, d: number): Key[] => {
  const z1 = d - (d - z) / 1.075, z2 = d - (d - z) / 1.045;
  return [K(t + 0.1, p, z1, 0.6, "o"), K(t + 0.22, p, z2, -0.35, "io"), K(t + 0.45, p, z2, 0, "io")];
};
// texto que se escreve palavra por palavra no tempo da voz
type Pal = [string, number];
const Palavras: React.FC<{ ps: Pal[]; style?: React.CSSProperties }> = ({ ps, style }) => {
  const NOW = useNow();
  return <>{ps.map(([w, t], i) => <span key={i} style={{ opacity: clamp((NOW - t + 0.04) / 0.12), ...style }}>{w}{i < ps.length - 1 ? " " : ""}</span>)}</>;
};
const MAPTXT: React.CSSProperties = { fontFamily: "Baloo", color: "#3d2a18", letterSpacing: 5, WebkitTextStroke: "7px rgba(240,229,200,.95)", paintOrder: "stroke fill" };
const MAO: React.CSSProperties = { fontFamily: "Caveat", color: "#2e1f12" };

// ---------------------------------------------------------------------------------------------------------------------
// A · o mapa do Atlântico (558,00 → 594,55)
// ---------------------------------------------------------------------------------------------------------------------
const MA = "mapa-atlantico" as const;
const PD = 19.9;                                                        // plano das peças em pé sobre o mapa
const mp = (p: V2): V2 => [(p[0] * PD) / MAPA_D, (p[1] * PD) / MAPA_D];
const CA = mp(pino(MA, "caracas")), CH = mp(pino(MA, "choroni")), MC = mp(pino(MA, "maracaibo"));
const ES: V2 = mp(mapaW(MA, 2980, 560));                               // a Espanha (ao sul de Madri): de onde saem e aonde voltam
// a rota: curva pelo meio do oceano
const ROTA_C: V2 = [60, 560];
const bez = (u: number): V2 => { const v = 1 - u; return [v * v * ES[0] + 2 * v * u * ROTA_C[0] + u * u * CA[0], v * v * ES[1] + 2 * v * u * ROTA_C[1] + u * u * CA[1]]; };
const T_IDA: [number, number] = [560.0, 561.62], T_VOLTA: [number, number] = [562.3, 564.7];
const PC_HW = 300;                                                      // altura das peças (mundo)
const JU_VE: V2 = [CA[0] - 60, CA[1]], FAM_VE: V2 = [CA[0] + 290, CA[1]]; // onde param na Venezuela
// a pasta «GARBO» (unidades 1200 × 500: a metade da direita é o fundo com a folha; a capa gira na dobra do meio)
const PA_K = 1.5, PA_C: V2 = [-385, -184];
const Pasta: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), u = io(lin(NOW, 559.03, 559.36)), c = -Math.cos(Math.PI * u); // −1 aberta, 1 fechada
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1200, height: 500, transform: `scale(${w / 1200})`, transformOrigin: "0 0" }}>
        {/* a orelha com o nome, no fundo da pasta */}
        <div style={{ position: "absolute", left: 900, top: 6, width: 250, height: 74, background: "linear-gradient(#e2c58e, #d4b373)", borderRadius: "14px 14px 0 0",
          boxShadow: "0 2px 4px rgba(0,0,0,.3)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MAQ, fontWeight: 700, fontSize: 46, letterSpacing: 6, color: "#3a2410" }}>GARBO</div>
        <div style={{ position: "absolute", left: 600, top: 70, width: 600, height: 420, background: "linear-gradient(170deg, #e4c890, #d1ae6c)", borderRadius: 8, boxShadow: "0 10px 22px rgba(0,0,0,.5)" }} />
        {/* a folha de dentro: um retratinho e linhas datilografadas */}
        <div style={{ position: "absolute", left: 640, top: 100, width: 520, height: 370, background: "linear-gradient(175deg, #f6f0de, #e8dec6)", boxShadow: "0 1px 3px rgba(0,0,0,.3)" }}>
          <div style={{ position: "absolute", left: 30, top: 30, width: 130, height: 165, background: "#d9cfb6", border: "6px solid #fbf7ec", boxShadow: "0 2px 4px rgba(0,0,0,.3)", overflow: "hidden" }}>
            <Img src={staticFile(DIR + "c8-juan-serio.png")} maxRetries={10} style={{ position: "absolute", left: -55, top: 8, width: 240, filter: "sepia(.7) contrast(1.05)" }} />
          </div>
          <Relleno x={190} y={40} w={300} n={7} lh={22} seed={91} />
          <Relleno x={30} y={225} w={460} n={6} lh={22} seed={92} />
        </div>
        {/* a capa: gira na dobra (x = 600); por dentro é mais clara */}
        <div style={{ position: "absolute", left: 600, top: 70, width: 600, height: 420, transformOrigin: "0 50%", transform: `scaleX(${Math.abs(c) < 0.02 ? 0.02 : c})`,
          background: c < 0 ? "linear-gradient(190deg, #ead2a0, #dcbd80)" : "linear-gradient(170deg, #e6ca92, #cfa964)", borderRadius: 8, boxShadow: c > 0 ? "0 4px 10px rgba(0,0,0,.35)" : undefined }} />
      </div>
    </div>
  );
};
const pasta: Layer = H((w, h) => <Pasta w={w} h={h} />, PA_C[0], PA_C[1], PD - 0.05, 1200 * PA_K, 500 * PA_K,
  { from: A + 0.3, to: 559.95, mv: (t) => ({ dy: (600 * (1 - outC(lin(t, A + 0.3, A + 0.75))) * 10) / (PD - 0.05), o: 1 - lin(t, 559.45, 559.9), s: 1 - 0.05 * lin(t, 559.45, 559.9) }) });
// a rota tracejada, desenhada na ida
const Rota: React.FC<{ w: number; h: number; x0: number; y0: number; k: number }> = ({ w, h, x0, y0, k }) => {
  const NOW = useNow(), p = lin(NOW, T_IDA[0], T_IDA[1]), o = 1 - lin(NOW, 566.6, 567.2);
  const q = (v: V2) => `${((v[0] - x0) * k).toFixed(1)} ${((v[1] - y0) * k).toFixed(1)}`;
  const d = `M ${q(ES)} Q ${q(ROTA_C)} ${q(CA)}`;
  return <svg style={{ width: w, height: h, overflow: "visible", opacity: o }}>
    <defs><mask id="rota9" maskUnits="userSpaceOnUse" x={-50} y={-50} width={w + 100} height={h + 100}>
      <path d={d} fill="none" stroke="#fff" strokeWidth={30} pathLength={1000} strokeDasharray={`${(p * 1000).toFixed(1)} 1000`} /></mask></defs>
    <path d={d} fill="none" stroke="#7a2a1c" strokeWidth={8} strokeLinecap="round" strokeDasharray="22 18" mask="url(#rota9)" />
  </svg>;
};
const ROTA_BOX = { x0: -1500, y0: -800, x1: 1200, y1: 520 };
const rota: Layer = (() => { const w = ROTA_BOX.x1 - ROTA_BOX.x0, h = ROTA_BOX.y1 - ROTA_BOX.y0;
  return H((ww, hh) => <Rota w={ww} h={hh} x0={ROTA_BOX.x0} y0={ROTA_BOX.y0} k={ww / w} />, (ROTA_BOX.x0 + ROTA_BOX.x1) / 2, (ROTA_BOX.y0 + ROTA_BOX.y1) / 2, PD - 0.03, w, h, { from: T_IDA[0], to: 567.2 }); })();
// as peças andando pela rota (balanço de passo)
const passo = (t: number, a: number, b: number) => (t > a && t < b ? -Math.abs(Math.sin((t - a) * 9)) * 10 : 0);
const naRota = (t: number, ida: boolean, de: V2, para: V2): V2 => {
  const [a, b] = ida ? T_IDA : T_VOLTA, u = io(lin(t, a, b)), c = bez(ida ? u : 1 - u);
  // começa e acaba fora da curva (nos pontos de parada), entra nela no caminho
  const w = Math.sin(Math.PI * u);
  const ini = ida ? de : para; void ini;
  const base: V2 = [de[0] + (para[0] - de[0]) * u, de[1] + (para[1] - de[1]) * u];
  return [base[0] * (1 - w) + c[0] * w, base[1] * (1 - w) + c[1] * w];
};
const peca = (src: string, hw: number, pos: (t: number) => V2, ref: V2, extra: Partial<Layer> = {}, t0 = 0, t1 = 0): Layer => ({
  ...Pg(src, ref[0], ref[1], PD, hw, { life: 0, shadow: false, ...extra }),
  mv: (t) => { const p = pos(t); return { ...desl(PD, p[0] - ref[0], p[1] - ref[1] + passo(t, t0, t1)) }; },
});
const ES_J: V2 = [ES[0] - 170, ES[1]], ES_F: V2 = [ES[0] + 60, ES[1]];
const FAM_HW = PC_HW, FAM_W = FAM_HW * (1278 / 897);
const juanIda: Layer = peca("c3-juan-llega", PC_HW, (t) => naRota(t, true, ES_J, JU_VE), JU_VE, { flip: true, from: 559.95, to: 562.0 }, T_IDA[0], T_IDA[1]);
const famIda: Layer = peca("c9-araceli-hijos", FAM_HW, (t) => naRota(t, true, ES_F, FAM_VE), FAM_VE, { flip: true, from: 559.95, to: 561.99 }, T_IDA[0], T_IDA[1]);
const famVolta: Layer = peca("c9-araceli-hijos", FAM_HW, (t) => naRota(t, false, FAM_VE, ES_F), ES_F, { from: 561.99, to: 567.55 }, T_VOLTA[0], T_VOLTA[1]);
const juanFica: Layer = { ...Pg("c8-juan-serio", JU_VE[0], JU_VE[1], PD, PC_HW, { life: 0.5, shadow: false }), from: 562.0, to: 589.8 };
const popIn = (a: number) => (t: number) => ({ s: pop(t, a, 0.3) });
// a Espanha depois da volta: a Araceli mais velha lê a notícia (troca enquanto a câmera está longe), os filhos ficam
const ARA_X = ES_F[0] - FAM_W / 2 + 0.22 * FAM_W, KIDS_FX = 0.37, KIDS_X = ES_F[0] - FAM_W / 2 + ((KIDS_FX + 1) / 2) * FAM_W, KIDS_W = (1 - KIDS_FX) * FAM_W;
const ARA_Y = ES[1], ARA_HW = PC_HW;
const araceli: Layer = { ...Pg("c9-araceli-lee", ARA_X, ARA_Y, PD, ARA_HW, { life: 0.4, shadow: false }), from: 567.55, to: 575.6 };
const Ninos: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, overflow: "hidden", position: "relative" }}>
    <Img src={staticFile(DIR + "c9-araceli-hijos.png")} maxRetries={10} style={{ position: "absolute", left: -(KIDS_FX / (1 - KIDS_FX)) * w, top: 0, width: w / (1 - KIDS_FX), height: h }} />
  </div>
);
const ninos: Layer = H((w, h) => <Ninos w={w} h={h} />, KIDS_X, ARA_Y - FAM_HW / 2, PD, KIDS_W, FAM_HW, { from: 567.55, to: 575.6 });
const DOLL_X = ARA_X - 165, DOLL_HW = 280, T_MURIO = 569.57, DOLL_CAI: [number, number] = [569.6, 569.95];
const pdJuan: Layer = boneco("pd-juan", DOLL_X, ARA_Y, PD - 0.02, DOLL_HW, { cai: DOLL_CAI, flip: true }, { from: 568.1, to: 575.6, mv: popIn(568.1) });
// o aviso fúnebre: o MESMO desenho do de GERBERS (cap0: Col3, Aviso, Recorte), em espanhol, com a mesma letra e o mesmo papel
const AvisoJuan: React.FC = () => (
  <div style={{ position: "absolute", left: 0, top: 176, width: 300, fontFamily: SERIF, fontSize: 26, lineHeight: "32px", color: TINTA, whiteSpace: "nowrap" }}>
    <div><b style={{ letterSpacing: 1 }}>PUJOL</b> — de malaria,</div>
    <div>en África, JUAN…</div>
  </div>
);
const Col3J: React.FC = () => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 300, height: 1140 }}>
    <div style={{ position: "absolute", left: 0, top: 63, width: 300, textAlign: "center", fontFamily: SERIF, fontSize: 24, letterSpacing: 7, color: TINTA }}>ESQUELAS</div>
    <Avisito y={100} seed={31} />
    <Regua x={110} y={166} w={80} e={1} />
    <AvisoJuan />
    <Regua x={110} y={250} w={80} e={1} />
    {[262, 338, 414].map((y, i) => <React.Fragment key={y}><Avisito y={y} seed={i + 33} /><Regua x={110} y={y + 70} w={80} e={1} /></React.Fragment>)}
  </div>
);
const RJ_Y0 = 40, RJ_W = 300, RJ_H = 400;
const RecorteJ: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: RJ_W, height: RJ_H, transform: `scale(${w / RJ_W})`, transformOrigin: "0 0", overflow: "hidden", clipPath: BORDA,
      background: `linear-gradient(170deg, #efe6cf, ${PAPEL} 60%, #e1d6bb)`, boxShadow: "inset 0 0 30px rgba(110,80,30,.25)" }}>
      <div style={{ position: "absolute", left: 0, top: -RJ_Y0 }}><Col3J /></div>
    </div>
  </div>
);
const CLIP_H = 300, CLIP_W = (CLIP_H * RJ_W) / RJ_H, CLIP_C: V2 = [KIDS_X + KIDS_W / 2 + 170, ARA_Y - 175];
const T_CLIP: [number, number] = [567.35, 568.2];
const clip: Layer = H((w, h) => <RecorteJ w={w} h={h} />, CLIP_C[0], CLIP_C[1], PD - 0.04, CLIP_W, CLIP_H,
  { from: T_CLIP[0], to: 575.6, mv: (t) => { const u = lin(t, T_CLIP[0], T_CLIP[1]), e = 1 - (1 - u) * (1 - u);
    return { dy: (-1500 * (1 - e) * 10) / PD, dx: (Math.sin(u * 7) * 90 * (1 - u) * 10) / PD, rot: 18 * Math.sin(u * 9) * (1 - u) }; } });
const clipPin: Layer = H((w, h) => <Pino w={w} h={h} from={T_CLIP[1]} />, CLIP_C[0] - CLIP_W * 0.36, CLIP_C[1] - CLIP_H * 0.455, PD - 0.06, 24, 24, { from: T_CLIP[1], to: 575.6 });
// o carimbo em cima do Juan de papel caído (no corpo, o rosto livre), quando a frase acaba
const T_MENTIRA = 574.8;
const DOLL_W = DOLL_HW * asp("pd-juan");
// (deitado, ele vai da aba, em DOLL_X, até a cabeça, ≈ 0,9 da altura à esquerda; o meio do corpo fica 0,42 da largura acima do pé)
const carimbo: Layer = H((w, h) => <Stamp txt="ÚLTIMA MENTIRA" from={T_MENTIRA} rot={-6} w={w} h={h} />, DOLL_X - 0.2 * DOLL_HW, ARA_Y - 0.03 * DOLL_HW - 0.42 * DOLL_W, PD - 0.08, 205, 64,
  { from: T_MENTIRA, to: 575.6 });
// os dois papéis: a versão oficial | o que ela não diz
const P_W = 440, P_H = 580, P1_C: V2 = [-560, -735], P2_C: V2 = [-60, -735];
const Papel1: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const linhas: Pal[] = [["Había", 576.5], ["que", 576.83], ["protegerlo", 576.93], ["de", 577.51], ["una", 577.62], ["venganza", 577.8], ["nazi.", 578.31]];
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: P_W, height: P_H, transform: `scale(${w / P_W})`, transformOrigin: "0 0", background: "linear-gradient(172deg, #f7f2e4, #e9e0c9)",
        boxShadow: "0 8px 18px rgba(0,0,0,.45)" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 48, textAlign: "center", fontFamily: MAQ, fontWeight: 700, fontSize: 38, letterSpacing: 3, color: "#2a2018" }}>VERSIÓN OFICIAL</div>
        <Regua x={60} y={104} w={320} e={2} />
        <div style={{ position: "absolute", left: 50, top: 150, width: 340, fontFamily: MAQ, fontSize: 36, lineHeight: "50px", color: "#2a2018" }}><Palavras ps={linhas} /></div>
        <Relleno x={50} y={360} w={340} n={6} lh={26} seed={95} />
      </div>
    </div>
  );
};
// o retrato da família com o buraco do pai (a silhueta dele na frente da fila, de mãos dadas com o menor) e o batente
const Papel2: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow();
  const marcas = [582.46, 582.88, 583.2], cruz = lin(NOW, 584.94, 585.4);
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: P_W, height: P_H, transform: `scale(${w / P_W})`, transformOrigin: "0 0", background: "linear-gradient(172deg, #f7f2e4, #e9e0c9)",
        boxShadow: "0 8px 18px rgba(0,0,0,.45)" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 40, textAlign: "center", fontFamily: MAQ, fontWeight: 700, fontSize: 38, letterSpacing: 3, color: "#8a1f14" }}>LO QUE NO DICE</div>
        <Regua x={60} y={96} w={320} e={2} />
        {/* o retrato */}
        <div style={{ position: "absolute", left: 18, top: 130, width: 320, height: 230, background: "#fbf7ec", boxShadow: "0 3px 7px rgba(0,0,0,.35)", transform: "rotate(-1.5deg)" }}>
          <div style={{ position: "absolute", left: 12, top: 12, width: 296, height: 190, overflow: "hidden", background: "radial-gradient(ellipse at 50% 35%, #cdb994, #8f7a58)" }}>
            <div style={{ position: "absolute", left: 0, top: 0, width: 296, height: 190, filter: "sepia(.85) contrast(1.05) brightness(.95)" }}>
              <Img src={staticFile(DIR + "c9-araceli-hijos.png")} maxRetries={10} style={{ position: "absolute", left: 0, top: 32, height: 150, width: 150 * (1278 / 897) }} />
            </div>
            {/* o buraco: a silhueta do pai, recortada da foto, na frente da fila (de mãos dadas com o menor) */}
            <Img src={staticFile(DIR + "c3-juan-llega.png")} maxRetries={10} style={{ position: "absolute", left: 200, top: 14, height: 168, width: 168 * asp("c3-juan-llega"), filter: "brightness(0) sepia(1) brightness(.18)", opacity: 0.96 }} />
            {/* a cruzinha de lápis dentro do buraco (o filho que o julgava morto) */}
            <svg viewBox="0 0 100 100" style={{ position: "absolute", left: 216, top: 52, width: 60, height: 60, overflow: "visible" }}>
              <path d="M 50 10 L 50 90 M 28 34 L 72 34" stroke="#e9e2cf" strokeWidth={6} strokeLinecap="round" fill="none" pathLength={1} strokeDasharray={`${cruz} 1`} />
            </svg>
          </div>
        </div>
        {/* o batente com três marcas de altura subindo */}
        <div style={{ position: "absolute", left: 358, top: 120, width: 52, height: 420, background: "linear-gradient(90deg, #a77a4c, #c99a64 45%, #8a5f36)", boxShadow: "0 3px 6px rgba(0,0,0,.3)" }}>
          {marcas.map((tm, i) => { const p = lin(NOW, tm, tm + 0.25); return p <= 0 ? null : (
            <div key={i} style={{ position: "absolute", left: 6, top: 350 - i * 95, width: 46 * p, height: 5, background: "#2e2318", borderRadius: 2 }} />); })}
        </div>
        <Relleno x={40} y={400} w={280} n={5} lh={26} seed={97} />
      </div>
    </div>
  );
};
const papel1: Layer = H((w, h) => <Papel1 w={w} h={h} />, P1_C[0], P1_C[1], PD - 0.05, P_W, P_H,
  { from: 575.05, to: 586.6, mv: (t) => ({ dx: (-1500 * (1 - outC(lin(t, 575.05, 575.55))) * 10) / PD, rot: -1.5 + 3 * (1 - outC(lin(t, 575.05, 575.55))) }) });
const papel2: Layer = H((w, h) => <Papel2 w={w} h={h} />, P2_C[0], P2_C[1], PD - 0.05, P_W, P_H,
  { from: 579.15, to: 586.6, mv: (t) => ({ dy: (1300 * (1 - outC(lin(t, 579.15, 579.65))) * 10) / PD, rot: 1.2 }) });
// a Venezuela: 1945 → 1984 num bloco de calendário ao lado dele
const CalBloco: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), u = lin(NOW, 586.4, 588.9), ano = Math.round(1945 + 39 * (u * u * (3 - 2 * u)));
  return (
    <div style={{ width: w, height: h, position: "relative", background: "linear-gradient(175deg, #fbf7ec, #ece2c9)", boxShadow: "0 6px 12px rgba(0,0,0,.4)", borderRadius: w * 0.03 }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h * 0.2, background: "#8a1f14", borderRadius: `${w * 0.03}px ${w * 0.03}px 0 0` }} />
      <div style={{ position: "absolute", left: 0, top: h * 0.24, width: w, textAlign: "center", fontFamily: "Baloo", fontSize: h * 0.42, color: "#2a2018", letterSpacing: h * 0.01 }}>{ano}</div>
    </div>
  );
};
const CAL_C: V2 = [JU_VE[0] + 210, JU_VE[1] - 150];
const calBloco: Layer = H((w, h) => <CalBloco w={w} h={h} />, CAL_C[0], CAL_C[1], PD - 0.03, 200, 160, { from: 586.3, to: 590.0, mv: (t) => ({ s: pop(t, 586.3, 0.3), o: 1 - lin(t, 589.6, 590.0) }) });
// ele vai para o lago de Maracaibo
const JU_MC: V2 = [MC[0] + 30, MC[1]];
const juanMC: Layer = { ...Pg("c8-juan-serio", JU_VE[0], JU_VE[1], PD, PC_HW, { life: 0.5, shadow: false }), from: 589.8, to: T_PAP + 0.05,
  mv: (t) => { const u = io(lin(t, 589.8, 590.4)); return { ...desl(PD, (JU_MC[0] - JU_VE[0]) * u, (JU_MC[1] - JU_VE[1]) * u + passo(t, 589.8, 590.4)) }; } };
const pinMC: Layer = H((w, h) => <Pino w={w} h={h} from={592.4} />, MC[0], MC[1], PD - 0.04, 28, 28, { from: 592.4 });
// a foto da papelaria em pé ao lado dele: o portal da cena seguinte (o Juan atrás do balcão, cortado na linha do tampo)
const DS_PAP = [40, 31.2, 20.67, 12.99, 6];
const TJ_D = 22, TJ_HP = 520, TJ_PX = 700, TJ_TOP = 180;               // em px da pintura: x do meio, topo da cabeça, altura
const TJ_HW = (TJ_HP * PX * TJ_D) / F, TJ_P: V2 = Wp(TJ_PX, TJ_TOP + TJ_HP, TJ_D);
const TenderoPintura: React.FC = () => { const ph = TJ_HP, pw = ph * asp("c9-juan-tendero"), corte = 462 - TJ_TOP;
  return <div style={{ position: "absolute", left: TJ_PX - pw / 2, top: TJ_TOP, width: pw, height: corte, overflow: "hidden" }}>
    <Img src={staticFile(DIR + "c9-juan-tendero.png")} maxRetries={10} style={{ position: "absolute", left: 0, top: 0, width: pw, height: ph }} /></div>; };
const PORT_D = 19.8, PORT_HP = 104;
const MC_T: V2 = [-1380, 222], MC_Z = 11.0;
const PORT_C: V2 = unproj([K(0, MC_T, MC_Z)], 0, [1185, 590], PORT_D);
const portalPap: Layer = portalL((w, h) => <Retrato bg="cen-papeleria-venezuela" figs={[]} w={w} h={h} moldura="foto" dentro={<TenderoPintura />} sepia={[593.0, 594.3]} />,
  PORT_C[0], PORT_C[1], PORT_D, PORT_HP, { from: 593.0, mv: (t) => ({ s: pop(t, 593.0, 0.3) }) });
// enquadramentos do mapa
const JU_T: V2 = [JU_VE[0] + 40, JU_VE[1] - 160];
const ARA_T: V2 = [ARA_X + 10, ARA_Y - 150], DOLL_T: V2 = [DOLL_X + 40, ARA_Y - 120], CLIP_T: V2 = CLIP_C, ARA_T2: V2 = [ARA_X + 30, ARA_Y - 190];
const STAMP_T: V2 = [DOLL_X + 60, ARA_Y - 110];
const P1_T: V2 = [P1_C[0], P1_C[1] + 45], P2_T: V2 = [P2_C[0], P2_C[1] + 45];
const HOLE_T: V2 = [P2_C[0] + 105, P2_C[1] - 70];
const VE_T: V2 = [JU_VE[0] + 90, JU_VE[1] - 140];
const CAM_M: Key[] = [
  K(A, [0, 0], 0, 0),
  K(561.9, [70, -110], 1.0, 0, "io"),                     // a pasta fecha e some; a rota; a ida
  K(564.95, [110, -120], 1.3, 0, "io"),                   // a volta
  ...segura(565.75, 566.85, JU_T, 12.0, 0, "io"),         // «Él se queda»
  K(567.6, [150, -300], 2.4, 0, "io"),                    // sobe sobre o oceano
  ...segura(568.45, 569.55, ARA_T, 12.0, 0, "io"),        // a notícia chega à Araceli; o Juan de papel ao lado
  ...leve(T_MURIO, DOLL_T, 12.6, PD),                     // «murió»: ele tomba
  ...segura(570.6, 571.4, CLIP_T, 14.8, 0, "io"),         // «de malaria, en África» (viaja 0,6 s: são ≈ 600 de mundo)
  ...segura(572.05, 573.25, ARA_T2, 13.2, 0, "io"),       // «es lo que le dicen a ella»
  ...segura(574.1, T_MENTIRA - 0.05, STAMP_T, 12.4, 0, "io"),
  ...leve(T_MENTIRA - 0.05, STAMP_T, 12.4, PD),           // «la última mentira»: o carimbo
  ...segura(575.75, 578.95, P1_T, 12.0, 0, "io"),         // «la versión oficial»
  ...segura(579.6, 583.65, P2_T, 12.0, 0, "io"),          // «lo que esa versión no dice»
  ...segura(584.15, 585.8, HOLE_T, 13.6, 0, "io"),        // «uno de ellos lo creía muerto»
  K(586.55, [-650, -150], 4.0, 0, "io"),                  // volta à Venezuela
  ...segura(587.35, 589.75, VE_T, 11.5, 0, "io"),         // «casi cuarenta años»
  ...segura(590.35, 593.9, MC_T, MC_Z, 0, "io"),          // «a orillas del lago de Maracaibo»
  ...mergulho(593.9, T_PAP, MC_T, MC_Z, PORT_C, PORT_D, PORT_HP).slice(1),
];
const textosMapa: Layer[] = [
  T("ESPAÑA", ES[0] - 600, ES[1] - 60, PD - 0.05, 60, 559.98, MAPTXT, 0.4, 566.9),
  T("VENEZUELA", CA[0] + 210, CA[1] - 470, PD - 0.05, 60, 560.25, MAPTXT, 0.45, 566.9),
  Ttela("clases de idiomas", CAM_M, 591.0, [1180, 640], PD - 0.05, 78, 590.45, MAO, 0.55, 592.9),
  Ttela("LAGO DE MARACAIBO", CAM_M, 591.0, [560, 760], PD - 0.05, 44, 592.47, MAPTXT, 0.5),
];
// a Venezuela vista na volta (a peça do Juan continua lá)
const sMapa: Shot = { a: A, b: T_PAP, fade: 0, atmos: { poeira: 10, seed: 41 }, focus: PD,
  layers: [FONTES, ...mapa(MA), pasta, rota, juanIda, famIda, famVolta, juanFica, araceli, ninos, pdJuan, clip, clipPin, carimbo, papel1, papel2, calBloco, juanMC, pinMC,
    portalPap, ...textosMapa],
  cam: CAM_M };

// ---------------------------------------------------------------------------------------------------------------------
// B · a papelaria (594,55 → 598,25): o Juan atrás do balcão (fatia do balcão, d 20,67, na frente dele), tesoura e papel de
// presente; a aliança cai no tampo em «casar»; os três filhos entram pela porta; o papel de presente voa até a lente.
// ---------------------------------------------------------------------------------------------------------------------
const PAP_W = (px: number, py: number, d: number) => Wp(px, py, d);
const tendero: Layer = Pg("c9-juan-tendero", TJ_P[0], TJ_P[1], TJ_D, TJ_HW, { life: 0, shadow: false, mv: vida(T_PAP, 0.7) }); // na foto está parado
const BAL_D = 20.6;                                                     // o tampo do balcão (fatia p2, d 20,67)
const TIJ_P = PAP_W(632, 452, BAL_D), TIJ_HW = (44 * PX * BAL_D) / F;
const tijeras: Layer = O("tijeras", TIJ_P[0], TIJ_P[1], BAL_D, TIJ_HW, { mv: (t) => ({ rot: -14 + (t > 594.8 && t < 595.9 ? 9 * Math.sin((t - 594.8) * 16) : 0) }) });
// o papel de presente pendurado na frente do balcão, que ele está cortando (é o que voa até a lente)
const Florido: React.FC<{ w: number; h: number; verso?: boolean }> = ({ w, h, verso }) => (
  <div style={{ width: w, height: h, position: "relative", overflow: "hidden", boxShadow: "0 3px 6px rgba(0,0,0,.35)",
    background: verso ? "linear-gradient(170deg, #f4ecd8, #e2d6ba)" : "#f3e7cf" }}>
    {verso ? null : Array.from({ length: 30 }, (_, i) => { const x = (i % 6) * 0.18 + (Math.floor(i / 6) % 2) * 0.09, y = Math.floor(i / 6) * 0.21;
      return <div key={i} style={{ position: "absolute", left: `${x * 100}%`, top: `${y * 100}%`, width: w * 0.09, height: w * 0.09, borderRadius: "50%",
        background: ["#c8463a", "#e0a23a", "#4f8a6a"][i % 3], boxShadow: `${w * 0.035}px ${w * 0.02}px 0 ${w * 0.004}px rgba(70,120,80,.8)` }} />; })}
  </div>
);
const FL_C = PAP_W(700, 520, BAL_D - 0.1), FL_W = (130 * PX * (BAL_D - 0.1)) / F, FL_H = FL_W * 0.75;
const florido: Layer = H((w, h) => <Florido w={w} h={h} />, FL_C[0], FL_C[1], BAL_D - 0.1, FL_W, FL_H, { to: 597.78 });
// a aliança: cai no tampo no fim de «casar» e brilha
const Anel: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), b = lin(NOW, 596.12, 596.5), g = b > 0 && b < 1 ? Math.sin(Math.PI * b) : 0;
  return <svg viewBox="0 0 100 70" style={{ width: w, height: h, overflow: "visible" }}>
    <ellipse cx={50} cy={40} rx={38} ry={22} fill="none" stroke="#a8781e" strokeWidth={13} />
    <ellipse cx={50} cy={37} rx={38} ry={22} fill="none" stroke="#f2cf6a" strokeWidth={8} />
    <path d="M 30 22 Q 50 14 70 22" stroke="#fff6cf" strokeWidth={3} fill="none" opacity={0.8} />
    {g > 0 ? <path d={`M 78 18 l ${4 * g} ${-14 * g} l ${4 * g} ${14 * g} l ${14 * g} ${4 * g} l ${-14 * g} ${4 * g} l ${-4 * g} ${14 * g} l ${-4 * g} ${-14 * g} l ${-14 * g} ${-4 * g} Z`} fill="#fffbe0" /> : null}
  </svg>;
};
const ANEL_P = PAP_W(770, 450, BAL_D - 0.05), ANEL_W = (36 * PX * (BAL_D - 0.05)) / F;
const anel: Layer = H((w, h) => <Anel w={w} h={h} />, ANEL_P[0], ANEL_P[1], BAL_D - 0.05, ANEL_W, ANEL_W * 0.7,
  { from: 595.75, mv: (t) => { const u = lin(t, 595.75, 596.1), bo = t > 596.1 ? Math.exp(-(t - 596.1) * 10) * Math.abs(Math.sin((t - 596.1) * 24)) * 60 : 0;
    return { dy: -900 * (1 - u * u) - bo, rot: 20 * (1 - u) }; } });
// os três filhos entram pela porta e param na frente do balcão (no chão da fatia p3, d 12,99)
const KV_D = 12.9, KV_HW = (262 * PX * KV_D) / F, KV_P = PAP_W(1010, 744, KV_D);
const hijosVe: Layer = { ...Pg("c9-hijos-vzla", KV_P[0], KV_P[1], KV_D, KV_HW, { life: 0.6, shadow: true }), from: 596.3,
  mv: (t) => ({ ...desl(KV_D, 620 * (1 - outC(lin(t, 596.3, 596.85))), passo(t, 596.3, 596.85)) }) };
const PJ_T = alvo(Wp(TJ_PX, 330, TJ_D), TJ_D, 2.6, [960, 420]);
const PK_T: V2 = [40, 20];
const CAM_P: Key[] = [
  K(T_PAP, [0, 0], 0, 0),
  ...segura(595.25, 596.2, PJ_T, 2.6, 0, "io"),           // «abre una papelería»: ele corta o papel; a aliança
  ...segura(596.75, 598.3, PK_T, 0.15, 0, "io"),          // «tiene otros tres hijos»
];
// o papel de presente se solta do balcão e voa até a lente (o outro lado do corte começa com o verso cobrindo o quadro)
const COBRE_P: Ret = { x: 960, y: 540, u: 7.2, rot: 5, sk: 0 };       // 300 × 225 → 2160 × 1620 px
const FL_UW = 300, FL_UH = 225;
const VooFlorido: React.FC<{ w: number; h: number; t0: number; t1: number; cam: Key[] }> = ({ w, h, t0, t1, cam }) => {
  const NOW = useNow(); if (NOW < t0 - 0.001 || NOW > t1 + 0.02) return null;
  const p = Math.pow(clamp((NOW - t0) / (t1 - t0)), 1.9), c = proj(cam, NOW, FL_C, BAL_D - 0.1);
  const de: Ret = { x: c[0], y: c[1], u: (esc(cam, NOW, BAL_D - 0.1) * FL_W) / FL_UW, rot: 0, sk: 0 }, r = mix(de, COBRE_P, p, 70);
  const fx = Math.max(0.04, Math.abs(Math.cos(Math.PI * clamp((p - 0.2) / 0.5))));
  return <div style={{ width: w, height: h, position: "relative" }}><Pos r={r} pw={FL_UW} ph={FL_UH} fx={fx}><Florido w={FL_UW} h={FL_UH} verso={p > 0.45} /></Pos></div>;
};
const vooFlorido: Layer = hud(CAM_P, 5.2, (w, h) => <VooFlorido w={w} h={h} t0={597.78} t1={T_ARQ} cam={CAM_P} />, { from: 597.77 });
const sPapeleria: Shot = { a: T_PAP, b: T_ARQ, fade: 0, atmos: { poeira: 16, seed: 43, raios: { x: 0.9, ang: 24, cor: "rgba(255,214,150,.5)", forca: 0.4 } },
  focus: (t) => (t < 596.3 ? TJ_D : KV_D + 3),
  layers: [FONTES, ...BGP("prof/cen-papeleria-venezuela", DS_PAP), tendero, tijeras, florido, anel, hijosVe, vooFlorido], cam: CAM_P };

// ---------------------------------------------------------------------------------------------------------------------
// C · o arquivo (598,25 → 616,55): «1984»; Nigel West atrás da mesa, ao telefone; a página da lista de Barcelona sai do livro
// dele e fica na frente da câmera: os PUJOL riscados um a um, o sobrinho circulado; a página vira e é a citação de Jorge
// (nada se mexe enquanto ela se escreve); vira de novo e é a foto do cemitério, que cresce até encher o quadro.
// ---------------------------------------------------------------------------------------------------------------------
const DS_ARQ = [40, 33.61, 11.86, 8.33, 6];
const WE = "c9-west-llama", WE_D = 12.2, WE_HW = (640 * PX * WE_D) / F, WE_P: V2 = Wp(800, 800, WE_D);
const WE_FACE = face(WE, WE_P[0], WE_HW, WE_P[1]);
const west: Layer = { ...Pg(WE, WE_P[0], WE_P[1], WE_D, WE_HW, { life: 0, shadow: false }),
  mv: (t) => { const a = 1 - lin(t, 607.8, 608.1); return { rot: a * 0.9 * Math.sin(t * 2.4 + 1.1), s: 1 + a * 0.008 * Math.sin(t * 4.8 + 1.1) }; } };
const WEST_T = alvo(WE_FACE, WE_D, 3.2, [960, 430]);
const CAM_W: Key[] = [
  K(T_ARQ, [WEST_T[0] - 120, WEST_T[1] + 40], 1.6, 0),
  ...segura(599.55, 616.6, WEST_T, 3.2, 0, "io"),          // pousa nele e fica: o papel na frente é que muda
];
// a página da lista (700 × 960): BARCELONA, as entradas PUJOL (nomes e números ilegíveis de propósito)
const GU_W = 700, GU_H = 960, N_ENT = 12, T_RISCO0 = 603.35, T_RISCO_DT = 0.29, T_CIRC: [number, number] = [606.68, 607.28], T_SOBRINO = 607.35;
const Guia: React.FC = () => {
  const NOW = useNow();
  return (
    <div style={{ width: GU_W, height: GU_H, position: "relative", background: "linear-gradient(172deg, #f3ecd6, #e4d9bb)", boxShadow: "0 10px 26px rgba(0,0,0,.55)" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 34, textAlign: "center", fontFamily: SERIF, fontWeight: 700, fontSize: 64, letterSpacing: 6, color: TINTA }}>BARCELONA</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 112, textAlign: "center", fontFamily: SERIF, fontSize: 24, letterSpacing: 4, color: TINTA }}>DIRECTORIO TELEFÓNICO</div>
      <Regua x={50} y={152} w={600} e={2} />
      {Array.from({ length: N_ENT }, (_, i) => { const y = 178 + i * 60, tr = T_RISCO0 + i * T_RISCO_DT, p = i < N_ENT - 1 ? lin(NOW, tr, tr + 0.2) : 0;
        return <React.Fragment key={i}>
          <div style={{ position: "absolute", left: 56, top: y, fontFamily: SERIF, fontWeight: 700, fontSize: 34, color: TINTA, letterSpacing: 1 }}>PUJOL</div>
          <div style={{ position: "absolute", left: 200, top: y + 12, width: 110 + 90 * r01(i, 51), height: 14, background: "rgba(45,36,28,.55)", borderRadius: 3 }} />
          <div style={{ position: "absolute", left: 470, top: y + 12, width: 150, height: 14, background: "rgba(45,36,28,.45)", borderRadius: 3 }} />
          {p > 0 ? <div style={{ position: "absolute", left: 46, top: y + 18, width: 590 * p, height: 5, background: "#b8231a", borderRadius: 3, transform: `rotate(${-0.6 + r01(i, 52)}deg)` }} /> : null}
        </React.Fragment>; })}
      {/* o último: circulado, e «SOBRINO» */}
      <svg viewBox={`0 0 ${GU_W} ${GU_H}`} style={{ position: "absolute", left: 0, top: 0, width: GU_W, height: GU_H, overflow: "visible" }}>
        <ellipse cx={330} cy={178 + (N_ENT - 1) * 60 + 20} rx={300} ry={40} fill="none" stroke="#b8231a" strokeWidth={6} pathLength={1}
          strokeDasharray={`${lin(NOW, T_CIRC[0], T_CIRC[1])} 1`} transform={`rotate(-2 330 ${178 + (N_ENT - 1) * 60 + 20})`} />
      </svg>
      {NOW >= T_SOBRINO ? <div style={{ position: "absolute", left: 360, top: 178 + (N_ENT - 1) * 60 - 92, fontFamily: "Caveat", fontSize: 76, color: "#b8231a",
        transform: `rotate(-6deg) scale(${pop(NOW, T_SOBRINO, 0.25)})`, transformOrigin: "30% 70%" }}>sobrino</div> : null}
    </div>
  );
};
// a citação de Jorge (verso da página): só a frase, em cartão nosso
const CITA_J: Pal[] = [["«No", 611.4], ["hemos", 611.72], ["tenido", 611.97], ["ningún", 612.32], ["tipo", 612.63], ["de", 612.91], ["contacto", 613.01], ["con", 613.62],
  ["mi", 613.77], ["padre", 613.92], ["en", 614.23], ["treinta", 614.34], ["y", 614.68], ["cinco", 614.75], ["años».", 615.27]];
const CitaJorge: React.FC = () => (
  <div style={{ width: GU_W, height: GU_H, position: "relative", background: "linear-gradient(172deg, #fbf7ec, #ece3cb)", boxShadow: "0 10px 26px rgba(0,0,0,.55)" }}>
    <div style={{ position: "absolute", left: 60, top: 60, width: 580, fontFamily: "Baloo", fontSize: 40, letterSpacing: 2, color: "#8a1f14" }}>JORGE, SU HIJO · MADRID</div>
    <Regua x={60} y={124} w={580} e={2} />
    <div style={{ position: "absolute", left: 60, top: 170, width: 580, fontFamily: SERIF, fontStyle: "italic", fontSize: 54, lineHeight: "74px", color: TINTA }}><Palavras ps={CITA_J} /></div>
    <div style={{ position: "absolute", left: 60, top: 860, width: 580, fontFamily: MAQ, fontWeight: 700, fontSize: 28, letterSpacing: 1, color: "#4a3d30" }}>CITA · La Vanguardia, 1984</div>
  </div>
);
// a foto do cemitério de Normandia (portal): a cena seguinte com o Juan velho dentro
// o corredor entre as cruzes está na fatia p2 (d 18,57); a grama da frente (p3, d 9,23) começa em y ≈ 620 da pintura: os pés
// dele ficam acima disso
const DS_CEM = [40, 40, 18.57, 9.23, 6];
const JV = "c9-juan-viejo-camina", JV_D = 18.4, JV_X = 768, JV_Y0 = 616, JV_HP0 = 152;
const JV_HW = (JV_HP0 * PX * JV_D) / F, JV_P: V2 = Wp(JV_X, JV_Y0, JV_D);
const JV_FIG: Fig = { src: JV, x: JV_P[0], yF: JV_P[1], d: JV_D, hw: JV_HW };
// o papel na frente da câmera: sai do livro, fica, vira (citação), vira de novo (foto) e cresce até ser o quadro
const CENTRO: Ret = { x: 960, y: 452, u: 0.8, rot: 0, sk: 0 };         // 560 × 768 px, acima da faixa da legenda
const CHEIO: Ret = { x: 960, y: 540, u: 1400 / 1024, rot: 0, sk: 0 };  // a foto 1536 × 1024 em 2100 × 1400: igual ao plano seguinte em z = 0
const T_SAI: [number, number] = [602.65, 603.2], T_VIRA1: [number, number] = [608.15, 608.65], T_VIRA2: [number, number] = [615.9, 616.12];
const livroRet = (t: number): Ret => { const p = pt(WE, WE_P[0], 0.52, 0.45, WE_HW, WE_P[1]), c = proj(CAM_W, t, p, WE_D);
  return { x: c[0], y: c[1], u: (esc(CAM_W, t, WE_D) * 0.38 * WE_HW * asp(WE)) / GU_W, rot: -8, sk: 0 }; };
const PapelArquivo: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(); if (NOW < T_SAI[0] - 0.001 || NOW > T_CEM + 0.02) return null;
  let r: Ret, node: React.ReactNode, fx = 1, pw = GU_W, ph = GU_H;
  if (NOW < T_SAI[1]) { const p = io(lin(NOW, T_SAI[0], T_SAI[1])); r = mix(livroRet(NOW), CENTRO, p, 60); node = <Guia />; }
  else if (NOW < T_VIRA2[1]) {
    const pulso = NOW > T_SOBRINO ? 0.05 * Math.exp(-(NOW - T_SOBRINO) * 7) * (1 + Math.sin((NOW - T_SOBRINO) * 30)) : 0;
    r = { ...CENTRO, u: CENTRO.u * (1 + pulso), rot: NOW > T_SOBRINO && NOW < T_SOBRINO + 0.4 ? 0.8 * Math.sin((NOW - T_SOBRINO) * 40) * (1 - (NOW - T_SOBRINO) / 0.4) : 0 };
    const v1 = clamp((NOW - T_VIRA1[0]) / (T_VIRA1[1] - T_VIRA1[0])), v2 = clamp((NOW - T_VIRA2[0]) / (T_VIRA2[1] - T_VIRA2[0]));
    if (NOW < T_VIRA2[0]) { fx = Math.max(0.04, Math.abs(Math.cos(Math.PI * v1))); node = v1 < 0.5 ? <Guia /> : <CitaJorge />; }
    else { fx = Math.max(0.04, Math.cos((Math.PI / 2) * v2)); node = <CitaJorge />; }
  } else {
    // a foto abre do fio (fx 0 → 1) e cresce do tamanho do cartão até o quadro inteiro
    const p = io(lin(NOW, T_VIRA2[1], T_CEM)); pw = 1536; ph = 1024; fx = Math.max(0.04, Math.sin((Math.PI / 2) * clamp(p / 0.35)));
    const de: Ret = { ...CENTRO, u: (CENTRO.u * GU_H * 0.62) / 1024 };
    r = mix(de, CHEIO, p);
    node = <Retrato bg="cen-cementerio-normandia" figs={[JV_FIG]} w={1536} h={1024} moldura="foto" sepia={[616.15, 616.5]} />;
  }
  return <div style={{ width: w, height: h, position: "relative" }}><Pos r={r} pw={pw} ph={ph} fx={fx}>{node}</Pos></div>;
};
const papelArquivo: Layer = hud(CAM_W, 4.6, (w, h) => <PapelArquivo w={w} h={h} />, { from: T_SAI[0] - 0.01 });
// o verso do papel de presente que cobre o quadro na passagem da papelaria, saindo para a esquerda
const VooSai: React.FC<{ w: number; h: number; t0: number; t1: number; de: Ret; para: Ret; pw: number; ph: number; node: React.ReactNode }> = ({ w, h, t0, t1, de, para, pw, ph, node }) => {
  const NOW = useNow(); if (NOW < t0 - 0.001 || NOW > t1 + 0.001) return null;
  const p = 1 - Math.pow(1 - clamp((NOW - t0) / (t1 - t0)), 2.2);
  return <div style={{ width: w, height: h, position: "relative" }}><Pos r={mix(de, para, p, -40)} pw={pw} ph={ph}>{node}</Pos></div>;
};
const saiFlorido: Layer = hud(CAM_W, 4.4, (w, h) => <VooSai w={w} h={h} t0={T_ARQ} t1={598.62} de={COBRE_P} para={{ x: -900, y: 120, u: 6.0, rot: -14, sk: 0 }}
  pw={FL_UW} ph={FL_UH} node={<Florido w={FL_UW} h={FL_UH} verso />} />, { to: 598.64 });
const etqWest = (): Layer => { const f = proj(CAM_W, 600.9, [WE_FACE[0] + 0.12 * WE_HW * asp(WE), WE_FACE[1] + 0.2 * WE_HW], WE_D), hpx = 58, wpx = hpx * (10 * 0.33 + 1);
  const s: V2 = [f[0] + 330, f[1] - 40], dot: V2 = [s[0] - wpx / 2 + 0.3 * hpx, s[1]];
  return etiqueta("NIGEL WEST", CAM_W, 600.9, s, WE_D - 0.2, hpx, 600.75, [f[0] - dot[0], f[1] - dot[1]], { to: 602.6 }); };
const sArquivo: Shot = { a: T_ARQ, b: T_CEM, fade: 0, atmos: { poeira: 18, seed: 47 },
  focus: (t) => (t < 602.7 ? WE_D : 5.5),
  layers: [FONTES, ...BGP("prof/cen-archivo-mesa", DS_ARQ), west,
    Ttela("1984", CAM_W, 599.6, [330, 150], 33.0, 78, 598.3, { ...SIGN, fontFamily: "Baloo" }, 0.35, 602.6),
    etqWest(), papelArquivo, saiFlorido],
  cam: CAM_W };

// ---------------------------------------------------------------------------------------------------------------------
// D · Normandia, 1984 (616,55 → 627,10): o Juan velho de costas, chapéu na mão, andando pelo corredor entre as cruzes; a
// câmera chega devagar e depois abre para as fileiras; o cartão da frase dele (nada se mexe enquanto se escreve); o
// cartão voa até a lente.
// ---------------------------------------------------------------------------------------------------------------------
const T_PARA = 623.3;
// andando para longe: os pés sobem no corredor e ele diminui (perspectiva), até parar
const jvMv = (t: number) => { const u = lin(t, T_CEM, T_PARA), k = 1 - 0.16 * u, dyPint = -30 * u;
  return { dy: dyPint * PX, s: k, rot: t > T_CEM && t < T_PARA ? 1.2 * Math.sin((t - T_CEM) * 7) : 0 }; };
const juanViejo: Layer = { ...Pg(JV, JV_P[0], JV_P[1], JV_D, JV_HW, { life: 0, shadow: false }), mv: (t) => { const m = jvMv(t); return { ...m, dy: m.dy + passo(t, T_CEM, T_PARA) * 0.3 }; } };
const jvFace = (t: number): V2 => { const m = jvMv(t), f = face(JV, JV_P[0], JV_HW * m.s, JV_P[1]); return [f[0], f[1] + (m.dy * JV_D) / F]; };
const JV_Z = 6.2, JV_T = alvo(jvFace(619.3), JV_D, JV_Z, [960, 430]);
const CEM_W: V2 = [0, -95];
const CAM_C: Key[] = [
  K(T_CEM, [0, 0], 0, 0),
  ...segura(618.7, 619.45, JV_T, JV_Z, 0, "io"),          // «camina por las playas de Normandía»
  ...segura(620.75, T_CHO + 0.1, CEM_W, 0.45, 0, "io"),   // «ve los cementerios»; a frase dele
];
const CITA_P: Pal[] = [["«las", 623.5], ["enormes", 623.87], ["ristras", 624.38], ["de", 624.83], ["cruces", 624.96], ["de", 625.39], ["los", 625.51], ["que", 625.68],
  ["allí", 625.77], ["cayeron»", 626.03]];
const CP_W = 1180, CP_H = 250;
const CitaPujol: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: CP_W, height: CP_H, transform: `scale(${w / CP_W})`, transformOrigin: "0 0", background: "linear-gradient(172deg, #fbf7ec, #ece3cb)",
      boxShadow: "0 10px 24px rgba(0,0,0,.45)" }}>
      <div style={{ position: "absolute", left: 50, top: 34, width: 1080, fontFamily: SERIF, fontStyle: "italic", fontSize: 54, lineHeight: "68px", color: TINTA }}><Palavras ps={CITA_P} /></div>
      <div style={{ position: "absolute", left: 50, top: 180, fontFamily: MAQ, fontWeight: 700, fontSize: 28, color: "#4a3d30", letterSpacing: 1 }}>— JUAN PUJOL · CITA · El País, 1984</div>
    </div>
  </div>
);
const CP_S: V2 = [960, 215];
const T_CP = 621.0;
// o cartão na tela (preso à câmera, que está travada) e, no fim, voando até a lente; o outro lado começa com o verso
const VERSO_W = 1200, VERSO_H = 800;
const COBRE_C: Ret = { x: 960, y: 540, u: 2.05, rot: -4, sk: 0 };       // 2460 × 1640 px
const VersoLiso: React.FC = () => <div style={{ width: VERSO_W, height: VERSO_H, background: "linear-gradient(170deg, #f6efdc, #e6dbbf)" }} />;
const CartaoCem: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(); if (NOW < T_CP) return null;
  const ent = outC(lin(NOW, T_CP, T_CP + 0.35));
  const base: Ret = { x: CP_S[0], y: CP_S[1] - 160 * (1 - ent), u: 1, rot: 0, sk: 0 };
  if (NOW < 626.76) return <div style={{ width: w, height: h, position: "relative", opacity: ent }}><Pos r={base} pw={CP_W} ph={CP_H}><CitaPujol w={CP_W} h={CP_H} /></Pos></div>;
  const p = Math.pow(lin(NOW, 626.76, T_CHO), 1.7);
  if (p < 0.3) { const fx = Math.max(0.04, Math.cos((Math.PI / 2) * (p / 0.3))); return <div style={{ width: w, height: h, position: "relative" }}>
    <Pos r={mix(base, { ...base, u: 1.4, rot: -6 }, p / 0.3)} pw={CP_W} ph={CP_H} fx={fx}><CitaPujol w={CP_W} h={CP_H} /></Pos></div>; }
  const q = (p - 0.3) / 0.7, fx = Math.max(0.04, Math.sin((Math.PI / 2) * clamp(q / 0.4)));
  return <div style={{ width: w, height: h, position: "relative" }}><Pos r={mix({ ...base, u: 0.55, rot: -6 }, COBRE_C, q, 50)} pw={VERSO_W} ph={VERSO_H} fx={fx}><VersoLiso /></Pos></div>;
};
const cartaoCem: Layer = hud(CAM_C, 4.0, (w, h) => <CartaoCem w={w} h={h} />, { from: T_CP });
// placa presa à tela: a câmera chega perto do Juan e uma placa no mundo sairia do quadro
const Placa: React.FC<{ w: number; h: number; txt: string; s: V2; px: number; from: number; to: number }> = ({ w, h, txt, s, px, from, to }) => {
  const NOW = useNow(), o = clamp((NOW - from) / 0.3) * (1 - clamp((NOW - to + 0.3) / 0.3));
  return <div style={{ width: w, height: h, position: "relative", opacity: o }}><Pos r={{ x: s[0], y: s[1], u: 1, rot: 0, sk: 0 }} pw={0} ph={0}>
    <div style={{ position: "absolute", left: 0, top: 0, transform: "translate(-50%, -50%)", whiteSpace: "nowrap", ...SIGN, fontFamily: "Baloo", fontSize: px }}>{txt}</div></Pos></div>;
};
const sCementerio: Shot = { a: T_CEM, b: T_CHO, fade: 0, atmos: { poeira: 0, seed: 49 }, focus: (t) => (t < 620.2 ? JV_D : 20),
  layers: [FONTES, ...BGP("prof/cen-cementerio-normandia", DS_CEM).flatMap((L) => longe(L, CAM_C, T_CEM, T_CHO)), juanViejo,
    hud(CAM_C, 7.0, (w, h) => <Placa w={w} h={h} txt="NORMANDÍA · 1984" s={[430, 150]} px={52} from={616.9} to={619.4} />, { from: 616.9, to: 619.4 }),
    (() => { const f = proj(CAM_C, 618.4, jvFace(618.4), JV_D), hpx = 50, wpx = hpx * (10 * 0.33 + 1), s: V2 = [f[0] + 300, f[1] - 70], dot: V2 = [s[0] - wpx / 2 + 0.3 * hpx, s[1]];
      return etiqueta("JUAN PUJOL", CAM_C, 618.4, s, JV_D - 0.2, hpx, 617.3, [f[0] + 18 - dot[0], f[1] + 10 - dot[1]], { to: 619.5 }); })(),
    cartaoCem],
  cam: CAM_C };

// ---------------------------------------------------------------------------------------------------------------------
// E · Choroní (627,10 → 641,57): o mapa de novo, na costa da Venezuela; Caracas 1988; Choroní e três fotos reais; a lápide
// recomposta se ergue e o texto dela se escreve com a voz (nada se mexe); «Nada de Garbo»: a etiqueta GARBO cai ao lado
// da pedra; mergulho na inscrição, que é a mesa do arquivo (o capítulo 10 abre nela).
// ---------------------------------------------------------------------------------------------------------------------
const CHO_T0: V2 = [-1250, 175], CHO_Z0 = 10.4;
const CHO_T1: V2 = [-1210, 110], CHO_Z1 = 8.9;
// a lápide em pé sobre o mapa, em Choroní
const LA_D = 19.8, LA_HW = 600, LA_W = LA_HW * asp("lapida"), LA_P: V2 = [CH[0] - 10, CH[1] + 120];
const LA_C: V2 = [LA_P[0], LA_P[1] - LA_HW / 2];
const LA_T = alvo(LA_C, LA_D, 12.0, [960, 500]);
const T_SOBE: [number, number] = [633.45, 633.95];
const lapida: Layer = { ...O("lapida", LA_C[0], LA_C[1], LA_D, LA_HW), from: T_SOBE[0], mv: (t) => ({ dy: (700 * Math.pow(1 - outC(lin(t, T_SOBE[0], T_SOBE[1])), 1) * 10) / LA_D }) };
const INSC: Pal[][] = [[["JUAN", 634.88], ["PUJOL", 635.19], ["GARCÍA", 635.54]], [["Recuerdo", 636.57], ["de", 637.01], ["su", 637.12], ["esposa,", 637.25]], [["hijos", 638.09], ["y", 638.55], ["nietos", 638.64]]];
const T_PORTAL: [number, number] = [640.45, 640.95];
const Inscricao: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const NOW = useNow(), o = 1 - lin(NOW, T_PORTAL[0], T_PORTAL[1]);
  const st: React.CSSProperties = { color: "#4a4640", textShadow: "0 1.5px 0 rgba(255,255,255,.55), 0 -1px 0 rgba(0,0,0,.35)", fontFamily: SERIF, textAlign: "center", width: "100%", whiteSpace: "nowrap" };
  return <div style={{ width: w, height: h, position: "relative", opacity: o }}>
    <div style={{ position: "absolute", left: 0, top: h * 0.04, ...st, fontWeight: 700, fontSize: h * 0.14, letterSpacing: h * 0.004 }}><Palavras ps={INSC[0]} /></div>
    <div style={{ position: "absolute", left: 0, top: h * 0.4, ...st, fontStyle: "italic", fontSize: h * 0.125 }}><Palavras ps={INSC[1]} /></div>
    <div style={{ position: "absolute", left: 0, top: h * 0.64, ...st, fontStyle: "italic", fontSize: h * 0.125 }}><Palavras ps={INSC[2]} /></div>
  </div>;
};
const INS_C: V2 = [LA_C[0], LA_P[1] - LA_HW * 0.46], INS_W = LA_W * 0.82, INS_H = LA_HW * 0.3;
const inscricao: Layer = H((w, h) => <Inscricao w={w} h={h} />, INS_C[0], INS_C[1], LA_D - 0.02, INS_W, INS_H, { from: 634.8 });
// o portal do capítulo 10 (a mesa do arquivo) posto na inscrição: aparece por dentro do texto, e a câmera mergulha nele
const PT_D = LA_D - 0.03, PT_HW = INS_W * 0.78 / 1.5, PT_HP = (PT_HW * F) / PT_D, PT_C: V2 = [INS_C[0], INS_C[1] + INS_H * 0.04];
const portalArq: Layer = { ...portalL((w, h) => <Retrato bg="cen-archivo-mesa" figs={[]} w={w} h={h} moldura="foto" />, PT_C[0], PT_C[1], PT_D, PT_HP),
  from: T_PORTAL[0], mv: (t) => ({ o: lin(t, T_PORTAL[0], T_PORTAL[1]) }) };
// as três fotos reais, presas no mapa, cada uma na sua palavra
const FotoReal: React.FC<{ w: number; h: number; src: string; leg: string; from: number }> = ({ w, h, src, leg, from }) => {
  const NOW = useNow(), k = pop(NOW, from, 0.3), s = w / 420;
  return <div style={{ width: w, height: h, transform: `scale(${k})` }}>
    <div style={{ width: 420, height: 370, transform: `scale(${s})`, transformOrigin: "0 0", background: "#f3eee2", padding: "12px 12px 0", boxSizing: "border-box", boxShadow: "0 12px 26px rgba(0,0,0,.5)", position: "relative" }}>
      <Img src={staticFile(DIR + "arquivo/" + src + ".jpg")} maxRetries={10} style={{ width: 396, height: 297, objectFit: "cover", display: "block", filter: "contrast(1.05) sepia(.1)" }} />
      <div style={{ fontFamily: "'Courier New', Courier, monospace", fontWeight: 700, fontSize: 24, color: "#2a2018", marginTop: 8, letterSpacing: 1 }}>{leg}</div>
      <div style={{ position: "absolute", left: 186, top: -12, width: 48, height: 22, background: "rgba(236,222,180,.85)", boxShadow: "0 1px 3px rgba(0,0,0,.25)", transform: "rotate(-4deg)" }} />
    </div>
  </div>;
};
const FOTOS_CAM = [K(0, CHO_T1, CHO_Z1)];
const foto = (src: string, s: V2, from: number, rot: number): Layer => Htela((w, h) => <FotoReal w={w} h={h} src={src} leg="FOTO REAL · Choroní" from={from} />, FOTOS_CAM, 0, s, PD - 0.05, 400, 352,
  { from, to: 633.62, mv: (t) => ({ rot, o: 1 - lin(t, 633.3, 633.6) }) });   // saem antes de a lápide subir: ela fica sozinha
const fotos: Layer[] = [foto("choroni-iglesia", [360, 300], 630.35, -3), foto("choroni-calle", [960, 262], 631.95, 2), foto("choroni-mar", [1560, 300], 632.65, -2)];
// a etiqueta GARBO (a mesma orelha da pasta do começo) cai ao lado da pedra
const T_NADA = 639.81;
const Orelha: React.FC<{ w: number; h: number }> = ({ w, h }) => <div style={{ width: w, height: h, background: "linear-gradient(#e2c58e, #d4b373)", borderRadius: `${h * 0.19}px ${h * 0.19}px ${h * 0.05}px ${h * 0.05}px`,
  boxShadow: "0 3px 6px rgba(0,0,0,.35)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MAQ, fontWeight: 700, fontSize: h * 0.6, letterSpacing: h * 0.08, color: "#3a2410" }}>GARBO</div>;
const OR_W = 190, OR_H = 56, OR_P: V2 = [LA_P[0] + LA_W / 2 + 120, LA_P[1] - 70];
const orelha: Layer = H((w, h) => <Orelha w={w} h={h} />, OR_P[0], OR_P[1], LA_D - 0.04, OR_W, OR_H,
  { from: T_NADA - 0.36, mv: (t) => { const u = lin(t, T_NADA - 0.36, T_NADA + 0.04), e = u * u; // começa a cair na pausa e pousa no «Nada»
    return { dy: (-700 * (1 - e) * 10) / LA_D, dx: (Math.sin(u * 8) * 60 * (1 - u) * 10) / LA_D, rot: -12 + 40 * Math.sin(u * 7) * (1 - u) }; } });
const CAM_E: Key[] = [
  K(T_CHO, CHO_T0, CHO_Z0, 0),
  K(629.85, [CHO_T0[0] - 15, CHO_T0[1] + 8], CHO_Z0 + 0.5, 0, "io"),   // «murió en Caracas, en 1988»
  ...segura(630.45, 633.4, CHO_T1, CHO_Z1, 0, "io"),                  // Choroní, três fotos
  ...segura(634.35, T_NADA + 0.05, LA_T, 12.0, 0, "io"),              // a lápide; o texto se escreve
  ...leve(T_NADA, LA_T, 12.0, LA_D),                                   // «Nada de Garbo»
];
const Z_L2 = LA_D - (LA_D - 12.0) / 1.045;
CAM_E.push(K(T_PORTAL[0] + 0.05, LA_T, Z_L2, 0, "l"), ...mergulho(T_PORTAL[0] + 0.05, Z, LA_T, Z_L2, PT_C, PT_D, PT_HP).slice(1));
const sChoroni: Shot = { a: T_CHO, b: Z, fade: 0, atmos: { poeira: 10, seed: 53 }, focus: PD,
  layers: [FONTES, ...mapa(MA),
    H((w, h) => <Pino w={w} h={h} from={627.46} />, CA[0], CA[1], PD - 0.03, 28, 28, { from: 627.46 }),
    T("CARACAS · 1988", CA[0] + 300, CA[1] - 50, PD - 0.05, 44, 627.5, MAPTXT, 0.6, 630.85),   // sai antes de CHORONÍ (os pinos são vizinhos)
    H((w, h) => <Pino w={w} h={h} from={630.94} />, CH[0], CH[1], PD - 0.03, 28, 28, { from: 630.94 }),
    T("CHORONÍ", CH[0] - 230, CH[1] - 50, PD - 0.05, 44, 630.94, MAPTXT, 0.45, 633.45),
    ...fotos, lapida, inscricao, portalArq, orelha,
    Ttela("RECONSTRUCCIÓN de la lápida", CAM_E, 635.0, [470, 250], LA_D - 0.05, 34, 633.95, { fontFamily: MAQ, fontWeight: 700, color: "#3a2a1a", background: "rgba(246,239,222,.92)", padding: "4px 14px", boxShadow: "0 3px 6px rgba(0,0,0,.3)" }, 0, T_PORTAL[0]),
    hud(CAM_E, 11.2, (w, h) => <VooSai w={w} h={h} t0={T_CHO} t1={627.48} de={COBRE_C} para={{ x: -1100, y: 300, u: 1.6, rot: -16, sk: 0 }} pw={VERSO_W} ph={VERSO_H} node={<VersoLiso />} />, { to: 627.5 })],
  cam: CAM_E };

void nitido; void Wp; void F;
export const CARDS: Card[] = [{ src: "maracaibo", a: 590.75, b: 593.85, w: 420, titulo: "FOTO REAL", sub: "Lago de Maracaibo, Venezuela", rot: 3 }];
export const SHOTS: Shot[] = [sMapa, sPapeleria, sArquivo, sCementerio, sChoroni];
