// A BEIRA DO RIO de quem usa: o novelo da avó que fugiu e o gato que o persegue, a sopa da dona Nora, a caixa da mãe, o skate da Yuki, a amarelinha com o raio, o pombo que não percebe nada, a tartaruga de sempre.
import React from "react";
import { PI, V3, cl, rnd, sm } from "../v4/num";
import { GEO, INK, Seg, TM, Traco } from "../v4/malha";
import { Cx } from "../v4/mundo";
import { Gato } from "../v4/coisas";
import { Pombo } from "../v4/coisas-l1";
import { Bicicleta } from "../v4/cena11";
import { Tartaruga } from "./banheiro-vivo";
import { Pano, pinta } from "./pilar-vivo";
const Y = 3.12, LA = "#17a38f";
/** giz no chão: amarelinha com números, o raio dele, folha, marca de roda e a poça */
const chaoM = () => pinta("beira-chao", 2.6, 7, 190, (g) => { g.lineCap = g.lineJoin = "round"; const giz = (c: string, w: number, f: () => void) => { g.strokeStyle = c; for (const [o, d] of [[0.9, 0], [0.35, 0.012]]) { g.globalAlpha = o; g.lineWidth = w; g.save(); g.translate(d, d); g.beginPath(); f(); g.stroke(); g.restore(); } g.globalAlpha = 1; };
  g.fillStyle = "rgba(20,14,70,0.22)"; for (let i = 0; i < 26; i++) { g.beginPath(); g.ellipse(-1.2 + 2.4 * rnd(i * 3), -3.4 + 6.8 * rnd(i * 7), 0.03 + 0.05 * rnd(i), 0.02 + 0.03 * rnd(i * 5), rnd(i * 9) * 3, 0, 7); g.fill(); }
  g.strokeStyle = "rgba(20,14,70,0.25)"; g.lineWidth = 0.03; for (const x of [0.86, 0.95]) { g.beginPath(); g.moveTo(x, -3.4); g.bezierCurveTo(x - 0.3, -1, x + 0.2, 1, x - 0.1, 3.4); g.stroke(); }
  const q = 0.42, casas: [number, number][] = [[0, 0], [-0.5, 1], [0.5, 1], [0, 2], [-0.5, 3], [0.5, 3]]; g.save(); g.translate(0.2, -0.3); casas.forEach(([x, y], i) => { const X = x * q, V = 1.0 - y * q; giz(["#fff6dc", "#ffb3cf", "#9fe9dd"][i % 3], 0.024, () => g.rect(X - q / 2, V - q / 2, q, q)); g.fillStyle = "#fff6dc"; g.font = "700 0.26px 'Baloo 2', Fredoka, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(String(i + 1), X, V + 0.01); });
  giz("#ffe27a", 0.03, () => { g.moveTo(0.06, -1.05); g.lineTo(-0.1, -0.68); g.lineTo(0.03, -0.7); g.lineTo(-0.05, -0.38); g.lineTo(0.16, -0.8); g.lineTo(0.02, -0.78); g.closePath(); }); g.restore();
  g.fillStyle = "rgba(120,170,255,0.35)"; g.beginPath(); g.ellipse(-0.75, 1.9, 0.36, 0.2, 0.3, 0, 7); g.fill(); g.fillStyle = "rgba(255,255,255,0.5)"; g.beginPath(); g.ellipse(-0.84, 1.84, 0.12, 0.03, 0.3, 0, 7); g.fill();
  for (let i = 0; i < 18; i++) { g.save(); g.translate(-1.2 + 2.4 * rnd(i * 13), -3.4 + 6.8 * rnd(i * 17)); g.rotate(rnd(i) * 6); g.fillStyle = ["#d98a3a", "#8fbf4a", "#c65a3a"][i % 3]; g.beginPath(); g.ellipse(0, 0, 0.05, 0.022, 0, 0, 7); g.fill(); g.restore(); } });
/** `tt` = segundos do plano; `olha` = quanto o gato já largou o novelo para seguir os fios */
export const BeiraViva: React.FC<{ t: number; tt: number; /** ela já correu para a ponte: levou a caixa */ semMae?: boolean }> = ({ t, tt, semMae }) => { const rola = cl(tt / 1.7), nx = -33.05 - 0.5 * rola, nz = 11.95 + 0.62 * rola, olha = sm(1.0, 1.25, tt), pata = Math.max(0, Math.sin(t * 9)) * (1 - olha), vap = (i: number) => ((t * 0.5 + i / 3) % 1);
  const fio = Array.from({ length: 13 }, (_, i) => { const u = i / 12; return [-32.98 + (nx + 32.98) * u + 0.05 * Math.sin(u * 9 + 1) * Math.sin(PI * u), Y + 0.02 + (i ? 0 : 0.0), 11.76 + (nz - 11.76) * u + 0.07 * Math.sin(u * 7) * Math.sin(PI * u)] as V3; });
  return (<Traco.Provider value={0.01}><Pano p={[-32.7, Y + 0.006, 11.2]} w={2.6} h={7} m={chaoM()} rot={[-PI / 2, 0, 0]} />
    {fio.slice(1).map((b, i) => <Seg key={i} a={fio[i]} b={b} r={0.011} c={LA} />)}<group position={[nx, Y + 0.085, nz]} rotation={[0, 0.7, 0]}><group rotation={[rola * 7, 0, 0]}><TM geo={GEO.sph} c={LA} s={[0.17, 0.17, 0.17]} />{[0, 0.7, 1.4, 2.1].map((a) => <TM key={a} geo={GEO.torF} c="#0d7466" r={[a, a * 1.3, 0]} s={[0.172, 0.172, 0.1]} noOl />)}</group></group>
    <Gato p={[nx - 0.12, Y, nz + 0.36]} ry={2.75 - 1.5 * olha} s={0.95} t={t} sus={0.35 * pata} />
    <Tartaruga p={[-32.72, Y, 8.42 - 0.04 * tt]} ry={PI / 2} t={t} s={1.05} olha={0} />
    <Pombo p={[-34.02, 3.12 + 0.86, 13.05]} ry={1.5} s={0.55} t={t} palp={1} cab={[0.2, 0.35, 0.15]} incha={0.5} /><Pombo p={[-33.55, Y, 10.95]} ry={-0.4} s={0.5} t={t} cab={[0, 0.5 * Math.max(0, Math.sin(t * 7)), 0]} palp={0.1} c="#c9b9d8" seed={3} />
    <Bicicleta p={[-34.35, Y, 10.6]} ry={0.12} c="#ff5a8a" />
    {semMae ? null : <group position={[-33.5, Y, 9.35]} rotation={[0, 0.5, 0]}><Cx s={[0.42, 0.2, 0.22]} p={[0, 0.1, 0]} c="#e2352f" rd={0.02} /><Cx s={[0.43, 0.04, 0.23]} p={[0, 0.21, 0]} c="#a81f22" rd={0.012} /><Seg a={[-0.12, 0.23, 0]} b={[-0.12, 0.31, 0]} r={0.012} c="#ffc42e" /><Seg a={[0.12, 0.23, 0]} b={[0.12, 0.31, 0]} r={0.012} c="#ffc42e" /><Seg a={[-0.12, 0.31, 0]} b={[0.12, 0.31, 0]} r={0.018} c="#ffc42e" /><TM geo={GEO.cyl} c="#2f7df0" p={[0.36, 0.13, 0.06]} s={[0.1, 0.26, 0.1]} /><TM geo={GEO.cyl} c="#fff3dc" p={[0.36, 0.29, 0.06]} s={[0.085, 0.07, 0.085]} /></group>}
    <group position={[-33.45, Y, 10.2]} rotation={[0, 0.9, 0]}><Cx s={[0.2, 0.025, 0.62]} p={[0, 0.1, 0]} c="#ffc42e" rd={0.012} />{[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => <TM key={`${a}${b}`} geo={GEO.cyl} c="#ff5a8a" p={[a * 0.085, 0.045, b * 0.2]} r={[0, 0, PI / 2]} s={[0.085, 0.045, 0.085]} ol={0.7} />)}<Cx s={[0.08, 0.004, 0.14]} p={[0, 0.115, 0]} c="#4fd0ff" rd={0.002} noOl /></group>
    <group position={[-33.72, 3.72, 13.55]}><TM geo={GEO.cyl} c="#e2352f" p={[0, 0.07, 0]} s={[0.3, 0.16, 0.3]} /><TM geo={GEO.cyl} c="#c9d0e2" p={[0, 0.165, 0]} s={[0.31, 0.03, 0.31]} /><TM geo={GEO.sphM} c={INK} p={[0, 0.2, 0]} s={[0.05, 0.05, 0.05]} noOl />{[0, 1, 2].map((i) => { const u = vap(i); return <mesh key={i} position={[0.05 * Math.sin(t * 2 + i * 2), 0.24 + 0.34 * u, 0]} scale={(0.03 + 0.05 * u)}><sphereGeometry args={[1, 10, 8]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.16 * (1 - u) * Math.min(1, u * 6)} depthWrite={false} /></mesh>; })}</group>
    {Array.from({ length: 9 }, (_, i) => { const a = t * (0.5 + 0.3 * rnd(i)) + i * 2.1; return <mesh key={i} position={[-33.6 + 0.9 * Math.sin(a), 3.7 + 0.8 * rnd(i * 3) + 0.15 * Math.sin(a * 2.3), 9 + 5 * rnd(i * 7) + 0.4 * Math.cos(a * 0.8)]}><sphereGeometry args={[0.016 * (0.6 + 0.4 * Math.sin(a * 3)), 8, 6]} /><meshBasicMaterial color="#ffef9a" toneMapped={false} /></mesh>; })}
  </Traco.Provider>); };
