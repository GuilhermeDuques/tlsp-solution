import Link from "next/link";
import { UFS } from "@/lib/modulos";

export default function Agenda() {
  return (
    <>
      <h1>Agenda</h1>
      <div className="grade">
        {Object.entries(UFS).map(([uf, e]) => <Link key={uf} href={`/agenda/${uf}`} className="card"><strong>{e.nome}</strong></Link>)}
      </div>
    </>
  );
}
