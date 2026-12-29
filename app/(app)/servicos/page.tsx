import Crud from "@/components/Crud";
import { supabaseServer } from "@/lib/supabase";
import { SERVICOS } from "@/lib/modulos";

export default async function Servicos() {
  const db = await supabaseServer();
  const { data, error } = await db.from("servicos").select("*").order("categoria").order("nome");
  if (error) throw new Error(error.message);
  return <Crud modulo={SERVICOS} linhas={data} />;
}
