"""Generates og.png (1200x630), the link-preview image, from the same wave band as
favicon.py, so the mark and the preview can't drift. Run: python og.py  (needs Pillow)

The favicon draws one swelling band across a 32-unit square. The preview keeps the
band's height and colours and lets it run across the wider frame, one full extra swell,
so the mark reads the same at 1200 px as at 16 px. No text: the page title and
description carry the words.
"""
import math
from PIL import Image, ImageDraw
import favicon as fav

W, H = 1200, 630
S = H / fav.U                      # px per design unit (the favicon's full height)
SPAN = W / S                       # frame width in design units


def band(n=400):
    top, bot = [], []
    for i in range(n + 1):
        u = i / n
        x = -1 + (SPAN + 2) * u
        # Same wave as the favicon, stretched so it keeps its wavelength in design units.
        k = (SPAN + 2) / 34
        y = 17 + 5 * math.sin(2 * math.pi * 1.1 * k * u + 0.4)
        # The favicon swells once around v = 0.35; repeat that swell once per wave period.
        v = u * k
        swell = max(math.exp(-((v - (0.35 + j / 1.1)) / 0.28) ** 2) for j in range(-1, 4))
        t = fav.T_MIN + (fav.T_MAX - fav.T_MIN) * swell
        top.append((x, y - t / 2))
        bot.append((x, y + t / 2))
    return top + bot[::-1]


big = 2
im = Image.new("RGB", (W * big, H * big), fav.BG)
ImageDraw.Draw(im).polygon([(x * S * big, y * S * big) for x, y in band()], fill=fav.FG)
im = im.resize((W, H), Image.LANCZOS)
im.save("og.png", optimize=True)
print("og.png", im.size)
