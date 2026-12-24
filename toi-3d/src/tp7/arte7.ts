/** qual arte o filme usa: 1 = a do esboço, 2 = a biblioteca nova. Liberado em 24/12 04h08; `ARTE7=1` no ambiente volta ao esboço */
export const ARTE7: 1 | 2 = (globalThis as any).process?.env?.ARTE7 === "1" ? 1 : 2;
