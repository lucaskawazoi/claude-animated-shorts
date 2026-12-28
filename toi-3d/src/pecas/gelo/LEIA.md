# Cidade congelada (feita para o TP16) · ramo `pecas/gelo`, ainda fora de `pecas/materia`
Desligada por padrão. No render de cada quadro, antes da `TelaCidade`:
```tsx
GELO.value = 1;                              // 0..1, quanto gelou (céu e luz esfriam junto)
GELO_DE.value.set(x, y, z, R);               // R > 0: só gelou DENTRO de R (a onda que congela) · R < 0: só gelou FORA de |R| (o degelo) · 1e6 = tudo
GELO_NAO.value.set(...pontaDaVarinha, 0.4);  // a peça da mão não gela
nos: <><Cidade …/><Pingentes cam={cam.p} /><Montes cam={cam.p} /><Neve cam={cam.p} t={t} /></>
```
- **Volte a `GELO.value = 0` no plano que não gela:** o valor é um só para a página inteira; sem isso o plano seguinte sai gelado. Escreva os três sempre juntos, em todo plano do filme.
- Degelo na ponte: `R` de −1 a −400 em 6 a 8 s, com o tempo ao quadrado (perto anda devagar, longe dispara).
- `Neve cai={0.03}` = parada no ar. `Pingentes` e `Montes` nascem dos prédios; na cena com porta em uso, tire `Montes`.
- Névoa 2,2 × (`nevoa`), saturação 0,22 (`sat`), `PELE_K.value = 0.85`: é o que as fotos usam (`estudio.tsx`).
- Não gelam: pano, couro, borracha, papel, comida, pele e cabelo. Modelo CC0 com textura própria também não: confira o plano.
Foto: `ALVO=src/pecas/gelo/estudio.tsx LEVE=1 src/pecas/estudio/ver.sh "ponte:aberta:7.6:1:-22" saida.jpg` (ponto : câmera : hora : quanto [: raio]).
