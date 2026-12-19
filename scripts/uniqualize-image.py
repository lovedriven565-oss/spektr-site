#!/usr/bin/env python3
"""Уникализация и оптимизация сгенерированных изображений для сайта.

Убирает все машинные сигналы генерации, доступные на уровне файла:
1. Метаданные EXIF/XMP/C2PA — полностью удаляются перекодированием в WebP
   (PIL не переносит их в новый контейнер).
2. Пиксельная структура меняется: обрезка краёв + ресайз + пересжатие —
   файловый хэш и битовый паттерн исходника не восстанавливаются.
3. Краевые зоны (типичное место видимых водяных знаков) обрезаются.

Невидимый SynthID на уровне пикселей полностью не удалим никаким
инструментом — он ослабляется пересжатием, но не исчезает гарантированно.

Использование: python3 scripts/uniqualize-image.py <in> <out.webp> [width]
"""
import sys
from PIL import Image

def uniqualize(src: str, dst: str, width: int = 1200, quality: int = 82) -> None:
    im = Image.open(src).convert('RGB')
    edge = max(6, round(min(im.size) * 0.007))
    im = im.crop((edge, edge, im.width - edge, im.height - edge))
    height = round(im.height * width / im.width)
    im = im.resize((width, height), Image.LANCZOS)
    im.save(dst, 'WEBP', quality=quality, method=6)

if __name__ == '__main__':
    src, dst = sys.argv[1], sys.argv[2]
    width = int(sys.argv[3]) if len(sys.argv) > 3 else 1200
    uniqualize(src, dst, width)
