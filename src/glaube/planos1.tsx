// Metade 1 da amostra do Küster Konrad no filme em camadas (0 → 17,45 s): UMA câmera contínua.
// 1a igreja fatiada: a câmera («você») recua pela nave, o Konrad no corredor acompanha; em «austrittst» (1,49) as folhas da
//    porta batem na frente da lente (impacto 1).  1b a porta fechada, a fechadura acesa apaga e a câmera mergulha nela até o
//    guichê.  2 o Standesamt fatiado: letreiro, funcionário atrás do balcão, Konrad chega, moedas «≈ 30 €», formulário
//    KIRCHENAUSTRITT assinado, seta até o contracheque, a linha «Kirchensteuer» arrancada em «weg» (impacto 2), a borracha que
//    não apaga «DEIN NAME» e o mergulho na tinta do nome até o preto.  3a do preto sai a mesma tinta vermelha na página REAL
//    do Taufbuch de Lauffen (1770), recua até o atril no arquivo; impacto 3 em «Namen».  3b o Konrad anda pela estante, puxa a
//    Bíblia de fita vermelha, ela abre («Evangelium S. Johannis · Das 6. Capitel») e a câmera mergulha na gravura (cenário
//    `brot`, sem gente) até ela encher o quadro no quadro 523 — costura com planos2.
// Peças novas (só aqui): Porta, Formular, Lohn, Streifen, Pfeil, Radierer, Mancha, Muenzen, Seite1770, Regal, Bibel, Feixes.
import React from "react";
import { Img, staticFile } from "remotion";
import type { Layer, Shot } from "../ponzi/motor";
import { AMBAR, BG, BGP, CARTAO, DS, F, FACE, FOLHA, FRAKTUR, H, K, PLACA, RUBI, T, TINTA, Wp, backOut, clamp, lin, mergulho, nitido, outC, portal, useNow } from "./kit";
import type { V2 } from "./kit";
import { andar, boneco, pose, pulo, vem } from "./boneco";

const px = (tela: number, d: number) => (tela * d) / 10;   // tamanho de mundo que aparece com `tela` px na câmera em z = 0
const T12 = 77 / 30, A2 = 2.585, HIT1 = 1.89;                                       // fechadura enche o quadro (último quadro do plano 1); plano 2 em 2,45
const CUT = 523 / 30;                                      // gravura `brot` enche o quadro; o quadro 524 já é planos2
// ampliação que o motor deixa depois de um impacto (para casar o plano seguinte sem corte visível)
const resto = (t: number, h: number) => 1 + 0.12 * Math.exp(-(t - h) / 0.17) + 0.03;
const FERRO = "#2a2119", BORDA = "#7a5a1e";

// =====================================================================================================================
// Peças
// =====================================================================================================================
// Raios de luz no mundo (atrás do elenco): faixas inclinadas suaves; ficam atrás de portas e páginas (o atmos.raios fica por
// cima de tudo e estragaria as costuras em preto e no portal).
const Feixes: React.FC<{ w: number; h: number; ang?: number; forca?: number }> = ({ w, h, ang = 20, forca = 0.16 }) => {
  const t = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative", overflow: "hidden" }}>
      {[0.18, 0.34, 0.5, 0.63, 0.8].map((x, i) => (
        <div key={i} style={{ position: "absolute", left: `${x * 100}%`, top: "-30%", width: `${6 + (i % 3) * 3}%`, height: "160%",
          transform: `rotate(${ang}deg)`, transformOrigin: "50% 0%", opacity: forca * (0.8 + 0.2 * Math.sin(t * 1.3 + i * 1.7)),
          background: "linear-gradient(90deg, rgba(255,226,170,0), rgba(255,226,170,1) 50%, rgba(255,226,170,0))" }} />
      ))}
    </div>
  );
};

// Porta da igreja: duas folhas de papel preto com tábuas, ferragens, argolas e a fechadura acesa em âmbar. A folha esquerda gira
// na dobradiça esquerda e a direita na direita (ang = 88 aberta, 0 fechada). luz = brilho da fechadura (1 acesa, 0 apagada:
// com furo, o que está atrás aparece pela fechadura). Fechadura: centro em (0,5 + 72/1300, 1219/2300) da porta, raio 39/1300.
const FURO_REL: V2 = [72 / 1300, 1219 / 2300 - 0.5];
const fechadura = (cx: number, cy: number, r: number) =>
  `M ${cx - r} ${cy} a ${r} ${r} 0 1 1 ${2 * r} 0 a ${r} ${r} 0 0 1 ${-0.42 * r} ${0.78 * r} L ${cx + 0.8 * r} ${cy + 3.1 * r} L ${cx - 0.8 * r} ${cy + 3.1 * r} L ${cx - 0.58 * r} ${cy + 0.78 * r} a ${r} ${r} 0 0 1 ${-0.42 * r} ${-0.78 * r} Z`;
const Folha: React.FC<{ lado: -1 | 1; furo: boolean; luz: number }> = ({ lado, furo, luz }) => {
  // viewBox 650 × 2300; a emenda das folhas fica em x = 650 (esquerda) / 0 (direita)
  const e = lado < 0 ? 650 : 0, fora = lado < 0 ? 0 : 650;
  const kx = 72, ky = 1219, r = 39;
  const corpo = `M0 0 H650 V2300 H0 Z` + (lado > 0 && furo ? " " + fechadura(kx, ky, r) : "");
  return (
    <svg viewBox="0 0 650 2300" width="100%" height="100%" preserveAspectRatio="none" style={{ display: "block", overflow: "visible" }}>
      <path d={corpo} fill={TINTA} fillRule="evenodd" />
      {[1, 2, 3, 4, 5].map((i) => <line key={i} x1={i * 108} y1={0} x2={i * 108} y2={2300} stroke="#2e241a" strokeWidth={7} />)}
      <rect x={4} y={4} width={642} height={2292} fill="none" stroke={BORDA} strokeWidth={8} opacity={0.6} />
      {[380, 890, 1920].map((y, i) => (
        <g key={i}>
          <rect x={0} y={y} width={650} height={64} fill={FERRO} stroke={BORDA} strokeWidth={5} />
          <path d={`M${fora} ${y + 32} q ${-lado * 120} -90 ${-lado * 210} 0 q ${-lado * 60} 60 ${-lado * 10} 80`} fill="none" stroke={BORDA} strokeWidth={10} />
          {Array.from({ length: 7 }, (_, j) => <circle key={j} cx={45 + j * 93} cy={y + 32} r={11} fill={BORDA} />)}
        </g>
      ))}
      <circle cx={e - lado * 150} cy={1050} r={78} fill="none" stroke="#c9a64a" strokeWidth={17} />
      <circle cx={e - lado * 150} cy={970} r={20} fill="#c9a64a" />
      {lado > 0 ? (
        <g>
          <path d={`M${kx - 58} ${ky - 105} h116 v260 h-116 Z` + (furo ? " " + fechadura(kx, ky, r) : "")} fill="#3a2a12" stroke={AMBAR} strokeWidth={6} fillRule="evenodd" />
          {furo ? null : <path d={fechadura(kx, ky, r)} fill={TINTA} />}
          <circle cx={kx} cy={ky + 40} r={150} fill={`rgba(247,201,72,${0.22 * luz})`} style={{ filter: "blur(30px)" }} />
          <path d={fechadura(kx, ky, r)} fill={AMBAR} opacity={luz} style={{ filter: `drop-shadow(0 0 18px ${AMBAR})` }} />
        </g>
      ) : null}
    </svg>
  );
};
const Porta: React.FC<{ w: number; h: number; fecha?: [number, number]; luz?: (t: number) => number; furo?: boolean }> = ({ w, h, fecha, luz = () => 1, furo = false }) => {
  const t = useNow();
  let ang = 0;
  if (fecha) {
    const [a, b] = fecha, p = lin(t, a, b);
    ang = t < b ? 88 * (1 - p * p) : 3 * Math.max(0, 1 - (t - b) / 0.12);
  }
  const L = luz(t);
  return (
    <div style={{ width: w, height: h, position: "relative", perspective: w * 1.3 }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: w / 2, height: h, transformOrigin: "0% 50%", transform: `rotateY(${ang}deg)` }}>
        <Folha lado={-1} furo={furo} luz={L} />
      </div>
      <div style={{ position: "absolute", left: w / 2, top: 0, width: w / 2, height: h, transformOrigin: "100% 50%", transform: `rotateY(${-ang}deg)` }}>
        <Folha lado={1} furo={furo} luz={L} />
      </div>
    </div>
  );
};

// Formulário de saída da Igreja: assinatura que se escreve (5,2 → 5,75), «DEIN NAME» que a borracha não apaga e acende vermelho
const Formular: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const t = useNow(), u = w / 330;
  const pop = 0.7 + 0.3 * backOut(lin(t, t0, t0 + 0.22), 2);
  const sig = clamp(lin(t, 5.2, 5.75));
  const verm = t >= 9.45, pulso = verm ? 1 + 0.08 * Math.exp(-(t - 9.45) / 0.12) : 1;
  const esfrega = t >= 8.75 && t < 9.42;
  return (
    <div style={{ width: w, height: h, boxSizing: "border-box", background: FOLHA, border: `${6 * u}px solid ${TINTA}`, boxShadow: `0 ${10 * u}px 0 rgba(0,0,0,.4)`,
      fontFamily: "Anton", color: TINTA, padding: `${8 * u}px ${12 * u}px`, transform: `scale(${pop}) rotate(-2deg)`, position: "relative" }}>
      <div style={{ fontSize: 31 * u, lineHeight: 1.1, borderBottom: `${4 * u}px solid ${TINTA}`, textAlign: "center" }}>KIRCHENAUSTRITT</div>
      <div style={{ fontSize: 15 * u, marginTop: 10 * u, opacity: 0.75 }}>Name</div>
      <div style={{ textAlign: "center", fontSize: 38 * u, lineHeight: 1.05, color: verm ? RUBI : TINTA, transform: `scale(${pulso})`,
        textShadow: verm ? `0 0 ${14 * u}px rgba(142,27,27,.55)` : undefined, filter: esfrega ? `blur(${0.6 * u}px)` : undefined }}>DEIN NAME</div>
      <div style={{ borderTop: `${2 * u}px solid rgba(17,17,17,.4)`, marginTop: 6 * u, display: "flex", justifyContent: "space-between", fontSize: 17 * u, paddingTop: 6 * u }}>
        <span style={{ opacity: 0.75 }}>Konfession</span><span>RK / EV</span>
      </div>
      <div style={{ fontSize: 15 * u, marginTop: 18 * u, opacity: 0.75 }}>Unterschrift</div>
      <svg viewBox="0 0 300 70" style={{ width: "100%", height: 62 * u, display: "block" }}>
        <path d="M10 48 C 30 10, 42 10, 40 44 S 62 60, 70 30 C 76 12, 86 50, 96 40 S 120 20, 128 44 C 136 62, 150 18, 166 34 S 196 50, 214 30 S 250 40, 288 26"
          fill="none" stroke="#1d2a6b" strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - sig} />
        <line x1={6} y1={60} x2={294} y2={60} stroke={TINTA} strokeWidth={2} opacity={0.5} />
      </svg>
    </div>
  );
};

// Contracheque: a linha do imposto é uma camada à parte (Streifen) que voa em «weg»; por baixo fica «0,00 €»
const Lohn: React.FC<{ w: number; h: number; t0: number }> = ({ w, h, t0 }) => {
  const t = useNow(), u = w / 300;
  const pop = 0.7 + 0.3 * backOut(lin(t, t0, t0 + 0.22), 2);
  const linha = (a: string, b: string, s = 17) => (
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: s * u, lineHeight: 1.5, opacity: 0.7 }}><span>{a}</span><span>{b}</span></div>
  );
  return (
    <div style={{ width: w, height: h, boxSizing: "border-box", background: FOLHA, border: `${6 * u}px solid ${TINTA}`, boxShadow: `0 ${10 * u}px 0 rgba(0,0,0,.4)`,
      fontFamily: "Anton", color: TINTA, padding: `${8 * u}px ${14 * u}px`, transform: `scale(${pop}) rotate(2deg)` }}>
      <div style={{ fontSize: 34 * u, lineHeight: 1.1, borderBottom: `${4 * u}px solid ${TINTA}`, textAlign: "center" }}>GEHALT</div>
      <div style={{ height: 8 * u }} />
      {linha("Brutto", "3.000 €")}
      {linha("Lohnsteuer", "410 €")}
      <div style={{ height: 0.15 * h, display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 26 * u,
        borderTop: `${3 * u}px dashed rgba(17,17,17,.5)`, borderBottom: `${3 * u}px dashed rgba(17,17,17,.5)`, background: t >= 7.71 ? "rgba(142,27,27,.08)" : undefined }}>
        <span style={{ opacity: 0.5 }}>Kirchensteuer</span><span style={{ color: RUBI }}>0,00 €</span>
      </div>
      {linha("Netto", "2.163 €")}
    </div>
  );
};
const Streifen: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const u = w / 288;
  return (
    <div style={{ width: w, height: h, boxSizing: "border-box", background: FOLHA, fontFamily: "Anton", color: TINTA, display: "flex", alignItems: "center",
      justifyContent: "space-between", padding: `0 ${10 * u}px`, fontSize: 25 * u, borderTop: `${3 * u}px solid ${TINTA}`, borderBottom: `${3 * u}px solid ${TINTA}`,
      clipPath: "polygon(0 8%, 6% 0, 14% 10%, 24% 0, 36% 9%, 50% 0, 62% 10%, 76% 0, 88% 9%, 100% 0, 100% 92%, 90% 100%, 78% 90%, 64% 100%, 50% 91%, 36% 100%, 22% 90%, 10% 100%, 0 92%)" }}>
      <span>Kirchensteuer 9 %</span><span style={{ color: RUBI }}>36,90 €</span>
    </div>
  );
};
// seta que anda da assinatura até a linha do imposto (desenha 6,56 → 7,05)
const Pfeil: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), p = outC(lin(t, 6.56, 7.05)), sw = Math.max(4, Math.min(w, h) * 0.06);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: w, height: h, overflow: "visible", display: "block" }}>
      <path d={`M ${0.04 * w} ${0.96 * h} C ${0.3 * w} ${0.98 * h}, ${0.5 * w} ${0.7 * h}, ${0.6 * w} ${0.46 * h} S ${0.8 * w} ${0.1 * h}, ${0.95 * w} ${0.06 * h}`}
        fill="none" stroke={RUBI} strokeWidth={sw} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
      {p > 0.97 ? <path d={`M ${0.95 * w - sw * 2.6} ${0.06 * h - sw * 1.6} L ${0.95 * w} ${0.06 * h} L ${0.95 * w - sw * 2.2} ${0.06 * h + sw * 2.2}`} fill="none" stroke={RUBI}
        strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" /> : null}
    </svg>
  );
};
// borracha que esfrega duas vezes (8,75 → 9,42) e solta farelo
const Radierer: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative" }}>
    <div style={{ position: "absolute", left: "10%", top: "20%", width: "80%", height: "55%", background: FACE, border: `${w * 0.035}px solid ${TINTA}`, borderRadius: w * 0.06,
      transform: "rotate(-14deg)", boxShadow: "0 6px 0 rgba(0,0,0,.35)", overflow: "hidden" }}>
      <div style={{ position: "absolute", right: 0, top: 0, width: "38%", height: "100%", background: RUBI, borderLeft: `${w * 0.03}px solid ${TINTA}` }} />
    </div>
  </div>
);
const Farelo: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {Array.from({ length: 9 }, (_, i) => {
        const t0 = 8.8 + i * 0.07, p = lin(t, t0, t0 + 0.4);
        if (t < t0) return null;
        return <div key={i} style={{ position: "absolute", left: `${12 + ((i * 37) % 76)}%`, top: `${40 + p * 50}%`, width: w * 0.03, height: w * 0.03, borderRadius: "50%",
          background: FACE, border: `1px solid ${TINTA}`, opacity: 1 - p }} />;
      })}
    </div>
  );
};
// mancha de tinta: cresce vermelha a partir do nome e escurece até o preto (a costura com o plano 3)
const Mancha: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), s = outC(lin(t, 9.55, 9.86)), esc = lin(t, 9.76, 9.9);
  const cor = `rgb(${Math.round(142 * (1 - esc))}, ${Math.round(27 * (1 - esc))}, ${Math.round(27 * (1 - esc))})`;
  return <div style={{ width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg viewBox="-100 -100 200 200" width={w} height={h} style={{ overflow: "visible", transform: `scale(${s}) rotate(${-20 + 30 * s}deg)` }}>
      <circle r={64} fill={cor} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => { const a = i * 0.698 + (i % 2) * 0.21, R = 56 + ((i * 7) % 13), r = 15 + ((i * 5) % 12);
        return <circle key={i} cx={R * Math.cos(a)} cy={R * Math.sin(a)} r={r} fill={cor} />; })}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => { const a = i * 0.9 + 0.4, R = 86 + ((i * 11) % 12);
        return <circle key={"g" + i} cx={R * Math.cos(a)} cy={R * Math.sin(a)} r={3 + (i % 3) * 2} fill={cor} />; })}
    </svg>
  </div>;
};
// três moedas que escorregam no balcão (3,95 → 4,6)
const Muenzen: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow();
  return (
    <div style={{ width: w, height: h, position: "relative" }}>
      {[0, 1, 2].map((i) => {
        const p = outC(lin(t, 3.95 + i * 0.09, 4.45 + i * 0.09)), x = 0.86 - 0.62 * p - i * 0.11;
        return <div key={i} style={{ position: "absolute", left: `${x * 100}%`, bottom: 0, width: h * 0.9, height: h * 0.9, borderRadius: "50%", transform: "translateX(-50%)",
          background: "radial-gradient(circle at 35% 35%, #ffe7a0, #f7c948 55%, #b8891f)", border: `${h * 0.07}px solid ${TINTA}`, fontFamily: "Anton", fontSize: h * 0.5,
          display: "flex", alignItems: "center", justifyContent: "center", color: TINTA }}>€</div>;
      })}
    </div>
  );
};

// A página REAL do Taufbuch de Lauffen am Neckar (1770; Wikimedia Commons, domínio público) com a nossa linha «30 · Dein Name»
// em vermelho no espaço vazio do pé da coluna «Infantes». Acende em «Namen» (12,23).
const Seite1770: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), g = t >= 12.23 ? 1 + 1.4 * Math.exp(-(t - 12.23) / 0.35) : 0;
  return (
    <div style={{ width: w, height: h, position: "relative", boxShadow: `0 0 0 ${w * 0.012}px ${TINTA}, 0 ${w * 0.04}px ${w * 0.05}px rgba(0,0,0,.6)` }}>
      <Img src={staticFile("glaube/arquivo/taufbuch-lauffen-1770.jpg")} maxRetries={10} style={{ width: w, height: h, display: "block" }} />
      <div style={{ position: "absolute", left: "1%", width: "65%", top: "77.4%", height: h * 0.003, background: RUBI }} />
      <div style={{ position: "absolute", left: "17%", top: "78%", fontFamily: "Anton", fontSize: h * 0.026, lineHeight: 1, color: RUBI, transform: "rotate(-2deg)" }}>30.</div>
      <div style={{ position: "absolute", left: "9%", top: "81.4%", fontFamily: "Anton", fontSize: h * 0.046, lineHeight: 1, color: RUBI, transform: "rotate(-2deg)", whiteSpace: "nowrap",
        textShadow: g ? `0 0 ${h * 0.012 * g}px rgba(255,80,60,${0.5 * Math.min(1, g)}), 0 0 ${h * 0.03 * g}px rgba(247,201,72,${0.35 * Math.min(1, g)})` : undefined }}>Dein Name</div>
    </div>
  );
};

// estante da frente (papel preto, lombadas com borda âmbar), de onde sai a Bíblia de fita vermelha
const Regal: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, background: TINTA, border: `${w * 0.04}px solid #3a2a12`, boxSizing: "border-box", position: "relative", overflow: "hidden" }}>
    {Array.from({ length: 9 }, (_, i) => (
      <div key={i} style={{ position: "absolute", left: 0, right: 0, top: `${4 + i * 11}%`, height: "9.6%", borderBottom: `${w * 0.05}px solid #3a2a12`, display: "flex", alignItems: "flex-end", gap: w * 0.02, padding: `0 ${w * 0.05}px`, boxSizing: "border-box" }}>
        {Array.from({ length: 7 }, (_, j) => (
          <div key={j} style={{ flex: 1, height: `${70 + ((i * 7 + j * 13) % 25)}%`, background: (i + j) % 5 === 0 ? "#3b1414" : "#1d1712", border: `${Math.max(1, w * 0.008)}px solid ${BORDA}`, borderBottom: "none" }} />
        ))}
      </div>
    ))}
  </div>
);
const Lombada: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, background: "#1a1410", border: `${w * 0.06}px solid ${AMBAR}`, boxSizing: "border-box", position: "relative" }}>
    <div style={{ position: "absolute", left: "30%", top: "18%", width: "40%", height: "36%", background: AMBAR, clipPath: "polygon(40% 0, 60% 0, 60% 30%, 100% 30%, 100% 48%, 60% 48%, 60% 100%, 40% 100%, 40% 48%, 0 48%, 0 30%, 40% 30%)" }} />
    <div style={{ position: "absolute", left: "42%", top: "100%", width: "16%", height: "45%", background: RUBI }} />
  </div>
);
// a Bíblia aberta: abre em 16,02 (a capa gira), o cabeçalho em Fraktur entra em «Johannes» (16,75); a gravura (portal `brot`)
// fica numa camada própria logo à frente da página direita, com moldura (Moldura) em volta.
const Bibel: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const t = useNow(), ab = outC(lin(t, 16.02, 16.32)), cab = 0.6 + 0.4 * backOut(lin(t, 16.75, 16.97), 2);
  const corpo = "Darnach fuhr Jhesus weg vber das Meer an der Stad Tiberias. Vnd es zoch jm viel volcks nach, darumb, das sie die zeichen sahen.";
  const pg = (lado: number, dentro: React.ReactNode) => (
    <div style={{ position: "absolute", top: 0, left: lado < 0 ? 0 : w / 2, width: w / 2, height: h, boxSizing: "border-box", padding: `${h * 0.06}px ${w * 0.045}px`,
      background: lado < 0 ? "linear-gradient(90deg, #f3e6c4 80%, #d9c79a)" : "linear-gradient(270deg, #f3e6c4 80%, #d9c79a)", fontFamily: FRAKTUR, color: TINTA, overflow: "hidden" }}>{dentro}</div>
  );
  const vis = t >= 16.75 ? 1 : 0;
  return (
    <div style={{ width: w, height: h, position: "relative", perspective: w * 2, transform: `scale(${0.6 + 0.4 * ab})`, opacity: Math.min(1, ab * 3) }}>
      <div style={{ position: "absolute", left: -w * 0.02, top: -w * 0.02, right: -w * 0.02, bottom: -w * 0.02, background: "#1a1410", borderRadius: w * 0.012, boxShadow: `0 ${h * 0.05}px 0 rgba(0,0,0,.45)` }} />
      {pg(-1, <>
        <div style={{ fontSize: h * 0.105, lineHeight: 1, textAlign: "center", transform: `scale(${cab})`, opacity: vis }}>Evangelium</div>
        <div style={{ fontSize: h * 0.075, lineHeight: 1.1, textAlign: "center", color: RUBI, transform: `scale(${cab})`, opacity: vis }}>S. Johannis</div>
        <div style={{ fontSize: h * 0.042, lineHeight: 1.35, marginTop: h * 0.03, textAlign: "justify", opacity: 0.55 }}>{corpo}</div>
      </>)}
      {pg(1, <>
        <div style={{ fontSize: h * 0.085, lineHeight: 1, textAlign: "center", transform: `scale(${cab})`, opacity: vis }}>Das 6. Capitel</div>
        <div style={{ fontSize: h * 0.042, lineHeight: 1.35, marginTop: h * 0.62, textAlign: "justify", opacity: 0.55 }}>{corpo}</div>
      </>)}
      <div style={{ position: "absolute", left: w / 2 - w * 0.004, top: 0, width: w * 0.008, height: h, background: "rgba(0,0,0,.35)" }} />
      <div style={{ position: "absolute", left: w / 2 - w * 0.01, top: h * 0.98, width: w * 0.02, height: h * 0.16, background: RUBI }} />
      {/* capa que gira e abre */}
      <div style={{ position: "absolute", left: w / 2, top: -w * 0.02, width: w / 2 + w * 0.02, height: h + w * 0.04, background: "#1a1410", transformOrigin: "0% 50%",
        transform: `rotateY(${-180 * ab}deg)`, backfaceVisibility: "hidden", border: `${w * 0.006}px solid ${BORDA}`, boxSizing: "border-box" }} />
    </div>
  );
};
const Moldura: React.FC<{ w: number; h: number; furo: [number, number]; from: number }> = ({ w, h, furo, from }) => {
  const t = useNow(), [fw, fh] = furo, bx = (w - fw) / 2, by = (h - fh) / 2, s = 0.85 + 0.15 * backOut(lin(t, from, from + 0.2), 2);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: w, height: h, display: "block", overflow: "visible" }}>
      <path d={`M0 0 H${w} V${h} H0 Z M${bx} ${by} V${by + fh} H${bx + fw} V${by} Z`} fill={TINTA} fillRule="evenodd" opacity={Math.min(1, (s - 0.85) * 8)} />
      <rect x={bx * 0.45} y={by * 0.45} width={w - bx * 0.9} height={h - by * 0.9} fill="none" stroke={AMBAR} strokeWidth={Math.max(1.5, bx * 0.12)} />
    </svg>
  );
};

// =====================================================================================================================
// 1a · igreja fatiada (0 → 1,85): recua pela nave; Konrad no corredor; as folhas batem em «austrittst» (impacto 1)
// =====================================================================================================================
const DK = DS.kirche ?? [40, 33.63, 19.21, 9.96, 6.0];
const K1D = DK[3] - 0.02, K1H = px(480, K1D);
const [K1X, K1Y] = Wp(512, 1200, K1D);
const HK = K1D + 0.3, [HX, HY] = Wp(512, 690, HK);           // placa do assunto, atrás do Konrad, já no quadro 0                     // corredor (fatia p3)
const PDA = 2.6, PWA = 1300, PHA = 2300, T1B = 2.2;       // porta em 1a: d, tamanho em px da câmera em z = 0
const kon1 = pose([
  [0, { expr: "nachdenklich", olhar: [-12, -4], cab: -6, boca: "fala" }],
  [0.5, { expr: "verwirrt", olhar: [0, -8], cab: 0 }],                                          // «passiert»: segue a câmera
  [0.95, { olhar: [12, -10], cab: 8, be1: 40, be2: 70 }],                                       // «aus der»: a mão sobe
  [1.17, { expr: "ueberrascht", olhar: [0, -12], cab: 0, bd1: -45, bd2: -60, be1: 45, be2: 60 }], // «Kirche»
  [1.82, { expr: "schock" }], ...pulo(1.82, 26),
]);
const s1a: Shot = { a: 0, b: T1B, hits: [HIT1], atmos: { poeira: 16, seed: 2 },
  focus: K1D,
  layers: [...BGP("kirche", DK),
    H((w, h) => <Feixes w={w} h={h} ang={18} forca={0.13} />, Wp(380, 700, 18)[0], Wp(380, 700, 18)[1], 18, px(1500, 18), px(1900, 18)),
    T("KIRCHENAUSTRITT?", HX, HY, HK, 78, -0.5, { ...PLACA, transform: "rotate(-3deg)" }),
    boneco("konrad", K1X, K1Y, K1D, K1H, kon1),
    H((w, h) => <Porta w={w} h={h} fecha={[1.6, HIT1]} />, 0, 0, PDA, px(PWA, PDA), px(PHA, PDA), { from: 1.58 })],
  cam: [K(0, [0, 0], 1.8), K(0.6, [-45, -10], 1.35, 0, "o"), K(1.45, [30, -25], 0.95, 0, "io"), K(HIT1, [10, -20], 0.32, 0, "i"),
    K(T1B, [0, 0], 0.05, 0, "o")] };

// =====================================================================================================================
// 1b · a porta fechada (1,85 → 2,45): a fechadura apaga e mostra o guichê; mergulho pela fechadura
// =====================================================================================================================
const PDB = 8.8, PPD = 10, PHP = 300;                      // hp < 2400·(10 − 8,8 + 0,25)/10 = 348
const KB = (PDA / (PDA - 0.05)) * resto(T1B, HIT1);        // a porta do fim de 1a, já ampliada pelo impacto
const PWB = PWA * KB, PHB = PHA * KB;
const FURO: V2 = [(FURO_REL[0] * PWB * PDB) / F, (FURO_REL[1] * PHB * PDB) / F];
const s1b: Shot = { a: T1B, b: A2, fade: 0, focus: PDB,
  layers: [portal("amt", FURO[0], FURO[1], PPD, PHP),
    H((w, h) => <Porta w={w} h={h} furo luz={(t) => 1 - lin(t, T1B + 0.02, T1B + 0.12)} />, 0, 0, PDB, px(PWB, PDB), px(PHB, PDB))],
  cam: mergulho(T1B, T12, [0, 0], 0, FURO, PPD, PHP) };

// =====================================================================================================================
// 2 · Standesamt fatiado (2,45 → 9,95)
// =====================================================================================================================
const DA = DS.amt ?? [40.0, 34.65, 12.78, 11.64, 6.0];
const AMT: Layer[] = DS.amt ? nitido(BGP("amt")) : nitido([BG("amt", 41), ...BGP("amt", DA).slice(1)]);
const PAP = 11.5, U = (1.5625 * PAP) / F;                  // papéis um fio à frente do balcão (p3 = 11,64); px da pintura → mundo
const FORM = Wp(610, 610, PAP), FW = 210 * U, FH = 225 * U;
const LOHN = Wp(830, 610, PAP), LW = 190 * U, LH = 225 * U;
const NOME: V2 = [FORM[0], FORM[1] + (0.335 - 0.5) * FH];
const TAXA: V2 = [LOHN[0], LOHN[1] + (0.6 - 0.5) * LH];
const ASS: V2 = [FORM[0] + 0.12 * FW, FORM[1] + 0.36 * FH];
// funcionário atrás do balcão (entre p2 = balcão e p1 = armários), pés escondidos pela frente do balcão
const BD = DA[2] + 1.2, BH = px(650, BD), [BX, BY] = Wp(425, 905, BD);
// Konrad no chão p3 na frente do balcão
const K2D = DA[3] - 0.02, K2H = px(480, K2D), [K2X, K2Y] = Wp(600, 1200, K2D), [K2X0] = Wp(-160, 1200, K2D);
const kon2 = pose([
  [2.45, { expr: "wissend", olhar: [14, -6], boca: "fala" }], ...andar(2.5, 1.12),
  [3.7, { expr: "nachdenklich", olhar: [-12, -14], cab: -5, be1: 100, be2: 20 }],                // «zahlst»: entrega as moedas
  [4.46, { expr: "verwirrt", olhar: [0, -8], cab: 0 }],                                          // «dreißig»
  [4.93, { be1: 6, be2: 4 }],
  [5.13, { expr: "nachdenklich", olhar: [8, -18], cab: 4, bd1: -140, bd2: -25 }],                // «unterschreibst»
  [6.09, { bd1: -6, bd2: -4, cab: 0 }],
  [6.56, { expr: "aha", olhar: [20, -14] }],                                                     // «Ab dann»: olha o contracheque
  [7.71, { expr: "begeistert", olhar: [0, -6], bd1: -150, be1: 150, bd2: -10, be2: 10 }], ...pulo(7.71, 40), // «weg!»
  [8.48, { expr: "wissend", olhar: [0, -10], bd1: -155, bd2: -20, be1: 6, be2: 4 }],             // «Aber»: dedo em pé
  [8.91, { expr: "skeptisch", olhar: [-6, -18], bd1: -6, bd2: -4 }],                             // «löscht»: olha a borracha
  [9.45, { expr: "schock", olhar: [0, -14] }], ...pulo(9.45, 22),                                // o nome fica
]);
const beamter = pose([
  [2.45, { expr: "neutral", olhar: [-6, 4] }],
  [2.87, { expr: "wissend", olhar: [10, 8] }],                                                   // «Amt»
  [4.46, { expr: "aha", olhar: [12, 10], bd1: -60, bd2: -50 }],                                  // «dreißig»: recebe
  [5.13, { expr: "neutral", olhar: [18, -4], bd1: -95, bd2: -10 }],                              // aponta o formulário
  [6.09, { bd1: -6, bd2: -4 }],
  [7.71, { expr: "ueberrascht", olhar: [20, -2] }], ...pulo(7.71, 18),
  [8.91, { expr: "skeptisch", olhar: [16, -6], bd1: -85, bd2: -40 }],                            // a borracha é dele
  [9.45, { expr: "schock", bd1: -6, bd2: -4 }],
]);
const [SGX, SGY] = Wp(492, 121, DA[2] - 0.02);             // letreiro pendurado (fatia p2)
const [MZX, MZY] = Wp(505, 708, PAP + 0.08);               // moedas no tampo do balcão
const [L30X, L30Y] = Wp(255, 640, PAP);
const ARR_C: V2 = [(ASS[0] + TAXA[0] - 0.5 * LW) / 2, (ASS[1] + TAXA[1]) / 2];
const s2: Shot = { a: A2, b: 9.95, fade: 0, hits: [7.71], atmos: { poeira: 10, seed: 6 },
  focus: 12,
  layers: [...AMT,
    T("STANDESAMT", SGX, SGY, DA[2] - 0.02, 46, 2.87, { color: AMBAR, textShadow: "0 0 14px rgba(247,201,72,.8)" }, 0.3),
    boneco("standesbeamter", BX, BY, BD, BH, beamter, { sombra: false, schild: false }),
    boneco("konrad", K2X, K2Y, K2D, K2H, kon2, { caminho: vem(2.5, 1.12, [K2X0, K2Y], [K2X, K2Y]) }),
    H((w, h) => <Muenzen w={w} h={h} />, MZX, MZY, PAP + 0.08, 260 * U, 30 * U, { from: 3.9 }),
    T("≈ 30 €", L30X, L30Y, PAP, 64, 4.46, { ...PLACA, transform: "rotate(-5deg)" }, 0, 6.6),
    H((w, h) => <Formular w={w} h={h} t0={4.98} />, FORM[0], FORM[1], PAP, FW, FH, { from: 4.98 }),
    H((w, h) => <Lohn w={w} h={h} t0={6.35} />, LOHN[0], LOHN[1], PAP, LW, LH, { from: 6.35 }),
    H((w, h) => <Streifen w={w} h={h} />, TAXA[0], TAXA[1], PAP - 0.01, LW * 0.96, LH * 0.15, { from: 6.48,
      mv: (t) => { const e = outC(lin(t, 7.71, 7.95)), f = lin(t, 8.22, 8.45);
        return { dx: -167 * e + 520 * f * f, dy: -99 * e - 420 * f, rot: -5 * e + (t >= 7.71 ? 3 : 0) + 30 * f, s: 1 + 1.12 * e, o: 1 - lin(t, 8.3, 8.45) }; } }),
    H((w, h) => <Pfeil w={w} h={h} />, ARR_C[0], ARR_C[1], PAP - 0.02, TAXA[0] - 0.5 * LW - ASS[0], ASS[1] - TAXA[1], { from: 6.56, to: 8.4 }),
    H((w, h) => <Radierer w={w} h={h} />, NOME[0], NOME[1] - 10, PAP - 0.03, 108 * U, 63 * U, { from: 8.7, to: 9.42,
      mv: (t) => ({ dx: 95 * Math.sin((t - 8.75) * Math.PI * 2 / 0.335), dy: -6 * Math.abs(Math.cos((t - 8.75) * Math.PI * 2 / 0.335)), rot: 6 * Math.sin((t - 8.75) * 18) }) }),
    H((w, h) => <Farelo w={w} h={h} />, NOME[0], NOME[1] + 20, PAP - 0.03, 170 * U, 60 * U, { from: 8.8, to: 9.6 }),
    H((w, h) => <Mancha w={w} h={h} />, NOME[0], NOME[1], PAP - 0.05, px(600, PAP - 0.05), px(600, PAP - 0.05), { from: 9.55 })],
  cam: [K(A2, [0, 0], 0), K(3.0, [-30, -215], 0.1, 0, "o"), K(3.35, [-25, -205], 0.15, 0, "l"),
    K(3.85, [-60, -20], 0.25, 0, "o"), K(4.6, [-50, -30], 0.45, 0, "l"),
    K(5.25, [FORM[0], -30], 4.0, 0, "o"), K(6.2, [FORM[0] + 10, -34], 4.3, 0, "l"),
    K(6.8, [372, -30], 4.0, 0, "o"), K(8.25, [384, -36], 4.25, 0, "l"),
    K(8.6, [FORM[0] + 4, -105], 5.5, 0, "o"), K(9.4, [FORM[0], -103], 5.65, 0, "l"),
    K(9.95, NOME, 10.6, 0, "i")] };

// =====================================================================================================================
// 3a · o arquivo (9,95 → 12,75): do preto, a tinta vermelha na página real de 1770; recua até o atril; impacto 3 em «Namen»
// =====================================================================================================================
const D3 = DS.taufbuch ?? [40, 34.32, 24.8, 12.02, 6.0];
// atril e chão nítidos (com o foco no Konrad em d ≈ 6 o motor borrava o cenário inteiro em 6–10 px); só estantes e janela desfocam
const ARQ = (): Layer[] => BGP("taufbuch", D3).map((l, i) => (i >= 2 ? { ...l, sharp: true } : l));
const PGD = D3[3] - 0.12, PGH = (230 * 1.5625 * PGD) / F, PGW = (PGH * 1274) / 2000;   // página em pé sobre o livro do atril
const PG = Wp(620, 485, PGD);
const NM3: V2 = [PG[0] + (0.27 - 0.5) * PGW, PG[1] + (0.84 - 0.5) * PGH];
const K3D = D3[4] - 0.02, K3H = px(560, K3D), [K3X, K3Y] = Wp(300, 1290, K3D);
const T3B = 12.75;
const kon3a = pose([
  [9.95, { expr: "ehrfuerchtig", olhar: [14, -14], cab: 6, boca: "fala" }],
  [11.9, { expr: "nachdenklich", olhar: [16, -12] }],                                            // «Mit deinem»
  [12.23, { expr: "schock", olhar: [6, -6], cab: 0, bd1: -40, be1: 40, bd2: -50, be2: 50 }], ...pulo(12.23, 36), // «Namen»
]);
const FEIXES3 = (): Layer => H((w, h) => <Feixes w={w} h={h} ang={22} forca={0.15} />, Wp(560, 760, 30)[0], Wp(560, 760, 30)[1], 30, px(1500, 30), px(1900, 30));
const s3a: Shot = { a: 9.95, b: T3B, fade: 0, hits: [12.23], atmos: { poeira: 18, seed: 9 },
  focus: (t) => (t < 11.6 ? PGD : K3D + (PGD - K3D) * (1 - lin(t, 11.6, 12.1))),
  layers: [...ARQ(), FEIXES3(),
    H((w, h) => <Seite1770 w={w} h={h} />, PG[0], PG[1], PGD, PGW, PGH),
    H((w, h) => <div style={{ ...CARTAO, width: w, height: h, boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "center", lineHeight: 1.15, padding: `0 ${w * 0.06}px` }}>
      <div style={{ fontSize: h * 0.36 }}>ECHTES TAUFBUCH</div><div style={{ fontSize: h * 0.27, color: AMBAR }}>LAUFFEN A. N. · 1770</div></div>,
      PG[0], PG[1] + 0.5 * PGH + 52, PGD - 0.02, 230, 64, { from: 10.5, to: 11.95 }),
    boneco("konrad", K3X, K3Y, K3D, K3H, kon3a),
    H(() => <div style={{ width: "100%", height: "100%", background: "#000" }} />, NM3[0], NM3[1], PGD - 0.04, 260, 380, { to: 10.2, mv: (t) => ({ o: 1 - lin(t, 9.95, 10.15) }) })],
  cam: [K(9.95, NM3, 11.1), K(10.4, [NM3[0] + 20, NM3[1] + 60], 10.3, 0, "o"), K(10.85, [PG[0], PG[1] + 30], 9.0, 0, "o"),
    K(11.5, [PG[0] - 5, PG[1] + 40], 8.75, 0, "l"), K(12.1, [-20, 10], 0.45, 0, "o"), K(T3B, [-10, 5], 0.6, 0, "l")] };

// =====================================================================================================================
// 3b · (12,75 → 17,45): o Konrad anda pela estante, puxa a Bíblia, ela abre; mergulho na gravura (`brot`) até o quadro 523
// =====================================================================================================================
const Z3B = K3D - (K3D - 0.6) / resto(T3B, 12.23);        // mesmo tamanho do Konrad que o fim de 3a (que tinha o impacto)
const K3X1 = -320;
const RGD = 5.2, RG: V2 = [-402, -188];                     // estante da frente
const BBD = 4.6, BB: V2 = [-160, -184], BBW = 331, BBH = 216;   // Bíblia aberta, à frente do Konrad
const GRD = BBD - 0.01, GRH = 235, GR: V2 = [BB[0] + BBW / 4, BB[1] + 0.12 * BBH];   // gravura (portal) na página direita
const GRW_W = (((GRH * 2) / 3) * GRD) / F, GRH_W = (GRH * GRD) / F;                   // tamanho de mundo da gravura
const kon3b = pose([
  [12.75, { expr: "schock", olhar: [6, -6], bd1: -40, be1: 40, bd2: -50, be2: 50, boca: "fala" }],
  [13.04, { expr: "wissend", olhar: [-16, -6], cab: -6, bd1: -6, be1: 6, bd2: -4, be2: 4 }], ...andar(13.15, 1.4), // «Also fangen wir»
  [14.6, { expr: "nachdenklich", olhar: [-18, -14], cab: -8 }],
  [15.14, { expr: "aha", olhar: [-20, -16], be1: 140, be2: 20 }],                               // «Bei den ersten»: estica o braço
  [15.5, { be1: 60, be2: 70 }],
  [15.52, { livro: true }],
  [16.02, { expr: "begeistert", olhar: [10, -16], cab: 4, be1: 6, be2: 4, livro: false }],      // abre
  [16.75, { expr: "wissend", olhar: [12, -18] }],                                                // «Johannes sechs»
]);
const s3b: Shot = { a: T3B, b: 17.45, fade: 0, atmos: { poeira: 20, seed: 13 },
  focus: (t) => (t < 15.9 ? K3D : BBD),
  layers: [...ARQ(), FEIXES3(),
    H((w, h) => <Seite1770 w={w} h={h} />, PG[0], PG[1], PGD, PGW, PGH),
    boneco("konrad", K3X1, K3Y, K3D, K3H, kon3b, { caminho: vem(13.15, 1.4, [K3X, K3Y], [K3X1, K3Y]), sharp: true }),
    H((w, h) => <Lombada w={w} h={h} />, RG[0] + 50, 94, RGD - 0.01, 26, 58, { from: 12.75, to: 15.52,
      mv: (t) => ({ dx: 60 * outC(lin(t, 15.28, 15.5)), rot: -10 * lin(t, 15.28, 15.5) }) }),
    H((w, h) => <Regal w={w} h={h} />, RG[0], RG[1], RGD, 129, 1224, { sharp: false }),
    H((w, h) => <Bibel w={w} h={h} />, BB[0], BB[1], BBD, BBW, BBH, { from: 16.0 }),
    portal("brot", GR[0], GR[1], GRD, GRH, { from: 16.72 }),
    H((w, h) => <Moldura w={w} h={h} furo={[w / 1.18, h / 1.12]} from={16.72} />, GR[0], GR[1], GRD - 0.005, GRW_W * 1.18, GRH_W * 1.12, { from: 16.72 })],
  cam: [K(T3B, [-10, 5], Z3B), K(13.1, [-30, 5], 0.8, 0, "l"), K(14.6, [-150, 0], 0.7, 0, "io"), K(15.3, [-170, -30], 0.9, 0, "o"),
    K(16.0, [-160, -40], 1.0, 0, "l"), K(16.75, [GR[0] - 30, GR[1] + 20], 1.35, 0, "o"),
    ...mergulho(16.85, CUT, [GR[0] - 28, GR[1] + 18], 1.38, GR, GRD, GRH)] };

export const SHOTS1: Shot[] = [s1a, s1b, s2, s3a, s3b];
