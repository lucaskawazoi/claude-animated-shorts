// ECS11 · a capa (um quadro da cama, sem legenda): os dois de olhos abertos, o fio enganchado nas mãos dadas e a pergunta bordada na cobija-mapa.
import React from "react";
import { AbsoluteFill, Composition, registerRoot, staticFile } from "remotion";
import { CamaView, CH, CW, type Cama } from "./colcha";
const W = 690, CX = 516, CY = 640, S = 1080 / W;
const b = (txt: string, y: number, fs: number) => ({ txt, x: 516, y, fs, cor: "#12295f", borda: "#fff8dc" });
const c: Cama = { n: "cama-1b", fios: [{ de: 84, ate: 900, t0: 0, t1: 1, solta: 9 }], tinta: [{ fio: 0, cor: "rgba(120,160,215,.72)", lado: "norte" }], letras: [b("¿HOY QUÉ", 876, 136), b("PAÍS ES?", 1026, 158)] };
const Capa: React.FC = () => <AbsoluteFill style={{ background: "#120c08", overflow: "hidden" }}><style>{`@font-face { font-family: Baloo; src: url(${staticFile("fonts/Baloo2-800.woff2")}); font-weight: 800; }`}</style>
  <div style={{ position: "absolute", left: 0, top: 0, width: CW, height: CH, transformOrigin: "0 0", transform: `translate(${540 - CX * S}px, ${960 - CY * S}px) scale(${S})`, filter: "saturate(1.26) brightness(1.06) contrast(1.08)" }}><CamaView c={c} t={0.56} /></div>
  <div style={{ position: "absolute", left: 60, top: 1660, transform: "rotate(-3deg)", background: "#f2b81d", color: "#1a0f08", fontFamily: "Baloo", fontWeight: 800, fontSize: 72, lineHeight: 1, padding: "16px 30px 8px", borderRadius: 8, boxShadow: "0 10px 18px rgba(20,8,0,.45)" }}>MAPA REAL · 1846</div></AbsoluteFill>;
registerRoot(() => <Composition id="EdtEcs11Capa" component={Capa} durationInFrames={2} fps={30} width={1080} height={1920} />);
