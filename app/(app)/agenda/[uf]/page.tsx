"use client";
import { notFound, useParams } from "next/navigation";
import Municipios from "@/components/Municipios";
import { useTabela } from "@/lib/banco";
import { municipios } from "@/lib/ibge";
import { UFS } from "@/lib/modulos";

export default function Estado() {
  const { uf } = useParams<{ uf: string }>();
  const ativos = [...useTabela("recursos"), ...useTabela("operacional")].map((x) => x.ibge_id);
  const estado = UFS[uf];
  if (!estado) notFound();
  return (
    <>
      <h1>{estado.nome}</h1>
      <Municipios uf={uf} lista={municipios(uf)} ativos={ativos} />
    </>
  );
}
