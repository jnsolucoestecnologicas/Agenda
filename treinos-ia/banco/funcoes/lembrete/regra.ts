/* Decide se a pessoa recebe o lembrete agora. Sem rede e sem banco, para dar para testar.
   Avisa quando: não treinou hoje; os dias que restam na semana (com hoje) são só os que faltam para a meta;
   e já passou 1 hora do horário em que ela costuma começar. No máximo um por dia, entre 8h e 22h.
   Se a meta já não fecha mais, fica quieto, a não ser depois de 3 dias sem treinar, e no máximo a cada 3 dias. */
export type Treino = { date: string; start: number; dayId?: string; lv?: number };
export type Dados = { agora: number; fuso: string; hora?: number | null; ultimo?: string | null; prefs?: any; ativo?: number | null; treinos: Treino[]; dias: { id: string; n: string; o: number; wd?: number[] }[] };
const P2 = (n: number) => String(n).padStart(2, "0");
export function local(ms: number, fuso: string) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: fuso, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date(ms)).map((x) => [x.type, x.value]));
  return { dia: `${p.year}-${p.month}-${p.day}`, min: +p.hour * 60 + +p.minute };
}
const D = (s: string) => Date.parse(s + "T12:00:00Z"), mais = (s: string, n: number) => new Date(D(s) + n * 864e5).toISOString().slice(0, 10), entre = (a: string, b: string) => Math.round((D(b) - D(a)) / 864e5);
/* minuto do dia em que avisa: a hora escolhida, ou 1 hora depois do costume (mediana dos 8 últimos começos, de meia em meia hora para cima).
   Começo em hora cheia exata foi lançado à mão e não conta. Sem 3 treinos com hora, 18h */
export function horaDe(x: Dados) {
  if (x.hora != null) return x.hora;
  const l = x.treinos.filter((t) => t.start % 36e5 && x.agora - t.start < 60 * 864e5).sort((a, b) => b.start - a.start).slice(0, 8).map((t) => local(t.start, x.fuso).min).sort((a, b) => a - b);
  if (l.length < 3) return 1080;
  const m = l.length % 2 ? l[l.length >> 1] : (l[l.length / 2 - 1] + l[l.length / 2]) / 2;
  return Math.max(480, Math.min(1230, Math.ceil((m + 60) / 30) * 30));
}
export function decide(x: Dados): { t: string; c: string } | null {
  const { dia, min } = local(x.agora, x.fuso), h = horaDe(x), p = x.prefs || {};
  if (min < h || min >= Math.min(h + 90, 1320) || x.ultimo == dia) return null;
  if (x.treinos.some((t) => t.date == dia) || x.ativo && local(x.ativo, x.fuso).dia == dia) return null;
  if (p.leve?.a && p.leve.a <= dia && p.leve.b >= dia) return null;
  const ds = [...x.dias].sort((a, b) => a.o - b.o); if (!ds.length) return null;
  const meta = p.goal || ds.reduce((n, d) => n + (d.wd || []).length, 0) || 3, sem = (new Date(D(dia)).getUTCDay() + 6) % 7, seg = mais(dia, -sem);
  const feitos = x.treinos.filter((t) => t.date >= seg && t.date <= dia).length, falta = meta - feitos, restam = 7 - sem; if (falta <= 0) return null;
  const T = [...x.treinos].sort((a, b) => b.date < a.date ? -1 : b.date > a.date ? 1 : b.start - a.start), u = T.find((t) => ds.some((d) => d.id == t.dayId)), nome = u ? ds[(ds.findIndex((d) => d.id == u.dayId) + 1) % ds.length].n : ds[0].n;
  const q = (n: number, a: string, b: string) => `${n} ${n == 1 ? a : b}`;
  if (falta == restam) return { t: falta == 1 ? "Falta só hoje para fechar a semana" : "Dá para fechar a semana", c: falta == 1 ? `Você já fez ${feitos} de ${meta}. Hoje é ${nome}.` : `Faltam ${q(falta, "treino", "treinos")} e restam ${q(restam, "dia", "dias")}. Hoje é ${nome}.` };
  if (falta < restam) return null;
  const sem3 = T[0] ? entre(T[0].date, dia) : 99;
  if (sem3 < 3 || x.ultimo && entre(x.ultimo, dia) < 3) return null;
  return { t: "Que tal voltar hoje?", c: T[0] ? `Seu último treino foi há ${sem3} dias. Hoje é ${nome}.` : `Seu plano está pronto. Hoje é ${nome}.` };
}
