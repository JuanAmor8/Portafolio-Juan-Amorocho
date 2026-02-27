import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';

const pdfDownloadPlugin = {
  name: 'pdf-content-disposition',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      if (req.url && req.url.includes('CV_JuanCamiloAmorocho_BW.pdf')) {
        res.setHeader('Content-Disposition', 'attachment; filename="CV_JuanCamiloAmorocho.pdf"');
        res.setHeader('Content-Type', 'application/pdf');
      }
      next();
    });
  }
};

export default defineConfig({
  integrations: [
    react(),
    tailwind()
  ],
  vite: {
    plugins: [pdfDownloadPlugin]
  },
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: false
    }
  }
});

