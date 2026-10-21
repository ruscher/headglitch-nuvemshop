# 2. Direção criativa: BREAK THE ORDINARY. OWN THE GLITCH.

## Ideia central

A HeadGlitch parte do próprio logo: uma caveira em traço grosso com o **deslocamento RGB** de uma tela com defeito
(índigo à esquerda, coral à direita) e a palavra "HEADGLITCH." em fonte de terminal. A direção leva esse defeito
controlado para a loja inteira. O conteúdo fica limpo e legível; o glitch aparece em poucos pontos de assinatura.

Referências de linguagem, sem copiar marcas:
- interfaces de terminal (caminhos, `> comandos`, `[✓]`);
- zine de skate (fita adesiva inclinada, recortes);
- cartaz de música eletrônica (tipografia enorme, contorno vazado);
- grade técnica de interface cyberpunk.

## Assinaturas (onde o glitch aparece)

| Assinatura | Onde | Por quê |
|---|---|---|
| Sombra RGB índigo/coral (−3 px / +3 px) | títulos de impacto, card de produto em foco, palco do hero, botão principal | é o efeito do logo; reconhecível sem ler nada |
| Slogan em Orbitron 900, empilhado em 4 linhas | hero e manifesto | Orbitron é a fonte oficial do kit; empilhado, cabe de 320 a 1920 px sem quebrar |
| Rótulos de terminal em VT323 (`> /universos`, `headglitch://drop_`, `[✓]`) | antes de títulos, fatos do hero, barra da janela do palco, rodapé | cultura hacker em microtipografia, sem pesar na leitura |
| Fita coral inclinada (−1,4°) | logo abaixo do hero | estética de skate/zine; estática (sem animação infinita) |
| Grade técnica de 48 px + brilho índigo/coral difuso | fundo do hero e da campanha | cyberpunk discreto; só CSS, sem imagem |
| Ponto verde de terminal | "online" do hero e fatos `[✓]` | verde aparece **só** como sinal de status |

## Paleta e funções

| Cor | Uso | Nunca |
|---|---|---|
| Preto profundo `#0A0A0E` / grafite `#15151C` | cabeçalho, hero, manifesto, rodapé (escuros nos dois modos, como o logo) | texto sobre fundo escuro sem contraste |
| Branco / off-white | superfícies do modo claro, texto no escuro | — |
| Índigo `#6061A8` (claro: `#3E3F86`; escuro: `#B4B5F3`) | links, foco, destaque de interface, metade do glitch | botões de compra (que usam tinta preta/branca) |
| Coral `#D66F71` | desconto, fita, linha do card, outra metade do glitch | textos longos |
| Verde terminal `#3DDC97` | indicadores de status (ponto, `[✓]`) | botões, preços, áreas grandes |

## Tipografia

| Papel | Fonte | Regras |
|---|---|---|
| Impacto (slogan, títulos de seção, universos) | **Orbitron** 800–900, caixa alta | nunca em descrição, preço ou formulário |
| Interface e preços | Space Grotesk 600–700 | preço sempre em Space Grotesk 700 |
| Texto | Inter 400–600 | parágrafos com até ~68 caracteres |
| Terminal/microtexto | VT323 | rótulos curtos, nunca informação essencial sozinha |

## Imagens

- **Só produtos reais da loja** (fotos e mockups já publicados no CDN da Nuvemshop).
- **Universos** usam as fotos de produto da franquia mais vendida de cada grupo.
- Nada de personagens soltos fora dos produtos licenciados.
- Sem imagem gerada por IA.
- O vídeo do hero continua como roteiro ([conteudo/storyboard-hero.md](../conteudo/storyboard-hero.md)).

## Movimento

- Uma entrada curta do slogan (0,7 s, sem repetir).
- O palco do hero troca de cena a cada 6 s, com pausa.
- Elevação e zoom de 3,5% nos cards.
- Nada infinito, nada piscando.
- Com `prefers-reduced-motion`, tudo para.

## Copy

- **Slogan:** fica em inglês ("Break the ordinary. Own the glitch.").
- **Informação comercial:** em português.
- **H1 da home:** descreve o que a loja vende, para o Google e o leitor de tela.
- **Fatos:** só os confirmados:
  - envio em até 4 dias úteis;
  - 10% off em toda a loja até 31/12 (promoção cadastrada);
  - desconto no Pix em produtos selecionados;
  - produção nacional sob demanda;
  - parte de cada compra apoia o BigLinux.
