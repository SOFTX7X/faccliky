"""Gera o vídeo de fundo do banner a partir dos pôsteres do catálogo.
Parede de capas em parallax, graduada em tom escuro, em loop perfeito."""
import subprocess, math, random
import numpy as np
from PIL import Image, ImageFilter

import os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'public', 'images') + os.sep
OUT = '/tmp/banner.mp4'
NAMES = ["the-mentalist","peaky-blinders","breaking-bad","homem-aranha","supernatural",
         "panico-6","the-purge","john-wick-2","a-hora-do-mal","black-phone"]

W, H = 1440, 810          # saída final
OW, OH = 1540, 866        # canvas maior, para o zoom suave
FPS, DUR = 25, 20         # loop de 20 s
FRAMES = FPS * DUR

PW, PH = 200, 300         # tamanho do pôster
GAP = 12
PERIOD = len(NAMES) * (PW + GAP)

posters = {}
for n in NAMES:
    im = Image.open(SRC + n + '.jpg').convert('RGB')
    # recorte central na proporção 2:3
    r = max(PW / im.width, PH / im.height)
    im = im.resize((max(1, round(im.width * r)), max(1, round(im.height * r))), Image.LANCZOS)
    l, t = (im.width - PW) // 2, (im.height - PH) // 2
    posters[n] = im.crop((l, t, l + PW, t + PH))

def strip(order, blur, dim):
    """Faixa horizontal repetida duas vezes, para o loop não ter emenda."""
    s = Image.new('RGB', (PERIOD * 2, PH), (10, 10, 12))
    for k in range(2):
        for i, n in enumerate(order):
            s.paste(posters[n], (k * PERIOD + i * (PW + GAP), 0))
    if blur:
        s = s.filter(ImageFilter.GaussianBlur(blur))
    if dim != 1.0:
        s = Image.fromarray((np.asarray(s, np.float32) * dim).clip(0, 255).astype(np.uint8))
    return s

rnd = random.Random(7)
orders = []
for i in range(3):
    o = NAMES[:]
    rnd.shuffle(o)
    orders.append(o)

# linhas: (faixa, y, voltas por loop, sentido)
ROWS = [
    (strip(orders[0], 1.6, 0.68), -46, 1, -1),   # fundo: desfocada e mais escura
    (strip(orders[1], 0.0, 1.00), 268, 1, +1),   # meio: nítida
    (strip(orders[2], 0.9, 0.80), 582, 2, -1),   # frente: mais rápida
]

# máscaras fixas: vinheta + desvanecer no topo e na base
yy, xx = np.mgrid[0:OH, 0:OW].astype(np.float32)
nx, ny = (xx / OW - .5) * 2, (yy / OH - .5) * 2
vig = np.clip(1.0 - 0.60 * (nx ** 2 * 0.80 + ny ** 2), 0.20, 1.0)
fade = np.clip(np.minimum(yy / (OH * 0.17), (OH - yy) / (OH * 0.19)), 0, 1) ** 0.85
mask = (vig * (0.30 + 0.70 * fade))[..., None]
BG = np.array([9, 9, 11], np.float32)

ff = subprocess.Popen([
    'ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24',
    '-s', f'{W}x{H}','-r',str(FPS),'-i','pipe:0','-an',
    '-c:v','libx264','-preset','slow','-crf','27','-pix_fmt','yuv420p',
    '-profile:v','high','-g',str(FPS*2),'-movflags','+faststart', OUT],
    stdin=subprocess.PIPE)

for f in range(FRAMES):
    p = f / FRAMES
    canvas = Image.new('RGB', (OW, OH), (9, 9, 11))
    for s, y, turns, direction in ROWS:
        off = int(round((p * turns * PERIOD) % PERIOD))
        x = off if direction < 0 else PERIOD - off
        canvas.paste(s.crop((x, 0, x + OW, PH)), (0, y))

    a = np.asarray(canvas, np.float32)
    # graduação: escurecer, tirar um pouco de saturação, sombras levemente frias
    lum = a @ np.array([0.299, 0.587, 0.114], np.float32)
    a = lum[..., None] + (a - lum[..., None]) * 0.80
    # compressao suave dos realces: capas claras nao estouram sobre o texto
    a = 255.0 * (a / 255.0) ** 1.22
    a *= 0.62
    # leve calor nas sombras, para conversar com o vermelho da marca
    a += (1.0 - lum[..., None] / 255.0) * np.array([7.0, 1.0, 3.0], np.float32)
    a = a * mask + BG * (1 - mask)
    frame = Image.fromarray(a.clip(0, 255).astype(np.uint8))

    # respiração suave do enquadramento, com período igual ao do loop
    z = 1.0 + 0.030 * (1 - math.cos(2 * math.pi * p)) / 2
    cw, ch = OW / z, OH / z
    frame = frame.crop((round((OW - cw) / 2), round((OH - ch) / 2),
                        round((OW + cw) / 2), round((OH + ch) / 2))).resize((W, H), Image.LANCZOS)
    ff.stdin.write(frame.tobytes())

ff.stdin.close()
print('ffmpeg exit:', ff.wait())
