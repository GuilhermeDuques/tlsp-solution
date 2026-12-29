"use server";
import { cookies } from "next/headers";
import { COOKIE, EMAIL, HASH_TOKEN, sha256 } from "@/lib/login-fixo";

export async function entrarFixo(email: string, senha: string) {
  const token = await sha256(`sessao:${email.trim().toLowerCase()}:${senha}`);
  if (email.trim().toLowerCase() !== EMAIL || (await sha256(token)) !== HASH_TOKEN) return false;
  (await cookies()).set(COOKIE, token, {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 60 * 60 * 24 * 7,
  });
  return true;
}

export async function sairFixo() {
  (await cookies()).delete(COOKIE);
}
