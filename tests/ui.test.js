import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const html = readFileSync("index.html", "utf8");
const main = readFileSync("src/main.js", "utf8");
const css = readFileSync("src/styles.css", "utf8");
test("pagina em pt-BR com titulo, CSP fechada e exemplos", () => {
  assert.match(html, /lang="pt-BR"/); assert.match(html, /Descanso na Rota/);
  assert.match(html, /connect-src 'none'/);
  assert.match(html, /data-exemplo="risco"/); assert.match(html, /data-exemplo="seguro"/);
  assert.match(html, /id="painel" hidden/);
});
test("UI sem innerHTML e com estados", () => {
  assert.ok(!main.includes("innerHTML"));
  assert.match(main, /análise concluída/); assert.match(html, /Nenhuma análise ainda/);
});
test("identidade propria e alvos de toque", () => {
  assert.match(css, /--primary:#92400e/);
  assert.match(css, /--alvo:44px/);
  assert.ok(!css.includes("#0A1628") && !css.includes("#00D4B8"));
});

test("estados loading carregando, empty vazio e error erro com recuperacao", () => {
  // loading: skeleton com aria-busy, sem salto de layout declarado
  assert.match(html, /id="carregando" class="carregando" hidden/);
  assert.match(html, /class="skeleton"/);
  assert.match(main, /carregando a análise da escala/);
  assert.match(main, /aria-busy/);
  assert.match(css, /\.skeleton span\{/);
  // empty: vazio com proxima acao nomeada
  assert.match(html, /Nenhuma análise ainda/);
  assert.match(html, /Use um exemplo pronto ou preencha os campos/);
  // error: caixa de erro com botao de recuperacao e foco visivel
  assert.match(html, /id="erro" class="erro" hidden role="alert"/);
  assert.match(html, /id="tentar-de-novo">Tentar de novo/);
  assert.match(main, /erro na análise, recuperação disponível/);
  assert.match(css, /:focus-visible\{outline:3px solid var\(--accent\)/);
});
test("forced-colors com cores de sistema e foco visivel sem cor propria", () => {
  assert.match(css, /@media \(forced-colors: active\)/);
  assert.match(css, /CanvasText/); assert.match(css, /Highlight/); assert.match(css, /ButtonText/);
});
test("dados extremos nao quebram a analise da escala", async () => {
  const { analisar } = await import("../src/lib/nucleo.js");
  const extremo = analisar({ empresa: "x".repeat(5000), motorista: "y".repeat(5000),
    descanso24: 99999, dirigidas: -50, pausaMin: "abc", veiculo: "carga grande",
    pista: "pista simples", saida: "9999-12-31T23:59", duracaoHoras: 100000 });
  assert.ok(extremo.nota >= 0 && extremo.nota <= 100);
  assert.ok(Array.isArray(extremo.achados));
});
