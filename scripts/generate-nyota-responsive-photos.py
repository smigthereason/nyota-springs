#!/usr/bin/env python3
"""Generate WebP delivery derivatives from exact local originals (requires Pillow).
Run from the repository root after importing WordPress photographs. Originals are never edited.
Existing hash-keyed variants are reused. No remote media is downloaded by this script.
"""
import hashlib
import json
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path('public')
OUTPUT = ROOT / 'responsive-photos'
MANIFEST = Path('src/data/responsive-photos.json')
WIDTHS = (480, 768, 1080, 1440, 1920)
OUTPUT.mkdir(exist_ok=True)
manifest = {}
for path in sorted(ROOT.rglob('*')):
    if not path.is_file() or path.suffix.lower() not in ('.jpg', '.jpeg', '.png'):
        continue
    if path.parent.name == 'brand' or path.name == 'logo.png' or 'poster' in path.name.lower():
        continue
    raw = path.read_bytes()
    digest = hashlib.sha256(raw).hexdigest()
    key = '/' + path.relative_to(ROOT).as_posix()
    with Image.open(path) as original:
        image = ImageOps.exif_transpose(original)
        if 'A' in image.getbands() or 'transparency' in image.info:
            # Never discard transparency from PNG artwork.
            continue
        # Keep embedded ICC colour profiles where available.
        icc = image.info.get('icc_profile')
        image = image.convert('RGB')
        width, height = image.size
        if width < 480:
            continue
        variants = []
        for target in sorted(set([n for n in WIDTHS if n < width] + [width])):
            name = f'{digest[:20]}-{target}.webp'
            destination = OUTPUT / name
            if not destination.exists():
                scaled = image if target == width else image.resize((target, round(height * target / width)), Image.Resampling.LANCZOS)
                options = {'quality': 88 if target == width else 85, 'method': 4}
                if icc:
                    options['icc_profile'] = icc
                scaled.save(destination, 'WEBP', **options)
            if destination.stat().st_size < len(raw):
                variants.append({'width': target, 'src': '/responsive-photos/' + name})
            else:
                destination.unlink(missing_ok=True)
        if not variants or variants[-1]['width'] != width:
            variants.append({'width': width, 'src': key})
        manifest[key] = {'width': width, 'height': height, 'sha256': digest, 'variants': variants}
MANIFEST.write_text(json.dumps(manifest, indent=2) + '\n')
print(f'{len(manifest)} original photographs indexed; {len(list(OUTPUT.glob("*.webp")))} WebP files available.')
