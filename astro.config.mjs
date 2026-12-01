import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeLinkLang from './src/i18n/rehype-link-lang.mjs';
import cspInlineHashes from './src/csp-inline-hashes.mjs';

export default defineConfig({
  site: 'https://www.fairmorph.org',
  base: '/',

  // Modern Astro 7 unified Markdown pipeline configuration
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex, rehypeLinkLang],
    }),
  },

  // Content Security Policy as a <meta> element in every page; GitHub Pages sets no
  // headers of its own. Astro adds the hashes of the inline scripts. Inline style
  // attributes (KaTeX, Starlight) need 'unsafe-inline' for styles, and the search
  // (Pagefind) runs WebAssembly. Starlight's inline scripts are hashed after the
  // build (src/csp-inline-hashes.mjs). The CI badges of the mirrored READMEs come
  // from github.com; KaTeX's stylesheet embeds a font as a data: URL.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data: https://github.com",
        "font-src 'self' data:",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ],
      scriptDirective: { resources: ["'self'", "'wasm-unsafe-eval'"] },
      styleDirective: { resources: ["'self'", "'unsafe-inline'"] },
    },
  },

  integrations: [
    cspInlineHashes(),
    starlight({
      title: 'FAIRmorph',
      description: 'Open-source desktop software that guides ecological researchers from raw field data to documented, checked and reusable data packages.',
      logo: {
        src: './src/assets/logo.png',
      },
      // The image shown when a page is shared; Starlight sets the other Open Graph tags.
      head: [
        // Links to other sites send only the origin (no path) of the page they come from.
        { tag: 'meta', attrs: { name: 'referrer', content: 'strict-origin-when-cross-origin' } },
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://www.fairmorph.org/og-image.png' } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: 'FAIRmorph – Guided FAIR data preparation for ecology' } },
      ],
      // The theme's own focus ring on code blocks is too faint (WCAG 1.4.11); the
      // accent colour has enough contrast in both themes.
      expressiveCode: {
        styleOverrides: { focusBorder: 'var(--sl-color-text-accent)' },
      },
      components: {
        Header: './src/components/Header.astro',
        Footer: './src/components/Footer.astro',
        Sidebar: './src/components/Sidebar.astro',
      },
      // German pages: page language and the strings of the page itself (src/i18n/german-pages.mjs).
      routeMiddleware: './src/routeData.ts',
      customCss: [
        'katex/dist/katex.min.css',
        './src/styles/custom.css',
      ],
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/fairmorph',
        },
      ],
      // A short sidebar with the main pages only. Every other mirrored page is
      // still published and linked from the overview page of its section.
      sidebar: [
        {
          label: 'Get started',
          items: [
            { label: 'Prototype Fund (DE)', slug: 'guide/prototype-fund', attrs: { hreflang: 'de' } },
            { label: 'Concept and background', slug: 'guide/overview' },
            { label: 'Try the demonstrator', slug: 'guide/try-the-demonstrator' },
            { label: 'Installation', slug: 'guide/installation' },
          ],
        },
        {
          label: 'Engine',
          items: [
            { label: 'Overview', slug: 'engine' },
            { label: 'Installation', slug: 'engine/install' },
            { label: 'User guide', slug: 'engine/docs/user-guide' },
            { label: 'CLI and Python API', slug: 'engine/docs/api-reference' },
          ],
        },
        {
          label: 'Workbench',
          items: [
            { label: 'Overview', slug: 'workbench' },
            { label: 'Installation', slug: 'workbench/install' },
            { label: 'User guide', slug: 'workbench/docs/user-guide' },
          ],
        },
        {
          // Collapsed except on its own pages; the chapters follow spec/ of fairmorph-specification.
          label: 'Specification v0.2',
          collapsed: true,
          items: [{ autogenerate: { directory: 'spec' } }],
        },
        { label: 'Tested on real data', link: '/validations/' },
      ],
    }),
  ],
});