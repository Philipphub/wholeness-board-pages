// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://wholenessboard.com',
  // Every page lives at /name/, as the app and App Store Connect link to them (/privacy/, /support/).
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Keep the HTML as written, so the spaces between links and words stay where they are.
  compressHTML: false,
  // The preview shows the site and nothing else.
  devToolbar: { enabled: false },
});
