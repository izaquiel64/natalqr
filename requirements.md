# Requisitos — Natal QR

## Objetivo

Criar um site de mensagens de Natal que possa ser aberto a partir de um QR Code e entregue uma mensagem afetiva em uma experiência curta e memorável.

## Requisitos do protótipo

- Página pública, sem login, acessível na rota `/`.
- Layout otimizado para celular e também confortável em telas maiores.
- Tela inicial com convite para abrir uma surpresa.
- A primeira mensagem recebida foi adicionada e é exibida com efeito de digitação, letra por letra.
- O primeiro cartão usa o arquivo de áudio enviado pelo usuário; cada mensagem/QR Code poderá receber seu próprio áudio.
- Os conjuntos cadastrados são sorteados aleatoriamente ao abrir a página, sempre mantendo mensagem e áudio do mesmo conjunto.
- QR Code de demonstração acessível pelo botão “Compartilhar”, apontando para a URL atual.
- Estética acolhedora em azul-noite, dourado e tons claros, com detalhes de neve e estrelas.
- O protótipo atual usa a mensagem e o áudio reais enviados para este primeiro cartão, sem assinatura inventada.

## Limites conhecidos

- Novos cartões deverão receber seus próprios textos e arquivos de áudio enviados pelo usuário.
- O QR Code de demonstração é carregado pelo serviço público `api.qrserver.com`; para produção, pode ser substituído por um QR gerado localmente ou por asset persistido.

## Critérios de aceite

- Ao tocar em “Abrir minha mensagem”, a tela do cartão aparece, o texto começa a ser digitado e o áudio correspondente tenta iniciar.
- O botão de som pausa e retoma o áudio específico deste cartão.
- O botão “Compartilhar” abre um modal com QR Code e pode ser fechado.
- `pnpm check` e `pnpm build:static` terminam sem erros.
