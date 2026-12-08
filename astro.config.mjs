import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkGlosses from './plugins/remark-glosses.mjs';

export default defineConfig({
  site: 'https://xebecstudios.org',
  // Trailing slashes matter here: Ghost served /slug/ with a slash, and the
  // redirect map from mikekiser.org preserves paths exactly. Keep this.
  trailingSlash: 'always',
  // Some pages are reachable by URL but not advertised: unlinked, noindex, and
  // kept out of the sitemap, so we are not submitting pages we have asked not to
  // be indexed. Remove a path from here and its noindex prop together, when and
  // if that page is announced.
  //   /research/digital-estate-standards/   the advisory section
  //   /delegated-authority-talking-points/  prep notes for a podcast appearance
  //   /delegated-authority-lessons/         the same material as lessons
  //   /delegated-authority-standards-notes/ those lessons aimed at the specs
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/research/digital-estate-standards/') &&
        !page.includes('/delegated-authority-talking-points/') &&
        !page.includes('/delegated-authority-lessons/') &&
        !page.includes('/delegated-authority-standards-notes/'),
    }),
  ],
  build: { format: 'directory' },
  markdown: {
    remarkPlugins: [remarkGlosses],
    shikiConfig: { theme: 'github-light', wrap: true },
    smartypants: true,
  },
});
