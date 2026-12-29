import { revalidatePath } from "next/cache";
import { supabaseServer } from "@/lib/supabase";

async function salvar(f: FormData) {
  "use server";
  const db = await supabaseServer();
  const { error } = await db.from("contato").update({ email: f.get("email"), telefone: f.get("telefone") }).eq("id", 1);
  if (error) throw new Error(error.message);
  revalidatePath("/empresa/contato");
}

export default async function Contato() {
  const db = await supabaseServer();
  const { data } = await db.from("contato").select("*").single();
  return (
    <>
      <h1>Contato</h1>
      <div className="card">
        <small>E-mail</small><strong>{data?.email || "—"}</strong>
        <small>Telefone</small><strong>{data?.telefone || "—"}</strong>
      </div>
      <details>
        <summary>Editar contato</summary>
        <form className="card form" action={salvar}>
          <label>E-mail<input name="email" type="email" defaultValue={data?.email ?? ""} /></label>
          <label>Telefone<input name="telefone" defaultValue={data?.telefone ?? ""} /></label>
          <button>Salvar</button>
        </form>
      </details>
    </>
  );
}
