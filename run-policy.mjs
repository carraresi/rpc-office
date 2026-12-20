// Pure evaluator with no runner, side effects or network calls.
// No Paperclip controls are enforced. Enforcement would require atomic integration with a runner.
const nonnegative = n => typeof n === 'number' && Number.isFinite(n) && n >= 0;
const integer = n => nonnegative(n) && Number.isInteger(n);
export function avaliarExecucao(x) {
  const l = x?.limites, u = x?.uso, r = x?.reserva;
  if (!l || !u || !r || !['tentativas','profundidade'].every(k => integer(l[k])) || !['tokens','custo','duracaoMs'].every(k => nonnegative(l[k])) || !integer(u.tentativas) || !integer(u.profundidade) || !['tokens','custo','duracaoMs'].every(k => nonnegative(u[k])) || !['tokens','custo'].every(k => nonnegative(r[k]))) return { permitir: false, motivo: 'Unknown data or limits' };
  if (x.manual !== true || x.aprovado !== true || x.origemConhecida !== true) return { permitir: false, motivo: 'Unknown authorization, source or request' };
  if (typeof x.chave !== 'string' || !x.chave.trim() || !Array.isArray(x.ativas) || !x.ativas.every(k => typeof k === 'string')) return { permitir: false, motivo: 'Unknown task identity' };
  if (x.ativas.includes(x.chave)) return { permitir: false, motivo: 'Duplicate task already active' };
  if (u.tentativas >= l.tentativas || u.profundidade >= l.profundidade || u.duracaoMs >= l.duracaoMs || u.tokens + r.tokens > l.tokens || u.custo + r.custo > l.custo) return { permitir: false, motivo: 'Limit reached' };
  return { permitir: true, motivo: 'Within the specified limits' };
}
