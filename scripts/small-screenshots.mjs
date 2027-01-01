// Copyright 2026 The radiusward Authors
// SPDX-License-Identifier: Apache-2.0
// A smaller copy of each console screenshot, for a phone and for a plain (not high-density) desktop screen.
//
// The screenshots are 2000 × 1250. A phone shows one 280 to 390 points wide, which is at most 1170 pixels on its
// screen, so 1200 is the width that serves every phone and no more: <name>-1200.webp beside <name>.webp. A page offers
// both (srcset) and the browser takes the one its screen needs; the full size stays for large screens and for the
// click that enlarges it. The Shot component offers the small copy only when the file is there.
//
// Run it after adding or replacing a screenshot, from the repository root, and commit the result:
//
//     node scripts/small-screenshots.mjs
//
// sharp comes with Astro, which uses it for its own image handling.
import { readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

const WIDTH = 1200;
const folder = 'public/images/console';
const kb = async (file) => `${Math.round((await stat(file)).size / 1024)} KB`;

for (const name of (await readdir(folder)).sort()) {
	if (!name.endsWith('.webp') || name.endsWith(`-${WIDTH}.webp`)) continue;
	const full = join(folder, name);
	const small = join(folder, name.replace(/\.webp$/, `-${WIDTH}.webp`));
	await sharp(full).resize({ width: WIDTH }).webp({ quality: 82, effort: 6 }).toFile(small);
	console.log(`${name}: ${await kb(full)} → ${await kb(small)}`);
}
