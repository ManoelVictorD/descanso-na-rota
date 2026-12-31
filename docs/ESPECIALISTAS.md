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
