# Credibil Lda — Plano de implementação

## Escopo
Site institucional de uma página para a Credibil Lda, empresa de construção modular em Luanda, com apresentação de soluções para Café, Pet Shop, Escritório, Snack Bar, Boutiques, Hospedaria, Restaurante, Guest House, Home Office, ATM Centers e Loja de Roupas. A navegação usa âncoras funcionais para Home, Serviços, Sobre nós e Contactos.

## Direção de design
- **Movimento:** editorial industrial contemporâneo, inspirado em arquitetura modular, publicações de design e documentação técnica.
- **Princípios:** precisão sem frieza; espaço generoso; contraste entre azul profundo e areia quente; conteúdo orientado a decisão.
- **Filosofia de cor:** azul-marinho profundo comunica confiança e rigor; areia e terracota aproximam a marca do contexto urbano e tropical de Luanda; verde mineral aparece apenas em estados de ação.
- **Paradigma de layout:** composição assimétrica com grandes planos de imagem, linhas de grelha finas e secções que alternam fundos claros e escuros, evitando cartões genéricos de template.
- **Elementos de assinatura:** logótipo geométrico enviado pelo utilizador; linhas finas com acentos em terracota; ticker horizontal de aplicações.
- **Interação:** transições curtas e contidas; toda a navegação principal é baseada em scroll suave; o acordeão revela contexto sem sobrecarregar a página; CTAs aproximam o visitante do WhatsApp e do e-mail.
- **Animação:** entrada das secções por IntersectionObserver com deslocamento mínimo; hover de imagem com zoom suave; menu móvel com painel; todos os movimentos são neutralizados em `prefers-reduced-motion`.
- **Tipografia:** Manrope via Google Fonts para títulos e corpo, com pesos 400–800; rótulos em tracking amplo para uma voz técnica.
- **Essência da marca:** módulos comerciais e habitacionais pensados, fabricados e entregues com clareza para negócios que precisam de espaço pronto para crescer. Personalidade: rigorosa, próxima, resolutiva.
- **Tom de voz:** direto, seguro e visual. Exemplos: “Espaços que começam com uma ideia.” e “O seu próximo espaço começa aqui.”
- **Wordmark:** “CREDIBIL” em caixa alta com o “I” tratado como uma linha estrutural e o símbolo gráfico enviado pelo utilizador, representando montagem e expansão.
- **Cor de assinatura:** Terracota Credibil `#C86B4A`.

## Estrutura do projeto
- `public/index.html`: página semântica com hero, problema/solução, proposta de valor, soluções, projetos, sobre, benefícios, contacto e rodapé.
- `public/styles.css`: tokens, layout responsivo, componentes, estados de foco e animações.
- `public/script.js`: menu móvel, acordeão, IntersectionObserver, formulário para e-mail, ano do rodapé e utilidades de acessibilidade.
- `public/manus-routes.json`: manifesto da rota principal.
- `public/favicon.svg` e `public/credibil-mark.svg`: ativos de marca substituídos pelo logótipo fornecido.
- `server.js`: servidor estático simples para o Preview na porta 3000.
- `app.config.ts`: metadado do logótipo do projeto.

## Materiais
As fotografias originalmente fornecidas no ZIP são reutilizadas nas posições fotográficas da página. As fotografias 50872.jpg e 50874.jpg, enviadas pelo utilizador, são integradas no carrossel principal e na secção de projetos. O wordmark branco PNG enviado pelo utilizador substitui a marca no cabeçalho sobre o hero; uma variante azul-marinho do mesmo PNG é usada quando o cabeçalho fica claro. O símbolo quadrado mantém-se no favicon; os metadados do projeto usam a variante azul-marinho do wordmark numa URL HTTPS pública.

## Atualização solicitada
O hero mantém um carrossel de cinco imagens e os CTAs, sem o kicker, título ou descrição visíveis indicados pelo utilizador. O cabeçalho usa o wordmark PNG de alta resolução. Existe um botão flutuante de WhatsApp com ícone acessível. O hero inclui as novas fotografias da equipa em montagem e soldadura. A interface remove índices numerados decorativos para uma leitura mais limpa. A secção de soluções mantém uma lista vertical sem ícones, setas ou brilhos. O rodapé inclui ícones funcionais de Instagram, Facebook e LinkedIn, e a tipografia Manrope, sans-serif geométrica/humanista, é aplicada em toda a interface.


## Atualização de conteúdo — apresentação e hero
O hero conserva as cinco imagens e os CTAs, mas cada imagem apresenta uma frase curta própria sincronizada com o slide ativo: “Construir não precisa de complicação.”, “Espaços modulares, prontos para crescer.”, “Mais rapidez do projeto à montagem.”, “Engenharia modular, com precisão ao milímetro.” e “O espaço certo para o próximo passo do seu negócio.” O título fixo e a descrição anteriormente removidos não regressam.

A secção de apresentação mantém a imagem, substitui o título antigo e o acordeão pelo texto sobre engenharia modular fornecido pelo utilizador, apresenta as vantagens de rapidez, economia e precisão e termina com um botão de orçamento ligado à secção de contactos. A expressão “link da nossa bio” é substituída por uma chamada de ação apropriada ao website.


## Contactos — horário e telefone
Na lista de contactos, apresentar “Aberto agora”, “Aberto 24 horas” e “+244 923 974 368” em linhas com ícones próprios imediatamente antes da localização. Usar o número 923 974 368 como telefone direto e WhatsApp principal; manter 958 140 727 como contacto alternativo. Atualizar os links de chamada/WhatsApp e os dados estruturados de telefone e horário.
