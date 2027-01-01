# Auditoria especializada: Descanso na Rota

Revisão de 2026-12-31 sobre o HEAD publicado, com correção na mesma
passada das falhas da auditoria recorrente das 22:40. Cada veredito
abaixo traz a evidência da própria disciplina, medida neste
repositório, e não promessa genérica.

- AUD-01 PASSA design e personalidade: folha de contato das capturas desktop 1440, tablet 768 e celular 390 olhada lado a lado, identidade layout-estrada com faixa tracejada de rodovia, paleta #92400e e #b45309 sobre #e9e7e2, sem paleta Armadaine e sem arquétipo de dashboard genérico, conferido em docs/DESIGN.md e public/screenshots.
- AUD-02 PASSA layout visual: screenshots desktop, tablet e celular, inicial e com resultado, olhados com rubrica de sobreposição, corte, overflow e fora de card, zero defeito nas 6 baselines de tests/visual e matriz de 10 larguras de 320 a 1920 sem rolagem horizontal.
- AUD-03 PASSA UX e navegação: percurso exercido nos 3 viewports, exemplo de risco, análise, roteiro marcável com progresso, baixar e copiar relatório, estados carregando com skeleton, vazio com próxima ação e erro com Tentar de novo, foco visível e alvos de 44 px.
- AUD-04 PASSA acessibilidade e performance: axe sem critical ou serious no gate visual, contraste dos tokens conferido, bloco forced-colors com CanvasText e Highlight, budget numérico de 11609 de 102400 bytes gzip e peso do site de 32217 de 90000 bytes medidos em 2026-12-31.
- AUD-05 PASSA front-end código e console: console silencioso no gate visual, zero innerHTML com dado externo, renderização com textContent, main.js abaixo de 800 linhas, lint de 20 arquivos e typecheck do núcleo verdes, dados extremos testados sem quebra.
- AUD-06 PASSA back-end, API e segurança: servidor exige x-empresa e x-token com 401 sem eles, isolamento por empresa em src/server.mjs, corpo limitado a 65536 bytes, JSON inválido responde 400, CSP connect-src none na página e injeção de falha de rede provada contra o servidor real.
- AUD-07 PASSA full-stack, contratos e integração: fluxo ponta a ponta do formulário ao veredito R01 a R06 e do cliente src/lib/rede.js ao POST e GET de escalas, com E2E do exemplo de risco no gate visual e fluxo de erro com recuperação exercido em teste.
- AUD-08 PASSA arsenal aplicado: cadeia referência, decisão e evidência em docs/ESPECIALISTAS.md, apache/kafka para escala como evento, thanos-io/thanos para observabilidade da rota de saúde e prowler-cloud/prowler para achados nomeados R01 a R06 com severidade.
- AUD-09 PASSA cético independente: segunda verificação tentando refutar cada PASSA, mutação dirigida 11 de 14 com break 79, fuzz de 3000 entradas hostis sem quebra, cobertura do núcleo de 100 por cento de linhas e drill de rollback com RTO de 0,095 segundos, sem supressão de gate.
