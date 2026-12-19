# Short vertical da Verbentia (19/12/2026): pedido do Lucas na Ilha VB-ESTRATEGIA, 15h4x: «eu só faria curtos na posição vertical.
# Faz um exemplo aí pra mim com isso». Apresentadora gerada abre (Kling vertical), vira apresentação, termina dentro da cena e
# emenda no começo. Roteiro: roteiro.txt (portão roteiro-short.py). Números: Clio, Legal Trends Report 2024 (EUA).
I = 'ia/'
W, H = 1080, 1920
FONTE = 'FONTE: CLIO, LEGAL TRENDS 2024 · EUA'
VEL = 1.0
TRILHA_DB = 12
APRES_CROP = 'crop=992:1764:92:0'
ABERTURA = '9 DA NOITE.|NINGUÉM RESPONDEU.'
MARCA = True
SECOES = [
 dict(tipo='apres', clipe='v1', texto="Nove da noite. Um cliente manda mensagem pra você. Ninguém responde."),
 dict(texto="Lá fora, testaram o que acontece com cliente novo: quinhentas ligações pra escritórios, fingindo ser cliente.",
      planos=[("Lá fora", 'cheia', dict(img=I + 'ligacoes_v.png')),
              ("quinhentas", 'pct', dict(num=500, suf='', txt='LIGAÇÕES', fonte=FONTE))]),
 dict(texto="Quarenta e oito por cento não atenderam. Nem ligaram de volta.",
      planos=[("Quarenta e oito", 'pct', dict(img=I + 'telefone_v.png', num=48, txt='NÃO ATENDERAM|NEM LIGARAM DE VOLTA', fonte=FONTE)),
              ("Nem ligaram", 'cheia', dict(img=I + 'telefone_v.png'))]),
 dict(texto="No e-mail, foi pior: sessenta e sete por cento não responderam.",
      planos=[("No e-mail", 'cheia', dict(img=I + 'email_v.png')),
              ("sessenta e sete", 'pct', dict(img=I + 'email_v.png', num=67, txt='NÃO RESPONDERAM|O E-MAIL', fonte=FONTE))]),
 dict(texto="Agora imagina o seu cliente no WhatsApp. À noite. No sábado. No feriado.",
      planos=[("Agora imagina", 'chat', dict(contato='Seu escritório', status='online',
                                             itens=[("Agora", "Boa noite! Vocês atendem trabalhista?", "21:04", ""),
                                                    ("noite", "Fui demitido hoje. Alguém aí?", "21:31", "NOITE|21:31"),
                                                    ("sábado", "Bom dia! Ainda preciso de ajuda.", "sáb 10:05", "SÁBADO|10:05"),
                                                    ("feriado", "Vou procurar outro escritório.", "25/12 09:40", "FERIADO|25/12")]))]),
 dict(texto="E esse cliente? Mandou a mesma mensagem pro próximo escritório da lista.",
      planos=[("E esse cliente", 'chat', dict(contato='Próximo escritório: você', status='online',
                                              itens=[("Mandou", "Boa noite! Vocês atendem trabalhista?", "25/12 09:41", "PRÓXIMO|DA LISTA")]))]),
]
SFX = [('p1', 0.0, 'sfx/vibra.mp3', -10), ('p3', 'Nem ligaram', 'sfx/telefone.mp3', -16),
       ('p5', 'noite', 'sfx/notificacao.mp3', -14), ('p5', 'sábado', 'sfx/notificacao.mp3', -14),
       ('p5', 'feriado', 'sfx/notificacao.mp3', -14), ('p6', 'Mandou', 'sfx/whoosh.mp3', -12)]
SEQ = [f'p{i + 1}' for i in range(len(SECOES))]
APRES = {f'p{i + 1}' for i, s in enumerate(SECOES) if s.get('tipo') == 'apres'}
CLIPE = {f'p{i + 1}': s['clipe'] for i, s in enumerate(SECOES) if s.get('tipo') == 'apres'}
DIVIDIDA = {}
PLANOS = {f'p{i + 1}': s['planos'] for i, s in enumerate(SECOES) if s.get('planos')}
FALA = {}
SALTO = 0
ROTEIRO = '\n\n'.join(s['texto'] for s in SECOES) + '\n'
