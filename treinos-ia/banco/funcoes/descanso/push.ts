/* Web Push com a criptografia do padrão (RFC 8291 e 8292), só com o WebCrypto */
const te = new TextEncoder();
export const b64 = (b: ArrayBuffer | Uint8Array) => btoa(String.fromCharCode(...new Uint8Array(b as ArrayBuffer))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
export const un64 = (s: string) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
const junta = (...p: Uint8Array[]) => { const r = new Uint8Array(p.reduce((n, x) => n + x.length, 0)); let o = 0; for (const x of p) { r.set(x, o); o += x.length; } return r; };
const hkdf = async (salt: Uint8Array, ikm: Uint8Array, info: Uint8Array, n: number) =>
  new Uint8Array(await crypto.subtle.deriveBits({ name: "HKDF", hash: "SHA-256", salt, info } as any, await crypto.subtle.importKey("raw", ikm as any, "HKDF", false, ["deriveBits"]), n * 8));

export async function cifra(texto: string, p256dh: string, auth: string, t?: { par: CryptoKeyPair; salt: Uint8Array }) {
  const ua = un64(p256dh), par = t?.par ?? await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"]) as CryptoKeyPair;
  const salt = t?.salt ?? crypto.getRandomValues(new Uint8Array(16)), as = new Uint8Array(await crypto.subtle.exportKey("raw", par.publicKey));
  const uk = await crypto.subtle.importKey("raw", ua as any, { name: "ECDH", namedCurve: "P-256" }, false, []);
  const seg = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: uk } as any, par.privateKey, 256));
  const ikm = await hkdf(un64(auth), seg, junta(te.encode("WebPush: info\0"), ua, as), 32);
  const cek = await hkdf(salt, ikm, te.encode("Content-Encoding: aes128gcm\0"), 16), nonce = await hkdf(salt, ikm, te.encode("Content-Encoding: nonce\0"), 12);
  const k = await crypto.subtle.importKey("raw", cek as any, "AES-GCM", false, ["encrypt"]);
  const c = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: nonce } as any, k, junta(te.encode(texto), new Uint8Array([2])) as any));
  return junta(salt, new Uint8Array([0, 0, 16, 0, as.length]), as, c);
}
export async function vapid(endpoint: string, publica: string, privada: JsonWebKey, contato: string) {
  const k = await crypto.subtle.importKey("jwk", privada, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  const j = (o: unknown) => b64(te.encode(JSON.stringify(o)));
  const d = j({ typ: "JWT", alg: "ES256" }) + "." + j({ aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + 43200, sub: contato });
  return `vapid t=${d}.${b64(await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, k, te.encode(d)))}, k=${publica}`;
}
/* só os servidores de notificação dos navegadores */
export const servidorOk = (u: string) => { try { const x = new URL(u); return x.protocol == "https:" && !x.port && /(^|\.)(push\.apple\.com|fcm\.googleapis\.com|push\.services\.mozilla\.com|notify\.windows\.com)$/.test(x.hostname); } catch { return false; } };
