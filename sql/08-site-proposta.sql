-- Proposta Porto Franco Online: textos e fotos salvos pelo próprio site.
-- Projeto Supabase: portofranco.online (lbvhvusppihzwtptgnxx) > SQL Editor > cole tudo > Run
-- Pode rodar mais de uma vez sem problema. Não mexe em nenhuma tabela que já existe.

-- 1) Onde ficam as informações do site (qualquer visitante lê; só o administrador grava)
create table if not exists public.site_conteudo (
  id text primary key,
  dados jsonb not null,
  atualizado_em timestamptz not null default now(),
  atualizado_por uuid default auth.uid()
);
alter table public.site_conteudo enable row level security;
drop policy if exists site_ler on public.site_conteudo;
drop policy if exists site_inserir on public.site_conteudo;
drop policy if exists site_atualizar on public.site_conteudo;
create policy site_ler on public.site_conteudo for select to anon, authenticated using (true);
create policy site_inserir on public.site_conteudo for insert to authenticated with check (public.eh_admin());
create policy site_atualizar on public.site_conteudo for update to authenticated using (public.eh_admin()) with check (public.eh_admin());
grant select on public.site_conteudo to anon, authenticated;
grant insert, update on public.site_conteudo to authenticated;

-- 2) Histórico: cada vez que salvar, a versão anterior fica guardada aqui
create table if not exists public.site_conteudo_historico (
  hid bigserial primary key,
  id text not null,
  dados jsonb not null,
  salvo_em timestamptz not null default now()
);
alter table public.site_conteudo_historico enable row level security;
drop policy if exists site_hist_ler on public.site_conteudo_historico;
create policy site_hist_ler on public.site_conteudo_historico for select to authenticated using (public.eh_admin());
create or replace function public.site_guardar_historico() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.site_conteudo_historico(id, dados) values (old.id, old.dados);
  new.atualizado_em := now();
  return new;
end $$;
drop trigger if exists site_historico on public.site_conteudo;
create trigger site_historico before update on public.site_conteudo
  for each row execute function public.site_guardar_historico();

-- 3) Pasta pública para as fotos do site (só o administrador envia)
insert into storage.buckets (id, name, public)
values ('site', 'site', true)
on conflict (id) do update set public = true;
drop policy if exists site_fotos_enviar on storage.objects;
drop policy if exists site_fotos_trocar on storage.objects;
create policy site_fotos_enviar on storage.objects for insert to authenticated
  with check (bucket_id = 'site' and public.eh_admin());
create policy site_fotos_trocar on storage.objects for update to authenticated
  using (bucket_id = 'site' and public.eh_admin()) with check (bucket_id = 'site' and public.eh_admin());

-- Conferência: deve mostrar site_conteudo | true
select 'site_conteudo' as tabela, exists(select 1 from storage.buckets where id = 'site' and public) as pasta_fotos_ok;
