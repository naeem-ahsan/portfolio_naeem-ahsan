import { defineConfig } from 'astro/config';
import vue from '@astrojs/vue';
import tailwindcss from '@tailwindcss/vite';
import { satteri } from '@astrojs/markdown-satteri';

export default defineConfig({
  site: 'https://naeemahsan.com',
  // The case studies share one document, so repeated headings need distinct IDs.
  markdown: {
    processor: satteri({
      hastPlugins: [{
        name: 'project-heading-ids',
        element: {
          filter: ['h4'],
          visit(node, ctx) {
            const slug = ctx.data.astro.frontmatter.slug;
            if (slug) ctx.setProperty(node, 'id', slug + '-' + ctx.textContent(node).toLowerCase().replace(/\s+/g, '-'));
          },
        },
      }],
    }),
  },
  output: 'static',
  integrations: [vue()],
  vite: {
    plugins: [tailwindcss()],
  },
});
