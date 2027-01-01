// Injecao de falha de rede repetivel (baseline A132), equivalente
// gratuito ao toxiproxy para a superficie deste servico: um proxy local
// descartavel fica entre o cliente real (src/lib/rede.js) e o servidor
// real de escalas (src/server.mjs) e simula latencia, corte de conexao
// e timeout. Comportamento provado, especifico da frota:
// 1. latencia de 300 ms em GET /saude ainda entrega a saude do servico;
// 2. dois cortes seguidos em GET /saude sao superados pelo retry
//    limitado de 3 tentativas, sem travar;
// 3. resposta alem do timeout declarado falha visivel, nomeada;
// 4. corte em POST /escalas NAO repete: repetir poderia duplicar a
//    escala lancada, entao a falha sobe visivel apos 1 tentativa.
// Uso: node scripts/falha-rede-check.mjs (roda no CI, job testes).
import { createServer, request as requisicaoHttp } from "node:http";
import { servidor } from "../src/server.mjs";
import { buscarComRetry, FalhaDeRedeVisivel } from "../src/lib/rede.js";

await new Promise((resolve) => servidor.listen(0, "127.0.0.1", resolve));
const portaReal = servidor.address().port;

let cortesSaude = 2;
let cortesPost = 1;
const proxy = createServer((req, res) => {
  const caminho = new URL(req.url, "http://127.0.0.1").pathname;
  if (caminho === "/corte-saude" && cortesSaude > 0) {
    cortesSaude -= 1;
    req.socket.destroy();
    return;
  }
  if (caminho === "/escalas" && req.method === "POST" && cortesPost > 0) {
    cortesPost -= 1;
    req.socket.destroy();
    return;
  }
  const destino = caminho === "/latencia-saude" || caminho === "/corte-saude" || caminho === "/lento-saude"
    ? "/saude" : caminho;
  const atraso = caminho === "/latencia-saude" ? 300 : caminho === "/lento-saude" ? 3000 : 0;
  setTimeout(() => {
    const corpo = [];
    req.on("data", (p) => corpo.push(p));
    req.on("end", () => {
      const dados = Buffer.concat(corpo);
      const adiante = requisicaoHttp(
        { host: "127.0.0.1", port: portaReal, path: destino, method: req.method, headers: req.headers },
        (resposta) => {
          const partes = [];
          resposta.on("data", (p) => partes.push(p));
          resposta.on("end", () => {
            res.writeHead(resposta.statusCode, resposta.headers);
            res.end(Buffer.concat(partes));
          });
        },
      );
      adiante.on("error", () => { if (!res.destroyed) res.writeHead(502).end(); });
      adiante.end(dados);
    });
  }, atraso);
});
await new Promise((resolve) => proxy.listen(0, "127.0.0.1", resolve));
const base = `http://127.0.0.1:${proxy.address().port}`;

let falhas = 0;
const ok = (cond, msg) => { console.log(`${cond ? "ok" : "FALHA"} - ${msg}`); if (!cond) falhas += 1; };

try {
  const latencia = await buscarComRetry(`${base}/latencia-saude`, { timeoutMs: 2000 });
  const corpoLatencia = await latencia.json();
  ok(latencia.status === 200 && corpoLatencia.servico === "descanso-na-rota",
    "simula latencia de 300 ms e GET /saude ainda entrega");

  const corte = await buscarComRetry(`${base}/corte-saude`, { timeoutMs: 2000 });
  ok(corte.status === 200 && cortesSaude === 0,
    "simula corte de conexao 2 vezes e o retry limitado de GET entrega");

  let timeoutVisivel = false;
  try {
    await buscarComRetry(`${base}/lento-saude`, { timeoutMs: 400 });
  } catch (erro) {
    timeoutVisivel = erro instanceof FalhaDeRedeVisivel && erro.tentativas === 3;
  }
  ok(timeoutVisivel, "timeout estoura no limite declarado com degradacao visivel apos 3 tentativas");

  let postSemRetry = false;
  try {
    await buscarComRetry(`${base}/escalas`, {
      method: "POST",
      headers: { "x-empresa": "frota-teste", "x-token": "token-teste", "content-type": "application/json" },
      body: JSON.stringify({ motorista: "Motorista A", descanso24: 11 }),
      timeoutMs: 2000,
    });
  } catch (erro) {
    postSemRetry = erro instanceof FalhaDeRedeVisivel && erro.tentativas === 1;
  }
  ok(postSemRetry, "corte em POST /escalas nao repete sozinho, para nao duplicar a escala");
} finally {
  proxy.close();
  servidor.close();
}
console.log(falhas ? `falha de rede: ${falhas} divergencia(s)` : "falha de rede aprovada: latencia, corte e timeout provados contra o servidor real");
process.exit(falhas ? 1 : 0);
