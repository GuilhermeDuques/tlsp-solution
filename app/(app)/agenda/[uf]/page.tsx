import { notFound } from "next/navigation";
import Municipios from "@/components/Municipios";
import { municipios } from "@/lib/ibge";
import { supabaseServer } from "@/lib/supabase";
import { UFS } from "@/lib/modulos";

export default async function Estado({ params }: { params: Promise<{ uf: string }> }) {
  const { uf } = await params;
  const estado = UFS[uf];
  if (!estado) notFound();
  const db = await supabaseServer();
  const lista = municipios(uf);
  const [a, b] = await Promise.all([
    db.from("recursos").select("ibge_id"),
    db.from("operacional").select("ibge_id"),
  ]);
  const ativos = [...(a.data ?? []), ...(b.data ?? [])].map((x) => x.ibge_id);
  return (
    <>
      <h1>{estado.nome}</h1>
      <Municipios uf={uf} lista={lista} ativos={ativos} />
    </>
  );
}
