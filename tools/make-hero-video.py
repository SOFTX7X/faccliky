"""Gera o vídeo da vitrine do topo a partir dos pôsteres do catálogo.
Três fileiras de capas em parallax, com brilho de tela e varredura de luz.
Loop perfeito. Requer Pillow, numpy e ffmpeg.

    python3 tools/make-hero-video.py
    cp /tmp/vitrine.mp4 public/videos/vitrine.mp4
"""
import os, math, random, subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'public', 'images') + os.sep
OUT = '/tmp/vitrine.mp4'

NAMES = ["the-mentalist","peaky-blinders","breaking-bad","homem-aranha","supernatural",
         "panico-6","the-purge","john-wick-2","a-hora-do-mal","black-phone"]

W, H = 1280, 720
FPS, DUR = 25, 18
FRAMES = FPS * DUR

PW, PH, GAP, RAD = 153, 230, 14, 9
PERIOD = len(NAMES) * (PW + GAP)

# máscara de cantos arredondados, igual para todos os pôsteres
corner = Image.new('L', (PW, PH), 0)
ImageDraw.Draw(corner).rounded_rectangle([0, 0, PW - 1, PH - 1], RAD, fill=255)

posters = {}
for n in NAMES:
    im = Image.open(SRC + n + '.jpg').convert('RGB')
    r = max(PW / im.width, PH / im.height)
    im = im.resize((max(1, round(im.width * r)), max(1, round(im.height * r))), Image.LANCZOS)
    l, t = (im.width - PW) // 2, (im.height - PH) // 2
    posters[n] = im.crop((l, t, l + PW, t + PH))

def strip(order, dim):
    """Fileira repetida duas vezes, para a volta do loop não ter emenda."""
    s = Image.new('RGB', (PERIOD * 2, PH), (12, 12, 14))
    for k in range(2):
        for i, n in enumerate(order):
            s.paste(posters[n], (k * PERIOD + i * (PW + GAP), 0), corner)
    if dim != 1.0:
        s = Image.fromarray((np.asarray(s, np.float32) * dim).clip(0, 255).astype(np.uint8))
    return s

rnd = random.Random(11)
orders = []
for _ in range(3):
    o = NAMES[:]
    rnd.shuffle(o)
    orders.append(o)

ROWS = [
    (strip(orders[0], 0.80), -32, 1, -1),
    (strip(orders[1], 1.00), 213, 1, +1),
    (strip(orders[2], 0.88), 458, 2, -1),
]

yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
nx, ny = (xx / W - .5) * 2, (yy / H - .5) * 2
vig = np.clip(1.0 - 0.30 * (nx ** 2 * 0.7 + ny ** 2), 0.55, 1.0)[..., None]
diag = (xx / W + yy / H) / 2.0          # base da varredura de luz
BG = np.array([12, 12, 14], np.float32)

ff = subprocess.Popen([
    'ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24',
    '-s', f'{W}x{H}','-r',str(FPS),'-i','pipe:0','-an',
    '-c:v','libx264','-preset','slow','-crf','28','-pix_fmt','yuv420p',
    '-profile:v','high','-g',str(FPS*2),'-movflags','+faststart', OUT],
    stdin=subprocess.PIPE)

for f in range(FRAMES):
    p = f / FRAMES
    canvas = Image.new('RGB', (W, H), (12, 12, 14))
    for s, y, turns, direction in ROWS:
        off = int(round((p * turns * PERIOD) % PERIOD))
        x = off if direction < 0 else PERIOD - off
        canvas.paste(s.crop((x, 0, x + W, PH)), (0, y))

    a = np.asarray(canvas, np.float32)
    lum = a @ np.array([0.299, 0.587, 0.114], np.float32)
    a = lum[..., None] + (a - lum[..., None]) * 1.06   # um pouco mais de cor
    a *= 0.96
    a *= vig
    # varredura de luz suave, com o mesmo período do loop
    sweep = np.exp(-(((diag - (p * 1.6 - 0.3)) / 0.16) ** 2))[..., None]
    a += sweep * 26.0
    a = np.maximum(a, BG * 0.6)
    ff.stdin.write(Image.fromarray(a.clip(0, 255).astype(np.uint8)).tobytes())

ff.stdin.close()
print('ffmpeg exit:', ff.wait(), '->', OUT)
