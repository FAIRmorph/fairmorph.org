import path from 'node:path';
import { pageLang } from './german-pages.mjs';

const docsRoot = path.resolve('src/content/docs');
const ownSite = /^https:\/\/(www\.)?fairmorph\.org(?=\/)/;

// Adds `hreflang` to every link from a page in one language to a page of the
// site in the other (WCAG 3.1.2), also in the Markdown mirrored from other
// repositories, so that links to the German pages need no markup in the source.
export default function rehypeLinkLang() {
	return (tree, file) => {
		const source = file.history[0];
		if (!source || !source.startsWith(docsRoot)) return;
		const relative = path.relative(docsRoot, source).replace(/\.mdx?$/, '');
		const own = pageLang(relative);
		const walk = (node) => {
			if (node.type === 'element' && node.tagName === 'a' && typeof node.properties?.href === 'string') {
				const href = node.properties.href.replace(ownSite, '');
				if (href.startsWith('/')) {
					const target = pageLang(href.split(/[?#]/)[0]);
					if (target !== own) node.properties.hrefLang = target;
				}
			}
			node.children?.forEach(walk);
		};
		walk(tree);
	};
}
