"use client";
import { notFound, useParams } from "next/navigation";
import Crud from "@/components/Crud";
import { useTabela } from "@/lib/banco";
import { MODULOS, brl } from "@/lib/modulos";

export default function Pagina() {
  const { modulo } = useParams<{ modulo: string }>();
  const m = MODULOS[modulo];
  const linhas = useTabela(m?.tabela ?? "");
  if (!m) notFound();
  const orcamento = linhas.filter((l) => l.no_orcamento === "Sim").reduce((t, l) => t + Number(l.valor_total ?? 0), 0);
  return (
    <>
      {modulo === "patrimonio" && <div className="card kpi"><small>Total do orçamento</small><strong>{brl(orcamento)}</strong></div>}
      <Crud key={modulo} modulo={m} linhas={linhas} />
    </>
  );
}
