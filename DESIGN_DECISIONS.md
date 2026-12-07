# Decisões de design e técnica — Loja Patrile

## Direção visual

Mesmo esqueleto dos outros sites da agência (hero em tela cheia, véu escuro, título em duas
linhas com a segunda em itálico, dois CTAs em pílula), com identidade de **armarinho**: papel,
madeira, linha e botão no lugar do azul técnico.

| Token | Valor | Uso |
|---|---|---|
| `--noite` | `#221A13` | hero, seção desde 1985, rodapé |
| `--creme` | `#F6EFE3` | fundo do site |
| `--papel` | `#FFFDF8` | cartões e seções alternadas |
| `--tinta` | `#241B14` | texto principal |
| `--tinta-suave` | `#5F5145` | texto secundário |
| `--terracota` | `#B2441C` | acento gráfico, brilhos, gradientes |
| `--terracota-escuro` | `#8B3413` | **texto e CTA** (contraste AA) |
| `--verde` | `#2F4A3A` | apoio em blocos escuros |
| `--dourado` | `#E2B464` | acento sobre fundo escuro |

Contraste: branco sobre `--terracota-escuro` 8,2:1; `--terracota-escuro` sobre papel 7,5:1;
`--tinta-suave` sobre creme 6,6:1. `--terracota` puro fica em 4,9:1 e é usado só em bordas,
ícones e detalhes.

**Tipografia:** Fraunces Variable (títulos, itálico real na segunda linha) + Inter Variable
(corpo). Rótulos pequenos em monoespaçada do sistema, como etiqueta de armarinho. Duas famílias
auto-hospedadas, sem Google Fonts.

**Ícones:** SVG de traço próprio (`Icone.astro`): carretel, lápis, pasta, tesoura, loja, telefone,
pino, relógio, estrela e seta. Sem emojis.

**Marcas gráficas:** o logo do header é um "carretel" de três linhas; os títulos usam Fraunces com
`SOFT`/`WONK`, o que dá o ar de tipografia impressa sem perder legibilidade.

## Layout

- Hero em `94svh` com header fixo transparente por cima.
- Header sólido após 24 px; no celular recolhe ao descer e o menu entra em cascata.
- Seções alternam creme / papel / noite.
- Galeria em grade 2×2 no desktop e carrossel deslizável no celular.
- CTA flutuante "Ligar" no mobile, que recua quando o mapa está na tela.

## Movimento

- Entrada do hero orquestrada (rótulo → linha 1 → linha 2 → subtítulo → botões → selos).
- Reveals com `IntersectionObserver` e `--reveal-delay`.
- Botões magnéticos com brilho e ripple; tilt de 5° nos cartões da vitrine.
- Parallax discreto no hero (desktop), barra de progresso no header, contador da nota.
- `prefers-reduced-motion` desliga tudo.

## Conteúdo

- A vitrine traz só o que a ficha confirma: armarinho/aviamentos (linhas, botões, zíperes,
  elásticos, lãs, feltros), papelaria e material de escritório.
- "Desde 1985" usa a data de fundação (19/07/1985) e o CNPJ do cadastro ativo; nenhuma história
  inventada de família ou fundador.
- Horário exibido com ressalva e fora do JSON-LD; nota 4,7 sem contagem de avaliações.
- Nenhuma foto real: as imagens são ilustrativas e legendadas.

## Por que não usar…

- **Framework de UI:** uma página estática não precisa de React.
- **GSAP/Lenis:** peso sem ganho; CSS + ~5 KB de JS resolvem.
- **Google Fonts/CDN:** latência e LGPD; Fontsource entrega local.
