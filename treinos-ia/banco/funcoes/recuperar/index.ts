// Recupera a senha sem e-mail: cada pessoa guarda um código, e o banco só tem o hash dele.
// acao "gerar" (com a conta aberta) cria um código novo e cancela o anterior.
// acao "trocar" (sem conta aberta) confere e-mail e código, troca a senha e encerra as sessões abertas.
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const LETRAS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // sem 0, O, 1, I e L
const TAM = 12;
const resp = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

function novoCodigo(): string {
  let c = '';
  while (c.length < TAM) {
    for (const b of crypto.getRandomValues(new Uint8Array(32))) {
      if (c.length < TAM && b < 248) c += LETRAS[b % 31]; // 248 = 31 * 8, todas as letras com a mesma chance
    }
  }
  return c;
}
async function hash(user: string, codigo: string): Promise<string> {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${user}:${codigo}`));
  return [...new Uint8Array(d)].map((x) => x.toString(16).padStart(2, '0')).join('');
}
function igual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
  if (req.method !== 'POST') return resp(405, { error_code: 'metodo' });
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return resp(400, { error_code: 'formato' }); }

  const url = Deno.env.get('SUPABASE_URL')!;
  const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  const h = { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' };
  const rpc = (f: string, a: unknown) => fetch(`${url}/rest/v1/rpc/${f}`, { method: 'POST', headers: h, body: JSON.stringify(a) });

  if (b?.acao === 'gerar') {
    const u = await fetch(`${url}/auth/v1/user`, { headers: { apikey: key, Authorization: req.headers.get('Authorization') ?? '' } });
    const id = u.ok ? (await u.json())?.id : null;
    if (!id) return resp(401, { error_code: 'sem_sessao' });
    const codigo = novoCodigo();
    const g = await rpc('recuperacao_grava', { p_user: id, p_hash: await hash(id, codigo) });
    return g.ok ? resp(200, { codigo }) : resp(500, { error_code: 'interno' });
  }

  if (b?.acao === 'trocar') {
    const email = String(b?.email ?? '').trim().toLowerCase();
    const codigo = String(b?.codigo ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    const password = String(b?.password ?? '');
    if (password.length < 8 || password.length > 72) return resp(400, { error_code: 'weak_password' });
    if (email.length > 200 || codigo.length !== TAM) return resp(400, { error_code: 'codigo_invalido' });
    const q = await rpc('recuperacao_busca', { p_email: email });
    if (!q.ok) return resp(500, { error_code: 'interno' });
    const l = (await q.json())?.[0];
    if (l?.bloqueado) return resp(429, { error_code: 'muitas_tentativas' });
    if (!l?.user_id || !l?.hash || !igual(await hash(l.user_id, codigo), l.hash)) return resp(400, { error_code: 'codigo_invalido' });
    const r = await fetch(`${url}/auth/v1/admin/users/${l.user_id}`, { method: 'PUT', headers: h, body: JSON.stringify({ password }) });
    if (!r.ok) {
      const j = await r.json().catch(() => ({}));
      return resp(400, { error_code: j.error_code ?? 'interno' });
    }
    await rpc('recuperacao_usa', { p_user: l.user_id });
    return resp(200, { ok: true });
  }
  return resp(400, { error_code: 'formato' });
});
