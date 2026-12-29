import Link from "next/link";
import { notFound } from "next/navigation";
import Crud from "@/components/Crud";
import { municipios } from "@/lib/ibge";
import { supabaseServer } from "@/lib/supabase";
import { OPERACIONAL, RECURSOS, UFS } from "@/lib/modulos";

export default async function Municipio({ params, searchParams }: {
  params: Promise<{ uf: string; ibge: string }>; searchParams: Promise<{ ano?: string }>;
}) {
  const { uf, ibge } = await params;
  const ano = Number((await searchParams).ano) || 2027;
  const estado = UFS[uf];
  if (!estado) notFound();
  const cidade = municipios(uf).find((m) => m.id === Number(ibge));
  if (!cidade) notFound();
  const db = await supabaseServer();
  const buscar = (t: string) => db.from(t).select("*").eq("ibge_id", cidade.id).eq("ano", ano).order("criado_em");
  const [r, o] = await Promise.all([buscar("recursos"), buscar("operacional")]);
  if (r.error || o.error) throw new Error((r.error ?? o.error)!.message);
  const fixos = { ibge_id: cidade.id, ano };
  return (
    <>
      <Link href={`/agenda/${uf}`}>← {estado.nome}</Link>
      <h1>{cidade.nome}</h1>
      <div className="anos">
        {[2027, 2028].map((a) => <Link key={a} href={`?ano=${a}`} className={a === ano ? "atual" : ""}>{a}</Link>)}
      </div>
      <Crud key={`r${ano}`} modulo={RECURSOS} linhas={r.data!} fixos={fixos} exportar={`${cidade.nome} - Recurso execução ${ano}`} />
      <Crud key={`o${ano}`} modulo={OPERACIONAL} linhas={o.data!} fixos={fixos} exportar={`${cidade.nome} - Operacional ${ano}`} />
    </>
  );
}
