# Brasil Forte Portas — Exploração de Design

## Contexto
E-commerce premium de portas pivotantes e de alto padrão. Público-alvo: arquitetos, construtoras e compradores de alto poder aquisitivo. A marca precisa transmitir solidez, precisão artesanal e sofisticação minimalista.

---

<response>
<text>

## Ideia 1 — "Galeria Arquitetônica" (Bauhaus Luxury)

**Design Movement:** Bauhaus Contemporâneo com influência de galerias de arte europeias

**Core Principles:**
1. Espaço negativo como elemento ativo — o vazio é tão importante quanto o conteúdo
2. Tipografia como arquitetura — hierarquia rígida, contraste extremo entre pesos
3. Produto como obra de arte — cada porta exibida como peça de museu
4. Linearidade e precisão — linhas finas, bordas de 1px, geometria pura

**Color Philosophy:**
- Fundo: #FFFFFF puro — máxima limpeza, sensação de galeria
- Texto: #1A1A1A — quase preto, peso e autoridade sem agressividade
- Acento: #B89F7F (Bronze Champagne Escovado) — luxo contido, apenas em CTAs e preços
- Detalhe: #0A0A0A (Preto Fosco) — bordas, linhas divisórias, ícones
- Secundário: #F8F9FA (Cinza Gelo) — fundos de seção alternados

**Layout Paradigm:**
- Assimétrico com âncoras visuais à esquerda
- Hero com texto grande à esquerda e imagem ocupando 60% da tela à direita
- Configurador em split-screen com proporção 45/55
- Grade de produtos com espaçamento generoso, sem bordas de card visíveis

**Signature Elements:**
1. Linha horizontal de 1px em bronze que atravessa o header
2. Numeração de seções em estilo editorial (01, 02, 03...)
3. Tipografia display em peso ultra-bold contrastando com body weight-300

**Interaction Philosophy:**
- Hover nos produtos: zoom suave 1.02x + aparecimento de overlay com detalhes
- Seleção no configurador: borda bronze animada que "desenha" ao redor do card
- Scroll: parallax sutil no hero (20% de deslocamento)

**Animation:**
- Entrada de seções: fade-in com translateY(20px) → 0, duration 0.6s, easing ease-out
- Cards de produto: stagger de 0.1s entre cada card
- Configurador: cross-fade suave (0.4s) ao trocar imagem de showcase
- Hero: parallax de 0.15 ratio no background

**Typography System:**
- Display/Hero: Cormorant Garamond (700) — elegância clássica, alto contraste
- Subtítulos: Cormorant Garamond (400 italic) — leveza editorial
- Body/UI: DM Sans (300, 400) — modernidade limpa, excelente legibilidade
- Labels/Tags: DM Sans (500, uppercase, letter-spacing: 0.15em) — precisão técnica

</text>
<probability>0.08</probability>
</response>

<response>
<text>

## Ideia 2 — "Atelier Minimalista" (Japanese Wabi-Sabi meets Swiss Design)

**Design Movement:** Swiss International Style com sensibilidade Wabi-Sabi japonesa

**Core Principles:**
1. Imperfeição calculada — texturas sutis que humanizam o digital
2. Proporção áurea — layouts baseados em proporções matemáticas
3. Silêncio visual — seções com respiração extrema entre elementos
4. Materialidade — superfícies que evocam textura de madeira, metal e vidro

**Color Philosophy:**
- Fundo: #F8F9FA — levemente quente, evoca papel japonês
- Texto: #1A1A1A — tinta sobre papel
- Acento: #B89F7F — bronze como metal envelhecido com dignidade
- Textura: gradientes muito sutis de #FFFFFF para #F0EDE8

**Layout Paradigm:**
- Vertical com ritmo de leitura controlado
- Hero full-height com texto posicionado em 1/3 inferior
- Produtos em layout masonry irregular
- Configurador com proporção 40/60, lado esquerdo mais estreito

**Signature Elements:**
1. Linhas de separação em gradiente bronze que fade-in ao fazer scroll
2. Círculos minúsculos como marcadores de lista (●)
3. Imagens com aspect-ratio 3:4 (retrato) para portas

**Interaction Philosophy:**
- Cursor personalizado: ponto pequeno que expande ao hover
- Transições de página: cortina vertical que desce e sobe
- Configurador: morphing suave entre estados

**Animation:**
- Texto hero: cada palavra aparece com 0.05s de delay (word-by-word)
- Imagens: reveal com clip-path de baixo para cima
- Scroll indicators: linha que cresce proporcionalmente ao scroll

**Typography System:**
- Display: Playfair Display (900) — drama e autoridade
- Corpo: Source Serif 4 (300) — leitura confortável, sofisticação editorial
- UI: Space Grotesk (400, 500) — técnico e moderno

</text>
<probability>0.07</probability>
</response>

<response>
<text>

## Ideia 3 — "Precision Craft" (Luxury Industrial Editorial) ← ESCOLHIDA

**Design Movement:** Editorial de Luxo Industrial — revistas de arquitetura de alto padrão (Wallpaper*, Dezeen premium)

**Core Principles:**
1. Contraste tipográfico extremo — serif display monumental vs. sans-serif técnico
2. Espaço como declaração de valor — margens generosas sinalizam premium
3. Fotografia como protagonista absoluta — UI recua para deixar o produto falar
4. Precisão técnica com alma artesanal — números exatos, detalhes de material

**Color Philosophy:**
- Fundo principal: #FFFFFF puro — galeria de arte, máximo espaço negativo
- Fundo alternado: #F8F9FA — separação sutil de seções sem quebrar o fluxo
- Texto principal: #1A1A1A — autoridade e legibilidade máxima
- Texto secundário: #6B6B6B — hierarquia clara sem perder elegância
- Acento primário: #B89F7F (Bronze Champagne) — exclusivo para CTAs e preços
- Acento escuro: #0F0F0F (Preto Fosco) — bordas de 1px, detalhes de interface
- Linha decorativa: rgba(184, 159, 127, 0.3) — bronze translúcido para separadores

**Layout Paradigm:**
- Hero assimétrico: texto em 45% esquerda, imagem em 55% direita com overflow
- Produtos: grade 4 colunas com espaçamento de 32px, sem bordas de card
- Configurador: split 45/55 com linha divisória bronze de 1px
- Serviço: layout de 3 colunas com ícones lineares e texto conciso

**Signature Elements:**
1. Numeração editorial em bronze (01 / 02 / 03) nas seções principais
2. Linha horizontal de 1px em bronze que atravessa o header como assinatura
3. Tipografia display Cormorant Garamond em tamanho monumental (clamp 4rem-8rem)

**Interaction Philosophy:**
- Hover em produto: imagem escala 1.03x com overlay de gradiente sutil + botão aparece
- Configurador: troca de imagem com cross-fade 0.35s + borda bronze anima ao selecionar
- Botões CTA: background bronze com texto escuro, hover inverte para preto

**Animation:**
- Hero: parallax 0.12 ratio no background, texto fade-in + translateY(30px→0) em 0.8s
- Cards: stagger 0.08s, fade-in + translateY(24px→0), ease-out
- Seções: IntersectionObserver trigger, threshold 0.15
- Configurador showcase: opacity 0→1 com scale 0.98→1 em 0.4s

**Typography System:**
- Display/Hero: Cormorant Garamond (700, italic para subtítulos) — elegância clássica atemporal
- Títulos de seção: Cormorant Garamond (600) — autoridade sem peso excessivo
- Body/UI: DM Sans (300 para corpo, 400 para labels, 500 para botões) — modernidade técnica
- Tags/Labels: DM Sans (500, uppercase, tracking-widest) — precisão de catálogo
- Números/Preços: DM Sans (600) — clareza técnica para valores

</text>
<probability>0.09</probability>
</response>

---

## Decisão Final

**Escolhida: Ideia 3 — "Precision Craft" (Luxury Industrial Editorial)**

Justificativa: Combina a elegância editorial das revistas de arquitetura de alto padrão com a precisão técnica que o produto exige. A tipografia Cormorant Garamond cria drama e sofisticação sem cair no clichê, enquanto o DM Sans garante legibilidade perfeita na interface. O sistema de cores com bronze restrito aos CTAs mantém o luxo contido e eficaz.
