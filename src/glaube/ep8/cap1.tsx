// ESBOÇO do capítulo 1 (o montador reescreve): um plano só, de Q[0] a Q[1].
import React from "react";
import type { Shot } from "../../ponzi/motor";
import { Q, abertura } from "./comum";

const s1: Shot = { a: Q[0] / 30, b: Q[1] / 30, cam: [[Q[0] / 30, 0, 0, 0, 0], [Q[1] / 30, 0, 0, 0, 0]], focus: 10, fade: 0, layers: abertura() };
export const CAP1: Shot[] = [s1];
