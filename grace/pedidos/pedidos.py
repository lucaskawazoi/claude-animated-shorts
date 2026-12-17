# Pedidos de imagem da amostra do Grace longo ep. 1 «The Two Fires» (abertura «a espada e o galo»).
# Gera <nome>.txt + jobs1.tsv (sem referência) e jobs2.tsv (com a folha de identidade) nesta pasta.
# Gerar: cofre usar litellm-midia -- bash ../ferramentas/gerar-lote.sh jobs1.tsv  (depois jobs2.tsv)
from pathlib import Path

AQUI = Path(__file__).parent
GEN = Path.home() / ".local/share/my-hub/grace-longo-ia-jesus/pedro/amostra/gen"
FOLHA = GEN / "folha.png"

STYLE = ("Cinematic graphic-novel illustration for adults: confident black ink contour lines with cross-hatching in the "
         "shadows, rich painterly colour washes, realistic adult proportions and anatomy, serious and dramatic mood, like a "
         "prestige historical drama storyboard painted by hand. Not cute, not cartoonish, not anime, no big eyes, no chibi, "
         "no comic panels, no text, no letters.")
CUT = ("Single full-body figure, isolated on a perfectly flat plain light grey background (#bdbdbd), no floor, no ground "
       "shadow, no scenery, no frame. The whole figure from head to feet is inside the image with a margin around it.")
SET = "Full-bleed painting filling the whole canvas edge to edge, no border, no frame. Empty scene: no people at all."
PEDRO = ("Simon Peter: a Galilean fisherman about 38 years old, strong weathered build, thick dark beard with a few grey "
         "threads, dark curly hair, sun-darkened olive skin, heavy brows, broad calloused hands; rough undyed brown wool "
         "tunic to the knee, a dark slate-blue wool cloak, leather belt, leather sandals.")
JESUS = ("Jesus: a Jewish man about 33, Middle Eastern features, olive skin, dark brown wavy hair to the shoulders, short "
         "full beard, calm steady eyes; plain off-white linen tunic to the ankles with a muted rust-red mantle over one "
         "shoulder, sandals. No halo, no glow around the head.")
MALCO = ("Malchus: a servant of the high priest, about 25, slim, clean-shaven, short black hair, Middle Eastern features; "
         "plain beige tunic with a dark brown sash.")
KEEP = "Keep EXACTLY the person labelled {} in the attached identity sheet: same face, beard, hair, build, clothes and colours. "

J1 = {  # sem referência
    "folha": ("1536x1024", "Character identity sheet for a film: three people standing side by side in a neutral pose, "
              "full body, facing the viewer, evenly lit by soft neutral light, on a plain light grey background. Under the "
              "feet of each, one large black capital letter: A, B, C. A = " + PEDRO + " B = " + JESUS + " C = " + MALCO
              + " " + STYLE.replace(", no text, no letters", "") + " The only text allowed is the three letters A, B, C."),
    "cen-jardim": ("1536x1024", "The garden of Gethsemane at night: ancient gnarled olive trees with silver leaves in the "
                   "foreground and middle ground, a rocky slope and a low dry-stone terrace wall, under a deep indigo sky "
                   "with a pale full moon. Up the dark hill in the distance, a winding line of torches and lanterns "
                   "approaching, their orange glow on the trunks. Open bare ground in the middle of the frame. Wide "
                   "establishing shot, eye level. " + SET + " " + STYLE),
    "cen-patio": ("1536x1024", "The inner stone courtyard of the high priest's house in Jerusalem on a cold night: a small "
                  "charcoal fire burning low on the paving stones in the lower middle of the frame, glowing red-orange "
                  "coals with short flames and a column of grey smoke rising; worn limestone walls; on the right, three "
                  "steps up to a raised arched portico opening into a hall lit by oil lamps with warm light; on the left a "
                  "heavy wooden gate and a low wall; deep indigo night sky with stars above the walls. The fire lights the "
                  "floor around it. Wide shot, eye level. " + SET + " " + STYLE),
    "cen-praia": ("1536x1024", "The shore of the Sea of Galilee at dawn: a pebbly beach, calm grey-blue water with mist "
                  "on the lake, low hills on the far shore under a pale gold and rose dawn sky; on the beach in the lower "
                  "middle, a small charcoal fire of glowing coals with a few fish laid on it and a round loaf of bread "
                  "beside it, a thin column of smoke rising; a wooden fishing boat with a net over its side, out on the "
                  "water near the shore. Wide shot, eye level. " + SET + " " + STYLE),
    "soldados": ("1536x1024", "A group of three temple guards walking toward the viewer at night, holding up burning "
                 "torches and a lantern, spears and wooden clubs, simple bronze helmets and dark cloaks, hard faces lit "
                 "from below by the torches. Full bodies with feet visible, the group isolated on a perfectly flat plain "
                 "light grey background (#bdbdbd), no floor, no scenery. " + STYLE),
    "moca": ("1024x1536", "A young servant girl of the high priest's house, about 17, Middle Eastern, dark hair under a "
             "plain head-scarf, simple grey-brown dress, pointing accusingly with her right arm straight out to the left "
             "of the image, suspicious narrowed eyes; lit by firelight from below on the left, the rest in cold blue "
             "shadow. " + CUT + " " + STYLE),
    "galo": ("1024x1024", "A rooster crowing at night: a proud dark red and black rooster with a tall red comb, head thrown "
             "back, beak wide open, wings slightly lifted, full body standing on nothing; cold blue moonlight rim light, "
             "realistic anatomy. Isolated on a perfectly flat plain light grey background (#bdbdbd), no perch, no "
             "scenery. " + STYLE),
}
J2 = {  # com a folha de identidade (pessoa A, B ou C)
    "pedro-espada": ("A", PEDRO + " In violent action: both hands on a short sword raised high over his right shoulder, "
                     "mid-swing downward toward the left of the image, body twisted, teeth clenched, fierce desperate "
                     "face, cloak flying. Lit by orange torchlight from the left and a cold moonlight rim from the right."),
    "malco-orelha": ("C", MALCO + " Staggering back in shock and pain toward the right of the image, his left hand pressed "
                     "to the right side of his head over his ear, a little dark blood between his fingers (not gory), "
                     "mouth open in a cry. Lit by orange torchlight from the left, cold shadow on the right."),
    "pedro-aquece": ("A", PEDRO + " Standing at a fire that is just outside the image at the lower left: his cloak's hood "
                     "half up, both hands held out low toward the fire to warm them, shoulders hunched, eyes glancing "
                     "nervously sideways at the viewer. Warm firelight from below-left on his hands and face, the rest in "
                     "cold blue night shadow."),
    "pedro-jura": ("A", PEDRO + " Swearing an oath in panic: turned three-quarters to the left, right hand raised high with "
                   "the open palm, left fist clenched on his chest, face twisted with fear and anger, shouting, sweat on "
                   "his brow. Firelight from below-left, the rest in cold blue shadow."),
    "pedro-rosto": ("A", PEDRO + " Portrait from the waist up, facing the viewer slightly to the right: frozen, eyes wide "
                    "and wet with tears, realizing what he has done, mouth slightly open, his breath visible in the cold. "
                    "Warm orange firelight on the left half of his face, cold blue shadow on the right half."),
    "jesus-costas": ("B", JESUS + " Seen from behind and slightly to the side, standing still between guards' shadows, "
                     "his hands bound in front of him with a rope (the rope visible at his side), shoulders straight. Warm "
                     "oil-lamp light from in front of him outlines his hair and shoulders; his back is in shadow."),
    "jesus-olha": ("B", JESUS + " His hands bound in front of him with a rope, a fresh bruise on his cheekbone, turning his "
                   "head and shoulders back over his left shoulder to look straight at the viewer: a steady, sorrowful, "
                   "merciful gaze, not angry. Warm oil-lamp light from the right."),
    "jesus-praia": ("B", JESUS + " Standing calmly at dawn beside a small fire that is just outside the image at the lower "
                    "right, full body, arms relaxed, one hand slightly open, looking out toward the left as if waiting "
                    "for someone to come from the water. Soft gold dawn light from the left and a warm glow from the "
                    "fire below-right."),
}

for nome, (tam, txt) in J1.items():
    (AQUI / f"{nome}.txt").write_text(txt + "\n")
for nome, (letra, txt) in J2.items():
    (AQUI / f"{nome}.txt").write_text(KEEP.format(letra) + txt + " " + CUT + " " + STYLE + "\n")
(AQUI / "jobs1.tsv").write_text("".join(f"{n}\t{t}\t\n" for n, (t, _) in J1.items()))
(AQUI / "jobs2.tsv").write_text("".join(f"{n}\t1024x1536\t{FOLHA}\n" for n in J2))
# closes em resolução alta (o rosto no corpo inteiro tem ≈ 100 px: não segura o close)
J3 = {
    "pedro-close": ("A", PEDRO + " Close portrait, head and shoulders only, filling most of the image, facing the viewer "
                    "slightly to the right: frozen, eyes wide and wet with tears, realizing what he has done, mouth slightly "
                    "open, his breath visible in the cold. Warm orange firelight on the left half of his face, cold blue "
                    "shadow on the right half."),
    "jesus-close": ("B", JESUS + " Close portrait, head and shoulders only, filling most of the image: his body turned away "
                    "toward the right, his head turned back over his left shoulder to look straight at the viewer; a fresh "
                    "bruise on his cheekbone, a steady, sorrowful, merciful gaze, not angry, not smiling. Warm oil-lamp "
                    "light from the right, deep shadow behind him."),
}
BUST = ("Isolated on a perfectly flat plain light grey background (#bdbdbd), no scenery, no frame. The head and shoulders "
        "are entirely inside the image with a margin above the hair.")
for nome, (letra, txt) in J3.items():
    (AQUI / f"{nome}.txt").write_text(KEEP.format(letra) + txt + " " + BUST + " " + STYLE + "\n")
(AQUI / "jobs3.tsv").write_text("".join(f"{n}\t1024x1536\t{FOLHA}\n" for n in J3))
# v4 (Lucas, Ilha GRLP1 17/12 04h1x: «Edição do Lumiverb na nossa arte pintada»): um plano por pedaço de frase, troca de
# pose dentro do plano, multidão por cópia. Poses e cenas que esse ritmo pede.
J4 = {  # com a folha (pessoa A, B ou C); None = sem pessoa da folha
    "pedro-saca": ("A", "1024x1536", PEDRO + " Drawing a short sword from the sheath at his left hip with his right hand, the blade half out, "
                   "body tense and leaning forward, eyes fixed ahead to the right with anger. Orange torchlight from the right, cold "
                   "moonlight rim from the left. " + CUT),
    "malco-antes": ("C", "1024x1536", MALCO + " Holding up a burning torch in his left hand, turning his head toward the left of the image "
                    "in sudden surprise, mouth open, the other hand raised. Lit by the torch. " + CUT),
    "pedro-nega": ("A", "1024x1536", PEDRO + " Denying in panic: both open hands raised in front of his chest, palms out, head turned "
                   "away to the left, eyes wide, shaking his head. Firelight from below-left, cold blue shadow on the right. " + CUT),
    "pedro-jura-close": ("A", "1024x1536", PEDRO + " Close portrait, head and shoulders, shouting an oath with his mouth wide open, right hand "
                         "raised beside his face, veins on the neck, sweat, eyes wide with fear. Warm firelight from below-left, cold "
                         "blue shadow on the right. Isolated on a perfectly flat plain light grey background (#bdbdbd), no scenery."),
    "galo-antes": (None, "1024x1024", "A rooster standing still on nothing, head level, beak closed, alert eye, tail feathers down, a proud dark "
                   "red and black rooster with a tall red comb, the same breed and colours as a classic farm rooster; cold blue "
                   "moonlight rim light. Isolated on a perfectly flat plain light grey background (#bdbdbd), no perch, no scenery."),
    "soldado-tocha": (None, "1024x1536", "One temple guard of Jerusalem walking toward the viewer at night, holding up a burning torch in his "
                      "right hand and a spear in his left, simple bronze helmet, dark cloak, leather armour, hard face lit from below "
                      "by the torch. " + CUT),
    "servos": (None, "1536x1024", "Three servants of the high priest's house, men in plain tunics and cloaks, sitting and crouching side by "
               "side and holding their hands out low toward a fire that is just outside the image at the bottom, faces lit "
               "orange from below, the rest in cold blue night shadow, chatting quietly. Full bodies, the group isolated on a "
               "perfectly flat plain light grey background (#bdbdbd), no floor, no fire, no scenery."),
    "jesus-chama": ("B", "1024x1536", JESUS + " Standing on a beach at dawn, turned three-quarters to the right, his right arm raised high "
                    "calling out across the water, mouth slightly open, a warm gentle face. Soft gold dawn light from the left. " + CUT),
    "cen-barco": (None, "1536x1024", "Dawn on the Sea of Galilee seen from the water: a small wooden fishing boat in the middle ground with "
                  "four tired fishermen hauling an empty wet net over the side, one broad bearded fisherman in a brown tunic and "
                  "slate-blue cloak standing at the bow looking toward the shore; calm grey-blue water with mist, a faint gold sun "
                  "low over the hills, a tiny distant figure in white standing beside a small fire on the far shore. Full-bleed "
                  "painting filling the whole canvas edge to edge, no border."),
}
for nome, (letra, tam, txt) in J4.items():
    (AQUI / f"{nome}.txt").write_text((KEEP.format(letra) if letra else "") + txt + " " + STYLE + "\n")
(AQUI / "jobs4.tsv").write_text("".join(f"{n}\t{tam}\t{FOLHA if letra else ''}\n" for n, (letra, tam, _) in J4.items()))
print(len(J1), "+", len(J2), "+", len(J3), "+", len(J4), "pedidos")
