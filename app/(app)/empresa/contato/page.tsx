"use client";
import { gravar, useTabela } from "@/lib/banco";

export default function Contato() {
  const data = useTabela("contato")[0];
  function salvar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    gravar("contato", [{ email: f.get("email"), telefone: f.get("telefone") }]);
  }
  return (
    <>
      <h1>Contato</h1>
      <div className="card">
        <small>E-mail</small><strong>{data?.email || "—"}</strong>
        <small>Telefone</small><strong>{data?.telefone || "—"}</strong>
      </div>
      <details>
        <summary>Editar contato</summary>
        <form className="card form" onSubmit={salvar} key={data ? "salvo" : "novo"}>
          <label>E-mail<input name="email" type="email" defaultValue={data?.email ?? ""} /></label>
          <label>Telefone<input name="telefone" defaultValue={data?.telefone ?? ""} /></label>
          <button>Salvar</button>
        </form>
      </details>
    </>
  );
}
