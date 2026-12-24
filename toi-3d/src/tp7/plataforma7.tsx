// A PLATAFORMA de sexta: o trem que chega de verdade (peças da serra), o relógio de poste, o alto-falante com a voz do marido dela, o broche.
// Coordenada do mundo; a cidade já desenha piso, cobertura, bancos e prédio da estação (`casaDe("estacao")`).
import { arte2 } from "../pecas/arte";
import { AltoFalante } from "../pecas/estacao/altofalante";
import { Broche } from "../pecas/avos/broche";
import { BancoEstacao } from "../pecas/estacao/banco";
import { RelogioColuna } from "../pecas/estacao/relogio";
import { FumacaTrem, VaporChao } from "../pecas/estacao/vapor";
import { Locomotiva, Vagao, VarandaVagao } from "../pecas/estacao/trem";
import React from "react";
import * as THREE from "three";
import { G, ell } from "../paint";
import { PI, V3, ease, mix, rnd, sm } from "../v4/num";
import { GEO, INK, Seg, TM, desenho, toonM } from "../v4/malha";
import { Cx } from "../v4/mundo";
import { Um } from "../cidade/lugares/casa-coisas";
import { Bolas, locomotiva, recuo, vagao } from "../cidade/lugares/serra-coisas";
import { BANCO_P, PISO_P, RELOGIO_P, TRILHO_X } from "./lugares7";

// ---------------- relógio de poste: duas faces de 0,9 m, sem número ----------------
const faceT = () => desenho("relogio7", 1, 1, 700, (g: G) => { g.fillStyle = "#fffdf4"; g.beginPath(); ell(g, 0, 0, 0.5, 0.5); g.fill(); g.strokeStyle = INK; g.lineCap = "round"; for (let i = 0; i < 60; i++) { const a = (i / 60) * 2 * PI, h = i % 5 === 0; g.lineWidth = h ? 0.03 : 0.01; g.beginPath(); g.moveTo(Math.sin(a) * 0.44, -Math.cos(a) * 0.44); g.lineTo(Math.sin(a) * (h ? 0.36 : 0.41), -Math.cos(a) * (h ? 0.36 : 0.41)); g.stroke(); } g.strokeStyle = "#ff8a3c"; g.lineWidth = 0.022; const a0 = (12 / 60) * 2 * PI; g.beginPath(); g.arc(0, 0, 0.47, a0 - PI / 2 - 0.05, a0 - PI / 2 + 0.05); g.stroke(); });
/** `min` = minutos depois das 16h (11,4 = quase 4h12): o ponteiro grande anda aos saltos de meio minuto e treme um quadro */
const Relogio7Hoje: React.FC<{ p?: V3; ry?: number; min: number; balanca?: number }> = ({ p = RELOGIO_P, ry = 0, min, balanca = 0 }) => { const m = Math.floor(min * 2) / 2, u = min * 2 - Math.floor(min * 2), am = ((m + 0.5 * ease("back", u / 0.05) - 0.5) / 60) * 2 * PI, ah = ((4 + min / 60) / 12) * 2 * PI;
  return (<group position={p} rotation={[0, ry, balanca]}><TM geo={GEO.cyl} c="#1f9e8f" p={[0, 0.12, 0]} s={[0.42, 0.24, 0.42]} /><Seg a={[0, 0, 0]} b={[0, 2.75, 0]} r={0.085} r2={0.07} c="#1f9e8f" />{[0.5, 1.6, 2.6].map((y) => <TM key={y} geo={GEO.tor} c="#ffc42e" p={[0, y, 0]} r={[PI / 2, 0, 0]} s={[0.24, 0.24, 0.6]} ol={0.6} />)}
    <group position={[0, 3.2, 0]}><TM geo={GEO.cyl} c="#1f9e8f" r={[PI / 2, 0, 0]} s={[1.0, 0.3, 1.0]} /><TM geo={GEO.sphL} c="#ffc42e" p={[0, 0.56, 0]} s={0.16} />{[0, PI].map((g) => <group key={g} rotation={[0, g, 0]}><mesh position={[0, 0, 0.152]} material={toonM("#ffffff", "soft", faceT())}><circleGeometry args={[0.44, 48]} /></mesh><group position={[0, 0, 0.17]} rotation={[0, 0, -ah]}><Cx c={INK} p={[0, 0.1, 0]} s={[0.055, 0.24, 0.02]} rd={0.008} noOl /></group><group position={[0, 0, 0.185]} rotation={[0, 0, -am]}><Cx c="#e8453b" p={[0, 0.15, 0]} s={[0.035, 0.36, 0.02]} rd={0.008} noOl /></group><TM geo={GEO.sphL} c={INK} p={[0, 0, 0.19]} s={0.06} noOl /></group>)}</group></group>); };

/** o banco dele e da senhora, de costas para o gramado (a cidade nova não tem banco ali) */
const Banco7Hoje: React.FC = () => (<group position={BANCO_P} rotation={[0, PI / 2, 0]}>{[-0.16, 0, 0.16].map((z) => <Cx key={z} s={[1.5, 0.05, 0.12]} p={[0, 0.45, z]} c="#c9793a" rd={0.012} />)}{[0.66, 0.84].map((y) => <Cx key={y} s={[1.5, 0.12, 0.05]} p={[0, y, -0.27]} c="#c9793a" rd={0.012} />)}{[-0.6, 0.6].map((x) => <React.Fragment key={x}><Cx s={[0.07, 0.44, 0.42]} p={[x, 0.22, -0.02]} c="#46416a" rd={0.012} /><Cx s={[0.07, 0.5, 0.06]} p={[x, 0.68, -0.31]} c="#46416a" rd={0.012} /></React.Fragment>)}</group>);

// ---------------- alto-falante: corneta azul no poste da cobertura; `fala` 0..1 solta ondas ----------------
const AltoFalante7Hoje: React.FC<{ p?: V3; ry?: number; fala?: number; t: number }> = ({ p = [-80.45, 3.7, -132], ry = 0.9, fala = 0, t }) => (<group position={p} rotation={[0, ry, 0]}><Seg a={[0, 0, -0.18]} b={[0, 0, 0.1]} r={0.05} c="#3a2f63" /><group rotation={[0.35, 0, 0]} scale={1 + 0.05 * fala * Math.sin(t * 22)}><TM geo={GEO.cone} c="#3d7be0" p={[0, 0, 0.28]} r={[-PI / 2, 0, 0]} s={[0.46, 0.5, 0.46]} /><TM geo={GEO.torF} c="#ffd23f" p={[0, 0, 0.53]} s={[0.48, 0.48, 1]} ol={0.6} />{fala > 0.05 ? [0, 1, 2].map((i) => { const u = (t * 0.9 + i / 3) % 1; return <mesh key={i} position={[0, 0, 0.7 + 0.9 * u]} scale={0.5 + 0.9 * u} material={toonM("#fff6c8", "soft", undefined, { op: 0.999 })}><torusGeometry args={[0.5, 0.012 * (1 - u) + 0.002, 8, 40]} /></mesh>; }) : null}</group></group>);
/** o broche da senhora: a foto dele, de quepe de ferroviário e bigode. Preso no peito (use em `cabeca`? não: ponha no mundo com `chest`) */
const brocheT = () => desenho("broche7", 1, 1, 420, (g: G) => { g.fillStyle = "#ffe9c4"; g.beginPath(); ell(g, 0, 0, 0.5, 0.5); g.fill(); g.fillStyle = "#3d5aa8"; g.beginPath(); ell(g, 0, 0.52, 0.36, 0.26); g.fill(); g.fillStyle = "#ffffff"; g.strokeStyle = INK; g.lineWidth = 0.025; g.beginPath(); ell(g, 0, 0.02, 0.25, 0.25); g.fill(); g.stroke(); g.fillStyle = INK; for (const x of [-0.09, 0.09]) { g.beginPath(); ell(g, x, 0.0, 0.03, 0.045); g.fill(); } g.fillStyle = "#6b5a8a"; g.beginPath(); g.moveTo(-0.15, 0.13); g.quadraticCurveTo(0, 0.05, 0.15, 0.13); g.quadraticCurveTo(0, 0.17, -0.15, 0.13); g.fill(); g.fillStyle = "#3d5aa8"; g.beginPath(); g.moveTo(-0.25, -0.12); g.lineTo(0.25, -0.12); g.lineTo(0.22, -0.32); g.lineTo(-0.22, -0.32); g.closePath(); g.fill(); g.stroke(); g.fillStyle = INK; g.fillRect(-0.27, -0.14, 0.54, 0.05); g.fillStyle = "#ffd23f"; g.beginPath(); ell(g, 0, -0.22, 0.05, 0.05); g.fill(); });
const Broche7Hoje: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r = [0, 0, 0], s = 0.12 }) => (<group position={p} rotation={r} scale={s}><TM geo={GEO.torF} c="#ffc42e" s={[1.05, 1.05, 1.6]} ol={0.5} /><mesh position={[0, 0, 0.03]} material={toonM("#ffffff", "soft", brocheT())}><circleGeometry args={[0.5, 40]} /></mesh></group>);

// ---------------- o trem: chega do norte de frente, para com a varanda do último vagão ao lado do banco, e vai embora de ré ----------------
/** z do nariz da locomotiva parada; meio da varanda (onde ele põe o pé) = [−74,5, 1,0, VARANDA_Z] */
export const NARIZ_Z = -114, VARANDA_Z = NARIZ_Z - recuo(3) - 3.6, DEGRAU: V3 = [-74.55, 0.98, VARANDA_Z];
/** nariz do trem dado há quanto tempo ele parou (`u` < 0 = ainda chegando, em segundos) e há quanto tempo saiu (`v`) */
export const chega = (u: number) => (u >= 0 ? NARIZ_Z : NARIZ_Z - 1.6 * u * u - 0.6 * -u), sai = (v: number) => (v <= 0 ? NARIZ_Z : NARIZ_Z - 0.9 * v * v - 0.3 * v);
const Fumaca7: React.FC<{ t: number; z: number; vapor: number; y: number }> = ({ t, z, vapor, y }) => <Bolas n={40} t={t} c="#f4efff" em={0.3} f={(i, tt) => { const p0 = 0.09, k = Math.floor(tt / p0) - i, u = tt - k * p0, s = vapor * (0.4 + 1.5 * sm(0, 2.4, u)) * (0.7 + 0.6 * rnd(k)) * sm(3.4, 1.8, u); return s < 0.03 ? null : [[TRILHO_X + 1.2 * u * (rnd(k * 3) - 0.5), y + 2.0 * u * (1 - 0.12 * u), z - 0.9 + 1.2 * u * (rnd(k * 5) - 0.5)], s]; }} />;
const Trem7Hoje: React.FC<{ t: number; z: number; vapor?: number }> = ({ t, z, vapor = 1 }) => { const and = Math.abs(z - NARIZ_Z) > 0.02 ? 1 : 0;
  return (<>{[locomotiva, vagao(3), vagao(6), vagao(9)].map((f, i) => <Um key={i} nome={i ? `vagao-${i * 3}` : "loco"} f={f} p={[TRILHO_X, 0.3 + 0.02 * and * Math.abs(Math.sin(t * 13 + i * 1.7)), z - recuo(i)]} ry={-PI / 2} rx={0} rz={0} />)}
    <Fumaca7 t={t} z={z} vapor={vapor} y={4.6} /></>); };
/** vapor baixo que cobre a plataforma quando ele para (ou sai) e abre devagar: `u` = segundos desde a batida; `abre` = quando começa a abrir no meio */
const Vapor7Hoje: React.FC<{ u: number; c?: V3; abre?: number }> = ({ u, c = [-75.5, PISO_P, -132], abre = 0.8 }) => u < 0 || u > 4 ? null : <>{Array.from({ length: 34 }, (_, i) => { const a = i * 2.4, r = 0.6 + 4.2 * Math.sqrt(rnd(i * 7)) * (0.5 + 0.6 * sm(0, 0.8, u)), ab = 1.9 * sm(abre, abre + 1.6, u), s = (0.7 + 1.0 * rnd(i * 3)) * sm(0, 0.35, u) * sm(3.9, 1.6 + rnd(i), u); return s < 0.03 ? null : <TM key={i} geo={GEO.sph} c={i % 3 ? "#ffffff" : "#ece6ff"} p={[c[0] + Math.cos(a) * (r + ab), c[1] + 0.35 + 0.8 * rnd(i * 5) + 0.35 * u, c[2] + Math.sin(a) * (r * 0.8 + ab)]} s={mix(0.6, 1, rnd(i)) * s} noOl />; })}</>;
void THREE;
/** arte 2: a peça de verdade no lugar da de hoje */
export const Relogio7: React.FC<{ p?: V3; ry?: number; min: number; balanca?: number }> = ({ p = RELOGIO_P, ...x }) => arte2() ? <RelogioColuna p={p} {...x} /> : <Relogio7Hoje p={p} {...x} />;
export const Banco7: React.FC = () => arte2() ? <group position={BANCO_P} rotation={[0, PI / 2, 0]}><BancoEstacao /></group> : <Banco7Hoje />;
/** boca da chaminé: metros atrás do nariz, metros acima do trilho */
const CHAM = [0.9, 3.75];
/** `y` = topo do trilho (0,75 na estação nova); `degrau` 0..1 desdobra o estribo da varanda para a plataforma */
export const Trem7: React.FC<{ t: number; z: number; vapor?: number; y?: number; degrau?: number }> = ({ t, z, vapor = 1, y = 0.75, degrau = 0 }) => { if (!arte2()) return <Trem7Hoje t={t} z={z} vapor={vapor} />; const and = Math.abs(z - NARIZ_Z) > 0.02 && Math.abs(z - NARIZ_Z - 0.75) > 0.02 ? 1 : 0;
  return (<>{[0, 1, 2, 3].map((i) => <group key={i} position={[TRILHO_X, y + 0.02 * and * Math.abs(Math.sin(t * 13 + i * 1.7)), z - recuo(i)]} rotation={[0, -PI / 2, 0]}>{i ? <Vagao cor={([0, 0, 1, 2] as const)[i]} t={t} /> : <Locomotiva roda={z} t={t} />}{i === 3 ? <VarandaVagao degrau={degrau} lado={1} /> : null}</group>)}<FumacaTrem p={[TRILHO_X, y + CHAM[1], z - CHAM[0]]} t={t} anda={5 * and} forca={vapor} /></>); };
export const Vapor7: typeof Vapor7Hoje = (x) => arte2() ? <VaporChao u={x.u} p={x.c ?? [-75.5, PISO_P, -132]} abre={x.abre} /> : <Vapor7Hoje {...x} />;
export const AltoFalante7: typeof AltoFalante7Hoje = (x) => (arte2() ? <AltoFalante {...x} /> : <AltoFalante7Hoje {...x} />);
export const Broche7: typeof Broche7Hoje = (x) => (arte2() ? <Broche {...x} /> : <Broche7Hoje {...x} />);
