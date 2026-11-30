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
      ],
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/fairmorph',
        },
      ],
      // Every upstream README and Markdown guide is mirrored automatically.
      // Autogenerate ensures newly added upstream pages appear without a portal PR.
      sidebar: [
        {
          label: 'Project',
          items: [
            { label: 'Prototype Fund application (DE)', slug: 'guide/prototype-fund' },
            { label: 'Technical implementation (DE)', slug: 'guide/prototype-fund-technical' },
            { label: 'Try the demonstrator', slug: 'guide/try-the-demonstrator' },
            { label: 'Concept and background', slug: 'guide/overview' },
            { label: 'Installation and development', slug: 'guide/installation' },
          ],
        },
        {
          label: 'Engine',
          items: [{ autogenerate: { directory: 'engine' } }],
        },
        {
          label: 'Workbench',
          items: [{ autogenerate: { directory: 'workbench' } }],
        },
        {
          label: 'Validations',
          items: [{ autogenerate: { directory: 'validations' } }],
        },
        {
          label: 'Specification v0.2',
          items: [{ autogenerate: { directory: 'spec' } }],
        },
      ],
    }),
  ],
});