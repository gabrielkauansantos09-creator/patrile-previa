# Checklist — Loja Patrile

**x** = verificado · **–** = não verificado · **P** = pendente do cliente

## Conteúdo e anti-invenção

- [x] Nenhum preço, promoção ou condição comercial inventada
- [x] Nenhuma marca ou item fora da ficha
- [x] Nenhum depoimento ou review copiado
- [x] Nenhuma história de fundador ou família inventada
- [x] Nenhuma promessa de entrega/venda online
- [x] Horário exibido com aviso de que veio do Google
- [x] Nota do Google com fonte e sem contagem inventada
- [x] Imagens ilustrativas legendadas
- [x] CNPJ e razão social apenas como constam no cadastro
- [P] Revisão dos textos pelo dono
- [P] Horário, catálogo, formas de pagamento e entrega confirmados

## Estrutura

- [x] Header fixo, transparente sobre o hero, sólido ao rolar
- [x] Hero em tela cheia com título em duas linhas (segunda em itálico) e dois CTAs
- [x] Vitrine: armarinho/aviamentos, papelaria, material de escritório
- [x] Desde 1985 com três marcos e nota do cadastro
- [x] Galeria com quatro imagens ilustrativas legendadas
- [x] Avaliações (nota agregada; depoimentos ocultos)
- [x] Localização com endereço, CEP, horários, mapa sob demanda e "Como chegar"
- [x] FAQ com seis perguntas respondidas só com dados confirmados
- [x] Rodapé com contato, navegação, razão social e CNPJ
- [x] CTA flutuante de ligação no mobile, que recua quando o mapa aparece

## Movimento e interação

- [x] Entrada do hero orquestrada e título revelado por linha
- [x] Reveals com `IntersectionObserver`, escalonados
- [x] Botões magnéticos, brilho no CTA e ripple no clique
- [x] Tilt 3D nos cartões da vitrine
- [x] Parallax discreto no hero (desktop)
- [x] Barra de progresso de leitura no header
- [x] Contador animado da nota
- [x] Mobile: menu em cascata, header que se recolhe, CTA que recua no mapa
- [x] `prefers-reduced-motion` desliga todo o movimento
- [x] Nenhum emoji — só ícones SVG próprios

## Mobile

- [x] Sem rolagem horizontal em 320, 360, 390, 430 e 768 px (teste automatizado)
- [x] Título do hero cabe inteiro em 320 px
- [x] CTAs empilhados abaixo de 480 px
- [x] Galeria em carrossel deslizável
- [x] Links do rodapé com 44 px
- [x] Safe-area do iOS respeitada no CTA flutuante

## Acessibilidade

- [x] `lang="pt-BR"`, um `<h1>`, landmarks e skip link
- [x] Foco visível, alvos ≥ 44 px, contraste AA
- [x] FAQ em `details/summary` nativo
- [x] Axe sem violações em desktop e em 390 px
- [–] Teste manual com NVDA/VoiceOver

## Performance e SEO

- [x] Imagens em AVIF/WebP com srcset e dimensões explícitas
- [x] Fontes auto-hospedadas, sem terceiros
- [x] Mapa só carrega por clique
- [x] Title/description únicos, canonical, Open Graph, sitemap, robots
- [x] JSON-LD `Store` com endereço, CEP, telefone, fundação e área de atendimento
- [x] JSON-LD sem horários e sem `aggregateRating`
- [–] Lighthouse mobile (não executado)
- [P] Domínio definitivo

## Código

- [x] TypeScript estrito, conteúdo em JSON
- [x] `check:publish` falha enquanto houver pendência bloqueante
- [x] Lint e typecheck sem erros
- [x] Build de prévia no GitHub Pages com caminho `/patrile-previa/`
