# Requisitos — Natal QR

## Objetivo

Criar um site de mensagens de Natal que possa ser aberto a partir de um QR Code e entregue uma mensagem afetiva em uma experiência curta e memorável.

## Requisitos do protótipo

- Página pública, sem login, acessível na rota `/`.
- Layout otimizado para celular e também confortável em telas maiores.
- Tela inicial com convite para abrir uma surpresa.
- Mensagem de Natal exibida com efeito de digitação, letra por letra.
- Música natalina iniciada pelo gesto do visitante, com controle visível para ativar/desativar.
- QR Code de demonstração acessível pelo botão “Compartilhar”, apontando para a URL atual.
- Estética acolhedora em azul-noite, dourado e tons claros, com detalhes de neve e estrelas.
- Mensagem e assinatura de exemplo fáceis de localizar e substituir no componente principal.

## Limites conhecidos

- Nesta primeira versão, mensagem, data e assinatura são conteúdo de demonstração estático no frontend.
- A música é sintetizada pelo Web Audio API, portanto não depende de um arquivo de áudio externo; é uma trilha simples e suave.
- O QR Code de demonstração é carregado pelo serviço público `api.qrserver.com`; para produção, pode ser substituído por um QR gerado localmente ou por asset persistido.

## Critérios de aceite

- Ao tocar em “Abrir minha mensagem”, a tela do cartão aparece, o texto começa a ser digitado e o áudio tenta iniciar.
- O botão de som alterna entre estado ativo e silenciado.
- O botão “Compartilhar” abre um modal com QR Code e pode ser fechado.
- `pnpm check` e `pnpm build:static` terminam sem erros.
