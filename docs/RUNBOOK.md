# Runbook de operação: Descanso na Rota

Serviço: página pública no GitHub Pages e servidor de demonstração de
escalas em `src/server.mjs`, isolado por empresa com token no cabeçalho.
Este runbook é do descanso de 11 horas, das pausas e das janelas de
restrição da PRF; não serve para outro produto.

## Subida e publicação

1. Antes de subir, rode `npm test`, `npm run falha-rede`, `npm run check`
   e `npm run mutation` na raiz do repositório. Mutação abaixo do break
   79 reprova e não se rebaixa o break para publicar.
2. O push na main dispara o CI e o workflow de Pages. A publicação só
   está pronta quando o CI do HEAD está verde e a página publicada
   responde com o título Descanso na Rota.
3. Para conferir o servidor local de escalas, suba com `npm start` e
   chame `GET /saude`: a resposta esperada traz o nome do serviço.
   Sem `x-empresa` e `x-token`, `GET /escalas` responde 401, e isso é
   o comportamento certo, não defeito.

## Saúde e sinais

- Monitoramento horário em `.github/workflows/uptime.yml` confere a
  página e o `security.txt` publicados e abre issue se cair.
- Frescor da fonte da PRF válido até 2027-01-21: vencido, o
  `npm run check` reprova até reconferir a fonte e declarar nova
  validade em `src/lib/nucleo.js`. Nunca estenda a validade sem
  reconferir a janela de restrição na fonte original.
- SLO e orçamento de performance em `docs/SLO.md`: página leve para
  celular em rede móvel lenta, console silencioso como critério.

## Diagnóstico de incidente

- Página fora do ar: confira o run de Pages e o monitoramento horário,
  depois o título publicado. Título errado é versão defeituosa, não
  problema de rede de quem acessa.
- Veredito estranho numa escala: reproduza com os exemplos de risco e
  seguro da página e com `node bin/descanso-na-rota.mjs --exemplo-risco`.
  Achado R04 só dispara com carga grande, pista simples e viagem
  cruzando a janela; fora disso é R05, conferência, não retenção.
- Corte de rede no cliente: GET repete até 3 vezes com timeout
  declarado em `src/lib/rede.js`; POST de escala não repete sozinho,
  para não duplicar lançamento. Falha visível nomeada é o esperado,
  sucesso silencioso é defeito. Prove com `npm run falha-rede`.
- Token de empresa vazado: trate como incidente de segurança em
  `INCIDENT-RESPONSE.md`, revogue o token daquela empresa e não
  reutilize o mesmo valor em outra frota.

## Rollback

- Reverter o commit defeituoso na main republica a versão anterior no
  Pages, conforme `docs/ROLLBACK.md`.
- O mecanismo é exercitado de verdade por
  `node scripts/drill-rollback.mjs`, que publica versão defeituosa,
  reprova no health-check e mede o RTO do retorno. Em 2026-12-31 o
  RTO medido foi de 0,095 segundos, dentro do alvo do SLO.
- Depois do rollback, confira de novo `GET /saude`, o título da página
  e um exemplo de risco completo antes de declarar resolvido.

## Escalação e contatos

- Mantenedor e dono da decisão: Manoel Victor Duarte, pelo repositório
  público e pelo relato privado de vulnerabilidade do GitHub.
- Incidente com dado pessoal segue `INCIDENT-RESPONSE.md` e
  `PRIVACY.md`; a página não coleta nem envia o que foi digitado, e
  essa é a primeira frase da resposta a quem perguntar.
- Quem chamar fora de hora: ninguém de plantão contratado neste
  estágio; a issue automática do monitoramento é o registro, e a
  correção entra na próxima passada com causa e teste de regressão.
