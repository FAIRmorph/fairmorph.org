import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import { pageLang } from './i18n/german-pages.mjs';

// German pages get `lang="de"` on <html> and <main> (WCAG 3.1.1). The strings that
// belong to the page itself – the skip link and the table of contents – are German
// as well; the site navigation stays English and is marked `lang="en"` in the
// component overrides.
const german: Record<string, string> = {
	'skipLink.label': 'Zum Inhalt springen',
	'tableOfContents.onThisPage': 'Auf dieser Seite',
	'tableOfContents.overview': 'Überblick',
};

export const onRequest = defineRouteMiddleware((context) => {
	const route = context.locals.starlightRoute;
	if (pageLang(route.id) !== 'de') return;
	route.lang = 'de';
	route.entryMeta = { ...route.entryMeta, lang: 'de' };
	const first = route.toc?.items[0];
	if (first) first.text = german['tableOfContents.overview'];
	const t = context.locals.t;
	context.locals.t = Object.assign(
		(key: string, options?: object) => german[key] ?? t(key as never, options as never),
		t,
	) as typeof t;
});
