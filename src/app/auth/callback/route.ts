import { NextResponse, type NextRequest } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";

/**
 * Email links land here: sign-up confirmation, password reset and email change.
 * Supports both link styles Supabase can send: `?code=` (PKCE) and
 * `?token_hash=&type=` (works even when the link is opened in a different
 * browser or device from the one used to sign up). `next` picks where to go
 * afterwards; reset links go to /auth/reset to choose a new password.
 */
const safeNext = (v: string | null) => (v && v.startsWith("/") && !v.startsWith("//") ? v : null);

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const code = params.get("code");
  const tokenHash = params.get("token_hash");
  const type = params.get("type") as EmailOtpType | null;
  const next = safeNext(params.get("next")) ?? (type === "recovery" ? "/auth/reset" : "/parent/children?new=1");
  const supabase = await createClient();

  let ok = false;
  if (tokenHash && type) ok = !(await supabase.auth.verifyOtp({ token_hash: tokenHash, type })).error;
  else if (code) ok = !(await supabase.auth.exchangeCodeForSession(code)).error;

  if (ok) return NextResponse.redirect(new URL(next, request.url));
  const failed = params.get("error_description") || params.get("error");
  if (next === "/auth/reset" || type === "recovery") return NextResponse.redirect(new URL("/auth/forgot?link=expired", request.url));
  // A PKCE sign-up link opened in another browser has still confirmed the email: ask them to sign in.
  return NextResponse.redirect(new URL(failed ? "/auth?link=expired" : "/auth?confirmed=1", request.url));
}
