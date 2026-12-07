import { NextResponse, type NextRequest } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";

/**
 * Email confirmation links land here. Supports both link styles Supabase can send:
 * `?code=` (PKCE) and `?token_hash=&type=` (works even when the link is opened in a
 * different browser or device from the one used to sign up).
 */
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const code = params.get("code");
  const tokenHash = params.get("token_hash");
  const type = params.get("type") as EmailOtpType | null;
  const supabase = await createClient();

  let ok = false;
  if (tokenHash && type) ok = !(await supabase.auth.verifyOtp({ token_hash: tokenHash, type })).error;
  else if (code) ok = !(await supabase.auth.exchangeCodeForSession(code)).error;

  if (ok) return NextResponse.redirect(new URL("/parent/children?new=1", request.url));
  // A PKCE link opened in another browser has still confirmed the email: ask them to sign in.
  const failed = params.get("error_description") || params.get("error");
  return NextResponse.redirect(new URL(failed ? "/auth?link=expired" : "/auth?confirmed=1", request.url));
}
