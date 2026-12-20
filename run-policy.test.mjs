import assert from 'node:assert/strict';
import { avaliarExecucao } from './run-policy.mjs';
const base = { manual:true, aprovado:true, origemConhecida:true, chave:'projeto:tarefa', ativas:[], limites:{tentativas:2, profundidade:2, tokens:100, custo:1, duracaoMs:1000}, uso:{tentativas:0, profundidade:0, tokens:0, custo:0, duracaoMs:0}, reserva:{tokens:20, custo:0.2} };
assert.equal(avaliarExecucao(base).permitir, true);
for (const x of [ {}, {...base, manual:false}, {...base, aprovado:false}, {...base, origemConhecida:false}, {...base, chave:''}, {...base, ativas:[base.chave]}, {...base, uso:{...base.uso, tentativas:2}}, {...base, uso:{...base.uso, profundidade:2}}, {...base, uso:{...base.uso, duracaoMs:1000}}, {...base, reserva:{tokens:101,custo:0}}, {...base, reserva:{tokens:0,custo:1.01}}, {...base, uso:{...base.uso,tokens:NaN}} ]) assert.equal(avaliarExecucao(x).permitir, false);
console.log('OK - standalone policy checks for authorization, duplicates, missing data and limits');
