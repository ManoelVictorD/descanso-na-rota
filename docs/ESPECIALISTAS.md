# Especialistas e arsenal

Práticas aplicadas do arsenal vigente: frescor com validade, canário A49, actions fixadas por SHA com actions.lock, design-lint com ratchet, gate visual com matriz de larguras, console silencioso, SBOM, SAST, segredos em histórico completo, drill de rollback e dependências com cooldown. Detalhe de nascimento em docs/AUDITORIA-NASCIMENTO.md.

## Cadeia referência, decisão e evidência (arsenal aplicado)

Arsenal é para aplicar, não para colecionar (reforço de 2026-12-31). Referências estudadas em referencias-github-arsenal.md e na fila A108 da varredura de 2026-12-31:

| Referência estudada | Decisão que sustentou | Evidência no produto |
|---|---|---|
| apache/kafka | escala tratada como evento registrado por empresa, pronta para fluxo | POST /escalas em src/server.mjs |
| thanos-io/thanos (varredura 2026-12-31, A108) | observabilidade desde o nascimento | rota /saude e veredito registrado por escala |
| prowler-cloud/prowler | postura de segurança conferível por regra nomeada | achados R01 a R06 com severidade e roteiro |

Referência pertinente sem aplicação reprova e corrige na mesma passada. Não aplicável só por superfície inexistente, nomeado na tabela quando for o caso.

## Vereditos por departamento, 2026-12-31

Referência, decisão e evidência por departamento, amarrados ao HEAD
publicado e às medições desta passada. N/A somente por superfície
inexistente, nomeada na própria linha.

- ESP-01 PASSA produto e requisitos: dor da escala que estoura o descanso de 11 horas e cai na restrição da PRF, entrega em docs/PRODUTO.md com exemplos de risco e seguro testáveis.
- ESP-02 PASSA arquitetura: núcleo puro em src/lib/nucleo.js, bordas em src/main.js, bin/descanso-na-rota.mjs e src/server.mjs, zero dependência de runtime.
- ESP-03 PASSA UX, UI e design system: tokens em src/styles.css, estados carregando, vazio e erro, foco visível, alvos de 44 px e design-lint sem valor cru novo.
- ESP-04 PASSA front-end: HTML semântico em pt-BR, CSP connect-src none, textContent sem innerHTML, manifest e ícones maskable em public.
- ESP-05 PASSA back-end e API: rotas de saúde e escalas com token por empresa, 401 sem credencial, 400 em JSON inválido e limite de corpo de 65536 bytes.
- ESP-06 PASSA dados e BI: dicionário em docs/DICIONARIO-DE-DADOS.md, não publicado explícito e nunca zero inventado, nota e achados com alvo nomeado.
- ESP-07 PASSA mobile e PWA: matriz de larguras de 320 a 1920, paisagem de celular e tablet, service worker só da casca e página leve de 11609 bytes gzip.
- ESP-08 N/A desktop por superfície inexistente: não há aplicativo desktop nem Electron neste repositório, a entrega é página e servidor.
- ESP-09 N/A IoT e embarcado por superfície inexistente: não há firmware, sensor nem hardware, o caminhão não é dispositivo deste sistema.
- ESP-10 PASSA cloud, DevOps e SRE: Pages por workflow, monitoramento horário com issue automática, runbook específico em docs/RUNBOOK.md e drill de rollback com RTO medido.
- ESP-11 PASSA segurança ofensiva: fuzz de 3000 entradas hostis, mutação dirigida com break 79 e entradas extremas de 5000 caracteres sem quebra.
- ESP-12 PASSA defensiva e AppSec: Semgrep, CodeQL, ZAP, Gitleaks, TruffleHog, SBOM e actions fixadas por SHA com actions.lock.
- ESP-13 PASSA privacidade, LGPD e governança: página sem envio e sem persistência do digitado, PRIVACY.md com direitos do titular e relato privado de vulnerabilidade.
- ESP-14 PASSA QA em todas as camadas: matriz A65 em docs/MATRIZ-TESTES.md com 18 testes, cobertura de 100 por cento de linhas no núcleo e gate visual com axe.
- ESP-15 PASSA performance: orçamento gzip por grupo medido, total de 11609 de 102400 bytes, e peso do site de 32217 de 90000 bytes.
- ESP-16 PASSA acessibilidade: axe sem critical ou serious, skip link, foco visível, alvos de 44 px e bloco forced-colors com cores de sistema.
- ESP-17 PASSA código limpo: lint de sintaxe e regras da casa em 20 arquivos, typecheck do núcleo e nenhum arquivo de UI acima de 800 linhas.
- ESP-18 PASSA documentação e DX: README, runbook, matriz de testes, modelo de ameaças com catálogo A57 a A64 e CLI com o mesmo núcleo da página.
- ESP-19 PASSA release e supply chain: Dependabot npm, npm audit das ferramentas visuais, SBOM CycloneDX como artefato e release por workflow hospedado.
- ESP-20 PASSA observabilidade e incidente: rota de saúde, monitoramento horário, INCIDENT-RESPONSE.md e degradação de rede visível com retry só em GET idempotente.
- ESP-21 N/A dados, ML e IA por superfície inexistente: não há modelo nem treinamento, a regra R01 a R06 é determinística e auditável linha a linha.
