import { supabaseServer } from "@/lib/supabase";
import { Contador } from "@/components/Efeitos";
import { brl } from "@/lib/modulos";

export default async function Inicio() {
  const db = await supabaseServer();
  const [{ data: itens }, { data: ops }] = await Promise.all([
    db.from("patrimonio").select("valor_total, situacao").eq("no_orcamento", "Sim"),
    db.from("operacional").select("contratacao, resultado").eq("ano", 2027),
  ]);
  const soma = (l: any[] | null, k: string) => (l ?? []).reduce((t, x) => t + Number(x[k] ?? 0), 0);
  const total = soma(itens, "valor_total");
  return (
    <>
      <div className="heroi">
        <small>Serviços Médicos e Consultoria</small>
        <h1>Operacional 2027</h1>
        <p>Contratos, patrimônio e agenda por município em um só lugar.</p>
        <div className="iris" />
      </div>
      <div className="grade">
        {([["Orçamento de patrimônio", total], ["Contratação 2027", soma(ops, "contratacao")], ["Resultado 2027", soma(ops, "resultado")]] as const).map(([rotulo, v]) => (
          <div key={rotulo} className="card kpi"><small>{rotulo}</small><strong><Contador valor={v} /></strong></div>
        ))}
      </div>
      <div className="card">
        <h2>Orçamento de patrimônio</h2>
        {["A adquirir", "Já temos"].map((s) => {
          const v = soma((itens ?? []).filter((i) => i.situacao === s), "valor_total");
          return (
            <div key={s}>
              <small>{s}: {brl(v)}</small>
              <div className="trilho"><i style={{ width: `${total ? (v / total) * 100 : 0}%` }} /></div>
            </div>
          );
        })}
      </div>
    </>
  );
}
