// Capas alternativas do TP14 «E se TODO MUNDO soubesse que você é um ROBÔ… menos VOCÊ?» (Central, 25/12, 20h18): uma ideia só, rosto enorme, sem plateia. Sem letra nem número.
//   metade = meio menino, meio robô (metadeTeo: com o Teo vendo) · tampa = ele sorri sem saber, a cabeça aberta acende o rosto do Teo
// Foto: ALVO=src/pecas/capas/tp14.tsx COLS=2 src/pecas/estudio/ver.sh metade,tampa folha.jpg   (CHEIO=1 W=1920 H=1080 para a final)
import React from "react";
import * as THREE from "three";
import { Vivo } from "../../v4/palco";
import type { Cam, Ctx, Saida } from "../../v4/palco";
import { F, naCabeca, solve } from "../../v4/cena-util";
import type { PoseP } from "../../v4/cena-util";
import { PI, V3, mix } from "../../v4/num";
import { P0 } from "../../v4/util-l2";
import { Halo, emis } from "../../v4/coisas";
import { Sol } from "../../v4/luz";
import { desenho } from "../../v4/malha";
import { poeArte } from "../arte";
import { HEROI, TEO } from "../../elenco/gente";
import { mira } from "../../elenco/objetos-adultos";
import { Cano, Chapa, P, Parafuso, Torno, superficie } from "../formas";
import { Engrenagem, PortinhaNova } from "../ferro/robo";
import { Ambiente } from "../luz";

const seco: PoseP = { sweat: 0, tears: 0, shk: 0 };
/** ponto da cabeça por ângulo: `az` 0 = nariz, + = direita da tela; `el` + = testa */
const cab = (az: number, el: number, r = 0.5): V3 => [Math.sin(az) * Math.cos(el) * r, Math.sin(el) * r, Math.cos(az) * Math.cos(el) * r];
const NaPele: React.FC<{ az: number; el: number; r?: number; gira?: number; children: React.ReactNode }> = ({ az, el, r = 0.52, gira = 0, children }) => <group position={cab(az, el, r)} quaternion={mira(new THREE.Vector3(...cab(az, el)))}><group rotation={[0, 0, gira]}>{children}</group></group>;
const retang = (w: number, h: number): [number, number][] => [[-w, -h], [w, -h], [w, h], [-w, h]];
/** a metade de lata: casca, emenda com parafusos, olho de lente, sobrancelha de chapa, boca de grade acesa, janela de engrenagens na têmpora */
const MeiaLata: React.FC<{ olho?: string }> = ({ olho = "#56e6ff" }) => { const R = 0.522; return <>
  <P geo={superficie("capa14-casca", (u, v) => cab(u * 1.9, mix(-1.5, 1.5, v), R), 60, 60)} m="metalPintado" c="#c3d0e6" o={{ m: 0.7, gasto: 0.08, lasca: 0, mancha: 0.35, lado: THREE.DoubleSide }} />
  <Cano pts={Array.from({ length: 30 }, (_, i) => cab(0, mix(-1.5, 1.35, i / 29), R + 0.002))} d={0.026} m="aluminio" c="#eef3fb" o={{ m: 0.2 }} />
  {[-0.95, 0.42, 0.72].map((e, i) => <NaPele key={e} az={0.11} el={e} r={R}><Parafuso p={[0, 0, 0]} d={0.042} giro={i * 1.3 + 0.4} m="latao" c="#f0bc3a" /></NaPele>)}
  {/* nariz: cúpula de latão em cima da emenda, senão o dele vaza branco pela costura */}<NaPele az={0} el={-0.215} r={R + 0.03}><Parafuso p={[0, 0, 0]} d={0.1} giro={0.7} m="latao" c="#ffc93f" /></NaPele>
  {/* olho */}<NaPele az={0.4} el={0.03} r={R - 0.012}><Torno pts={[[0.088, 0], [0.128, 0], [0.132, 0.03], [0.118, 0.045], [0.098, 0.04], [0.088, 0.02]]} rd={0.006} r={[PI / 2, 0, 0]} m="aluminio" c="#f4f7fc" o={{ m: 0.2 }} /><mesh position={[0, 0, 0.018]} material={emis("#0b1330")}><circleGeometry args={[0.095, 40]} /></mesh><mesh position={[0, 0, 0.022]} material={emis(olho)}><ringGeometry args={[0.03, 0.08, 40]} /></mesh><mesh position={[0, 0, 0.023]} material={emis("#ffffff")}><circleGeometry args={[0.02, 24]} /></mesh></NaPele>
  {/* sobrancelha */}<NaPele az={0.42} el={0.4} r={R} gira={-0.18}><Chapa pts={retang(0.115, 0.027)} e={0.03} ch={0.005} rd={0.01} m="liso" c="#232c52" /></NaPele>
  {/* boca: a mesma curva do sorriso, de grade */}{[0.1, 0.21, 0.32, 0.43].map((a, i) => <NaPele key={a} az={a} el={-0.54 + 0.5 * a * a * 1.6} r={R} gira={0.55 * a * 1.6}><Chapa pts={retang(0.027, 0.05 - 0.006 * i)} e={0.012} ch={0.002} rd={0.004} m="liso" c="#101734" /><mesh position={[0, 0, 0.014]} material={emis(olho)}><planeGeometry args={[0.03, 0.066 - 0.012 * i]} /></mesh></NaPele>)}
  {/* têmpora aberta */}<NaPele az={0.98} el={-0.1} r={R - 0.02}><Torno pts={[[0.125, 0], [0.16, 0], [0.165, 0.03], [0.15, 0.045], [0.13, 0.04]]} rd={0.006} r={[PI / 2, 0, 0]} m="latao" c="#e6ad3a" /><mesh position={[0, 0, 0.022]} material={emis("#1b1440")}><circleGeometry args={[0.13, 40]} /></mesh><group position={[0, 0, 0.05]}><Engrenagem p={[-0.035, 0.03, 0]} r={0.085} n={12} e={0.022} furos={5} giro={0.2} /><Engrenagem p={[0.06, -0.055, 0.004]} r={0.055} n={9} e={0.02} furos={3} giro={0.5} m="cobre" c="#e08048" /></group></NaPele>
</>; };
/** fundo que divide o quadro: quente do lado do menino, azul-noite do lado do robô. `corte` em −1..1 da largura */
const Fundo: React.FC<{ k: string; a: [string, string]; b?: [string, string]; z?: number; w?: number; y?: number }> = ({ k, a, b, z = -3, w = 12, y = 1.4 }) => <mesh position={[0, y, z]}><planeGeometry args={[w, w * 0.6]} /><meshBasicMaterial toneMapped={false} fog={false} map={desenho(`capa14-${k}`, 2, 1.2, 512, (g) => { const G = (x0: number, x1: number, cx: number, [c0, c1]: [string, string]) => { const q = g.createRadialGradient(cx, 0, 0.02, cx, 0, 0.75); q.addColorStop(0, c0); q.addColorStop(1, c1); g.fillStyle = q; g.fillRect(x0, -0.6, x1 - x0, 1.2); }; if (b) { G(-1, 0, -0.1, a); G(0, 1, 0.1, b); } else G(-1, 1, 0, a); })} /></mesh>;

const metade = (o: { rosto: PoseP; ny?: number; nr?: number; dx?: number; cor?: string; /** o Teo assustado no lado laranja: alguém sabe */ teo?: boolean }) => (_c: Ctx): Saida => {
  const p = P0({ ...o.rosto, ...seco, ny: o.ny ?? 0, nr: o.nr ?? 0, np: 0.02, tu: 0.15 }), w = { pos: [0, 0, 0] as V3, ry: 0, k: 1 }, H = naCabeca(HEROI, solve(HEROI, p, w), [0, 0, 0]);
  const cam: Cam = { p: [o.dx ?? 0, H[1] + 0.02, 4.4], l: [o.dx ?? 0, H[1] + 0.09, 0], fov: 15.6 };
  return { arte: 2, cam, foco: H, faixa: 4, boke: 0, ao: 0.5, sat: 0.3, contraste: 0.1, vin: 0.12, luz: <><Ambiente a="rua" i={0.9} /><Sol alvo={H} r={1.6} dir={[-0.25, 0.65, 1]} i={2.2} amb={1.15} ceu="#e4e8ff" chao="#a99ac0" /><pointLight position={[1.1, H[1] + 0.2, -0.75]} color="#39c8ff" intensity={6} distance={4} /></>, nos: <>
    <Fundo k="racha" a={["#ffb43a", "#f0592b"]} b={["#1f56c4", "#070d2e"]} y={H[1]} z={-6} w={17} />
    <Vivo d={HEROI} at={() => ({ p, w })} t={3} t0={0} cam={cam.p} q={3072} seed={1} semMola vida={0} cabeca={<MeiaLata olho={o.cor} />} />
    <Halo p={[0.55, H[1] + 0.25, -0.9]} s={3.2} cam={cam.p} c="#4aa8ff" op={0.5} o={1} />
    {o.teo ? <Vivo d={TEO} at={() => ({ p: P0({ ...F.espanto, ...seco, gx: 0.8, gy: 0.1, ny: 0.4 }), w: { pos: [-1.56, -0.9, -3.2], ry: 0.35, k: 1 } })} t={3} t0={0} cam={cam.p} q={2048} seed={2} semMola vida={0} /> : null}</> };
};
const tampa = (_c: Ctx): Saida => {
  const p = P0({ ...F.esperanca, ...seco, mo: 0.35, mc: 1, mw: 0.85, te: 0.6, blush: 0.4, b0: 0.35, b1: 0.55, gx: -0.22, ny: 0.3, nr: 0.06, tu: 0.12 }), w = { pos: [0.42, 0, 0.7] as V3, ry: 0.1, k: 1 }, j = solve(HEROI, p, w), H = naCabeca(HEROI, j, [0, 0, 0]);
  const dir = new THREE.Vector3(-0.88, 0.16, 0.46).normalize(), qR = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().extractRotation(j.root)), z = dir.clone().applyQuaternion(j.qh).applyQuaternion(qR), pP = naCabeca(HEROI, j, dir.clone().multiplyScalar(0.533).toArray() as V3);
  const cam: Cam = { p: [0, H[1] + 0.05, 5.0], l: [0, H[1] + 0.1, 0], fov: 17 };
  const pT = P0({ ...F.espanto, ...seco, gx: 0.7, gy: 0.15, ny: 0.35, np: -0.05 });
  return { arte: 2, cam, foco: H, faixa: 5, boke: 0, ao: 0.5, sat: 0.3, contraste: 0.12, vin: 0.2, luz: <><Ambiente a="noite" i={0.5} /><Sol alvo={H} r={2.2} dir={[0.5, 0.7, 1]} i={1.7} amb={0.6} ceu="#aab4ff" chao="#5a4a88" cor="#fff0dc" /><pointLight position={[pP[0] - 0.45, pP[1] + 0.05, pP[2] - 0.25]} color="#ffb545" intensity={2.2} distance={3} /></>, nos: <>
    <Fundo k="noite" a={["#2f3f9a", "#0a1030"]} y={H[1]} />
    <Vivo d={HEROI} at={() => ({ p, w })} t={3} t0={0} cam={cam.p} q={3072} seed={1} semMola vida={0} />
    <group position={pP} quaternion={mira(z)}><group rotation={[0, 0, -1.5]} scale={[1, 1, 0.55]}><PortinhaNova s={0.235} giro={0.3} luz={1} abre={0.8} />
      {/* a beirada da pele em volta e o fundo aceso na frente da cabeça redonda: sem eles a portinha lê como relógio colado no rosto */}<Torno pts={[[0.235, 0.012], [0.262, 0.03], [0.288, 0.012], [0.3, -0.05], [0.235, -0.05]]} rd={0.008} r={[PI / 2, 0, 0]} m="liso" c="#fff3e2" rs={false} />
      <mesh position={[0, 0, -0.052]}><circleGeometry args={[0.225, 48]} /><meshBasicMaterial toneMapped={false} map={desenho("capa14-copo", 2, 2, 256, (g) => { const q = g.createRadialGradient(0, 0, 0.05, 0, 0, 1); q.addColorStop(0, "#ffb02e"); q.addColorStop(0.5, "#c04a2e"); q.addColorStop(1, "#1c0f38"); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); })} /></mesh></group></group><Halo p={[pP[0] - 0.1, pP[1], pP[2] + 0.3]} s={1.3} cam={cam.p} c="#ffc24a" op={0.22} o={3} />
    <Vivo d={TEO} at={() => ({ p: pT, w: { pos: [-0.98, -0.7, -0.7], ry: 0.4, k: 1 } })} t={3} t0={0} cam={cam.p} q={2048} seed={2} semMola vida={0} /></> };
};
const ID: Record<string, (c: Ctx) => Saida> = {
  metade: metade({ rosto: { ...F.esperanca, mo: 0.35, mc: 1, mw: 0.9, te: 0.6, b0: 0.45, b1: 0.45 } }),
  metadeTeo: metade({ rosto: { ...F.esperanca, mo: 0.35, mc: 1, mw: 0.9, te: 0.6, b0: 0.45, b1: 0.45 }, dx: -0.22, teo: true }),
  tampa,
};
export const estudio = (ids: string[]) => { poeArte(2); return ids.map((x) => { const f = ID[x.split("@")[0]]; if (!f) throw new Error("capa não existe: " + x); return { id: x, s: () => f({ t: 3, tt: 3, d: 6, f: 75 } as Ctx) }; }); };
