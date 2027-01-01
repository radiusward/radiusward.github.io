// Copyright 2026 The radiusward Authors
// SPDX-License-Identifier: Apache-2.0
// A step of the build (a plug-in of the Markdown processor, see astro.config.mjs): on every page written in MDX, the
// first use of a glossary term in running text becomes a link to its explanation, with the explanation as the link's
// title. The pages themselves are not edited, so the ones imported from the server repository stay as they came.
//
// Only the text of paragraphs, list items and table cells is looked at, also inside a note (Callout). Headings, code,
// links and the cards (which are links) are left alone, and so is a term on the page that explains it in full.
import { GLOSSARY_PATH, TERMS } from './glossary.ts';

type Node = { type: string; tagName?: string; name?: string | null; value?: string };
type Context = { parent(node: Node): Node | undefined; replaceNode(node: Node, with_: unknown[]): void };

const linked = TERMS.filter((t) => t.match).map((t) => ({ ...t, pattern: new RegExp(`(?<![\\w-])(?:${t.match})(?![\\w-])`, t.flags ?? '') }));
const TEXT_IN = new Set(['p', 'li', 'td']);
const THROUGH = new Set(['strong', 'em', 'ul', 'ol', 'table', 'thead', 'tbody', 'tr', 'blockquote']);

/** One plug-in per page: what it has linked so far belongs to that page. */
export function glossaryLinks({ fileURL }: { fileURL: URL | undefined }) {
	const path = decodeURIComponent(fileURL?.pathname ?? '');
	if (path.endsWith('/concepts/glossary.mdx')) return null;
	// a term is not linked on the page that is its own explanation, or where the word means something else
	const page = path.replace(/^.*\/src\/(content|pages)/, '').replace(/(\/index)?\.mdx?$/, '/');
	const open = linked.filter((t) => !(t.see && page === t.see) && !(t.except && page.includes(t.except)));
	const done = new Set<string>();

	// running text: inside a paragraph, a list item or a table cell, and inside nothing that is a link, code or a heading
	const running = (node: Node, ctx: Context) => {
		let inText = false;
		for (let up = ctx.parent(node); up && up.type !== 'root'; up = ctx.parent(up)) {
			if (up.type === 'element' && up.tagName) {
				if (TEXT_IN.has(up.tagName)) inText = true;
				else if (!THROUGH.has(up.tagName)) return false;
			} else if (!(up.type === 'mdxJsxFlowElement' && up.name === 'Callout')) {
				return false;
			}
		}
		return inText;
	};

	return {
		name: 'glossary-links',
		text(node: Node, ctx: Context) {
			if (!node.value || done.size === open.length || !running(node, ctx)) return;
			const out: unknown[] = [];
			let rest = node.value;
			for (;;) {
				let first: { at: number; length: number; term: (typeof linked)[number] } | undefined;
				for (const term of open) {
					if (done.has(term.id)) continue;
					const m = term.pattern.exec(rest);
					if (m && (!first || m.index < first.at)) first = { at: m.index, length: m[0].length, term };
				}
				if (!first) break;
				done.add(first.term.id);
				if (first.at > 0) out.push({ type: 'text', value: rest.slice(0, first.at) });
				out.push({
					type: 'element',
					tagName: 'a',
					properties: { className: ['term'], href: `${GLOSSARY_PATH}#${first.term.id}`, title: first.term.short },
					children: [{ type: 'text', value: rest.slice(first.at, first.at + first.length) }],
				});
				rest = rest.slice(first.at + first.length);
			}
			if (out.length === 0) return;
			if (rest) out.push({ type: 'text', value: rest });
			ctx.replaceNode(node, out);
		},
	};
}
