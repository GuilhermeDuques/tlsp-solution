import { COOKIE, HASH_TOKEN, LOGIN_FIXO, sha256 } from "@/lib/login-fixo";
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function proxy(req: NextRequest) {
  if (LOGIN_FIXO) {
    const token = req.cookies.get(COOKIE)?.value;
    const ok = !!token && (await sha256(token)) === HASH_TOKEN;
    if (!ok && req.nextUrl.pathname !== "/login") return NextResponse.redirect(new URL("/login", req.url));
    return NextResponse.next();
  }

  let res = NextResponse.next({ request: req });
  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (list) => {
        list.forEach(({ name, value }) => req.cookies.set(name, value));
        res = NextResponse.next({ request: req });
        list.forEach(({ name, value, options }) => res.cookies.set(name, value, options));
      },
    },
  });
  const { data: { user } } = await supabase.auth.getUser();
  if (!user && req.nextUrl.pathname !== "/login") return NextResponse.redirect(new URL("/login", req.url));
  return res;
}

export const config = { matcher: ["/((?!_next|favicon.ico).*)"] };
