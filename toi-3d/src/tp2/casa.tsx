// TP2 · a cozinha da avó neste episódio: a mesma da v4 + fogão, o retângulo claro no papel de parede (faltou um retrato ali) e gente sentada à mesa.
import React from "react";
import { Cam, Ctx, Saida } from "../v4/palco";
import { P, PoseP, World } from "../v4/cena-util";
import { Cozinha, CozP, Hora, LuzCozinha, MESA } from "../v4/lugar-cozinha";
import { GEO, TM, toonM } from "../v4/malha";
import { emis } from "../v4/coisas";
import { Cx } from "../v4/mundo";
import { PI, V3 } from "../v4/num";
export { MESA };
/** fogão de quatro bocas na parede do fundo, à direita; `fogo` = chama azul */
export const FOGAO: V3 = [1.62, 0, -1.68];
export const Fogao: React.FC<{ t: number; fogo?: number; panela?: boolean; p?: V3; ry?: number }> = ({ t, fogo = 1, panela = true, p = FOGAO, ry = 0 }) => (<group position={p} rotation={[0, ry, 0]}><Cx s={[0.74, 0.74, 0.56]} c="#fff3df" p={[0, 0.37, 0]} rd={0.04} /><Cx s={[0.56, 0.34, 0.03]} c="#3a3560" p={[0, 0.3, 0.28]} rd={0.03} /><Cx s={[0.42, 0.03, 0.05]} c="#e8483f" p={[0, 0.52, 0.31]} rd={0.012} />{[-0.24, -0.08, 0.08, 0.24].map((x, i) => <TM key={x} geo={GEO.cyl} c={["#e8483f", "#ffc42e", "#1fb7a4", "#4fb4ff"][i]} p={[x, 0.64, 0.29]} r={[PI / 2, 0, 0]} s={[0.07, 0.04, 0.07]} />)}<Cx s={[0.76, 0.05, 0.58]} c="#5b6488" p={[0, 0.76, 0]} rd={0.015} />
  {fogo > 0 ? Array.from({ length: 8 }, (_, i) => { const a = (i * PI) / 4; return <mesh key={i} geometry={GEO.mecha} material={emis("#5fc0ff")} position={[-0.16 + Math.cos(a) * 0.08, 0.815, 0.02 + Math.sin(a) * 0.08]} scale={[0.03, 0.06 + 0.012 * Math.sin(t * 20 + i), 0.03]} />; }) : null}
  {panela ? <group position={[-0.16, 0.84, 0.02]}><TM geo={GEO.cyl} c="#e8483f" p={[0, 0.09, 0]} s={[0.32, 0.18, 0.32]} /><TM geo={GEO.cyl} c="#8f2438" p={[0, 0.178, 0]} s={[0.29, 0.01, 0.29]} noOl /><Cx s={[0.26, 0.03, 0.05]} c="#3a2440" p={[0.27, 0.14, 0]} rd={0.015} />{[0, 1, 2].map((i) => { const u = (t * 0.55 + i / 3) % 1; return <mesh key={i} geometry={GEO.sphL} material={toonM("#ffffff", "soft", undefined, { op: Math.round((0.5 * (1 - u)) * 10) / 10 })} position={[0.05 * Math.sin(t * 2 + i * 2), 0.24 + u * 0.4, 0]} scale={0.06 + 0.1 * u} />; })}</group> : null}</group>);
/** o lugar claro onde já houve um quadro: um prego e um retângulo que o sol não desbotou */
export const Falta: React.FC<{ p?: V3 }> = ({ p = [0.18, 1.42, -1.992] }) => (<group position={p}><mesh><planeGeometry args={[0.36, 0.27]} /><meshBasicMaterial color="#fff6dc" transparent opacity={0.6} depthWrite={false} /></mesh><TM geo={GEO.cyl} c="#7f86a8" p={[0, 0.16, 0.012]} r={[PI / 2, 0, 0]} s={[0.014, 0.03, 0.014]} ol={0.3} /></group>);
/** a cozinha deste episódio */
export const Coz: React.FC<Omit<CozP, "hora"> & { hora?: Hora; semFalta?: boolean; semFogao?: boolean }> = ({ hora = "manha", semFalta, semFogao, children, ...r }) => <Cozinha hora={hora} {...r}>{semFalta ? null : <Falta />}{semFogao ? null : <Fogao t={r.t} />}{children}</Cozinha>;
/** plano na cozinha já com a luz da hora */
export const naCoz = (c: Ctx, cam: Cam, nos: React.ReactNode, o: Partial<Saida> & { hora?: Hora; r?: number; alvo?: V3; k?: number; coz?: Partial<CozP> & { semFalta?: boolean; semFogao?: boolean } } = {}): Saida => { const { hora = "manha", r, alvo, k, coz, ...s } = o; return { cam, luz: <LuzCozinha hora={hora} alvo={alvo ?? cam.l} r={r} k={k} />, nos: <Coz t={c.t} cam={cam.p} hora={hora} {...coz}>{nos}</Coz>, ...s }; };
/** sentado de frente para a câmera (+z) atrás da mesa: só o tronco aparece. `y` = altura do assento */
export const atrasMesa = (x: number, y: number, ry = 0, z = -0.52): World => ({ pos: [x, y, z], ry });
export const PES: PoseP = P({ f0: [0.02, 0.4, 0.45], f1: [0.02, 0.4, 0.45] });
/** xícara com pires; a avó sempre põe duas: a dela (vermelha) e a do avô (azul) */
export const Xicara: React.FC<{ p: V3; c?: string; ry?: number; cheia?: boolean; s?: number }> = ({ p, c = "#e8483f", ry = 0, cheia = true, s = 1 }) => (<group position={p} rotation={[0, ry, 0]} scale={s}><TM geo={GEO.cyl} c="#ffffff" p={[0, 0.006, 0]} s={[0.15, 0.012, 0.15]} ol={0.35} /><TM geo={GEO.cyl} c={c} p={[0, 0.05, 0]} s={[0.092, 0.08, 0.092]} ol={0.4} /><TM geo={GEO.tor} c={c} p={[0.056, 0.05, 0]} s={[0.05, 0.05, 0.12]} ol={0.35} />{cheia ? <mesh position={[0, 0.0905, 0]} rotation={[-PI / 2, 0, 0]}><circleGeometry args={[0.041, 24]} /><meshBasicMaterial color="#5a3420" /></mesh> : null}</group>);
/** as duas xícaras no lugar de sempre, à direita da mesa */
export const DuasXicaras: React.FC<{ minha?: boolean }> = ({ minha = true }) => <>{minha ? <Xicara p={[0.62, MESA, 0.02]} /> : null}<Xicara p={[0.84, MESA, 0.1]} c="#2f6fc9" ry={-0.5} /></>;
