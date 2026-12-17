# Grace longo · ep. 1 «The Two Fires» · amostra da abertura (filme em camadas)

Pedido: `~/.local/share/my-hub/grace-longo-ia-jesus/pedro/passagens/amostra-45s.md` (sessão b788abd3, 17/12/2026, aberta pela
coordenadora 8bfe923f). Abertura «A · a espada e o galo», escolhida pelo Lucas na Ilha GRL. Mídia fora do git:
`~/.local/share/my-hub/grace-longo-ia-jesus/pedro/amostra/`.

| O quê | Onde |
|---|---|
| Planos (tempos, câmera, elenco) | `amostra.tsx` (voz + 0,5 s de entrada: o filme abre no golpe da espada) |
| Peças do canal (legenda serifada, brasas, luz de fogo, fumaça de passagem, close com borda no escuro, página real, título) | `pecas.tsx` |
| Kit copiado do Ecos | `kit.tsx`, `camadas.tsx` (só os caminhos apontam para `grace/`) |
| Imagens | `public/grace/` (recortes), `public/grace/prof/` (cenários fatiados), `public/grace/arquivo/` (Codex Sinaiticus, CC0, licença ao lado) |
| Pedidos de imagem e ferramentas | `grace/pedidos/pedidos.py`, `grace/ferramentas/` (lote, mistura, folhas, limpar borda do close, juntar o fogo numa fatia) |
| Quadros parados / render | `bash grace-stills.sh src/grace/index.tsx GraceAmostra <quadros> <prefixo>`; render: pacote enxuto + `grace-render.sh` no notebook |

Achados:
- Fatiador partiu a fogueira do pátio (chamas em p3, brasa em p4): com a câmera perto, a paralaxe separava as duas.
  `grace/ferramentas/juntar-fogo.py` põe a fogueira inteira em p3.
- Câmera baixa e para a frente transforma a fatia do chão mais próxima (d = 6) numa parede que cobre a fogueira: para chegar
  perto do fogo, olhe de cima (cy menor) e não passe de z ≈ 3,5.
- Fundo por trás de um arco: a câmera só translada, então centrar alguém visto por uma abertura numa fatia mais próxima
  esconde a pessoa atrás da parede. Ponha a pessoa logo atrás da fatia do arco (Jesus a d = 24, atrás do arco em 23,24).
- Pessoa ao lado de objeto da fatia da frente (pão, brasa) fica miniatura: ponha-a na fatia de trás, com a altura da
  perspectiva da pintura.
- O recorte deixa contorno claro no cabelo dos closes: `grace/ferramentas/limpar-borda.py`.
- EB Garamond do pacote não tem grego: ἀνθρακιά usa Liberation Serif (OFL).
- O crítico de fora leu as linhas de velocidade e o quadro em negativo do impacto de anime como «desenho animado» num tema
  sério: neste canal os planos usam `impacto: "cinema"` (motor: tranco, empurrão de zoom e clarão de 2 quadros). Na v2 ele
  respondeu «nada infantil». Nome de cada pessoa na tela (`Nome` em pecas.tsx) resolveu «quem é quem» para quem chega agora.
- O gerador desenha um aro cinza em volta do cabelo (figurinha): `grace/ferramentas/tirar-aro.py` tira por cor perto da borda.
- Camada HTML de fundo atrás de um close: dimensione para cobrir o quadro com a câmera em z > 0 (2600 de largura a d = 14
  deixava faixa escura no topo); 3400 × 1950 cobre.
- Legenda depois de pausa acendia 0,3–0,5 s antes da voz (o reconhecimento põe a pausa dentro da palavra):
  `grace/ferramentas/legenda-no-som.py` move o começo para onde a voz soa.
- Render: notebook a 92 °C por 20 min (outras sessões) → nuvem. 1 máquina (rodar-na-nuvem + 8 faixas) = 19 min, US$ 0,44;
  `render-nuvem-faixas.sh --maquinas 2` = 21–23 min, US$ 1,01 (subida e envio de 1,2 GB dominam numa amostra curta).
