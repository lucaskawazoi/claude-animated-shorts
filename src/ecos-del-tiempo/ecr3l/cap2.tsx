// ECR3 «Garbo» · o LONGO REALISTA · capítulo 2 («primero, hazte nazi»), 113,9–168,4 s, no tempo do filme.
// Pedido: H/MONTADOR-longo02.md § Capítulo 2; entrega: H/MONTAGEM-cap2.md (H = videos/ecos-camadas/ecr3-garbo da worktree ecr3-garbo-longo).
// Só fotos (6 novas c2-* + o mapa b07b e o escritório a03 da abertura, reaproveitados), com vida por código e empurrão lento; nenhum clipe.
// Receita do abertura.tsx (Plano/F/PlanoView, motor da foto do ../ecl1/cap45); as peças privadas de lá que este capítulo usa (carimbo,
// letreiro, papel com janela, SVG do mapa) estão COPIADAS aqui para não mexer no arquivo que três montadores editam ao mesmo tempo.
// Desenha só em INICIO_CAP2 ≤ t < FIM_CAP2, com fundo opaco; fora disso devolve null (a abertura segura o último plano embaixo).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FPS } from "../../ponzi/motor";
import { Stamp, lin } from "../camadas";
import { clamp, outC } from "../kit";
import { FELL } from "../ecl1/filme";
import { COURIER, Foto, PXF, PlanoView, fumo, kp, luz, nevoa, poeira, proj, sst } from "../ecl1/cap45";
import type { FotoP, Fx, Plano } from "../ecl1/cap45";
import { Papel } from "../ecl1/cap7";

export const INICIO_CAP2 = 113.9;
export const FIM_CAP2 = 168.4;

const W = 1920, H = 1080, Q = 10;
const IMG = (n: string) => `../../ecr3l/${n}`; // a Foto resolve edt/ecl1/cap45/<nome>.jpg → edt/ecr3l/<n>.jpg

// ---------- peças copiadas do abertura.tsx (mesmo desenho) ----------
const fogoLento = (k: number) => (t: number) => 1 + k * Math.sin(t * 2.3) + 0.5 * k * Math.sin(t * 5.7 + 1);
const luzAnda = (x0: number, y0: number, x1: number, y1: number, t0: number, t1: number, r: number, cor: string, o: number, a: number): Fx => ({ d: Q - 0.02, r: (t, c) => {
  const u = sst((t - t0) / (t1 - t0));
  return luz(x0 + (x1 - x0) * u, y0 + (y1 - y0) * u, Q - 0.02, r, cor, o, a, 4).r(t, c);
} });
// carimbo preso a um ponto da foto (anda com a câmera); w em px da foto
const selo = (px: number, py: number, w: number, txt: string, from: number, rot = -8): Fx => ({ d: Q - 0.03, r: (t, c) => {
  if (t < from) return null;
  const p = proj(c, px, py, Q - 0.03), ww = w * PXF * p.k, hh = ww * 0.34;
  return <div style={{ position: "absolute", left: p.x - ww / 2, top: p.y - hh / 2 }}><Stamp txt={txt} from={from} rot={rot} w={ww} h={hh} /></div>;
} });
const svgFx = (draw: (t: number, P: (x: number, y: number) => [number, number]) => React.ReactNode): Fx => ({ d: Q - 0.02, r: (t, c) => {
  const P = (x: number, y: number): [number, number] => { const p = proj(c, x, y, Q - 0.02); return [p.x, p.y]; };
  return <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{draw(t, P)}</svg>;
} });
const PapelJ = (t: number, a: number, b: number, txt: string, x = W / 2) => (t >= a && t < b ? <Papel t={t} from={a} txt={txt} x={x} /> : null);
// letreiro de lugar/época: o carimbo do canto da abertura, com o canto escolhido (o de cima à direita cairia num rosto em c2-02)
const LETREIROS: { txt: string; de: number; ate: number; canto: "dc" | "ec" | "cb" }[] = [
  { txt: "MADRID · 1941", de: 120.25, ate: 123.1, canto: "ec" },
  { txt: "LISBOA · 1941", de: 139.7, ate: 142.6, canto: "dc" },
  { txt: "GLASGOW · ESCOCIA", de: 150.55, ate: 152.0, canto: "ec" },
];
const Letreiro: React.FC<{ t: number }> = ({ t }) => {
  const c = LETREIROS.find((x) => t >= x.de && t < x.ate + 0.4);
  if (!c) return null;
  const fs = 48, p = outC((t - c.de) / 0.12), w = c.txt.length * fs * 0.56 + fs * 1.2, o = p * (1 - lin(t, c.ate, c.ate + 0.4));
  const pos: React.CSSProperties = c.canto === "dc" ? { right: 56, top: 46 } : c.canto === "ec" ? { left: 56, top: 46 } : { left: (W - w) / 2 - fs * 0.35, bottom: 60 };
  return (
    <div style={{ position: "absolute", ...pos, opacity: o }}>
      <div style={{ background: "#efe5cf", padding: `${fs * 0.25}px ${fs * 0.35}px`, transform: `rotate(-2deg) scale(${0.9 + 0.1 * p})`,
        boxShadow: "0 8px 20px rgba(0,0,0,.55)", isolation: "isolate" }}>
        <Stamp txt={c.txt} from={c.de} rot={0} w={w} h={fs / 0.55} />
      </div>
    </div>
  );
};

// ---------- peças novas ----------
// rótulo de papel preso a um objeto da foto (px, py): nasce na palavra, some em `ate`; fica dentro do quadro
const rotulo = (px: number, py: number, txt: string, de: number, ate: number, alto = 150): Fx => ({ d: Q - 0.03, r: (t, c) => {
  if (t < de || t >= ate) return null;
  const e = outC((t - de) / 0.22), s = 1 - lin(t, ate - 0.18, ate), p = proj(c, px, py, Q - 0.03), fs = 44;
  const w = txt.length * fs * 0.6 + 40, cx = Math.min(Math.max(p.x, w / 2 + 40), W - w / 2 - 40), top = p.y - alto * PXF * p.k - 40;
  return (
    <React.Fragment>
      <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, opacity: e * s }}>
        <line x1={p.x} y1={p.y - 18} x2={cx} y2={top + 64} stroke="#f3eee2" strokeWidth={3} strokeDasharray="6 6" />
        <circle cx={p.x} cy={p.y - 12} r={7} fill="#f3eee2" stroke="#2a2018" strokeWidth={2} />
      </svg>
      <div style={{ position: "absolute", left: cx - w / 2, top, width: w, textAlign: "center", opacity: e * s, background: "#f3eee2", padding: "8px 0 6px",
        boxShadow: "0 10px 24px rgba(0,0,0,.6)", fontFamily: COURIER, fontWeight: 700, fontSize: fs, color: "#2a2018", whiteSpace: "nowrap",
        transform: `translateY(${(1 - e) * -26}px) rotate(-2deg) scale(${(1.15 - 0.15 * e).toFixed(3)})` }}>{txt}</div>
    </React.Fragment>
  );
} });

// o mapa (b07b): Madrid e Lisboa conferidos na abertura; Londres estimado no sudeste da Inglaterra do mapa
const MAD: [number, number] = [560, 778], LIS: [number, number] = [357, 843], LON: [number, number] = [772, 326];
const NOME: React.CSSProperties = { fontFamily: COURIER, fontWeight: 700, fontSize: 44, paintOrder: "stroke" };
const ponto = (x: number, y: number, e: number, k: string) => (
  <g key={k} opacity={e}><circle cx={x} cy={y} r={20 * e} fill="rgba(200,40,30,.25)" /><circle cx={x} cy={y} r={10} fill="#b3261e" stroke="#f6ecd4" strokeWidth={3} /></g>
);
const seta = (a: [number, number], b: [number, number], u: number, cor: string, trac: boolean, k: string, o = 1) => {
  if (u <= 0 || o <= 0) return null;
  const x = a[0] + (b[0] - a[0]) * u, y = a[1] + (b[1] - a[1]) * u, ang = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
  return (
    <g key={k} opacity={o}>
      <line x1={a[0]} y1={a[1]} x2={x} y2={y} stroke="#f6ecd4" strokeWidth={13} strokeLinecap="round" strokeDasharray={trac ? "22 14" : undefined} opacity={0.75} />
      <line x1={a[0]} y1={a[1]} x2={x} y2={y} stroke={cor} strokeWidth={7} strokeLinecap="round" strokeDasharray={trac ? "22 14" : undefined} />
      <polygon points="0,-17 30,0 0,17" transform={`translate(${x} ${y}) rotate(${ang})`} fill={cor} stroke="#f6ecd4" strokeWidth={3} />
    </g>
  );
};
const mapaFx = svgFx((t, P) => {
  const mad = P(MAD[0], MAD[1]), lis = P(LIS[0], LIS[1]), lon = P(LON[0], LON[1]);
  const fora = 1 - sst((t - 134.05) / 0.45);                                         // «no va a Londres»: a rota para Londres se apaga
  const uL = sst((t - 133.45) / 0.55), eLon = outC((t - 133.9) / 0.2) * fora;
  const uR = sst((t - 134.85) / 0.5), eLis = outC((t - 135.34) / 0.25), ePt = outC((t - 135.84) / 0.3);
  const eB = outC((t - 138.16) / 0.22), bal = P(LIS[0] + 10, LIS[1] - 150);
  const out: React.ReactNode[] = [
    ponto(mad[0], mad[1], 1, "mad"),
    <text key="madt" x={mad[0] + 22} y={mad[1] + 58} style={NOME} fill="#2a1d12" stroke="#f6ecd4" strokeWidth={8}>MADRID</text>,
    seta(mad, lon, uL, "#b3261e", true, "rl", fora),
    t >= 133.9 ? ponto(lon[0], lon[1], eLon, "lon") : null,
    t >= 133.9 ? <text key="lont" x={lon[0] + 26} y={lon[1] + 14} opacity={eLon} style={NOME} fill="#2a1d12" stroke="#f6ecd4" strokeWidth={8}>LONDRES</text> : null,
    seta(mad, [lis[0] + (mad[0] - lis[0]) * 0.06, lis[1] + (mad[1] - lis[1]) * 0.06], uR, "#b3261e", false, "rr"),
    t >= 135.34 ? ponto(lis[0], lis[1], eLis, "lis") : null,
    t >= 135.34 ? <text key="list" x={lis[0] - 26} y={lis[1] + 56} textAnchor="end" opacity={eLis} style={NOME} fill="#f6ecd4" stroke="#1a140e" strokeWidth={8}>LISBOA</text> : null,
    t >= 135.84 ? <text key="pt" x={P(412, 735)[0]} y={P(412, 735)[1]} textAnchor="middle" opacity={ePt * (1 - eB)} style={{ ...NOME, fontSize: 40 }} fill="#f6ecd4" stroke="#1a140e" strokeWidth={8}>PORTUGAL</text> : null,
  ];
  if (t >= 138.16) { // o balão «LONDRES» falso em cima de Lisboa
    const sw = Math.sin((t - 138.16) * 3.1) * 2.5;
    out.push(
      <g key="bal" opacity={clamp(eB * 3)} transform={`translate(${bal[0]} ${bal[1]}) rotate(${(-5 + sw).toFixed(2)}) scale(${(0.6 + 0.4 * eB).toFixed(3)})`}>
        <polygon points="-26,52 26,52 4,112" fill="#f6ecd4" stroke="#c81e1e" strokeWidth={6} strokeLinejoin="round" />
        <rect x={-190} y={-54} width={380} height={110} rx={18} fill="#f6ecd4" stroke="#c81e1e" strokeWidth={7} />
        <rect x={-24} y={46} width={46} height={12} fill="#f6ecd4" />
        <text x={0} y={22} textAnchor="middle" style={{ fontFamily: "Baloo", fontSize: 66, letterSpacing: 2 }} fill="#c81e1e">«LONDRES»</text>
      </g>,
    );
  }
  return <>{out}</>;
});

// o informe de Glasgow: o papel datilografado entra sobre as costas dos casacos (sem rosto embaixo); em «whisky» o VINO é riscado
const Datilo: React.FC<{ t: number; a: number; b: number; txt: string }> = ({ t, a, b, txt }) => {
  const n = Math.round(txt.length * lin(t, a, b));
  return <span style={{ whiteSpace: "pre" }}>{txt.slice(0, n)}<span style={{ opacity: 0 }}>{txt.slice(n)}</span></span>;
};
const Informe: React.FC<{ t: number }> = ({ t }) => {
  if (t < 152.2) return null;
  const e = outC((t - 152.2) / 0.3), vino = outC((t - 154.87) / 0.12), risco = sst((t - 157.54) / 0.22), wh = outC((t - 157.66) / 0.2);
  const L: React.CSSProperties = { fontFamily: COURIER, fontWeight: 700, fontSize: 46, lineHeight: 1.3, color: "#241a12", whiteSpace: "nowrap" };
  return (
    <div style={{ position: "absolute", left: 1080, top: 600, width: 780, opacity: e, transform: `translateY(${(1 - e) * 50}px) rotate(1.2deg)`,
      background: "repeating-linear-gradient(180deg, rgba(0,0,0,0) 0 59px, rgba(70,100,150,.18) 59px 61px), linear-gradient(160deg, #efe6cf, #ddd0b2)",
      boxShadow: "0 22px 50px rgba(0,0,0,.7)", border: "2px solid rgba(90,70,45,.5)", padding: "22px 36px 96px" }}>
      <div style={{ fontFamily: COURIER, fontWeight: 700, fontSize: 30, letterSpacing: 3, color: "#6a4a32" }}>INFORME · GLASGOW</div>
      <div style={{ ...L, marginTop: 14 }}><Datilo t={t} a={152.34} b={153.9} txt="…harían cualquier cosa" /></div>
      <div style={{ ...L }}><Datilo t={t} a={154.0} b={154.72} txt="por un litro de " />
        <span style={{ position: "relative", display: "inline-block", opacity: vino, color: "#7a1a12" }}>VINO
          <span style={{ position: "absolute", left: -8, top: "50%", height: 8, width: `${(risco * 115).toFixed(1)}%`, background: "#d8382c", transform: "rotate(-4deg)" }} />
          {t >= 157.66 ? <span style={{ position: "absolute", left: -20, top: 50, fontFamily: FELL, fontStyle: "italic", fontWeight: 700, fontSize: 70, color: "#c81e1e",
            opacity: wh, transform: `rotate(-7deg) scale(${(1.25 - 0.25 * wh).toFixed(3)})`, transformOrigin: "0% 0%", whiteSpace: "nowrap" }}>whisky</span> : null}
        </span>
      </div>
    </div>
  );
};

// ---------- planos ----------
const P: Plano[] = [];
const F = (id: string, a: number, b: number, f: FotoP, extra: Partial<Plano> = {}) =>
  P.push({ id, a, b, fotoCam: f.cam, foto: f.nome, plano: Q, inteira: true, fundo: (t) => <Foto {...f} nome={IMG(f.nome)} plano={Q} inteira t={t} />, ...extra });

// 113,9–120,1 · «Entonces se le ocurre un truco. Si los ingleses no lo quieren, se hará espía de los alemanes. Así tendrá algo que
// ofrecer.»: Pujol no café, a ideia; empurrão para o rosto, fumaça do cigarro sobe, poeira na luz da janela, a lâmpada respira
F("3.1", 113.9, 120.1, { nome: "c2-01-idea", cam: [kp(113.9, 768, 480, 1.0, Q), kp(120.15, 680, 370, 1.32, Q, "l")], luzCena: fogoLento(0.02),
  fx: [fumo(538, 292, Q - 0.02, 280, 26, 0.6, 3, "232,230,226", 4.0), fumo(560, 250, Q - 0.03, 360, 60, 0.22, 11, "232,230,226", 7),
    poeira(900, 0, 1536, 760, Q - 0.03, 90, 201, "255,236,200", 0.9), luz(110, 380, Q - 0.02, 200, "rgba(255,200,120,.6)", 0.35, 0.12, 5),
    luzAnda(1250, 120, 1300, 600, 113.9, 120.1, 300, "rgba(255,236,200,.32)", 0.25, 0.12)] });
// 120,1–127,0 · «Se presenta ante los alemanes en Madrid como un funcionario español, admirador de Hitler. Dice que va a viajar a
// Londres por trabajo.»: Pujol de chapéu na mão diante do alemão (à paisana); a câmera desliza do alemão para Pujol.
// «MADRID · 1941» no canto de cima à ESQUERDA (à direita está o rosto dele); «ADMIRADOR DE HITLER» só como palavra no papel
F("3.2", 120.1, 127.0, { nome: "c2-02-presenta", cam: [kp(120.1, 760, 480, 1.0, Q), kp(127.05, 900, 430, 1.18, Q, "l")], luzCena: fogoLento(0.02),
  fx: [poeira(1150, 0, 1536, 760, Q - 0.03, 110, 211, "255,240,215", 0.9), luz(150, 520, Q - 0.02, 200, "rgba(255,200,120,.6)", 0.35, 0.12, 7),
    luzAnda(1300, 80, 1250, 700, 120.1, 127.0, 300, "rgba(255,240,215,.35)", 0.28, 0.12), fumo(330, 700, Q - 0.03, 300, 50, 0.18, 13, "230,226,220", 6)] },
  { tela: (t) => <>{PapelJ(t, 123.37, 124.45, "«ADMIRADOR DE HITLER»", 640)}{PapelJ(t, 125.6, 127.0, "VIAJE A LONDRES", 640)}</> });
// 127,0–133,4 · «Dudan un poco. Y le creen. Le dan tinta invisible, dinero y una orden: armar una red de espías en Inglaterra.»: as mãos
// sobre a mesa; um rótulo por vez, na palavra, preso ao objeto
F("3.3", 127.0, 133.4, { nome: "c2-03-tinta", cam: [kp(127.0, 740, 560, 1.12, Q), kp(133.45, 860, 590, 1.26, Q, "l")], luzCena: fogoLento(0.025),
  fx: [luz(1380, 180, Q - 0.02, 300, "rgba(255,205,130,.55)", 0.35, 0.14, 3), poeira(0, 0, 800, 560, Q - 0.03, 90, 221, "255,236,200", 0.85),
    luz(602, 640, Q - 0.02, 60, "rgba(255,250,235,.8)", 0.25, 0.2, 9),
    rotulo(602, 650, "TINTA INVISIBLE", 129.05, 129.93), rotulo(800, 640, "DINERO", 129.93, 130.77),
    rotulo(1120, 672, "ORDEN: UNA RED EN INGLATERRA", 130.77, 133.4)] });
// 133,4–139,6 · «Pero Pujol no va a Londres. Se queda en Lisboa, en Portugal. Y les hace creer a los alemanes que ya está en Inglaterra.»:
// o mapa da abertura; a rota tracejada Madrid→Londres se apaga em «no va», a seta real vai a LISBOA, e em «ya está» o balão «LONDRES» falso
F("3.4", 133.4, 139.6, { nome: "b07b-mapa", cam: [kp(133.4, 600, 586, 1.18, Q), kp(139.65, 500, 715, 1.42, Q, "l")],
  fx: [poeira(200, 200, 1300, 1000, Q - 0.03, 140, 231, "255,236,200", 0.85), luz(150, 150, Q - 0.02, 300, "rgba(255,200,120,.4)", 0.3, 0.1, 2),
    luzAnda(800, 400, 300, 820, 133.4, 139.6, 420, "rgba(255,236,190,.42)", 0.35, 0.12), mapaFx] });
// 139,6–147,2 · «Desde ahí les escribe informes "desde Inglaterra". Con una guía para turistas, un libro sobre la marina británica y unas
// revistas.»: o quarto alugado em Lisboa; ele escreve; a câmera desce para os livros; um rótulo por objeto, na palavra
F("3.5", 139.6, 147.2, { nome: "c2-04-lisboa", cam: [kp(139.6, 768, 470, 1.04, Q), kp(147.25, 900, 640, 1.16, Q, "l")], luzCena: fogoLento(0.02),
  fx: [poeira(1050, 0, 1536, 900, Q - 0.03, 120, 241, "255,240,210", 0.9), luz(205, 420, Q - 0.02, 230, "rgba(255,200,120,.6)", 0.35, 0.12, 4),
    luzAnda(1350, 100, 1250, 800, 139.6, 147.2, 330, "rgba(255,240,210,.38)", 0.3, 0.14),
    rotulo(494, 880, "GUÍA PARA TURISTAS", 143.26, 144.41, 120), rotulo(1024, 806, "LIBRO DE LA MARINA", 144.41, 146.04, 120),
    rotulo(1364, 880, "REVISTAS", 146.04, 147.2, 110)] });
// 147,2–150,46 · «Nunca ha pisado Inglaterra. Y se nota.»: corte para o rosto dele (mesma foto, perto), o sorriso irônico
F("3.6", 147.2, 150.46, { nome: "c2-04-lisboa", cam: [kp(147.2, 744, 336, 1.28, Q), kp(150.5, 734, 306, 1.48, Q, "l")], luzCena: fogoLento(0.035),
  fx: [poeira(1000, 0, 1536, 700, Q - 0.03, 90, 251, "255,240,210", 0.9), luzAnda(1250, 120, 1150, 500, 147.2, 150.46, 300, "rgba(255,240,210,.35)", 0.28, 0.12)] });
// 150,46–158,4 · «En un informe cuenta que en Glasgow hay hombres capaces de hacer cualquier cosa por un litro de vino. En Escocia. La
// tierra del whisky.»: o pub do cais em Glasgow; «GLASGOW · ESCOCIA» em cima à esquerda (embaixo bateria na legenda); o informe datilografado entra sobre os casacos; em «whisky»
// o VINO é riscado e vira «whisky»; a câmera sobe para a prateleira de uísque
F("3.7", 150.46, 158.4, { nome: "c2-05-glasgow", cam: [kp(150.46, 790, 545, 1.06, Q), kp(158.45, 920, 450, 1.22, Q, "l")], luzCena: fogoLento(0.025),
  fx: [poeira(0, 0, 700, 760, Q - 0.03, 130, 261, "255,240,215", 0.9), luz(586, 36, Q - 0.02, 160, "rgba(255,210,140,.7)", 0.4, 0.15, 3),
    luz(980, 250, Q - 0.02, 150, "rgba(255,200,120,.6)", 0.35, 0.15, 6), fumo(420, 520, Q - 0.03, 320, 70, 0.22, 17, "225,222,215", 7),
    fumo(1180, 470, Q - 0.03, 260, 50, 0.16, 19, "225,222,215", 6), nevoa(500, 300, Q - 0.04, 900, 260, 9, 0.16, 5, "220,214,200"),
    luzAnda(150, 80, 500, 600, 150.46, 158.4, 330, "rgba(255,240,215,.3)", 0.25, 0.12)] },
  { tela: (t) => <Informe t={t} /> });
// 158,4–165,1 · «¿Y los alemanes? Ni cuenta se dieron. De Glasgow sabían lo mismo que él: nada.»: o oficial alemão da abertura (a03), mais
// perto que lá; ele lê o informe e aprova: «APROBADO» em «dieron» (160,99), ao lado do papel, longe do rosto
F("3.8", 158.4, 165.1, { nome: "a03-oficina-madrid", cam: [kp(158.4, 856, 510, 1.24, Q), kp(165.15, 890, 530, 1.46, Q, "l")], luzCena: fogoLento(0.035),
  fx: [fumo(1168, 770, Q - 0.02, 300, 34, 0.55, 23, "226,222,216", 4.2), poeira(980, 40, 1536, 760, Q - 0.03, 150, 271, "255,236,200", 0.95),
    luz(1380, 300, Q - 0.04, 420, "rgba(255,230,180,.35)", 0.25, 0.12, 6), luzAnda(780, 640, 980, 700, 158.4, 165.1, 200, "rgba(255,226,170,.4)", 0.3, 0.1),
    selo(1160, 610, 290, "APROBADO", 160.99, -8)] });
// 165,1–168,4 · «Pero alguien más estaba leyendo esos informes.»: a sala de escuta britânica; empurrão lento; segue no capítulo 3
F("3.9", 165.1, 168.4, { nome: "c2-06-escucha", cam: [kp(165.1, 768, 512, 1.03, Q), kp(168.45, 720, 560, 1.14, Q, "l")], luzCena: fogoLento(0.02),
  fx: [poeira(0, 0, 760, 700, Q - 0.03, 120, 281, "255,240,215", 0.9), luz(1185, 580, Q - 0.02, 130, "rgba(255,205,130,.6)", 0.35, 0.15, 8),
    luzAnda(200, 120, 600, 520, 165.1, 168.4, 320, "rgba(240,236,225,.3)", 0.25, 0.12), nevoa(500, 380, Q - 0.04, 900, 240, 8, 0.14, 7, "225,222,215")] });
export const PLANOS_CAP2 = P;

export const FilmeCap2: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  if (t < INICIO_CAP2 || t >= FIM_CAP2) return null;
  const vis: { p: Plano; o: number }[] = [];
  P.forEach((p, i) => {
    const nx = P[i + 1], fade = p.fade ?? 0, ate = p.ate ?? (nx ? nx.a + (nx.fade ?? 0) / 2 : Infinity);
    if (t < p.a - fade / 2 || t >= ate) return;
    vis.push({ p, o: fade > 0 ? clamp((t - (p.a - fade / 2)) / fade) : 1 });
  });
  const atual = [...P].reverse().find((x) => t >= x.a && t < x.b) ?? P[P.length - 1];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {vis.map(({ p, o }) => <PlanoView key={p.id} p={p} t={t} o={o} />)}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 58%, rgba(20,12,6,.4) 100%)" }} />
      {atual.tela?.(t)}
      <Letreiro t={t} />
    </AbsoluteFill>
  );
};
