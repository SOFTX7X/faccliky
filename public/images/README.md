# Imagens BLACKE IPTV
Envie arquivos JPEG autorizados com estes nomes exatos:

- banner.jpg
- the-mentalist.jpg
- peaky-blinders.jpg
- breaking-bad.jpg
- homem-aranha.jpg
- supernatural.jpg
- panico-6.jpg
- the-purge.jpg
- john-wick-2.jpg
- a-hora-do-mal.jpg
- black-phone.jpg

O deploy é automático após commit na main.
---

`vitrine.jpg` não é enviado à mão: é um quadro de `public/videos/vitrine.mp4`
e serve de imagem de espera da tela do topo.

Para regerar o vídeo do topo depois de trocar os pôsteres:

```
python3 tools/make-hero-video.py        # requer Pillow, numpy e ffmpeg
cp /tmp/vitrine.mp4 public/videos/vitrine.mp4
```

`banner.jpg` e `peaky.mp4` continuam no repositório, mas não são mais usados
pela página.

`vitrine-b.jpg` e `vitrine-c.jpg` também saem de `vitrine.mp4`: são as
telas paradas do notebook e do celular na abertura. Para regerá-las:

```
ffmpeg -y -ss 2  -i public/videos/vitrine.mp4 -frames:v 1 -vf scale=960:-2 -q:v 6 public/images/vitrine-b.jpg
ffmpeg -y -ss 13 -i public/videos/vitrine.mp4 -frames:v 1 -vf scale=620:-2 -q:v 6 public/images/vitrine-c.jpg
```

`aparelhos.jpg` é a imagem da abertura, enviada pronta e recortada no
conteúdo. A antiga vitrine em vídeo (`vitrine.mp4`, `vitrine*.jpg`) e o
`banner.jpg`/`peaky.mp4` continuam no repositório, mas a página não usa
mais nenhum deles.
