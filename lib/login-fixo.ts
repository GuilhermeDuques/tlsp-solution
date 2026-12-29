// Login provisório da reunião. LOGIN_FIXO = false volta para o login do Supabase.
export const LOGIN_FIXO = true;
export const COOKIE = "tlps_sessao";
export const EMAIL = "titopacheco@gmail.com";
export const HASH_TOKEN = "9c50f40de4573726ad60f49ac27d09a8182f984b9a60553af0d68aa794d4b817";

export async function sha256(texto: string) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(texto));
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, "0")).join("");
}
