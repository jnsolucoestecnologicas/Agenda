-- Carga: cada pessoa lê e grava apenas os próprios registros.
create table public.registros (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  tipo text not null check (tipo in ('days','sessions','state')),
  id text not null check (char_length(id) between 1 and 80),
  dados jsonb check (dados is null or pg_column_size(dados) < 200000),
  apagado boolean not null default false,
  atualizado timestamptz not null default now(),
  primary key (user_id, tipo, id)
);
create index registros_sync on public.registros (user_id, atualizado);

create function public.marca_atualizado() returns trigger
language plpgsql set search_path = '' as $$
begin new.atualizado := clock_timestamp(); return new; end $$;
create trigger registros_atualizado before insert or update on public.registros
  for each row execute function public.marca_atualizado();

alter table public.registros enable row level security;
revoke all on public.registros from anon, authenticated;
grant select, insert, update on public.registros to authenticated;
create policy "ler os proprios" on public.registros for select to authenticated using ((select auth.uid()) = user_id);
create policy "criar os proprios" on public.registros for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "mudar os proprios" on public.registros for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- Apagar a própria conta: some a pessoa e, em cascata, todos os registros dela.
create function public.excluir_conta() returns void
language sql security definer set search_path = '' as $$
  delete from auth.users where id = (select auth.uid());
$$;
revoke all on function public.excluir_conta() from public, anon;
grant execute on function public.excluir_conta() to authenticated;

-- Usada só pela função criar-conta, para limitar cadastros em massa.
create function public.contas_na_ultima_hora() returns bigint
language sql stable security definer set search_path = '' as $$
  select count(*) from auth.users where created_at > now() - interval '1 hour';
$$;
revoke all on function public.contas_na_ultima_hora() from public, anon, authenticated;
grant execute on function public.contas_na_ultima_hora() to service_role;
revoke all on function public.marca_atualizado() from public, anon, authenticated;

-- Notificação de fim de descanso. Só a função "descanso" (service_role) lê e grava.
create table public.avisos (
  user_id uuid primary key references auth.users(id) on delete cascade,
  n bigint not null,
  fim timestamptz,
  sub jsonb,
  titulo text not null default '',
  corpo text not null default '',
  som boolean not null default false
);
create table public.aviso_chaves (id int primary key check (id = 1), publica text not null, privada jsonb not null, interno text not null);
alter table public.avisos enable row level security;
alter table public.aviso_chaves enable row level security;
revoke all on public.avisos, public.aviso_chaves from public, anon, authenticated;
grant select, insert, update, delete on public.avisos, public.aviso_chaves to service_role;
-- O pedido mais novo vence, mesmo que os pedidos cheguem fora de ordem.
create function public.aviso_grava(p_user uuid, p_n bigint, p_fim timestamptz, p_sub jsonb, p_titulo text, p_corpo text, p_som boolean) returns boolean
language sql security definer set search_path = '' as $$
  with g as (
    insert into public.avisos as a (user_id, n, fim, sub, titulo, corpo, som) values (p_user, p_n, p_fim, p_sub, p_titulo, p_corpo, p_som)
    on conflict (user_id) do update set n = excluded.n, fim = excluded.fim, sub = excluded.sub, titulo = excluded.titulo, corpo = excluded.corpo, som = excluded.som
    where a.n < excluded.n returning 1)
  select exists (select 1 from g);
$$;
revoke all on function public.aviso_grava(uuid, bigint, timestamptz, jsonb, text, text, boolean) from public, anon, authenticated;
grant execute on function public.aviso_grava(uuid, bigint, timestamptz, jsonb, text, text, boolean) to service_role;

-- Recuperação de senha por código. Só a função "recuperar" (service_role) lê e grava.
create table public.recuperacao (
  user_id uuid primary key references auth.users(id) on delete cascade,
  hash text not null,
  criado timestamptz not null default now()
);
create table public.recuperacao_tentativas (email_hash text not null, quando timestamptz not null default now());
create index recuperacao_tentativas_i on public.recuperacao_tentativas (email_hash, quando);
alter table public.recuperacao enable row level security;
alter table public.recuperacao_tentativas enable row level security;
revoke all on public.recuperacao, public.recuperacao_tentativas from public, anon, authenticated;

create function public.recuperacao_grava(p_user uuid, p_hash text) returns void
language sql security definer set search_path = '' as $$
  insert into public.recuperacao (user_id, hash) values (p_user, p_hash)
  on conflict (user_id) do update set hash = excluded.hash, criado = now();
$$;
-- Conta a tentativa e devolve sempre uma linha: até 10 por e-mail em uma hora.
create function public.recuperacao_busca(p_email text) returns table (user_id uuid, hash text, bloqueado boolean)
language plpgsql security definer set search_path = '' as $$
declare v text := md5(lower(p_email)); n bigint;
begin
  delete from public.recuperacao_tentativas t where t.quando < now() - interval '1 day';
  select count(*) into n from public.recuperacao_tentativas t where t.email_hash = v and t.quando > now() - interval '1 hour';
  if n >= 10 then return query select null::uuid, null::text, true; return; end if;
  insert into public.recuperacao_tentativas (email_hash) values (v);
  return query select r.user_id, r.hash, false from (select 1) x
    left join auth.users u on lower(u.email) = lower(p_email)
    left join public.recuperacao r on r.user_id = u.id limit 1;
end $$;
-- Depois da troca: o código usado some e as sessões abertas terminam.
create function public.recuperacao_usa(p_user uuid) returns void
language sql security definer set search_path = '' as $$
  delete from public.recuperacao where user_id = p_user;
  delete from auth.sessions where user_id = p_user;
$$;
revoke all on function public.recuperacao_grava(uuid, text), public.recuperacao_busca(text), public.recuperacao_usa(uuid) from public, anon, authenticated;
grant execute on function public.recuperacao_grava(uuid, text), public.recuperacao_busca(text), public.recuperacao_usa(uuid) to service_role;

-- Batimentos enviados pelo app Atalhos do iPhone. Só a função "batimentos" (service_role) grava; cada pessoa lê os próprios.
create table public.batimentos_chave (
  user_id uuid primary key references auth.users(id) on delete cascade,
  hash text not null unique,
  criado timestamptz not null default now()
);
create table public.batimentos (
  user_id uuid not null references auth.users(id) on delete cascade,
  quando timestamptz not null,
  bpm smallint not null check (bpm between 25 and 250),
  primary key (user_id, quando)
);
alter table public.batimentos_chave enable row level security;
alter table public.batimentos enable row level security;
revoke all on public.batimentos_chave, public.batimentos from public, anon, authenticated;
grant select on public.batimentos to authenticated;
create policy "ler os proprios batimentos" on public.batimentos for select to authenticated using ((select auth.uid()) = user_id);

create function public.batimentos_nova_chave(p_user uuid, p_hash text) returns void
language sql security definer set search_path = '' as $$
  insert into public.batimentos_chave (user_id, hash) values (p_user, p_hash)
  on conflict (user_id) do update set hash = excluded.hash, criado = now();
$$;
-- Devolve null se a chave não existe; senão, quantos batimentos foram gravados. Reenviar o mesmo treino não duplica.
create function public.batimentos_grava(p_hash text, p_quando timestamptz[], p_bpm smallint[]) returns integer
language plpgsql security definer set search_path = '' as $$
declare u uuid; n integer;
begin
  select c.user_id into u from public.batimentos_chave c where c.hash = p_hash;
  if u is null then return null; end if;
  insert into public.batimentos (user_id, quando, bpm)
    select distinct on (x.q) u, x.q, x.b from unnest(p_quando, p_bpm) as x(q, b)
    where x.q is not null and x.b between 25 and 250 order by x.q
  on conflict (user_id, quando) do update set bpm = excluded.bpm;
  get diagnostics n = row_count;
  return n;
end $$;
revoke all on function public.batimentos_nova_chave(uuid, text), public.batimentos_grava(text, timestamptz[], smallint[]) from public, anon, authenticated;
grant execute on function public.batimentos_nova_chave(uuid, text), public.batimentos_grava(text, timestamptz[], smallint[]) to service_role;

-- Lembrete de treino. Só a função "lembrete" (service_role) lê e grava; hora nula = segue o costume da pessoa.
create extension if not exists pg_cron;
create table public.lembretes (
  user_id uuid primary key references auth.users(id) on delete cascade,
  ligado boolean not null default true,
  hora smallint check (hora between 300 and 1290),
  fuso text not null default 'America/Sao_Paulo',
  ultimo date,
  sub jsonb
);
alter table public.lembretes enable row level security;
revoke all on public.lembretes from public, anon, authenticated;
grant select, insert, update, delete on public.lembretes to service_role;
select cron.schedule('lembrete-de-treino', '*/10 * * * *', $$
  select net.http_post(
    url := 'https://SEU-PROJETO.supabase.co/functions/v1/lembrete',
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-interno', (select interno from public.aviso_chaves where id = 1)),
    body := '{"acao":"rodar"}'::jsonb, timeout_milliseconds := 20000)
$$);
