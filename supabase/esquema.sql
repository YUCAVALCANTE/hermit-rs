-- Hermit.rs: tabela de progresso no Supabase (mesmo projeto do Coral.py e do Silk.web).
-- Rode no SQL Editor (New query -> cole -> Run). Pode rodar de novo sem problema:
-- cada comando só cria o que falta. A função apagar_minha_conta() já existe no projeto
-- (criada pelo esquema do Coral.py); ela é repetida aqui, idêntica, para este arquivo
-- funcionar sozinho.

------------------------------------------------------------------------------------------
-- 1. Progresso de quem entra (cada pessoa só lê e grava a própria linha)
------------------------------------------------------------------------------------------
create table if not exists public.progresso_rs (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  dados      jsonb not null default '{}'::jsonb,
  atualizado timestamptz not null default now(),
  -- limite de tamanho: progresso e rascunhos da oficina cabem com folga em 400 KB
  constraint progresso_rs_tamanho check (pg_column_size(dados) < 400000)
);

grant select, insert, update, delete on public.progresso_rs to authenticated;
revoke all on public.progresso_rs from anon;
alter table public.progresso_rs enable row level security;

drop policy if exists "ler o proprio progresso" on public.progresso_rs;
create policy "ler o proprio progresso" on public.progresso_rs
  for select to authenticated using (auth.uid() = user_id);
drop policy if exists "criar o proprio progresso" on public.progresso_rs;
create policy "criar o proprio progresso" on public.progresso_rs
  for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "atualizar o proprio progresso" on public.progresso_rs;
create policy "atualizar o proprio progresso" on public.progresso_rs
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "apagar o proprio progresso" on public.progresso_rs;
create policy "apagar o proprio progresso" on public.progresso_rs
  for delete to authenticated using (auth.uid() = user_id);

------------------------------------------------------------------------------------------
-- 2. Apagar a própria conta (botão "Apagar minha conta" em todos os jogos).
--    Só apaga a conta de quem chamou: auth.uid() vem do token de login, não de um parâmetro.
--    O progresso de todos os jogos some junto (on delete cascade).
------------------------------------------------------------------------------------------
create or replace function public.apagar_minha_conta()
returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then
    raise exception 'é preciso estar logado';
  end if;
  delete from auth.users where id = auth.uid();
end;
$$;
revoke all on function public.apagar_minha_conta() from public, anon;
grant execute on function public.apagar_minha_conta() to authenticated;

------------------------------------------------------------------------------------------
-- 3. Estatísticas anônimas: a tabela "eventos" (criada pelo Coral.py) passa a aceitar o
--    Hermit.rs (jogo = 'rs'). Rodar uma vez; pode rodar de novo sem problema.
------------------------------------------------------------------------------------------
alter table public.eventos drop constraint if exists eventos_jogo_check;
alter table public.eventos drop constraint if exists eventos_jogo;
alter table public.eventos add constraint eventos_jogo_check check (jogo in ('py', 'web', 'rs'));
