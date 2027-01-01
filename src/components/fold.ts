// Copyright 2026 The radiusward Authors
// SPDX-License-Identifier: Apache-2.0
// The menus that fold away under the header on a small screen: "Documentation menu" and "On this page".
// <details class="fold" data-fold="860"> floats over the page up to that width (the class `floating`): one is open
// at a time, and a choice, a click elsewhere or Escape closes it (Escape puts the focus back on its heading, so the
// keyboard does not lose its place). Above that width, data-fold-wide="open" keeps it
// open, as the documentation's side menu is. Without JavaScript nothing floats: each one opens in place.
const folds = [...document.querySelectorAll<HTMLDetailsElement>('details.fold[data-fold]')];
const floats = (d: HTMLDetailsElement) => d.classList.contains('floating');
const close = (except?: HTMLDetailsElement) => folds.forEach((d) => { if (d !== except && floats(d)) d.open = false; });

for (const d of folds) {
	const narrow = matchMedia(`(max-width: ${d.dataset.fold}px)`);
	const fit = () => {
		d.classList.toggle('floating', narrow.matches);
		d.open = !narrow.matches && d.dataset.foldWide === 'open';
	};
	fit();
	narrow.addEventListener('change', fit);
	d.addEventListener('toggle', () => { if (d.open && floats(d)) close(d); });
	d.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => { if (floats(d)) d.open = false; }));
}
if (folds.length > 0) {
	document.addEventListener('click', (e) => { if (!folds.some((d) => d.contains(e.target as Node))) close(); });
	document.addEventListener('keydown', (e) => {
		if (e.key !== 'Escape') return;
		const held = folds.find((d) => d.open && floats(d) && d.contains(document.activeElement));
		close();
		held?.querySelector('summary')?.focus();
	});
}
