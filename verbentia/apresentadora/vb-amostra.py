# Amostra crua da Verbentia (sessão de estratégia, 19/12/2026): apresentadora gerada fala nos primeiros segundos, vira apresentação
# documental e volta no fim. Técnica do The Fourth Watch (filme.py do grace/sacred, cópia com as cores da Verbentia).
# Lido por filme.py com EP=vb-amostra.py. Fonte dos números: Clio, Legal Trends Report 2024 (teste de cliente oculto, EUA):
# 1.000 e-mails e 500 ligações; 67% sem resposta ao e-mail; 48% não atenderam nem retornaram (verbentia-hub, research/mercado-icp).
I = 'ia/'
FONTE = 'FONTE: CLIO, LEGAL TRENDS 2024 · EUA'
VEL = 1.0           # o Kling em português fala ≈ 175 palavras/min, perto da narração
TRILHA_DB = 16
SECOES = [
 dict(tipo='apres', clipe='h1', texto="Nove da noite. Um cliente manda mensagem pra você. Ninguém responde. De manhã, ele já fechou com outro advogado."),
 dict(texto="E não responder tem número. Em 2024, a Clio, uma empresa americana de software jurídico, fez um teste de cliente oculto. Mandou mil e-mails e fez quinhentas ligações para escritórios de advocacia, como se fosse um cliente novo.",
      planos=[("E não responder", 'chat', dict(img=I + 'telefone.png', contato='Cliente novo', status='visto por último hoje às 21:04',
                                              itens=[("E não", "Boa noite, doutora! Fui demitido hoje. Vocês atendem trabalhista?", "21:04", "21:04|SEM RESPOSTA")])),
              ("Em 2024, a", 'rotulo', dict(img=I + 'escritorio_eua.png', lugar='CLIO · TESTE DE CLIENTE OCULTO', ano='Estados Unidos, 2024')),
              ("fez um teste", 'cheia', dict(img=I + 'ligacoes.png')),
              ("Mandou mil", 'pct', dict(num=1000, suf='', txt='E-MAILS', fonte=FONTE)),
              ("quinhentas", 'pct', dict(num=500, suf='', txt='LIGAÇÕES', fonte=FONTE))]),
 dict(texto="Sessenta e sete por cento nunca responderam o e-mail. Quarenta e oito por cento não atenderam o telefone, nem ligaram de volta.",
      planos=[("Sessenta e sete", 'pct', dict(img=I + 'email.png', num=67, txt='NUNCA RESPONDERAM|O E-MAIL', fonte=FONTE)),
              ("Quarenta e oito", 'pct', dict(img=I + 'telefone.png', num=48, txt='NÃO ATENDERAM NEM|LIGARAM DE VOLTA', fonte=FONTE)),
              ("nem ligaram", 'cheia', dict(img=I + 'telefone.png'))]),
 dict(texto="Quase metade dos escritórios deixou um cliente novo falando sozinho.",
      planos=[("Quase metade", 'cheia', dict(img=I + 'sofa_noite.png')),
              ("falando sozinho", 'faixa', dict(img=I + 'sofa_noite.png', texto='FALANDO SOZINHO'))]),
 dict(texto="No Brasil, não achamos nenhuma medição assim. Só que aqui o cliente chega pelo WhatsApp. E chega à noite, no sábado, no feriado.",
      planos=[("No Brasil", 'papel', dict(img=I + 'rua_cidade.png', nome='BRASIL · SEM MEDIÇÃO PÚBLICA')),
              ("Só que aqui", 'cheia', dict(img=I + 'rua_cidade.png')),
              ("chega à noite", 'chat', dict(contato='Cliente novo', status='online',
                                           itens=[("noite", "Oi, boa noite. Meu patrão não pagou a rescisão. Vocês podem me ajudar?", "21:12", "NOITE|21:12"),
                                                  ("sábado", "Bom dia! Mandei mensagem ontem. Alguém pode me responder?", "sáb 10:05", "SÁBADO|10:05"),
                                                  ("feriado", "Ainda estou esperando. Vou procurar outro escritório.", "25/12 09:40", "FERIADO|25/12")]))]),
 dict(texto="Neste vídeo, eu vou te mostrar onde o escritório pequeno perde cliente sem perceber. E o que fazem os escritórios que não perdem.",
      planos=[("Neste vídeo", 'cheia', dict(img=I + 'recepcao.png')),
              ("onde o escritório", 'faixa', dict(img=I + 'recepcao.png', texto='ONDE O CLIENTE SE PERDE')),
              ("E o que fazem", 'faixa', dict(img=I + 'escritorio_eua.png', texto='O QUE FAZEM OS QUE NÃO PERDEM'))]),
 # Voz dela: o speech-to-speech manteve o sotaque de Portugal que o Kling deu à fala (Lucas, Ilha 19/12 15h32); a voz brasileira
 # da narração foi encaixada palavra por palavra nos tempos da boca dela e atrasada 140 ms (correlação 0,43 com a fala original).
 # A 2ª fala dela (h2) saiu estropiada no Kling («gristórios»): virou narração na mesma voz, dentro do teto de R$ 30.
 # Crítico de fora (19/12): «isso tem número» ligava o estudo a «fechou com outro»; «pronto para contratar» e «ninguém mediu» diziam mais que o dado.
]
SEQ = [f'p{i + 1}' for i in range(len(SECOES))] + ['FIM']
APRES = {f'p{i + 1}' for i, s in enumerate(SECOES) if s.get('tipo') == 'apres'}
CLIPE = {f'p{i + 1}': s['clipe'] for i, s in enumerate(SECOES) if s.get('tipo') == 'apres'}
DIVIDIDA = {}
PLANOS = {f'p{i + 1}': s['planos'] for i, s in enumerate(SECOES) if s.get('planos')}
FALA = {}
SALTO = 0
ROTEIRO = '\n\n'.join(s['texto'] for s in SECOES) + '\n'
