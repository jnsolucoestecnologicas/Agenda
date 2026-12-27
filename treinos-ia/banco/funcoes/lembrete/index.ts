import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";
import { cifra, servidorOk, vapid } from "./push.ts";
import { decide, horaDe } from "./regra.ts";
/* Lembrete de treino. O banco chama a cada 10 minutos (acao "rodar", com a chave interna); o app liga, desliga e escolhe a hora. */
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const C = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const R = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...C, "Content-Type": "application/json" } });
const CONTATO = "https://jnsolucoestecnologicas.github.io/Agenda/treinos-ia/";
const chaves = async () => (await db.from("aviso_chaves").select("publica,privada,interno").eq("id", 1).single()).data as any;
const fusoOk = (f: unknown) => { try { new Intl.DateTimeFormat("en", { timeZone: String(f) }); return String(f).slice(0, 60); } catch { return "America/Sao_Paulo"; } };

async function dados(l: any, agora: number) {
  const de = new Date(agora - 70 * 864e5).toISOString().slice(0, 10);
  const [s, o] = await Promise.all([
    db.from("registros").select("date:dados->>date,start:dados->start,dayId:dados->>dayId").eq("user_id", l.user_id).eq("tipo", "sessions").eq("apagado", false).gte("dados->>date", de),
    db.from("registros").select("tipo,id,dados").eq("user_id", l.user_id).eq("apagado", false).or("tipo.eq.days,and(tipo.eq.state,id.in.(prefs,active))"),
  ]);
  if (s.error || o.error) throw new Error((s.error || o.error)!.message);
  const st = (id: string) => o.data!.find((r: any) => r.tipo == "state" && r.id == id)?.dados as any;
  return { agora, fuso: l.fuso, hora: l.hora, ultimo: l.ultimo, prefs: st("prefs"), ativo: st("active")?.start, treinos: s.data as any[], dias: o.data!.filter((r: any) => r.tipo == "days" && r.dados).map((r: any) => ({ id: r.id, n: r.dados.n, o: r.dados.o ?? 0, wd: r.dados.wd })) };
}
async function envia(sub: any, m: unknown) {
  const c = await chaves();
  const r = await fetch(sub.endpoint, { method: "POST", redirect: "manual", headers: { Authorization: await vapid(sub.endpoint, c.publica, c.privada, CONTATO), "Content-Encoding": "aes128gcm", "Content-Type": "application/octet-stream", TTL: "7200", Urgency: "normal" }, body: await cifra(JSON.stringify(m), sub.keys.p256dh, sub.keys.auth) } as RequestInit);
  console.log("lembrete", r.status, r.ok ? "" : (await r.text()).slice(0, 200)); return r.status;
}
/* simula: só diz o que faria, sem mandar nada */
async function roda(simula: boolean, em?: number) {
  const { data, error } = await db.from("lembretes").select("*").eq("ligado", true).not("sub", "is", null); if (error) throw error;
  const agora = simula && em ? em : Date.now(), saida: unknown[] = [];
  for (const l of data!) try {
    const x = await dados(l, agora), m = decide(x); if (simula) { saida.push({ quem: l.user_id.slice(0, 4), hora: horaDe(x), m }); continue; }
    if (!m) continue;
    const dia = new Intl.DateTimeFormat("en-CA", { timeZone: l.fuso }).format(new Date(agora));
    /* marca antes de mandar: nunca chegam dois no mesmo dia */
    const { data: q } = await db.from("lembretes").update({ ultimo: dia }).eq("user_id", l.user_id).or(`ultimo.is.null,ultimo.neq.${dia}`).select("user_id"); if (!q?.length) continue;
    const s = await envia(l.sub, { t: m.t, c: m.c, tag: "lembrete", som: true });
    if (s == 404 || s == 410) await db.from("lembretes").update({ sub: null }).eq("user_id", l.user_id);
    saida.push(s);
  } catch (e) { console.error("falhou", (e as Error)?.message); }
  return saida;
}
Deno.serve(async (req) => {
  if (req.method == "OPTIONS") return new Response(null, { headers: C });
  if (req.method != "POST") return R({ error: "metodo" }, 405);
  let b: any; try { b = JSON.parse((await req.text()).slice(0, 6000)); } catch { return R({ error: "pedido" }, 400); }
  const it = req.headers.get("x-interno");
  if (it) { if (it != (await chaves()).interno) return R({ error: "acesso" }, 401); if (b.acao == "teste") { const { data: l } = await db.from("lembretes").select("sub").eq("user_id", b.dono).single(); return R({ st: await envia(l!.sub, { t: "Lembrete de treino", c: "Este é um teste. Está funcionando.", tag: "lembrete", som: true }) }); } return R({ ok: true, r: await roda(!!b.simula, +b.em || undefined) }); }
  const { data: { user } } = await db.auth.getUser((req.headers.get("authorization") || "").replace(/^Bearer /i, "")); if (!user) return R({ error: "entre" }, 401);
  const le = async () => (await db.from("lembretes").select("*").eq("user_id", user.id).maybeSingle()).data;
  const s = b.sub, h = b.hora == null ? null : Math.floor(+b.hora), subOk = s && servidorOk(s.endpoint) && typeof s.keys?.p256dh == "string" && typeof s.keys?.auth == "string";
  if (b.acao == "desligar") { const { error } = await db.from("lembretes").upsert({ user_id: user.id, ligado: false }); return error ? R({ error: "banco" }, 500) : R({ ok: true, ligado: false }); }
  /* saiu da conta neste aparelho: ele para de receber, e a escolha da pessoa fica guardada */
  if (b.acao == "sair") { await db.from("lembretes").update({ sub: null }).eq("user_id", user.id).eq("sub->>endpoint", String(b.endpoint)); return R({ ok: true }); }
  /* assina: o app abriu e confirma o endereço de entrega, sem mexer no que a pessoa escolheu. ligar: a pessoa ligou ou mudou a hora */
  if (b.acao == "assina" || b.acao == "ligar") {
    if (!subOk || h != null && !(h >= 300 && h <= 1290)) return R({ error: "pedido" }, 400);
    /* o mesmo aparelho só recebe o lembrete de uma conta */
    await db.from("lembretes").update({ sub: null }).neq("user_id", user.id).eq("sub->>endpoint", s.endpoint);
    const { error } = await db.from("lembretes").upsert({ user_id: user.id, fuso: fusoOk(b.fuso), sub: { endpoint: s.endpoint, keys: { p256dh: s.keys.p256dh, auth: s.keys.auth } }, ...(b.acao == "ligar" ? { ligado: true, hora: h } : {}) });
    if (error) { console.error(error.message); return R({ error: "banco" }, 500); }
    const l = await le(); return R({ ok: true, ligado: l!.ligado, hora: l!.hora, avisa: horaDe(await dados(l, Date.now())) });
  }
  return R({ error: "pedido" }, 400);
});
