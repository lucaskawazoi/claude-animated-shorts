// Amostra «bonecos com estilo próprio» do «The Economics Of» (12/12/2026): composição EconomicsProprio = os planos de
// ./proprio com o elenco escolhido pela prop `elenco` ("r" = traço do filme das tulipas; "s" = boneco-palito por código) +
// etiquetas de quem fala + aviso «Fictional characters · real numbers» + legenda em frases curtas. 1920×1080, 30 qps,
// duração = fim da última palavra + 0,8 s. PROPS='{"elenco":"s","caixas":true}' desenha as caixas dos números (vermelho,
// margem de 60 px tracejada) e da gente (azul) das janelas de NUMEROS — só para conferir quadros parados.
// Quadro parado (motor): TMPDIR=… flock /tmp/economics-still.lock env NA_VM=1 PROPS='{"elenco":"r"}'
//   ENTRY=src/economics/index-proprio.tsx COMP=EconomicsProprio CONC=2 node scripts/render.mjs still <pasta>/f <quadro,…> 0.5
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { FPS, setFrame } from "./motor";
import { FIM, MONTAGEM, WS } from "./proprio";
import type { Elenco, JanelaNum } from "./proprio";
import { AvisoA, EtiquetaA, FilmA, Legenda, carregaFontes, frases } from "./pecas-proprio";

setFrame(1920, 1080, "economics/");
carregaFontes();
const FR = frases(WS);

const Caixas: React.FC<{ N: JanelaNum[] }> = ({ N }) => {
  const t = useCurrentFrame() / FPS;
  const ativos = N.filter((n) => t >= n.t0 && t <= n.t1);
  const r = ([x, y, w, h]: number[], cor: string, tr = false, m = 0) => (
    <div style={{ position: "absolute", left: x - m, top: y - m, width: w + 2 * m, height: h + 2 * m, border: `3px ${tr ? "dashed" : "solid"} ${cor}`, boxSizing: "border-box" }} />
  );
  return (
    <AbsoluteFill>
      {ativos.map((n) => (
        <React.Fragment key={n.id}>
          {r(n.caixa, "#ff2a2a")}{r(n.caixa, "rgba(255,60,60,.6)", true, 60)}
          {n.gente.map((g, i) => <React.Fragment key={i}>{r(g, "#2a7bff")}</React.Fragment>)}
          <div style={{ position: "absolute", left: n.caixa[0], top: n.caixa[1] - 30, color: "#ff2a2a", fontSize: 22, fontFamily: "monospace", background: "#fff" }}>{n.id} {n.t0}–{n.t1}</div>
        </React.Fragment>
      ))}
    </AbsoluteFill>
  );
};

const Proprio: React.FC<{ elenco: Elenco; caixas?: boolean }> = ({ elenco, caixas }) => {
  const M = MONTAGEM[elenco] ?? MONTAGEM.r;
  return (
    <AbsoluteFill>
      <FilmA shots={M.SHOTS} />
      {M.ETIQUETAS.map((e) => <EtiquetaA key={e.nome} {...e} />)}
      <AvisoA />
      <Legenda F={FR} />{/* passada 2: a legenda nunca some; o número é que fica longe dela */}
      {caixas ? <Caixas N={M.NUMEROS} /> : null}
    </AbsoluteFill>
  );
};
registerRoot(() => (
  <Composition id="EconomicsProprio" component={Proprio} durationInFrames={Math.round(FIM * FPS)} fps={FPS} width={1920} height={1080} defaultProps={{ elenco: "r" as Elenco, caixas: false }} />
));
