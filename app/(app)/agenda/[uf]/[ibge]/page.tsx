"use client";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { useState } from "react";
import Crud from "@/components/Crud";
import { useTabela } from "@/lib/banco";
import { municipios } from "@/lib/ibge";
import { OPERACIONAL, RECURSOS, UFS } from "@/lib/modulos";

export default function Municipio() {
  const { uf, ibge } = useParams<{ uf: string; ibge: string }>();
  const [ano, setAno] = useState(2027);
  const recursos = useTabela("recursos"), operacional = useTabela("operacional");
  const estado = UFS[uf];
  const cidade = municipios(uf).find((m) => m.id === Number(ibge));
  if (!estado || !cidade) notFound();
  const fixos = { ibge_id: cidade.id, ano };
  const daqui = (l: { ibge_id?: number; ano?: number }) => l.ibge_id === cidade.id && l.ano === ano;
  return (
    <>
      <Link href={`/agenda/${uf}`}>← {estado.nome}</Link>
      <h1>{cidade.nome}</h1>
      <div className="anos">
        {[2027, 2028].map((a) => <button key={a} className={a === ano ? "" : "secundario"} onClick={() => setAno(a)}>{a}</button>)}
      </div>
      <Crud key={`r${ano}`} modulo={RECURSOS} linhas={recursos.filter(daqui)} fixos={fixos} exportar={`${cidade.nome} - Recurso execução ${ano}`} />
      <Crud key={`o${ano}`} modulo={OPERACIONAL} linhas={operacional.filter(daqui)} fixos={fixos} exportar={`${cidade.nome} - Operacional ${ano}`} />
    </>
  );
}
