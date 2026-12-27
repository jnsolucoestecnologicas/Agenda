// Recebe os batimentos que o app Atalhos do iPhone lê no Saúde e grava na conta da pessoa.
// A chave só permite gravar batimentos; o banco guarda apenas o hash dela.
// Corpo (JSON): {chave, horas, valores}. horas e valores são textos com um item por linha, ou listas, na mesma ordem.
// {acao: "gerar"}, com a conta aberta, cria uma chave nova e cancela a anterior.
// A resposta é uma frase, para o atalho mostrar na tela.
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const MAX = 20000;
const diz = (status: number, t: string) =>
  new Response(t, { status, headers: { ...CORS, 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } });

async function hash(t: string): Promise<string> {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t));
  return [...new Uint8Array(d)].map((x) => x.toString(16).padStart(2, '0')).join('');
}
export const linhas = (v: unknown): string[] =>
  (Array.isArray(v) ? v.map(String) : String(v ?? '').split(/\r?\n/)).map((x) => x.trim()).filter(Boolean);
// ISO 8601 ou dia/mês/ano com hora (horário de Brasília)
export function hora(t: string): number {
  const b = t.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4}),?\s+(?:às\s+)?(\d{1,2}):(\d{2})(?::(\d{2}))?$/);
  if (b) return Date.parse(`${b[3]}-${b[2].padStart(2, '0')}-${b[1].padStart(2, '0')}T${b[4].padStart(2, '0')}:${b[5]}:${b[6] ?? '00'}-03:00`);
  return /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(t) ? Date.parse(/(Z|[+-]\d{2}:?\d{2})$/.test(t) ? t : t + '-03:00') : NaN;
}
export const bpm = (t: string): number => Math.round(parseFloat(t.replace(',', '.')));
const hm = (n: number) => new Date(n).toLocaleTimeString('pt-BR', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit' });

export async function atende(req: Request): Promise<Response> {
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
  if (req.method !== 'POST') return diz(405, 'Use o atalho do Treinos IA.');
  const cru = await req.text();
  if (cru.length > 3e6) return diz(413, 'São batimentos demais de uma vez. Escolha um período menor.');
  let b: Record<string, unknown>;
  try { b = JSON.parse(cru); } catch { return diz(400, 'O atalho enviou em um formato diferente. Confira o tipo do corpo: JSON.'); }
  // aceita os nomes dos campos com maiúscula ou espaço sobrando
  b = Object.fromEntries(Object.entries(b ?? {}).map(([k, v]) => [k.trim().toLowerCase(), v]));
  const url = Deno.env.get('SUPABASE_URL')!, key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  const rpc = (f: string, a: unknown) =>
    fetch(`${url}/rest/v1/rpc/${f}`, { method: 'POST', headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' }, body: JSON.stringify(a) });

  if (b?.acao === 'gerar') {
    const u = await fetch(`${url}/auth/v1/user`, { headers: { apikey: key, Authorization: req.headers.get('Authorization') ?? '' } });
    const id = u.ok ? (await u.json())?.id : null;
    if (!id) return diz(401, 'Entre na sua conta de novo.');
    const nova = [...crypto.getRandomValues(new Uint8Array(20))].map((x) => x.toString(16).padStart(2, '0')).join('');
    const g = await rpc('batimentos_nova_chave', { p_user: id, p_hash: await hash(nova) });
    return g.ok ? new Response(JSON.stringify({ chave: nova }), { headers: { ...CORS, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } }) : diz(500, 'Não deu certo agora. Tente de novo.');
  }

  const chave = String(b?.chave ?? '').trim();
  if (!/^[0-9a-f]{40}$/.test(chave)) return diz(401, 'A chave do atalho está errada ou incompleta.');
  const H = linhas(b.horas), V = linhas(b.valores);
  if (H.length > MAX) return diz(413, 'São batimentos demais de uma vez. Escolha um período menor.');
  const q: string[] = [], v: number[] = [], agora = Date.now();
  let ini = Infinity, fim = 0;
  if (H.length === V.length) {
    H.forEach((t, i) => {
      const h = hora(t), n = bpm(V[i]);
      if (!(h > agora - 90 * 864e5 && h < agora + 36e5) || !(n >= 25 && n <= 250)) return;
      q.push(new Date(h).toISOString()); v.push(n); ini = Math.min(ini, h); fim = Math.max(fim, h);
    });
  }
  const r = await rpc('batimentos_grava', { p_hash: await hash(chave), p_quando: q, p_bpm: v });
  if (!r.ok) return diz(500, 'Não deu certo agora. Tente de novo em instantes.');
  const n = await r.json();
  if (n === null) return diz(401, 'A chave do atalho está errada ou foi trocada.');
  if (!H.length || !V.length) {
    const campos = Object.keys(b).filter((k) => k !== 'chave').map((k) => k.slice(0, 20)).join(', ') || 'nenhum';
    return diz(200, `Nenhum batimento chegou. Horários: ${H.length}. Valores: ${V.length}. Campos recebidos: ${campos}.`);
  }
  if (H.length !== V.length) return diz(400, `Chegaram ${H.length} horários e ${V.length} batimentos. As duas listas precisam ter o mesmo tamanho.`);
  if (!q.length && !isNaN(hora(H[0]))) return diz(400, 'Os horários ou os valores estão fora do esperado. Confira o período escolhido no atalho.');
  if (!q.length) return diz(400, `Não entendi o horário "${H[0].slice(0, 40)}". Use a data no formato ISO 8601, com a hora.`);
  return diz(200, `Treinos IA recebeu ${n} batimentos, de ${hm(ini)} a ${hm(fim)}.`);
}
Deno.serve(atende);
