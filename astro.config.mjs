import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeLinkLang from './src/i18n/rehype-link-lang.mjs';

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

  integrations: [
    starlight({
      title: 'FAIRmorph',
      description: 'Open-source desktop software that guides ecological researchers from raw field data to documented, checked and reusable data packages.',
      logo: {
        src: './src/assets/logo.png',
      },
      // The image shown when a page is shared; Starlight sets the other Open Graph tags.
      head: [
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