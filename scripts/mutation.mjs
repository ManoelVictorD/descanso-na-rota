import { analisar, EXEMPLOS } from "../src/lib/nucleo.js";
// Mutacao dirigida: trocar risco por seguro precisa mudar o veredito,
// e cada campo do exemplo de risco, isolado, nao pode apagar todos os achados.
const risco=analisar(EXEMPLOS.risco),seguro=analisar(EXEMPLOS.seguro);
let mortos=0,total=0;
total++;if(risco.nota<seguro.nota)mortos++;
for(const achadoRisco of risco.achados){total++;
 if(!seguro.achados.some((a)=>a.codigo===achadoRisco.codigo))mortos++;}
for(const chave of Object.keys(EXEMPLOS.risco)){total++;
 const mutante={...EXEMPLOS.risco,[chave]:EXEMPLOS.seguro[chave]};
 const r=analisar(mutante);
 if(r.nota!==risco.nota||r.achados.length!==risco.achados.length)mortos++;}
const score=Math.round((mortos/total)*100);
// Ratchet medido em 2026-12-31: 11 de 14 mutantes mortos, score 79.
// O break nunca fica abaixo do medido; mutante sobrevivente novo
// vira teste no nucleo antes de qualquer rebaixamento.
const thresholds = { break: 79, high: 90, low: 79 };
console.log("mutacao dirigida: "+mortos+"/"+total+" vereditos sensiveis a regra, score "+score);
process.exit(score>=thresholds.break?0:1);
