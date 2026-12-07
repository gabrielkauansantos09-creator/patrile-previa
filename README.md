# Loja Patrile — site institucional

Site de uma página para a **Loja Patrile** (armarinho, papelaria e material de escritório no
Centro de Descalvado–SP), feito para transformar busca no Google em **visita à loja** e
**ligação**.

- **Stack:** Astro 5 + TypeScript, HTML/CSS/JS puro nos componentes, zero framework de UI.
- **Saída:** estática (`dist/`).
- **Conteúdo:** 100% em `content/*.json`.
- **Dados usados:** apenas os da ficha pública. Nada de preço, prazo, catálogo completo, foto
  real, entrega ou depoimento inventado.

## Comandos

```bash
npm install
npm run dev            # http://127.0.0.1:4323
npm run build          # gera dist/
npm run preview
npm run typecheck      # astro check
npm run lint           # eslint
npm run test           # playwright (fluxos + axe + mobile)
npm run check:publish  # FALHA enquanto houver pendência bloqueante
```

## Estrutura

```
content/
  site.json          dados da loja (endereço, CEP, telefone, horários, nota, CNPJ)
  vitrine.json       categorias: armarinho/aviamentos, papelaria, material de escritório
  historia.json      marcos de 1985 até hoje
  faq.json           perguntas frequentes
  depoimentos.json   desabilitado até autorização escrita
  pendencias.json    pendências reais (fonte do check:publish)
src/
  pages/index.astro  composição das seções
  components/        Header, Hero, Vitrine, Historia, Galeria, Avaliacoes,
                     Localizacao, Faq, Footer, CtaFlutuante, Icone
  layouts/Base.astro head, SEO, Open Graph, JSON-LD Store
  lib/               conteúdo tipado, telefone, horários, mapa
  scripts/ui.ts      header, menu, reveals, mapa, movimento
  styles/global.css  tokens, reset, tipografia, botões
  assets/imagens/    imagens ilustrativas (AVIF/WebP no build)
scripts/check-publish.mjs
tests/               site.spec.ts, mobile.spec.ts
```

## Regras embutidas no código

- **Horário:** exibido como informado no Google, com aviso para confirmar. Só entra no JSON-LD
  quando `site.horarios.confirmado` for `true`.
- **Nota do Google:** aparece 4,7 sem número de avaliações, porque a contagem não foi confirmada.
- **Catálogo:** só as categorias e itens citados na ficha (linhas, botões, zíperes, elásticos,
  lãs, feltros). Nenhuma marca, preço ou promoção.
- **Entrega / venda online:** não confirmadas; o site diz que as compras são na loja.
- **Imagens:** todas ilustrativas e legendadas como tal.
- **Depoimentos:** lista vazia e desabilitada; só renderiza com `autorizadoEm`.

## Pendências

```bash
npm run check:publish   # hoje: FALHA (6 bloqueantes de 13)
```

Lista completa em `content/pendencias.json`.

## Publicação

Prévia no GitHub Pages: `https://gabrielkauansantos09-creator.github.io/patrile-previa/`
(workflow em `.github/workflows/deploy.yml`, com `noindex`).

Para o domínio definitivo: resolver as pendências, trocar o domínio em `astro.config.mjs` e em
`public/robots.txt`, substituir as imagens por fotos reais autorizadas e rodar Lighthouse mobile.
