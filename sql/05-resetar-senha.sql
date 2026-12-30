-- Redefinir a senha de um login do Sistema Porto Franco Online
-- Projeto Supabase: portofranco.online (lbvhvusppihzwtptgnxx) > SQL Editor
--
-- PASSO 1: rode só este bloco para ver os logins que existem
select p.login, p.papel, u.email
from public.perfis p
join auth.users u on u.id = p.user_id
order by p.papel, p.login;

-- PASSO 2: troque NOVA_SENHA_AQUI pela sua senha nova (mínimo 6 caracteres)
-- e, se precisar, troque ricardo pelo login certo. Depois rode este bloco.
update auth.users
set encrypted_password = extensions.crypt('NOVA_SENHA_AQUI', extensions.gen_salt('bf')),
    updated_at = now()
where id = (select user_id from public.perfis where lower(login) = lower('ricardo'));
-- Deve aparecer "1 row affected". Se aparecer 0, o login está escrito diferente: veja o PASSO 1.
