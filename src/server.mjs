import { createServer } from "node:http";
import { analisar } from "./lib/nucleo.js";
// SaaS multi-tenant de demonstracao: escalas isoladas por empresa,
// token por empresa no cabecalho, sem dado real e sem persistencia.
const escalas = new Map();
const porta = Number(process.env.PORT || 8080);
function json(res, status, corpo) { res.writeHead(status, { "content-type": "application/json; charset=utf-8" }); res.end(JSON.stringify(corpo)); }
export const servidor = createServer((req, res) => {
  const url = new URL(req.url, "http://127.0.0.1");
  if (url.pathname === "/saude") return json(res, 200, { ok: true, servico: "descanso-na-rota" });
  const empresa = req.headers["x-empresa"] || "";
  const token = req.headers["x-token"] || "";
  if (!empresa || !token) return json(res, 401, { erro: "empresa e token obrigatorios" });
  if (url.pathname === "/escalas" && req.method === "GET") return json(res, 200, { empresa, escalas: escalas.get(empresa) || [] });
  if (url.pathname === "/escalas" && req.method === "POST") {
    let corpo = ""; req.on("data", (p) => { corpo += p; if (corpo.length > 65536) req.destroy(); });
    req.on("end", () => { try { const entrada = JSON.parse(corpo || "{}"); const veredito = analisar({ ...entrada, empresa });
      const lista = escalas.get(empresa) || []; lista.push({ entrada, nota: veredito.nota }); escalas.set(empresa, lista);
      json(res, 201, { empresa, veredito }); } catch { json(res, 400, { erro: "json invalido" }); } });
    return;
  }
  return json(res, 404, { erro: "rota nao encontrada" });
});
if (import.meta.url === `file://${process.argv[1]}`) servidor.listen(porta, "127.0.0.1");
