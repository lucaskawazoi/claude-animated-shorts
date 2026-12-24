import React from "react";
import type * as THREE from "three";
import type { V3 } from "../../v4/num";
/** O LANCHE no pano amarrado: base em y 0, o nó com duas orelhas em cima. `outro` = o vermelho (o dele é o verde); `azul` 0..1 = manchas de tinta; `aberto` 0..1 = o pano cai e mostra o pão */
export const Lanche: React.FC<{ p?: V3; r?: V3; s?: number; outro?: boolean; azul?: number; aberto?: number }> = () => null;
/** A CAIXA DE CURATIVOS da Lia, 0,36 x 0,13 x 0,24 m, origem no meio do fundo: `abre` 0..1 a tampa; `sobra` = quantos curativos ainda estão em fila (16 cheia); `velha` 0..1 = teia, pó e tampa torta; `tesoura` = a tesourinha rosa dentro */
export const CaixaCurativos: React.FC<{ p?: V3; r?: V3; s?: number; abre?: number; sobra?: number; velha?: number; tesoura?: boolean }> = () => null;
/** UM CURATIVO: deitado no plano XY, 0,13 de comprido em x, almofadinha no meio; `em` = em pé, dentro da embalagem de papel rasgada em cima */
export const Curativo: React.FC<{ p?: V3; r?: V3; q?: THREE.Quaternion; s?: number; em?: boolean }> = () => null;
