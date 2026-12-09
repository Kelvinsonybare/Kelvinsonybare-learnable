"use client";

import Link from "next/link";
import { useActionState } from "react";
import { requestPasswordReset, type FormState } from "@/app/actions";
import { Button } from "@/components/ui/Button";
import { Field, FormMessage } from "@/components/ui/Field";

export function ForgotForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(requestPasswordReset, {});
  return (
    <form action={action} className="space-y-5" noValidate>
      <Field id="email" name="email" type="email" label="Email" autoComplete="email" required />
      <FormMessage error={state.error} message={state.message} />
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Sending…" : "Send reset link"}
      </Button>
      <p className="text-center text-base text-muted">
        Remembered it?{" "}
        <Link href="/auth" className="font-semibold text-orange-deep underline underline-offset-4">Sign in</Link>
      </p>
    </form>
  );
}
