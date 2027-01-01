# Matriz de testes A65: Descanso na Rota

Matriz de camadas de teste (A65) honesta para este SaaS de escala de
frota pequena. Cada camada tem teste executável ou N/A por superfície
inexistente, nunca por improbabilidade. Medições de 2026-12-31.

| Camada | Como é exercida aqui | Evidência medida |
|---|---|---|
| Unidade e tabela de decisão | tests/nucleo.test.js sobre R01 a R06, janela PRF e determinismo | 18 testes verdes no total |
| Componente e UI | tests/ui.test.js: estados carregando, vazio e erro com recuperação, forced-colors, dados extremos | Skeleton com aria-busy, erro com Tentar de novo |
| Integração e contrato de API | scripts/falha-rede-check.mjs contra src/server.mjs real, via proxy que injeta falha | Latência, corte e timeout provados, POST sem retry |
| Sistema e E2E | Gate visual clica no exemplo de risco e espera o painel nos 3 viewports | scripts/gate-visual.mjs no CI |
| Acessibilidade | Axe sem critical ou serious, foco visível, alvos de 44 px, cores forçadas | Gate visual e bloco forced-colors em src/styles.css |
| Visual e regressão | Baseline versionada desktop, tablet e celular, inicial e com resultado, matriz de 10 larguras | tests/visual e tests/visual/matriz |
| Performance | Orçamento gzip por grupo e peso total do site | Total 11609 de 102400 bytes gzip em 2026-12-31 |
| SAST, DAST, SCA e segredos | Semgrep, CodeQL JS e Python, ZAP, npm audit, Gitleaks e TruffleHog no histórico | Workflows em .github/workflows |
| Fuzz e property | Entradas hostis determinísticas no núcleo | fuzz: 3000 entradas hostis sem quebra |
| Mutação | Mutação dirigida dos vereditos com break ratchet medido | 11 de 14 mutantes mortos, score 79, break 79 em scripts/mutation.mjs |
| Cobertura | Threshold no núcleo com execução real | Linhas 100, ramos 96,55 e funções 100 por cento |
| Caos e resiliência de rede | Injeção de latência, corte e timeout no cliente real src/lib/rede.js | npm run falha-rede verde, retry só em GET idempotente |
| Backup, restore e rollback | Drill que publica versão defeituosa, reprova na saúde e volta | RTO de 0,095 segundos medido em 2026-12-31 |
| Offline e PWA | Service worker só da casca, página sem rede por CSP | sw.js e connect-src none conferidos em teste |
| Conformidade e frescor | Fonte PRF com validade declarada e gate que falha ao vencer | Válido até 2027-01-21, npm run check |
| Firmware e HIL | N/A por superfície inexistente: não há firmware nem hardware neste repositório | Tipo Nuvem e SaaS, sem placa nem sensor |
| Migração de dados | N/A por superfície inexistente: servidor de demonstração sem persistência, escalas só em memória | src/server.mjs sem banco nem arquivo de estado |
