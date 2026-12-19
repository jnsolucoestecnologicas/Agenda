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
