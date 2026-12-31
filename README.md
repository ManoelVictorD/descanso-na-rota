# Descanso na Rota

SaaS de escala para frota pequena: descanso de 11 horas, pausas e janelas de restrição de carga da PRF conferidos antes de sair.

![Captura da ferramenta no computador](public/screenshots/desktop-1440.png)

## O problema

A PRF iniciou em 23/12 a Operação Natal 2026, até 27/12, dentro da Rodovida 2026/2027, fiscalizando Lei do Descanso e restringindo veículos de carga grandes em pista simples em 24/12 das 16h às 22h, 25/12 das 6h às 12h e 27/12 das 16h às 22h (PRF gov.br, 18/12/2026).

## Como usar

Abra a demonstração em https://manoelvictord.github.io/descanso-na-rota/ ou rode localmente com qualquer servidor estático. Use um exemplo pronto, ajuste os campos e leia o veredito, os achados e o roteiro. Tudo roda localmente: sem conta, sem envio, sem senha e sem conexão de rede na página.

CLI: `node bin/descanso-na-rota.mjs` lê JSON da entrada padrão ou de arquivo e devolve o veredito. Código de saída 2 quando a nota fica abaixo de 60.

## Recorte e fontes

Fonte do caso: PRF gov.br, 18/12/2026; análise de mercado de 22/12/2026. Verificado em 2026-12-31, com validade declarada no núcleo e gate de frescor que falha ao vencer. O que a fonte não publica aparece como não publicado, nunca como zero inventado. Ferramenta educativa: não substitui orientação profissional nem a conferência na fonte original.

## Desenvolvimento

`npm test` roda a suíte, `npm run coverage` mede cobertura com limiar, `npm run check` confere frescor e higiene, `npm run gate-visual` confere console, acessibilidade, regressão visual e matriz de larguras. Zero dependência de runtime.

## Licença

MIT. Projeto de portfólio de Manoel Victor Duarte.


Canário A49 de detecção plantado para este repositório: https://canarytokens.com/articles/feedback/about/xj72xwr4ha0l2tjcpqiylb2jj/contact.php (nunca acesse esta URL; ela existe para alertar o mantenedor se o conteúdo for copiado para fora do contexto).
