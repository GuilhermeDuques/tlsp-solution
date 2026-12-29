"use client";
import Link from "next/link";
import { useState } from "react";

const limpar = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export default function Municipios({ uf, lista, ativos }: { uf: string; lista: { id: number; nome: string }[]; ativos: number[] }) {
  const [busca, setBusca] = useState("");
  const usados = new Set(ativos);
  const filtrados = lista
    .filter((m) => limpar(m.nome).includes(limpar(busca)))
    .sort((a, b) => Number(usados.has(b.id)) - Number(usados.has(a.id)));
  return (
    <>
      <input className="busca" placeholder="Pesquisar município" value={busca} onChange={(e) => setBusca(e.target.value)} />
      <div className="grade">
        {filtrados.map((m) => (
          <Link key={m.id} href={`/agenda/${uf}/${m.id}`} className={usados.has(m.id) ? "card ativo" : "card"}>{m.nome}</Link>
        ))}
      </div>
    </>
  );
}
