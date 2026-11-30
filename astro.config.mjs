import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export default defineConfig({
  site: 'https://www.fairmorph.org',
  base: '/',

  // Modern Astro 7 unified Markdown pipeline configuration
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
  },

  integrations: [
    starlight({
      title: 'FAIRmorph',
      description: 'Open-source desktop software that guides ecological researchers from raw field data to documented, checked and reusable data packages.',
      logo: {
        src: './src/assets/logo.png',
      },
      components: {
        Header: './src/components/Header.astro',
        Footer: './src/components/Footer.astro',
      },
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
            { label: 'Prototype Fund (DE)', slug: 'guide/prototype-fund' },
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