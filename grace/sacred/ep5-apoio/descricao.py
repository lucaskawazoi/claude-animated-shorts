"""Escreve descricao-ep5.txt com os capítulos tirados do plano.json do filme inteiro. Uso: python3 descricao.py"""
import json
CAPS = [('p1', 'God answers at three, six and nine'), ('p8', 'If there is an hour you cannot stand'), ('p9', 'Room 3327, January 1938'), ('p13', 'The clock that hums but will not go'),
        ('p16', 'Brooklyn, July 13, 1977: the blackout'), ('p19', 'Nine in the morning: Lord, fill me'), ('p25', 'Noon: Lord, show me'), ('p31', 'One breath at a time, in the dark'),
        ('p34', 'The prayer'), ('p36', 'Three in the afternoon, the ninth hour'), ('p39', 'Two ways to start a thing that has stopped'), ('p45', 'Lord, lift me'),
        ('p48', 'He was home before three'), ('p50', 'Three pairs of hands, seventeen hours'), ('p53', 'The hum'), ('p58', 'Three alarms, nine days: start now')]
T = '''Pray at the three hours of the Bible: nine in the morning, noon, and three in the afternoon. One short prayer at each one, for nine days.

Tonight's story begins in the winter of 1938, on the thirty-third floor of the Hotel New Yorker, where an elevator man named Ben Harlan hid in a linen closet every day at three o'clock. Nikola Tesla, in bed with three broken ribs, asked him what happens at three. Thirty-nine years later, on the night that every light in New York went out, a kitchen clock that would not run told Ben something nobody else in the building knew.

Tonight, set three alarms:
9 AM · Lord, fill me.
Noon · Lord, show me.
3 PM · Lord, lift me.

Read: Mark 15:25 · Acts 2:1-15 · Matthew 27:45-46 · Acts 10:9-11 · Acts 3:1-8

Which one is your hour? Nine, noon, or three? Leave just the number in the comments. Somebody here will be praying at that same minute.

{caps}

Photo of Nikola Tesla, 1933: The Nikola Tesla Museum, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Nikola_Tesla_1933.png

#Prayer #NikolaTesla #BibleStudy
'''
if __name__ == '__main__':
    ini = {}
    for p in json.load(open('plano.json'))['planos']: ini.setdefault(p['id'], p['a'] / 30)
    assert all(c in ini for c, _ in CAPS), 'plano.json está cortado: rode o plano sem ATE'
    ts = [int(ini[c]) for c, _ in CAPS]
    assert ts[0] == 0 and all(b - a >= 10 for a, b in zip(ts, ts[1:])), ts
    open('descricao-ep5.txt', 'w').write(T.format(caps='\n'.join(f'{t // 60}:{t % 60:02d} {n}' for t, (_, n) in zip(ts, CAPS))))
    print(open('descricao-ep5.txt').read())
