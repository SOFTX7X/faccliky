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

`banner-catalogo.jpg` não é enviado à mão: é um quadro extraído de
`public/videos/catalogo.mp4` e serve de imagem de espera do banner.

Para regerar o vídeo do banner depois de trocar os pôsteres:

```
python3 tools/make-banner-video.py          # requer Pillow, numpy e ffmpeg
cp /tmp/banner.mp4 public/videos/catalogo.mp4
```
