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
