"use client";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase-browser";
import { LOGIN_FIXO } from "@/lib/login-fixo";
import { entrarFixo } from "./acoes";

export default function Login() {
  const [erro, setErro] = useState("");
  async function entrar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email")), senha = String(f.get("senha"));
    const falhou = LOGIN_FIXO
      ? !(await entrarFixo(email, senha))
      : !!(await supabaseBrowser().auth.signInWithPassword({ email, password: senha })).error;
    if (falhou) return setErro("E-mail ou senha incorretos.");
    window.location.assign("/");
  }
  return (
    <main className="login">
      <form className="card form" onSubmit={entrar}>
        <div className="iris" />
        <h1>TLPS</h1>
        <p>Serviços Médicos e Consultoria</p>
        <label>E-mail<input name="email" type="email" required /></label>
        <label>Senha<input name="senha" type="password" required /></label>
        {erro && <p className="negativo">{erro}</p>}
        <button>Entrar</button>
      </form>
    </main>
  );
}
