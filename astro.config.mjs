import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
export default defineConfig({ site: 'https://kora-systems.vercel.app', integrations: [tailwind()] });
