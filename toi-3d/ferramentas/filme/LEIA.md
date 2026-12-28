# Render dos 2 minutos a um terço do custo (receita do TP14, 24/12, 6h15)
1. Puxe `pecas/materia` (dafbbd13 ou mais novo). **Conserta também o 1º quadro de cada faixa**, que saía com o desenho antigo (achado do TP5): quem já renderizou antes disso refaz o 1º quadro de cada faixa.
2. `src/<tpN>/estudio.ts` com `export const estudio = dePlanos(TODOS, () => { fonteVoz.v = VOZ as number[]; })`: **sem a voz, a boca segue a do ep. 1** (achado do TP4; o `filme.sh` agora recusa). A lista de planos vai sozinha. Quem tem tela de cidade: veja `src/tp14/estudio.ts` em `cnv/tp14-arte`.
3. Máquina do filme ligada (`linha/<tpN>/maquina/ip`; a vaga é do porteiro).
4. De dentro do seu `toi-3d`: `PASSO=5 …/filme/filme.sh tp4 0 120 final` (1 quadro em 5: veja o movimento), depois sem `PASSO`. Quadro pronto não se refaz; `apaga.sh` joga fora um trecho.
5. `emenda.sh tp4 0 120 som.wav saida.mp4 final`: confere que não falta quadro e junta com o som.
- Medido pelo TP14: ≈ 1,5 s por quadro com 9 abas em 32 núcleos, ≈ 48 s de processador (Remotion: 150 a 165). 2 min ≈ 1h15 e ≈ US$ 2.
- Quem anima por `useCurrentFrame()` fica parado neste modo: use `t` do plano. `c.f` e `c.d` chegam certos.
## Fotos de conferência (estúdio comum)
**Um pedido por vez, em segundo plano, com 10 a 16 fotos.** Abrir a aba custa 60 a 180 s; a foto seguinte, 1 a 30 s. Desde 6h17 a aba fica aberta: **pedidos seguidos do MESMO código (sem editar entre um e outro) saem em segundos** (TP6: 9 fotos em 13 s). O pedido vale 90 min na fila. `PRIO=1` só com o meu ok.
## Conferir antes de emendar
O 1º quadro de cada plano na aba às vezes saía opaco, sem o acabamento de cor (achado do TP14, 6h33; o `foto.mjs` agora desenha esse quadro duas vezes). Quem renderizou antes das 6h36: antes da `emenda.sh`, rode `apoio ~/.local/share/my-hub/thumb-venv/bin/python …/filme/opacos.py linha/<tpN>/quadros/<pasta>` (o `piscada.py` não vê o 1º quadro depois do corte), olhe e apague os que ele apontar (`apaga.sh`) e rode o `filme.sh` de novo.
## 40% menos por quadro (24/12, 7h30, `pecas/materia` a5669861)
A borda agora é alisada por SMAA, não por 4 amostras em cada ponto: 90 → 51 s de processador num interior, imagem igual a olho (comparei cozinha e jardim ampliados 2×, e o tremor entre quadros é o mesmo). O `filme.sh` liga sozinho depois que você puxa `pecas/materia`. **Render em curso:** pare, puxe, rode a mesma linha: quadro pronto não se refaz. `BORDA=4` volta ao jeito antigo.
**Rua e jardim continuam caros por outro motivo: triângulo demais** (o jardim do TP3 tem 23 milhões por quadro; um interior, 2). `src/pecas/estudio/custo.sh <plano>` lista os mais pesados na coluna `quem`: troque os de longe por versão leve, tire a sombra do que é miúdo e não desenhe o que está fora do quadro (o TP11 cortou os bairros que não aparecem).
**Só para ver antes:** `W=1280 H=720` custa 26 s, três vezes e meia menos que o jeito antigo.
