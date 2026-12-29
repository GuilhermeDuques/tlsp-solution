-- TEMPORÁRIO, só pra reunião. Rode depois do schema.sql.
-- Libera ver, editar e apagar para QUALQUER PESSOA com a chave do site. Use só dados de teste.
do $$ declare t text; begin
  foreach t in array array['contato','pessoas','logistica','patrimonio','contratos','servicos','recursos','operacional'] loop
    execute format('create policy reuniao on %I for all to anon using (true) with check (true)', t);
  end loop;
end $$;
create policy reuniao_arquivos on storage.objects for all to anon
  using (bucket_id = 'arquivos') with check (bucket_id = 'arquivos');
