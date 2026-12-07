# Cute Puzzle — regras do jogo

Quebra-cabeça de fotos da Marilane (PWA, HTML/CSS/JS puro, sem CDN).

## Identidade e isolamento

- Prefixo de storage e cache: `qcf-` (chaves de salvamento) e `cute-puzzle-` (cache do service worker).
- id do manifesto: `/Cute-Puzzle/`
- orientation: sempre `"any"`, nunca `"landscape"`.
- Nunca usar `localStorage.clear()` e nunca apagar dados, chaves ou caches de outros jogos.
- Atualizações nunca exigem desinstalar o jogo; salvamentos antigos são convertidos, nunca apagados.

## O jogo

- Dois modos: Deslizante e Montar Peças.
- 5 níveis (Facílimo, Fácil, Difícil, Muito Difícil, Extremamente Difícil) × 14 fases; dificuldade = quantidade de peças (4 a 288).
- Sombra da foto de fundo só nas fases do Facílimo.
- Peças com encaixes de quebra-cabeça em todos os níveis e modos.
- Músicas geradas por WebAudio (sem arquivos): violão tranquilo no menu (maratonar) e violino tranquilo na partida, com botão pequeno de som.
- Fotos da galeria nunca saem do celular (ObjectURL, revogado ao trocar).

## Publicação

- As 8 fotos prontas estão embutidas no `index.html` em data URI (base64), porque o caminho de envio ao GitHub só aceita arquivos de texto.
- Os 3 ícones PNG (icon-192, icon-512, icon-maskable-512) são enviados pela própria Marilane via Chrome.
