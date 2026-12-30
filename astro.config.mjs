import { defineConfig } from 'astro/config';

// GitHub Pages: Project Site unter https://wotzlaff.github.io/track-layout/
// site + base gehören zusammen; interne Links in den Seiten nutzen
// import.meta.env.BASE_URL (als BASE), Assets prefix Astro automatisch.
// Bei Custom Domain oder anderem Repo-Namen beides entsprechend ändern.
export default defineConfig({
  site: 'https://wotzlaff.github.io',
  base: '/track-layout',
});
