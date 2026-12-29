-- Rode depois da reunião para fechar o acesso de novo.
do $$ declare t text; begin
  foreach t in array array['contato','pessoas','logistica','patrimonio','contratos','servicos','recursos','operacional'] loop
    execute format('drop policy if exists reuniao on %I', t);
  end loop;
end $$;
drop policy if exists reuniao_arquivos on storage.objects;
