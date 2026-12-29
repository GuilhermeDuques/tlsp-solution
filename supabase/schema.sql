-- Rode inteiro, uma vez, no SQL Editor do Supabase.
create table usuarios (user_id uuid primary key references auth.users on delete cascade);
alter table usuarios enable row level security;

create function autorizado() returns boolean language sql security definer set search_path = public stable
as $$ select exists (select 1 from usuarios where user_id = auth.uid()) $$;

create table contato (id int primary key default 1 check (id = 1), email text, telefone text);
insert into contato (id) values (1);

create table pessoas (
  id uuid primary key default gen_random_uuid(), criado_em timestamptz default now(),
  nome text not null, cargo text not null, contato text);

create table logistica (
  id uuid primary key default gen_random_uuid(), criado_em timestamptz default now(),
  categoria text not null, nome text not null, contato text, valor numeric(14,2), observacoes text);

create table patrimonio (
  id uuid primary key default gen_random_uuid(), criado_em timestamptz default now(),
  nome text not null, tipo text not null, situacao text not null,
  quantidade int not null default 1, valor_total numeric(14,2), no_orcamento text not null default 'Sim',
  tombamento text, forma_compra text, documentacao text, exames text, foto text);

create table contratos (
  id uuid primary key default gen_random_uuid(), criado_em timestamptz default now(),
  nome text not null, pasta text not null, arquivo text);

create table servicos (
  id uuid primary key default gen_random_uuid(), criado_em timestamptz default now(),
  nome text not null, categoria text not null, descricao text);

create table recursos (
  id uuid primary key default gen_random_uuid(), criado_em timestamptz default now(),
  ibge_id int not null, ano int not null,
  recurso_mac numeric(14,2), recurso_pap numeric(14,2), objeto text,
  tipo_execucao text, contato_responsavel text, observacoes text);

create table operacional (
  id uuid primary key default gen_random_uuid(), criado_em timestamptz default now(),
  ibge_id int not null, ano int not null,
  servico text, contratacao numeric(14,2), executor text, valor_execucao numeric(14,2),
  logistica numeric(14,2), responsavel text, custeio_inicial numeric(14,2),
  resultado numeric(14,2) generated always as
    (coalesce(contratacao,0) - coalesce(valor_execucao,0) - coalesce(logistica,0)) stored);

do $$ declare t text; begin
  foreach t in array array['contato','pessoas','logistica','patrimonio','contratos','servicos','recursos','operacional'] loop
    execute format('alter table %I enable row level security', t);
    execute format('create policy acesso on %I for all to authenticated using (autorizado()) with check (autorizado())', t);
  end loop;
end $$;

insert into storage.buckets (id, name, public) values ('arquivos', 'arquivos', false);
create policy acesso_arquivos on storage.objects for all to authenticated
  using (bucket_id = 'arquivos' and autorizado()) with check (bucket_id = 'arquivos' and autorizado());

-- Itens das anotações do cliente
insert into patrimonio (nome, tipo, situacao, quantidade, valor_total) values
  ('OCT (médio)','Equipamento','A adquirir',1,300000),
  ('Autorrefrator','Equipamento','Já temos',1,35000),
  ('Paquímetro portátil','Equipamento','A adquirir',1,15000),
  ('Topógrafo','Equipamento','A adquirir',1,60000),
  ('Retinógrafo portátil digital','Equipamento','A adquirir',1,25000),
  ('Lâmpada de fenda com mesa','Equipamento','A adquirir',1,30000),
  ('Greens','Equipamento','Já temos',1,9000),
  ('Coluna portátil','Equipamento','Já temos',1,1800),
  ('Oftalmoscópio','Equipamento','Já temos',1,1500),
  ('Confecção de cases','Equipamento','A adquirir',6,8000);
insert into patrimonio (nome, tipo, situacao, no_orcamento) values
  ('Van mista','Veículo','A adquirir','Não'),
  ('Fiorino','Veículo','A adquirir','Não'),
  ('Veículo de passeio','Veículo','A adquirir','Não');
