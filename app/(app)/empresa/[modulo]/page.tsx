import { notFound } from "next/navigation";
import Crud from "@/components/Crud";
import { supabaseServer } from "@/lib/supabase";
import { MODULOS, brl } from "@/lib/modulos";

export default async function Pagina({ params }: { params: Promise<{ modulo: string }> }) {
  const { modulo } = await params;
  const m = MODULOS[modulo];
  if (!m) notFound();
  const db = await supabaseServer();
  const { data, error } = await db.from(m.tabela).select("*").order("criado_em");
  if (error) throw new Error(error.message);
  const orcamento = data.filter((l) => l.no_orcamento === "Sim").reduce((t, l) => t + Number(l.valor_total ?? 0), 0);
  return (
    <>
      {modulo === "patrimonio" && <div className="card"><small>Total do orçamento</small><strong>{brl(orcamento)}</strong></div>}
      <Crud key={modulo} modulo={m} linhas={data} />
    </>
  );
}
