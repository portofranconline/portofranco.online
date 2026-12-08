-- Recuperar senha pelo e-mail portofranconline@gmail.com
-- Projeto Supabase: portofranco.online (lbvhvusppihzwtptgnxx) > SQL Editor > cole tudo > Run
-- Pode rodar mais de uma vez sem problema.

-- 1) O login "ricardo" (administrador) passa a usar o e-mail de verdade,
--    para receber o link de "Esqueci minha senha". O login continua sendo "ricardo".
do $$
declare v_id uuid;
begin
  select user_id into v_id from public.perfis where lower(login) = 'ricardo' and papel = 'admin';
  if v_id is null then raise exception 'Não achei o administrador com login ricardo. Rode o PASSO 1 do arquivo 05 para ver os logins.'; end if;
  if exists (select 1 from auth.users where lower(email) = 'portofranconline@gmail.com' and id <> v_id) then
    raise exception 'Já existe outro usuário com o e-mail portofranconline@gmail.com no Supabase.';
  end if;
  update auth.users
     set email = 'portofranconline@gmail.com',
         email_confirmed_at = coalesce(email_confirmed_at, now()),
         updated_at = now()
   where id = v_id;
  update auth.identities
     set identity_data = jsonb_set(identity_data, '{email}', '"portofranconline@gmail.com"'),
         updated_at = now()
   where user_id = v_id and provider = 'email';
end $$;

-- 2) A tela de login descobre o e-mail de cada login (assim "ricardo" continua entrando)
create or replace function public.email_do_login(p_login text)
returns text
language sql stable security definer set search_path = public, auth as $$
  select u.email
    from public.perfis p
    join auth.users u on u.id = p.user_id
   where lower(p.login) = lower(trim(p_login))
   limit 1;
$$;
revoke all on function public.email_do_login(text) from public;
grant execute on function public.email_do_login(text) to anon, authenticated;

-- Conferência: deve mostrar ricardo | admin | portofranconline@gmail.com
select p.login, p.papel, u.email from public.perfis p join auth.users u on u.id = p.user_id order by p.papel, p.login;
