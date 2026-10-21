# Storyboard: vídeo do hero (para gravação futura)

O hero atual é animado com fotos reais dos produtos (`componentes/hero-palco.html`): cinco cenas, zoom lento e transição
com o glitch RGB do logo. Este roteiro serve para trocar as fotos por um vídeo curto **gravado com produtos e pessoas reais**.
Nada aqui foi gerado com IA, e o vídeo não deve mostrar produto que não está à venda.

## Formato

| Item | Especificação |
|---|---|
| Duração | 12 a 15 s em loop (5 planos de 2,5 a 3 s) |
| Proporção | 16:9 para desktop (1920×1080) e 4:5 para celular (1080×1350): gravar com margem para os dois cortes |
| Exportação | MP4 H.264 (CRF 26) + WebM VP9, sem áudio, até ~1,5 MB no celular e ~3 MB no desktop |
| Pôster | Primeiro quadro em WebP (até 80 KB), usado como imagem inicial e alternativa estática |
| Luz | Ambiente escuro, luz de recorte fria (índigo `#6061A8`) e um toque quente (coral `#D66F71`), as duas cores do logo |

## Planos

| # | Cena | Enquadramento | Produto real | Texto na tela (curto) |
|---|---|---|---|---|
| 1 | Mãos ajeitam o teclado e o mouse sobre o mouse pad; a câmera desliza de lado | Plano detalhe, mesa de cima a 45° | Mouse pad Games no Linux 3 (90×40) | `> setup` · Mouse pads do 45×40 ao 120×40 |
| 2 | Monitor com BigLinux aberto, a pessoa digita; reflexo azul no rosto | Plano médio por trás do ombro | Mouse pad Big Linux 1, copo térmico Big Linux | `> comunidade` · Coleção oficial BigLinux |
| 3 | Jogador comemora uma vitória, braços para cima, sem som | Plano americano, câmera fixa | Camiseta oversized Games no Linux | `> vista o jogo` |
| 4 | Close lento no copo girando e na estampa da camiseta | Macro, foco raso | Copo térmico 360 ml, camiseta Big Linux Logo 1 | `> detalhes` · Gravação a laser · DTF |
| 5 | Pessoa veste a camiseta e sai do quadro; o logo HeadGlitch aparece com o glitch | Plano médio, fundo escuro | Camiseta (qualquer coleção ativa) | Seu setup tem comunidade. |

## Regras de implementação

- `autoplay muted loop playsinline`, com `poster`. Em `prefers-reduced-motion` ou com "economia de dados" ligada, mostrar só o pôster.
- No celular, carregar o vídeo só depois do evento `load` da página. O pôster é o LCP e não pode atrasar.
- Botão de pausa visível e acessível. O texto e os botões ficam fora do vídeo (HTML real), com contraste de pelo menos 4,5:1.
- Hospedagem: a Nuvemshop não aceita vídeo em arquivo no tema sem fork. Opções: subir o arquivo como asset numa
  hospedagem estática própria (CDN), ou usar a seção nativa "Vídeo" do Ipanema com YouTube/Vimeo, que é mais pesada.
