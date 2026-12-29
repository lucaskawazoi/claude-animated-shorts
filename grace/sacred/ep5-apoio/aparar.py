"""Apara o roteiro para ≈ 17 min (cada troca tem de casar uma vez só)."""
from pathlib import Path
p = Path(__file__).parent / 'roteiro.txt'; t = p.read_text()
T = [
 ("Tonight, you are going to set three alarms. It takes about a minute. And for the next nine days, when they ring, you are going to say", "Tonight, you are going to set three alarms. And for nine days, when they ring, you are going to say"),
 ("Anything he did over and over had to be divisible by three. And if he missed, he started all over again, even if it took hours. So a man who stepped off an elevator at three o'clock, on the thirty-third floor, every single day, was never going to get past him.",
  "Anything he did over and over had to be divisible by three. And if he missed, he started all over again. So a man who stepped off an elevator at three o'clock, every single day, was never going to get past him."),
 ("She could breathe on her own for an hour or so, if she was awake, and if she worked at it. The machine did the rest. And her mother, Carmen, did everything else.", "She could breathe on her own for an hour or so, if she worked at it. The machine did the rest, and her mother, Carmen, did everything else."),
 ("Lord, fill me. You don't have to close your eyes. You can say it in the car. You can say it standing in line at the bank.", "Lord, fill me. You can say it in the car. You can say it standing in line at the bank."),
 ("Peter was staying in a town by the sea, and he went up on the flat roof to pray, about the sixth hour. The Bible says that he was hungry, and that lunch was not ready yet. That is how plain a day it was. And it says that he saw heaven opened.",
  "Peter was in a town by the sea, and he went up on the flat roof to pray, about the sixth hour. The Bible says that he was hungry, and that lunch was not ready. That is how plain a day it was. And it says that he saw heaven opened."),
 ("So that is your second alarm. Noon. Lord, show me. Three more words. You can say them with a sandwich in your hand.", "So that is your second alarm. Noon. Lord, show me. You can say it with a sandwich in your hand."),
 ("And when he could walk again, a friend took him out to the city park in Budapest, at sunset.", "And when he could walk again, a friend took him out to the park in Budapest, at sunset."),
 ("more than a thousand students took turns, for months, and breathed for the polio wards by hand.", "when the machines ran out, more than a thousand students took turns, and breathed for the polio wards by hand."),
 ("Then the sun came up, and the room got hot, and they kept the turns.", "Then the sun came up, and they kept the turns."),
 ("The man on the radio said to pull out all your plugs, because when the current came back, it could come back hard, and burn up whatever was on. So they pulled every plug in both apartments.",
  "The man on the radio said to pull out your plugs, because when the current came back, it could come back hard. So they pulled every plug in both apartments."),
 ("He had missed one. It was up high, and it had been there for so long that he didn't see it anymore. It couldn't move. It couldn't start by itself. But it was humming. And Ben knew that sound better than any man alive.",
  "He had missed one. It had been up there for so long that he didn't see it anymore. It couldn't start by itself. But it was humming. And Ben knew that sound better than any man alive."),
 ("And he looked at Ben for a while. One prayer, he said. Every night. All of it at once.", "And he looked at Ben. One prayer, he said. Every night. All of it at once."),
]
for a, b in T: assert t.count(a) == 1, a[:60]; t = t.replace(a, b)
p.write_text(t); print(len(t.split()))
