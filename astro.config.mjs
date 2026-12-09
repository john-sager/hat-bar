import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },
  redirects: {
    // Canonical FAQs page now includes Policies content
    '/policies': {
      status: 301,
      destination: '/faqs',
    },
  },
});
