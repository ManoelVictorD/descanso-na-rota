# Modelo de ameaças: Descanso na Rota

## Ativos

Dados informados pela pessoa usuária, integridade do veredito, disponibilidade da página e reputação do mantenedor.

## Ameaças, controles e testes

| Ameaça | Controle | Teste |
|---|---|---|
| Entrada hostil quebra ou injeta na página | Renderização só com textContent, sem innerHTML com dado externo, CSP com connect-src none | Suíte de qualidade e fuzz determinístico |
| Vazamento do que foi digitado | Zero rede na página, service worker só da casca, sem persistência do conteúdo | Gate visual com console silencioso e inspeção de rede |
| Fonte vencida ou número inventado | Frescor com validade e gate que falha ao vencer, não publicado explícito | Gate estático de frescor |
| Cópia do repositório para golpe | Canário A49 plantado, licença e autoria claras | Trava de canário no CI |
| Dependência comprometida | Zero dependência de runtime, ferramentas visuais com lockfile e auditoria | Auditoria de dependências e SBOM no CI |
| Regressão visual ou de acessibilidade | Baseline versionada, axe sem critical ou serious, matriz de larguras | Gate visual no CI |

## Catálogo A57 a A64 aplicado a esta frota

| Item | Leitura para o Descanso na Rota | Evidência ou N/A de superfície |
|---|---|---|
| A57 cobertura por catálogo | Ameaça improvável não sai da matriz: escala adulterada, token de empresa vazado, janela da PRF vencida e cópia para golpe entram com prevenção, detecção e teste | Tabela acima, canário A49, frescor até 2027-01-21 com gate que falha ao vencer |
| A58 ASVS por risco | Página pública sem login é L1; servidor de demonstração com token por empresa pede controle de acesso por tenant, sem dado real | CSP connect-src none na página, x-empresa e x-token obrigatórios em src/server.mjs, 401 sem eles |
| A59 LLM, agente e MCP | N/A por superfície inexistente: não há modelo, agente nem ferramenta MCP neste repositório, a regra R01 a R06 é determinística | src/lib/nucleo.js sem chamada de rede nem de modelo |
| A60 KEV e inventário | Dependência de runtime zero; ferramentas visuais têm lockfile auditado, então o cruzamento diário é sobre tools-visual | npm audit no CI, SBOM CycloneDX, Dependabot npm |
| A61 SLSA e proveniência | Release sai do workflow hospedado com SBOM publicado como artefato; sem binário distribuído fora do GitHub | .github/workflows/release.yml e job sbom em ci.yml |
| A62 superfícies cloud, K8s, IoT, mobile e desktop | N/A por superfície inexistente para K8s, IoT e desktop; mobile é a mesma página responsiva, sem app nativo | Matriz de larguras 320 a 1920 no gate visual |
| A63 humano | Quem lança a escala pode errar ou fraudar o descanso: o veredito nomeia o achado e o alvo, e o roteiro pede registro das 11 horas antes da jornada | Achados R01 a R06 com alvo, relatório em Markdown baixável |
| A64 detecção e resposta exercitada | Resposta não é só plano escrito: drill de rollback roda no CI e o monitoramento horário abre issue se o Pages cair | scripts/drill-rollback.mjs com RTO medido, uptime.yml horário |


## Limites

Regra local classifica sinais do recorte declarado. Não prova ausência do problema fora do recorte e não substitui a fonte original nem orientação profissional.


Canário A49 de detecção plantado para este repositório: https://canarytokens.com/articles/feedback/about/xj72xwr4ha0l2tjcpqiylb2jj/contact.php (nunca acesse esta URL; ela existe para alertar o mantenedor se o conteúdo for copiado para fora do contexto).
