// TP2 · o ônibus por dentro, de quem anda nele todo dia: bancos remendados, alças que balançam, a janela do outro lado com a cidade e os fios passando, a mochila esquecida.
// Ao lado da Lia vai o peixe da turma, no saquinho, com mais medo que todo mundo: ele olha para ela e segue o desenho.
import React from "react";
import * as THREE from "three";
import { G } from "../paint";
import { V3, cl, mix, rnd } from "../v4/num";
import { GEO, INK, Seg, TM, desenho, toonM } from "../v4/malha";
import { JAN } from "../v4/coisas-10";
import { Cx } from "../v4/mundo";

const PI = Math.PI, BOX = new THREE.BoxGeometry(1, 1, 1);
const SACO = new THREE.MeshBasicMaterial({ color: "#a9e4ff", transparent: true, opacity: 0.13, depthWrite: false, fog: false }), AGUA = new THREE.MeshBasicMaterial({ color: "#58b8ff", transparent: true, opacity: 0.2, depthWrite: false, fog: false });

/** o peixe da turma. `olha` = para onde ele vira o olho (−1 esquerda … +1 direita; y idem); `calma` 0..1 = perdeu o medo */
export const Peixe: React.FC<{ t: number; p: V3; olha?: [number, number]; calma?: number }> = ({ t, p, olha = [0, 0], calma = 0 }) => { const b = 0.14 * Math.sin(t * 3.3) + 0.05 * Math.sin(t * 7.1), tr = (1 - calma) * 0.006 * Math.sin(t * 55), y = 0.008 * Math.sin(t * 4), R = 0.17, eye = mix(0.098, 0.082, calma);
  return (<group position={p} rotation={[0, 0, b]}><Seg a={[0, 0.02, 0]} b={[0, -0.13, 0]} r={0.008} c="#ff6f9a" noOl /><TM geo={GEO.cone} c="#c9efff" p={[0, -0.12, 0]} s={[0.1, 0.09, 0.06]} noOl /><TM geo={GEO.sphL} c="#ff6f9a" p={[0, -0.145, 0]} s={[0.07, 0.03, 0.05]} noOl />
    <group position={[0, -0.32, 0]} rotation={[0, 0, -0.7 * b]}><mesh geometry={GEO.torF} position={[0, 0, 0]} scale={[R * 2.06, R * 2.2, 0.12]}><meshBasicMaterial color={INK} fog={false} /></mesh>
      <group position={[tr, -0.01 + y, 0.01]}><TM geo={GEO.sph} c="#ff9a2e" s={[0.19, 0.15, 0.1]} ol={0.5} /><TM geo={GEO.cone} c="#ffb95a" p={[-0.115, 0, -0.005]} r={[0, 0, -PI / 2 + 0.3 * Math.sin(t * 14)]} s={[0.12, 0.08, 0.04]} ol={0.5} /><TM geo={GEO.cone} c="#ffb95a" p={[0.0, 0.085, 0]} r={[0, 0, 0.5]} s={[0.07, 0.06, 0.03]} noOl />{[-1, 1].map((l) => <TM key={l} geo={GEO.sphL} c="#fff3dc" p={[-0.03 * l, -0.005, 0.044]} s={[0.012, 0.09, 0.012]} noOl />)}
        {[0.012, 0.088].map((x, i) => <group key={i} position={[x, 0.032, 0.05]}><TM geo={GEO.sph} c="#ffffff" s={[eye * 0.82, eye, 0.04]} ol={0.35} /><mesh geometry={GEO.sphL} material={toonM(INK)} position={[0.019 * olha[0], 0.02 * olha[1], 0.02]} scale={[mix(0.022, 0.042, calma), mix(0.022, 0.05, calma), 0.012]} /></group>)}
        <TM geo={GEO.sphL} c="#5a1f36" p={[0.052, -0.04, 0.052]} s={[mix(0.02, 0.045, calma), mix(0.03 + 0.012 * Math.abs(Math.sin(t * 9)), 0.014, calma), 0.012]} noOl /></group>
      <mesh geometry={GEO.sph} material={SACO} scale={[R * 2, R * 2.14, 0.2]} renderOrder={5} /><mesh geometry={GEO.hemi} material={AGUA} rotation={[PI, 0, -b * 0.6]} position={[0, 0.03, 0]} scale={[R * 1.92, R * 2.3, 0.18]} renderOrder={5} />
      {[0, 1, 2].map((i) => { const u = (t * 0.9 + i / 3) % 1; return <TM key={i} geo={GEO.sphL} c="#e8fbff" p={[0.075 + 0.012 * Math.sin(t * 8 + i), -0.03 + 0.1 * u, 0.07]} s={0.016 * (1 - 0.3 * u)} noOl />; })}<Seg a={[-0.11, 0.075, 0.1]} b={[-0.075, 0.115, 0.1]} r={0.009} c="#ffffff" noOl /></group></group>); };

/** vai dentro do <Onibus>. `peixe` = olhar do peixe; `calma` = ele parou de tremer; `semPeixe` quando a câmera olha de dentro para fora */
export const OnibusVivo: React.FC<{ t: number; peixe?: [number, number]; calma?: number; semPeixe?: boolean }> = ({ t, peixe, calma, semPeixe }) => { return (<>
  {/* a mochila que alguém largou no banco de trás, com um pinguim pendurado */}<group position={[JAN(4) - 0.2, 1.62, -0.5]} rotation={[0, 0.2, 0.1 + 0.03 * Math.sin(t * 5)]}><TM geo={GEO.sph} c="#3f6fe0" s={[0.36, 0.42, 0.28]} ol={0.7} /><Cx s={[0.22, 0.14, 0.05]} p={[0, -0.08, 0.13]} c="#ffcf4a" rd={0.03} ol={0.5} /><group position={[0.15, -0.02, 0.14]} rotation={[0, 0, 0.5 * Math.sin(t * 5.5)]}><Seg a={[0, 0.06, 0]} b={[0, -0.03, 0]} r={0.006} c={INK} noOl /><TM geo={GEO.sph} c="#2b2764" p={[0, -0.07, 0]} s={[0.08, 0.1, 0.07]} ol={0.4} /><TM geo={GEO.sphL} c="#ffffff" p={[0, -0.078, 0.02]} s={[0.05, 0.07, 0.05]} noOl /></group></group>
  {semPeixe ? null : <Seg a={[JAN(4) + 0.38, 1.9, 0.62]} b={[JAN(4) + 0.38, 2.42, 0.62]} r={0.007} c="#ff6f9a" noOl />}{semPeixe ? null : <Peixe t={t} p={[JAN(4) + 0.38, 1.9, 0.62]} olha={peixe} calma={cl(calma ?? 0)} />}</>); };
