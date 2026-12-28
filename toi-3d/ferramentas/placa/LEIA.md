# Fila dos filmes · notebook + máquinas de apoio (gestora 65acaa68, 24/12 10h30)
Um programa só, `fila.py` (`fila.py ver` mostra tudo). O filme anda em trechos de 30 s: a placa do notebook pega o 1º livre, cada máquina de apoio pega o último, e se encontram no meio. Imagem igual a olho (TP4).

**Pedir** (de dentro do seu `toi-3d`, com `pecas/materia` puxada): `…/ferramentas/placa/pedir.sh tp3 TP3 0 125`
- Precisa de `src/tpN/index.tsx` só do seu filme E de `src/tpN/estudio.ts` com `dePlanos` e a voz (o mesmo do `filme.sh`): sem o segundo, só a placa trabalha no seu.
- Congela o código na hora. Trecho pronto não se refaz; `TUDO=1` refaz tudo. Conserto: `pedir.sh tpN COMP 12.4-15 40-44.2` (soma ao pedido e sai antes).
- Ordem: pedido curto (até 4 min) antes de inteiro; curtos por `ordem.txt`; inteiros por ordem de chegada.

**Filme inteiro:** só com o «sim» do Lucas **e** o meu: ponha `passar/TPn-2.jpg` e `.md` com um quadro de cada lugar novo **e de cada careta** (antes, durante e depois, lado a lado). Eu crio `passou/tpN` e ele entra. Careta: espere a base nova da 849da85a (junção das 13h) para congelar.
- Sai em `linha/<tpN>/placa/trechos/a-b.mp4` (≈ 3,5 GB o filme). **Nada de quadro solto: são 16 GB por filme e o disco não aguenta.** Juntar com o som: `emenda-trechos.py tp3 0 960 som.wav saida.mp4`; onde dois arquivos cobrem o mesmo quadro vale o mais novo.
- Os 2 minutos aprovados que não mudam: junte os seus quadros num arquivo `0-142.mp4` (25 q/s, crf 14) dentro de `trechos/`, peça `142 ao fim`, e apague `quadros/`.

**Curto:** sai também em `quadros/placa/q#####.jpg`; depois `opacos.py` e `emenda.sh` com a pasta `placa` por último. Quadro estourado de branco a fila refaz sozinha.

**Disco:** 2 minutos na Ilha = apague `maquina/`, `apoio/`, rascunhos e quadros repetidos da sua `linha/`.
**Quente:** o notebook só começa um trecho com placa < 80 °C e processador < 88 °C (regra do Lucas); senão espera.
**Gestora:** `setsid nohup python3 fila.py placa` · `… fila.py apoio <id de apoio --estado> 3` · parar todos: `touch pare`. Andamento: `fila.log`.

## Antes de a máquina de apoio entrar num filme: `igual.py`
`python3 igual.py <tpN> <id da máquina> 12 50 90 128` desenha os mesmos instantes na placa e no apoio, lado a lado em `igual/<tpN>.jpg`; diferença média abaixo de 4 em todos cria `igual/<tpN>` e libera. Escolha instantes de rua. Por quê: em 24/12 o TP7 saiu sem a cidade e sem a grama nas de apoio, porque o `estudio.tsx` dele tira a cidade para foto rápida (o `filme.tsx` tem; a fila agora procura `filme` antes de `estudio`). Recongelou com outra matéria? Prove de novo.
