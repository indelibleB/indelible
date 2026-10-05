# Pairs with render-mark-3d-snapshot.mjs: python3 finish-mark-3d-snapshot.py <render.png> <name> 4096,2048
# Crops a render to the mark with an even margin, square, and writes it at the requested sizes.
import sys
from PIL import Image
src, base, sizes = sys.argv[1], sys.argv[2], [int(x) for x in sys.argv[3].split(',')]
im = Image.open(src).convert('RGBA')
l, t, r, b = im.getchannel('A').point(lambda a: 255 if a > 8 else 0).getbbox()
side = int(max(r - l, b - t) * 1.08); cx, cy = (l + r) // 2, (t + b) // 2
sq = Image.new('RGBA', (side, side), (0, 0, 0, 0)); sq.paste(im, (side // 2 - cx, side // 2 - cy))
for s in sizes:
    sq.resize((s, s), Image.LANCZOS).save(f'{base}-{s}.png', optimize=True); print('wrote', f'{base}-{s}.png')
