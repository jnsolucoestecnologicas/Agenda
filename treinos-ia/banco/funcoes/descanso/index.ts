import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";
import { b64, cifra, servidorOk, vapid } from "./push.ts";
/* Avisa no celular quando o descanso acaba. A conta vem do login; cada pessoa tem um aviso por vez. */
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const C = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const R = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...C, "Content-Type": "application/json" } });
const dorme = (ms: number) => new Promise((r) => setTimeout(r, ms));
const CONTATO = "https://jnsolucoestecnologicas.github.io/Agenda/treinos-ia/";
type Chaves = { publica: string; privada: JsonWebKey; interno: string };
let guardada: Chaves | null = null;
/* as chaves nascem aqui na primeira vez e ficam numa tabela que só o servidor lê */
async function chaves(): Promise<Chaves> {
  if (guardada) return guardada;
  const le = async () => (await db.from("aviso_chaves").select("publica,privada,interno").eq("id", 1).maybeSingle()).data as Chaves | null;
  let c = await le();
  if (!c) {
    const p = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]) as CryptoKeyPair;
    const { kty, crv, x, y, d } = await crypto.subtle.exportKey("jwk", p.privateKey);
    await db.from("aviso_chaves").upsert({ id: 1, publica: b64(await crypto.subtle.exportKey("raw", p.publicKey)), privada: { kty, crv, x, y, d }, interno: crypto.randomUUID() + crypto.randomUUID() }, { onConflict: "id", ignoreDuplicates: true });
    c = await le();
  }
  if (!c) throw new Error("sem chaves");
  return guardada = c;
}
/* espera até a hora; descanso longo passa para uma nova chamada, porque cada uma tem tempo limitado */
async function espera(dono: string, n: number, fim: number) {
  const falta = fim - Date.now();
  if (falta > 110000) {
    await dorme(100000);
    const r = await fetch(Deno.env.get("SUPABASE_URL") + "/functions/v1/descanso", { method: "POST", headers: { "Content-Type": "application/json", "x-interno": (await chaves()).interno }, body: JSON.stringify({ dono, n, fim }) });
    await r.body?.cancel(); return;
  }
  /* confere, assina e cifra um pouco antes, para o envio sair na hora certa */
  if (falta > 900) await dorme(falta - 900);
  const { data } = await db.from("avisos").update({ fim: null }).eq("user_id", dono).eq("n", n).not("fim", "is", null).select("sub,titulo,corpo,som");
  const a = data?.[0]; if (!a) return;
  await envia(a.sub, { t: a.titulo, c: a.corpo, som: a.som, f: a.sub.f }, fim);
}
async function envia(s: any, m: unknown, quando = 0) {
  const c = await chaves();
  const pedido = { method: "POST", redirect: "manual", headers: { Authorization: await vapid(s.endpoint, c.publica, c.privada, CONTATO), "Content-Encoding": "aes128gcm", "Content-Type": "application/octet-stream", TTL: "90", Urgency: "high" }, body: await cifra(JSON.stringify(m), s.keys.p256dh, s.keys.auth) };
  if (quando > Date.now()) await dorme(quando - Date.now());
  const r = await fetch(s.endpoint, pedido as RequestInit);
  console.log("aviso", r.status, quando ? Date.now() - quando : "", new URL(s.endpoint).hostname, r.ok ? "" : (await r.text()).slice(0, 200));
}
/* aviso do começo: 3 segundos depois da série, se o descanso ainda for o mesmo */
async function comeco(dono: string, n: number, sub: unknown, ini: any) {
  await dorme(3000);
  const { data } = await db.from("avisos").select("n").eq("user_id", dono).eq("n", n).not("fim", "is", null).maybeSingle();
  if (data) await envia(sub, { t: String(ini.t || "").slice(0, 80), c: String(ini.c || "").slice(0, 160), som: false });
}
Deno.serve(async (req) => {
  const chegou = Date.now();
  if (req.method == "OPTIONS") return new Response(null, { headers: C });
  if (req.method != "POST") return R({ error: "metodo" }, 405);
  let b: any; try { b = JSON.parse((await req.text()).slice(0, 6000)); } catch { return R({ error: "pedido" }, 400); }
  const it = req.headers.get("x-interno");
  if (it) { if (it != (await chaves()).interno) return R({ error: "acesso" }, 401); EdgeRuntime.waitUntil(espera(String(b.dono), +b.n, +b.fim)); return R({ ok: true }); }
  const { data: { user } } = await db.auth.getUser((req.headers.get("authorization") || "").replace(/^Bearer /i, ""));
  if (!user) return R({ error: "entre" }, 401);
  if (b.acao == "chave") return R({ chave: (await chaves()).publica });
  const n = Math.floor(+b.n); if (!(n > 0 && n < 1e15)) return R({ error: "pedido" }, 400);
  if (b.acao == "cancelar") { await db.rpc("aviso_grava", { p_user: user.id, p_n: n, p_fim: null, p_sub: null, p_titulo: "", p_corpo: "", p_som: false }); return R({ ok: true }); }
  if (b.acao == "marcar") {
    const em = +b.em, s = b.sub;
    if (!(em > 0 && em <= 900) || !s || !servidorOk(s.endpoint) || typeof s.keys?.p256dh != "string" || typeof s.keys?.auth != "string") return R({ error: "pedido" }, 400);
    const fim = chegou + em * 1000;
    const { data, error } = await db.rpc("aviso_grava", { p_user: user.id, p_n: n, p_fim: new Date(fim).toISOString(), p_sub: { endpoint: s.endpoint, keys: { p256dh: s.keys.p256dh, auth: s.keys.auth }, f: +b.f || 0 }, p_titulo: String(b.titulo || "").slice(0, 80), p_corpo: String(b.corpo || "").slice(0, 160), p_som: !!b.som });
    if (error) { console.error(error.message); return R({ error: "banco" }, 500); }
    if (data && b.ini && em > 15) EdgeRuntime.waitUntil(comeco(user.id, n, s, b.ini).catch((e) => console.error("falhou", e?.message)));
    if (data) EdgeRuntime.waitUntil(espera(user.id, n, fim).catch((e) => console.error("falhou", e?.message)));
    return R({ ok: true });
  }
  return R({ error: "pedido" }, 400);
});
