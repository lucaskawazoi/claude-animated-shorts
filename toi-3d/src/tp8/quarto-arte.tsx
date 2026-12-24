// O QUARTO DOS IRMÃOS (arte 2) na planta deste filme. São as MESMAS peças do quarto único (`pecas/quarto`), postas onde o TP8 já filmou: a cama da Lia encostada na parede da direita, perto da porta que dá no corredor.
// Por que a planta muda: o filme mora na linha quarto → corredor → banheiro (z cresce), e no quarto único a porta fica na parede da esquerda.
import React from "react";
import * as THREE from "three";
import { PI, V3, cl, mix, rnd } from "../v4/num";
import { Ciscos } from "../v4/efeitos";
import type { Hora } from "../v4/quarto";
import { Caixa, Cano, Chapa, P, Parafuso, superficie } from "../pecas/formas";
import { mat } from "../pecas/materia";
import { CE, CLI, HoraQ, JN, S6 } from "../pecas/quarto/medidas";
import { Assoalho, LuzDaJanela, ParedeQ, TINTA, Teto } from "../pecas/quarto/sala";
import { CamaDele, retalhosT } from "../pecas/quarto/cama-dele";
import { CamaDaLia } from "../pecas/quarto/cama-dela";
import { Colcha, Corpo } from "../pecas/quarto/colcha";
import { CortinaQ, JanelaQ, VaraoQ } from "../pecas/quarto/janela";
import { Mesinha, VasoAvo } from "../pecas/quarto/mesinha";
import { GuardaQ } from "../pecas/quarto/guarda";
import { BrinquedosQ, TapeteQ } from "../pecas/quarto/chao";
import { LustreQ, PrateleiraQ, RabiscoQ } from "../pecas/quarto/prateleira";
import { VistaQ } from "../pecas/quarto/quarto";

const HQ: Record<Hora, HoraQ> = { aurora: "madruga", manha: "manha", dia: "manha", tarde: "tarde", noite: "noite" };
// Aqui é três da manhã com a cidade apagada: a noite deste filme é mais funda que a do quarto único (só vale dentro do TP8)
Object.assign(TINTA.noite, { par: "#8c90ea", chao: "#a8a0ea", teto: "#8f92e6" });
/** parede do fundo, meia largura, parede da porta; janela [x, y, largura, altura]; alto do colchão dele e meio da cama */
const ZF = -1.7, MW = 2.2, ZP = 2.2, J8 = [1.15, 1.42, 1.1, 1.2] as const, YC = 0.52, EU8: V3 = [-1.05, YC - CE.y, -1.12];
/** meio da cama da Lia no chão e alto do colchão dela no filme */
const LI8: V3 = [1.62, 0, 0.85], YL = 0.42;
/** ela deitada: tronco, duas pernas */
const DEITADA: Corpo[] = [[0, -0.3, 0, 0.08, 0.17, 0.17], [-0.07, 0.1, -0.09, 0.5, 0.075, 0.11], [0.07, 0.1, 0.08, 0.46, 0.075, 0.11]];
/** colcha jogada para o lado: um monte só, perto do pé */
const JOGADA: Corpo[] = [[-0.16, 0.34, 0.2, 0.52, 0.13, 0.13], [0.05, 0.5, 0.26, 0.3, 0.09, 0.07]];

export const CamaLia8: React.FC<{ corpo?: number; colcha?: boolean }> = ({ corpo = 0, colcha = true }) => (<group position={[LI8[0], YL - CLI.y, LI8[2]]} rotation={[0, PI / 2, 0]}><group position={[-CLI.p[0], 0, -CLI.p[2]]}><CamaDaLia semCob={!colcha} cs={corpo > 0.5 ? DEITADA : JOGADA} puxa={corpo > 0.5 ? 0 : 0.36} /></group></group>);

/** o baú de brinquedo embaixo da janela: é nele que o menino sobe para olhar a rua. Feito de tábua de engradado, uma de cada cor; a tampa tem dois pés gastos, um do lado do outro (os dele) e um par menor (os dela) */
const BAU: V3 = [1.32, 0, -1.42], T0 = { gasto: 1, lasca: 0.34, sob: "#e6b87e", mancha: 0.8 };
export const Bau: React.FC = () => (<group position={BAU}>
  {[0, 1, 2].map((i) => <Caixa key={i} s={[0.84, 0.098, 0.022]} p={[0.002 * (i - 1), 0.085 + i * 0.103, 0.178]} r={[0, 0, 0.004 * (rnd(i * 7) - 0.5)]} rd={0.004} m="madeiraPintada" c={["#ff9a3c", "#ffb14a", "#f98a34"][i]} o={{ ...T0, eixo: 0, sem: i * 0.31 }} />)}{[-1, 1].map((k) => [0, 1, 2].map((i) => <Caixa key={`${k}${i}`} s={[0.022, 0.098, 0.36]} p={[k * 0.409, 0.085 + i * 0.103, 0]} rd={0.004} m="madeiraPintada" c={["#f98a34", "#ff9a3c", "#ffb14a"][i]} o={{ ...T0, eixo: 2, sem: i * 0.2 + k * 0.1 }} />))}
  {[-1, 1].map((k) => <React.Fragment key={k}><Caixa s={[0.052, 0.33, 0.02]} p={[k * 0.386, 0.185, 0.196]} rd={0.004} m="madeiraPintada" c="#d9542e" o={{ ...T0, eixo: 1, poeira: 1 }} />{[0.075, 0.185, 0.295].map((y, i) => <Parafuso key={y} p={[k * 0.386, y, 0.207]} d={0.011} m="latao" c="#d9a441" giro={i * 0.9 + k} />)}<Caixa s={[0.07, 0.034, 0.07]} p={[k * 0.37, 0.017, 0.15]} rd={0.006} m="madeira" c="#a5642e" /><Cano pts={[[k * 0.421, 0.2, -0.07], [k * 0.452, 0.178, -0.05], [k * 0.456, 0.165, 0], [k * 0.452, 0.178, 0.05], [k * 0.421, 0.2, 0.07]]} d={0.017} m="corda" c="#e7c78c" /></React.Fragment>)}
  <Caixa s={[0.89, 0.026, 0.42]} p={[0, 0.366, 0]} r={[0, 0, 0.003]} rd={0.007} m="madeiraPintada" c="#ffc56a" o={{ ...T0, eixo: 0, gasto: 1.2 }} />{[[-0.21, 0.02, 0.05, 1], [-0.11, 0.0, -0.04, 1], [0.17, 0.06, 0.12, 0.74], [0.245, 0.05, 0.02, 0.74]].map(([x, z, r, k], i) => <mesh key={i} position={[x, 0.3797, z]} rotation={[-PI / 2, 0, r]} scale={[0.042 * k, 0.085 * k, 1]} material={mat("madeira", "#dba566", { op: 0.55, gasto: 0 })} renderOrder={2} receiveShadow><circleGeometry args={[1, 28]} /></mesh>)}
  <Chapa pts={[[-0.03, -0.045], [0.03, -0.045], [0.034, 0.02], [0, 0.046], [-0.034, 0.02]]} furos={[[[-0.006, -0.026], [0.006, -0.026], [0.004, 0.004], [-0.004, 0.004]]]} e={0.006} p={[0, 0.3, 0.192]} m="latao" c="#e0ad48" /></group>);

export type Quarto8P = { t: number; hora?: Hora; corpo?: number; colcha?: boolean; fora?: React.ReactNode; amassa?: number; cortina?: number; janela?: number; semLia?: boolean; semEdre?: boolean; semCama?: boolean; semMesa?: boolean };
export const Quarto2: React.FC<Quarto8P> = ({ t, hora: h0 = "noite", corpo, colcha = true, fora, cortina = 1, janela = 0, semLia, semEdre, semCama, semMesa }) => { const hora = HQ[h0], [jx, jy, jw, jh] = J8;
  // ponytail: quem chama sem `corpo` está no corredor olhando pela porta; ali não vale a segunda luz com sombra nem o que a porta esconde. Se um plano pedir, passa `corpo`.
  const longe = corpo === undefined && !semEdre && hora === "noite";
  return (<>
    <group position={[0, -0.007, 0]}><Assoalho hora={hora} /></group><Teto hora={hora} />
    <group position={[0, 0, ZF]}><ParedeQ x0={-MW} x1={MW} vao={[jx, jy, jw, jh]} hora={hora} /></group>
    <group position={[-MW, 0, 0]} rotation={[0, PI / 2, 0]}><ParedeQ x0={-ZP} x1={-ZF} hora={hora} /></group><group position={[MW, 0, 0]} rotation={[0, -PI / 2, 0]}><ParedeQ x0={ZF} x1={ZP} hora={hora} /></group>
    <JanelaQ p={[jx, jy, ZF]} w={jw} h={jh} hora={h0} t={t} aberta={janela} cortina={0} vazada />{fora ?? <group position={[jx - JN.x, 0, ZF - S6.z]}><VistaQ hora={hora} /></group>}
    {cortina > 0.01 ? <group position={[jx, jy, ZF]}><VaraoQ w={jw} /><group position={[0, 0.82, 0.15]}>{[-1, 1].map((k) => <group key={k} position={[k * (jw / 2 + 0.26), 0, 0]}><CortinaQ k={k as 1 | -1} w={jw} t={t} vento={0.25 * janela} abre={0.42} hora={hora} janela={{ w: jw, h: jh, aberta: janela }} /></group>)}</group></group> : null}
    {semCama ? null : <group position={[EU8[0] - CE.p[0], EU8[1], EU8[2] - CE.p[2]]}><CamaDele semCob={semEdre} /></group>}
    {semLia ? null : <CamaLia8 corpo={corpo} colcha={colcha} />}
    <group position={[-1.22, 1.8, ZF + 0.13]}><PrateleiraQ /></group><group position={[-0.42, -0.006, 0.2]} scale={[1, 0.7, 1]}><TapeteQ /></group>
    {semMesa ? null : <><Mesinha p={[0.3, -0.065, -1.4]} /><VasoAvo p={[0.24, 0.56, -1.47]} /></>}
    {longe ? null : <>{/* a face de dentro da parede da porta: some quando a câmera está do lado de fora */}<group position={[0, 0, ZP - 0.012]} rotation={[0, PI, 0]}><ParedeQ x0={-MW} x1={MW} vao={[0, 1.001, 0.9, 2]} rod={[]} semSanca hora={hora} /></group><Bau /><group position={[-0.02, 0, -1.02]}><BrinquedosQ /></group><group position={[0, 0, 0.45]} rotation={[0, PI, 0]}><group position={[MW - S6.w / 2, 0, -1.75]}><GuardaQ /></group></group><LustreQ p={[-0.15, S6.h, 0.2]} />
      <RabiscoQ k={0} p={[MW - 0.02, 1.32, 0.45]} ry={-PI / 2} rz={-0.05} s={0.3} /><RabiscoQ k={1} p={[MW - 0.02, 1.5, 0.95]} ry={-PI / 2} rz={0.06} /><RabiscoQ k={2} p={[MW - 0.02, 1.16, 1.32]} ry={-PI / 2} rz={-0.04} s={0.3} /><RabiscoQ k={1} p={[0.28, 1.62, ZF + 0.02]} rz={0.04} />
      <group position={[jx - JN.x * (jw / JN.w), jy - JN.y, ZF - S6.z]} scale={[jw / JN.w, 1, 1]}><LuzDaJanela hora={hora} k={hora === "noite" ? 0.28 : 1} /></group><Ciscos p={[0.6, 1, -0.4]} s={[1.9, 1.9, 1.9]} t={t} n={34} k={0.018} c={hora === "noite" ? "#d5dcff" : "#fff0c0"} op={0.7} /></>}</>); };

/** a cama dele solta, com a origem no chão embaixo do meio dela */
export const Cama2: React.FC = () => <group position={[-CE.p[0], YC - CE.y, -CE.p[2]]}><CamaDele semCob /></group>;

/** o edredom dele quando a cena traz o seu: o mesmo recado do `Edredom` da v4 (elipse em `p`, `w` × `h` × `d`), virado colcha que cai na cama e marca quem está embaixo. Acima do colchão, sobe com `p` (pano no ar) */
export const Edredom2: React.FC<{ p: V3; w?: number; h?: number; d?: number; lado?: 1 | -1; ry?: number }> = ({ p, w = 1.25, h = 0.4, ry = 0 }) => { const cx = p[0] - EU8[0], voa = Math.max(0, p[1] - h / 2 - YC), topo = p[1] + h / 2 - YC - voa, a = cx - 0.24 * w, b = cx + 0.24 * w, s = -(p[2] - EU8[2]), k = Math.sin(ry) * 0.24 * w, alto = topo - 0.05;
  const cs: Corpo[] = alto < 0.12 ? [] : [[s - k, a, s + k, b, mix(0.13, 0.2, cl((alto - 0.12) / 0.13)), alto * 1.12]];
  return (<group position={[EU8[0], YC + voa, EU8[2]]} rotation={[0, PI / 2, 0]}><Colcha p={[0, 0, 0]} cs={cs} z0={Math.max(-0.86, cx - w / 2 + 0.04)} z1={CE.L / 2 - 0.04} W={CE.W / 2} Q={0.13} mapa={retalhosT()} tam={[1.36, 1.53]} forro="#ffe4b0" sem={2} /></group>); };

/** o cobertor em volta de quem está sentado: a mesma forma da `Manta` da v4, em pano grosso com barra */
export const Manta2: React.FC<{ p: V3; ry?: number; s?: number; sobe?: number; t?: number }> = ({ p, ry = 0, s = 1, sobe = 1, t = 0 }) => { const q = Math.round(sobe * 60) / 60, rs = Math.round(6 * Math.sin(t * 1.6)) / 6;
  const [g, gb] = React.useMemo(() => { const yT = mix(0.3, 0.6, q), f = (u: number, v: number, e = 0): V3 => { const th = (u - 0.5) * PI * 2, fr = Math.max(0, Math.cos(th)), r = mix(mix(0.25, 0.165, q), 0.36, v ** 0.72), jo = 0.2 * fr ** 2.2 * Math.exp(-(((v - 0.4) / 0.36) ** 2)) + 0.1 * fr ** 3 * v, dob = 0.026 * Math.sin(th * 9 + 1.2 * Math.sin(th * 2)) * v ** 1.2 + 0.006 * Math.sin(th * 23 + 5 * v) * v, gomo = 0.013 * Math.min(1, (Math.abs(Math.sin(th * 5)) * Math.abs(Math.sin(v * PI * 4))) ** 0.42), R2 = r + jo + dob + 0.008 * rs * (1 - v) + gomo * cl(v * 12) - e; return [Math.sin(th) * R2, mix(yT + 0.05 * fr * (1 - q) + 0.02 * Math.cos(th * 2), 0.012, v) + 0.03 * fr ** 2 * Math.sin(PI * v), Math.cos(th) * R2]; };
    const NU = 200, NV = 72, pos: number[] = [], uv: number[] = [], ix: number[] = []; for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) { pos.push(...f(1 - i / NU, j / NV)); uv.push((i / NU) * 1.6, 1 - (j / NV) * 0.5); if (i < NU && j < NV) { const a = j * (NU + 1) + i; ix.push(a, a + NU + 1, a + 1, a + 1, a + NU + 1, a + NU + 2); } }
    const m = new THREE.BufferGeometry(); m.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); m.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); m.setIndex(ix); m.computeVertexNormals(); const borda = (v: number, d: number) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 60 }, (_, i) => new THREE.Vector3(...f(i / 60, v))), true), 160, d, 10, true); return [m, [borda(0, 0.021), borda(1, 0.011)]] as const; }, [q, rs]);
  React.useEffect(() => () => { g.dispose(); gb.forEach((x) => x.dispose()); }, [g, gb]);
  const mapa = retalhosT(); mapa.wrapS = mapa.wrapT = THREE.RepeatWrapping;
  return (<group position={p} rotation={[0, ry, 0]} scale={s}><P geo={g} m={mat("algodao", "#ffffff", { map: mapa, uv: [2, 1.1], varia: 0.1, gasto: 0.1, lado: THREE.DoubleSide })} />{gb.map((x, i) => <P key={i} geo={x} m="algodao" c="#ffd23f" o={{ m: 0.1, gasto: 0.35 }} />)}</group>); };

/** a manta de retalhos esticada debaixo do caderno (as folhas da lista, de perto): 2 × 1,4 m, com gomo e dobra */
export const PanoMesa: React.FC = () => { const mapa = retalhosT(); mapa.wrapS = mapa.wrapT = THREE.RepeatWrapping; return <P p={[0, -0.03, 0]} r={[0, 0.2, 0]} geo={superficie("tp8-pano-mesa", (u, v) => { const x = (u - 0.5) * 2, z = (0.5 - v) * 1.4, m = Math.exp(-((x * x) / 0.12 + (z * z) / 0.05)); return [x, 0.009 * Math.min(1, (Math.abs(Math.sin((x * PI) / 0.17)) * Math.abs(Math.sin((z * PI) / 0.17))) ** 0.4) * (1 - 0.8 * m) + (1 - m) * (0.012 * Math.sin(x * 7 + 2 * Math.sin(z * 5)) + 0.006 * Math.sin(z * 19 + x * 6)), z]; }, 160, 110)} m={mat("algodao", "#ffffff", { map: mapa, uv: [2 / 1.36, 1.4 / 1.53], varia: 0.1, gasto: 0.1, lado: THREE.DoubleSide })} />; };
