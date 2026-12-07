import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// PENDENTE (content/pendencias.json → "dominio"): trocar pelo domínio real antes de publicar.
// Na prévia do GitHub Pages o workflow passa PAGES_SITE e PAGES_BASE;
// sem essas variáveis o build usa o domínio definitivo.
const site = process.env.PAGES_SITE ?? 'https://www.lojapatrile.com.br';
const baseBruto = process.env.PAGES_BASE ?? '/';
// BASE_URL é usado direto em favicon/og, então precisa terminar com barra.
const base = baseBruto.endsWith('/') ? baseBruto : `${baseBruto}/`;

export default defineConfig({
  site,
  base,
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
  compressHTML: true,
  devToolbar: { enabled: false },
});
