-- Liga o administrador (login atual "@portofranco.online") ao login "ricardo"
-- e ao e-mail portofranconline@gmail.com, para a recuperação de senha funcionar.
do $$
declare v_id uuid;
begin
  select user_id into v_id from public.perfis where papel = 'admin' and lower(login) = '@portofranco.online';
  if v_id is null then raise exception 'Administrador não encontrado'; end if;
  if exists (select 1 from auth.users where lower(email) = 'portofranconline@gmail.com' and id <> v_id) then
    raise exception 'O e-mail portofranconline@gmail.com já é de outro usuário';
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
  update public.perfis set login = 'ricardo' where user_id = v_id;
end $$;

-- Conferência: deve mostrar ricardo | admin | portofranconline@gmail.com
select p.login, p.papel, u.email from public.perfis p join auth.users u on u.id = p.user_id;
