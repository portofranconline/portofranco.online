-- Proposta Painel de LED: tira "Total" e "Economize" do Contrato anual
-- e grava o bloco de Inserções nos dados salvos do site.
update public.site_conteudo
set dados = jsonb_set(
  jsonb_set(dados, '{planos,2,itens}', to_jsonb(E'12 meses de presença diária\nO menor valor por mês'::text)),
  '{insercoes}',
  '{"titulo":"Quantas vezes cada empresa aparece?","texto":"Seu anúncio entra na programação da tela o dia inteiro, todos os dias.","linhas":"Por hora|10\nPor dia|160\nPor semana (7 dias)|1.120\nPor mês (30 dias)|4.800"}'::jsonb
)
where id = 'proposta-led';

-- Conferir:
select dados->'planos'->2->>'itens' as plano_anual, dados->'insercoes'->>'titulo' as insercoes
from public.site_conteudo where id = 'proposta-led';
