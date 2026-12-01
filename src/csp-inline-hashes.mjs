import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

// Astro's CSP hashes the scripts it bundles but not Starlight's `is:inline` scripts
// (theme, sidebar state, search shortcut). After the build, this adds the hash of
// every inline script of a page to the `script-src` of that page's CSP <meta>.
const meta = /(<meta http-equiv="content-security-policy" content="[^"]*script-src )([^;"]*)/;
const inline = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g;

export default function cspInlineHashes() {
	return {
		name: 'csp-inline-hashes',
		hooks: {
			'astro:build:done': ({ dir }) => {
				const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
					e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.html') ? [path.join(d, e.name)] : []);
				for (const file of walk(fileURLToPath(dir))) {
					const html = fs.readFileSync(file, 'utf8');
					if (!meta.test(html)) continue;
					const hashes = new Set();
					for (const [, body] of html.matchAll(inline)) {
						hashes.add(`'sha256-${createHash('sha256').update(body).digest('base64')}'`);
					}
					const out = html.replace(meta, (all, head, sources) => {
						const known = new Set(sources.trim().split(/\s+/));
						return head + [...known, ...[...hashes].filter((h) => !known.has(h))].join(' ');
					});
					fs.writeFileSync(file, out);
				}
			},
		},
	};
}
