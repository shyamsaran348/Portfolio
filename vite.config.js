import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Month the site was built, shown as "Updated" in the footer and used as the
// sitemap's lastmod. Both the browser and server builds read the same value.
const updated = new Date().toISOString().slice(0, 7);

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  define: { __SITE_UPDATED__: JSON.stringify(updated) }
});
