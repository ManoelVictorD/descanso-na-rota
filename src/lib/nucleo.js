
export const FONTE_CASO = {"fonte": "PRF gov.br, 18/12/2026; análise de mercado de 22/12/2026", "verificadoEm": "2026-12-31", "validadeDias": 21, "recorte": "A PRF iniciou em 23/12 a Operação Natal 2026, até 27/12, dentro da Rodovida 2026/2027, fiscalizando Lei do Descanso e restringindo veículos de carga grandes em pista simples em 24/12 das 16h às 22h, 25/12 das 6h às 12h e 27/12 das 16h às 22h (PRF gov.br, 18/12/2026)."};
export function texto(v){return v===null||v===undefined?"":String(v).trim();}
export function numero(v){const n=Number(String(v??"").replace(",","."));return Number.isFinite(n)?n:0;}
export function tentarJson(s){try{const v=JSON.parse(s);return v&&typeof v==="object"?v:{};}catch{return {};}}
export function achado(codigo,severidade,titulo,detalhe,alvo){return {codigo,severidade,titulo,detalhe,alvo:texto(alvo)};}
export function resultado(achados,itens,roteiro){const desconto=achados.reduce((s,a)=>s+(a.severidade==="alta"?25:a.severidade==="media"?12:5),0);
 const nota=Math.max(0,100-desconto);
 const classificacao=nota>=85?"Caminho seguro com as conferências feitas":nota>=60?"Atenção: corrija os pontos antes de seguir":nota>=35?"Risco alto: não siga sem corrigir":"Pare: o desenho é o do problema descrito na fonte";
 const resumo=achados.length?achados.length+" ponto(s) para corrigir, nota "+nota+" de 100.":"Nenhum ponto de risco nas regras conferidas, nota "+nota+" de 100.";
 return {nota,classificacao,resumo,achados,itens,roteiro,erro:null};}
export function relatorioMarkdown(r,data){const linhas=["# Relatório Descanso na Rota","","Data: "+(data||"sem data"),"Nota: "+r.nota+" de 100","Classificação: "+r.classificacao,"",r.resumo,"","## Itens conferidos"];
 for(const i of r.itens)linhas.push("- "+i.nome+": "+i.tipo);
 linhas.push("","## Achados");
 if(!r.achados.length)linhas.push("- Nenhum achado nas regras conferidas.");
 for(const a of r.achados)linhas.push("- "+a.codigo+" ("+a.severidade+") "+a.titulo+": "+a.detalhe+" Alvo: "+a.alvo);
 linhas.push("","## Roteiro");
 r.roteiro.forEach((p,i)=>linhas.push((i+1)+". "+p));
 linhas.push("","Fonte do caso: "+FONTE_CASO.fonte+". Ferramenta educativa e local, sem envio de dados.");
 return linhas.join("\n")+"\n";}


export const RESTRICOES=[{de:"2026-12-24T16:00",ate:"2026-12-24T22:00",rotulo:"24/12 das 16h às 22h"},{de:"2026-12-25T06:00",ate:"2026-12-25T12:00",rotulo:"25/12 das 6h às 12h"},{de:"2026-12-27T16:00",ate:"2026-12-27T22:00",rotulo:"27/12 das 16h às 22h"}];
export function janelaAtingida(saida,duracaoHoras){const inicio=new Date(saida);if(Number.isNaN(inicio.getTime()))return null;const fim=new Date(inicio.getTime()+Math.max(0,duracaoHoras)*3600000);
 return RESTRICOES.find((r)=>inicio<new Date(r.ate)&&fim>new Date(r.de))||null;}
export function analisar(entrada){const e=typeof entrada==="string"?tentarJson(entrada):(entrada||{});const achados=[];const itens=[];
 const descanso=numero(e.descanso24),dirigidas=numero(e.dirigidas),pausa=numero(e.pausaMin),duracao=numero(e.duracaoHoras);
 const janela=janelaAtingida(texto(e.saida),duracao);
 itens.push({nome:"Frota",tipo:texto(e.empresa)||"sem nome"},{nome:"Motorista",tipo:texto(e.motorista)||"sem nome"},{nome:"Descanso em 24h",tipo:descanso+" horas"},{nome:"Janela de restrição atingida",tipo:janela?janela.rotulo:"nenhuma no recorte da Operação Natal"});
 if(descanso<11)achados.push(achado("R01","alta","Descanso abaixo de 11 horas","A escala pede saída sem o descanso de 11 horas. É autuação e risco na pista.",descanso+"h"));
 if(dirigidas+duracao>10)achados.push(achado("R02","media","Jornada longa demais na escala","Dirigidas mais duração prevista passam de 10 horas sem novo descanso planejado.",String(dirigidas+duracao)));
 if(pausa<30&&dirigidas>=5)achados.push(achado("R03","media","Pausa contínua curta","Parâmetro operacional da frota: pausa contínua de pelo menos 30 minutos em jornada longa.",pausa+" min"));
 if(janela&&texto(e.veiculo)==="carga grande"&&texto(e.pista)==="pista simples")achados.push(achado("R04","alta","Carga grande em pista simples na restrição","A viagem cruza a janela de "+janela.rotulo+" da Operação Natal da PRF. Veículo pode ficar retido até o fim da restrição.",janela.rotulo));
 else if(janela)achados.push(achado("R05","baixa","Viagem cruza janela de restrição","A restrição do recorte atinge carga grande em pista simples. Confira se o veículo e a pista mudam no caminho.",janela.rotulo));
 if(!texto(e.saida)||Number.isNaN(new Date(texto(e.saida)).getTime()))achados.push(achado("R06","media","Saída sem data e hora válidas","Sem saída válida não há como cruzar a escala com as janelas da PRF.","saida"));
 return resultado(achados,itens,["Reescale a saída para fora das janelas de restrição ou troque a rota para pista dupla.","Garanta 11 horas de descanso registradas antes da próxima jornada.","Planeje a pausa contínua e o ponto de parada antes de sair.","Avise o cliente do novo horário com a janela da PRF como justificativa."]);}


export const EXEMPLOS={"risco": {"empresa": "Transportadora Exemplo", "motorista": "Motorista A", "descanso24": 6, "dirigidas": 8, "pausaMin": 10, "veiculo": "carga grande", "pista": "pista simples", "saida": "2026-12-24T15:00", "duracaoHoras": 5}, "seguro": {"empresa": "Transportadora Exemplo", "motorista": "Motorista A", "descanso24": 11, "dirigidas": 3, "pausaMin": 45, "veiculo": "carga leve", "pista": "pista dupla", "saida": "2026-12-24T08:00", "duracaoHoras": 3}};
