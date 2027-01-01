#!/usr/bin/env python3
# Copyright 2026 The radiusward Authors
# SPDX-License-Identifier: Apache-2.0
"""The few symbols the site uses (arrows, the non-breaking hyphen of "Wi‑Fi", ⌘, ✔ ...), as three small font files.

The font packages keep those symbols in one "extra" file per family, about 100 KB for Inter, and every page fetched
it for a dozen characters. This script cuts the symbols the pages use, plus a list of likely ones, out of those files:

    src/assets/fonts/<family>-symbols.woff2   the glyphs, all weights, same outlines
    src/styles/symbol-fonts.css               one @font-face per family, for exactly those characters

The style sheet is loaded after the packages' own, so a browser takes these characters from the small file. A symbol
that is not in it still shows: the browser then fetches the package's large file, as before. The script names such
symbols, so run it again after adding a new one to a page.

Run it after a build, from the repository root, and commit the result:

    npm run build
    python3 -m venv /tmp/fontenv && /tmp/fontenv/bin/pip install fonttools brotli
    /tmp/fontenv/bin/python scripts/symbol-fonts.py

The fonts are under the SIL Open Font License 1.1 (public/fonts-license.txt), which allows a cut-down copy.
"""
import re
import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parent.parent
FAMILIES = {  # package, and the family name its style sheet declares
    'inter': 'Inter Variable',
    'inter-tight': 'Inter Tight Variable',
    'jetbrains-mono': 'JetBrains Mono Variable',
}
# symbols a page may well use next: they cost a few hundred bytes each, and save a second run of this script
LIKELY = '←↑→↓↔↕↖↗↘↙↩↪↵⇧⌘⌥⌃⎋⏎‐‑‒―′″✓✔✗✘≤≥≠≈∞№●○■□▲▼▶◀★☆⚠ℹ'


def ranges(text: str) -> set[int]:
    """The code points of a CSS unicode-range value."""
    points: set[int] = set()
    for part in text.split(','):
        part = part.strip().removeprefix('U+')
        low, _, high = part.partition('-')
        points.update(range(int(low, 16), int(high or low, 16) + 1))
    return points


def used() -> set[int]:
    """Every character outside ASCII in the built pages, their styles and their scripts."""
    dist = ROOT / 'dist'
    if not (dist / 'index.html').exists():
        sys.exit('no built site: run "npm run build" first')
    points: set[int] = set()
    for file in dist.rglob('*'):
        if file.suffix in ('.html', '.css', '.js') and 'pagefind' not in file.parts:
            points.update(ord(c) for c in file.read_text(encoding='utf-8') if ord(c) > 0x7E)
    return points


def css_range(points: list[int]) -> str:
    """Code points as a unicode-range value, neighbours joined."""
    parts, start, last = [], points[0], points[0]
    for p in points[1:] + [None]:
        if p is not None and p == last + 1:
            last = p
            continue
        parts.append(f'U+{start:X}' if start == last else f'U+{start:X}-{last:X}')
        start = last = p
    return ', '.join(parts)


def main() -> None:
    on_pages = used()
    out = ROOT / 'src' / 'assets' / 'fonts'
    out.mkdir(parents=True, exist_ok=True)
    rules = [
        '/* Copyright 2026 The radiusward Authors */',
        '/* SPDX-License-Identifier: Apache-2.0 */',
        '/* Written by scripts/symbol-fonts.py: do not edit, run the script. The symbols the pages use, from a small file',
        '   of our own in place of the font packages\' large "extra" file. Loaded after the packages\' style sheets: of two',
        '   faces that hold a character, a browser takes the one declared last. */',
    ]
    for package, family in FAMILIES.items():
        folder = ROOT / 'node_modules' / '@fontsource-variable' / package
        sheet = (folder / 'index.css').read_text()
        face = next(f for f in re.findall(r'@font-face\s*\{(.*?)\}', sheet, flags=re.S) if '-extra-wght-normal' in f)
        source = folder / 'files' / f'{package}-extra-wght-normal.woff2'
        weight = re.search(r'font-weight:\s*([^;]+);', face).group(1)
        in_extra = ranges(re.search(r'unicode-range:\s*([^;]+);', face).group(1))
        in_font = set(TTFont(source).getBestCmap())

        wanted = sorted((on_pages | {ord(c) for c in LIKELY}) & in_extra & in_font)
        options = subset.Options()
        options.flavor = 'woff2'
        options.layout_features = ['*']  # the font's own alternates of these glyphs stay
        options.notdef_outline = True
        font = subset.load_font(str(source), options)
        cutter = subset.Subsetter(options)
        cutter.populate(unicodes=wanted)
        cutter.subset(font)
        target = out / f'{package}-symbols.woff2'
        subset.save_font(font, str(target), options)

        rules.append(
            f"@font-face {{\n\tfont-family: '{family}';\n\tfont-style: normal;\n\tfont-display: swap;\n"
            f"\tfont-weight: {weight};\n\tsrc: url('../assets/fonts/{target.name}') format('woff2-variations');\n"
            f"\tunicode-range: {css_range(wanted)};\n}}"
        )
        here = sorted(on_pages & in_extra & in_font)
        missing = sorted(on_pages & in_extra - in_font)
        print(f'{family}: {len(wanted)} symbols, {target.stat().st_size / 1024:.1f} KB '
              f'(the package file: {source.stat().st_size / 1024:.0f} KB)')
        print('  on the pages: ' + ' '.join(chr(p) for p in here))
        if missing:
            print('  on the pages but not in this font (drawn by a system font, as before): '
                  + ' '.join(f'{chr(p)} U+{p:04X}' for p in missing))
    (ROOT / 'src' / 'styles' / 'symbol-fonts.css').write_text('\n'.join(rules) + '\n')


if __name__ == '__main__':
    main()
