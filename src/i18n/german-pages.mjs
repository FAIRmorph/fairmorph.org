// Pages written in German (WCAG 3.1.1, 3.1.2). The rest of the site, including its
// navigation, is in English. Used by the route middleware (page language) and by
// the rehype plugin that marks links between the two languages with `hreflang`.
export const germanPages = [
	'guide/prototype-fund',
	'guide/prototype-fund-technical',
	'impressum',
	'datenschutz',
];

/** Language of a page given by its slug or URL path ('/impressum/', 'impressum'). */
export function pageLang(path) {
	const slug = path.replace(/^\/+|\/+$/g, '').replace(/\/index$/, '');
	return germanPages.includes(slug) ? 'de' : 'en';
}
