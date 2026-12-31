// Copyright 2026 The radiusward Authors
// SPDX-License-Identifier: Apache-2.0
// The sitemap's <lastmod>: when a page's own content last changed, from git. A change to the layout or the styles
// does not count, so search engines can trust the date. Without full git history (a shallow clone) the dates would
// all be the last commit's: then no page gets one.
import { execFileSync } from 'node:child_process';

/** The files a page's content comes from, beyond the shared layout. */
function sources(pathname: string): string[] {
	switch (pathname) {
		case '/':
			return ['src/pages/index.astro', 'src/components/Home.astro'];
		case '/product/':
			return ['src/pages/product.astro'];
		case '/reliability/':
			return ['src/pages/reliability/index.astro', 'src/components/ScenarioDiagram.astro', 'src/data/scenarios.ts'];
		case '/solutions/':
			return ['src/pages/solutions/index.mdx'];
		case '/docs/':
			return ['src/pages/docs/index.astro'];
		default: {
			const part = pathname.match(/^\/(product|solutions)\/(.+)\/$/);
			if (part) return [`src/pages/${part[1]}/${part[2]}.mdx`];
			const m = pathname.match(/^\/docs\/(.+)\/$/);
			return m ? [`src/content/docs/${m[1]}.mdx`] : [];
		}
	}
}

function git(...args: string[]): string {
	return execFileSync('git', args, { encoding: 'utf8' }).trim();
}

let history: boolean | undefined;

/** The date of the last commit that changed the page's content, or undefined when git cannot tell it truthfully. */
export function lastModified(pathname: string): string | undefined {
	if (history === undefined) {
		try {
			history = git('rev-parse', '--is-shallow-repository') === 'false';
		} catch {
			history = false;
		}
		if (!history) console.warn('[lastmod] no full git history: the sitemap gets no <lastmod>');
	}
	const files = sources(pathname);
	if (!history || files.length === 0) return undefined;
	const date = git('log', '-1', '--format=%cI', '--', ...files);
	return date || undefined;
}
