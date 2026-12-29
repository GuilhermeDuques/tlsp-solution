"use client";
import { supabaseBrowser } from "@/lib/supabase-browser";
import { LOGIN_FIXO } from "@/lib/login-fixo";
import { sairFixo } from "@/app/login/acoes";

export default function Sair() {
  return (
    <button className="secundario" onClick={async () => { if (LOGIN_FIXO) await sairFixo(); else await supabaseBrowser().auth.signOut(); window.location.assign("/login"); }}>
      Sair
    </button>
  );
}
