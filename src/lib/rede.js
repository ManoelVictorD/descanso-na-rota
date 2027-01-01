// Cliente do servidor de escalas (src/server.mjs) com degradacao visivel.
// Regra de seguranca da frota: somente leitura idempotente (GET /saude e
// GET /escalas) repete apos corte de rede. POST /escalas nunca repete
// sozinho, porque a primeira tentativa pode ter registrado a escala e a
// repeticao duplicaria o lancamento do motorista.
export class FalhaDeRedeVisivel extends Error {
  constructor(mensagem, tentativas) {
    super(mensagem);
    this.name = "FalhaDeRedeVisivel";
    this.tentativas = tentativas;
  }
}

const espera = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function buscarComRetry(url, opcoes = {}) {
  const metodo = (opcoes.method || "GET").toUpperCase();
  const idempotente = metodo === "GET" || metodo === "HEAD";
  const tentativasMax = idempotente ? (opcoes.tentativasMax ?? 3) : 1;
  const timeoutMs = opcoes.timeoutMs ?? 2000;
  const buscar = opcoes.fetchImpl || fetch;
  let ultimoErro = null;
  for (let tentativa = 1; tentativa <= tentativasMax; tentativa += 1) {
    const controle = new AbortController();
    const relogio = setTimeout(() => controle.abort(), timeoutMs);
    try {
      const resposta = await buscar(url, { ...opcoes, method: metodo, signal: controle.signal });
      clearTimeout(relogio);
      return resposta;
    } catch (erro) {
      clearTimeout(relogio);
      ultimoErro = erro;
      if (tentativa < tentativasMax) await espera(100 * tentativa);
    }
  }
  throw new FalhaDeRedeVisivel(
    `sem resposta de ${url} apos ${tentativasMax} tentativa(s): ${ultimoErro && ultimoErro.message}`,
    tentativasMax,
  );
}
