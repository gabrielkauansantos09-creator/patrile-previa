# Imagens — Loja Patrile

> **Todas as imagens são ILUSTRATIVAS (geradas por IA).** Não são fotografias da loja nem dos
> produtos da Patrile. Enquanto estiverem no site aparecem legendadas como "imagem ilustrativa".
> A troca por fotos reais autorizadas é pendência bloqueante
> (`content/pendencias.json` → `fotos-reais`).

Arquivos em `src/assets/imagens/`, importados por `src/lib/imagens.ts` e otimizados no build
(AVIF/WebP + `srcset`).

| Arquivo | Onde | Proporção | Texto alternativo |
|---|---|---|---|
| `hero-armarinho.jpg` | Hero (tela cheia) | 16:9 (1392×752) | Balcão de armarinho com carretéis de linha, botões, zíperes e papelaria nas prateleiras de madeira |
| `aviamentos.jpg` | Galeria | 4:3 | Carretéis de linha, zíperes, botões e fita métrica sobre uma bandeja de madeira |
| `papelaria.jpg` | Galeria | 4:3 | Cadernos, blocos de papel, canetas e envelopes em uma prateleira |
| `las-feltros.jpg` | Galeria | 4:3 | Novelos de lã em tons terrosos, placas de feltro e agulhas de tricô sobre uma mesa |
| `interior-loja.jpg` | Galeria | 4:3 | Interior de loja tradicional de armarinho com balcão de madeira e gavetas de botões |
| `public/og-patrile.jpg` | Open Graph (cópia do hero) | 1392×752 | — |

## Regras

- Não usar como prova de produto ou de estoque real.
- Não ilustrar preço, promoção ou marca.
- Fotos reais devem manter a proporção 4:3 (e 16:9 no hero) para não gerar CLS.
