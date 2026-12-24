import React from "react";
import { fotosDe } from "./fotos";
import { CENA01 } from "./cena01";
import { Luz7 } from "../v4/lugar-rua";
/** SECO=1: sem a cidade, com um chão e a parede da torre no lugar, para acertar pose e quadro em segundos */
const H = React.createElement, chao = H("group", { key: "c" }, H("mesh", { rotation: [-Math.PI / 2, 0, 0], position: [0, -0.01, 15], receiveShadow: true, key: "a" }, H("planeGeometry", { args: [80, 60] }), H("meshStandardMaterial", { color: "#cfc6b8" })), H("mesh", { position: [0, 6, -1], key: "b" }, H("boxGeometry", { args: [4.6, 12, 2] }), H("meshStandardMaterial", { color: "#d8b277" })));
const SECO = CENA01.map((p) => ({ ...p, cidade: false, f: (c: any) => { const s = p.f(c); return { ...s, luz: H(Luz7, { hora: "manha", alvo: s.cam.l, r: 9, k: 1, dir: [-0.4, 0.8, 1] } as any), nevoa: ["#bfe6ff", 30, 120], nos: H(React.Fragment, null, chao, s.nos) } as any; } }));
const cheia = fotosDe(CENA01), seca = fotosDe(SECO as any);
export const estudio = ((ids: string[], o: any) => ids.map((x) => (x[0] === "." ? seca([x.slice(1)], o)[0] : cheia([x], o)[0]))) as any;
