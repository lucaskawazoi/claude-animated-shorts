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
