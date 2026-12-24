/** qual arte o filme usa: 1 = a de hoje (esboço), 2 = a biblioteca nova. Troque aqui quando a gestora liberar; `ARTE7=2` no ambiente vale para o esboço */
export const ARTE7: 1 | 2 = (globalThis as any).process?.env?.ARTE7 === "2" ? 2 : 1;
