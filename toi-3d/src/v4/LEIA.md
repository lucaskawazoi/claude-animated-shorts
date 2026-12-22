# Como se escreve uma cena no motor da v4

Para quem vai animar um lote do episódio. A direção (o que acontece) está em `~/.local/share/my-hub/canal-toi/ep1/v4/`; aqui está o **como**.
Exemplos prontos: `cena1.tsx` a `cena4.tsx` (≈ 105 planos em 134 s). Copie o jeito deles antes de inventar.

## 1. Regra de ouro
Todo quadro é função pura do tempo. Nada de estado, nada de `Math.random`, nada de hook dentro da função do plano (`Filme` a chama durante o
render; textura e material nascem no módulo com `desenho(...)` / `toonM(...)`, ou dentro de um componente próprio).

```tsx
const p52 = (c: Ctx): Saida => {              // c.t = tempo do filme · c.tt = segundos desde o corte · c.d = duração do plano
  const { t, tt } = c, bate = 0.62;           // os instantes da ação têm NOME, porque o som usa os mesmos números
  const at = (u: number) => ({ p: seq(u, [[0, [F.sagaz, B.quadril]], [bate - 0.12, [F.susto, { np: -0.2 }], 0.1, "out"], [bate + 0.2, [F.vergonha, { sh: 0.6 }], 0.2]]), w: W(0.3, -1.2, 0.2) });
  const cam: Cam = { p: [0.2, 1.1, 2.4 - 0.1 * tt], l: [0.1, 0.9, -1], fov: 36 };
  return { cam, luz: <LuzQuarto hora="manha" alvo={[0.2, 0.8, -1]} r={2} />, foco: [0.3, 1, -1.2], faixa: 1, boke: 1.6, tremor: tremor(tt, [[bate, 0.05]]),
    nos: (<><Quarto t={t} hora="manha" /><Vivo d={HEROI} at={at} t={tt} t0={0} cam={cam.p} q={1024} seed={1} /></>) };
};
export const CENA5: Plano[] = [{ id: "5.1", t0: 132.92, f: p51 }, { id: "5.2", t0: 134.1, f: p52 }];
```
Metros, y para cima, chão em 0, frente do boneco = +z, `ry` em radianos (π/2 = olha para a direita da tela com a câmera em +z).
Uma cena = um arquivo `cenaNN.tsx`; objetos novos do lote = `coisas-<lote>.tsx`; cenário novo = `lugar-<nome>.tsx`. **Não mexa** em `ator`, `atuar`,
`rosto`, `malha`, `palco`, `elenco` sem avisar a dona: os outros lotes usam os mesmos. Falta algo neles? Componha por fora ou peça.

## 2. Atuação (`atuar.ts`, `rosto.ts`)
- `seq(u, [[instante, pose | [poses], duração, curva], …])`: cada pose herda da anterior o que não disser. O atraso por parte já vem pronto (olho e cabeça antes, mão por último).
- Caras `F.*`, mãos `M.*` (`[para fora, para cima, para a frente]` a partir do ombro, 1 = braço esticado), corpos `B.*`. Campos: `ag` agacha, `y` pula, `sq` estica/achata,
  `pit`/`rol` inclina, `fx`/`fz` cambalhota, `yaw` gira, `cp cy cr` peito, `np ny nr` cabeça, `nk` pescoço, `hs` achata a cabeça, `sh` ombros, `f0 f1` pés, `h0 h1` mão (`solta aberta punho aponta joia pinca`).
- `anda(fase, a)`, `corre(fase, a)`, `redemoinho(t)`: a fase sai da POSIÇÃO (`x * 7`), senão o pé escorrega.
- Mão ou pé que segura algo gruda no mundo: `w: { pos, ry, k, w0: [[x, y, z], peso], w1, wf0, wf1 }`. Objeto na mão: pegue o ponto com `solve(d, s.p, s.w)` e `mundo(j, i)`.
- `Vivo` dá respiração, piscada, mola no cabelo e boca na voz (`diz={[de, até]}`); `seed` diferente para cada um. `lod={1}` turma, `lod={2}` bem longe; `q` = nitidez do rosto (1024+ em close).
- O motor já faz sozinho: mão nunca dentro da cabeça nem do tronco; palma e topete viram para a câmera; nuca com cabelo; contorno de espessura fixa na tela.

- **Boné-bolha (a assinatura do filme):** `raiox={1}` no `Ator`/`Vivo` do Teo faz o pano virar vidro e inchar; quem está dentro é `cabeca={<Piloto pose={…} t={tt} cam={cam.p} puxa={[1, 1]} />}`
  (`piloto.tsx`; poses `PILOTO.segura/esquerda/direita/osDois`; `solto`, `semFio`). Reserve 0,7 m acima da cabeça no quadro. O de fora e o de dentro fazem a mesma coisa no mesmo quadro: é a piada.
- Relógio: `salta={posição}` faz a figura do mostrador pular quando o ponteiro passa; `noite` apaga o mostrador e deixa o ponteiro de néon.

## 3. Câmera, luz, efeito
- `fov` 30–42; close do rosto em cheio pelo menos 1 plano em 5. Câmera só anda com motivo. Plano médio dura 1,3 s; nenhum acima de 2,5 s sem algo novo no meio.
- `foco` no rosto que conta a história; `faixa` ≈ 0,6–1,2 em close; `borra.dir` até 0,02 e só no movimento rápido.
- `Impacto` (fundo de anime) só nos **dois picos da cena**, sempre `at={cam.l}` para cobrir o quadro inteiro. `Estalo` com `tras` (atrás de quem apanha), pequeno e curto. `Poeira` nunca maior que quem pisou.
- Luz da casa: `LuzQuarto hora=…`; de rua: `Sol` com `alvo` onde está a ação e `r` pequeno (a sombra fica nítida).

## 4. Direção: o que cada plano tem de ter
AÇÃO (alguém faz algo que muda o quadro) → REAÇÃO 0,1–0,3 s depois, com o corpo inteiro → CARA que muda dentro do plano → SOM que vende a ação.
Antecipa, faz, passa do ponto, assenta. Pose de piada fica parada 0,4–0,8 s com o olho vivo. Impacto = 2 quadros de exagero. Quem não age também vive.
Teste: sem a voz, uma criança que não fala português ri no lugar certo?
Regras do Lucas: sem LETRA na imagem (número e ícone podem); a cara do herói nunca coberta; texto e voz aprovados não mudam.

## 5. O que já saiu errado (procure em TODO quadro parado)
1. Mão dentro do balcão, da parede, do próprio corpo; pé que atravessa o edredom; ombro que nasce de dentro da mesa.
2. Objeto no ar: livro sem mão, escada que não encosta em nada, sombra solta.
3. Mão, manga, fio ou corrimão na frente do rosto. Na escala de 2 cm, a poeira engolia o herói.
4. Cabeça, topete ou objeto da piada cortado pela borda (o martelo saía do quadro justo quando subia).
5. Continuidade: tênis num plano e meia no outro; objeto que some entre dois cortes; hora do dia que pula.
6. Fundo vazio: a feira estava num deserto. Sempre primeiro plano, meio e fundo; o fundo desfocado, mas colorido.
7. Boca triste com dentes virava bico; lente de óculos lavava o olho; oclusão (`ao`) alta sujava o rosto em close.
8. Tudo igual: se dois planos seguidos têm o mesmo tamanho de gente e a mesma cara, um deles está errado.

9. A piada que só se entende por dentro: a cabine sozinha parecia uma floresta. Mostre **de fora** primeiro, uma vez, e só depois entre.
10. A explicação depois do close: o pé no corredor só fez sentido com a casa inteira vista antes. Primeiro o todo, depois o pedaço.
11. Perfil puro (90°) perde a boca: vire o corpo ≈ 25° e a cabeça ≈ 35° para a câmera.
12. Piscada caindo na reação: `seed` diferente muda a hora da piscada (confira o quadro do susto).
13. Escova, copo, telefone: o objeto encosta na boca, não na bochecha; ajuste a mão até o objeto chegar, não a mão.

## 6. Laço de trabalho (não renderize na VM; `NA_VM=1` só para quadro parado)
`~/.local/share/my-hub/canal-toi/v4-trabalho/dev.sh` manda `src/` para a máquina da nuvem e traz de volta:
- `dev.sh filme <COMP>leve <de s> <até s> <nome>`: prévia leve e folhas a 6 quadros por segundo (≈ 2 min para 36 s). `FPS=12` para pancada.
- `dev.sh quadros <COMP> 120,340,… <nome>`: quadros no acabamento final.
1. Escreva a cena inteira. 2. Prévia, leia as folhas quadro a quadro, liste os defeitos por peso. 3. Conserte, 2ª prévia. 4. 1 quadro no acabamento por plano: a seção 5 inteira.
5. Conserte, 3ª prévia. Só então a cena está pronta. Rode `tsc` sozinho (`node_modules/.bin/tsc --noEmit -p tsconfig.json`), uma checagem por vez.

## 7. Som
Os efeitos entram pelo instante da batida, com os mesmos números do plano: `scripts/ep1-som-v4.py` (cabeçalho explica os níveis). Um som por ideia, seco, curto; detalhe cede à voz;
batida-herói (`heroi=True`) no máximo 1 a cada 10 s; os silêncios escritos na direção ficam sem trilha. Nada de API: acervo pago ou síntese.

## 8. Segunda passada: só beleza (depois da cena pronta, antes de entregar)
A folha de 6 quadros por segundo esconde defeito: olhe **um quadro de cada plano em 1920×1080**, um por vez, com a ordem «este quadro tem de ser foto de parede». Na cena 1–4 isso achou 20 defeitos que três leituras de folha não viram.
**Já existe pronto (use, não refaça):** `Patio` (escola pintada, hera, giz, grama), `Casa` (tábuas, floreira, telha), `Arvore`, `Arbusto flor=`, `Vaso`, `Capim faixas=`, `NuvemFofa` (vista de cima), `Feira`/`BarracaV`/`Baloes`
(cena3), `Velharias` (homenagens), `Quarto` (hora muda a cor da parede, vista e estrelas na janela, reflexo no chão, brinquedos), `Prateleira`, `Brinquedos`; em `efeitos`: `NaLente` + `Touceira`/`Galho` (primeiro plano
desfocado preso à câmera), `Ciscos` (poeira de luz); em `cabine`: `Facho … livre semPe` (raio de sol sem recorte duro); em `quarto`: `Paninho` (edredom na mão de um gigante), `Fachada fundo={-2.4}` (gigante atrás da janela:
sem isso o painel escuro corta a cabeça), `Parede semSombra` (teto visto de raspão, que serrilhava); em `cena4`: `Regador` (origem na mão). A `TURMA` tem um rosto por criança: não troque só o cabelo.
**O que procurar no quadro grande:**
1. Área lisa grande (parede, chão, céu): ponha desenho por textura de canvas (tábua, tijolo, sombra do beiral, mancha, risco de giz), não mais objetos. `desenho(…, ppu, f, 4096)` se a peça tem mais de 10 m.
2. Fundo sem história: cada lugar ganha 3 coisas que só aquele dono teria (o esqueleto da aula de ciências, a amarelinha, o baú de brinquedos).
3. Sem profundidade: algo desfocado na frente, a ação no meio, ar claro no fundo. O rosto continua sendo o ponto mais claro e limpo.
4. Luz sem hora: diga a hora pela cor da parede, pela vista e por um desenho de luz no chão. Noite é azul, nunca marrom. Ponto de luz longe do teto (perto, estoura uma mancha).
5. Coisa branca passando na frente de cabeça branca (gaivota, nuvem, poeira) lê como risco no rosto. Objeto de cenário na frente do rosto de quem fala: mude o objeto.
6. Listras na parede distante quando a câmera está perto do chão: planos colados demais. Afaste a decoração 5 cm da parede.
7. Efeito que some por transparência vira fantasma: faça sumir encolhendo.
8. Disco sem detalhe (corneta de frente, bule de costas) não se reconhece: gire até a silhueta dizer o que é.
9. Braço ou perna que atravessa parede: a linha do ombro até a mão tem de cruzar o plano da parede DENTRO do vão. Faça a conta (fração do caminho em z) antes de escolher o alvo da mão.
10. Topete em raio encostado em teto ou cabeceira: `tu: 2.1` na pose deita o topete para o lado; sem isso ele fura a madeira.
11. Objeto na mão: a origem do objeto é a alça, presa na palma (punho + 0,1 na direção do braço). Água, fumaça e luz nascem na ponta calculada, nunca num número solto.
12. Desenho de criança, rabisco e estampa: nunca zigue-zague (lê como W, N, M). Sol, coração e flor servem.
13. `ao: 0.12` quando o rosto do gigante enche o quadro (a sombra de contato cresce com a escala e vira fumaça).

## Dos lotes 3 e 4 (22/12): o que já saiu errado e o que já existe
- `sat` em `Saida` é **deslocamento** (0,08 é o normal, −0,12 desbota); 1,05 vira arco-íris. `borra.dir` é **fração da tela** (0,01 a 0,03; 5 apaga o quadro). `borra.zoom` idem.
- `P(...)` devolve pose **parcial**: em `at` use `P0(...)` (util-l2) ou `seq(...)`. Pose parcial derruba o quadro com «reading 'isVector3'». `seq` devolve a pose inteira: junte o que é seu **depois** dele.
- Véu branco de 10% por cima de preto vira cinza claro (mistura linear). Atrás da janela da cozinha use `veu={0.12}` na `Cozinha`; risco em vidro embaçado se pinta escuro, não se fura.
- `ease("back")` em gigante passa do quadro: deixe 10% de folga em cima. Antes de pôr gente perto do gigante, meça as juntas (`solve` + `W3`), não estime.
- Câmera que passa perto de casa: a caixa de correio de `CasaDeles` fica em x 3,25 z 4,0 (`semCorreio` tira). `Bairro` tem `semCasas={[i]}` para abrir esquina.
- Mão que tapa desenho em macro: a mão real tem de ter o tamanho do papel (giz de 4 cm, mão s 0,036 para um quadradinho de 3,6 cm) e entrar por baixo, à direita.
- Folha no peito: `abraca(at, d0, d1)` e `FolhaPeito` (cena13.tsx) põem as mãos nas bordas do papel. Braço esticado para a frente parece sonâmbulo.
- Existe para usar: `cobertor.tsx` (`Cobertor`, `Manta`), `lugar-rua.tsx` (`Rua7`, `Predio`, `Poste7`, `Caramelo`, `Bici`, `Fita7`, `PomboVoa`, `Aviao7`), `coisas-l4.tsx` (`KG`, `Cone`, `CaminhaoLeite`, `Banheira`,
  `CaixaDagua`), `coisas-l4b.tsx` (`Navio`, `Escavadeira`, `Montinho`, `Senha`, `FolhaLia`, `Painel`, `Conversivel`, `Semaforo`, `Celular`, `Canal`), `coisas-l4c.tsx` (`Calendario`, `Giz`, `VidroPlano`, `mantaT`),
  `cena07.tsx` (`giga`, `G0`), `cena13b.tsx` (avenida, sacadas), som: `pesado`, `junta`, `pingos` (c07.py).

## Do lote 5 (22/12, manhã): porteiros automáticos e o que eles acham
- **Antes de ler folha, rode os dois porteiros** (2 s cada): `bun scripts/maos.tsx <de> <até>` acha mão abaixo do pé (o «braço-tubo» que entra no chão) e mão tapando o próprio rosto, sem renderizar;
  `python3 scripts/pisca.py prévia.mp4 <t0>` acha quadro solto que pisca. Os dois acharam defeito que três leituras de folha não viram.
- Chão com 24 m ou mais leva divisões: `<planeGeometry args={[w, h, w / 5, h / 5]} />`; disco vira `<ringGeometry args={[0, r, 64, 10]} />`. Plano gigante de dois triângulos perde profundidade perto da câmera
  e o gramado aparece por cima da rua em quadros soltos.
- Boneco de perna curta com braço comprido (`LIAD`): a mão solta arrastava no chão. Use `maoMin` no `Def`.
- `ell(g, …)` não abre caminho: `g.beginPath(); ell(…); g.fill();` sempre. Sem isso o preenchimento pinta tudo o que ficou aberto antes (o desenho da Lia saiu com o rosto preto).
- `cond ? <mesh com map/> : <mesh sem map/>` no mesmo lugar da árvore reusa o material e a textura não aparece: dê `key` diferente a cada um.
- Gente em cima de gente: cabeça grande esconde o corpo de quem fica atrás. Um ombro só, a cabeça de baixo tombada para o outro lado (`dupla` em `cena30.tsx`), e o corpo de cima aparece inteiro.
- Plano de «nada acontece» (15.11) precisa do mundo andando: nuvem, luz, bicho. Só o boneco fica parado.
- A boca na voz (`voz.json`) cobre o episódio inteiro; fala nova = conferir `diz` com o tempo das palavras.

## Do episódio inteiro (22/12, tarde): o braço que some
- **Mão na frente da barriga com o cotovelo padrão = «boneco sem braço».** O polo padrão aponta para trás, o cotovelo entra no tronco e sobra um toco no ombro e uma mão saindo da roupa. Havia dezenas, e três
  leituras de folha não viram. Meça com `bun scripts/mao-atravessa.tsx saida.json <de> <até>` (o filme inteiro em 30 s, sem desenhar) e conserte em `cotovelos.ts` (plano + boneco → polo por fora). Plano novo com mão
  no peito, braço cruzado, prato ou volante já nasce com o polo `ABERTO`.
- O mesmo conferidor acha mão de um boneco dentro da cabeça ou do tronco de outro (mão no ombro, mão puxando cordão) e cabeças fundidas. Multidão e quem está atrás de mesa aparecem na lista e são naturais: só o olho decide.
- Trecho trocado no filme pronto termina em `ceil(t1 * 25) - 1`: com `int` sobra um quadro da versão velha na borda.
