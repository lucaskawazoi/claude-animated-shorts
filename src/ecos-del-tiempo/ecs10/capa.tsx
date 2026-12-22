// Capas do ECS10: peças do filme + a carta VERDADEIRA de 1910 (Denver Public Library, Papeles Bare) presa no alto.
// Composições CapaV (1080×1920) e CapaH (1280×720); prop c = "hijo" (¿ES TU HIJO?) ou "tinta" (NO EXISTE).
//   bash edt-still.sh src/ecos-del-tiempo/ecs10/capa.tsx CapaV out/capa/v_ 0 1      (PROPS='{"c":"tinta"}')
// Quadros: 0 = a capa de `c`; 1 = a máscara do gancho dela (R = miolo, G = contorno, para os portões); 2 e 3 = a outra capa.
import React from "react";
import { AbsoluteFill, Composition, Img, registerRoot, staticFile, useCurrentFrame } from "remotion";

const P = (s: string) => staticFile(`edt/ecs10/${s}`);
type C = "hijo" | "tinta";
const Peca: React.FC<{ src: string; x: number; y: number; h: number; rot?: number; f?: string; o?: number }> = ({ src, x, y, h, rot = 0, f = "drop-shadow(0 14px 22px rgba(0,0,0,.5))", o = 1 }) =>
  <Img src={P(src)} style={{ position: "absolute", left: x, top: y, height: h, transform: `rotate(${rot}deg)`, filter: f, opacity: o }} />;
const Fundo: React.FC<{ src: string; pos: string; zoom?: number }> = ({ src, pos, zoom = 1 }) =>
  <Img src={P(src)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${zoom})`, filter: "brightness(1.22) saturate(1.12) blur(3px)" }} />;
const Luz: React.FC<{ x: number; y: number; r: number; cor: string }> = ({ x, y, r, cor }) =>
  <div style={{ position: "absolute", left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: "50%", background: `radial-gradient(circle, ${cor} 0, transparent 68%)` }} />;
// a pílula vermelha do Empty M: letra branca com contorno escuro (m = só a letra, em vermelho/verde puros, para medir)
const Pilula: React.FC<{ txt: string; fs: number; amarela?: boolean; m?: boolean }> = ({ txt, fs, amarela, m }) =>
  <div style={{ fontFamily: "Baloo", fontWeight: 800, fontSize: fs, lineHeight: 1, padding: `${fs * 0.13}px ${fs * 0.3}px ${fs * 0.03}px`, borderRadius: fs * 0.16, whiteSpace: "nowrap", color: m ? "#f00" : amarela ? "#1e1818" : "#fff",
    background: m ? "transparent" : amarela ? "#ffd84a" : "#d8202a", border: `${fs * 0.03}px solid ${m ? "transparent" : amarela ? "#1e1818" : "#8c1016"}`, boxShadow: m ? "none" : "0 10px 22px rgba(0,0,0,.5)",
    WebkitTextStroke: amarela ? undefined : `${fs * 0.13}px ${m ? "#0f0" : "#2a0406"}`, paintOrder: "stroke fill" }}>{txt}</div>;
const Carta: React.FC<{ x: number; y: number; w: number; rot: number; ph?: number }> = ({ x, y, w, rot, ph = 0.86 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, transform: `rotate(${rot}deg)` }}>
    <div style={{ width: w, height: w * ph, overflow: "hidden", border: `${w * 0.03}px solid #f7f2e6`, boxSizing: "border-box", boxShadow: "0 14px 30px rgba(0,0,0,.6)" }}><Img src={P("arquivo/bare-4.jpg")} style={{ width: "100%", marginTop: -w * 0.14, filter: "contrast(1.25)" }} /></div>
    <div style={{ position: "absolute", left: w * 0.5 - w * 0.045, top: -w * 0.03, width: w * 0.09, height: w * 0.09, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #ff8b84, #c5161e 60%)", boxShadow: "0 5px 8px rgba(0,0,0,.5)" }} />
    <div style={{ display: "flex", justifyContent: "center", marginTop: -w * 0.05 }}><Pilula txt="REAL · 1910" fs={w * 0.165} amarela /></div>
  </div>
);
const Seta: React.FC<{ x: number; y: number; w: number; rot: number }> = ({ x, y, w, rot }) =>
  <svg viewBox="0 0 100 160" style={{ position: "absolute", left: x, top: y, width: w, transform: `rotate(${rot}deg)`, filter: "drop-shadow(0 8px 10px rgba(0,0,0,.5))" }}><path d="M34 6h32v80h28L50 152 6 86h28z" fill="#e5202a" stroke="#fff" strokeWidth="7" strokeLinejoin="round" /></svg>;
// O filho: inteiro e limpo da cintura para cima, desfeito em quadradinhos nas pernas (rodada 2: espalhados pelo corpo pareciam
// falha de imagem). Q = quadradinhos grandes (x, y em fração da altura da peça; t = lado): a 180 px os da própria peça somem.
const Q: [number, number, number, number][] = [[0.3, 0.615, 22, 1], [0.515, 0.6, 22, 0], [0.315, 0.665, 28, 0], [0.42, 0.655, 22, 2], [0.5, 0.67, 28, 1], [0.285, 0.715, 24, 2], [0.345, 0.725, 32, 1], [0.455, 0.72, 30, 0], [0.52, 0.735, 22, 2],
  [0.31, 0.775, 36, 0], [0.385, 0.79, 26, 2], [0.435, 0.775, 34, 1], [0.495, 0.785, 32, 0], [0.265, 0.79, 18, 1], [0.29, 0.835, 34, 1], [0.345, 0.83, 38, 0], [0.41, 0.84, 28, 1], [0.455, 0.835, 38, 2], [0.505, 0.84, 34, 0],
  [0.265, 0.885, 30, 0], [0.32, 0.895, 36, 2], [0.37, 0.89, 34, 1], [0.43, 0.9, 30, 0], [0.475, 0.89, 38, 1], [0.52, 0.895, 26, 2], [0.3, 0.95, 26, 1], [0.385, 0.955, 28, 0], [0.46, 0.95, 28, 2], [0.515, 0.955, 22, 1]];
const Hijo: React.FC<{ x: number; y: number; h: number }> = ({ x, y, h }) => {
  const camada = (src: string, mask: string) => <Img src={P(src)} style={{ position: "absolute", left: x, top: y, height: h, filter: "saturate(1.3) contrast(1.15) brightness(1.08)", maskImage: mask, WebkitMaskImage: mask }} />;
  return <>{camada("tinta/hijo-t2-0.png", "linear-gradient(transparent 60%, #000 64%, #000 78%, rgba(0,0,0,.25) 90%)")}{camada("tinta/hijo-nace-23.png", "linear-gradient(#000 61%, transparent 70%)")}
    {Q.map(([a, b, t, k], i) => <div key={i} style={{ position: "absolute", left: x + a * h, top: y + b * h, width: (t * h) / 900, height: (t * h) / 900, background: ["#35b6f2", "#7fe3ff", "#d6f7ff"][k], boxShadow: "0 3px 8px rgba(0,40,80,.55)" }} />)}</>;
};

const Capa: React.FC<{ c: C; deitada: boolean }> = ({ c: pedida, deitada: H }) => {
  const q = useCurrentFrame(), m = q % 2 === 1;
  const c: C = q >= 2 ? (pedida === "hijo" ? "tinta" : "hijo") : pedida;
  const linhas = c === "hijo" ? ["¿ES TU", "HIJO?"] : ["NO", "EXISTE"];
  return (
    <AbsoluteFill style={{ background: m ? "#000" : "#222", overflow: "hidden" }}>
      <style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`}</style>
      {m ? null : c === "hijo" ? <>
        <Fundo src="cen-cocina-hoy.jpg" pos="50% 40%" zoom={1.05} />
        {H ? <Luz x={1090} y={420} r={430} cor="rgba(150,225,255,.85)" /> : <Luz x={800} y={1080} r={680} cor="rgba(150,225,255,.85)" />}
        {H ? <Hijo x={862} y={170} h={680} /> : <Hijo x={335} y={600} h={1300} />}
        {H ? <Peca src="hoy-lee-1.png" x={390} y={176} h={1400} /> : <Peca src="hoy-lee-1.png" x={-66} y={905} h={2130} />}
      </> : <>
        <Fundo src="cen-cocina-1910.jpg" pos="50% 45%" zoom={1.05} />
        {H ? <Luz x={1080} y={430} r={420} cor="rgba(255,246,214,.98)" /> : <Luz x={800} y={1130} r={640} cor="rgba(255,246,214,.98)" />}
        {H ? <Peca src="tinta/jul-mano-t3-0.png" x={780} y={176} h={740} f="contrast(1.35) drop-shadow(0 0 5px #fff) drop-shadow(0 0 14px rgba(255,255,255,.9))" /> : <Peca src="tinta/jul-mano-t3-0.png" x={292} y={680} h={1250} f="contrast(1.35) drop-shadow(0 0 5px #fff) drop-shadow(0 0 14px rgba(255,255,255,.9))" />}
        {H ? <Peca src="bare-mesa-b.png" x={290} y={176} h={610} /> : <Peca src="bare-mesa-b.png" x={-150} y={930} h={1060} />}
      </>}
      {m ? null : H ? <Carta x={30} y={200} w={292} rot={-5} /> : <Carta x={34} y={446} w={390} rot={-5} ph={0.8} />}
      {m ? null : H ? <Seta x={c === "hijo" ? 1100 : 1130} y={24} w={88} rot={10} /> : <Seta x={c === "hijo" ? 800 : 830} y={c === "hijo" ? 436 : 500} w={c === "hijo" ? 118 : 130} rot={12} />}
      <div style={{ position: "absolute", left: 0, right: H ? 60 : 0, top: H ? 24 : 34, display: "flex", flexDirection: H ? "row" : "column", justifyContent: "center", alignItems: "center", gap: H ? 14 : 8 }}>
        {linhas.map((l) => <Pilula key={l} txt={l} fs={H ? 118 : 158} m={m} />)}
      </div>
    </AbsoluteFill>
  );
};

registerRoot(() => <>
  <Composition id="CapaV" component={Capa} durationInFrames={4} fps={30} width={1080} height={1920} defaultProps={{ c: "tinta" as C, deitada: false }} />
  <Composition id="CapaH" component={Capa} durationInFrames={4} fps={30} width={1280} height={720} defaultProps={{ c: "tinta" as C, deitada: true }} />
</>);
