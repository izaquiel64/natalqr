# Requisitos — Natal QR

## Objetivo

Criar um site de mensagens de Natal que possa ser aberto a partir de um QR Code e entregue uma mensagem afetiva em uma experiência curta e memorável.

## Requisitos do protótipo

- Página pública, sem login, acessível na rota `/`.
- Layout otimizado para celular e também confortável em telas maiores.
- Tela inicial com convite para abrir uma surpresa.
- A mensagem final será adicionada depois, a partir do texto enviado pelo usuário, e exibida com efeito de digitação, letra por letra.
- Cada mensagem/QR Code deverá receber o próprio arquivo de áudio enviado pelo usuário; a trilha sintetizada de demonstração foi removida.
- QR Code de demonstração acessível pelo botão “Compartilhar”, apontando para a URL atual.
- Estética acolhedora em azul-noite, dourado e tons claros, com detalhes de neve e estrelas.
- O protótipo atual não mostra mensagem, assinatura ou música de exemplo.

## Limites conhecidos

- Nesta versão, mensagem, assinatura e música aguardam os arquivos/conteúdos enviados pelo usuário.
- O QR Code de demonstração é carregado pelo serviço público `api.qrserver.com`; para produção, pode ser substituído por um QR gerado localmente ou por asset persistido.

## Critérios de aceite

- Ao tocar em “Abrir minha mensagem”, a tela do cartão reservado aparece para receber a personalização.
- O botão “Compartilhar” abre um modal com QR Code e pode ser fechado.
- `pnpm check` e `pnpm build:static` terminam sem erros.
